// A companion comes to you (owner, Dec 2026: "make companions feel like actual characters… see something new often"):
// - work: they ask you to the craft you have let lie, theirs; going sets them beside you there and the work runs
//   faster for a while (+25% XP for two hours);
// - walk: someone you have never walked the Spirit Walk with asks to;
// - notes: the court's notes after your breakthrough lie unread, so one of them brings them (your wife, or whoever is
//   walking with you, first, if they wrote; their lines come in turn);
// - notice: they remark on your real record (creatures fallen, things gathered and made, a craft at Lv.50/75/99, a
//   hunting ground mastered).
// Spaced out (an hour or more apart, a few a day) and one at a time; it waits behind any other card. Words in
// data/callings (one set per companion). Shown by components/companions/CallingCard.tsx.
import type { Companion, GameState, IdleSkillId } from "../types/game";
import { CALLINGS, type CallingLines } from "../data/callings";
import { WORK_TOGETHER } from "../data/companions/workTogether";
import { WALK_TIDBITS } from "../data/walkTidbits";
import { ZONES } from "../data/martial/zones";
import { SKILL_DEFS } from "../data/skills/skillDefs";
import { skillLevel } from "./skillsEngine";
import { groundMastered } from "./martialEngine";
import { overseerCraft, setWorkmate, WORK_CRAFTS } from "./workTogether";
import { featureOpen, type StoryFeature } from "./storyUnlocks";
import { appendLog } from "./engine";
import { collectionProgress, pageProgress } from "./collectionLog";
import { LOG_PAGES, LOG_RANKS } from "../data/collection";

export type CallingKind = "work" | "walk" | "notes" | "notice";

export interface PendingCalling {
  kind: CallingKind;
  companionId: string;
  /** Their line, already filled in ({n}, {skill}, {place}). */
  text: string;
  at: number;
  /** work: the craft; notice of a level: the craft. */
  skill?: IdleSkillId;
  /** notice: which record (kills, gathered, made, level, ground) and the hunting ground's index. */
  record?: keyof CallingLines["notice"];
  zi?: number;
}

export interface CallingsState {
  /** When the last one came, and how many today. */
  last?: number;
  day?: { key: string; n: number };
  /** Records already remarked on: "kills" → highest mark, "level:mining" → 50/75/99, "ground:3" → 1. */
  tops?: Record<string, number>;
  /** Companions who have asked to walk; the breakthrough word already brought (its time). */
  walkAsked?: string[];
  notesFor?: number;
  /** The day a work invitation last came. */
  workDay?: string;
  /** Going to work at their invitation: this craft goes faster until then. */
  boost?: { skill: IdleSkillId; companionId: string; until: number };
  /** The Collection Log: the highest collector's rank and the pages already marked with a moment. */
  logRank?: number;
  pages?: string[];
  /** Set the first time this runs on a save: everything already reached was marked then, so only new records come. */
  seeded?: boolean;
}

export const CALLING_TUNING = {
  /** Least time between two. */
  gapMs: 70 * 60_000,
  perDay: 4,
  /** The court's word waits this long unread before someone brings it. */
  notesAfterMs: 20 * 60_000,
  /** XP at the craft you were invited to, and for how long. */
  workBoost: 0.25,
  workBoostMs: 2 * 3_600_000,
  /** A craft counts as let lie at or under this share of your best craft (and Lv.40 at most). */
  neglectShare: 0.5,
  /** Bond when you answer a remark. */
  answerBond: 1,
};

const MARKS = {
  kills: [500, 1_000, 2_500, 5_000, 10_000, 25_000, 50_000, 100_000, 250_000],
  gathered: [500, 1_000, 2_500, 5_000, 10_000, 25_000, 50_000, 100_000, 250_000],
  made: [100, 250, 500, 1_000, 2_500, 5_000, 10_000, 25_000],
};
const LEVEL_MARKS = [50, 75, 99];

/** The feature that opens each craft's place. */
const CRAFT_FEATURE: Partial<Record<IdleSkillId, StoryFeature>> = {
  mining: "gather",
  logging: "gather",
  foraging: "gather",
  hunting: "gather",
  fishing: "kitchen",
  cooking: "kitchen",
  farming: "garden",
  alchemy: "alchemy",
  forging: "forge",
  scribing: "talisman",
};

/** The sect hall each craft is worked in (its painting on the card). */
export const CRAFT_HALL: Partial<Record<IdleSkillId, string>> = {
  mining: "spirit_vein",
  logging: "spirit_vein",
  foraging: "spirit_vein",
  hunting: "spirit_vein",
  fishing: "spirit_kitchen",
  cooking: "spirit_kitchen",
  farming: "herb_terrace",
  alchemy: "alchemy_hall",
  forging: "artifact_forge",
  scribing: "talisman_pavilion",
};

const GATHERED = /^(resource|crop):/;
const MADE = /^(pill|dish|scroll|gear):/;

const dayKey = (now: number) => new Date(now).toDateString();
export const getCallings = (state: GameState): CallingsState => state.callings ?? {};

function tallySum(state: GameState, re: RegExp): number {
  let n = 0;
  for (const [k, v] of Object.entries(state.itemTally ?? {})) if (re.test(k)) n += v ?? 0;
  return n;
}

const fmt = (n: number) => n.toLocaleString("en-GB");
/** A place's name inside a sentence (“the Bamboo Hollows”); opening the line or a sentence, it keeps its capital. */
const placeIn = (name: string, before: string) => (before === "" || /[.!?…]\s+$|[“"]$/.test(before) ? name : name.replace(/^The /, "the "));
const fill = (line: string, vars: Record<string, string>) =>
  line.replace(/\{(n|skill|place|page|realm)\}/g, (m, k: string, off: number, all: string) => {
    const v = vars[k];
    if (v === undefined) return m;
    return k === "place" || k === "page" ? placeIn(v, all.slice(0, off)) : v;
  });

/** Their lines for the court's word in turn: one they have not said lately (their history keeps what they said). */
function notesLine(state: GameState, c: Companion, realm: string): string {
  const lines = CALLINGS[c.id].notes;
  const said = (state.visitLog?.[c.id] ?? []).map((v) => v.text);
  const filled = lines.map((l) => fill(l, { realm }));
  const lastSaid = (t: string) => said.lastIndexOf(t);
  // Never said first (in order); else the one said longest ago.
  const fresh = filled.find((t) => lastSaid(t) < 0);
  return fresh ?? [...filled].sort((a, b) => lastSaid(a) - lastSaid(b))[0];
}

/** People at Cloudpeak who could come to you (with words written). */
function around(state: GameState): Companion[] {
  return state.companions.filter((c) => c.recruited && !c.strained && CALLINGS[c.id]);
}

function pickOne<T>(xs: T[], now: number): T | undefined {
  if (!xs.length) return undefined;
  return xs[Math.floor(now / 997) % xs.length];
}

/** The highest mark reached that hasn't been remarked on yet. */
function newMark(marks: number[], have: number, said: number): number | null {
  const top = [...marks].reverse().find((m) => have >= m);
  return top && top > said ? top : null;
}

/** A record no one has remarked on yet: what it is, and who would notice it. */
function freshRecord(state: GameState): { record: keyof CallingLines["notice"]; key: string; mark: number; vars: Record<string, string>; skill?: IdleSkillId; zi?: number; crafts: IdleSkillId[] } | null {
  const tops = getCallings(state).tops ?? {};
  // A hunting ground mastered.
  for (let zi = 0; zi < ZONES.length; zi++) {
    if (!tops[`ground:${zi}`] && groundMastered(state, zi)) {
      return { record: "ground", key: `ground:${zi}`, mark: 1, vars: { place: ZONES[zi].name }, zi, crafts: ["hunting"] };
    }
  }
  // A craft at Lv.50, 75, 99.
  for (const skill of Object.keys(SKILL_DEFS) as IdleSkillId[]) {
    const lv = skillLevel(state, skill);
    const m = newMark(LEVEL_MARKS, lv, tops[`level:${skill}`] ?? 0);
    if (m) return { record: "level", key: `level:${skill}`, mark: m, vars: { n: String(m), skill: SKILL_DEFS[skill].name }, skill, crafts: [skill] };
  }
  const kills = Object.values(state.martial?.kills ?? {}).reduce((s, n) => s + (n ?? 0), 0);
  const k = newMark(MARKS.kills, kills, tops.kills ?? 0);
  if (k) return { record: "kills", key: "kills", mark: k, vars: { n: fmt(k) }, crafts: ["hunting"] };
  const g = newMark(MARKS.gathered, tallySum(state, GATHERED), tops.gathered ?? 0);
  if (g) return { record: "gathered", key: "gathered", mark: g, vars: { n: fmt(g) }, crafts: ["mining", "logging", "foraging", "fishing", "farming"] };
  const mk = newMark(MARKS.made, tallySum(state, MADE), tops.made ?? 0);
  if (mk) return { record: "made", key: "made", mark: mk, vars: { n: fmt(mk) }, crafts: ["alchemy", "forging", "scribing", "cooking"] };
  return null;
}

/** The craft you have let lie that one of them loves, and who. */
function neglected(state: GameState, people: Companion[]): { skill: IdleSkillId; who: Companion } | null {
  const open = WORK_CRAFTS.filter((s) => {
    const f = CRAFT_FEATURE[s];
    return !f || featureOpen(state, f);
  });
  if (open.length < 2) return null;
  const best = Math.max(...open.map((s) => skillLevel(state, s)));
  const limit = Math.min(40, Math.max(5, Math.floor(best * CALLING_TUNING.neglectShare)));
  const low = open
    .map((s) => ({ s, lv: skillLevel(state, s) }))
    .filter((x) => x.lv <= limit)
    .sort((a, b) => a.lv - b.lv);
  for (const { s } of low) {
    const who = people.filter((c) => WORK_TOGETHER[c.id]?.craft === s && CALLINGS[c.id]?.invite);
    const c = pickOne(who, Date.now());
    if (c) return { skill: s, who: c };
  }
  return null;
}

/** On a save that had these records before callings existed: mark them all as said, quietly (no flood of cards). */
export function seedCallings(state: GameState): GameState {
  const cs = getCallings(state);
  if (cs.seeded) return state;
  const tops: Record<string, number> = { ...cs.tops };
  ZONES.forEach((_, zi) => {
    if (groundMastered(state, zi)) tops[`ground:${zi}`] = 1;
  });
  for (const skill of Object.keys(SKILL_DEFS) as IdleSkillId[]) {
    const m = newMark(LEVEL_MARKS, skillLevel(state, skill), 0);
    if (m) tops[`level:${skill}`] = m;
  }
  const kills = Object.values(state.martial?.kills ?? {}).reduce((s, n) => s + (n ?? 0), 0);
  const k = newMark(MARKS.kills, kills, 0);
  if (k) tops.kills = k;
  const g = newMark(MARKS.gathered, tallySum(state, GATHERED), 0);
  if (g) tops.gathered = g;
  const mk = newMark(MARKS.made, tallySum(state, MADE), 0);
  if (mk) tops.made = mk;
  const { got } = collectionProgress(state);
  const rank = [...LOG_RANKS].reverse().find((r) => got >= r.at);
  const pages = LOG_PAGES.filter((p) => {
    const pp = pageProgress(state, p);
    return pp.total > 0 && pp.got >= pp.total;
  }).map((p) => p.id);
  return { ...state, callings: { ...cs, tops, logRank: Math.max(cs.logRank ?? 0, rank?.at ?? 0), pages: [...new Set([...(cs.pages ?? []), ...pages])], seeded: true } };
}

/** Whoever comes to you next, if anyone does now. */
export function nextCalling(state: GameState, now = Date.now()): PendingCalling | null {
  if (state.pendingCalling) return null;
  const cs = getCallings(state);
  if (!cs.seeded) return null;
  if (cs.last && now - cs.last < CALLING_TUNING.gapMs) return null;
  const today = dayKey(now);
  if (cs.day?.key === today && cs.day.n >= CALLING_TUNING.perDay) return null;
  const people = around(state);
  if (!people.length) return null;

  // The court's word after a breakthrough, left unread: your wife brings it if she wrote, or whoever walks with you.
  const w = state.companionWord;
  if (w && w.event === "breakthrough" && !w.seen && now - w.at > CALLING_TUNING.notesAfterMs && cs.notesFor !== w.at) {
    const writers = people.filter((c) => w.notes.some((n) => n.companionId === c.id));
    const first = [state.household?.principalId, state.walkWith].find((id) => id && writers.some((c) => c.id === id));
    const c = writers.find((x) => x.id === first) ?? writers[0] ?? pickOne(people, now);
    if (c) return { kind: "notes", companionId: c.id, text: notesLine(state, c, w.realm), at: now };
  }

  // Once a day: come and work with me.
  if (cs.workDay !== today) {
    // An overseer stays at their post (each in one place at a time).
    const n = neglected(state, people.filter((c) => !overseerCraft(state, c.id)));
    if (n) return { kind: "work", companionId: n.who.id, skill: n.skill, text: CALLINGS[n.who.id].invite!, at: now };
  }

  // Someone you have never walked with.
  if (featureOpen(state, "walk")) {
    const asked = new Set(cs.walkAsked ?? []);
    const walkers = people.filter(
      (c) => CALLINGS[c.id].walk && !asked.has(c.id) && !(state.walkTogether?.[c.id] ?? 0) && state.walkWith !== c.id && (WALK_TIDBITS[c.id]?.length ?? 0) > 0,
    );
    const c = pickOne(walkers, now);
    if (c) return { kind: "walk", companionId: c.id, text: CALLINGS[c.id].walk!, at: now };
  }

  // Your record.
  const r = freshRecord(state);
  if (r) {
    const fans = people.filter((c) => r.crafts.includes(WORK_TOGETHER[c.id]?.craft as IdleSkillId));
    const c = pickOne(fans.length ? fans : people, now);
    if (c) return { kind: "notice", companionId: c.id, record: r.record, skill: r.skill, zi: r.zi, text: fill(CALLINGS[c.id].notice[r.record], r.vars), at: now };
  }
  return null;
}

/** Their coming: the card waits, the record is marked as remarked on (whatever you answer). */
export function arriveCalling(state: GameState, call: PendingCalling): GameState {
  const cs = getCallings(state);
  const today = dayKey(call.at);
  const next: CallingsState = { ...cs, last: call.at, day: { key: today, n: cs.day?.key === today ? cs.day.n + 1 : 1 } };
  if (call.kind === "work") next.workDay = today;
  if (call.kind === "walk") next.walkAsked = [...(cs.walkAsked ?? []), call.companionId];
  if (call.kind === "notes") next.notesFor = state.companionWord?.at;
  if (call.kind === "notice") {
    const r = freshRecord(state);
    if (r) next.tops = { ...cs.tops, [r.key]: r.mark };
  }
  return { ...state, callings: next, pendingCalling: call };
}

/** The XP bonus at a craft you went to work at on their invitation. */
export function callingXpBonus(state: Pick<GameState, "callings">, skill: IdleSkillId, now = Date.now()): number {
  const b = state.callings?.boost;
  return b && b.skill === skill && now < b.until ? CALLING_TUNING.workBoost : 0;
}

/** You go with them: work sets them beside you with the boost; walk sets them walking with you; a remark is answered. */
export function answerCalling(state: GameState, now = Date.now()): GameState {
  const call = state.pendingCalling;
  if (!call) return state;
  let next: GameState = { ...state, pendingCalling: null };
  const c = state.companions.find((x) => x.id === call.companionId);
  if (!c) return next;
  const history = { text: call.text, thought: "", at: call.at };
  next = { ...next, visitLog: { ...(next.visitLog ?? {}), [c.id]: [...(next.visitLog?.[c.id] ?? []), history].slice(-30) } };
  if (call.kind === "work" && call.skill) {
    next = setWorkmate(next, call.skill, c.id);
    next = {
      ...next,
      callings: { ...getCallings(next), boost: { skill: call.skill, companionId: c.id, until: now + CALLING_TUNING.workBoostMs } },
      log: appendLog(next.log, next.day, `${c.name} took you to work at ${SKILL_DEFS[call.skill].name}.`),
    };
  }
  if (call.kind === "walk") next = { ...next, walkWith: c.id };
  if (call.kind === "notice") {
    const b = CALLING_TUNING.answerBond;
    next = {
      ...next,
      companions: next.companions.map((x) => (x.id === c.id ? { ...x, affection: Math.min(100, x.affection + b), trust: Math.min(100, x.trust + b) } : x)),
    };
  }
  return next;
}

/** Not now: the card goes (and is kept in their history). */
export function dismissCalling(state: GameState): GameState {
  const call = state.pendingCalling;
  if (!call) return state;
  return {
    ...state,
    pendingCalling: null,
    visitLog: { ...(state.visitLog ?? {}), [call.companionId]: [...(state.visitLog?.[call.companionId] ?? []), { text: call.text, thought: "", at: call.at }].slice(-30) },
  };
}

// ------------------------------------------------------------------ Collection Log and total level moments

export interface LogMoment {
  kind: "rank" | "page";
  /** rank: the entries reached (a LOG_RANKS mark); page: its id. */
  rankAt?: number;
  pageId?: string;
  companionId?: string;
  text?: string;
}

/** The one whose word comes with a milestone: someone close, turn and turn about. */
export function milestoneVoice(state: GameState, line: keyof Pick<CallingLines, "log" | "page" | "total">, vars: Record<string, string>, seed: number): { companionId: string; text: string } | undefined {
  const close = around(state)
    .sort((a, b) => b.affection + b.trust - (a.affection + a.trust))
    .slice(0, 4);
  const c = close[seed % Math.max(1, close.length)];
  return c ? { companionId: c.id, text: fill(CALLINGS[c.id][line], vars) } : undefined;
}

/** A Collection Log milestone not yet marked: a page complete, or a new collector's rank. */
export function nextLogMoment(state: GameState): LogMoment | null {
  const cs = getCallings(state);
  if (!cs.seeded) return null;
  const done = new Set(cs.pages ?? []);
  const { got } = collectionProgress(state);
  for (const p of LOG_PAGES) {
    if (done.has(p.id)) continue;
    const pp = pageProgress(state, p);
    if (pp.total > 0 && pp.got >= pp.total) {
      const v = milestoneVoice(state, "page", { page: p.title }, p.id.length + got);
      return { kind: "page", pageId: p.id, ...v };
    }
  }
  const rank = [...LOG_RANKS].reverse().find((r) => got >= r.at);
  if (rank && rank.at > (cs.logRank ?? 0)) {
    const v = milestoneVoice(state, "log", { n: fmt(got) }, rank.at);
    return { kind: "rank", rankAt: rank.at, ...v };
  }
  return null;
}

export function markLogMoment(state: GameState, m: LogMoment): GameState {
  const cs = getCallings(state);
  return {
    ...state,
    callings:
      m.kind === "page"
        ? { ...cs, pages: [...(cs.pages ?? []), m.pageId!] }
        : { ...cs, logRank: Math.max(cs.logRank ?? 0, m.rankAt ?? 0) },
  };
}
