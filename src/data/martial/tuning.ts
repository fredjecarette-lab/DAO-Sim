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
   * A duel is a real fight, much harder than a hunt (playtest, Nov 2026), fought with your Combat Power (combatPower in
   * martialEngine: your fighting levels and gear, not your realm or sect). At its recommended Combat Power the foe has
   * duelHpOfRec times that in health (about ten rounds for a fighter of its level) and hits hard enough to fell that
   * fighter in duelHitsToFell blows (duelFoe). Campaign bosses, who face your whole party, have duelHpOfCampaign.
   */
  duelHpOfRec: 7,
  /** Your health in a duel: your hunting health (Constitution) × this. */
  duelHpOfHunt: 1.8,
  duelHitsToFell: 9,
  /** Rounds a typical fighter of its level needs for a duel foe (with a companion's help), and a campaign boss
   *  (who faces your whole party). */
  duelRounds: 9,
  campaignRounds: 12,
  /** A companion's share of the damage in a duel, for building foes. */
  duelCompanionShare: 0.3,

  /** Crit chance and lifesteal of a typical fighter (game/combatMath.ts builds creatures with them). */
  baseCrit: 0.1,
  baseLeech: 0.025,

  /** How a piece's Power maps to its attack and guard (hunting-ground lines and older forge pieces alike). */
  attackPerPower: 0.08,
  defensePerPower: 0.06,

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
  /** Landed blows a fighter of the creature's own level needs to fell it (each rank is also a level higher: the
   *  Martial overhaul builds every creature against a fighter of its level, so these stay nearly flat). */
  rankHits: [0, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 22, 0],
  /** Share of your health a fight costs at reference Power, by rank (food and lifesteal cover the rest). Raised in
   *  Nov 2026 (playtest: “normal enemies barely damage me, food is irrelevant”): past the first ranks a fight costs
   *  more than the pause between fights gives back, so a long hunt needs dishes. */
  rankDamage: [0, 0.06, 0.065, 0.07, 0.075, 0.08, 0.085, 0.09, 0.095, 0.18, 0],
  /** Creatures swing this often. */
  monsterAttackMs: 2800,
  /** Pause between two fights (looting, next creature). */
  respawnMs: 2500,
  /** Health regained during that pause (share of max): the weakest creatures can be farmed without food. */
  respawnRegen: 0.05,

  /** Style skill XP per second of fighting in each zone (Iron Body gets ironXpShare of it). */
  xpPerSec: [2.4, 3, 3.6, 4.3, 5.1, 6, 7, 8.2, 9.5, 11, 12.8, 14.8, 17, 19.5],
  ironXpShare: 0.35,
  /** A won duel gives the style XP of this many seconds of hunting at the foe's level (campaign bosses ×3). */
  duelXpSeconds: 150,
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

