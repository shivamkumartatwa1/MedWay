import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLeadTable, type AdminLead } from "@/components/admin-lead-table";
import { getAdminSession } from "@/lib/admin-auth";

export const metadata: Metadata = {
  title: "Lead dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const { data, error } = await session.supabase
    .from("leads")
    .select(
      "id, created_at, treatment, home_country, patient_age, preferred_timeline, email, whatsapp, timezone, status, report_path",
    )
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Admin dashboard lead query failed:", error.message);
    throw new Error("The lead dashboard could not load.");
  }

  const leads: AdminLead[] = data.map((lead) => ({
    id: lead.id,
    createdAt: new Date(lead.created_at).toLocaleString("en", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "UTC",
    }) + " UTC",
    treatment: lead.treatment,
    homeCountry: lead.home_country,
    patientAge: lead.patient_age,
    preferredTimeline: lead.preferred_timeline,
    email: lead.email,
    whatsapp: lead.whatsapp,
    timezone: lead.timezone,
    status: lead.status,
    hasReport: Boolean(lead.report_path),
  }));

  return (
    <main className="flex-1 bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
          Private administrator area
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Lead dashboard
        </h1>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Handle contact and report information as confidential health data.
          Status changes are saved to the protected lead record.
        </p>
        <div className="mt-8">
          <AdminLeadTable leads={leads} />
        </div>
      </div>
    </main>
  );
}
