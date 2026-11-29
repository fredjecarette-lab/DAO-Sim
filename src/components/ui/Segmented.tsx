import React from "react";
import { cx } from "./cx";

/**
 * Segmented control: one choice of a few exclusive modes (fighting style, loadout), drawn as one tray with
 * the chosen segment raised and gold-rimmed. Not for sections (RibbonTabs) or list filters (FilterChips).
 */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: { id: T; label: React.ReactNode; sub?: React.ReactNode; icon?: React.ReactNode }[];
  value: T;
  onChange: (id: T) => void;
  /** Accessible name of the group. */
  label: string;
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cx("grid gap-0.5 rounded-lg border border-ink/15 bg-paper-2/60 p-0.5", className)}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.id)}
            className={cx(
              "pressable flex min-h-[40px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 text-center transition-colors",
              on ? "bg-paper-4 text-ink shadow-[0_0_0_1px_var(--gold)]" : "text-ink-3"
            )}
          >
            <span className="flex min-w-0 items-center gap-1.5">
              {o.icon}
              <span className="truncate text-[12px] font-bold leading-tight">{o.label}</span>
            </span>
            {o.sub != null && <span className="text-[11px] tabular-nums leading-tight text-ink-3">{o.sub}</span>}
          </button>
        );
      })}
    </div>
  );
}
