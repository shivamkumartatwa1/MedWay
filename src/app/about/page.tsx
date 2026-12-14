import { PageIntro } from "@/components/page-intro";
import { sampleCoordinationFee } from "@/data/sample-content";

export const metadata = {
  title: "About and legal information",
  description:
    "Learn about MedWay's non-clinical coordination role, privacy summary, terms, and disclaimer.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <main className="flex-1 bg-slate-50">
      <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
        <PageIntro
          eyebrow="About MedWay"
          title="You coordinate. They treat."
          description="Our role is to help patients and families navigate non-clinical planning when exploring treatment options in India."
        />
        <div className="mt-10 space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-navy">Our mission</h2>
            <p className="mt-3 leading-7 text-slate-600">
              Make cross-border care logistics easier to understand by
              coordinating information, quotes, and travel support. MedWay is
              an agency; it does not provide medical advice or own hospitals.
            </p>
          </section>
          <section id="fees" className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-navy">
              Transparent fee philosophy
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              The coordination fee is separate from medical-provider charges
              and travel expenses. It will be confirmed before you decide
              whether to proceed.
            </p>
            <p className="mt-2 text-sm font-medium text-amber-800">
              Coordination fee: {sampleCoordinationFee}
            </p>
          </section>
          <section id="privacy" className="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-navy">Privacy notice</h2>
            <p className="mt-3 leading-7 text-slate-600">
              Quote requests provide contact details and may include health
              reports only when you choose to upload them and give explicit
              consent. Reports are intended to be stored privately and made
              available only to authorized administrators through temporary
              access links. This MVP privacy summary is not a substitute for
              owner-approved legal terms; publish only after privacy counsel
              review and final retention details are supplied.
            </p>
          </section>
          <section id="terms" className="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-navy">Terms of service</h2>
            <p className="mt-3 leading-7 text-slate-600">
              MedWay coordinates non-clinical services and does not guarantee
              provider availability, visa outcomes, travel arrangements, or
              treatment outcomes. Final terms must be reviewed and supplied by
              the owner before launch.
            </p>
          </section>
          <section id="disclaimer" className="scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-navy">
              Non-clinical advisory disclaimer
            </h2>
            <p className="mt-3 leading-7 text-slate-600">
              MedWay is not a healthcare provider and does not diagnose,
              recommend, or provide treatment. All clinical decisions remain
              strictly with qualified doctors. Seek medical advice from a
              qualified professional.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
