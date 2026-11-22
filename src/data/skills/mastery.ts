// Skill Mastery checkpoints: each skill opens four small permanent perks at Lv 15 / 35 / 60 / 90
// (names and lines written with Gemini, Nov 2026). Effects plug into the existing per-skill hooks:
// speed and XP for that skill, double finds and rare finds for gathering, hunting bonuses for combat.

import type { GameState, IdleSkillId } from "../../types/game";
import { levelForXp } from "./xp";

export interface MasteryCheckpoint {
  level: 15 | 35 | 60 | 90;
  name: string;
  effect: "preserve" | "double" | "speed" | "xp" | "quality" | "rare_find" | "combat";
  percent: number;
  /** One short line, in-world. */
  flavour: string;
}

export const MASTERY: Record<string, MasteryCheckpoint[]> = {
  /* ------------------------------------------------------------- Combat (4) */
  blade: [
    { level: 15, name: "True Edge", effect: "xp", percent: 6, flavour: "Every cut teaches the wrist what the manual left out." },
    { level: 35, name: "Splitting the Grain", effect: "combat", percent: 4, flavour: "You find the seam in armour before your foot even settles." },
    { level: 60, name: "Heart-Blade Intent", effect: "speed", percent: 8, flavour: "The draw and the return become a single breath." },
    { level: 90, name: "One Cut Parts the Mist", effect: "combat", percent: 8, flavour: "Even steel remembers the weight of a Sovereign's stance." },
  ],
  flyingsword: [
    { level: 15, name: "Thread of Intent", effect: "xp", percent: 6, flavour: "The sword answers a glance instead of a hand-seal." },
    { level: 35, name: "Swallow's Turn", effect: "speed", percent: 8, flavour: "It banks on the wind without losing a sliver of momentum." },
    { level: 60, name: "Nine-Li Keenness", effect: "combat", percent: 5, flavour: "Distance ceases to be a shelter for anything that flies." },
    { level: 90, name: "Sword-Light Like Rain", effect: "rare_find", percent: 2, flavour: "Clean strikes leave rare pelts and cores unspoiled." },
  ],
  spellcraft: [
    { level: 15, name: "Quiet Incantation", effect: "xp", percent: 6, flavour: "Half the syllables fall away; the seal still answers." },
    { level: 35, name: "Ink on the Wind", effect: "speed", percent: 8, flavour: "Your Qi traces the diagram before the brush-tip finishes moving." },
    { level: 60, name: "Breaking the False Form", effect: "combat", percent: 6, flavour: "Wraiths and stone sentinels crack where your seal meets their core." },
    { level: 90, name: "Mandate of the Focus", effect: "rare_find", percent: 3, flavour: "Banished spirits leave behind the relics they tried to guard." },
  ],
  ironbody: [
    { level: 15, name: "Unflinching Rib", effect: "xp", percent: 6, flavour: "Bruises harden into lessons instead of slowing your stride." },
    { level: 35, name: "Bronze-Bell Stance", effect: "combat", percent: 4, flavour: "A heavy blow rings off your shoulder like an evening temple bell." },
    { level: 60, name: "Mountain Root", effect: "combat", percent: 6, flavour: "Your pulse stays steady even when the ground cracks beneath your heels." },
    { level: 90, name: "Vajra Marrow", effect: "combat", percent: 8, flavour: "Blades turn aside as though striking living cliff-stone." },
  ],

  /* -------------------------------------------------------------- Inner (3) */
  meditation: [
    { level: 15, name: "Still Water", effect: "xp", percent: 6, flavour: "Stray thoughts settle like silt at the bottom of a basin." },
    { level: 35, name: "Three Breaths as One", effect: "speed", percent: 8, flavour: "Heaven and earth Qi answer the moment you close your eyes." },
    { level: 60, name: "Turning the Small Cycle", effect: "double", percent: 5, flavour: "Every second exhale returns twice the clarity it spent." },
    { level: 90, name: "Seat Above the Cloud Sea", effect: "speed", percent: 14, flavour: "Even in a noisy courtyard, your dantian sits in mountain silence." },
  ],
  tempering: [
    { level: 15, name: "Warming the Sinew", effect: "xp", percent: 6, flavour: "The bath stings less once your meridians learn its rhythm." },
    { level: 35, name: "No Drop Wasted", effect: "preserve", percent: 8, flavour: "Your skin drinks the essence before the cauldron cools." },
    { level: 60, name: "Forging the Frame", effect: "speed", percent: 10, flavour: "Bone and marrow knit at twice the pace of ordinary disciples." },
    { level: 90, name: "Immortal Vessel", effect: "preserve", percent: 14, flavour: "A single pinch of rare ore tempers as deeply as a whole ingot." },
  ],
  rites: [
    { level: 15, name: "Straight Incense", effect: "xp", percent: 6, flavour: "The smoke rises without wavering, and the shrine listens." },
    { level: 35, name: "Measured Offering", effect: "preserve", percent: 8, flavour: "Sincerity weighs more on the altar than raw quantity." },
    { level: 60, name: "Long-Burning Wick", effect: "double", percent: 6, flavour: "A single rite kindles twice the devotion in the ancestral lamp." },
    { level: 90, name: "Voice Before the Tablets", effect: "speed", percent: 12, flavour: "The old names of Cloudpeak answer almost before you kneel." },
  ],

  /* ---------------------------------------------------------- Gathering (6) */
  mining: [
    { level: 15, name: "Reading the Seam", effect: "speed", percent: 6, flavour: "You hear where the vein runs before your pick finds it." },
    { level: 35, name: "Clean Cleave", effect: "double", percent: 5, flavour: "One stroke lifts two slabs where a novice shatters the rock." },
    { level: 60, name: "Mountain's Pulse", effect: "rare_find", percent: 2, flavour: "Deep earth-marrow betrays itself by a faint warmth under your palm." },
    { level: 90, name: "The Ore Sings", effect: "double", percent: 10, flavour: "Every vein on Cloudpeak opens to your rhythm like an old vault." },
  ],
  logging: [
    { level: 15, name: "Listening to the Grain", effect: "speed", percent: 6, flavour: "A true cut follows the sap instead of fighting it." },
    { level: 35, name: "Unbruised Heartwood", effect: "double", percent: 5, flavour: "Not a splinter of spirit timber goes to waste." },
    { level: 60, name: "Eyes in the Canopy", effect: "rare_find", percent: 2, flavour: "You spot amber pockets and fallen phoenix plumes high in the boughs." },
    { level: 90, name: "Blessing of the Sacred Grove", effect: "speed", percent: 14, flavour: "The axe falls lightly, and the finest timber yields without resistance." },
  ],
  foraging: [
    { level: 15, name: "Dew Before Sun", effect: "xp", percent: 7, flavour: "You learn which slopes wake first when the morning fog lifts." },
    { level: 35, name: "Gentle Root-Knife", effect: "double", percent: 6, flavour: "Lifted whole with its hair-roots intact, every stalk gives double." },
    { level: 60, name: "Scent on the Mist", effect: "rare_find", percent: 2, flavour: "A ten-thousand-year lingzhi cannot hide its perfume from you." },
    { level: 90, name: "Mountain Apothecary's Walk", effect: "speed", percent: 14, flavour: "Your basket fills in half a turn of the ridge." },
  ],
  fishing: [
    { level: 15, name: "Still Float", effect: "speed", percent: 6, flavour: "A calm hand draws curious spirit fish to the shadow of the bank." },
    { level: 35, name: "Reading the Ripple", effect: "double", percent: 5, flavour: "Where one carp rises, its twin is never far behind." },
    { level: 60, name: "Pearl-Diver's Luck", effect: "rare_find", percent: 3, flavour: "Moon pearls and omen-carved shells turn up tangled in your line." },
    { level: 90, name: "Dragon-Gate Patience", effect: "double", percent: 10, flavour: "Even the shy creatures of the cloud rivers answer your hook." },
  ],
  hunting: [
    { level: 15, name: "Downwind Step", effect: "speed", percent: 6, flavour: "The quarry never catches your scent before the snare closes." },
    { level: 35, name: "Clean Skinning", effect: "double", percent: 5, flavour: "A steady knife doubles the usable hide and choice cuts." },
    { level: 60, name: "Eye for the Nest", effect: "rare_find", percent: 2, flavour: "Warm eggs and shed horns reveal themselves along the ridge trails." },
    { level: 90, name: "Master of the Ridge", effect: "speed", percent: 14, flavour: "Tracks speak to you as clearly as ink on rice paper." },
  ],
  farming: [
    { level: 15, name: "Warm Soil", effect: "xp", percent: 7, flavour: "You know by touch alone when a terrace bed wants water or ash." },
    { level: 35, name: "Second Cutting", effect: "double", percent: 6, flavour: "Pruned at the right moon, a single bed yields a double basket." },
    { level: 60, name: "Spirit-Dew Irrigation", effect: "speed", percent: 12, flavour: "Qi channels down the terraces and coaxes shoots out ahead of season." },
    { level: 90, name: "Keeper of Immortal Gardens", effect: "rare_find", percent: 3, flavour: "Stray heritage seeds take root along the borders of your beds." },
  ],

  /* --------------------------------------------------------- Production (4) */
  alchemy: [
    { level: 15, name: "Steady Cauldron", effect: "preserve", percent: 6, flavour: "You catch the flame before it scorches the delicate petals." },
    { level: 35, name: "Pill-Cloud Rising", effect: "quality", percent: 8, flavour: "A clear fragrance tells you the elixir has condensed a grade higher." },
    { level: 60, name: "Twin-Pill Condensation", effect: "double", percent: 6, flavour: "One furnace-full splits cleanly into a pair of glowing pills." },
    { level: 90, name: "Nine-Tripod Hand", effect: "preserve", percent: 14, flavour: "Even the dregs carry enough Qi to spare your rarest herbs." },
  ],
  forging: [
    { level: 15, name: "Reading the Glow", effect: "speed", percent: 7, flavour: "One glance at the coals tells you the exact breath to strike." },
    { level: 35, name: "No Slag Left", effect: "preserve", percent: 8, flavour: "Every fold returns stray sparks of starsteel back into the billet." },
    { level: 60, name: "Singing Quench", effect: "quality", percent: 10, flavour: "The blade hums out of the trough with an edge beyond its metal." },
    { level: 90, name: "Heaven-Tempered Anvil", effect: "quality", percent: 15, flavour: "Your hammer coaxes spirit-grade resonance from ordinary ore." },
  ],
  scribing: [
    { level: 15, name: "Unbroken Stroke", effect: "xp", percent: 7, flavour: "Your breath carries the brush from first hook to closing seal." },
    { level: 35, name: "Thrifty Inkstone", effect: "preserve", percent: 8, flavour: "Fine cinnabar stretches further when the hand never hesitates." },
    { level: 60, name: "Double-Imprint Paper", effect: "double", percent: 7, flavour: "Strong Qi bleeds cleanly through to a second sheet beneath." },
    { level: 90, name: "Brush That Commands", effect: "preserve", percent: 14, flavour: "The talisman forms almost of its own will, sparing paper and sand." },
  ],
  cooking: [
    { level: 15, name: "Clean Broth", effect: "speed", percent: 7, flavour: "Skimmed at the right boil, the dish finishes fragrant and clear." },
    { level: 35, name: "Wok-Qi Mastery", effect: "quality", percent: 8, flavour: "High flame locks the spirit essence inside every slice." },
    { level: 60, name: "Generous Ladle", effect: "double", percent: 7, flavour: "Good seasoning turns one pot into enough bowls for the whole hall." },
    { level: 90, name: "Feast of the Spirit Kitchen", effect: "quality", percent: 15, flavour: "Even simple porridge warms the meridians like a court banquet." },
  ],
};


const GATHERING = new Set(["mining", "logging", "foraging", "fishing", "hunting"]);

export interface MasteryTotals {
  /** This skill's own speed (fraction). */
  speed: number;
  /** This skill's own XP (fraction). */
  xp: number;
  /** Extra chance to double a gathering find. */
  double: number;
  /** Extra chance of a rare gathering find (flat, 0.02 = +2%). */
  rare: number;
  /** Hunting bonuses from combat skills (fractions). */
  huntAttack: number;
  huntHp: number;
  huntSpoils: number;
}

const ZERO: MasteryTotals = { speed: 0, xp: 0, double: 0, rare: 0, huntAttack: 0, huntHp: 0, huntSpoils: 0 };

/** Where a checkpoint's effect lands for this skill (what the game actually does with it). */
export function masteryTarget(skill: string, effect: MasteryCheckpoint["effect"]): keyof MasteryTotals {
  if (effect === "xp") return "xp";
  if (effect === "combat") return skill === "ironbody" ? "huntHp" : "huntAttack";
  if (effect === "rare_find") return GATHERING.has(skill) ? "rare" : "huntSpoils";
  if (effect === "double" && GATHERING.has(skill)) return "double";
  return "speed";
}

const TARGET_LABEL: Record<keyof MasteryTotals, string> = {
  speed: "speed",
  xp: "XP",
  double: "chance of double finds",
  rare: "chance of rare finds",
  huntAttack: "hunting attack",
  huntHp: "hunting health",
  huntSpoils: "hunting spoils",
};

/** "+8% speed" for a checkpoint, worded as what it really does. */
export function masteryLabel(skill: string, cp: MasteryCheckpoint): string {
  return `+${cp.percent}% ${TARGET_LABEL[masteryTarget(skill, cp.effect)]}`;
}

/** Every checkpoint reached in one skill, added up. */
export function masteryTotals(state: Pick<GameState, "skillXp">, skill: IdleSkillId | string): MasteryTotals {
  const lvl = levelForXp(state.skillXp?.[skill as IdleSkillId] ?? 0);
  const out = { ...ZERO };
  for (const cp of MASTERY[skill] ?? []) {
    if (lvl >= cp.level) out[masteryTarget(skill, cp.effect)] += cp.percent / 100;
  }
  return out;
}
