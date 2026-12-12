import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import {
  conciergeServices,
  patientJourney,
} from "@/data/sample-content";

export const metadata = {
  title: "How non-clinical coordination works",
  description:
    "Learn about the non-clinical travel and coordination support MedWay can help arrange.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <main className="flex-1">
      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
          <PageIntro
            eyebrow="End-to-end concierge"
            title="Practical support around your care."
            description="MedWay coordinates non-clinical details so patients and families can focus on conversations with qualified doctors."
          />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <ol className="grid gap-4 md:grid-cols-2">
          {patientJourney.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-slate-200 p-6"
            >
              <span className="text-sm font-semibold text-teal">
                STEP {step.number}
              </span>
              <h2 className="mt-2 text-xl font-semibold text-navy">
                {step.title}
              </h2>
              <p className="mt-2 leading-7 text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-navy">
              Non-clinical coordination
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              Availability and terms for each service are confirmed individually
              before arrangements are made.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {conciergeServices.map((service) => (
              <li
                key={service}
                className="rounded-xl border border-slate-200 bg-white p-4 font-medium text-navy"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <p className="max-w-3xl leading-7 text-slate-600">
          We do not make clinical recommendations. Providers are responsible
          for medical assessments, treatment plans, outcomes, and follow-up
          care.
        </p>
        <Link
          href="/quote"
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-lg bg-teal px-6 font-semibold text-white hover:bg-teal-dark"
        >
          Tell us what you need
        </Link>
      </div>
    </main>
  );
}
