import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-end">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-navy">Important disclaimer</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            MedWay provides non-clinical coordination only and does not provide
            medical advice, diagnosis, or treatment. All clinical decisions
            remain strictly with qualified doctors.
          </p>
          <p className="mt-3 text-xs text-slate-500">
            Any illustrative prices or examples are marked SAMPLE and are not
            offers or quotes.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
          <Link className="hover:text-teal" href="/about#privacy">
            Privacy
          </Link>
          <Link className="hover:text-teal" href="/about#terms">
            Terms
          </Link>
          <Link className="hover:text-teal" href="/about#disclaimer">
            Disclaimer
          </Link>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <p className="mx-auto max-w-7xl px-5 py-4 text-xs text-slate-500 sm:px-8">
          © MedWay. You Coordinate. They Treat.
        </p>
      </div>
    </footer>
  );
}
