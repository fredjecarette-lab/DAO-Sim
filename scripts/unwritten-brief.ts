// Brief for Gemini: the Unwritten paintings (data/unwritten, game/unwritten.ts). Two per companion: the Choosing
// (`unwritten/<id>_3`: they break with the Script's part in the open; for a fated heroine, refusing her Son of Destiny)
// and the Unwritten moment (`unwritten/<id>`: the thread turns violet). Until one exists the scene shows one of their
// paintings (components/companions/UnwrittenPanel.tsx, unwrittenArt).
// Writes docs/gemini-content/UNWRITTEN_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/unwritten-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { UNWRITTEN } from "../src/data/unwritten";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));
const ROSTER = createFullCompanionRoster();
/** A scene's opening, plain, for where and how it happens. */
const gist = (text: string, n = 80) => {
  const words = text.replace(/\{(fullName|name|surname)\}/g, "the Sovereign").replace(/\*/g, "").replace(/\n+/g, " ").split(" ");
  return words.length > n ? `${words.slice(0, n).join(" ")} …` : words.join(" ");
};
const COLOUR: Record<string, string> = {
  red: "red (bound to a Son of Destiny)",
  grey: "grey (a bit part)",
  black: "black (written to fall)",
  gold: "gold (Heaven's favourite)",
};

function build() {
  const rows = Object.values(UNWRITTEN)
    .map((a) => ({ a, c: ROSTER.find((x) => x.id === a.companionId) }))
    .filter((r) => r.c)
    .map(({ a, c }) => ({
      id: a.companionId,
      name: c!.name,
      man: c!.gender === "male",
      maiden: Boolean(c!.staysInDomain),
      start: a.start,
      role: a.role,
      choosing: has("unwritten", `${a.companionId}_3`) ? null : a.steps[2],
      unwritten: has("unwritten", a.companionId) ? null : a.steps[3],
    }))
    .filter((r) => r.choosing || r.unwritten);
  const n = rows.reduce((s, r) => s + (r.choosing ? 1 : 0) + (r.unwritten ? 1 : 0), 0);
  const L: string[] = [];
  L.push(`# Gemini brief: the Unwritten paintings (${n} pictures)`, "");
  L.push(
    "Hello Gemini! This is a standalone brief. You already hold every companion's references (portraits, figures, bond",
    "scenes), so this lists them by name. Please send your work back as a zip with the folder layout under “What to deliver”.",
    "",
    "> Generated from the game data by `scripts/unwritten-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "## The story",
    "The player, the Sovereign (a calm man in black and gold), sees fate threads: the Heavenly Script ties every person to",
    "the part it wrote for them, and he sees the thread's colour (red: bound to a Son of Destiny, Heaven's chosen hero;",
    "grey: a bit part; black: written to fall; gold: Heaven's own favourite). The world paints him as the villain. Each",
    "companion slowly comes to see his side, and in four steps turns away from the Script's part to his. Two of those steps",
    "get a painting each:",
    "",
    "- **Choosing** (`unwritten/<id>_3`): they break with the Script's part **in the open**, in front of witnesses. For a",
    "  woman tied to a Son of Destiny this is the day he comes to claim her as his fated bride and she refuses him and",
    "  stands with the Sovereign: the young hero's certainty breaking (shock, wounded pride; never hurt), the crowd",
    "  astonished, her chin up. For others: defying their sect, their elders, the rumour mill, their own old plan.",
    "- **Unwritten** (`unwritten/<id>`): the quiet payoff. Their thread turns **violet**, the colour of a thread no",
    "  Script holds. Show a fine thread of violet light (the only magic in the picture) at their wrist or hand, running out",
    "  of frame toward the Sovereign or to his hand. Calm, earned, moving; their own place and light.",
    "",
    "## Format and style",
    "- **Portrait 3:4, 1536 × 2048 or larger**, full bleed, no text, no frame, no seal.",
    "- **Faces in the upper half**; the lower third calmer (the game writes the title there on some screens).",
    "- The game's painted xianxia look, the same hand as their bond scenes. Match each one's face, hair, build and colours",
    "  exactly from your references. Fully clothed, in their usual or court dress; no lingerie in this set.",
    "- The Sovereign may appear, but as a back, a shoulder or a hand at the edge, never the focus. A realm sovereign's",
    "  scenes happen in her realm, in her colours.",
    "- Men are sworn brothers, not lovers: their Unwritten is an oath of brotherhood (a clasped forearm, a shared cup).",
    "",
    "## The pictures",
    "",
  );
  for (const r of rows) {
    L.push(`### ${r.name} (\`${r.id}\`)${r.maiden ? " · realm sovereign" : ""}`, "");
    L.push(`Thread: ${COLOUR[r.start] ?? r.start}; the Script's part: ${r.role}.`, "");
    if (r.choosing) L.push(`- \`unwritten/${r.id}_3.webp\` · **${r.choosing.title}** (Choosing): ${gist(r.choosing.scene)}`, "");
    if (r.unwritten) L.push(`- \`unwritten/${r.id}.webp\` · **${r.unwritten.title}** (Unwritten): ${gist(r.unwritten.scene)}`, "");
  }
  L.push("## What to deliver", "```", "unwritten/<companion id>_3.webp   (Choosing)", "unwritten/<companion id>.webp     (Unwritten)", "```", "");
  return { md: L.join("\n"), rows, n };
}

const { md, rows, n } = build();
const out = path.join(ROOT, "docs/gemini-content/UNWRITTEN_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`UNWRITTEN_BRIEF.md: ${n} pictures missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "unwrittenbrief-"));
  fs.copyFileSync(out, path.join(tmp, "UNWRITTEN_BRIEF.md"));
  for (const r of rows) {
    const dir = path.join(tmp, "references", r.id);
    fs.mkdirSync(dir, { recursive: true });
    const refs: [string, string | undefined][] = [
      ["figure", artFile("figures/companions", r.id)],
      ["bond_scene", artFile("milestones", `${r.id}_m3`) ?? artFile("milestones", `${r.id}_m1`)],
    ];
    for (const [name, f] of refs) if (f) fs.copyFileSync(f, path.join(dir, name + path.extname(f)));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
