// Shogi in two small sizes: “little” (3 x 4, four pieces each: the first to take the king, or to walk their own king
// safely to the far row, wins) and “court” (5 x 5, the common small shogi). What is taken joins your hand and may be set
// down again on any empty square. You (1) play up the board from the bottom, she (2) down it.
import { other, type Rng, type Side } from "./types";

export type ShogiSize = "little" | "court";
/** King, gold, silver, bishop, rook, pawn; in the little game elder (one step aslant) and guard (one step straight). */
export type ShogiKind = "K" | "G" | "S" | "B" | "R" | "P" | "E" | "J" | "+S" | "+B" | "+R" | "+P";
export interface ShogiPiece {
  k: ShogiKind;
  s: Side;
}
export interface ShogiState {
  size: ShogiSize;
  w: number;
  h: number;
  board: readonly (ShogiPiece | null)[];
  /** What each side holds: [yours, hers]. */
  hands: readonly [readonly ShogiKind[], readonly ShogiKind[]];
  turn: Side;
}
export interface ShogiMove {
  from?: number;
  drop?: ShogiKind;
  to: number;
  promote?: boolean;
}

type Step = [number, number];
const GOLD: Step[] = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, 0]];
const DIAG: Step[] = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const ORTH: Step[] = [[-1, 0], [1, 0], [0, -1], [0, 1]];
/** One step each way (from its owner's side), and lines it slides along. */
export const SHOGI_MOVES: Record<ShogiKind, { step: Step[]; slide: Step[] }> = {
  K: { step: [...DIAG, ...ORTH], slide: [] },
  G: { step: GOLD, slide: [] },
  S: { step: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 1]], slide: [] },
  B: { step: [], slide: DIAG },
  R: { step: [], slide: ORTH },
  P: { step: [[-1, 0]], slide: [] },
  E: { step: DIAG, slide: [] },
  J: { step: ORTH, slide: [] },
  "+S": { step: GOLD, slide: [] },
  "+P": { step: GOLD, slide: [] },
  "+B": { step: ORTH, slide: DIAG },
  "+R": { step: DIAG, slide: ORTH },
};
const VALUE: Record<ShogiKind, number> = { K: 1000, G: 6, S: 5, B: 8, R: 10, P: 1, E: 4, J: 5, "+S": 6, "+P": 6, "+B": 11, "+R": 13 };
const PROMOTES: Partial<Record<ShogiKind, ShogiKind>> = { S: "+S", B: "+B", R: "+R", P: "+P" };
const plain = (k: ShogiKind): ShogiKind => (k.startsWith("+") ? (k.slice(1) as ShogiKind) : k);

export function shogiStart(size: ShogiSize): ShogiState {
  const w = size === "little" ? 3 : 5;
  const h = size === "little" ? 4 : 5;
  const rows: (ShogiKind | null)[] = size === "little" ? ["E", "K", "J", null, "P", null] : ["K", "G", "S", "B", "R", "P", null, null, null, null];
  const board: (ShogiPiece | null)[] = Array(w * h).fill(null);
  rows.forEach((k, i) => {
    if (!k) return;
    const r = Math.floor(i / w);
    const c = i % w;
    const mine = (h - 1 - r) * w + c;
    board[mine] = { k, s: 1 };
    board[w * h - 1 - mine] = { k, s: 2 };
  });
  return { size, w, h, board, hands: [[], []], turn: 1 };
}

/** Squares the piece on `sq` could go to, whoever's turn it is. */
export function shogiReach(st: ShogiState, sq: number): number[] {
  const p = st.board[sq];
  if (!p) return [];
  const f = p.s === 1 ? 1 : -1;
  const r = Math.floor(sq / st.w);
  const c = sq % st.w;
  const out: number[] = [];
  const m = SHOGI_MOVES[p.k];
  for (const [dr, dc] of m.step) {
    const nr = r + dr * f;
    const nc = c + dc * f;
    if (nr < 0 || nr >= st.h || nc < 0 || nc >= st.w) continue;
    if (st.board[nr * st.w + nc]?.s !== p.s) out.push(nr * st.w + nc);
  }
  for (const [dr, dc] of m.slide)
    for (let k = 1; ; k++) {
      const nr = r + dr * k;
      const nc = c + dc * k;
      if (nr < 0 || nr >= st.h || nc < 0 || nc >= st.w) break;
      const q = st.board[nr * st.w + nc];
      if (q?.s !== p.s) out.push(nr * st.w + nc);
      if (q) break;
    }
  return out;
}

const kingAt = (st: ShogiState, s: Side) => st.board.findIndex((p) => p?.k === "K" && p.s === s);
export function shogiAttacked(st: ShogiState, sq: number, by: Side): boolean {
  for (let i = 0; i < st.board.length; i++) if (st.board[i]?.s === by && shogiReach(st, i).includes(sq)) return true;
  return false;
}
export function shogiInCheck(st: ShogiState, s: Side): boolean {
  const k = kingAt(st, s);
  return k >= 0 && shogiAttacked(st, k, other(s));
}

const farRow = (st: ShogiState, s: Side) => (s === 1 ? 0 : st.h - 1);

/** Every move by the shapes alone (it may leave one's own king open: shogiMoves takes those out). */
function rawMoves(st: ShogiState): ShogiMove[] {
  const out: ShogiMove[] = [];
  const far = farRow(st, st.turn);
  for (let i = 0; i < st.board.length; i++) {
    const p = st.board[i];
    if (p?.s !== st.turn) continue;
    for (const to of shogiReach(st, i)) {
      const zone = Math.floor(to / st.w) === far || (st.size === "court" && Math.floor(i / st.w) === far);
      out.push(zone && PROMOTES[p.k] ? { from: i, to, promote: true } : { from: i, to });
    }
  }
  for (const k of new Set(st.hands[st.turn - 1]))
    for (let i = 0; i < st.board.length; i++) {
      if (st.board[i]) continue;
      if (k === "P") {
        if (Math.floor(i / st.w) === far) continue;
        // Two plain pawns of one side never stand on one file (the court game).
        if (st.size === "court" && st.board.some((p, j) => p?.k === "P" && p.s === st.turn && j % st.w === i % st.w)) continue;
      }
      out.push({ drop: k, to: i });
    }
  return out;
}

export function shogiApply(st: ShogiState, m: ShogiMove): ShogiState {
  const board = st.board.slice();
  const hands: [ShogiKind[], ShogiKind[]] = [st.hands[0].slice(), st.hands[1].slice()];
  const mine = hands[st.turn - 1];
  if (m.drop) {
    mine.splice(mine.indexOf(m.drop), 1);
    board[m.to] = { k: m.drop, s: st.turn };
  } else {
    const p = board[m.from!]!;
    const hit = board[m.to];
    if (hit) mine.push(plain(hit.k));
    board[m.from!] = null;
    board[m.to] = { k: m.promote ? PROMOTES[p.k] ?? p.k : p.k, s: p.s };
  }
  return { ...st, board, hands, turn: other(st.turn) };
}

/** The moves you may make: none that leaves your own king to be taken. */
export function shogiMoves(st: ShogiState): ShogiMove[] {
  return rawMoves(st).filter((m) => !shogiInCheck(shogiApply(st, m), st.turn));
}

/** Who has won with `st` on the board, before its `turn` moves: no move left, or (little) a king safely across. */
export function shogiWinner(st: ShogiState): Side | null {
  const last = other(st.turn);
  if (kingAt(st, st.turn) < 0) return last;
  if (kingAt(st, last) < 0) return st.turn;
  if (st.size === "little") {
    const k = kingAt(st, last);
    if (Math.floor(k / st.w) === farRow(st, last) && !shogiAttacked(st, k, st.turn)) return last;
  }
  return shogiMoves(st).length ? null : last;
}

export const shogiKey = (st: ShogiState): string => `${st.turn}|${st.board.map((p) => (p ? p.k + p.s : ".")).join("")}|${st.hands.map((h) => h.slice().sort().join("")).join("/")}`;

export function shogiScore(st: ShogiState, side: Side): number {
  let s = 0;
  st.board.forEach((p, i) => {
    if (!p) return;
    const r = Math.floor(i / st.w);
    const v = VALUE[p.k] + (p.k === "K" ? (st.size === "little" ? (p.s === 1 ? st.h - 1 - r : r) * 0.4 : 0) : (p.s === 1 ? st.h - 1 - r : r) * 0.15);
    s += p.s === side ? v : -v;
  });
  for (const k of st.hands[side - 1]) s += VALUE[k] * 1.1;
  for (const k of st.hands[other(side) - 1]) s -= VALUE[k] * 1.1;
  return s;
}

function search(st: ShogiState, depth: number, alpha: number, beta: number, budget: { n: number }): number {
  if (kingAt(st, st.turn) < 0) return -900 - depth;
  if (st.size === "little") {
    const o = other(st.turn);
    const k = kingAt(st, o);
    if (Math.floor(k / st.w) === farRow(st, o) && !shogiAttacked(st, k, st.turn)) return -800 - depth;
  }
  if (depth === 0 || budget.n <= 0) return shogiScore(st, st.turn);
  let best = -Infinity;
  const ms = rawMoves(st).sort((a, b) => worth(st, b) - worth(st, a));
  for (const m of ms) {
    budget.n--;
    const v = -search(shogiApply(st, m), depth - 1, -beta, -alpha, budget);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best === -Infinity ? -900 - depth : best;
}
const worth = (st: ShogiState, m: ShogiMove) => (st.board[m.to] ? VALUE[st.board[m.to]!.k] : 0) + (m.promote ? 3 : 0);

export function shogiPick(st: ShogiState, skill: number, rng: Rng): ShogiMove | null {
  const ms = shogiMoves(st);
  if (!ms.length) return null;
  const wins = ms.find((m) => shogiWinner(shogiApply(st, m)) === st.turn);
  if (wins) return wins;
  if (rng() < 0.36 * (1 - skill)) return ms[Math.floor(rng() * ms.length)];
  const depth = skill > 0.7 ? 3 : skill > 0.35 ? 2 : skill > 0.1 ? 1 : 0;
  let best = ms[0];
  let top = -Infinity;
  for (const m of ms.sort((a, b) => worth(st, b) - worth(st, a))) {
    // So many positions for each move of hers, so the last ones are thought about as long as the first.
    const v = -search(shogiApply(st, m), depth, -Infinity, -top + 1, { n: 900 }) + rng() * 0.6;
    if (v > top) {
      top = v;
      best = m;
    }
  }
  return best;
}
