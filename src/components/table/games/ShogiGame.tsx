import React, { useEffect, useMemo, useRef, useState } from "react";
import { shogiCue } from "../../../game/tableGames/cues";
import { SHOGI_MOVES, shogiApply, shogiInCheck, shogiKey, shogiMoves, shogiPick, shogiScore, shogiStart, shogiWinner, type ShogiKind, type ShogiMove, type ShogiSize, type ShogiState } from "../../../game/tableGames/shogi";
import { SHOGI_HOW } from "../../../data/tables/rules";
import type { Side } from "../../../game/tableGames/types";
import { haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { Burst, TurnLine, tableArt } from "./art";
import { ponder, type TableGameProps } from "./types";

export const FACE: Record<ShogiKind, { name: string }> = {
  K: { name: "King" },
  G: { name: "Gold" },
  S: { name: "Silver" },
  B: { name: "Bishop" },
  R: { name: "Rook" },
  P: { name: "Pawn" },
  E: { name: "Elder" },
  J: { name: "Guard" },
  "+S": { name: "Silver" },
  "+B": { name: "Bishop" },
  "+R": { name: "Rook" },
  "+P": { name: "Pawn" },
};
interface Koma {
  id: number;
  k: ShogiKind;
  s: Side;
  /** -1: in the hand of `s`. */
  sq: number;
}
const SIZE_KEY = "dao:shogi-size";
export const readSize = (): ShogiSize => {
  try {
    return localStorage.getItem(SIZE_KEY) === "court" ? "court" : "little";
  } catch {
    return "little";
  }
};
const lay = (st: ShogiState): Koma[] => st.board.flatMap((p, sq) => (p ? [{ id: sq, k: p.k, s: p.s, sq }] : []));

/** Shogi, small: 3 x 4 or 5 x 5. Every piece wears dots where it may step, and lights the squares it can reach. */
export const ShogiGame: React.FC<TableGameProps> = ({ skill, name, companionId, paused, onBeat, onEnd }) => {
  const [size, setSize] = useState<ShogiSize>(readSize);
  const [st, setSt] = useState<ShogiState>(() => shogiStart(readSize()));
  const [koma, setKoma] = useState<Koma[]>(() => lay(shogiStart(readSize())));
  const [picked, setPicked] = useState<{ sq: number } | { drop: ShogiKind } | null>(null);
  const [count, setCount] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  const [hit, setHit] = useState<{ sq: number; n: number } | null>(null);
  const seen = useRef<Map<string, number>>(new Map());
  const winner = useMemo(() => shogiWinner(st), [st]);
  const moves = useMemo(() => (st.turn === 1 && !winner ? shogiMoves(st) : []), [st, winner]);
  const drawn = !winner && (count >= 120 || (seen.current.get(shogiKey(st)) ?? 0) >= 3);
  const over = Boolean(winner) || drawn;
  const check = !over && shogiInCheck(st, st.turn);
  const cb = useRef({ onBeat, onEnd });
  cb.current = { onBeat, onEnd };

  const start = (z: ShogiSize) => {
    try {
      localStorage.setItem(SIZE_KEY, z);
    } catch {
      /* the choice lasts this sitting only */
    }
    const s = shogiStart(z);
    seen.current = new Map();
    setSize(z);
    setSt(s);
    setKoma(lay(s));
    setPicked(null);
    setLast(null);
    setCount(0);
  };

  const play = (m: ShogiMove) => {
    const side = st.turn;
    const taken = st.board[m.to];
    if (taken || m.promote) setHit({ sq: m.to, n: Date.now() });
    const next = shogiApply(st, m);
    const key = shogiKey(next);
    seen.current.set(key, (seen.current.get(key) ?? 0) + 1);
    setKoma((list) => {
      const mover = m.drop ? list.find((x) => x.sq === -1 && x.s === side && x.k === m.drop)! : list.find((x) => x.sq === m.from)!;
      return list.map((x) =>
        x.id === mover.id ? { ...x, sq: m.to, k: next.board[m.to]!.k } : x.sq === m.to ? { ...x, sq: -1, s: side, k: x.k.replace("+", "") as ShogiKind } : x
      );
    });
    setSt(next);
    setPicked(null);
    setLast(m.to);
    setCount((n) => n + 1);
    if (taken || m.promote) haptic.stamp();
    else haptic.select();
    const lead = shogiScore(next, 1);
    const good = Boolean(taken && taken.k !== "P") || shogiInCheck(next, next.turn);
    window.setTimeout(() => cb.current.onBeat(good ? (side === 1 ? "yours" : "hers") : "move", lead > 6 ? 1 : lead < -6 ? -1 : 0, shogiCue(st, m)), 300);
  };

  useEffect(() => {
    if (over || st.turn !== 2 || paused) return;
    const t = window.setTimeout(() => {
      const m = shogiPick(st, skill, Math.random);
      if (m) play(m);
    }, ponder());
    return () => window.clearTimeout(t);
  }, [st, over, paused]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!over) return;
    if (winner) haptic[winner === 1 ? "success" : "fail"]();
    const t = window.setTimeout(
      () => cb.current.onEnd({ end: winner === 1 ? "won" : winner === 2 ? "lost" : "drawn", good: winner === 1 && (size === "court" || count <= 24), line: winner ? `The king falls · ${Math.ceil(count / 2)} moves` : "Neither king falls" }),
      1500
    );
    return () => window.clearTimeout(t);
  }, [over]); // eslint-disable-line react-hooks/exhaustive-deps

  const targets = picked ? moves.filter((m) => ("sq" in picked ? m.from === picked.sq : m.drop === picked.drop)) : [];
  const can = new Set(moves.map((m) => m.from).filter((x) => x !== undefined));
  const [cw, ch] = [100 / st.w, 100 / st.h];
  /** The board's frame, in squares (scripts/table-art). */
  const edge = (0.24 * st.w) / 3;
  const chosen = picked ? ("sq" in picked ? st.board[picked.sq]?.k : picked.drop) : undefined;
  const hand = (s: Side) => (
    <div className={cx("tb-hand my-1.5 flex h-[var(--hand)] items-center gap-1.5 px-2", s === 2 && "justify-end")} style={{ width: "var(--sw)" }}>
      {[...new Set(st.hands[s - 1])].map((k) => {
        const n = st.hands[s - 1].filter((x) => x === k).length;
        const on = Boolean(picked && "drop" in picked && picked.drop === k && s === 1);
        return (
          <button key={k} type="button" data-haptic="none" disabled={s === 2 || !moves.some((m) => m.drop === k)} onClick={() => { haptic.tick(); setPicked(on ? null : { drop: k }); }} aria-label={`${FACE[k].name} in hand`} className={cx("tb-koma-hand relative h-[calc(var(--hand)-6px)] w-[calc(var(--hand)-9px)]", on && "tb-picked")}>
            <KomaFace k={k} s={s} />
            {n > 1 && <b className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-black/75 px-1 text-[10px] text-white">{n}</b>}
          </button>
        );
      })}
    </div>
  );
  return (
    <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
      <TurnLine you={st.turn === 1} over={over} name={name} companionId={companionId} />
      <div className="tb-shogi flex flex-col items-center" style={{ "--sw": size === "little" ? "min(72vw, calc(var(--sh) * 0.78), 300px)" : "min(92vw, var(--sh), 380px)" } as React.CSSProperties}>
        {hand(2)}
        <div className="tb-shogi-board relative" style={{ width: "var(--sw)", aspectRatio: `${st.w + 2 * edge} / ${st.h + 2 * edge}` }}>
          <img src={tableArt(size === "little" ? "shogi_little" : "shogi_court")} alt="" draggable={false} className="tb-board-art absolute inset-0 h-full w-full" />
          <div className="absolute" style={{ inset: `${(edge * 100) / (st.h + 2 * edge)}% ${(edge * 100) / (st.w + 2 * edge)}%` }}>
          {st.board.map((_, i) => (
            <span key={i} className={cx("tb-shogi-sq absolute", last === i && "tb-sq-last")} style={{ left: `${(i % st.w) * cw}%`, top: `${Math.floor(i / st.w) * ch}%`, width: `${cw}%`, height: `${ch}%` }} />
          ))}
          {koma.filter((x) => x.sq >= 0).map((x) => (
            <button
              key={x.id}
              type="button"
              data-haptic="none"
              aria-label={`${x.s === 1 ? "Your" : "Their"} ${FACE[x.k].name}`}
              tabIndex={can.has(x.sq) ? 0 : -1}
              onClick={() => {
                if (!can.has(x.sq)) return;
                haptic.tick();
                setPicked(picked && "sq" in picked && picked.sq === x.sq ? null : { sq: x.sq });
              }}
              className={cx("tb-man tb-koma absolute left-0 top-0", can.has(x.sq) && "tb-can", picked && "sq" in picked && picked.sq === x.sq && "tb-picked", check && x.k === "K" && x.s === st.turn && "tb-check")}
              style={{ width: `${cw}%`, height: `${ch}%`, transform: `translate(${(x.sq % st.w) * 100}%, ${Math.floor(x.sq / st.w) * 100}%)` }}
            >
              <KomaFace k={x.k} s={x.s} />
            </button>
          ))}
          {targets.map((m) => (
            <button key={m.to} type="button" data-haptic="none" aria-label="Move here" onClick={() => play(m)} className={cx("tb-target absolute", st.board[m.to] && "tb-target-hit")} style={{ left: `${(m.to % st.w) * cw}%`, top: `${Math.floor(m.to / st.w) * ch}%`, width: `${cw}%`, height: `${ch}%` }}>
              <i />
            </button>
          ))}
          {hit && <Burst key={hit.n} x={`${((hit.sq % st.w) + 0.5) * cw}%`} y={`${(Math.floor(hit.sq / st.w) + 0.5) * ch}%`} />}
          </div>
        </div>
        {hand(1)}
      </div>
      <div className="flex h-9 items-center justify-center text-[12px] font-semibold text-white/80">
        {count === 0 && !picked ? (
          <span className="flex gap-1.5">
            {(["little", "court"] as ShogiSize[]).map((z) => (
              <button key={z} type="button" onClick={() => z !== size && start(z)} aria-pressed={z === size} className={cx("tb-chip min-h-[34px] px-3", z === size && "tb-chip-on")}>
                {z === "little" ? "Little · 3 × 4" : "Court · 5 × 5"}
              </button>
            ))}
          </span>
        ) : chosen ? (
          `${FACE[chosen].name} · ${"drop" in picked! ? "any lit square" : SHOGI_HOW[chosen]}`
        ) : check ? (
          <span className="text-[#ff9d8a]">{st.turn === 1 ? "Your king is threatened" : "Their king is threatened"}</span>
        ) : size === "little" ? (
          "Take the king, or walk yours across"
        ) : (
          "Corner the king"
        )}
      </div>
    </div>
  );
};

/** A piece: a five-sided tablet pointing at the other side, its name, and dots (lines, for a long reach) where it may go. */
export const KomaFace: React.FC<{ k: ShogiKind; s: Side }> = ({ k, s }) => {
  const m = SHOGI_MOVES[k];
  const f = s === 1 ? 1 : -1;
  const at = (dr: number, dc: number): React.CSSProperties => ({ left: `${50 + dc * 41}%`, top: `${50 + dr * f * 47}%` });
  return (
    <span className={cx("tb-koma-face absolute inset-[5%]", s === 1 ? "tb-koma-you" : "tb-koma-her", k.startsWith("+") && "tb-koma-up")}>
      <img src={tableArt(`koma${s}_${k.replace("+", "p")}`)} alt="" draggable={false} className="absolute inset-0 h-full w-full object-contain" />
      {m.step.map(([r, c]) => <i key={`s${r}${c}`} className="tb-pip" style={at(r, c)} />)}
      {m.slide.map(([r, c]) => <i key={`l${r}${c}`} className="tb-pip tb-pip-long" style={at(r, c)} />)}
      <small>{FACE[k].name}</small>
    </span>
  );
};
