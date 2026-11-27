// Writes docs/gemini-content/DREAMS_BRIEF.md: the Gemini brief for the celebration paintings, one per woman, of the
// day her dream comes true (data/dreams). Gemini holds all the game's art, so the brief names her earlier pictures
// instead of packing them. Until a painting exists the celebration shows her fifth bond scene; a painting at
// src/art/gemini/dreams/<id>.webp replaces it. Paintings that already exist are left out.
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
const ids = Object.keys(DREAMS).filter((id) => roster.has(id) && !have.has(id));

const block = (id: string) => {
  const c = roster.get(id)!;
  const d = DREAMS[id];
  const court = getDomainCourtByCompanion(id);
  const set = (COMPANION_ART_SETS[id] ?? []).map(base).filter((f) => !/lingerie/i.test(f));
  const portrait = c.portraitUrl ? base(c.portraitUrl) : "";
  const face = [...new Set([portrait, ...set.slice(0, 2)].filter(Boolean))];
  const ms = [1, 2, 3, 4, 5].map((n) => `milestones/${id}_m${n}.webp`).filter((f) => fs.existsSync(path.join(ROOT, "src/art/gemini", f)));
  return [
    `### \`dreams/${id}.webp\` · ${c.name}${court ? ` · sovereign of ${court.courtName}` : ""}`,
    `- **Her dream:** ${d.title}. ${plain(d.goal)}`,
    `- **The painting:** ${plain(d.celebration.painting)}`,
    `- **The day (for mood):** ${excerpt(d.celebration.scene)}`,
    `- **Her face, hair and colours:** ${face.map((f) => `\`${f}\``).join(", ")}${ms.length ? `; her bond scenes ${ms.map((f) => `\`${f}\``).join(", ")}` : ""}.`,
  ].join("\n");
};

const md = `# Gemini brief: the day her dream comes true (${ids.length} paintings)

Hello Gemini! After a woman's tale is told and the bond is whole, she tells the Sovereign her **dream**: something she
wants to build or become, which the two of them make real over weeks of play. When it comes true, a celebration scene
plays, and **this painting heads it**: the payoff of everything she has been through. You already have all the game's
art: please look up each woman's earlier pictures by the file names given and keep her face, hair, colours and figure
exactly as there. Send your work back as zips with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/dreams-brief.ts\`. Paintings that already exist are not listed.

## Where it appears
A full-screen scene on the phone (Pixel 10 Pro XL): the painting fills the top half, its top runs behind the status bar
and the camera, the bottom fades into the text. **Keep faces and the key action in the middle 60%,** nothing important
in the top 10%. No text, no borders, no watermark.

## Each painting
- **Her moment of triumph and joy**, in the place her dream made real, with the people of her world around her (her
  disciples, her patients, her people, her court). She leads the picture; the crowd and the place tell the story.
- Celebration: lanterns, banners, petals, fireworks, morning light, a festival, whatever fits her dream and her world.
- Her clothes are her own style, at its finest (not a wedding gown). Her personality shows: a proud one stands tall
  and radiant, a shy one is caught laughing, a fierce one raises a blade or a cup.
- **The Sovereign** (the player, Mo Xuanye) may be there, at her side or a step behind, never the centre. Draw him as
  in your hero paintings (\`hero/hero_*.webp\`).

## The canvas
**1080 × 1350 px** (portrait 4:5), WebP or PNG.

## The women

${ids.map(block).join("\n\n")}

## What to deliver
\`\`\`
dreams-batch-N.zip
  dreams/<id>.webp      (the file names above, exactly)
\`\`\`
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${ids.length} celebration paintings.`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qj", out, OUT]);
  console.log(`Packed ${out}`);
}
