import React from "react";
import { cx } from "./cx";

export type SealTone = "vermilion" | "jade" | "gold" | "ink" | "muted";

export interface SealProps {
  /** One CJK glyph (道, 令, 丹 …) drawn in the brush font. */
  glyph: string;
  tone?: SealTone;
  /** Edge length in px (default 28). */
  size?: number;
  /** Play the stamp animation once (e.g. when something becomes claimable). */
  stamp?: boolean;
  className?: string;
  /** Accessible label; seals are decorative (aria-hidden) when omitted. */
  label?: string;
}

const TONE: Record<SealTone, string> = {
  vermilion: "bg-vermilion text-[#fbe9d6]",
  jade: "bg-jade text-[#eafaf2]",
  gold: "bg-gold text-[#fff6e0]",
  ink: "bg-ink text-paper-2",
  muted: "bg-ink-3 text-paper-2",
};

/** Square red seal-stamp badge with a single glyph. */
export const Seal: React.FC<SealProps> = ({
  glyph,
  tone = "vermilion",
  size = 28,
  stamp = false,
  className,
  label,
}) => (
  <span
    role={label ? "img" : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}
    className={cx(
      "font-seal relative inline-grid shrink-0 place-items-center rounded-[4px] leading-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]",
      TONE[tone],
      stamp && "anim-seal-stamp",
      className
    )}
    style={{ width: size, height: size, fontSize: Math.round(size * 0.66) }}
  >
    {glyph}
  </span>
);
