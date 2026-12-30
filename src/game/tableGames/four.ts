// Four in a row (7 x 6): pure rules and her hand. 1 is you, 2 is her.
import type { Rng, Side } from "./types";

export const FOUR_W = 7;
export const FOUR_H = 6;
export type FourBoard = readonly (0 | Side)[];

export const fourStart = (): FourBoard => Array<0>(FOUR_W * FOUR_H).fill(0);
export const fourColumns = (b: FourBoard): number[] => [3, 2, 4, 1, 5, 0, 6].filter((c) => b[c] === 0);

/** The row a stone dropped in `col` comes to rest in (0 is the top), or -1. */
export function fourRow(b: FourBoard, col: number): number {
  for (let r = FOUR_H - 1; r >= 0; r--) if (b[r * FOUR_W + col] === 0) return r;
  return -1;
}

export function fourDrop(b: FourBoard, col: number, side: Side): FourBoard | null {
  const r = fourRow(b, col);
  if (r < 0) return null;
  const next = b.slice();
  next[r * FOUR_W + col] = side;
  return next;
}

const LINES: number[][] = (() => {
  const out: number[][] = [];
  for (let r = 0; r < FOUR_H; r++)
    for (let c = 0; c < FOUR_W; c++)
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        const er = r + dr * 3;
        const ec = c + dc * 3;
        if (er < FOUR_H && ec >= 0 && ec < FOUR_W) out.push([0, 1, 2, 3].map((k) => (r + dr * k) * FOUR_W + c + dc * k));
      }
  return out;
})();

/** The four stones in a row, if there are any. */
export function fourLine(b: FourBoard): number[] | null {
  for (const l of LINES) if (b[l[0]] && l.every((i) => b[i] === b[l[0]])) return l;
  return null;
}

/** How the board looks for `side`: open threes and twos, theirs taken away. */
export function fourScore(b: FourBoard, side: Side): number {
  let s = 0;
  for (const l of LINES) {
    let mine = 0;
    let theirs = 0;
    for (const i of l) if (b[i] === side) mine++;
    else if (b[i]) theirs++;
    if (mine && theirs) continue;
    if (mine) s += mine === 3 ? 12 : mine === 2 ? 3 : 1;
    if (theirs) s -= theirs === 3 ? 12 : theirs === 2 ? 3 : 1;
  }
  return s;
}

function search(b: FourBoard, side: Side, depth: number, alpha: number, beta: number): number {
  if (fourLine(b)) return -1000 - depth;
  const cols = fourColumns(b);
  if (!cols.length) return 0;
  if (depth === 0) return fourScore(b, side);
  let best = -Infinity;
  for (const c of cols) {
    const v = -search(fourDrop(b, c, side)!, side === 1 ? 2 : 1, depth - 1, -beta, -alpha);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}

/** Her column. Skill 0..1: how far she looks and how often she lets one slip; she never misses a four of her own. */
export function fourPick(b: FourBoard, side: Side, skill: number, rng: Rng): number {
  const cols = fourColumns(b);
  const other: Side = side === 1 ? 2 : 1;
  const wins = cols.find((c) => fourLine(fourDrop(b, c, side)!));
  if (wins !== undefined) return wins;
  const block = cols.find((c) => fourLine(fourDrop(b, c, other)!));
  if (block !== undefined && rng() < 0.55 + skill * 0.45) return block;
  if (rng() < 0.32 * (1 - skill)) return cols[Math.floor(rng() * cols.length)];
  const depth = 1 + Math.round(skill * 4);
  let best = cols[0];
  let top = -Infinity;
  for (const c of cols) {
    const v = -search(fourDrop(b, c, side)!, other, depth, -Infinity, Infinity) + rng() * 2;
    if (v > top) {
      top = v;
      best = c;
    }
  }
  return best;
}
