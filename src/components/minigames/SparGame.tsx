import React, { useEffect, useRef, useState } from "react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { CultivationStyles, InkBurst } from "./cultivationPieces";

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

  const resolve = (ok: boolean) => {
    if (resolved.current || doneRef.current) return;
    resolved.current = true;
    if (ok) haptic.tap();
    else haptic.fail();
    resultsRef.current = [...resultsRef.current, { at: pointRef.current, ok }];
    setResults(resultsRef.current);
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
        <svg aria-hidden="true" viewBox="0 0 320 200" className="absolute inset-0 h-full w-full">
          <TrainingPost />
          {POINTS.map((q, i) => (
            <circle
              key={i}
              cx={q.x * 3.2}
              cy={q.y * 2}
              r="9"
              fill={i === point && !waiting ? "rgba(236,198,110,.22)" : "rgba(236,198,110,.07)"}
              stroke="#ecc66e"
              strokeOpacity={i === point && !waiting ? 0.95 : 0.3}
              strokeWidth="1.6"
            />
          ))}
        </svg>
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

/** A wooden training post on a stone base, three arms out (one high left, one right, one low left). */
const TrainingPost: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="sp-wood" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#3a2716" />
        <stop offset=".45" stopColor="#7a5432" />
        <stop offset="1" stopColor="#3a2716" />
      </linearGradient>
    </defs>
    <path d="M6 196 Q80 192.5 160 195 T314 195.5 L314 198.5 Q160 199.5 6 198.5 Z" fill="#111115" opacity=".75" />
    <rect x="128" y="168" width="64" height="18" rx="3" fill="#4a4740" stroke="#111115" strokeWidth="1.2" />
    <rect x="146" y="22" width="28" height="150" rx="9" fill="url(#sp-wood)" stroke="#111115" strokeWidth="1.4" />
    <path d="M150 52 h20 M150 98 h20 M150 140 h20" stroke="#2a1c10" strokeWidth="1.1" strokeOpacity=".7" />
    {/* High left, right, low left: each ends at its POINT */}
    <path d="M148 60 L106 60" stroke="#6b482a" strokeWidth="11" strokeLinecap="round" />
    <path d="M172 94 L221 94" stroke="#6b482a" strokeWidth="11" strokeLinecap="round" />
    <path d="M148 132 L99 132" stroke="#6b482a" strokeWidth="11" strokeLinecap="round" />
    <path d="M148 60 L106 60 M172 94 L221 94 M148 132 L99 132" stroke="#111115" strokeWidth="1" strokeOpacity=".5" fill="none" />
  </g>
);

const SPAR_CSS = `
.sp-stage { touch-action: manipulation; }
.sp-ring {
  position: absolute; width: 44px; height: 44px; border-radius: 50%;
  border: 2.5px solid rgba(241, 238, 230, .85);
  box-shadow: 0 0 10px rgba(0, 0, 0, .45);
  will-change: transform; pointer-events: none;
}
.sp-ring[data-hot] { border-color: #ecc66e; box-shadow: 0 0 14px rgba(232, 185, 84, .6); }
`;
