// The Shadow Hall's informant network. The hall was one button and a level that paid only on a conquest (two in a
// month of play; audit, Dec 2026). Its informants now do three standing things, none of which asks for a tap:
// - they are posted, by themselves, in the regions in most need (the lowest Order among the grounds you can reach)
//   and raise Order there day by day, while you are away too: at 70 a region gives +10% hunt spoils and petition
//   rewards (throneBonus.orderBoost), which only a ruling could move before;
// - they bring warning: a threat under your shadow (game/shadow.ts) waits longer for you, and from Lv.3 a foe that
//   would flee at your name is sent off in your name when you could not come in time (it used to pass as left);
// - they seek rumours: so many a day (it had no limit at all, while the rumours that come by themselves have one).
// The old perks stay: campaign spoils and Influence per conquest.

import type { GameState } from "../types/game";
import { ZONES } from "../data/martial/zones";
import { THRONE_RULES, getThrone, regionOrder } from "./throneBonus";
import { zoneUnlocked } from "./martialEngine";
import { hallWorkMult } from "../data/sectBuildings";

export const NET_RULES = {
  /** A threat waits this many hours longer for you, per hall level. */
  warnHoursPerLevel: 2,
  /** From this level the hall sends off, in your name, the foes that would flee at it. */
  answerLevel: 3,
  /** A watched region's Order rises by this much a day, to this at most (above the 70 that pays, so one hard
   *  ruling does not lose it). */
  orderPerDay: 4,
  orderTo: 80,
  /** Days of watching made up after time away, at most. */
  maxDays: 60,
} as const;

const DAY = 86_400_000;

export const netLevel = (state: Pick<GameState, "buildings">): number => state.buildings?.shadow_hall ?? 0;

/** Informants the hall keeps: one, and one more every second level. */
export const informants = (level: number): number => (level <= 0 ? 0 : 1 + Math.floor(level / 2));

/** Rumours that can be sought in a day: one, and one more every second level of the hall (it was every third: a
 *  Lv.4 hall sought two, and its levels between showed nothing). */
export const soughtPerDay = (level: number): number => 1 + Math.floor(Math.max(0, level) / 2);

/** Hours a threat waits longer for you. */
export const warnHours = (state: Pick<GameState, "buildings">): number => netLevel(state) * NET_RULES.warnHoursPerLevel;

/** Order a watched region gains in a day; the hall's master raises it (data/sectBuildings.ts HALL_WORK). */
export const orderPerDay = (state: Pick<GameState, "buildings" | "buildingMasters" | "companions">): number =>
  // Whole points, rounded up: any master adds at least one.
  Math.ceil(NET_RULES.orderPerDay * hallWorkMult(state, "shadow_hall"));

/** The hall answers for you when the foe would have fled anyway. */
export const hallAnswers = (state: Pick<GameState, "buildings">): boolean => netLevel(state) >= NET_RULES.answerLevel;

const pickWatched = (order: (zi: number) => number, open: number[], n: number): number[] =>
  open
    .filter((zi) => order(zi) < NET_RULES.orderTo)
    // The least settled first; between equals, the farther ground (where you hunt and where threats come).
    .sort((a, b) => order(a) - order(b) || b - a)
    .slice(0, n);

/** The regions the informants watch now. */
export function watchedRegions(state: GameState): number[] {
  const open = ZONES.map((_, zi) => zi).filter((zi) => zoneUnlocked(state, zi));
  return pickWatched((zi) => regionOrder(state, zi), open, informants(netLevel(state)));
}

/** The watch's work since it was last counted: whole days of Order, each day for the regions watched that day. */
export function stepNetwork(state: GameState, now = Date.now()): GameState {
  const level = netLevel(state);
  if (level <= 0) return state;
  const at = state.shadowNet?.at;
  if (!at || at > now) return { ...state, shadowNet: { ...state.shadowNet, at: now } };
  const days = Math.floor((now - at) / DAY);
  if (days < 1) return state;
  const open = ZONES.map((_, zi) => zi).filter((zi) => zoneUnlocked(state, zi));
  const t = getThrone(state);
  const order = [...(t.order ?? [])];
  while (order.length < ZONES.length) order.push(THRONE_RULES.orderBase);
  const n = informants(level);
  const perDay = orderPerDay(state);
  for (let d = 0; d < Math.min(days, NET_RULES.maxDays); d += 1) {
    const watched = pickWatched((zi) => order[zi], open, n);
    if (!watched.length) break;
    for (const zi of watched) order[zi] = Math.min(NET_RULES.orderTo, order[zi] + perDay);
  }
  return { ...state, throne: { ...t, order }, shadowNet: { ...state.shadowNet, at: at + days * DAY } };
}
