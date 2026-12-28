// Adds up every Phase 8 cultivation bonus: layer, acupoints & channels, spirit roots,
// meditation spot density, Golden Core grade, technique mastery tier, seclusion,
// dual cultivation, foundation, Dao Heart and toxicity.
// Pure data: no imports from gameData, so the economy can call it freely.

import type { AlignmentType, GameState } from "../../types/game";
import { layerOf } from "./layers";
import { channelBonuses } from "./meridians";
import { elementOf, rootBonuses, rootPower } from "./roots";
import { spotDensity } from "./spots";
import { masteryTierEffects, pathResonance } from "./techniques";
import { CULTIVATION_TUNING as T } from "./tuning";
import { computeSkillBonuses } from "../skillsAndQuests";

/** Dao Tree (Inner Arts branch + late keystones) effects on cultivation. */
export function daoTreeCultivation(state: GameState) {
  return computeSkillBonuses(state.skills ?? {}, 0);
}

export interface TechniqueContext {
  element?: string;
  path: AlignmentType;
  masteryLevel: number;
}

export function foundationScore(state: GameState): number {
  const c = state.cultivation;
  if (!c) return T.foundationBase;
  const ch = channelBonuses(c.acupoints);
  return Math.max(
    0,
    Math.min(
      100,
      T.foundationBase +
        Math.min(T.foundationAcupointMax, c.acupoints.length * T.foundationPerAcupoint) +
        Math.min(T.foundationMeditationMax, c.perfectMeditations * T.foundationPerPerfectMeditation) +
        c.foundationEvents +
        ch.foundation +
        daoTreeCultivation(state).foundationBonus
    )
  );
}

export function foundationGrade(score: number) {
  const grades = T.foundationGrades;
  let g = grades[0];
  grades.forEach((x) => {
    if (score >= x.min) g = x;
  });
  return { ...g, index: grades.indexOf(g) };
}

export function effectiveDaoHeart(state: GameState): number {
  const c = state.cultivation;
  if (!c) return T.daoHeartStart;
  return Math.max(0, Math.min(100, c.daoHeart + channelBonuses(c.acupoints).daoHeart + daoTreeCultivation(state).daoHeartBonus));
}

export function effectiveComprehension(state: GameState): number {
  const c = state.cultivation;
  if (!c) return T.comprehensionStart;
  return Math.max(0, Math.min(100, c.comprehension + channelBonuses(c.acupoints).comprehension + rootBonuses(c.roots).comprehension));
}

/** Pill effectiveness from toxicity (1 = full). */
export function pillEffectiveness(toxicity: number): number {
  return Math.max(T.toxicityEffectFloor, 1 - toxicity * T.toxicityEffectPerPoint);
}

export interface CultivationBonuses {
  layer: number;
  /** Multipliers (1 = none) on idle and meditation Qi. */
  qiMult: number;
  tapMult: number;
  /** What meridians and roots add to meditation alone (1 = nothing), for its floor in idle Qi (calculateEconomyRates). */
  meditation: number;
  /** Multiplier on the realm's base power, and on total power. */
  layerPowerMult: number;
  powerMult: number;
  flatPower: number;
  density: number;
  seclusionMult: number;
  breakBonus: number;
  /** Breakdown for the Path screen. */
  parts: {
    layerQi: number;
    acupointQi: number;
    channelQi: number;
    coreQi: number;
    resonance: number;
    rootTech: number;
    dual: number;
  };
  breakParts: { foundation: number; daoHeart: number; toxicity: number; core: number; channels: number; roots: number; mastery: number };
  gatherSpeed: number;
  craftSpeed: number;
  skillXp: number;
  toxicityDecayMult: number;
  pillPotency: number;
  pillToxicityMult: number;
  reserveCap: number;
  foundation: number;
  daoHeart: number;
  comprehension: number;
}

/** Every cultivation bonus as of `now`. `tech` describes the active technique. */
export function collectCultivationBonuses(
  state: GameState,
  tech: TechniqueContext,
  alignment: AlignmentType,
  realmQi: number,
  now = Date.now()
): CultivationBonuses {
  const c = state.cultivation;
  const layer = layerOf(state.realmIndex, state.qi);
  const ch = channelBonuses(c?.acupoints ?? []);
  const roots = c?.roots ?? [];
  const rb = rootBonuses(roots);
  const tier = masteryTierEffects(tech.masteryLevel);
  const techEl = elementOf(tech.element);
  // Technique efficiency: your roots matching the art's element (+8% per purity point).
  let rootTech = techEl ? 0.08 * rootPower(roots, (e) => e === techEl) : 0;
  if (tier.resonance && rootTech < 0.08 * 2) rootTech = 0.08 * 2; // Major Mastery: counts as a Common root.
  const resonance = pathResonance(tech.path, alignment);
  const layerQi = (layer - 1) * T.layerQiPerLayer;
  const opened = c?.acupoints.length ?? 0;
  const acupointQi = opened * T.acupointQi;
  const coreQi = (c?.coreGrade ?? 0) * T.coreGradeQi;
  const dual = c && c.dualUntil > now ? c.dualMult : 0;
  const density = spotDensity(state).total;
  const seclusionMult = c?.seclusion && c.seclusion.endsAt > now ? c.seclusion.mult : 1;

  const qiMult =
    (1 + layerQi) * (1 + acupointQi + ch.qiMult) * (1 + coreQi) * (1 + rootTech + resonance) * (1 + dual) * density;
  const tapMult = (1 + layerQi) * (1 + acupointQi + ch.tapQiMult + rb.tapQiMult) * (1 + coreQi) * (1 + rootTech + resonance);

  const foundation = foundationScore(state);
  const grade = foundationGrade(foundation);
  const daoHeart = effectiveDaoHeart(state);
  const tox = c?.toxicity ?? 0;
  const breakParts = {
    foundation: grade.chance,
    daoHeart: Math.round(daoHeart / T.daoHeartChanceDiv),
    toxicity: -Math.min(T.toxicityChanceMax, Math.round(tox / T.toxicityChanceDiv)),
    core: (c?.coreGrade ?? 0) * T.coreGradeChance,
    channels: ch.breakBonus,
    roots: Math.round(rb.breakBonus),
    mastery: tier.breakBonus,
  };
  const breakBonus = Object.values(breakParts).reduce((s, v) => s + v, 0);

  const realmSkill = state.realmIndex * T.realmSkillSpeed;
  return {
    layer,
    qiMult,
    tapMult,
    meditation: 1 + ch.tapQiMult + rb.tapQiMult,
    layerPowerMult: 1 + (layer - 1) * T.layerPowerPerLayer,
    powerMult: ch.powerMult + rb.powerMult + (c?.coreGrade ?? 0) * T.coreGradePower + tier.powerMult,
    flatPower: opened * T.acupointPower,
    density,
    seclusionMult,
    breakBonus,
    parts: { layerQi, acupointQi, channelQi: ch.qiMult, coreQi, resonance, rootTech, dual },
    breakParts,
    gatherSpeed: realmSkill + ch.gatherSpeed,
    craftSpeed: realmSkill + ch.craftSpeed,
    skillXp: ch.skillXp,
    toxicityDecayMult: 1 + ch.toxicityDecay + rb.toxicityDecay,
    pillPotency: rb.pillPotency,
    pillToxicityMult: tier.toxicityMult * (1 - daoTreeCultivation(state).toxicityReduce),
    reserveCap: realmQi * (T.reserveBase + opened * T.reservePerAcupoint + ch.reserve + daoTreeCultivation(state).reserveBonus),
    foundation,
    daoHeart,
    comprehension: effectiveComprehension(state),
  };
}
