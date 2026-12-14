"use client";

import { useMemo, useState } from "react";
import { useCurrency } from "@/components/currency-provider";
import { CurrencyAmount } from "@/components/currency-amount";
import {
  sampleCoordinationFee,
  sampleProcedures,
} from "@/data/sample-content";
import { convertCurrency } from "@/lib/currency";

type HomeCountry = "US" | "UK";

export function SavingsCalculator() {
  const [procedureId, setProcedureId] = useState<string>(
    sampleProcedures[0].id,
  );
  const [homeCountry, setHomeCountry] = useState<HomeCountry>("US");
  const { currency } = useCurrency();
  const procedure =
    sampleProcedures.find((item) => item.id === procedureId) ??
    sampleProcedures[0];
  const homeCurrency = homeCountry === "US" ? "USD" : "GBP";
  const estimates = procedure.sampleCosts[homeCountry];
  const indiaAllInUSD = estimates.indiaSurgery + estimates.travelAndStay;
  const homeInDisplayCurrency = convertCurrency(
    estimates.home,
    homeCurrency,
    currency,
  );
  const indiaInDisplayCurrency = convertCurrency(
    indiaAllInUSD,
    "USD",
    currency,
  );
  const savings = homeInDisplayCurrency - indiaInDisplayCurrency;
  const largestEstimate = Math.max(
    homeInDisplayCurrency,
    indiaInDisplayCurrency,
    1,
  );
  const bars = useMemo(
    () => [
      {
        label: `SAMPLE ${homeCountry === "US" ? "US" : "UK"} home estimate`,
        amount: homeInDisplayCurrency,
        width: `${(homeInDisplayCurrency / largestEstimate) * 100}%`,
        color: "bg-navy",
      },
      {
        label: "SAMPLE India surgery + travel/stay",
        amount: indiaInDisplayCurrency,
        width: `${(indiaInDisplayCurrency / largestEstimate) * 100}%`,
        color: "bg-teal",
      },
    ],
    [
      homeCountry,
      homeInDisplayCurrency,
      indiaInDisplayCurrency,
      largestEstimate,
    ],
  );

  return (
    <section
      aria-labelledby="calculator-title"
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal">
          SAMPLE cost comparison
        </p>
        <h2
          id="calculator-title"
          className="mt-2 text-3xl font-semibold tracking-tight text-navy"
        >
          Compare indicative costs
        </h2>
        <p className="mt-3 leading-7 text-slate-600">
          Estimates are illustrative, not quotes. India total includes SAMPLE
          surgery and travel/stay only; the {sampleCoordinationFee} is not
          included.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium text-navy">
          Treatment category
          <select
            value={procedureId}
            onChange={(event) => setProcedureId(event.target.value)}
            className="min-h-12 rounded-lg border border-slate-300 bg-white px-3"
          >
            {sampleProcedures.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium text-navy">
          Home country
          <select
            value={homeCountry}
            onChange={(event) =>
              setHomeCountry(event.target.value as HomeCountry)
            }
            className="min-h-12 rounded-lg border border-slate-300 bg-white px-3"
          >
            <option value="US">United States</option>
            <option value="UK">United Kingdom</option>
          </select>
        </label>
      </div>

      <figure className="mt-8" aria-describedby="calculator-note">
        <figcaption className="sr-only">
          Cost comparison for {procedure.name}
        </figcaption>
        <div className="space-y-6">
          {bars.map((bar) => (
            <div key={bar.label}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium text-navy">{bar.label}</p>
                <CurrencyAmount
                  amount={bar.amount}
                  fromCurrency={currency}
                  className="text-lg font-semibold text-navy"
                />
              </div>
              <div
                role="meter"
                aria-label={bar.label}
                aria-valuemin={0}
                aria-valuemax={largestEstimate}
                aria-valuenow={bar.amount}
                className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  className={`h-full rounded-full ${bar.color}`}
                  style={{ width: bar.width }}
                />
              </div>
            </div>
          ))}
        </div>
      </figure>

      <div className="mt-7 rounded-2xl bg-teal/10 p-5">
        <p className="text-sm font-medium text-slate-700">
          SAMPLE potential difference, before the {sampleCoordinationFee}
        </p>
        <p className="mt-1 text-3xl font-semibold text-navy">
          <CurrencyAmount amount={savings} fromCurrency={currency} />
        </p>
        <p id="calculator-note" className="mt-2 text-xs leading-5 text-slate-600">
          SAMPLE conversion rates: 1 USD = 0.79 GBP, 0.92 EUR, 83 INR. Rates are
          indicative. Final hospital billing is in INR at the RBI/FBIL or bank
          rate on the billing date. Prices, clinical needs and travel costs
          vary. Confirm current written estimates with providers. Clinical
          decisions remain with qualified doctors.
        </p>
      </div>
    </section>
  );
}
