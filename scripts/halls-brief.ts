// Brief for Gemini: the later looks of the sect halls (`halls/<hall id>_3` at Lv.7, `halls/<hall id>_4` at Lv.10,
// data/hallAscent.ts). Each hall already has three paintings (ruins, restored, grand); until a later look is painted
// the hall shows its grand painting in a warmer light. Shown as the hall's banner ("mid") and its stage-up moment.
// Writes docs/gemini-content/HALLS_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/halls-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { HALL_ASCENT } from "../src/data/hallAscent";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const artFile = (cat: string, id: string) => ["webp", "png", "jpg"].map((e) => path.join(ART, cat, `${id}.${e}`)).find((f) => fs.existsSync(f));

const HALL_NAME: Record<string, string> = {
  herb_terrace: "Herb Garden", alchemy_hall: "Alchemy Hall", artifact_forge: "Forge", scripture_tower: "Archive Pavilion",
  martial_arena: "Training Grounds", talisman_pavilion: "Talisman Workshop", spirit_vein: "Spirit Vein",
  grand_gate: "Mountain Gate", jade_pavilion: "Inner Pavilion", shadow_hall: "Shadow Hall", spirit_kitchen: "Spirit Kitchen",
};

/** The three paintings each hall has now (ruins, restored, grand), read from buildingIllustrations.ts. */
function existingPaintings(): Record<string, { label: string; file: string }[]> {
  const src = fs.readFileSync(path.join(ROOT, "src/data/buildingIllustrations.ts"), "utf8");
  const out: Record<string, { label: string; file: string }[]> = {};
  for (const id of Object.keys(HALL_ASCENT)) {
    const start = src.indexOf(`  ${id}: [`);
    if (start < 0) continue;
    const block = src.slice(start, src.indexOf("\n  ],", start));
    const labels = [...block.matchAll(/stageLabel: "([^"]+)"/g)].map((m) => m[1]);
    const files = [...block.matchAll(/imageUrl: "\/(src\/assets\/images\/[^"]+)"/g)].map((m) => m[1]);
    out[id] = files.map((f, i) => ({ label: labels[i] ?? "", file: path.join(ROOT, f) }));
  }
  return out;
}

function build() {
  const have = existingPaintings();
  const rows = Object.entries(HALL_ASCENT).flatMap(([id, a]) =>
    ([3, 4] as const)
      .filter((st) => !artFile("halls", `${id}_${st}`))
      .map((st) => ({ id, st, name: HALL_NAME[id] ?? id, label: st === 3 ? a.label3 : a.label4, paint: st === 3 ? a.paint3 : a.paint4 }))
  );
  const lines: string[] = [];
  lines.push(`# Gemini brief: the sect halls grow (${rows.length} paintings)`, "");
  lines.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/halls-brief.ts`; ids are exact. Paintings that already exist are not listed.",
    "",
    "The player rebuilds a ruined sect on Cloudpeak, one hall at a time. Each hall already has three paintings: in",
    "ruins, restored (Lv.1) and grand (Lv.4). Halls go on to Lv.10 and beyond, so each now gets **two more looks**:",
    "Lv.7 and Lv.10. They are the **same place** as its grand painting, grown further: bigger, richer, more alive,",
    "more immortal. The player should recognise the hall at a glance and feel it has risen.",
    "",
    "- **Format:** **16:9 landscape, 1920 × 1080**, a full painting edge to edge (no transparency, no frame, no text).",
    "  It is shown as a wide banner (cropped to a strip around the middle) and full width in a moment card, so keep",
    "  the hall itself in the middle band of the picture.",
    "- **Style:** the game's hand-painted Chinese ink-and-watercolour (guofeng) look, matching the references.",
    "  Lv.7 is grander than the grand painting; Lv.10 is the hall at its height, a wonder of the cultivation world.",
    "- **References:** `references/<hall id>/` holds the hall's three paintings so far (`1_ruins`, `2_restored`,",
    "  `3_grand`). Keep the same place, viewpoint family and landmarks; grow it.",
    "",
    "| File | Hall | Look | What to paint |",
    "|---|---|---|---|",
    ...rows.map((r) => `| \`halls/${r.id}_${r.st}.webp\` | ${r.name} | ${r.label} (Lv.${r.st === 3 ? 7 : 10}) | ${r.paint} |`),
    "",
    "## What to deliver",
    "A zip with `halls/<hall id>_3.webp` and `halls/<hall id>_4.webp` for each row above.",
    ""
  );
  return { md: lines.join("\n"), rows, have };
}

const { md, rows, have } = build();
const out = path.join(ROOT, "docs/gemini-content/HALLS_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`${rows.length} pictures (hall looks) → ${path.relative(ROOT, out)}`);
const zi = process.argv.indexOf("--zip");
if (zi > 0 && process.argv[zi + 1]) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "halls-"));
  fs.copyFileSync(out, path.join(tmp, "HALLS_BRIEF.md"));
  const names = ["1_ruins", "2_restored", "3_grand"];
  for (const id of new Set(rows.map((r) => r.id))) {
    const dir = path.join(tmp, "references", id);
    fs.mkdirSync(dir, { recursive: true });
    (have[id] ?? []).forEach((p, i) => {
      if (fs.existsSync(p.file)) fs.copyFileSync(p.file, path.join(dir, `${names[i] ?? i}${path.extname(p.file)}`));
    });
  }
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip → ${zip}`);
}
