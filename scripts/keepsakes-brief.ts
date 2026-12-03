// Writes docs/gemini-content/KEEPSAKES_BRIEF.md from the things you make with each companion (working side by side,
// data/companions/workTogether*.ts), listing only the ones that have no picture yet.  npx tsx scripts/keepsakes-brief.ts
import fs from "node:fs";
import path from "node:path";
import { WORK_TOGETHER } from "../src/data/companions/workTogether";
import { SKILL_DEFS } from "../src/data/skills/skillDefs";
import { createFullCompanionRoster } from "../src/data/companionsRoster";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const DIR = path.join(ROOT, "src/art/gemini/keepsakes");
const has = (id: string) => ["webp", "png"].some((x) => fs.existsSync(path.join(DIR, `${id}.${x}`)));
const names = new Map(createFullCompanionRoster().map((c) => [c.id, c.name]));
const missing = Object.keys(WORK_TOGETHER).filter((id) => !has(id));

const out: string[] = [];
out.push(`# Gemini brief: things made together (${missing.length} pictures)\n`);
out.push(`Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under “What to
deliver”.

> Generated from the game data by \`scripts/keepsakes-brief.ts\`; ids are exact. Pictures that already exist are not listed.

## What they are for
The player can ask a companion to work beside them at a craft (mining, woodcutting, fishing, alchemy, the forge…).
After many hours side by side at that companion's own craft, the two of them make **one object together**: a carved
comb, a talisman both of them brushed, a jar of pickled plums. It is kept in the **Collection Log** on a shelf called
“Made Together”, shown as a **single cut-out object** like an inventory icon: in the log's grid (about 60 px) and large
(about 120 px) when you open it. Until it has its own picture the game shows the companion's face, so the companion
cut-outs in \`figures/companions/<id>\` are good references for their colours and motifs: the object should feel like
it belongs to both of them.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the game's item icons: confident ink outlines,
  soft layered washes, a touch of gold. Not pixel art, not 3D, not flat vector shapes.
- **One object, on its own**, as if laid on a display cloth: no people, no hands, no scenery. Handmade, a little
  imperfect, cherished.
- **Transparent background** (PNG or WebP with alpha). No frame, no text, no seals.
- **Canvas:** 1024 × 1024 px, the object centred, filling about 75% of it.

## What to deliver
\`keepsakes/<id>.webp\` (or .png), one picture per id below. The id is the companion's.
`);
for (const id of missing) {
  const d = WORK_TOGETHER[id];
  out.push(`- \`keepsakes/${id}\`: **${d.keepsake.name}**, made with ${names.get(id) ?? id} at ${SKILL_DEFS[d.craft].name}. ${d.keepsake.line.replace(/\{(name|surname|fullName)\}/g, "the Sovereign")}`);
}
if (!missing.length) out.push("\n_All done._");
fs.writeFileSync(path.join(ROOT, "docs/gemini-content/KEEPSAKES_BRIEF.md"), out.join("\n") + "\n");
console.log(`KEEPSAKES_BRIEF.md: ${missing.length} pictures`);
