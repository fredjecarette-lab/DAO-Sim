// Brief for Gemini: the guardian cubs (`cubs/<zone id>`), the little spirit beast a guardian leaves behind one kill in
// 150 (data/martial/guardianMarks.ts). Shown in Character › Pets (tiles, the detail sheet) and the Collection Log.
// Writes docs/gemini-content/CUBS_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/cubs-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { GUARDIAN_CUBS } from "../src/data/martial/guardianMarks";
import { ZONES } from "../src/data/martial/zones";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));

function build() {
  const cubs = GUARDIAN_CUBS.filter((c) => !has("cubs", c.zoneId));
  const lines: string[] = [];
  lines.push(`# Gemini brief: the guardian cubs (${cubs.length} pictures)`, "");
  lines.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/cubs-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "Each hunting ground has a **guardian**, a great beast the player duels again and again. Now and then a fallen",
    "guardian leaves a **cub** behind: a little spirit beast that follows the player home for good. Players collect",
    "them, so each should be **adorable**: a baby or miniature of its guardian, clearly kin to it (same colours,",
    "markings, element), with the personality in its description. Today each shows only a seal.",
    "",
    "- **Format:** like the creature references: **square 1024 × 1024**, the whole cub, **transparent background**,",
    "  facing a little to the left, filling most of the square. No scenery, no text, no frame.",
    "- **Style:** the game's hand-painted Chinese ink-and-watercolour (guofeng) look, the same hand as the creatures in",
    "  `references/`. Round, soft, big-eyed and charming, but still painted, not cartoon or chibi vector art.",
    "  Must read at about 64 px: one clear silhouette.",
    "- **References:** `references/guardians/<zone id>.webp` is the painting of that cub's guardian: match it.",
    "",
    "| File | Cub | Its guardian | Ground | What it is like |",
    "|---|---|---|---|---|",
    ...cubs.map((c) => {
      const z = ZONES.find((zz) => zz.id === c.zoneId);
      const boss = z?.boss;
      return `| \`cubs/${c.zoneId}.webp\` | **${c.name}** (${c.glyph}) | ${boss ? `${boss.name}, ${boss.title ?? ""}`.replace(/, $/, "") : ""} | ${z?.name ?? ""} | ${c.desc.replace(/\|/g, "/")} |`;
    }),
    "",
    "## What to deliver",
    "```",
    "cubs/<zone id>.webp",
    "```",
    "",
  );
  return { md: lines.join("\n"), cubs };
}

const { md, cubs } = build();
const out = path.join(ROOT, "docs/gemini-content/CUBS_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`CUBS_BRIEF.md: ${cubs.length} pictures missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "cubbrief-"));
  fs.copyFileSync(out, path.join(tmp, "CUBS_BRIEF.md"));
  const refs = path.join(tmp, "references", "guardians");
  fs.mkdirSync(refs, { recursive: true });
  for (const c of cubs) {
    const boss = ZONES.find((z) => z.id === c.zoneId)?.boss;
    const f = boss && artFile("creatures", boss.id);
    if (f) fs.copyFileSync(f, path.join(refs, c.zoneId + path.extname(f)));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
