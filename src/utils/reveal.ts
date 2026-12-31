// Bring something that just opened into view (owner, Dec 2026: a fold or a picker that unrolled below the screen's
// edge stayed hidden until you scrolled). One smooth scroll of the nearest scroller (the page, or the sheet the
// thing sits in), just far enough to show the opened part above the bottom nav, never so far that the control you
// tapped slides under the top bar. Measures once and lets the browser animate the scroll (no per-frame work).

const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function scroller(el: HTMLElement): HTMLElement | null {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight + 1) return p;
  }
  return null;
}

const cssPx = (name: string) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;

/**
 * Scroll so the span from `top` (the control that opened it) to `bottom` (where the opened part will end, in
 * viewport px) shows. `anchor` is any element inside the scroller.
 */
export function revealSpan(anchor: HTMLElement, top: number, bottom: number, margin = 16) {
  const box = scroller(anchor);
  let viewTop: number;
  let viewBottom: number;
  if (box) {
    const r = box.getBoundingClientRect();
    viewTop = r.top;
    viewBottom = r.bottom;
  } else {
    const bar = document.querySelector<HTMLElement>("[data-app-topbar]");
    viewTop = bar ? bar.getBoundingClientRect().bottom : cssPx("--topbar-h");
    const nav = document.querySelector<HTMLElement>('nav[aria-label="Mobile Navigation"]');
    viewBottom = nav && nav.offsetHeight ? nav.getBoundingClientRect().top : window.innerHeight;
  }
  const need = bottom + margin - viewBottom;
  if (need <= 4) return;
  // Never past the control that opened it.
  const by = Math.min(need, top - viewTop - margin);
  if (by <= 4) return;
  const behavior: ScrollBehavior = reduced() ? "auto" : "smooth";
  if (box) box.scrollBy({ top: by, behavior });
  else window.scrollBy({ top: by, behavior });
}

/** The scroller a thing sits in: a sheet's body, else the page (document.body). */
export function scrollRoot(el: HTMLElement): HTMLElement {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if (oy === "auto" || oy === "scroll") return p;
  }
  return document.body;
}

/**
 * How far to scroll so an opened `block` shows, never past `head` (what was tapped). Measured with the block already
 * open; the glide (utils/foldMotion.ts) then moves the scroll on its own clock. `above`: what a fold above this one,
 * shutting at the same time, will still take away.
 */
export function revealBy(head: HTMLElement, block: HTMLElement, root: HTMLElement, above = 0, margin = 16): number {
  const page = root === document.body;
  const box = root.getBoundingClientRect();
  const nav = page ? document.querySelector<HTMLElement>('nav[aria-label="Mobile Navigation"]') : null;
  const bar = page ? document.querySelector<HTMLElement>("[data-app-topbar]") : null;
  const viewTop = page ? (bar ? bar.getBoundingClientRect().bottom : cssPx("--topbar-h")) : box.top;
  const viewBottom = page ? (nav && nav.offsetHeight ? nav.getBoundingClientRect().top : window.innerHeight) : box.bottom;
  const top = head.getBoundingClientRect().top - above;
  const bottom = block.getBoundingClientRect().bottom - above;
  // What was tapped would end above the view (the one shutting above it was tall): back up to it.
  if (top < viewTop) return above > 0 ? top - viewTop - margin : 0;
  const need = bottom + margin - viewBottom;
  const by = Math.min(need, top - viewTop - margin);
  if (need <= 4 || by <= 4) return 0;
  const [y, max] = page
    ? [window.scrollY, document.documentElement.scrollHeight - window.innerHeight]
    : [root.scrollTop, root.scrollHeight - root.clientHeight];
  return Math.min(by, Math.max(0, max - y));
}
