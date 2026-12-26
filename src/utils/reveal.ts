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

/**
 * For a block that is about to open: `head` is what was tapped (or the block's top), `body` the opened content, laid
 * out but still shut. Measures where it will end, lets `open` give it its room, then scrolls: scrolling first did
 * nothing at the foot of a page (the page wasn't any longer yet), so a picker there unrolled under the bottom nav.
 */
export function revealOpened(head: HTMLElement, body: HTMLElement, open: () => void, margin?: number) {
  const top = head.getBoundingClientRect().top;
  // The content is laid out at full height even while its fold is still shut (only clipped), so its bottom is
  // where the opened block will end.
  const r = body.getBoundingClientRect();
  // A list with its own scroll (max-height) ends at its box, not at its content.
  const own = getComputedStyle(body).overflowY;
  const bottom = r.top + (own === "auto" || own === "scroll" ? body.offsetHeight : body.scrollHeight);
  open();
  // A sheet that grows with its content moves up as it opens, the control with it: measured before, the control's
  // place was stale, and the scroll ran past it to the foot of the opened part (a slip's 41 faces, Dec 2026).
  const moved = head.getBoundingClientRect().top - top;
  revealSpan(head, top + moved, bottom + moved, margin);
}
