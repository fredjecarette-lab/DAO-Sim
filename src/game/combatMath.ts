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
  /** A gear tier (and a hunting ground) spans this many levels: 14 grounds fit under level 99 (the last guardian
   *  stands at 99). */
  tierLevels: 7,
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

/** A piece's fighting stats. Older forge pieces (the classic line, city blueprints) carry only Power, in the old scale:
 *  read straight, some came out 2 to 23 times a hunting-ground piece of their tier (an audit, Dec 2026). With `ctx` (the
 *  piece's tier and its recipe's Power) they are built like a hunting-ground piece of their tier and slot instead, with a
 *  bonus of up to +40% for the stronger recipes (classicPremium); their rarity and tempering still count. */
export function itemCombatStats(
  slot: EquipSlot,
  eff: GearStats,
  ctx?: { tier: number; basePower: number }
): { attack: number; defense: number; hp: number } {
  if (eff.attack !== undefined || eff.defense !== undefined || eff.hp !== undefined) {
    return { attack: eff.attack ?? 0, defense: eff.defense ?? 0, hp: eff.hp ?? 0 };
  }
  const sh = SLOT_SHAPE[slot];
  // A line piece of Power p has attack p·(atk/power)·(0.08/0.2): the same ratio lineStats uses, so k is its tier's
  // reference Power.
  const k =
    ctx && ctx.basePower > 0
      ? refAtTier(ctx.tier) * ((eff.power ?? 0) / ctx.basePower) * classicPremium(slot, ctx.tier, ctx.basePower)
      : (eff.power ?? 0) / (sh.power * 0.2);
  return {
    attack: sh.atk ? Math.round(k * T.attackPerPower * sh.atk) : 0,
    defense: sh.def ? Math.round(k * T.defensePerPower * sh.def) : 0,
    hp: sh.hp ? Math.round(k * 2.1 * sh.hp) : 0,
  };
}

/** An older piece's edge over a hunting-ground piece of its tier: gently rising with how far its recipe's Power stood
 *  above the line's (a recipe at 2× gets +11%, at 10× +41%, capped at +40%). */
export const classicPremium = (slot: EquipSlot, tier: number, basePower: number) =>
  clamp(Math.pow(basePower / (refAtTier(tier) * 0.2 * SLOT_SHAPE[slot].power), 0.15), 1, 1.4);

const refAtTier = (tier: number) => T.refPower[clamp(tier, 1, COMBAT.maxTier) - 1];
const HP_SHAPE = Object.values(SLOT_SHAPE).reduce((s, x) => s + (x.hp ?? 0), 0);

/** In the first ground a fighter is still gathering a kit: none at Lv.1, a full first tier by Lv.9 (a tuning sim showed a
 *  brand-new character losing half their health a fight against creatures built for a geared fighter). */
export const gearShare = (lvl: number) => (lvl >= 1 + COMBAT.tierLevels ? 1 : clamp((lvl - 1) / COMBAT.tierLevels, 0, 1));

/** The typical fighter of a level: weapon attack, kit health, health. */
// `tier`: the gear tier the fighter wears (a hunting ground's creatures are all built for its own tier, even the top
// ranks whose level already reaches the next one).
export const typicalWeapon = (lvl: number, tier = tierForLevel(lvl)) => refAtTier(tier) * T.attackPerPower * (SLOT_SHAPE.weapon.atk ?? 0) * COMBAT.spiritMult * gearShare(lvl);
export const typicalKitHp = (lvl: number, tier = tierForLevel(lvl)) => refAtTier(tier) * 2.1 * HP_SHAPE * COMBAT.spiritMult * COMBAT.kitShare * gearShare(lvl);
export const healthFor = (ironLevel: number, gearHp: number) => COMBAT.hpBase + COMBAT.hpPerIron * Math.max(1, ironLevel) + gearHp;
export const typicalHp = (lvl: number, tier = tierForLevel(lvl)) => healthFor(Math.max(1, lvl - COMBAT.ironTrail), typicalKitHp(lvl, tier));

/** Damage on a landed blow before crits, matchups and bonuses. */
export const hitDamage = (lvl: number, weaponAttack: number) => (Math.max(1, lvl) + COMBAT.levelOffset) * (1 + Math.max(0, weaponAttack) / COMBAT.weaponDiv);
/** The typical fighter's landed blow, with the early grounds' usual crits. */
export const typicalHit = (lvl: number, tier = tierForLevel(lvl)) => hitDamage(lvl, typicalWeapon(lvl, tier)) * (1 + T.baseCrit * (T.critMult - 1));

/** The lifesteal a typical fighter's gear gives at a level (it grows with the tier); creatures make up for it, so only
 *  lifesteal above it helps (a late-game sim showed late lifesteal cancelling every blow). */
export const typicalLeech = (lvl: number, tier = tierForLevel(lvl)) => Math.min(0.1, 0.008 * tier) * gearShare(lvl);

/** A rating for landing blows or guarding: your level plus your gear tier's worth of levels. */
export const rating = (lvl: number, tier: number) => Math.max(1, lvl) + COMBAT.tierRating * Math.max(0, tier);
/** A creature's (or duel foe's) rating at its level, as if geared for it. */
export const foeRating = (lvl: number, tier = tierForLevel(lvl)) => rating(lvl, tier * gearShare(lvl));
/** Chance that an attacker with rating `att` lands a blow on a defender with rating `def`. */
export const landChance = (att: number, def: number, foe = false) =>
  clamp(COMBAT.baseHit + COMBAT.hitPerLevel * (att - def), foe ? COMBAT.foeHitMin : COMBAT.hitMin, foe ? COMBAT.foeHitMax : COMBAT.hitMax);

/**
 * A duel foe of a level: a typical fighter of that level with `party` companions wears it down in `rounds` rounds, and
 * it fells that fighter in about `hitsToFell` landed blows.
 */
export function duelFoe(lvl: number, rounds = T.duelRounds, party = 1, hitsToFell = T.duelHitsToFell): { hp: number; atk: number } {
  const compHits = T.duelCompanionHits.slice(0, party).reduce((a, b) => a + b, 0);
  const hp = rounds * typicalHit(lvl) * (T.duelHeroOutput + compHits);
  const atk = (typicalHp(lvl) * T.duelHpOfHunt) / hitsToFell;
  return { hp: Math.round(hp / 10) * 10, atk: Math.max(2, Math.round(atk)) };
}

/** A dish heals a fixed amount: its share of the health of a fighter at the dish's level (cooking level ≈ combat level). */
export const dishHeal = (dish: { heal: number; reqLevel: number }) => Math.round(dish.heal * 2 * typicalHp(dish.reqLevel + 5));

/** Your combat level: your offence (best style and Might) counts twice your defence (Iron Body and Vitality), like
 *  RuneScape's; ≈ your style level for a typical fighter. */
export const combatLevelOf = (bestStyle: number, might: number, iron: number, vitality: number) => {
  const off = (bestStyle + might) / 2;
  const def = (iron + vitality) / 2;
  // Defence trails offence by design (ironTrail): count it as caught up, but never above your offence (a fresh
  // character is Combat Lv.1, not 2).
  const defAdj = Math.max(def, Math.min(def + COMBAT.ironTrail, off));
  return Math.max(1, Math.round((off * 2 + defAdj) / 3));
};

/** Where a fight's XP goes, by stance. Balanced keeps the old pace (your style and Might both grow at full rate, Iron
 *  Body close behind); a focused stance grows its skill about 1.6× as fast and the others at half. Vitality always
 *  gains a share. (Tuned with an XP-pace sim: Balanced reaches the next ground's level as fast as before stances.) */
export const STANCE_SHARES: Record<"balanced" | "precise" | "fierce" | "guarded", { style: number; might: number; ironbody: number }> = {
  balanced: { style: 1, might: 1, ironbody: 0.6 },
  precise: { style: 1.6, might: 0.5, ironbody: 0.5 },
  fierce: { style: 0.5, might: 1.6, ironbody: 0.5 },
  guarded: { style: 0.5, might: 0.5, ironbody: 1.6 },
};
export const VITALITY_SHARE = 0.4;
