import React, { useEffect, useRef, useState } from "react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { CultivationStyles, InkBurst } from "./cultivationPieces";
import { Piece } from "./playArt";
import { boxIn, debris, play, sparks } from "../skills/sceneFx";
import "../skills/gatherStage.css";

/**
 * Sparring (Training Grounds drills and Body Tempering): a training post swings its arms at you. A ring
 * closes on one arm's gold mark; tap Parry while the ring sits on the mark. Four strikes, three parries win.
 * (Owner, Dec 2026: the drills borrowed the beam-raising build game, which made no sense for a spar.)
 */
const STRIKES = 4;
const NEED = 3;
const START = 2.7;
const END = 0.5;
const WINDOW: [number, number] = [0.78, 1.28];
const GAP_MS = 520;

/** Where the post's arms end, in % of the stage (the gold marks). */
const POINTS = [
  { x: 33, y: 30 },
  { x: 69, y: 47 },
  { x: 31, y: 66 },
];

type Outcome = { at: number; ok: boolean };

export const SparGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = params?.difficulty ?? 0.3;
  const dur = 1300 - difficulty * 380;
  const [scale, setScale] = useState(START);
  const [point, setPoint] = useState(0);
  const [results, setResults] = useState<Outcome[]>([]);
  const [waiting, setWaiting] = useState(true);
  const [pressed, setPressed] = useState(false);
  const post = useRef<HTMLSpanElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<Outcome[]>([]);
  const strikeStart = useRef(performance.now() + 1200);
  const pointRef = useRef(0);
  const resolved = useRef(false);
  const doneRef = useRef(false);
  const waitingRef = useRef(true);
  const scaleRef = useRef(START);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    stopVibration();
    const good = resultsRef.current.filter((r) => r.ok).length;
    const success = good >= NEED;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality: good / STRIKES,
      detail: good === STRIKES ? "Every strike turned aside." : success ? "You held your guard." : "The post got through your guard.",
    });
  };

  /** The post takes it: it rocks back with chips flying, or swings on through your guard. */
  const answer = (ok: boolean) => {
    const at = POINTS[pointRef.current];
    const s = boxIn(fx.current, fx.current);
    const x = (at.x / 100) * s.w;
    const y = (at.y / 100) * s.h;
    const away = at.x < 50 ? 1 : -1;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const k = ok ? 2.6 * away : -3.4 * away;
      play(post.current, [{ transform: "none" }, { transform: `rotate(${k}deg)`, offset: 0.18 }, { transform: `rotate(${-k * 0.45}deg)`, offset: 0.48 }, { transform: `rotate(${k * 0.16}deg)`, offset: 0.74 }, { transform: "none" }], { duration: 820, easing: "ease-out" });
    }
    if (!ok) return;
    sparks(fx.current, x, y, "#ffe29a", 12);
    debris(fx.current, x, y, s.h - 10, ["#a06f45", "#6a3d23", "#c99a62"], 8, -away as 1 | -1, "wood");
  };

  const resolve = (ok: boolean) => {
    if (resolved.current || doneRef.current) return;
    resolved.current = true;
    if (ok) haptic.tap();
    else haptic.fail();
    resultsRef.current = [...resultsRef.current, { at: pointRef.current, ok }];
    setResults(resultsRef.current);
    answer(ok);
    setWaiting(true);
    if (resultsRef.current.length >= STRIKES) {
      window.setTimeout(finish, 450);
      return;
    }
    // The next arm swings from another side.
    const next = (pointRef.current + 1 + Math.floor(Math.random() * (POINTS.length - 1))) % POINTS.length;
    window.setTimeout(() => {
      pointRef.current = next;
      setPoint(next);
      strikeStart.current = performance.now();
      resolved.current = false;
      setWaiting(false);
    }, GAP_MS);
  };

  useEffect(() => {
    let raf = 0;
    const loop = (t: number) => {
      const e = t - strikeStart.current;
      if (e >= 0 && !resolved.current) {
        if (waitingRef.current) {
          waitingRef.current = false;
          setWaiting(false);
        }
        const s = START - (START - END) * Math.min(1, e / dur);
        scaleRef.current = s;
        setScale(s);
        // The ring passed the mark: the blow lands.
        if (s < WINDOW[0] - 0.02) resolve(false);
      }
      if (!doneRef.current) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const parry = (e: React.PointerEvent) => {
    e.preventDefault();
    setPressed(true);
    if (resolved.current || doneRef.current || performance.now() < strikeStart.current) return;
    resolve(scaleRef.current >= WINDOW[0] && scaleRef.current <= WINDOW[1]);
  };

  const good = results.filter((r) => r.ok).length;
  const last = results[results.length - 1];
  const p = POINTS[point];
  const inWindow = !waiting && scale >= WINDOW[0] && scale <= WINDOW[1];

  return (
    <div className="flex select-none flex-col items-center gap-3">
      <CultivationStyles />
      <style>{SPAR_CSS}</style>
      <p className="mg-prompt">
        Tap <span className="mg-em">Parry</span> as the ring closes on the gold mark.
      </p>

      <div className="w-full max-w-[360px]">
        <div className="mg-hud">
          <span>{`Parried ${good} / ${STRIKES}`}</span>
          <span className="mg-pips" aria-hidden="true">
            {Array.from({ length: STRIKES }, (_, i) => (
              <span
                key={i}
                className="mg-pip"
                data-state={results[i] === undefined ? (i === results.length ? "now" : undefined) : results[i].ok ? "done" : "miss"}
              />
            ))}
          </span>
        </div>
      </div>

      <div className="mg-stage sp-stage aspect-[16/10] w-full max-w-[360px]" onPointerDown={parry} onPointerUp={() => setPressed(false)}>
        <i aria-hidden="true" className="sp-floor" />
        <span ref={post} aria-hidden="true" className="sp-post"><Piece id="dummy" className="h-full w-full" /></span>
        {POINTS.map((q, i) => (
          <i key={i} aria-hidden="true" className="sp-mark" data-on={i === point && !waiting ? "" : undefined} style={{ left: `${q.x}%`, top: `${q.y}%` }} />
        ))}
        {!waiting && (
          <span
            aria-hidden="true"
            className="sp-ring"
            data-hot={inWindow ? "" : undefined}
            style={{ left: `${p.x}%`, top: `${p.y}%`, transform: `translate(-50%, -50%) scale(${scale})` }}
          />
        )}
        {last && (
          <InkBurst
            key={`b${results.length}`}
            x={`${POINTS[last.at].x}%`}
            y={`${POINTS[last.at].y}%`}
            tone={last.ok ? "gold" : "vermilion"}
            size={last.ok ? 58 : 42}
          />
        )}
        <div ref={fx} aria-hidden="true" className="gs-fx pointer-events-none absolute inset-0" />
      </div>

      <button
        type="button"
        onPointerDown={parry}
        onPointerUp={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onContextMenu={(e) => e.preventDefault()}
        data-active={pressed ? "" : undefined}
        className="mg-hold mt-1"
      >
        Parry
      </button>
    </div>
  );
};

const SPAR_CSS = `
.sp-stage { touch-action: manipulation; }
.sp-floor { position: absolute; left: 12%; right: 12%; bottom: 0; height: 15%; border-radius: 50%; background: radial-gradient(closest-side, rgba(5, 4, 6, .8), rgba(5, 4, 6, 0)); }
.sp-post { position: absolute; inset: 0; transform-origin: 50% 96%; will-change: transform; }
.sp-mark, .sp-ring { position: absolute; border-radius: 50%; pointer-events: none; }
.sp-mark {
  width: 22px; height: 22px; margin: -11px 0 0 -11px; opacity: .5; transform: scale(.82); transition: opacity 180ms ease, transform 180ms ease;
  border: 1.5px solid #ecc66e; background: radial-gradient(circle, rgba(255, 232, 160, .55), rgba(236, 198, 110, .12) 70%); box-shadow: 0 0 0 1px rgba(20, 10, 6, .6);
}
.sp-mark[data-on] { opacity: 1; transform: scale(1); box-shadow: 0 0 0 1px rgba(20, 10, 6, .6), 0 0 16px 3px rgba(255, 214, 120, .6); }
.sp-ring {
  width: 44px; height: 44px; will-change: transform;
  border: 1.6px solid rgba(214, 244, 232, .95); box-shadow: 0 0 0 1px rgba(8, 20, 16, .5), 0 0 12px rgba(120, 220, 180, .5), inset 0 0 10px rgba(120, 220, 180, .35);
}
.sp-ring[data-hot] { border-color: #ffe29a; box-shadow: 0 0 0 1px rgba(40, 20, 6, .5), 0 0 18px 3px rgba(255, 210, 110, .85), inset 0 0 12px rgba(255, 210, 110, .5); }
`;
