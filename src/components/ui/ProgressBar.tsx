import React, { useState } from "react";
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

export interface CycleBarProps {
  /** One action's length (ms). The bar fills once per action and starts over, forever. */
  durationMs: number;
  /** How far into the current action we are (ms), read once when the bar (re)mounts. */
  elapsedMs: number;
  tone?: ProgressBarProps["tone"];
  size?: ProgressBarProps["size"];
  label?: string;
  className?: string;
}

/**
 * A repeating action's progress (gathering): one linear CSS animation on the compositor, so it
 * flows smoothly instead of stepping with React updates (playtest: the old bar stuttered four
 * times a second and slid backwards at each completion). Give it a `key` that changes when the
 * action or its speed changes, so it re-syncs to the game.
 */
export const CycleBar: React.FC<CycleBarProps> = ({ durationMs, elapsedMs, tone = "jade", size = "md", label, className }) => {
  const dur = Math.max(300, durationMs);
  // Captured on mount only: later renders must not restart the animation.
  const [delay] = useState(() => -(((elapsedMs % dur) + dur) % dur));
  return (
    <div role="progressbar" aria-label={label} className={cx("w-full overflow-hidden rounded-full bg-ink-2/15", H[size], className)}>
      <div
        className={cx("cycle-fill h-full w-full rounded-full", FILL[tone])}
        style={{ animationDuration: `${dur}ms`, animationDelay: `${delay}ms` }}
      />
    </div>
  );
};
