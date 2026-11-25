// Writes docs/gemini-content/ITEMS_BRIEF.md: the Gemini brief for the item icons still missing (cooked dishes,
// gathering tools, materials, the regional talismans). Generated from the game data, so ids, names and
// recipes always match; items that already show a picture are left out.
//
//   npx tsx scripts/items-brief.ts            (writes the brief)
//   npx tsx scripts/items-brief.ts --zip <out.zip>   (also packs it with reference pictures for Gemini)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { RESOURCES, SCROLL_RECIPES } from "../src/data/craftingData";
import { CROPS, PILLS } from "../src/data/gameData";
import { DISHES } from "../src/data/skills/recipes";
import { TOOLS, TOOL_KIND } from "../src/data/skills/tools";
import { itemRarity } from "../src/data/itemRarity";
import { resolveItemArt } from "../src/components/ui/ItemIcon";
import { existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/ITEMS_BRIEF.md");
const have = existingArt();
// The older illustrations each stand for a whole group (one crystal for every arcane material, one talisman
// for six talismans), so an item that only borrows a shared picture still needs its own (playtest: Spirit Ink
// and Spirit Quartz looked identical).
const olderArt = new Map<string, number>();
const countOlder = (kind: string, ids: string[]) =>
  ids.forEach((id) => {
    const src = resolveItemArt(kind as never, id).src;
    if (src) olderArt.set(src, (olderArt.get(src) ?? 0) + 1);
  });
countOlder("resource", Object.keys(RESOURCES));
countOlder("pill", PILLS.map((p) => p.key));
countOlder("scroll", SCROLL_RECIPES.map((s) => s.key));
countOlder("dish", DISHES.map((d) => d.id));
countOlder("tool", TOOLS.map((t) => t.id));
/** No picture of its own yet: no Gemini art, and no older illustration (or only one it shares with others). */
const bare = (cat: string, kind: string, id: string) => {
  if (have.get(cat)?.has(id)) return false;
  const src = resolveItemArt(kind as never, id).src;
  return !src || (olderArt.get(src) ?? 0) > 1;
};
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const table = (head: string[], rows: string[][]) =>
  rows.length ? [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n") : "_All done._";
const names = (rec: Partial<Record<string, number>> | undefined, lookup: (k: string) => string | undefined) =>
  Object.keys(rec ?? {})
    .map((k) => lookup(k) ?? k)
    .join(", ");

// Part A: cooked dishes.
const dishRows = DISHES.filter((d) => bare("items/dish", "dish", d.id)).map((d) => [
  `\`items/dish/${d.id}.webp\``,
  d.name,
  itemRarity("dish", d.id) ?? "",
  d.desc,
  [names(d.materials, (k) => RESOURCES[k as keyof typeof RESOURCES]?.name), names(d.herbs, (k) => CROPS[k as keyof typeof CROPS]?.name)].filter(Boolean).join(", "),
]);

// Part B: tools, one per skill and tier (the metal climbs with the tier).
const SKILL_LOOK: Record<string, string> = {
  mining: "a pickaxe: a two-pointed head on a wooden haft",
  logging: "a hatchet: a broad single-bladed axe head on a short haft",
  foraging: "a herb sickle: a small curved blade on a short handle, for cutting herbs",
  fishing: "a spirit fishing rod: a long jointed rod with line and a small float, coiled",
  hunting: "a hunting bow: a recurve bow with its string, perhaps an arrow beside it",
  farming: "a spirit hoe: a flat blade set at a right angle on a long handle",
};
const toolRows = TOOLS.filter((t) => bare("items/tool", "tool", t.id)).map((t) => [
  `\`items/tool/${t.id}.webp\``,
  t.name,
  itemRarity("tool", t.id) ?? "",
  `Tier ${t.tier} (${t.metal}): ${SKILL_LOOK[t.skill] ?? TOOL_KIND[t.skill].noun}`,
]);

// Part C: materials.
const resRows = Object.values(RESOURCES)
  .filter((r) => bare("items/resource", "resource", r.key))
  .map((r) => [`\`items/resource/${r.key}.webp\``, r.name, itemRarity("resource", r.key) ?? "", r.category, r.desc]);

// Part D: talismans (the regional specialty talismans and any other scroll still bare).
const scrollRows = SCROLL_RECIPES.filter((s) => bare("items/scroll", "scroll", s.key)).map((s) => [
  `\`items/scroll/${s.key}.webp\``,
  s.name,
  itemRarity("scroll", s.key) ?? "",
  s.desc,
]);

// Part E: pills and elixirs still sharing an older picture.
const pillRows = PILLS.filter((p) => bare("items/pill", "pill", p.key)).map((p) => [
  `\`items/pill/${p.key}.webp\``,
  p.name,
  itemRarity("pill", p.key) ?? "",
  p.desc,
]);

const count = dishRows.length + toolRows.length + resRows.length + scrollRows.length + pillRows.length;
const md = `# Gemini brief: item icons (dishes, tools, materials, talismans, pills)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”. There are **${count} icons**; they can come over several batches
(suggested order: the parts in order; empty parts are already done).

> Generated from the game data by \`scripts/items-brief.ts\`; ids and names are exact. Items that already have a picture of their own are not listed.

## What they are for
Every item in the game shows as a small square icon: in the bag, in shops and recipes, and flying out of a
cooking pot, an anvil or a gathering spot to the reward box. The game draws a **rarity frame** around each icon
(plain, jade, blue, violet, crimson, gold), so the picture itself needs no frame.

## Style (all parts)
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the icons in \`references/\`: confident
  ink lines, soft washes, a touch of gold. Not pixel art, not 3D, not flat vector.
- **One object, centred, filling about 80% of the canvas**, three-quarter view, soft shadow underneath at most.
- **Transparent background** (PNG or WebP with alpha). A plain pale paper background is also fine (the game
  cuts it out), but **no scenery, no frame, no text, no seals, no border**.
- Shown small (40–60 px on a phone): **a clear silhouette and strong colour**; fine detail matters less.
- **Rarity** (column in each table): rarer items look richer. Common and Spirit are plain and earthy;
  Earth and Heaven get finer materials and a faint glow; Immortal and Legendary shine, with gold, light or
  spirit flame. Within one tool line the metal climbs with the tier.

## The canvas
**1024 × 1024 px**, square.

## Part A: cooked dishes (${dishRows.length})
Each is a finished dish, served: a bowl, plate, skewer, pot or basket, as the name says, with its ingredients
recognisable. Steam or a little glow for the rarer ones.

${table(["File", "Dish", "Rarity", "Description", "Made from"], dishRows)}

## Part B: gathering tools (${toolRows.length})
Six tool lines, ten tiers each. A tool is shown alone, diagonally across the canvas, head up. The tier's
name (in brackets) is its grade of make: copper and iron tools are plain and worn, the high tiers are spirit
metals, jade, star-iron and beyond, glowing faintly at the top.

${table(["File", "Tool", "Rarity", "What it is"], toolRows)}

## Part C: materials (${resRows.length})
Raw materials: ores, woods, beast parts, herbs, fish, treasures. Show the thing itself, not a container.

${table(["File", "Material", "Rarity", "Kind", "Description"], resRows)}

## Part D: talismans (${scrollRows.length})
Paper talismans (yellow or red paper with vermilion script), seals or small scrolls, as the description says.

${table(["File", "Talisman", "Rarity", "Description"], scrollRows)}

## Part E: pills and elixirs (${pillRows.length})
A pill or elixir as the name says: round pills in a small dish or gourd, an elixir in a small bottle, its
colour from the description. Rarer ones glow.

${table(["File", "Pill", "Rarity", "Description"], pillRows)}

## What to deliver
\`\`\`
items-batch-N.zip
  items/dish/<id>.webp        (Part A)
  items/tool/<id>.webp        (Part B)
  items/resource/<id>.webp    (Part C)
  items/scroll/<id>.webp      (Part D)
  items/pill/<id>.webp        (Part E)
\`\`\`
File names must be exactly the ids above (lowercase as written, no spaces). Square, transparent or plain paper.

## Thank you
If an icon would sit happily next to the ones in \`references/\`, it's right.
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${count} icons (dishes ${dishRows.length}, tools ${toolRows.length}, materials ${resRows.length}, talismans ${scrollRows.length}, pills ${pillRows.length}).`);

// --zip <out>: the brief plus a dozen existing icons as style references.
const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "items-brief-"));
  fs.copyFileSync(OUT, path.join(tmp, "ITEMS_BRIEF.md"));
  const refs = path.join(tmp, "references");
  fs.mkdirSync(refs);
  const pick = [
    "resource/copper_ore", "resource/dragon_koi", "resource/heaven_jade", "resource/phoenix_feather", "resource/beast_core", "resource/ironwood",
    "pill/clarityPill", "pill/chaosLotusPill", "scroll/huntersMark", "scroll/ashenBanner", "crop/pantao", "crop/flameberry",
  ];
  for (const p of pick) {
    const src = path.join(ROOT, "src/art/gemini/items", `${p}.webp`);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(refs, p.replace("/", "_") + ".webp"));
  }
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out}`);
}
