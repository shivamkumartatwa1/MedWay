import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getAdminSession } from "@/lib/admin-auth";

const leadIdSchema = z.string().uuid();
const reportBucket = "medical-reports";
const signedUrlLifetimeSeconds = 60;

export async function GET(
  _request: Request,
  context: RouteContext<"/api/admin/leads/[id]/report">,
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;
  if (!leadIdSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }

  const supabase = createSupabaseAdminClient();
  const { data: lead, error: leadError } = await supabase
    .from("leads")
    .select("report_path")
    .eq("id", id)
    .maybeSingle();

  if (leadError) {
    console.error("Admin report lookup failed:", leadError.message);
    return NextResponse.json(
      { error: "The report could not be opened." },
      { status: 500 },
    );
  }
  if (!lead?.report_path || !lead.report_path.startsWith(`${id}/`)) {
    return NextResponse.json({ error: "Report not found." }, { status: 404 });
  }

  const { data, error } = await supabase.storage
    .from(reportBucket)
    .createSignedUrl(lead.report_path, signedUrlLifetimeSeconds, {
      download: true,
    });

  if (error) {
    console.error("Admin report link creation failed:", error.message);
    return NextResponse.json(
      { error: "The report could not be opened." },
      { status: 500 },
    );
  }

  return NextResponse.redirect(data.signedUrl, {
    headers: { "Cache-Control": "private, no-store" },
  });
}
