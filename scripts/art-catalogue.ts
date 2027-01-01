// Every drop-in picture slot the game knows: category → the ids that the code looks up with
// artFor(category, id) (src/data/artRegistry.ts). Used by scripts/art-intake.ts to check a
// Gemini zip (misnamed or unknown files) and to report what is still missing.
//
//   npx tsx scripts/art-catalogue.ts            prints coverage per category
//   npx tsx scripts/art-catalogue.ts --missing  also lists the missing ids

import { SOFT_ART } from "../src/data/softArt";
import { KEEPSAKE_OBJECTS } from "../src/game/taleKeepsake";
import { STORY_HEIRLOOMS } from "../src/data/storyHeirlooms";
import { TRAIL_TREASURES } from "../src/data/trails/riddles";
import { CONCORD_SCENES } from "../src/data/concord";
import { CONCORD_PAIRS, coupleArtIds, couples } from "../src/game/couples";
import { playKeys } from "../src/game/realmHall";
import { WORK_TOGETHER } from "../src/data/companions/workTogether";
import { OUTFITS, OUTFIT_PIECES, outfitArtId } from "../src/data/skills/outfits";
import { TROPHIES } from "../src/data/collection";
import { GUARDIAN_CUBS } from "../src/data/martial/guardianMarks";
import { DAO_KEYSTONES, DAO_SKILLS, MAIDEN_QUESTLINES } from "../src/data/skillsAndQuests";
import { KEPT_ART, companionArtIds } from "../src/data/companionWardrobe";
import { HERO_SCENE_SKILLS, heroRestId, heroYieldId } from "../src/data/workPoses";
import { BRANCHES } from "../src/data/daoBranches";
import { HANGOUTS } from "../src/game/livingTogether";
import { TRIBULATIONS } from "../src/data/cultivation/tribulations";
import { TRAIL_TIERS } from "../src/game/trails";
import { WALK_TIDBITS } from "../src/data/walkTidbits";
import { UNWRITTEN } from "../src/data/unwritten";
import { UNWRITTEN_NIGHTS } from "../src/data/unwrittenNights";
import { HALL_ASCENT } from "../src/data/hallAscent";
import { UNDERTAKINGS } from "../src/data/undertakings";
import { TIES } from "../src/data/ties";
import { REALM_HALLS } from "../src/data/realmHalls";
import { ASCENT_REALMS } from "../src/data/cultivation/ascent";
import { regaliaArtId } from "../src/data/martial/regalia";
import fs from "node:fs";
import path from "node:path";
// The game data first: the roster and the dreams reach it through a cycle that only resolves in this order.
import "../src/data/gameData";
import { createFullCompanionRoster } from "../src/data/companionsRoster";
import { getCompanionMilestones } from "../src/data/guidedDialogue";
import { JOINT_SCENES } from "../src/data/companions/jointScenes";
import { ZONES } from "../src/data/martial/zones";
import { MAIN_STORY_CHAPTERS } from "../src/data/mainStory";
import { RESOURCES, FORGE_RECIPES, SCROLL_RECIPES, GATHERING_NODES } from "../src/data/craftingData";
import { SKILL_DEFS } from "../src/data/skills/skillDefs";
import { CROP_DEFS } from "../src/data/skills/farming";
import { SPIRIT_PETS } from "../src/data/skills/milestones";
import { WEDDING_LINES } from "../src/data/household";
import { DOMAIN_COURTS } from "../src/data/domains";
import { DREAMS } from "../src/data/dreams";
import { BOOK_PLATES, CHRONICLE_PLATES, bookPlateId, chroniclePlateId } from "../src/data/bookArt";
import { REALM_MAIDENS } from "../src/data/throne/offices";
import { getCompanionPack } from "../src/data/companions";
import { DISHES } from "../src/data/skills/recipes";
import { TOOLS } from "../src/data/skills/tools";
import { MEDITATION_SPOTS, BLESSINGS } from "../src/data/skills/inner";
import { PILLS, TECHNIQUES, REALM_TARGETS } from "../src/data/gameData";
import { EXPEDITIONS } from "../src/data/expeditions";
import { CITIES } from "../src/data/worldData";
import { VENTURES } from "../src/data/patronage/ventures";
import { OFFICES } from "../src/data/throne/offices";
import { PETITIONS as AUDIENCE_PETITIONS } from "../src/data/throne/petitions";
import { TROUBLE_OWN_PAINTING } from "../src/data/patronage/ventureArtFocus";
import { TROUBLE_TYPES } from "../src/types/patronage";
import { ELEMENTS } from "../src/data/cultivation/roots";
import { tableSeatIds } from "../src/data/tableSeats";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
export const ART_DIR = path.join(ROOT, "src/art/gemini");

const MINIGAMES = [
  "cultivate", "craft", "garden", "build", "tribulation", "mine", "chop", "forage",
  "fish", "hunt", "breath", "comprehend", "tribFire", "tribWind",
];
const WEAPON_TYPES = ["sword", "saber", "halberd", "glaive", "fan", "brush", "flyingsword"];
// The sect map ("sect"), plus one painting per sect style (sect_<style>, see SectStyleId), looked up first.
const SECT_STYLES = ["sect", "sect_inkwash", "sect_azure", "sect_crimson", "sect_imperial"];

/** The Sovereign's Wardrobe (docs/gemini-content/WARDROBE_BRIEF.md): hero_<outfit>_<stance>. */
export const WARDROBE_OUTFITS = [
  "jade", "marshal", "snow", "obsidian", "monarch",
  "farmer", "angler", "alchemist", "forgemaster", "pathfinder", "warden", "host", "homesilk",
  "vow", "brother", "goldencore", "nascent", "tribulation", "saintmask", "reborn",
];
/** The Sovereign's fighting figures (one outfit), and the pieces the scenes need. */
export const FIGURE_HERO_POSES = ["ready", "walk", "hurt", "blade_strike", "flyingsword_cast", "flyingsword_sword", "spellcraft_cast"];
export const FIGURE_GATHER_POSES = [
  "mining_raise", "mining_strike", "logging_raise", "logging_strike", "foraging_reach", "foraging_gather",
  "fishing_cast", "fishing_reel", "hunting_set", "hunting_wait",
  // The crafting scenes (components/skills/CraftStage.tsx): wind-up and the action at each station.
  "cooking_stir", "cooking_toss", "alchemy_channel", "alchemy_tend", "forging_raise", "forging_strike",
  "scribing_dip", "scribing_write", "tempering_stance", "tempering_strike",
  // The Herb Terrace (components/sect/GardenStage.tsx) when you tend the beds yourself.
  "farming_tend",
];
/** Petitioners' cut-out figures for the Throne Audience (petitioners/<figure>, docs/gemini-content/THRONE_BRIEF.md). */
export const PETITIONER_FIGURES = ["farmer_elder", "merchant", "widow", "soldier", "monk", "scholar", "bandit", "demon_envoy", "righteous_envoy", "child"];
/** Every main talk (t01…t10) and every married-life talk (life01…life10) can have its own CG; the dialogue screen
 *  shows artFor("talks", <talk id>) while the talk plays. */
export const KEY_TALKS = [...Array(10)].flatMap((_, i) => [`t${String(i + 1).padStart(2, "0")}`, `life${String(i + 1).padStart(2, "0")}`]);
export const WARDROBE_STANCES = ["sovereign", "blade", "ascend", "tea", "ease"];

const uniq = (xs: string[]) => [...new Set(xs.filter(Boolean))];

export const WALK_LAYERS = ["sky", "far", "mid", "near", "fore"];

export function buildCatalogue(): Record<string, string[]> {
  const cat = catalogueSlots();
  // Earlier paintings kept beside their redraws, each with a place of its own (companionWardrobe.ts KEPT_ART).
  for (const [c, ids] of Object.entries(KEPT_ART)) cat[c] = [...(cat[c] ?? []), ...ids];
  return cat;
}

function catalogueSlots(): Record<string, string[]> {
  const roster = createFullCompanionRoster();
  return {
    // The Spirit Walk's ink strip, and each region's own (seen on the road there): docs/gemini-content/WALK_BRIEF.md.
    walk: ["sky", "far", "mid", "near", "fore", ...ZONES.flatMap((z) => WALK_LAYERS.map((l) => `${z.id}_${l}`))],
    // The Walk's roads (game/walkEngine.ts): two waypoints and two steles per region, a painting of each companion on
    // the road with you (li together), and what they give you at 1,000 li.
    roads: ZONES.flatMap((z) => [`${z.id}_1`, `${z.id}_2`]),
    steles: ZONES.flatMap((z) => [`${z.id}_0`, `${z.id}_1`]),
    together: roster.map((c) => c.id),
    roadgifts: roster.map((c) => c.id),
    // A painting for each companion's own walk stories (data/walkTidbits): WALK_STORIES_BRIEF.md.
    walkstories: Object.values(WALK_TIDBITS).flat().map((t) => t.id),
    // The Unwritten (game/unwritten.ts): Choosing and the violet thread, per companion: UNWRITTEN_BRIEF.md.
    unwritten: Object.keys(UNWRITTEN).flatMap((id) => [`${id}_3`, id]),
    maps: ["world", ...SECT_STYLES],
    cultivation: ["meridian_body"],
    minigames: MINIGAMES,
    "minigames/garden": ["weed", "dry", "ripe", "done"],
    creatures: uniq(ZONES.flatMap((z) => [...z.monsters, z.elite, z.boss].filter(Boolean).map((m) => m.id))),
    zones: uniq(ZONES.map((z) => z.id)),
    // Places (docs/gemini-content/PLACES_BRIEF.md): painted 16:9 landscapes. Gathering spots have no
    // picture of their own: they lie in the regions (zones), see src/data/regions.ts.
    expeditions: EXPEDITIONS.map((e) => e.id),
    cities: CITIES.map((c) => c.id),
    domains: REALM_TARGETS.map((r) => r.id),
    // Each realm's invader, the foe of its campaign (CombatPanel), cut out like a creature.
    invaders: REALM_TARGETS.map((r) => r.id),
    // The little beast a guardian leaves behind (Character › Pets, Collection Log), cut out like a creature.
    cubs: GUARDIAN_CUBS.map((c) => c.zoneId),
    // A campaign's three stages, the full-screen backdrop of each turn (world/CampaignScene.tsx; CAMPAIGN_BRIEF.md): 9:16.
    campaign: REALM_TARGETS.flatMap((r) => [1, 2, 3].map((n) => `${r.id}_${n}`)),
    // A realm sovereign sworn to you (OathScene's Sworn ceremony; SWORN_BRIEF.md): 9:16, full screen.
    sworn: MAIDEN_QUESTLINES.map((q) => q.companionId),
    // A sect hall's later looks, Lv.7 and Lv.10 (data/hallAscent.ts; HALLS_BRIEF.md): 16:9, banner and stage-up moment.
    halls: Object.keys(HALL_ASCENT).flatMap((id) => [`${id}_3`, `${id}_4`]),
    // The Forge's Refinery (forge/RefinePanel.tsx; REFINE_BRIEF.md): the anvil's painting (16:9) and its arts' icons.
    refinery: ["bench"],
    // The Ascent (cultivation/AscentPage.tsx; ASCENT_BRIEF.md): the summit header (16:9) and an emblem per realm (square).
    ascent: ["summit", ...ASCENT_REALMS.map((r) => r.id)],
    // A realm maiden's hall (world/RealmHall.tsx; REALM_HALLS_BRIEF.md): its rooms, full-screen 9:16 backdrops, and
    // the five places of her realm, 16:9.
    realmhall: REALM_HALLS.flatMap((h) => ["hall", "throne", "chamber", "treasury", "market"].map((r) => `${h.realmId}_${r}`)),
    // What you made with each companion (data/undertakings; UNDERTAKINGS_BRIEF.md): 16:9.
    undertakings: UNDERTAKINGS.map((u) => u.id),
    // What a story between your people leaves standing in the sect (data/ties; TIES_BRIEF.md): 16:9.
    ties: TIES.map((t) => t.id),
    // The realm maidens seated at the game table (table/SeatedFigure.tsx; TABLE_FIGURES_BRIEF.md): cut out.
    tablefigures: REALM_HALLS.flatMap((h) => tableSeatIds(h.companionId)),
    realmplaces: REALM_HALLS.flatMap((h) => h.places.map((p) => `${h.realmId}_${p.id}`)),
    // Her portraits of her realm, found there (game/realmHall.ts hallPortraits): 4:5.
    // Her nights in her realm (data/realmNights): two paintings per night, 3:4.
    realmnights: REALM_HALLS.flatMap((h) => ["robe", "silk", "couture", "mirror"].flatMap((n) => ["front", "back"].map((v) => `${h.companionId}_${n}_${v}`))),
    // Each woman's Unwritten night (data/unwrittenNights; game/unwrittenNights.ts): two oil paintings, mostly 3:4.
    unwrittennights: Object.keys(UNWRITTEN_NIGHTS).flatMap((id) => ["front", "back"].map((v) => `${id}_${v}`)),
    realmportraits: REALM_HALLS.flatMap((h) => [...h.places.map((p) => p.id), "regalia", "secret", ...playKeys(h.companionId)].map((k) => `${h.companionId}_${k}`)),
    // The Concord of Thrones (data/concord; game/concord.ts): its painted scenes, 4:3 (the court 16:9 and 3:4).
    concord: CONCORD_SCENES.filter((s) => !s.id.startsWith("couple_")).map((s) => s.id),
    // Two companions together (game/couples.ts; COUPLES_BRIEF.md): an oil painting per recognised pair, 4:3 like the
    // Concord's duos; `_2`, `_3` and the pairs the Concord painted are welcome extras (OPTIONAL_ART: never counted).
    couples: couples().flatMap((c) => coupleArtIds(c.key)),
    refine: ["anvil", "temper", "reforge", "raise", "fuse", "pass", "smelt", "breakdown"],
    // Icons that stood as seals (scripts/icons-brief.ts; cut-out squares through ArtSeal): the Dao Tree's branches,
    // nodes and keystones; pastimes with a companion; tribulations; treasure-trail slips; Spirit Walk encounters.
    dao: [...BRANCHES.map((b) => `branch_${b.key}`), ...DAO_SKILLS.map((d) => d.id), ...DAO_KEYSTONES.map((k) => k.id)],
    pastimes: HANGOUTS.map((h) => h.id),
    tribulations: Object.keys(TRIBULATIONS),
    trails: [...TRAIL_TIERS],
    encounters: ["companion", "stele", "forage", "skirmish", "omen"],
    // The main story: one painting per chapter (story scroll, chapter title card, Chronicle).
    chapters: MAIN_STORY_CHAPTERS.map((c) => c.id),
    // Key moments of the tale (components/story/storyShared.ts storyArt): every scene with a stance choice and
    // each chapter's finale, 16:9.
    // (and, since the story-led tale, every scene that opens a part of the game: its place as the scene sees it).
    story: MAIN_STORY_CHAPTERS.flatMap((c) => c.beats.filter((b, i) => b.choices?.length || b.opens?.length || i === c.beats.length - 1).map((b) => b.id)),
    // Cut-out figures for the hunting and gathering scenes (docs/gemini-content/FIGURES_BRIEF.md): full
    // figures on a transparent background, side view, all on one 4:5 canvas with the feet on one line.
    "figures/hero": FIGURE_HERO_POSES,
    "figures/companions": roster.map((c) => c.id),
    "figures/gather": [...FIGURE_GATHER_POSES, ...HERO_SCENE_SKILLS.flatMap((k) => [heroRestId(k), heroYieldId(k)])],
    // A companion at their own craft (data/workPoses.ts): wind-up _1 and action _2, cut out like the Sovereign's.
    "figures/work": roster.filter((c) => WORK_TOGETHER[c.id]).flatMap((c) => [`${c.id}_1`, `${c.id}_2`]),
    // Painted props for the gathering and crafting scenes (docs/gemini-content/PROPS_BRIEF.md): the rock you mine,
    // the tree you fell, the herb patch you pick (by the spot's main yield), the snare; and the craft stations.
    "props/gather": uniq([...GATHERING_NODES.filter((n) => n.skill === "mining" || n.skill === "logging" || n.skill === "foraging").map((n) => n.primaryDrop.key), "snare"]),
    "props/craft": ["alchemy", "cooking", "forge", "scribe"],
    milestones: uniq(roster.flatMap((c) => getCompanionMilestones(c).map((m) => m.id))),
    // Her tale's four chapters (components/companions/taleArt.ts): <id>_1…4, 16:9 like the bond scenes.
    // The turning-point talks in the dialogue screen (her first real talk, the middle one, the last), 4:5.
    talks: roster.flatMap((c) => KEY_TALKS.map((t) => `${c.id}_${t}`)),
    tale: [
      ...roster.flatMap((c) => (getCompanionPack(c.id)?.bondQuest?.steps ?? []).map((_, i) => `${c.id}_${i + 1}`)),
      // A sovereign's court tale (components/companions/taleArt.ts courtTaleArt): <id>_court1…3, 16:9.
      ...MAIDEN_QUESTLINES.flatMap((q) => q.steps.map((_, i) => `${q.companionId}_court${i + 1}`)),
    ],
    // More looks (data/companionWardrobe.ts, COMPANION_ART_BRIEF.md): outfits (3:4), boudoir portraits (3:4), nights (4:5).
    ...companionArtIds(roster),
    joint: uniq(JOINT_SCENES.map((j) => j.id)),
    // A bride's four great moments (docs/gemini-content/WEDDINGS_BRIEF.md): proposal (a realm sovereign's pact),
    // wedding, wedding night, morning after; 4:5 portrait.
    // A woman's dream (data/dreams, docs/gemini-content/DREAMS_BRIEF.md), 4:5 portrait: <id> the day it comes
    // true, <id>_told the evening she tells it, <id>_ch1…5 its chapters.
    dreams: Object.keys(DREAMS).flatMap((id) => [id, `${id}_told`, ...[1, 2, 3, 4, 5].map((n) => `${id}_ch${n}`)]),
    weddings: uniq([...Object.keys(WEDDING_LINES), ...DOMAIN_COURTS.map((d) => d.companionId)]).flatMap((id) =>
      ["proposal", "wedding", "night", "morning"].map((s) => `${id}_${s}`),
    ),
    // The books' own paintings (data/bookArt, docs/gemini-content/BOOKS_BRIEF.md), 9:16: <companion>_<n> in her
    // book, chronicle_<id> in the Chronicle; and the painted pages of the themed books (bookpages/<book>, _dark).
    books: [
      ...Object.entries(BOOK_PLATES).flatMap(([id, ps]) => ps.map((p) => bookPlateId(id, p.n))),
      ...CHRONICLE_PLATES.map((p) => chroniclePlateId(p)),
    ],
    bookpages: [...REALM_MAIDENS, "chronicle"].flatMap((id) => [id, `${id}_dark`]),
    // Gathering moments (data/gatheringLore.ts): one event painting per region, by zone id (16:9).
    moments: ZONES.map((z) => z.id),
    // Court patronage (data/patronage, docs/gemini-content/VENTURES_BRIEF.md): each venture, and one picture per
    // kind of trouble shared by every venture (16:9).
    ventures: [
      ...VENTURES.map((v) => v.companionId),
      ...TROUBLE_TYPES.map((t) => `trouble_${t}`),
      ...TROUBLE_OWN_PAINTING.map((id) => `trouble_${id}`),
    ],
    // The Throne Audience (game/throne.ts, docs/gemini-content/THRONE_BRIEF.md): the hall and the appointment rite
    // (16:9), a cut-out seal per office, a cut-out full figure per kind of petitioner, and a painting for a case.
    throne: ["hall", "hall_empress", "hall_realms", "conclave", "seal_rite"],
    seals: OFFICES.map((o) => o.id),
    petitioners: uniq([...PETITIONER_FIGURES, ...AUDIENCE_PETITIONS.map((p) => p.petitioner.figure)]),
    audience: AUDIENCE_PETITIONS.map((p) => p.id),
    // Skilling outfits (data/skills/outfits.ts, docs/gemini-content/OUTFITS_BRIEF.md): one cut-out per piece.
    outfits: OUTFITS.flatMap((o) => OUTFIT_PIECES.map((p) => outfitArtId(o.skill, p))),
    // Collection Log keepsakes (data/collection, docs/gemini-content/TROPHIES_BRIEF.md): one cut-out per creature.
    trophies: Object.keys(TROPHIES),
    // Made together (data/companions/workTogether*.ts): the keepsake you make with each companion, a cut-out.
    keepsakes: [...Object.keys(WORK_TOGETHER), ...roster.map((c) => `lantern_${c.id}`)],
    // The seasons (game/seasons.ts, docs/gemini-content/SEASONS_BRIEF.md): the Abode in each season, and each
    // companion's Lantern Festival painting.
    seasons: ["winter", "spring", "summer", "autumn"],
    lantern: roster.map((c) => c.id),
    // Treasure trails' casket treasures (data/trails/riddles.ts): one cut-out each.
    treasures: TRAIL_TREASURES.map((t) => t.id),
    "gear/slot": uniq(FORGE_RECIPES.map((r) => r.slot)),
    "gear/type": WEAPON_TYPES,
    "gear/recipe": uniq([
      ...FORGE_RECIPES.map((r) => (r.regaliaOf ? regaliaArtId(r.id) : r.id)),
      // Named pieces with a picture of their own (game/gearArt.ts): tale and court keepsakes, chapter heirlooms.
      ...(["tale", "court"] as const).flatMap((src) => Object.keys(KEEPSAKE_OBJECTS[src]).map((id) => `keepsake_${src}_${id}`)),
      ...Object.keys(STORY_HEIRLOOMS).map((id) => `heirloom_${id}`),
    ]),
    "items/resource": Object.keys(RESOURCES),
    "items/crop": Object.keys(CROP_DEFS),
    "items/seed": Object.keys(CROP_DEFS),
    "items/pet": SPIRIT_PETS.map((p) => p.id),
    "items/dish": DISHES.map((d) => d.id),
    "items/tool": TOOLS.map((t) => t.id),
    "items/pill": PILLS.map((p) => p.key),
    "items/scroll": SCROLL_RECIPES.map((r) => r.key),
    skills: Object.keys(SKILL_DEFS),
    spots: MEDITATION_SPOTS.map((s) => s.id),
    blessings: BLESSINGS.map((b) => b.id),
    techniques: TECHNIQUES.map((t) => t.id),
    roots: Object.keys(ELEMENTS),
    hero: WARDROBE_OUTFITS.flatMap((o) => WARDROBE_STANCES.map((s) => `hero_${o}_${s}`)),
  };
}

/** Ids drawn with a founding picture from src/assets/images (itemIllustrations.ts, the first five robes in gameData.ts),
 *  not missing though no drop-in exists: the three founding herbs, two pills, the five first robes' three stances. */
export const FOUNDING_ART: Record<string, string[]> = {
  "items/crop": ["grass", "lotus", "orchid"],
  "items/seed": ["grass", "lotus", "orchid"],
  "items/pill": ["demonPill", "lotusIncense"],
  hero: ["jade", "marshal", "snow", "obsidian", "monarch"].flatMap((o) => ["sovereign", "blade", "ascend"].map((s) => `hero_${o}_${s}`)),
};

/** Paintings thrown out for good, not to be asked for again: their place shows nothing, as a talk without a CG does
 *  (owner, Dec 2026: “just throw it out, no point in replacing”). Counted as done by every brief. */
export const RETIRED_ART = new Set<string>([
  "talks/mingyue_t05", // three hands on the pipa
  "talks/zhaolinyu_life05", // big head, small body (owner, Dec 2026: “I think we have enough art anyway”)
]);

/** Slots that take a picture if one comes but are never asked for as missing: a pair's second and third painting, and
 *  the pairs the Concord already painted. */
export const OPTIONAL_ART = (cat: string, id: string): boolean => cat === "couples" && (/_\d$/.test(id) || id in CONCORD_PAIRS);

/** Ids that already have a picture (or are retired), per category. */
export function existingArt(): Map<string, Set<string>> {
  const out = new Map<string, Set<string>>();
  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (/\.(svg|webp|png|jpe?g)$/i.test(e.name)) {
        const rel = path.relative(ART_DIR, p).replace(/\\/g, "/");
        const cat = path.posix.dirname(rel);
        const id = path.posix.basename(rel).replace(/\.[^.]+$/, "");
        // Saved small and stretched up (src/data/softArt.ts): the game hides it, so the briefs ask for it again.
        if (SOFT_ART.has(`${cat}/${id}`)) continue;
        if (!out.has(cat)) out.set(cat, new Set());
        out.get(cat)!.add(id);
      }
    }
  };
  walk(ART_DIR);
  for (const key of RETIRED_ART) {
    const cut = key.lastIndexOf("/");
    const cat = key.slice(0, cut);
    if (!out.has(cat)) out.set(cat, new Set());
    out.get(cat)!.add(key.slice(cut + 1));
  }
  return out;
}

if (process.argv[1] && /art-catalogue\.ts$/.test(process.argv[1])) {
  const cat = buildCatalogue();
  const have = existingArt();
  const showMissing = process.argv.includes("--missing");
  let total = 0;
  let done = 0;
  for (const [c, all] of Object.entries(cat)) {
    const painted = (id: string) => have.get(c)?.has(id) || FOUNDING_ART[c]?.includes(id);
    const ids = all.filter((id) => painted(id) || !OPTIONAL_ART(c, id));
    const got = ids.filter(painted).length;
    total += ids.length;
    done += got;
    console.log(`${c.padEnd(18)} ${String(got).padStart(4)} / ${ids.length}`);
    if (showMissing && got < ids.length) {
      const miss = ids.filter((id) => !painted(id));
      console.log("   missing: " + miss.join(", "));
    }
  }
  console.log(`${"all".padEnd(18)} ${String(done).padStart(4)} / ${total}`);
}
