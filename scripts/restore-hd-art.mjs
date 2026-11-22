// Full-quality illustrations for the Android app, without bloating the repo.
//
// On 21 November 2026 every game picture was shrunk to 900 px (WebP q72) so AI Studio could sync the
// repo (src/ must stay around 50 MB; see GEMINI.md, "Repo size"). The originals stay in git history.
// The native app has no such limit, so the APK build runs this script first: it puts each
// illustration's pre-shrink original back into src/assets/images, only for pictures that are still
// exactly the shrunk version (anything repainted since keeps its new art). It changes the build's
// working tree only; never commit its result.
//
//   node scripts/restore-hd-art.mjs          (CI runs it before `npm run android:sync`)
//   git checkout -- src/assets/images        (undo locally)

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const BEFORE = "6ac1435527c547f2a9a784971dfbfce430c0252a"; // the last commit with full-size pictures
const SHRINK = "5d04af2fbd1cd1dd06bdd20907d4dc3e6aeea359"; // "Shrink every game picture so AI Studio can sync"
const DIR = "src/assets/images";
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const git = (...args) => execFileSync("git", args, { cwd: root, maxBuffer: 1 << 30 });
const has = (rev) => {
  try {
    git("cat-file", "-e", `${rev}^{commit}`);
    return true;
  } catch {
    return false;
  }
};

// CI checks out a single commit: fetch just the two commits needed (no full history).
if (!has(BEFORE) || !has(SHRINK)) {
  console.log("Fetching the pre-shrink pictures from git history…");
  git("fetch", "--quiet", "--depth=1", "origin", BEFORE, SHRINK);
}

const sharp = (await import("sharp")).default;
const rows = git("diff", "-M", "--name-status", BEFORE, SHRINK, "--", DIR)
  .toString()
  .trim()
  .split("\n")
  .filter(Boolean)
  .map((line) => line.split("\t"));
const changes = rows
  .filter(([status]) => status === "M" || status.startsWith("R"))
  .map((parts) => ({ from: parts[1], to: parts[parts.length - 1] }));
// The full-size JPGs became WebPs of the same name; git sees those as delete + add, so pair them.
const stem = (p) => p.replace(/\.[^.]+$/, "");
const added = new Map(rows.filter(([s]) => s === "A").map(([, p]) => [stem(p), p]));
for (const [status, p] of rows) if (status === "D" && added.has(stem(p))) changes.push({ from: p, to: added.get(stem(p)) });

let restored = 0;
let kept = 0;
let addedBytes = 0;
for (const { from, to } of changes) {
  const target = path.join(root, to);
  if (!fs.existsSync(target)) continue;
  // Only if the file is still exactly what the shrink produced (not repainted since).
  const now = git("hash-object", target).toString().trim();
  const shrunk = git("rev-parse", `${SHRINK}:${to}`).toString().trim();
  if (now !== shrunk) {
    kept++;
    continue;
  }
  const original = git("show", `${BEFORE}:${from}`);
  const sameFormat = path.extname(from).toLowerCase() === path.extname(to).toLowerCase();
  // Same format: the exact original bytes. A JPG/PNG that became .webp: re-encode at full size,
  // near-lossless, so every reference in the code (the .webp name) keeps working.
  const out = sameFormat ? original : await sharp(original).webp({ quality: 92, effort: 5 }).toBuffer();
  addedBytes += out.length - fs.statSync(target).size;
  fs.writeFileSync(target, out);
  restored++;
}
console.log(
  `Full-quality illustrations: ${restored} restored, ${kept} kept (repainted since), +${(addedBytes / 1e6).toFixed(1)} MB in this build.`
);
