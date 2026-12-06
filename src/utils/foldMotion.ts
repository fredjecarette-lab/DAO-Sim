// Folds that open and shut by sliding, not by growing (owner, Dec 2026: “all occasions of menus popping up,
// expanding etc. should run fully smooth”). Animating a fold's height made the browser lay the page out and
// repaint everything below it on every frame (measured: 6-9 dropped frames per fold on a slowed CPU, up to
// 150 ms, worse over the dark marble whose texture is sized to each panel). Here the layout changes once, and
// then only transforms and opacity move: the opened part slides out from under what you tapped while
// everything below glides down by the same amount (FLIP: First, Last, Invert, Play). The phone's compositor
// runs it, so it holds 60-120 fps even while the page is busy.

import { revealSpan } from "./reveal";

const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export const FOLD_MS = 320;
export const FOLD_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";

/** A taller fold takes a little longer, so an 800 px block doesn't rush past (owner, Dec 2026: "janky"). */
const foldMs = (dist: number) => Math.round(Math.min(460, Math.max(FOLD_MS - 40, 240 + Math.abs(dist) * 0.2)));

/** Ancestors (up to the scroller) whose own box shows: a panel's paper, frame or shadow. */
function framedAncestors(el: HTMLElement, root: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  const tall = window.innerHeight * 2.5;
  for (let a = el.parentElement; a && a !== root && a !== document.body && out.length < 3; a = a.parentElement) {
    // Never the page itself (a shell that holds the bars, or anything taller than a panel would be).
    if (a.tagName === "MAIN" || a.id === "root" || a.offsetHeight > tall) break;
    const cs = getComputedStyle(a);
    const paper = cs.backgroundImage !== "none" || !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor);
    const edge = cs.boxShadow !== "none" || parseFloat(cs.borderBottomWidth) > 0;
    if ((paper || edge) && cs.clipPath === "none" && cs.position !== "fixed") out.push(a);
  }
  return out;
}

function scrollRoot(el: HTMLElement): HTMLElement {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === "auto" || oy === "scroll") return p;
  }
  return document.body;
}

/** What may move when `el` changes height: its later siblings, and those of each ancestor up to the scroller. */
function followers(el: HTMLElement): HTMLElement[] {
  const root = scrollRoot(el);
  const out: HTMLElement[] = [];
  for (let a: HTMLElement | null = el; a && a !== root && a !== document.body; a = a.parentElement) {
    for (let s = a.nextElementSibling; s && out.length < 80; s = s.nextElementSibling) {
      if (s instanceof HTMLElement) out.push(s);
    }
  }
  return out;
}

const tops = (els: HTMLElement[]) => els.map((e) => e.getBoundingClientRect().top);

/** Elements that can take a transform for a moment without breaking (not fixed, not already transformed). */
function movable(el: HTMLElement): boolean {
  const cs = getComputedStyle(el);
  return cs.position !== "fixed" && cs.display !== "contents" && (cs.transform === "none" || cs.transform === "");
}

export interface FoldRun {
  /** Jump to the end state at once (a new toggle came before this one finished). */
  finish: () => void;
}

/**
 * Change the layout with `apply`, then glide the elements that moved from where they were to where they now
 * are. `content` (optional) slides in from above (`from: -h`) or out upwards, clipped by its fold.
 * Returns a handle; `done` runs when it settles.
 */
function glide(opts: {
  anchor: HTMLElement;
  measureAfter: () => void;
  restore?: () => void;
  settle?: () => void;
  /** Read after the layout change (so it can use the measured height). */
  content?: () => { el: HTMLElement; from: string; to: string; fadeIn: boolean };
  /** More animations to run with it (cancelled when it settles). */
  extra?: (ms: number) => Animation[];
  ms?: number;
  done?: () => void;
}): FoldRun {
  const { anchor, measureAfter, restore, settle, done } = opts;
  const els = followers(anchor);
  const before = tops(els);
  const h0 = anchor.getBoundingClientRect().height;
  measureAfter();
  const after = tops(els);
  // How far the page below moves: the fold's change in height.
  const dist = anchor.getBoundingClientRect().height - h0;
  const ms = opts.ms ?? foldMs(dist);
  const frames0 = Math.abs(dist) >= 1 ? framedAncestors(anchor, scrollRoot(anchor)) : [];
  // Closing measures the shut layout, then puts the open one back until the glide ends.
  restore?.();
  const vh = window.innerHeight;
  const anims: Animation[] = [];
  const closing = Boolean(restore);
  els.forEach((el, i) => {
    const d = closing ? after[i] - before[i] : before[i] - after[i];
    if (Math.abs(d) < 0.5) return;
    // Only what is on screen at some point of the glide.
    const top = Math.min(before[i], after[i]);
    if (top > vh + 40 || !movable(el)) return;
    const frames = closing
      ? [{ transform: "translate3d(0,0,0)" }, { transform: `translate3d(0,${d}px,0)` }]
      : [{ transform: `translate3d(0,${d}px,0)` }, { transform: "translate3d(0,0,0)" }];
    anims.push(el.animate(frames, { duration: ms, easing: FOLD_EASE, fill: "forwards" }));
  });
  // A panel around the fold grows (or shrinks) at once; its lower edge is revealed (or hidden) with the glide, so
  // its frame moves with what is inside instead of jumping ahead (or lingering, then snapping shut).
  const grow = Math.abs(dist);
  const OUT = "-40px";
  for (const f of frames0) {
    const shut = `inset(${OUT} ${OUT} ${grow}px ${OUT})`;
    const full = `inset(${OUT} ${OUT} ${OUT} ${OUT})`;
    anims.push(f.animate(closing ? [{ clipPath: full }, { clipPath: shut }] : [{ clipPath: shut }, { clipPath: full }], { duration: ms, easing: FOLD_EASE, fill: "forwards" }));
  }
  const content = opts.content?.();
  if (opts.extra) anims.push(...opts.extra(ms));
  if (content) {
    const fade = content.fadeIn
      ? [{ opacity: 0, offset: 0 }, { opacity: 1, offset: 0.65 }, { opacity: 1, offset: 1 }]
      : [{ opacity: 1, offset: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 0, offset: 1 }];
    anims.push(
      content.el.animate(
        [
          { transform: content.from, opacity: fade[0].opacity, offset: 0 },
          { opacity: fade[1].opacity, offset: fade[1].offset },
          { transform: content.to, opacity: fade[2].opacity, offset: 1 },
        ],
        { duration: ms, easing: FOLD_EASE, fill: "forwards" }
      )
    );
  }
  let over = false;
  const end = () => {
    if (over) return;
    over = true;
    // The final layout and the end of every glide land in the same frame: nothing jumps.
    settle?.();
    for (const a of anims) a.cancel();
    done?.();
  };
  if (anims.length === 0) end();
  else {
    // Hold every glide at its first frame until the new layout has been painted, then start them together: the
    // first frame after a layout change is the slow one, and a running clock would skip ahead through it (the
    // fold seemed to jump, then slide).
    for (const a of anims) a.pause();
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (over) return;
        for (const a of anims) a.play();
      })
    );
    Promise.all(anims.map((a) => a.finished)).then(end, () => undefined);
  }
  return { finish: end };
}

/**
 * Open a fold: `box` is shut (height 0, overflow hidden) with `inner` already built inside it. The box takes
 * its full height at once; `inner` slides down out from under the top edge and the rest of the page follows.
 */
export function foldOpen(box: HTMLElement, inner: HTMLElement, done?: () => void, ms?: number): FoldRun {
  if (reduced()) {
    box.style.height = "";
    box.style.overflow = "";
    done?.();
    return { finish: () => undefined };
  }
  let h = 0;
  box.style.overflow = "hidden";
  return glide({
    anchor: box,
    measureAfter: () => {
      box.style.height = "";
      h = box.offsetHeight;
    },
    content: () => ({ el: inner, from: `translate3d(0,${-h}px,0)`, to: "translate3d(0,0,0)", fadeIn: true }),
    settle: () => {
      box.style.overflow = "";
    },
    ms,
    done,
  });
}

/** Shut a fold: `inner` slides up under the top edge while the page below rises with it; then the box is 0 high. */
export function foldClose(box: HTMLElement, inner: HTMLElement, done?: () => void, ms?: number): FoldRun {
  const shut = () => {
    box.style.height = "0px";
    box.style.overflow = "hidden";
  };
  if (reduced()) {
    shut();
    done?.();
    return { finish: () => undefined };
  }
  const h = box.offsetHeight;
  box.style.overflow = "hidden";
  return glide({
    anchor: box,
    measureAfter: () => {
      box.style.height = "0px";
    },
    restore: () => {
      box.style.height = `${h}px`;
    },
    content: () => ({ el: inner, from: "translate3d(0,0,0)", to: `translate3d(0,${-h}px,0)`, fadeIn: false }),
    settle: shut,
    ms,
    done,
  });
}

/**
 * A clamped passage (two lines and "tap for more") opening to its full length or folding back: `apply` changes
 * the layout (drops or sets the clamp), `undo` reverses it. The text changes at once; what lies below glides.
 */
export function clampGlide(el: HTMLElement, apply: () => void, undo: () => void, closing: boolean): FoldRun {
  if (reduced()) {
    apply();
    return { finish: () => undefined };
  }
  return closing
    ? glide({ anchor: el, measureAfter: apply, restore: undo, settle: apply, ms: 260 })
    : glide({ anchor: el, measureAfter: apply, ms: 260 });
}

/**
 * Every `<details>` opens and shuts the same way: a tap on its summary is taken over, the layout changes once,
 * the content fades in where it lands and what lies below glides. Call once.
 */
export function installDetailsMotion() {
  const running = new WeakMap<HTMLDetailsElement, FoldRun>();
  document.addEventListener(
    "click",
    (e) => {
      if (e.defaultPrevented || reduced()) return;
      const summary = (e.target as HTMLElement | null)?.closest?.("summary");
      const d = summary?.parentElement;
      if (!(d instanceof HTMLDetailsElement) || summary !== d.querySelector(":scope > summary")) return;
      e.preventDefault();
      running.get(d)?.finish();
      const opening = !d.open;
      const body = Array.from(d.children).filter((c): c is HTMLElement => c !== summary && c instanceof HTMLElement);
      const run = glide({
        anchor: d,
        measureAfter: () => {
          d.open = opening;
        },
        restore: opening
          ? undefined
          : () => {
              d.open = true;
            },
        settle: opening
          ? undefined
          : () => {
              d.open = false;
            },
        // The content itself fades where it lands (in after a beat, out quickly before what is below covers it).
        extra: (ms) =>
          body.map((b) =>
            b.animate(
              opening
                ? [{ opacity: 0, offset: 0 }, { opacity: 0, offset: 0.15 }, { opacity: 1, offset: 0.75 }, { opacity: 1, offset: 1 }]
                : [{ opacity: 1, offset: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 0, offset: 1 }],
              { duration: ms, easing: "linear", fill: "forwards" }
            )
          ),
        done: () => running.delete(d),
      });
      running.set(d, run);
      if (opening && summary) {
        let bottom = 0;
        for (const b of body) bottom = Math.max(bottom, b.getBoundingClientRect().bottom);
        if (bottom) revealSpan(d, summary.getBoundingClientRect().top, bottom);
      }
    },
    true
  );
}
