// Brief for Gemini: the Sons of Destiny's Fated Relics (`gear/recipe/relic_<realm id>`), the legendary a realm's first
// conquest takes (data/martial/campaignRelics.ts). Shown as gear icons (bag, spoils card, grade moment).
// Writes docs/gemini-content/RELICS_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/relics-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { CAMPAIGN_RELICS } from "../src/data/martial/campaignRelics";
import { REALM_TARGETS } from "../src/data/gameData";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));

function build() {
  const relics = CAMPAIGN_RELICS.filter((r) => !artFile("gear/recipe", `relic_${r.realmId}`));
  const lines: string[] = [];
  lines.push(`# Gemini brief: the Fated Relics (${relics.length} pictures)`, "");
  lines.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/relics-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "Each realm has a **Son of Destiny**, a rival the Heavenly Script favours, who carries a famous treasure. When the",
    "player conquers his realm, that treasure becomes theirs: a **legendary** piece of gear, the best thing the",
    "campaign gives. It must look the part: rich, storied, unmistakably his.",
    "",
    "- **Format:** like the game's gear icons: **square 1024 × 1024**, the single object, **transparent background**,",
    "  centred, filling about 75%. No hand, no figure, no scenery, no text, no frame.",
    "- **Style:** the game's hand-painted Chinese ink-and-watercolour (guofeng) look, legendary grade: gold accents and",
    "  a faint glow **inside** the object only (no halo or cream cloud around it). Must read at about 64 px.",
    "- **References:** `references/invaders/<realm id>.webp` is the Son of Destiny who carried it.",
    "",
    "| File | Relic | Slot | Its owner | What it is |",
    "|---|---|---|---|---|",
    ...relics.map((r) => {
      const t = REALM_TARGETS.find((x) => x.id === r.realmId);
      return `| \`gear/recipe/relic_${r.realmId}.webp\` | ${r.name} | ${r.slot}${r.style ? ` (${r.style})` : ""} | ${t?.enemyName ?? r.realmId} | ${r.desc} |`;
    }),
    "",
    "## What to deliver",
    "A zip with `gear/recipe/relic_<realm id>.webp` for each row above.",
    ""
  );
  return { md: lines.join("\n"), relics };
}

const { md, relics } = build();
const out = path.join(ROOT, "docs/gemini-content/RELICS_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`${relics.length} relics → ${path.relative(ROOT, out)}`);
const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "relics-"));
  fs.copyFileSync(out, path.join(tmp, "RELICS_BRIEF.md"));
  fs.mkdirSync(path.join(tmp, "references/invaders"), { recursive: true });
  for (const r of relics) {
    const f = artFile("invaders", r.realmId);
    if (f) fs.copyFileSync(f, path.join(tmp, "references/invaders", path.basename(f)));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip → ${zip}`);
}
