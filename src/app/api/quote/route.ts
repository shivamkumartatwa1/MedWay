import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { sampleProcedures } from "@/data/sample-content";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const reportBucket = "medical-reports";
const maximumReportSize = 4 * 1024 * 1024;
const allowedReportTypes = new Map([
  ["application/pdf", { extension: "pdf", signature: "%PDF-" }],
  ["image/jpeg", { extension: "jpg", signature: "jpeg" }],
  ["image/png", { extension: "png", signature: "png" }],
]);

const quoteSchema = z.object({
  treatment: z.string().refine(
    (value) => sampleProcedures.some((procedure) => procedure.id === value),
    "Choose a listed treatment.",
  ),
  homeCountry: z.string().trim().min(2).max(80),
  patientAge: z.coerce.number().int().min(18).max(120),
  preferredTimeline: z.enum([
    "As soon as practical",
    "Within 1–3 months",
    "Within 3–6 months",
    "Exploring options",
  ]),
  email: z.string().trim().email().max(254),
  whatsapp: z
    .string()
    .trim()
    .min(7)
    .max(32)
    .regex(/^\+?[0-9\s().-]+$/, "Enter a valid phone number."),
  timezone: z.string().trim().min(1).max(80).refine(isTimeZone, {
    message: "Enter a valid time zone, such as America/New_York.",
  }),
  consent: z.literal("true"),
});

function isTimeZone(value: string) {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return true;
  } catch {
    return false;
  }
}

async function validateReport(file: File) {
  if (file.size > maximumReportSize) {
    return "Report must be 4 MB or smaller.";
  }

  const reportType = allowedReportTypes.get(file.type);
  if (!reportType) {
    return "Upload a PDF, JPG, or PNG report.";
  }

  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  if (reportType.signature === "%PDF-") {
    if (new TextDecoder().decode(bytes.slice(0, 5)) !== "%PDF-") {
      return "The selected file does not match its PDF type.";
    }
  } else if (
    reportType.signature === "jpeg" &&
    (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff)
  ) {
    return "The selected file does not match its JPG type.";
  } else if (
    reportType.signature === "png" &&
    bytes.slice(0, 8).join(",") !== "137,80,78,71,13,10,26,10"
  ) {
    return "The selected file does not match its PNG type.";
  }

  return null;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length"));
  if (
    Number.isFinite(contentLength) &&
    contentLength > maximumReportSize + 64 * 1024
  ) {
    return NextResponse.json(
      { error: "The request is too large. Reports must be 4 MB or smaller." },
      { status: 413 },
    );
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (
    origin &&
    host &&
    (!URL.canParse(origin) || new URL(origin).host !== host)
  ) {
    return NextResponse.json(
      { error: "This request could not be accepted." },
      { status: 403 },
    );
  }

  const formData = await request.formData();
  if (String(formData.get("website") ?? "").trim()) {
    return NextResponse.json(
      { error: "This request could not be accepted." },
      { status: 400 },
    );
  }

  const parsed = quoteSchema.safeParse({
    treatment: formData.get("treatment"),
    homeCountry: formData.get("homeCountry"),
    patientAge: formData.get("patientAge"),
    preferredTimeline: formData.get("preferredTimeline"),
    email: formData.get("email"),
    whatsapp: formData.get("whatsapp"),
    timezone: formData.get("timezone"),
    consent: formData.get("consent") === "true" ? "true" : "",
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Check your request details." },
      { status: 400 },
    );
  }

  const reportEntry = formData.get("report");
  const report =
    reportEntry instanceof File && reportEntry.size > 0 ? reportEntry : null;
  if (report) {
    const reportError = await validateReport(report);
    if (reportError) {
      return NextResponse.json({ error: reportError }, { status: 400 });
    }
  }

  const supabase = createSupabaseAdminClient();
  const leadId = crypto.randomUUID();
  let reportPath: string | null = null;

  if (report) {
    const fileType = allowedReportTypes.get(report.type);
    if (!fileType) {
      return NextResponse.json(
        { error: "Upload a PDF, JPG, or PNG report." },
        { status: 400 },
      );
    }

    reportPath = `${leadId}/${crypto.randomUUID()}.${fileType.extension}`;
    const { error: uploadError } = await supabase.storage
      .from(reportBucket)
      .upload(reportPath, report, {
        contentType: report.type,
        upsert: false,
      });

    if (uploadError) {
      console.error("Medical report upload failed:", uploadError.message);
      return NextResponse.json(
        { error: "The report could not be uploaded. Please try again." },
        { status: 500 },
      );
    }
  }

  const { error: insertError } = await supabase.from("leads").insert({
    id: leadId,
    treatment: parsed.data.treatment,
    home_country: parsed.data.homeCountry,
    patient_age: parsed.data.patientAge,
    preferred_timeline: parsed.data.preferredTimeline,
    email: parsed.data.email,
    whatsapp: parsed.data.whatsapp,
    timezone: parsed.data.timezone,
    consent_at: new Date().toISOString(),
    report_path: reportPath,
  });

  if (insertError) {
    if (reportPath) {
      const { error: cleanupError } = await supabase.storage
        .from(reportBucket)
        .remove([reportPath]);
      if (cleanupError) {
        console.error("Unattached medical report cleanup failed:", cleanupError.message);
      }
    }
    console.error("Lead record creation failed:", insertError.message);
    return NextResponse.json(
      { error: "Your request could not be saved. Please try again." },
      { status: 500 },
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const senderEmail = process.env.RESEND_FROM_EMAIL;
  if (!resendApiKey || !senderEmail) {
    return NextResponse.json(
      {
        message:
          "Your request was saved. Email confirmation is not configured yet; a coordinator will follow up using your contact details.",
      },
      { status: 201 },
    );
  }

  const resend = new Resend(resendApiKey);
  let emailError: string | null = null;
  try {
    const { error } = await resend.emails.send({
      from: senderEmail,
      to: parsed.data.email,
      subject: "We received your MedWay request",
      text: [
        "Thank you for contacting MedWay.",
        "",
        "We have received your coordination request and will follow up using the contact details you provided.",
        "MedWay provides non-clinical coordination only. All clinical decisions remain with qualified doctors.",
        "",
        "Please do not reply with medical reports or other sensitive health information.",
      ].join("\n"),
    });
    emailError = error?.message ?? null;
  } catch (error) {
    emailError =
      error instanceof Error ? error.message : "Unexpected email provider error.";
  }

  if (emailError) {
    console.error("Quote confirmation email delivery failed:", emailError);
    return NextResponse.json(
      {
        message:
          "Your request was saved, but we could not send the email confirmation. A coordinator will follow up using your contact details.",
      },
      { status: 201 },
    );
  }

  return NextResponse.json(
    {
      message:
        "Your request has been received, and a confirmation email has been sent.",
    },
    { status: 201 },
  );
}
