// Life-skills save state: defaults, validation and migration of pre-Phase-7 saves.

import type { GameState, GatheringSkillId, IdleSkillId, PillKey } from "../../types/game";
import type { ActiveBuff, OverseerSlot, SkillsState } from "../../types/skills";
import { GATHERING_NODES } from "./nodes";
import { DISHES } from "./recipes";
import { dishHeal } from "../../game/combatMath";
import { SKILL_ORDER } from "./skillDefs";
import { levelForXp, migrateLegacyXp, xpForLevel } from "./xp";

export function createInitialSkillsState(): SkillsState {
  return {
    mastery: {},
    toolsOwned: [],
    equippedTools: {},
    dishes: {},
    provisionDishId: null,
    buffs: [],
    pets: [],
    meditationSpot: "quiet_cave",
    devotion: 0,
    activeBlessings: [],
    overseers: {},
    levelUps: [],
    actions: {},
    rewardedLevels: {},
    stoneCarry: 0,
  };
}

const isObj = (v: unknown): v is Record<string, unknown> => Boolean(v) && typeof v === "object" && !Array.isArray(v);

function numRecord(v: unknown): Record<string, number> {
  if (!isObj(v)) return {};
  const out: Record<string, number> = {};
  for (const [k, n] of Object.entries(v)) if (typeof n === "number" && Number.isFinite(n)) out[k] = n;
  return out;
}

function strArray(v: unknown): string[] {
  return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
}

/** Best location of a skill that this level/realm may use. */
export function bestUnlockedNodeId(skill: GatheringSkillId, level: number, realmIndex: number): string | null {
  const nodes = GATHERING_NODES.filter(
    (n) => n.skill === skill && n.reqLevel <= level && (n.reqRealm ?? 0) <= realmIndex
  );
  return nodes.length ? nodes[nodes.length - 1].id : null;
}

/** Validates the saved skills state (and fills in anything missing). */
/** The chosen hunting food. Once, for saves from before the picker showed what a dish heals: a choice healing less
 *  than half of the best dish in the bag goes back to "best first" (Dec 2026: a breakthrough tea healing 3% of
 *  health was eaten first while a dish healing 13% waited). After that the choice is the player's. */
function reviewedProvision(r: Record<string, unknown>): string | null {
  const chosen = typeof r.provisionDishId === "string" ? r.provisionDishId : null;
  if (!chosen || r.provisionReviewed === true) return chosen;
  const owned = isObj(r.dishes) ? (r.dishes as Record<string, unknown>) : {};
  const heals = DISHES.filter((d) => d.heal > 0 && Number(owned[d.id]) > 0).map((d) => ({ id: d.id, heal: dishHeal(d) }));
  const mine = heals.find((h) => h.id === chosen);
  const best = Math.max(0, ...heals.map((h) => h.heal));
  return mine && mine.heal * 2 < best ? null : chosen;
}

export function normalizeSkillsState(raw: unknown): SkillsState {
  const base = createInitialSkillsState();
  if (!isObj(raw)) return base;
  const r = raw as Partial<SkillsState>;
  const overseers: SkillsState["overseers"] = {};
  if (isObj(r.overseers)) {
    for (const [skill, slot] of Object.entries(r.overseers)) {
      const s = slot as Partial<OverseerSlot> | undefined;
      if (s && typeof s.companionId === "string" && typeof s.nodeId === "string") {
        overseers[skill as GatheringSkillId] = {
          companionId: s.companionId,
          nodeId: s.nodeId,
          progressMs: typeof s.progressMs === "number" ? s.progressMs : 0,
        };
        // The queue (optional): spots in order, each with a stock cap.
        if (Array.isArray(s.queue)) {
          const queue = s.queue
            .filter((q): q is { nodeId: string; cap?: number } => isObj(q) && typeof q.nodeId === "string")
            .map((q) => (typeof q.cap === "number" && Number.isFinite(q.cap) && q.cap > 0 ? { nodeId: q.nodeId, cap: Math.floor(q.cap) } : { nodeId: q.nodeId }));
          if (queue.length > 0) overseers[skill as GatheringSkillId]!.queue = queue;
        }
      }
    }
  }
  const overseeing = new Set(Object.values(overseers).map((o) => o?.companionId));
  return {
    mastery: numRecord(r.mastery),
    toolsOwned: strArray(r.toolsOwned),
    toolsBought: strArray(r.toolsBought),
    equippedTools: isObj(r.equippedTools) ? (r.equippedTools as SkillsState["equippedTools"]) : {},
    dishes: numRecord(r.dishes),
    provisionDishId: reviewedProvision(r),
    provisionReviewed: true,
    buffs: Array.isArray(r.buffs)
      ? (r.buffs as ActiveBuff[]).filter((b) => b && typeof b.endsAt === "number" && isObj(b.effects))
      : [],
    ...(isObj(r.keepUp)
      ? { keepUp: Object.fromEntries(Object.entries(r.keepUp).filter(([k, v]) => ["dish", "pill", "scroll"].includes(k) && typeof v === "string")) as SkillsState["keepUp"] }
      : {}),
    pets: strArray(r.pets),
    meditationSpot: typeof r.meditationSpot === "string" ? r.meditationSpot : base.meditationSpot,
    devotion: typeof r.devotion === "number" && Number.isFinite(r.devotion) ? Math.max(0, r.devotion) : 0,
    activeBlessings: strArray(r.activeBlessings),
    ...(typeof r.standingOffer === "number" && r.standingOffer >= 0 ? { standingOffer: r.standingOffer } : {}),
    overseers,
    levelUps: Array.isArray(r.levelUps) ? r.levelUps.slice(0, 20) : [],
    actions: numRecord(r.actions) as SkillsState["actions"],
    rewardedLevels: numRecord(r.rewardedLevels) as SkillsState["rewardedLevels"],
    stoneCarry: typeof r.stoneCarry === "number" ? r.stoneCarry : 0,
    insightCarrySec: typeof r.insightCarrySec === "number" ? r.insightCarrySec : 0,
    meditationXpCarry: typeof r.meditationXpCarry === "number" ? r.meditationXpCarry : 0,
    ...(isObj(r.gatherXpCarry) ? { gatherXpCarry: numRecord(r.gatherXpCarry) as SkillsState["gatherXpCarry"] } : {}),
    // Skilling outfits (data/skills/outfits.ts): the pieces found, and the latest finds for their card.
    outfits: isObj(r.outfits)
      ? Object.fromEntries(Object.entries(r.outfits as Record<string, unknown>).map(([k, v]) => [k, strArray(v)]))
      : {},
    outfitFinds: Array.isArray(r.outfitFinds) ? (r.outfitFinds as SkillsState["outfitFinds"])!.slice(0, 10) : [],
    // The highest total level milestone already announced (data/skills/totalLevel.ts).
    ...(typeof r.totalMilestone === "number" ? { totalMilestone: r.totalMilestone } : {}),
    // Working side by side (game/workTogether.ts): who works beside you and the hours you have shared. Each in one
    // place at a time: an older save's overseer who was also beside you stays at the post and leaves your side.
    ...(isObj(r.work)
      ? {
          work: {
            ...(typeof (r.work as Record<string, unknown>).mate === "string" && !overseeing.has((r.work as Record<string, unknown>).mate as string)
              ? { mate: (r.work as Record<string, unknown>).mate as string }
              : {}),
            ...(isObj((r.work as Record<string, unknown>).mates)
              ? {
                  mates: Object.fromEntries(
                    Object.entries((r.work as Record<string, unknown>).mates as Record<string, unknown>).filter(([, v]) => typeof v === "string" && !overseeing.has(v))
                  ) as Partial<Record<IdleSkillId, string>>,
                }
              : {}),
            hours: numRecord((r.work as Record<string, unknown>).hours),
            paid: numRecord((r.work as Record<string, unknown>).paid),
            scenes: numRecord((r.work as Record<string, unknown>).scenes),
            ...(isObj((r.work as Record<string, unknown>).day) ? { day: (r.work as Record<string, unknown>).day as { key: string; gained: number } } : {}),
          },
        }
      : {}),
  };
}

/** Old pill gates (Alchemy Hall level) → the Alchemy skill level that now unlocks the same pills. */
const LEGACY_PILL_HALL: { key: PillKey; hall: number; skill: number }[] = [
  { key: "meridianPill", hall: 1, skill: 3 },
  { key: "lotusIncense", hall: 2, skill: 7 },
  { key: "tribulationPill", hall: 3, skill: 12 },
];

/**
 * Upgrades a pre-Phase-7 save in place (called from normalizeState when `lifeSkills` is missing):
 * keeps every old level on the new XP curve, keeps unlocked pills brewable, turns the old
 * mining / wilds stewards into gathering overseers, and keeps the idle gathering task valid.
 */
export function migrateLegacySkills(state: GameState, parsed: Partial<GameState>): GameState {
  const oldXp = (parsed.skillXp ?? {}) as Partial<Record<IdleSkillId, number>>;
  const skillXp = { ...state.skillXp };
  (["mining", "logging", "hunting", "forging", "scribing"] as IdleSkillId[]).forEach((k) => {
    if (typeof oldXp[k] === "number") skillXp[k] = migrateLegacyXp(oldXp[k] ?? 0);
  });

  // Alchemy used to be gated by the hall: keep every pill the player could already brew.
  const hall = state.buildings.alchemy_hall ?? 0;
  const neededAlchemy = LEGACY_PILL_HALL.filter((p) => hall >= p.hall).reduce((m, p) => Math.max(m, p.skill), 1);
  const brewedEstimate = (state.counters?.brewed ?? 0) * 40;
  skillXp.alchemy = Math.max(skillXp.alchemy ?? 0, xpForLevel(neededAlchemy), brewedEstimate);

  const lifeSkills = createInitialSkillsState();
  const stewards = { ...state.stewards };
  const pick = (skill: GatheringSkillId) =>
    bestUnlockedNodeId(skill, levelForXp(skillXp[skill] ?? 0), state.realmIndex);
  if (stewards.mining) {
    const nodeId = pick("mining");
    if (nodeId) lifeSkills.overseers.mining = { companionId: stewards.mining, nodeId, progressMs: 0 };
    delete stewards.mining;
  }
  if (stewards.wilds) {
    const nodeId = pick("logging");
    if (nodeId) lifeSkills.overseers.logging = { companionId: stewards.wilds, nodeId, progressMs: 0 };
    delete stewards.wilds;
  }

  // Milestones already "earned" by old levels are not paid out again.
  SKILL_ORDER.forEach((s) => {
    lifeSkills.rewardedLevels[s] = levelForXp(skillXp[s] ?? 0);
  });

  return { ...state, skillXp, stewards, lifeSkills };
}

/** If the idle gathering task points at a location the player may not use (or that no longer exists), move it. */
export function validateActiveTask(state: GameState): GameState {
  const task = state.activeTask;
  if (!task || task.kind !== "gather") return state;
  const node = GATHERING_NODES.find((n) => n.id === task.nodeId);
  if (!node) return { ...state, activeTask: null };
  const level = levelForXp(state.skillXp[node.skill] ?? 0);
  if (node.reqLevel <= level && (node.reqRealm ?? 0) <= state.realmIndex) return state;
  const nodeId = bestUnlockedNodeId(node.skill, level, state.realmIndex);
  return { ...state, activeTask: nodeId ? { ...task, nodeId, progressMs: 0 } : null };
}

/** The gathering location of the activity slot, if it is gathering (not hunting). */
export function gatherNodeId(task: GameState["activeTask"] | undefined): string | undefined {
  return task?.kind === "gather" ? task.nodeId : undefined;
}
