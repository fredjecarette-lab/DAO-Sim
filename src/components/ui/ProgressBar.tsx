import React from "react";
import { cx } from "./cx";

export interface ProgressBarProps {
  /** 0–1 fraction. Values outside are clamped. */
  value: number;
  tone?: "jade" | "gold" | "vermilion" | "violet";
  /** Track height: sm 6px, md 8px (default), lg 10px. */
  size?: "sm" | "md" | "lg";
  /** Accessible label, e.g. "Qi 420 of 1,000". */
  label?: string;
  className?: string;
}

const FILL = {
  jade: "bg-[linear-gradient(90deg,var(--jade),var(--jade-2))]",
  gold: "bg-[linear-gradient(90deg,var(--gold),var(--gold-2))]",
  vermilion: "bg-[linear-gradient(90deg,#8f2a22,var(--vermilion-2))]",
  violet: "bg-[linear-gradient(90deg,#593b8b,#8d6cc4)]",
};
const H = { sm: "h-1.5", md: "h-2", lg: "h-2.5" };

/**
 * Rounded jade/gold progress bar on a faint ink track. The fill slides (transform) rather than
 * changing width, so updates every game tick cost no layout or repaint (phones stay cool).
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({ value, tone = "jade", size = "md", label, className }) => {
  const pct = Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0)) * 100;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className={cx("w-full overflow-hidden rounded-full bg-ink-2/15", H[size], className)}
    >
      <div
        className={cx("h-full w-full rounded-full transition-transform duration-200 ease-out", FILL[tone])}
        style={{ transform: `translateX(${pct - 100}%)` }}
      />
    </div>
  );
};
