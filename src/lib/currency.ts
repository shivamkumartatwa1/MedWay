import {
  sampleExchangeRates,
  type Currency,
} from "@/data/sample-content";

export function convertCurrency(
  amount: number,
  from: Currency,
  to: Currency,
) {
  if (!Number.isFinite(amount)) {
    throw new RangeError("Currency amounts must be finite numbers.");
  }

  return (amount / sampleExchangeRates[from]) * sampleExchangeRates[to];
}

export function formatCurrency(amount: number, currency: Currency) {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
