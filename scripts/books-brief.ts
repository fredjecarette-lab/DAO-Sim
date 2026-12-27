// Brief for Gemini: the paintings made for the books alone (data/bookArt). A few full-screen 9:16 plates in each
// companion's book (`books/<companion>_<n>`), the Chronicle's own (`books/chronicle_<id>`), and the faint painted
// pages under the themed books' text (`bookpages/<book>`, `bookpages/<book>_dark`).
// Writes docs/gemini-content/BOOKS_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/books-brief.ts [--zip <out.zip>] [--except <earlier BOOKS_BRIEF.md>]
// --except leaves out every picture an earlier brief already asked for (the zip then holds only the new ones; the
// docs copy still lists everything missing).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { BOOK_PLATES, CHRONICLE_PLATES, bookPlateId, chroniclePlateId } from "../src/data/bookArt";
import { BOOK_PROMPTS } from "../src/data/bookArt/prompts";
import { COMPANION_BOOKS } from "../src/data/companionBooks";
import { MAIN_STORY_CHAPTERS } from "../src/data/storyQuests";
import { REALM_MAIDENS } from "../src/data/throne/offices";
import { GROWN_RULE } from "./grown-rule";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));
const PROMPTS: Record<string, string> = BOOK_PROMPTS;
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\n/g, " ");
const ROSTER = createFullCompanionRoster();
const nameOf = (id: string) => ROSTER.find((c) => c.id === id)?.name ?? id;
const realmOf = (id: string) => ROSTER.find((c) => c.id === id)?.homeRealmId ?? "";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];
const ORD = ["", "first", "second", "third", "fourth", "fifth", "sixth"];
/** Where a painting appears in her book, for the brief. */
function where(p: { part: number; after?: string }): string {
  const a = p.after;
  if (!a) return `End of part ${ROMAN[p.part]}`;
  if (a === "open") return "Frontispiece";
  if (a === "wed") return "After the wedding";
  const [k, n] = a.split(":");
  const nth = ORD[Number(n)] ?? n;
  const what: Record<string, string> = {
    bond: `After the ${nth} bond scene`, tale: `After tale chapter ${ROMAN[Number(n) - 1]}`, court: `After court tale ${ROMAN[Number(n) - 1]}`,
    dream: `After dream chapter ${n}`, kiss: Number(n) === 1 ? "After the first kiss" : `After kiss ${n}`,
    night: Number(n) === 1 ? "After the first night" : `After the ${nth} night`, joint: "After a shared night", tryst: "After a night with the court",
  };
  return what[k] ?? a;
}

function build(sent = new Set<string>()) {
  const books = Object.entries(BOOK_PLATES)
    .map(([id, ps]) => ({ id, plates: ps.filter((p) => !has("books", bookPlateId(id, p.n)) && !sent.has(`books/${bookPlateId(id, p.n)}`)) }))
    .filter((b) => b.plates.length);
  const chron = CHRONICLE_PLATES.filter((p) => !has("books", chroniclePlateId(p)) && !sent.has(`books/${chroniclePlateId(p)}`));
  const pages = [...REALM_MAIDENS, "chronicle"].flatMap((id) => [id, `${id}_dark`]).filter((id) => !has("bookpages", id) && !sent.has(`bookpages/${id}`));
  const nPlates = books.reduce((s, b) => s + b.plates.length, 0) + chron.length;
  const L: string[] = [];
  L.push(`# Gemini brief: paintings for the books (${nPlates + pages.length} pictures)`, "");
  L.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/books-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    ...(sent.size ? ["> **A second batch:** it follows the earlier books brief and lists only paintings that brief didn't ask for", "> (the numbers carry on from it, so no file name repeats)."] : []),
    "",
    "Every companion has a **book**: the life the player (Mo Xuanye, the Sovereign) lived with them, read back like a",
    "novel in six parts. The main story has one too, **the Chronicle**. These paintings appear **only in the books**,",
    "nowhere else in the game, and players collect them in the Gallery by reading, so they are a real reward: make",
    "each one a painting worth turning the page for. They show moments the game's other pictures (talks, bond scenes,",
    "tales, weddings, dreams, nights) don't.",
    "",
    "- **Format:** **9:16 portrait, at least 1080 × 1920** (1440 × 2560 welcome). Each fills a phone screen, so compose",
    "  for the whole tall frame: something in the foreground, the middle and the distance, the eye led down the page.",
    "  A full painted scene edge to edge: no border, no text, no lettering, no seal, no signature.",
    "- **Style:** the game's painterly Chinese ink-and-colour xianxia illustration, rich and cinematic, the same hand",
    "  as your bond scenes and tale paintings.",
    "- **People:** you already hold every companion's portraits and earlier paintings, and Mo Xuanye's look: keep",
    "  every face, hair, eye colour, build and signature garment exactly as before. Names only; no references packed",
    "  for them. Romance stays tasteful: tenderness and closeness, nothing explicit, no nudity.",
    "",
  );
  if (books.length) {
    L.push(`## 1. Companions' books (${books.reduce((s, b) => s + b.plates.length, 0)})`, "");
    L.push("Each book's paintings in reading order. *Where* says where it appears in the book (a part's end, or right",
      "after a moment such as her first kiss or a night); the caption is printed under it and says what the painting can't.",
      "",
      "**The intimate plates** (kind *intimate*) follow her kisses, her nights and her wedding night, and are the reward",
      "readers hunt for: make them the most alluring paintings in the game, sensual and daring, each true to who she is.",
      "**Show the nightwear.** Each night and wedding-night plate names what she wears: lace, sheer silk, a dudou, a",
      "corset, stockings, an open bridal under-robe over red lace. These are new designs, bolder than her lingerie",
      "portraits (keep her colours and motifs, don't copy the garments). Paint them plainly, so they show her figure,",
      "legs, back and shoulders; don't bury them under robes, cloaks, furs,",
      "blankets or sheets. Daring, never nude: no bare breasts, no visible nipples or genitals, no depicted sex acts.",
      "Every character is an adult and must read as an adult.",
      GROWN_RULE,
      "**She is the picture.** The companion is the draw: paint her alone, posed for the viewer (the viewer stands where",
      "Mo Xuanye would: she looks at you, reaches for you, waits for you). He is at most a hint at the edge (a hand, a",
      "sleeve, a shoulder out of focus) where the prompt asks for it, never the centre.",
      "");
    for (const b of books) {
      L.push(`### ${nameOf(b.id)}: ${COMPANION_BOOKS[b.id]?.title ?? "her book"}`, "");
      L.push("| File | Where | Kind | Title | Caption | What to paint |", "|---|---|---|---|---|---|");
      for (const p of b.plates)
        L.push(`| \`books/${bookPlateId(b.id, p.n)}.webp\` | ${where(p)} | ${p.kind ?? "story"} | **${cell(p.title)}** | ${cell(p.caption)} | ${cell(PROMPTS[bookPlateId(b.id, p.n)] ?? "")} |`);
      L.push("");
    }
  }
  if (chron.length) {
    L.push(`## 2. The Chronicle (${chron.length})`, "");
    L.push("The main story retold. Each painting follows the scene it names. `references/chapters/` holds each chapter's",
      "painting for the place and palette (don't repeat it: these are other moments).", "");
    L.push("| File | After | Title | Caption | What to paint |", "|---|---|---|---|---|");
    for (const p of chron) {
      const beat = MAIN_STORY_CHAPTERS.flatMap((c) => c.beats.map((b) => ({ c, b }))).find((x) => x.b.id === p.beatId);
      const where = beat ? `${beat.c.title.replace(/ · .*/, "")}: ${beat.b.title}` : "The prologue";
      L.push(`| \`books/${chroniclePlateId(p)}.webp\` | ${cell(where)} | **${cell(p.title)}** | ${cell(p.caption)} | ${cell(PROMPTS[chroniclePlateId(p)] ?? "")} |`);
    }
    L.push("");
  }
  if (pages.length) {
    L.push(`## 3. Painted pages (${pages.length})`, "");
    L.push(
      "The realm maidens' books and the Chronicle have pages of their own. These paintings lie **very faint** (about",
      "15 % strength, under a veil of paper colour) behind the text, filling the whole page, so: **low contrast and",
      "little detail in the middle** where the text runs, the realm's motifs gathering at the top and bottom edges,",
      "no figures (or only tiny distant ones), no text. `_dark` is the same place by night for the dark theme",
      "(moon, lanterns, stars; dark-toned). 9:16, at least 1080 × 1920. `references/realms/` holds each maiden's realm.",
      "",
      "| File | Book | What to paint |",
      "|---|---|---|",
      ...pages.map((id) => {
        const book = id.replace(/_dark$/, "");
        return `| \`bookpages/${id}.webp\` | ${book === "chronicle" ? "The Chronicle" : nameOf(book)}${id.endsWith("_dark") ? " (night)" : ""} | ${cell(PROMPTS[`${book}_page${id.endsWith("_dark") ? "_dark" : ""}`] ?? "")} |`;
      }),
      "",
    );
  }
  L.push("## What to deliver", "```", "books/<companion id>_<n>.webp", "books/chronicle_<id>.webp", "bookpages/<book>.webp", "bookpages/<book>_dark.webp", "```", "");
  return { md: L.join("\n"), books, chron, pages, n: nPlates + pages.length };
}

const out = path.join(ROOT, "docs/gemini-content/BOOKS_BRIEF.md");
const all = build();
fs.writeFileSync(out, all.md);
console.log(`BOOKS_BRIEF.md: ${all.n} pictures missing`);
const ei = process.argv.indexOf("--except");
const sent = new Set(ei > 0 ? [...fs.readFileSync(process.argv[ei + 1], "utf8").matchAll(/`((?:books|bookpages)\/[\w]+)\.webp`/g)].map((m) => m[1]) : []);
const { md, chron, pages, n } = sent.size ? build(sent) : all;
if (sent.size) console.log(`new since the earlier brief: ${n}`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "booksbrief-"));
  fs.writeFileSync(path.join(tmp, "BOOKS_BRIEF.md"), md);
  const put = (from: string | undefined, to: string) => {
    if (!from) return;
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to + path.extname(from));
  };
  if (chron.length)
    for (const c of MAIN_STORY_CHAPTERS) put(artFile("chapters", c.id), path.join(tmp, "references/chapters", c.id));
  for (const id of new Set(pages.map((p) => p.replace(/_dark$/, "")).filter((b) => b !== "chronicle")))
    put(artFile("domains", realmOf(id)), path.join(tmp, "references/realms", id));
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
