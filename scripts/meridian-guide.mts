// Renders docs/art-guides/meridian_body_guide.png: the frame, pose and outline the painted meridian
// figure must follow (src/art/gemini/cultivation/meridian_body.webp), with the channels and
// acupoints the game draws on top, so the painting lines up with them. 1200 × 2100 (5× the chart).
//   npx tsx scripts/meridian-guide.ts

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { MERIDIAN_GUIDE } from "../src/components/cultivation/MeridianChart";

const { BODY_PATH, PATHS, LAYOUT, DANTIAN } = MERIDIAN_GUIDE;
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const grid = Array.from({ length: 13 }, (_, i) => i * 20)
  .map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="420" />`)
  .concat(Array.from({ length: 22 }, (_, i) => i * 20).map((y) => `<line x1="0" y1="${y}" x2="240" y2="${y}" />`))
  .join("");
const channels = Object.entries(PATHS)
  .map(([, d]) => `<path d="${d}" fill="none" stroke="#c0392b" stroke-opacity="0.55" stroke-width="0.9" stroke-dasharray="3 2" />`)
  .join("");
const dots = Object.values(LAYOUT)
  .flatMap((L) => L.nodes.map((i) => L.pts[i]))
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#c0392b" fill-opacity="0.7" />`)
  .join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 420" width="1200" height="2100">
  <rect width="240" height="420" fill="#f6f1e4" />
  <g stroke="#2f5f8a" stroke-opacity="0.12" stroke-width="0.3">${grid}</g>
  <path d="${BODY_PATH}" fill="#2f5f8a" fill-opacity="0.08" stroke="#1d3d5c" stroke-width="1.3" />
  <ellipse cx="120" cy="34" rx="19" ry="23" fill="#2f5f8a" fill-opacity="0.08" stroke="#1d3d5c" stroke-width="1.3" />
  ${channels}
  ${dots}
  <circle cx="${DANTIAN[0]}" cy="${DANTIAN[1]}" r="7.5" fill="none" stroke="#b0832b" stroke-width="1" />
  <text x="6" y="12" font-family="sans-serif" font-size="6" fill="#1d3d5c">MERIDIAN BODY GUIDE · 1200 × 2100 · figure inside the blue outline</text>
  <text x="6" y="414" font-family="sans-serif" font-size="5" fill="#c0392b">Red dashes and dots: drawn by the game on top. Do not paint them.</text>
</svg>`;
const out = path.join(ROOT, "docs/art-guides/meridian_body_guide.png");
fs.writeFileSync(out.replace(/\.png$/, ".svg"), svg);
await sharp(Buffer.from(svg)).png().toFile(out);
console.log("wrote", path.relative(ROOT, out));
