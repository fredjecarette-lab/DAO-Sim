// Martial Path tunables. Every number that shapes hunting lives here.
// Balance check:  npx tsx scripts/martialSim.ts

import type { CombatStyle } from "../../types/martial";

export const MARTIAL_TUNING = {
  /**
   * Typical player Power when hunting each zone (index = zone order = major realm).
   * Measured from a typical player of that realm with fitting gear (scripts/martialSim.ts).
   */
  refPower: [150, 360, 620, 840, 1500, 2300, 4000, 5200, 9000, 11000, 15000, 19500, 28000, 40000],

  /**
   * The arena duels (campaign bosses, grove beasts, zone guardians as duels) fight your whole Power, and that
   * counts the party you bring (their level, affection and gear) and the Training Grounds, which refPower leaves
   * out. A typical player's Power with three companions at each zone, over refPower (measured with the realm
   * profiles in scripts/simProfiles.ts; playtest, Nov 2026: “one-shotting the first grove”, a day-one party at
   * 1.84K Power against a 290 campaign). Duels are built against refPower × this.
   */
  duelPartyFactor: [3.6, 3.2, 2.9, 2.7, 2.3, 2.2, 1.9, 1.85, 1.6, 1.6, 1.55, 1.5, 1.5, 1.5],
  /**
   * A duel is a real fight, much harder than a hunt (playtest, Nov 2026: “grove duels and campaigns should be
   * significantly harder than a normal hunt”): at the recommended Power the foe has this many times that Power in
   * health and hits for this share of it, so it lasts about ten rounds and can kill you; preparation (gear, pills,
   * talismans, Guard and Dodge) decides it. Campaign bosses, grove beasts and guardian duels alike.
   */
  duelHpOfRec: 7,
  /** Your health in a duel: your hunting health (Constitution) × this. */
  duelHpOfHunt: 1.8,
  duelAtkOfRec: 0.24,

  /**
   * The typical hunter arriving at each zone (attack, defense, health), measured by
   * `npx tsx scripts/martialSim.ts --calibrate` (realm profile, style level ≈ 1 + zone × 7,
   * the previous zone's Spirit gear line). Creatures are built against these.
   */
  /** A brand-new character (first minutes of play): the first zone's ranks 1–3 ramp up from this. */
  newcomer: { atk: 5, def: 3.5, hp: 125 },

  /** Crit chance and lifesteal of a typical hunter in the early grounds, where rankHits and rankDamage
   *  were tuned; creatures only make up for what later gear adds above these. */
  baseCrit: 0.1,
  baseLeech: 0.025,
  refHunter: [
    { atk: 23, def: 23, hp: 608, crit: 0.091, critMult: 1.6, leech: 0.020 },
    { atk: 52, def: 39, hp: 1121, crit: 0.089, critMult: 1.6, leech: 0.021 },
    { atk: 110, def: 81, hp: 2123, crit: 0.100, critMult: 1.6, leech: 0.023 },
    { atk: 210, def: 146, hp: 3712, crit: 0.108, critMult: 1.6, leech: 0.029 },
    { atk: 348, def: 224, hp: 5659, crit: 0.113, critMult: 1.6, leech: 0.058 },
    { atk: 735, def: 442, hp: 11083, crit: 0.106, critMult: 1.6, leech: 0.047 },
    { atk: 1254, def: 729, hp: 18739, crit: 0.121, critMult: 1.6, leech: 0.043 },
    { atk: 2285, def: 1276, hp: 32275, crit: 0.137, critMult: 1.6, leech: 0.057 },
    { atk: 3480, def: 1864, hp: 47086, crit: 0.147, critMult: 1.6, leech: 0.074 },
    { atk: 5954, def: 3155, hp: 81978, crit: 0.151, critMult: 1.6, leech: 0.056 },
    { atk: 8537, def: 4381, hp: 113692, crit: 0.169, critMult: 1.6, leech: 0.069 },
    { atk: 12463, def: 6400, hp: 164827, crit: 0.153, critMult: 1.6, leech: 0.093 },
    { atk: 18907, def: 9294, hp: 240896, crit: 0.169, critMult: 1.6, leech: 0.098 },
    { atk: 31208, def: 14262, hp: 364520, crit: 0.181, critMult: 1.6, leech: 0.075 },
  ] as { atk: number; def: number; hp: number; crit?: number; critMult?: number; leech?: number }[],

  /** Your hunting stats from Power: attack, defense (Iron Body raises it). */
  /** Constitution: how far your real Power moves the strength your fighting skills stand for (huntProfile). */
  conNudgeExp: 0.3,
  conNudgeMin: 0.8,
  conNudgeMax: 1.6,
  attackPerPower: 0.08,
  defensePerPower: 0.06,
  /** Each level of your style skill: +X attack. Each Iron Body level: +X defense and health. */
  /** Raised from 0.025 (playtest, Nov 2026: hunting should speed up as you level): refHunter's attack was scaled by
   *  the same step at each zone's typical level, so a fight at your level is unchanged; outlevelling a ground pays more. */
  attackPerStyleLevel: 0.035,
  defensePerIronLevel: 0.015,
  hpPerIronLevel: 0.01,

  /** Style traits: time between your attacks, damage per hit, extra crit chance. */
  styles: {
    blade: { attackMs: 2400, dmg: 1.0, crit: 0.05 },
    flyingsword: { attackMs: 1800, dmg: 0.78, crit: 0.12 },
    spellcraft: { attackMs: 3000, dmg: 1.3, crit: 0.03 },
  } as Record<CombatStyle, { attackMs: number; dmg: number; crit: number }>,
  critMult: 1.6,
  /** Damage vs a creature weak to / resisting your style. */
  weakMult: 1.5,
  resistMult: 0.6,
  /** A weapon of another style only gives this share of its attack. */
  offStyleWeapon: 0.25,

  /** Creature strength vs the zone's reference Power, by rank (1–8 regular, 9 elite, 10 guardian). */
  rankPower: [0, 0.7, 0.78, 0.86, 0.94, 1.02, 1.1, 1.18, 1.26, 1.45, 1.7],
  /** Your hits needed to kill a creature of this rank at its zone's reference Power. */
  rankHits: [0, 9, 10, 11, 12.5, 14, 15.5, 17, 19, 26, 0],
  /** Share of your health a fight costs at reference Power, by rank (food and lifesteal cover the rest). */
  rankDamage: [0, 0.03, 0.04, 0.05, 0.065, 0.08, 0.1, 0.12, 0.145, 0.22, 0],
  /** Creatures swing this often. */
  monsterAttackMs: 2800,
  /** Pause between two fights (looting, next creature). */
  respawnMs: 2500,
  /** Health regained during that pause (share of max): the weakest creatures can be farmed without food. */
  respawnRegen: 0.05,

  /** Style skill XP per second of fighting in each zone (Iron Body gets ironXpShare of it). */
  xpPerSec: [2.4, 3, 3.6, 4.3, 5.1, 6, 7, 8.2, 9.5, 11, 12.8, 14.8, 17, 19.5],
  ironXpShare: 0.35,
  /** Party companions gain this share of your hunting XP as battle experience (levels). */
  companionXpShare: 0.25,
  /** Spirit Stones per kill = refPower × this × (1 + rank × 0.1). */
  stonesPerKill: 0.012,

  /** Gear drop chance per kill (regular / elite); the guardian always drops gear. */
  gearChance: 1 / 260,
  eliteGearChance: 1 / 45,
  /** Kills of the zone's regular creatures before its elite shows itself; elite kills before the guardian. */
  eliteUnlockKills: 150,
  bossUnlockEliteKills: 12,

  /** Bestiary: lore revealed at these kill counts; damage bonus against that creature at 100 / 1000. */
  loreKills: [1, 100, 1000],
  masteryDamage: [0, 0.03, 0.08],

  /** Guardian duels: Power recommended vs the zone reference, and duel stats per recommended Power. */
  bossPower: 1.35,
  bossHpPerPower: 4.5,
  bossAtkPerPower: 0.16,

  /** Most fights resolved in one tick (offline catch-up is capped by SKILL_TUNING.offlineCapHours). */
  maxFightsPerStep: 20000,
  /** Fight lines kept for the live view. */
  recentKept: 6,
};

/** Display level of a creature: 1 + zone × 8 + rank − 1. */
export function monsterLevel(zoneIndex: number, rank: number): number {
  return 1 + zoneIndex * 8 + (rank - 1);
}

/** The duel factor for a foe built for a solo Power `p` (the zone whose refPower it sits at). */
export function duelFactorForPower(p: number): number {
  const ref = MARTIAL_TUNING.refPower;
  const f = MARTIAL_TUNING.duelPartyFactor;
  let zi = ref.findIndex((r) => r >= p * 0.95);
  if (zi < 0) zi = ref.length - 1;
  return f[Math.min(zi, f.length - 1)];
}
