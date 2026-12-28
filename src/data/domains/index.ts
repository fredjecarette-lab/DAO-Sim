// Domain courts: the realms ruled by domain maidens. Once her realm is allied you can travel
// there and hold court — collect tribute, hear the realm's news, judge petitions beside her —
// then swear a pact and marry her to rule the domain yourself. See docs/COMPANION_FRAMEWORK.md.

import type { Companion, DomainCourtProgress, GameState } from "../../types/game";
import type { DomainCourtDef, DomainPetition, DomainStage } from "../../types/companionStory";
import { REALM_TARGETS } from "../gameData";
import { REALM_OUTPOSTS } from "../worldData";
import { MAIDEN_QUESTLINES } from "../skillsAndQuests";
import { DOMAIN_COURTS_A } from "./courtsA";
import { DOMAIN_COURTS_B } from "./courtsB";

export const DOMAIN_COURTS: DomainCourtDef[] = [...DOMAIN_COURTS_A, ...DOMAIN_COURTS_B];

export const DOMAIN_STAGE_ORDER: DomainStage[] = ["aligned", "sworn", "pact", "wed"];
export const DOMAIN_STAGE_LABEL: Record<DomainStage, string> = {
  aligned: "Aligned",
  sworn: "Sworn to you",
  pact: "Pact bound",
  wed: "Wedded · you rule",
};

/** Tunables. */
/** Bond scenes the Sovereign must have shared with a sovereign before the wedding (4: the first night, bible §2). */
export const WEDDING_BOND_SCENES = 4;

export const DOMAIN_TUNING = {
  /** Minimum time between two court sessions in the same realm. */
  courtCooldownMs: 60 * 60 * 1000,
  /** Tribute piles up for at most this long between visits. */
  maxTributeHours: 24,
  /** Tribute multiplier by stage. */
  stageMult: { aligned: 1, sworn: 1.25, pact: 1.6, wed: 2.2 } as Record<DomainStage, number>,
  /** Extra passive stones/s from the realm (× its tributePerSec) once pact-bound / wed. */
  pactTributeMult: 0.5,
  wedTributeMult: 1.5,
  /** Affection when she hasn't seen you for a while (≥ 8h). */
  missedYouAffection: 3,
};

export function getDomainCourt(realmId: string): DomainCourtDef | undefined {
  return DOMAIN_COURTS.find((d) => d.realmId === realmId);
}
export function getDomainCourtByCompanion(companionId: string): DomainCourtDef | undefined {
  return DOMAIN_COURTS.find((d) => d.companionId === companionId);
}

export function emptyCourtProgress(): DomainCourtProgress {
  return { visits: 0, lastVisitAt: 0, pact: false, wed: false, newsRead: [], openPetition: null, resolvedPetitions: [] };
}

/** The first growth greeting (realm, renown, dread) not yet played whose gate now holds, if any. */
export function nextGrowthGreeting(state: GameState, court: DomainCourtDef, seen: string[] = []) {
  const stage = domainStage(state, court.realmId);
  return (court.growthGreetings ?? []).find(
    (g) =>
      !seen.includes(g.id) &&
      stageAtLeast(stage, g.minStage) &&
      (g.realmIndex === undefined || state.realmIndex >= g.realmIndex) &&
      (g.minRenown === undefined || (state.fame?.renown ?? 0) >= g.minRenown) &&
      (g.minDread === undefined || (state.fame?.dread ?? 0) >= g.minDread) &&
      (!g.anyFlag || g.anyFlag.some((f) => state.storyFlags.includes(f)))
  );
}

export function courtProgress(state: GameState, realmId: string): DomainCourtProgress {
  return { ...emptyCourtProgress(), ...(state.domainCourts?.[realmId] ?? {}) };
}

export function isRealmAligned(state: GameState, realmId: string): boolean {
  const s = state.realmStatus?.[realmId];
  return s === "allied" || s === "dominated";
}

export function maidenQuestDone(state: GameState, companionId: string): boolean {
  const q = MAIDEN_QUESTLINES.find((m) => m.companionId === companionId);
  return q ? (state.maidenQuests?.[companionId] ?? 0) >= q.steps.length : true;
}

/** Highest stage reached, or null when the realm is not aligned. */
export function domainStage(state: GameState, realmId: string): DomainStage | null {
  if (!isRealmAligned(state, realmId)) return null;
  const p = courtProgress(state, realmId);
  if (p.wed) return "wed";
  if (p.pact) return "pact";
  const court = getDomainCourt(realmId);
  if (court && maidenQuestDone(state, court.companionId)) return "sworn";
  return "aligned";
}

export function stageAtLeast(stage: DomainStage | null, min?: DomainStage): boolean {
  if (!min) return stage !== null;
  if (!stage) return false;
  return DOMAIN_STAGE_ORDER.indexOf(stage) >= DOMAIN_STAGE_ORDER.indexOf(min);
}

/** What a court session would pay out now. */
export function courtTribute(state: GameState, realmId: string, now: number) {
  const p = courtProgress(state, realmId);
  const stage = domainStage(state, realmId) ?? "aligned";
  const realm = REALM_TARGETS.find((r) => r.id === realmId);
  const outpost = REALM_OUTPOSTS[realmId];
  const hours = p.lastVisitAt
    ? Math.min(DOMAIN_TUNING.maxTributeHours, Math.max(0, (now - p.lastVisitAt) / 3_600_000))
    : 6; // first visit: a welcome gift
  const mult = DOMAIN_TUNING.stageMult[stage];
  const stones = Math.round((realm?.rewardStones ?? 200) * 0.04 * hours * mult);
  const resourceKey = outpost?.primaryDrop.key;
  const resourceQty = outpost ? Math.floor(outpost.primaryDrop.qty * hours * 0.6 * mult) : 0;
  return { hours, stones, resourceKey, resourceQty };
}

export function courtReadyIn(state: GameState, realmId: string, now: number): number {
  const p = courtProgress(state, realmId);
  if (!p.lastVisitAt) return 0;
  return Math.max(0, p.lastVisitAt + DOMAIN_TUNING.courtCooldownMs - now);
}

/** Next unread news item for this realm. */
export function nextDomainNews(state: GameState, court: DomainCourtDef) {
  const p = courtProgress(state, court.realmId);
  const stage = domainStage(state, court.realmId);
  return court.news.find(
    (n) =>
      !p.newsRead.includes(n.id) &&
      stageAtLeast(stage, n.minStage) &&
      (!n.maxStage || !stage || DOMAIN_STAGE_ORDER.indexOf(stage) <= DOMAIN_STAGE_ORDER.indexOf(n.maxStage)) &&
      (n.minChapter ?? 0) <= state.storyChapterIndex + 1 &&
      (!n.anyFlag || n.anyFlag.some((f) => state.storyFlags.includes(f)))
  );
}

/** Next petition that could be brought before the court. */
export function nextDomainPetition(state: GameState, court: DomainCourtDef): DomainPetition | undefined {
  const p = courtProgress(state, court.realmId);
  const stage = domainStage(state, court.realmId);
  return court.petitions.find(
    (pt) =>
      !p.resolvedPetitions.includes(pt.id) &&
      stageAtLeast(stage, pt.minStage) &&
      (pt.minChapter ?? 0) <= state.storyChapterIndex + 1 &&
      (!pt.flag || state.storyFlags.includes(pt.flag))
  );
}

export function petitionOptionVisible(
  opt: DomainPetition["options"][number],
  c: Companion | undefined,
  state: GameState
): boolean {
  const r = opt.req;
  if (!r) return true;
  if (r.minAffection && (c?.affection ?? 0) < r.minAffection) return false;
  if (r.minCorruption && (c?.corruption ?? 0) < r.minCorruption) return false;
  if (r.minAwe && (c?.awe ?? 0) < r.minAwe) return false;
  if (r.flag && !state.storyFlags.includes(r.flag)) return false;
  return true;
}

/** How deep in Shadow a ruler's heart must be for each hidden choice at her court (data/heart.ts). */
export const darkCourtChoices = (companionId: string): number[] =>
  DOMAIN_COURTS.filter((d) => d.companionId === companionId).flatMap((d) =>
    d.petitions.flatMap((pt) => pt.options.map((o) => o.req?.minCorruption ?? 0).filter((n) => n > 0))
  );

/** Extra passive stones/s from pact-bound and wedded domains. */
export function domainRuleStonesPerSec(state: GameState): number {
  let sum = 0;
  for (const court of DOMAIN_COURTS) {
    const p = state.domainCourts?.[court.realmId];
    if (!p || !isRealmAligned(state, court.realmId)) continue;
    const realm = REALM_TARGETS.find((r) => r.id === court.realmId);
    if (!realm) continue;
    if (p.wed) sum += realm.tributePerSec * DOMAIN_TUNING.wedTributeMult;
    else if (p.pact) sum += realm.tributePerSec * DOMAIN_TUNING.pactTributeMult;
  }
  return sum;
}

/** Titles the Sovereign holds from wedded domains. */
export function ruledDomainTitles(state: GameState): string[] {
  return DOMAIN_COURTS.filter((c) => state.domainCourts?.[c.realmId]?.wed).map((c) => c.playerTitle);
}

export function pick<T>(arr: T[], seed: number): T | undefined {
  if (arr.length === 0) return undefined;
  return arr[Math.abs(Math.floor(seed)) % arr.length];
}

/** "Empress Ye Mo" → "Ye Mo", "Fairy Yun Xi" → "Yun Xi", "Lin Yue" → "Lin Yue". */
export function shortName(name: string): string {
  const w = name.trim().split(/\s+/);
  return w.length >= 3 ? w.slice(-2).join(" ") : name;
}
