// Folds that open and shut by gliding, never by growing (owner, Dec 2026: “all occasions of menus popping up, expanding
// etc. should run fully smooth”, then “I prefer smooth over snappy”). Animating a fold's height made the browser lay the
// page out on every frame. Here the page is laid out once, with the fold open, and only looks shut: what lies below is
// moved up over it, its own block and the panels around it are cut off at the same line, and that line travels.
//
// One clock moves every part (what lies below, the cut edges, the scroll, a sheet that grows with its contents). They
// used to be separate animations, some run by the phone's compositor and some by the page: the panel's edge fell out of
// step with what was under it, and a fold shut near the foot of a page jumped the page as it ended. The clock never
// skips: after a busy frame it carries on from where it was instead of leaping ahead. A tap in the middle turns the
// glide round from where it stands.

import { holdHeavyWork } from "./motionBusy";
import { revealBy, scrollRoot } from "./reveal";

const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Time of a glide: a taller fold takes a little longer, so a long block doesn't rush past. */
const foldMs = (dist: number) => Math.round(Math.min(560, 340 + Math.abs(dist) * 0.24));

/** The longest step of the clock in one frame (ms): a slow frame is a slight pause, never a leap. */
const MAX_STEP = 26;

/** Slow start, soft landing: cubic-bezier(0.42, 0, 0.16, 1). */
export function foldEase(x: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const at = (a: number, b: number, t: number) => ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) / 2;
    if (at(0.42, 0.16, mid) < x) lo = mid;
    else hi = mid;
  }
  return at(0, 1, (lo + hi) / 2);
}

/** Ancestors (up to the scroller) whose own box shows: a panel's paper, frame or shadow. */
function framedAncestors(el: HTMLElement, root: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  const tall = window.innerHeight * 8;
  for (let a = el.parentElement; a && a !== root && a !== document.body && out.length < 3; a = a.parentElement) {
    // Never the page itself (a shell that holds the bars, or anything taller than a panel would be).
    if (a.tagName === "MAIN" || a.id === "root" || a.offsetHeight > tall) break;
    const cs = getComputedStyle(a);
    const paper = cs.backgroundImage !== "none" || !/rgba\(0, 0, 0, 0\)|transparent/.test(cs.backgroundColor);
    const edge = cs.boxShadow !== "none" || parseFloat(cs.borderBottomWidth) > 0;
    if ((paper || edge) && (cs.clipPath === "none" || clips.has(a)) && cs.position !== "fixed") out.push(a);
  }
  return out;
}

/** What may move when `el` changes height: its later siblings, and those of each ancestor up to the scroller. */
function followers(el: HTMLElement, root: HTMLElement): HTMLElement[] {
  const out: HTMLElement[] = [];
  for (let a: HTMLElement | null = el; a && a !== root && a !== document.body; a = a.parentElement) {
    for (let s = a.nextElementSibling; s && out.length < 80; s = s.nextElementSibling) {
      if (s instanceof HTMLElement) out.push(s);
    }
  }
  return out;
}

const pageScroll = (root: HTMLElement) => root === document.body;
const readScroll = (root: HTMLElement) => (pageScroll(root) ? window.scrollY : root.scrollTop);
const writeScroll = (root: HTMLElement, y: number) => {
  if (pageScroll(root)) window.scrollTo({ top: y, behavior: "instant" });
  else root.scrollTop = y;
};

/** Which style can move `el` without undoing a move of its own (null: leave it where it is). */
function mover(el: HTMLElement): "translate" | "transform" | null {
  const cs = getComputedStyle(el);
  if (cs.position === "fixed" || cs.display === "contents" || cs.display === "none") return null;
  if (!cs.translate || cs.translate === "none") return "translate";
  return cs.transform === "none" ? "transform" : null;
}

/** One style of one element, shared by every glide that touches it at once (their amounts add up). */
class Shared {
  private by = new Map<object, number>();
  constructor(
    private show: (sum: number) => void,
    private clear: () => void
  ) {}
  put(key: object, v: number) {
    this.by.set(key, v);
    this.draw();
  }
  drop(key: object) {
    if (!this.by.delete(key)) return;
    if (this.by.size) this.draw();
    else this.clear();
  }
  private draw() {
    let sum = 0;
    for (const v of this.by.values()) sum += v;
    this.show(sum);
  }
}

const moves = new Map<HTMLElement, Shared>();
const clips = new Map<HTMLElement, Shared>();

/** `el` moved down by so many px. */
function moveOf(el: HTMLElement): Shared | null {
  const had = moves.get(el);
  if (had) return had;
  const by = mover(el);
  if (!by) return null;
  const was = el.style[by];
  const will = el.style.willChange;
  el.style.willChange = will || "transform";
  const m = new Shared(
    (y) => (el.style[by] = by === "translate" ? `0px ${y}px` : `translate3d(0,${y}px,0)`),
    () => {
      el.style[by] = was;
      el.style.willChange = will;
      moves.delete(el);
    }
  );
  moves.set(el, m);
  return m;
}

/** `el` cut off by so many px at its foot. `frame`: a panel, which keeps its rounded lower corners. */
function clipOf(el: HTMLElement, frame: boolean): Shared {
  const had = clips.get(el);
  if (had) return had;
  const was = el.style.clipPath;
  const r = frame ? parseFloat(getComputedStyle(el).borderBottomLeftRadius) || 0 : 0;
  const c = new Shared(
    (h) => (el.style.clipPath = frame ? (h < 0.5 ? "inset(-40px)" : `inset(-1px -1px ${h}px -1px round ${r}px)`) : `inset(0px 0px ${Math.max(0, h)}px 0px)`),
    () => {
      el.style.clipPath = was;
      clips.delete(el);
    }
  );
  clips.set(el, c);
  return c;
}

interface Live {
  root: HTMLElement;
  anchor: HTMLElement;
  letGo: () => void;
  toOpen: () => boolean;
  /** How much of it still shows (px). */
  left: () => number;
}
const live = new Set<Live>();

export interface FoldRun {
  /** Jump to the end state at once. */
  finish: () => void;
  /** Go the other way from where it stands (a second tap before it ended). */
  turn: (open: boolean, done?: () => void) => void;
}

interface Layout {
  tops: number[];
  frames: number[];
  height: number;
  /** The block's lower edge, inside the scroller. */
  foot: number;
  scroll: number;
  panelTop: number;
  panelHeight: number;
}

/**
 * Glide a block between its shut and its open layout. `lay(open)` sets either one; `end(open)` tidies up when the glide
 * has arrived there.
 */
function glide(opts: {
  anchor: HTMLElement;
  opening: boolean;
  lay: (open: boolean) => void;
  end?: (open: boolean) => void;
  /** What fades with the opening (the fold's contents). */
  fade?: () => HTMLElement[];
  /** Scroll the opened part into view as it opens: the control that opened it. */
  reveal?: HTMLElement | null;
  ms?: number;
  done?: () => void;
}): FoldRun {
  const { anchor, lay, end } = opts;
  const root = scrollRoot(anchor);
  const els = followers(anchor, root);
  const frames = framedAncestors(anchor, root);
  // A sheet or card that grows with its contents: its panel, and what sits under its scrolling body (the footer).
  const panel = pageScroll(root) ? null : root.closest<HTMLElement>('[role="dialog"]');
  const measure = (): Layout => {
    // Places are counted inside the scroller, so a scroll or a growing sheet does not count as a move of its own.
    const zero = (pageScroll(root) ? 0 : root.getBoundingClientRect().top) - readScroll(root);
    const box = panel?.getBoundingClientRect();
    return {
      tops: els.map((e) => e.getBoundingClientRect().top - zero),
      frames: frames.map((f) => f.offsetHeight),
      height: anchor.getBoundingClientRect().height,
      foot: anchor.getBoundingClientRect().bottom - zero,
      scroll: readScroll(root),
      panelTop: box?.top ?? 0,
      panelHeight: box?.height ?? 0,
    };
  };

  const y0 = readScroll(root);
  const before = measure();
  lay(opts.opening);
  const after = measure();
  const open = opts.opening ? after : before;
  const shut = opts.opening ? before : after;
  // The glide itself always runs in the open layout.
  if (!opts.opening) lay(true);
  // Measuring the shut layout may have cut the scroll short (a fold at the foot of a page): back to where it was.
  if (Math.abs(readScroll(root) - y0) > 0.5) writeScroll(root, y0);

  const key = {};
  const cut = open.height - shut.height;
  // Another fold of the same page still on its way (one item opens as the other shuts): what it will take away above
  // this one counts for where this one ends, and only the newest steers the scroll.
  let above = 0;
  for (const r of live) {
    if (r.root !== root) continue;
    r.letGo();
    if (!r.toOpen() && r.anchor.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING) above += r.left();
  }
  const scroll = {
    open: opts.opening && opts.reveal ? y0 + revealBy(opts.reveal, anchor, root, above) : y0,
    shut: opts.opening ? y0 : shut.scroll,
  };

  // A list longer than the screen: its lower edge travels only what can be seen, else it spent the whole glide below
  // the screen and rushed past at the end.
  const vh = window.innerHeight;
  const bodyTop = pageScroll(root) ? 0 : root.getBoundingClientRect().top;
  const unseen = cut > 0 ? Math.min(0.95, Math.max(0, (open.foot - scroll.open + bodyTop - vh - 60) / cut)) : 0;
  const seen = (k: number) => (k <= 0 ? 0 : unseen + (1 - unseen) * k);

  /** Each draws one part at `k`: 0 looks open, 1 looks shut. */
  const parts: ((k: number) => void)[] = [];
  const undo: (() => void)[] = [];
  const move = (el: HTMLElement, d: number, at = seen) => {
    if (Math.abs(d) < 0.5) return;
    const m = moveOf(el);
    if (!m) return;
    parts.push((k) => m.put(key, d * at(k)));
    undo.push(() => m.drop(key));
  };
  const clip = (el: HTMLElement, h: number, frame: boolean, at = seen) => {
    if (Math.abs(h) < 1) return;
    const c = clipOf(el, frame);
    parts.push((k) => c.put(key, h * at(k)));
    undo.push(() => c.drop(key));
  };
  els.forEach((el, i) => {
    // Only what is on the screen at some point of the glide.
    const highest = Math.min(open.tops[i], shut.tops[i]) - Math.max(scroll.open, scroll.shut);
    if (highest <= vh + 60) move(el, shut.tops[i] - open.tops[i]);
  });
  // The block itself is uncovered (or covered) in place, never stretched and never under what lies below it; the panels
  // around it keep their rounded lower corners while their edge travels.
  clip(anchor, cut, false);
  frames.forEach((f, i) => clip(f, open.frames[i] - shut.frames[i], true));
  if (panel) {
    const plain = (k: number) => k;
    const grow = open.panelHeight - shut.panelHeight;
    const rise = shut.panelTop - open.panelTop;
    if (Math.abs(grow) >= 1 && panel.parentElement) {
      move(panel.parentElement, rise, plain);
      clip(root, grow, false, plain);
      for (let a: HTMLElement | null = root; a && a !== panel; a = a.parentElement)
        for (let n = a.nextElementSibling; n; n = n.nextElementSibling) if (n instanceof HTMLElement) move(n, -grow, plain);
      // A centred card has its lower edge in view.
      if (Math.abs(rise - grow) > 1) clip(panel, grow, true, plain);
    }
  }
  for (const el of opts.fade?.() ?? []) {
    const was = el.style.opacity;
    undo.push(() => (el.style.opacity = was));
    // Solid through most of the way: contents that were gone before their panel shut left an empty box.
    parts.push((k) => (el.style.opacity = String(Math.min(1, (1 - k) / 0.45))));
    move(el, -Math.min(18, cut * 0.12), (k) => k);
  }
  let steer = Math.abs(scroll.open - scroll.shut) > 0.5;
  // A finger on the page has the scroll at once.
  const letGo = () => {
    steer = false;
  };
  if (steer) {
    parts.push((k) => {
      if (steer) writeScroll(root, scroll.open + (scroll.shut - scroll.open) * k);
    });
    window.addEventListener("touchstart", letGo, { passive: true });
    window.addEventListener("wheel", letGo, { passive: true });
  }

  const ms = opts.ms ?? foldMs(cut * (1 - unseen));
  let toOpen = opts.opening;
  let done = opts.done;
  let from = opts.opening ? 1 : 0;
  let k = from;
  let t = 0;
  let over = false;
  let last = -1;
  let hold = 2;
  const draw = () => parts.forEach((p) => p(k));
  const self = { root, anchor, letGo, toOpen: () => toOpen, left: () => cut * (1 - k) };
  live.add(self);
  const settle = () => {
    if (over) return;
    over = true;
    live.delete(self);
    window.removeEventListener("touchstart", letGo);
    window.removeEventListener("wheel", letGo);
    // The final layout and the end of every move land in the same frame: nothing jumps.
    undo.forEach((u) => u());
    if (!toOpen) lay(false);
    end?.(toOpen);
    done?.();
  };
  const step = (now: number) => {
    if (over) return;
    // The first frames after a new layout are the slow ones: the parts wait in place until it has been painted.
    if (hold > 0) {
      hold -= 1;
      last = now;
    } else {
      t += Math.min(MAX_STEP, Math.max(0, now - last));
      last = now;
    }
    const to = toOpen ? 0 : 1;
    const span = Math.max(1, ms * Math.max(0.35, Math.abs(to - from)));
    if (t >= span) {
      settle();
      return;
    }
    k = from + (to - from) * foldEase(t / span);
    draw();
    holdHeavyWork(120);
    requestAnimationFrame(step);
  };
  if (parts.length === 0) settle();
  else {
    draw();
    holdHeavyWork(ms + 150);
    requestAnimationFrame(step);
  }
  return {
    finish: settle,
    turn: (o, d) => {
      done = d;
      if (over || o === toOpen) return;
      toOpen = o;
      from = k;
      t = 0;
    },
  };
}

/**
 * Open or shut a fold: `box` holds `inner`, already built. The box takes its full height at once and is uncovered from
 * the top while the page below makes room; shutting runs the same way back. `head`: what was tapped (kept in view).
 */
export function foldTo(box: HTMLElement, inner: HTMLElement, open: boolean, head?: HTMLElement | null, done?: () => void, ms?: number): FoldRun {
  const lay = (o: boolean) => {
    box.style.height = o ? "" : "0px";
    box.style.overflow = "hidden";
  };
  const end = (o: boolean) => {
    box.style.overflow = o ? "" : "hidden";
  };
  if (reduced()) {
    lay(open);
    end(open);
    done?.();
    return { finish: () => undefined, turn: (o, d) => (lay(o), end(o), d?.()) };
  }
  return glide({ anchor: box, opening: open, lay, end, fade: () => [inner], reveal: open ? head ?? box : null, ms, done });
}

/** Glides a tap can turn round (clamped passages and `<details>`), by the block that opens. */
const tapped = new WeakMap<HTMLElement, { run: FoldRun; open: boolean }>();

/**
 * A clamped passage (two lines and "tap for more") opening to its full length or folding back: `apply` changes the
 * layout (drops or sets the clamp), `undo` reverses it. The rest of the text is uncovered as what lies below makes room.
 */
export function clampGlide(el: HTMLElement, apply: () => void, undo: () => void, closing: boolean): FoldRun {
  if (reduced()) {
    apply();
    return { finish: () => undefined, turn: () => undefined };
  }
  // Tapped again before it ended: it turns round.
  const going = tapped.get(el);
  if (going) {
    going.open = !going.open;
    going.run.turn(going.open, () => tapped.delete(el));
    return going.run;
  }
  let now = closing;
  const lay = (open: boolean) => {
    if (open === now) return;
    now = open;
    if (open !== closing) apply();
    else undo();
  };
  let ended = false;
  const run = glide({
    anchor: el,
    opening: !closing,
    lay,
    done: () => {
      ended = true;
      tapped.delete(el);
    },
  });
  if (!ended) tapped.set(el, { run, open: !closing });
  return run;
}

/**
 * A block that changes for another kind of itself (cards for rows): the new one shows at once, softly (from `soft` opacity), and what lies
 * below glides to its new place.
 */
export function swapGlide(el: HTMLElement, apply: () => void, soft = 0.35) {
  if (reduced()) {
    apply();
    return;
  }
  const root = scrollRoot(el);
  const els = followers(el, root);
  const was = els.map((e) => e.getBoundingClientRect().top);
  const h0 = el.offsetHeight;
  apply();
  const h1 = el.offsetHeight;
  const ms = foldMs(h1 - h0);
  const easing = "cubic-bezier(0.42, 0, 0.16, 1)";
  holdHeavyWork(ms + 150);
  els.forEach((e, i) => {
    const d = was[i] - e.getBoundingClientRect().top;
    if (Math.abs(d) < 0.5 || mover(e) !== "translate") return;
    e.animate([{ translate: `0px ${d}px` }, { translate: "0px 0px" }], { duration: ms, easing });
  });
  el.animate([{ opacity: soft }, { opacity: 1 }], { duration: ms, easing: "ease-out" });
  if (h1 > h0) el.animate([{ clipPath: `inset(0 0 ${h1 - h0}px 0)` }, { clipPath: "inset(0 0 0px 0)" }], { duration: ms, easing });
}

/**
 * Every `<details>` opens and shuts the same way: a tap on its summary is taken over, the layout changes once, the
 * content is uncovered where it lies and what is below glides. Call once.
 */
export function installDetailsMotion() {
  document.addEventListener(
    "click",
    (e) => {
      if (e.defaultPrevented || reduced()) return;
      const summary = (e.target as HTMLElement | null)?.closest?.("summary");
      const d = summary?.parentElement;
      if (!(d instanceof HTMLDetailsElement) || summary !== d.querySelector(":scope > summary")) return;
      e.preventDefault();
      const going = tapped.get(d);
      let ended = false;
      const done = () => {
        ended = true;
        tapped.delete(d);
      };
      if (going) {
        going.open = !going.open;
        going.run.turn(going.open, done);
        return;
      }
      const opening = !d.open;
      const body = () => Array.from(d.children).filter((c): c is HTMLElement => c !== summary && c instanceof HTMLElement);
      const run = glide({
        anchor: d,
        opening,
        lay: (o) => {
          d.open = o;
        },
        fade: body,
        reveal: opening ? (summary as HTMLElement) : null,
        done,
      });
      if (!ended) tapped.set(d, { run, open: opening });
    },
    true
  );
}
