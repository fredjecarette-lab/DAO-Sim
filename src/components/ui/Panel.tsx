import React from "react";
import { cx } from "./cx";

export interface PanelProps extends React.HTMLAttributes<HTMLElement> {
  /** Element to render (default `section`). */
  as?: "section" | "div" | "article" | "aside";
  /** Inner padding: `md` 16px (default), `sm` 14px, `none` for edge-to-edge art. */
  padding?: "md" | "sm" | "none";
  /** Play the short "scroll unroll" entrance animation. */
  animate?: boolean;
}

/**
 * Paper card with a gold inner thread. This is the ONLY card style in the app:
 * do not nest Panels — inside a Panel use plain rows, dividers or `bg-paper-4` wells.
 */
export const Panel: React.FC<PanelProps> = ({
  as: Tag = "section",
  padding = "md",
  animate = false,
  className,
  children,
  style,
  ...rest
}) => {
  // Dark theme: each panel shows its own part of the gold-veined marble (theme-dark.css --vein-pos), so two
  // panels one under the other never repeat the same seams (playtest). Steady per panel (from its React id).
  const id = React.useId();
  const veinPos = React.useMemo(() => {
    let h = 7;
    for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    // Mix the bits, so neighbouring ids (":r5:", ":r6:") land far apart on the marble.
    h ^= h >>> 16;
    h = Math.imul(h, 0x85ebca6b);
    h ^= h >>> 13;
    h = Math.imul(h, 0xc2b2ae35);
    h = (h ^ (h >>> 16)) >>> 0;
    return `-${h % 620}px -${(h >>> 10) % 430}px`;
  }, [id]);
  return (
    <Tag
      className={cx(
        "ui-panel",
        padding === "md" && "p-4",
        padding === "sm" && "p-3.5",
        padding === "none" && "overflow-hidden",
        animate && "anim-unroll",
        className
      )}
      style={{ ["--vein-pos" as string]: veinPos, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
};
