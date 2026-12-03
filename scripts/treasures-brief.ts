// Writes docs/gemini-content/TREASURES_BRIEF.md from the treasure trails' casket treasures (data/trails/riddles.ts),
// listing only the ones that have no picture yet.  npx tsx scripts/treasures-brief.ts
import fs from "node:fs";
import path from "node:path";
import { TRAIL_TREASURES } from "../src/data/trails/riddles";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DIR = path.join(ROOT, "src/art/gemini/treasures");
const has = (id: string) => ["webp", "png"].some((x) => fs.existsSync(path.join(DIR, `${id}.${x}`)));
const missing = TRAIL_TREASURES.filter((t) => !has(t.id));
const TIER = { bamboo: "Bamboo (humble, charming)", jade: "Jade (fine, precious)", gold: "Gold-Sealed (legendary, a faint glow of its own)" } as const;

const out: string[] = [];
out.push(`# Gemini brief: treasure trail treasures (${missing.length} pictures)\n`);
out.push(`Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under “What to
deliver”.

> Generated from the game data by \`scripts/treasures-brief.ts\`; ids are exact. Pictures that already exist are not listed.

## What they are for
The player follows **treasure trails**: riddles left long ago by an old wandering immortal, found on sealed slips of
bamboo, jade or gold. At the end of each trail is a casket, and often one of the wanderer's **treasures** inside. They
are kept in the **Collection Log** on a shelf called “Treasure Trails”, each shown as a **single cut-out object** like
an inventory icon: in the log's grid (about 60 px) and large (about 120 px) in the casket scene. Until one has its own
picture, the game shows a seal with a Chinese character.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the game's item icons: confident ink outlines,
  soft layered washes, a touch of gold. Not pixel art, not 3D, not flat vector shapes.
- **One object, on its own**, as if laid on a display cloth: no people, no hands, no scenery. (The two little spirit
  creatures are shown on their own, sitting, like a pet portrait.)
- **Transparent background** (PNG or WebP with alpha). No frame, no text, no seals.
- **Canvas:** 1024 × 1024 px, the object centred, filling about 75% of it.

## What to deliver
\`treasures/<id>.webp\` (or .png), one picture per id below.
`);
for (const tier of ["bamboo", "jade", "gold"] as const) {
  const ts = missing.filter((t) => t.tier === tier);
  if (!ts.length) continue;
  out.push(`\n## ${TIER[tier]}\n`);
  for (const t of ts) out.push(`- \`treasures/${t.id}\`: **${t.name}**. ${t.line}`);
}
if (!missing.length) out.push("\n_All done._");
fs.writeFileSync(path.join(ROOT, "docs/gemini-content/TREASURES_BRIEF.md"), out.join("\n") + "\n");
console.log(`TREASURES_BRIEF.md: ${missing.length} pictures`);
