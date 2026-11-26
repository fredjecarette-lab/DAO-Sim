// Writes docs/gemini-content/MOMENTS_BRIEF.md: the Gemini brief for the gathering moments' event paintings (one
// per region, data/gatheringLore.ts). Until a painting exists, the moment shows the region's painting with the
// companion's cut-out in it; a painting dropped in at src/art/gemini/moments/<zone id>.webp replaces that.
//
//   npx tsx scripts/moments-brief.ts                 (writes the brief)
//   npx tsx scripts/moments-brief.ts --zip <out.zip> (also packs it with references: region painting, cut-out, portrait)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { GATHERING_MOMENTS } from "../src/data/gatheringLore";
import { ZONES } from "../src/data/martial/zones";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/MOMENTS_BRIEF.md");
const have = existingArt().get("moments") ?? new Set<string>();
const roster = new Map(createFullCompanionRoster().map((c) => [c.id, c]));
const plain = (s: string) => s.replace(/\{fullName\}|\{name\}|\{surname\}/g, "the Sovereign").replace(/\|/g, "/");

const rows = GATHERING_MOMENTS.map((m, zi) => ({ m, zone: ZONES[zi] })).filter(({ zone }) => zone && !have.has(zone.id));

const md = `# Gemini brief: gathering moments (${rows.length} event paintings)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/moments-brief.ts\`. Paintings that already exist are not listed.

## What they are for
While the player gathers in one of the world's fourteen regions, once, a short scene happens there, mostly with a
companion whose story belongs to that land. The painting heads the scene's window, above its text.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the region paintings in \`references/regions/\`
  and the companions in \`references/companions/\`. Confident ink, soft washes, a touch of gold.
- The **companion must look exactly like her references** (face, hair, colours, outfit). The Sovereign (the
  player, \`references/hero.webp\`) may appear, but from behind or at the edge of the frame, so the companion
  and the moment lead.
- The **setting is the region** in its painting, seen closer: the spot named in the table.
- Tasteful and atmospheric; no text, no frame, no seals.

## The canvas
**1600 × 900 px** (16:9), landscape. Keep faces and the key object in the middle 80% (the window crops a little
at the sides on narrow phones).

## The moments
| File | Region · spot | Companion | What happens |
|---|---|---|---|
${rows
  .map(({ m, zone }) => {
    const c = m.companionId ? roster.get(m.companionId) : undefined;
    return `| \`moments/${zone.id}.webp\` | ${zone.name} | ${c ? c.name : "none (the Sovereign alone)"} | ${plain(m.text)} ${m.withCompanion ? plain(m.withCompanion) : plain(m.alone ?? "")} |`;
  })
  .join("\n")}

## What to deliver
\`\`\`
moments-batch-N.zip
  moments/<zone id>.webp      (the file names above, exactly)
\`\`\`

## Thank you
If a painting would sit happily beside the region painting and the companion's portrait, it's right.
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${rows.length} moment paintings.`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "moments-brief-"));
  fs.copyFileSync(OUT, path.join(tmp, "MOMENTS_BRIEF.md"));
  const dir = (p: string) => (fs.mkdirSync(path.join(tmp, p), { recursive: true }), path.join(tmp, p));
  const fromUrl = (u: string) => path.join(ROOT, u.replace(/^\//, ""));
  const regions = dir("references/regions");
  const comps = dir("references/companions");
  for (const { m, zone } of rows) {
    const reg = path.join(ROOT, "src/art/gemini/zones", `${zone.id}.webp`);
    if (fs.existsSync(reg)) fs.copyFileSync(reg, path.join(regions, `${zone.id}.webp`));
    if (!m.companionId) continue;
    const fig = path.join(ROOT, "src/art/gemini/figures/companions", `${m.companionId}.webp`);
    if (fs.existsSync(fig)) fs.copyFileSync(fig, path.join(comps, `${m.companionId}_figure.webp`));
    const portrait = COMPANION_ART_SETS[m.companionId]?.[0] ?? roster.get(m.companionId)?.portraitUrl;
    if (portrait && fs.existsSync(fromUrl(portrait))) fs.copyFileSync(fromUrl(portrait), path.join(comps, `${m.companionId}_portrait.webp`));
  }
  const hero = path.join(ROOT, "src/art/gemini/hero/hero_jade_tea.webp");
  if (fs.existsSync(hero)) fs.copyFileSync(hero, path.join(tmp, "references/hero.webp"));
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out}`);
}
