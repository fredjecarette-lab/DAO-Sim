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
   * A duel is a real fight, much harder than a hunt (playtest, Nov 2026), fought at your combat levels with your gear
   * (not your realm or sect). A duel foe of a level lasts duelRounds rounds against a typical fighter of that level with
   * one companion (a campaign boss campaignRounds against a party of three) and fells that fighter in duelHitsToFell
   * landed blows, so pills, wards, the guard and food matter (duelFoe; tuned with a duel simulator, Dec 2026).
   */
  /** Your health in a duel: your hunting health (Constitution) × this. */
  duelHpOfHunt: 1.8,
  duelHitsToFell: 5,
  /** A campaign boss faces your Tactician's weakening and your Support's heals, so it fells you in fewer blows. */
  campaignHitsToFell: 2.5,
  duelRounds: 9,
  campaignRounds: 12,
  /** A typical fighter's damage per duel round in typical blows (misses, crits and the Lotus Palm every third round). */
  duelHeroOutput: 1.25,
  /** What each companion in the party adds per round, in their own typical blows (Vanguard, Tactician, Support). */
  duelCompanionHits: [0.4, 0.25, 0.15],
  /** A companion without a weapon (or one above their level) fights with this share of a typical weapon's attack. */
  companionBareHand: 0.6,
  /** A Support companion's heal per round, as a share of your health. */
  duelSupportHeal: 0.05,

  /** Most of a fight's cost lifesteal can heal back (Dec 2026), so food always matters. */
  lifestealMaxShare: 0.5,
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
  rankHits: [0, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 22, 36],
  /** Share of your health a fight costs at reference Power, by rank (food and lifesteal cover the rest). Raised in
   *  Nov 2026 (playtest: “normal enemies barely damage me, food is irrelevant”): past the first ranks a fight costs
   *  more than the pause between fights gives back, so a long hunt needs dishes. Raised again in Dec 2026 (owner: “I
   *  feel overpowered quickly and I want food to be important”): at your level a fight costs about twice the breather. */
  rankDamage: [0, 0.11, 0.12, 0.13, 0.14, 0.15, 0.16, 0.17, 0.18, 0.27, 0.5],
  /** Creatures swing this often. */
  monsterAttackMs: 2800,
  /** Pause between two fights (looting, next creature). */
  respawnMs: 2500,
  /** A felled guardian takes this long to rise again. Guardians are hunted like any creature since Dec 2026 (owner:
   *  “just do combat for hunts and bosses like normal, using the stats and equipment”), so the wait keeps each one
   *  an event and its spoils rare. */
  guardianRespawnMs: 90_000,
  /** A guardian's kill gives this much more XP than its rank alone (it stands a while between falls). */
  guardianXpMult: 1.5,
  /** Extra stones on each guardian kill, as a share of the ground's reference Power. */
  guardianStones: 0.03,
  /** A guardian kill drops a piece of its line this often (its legendary always on the first, then a fifth of these). */
  guardianGearChance: 1 / 8,
  guardianLegendaryShare: 0.05,
  /** Health regained during that pause (share of max): only creatures you have outgrown can be farmed without food. */
  respawnRegen: 0.03,
  /** Out of the hunt your health comes back at this share of your maximum a second (full in about 17 minutes), so
   *  stopping and starting again doesn't heal you at once (week review, Dec 2026: food only mattered on paper). */
  restRegenPerSec: 0.001,

  /** A hunting writ opens a ground before your realm reaches it (its guardian beaten): about twelve hours of stone
   *  income at the realm before it (scripts/economySim.ts), doubled for each further realm you are short. Cultivation
   *  stays the way into new grounds; the writ is for pressing on with the sword (owner, Dec 2026). */
  groundWritStones: [0, 25_000, 30_000, 45_000, 70_000, 110_000, 170_000, 190_000, 230_000, 260_000, 470_000, 480_000, 560_000, 650_000],

  /** Style skill XP per second of fighting in each zone (Iron Body gets ironXpShare of it). */
  xpPerSec: [2.4, 3, 3.6, 4.3, 5.1, 6, 7, 8.2, 9.5, 11, 12.8, 14.8, 17, 19.5],
  ironXpShare: 0.35,
  /** A won duel gives the XP of this many seconds of hunting at the foe's level (guardians ×2, campaign bosses ×3). A duel
   *  on auto takes about 15 s, so a grove pays about twice the hunt at its level (it paid ten times, with Keep hunting
   *  levelling a style in minutes: playtest, Dec 2026). */
  duelXpSeconds: 30,
  /** Each Combat Level you stand above a duel foe takes this share off its XP, down to duelXpFloor. */
  duelXpPerLevelAbove: 0.1,
  duelXpFloor: 0.2,
  /** Outgrown creatures teach less (playtest, Dec 2026: Lv.60 fighters earned more felling Lv.20 creatures than their
   *  own). Past huntXpGrace Combat Levels above a creature, each level takes huntXpStep off its XP, down to huntXpFloor. */
  huntXpGrace: 4,
  /** A kill pays its XP for the time the fight was built to last: felled much faster, it pays at most this many times
   *  its ground's XP per second for the time it really took (owner's save, Dec 2026: felling the first creature in 5 s
   *  paid five times the next ground, Lv.13 in well under an hour). */
  huntXpPaceCap: 1.25,
  huntXpStep: 0.12,
  huntXpFloor: 0.1,
  /** Party companions gain this share of your hunting XP as battle experience (levels). */
  companionXpShare: 0.25,
  /** Spirit Stones per kill = refPower × this × (1 + rank × 0.1). */
  stonesPerKill: 0.012,

  /** Gear drop chance per kill (regular / elite); the guardian always drops gear. */
  gearChance: 1 / 260,
  eliteGearChance: 1 / 45,
  /** Kills of the zone's regular creatures before its elite shows itself; elite kills before the guardian. */
  /** Lowered from 150 / 12 in Dec 2026 (owner's save: by the time the guardian showed, it could no longer touch them). */
  eliteUnlockKills: 80,
  bossUnlockEliteKills: 6,

  /** Bestiary: lore revealed at these kill counts; damage bonus against that creature at 100 / 500 (the last is mastery). */
  loreKills: [1, 100, 500],
  masteryDamage: [0, 0.03, 0.08],
  /** Each creature you have mastered (its last lore count) adds this to all hunting XP, up to masteryXpCap (owner, Dec
   *  2026: mastering every creature before moving on cost about twice the time with nothing lasting to show for it). */
  masteryXpEach: 0.01,
  masteryXpCap: 0.5,

  /** Guardian duels: Power recommended vs the zone reference, and duel stats per recommended Power. */
  bossPower: 1.35,
  bossHpPerPower: 4.5,
  bossAtkPerPower: 0.16,

  /** Most fights resolved in one tick (offline catch-up is capped by SKILL_TUNING.offlineCapHours). */
  maxFightsPerStep: 20000,
  /** Fight lines kept for the live view. */
  recentKept: 6,
};

/** A creature's level: 1 + zone × 7 + rank − 1, so a ground spans seven levels (its elite and guardian a step or two
 *  above) and the last ground's guardian stands at 99 (the Martial overhaul; game/combatMath.ts tierLevels). */
export const GUARDIAN_LEVEL_LEAD = 2;
export function monsterLevel(zoneIndex: number, rank: number): number {
  // A guardian stands GUARDIAN_LEVEL_LEAD levels above its elite, so it is still a fight when you first meet it.
  return Math.min(99, 1 + zoneIndex * 7 + (rank - 1) + (rank >= 10 ? GUARDIAN_LEVEL_LEAD : 0));
}

