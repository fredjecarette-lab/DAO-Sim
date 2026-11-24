import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { CultivationStyles, InkBurst, ScaleMeter } from "./cultivationPieces";

/**
 * Dao Comprehension: connect the constellation. A brush stroke traces a path through
 * the stars, then fades. Tap the stars in the same order; each correct tap draws a gold
 * ink line, a wrong tap is a miss (MAX_MISSES ends it). A soft countdown runs out too.
 * Stars are real buttons, so Tab + Enter / Space works for keyboard players.
 * quality = connected/total * (1 - 0.15*misses) + a small time bonus, clamped 0..1.
 */
const BASE_STARS = 5; // +1 per 0.25 difficulty
const MAX_STARS = 8;
const SEG_MS = 520; // brush time per segment of the demo trace
const HOLD_MS = 650; // trace stays fully visible
const FADE_MS = 600;
const BASE_TIME_MS = 12000; // + PER_STAR_MS per star
const PER_STAR_MS = 1000;
const MAX_MISSES = 2;
const MISS_PENALTY = 0.15;
const TIME_BONUS = 0.1;
const MIN_DIST = 20; // % of field between stars

interface Star {
  x: number;
  y: number;
}

const makeStars = (n: number): Star[] => {
  const stars: Star[] = [];
  let minD = MIN_DIST;
  let tries = 0;
  while (stars.length < n) {
    const s = { x: 10 + Math.random() * 80, y: 10 + Math.random() * 80 };
    if (stars.every((o) => Math.hypot(o.x - s.x, o.y - s.y) >= minD)) stars.push(s);
    if (++tries % 300 === 0) minD -= 1; // never stall on an unlucky layout
  }
  return stars;
};

type Phase = "show" | "play" | "done";

export const ComprehendGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.3));
  const total = Math.min(MAX_STARS, BASE_STARS + Math.floor(difficulty / 0.25));
  const timeMs = BASE_TIME_MS + PER_STAR_MS * total;
  const showMs = (total - 1) * SEG_MS + HOLD_MS + FADE_MS;
  const reduce = useReducedMotion();

  const [stars] = useState(() => makeStars(total));
  // DOM / tab order follows reading order, not the constellation order.
  const [tabOrder] = useState(() =>
    stars.map((s, i) => ({ s, i })).sort((a, b) => a.s.y - b.s.y || a.s.x - b.s.x).map((o) => o.i)
  );
  const [phase, setPhase] = useState<Phase>("show");
  const [clock, setClock] = useState(0); // ms since start of current phase
  const [connected, setConnected] = useState(0);
  const [misses, setMisses] = useState(0);
  const [wrong, setWrong] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("show");
  const connRef = useRef(0);
  const missRef = useRef(0);
  const doneRef = useRef(false);
  const playStart = useRef(0);
  const timers = useRef(new Set<number>());

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
  };

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    phaseRef.current = "done";
    setPhase("done");
    const c = connRef.current;
    const m = missRef.current;
    const success = c >= total;
    const left = Math.max(0, 1 - (performance.now() - playStart.current) / timeMs);
    const quality = Math.max(0, Math.min(1, (c / total) * (1 - MISS_PENALTY * m) + (success ? TIME_BONUS * left : 0)));
    if (success) haptic.success();
    else haptic.fail();
    later(
      () =>
        onComplete({
          success,
          quality,
          detail: success
            ? m === 0
              ? "The constellation blazed whole: the Dao is understood."
              : `Insight gained after ${m} stumble${m > 1 ? "s" : ""}.`
            : m >= MAX_MISSES
            ? `The pattern scattered after ${c} of ${total} stars.`
            : `Time ran out at ${c} of ${total} stars.`,
          stats: { connected: c, misses: m },
        }),
      450
    );
  };

  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      if (phaseRef.current === "show") {
        const t = now - t0;
        setClock(t);
        if (t >= showMs) {
          phaseRef.current = "play";
          playStart.current = now;
          setPhase("play");
          setClock(0);
          haptic.tap();
        }
      } else if (phaseRef.current === "play") {
        const t = now - playStart.current;
        setClock(t);
        if (t >= timeMs) finish();
      }
      if (!doneRef.current) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const pending = timers.current;
    return () => {
      cancelAnimationFrame(raf);
      pending.forEach((id) => window.clearTimeout(id));
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tap = (i: number) => {
    if (phaseRef.current !== "play" || doneRef.current) return;
    if (i < connRef.current) return; // already lit: ignore
    if (i === connRef.current) {
      connRef.current += 1;
      setConnected(connRef.current);
      haptic.tap();
      if (connRef.current >= total) finish();
    } else {
      missRef.current += 1;
      setMisses(missRef.current);
      setWrong(i);
      haptic.strike();
      later(() => setWrong(null), 380);
      if (missRef.current >= MAX_MISSES) finish();
    }
  };

  // Demo trace: how much of the path the brush has drawn, and its fade.
  const drawn = phase === "show" ? Math.min(total - 1, clock / SEG_MS) : 0;
  const shownSegs = reduce ? Math.floor(drawn + 1e-6) + (drawn >= total - 1 ? 0 : 1) : drawn; // reduced: whole segments
  const traceOpacity =
    phase !== "show" ? 0 : Math.max(0, Math.min(1, 1 - (clock - (total - 1) * SEG_MS - HOLD_MS) / FADE_MS));
  const tracePts: string[] = [];
  for (let k = 0; k <= Math.min(total - 1, Math.ceil(shownSegs)); k++) {
    const a = stars[Math.max(0, k - 1)];
    const b = stars[k];
    const f = k === 0 ? 1 : Math.max(0, Math.min(1, shownSegs - (k - 1)));
    tracePts.push(`${a.x + (b.x - a.x) * f},${a.y + (b.y - a.y) * f}`);
  }
  const timeLeft = phase === "play" ? Math.max(0, timeMs - clock) : phase === "show" ? timeMs : 0;
  const litByTrace = (i: number) => phase === "show" && i <= shownSegs + 0.02;

  const whole = phase === "done" && connected >= total;
  const brush = phase === "show" && shownSegs < total - 1 + 1e-6 && traceOpacity > 0 ? tracePts[tracePts.length - 1] : null;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <CultivationStyles />
      <style>{STAR_CSS}</style>
      <p className="mg-prompt">
        {phase === "show" ? (
          <>Watch the brush trace the constellation…</>
        ) : (
          <>
            Tap the stars <span className="mg-em">in the same order</span>.
          </>
        )}
      </p>

      <div className="w-full max-w-[320px]">
        <div className="mg-hud">
          <span>
            {connected} / {total} stars
          </span>
          <span className="inline-flex items-center gap-2">
            Slips
            <span className="sr-only">
              {misses} of {MAX_MISSES}
            </span>
            <span className="mg-pips" aria-hidden="true">
              {Array.from({ length: MAX_MISSES }, (_, k) => (
                <span key={k} className="mg-pip" data-state={k < misses ? "miss" : undefined} />
              ))}
            </span>
          </span>
        </div>
        <div className="mt-2 flex items-center gap-2.5">
          <ScaleMeter className="flex-1" value={timeLeft / timeMs} tone={timeLeft < 4000 ? "fire" : undefined} />
          <span
            className="mg-hud w-8 justify-end tabular-nums"
            style={{ textTransform: "none" }}
            data-low={timeLeft < 4000 ? "" : undefined}
            aria-label={`${Math.ceil(timeLeft / 1000)} seconds left`}
          >
            {Math.ceil(timeLeft / 1000)}s
          </span>
        </div>
      </div>

      <div className="mg-stage cm-sky aspect-square w-full max-w-[320px]" data-whole={whole ? "" : undefined}>
        <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          {/* Faint star-chart rings, as drawn on an old astronomer's scroll */}
          <g fill="none" stroke="#d9b465" strokeOpacity=".12" strokeWidth=".35">
            <circle cx="50" cy="50" r="44" />
            <circle cx="50" cy="50" r="30" strokeDasharray="1 2.2" />
            <path d="M50 4 V96 M4 50 H96" strokeDasharray=".6 3" />
          </g>
          {/* Demo brush trace: a wide faint bleed under a firm stroke, with the brush tip leading */}
          <g opacity={traceOpacity} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <polyline points={tracePts.join(" ")} stroke="#ece6d6" strokeWidth="4.2" opacity="0.12" />
            <polyline points={tracePts.join(" ")} stroke="#ece6d6" strokeWidth="2.2" opacity="0.22" />
            <polyline points={tracePts.join(" ")} stroke="#f6f1e4" strokeWidth="1.05" opacity="0.92" />
            {brush && (
              <g transform={`translate(${brush})`}>
                <circle r="3.2" fill="#ece6d6" opacity=".18" />
                <circle r="1.5" fill="#fbf8ee" />
              </g>
            )}
          </g>
          {/* The player's gold ink lines, each drawn on with a brush sweep */}
          <g fill="none" strokeLinecap="round" className="cm-lines">
            {stars.slice(1, Math.max(1, connected)).map((b, k) => {
              const a = stars[k];
              const len = Math.hypot(b.x - a.x, b.y - a.y);
              const deg = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
              return (
                <g key={k} transform={`translate(${a.x} ${a.y}) rotate(${deg})`}>
                  <g className="cm-draw">
                    <line x1="0" y1="0" x2={len} y2="0" stroke="#e2b85c" strokeWidth="3.4" opacity="0.2" />
                    <line x1="0" y1="0" x2={len} y2="0" stroke="#ecc66e" strokeWidth="1.3" />
                  </g>
                </g>
              );
            })}
          </g>
        </svg>

        {tabOrder.map((i) => {
          const s = stars[i];
          const lit = i < connected || litByTrace(i);
          const state = wrong === i ? "wrong" : lit ? "lit" : undefined;
          return (
            <button
              key={i}
              type="button"
              aria-label={`Star ${tabOrder.indexOf(i) + 1}${i < connected ? ", connected" : ""}`}
              disabled={phase !== "play"}
              onClick={() => tap(i)}
              className="cm-star absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e2b85c]"
              style={{ left: `${s.x}%`, top: `${s.y}%`, touchAction: "manipulation" }}
              data-state={state}
            >
              <span aria-hidden="true" key={wrong === i ? `w${misses}` : "s"} className={`cm-star-body ${wrong === i ? "cv-shake" : ""}`}>
                <svg viewBox="-12 -12 24 24" className="cm-star-svg" style={{ animationDelay: `${-(i * 0.77) % 3}s` }}>
                  <circle className="cm-halo" r="10" />
                  <path className="cm-glint cm-glint-dim" d="M0 -8 Q1 -1 8 0 Q1 1 0 8 Q-1 1 -8 0 Q-1 -1 0 -8 Z" />
                  <path className="cm-glint cm-glint-lit" d="M0 -10 Q1.2 -1.2 10 0 Q1.2 1.2 0 10 Q-1.2 1.2 -10 0 Q-1.2 -1.2 0 -10 Z" />
                  <path className="cm-glint cm-glint-bad" d="M0 -9 Q1.2 -1.2 9 0 Q1.2 1.2 0 9 Q-1.2 1.2 -9 0 Q-1.2 -1.2 0 -9 Z" />
                  <circle className="cm-core" r="1.8" />
                </svg>
              </span>
            </button>
          );
        })}

        {/* Gold ink bloom where the latest star was joined */}
        {phase !== "show" && connected > 0 && (
          <InkBurst key={`c${connected}`} x={`${stars[connected - 1].x}%`} y={`${stars[connected - 1].y}%`} size={58} />
        )}
        {wrong !== null && <InkBurst key={`m${misses}`} x={`${stars[wrong].x}%`} y={`${stars[wrong].y}%`} tone="vermilion" size={46} />}
      </div>

      <p className="mg-caption h-5" aria-live="polite">
        {phase === "show" ? "Remember the path" : phase === "play" ? (wrong !== null ? "Not that star" : "Follow the Dao") : "…"}
      </p>
    </div>
  );
};

const STAR_CSS = `
.cm-sky { background: radial-gradient(120% 100% at 50% 30%, rgba(30,26,40,.18) 0%, rgba(10,10,16,.55) 100%); }
.cm-star { -webkit-tap-highlight-color: transparent; }
.cm-star-body { display: block; width: 26px; height: 26px; }
.cm-star-svg { width: 100%; height: 100%; overflow: visible; transition: transform 320ms cubic-bezier(.16,1,.3,1); animation: cmTwinkle 3s ease-in-out infinite; }
.cm-halo { fill: rgba(243,230,200,.16); transition: opacity 320ms ease; opacity: .7; }
.cm-glint { transition: opacity 260ms ease; }
.cm-glint-dim { fill: #dcd2bb; opacity: .82; }
.cm-glint-lit { fill: #f5d78a; opacity: 0; }
.cm-glint-bad { fill: #d66054; opacity: 0; }
.cm-core { fill: #fffaf0; opacity: .9; }
.cm-star[data-state="lit"] .cm-star-svg { transform: scale(1.22); animation: none; }
.cm-star[data-state="lit"] .cm-halo { fill: rgba(232,185,84,.32); opacity: 1; }
.cm-star[data-state="lit"] .cm-glint-dim { opacity: 0; }
.cm-star[data-state="lit"] .cm-glint-lit { opacity: 1; }
.cm-star[data-state="wrong"] .cm-star-svg { animation: none; }
.cm-star[data-state="wrong"] .cm-halo { fill: rgba(184,69,60,.4); opacity: 1; }
.cm-star[data-state="wrong"] .cm-glint-dim { opacity: 0; }
.cm-star[data-state="wrong"] .cm-glint-bad { opacity: 1; }
@keyframes cmTwinkle { 0%, 100% { transform: scale(1); opacity: 1; } 50% { transform: scale(.86); opacity: .72; } }
.cm-draw { transform-box: fill-box; transform-origin: 0% 50%; animation: cmDraw 420ms cubic-bezier(.16,1,.3,1) both; }
@keyframes cmDraw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.cm-sky[data-whole] .cm-star[data-state="lit"] .cm-star-svg { transform: scale(1.5); }
.mg-hud[data-low] { color: #e8897c; }
@media (prefers-reduced-motion: reduce) {
  .cm-star-svg, .cm-draw { animation: none; }
  .cm-star-svg, .cm-halo, .cm-glint { transition: none; }
}
`;
