// The annals of the reign, set into the Chronicle between the story's scenes (game/reign.ts records what happened
// and when). Short entries in the book's voice: second person, past tense, the weight of a court historian who loves
// the Sovereign and fears the Script. Never an instruction, never game talk. Until the Upper Tribunal (ch9_b6, see
// game/reveal.ts) the record does not state his age: it may hint (“older than you looked”), never say ten thousand years.
// Arrivals recall where the story first met each companion; conquests record the faction broken, never the Son of
// Destiny's own fate, which belongs to the chapter's climax.
// {who} is the companion concerned (her name); {name}, {surname}, {fullName} the Sovereign (rarely needed).

export interface ReignAnnals {
  /** A realm taken for the first time, by realm id (REALM_TARGETS): 2-3 sentences. */
  conquest: Record<string, string>;
  /** A ruling in the Hall of the Sovereign, by `${petition id}:${ruling index}`: 1-2 sentences, the case and the ruling. */
  ruling: Record<string, string>;
  /** A companion joining Cloudpeak, by companion id: 1-2 sentences. */
  arrival: Record<string, string>;
  /** An office given, by office id: 1 sentence with {who}. */
  office: Record<string, string>;
  /**
   * A wedding: as Principal Consort, or as a consort. `byCompanion` holds each woman's own pair, in her register;
   * the shared lines (1-2 sentences with {who}) are the fallback.
   */
  wedding: { principal: string[]; consort: string[]; byCompanion?: Record<string, { principal: string; consort: string }> };
  /** A breakthrough into a cultivation realm, by realm index (1-13, REALM_NAMES_SHORT): 1-2 sentences. */
  realm: Record<string, string>;
  /** A companion's fate thread turned violet (game/unwritten.ts): variants, 1-2 sentences with {who} (the fallback). */
  unwritten?: string[];
  /** The same, in each companion's own words: the part the Script wrote, and the violet your Fate Sight saw. */
  unwrittenBy?: Record<string, string>;
  /** The Concord of Thrones (game/concord.ts): a couple sealed (`kiss_<a>_<b>`) or the whole court met, by scene id. */
  concord?: Record<string, string>;
}

import { ANNALS_RULINGS } from "./annalsRulings";
import { ANNALS_D } from "../throne/petitionsD";
import { ANNALS_REST } from "./annalsRest";

export const ANNALS: ReignAnnals = { ...ANNALS_REST, ruling: { ...ANNALS_RULINGS, ...ANNALS_D } };
