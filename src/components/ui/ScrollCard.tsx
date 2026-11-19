import React from "react";
import { cx } from "./cx";

export interface ScrollCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Small vermilion caps line, e.g. "Chapter III · Stage 2 of 5". */
  kicker?: React.ReactNode;
  /** Large brush-face title. */
  title?: React.ReactNode;
  children?: React.ReactNode;
}

/** Hanging scroll with wooden rollers, for story text (Journal stage, scenes). */
export const ScrollCard: React.FC<ScrollCardProps> = ({ kicker, title, children, className, ...rest }) => (
  <article className={cx("ui-scrollcard anim-unroll px-4 pb-4 pt-5", className)} {...rest}>
    {kicker && (
      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-vermilion">{kicker}</div>
    )}
    {title && (
      <h2 className="mt-1 font-heading text-[20px] font-extrabold leading-snug text-ink">{title}</h2>
    )}
    {children && <div className="mt-2 text-[13px] leading-relaxed text-ink-2">{children}</div>}
  </article>
);
