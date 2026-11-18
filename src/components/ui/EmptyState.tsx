import React from "react";
import { cx } from "./cx";
import { Seal } from "./Seal";

export interface EmptyStateProps {
  /** Seal glyph shown above the text (default 空 "empty"). */
  glyph?: string;
  title: string;
  body?: React.ReactNode;
  /** Optional button/link. */
  action?: React.ReactNode;
  className?: string;
}

/** Quiet placeholder for empty lists and locked features. */
export const EmptyState: React.FC<EmptyStateProps> = ({ glyph = "空", title, body, action, className }) => (
  <div className={cx("flex flex-col items-center px-4 py-6 text-center", className)}>
    <Seal glyph={glyph} tone="muted" size={34} />
    <p className="mt-2.5 font-heading text-[15px] font-bold text-ink">{title}</p>
    {body && <p className="mt-1 max-w-[30ch] text-[12.5px] leading-relaxed text-ink-3">{body}</p>}
    {action && <div className="mt-3">{action}</div>}
  </div>
);
