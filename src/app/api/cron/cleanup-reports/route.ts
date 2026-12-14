import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const reportBucket = "medical-reports";
const retentionDays = 90;
const batchSize = 500;

export async function GET(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json(
      { error: "Report retention is not configured." },
      { status: 500 },
    );
  }

  if (request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const supabase = createSupabaseAdminClient();
  const cutoff = new Date(
    Date.now() - retentionDays * 24 * 60 * 60 * 1000,
  ).toISOString();
  let reportsDeleted = 0;
  let leadsUpdated = 0;

  while (true) {
    const { data: expiredLeads, error: selectError } = await supabase
      .from("leads")
      .select("id, report_path")
      .lt("updated_at", cutoff)
      .not("report_path", "is", null)
      .limit(batchSize);

    if (selectError) {
      return NextResponse.json(
        { error: "Report retention could not be completed." },
        { status: 500 },
      );
    }

    if (!expiredLeads.length) {
      break;
    }

    const reportPaths = expiredLeads.flatMap((lead) =>
      lead.report_path ? [lead.report_path] : [],
    );
    const leadIds = expiredLeads.map((lead) => lead.id);
    const { error: removeError } = await supabase.storage
      .from(reportBucket)
      .remove(reportPaths);

    if (removeError) {
      return NextResponse.json(
        { error: "Report retention could not be completed." },
        { status: 500 },
      );
    }

    reportsDeleted += reportPaths.length;
    const { data: updatedLeads, error: updateError } = await supabase
      .from("leads")
      .update({ report_path: null })
      .in("id", leadIds)
      .in("report_path", reportPaths)
      .lt("updated_at", cutoff)
      .select("id");

    if (updateError) {
      return NextResponse.json(
        { error: "Report retention could not be completed." },
        { status: 500 },
      );
    }

    leadsUpdated += updatedLeads.length;
  }

  console.info("Report retention completed.", { reportsDeleted, leadsUpdated });
  return NextResponse.json({ reportsDeleted, leadsUpdated });
}
