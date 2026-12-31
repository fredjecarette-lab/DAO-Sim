// What waits on Companions › Stories: undertakings that want you, and a Tale of the Reign that can go on.
import type { GameState } from "../types/game";
import { taleReady } from "./reignTales";
import { tieReady } from "./ties";
import { undertakingList, undertakingWaits, undertakingProgress } from "./undertakings";

export function storiesWaiting(state: GameState, now: number): number {
  const mine = undertakingList(state, now).filter((x) => undertakingProgress(state, x.u.id) && undertakingWaits(state, x.u.id, now)).length;
  return mine + (taleReady(state, now) ? 1 : 0) + tieReady(state, now).filter((x) => x.at > 0).length;
}
