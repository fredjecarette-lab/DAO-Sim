// Brief for Gemini: the campaign paintings (`campaign/<realm id>_<1|2|3>`), one per stage of each realm's campaign,
// the full-screen backdrop of every turn of it (components/world/CampaignScene.tsx). Until one exists the stage shows
// the realm's painting (domains/<realm id>).
// Writes docs/gemini-content/CAMPAIGN_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/campaign-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { REALM_TARGETS } from "../src/data/gameData";
import { campaignFinale, getCampaignStages } from "../src/data/worldData";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\n/g, " ");

type Row = { id: string; realmId: string; realm: string; stage: number; place: string; scene: string; who: string };

function build() {
  const rows: Row[] = [];
  for (const t of REALM_TARGETS) {
    const [s1, s2] = getCampaignStages(t);
    const fin = campaignFinale(t.id);
    const stages: [string, string, string][] = [
      [s1.subtitle, s1.narrative, `${t.enemyName}'s followers holding the way; no main figure in focus`],
      [s2.subtitle, s2.narrative, `${t.rulerName} and ${t.enemyName} may both be seen, small in the scene`],
      [fin.place, `${t.enemyName} (${t.enemyTitle}) makes ${fin.them === "her" ? "her" : fin.them === "them" ? "their" : "his"} last stand here while ${t.rulerName} watches.`, `${t.rulerName} watching from high or far; the place itself is the subject`],
    ];
    stages.forEach(([place, scene, who], i) => {
      const id = `${t.id}_${i + 1}`;
      if (!has("campaign", id)) rows.push({ id, realmId: t.id, realm: t.name, stage: i + 1, place, scene, who });
    });
  }
  const L: string[] = [];
  L.push(`# Gemini brief: the campaign paintings (${rows.length} pictures)`, "");
  L.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/campaign-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "Each of the ten realms is won in a **campaign** of three stages: the vanguard at its border, a crisis at its heart,",
    "and the throne duel against its Son of Destiny, with the realm's sovereign (a woman the player will court) caught",
    "between. The campaign now plays **full screen, one window per turn**, and each stage stands on its own painting:",
    "a title card stamps over it, then the stage's choices and its battle sit in a card on its lower half.",
    "",
    "- **Format:** **portrait 9:16, 1080 × 1920 or larger**, full bleed, no text, no frame, no seal (the game adds those).",
    "- **Composition:** a **place** painted as an epic establishing shot, seen from the marching army's side. The **upper",
    "  40%** carries the drama (peaks, towers, the sky, the light of the realm); the **lower half** stays calmer and",
    "  darker (mist, water, stone, smoke), because the game lays a card of text over it. People stay small: banners,",
    "  sentries, a crowd, a lone figure on a balcony; never a close-up.",
    "- **Mood:** war arriving in a beautiful place. Each realm keeps its own colours and light (the references show them):",
    "  mist and jade for Azure Mist, red mist and peach blossom for Crimson Lotus, frost for Frostveil, and so on.",
    "  Stage 3 is the grandest: the throne hall or arena where the duel happens, lit for a climax.",
    "- **Style:** the game's painted xianxia look, the same hand as the realm paintings in `references/<realm id>/`.",
    "- **References per realm** (`references/<realm id>/`): `realm` (the realm's painting: match its places and",
    "  colours), `son_of_destiny` (the invader), `sovereign` (her look).",
    "",
    "| File | Realm | Stage | The place | Who is seen |",
    "|---|---|---|---|---|",
    ...rows.map((r) => `| \`campaign/${r.id}.webp\` | ${cell(r.realm)} | ${r.stage} | **${cell(r.place)}** | ${cell(r.who)} |`),
    "",
    "## Each stage, in the game's words",
    "",
    ...rows.flatMap((r) => [`### \`${r.id}\`: ${r.place}`, "", `> ${r.scene}`, ""]),
    "## What to deliver",
    "```",
    "campaign/<realm id>_<1|2|3>.webp",
    "```",
    "",
  );
  return { md: L.join("\n"), rows };
}

const { md, rows } = build();
const out = path.join(ROOT, "docs/gemini-content/CAMPAIGN_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`CAMPAIGN_BRIEF.md: ${rows.length} pictures missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "campaignbrief-"));
  fs.copyFileSync(out, path.join(tmp, "CAMPAIGN_BRIEF.md"));
  for (const realmId of new Set(rows.map((r) => r.realmId))) {
    const t = REALM_TARGETS.find((x) => x.id === realmId);
    const dir = path.join(tmp, "references", realmId);
    fs.mkdirSync(dir, { recursive: true });
    const portrait = t ? artFile("figures/companions", t.linkedCompanionId) : undefined;
    const refs: [string, string | undefined][] = [
      ["realm", artFile("domains", realmId)],
      ["son_of_destiny", artFile("invaders", realmId)],
      ["sovereign", portrait],
    ];
    for (const [name, f] of refs) if (f) fs.copyFileSync(f, path.join(dir, name + path.extname(f)));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
