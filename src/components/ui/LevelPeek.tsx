import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { haptic } from "../../utils/haptics";
import { cx } from "./cx";

export interface PeekRow {
  label: string;
  value: React.ReactNode;
}

const WIDTH = 224;
const EDGE = 12;

/**
 * A level and its bar as one button: a tap opens a small card with the numbers (owner, 1 Jan 2027: the pace and the time
 * to the next level “in a pop up when you click on the level bar”). It closes on a tap anywhere, a scroll or Escape.
 */
export const LevelPeek: React.FC<{ title: string; rows: PeekRow[]; className?: string; children: React.ReactNode }> = ({
  title,
  rows,
  className,
  children,
}) => {
  const btn = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState<React.CSSProperties>({ visibility: "hidden" });

  useLayoutEffect(() => {
    if (!open || !btn.current || !card.current) return;
    const r = btn.current.getBoundingClientRect();
    const h = card.current.offsetHeight;
    const left = Math.max(EDGE, Math.min(window.innerWidth - WIDTH - EDGE, r.left + r.width / 2 - WIDTH / 2));
    // Under the bar; over it where the bottom tabs would cover it.
    const below = r.bottom + 6 + h < window.innerHeight - 84;
    setAt({
      left,
      top: below ? r.bottom + 6 : Math.max(EDGE, r.top - 6 - h),
      ["--peek-x" as string]: `${r.left + r.width / 2 - left}px`,
      ["--peek-y" as string]: below ? "0%" : "100%",
    });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const shut = (e: Event) => {
      // The bar itself toggles; a tap inside the card keeps it.
      if (e.target instanceof Node && (btn.current?.contains(e.target) || card.current?.contains(e.target))) return;
      setOpen(false);
    };
    const onScroll = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setOpen(false);
    };
    document.addEventListener("pointerdown", shut, true);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", shut, true);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  return (
    <>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        data-haptic="none"
        onClick={() => {
          if (open) haptic.fold();
          else haptic.unfold();
          setOpen((o) => !o);
        }}
        // A taller field for the finger than the bar shows.
        className={cx("relative -my-1.5 block w-full py-1.5 text-left", className)}
      >
        {children}
      </button>
      {open &&
        createPortal(
          <div ref={card} role="dialog" aria-label={title} className="level-peek fixed z-[54] px-3.5 py-3" style={{ width: WIDTH, ...at }}>
            <div className="font-heading text-[14px] font-bold leading-tight text-ink">{title}</div>
            <dl className="mt-2 space-y-1.5 text-[12.5px]">
              {rows.map((r) => (
                <div key={r.label} className="flex items-baseline justify-between gap-3">
                  <dt className="text-ink-3">{r.label}</dt>
                  <dd className="text-right font-semibold tabular-nums text-ink">{r.value}</dd>
                </div>
              ))}
            </dl>
          </div>,
          document.body
        )}
    </>
  );
};
