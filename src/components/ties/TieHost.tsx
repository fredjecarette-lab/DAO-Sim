import React from "react";
import { tieOf } from "../../data/ties";
import { answerTie, tieNow, tieRun, tiesState } from "../../game/ties";
import type { GameState } from "../../types/game";
import { closeTie, useTie } from "../../utils/tieOpen";
import { TieAgain, TieScene } from "./TieScene";

/** The open story between your people, over whatever screen it was opened from. */
export const TieHost: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>> }> = ({ game, setGame }) => {
  const open = useTie();
  // The step it was opened at: the scene stays on it once it is answered, and “To Ming Yue” opens the next.
  const [seen, setSeen] = React.useState<{ of: typeof open; at: number }>({ of: null, at: 0 });
  if (!open) return null;
  const tie = tieOf(open.id);
  if (!tie) return null;
  if (open.again) {
    const run = tieRun(game, tie.id);
    return run ? <TieAgain key={tie.id} game={game} tie={tie} answers={run.answers} onClose={closeTie} /> : null;
  }
  const x = tieNow(game, tie.id, Date.now());
  const at = seen.of === open ? seen.at : x?.at ?? tiesState(game).on.find((r) => r.id === tie.id)?.answers.length ?? 0;
  if (seen.of !== open) setSeen({ of: open, at });
  return <Held key={`${tie.id}-${at}`} game={game} x={x} onAnswer={(i) => setGame((prev) => answerTie(prev, tie.id, i, Date.now()))} />;
};
const Held: React.FC<{ game: GameState; x: ReturnType<typeof tieNow>; onAnswer: (i: number) => void }> = ({ game, x, onAnswer }) => {
  const [first] = React.useState(x);
  return first ? <TieScene game={game} x={first} onAnswer={onAnswer} onClose={closeTie} /> : null;
};
