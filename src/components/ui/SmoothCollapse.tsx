import React, { useLayoutEffect, useRef, useState } from "react";
import { revealOpened } from "../../utils/reveal";
import { foldClose, foldOpen, type FoldRun } from "../../utils/foldMotion";

/**
 * Shows or hides a block by folding it open and shut instead of popping it in or out (playtest, Dec 2026:
 * “without too much jumping back and forth”). The one fold for toggled blocks.
 *
 * It slides rather than grows (utils/foldMotion.ts): the layout changes once and then only transforms move, the
 * contents sliding out from under what was tapped while the rest of the page glides with them. Growing its height
 * re-laid and repainted the page every frame and stuttered on the phone (owner, Dec 2026).
 * Opening builds the contents first (still shut) and starts the slide after, so a heavy block (a hunting ground)
 * never leaps mid-way. Shutting keeps showing what it last showed, then lets go of it. Opening also scrolls the
 * block into view if it would end below the screen (utils/reveal.ts).
 */
export const SmoothCollapse: React.FC<{ open: boolean; children: React.ReactNode; ms?: number; className?: string }> = ({
  open,
  children,
  ms,
  className,
}) => {
  const last = useRef<React.ReactNode>(null);
  const [, settle] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const run = useRef<FoldRun | null>(null);
  const mounted = useRef(false);
  if (open && children) last.current = children;
  useLayoutEffect(() => {
    const el = box.current;
    const body = inner.current;
    if (!el || !body) return;
    if (!mounted.current) {
      // First paint: a shut block starts shut, an open one just shows.
      mounted.current = true;
      if (!open) {
        el.style.height = "0px";
        el.style.overflow = "hidden";
      }
      return;
    }
    run.current?.finish();
    if (open) {
      // Measured while still shut (the contents already laid out at full height inside).
      revealOpened((el.previousElementSibling as HTMLElement | null) ?? el, body, () => {
        run.current = foldOpen(el, body, () => (run.current = null), ms);
      });
    } else {
      run.current = foldClose(
        el,
        body,
        () => {
          run.current = null;
          last.current = null;
          settle((n) => n + 1);
        },
        ms
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  return (
    <div ref={box} aria-hidden={!open || undefined} inert={!open} className={className}>
      <div ref={inner}>{open ? children : last.current}</div>
    </div>
  );
};
