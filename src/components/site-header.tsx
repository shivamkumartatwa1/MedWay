"use client";

import Link from "next/link";
import { useCurrency } from "@/components/currency-provider";
import { currencies } from "@/data/sample-content";

const navigation = [
  { href: "/treatments", label: "Treatments" },
  { href: "/hospitals", label: "Hospitals" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const { currency, setCurrency } = useCurrency();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 rounded-sm text-navy"
          aria-label="MedWay home"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-teal text-sm font-bold text-white">
            MW
          </span>
          <span className="text-xl font-semibold tracking-tight">MedWay</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full items-center gap-5 overflow-x-auto whitespace-nowrap pb-1 text-sm font-medium text-slate-600 sm:order-none sm:w-auto sm:pb-0"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center transition-colors hover:text-teal"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <label htmlFor="currency" className="sr-only">
            Display currency
          </label>
          <select
            id="currency"
            value={currency}
            onChange={(event) =>
              setCurrency(event.target.value as (typeof currencies)[number])
            }
            className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm font-semibold text-navy"
          >
            {currencies.map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
          <Link
            href="/quote"
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-teal px-4 text-sm font-semibold text-white transition-colors hover:bg-teal-dark focus-visible:outline-offset-2"
          >
            Get a quote
          </Link>
        </div>
      </div>
    </header>
  );
}
