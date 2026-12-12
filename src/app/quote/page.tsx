import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { QuoteForm } from "@/components/quote-form";

export const metadata = {
  title: "Request a free treatment quote",
  description:
    "Share your treatment interests, timing and contact preferences with MedWay. Optional reports are stored privately.",
  alternates: { canonical: "/quote" },
};

export default function QuotePage() {
  return (
    <main className="flex-1 bg-slate-50">
      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        <PageIntro
          eyebrow="Free quote request"
          title="Tell us what you're exploring."
          description="The four-step request form will ask for treatment and country, preferred timing, optional report upload, and contact preferences."
        />
        <div className="mt-8">
          <QuoteForm />
        </div>
        <p className="mt-5 text-sm leading-6 text-slate-600">
          No clinical decisions are made through this form. A qualified doctor
          is responsible for medical assessment and advice.{" "}
          <Link href="/about#privacy" className="font-semibold text-teal underline">
            Privacy details
          </Link>
        </p>
      </div>
    </main>
  );
}
