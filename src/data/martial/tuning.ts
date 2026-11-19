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
   * The typical hunter arriving at each zone (attack, defense, health), measured by
   * `npx tsx scripts/martialSim.ts --calibrate` (realm profile, style level ≈ 1 + zone × 7,
   * the previous zone's Spirit gear line). Creatures are built against these.
   */
  /** A brand-new character (first minutes of play): the first zone's ranks 1–3 ramp up from this. */
  newcomer: { atk: 5, def: 3.5, hp: 125 },

  refHunter: [
    { atk: 27, def: 22, hp: 599 },
    { atk: 46, def: 37, hp: 1121 },
    { atk: 98, def: 80, hp: 2128 },
    { atk: 182, def: 151, hp: 3717 },
    { atk: 290, def: 222, hp: 5676 },
    { atk: 587, def: 436, hp: 11038 },
    { atk: 995, def: 719, hp: 18162 },
    { atk: 1762, def: 1278, hp: 30944 },
    { atk: 2932, def: 1845, hp: 45273 },
    { atk: 4558, def: 3180, hp: 74741 },
    { atk: 6826, def: 4389, hp: 103809 },
    { atk: 9451, def: 6318, hp: 150839 },
    { atk: 13974, def: 9480, hp: 218208 },
    { atk: 21608, def: 14155, hp: 332572 },
  ] as { atk: number; def: number; hp: number }[],

  /** Your hunting stats from Power: attack, defense (Iron Body raises it). */
  attackPerPower: 0.08,
  defensePerPower: 0.06,
  /** Each level of your style skill: +X attack. Each Iron Body level: +X defense and health. */
  attackPerStyleLevel: 0.025,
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
