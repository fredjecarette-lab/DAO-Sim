// Writes docs/gemini-content/PLACES_BRIEF.md: the Gemini brief for painted places (the fourteen regions,
// which are the hunting grounds, and their creatures; secret realms, domains, cities, meditation spots). The tables
// come straight from the game data, so ids and names always match. Pictures that already exist are
// left out. Re-run after new content or a new art batch:
//
//   npx tsx scripts/places-brief.ts
import fs from "node:fs";
import path from "node:path";
import { ZONES } from "../src/data/martial/zones";
import { gatheringInRegion } from "../src/data/regions";
import { RESOURCES } from "../src/data/craftingData";
import { SKILL_DEFS } from "../src/data/skills/skillDefs";
import { EXPEDITIONS } from "../src/data/expeditions";
import { CITIES } from "../src/data/worldData";
import { REALM_TARGETS, TECHNIQUES } from "../src/data/gameData";
import { MEDITATION_SPOTS } from "../src/data/skills/inner";
import { REGION_SPECIALTIES } from "../src/data/regionSpecialties";
import { MAIN_STORY_CHAPTERS } from "../src/data/mainStory";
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
    `- **Also in this region** (one painting serves them all): ${gatheringInRegion(i).map((n) => `${n.name} (${SKILL_DEFS[n.skill]?.name.toLowerCase()}: ${RESOURCES[n.primaryDrop.key]?.name ?? n.primaryDrop.key})`).join("; ")}.`,
    banner ? `- **Painting:** \`zones/${z.id}.webp\`` : "- Painting: done.",
    creatures.length
      ? "\n" + table(["File", "Creature", "What it is", "Look"], creatures.map((m) => [`\`creatures/${m.id}.webp\``, m.name, `${m.title} (${m.kind})`, m.lore[0]]))
      : "",
  ].join("\n");
}).filter(Boolean);

const exp = EXPEDITIONS.filter((e) => missing("expeditions", e.id));
const dom = REALM_TARGETS.filter((r) => missing("domains", r.id));
const cit = CITIES.filter((c) => missing("cities", c.id));
const spo = MEDITATION_SPOTS.filter((s) => missing("spots", s.id));
const spec = REGION_SPECIALTIES.filter((s) => missing("items/scroll", s.key));
const tech = [...TECHNIQUES].filter((t) => missing("techniques", t.id)).sort((a, b) => a.unlockRealm - b.unlockRealm);
// What each chapter painting shows (one moment that stands for the whole chapter).
const CHAPTER_SCENES: Record<string, string> = {
  ch1_ashes_of_cloudpeak:
    "Dawn over a ruined mountain sect: toppled halls, a gate split in two, a stone tablet with its name chiselled away. A lone figure in dark robes stands on a cracked altar amid drifting ash, the first thin thread of qi rising around him.",
  ch2_exiled_genius:
    "Azure Mist Spirit Valley: a tournament stage on a misty terrace, crowds on the slopes; below the valley a young exile in a camp by firelight speaks to a glowing ring on his hand.",
  ch3_lotus_and_lantern:
    "Crimson Lotus Gorge under a blood-red moon: lanterns over dark water, peach blossoms falling out of season, steam from hot springs; a meditating figure at the centre as foundation light breaks around him.",
  ch4_golden_ledger:
    "The Jade Merchant Metropolis at night: a grand banquet hall of gold and jade, an auction floor below, and high above the clouds a single drop of ink falling toward the city.",
  ch5_bamboo_and_cauldron:
    "The Emerald Bamboo Sanctuary: a great bronze cauldron that fell from a clear sky sits cracked in a courtyard among tall bamboo, green alchemical smoke curling up; a faint golden script glows on its side.",
  ch6_frost_crown:
    "Frostveil under falling stars: a frozen lake with two duellists far apart on the ice, an ice palace behind, a crown of frost on an empty throne, starlight letters written in the snow.",
  ch7_ash_and_iron:
    "The Ashen Blade Wastes: a field of empty war banners in grey ash, a volcano forge glowing on the horizon, an iron mountain, and a sealed letter in black lacquer lying on the ash in the foreground.",
  ch8_velvet_throne:
    "The Velvet Abyss Citadel: a city of silk, smoke and red lanterns around a black throne hall; an eclipse overhead and the dark clouds of a void tribulation gathering above the palace.",
  ch9_upper_tribunal:
    "A vast stair climbing through the clouds to the Upper Realm, a court of small figures climbing behind its leader, and at the top a white citadel of judges, its gates half open.",
  ch10_starfall_oracle:
    "The Starfall Celestial Court: a palace on the bones of fallen stars at the edge of the sky, every burning star a destiny; a lone tower holds one page with no name on it, glowing.",
  ch11_crimson_eclipse:
    "The Crimson Eclipse Abyss: a wound torn in the sky, a red eclipse, an old door hanging in the void, and countless pale echoes of the same hero marching out of it.",
  ch12_pen_of_heaven:
    "The library beyond the sky: endless shelves with no walls, every book a life, ink running dry from a giant brush; a small figure stands before a vast desk where the Pen of Heaven rests.",
};
const chap = MAIN_STORY_CHAPTERS.filter((c) => missing("chapters", c.id));
const PATH: Record<string, string> = { right: "Immortal (orthodox)", demon: "Heavenly Demon", villain: "Fated Villain", neutral: "Balanced" };
count += exp.length + dom.length + cit.length + spo.length + spec.length + tech.length + chap.length;

const md = `# Gemini brief: painted places (the fourteen regions, secret realms, domains and more)

Hello Gemini! This is a standalone brief: you don't need the game's code. Everything you need is in this zip.
Please send your work back as zips with the same folder layout (see “What to deliver”). There are
**${count} pictures** below; they can come over many batches, in the order of the parts.

> Generated from the game data by \`scripts/places-brief.ts\`; ids and names are exact. Pictures that already exist are not listed.

## The game in one paragraph
*Sovereign of the Fated Dao* is a cosy-but-scheming xianxia idle game. The player is **Mo Xuanye**, a legendary
sect founder reborn in a weak mortal body among the ruins of Cloudpeak Sect. He rebuilds the sect, cultivates
through the realms, hunts spirit beasts, gathers materials, sends companions into secret realms and conquers the
ten domains of the Nine Provinces. The world has **fourteen regions**, one per realm of power, from a bamboo
hollow below the sect to the edge of the Heavenly Script. Each region is a hunting ground and also where the
crafts gather: its ore seam, its timber, its herbs, its waters and its beasts. Right now many of these places are only a name and a line of text in the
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
| A, C, D, E (places) | **landscape 16:9** | at least **1600 × 900** (bigger welcome) | Shown as a wide strip across a card, cropped to about 3:1 through the **middle**: keep the key shapes in the middle band; the top and bottom fifth may be cut. No people in the foreground (a tiny distant figure is fine). |
| B (creatures) | **square** | **1024 × 1024** | One creature, whole body, **facing left** (towards the hero), feet or base near the lower edge, **transparent background** (like the references). Must still read at 64 px: a strong silhouette. |
| F, G, H (spots, specialties, arts) | **square** | **1024 × 1024** | A small vignette of the place on paper, centred, fading out at the edges. Shown tiny (about 36 px) as a seal and larger in lists: one clear motif. |

PNG or WebP. We keep full quality; there is no size limit.

## Part A: the fourteen regions (World › Hunt and every gathering craft)
Fourteen regions, one per realm of power. They have only rough placeholder sketches now. Each painting is
used in three places: as the hunting ground (World › Hunt), and as the region heading on the Mining, Logging,
Foraging, Fishing and Hunting craft pages. So paint the whole region, not one spot: its terrain, weather and
light, the sense of danger, and room for what is found there (listed under each region in Part B: the ore
seam in a cliff, a grove, a lake or river, the herb ledges, beast tracks). Creatures only in the distance or
as shadows and tracks. Files: \`zones/<id>.webp\`, listed under each region in Part B.

## Part B: each region and its creatures
Each ground has ten creatures (an elite and a guardian among them). **${ZONES.reduce((n, z) => n + [...z.monsters, z.elite, z.boss].filter(Boolean).filter((m) => missing("creatures", m.id)).length, 0)}** still need a picture.
Please deliver **whole regions** (the painting and all its creatures together) so a region goes into the game complete.

${zoneSections.join("\n\n")}

## Part C: secret realms (World › Expeditions)
Small hidden worlds a squad of companions explores for days. Paint the mood of the place as the squad
first sees it: the entrance, the scale, the mystery.

${table(["File", "Secret realm", "Where", "Description"], exp.map((e) => [`\`expeditions/${e.id}.webp\``, e.name, e.location, e.desc]))}

## Part D: the ten domains (the Outer Realms)
The great domains the Sovereign conquers through campaigns, each with a ruler. Paint the domain as a grand
landscape, its seat of power in it.

${table(["File", "Domain", "Ruler", "Description"], dom.map((r) => [`\`domains/${r.id}.webp\``, r.name, `${r.rulerName} (${r.rulerArchetype})`, r.desc]))}

## Part E: cities
${table(["File", "City", "Subtitle", "Description"], cit.map((c) => [`\`cities/${c.id}.webp\``, c.name, c.subtitle, c.desc]))}

## Part F: meditation spots (square vignettes)
Where the Sovereign sits to cultivate. Square, see “Shapes”.

${table(["File", "Spot", "Description"], spo.map((s) => [`\`spots/${s.id}.webp\``, s.name, s.desc]))}

## Part G: regional specialties (square item icons)
Each region has a specialty: a talisman written from what all five crafts gather there and the region's
hunting trophy. Paint the talisman itself as an item icon, in the style of the item icons in the game: the
object alone, centred, on plain rice paper (we cut the paper away), strong silhouette, its materials visible
in it (the fang tied to bamboo paper, the amber poured over the plate).

${table(["File", "Specialty", "Region", "What it is"], spec.map((s) => [`\`items/scroll/${s.key}.webp\``, s.name, ZONES.find((z) => z.id === s.regionId)?.name ?? s.regionId, s.flavour]))}

## Part H: cultivation arts (square emblems)
The cultivation methods the Sovereign can practise (Character › Arts), shown as a seal-sized emblem
(about 34 px) and larger on the art's card. Paint an emblem of the art, not a person: a scroll, a symbol or
the art's effect in its element's colour (Metal silver-white, Wood green, Water blue-black, Fire vermilion,
Earth ochre, Ice pale blue, Thunder violet-gold). Its path sets the mood: Immortal clear and bright, Heavenly
Demon dark and hungry, Fated Villain beautiful with something hidden, Balanced calm. One clear motif, centred,
on plain rice paper fading out at the edges.

${table(["File", "Art", "Element · path", "What it is"], tech.map((t) => [`\`techniques/${t.id}.webp\``, t.name, `${t.element ?? "Earth"} · ${PATH[t.path] ?? t.path}`, t.desc]))}

## Part I: the twelve chapters of the main story (16:9 paintings)
The main story has twelve chapters. Each gets one painting: shown behind the chapter's title card when the
chapter begins (full screen on a phone held upright, so it is cropped to its centre), at the top of the
story scroll and in the Chronicle. Paint one grand moment that stands for the chapter, in the same style as
the regions. **Keep the heart of the picture in the middle third** (it must still read when cropped to a
tall phone shape), and keep people small or seen from behind: the Sovereign's face is the player's own.
No text or letters in the picture, except where the scene asks for glowing script.

${table(["File", "Chapter", "Realm and place", "What it shows"], chap.map((c) => [`\`chapters/${c.id}.webp\``, c.title.replace(/^Chapter ([IVXLC]+) · /, "$1. "), c.realmTheme, CHAPTER_SCENES[c.id] ?? c.unlockSummary]))}

## What to deliver
\`\`\`
places-batch-N.zip
  zones/<id>.webp            (Part A: region paintings)
  creatures/<id>.webp        (Part B)
  expeditions/<id>.webp      (Part C)
  domains/<id>.webp          (Part D)
  cities/<id>.webp           (Part E)
  spots/<id>.webp            (Part F)
  items/scroll/<key>.webp    (Part G)
  techniques/<id>.webp       (Part H)
  chapters/<id>.webp         (Part I)
\`\`\`
File names must be exactly the ids above (lowercase as written, no spaces). Suggested batches: two or three
regions per batch (painting and creatures), then the rest in order.

## Thank you
If a picture would look at home hanging next to \`references/world_map.webp\`, it's right.
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${count} pictures.`);
