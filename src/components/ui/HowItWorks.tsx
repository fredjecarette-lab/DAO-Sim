import React from "react";
import { cx } from "./cx";
import { InkIcon } from "./InkIcons";

/**
 * A long explanation folded away behind a quiet “How it works ›” line (the one fold for the whole game:
 * explanations stay out of the main flow until asked for). The chevron turns down when open.
 */
export const HowItWorks: React.FC<{ label?: string; className?: string; children: React.ReactNode }> = ({
  label = "How it works",
  className,
  children,
}) => (
  <details className={cx("group", className)}>
    <summary className="pressable inline-flex min-h-[40px] cursor-pointer list-none items-center gap-1 text-[12.5px] font-semibold text-ink-2 hover:text-ink [&::-webkit-details-marker]:hidden">
      {label}
      <span aria-hidden="true" className="inline-block transition-transform duration-200 group-open:rotate-90">
        <InkIcon name="chevronRight" size={14} />
      </span>
    </summary>
    <div className="anim-unroll pb-1.5 text-[12px] leading-relaxed text-ink-2">{children}</div>
  </details>
);
