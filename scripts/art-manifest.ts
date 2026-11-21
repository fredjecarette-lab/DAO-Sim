// Writes docs/ART_GUIDE.md: the brief for the illustrator (Gemini). It covers the house style,
// where each file goes and what it must be called, and one ready-made prompt per asset, built
// from the game's own names and lore. Assets that already have drop-in art are marked as done.
//
//   npx tsx scripts/art-manifest.ts        (or: npm run art-guide)
//
// Re-run it after adding content or art; the checklist updates itself.

import fs from "node:fs";
import path from "node:path";
import { ZONES } from "../src/data/martial/zones";
import { SLOT_NAMES } from "../src/data/martial/slots";
import { LEGENDARY_RECIPES } from "../src/data/martial/gearLines";
import { REALMS, CROPS, PILLS } from "../src/data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../src/data/craftingData";
import { DISHES } from "../src/data/skills/recipes";
import { TOOLS } from "../src/data/skills/tools";
import { SPIRIT_PETS } from "../src/data/skills/milestones";
import { SKILL_DEFS } from "../src/data/skills/skillDefs";
import { MEDITATION_SPOTS, BLESSINGS } from "../src/data/skills/inner";
import { ELEMENTS } from "../src/data/cultivation/roots";
import { TECHNIQUES as ARTS } from "../src/data/gameData";
import { getNewItemArt, isLegacyItem } from "../src/data/itemIllustrations";
import type { MonsterDef } from "../src/types/martial";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");

/** Files already dropped in, as "category/id". */
const present = new Set<string>();
(function walk(dir: string) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (/\.(svg|webp|png|jpg)$/i.test(f.name)) present.add(path.relative(ART, p).replace(/\\/g, "/").replace(/\.[^.]+$/, ""));
  }
})(ART);

const done = (key: string) => (present.has(key) ? "✅" : "⬜");
const oneLine = (s: string) => s.replace(/\*/g, "").replace(/\s+/g, " ").trim();
const firstSentences = (s: string, n = 2) => oneLine(s).split(/(?<=[.!?])\s+/).slice(0, n).join(" ");

const KIND_LOOK: Record<MonsterDef["kind"], string> = {
  beast: "a spirit beast, natural anatomy with one uncanny feature",
  spirit: "a translucent spirit, drawn in thin wisps and pale washes",
  construct: "a made thing (puppet, golem, array-guardian), joints and seams visible",
  cultivator: "a rogue cultivator in robes, face half-hidden, holding a weapon or talisman",
  demon: "a demon, sharp angular silhouette, a little vermilion in the eyes or wounds",
  undead: "an undead creature, gaunt and tattered, ink bleeding at the edges",
  dragon: "a dragon or dragon-kin, long coiling body, scales suggested by brush hatching",
  celestial: "a celestial being, serene and vast, gold-leaf highlights",
};

const lines: string[] = [];
const out = (s = "") => lines.push(s);

// ----------------------------------------------------------------------------- style guide
out("# Art guide for *Sovereign of the Fated Dao*");
out();
out("This brief is for the illustrator. It covers the house style, where each file goes and what it must be called, and one prompt per picture.");
out("The game already shows a stand-in (an ink seal or glyph) wherever art is missing. **Save a file under the right name and it appears in the game. No code changes are needed.**");
out();
out("> This file is generated. To refresh it after new content or art: `npx tsx scripts/art-manifest.ts`. ✅ means the file already exists.");
out();
out("## 1. House style (use it in every prompt)");
out();
out("- **Look:** Chinese ink-wash painting (shuimo) on warm white rice paper.");
out("- **Colours:**");
out("  - mostly black ink in 3–4 greys, with confident brush strokes and dry-brush texture;");
out("  - two accent colours used sparingly: **vermilion** `#b4322a` and **gold** `#c9a227`, for eyes, blood, embers, gilding and stardust;");
out("  - jade `#3f7d63` only where the subject is jade or plant life.");
out("- **Mood:** elegant, a little eerie, never cartoonish. Think of a Song-dynasty scroll that has been touched by xianxia magic.");
out("- **Composition:** one clear subject with a strong silhouette that still reads at 34 px. Leave plenty of empty space and fade the edges into the paper.");
out("- **Do not include:**");
out("  - text, letters, seals or signatures (the game adds its own lettering);");
out("  - frames or borders;");
out("  - photographic or 3D rendering.");
out();
out("### Technical rules");
out("- **Format:** SVG is preferred. WebP or PNG is also accepted at 512×512 for square art and 1200×400 for banners.");
out("- **SVG:**");
out("  - set a `viewBox` (`0 0 512 512` for square art, `0 0 1200 400` for banners) with **no** fixed `width`/`height`;");
out("  - keep the background **transparent** (no paper rectangle: the game draws its own paper);");
out("  - no `<text>`, no external links or fonts, and no embedded raster images unless the format above is WebP/PNG;");
out("  - **avoid heavy SVG filters** (`feTurbulence`, large `feGaussianBlur`, `feDisplacementMap`), which make phones stutter. Fake ink texture with layered shapes, opacity and stroke variation instead;");
out("  - aim for **under 80 KB** per file (creatures and items) and under 150 KB (banners).");
out("- **File names:** lowercase, exactly the id given below, plus the extension (for example `bamboo_hollows_silver_kit.svg`).");
out();
out("## 2. Where files go");
out();
out("Every file goes under `src/art/gemini/`:");
out();
out("| Folder | What | Shape | Notes |");
out("|---|---|---|---|");
out("| `creatures/<id>.svg` | Hunting-grounds creatures | square | Shown in the fight scene, creature lists, the bestiary. **Face left** (toward the hero); feet/base on the lower edge. |");
out("| `zones/<id>.svg` | Hunting-ground banners | 3 : 1 | Shown across the top of an opened zone, cropped to the middle. A landscape, with no creatures in front. |");
out("| `gear/recipe/<id>.svg` | One specific piece of gear (e.g. a legendary) | square | Wins over the slot art for that piece. |");
out("| `gear/slot/<slot>.svg` | Generic art for a gear slot | square | Used by every piece in that slot that has no own art. |");
out("| `items/resource/<id>.svg` | Materials | square | |");
out("| `items/pill/<id>.svg` | Pills and elixirs | square | |");
out("| `items/scroll/<id>.svg` | Talismans and scrolls | square | |");
out("| `items/dish/<id>.svg` | Cooked dishes | square | |");
out("| `items/tool/<id>.svg` | Tools (pickaxes, sickles, hoes…) | square | |");
out("| `items/crop/<id>.svg` | Crops and herbs | square | |");
out("| `items/seed/<id>.svg` | Seeds (one per crop key; without one, the crop art is shown smaller) | square | |");
out("| `items/pet/<id>.svg` | Spirit pets | square | |");
out("| `skills/<id>.svg` | Life-skill icons (Character › Life, hunting styles) | square | An emblem of the craft (a tool, a gesture, an object), not a portrait. |");
out("| `techniques/<id>.svg` | Cultivation arts (Character › Arts) | square | An emblem of the art: a scroll, a symbol or an effect in its element’s colour. |");
out("| `spots/<id>.svg` | Meditation spots (Cultivate, Meditation) | square | A small landscape vignette of the place. |");
out("| `roots/<element>.svg` | Spirit roots (Cultivate › Path) | square | The element as a living root or seed of energy. |");
out("| `blessings/<id>.svg` | Dao Rites blessings (shrine) | square | A votive emblem: incense, a talisman, a sacred object. |");
out();
out("Square art is shown inside a rounded tile at 34–70 px, so keep the subject centred, with about 8% padding.");
out();

// ----------------------------------------------------------------------------- priorities
const creatures = ZONES.flatMap((z) => [...z.monsters, z.elite, z.boss].map((m) => ({ z, m })));
const creatureDone = creatures.filter(({ m }) => present.has(`creatures/${m.id}`)).length;
out("## 3. Order of work");
out();
out(`1. **Creatures** (${creatureDone}/${creatures.length} done). Each zone's guardian and elite first, then the rest zone by zone. These are the most visible.`);
out(`2. **Zone banners** (${ZONES.filter((z) => present.has(`zones/${z.id}`)).length}/${ZONES.length}).`);
out(`3. **Legendary artifacts** (${LEGENDARY_RECIPES.filter((r) => present.has(`gear/recipe/${r.id}`)).length}/${LEGENDARY_RECIPES.length}) and the **11 gear slots**.`);
out("4. **Items** that still show a glyph (marked *glyph* below).");
out("5. **Icons** (section 8): life skills, cultivation arts, meditation spots, spirit roots and blessings. They show an ink seal until their art exists.");
out();
out("### Prompt template");
out("```");
out("Chinese ink-wash painting on transparent background, black ink in a few greys with sparse vermilion and gold accents,");
out("confident brush strokes, dry-brush texture, elegant xianxia mood, strong silhouette, no text, no frame.");
out("Subject: <the line from the list below>");
out("Square 1:1, subject centred / facing left, simple SVG shapes, no heavy filters.");
out("```");
out();

// ----------------------------------------------------------------------------- creatures
out("## 4. Creatures");
ZONES.forEach((z, zi) => {
  out();
  out(`### ${zi + 1}. ${z.name} (${REALMS[z.realmIndex]?.name ?? `realm ${z.realmIndex}`})`);
  out();
  out(`*${oneLine(z.desc)}*`);
  out();
  for (const m of [...z.monsters, z.elite, z.boss]) {
    const role = m.rank === 10 ? " — **guardian**, make it grand" : m.rank === 9 ? " — **elite**, a bigger, scarred or crowned version" : "";
    out(`- ${done(`creatures/${m.id}`)} \`creatures/${m.id}\` — **${m.name}**, *${m.title}*${role}.`);
    out(`  ${KIND_LOOK[m.kind][0].toUpperCase()}${KIND_LOOK[m.kind].slice(1)}. ${firstSentences(m.lore[0])}`);
  }
});
out();

// ----------------------------------------------------------------------------- zones
out("## 5. Zone banners (3 : 1)");
out();
for (const z of ZONES) {
  out(`- ${done(`zones/${z.id}`)} \`zones/${z.id}\` — **${z.name}**: ${z.subtitle}. ${firstSentences(z.desc)}`);
}
out();

// ----------------------------------------------------------------------------- gear
out("## 6. Gear");
out();
out("### Slots (generic, used by every piece of that kind)");
for (const [slot, name] of Object.entries(SLOT_NAMES)) {
  out(`- ${done(`gear/slot/${slot}`)} \`gear/slot/${slot}\` — a cultivator's **${name.toLowerCase()}**, unadorned, spirit-touched.`);
}
out();
out("### Legendary artifacts (guardian drops)");
for (const r of LEGENDARY_RECIPES) {
  const z = ZONES.find((x) => r.id === `legendary_${x.id}`);
  const leg = z?.gear?.legendary;
  out(
    `- ${done(`gear/recipe/${r.id}`)} \`gear/recipe/${r.id}\` — **${r.name}** (${SLOT_NAMES[r.slot].toLowerCase()}, from ${z?.boss.name ?? "a guardian"}). ${leg ? firstSentences(leg.desc) : ""} Gold leaf and a faint vermilion glow.`
  );
}
out();
out("Zone gear sets (13 pieces each) use the slot art. If you want to give a whole set its own look, name the files `gear/recipe/<recipe id>` (the ids are in `src/data/martial/gearLines.ts`).");
out();

// ----------------------------------------------------------------------------- items
type Row = { key: string; name: string; desc?: string; hasArt: boolean };
const section = (title: string, folder: string, rows: Row[]) => {
  out(`### ${title}`);
  for (const r of rows) {
    const k = `items/${folder}/${r.key}`;
    const status = present.has(k) ? "✅" : r.hasArt ? "🖼️" : "⬜";
    out(`- ${status} \`${k}\` — **${r.name}**${r.desc ? `: ${firstSentences(r.desc, 1)}` : ""}${r.hasArt || present.has(k) ? "" : " *(glyph)*"}`);
  }
  out();
};
out("## 7. Items");
out();
out("🖼️ means the item has older painted art (redraw it only if you want everything in one style). ⬜ *(glyph)* means it shows a placeholder now.");
out();
const any = (x: unknown) => x as Record<string, string | undefined>;
section(
  "Materials",
  "resource",
  Object.values(RESOURCES).map((r) => ({ key: r.key, name: r.name, desc: r.desc, hasArt: isLegacyItem("res", r.key) || Boolean(getNewItemArt("res", r.key)) }))
);
section(
  "Pills and elixirs",
  "pill",
  PILLS.map((p) => ({ key: p.key, name: p.name, desc: p.desc, hasArt: isLegacyItem("pill", p.key) || Boolean(getNewItemArt("pill", p.key)) }))
);
section(
  "Talismans and scrolls",
  "scroll",
  SCROLL_RECIPES.map((s) => ({ key: s.key, name: s.name, desc: s.desc, hasArt: isLegacyItem("scroll", s.key) || Boolean(getNewItemArt("scroll", s.key)) }))
);
section("Dishes", "dish", DISHES.map((d) => ({ key: d.id, name: d.name, desc: any(d).desc, hasArt: Boolean(getNewItemArt("dish", d.id)) })));
section("Tools", "tool", TOOLS.map((t) => ({ key: t.id, name: t.name, desc: any(t).desc, hasArt: Boolean(getNewItemArt("tool", t.id)) })));
section(
  "Crops and herbs",
  "crop",
  Object.entries(CROPS).map(([key, c]) => ({ key, name: c.name, desc: c.desc, hasArt: ["grass", "lotus", "orchid"].includes(key) }))
);
section("Spirit pets", "pet", SPIRIT_PETS.map((p) => ({ key: p.id, name: p.name, desc: p.desc, hasArt: Boolean(getNewItemArt("pet", p.id)) })));
section(
  "Seeds (one per crop; without one the crop art is shown smaller)",
  "seed",
  Object.entries(CROPS).map(([key, c]) => ({ key, name: `${c.name} seed`, desc: c.desc, hasArt: false }))
);

// ----------------------------------------------------------------------------- icons
const iconSection = (title: string, folder: string, rows: { key: string; name: string; desc?: string }[]) => {
  const done = rows.filter((r) => present.has(`${folder}/${r.key}`)).length;
  out(`### ${title} (${done}/${rows.length})`);
  for (const r of rows) {
    const k = `${folder}/${r.key}`;
    out(`- ${present.has(k) ? "✅" : "⬜"} \`${k}\` — **${r.name}**${r.desc ? `: ${firstSentences(r.desc, 1)}` : ""}`);
  }
  out();
};
out("## 8. Icons");
out();
out("Small square emblems shown at 26–44 px in lists, so one bold, simple subject with lots of empty space. Same house style. Until a file exists the game shows an ink seal with a glyph.");
out();
iconSection("Life skills", "skills", Object.values(SKILL_DEFS).map((d) => ({ key: d.id, name: d.name, desc: d.blurb })));
iconSection("Cultivation arts", "techniques", ARTS.map((t) => ({ key: t.id, name: `${t.name} (${t.element})`, desc: t.desc })));
iconSection("Meditation spots", "spots", MEDITATION_SPOTS.map((sp) => ({ key: sp.id, name: sp.name, desc: sp.desc })));
iconSection("Spirit roots", "roots", Object.values(ELEMENTS).map((e) => ({ key: e.id, name: `${e.name} root`, desc: e.desc })));
iconSection("Dao Rites blessings", "blessings", BLESSINGS.map((b) => ({ key: b.id, name: b.name, desc: b.effectText })));

const file = path.join(ROOT, "docs/ART_GUIDE.md");
fs.writeFileSync(file, lines.join("\n"));
console.log(`Wrote ${path.relative(ROOT, file)}: ${creatures.length} creatures, ${ZONES.length} zones, ${present.size} files already in place.`);
