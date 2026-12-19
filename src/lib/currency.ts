/**
 * Display-only currency conversion helpers for diaspora visitors.
 * Canonical billing, Paystack charges, Supabase records, and SEO JSON-LD
 * always remain in Ghanaian Cedis (GHS).
 */

export type CurrencyCode = "GHS" | "USD" | "GBP" | "EUR";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  shortLabel: string;
  /** Indicative GHS per 1 unit of foreign currency (Bank of Ghana Dec 2026 reference). */
  ghsPerUnit: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  GHS: { code: "GHS", symbol: "GHS ", shortLabel: "GHS", ghsPerUnit: 1 },
  USD: { code: "USD", symbol: "$", shortLabel: "USD $", ghsPerUnit: 11.95 },
  GBP: { code: "GBP", symbol: "£", shortLabel: "GBP £", ghsPerUnit: 15.49 },
  EUR: { code: "EUR", symbol: "€", shortLabel: "EUR €", ghsPerUnit: 12.91 },
};

export const CURRENCY_LIST: CurrencyCode[] = ["GHS", "USD", "GBP", "EUR"];

export function isCurrencyCode(value: string | null): value is CurrencyCode {
  return value === "GHS" || value === "USD" || value === "GBP" || value === "EUR";
}

export function convertFromGhs(ghsAmount: number, currency: CurrencyCode): number {
  if (currency === "GHS") return ghsAmount;
  return Math.round(ghsAmount / CURRENCIES[currency].ghsPerUnit);
}

export function formatCurrencyAmount(
  ghsAmount: number,
  currency: CurrencyCode,
  options?: { approxPrefix?: boolean; suffix?: string }
): string {
  const { approxPrefix = false, suffix = "" } = options || {};
  if (currency === "GHS") {
    return `GHS ${ghsAmount.toLocaleString()}${suffix}`;
  }
  const converted = convertFromGhs(ghsAmount, currency);
  const prefix = approxPrefix ? "~" : "";
  return `${prefix}${CURRENCIES[currency].symbol}${converted.toLocaleString()}${suffix}`;
}

export function getCurrencyRateNote(currency: CurrencyCode): string {
  if (currency === "GHS") {
    return "All prices in Ghanaian Cedis (GHS). Pay via MoMo, card, or bank transfer.";
  }
  const cfg = CURRENCIES[currency];
  return `Indicative rate (~1 ${cfg.code} = ${cfg.ghsPerUnit.toFixed(2)} GHS). Final checkout is processed in GHS via Paystack / MoMo.`;
}
