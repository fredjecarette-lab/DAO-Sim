// Writes docs/gemini-content/WEDDINGS_BRIEF.md: the Gemini brief for the household's wedding paintings, one per
// sect woman who can become the Principal Consort (data/household). Until a painting exists, the wedding scenes
// show her crowning portrait; a painting at src/art/gemini/weddings/<id>.webp replaces it.
//
//   npx tsx scripts/weddings-brief.ts                 (writes the brief)
//   npx tsx scripts/weddings-brief.ts --zip <out.zip> (also packs her portrait and fifth bond scene as references)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { WEDDING_LINES } from "../src/data/household";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { getCompanionPack } from "../src/data/companions";
import { existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/WEDDINGS_BRIEF.md");
const have = existingArt().get("weddings") ?? new Set<string>();
const roster = new Map(createFullCompanionRoster().map((c) => [c.id, c]));
const plain = (s: string) => s.replace(/\{fullName\}|\{name\}|\{surname\}/g, "the Sovereign").replace(/\*/g, "").replace(/\|/g, "/");
const rows = Object.keys(WEDDING_LINES).filter((id) => !have.has(id) && roster.has(id));

const md = `# Gemini brief: wedding paintings (${rows.length})

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips with
the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/weddings-brief.ts\`. Paintings that already exist are not listed.

## What they are for
When the Sovereign weds a companion as his Principal Consort, the wedding plays as a full-screen scene; this painting
heads it (the top of the image sits behind the phone's status bar, so keep faces in the middle).

## Each painting
- **The bride at her wedding**, in a red-and-gold xianxia bridal gown and phoenix crown *in her own style* (her
  colours, her hair, her face exactly as in \`references/<id>_portrait.webp\`; her fifth bond scene,
  \`references/<id>_crowned.webp\`, shows her at her most intimate and regal).
- A moment, not a pose: lifting her veil, walking under red lanterns, holding the Sovereign's hand at the altar, a
  sidelong smile through falling petals. Her personality should show (a proud one stands tall, a shy one hides a smile).
- The Sovereign may appear from behind or at the edge of the frame; she leads.
- Cloudpeak in celebration: red silk, lanterns, petals, incense smoke, mountains beyond. Tasteful, romantic, no text.

## The canvas
**1080 × 1350 px** (portrait 4:5). Faces in the middle 60% vertically.

## The brides
${rows
  .map((id) => {
    const c = roster.get(id)!;
    const l = WEDDING_LINES[id];
    const pack = getCompanionPack(id);
    return [`### \`weddings/${id}.webp\` · ${c.name}`, `- **Who she is:** ${plain(c.title)}${pack?.voice ? `. ${plain(pack.voice).split(".")[0]}.` : ""}`, `- **Her vow (for mood):** ${plain(l.vow)}`].join("\n");
  })
  .join("\n\n")}

## What to deliver
\`\`\`
weddings-batch-N.zip
  weddings/<id>.webp      (the file names above, exactly)
\`\`\`
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${rows.length} wedding paintings.`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "weddings-brief-"));
  fs.copyFileSync(OUT, path.join(tmp, "WEDDINGS_BRIEF.md"));
  const refs = path.join(tmp, "references");
  fs.mkdirSync(refs, { recursive: true });
  const fromUrl = (u: string) => path.join(ROOT, u.replace(/^\//, ""));
  for (const id of rows) {
    const set = COMPANION_ART_SETS[id] ?? [];
    const portrait = set[0] ?? roster.get(id)?.portraitUrl;
    if (portrait && fs.existsSync(fromUrl(portrait))) fs.copyFileSync(fromUrl(portrait), path.join(refs, `${id}_portrait.webp`));
    const m5 = path.join(ROOT, "src/art/gemini/milestones", `${id}_m5.webp`);
    const crowned = fs.existsSync(m5) ? m5 : set.length > 1 ? fromUrl(set[set.length - 1]) : "";
    if (crowned && fs.existsSync(crowned)) fs.copyFileSync(crowned, path.join(refs, `${id}_crowned.webp`));
  }
  const hero = path.join(ROOT, "src/art/gemini/hero/hero_jade_tea.webp");
  if (fs.existsSync(hero)) fs.copyFileSync(hero, path.join(refs, "hero.webp"));
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out}`);
}
