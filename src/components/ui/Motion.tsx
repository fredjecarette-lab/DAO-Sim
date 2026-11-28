import React, { useRef } from "react";
import { formatNum } from "../../utils/formatNum";
import { AnimatePresence, motion } from "motion/react";
import { useAnimatedNumber } from "../RewardFlyOverlay";

/** Shared easing: fast start, soft landing (like a brush stroke settling). */
export const EASE_INK = [0.16, 1, 0.3, 1] as const;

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
  return (
    <motion.div
      key={switchKey}
      className={className}
      // Half-visible from the first frame: a fade from nothing shows an empty screen on a busy phone.
      // Transform strings run on the compositor (x/y would be driven from JavaScript and stutter
      // while the new screen is still being built).
      initial={{ opacity: 0.5, transform: `translate(${dir * 14}px, ${dir === 0 ? 5 : 0}px)` }}
      animate={{ opacity: 1, transform: "translate(0px, 0px)" }}
      transition={{ duration: 0.22, ease: EASE_INK }}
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
    initial={{ opacity: 0.5, transform: "translateY(5px) scaleY(0.97)" }}
    animate={{ opacity: 1, transform: "translateY(0px) scaleY(1)" }}
    transition={{ duration: 0.24, ease: EASE_INK, delay }}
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
