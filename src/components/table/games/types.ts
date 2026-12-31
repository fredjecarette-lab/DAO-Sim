import type { RoundEnd } from "../../../game/gameTable";

/** What a game tells the table, so they can say something about it. */
export type Beat = "yours" | "hers" | "move" | "start" | "shuffle";
export interface TableGameProps {
  /** How well they play now (0..1). */
  skill: number;
  companionId: string;
  /** Their country or the Abode, painted. */
  back?: string;
  /** Short name, for a score line. */
  name: string;
  /** Your best in this game with them. */
  best?: number;
  /** `lead`: above 0 when you stand better, below when they do. `cue`: what the move was (game/tableGames/cues.ts). */
  onBeat: (beat: Beat, lead: number, cue?: string) => void;
  /** The rules lie open over the game: nobody moves until they are put away. */
  paused?: boolean;
  onEnd: (r: { end: RoundEnd; good: boolean; score?: number; line: string }) => void;
}
/** How long they think before a move. */
export const ponder = () => 650 + Math.random() * 650;
