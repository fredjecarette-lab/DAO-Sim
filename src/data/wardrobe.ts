// The Sovereign's Wardrobe: 20 outfits × 5 stances (docs/gemini-content/WARDROBE_BRIEF.md).
// The first five outfits (COSTUMES in gameData.ts) carry the stat blessings; the fifteen here are
// earned through ordinary play and are looks only. Your strongest unlocked vestments' blessing applies
// whatever you wear (strongestBlessingCostume in gameData.ts), so dressing for comfort never costs power.
// Names, flavour and first thoughts: Gemini, docs/gemini-content/incoming/wardrobe-batch-1/ANSWERS.md.
// No imports from gameData (it imports this file).

import type { GameState, ProtagonistPoseId } from "../types/game";
import { artFor } from "./artRegistry";
import { bondRung } from "../game/bondLadder";
import { levelForXp } from "./skills/xp";

/** Every stance, in the order the picker shows them. */
export const STANCE_IDS: ProtagonistPoseId[] = ["sovereign", "blade", "ascend", "tea", "ease"];

export function isStanceId(id: unknown): id is ProtagonistPoseId {
  return typeof id === "string" && (STANCE_IDS as string[]).includes(id);
}

/** Painted portraits for an outfit's art key (hero_<key>_<stance>), only the ones that exist. */
export function stancePortraits(artKey: string): Partial<Record<ProtagonistPoseId, string>> {
  const out: Partial<Record<ProtagonistPoseId, string>> = {};
  for (const s of STANCE_IDS) {
    const src = artFor("hero", `hero_${artKey}_${s}`);
    if (src) out[s] = src;
  }
  return out;
}

type WardrobeState = Pick<
  GameState,
  "skillXp" | "expeditions" | "bounties" | "counters" | "innerCircle" | "companions" | "realmIndex" | "righteous" | "demon" | "samsaraCount"
>;

/** How far along an unlock is: `have` of `need` (both whole numbers). */
export interface UnlockProgress {
  have: number;
  need: number;
}

export interface WardrobeOutfit {
  /** Costume id saved in protagonist.unlockedCostumes / equippedCostumeId. */
  id: string;
  /** Art key: hero_<artKey>_<stance>.webp in src/art/gemini/hero. */
  artKey: string;
  name: string;
  subtitle: string;
  accentColor: string;
  flavour: string;
  firstThought: string;
  /** Compact requirement, e.g. "Farming Lv.40". */
  unlockHint: string;
  progress: (s: WardrobeState) => UnlockProgress;
}

const skillLv = (s: WardrobeState, skill: keyof GameState["skillXp"]) => levelForXp(s.skillXp?.[skill] ?? 0);
const bestRung = (s: WardrobeState, gender: "female" | "male") =>
  Math.max(0, ...(s.companions ?? []).filter((c) => c.recruited && c.gender === gender).map((c) => bondRung(c)));
const runs = (s: WardrobeState) => Object.values(s.expeditions?.runs ?? {}).reduce((a, b) => a + b, 0);

export const WARDROBE_OUTFITS: WardrobeOutfit[] = [
  {
    id: "wardrobe_farmer", artKey: "farmer",
    name: "Indigo Valley Straw-Hat Garb", subtitle: "Tied-Sleeve Field Clothes", accentColor: "#4A6B82",
    flavour: "Woven indigo cotton and a broad woven-reed hat from Cloudpeak’s lower terraces, gifted by Su Tang after his first harvest.",
    firstThought: "Ten thousand years a founder, and I still look best with mud on my hems.",
    unlockHint: "Farming Lv.40",
    progress: (s) => ({ have: skillLv(s, "farming"), need: 40 }),
  },
  {
    id: "wardrobe_angler", artKey: "angler",
    name: "Mist-Lake Angler’s Rain Cape", subtitle: "Off-Duty Fishing Garb", accentColor: "#5C7C89",
    flavour: "Layered grey-blue linen, woven rain cape and broad bamboo hat worn beside quiet spirit ponds at dawn.",
    firstThought: "Let the orthodox sects chase thunder; the clever fish bite in the rain.",
    unlockHint: "Spirit Fishing Lv.40",
    progress: (s) => ({ have: skillLv(s, "fishing"), need: 40 }),
  },
  {
    id: "wardrobe_alchemist", artKey: "alchemist",
    name: "Cinnabar Furnace Master’s Apron", subtitle: "Pill-Stained Workshop Robes", accentColor: "#B64833",
    flavour: "Practical hemp-and-silk robes flecked with cinnabar dust, paired with a heavy leather apron and Shen Lian’s spare pill gourd.",
    firstThought: "If it smells of burnt lotus and cinnabar, the pill is nearly done.",
    unlockHint: "Alchemy Lv.60",
    progress: (s) => ({ have: skillLv(s, "alchemy"), need: 60 }),
  },
  {
    id: "wardrobe_forgemaster", artKey: "forgemaster",
    name: "Ember-Bound Forgemaster’s Leather", subtitle: "Soot-Marked Smithing Wear", accentColor: "#8C4B2D",
    flavour: "Dark cotton and oiled leather with one sleeve bound tight for the hammer, tempered over Cloudpeak’s roaring forge fires.",
    firstThought: "Steel obeys a steady arm far more readily than Heaven obeys reason.",
    unlockHint: "Forging Lv.60",
    progress: (s) => ({ have: skillLv(s, "forging"), need: 60 }),
  },
  {
    id: "wardrobe_pathfinder", artKey: "pathfinder",
    name: "Secret-Realm Pathfinder’s Cloak", subtitle: "Expedition Field Gear", accentColor: "#6E6347",
    flavour: "Weather-worn travelling cloak fitted with a brass map case, coiled spirit rope and a shuttered oil lantern for hidden ruins.",
    firstThought: "Every sealed tomb was built to keep fools out, not former owners.",
    unlockHint: "10 Secret-Realm Expeditions",
    progress: (s) => ({ have: runs(s), need: 10 }),
  },
  {
    id: "wardrobe_warden", artKey: "warden",
    name: "Cloudpeak Patrol Warden’s Coat", subtitle: "Sect Bounty Regalia", accentColor: "#3F7D63",
    flavour: "A crisp long patrol coat tailored in Cloudpeak jade and charcoal, bearing an engraved bronze warden’s token at the sash.",
    firstThought: "Strange how orderly the mountain grows once I wear the badge myself.",
    unlockHint: "25 Sect Bounties",
    progress: (s) => ({ have: s.bounties?.completed ?? 0, need: 25 }),
  },
  {
    id: "wardrobe_host", artKey: "host",
    name: "Peach-Gold Pavilion Host’s Robes", subtitle: "Festive Evening Attire", accentColor: "#D98C6C",
    flavour: "Warm peach silk embroidered with antique gold clouds, stitched for lantern-lit banquets and long evenings in the Inner Pavilion.",
    firstThought: "A good host pours the wine first and listens while everyone else confesses.",
    unlockHint: "Host 10 Pavilion gatherings",
    progress: (s) => ({ have: s.counters?.gatherings ?? 0, need: 10 }),
  },
  {
    id: "wardrobe_homesilk", artKey: "homesilk",
    name: "Candlelit Inner-Chamber House Silk", subtitle: "Quiet Evening Robes", accentColor: "#B89F8D",
    flavour: "Soft, unlined ivory-and-sand silk worn loose with hair half-down, meant for quiet nights behind closed courtyard doors.",
    firstThought: "No sword, no seal, no audience: even a sovereign deserves soft silk.",
    unlockHint: "5 in your Inner Circle",
    progress: (s) => ({ have: s.innerCircle?.length ?? 0, need: 5 }),
  },
  {
    id: "wardrobe_vow", artKey: "vow",
    name: "Crimson Phoenix Vow Regalia", subtitle: "Ceremonial Wedding Robes", accentColor: "#A82424",
    flavour: "Deep vermilion brocade threaded with gold phoenixes, tailored for the evening a bond becomes a lifelong vow.",
    firstThought: "Heaven wrote me a lonely ending; it clearly never met who stayed.",
    unlockHint: "Her Vow · Bond rung 5 with a heroine",
    progress: (s) => ({ have: bestRung(s, "female"), need: 5 }),
  },
  {
    id: "wardrobe_brother", artKey: "brother",
    name: "Sworn Brother’s Iron-Grey Cloak", subtitle: "Shared-Road Travelling Coat", accentColor: "#6A5D52",
    flavour: "Sturdy weathered brown and iron-grey wool with a twin wine gourd at the belt, cut for long roads beside trusted brothers.",
    firstThought: "Half the gourd for him, half for me, and let the road decide.",
    unlockHint: "Bond rung 5 with a sworn brother",
    progress: (s) => ({ have: bestRung(s, "male"), need: 5 }),
  },
  {
    id: "wardrobe_goldencore", artKey: "goldencore",
    name: "Sunlit Golden Core Vestments", subtitle: "Radiant Core Regalia", accentColor: "#D4A843",
    flavour: "Pale gold and warm ivory silk woven to carry the steady, sunlike brilliance of a newly formed Golden Core.",
    firstThought: "Bright enough to blind an elder, yet light enough to pour tea in.",
    unlockHint: "Reach Golden Core",
    progress: (s) => ({ have: Math.min(s.realmIndex ?? 0, 5), need: 5 }),
  },
  {
    id: "wardrobe_nascent", artKey: "nascent",
    name: "Starlit Nascent Soul Mantle", subtitle: "Astral Night Regalia", accentColor: "#2E4374",
    flavour: "Deep midnight-blue silk dusted with woven silver constellations, echoing the quiet vastness of an awakened Nascent Soul.",
    firstThought: "They read fate in the stars; I prefer wearing the sky myself.",
    unlockHint: "Reach Nascent Soul",
    progress: (s) => ({ have: Math.min(s.realmIndex ?? 0, 6), need: 6 }),
  },
  {
    id: "wardrobe_tribulation", artKey: "tribulation",
    name: "Lightning-Singed Tribulation Robes", subtitle: "Unbowed Storm Garb", accentColor: "#6D7785",
    flavour: "Storm-grey robes scorched along the hems by heavenly lightning and stitched back with silver thread, worn without apology.",
    firstThought: "Heaven threw its finest thunderbolt and only ruined my favourite cuffs.",
    unlockHint: "Reach Void Tribulation",
    progress: (s) => ({ have: Math.min(s.realmIndex ?? 0, 8), need: 8 }),
  },
  {
    id: "wardrobe_saintmask", artKey: "saintmask",
    name: "Spotless Saint’s Shadowed Mantle", subtitle: "Fated Villain’s Disguise", accentColor: "#9CA3AF",
    flavour: "Immaculate white orthodox robes that gleam like snow in daylight, hiding dark ink-shadow embroidery stitched inside the wide sleeves.",
    firstThought: "Smile like a saint, bow like a sage, and keep the knife warm.",
    // The Fated Villain path is Righteous and Demon both high (getAlignment); "far" = both at 50.
    unlockHint: "Fated Villain · Righteous 50 and Demon 50",
    progress: (s) => ({ have: Math.min(s.righteous ?? 0, s.demon ?? 0, 50), need: 50 }),
  },
  {
    id: "wardrobe_reborn", artKey: "reborn",
    name: "Ash-Hemp Robes of Samsara", subtitle: "Unwritten Rebirth Garb", accentColor: "#8C857B",
    flavour: "Simple ash-grey undyed hemp carrying a faint, luminous thread of memory from a life lived and begun anew.",
    firstThought: "Back to rough cloth and a fresh page; this time I hold the brush.",
    unlockHint: "Complete a Samsara",
    progress: (s) => ({ have: Math.min(s.samsaraCount ?? 0, 1), need: 1 }),
  },
];

const BY_ID = new Map(WARDROBE_OUTFITS.map((o) => [o.id, o]));

export function wardrobeOutfit(id: string): WardrobeOutfit | undefined {
  return BY_ID.get(id);
}

export function wardrobeProgress(id: string, state: WardrobeState): UnlockProgress | undefined {
  const o = BY_ID.get(id);
  if (!o) return undefined;
  const p = o.progress(state);
  return { have: Math.max(0, Math.floor(p.have)), need: p.need };
}

export function wardrobeEligible(id: string, state: WardrobeState): boolean {
  const p = wardrobeProgress(id, state);
  return !!p && p.have >= p.need;
}
