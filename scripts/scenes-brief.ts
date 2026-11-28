// Writes docs/gemini-content/SCENES_BRIEF.md: one Gemini brief for (A) the CGs of the tale's key moments
// (art/gemini/story/<beat id>: every scene with a stance choice and each chapter's finale) and (B) the cut-out
// poses of the crafting scenes and the Herb Terrace (figures/gather/<id>). Gemini holds all the game's art, so the
// brief names earlier pictures instead of packing them. Pictures that already exist are left out.
//
//   npx tsx scripts/scenes-brief.ts                 (writes the brief)
//   npx tsx scripts/scenes-brief.ts --zip <out.zip> (also packs it on its own, ready to send)
//   npx tsx scripts/scenes-brief.ts --only D --zip <out.zip> (only Part D: a follow-up when Gemini has the rest)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import "../src/data/gameData";
import { MAIN_STORY_CHAPTERS } from "../src/data/mainStory";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { sceneCompanions } from "../src/components/story/storyShared";
import { COMPANION_TALKS, getCompanionPack, loadCompanionTalks } from "../src/data/companions";
import { buildCatalogue, existingArt } from "./art-catalogue";

await loadCompanionTalks();

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/SCENES_BRIEF.md");
const have = existingArt();
const cat = buildCatalogue();
const missing = (c: string, id: string) => !have.get(c)?.has(id);
const roster = createFullCompanionRoster();
const plain = (s: string) =>
  s.replace(/\{fullName\}/g, "Mo Xuanye").replace(/\{name\}/g, "Xuanye").replace(/\{surname\}/g, "Mo").replace(/\*/g, "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const excerpt = (s: string, max = 520) => {
  const t = plain(s);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("” "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  return (end > 120 ? cut.slice(0, end + 1) : cut.trimEnd() + "…").trim();
};

// Part A: the tale's key moments.
const storyIds = new Set(cat.story);
const storyRows: string[] = [];
for (const ch of MAIN_STORY_CHAPTERS) {
  const beats = ch.beats.filter((b) => storyIds.has(b.id) && missing("story", b.id));
  if (!beats.length) continue;
  storyRows.push(`### ${ch.title} (${ch.realmTheme})\nThe chapter's existing painting: \`chapters/${ch.id}.webp\` (same places and mood).`);
  for (const b of beats) {
    const last = ch.beats[ch.beats.length - 1].id === b.id;
    const who = sceneCompanions(b, roster).map((c) => `${c.name} (\`${path.basename(c.portraitUrl)}\`)`);
    storyRows.push(
      [
        `- \`story/${b.id}.webp\` · **${plain(b.title)}**${last ? " (the chapter's finale)" : ""}`,
        `  - **The moment:** ${excerpt(b.narrator)}`,
        b.choices?.length ? `  - **The choice it leads to (paint the moment before it):** ${b.choices.map((c) => `“${plain(c.label)}”`).join(" / ")}` : "",
        who.length ? `  - **Who is there:** ${who.join(", ")}` : "",
      ]
        .filter(Boolean)
        .join("\n"),
    );
  }
}
const storyCount = cat.story.filter((id) => missing("story", id)).length;

// Part C: her (his) tale, four chapters each.
const taleRows: string[] = [];
for (const c of roster) {
  const steps = getCompanionPack(c.id)?.bondQuest?.steps ?? [];
  const todo = steps.map((st, i) => ({ st, id: `${c.id}_${i + 1}` })).filter((x) => missing("tale", x.id));
  if (!todo.length) continue;
  const ms = [1, 2, 3, 4, 5].map((n) => `milestones/${c.id}_m${n}.webp`).filter((f) => fs.existsSync(path.join(ROOT, "src/art/gemini", f)));
  const quest = getCompanionPack(c.id)?.bondQuest;
  taleRows.push(
    [
      `### ${c.name}${quest ? `: “${plain(quest.title)}”` : ""}`,
      `Face, hair and colours: \`${path.basename(c.portraitUrl)}\`${ms.length ? `; bond scenes ${ms.map((f) => `\`${f}\``).join(", ")}` : ""}.`,
      ...todo.map(
        ({ st, id }) =>
          `- \`tale/${id}.webp\` · **${plain(st.title)}**\n  - **What happens:** ${excerpt(st.storyPrompt, 320)}\n  - **How it ends (paint this moment):** ${excerpt(st.completionReply, 320)}`,
      ),
    ].join("\n"),
  );
}
const taleCount = cat.tale.filter((id) => missing("tale", id)).length;

// Part D: the turning-point talks (dialogue screen).
const talkIds = new Set(cat.talks);
const talkRows: string[] = [];
for (const c of roster) {
  const talks = (COMPANION_TALKS[c.id] ?? []).filter((t) => talkIds.has(t.id) && missing("talks", t.id));
  if (!talks.length) continue;
  talkRows.push(
    [
      `### ${c.name}`,
      `Face, hair and colours: \`${path.basename(c.portraitUrl)}\`.`,
      ...talks.map((t) => {
        const which = t.id.endsWith("_t01") ? "her first real talk" : t.id.endsWith("_t10") ? "the last talk of her story" : "the middle of her story";
        return `- \`talks/${t.id}.webp\` · **${plain(t.title)}** (${c.gender === "male" ? which.replace("her ", "his ") : which})\n  - **The scene:** ${excerpt(t.stages[0]?.narrative ?? "", 360)}`;
      }),
    ].join("\n"),
  );
}
const talkCount = cat.talks.filter((id) => missing("talks", id)).length;

// Part B: the crafting poses.
const POSES: Record<string, string> = {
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
const poseRows = Object.entries(POSES)
  .filter(([id]) => missing("figures/gather", id))
  .map(([id, d]) => `| \`figures/gather/${id}.webp\` | ${d} |`);

const md = `# Gemini brief: the tale's key moments, the companions' stories, and the crafting poses (${storyCount + taleCount + talkCount + poseRows.length} pictures)

Hello Gemini! Four parts this time. You already have all the game's art: wherever this brief names an earlier
picture, please look it up and match it (faces, clothes, colours, style). Send your work back as zips with the
folder layout under “What to deliver”; batches of any size are welcome.

> Generated from the game data by \`scripts/scenes-brief.ts\`. Pictures that already exist are not listed.

## Part A: CGs for the key moments of the tale (${storyCount})
Until now each chapter of the main story had one painting. Now the moments that matter most get their own CG:
**every scene that ends in a stance choice, and each chapter's finale.** The CG heads the story scroll while the
player reads that scene (full screen on a Pixel 10 Pro XL, the painting across the top, its top behind the status
bar and camera) and fills the screen again when the choice plays out.

- **1920 × 1080 px** (16:9), like your chapter paintings in \`chapters/\` (same hand-painted guofeng style).
- Keep faces and the key action in the **middle band**: the top 10% sits behind the status bar.
- **The moment itself, at its height:** the dilemma before the choice, the blow, the reveal; dramatic light, a clear
  focus. The Sovereign (Mo Xuanye, as in your hero paintings \`hero/hero_*.webp\`) is usually in it, often from
  behind or in profile so the scene leads. Companions present are listed with their portrait file.
- No text, no borders, no watermark.

${storyRows.join("\n\n")}

## Part B: cut-out poses for the crafting scenes (${poseRows.length})
The crafting scenes (the kitchen, the alchemy cauldron, the forge, the talisman desk, body tempering) and the Herb
Terrace now show the Sovereign as a painted cut-out at work, swapping between two poses on every beat, exactly like
the gathering scenes. Please paint them **exactly like your gathering poses** (\`figures/gather/mining_raise.webp\`,
\`figures/gather/logging_strike.webp\` and the others): the same Sovereign in his jade novice robes, the same canvas
and scale (**1000 × 1250 px**, transparent background, feet on the line 60 px above the bottom, facing right, full
figure, a clear silhouette). The station itself (stove, cauldron, anvil, desk, herb bed) is drawn by the game: paint
only the figure and what is in his hands.

| File | Pose |
|---|---|
${poseRows.join("\n")}

## Part C: each companion's tale (${taleCount})
Every companion has a personal tale of four chapters. When a chapter is done it plays as a full-screen scene, and
until now it showed two framed portraits on a stock background. Each chapter now gets **its own CG of that moment**.

- **1920 × 1080 px** (16:9), exactly like their bond scenes in \`milestones/\` (same style; keep the faces as there).
- Faces and the key action in the **middle band** (the top 10% sits behind the status bar).
- The companion leads; the Sovereign (as in \`hero/hero_*.webp\`) is often with them, from the side or behind.
  **Not intimate or revealing** (the tale is their story, not a night scene); the mood follows the text.

${taleRows.join("\n\n")}

## Part D: each companion's turning-point talks (${talkCount})
Talks with a companion play in the dialogue screen over a painting that fills the phone: the text sits in a card at
the bottom, so the **top two thirds of the painting are what shows**. Three talks per companion (their first real
talk, the middle one and the last) now get their own painting instead of the usual portrait.

- **1080 × 1350 px** (portrait 4:5), the same style as the portraits; the companion large, in the scene the text
  describes (the Sovereign may be at the edge or implied, as if you sit across from them).
- Faces in the **upper-middle** of the picture, below the top 10% (the phone's bar) and above the bottom third
  (the dialogue card covers it).
- Not intimate or revealing: these are conversations; the mood follows the text.

${talkRows.join("\n\n")}

## What to deliver
\`\`\`
scenes-batch-N.zip
  story/<beat id>.webp          (Part A)
  tale/<id>_<1-4>.webp          (Part C)
  talks/<talk id>.webp          (Part D, portrait 4:5)
  figures/gather/<id>.webp      (Part B, transparent)
\`\`\`
Use the file names above exactly.
`;
// --only D (or A,C…): just those parts, for when Gemini already has the earlier ones (a follow-up brief).
const oi = process.argv.indexOf("--only");
const only = oi > 0 ? (process.argv[oi + 1] ?? "").toUpperCase().split(/[,\s]+/).filter(Boolean) : [];
const PART_COUNT: Record<string, number> = { A: storyCount, B: poseRows.length, C: taleCount, D: talkCount };
let text = md;
let outFile = OUT;
if (only.length) {
  const blocks = md.split(/\n(?=## )/);
  const keep = blocks.slice(1).filter((b) => {
    const part = /^## Part ([A-Z])/.exec(b)?.[1];
    return part ? only.includes(part) : true;
  });
  const deliver = (b: string) =>
    b.startsWith("## What to deliver") ? b.split("\n").filter((l) => !/\(Part [A-Z]/.test(l) || only.some((x) => l.includes(`(Part ${x}`))).join("\n") : b;
  const count = only.reduce((n, x) => n + (PART_COUNT[x] ?? 0), 0);
  const intro = blocks[0]
    .replace(/^# .*$/m, `# Gemini brief, follow-up: ${count} more pictures`)
    .replace("Four parts this time.", `A follow-up to the earlier scenes brief: only what is new (Part ${only.join(", ")}); the rest you already have.`);
  text = [intro, ...keep.map(deliver)].join("\n");
  outFile = OUT.replace(/\.md$/, `_${only.join("")}.md`);
}
fs.writeFileSync(outFile, text);
console.log(`Wrote ${path.relative(ROOT, outFile)}: ${only.length ? only.map((x) => `Part ${x} (${PART_COUNT[x]})`).join(", ") : `${storyCount} story CGs, ${taleCount} tale CGs, ${talkCount} talk CGs, ${poseRows.length} poses`}.`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qj", out, outFile]);
  console.log(`Packed ${out}`);
}
