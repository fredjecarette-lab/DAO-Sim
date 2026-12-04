import type { Companion, GameState } from "../types/game";
import { getWork, mateMap } from "./workTogether";

/**
 * Who strolls the sect map (eight spots on the stairs): those holding a post first (stewards, overseers,
 * companions working beside you), then the warmest bonds. A big roster never crowds the stairs.
 */
export function sectWalkers(state: GameState, companions: Companion[], max: number): Companion[] {
  const here = companions.filter((c) => c.recruited && !c.staysInDomain);
  const posts: string[] = [
    ...Object.values(state.stewards ?? {}),
    ...Object.values((state.lifeSkills?.overseers ?? {}) as Record<string, { companionId?: string } | undefined>).map((o) => o?.companionId),
    ...Object.values(mateMap(getWork(state))),
  ].filter((id): id is string => Boolean(id));
  const rank = (c: Companion) => {
    const i = posts.indexOf(c.id);
    return i >= 0 ? i : posts.length + 1;
  };
  return [...here]
    .sort((a, b) => rank(a) - rank(b) || (b.affection ?? 0) + (b.trust ?? 0) - ((a.affection ?? 0) + (a.trust ?? 0)))
    .slice(0, max);
}
