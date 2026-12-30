import React, { useEffect, useMemo, useRef, useState } from "react";
import { DR_N, drApply, drCrowned, drMoves, drPick, drScore, drSide, drStart, type DrBoard, type DrMove } from "../../../game/tableGames/draughts";
import type { Side } from "../../../game/tableGames/types";
import { haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { TurnLine } from "./FourGame";
import { ponder, type TableGameProps } from "./types";

interface Man {
  id: number;
  sq: number;
  p: number;
  gone?: boolean;
}
const HOP_MS = 240;
/** So many moves each without a capture, and it is a draw. */
const QUIET = 24;

/** Draughts on a six by six board: tap a man, tap where it goes. A jump must be taken. */
export const DraughtsGame: React.FC<TableGameProps> = ({ skill, name, onBeat, onEnd }) => {
  const [board, setBoard] = useState<DrBoard>(drStart);
  const [men, setMen] = useState<Man[]>(() => drStart().flatMap((p, sq) => (p ? [{ id: sq, sq, p }] : [])));
  const [turn, setTurn] = useState<Side>(1);
  const [picked, setPicked] = useState<number | null>(null);
  const [moving, setMoving] = useState(false);
  const [quiet, setQuiet] = useState(0);
  const moves = useMemo(() => drMoves(board, turn), [board, turn]);
  const over = !moving && (!moves.length || quiet >= QUIET);
  const cb = useRef({ onBeat, onEnd });
  cb.current = { onBeat, onEnd };
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const later = (f: () => void, ms: number) => timers.current.push(window.setTimeout(f, ms));

  const play = (m: DrMove, side: Side) => {
    setPicked(null);
    setMoving(true);
    const next = drApply(board, m);
    m.path.forEach((to, i) =>
      later(() => {
        haptic[m.taken[i] !== undefined ? "stamp" : "select"]();
        setMen((list) => list.map((x) => (x.sq === (i ? m.path[i - 1] : m.from) && !x.gone ? { ...x, sq: to, p: i === m.path.length - 1 ? next[to] : x.p } : x.sq === m.taken[i] && !x.gone ? { ...x, gone: true } : x)));
      }, i * HOP_MS)
    );
    later(() => {
      setBoard(next);
      setQuiet((q) => (m.taken.length ? 0 : q + 1));
      setTurn(side === 1 ? 2 : 1);
      setMoving(false);
      const lead = drScore(next, 1);
      cb.current.onBeat(m.taken.length ? (side === 1 ? "yours" : "hers") : "move", lead > 12 ? 1 : lead < -12 ? -1 : 0);
    }, m.path.length * HOP_MS + 60);
  };

  useEffect(() => {
    if (over || moving || turn !== 2) return;
    const t = window.setTimeout(() => {
      const m = drPick(board, 2, skill, Math.random);
      if (m) play(m, 2);
    }, ponder());
    return () => window.clearTimeout(t);
  }, [turn, moving, board]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!over) return;
    const drawn = quiet >= QUIET && moves.length > 0;
    const won = !drawn && turn === 2;
    const left = (s: Side) => board.filter((p) => drSide(p) === s).length;
    if (!drawn) haptic[won ? "success" : "fail"]();
    const t = window.setTimeout(() => cb.current.onEnd({ end: drawn ? "drawn" : won ? "won" : "lost", good: won && left(1) >= 3, line: drawn ? "Neither gives way" : `${left(won ? 1 : 2)} still standing` }), 1300);
    return () => window.clearTimeout(t);
  }, [over]); // eslint-disable-line react-hooks/exhaustive-deps

  const mine = turn === 1 && !moving && !over;
  const canMove = new Set(mine ? moves.map((m) => m.from) : []);
  const targets = mine && picked !== null ? moves.filter((m) => m.from === picked) : [];
  const pc = 100 / DR_N;
  return (
    <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
      <TurnLine you={turn === 1} over={over} name={name} left={board.filter((p) => drSide(p) === 1).length} right={board.filter((p) => drSide(p) === 2).length} />
      <div className="tb-board relative aspect-square">
        {board.map((_, i) => {
          const dark = (Math.floor(i / DR_N) + i) % 2 === 1;
          return <span key={i} className={cx("absolute", dark ? "tb-sq-dark" : "tb-sq-light")} style={{ left: `${(i % DR_N) * pc}%`, top: `${Math.floor(i / DR_N) * pc}%`, width: `${pc}%`, height: `${pc}%` }} />;
        })}
        {men.map((x) => (
          <button
            key={x.id}
            type="button"
            data-haptic="none"
            tabIndex={canMove.has(x.sq) && !x.gone ? 0 : -1}
            aria-label={drSide(x.p) === 1 ? "Your piece" : "Their piece"}
            onClick={() => {
              if (!canMove.has(x.sq) || x.gone) return;
              haptic.tick();
              setPicked(picked === x.sq ? null : x.sq);
            }}
            className={cx("tb-man absolute left-0 top-0", drSide(x.p) === 1 ? "tb-stone-you" : "tb-stone-her", x.gone && "tb-gone", canMove.has(x.sq) && "tb-can", picked === x.sq && !x.gone && "tb-picked", drCrowned(x.p) && "tb-crowned")}
            style={{ width: `${pc}%`, height: `${pc}%`, transform: `translate(${(x.sq % DR_N) * 100}%, ${Math.floor(x.sq / DR_N) * 100}%)` }}
          >
            <i>{drCrowned(x.p) ? "王" : ""}</i>
          </button>
        ))}
        {targets.map((m) => {
          const to = m.path[m.path.length - 1];
          return (
            <button key={m.path.join("-")} type="button" data-haptic="none" aria-label="Move here" onClick={() => play(m, 1)} className={cx("tb-target absolute", m.taken.length > 0 && "tb-target-hit")} style={{ left: `${(to % DR_N) * pc}%`, top: `${Math.floor(to / DR_N) * pc}%`, width: `${pc}%`, height: `${pc}%` }}>
              <i />
            </button>
          );
        })}
      </div>
    </div>
  );
};
