// Cuts the painted paper background out of item icons, so a small icon shows only the object (no
// square of cream paper inside a chip). Flood-fills from the picture's edges through pixels close
// to the paper colour (sampled along the border) and makes them transparent, with a soft edge so
// the ink outline stays smooth. Pixels enclosed by the drawing are kept. Already transparent icons
// only get loose specks of paper grain tidied, so running it again changes nothing new.
//
//   node scripts/cutout-icons.mjs                    every icon under src/art/gemini/items (gear: pass gear/recipe, gear/slot)
//   node scripts/cutout-icons.mjs path/a.webp ...    just these
//   (art-intake runs it on new items/*, props/*, gear/recipe, gear/slot, skills, techniques, blessings and roots pictures)

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const sharp = (await import("sharp")).default;

// Colour distance below HARD is background; between HARD and SOFT it fades (soft edge).
const HARD = 26;
const SOFT = 52;

function listIcons(dir) {
  const out = [];
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(webp|png)$/i.test(e.name)) out.push(p);
    }
  };
  if (fs.existsSync(dir)) walk(dir);
  return out;
}

// Removes loose specks of paper grain left floating away from the object: small groups of visible
// pixels that lie well clear of every large shape. Small bits near the object (embers, ink
// splashes, shards) are part of the painting and stay. Returns how many pixels it cleared.
function despeck(data, w, h) {
  const n = w * h;
  const label = new Int32Array(n).fill(-1);
  const minArea = Math.max(24, Math.round(n * 0.0015));
  const groups = [];
  const stack = [];
  for (let s = 0; s < n; s++) {
    if (label[s] !== -1 || data[s * 4 + 3] < 20) continue;
    const group = [];
    label[s] = groups.length;
    stack.push(s);
    while (stack.length) {
      const k = stack.pop();
      group.push(k);
      const x = k % w;
      const y = (k / w) | 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const m = ny * w + nx;
          if (label[m] === -1 && data[m * 4 + 3] >= 20) {
            label[m] = groups.length;
            stack.push(m);
          }
        }
    }
    groups.push(group);
  }
  // "Near the object": within r pixels of a large shape (a square dilation, via running sums).
  const big = new Uint8Array(n);
  for (const g of groups) if (g.length >= minArea) for (const k of g) big[k] = 1;
  const r = Math.round(Math.max(w, h) * 0.06);
  const rows = new Uint8Array(n);
  for (let y = 0; y < h; y++) {
    let run = 0;
    const o = y * w;
    for (let x = 0; x < Math.min(w, r); x++) run += big[o + x];
    for (let x = 0; x < w; x++) {
      if (x + r < w) run += big[o + x + r];
      if (x - r - 1 >= 0) run -= big[o + x - r - 1];
      rows[o + x] = run > 0 ? 1 : 0;
    }
  }
  const near = new Uint8Array(n);
  for (let x = 0; x < w; x++) {
    let run = 0;
    for (let y = 0; y < Math.min(h, r); y++) run += rows[y * w + x];
    for (let y = 0; y < h; y++) {
      if (y + r < h) run += rows[(y + r) * w + x];
      if (y - r - 1 >= 0) run -= rows[(y - r - 1) * w + x];
      near[y * w + x] = run > 0 ? 1 : 0;
    }
  }
  let cleared = 0;
  for (const g of groups) {
    if (g.length >= minArea || g.some((k) => near[k])) continue;
    for (const k of g) (data[k * 4 + 3] = 0, cleared++);
  }
  return cleared;
}

async function save(file, data, w, h) {
  const out = await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .webp({ quality: 90, alphaQuality: 90 })
    .toBuffer();
  fs.writeFileSync(file.replace(/\.png$/i, ".webp"), out);
  if (/\.png$/i.test(file)) fs.rmSync(file);
}

// Flood-fills from the picture's edges through pixels close to the paper colour bg (and through
// pixels already cleared), making them transparent with a soft rim. Returns pixels newly touched.
function fill(data, w, h, bg) {
  const dist = (i) => Math.hypot(data[i] - bg[0], data[i + 1] - bg[1], data[i + 2] - bg[2]);
  const seen = new Uint8Array(w * h);
  const stack = [];
  const push = (x, y) => {
    const k = y * w + x;
    if (seen[k]) return;
    seen[k] = 1;
    if (data[k * 4 + 3] === 0 || dist(k * 4) < SOFT) stack.push(k);
  };
  for (let x = 0; x < w; x++) (push(x, 0), push(x, h - 1));
  for (let y = 0; y < h; y++) (push(0, y), push(w - 1, y));
  let touched = 0;
  while (stack.length) {
    const k = stack.pop();
    const i = k * 4;
    if (data[i + 3] !== 0) {
      const d = dist(i);
      // Fully background inside HARD; partly see-through towards SOFT (the soft rim).
      const a = d <= HARD ? 0 : Math.round(((d - HARD) / (SOFT - HARD)) * 255);
      if (a < data[i + 3]) (data[i + 3] = a, touched++);
      if (d > HARD) continue; // the rim doesn't spread further
    }
    const x = k % w;
    const y = (k / w) | 0;
    if (x > 0) push(x - 1, y);
    if (x < w - 1) push(x + 1, y);
    if (y > 0) push(x, y - 1);
    if (y < h - 1) push(x, y + 1);
  }
  return touched;
}

// Visible pixels touching a fully cleared one: where the fill stopped.
function frontier(data, w, h) {
  const out = [];
  for (let y = 1; y < h - 1; y++)
    for (let x = 1; x < w - 1; x++) {
      const k = y * w + x;
      if (data[k * 4 + 3] === 0) continue;
      if (data[(k - 1) * 4 + 3] === 0 || data[(k + 1) * 4 + 3] === 0 || data[(k - w) * 4 + 3] === 0 || data[(k + w) * 4 + 3] === 0)
        out.push(k);
    }
  return out;
}

export async function cutout(file) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const px = (x, y) => (y * w + x) * 4;
  // Already cut out? (transparent corners) Then only tidy loose specks.
  const corners = [px(0, 0), px(w - 1, 0), px(0, h - 1), px(w - 1, h - 1)];
  if (corners.every((i) => data[i + 3] < 30)) {
    if (despeck(data, w, h) > 0) {
      await save(file, data, w, h);
      return true;
    }
    return false;
  }
  // Paper colour: median of the border pixels.
  const border = [];
  for (let x = 0; x < w; x += 4) border.push(px(x, 0), px(x, h - 1));
  for (let y = 0; y < h; y += 4) border.push(px(0, y), px(w - 1, y));
  const median = (idx) => {
    const m = (k) => idx.map((i) => data[i + k]).sort((a, b) => a - b)[idx.length >> 1];
    return [m(0), m(1), m(2)];
  };
  const bg1 = median(border);
  let cleared = fill(data, w, h, bg1);
  // Some pictures sit on a paper card inside a lighter margin: the first pass stops at the card.
  // If what it stopped at is itself paper (light, unsaturated, close to the first colour), follow
  // the card's colour inward too.
  const front = frontier(data, w, h);
  const m = Math.max(w, h) * 0.15;
  const nearEdge = front.filter((k) => {
    const x = k % w;
    const y = (k / w) | 0;
    return x < m || y < m || x > w - 1 - m || y > h - 1 - m;
  }).length;
  // A card's edge hugs the picture's edges; grain the fill seeped into makes a long, ragged line.
  const cardLike = front.length > (w + h) && (nearEdge > front.length * 0.7 || (front.length > (w + h) * 4 && nearEdge > front.length * 0.35));
  if (cardLike) {
    const bg2 = median(front.map((k) => k * 4));
    const light = (bg2[0] + bg2[1] + bg2[2]) / 3 > 185;
    const plain = Math.max(...bg2) - Math.min(...bg2) < 55;
    const drift = Math.hypot(bg2[0] - bg1[0], bg2[1] - bg1[1], bg2[2] - bg1[2]);
    if (light && plain && drift > HARD * 0.6 && drift < 75) {
      cleared += fill(data, w, h, bg2);
      if (process.env.CUTOUT_LOG) console.log("second pass:", file);
    }
  }
  // Nothing sensible found (the paper colour runs into the object): leave the picture alone.
  if (cleared < w * h * 0.15) return false;
  despeck(data, w, h);
  await save(file, data, w, h);
  return true;
}

if (process.argv[1] && /cutout-icons\.mjs$/.test(process.argv[1])) {
  const args = process.argv.slice(2);
  const files = args.length ? args : listIcons(path.join(root, "src/art/gemini/items"));
  let done = 0;
  for (const f of files) if (await cutout(f)) done++;
  console.log(`Cut out ${done} of ${files.length} icon(s).`);
}
