import React, { useLayoutEffect, useRef, useState } from "react";
import { revealOpened } from "../../utils/reveal";

/**
 * Shows or hides a block by folding its height smoothly instead of popping it in or out, so the page below glides
 * rather than jumps (playtest, Dec 2026: “without too much jumping back and forth”). The one fold for toggled blocks:
 * a mix of pop-in entrances and instant closes read as glitchy on the phone (owner, Dec 2026).
 *
 * Opening builds the contents first, still folded, and starts rolling out on the next frames: building a hunting
 * ground (its creatures, banner, gazetteer) took one long frame, and doing it mid-roll made the fold leap from a third
 * open to fully open. While folding away it keeps showing what it last showed, then lets go of it once shut.
 * As it starts to roll out it scrolls itself into view if it would end below the screen (utils/reveal.ts).
 */
export const SmoothCollapse: React.FC<{ open: boolean; children: React.ReactNode; ms?: number; className?: string }> = ({
  open,
  children,
  ms = 340,
  className,
}) => {
  const last = useRef<React.ReactNode>(null);
  // Whether the fold is rolled out. Starts as `open` so a block that mounts open shows at once.
  const [rolled, setRolled] = useState(open);
  const [, settle] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  if (open && children) last.current = children;
  useLayoutEffect(() => {
    if (!open) {
      setRolled(false);
      return;
    }
    if (rolled) return;
    let b = 0;
    const a = requestAnimationFrame(() => {
      b = requestAnimationFrame(() => {
        setRolled(true);
        const el = box.current;
        if (el && body.current) revealOpened((el.previousElementSibling as HTMLElement | null) ?? el, body.current);
      });
    });
    return () => {
      cancelAnimationFrame(a);
      cancelAnimationFrame(b);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  const shown = open && rolled;
  return (
    <div
      ref={box}
      aria-hidden={!open || undefined}
      inert={!open}
      className={className}
      style={{
        display: "grid",
        gridTemplateRows: shown ? "1fr" : "0fr",
        transition: `grid-template-rows ${ms}ms cubic-bezier(0.4, 0, 0.2, 1)`,
      }}
      onTransitionEnd={(e) => {
        if (e.target !== e.currentTarget || open || !last.current) return;
        last.current = null;
        settle((n) => n + 1);
      }}
    >
      <div style={{ overflow: "hidden", minHeight: 0 }}>
        <div
          ref={body}
          style={{
            opacity: shown ? 1 : 0,
            transition: `opacity ${Math.round(ms * 0.6)}ms ease ${shown ? Math.round(ms * 0.2) : 0}ms`,
          }}
        >
          {open ? children : last.current}
        </div>
      </div>
    </div>
  );
};
