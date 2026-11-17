// Breakthrough requirements and tuning. Edit freely to balance progression.

import { PillKey, GameState } from "../types/game";
import { PILLS, REALMS, TECHNIQUES } from "./gameData";
import { REALM_UNLOCK_ROADMAP } from "./storyQuests";

export const BREAKTHROUGH_TUNING = {
  /** Base success chance before bonuses (matches the original game). */
  baseChance: 65,
  maxChance: 95,
  minChance: 10,
  /** Tribulation challenge: change in success chance per bolt withstood / missed. */
  perBoltBlocked: 6,
  perBoltMissed: -12,
  /** Number of lightning bolts = boltsBase + floor(targetRealm / boltsPerRealm), capped. */
  boltsBase: 3,
  boltsPerRealm: 3,
  boltsMax: 6,
  /** "Let fate decide" (skip the challenge) applies this to the chance. */
  skipPenalty: -10,
  /** Fraction of max Qi kept after a failed attempt. */
  failQiKeep: 0.6,
};

/** Items consumed when attempting the breakthrough INTO targetRealmIndex. */
export function getBreakthroughRequirements(
  targetRealmIndex: number
): Partial<Record<PillKey, number>> {
  if (targetRealmIndex <= 1) return {};
  if (targetRealmIndex <= 3) return { qiPill: 1 };
  if (targetRealmIndex === 4) return { breakPill: 1 };
  if (targetRealmIndex <= 6) return { breakPill: 1, meridianPill: 1 };
  return { breakPill: 1, tribulationPill: 1 };
}

export interface BreakthroughCheck {
  targetRealmIndex: number;
  qiReady: boolean;
  isMaxRealm: boolean;
  items: { key: PillKey; name: string; need: number; have: number; ok: boolean }[];
  ready: boolean;
}

export function checkBreakthrough(state: GameState): BreakthroughCheck {
  const realm = REALMS[state.realmIndex] ?? REALMS[0];
  const targetRealmIndex = state.realmIndex + 1;
  const isMaxRealm = state.realmIndex >= REALMS.length - 1;
  const qiReady = state.qi >= realm.maxQi;
  const reqs = getBreakthroughRequirements(targetRealmIndex);
  const items = (Object.entries(reqs) as [PillKey, number][]).map(([key, need]) => {
    const have = state.pills[key] ?? 0;
    return {
      key,
      name: PILLS.find((p) => p.key === key)?.name ?? key,
      need,
      have,
      ok: have >= need,
    };
  });
  return {
    targetRealmIndex,
    qiReady,
    isMaxRealm,
    items,
    ready: !isMaxRealm && qiReady && items.every((i) => i.ok),
  };
}

export function getBoltCount(targetRealmIndex: number): number {
  return Math.min(
    BREAKTHROUGH_TUNING.boltsMax,
    BREAKTHROUGH_TUNING.boltsBase +
      Math.floor(targetRealmIndex / BREAKTHROUGH_TUNING.boltsPerRealm)
  );
}

export function finalBreakthroughChance(
  baseChance: number,
  blocked: number,
  missed: number,
  skipped: boolean
): number {
  const delta = skipped
    ? BREAKTHROUGH_TUNING.skipPenalty
    : blocked * BREAKTHROUGH_TUNING.perBoltBlocked +
      missed * BREAKTHROUGH_TUNING.perBoltMissed;
  return Math.round(
    Math.min(
      BREAKTHROUGH_TUNING.maxChance,
      Math.max(BREAKTHROUGH_TUNING.minChance, baseChance + delta)
    )
  );
}

/** What changes when reaching targetRealmIndex: stat increases and newly unlocked features. */
export function describeRealmGains(fromIndex: number, targetRealmIndex: number) {
  const from = REALMS[fromIndex] ?? REALMS[0];
  const to = REALMS[targetRealmIndex] ?? from;
  const stats = [
    { label: "Max Qi", from: from.maxQi, to: to.maxQi },
    { label: "Qi per meditation", from: from.baseGain, to: to.baseGain },
    { label: "Passive Qi/s", from: from.passiveQi, to: to.passiveQi },
    { label: "Base Power", from: from.basePower, to: to.basePower },
  ];
  const unlocks: string[] = [];
  const roadmap = REALM_UNLOCK_ROADMAP.find((e) => e.realmIndex === targetRealmIndex);
  if (roadmap) unlocks.push(roadmap.unlocks);
  TECHNIQUES.filter(
    (t) => t.unlockRealm === targetRealmIndex && !(roadmap?.unlocks ?? "").includes(t.name)
  ).forEach((t) =>
    unlocks.push(
      t.unlockTowerLevel > 0
        ? `New technique: ${t.name} (needs Scripture Tower Lv.${t.unlockTowerLevel})`
        : `New technique: ${t.name}`
    )
  );
  unlocks.push("+2 Dao Insight for your Skill Tree");
  return { realm: to, stats, unlocks };
}
