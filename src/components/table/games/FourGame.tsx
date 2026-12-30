import React, { useEffect, useRef, useState } from "react";
import { FOUR_H, FOUR_W, fourColumns, fourDrop, fourLine, fourPick, fourRow, fourScore, fourStart, type FourBoard } from "../../../game/tableGames/four";
import type { Side } from "../../../game/tableGames/types";
import { haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { ponder, type TableGameProps } from "./types";

/** Four in a row: jade stones against theirs, dropped into a lacquer lattice. */
export const FourGame: React.FC<TableGameProps> = ({ skill, name, onBeat, onEnd }) => {
  const [board, setBoard] = useState<FourBoard>(fourStart);
  const [turn, setTurn] = useState<Side>(1);
  const [last, setLast] = useState(-1);
  const line = fourLine(board);
  const over = Boolean(line) || !fourColumns(board).length;
  const cb = useRef({ onBeat, onEnd });
  cb.current = { onBeat, onEnd };

  const drop = (col: number, side: Side) => {
    const next = fourDrop(board, col, side);
    if (!next) return;
    const before = fourScore(board, side);
    setLast(fourRow(board, col) * FOUR_W + col);
    setBoard(next);
    setTurn(side === 1 ? 2 : 1);
    if (side === 1) haptic.stamp();
    else haptic.select();
    const gain = fourScore(next, side) - before;
    window.setTimeout(() => cb.current.onBeat(gain >= 9 ? (side === 1 ? "yours" : "hers") : "move", Math.sign(Math.trunc(fourScore(next, 1) / 8))), 380);
  };

  useEffect(() => {
    if (over || turn !== 2) return;
    const t = window.setTimeout(() => drop(fourPick(board, 2, skill, Math.random), 2), ponder());
    return () => window.clearTimeout(t);
  }, [turn, board]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!over) return;
    const who = line ? board[line[0]] : 0;
    const mine = board.filter((x) => x === 1).length;
    if (who === 1) haptic.success();
    else if (who === 2) haptic.fail();
    const t = window.setTimeout(
      () => cb.current.onEnd({ end: who === 1 ? "won" : who === 2 ? "lost" : "drawn", good: who === 1 && mine <= 11, line: who ? `Four in a row · ${mine} stones` : "The board is full" }),
      1700
    );
    return () => window.clearTimeout(t);
  }, [over]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
      <TurnLine you={turn === 1} over={over} name={name} />
      <div className="tb-four relative" style={{ aspectRatio: `${FOUR_W} / ${FOUR_H}` }}>
        <div className="tb-four-back absolute inset-0 rounded-lg" />
        {board.map((s, i) =>
          s ? (
            <span
              key={i}
              className={cx("tb-stone tb-fall absolute", s === 1 ? "tb-stone-you" : "tb-stone-her", line?.includes(i) && "tb-stone-won", !line && i === last && "tb-stone-last")}
              style={{ left: `${((i % FOUR_W) * 100) / FOUR_W}%`, top: `${(Math.floor(i / FOUR_W) * 100) / FOUR_H}%`, width: `${100 / FOUR_W}%`, height: `${100 / FOUR_H}%`, "--fall": `${-(Math.floor(i / FOUR_W) + 1) * 100}%` } as React.CSSProperties}
            >
              <i />
            </span>
          ) : null
        )}
        <div className="tb-four-front pointer-events-none absolute inset-0 rounded-lg" style={{ "--c": `${100 / FOUR_W}%`, "--r": `${100 / FOUR_H}%` } as React.CSSProperties} />
        <div className="absolute inset-0 flex">
          {Array.from({ length: FOUR_W }, (_, c) => (
            <button key={c} type="button" data-haptic="none" aria-label={`Drop a stone in column ${c + 1}`} disabled={over || turn !== 1 || board[c] !== 0} onClick={() => drop(c, 1)} className="tb-four-col h-full flex-1" />
          ))}
        </div>
      </div>
    </div>
  );
};

/** Whose turn it is, on one quiet line above the board. */
export const TurnLine: React.FC<{ you: boolean; over?: boolean; name: string; left?: React.ReactNode; right?: React.ReactNode }> = ({ you, over, name, left, right }) => (
  <div className="mb-2 flex w-full items-center justify-between px-1 text-[12px] font-semibold tabular-nums text-white/80">
    <span className={cx("tb-turn", you && !over && "tb-turn-on")}>
      <i className="tb-dot tb-dot-you" /> You{left !== undefined && <b className="ml-1.5 text-white">{left}</b>}
    </span>
    <span className={cx("tb-turn", !you && !over && "tb-turn-on")}>
      {right !== undefined && <b className="mr-1.5 text-white">{right}</b>}
      {name} <i className="tb-dot tb-dot-her" />
    </span>
  </div>
);
