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

/** For a block that is about to open: `head` is what was tapped (or the block's top), `body` the opened content. */
export function revealOpened(head: HTMLElement, body: HTMLElement, margin?: number) {
  const top = head.getBoundingClientRect().top;
  // The content is laid out at full height even while its fold is still shut (only clipped), so its bottom is
  // where the opened block will end.
  const r = body.getBoundingClientRect();
  // A list with its own scroll (max-height) ends at its box, not at its content.
  const own = getComputedStyle(body).overflowY;
  const bottom = r.top + (own === "auto" || own === "scroll" ? body.offsetHeight : body.scrollHeight);
  revealSpan(head, top, bottom, margin);
}

/** `<details>` anywhere ease open by themselves (index.css); this brings an opened one into view. Call once. */
export function installDetailsReveal() {
  document.addEventListener(
    "toggle",
    (e) => {
      const d = e.target;
      if (!(d instanceof HTMLDetailsElement) || !d.open) return;
      const summary = d.querySelector("summary");
      let bottom = 0;
      for (const ch of Array.from(d.children)) if (ch !== summary) bottom = Math.max(bottom, (ch as HTMLElement).getBoundingClientRect().bottom);
      if (!bottom) return;
      revealSpan(d, (summary ?? d).getBoundingClientRect().top, bottom);
    },
    true
  );
}
