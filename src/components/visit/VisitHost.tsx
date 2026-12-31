import React from "react";
import { visitOf } from "../../data/visits";
import type { GameState } from "../../types/game";
import { openGameTable } from "../../utils/gameTableOpen";
import { openUndertaking } from "../../utils/undertakingOpen";
import { closeVisit, useVisit } from "../../utils/visitOpen";
import { VisitScene } from "./VisitScene";

/** The companion you have gone to, over whatever screen you went from. */
export const VisitHost: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>>; onFreeTalk: (id: string) => void }> = ({ game, setGame, onFreeTalk }) => {
  const id = useVisit();
  if (!id || !visitOf(id) || !game.companions.some((c) => c.id === id)) return null;
  return (
    <VisitScene
      key={id}
      game={game}
      id={id}
      setGame={setGame}
      onClose={closeVisit}
      onGo={(to) => {
        closeVisit();
        if (to === "table") openGameTable(id);
        else if (to === "free") onFreeTalk(id);
        else openUndertaking(id, to === "work" ? "work" : "page");
      }}
    />
  );
};
