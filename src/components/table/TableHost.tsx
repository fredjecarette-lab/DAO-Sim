import React from "react";
import { tableOpen } from "../../game/gameTable";
import type { GameState } from "../../types/game";
import { closeGameTable, useGameTable } from "../../utils/gameTableOpen";
import { TableScene } from "./TableScene";

/** The game table over whatever screen it was opened from (a maiden's hall, a companion's page, the Abode). */
export const TableHost: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>> }> = ({ game, setGame }) => {
  const id = useGameTable();
  const c = id ? game.companions.find((x) => x.id === id) : undefined;
  return c && tableOpen(game, c.id) ? <TableScene key={c.id} game={game} companion={c} act={setGame} onClose={closeGameTable} /> : null;
};
