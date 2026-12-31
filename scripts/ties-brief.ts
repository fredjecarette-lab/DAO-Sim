// Brief for Gemini: what each story between your people leaves standing in the sect (`ties/<story id>`, 16:9; src/data/ties,
// `mark.art`). Shown in the hall it stands in (components/standing/StandingCard.tsx); until painted, the place its story ended.
//   npx tsx scripts/ties-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { TIES } from "../src/data/ties";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const file = (key: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, `${key}.${e}`)).find((f) => fs.existsSync(f));
const rows = TIES.filter((t) => !file(`ties/${t.id}`));

const md = `# Gemini brief: what stands in the sect (${rows.length} paintings)

Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under “What to deliver”.

> Generated from the game data by \`scripts/ties-brief.ts\`; ids are exact. Pictures that already exist are not listed.

Small stories go from one companion to the next, and each leaves **one thing standing in the sect** that everybody then uses. These
are paintings of those things: still lifes with a life around them.

- **Format:** **landscape 16:9, 1920 × 1080 or larger**, full bleed, no text, no frame, no seal, no watermark.
- **Style:** the game's painted xianxia look (fine ink line, rich painted colour, soft light), the same hand as the references.
- **The thing is the subject**, large and near the middle: it is also shown as a small square. **No people**, no hands.
- Home-made, mended and used: never grand, never perfect. Traces of whoever was just there are welcome (a cup, a shawl, crumbs).
- Leave the **lower left third** a little calmer and darker: the game writes its name there.
- **References** (\`references/<story id>/\`): \`place\` (the light and the hand to match), \`from\` (the thing it grew out of, where there is one).

${rows.map((t) => `### \`ties/${t.id}.webp\` · ${t.mark.name}\n\n${t.mark.art}\n`).join("\n")}
## What to deliver
\`\`\`
ties/<story id>.webp
\`\`\`
`;
fs.writeFileSync(path.join(ROOT, "docs/gemini-content/TIES_BRIEF.md"), md);
console.log(`TIES_BRIEF.md: ${rows.length} pictures missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "ties-"));
  fs.writeFileSync(path.join(tmp, "TIES_BRIEF.md"), md);
  for (const t of rows) {
    const dir = path.join(tmp, "references", t.id);
    fs.mkdirSync(dir, { recursive: true });
    const refs: [string, string | undefined][] = [["place", file(t.steps.at(-1)!.place.art)], ["from", t.from?.made ? file(`undertakings/${t.from.made}`) : undefined]];
    for (const [n, f] of refs) if (f) fs.copyFileSync(f, path.join(dir, n + path.extname(f)));
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
