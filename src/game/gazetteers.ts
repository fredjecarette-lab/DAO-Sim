// Gazetteers (RuneScape's achievement diaries, owner Dec 2026): each of the fourteen regions keeps a gazetteer of three
// chapters, Novice, Adept and Master, written from what you have done there: its creatures slain, its gathering spots
// mastered, its gear worn, its guardian beaten, its talisman written. Completing a chapter is claimed with a seal: it
// gives Insight Lanterns and a lasting perk in that region.
import type { GameState } from "../types/game";
import { ZONES } from "../data/martial/zones";
import { gatheringInRegion } from "../data/regions";
import { REGION_SPECIALTIES } from "../data/regionSpecialties";
import { masteryLevel } from "../data/skills/xp";
import { combatGear, combatLevel, getMartial } from "./martialEngine";
import { grantLanterns } from "./lanterns";

export const GAZETTEER_TIERS = ["Novice", "Adept", "Master"] as const;
export type GazetteerTier = 0 | 1 | 2;

export interface GazetteerTask {
  id: string;
  text: string;
  /** Progress towards it: [have, need]. Done when have ≥ need. */
  progress: (state: GameState) => [number, number];
}

/** What each chapter gives on claiming, and the lasting perk it opens in its region. */
export const GAZETTEER_REWARD: Record<GazetteerTier, { insight?: number; great?: number; perk: string }> = {
  0: { insight: 1, perk: "+5% gathering speed at its spots" },
  1: { insight: 2, perk: "+10% hunting experience on its grounds" },
  2: { great: 1, perk: "Rare finds ×1.5 at its spots and +10% hunting spoils" },
};
export { GAZETTEER_GATHER_SPEED, GAZETTEER_HUNT_XP, GAZETTEER_RARE_MULT, GAZETTEER_SPOILS } from "./gazetteerPerks";

const kills = (state: GameState, zi: number) => {
  const k = getMartial(state).kills;
  const z = ZONES[zi];
  return z ? [...z.monsters, z.elite, z.boss].reduce((s, m) => s + (k[m.id] ?? 0), 0) : 0;
};
const spotsAt = (state: GameState, zi: number, level: number) =>
  gatheringInRegion(zi).filter((n) => masteryLevel(state.lifeSkills?.mastery?.[n.id] ?? 0) >= level && (level > 1 || (state.lifeSkills?.mastery?.[n.id] ?? 0) > 0)).length;
const setWorn = (state: GameState, zi: number) => combatGear(state).sets[zi] ?? 0;
const fmt = (n: number) => n.toLocaleString("en-GB");

/** The tasks of one chapter of a region's gazetteer. */
export function gazetteerTasks(zi: number, tier: GazetteerTier): GazetteerTask[] {
  const z = ZONES[zi];
  if (!z) return [];
  const spots = gatheringInRegion(zi).length;
  const set = z.gear?.setName ?? `${z.name} gear`;
  const start = 1 + 7 * zi;
  const spec = REGION_SPECIALTIES.find((s) => s.regionId === z.id);
  const t = (id: string, text: string, progress: GazetteerTask["progress"]): GazetteerTask => ({ id: `${z.id}:${tier}:${id}`, text, progress });
  if (tier === 0) {
    return [
      t("slay", `Slay ${fmt(100)} of its creatures`, (s) => [kills(s, zi), 100]),
      t("spots", `Work ${Math.min(3, spots)} of its gathering spots`, (s) => [spotsAt(s, zi, 1), Math.min(3, spots)]),
      t("level", `Reach Combat Lv.${start + 4}`, (s) => [combatLevel(s), start + 4]),
    ];
  }
  if (tier === 1) {
    return [
      t("elite", `Defeat its elite, ${z.elite.name}`, (s) => [Math.min(1, getMartial(s).kills[z.elite.id] ?? 0), 1]),
      t("mastery", `Mastery 5 at ${Math.min(3, spots)} of its gathering spots`, (s) => [spotsAt(s, zi, 5), Math.min(3, spots)]),
      t("set", `Wear 3 pieces of the ${set}`, (s) => [setWorn(s, zi), 3]),
      t("slay", `Slay ${fmt(400)} of its creatures`, (s) => [kills(s, zi), 400]),
    ];
  }
  return [
    t("guardian", `Defeat its guardian, ${z.boss.name}`, (s) => [getMartial(s).bossesDefeated.includes(z.id) ? 1 : 0, 1]),
    t("slay", `Slay ${fmt(1000)} of its creatures`, (s) => [kills(s, zi), 1000]),
    t("mastery", `Mastery 10 at ${Math.min(5, spots)} of its gathering spots`, (s) => [spotsAt(s, zi, 10), Math.min(5, spots)]),
    t("set", `Wear 6 pieces of the ${set}`, (s) => [setWorn(s, zi), 6]),
    ...(spec ? [t("specialty", `Scribe its talisman, the ${spec.name}`, (s: GameState) => [(s.specialtiesMade ?? []).includes(spec.key) ? 1 : 0, 1] as [number, number])] : []),
  ];
}

/** Where a task is done: on its grounds, at its gathering spots, or at the scribe's desk. */
export function taskPlace(task: GazetteerTask): "hunting" | "gathering" | "scribing" {
  const kind = task.id.split(":").pop();
  return kind === "spots" || kind === "mastery" ? "gathering" : kind === "specialty" ? "scribing" : "hunting";
}

export const taskDone = (state: GameState, task: GazetteerTask) => {
  const [have, need] = task.progress(state);
  return have >= need;
};

/** Chapters claimed in a region (0–3). */
export const gazetteerClaimed = (state: GameState, zi: number) => state.gazetteers?.[ZONES[zi]?.id ?? ""] ?? 0;

/** The chapter you are writing (null once all three are sealed). */
export function gazetteerNext(state: GameState, zi: number): GazetteerTier | null {
  const c = gazetteerClaimed(state, zi);
  return c >= 3 ? null : (c as GazetteerTier);
}

/** Is the chapter you are writing complete and waiting for its seal? */
export function gazetteerReady(state: GameState, zi: number): boolean {
  const next = gazetteerNext(state, zi);
  return next !== null && gazetteerTasks(zi, next).every((t) => taskDone(state, t));
}

/** Seal the chapter: lanterns now, the perk from now on. */
export function claimGazetteer(state: GameState, zi: number): GameState | null {
  const next = gazetteerNext(state, zi);
  if (next === null || !gazetteerReady(state, zi)) return null;
  const z = ZONES[zi];
  const r = GAZETTEER_REWARD[next];
  const sealed: GameState = {
    ...state,
    gazetteers: { ...state.gazetteers, [z.id]: next + 1 },
    log: [`Day ${state.day}: Sealed the ${GAZETTEER_TIERS[next]} chapter of the ${z.name} gazetteer.`, ...state.log].slice(0, 30),
  };
  return grantLanterns(sealed, { insight: r.insight, great: r.great });
}

/** How many regions have a chapter waiting for its seal (a badge on the hunt). */
export const gazetteersReady = (state: GameState) => ZONES.reduce((n, _z, zi) => n + (gazetteerReady(state, zi) ? 1 : 0), 0);

// The perks the engines read live in game/gazetteerPerks.ts (no engine imports, so bonuses can use them).
export { gazetteerGatherSpeed, gazetteerHuntXp, gazetteerRareMult, gazetteerSpoils } from "./gazetteerPerks";
