// Brief for Gemini: icons that still stand as ink seals, drawn through ArtSeal (a picture once one exists, else the
// seal): the Dao Tree (`dao/branch_<key>`, `dao/<node id>`, `dao/<keystone id>`), pastimes with a companion
// (`pastimes/<id>`), tribulations (`tribulations/<type>`), treasure-trail slips (`trails/<tier>`) and Spirit Walk
// encounters (`encounters/<kind>`). Writes docs/gemini-content/ICONS_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/icons-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { DAO_KEYSTONES, DAO_SKILLS } from "../src/data/skillsAndQuests";
import { BRANCHES } from "../src/data/daoBranches";
import { HANGOUTS } from "../src/game/livingTogether";
import { TRIBULATIONS } from "../src/data/cultivation/tribulations";
import { TRAIL_TIER, TRAIL_TIERS } from "../src/game/trails";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\n/g, " ");

const PASTIME_LOOK: Record<string, string> = {
  tea: "A celadon teapot and two cups on a low lacquer tray, steam curling.",
  spar: "Two crossed practice swords (wooden or blunted) with a ribbon on one hilt.",
  herbwalk: "A woven herb basket with sprigs of spirit herbs spilling out, a walking staff leaning on it.",
  cooking: "A small clay pot over a stove mouth with a ladle, a bowl of noodles beside it.",
  stargazing: "A tiled roof ridge under a crescent moon and a few bright stars.",
  market: "A paper lantern and a little stall awning with strings of coins and a sugar-figure on a stick.",
};
const TRIB_LOOK: Record<string, string> = {
  lightning: "A jagged violet-white lightning bolt splitting a coiled black cloud.",
  fire: "Falling heavenly fire: crimson-gold flame droplets raining from a burning cloud.",
  wind: "A black, howling spiral of wind with torn leaves and grit, edged in pale Qi.",
};
const TRAIL_LOOK: Record<string, string> = {
  bamboo: "A rolled bamboo slip tied with hemp cord, a riddle brushed on its edge.",
  jade: "A slim slip of pale green jade, tied with a red silk cord, faint characters glowing.",
  gold: "A gold-sealed slip: a dark lacquered slip bound with gold wire and stamped with a gold wax seal.",
};
const ENCOUNTERS: { id: string; name: string; look: string }[] = [
  { id: "companion", name: "Meeting a companion on the road", look: "Two travellers' shadows on a mountain path, one hand raised in greeting (no faces)." },
  { id: "stele", name: "An old stele", look: "A weathered stone stele with worn carved characters, moss at its foot." },
  { id: "forage", name: "Something to forage", look: "A glowing spirit herb or mushroom cluster at the roadside." },
  { id: "skirmish", name: "A skirmish", look: "A sword and a beast's claw mark crossing, sparks of Qi between them." },
  { id: "omen", name: "An omen", look: "A crane or comet across a red-gold sky disc: a sign from heaven." },
];

function build() {
  const branches = BRANCHES.filter((b) => !has("dao", `branch_${b.key}`));
  const nodes = DAO_SKILLS.filter((d) => !has("dao", d.id));
  const keystones = DAO_KEYSTONES.filter((k) => !has("dao", k.id));
  const pastimes = HANGOUTS.filter((h) => !has("pastimes", h.id));
  const tribs = Object.values(TRIBULATIONS).filter((t) => !has("tribulations", t.type));
  const trails = TRAIL_TIERS.filter((t) => !has("trails", t));
  const encounters = ENCOUNTERS.filter((e) => !has("encounters", e.id));
  const total = branches.length + nodes.length + keystones.length + pastimes.length + tribs.length + trails.length + encounters.length;
  const branchName = (k: string) => BRANCHES.find((b) => b.key === k)?.label ?? k;

  const L: string[] = [];
  L.push(`# Gemini brief: icons (${total} pictures)`, "");
  L.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/icons-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "These spots in the game still show a red ink seal with one Chinese character. Each should become a small painted",
    "**icon**, like the skill and blessing icons in `references/`.",
    "",
    "- **Format:** **square 1024 × 1024**, **transparent background**, one object or emblem centred, filling most of",
    "  the square. No text, no letters, no frame, no circle behind it.",
    "- **Style:** the game's hand-painted Chinese ink-and-watercolour (guofeng) look, the same hand as `references/`.",
    "  Shown at 26-40 px, so one bold, clear silhouette with a strong colour; little fine detail.",
    "- The seal's character is given for each as a hint of the idea; you need not paint the character.",
    "",
  );
  if (branches.length || nodes.length || keystones.length) {
    L.push(
      "## Part A: the Dao Tree",
      "The player spends Insight on a tree of cultivation arts in five branches. Each branch has an emblem; each node",
      "(an art) and each keystone (a reward for total ranks) has its own icon. Keep a branch's nodes in one colour family:",
      "Qi jade-teal, Inner violet, Martial vermilion, Craft bronze-amber, Guile ink-black and gold.",
      "",
      "| File | Name | Branch | Seal | What it does |",
      "|---|---|---|---|---|",
      ...branches.map((b) => `| \`dao/branch_${b.key}.webp\` | **${b.label}** (branch emblem) | ${b.label} | ${b.glyph} | ${cell(b.desc)} |`),
      ...nodes.map((d) => `| \`dao/${d.id}.webp\` | **${d.name}** | ${branchName(d.branch)} | ${d.glyph ?? BRANCHES.find((b) => b.key === d.branch)?.glyph ?? ""} | ${cell(d.desc)} (${cell(d.effectPerRank)}) |`),
      ...keystones.map((k) => `| \`dao/${k.id}.webp\` | **${k.title}** (keystone) | any | 鑰 | ${cell(k.desc)} (${cell(k.effectSummary)}) |`),
      "",
    );
  }
  if (pastimes.length)
    L.push(
      "## Part B: pastimes with a companion",
      "Once a day the player spends time with a companion; these are the activities to choose from. Objects only, no people.",
      "",
      "| File | Pastime | Seal | Look |",
      "|---|---|---|---|",
      ...pastimes.map((h) => `| \`pastimes/${h.id}.webp\` | **${h.name}** (${h.blurb.toLowerCase()}) | ${h.glyph} | ${PASTIME_LOOK[h.id] ?? ""} |`),
      "",
    );
  if (tribs.length)
    L.push(
      "## Part C: heavenly tribulations",
      "At each great breakthrough heaven strikes the player with a tribulation; the icon heads that trial.",
      "",
      "| File | Tribulation | Seal | Look | Story |",
      "|---|---|---|---|---|",
      ...tribs.map((t) => `| \`tribulations/${t.type}.webp\` | **${t.name}** | ${t.glyph} | ${TRIB_LOOK[t.type] ?? ""} | ${cell(t.intro)} |`),
      "",
    );
  if (trails.length)
    L.push(
      "## Part D: treasure-trail slips",
      "Hunting and crafting now and then turn up a sealed slip with a riddle that leads to a buried casket. Three kinds, plain to grand.",
      "",
      "| File | Slip | Seal | Look |",
      "|---|---|---|---|",
      ...trails.map((t) => `| \`trails/${t}.webp\` | **${TRAIL_TIER[t].name}** | ${TRAIL_TIER[t].glyph} | ${TRAIL_LOOK[t] ?? ""} |`),
      "",
    );
  if (encounters.length)
    L.push(
      "## Part E: Spirit Walk encounters",
      "On a Spirit Walk the player wanders the mountains and meets things on the way; the icon marks each kind on the path.",
      "",
      "| File | Encounter | Look |",
      "|---|---|---|",
      ...encounters.map((e) => `| \`encounters/${e.id}.webp\` | **${e.name}** | ${e.look} |`),
      "",
    );
  L.push(
    "## What to deliver",
    "```",
    "dao/<id>.webp",
    "pastimes/<id>.webp",
    "tribulations/<id>.webp",
    "trails/<id>.webp",
    "encounters/<id>.webp",
    "```",
    "",
  );
  return { md: L.join("\n"), total };
}

const { md, total } = build();
const out = path.join(ROOT, "docs/gemini-content/ICONS_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`ICONS_BRIEF.md: ${total} pictures missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "iconbrief-"));
  fs.copyFileSync(out, path.join(tmp, "ICONS_BRIEF.md"));
  const refs = path.join(tmp, "references");
  fs.mkdirSync(refs, { recursive: true });
  for (const cat of ["skills", "blessings", "techniques"])
    for (const f of fs.readdirSync(path.join(ART, cat)).filter((f) => f.endsWith(".webp")).slice(0, 3))
      fs.copyFileSync(path.join(ART, cat, f), path.join(refs, `${cat}_${f}`));
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
