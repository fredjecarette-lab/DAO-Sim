// The Inner Circle: up to five companions you pin as your closest. With 41 companions, giving every
// one equal voice floods the court with badges; the circle decides who seeks you out, who writes after
// a breakthrough and who raises a badge. Everyone else stays content: nothing decays, and their notes
// still arrive quietly in their history whenever they do write.

import type { GameState } from "../types/game";

export const INNER_CIRCLE_MAX = 5;

export function innerCircle(state: Pick<GameState, "innerCircle">): string[] {
  return state.innerCircle ?? [];
}

export function inInnerCircle(state: Pick<GameState, "innerCircle">, id: string): boolean {
  return innerCircle(state).includes(id);
}

/** Pin or unpin; null when the circle is already full. */
export function toggleInnerCircle(state: GameState, id: string): GameState | null {
  const circle = innerCircle(state);
  if (circle.includes(id)) return { ...state, innerCircle: circle.filter((x) => x !== id) };
  if (circle.length >= INNER_CIRCLE_MAX) return null;
  return { ...state, innerCircle: [...circle, id] };
}
