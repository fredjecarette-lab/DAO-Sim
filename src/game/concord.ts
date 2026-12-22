// The Concord of Thrones (data/concord): the ten realm maidens meeting as one court around the Sovereign. A summit
// brings the members of a scene together: it waits for their bonds (each realm's stage), for the scene before it
// (a couple's spark before their courting, their courting before the kiss), and costs each member realm some of her
// favour; one summit at a time, then the court rests. Seen once, a scene stays in the hall to read again, warms the
// members (more the one your answer won), adds to the Concord's weight (a small lasting bonus) and, for a couple
// sealed or the whole court, an annal of the reign. Saves keep loading: `GameState.concord` is optional.

import type { DomainStage } from "../types/companionStory";
import type { GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import { CONCORD_SCENES, CONCORD_COUPLES } from "../data/concord";
import type { ConcordSceneDef } from "../data/concord/types";
import { domainStage, stageAtLeast } from "../data/domains";
import { realmHallOf } from "../data/realmHalls";
import { computeRomanceStage } from "../data/gameData";
import { appendLog, clampStat } from "./engine";
import { journal } from "./bookJournal";

export interface ConcordState {
  /** Scenes seen, in the order they were. */
  seen: string[];
  /** When the last summit was held (real ms): the court rests after it. */
  at?: number;
  /** The answer given in each scene. */
  answers?: Record<string, number>;
}

/** The ten, in their order round the hall. */
export const CONCORD_ORDER = ["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"] as const;

export const CONCORD_TUNING = {
  /** Favour each member realm gives to host a summit (a court scene asks less of each). */
  favour: { duo: 30, bath: 35, couple: 30, trio: 30, court: 20 } as Record<ConcordSceneDef["kind"], number>,
  /** The court rests this long after a summit. */
  restMs: 8 * 3_600_000,
  /** What a first summit does for each member's bond, and the extra for the one your answer won. */
  affection: 4,
  trust: 3,
  warmed: 3,
  /** The Concord's weight per scene, and its lasting bonus per point of weight. */
  weight: { duo: 1, bath: 1, couple: 1, kiss: 2, trio: 2, court: 3 },
  perWeight: 0.002,
  /** Ties seen before the first banquet. */
  banquetTies: 5,
};

/** The Concord's names for its weight, from a first summit to the court complete. */
export const CONCORD_RANKS = [
  { at: 1, title: "Two Thrones Met" },
  { at: 8, title: "Host of Thrones" },
  { at: 20, title: "Keeper of the Concord" },
  { at: 35, title: "Heart of the Ten" },
  { at: 55, title: "Sovereign of Ten Thrones" },
] as const;

export const concordState = (state: Pick<GameState, "concord">): ConcordState => state.concord ?? { seen: [] };
export const concordSeen = (state: Pick<GameState, "concord">, id: string) => concordState(state).seen.includes(id);
export const concordScene = (id: string) => CONCORD_SCENES.find((s) => s.id === id);

export const maidenRealm = (companionId: string) => realmHallOf(companionId)?.realmId;
export function maidenStage(state: GameState, companionId: string): DomainStage | null {
  const realmId = maidenRealm(companionId);
  return realmId ? domainStage(state, realmId) : null;
}

/** A tie: two members, not the whole court. */
const isTie = (s: ConcordSceneDef) => s.kind === "duo" || s.kind === "bath" || s.kind === "couple";
const isKiss = (s: ConcordSceneDef) => s.id.startsWith("kiss_");
export const weightOf = (s: ConcordSceneDef) => (isKiss(s) ? CONCORD_TUNING.weight.kiss : CONCORD_TUNING.weight[s.kind]);

/** The bond every member needs, and the scenes that must come first. */
export function sceneNeeds(s: ConcordSceneDef): { stage: DomainStage; after: string[] } {
  if (s.kind === "duo") return { stage: "sworn", after: [] };
  // A bath shared by a pair who also have a summit waits for it (Yun Xi and Leng Shuang meet first on her terraces);
  // a trio holding one of the couples waits for that couple's spark (it shows them already drawn to each other).
  if (s.kind === "bath") {
    const duo = `duo_${s.members.join("_")}`;
    return { stage: "pact", after: concordScene(duo) ? [duo] : [] };
  }
  if (s.kind === "trio") {
    const sparks = CONCORD_COUPLES.filter((c) => c.every((id) => s.members.includes(id))).map((c) => `couple_${c.join("_")}_1`);
    return { stage: "pact", after: sparks };
  }
  if (s.kind === "couple") {
    const pair = s.members.join("_");
    if (s.id.endsWith("_1")) return { stage: "sworn", after: [] };
    if (s.id.endsWith("_2")) return { stage: "pact", after: [`couple_${pair}_1`] };
    return { stage: "pact", after: [`couple_${pair}_2`] };
  }
  // The court: the banquet when all ten are sworn and five ties are made; the oath before your throne once every
  // couple is together; the portrait after it once all ten are past the pact; the last when all ten are wed.
  if (s.id === "banquet") return { stage: "sworn", after: [] };
  if (s.id === "throne") return { stage: "sworn", after: ["banquet", ...CONCORD_COUPLES.map((c) => `kiss_${c.join("_")}`)] };
  if (s.id === "huddle") return { stage: "pact", after: ["throne"] };
  return { stage: "wed", after: ["huddle"] };
}

export type ConcordBlock =
  | { k: "stage"; stage: DomainStage; who: string[] }
  | { k: "after"; ids: string[] }
  | { k: "ties"; need: number; have: number }
  | { k: "favour"; who: string[]; each: number }
  | { k: "rest"; ms: number };

export const tiesMade = (state: GameState) => concordState(state).seen.filter((id) => { const s = concordScene(id); return s && isTie(s); }).length;

/** Why a scene can't be held yet (the first reason), or null. Story gates first, then the favour and the rest. */
export function concordBlock(state: GameState, s: ConcordSceneDef, now = Date.now()): ConcordBlock | null {
  const need = sceneNeeds(s);
  const short = s.members.filter((id) => !stageAtLeast(maidenStage(state, id), need.stage));
  if (short.length) return { k: "stage", stage: need.stage, who: short };
  const missing = need.after.filter((id) => !concordSeen(state, id));
  if (missing.length) return { k: "after", ids: missing };
  if (s.id === "banquet" && tiesMade(state) < CONCORD_TUNING.banquetTies) return { k: "ties", need: CONCORD_TUNING.banquetTies, have: tiesMade(state) };
  if (concordSeen(state, s.id)) return null;
  const each = CONCORD_TUNING.favour[s.kind];
  const poor = s.members.filter((id) => (state.domainCourts?.[maidenRealm(id) ?? ""]?.favour ?? 0) < each);
  if (poor.length) return { k: "favour", who: poor, each };
  const rest = concordRestLeft(state, now);
  if (rest > 0) return { k: "rest", ms: rest };
  return null;
}

export function concordRestLeft(state: GameState, now = Date.now()): number {
  const at = concordState(state).at;
  return at ? Math.max(0, at + CONCORD_TUNING.restMs - now) : 0;
}

/** The hall opens once two maidens are sworn to you. */
export function concordOpen(state: GameState): boolean {
  return CONCORD_ORDER.filter((id) => stageAtLeast(maidenStage(state, id), "sworn")).length >= 2;
}

/** Scenes ready to hold now, never seen. */
export function concordReady(state: GameState, now = Date.now()): ConcordSceneDef[] {
  return CONCORD_SCENES.filter((s) => !concordSeen(state, s.id) && !concordBlock(state, s, now));
}

/** Scenes whose story gates are met (bonds and earlier scenes), whether or not favour and rest allow them yet. */
export function concordWithinReach(state: GameState): ConcordSceneDef[] {
  return CONCORD_SCENES.filter((s) => {
    if (concordSeen(state, s.id)) return false;
    const b = concordBlock(state, s, 0);
    return !b || b.k === "favour" || b.k === "rest";
  });
}

export function concordWeight(state: GameState): number {
  return concordState(state).seen.reduce((sum, id) => {
    const s = concordScene(id);
    return sum + (s ? weightOf(s) : 0);
  }, 0);
}
export const CONCORD_MAX_WEIGHT = CONCORD_SCENES.reduce((sum, s) => sum + weightOf(s), 0);

export function concordRank(state: GameState): { title: string; at: number } | null {
  const w = concordWeight(state);
  return [...CONCORD_RANKS].reverse().find((r) => w >= r.at) ?? null;
}

/** The Concord's lasting bonus (collectLifeBonuses). */
export function concordEffects(state: GameState): BuffEffects | undefined {
  const w = concordWeight(state);
  if (!w) return undefined;
  const b = w * CONCORD_TUNING.perWeight;
  return { qiMult: b, skillXp: b, powerMult: b };
}

/** Couples whose kiss has been shared. */
export const couplesSealed = (state: GameState) => CONCORD_COUPLES.filter((c) => concordSeen(state, `kiss_${c.join("_")}`));
/** A maiden's partner in the Concord, once sealed. */
export function partnerOf(state: GameState, companionId: string): string | undefined {
  const c = couplesSealed(state).find((p) => p.includes(companionId));
  return c?.find((id) => id !== companionId);
}
/** Has she met another throne in the Concord yet (her playful portrait in her hall). */
export const concordMet = (state: GameState, companionId: string) =>
  concordState(state).seen.some((id) => concordScene(id)?.members.includes(companionId));

/**
 * Hold a summit (first time: costs favour, warms the members, rests the court) or read a scene again (free).
 * `answer` is the index of the answer given (first time only).
 */
export function holdSummit(state: GameState, sceneId: string, answer?: number, now = Date.now()): GameState | null {
  const s = concordScene(sceneId);
  if (!s) return null;
  if (concordSeen(state, sceneId)) return state;
  if (concordBlock(state, s, now)) return null;
  const T = CONCORD_TUNING;
  const each = T.favour[s.kind];
  const courts = { ...(state.domainCourts ?? {}) };
  for (const id of s.members) {
    const realmId = maidenRealm(id);
    if (!realmId) continue;
    const p = courts[realmId] ?? {};
    courts[realmId] = { ...p, favour: Math.max(0, (p.favour ?? 0) - each) };
  }
  const warmed = answer !== undefined ? s.answers[answer]?.warms : undefined;
  const prev = concordState(state);
  let next: GameState = {
    ...state,
    domainCourts: courts,
    companions: state.companions.map((c) => {
      if (!s.members.includes(c.id)) return c;
      const extra = c.id === warmed ? T.warmed : 0;
      const up = { ...c, affection: clampStat(c.affection + T.affection + extra), trust: clampStat(c.trust + T.trust) };
      up.romanceStage = computeRomanceStage(up);
      return up;
    }),
    concord: {
      seen: [...prev.seen, sceneId],
      at: now,
      answers: answer !== undefined ? { ...(prev.answers ?? {}), [sceneId]: answer } : prev.answers,
    },
    log: appendLog(state.log, state.day, `The Concord: ${s.title}.`),
  };
  for (const id of s.members) next = journal(next, id, { k: "concord", id: sceneId, answer, at: now });
  return next;
}
