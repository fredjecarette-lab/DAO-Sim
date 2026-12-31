import React, { useEffect, useMemo, useRef, useState } from "react";
import { artFor, faceFor } from "../../../data/artRegistry";
import { TILE_WORTH, tileCovered, tileFree, tilePairs, tilesMatch, tilesPick, tilesShuffle, tilesStart, type Tile } from "../../../game/tableGames/tiles";
import type { Side } from "../../../game/tableGames/types";
import { smallArt } from "../../../utils/smallArt";
import { haptic } from "../../minigames/haptics";
import { cx } from "../../ui";
import { Burst, TurnLine, tableArt } from "./art";
import { ponder, type TableGameProps } from "./types";

/** The ten pictures: five herbs, three treasures, and the two of you (worth the most). */
const PICS: [string, string][] = [
  ["items", "crop/nightlotus"],
  ["items", "crop/pantao"],
  ["items", "crop/flameberry"],
  ["items", "resource/dew_grass"],
  ["items", "crop/chrysanthemum"],
  ["treasures", "tt_jade_cicada"],
  ["treasures", "tt_errand_crane"],
  ["treasures", "tt_moon_mirror"],
];
/** Every tile's picture, by kind; the last two are her face and yours. */
export const tilePics = (faces: [you: string, her: string]): (string | undefined)[] => [...PICS.map(([c, id]) => artFor(c, id, true)), smallArt(faces[1]) ?? faceFor(faces[1]), faces[0]];
/** A tile's stone, picture and dots, filling its box. */
export const TileFace: React.FC<{ kind: number; pic?: string }> = ({ kind, pic }) => (
  <>
    <img src={tableArt(TILE_WORTH[kind] === 3 ? "tiledear" : "tile")} alt="" draggable={false} className="tb-tile-body" />
    {pic && <img src={pic} alt="" draggable={false} className={cx("tb-tile-pic", kind > 7 && "tb-tile-face")} />}
    <span aria-hidden className="tb-tile-worth">{"•".repeat(TILE_WORTH[kind])}</span>
  </>
);
const TAKE_MS = 460;

/** Jade tiles: take a pair in turn from one stack; the rarer the picture, the more it is worth. */
export const TilesGame: React.FC<TableGameProps & { faces: [you: string, her: string] }> = ({ skill, name, companionId, faces, paused, onBeat, onEnd }) => {
  const [tiles, setTiles] = useState<Tile[]>(() => tilesStart(Math.random));
  const [turn, setTurn] = useState<Side>(1);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [picked, setPicked] = useState<number | null>(null);
  const [taking, setTaking] = useState<{ ids: number[]; side: Side; off?: boolean } | null>(null);
  const [no, setNo] = useState<number | null>(null);
  /** Why the tile you tapped stays where it is. */
  const [why, setWhy] = useState<{ text: string; n: number } | null>(null);
  const [stir, setStir] = useState(0);
  const [won, setWon] = useState<{ x: number; y: number; worth: number; n: number }[]>([]);
  const cb = useRef({ onBeat, onEnd });
  cb.current = { onBeat, onEnd };
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const later = (f: () => void, ms: number) => timers.current.push(window.setTimeout(f, ms));
  const free = useMemo(() => new Set(tiles.filter((t) => tileFree(t, tiles)).map((t) => t.id)), [tiles]);
  const pics = useMemo(() => tilePics(faces), [faces[0], faces[1]]); // eslint-disable-line react-hooks/exhaustive-deps

  const take = (a: Tile, b: Tile, side: Side) => {
    const worth = TILE_WORTH[a.kind];
    setPicked(null);
    setTaking({ ids: [a.id, b.id], side });
    later(() => {
      setTaking({ ids: [a.id, b.id], side, off: true });
      setWon([a, b].map((t, i) => ({ x: t.x, y: t.y, worth, n: Date.now() + i })));
      haptic[worth > 1 ? "coin" : "stamp"]();
    }, side === 2 ? 420 : 60);
    later(() => {
      setTaking(null);
      setTiles((list) => list.filter((t) => t.id !== a.id && t.id !== b.id));
      const next: [number, number] = side === 1 ? [score[0] + worth, score[1]] : [score[0], score[1] + worth];
      setScore(next);
      setTurn(side === 1 ? 2 : 1);
      cb.current.onBeat(worth === 3 ? (side === 1 ? "yours" : "hers") : "move", Math.sign(Math.trunc((next[0] - next[1]) / 3)), tiles.length <= 2 ? "end" : worth === 3 ? (side === 1 ? "rare" : "rareHers") : undefined);
    }, (side === 2 ? 420 : 60) + TAKE_MS);
  };

  const done = tiles.length === 0;
  const stuck = !done && !taking && !tilePairs(tiles).length;
  useEffect(() => {
    if (!stuck) return;
    const t = window.setTimeout(() => {
      haptic.turn();
      setStir((n) => n + 1);
      setPicked(null);
      setTiles((list) => tilesShuffle(list, Math.random));
      cb.current.onBeat("shuffle", 0, "stir");
    }, 700);
    return () => window.clearTimeout(t);
  }, [stuck, tiles]);
  useEffect(() => {
    if (done || stuck || taking || turn !== 2 || paused) return;
    const t = window.setTimeout(() => {
      const p = tilesPick(tiles, skill, Math.random);
      if (p) take(p[0], p[1], 2);
    }, ponder());
    return () => window.clearTimeout(t);
  }, [turn, tiles, stuck, taking, done, paused]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!done) return;
    const [a, b] = score;
    if (a !== b) haptic[a > b ? "success" : "fail"]();
    const t = window.setTimeout(() => cb.current.onEnd({ end: a > b ? "won" : a < b ? "lost" : "drawn", good: a - b >= 5, score: a, line: `${a} to ${b}` }), 700);
    return () => window.clearTimeout(t);
  }, [done]); // eslint-disable-line react-hooks/exhaustive-deps

  const tap = (t: Tile) => {
    if (turn !== 1 || taking || stuck) return;
    if (!free.has(t.id)) {
      haptic.tick();
      setNo(t.id);
      setWhy({ text: tileCovered(t, tiles) ? "Another tile lies on it" : "Shut in on both sides", n: Date.now() });
      later(() => setNo(null), 320);
      return;
    }
    if (picked === t.id) return setPicked(null);
    const first = tiles.find((x) => x.id === picked);
    if (first && tilesMatch(first.kind, t.kind)) return take(first, t, 1);
    haptic.select();
    setPicked(t.id);
  };
  const mine = turn === 1 && !taking && !stuck;
  const want = picked !== null ? tiles.find((x) => x.id === picked)?.kind : undefined;
  // Seven tiles across, five rows at most: placed in half tiles.
  return (
    <div className="mx-auto flex h-full w-full flex-col items-center justify-center">
      <TurnLine you={turn === 1} over={done} name={name} companionId={companionId} left={score[0]} right={score[1]} />
      <div className="tb-felt">
      <div key={stir} className={cx("tb-tiles relative", stir > 0 && "tb-stir")}>
        {tiles
          .slice()
          .sort((a, b) => a.z - b.z || a.y - b.y || a.x - b.x)
          .map((t) => {
            const going = taking?.ids.includes(t.id);
            return (
              <button
                key={t.id}
                type="button"
                data-haptic="none"
                onClick={() => tap(t)}
                aria-label={free.has(t.id) ? "Free tile" : "Covered tile"}
                className={cx(
                  "tb-tile absolute",
                  !free.has(t.id) && "tb-tile-shut",
                  picked === t.id && "tb-tile-on",
                  mine && want !== undefined && tilesMatch(want, t.kind) && picked !== t.id && free.has(t.id) && "tb-tile-mate",
                  going && (taking!.off ? (taking!.side === 1 ? "tb-tile-you" : "tb-tile-her") : "tb-tile-on"),
                  no === t.id && "tb-no"
                )}
                style={{ left: `calc(var(--tw) * ${t.x / 2} - ${t.z * 3}px)`, top: `calc(var(--th) * ${t.y / 2} - ${t.z * 5}px)`, zIndex: t.z * 20 + t.y }}
              >
                <TileFace kind={t.kind} pic={pics[t.kind]} />
              </button>
            );
          })}
        {won.map((w) => (
          <React.Fragment key={w.n}>
            <Burst gold={w.worth > 1} x={`calc(var(--tw) * ${w.x / 2 + 0.5})`} y={`calc(var(--th) * ${w.y / 2 + 0.5})`} />
          </React.Fragment>
        ))}
        {why && !stuck && <p key={why.n} role="status" className="tb-why pointer-events-none absolute left-1/2 top-full z-[90] whitespace-nowrap">{why.text}</p>}
        {stuck && <p className="absolute inset-0 z-[90] grid place-items-center font-heading text-[18px] text-white">No pairs left · they are shuffled</p>}
      </div>
      </div>
    </div>
  );
};
