// Pick something the player hasn't seen recently (a short memory of the last few events).

export const RECENT_MEMORY = 24;

/** A random item whose key isn't among the last `window` keys seen; else the least recently seen. */
export function pickFresh<T>(pool: T[], keyOf: (t: T) => string, recent: string[] = [], window = 8): T | undefined {
  if (pool.length === 0) return undefined;
  const lately = new Set(recent.slice(-window));
  const fresh = pool.filter((t) => !lately.has(keyOf(t)));
  if (fresh.length > 0) return fresh[Math.floor(Math.random() * fresh.length)];
  // Everything was seen lately: the one seen longest ago.
  return [...pool].sort((a, b) => recent.lastIndexOf(keyOf(a)) - recent.lastIndexOf(keyOf(b)))[0];
}

export function remember(recent: string[] | undefined, key: string): string[] {
  return [...(recent ?? []).filter((k) => k !== key), key].slice(-RECENT_MEMORY);
}

/**
 * A random item among those seen longest ago in a long record (`seen`, oldest first; never seen comes first): every
 * item has its turn before any comes round again (owner, Dec 2026: the Walk's events repeated within minutes).
 */
export function pickLeastSeen<T>(pool: readonly T[], keyOf: (t: T) => string, seen: readonly string[] = []): T | undefined {
  if (pool.length === 0) return undefined;
  const at = (t: T) => seen.lastIndexOf(keyOf(t));
  const oldest = Math.min(...pool.map(at));
  const turn = pool.filter((t) => at(t) === oldest);
  return turn[Math.floor(Math.random() * turn.length)];
}
