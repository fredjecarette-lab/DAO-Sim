// Writes docs/gemini-content/PLACES_BRIEF.md: the Gemini brief for painted places (hunting grounds and
// their creatures, gathering grounds, secret realms, domains, cities, meditation spots). The tables
// come straight from the game data, so ids and names always match. Pictures that already exist are
// left out. Re-run after new content or a new art batch:
//
//   npx tsx scripts/places-brief.ts
import fs from "node:fs";
import path from "node:path";
import { ZONES } from "../src/data/martial/zones";
import { GATHERING_NODES } from "../src/data/skills/nodes";
import { RESOURCES } from "../src/data/craftingData";
import { EXPEDITIONS } from "../src/data/expeditions";
import { CITIES } from "../src/data/worldData";
import { REALM_TARGETS } from "../src/data/gameData";
import { MEDITATION_SPOTS } from "../src/data/skills/inner";
import { existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/PLACES_BRIEF.md");
const have = existingArt();
// A zone banner only counts as done when it is a painting (the old ones are small SVG sketches).
const painted = (cat: string, id: string) =>
  ["webp", "png", "jpg"].some((ext) => fs.existsSync(path.join(ROOT, "src/art/gemini", cat, `${id}.${ext}`)));
const missing = (cat: string, id: string) => !have.get(cat)?.has(id);
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const table = (head: string[], rows: string[][]) =>
  rows.length
    ? [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n")
    : "_All done._";

const CRAFT_NAME: Record<string, string> = {
  hunting: "Hunting (the craft: tracking beasts for hides, horns and cores)",
  fishing: "Spirit Fishing",
  foraging: "Foraging",
  logging: "Logging",
  mining: "Mining",
};
const CRAFT_ORDER = ["hunting", "fishing", "foraging", "logging", "mining"];

let count = 0;
const zoneSections = ZONES.map((z, i) => {
  const creatures = [...z.monsters, z.elite, z.boss].filter(Boolean).filter((m) => missing("creatures", m.id));
  const banner = !painted("zones", z.id);
  count += creatures.length + (banner ? 1 : 0);
  if (!banner && !creatures.length) return "";
  return [
    `### ${i + 1}. ${z.name}: ${z.subtitle}`,
    `*${z.desc}*`,
    "",
    banner ? `- **Banner:** \`zones/${z.id}.webp\`` : "- Banner: done.",
    creatures.length
      ? "\n" + table(["File", "Creature", "What it is", "Look"], creatures.map((m) => [`\`creatures/${m.id}.webp\``, m.name, `${m.title} (${m.kind})`, m.lore[0]]))
      : "",
  ].join("\n");
}).filter(Boolean);

const groundSections = CRAFT_ORDER.map((skill) => {
  const nodes = GATHERING_NODES.filter((n) => n.skill === skill && missing("grounds", n.id));
  count += nodes.length;
  if (!nodes.length) return "";
  return `### ${CRAFT_NAME[skill]}\n\n` +
    table(["File", "Place", "What is gathered here", "Description"], nodes.map((n) => [`\`grounds/${n.id}.webp\``, n.name, RESOURCES[n.primaryDrop.key]?.name ?? n.primaryDrop.key, n.desc]));
}).filter(Boolean);

const exp = EXPEDITIONS.filter((e) => missing("expeditions", e.id));
const dom = REALM_TARGETS.filter((r) => missing("domains", r.id));
const cit = CITIES.filter((c) => missing("cities", c.id));
const spo = MEDITATION_SPOTS.filter((s) => missing("spots", s.id));
count += exp.length + dom.length + cit.length + spo.length;

const md = `# Gemini brief: painted places (hunting grounds, secret realms, domains and more)

Hello Gemini! This is a standalone brief: you don't need the game's code. Everything you need is in this zip.
Please send your work back as zips with the same folder layout (see “What to deliver”). There are
**${count} pictures** below; they can come over many batches, in the order of the parts.

> Generated from the game data by \`scripts/places-brief.ts\`; ids and names are exact. Pictures that already exist are not listed.

## The game in one paragraph
*Sovereign of the Fated Dao* is a cosy-but-scheming xianxia idle game. The player is **Mo Xuanye**, a legendary
sect founder reborn in a weak mortal body among the ruins of Cloudpeak Sect. He rebuilds the sect, cultivates
through the realms, hunts spirit beasts, gathers materials, sends companions into secret realms and conquers the
ten domains of the Nine Provinces. Right now many of these places are only a name and a line of text in the
game. We want each one to feel like a real place you could walk into.

## Style (all parts)
Chinese **ink-wash painting** (shuimo, shan-shui) on warm rice paper, touched by xianxia magic, in the same
hand as the references in \`references/\` (the world map painting and the painted creatures):
- Black ink in 3–4 greys, confident brush strokes, dry-brush texture, mist that fades into the paper.
- Accent colours used sparingly: **vermilion** \`#b4322a\`, **gold** \`#c9a227\` (embers, lanterns, stardust),
  **jade** \`#3f7d63\` for plants, water and jade. A place may carry its own light accent (frost blue, violet void,
  crimson lava) as long as the painting stays mostly ink.
- Elegant and a little eerie, never cartoonish, not 3D, not photo-real, not anime cel-shading.
- **No text, letters, seals, stamps, signatures, frames, borders or watermarks.** The game adds its own lettering.

## Shapes
| Part | Shape | Size | Notes |
|---|---|---|---|
| A, C, D, E, F (places) | **landscape 16:9** | at least **1600 × 900** (bigger welcome) | Shown as a wide strip across a card, cropped to about 3:1 through the **middle**: keep the key shapes in the middle band; the top and bottom fifth may be cut. No people in the foreground (a tiny distant figure is fine). |
| B (creatures) | **square** | **1024 × 1024** | One creature, whole body, **facing left** (towards the hero), feet or base near the lower edge, **transparent background** (like the references). Must still read at 64 px: a strong silhouette. |
| G (meditation spots) | **square** | **1024 × 1024** | A small vignette of the place on paper, centred, fading out at the edges. Shown tiny (about 36 px) as a seal and larger in lists: one clear motif. |

PNG or WebP. We keep full quality; there is no size limit.

## Part A: the hunting grounds (World › Hunt), banners
Fourteen hunting grounds, one per realm of power, from a bamboo hollow near the sect to the edge of the world.
They have only rough placeholder sketches now. Paint each as a place to hunt in: its terrain, weather, light,
the sense of danger; hint at its creatures only in the distance or as tracks and shadows.
Files: \`zones/<id>.webp\`, listed under each ground in Part B.

## Part B: the creatures of the hunting grounds
Each ground has ten creatures (an elite and a guardian among them). **${ZONES.reduce((n, z) => n + [...z.monsters, z.elite, z.boss].filter(Boolean).filter((m) => missing("creatures", m.id)).length, 0)}** still need a picture.
Please deliver **whole grounds** (the banner and all its creatures together) so a ground goes into the game complete.

${zoneSections.join("\n\n")}

## Part C: gathering grounds (the crafts)
Where the Sovereign and his disciples mine, cut timber, forage, fish and track beasts. Each list goes from an easy
place near home to legendary ones. Paint the place with the material in it: the ore vein in the rock face, the
spirit pines, the lake at dawn. Hunting first, please.

${groundSections.join("\n\n")}

## Part D: secret realms (World › Expeditions)
Small hidden worlds a squad of companions explores for days. Paint the mood of the place as the squad
first sees it: the entrance, the scale, the mystery.

${table(["File", "Secret realm", "Where", "Description"], exp.map((e) => [`\`expeditions/${e.id}.webp\``, e.name, e.location, e.desc]))}

## Part E: the ten domains (the Outer Realms)
The great domains the Sovereign conquers through campaigns, each with a ruler. Paint the domain as a grand
landscape, its seat of power in it.

${table(["File", "Domain", "Ruler", "Description"], dom.map((r) => [`\`domains/${r.id}.webp\``, r.name, `${r.rulerName} (${r.rulerArchetype})`, r.desc]))}

## Part F: cities
${table(["File", "City", "Subtitle", "Description"], cit.map((c) => [`\`cities/${c.id}.webp\``, c.name, c.subtitle, c.desc]))}

## Part G: meditation spots (square vignettes)
Where the Sovereign sits to cultivate. Square, see “Shapes”.

${table(["File", "Spot", "Description"], spo.map((s) => [`\`spots/${s.id}.webp\``, s.name, s.desc]))}

## What to deliver
\`\`\`
places-batch-N.zip
  zones/<id>.webp            (Part A)
  creatures/<id>.webp        (Part B)
  grounds/<id>.webp          (Part C)
  expeditions/<id>.webp      (Part D)
  domains/<id>.webp          (Part E)
  cities/<id>.webp           (Part F)
  spots/<id>.webp            (Part G)
\`\`\`
File names must be exactly the ids above (lowercase as written, no spaces). Suggested batches: two or three
hunting grounds per batch (banner and creatures), then the hunting-craft grounds, then the rest in order.

## Thank you
If a picture would look at home hanging next to \`references/world_map.webp\`, it's right.
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${count} pictures.`);
