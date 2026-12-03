// Writes docs/gemini-content/TROPHIES_BRIEF.md from the Collection Log's keepsakes (data/collection), listing only the
// ones that have no picture yet.  npx tsx scripts/trophies-brief.ts
import fs from "node:fs";
import path from "node:path";
import { TROPHIES } from "../src/data/collection";
import { ZONES } from "../src/data/martial/zones";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DIR = path.join(ROOT, "src/art/gemini/trophies");
const has = (id: string) => ["webp", "png"].some((x) => fs.existsSync(path.join(DIR, `${id}.${x}`)));
const missing = Object.keys(TROPHIES).filter((id) => !has(id));

const out: string[] = [];
out.push(`# Gemini brief: Collection Log keepsakes (${missing.length} pictures)\n`);
out.push(`Hello Gemini! This is a standalone brief. Please send your work back as zips with the folder layout under “What to
deliver”; it can come in batches (a region or two at a time).

> Generated from the game data by \`scripts/trophies-brief.ts\`; ids are exact. Pictures that already exist are not listed.

## What they are for
Every creature in the game's fourteen hunting grounds now and then leaves a **keepsake**: a part of it (a plume, a
horn, a spirit pearl) or something it carried or guarded (a jade token, a bell). The player collects them in a
**Collection Log**, a cabinet of slots filled one by one, so each keepsake is shown as a **single cut-out object**, like
an inventory icon: in the log's grid (about 60 px), and large (about 120 px) on the card that announces a find, where it
rises out of a gold glow. Until a keepsake has its own picture the game shows the creature's portrait instead, so the
creature paintings in \`creatures/<id>\` are good references for colours and motifs.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the game's item icons and gear: confident ink
  outlines, soft layered washes, a touch of gold. Not pixel art, not 3D, not flat vector shapes.
- **One object, on its own**, as if laid on a display cloth: no creature, no hand holding it, no scenery.
- A guardian's keepsake (marked ★) is grander: more gold, a faint glow of its own.
- **Transparent background** (PNG or WebP with alpha). No frame, no text, no seals.
- **Canvas:** 1024 × 1024 px, the object centred, filling about 75% of it.

## What to deliver
\`trophies/<id>.webp\` (or .png), one picture per id below. The id is the creature's.
`);
for (const zone of ZONES) {
  const ms = [...zone.monsters, zone.elite, zone.boss].filter((m) => missing.includes(m.id));
  if (!ms.length) continue;
  out.push(`\n## ${zone.name}\n`);
  for (const m of ms) {
    const t = TROPHIES[m.id];
    out.push(`- \`trophies/${m.id}\`${m.rank >= 10 ? " ★" : ""}: **${t.name}**, from ${m.name} (${m.title}). ${t.line}`);
  }
}
if (!missing.length) out.push("\n_All done._");
fs.writeFileSync(path.join(ROOT, "docs/gemini-content/TROPHIES_BRIEF.md"), out.join("\n") + "\n");
console.log(`TROPHIES_BRIEF.md: ${missing.length} pictures`);
