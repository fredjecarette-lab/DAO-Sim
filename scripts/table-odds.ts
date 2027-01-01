// How often a person wins at the game table: new, casual and good players against someone's best, plain and worst game,
// with their form and the easing after losses as in play (tableSkill). Wanted for a casual player: about half at their
// best, more at a plain game, 60-80% at their worst.
//   npx tsx scripts/table-odds.ts <four|draughts|little|court|tiles|pitch> [milliseconds, 50000]
import * as F from "../src/game/tableGames/four";
import * as D from "../src/game/tableGames/draughts";
import * as H from "../src/game/tableGames/shogi";
import * as T from "../src/game/tableGames/tiles";
import { tableSkill } from "../src/game/gameTable";
import { pitchThrow, pitchPoints } from "../src/game/tableGames/pitch";
const r = Math.random;
// A person: looks `d` moves past their own, misses the point (any legal move) `slip` of the time, judges with noise.
type P = { d: number; slip: number; noise: number };
const PEOPLE: Record<string, P> = { new: { d: 0, slip: 0.2, noise: 4 }, casual: { d: 1, slip: 0.1, noise: 2.5 }, good: { d: 2, slip: 0.04, noise: 1 } };
function think<S, M>(s: S, me: 1 | 2, p: P, G: { moves(s: S, side: 1 | 2): M[]; apply(s: S, m: M, side: 1 | 2): S; over(s: S, next: 1 | 2): number | null; score(s: S, side: 1 | 2): number }): M {
  const o = (x: 1 | 2): 1 | 2 => (x === 1 ? 2 : 1);
  const v = (s: S, side: 1 | 2, d: number, a: number, b: number): number => {
    const w = G.over(s, side); if (w !== null) return w === 0 ? 0 : w === side ? 1000 + d : -1000 - d;
    if (d <= 0) return G.score(s, side);
    let best = -Infinity;
    for (const m of G.moves(s, side)) { const x = -v(G.apply(s, m, side), o(side), d - 1, -b, -a); if (x > best) best = x; if (x > a) a = x; if (a >= b) break; }
    return best;
  };
  const ms = G.moves(s, me);
  if (r() < p.slip) return ms[Math.floor(r() * ms.length)];
  let top = -Infinity, best = ms[0];
  for (const m of ms) { const x = -v(G.apply(s, m, me), o(me), p.d, -Infinity, Infinity) + r() * p.noise; if (x > top) { top = x; best = m; } }
  return best;
}
const four = (p: P, sk: number) => {
  let b = F.fourStart(), t: 1 | 2 = 1;
  const G = { moves: (b: any) => F.fourColumns(b), apply: (b: any, c: number, s: any) => F.fourDrop(b, c, s)!, over: (b: any, n: number) => (F.fourLine(b) ? 3 - n : F.fourColumns(b).length ? null : 0), score: F.fourScore };
  for (;;) { const w = G.over(b, t); if (w !== null) return w === 1 ? 1 : w === 0 ? 0.5 : 0; b = F.fourDrop(b, t === 1 ? think(b, 1, p, G as any) as number : F.fourPick(b, 2, sk, r), t)!; t = t === 1 ? 2 : 1; }
};
const dr = (p: P, sk: number) => {
  let b = D.drStart(), t: 1 | 2 = 1, quiet = 0;
  const G = { moves: D.drMoves, apply: (b: any, m: any) => D.drApply(b, m), over: (b: any, n: any) => (D.drMoves(b, n).length ? null : 3 - n), score: D.drScore };
  for (let i = 0; i < 160; i++) { const w = G.over(b, t); if (w !== null) return w === 1 ? 1 : 0; const m: any = t === 1 ? think(b, 1, p, G as any) : D.drPick(b, 2, sk, r); quiet = m.taken.length ? 0 : quiet + 1; if (quiet > 40) return 0.5; b = D.drApply(b, m); t = t === 1 ? 2 : 1; }
  return 0.5;
};
const sh = (size: any) => (p: P, sk: number) => {
  let st = H.shogiStart(size);
  const G = { moves: (s: any) => H.shogiMoves(s), apply: (s: any, m: any) => H.shogiApply(s, m), over: (s: any) => H.shogiWinner(s), score: H.shogiScore };
  const q = { ...p, d: Math.min(p.d, size === "court" ? 1 : 2), noise: p.noise / 2 };
  for (let i = 0; i < 120; i++) { const w = H.shogiWinner(st); if (w) return w === 1 ? 1 : 0; const m: any = st.turn === 1 ? think(st, 1, q, G as any) : H.shogiPick(st, sk, r); if (!m) return st.turn === 1 ? 0 : 1; st = H.shogiApply(st, m); }
  return 0.5;
};
const tl = (p: P, sk: number) => {
  let a = T.tilesStart(r), t: 1 | 2 = 1; const sc = [0, 0];
  // You don't see every pair: a new player finds most of them, a good one nearly all.
  const see = p.d === 0 ? 0.55 : p.d === 1 ? 0.75 : 0.92;
  while (a.length) { const ps = T.tilePairs(a); if (!ps.length) { a = T.tilesShuffle(a, r); continue; }
    let m: any; if (t === 2) m = T.tilesPick(a, sk, r); else { const seen = ps.filter(() => r() < see); m = (seen.length ? seen : ps).sort((x, y) => T.TILE_WORTH[y[0].kind] - T.TILE_WORTH[x[0].kind])[0]; if (p.d === 2) m = T.tilesPick(a, 0.7, r); }
    sc[t - 1] += T.TILE_WORTH[m[0].kind]; a = a.filter((x) => x !== m[0] && x !== m[1]); t = t === 1 ? 2 : 1; }
  return sc[0] > sc[1] ? 1 : sc[0] < sc[1] ? 0 : 0.5;
};

const pitch = (p: P, sk: number) => { const [h, e] = p.d === 0 ? [0.35, 0.15] : p.d === 1 ? [0.52, 0.2] : [0.7, 0.3]; let a = 0, b = 0; for (let i = 0; i < 5; i++) { a += r() < h ? (r() < e ? 3 : 2) : 0; b += pitchPoints(pitchThrow(sk, r)); } return a > b ? 1 : a < b ? 0 : 0.5; };
const GAMES: Record<string, (p: P, s: number) => number> = { four, draughts: dr, little: sh("little"), court: sh("court"), tiles: tl, pitch };
const g = process.argv[2], until = Date.now() + Number(process.argv[3] ?? 50000);
const key = g === "little" || g === "court" ? "shogi" : g;
const TIER = { best: { love: [key] }, plain: {}, worst: { poor: key } } as any;
const out: string[] = []; const acc: any = {};
while (Date.now() < until) for (const w in PEOPLE) for (const t in TIER) {
  const a = (acc[w + t] ??= { x: 0, n: 0, run: 0, won: 0, k: 0, lose: 0, maxL: 0 });
  const prog = { won: a.n, lost: 0, drawn: 0, run: { [key]: a.run } };
  const sk = tableSkill({ tables: { yunxi: prog }, companions: [] } as any, { id: "yunxi", ...TIER[t] } as any, key as any);
  const v = GAMES[g](PEOPLE[w], sk); a.x += v; a.n++; a.run = v === 1 ? Math.max(0, a.run) + 1 : v === 0 ? Math.min(0, a.run) - 1 : 0; a.maxL = Math.max(a.maxL, -a.run); if (a.run <= -4) a.lose++;
}
console.log(g); for (const w in PEOPLE) console.log("  " + w.padEnd(7), Object.keys(TIER).map((t) => { const a = acc[w + t]; return t + " " + String(Math.round((100 * a.x) / a.n)).padStart(3) + "% (longest losing run " + a.maxL + ")"; }).join("   "), "n=" + acc[w + "best"].n);
