// Under your shadow (owner, Dec 2026: "showing others how powerful you are while protecting them"): now and then
// someone under your protection is threatened somewhere in the world: one of your companions on a road, a village,
// your disciples, a caravan under your seal. Word reaches you with the foe's real level; your real combat level
// settles it. Far stronger, and the foe flees at your name; close, and it is a real chance; weaker, and you are
// beaten back (they still saw you come). Or you let it be, and it happens without you.
// Won and fled threats go into the Chronicle (game/reign.ts, `shadow:<at>`) and the world's two tellings
// (game/rumours.ts). Words in data/shadow. Shown by components/shadow/ShadowCard.tsx.
import { STONE_MINUTES, incomeStones } from "./incomeStones";
import { withBond } from "./bond";
import type { Companion, GameState } from "../types/game";
import { SHADOW_BY_ID, SHADOW_ECHOES, SHADOW_KINDS, SHADOW_THANKS, type ShadowKind } from "../data/shadow";
import { REALM_TARGETS } from "../data/gameData";
import { ZONES } from "../data/martial/zones";
import { monsterLevel } from "../data/martial/tuning";
import { combatLevel, zoneUnlocked } from "./martialEngine";
import { featureOpen } from "./storyUnlocks";
import { appendLog } from "./engine";
import { mateMap, getWork } from "./workTogether";
import { seasonNow } from "./seasons";
import { hallAnswers, warnHours } from "./shadowNet";

export type ShadowOutcome = "won" | "fled" | "lost" | "left";

export interface ShadowThreat {
  kind: string;
  zi: number;
  /** The companion in danger (companion kinds). */
  ward?: string;
  foe: string;
  foeLevel: number;
  at: number;
  /** Unanswered by then, it happens without you. */
  until: number;
}

export interface ShadowRecord {
  kind: string;
  zi: number;
  ward?: string;
  foe: string;
  foeLevel: number;
  /** Your combat level when you went. */
  level?: number;
  outcome: ShadowOutcome;
  /** The telling of the fight (won: which of the two). */
  tale?: number;
  at: number;
  stones?: number;
}

export interface ShadowState {
  threat?: ShadowThreat | null;
  /** When the next may come. */
  next?: number;
  /** The last ones, newest last. */
  records?: ShadowRecord[];
  /** The answered threat whose outcome card is still open (its `at`). */
  showing?: number;
}

export const SHADOW_TUNING = {
  /** Combat level before the first. */
  minLevel: 5,
  /** Between two (hours), the gap picked between these. */
  gapHours: [4, 7] as const,
  /** It waits this long for you (hours). */
  waitHours: 10,
  /** At this many levels above the foe it flees at your name. */
  fleeGap: 10,
  /** Win chance: 55% when even, +7% a level, 5%..99%. */
  evenChance: 0.55,
  perLevel: 0.07,
  /** Stones per foe level when you win (grown to your income: STONE_MINUTES.shadow); renown 3 + level/15; dread +1 (the sects' telling). */
  stonesPerLevel: 150,
  /** A companion you saved: affection and trust. */
  wardBond: 3,
  /** A companion you left: affection lost. */
  leftBond: 2,
  /** Records kept (the Chronicle and the tellings read the won ones back). */
  kept: 200,
};

const hash = (s: string) => [...s].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 2166136261);
const rand = (seed: string) => (hash(seed) % 10_000) / 10_000;

export const getShadow = (state: GameState): ShadowState => state.shadow ?? {};
export const shadowKind = (id: string): ShadowKind | undefined => SHADOW_BY_ID.get(id);

/** Your chance against a foe of this level, and whether it would flee at your name. */
export function shadowOdds(state: GameState, foeLevel: number): { level: number; gap: number; chance: number; flees: boolean } {
  const level = combatLevel(state);
  const gap = level - foeLevel;
  const chance = Math.max(0.05, Math.min(0.99, SHADOW_TUNING.evenChance + gap * SHADOW_TUNING.perLevel));
  return { level, gap, chance, flees: gap >= SHADOW_TUNING.fleeGap };
}

/** How the odds read at a glance. */
export function oddsWord(chance: number, flees: boolean): string {
  if (flees) return "They will flee";
  if (chance >= 0.9) return "Certain";
  if (chance >= 0.7) return "Likely";
  if (chance >= 0.45) return "Even";
  if (chance >= 0.2) return "Dire";
  return "Hopeless";
}

/** The realm sovereigns: they rule from their own thrones, ancient and mighty, and are never the one in danger. */
const SOVEREIGNS = new Set(["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"]);
const isSovereign = (c: Pick<Companion, "id" | "staysInDomain">) => Boolean(c.staysInDomain) || SOVEREIGNS.has(c.id);

/**
 * Who is in danger, for a companion kind: someone the trouble fits. Never a realm sovereign; a woman only where the
 * kind is a Son of Destiny's claim on a bride; drawn by how well they match the ground's danger (a novice is not
 * cornered in the Abyss's last valleys, a nine-tailed fox is not run down by wolves in the bamboo); and the one
 * walking or working beside you first, since it is you they were seen with.
 */
export function shadowWardWeights(state: GameState, kind: ShadowKind, zi: number): { id: string; w: number }[] {
  const beside = new Set<string>([state.walkWith ?? "", ...Object.values(mateMap(getWork(state))).filter(Boolean)] as string[]);
  // The danger a ground holds, in the same measure as a companion's own strength (58 for Su Tang, 175 for Ling Xiao).
  const expected = 60 + zi * 9;
  return state.companions
    .filter((c) => c.recruited && !c.strained && !isSovereign(c) && (!kind.women || c.gender === "female"))
    .map((c) => {
      const over = (c.basePower ?? expected) - expected;
      let w = over > 45 ? 0.1 : over > 25 ? 0.4 : over < -70 ? 0.5 : 1;
      if (kind.fits?.includes(c.id)) w *= 2.5;
      if (beside.has(c.id)) w *= 4;
      return { id: c.id, w };
    });
}

function pickWard(state: GameState, kind: ShadowKind, zi: number, roll: number): string | undefined {
  const ws = shadowWardWeights(state, kind, zi);
  const total = ws.reduce((t, x) => t + x.w, 0);
  if (!total) return undefined;
  let r = roll * total;
  return (ws.find((x) => (r -= x.w) <= 0) ?? ws[ws.length - 1]).id;
}

/** How long a threat waits for you: ten hours, and the Shadow Hall's warning on top (game/shadowNet.ts). */
export const threatWaitHours = (state: Pick<GameState, "buildings">): number => SHADOW_TUNING.waitHours + warnHours(state);

/** A new threat, if one comes now. */
export function nextThreat(state: GameState, now = Date.now()): ShadowThreat | null {
  const sh = getShadow(state);
  if (sh.threat || (sh.next && now < sh.next)) return null;
  if (!SHADOW_KINDS.length || !featureOpen(state, "hunt") || combatLevel(state) < SHADOW_TUNING.minLevel) return null;
  const open = ZONES.map((_, zi) => zi).filter((zi) => zoneUnlocked(state, zi));
  if (!open.length) return null;
  const seed = `${now}:${(sh.records ?? []).length}`;
  // Mostly the farthest grounds you reach, sometimes an older one.
  const top = open.slice(-3);
  const zi = rand(seed + "z") < 0.75 ? top[Math.floor(rand(seed + "t") * top.length)] : open[Math.floor(rand(seed + "o") * open.length)];
  const canWard = (k: ShadowKind) => k.ward === "people" || shadowWardWeights(state, k, zi).length > 0;
  const recentRecs = (sh.records ?? []).slice(-4);
  const recent = new Set(recentRecs.map((r) => r.kind));
  const kinds = SHADOW_KINDS.filter((k) => canWard(k) && !recent.has(k.id));
  const pool = kinds.length ? kinds : SHADOW_KINDS.filter(canWard);
  if (!pool.length) return null;
  const kind = pool[Math.floor(rand(seed + "k") * pool.length)];
  // Not the same person twice running, when anyone else fits.
  let ward = kind.ward === "companion" ? pickWard(state, kind, zi, rand(seed + "w")) : undefined;
  const lastWard = [...recentRecs].reverse().find((r) => r.ward)?.ward;
  if (ward && ward === lastWard) ward = pickWard(state, kind, zi, rand(seed + "w2")) ?? ward;
  const foe = kind.foes[Math.floor(rand(seed + "f") * kind.foes.length)];
  const foeLevel = Math.max(1, Math.min(99, monsterLevel(zi, 9) + Math.floor(rand(seed + "l") * 8) - 3));
  return { kind: kind.id, zi, ward, foe, foeLevel, at: now, until: now + threatWaitHours(state) * 3_600_000 };
}

export function arriveThreat(state: GameState, t: ShadowThreat): GameState {
  const [lo, hi] = SHADOW_TUNING.gapHours;
  const gap = (lo + rand(`${t.at}gap`) * (hi - lo)) * 3_600_000;
  return { ...state, shadow: { ...getShadow(state), threat: t, next: t.at + gap } };
}

function record(state: GameState, r: ShadowRecord): GameState {
  const sh = getShadow(state);
  return { ...state, shadow: { ...sh, threat: null, records: [...(sh.records ?? []), r].slice(-SHADOW_TUNING.kept), showing: r.at } };
}

const bond = (state: GameState, id: string | undefined, aff: number, trust: number): GameState =>
  id
    ? {
        ...state,
        companions: state.companions.map((c) =>
          c.id === id ? withBond(c, { affection: aff, trust }) : c
        ),
      }
    : state;

/** You go yourself: your strength settles it (the roll is fixed by the threat, so it cannot be tried again). */
export function answerThreat(state: GameState): GameState {
  const t = getShadow(state).threat;
  if (!t) return state;
  const { level, chance, flees } = shadowOdds(state, t.foeLevel);
  const win = flees || rand(`${t.at}:${t.kind}:roll`) < chance;
  const outcome: ShadowOutcome = flees ? "fled" : win ? "won" : "lost";
  const place = inSentence(ZONES[t.zi]?.name ?? "");
  const stones = win ? incomeStones(state, t.foeLevel * SHADOW_TUNING.stonesPerLevel, STONE_MINUTES.shadow) : 0;
  let next = record(state, { kind: t.kind, zi: t.zi, ward: t.ward, foe: t.foe, foeLevel: t.foeLevel, level, outcome, tale: Math.floor(rand(`${t.at}tale`) * 2), at: t.at, stones });
  if (win) {
    const renown = 3 + Math.floor(t.foeLevel / 15);
    next = bond(next, t.ward, SHADOW_TUNING.wardBond, SHADOW_TUNING.wardBond);
    next = {
      ...next,
      stones: next.stones + stones,
      fame: { ...next.fame, renown: (next.fame?.renown ?? 0) + renown, dread: (next.fame?.dread ?? 0) + 1 },
      log: appendLog(next.log, next.day, flees ? `${t.foe} fled ${place} at your name.` : `You drove ${t.foe} out of ${place}.`),
    };
  } else {
    next = bond(next, t.ward, 0, 1);
    next = { ...next, log: appendLog(next.log, next.day, `${t.foe} beat you back in ${place}.`) };
  }
  return next;
}

/** You let it be. */
export function leaveThreat(state: GameState): GameState {
  const t = getShadow(state).threat;
  if (!t) return state;
  const next = record(state, { kind: t.kind, zi: t.zi, ward: t.ward, foe: t.foe, foeLevel: t.foeLevel, outcome: "left", at: t.at });
  return bond(next, t.ward, -SHADOW_TUNING.leftBond, 0);
}

/** Unanswered too long: it happened without you (quietly, no card). A foe that would have fled at your name is
 *  sent off in it by the Shadow Hall's informants (Lv.3), as if you had gone. */
export function expireThreat(state: GameState, now = Date.now()): GameState {
  const t = getShadow(state).threat;
  if (!t || now < t.until) return state;
  const next = hallAnswers(state) && shadowOdds(state, t.foeLevel).flees ? answerThreat(state) : leaveThreat(state);
  return { ...next, shadow: { ...next.shadow, showing: undefined } };
}

/** The outcome card was closed. */
export const closeShadowOutcome = (state: GameState): GameState => ({ ...state, shadow: { ...getShadow(state), showing: undefined } });

/** A region's name inside a sentence (“the Bamboo Hollows”); at the start of one it keeps its capital. */
export const inSentence = (name: string) => name.replace(/^The /, "the ");

const DAY = 86_400_000;

/**
 * What else the word carries (data/shadow/echoes.ts): the threat set beside your life. Your wife in danger; a wedding
 * this week; a realm just fallen to you, and the Script answering; a companion just turned from her written part; or
 * the season's weather on the road. Only on the word of a threat (its setup), one line at most.
 */
function shadowEcho(state: GameState, r: { zi: number; ward?: string; at?: number }): string {
  const at = r.at ?? Date.now();
  const recent = (prefix: string, days: number) =>
    [...(state.reign?.events ?? [])].reverse().find((e) => e.key.startsWith(prefix) && at - e.at >= 0 && at - e.at < days * DAY);
  const flags = state.storyFlags ?? [];
  const nameOf = (id: string) => state.companions.find((c) => c.id === id)?.name ?? "";
  const pick = (xs: string[]) => xs[Math.floor(rand(`${at}echo`) * xs.length)] ?? "";
  if (r.ward && (flags.includes(`wed_${r.ward}`) || flags.includes(`consort_${r.ward}`) || state.household?.principalId === r.ward)) {
    return pick(SHADOW_ECHOES.wife);
  }
  const wed = recent("wedding:", 7);
  if (wed) return pick(SHADOW_ECHOES.wedding).replace(/\{bride\}/g, nameOf(wed.key.split(":")[2] ?? ""));
  const won = recent("conquest:", 5);
  if (won) {
    const realm = REALM_TARGETS.find((x) => x.id === won.key.split(":")[1])?.name ?? "";
    return pick(SHADOW_ECHOES.conquest).replace(/\{realm\}/g, (_m, off: number) => (off === 0 ? `The ${realm}` : `the ${realm}`));
  }
  const freed = recent("unwritten:", 5);
  if (freed && freed.key.split(":")[1] !== r.ward) return pick(SHADOW_ECHOES.unwritten).replace(/\{freed\}/g, nameOf(freed.key.split(":")[1] ?? ""));
  // The weather, now and then.
  return rand(`${at}sky`) < 0.5 ? pick(SHADOW_ECHOES[seasonNow(at).season]) : "";
}

/** Fill a line of a threat or its record. */
export function shadowText(state: GameState, line: string, r: { zi: number; ward?: string; foe: string; kind?: string; at?: number }): string {
  const c = r.ward ? state.companions.find((x) => x.id === r.ward) : undefined;
  const he = c?.gender === "male";
  const pron: Record<string, string> = he
    ? { they: "he", them: "him", their: "his", They: "He", Their: "His" }
    : { they: "she", them: "her", their: "her", They: "She", Their: "Her" };
  const region = ZONES[r.zi]?.name ?? "";
  const kind = r.kind ? SHADOW_BY_ID.get(r.kind) : undefined;
  let text = line;
  // The word of a threat carries what else is going on in your life.
  if (kind && line === kind.setup) {
    const echo = shadowEcho(state, r);
    if (echo) text = `${text} ${echo}`;
  }
  const thanks = c ? SHADOW_THANKS[c.id] ?? "" : "";
  text = text.replace(/\s*\{thanks\}/g, thanks ? `\n\n${thanks}` : "");
  return text
    .replace(/\{region\}/g, (_m, off: number, all: string) => (off === 0 || /[.!?…]\s+$|[“"]$/.test(all.slice(0, off)) ? region : inSentence(region)))
    .replace(/\{foe\}/g, r.foe)
    .replace(/\{who\}/g, c?.name ?? "")
    .replace(/\{(they|them|their|They|Their)\}/g, (_m, k: string) => pron[k]);
}

/** Threats you went to and won (the Chronicle and the tellings). */
export const shadowDeeds = (state: GameState): ShadowRecord[] => (getShadow(state).records ?? []).filter((r) => r.outcome === "won" || r.outcome === "fled");
