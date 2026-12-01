// The Martial overhaul (playtest, Dec 2026: “I want levelling up and getting better gear to feel good, almost like
// RuneScape”). Fighting runs only on fighting: your style's level and your weapon give your blows, your Iron Body and
// your armour your health and guard, and every blow rolls to land. Realm, Qi and sect stay out of it (the Dao skill
// tree's combat arts are the one bridge). Creatures and duel foes have levels and are built against a typical fighter
// of that level, so a ground is a fair fight when you arrive and quick work once you outgrow it.
//
// RuneScape's rules, in this game's numbers:
//   damage on a hit   = (level + 8) × (1 + weapon attack / 12)          small steps per level, big steps per weapon tier
//   chance to land    = 72% at an even match, ±2.2% per level of edge    (a tier of gear counts as 4 levels)
//   health            = 50 + 9 per Iron Body level + your gear's health
//   dish              = heals a fixed amount, more for a higher dish     (upgrade your food as your health grows)
// Pure functions only: no imports from the game state modules, so data tables can use them too.
import { MARTIAL_TUNING as T } from "../data/martial/tuning";
import { SLOT_SHAPE } from "../data/martial/gearLines";
import type { EquipSlot, GearStats } from "../types/game";

export const COMBAT = {
  /** Effective level = level + this (RuneScape's +8). */
  levelOffset: 8,
  /** Damage × (1 + weapon attack / this). */
  weaponDiv: 12,
  /** Chance to land a blow at an even match, and how much each level of edge moves it. */
  baseHit: 0.72,
  hitPerLevel: 0.022,
  hitMin: 0.3,
  hitMax: 0.97,
  foeHitMin: 0.15,
  foeHitMax: 0.95,
  /** A gear tier (and a hunting ground) spans this many levels. */
  tierLevels: 8,
  /** A tier of weapon or armour counts as this many levels for landing blows and for guard. */
  tierRating: 4,
  /** Health: base + per Iron Body level. */
  hpBase: 50,
  hpPerIron: 9,
  /** Iron Body trails your style by about this many levels; armour asks that much less. */
  ironTrail: 3,
  /** The typical fighter wears this share of a full kit's health. */
  kitShare: 0.6,
  /** Gear is built at this rarity multiplier for the typical fighter (Spirit). */
  spiritMult: 1.25,
  maxTier: 14,
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The gear tier a level is ready for, and the level a tier asks. */
export const tierForLevel = (lvl: number) => clamp(1 + Math.floor((Math.max(1, lvl) - 1) / COMBAT.tierLevels), 1, COMBAT.maxTier);
export const levelForTier = (tier: number) => 1 + COMBAT.tierLevels * (Math.max(1, tier) - 1);

/** What a piece asks to wear it: weapons your fighting style's level, the rest your Iron Body's. */
export function gearRequirement(slot: EquipSlot, tier: number): { skill: "style" | "ironbody"; level: number } {
  const lvl = levelForTier(tier);
  return slot === "weapon" ? { skill: "style", level: lvl } : { skill: "ironbody", level: Math.max(1, lvl - COMBAT.ironTrail) };
}

/** A piece's fighting stats. Older forge pieces carry only Power: their attack, guard and health follow the same shape
 *  as a hunting-ground piece of their slot. */
export function itemCombatStats(slot: EquipSlot, eff: GearStats): { attack: number; defense: number; hp: number } {
  if (eff.attack !== undefined || eff.defense !== undefined || eff.hp !== undefined) {
    return { attack: eff.attack ?? 0, defense: eff.defense ?? 0, hp: eff.hp ?? 0 };
  }
  const sh = SLOT_SHAPE[slot];
  // A line piece of Power p has attack p·(atk/power)·(0.08/0.2): the same ratio lineStats uses.
  const k = (eff.power ?? 0) / (sh.power * 0.2);
  return {
    attack: sh.atk ? Math.round(k * T.attackPerPower * sh.atk) : 0,
    defense: sh.def ? Math.round(k * T.defensePerPower * sh.def) : 0,
    hp: sh.hp ? Math.round(k * 2.1 * sh.hp) : 0,
  };
}

const refAtTier = (tier: number) => T.refPower[clamp(tier, 1, COMBAT.maxTier) - 1];
const HP_SHAPE = Object.values(SLOT_SHAPE).reduce((s, x) => s + (x.hp ?? 0), 0);

/** The typical fighter of a level: weapon attack, kit health, health. */
export const typicalWeapon = (lvl: number) => refAtTier(tierForLevel(lvl)) * T.attackPerPower * (SLOT_SHAPE.weapon.atk ?? 0) * COMBAT.spiritMult;
export const typicalKitHp = (lvl: number) => refAtTier(tierForLevel(lvl)) * 2.1 * HP_SHAPE * COMBAT.spiritMult * COMBAT.kitShare;
export const healthFor = (ironLevel: number, gearHp: number) => COMBAT.hpBase + COMBAT.hpPerIron * Math.max(1, ironLevel) + gearHp;
export const typicalHp = (lvl: number) => healthFor(Math.max(1, lvl - COMBAT.ironTrail), typicalKitHp(lvl));

/** Damage on a landed blow before crits, matchups and bonuses. */
export const hitDamage = (lvl: number, weaponAttack: number) => (Math.max(1, lvl) + COMBAT.levelOffset) * (1 + Math.max(0, weaponAttack) / COMBAT.weaponDiv);
/** The typical fighter's landed blow, with the early grounds' usual crits. */
export const typicalHit = (lvl: number) => hitDamage(lvl, typicalWeapon(lvl)) * (1 + T.baseCrit * (T.critMult - 1));

/** A rating for landing blows or guarding: your level plus your gear tier's worth of levels. */
export const rating = (lvl: number, tier: number) => Math.max(1, lvl) + COMBAT.tierRating * Math.max(0, tier);
/** A creature's (or duel foe's) rating at its level, as if geared for it. */
export const foeRating = (lvl: number) => rating(lvl, tierForLevel(lvl));
/** Chance that an attacker with rating `att` lands a blow on a defender with rating `def`. */
export const landChance = (att: number, def: number, foe = false) =>
  clamp(COMBAT.baseHit + COMBAT.hitPerLevel * (att - def), foe ? COMBAT.foeHitMin : COMBAT.hitMin, foe ? COMBAT.foeHitMax : COMBAT.hitMax);

/**
 * A duel foe of a level: a typical fighter of that level (with a companion's help, `rounds` rounds) wears it down, and
 * it fells that fighter in about `T.duelHitsToFell` landed blows.
 */
export function duelFoe(lvl: number, rounds = T.duelRounds): { hp: number; atk: number } {
  const hp = rounds * typicalHit(lvl) * COMBAT.baseHit * (1 + T.duelCompanionShare);
  const atk = (typicalHp(lvl) * T.duelHpOfHunt) / T.duelHitsToFell;
  return { hp: Math.round(hp / 10) * 10, atk: Math.max(2, Math.round(atk)) };
}

/** A dish heals a fixed amount: its share of the health of a fighter at the dish's level (cooking level ≈ combat level). */
export const dishHeal = (dish: { heal: number; reqLevel: number }) => Math.round(dish.heal * 2 * typicalHp(dish.reqLevel + 5));

/** Your combat level: your offence (best style and Might) counts twice your defence (Iron Body and Vitality), like
 *  RuneScape's; ≈ your style level for a typical fighter. */
export const combatLevelOf = (bestStyle: number, might: number, iron: number, vitality: number) =>
  Math.max(1, Math.round((bestStyle + might + (iron + vitality) / 2 + COMBAT.ironTrail) / 3));

/** Where a fight's XP goes, by stance: the stance's skill takes the lion's share, Vitality always gains a third. */
export const STANCE_SHARES: Record<"balanced" | "precise" | "fierce" | "guarded", { style: number; might: number; ironbody: number }> = {
  balanced: { style: 0.45, might: 0.45, ironbody: 0.45 },
  precise: { style: 1, might: 0.175, ironbody: 0.175 },
  fierce: { style: 0.175, might: 1, ironbody: 0.175 },
  guarded: { style: 0.175, might: 0.175, ironbody: 1 },
};
export const VITALITY_SHARE = 0.33;
