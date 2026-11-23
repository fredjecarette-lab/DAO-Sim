// Holds the page still while a window is open. Without it a swipe on a window's dimmed backdrop
// or its header scrolled the screen behind it (playtest, Nov 2026: the world map "jumped" after
// tapping a place, because a touch slid the map under the open place sheet).
//
// Any element with aria-modal="true" (Sheet, ParchmentDialog, Lightbox, dialogue scenes, …)
// locks the page; it unlocks when the last one closes. Scrolling inside a window still works,
// and so does code that scrolls the page (window.scrollTo).

let locked = false;
let queued = false;

function apply() {
  queued = false;
  const want = document.querySelector('[aria-modal="true"]') != null;
  if (want === locked) return;
  locked = want;
  const html = document.documentElement;
  if (want) {
    // On desktop the scrollbar vanishes; keep its width so the page doesn't shift sideways.
    const bar = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    html.style.overscrollBehavior = "none";
    if (bar > 0) html.style.paddingRight = `${bar}px`;
  } else {
    html.style.overflow = "";
    html.style.overscrollBehavior = "";
    html.style.paddingRight = "";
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
