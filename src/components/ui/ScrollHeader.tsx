import React from "react";
import { cx } from "./cx";

export interface ScrollHeaderProps {
  /** Section title (brush heading face). */
  title: React.ReactNode;
  /** Small muted text right after the title (e.g. "38 / 60"). */
  meta?: React.ReactNode;
  /** Optional control on the far right (button, link, chip). */
  right?: React.ReactNode;
  /** Heading level, default h3. */
  level?: 2 | 3 | 4;
  className?: string;
}

/** Section title followed by a hand-brushed ink underline that fills the row. */
export const ScrollHeader: React.FC<ScrollHeaderProps> = ({
  title,
  meta,
  right,
  level = 3,
  className,
}) => {
  const H = `h${level}` as "h2" | "h3" | "h4";
  return (
    <div className={cx("mb-3 flex min-h-[28px] items-center gap-2", className)}>
      <div className="ui-brush flex min-w-0 flex-1 items-center gap-2">
        {/* Title and meta share a baseline (centred, a lone "3" sat high like a footnote mark). */}
        <H className="min-w-0 self-baseline font-heading text-[16px] font-extrabold leading-snug text-ink [text-wrap:balance]">
          {title}
        </H>
        {meta != null && (
          <span className="shrink-0 self-baseline text-[11px] font-medium tabular-nums text-ink-3">{meta}</span>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
};
