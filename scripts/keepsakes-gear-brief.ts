// Brief for Gemini: the named pieces that once borrowed a hunting ground's picture (game/gearArt.ts): each companion's
// tale keepsake (`gear/recipe/keepsake_tale_<companion id>`), each sovereign's court keepsake
// (`gear/recipe/keepsake_court_<companion id>`) and each chapter heirloom (`gear/recipe/heirloom_<chapter id>`).
// Shown as gear icons (bag, worn gear, the moment it is given). Writes docs/gemini-content/KEEPSAKE_GEAR_BRIEF.md;
// lists only what's still missing.
//   npx tsx scripts/keepsakes-gear-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { KEEPSAKE_OBJECTS } from "../src/game/taleKeepsake";
import { STORY_HEIRLOOMS } from "../src/data/storyHeirlooms";
import { createFullCompanionRoster } from "../src/data/companionsRoster";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));
const ROSTER = createFullCompanionRoster();
const nameOf = (id: string) => ROSTER.find((c) => c.id === id)?.name ?? id;

// The two fighting stances (Character › Life) still wear borrowed icons: listed while the file is that copy.
const STANCES = [
  { id: "might", name: "Might", borrowed: "techniques/mountain_bulwark", note: "the stance of the heavy blow: a raised fist or a cleaving blade-edge over a cracked stone, power held, not swung" },
  { id: "vitality", name: "Vitality", borrowed: "items/resource/blood_lotus_heart", note: "the stance of endurance: a beating heart wrapped in jade-green Qi, or a lotus rooted in a body’s meridians" },
];
const sameFile = (a?: string, b?: string) => Boolean(a && b && fs.readFileSync(a).equals(fs.readFileSync(b)));
const stanceRows = () =>
  STANCES.filter((st) => {
    const cur = artFile("skills", st.id);
    const [cat, ...rest] = st.borrowed.split("/");
    return !cur || sameFile(cur, artFile(cat === "items" ? `items/${rest[0]}` : cat, rest[rest.length - 1]));
  });

interface Row { file: string; name: string; slot: string; whose: string; note: string; ref?: string }

function build() {
  const rows: Row[] = [];
  for (const [id, o] of Object.entries(KEEPSAKE_OBJECTS.tale)) {
    const file = `keepsake_tale_${id}`;
    if (!artFile("gear/recipe", file)) rows.push({ file, name: `${nameOf(id)}’s ${o.object}`, slot: o.slot, whose: nameOf(id), note: "left by her or his own tale: personal, a little worn, clearly theirs", ref: id });
  }
  for (const [id, o] of Object.entries(KEEPSAKE_OBJECTS.court)) {
    const file = `keepsake_court_${id}`;
    if (!artFile("gear/recipe", file)) rows.push({ file, name: `${nameOf(id)}’s ${o.object}`, slot: o.slot, whose: nameOf(id), note: "given at her court once she is sworn: regal, in her realm’s colours", ref: id });
  }
  for (const [id, h] of Object.entries(STORY_HEIRLOOMS)) {
    const file = `heirloom_${id}`;
    if (!artFile("gear/recipe", file)) rows.push({ file, name: h.name, slot: h.slot, whose: "the Sovereign", note: h.lore });
  }
  const lines: string[] = [];
  lines.push(`# Gemini brief: keepsakes and heirlooms (${rows.length} pictures)`, "");
  lines.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/keepsakes-gear-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "Each companion’s tale leaves a **keepsake**, a named object that is also gear the player can wear (“Lin Yue’s Jade",
    "Hairpin”); each realm sovereign gives a second one at her court; and each chapter of the main story leaves an",
    "**heirloom**. Until now they all showed the same borrowed icon. Each needs its own, so that every one is",
    "recognisable at a glance as that person’s thing.",
    "",
    "- **Format:** like the game’s gear icons: **square 1024 × 1024**, the single object, **transparent background**,",
    "  centred, filling about 75%. No hand, no figure, no scenery, no text, no frame.",
    "- **Style:** the game’s hand-painted Chinese ink-and-watercolour (guofeng) look. Keepsakes are Heaven grade, court",
    "  keepsakes and heirlooms Immortal grade: fine materials, a faint glow **inside** the object only (no halo). Must",
    "  read at about 64 px, so one clear silhouette per object.",
    "- **Make each one distinct:** no two hairpins, robes or swords alike. Take colour and motif from its owner",
    "  (`references/companions/<id>.webp`).",
    "",
    "| File | Name | Slot | Whose | Notes |",
    "|---|---|---|---|---|",
    ...rows.map((r) => `| \`gear/recipe/${r.file}.webp\` | ${r.name} | ${r.slot} | ${r.whose} | ${r.note.replace(/\|/g, "/")} |`),
    "",
    "## What to deliver",
    "A zip with `gear/recipe/<file>.webp` for each row above.",
    ""
  );
  const stances = stanceRows();
  if (stances.length) {
    lines.splice(lines.lastIndexOf("## What to deliver"), 0,
      "## Also: the two fighting stances",
      "",
      "The skill icons for the two fighting stances still borrow other pictures. Paint them in the same set as the other",
      "skill icons (`references/skills/`): **square 1024 × 1024, transparent background**, one emblem, no text.",
      "",
      "| File | Stance | Notes |",
      "|---|---|---|",
      ...stances.map((st) => `| \`skills/${st.id}.webp\` | ${st.name} | ${st.note} |`),
      "",
    );
    const i = lines.indexOf("A zip with `gear/recipe/<file>.webp` for each row above.");
    if (i >= 0) lines[i] = "A zip with `gear/recipe/<file>.webp` for each keepsake and heirloom row, and `skills/<id>.webp` for each stance.";
    lines[0] = `# Gemini brief: keepsakes, heirlooms and stances (${rows.length + stances.length} pictures)`;
  }
  return { md: lines.join("\n"), rows, stances };
}

const { md, rows, stances } = build();
const out = path.join(ROOT, "docs/gemini-content/KEEPSAKE_GEAR_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`${rows.length + stances.length} pictures → ${path.relative(ROOT, out)}`);
const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "keepsakes-"));
  fs.copyFileSync(out, path.join(tmp, "KEEPSAKE_GEAR_BRIEF.md"));
  fs.mkdirSync(path.join(tmp, "references/companions"), { recursive: true });
  for (const id of new Set(rows.map((r) => r.ref).filter(Boolean) as string[])) {
    const f = artFile("figures/companions", id);
    if (f) fs.copyFileSync(f, path.join(tmp, "references/companions", path.basename(f)));
  }
  if (stances.length) {
    fs.mkdirSync(path.join(tmp, "references/skills"), { recursive: true });
    for (const id of ["blade", "ironbody", "meditation", "hunting", "spellcraft", "tempering"]) {
      const f = artFile("skills", id);
      if (f) fs.copyFileSync(f, path.join(tmp, "references/skills", path.basename(f)));
    }
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip → ${zip}`);
}
