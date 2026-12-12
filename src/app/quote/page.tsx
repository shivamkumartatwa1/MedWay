import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export default function QuotePage() {
  return (
    <main className="flex-1 bg-slate-50">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <PageIntro
          eyebrow="Free quote request"
          title="Tell us what you're exploring."
          description="The four-step request form will ask for treatment and country, preferred timing, optional report upload, and contact preferences."
        />
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
          <p className="leading-7 text-slate-600">
            No clinical decisions are made through this form. A qualified
            doctor is responsible for medical assessment and advice.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-teal px-6 font-semibold text-white hover:bg-teal-dark"
          >
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
