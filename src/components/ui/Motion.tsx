import React, { useLayoutEffect, useRef } from "react";
import { holdHeavyWork } from "../../utils/motionBusy";
import { formatNum } from "../../utils/formatNum";
import { AnimatePresence, motion } from "motion/react";
import { useAnimatedNumber } from "../RewardFlyOverlay";

/** Shared easing: fast start, soft landing (like a brush stroke settling). */
export const EASE_INK = [0.16, 1, 0.3, 1] as const;

/** Windows, sheets and page changes (owner, Dec 2026: “I prefer smooth over snappy”): sets off gently and lands softly.
 *  EASE_INK covered a third of a sheet's way in its first frame, so the sheet seemed to pop in rather than rise. */
export const EASE_GLIDE = [0.32, 0.72, 0, 1] as const;
/** Seconds: a sheet or window coming in, and leaving. */
export const GLIDE_IN = 0.46;
export const GLIDE_OUT = 0.36;

export interface FadeSwitchProps {
  /** Changing this plays the transition (e.g. the active tab id). */
  switchKey: string;
  /**
   * Position of the current view in its tab order. When it grows the content slides in
   * from the right, when it shrinks from the left ("page flip"). Omit for a plain fade-up.
   */
  index?: number;
  className?: string;
  children: React.ReactNode;
}

/**
 * Cross-fade + small directional slide when `switchKey` changes (tab content, bottom-nav
 * screens). Enter-only, so there is never a moment with two screens stacked (no layout jank).
 */
export const FadeSwitch: React.FC<FadeSwitchProps> = ({ switchKey, index, className, children }) => {
  const prev = useRef<{ key: string; index?: number; dir: number }>({ key: switchKey, index, dir: 0 });
  if (prev.current.key !== switchKey) {
    const dir =
      index != null && prev.current.index != null ? Math.sign(index - prev.current.index) : 0;
    prev.current = { key: switchKey, index, dir };
  }
  const dir = prev.current.dir;
  useLayoutEffect(() => holdHeavyWork(500), [switchKey]);
  return (
    <motion.div
      key={switchKey}
      className={className}
      // Mostly visible from the first frame: a fade from nothing shows an empty screen on a busy phone, and from half it
      // read as a dark flash at every change of page.
      // Transform strings run on the compositor (x/y would be driven from JavaScript and stutter
      // while the new screen is still being built).
      initial={{ opacity: 0.72, transform: `translate(${dir * 18}px, ${dir === 0 ? 8 : 0}px)` }}
      animate={{ opacity: 1, transform: "translate(0px, 0px)" }}
      transition={{ duration: 0.42, ease: EASE_GLIDE }}
    >
      {children}
    </motion.div>
  );
};

export interface RevealProps {
  className?: string;
  children: React.ReactNode;
  /** Delay in seconds. */
  delay?: number;
}

/** Scroll-unroll entrance on mount: unfurls from the top (scaleY) while fading in. */
export const Reveal: React.FC<RevealProps> = ({ className, children, delay = 0 }) => (
  <motion.div
    className={className}
    style={{ transformOrigin: "top center" }}
    initial={{ opacity: 0.6, transform: "translateY(8px) scaleY(1)" }}
    animate={{ opacity: 1, transform: "translateY(0px) scaleY(1)" }}
    transition={{ duration: 0.4, ease: EASE_GLIDE, delay }}
  >
    {children}
  </motion.div>
);

export interface StaggerProps {
  /** Wrapper element (default `div`); use `ul` for lists of `li`. */
  as?: "div" | "ul" | "ol";
  className?: string;
  children: React.ReactNode;
}

/**
 * Staggered fade-up for the direct children on first render (25ms apart, capped at
 * ~250ms total). Pure CSS (`.anim-stagger` + `--i`), so long lists stay cheap.
 */
export const Stagger: React.FC<StaggerProps> = ({ as: Tag = "div", className, children }) => (
  <Tag className={className}>
    {React.Children.map(children, (child, i) =>
      React.isValidElement<{ className?: string; style?: React.CSSProperties }>(child)
        ? React.cloneElement(child, {
            className: `${child.props.className ?? ""} anim-stagger`,
            style: { ...(child.props.style ?? {}), ["--i" as string]: i },
          })
        : child
    )}
  </Tag>
);

/** Number that ticks up/down smoothly to `value` (tabular figures). */
export const TickNumber: React.FC<{ value: number; durationMs?: number; format?: (n: number) => string }> = ({
  value,
  durationMs = 450,
  format = (n) => formatNum(n),
}) => {
  const shown = useAnimatedNumber(Math.floor(value), durationMs);
  return <span className="tabular-nums">{format(shown)}</span>;
};

export { AnimatePresence, motion };
