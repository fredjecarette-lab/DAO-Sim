// Gatherer's notes and gathering moments (data/gatheringLore.ts): which notes a region has opened, and
// whether a region's moment happens during a stretch of gathering.

import { withBond } from "./bond";
import { markCasketShown } from "./trails";
import { HALL_STAGE_GIFT, type HallStage, hallMomentFor } from "./hallStages";
import { resolveWorkScene } from "./workTogether";
import { collectParcel } from "./ventureReturns";
import type { GameState, GatheringNodeDef } from "../types/game";
import { GATHERING_NODES, RESOURCES } from "../data/craftingData";
import { regionIndexOf } from "../data/regions";
import { masteryLevel } from "../data/skills/xp";
import { GATHERER_NOTES, GATHERING_MOMENTS, NOTE_THRESHOLDS, type GathererNote } from "../data/gatheringLore";

/** Region mastery: every spot's mastery above 1 in the region, all crafts together. */
export function regionMastery(state: Pick<GameState, "lifeSkills">, zi: number): number {
  const m = state.lifeSkills?.mastery ?? {};
  return GATHERING_NODES.filter((n) => regionIndexOf(n) === zi).reduce((sum, n) => sum + Math.max(0, masteryLevel(m[n.id] ?? 0) - 1), 0);
}

/** A region's notes with whether each is open yet, and what opens it. */
export function regionNotes(state: Pick<GameState, "lifeSkills">, zi: number): { note: GathererNote; open: boolean; need: number }[] {
  const have = regionMastery(state, zi);
  return (GATHERER_NOTES[zi] ?? []).map((note, i) => ({ note, open: have >= NOTE_THRESHOLDS[i], need: NOTE_THRESHOLDS[i] }));
}

/** Region mastery needed before a region's moment can happen. */
export const MOMENT_MIN_MASTERY = 3;
/** Chance per gathering action that the region's moment happens (once it can). */
export const MOMENT_CHANCE = 1 / 150;

/**
 * After `actions` gathering actions at `node`: if that region's moment hasn't happened yet, the region has some
 * mastery and nothing else is waiting, it may happen now (kept as `pendingMoment` until the player sees it, so
 * a moment during offline catch-up waits for their return).
 */
export function rollGatheringMoment(state: GameState, node: GatheringNodeDef, actions: number, rnd = Math.random): GameState {
  if (actions <= 0 || state.pendingMoment) return state;
  const zi = regionIndexOf(node);
  if (!GATHERING_MOMENTS[zi] || (state.gatherMomentsSeen ?? []).includes(zi)) return state;
  if (regionMastery(state, zi) < MOMENT_MIN_MASTERY) return state;
  const chance = 1 - Math.pow(1 - MOMENT_CHANCE, Math.min(actions, 5000));
  if (rnd() >= chance) return state;
  return { ...state, pendingMoment: { kind: "gather", region: zi, nodeId: node.id } };
}

/** Gathering-XP blessing a region's moment gives, and for how long. */
export const MOMENT_BLESSING = { skillXp: 0.15, minutes: 30 };

/**
 * Close the waiting moment: a gathering moment pays a handful of what you were gathering, a short gathering-XP
 * blessing and (if she has joined you) a little affection with its companion, and is marked done for good.
 */
export function resolveMoment(state: GameState, now = Date.now()): GameState {
  const p = state.pendingMoment;
  if (!p) return state;
  // The next hall memory waiting, if any, takes its place.
  const [nextHall, ...restHalls] = state.hallMemoryQueue ?? [];
  const cleared: GameState = {
    ...state,
    pendingMoment: nextHall ? hallMomentFor(nextHall) : undefined,
    hallMemoryQueue: nextHall ? restHalls : state.hallMemoryQueue,
  };
  if (p.kind === "hall") return { ...cleared, insightPoints: cleared.insightPoints + 1 };
  if (p.kind === "hallStage") return { ...cleared, insightPoints: cleared.insightPoints + (HALL_STAGE_GIFT[p.stage as HallStage] ?? 0) };
  if (p.kind === "work") return resolveWorkScene(cleared, p.companionId, p.index, now);
  if (p.kind === "trail") return markCasketShown(cleared);
  // A venture's delivery card: closing it collects the parcel (or just goes, if it was collected meanwhile).
  if (p.kind === "parcel") {
    const got = collectParcel(state, p.itemId);
    return got === state ? cleared : got;
  }
  if (p.kind !== "gather") return cleared;
  const moment = GATHERING_MOMENTS[p.region];
  const node = GATHERING_NODES.find((n) => n.id === p.nodeId);
  const key = node?.primaryDrop.key;
  const comp = moment?.companionId ? state.companions.find((c) => c.id === moment.companionId && c.recruited) : undefined;
  const line = `Day ${state.day}: ${moment?.title ?? "A moment while gathering"}${key ? ` (+5 ${RESOURCES[key]?.name ?? key})` : ""}.`;
  return {
    ...cleared,
    gatherMomentsSeen: [...(state.gatherMomentsSeen ?? []), p.region],
    resources: key ? { ...state.resources, [key]: (state.resources[key] ?? 0) + 5 } : state.resources,
    companions: comp ? state.companions.map((c) => (c.id === comp.id ? withBond(c, { affection: 3 }) : c)) : state.companions,
    lifeSkills: {
      ...state.lifeSkills,
      buffs: [
        ...state.lifeSkills.buffs,
        { source: "scroll", itemId: `moment_${p.region}`, label: "Gatherer’s insight", effects: { skillXp: MOMENT_BLESSING.skillXp }, endsAt: now + MOMENT_BLESSING.minutes * 60_000 },
      ],
    },
    log: [line, ...(state.log ?? [])].slice(0, 30),
  };
}
