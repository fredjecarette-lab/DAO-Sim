// What the player knows of a companion's tastes. Loved and liked gifts are not shown up front any
// more (playtest, Nov 2026): you learn them by giving. Each gift tried with her is remembered, and
// only then is it marked Loved / Liked (on her Gifts tab, in the chat gift drawer and in About).

import type { GameState } from "../types/game";

export function giftsTried(state: Pick<GameState, "giftsTried">, companionId: string): string[] {
  const list = state.giftsTried?.[companionId];
  return Array.isArray(list) ? list : [];
}

export function giftKnown(state: Pick<GameState, "giftsTried">, companionId: string, giftKey: string): boolean {
  return giftsTried(state, companionId).includes(giftKey);
}

/** The save with this gift remembered as tried on her. */
export function rememberGift<T extends Pick<GameState, "giftsTried">>(state: T, companionId: string, giftKey: string): T {
  const tried = giftsTried(state, companionId);
  if (tried.includes(giftKey)) return state;
  return { ...state, giftsTried: { ...(state.giftsTried ?? {}), [companionId]: [...tried, giftKey] } };
}

/** Her loved / liked gifts that the player has discovered (keys). */
export function knownTastes(
  state: Pick<GameState, "giftsTried">,
  companionId: string,
  profile: { lovedGifts: string[]; likedGifts: string[] }
): { loved: string[]; liked: string[] } {
  const tried = new Set(giftsTried(state, companionId));
  return {
    loved: profile.lovedGifts.filter((k) => tried.has(k)),
    liked: profile.likedGifts.filter((k) => tried.has(k) && !profile.lovedGifts.includes(k)),
  };
}
