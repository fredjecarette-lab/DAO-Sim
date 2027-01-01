// The game's own picker, in place of the browser's <select> (on the phone that opened Android's grey system list,
// out of place in the game: owner, Dec 2026). A button shows the choice (a portrait or an icon, a name, a short
// line); tapping it unrolls the options right below it, in the page, so it also works inside a sheet.
import React, { useEffect, useRef, useState } from "react";
import { cx } from "./cx";
import { InkIcon } from "./InkIcons";
import { SmoothCollapse } from "./SmoothCollapse";

export interface ChoiceOption {
  value: string;
  label: string;
  /** A short line under the name ("Lv.12", "Healer"). */
  sub?: string;
  /** A portrait, item icon or seal. */
  icon?: React.ReactNode;
}

export const ChoicePicker: React.FC<{
  value: string;
  options: ChoiceOption[];
  onChange: (value: string) => void;
  /** Read out to screen readers. */
  label: string;
  /** Shown when nothing is chosen (value matches no option). */
  placeholder?: string;
  className?: string;
}> = ({ value, options, onChange, label, placeholder = "Choose", className }) => {
  const [open, setOpen] = useState(false);
  const chosen = options.find((o) => o.value === value);
  const list = useRef<HTMLUListElement>(null);
  // A long list opens at the current choice.
  useEffect(() => {
    const ul = list.current;
    const on = ul?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (ul && on) ul.scrollTop = Math.max(0, on.offsetTop - ul.clientHeight / 2 + on.clientHeight / 2);
  }, [open]);
  return (
    <div className={cx("min-w-0", className)}>
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cx(
          "pressable flex min-h-[44px] w-full items-center gap-2.5 rounded-lg border bg-paper-4 px-2.5 py-1 text-left",
          open ? "border-gold/60" : "border-ink-2/25"
        )}
      >
        {chosen?.icon && <span className="shrink-0">{chosen.icon}</span>}
        <span className="min-w-0 flex-1">
          <span className={cx("block truncate text-[13px] font-semibold", chosen ? "text-ink" : "text-ink-3")}>{chosen?.label ?? placeholder}</span>
          {chosen?.sub && <span className="block truncate text-[11px] text-ink-3">{chosen.sub}</span>}
        </span>
        <InkIcon name="chevronRight" size={14} className={cx("shrink-0 text-ink-3 transition-transform duration-200", open ? "-rotate-90" : "rotate-90")} />
      </button>
      {/* Unrolls in place (and scrolls itself into view, SmoothCollapse). */}
      <SmoothCollapse open={open}>
      {open && (
        <ul ref={list} role="listbox" aria-label={label} className="relative mt-1 max-h-[280px] overflow-y-auto rounded-lg border border-[color:var(--hairline)] bg-paper-3 p-1">
          {options.map((o) => {
            const on = o.value === value;
            return (
              <li key={o.value} role="option" aria-selected={on}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(o.value);
                    setOpen(false);
                  }}
                  className={cx("pressable flex min-h-[44px] w-full items-center gap-2.5 rounded-md px-2 py-1 text-left", on && "picked")}
                >
                  {o.icon && <span className="shrink-0">{o.icon}</span>}
                  <span className="min-w-0 flex-1">
                    <span className={cx("block truncate text-[13px] font-semibold", on ? "text-gold" : "text-ink")}>{o.label}</span>
                    {o.sub && <span className="block truncate text-[11px] text-ink-3">{o.sub}</span>}
                  </span>
                  {on && (
                    <span className="shrink-0 text-[13px] text-gold" aria-hidden="true">
                      ✓
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
      </SmoothCollapse>
    </div>
  );
};
