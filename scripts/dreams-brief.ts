// Writes docs/gemini-content/DREAMS_BRIEF.md: the Gemini brief for each woman's dream (data/dreams): the evening
// she tells it, its five chapters and the day it comes true, seven paintings each. Gemini holds all the game's art, so the brief names her earlier pictures
// instead of packing them. Until a painting exists the scene shows one of her bond scenes; a painting at
// src/art/gemini/dreams/<id>[_told|_ch1…5].webp replaces it. Paintings that already exist are left out.
//
//   npx tsx scripts/dreams-brief.ts                 (writes the brief)
//   npx tsx scripts/dreams-brief.ts --zip <out.zip> (also packs it on its own, ready to send)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { DREAMS } from "../src/data/dreams";
import { getDomainCourtByCompanion } from "../src/data/domains";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/DREAMS_BRIEF.md");
const have = existingArt().get("dreams") ?? new Set<string>();
const roster = new Map(createFullCompanionRoster().map((c) => [c.id, c]));
const plain = (s: string) =>
  s.replace(/\{fullName\}/g, "Mo Xuanye").replace(/\{name\}/g, "Xuanye").replace(/\{surname\}/g, "Mo").replace(/\*/g, "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const excerpt = (s: string, max = 420) => {
  const t = plain(s);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("” "), cut.lastIndexOf("? "), cut.lastIndexOf("! "));
  return (end > 100 ? cut.slice(0, end + 1) : cut.trimEnd() + "…").trim();
};
const base = (u: string) => path.basename(u);
const slots = (id: string) => [`${id}_told`, ...[1, 2, 3, 4, 5].map((n) => `${id}_ch${n}`), id];
const ids = Object.keys(DREAMS).filter((id) => roster.has(id) && slots(id).some((x) => !have.has(x)));
const total = ids.reduce((n, id) => n + slots(id).filter((x) => !have.has(x)).length, 0);

const block = (id: string) => {
  const c = roster.get(id)!;
  const d = DREAMS[id];
  const court = getDomainCourtByCompanion(id);
  const set = (COMPANION_ART_SETS[id] ?? []).map(base).filter((f) => !/lingerie/i.test(f));
  const portrait = c.portraitUrl ? base(c.portraitUrl) : "";
  const face = [...new Set([portrait, ...set.slice(0, 2)].filter(Boolean))];
  const ms = [1, 2, 3, 4, 5].map((n) => `milestones/${id}_m${n}.webp`).filter((f) => fs.existsSync(path.join(ROOT, "src/art/gemini", f)));
  const lines = [
    `### ${c.name}${court ? ` · sovereign of ${court.courtName}` : ""}: “${d.title}”`,
    `- **Her dream:** ${plain(d.goal)}`,
    `- **Her face, hair and colours:** ${face.map((f) => `\`${f}\``).join(", ")}${ms.length ? `; her bond scenes ${ms.map((f) => `\`${f}\``).join(", ")}` : ""}.`,
  ];
  const row = (file: string, label: string, text: string) => {
    if (!have.has(file)) lines.push(`- \`dreams/${file}.webp\` · **${label}:** ${text}`);
  };
  row(`${id}_told`, "She tells you", excerpt(d.opening, 360));
  d.steps.forEach((st, i) => row(`${id}_ch${i + 1}`, `Chapter ${i + 1}, ${plain(st.title)}`, excerpt(st.scene, 360)));
  row(id, `The day it comes true, ${plain(d.celebration.title)}`, `**${plain(d.celebration.painting)}** ${excerpt(d.celebration.scene, 360)}`);
  return lines.join("\n");
};

const md = `# Gemini brief: her dream (${total} paintings, ${ids.length} women)

Hello Gemini! After a woman's tale is told and the bond is whole, she tells the Sovereign her **dream**: something she
wants to build or become, which the two of them make real over weeks of play, in five chapters. Each moment is a
full-screen scene and needs a painting: **the evening she tells him, the five chapters, and the day it comes true**
(the big one: the payoff of everything she has been through). You already have all the game's art: please look up each
woman's earlier pictures by the file names given and keep her face, hair, colours and figure exactly as there. Send your
work back as zips with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/dreams-brief.ts\`. Paintings that already exist are not listed.

## Where they appear
Full-screen scenes on the phone (Pixel 10 Pro XL): the painting fills the top half, its top runs behind the status bar
and the camera, the bottom fades into the text. **Keep faces and the key action in the middle 60%,** nothing important
in the top 10%. No text, no borders, no watermark.

## The seven paintings per woman
1. **She tells you** (\`<id>_told\`): an intimate, quiet moment, just the two of them; hope in her face, the dream
   not yet real. The place is in her text.
2. **Chapters 1 to 5** (\`<id>_ch1\` … \`<id>_ch5\`): the dream growing, chapter by chapter. Each is a moment from
   that chapter's text: working side by side, a setback shared, the first sign it will work, the people of her world
   joining in. Show the place changing across the five (an empty hall in chapter 1, a busy one by chapter 4).
3. **The day it comes true** (\`<id>\`): her moment of triumph and joy, in the place her dream made real, with the
   people of her world around her (her disciples, patients, people, court). Lanterns, banners, petals, fireworks or
   morning light, whatever fits. Her own style at its finest (not a wedding gown).

Her personality shows in every painting: a proud one stands tall, a shy one is caught laughing, a fierce one raises a
blade or a cup. **The Sovereign** (the player, Mo Xuanye) may be there, at her side or a step behind, never the centre;
draw him as in your hero paintings (\`hero/hero_*.webp\`). Everyday clothes in her own style, as in her outfit portraits.

## The canvas
**1080 × 1350 px** (portrait 4:5), WebP or PNG.

## The women
The quoted lines are the scenes' own text, for mood and setting (“Xuanye” is the Sovereign).

${ids.map(block).join("\n\n")}

## What to deliver
\`\`\`
dreams-batch-N.zip
  dreams/<id>_told.webp
  dreams/<id>_ch1.webp … dreams/<id>_ch5.webp
  dreams/<id>.webp
\`\`\`
Use the file names above exactly. Batches of any size are welcome.
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${total} paintings for ${ids.length} women.`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qj", out, OUT]);
  console.log(`Packed ${out}`);
}
