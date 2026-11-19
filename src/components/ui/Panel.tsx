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
  ...rest
}) => (
  <Tag
    className={cx(
      "ui-panel",
      padding === "md" && "p-4",
      padding === "sm" && "p-3.5",
      padding === "none" && "overflow-hidden",
      animate && "anim-unroll",
      className
    )}
    {...rest}
  >
    {children}
  </Tag>
);
