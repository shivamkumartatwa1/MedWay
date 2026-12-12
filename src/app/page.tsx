import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-1 items-center bg-slate-50">
      <section className="mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-teal">
          You Coordinate. They Treat.
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-navy sm:text-6xl">
          Care abroad, coordinated with clarity.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Independent support for exploring treatment options and travel
          logistics in India. Your care plan and every clinical decision stay
          with qualified doctors.
        </p>
        <Link
          href="/quote"
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-teal px-6 font-semibold text-white transition-colors hover:bg-teal-dark"
        >
          Get a free treatment quote
        </Link>
      </section>
    </main>
  );
}
