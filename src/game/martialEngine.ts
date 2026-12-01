// Phase 9 · The Martial Path engine: hunting in the activity slot (fights resolved in time,
// food, retreat, drops, combat XP, bestiary), zone progression and guardian duels.
// Fights are resolved from expected values, so offline catch-up is cheap and exact.

import type { GameState, ResourceKey, SecretGroveDef } from "../types/game";
import type { CombatStyle, MartialState, MonsterDef, MonsterStats, ZoneDef } from "../types/martial";
import { MARTIAL_TUNING as T, duelFoe, monsterLevel, refPowerAt, zoneForPower } from "../data/martial/tuning";
import { ZONES } from "../data/martial/zones";
import { calculateEconomyRates } from "../data/gameData";
import { DISHES, getDish } from "../data/skills/recipes";
import { XP_TABLE, levelForXp } from "../data/skills/xp";
import { RESOURCES, SECRET_GROVES, createGearInstance, rollGearRarity } from "../data/craftingData";
import { SET_BONUS, gearDropRecipe } from "../data/martial/gearLines";
import { addSkillXp } from "./skillsEngine";
import { collectLifeBonuses } from "../data/skills/bonuses";
import { SKILL_TUNING } from "../data/skills/tuning";

const OFFLINE_HOURS = SKILL_TUNING.offlineCapHours;
import { huntPerks } from "../data/martial/huntCompanions";
import type { Companion } from "../types/game";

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

// ----------------------------------------------------------------------------- creatures

export function zoneIndexOf(zoneId: string): number {
  return ZONES.findIndex((z) => z.id === zoneId);
}

export function zoneCreatures(zone: ZoneDef): MonsterDef[] {
  return [...zone.monsters, zone.elite, zone.boss];
}

const MONSTER_INDEX = new Map<string, { zone: ZoneDef; zi: number; monster: MonsterDef }>();
ZONES.forEach((zone, zi) => zoneCreatures(zone).forEach((monster) => MONSTER_INDEX.set(monster.id, { zone, zi, monster })));

export function findMonster(id: string) {
  return MONSTER_INDEX.get(id) ?? null;
}

const dmg = (a: number, d: number) => (a <= 0 ? 0 : (a * a) / (a + Math.max(0, d)));

const STATS_CACHE = new Map<string, MonsterStats>();
/** Stats of a creature of this rank in this zone (see MARTIAL_TUNING). */
export function monsterStats(zi: number, rank: number): MonsterStats {
  const key = `${zi}:${rank}`;
  const hit = STATS_CACHE.get(key);
  if (hit) return hit;
  const R = T.refPower[Math.min(zi, T.refPower.length - 1)];
  let out: MonsterStats;
  if (rank >= 10) {
    const rec = R * T.bossPower;
    void T.rankPower;
    out = {
      level: monsterLevel(zi, rank),
      hp: Math.round(rec * T.bossHpPerPower),
      atk: Math.round(rec * T.bossAtkPerPower),
      def: Math.round(rec * 0.05),
      attackMs: T.monsterAttackMs,
      xp: Math.round(T.xpPerSec[zi] * 120),
    };
  } else {
    // Built against the typical hunter arriving here (falls back to Power-only stats).
    const full = T.refHunter[zi] ?? { atk: R * T.attackPerPower, def: R * T.defensePerPower, hp: R * 2.1 };
    // The first zone is open from minute one: its first ranks ramp up from a brand-new character.
    const t = zi === 0 && rank <= 3 ? (rank - 1) / 3 : 1;
    const mix = (a: number, b: number) => a * Math.pow(b / a, t);
    const ref = t < 1 ? { atk: mix(T.newcomer.atk, full.atk), def: mix(T.newcomer.def, full.def), hp: mix(T.newcomer.hp, full.hp) } : full;
    const def = ref.atk * 0.35 * (0.8 + 0.05 * rank);
    // The typical hunter's crits and lifesteal count too (tuning pass, Nov 2026): without them, late
    // grounds, where gear brings more of both, drifted far below the designed hits and damage per fight.
    // Only what gear adds above the early grounds counts: the designed hits and damage were tuned there.
    const crit = t < 1 ? 0 : Math.max(0, (full.crit ?? 0) - T.baseCrit);
    const critMult = full.critMult ?? T.critMult;
    const leech = t < 1 ? 0 : Math.max(0, (full.leech ?? 0) - T.baseLeech);
    const hitRef = dmg(ref.atk, def) * (1 + crit * (critMult - 1));
    const hp = hitRef * T.rankHits[rank];
    const fightMsRef = T.rankHits[rank] * T.styles.blade.attackMs;
    const swings = Math.max(1, fightMsRef / T.monsterAttackMs);
    const d = (T.rankDamage[rank] * ref.hp + leech * hp) / swings;
    const atk = (d + Math.sqrt(d * d + 4 * d * ref.def)) / 2;
    out = {
      level: monsterLevel(zi, rank),
      hp: Math.round(hp),
      atk: Math.round(atk),
      def: Math.round(def),
      attackMs: T.monsterAttackMs,
      xp: Math.round((T.xpPerSec[zi] * fightMsRef * (1 + 0.04 * (rank - 1))) / 1000),
    };
  }
  STATS_CACHE.set(key, out);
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
  if (state.realmIndex < zone.realmIndex) return false;
  return zi === 0 || getMartial(state).bossesDefeated.includes(ZONES[zi - 1].id);
}

export function zoneLockReason(state: GameState, zi: number): string | null {
  const zone = ZONES[zi];
  if (!zone) return "Unknown";
  if (zi > 0 && !getMartial(state).bossesDefeated.includes(ZONES[zi - 1].id))
    return `Defeat the guardian of ${ZONES[zi - 1].name}`;
  if (state.realmIndex < zone.realmIndex) return `Reach the realm needed here`;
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

export function masteryDamage(kills: number): number {
  const tier = bestiaryTier(kills);
  return tier >= 3 ? T.masteryDamage[2] : tier >= 2 ? T.masteryDamage[1] : 0;
}

// ----------------------------------------------------------------------------- your stats

export interface HuntProfile {
  style: CombatStyle;
  styleLevel: number;
  ironLevel: number;
  /** Attack per swing before crits and matchups. */
  atk: number;
  def: number;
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
  zoneBonus: Record<number, { dmg: number; spoils: number }>;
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
  const styles = (["blade", "flyingsword", "spellcraft"] as const).map((s) => skillLv(state, s)).sort((a, b) => b - a);
  return Math.max(1, Math.floor((styles[0] * 2 + skillLv(state, "ironbody") + styles[1]) / 4));
}

/** Your hunting stats. `companionOverride`: undefined = the chosen companion, null = alone, an id = that one. */
/** The zone a style level is typical for (a hunter arrives at zone z at style level 1 + 7z). */
const styleZone = (lvl: number) => Math.max(0, (lvl - 1) / 7);
/** …and an Iron Body level (it trails the style by about four levels: 1, 4, 11, 18…). */
const ironZone = (lvl: number) => (lvl <= 4 ? Math.max(0, (lvl - 1) / 3) : (lvl + 3) / 7);
/** The Power your fighting skill stands for, nudged by your real Power (Constitution, see huntProfile). */
function martialBase(lvl: number, zoneOf: (l: number) => number, power: number): number {
  const ref = refPowerAt(zoneOf(lvl));
  const nudge = Math.min(T.conNudgeMax, Math.max(T.conNudgeMin, Math.pow(Math.max(1, power) / ref, T.conNudgeExp)));
  return ref * nudge;
}

export function huntProfile(state: GameState, rates = calculateEconomyRates(state), companionOverride?: string | null): HuntProfile {
  const m = getMartial(state);
  const style = m.style;
  const trait = T.styles[style];
  const styleLevel = skillLv(state, style);
  const ironLevel = skillLv(state, "ironbody");
  const gear = rates.protoGearBonus;
  const gearAtk =
    gear.attackByStyle[style] +
    (Object.entries(gear.attackByStyle) as [CombatStyle, number][])
      .filter(([s]) => s !== style)
      .reduce((sum, [, v]) => sum + v * T.offStyleWeapon, 0);
  // Set bonuses: 2 / 4 / 6 pieces of one hunting-ground line.
  let attackPct = 0;
  let defensePct = 0;
  let hpPct = 0;
  const zoneBonus: Record<number, { dmg: number; spoils: number }> = {};
  for (const [line, n] of Object.entries(gear.sets)) {
    if (n >= 2) attackPct += SET_BONUS[0].attackPct;
    if (n >= 4) {
      defensePct += SET_BONUS[1].defensePct;
      hpPct += SET_BONUS[1].hpPct;
    }
    if (n >= 6) zoneBonus[Number(line)] = { dmg: SET_BONUS[2].zoneDamage, spoils: SET_BONUS[2].zoneSpoils };
  }
  // Your own Power (the party stays home; the hunting companion's perks add below).
  const power = rates.soloPower ?? rates.playerPower;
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
  // Constitution (playtest, Nov 2026: “so much health compared to the boss beast… food and items irrelevant; maybe a
  // constitution stat only related to fight skills”): your fighting strength grows with the skills you level by
  // fighting. Attack is built on the Power typical of your style level, defence and health on your Iron Body's;
  // your real Power only nudges them (between ×0.8 and ×1.6), so a high realm or a big sect no longer makes a
  // Combat Lv.1 hunter a wall. For the typical hunter (Power matching their levels) nothing changes.
  const atkBase = martialBase(styleLevel, styleZone, power);
  const conBase = martialBase(ironLevel, ironZone, power);
  const atk =
    (atkBase * T.attackPerPower + gearAtk) *
    (1 + (styleLevel - 1) * T.attackPerStyleLevel) *
    trait.dmg *
    (1 + attackPct + life.huntAttack) *
    (1 + cp.strike + cp.style);
  const def = (conBase * T.defensePerPower + gear.defense) * (1 + (ironLevel - 1) * T.defensePerIronLevel) * (1 + defensePct + life.huntDefense);
  // Health: the same 2.1 per point of Power as before, on your Constitution (Body Tempering's battle health counts).
  const ownHp = conBase * 2.1 * (rates.lifeBonuses?.hpMult ?? 1);
  const maxHp = Math.round((ownHp + gear.hp) * (1 + (ironLevel - 1) * T.hpPerIronLevel) * (1 + hpPct + life.huntHp));
  return {
    style,
    styleLevel,
    ironLevel,
    atk,
    def,
    maxHp,
    attackMs: trait.attackMs / (1 + cp.haste),
    crit: Math.min(0.75, trait.crit + (gear.critChanceBonus ?? 0) + cp.crit),
    critMult: T.critMult,
    lifesteal: Math.min(0.5, (gear.lifestealPct ?? 0) / 100 + cp.leech),
    spoilsPct: (gear.spoilsPct ?? 0) + life.huntSpoils * 100 + cp.spoils * 100,
    power,
    zoneBonus,
    companionId: comp?.id ?? null,
    guard: Math.min(0.6, cp.guard),
    foeSlow: cp.weaken,
    mendPerKill: cp.mend,
    xpBonus: cp.insight,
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
}

export function fightPreview(p: HuntProfile, monster: MonsterDef, ms: MonsterStats, kills = 0): FightPreview {
  const matchup = monster.weak === p.style ? "weak" : monster.resist === p.style ? "resist" : "even";
  const zi = findMonster(monster.id)?.zi ?? -1;
  const mult =
    (matchup === "weak" ? T.weakMult : matchup === "resist" ? T.resistMult : 1) *
    (1 + masteryDamage(kills) + (p.zoneBonus[zi]?.dmg ?? 0)) *
    (p.bane && p.bane.kind === monster.kind ? 1 + p.bane.pct : 1);
  const hit = Math.max(1, dmg(p.atk, ms.def) * mult * (1 + p.crit * (p.critMult - 1)));
  const hits = Math.max(1, Math.ceil(ms.hp / hit));
  const fightMs = hits * p.attackMs;
  const swings = Math.floor(fightMs / (ms.attackMs * (1 + (p.foeSlow ?? 0))));
  const taken = swings * dmg(ms.atk, p.def) * (1 - (p.guard ?? 0));
  const dmgPerFight = Math.max(0, taken - p.lifesteal * ms.hp);
  const cycle = fightMs + T.respawnMs;
  const share = dmgPerFight / Math.max(1, p.maxHp);
  const risk = share >= 1 ? "deadly" : share > 0.45 ? "hard" : share > 0.2 ? "fair" : share > 0.06 ? "easy" : "trivial";
  return {
    hit,
    hits,
    fightMs,
    dmgPerFight,
    killsPerHour: 3_600_000 / cycle,
    xpPerHour: (3_600_000 / cycle) * ms.xp * (1 + (p.xpBonus ?? 0)),
    risk,
    matchup,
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
    (m.autoEat ? foodQueue(state).reduce((sum, d) => sum + (owned[d.id] ?? 0) * d.heal * p.maxHp, 0) : 0) / (1 - (p.foodSave ?? 0));
  const hours = (p.maxHp + foodHp) / (netPerFight * fp.killsPerHour);
  // Safe = lasts the whole offline window (SKILL_TUNING.offlineCapHours).
  return { hours, verdict: hours >= OFFLINE_HOURS ? "safe" : hours >= 1 ? "risky" : "short" };
}

// ----------------------------------------------------------------------------- food

function foodQueue(state: GameState): { id: string; heal: number }[] {
  const owned = state.lifeSkills?.dishes ?? {};
  const prov = state.lifeSkills?.provisionDishId;
  const list = DISHES.filter((d) => (owned[d.id] ?? 0) > 0 && d.heal > 0).sort((a, b) => b.heal - a.heal);
  const first = prov ? list.find((d) => d.id === prov) : undefined;
  return [...(first ? [first] : []), ...list.filter((d) => d.id !== prov)].map((d) => ({ id: d.id, heal: d.heal }));
}

// ----------------------------------------------------------------------------- actions

export function startHunt(state: GameState, zoneId: string, monsterId: string): GameState | null {
  const zi = zoneIndexOf(zoneId);
  const zone = ZONES[zi];
  const found = findMonster(monsterId);
  if (!zone || !found || found.zone.id !== zoneId || found.monster.rank >= 10) return null;
  if (!zoneUnlocked(state, zi) || !monsterUnlocked(state, zone, found.monster)) return null;
  const prof = huntProfile(state);
  const m = getMartial(state);
  const fresh = state.activeTask?.kind !== "hunt";
  return {
    ...state,
    activeTask: { kind: "hunt", zoneId, monsterId, progressMs: 0 },
    martial: { ...m, hp: fresh || m.hp <= 0 ? prof.maxHp : Math.min(m.hp, prof.maxHp) },
    log: logLine(state, `Began hunting ${found.monster.name} in ${zone.name}.`),
  };
}

export function stopHunt(state: GameState): GameState {
  if (state.activeTask?.kind !== "hunt") return state;
  return { ...state, activeTask: null };
}

export function setCombatStyle(state: GameState, style: CombatStyle): GameState {
  return withMartial(state, { style });
}

export function setEatAt(state: GameState, eatAt: number, autoEat?: boolean): GameState {
  const m = getMartial(state);
  return withMartial(state, { eatAt: Math.max(0.2, Math.min(0.9, eatAt)), autoEat: autoEat ?? m.autoEat });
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
}

/** Advance the hunt in the activity slot by `elapsedMs` (live ticks and offline catch-up). */
export function stepHunt(prev: GameState, elapsedMs: number, now = Date.now()): { state: GameState; report: HuntStepReport } {
  const report: HuntStepReport = { kills: 0, deaths: 0, eaten: 0, stones: 0, xp: 0, drops: {}, gear: [] };
  const task = prev.activeTask;
  if (task?.kind !== "hunt" || elapsedMs <= 0) return { state: prev, report };
  const found = findMonster(task.monsterId);
  if (!found || found.monster.rank >= 10) return { state: { ...prev, activeTask: null }, report };
  const { zone, zi, monster } = found;

  const rates = calculateEconomyRates(prev);
  const p = huntProfile(prev, rates);
  const ms = monsterStats(zi, monster.rank);
  const m0 = getMartial(prev);
  const kills0 = m0.kills[monster.id] ?? 0;
  const fp = fightPreview(p, monster, ms, kills0);
  const cycleMs = fp.fightMs + T.respawnMs;

  let hp = m0.hp > 0 ? Math.min(m0.hp, p.maxHp) : p.maxHp;
  let total = task.progressMs + elapsedMs;
  const dishes = { ...(prev.lifeSkills?.dishes ?? {}) };
  const queue = foodQueue(prev);
  const eat = (): boolean => {
    const next = queue.find((d) => (dishes[d.id] ?? 0) > 0);
    if (!next) return false;
    // A companion who keeps the larder sometimes makes a dish last.
    if (Math.random() >= p.foodSave) dishes[next.id] -= 1;
    hp = Math.min(p.maxHp, hp + next.heal * p.maxHp);
    report.eaten += 1;
    return true;
  };

  const resources = { ...prev.resources };
  const spoils = 1 + p.spoilsPct / 100 + (p.zoneBonus[zi]?.spoils ?? 0);
  const stonesPerKill = T.refPower[zi] * T.stonesPerKill * (1 + monster.rank * 0.1) * spoils;
  const gearChance = monster.rank === 9 ? T.eliteGearChance : T.gearChance;
  const newGear = [] as GameState["inventoryGear"];
  let retreated = false;

  // A cycle is the fight, then the walk to the next creature. The kill (and its spoils) counts the moment
  // the fight ends; the walk follows as negative progress ([-respawnMs, 0) while walking).
  while (total >= fp.fightMs && report.kills + report.deaths < T.maxFightsPerStep) {
    // Not enough health for this fight: eat (if allowed), otherwise fall back before it kills you.
    while (hp <= fp.dmgPerFight && m0.autoEat && eat()) {
      /* keep eating */
    }
    if (hp <= fp.dmgPerFight) {
      report.deaths += 1;
      retreated = true;
      break;
    }
    hp -= fp.dmgPerFight;
    total -= cycleMs;
    report.kills += 1;
    // Loot.
    for (const d of monster.drops) {
      if (Math.random() >= d.chance) continue;
      const qty = d.min + Math.floor(Math.random() * (d.max - d.min + 1));
      if (d.key === "stones") report.stones += qty;
      else {
        const k = d.key as ResourceKey;
        resources[k] = (resources[k] ?? 0) + qty;
        report.drops[k] = (report.drops[k] ?? 0) + qty;
      }
    }
    if (newGear.length < 8 && Math.random() < gearChance) {
      const rec = gearDropRecipe(zi);
      if (rec) {
        const rarity = rollGearRarity(prev.buildings.artifact_forge ?? 0, skillLv(prev, "forging"), false, monster.rank === 9 ? 0.15 : 0);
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
  }
  report.stones += Math.round(stonesPerKill * report.kills);
  report.xp = Math.round(ms.xp * report.kills * (1 + p.xpBonus));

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
    activeTask: retreated ? null : { ...task, progressMs: Math.min(total, fp.fightMs) },
  };
  const recent = [...m0.recent];
  if (report.kills > 0)
    recent.unshift({
      at: now,
      monsterId: monster.id,
      text:
        report.kills === 1
          ? `Slew ${monster.name} (+${ms.xp} XP${report.eaten ? `, ate ${report.eaten}` : ""})`
          : `Slew ${monster.name} ×${report.kills} (+${report.xp.toLocaleString()} XP)`,
    });
  if (retreated) recent.unshift({ at: now, monsterId: monster.id, text: `Fell back from ${monster.name}: out of food and nearly spent.` });
  const discovered = new Set(prev.discoveredIds);
  if (report.kills > 0) discovered.add(`mon:${monster.id}`);
  Object.keys(report.drops).forEach((k) => discovered.add(`res:${k}`));
  state = {
    ...state,
    discoveredIds: discovered.size !== prev.discoveredIds.length ? Array.from(discovered) : prev.discoveredIds,
    martial: {
      ...m0,
      hp: retreated ? p.maxHp : hp,
      kills: report.kills > 0 ? { ...m0.kills, [monster.id]: kills0 + report.kills } : m0.kills,
      lastSpoils:
        report.kills > 0
          ? { at: now, monsterId: monster.id, kills: report.kills, stones: report.stones, drops: report.drops }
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
    state = { ...state, log: logLine(state, `Fell back from ${monster.name} in ${zone.name}: out of food. Cook more, or hunt something easier.`) };
  if (newGear.length > 0) state = { ...state, log: logLine(state, `Hunting spoils: ${report.gear.join(", ")}.`) };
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
    state = addSkillXp(state, p.style, report.xp, now);
    state = addSkillXp(state, "ironbody", Math.round(report.xp * T.ironXpShare), now);
  }
  return { state, report };
}

// ----------------------------------------------------------------------------- guardian duels

/** The zone guardian as a duel target (reuses the battle arena). */
export function bossDuelDef(zi: number): SecretGroveDef | null {
  const zone = ZONES[zi];
  if (!zone) return null;
  const s = monsterStats(zi, 10);
  // A duel against your Combat Power (duelFoe), harder than meeting the guardian on the hunt.
  const rec = Math.round(T.refPower[zi] * T.bossPower);
  const foe = duelFoe(rec);
  return {
    id: `zoneboss_${zone.id}`,
    name: zone.name,
    tierLabel: `Guardian · Lv ${s.level}`,
    enemyName: zone.boss.name,
    recommendedPower: rec,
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

/** Any duel target: a Secret Grove beast or a zone guardian. */
export function findDuelTarget(id: string): SecretGroveDef | null {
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
      ? logLine(state, zoneIndexOf(zoneId) >= ZONES.length - 1 ? `${zone.boss.name} has fallen. There is no land beyond ${zone.name}: only what you write next.` : `${zone.boss.name} has fallen. The way beyond ${zone.name} lies open.`)
      : state.log,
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

/** The fractional zone where a refHunter stat reaches `v`, as a Power on the refPower scale. */
function powerForHunterStat(v: number, key: "atk" | "hp"): number {
  const r = T.refHunter;
  if (v <= r[0][key]) return T.refPower[0] * (v / r[0][key]);
  for (let i = 0; i < r.length - 1; i++) {
    if (v <= r[i + 1][key]) return refPowerAt(i + (v - r[i][key]) / (r[i + 1][key] - r[i][key]));
  }
  const last = r.length - 1;
  return T.refPower[Math.min(last, T.refPower.length - 1)] * (v / r[last][key]);
}

/**
 * Combat Power (playtest, Nov 2026: “for combat we should purely look at combat level and separate it from Qi”):
 * your fighting strength on the Power scale, read from your hunting attack and health (your style and Iron Body
 * levels, fighting gear, sets, dishes; your realm and sect only nudge them). Duels hit with it, and recommended
 * Power for duels and campaigns is measured against it. A typical hunter of a zone has that zone's refPower.
 */
export function combatPower(state: GameState, rates = calculateEconomyRates(state)): number {
  const p = huntProfile(state, rates);
  return Math.round(Math.sqrt(powerForHunterStat(p.atk, "atk") * powerForHunterStat(p.maxHp, "hp")));
}


/**
 * Your health in an arena duel (grove beasts, guardians, campaign bosses): your Constitution (the hunt's health,
 * from Iron Body and your gear), a little more for standing your ground with allies. It used to be your whole
 * Power × 2.1, party included, so a day-two sect stood thousands of health against beasts that hit for sixty.
 */
export function duelMaxHp(state: GameState, rates = calculateEconomyRates(state)): number {
  return Math.round(huntProfile(state, rates).maxHp * T.duelHpOfHunt);
}

/** A won duel teaches you too (playtest: Keep hunting a grove left your fighting levels where they were): your
 *  style and Iron Body gain what about `duelXpSeconds` of hunting at the foe's level would give, × `mult`
 *  (a campaign boss teaches more). */
export function awardDuelXp(state: GameState, rec: number, mult = 1, now = Date.now()): GameState {
  const zi = Math.min(T.xpPerSec.length - 1, Math.max(0, Math.round(zoneForPower(rec))));
  const xp = Math.round(T.xpPerSec[zi] * T.duelXpSeconds * mult);
  const style = getMartial(state).style;
  let next = addSkillXp(state, style, xp, now);
  next = addSkillXp(next, "ironbody", Math.round(xp * T.ironXpShare), now);
  return next;
}
