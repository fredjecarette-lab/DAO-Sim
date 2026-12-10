// Who else is in a scene? Talks, notes and court scenes that bring in another companion wait
// until that companion has joined the sect, so you never meet someone in a scene before you've
// met them in the game. A domain sovereign counts as met once you have held court with her (when the caller
// passes chatHistory). Lines that refer to someone only by an epithet ("the frost saintess") list them in
// `needs` (game/storyGate.ts).

import type { Companion } from "../../types/game";

const TITLES = /^(Fairy|Demoness|Princess|Matron|Queen|War-Queen|Empress|Saintess|Matriarch)\s+/;

let patterns: { id: string; rx: RegExp }[] | null = null;
function getPatterns(companions: Companion[]) {
  if (!patterns) {
    patterns = companions.map((c) => {
      const name = c.name.replace(TITLES, "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return { id: c.id, rx: new RegExp(`\\b${name}\\b`) };
    });
  }
  return patterns;
}

const CACHE = new Map<string, string[]>();

/** Other companions named in this text (cached by key). */
export function namedCompanions(key: string, text: string, companions: Companion[], selfIds: string[] = []): string[] {
  let hit = CACHE.get(key);
  if (!hit) {
    hit = getPatterns(companions)
      .filter((p) => p.rx.test(text))
      .map((p) => p.id);
    CACHE.set(key, hit);
  }
  return selfIds.length ? hit.filter((id) => !selfIds.includes(id)) : hit;
}

/** The companions this text brings in who haven't joined yet (see missingCostars). */
export function absentCostars(
  key: string,
  text: string,
  companions: Companion[],
  selfIds: string[] = [],
  chats?: Record<string, unknown[] | undefined>
): string[] {
  const ids = namedCompanions(key, text, companions, selfIds);
  if (ids.length === 0) return ids;
  const byId = new Map(companions.map((c) => [c.id, c]));
  return ids.filter((id) => {
    const c = byId.get(id);
    if (!c || c.recruited) return false;
    if (c.staysInDomain) return chats ? (chats[id]?.length ?? 0) === 0 : false;
    return true;
  });
}

/** True if the text brings in a sect companion who hasn't joined yet. */
export function missingCostars(
  key: string,
  text: string,
  companions: Companion[],
  selfIds: string[] = [],
  /** Who you have spoken with (GameState.chatHistory): a sovereign in her own domain counts as met once you have
   *  held court with her (playtest: notes named Leng Shuang or Feng Ling before you had met them). */
  chats?: Record<string, unknown[] | undefined>
): boolean {
  const ids = namedCompanions(key, text, companions, selfIds);
  if (ids.length === 0) return false;
  const byId = new Map(companions.map((c) => [c.id, c]));
  return ids.some((id) => {
    const c = byId.get(id);
    if (!c || c.recruited) return false;
    if (c.staysInDomain) return chats ? (chats[id]?.length ?? 0) === 0 : false;
    return true;
  });
}

/**
 * Has the player met this companion in this life? Recruited, waiting at the gate, or spoken with
 * (a domain sovereign you have visited). Relationship lists (who she is close to, entwined fates,
 * court bonds) name only people the player has met, so the web fills in as the sect grows.
 */
export function hasMetCompanion(
  state: { companions: Companion[]; chatHistory?: Record<string, unknown[]>; gateArrivals?: Record<string, number> },
  id: string
): boolean {
  const c = state.companions.find((x) => x.id === id);
  if (!c) return false;
  return Boolean(c.recruited || (state.chatHistory?.[id]?.length ?? 0) > 0 || state.gateArrivals?.[id]);
}
