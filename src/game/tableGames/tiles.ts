// Jade tiles: mahjong tiles stacked in a shape, and two of you taking turns at the same stack. A tile is free with
// nothing on it and one long side open; two free tiles alike are a pair. The rarer the picture, the more a pair is worth;
// the better heap wins. A stack with no pair left is shuffled where it lies.
import { other, type Rng, type Side } from "./types";

export interface Tile {
  id: number;
  /** In half tiles. */
  x: number;
  y: number;
  z: number;
  kind: number;
}

/** What a pair of each kind is worth: ten kinds, four tiles of each. The last two are the two of you: her face pairs with yours. */
export const TILE_WORTH = [1, 1, 1, 1, 1, 2, 2, 2, 3, 3];
const HER = 8;
const YOU = 9;
export const tilesMatch = (a: number, b: number): boolean => (a >= HER || b >= HER ? a + b === HER + YOU : a === b);
/** The two pictures of a pair. */
const pairOf = (kind: number): [number, number] => (kind >= HER ? [HER, YOU] : [kind, kind]);

type Spot = [x: number, y: number, z: number];
const grid = (cols: number[], rows: number[], z: number): Spot[] => rows.flatMap((y) => cols.map((x): Spot => [x, y, z]));
/** Forty tiles each, seven across at the widest. */
const SHAPES: { id: string; spots: Spot[] }[] = [
  { id: "terrace", spots: [...grid([0, 2, 4, 6, 8, 10, 12], [0, 2, 4, 6], 0), ...grid([2, 4, 6, 8, 10], [2, 4], 1), ...grid([5, 7], [3], 2)] },
  { id: "lotus", spots: [...grid([2, 4, 6, 8, 10], [0, 8], 0), ...grid([0, 2, 4, 6, 8, 10, 12], [2, 6], 0), ...grid([1, 11], [4], 0), ...grid([4, 6, 8], [2, 4, 6], 1), ...grid([3, 9], [4], 2), ...grid([5, 6.99], [4], 3), ...grid([6], [8], 1)] },
  { id: "gate", spots: [...grid([0, 2, 10, 12], [0, 2, 4, 6], 0), ...grid([4, 6, 8], [0, 2], 0), ...grid([4, 6, 8], [6], 0), ...grid([1, 11], [1, 3, 5], 1), ...grid([5, 7], [0, 1.99], 1), ...grid([6], [1], 2), ...grid([4, 6, 8], [4], 0), ...grid([6], [5], 1)] },
];
export const TILE_SHAPES = SHAPES.map((s) => ({ id: s.id, n: s.spots.length }));

const overlaps = (a: number, b: number) => Math.abs(a - b) < 1.9;
/** Something lies on it (even a corner). */
export const tileCovered = (t: Tile, all: readonly Tile[]): boolean => all.some((o) => o.z > t.z && overlaps(o.x, t.x) && overlaps(o.y, t.y));
export function tileFree(t: Tile, all: readonly Tile[]): boolean {
  let left = false;
  let right = false;
  for (const o of all) {
    if (o.id === t.id) continue;
    if (o.z > t.z && overlaps(o.x, t.x) && overlaps(o.y, t.y)) return false;
    if (o.z === t.z && overlaps(o.y, t.y)) {
      if (o.x < t.x && t.x - o.x < 2.1) left = true;
      if (o.x > t.x && o.x - t.x < 2.1) right = true;
    }
  }
  return !(left && right);
}

export function tilePairs(all: readonly Tile[]): [Tile, Tile][] {
  const free = all.filter((t) => tileFree(t, all));
  const out: [Tile, Tile][] = [];
  for (let i = 0; i < free.length; i++) for (let j = i + 1; j < free.length; j++) if (tilesMatch(free[i].kind, free[j].kind)) out.push([free[i], free[j]]);
  return out;
}

const shuffle = <T,>(a: T[], rng: Rng): T[] => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Lay `kinds` (one entry per pair) on the spots by taking the stack apart pair by pair, so it can always be cleared. */
function lay(spots: Tile[], kinds: number[], rng: Rng): Tile[] {
  for (let tries = 0; tries < 60; tries++) {
    let rest = spots.slice();
    const out: Tile[] = [];
    const bag = shuffle(kinds.slice(), rng);
    while (rest.length) {
      const free = shuffle(rest.filter((t) => tileFree(t, rest)), rng);
      if (free.length < 2) break;
      const [a, b] = pairOf(bag[out.length / 2]);
      out.push({ ...free[0], kind: a }, { ...free[1], kind: b });
      rest = rest.filter((t) => t !== free[0] && t !== free[1]);
    }
    if (!rest.length) return out.sort((a, b) => a.id - b.id);
  }
  // A last heap that will not come apart in pairs (a column): the pictures as they fall.
  const bag = shuffle(kinds.flatMap(pairOf), rng);
  return spots.map((t, i) => ({ ...t, kind: bag[i] }));
}

export function tilesStart(rng: Rng, shape = Math.floor(rng() * SHAPES.length)): Tile[] {
  const spots = SHAPES[shape].spots.map(([x, y, z], id): Tile => ({ id, x, y, z, kind: 0 }));
  const kinds = Array.from({ length: spots.length / 2 }, (_, i) => i % TILE_WORTH.length);
  return lay(spots, kinds, rng);
}

/** No pair left: the same tiles, their pictures shuffled. */
export function tilesShuffle(all: readonly Tile[], rng: Rng): Tile[] {
  const kinds: number[] = [];
  const seen = new Map<number, number>();
  for (const t of all) seen.set(t.kind, (seen.get(t.kind) ?? 0) + 1);
  for (const [k, n] of seen) if (k !== YOU) for (let i = 0; i < (k === HER ? n : n / 2); i++) kinds.push(k);
  const out = lay(all.slice(), kinds, rng);
  if (tilePairs(out).length) return out;
  // The last few stand on one another: they are laid out side by side.
  const wide = Math.min(5, all.length);
  return lay(all.map((t, i) => ({ ...t, z: 0, x: 7 - wide + (i % wide) * 2, y: 2 + Math.floor(i / wide) * 3 })), kinds, rng);
}

/** Her pair: the dearest she sees; the better she plays, the more she minds what it opens for you. */
export function tilesPick(all: readonly Tile[], skill: number, rng: Rng): [Tile, Tile] | null {
  const pairs = tilePairs(all);
  if (!pairs.length) return null;
  if (rng() < 0.45 * (1 - skill)) return pairs[Math.floor(rng() * pairs.length)];
  let best = pairs[0];
  let top = -Infinity;
  for (const p of pairs) {
    const left = all.filter((t) => t !== p[0] && t !== p[1]);
    const opens = Math.max(0, ...tilePairs(left).map((q) => TILE_WORTH[q[0].kind]));
    const v = TILE_WORTH[p[0].kind] - opens * skill * 0.9 + rng() * 0.5;
    if (v > top) {
      top = v;
      best = p;
    }
  }
  return best;
}
export const tilesTurn = (s: Side): Side => other(s);
