import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";

const leadIdSchema = z.string().uuid();
const statusSchema = z.enum([
  "new_lead",
  "quotes_sent",
  "visa_applied",
  "arrived",
  "completed",
]);

export async function PATCH(
  request: Request,
  context: RouteContext<"/api/admin/leads/[id]">,
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await context.params;
  if (!leadIdSchema.safeParse(id).success) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  const bodySchema = z.object({ status: statusSchema });
  const parsed = bodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Choose a valid lead status." }, { status: 400 });
  }

  const { data, error } = await session.supabase
    .from("leads")
    .update({ status: parsed.data.status })
    .eq("id", id)
    .select("id, status")
    .maybeSingle();

  if (error) {
    console.error("Admin lead status update failed:", error.message);
    return NextResponse.json(
      { error: "The lead status could not be updated." },
      { status: 500 },
    );
  }
  if (!data) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  return NextResponse.json({ status: data.status });
}
