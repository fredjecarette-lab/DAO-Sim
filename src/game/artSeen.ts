// The gallery fills up as you play (Session 7): a picture appears in the Lore Archive's gallery only
// once it has been shown to you somewhere in the game. One capturing listener on the document notices
// every <img> that finishes loading; if its file is one of the gallery's pictures, it is recorded
// (and saved in GameState.seenArt). Pictures inside an element marked `data-no-art-seen` (the Lore
// Archive itself) never count, so browsing the gallery can't unlock it. The books' and the Walk's own paintings
// wait to be tapped instead (`data-art-tap`, components/ArtReveal.tsx): a faint gold edge marks one not yet kept,
// and seeing it whole keeps it.

/** A stable key for a picture: its path, without origin or query ("/src/assets/images/x.webp"). */
export function artKey(src: string): string {
  try {
    return decodeURI(new URL(src, "http://local").pathname);
  } catch {
    return src;
  }
}

let universe: Set<string> | null = null;
const seen = new Set<string>();
let listener: ((keys: string[]) => void) | null = null;
let pending: string[] = [];
let flushTimer: ReturnType<typeof setTimeout> | null = null;

/** The gallery's pictures: only these are recorded (icons and UI art are not). */
export function setGalleryUniverse(urls: Iterable<string>): void {
  universe = new Set([...urls].map(artKey));
}

/** Load what the save has already seen. */
export function seedSeenArt(keys: Iterable<string>): void {
  for (const k of keys) seen.add(artKey(k));
}

export function hasSeenArt(url: string): boolean {
  return seen.has(artKey(url));
}

/** A gallery picture not kept yet (marked new where it waits to be tapped). */
export function isNewArt(url: string | undefined): boolean {
  if (!url) return false;
  const k = artKey(url);
  return Boolean(universe?.has(k)) && !seen.has(k);
}

/** Called with newly seen picture keys (batched), so the game can save them. */
export function onArtSeen(cb: (keys: string[]) => void): void {
  listener = cb;
}

export function markArtSeen(url: string): void {
  const k = artKey(url);
  if (!k || seen.has(k) || (universe && !universe.has(k))) return;
  seen.add(k);
  pending.push(k);
  if (!flushTimer) {
    flushTimer = setTimeout(() => {
      flushTimer = null;
      const batch = pending;
      pending = [];
      listener?.(batch);
    }, 400);
  }
}

let paused = 0;
/** While the Lore Archive is open nothing counts as seen (its sheets and lightbox render elsewhere). */
export function pauseArtSeen(on: boolean): void {
  paused = Math.max(0, paused + (on ? 1 : -1));
}

let installed = false;
/** Start noticing pictures as they load (call once, before the first render). */
export function installArtSeenCapture(doc: Document = document): void {
  if (installed) return;
  installed = true;
  doc.addEventListener(
    "load",
    (e) => {
      const t = e.target;
      if (paused > 0 || !(t instanceof HTMLImageElement) || t.closest("[data-no-art-seen], [data-art-tap]")) return;
      markArtSeen(t.currentSrc || t.src);
    },
    true
  );
}
