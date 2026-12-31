import React from "react";
import { shortName } from "../../data/domains";
import type { Tie } from "../../data/ties";
import type { TieNow } from "../../game/ties";
import type { GameState } from "../../types/game";
import { smallArt } from "../../utils/smallArt";
import { cx } from "../ui";
import "../reign/reign.css";
import "./ties.css";

export const nameOf = (game: GameState, id: string): string => shortName(game.companions.find((c) => c.id === id)?.name ?? id);

/** “Su Tang waits on Ming Yue”; at the first step, who asks. */
export const waitsLine = (game: GameState, x: Pick<TieNow, "waits" | "step">): string =>
  x.waits ? `${nameOf(game, x.waits)} waits on ${nameOf(game, x.step.who)}` : `${nameOf(game, x.step.who)} asks for you`;

const Face: React.FC<{ game: GameState; id: string; size: number }> = ({ game, id, size }) => {
  const url = game.companions.find((c) => c.id === id)?.portraitUrl;
  return (
    <span className="rt-face relative block shrink-0 overflow-hidden rounded-full" style={{ width: size, height: size }}>
      {url && <img src={smallArt(url) ?? url} alt="" decoding="async" className="h-full w-full object-cover object-top" />}
    </span>
  );
};
/** Who waits, a thread of beads, and whom they wait on. */
export const WaitFaces: React.FC<{ game: GameState; from?: string; to: string; size?: number; className?: string }> = ({ game, from, to, size = 40, className }) => (
  <span className={cx("flex shrink-0 items-center", className)}>
    {from && (
      <>
        <Face game={game} id={from} size={Math.round(size * 0.78)} />
        <span aria-hidden className="tie-thread mx-1">
          <i />
          <i />
          <i />
        </span>
      </>
    )}
    <Face game={game} id={to} size={size} />
  </span>
);

/** A bead for each step. */
export const TieBeads: React.FC<{ tie: Tie; at: number; className?: string }> = ({ tie, at, className }) => (
  <span className={cx("flex items-center gap-1", className)} aria-label={`${Math.min(at + 1, tie.steps.length)} of ${tie.steps.length}`}>
    {tie.steps.map((_, i) => (
      <i key={i} className={cx("road-bead", i < at && "road-bead-lived", i === at && "road-bead-here")} />
    ))}
  </span>
);
