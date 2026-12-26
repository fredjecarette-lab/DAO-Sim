// Bond commissions (a companion's tale chapter that asks for goods at a workshop): delivering one pays its needs,
// advances her tale and pays the reward. One path for a single delivery and for "Deliver all" in a hall's
// Commissions sheet (playtest, Dec 2026: 17 of 19 ready, one tap each).

import type { Companion, CropKey, GameState, GearInstance, ResourceKey, ScrollKey } from "../types/game";
import { getCompanionBondQuest } from "../data/storyQuests";
import { computeRomanceStage } from "../data/gameData";
import { taleRestLeft } from "./taleRest";
import { KEEPSAKE_CHAPTER, grantKeepsake, hasKeepsake, makeKeepsake } from "./taleKeepsake";
import { addSkillXp } from "./skillsEngine";
import { appendLog, clampStat } from "./engine";

export interface CommissionCtx {
  /** Your power (a chapter can ask for it). */
  playerPower: number;
  /** Stones multiplier on tale rewards (skill bonuses). */
  stoneMult: number;
}

export interface DeliveredCommission {
  companionId: string;
  /** The chapter delivered (0-based step index). */
  stepIndex: number;
  stones: number;
  insight: number;
  keepsake: GearInstance | null;
}

/** Whether her current chapter can be delivered now (needs met, no rest running). */
export function canDeliverCommission(state: GameState, companionId: string, ctx: CommissionCtx, now = Date.now()): boolean {
  const comp = state.companions.find((c) => c.id === companionId);
  if (!comp || !comp.recruited) return false;
  const steps = getCompanionBondQuest(comp, state).steps;
  const stage = state.companionQuests?.[companionId] ?? 0;
  const step = steps[stage];
  if (!step) return false;
  if (taleRestLeft(state, companionId, now) > 0) return false;
  const forgedCount = Math.max(state.counters?.forged ?? 0, state.inventoryGear?.length ?? 0);
  if (comp.affection < step.reqAffection) return false;
  if (step.reqTrust !== undefined && comp.trust < step.reqTrust) return false;
  if (step.reqStones && state.stones < step.reqStones) return false;
  if (step.reqPills && (state.pills.qiPill ?? 0) < step.reqPills) return false;
  if (step.reqIncense && (state.pills.lotusIncense ?? 0) < step.reqIncense) return false;
  if (step.reqPower && ctx.playerPower < step.reqPower) return false;
  if (step.reqForgedCount && forgedCount < step.reqForgedCount) return false;
  if (step.reqHerbs && !(Object.entries(step.reqHerbs) as [CropKey, number][]).every(([k, n]) => (state.herbs[k] ?? 0) >= n)) return false;
  if (step.reqResources && !(Object.entries(step.reqResources) as [ResourceKey, number][]).every(([k, n]) => (state.resources[k] ?? 0) >= n)) return false;
  if (step.reqScrolls && !(Object.entries(step.reqScrolls) as [ScrollKey, number][]).every(([k, n]) => (state.scrolls[k] ?? 0) >= n)) return false;
  return true;
}

/** Deliver her current chapter: pay its needs, advance her tale, pay the reward. Null when it can't be delivered. */
export function deliverCommission(
  state: GameState,
  companionId: string,
  ctx: CommissionCtx,
  now = Date.now()
): { state: GameState; delivered: DeliveredCommission } | null {
  if (!canDeliverCommission(state, companionId, ctx, now)) return null;
  const comp = state.companions.find((c) => c.id === companionId) as Companion;
  const steps = getCompanionBondQuest(comp, state).steps;
  const stage = state.companionQuests?.[companionId] ?? 0;
  const step = steps[stage];
  const total = steps.length;
  const nextStage = stage + 1;
  const stones = Math.round(step.rewardStones * ctx.stoneMult);
  // Chapter IV leaves a piece of her: a named keepsake to wear (game/taleKeepsake.ts).
  const keepsake = nextStage === KEEPSAKE_CHAPTER && !hasKeepsake(state, "tale", companionId) ? makeKeepsake(state, comp, "tale", now) : null;

  const herbs = { ...state.herbs };
  (Object.entries(step.reqHerbs ?? {}) as [CropKey, number][]).forEach(([k, n]) => (herbs[k] = (herbs[k] ?? 0) - n));
  const resources = { ...state.resources };
  (Object.entries(step.reqResources ?? {}) as [ResourceKey, number][]).forEach(([k, n]) => (resources[k] = (resources[k] ?? 0) - n));
  const scrolls = { ...state.scrolls };
  (Object.entries(step.reqScrolls ?? {}) as [ScrollKey, number][]).forEach(([k, n]) => (scrolls[k] = (scrolls[k] ?? 0) - n));
  const pills = { ...state.pills };
  if (step.reqPills) pills.qiPill = Math.max(0, (pills.qiPill ?? 0) - step.reqPills);
  if (step.reqIncense) pills.lotusIncense = Math.max(0, (pills.lotusIncense ?? 0) - step.reqIncense);

  const after: GameState = {
    ...state,
    stones: state.stones - (step.reqStones ?? 0) + stones,
    herbs,
    resources,
    scrolls,
    pills,
    insightPoints: state.insightPoints + step.rewardInsight,
    storyFlags: step.setFlag && !state.storyFlags.includes(step.setFlag) ? [...state.storyFlags, step.setFlag] : state.storyFlags,
    companionQuests: { ...state.companionQuests, [companionId]: nextStage },
    taleFinishedAt: { ...(state.taleFinishedAt ?? {}), [companionId]: now },
    companions: state.companions.map((c) => {
      if (c.id !== companionId) return c;
      const next: Companion = {
        ...c,
        affection: clampStat(c.affection + step.affGain),
        trust: clampStat(c.trust + step.trustGain),
        awe: clampStat(c.awe + (step.aweGain ?? 0)),
        lastThought: step.innerThought,
      };
      next.romanceStage = computeRomanceStage(next);
      return next;
    }),
    log: appendLog(
      state.log,
      state.day,
      `${comp.name}’s tale (${nextStage}/${total}): “${step.title.replace(/^[IVXL]+\.\s*/, "")}” · +${step.rewardInsight} Dao Insight, +${stones} Stones`
    ),
  };
  // Skill XP through addSkillXp, so a level it crosses is announced and its milestone paid.
  const withXp = step.xpBonus ? addSkillXp(after, step.xpBonus.skill, step.xpBonus.amount, now) : after;
  const done = keepsake ? grantKeepsake(withXp, companionId, "tale", keepsake) : withXp;
  return { state: done, delivered: { companionId, stepIndex: stage, stones, insight: step.rewardInsight, keepsake } };
}

/** Deliver every ready commission among these companions, in order (each pays from what the ones before left). */
export function deliverAllCommissions(
  state: GameState,
  companionIds: string[],
  ctx: CommissionCtx,
  now = Date.now()
): { state: GameState; delivered: DeliveredCommission[] } {
  let s = state;
  const delivered: DeliveredCommission[] = [];
  for (const id of companionIds) {
    const r = deliverCommission(s, id, ctx, now);
    if (!r) continue;
    s = r.state;
    delivered.push(r.delivered);
  }
  return { state: s, delivered };
}
