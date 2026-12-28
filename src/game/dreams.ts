// "Her dream" (data/dreams): the life after max affection. Once her tale is told and the five bond scenes are
// shared (a realm wedding counts as all five), she tells you what she wants to build with you. Five chapters follow,
// each asking something real of you (the amounts come from your realm, so the dream keeps pace with the game) and
// each at least `restHours` of real time after the last. When the fifth is done the dream comes true: a celebration
// scene with its own painting and a lasting gift to the sect. Everyday beats and messages unlock as it grows.

import { withBond } from "./bond";
import type { Companion, GameState, ResourceKey } from "../types/game";
import type { CompanionMoment } from "../types/companionStory";
import type { Dream, DreamNeed } from "../data/dreams/types";
import { DREAMS, dreamFlag } from "../data/dreams";
import { RESOURCE_LIST } from "../data/craftingData";
import { getDomainCourtByCompanion } from "../data/domains";
import { personalize } from "./playerName";

export interface DreamProgress {
  /** When she told you (the dream has begun). */
  told?: number;
  /** Chapters done, 0–5. */
  step: number;
  /** When the last chapter was done (or the dream told). */
  at?: number;
  /** Your realm when the current chapter opened (a `realm` need asks for the next one). */
  realmAt?: number;
  /** When it came true. */
  done?: number;
}

export const DREAM_TUNING = {
  /** Real hours between chapters: one per daily session (20, not 24, so tomorrow's session a little earlier
   *  still finds it). The wait starts when a chapter is done, so leaving her dream alone pauses it. */
  restHours: 20,
  /** Spirit Stones: base × (realm + 1) × (1 + chapter × 0.5). */
  stonesBase: 1200,
  /** Each of the two materials: base + chapter × perStep. */
  materialsBase: 6,
  materialsPerStep: 3,
  /** Building level: base + chapter × perStep, at most cap. */
  buildingBase: 3,
  buildingPerStep: 2,
  buildingCap: 10,
  /** A dream never asks for a realm past the story's last. */
  lastRealm: 13,
  /** The lasting gifts of a dream come true. */
  boon: { qi: 0.04, power: 0.03, gather: 0.04 },
  /** Affection and trust when a chapter is done. */
  stepAffection: 2,
  stepTrust: 2,
};

const HOUR = 3600 * 1000;
const DAY = 24 * HOUR;

export const getDream = (id: string): Dream | undefined => DREAMS[id];
export const dreamProgress = (state: GameState, id: string): DreamProgress => state.dreams?.[id] ?? { step: 0 };

/** Bond scenes shared (a wedding in her realm counts as all five). */
function bondScenes(state: GameState, c: Companion) {
  const wedInRealm = state.storyFlags.includes(`wed_${c.id}`) && Boolean(getDomainCourtByCompanion(c.id));
  return wedInRealm ? 5 : c.completedMilestones?.length ?? 0;
}

/** Wed to you: Principal Consort, consort, or in her own realm. */
export const isWedTo = (state: GameState, id: string) => state.storyFlags.includes(`wed_${id}`) || state.storyFlags.includes(`consort_${id}`);

/** Her dream can begin: her tale is told and the bond is whole. */
export function dreamReady(state: GameState, c: Companion): boolean {
  return Boolean(DREAMS[c.id]) && c.recruited && state.storyFlags.includes(`bond_${c.id}_complete`) && bondScenes(state, c) >= 5;
}

/** What is still in the way of her dream beginning (for the companion page), or null when it can begin. */
export function dreamLockHint(state: GameState, c: Companion): string | null {
  if (!DREAMS[c.id]) return null;
  if (!state.storyFlags.includes(`bond_${c.id}_complete`)) return "once her tale is told";
  const n = bondScenes(state, c);
  if (n < 5) return `after the fifth bond scene (${n}/5)`;
  return null;
}

const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
};

export interface NeedCheck {
  kind: DreamNeed["kind"];
  stones?: number;
  resources?: { key: ResourceKey; name: string; n: number }[];
  building?: { id: string; level: number };
  realm?: number;
  realmId?: string;
  /** Each requirement with whether it is met (the UI makes chips from these). */
  parts: { label: string; met: boolean }[];
  ok: boolean;
  /** Real ms until the chapter may be done (0 = now). */
  waitMs: number;
}

/** The concrete requirement of chapter `i` (0-based) for this player now. */
export function dreamNeed(
  state: GameState,
  id: string,
  i: number,
  now = Date.now(),
  buildingNames: Record<string, string> = {},
  realmNames: string[] = [],
): NeedCheck | null {
  const d = DREAMS[id];
  const step = d?.steps[i];
  if (!d || !step) return null;
  const p = dreamProgress(state, id);
  const T = DREAM_TUNING;
  const r = Math.max(0, state.realmIndex);
  const parts: NeedCheck["parts"] = [];
  const out: NeedCheck = { kind: step.need.kind, parts, ok: false, waitMs: 0 };
  const need = step.need;
  if (need.kind === "stones") {
    out.stones = Math.round((T.stonesBase * (r + 1) * (1 + i * 0.5)) / 100) * 100;
    parts.push({ label: `${out.stones.toLocaleString()} Stones`, met: state.stones >= out.stones });
  } else if (need.kind === "materials") {
    const maxTier = Math.min(8, Math.max(1, 1 + Math.floor(r * 0.6)));
    const all = RESOURCE_LIST.filter((x) => x.category === need.category);
    // A category that only starts at a high tier (Treasure) asks for its lowest tier instead of nothing.
    const lowest = Math.min(...all.map((x) => x.tier));
    const ofCat = all.filter((x) => x.tier <= Math.max(maxTier, lowest));
    let pool = ofCat.filter((x) => x.tier >= maxTier - 2);
    if (pool.length < 2) pool = [...ofCat].sort((a, b) => b.tier - a.tier).slice(0, 4);
    pool = [...pool].sort((a, b) => a.key.localeCompare(b.key));
    const h = hash(`${id}:${i}`);
    const picks = pool.length <= 2 ? pool : [pool[h % pool.length], pool[(h % pool.length + 1 + ((h >>> 8) % (pool.length - 1))) % pool.length]];
    const n = T.materialsBase + i * T.materialsPerStep;
    out.resources = picks.map((x) => ({ key: x.key, name: x.name, n }));
    for (const m of out.resources) parts.push({ label: `${m.n} ${m.name}`, met: (state.resources[m.key] ?? 0) >= m.n });
  } else if (need.kind === "building") {
    const level = Math.min(T.buildingCap, T.buildingBase + i * T.buildingPerStep);
    out.building = { id: need.id, level };
    const have = state.buildings?.[need.id] ?? 0;
    parts.push({ label: `${buildingNames[need.id] ?? need.id} Lv.${level}`, met: have >= level });
  } else if (need.kind === "realm") {
    out.realm = Math.min(T.lastRealm, (p.realmAt ?? r) + 1);
    parts.push({ label: realmNames[out.realm] ?? `Realm ${out.realm + 1}`, met: r >= out.realm });
  } else if (need.kind === "court") {
    const court = getDomainCourtByCompanion(id);
    out.realmId = court?.realmId;
    parts.push({ label: court ? `At ${court.courtName}` : "At her court", met: Boolean(court) && state.currentLocationId === court?.realmId });
  }
  if (i > 0 && p.at) out.waitMs = Math.max(0, p.at + T.restHours * HOUR - now);
  out.ok = parts.every((x) => x.met) && out.waitMs === 0 && Boolean(p.told) && p.step === i;
  return out;
}

const addFlags = (flags: string[], add: string[]) => [...flags, ...add.filter((f) => !flags.includes(f))];

/** She tells you her dream: it begins. */
export function tellDream(state: GameState, id: string, now = Date.now()): GameState | null {
  const c = state.companions.find((x) => x.id === id);
  if (!c || !dreamReady(state, c) || dreamProgress(state, id).told) return null;
  return {
    ...state,
    dreams: { ...(state.dreams ?? {}), [id]: { step: 0, told: now, at: now, realmAt: state.realmIndex } },
    storyFlags: addFlags(state.storyFlags, [dreamFlag(id, 0)]),
  };
}

/** You help with the next chapter: pays what it asks and moves the dream on (the fifth makes it come true). */
export function advanceDream(state: GameState, id: string, now = Date.now()): GameState | null {
  const p = dreamProgress(state, id);
  const need = dreamNeed(state, id, p.step, now);
  if (!need?.ok || p.step >= 5) return null;
  const resources = { ...state.resources };
  for (const m of need.resources ?? []) resources[m.key] = (resources[m.key] ?? 0) - m.n;
  const step = p.step + 1;
  const T = DREAM_TUNING;
  return {
    ...state,
    stones: state.stones - (need.stones ?? 0),
    resources,
    dreams: { ...(state.dreams ?? {}), [id]: { ...p, step, at: now, realmAt: state.realmIndex, ...(step === 5 ? { done: now } : {}) } },
    storyFlags: addFlags(state.storyFlags, [dreamFlag(id, step), ...(step === 5 ? [`dream_${id}_done`] : [])]),
    companions: state.companions.map((c) =>
      c.id === id ? withBond(c, { affection: T.stepAffection, trust: T.stepTrust }) : c,
    ),
  };
}

/** The lasting gifts of every dream come true. */
export function dreamBonuses(state: Pick<GameState, "dreams">) {
  let qi = 0;
  let power = 0;
  let gather = 0;
  for (const [id, p] of Object.entries(state.dreams ?? {})) {
    const d = DREAMS[id];
    if (!d || !p.done) continue;
    if (d.celebration.boon === "qi") qi += DREAM_TUNING.boon.qi;
    else if (d.celebration.boon === "power") power += DREAM_TUNING.boon.power;
    else gather += DREAM_TUNING.boon.gather;
  }
  return { qiMult: 1 + qi, powerMult: 1 + power, gather };
}

/** The boon in a few words, e.g. “+4% Qi”. */
export function boonText(d: Dream) {
  const b = DREAM_TUNING.boon;
  return d.celebration.boon === "qi" ? `+${Math.round(b.qi * 100)}% Qi` : d.celebration.boon === "power" ? `+${Math.round(b.power * 100)}% Power` : `+${Math.round(b.gather * 100)}% gathering`;
}

export const dreamBeatId = (id: string, i: number) => `${id}_dream_b${i}`;

/** Another woman of your court for a beat's {other}: the Principal Consort if it isn't her, else the closest. */
function otherWoman(state: GameState, id: string): string {
  const principal = state.household?.principalId;
  if (principal && principal !== id) {
    const p = state.companions.find((c) => c.id === principal);
    if (p) return p.name;
  }
  const best = state.companions
    .filter((c) => c.id !== id && c.recruited && c.gender === "female")
    .sort((a, b) => b.affection - a.affection)[0];
  return best?.name ?? "one of the other ladies";
}

function beatMoment(state: GameState, id: string, i: number): CompanionMoment | null {
  const b = DREAMS[id]?.beats[i];
  if (!b) return null;
  const other = otherWoman(state, id);
  const fill = (s: string) => personalize(s.split("{other}").join(other));
  return {
    id: dreamBeatId(id, i),
    title: fill(b.title),
    scene: fill(b.scene),
    options: b.options.map((o) => ({ ...o, label: fill(o.label), prompt: fill(o.prompt), reply: fill(o.reply), thought: fill(o.thought), deltas: { affection: 1, trust: 1 } })),
  };
}

/** The next everyday beat of your life together that has opened and not been shared yet. */
export function nextDreamBeat(state: GameState, c: Companion, completed: Set<string>, now = Date.now()): CompanionMoment | null {
  const d = DREAMS[c.id];
  const p = dreamProgress(state, c.id);
  if (!d || !p.told) return null;
  const wed = isWedTo(state, c.id);
  const i = d.beats.findIndex(
    (b, k) =>
      !completed.has(dreamBeatId(c.id, k)) &&
      (b.stage === 0 || p.step >= b.stage) &&
      (b.stage < 5 || (p.done !== undefined && now - p.done >= (b.daysAfter ?? 0) * DAY)) &&
      (!b.wed || wed),
  );
  return i < 0 ? null : beatMoment(state, c.id, i);
}

/** A beat by its id (for showing how the last conversation ended). */
export function dreamBeatById(state: GameState, companionId: string, beatId: string): CompanionMoment | null {
  const m = /_dream_b(\d+)$/.exec(beatId);
  return m && beatId.startsWith(`${companionId}_`) ? beatMoment(state, companionId, Number(m[1])) : null;
}
