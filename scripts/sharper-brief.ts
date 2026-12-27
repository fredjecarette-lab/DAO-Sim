// Brief for Gemini: pictures saved smaller than a phone shows them, so they read soft on screen (second quality
// check, Dec 2026). Three sets, all found by measuring the files:
//   - boudoir portraits in src/assets/images (`<id>_lingerie_…`) under 700 px on the short side, shown full width;
//   - bond-scene and shared-scene paintings (`milestones/<id>_m<n>`, `joint/<scene id>`) at 900 × 502 beside siblings
//     at 1920 × 1080;
//   - creatures under 512 px.
// Writes docs/gemini-content/SHARPER_BRIEF.md; lists only what is still small, so re-run it after a batch lands.
//   npx tsx scripts/sharper-brief.ts [--zip <out.zip>]   (the zip holds the brief and every reference)
// A returned `lingerie/<file>` replaces the file of the same name in src/assets/images; the rest goes through
// `npm run art-intake`.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
// gameData first: the roster and the scenes read it, and it must be whole before they load.
import "../src/data/gameData";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { getCompanionMilestones } from "../src/data/guidedDialogue";
import { JOINT_SCENES } from "../src/data/companions/jointScenes";
import { ZONES } from "../src/data/martial/zones";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const IMAGES = path.join(ROOT, "src/assets/images");
const ROSTER = createFullCompanionRoster();
const who = (id: string) => ROSTER.find((c) => c.id === id);
const cell = (s: string) => s.replace(/\|/g, "/").replace(/\n/g, " ");
const size = async (f: string) => {
  const m = await sharp(f).metadata();
  return { w: m.width ?? 0, h: m.height ?? 0 };
};
const webps = (dir: string) => (fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".webp")).sort() : []);
/** A woman's main portrait file (her face decides), from her portraitUrl. */
const portraitFile = (id: string) => {
  const url = who(id)?.portraitUrl ?? "";
  const f = path.join(ROOT, url.replace(/^\//, ""));
  return url && fs.existsSync(f) ? f : undefined;
};

interface Pic {
  /** Path in the delivery, e.g. lingerie/linyue_lingerie_v2.webp. */
  out: string;
  file: string;
  w: number;
  h: number;
  ids: string[];
  note: string;
}

// A redraw that came back changed (27 Dec 2026: 110 of 118 went in). While its picture is still small, the brief says
// what to mind on the second try. Delete a line once its redraw is in the game.
const RETRY: Record<string, string> = {
  "lingerie/yanming_lingerie_alt4.webp": "She came back about twenty years older: forehead lines, crow’s feet, deep folds beside the mouth. She is a strong woman in her thirties: smooth forehead and eyes, as her main portrait.",
  "lingerie/yanming_lingerie_v2.webp": "Forehead lines and crow’s feet were added. Her face as in her main portrait: smooth, in her thirties.",
  "joint/sparks_off_the_anvil.webp": "Yan Ming’s face came back heavily lined. Her face as in her main portrait: smooth, in her thirties.",
  "joint/tribute_on_the_tiger_pelt.webp": "A different picture came back (a new composition) with Yan Ming as an old woman. Please repaint the reference itself: the same composition, both women with the faces of their main portraits.",
  "lingerie/qingxue_lingerie_alt4.webp": "Her hair came back black. It is silver-white, as in the reference and her main portrait.",
  "lingerie/qingxue_lingerie_v2.webp": "Her hair came back black. It is silver-white, as in the reference and her main portrait.",
  "milestones/xuanji_m4.webp": "She came back with her hair pinned up, fully robed and older. The scene is the warm spring at night, as the reference: her hair loose, bare shoulders above the water, her face as her main portrait.",
  "milestones/shenlian_m4.webp": "She came back fully robed, with a headdress. As the reference: her robe slipped from her shoulders, her hair as there.",
};

async function build() {
  // 1. Boudoir portraits saved small.
  const lingerie: Pic[] = [];
  for (const f of webps(IMAGES).filter((n) => n.includes("lingerie"))) {
    const file = path.join(IMAGES, f);
    const { w, h } = await size(file);
    if (Math.min(w, h) >= 700) continue;
    const id = f.replace(/_lingerie.*$/, "");
    lingerie.push({ out: `lingerie/${f}`, file, w, h, ids: [id], note: "" });
  }
  // 2. Bond scenes and shared scenes at half the size of their siblings.
  const scenes: Pic[] = [];
  for (const f of webps(path.join(ART, "milestones"))) {
    const file = path.join(ART, "milestones", f);
    const { w, h } = await size(file);
    if (w >= 1200) continue;
    const m = /^(.+)_m([1-5])$/.exec(f.replace(/\.webp$/, ""));
    const c = m && who(m[1]);
    const scene = c ? getCompanionMilestones(c)[Number(m![2]) - 1] : undefined;
    scenes.push({ out: `milestones/${f}`, file, w, h, ids: c ? [c.id] : [], note: scene ? `Bond scene ${m![2]}: “${scene.title.replace(/^Milestone [IVX]+: /, "")}”` : "Bond scene" });
  }
  for (const f of webps(path.join(ART, "joint"))) {
    const file = path.join(ART, "joint", f);
    const { w, h } = await size(file);
    if (w >= 1200) continue;
    const js = JOINT_SCENES.find((s) => s.id === f.replace(/\.webp$/, ""));
    scenes.push({ out: `joint/${f}`, file, w, h, ids: js ? [js.hostId, js.guestId] : [], note: js ? `Shared scene: “${js.title}”` : "Shared scene" });
  }
  // 3. Creatures saved tiny.
  const creatures: Pic[] = [];
  const beasts = ZONES.flatMap((z) => [...z.monsters, z.elite, z.boss].filter(Boolean).map((m) => ({ id: m.id, name: m.name, zone: z.name })));
  for (const f of webps(path.join(ART, "creatures"))) {
    const file = path.join(ART, "creatures", f);
    const { w, h } = await size(file);
    if (Math.max(w, h) >= 512) continue;
    const b = beasts.find((x) => x.id === f.replace(/\.webp$/, ""));
    creatures.push({ out: `creatures/${f}`, file, w, h, ids: [], note: b ? `${b.name} (${b.zone})` : "" });
  }

  const name = (id: string) => who(id)?.name ?? id;
  const byWoman = new Map<string, Pic[]>();
  for (const p of lingerie) byWoman.set(p.ids[0], [...(byWoman.get(p.ids[0]) ?? []), p]);
  const total = lingerie.length + scenes.length + creatures.length;

  const again = [...lingerie, ...scenes, ...creatures].filter((p) => RETRY[p.out]);
  const L: string[] = [];
  L.push(`# Gemini brief: sharper redraws (${total} pictures saved too small)`, "");
  L.push(
    "Hello Gemini! A quality check of the game measured every picture against the phone it is played on (a Pixel 10 Pro XL,",
    "about 1,340 pixels across). These pictures are lovely, but they were saved **small**, so the phone stretches them to two",
    "or three times their size and they read soft beside their neighbours. Nothing is wrong with what they show.",
    "",
    "> Generated from the files by `scripts/sharper-brief.ts`; names are exact. A picture that is already full size is not listed.",
    "",
    "## What we ask",
    "- **A repaint at full size, not an enlargement.** An enlarged copy of the small file stays soft (we measure the real",
    "  detail, not the canvas). Please paint the same picture again on the large canvas, with the detail it allows: lashes,",
    "  hair strands, lace, embroidery, brush texture.",
    "- **The same picture.** Same woman, pose, outfit, colours, place and light as the reference in `references/`. This is",
    "  not a new scene and not a new outfit.",
    "- **Her main portrait decides her face** (`references/portraits/<id>.webp`): face, age, hair, eyes, marks. Adult",
    "  proportions, two arms, two legs, five fingers.",
    "- **The finish of the reference.** Keep its style (the ink-and-watercolour ones stay ink-and-watercolour, the glossy",
    "  painted ones stay glossy). `references/finish/` holds one full-size picture of each kind to match for sharpness.",
    "- **Boudoir pictures stay as revealing as the reference**: the same lace lingerie and skin, not covered up; not explicit.",
    "- **No text, frame, seal or signature.** File names exactly as listed.",
    "",
    ...(again.length
      ? [
          `## Second try (${again.length})`,
          "Thank you for the first batch: the others are in the game and read sharp. These came back as a different picture or",
          "a changed woman, so the game still shows the small one. Same ask as above, with one thing to mind each:",
          "",
          "| File | Last time |",
          "|---|---|",
          ...again.map((p) => `| \`${p.out}\` | ${cell(RETRY[p.out])} |`),
          "",
        ]
      : []),
    "| Part | Pictures | Canvas | Now |",
    "|---|---|---|---|",
    ...(lingerie.length ? [`| 1. Boudoir portraits | ${lingerie.length} | **1200 × 1600** (3:4) | 560 × 750 or 600 × 800 |`] : []),
    ...(scenes.length ? [`| 2. Bond scenes and shared scenes | ${scenes.length} | **1920 × 1080** (16:9) | 900 × 502 |`] : []),
    ...(creatures.length ? [`| 3. Creatures | ${creatures.length} | **1024 × 1024**, transparent background | 320 × 320 |`] : []),
    "",
    "If the batch is too large for one go, please do them in this order: part 1 first (these fill the whole screen), then",
    "part 2, then part 3.",
    "",
    ...(lingerie.length
      ? [
      `## Part 1: boudoir portraits (${lingerie.length})`,
      "Each is shown across the full width of the phone on her page and in the Gallery. Reference: `references/lingerie/<file>`.",
      "",
      "| Woman | Files (`lingerie/…`) |",
      "|---|---|",
      ...[...byWoman.entries()].map(([id, pics]) => `| **${cell(name(id))}** (\`${id}\`) | ${pics.map((p) => `\`${path.basename(p.out)}\``).join(", ")} |`),
      "",
        ]
      : []),
    ...(scenes.length
      ? [
      `## Part 2: bond scenes and shared scenes (${scenes.length})`,
      "Her five bond scenes (`milestones/<id>_m1` to `_m5`) and the scenes two women share (`joint/<scene id>`). Each is the",
      "painting of a story moment: shown full width, and again full screen when tapped. Their siblings are 1920 × 1080; these",
      "came at 900 × 502. Reference: `references/milestones/<file>` or `references/joint/<file>`.",
      "",
      "| File | Who | Scene |",
      "|---|---|---|",
      ...scenes.map((p) => `| \`${p.out}\` | ${cell(p.ids.map(name).join(" and ") || "?")} | ${cell(p.note)} |`),
      "",
        ]
      : []),
    ...(creatures.length
      ? [
      `## Part 3: creatures (${creatures.length})`,
      "The first hunting ground’s creatures every player meets. As the other creatures: one creature, whole body, **facing",
      "left**, feet near the lower edge, transparent background. Reference: `references/creatures/<file>`.",
      "",
      "| File | Creature |",
      "|---|---|",
      ...creatures.map((p) => `| \`${p.out}\` | ${cell(p.note)} |`),
      "",
        ]
      : []),
    "## What to deliver",
    "One zip, or one per part:",
    "```",
    "lingerie/<file name as listed>.webp      1200 × 1600",
    "milestones/<id>_m<n>.webp                1920 × 1080",
    "joint/<scene id>.webp                    1920 × 1080",
    "creatures/<id>.webp                      1024 × 1024, transparent",
    "```",
    "Thank you!",
    "",
  );
  return { md: L.join("\n"), lingerie, scenes, creatures };
}

const { md, lingerie, scenes, creatures } = await build();
const out = path.join(ROOT, "docs/gemini-content/SHARPER_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`SHARPER_BRIEF.md: ${lingerie.length} boudoir portraits, ${scenes.length} scenes, ${creatures.length} creatures`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "sharperbrief-"));
  fs.copyFileSync(out, path.join(tmp, "SHARPER_BRIEF.md"));
  const put = (dir: string, file: string, as = path.basename(file)) => {
    const d = path.join(tmp, "references", dir);
    fs.mkdirSync(d, { recursive: true });
    fs.copyFileSync(file, path.join(d, as));
  };
  // The picture to repaint, under the folder it is delivered in.
  for (const p of [...lingerie, ...scenes, ...creatures]) put(path.dirname(p.out), p.file);
  // Each woman's main portrait, once.
  for (const id of new Set([...lingerie, ...scenes].flatMap((p) => p.ids))) {
    const f = portraitFile(id);
    if (f) put("portraits", f, `${id}${path.extname(f)}`);
  }
  // One full-size picture of each kind, for the sharpness to match.
  const firstFull = async (dir: string, min: number, pick: (n: string) => boolean) => {
    for (const n of webps(dir).filter(pick)) {
      const s = await size(path.join(dir, n));
      if (Math.min(s.w, s.h) >= min) return path.join(dir, n);
    }
    return undefined;
  };
  const finish: [string, string | undefined][] = [
    ["boudoir_portrait_full_size", await firstFull(IMAGES, 1200, (n) => n.includes("lingerie"))],
    ["bond_scene_full_size", await firstFull(path.join(ART, "milestones"), 1080, () => true)],
    ["creature_full_size", await firstFull(path.join(ART, "creatures"), 1024, (n) => n.startsWith("bamboo_hollows"))],
  ];
  for (const [as, f] of finish) if (f) put("finish", f, `${as}${path.extname(f)}`);
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip} (${(fs.statSync(zip).size / 1048576).toFixed(1)} MB)`);
}
