// Adds up every Phase 7 bonus: timed buffs (dishes / pills / talismans), Dao Rites blessings,
// the meditation spot, spirit pets, Dao Seals (level 99) and the Inner Arts level bonuses.
// Pure data: no imports from gameData, so economy code can call it freely.

import { workXpBonus } from "../../game/workTogether";
import { gazetteerGatherSpeed } from "../../game/gazetteerPerks";
import { outfitXpBonus } from "./outfits";
import type { GameState, GatheringSkillId, IdleSkillId } from "../../types/game";
import { ledgerEffects } from "../../game/consequences";
import { patronageEffects } from "../../game/patronage";
import { throneEffects } from "../../game/throneBonus";
import { bondLadderEffects } from "../../game/bondLadder";
import type { BuffEffects } from "../../types/skills";
import { BLESSINGS, getMeditationSpot } from "./inner";
import { collectionRankEffects, cubEffects } from "../../game/collectionLog";
import { unwrittenEffects } from "../../game/unwritten";
import { concordEffects } from "../../game/concord";
import { totalLevelMilestonesReached } from "./totalLevel";
import { SKILL_ORDER } from "./skillDefs";
import { DAO_SEALS, SEAL_SET_REWARDS, SEAL_SKILL_BONUS, SPIRIT_PETS } from "./milestones";
import { SKILL_DEFS } from "./skillDefs";
import { getTool, toolSpeedOf } from "./tools";
import { SKILL_TUNING as T } from "./tuning";
import { levelForXp, masteryLevel } from "./xp";
import { masteryTotals } from "./mastery";
import { channelBonuses } from "../cultivation/meridians";
import { rootSkillSpeed } from "../cultivation/roots";
import { lawEffects } from "../cultivation/laws";
import { CULTIVATION_TUNING } from "../cultivation/tuning";
import { computeSkillBonuses } from "../skillsAndQuests";
import { specialtyPermanentEffects } from "../regionSpecialties";

export type LifeBonuses = Required<Omit<BuffEffects, never>> & {
  /** Combat max-health multiplier. */
  hpMult: number;
  /** Multiplier for technique mastery gain from the meditation spot. */
  masteryMult: number;
};

const ZERO: LifeBonuses = {
  qiMult: 0,
  tapQiMult: 0,
  powerMult: 0,
  gatherSpeed: 0,
  craftSpeed: 0,
  skillXp: 0,
  meditationXp: 0,
  breakBonus: 0,
  doubleDrop: 0,
  injuryReduce: 0,
  detox: 0,
  heartWard: 0,
  huntAttack: 0,
  huntDefense: 0,
  huntHp: 0,
  huntSpoils: 0,
  hpMult: 1,
  masteryMult: 1,
};

function add(into: LifeBonuses, e: BuffEffects | undefined) {
  if (!e) return;
  for (const [k, v] of Object.entries(e) as [keyof BuffEffects, number][]) {
    if (typeof v === "number") into[k] += v;
  }
}

export function skillLevelOf(state: Pick<GameState, "skillXp">, skill: IdleSkillId): number {
  return levelForXp(state.skillXp?.[skill] ?? 0);
}

/**
 * Where a share of the life bonuses comes from (for the "what speeds you up" lists). `collectLifeBonuses`
 * reports each source it adds through this when asked, so the lists never drift from the real numbers.
 */
export type BonusTrace = (source: string, e: BuffEffects | undefined) => void;

/** Time away is replayed in pieces (skillsEngine.stepLifeSkills): inside one, the hour is that piece's, so a buff
 *  counts for the pieces it ran in and for no other. Null: the real clock. */
let lifeClock: number | null = null;
export function setLifeClock(t: number | null): void {
  lifeClock = t;
}

/** Every global bonus from life skills, as of `now`. */
export function collectLifeBonuses(state: GameState, now = lifeClock ?? Date.now(), trace?: BonusTrace): LifeBonuses {
  const out: LifeBonuses = { ...ZERO };
  const ls = state.lifeSkills;
  if (!ls) return out;
  const put = (source: string, e: BuffEffects | undefined) => {
    add(out, e);
    trace?.(source, e);
  };

  ls.buffs.forEach((b) => {
    if (b.endsAt > now) put("Meals, pills and talismans", b.effects);
  });
  // The Fate Ledger: permanent effects of your story choices.
  ledgerEffects(state.storyFlags ?? []).forEach((e) => put("Your story choices", e));
  patronageEffects(state).forEach((e) => put("Patronage", e));
  // The Throne: office holders' bonuses (the Grand Physician's care).
  throneEffects(state).forEach((e) => put("Your court", e));
  // Bond Ladder: each companion's signature perk, growing with her milestone scenes.
  bondLadderEffects(state).forEach((e) => put("Companions’ gifts", e));
  // Regional specialties: each one written at least once keeps a small bonus for good.
  specialtyPermanentEffects(state.specialtiesMade).forEach((e) => put("Regional talismans", e));
  // The chosen blessings burn only while there is Devotion (dormant otherwise: game/skillsEngine.ts).
  if (ls.devotion > 0) ls.activeBlessings.forEach((id) => put("Blessings", BLESSINGS.find((b) => b.id === id)?.effects));
  const spot = getMeditationSpot(ls.meditationSpot);
  put("Meditation spot", spot.effects);
  if (spot.masteryMult) out.masteryMult = spot.masteryMult;
  ls.pets.forEach((id) => put("Spirit pets", SPIRIT_PETS.find((p) => p.id === id)?.effects));
  // The Collection Log: each collector's rank keeps a small bonus.
  collectionRankEffects(state).forEach((e) => put("Collection Log", e));
  put("Guardian cubs", cubEffects(state));
  // Unwritten threads (game/unwritten.ts): every companion off the Script for good.
  put("Unwritten threads", unwrittenEffects(state));
  // The Concord of Thrones (game/concord.ts): the realm maidens’ scenes together.
  put("The Concord", concordEffects(state));
  // The laws of your own, one per realm past the Script (data/cultivation/laws.ts).
  lawEffects(state).forEach((e) => put("Your laws", e));
  let seals = 0;
  (Object.keys(SKILL_DEFS) as IdleSkillId[]).forEach((s) => {
    if (skillLevelOf(state, s) >= T.maxLevel) {
      seals += 1;
      put("Dao Seals", DAO_SEALS[s].global);
    }
  });
  SEAL_SET_REWARDS.filter((r) => seals >= r.count).forEach((r) => put("Dao Seal set", r.effects));
  // Total level milestones (data/skills/totalLevel.ts).
  totalLevelMilestonesReached(SKILL_ORDER.reduce((sum, s) => sum + skillLevelOf(state, s), 0)).forEach((m) => put("Total level", m.effects));

  const med = skillLevelOf(state, "meditation");
  out.qiMult += (med - 1) * T.meditationQiPerLevel;
  out.tapQiMult += (med - 1) * T.meditationTapPerLevel;

  // Phase 8: cultivation feeds the life skills (major realm, completed meridians).
  const ch = channelBonuses(state.cultivation?.acupoints ?? []);
  const realmSpeed = (state.realmIndex ?? 0) * CULTIVATION_TUNING.realmSkillSpeed;
  out.gatherSpeed += realmSpeed + ch.gatherSpeed;
  out.craftSpeed += realmSpeed + ch.craftSpeed;
  out.skillXp += ch.skillXp;
  trace?.("Your realm", { gatherSpeed: realmSpeed, craftSpeed: realmSpeed });
  trace?.("Open meridians", { gatherSpeed: ch.gatherSpeed, craftSpeed: ch.craftSpeed, skillXp: ch.skillXp });
  // Dao Tree: Hundred Arts Accord and Keystone VII.
  const tree = computeSkillBonuses(state.skills ?? {}, 0);
  out.gatherSpeed += tree.lifeSkillBonus;
  out.craftSpeed += tree.lifeSkillBonus;
  trace?.("Dao Tree", { gatherSpeed: tree.lifeSkillBonus, craftSpeed: tree.lifeSkillBonus });
  out.skillXp += tree.lifeSkillXpBonus;

  // Skill Mastery checkpoints of the combat skills help every hunt.
  for (const s of ["blade", "flyingsword", "spellcraft", "might", "ironbody", "vitality"]) {
    const m = masteryTotals(state, s);
    out.huntAttack += m.huntAttack;
    out.huntHp += m.huntHp;
    out.huntSpoils += m.huntSpoils;
  }

  const temp = skillLevelOf(state, "tempering");
  out.powerMult += (temp - 1) * T.temperingPowerPerLevel;
  out.hpMult += (temp - 1) * T.temperingHpPerLevel;
  out.injuryReduce = Math.min(T.temperingInjuryMax, out.injuryReduce + (temp - 1) * T.temperingInjuryPerLevel);
  return out;
}

/** The parts of the speed bonus that applies to ONE skill, each named (the UI hides the zero ones). */
export function skillOwnSpeedParts(state: GameState, skill: IdleSkillId): { source: string; value: number }[] {
  const def = SKILL_DEFS[skill];
  const parts: { source: string; value: number }[] = [];
  if (def.buildingId) parts.push({ source: "Sect building", value: (state.buildings?.[def.buildingId] ?? 0) * T.buildingSkillBonusPerLevel });
  const pet = SPIRIT_PETS.find((p) => p.skill === skill);
  if (pet && state.lifeSkills?.pets.includes(pet.id)) parts.push({ source: pet.name, value: pet.skillSpeed });
  if (skillLevelOf(state, skill) >= T.maxLevel) parts.push({ source: "Dao Seal", value: SEAL_SKILL_BONUS });
  // Phase 8: a matching spirit root (e.g. Metal → Mining / Forging).
  parts.push({ source: "Spirit root", value: rootSkillSpeed(state.cultivation?.roots ?? [], skill) });
  // Skill Mastery checkpoints reached in this skill.
  parts.push({ source: "Skill mastery perks", value: masteryTotals(state, skill).speed });
  return parts;
}

/** Speed bonus that applies to ONE skill: its Sect building, pet and Dao Seal. (Fraction, 0.1 = +10%.) */
export function skillOwnSpeed(state: GameState, skill: IdleSkillId): number {
  return skillOwnSpeedParts(state, skill).reduce((sum, p) => sum + p.value, 0);
}

/** Extra XP multiplier for one skill (Dao Seal +10%, meditation buffs). */
export function skillOwnXpBonus(state: GameState, skill: IdleSkillId, b: LifeBonuses): number {
  let bonus = b.skillXp;
  if (skill === "meditation") bonus += b.meditationXp;
  if (skillLevelOf(state, skill) >= T.maxLevel) bonus += SEAL_SKILL_BONUS;
  bonus += masteryTotals(state, skill).xp;
  // The craft's garb (data/skills/outfits.ts): +1% a piece, +2% more for all four.
  bonus += outfitXpBonus(state, skill);
  // The companion working beside you, and the keepsakes the two of you have made (game/workTogether.ts).
  bonus += workXpBonus(state, skill);
  return bonus;
}

/** Breakdown of what speeds up a gathering location (for the UI and the engine). */
export function gatherSpeedBreakdown(
  state: GameState,
  skill: GatheringSkillId,
  nodeId: string,
  globalGatherMult: number,
  b: LifeBonuses
) {
  const tool = getTool(state.lifeSkills?.equippedTools?.[skill]);
  const mLvl = masteryLevel(state.lifeSkills?.mastery?.[nodeId] ?? 0);
  const toolSpeed = toolSpeedOf(state, tool);
  const masterySpeed = (mLvl - 1) * T.masterySpeedPerLevel;
  const own = skillOwnSpeed(state, skill);
  // The Novice chapter of the spot's regional gazetteer (game/gazetteers.ts).
  const gazetteer = gazetteerGatherSpeed(state, nodeId);
  const mult = globalGatherMult * (1 + toolSpeed + masterySpeed + own + b.gatherSpeed + gazetteer);
  const doubleChance = Math.min(
    0.9,
    (tool?.doubleChance ?? 0) + (mLvl - 1) * T.masteryDoublePerLevel + b.doubleDrop + masteryTotals(state, skill).double
  );
  return { mult, toolSpeed, masterySpeed, own, buff: b.gatherSpeed, doubleChance, masteryLevel: mLvl, tool };
}

/** Speed multiplier for a production skill's jobs (on top of the station building's own speed). */
export function craftSpeedMult(state: GameState, skill: IdleSkillId, b: LifeBonuses): number {
  // The station building already speeds its own jobs (timedActions.stationLevelMult); only add pet/seal/buffs here.
  const def = SKILL_DEFS[skill];
  const buildingPart = def.buildingId ? (state.buildings?.[def.buildingId] ?? 0) * T.buildingSkillBonusPerLevel : 0;
  return 1 + Math.max(0, skillOwnSpeed(state, skill) - buildingPart) + b.craftSpeed;
}
