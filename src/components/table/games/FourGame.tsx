import React, { useEffect, useRef, useState } from "react";
import { FOUR_H, FOUR_W, fourColumns, fourDrop, fourLine, fourPick, fourRow, fourScore, fourStart, type FourBoard } from "../../../game/tableGames/four";
import { fourCue } from "../../../game/tableGames/cues";
import type { Side } from "../../../game/tableGames/types";
import { haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { Burst, Stone, TurnLine, tableArt } from "./art";
import { ponder, type TableGameProps } from "./types";

/** Four in a row: jade stones against theirs, dropped into a lacquer lattice. */
export const FourGame: React.FC<TableGameProps> = ({ skill, name, companionId, back, paused, onBeat, onEnd }) => {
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
    window.setTimeout(() => cb.current.onBeat(gain >= 9 ? (side === 1 ? "yours" : "hers") : "move", Math.sign(Math.trunc(fourScore(next, 1) / 8)), fourCue(board, col, side)), 380);
  };

  useEffect(() => {
    if (over || turn !== 2 || paused) return;
    const t = window.setTimeout(() => drop(fourPick(board, 2, skill, Math.random), 2), ponder());
    return () => window.clearTimeout(t);
  }, [turn, board, paused]); // eslint-disable-line react-hooks/exhaustive-deps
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

  const at = (i: number): React.CSSProperties => ({ left: `${((i % FOUR_W) * 100) / FOUR_W}%`, top: `${(Math.floor(i / FOUR_W) * 100) / FOUR_H}%`, width: `${100 / FOUR_W}%`, height: `${100 / FOUR_H}%` });
  return (
    <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
      <TurnLine you={turn === 1} over={over} name={name} companionId={companionId} />
      {/* A carved screen of moon windows over their own country; the stones fall behind it. */}
      <div className="tb-four relative">
        <div className="absolute inset-[3%] overflow-hidden rounded-md bg-[#120a10]">
          {back && <img src={back} alt="" draggable={false} className="tb-four-view absolute inset-0 h-full w-full object-cover" />}
          <span className="tb-four-dusk absolute inset-0" />
        </div>
        <div className="tb-four-area absolute">
          {board.map((s, i) =>
            s ? (
              <span key={i} className={cx("tb-fall absolute", line?.includes(i) && "tb-stone-won", line && !line.includes(i) && "tb-stone-rest")} style={{ ...at(i), "--fall": `${-(Math.floor(i / FOUR_W) + 1) * 100}%`, "--ms": `${260 + Math.floor(i / FOUR_W) * 55}ms` } as React.CSSProperties}>
                <Stone kind="face" side={s} companionId={companionId} className="absolute inset-[5%] h-[90%] w-[90%]" />
              </span>
            ) : null
          )}
        </div>
        <img src={tableArt("four")} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full" />
        <div className="tb-four-area absolute">
          {!line && last >= 0 && <span key={last} className="tb-last absolute" style={at(last)} />}
          {line?.map((i, n) => <span key={`w${i}`} className="tb-glow absolute" style={{ ...at(i), animationDelay: `${n * 110}ms` }} />)}
          {line && <Burst big gold x={`${((line[1] % FOUR_W) + (line[2] % FOUR_W) + 1) * (50 / FOUR_W)}%`} y={`${(Math.floor(line[1] / FOUR_W) + Math.floor(line[2] / FOUR_W) + 1) * (50 / FOUR_H)}%`} />}
          <div className="absolute inset-0 flex">
            {Array.from({ length: FOUR_W }, (_, c) => (
              <button key={c} type="button" data-haptic="none" aria-label={`Drop a stone in column ${c + 1}`} disabled={over || turn !== 1 || board[c] !== 0} onClick={() => drop(c, 1)} className="tb-four-col h-full flex-1" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
