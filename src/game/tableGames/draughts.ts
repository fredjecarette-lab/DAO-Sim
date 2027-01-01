// Draughts on a small board (6 x 6, six men each): a jump must be taken, and goes on while it can; a man that reaches
// the far row is crowned. You (1) play up the board from the bottom, she (2) down it.
import { other, type Rng, type Side } from "./types";

export const DR_N = 6;
/** 0 empty; 1 and 2 a man of that side; 3 and 4 a crowned one. */
export type DrBoard = readonly number[];
export interface DrMove {
  from: number;
  /** Every square it lands on, in order (more than one for a run of jumps). */
  path: number[];
  taken: number[];
}

export const drSide = (p: number): Side | 0 => (p === 0 ? 0 : p % 2 === 1 ? 1 : 2);
export const drCrowned = (p: number): boolean => p > 2;

export function drStart(): DrBoard {
  return Array.from({ length: DR_N * DR_N }, (_, i) => {
    const r = Math.floor(i / DR_N);
    if ((r + i) % 2 === 0) return 0;
    return r < 2 ? 2 : r >= DR_N - 2 ? 1 : 0;
  });
}

const dirs = (p: number): [number, number][] => {
  const up: [number, number][] = [[-1, -1], [-1, 1]];
  const down: [number, number][] = [[1, -1], [1, 1]];
  return drCrowned(p) ? [...up, ...down] : drSide(p) === 1 ? up : down;
};
const at = (r: number, c: number) => (r >= 0 && r < DR_N && c >= 0 && c < DR_N ? r * DR_N + c : -1);

function jumps(b: DrBoard, sq: number, p: number, taken: number[], path: number[], from: number, out: DrMove[]): void {
  const r = Math.floor(sq / DR_N);
  const c = sq % DR_N;
  let more = false;
  for (const [dr, dc] of dirs(p)) {
    const over = at(r + dr, c + dc);
    const to = at(r + 2 * dr, c + 2 * dc);
    if (over < 0 || to < 0 || taken.includes(over)) continue;
    if (drSide(b[over]) !== other(drSide(p) as Side) || (b[to] !== 0 && to !== from)) continue;
    more = true;
    // Reaching the far row crowns a man, and ends its run.
    const crowned = !drCrowned(p) && Math.floor(to / DR_N) === (drSide(p) === 1 ? 0 : DR_N - 1);
    if (crowned) out.push({ from, path: [...path, to], taken: [...taken, over] });
    else jumps(b, to, p, [...taken, over], [...path, to], from, out);
  }
  if (!more && path.length) out.push({ from, path, taken });
}

export function drMoves(b: DrBoard, side: Side): DrMove[] {
  const caps: DrMove[] = [];
  const quiet: DrMove[] = [];
  for (let i = 0; i < b.length; i++) {
    if (drSide(b[i]) !== side) continue;
    jumps(b, i, b[i], [], [], i, caps);
    for (const [dr, dc] of dirs(b[i])) {
      const to = at(Math.floor(i / DR_N) + dr, (i % DR_N) + dc);
      if (to >= 0 && b[to] === 0) quiet.push({ from: i, path: [to], taken: [] });
    }
  }
  return caps.length ? caps : quiet;
}

export function drApply(b: DrBoard, m: DrMove): DrBoard {
  const next = b.slice();
  let p = next[m.from];
  next[m.from] = 0;
  for (const t of m.taken) next[t] = 0;
  const to = m.path[m.path.length - 1];
  const row = Math.floor(to / DR_N);
  if (p === 1 && row === 0) p = 3;
  if (p === 2 && row === DR_N - 1) p = 4;
  next[to] = p;
  return next;
}

export function drScore(b: DrBoard, side: Side): number {
  let s = 0;
  for (let i = 0; i < b.length; i++) {
    const p = b[i];
    if (!p) continue;
    const r = Math.floor(i / DR_N);
    const own = drSide(p) as Side;
    const v = drCrowned(p) ? 17 : 10 + (own === 1 ? DR_N - 1 - r : r) * 0.6;
    s += own === side ? v : -v;
  }
  return s;
}

function search(b: DrBoard, side: Side, depth: number, alpha: number, beta: number): number {
  const ms = drMoves(b, side);
  if (!ms.length) return -500 - depth;
  // A capture waiting is played out, so she never stops in the middle of an exchange.
  if (depth <= 0 && !ms[0].taken.length) return drScore(b, side);
  if (depth < -4) return drScore(b, side);
  let best = -Infinity;
  for (const m of ms) {
    const v = -search(drApply(b, m), other(side), depth - 1, -beta, -alpha);
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}

/** Her move. The board is small and captures are forced, so one slip is dear: she looks less far here than elsewhere. */
export function drPick(b: DrBoard, side: Side, skill: number, rng: Rng): DrMove | null {
  const ms = drMoves(b, side);
  if (!ms.length) return null;
  if (rng() < 0.62 * (1 - skill) ** 1.6) return ms[Math.floor(rng() * ms.length)];
  const depth = Math.round(skill * 4);
  let best = ms[0];
  let top = -Infinity;
  for (const m of ms) {
    const v = -search(drApply(b, m), other(side), depth, -Infinity, Infinity) + rng() * 1.5;
    if (v > top) {
      top = v;
      best = m;
    }
  }
  return best;
}
