import React, { useEffect, useRef, useState } from "react";
import { haptic } from "./haptics";
import { MinigameProps } from "./types";
import { PlotArt } from "./inkIcons";

const TIME_LIMIT_MS = 8000;
const TILE_COUNT = 6;

type Need = "weed" | "dry" | "ripe" | "done";

interface Tile {
  need: Need;
  /** Ripe sparkles vanish after a moment. */
  expiresAt?: number;
}

const NEED_HINT: Record<Need, string> = {
  weed: "Tap to pull",
  dry: "Drag to water",
  ripe: "Tap to harvest",
  done: "",
};

/**
 * Gardening: tap weeds, drag your finger across dry soil to water it,
 * and tap sparkling spirit fruit before it fades.
 */
export const GardenGame: React.FC<MinigameProps> = ({ onComplete }) => {
  const [tiles, setTiles] = useState<Tile[]>(() =>
    Array.from({ length: TILE_COUNT }, (_, i) => ({ need: i % 2 === 0 ? "weed" : "dry" }))
  );
  const [elapsed, setElapsed] = useState(0);
  const [score, setScore] = useState(0);
  const totalRef = useRef(TILE_COUNT);
  const scoreRef = useRef(0);
  const pointerDown = useRef(false);
  const doneRef = useRef(false);
  const startRef = useRef(performance.now());
  const nextSpawn = useRef(1500);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    const quality = Math.min(1, scoreRef.current / Math.max(1, totalRef.current));
    const success = quality >= 0.7;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality,
      detail: success
        ? quality >= 0.95
          ? "Every plot tended. The terrace glows."
          : "The terrace is well cared for."
        : "Too many plots left untended.",
    });
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      const e = performance.now() - startRef.current;
      setElapsed(e);
      setTiles((prev) => {
        let next = prev.map((t) =>
          t.need === "ripe" && t.expiresAt && t.expiresAt < e ? { need: "done" as Need } : t
        );
        if (e > nextSpawn.current && e < TIME_LIMIT_MS - 1200) {
          nextSpawn.current = e + 1300;
          const free = next
            .map((t, i) => (t.need === "done" ? i : -1))
            .filter((i) => i >= 0);
          if (free.length > 0) {
            const idx = free[Math.floor(Math.random() * free.length)];
            const roll = Math.random();
            const need: Need = roll < 0.4 ? "ripe" : roll < 0.7 ? "weed" : "dry";
            totalRef.current += 1;
            next = next.map((t, i) =>
              i === idx ? { need, expiresAt: need === "ripe" ? e + 1600 : undefined } : t
            );
          }
        }
        return next;
      });
      if (e >= TIME_LIMIT_MS) finish();
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Side effects stay out of the state updater (it can run twice); read the tiles from a ref.
  const tilesRef = useRef(tiles);
  tilesRef.current = tiles;
  const resolve = (i: number, action: "tap" | "drag") => {
    if (doneRef.current) return;
    const t = tilesRef.current[i];
    if (!t) return;
    const ok =
      (t.need === "weed" && action === "tap") ||
      (t.need === "ripe" && action === "tap") ||
      (t.need === "dry" && (action === "drag" || action === "tap"));
    if (!ok) return;
    haptic.tap();
    scoreRef.current += 1;
    setScore(scoreRef.current);
    const next = tilesRef.current.map((tile, idx) => (idx === i ? { need: "done" as Need } : tile));
    tilesRef.current = next;
    setTiles((prev) => prev.map((tile, idx) => (idx === i ? { need: "done" as Need } : tile)));
  };

  const tileFromPoint = (x: number, y: number): number | null => {
    const el = document.elementFromPoint(x, y) as HTMLElement | null;
    const attr = el?.closest("[data-tile]")?.getAttribute("data-tile");
    return attr != null ? Number(attr) : null;
  };

  const timePct = Math.max(0, 100 - (elapsed / TIME_LIMIT_MS) * 100);

  return (
    <div
      className="flex select-none flex-col items-center gap-4"
      style={{ touchAction: "none", WebkitTouchCallout: "none" }}
      onPointerDown={(e) => {
        pointerDown.current = true;
        // Capture on the board itself, a stable element: the touch used to start on a plot's
        // drawing, which is replaced when the plot resolves, and iOS then stopped sending the
        // gesture anywhere (playtest: "touch controls stopped working randomly").
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* synthetic pointer */
        }
        const i = tileFromPoint(e.clientX, e.clientY);
        if (i != null) resolve(i, "tap");
      }}
      onPointerMove={(e) => {
        if (!pointerDown.current) return;
        const i = tileFromPoint(e.clientX, e.clientY);
        if (i != null && tilesRef.current[i]?.need === "dry") resolve(i, "drag");
      }}
      onPointerUp={() => (pointerDown.current = false)}
      onPointerCancel={() => (pointerDown.current = false)}
      onLostPointerCapture={() => (pointerDown.current = false)}
    >
      <p className="text-center text-sm text-[#e3dfd4]">
        Pull weeds, water dry soil and catch the sparkling spirit fruit.
      </p>
      <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#0f1014]">
        <div className="h-full bg-[#36a67d] transition-[width] duration-100" style={{ width: `${timePct}%` }} />
      </div>
      <div className="grid w-full max-w-xs grid-cols-3 gap-2.5">
        {tiles.map((t, i) => (
          <div
            key={i}
            data-tile={i}
            className={`flex aspect-square flex-col items-center justify-center rounded-xl border-2 text-3xl transition-colors ${
              t.need === "done"
                ? "border-[#2c5c47] bg-[#173528]"
                : t.need === "ripe"
                ? "border-[#e8b954] bg-[#3a2f17] shadow-[0_0_14px_rgba(232,185,84,0.45)]"
                : t.need === "dry"
                ? "border-[#7a5a35] bg-[#3b2a1a]"
                : "border-[#4b6b3a] bg-[#22301a]"
            }`}
          >
            {/* The drawing never takes the touch: the tile (which stays) does. */}
            <span className="pointer-events-none flex flex-col items-center">
              <PlotArt need={t.need} />
              <span className="mt-1.5 text-[10.5px] text-[#cbc7be]">{NEED_HINT[t.need]}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs tabular-nums text-[#cbc7be]">Tended: {score}</p>
    </div>
  );
};
