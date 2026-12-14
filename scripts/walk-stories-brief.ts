// Writes docs/gemini-content/WALK_STORIES_BRIEF.md: the Gemini brief for a painting of each companion's own walk
// stories (data/walkTidbits, eight each), shown above the story on the Spirit Walk and kept in their book.
// Until one exists, the story shows the outfit it is told in (once seen) or no picture. Only what is missing is listed.
//
//   npx tsx scripts/walk-stories-brief.ts                 (writes the brief)
//   npx tsx scripts/walk-stories-brief.ts --zip <out.zip> (also packs it with references: portraits, figures, outfits)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { WALK_TIDBITS } from "../src/data/walkTidbits";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { existingArt } from "./art-catalogue";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "docs/gemini-content/WALK_STORIES_BRIEF.md");
const have = existingArt().get("walkstories") ?? new Set<string>();
const looks = existingArt().get("looks") ?? new Set<string>();
const roster = createFullCompanionRoster();
const plain = (s: string) => s.replace(/\{fullName\}|\{name\}|\{surname\}/g, "the Sovereign").replace(/\|/g, "/");
const WHEN: Record<number, string> = { 0: "from the start", 15: "Affection 15", 35: "Affection 35", 45: "Affection 45", 60: "Affection 60", 75: "Affection 75", 90: "Affection 90" };

const groups = roster
  .map((c) => ({ c, stories: (WALK_TIDBITS[c.id] ?? []).filter((t) => !have.has(t.id)) }))
  .filter((g) => g.stories.length);
const total = groups.reduce((n, g) => n + g.stories.length, 0);

const md = `# Gemini brief: the companions' walk stories (${total} paintings)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/walk-stories-brief.ts\`. Paintings that already exist are not listed.

## What they are for
On the Spirit Walk the Sovereign walks a mountain ridge (and the roads beyond it) with one companion at their side.
Every companion has eight stories of their own, told on the road as they grow closer: a memory, a confession, a small
thing that happens on the way. Each needs one painting, shown above the story's text and kept in the companion's
book.

## Make each one a scene, not a pose
Each painting is **a story CG of that moment**: the companion **doing** what the text says (kneeling at the stream,
tuning the pipa, holding up the dented shield, laughing at the goose), with their own expression and body language,
in the place the text describes (a ridge, a ford, a rest stone, a ledge at dusk, the snow, the rain…). Real
composition, depth, light and weather. **Not** a standing figure on a landscape, not a portrait, not a character
sheet. If the story is a memory, paint the companion **now, on the road, remembering** (an object from the memory
in hand or in the scene), not the past itself, unless the text clearly describes a vision.

Every painting should feel different: its own angle, distance, time of day and palette. Eight per companion, so vary
them: close and far, dawn and night, rain and sun.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the references. Confident ink, soft washes,
  a touch of gold.
- The **companion must look exactly like their references** (face, hair, colours). Outfit: their usual clothes from
  \`references/<companion>/figure.webp\`, unless the story names an outfit (then \`references/<companion>/look_<outfit>.webp\`
  when it exists, else that kind of clothes in their colours).
- The Sovereign (the player, \`references/hero.webp\`) may appear when the text has them act (a hand held out, a
  shoulder to lean on), seen from behind or at the edge of the frame; the companion leads.
- Tasteful and warm. **No text of any kind:** no captions, subtitles, speech bubbles, quoted lines or inset boxes (the
  game shows the story's words). No frame, no white border, no seals or signatures.

## The canvas
**1600 × 900 px** (16:9), landscape. Keep faces and the key object in the middle 80% (narrow phones crop the sides).

## The stories
${groups
  .map(({ c, stories }) =>
    [
      `### ${c.name} (\`${c.id}\`, ${c.gender === "male" ? "he" : "she"})`,
      "",
      ...stories.map((t) =>
        [
          `#### \`walkstories/${t.id}.webp\` · ${t.title}`,
          `- **Told:** ${WHEN[t.minAffection] ?? `Affection ${t.minAffection}`}${t.look ? ` · **Outfit:** ${t.look}${looks.has(`${c.id}_${t.look}`) ? ` (references/${c.id}/look_${t.look}.webp)` : ""}` : ""}`,
          `- **The story:** ${plain(t.text)}`,
        ].join("\n"),
      ),
    ].join("\n"),
  )
  .join("\n\n")}

## What to deliver
\`\`\`
walk-stories-batch-N.zip
  walkstories/<story id>.webp      (the file names above, exactly)
\`\`\`
Any number per batch; one companion at a time is perfect.

## Thank you
If a painting lets the player see the story before reading a word of it, it's right.
`;
fs.writeFileSync(OUT, md);
console.log(`Wrote ${path.relative(ROOT, OUT)}: ${total} pictures (${groups.length} companions).`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const out = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(out), "walk-stories-brief-"));
  fs.copyFileSync(OUT, path.join(tmp, "WALK_STORIES_BRIEF.md"));
  const cp = (from: string, to: string) => {
    if (!fs.existsSync(from)) return;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
  };
  const fromUrl = (u: string) => path.join(ROOT, u.replace(/^\//, ""));
  for (const { c, stories } of groups) {
    const ref = path.join(tmp, "references", c.id);
    cp(path.join(ROOT, "src/art/gemini/figures/companions", `${c.id}.webp`), path.join(ref, "figure.webp"));
    const portrait = COMPANION_ART_SETS[c.id]?.[0] ?? c.portraitUrl;
    if (portrait) cp(fromUrl(portrait), path.join(ref, "portrait.webp"));
    for (const look of new Set(stories.map((t) => t.look).filter(Boolean))) cp(path.join(ROOT, "src/art/gemini/looks", `${c.id}_${look}.webp`), path.join(ref, `look_${look}.webp`));
  }
  cp(path.join(ROOT, "src/art/gemini/hero/hero_jade_tea.webp"), path.join(tmp, "references/hero.webp"));
  if (fs.existsSync(out)) fs.rmSync(out);
  execFileSync("zip", ["-qr", out, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`Packed ${out}`);
}
