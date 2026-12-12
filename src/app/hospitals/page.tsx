import { HospitalDirectory } from "@/components/hospital-directory";
import { PageIntro } from "@/components/page-intro";
import { SampleNotice } from "@/components/sample-notice";

export const metadata = {
  title: "Hospitals and specialists",
  description:
    "Explore SAMPLE provider profile placeholders. Hospital and JCI/NABH claims are published only after verification.",
  alternates: { canonical: "/hospitals" },
};

export default function HospitalsPage() {
  return (
    <main className="flex-1 bg-slate-50">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <PageIntro
          eyebrow="Hospitals and specialists"
          title="Explore provider information with care."
          description="We help route inquiries and coordinate responses. Treatment decisions, clinical qualifications, and provider selection belong to patients and qualified medical professionals."
        />
        <div className="mt-8">
          <SampleNotice />
        </div>
        <div className="mt-8">
          <HospitalDirectory />
        </div>
        <p className="mt-8 text-sm leading-6 text-slate-600">
          JCI and NABH accreditation indicators will be added only after checking
          current primary-source documentation. Every profile above is a
          non-real SAMPLE placeholder; no hospital or specialist is endorsed.
        </p>
      </div>
    </main>
  );
}
