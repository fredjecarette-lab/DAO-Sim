// Brief for Gemini: the seasons (game/seasons.ts). Names only (Gemini holds every companion's references), listing
// only what is still missing:
//   seasons/<season>                 16:9  the Abode in each season (the Abode's painting all that week)
//   lantern/<companion id>           16:9  the Lantern Festival she or he takes you to
//   keepsakes/lantern_<companion id> 1:1   the keepsake given that night, cut out
//   looks/<id>_<winter2|spring|spring2|summer2|autumn|autumn2>  3:4  two outfits a season (Winter Furs and Summer Gauze exist)
//   boudoir/<id>_<season>_<1|2>      3:4   two boudoir sets a season (women), painted as her realm-night paintings
// Writes docs/gemini-content/SEASONS_BRIEF.md.
//   npx tsx scripts/seasons-brief.ts [--zip <out.zip>]   (the zip adds style references: realm-night paintings, the Abode)
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { SEASON_WRITING } from "../src/data/seasons";
import type { Season, SeasonOutfitSlot } from "../src/data/seasons/types";
import { GROWN_RULE } from "./grown-rule";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\n/g, " ").trim();
const ROSTER = createFullCompanionRoster();
const SEASONS: Season[] = ["winter", "spring", "summer", "autumn"];
const SLOTS: SeasonOutfitSlot[] = ["winter2", "spring", "spring2", "summer2", "autumn", "autumn2"];
const SLOT_SEASON: Record<SeasonOutfitSlot, Season> = { winter2: "winter", spring: "spring", spring2: "spring", summer2: "summer", autumn: "autumn", autumn2: "autumn" };
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

const ABODE: Record<Season, string> = {
  winter: "deep snow on the cliffs and the cave mouth, frozen waterfall, red plum blossom against white, pale gold light, smoke from the cave",
  spring: "the peaks green again, blossom drifting from wild peach and pear trees, soft rain clearing, a rainbow over the mist",
  summer: "lush green, cicada heat, a lotus pool below the cave in full bloom, dragonflies, thunderclouds far off, long golden evening",
  autumn: "maple and ginkgo in red and gold on every slope, a harvest moon rising, geese crossing, leaves on the cave steps",
};

function build() {
  const people = ROSTER.map((c) => ({ c, w: SEASON_WRITING[c.id] })).filter((x) => x.w);
  const seasons = SEASONS.filter((s) => !has("seasons", s));
  const lanterns = people.filter(({ c }) => !has("lantern", c.id));
  const keepsakes = people.filter(({ c }) => !has("keepsakes", `lantern_${c.id}`));
  const looks = people.flatMap(({ c, w }) => SLOTS.filter((s) => !has("looks", `${c.id}_${s}`)).map((s) => ({ c, slot: s, text: w.outfits[s] })));
  const boudoir = people
    .filter(({ c }) => c.gender === "female")
    .flatMap(({ c, w }) => SEASONS.flatMap((s) => [1, 2].filter((n) => !has("boudoir", `${c.id}_${s}_${n}`)).map((n) => ({ c, season: s, n, text: w.boudoir?.[s]?.[n - 1] ?? "" }))));
  const total = seasons.length + lanterns.length + keepsakes.length + looks.length + boudoir.length;

  const L: string[] = [];
  L.push(`# Gemini brief: the seasons (${total} pictures)`, "");
  L.push(
    "Hello Gemini! A standalone brief. You already hold every companion's reference art: match each one's face, hair,",
    "build and colours exactly. Send the pictures back as zips with the folder layout below (several zips are fine).",
    "",
    "> Generated from the game data by `scripts/seasons-brief.ts`; file names are exact. Pictures that already exist are",
    "> not listed.",
    "",
    "The game now has **seasons**: winter, spring, summer and autumn, one real week each. Every companion wears two",
    "outfits a season, takes the Sovereign to the weekly **Lantern Festival** in turn (and gives him a keepsake), and",
    "each woman has **two boudoir sets a season** for her night seeing the season in with him.",
    "",
    "**Style for everything:** the game's painted xianxia look, the same hand as the companions' existing art. No text,",
    "no frames, no watermarks.",
    "",
  );

  if (seasons.length) {
    L.push(`## 1. The Abode in each season (${seasons.length}), \`seasons/<season>.webp\``, "");
    L.push(
      "**Landscape 16:9, 1920 × 1080 or larger.** The Immortal Cave Abode: a cultivator's cave dwelling high on a cliff,",
      "overlooking misty peaks (the zip's `references/abode` shows it). The same place in each season; no people.",
      "",
      "| File | Season |",
      "|---|---|",
      ...seasons.map((s) => `| \`seasons/${s}.webp\` | ${cap(s)}: ${ABODE[s]} |`),
      "",
    );
  }

  if (lanterns.length) {
    L.push(`## 2. The Lantern Festival (${lanterns.length}), \`lantern/<id>.webp\``, "");
    L.push(
      "**Landscape 16:9, 1920 × 1080 or larger.** A night of lanterns: each companion takes the Sovereign (a tall man in",
      "black and gold, seen from behind or in profile, never the focus) to a festival of their own. Warm lantern light,",
      "night sky, hundreds of lanterns. The companion is the subject, in festival dress, clearly recognisable. Women:",
      "romantic and warm; men: brotherly (drinking, laughing, a lantern raised).",
      "",
      "| File | Who | The painting |",
      "|---|---|---|",
      ...lanterns.map(({ c, w }) => `| \`lantern/${c.id}.webp\` | **${c.name}** | ${cell(w.festival.painting)} |`),
      "",
    );
  }

  if (keepsakes.length) {
    L.push(`## 3. Festival keepsakes (${keepsakes.length}), \`keepsakes/lantern_<id>.webp\``, "");
    L.push(
      "**Square 1:1, 1024 × 1024, cut out on a transparent background** (an icon, shown small): the object alone, no hands,",
      "no people, softly lit, like the game's other item icons.",
      "",
      "| File | Keepsake | What it is |",
      "|---|---|---|",
      ...keepsakes.map(({ c, w }) => `| \`keepsakes/lantern_${c.id}.webp\` | ${cell(w.festival.keepsake.name)} | ${cell(w.festival.keepsake.icon)} |`),
      "",
    );
  }

  if (looks.length) {
    L.push(`## 4. Season outfits (${looks.length}), \`looks/<id>_<slot>.webp\``, "");
    L.push(
      "**Portrait 3:4, 1200 × 1600 or larger**, like the companions' existing outfit portraits (`looks/<id>_winter`,",
      "`looks/<id>_summer` exist: Winter Furs and Summer Gauze; the new ones must look clearly different from those).",
      "Full or three-quarter figure. **Let the season tell the picture:** the place, the weather, the light and what they",
      "are doing (snowfall and a fur collar, blossom and rain, heat and water, leaves and a harvest moon), and the clothes",
      "cut for the season. Two sets a season, distinct from each other.",
      "",
      ...people.flatMap(({ c }) => {
        const mine = looks.filter((l) => l.c.id === c.id);
        if (!mine.length) return [];
        return [`### ${c.name} (\`${c.id}\`)`, "", ...mine.map((l) => `- \`looks/${c.id}_${l.slot}.webp\` (${cap(SLOT_SEASON[l.slot])}): ${cell(l.text)}`), ""];
      }),
    );
  }

  if (boudoir.length) {
    L.push(`## 5. Season boudoir sets (${boudoir.length}), \`boudoir/<id>_<season>_<1|2>.webp\``, "");
    L.push(
      "**Portrait 3:4, 1200 × 1600 or larger.** Intimate portraits of each woman, two sets a season, shown after her",
      "first night with the Sovereign and during her night seeing the season in.",
      "",
      "- **Style: paint these exactly like the boudoir paintings you made for the realm maidens' nights** (`realmnights/`,",
      "  e.g. `yunxi_robe_front`, `chilian_silk_back`; the zip's `references/style/` has some): the same soft, painterly",
      "  finish, candle and lantern light, rich colour, intimate framing, her face and expression the heart of it.",
      "- **Lace lingerie, always showing.** Every set is a lace lingerie set, clearly visible: that is the heart of each",
      "  picture. A previous batch covered the women up: please don't.",
      "- **The season frames it, never hides it.** One seasonal layer worn open, slipping off or sheer: an open fur coat in",
      "  winter, a sheer blossom gauze robe in spring, the lightest silk by the water in summer, an open brocade robe or a",
      "  shawl at the elbows in autumn. The place, weather and light show the season (snow at the window, blossom and rain,",
      "  moonlit water and fireflies, falling leaves and a harvest moon).",
      "- Paint each set as written below: revealing and sensual, tasteful, never explicit. All eight sets of a woman must",
      "  differ (colour, lace, cut, setting), in her own colours.",
      "- Set 1 and set 2 of a season belong to the same night: the same mood, a change of clothing or place between them.",
      "- She alone in the frame (the Sovereign at most as a hand or shoulder at the edge).",
      `- ${GROWN_RULE}`,
      "",
      ...people
        .filter(({ c }) => c.gender === "female")
        .flatMap(({ c }) => {
          const mine = boudoir.filter((b) => b.c.id === c.id);
          if (!mine.length) return [];
          return [`### ${c.name} (\`${c.id}\`)`, "", ...mine.map((b) => `- \`boudoir/${c.id}_${b.season}_${b.n}.webp\` (${cap(b.season)} ${b.n === 1 ? "I" : "II"}): ${cell(b.text)}`), ""];
        }),
    );
  }

  L.push("## What to deliver", "```", "seasons/<season>.webp", "lantern/<companion id>.webp", "keepsakes/lantern_<companion id>.webp", "looks/<companion id>_<slot>.webp", "boudoir/<companion id>_<season>_<1|2>.webp", "```", "");
  return { md: L.join("\n"), total };
}

const { md, total } = build();
const out = path.join(ROOT, "docs/gemini-content/SEASONS_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`SEASONS_BRIEF.md: ${total} pictures`);

const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "seasons-brief-"));
  fs.copyFileSync(out, path.join(tmp, "SEASONS_BRIEF.md"));
  const refs = path.join(tmp, "references");
  fs.mkdirSync(path.join(refs, "style"), { recursive: true });
  const style = fs.readdirSync(path.join(ART, "realmnights")).filter((f) => /_(front|back)\./.test(f)).sort().filter((_, i) => i % 6 === 0).slice(0, 8);
  for (const f of style) fs.copyFileSync(path.join(ART, "realmnights", f), path.join(refs, "style", f));
  const abode = path.join(ROOT, "src/assets/images");
  const ab = fs.existsSync(abode) ? fs.readdirSync(abode).find((f) => /abode/i.test(f)) : undefined;
  if (ab) fs.copyFileSync(path.join(abode, ab), path.join(refs, `abode${path.extname(ab)}`));
  if (fs.existsSync(zip)) fs.rmSync(zip);
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true });
  console.log(`zip: ${zip}`);
}
