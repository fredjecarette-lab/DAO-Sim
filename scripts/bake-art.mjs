// Bakes the game's ink-wash textures (SVG turbulence / blur filters) into plain images once,
// so phones show the painted look without running the filters live.
// Run after changing any source below:  npm run bake-art
// Needs Playwright's Chromium (preinstalled in dev containers) and sharp.
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import sharp from "sharp";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const out = (p) => path.join(root, "src/art", p);

// Original filter-based sources (exactly the look before the performance pass).
const PAPER_NOISE = `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .2  0 0 0 0 .2  0 0 0 0 .24  0 0 0 .1 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
const INK_MIST = `<svg xmlns='http://www.w3.org/2000/svg' width='720' height='720'><filter id='m'><feTurbulence type='fractalNoise' baseFrequency='.0045' numOctaves='4' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .27  0 0 0 0 .28  0 0 0 0 .32  0 0 0 -1.6 1.05'/></filter><rect width='100%' height='100%' filter='url(#m)' opacity='.5'/></svg>`;
const WALK_PAPER = `<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .3  0 0 0 0 .3  0 0 0 0 .32  0 0 0 .08 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
const MOUNTAINS = fs.readFileSync(out("ink-mountains.svg"), "utf8");
/** Soft, irregular medallion edge (sect map). */
const mask = (seed) =>
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>` +
  `<filter id='f' x='-20%' y='-20%' width='140%' height='140%'>` +
  `<feTurbulence type='fractalNoise' baseFrequency='0.045' numOctaves='2' seed='${seed}'/>` +
  `<feDisplacementMap in='SourceGraphic' scale='10'/>` +
  `<feGaussianBlur stdDeviation='1.8'/></filter>` +
  `<circle cx='50' cy='50' r='41' fill='black' filter='url(#f)'/></svg>`;

const JOBS = [
  { svg: PAPER_NOISE, w: 240, h: 240, scale: 1.5, q: 50, file: "paper-noise.webp" },
  { svg: INK_MIST, w: 720, h: 720, scale: 1, q: 60, file: "ink-mist.webp" },
  { svg: WALK_PAPER, w: 220, h: 220, scale: 1.5, q: 50, file: "walk-paper.webp" },
  { svg: MOUNTAINS, w: 800, h: 360, scale: 2, file: "ink-mountains.webp" },
  ...Array.from({ length: 16 }, (_, i) => ({ svg: mask(3 + i * 7), w: 100, h: 100, scale: 2.56, file: `masks/medallion-${3 + i * 7}.webp` })),
];

fs.mkdirSync(out("masks"), { recursive: true });
const browser = await chromium.launch();
for (const j of JOBS) {
  const page = await browser.newPage({ viewport: { width: j.w, height: j.h }, deviceScaleFactor: j.scale });
  const svg = j.svg.replace(/<svg /, `<svg width="${j.w}" height="${j.h}" `);
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  const png = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: j.w, height: j.h } });
  await sharp(png).webp({ quality: j.q ?? 86, alphaQuality: j.q ?? 90 }).toFile(out(j.file));
  await page.close();
  console.log("baked", j.file);
}
await browser.close();
