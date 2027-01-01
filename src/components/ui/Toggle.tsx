import React from "react";
import { cx } from "./cx";

/** The switch alone, for a row that is itself the button (the Menu’s Sound). */
export const Switch: React.FC<{ on: boolean }> = ({ on }) => (
  <span aria-hidden="true" className={cx("relative h-6 w-11 shrink-0 rounded-full transition-colors", on ? "toggle-on" : "toggle-off")}>
    <span
      className={cx(
        "absolute top-0.5 h-5 w-5 toggle-bead rounded-full transition-transform",
        on ? "translate-x-[22px]" : "translate-x-0.5"
      )}
    />
  </span>
);

/**
 * The one on/off switch (Auto-eat, settings-style choices): a jade track with a paper knob, so a setting
 * never looks like an action button. The whole row is the tap target (≥44px); the label sits left of the switch.
 */
export const Toggle: React.FC<{
  on: boolean;
  onChange: (next: boolean) => void;
  label: React.ReactNode;
  /** Muted line under the label. */
  sub?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  "aria-label"?: string;
}> = ({ on, onChange, label, sub, className, disabled, ...rest }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    aria-label={rest["aria-label"]}
    disabled={disabled}
    onClick={() => onChange(!on)}
    className={cx("pressable flex min-h-[44px] items-center gap-2.5 text-left disabled:opacity-60", className)}
  >
    <span className="min-w-0 flex-1">
      <span className="block text-[13px] font-semibold leading-snug text-ink">{label}</span>
      {sub != null && <span className="block text-[11.5px] leading-snug text-ink-3">{sub}</span>}
    </span>
    <Switch on={on} />
  </button>
);
