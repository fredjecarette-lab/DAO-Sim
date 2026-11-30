// A small copy of a picture, for places that show it tiny (the sect map's hall medals and strolling companions).
// The build writes one beside every picture in src/assets/images (vite.config.ts, shortest side 256 px: sharp on a
// phone at the size these are drawn), so the phone decodes a few hundred kilobytes instead of a dozen full
// paintings each time the map opens (playtest: the sect map loaded slowly). The originals stay as they are and
// are used everywhere a picture is shown large. In dev there are no copies, so the original is used.

const SMALL_DIR = "/src/assets/images/s/";

export function smallArt(url: string | undefined): string | undefined {
  if (!url || !import.meta.env.PROD) return url;
  const m = /^\/src\/assets\/images\/([^/?#]+\.webp)$/i.exec(url);
  return m ? SMALL_DIR + m[1] : url;
}
