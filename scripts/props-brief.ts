// Writes docs/gemini-content/PROPS_BRIEF.md: the Gemini brief for the painted props of the gathering and crafting
// scenes (playtest: the drawn rocks, trees and cauldron looked flat beside the painted regions and figures). Until
// a painting exists the scene keeps its drawing (components/skills/gatherArt.tsx, CraftStage.tsx); a cut-out
// dropped in at src/art/gemini/props/gather/<item id>.webp or props/craft/<station>.webp replaces it.
//
//   npx tsx scripts/props-brief.ts                 (writes the brief)
//   npx tsx scripts/props-brief.ts --zip <out.zip> (also packs it with references: regions, figures, icons, guides)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
import { GATHERING_NODES, RESOURCES } from "../src/data/craftingData";
import { ZONES } from "../src/data/martial/zones";
import { regionIndexOf } from "../src/data/regions";
import { ROCKS, TREES, PLANTS } from "../src/components/skills/gatherArt";
import { existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/PROPS_BRIEF.md");
const have = existingArt();
const haveGather = have.get("props/gather") ?? new Set<string>();
const haveCraft = have.get("props/craft") ?? new Set<string>();

/** The canvas per kind of prop: the same proportions as the scene's box, so the picture drops straight in. */
const CANVAS = {
  mining: { w: 1400, h: 1000, base: 40, what: "a rock or outcrop" },
  logging: { w: 1200, h: 1600, base: 80, what: "one tree (or a clump of bamboo)" },
  foraging: { w: 1250, h: 1000, base: 25, what: "a patch of the herb growing from a little earth" },
  snare: { w: 1100, h: 900, base: 20, what: "a spring snare beside a low bush" },
} as const;

const ROCK_KIND: Record<string, string> = {
  ore: "weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface",
  crystal: "stone with clusters of crystal prisms growing out of it",
  jade: "stone with the jade showing through, smooth where it breaks the surface",
  stone: "a boulder that is itself the material",
};
const TREE_KIND: Record<string, string> = {
  broad: "a broad-leaved tree with a gnarled trunk and a full crown",
  conifer: "a pine or cypress, layered and tall",
  bamboo: "a clump of tall bamboo stalks with leaves",
  willow: "a willow with long trailing strands",
};
const PLANT_KIND: Record<string, string> = {
  grass: "a clump of long spirit grass",
  flower: "flowering stems",
  mushroom: "a cluster of mushrooms or lingzhi",
  lotus: "lotus pads and blooms in a little water",
  leafy: "broad-leaved herbs",
  fruit: "a low bush with fruit",
  vine: "climbing vines on a stone or stump",
  moss: "a cushion of moss on stone",
};

interface Row {
  file: string;
  name: string;
  where: string;
  look: string;
  colours: string;
  icon?: string;
  zone?: string;
}
const rows: Row[] = [];
const seen = new Set<string>();
for (const n of GATHERING_NODES) {
  if (n.skill !== "mining" && n.skill !== "logging" && n.skill !== "foraging") continue;
  const key = n.primaryDrop.key;
  if (seen.has(key) || haveGather.has(key)) continue;
  seen.add(key);
  const res = RESOURCES[key];
  const zone = ZONES[regionIndexOf(n)];
  let look = "";
  let colours = "";
  if (n.skill === "mining") {
    const p = ROCKS[key];
    look = p ? ROCK_KIND[p.kind] : ROCK_KIND.ore;
    colours = p ? `stone ${p.stone[0]}–${p.stone[2]}, the material ${p.tint.main} (lights ${p.tint.light})${p.sparkle ? ", glinting" : ""}` : "";
  } else if (n.skill === "logging") {
    const p = TREES[key];
    look = p ? TREE_KIND[p.kind] : TREE_KIND.broad;
    colours = p ? `bark ${p.bark}, leaves ${p.leaf}${p.accent ? `, accent ${p.accent} (blossom, fruit or glow)` : ""}` : "";
  } else {
    const p = PLANTS[key];
    look = p ? PLANT_KIND[p.kind] : PLANT_KIND.leafy;
    colours = p ? `leaves ${p.leaf}, the herb ${p.tint.main} (lights ${p.tint.light})` : "";
  }
  rows.push({
    file: `props/gather/${key}.webp`,
    name: res?.name ?? key,
    where: `${n.name}${zone ? `, ${zone.name}` : ""} (${n.skill === "mining" ? "mining" : n.skill === "logging" ? "woodcutting" : "foraging"})`,
    look: `${look}. ${res?.desc ?? ""}`,
    colours,
    icon: key,
    zone: zone?.id,
  });
}
const bySkill = (s: string) => rows.filter((r) => r.where.endsWith(`(${s})`));

const CRAFT: { id: string; name: string; canvas: readonly number[]; look: string }[] = [
  { id: "alchemy", name: "The alchemy cauldron", canvas: [1160, 1080], look: "A bronze three-legged ding cauldron on a low stone hearth, lid on, a little green-gold glow at the rim and charcoal beneath. Taoist sigils cast in its sides." },
  { id: "cooking", name: "The kitchen stove", canvas: [1260, 1060], look: "A clay-and-brick stove with a black iron wok on the fire, a bamboo steamer stacked beside it, a few bowls and a ladle. Embers glowing in the firebox." },
  { id: "forge", name: "The forge", canvas: [1500, 1160], look: "A dark iron anvil on a tree-stump block, a glowing ingot on it, tongs leaning against it; behind, the mouth of a stone furnace with fire." },
  { id: "scribe", name: "The talisman desk", canvas: [1220, 1020], look: "A low lacquered writing desk with a sheet of yellow talisman paper half-written in red cinnabar, an inkstone, brushes on a rest and a small seal." },
].filter((c) => !haveCraft.has(c.id));

const table = (list: Row[]) =>
  list
    .map((r) => `### \`${r.file}\` · ${r.name}\n- **Where:** ${r.where}\n- **What:** ${r.look}\n- **Colours:** ${r.colours}${r.icon ? `\n- **Its icon:** references/icons/${r.icon}.webp (the material should read the same)` : ""}`)
    .join("\n\n");

const md = `# Gemini brief: painted props for the gathering and crafting scenes (${rows.length + CRAFT.length + (haveGather.has("snare") ? 0 : 1)} pictures)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”. They can come over several batches (suggested: the craft stations
and the first region's props first, then region by region).

> Generated from the game data by \`scripts/props-brief.ts\`; ids are exact. Pictures that already exist are not listed.

## What they are for
While you mine, chop, forage or craft, the game shows a small living scene: the region's ink-wash painting behind
(\`references/regions/\`), **the Sovereign** cut out on the left at work (\`references/figures/\`), and on the right
**what he works on**: the rock, the tree, the herb patch, the snare, or the cauldron, stove, anvil or desk. Today that
object is a simple drawing (\`references/current/\`) and it looks flat next to the paintings. Each picture here
replaces one of them. The game animates it itself (it shakes when struck, sways, cracks of light open in a rock,
picked buds glow, the fire and the brew pulse), so each picture is **one still object, cut out**.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the regions, the figures and the creature
  cut-outs in \`references/figures/\`: confident ink outlines, soft layered washes, texture strokes on stone and bark,
  a touch of gold. Not pixel art, not 3D, not flat vector shapes.
- **Rich but readable**: it is shown about 120–160 px tall on a phone beside a figure of the same height, so a clear
  silhouette and strong light-and-shade matter most; texture and detail inside.
- Light from the upper left, like the figures. A soft contact shadow under the object is welcome; nothing else.
- **Transparent background** (PNG or WebP with alpha). No ground plane, no scenery, no frame, no text, no seals, no people.
- Each material should look like itself and like its icon (\`references/icons/\`): copper glows orange in its seams,
  spirit crystal grows clear blue prisms, Fusang Sunwood wears a red-gold crown, and so on.

## The canvas
Each kind has its own canvas (see \`references/canvas_<kind>.png\`): the object sits **on the base line**, centred,
filling the box without being cut off.
- **Rocks (mining):** ${CANVAS.mining.w} × ${CANVAS.mining.h} px; base ${CANVAS.mining.base} px above the bottom; about 80% of the width, up to 75% of the height.
- **Trees (woodcutting):** ${CANVAS.logging.w} × ${CANVAS.logging.h} px; the trunk's foot centred, ${CANVAS.logging.base} px above the bottom; the crown may fill the top. The axe bites a little left of centre, low on the trunk, so keep the lower trunk visible.
- **Herb patches (foraging):** ${CANVAS.foraging.w} × ${CANVAS.foraging.h} px; base ${CANVAS.foraging.base} px above the bottom; the blooms, buds or caps in the upper half (they glow when picked).
- **The snare (trapping):** ${CANVAS.snare.w} × ${CANVAS.snare.h} px; base ${CANVAS.snare.base} px above the bottom.
- **Craft stations:** the canvas given with each; standing on the bottom edge.

## Part A: the craft stations
${CRAFT.map((c) => `### \`props/craft/${c.id}.webp\` · ${c.name}\n- **Canvas:** ${c.canvas[0]} × ${c.canvas[1]} px, standing on the bottom edge\n- **What:** ${c.look}`).join("\n\n") || "_All done._"}

## Part B: the snare
${haveGather.has("snare") ? "_Done._" : "### `props/gather/snare.webp` · A spring snare\n- **What:** A bent green sapling held down by a trigger peg, a cord noose on the ground, a low leafy bush beside it. Rustic, hand-made."}

## Part C: rocks (mining)
${table(bySkill("mining")) || "_All done._"}

## Part D: trees (woodcutting)
${table(bySkill("woodcutting")) || "_All done._"}

## Part E: herb patches (foraging)
${table(bySkill("foraging")) || "_All done._"}

## What to deliver
\`\`\`
props-batch-N.zip
  props/craft/<station>.webp
  props/gather/<item id>.webp      (the file names above, exactly)
\`\`\`

## Thank you
If a prop would sit happily in its region painting next to the Sovereign's figure, it's right.
`;

fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${rows.length} gathering props, ${CRAFT.length} craft stations.`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "props-brief-"));
  fs.copyFileSync(OUT, path.join(tmp, "PROPS_BRIEF.md"));
  const dir = (p: string) => (fs.mkdirSync(path.join(tmp, p), { recursive: true }), path.join(tmp, p));
  const copy = (from: string, to: string) => fs.existsSync(from) && fs.copyFileSync(from, to);
  // Regions (the backdrops), the Sovereign at work, a few creature cut-outs for the cut-out manner.
  const regions = dir("references/regions");
  for (const z of new Set(rows.map((r) => r.zone).filter(Boolean) as string[])) copy(path.join(ROOT, "src/art/gemini/zones", `${z}.webp`), path.join(regions, `${z}.webp`));
  const figs = dir("references/figures");
  for (const f of ["mining_strike", "logging_strike", "foraging_reach", "hunting_set", "alchemy_tend", "cooking_stir", "forging_strike", "scribing_write"]) copy(path.join(ROOT, "src/art/gemini/figures/gather", `${f}.webp`), path.join(figs, `${f}.webp`));
  const creatures = fs.readdirSync(path.join(ROOT, "src/art/gemini/creatures")).filter((f) => f.endsWith(".webp")).slice(0, 4);
  for (const f of creatures) copy(path.join(ROOT, "src/art/gemini/creatures", f), path.join(figs, `creature_${f}`));
  // The materials' icons.
  const icons = dir("references/icons");
  for (const r of rows) if (r.icon) copy(path.join(ROOT, "src/art/gemini/items/resource", `${r.icon}.webp`), path.join(icons, `${r.icon}.webp`));
  // What the scenes show today.
  const cur = path.resolve(process.argv[process.argv.indexOf("--current") + 1] ?? "");
  if (process.argv.includes("--current") && fs.existsSync(cur)) {
    const d = dir("references/current");
    for (const f of fs.readdirSync(cur)) copy(path.join(cur, f), path.join(d, f));
  }
  // Canvas guides: the box, the base line and the centre line.
  for (const [kind, c] of Object.entries(CANVAS)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${c.w}" height="${c.h}"><rect width="100%" height="100%" fill="#f4ecdc"/><rect x="1" y="1" width="${c.w - 2}" height="${c.h - 2}" fill="none" stroke="#888" stroke-width="2" stroke-dasharray="12 8"/><line x1="0" y1="${c.h - c.base}" x2="${c.w}" y2="${c.h - c.base}" stroke="#b8352a" stroke-width="4"/><line x1="${c.w / 2}" y1="0" x2="${c.w / 2}" y2="${c.h}" stroke="#3a7a5a" stroke-width="2" stroke-dasharray="10 10"/><text x="24" y="56" font-family="sans-serif" font-size="40" fill="#333">${kind}: ${c.w} x ${c.h} px, ${c.what}</text><text x="24" y="${c.h - c.base - 16}" font-family="sans-serif" font-size="32" fill="#b8352a">base line (${c.base} px above the bottom)</text></svg>`;
    await sharp(Buffer.from(svg)).png().toFile(path.join(tmp, `references/canvas_${kind}.png`));
  }
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out}`);
}
