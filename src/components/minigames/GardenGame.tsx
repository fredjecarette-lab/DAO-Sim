import React, { useEffect, useRef, useState } from "react";
import { haptic } from "./haptics";
import { MinigameProps } from "./types";
import { PlotArt } from "./inkIcons";
import { artFor } from "../../data/artRegistry";
import { GARDEN_CSS, SoilBed, Sparkle } from "./craftPieces";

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

/** A plot's picture: the painted sprite (src/art/gemini/minigames/garden/<need>.webp) or the ink drawing. */
const PlotSprite: React.FC<{ need: Need; className?: string; style?: React.CSSProperties }> = ({ need, className = "", style }) => {
  const painted = artFor("minigames/garden", need);
  return painted ? (
    <img decoding="async" src={painted} alt="" aria-hidden="true" draggable={false} data-need={need} className={`gd-sprite ${className}`} style={style} />
  ) : (
    <span aria-hidden="true" className={`gd-sprite grid place-items-center ${className}`} style={style}>
      <PlotArt need={need} />
    </span>
  );
};

const SPECKS = [
  [-26, -22],
  [-12, -34],
  [6, -30],
  [20, -24],
  [30, -12],
];
const RAYS = [0, 45, 90, 135, 180, 225, 270, 315];
const STARS = [
  [-30, -26],
  [26, -30],
  [-22, 18],
  [30, 14],
  [0, -40],
];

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
  // Visual only: the last thing done to each plot (pulled, watered, caught), replayed as an animation.
  const [fx, setFx] = useState<Record<number, { need: Need; n: number }>>({});
  const fxCount = useRef(0);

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
    const n = ++fxCount.current;
    setFx((f) => ({ ...f, [i]: { need: t.need, n } }));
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
      <style>{GARDEN_CSS}</style>
      <p className="mg-prompt">
        <span className="mg-em">Pull</span> weeds, <span className="mg-em">water</span> dry soil and catch the{" "}
        <span className="mg-em">sparkling</span> spirit fruit.
      </p>
      <div className="mg-meter w-full max-w-[340px]">
        <div className="mg-meter-fill" data-tone="jade" style={{ width: "100%", transform: `scaleX(${Math.max(0, Math.min(1, timePct / 100))})` }} />
      </div>
      <div className="mg-stage w-full max-w-[360px]">
        <div className="gd-grid">
          {tiles.map((t, i) => {
            const last = fx[i];
            return (
              <div
                key={i}
                data-tile={i}
                data-need={t.need}
                data-state={t.need === "ripe" ? "lit" : undefined}
                className="mg-tile gd-plot"
              >
                {/* The drawing never takes the touch: the tile (which stays) does. */}
                <SoilBed dry={t.need === "dry"} />
                <span className="gd-scene">
                  {t.need === "ripe" && (
                    <>
                      <span className="gd-halo" />
                      <span key={`fade-${t.expiresAt}`} className="gd-fade" />
                    </>
                  )}
                  <PlotSprite
                    key={`${t.need}-${t.expiresAt ?? ""}`}
                    need={t.need}
                    className="gd-in"
                    style={{ animationDelay: elapsed < 300 ? `${i * 60}ms` : t.need === "done" && last ? "140ms" : undefined }}
                  />
                  {last && (
                    <React.Fragment key={last.n}>
                      {last.need === "weed" && (
                        <>
                          <span className="gd-out gd-out-pull">
                            <PlotSprite need="weed" />
                          </span>
                          {SPECKS.map(([x, y], k) => (
                            <span
                              key={k}
                              className="gd-speck"
                              style={{ ["--dx" as string]: `${x}px`, ["--dy" as string]: `${y}px`, animationDelay: `${60 + k * 20}ms` } as React.CSSProperties}
                            />
                          ))}
                        </>
                      )}
                      {last.need === "dry" && (
                        <>
                          <span className="gd-out gd-out-water">
                            <PlotSprite need="dry" />
                          </span>
                          {[30, 52, 70].map((x, k) => (
                            <span key={k} className="gd-rain" style={{ left: `${x}%`, animationDelay: `${k * 70}ms` }} />
                          ))}
                          <span className="gd-ripple" style={{ animationDelay: "200ms" }} />
                          <span className="gd-ripple b" style={{ animationDelay: "330ms" }} />
                        </>
                      )}
                      {last.need === "ripe" && (
                        <>
                          <span className="gd-out gd-out-catch">
                            <PlotSprite need="ripe" />
                          </span>
                          <span className="gd-burst">
                            <span />
                            <span style={{ animationDelay: "120ms" }} />
                          </span>
                          {RAYS.map((deg) => (
                            <span key={deg} className="gd-ray" style={{ ["--r" as string]: `${deg}deg` } as React.CSSProperties} />
                          ))}
                          {STARS.map(([x, y], k) => (
                            <Sparkle
                              key={k}
                              className="gd-star"
                              style={{ ["--dx" as string]: `${x}px`, ["--dy" as string]: `${y}px`, animationDelay: `${k * 40}ms` } as React.CSSProperties}
                            />
                          ))}
                        </>
                      )}
                    </React.Fragment>
                  )}
                  {t.need === "ripe" && (
                    <>
                      <Sparkle className="gd-glint" style={{ right: "2%", top: "6%" }} />
                      <Sparkle className="gd-glint" style={{ left: "6%", top: "38%", animationDelay: ".45s", width: 9, height: 9 }} />
                    </>
                  )}
                </span>
                <span className="gd-hint">{NEED_HINT[t.need]}</span>
              </div>
            );
          })}
        </div>
      </div>
      <p className="mg-caption tabular-nums">Tended: {score}</p>
    </div>
  );
};
