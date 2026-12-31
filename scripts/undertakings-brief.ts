// Brief for Gemini: the finished undertakings (`undertakings/<companion id>`, 16:9), what each companion and the Sovereign
// made together over days (src/data/undertakings), painted as the last scene leaves it. It heads the finished story
// (components/undertakings) and joins the companion's album; until it exists the scene's place stands in.
//   npx tsx scripts/undertakings-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { COMPANION_ART_SETS } from "../src/data/companionIllustrations";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { UNDERTAKINGS } from "../src/data/undertakings";
import { GROWN_RULE } from "./grown-rule";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const file = (key: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, `${key}.${e}`)).find((f) => fs.existsSync(f));
const roster = new Map(createFullCompanionRoster().map((c) => [c.id, c]));
const name = (id: string) => roster.get(id)?.name ?? id;
const rows = UNDERTAKINGS.filter((u) => !file(`undertakings/${u.id}`));
const place = (u: (typeof UNDERTAKINGS)[number]) => u.evening?.place ?? u.place;

const md = `# Gemini brief: what you made together (${rows.length} paintings)

Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/undertakings-brief.ts\`; ids are exact. Pictures that already exist are not listed.

Each companion in the game has one long story about **something they want made and cannot make alone**. The player gathers for
it, works beside them and makes it with them over several days. When it is finished the player keeps **one painting of it**: the
reward of the whole story. It should feel like a memory of a place where something good happened.

- **Format:** **landscape 16:9, 1920 × 1080 or larger**, full bleed, no text, no frame, no seal, no watermark.
- **Style:** the game's painted xianxia look (fine ink line, rich painted colour, soft light), the same hand as the references.
- **The thing made is the subject**, close enough to see how it was made and what is crooked about it. It is home-made, used and
  loved: never grand, never perfect.
- The companion is there as described: at ease, off duty, not posing for the viewer. The Sovereign (long black hair, plain robe)
  only where the text puts him, from behind or in part.
- Leave the **lower left third** a little calmer and darker: the game writes the title there.
- **References** (\`references/<id>/\`): \`figure\` and \`portrait\` (match face, hair and build exactly), \`place\` (where it is).
- ${GROWN_RULE}

| File | Who | What it is |
|---|---|---|
${rows.map((u) => `| \`undertakings/${u.id}.webp\` | ${name(u.id)} | ${u.thing.name} |`).join("\n")}

## Each one

${rows.map((u) => `### \`undertakings/${u.id}.webp\` · ${u.thing.name} (${name(u.id)})\n\n${u.thing.art}\n`).join("\n")}
## What to deliver
\`\`\`
undertakings/<companion id>.webp
\`\`\`
`;
fs.writeFileSync(path.join(ROOT, "docs/gemini-content/UNDERTAKINGS_BRIEF.md"), md);
console.log(`UNDERTAKINGS_BRIEF.md: ${rows.length} pictures missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "undertakings-"));
  fs.writeFileSync(path.join(tmp, "UNDERTAKINGS_BRIEF.md"), md);
  for (const u of rows) {
    const dir = path.join(tmp, "references", u.id);
    fs.mkdirSync(dir, { recursive: true });
    const portrait = path.join(ROOT, "src/assets/images", path.basename(COMPANION_ART_SETS[u.id]?.[0] ?? roster.get(u.id)?.portraitUrl ?? ""));
    const refs: [string, string | undefined][] = [["figure", file(`figures/companions/${u.id}`)], ["portrait", fs.existsSync(portrait) && fs.statSync(portrait).isFile() ? portrait : undefined], ["place", file(place(u).art)]];
    for (const [n, f] of refs) if (f) fs.copyFileSync(f, path.join(dir, n + path.extname(f)));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
