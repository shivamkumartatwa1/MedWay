"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export const currencies = ["USD", "GBP", "EUR", "INR"] as const;
export type Currency = (typeof currencies)[number];

type CurrencyContextValue = {
  currency: Currency;
  setCurrency: (currency: Currency) => void;
};

const CurrencyContext = createContext<CurrencyContextValue | null>(null);
const storageKey = "medway-currency";
const changeEvent = "medway-currency-change";

function isCurrency(value: string | null): value is Currency {
  return currencies.some((currency) => currency === value);
}

function getCurrency() {
  const savedCurrency = window.localStorage.getItem(storageKey);
  return isCurrency(savedCurrency) ? savedCurrency : "USD";
}

function getServerCurrency(): Currency {
  return "USD";
}

function subscribeToCurrency(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(changeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(changeEvent, callback);
  };
}

function saveCurrency(currency: Currency) {
  window.localStorage.setItem(storageKey, currency);
  window.dispatchEvent(new Event(changeEvent));
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const currency = useSyncExternalStore(
    subscribeToCurrency,
    getCurrency,
    getServerCurrency,
  );

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency: saveCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
