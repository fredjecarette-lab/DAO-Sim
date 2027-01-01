// A book and how it opens (owner, 1 Jan 2027: the realms' gates were wanted for “the books of their archive” too). One
// binding for every book: brocade in its own ink, thread and brass carved in 3D (src/art/books, scripts/table-art/book.py),
// her ornament or her realm's painting, a title slip and her seal. On the shelf it is the tile; tapped, that same book
// comes off the shelf, its cover turns, and its first leaf grows into the page that already lies behind it.
// Transform and opacity only, on one clock (bookOpening.css).
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { BookDesign } from "../../data/companionBooks";
import { holdHeavyWork } from "../../utils/motionBusy";
import { DaoImg } from "../DaoImg";
import { cx } from "../ui";
import { BookMotif } from "./BookMotif";
import cloth from "../../art/books/cover.webp";
import clothSmall from "../../art/books/cover_s.webp";
import corner from "../../art/books/corner.webp";
import "./bookOpening.css";

export interface BookCoverProps {
  title: string;
  /** The cloth's colour. */
  ink: string;
  motif?: BookDesign["motif"];
  glyph?: string;
  /** A painting let into the cover (a realm maiden's realm, the Chronicle's chapter). */
  painting?: string;
  portrait?: string;
}

/** The cover, at any size: everything on it is measured by its width. */
export const BookCover: React.FC<BookCoverProps & { small?: boolean; className?: string }> = ({ title, ink, motif, glyph, painting, portrait, small, className }) => (
  <span className={cx("bc", className)} style={{ "--bc-ink": ink } as React.CSSProperties}>
    <img src={small ? clothSmall : cloth} alt="" draggable={false} className="bc-cloth" />
    {painting ? (
      <span className="bc-window">
        <DaoImg src={painting} alt="" loading={small ? "lazy" : "eager"} className="h-full w-full object-cover" />
        <span className="bc-window-shade" />
      </span>
    ) : (
      motif && (
        <span className="bc-motif">
          <BookMotif motif={motif} className="h-full w-full" strokeWidth={1} />
        </span>
      )
    )}
    <img src={corner} alt="" draggable={false} className="bc-corner" />
    <img src={corner} alt="" draggable={false} className="bc-corner bc-corner-b" />
    <span className="bc-slip">
      <span className="line-clamp-3">{title}</span>
    </span>
    {portrait && (
      <span className="bc-face">
        <DaoImg src={portrait} alt="" loading={small ? "lazy" : "eager"} className="h-full w-full rounded-full object-cover object-top" />
        {glyph && <span className="bc-seal">{glyph}</span>}
      </span>
    )}
    {!portrait && glyph && <span className="bc-seal bc-seal-alone">{glyph}</span>}
  </span>
);

// Where the book that is about to open stands now (the tile that was tapped), so it opens from there.
interface Taken {
  el: HTMLElement;
  rect: DOMRect;
  at: number;
}
let from: Taken | null = null;
/** Called by the tile as it is tapped. */
export const bookTakenFrom = (el: HTMLElement | null | undefined) => {
  from = el ? { el, rect: el.getBoundingClientRect(), at: performance.now() } : null;
};

/** The page is built while the book lies still (the one heavy moment), and only then does the cover turn. */
const PAGE_AT = 600;
/** From the cover's first turn until the leaf fills the page. */
const LEAF_FULL = 980;
const FADE = 380;

const still = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Opening a book page: `shown` says when the page itself should be there, `layer` is drawn beside it. `page` finds the
 * page's element, so the leaf stays until the page is drawn.
 */
export function useBookOpening(open: boolean, page: () => Element | null | undefined, book: { cover: BookCoverProps; leafClass: string; leafStyle?: React.CSSProperties }) {
  const [state, setState] = useState<"shut" | "lifting" | "open">("shut");
  const start = useRef<Taken | null>(null);
  useLayoutEffect(() => {
    if (!open) return setState("shut");
    start.current = from && performance.now() - from.at < 4000 ? from : null;
    from = null;
    setState(still() ? "open" : "lifting");
  }, [open]);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (state !== "lifting") setShown(state === "open");
  }, [state]);
  const layer = state === "lifting" ? <Opening key="opening" start={start.current} page={page} {...book} built={shown} onStill={() => setShown(true)} onDone={() => setState("open")} /> : null;
  return { shown: open && shown, layer };
}

const Opening: React.FC<{
  start: Taken | null;
  page: () => Element | null | undefined;
  cover: BookCoverProps;
  leafClass: string;
  leafStyle?: React.CSSProperties;
  built: boolean;
  onStill: () => void;
  onDone: () => void;
}> = ({ start, page, cover, leafClass, leafStyle, built, onStill, onDone }) => {
  const root = useRef<HTMLDivElement>(null);
  const [going, setGoing] = useState(false);
  const [turning, setTurning] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const hurry = useRef(false);
  const cb = useRef({ page, onStill, onDone });
  cb.current = { page, onStill, onDone };
  // Where it lies on the screen, and where it came from.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const book = el.querySelector(".bo-fly") as HTMLElement;
    const w = book.offsetWidth;
    const h = book.offsetHeight;
    const r = start?.rect;
    const at = r && r.height > 0 ? { x: r.left + r.width / 2 - box.left - box.width / 2, y: r.top + r.height / 2 - box.top - box.height / 2, s: r.height / h } : { x: 0, y: 40, s: 0.82 };
    el.style.setProperty("--fx", `${at.x}px`);
    el.style.setProperty("--fy", `${at.y}px`);
    el.style.setProperty("--fs", String(Math.min(1, at.s)));
    el.style.setProperty("--grow", String(Math.max(box.width / w, box.height / h) * 1.06));
    const tile = start?.el;
    let live = true;
    // The large cloth is drawn before the book leaves the shelf (it is there from the last time, or comes in a blink).
    const cloths = [...el.querySelectorAll("img")].map((i) => i.decode().catch(() => undefined));
    void Promise.race([Promise.all(cloths), new Promise((res) => window.setTimeout(res, 260))]).then(() => {
      if (!live) return;
      if (tile) tile.style.visibility = "hidden";
      setGoing(true);
    });
    return () => {
      live = false;
      if (tile) tile.style.visibility = "";
    };
  }, [start]);
  useEffect(() => {
    if (!going) return;
    holdHeavyWork(PAGE_AT);
    const t = window.setTimeout(() => cb.current.onStill(), PAGE_AT);
    return () => window.clearTimeout(t);
  }, [going]);
  // Two frames after the page is in place, it has been laid out and drawn.
  useEffect(() => {
    if (!going || !built) return;
    let raf = requestAnimationFrame(() => (raf = requestAnimationFrame(() => setTurning(true))));
    return () => cancelAnimationFrame(raf);
  }, [going, built]);
  useEffect(() => {
    if (!turning) return;
    holdHeavyWork(LEAF_FULL);
    const t0 = performance.now();
    let raf = 0;
    const look = () => {
      const t = performance.now() - t0;
      const el = cb.current.page();
      const drawn = el && Number(getComputedStyle(el).opacity) > 0.9;
      if ((drawn && (hurry.current || t > LEAF_FULL)) || t > 6000) return setLeaving(true);
      raf = requestAnimationFrame(look);
    };
    raf = requestAnimationFrame(look);
    return () => cancelAnimationFrame(raf);
  }, [turning]);
  useEffect(() => {
    if (!leaving) return;
    holdHeavyWork(FADE);
    const t = window.setTimeout(() => cb.current.onDone(), FADE);
    return () => window.clearTimeout(t);
  }, [leaving]);
  return createPortal(
    <div ref={root} aria-hidden data-haptic="none" onClick={() => (hurry.current = true)} className={cx("bo", going && "bo-go", turning && "bo-open", leaving && "bo-leave", !start && "bo-rise")} style={{ "--bc-ink": cover.ink } as React.CSSProperties}>
      <span className="bo-dim" />
      <span className="bo-fly">
        <span className="bo-grow">
          <span className="bo-block" />
          <span className={cx("bo-leaf", leafClass)} style={leafStyle}>
            <span className="bo-leaf-words">
              {cover.motif && <BookMotif motif={cover.motif} className="h-16 w-16 opacity-60" strokeWidth={1.1} />}
              <span className="mt-4 font-heading text-[21px] leading-tight">{cover.title}</span>
              {cover.glyph && <span className="bc-seal bo-leaf-seal">{cover.glyph}</span>}
            </span>
          </span>
          <span className={cx("bo-turn bo-turn-3", leafClass)} style={leafStyle} />
          <span className={cx("bo-turn bo-turn-2", leafClass)} style={leafStyle} />
          <span className="bo-cover">
            <BookCover {...cover} />
            <span className={cx("bo-endpaper", leafClass)} style={leafStyle} />
          </span>
        </span>
      </span>
    </div>,
    document.body
  );
};
