import Link from "next/link";
import { CurrencyAmount } from "@/components/currency-amount";
import { BookingPanel } from "@/components/booking-panel";
import { SavingsCalculator } from "@/components/savings-calculator";
import { SampleNotice } from "@/components/sample-notice";
import {
  patientJourney,
  sampleCoordinationFee,
  sampleProcedures,
} from "@/data/sample-content";

const faqs = [
  {
    question: "Does MedWay provide medical advice or treatment?",
    answer:
      "No. MedWay provides non-clinical coordination only. Qualified doctors make all clinical assessments and treatment decisions.",
  },
  {
    question: "Are the cost comparisons final quotes?",
    answer:
      "No. All cost comparisons are SAMPLE planning examples. Ask providers and travel suppliers for current written quotes.",
  },
  {
    question: "What happens to an uploaded report?",
    answer:
      "If you choose to upload a report and consent, it is stored in private storage and is available only to authorized administrators through temporary access links.",
  },
];

export default function Home() {
  const featuredProcedure = sampleProcedures[0];
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData).replace(/</g, "\\u003c"),
        }}
      />
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
              You Coordinate. They Treat.
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-navy sm:text-6xl">
              Care abroad, coordinated with clarity.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Independent, non-clinical support for comparing treatment
              options and planning travel in India. Your treatment decisions
              stay with qualified doctors.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quote"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-teal px-6 font-semibold text-white transition-colors hover:bg-teal-dark"
              >
                Get a free treatment quote
              </Link>
              <a
                href="#consultation"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
              >
                Book a free video consult
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-500">
              No medical advice. No treatment guarantees.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-semibold text-teal">
              Cost comparison preview
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-navy">
              {featuredProcedure.name}
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-600">SAMPLE US estimate</p>
                <CurrencyAmount
                  amount={featuredProcedure.sampleCosts.US.home}
                  className="mt-2 block text-xl font-semibold text-navy"
                />
              </div>
              <div className="rounded-2xl bg-teal/10 p-4">
                <p className="text-sm text-slate-600">
                  SAMPLE India + travel/stay
                </p>
                <CurrencyAmount
                  amount={
                    featuredProcedure.sampleCosts.US.indiaSurgery +
                    featuredProcedure.sampleCosts.US.travelAndStay
                  }
                  className="mt-2 block text-xl font-semibold text-navy"
                />
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-500">
              SAMPLE estimates only. Actual costs depend on the patient, care
              plan, provider, travel and stay.
            </p>
            <Link
              href="/treatments"
              className="mt-5 inline-flex font-semibold text-teal hover:text-teal-dark"
            >
              Explore SAMPLE estimates <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <SampleNotice />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
        <SavingsCalculator />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
              A clearer path
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy">
              Four steps, with a coordinator by your side.
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {patientJourney.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-slate-200 p-5"
              >
                <span className="text-sm font-semibold text-teal">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-14 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-300">
              Transparent coordination
            </p>
            <h2 className="mt-3 text-3xl font-semibold">
              Coordination fee: Fee to be confirmed.
            </h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              We explain any coordination fee separately from provider and
              travel costs. The final owner-approved fee schedule is not
              available yet.
            </p>
            <p className="mt-2 text-sm text-teal-200">{sampleCoordinationFee}</p>
          </div>
          <Link
            href="/about#fees"
            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/30 px-5 font-semibold hover:bg-white/10"
          >
            Fee philosophy
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <h2 className="text-2xl font-semibold text-navy">
          Hospital and specialist information
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600">
          Sample profiles are placeholders; provider details will be
          published only after verification. No patient testimonials are
          presented until supplied and authorized.
        </p>
        <Link
          href="/hospitals"
          className="mt-4 inline-flex font-semibold text-teal hover:text-teal-dark"
        >
          View directory placeholders
        </Link>
      </section>
      <BookingPanel />

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
            Common questions
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy">
            Clear answers before you begin.
          </h2>
          <div className="mt-6 grid gap-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-xl border border-slate-200 bg-white p-5"
              >
                <summary className="cursor-pointer list-none pr-6 font-semibold text-navy marker:hidden">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="float-right text-teal-dark transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl leading-7 text-slate-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
