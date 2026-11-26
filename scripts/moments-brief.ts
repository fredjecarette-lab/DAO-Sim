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

/** Art direction per moment (by zone id): the shot, her pose and expression, light and mood. */
const SHOT: Record<string, string> = {
  bamboo_hollows: "Close and low among towering bamboo, morning light slanting through. Lin Yue kneels with her fingertips on the highest notch carved into a thick old stalk, laughing and teary at once. The Sovereign’s hand rests on the stalk at the frame edge. Bamboo leaves drift down. Soft greens, warm gold.",
  misty_thickets: "A band of fog parting like a curtain. Behind it, faint ghostly figures of disciples run down a lantern-lit path with fire on the ridge. Fairy Yun Xi in the foreground, one hand raised as if touching the fog, glancing sidelong at the viewer, knowing. Cool blue-green, lantern-gold accents.",
  ironback_ravine: "Tall, vertical composition deep in the ravine. A perfectly straight sword cut runs through the rock face into darkness, faintly glowing. Su Qingxue lays her palm flat on it, frost spreading from her hand across the stone, and turns her head toward the viewer with a frown of recognition. Lamplight from below.",
  lotus_marshes: "Dusk over a field of red lotus. Hua Qian tucks an old pressed blood-lotus behind her ear with a dangerous, teasing smile, a knife at her hip, her reflection in the dark water. Crimson, black and gold.",
  coldiron_caverns: "A dark gallery lit by one lantern. In the rock wall, a perfect cauldron-shaped hollow, every ridge sharp. Yan Ming, sleeves rolled up, grins over her shoulder at the viewer while her thumb traces the mould. Warm forge-orange light against cold blue stone.",
  frostveil_steppe: "Wide shot of the snowy steppe. A herd of steaming wild yaks has stopped in a ring. In the middle, Ying Xue crouches in her fur hood beside fresh tracks and looks up at the Sovereign (seen from behind). Wind-blown snow, a pale gold sun low on the horizon.",
  ashen_wastes: "Black obsidian ground cracking open, ash swirling up. A sword hilt rises out of the glass. Dugu Xue lunges in close, eyes bright and fierce, her hand hovering just short of the hilt. A red-brown sky over the wastes.",
  wyrm_trench: "The trench wall blazes: every gem in the rock flares at once while the ground heaves. Chi Lian, pale beneath her paint, stares down into the glowing rock, hair lifted by the heat. Deep reds and molten orange.",
  abyss_underways: "A black river in a vast cavern. A glowing lantern flower drifts on the water, ringed by the pale light of tiny shrimp. Shu Yao, translucent, in her ghost-bride robes, stands at the water’s edge with folded hands, looking back over her shoulder. Melancholy blue with soft gold.",
  roc_peaks: "From above, storm clouds tear open around one enormous roc eye that fills half the frame. On a narrow ledge, Qing Mo shields her scroll with her sleeve, brush raised, robes whipping in the wind. A storm-blue crown plume falls toward her.",
  cloud_sea: "The edge of a floating isle above an endless sea of cloud. A great chunk of pale stone falls silently past, far below. Kite fishermen on the next isle. Gu Qingcheng holds a cipher ledger open, counting, with a cool, knowing smile at the viewer. Soft pastel sky.",
  starfall_ruins: "Night in a ruined moon garden carpeted with open white moonflowers. Saintess Xing Lan sits in the middle doing nothing at all, patting the moss beside her without looking up. Above, a clear starry sky with no fate threads anywhere. Serene silver and indigo.",
  relic_ruins: "An overgrown garden below a broken pagoda, dappled sunlight. One perfectly straight row of herbs leans toward the viewer. Yao Ling kneels in the soil holding a lingzhi, looking up with bright, earnest eyes. Lush greens and gold.",
  unwritten_edge: "A blank white landscape like an unfinished ink sketch: hills and trees in outline only. A stone with one half-carved character. The Sovereign, seen from behind, finishes the last stroke with a fingertip; where the stroke ends, the stone turns grey and solid and real. Far above, the faint shape of a vast eye in the white sky.",
};

const rows = GATHERING_MOMENTS.map((m, zi) => ({ m, zone: ZONES[zi] })).filter(({ zone }) => zone && !have.has(zone.id));

const md = `# Gemini brief: gathering moments (${rows.length} event paintings)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/moments-brief.ts\`. Paintings that already exist are not listed.

## What they are for
While the player gathers in one of the world's fourteen regions, once, a short scene happens there, mostly with a
companion whose story belongs to that land. The painting heads the scene's window, above its text.

## Make each one a full scene, not a pose
Each painting is **a full illustrated scene of the moment itself**, like a story CG: a real composition with
depth, movement and light, the companion **doing** what the moment says, with her own expression and body
language. **Not** a standing figure pasted on a landscape, not a portrait, not a character sheet. Every
painting should feel different from the others: its own camera angle, framing and palette (see “Shot” below).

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
${rows
  .map(({ m, zone }) => {
    const c = m.companionId ? roster.get(m.companionId) : undefined;
    return [
      `### \`moments/${zone.id}.webp\` · ${m.title}`,
      `- **Where:** ${zone.name}`,
      `- **Who:** ${c ? `${c.name} (references/companions/${c.id}_portrait.webp and _figure.webp)` : "the Sovereign alone, seen from behind"}`,
      `- **Shot:** ${SHOT[zone.id] ?? ""}`,
      `- **The moment (story text):** ${plain(m.text)} ${m.withCompanion ? plain(m.withCompanion) : plain(m.alone ?? "")}`,
    ].join("\n");
  })
  .join("\n\n")}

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
