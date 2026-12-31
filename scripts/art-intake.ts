// Takes in a zip of pictures from Gemini, in one go:
//   1. unpacks it and finds each picture's slot (category folder + id, as in src/art/gemini);
//   2. flags names the game doesn't know (with the closest real id), wrong shapes and small sizes;
//   3. places the good ones in src/art/gemini/<category>/ (WebP kept as delivered, other formats converted at quality 90, full size);
//   4. writes a review sheet, art-review/<zip>.html (+ .png), showing every new picture at its
//      in-game size, so a whole batch can be approved at a glance.
//
//   npm run art-intake -- path/to/batch.zip           place the pictures
//   npm run art-intake -- path/to/batch.zip --dry     check only, change nothing
//   npm run art-intake -- path/to/batch.zip --force   also place unknown names (as given)
//
// Text files in the zip (ANSWERS.md …) are copied to docs/gemini-content/incoming/<zip>/.
// Coverage of every category: npx tsx scripts/art-catalogue.ts --missing

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { ART_DIR, buildCatalogue } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const zip = args.find((a) => !a.startsWith("--"));
const DRY = args.includes("--dry");
const FORCE = args.includes("--force");
if (!zip || !fs.existsSync(zip)) {
  console.error("Usage: npm run art-intake -- <batch.zip> [--dry] [--force]");
  process.exit(1);
}
const batch = path.basename(zip).replace(/\.zip$/i, "");

const sharp = (await import("sharp")).default;
const catalogue = buildCatalogue();
const categories = Object.keys(catalogue).sort((a, b) => b.length - a.length); // longest first

// What each category should look like: shape (w/h), minimum longest side, and how it shows in game.
type Spec = { ratio?: number; min: number; view: "icon" | "portrait" | "cg" | "banner" | "strip" | "map" | "creature" };
const SPEC = (cat: string, id = ""): Spec => {
  if (cat === "ascent") return id === "summit" ? { ratio: 16 / 9, min: 1280, view: "cg" } : { ratio: 1, min: 512, view: "icon" };
  if (cat === "walk") return { min: 1200, view: "strip" };
  if (cat === "cultivation") return { ratio: 240 / 420, min: 1680, view: "portrait" };
  if (cat === "maps") return { min: 1000, view: "map" };
  if (cat === "minigames" || cat === "hero") return { ratio: 3 / 4, min: 1200, view: "portrait" };
  if (cat === "milestones" || cat === "joint") return { ratio: 16 / 9, min: 1280, view: "cg" };
  if (cat === "zones" || cat === "roads" || cat === "steles" || cat === "walkstories") return { ratio: 16 / 9, min: 1280, view: "cg" };
  if (cat === "together") return { ratio: 4 / 5, min: 1000, view: "portrait" };
  if (cat === "moments" || cat === "halls" || cat === "refinery" || cat === "ventures" || cat === "throne" || cat === "audience") return { ratio: 16 / 9, min: 1280, view: "cg" };
  if (cat === "petitioners") return { ratio: 4 / 5, min: 1000, view: "creature" };
  if (cat === "seasons" || cat === "lantern") return { ratio: 16 / 9, min: 1280, view: "cg" };
  if (cat === "realmplaces" || cat === "undertakings" || cat === "ties") return { ratio: 16 / 9, min: 1280, view: "cg" };
  if (cat === "books" || cat === "bookpages" || cat === "sworn" || cat === "campaign" || cat === "realmhall") return { ratio: 9 / 16, min: 1080, view: "portrait" };
  if (cat === "weddings" || cat === "dreams" || cat === "talks" || cat === "nights" || cat === "walkintimate" || cat === "realmportraits") return { ratio: 4 / 5, min: 1000, view: "portrait" };
  if (cat === "unwritten") return { ratio: 3 / 4, min: 1200, view: "portrait" };
  if (cat === "realmnights") return { ratio: 3 / 4, min: 1000, view: "portrait" };
  if (cat === "unwrittennights") return { ratio: 3 / 4, min: 1000, view: "portrait" };
  if (cat === "looks" || cat === "boudoir") return { ratio: 3 / 4, min: 1200, view: "portrait" };
  if (cat === "expeditions" || cat === "cities" || cat === "domains" || cat === "chapters" || cat === "story" || cat === "tale") return { ratio: 16 / 9, min: 1280, view: "cg" };
  if (cat === "creatures") return { ratio: 1, min: 512, view: "creature" };
  if (cat === "invaders") return { ratio: 1, min: 1000, view: "creature" };
  if (cat === "cubs") return { ratio: 1, min: 512, view: "creature" };
  if (cat.startsWith("figures/")) return { ratio: 4 / 5, min: 1000, view: "creature" };
  if (cat === "props/gather" || cat === "props/craft") return { min: 900, view: "creature" };
  return { ratio: 1, min: 256, view: "icon" };
};

// Edit distance, for "did you mean".
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function closest(id: string, ids: string[]): string | undefined {
  let best: string | undefined;
  let bestD = Infinity;
  for (const x of ids) {
    const dd = distance(id.toLowerCase(), x.toLowerCase());
    if (dd < bestD) [best, bestD] = [x, dd];
  }
  return best && bestD <= Math.max(3, Math.floor(id.length / 3)) ? best : undefined;
}

// 1. Unpack.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "art-intake-"));
execFileSync("unzip", ["-q", "-o", zip, "-d", tmp]);
const files: string[] = [];
const walk = (d: string) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.name === "__MACOSX") continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else files.push(p);
  }
};
walk(tmp);

// 2. Find each picture's slot. Zips may wrap everything in an extra folder, so the category is the
//    longest known category found in the path; a bare hero_* file goes to "hero".
type Item = { src: string; rel: string; cat?: string; id: string; problems: string[]; notes: string[]; w?: number; h?: number; out?: string };
const items: Item[] = [];
const texts: string[] = [];
for (const src of files) {
  const rel = path.relative(tmp, src).replace(/\\/g, "/");
  if (!/\.(png|jpe?g|webp|svg)$/i.test(rel)) {
    if (/\.(md|txt|json|csv|ts)$/i.test(rel)) texts.push(src);
    continue;
  }
  const dir = path.posix.dirname(rel);
  const id = path.posix.basename(rel).replace(/\.[^.]+$/, "");
  const segs = dir === "." ? [] : dir.split("/");
  let cat: string | undefined;
  for (let i = 0; i < segs.length && !cat; i++) {
    const tail = segs.slice(i).join("/");
    cat = categories.find((c) => c === tail);
  }
  if (!cat && /^hero_/.test(id)) cat = "hero";
  const item: Item = { src, rel, cat, id, problems: [], notes: [] };
  if (!cat) item.problems.push(`unknown folder "${dir}" (known: ${Object.keys(catalogue).join(", ")})`);
  else if (!catalogue[cat].includes(id)) {
    const guess = closest(id, catalogue[cat]);
    item.problems.push(`"${id}" is not a ${cat} id${guess ? `; did you mean "${guess}"?` : ""}`);
  }
  if (!/\.svg$/i.test(src)) {
    const meta = await sharp(src).metadata();
    item.w = meta.width;
    item.h = meta.height;
    if (cat) {
      const spec = SPEC(cat, id);
      const longest = Math.max(item.w ?? 0, item.h ?? 0);
      if (longest < spec.min) item.notes.push(`small: ${item.w}×${item.h} (aim for ${spec.min}+ on the long side)`);
      if (spec.ratio && item.w && item.h && Math.abs(item.w / item.h / spec.ratio - 1) > 0.08)
        item.notes.push(`shape ${item.w}×${item.h} (expected ${spec.ratio === 1 ? "square" : spec.ratio > 1 ? "16:9" : spec.ratio < 0.6 ? "9:16" : "3:4"})`);
      if (cat === "maps" && item.w && item.h) {
        const want = id === "world" ? 2600 / 1000 : 1560 / 1000;
        if (Math.abs(item.h / item.w / want - 1) > 0.02) item.problems.push(`map frame must be 1000 × ${Math.round(want * 1000)} (overlays are placed in those units)`);
      }
    }
  }
  items.push(item);
}

// 3. Convert and place.
const placeable = items.filter((i) => i.cat && (i.problems.length === 0 || (FORCE && !i.problems.some((p) => p.startsWith("map frame")))));
let added = 0;
let replaced = 0;
for (const it of placeable) {
  const dir = path.join(ART_DIR, it.cat!);
  const out = path.join(dir, `${it.id}.${/\.svg$/i.test(it.src) ? "svg" : "webp"}`);
  it.out = out;
  // Only files: a folder with the same name holds a slot's own sub-pictures (minigames/garden/).
  const siblings = fs.existsSync(dir)
    ? fs.readdirSync(dir).filter((f) => f.replace(/\.[^.]+$/, "") === it.id && fs.statSync(path.join(dir, f)).isFile())
    : [];
  if (siblings.length) replaced++;
  else added++;
  if (DRY) continue;
  fs.mkdirSync(dir, { recursive: true });
  for (const f of siblings) fs.rmSync(path.join(dir, f)); // one picture per slot
  if (out.endsWith(".svg")) fs.copyFileSync(it.src, out);
  else {
    // A WebP that already has the right size is kept exactly as delivered: re-encoding it would only
    // lose detail (full quality, no size budget). Anything else is converted at quality 90.
    const meta = await sharp(it.src).metadata();
    const w = meta.width ?? 0;
    const h = meta.height ?? 0;
    const sizeOk = it.cat === "maps" ? w === 1000 : it.cat === "walk" || (w <= 4096 && h <= 4096);
    if (meta.format === "webp" && sizeOk) fs.copyFileSync(it.src, out);
    else {
      let img = sharp(it.src);
      if (it.cat === "maps") img = img.resize({ width: 1000 });
      else if (it.cat !== "walk") img = img.resize({ width: 4096, height: 4096, fit: "inside", withoutEnlargement: true });
      fs.writeFileSync(out, await img.webp({ quality: 90 }).toBuffer());
    }
    // Item and gear icons show as cut-outs in chips, frames and lists: remove a painted paper background.
    if (it.cat!.startsWith("items/") || it.cat!.startsWith("props/") || it.cat === "gear/recipe" || it.cat === "gear/slot" || ["skills", "techniques", "blessings", "roots", "seals"].includes(it.cat!)) {
      const { cutout } = await import("./cutout-icons.mjs");
      if (await cutout(out)) it.notes.push("paper background cut out");
    }
  }
}
// White background left inside cut-outs (under an arm, inside a loop) shows as white patches in dark mode:
// clear it on the pictures just placed (scripts/cutout-gaps.py; skips pictures without transparency).
const placedWebp = DRY ? [] : placeable.filter((i) => i.out?.endsWith(".webp")).map((i) => i.out!);
if (placedWebp.length) {
  try {
    const log = execFileSync("python3", ["-I", path.join(ROOT, "scripts/cutout-gaps.py"), ...placedWebp], { encoding: "utf8" });
    for (const line of log.split("\n").filter(Boolean)) {
      const it = placeable.find((i) => line.startsWith(`${i.cat}/${i.id}:`));
      if (it) it.notes.push(`white gaps cleared (${line.split(": ")[1]})`);
    }
  } catch (e) {
    console.warn("cutout-gaps.py did not run (python3 with numpy, scipy and Pillow needed):", (e as Error).message.split("\n")[0]);
  }
  // Cream paper the colour-only cutters left inside loops (between strands, inside a ring or belt), found
  // with a background-removal model (scripts/cutout-clean.py; pip install "rembg[cpu]").
  try {
    const log = execFileSync("python3", ["-I", path.join(ROOT, "scripts/cutout-clean.py"), ...placedWebp], { encoding: "utf8" });
    for (const line of log.split("\n").filter(Boolean)) {
      const it = placeable.find((i) => line.startsWith(`${i.cat}/${i.id}:`));
      if (it) it.notes.push(line.split(": ")[1]);
    }
  } catch (e) {
    console.warn("cutout-clean.py did not run (pip install \"rembg[cpu]\"):", (e as Error).message.split("\n")[0]);
  }
}

if (!DRY && texts.length) {
  const tdir = path.join(ROOT, "docs/gemini-content/incoming", batch);
  fs.mkdirSync(tdir, { recursive: true });
  for (const t of texts) fs.copyFileSync(t, path.join(tdir, path.basename(t)));
}

// 4. Review sheet.
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const reviewDir = path.join(ROOT, "art-review");
fs.mkdirSync(reviewDir, { recursive: true });
// Pictures not placed in the game (problems, or a dry run) are copied next to the sheet so it keeps working.
const keepDir = path.join(reviewDir, batch);
const imgUrl = (it: Item) => {
  if (it.out && !DRY) return path.relative(reviewDir, it.out).split(path.sep).join("/");
  const copy = path.join(keepDir, it.rel);
  fs.mkdirSync(path.dirname(copy), { recursive: true });
  fs.copyFileSync(it.src, copy);
  return path.relative(reviewDir, copy).split(path.sep).join("/");
};
const VIEW_CSS: Record<Spec["view"], string> = {
  icon: "width:96px;height:96px;object-fit:cover;border-radius:10px",
  creature: "width:160px;height:160px;object-fit:contain",
  portrait: "width:240px;height:320px;object-fit:cover;border-radius:8px",
  cg: "width:360px;height:203px;object-fit:cover;border-radius:8px",
  banner: "width:330px;height:110px;object-fit:cover;border-radius:6px",
  strip: "width:100%;max-width:900px;height:120px;object-fit:cover",
  map: "width:240px;height:auto",
};
const groups = new Map<string, Item[]>([["Needs a fix", []]]);
for (const it of items) {
  const k = it.problems.length ? "Needs a fix" : (it.cat as string);
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k)!.push(it);
}
const card = (it: Item) => {
  const view = it.cat ? SPEC(it.cat, it.id).view : "icon";
  const small = view === "icon" ? `<img src="${imgUrl(it)}" style="width:24px;height:24px;object-fit:cover;border-radius:4px;margin-left:6px" title="actual list size">` : "";
  const flags = [...it.problems.map((p) => `<div class="bad">${esc(p)}</div>`), ...it.notes.map((n) => `<div class="warn">${esc(n)}</div>`)].join("");
  return `<figure class="${view === "strip" ? "wide" : ""}"><div class="pic"><img src="${imgUrl(it)}" style="${VIEW_CSS[view]}">${small}</div><figcaption><b>${esc(it.id)}</b> <span>${it.w ?? "?"}×${it.h ?? "?"}</span>${flags}</figcaption></figure>`;
};
const problems = items.filter((i) => i.problems.length);
const html = `<!doctype html><meta charset="utf-8"><title>Art review: ${esc(batch)}</title>
<style>body{font:14px system-ui,sans-serif;background:#f4efe4;color:#2a2420;margin:24px}h1{font-size:20px}h2{font-size:15px;margin:22px 0 8px;border-bottom:1px solid #d9cfbd}
.grid{display:flex;flex-wrap:wrap;gap:14px}figure{margin:0;background:#fffaf0;border:1px solid #e2d8c6;border-radius:10px;padding:8px;max-width:380px}figure.wide{max-width:none;width:100%}
.pic{display:flex;align-items:flex-end}figcaption{margin-top:6px;font-size:12px}figcaption span{color:#8a7f70}.bad{color:#a3242f;font-weight:600}.warn{color:#8a6418}.sum{background:#fffaf0;border:1px solid #e2d8c6;border-radius:8px;padding:10px 14px}</style>
<h1>Art review: ${esc(batch)}</h1>
<div class="sum">${items.length} pictures · ${added} new · ${replaced} replacing existing · <b style="color:#a3242f">${problems.length} need a fix</b>${DRY ? " · (dry run: nothing placed)" : ""}</div>
${[...groups].filter(([, its]) => its.length).map(([g, its]) => `<h2>${esc(g)} (${its.length})</h2><div class="grid">${its.map(card).join("")}</div>`).join("\n")}`;
const htmlPath = path.join(reviewDir, `${batch}.html`);
fs.writeFileSync(htmlPath, html);
let pngPath = "";
try {
  // require() also finds a globally installed Playwright (NODE_PATH); import() would not.
  const { chromium } = createRequire(import.meta.url)("playwright");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto("file://" + htmlPath);
  await page.waitForLoadState("networkidle");
  pngPath = htmlPath.replace(/\.html$/, ".png");
  await page.screenshot({ path: pngPath, fullPage: true });
  await browser.close();
} catch {
  // no browser here: the HTML sheet is enough
}

// 5. Report.
console.log(`\n${batch}: ${items.length} pictures, ${added} new, ${replaced} replacing existing art${DRY ? " (dry run)" : ""}.`);
if (problems.length) {
  console.log(`\nNot placed (${problems.length}):`);
  for (const it of problems) console.log(`  ${it.rel}: ${it.problems.join("; ")}`);
}
const noted = items.filter((i) => i.notes.length);
if (noted.length) {
  console.log(`\nWorth a look (${noted.length}):`);
  for (const it of noted) console.log(`  ${it.rel}: ${it.notes.join("; ")}`);
}
if (texts.length) console.log(`\nText files${DRY ? " found" : " copied to docs/gemini-content/incoming/" + batch}: ${texts.map((t) => path.basename(t)).join(", ")}`);
console.log(`\nReview sheet: ${path.relative(ROOT, htmlPath)}${pngPath ? ` and ${path.relative(ROOT, pngPath)}` : ""}`);
fs.rmSync(tmp, { recursive: true, force: true });
