import React, { useEffect, useRef, useState } from "react";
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

/** Horizontally scrolling row of single-select Chips. */
export function FilterChips<T extends string>({ options, value, onChange, label, className }: FilterChipsProps<T>) {
  // Fades at the right edge while more chips lie beyond it (sweep: "Materials (" was cut off with no hint).
  const ref = useRef<HTMLDivElement | null>(null);
  const [moreRight, setMoreRight] = useState(false);
  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const check = () => setMoreRight(row.scrollWidth > row.clientWidth + 2 && row.scrollLeft + row.clientWidth < row.scrollWidth - 6);
    check();
    row.addEventListener("scroll", check, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(check) : null;
    ro?.observe(row);
    return () => {
      row.removeEventListener("scroll", check);
      ro?.disconnect();
    };
  }, [options.length]);
  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cx("no-scrollbar smooth-scroll -mx-1 mb-2 flex snap-x gap-1 overflow-x-auto px-1", className)}
      style={moreRight ? { WebkitMaskImage: "linear-gradient(to right, #000 84%, transparent)", maskImage: "linear-gradient(to right, #000 84%, transparent)" } : undefined}
    >
      {options.map((o) => (
        <Chip key={o.id} selected={o.id === value} count={o.count} onClick={() => onChange(o.id)}>
          {o.label}
        </Chip>
      ))}
    </div>
  );
}
