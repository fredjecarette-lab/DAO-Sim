// Court patronage: fund each companion's own venture with Spirit Stones (the big late-game sink).
// Three tiers per venture; each opens a short scene, raises affection and adds a small permanent
// bonus (summed into the life bonuses in src/data/skills/bonuses.ts).

import type { Companion, GameState } from "../types/game";
import type { BuffEffects } from "../types/skills";
import type { PatronageVenture } from "../types/patronage";
import { VENTURES } from "../data/patronage/ventures";

export const PATRONAGE_RULES = {
  /** Spirit Stones for tier 1 / 2 / 3. */
  costs: [100_000, 500_000, 2_500_000] as const,
  /** She has to trust you with her dream first. */
  minAffection: 40,
  /** Affection gained per tier funded. */
  affection: 4,
};

const BY_ID = new Map(VENTURES.map((v) => [v.companionId, v]));

export function ventureFor(id: string): PatronageVenture | undefined {
  return BY_ID.get(id);
}

/** Tiers funded so far (0–3). */
export function patronageTier(state: GameState, id: string): number {
  return Math.max(0, Math.min(3, state.patronage?.[id] ?? 0));
}

/** Recruited, or a sovereign of an allied court who likes you enough. */
export function canSponsor(c: Companion): boolean {
  return (c.recruited || Boolean(c.staysInDomain)) && c.affection >= PATRONAGE_RULES.minAffection;
}

export function nextPatronageCost(state: GameState, id: string): number | null {
  const t = patronageTier(state, id);
  return t >= 3 ? null : PATRONAGE_RULES.costs[t];
}

export function fundVenture(state: GameState, id: string): GameState {
  const v = ventureFor(id);
  const c = state.companions.find((x) => x.id === id);
  const cost = nextPatronageCost(state, id);
  if (!v || !c || cost === null || !canSponsor(c) || state.stones < cost) return state;
  const tier = patronageTier(state, id);
  return {
    ...state,
    stones: state.stones - cost,
    patronage: { ...(state.patronage ?? {}), [id]: tier + 1 },
    companions: state.companions.map((x) =>
      x.id === id ? { ...x, affection: Math.min(100, x.affection + PATRONAGE_RULES.affection) } : x
    ),
    log: [`Day ${state.day}: You funded ${v.name}: ${v.tiers[tier].title}.`, ...state.log].slice(0, 30),
  };
}

/** Every funded tier's permanent bonus. */
export function patronageEffects(state: GameState): BuffEffects[] {
  const out: BuffEffects[] = [];
  for (const [id, n] of Object.entries(state.patronage ?? {})) {
    const v = BY_ID.get(id);
    if (!v) continue;
    for (let i = 0; i < Math.min(3, n); i++) out.push(v.tiers[i].effects);
  }
  return out;
}
