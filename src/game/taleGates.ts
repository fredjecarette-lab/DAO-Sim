// How late a chapter of a companion's tale opens, as one comparable number (owner's save, Dec 2026: Wan'er's
// Tale II and Lin Yue's Tale III asked for talismans written many levels after the rest of their tales).
// Every step asks the same Affection and Trust for its chapter; what spreads them apart is the items. A step's
// gate is the craft level its hardest item needs, a realm counting as seven levels (gathering tier n opens at
// Lv.7n with realm n, the hunting ground of realm n likewise). A talisman or pill also waits on its hall, so each
// hall level it needs adds seven (Wan'er's Blood Seal: Scribing 7 and the Talisman Workshop at Lv.2 = 21).
// Used by the engine tests' evenness check.
import type { CompanionBondStepDef, ResourceKey } from "../types/game";
import { GATHERING_NODES, SCROLL_RECIPES } from "../data/craftingData";
import { PILLS } from "../data/gameData";
import { ZONES } from "../data/martial/zones";
import { EXPEDITIONS } from "../data/expeditions";
import { CROP_DEFS } from "../data/skills/farming";
import { NEW_RESOURCES } from "../data/skills/items";

/** Levels per realm or gathering tier. */
const PER_TIER = 7;

export interface TaleGate {
  /** Craft level (or realm × 7) the step's hardest item needs. */
  level: number;
  /** The item that sets it ("thunderWard"). */
  hardest: string;
}

const memo = new Map<string, number>();

/** The earliest level at which a material can be had reliably (gathered, hunted or brought back from an expedition). */
export function resourceGateLevel(key: string): number {
  const hit = memo.get(key);
  if (hit !== undefined) return hit;
  let best = Infinity;
  for (const n of GATHERING_NODES) {
    const yields = n.primaryDrop.key === key || n.bonusDrop?.key === key || n.extraDrops?.some((d) => (d as { key?: string }).key === key);
    if (yields) best = Math.min(best, Math.max(n.reqLevel, PER_TIER * (n.reqRealm ?? 0)));
  }
  ZONES.forEach((z) => {
    // Creature drops (a guardian's rare drop still comes back each time it rises).
    if ([...z.monsters, z.elite, z.boss].some((m) => m.drops?.some((d) => d.key === key))) best = Math.min(best, PER_TIER * z.realmIndex);
  });
  for (const e of EXPEDITIONS) if (e.loot.some((l) => l.key === key)) best = Math.min(best, PER_TIER * e.minRealm);
  // Only a rare find (about one gathering action in two thousand): treat it as three tiers past its own.
  if (best === Infinity) best = PER_TIER * ((NEW_RESOURCES as Record<string, { tier?: number }>)[key]?.tier ?? 6) + 3 * PER_TIER;
  memo.set(key, best);
  return best;
}

function scrollGateLevel(key: string): number {
  const s = SCROLL_RECIPES.find((r) => r.key === key);
  if (!s) return 99;
  const mats = Object.keys(s.materials ?? {}).map(resourceGateLevel);
  return Math.max((s.reqSkillLevel ?? 1) + PER_TIER * (s.minWorkshopLevel ?? 0), ...mats);
}

function pillGateLevel(key: string): number {
  const p = PILLS.find((x) => x.key === key);
  return p ? p.reqSkillLevel + PER_TIER * p.minAlchemyLevel : 1;
}

/** The step's gate: the hardest item it asks for. */
export function taleStepGate(step: CompanionBondStepDef): TaleGate {
  let g: TaleGate = { level: 1, hardest: "" };
  const bump = (level: number, what: string) => {
    if (level > g.level) g = { level, hardest: what };
  };
  for (const k of Object.keys(step.reqResources ?? {}) as ResourceKey[]) bump(resourceGateLevel(k), k);
  for (const k of Object.keys(step.reqScrolls ?? {})) bump(scrollGateLevel(k), k);
  for (const k of Object.keys(step.reqHerbs ?? {}) as (keyof typeof CROP_DEFS)[]) bump(Math.max(1, CROP_DEFS[k]?.reqLevel ?? 1), k);
  if (step.reqPills) bump(pillGateLevel("qiPill"), "qiPill");
  if (step.reqIncense) bump(pillGateLevel("lotusIncense"), "lotusIncense");
  return g;
}

/** Companions join in bands of story chapters; a tale's gates are compared with the tales of its band. */
export function taleBand(storyChapter: number): number {
  return storyChapter <= 3 ? 0 : storyChapter <= 6 ? 1 : storyChapter <= 9 ? 2 : 3;
}
