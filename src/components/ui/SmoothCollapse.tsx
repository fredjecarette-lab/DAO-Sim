import React, { useRef } from "react";

/**
 * Shows or hides a block by folding its height smoothly instead of popping it in or out, so the page below glides
 * rather than jumps (playtest, Dec 2026: “without too much jumping back and forth”). While folding away it keeps
 * showing what it last showed.
 */
export const SmoothCollapse: React.FC<{ open: boolean; children: React.ReactNode; ms?: number }> = ({ open, children, ms = 420 }) => {
  const last = useRef<React.ReactNode>(null);
  if (open && children) last.current = children;
  return (
    <div
      aria-hidden={!open || undefined}
      style={{
        display: "grid",
        gridTemplateRows: open ? "1fr" : "0fr",
        opacity: open ? 1 : 0,
        transition: `grid-template-rows ${ms}ms cubic-bezier(0.2, 0.7, 0.2, 1), opacity ${Math.round(ms * 0.7)}ms ease`,
      }}
    >
      <div style={{ overflow: "hidden", minHeight: 0 }}>{open ? children : last.current}</div>
    </div>
  );
};
