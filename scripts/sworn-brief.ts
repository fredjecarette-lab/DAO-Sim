// Brief for Gemini: the Sworn paintings (`sworn/<companion id>`), one per realm sovereign, the full-screen backdrop of
// the Sworn ceremony after her third court stage (components/companions/OathScene.tsx). Until one exists the ceremony
// shows her third court painting (tale/<id>_court3).
// Writes docs/gemini-content/SWORN_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/sworn-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { REALM_TARGETS } from "../src/data/gameData";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { MAIDEN_QUESTLINES } from "../src/data/skillsAndQuests";
import { maidenOath } from "../src/data/domains/oath";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\n/g, " ");
const ROSTER = createFullCompanionRoster();
/** The vow page's opening, for where and how she swears. */
const vowScene = (text: string) => {
  const words = text.replace(/\{(fullName|name|surname)\}/g, "the Sovereign").replace(/\*/g, "").replace(/\n+/g, " ").split(" ");
  return words.length > 70 ? `${words.slice(0, 70).join(" ")} …` : words.join(" ");
};

function build() {
  const rows = MAIDEN_QUESTLINES.filter((q) => !has("sworn", q.companionId)).map((q) => {
    const c = ROSTER.find((x) => x.id === q.companionId);
    const w = maidenOath(q.companionId);
    const vow = w?.stages[2][w.stages[2].length - 1];
    return {
      id: q.companionId,
      name: c?.name ?? q.companionId,
      title: c?.title ?? "",
      realmId: q.realmId,
      realm: REALM_TARGETS.find((t) => t.id === q.realmId)?.name ?? q.realmId,
      sworn: w?.swornTitle ?? "",
      line: w?.swornLine ?? "",
      vowTitle: vow?.title ?? "",
      vow: vow ? vowScene(vow.text) : "",
    };
  });
  const L: string[] = [];
  L.push(`# Gemini brief: the Sworn paintings (${rows.length} pictures)`, "");
  L.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/sworn-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "The ten **realm sovereigns** are the hardest women in the game to win: the player conquers her realm in a campaign,",
    "then courts her over three days at her court. The third day ends with her oath, and a full-screen **Sworn ceremony**:",
    "a red seal (誓, “oath”) stamps down, and her new title and her vow appear over this painting. It is the climax of her",
    "whole arc and should feel like it: solemn, radiant, hers.",
    "",
    "- **Format:** **portrait 9:16, 1080 × 1920 or larger**, full bleed, no text, no frame, no seal (the game adds those).",
    "- **Composition:** she is the subject, standing or rising in her own throne hall or the place named below, in her",
    "  full sovereign regalia, at the moment she swears. Keep her face and upper body in the **upper half**; the **lower",
    "  third** stays calmer and darker (floor, robes, mist, light on stone), because her title and vow are written there",
    "  in white and gold. The Sovereign (a man in black and gold) may be present only as a back or shoulder at the edge,",
    "  never in focus.",
    "- **Mood:** an oath, not a romance scene: dignity, choice, a hint of warmth. Fully clothed. Her realm's own colour and",
    "  light should fill the hall (frost for Frostveil, violet flame for the Velvet Abyss, and so on).",
    "- **Style:** the game's painted xianxia look, the same hand as her court paintings in `references/<id>/`.",
    "- **References per sovereign** (`references/<id>/`): `figure` (her look), `court_garb` (her court robes, if any),",
    "  `court3` (the painting of the scene just before the oath) and `realm` (her realm). Match her face, hair and colours.",
    "",
    "| File | Sovereign | Her realm | Her new title | Her vow |",
    "|---|---|---|---|---|",
    ...rows.map((r) => `| \`sworn/${r.id}.webp\` | **${r.name}**, ${cell(r.title)} | ${cell(r.realm)} | ${cell(r.sworn)} | ${cell(r.line)} |`),
    "",
    "## The moment she swears",
    "From the game's own text: the opening of her vow scene, for the place, the light and who stands by.",
    "",
    ...rows.flatMap((r) => [`### ${r.name}: “${r.vowTitle}”`, "", `> ${r.vow}`, ""]),
    "## What to deliver",
    "```",
    "sworn/<companion id>.webp",
    "```",
    "",
  );
  return { md: L.join("\n"), rows };
}

const { md, rows } = build();
const out = path.join(ROOT, "docs/gemini-content/SWORN_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`SWORN_BRIEF.md: ${rows.length} pictures missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "swornbrief-"));
  fs.copyFileSync(out, path.join(tmp, "SWORN_BRIEF.md"));
  for (const r of rows) {
    const dir = path.join(tmp, "references", r.id);
    fs.mkdirSync(dir, { recursive: true });
    const refs: [string, string | undefined][] = [
      ["figure", artFile("figures/companions", r.id)],
      ["court_garb", artFile("looks", `${r.id}_court`)],
      ["court3", artFile("tale", `${r.id}_court3`)],
      ["realm", artFile("domains", r.realmId)],
    ];
    for (const [name, f] of refs) if (f) fs.copyFileSync(f, path.join(dir, name + path.extname(f)));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
