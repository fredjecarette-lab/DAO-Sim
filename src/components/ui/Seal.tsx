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

/** Ink colour (the seal's field) and the paper colour of its glyph and frame. */
const TONE: Record<SealTone, { ink: string; text: string }> = {
  vermilion: { ink: "var(--seal-cinnabar, var(--color-vermilion))", text: "text-[#fbe9d6]" },
  jade: { ink: "var(--color-jade)", text: "text-[#eafaf2]" },
  gold: { ink: "var(--color-gold)", text: "text-[#fff6e0]" },
  ink: { ink: "var(--color-ink)", text: "text-paper-2" },
  muted: { ink: "var(--color-ink-3)", text: "text-paper-2" },
};

/** A cinnabar seal's impression with a single glyph (worn edges, carved frame, one shared tilt: index.css .ui-seal). */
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
      "ui-seal font-seal relative inline-grid shrink-0 place-items-center leading-none",
      TONE[tone].text,
      stamp && "anim-seal-stamp",
      className
    )}
    style={{ width: size, height: size, fontSize: Math.round(size * 0.62), ["--seal-c" as string]: TONE[tone].ink }}
  >
    <span className="ui-seal-glyph">{glyph}</span>
  </span>
);
