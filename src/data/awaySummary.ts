// "While you were away" summary: compares the save before and after offline progress.

import { GameState, CropKey, PillKey, ResourceKey, ScrollKey } from "../types/game";
import { CROPS, PILLS } from "./gameData";
import { RESOURCES, SCROLL_RECIPES } from "./craftingData";
import { getLocationDisplayName } from "./worldData";
import { getDish } from "./skills/recipes";
import { SKILL_DEFS, SKILL_ORDER } from "./skills/skillDefs";
import { SPIRIT_PETS } from "./skills/milestones";
import { levelForXp } from "./skills/xp";

export interface AwaySummary {
  elapsedText: string;
  qiGained: number;
  stonesGained: number;
  /** Finished timed jobs, e.g. "Spirit Qi Pill (Alchemy)". */
  finished: string[];
  /** Items gained, e.g. "+12 Spirit Copper Ore". */
  gains: string[];
  combatSummary?: string;
  arrivedAt?: string;
  injuryHealed: boolean;
  /** Skill level-ups, e.g. "Mining Lv.12 → 15". */
  skillLevels: string[];
  /** Skill XP earned per skill (for skills without a level-up), e.g. "+1,240 Mining XP". */
  skillXp: string[];
  /** Note when blessings ran out of Devotion. */
  blessingsFaded: boolean;
  /** Things waiting for the player. */
  readyHerbs: number;
  readyMissions: number;
}

function diffLines<K extends string>(
  before: Record<K, number> | undefined,
  after: Record<K, number> | undefined,
  name: (k: K) => string
): string[] {
  if (!after) return [];
  return (Object.keys(after) as K[])
    .map((k) => [k, (after[k] ?? 0) - (before?.[k] ?? 0)] as const)
    .filter(([, d]) => d > 0)
    .map(([k, d]) => `+${Math.floor(d).toLocaleString()} ${name(k)}`);
}

export function buildAwaySummary(
  before: GameState,
  after: GameState,
  elapsedText: string,
  now: number,
  combatSummary?: string
): AwaySummary {
  const afterJobIds = new Set((after.jobs ?? []).map((j) => j.id));
  const finished = (before.jobs ?? [])
    .filter((j) => !afterJobIds.has(j.id))
    .map((j) => j.label);
  const gains = [
    ...diffLines<CropKey>(before.herbs, after.herbs, (k) => CROPS[k]?.name ?? k),
    ...diffLines<PillKey>(before.pills, after.pills, (k) => PILLS.find((p) => p.key === k)?.name ?? k),
    ...diffLines<ScrollKey>(
      before.scrolls,
      after.scrolls,
      (k) => SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k
    ),
    ...diffLines<ResourceKey>(before.resources, after.resources, (k) => RESOURCES[k]?.name ?? k),
  ];
  gains.push(
    ...diffLines<string>(before.lifeSkills?.dishes, after.lifeSkills?.dishes, (k) => getDish(k)?.name ?? k)
  );
  const skillLevels: string[] = [];
  const skillXp: string[] = [];
  SKILL_ORDER.forEach((sk) => {
    const a = before.skillXp?.[sk] ?? 0;
    const b = after.skillXp?.[sk] ?? 0;
    if (b <= a) return;
    const la = levelForXp(a);
    const lb = levelForXp(b);
    if (lb > la) skillLevels.push(`${SKILL_DEFS[sk].name} Lv.${la} → ${lb}`);
    else skillXp.push(`+${Math.floor(b - a).toLocaleString()} ${SKILL_DEFS[sk].name} XP`);
  });
  const newPets = (after.lifeSkills?.pets ?? []).filter((p) => !(before.lifeSkills?.pets ?? []).includes(p));
  newPets.forEach((p) => gains.unshift(`New spirit pet: ${SPIRIT_PETS.find((x) => x.id === p)?.name ?? p}!`));
  const newGear = (after.inventoryGear?.length ?? 0) - (before.inventoryGear?.length ?? 0);
  if (newGear > 0) gains.push(`+${newGear} new gear`);
  return {
    elapsedText,
    qiGained: Math.max(0, Math.floor(after.qi - before.qi)),
    stonesGained: Math.max(0, Math.floor(after.stones - before.stones)),
    finished,
    gains,
    combatSummary,
    arrivedAt:
      before.activeTravel && !after.activeTravel
        ? getLocationDisplayName(after.currentLocationId)
        : undefined,
    injuryHealed: (before.injuryUntil ?? 0) > before.lastTickAt && (before.injuryUntil ?? 0) <= now,
    skillLevels,
    skillXp,
    blessingsFaded:
      (before.lifeSkills?.activeBlessings?.length ?? 0) > 0 && (after.lifeSkills?.activeBlessings?.length ?? 0) === 0,
    readyHerbs: after.plots.filter((p) => p.crop && p.endTime <= now).length,
    readyMissions: (after.activeMissions ?? []).filter((m) => m.endTime <= now).length,
  };
}

export function hasAnythingToReport(s: AwaySummary): boolean {
  return (
    s.qiGained > 0 ||
    s.stonesGained > 0 ||
    s.finished.length > 0 ||
    s.gains.length > 0 ||
    s.skillLevels.length > 0 ||
    s.skillXp.length > 0 ||
    Boolean(s.combatSummary) ||
    Boolean(s.arrivedAt) ||
    s.readyHerbs > 0 ||
    s.readyMissions > 0
  );
}
