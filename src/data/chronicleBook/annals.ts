// The annals of the reign, set into the Chronicle between the story's scenes (game/reign.ts records what happened
// and when). Short entries in the book's voice: second person, past tense, the weight of a court historian.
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
  /** A wedding: as Principal Consort, or as a consort; 2 variants each, 1-2 sentences with {who}. */
  wedding: { principal: string[]; consort: string[] };
  /** A breakthrough into a cultivation realm, by realm index (1-13, REALM_NAMES_SHORT): 1-2 sentences. */
  realm: Record<string, string>;
  /** A companion's fate thread turned violet (game/unwritten.ts): variants, 1-2 sentences with {who}. */
  unwritten?: string[];
  /** The Concord of Thrones (game/concord.ts): a couple sealed (`kiss_<a>_<b>`) or the whole court met, by scene id. */
  concord?: Record<string, string>;
}

import { ANNALS_RULINGS } from "./annalsRulings";
import { ANNALS_REST } from "./annalsRest";

export const ANNALS: ReignAnnals = { ...ANNALS_REST, ruling: ANNALS_RULINGS };
