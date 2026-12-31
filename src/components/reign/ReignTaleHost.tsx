import React from "react";
import { answerTale, reignTale, reignTaleState, taleReady } from "../../game/reignTales";
import type { GameState } from "../../types/game";
import { closeReignTale, useReignTale } from "../../utils/reignTaleOpen";
import { ReignTaleScene } from "./ReignTaleScene";

/** The open Tale of the Reign, over whatever screen it was opened from. */
export const ReignTaleHost: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>> }> = ({ game, setGame }) => {
  const open = useReignTale();
  const tale = open ? reignTale(open.id) : undefined;
  if (!open || !tale) return null;
  const told = open.again ? reignTaleState(game).done.find((d) => d.id === tale.id) : undefined;
  if (open.again && !told) return null;
  const now = taleReady(game, Date.now());
  // The part as it stands; once answered, the scene keeps what it opened with until it is closed.
  const part = now?.tale.id === tale.id ? now.part : 0;
  const answers = told?.answers ?? (now?.tale.id === tale.id ? now.answers : []);
  return (
    <ReignTaleScene
      key={`${tale.id}-${open.again}`}
      game={game}
      tale={tale}
      part={part}
      answers={answers}
      again={open.again}
      onAnswer={(i) => setGame((prev) => answerTale(prev, tale.id, i, Date.now()))}
      onClose={closeReignTale}
    />
  );
};
