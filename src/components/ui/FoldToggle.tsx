import React from "react";
import { cx } from "./cx";
import { InkIcon } from "./InkIcons";

/**
 * The open/closed marker of a folding panel (hunting grounds, gathering regions): a small parchment knob
 * with a gold rim and an ink chevron that turns as the panel opens, like the fittings on the buttons
 * (it was a bare text "⌄", which looked out of place). Decorative: the panel's button carries aria-expanded.
 */
export const FoldToggle: React.FC<{ open: boolean; className?: string }> = ({ open, className }) => (
  <span
    aria-hidden="true"
    className={cx(
      "fold-toggle grid h-7 w-7 shrink-0 place-items-center rounded-full text-[color:var(--ink-button)] transition-transform duration-200 ease-out",
      open && "rotate-180",
      className
    )}
  >
    <InkIcon name="chevronRight" size={15} className="rotate-90" />
  </span>
);
