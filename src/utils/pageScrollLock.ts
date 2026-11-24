// Holds the page still while a window is open. Without it a swipe on a window's dimmed backdrop
// or its header scrolled the screen behind it (playtest, Nov 2026: the world map "jumped" after
// tapping a place, because a touch slid the map under the open place sheet).
//
// Any element with aria-modal="true" (Sheet, ParchmentDialog, Lightbox, dialogue scenes, …)
// locks the page; it unlocks when the last one closes. Scrolling inside a window still works,
// and so does code that scrolls the page (window.scrollTo).
//
// It does so by cancelling the touch (and wheel) gestures that would scroll the page, NOT by setting
// overflow: hidden on <html>. Toggling the root's overflow makes the Android WebView rebuild the page's
// scrolling layer: for a frame the page was missing and the WebView's dark start-up colour showed
// through (playtest, Nov 2026: "black flickering in the background when opening settings").

let locked = false;
let queued = false;

/** Can this gesture scroll something inside the window it started in? */
function scrollsInside(target: EventTarget | null, dx: number, dy: number): boolean {
  let el = target instanceof Element ? target : null;
  const modal = el?.closest('[aria-modal="true"]');
  if (!el || !modal) return false; // the backdrop, or anything outside a window
  // Sliders, text fields and the like handle their own touches.
  if (el.closest("input, textarea, select, [contenteditable='true'], [data-own-touch]")) return true;
  for (; el; el = el.parentElement) {
    const cs = getComputedStyle(el);
    const vertical = Math.abs(dy) >= Math.abs(dx);
    if (vertical && (cs.overflowY === "auto" || cs.overflowY === "scroll") && el.scrollHeight > el.clientHeight + 1) return true;
    if (!vertical && (cs.overflowX === "auto" || cs.overflowX === "scroll") && el.scrollWidth > el.clientWidth + 1) return true;
    if (el === modal) break;
  }
  return false;
}

let startX = 0;
let startY = 0;
const onTouchStart = (e: TouchEvent) => {
  const t = e.touches[0];
  if (t) {
    startX = t.clientX;
    startY = t.clientY;
  }
};
const onTouchMove = (e: TouchEvent) => {
  if (!locked || !e.cancelable || e.touches.length > 1) return;
  const t = e.touches[0];
  if (!t) return;
  if (!scrollsInside(e.target, t.clientX - startX, t.clientY - startY)) e.preventDefault();
};
const onWheel = (e: WheelEvent) => {
  if (locked && !scrollsInside(e.target, e.deltaX, e.deltaY)) e.preventDefault();
};

function apply() {
  queued = false;
  const want = document.querySelector('[aria-modal="true"]') != null;
  if (want === locked) return;
  locked = want;
  // Non-passive listeners only while a window is open: otherwise every page scroll would wait on them.
  if (want) {
    document.addEventListener("touchstart", onTouchStart, { passive: true });
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    document.addEventListener("wheel", onWheel, { passive: false });
  } else {
    document.removeEventListener("touchstart", onTouchStart);
    document.removeEventListener("touchmove", onTouchMove);
    document.removeEventListener("wheel", onWheel);
  }
}

export function installPageScrollLock(): void {
  if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(apply);
  };
  new MutationObserver(schedule).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["aria-modal"],
  });
  schedule();
}
