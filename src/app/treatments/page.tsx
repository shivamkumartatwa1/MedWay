import Link from "next/link";
import { CurrencyAmount } from "@/components/currency-amount";
import { PageIntro } from "@/components/page-intro";
import { SampleNotice } from "@/components/sample-notice";
import { MedicalWebPageSchema } from "@/components/medical-webpage-schema";
import {
  sampleCoordinationFee,
  sampleProcedures,
} from "@/data/sample-content";

export const metadata = {
  title: "Treatments and SAMPLE cost comparisons",
  description:
    "Review SAMPLE treatment cost comparisons for planning only. Clinical decisions remain with qualified doctors.",
  alternates: { canonical: "/treatments" },
};

export default function TreatmentsPage() {
  return (
    <main className="flex-1 bg-slate-50">
      <MedicalWebPageSchema />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <PageIntro
          eyebrow="Treatments and cost comparison"
          title="Start with a clearer cost picture."
          description="Explore illustrative comparisons for common treatment categories. A qualified doctor determines clinical suitability and provides a care plan."
        />
        <div className="mt-8">
          <SampleNotice />
        </div>
        <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sampleProcedures.map((procedure) => (
            <li
              key={procedure.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6"
            >
              <p className="text-sm font-semibold text-teal">
                {procedure.category}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-navy">
                {procedure.name}
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <dt className="text-slate-500">SAMPLE US home estimate</dt>
                    <dd className="mt-1 font-semibold text-navy">
                      <CurrencyAmount amount={procedure.sampleCosts.US.home} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">SAMPLE UK home estimate</dt>
                    <dd className="mt-1 font-semibold text-navy">
                      <CurrencyAmount
                        amount={procedure.sampleCosts.UK.home}
                        fromCurrency="GBP"
                      />
                    </dd>
                  </div>
                </div>
                <div>
                  <dt className="text-slate-500">
                    SAMPLE India surgery + travel/stay
                  </dt>
                  <dd className="mt-1 font-semibold text-navy">
                    <CurrencyAmount
                      amount={
                        procedure.sampleCosts.US.indiaSurgery +
                        procedure.sampleCosts.US.travelAndStay
                      }
                    />
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Hospital stay</dt>
                  <dd className="mt-1 text-slate-700">
                    {procedure.hospitalStay} — Indicative, subject to doctor&apos;s
                    assessment
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Recovery duration</dt>
                  <dd className="mt-1 text-slate-700">
                    {procedure.recoveryDuration} — Indicative, subject to
                    doctor&apos;s assessment
                  </dd>
                </div>
              </dl>
              <p className="mt-5 text-xs leading-5 text-slate-500">
                SAMPLE figures. Excludes personal clinical needs and may not
                reflect current provider quotes.
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 rounded-xl border border-teal-100 bg-teal-50 p-5 leading-7 text-slate-700">
          Coordination fee: {sampleCoordinationFee}, charged separately from
          these
          estimates.
        </p>
        <p className="mt-8 rounded-xl border border-teal-100 bg-teal-50 p-5 leading-7 text-slate-700">
          Travel and recovery estimates are planning examples only. Ask for
          current written quotes from providers and travel suppliers before
          making decisions.
        </p>
        <Link
          href="/quote"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-teal px-6 font-semibold text-white hover:bg-teal-dark"
        >
          Request a treatment quote
        </Link>
      </div>
    </main>
  );
}
