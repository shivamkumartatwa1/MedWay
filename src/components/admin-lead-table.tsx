"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { LeadStatus } from "@/types/database";

const statuses: { value: LeadStatus; label: string }[] = [
  { value: "new_lead", label: "New Lead" },
  { value: "quotes_sent", label: "Quotes Sent" },
  { value: "visa_applied", label: "Visa Applied" },
  { value: "arrived", label: "Arrived" },
  { value: "completed", label: "Completed" },
];

export type AdminLead = {
  id: string;
  createdAt: string;
  treatment: string;
  homeCountry: string;
  patientAge: number;
  preferredTimeline: string;
  email: string;
  whatsapp: string;
  timezone: string;
  status: LeadStatus;
  hasReport: boolean;
};

function LeadStatusSelect({
  leadId,
  initialStatus,
}: {
  leadId: string;
  initialStatus: LeadStatus;
}) {
  const [status, setStatus] = useState(initialStatus);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function updateStatus(nextStatus: LeadStatus) {
    const previousStatus = status;
    setStatus(nextStatus);
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(`/api/admin/leads/${leadId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const result: unknown = await response.json();
      const responseError =
        typeof result === "object" && result !== null && "error" in result
          ? result.error
          : null;

      if (!response.ok) {
        setStatus(previousStatus);
        setMessage(
          typeof responseError === "string"
            ? responseError
            : "Status update failed.",
        );
      }
    } catch {
      setStatus(previousStatus);
      setMessage("Status update could not reach the server.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <label className="sr-only" htmlFor={`status-${leadId}`}>
        Lead status
      </label>
      <select
        id={`status-${leadId}`}
        value={status}
        disabled={saving}
        onChange={(event) =>
          updateStatus(event.target.value as LeadStatus)
        }
        className="min-h-10 rounded-lg border border-slate-300 bg-white px-2 text-sm font-medium text-navy disabled:opacity-60"
      >
        {statuses.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      {message && (
        <p role="alert" className="mt-1 max-w-36 text-xs text-red-700">
          {message}
        </p>
      )}
    </div>
  );
}

export function AdminLeadTable({ leads }: { leads: AdminLead[] }) {
  const router = useRouter();
  const [logoutMessage, setLogoutMessage] = useState("");

  async function signOut() {
    setLogoutMessage("");
    try {
      const response = await fetch("/api/admin/logout", { method: "POST" });
      if (!response.ok) {
        setLogoutMessage("Could not sign out. Please try again.");
        return;
      }
      router.refresh();
      router.replace("/admin/login");
    } catch {
      setLogoutMessage("Sign-out could not reach the server.");
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-600">
            {leads.length} {leads.length === 1 ? "lead" : "leads"}
          </p>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="min-h-11 rounded-lg border border-slate-300 px-4 font-semibold text-navy hover:border-teal"
        >
          Sign out
        </button>
      </div>
      {logoutMessage && (
        <p role="alert" className="mb-4 text-sm text-red-700">
          {logoutMessage}
        </p>
      )}
      {leads.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-slate-600">
          No quote requests yet.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="px-4 py-3">Received</th>
                <th scope="col" className="px-4 py-3">Request</th>
                <th scope="col" className="px-4 py-3">Contact</th>
                <th scope="col" className="px-4 py-3">Time zone</th>
                <th scope="col" className="px-4 py-3">Report</th>
                <th scope="col" className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {leads.map((lead) => (
                <tr key={lead.id} className="align-top">
                  <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                    {lead.createdAt}
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-semibold text-navy">{lead.treatment}</p>
                    <p className="mt-1 text-slate-600">
                      {lead.homeCountry} · age {lead.patientAge}
                    </p>
                    <p className="mt-1 text-slate-500">
                      {lead.preferredTimeline}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <a
                      href={`mailto:${encodeURIComponent(lead.email)}`}
                      className="font-medium text-teal underline"
                    >
                      {lead.email}
                    </a>
                    <p className="mt-1 text-slate-600">{lead.whatsapp}</p>
                  </td>
                  <td className="px-4 py-4 text-slate-600">{lead.timezone}</td>
                  <td className="px-4 py-4">
                    {lead.hasReport ? (
                      <a
                        href={`/api/admin/leads/${lead.id}/report`}
                        target="_blank"
                        rel="noreferrer"
                        referrerPolicy="no-referrer"
                        className="font-semibold text-teal underline"
                      >
                        Open report
                      </a>
                    ) : (
                      <span className="text-slate-500">None</span>
                    )}
                  </td>
                  <td className="px-4 py-4">
                    <LeadStatusSelect
                      leadId={lead.id}
                      initialStatus={lead.status}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-5 text-xs leading-5 text-slate-500">
        Report links are generated only for authorized administrators and
        expire after 60 seconds. Avoid downloading or sharing reports outside
        approved workflows.
      </p>
    </div>
  );
}
