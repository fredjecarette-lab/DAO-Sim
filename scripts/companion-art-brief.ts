// One big brief for Gemini, names only (Gemini already holds every portrait, bond scene and earlier picture): the
// companions' story art and new looks, plus whatever else is still missing.
//   1. court tales     tale/<id>_court1…3          16:9   (components/companions/taleArt.ts)
//   2. talks           talks/<talk id>             4:5    every main talk and married-life talk (dialogue screen)
//   3. outfits         looks/<id>_<outfit>         3:4    (data/companionWardrobe.ts LOOK_OUTFITS)
//   4. boudoir         boudoir/<id>_<theme>        3:4    women, after her first night
//   5. nights          nights/<id>_<theme>         4:5    women, when a talk draws the curtain
//   6. work poses       figures/work/<id>_1/_2 (a companion at their own craft), figures/gather/<skill>_rest/_yield
//                       (the Sovereign's extra stances); 4:5 cut-outs (data/workPoses.ts)
//   7. relics and repaints (RELICS_BRIEF.md, REDO_BRIEF.md tables)
// Writes docs/gemini-content/COMPANION_ART_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/companion-art-brief.ts
import fs from "node:fs";
import path from "node:path";
import "../src/data/gameData";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_TALKS, loadCompanionTalks } from "../src/data/companions";
import { MAIDEN_QUESTLINES } from "../src/data/skillsAndQuests";
import { BOUDOIR_THEMES, LOOK_OUTFITS, NIGHT_THEMES } from "../src/data/companionWardrobe";
import { KEY_TALKS, existingArt } from "./art-catalogue";
import { HERO_EXTRA_POSES, HERO_POSE_CROPPED, HERO_SCENE_SKILLS, MATE_POSE_NOTES, heroRestId, heroYieldId } from "../src/data/workPoses";
import { WORK_TOGETHER } from "../src/data/companions/workTogether";
import { SKILL_DEFS } from "../src/data/skills/skillDefs";
import { GROWN_RULE } from "./grown-rule";

await loadCompanionTalks();

const ROOT = path.resolve(import.meta.dirname, "..");
const DOCS = path.join(ROOT, "docs/gemini-content");
const OUT = path.join(DOCS, "COMPANION_ART_BRIEF.md");
const have = existingArt();
const missing = (cat: string, id: string) => !have.get(cat)?.has(id);
const roster = createFullCompanionRoster();
const women = roster.filter((c) => c.gender === "female");
const nameOf = (id: string) => roster.find((c) => c.id === id)?.name ?? id;

const plain = (s: string) =>
  s.replace(/\{fullName\}/g, "Mo Xuanye").replace(/\{name\}/g, "Xuanye").replace(/\{surname\}/g, "Mo").replace(/\*/g, "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const excerpt = (s: string, max = 200) => {
  const t = plain(s);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("” "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  return (end > 80 ? cut.slice(0, end + 1) : cut.trimEnd() + "…").trim();
};

// 1. Court tales.
const courtRows = MAIDEN_QUESTLINES.flatMap((q) =>
  q.steps.flatMap((s, i) =>
    missing("tale", `${q.companionId}_court${i + 1}`)
      ? [`| \`tale/${q.companionId}_court${i + 1}.webp\` | ${nameOf(q.companionId)} | ${plain(s.title.replace(/^[IVX]+\.\s*/, ""))} | ${plain(s.desc)} |`]
      : [],
  ),
);

// 2. Talks: one row each, grouped by companion.
const talkSections: string[] = [];
let talkCount = 0;
for (const c of roster) {
  const rows = (COMPANION_TALKS[c.id] ?? [])
    .filter((t) => KEY_TALKS.some((k) => t.id === `${c.id}_${k}`) && missing("talks", t.id))
    .map((t) => `| \`talks/${t.id}.webp\` | ${plain(t.title)} | ${excerpt(t.stages[0]?.narrative ?? "")} |`);
  if (!rows.length) continue;
  talkCount += rows.length;
  talkSections.push(`### ${c.name} (\`${c.id}\`)`, "", "| File | Talk | The scene |", "|---|---|---|", ...rows, "");
}

// 3–5. Looks, boudoir, nights: a table of themes, then who still needs which.
const needs = (cat: string, list: typeof roster, slots: { id: string }[]) =>
  list
    .map((c) => ({ c, ids: slots.filter((s) => missing(cat, `${c.id}_${s.id}`)).map((s) => s.id) }))
    .filter((r) => r.ids.length);
const whoRows = (r: ReturnType<typeof needs>, all: number) =>
  r.map(({ c, ids }) => `| ${c.name} | \`${c.id}\` | ${c.gender === "male" ? "man" : "woman"} | ${ids.length === all ? "all" : ids.join(", ")} |`);
const looks = needs("looks", roster, LOOK_OUTFITS);
const boudoir = needs("boudoir", women, BOUDOIR_THEMES);
const nights = needs("nights", women, NIGHT_THEMES);
const count = (r: ReturnType<typeof needs>) => r.reduce((n, x) => n + x.ids.length, 0);

// 6. Work poses: the Sovereign's extra stances, and each companion's pair at their own craft.
const heroPoseRows = HERO_SCENE_SKILLS.flatMap((k) =>
  ([["rest", heroRestId(k), HERO_EXTRA_POSES[k].rest], ["yield", heroYieldId(k), HERO_EXTRA_POSES[k].yield]] as const)
    .filter(([, id]) => missing("figures/gather", id) || HERO_POSE_CROPPED.has(id))
    .map(([, id, what]) => `| \`figures/gather/${id}.webp\` | ${SKILL_DEFS[k as keyof typeof SKILL_DEFS]?.name ?? k} | ${what}${HERO_POSE_CROPPED.has(id) ? " (redraw: the last one was cut off at the knees; full length, feet on the ground)" : ""} |`),
);
const mateRows = roster.flatMap((c) => {
  const craft = WORK_TOGETHER[c.id]?.craft;
  if (!craft) return [];
  const [a, b] = MATE_POSE_NOTES[craft] ?? ["at work", "at work"];
  const ids = [1, 2].filter((n) => missing("figures/work", `${c.id}_${n}`));
  if (!ids.length) return [];
  return [`| ${c.name} | \`${c.id}\` | ${SKILL_DEFS[craft]?.name ?? craft} | \`figures/work/${c.id}_1.webp\`: ${a} · \`figures/work/${c.id}_2.webp\`: ${b} |`];
});
const mateCount = roster.reduce((n, c) => n + (WORK_TOGETHER[c.id] ? [1, 2].filter((k) => missing("figures/work", `${c.id}_${k}`)).length : 0), 0);

// 7. Relics and repaints: their own briefs' tables, if anything there is still missing.
const tableOf = (file: string, cat: (row: string) => [string, string] | null) => {
  const f = path.join(DOCS, file);
  if (!fs.existsSync(f)) return { head: [] as string[], rows: [] as string[] };
  const lines = fs.readFileSync(f, "utf8").split("\n");
  const start = lines.findIndex((l) => l.startsWith("| File"));
  if (start < 0) return { head: [], rows: [] };
  const rows = lines.slice(start + 2).filter((l) => l.startsWith("| `")).filter((l) => {
    const slot = cat(l);
    return !slot || missing(slot[0], slot[1]);
  });
  return { head: lines.slice(start, start + 2), rows };
};
const slotOf = (l: string): [string, string] | null => {
  const m = /^\| `(.+)\/([^/]+)\.webp`/.exec(l);
  return m ? [m[1], m[2]] : null;
};
const relics = tableOf("RELICS_BRIEF.md", slotOf);
const redo = tableOf("REDO_BRIEF.md", () => null);

const total = courtRows.length + talkCount + count(looks) + count(boudoir) + count(nights) + heroPoseRows.length + mateCount + relics.rows.length + redo.rows.length;
const themeRows = (slots: typeof LOOK_OUTFITS, withHim: boolean) =>
  slots.map((s) => `| \`${s.id}\` | ${s.name} | ${s.her} |${withHim ? ` ${s.him} |` : ""}`);

const md = [
  `# Gemini brief: the companions, in full (${total} pictures)`,
  "",
  "Names only: you already hold every companion's portraits, bond scenes and earlier paintings, and Mo Xuanye's",
  "wardrobe, so no references are packed. Keep every face, hair, eye colour and build exactly as in your earlier",
  "pictures of them. Same hand-painted Chinese ink-and-watercolour (guofeng) style. No text, seals or frames.",
  "",
  "> Generated from the game data by `scripts/companion-art-brief.ts`; ids are exact. Pictures that already exist are left out.",
  "> Send it back in as many zips as you like, each with these exact paths. Order of priority: parts 1 to 7.",
  "",
  "| Part | What | Pictures | Shape |",
  "|---|---|---|---|",
  `| 1 | Work poses | ${heroPoseRows.length + mateCount} | 4:5 cut-out, 1000 × 1250 |`,
  `| 2 | Court tales | ${courtRows.length} | 16:9, 1920 × 1080 |`,
  `| 3 | Talks | ${talkCount} | 4:5, 1080 × 1350 |`,
  `| 4 | Outfits | ${count(looks)} | 3:4, at least 900 × 1200 |`,
  `| 5 | Boudoir portraits | ${count(boudoir)} | 3:4, at least 900 × 1200 |`,
  `| 6 | Nights | ${count(nights)} | 4:5, 1080 × 1350 |`,
  `| 7 | Relics and repaints | ${relics.rows.length + redo.rows.length} | square 1024 |`,
  "",
  "All the women and men are adults. The intimate parts (5 and 6) are sensual and romantic, never explicit: bare",
  "shoulders, slipping silk, steam, an embrace, a kiss about to happen; no nudity and nothing graphic.",
  "",
  GROWN_RULE,
  "",
  `## 1. Work poses (${heroPoseRows.length + mateCount})`,
  "Cut-out figures for the gathering and crafting scenes, exactly like your earlier ones in `figures/gather/` (Mo Xuanye at",
  "work) and `figures/companions/`: one full figure, side view facing right (the work is on the right), on a",
  "**1000 × 1250 transparent canvas, feet on the line 60 px above the bottom**, same scale as before. No ground, no",
  "shadow, no text. Shown about 110 px tall, so a clear silhouette. The tools are in the figure's hands; the game",
  "draws the rock, tree, cauldron and effects itself. Fishing poses: the rod in the same place as in his",
  "`fishing_cast` / `fishing_reel` (the game draws the line from its tip).",
  "",
  `### Mo Xuanye: two more stances per craft (${heroPoseRows.length})`,
  "Same jade novice robes as his work poses. `_rest` shows now and then and while a station stands idle; `_yield`",
  "when an action brings something in.",
  "",
  "| File | Craft | The pose |",
  "|---|---|---|",
  ...heroPoseRows,
  "",
  `### Each companion at their own craft (${mateCount})`,
  "Each companion works one craft beside him; until now they stood there in their fighting stance. They are the only",
  "other figure in his work scenes, so these come first. Two poses each,",
  "in their usual outfit (sleeves tied back, an apron or smock if it suits them), in character: a demoness forges",
  "with swagger, a healer forages with care. `_1` is the wind-up, `_2` the action; the game swaps them in rhythm.",
  "",
  "| Companion | id | Craft | The two poses |",
  "|---|---|---|---|",
  ...mateRows,
  "",
  `## 2. Court tales (${courtRows.length})`,
  "After he wins her realm, each sovereign has a three-part tale at her court. Like her bond scenes in `milestones/`.",
  "Mo Xuanye may be in it, from behind or in profile; she leads. Part III is her oath to him: make it the grandest.",
  "",
  "| File | Sovereign | Scene | The moment |",
  "|---|---|---|---|",
  ...courtRows,
  "",
  `## 3. Talks (${talkCount})`,
  "Each companion's talks play in the dialogue screen over a painting that fills the phone. The text card covers the",
  "bottom third, so faces go in the upper middle, below the top 10% (the phone's bar). `t01`…`t10` are the bond",
  "story; `life01`…`life10` are married life after the wedding (warmer, domestic, may be tender). The companion",
  "large, in the scene; the Sovereign at the edge or implied, as if sitting across. The mood follows the scene.",
  "",
  ...talkSections,
  `## 4. Outfits (${count(looks)})`,
  "New everyday looks that rotate with each companion's usual portraits. Same framing as their portraits (full or",
  "three-quarter body, centred, room above the head, a quiet backdrop that suits the outfit). Each one in their own",
  "colours and character: a demoness's festival dress is not a healer's. File: `looks/<id>_<outfit>.webp`.",
  "",
  "| Outfit | Name | For a woman | For a man |",
  "|---|---|---|---|",
  ...themeRows(LOOK_OUTFITS, true),
  "",
  "| Companion | id | | Outfits |",
  "|---|---|---|---|",
  ...whoRows(looks, LOOK_OUTFITS.length),
  "",
  `## 5. Boudoir portraits (${count(boudoir)})`,
  "Women only. They join her lingerie portraits after her first night. Framed like her lingerie portraits; alluring,",
  "intimate, playful or shy as suits her. File: `boudoir/<id>_<theme>.webp`.",
  "",
  "| Theme | Name | The picture |",
  "|---|---|---|",
  ...themeRows(BOUDOIR_THEMES, false),
  "",
  "| Companion | id | | Themes |",
  "|---|---|---|---|",
  ...whoRows(boudoir, BOUDOIR_THEMES.length),
  "",
  `## 6. Nights (${count(nights)})`,
  "Women only. A night with Mo Xuanye; it fills the dialogue screen when a talk draws the curtain. Framed like the",
  "talks (faces upper middle). He is seen from behind or in profile, her face leads. File: `nights/<id>_<theme>.webp`.",
  "",
  "| Theme | Name | The picture |",
  "|---|---|---|",
  ...themeRows(NIGHT_THEMES, false),
  "",
  "| Companion | id | | Themes |",
  "|---|---|---|---|",
  ...whoRows(nights, NIGHT_THEMES.length),
  "",
  `## 7. Relics and repaints (${relics.rows.length + redo.rows.length})`,
  "Square 1024 × 1024, the single object on a fully transparent background, centred, about 75%; any glow inside the",
  "object only (no halo, no cream paper, no holes in pale parts). Relics are legendary gear icons that must read at 64 px.",
  "Repaints: your existing picture at the same path, same object, with only the fault fixed.",
  "",
  ...(relics.rows.length ? [...relics.head, ...relics.rows, ""] : []),
  ...(redo.rows.length ? [...redo.head, ...redo.rows, ""] : []),
  "## What to send back",
  "Zips with exactly these paths: `tale/…`, `talks/…`, `looks/…`, `boudoir/…`, `nights/…`, `figures/gather/…`,",
  "`figures/work/…`, `gear/recipe/…`,",
  "`trophies/…`, `treasures/…`, `techniques/…`. Whole companions per zip where you can.",
  "",
].join("\n");

fs.writeFileSync(OUT, md);
console.log(`${path.relative(ROOT, OUT)}: ${total} pictures`);
