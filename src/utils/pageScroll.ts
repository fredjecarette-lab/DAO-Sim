// One place for moving the page: the app scrolls in the window (tabs, halls, pages) or in a sheet that scrolls on
// its own (a skill opened from a sheet, the Guide, the Journal). Every jump goes through here so they all behave
// alike (owner, Dec 2026: "all rigged smoothly and correctly").
//
// Jumps, not smooth scrolls: a long smooth scroll while the new screen is still fading in stuttered on the phone
// (playtest); the screens themselves fade and slide in, so the eye follows.

/** The nearest ancestor that scrolls on its own (a sheet), or null for the window. */
export function scrollParent(el: Element | null): HTMLElement | null {
  for (let p = el?.parentElement ?? null; p && p !== document.body; p = p.parentElement) {
    const oy = getComputedStyle(p).overflowY;
    if ((oy === "auto" || oy === "scroll") && p.scrollHeight > p.clientHeight + 1) return p;
  }
  return null;
}

/** Bottom edge of the app's top bar (what a page's content scrolls under). */
export function topBarBottom(): number {
  return document.querySelector("[data-app-topbar]")?.getBoundingClientRect().bottom ?? 0;
}

/** Bottom edge of the bottom navigation, from the top of the screen (the screen's height when there is none). */
export function bottomNavTop(): number {
  const nav = document.querySelector("[data-app-bottomnav]");
  return nav ? nav.getBoundingClientRect().top : window.innerHeight;
}

/** Where `el`'s scroller shows content from (screen y), its scroll offset and how to move it. */
function scroller(el: Element) {
  const box = scrollParent(el);
  return box
    ? { top: box.getBoundingClientRect().top, y: box.scrollTop, to: (t: number) => box.scrollTo({ top: t, left: 0, behavior: "auto" }) }
    : { top: topBarBottom(), y: window.scrollY, to: (t: number) => window.scrollTo({ top: t, left: 0, behavior: "auto" }) };
}

/** The page to its very top: the window, and the sheet `within` sits in when given. */
export function scrollPageTop(within?: Element | null): void {
  const box = within ? scrollParent(within) : null;
  if (box) {
    if (box.scrollTop > 0) box.scrollTo({ top: 0, left: 0, behavior: "auto" });
    return;
  }
  if (window.scrollY > 0) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/** Bring `el` to sit `gap` px under the top bar (or the sheet's top edge), up or down. */
export function bringToTop(el: Element | null, gap = 8): void {
  if (!el) return;
  const s = scroller(el);
  const target = Math.max(0, s.y + el.getBoundingClientRect().top - s.top - gap);
  if (Math.abs(target - s.y) > 2) s.to(target);
}

/** Only when `el` has gone up under the top bar: bring it back just below it. */
export function keepInView(el: Element | null, gap = 8): void {
  if (!el) return;
  const s = scroller(el);
  const top = el.getBoundingClientRect().top;
  if (top < s.top + 4) s.to(Math.max(0, s.y + top - s.top - gap));
}

/** Run `fn` now and once more after the next layout (pictures and lazily built parts move things). */
export function settle(fn: () => void): () => void {
  fn();
  const raf = requestAnimationFrame(() => requestAnimationFrame(fn));
  return () => cancelAnimationFrame(raf);
}
