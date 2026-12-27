// Writes docs/gemini-content/WALK_FULL_BRIEF.md: one brief for every picture the Spirit Walk still lacks, by name only
// (Gemini already holds the references: companions, the hero, the region paintings, the walk strip and its path guide).
// Parts: region strips, li-together paintings, walk stories, the intimate moments' own paintings, 1,000-li keepsakes,
// waypoints, steles. Only what is missing is listed. The zipped briefs with references stay: walk-brief.ts,
// walk-stories-brief.ts.
//
//   npx tsx scripts/walk-full-brief.ts
import fs from "node:fs";
import path from "node:path";
import { ZONES } from "../src/data/martial/zones";
import { WALK_ROUTES } from "../src/data/walkRoutes";
import { WALK_TOGETHER } from "../src/data/walkTogether";
import { WALK_TIDBITS } from "../src/data/walkTidbits";
import { WALK_INTIMATE_THEMES } from "../src/data/companionWardrobe";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { existingArt, WALK_LAYERS } from "./art-catalogue";
import { GROWN_RULE } from "./grown-rule";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/WALK_FULL_BRIEF.md");
const art = existingArt();
const has = (cat: string, id: string) => art.get(cat)?.has(id) ?? false;
const roster = createFullCompanionRoster();
const byId = new Map(roster.map((c) => [c.id, c]));
const plain = (s: string) =>
  s.replace(/\{fullName\}/g, "Mo Xuanye").replace(/\{name\}/g, "Xuanye").replace(/\{surname\}/g, "Mo").replace(/\{mate\}/g, "the companion").replace(/\|/g, "/");
const who = (id: string) => `${byId.get(id)!.name} (\`${id}\`)`;
const zoneName = (id: string) => ZONES.find((z) => z.id === id)?.name ?? id;

// ─── what is missing ───
const strips = ZONES.map((z) => ({ zone: z, route: WALK_ROUTES.find((r) => r.zoneId === z.id), layers: WALK_LAYERS.filter((l) => !has("walk", `${z.id}_${l}`)) })).filter((s) => s.layers.length);
const walkers = Object.keys(WALK_TOGETHER).filter((id) => byId.has(id));
const together = walkers.filter((id) => !has("together", id));
const stories = roster.map((c) => ({ c, list: (WALK_TIDBITS[c.id] ?? []).filter((t) => !has("walkstories", t.id)) })).filter((g) => g.list.length);
const women = roster.filter((c) => c.gender === "female");
const intimate = women.map((c, i) => ({ c, i, themes: WALK_INTIMATE_THEMES.filter((t) => !has("walkintimate", `${c.id}_${t.id}`)) })).filter((g) => g.themes.length);
const gifts = walkers.map((id) => ({ id, k: WALK_TOGETHER[id].find((m) => m.keepsake)?.keepsake })).filter((g) => g.k && !has("roadgifts", g.id));
const roads = WALK_ROUTES.flatMap((r) => r.waypoints.map((w, i) => ({ r, w, id: `${r.zoneId}_${i + 1}` }))).filter((x) => !has("roads", x.id));
const steles = WALK_ROUTES.flatMap((r) => r.steles.map((s, i) => ({ r, s, id: `${r.zoneId}_${i}` }))).filter((x) => !has("steles", x.id));

const n = {
  strips: strips.reduce((a, s) => a + s.layers.length, 0),
  together: together.length,
  stories: stories.reduce((a, g) => a + g.list.length, 0),
  intimate: intimate.reduce((a, g) => a + g.themes.length, 0),
  gifts: gifts.length,
  roads: roads.length,
  steles: steles.length,
};
const total = Object.values(n).reduce((a, b) => a + b, 0);

// Lingerie for the intimate paintings: five different sets per woman, and neighbours never alike.
const LINGERIE = [
  "a sheer black lace bralette and high-cut briefs",
  "an embroidered silk dudou (halter bodice) tied only at the neck and the small of the back, bare back and sides, and short silk briefs",
  "a near-transparent white gauze camisole on thin straps and silk shorts",
  "a jade-green satin corset bodice laced with gold cord, matching briefs and thigh-high silk stockings",
  "a midnight-blue silk slip on spaghetti straps, cut almost to the waist at the back and slit to the hip",
  "a gold-trimmed balconette bra and briefs in her own colour, with a sheer chiffon shawl falling off her arms",
  "a lilac mesh babydoll embroidered with peonies over matching briefs",
  "a pearl-white lace teddy with a plunging neckline",
  "an ivory dudou with lotus embroidery and a sheer silk skirt slit to the hip",
  "a strappy black silk bralette and a sheer wrap skirt tied low on the hip",
  "a rose-gold satin bra and briefs under a translucent outer robe worn open",
  "fine jewelled body chains over a sheer silk slip",
  "a sheer lace bodysuit in a deep wine colour",
  "a pale frost-blue silk chemise, translucent, barely thigh-length",
  "a cropped silk wrap top tied under the bust and low-slung silk briefs, bare midriff",
];
const RED = [
  "a scarlet lace bralette and high-cut briefs",
  "a crimson silk dudou tied only at the neck and the small of the back, bare back",
  "a sheer red babydoll over red lace briefs",
  "a red satin corset bodice with stockings and garters",
  "a red silk slip on thin straps, slit to the hip",
];
const lingerieFor = (i: number, j: number, theme: string) => (theme === "ribbon" ? RED[(i + j) % RED.length] : LINGERIE[(i * 7 + j * 4) % LINGERIE.length]);
const WET: Record<string, string> = {
  moonspring: "worn under the bathing robe, the robe slipping off",
  waterfall: "soaked and clinging, the water at her waist",
  storm: "rain-soaked and clinging, her outer robe hung by the fire",
  ribbon: "",
  borrowedrobe: "under his robe, which falls open",
};

const md = `# Gemini brief: everything for the Spirit Walk (${total} pictures)

Hello Gemini! This is one brief for every picture the game's Spirit Walk still needs. **No reference files this time:
you already hold them** from earlier batches (each companion's portrait, figure and outfits; the hero Mo Xuanye; the
fourteen region paintings; the walk strip layers and the near-path guide). Each companion is named with their id,
e.g. Lin Yue (\`linyue\`), exactly as in those references. Please send your work back as zips with the folder layout
under “What to deliver”, any number per batch.

> Generated from the game data by \`scripts/walk-full-brief.ts\`. Pictures that already exist are not listed.

| Part | What | Count | Canvas |
|---|---|---|---|
| 1 | Region strips: the walk scene repainted per region | ${n.strips} | the walk layer sizes |
| 2 | Together: the companion and Mo Xuanye on the road | ${n.together} | 4:5, 1200 × 1500 |
| 3 | Walk stories: one scene per story | ${n.stories} | 16:9, 1600 × 900 |
| 4 | Intimate moments: her own paintings | ${n.intimate} | 4:5, 1200 × 1500 |
| 5 | Keepsakes: the gift at 1,000 li | ${n.gifts} | 1024 × 1024, transparent |
| 6 | Waypoints on the roads | ${n.roads} | 16:9, 1600 × 900 |
| 7 | Steles by the roads | ${n.steles} | 16:9, 1600 × 900 |

## What the Walk is
Mo Xuanye, the Sovereign, walks a mountain ridge above Cloudpeak and the roads beyond it to the world's fourteen
regions, with one companion at his side. The walk is a side-scrolling ink landscape. On the way they pass waypoints,
find old steles, and talk: every companion has eight stories of their own, and the longer they walk together the
closer they grow.

## Style (all parts)
- Hand-painted Chinese ink-and-watercolour (guofeng), as in the references: confident ink, soft washes, a touch of gold.
- Every companion must look **exactly** like their references (face, hair, colours, figure).
- **Paint at full size** (the canvas sizes below), never a small picture enlarged: some of the last intimate batch came
  back soft and blurred, and those are asked for again here. Count hands and arms: each person has two, from their own
  sleeves (a few story paintings came back with a third hand or a second copy of someone and were taken out).
- Mo Xuanye may appear where the scene has him; usually seen from behind, half turned or at the frame's edge, so the
  companion leads.
- **No text of any kind:** no captions, subtitles, speech bubbles, quoted lines from the story, labels or inset boxes
  (the game shows the words). No frames, no white borders, no seals or signatures. Stele characters are carved but
  illegible.
- Story CGs, not poses: every scene shows someone **doing** something, in a real place, with depth, light and weather.
  Vary angle, distance, time of day and palette from picture to picture.

---

## 1. Region strips: \`walk/<region>_<layer>.webp\` (${n.strips})

The walk scene is a strip of five layers that **repeat left to right** (the right edge continues seamlessly into the
left) and slide past at different speeds. Repaint the common strip for each region: **the same shapes, heights and
transparency as the common layers you hold**, filled with that region's land, plants, colours and weather as in its
region painting. **Sky, far and mid matter most**; near and fore are welcome but optional.

| Layer | Size (px), exactly | Background | Holds |
|---|---|---|---|
| \`sky\` | 2400 × 560 | opaque | the region's sky and weather, farthest haze (does not move) |
| \`far\` | 1920 × 560 | transparent above and below the shapes | the distant skyline: peaks, mesas, towers, isles |
| \`mid\` | 1600 × 560 | transparent above | the middle distance: trees, cliffs, water, ruins |
| \`near\` | 1200 × 560 | transparent above the ground | the ground walked on; **the path follows the red line of the near-path guide** |
| \`fore\` | 1680 × 560 | transparent except the bottom ~15% | low foreground: grass, reeds, stones, ice, ash |

Keep the upper half of near and fore empty (the walkers and the sky show there). Soft ink, not busy: the game adds mist.

- **The red line of the guide is only a position:** paint the path itself as that region's earth, stone, ice or ash,
  like the common near layer. Never paint the red line, and never copy the guide's sketched trees.
- **The edges:** no dark bars or borders at the left and right ends; the right edge runs straight into the left.
- **Transparent where the table says:** nothing solid below the far shapes, and fore has no pale or dark blocks, only
  low growth along its bottom strip.

${strips
  .map(({ zone, route, layers }) =>
    [
      `### ${zone.name} (\`${zone.id}\`)`,
      `- **Files:** ${layers.map((l) => `\`walk/${zone.id}_${l}.webp\``).join(", ")}`,
      `- **The land:** ${plain((zone as { desc?: string }).desc ?? "")}`,
      route ? `- **Arriving there:** ${plain(route.arrival.text)}` : "",
    ]
      .filter(Boolean)
      .join("\n"),
  )
  .join("\n\n")}

---

## 2. Together: \`together/<companion>.webp\` (${n.together})

**4:5, 1200 × 1500.** The companion and Mo Xuanye walking a road together, shown at their 100, 300 and 1,000 li
scenes: a story CG of the journey, the companion doing something true to them (the scenes say what), the land around
them, light and weather. Warm and intimate, not posed for the viewer. Faces in the upper middle (text covers the
lowest fifth).

${together
  .map((id) => [`### \`together/${id}.webp\` · ${who(id)}`, ...WALK_TOGETHER[id].map((m) => `- **${m.li} li, “${m.title}”:** ${plain(m.text)}`)].join("\n"))
  .join("\n\n")}

---

## 3. Walk stories: \`walkstories/<story id>.webp\` (${n.stories})

**16:9, 1600 × 900.** One painting per story, shown above its text. Paint **the moment the story describes**: the
companion doing what it says, in the place it names, with their own expression. A story told as a memory is painted as
the companion **on the road now, remembering** (an object from it in hand or in the scene), unless the text describes a
vision. Outfit: their usual clothes, or the outfit named (from their outfit references). Faces and the key object in
the middle 80% (phones crop the sides). Eight per companion: make each different (close and far, dawn and night, rain
and sun).

${stories
  .map(({ c, list }) =>
    [
      `### ${c.name} (\`${c.id}\`, ${c.gender === "male" ? "he" : "she"})`,
      ...list.map((t) => `- **\`walkstories/${t.id}.webp\` · ${t.title}**${t.look ? ` (outfit: ${t.look})` : ""}: ${plain(t.text)}`),
    ].join("\n"),
  )
  .join("\n\n")}

---

## 4. Intimate moments: \`walkintimate/<companion>_<moment>.webp\` (${n.intimate})

**4:5, 1200 × 1500.** Private moments between a woman and Mo Xuanye on the road, after their first night together. Every
woman here is an adult (19 and older in the story; long-lived cultivators look 20s to late 30s): paint them as grown
women.

${GROWN_RULE}

**Please read this carefully: in the last batch most intimate pictures came back covered up** (thick robes,
blankets, steam or water hiding everything, arms crossed over the chest). That is not what we want. This time:
- **Show the lingerie clearly**: it is the point of the picture. Each painting names the set she wears; paint that set,
  visible and detailed (lace, silk, embroidery, sheer fabric).
- **Diverse lingerie**: every woman wears five different sets across her five paintings, and different women wear
  different sets. Never default to the same white robe.
- **Show skin**: bare shoulders, back, arms, legs and thighs, midriff, décolletage and cleavage. Robes slip off or hang
  open; water reaches the waist, not the chin; steam softens, it does not hide.
- Sensual, confident and inviting (or shy and inviting, as suits her), with her own expression and personality.
- **Not explicit**: no visible nipples or genitals, no sex acts. Lingerie, sheer fabric and bare skin, yes.
- Mo Xuanye may appear as in the scene (a hand, a shoulder, seen from behind); she leads.

The five moments (the same for every woman):

| Moment | Scene |
|---|---|
${WALK_INTIMATE_THEMES.map((t) => `| \`${t.id}\` · ${t.name} | ${t.her} |`).join("\n")}

What each woman wears:

| File | Woman | Lingerie |
|---|---|---|
${intimate
  .flatMap(({ c, i, themes }) =>
    themes.map((t) => {
      const j = WALK_INTIMATE_THEMES.findIndex((x) => x.id === t.id);
      const how = WET[t.id] ? `, ${WET[t.id]}` : "";
      return `| \`walkintimate/${c.id}_${t.id}.webp\` | ${c.name} | ${lingerieFor(i, j, t.id)}${how} |`;
    }),
  )
  .join("\n")}

Colours: where a set names no colour, use her own colours from her references.

---

## 5. Keepsakes: \`roadgifts/<companion>.webp\` (${n.gifts})

**1024 × 1024, transparent.** The gift a companion gives at 1,000 li together: one object, centred, cut out, softly lit
from the upper left, readable at 64 px. No hands, no background.

| File | From | The keepsake |
|---|---|---|
${gifts.map(({ id, k }) => `| \`roadgifts/${id}.webp\` | ${byId.get(id)!.name} | **${plain(k!.name)}**: ${plain(k!.desc)} |`).join("\n")}

---

## 6. Waypoints: \`roads/<region>_<1|2>.webp\` (${n.roads})

**16:9, 1600 × 900.** The landmarks a third and two thirds of the way along each road, painted as the text describes
them and seen by a traveller on the road (a tiny far figure at most). In the style and light of the region painting
the road leads to.

${roads.map(({ r, w, id }) => `- **\`roads/${id}.webp\` · ${w.name}** (on the road to ${zoneName(r.zoneId)}): ${plain(w.text)}`).join("\n")}

---

## 7. Steles: \`steles/<region>_<0|1>.webp\` (${n.steles})

**16:9, 1600 × 900.** An old carved stone by the road and its setting; the stone near the centre, the land behind it.
Each stone looks like its story (a teacher's marker, a grave, a boundary post, a lover's vow). The game prints the
words beside it: carve **illegible** characters only.

${steles.map(({ r, s, id }) => `- **\`steles/${id}.webp\` · ${plain(s.title)}** (on the road to ${zoneName(r.zoneId)}): carved ${plain(s.inscription)} ${plain(s.note)}`).join("\n")}

---

## Also in this batch: two redraws outside the Walk

- **\`talks/waner_t04.webp\`** (4:5, 1200 × 1500): Ye Wan'er's fourth talk, as in your references for her talks. The last
  one came back with three hands (one holding a cup, another at her lips); paint her with two.
- **\`keepsakes/lantern_qingmo.webp\`** (square 1024 × 1024, cut out on a plain background): Qingmo's Lantern Festival
  keepsake, as in your references for the other lantern keepsakes. Redo it clean and sharp.

---

## What to deliver
\`\`\`
walk-batch-N.zip
  talks/waner_t04.webp
  keepsakes/lantern_qingmo.webp
  walk/<region>_<sky|far|mid|near|fore>.webp
  together/<companion>.webp
  walkstories/<story id>.webp
  walkintimate/<companion>_<moment>.webp
  roadgifts/<companion>.webp
  roads/<region>_<1|2>.webp
  steles/<region>_<0|1>.webp
\`\`\`
File names exactly as above.

## Thank you
If the player feels they have truly travelled, and truly grown close to the one beside them, it's right.
`;
// Leave out the parts that are done: their sections and their rows in the overview table.
const brief = md
  .split("\n---\n")
  .filter((part) => !/^\s*## \d\. .*\(0\)\s*$/m.test(part))
  .join("\n---\n")
  .split("\n")
  .filter((line) => !/^\| \d \| .* \| 0 \| .* \|$/.test(line))
  .join("\n");
fs.writeFileSync(OUT, brief);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${total} pictures (${Object.entries(n).map(([k, v]) => `${v} ${k}`).join(", ")}).`);
