// Warms up pictures the player is likely to open next, one at a time in idle moments, so a window
// opens with its illustration already decoded instead of a blank that pops (playtest, Nov 2026:
// "windows flashing when opening"). Never competes with taps or animations: requestIdleCallback,
// one picture per idle slot.

const seen = new Set<string>();
const queue: { url: string; pin: boolean }[] = [];
// Keep a reference to recent ones so the browser keeps them decoded (bounded, oldest dropped).
const kept: HTMLImageElement[] = [];
const MAX_KEPT = 36;
// Pictures that must be ready whenever their screen opens (the sect and world maps, the halls on the
// sect map): kept for good, outside the rolling window, so a wave of portraits can't push them out.
const pinned: HTMLImageElement[] = [];
let running = false;

type IdleFn = (cb: () => void) => void;
const idle: IdleFn = (cb) => {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(cb, { timeout: 1500 });
  else window.setTimeout(cb, 150);
};

function next() {
  const item = queue.shift();
  if (!item) {
    running = false;
    return;
  }
  const img = new Image();
  img.decoding = "async";
  img.src = item.url;
  if (item.pin) pinned.push(img);
  else {
    kept.push(img);
    if (kept.length > MAX_KEPT) kept.shift();
  }
  const done = () => idle(next);
  if (img.decode) img.decode().then(done, done);
  else {
    img.onload = done;
    img.onerror = done;
  }
}

/** Queue pictures to warm up (duplicates and empties are ignored). `pin` keeps them decoded for good
 *  and puts them first in the queue (map screens). */
export function preloadImages(urls: (string | undefined | null)[], opts: { pin?: boolean } = {}): void {
  if (typeof window === "undefined") return;
  const pin = Boolean(opts.pin);
  const fresh: { url: string; pin: boolean }[] = [];
  for (const u of urls) {
    if (u && !seen.has(u)) {
      seen.add(u);
      fresh.push({ url: u, pin });
    }
  }
  if (pin) queue.unshift(...fresh);
  else queue.push(...fresh);
  if (!running && queue.length) {
    running = true;
    idle(next);
  }
}
