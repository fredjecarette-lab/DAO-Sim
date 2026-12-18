// App-wide navigation for deep components (workshop commissions, journal rows…) that would
// otherwise need a callback threaded through five layers. Provided by App.
import { createContext, useContext } from "react";
import type { JumpTarget } from "../../types/game";

export interface GameNav {
  /** Same routes as the Next-step slip: (tab, sub). `("companions", "quest:<id>")` opens her Quests tab. */
  jump: (tab: JumpTarget, sub?: string) => void;
  /** Whether a place is open in this game (a story-led game keeps unopened halls shut). */
  canGo?: (tab: JumpTarget, sub?: string) => boolean;
}

export const GameNavContext = createContext<GameNav | null>(null);
export const useGameNav = () => useContext(GameNavContext);
