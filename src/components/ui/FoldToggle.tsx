import React from "react";
import { cx } from "./cx";
import { InkIcon } from "./InkIcons";

/**
 * The open/closed marker of every fold (hunting grounds, gathering regions, a <details>, a list that shows more):
 * a small parchment knob with a gold rim and an ink chevron that turns as the fold opens, like the fittings on the
 * buttons (it was a bare text "⌄", which looked out of place). Decorative: the fold's button carries aria-expanded.
 * Inside a `<details className="group">` leave `open` out: it turns with the details. `size="sm"` for a fold
 * inside a line of small text (a day of old talk, a row in a list).
 */
export const FoldToggle: React.FC<{ open?: boolean; size?: "md" | "sm"; className?: string }> = ({ open, size = "md", className }) => (
  <span
    aria-hidden="true"
    className={cx(
      "fold-toggle grid shrink-0 place-items-center rounded-full text-[color:var(--ink-button)] transition-transform duration-200 ease-out",
      size === "sm" ? "h-5 w-5" : "h-7 w-7",
      open === undefined ? "group-open:rotate-180" : open && "rotate-180",
      className
    )}
  >
    <InkIcon name="chevronRight" size={size === "sm" ? 11 : 15} className="rotate-90" />
  </span>
);
