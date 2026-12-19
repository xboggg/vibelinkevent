import { useCallback, useEffect, useState } from "react";
import { CurrencyCode, isCurrencyCode } from "@/lib/currency";

const STORAGE_KEY = "vibelink_display_currency";
const EVENT_NAME = "vibelink:currency-change";

function readStoredCurrency(): CurrencyCode {
  if (typeof window === "undefined") return "GHS";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return isCurrencyCode(raw) ? raw : "GHS";
  } catch {
    return "GHS";
  }
}

/**
 * Shared display-currency hook synced across components on the same page
 * and persisted in localStorage across /pricing → /get-started navigation.
 */
export function useCurrency(): [CurrencyCode, (next: CurrencyCode) => void] {
  const [currency, setCurrencyState] = useState<CurrencyCode>(readStoredCurrency);

  useEffect(() => {
    const onCustomChange = (e: Event) => {
      const detail = (e as CustomEvent<CurrencyCode>).detail;
      if (isCurrencyCode(detail)) {
        setCurrencyState(detail);
      }
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && isCurrencyCode(e.newValue)) {
        setCurrencyState(e.newValue);
      }
    };

    window.addEventListener(EVENT_NAME, onCustomChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(EVENT_NAME, onCustomChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage quota / privacy mode failures
      }
      window.dispatchEvent(new CustomEvent<CurrencyCode>(EVENT_NAME, { detail: next }));
    }
  }, []);

  return [currency, setCurrency];
}
