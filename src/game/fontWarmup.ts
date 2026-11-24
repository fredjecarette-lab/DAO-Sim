// Loads, up front, every font piece the game's text can need, so no window ever shows lettering in a
// stand-in font that swaps a moment later (playtest, Nov 2026: "some pop in, some windows flickering
// on opening"). The brush font of the seals (Ma Shan Zheng) and the heading font (Yuji Syuku) come in
// ~200 pieces split by Unicode range; the browser fetches a piece only when a character first needs it,
// and draws a stand-in until then. Spectral's other weights and italics likewise load on first use.
//
// The start-up screen awaits warmFonts(): it loads each @font-face whose range covers a character the
// game uses (the list is gathered from the source at build time: virtual:game-glyphs).

import GLYPHS from "virtual:game-glyphs";

function parseRanges(range: string): [number, number][] {
  const out: [number, number][] = [];
  for (const raw of range.split(",")) {
    const part = raw.trim().replace(/^U\+/i, "");
    if (!part) continue;
    if (part.includes("?")) {
      out.push([parseInt(part.replace(/\?/g, "0"), 16), parseInt(part.replace(/\?/g, "F"), 16)]);
    } else if (part.includes("-")) {
      const [a, b] = part.split("-");
      out.push([parseInt(a, 16), parseInt(b, 16)]);
    } else {
      const n = parseInt(part, 16);
      out.push([n, n]);
    }
  }
  return out;
}

/** The characters the game's text is made of: plain ASCII plus everything gathered from the source. */
function gameCodePoints(): number[] {
  const cps: number[] = [];
  for (let c = 0x20; c <= 0x7e; c++) cps.push(c);
  for (const ch of GLYPHS) cps.push(ch.codePointAt(0)!);
  return cps;
}

/**
 * Loads every font face (all families, weights and styles the CSS declares) that draws at least one
 * character the game uses. Never rejects; resolves when all are in (or have failed).
 */
export function warmFonts(onProgress?: (done: number, total: number) => void): Promise<void> {
  const set = typeof document !== "undefined" ? document.fonts : undefined;
  if (!set || typeof set.forEach !== "function") return Promise.resolve();
  const cps = gameCodePoints();
  const all: { face: FontFace; ranges: [number, number][]; seal: boolean }[] = [];
  set.forEach((face) => {
    if (face.status !== "unloaded") return;
    all.push({ face, ranges: parseRanges(face.unicodeRange || "U+0-10FFFF"), seal: /ma shan zheng/i.test(face.family) });
  });
  const covers = (ranges: [number, number][], cp: number) => ranges.some(([a, b]) => cp >= a && cp <= b);
  // Chinese characters are drawn in the brush font (seals); the heading font only stands in for those
  // the brush font lacks (it is a simplified-Chinese font: 劍, 參, 廢… come from the heading font).
  // So the heading font's Chinese pieces are loaded only for those: half the pieces, a quicker start.
  const sealCjk = cps.filter((cp) => cp >= 0x2e80 && all.some((f) => f.seal && covers(f.ranges, cp)));
  const sealSet = new Set(sealCjk);
  const first = all.filter((f) => cps.some((cp) => (f.seal || !sealSet.has(cp)) && covers(f.ranges, cp)));
  let done = 0;
  let total = first.length;
  const load = (f: FontFace) =>
    f
      .load()
      .catch(() => undefined)
      .then(() => onProgress?.(++done, total));
  onProgress?.(0, total);
  return Promise.all(first.map((f) => load(f.face))).then(() => {
    // Which of those characters the brush font turned out not to draw (its pieces cover a range, not
    // every character in it): the stand-in font draws them, so its pieces for them load too.
    const missing = sealCjk.filter((cp) => !brushDraws(String.fromCodePoint(cp)));
    const rest = all.filter((f) => !f.seal && !first.includes(f) && missing.some((cp) => covers(f.ranges, cp)));
    total += rest.length;
    return Promise.all(rest.map((f) => load(f.face))).then(() => undefined);
  });
}

let probe: CanvasRenderingContext2D | null | undefined;
/** Ink of a character drawn small in a font stack (a cheap fingerprint of the glyph used). */
function ink(ch: string, font: string): string {
  const c = probe!;
  c.clearRect(0, 0, 24, 24);
  c.font = font;
  c.fillText(ch, 0, 20);
  const d = c.getImageData(0, 0, 24, 24).data;
  let sum = 0;
  let weighted = 0;
  for (let i = 3; i < d.length; i += 4) {
    sum += d[i];
    weighted += d[i] * (i >> 2);
  }
  return `${sum}:${weighted}`;
}
/** Whether the (loaded) brush font has a glyph for a character: drawn with it first in the stack, it
 *  looks different from the stand-in alone (a missing glyph falls through to the stand-in). */
function brushDraws(ch: string): boolean {
  if (probe === undefined) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 24;
    probe = canvas.getContext("2d", { willReadFrequently: true });
  }
  if (!probe) return true;
  return ink(ch, '20px "Ma Shan Zheng", serif') !== ink(ch, "20px serif");
}
