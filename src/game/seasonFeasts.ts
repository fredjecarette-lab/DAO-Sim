// The seasons' feasts (game/seasons.ts): what the Lantern Festival's wish and Season's Eve give, and their records.
import { featureOpen } from "./storyUnlocks";
import type { Companion, GameState } from "../types/game";
import { calculateEconomyRates } from "../data/gameData";
import { appendLog } from "./engine";
import { lingerieUnlocked } from "../data/companionIllustrations";
import { seasonWriting } from "../data/seasons";
import { gainQi, qiFromPct } from "./qi";
import { SEASON_TUNING as T, festivalHost, seasonNow, type FestivalWishKind, type Season } from "./seasons";

export interface WishReward {
  stones?: number;
  qi?: number;
  affection?: number;
  trust?: number;
}

/** What each of the three wishes brings now: for the sect, for your Dao, for her (or him). */
export function wishRewards(state: GameState): [WishReward, WishReward, WishReward] {
  const rates = calculateEconomyRates(state);
  const stones = Math.max(500, Math.round((rates.stonesPerSec * 3600 * T.wishStoneHours) / 10) * 10);
  return [{ stones }, { qi: qiFromPct(state, T.wishQiPct) }, { affection: T.wishAffection, trust: T.wishTrust }];
}

export const hasSeasonWriting = (id: string) => Boolean(seasonWriting(id));

/** This week's host, among companions with festival writing. */
// In a story-led game the festival waits until the tale has opened gatherings: a refugee who joined a minute ago
// hung forty-three lanterns with you, and one wish paid three times the purse (second quality check, Dec 2026).
export const lanternHost = (state: GameState, now = Date.now()): Companion | null =>
  featureOpen(state, "gatherings") ? festivalHost(state, now, hasSeasonWriting) : null;

/** Go to the festival with `hostId` and make wish `wish`: its reward, the lantern kept, a little warmth either way. */
export function takeFestival(state: GameState, hostId: string, wish: FestivalWishKind, now = Date.now()): GameState {
  const week = seasonNow(now).week;
  if ((state.seasons?.festivals ?? []).some((f) => f.week === week)) return state;
  const host = state.companions.find((c) => c.id === hostId);
  if (!host) return state;
  const r = wishRewards(state)[wish];
  let next: GameState = {
    ...state,
    seasons: { ...state.seasons, festivals: [...(state.seasons?.festivals ?? []), { week, id: hostId, wish, at: now }] },
    companions: state.companions.map((c) =>
      c.id === hostId
        ? { ...c, affection: Math.min(100, c.affection + 2 + (r.affection ?? 0)), trust: Math.min(100, c.trust + (r.trust ?? 0)) }
        : c
    ),
  };
  if (r.stones) next = { ...next, stones: next.stones + r.stones };
  if (r.qi) next = gainQi(next, r.qi);
  const keepsake = seasonWriting(hostId)?.festival.keepsake.name;
  return { ...next, log: appendLog(next.log, next.day, `The Lantern Festival with ${host.name}${keepsake ? `: ${keepsake} kept` : ""}.`) };
}

/** The women who may see this season in with you: recruited, after her first night, with words for it. */
export function eveCompanions(state: GameState): Companion[] {
  return state.companions.filter((c) => c.recruited && c.gender === "female" && lingerieUnlocked(c) && Boolean(seasonWriting(c.id)?.nights));
}

/** Share Season's Eve with her: once a season; `answer` is what you told her (her book retells it). */
export function shareEve(state: GameState, id: string, answer?: number, now = Date.now()): GameState {
  const s = seasonNow(now);
  if ((state.seasons?.nights ?? []).some((n) => n.week === s.week)) return state;
  const her = state.companions.find((c) => c.id === id);
  if (!her) return state;
  const season: Season = s.season;
  return {
    ...state,
    seasons: { ...state.seasons, nights: [...(state.seasons?.nights ?? []), { week: s.week, id, season, answer, at: now }] },
    companions: state.companions.map((c) =>
      c.id === id ? { ...c, affection: Math.min(100, c.affection + T.eveAffection), trust: Math.min(100, c.trust + T.eveTrust) } : c
    ),
    log: appendLog(state.log, state.day, `${her.name} saw ${season} in with you.`),
  };
}
