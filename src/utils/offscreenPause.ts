/**
 * Looping animations pause while their card or scene is scrolled out of view (phone heat, Dec 2026: a screen like
 * Cultivate runs some 65 loops at once, and every one costs the phone a little each frame even when nobody can see
 * it). Each Panel and each scene layer gets `.anim-off` while it lies more than a short margin outside the screen;
 * index.css pauses every animation inside it. Nothing visible changes: a loop resumes before it scrolls back in.
 * Transitions are untouched, and no game logic waits on an animation's end.
 */
const WATCHED = ".ui-panel, .sw-layer, .msm-root, [data-ambient]";

export function installOffscreenPause(): void {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) e.target.classList.toggle("anim-off", !e.isIntersecting);
    },
    { rootMargin: "160px 0px" },
  );
  const seen = new WeakSet<Element>();
  const scan = () => {
    timer = 0;
    document.querySelectorAll(WATCHED).forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      io.observe(el);
    });
  };
  // New cards appear as pages open: look for them a moment after the page settles, not on every change.
  let timer = 0;
  const later = () => {
    if (!timer) timer = window.setTimeout(scan, 300);
  };
  new MutationObserver(later).observe(document.body, { childList: true, subtree: true });
  scan();
}
