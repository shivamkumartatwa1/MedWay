"use client";

import { useCurrency } from "@/components/currency-provider";
import { convertCurrency, formatCurrency } from "@/lib/currency";
import type { Currency } from "@/data/sample-content";

export function CurrencyAmount({
  amount,
  fromCurrency = "USD",
  className,
}: {
  amount: number;
  fromCurrency?: Currency;
  className?: string;
}) {
  const { currency } = useCurrency();
  const convertedAmount = convertCurrency(amount, fromCurrency, currency);

  return (
    <span className={className}>
      {formatCurrency(convertedAmount, currency)}
    </span>
  );
}
