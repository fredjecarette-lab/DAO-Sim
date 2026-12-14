// "While you were away" summary: compares the save before and after offline progress.

import { GameState, CropKey, PillKey, ResourceKey, ScrollKey } from "../types/game";
import { CROPS, PILLS } from "./gameData";
import { RESOURCES, SCROLL_RECIPES } from "./craftingData";
import { getLocationDisplayName } from "./worldData";
import { getDish } from "./skills/recipes";
import { SKILL_DEFS, SKILL_ORDER } from "./skills/skillDefs";
import { SPIRIT_PETS } from "./skills/milestones";
import { levelForXp } from "./skills/xp";
import { layerLabel, layerOf } from "./cultivation/layers";
import { parseAcupoint } from "./cultivation/meridians";

export interface AwaySummary {
  elapsedText: string;
  /** Set when the time away ran past the offline cap (only this many hours counted). */
  capHours?: number;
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
  /** Phase 8: layers, seclusion result, acupoints, toxicity. */
  cultivation?: string[];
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
  // Phase 9: the hunt.
  const bt = before.martial?.totals;
  const at = after.martial?.totals;
  if (bt && at && at.kills > bt.kills) {
    const eaten = at.foodEaten - bt.foodEaten;
    gains.unshift(`Hunted: ${(at.kills - bt.kills).toLocaleString()} creatures slain${eaten > 0 ? `, ${eaten} dishes eaten` : ""}`);
  }
  if (bt && at && at.deaths > bt.deaths) gains.unshift("Fell back from the hunt: out of food. Cook more or hunt something easier.");
  // The Spirit Walk, walked while away (game/walkEngine.ts).
  const walked = (after.spiritWalkSteps ?? 0) - (before.spiritWalkSteps ?? 0);
  if (walked > 0) {
    const waiting = (after.walkQueue?.length ?? 0) + (after.activeWalkEvent ? 1 : 0);
    const reached = Object.entries(after.walkFinds?.journeys ?? {}).filter(([z, n]) => n > (before.walkFinds?.journeys?.[z] ?? 0)).length;
    gains.unshift(
      `Walked ${walked.toLocaleString()} li${reached ? " and reached the road’s end" : ""}${waiting ? `, ${waiting} waiting on the road` : ""}`
    );
  }
  const newGear = (after.inventoryGear?.length ?? 0) - (before.inventoryGear?.length ?? 0);
  if (newGear > 0) gains.push(`+${newGear} new gear`);
  // Phase 8: cultivation lines.
  const cultivation: string[] = [];
  const bc = before.cultivation;
  const ac = after.cultivation;
  if (bc && ac) {
    const lb = layerOf(before.realmIndex, before.qi);
    const la = layerOf(after.realmIndex, after.qi);
    if (after.realmIndex === before.realmIndex && la > lb) cultivation.push(`Cultivation rose to ${layerLabel(la)} (+${la - lb} layer${la - lb > 1 ? "s" : ""})`);
    const sr = ac.lastSeclusion;
    if (sr && sr.endedAt > before.lastTickAt && sr !== bc.lastSeclusion) {
      cultivation.push(
        sr.deviated
          ? `Seclusion broke after ${sr.spentHours}h: Qi deviation, lost ${sr.qiLost.toLocaleString()} Qi and injured`
          : `Emerged from ${sr.hours}h seclusion: +${sr.qiGained.toLocaleString()} bonus Qi${sr.guardName ? ` (${sr.guardName} kept watch)` : ""}`
      );
    } else if (ac.seclusion) {
      cultivation.push(`Still in seclusion: +${Math.floor(ac.seclusion.bonusQi).toLocaleString()} bonus Qi so far`);
    }
    ac.acupoints
      .filter((id) => !bc.acupoints.includes(id))
      .forEach((id) => {
        const p = parseAcupoint(id);
        if (p) cultivation.push(`Opened the ${p.channel.acupoints[p.index]} acupoint (${p.channel.name})`);
      });
    if (bc.toxicity >= 1 && ac.toxicity < bc.toxicity - 1) cultivation.push(`Pill toxicity eased ${Math.round(bc.toxicity)} → ${Math.round(ac.toxicity)}`);
    if (ac.reserve > bc.reserve + 1) cultivation.push(`Dantian reserve +${Math.floor(ac.reserve - bc.reserve).toLocaleString()} Qi`);
  }
  return {
    elapsedText,
    cultivation,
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
    (s.cultivation?.length ?? 0) > 0 ||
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
