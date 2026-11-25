// Writes docs/gemini-content/MISSING_ART_BRIEF.md: the Gemini brief for the art the game still lacks after
// the November 2026 batches: the milestone and joint-scene event CGs, and the forge pieces' own icons
// (which show their slot's picture until then). Generated from the game data, so ids, names and story
// beats always match; pictures that already exist are left out.
//
//   npx tsx scripts/missing-art-brief.ts                 (writes the brief)
//   npx tsx scripts/missing-art-brief.ts --zip <out.zip> (also packs it with reference pictures)

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { getCompanionPack } from "../src/data/companions";
import { JOINT_SCENES } from "../src/data/companions/jointScenes";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { FORGE_RECIPES } from "../src/data/craftingData";
import { ZONES } from "../src/data/martial/zones";
import { buildCatalogue, existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/MISSING_ART_BRIEF.md");

const have = existingArt();
const missing = (cat: string) => {
  const done = have.get(cat) ?? new Set<string>();
  return (buildCatalogue()[cat] ?? []).filter((id) => !done.has(id));
};

const roster = createFullCompanionRoster();
const byId = new Map(roster.map((c) => [c.id, c]));
const nameOf = (id: string) => byId.get(id)?.name ?? id;

/** Plain prose from a scene: no *action* marks, first `n` sentences. */
function beat(text: string, n = 3): string {
  const plain = text.replace(/\*/g, "").replace(/\s+/g, " ").trim();
  const sentences = plain.match(/[^.!?…]+[.!?…]+["”’]?/g) ?? [plain];
  return sentences.slice(0, n).map((x) => x.trim()).join(" ");
}
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\n/g, " ");

// How each kind of moment should be painted (the game's art is romantic, never explicit).
const MOOD: Record<string, string> = {
  fun: "warm and playful, daylight, both laughing or mid-banter",
  friend: "warm companionship, easy body language",
  rival: "charged rivalry: a spar, a contest or a standoff, sparks of respect",
  kiss: "tender and romantic: close faces, a first kiss or the moment just before it",
  intimate: "candlelit and romantic, both clothed (robes, silk), an embrace or a look; suggestive at most, never explicit",
  lover: "candlelit and romantic, clothed, quiet devotion",
  elevation: "ceremonial: a vow, a title or a crown, red and gold, the court watching",
  liege: "oath of loyalty: kneeling, a sword or seal offered",
  sworn: "sworn brotherhood: wine bowls raised, a shared oath",
  mentor: "teacher and student: a lesson, a demonstration",
  disciple: "a disciple's devotion: training, a gift, a bow",
  kin: "family warmth",
  sister: "sisterly warmth",
  enemy: "tension: a confrontation, cold distance",
};

// ----------------------------------------------------------------------------- Part A: milestones
const msRows: string[] = [];
const msCompanions = new Set<string>();
for (const id of missing("milestones")) {
  const cid = id.replace(/_m\d+$/, "");
  const m = getCompanionPack(cid)?.milestones?.find((x) => x.id === id);
  if (!m) continue;
  msCompanions.add(cid);
  msRows.push(
    `| \`milestones/${id}.webp\` | ${nameOf(cid)} | ${m.stageNum}. **${cell(m.title.replace(/^Milestone [IVX]+: /, ""))}**${m.subtitle && !/♥|Affection|Trust/.test(m.subtitle) ? ` (${cell(m.subtitle)})` : ""} | ${cell(MOOD[m.kind] ?? "a story moment")} | ${cell(beat(m.sceneText, m.kind === "intimate" ? 2 : 3))} |`
  );
}

// ----------------------------------------------------------------------------- Part B: joint scenes
const jointRows: string[] = [];
for (const id of missing("joint")) {
  const j = JOINT_SCENES.find((x) => x.id === id);
  if (!j) continue;
  msCompanions.add(j.hostId);
  msCompanions.add(j.guestId);
  jointRows.push(
    `| \`joint/${id}.webp\` | ${nameOf(j.hostId)} and ${nameOf(j.guestId)} | **${cell(j.title)}** | ${cell(beat(j.invitation, 2))} ${cell(beat(j.scene, 1))} |`
  );
}

// ----------------------------------------------------------------------------- Part C/D: forge pieces
const gearMissing = new Set(missing("gear/recipe"));
const recipes = FORGE_RECIPES.filter((r) => gearMissing.has(r.id));
const named = recipes.filter((r) => r.line == null);
const lines = recipes.filter((r) => r.line != null);
const gearRow = (r: (typeof recipes)[number]) =>
  `| \`gear/recipe/${r.id}.webp\` | **${cell(r.name)}** | ${r.slot}${r.style ? ` (${r.style})` : ""} | ${cell(beat(r.desc, 1))} |`;
const lineSections = ZONES.map((z, zi) => {
  const rs = lines.filter((r) => r.line === zi);
  if (!rs.length) return "";
  return `### ${z.name} set (${rs.length})\n${cell(beat(rs[0].desc, 1))}\n\n| File | Piece | Slot | |\n|---|---|---|---|\n${rs.map(gearRow).join("\n")}\n`;
}).filter(Boolean);

const md = `# Gemini brief: the last missing art (event CGs and forge pieces)

Hello Gemini! Thank you for the November batches: every region, creature, item, outfit and figure is now in
the game. This standalone brief lists what is still missing. You don't need the game's code; everything is in
this zip. Please send your work back as zips with the same folder layout (see "What to deliver").

## The game in one paragraph
*Sovereign of the Fated Dao* is a cosy-but-scheming xianxia idle game. The player is **Mo Xuanye**, a legendary
sect founder reborn in a weak mortal body among the ruins of Cloudpeak Sect. He rebuilds the sect, cultivates
through the realms and gathers companions, while deciding what to do with the "Heavenly Script" that casts him
as the villain.

## Priorities
1. **Part A: ${msRows.length} milestone event CGs** (the biggest gap players notice: these characters' story moments show a stand-in).
2. **Part B: ${jointRows.length} joint-scene CGs** (two companions and Mo Xuanye together).
3. **Part C: ${named.length} named forge pieces** (each shows its slot's generic picture until then).
4. **Part D, optional: ${lines.length} hunting-ground set pieces** (${lineSections.length} sets of 13; nice to have).

## Style (all parts, match \`references/\`)
Hand-painted 2D Chinese xianxia guofeng illustration: fine dark ink linework, soft translucent watercolour
washes, gold filigree where it suits. **Not** 3D, not anime cel-shading, not photo-real.
**No text, no seals or stamps, no frames, no borders, no watermark.**

### Event CGs (Parts A and B)
- **16:9 landscape, at least 1920 × 1080** (larger is welcome; we keep full quality). PNG or WebP.
- Show **the named companion(s) and Mo Xuanye** in the moment described, in a setting from the beat.
- **Faces must match \`references/companions/<id>.webp\`** (the companion's portrait) and
  \`references/hero.webp\` (Mo Xuanye: long straight black hair half-up with a hairpin, warm amber-brown eyes,
  slim and tall, a calm knowing half-smile).
- **Tone:** follow the "Mood" column. Romantic moments are tender and suggestive at most: both clothed,
  an embrace, a look, candlelight. Never explicit, no nudity.
- Look at \`references/style/\` for finished CGs from earlier batches: the same finish and framing.

### Forge pieces (Parts C and D)
- **Square, at least 512 × 512**, the object alone on a soft parchment or transparent background, like
  \`references/gear/\`. One clear silhouette that still reads at 48 px.

## Part A: milestone event CGs (${msRows.length})
| File | Companion | Moment | Mood | The beat |
|---|---|---|---|---|
${msRows.join("\n")}

## Part B: joint-scene CGs (${jointRows.length})
| File | Companions (with Mo Xuanye) | Scene | The beat |
|---|---|---|---|
${jointRows.join("\n")}

## Part C: named forge pieces (${named.length})
| File | Piece | Slot | |
|---|---|---|---|
${named.map(gearRow).join("\n")}

## Part D (optional): hunting-ground set pieces (${lines.length})
Each hunting ground has a set of 13 pieces in its own look (weapon for each fighting style, offhand, head,
treasure, armour, cape, hands, belt, legs, feet, ring). Give a set one shared material and colour so the
pieces read as a family.

${lineSections.join("\n")}
## What to deliver
\`\`\`
missing-art-N.zip
  milestones/<id>.webp      (Part A)
  joint/<id>.webp           (Part B)
  gear/recipe/<id>.webp     (Parts C and D)
\`\`\`
Use the exact file names from the tables. Batches of any size are welcome; whole companions or whole sets per
batch are easiest to check.

## Thank you
The references are the anchor: if a picture would sit happily next to them, it's right.
`;
const complete = !msRows.length && !jointRows.length && !recipes.length;
fs.writeFileSync(
  OUT,
  complete
    ? "# Gemini brief: the last missing art\n\nNothing is missing: every milestone and joint-scene CG and every forge piece has its picture\n(the final batches, missing-art-1 to 4, arrived in November 2026). Run `npx tsx scripts/missing-art-brief.ts`\nagain after adding new companions, scenes or forge recipes to list what they need.\n"
    : md
);
console.log(
  `Wrote ${path.relative(ROOT, OUT)}: ${msRows.length} milestone CGs, ${jointRows.length} joint CGs, ${named.length} named pieces, ${lines.length} set pieces.`
);

// --zip <out>: the brief plus references (each companion's portrait, the hero, finished CGs and gear icons).
const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "missing-art-"));
  fs.copyFileSync(OUT, path.join(tmp, "MISSING_ART_BRIEF.md"));
  const dir = (p: string) => (fs.mkdirSync(path.join(tmp, p), { recursive: true }), path.join(tmp, p));
  const fromUrl = (u: string) => path.join(ROOT, u.replace(/^\//, ""));
  const comp = dir("references/companions");
  for (const cid of msCompanions) {
    const src = COMPANION_ART_SETS[cid]?.[0] ?? byId.get(cid)?.portraitUrl;
    if (src && fs.existsSync(fromUrl(src))) fs.copyFileSync(fromUrl(src), path.join(comp, `${cid}.webp`));
  }
  const hero = path.join(ROOT, "src/art/gemini/hero/hero_jade_tea.webp");
  if (fs.existsSync(hero)) fs.copyFileSync(hero, path.join(tmp, "references/hero.webp"));
  const style = dir("references/style");
  for (const f of ["milestones/linyue_m3.webp", "milestones/xuanji_m2.webp", "milestones/huaqian_m4.webp", "joint/two_furs_one_fire.webp", "joint/first_snow_spar.webp"]) {
    const src = path.join(ROOT, "src/art/gemini", f);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(style, f.replace("/", "_")));
  }
  const gear = dir("references/gear");
  for (const f of fs.readdirSync(path.join(ROOT, "src/art/gemini/gear/recipe")).filter((f) => /\.(webp|png)$/.test(f)).slice(0, 4))
    fs.copyFileSync(path.join(ROOT, "src/art/gemini/gear/recipe", f), path.join(gear, f));
  for (const f of ["weapon", "armor", "ring"]) {
    const src = path.join(ROOT, "src/art/gemini/gear/slot", `${f}.webp`);
    if (fs.existsSync(src)) fs.copyFileSync(src, path.join(gear, `slot_${f}.webp`));
  }
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out} (${(fs.statSync(out).size / 1048576).toFixed(1)} MB)`);
}
