// Converts new .jpg/.png art in src/assets/images to compact .webp (max 1200px)
// and updates every reference in src/, server.ts and index.html.
// Run after adding images:  npm run optimize-images
import fs from "fs";
import path from "path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const dir = path.join(root, "src/assets/images");

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("sharp is not installed (npm install). Nothing changed.");
  process.exit(0);
}

const renamed = [];
for (const f of fs.readdirSync(dir)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue;
  const src = path.join(dir, f);
  const out = src.replace(/\.(jpe?g|png)$/i, ".webp");
  await sharp(src)
    .resize({ width: 1200, height: 1200, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  fs.rmSync(src);
  renamed.push([f, path.basename(out)]);
}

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
console.log(`Optimized ${renamed.length} image(s).`);
