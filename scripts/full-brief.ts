// One zip for Gemini with every picture the game still lacks: runs each brief script and packs the briefs and their
// references into numbered folders under a master FULL_BRIEF.md.
//   npx tsx scripts/full-brief.ts <out.zip>
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const DOCS = path.join(ROOT, "docs/gemini-content");
const out = path.resolve(process.argv[2] ?? "full_gemini_brief.zip");
const stage = fs.mkdtempSync(path.join(path.dirname(out), "fullbrief-"));

const tsx = (script: string, ...args: string[]) =>
  execFileSync("npx", ["tsx", path.join("scripts", script), ...args], { cwd: ROOT, encoding: "utf8" }).trim().split("\n").filter(Boolean);
const unzipTo = (zip: string, dir: string) => {
  fs.mkdirSync(dir, { recursive: true });
  execFileSync("unzip", ["-qo", zip, "-d", dir]);
  fs.rmSync(zip, { force: true });
  for (const f of execFileSync("find", [dir, "-name", ".gitkeep"], { encoding: "utf8" }).split("\n").filter(Boolean)) fs.rmSync(f);
};
const copy = (from: string, to: string) => {
  if (!fs.existsSync(from)) return false;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
  return true;
};
const idsIn = (md: string, cat: string) => [...new Set([...md.matchAll(new RegExp("`" + cat + "/([a-z0-9_]+)", "g"))].map((m) => m[1]))];
const count = (lines: string[]) => Number(lines.join(" ").match(/(\d+) (pictures|invaders)/)?.[1] ?? 0);

type Part = { dir: string; title: string; brief: string; n: number; note: string };
const parts: Part[] = [];

// 1. The Throne Audience (its script packs the office holders' portraits and a hall reference).
{
  const zip = path.join(stage, "throne.zip");
  const log = tsx("throne-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "01_throne"));
  const n = Number(log.join(" ").match(/(\d+) (missing|pictures|still)/)?.[1] ?? 0) || idsIn(fs.readFileSync(path.join(DOCS, "THRONE_BRIEF.md"), "utf8"), "(?:throne|seals|petitioners|audience)").length;
  parts.push({ dir: "01_throne", title: "The Throne Audience", brief: "THRONE_BRIEF.md", n, note: "the hall (also with the Empress and with the realm sovereigns), the eight office seals, petitioners, the grave cases and each realm’s own case" });
}
// 2. The Sons of Destiny + a blessing.
{
  const zip = path.join(stage, "inv.zip");
  const log = tsx("invaders-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "02_sons_of_destiny"));
  const m = log.join(" ").match(/(\d+) invaders, (\d+) blessings/);
  parts.push({ dir: "02_sons_of_destiny", title: "The Sons of Destiny", brief: "INVADERS_BRIEF.md", n: Number(m?.[1] ?? 0) + Number(m?.[2] ?? 0), note: "the ten realm bosses the player duels, and one Shrine blessing" });
}
// 3. Treasure trail treasures (style: a few finished item icons).
{
  const n = count(tsx("treasures-brief.ts"));
  const dir = path.join(stage, "03_treasures");
  copy(path.join(DOCS, "TREASURES_BRIEF.md"), path.join(dir, "TREASURES_BRIEF.md"));
  const items = fs.readdirSync(path.join(ART, "items")).filter((f) => f.endsWith(".webp")).slice(0, 4);
  for (const f of items) copy(path.join(ART, "items", f), path.join(dir, "references", f));
  parts.push({ dir: "03_treasures", title: "Treasure trail treasures", brief: "TREASURES_BRIEF.md", n, note: "the old wanderer's treasures in the Collection Log" });
}
// 4. Keepsakes made together (references: each companion's cut-out figure).
{
  const n = count(tsx("keepsakes-brief.ts"));
  const dir = path.join(stage, "04_keepsakes");
  const md = fs.readFileSync(path.join(DOCS, "KEEPSAKES_BRIEF.md"), "utf8");
  copy(path.join(DOCS, "KEEPSAKES_BRIEF.md"), path.join(dir, "KEEPSAKES_BRIEF.md"));
  for (const id of idsIn(md, "keepsakes"))
    for (const e of ["webp", "png"]) if (copy(path.join(ART, "figures/companions", `${id}.${e}`), path.join(dir, "references/figures/companions", `${id}.${e}`))) break;
  parts.push({ dir: "04_keepsakes", title: "Keepsakes", brief: "KEEPSAKES_BRIEF.md", n, note: "what the player and each companion made together" });
}
// 5. Trophies (references: the painting of the creature each comes from).
{
  const n = count(tsx("trophies-brief.ts"));
  const dir = path.join(stage, "05_trophies");
  const md = fs.readFileSync(path.join(DOCS, "TROPHIES_BRIEF.md"), "utf8");
  copy(path.join(DOCS, "TROPHIES_BRIEF.md"), path.join(dir, "TROPHIES_BRIEF.md"));
  for (const id of idsIn(md, "trophies"))
    for (const e of ["webp", "png"]) if (copy(path.join(ART, "creatures", `${id}.${e}`), path.join(dir, "references/creatures", `${id}.${e}`))) break;
  parts.push({ dir: "05_trophies", title: "Trophies", brief: "TROPHIES_BRIEF.md", n, note: "a keepsake from each creature, for the Collection Log" });
}
// 6. Item icons still missing (talismans).
{
  const zip = path.join(stage, "items.zip");
  const log = tsx("items-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "06_items"));
  parts.push({ dir: "06_items", title: "Item icons", brief: "ITEMS_BRIEF.md", n: Number(log.join(" ").match(/(\d+) icons/)?.[1] ?? 0), note: "the last talisman icons" });
}
// 7. Guardian cubs (references: each cub's guardian).
{
  const zip = path.join(stage, "cubs.zip");
  const log = tsx("cubs-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "07_cubs"));
  parts.push({ dir: "07_cubs", title: "Guardian cubs", brief: "CUBS_BRIEF.md", n: count(log), note: "the little beast each guardian leaves behind" });
}
// 8. Icons still standing as seals (references: finished skill, blessing and technique icons).
{
  const zip = path.join(stage, "icons.zip");
  const log = tsx("icons-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "08_icons"));
  parts.push({ dir: "08_icons", title: "Icons", brief: "ICONS_BRIEF.md", n: count(log), note: "the Dao Tree, pastimes, tribulations, trail slips and Spirit Walk encounters" });
}
// 9. The Fated Relics (references: the Son of Destiny who carried each).
{
  const zip = path.join(stage, "relics.zip");
  const log = tsx("relics-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "09_relics"));
  parts.push({ dir: "09_relics", title: "Fated Relics", brief: "RELICS_BRIEF.md", n: Number(log.join(" ").match(/(\d+) relics/)?.[1] ?? 0), note: "each Son of Destiny's legendary, taken at his realm's first conquest" });
}
// 10. Paintings for the books (references: chapter paintings, the maidens' realms).
{
  const zip = path.join(stage, "books.zip");
  const log = tsx("books-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "10_books"));
  parts.push({ dir: "10_books", title: "Paintings for the books", brief: "BOOKS_BRIEF.md", n: count(log), note: "full-screen plates found only in the companions' books and the Chronicle, and the themed books' painted pages" });
}

// 11. The Sworn paintings (references: each sovereign's figure, court garb, last court painting and realm).
{
  const zip = path.join(stage, "sworn.zip");
  const log = tsx("sworn-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "11_sworn"));
  parts.push({ dir: "11_sworn", title: "Sworn paintings", brief: "SWORN_BRIEF.md", n: count(log), note: "each realm sovereign at her oath, behind the Sworn ceremony" });
}

// 12. The Spirit Walk's roads (references: the region paintings, the walk strip and its guides, the walkers).
{
  const zip = path.join(stage, "walk.zip");
  const log = tsx("walk-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "12_walk"));
  parts.push({ dir: "12_walk", title: "The Spirit Walk's roads", brief: "WALK_BRIEF.md", n: count(log), note: "each region's own walk strip, companions on the road, their 1,000-li keepsakes, waypoints and steles" });
}

// 13. The companions' walk stories (references: each one's portrait, figure and the outfits the stories name).
{
  const zip = path.join(stage, "walkstories.zip");
  const log = tsx("walk-stories-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "13_walk_stories"));
  parts.push({ dir: "13_walk_stories", title: "Walk stories", brief: "WALK_STORIES_BRIEF.md", n: count(log), note: "a painting for each companion's own stories, told on the Spirit Walk" });
}

// 14. The campaign paintings (references: each realm's painting, its Son of Destiny and its sovereign).
{
  const zip = path.join(stage, "campaign.zip");
  const log = tsx("campaign-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "14_campaign"));
  parts.push({ dir: "14_campaign", title: "Campaign paintings", brief: "CAMPAIGN_BRIEF.md", n: count(log), note: "a full-screen painting behind each of a campaign's three stages" });
}

// 15. The sect halls' later looks (references: each hall's ruins, restored and grand paintings).
{
  const zip = path.join(stage, "halls.zip");
  const log = tsx("halls-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "15_halls"));
  parts.push({ dir: "15_halls", title: "Sect halls", brief: "HALLS_BRIEF.md", n: count(log), note: "each hall's Lv.7 and Lv.10 looks, the same place grown grander" });
}

// 16. The Forge's Refinery (references: the Forge, the forging and tempering icons).
{
  const zip = path.join(stage, "refine.zip");
  const log = tsx("refine-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "16_refinery"));
  parts.push({ dir: "16_refinery", title: "Refinery", brief: "REFINE_BRIEF.md", n: count(log), note: "the Forge's anvil painting and an icon for each of its arts" });
}

// 17. The realm maidens' halls (references: each realm's painting, its sovereign, its throne-duel stage).
{
  const zip = path.join(stage, "realmhalls.zip");
  const log = tsx("realm-halls-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "17_realm_halls"));
  parts.push({ dir: "17_realm_halls", title: "Realm halls", brief: "REALM_HALLS_BRIEF.md", n: count(log), note: "each maiden's rooms, the five places of her realm, and her realm's regalia" });
}

// 18. The Unwritten: each companion's open break with the Script, and their thread turning violet.
{
  const zip = path.join(stage, "unwritten.zip");
  const log = tsx("unwritten-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "18_unwritten"));
  parts.push({ dir: "18_unwritten", title: "The Unwritten", brief: "UNWRITTEN_BRIEF.md", n: count(log), note: "each companion breaking with the Script's part in the open, and their thread turning violet" });
}
// 19. Keepsakes and heirlooms: each its own gear icon (references: their owners).
{
  const zip = path.join(stage, "keepsakes.zip");
  const log = tsx("keepsakes-gear-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "19_keepsakes"));
  parts.push({ dir: "19_keepsakes", title: "Keepsakes", brief: "KEEPSAKE_GEAR_BRIEF.md", n: count(log), note: "each companion's tale and court keepsake and each chapter heirloom, its own icon" });
}
// 20. The pairs' oil paintings (references: each person's main portrait and three of the oil series).
{
  const zip = path.join(stage, "couples.zip");
  const log = tsx("couples-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "20_couples"));
  parts.push({ dir: "20_couples", title: "Pairs", brief: "COUPLES_BRIEF.md", n: count(log), note: "an oil painting of each pair of companions whose stories entwine or who share a night" });
}

// 21. What you made together: one painting for each finished undertaking (references: figure, portrait, place).
{
  const zip = path.join(stage, "undertakings.zip");
  const log = tsx("undertakings-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "21_undertakings"));
  parts.push({ dir: "21_undertakings", title: "Undertakings", brief: "UNDERTAKINGS_BRIEF.md", n: count(log), note: "what each companion and the Sovereign made together, the reward of their long story" });
}

// 22. What stands in the sect after a story between your people (references: the place, and the undertaking it grew from).
{
  const zip = path.join(stage, "ties.zip");
  const log = tsx("ties-brief.ts", "--zip", zip);
  unzipTo(zip, path.join(stage, "22_ties"));
  parts.push({ dir: "22_ties", title: "Between them", brief: "TIES_BRIEF.md", n: count(log), note: "the thing each story between the companions leaves standing in the sect" });
}

const total = parts.reduce((s, p) => s + p.n, 0);
const readme = [
  `# Sovereign of the Fated Dao: the full art brief (${total} pictures)`,
  "",
  "Hello Gemini! This zip holds every picture the game still needs, in parts. Each part has its own brief (the",
  "`.md` file in its folder) with the exact ids, sizes and style, and a `references/` folder with pictures already in",
  "the game to match. Please read each part's brief before painting it.",
  "",
  "| Part | Folder | Brief | Pictures | What |",
  "|---|---|---|---|---|",
  ...parts.map((p, i) => `| ${i + 1} | \`${p.dir}/\` | \`${p.brief}\` | ${p.n} | ${p.title}: ${p.note} |`),
  "",
  "## Order",
  "Please paint the parts in this order (the first ones are seen most). Send each part, or a few at a time, as its",
  "own zip as soon as it is ready; no need to wait for the whole set.",
  "",
  "## What to send back",
  "One folder per kind, exactly as each brief's “What to deliver” says, for example:",
  "```",
  "throne/hall.webp",
  "seals/chancellor.webp",
  "petitioners/<figure>.webp",
  "audience/<case id>.webp",
  "invaders/<realm id>.webp",
  "blessings/<id>.webp",
  "treasures/<id>.webp",
  "keepsakes/<id>.webp",
  "trophies/<id>.webp",
  "items/<id>.webp",
  "cubs/<zone id>.webp",
  "dao/<id>.webp, pastimes/<id>.webp, tribulations/<id>.webp, trails/<id>.webp, encounters/<id>.webp",
  "books/<id>.webp, bookpages/<id>.webp",
  "sworn/<companion id>.webp",
  "campaign/<realm id>_<1|2|3>.webp",
  "couples/<idA>_<idB>.webp",
  "undertakings/<companion id>.webp",
  "ties/<story id>.webp",
  "```",
  "Names must match the ids exactly (the game finds each picture by its file name). WebP or PNG, full quality; cut-outs",
  "with a transparent background where the brief says so.",
  "",
].join("\n");
fs.writeFileSync(path.join(stage, "FULL_BRIEF.md"), readme);
fs.rmSync(out, { force: true });
execFileSync("zip", ["-qr", out, "."], { cwd: stage });
fs.rmSync(stage, { recursive: true, force: true });
console.log(parts.map((p) => `${p.dir}: ${p.n}`).join("\n"));
console.log(`total ${total} → ${out} (${(fs.statSync(out).size / 1e6).toFixed(1)} MB)`);
