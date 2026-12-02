// The lasting perks of the regional gazetteers (game/gazetteers.ts), read by the gathering and hunting engines. Only
// data imports here, so the bonus code can use it without pulling in the engines.
import type { GameState } from "../types/game";
import { ZONES } from "../data/martial/zones";
import { regionIndexOf } from "../data/regions";
import { GATHERING_NODES } from "../data/skills/nodes";

export const GAZETTEER_GATHER_SPEED = 0.05;
export const GAZETTEER_HUNT_XP = 0.1;
export const GAZETTEER_RARE_MULT = 1.5;
export const GAZETTEER_SPOILS = 0.1;

const tierAt = (state: GameState, zi: number) => state.gazetteers?.[ZONES[zi]?.id ?? ""] ?? 0;
// Built on first use (the data modules may still be loading when this one is).
let nodeRegion: Map<string, number> | null = null;
const regionOfNode = (nodeId: string) => (nodeRegion ??= new Map(GATHERING_NODES.map((n) => [n.id, regionIndexOf(n)]))).get(nodeId);

/** Extra gathering speed at a spot (Novice chapter of its region). */
export const gazetteerGatherSpeed = (state: GameState, nodeId: string) => {
  const zi = regionOfNode(nodeId);
  return zi !== undefined && tierAt(state, zi) >= 1 ? GAZETTEER_GATHER_SPEED : 0;
};
/** Rare-find multiplier at a spot (Master chapter). */
export const gazetteerRareMult = (state: GameState, nodeId: string) => {
  const zi = regionOfNode(nodeId);
  return zi !== undefined && tierAt(state, zi) >= 3 ? GAZETTEER_RARE_MULT : 1;
};
/** Extra hunting experience on a region's grounds (Adept chapter). */
export const gazetteerHuntXp = (state: GameState, zi: number) => (tierAt(state, zi) >= 2 ? GAZETTEER_HUNT_XP : 0);
/** Extra hunting spoils on a region's grounds (Master chapter). */
export const gazetteerSpoils = (state: GameState, zi: number) => (tierAt(state, zi) >= 3 ? GAZETTEER_SPOILS : 0);
