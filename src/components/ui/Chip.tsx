import React from "react";
import { cx } from "./cx";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  /** Optional count shown after the label. */
  count?: number;
  /** Fill its cell (a grid of chips), the label centred. */
  fill?: boolean;
}

/** Pill-shaped filter/toggle chip (`.picked` when selected, like every chosen thing). 44px tap height. */
export const Chip: React.FC<ChipProps> = ({ selected = false, count, fill, className, children, type = "button", ...rest }) => (
  <button
    type={type}
    aria-pressed={selected}
    className={cx(
      "pressable relative min-h-[44px] shrink-0 snap-start items-center gap-1.5 whitespace-nowrap px-0.5 text-[12.5px] font-semibold",
      fill ? "flex w-full min-w-0" : "inline-flex",
      className
    )}
    {...rest}
  >
    <span
      className={cx(
        "inline-flex h-8 items-center gap-1.5 rounded-full border transition-colors",
        fill ? "w-full min-w-0 justify-center px-2" : "px-3",
        selected ? "picked border-gold text-ink" : "border-ink/25 bg-paper-4/60 text-ink-2 hover:text-ink"
      )}
    >
      {fill ? <span className="min-w-0 truncate">{children}</span> : children}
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
 *  rows that needed a scroll hid their last filters on the phone). More than four sit in an even grid of three
 *  (a short last row fills the width), so wrapped rows line up. */
export function FilterChips<T extends string>({ options, value, onChange, label, className }: FilterChipsProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cx(options.length > 4 ? "grid-fill-3 mb-2 !gap-x-1.5 !gap-y-0" : "-mx-0.5 mb-2 flex flex-wrap gap-x-1 gap-y-0", className)}
    >
      {options.map((o) => (
        <Chip key={o.id} fill={options.length > 4} selected={o.id === value} count={o.count} onClick={() => onChange(o.id)}>
          {o.label}
        </Chip>
      ))}
    </div>
  );
}
