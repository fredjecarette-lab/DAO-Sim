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

// A redraw that came back changed (27 Dec 2026: 113 of 118 went in; the owner is fine with Yan Ming drawn more mature).
// While its picture is still small the brief asks again, and once only these are left it becomes a second-try brief
// that describes each picture in words. Delete an entry once its redraw is in the game.
interface Retry {
  /** What the reference shows, so nothing is left to guess. */
  picture: string;
  /** What came back instead. */
  last: string;
  /** What to check before sending. */
  check: string[];
  /** More references: name in `references/extra/` → [file in the repo, why it is there]. */
  extra?: Record<string, [string, string]>;
}
const QINGXUE_HAIR: Retry["extra"] = {
  qingxue_hair: ["src/assets/images/qingxue_lingerie_2.webp", "her hair colour, and the sharpness to reach, in a full-size picture of the same set"],
};
const RETRY: Record<string, Retry> = {
  "lingerie/qingxue_lingerie_alt4.webp": {
    picture:
      "Su Qingxue kneels on a white bed, seen from behind, and looks back at us over her right shoulder. Her hair is **silver-white**, long and straight, loose down her back, with her jade-green crane hairpin at the side. A pale ice-blue lace bodysuit, open at the back and laced across it with white ribbon; white ribbons wound round her wrist and ankles. Sheer white curtains at left, two paper lamps, dark lattice doors open to a balcony at night on the right.",
    last: "Her hair came back **black**. Everything else was close.",
    check: ["Hair silver-white from root to tip (no black, no grey-brown), grey-blue eyes.", "Seen from behind, kneeling, looking over her shoulder: the same pose and camera.", "The same laced-back lace bodysuit, no robe added."],
    extra: QINGXUE_HAIR,
  },
  "lingerie/qingxue_lingerie_v2.webp": {
    picture:
      "Su Qingxue sits on the edge of the same white bed, facing us, her left hand tucking her hair behind her ear, her right hand resting on the bed. Her hair is **silver-white**, long and straight, loose. A pale ice-blue lace bralette and briefs, a fine chain at her waist, white lace-topped stockings. The same room: sheer white curtains, a paper lamp at left, lattice doors and balcony at right.",
    last: "Her hair came back **black**. Everything else was close.",
    check: ["Hair silver-white from root to tip, grey-blue eyes.", "Sitting, facing us, one hand at her ear: the same pose.", "The same bralette, briefs, waist chain and stockings, no robe added."],
    extra: QINGXUE_HAIR,
  },
  "milestones/xuanji_m4.webp": {
    picture:
      "“Warm Spring, Late Hour”: a hot spring ringed with bamboo at night, paper lanterns glowing, the moon over misty peaks, steam curling, lotus and petals on jade-green water. Xuan Ji stands in the water to her hips at the centre, in profile, smiling up at him. Her black hair is **loose**, all of it down, falling to the water (the story says: loose for the first time anyone has seen). Her **shoulders and back are bare**; a sheer green robe has slipped to her elbows. One hand rests on his chest. Mo Xuanye stands at the right, also in the water, in his green and white robes, hair in a topknot with a jade pin, looking down at her as he unties his sash.",
    last: "She came back with her hair pinned up in a bun and fully robed to the neck. It was a different moment.",
    check: ["Her hair loose, none of it pinned up, no hair ornament.", "Bare shoulders and upper back; the sheer robe off her shoulders, at her elbows.", "Both standing in the water, she in profile looking up at him.", "Her face may be the mature face of her portrait."],
  },
  "milestones/shenlian_m4.webp": {
    picture:
      "“Twin Cauldron, After Midnight”: an alchemy chamber in warm red light, a great bronze cauldron with flames behind them at the right, candles, an incense burner at left. The two sit close together on a patterned rug. Mo Xuanye at left in green and white robes, looking at her. Shen Lian at right leans into him with one hand on his chest, smiling. Her dark hair is in a **loose low bun with strands free, no headdress**. Her green robe has **slipped off both shoulders** to her upper arms: bare shoulders, collarbones and neckline. A dark red skirt, bare feet. Ribbons of gold-green qi curl around them both.",
    last: "She came back fully robed to the neck, with a jewelled headdress.",
    check: ["Robe off both shoulders, as low as in the reference.", "No headdress, crown or large hair ornament: the loose low bun.", "Seated close, her hand on his chest, the cauldron behind."],
  },
  "joint/tribute_on_the_tiger_pelt.webp": {
    picture:
      "A war tent at night: canvas walls, two braziers, banners and stars through the opening at left, tiger pelts on the floor, wine jars and a crown lying at lower right, a live tiger resting at the right edge. Mo Xuanye lies across the middle of the picture on the pelts, in white and green robes, eyes closed, smiling, his head against Feng Ling. **Feng Ling** kneels behind him at the right: long dark red hair worn loose, red lacquered armour off one shoulder, grinning, a wine cup raised in one hand, the other on his shoulder. **Yan Ming** kneels at the left: copper-red hair in a bun with two pins, a brown work robe with an apron and leather bracers, laughing as she tugs at his sash.",
    last: "A new composition came back, not this one, and Yan Ming was drawn as an elderly woman.",
    check: [
      "The same composition: he lies across the middle, Feng Ling behind him at right, Yan Ming kneeling at left.",
      "Yan Ming is a **mature woman, not an old one**: copper-red hair with no grey, a firm face. A few lines are fine (see `references/extra/yanming_this_mature.webp`, which is as far as it goes); no sunken cheeks, no white hair, no stoop.",
      "Feng Ling’s hair loose as in the reference; no horned crown added.",
      "Three people, two arms each; the tiger at the right edge.",
    ],
    extra: { yanming_this_mature: ["src/assets/images/yanming_lingerie_v2.webp", "Yan Ming as mature as she should look, in a redraw that went into the game"] },
  },
};
const CANVAS: Record<string, string> = { lingerie: "1200 × 1600", milestones: "1920 × 1080", joint: "1920 × 1080", creatures: "1024 × 1024, transparent" };

/** Once only second tries are left: each picture described in words, what came back, and what to check. */
function secondTry(again: Pic[], name: (id: string) => string): string {
  const L: string[] = [];
  L.push(
    `# Gemini brief: sharper redraws, second try (${again.length} pictures)`,
    "",
    "Hello Gemini! Thank you for the sharper batch: all the others are in the game and read crisp on the phone. These",
    `${again.length} came back as a different picture from the one we sent, so the game still shows the small, soft one. This time each`,
    "picture is also described in words, with what came back last time and a short list to check before sending.",
    "",
    "> Generated by `scripts/sharper-brief.ts`; names are exact.",
    "",
    "## The rule",
    "- **Copy the reference, larger.** Open the reference beside your canvas and paint that picture again: the same people,",
    "  pose, camera, clothes and how they are worn, hair style and colour, room and light. Only the canvas and the level of",
    "  detail change (lashes, hair strands, lace, embroidery, brush texture). An enlargement of the small file stays soft.",
    "- **Where the reference and a portrait differ, the reference wins** for hair style, dress and how much skin shows. The",
    "  main portraits (`references/portraits/<id>.webp`) are for the **face** only.",
    "- **Add nothing**: no crown, headdress or hair ornament that is not there, no extra robe, collar, sleeve or armour.",
    "  **Remove nothing** that is there.",
    "- **As revealing as the reference**: not covered up, not explicit.",
    "- **The finish of the reference** (ink-and-watercolour stays ink-and-watercolour); `references/finish/` shows the",
    "  sharpness to reach. Adult proportions, two arms, two legs, five fingers. No text, frame, seal or signature.",
    "",
  );
  again.forEach((p, i) => {
    const r = RETRY[p.out];
    L.push(
      `## ${i + 1}. \`${p.out}\``,
      `${p.ids.map(name).join(" and ") || "?"} · canvas **${CANVAS[path.dirname(p.out)] ?? ""}** · reference \`references/${p.out}\` (${p.w} × ${p.h})`,
      "",
      `**The picture.** ${r.picture}`,
      "",
      `**Last time.** ${r.last}`,
      "",
      "**Before you send it:**",
      ...r.check.map((c) => `- ${c}`),
      ...Object.entries(r.extra ?? {}).map(([as, [, why]]) => `- See also \`references/extra/${as}.webp\`: ${why}.`),
      "",
    );
  });
  L.push("## What to deliver", "One zip, the same names and folders:", "```", ...again.map((p) => `${p.out.padEnd(44)}${CANVAS[path.dirname(p.out)] ?? ""}`), "```", "Thank you!", "");
  return L.join("\n");
}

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
  if (total > 0 && again.length === total) return { md: secondTry(again, name), lingerie, scenes, creatures };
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
          ...again.map((p) => `| \`${p.out}\` | ${cell(RETRY[p.out].last)} |`),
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
  // What a second try points at besides its reference.
  for (const p of [...lingerie, ...scenes, ...creatures])
    for (const [as, [file]] of Object.entries(RETRY[p.out]?.extra ?? {})) put("extra", path.join(ROOT, file), `${as}${path.extname(file)}`);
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
