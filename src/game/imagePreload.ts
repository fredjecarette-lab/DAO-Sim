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

// Pictures loaded by the start-up screen: kept for the whole session so every list and window opens
// with them ready (small icons, a few MB in all).
const warm: HTMLImageElement[] = [];

/**
 * Loads and decodes pictures now, several at a time, reporting progress (the start-up screen).
 * Never rejects: a picture that fails or takes too long is simply skipped.
 */
export function preloadNow(
  urls: (string | undefined | null)[],
  onProgress?: (done: number, total: number) => void,
  opts: { pin?: boolean; concurrency?: number } = {}
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  const list = [...new Set(urls.filter((u): u is string => Boolean(u)))].filter((u) => !seen.has(u));
  list.forEach((u) => seen.add(u));
  const total = list.length;
  let done = 0;
  let index = 0;
  const one = (url: string) =>
    new Promise<void>((resolve) => {
      const img = new Image();
      img.decoding = "async";
      (opts.pin ? pinned : warm).push(img);
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        done += 1;
        onProgress?.(done, total);
        resolve();
      };
      const timer = window.setTimeout(finish, 8000);
      img.onload = () => {
        const end = () => {
          window.clearTimeout(timer);
          finish();
        };
        if (img.decode) img.decode().then(end, end);
        else end();
      };
      img.onerror = () => {
        window.clearTimeout(timer);
        finish();
      };
      img.src = url;
    });
  const worker = async () => {
    while (index < list.length) await one(list[index++]);
  };
  onProgress?.(0, total);
  return Promise.all(Array.from({ length: Math.min(opts.concurrency ?? 6, Math.max(1, total)) }, worker)).then(() => undefined);
}
