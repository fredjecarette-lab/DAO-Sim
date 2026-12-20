// Brief for Gemini: the campaign's Sons of Destiny (`invaders/<realm id>`), drawn in the realm duel over the realm's
// painting, plus inner-art blessings still without a picture (`blessings/<id>`). Writes
// docs/gemini-content/INVADERS_BRIEF.md; lists only what's still missing.
//   npx tsx scripts/invaders-brief.ts [--zip <out.zip>] [--redraw <id,id,…>]
// --redraw asks again for Sons already painted (e.g. ones that came out looking like the player), with their old
// picture and the player's in the references, and what must set each apart.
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

/** For a redraw: what sets each one apart from the player (long black hair in a topknot, young fine face, white-and-green or black robes). */
const UNLIKE: Record<string, string> = {
  azure_mist_valley:
    "Hair cut short to the jaw and tied back roughly with a grey cord, no topknot, no crown; a broad, open, boyish face with heavy brows and a stubborn jaw; sun-browned skin; a patched, too-short grey robe and straw sandals. Shorter and stockier than the player.",
  crimson_lotus_gorge:
    "Light chestnut-brown hair, loose and wavy to the shoulders under a wide flower-pinned gauze hat; a round, dimpled, laughing face; a slimmer, softer build; peach and rose silks worn open at the collar.",
  jade_merchant_city:
    "Plump-cheeked and heavier set, hair in two short buns with jade pins, a thin moustache, a rich crimson-and-gold merchant's brocade (no green robe), a jade abacus in hand, one eye glowing jade.",
  emerald_bamboo_sanctuary:
    "Close-cropped hair under a square dark scholar's cap, round wire spectacles of polished crystal, a narrow earnest face; ochre-brown and saffron alchemist's robes with soot on the sleeves (no green or white); a bronze cauldron at his shoulder. Must not resemble the player at all.",
  frostveil_domain:
    "Older, about thirty-five, very tall and broad, silver-white hair cropped short, a short frosted beard, a weathered square face with a scar across the nose; a heavy grey fur-lined travelling cloak over dark blue armour.",
};

const BLESSING_LOOK: Record<string, string> = {
  hearth_of_ancestors: "A warm ancestral hearth: a bronze brazier-stove with ancestral tablets behind its glow, smoke curling into the shape of family faces.",
};

const ri = process.argv.indexOf("--redraw");
const REDRAW = ri > 0 ? process.argv[ri + 1].split(",").map((x) => x.trim()).filter(Boolean) : [];

function build() {
  const invaders = REALM_TARGETS.filter((t) => !has("invaders", t.id) || REDRAW.includes(t.id));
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
      (t) =>
        `| \`invaders/${t.id}.webp\` | **${t.enemyName}**, ${t.enemyTitle} | ${t.name} | ${REDRAW.includes(t.id) && UNLIKE[t.id] ? `${UNLIKE[t.id]} ${LOOK[t.id] ?? ""}` : (LOOK[t.id] ?? "")} | ${t.miniStory.replace(/\|/g, "/")} |`,
    ),
    "",
  );
  if (REDRAW.length) {
    lines.push(
      "### Redraws: they must not look like the player",
      `These came out looking like the player himself (${REDRAW.map((id) => `\`${id}\``).join(", ")}): the same long black hair in a topknot, the`,
      "same young fine-boned face, even his white-and-green robes. In the duel they stand facing him, so the player could",
      "not tell who was who. `references/hero_*.webp` shows the player; `references/old/<realm id>.webp` shows each old",
      "picture **not** to repeat. Give each a different hair colour or cut, face shape, age and build, and a palette of his",
      "own (the Look column starts with what sets him apart). None of them wears a topknot, long straight black hair, or",
      "white-and-green robes.",
      "",
    );
  }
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
const NAME = REDRAW.length ? "INVADERS_REDRAW_BRIEF.md" : "INVADERS_BRIEF.md";
const out = path.join(ROOT, "docs/gemini-content", NAME);
fs.writeFileSync(out, md);
console.log(`${NAME}: ${invaders.length} invaders, ${blessings.length} blessings missing`);

const zi = process.argv.indexOf("--zip");
if (zi > 0) {
  const zip = path.resolve(process.argv[zi + 1]);
  const tmp = fs.mkdtempSync(path.join(path.dirname(zip), "invbrief-"));
  fs.copyFileSync(out, path.join(tmp, NAME));
  const refs = path.join(tmp, "references");
  fs.mkdirSync(path.join(refs, "blessings"), { recursive: true });
  const heroDir = path.join(ART, "hero");
  const hero = ["hero_goldencore_sovereign.webp"].find((f) => fs.existsSync(path.join(heroDir, f)));
  if (hero) fs.copyFileSync(path.join(heroDir, hero), path.join(refs, "hero" + path.extname(hero)));
  if (REDRAW.length) {
    fs.mkdirSync(path.join(refs, "old"), { recursive: true });
    const fig = path.join(ART, "figures/hero/ready.webp");
    if (fs.existsSync(fig)) fs.copyFileSync(fig, path.join(refs, "hero_figure.webp"));
    if (hero) fs.copyFileSync(path.join(heroDir, hero), path.join(refs, "hero_portrait" + path.extname(hero)));
    for (const id of REDRAW) if (has("invaders", id)) fs.copyFileSync(path.join(ART, "invaders", `${id}.webp`), path.join(refs, "old", `${id}.webp`));
  }
  for (const f of fs.readdirSync(path.join(ART, "creatures")).filter((f) => f.endsWith(".webp")).slice(0, 3)) fs.copyFileSync(path.join(ART, "creatures", f), path.join(refs, f));
  for (const f of fs.readdirSync(path.join(ART, "blessings")).filter((f) => f.endsWith(".webp")).slice(0, 3)) fs.copyFileSync(path.join(ART, "blessings", f), path.join(refs, "blessings", f));
  fs.rmSync(zip, { force: true });
  execFileSync("zip", ["-qr", zip, "."], { cwd: tmp });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`zip: ${zip}`);
}
