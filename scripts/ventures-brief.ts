// Writes docs/gemini-content/VENTURES_BRIEF.md: the Gemini brief for court patronage's paintings (data/patronage).
// One painting per venture (ventures/<companion id>: the venture panel's header, the ledger rows and the funding
// scenes) and one per kind of trouble, shared by every venture that meets it (ventures/trouble_<type>). Until a
// venture painting exists the scenes show none; a trouble without its picture falls back to the venture's.
// Troubles no shared picture fits (TROUBLE_OWN_PAINTING) get one of their own: ventures/trouble_<companion id>.
//
//   npx tsx scripts/ventures-brief.ts                 (writes the brief)
//   npx tsx scripts/ventures-brief.ts --zip <out.zip> (also packs it with each companion's portrait and figure)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { VENTURES } from "../src/data/patronage/ventures";
import { VENTURE_STORIES } from "../src/data/patronage/ventureTroubles";
import { TROUBLE_TYPES, type TroubleType } from "../src/types/patronage";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { existingArt } from "./art-catalogue";
import { TROUBLE_OWN_PAINTING } from "../src/data/patronage/ventureArtFocus";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/VENTURES_BRIEF.md");
const have = existingArt().get("ventures") ?? new Set<string>();
const roster = new Map(createFullCompanionRoster().map((c) => [c.id, c]));

/** The scene's narration without the speech: the *actions* and plain sentences, “you” as the Sovereign. */
const narration = (scene: string) =>
  scene
    .replace(/“[^”]*”/g, " ")
    .replace(/\*/g, "")
    .replace(/\{fullName\}|\{name\}|\{surname\}/g, "the Sovereign")
    .replace(/\byou['’]ve\b/g, "the Sovereign has")
    .replace(/\byou['’]re\b/g, "the Sovereign is")
    .replace(/\byou['’]ll\b/g, "the Sovereign will")
    .replace(/\byou['’]d\b/g, "the Sovereign would")
    .replace(/\byour\b/g, "the Sovereign’s")
    .replace(/\bYour\b/g, "The Sovereign’s")
    .replace(/\byou\b/g, "the Sovereign")
    .replace(/\bYou\b/g, "The Sovereign")
    .replace(/\|/g, "/")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();

/** Art direction for the shared trouble paintings: no named companion, so any venture can show it. */
const TROUBLE_SHOT: Record<TroubleType, string> = {
  rival: "Across a busy street at dusk, a rival house opens its doors: brighter lanterns, louder drums, a smiling owner in silk on the steps, and a queue of customers that used to be ours. In the foreground, a half-empty shop counter in shadow. Warm lantern-gold against cool blue.",
  extortion: "A narrow office at night. A thin official in dark robes sits at the venture's own desk, one finger resting on an open ledger, a stamped writ laid beside it, two guards half-lit in the doorway. Polite, patient, and unmistakably a threat. Lamp-orange and ink-black.",
  raid: "A moonlit road outside a walled storehouse. Masked riders with torches pull at the gate; a cart lies overturned, bales spilling into the mud. Motion, smoke and torchlight. Deep blue night, hot orange flame.",
  fire: "A workshop roof in flames against the night sky, sparks rising in a spiral, neighbours passing buckets in a line through the smoke. One tall window still glows red from inside. Black, ember-red and gold.",
  scandal: "A crowded teahouse leaning in to listen. A painted broadsheet pinned to a pillar, a storyteller with a fan mid-gesture, faces turned with sly delight, whispers almost visible. Rich lacquer reds and gossiping shadows.",
  plague: "A long ward at the foot of the mountain, every cot full, steam rising from kettles, lamps burning low before dawn. A line of patients waits at the door in the rain. Muted grey-green with small warm lamps.",
  sabotage: "A storeroom at night: a cut rope, a smashed cask, a sabotaged loom or furnace, footprints in spilled powder leading to an open back door. A single lantern swings. Cold blue with a slash of red.",
  storm: "A harbour or mountain pass under a black storm: waves or wind tearing at moored boats and banners, rain in sheets, lightning splitting the sky over the venture's sign. Steel grey, white spray, one gold lantern holding on.",
};

const ventureRows = VENTURES.filter((v) => !have.has(v.companionId));
const troubleRows = TROUBLE_TYPES.filter((t) => !have.has(`trouble_${t}`));
const ownRows = TROUBLE_OWN_PAINTING.filter((id) => !have.has(`trouble_${id}`));
const total = ventureRows.length + troubleRows.length + ownRows.length;

const md = `# Gemini brief: court patronage (${total} paintings)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/ventures-brief.ts\`. Paintings that already exist are not listed.

## What they are for
The player funds each companion's own venture (a house of healing, a teahouse, a trading house…) with Spirit
Stones, in three rounds. Each venture's painting heads its panel on her page, sits small in the ventures ledger,
and fills the screen when a round is funded. Between rounds, trouble comes (a rival, a fire, an extortionist);
those have one shared painting per kind of trouble.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the companions in \`references/companions/\`.
  Confident ink, soft washes, a touch of gold.
- **Venture paintings:** the place at its height (the third round), alive with people and work, and the
  **companion in it, doing her work, looking exactly like her references** (face, hair, colours, outfit). Not a
  standing pose on a backdrop: a full scene with depth and light. The Sovereign may appear from behind or at the
  edge of the frame.
- **Trouble paintings:** no named companion (every venture shares them), so show the trouble itself: the place,
  the threat, the crowd. Strangers only, faces small or turned away.
- Tasteful and atmospheric; no text, no frame, no seals, no legible signs.

## The canvas
**1600 × 900 px** (16:9), landscape. Keep faces and the key object in the middle 70%: the panel header crops it
to a wide band, and the ledger shows it as a small thumbnail.

## The ventures (${ventureRows.length})
${ventureRows
  .map((v) => {
    const c = roster.get(v.companionId);
    const top = v.tiers[2];
    return [
      `### \`ventures/${v.companionId}.webp\` · ${v.name}`,
      `- **Who:** ${c ? `${c.name} (references/companions/${c.id}_portrait.webp${fs.existsSync(path.join(ROOT, "src/art/gemini/figures/companions", `${c.id}.webp`)) ? " and _figure.webp" : ""})` : v.companionId}`,
      `- **The place as it grows:** ${v.tiers.map((t) => t.title).join(" → ")}`,
      `- **Paint:** ${top.title}. ${narration(top.scene)} Keepsake in view if it fits: ${narration(v.special.text)}`,
    ].join("\n");
  })
  .join("\n\n")}

## The troubles (${troubleRows.length})
${troubleRows
  .map((t) => {
    const who = Object.entries(VENTURE_STORIES)
      .filter(([, s]) => s.trouble.type === t)
      .map(([id, s]) => `${roster.get(id)?.name ?? id} (${s.trouble.title})`);
    return [
      `### \`ventures/trouble_${t}.webp\` · ${t[0].toUpperCase()}${t.slice(1)}`,
      `- **Paint:** ${TROUBLE_SHOT[t]}`,
      `- **Shown for:** ${who.join(", ") || "any venture"}`,
    ].join("\n");
  })
  .join("\n\n")}

## Troubles with a painting of their own (${ownRows.length})
These stories don't fit any shared trouble painting, so each gets its own. Paint the venture's place (as in its
venture painting, \`references/ventures/<id>.webp\` where it exists) at the moment the trouble strikes. The companion
may appear, looking exactly like their references, but the trouble is the subject.
${ownRows
  .map((id) => {
    const t = VENTURE_STORIES[id]?.trouble;
    const v = VENTURES.find((x) => x.companionId === id);
    return [
      `### \`ventures/trouble_${id}.webp\` · ${t?.title ?? id}`,
      `- **Venture:** ${v?.name ?? id} (${roster.get(id)?.name ?? id})`,
      `- **Paint:** ${t ? narration(t.scene) : ""}`,
    ].join("\n");
  })
  .join("\n\n")}

## What to deliver
\`\`\`
ventures-batch-N.zip
  ventures/<companion id>.webp     (the file names above, exactly)
  ventures/trouble_<type>.webp
  ventures/trouble_<companion id>.webp
\`\`\`

## Thank you
If a venture painting looks like the place she promised in her pitch, grown up and full of life, it's right.
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${total} paintings (${ventureRows.length} ventures, ${troubleRows.length} troubles, ${ownRows.length} own troubles).`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "ventures-brief-"));
  fs.copyFileSync(OUT, path.join(tmp, "VENTURES_BRIEF.md"));
  const comps = path.join(tmp, "references/companions");
  fs.mkdirSync(comps, { recursive: true });
  const fromUrl = (u: string) => path.join(ROOT, u.replace(/^\//, ""));
  const vdir = path.join(tmp, "references/ventures");
  for (const id of ownRows) {
    const art = path.join(ROOT, "src/art/gemini/ventures", `${id}.webp`);
    if (fs.existsSync(art)) {
      fs.mkdirSync(vdir, { recursive: true });
      fs.copyFileSync(art, path.join(vdir, `${id}.webp`));
    }
  }
  for (const id of new Set([...ventureRows.map((v) => v.companionId), ...ownRows])) {
    const fig = path.join(ROOT, "src/art/gemini/figures/companions", `${id}.webp`);
    if (fs.existsSync(fig)) fs.copyFileSync(fig, path.join(comps, `${id}_figure.webp`));
    const portrait = COMPANION_ART_SETS[id]?.[0] ?? roster.get(id)?.portraitUrl;
    if (portrait && fs.existsSync(fromUrl(portrait))) fs.copyFileSync(fromUrl(portrait), path.join(comps, `${id}_portrait.webp`));
  }
  const hero = path.join(ROOT, "src/art/gemini/hero/hero_jade_tea.webp");
  if (fs.existsSync(hero)) fs.copyFileSync(hero, path.join(tmp, "references/hero.webp"));
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out}`);
}
