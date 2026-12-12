import { SAMPLE_NOTICE } from "@/data/sample-content";

export function SampleNotice() {
  return (
    <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950">
      {SAMPLE_NOTICE}
    </p>
  );
}
