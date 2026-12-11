// Brief for Gemini: the campaign's Sons of Destiny (`invaders/<realm id>`), drawn in the realm duel over the realm's
// painting, plus inner-art blessings still without a picture (`blessings/<id>`). Writes
// docs/gemini-content/INVADERS_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/invaders-brief.ts [--zip <out.zip>]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { REALM_TARGETS } from "../src/data/gameData";
import { BLESSINGS } from "../src/data/skills/inner";

const ROOT = path.resolve(import.meta.dirname, "..");
const ART = path.join(ROOT, "src/art/gemini");
const has = (cat: string, id: string) => ["webp", "png", "jpg"].some((e) => fs.existsSync(path.join(ART, cat, `${id}.${e}`)));

/** What the story bible says each one looks like and is (docs/STORY_BIBLE.md §Sons of Destiny). */
const LOOK: Record<string, string> = {
  azure_mist_valley:
    "Early twenties, lean and proud, plain grey robe of an expelled disciple, an old black ring on his finger with a faint ghostly old man (Elder Mo) curling out of it like smoke. Heaven's luck as a soft gold shimmer about him.",
  crimson_lotus_gorge:
    "A handsome, easy-smiling wanderer in loose peach-and-white robes, a folding fan, peach blossoms drifting round him wherever he stands. Charming, a little too sure of himself.",
  jade_merchant_city:
    "A young master in rich but rumpled brocade, idle grin, one eye glowing faint jade (his treasure-appraising heavenly eye), coins and a jade token at his belt.",
  emerald_bamboo_sanctuary:
    "A serious young alchemist in green-and-white robes, sleeves bound back, a small bronze cauldron floating at his shoulder glowing with heavenly fire.",
  frostveil_domain:
    "A tall wandering swordsman in a weathered white cloak dusted with snow, long sword drawn, calm and solemn: the “destined consort” of the Snow Queen. Frost on his hair.",
  ashen_blade_wastes:
    "A broad, scarred warrior in ash-grey battle armour, a huge blade over his shoulder, the faint ghost of an ancient war-god's armour behind him. Embers in the air.",
  velvet_abyss_citadel:
    "A brooding young man with demon blood: dark violet robes, one arm marked with glowing red veins, small horns half-hidden in black hair, a black spear. Wronged and furious.",
  immortal_citadel:
    "The Upper Tribunal's enforcer: a gaunt, ageless man in crimson-and-white cardinal's robes with a tall hat, a jade tablet of judgment in his hand, cold eyes. Holy and frightening.",
  starfall_celestial_court:
    "An old grand astrologer in midnight-blue robes stitched with silver constellations, a long white beard, a bronze armillary sphere turning beside him, star charts in his sleeve.",
  crimson_eclipse_abyss:
    "Not one person: a host of pale, half-real echoes of the old Sons of Destiny marching as one, red eclipse light behind them, their outlines doubling like a smudged brushstroke. Read as a single group silhouette.",
};

const BLESSING_LOOK: Record<string, string> = {
  hearth_of_ancestors: "A warm ancestral hearth: a bronze brazier-stove with ancestral tablets behind its glow, smoke curling into the shape of family faces.",
};

function build() {
  const invaders = REALM_TARGETS.filter((t) => !has("invaders", t.id));
  const blessings = BLESSINGS.filter((a) => !has("blessings", a.id));
  const lines: string[] = [];
  lines.push(`# Gemini brief: the Sons of Destiny (${invaders.length}) and a blessing (${blessings.length})`, "");
  lines.push(
    "Hello Gemini! This is a standalone brief. Please send your work back as a zip with the folder layout under",
    "“What to deliver”.",
    "",
    "> Generated from the game data by `scripts/invaders-brief.ts`; ids are exact. Pictures that already exist are not listed.",
    "",
    "## Part A: the Sons of Destiny",
    "Each realm the player conquers is held by a **Son of Destiny**: a hero the Heavenly Script has written to win, with",
    "luck pouring off him. The player (Mo Xuanye, the black-robed ‘villain’ of the Script; see `references/hero.webp`)",
    "duels him for the realm. Today the duel shows an ink silhouette; please paint each one.",
    "",
    "- **Format:** like the creature references: **square 1024 × 1024**, the whole figure, **facing left** (towards the",
    "  hero), feet near the lower edge, **transparent background**. He stands over the realm's painting in the duel, so",
    "  no scenery of his own; a little of his aura (petals, frost, embers) may drift round him.",
    "- **Style:** the game's hand-painted Chinese ink-and-watercolour (guofeng) look, the same hand as the companion",
    "  figures and creatures in `references/`. Heroic and handsome in the Script's way, but each a clear individual.",
    "  Must still read at about 120 px: a strong silhouette.",
    "",
    "| File | Name | Realm | Look | Story |",
    "|---|---|---|---|---|",
    ...invaders.map(
      (t) => `| \`invaders/${t.id}.webp\` | **${t.enemyName}**, ${t.enemyTitle} | ${t.name} | ${LOOK[t.id] ?? ""} | ${t.miniStory.replace(/\|/g, "/")} |`,
    ),
    "",
  );
  if (blessings.length) {
    lines.push(
      "## Part B: inner-art blessings",
      "Blessings are the inner arts the player keeps burning at the Shrine; each shows as a **cut-out emblem** like the",
      "existing ones in `references/blessings/`: square 1024 × 1024, transparent background, one object or emblem, no text.",
      "",
      ...blessings.map((a) => `- \`blessings/${a.id}.webp\`: **${a.name}** (${a.glyph}). ${a.effectText}. ${BLESSING_LOOK[a.id] ?? ""}`),
      "",
    );
  }
  lines.push("## What to deliver", "```", "invaders/<realm id>.webp   (Part A)", ...(blessings.length ? ["blessings/<id>.webp        (Part B)"] : []), "```", "");
  return { md: lines.join("\n"), invaders, blessings };
}

const { md, invaders, blessings } = build();
const out = path.join(ROOT, "docs/gemini-content/INVADERS_BRIEF.md");
fs.writeFileSync(out, md);
console.log(`INVADERS_BRIEF.md: ${invaders.length} invaders, ${blessings.length} blessings missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "invbrief-"));
  fs.copyFileSync(out, path.join(tmp, "INVADERS_BRIEF.md"));
  const refs = path.join(tmp, "references");
  fs.mkdirSync(path.join(refs, "blessings"), { recursive: true });
  const heroDir = path.join(ART, "hero");
  const hero = ["hero_goldencore_sovereign.webp"].find((f) => fs.existsSync(path.join(heroDir, f)));
  if (hero) fs.copyFileSync(path.join(heroDir, hero), path.join(refs, "hero" + path.extname(hero)));
  for (const f of fs.readdirSync(path.join(ART, "creatures")).filter((f) => f.endsWith(".webp")).slice(0, 3)) fs.copyFileSync(path.join(ART, "creatures", f), path.join(refs, f));
  for (const f of fs.readdirSync(path.join(ART, "blessings")).filter((f) => f.endsWith(".webp")).slice(0, 3)) fs.copyFileSync(path.join(ART, "blessings", f), path.join(refs, "blessings", f));
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
