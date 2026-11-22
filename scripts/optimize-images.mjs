// Keeps the game's pictures small enough for AI Studio to sync the repo (its snapshot has a size cap).
// - Converts .jpg/.png art in src/assets/images to .webp and updates every reference in src/,
//   server.ts and index.html.
// - Re-encodes any .webp in src/assets/images or src/art that is larger than the budget (longest
//   side over MAX_PX, or heavier than BYTES_PER_PIXEL); already-compact files are left alone, so
//   running it again does not keep degrading them.
// Budget: longest side 900 px, WebP quality 72 (about 60–120 KB for a portrait).
// Run after adding images:  npm run optimize-images
import fs from "fs";
import path from "path";

const MAX_PX = 900;
const QUALITY = 72;
const BYTES_PER_PIXEL = 0.2;

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/assets/images");

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("sharp is not installed (npm install). Nothing changed.");
  process.exit(0);
}

const encode = (src) =>
  sharp(src).resize({ width: MAX_PX, height: MAX_PX, fit: "inside", withoutEnlargement: true }).webp({ quality: QUALITY }).toBuffer();

// 1. JPG/PNG → WebP (renamed, references updated below).
const renamed = [];
for (const f of fs.readdirSync(dir)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue;
  const src = path.join(dir, f);
  const out = src.replace(/\.(jpe?g|png)$/i, ".webp");
  if (fs.existsSync(out)) {
    console.warn(`skipped ${f}: ${path.basename(out)} already exists`);
    continue;
  }
  fs.writeFileSync(out, await encode(src));
  fs.rmSync(src);
  renamed.push([f, path.basename(out)]);
}

// 1b. Drop-in art (src/art/gemini): PNG/JPG from an illustrator's zip → WebP with the same name.
//     The registry finds art by name, so no reference changes. Maps keep their exact frame
//     (1000 px wide), because the game's overlays are placed in those units.
// Maps and walk layers are placed in exact units (maps 1000 wide; walk layers at 2× their tile),
// so they keep their size.
const isMap = (p) => /[\\/]art[\\/]gemini[\\/](maps|walk)[\\/]/.test(p);
const encodeMap = (src) =>
  /[\\/]walk[\\/]/.test(src)
    ? sharp(src).webp({ quality: 78 }).toBuffer()
    : sharp(src).resize({ width: 1000 }).webp({ quality: 78 }).toBuffer();
const geminiRaw = [];
const walkRaw = (d) => {
  if (!fs.existsSync(d)) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walkRaw(p);
    else if (/\.(png|jpe?g)$/i.test(e.name)) geminiRaw.push(p);
  }
};
walkRaw(path.join(root, "src/art/gemini"));
for (const src of geminiRaw) {
  const out = src.replace(/\.(png|jpe?g)$/i, ".webp");
  fs.writeFileSync(out, await (isMap(src) ? encodeMap(src) : encode(src)));
  fs.rmSync(src);
  console.log(`drop-in art: ${path.relative(root, src)} → ${path.basename(out)}`);
}

// 2. Oversized WebP → re-encoded in place (same name, so nothing to update).
let recompressed = 0;
const webps = [];
const walkImages = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walkImages(p);
    else if (/\.webp$/i.test(e.name)) webps.push(p);
  }
};
walkImages(dir);
walkImages(path.join(root, "src/art"));
for (const p of webps) {
  if (isMap(p)) continue; // maps keep their 1000-unit frame (encoded in step 1b)
  const { width = 0, height = 0 } = await sharp(p).metadata();
  const bytes = fs.statSync(p).size;
  if (Math.max(width, height) <= MAX_PX && bytes <= width * height * BYTES_PER_PIXEL) continue;
  const buf = await encode(p);
  if (buf.length < bytes) {
    fs.writeFileSync(p, buf);
    recompressed++;
  }
}

// 3. References to renamed files.
const files = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (e.name !== "assets") walk(p);
    } else if (/\.(tsx?|css|html)$/.test(e.name)) files.push(p);
  }
};
walk(path.join(root, "src"));
for (const f of ["server.ts", "index.html"]) {
  const p = path.join(root, f);
  if (fs.existsSync(p)) files.push(p);
}
for (const f of files) {
  let s = fs.readFileSync(f, "utf8");
  const before = s;
  for (const [a, b] of renamed) s = s.split(`images/${a}`).join(`images/${b}`);
  if (s !== before) fs.writeFileSync(f, s);
}
console.log(`Converted ${renamed.length} JPG/PNG to WebP; re-encoded ${recompressed} oversized WebP.`);
