import React, { useEffect, useRef, useState } from "react";
import { cx } from "./cx";

export type SealTone = "vermilion" | "jade" | "gold" | "ink" | "muted";

export interface SealProps {
  /** One CJK glyph (道, 令, 丹 …) drawn in the brush font. */
  glyph: string;
  tone?: SealTone;
  /** Edge length in px (default 28). */
  size?: number;
  /**
   * The stamp: the seal comes down onto the page and its ink glows faintly for a moment.
   * - `true`: when this turns on while you are looking (a goal met, a step reached, something to claim).
   * - `"moment"`: when the seal appears, for things that happen as they show (a breakthrough, a victory, a new
   *   message); inside a window it waits until the window is on screen.
   * Otherwise it never plays on page load (playtest: it ran on every visit, too small and quick to notice).
   */
  stamp?: boolean | "moment";
  className?: string;
  /** Accessible label; seals are decorative (aria-hidden) when omitted. */
  label?: string;
}

/** Ink colour (the seal's field) and the paper colour of its glyph and frame. */
const TONE: Record<SealTone, { ink: string; text: string }> = {
  vermilion: { ink: "var(--seal-cinnabar, var(--color-vermilion))", text: "text-[#fbe9d6]" },
  jade: { ink: "var(--color-jade)", text: "text-[#eafaf2]" },
  gold: { ink: "var(--color-gold)", text: "text-[#fff6e0]" },
  // On the dark page the ink is cream: an ink seal stood out as a bright square (index.css gives these a dim stone).
  ink: { ink: "var(--seal-ink, var(--color-ink))", text: "seal-ink-glyph" },
  muted: { ink: "var(--seal-ink-muted, var(--color-ink-3))", text: "seal-ink-glyph" },
};

/** A cinnabar seal's impression with a single glyph (worn edges, carved frame, one shared tilt: index.css .ui-seal). */
export const Seal: React.FC<SealProps> = ({ glyph, tone = "vermilion", size = 28, stamp = false, className, label }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [run, setRun] = useState(0);
  const was = useRef(Boolean(stamp));
  // "moment": once, as it appears (after its window, if any, has come in).
  useEffect(() => {
    if (stamp !== "moment") return;
    const el = ref.current;
    const waiting = el?.closest("[data-window-wait]");
    let t = 0;
    const go = () => (t = window.setTimeout(() => setRun((n) => n + 1), 180));
    if (!waiting) {
      go();
      return () => window.clearTimeout(t);
    }
    const mo = new MutationObserver(() => {
      if (!waiting.hasAttribute("data-window-wait")) {
        mo.disconnect();
        go();
      }
    });
    mo.observe(waiting, { attributes: true, attributeFilter: ["data-window-wait"] });
    return () => {
      mo.disconnect();
      window.clearTimeout(t);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // true: when it turns on while mounted.
  useEffect(() => {
    const on = stamp === true;
    if (on && !was.current) setRun((n) => n + 1);
    was.current = on || stamp === "moment";
  }, [stamp]);
  return (
    <span
      ref={ref}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      // A seal placed with absolute/fixed keeps that placement: "relative" beside it won the cascade and dropped it
      // into the flow (the walk scene's 道 sat hidden in the top-left corner, Dec 2026).
      className={cx(/\b(absolute|fixed)\b/.test(className ?? "") ? "" : "relative", "isolate inline-grid shrink-0", className)}
      style={{ width: size, height: size }}
    >
      <span
        key={run}
        className={cx(
          "ui-seal font-seal absolute inset-0 grid place-items-center leading-none",
          TONE[tone].text,
          run > 0 && "anim-seal-stamp",
          // A moment's seal is not there before it comes down.
          stamp === "moment" && run === 0 && "opacity-0"
        )}
        style={{ fontSize: Math.round(size * 0.62), ["--seal-c" as string]: TONE[tone].ink }}
      >
        <span className="ui-seal-glyph">{glyph}</span>
      </span>
      {run > 0 && <span key={`ink${run}`} aria-hidden="true" className="seal-ink-ring pointer-events-none absolute -inset-[30%]" style={{ ["--seal-c" as string]: TONE[tone].ink }} />}
    </span>
  );
};
