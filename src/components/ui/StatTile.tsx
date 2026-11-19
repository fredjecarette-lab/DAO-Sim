import React from "react";
import { cx } from "./cx";

export interface StatTileProps {
  label: string;
  value: React.ReactNode;
  /** Optional small line under the value. */
  sub?: React.ReactNode;
  /** Colour of the value. */
  tone?: "ink" | "jade" | "gold" | "vermilion";
  className?: string;
  /** Extra attributes for the root (e.g. data-reward-target). */
  rootProps?: React.HTMLAttributes<HTMLDivElement> & Record<string, unknown>;
}

const TONE = {
  ink: "text-ink",
  jade: "text-jade",
  gold: "text-gold",
  vermilion: "text-vermilion",
};

/** Small label/value well used inside Panels (Power, Qi/s, Crit …). */
export const StatTile: React.FC<StatTileProps> = ({ label, value, sub, tone = "ink", className, rootProps }) => (
  <div
    className={cx("min-w-0 rounded-md bg-paper-4 px-2 py-2 text-center", className)}
    {...rootProps}
  >
    <div className="truncate text-[10.5px] font-medium text-ink-3">{label}</div>
    <div className={cx("mt-0.5 truncate text-[15px] font-bold leading-tight tabular-nums", TONE[tone])}>{value}</div>
    {sub != null && <div className="mt-0.5 truncate text-[10px] text-ink-3">{sub}</div>}
  </div>
);
