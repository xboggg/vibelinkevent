import { CURRENCIES, CURRENCY_LIST, CurrencyCode } from "@/lib/currency";
import { cn } from "@/lib/utils";
import { Globe } from "lucide-react";

interface CurrencyToggleProps {
  currency: CurrencyCode;
  onChange: (next: CurrencyCode) => void;
  size?: "sm" | "md";
  showIcon?: boolean;
  className?: string;
}

export function CurrencyToggle({
  currency,
  onChange,
  size = "md",
  showIcon = true,
  className,
}: CurrencyToggleProps) {
  return (
    <div
      role="group"
      aria-label="Display currency"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 p-1",
        className
      )}
    >
      {showIcon && (
        <Globe
          className={cn(
            "text-muted-foreground ml-1.5 mr-0.5 flex-shrink-0",
            size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"
          )}
        />
      )}
      {CURRENCY_LIST.map((code) => {
        const active = currency === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={cn(
              "rounded-full font-semibold transition-all whitespace-nowrap",
              size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-3 py-1 text-xs",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {CURRENCIES[code].shortLabel}
          </button>
        );
      })}
    </div>
  );
}
