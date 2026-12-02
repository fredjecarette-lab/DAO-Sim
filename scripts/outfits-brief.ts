// Writes docs/gemini-content/OUTFITS_BRIEF.md from the outfit data (data/skills/outfits.ts), listing only the pieces
// that have no picture yet.  npx tsx scripts/outfits-brief.ts
import fs from "node:fs";
import path from "node:path";
import { OUTFITS, OUTFIT_PIECES, OUTFIT_PIECE_LABEL, outfitArtId } from "../src/data/skills/outfits";
import { SKILL_DEFS } from "../src/data/skills/skillDefs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DIR = path.join(ROOT, "src/art/gemini/outfits");
const has = (id: string) => ["webp", "png"].some((x) => fs.existsSync(path.join(DIR, `${id}.${x}`)));
const missing = OUTFITS.flatMap((o) => OUTFIT_PIECES.filter((p) => !has(outfitArtId(o.skill, p))).map((p) => ({ o, p })));

const out: string[] = [];
out.push(`# Gemini brief: skilling outfits (${missing.length} pictures)\n`);
out.push(`Hello Gemini! This is a standalone brief. Please send your work back as zips with the folder layout under “What to
deliver”; it can come in batches (a few garbs at a time).

> Generated from the game data by \`scripts/outfits-brief.ts\`; ids are exact. Pictures that already exist are not listed.

## What they are for
Each of ten crafts in the game (fishing, mining, cooking…) has a **garb of four pieces**: a head piece, a robe, a sash
and footwear. They turn up now and then while the Sovereign works that craft, and each piece found makes him learn the
craft a little faster. The game shows each piece as a **single cut-out item**, like an inventory icon: on the craft's
record (four in a row, about 60 px) and large on the card that announces a find (about 110 px), where it unfurls out
of a gold glow.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the game's item icons and gear: confident ink
  outlines, soft layered washes, a touch of gold. Not pixel art, not 3D, not flat vector shapes.
- **One item, laid out or standing on its own**, as if displayed: a hat seen from slightly above, a robe spread or on
  an invisible stand, a sash coiled, a pair of shoes side by side. No person wearing it, no mannequin.
- Each garb is a matching set: shared colours, cloth and motif across its four pieces, and clearly of its craft (the
  angler's oilcloth and reeds, the smith's leather and soot, the cook's steam-white cotton).
- **Transparent background** (PNG or WebP with alpha). No scenery, no frame, no text, no seals.
- **Canvas:** 1024 × 1024 px, the item centred, filling about 80% of it.

## What to deliver
\`outfits/<id>.webp\` (or .png), one picture per id below.
`);
for (const o of OUTFITS) {
  const ps = OUTFIT_PIECES.filter((p) => !has(outfitArtId(o.skill, p)));
  if (!ps.length) continue;
  out.push(`\n## ${o.name} (${SKILL_DEFS[o.skill].name})\n_${o.flavour}_\n`);
  for (const p of ps) out.push(`- \`outfits/${outfitArtId(o.skill, p)}\`: ${o.pieces[p]} (${OUTFIT_PIECE_LABEL[p].toLowerCase()})`);
}
if (!missing.length) out.push("\n_All done._");
fs.writeFileSync(path.join(ROOT, "docs/gemini-content/OUTFITS_BRIEF.md"), out.join("\n") + "\n");
console.log(`OUTFITS_BRIEF.md: ${missing.length} pictures`);
