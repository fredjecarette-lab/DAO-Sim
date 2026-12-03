// Working side by side (owner, Dec 2026: the RuneScape grind turned into dates and brotherhood). Ask one companion to
// work beside you and every craft goes a little faster (+3% XP); at their favoured craft much more (+10%), and the
// hours you share there add up: a little bond each hour (up to 3 a day), a scene after two hours together and
// another after ten, and then a keepsake the two of you make, kept in the Collection Log (+2% XP at that craft for
// good). Content: data/companions/workTogether*.ts. Time is counted in stepLifeSkills (offline too); the scenes
// are pending moments (MomentDialog), resolved by resolveMoment (game/gatheringLore.ts).

import type { GameState, IdleSkillId } from "../types/game";
import { WORK_TOGETHER, type WorkTogetherDef } from "../data/companions/workTogether";
import { GATHERING_NODES } from "../data/craftingData";
import type { JobStation } from "../data/timedActions";
import { recordFinds } from "./collectionLog";

/** The crafts a companion can work beside you at. */
export const WORK_CRAFTS: IdleSkillId[] = ["mining", "logging", "foraging", "hunting", "fishing", "farming", "alchemy", "forging", "scribing", "cooking"];
const IS_WORK_CRAFT = new Set<IdleSkillId>(WORK_CRAFTS);

export const WORK_TUNING = {
  /** XP at their favoured craft while they work beside you. */
  favouredXp: 0.1,
  /** XP at any other craft while they work beside you. */
  otherXp: 0.03,
  /** XP for good at a craft, per keepsake made at it. */
  keepsakeXp: 0.02,
  /** Bond for each hour together at their craft, and the most a day. */
  bondPerHour: 1,
  bondPerDay: 3,
  /** Hours together at their craft before each scene. */
  scenesAt: [2, 10] as const,
  /** Bond each scene brings. */
  sceneBond: 3,
};

const HOUR = 3_600_000;

export interface WorkState {
  /** The companion working beside you. */
  mate?: string;
  /** Companion id → time spent together at their favoured craft (ms). */
  hours?: Record<string, number>;
  /** Companion id → whole hours together already paid in bond. */
  paid?: Record<string, number>;
  /** Bond from shared hours today (capped). */
  day?: { key: string; gained: number };
  /** Companion id → scenes already played (0, 1 or 2). */
  scenes?: Record<string, number>;
}

export const getWork = (state: GameState): WorkState => state.lifeSkills?.work ?? {};

export const workDef = (companionId: string | undefined): WorkTogetherDef | undefined => (companionId ? WORK_TOGETHER[companionId] : undefined);

/** The companion working beside you (only one who has joined you). */
export function workmate(state: GameState) {
  const id = getWork(state).mate;
  return id ? state.companions.find((c) => c.id === id && c.recruited) : undefined;
}

/** Companions whose favoured craft this is, by craft. */
const BY_CRAFT = new Map<IdleSkillId, string[]>();
for (const [id, d] of Object.entries(WORK_TOGETHER)) BY_CRAFT.set(d.craft, [...(BY_CRAFT.get(d.craft) ?? []), id]);
export const companionsFavouring = (skill: IdleSkillId): string[] => BY_CRAFT.get(skill) ?? [];

export const keepsakeSlotId = (companionId: string) => `joint:${companionId}`;

/** XP a craft gains from the companion beside you and from keepsakes made at it (skillOwnXpBonus). */
export function workXpBonus(state: GameState, skill: IdleSkillId): number {
  if (!IS_WORK_CRAFT.has(skill)) return 0;
  let bonus = 0;
  const mate = getWork(state).mate;
  if (mate && state.companions.some((c) => c.id === mate && c.recruited)) {
    bonus += WORK_TOGETHER[mate]?.craft === skill ? WORK_TUNING.favouredXp : WORK_TUNING.otherXp;
  }
  const got = state.collection?.got;
  if (got) for (const id of companionsFavouring(skill)) if (got[keepsakeSlotId(id)] > 0) bonus += WORK_TUNING.keepsakeXp;
  return bonus;
}

const STATION_OF: Partial<Record<IdleSkillId, JobStation>> = { alchemy: "alchemy", forging: "forge", scribing: "scribe", cooking: "cooking" };

/** How much of the last `elapsedMs` this craft was being worked (your gathering, a station's jobs, a growing plot). */
export function craftWorkedMs(state: GameState, skill: IdleSkillId, elapsedMs: number, now: number): number {
  const from = now - elapsedMs;
  const overlap = (a: number, b: number) => Math.max(0, Math.min(b, now) - Math.max(a, from));
  const station = STATION_OF[skill];
  if (station) {
    let ms = 0;
    for (const j of state.jobs ?? []) if (j.station === station) ms += overlap(j.startedAt, j.endsAt);
    return Math.min(elapsedMs, ms);
  }
  if (skill === "farming") {
    let end = 0;
    for (const p of state.plots ?? []) if (p.crop) end = Math.max(end, p.endTime);
    return overlap(from, end);
  }
  const t = state.activeTask;
  if (t?.kind !== "gather") return 0;
  return GATHERING_NODES.find((n) => n.id === t.nodeId)?.skill === skill ? elapsedMs : 0;
}

/** Whether a craft is being worked right now. */
export const craftWorkedNow = (state: GameState, skill: IdleSkillId, now = Date.now()) => craftWorkedMs(state, skill, 1000, now) > 0;

const dayKey = (now: number) => {
  const d = new Date(now);
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
};

/** Counts the time you and the companion beside you spend at their craft: bond by the hour, then the scenes. */
export function stepWorkTogether(state: GameState, elapsedMs: number, now: number): GameState {
  const w = getWork(state);
  const comp = workmate(state);
  const def = workDef(comp?.id);
  if (!comp || !def || elapsedMs <= 0) return state;
  const ms = craftWorkedMs(state, def.craft, elapsedMs, now);
  if (ms <= 0) return state;
  const id = comp.id;
  const total = (w.hours?.[id] ?? 0) + ms;
  const next: WorkState = { ...w, hours: { ...w.hours, [id]: total } };
  let companions = state.companions;

  const whole = Math.floor(total / HOUR);
  const paid = w.paid?.[id] ?? 0;
  if (whole > paid) {
    const key = dayKey(now);
    const today = w.day?.key === key ? w.day.gained : 0;
    const give = Math.max(0, Math.min((whole - paid) * WORK_TUNING.bondPerHour, WORK_TUNING.bondPerDay - today));
    next.paid = { ...w.paid, [id]: whole };
    next.day = { key, gained: today + give };
    if (give > 0) companions = companions.map((c) => (c.id === id ? { ...c, affection: Math.min(100, c.affection + give) } : c));
  }

  let pendingMoment = state.pendingMoment;
  const seen = w.scenes?.[id] ?? 0;
  const at = WORK_TUNING.scenesAt[seen];
  if (at !== undefined && total >= at * HOUR && !pendingMoment) {
    pendingMoment = { kind: "work", companionId: id, index: seen };
    next.scenes = { ...w.scenes, [id]: seen + 1 };
  }
  return { ...state, companions, pendingMoment, lifeSkills: { ...state.lifeSkills, work: next } };
}

/** Ask a companion to work beside you (null: work alone). */
export function setWorkmate(state: GameState, companionId: string | null): GameState {
  const w = getWork(state);
  if ((w.mate ?? null) === companionId) return state;
  if (companionId && !state.companions.some((c) => c.id === companionId && c.recruited)) return state;
  return { ...state, lifeSkills: { ...state.lifeSkills, work: { ...w, mate: companionId ?? undefined } } };
}

/** Hours together at their craft, and what comes next. */
export function workProgress(state: GameState, companionId: string): { hours: number; scenes: number; nextAt: number | null } {
  const w = getWork(state);
  const hours = (w.hours?.[companionId] ?? 0) / HOUR;
  const scenes = w.scenes?.[companionId] ?? 0;
  return { hours, scenes, nextAt: WORK_TUNING.scenesAt[scenes] ?? null };
}

/** Close a work scene: a little bond, and after the second the keepsake you made together goes in the log. */
export function resolveWorkScene(state: GameState, companionId: string, index: number, now = Date.now()): GameState {
  const def = workDef(companionId);
  const comp = state.companions.find((c) => c.id === companionId);
  if (!def || !comp) return state;
  let next: GameState = {
    ...state,
    companions: state.companions.map((c) => (c.id === companionId ? { ...c, affection: Math.min(100, c.affection + WORK_TUNING.sceneBond) } : c)),
    log: [`Day ${state.day}: ${def.scenes[index]?.title ?? "Side by side"}, with ${comp.name}.`, ...(state.log ?? [])].slice(0, 30),
  };
  if (index >= 1) {
    const slot = keepsakeSlotId(companionId);
    const r = recordFinds(next, [slot], now, { companionId });
    next = r.state;
    // The scene has just shown it: no second card for the keepsake.
    const c = next.collection;
    if (c?.finds) next = { ...next, collection: { ...c, finds: c.finds.map((f) => (f.id === slot ? { ...f, shown: true, line: def.keepsake.line } : f)) } };
  }
  return next;
}
