// Warms up pictures the player is likely to open next, one at a time in idle moments, so a window
// opens with its illustration already decoded instead of a blank that pops (playtest, Nov 2026:
// "windows flashing when opening"). Never competes with taps or animations: requestIdleCallback,
// one picture per idle slot.

const seen = new Set<string>();
const queue: string[] = [];
// Keep a reference to recent ones so the browser keeps them decoded (bounded, oldest dropped).
const kept: HTMLImageElement[] = [];
const MAX_KEPT = 36;
let running = false;

type IdleFn = (cb: () => void) => void;
const idle: IdleFn = (cb) => {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 1500 });
  else window.setTimeout(cb, 150);
};

function next() {
  const url = queue.shift();
  if (!url) {
    running = false;
    return;
  }
  const img = new Image();
  img.decoding = "async";
  img.src = url;
  kept.push(img);
  if (kept.length > MAX_KEPT) kept.shift();
  const done = () => idle(next);
  if (img.decode) img.decode().then(done, done);
  else {
    img.onload = done;
    img.onerror = done;
  }
}

/** Queue pictures to warm up (duplicates and empties are ignored). */
export function preloadImages(urls: (string | undefined | null)[]): void {
  if (typeof window === "undefined") return;
  for (const u of urls) {
    if (u && !seen.has(u)) {
      seen.add(u);
      queue.push(u);
    }
  }
  if (!running && queue.length) {
    running = true;
    idle(next);
  }
}
