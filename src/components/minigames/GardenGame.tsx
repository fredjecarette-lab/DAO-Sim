import React, { useEffect, useRef, useState } from "react";
import { haptic } from "./haptics";
import { MinigameProps } from "./types";
import { Sparkle } from "./craftPieces";
import { Bed, BedFront, Plant, RainCloud, Terrace, gardenArt } from "../sect/gardenPieces";
import type { CropKey } from "../../types/game";
import "../sect/gardenStage.css";
import "./gardenGame.css";

const TIME_LIMIT_MS = 8000;
const TILE_COUNT = 6;

type Need = "weed" | "dry" | "ripe" | "done";

interface Tile {
  need: Need;
  /** Ripe sparkles vanish after a moment. */
  expiresAt?: number;
}

const NEED_HINT: Record<Need, string> = { weed: "Pull", dry: "Water", ripe: "Harvest", done: "" };

/** What grows here this time: six of the terraces' crops. */
const CROPS_HERE: CropKey[] = ["lotus", "orchid", "ginseng", "dewflower", "flameberry", "frostplum", "nightlotus", "pantao", "chaoslotus", "wyrmfruit"];

const Picture: React.FC<{ id: string }> = ({ id }) => <img src={gardenArt(id)} alt="" aria-hidden="true" draggable={false} decoding="async" className="gf-pic" />;

const SPECKS = [
  [-26, -22],
  [-12, -34],
  [6, -30],
  [20, -24],
  [30, -12],
];
const STARS = [
  [-30, -26],
  [26, -30],
  [-22, 18],
  [30, 14],
  [0, -40],
];

/**
 * Gardening: tap weeds, draw the rain cloud over dry soil with your finger,
 * and tap spirit fruit while it glows. The beds and plants are the Herb Terraces' own.
 */
export const GardenGame: React.FC<MinigameProps> = ({ onComplete }) => {
  const [tiles, setTiles] = useState<Tile[]>(() =>
    Array.from({ length: TILE_COUNT }, (_, i) => ({ need: i % 2 === 0 ? "weed" : "dry" }))
  );
  const [crops] = useState(() => [...CROPS_HERE].sort(() => Math.random() - 0.5).slice(0, TILE_COUNT));
  const stage = useRef<HTMLDivElement>(null);
  const cloud = useRef<HTMLSpanElement>(null);
  const [rain, setRain] = useState(0);
  useEffect(() => {
    if (!rain) return;
    const id = window.setTimeout(() => setRain(0), 620);
    return () => window.clearTimeout(id);
  }, [rain]);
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
    if (t.need === "dry") setRain(n);
    setFx((f) => ({ ...f, [i]: { need: t.need, n } }));
    scoreRef.current += 1;
    setScore(scoreRef.current);
    const next = tilesRef.current.map((tile, idx) => (idx === i ? { need: "done" as Need } : tile));
    tilesRef.current = next;
    setTiles((prev) => prev.map((tile, idx) => (idx === i ? { need: "done" as Need } : tile)));
  };

  /** The cloud hangs over the finger while it is down. */
  const moveCloud = (x: number, y: number, shown: boolean) => {
    const el = cloud.current;
    const box = stage.current?.getBoundingClientRect();
    if (!el || !box) return;
    if (shown) el.style.transform = `translate3d(${x - box.left}px, ${y - box.top}px, 0)`;
    el.style.opacity = shown ? "1" : "0";
  };
  const lift = () => {
    pointerDown.current = false;
    window.setTimeout(() => !pointerDown.current && moveCloud(0, 0, false), 420);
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
        if (i != null && tilesRef.current[i]?.need === "dry") moveCloud(e.clientX, e.clientY, true);
        if (i != null) resolve(i, "tap");
      }}
      onPointerMove={(e) => {
        if (!pointerDown.current) return;
        moveCloud(e.clientX, e.clientY, true);
        const i = tileFromPoint(e.clientX, e.clientY);
        if (i != null && tilesRef.current[i]?.need === "dry") resolve(i, "drag");
      }}
      onPointerUp={lift}
      onPointerCancel={lift}
      onLostPointerCapture={lift}
    >
      <p className="mg-prompt">
        <span className="mg-em">Pull</span> weeds, <span className="mg-em">water</span> dry soil and catch the{" "}
        <span className="mg-em">glowing</span> spirit fruit.
      </p>
      <div className="mg-meter w-full max-w-[340px]">
        <div className="mg-meter-fill" data-tone="jade" style={{ width: "100%", transform: `scaleX(${Math.max(0, Math.min(1, timePct / 100))})` }} />
      </div>
      <div ref={stage} className="mg-stage gg-stage w-full max-w-[360px]">
        {[0, 3].map((from) => (
          <div key={from} className="gg-row" style={{ zIndex: from ? 2 : 1 }}>
            <Terrace shift={from * 19} />
            {tiles.slice(from, from + 3).map((t, k) => {
              const i = from + k;
              const last = fx[i];
              const star = (x: number, y: number, n: number) => ({ "--dx": `${x}px`, "--dy": `${y}px`, animationDelay: `${n}ms` }) as React.CSSProperties;
              return (
                <div key={i} data-tile={i} data-need={t.need} className="gg-cell">
                  {/* Nothing drawn takes the touch: the cell (which stays) does. */}
                  <Bed soil={1} wet={t.need !== "dry"} />
                  {t.need === "ripe" ? (
                    <React.Fragment key={`ripe-${t.expiresAt}`}>
                      <Plant crop={crops[i]} stage="Mature" index={i} fresh />
                      <span className="gg-fade" />
                    </React.Fragment>
                  ) : t.need === "done" ? (
                    <Plant key={`done-${last?.n}`} crop={crops[i]} stage={last?.need === "ripe" ? "Sprout" : "Growing"} index={i} fresh />
                  ) : (
                    <span key={t.need} className="gf-plant gf-grow">
                      <span className="gf-sway"><Picture id={t.need === "dry" ? "wilt_0" : "weed_0"} /></span>
                    </span>
                  )}
                  <BedFront soil={1} />
                  {last && (
                    <React.Fragment key={last.n}>
                      {last.need === "weed" && (
                        <>
                          <span className="gf-plant gg-pull"><Picture id="weed_0" /></span>
                          {SPECKS.map(([x, y], n) => <span key={n} className="gg-speck" style={star(x, y, 60 + n * 20)} />)}
                        </>
                      )}
                      {last.need === "dry" && (
                        <>
                          <span className="gg-ripple" style={{ animationDelay: "160ms" }} />
                          <span className="gg-ripple" style={{ animationDelay: "320ms" }} />
                        </>
                      )}
                      {last.need === "ripe" && (
                        <>
                          <span className="gg-catch"><Plant crop={crops[i]} stage="Mature" index={i} /></span>
                          {STARS.map(([x, y], n) => <Sparkle key={n} className="gg-star" style={star(x, y, n * 40)} />)}
                        </>
                      )}
                    </React.Fragment>
                  )}
                  <span className="gg-hint">{NEED_HINT[t.need]}</span>
                </div>
              );
            })}
          </div>
        ))}
        <RainCloud ref={cloud} raining={rain > 0} />
      </div>
      <p className="mg-caption tabular-nums">Tended: {score}</p>
    </div>
  );
};
