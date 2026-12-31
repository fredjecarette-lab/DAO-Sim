import React, { useEffect, useMemo, useRef, useState } from "react";
import { draughtsCue } from "../../../game/tableGames/cues";
import { DR_N, drApply, drCrowned, drMoves, drPick, drScore, drSide, drStart, type DrBoard, type DrMove } from "../../../game/tableGames/draughts";
import type { Side } from "../../../game/tableGames/types";
import { haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { Burst, Stone, TurnLine, tableArt } from "./art";
import { ponder, type TableGameProps } from "./types";

interface Man {
  id: number;
  sq: number;
  p: number;
  gone?: boolean;
  /** Hops made: each one lifts it off the board. */
  hop?: number;
}
const HOP_MS = 240;
/** So many moves each without a capture, and it is a draw. */
const QUIET = 24;

/** Draughts on a six by six board: tap a man, tap where it goes. A jump must be taken. */
export const DraughtsGame: React.FC<TableGameProps> = ({ skill, name, companionId, paused, onBeat, onEnd }) => {
  const [board, setBoard] = useState<DrBoard>(drStart);
  const [men, setMen] = useState<Man[]>(() => drStart().flatMap((p, sq) => (p ? [{ id: sq, sq, p }] : [])));
  const [turn, setTurn] = useState<Side>(1);
  const [picked, setPicked] = useState<number | null>(null);
  const [moving, setMoving] = useState(false);
  const [quiet, setQuiet] = useState(0);
  const [hits, setHits] = useState<{ sq: number; n: number }[]>([]);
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
        if (m.taken[i] !== undefined) setHits((l) => [...l.slice(-3), { sq: m.taken[i], n: Date.now() + i }]);
        setMen((list) => list.map((x) => (x.sq === (i ? m.path[i - 1] : m.from) && !x.gone ? { ...x, sq: to, hop: (x.hop ?? 0) + 1, p: i === m.path.length - 1 ? next[to] : x.p } : x.sq === m.taken[i] && !x.gone ? { ...x, gone: true } : x)));
      }, i * HOP_MS)
    );
    later(() => {
      setBoard(next);
      setQuiet((q) => (m.taken.length ? 0 : q + 1));
      setTurn(side === 1 ? 2 : 1);
      setMoving(false);
      const lead = drScore(next, 1);
      cb.current.onBeat(m.taken.length ? (side === 1 ? "yours" : "hers") : "move", lead > 12 ? 1 : lead < -12 ? -1 : 0, draughtsCue(board, m, next, side));
    }, m.path.length * HOP_MS + 60);
  };

  useEffect(() => {
    if (over || moving || turn !== 2 || paused) return;
    const t = window.setTimeout(() => {
      const m = drPick(board, 2, skill, Math.random);
      if (m) play(m, 2);
    }, ponder());
    return () => window.clearTimeout(t);
  }, [turn, moving, board, paused]); // eslint-disable-line react-hooks/exhaustive-deps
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
  const lost = (side: Side) => 6 - board.filter((p) => drSide(p) === side).length;
  const cell = (i: number): React.CSSProperties => ({ left: `${(i % DR_N) * pc}%`, top: `${Math.floor(i / DR_N) * pc}%`, width: `${pc}%`, height: `${pc}%` });
  /** What a side has taken, laid beside the board. */
  const taken = (of: Side) => (
    <div className={cx("tb-taken flex h-[26px] w-full items-center gap-1", of === 1 ? "justify-end" : "justify-start")}>
      {Array.from({ length: Math.max(0, lost(of)) }, (_, i) => (
        <Stone key={i} side={of} companionId={companionId} className="tb-in h-[24px] w-[24px]" />
      ))}
    </div>
  );
  return (
    <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
      <TurnLine you={turn === 1} over={over} name={name} companionId={companionId} left={board.filter((p) => drSide(p) === 1).length} right={board.filter((p) => drSide(p) === 2).length} />
      <div className="tb-draughts-wrap">
        {taken(1)}
        <div className="tb-draughts relative aspect-square">
          <img src={tableArt("draughts")} alt="" draggable={false} className="tb-board-art absolute inset-0 h-full w-full" />
          <div className="absolute inset-[6.65%]">
            {men.map((x) => {
              const side = drSide(x.p) as Side;
              return (
                <button
                  key={x.id}
                  type="button"
                  data-haptic="none"
                  tabIndex={canMove.has(x.sq) && !x.gone ? 0 : -1}
                  aria-label={side === 1 ? "Your piece" : "Their piece"}
                  onClick={() => {
                    if (!canMove.has(x.sq) || x.gone) return;
                    haptic.tick();
                    setPicked(picked === x.sq ? null : x.sq);
                  }}
                  className={cx("tb-man absolute left-0 top-0", x.gone && "tb-gone", canMove.has(x.sq) && "tb-can", picked === x.sq && !x.gone && "tb-picked")}
                  style={{ width: `${pc}%`, height: `${pc}%`, zIndex: 1 + Math.floor(x.sq / DR_N), transform: `translate(${(x.sq % DR_N) * 100}%, ${Math.floor(x.sq / DR_N) * 100}%)` }}
                >
                  <span className="tb-shade" />
                  <span key={x.hop ?? 0} className={cx("tb-lift absolute inset-0", Boolean(x.hop) && "tb-hop")}>
                    <Stone kind={drCrowned(x.p) ? "king" : "man"} side={side} companionId={companionId} className="absolute bottom-[8%] left-[6%] w-[88%]" />
                  </span>
                </button>
              );
            })}
            {targets.map((m) => {
              const to = m.path[m.path.length - 1];
              return (
                <button key={m.path.join("-")} type="button" data-haptic="none" aria-label="Move here" onClick={() => play(m, 1)} className={cx("tb-target absolute", m.taken.length > 0 && "tb-target-hit")} style={cell(to)}>
                  <i />
                </button>
              );
            })}
            {hits.map((h) => (
              <Burst key={h.n} x={`${((h.sq % DR_N) + 0.5) * pc}%`} y={`${(Math.floor(h.sq / DR_N) + 0.5) * pc}%`} />
            ))}
          </div>
        </div>
        {taken(2)}
      </div>
    </div>
  );
};
