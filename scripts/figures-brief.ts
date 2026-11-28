// Writes docs/gemini-content/FIGURES_BRIEF.md: the Gemini brief for the cut-out figures of the hunting and
// gathering scenes (the Sovereign's poses, one figure per companion, the gathering poses; the rocks, trees and herbs are drawn by the game).
// Generated from the game data, so ids and names always match; pictures that already exist are left out.
//
//   npx tsx scripts/figures-brief.ts
import fs from "node:fs";
import path from "node:path";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { HUNT_PERKS, huntPerkLabel } from "../src/data/martial/huntCompanions";
import { FIGURE_GATHER_POSES, FIGURE_HERO_POSES, existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/FIGURES_BRIEF.md");
const have = existingArt();
const missing = (cat: string, id: string) => !have.get(cat)?.has(id);
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const table = (head: string[], rows: string[][]) =>
  rows.length
    ? [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n")
    : "_All done._";

const HERO: Record<string, string> = {
  ready: "Battle-ready stance, weight low, sword held in the right hand angled forward, facing right. The neutral pose between strikes.",
  walk: "Mid-stride walking to the right, sword lowered, robes swaying (used while walking to the next creature).",
  hurt: "Recoiling from a blow: leaning back, one arm raised to guard, a grimace.",
  blade_strike: "The slash: lunging forward to the right, the sword at the end of a wide horizontal cut, robes flaring behind.",
  flyingsword_cast:
    "Directing a flying sword: standing tall, two fingers of the right hand pointed forward in the sword-guiding seal, left hand behind the back. No sword in the hand (it flies separately).",
  flyingsword_sword: "The flying sword itself, alone: a slim jian, point to the right, horizontal, with a faint trail of light. Centred, small in the canvas.",
  spellcraft_cast: "Casting: right palm thrust forward, a glowing talisman or qi seal at the palm, sleeves billowing, left hand forming a seal at the chest.",
};
const GATHER: Record<string, string> = {
  mining_raise: "Mining, wind-up: both hands on a pickaxe raised high over the right shoulder, facing right.",
  mining_strike: "Mining, the blow: the pickaxe swung down and forward to the right, at shoulder-to-knee height.",
  logging_raise: "Woodcutting, wind-up: an axe drawn back over the left shoulder, facing right.",
  logging_strike: "Woodcutting, the chop: the axe swung level into something on the right at waist height.",
  foraging_reach: "Herb foraging: crouching on one knee, reaching forward to the right towards a low plant, a basket on the back.",
  foraging_gather: "Herb foraging: kneeling, lifting a glowing herb up to look at it, basket on the back.",
  fishing_cast: "Spirit fishing: standing, a long bamboo rod swept forward to the right, the line arcing out.",
  fishing_reel: "Spirit fishing: leaning back, the rod bent, pulling something in from the right.",
  hunting_set: "Beast trapping: crouched low, setting a snare on the ground to the right, looking around warily.",
  hunting_wait: "Beast trapping: half hidden behind a tuft of grass, watching to the right, a coil of rope in hand.",
  cooking_stir: "Spirit cooking: standing at a clay stove on the right, stirring a wok with long chopsticks, sleeves tied back.",
  cooking_toss: "Spirit cooking: tossing the wok, the pan lifted and tilted up to the right (the food itself is drawn by the game).",
  alchemy_channel: "Alchemy: standing before a cauldron on the right, the right palm held out towards it streaming qi (a soft glow at the palm), left hand behind the back.",
  alchemy_tend: "Alchemy: leaning in to the cauldron on the right, lifting its lid a crack with one hand and peering in, the other hand fanning the fire.",
  forging_raise: "Forging: a smith's hammer raised high over the right shoulder, tongs in the left hand holding something on an anvil to the right.",
  forging_strike: "Forging: the hammer brought down onto the anvil to the right, the body leaning into the blow.",
  scribing_dip: "Talisman scribing: seated at a low desk on the right, dipping a brush into vermilion ink, the left hand holding back the sleeve.",
  scribing_write: "Talisman scribing: seated, the brush laying a stroke on a talisman paper on the desk to the right, absorbed.",
  tempering_stance: "Body tempering: a deep horse stance, fists at the hips, breathing out, sweat and resolve.",
  tempering_strike: "Body tempering: a palm strike or punch thrust forward to the right from the stance, the robe snapping.",
  farming_tend: "Spirit farming: crouched by a herb bed on the right, a watering gourd tilted over the plants, sleeves rolled up, a contented look.",
};

const roster = createFullCompanionRoster();
const heroRows = FIGURE_HERO_POSES.filter((id) => missing("figures/hero", id)).map((id) => [`\`figures/hero/${id}.webp\``, HERO[id] ?? id]);
const compRows = roster
  .filter((c) => missing("figures/companions", c.id))
  .map((c) => {
    const perks = (HUNT_PERKS[c.id] ?? []).map((d) => huntPerkLabel({ ...d, value: d.base }).title).join(", ");
    const ref = path.basename(c.portraitUrl);
    return [`\`figures/companions/${c.id}.webp\``, c.name, `${c.combatRole} · ${c.signatureSkill}${perks ? ` (${perks})` : ""}`, `\`references/companions/${ref}\``];
  });
const gatherRows = FIGURE_GATHER_POSES.filter((id) => missing("figures/gather", id)).map((id) => [`\`figures/gather/${id}.webp\``, GATHER[id] ?? id]);
const count = heroRows.length + compRows.length + gatherRows.length;

const md = `# Gemini brief: cut-out figures for the hunting, gathering and crafting scenes

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as
zips with the folder layout under “What to deliver”. There are **${count} pictures**; they can come over several
batches (suggested order: Part A, then Part B for the first ten companions, then the rest).

> Generated from the game data by \`scripts/figures-brief.ts\`; ids and names are exact. Pictures that already exist are not listed.

## What they are for
The game shows a small scene while you hunt or gather, like a living diorama: the region's ink-wash painting
behind, **the Sovereign** on the left facing right, a **companion** a step behind, and the creature (or the ore
vein, tree, herb patch…) on the right. The game animates the figures itself (lunges, recoils, swings, walking),
switching between your poses at the right moment, with its own effects (slashes, sparks, splashes). So each
picture is **one still pose of one full figure, cut out on a transparent background**.

## Style (all parts)
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the creature cut-outs in \`references/creatures/\`:
  confident ink lines, soft washes, a little gold. Not pixel art, not 3D, not anime cel-shading.
- **Full figure, side view (three-quarter at most), facing right** (towards the creature), whole body in frame.
- **Transparent background** (PNG or WebP with alpha). No ground, no shadow, no frame, no text, no seals.
- The figures are shown small (about 110 px tall on a phone), so: **a clear silhouette**, bold shapes, the pose
  readable at a glance; fine detail matters less than the outline.

## The canvas (the same for every figure)
- **1000 × 1250 px** (4:5), transparent. See \`references/canvas_guide.png\`.
- **Feet on the line 60 px above the bottom edge**; an adult stands about **1000 px tall** (head 190 px from the top).
  Same scale for everyone, so the Sovereign and companions stand together correctly.
- The figure's centre on the canvas's centre line; leave room in front for a weapon swing (the canvas is the
  limit: nothing cut off).
- Smaller objects (the flying sword) sit on the same canvas at their real size next to a person.

## Part A: the Sovereign (the player)
Mo Xuanye in his starting **jade novice robes** (see \`references/hero/\`: same face, hair, robes and colours in
every pose). Young, composed, a quiet menace; a jian (straight sword).

${table(["File", "Pose"], heroRows)}

## Part B: the companions (one figure each)
One full figure per companion, **standing ready to fight beside the Sovereign**, facing right, in their usual
outfit (use their portrait in \`references/companions/\` for the face, hair, clothes and colours). The pose should
say who they are and how they fight (their role and signature skill are listed; Vanguards hold a weapon ready,
Tacticians a fan, instrument, seal or bow, Supports a healing or warding gesture). A little simpler than their
portraits is fine; the silhouette and colours must make them recognisable at a small size.

${table(["File", "Companion", "Role · signature skill (hunting effects)", "Reference"], compRows)}

## Part C: the Sovereign gathering
Same Sovereign, same robes (sleeves can be tied back), each tool in hand. Two poses per craft; the game swaps
them on every action.

${table(["File", "Pose"], gatherRows)}

## What to deliver
\`\`\`
figures-batch-N.zip
  figures/hero/<pose>.webp          (Part A)
  figures/companions/<id>.webp      (Part B)
  figures/gather/<pose>.webp        (Part C)
\`\`\`
File names must be exactly the ids above (lowercase, no spaces). Transparent background, 1000 × 1250.

## Thank you
If a figure would look at home standing in front of \`references/scene_backdrop.webp\` next to a creature from
\`references/creatures/\`, it's right.
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${count} pictures.`);
