// Story codas: the main story reads what the player has built elsewhere and adds one to three sentences to a scene
// (owner, Dec 2026: the ending should feel like the culmination of everything: realms, court, weddings, threads).
// A beat's `variants` take a single flag; these read state instead: the principal consort (household), the realm
// queens sworn (maiden questline done) or wed (`wed_<id>`), threads turned violet (game/unwritten.ts), realms won,
// the season (game/seasons.ts), and who sensed his age before the Tribunal (Chapter 9's reveal). Words live in
// src/data/consequences/codas.ts; woven in before the scene's closing line (withCoda, used by storyShared.beatNarration).
import type { Companion, GameState } from "../types/game";
import {
  CODA_CORRECTION,
  CODA_ENDING,
  CODA_EVE,
  CODA_GATHER,
  CODA_LIBRARY,
  CODA_REVEAL,
  CODA_REVEAL_OPEN,
  CODA_SEASON,
  CODA_STAIR,
  CODA_YEMO,
} from "../data/consequences/codas";
import { domainBrides, getHousehold } from "./household";
import { domainStage, getDomainCourtByCompanion, stageAtLeast } from "../data/domains";
import { currentSeason } from "./seasons";


const NUMBERS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const numberWord = (n: number) => NUMBERS[n] ?? String(n);
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The personal name the story uses (“Queen Leng Shuang” → “Leng Shuang”), as data/storyIntro.ts reads it. */
const personal = (c: Pick<Companion, "name">) => c.name.split(" ").slice(-2).join(" ");

/** “A”, “A and B”, “A, B and C”; longer lists keep the first three and add how many more. */
function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length <= 3) return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  const more = names.length - 3;
  return `${names.slice(0, 3).join(", ")} and ${numberWord(more)} ${more === 1 ? "other" : "others"}`;
}

/** The pieces of the player's reign a coda can speak of. */
function reignOf(state: GameState) {
  const byId = new Map(state.companions.map((c) => [c.id, c]));
  const principalId = getHousehold(state).principalId;
  const consort = principalId ? byId.get(principalId) : undefined;
  // A realm queen sworn to him: her questline done (domainStage “sworn” or past it); wed, as the household reads it.
  const queens = state.companions.filter((c) => {
    if (!c.staysInDomain || !c.recruited) return false;
    const court = getDomainCourtByCompanion(c.id);
    return !!court && stageAtLeast(domainStage(state, court.realmId), "sworn");
  });
  const wedQueens = domainBrides(state).filter((c) => c.recruited);
  const violet = state.companions.filter((c) => c.recruited && (state.unwritten?.[c.id]?.step ?? 0) >= 4);
  return {
    consort: consort?.recruited ? personal(consort) : null,
    consortId: consort?.recruited ? consort.id : null,
    queens,
    wedQueens,
    violet,
    realms: state.conqueredRealms?.length ?? 0,
  };
}

const names = (cs: Companion[]) => joinNames(cs.map(personal));

/** The coda for a scene, or "" when nothing the player built bears on it. */
export function beatCoda(beatId: string, state: GameState, now = Date.now()): string {
  const r = reignOf(state);
  const season = CODA_SEASON[currentSeason(now)];
  const out: string[] = [];
  switch (beatId) {
    case "ch8_b4": {
      if (r.consort) out.push(CODA_YEMO.consort(r.consort));
      else if (r.wedQueens.length) out.push(CODA_YEMO.queens(names(r.wedQueens), r.wedQueens.length === 1));
      if (r.realms >= 4) out.push(CODA_YEMO.realms(numberWord(r.realms)));
      break;
    }
    case "ch9_b1": {
      if (r.consort) out.push(CODA_STAIR.consort(r.consort));
      if (r.queens.length) out.push(CODA_STAIR.sworn(names(r.queens), r.queens.length === 1));
      if (r.realms >= 4 && out.length < 2) out.push(CODA_STAIR.realms(numberWord(r.realms)));
      break;
    }
    case "ch9_b6": {
      const sensed = Object.keys(CODA_REVEAL).filter((id) => state.companions.some((c) => c.id === id && c.recruited));
      if (sensed.length) out.push(CODA_REVEAL_OPEN, ...sensed.slice(0, 2).map((id) => CODA_REVEAL[id]));
      break;
    }
    case "ch10_b5": {
      if (r.queens.length) out.push(CODA_GATHER.sworn(names(r.queens), r.queens.length === 1));
      if (r.violet.length >= 2) out.push(CODA_GATHER.violet(capital(numberWord(r.violet.length))));
      break;
    }
    case "ch11_b4h": {
      if (r.consort) out.push(CODA_EVE.consort(r.consort));
      const wed = r.wedQueens.filter((c) => c.id !== r.consortId);
      if (wed.length) out.push(CODA_EVE.queens(names(wed), wed.length === 1));
      if (out.length < 2) out.push(CODA_EVE.season(season));
      break;
    }
    case "ch12_b1": {
      if (r.consort) out.push(CODA_LIBRARY.consort(r.consort));
      if (r.wedQueens.length) out.push(CODA_LIBRARY.queens(names(r.wedQueens)));
      const violet = r.violet.filter((c) => c.id !== r.consortId);
      if (violet.length && out.length < 2) out.push(CODA_LIBRARY.violet(names(violet), violet.length === 1));
      break;
    }
    case "ch12_b4": {
      // A consort whose thread is already violet is named among them; else she cuts hers holding your sleeve.
      const violet = r.violet;
      if (violet.length) out.push(CODA_CORRECTION.violet(names(violet), violet.length === 1));
      if (r.consort && !r.violet.some((c) => c.id === r.consortId)) out.push(CODA_CORRECTION.consort(r.consort));
      const sworn = r.queens.filter((c) => !violet.includes(c));
      if (sworn.length && out.length < 3) out.push(CODA_CORRECTION.sworn(names(sworn), sworn.length === 1));
      break;
    }
    case "ch12_b6": {
      if (r.consort) out.push(CODA_ENDING.consort(r.consort));
      if (r.realms) out.push(CODA_ENDING.realms(numberWord(r.realms), r.realms === 1, r.queens.length ? names(r.queens) : null));
      if (r.violet.length >= 2) out.push(CODA_ENDING.violet(capital(numberWord(r.violet.length))));
      if (out.length < 3) out.push(CODA_ENDING.season(season));
      break;
    }
  }
  return out.slice(0, 3).join(" ");
}

/** The scene's narration with its coda woven in just before its last sentence, so the scene still ends on its own
 *  closing line (“Write the ending.”, “the pen hesitates”, Cang drawing his sword). */
export function withCoda(beatId: string, told: string, state: GameState, now = Date.now()): string {
  const coda = beatCoda(beatId, state, now);
  if (!coda) return told;
  let cut = -1;
  for (const m of told.matchAll(/[.!?…][”’]?\s+(?=[A-Z“‘*])/g)) cut = m.index! + m[0].length;
  return cut > 0 ? `${told.slice(0, cut)}${coda} ${told.slice(cut)}` : `${told} ${coda}`;
}

/** The beats that read the reign (for tests and the Chronicle). */
export const CODA_BEATS = ["ch8_b4", "ch9_b1", "ch9_b6", "ch10_b5", "ch11_b4h", "ch12_b1", "ch12_b4", "ch12_b6"] as const;
