// Phase 9 · The Martial Path engine: hunting in the activity slot (fights resolved in time,
// food, retreat, drops, combat XP, bestiary), zone progression and guardian duels.
// Fights are resolved from expected values, so offline catch-up is cheap and exact.

import { rollSlipForKills } from "./trails";
import type { GameState, GearInstance, ResourceKey, SecretGroveDef } from "../types/game";
import type { CombatStance, CombatStyle, MartialState, MonsterDef, MonsterStats, ZoneDef } from "../types/martial";
import { MARTIAL_TUNING as T, monsterLevel } from "../data/martial/tuning";
import { COMBAT, STANCE_SHARES, levelForTier, tierForLevel, typicalWeapon, VITALITY_SHARE, combatLevelOf, dishHeal, typicalLeech, duelFoe, foeRating, gearRequirement, healthFor, hitDamage, itemCombatStats, landChance, rating, typicalHit, typicalHp } from "./combatMath";
import { ZONES } from "../data/martial/zones";
import { REALMS, calculateEconomyRates } from "../data/gameData";
import { DISHES, getDish } from "../data/skills/recipes";
import { XP_TABLE, paceXpMult, levelForXp } from "../data/skills/xp";
import { FORGE_RECIPES, RESOURCES, SECRET_GROVES, createGearInstance, getEffectiveGearStats, rollDropRarity } from "../data/craftingData";
import { LEGENDARY_RECIPES, SET_BONUS, gearDropRecipe } from "../data/martial/gearLines";
import { REGALIA_SET, regaliaRealmOf } from "../data/martial/regalia";
import { addSkillXp } from "./skillsEngine";
import { collectLifeBonuses } from "../data/skills/bonuses";
import { SKILL_TUNING } from "../data/skills/tuning";

const OFFLINE_HOURS = SKILL_TUNING.offlineCapHours;
import { huntPerks } from "../data/martial/huntCompanions";
import { gazetteerHuntXp, gazetteerSpoils } from "./gazetteerPerks";
import { orderBoost } from "./throneBonus";
import { stanceArtTotals } from "../data/martial/stanceArts";
import type { Companion } from "../types/game";
import { TROPHIES, TROPHY_DUPLICATE_KILLS, trophyChance } from "../data/collection";
import { CUB_ODDS, GUARDIAN_MARKS, marksFor } from "../data/martial/guardianMarks";
import { HUNT_FOCUS, countWeekly, focusOf, scaledQty } from "./huntFocus";
import { queueReactions } from "./livingTogether";
import { ventureFor, ventureStory } from "./patronage";
import { GUARDIAN_MARK_FALLBACK, GUARDIAN_MARK_LINES } from "../data/companions/guardianMarkLines";
import { getCollection, recordFinds } from "./collectionLog";

// ----------------------------------------------------------------------------- state

export function defaultMartial(): MartialState {
  return {
    hp: 0,
    style: "blade",
    eatAt: 0.5,
    autoEat: true,
    kills: {},
    bossesDefeated: [],
    loadouts: {},
    totals: { kills: 0, deaths: 0, foodEaten: 0, gearFound: 0 },
    recent: [],
  };
}

export function getMartial(state: GameState): MartialState {
  const m = state.martial;
  if (!m) return defaultMartial();
  return { ...defaultMartial(), ...m, totals: { ...defaultMartial().totals, ...(m.totals ?? {}) } };
}

function withMartial(state: GameState, patch: Partial<MartialState>): GameState {
  return { ...state, martial: { ...getMartial(state), ...patch } };
}

// ----------------------------------------------------------------------------- the hunting companion

/** Companions who could hunt with you now: in your sect, not on a mission or an expedition. */
export function huntCompanionChoices(state: GameState): Companion[] {
  const away = new Set([...(state.activeMissions ?? []).flatMap((m) => m.companionIds), ...(state.expeditions?.active?.squad ?? [])]);
  return state.companions.filter((c) => c.recruited && !c.staysInDomain && !away.has(c.id));
}

/** The companion hunting beside you, if still free to (away on a mission: hunts alone meanwhile). */
export function huntCompanion(state: GameState, override?: string | null): Companion | null {
  const id = override === undefined ? getMartial(state).companionId : override;
  if (!id) return null;
  return huntCompanionChoices(state).find((c) => c.id === id) ?? null;
}

export function setHuntCompanion(state: GameState, companionId: string | null): GameState {
  return withMartial(state, { companionId: companionId ?? undefined });
}

const logLine = (state: GameState, msg: string) => [`Day ${state.day}: ${msg}`, ...state.log].slice(0, 30);
/** A name inside a sentence: its leading “The” lowered (“in the Bamboo Hollows”). */
const mid = (name: string) => name.replace(/^The /, "the ");

// ----------------------------------------------------------------------------- creatures

export function zoneIndexOf(zoneId: string): number {
  return ZONES.findIndex((z) => z.id === zoneId);
}

export function zoneCreatures(zone: ZoneDef): MonsterDef[] {
  return [...zone.monsters, zone.elite, zone.boss];
}

/** A creature you can hunt: its ground, and for a Secret Grove's beast the grove itself (hunted idly since Dec 2026). */
export interface HuntTarget {
  zone: ZoneDef;
  zi: number;
  monster: MonsterDef;
  grove?: SecretGroveDef;
}

const MONSTER_INDEX = new Map<string, HuntTarget>();
ZONES.forEach((zone, zi) => zoneCreatures(zone).forEach((monster) => MONSTER_INDEX.set(monster.id, { zone, zi, monster })));

/** A creature by id: a hunting-ground creature, or a Secret Grove's beast (its id is the grove's). */
export function findMonster(id: string): HuntTarget | null {
  return MONSTER_INDEX.get(id) ?? groveHunt(id);
}

// ----------------------------------------------------------------------------- grove beasts on the idle hunt

/** The ground each grove lies in (its painting is the scene's backdrop, its trails and set bonus count there). */
const GROVE_GROUND: Record<string, string> = {
  grove_mist_den: "bamboo_hollows",
  grove_cold_cavern: "coldiron_caverns",
  grove_wyrm_trench: "wyrm_trench",
  grove_immortal_ruins: "relic_ruins",
};
const GROVE_KIND: Record<string, MonsterDef["kind"]> = {
  grove_mist_den: "beast",
  grove_cold_cavern: "construct",
  grove_wyrm_trench: "dragon",
  grove_immortal_ruins: "construct",
};
/** A grove's beast is built like a ground's elite (rank 9) at the grove's own level. */
export const GROVE_RANK = 9;

export const groveLevel = (g: SecretGroveDef) => g.recommendedLevel ?? g.recommendedPower;
/** The hunting ground whose creatures stand at the grove's level (its pace and stones are measured against it). */
export const groveGroundIndex = (g: SecretGroveDef) => Math.min(ZONES.length - 1, tierForLevel(groveLevel(g)) - 1);

const GROVE_INDEX = new Map<string, HuntTarget>();
/** A Secret Grove's beast as a hunt target, or null for any other id. */
export function groveHunt(id: string): HuntTarget | null {
  if (!id.startsWith("grove_")) return null;
  const cached = GROVE_INDEX.get(id);
  if (cached) return cached;
  const grove = SECRET_GROVES.find((g) => g.id === id);
  if (!grove) return null;
  const at = zoneIndexOf(GROVE_GROUND[id] ?? "");
  const zi = at >= 0 ? at : groveGroundIndex(grove);
  const monster: MonsterDef = {
    id: grove.id,
    name: grove.enemyName,
    title: grove.name,
    kind: GROVE_KIND[id] ?? "beast",
    rank: GROVE_RANK,
    lore: [grove.desc, grove.desc, grove.desc],
    drops: [],
  };
  const out: HuntTarget = { zone: ZONES[zi], zi, monster, grove };
  GROVE_INDEX.set(id, out);
  return out;
}

/** The grove beast's stats: an elite of its level, its XP paying for the whole wait between alphas (groveRespawnMs), so
 *  an hour at a grove teaches about what an hour on its ground's elite does. */
export function groveStats(grove: SecretGroveDef): MonsterStats {
  const key = `grove:${grove.id}`;
  const cached = STATS_CACHE.get(key);
  if (cached) return cached;
  const level = groveLevel(grove);
  const gz = groveGroundIndex(grove);
  const base = creatureStats(level, tierForLevel(level), gz, GROVE_RANK);
  const elite = monsterStats(gz, GROVE_RANK);
  const cycle = (base.designMs ?? 0) + groveRespawnMs(grove);
  const eliteCycle = (elite.designMs ?? 0) + T.respawnMs;
  const out: MonsterStats = { ...base, xp: Math.round((elite.xp * cycle) / eliteCycle) };
  STATS_CACHE.set(key, out);
  return out;
}

/**
 * How long a grove's alpha takes to show again after it falls. Each kill yields what a won duel does (rollGroveKill),
 * so the wait is set for the Spirit Stones an hour to match its ground's elite at the pace both are built for: about
 * twelve minutes a kill. The materials and the gear chance are what a grove is for.
 */
const GROVE_WAIT = new Map<string, number>();
export function groveRespawnMs(grove: SecretGroveDef): number {
  const known = GROVE_WAIT.get(grove.id);
  if (known !== undefined) return known;
  const gz = groveGroundIndex(grove);
  const elite = monsterStats(gz, GROVE_RANK);
  const eliteStones = T.refPower[gz] * T.stonesPerKill * (1 + GROVE_RANK * 0.1);
  const target = (grove.rewardStones / Math.max(1, eliteStones)) * ((elite.designMs ?? 0) + T.respawnMs);
  const level = groveLevel(grove);
  const fight = creatureStats(level, tierForLevel(level), gz, GROVE_RANK).designMs ?? 0;
  const wait = Math.max(T.guardianRespawnMs, Math.round(target - fight));
  GROVE_WAIT.set(grove.id, wait);
  return wait;
}

/** What one grove beast yields (a won duel's spoils, game/groveSpoils.ts, without a guardian's extras): its stones,
 *  each material at its chance, and now and then a forge piece of its tier at the grove's rarity odds. */
export function rollGroveKill(
  state: GameState,
  grove: SecretGroveDef,
  rnd: () => number = Math.random,
  rates = calculateEconomyRates(state)
): { stones: number; resources: { key: ResourceKey; qty: number }[]; gear: { recipe: (typeof FORGE_RECIPES)[number]; rarity: GearInstance["rarity"] } | null } {
  const spoilMult = 1 + (rates.protoGearBonus.spoilsPct + rates.partyGearAggregate.spoilsPct) / 100;
  const stones = Math.round(grove.rewardStones * spoilMult);
  const resources: { key: ResourceKey; qty: number }[] = [];
  for (const drop of grove.drops) {
    if (rnd() <= drop.chance) {
      const base = drop.min + Math.floor(rnd() * (drop.max - drop.min + 1));
      resources.push({ key: drop.key, qty: Math.max(1, Math.round(base * rates.skillBonuses.groveDropMult)) });
    }
  }
  let gear: ReturnType<typeof rollGroveKill>["gear"] = null;
  if (rnd() < grove.gearDropChance + rates.skillBonuses.groveGearBonus) {
    const recipe = groveGearRecipe(grove, rnd);
    gear = { recipe, rarity: recipe.legendary ? "Legendary" : rollDropRarity("grove", rnd) };
  }
  return { stones, resources, gear };
}

/** A forge piece of the grove's tier (or one above), as a grove beast leaves it. */
export function groveGearRecipe(grove: SecretGroveDef, rnd: () => number = Math.random) {
  const tierCandidates = FORGE_RECIPES.filter(
    (r) => r.line === undefined && !r.dropOnly && r.tier <= grove.gearDropTier + 1 && r.tier >= Math.max(1, grove.gearDropTier)
  );
  return tierCandidates[Math.floor(rnd() * tierCandidates.length)] ?? FORGE_RECIPES[0];
}

/** A creature's stats by id (a ground's creature or a grove's beast). */
export function huntFoeStats(target: HuntTarget): MonsterStats {
  return target.grove ? groveStats(target.grove) : monsterStats(target.zi, target.monster.rank);
}

const dmg = (a: number, d: number) => (a <= 0 ? 0 : (a * a) / (a + Math.max(0, d)));

const STATS_CACHE = new Map<string, MonsterStats>();
/** Stats of a creature of this rank in this zone (see MARTIAL_TUNING). */
export function monsterStats(zi: number, rank: number): MonsterStats {
  const key = `${zi}:${rank}`;
  const cached = STATS_CACHE.get(key);
  if (cached) return cached;
  const out = creatureStats(monsterLevel(zi, Math.min(rank, 10)), Math.min(COMBAT.maxTier, zi + 1), zi, rank);
  STATS_CACHE.set(key, out);
  return out;
}

/** A creature of this level, gear tier and rank, its XP from ground `zi`'s pace. */
function creatureStats(level: number, tier: number, zi: number, rank: number): MonsterStats {
  // Built against the typical fighter of its level (game/combatMath.ts): about rankHits landed blows to fell, about
  // rankDamage of that fighter's health lost per fight; blows land 72% of the time on both sides at an even match.
  const r = Math.min(rank, 10);
  const hits = T.rankHits[r];
  const fightMs = (hits / COMBAT.baseHit) * T.styles.blade.attackMs;
  const landed = Math.max(1, (fightMs / T.monsterAttackMs) * COMBAT.baseHit);
  const hit = typicalHit(level, tier);
  const out: MonsterStats = {
    level,
    hp: Math.max(5, Math.round(hits * hit)),
    // (A typical fighter's lifesteal is made up for, so a fight still costs that share: only lifesteal above it helps.)
    atk: Math.max(1, Math.round((T.rankDamage[r] * typicalHp(level, tier) + typicalLeech(level, tier) * hits * hit) / landed)),
    def: Math.round(foeRating(level, tier)),
    attackMs: T.monsterAttackMs,
    xp: Math.round((T.xpPerSec[zi] * fightMs * (1 + 0.04 * (r - 1)) * (r >= 10 ? T.guardianXpMult : 1)) / 1000),
    designMs: fightMs,
  };
  return out;
}

// ----------------------------------------------------------------------------- unlocks

export function zoneKills(state: GameState, zone: ZoneDef): number {
  const k = getMartial(state).kills;
  return zone.monsters.reduce((s, m) => s + (k[m.id] ?? 0), 0);
}

/** Zone 1 is open from the start; each later zone needs its realm and the previous guardian. */
export function zoneUnlocked(state: GameState, zi: number): boolean {
  const zone = ZONES[zi];
  if (!zone) return false;
  const m = getMartial(state);
  if (state.realmIndex < zone.realmIndex && !(m.groundWrits ?? []).includes(zone.id)) return false;
  return zi === 0 || m.bossesDefeated.includes(ZONES[zi - 1].id);
}

/** The stones a hunting writ for this ground costs now, or null if none is needed or possible (its guardian still
 *  stands, or your realm already reaches it). */
export function groundWritCost(state: GameState, zi: number): number | null {
  const zone = ZONES[zi];
  if (!zone || zi === 0 || zoneUnlocked(state, zi)) return null;
  if (!getMartial(state).bossesDefeated.includes(ZONES[zi - 1].id)) return null;
  const short = zone.realmIndex - state.realmIndex;
  if (short <= 0) return null;
  return (T.groundWritStones[zi] ?? T.groundWritStones[T.groundWritStones.length - 1]) * 2 ** (short - 1);
}

/** Open a hunting ground early for stones (groundWritCost). */
export function buyGroundWrit(state: GameState, zi: number): GameState | null {
  const cost = groundWritCost(state, zi);
  if (cost === null || state.stones < cost) return null;
  const m = getMartial(state);
  const zone = ZONES[zi];
  return {
    ...state,
    stones: state.stones - cost,
    martial: { ...m, groundWrits: [...(m.groundWrits ?? []), zone.id] },
    log: logLine(state, `Bought a hunting writ for ${mid(zone.name)}.`),
  };
}

/** The hunting ground a won campaign of this Combat Level opens: the one past its own (a boss of level 4 + 7r stands
 *  in ground r; beating it proves you for ground r + 1). */
export const campaignGroundIndex = (campaignLevel: number) => Math.min(ZONES.length - 1, tierForLevel(campaignLevel));

/** A first conquest grants a hunting writ for campaignGroundIndex (its realm no longer bars it; its previous guardian
 *  still does). No-op if that ground is already open or held by a writ. */
export function grantCampaignWrit(state: GameState, campaignLevel: number): GameState {
  const zone = ZONES[campaignGroundIndex(campaignLevel)];
  const m = getMartial(state);
  if (!zone || (m.groundWrits ?? []).includes(zone.id) || state.realmIndex >= zone.realmIndex) return state;
  return {
    ...state,
    martial: { ...m, groundWrits: [...(m.groundWrits ?? []), zone.id] },
    log: logLine(state, `The new court's writ opens ${zone.name} to your hunters.`),
  };
}

export function zoneLockReason(state: GameState, zi: number): string | null {
  const zone = ZONES[zi];
  if (!zone) return "Unknown";
  if (zi > 0 && !getMartial(state).bossesDefeated.includes(ZONES[zi - 1].id))
    return `Defeat the guardian of ${mid(ZONES[zi - 1].name)}`;
  if (state.realmIndex < zone.realmIndex) return `Reach ${REALMS[zone.realmIndex]?.name ?? "the realm needed here"}`;
  return null;
}

/** Ordinary creatures are always open in an open zone; the elite and guardian need kills first. */
export function monsterUnlocked(state: GameState, zone: ZoneDef, monster: MonsterDef): boolean {
  if (monster.rank <= 8) return true;
  if (monster.rank === 9) return zoneKills(state, zone) >= T.eliteUnlockKills;
  return (getMartial(state).kills[zone.elite.id] ?? 0) >= T.bossUnlockEliteKills;
}

/** 0 = unseen, 1–3 = lore revealed so far. */
export function bestiaryTier(kills: number): number {
  return T.loreKills.filter((k) => kills >= k).length;
}

/** Kills that master a creature (its last lore count). */
export const MASTERY_KILLS = T.loreKills[T.loreKills.length - 1];

/** How many creatures you have mastered. */
export function masteredCount(state: Pick<GameState, "martial">): number {
  const kills = state.martial?.kills ?? {};
  let n = 0;
  for (const id in kills) if (kills[id] >= MASTERY_KILLS) n += 1;
  return n;
}

/** Every creature of a ground (its elite and guardian too) mastered: the ground has nothing left to teach (owner, Dec
 *  2026: a whole night of kills went into a ground mastered long before, with nothing saying so). */
export function groundMastered(state: Pick<GameState, "martial">, zi: number): boolean {
  const zone = ZONES[zi];
  const kills = state.martial?.kills ?? {};
  return Boolean(zone) && zoneCreatures(zone).every((mon) => (kills[mon.id] ?? 0) >= MASTERY_KILLS);
}

/** The next ground after a mastered one, and the first creature there not yet mastered (null at the last ground). */
export function nextGroundAfter(state: GameState, zi: number): { zi: number; open: boolean; monster: MonsterDef } | null {
  const zone = ZONES[zi + 1];
  if (!zone) return null;
  const kills = getMartial(state).kills;
  const monster = zoneCreatures(zone).find((mon) => (kills[mon.id] ?? 0) < MASTERY_KILLS) ?? zone.monsters[0];
  return { zi: zi + 1, open: zoneUnlocked(state, zi + 1), monster };
}

/** The lasting hunting XP bonus your mastered creatures give (MARTIAL_TUNING.masteryXpEach, capped). */
export function masteryXpBonus(state: Pick<GameState, "martial">): number {
  return Math.min(T.masteryXpCap, masteredCount(state) * T.masteryXpEach);
}

export function masteryDamage(kills: number): number {
  const tier = bestiaryTier(kills);
  return tier >= 3 ? T.masteryDamage[2] : tier >= 2 ? T.masteryDamage[1] : 0;
}

// ----------------------------------------------------------------------------- your stats

export interface HuntProfile {
  style: CombatStyle;
  /** Landing blows (your style), damage (Might), guard (Iron Body), health (Vitality). */
  styleLevel: number;
  mightLevel: number;
  ironLevel: number;
  vitalityLevel: number;
  /** Attack per swing before crits and matchups. */
  atk: number;
  /** Guard rating (Iron Body + armour tier): how often creatures land on you. */
  def: number;
  /** Your rating for landing blows (style level + weapon tier). */
  accRating: number;
  maxHp: number;
  attackMs: number;
  crit: number;
  critMult: number;
  /** Share of damage dealt healed back (0–1). */
  lifesteal: number;
  /** Extra Spirit Stones / drops (percent). */
  spoilsPct: number;
  power: number;
  /** 6-piece set bonus: extra damage / spoils against one zone's creatures (zone index). */
  zoneBonus: Record<number, { dmg: number; spoils: number; xp?: number }>;
  /** The hunting companion's effects (huntCompanions.ts); all 0 when you hunt alone. */
  companionId: string | null;
  /** Less damage taken (0–1). */
  guard: number;
  /** The foe swings this much more slowly (0.15 = 15% longer between its swings). */
  foeSlow: number;
  /** Health healed after each kill, as a share of max health. */
  mendPerKill: number;
  /** Extra hunting XP (0.1 = +10%). */
  xpBonus: number;
  /** Chance that an eaten dish isn't used up. */
  foodSave: number;
  /** Extra damage against one kind of creature. */
  bane: { kind: MonsterDef["kind"]; pct: number } | null;
}

const skillLv = (state: GameState, id: string) => levelForXp((state.skillXp as Record<string, number>)?.[id] ?? 0);

export function combatLevel(state: GameState): number {
  const best = Math.max(...(["blade", "flyingsword", "spellcraft"] as const).map((x) => skillLv(state, x)));
  return combatLevelOf(best, skillLv(state, "might"), skillLv(state, "ironbody"), skillLv(state, "vitality"));
}

/** Give a fight's XP by your stance (game/combatMath.ts STANCE_SHARES): your style, Might and Iron Body share it, and
 *  Vitality always gains a third. */
export function grantCombatXp(state: GameState, xp: number, now = Date.now()): GameState {
  const m = getMartial(state);
  const sh = STANCE_SHARES[m.stance ?? "balanced"];
  // Each art levels at the pace of SKILL_TUNING.xpPace (data/skills/xp.ts paceXpMult).
  const part = (skill: string, share: number) => Math.round(xp * share * paceXpMult(skill, skillLv(state, skill)));
  let next = addSkillXp(state, m.style, part(m.style, sh.style), now);
  next = addSkillXp(next, "might", part("might", sh.might), now);
  next = addSkillXp(next, "ironbody", part("ironbody", sh.ironbody), now);
  return addSkillXp(next, "vitality", part("vitality", VITALITY_SHARE), now);
}

/** All the XP a fight's `xp` gives across your arts (stance shares × each art's early-level pace), as a multiple of
 *  `xp`: what the hunt shows as gained. */
export function combatXpSpread(state: GameState): number {
  const m = getMartial(state);
  const sh = STANCE_SHARES[m.stance ?? "balanced"];
  const at = (skill: string) => paceXpMult(skill, skillLv(state, skill));
  return sh.style * at(m.style) + sh.might * at("might") + sh.ironbody * at("ironbody") + VITALITY_SHARE * at("vitality");
}

export function setCombatStance(state: GameState, stance: CombatStance): GameState {
  return withMartial(state, { stance });
}

/** Can you wear this piece yet? (weapons: that style's level; the rest: Iron Body; game/combatMath.ts). */
export function canWear(state: GameState, g: GearInstance): boolean {
  const req = gearRequirement(g.slot, g.tier ?? 1);
  const lvl = req.skill === "style" ? skillLv(state, g.style ?? getMartial(state).style) : skillLv(state, "ironbody");
  return lvl >= req.level;
}

/** What you wear, for fighting: pieces you can wear count; the rest wait for your level. */
const RECIPE_POWER = new Map(FORGE_RECIPES.map((r) => [r.id, r.baseStats.power ?? 0]));
/** A piece's attack, guard and health in a fight (older pieces rebuilt on their tier: combatMath.itemCombatStats). */
export function gearFightStats(g: GearInstance): { attack: number; defense: number; hp: number } {
  return itemCombatStats(g.slot, getEffectiveGearStats(g), { tier: g.tier ?? 1, basePower: RECIPE_POWER.get(g.recipeId) ?? 0 });
}

/** A companion's blow in a duel: their level and the weapon they wear (one of a tier above their level waits, like
 *  yours). Without one they fight at bareHand of a typical weapon, so arming them pays (an audit, Dec 2026: their gear
 *  used to do nothing in a fight). */
export function companionWeaponAttack(state: GameState, c: { id: string; level: number }): number {
  const uid = state.companionGear?.[c.id]?.weapon;
  const g = uid ? state.inventoryGear.find((x) => x.uid === uid) : undefined;
  const worn = g && levelForTier(g.tier ?? 1) <= c.level ? gearFightStats(g).attack : 0;
  return Math.max(worn, typicalWeapon(c.level) * T.companionBareHand);
}

export function combatGear(state: GameState) {
  const byUid = new Map(state.inventoryGear.map((g) => [g.uid, g]));
  const out = {
    attackByStyle: { blade: 0, flyingsword: 0, spellcraft: 0 } as Record<CombatStyle, number>,
    defense: 0,
    hp: 0,
    crit: 0,
    lifesteal: 0,
    spoilsPct: 0,
    sets: {} as Record<number, number>,
    /** Worn pieces of each realm's regalia (data/martial/regalia.ts). */
    regalia: {} as Record<string, number>,
    weaponTier: { blade: 0, flyingsword: 0, spellcraft: 0 } as Record<CombatStyle, number>,
    armorTierSum: 0,
    tooHigh: [] as GearInstance[],
  };
  for (const uid of Object.values(state.protagonistGear ?? {})) {
    const g = uid ? byUid.get(uid) : undefined;
    if (!g) continue;
    if (!canWear(state, g)) {
      out.tooHigh.push(g);
      continue;
    }
    const c = gearFightStats(g);
    const eff = getEffectiveGearStats(g);
    if (g.slot === "weapon") {
      const styles: CombatStyle[] = g.style ? [g.style] : ["blade", "flyingsword", "spellcraft"];
      for (const st of styles) {
        out.attackByStyle[st] += c.attack;
        out.weaponTier[st] = Math.max(out.weaponTier[st], g.tier ?? 1);
      }
    } else {
      (Object.keys(out.attackByStyle) as CombatStyle[]).forEach((k) => (out.attackByStyle[k] += c.attack));
      out.armorTierSum += g.tier ?? 1;
    }
    out.defense += c.defense;
    out.hp += c.hp;
    out.crit += eff.critChanceBonus ?? 0;
    out.lifesteal += eff.lifestealPct ?? 0;
    out.spoilsPct += eff.spoilsPct ?? 0;
    if (g.line !== undefined) out.sets[g.line] = (out.sets[g.line] ?? 0) + 1;
    const realm = regaliaRealmOf(g.recipeId);
    if (realm) out.regalia[realm] = (out.regalia[realm] ?? 0) + 1;
  }
  return out;
}

export function huntProfile(state: GameState, rates = calculateEconomyRates(state), companionOverride?: string | null): HuntProfile {
  const m = getMartial(state);
  const style = m.style;
  const trait = T.styles[style];
  const styleLevel = skillLv(state, style);
  const mightLevel = skillLv(state, "might");
  const ironLevel = skillLv(state, "ironbody");
  const vitalityLevel = skillLv(state, "vitality");
  const gear = combatGear(state);
  const gearAtk =
    gear.attackByStyle[style] +
    (Object.entries(gear.attackByStyle) as [CombatStyle, number][])
      .filter(([s]) => s !== style)
      .reduce((sum, [, v]) => sum + v * T.offStyleWeapon * 0, 0);
  // Set bonuses: 2 / 4 / 6 pieces of one hunting-ground line.
  let attackPct = 0;
  let defensePct = 0;
  let hpPct = 0;
  const zoneBonus: Record<number, { dmg: number; spoils: number; xp?: number }> = {};
  for (const [line, n] of Object.entries(gear.sets)) {
    if (n >= 2) attackPct += SET_BONUS[0].attackPct;
    if (n >= 4) {
      defensePct += SET_BONUS[1].defensePct;
      hpPct += SET_BONUS[1].hpPct;
    }
    if (n >= 6) zoneBonus[Number(line)] = { dmg: SET_BONUS[2].zoneDamage, spoils: SET_BONUS[2].zoneSpoils };
  }
  // A realm maiden's regalia: 2 / 3 / 5 pieces of one realm's set.
  for (const n of Object.values(gear.regalia)) {
    for (const b of REGALIA_SET) {
      if (n < b.pieces) continue;
      attackPct += "attackPct" in b ? b.attackPct : 0;
      defensePct += "defensePct" in b ? b.defensePct : 0;
      hpPct += "hpPct" in b ? b.hpPct : 0;
    }
  }
  // A region's gazetteer chapters (game/gazetteers.ts): more experience (Adept) and spoils (Master) on its grounds.
  ZONES.forEach((_z, zi) => {
    const xp = gazetteerHuntXp(state, zi);
    const spoils = gazetteerSpoils(state, zi);
    if (!xp && !spoils) return;
    const cur = zoneBonus[zi] ?? { dmg: 0, spoils: 0 };
    zoneBonus[zi] = { dmg: cur.dmg, spoils: cur.spoils + spoils, xp };
  });
  // A region in good Order (the Throne's rulings, game/throneBonus.ts): more spoils on its grounds.
  ZONES.forEach((_z, zi) => {
    const boost = orderBoost(state, zi);
    if (!boost) return;
    const cur = zoneBonus[zi] ?? { dmg: 0, spoils: 0 };
    zoneBonus[zi] = { ...cur, spoils: cur.spoils + boost };
  });
  // Guardian marks (data/martial/guardianMarks.ts): felled often enough, a guardian's ground fears you.
  const kills0 = getMartial(state).kills;
  ZONES.forEach((z, zi) => {
    const marks = marksFor(kills0[z.boss.id] ?? 0);
    if (!marks.length) return;
    const cur = zoneBonus[zi] ?? { dmg: 0, spoils: 0 };
    zoneBonus[zi] = { ...cur, dmg: cur.dmg + marks.reduce((s, m) => s + m.dmg, 0), spoils: cur.spoils + marks.reduce((s, m) => s + m.spoils, 0) };
  });
  // Timed dishes, pills and talismans that sharpen you for the hunt.
  const life = collectLifeBonuses(state);
  // The companion beside you (one at most): add up their two effects.
  const comp = huntCompanion(state, companionOverride);
  const cp = { strike: 0, crit: 0, guard: 0, weaken: 0, mend: 0, leech: 0, haste: 0, spoils: 0, insight: 0, provision: 0, style: 0 };
  let bane: HuntProfile["bane"] = null;
  if (comp) {
    for (const d of huntPerks(comp)) {
      if (d.kind === "bane") bane = { kind: d.target ?? "beast", pct: d.value };
      else if (d.kind === "style") cp.style += d.style === style ? d.value : 0;
      else cp[d.kind] += d.value;
    }
  }
  // Fighting runs on fighting (game/combatMath.ts): your blows from your style's level and your weapon, your guard and
  // health from Iron Body and armour. The Dao skill tree's combat arts (Sword Intent, Blood Rejuvenation) are the one
  // bridge from cultivation.
  const sk = rates.skillBonuses;
  const atk =
    hitDamage(mightLevel, gearAtk) *
    trait.dmg *
    (1 + attackPct + life.huntAttack) *
    (1 + cp.strike + cp.style) *
    (sk?.strikeDamageMult ?? 1);
  const armorTier = gear.armorTierSum / 11;
  const def = rating(ironLevel + COMBAT.ironTrail, armorTier) * (1 + defensePct + life.huntDefense);
  const accRating = rating(styleLevel, gear.weaponTier[style]);
  // Landing blows from your style, damage from Might, guard from Iron Body, health from Vitality (the stances).
  const maxHp = Math.round(healthFor(vitalityLevel, gear.hp) * (rates.lifeBonuses?.hpMult ?? 1) * (1 + hpPct + life.huntHp));
  const power = combatLevel(state);
  // Might's and Vitality's arts (data/martial/stanceArts.ts).
  const arts = stanceArtTotals(mightLevel, vitalityLevel);
  return {
    style,
    styleLevel,
    mightLevel,
    ironLevel,
    vitalityLevel,
    atk,
    def,
    accRating,
    maxHp,
    attackMs: trait.attackMs / (1 + cp.haste),
    crit: Math.min(0.75, trait.crit + gear.crit + cp.crit + arts.critChance),
    critMult: T.critMult + arts.critDamage,
    // Capped on the hunt: past a fifth, lifesteal would make a fighter untouchable (a late-game tuning sim).
    lifesteal: Math.min(0.2, gear.lifesteal / 100 + cp.leech + (sk?.lifestealPct ?? 0)),
    spoilsPct: gear.spoilsPct + life.huntSpoils * 100 + cp.spoils * 100,
    power,
    zoneBonus,
    companionId: comp?.id ?? null,
    guard: Math.min(0.6, cp.guard),
    foeSlow: cp.weaken,
    mendPerKill: cp.mend + arts.regen,
    xpBonus: cp.insight + masteryXpBonus(state),
    foodSave: Math.min(0.6, cp.provision),
    bane,
  };
}

export interface FightPreview {
  /** Average damage per swing (crits included). */
  hit: number;
  hits: number;
  fightMs: number;
  /** Health lost per fight after lifesteal. */
  dmgPerFight: number;
  killsPerHour: number;
  xpPerHour: number;
  /** How dangerous it is for you right now. */
  risk: "trivial" | "easy" | "fair" | "hard" | "deadly";
  matchup: "weak" | "resist" | "even";
  /** Your chance to land a blow, and its chance to land one on you. */
  accuracy: number;
  foeAccuracy: number;
  /** The share of this creature's XP you still earn (1 until you outgrow it; see huntXpFade). */
  xpFade: number;
  /** The share of a kill's XP its pace allows (MARTIAL_TUNING.huntXpPaceCap): below 1 when you fell it far faster than built. */
  xpPace: number;
}

/** The share of a creature's XP you still earn: all of it near your level, fading once you have outgrown it. */
export function huntXpFade(power: number, creatureLevel: number): number {
  const over = power - creatureLevel - T.huntXpGrace;
  return over <= 0 ? 1 : Math.max(T.huntXpFloor, 1 - over * T.huntXpStep);
}

/** The wait before the next creature: a guardian takes a while to rise again, a grove's alpha longer (groveRespawnMs). */
export function respawnFor(monster: Pick<MonsterDef, "rank" | "id">): number {
  const grove = groveHunt(monster.id)?.grove;
  if (grove) return groveRespawnMs(grove);
  return monster.rank >= 10 ? T.guardianRespawnMs : T.respawnMs;
}

export function fightPreview(p: HuntProfile, monster: MonsterDef, ms: MonsterStats, kills = 0): FightPreview {
  const matchup = monster.weak === p.style ? "weak" : monster.resist === p.style ? "resist" : "even";
  const zi = findMonster(monster.id)?.zi ?? -1;
  const mult =
    (matchup === "weak" ? T.weakMult : matchup === "resist" ? T.resistMult : 1) *
    (1 + masteryDamage(kills) + (p.zoneBonus[zi]?.dmg ?? 0)) *
    (p.bane && p.bane.kind === monster.kind ? 1 + p.bane.pct : 1);
  // Damage on a landed blow (crits averaged in); blows land by your rating against its guard, and its blows on you by
  // its rating against your guard (game/combatMath.ts).
  const hit = Math.max(1, p.atk * mult * (1 + p.crit * (p.critMult - 1)));
  const accuracy = landChance(p.accRating, ms.def);
  const foeAccuracy = landChance(foeRating(ms.level), p.def, true);
  const landed = Math.max(1, Math.ceil(ms.hp / hit));
  const swings = Math.max(1, Math.round(landed / accuracy));
  const fightMs = swings * p.attackMs;
  const foeSwings = Math.floor(fightMs / (ms.attackMs * (1 + (p.foeSlow ?? 0))));
  const taken = foeSwings * foeAccuracy * ms.atk * (1 - (p.guard ?? 0));
  // Lifesteal heals back at most part of what a fight costs, so even the best kit still eats (Dec 2026: Heaven-grade gear
  // of your own tier cancelled every blow, guardian included).
  const dmgPerFight = Math.max(taken * (1 - T.lifestealMaxShare), taken - p.lifesteal * ms.hp);
  const respawn = respawnFor(monster);
  const cycle = fightMs + respawn;
  const share = dmgPerFight / Math.max(1, p.maxHp);
  const xpFade = huntXpFade(p.power ?? 0, ms.level);
  const xpPace = ms.designMs ? Math.min(1, (T.huntXpPaceCap * cycle) / (ms.designMs + respawn)) : 1;
  const risk = share >= 1 ? "deadly" : share > 0.45 ? "hard" : share > 0.2 ? "fair" : share > 0.06 ? "easy" : "trivial";
  return {
    hit,
    hits: swings,
    fightMs,
    dmgPerFight,
    killsPerHour: 3_600_000 / cycle,
    xpPerHour: (3_600_000 / cycle) * ms.xp * xpPace * xpFade * (1 + (p.xpBonus ?? 0) + (p.zoneBonus[zi]?.xp ?? 0)),
    xpFade,
    xpPace,
    risk,
    matchup,
    accuracy,
    foeAccuracy,
  };
}

/**
 * "Can I leave this running overnight?" How long an idle hunt lasts before you must fall back:
 * your health plus the food Auto-eat would use, against the health lost per hour after the
 * breather between fights. safe ≥ 8 h (or no net loss), risky 1–8 h, short < 1 h.
 */
export function idleEndurance(state: GameState, p: HuntProfile, fp: FightPreview): { hours: number; verdict: "safe" | "risky" | "short" } {
  if (fp.risk === "deadly") return { hours: 0, verdict: "short" };
  const netPerFight = fp.dmgPerFight - p.maxHp * (T.respawnRegen + (p.mendPerKill ?? 0));
  if (netPerFight <= 0) return { hours: Infinity, verdict: "safe" };
  const m = getMartial(state);
  const owned = state.lifeSkills?.dishes ?? {};
  const foodHp =
    (m.autoEat ? foodQueue(state).reduce((sum, d) => sum + (owned[d.id] ?? 0) * Math.min(d.heal, p.maxHp), 0) : 0) / (1 - (p.foodSave ?? 0));
  const hours = (p.maxHp + foodHp) / (netPerFight * fp.killsPerHour);
  // Safe = lasts the whole offline window (SKILL_TUNING.offlineCapHours).
  return { hours, verdict: hours >= OFFLINE_HOURS ? "safe" : hours >= 1 ? "risky" : "short" };
}

// ----------------------------------------------------------------------------- food

function foodQueue(state: GameState): { id: string; heal: number }[] {
  const owned = state.lifeSkills?.dishes ?? {};
  const prov = state.lifeSkills?.provisionDishId;
  const list = DISHES.filter((d) => (owned[d.id] ?? 0) > 0 && d.heal > 0).sort((a, b) => dishHeal(b) - dishHeal(a));
  const first = prov ? list.find((d) => d.id === prov) : undefined;
  // Each dish heals a fixed amount (game/combatMath.ts), so better dishes matter as your health grows.
  // Vitality's arts make every dish heal more (data/martial/stanceArts.ts).
  const more = 1 + stanceArtTotals(0, skillLv(state, "vitality")).foodHeal;
  return [...(first ? [first] : []), ...list.filter((d) => d.id !== prov)].map((d) => ({ id: d.id, heal: Math.round(dishHeal(d) * more) }));
}

// ----------------------------------------------------------------------------- actions

/** Your hunting health now: what a hunt left you with, plus what has come back since (MARTIAL_TUNING.restRegenPerSec).
 *  A save that never hunted, or one from before this was kept, starts at full health. */
export function restedHp(m: MartialState, maxHp: number, now = Date.now()): number {
  if (m.hp <= 0 || !m.hpAt) return maxHp;
  return Math.min(maxHp, m.hp + (Math.max(0, now - m.hpAt) / 1000) * T.restRegenPerSec * maxHp);
}

export function startHunt(state: GameState, zoneId: string, monsterId: string, now = Date.now()): GameState | null {
  const zi = zoneIndexOf(zoneId);
  const zone = ZONES[zi];
  const found = findMonster(monsterId);
  if (!zone || !found || found.grove || found.zone.id !== zoneId) return null;
  if (!zoneUnlocked(state, zi) || !monsterUnlocked(state, zone, found.monster)) return null;
  const prof = huntProfile(state);
  const m = getMartial(state);
  const fresh = state.activeTask?.kind !== "hunt";
  return {
    ...state,
    activeTask: { kind: "hunt", zoneId, monsterId, progressMs: 0 },
    martial: { ...m, hp: fresh ? restedHp(m, prof.maxHp, now) : m.hp <= 0 ? prof.maxHp : Math.min(m.hp, prof.maxHp), hpAt: now },
    log: logLine(state, `Began hunting ${mid(found.monster.name)} in ${mid(zone.name)}.`),
  };
}

/**
 * Move on when mastered (MartialState.moveOnMastered, off unless you turn it on): once the creature an idle hunt is on is
 * mastered and gives under half its XP, the hunt moves to the next stronger creature not yet mastered, on the same
 * ground and then the next open ones, that it can hold through a night on your food (idleEndurance "safe"). The ground's
 * guardian comes last on its ground, once its elite has opened it: it used to be left to you, so a hunt with every
 * other creature mastered sat on the elite for good and the next ground never opened (Dec 2026). Groves are left to
 * you. Unchanged when there is nowhere to go (owner, Dec 2026: “I master every enemy, then move on”, and a night on a
 * mastered creature earned a tenth of its XP). Off by default: the owner masters each creature by hand and wants to
 * choose when to move on.
 */
export function climbAfterMastery(state: GameState, now = Date.now()): GameState {
  const task = state.activeTask;
  if (task?.kind !== "hunt") return state;
  const m = getMartial(state);
  if (m.moveOnMastered !== true || (m.kills[task.monsterId] ?? 0) < MASTERY_KILLS) return state;
  const found = findMonster(task.monsterId);
  if (!found || found.grove) return state;
  const p = huntProfile(state);
  const cur = fightPreview(p, found.monster, huntFoeStats(found), m.kills[found.monster.id] ?? 0);
  if (cur.xpFade * cur.xpPace >= CLIMB_BELOW_XP) return state;
  for (let zi = found.zi; zi < ZONES.length && zoneUnlocked(state, zi); zi += 1) {
    const zone = ZONES[zi];
    for (const mon of zoneCreatures(zone)) {
      if (zi === found.zi && mon.rank <= found.monster.rank) continue;
      const kills = m.kills[mon.id] ?? 0;
      if (kills >= MASTERY_KILLS || !monsterUnlocked(state, zone, mon)) continue;
      const fp = fightPreview(p, mon, monsterStats(zi, mon.rank), kills);
      if (fp.risk === "hard" || fp.risk === "deadly" || idleEndurance(state, p, fp).verdict !== "safe") continue;
      const next = startHunt(state, zone.id, mon.id, now);
      if (!next) continue;
      const nm = getMartial(next);
      const line = `${found.monster.name} mastered · on to ${mon.name}`;
      return {
        ...next,
        martial: { ...nm, recent: [{ at: now, monsterId: mon.id, text: line }, ...nm.recent].slice(0, T.recentKept) },
        log: logLine(state, `${found.monster.name} mastered: the hunt moved on to ${mid(mon.name)} in ${mid(zone.name)}.`),
      };
    }
  }
  return state;
}

/** Below this share of its XP a mastered creature is left for the next one (climbAfterMastery). */
const CLIMB_BELOW_XP = 0.5;

/** Is this grove open to you (its Mountain Gate level)? */
export const groveOpen = (state: GameState, grove: SecretGroveDef) => (state.buildings?.grand_gate ?? 0) >= grove.minGateLevel;

/** Hunt a Secret Grove's beast in the activity slot, like a ground's creature: it runs offline, each kill yields the
 *  grove's spoils (rollGroveKill). The idle hunt is the only way a grove is fought (the hands-on duel is gone). */
export function startGroveHunt(state: GameState, groveId: string, now = Date.now()): GameState | null {
  const found = groveHunt(groveId);
  if (!found?.grove || !groveOpen(state, found.grove)) return null;
  const prof = huntProfile(state);
  const m = getMartial(state);
  const fresh = state.activeTask?.kind !== "hunt";
  return {
    ...state,
    activeTask: { kind: "hunt", zoneId: found.zone.id, monsterId: groveId, progressMs: 0 },
    martial: { ...m, hp: fresh ? restedHp(m, prof.maxHp, now) : m.hp <= 0 ? prof.maxHp : Math.min(m.hp, prof.maxHp), hpAt: now },
    log: logLine(state, `Began hunting ${mid(found.monster.name)} in ${mid(found.grove.name)}.`),
  };
}

export function stopHunt(state: GameState, now = Date.now()): GameState {
  if (state.activeTask?.kind !== "hunt") return state;
  const m = getMartial(state);
  return { ...state, activeTask: null, martial: { ...m, hpAt: now } };
}

export function setCombatStyle(state: GameState, style: CombatStyle): GameState {
  return withMartial(state, { style });
}

export function setEatAt(state: GameState, eatAt: number, autoEat?: boolean): GameState {
  const m = getMartial(state);
  return withMartial(state, { eatAt: Math.max(0.2, Math.min(0.9, eatAt)), autoEat: autoEat ?? m.autoEat });
}

export function setMoveOnMastered(state: GameState, on: boolean): GameState {
  return withMartial(state, { moveOnMastered: on });
}

// ----------------------------------------------------------------------------- the hunt, step by step

export interface HuntStepReport {
  kills: number;
  deaths: number;
  eaten: number;
  stones: number;
  xp: number;
  drops: Partial<Record<ResourceKey, number>>;
  gear: string[];
  /** Keepsakes the creature yielded (Collection Log), and whether the first was new to the log. */
  trophies?: number;
  newTrophy?: boolean;
  /** Time not spent: the step stopped at the kill that mastered the creature (climbAfterMastery runs, then the rest). */
  leftMs?: number;
}

/** Advance the hunt in the activity slot by `elapsedMs` (live ticks and offline catch-up). */
export function stepHunt(prev: GameState, elapsedMs: number, now = Date.now()): { state: GameState; report: HuntStepReport } {
  const report: HuntStepReport = { kills: 0, deaths: 0, eaten: 0, stones: 0, xp: 0, drops: {}, gear: [] };
  const task = prev.activeTask;
  if (task?.kind !== "hunt" || elapsedMs <= 0) return { state: prev, report };
  const found = findMonster(task.monsterId);
  if (!found) return { state: { ...prev, activeTask: null }, report };
  const { zone, zi, monster, grove } = found;

  const rates = calculateEconomyRates(prev);
  const p = huntProfile(prev, rates);
  const ms = huntFoeStats(found);
  const m0 = getMartial(prev);
  const kills0 = m0.kills[monster.id] ?? 0;
  const fp = fightPreview(p, monster, ms, kills0);
  const cycleMs = fp.fightMs + respawnFor(monster);
  const isGuardian = !grove && monster.rank >= 10;
  // With Move on when mastered, stop at the kill that masters it so the hunt can move on (climbAfterMastery).
  const stopAt = !grove && m0.moveOnMastered === true && kills0 < MASTERY_KILLS ? MASTERY_KILLS - kills0 : Infinity;

  let hp = m0.hp > 0 ? Math.min(m0.hp, p.maxHp) : p.maxHp;
  let total = task.progressMs + elapsedMs;
  const dishes = { ...(prev.lifeSkills?.dishes ?? {}) };
  const queue = foodQueue(prev);
  const eat = (): boolean => {
    const next = queue.find((d) => (dishes[d.id] ?? 0) > 0);
    if (!next) return false;
    // A companion who keeps the larder sometimes makes a dish last.
    if (Math.random() >= p.foodSave) dishes[next.id] -= 1;
    hp = Math.min(p.maxHp, hp + next.heal);
    report.eaten += 1;
    return true;
  };

  const resources = { ...prev.resources };
  const spoils = 1 + p.spoilsPct / 100 + (p.zoneBonus[zi]?.spoils ?? 0);
  // What this ground is hunted for (game/huntFocus.ts); a grove keeps its own spoils.
  const focus = HUNT_FOCUS[grove ? "even" : focusOf(prev, zone.id)];
  const stonesPerKill = T.refPower[zi] * (T.stonesPerKill * (1 + monster.rank * 0.1) + (isGuardian ? T.guardianStones : 0)) * spoils * focus.stones;
  const gearChance = (isGuardian ? T.guardianGearChance : monster.rank === 9 ? T.eliteGearChance : T.gearChance) * focus.finds;
  // A guardian's first fall always leaves its legendary; after that a share of its gear is the legendary, the rest its
  // line, with a richer roll (the duel's old spoils, game/groveSpoils.ts).
  let firstFall = isGuardian && !m0.bossesDefeated.includes(zone.id);
  let cubs = 0;
  const newGear = [] as GameState["inventoryGear"];
  let retreated = false;
  // Grove beasts leave no keepsake (the Collection Log keeps the grounds' creatures).
  const keepsake = grove ? 0 : trophyChance(monster.rank) * focus.finds;
  let trophies = 0;
  // A grove's beast yields a won duel's spoils at each kill (rollGroveKill).
  let groveStones = 0;
  const groveGear: string[] = [];

  // Ready for the next fight before it starts, not when it ends (owner, Dec 2026: the scene ran your health to 0 and
  // the fight went on, the food eaten only once it was over): eat if allowed, else fall back before stepping in.
  // A fight that costs more than your whole health can't be eaten through: fall back without touching the food (it
  // used to eat the whole larder, thousands of dishes, in one tick before falling back from a creature far too strong).
  const outmatched = fp.dmgPerFight >= p.maxHp;
  const ready = (): boolean => {
    while (!outmatched && hp <= fp.dmgPerFight && m0.autoEat && eat()) {
      /* keep eating */
    }
    return hp > fp.dmgPerFight;
  };
  if (task.progressMs >= 0 && !ready()) {
    report.deaths += 1;
    retreated = true;
  }

  // A cycle is the fight, then the walk to the next creature. The kill (and its spoils) counts the moment
  // the fight ends; the walk follows as negative progress ([-respawnMs, 0) while walking).
  while (!retreated && total >= fp.fightMs && report.kills + report.deaths < T.maxFightsPerStep && report.kills < stopAt) {
    // Not enough health for this fight: eat (if allowed), otherwise fall back before it kills you.
    if (!ready()) {
      report.deaths += 1;
      retreated = true;
      break;
    }
    hp -= fp.dmgPerFight;
    total -= cycleMs;
    report.kills += 1;
    if (grove) {
      const sp = rollGroveKill(prev, grove, Math.random, rates);
      groveStones += sp.stones;
      for (const r of sp.resources) {
        resources[r.key] = (resources[r.key] ?? 0) + r.qty;
        report.drops[r.key] = (report.drops[r.key] ?? 0) + r.qty;
      }
      // Offline a night's grove hunt can find a good deal of gear: keep it all (a ground's creatures find far less).
      if (sp.gear && newGear.length < 40) {
        const g = createGearInstance(sp.gear.recipe, sp.gear.rarity);
        newGear.push(g);
        report.gear.push(`[${g.rarity}] ${g.name}`);
        groveGear.push(sp.gear.recipe.id);
      }
      hp = Math.min(p.maxHp, hp + p.maxHp * (T.respawnRegen + p.mendPerKill));
      while (m0.autoEat && hp < p.maxHp * m0.eatAt && eat()) {
        /* eat up to the threshold */
      }
      if (!ready()) {
        report.deaths += 1;
        retreated = true;
        break;
      }
      continue;
    }
    // Loot.
    for (const d of monster.drops) {
      if (Math.random() >= d.chance) continue;
      const rolled = d.min + Math.floor(Math.random() * (d.max - d.min + 1));
      const qty = focus.drops === 1 ? rolled : scaledQty(rolled, focus.drops);
      if (qty <= 0) continue;
      if (d.key === "stones") report.stones += qty;
      else {
        const k = d.key as ResourceKey;
        resources[k] = (resources[k] ?? 0) + qty;
        report.drops[k] = (report.drops[k] ?? 0) + qty;
      }
    }
    // Now and then the creature's keepsake (the Collection Log).
    if (Math.random() < keepsake) trophies += 1;
    if (isGuardian && Math.random() < focus.finds / CUB_ODDS) cubs += 1;
    if (newGear.length < 8 && (firstFall || Math.random() < gearChance)) {
      const legendary = isGuardian && (firstFall || Math.random() < T.guardianLegendaryShare);
      firstFall = false;
      const rec = legendary ? LEGENDARY_RECIPES[zi] : gearDropRecipe(zi);
      if (rec) {
        const rarity = rec.legendary ? "Legendary" : rollDropRarity(isGuardian ? "guardian" : monster.rank === 9 ? "elite" : "regular");
        const g = createGearInstance(rec, rarity);
        newGear.push(g);
        report.gear.push(`[${g.rarity}] ${g.name}`);
      }
    }
    // Catch your breath (and your companion's mending); top up if you set Auto-eat.
    hp = Math.min(p.maxHp, hp + p.maxHp * (T.respawnRegen + p.mendPerKill));
    while (m0.autoEat && hp < p.maxHp * m0.eatAt && eat()) {
      /* eat up to the threshold */
    }
    if (!ready()) {
      report.deaths += 1;
      retreated = true;
      break;
    }
  }
  if (!retreated && report.kills >= stopAt && total > 0) report.leftMs = total;
  report.stones += grove ? groveStones : Math.round(stonesPerKill * report.kills);
  // A keepsake already in the log goes to the Treasure Pavilion for stones.
  const trophyId = `trophy:${monster.id}`;
  const trophyIsNew = trophies > 0 && !(getCollection(prev).got[trophyId] > 0);
  if (trophies > 0) {
    report.trophies = trophies;
    report.newTrophy = trophyIsNew;
    report.stones += Math.round(stonesPerKill * TROPHY_DUPLICATE_KILLS * (trophies - (trophyIsNew ? 1 : 0)));
  }
  const killXp = ms.xp * fp.xpPace * fp.xpFade * (1 + p.xpBonus + (p.zoneBonus[zi]?.xp ?? 0)) * focus.xp;
  report.xp = Math.round(killXp * report.kills);
  // What you see is all of it: the stance spreads a kill's XP over your style, Might, Iron Body and Vitality (×3 in all).
  const shownXp = combatXpSpread(prev);

  // Write back.
  let state: GameState = {
    ...prev,
    dailyQuests:
      report.kills > 0
        ? (prev.dailyQuests ?? []).map((q) =>
            q.action === "combat" && !q.claimed ? { ...q, progress: Math.min(q.target, q.progress + report.kills) } : q
          )
        : prev.dailyQuests,
    stones: prev.stones + report.stones,
    resources,
    inventoryGear: newGear.length > 0 ? [...newGear, ...prev.inventoryGear] : prev.inventoryGear,
    lifeSkills: { ...prev.lifeSkills, dishes },
    activeTask: retreated ? null : { ...task, progressMs: report.kills >= stopAt ? Math.min(total, 0) : Math.min(total, fp.fightMs) },
  };
  const recent = [...m0.recent];
  if (report.kills > 0)
    recent.unshift({
      at: now,
      monsterId: monster.id,
      text:
        report.kills === 1
          ? `Slew ${monster.name} (+${Math.round(killXp * shownXp)} XP${report.eaten ? `, ate ${report.eaten}` : ""})`
          : `Slew ${monster.name} ×${report.kills} (+${Math.round(report.xp * shownXp).toLocaleString()} XP)`,
    });
  // Why you fell back: a creature no food can carry you through, Auto-eat off, or the larder empty.
  const fellBack = outmatched ? "it outmatches you" : !m0.autoEat ? "nearly spent, with Auto-eat off" : "out of food and nearly spent";
  if (retreated) recent.unshift({ at: now, monsterId: monster.id, text: `Fell back from ${monster.name}: ${fellBack}.` });
  const discovered = new Set(prev.discoveredIds);
  if (report.kills > 0) discovered.add(grove ? `grove:${grove.id}` : `mon:${monster.id}`);
  groveGear.forEach((id) => discovered.add(`recipe:${id}`));
  Object.keys(report.drops).forEach((k) => discovered.add(`res:${k}`));
  state = {
    ...state,
    discoveredIds: discovered.size !== prev.discoveredIds.length ? Array.from(discovered) : prev.discoveredIds,
    // Grove beasts felled on the hunt count as groves cleared, as a won duel does.
    counters: grove && report.kills > 0 ? { ...state.counters, groves: (state.counters?.groves ?? 0) + report.kills } : state.counters,
    martial: {
      ...m0,
      // Falling back leaves you spent: health comes back while you rest (restedHp), not at once.
      hp: retreated ? Math.max(1, Math.round(hp)) : hp,
      hpAt: retreated ? now - Math.max(0, total) : now,
      kills: report.kills > 0 ? { ...m0.kills, [monster.id]: kills0 + report.kills } : m0.kills,
      lastSpoils:
        report.kills > 0
          ? { at: now, monsterId: monster.id, kills: report.kills, stones: report.stones, drops: report.drops, ...(trophies ? { trophy: trophyIsNew ? "new" as const : "again" as const } : {}) }
          : m0.lastSpoils,
      totals: {
        kills: m0.totals.kills + report.kills,
        deaths: m0.totals.deaths + report.deaths,
        foodEaten: m0.totals.foodEaten + report.eaten,
        gearFound: m0.totals.gearFound + newGear.length,
      },
      recent: recent.slice(0, T.recentKept),
    },
  };
  if (retreated)
    state = {
      ...state,
      log: logLine(
        state,
        `Fell back from ${mid(monster.name)} in ${mid(grove ? grove.name : zone.name)}: ${
          outmatched ? "it outmatches you. Grow stronger, or hunt something easier." : !m0.autoEat ? "nearly spent, with Auto-eat off. Turn it on, or hunt something easier." : "out of food. Cook more, or hunt something easier."
        }`
      ),
    };
  if (newGear.length > 0) state = { ...state, log: logLine(state, `Hunting spoils: ${report.gear.join(", ")}.`) };
  if (trophies > 0) {
    const name = TROPHIES[monster.id]?.name ?? `${monster.name}’s keepsake`;
    state = recordFinds(state, Array(trophies).fill(trophyId), now, { companionId: p.companionId ?? undefined, creature: monster.name }).state;
    state = {
      ...state,
      log: logLine(state, trophyIsNew ? `${monster.name} yielded the ${name}. A new page fills in the Collection Log.` : `${monster.name} yielded the ${name} again; the Treasure Pavilion bought it.`),
    };
  }
  if (isGuardian && report.kills > 0) state = guardianFalls(state, zi, kills0, report.kills, cubs, p.companionId ?? undefined, now);
  // The week's hunt on this ground counts the kills made the way it asks, and pays by itself (game/huntFocus.ts).
  if (!grove && report.kills > 0) state = countWeekly(state, zi, report.kills, rates.protoGearBonus.sets, now);
  // Now and then a sealed slip for a treasure trail (game/trails.ts).
  if (report.kills > 0) state = rollSlipForKills(state, grove ? groveGroundIndex(grove) : zi, report.kills, now);
  if (report.xp > 0) {
    // Your hunting companion (and your party) fight beside you and grow from it.
    const share = Math.round(report.xp * T.companionXpShare);
    const raised: string[] = [];
    state = {
      ...state,
      companions: state.companions.map((c) => {
        if ((!prev.partyIds.includes(c.id) && c.id !== p.companionId) || !c.recruited) return c;
        const combatXp = (c.combatXp ?? 0) + share;
        let level = c.level;
        while (level < 99 && combatXp >= XP_TABLE[level + 1]) level += 1;
        if (level > c.level) raised.push(`${c.name} Lv.${level}`);
        return { ...c, combatXp, level };
      }),
    };
    if (raised.length > 0) state = { ...state, log: logLine(state, `Hardened by the hunt: ${raised.join(", ")}.`) };
    state = grantCombatXp(state, report.xp, now);
  }
  return { state, report };
}

// ----------------------------------------------------------------------------- guardian duels

/** The zone guardian as a duel target (reuses the battle arena). */
export function bossDuelDef(zi: number): SecretGroveDef | null {
  const zone = ZONES[zi];
  if (!zone) return null;
  // The guardian stands at the top of its ground (a level above the elite), built as a duel foe of that level.
  const level = monsterLevel(zi, 10);
  const foe = duelFoe(level);
  return {
    id: `zoneboss_${zone.id}`,
    name: zone.name,
    tierLabel: `Guardian · Lv ${level}`,
    enemyName: zone.boss.name,
    recommendedPower: level,
    recommendedLevel: level,
    enemyMaxHp: foe.hp,
    enemyAtk: foe.atk,
    minGateLevel: 0,
    rewardStones: Math.round(T.refPower[zi] * 0.6),
    drops: zone.boss.drops.filter((d) => d.key !== "stones" && RESOURCES[d.key as ResourceKey]) as SecretGroveDef["drops"],
    gearDropChance: 1,
    gearDropTier: zi,
    desc: zone.boss.lore[0],
  };
}

/** Duel targets: zone guardians by id (`zoneboss_<zoneId>`). */
export function findZoneBossDuel(id: string): SecretGroveDef | null {
  if (!id.startsWith("zoneboss_")) return null;
  return bossDuelDef(zoneIndexOf(id.slice("zoneboss_".length)));
}

/** A venture's trouble settled with steel (court patronage, game/ventureDuel.ts): `venture_<companion id>`. */
export const VENTURE_DUEL_PREFIX = "venture_";
export const isVentureDuel = (id: string | undefined): boolean => Boolean(id?.startsWith(VENTURE_DUEL_PREFIX));

/** The trouble-maker's champion, a duel foe of `level` (set when the duel starts: about your own Combat Level). */
export function ventureDuelDef(companionId: string, level: number): SecretGroveDef | null {
  const v = ventureFor(companionId);
  const tr = ventureStory(companionId)?.trouble;
  if (!v || !tr) return null;
  const lv = Math.max(1, Math.round(level));
  const foe = duelFoe(lv);
  return {
    id: `${VENTURE_DUEL_PREFIX}${companionId}`,
    name: v.name,
    tierLabel: `Trouble · Lv ${lv}`,
    enemyName: `Champion of ${tr.rival}`,
    recommendedPower: lv,
    recommendedLevel: lv,
    enemyMaxHp: foe.hp,
    enemyAtk: foe.atk,
    minGateLevel: 0,
    rewardStones: 0,
    drops: [],
    gearDropChance: 1,
    gearDropTier: Math.max(0, Math.min(ZONES.length - 1, tierForLevel(lv) - 1)),
    desc: tr.title,
  };
}

/** Any duel target: a Secret Grove beast, a zone guardian or a venture's trouble-maker (`level`: the foe's, kept on
 *  the fight as CombatState.foeLevel). */
export function findDuelTarget(id: string, level?: number): SecretGroveDef | null {
  if (isVentureDuel(id)) return ventureDuelDef(id.slice(VENTURE_DUEL_PREFIX.length), level ?? 1);
  return SECRET_GROVES.find((g) => g.id === id) ?? findZoneBossDuel(id);
}

/** After winning a guardian duel: record it (opens the next zone) and count the kill. */
export function recordBossVictory(state: GameState, duelId: string): GameState {
  const zoneId = duelId.slice("zoneboss_".length);
  const zone = ZONES[zoneIndexOf(zoneId)];
  if (!zone) return state;
  const m = getMartial(state);
  const first = !m.bossesDefeated.includes(zoneId);
  return {
    ...state,
    discoveredIds: state.discoveredIds.includes(`mon:${zone.boss.id}`) ? state.discoveredIds : [...state.discoveredIds, `mon:${zone.boss.id}`],
    martial: {
      ...m,
      bossesDefeated: first ? [...m.bossesDefeated, zoneId] : m.bossesDefeated,
      kills: { ...m.kills, [zone.boss.id]: (m.kills[zone.boss.id] ?? 0) + 1 },
      totals: { ...m.totals, kills: m.totals.kills + 1 },
    },
    log: first
      ? logLine(state, zoneIndexOf(zoneId) >= ZONES.length - 1 ? `${zone.boss.name} has fallen. There is no land beyond ${mid(zone.name)}: only what you write next.` : `${zone.boss.name} has fallen. The way beyond ${mid(zone.name)} lies open.`)
      : state.log,
  };
}

/** A guardian felled in the hunt: the first fall opens the way on, every 25th/100th/500th earns its mark (and the
 *  companion beside you remembers), and now and then it leaves a cub. Your companions hear of it. */
function guardianFalls(state: GameState, zi: number, before: number, kills: number, cubs: number, companionId: string | undefined, now: number): GameState {
  const zone = ZONES[zi];
  const m = getMartial(state);
  let next = state;
  let news = false;
  if (!m.bossesDefeated.includes(zone.id)) {
    news = true;
    next = {
      ...next,
      martial: { ...m, bossesDefeated: [...m.bossesDefeated, zone.id] },
      log: logLine(next, zi >= ZONES.length - 1 ? `${zone.boss.name} has fallen. There is no land beyond ${mid(zone.name)}: only what you write next.` : `${zone.boss.name} has fallen. The way beyond ${mid(zone.name)} lies open.`),
    };
  }
  // Each mark crossed in this stretch of the hunt (the count already includes these kills).
  GUARDIAN_MARKS.forEach((mark, index) => {
    if (before >= mark.at || before + kills < mark.at) return;
    news = true;
    const raw = companionId ? (GUARDIAN_MARK_LINES[companionId] ?? GUARDIAN_MARK_FALLBACK)[index] : undefined;
    next = {
      ...next,
      companions: companionId ? next.companions.map((c) => (c.id === companionId ? { ...c, affection: Math.min(100, c.affection + mark.bond) } : c)) : next.companions,
      log: logLine(next, `${zone.boss.name} has fallen ${mark.at} times: Guardian’s Mark ${mark.roman} on ${mid(zone.name)}.${raw ? ` “${placeName(placeName(raw, "guardian", zone.boss.name), "region", zone.name)}”` : ""}`),
    };
  });
  if (cubs > 0) {
    const cubId = `cub:${zone.id}`;
    const fresh = !(getCollection(next).got[cubId] > 0);
    next = recordFinds(next, Array(cubs).fill(cubId), now, { companionId, creature: zone.boss.name }).state;
    if (fresh) next = { ...next, log: logLine(next, `A cub trails out of the dust where ${zone.boss.name} fell, and will not leave your side.`) };
  }
  // The household hears of the first fall and of each mark, not of every kill in a night's hunt.
  return news ? queueReactions(next, "guardianWon", now) : next;
}

/** Fills {key} with a name, lowering its leading “The” mid-sentence (“we met the Unburied Marshal”). */
function placeName(text: string, key: string, name: string): string {
  return text.replace(new RegExp(`\\{${key}\\}`, "g"), (_m, at: number) => {
    const before = text.slice(0, at).trimEnd();
    const starts = before === "" || /[.!?“…]$/.test(before);
    return starts ? name : name.replace(/^The /, "the ");
  });
}

/** The mark the next win over this guardian earns (its 25th, 100th or 500th fall), with the companion's memory of it. */
export function guardianMarkOnWin(state: GameState, zoneId: string): { index: number; mark: (typeof GUARDIAN_MARKS)[number]; companionId?: string; line?: string } | null {
  const zone = ZONES[zoneIndexOf(zoneId)];
  if (!zone) return null;
  const falls = (getMartial(state).kills[zone.boss.id] ?? 0) + 1;
  const index = GUARDIAN_MARKS.findIndex((m) => m.at === falls);
  if (index < 0) return null;
  const comp = huntCompanion(state);
  const raw = comp ? (GUARDIAN_MARK_LINES[comp.id] ?? GUARDIAN_MARK_FALLBACK)[index] : undefined;
  return {
    index,
    mark: GUARDIAN_MARKS[index],
    companionId: comp?.id,
    line: raw ? placeName(placeName(raw, "guardian", zone.boss.name), "region", zone.name) : undefined,
  };
}

export function isGuardianUnlocked(state: GameState, zi: number): boolean {
  const zone = ZONES[zi];
  return Boolean(zone && zoneUnlocked(state, zi) && monsterUnlocked(state, zone, zone.boss));
}

/** For the UI: a dish is ready to eat in combat. */
export function hasFood(state: GameState): boolean {
  return foodQueue(state).length > 0;
}

export { getDish };




/**
 * Your health in an arena duel (grove beasts, guardians, campaign bosses): your Constitution (the hunt's health,
 * from Iron Body and your gear), a little more for standing your ground with allies. It used to be your whole
 * Power × 2.1, party included, so a day-two sect stood thousands of health against beasts that hit for sixty.
 */
export function duelMaxHp(state: GameState, rates = calculateEconomyRates(state)): number {
  return Math.round(huntProfile(state, rates).maxHp * T.duelHpOfHunt);
}

/** A won duel teaches you too: your style and Iron Body gain what about `duelXpSeconds` of hunting at the foe's
 *  level would give, × `mult` (a campaign boss teaches more). */
export function awardDuelXp(state: GameState, level: number, mult = 1, now = Date.now()): GameState {
  const zi = Math.min(T.xpPerSec.length - 1, Math.max(0, Math.floor((Math.max(1, level) - 1) / COMBAT.tierLevels)));
  // Outgrown foes teach less (RuneScape-like: no farming the first grove for ever).
  const above = Math.max(0, combatLevel(state) - level);
  const fade = Math.max(T.duelXpFloor, 1 - above * T.duelXpPerLevelAbove);
  return grantCombatXp(state, Math.round(T.xpPerSec[zi] * T.duelXpSeconds * mult * fade), now);
}
