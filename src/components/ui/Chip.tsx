import React from "react";
import { cx } from "./cx";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  /** Optional count shown after the label. */
  count?: number;
}

/** Pill-shaped filter/toggle chip (ink fill when selected). 44px tap height. */
export const Chip: React.FC<ChipProps> = ({ selected = false, count, className, children, type = "button", ...rest }) => (
  <button
    type={type}
    aria-pressed={selected}
    className={cx(
      "pressable relative inline-flex min-h-[44px] shrink-0 snap-start items-center gap-1.5 whitespace-nowrap px-0.5 text-[12.5px] font-semibold",
      className
    )}
    {...rest}
  >
    <span
      className={cx(
        "inline-flex h-8 items-center gap-1.5 rounded-full border px-3 transition-colors",
        selected ? "border-ink bg-ink text-paper-2" : "border-ink/25 bg-paper-4/60 text-ink-2 hover:text-ink"
      )}
    >
      {children}
      {count != null && <span className="tabular-nums opacity-70">{count}</span>}
    </span>
  </button>
);

export interface FilterChipsProps<T extends string> {
  options: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (id: T) => void;
  label: string;
  className?: string;
}

/** A row of single-select Chips that wraps onto a second line rather than scrolling sideways (owner, Dec 2026:
 *  rows that needed a scroll hid their last filters on the phone). */
export function FilterChips<T extends string>({ options, value, onChange, label, className }: FilterChipsProps<T>) {
  return (
    <div role="group" aria-label={label} className={cx("-mx-0.5 mb-2 flex flex-wrap gap-x-1 gap-y-0", className)}>
      {options.map((o) => (
        <Chip key={o.id} selected={o.id === value} count={o.count} onClick={() => onChange(o.id)}>
          {o.label}
        </Chip>
      ))}
    </div>
  );
}
