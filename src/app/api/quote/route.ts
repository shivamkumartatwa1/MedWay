import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { sampleProcedures } from "@/data/sample-content";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const reportBucket = "medical-reports";
const quoteRateLimit = { maxRequests: 10, windowSeconds: 24 * 60 * 60 } as const;
const maximumReportSize = 4 * 1024 * 1024;
function describeRateLimitWindow(windowSeconds: number) {
  if (windowSeconds % (60 * 60) === 0) {
    const hours = windowSeconds / (60 * 60);
    return `${hours} hour${hours === 1 ? "" : "s"}`;
  }

  if (windowSeconds % 60 === 0) {
    const minutes = windowSeconds / 60;
    return `${minutes} minute${minutes === 1 ? "" : "s"}`;
  }

  return `${windowSeconds} seconds`;
}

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

async function sendBrevoEmail({
  apiKey,
  senderEmail,
  to,
  subject,
  text,
}: {
  apiKey: string;
  senderEmail: string;
  to: string;
  subject: string;
  text: string;
}): Promise<string | null> {
  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sender: { name: "MedWay", email: senderEmail },
        replyTo: { email: "medwayofficial.mail@gmail.com" },
        to: [{ email: to }],
        subject,
        textContent: text,
      }),
    });

    if (!response.ok) {
      const errorMessage = await response.text();
      return errorMessage || `Brevo API request failed with status ${response.status}.`;
    }

    return null;
  } catch (error) {
    return error instanceof Error ? error.message : "Unexpected email provider error.";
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

  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim();
  if (!clientIp) {
    return NextResponse.json(
      { error: "Your connection could not be verified. Please try again." },
      { status: 400 },
    );
  }

  const rateLimitSalt = process.env.RATE_LIMIT_SALT;
  if (!rateLimitSalt) {
    console.error("Quote rate limit is not configured.");
    return NextResponse.json(
      { error: "Quote submission is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }

  const supabase = createSupabaseAdminClient();
  const ipHash = createHash("sha256")
    .update(`${rateLimitSalt}:${clientIp}`)
    .digest("hex");
  const { data: withinRateLimit, error: rateLimitError } = await supabase.rpc(
    "consume_quote_rate_limit",
    {
      p_ip_hash: ipHash,
      p_limit: quoteRateLimit.maxRequests,
      p_window_seconds: quoteRateLimit.windowSeconds,
    },
  );
  if (rateLimitError) {
    console.error("Quote rate limit check failed.");
    return NextResponse.json(
      { error: "Quote submission is temporarily unavailable. Please try again later." },
      { status: 503 },
    );
  }
  if (!withinRateLimit) {
    return NextResponse.json(
      {
        error:
          `You have reached the limit of ${quoteRateLimit.maxRequests} quote submissions from this IP within ${describeRateLimitWindow(quoteRateLimit.windowSeconds)}. Please try again later.`,
      },
      { status: 429 },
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

  const brevoApiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL;
  if (!brevoApiKey || !senderEmail) {
    return NextResponse.json(
      {
        message:
          "Your request was saved. Email confirmation is not configured yet; a coordinator will follow up using your contact details.",
      },
      { status: 201 },
    );
  }

  const adminEmails = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim())
    .filter(Boolean);
  const adminAlertText = [
    "A new quote request was submitted.",
    "",
    `Lead ID: ${leadId}`,
    `Patient email: ${parsed.data.email}`,
    `Home country: ${parsed.data.homeCountry}`,
    `Patient age: ${parsed.data.patientAge}`,
    `Preferred timeline: ${parsed.data.preferredTimeline}`,
    `WhatsApp: ${parsed.data.whatsapp}`,
    `Time zone: ${parsed.data.timezone}`,
  ].join("\n");
  const [patientEmailError, adminEmailErrors] = await Promise.all([
    sendBrevoEmail({
      apiKey: brevoApiKey,
      senderEmail,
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
    }),
    adminEmails.length
      ? Promise.all(
          adminEmails.map((email) =>
            sendBrevoEmail({
              apiKey: brevoApiKey,
              senderEmail,
              to: email,
              subject: "New MedWay quote request",
              text: adminAlertText,
            }),
          ),
        )
      : Promise.resolve(["ADMIN_EMAILS is not configured."]),
  ]);
  const failedAdminAlerts = adminEmailErrors.filter(
    (error): error is string => error !== null,
  );

  if (patientEmailError || failedAdminAlerts.length > 0) {
    if (patientEmailError) {
      console.error("Quote confirmation email delivery failed:", patientEmailError);
    }
    for (const error of failedAdminAlerts) {
      console.error("New lead alert email delivery failed:", error);
    }
    return NextResponse.json(
      {
        message:
          "Your request was saved, but one or more email notifications could not be sent. A coordinator will follow up using your contact details.",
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
