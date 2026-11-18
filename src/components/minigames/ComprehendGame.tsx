import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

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

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <p className="text-center text-sm text-[#e3dfd4]">
        {phase === "show" ? (
          <>Watch the brush trace the constellation…</>
        ) : (
          <>
            Tap the stars <span className="font-semibold text-[#e8b954]">in the same order</span>.
          </>
        )}
      </p>

      <div className="flex w-full max-w-xs items-center justify-between text-xs text-[#cbc7be]">
        <span>
          {connected} / {total} stars · misses {misses}/{MAX_MISSES}
        </span>
        <span className="tabular-nums" aria-label={`${Math.ceil(timeLeft / 1000)} seconds left`}>
          {Math.ceil(timeLeft / 1000)}s
        </span>
      </div>
      <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#0f1014]" aria-hidden="true">
        <div
          className={`h-full ${timeLeft < 4000 ? "bg-[#c4473c]" : "bg-[#d9b465]/70"}`}
          style={{ width: `${(timeLeft / timeMs) * 100}%` }}
        />
      </div>

      <div
        className="relative aspect-square w-full max-w-[300px] rounded-xl border-2 border-[#4a4a52]"
        style={{ background: "radial-gradient(circle at 50% 40%, #241c2c 0%, #16121a 70%, #100d0c 100%)" }}
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
          {/* Demo brush trace: a wide faint bleed under a firm stroke */}
          <g opacity={traceOpacity} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <polyline points={tracePts.join(" ")} stroke="#e3dfd4" strokeWidth="3.4" opacity="0.18" />
            <polyline points={tracePts.join(" ")} stroke="#f1eee6" strokeWidth="1.3" opacity="0.85" />
          </g>
          {/* Player's gold ink lines */}
          <g fill="none" strokeLinecap="round">
            {stars.slice(1, Math.max(1, connected)).map((b, k) => {
              const a = stars[k];
              return (
                <g key={k}>
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#e8b954" strokeWidth="3" opacity="0.25" />
                  <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#e8b954" strokeWidth="1.4" />
                </g>
              );
            })}
          </g>
        </svg>

        {tabOrder.map((i) => {
          const s = stars[i];
          const lit = i < connected || litByTrace(i);
          return (
            <button
              key={i}
              type="button"
              aria-label={`Star ${tabOrder.indexOf(i) + 1}${i < connected ? ", connected" : ""}`}
              disabled={phase !== "play"}
              onClick={() => tap(i)}
              className="absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e8b954]"
              style={{ left: `${s.x}%`, top: `${s.y}%`, touchAction: "manipulation" }}
            >
              <span
                aria-hidden="true"
                className={`block rounded-full transition-all duration-150 ${
                  wrong === i
                    ? "h-4 w-4 bg-[#c4473c] shadow-[0_0_14px_rgba(196,71,60,0.9)]"
                    : lit
                    ? "h-4 w-4 bg-[#f5d78a] shadow-[0_0_14px_rgba(232,185,84,0.9)]"
                    : "h-3 w-3 bg-[#cfc2a6] shadow-[0_0_6px_rgba(243,230,200,0.5)]"
                }`}
              />
            </button>
          );
        })}
      </div>

      <p className="h-5 text-center text-[13px] text-[#cbc7be]" aria-live="polite">
        {phase === "show" ? "Remember the path" : phase === "play" ? (wrong !== null ? "Not that star" : "Follow the Dao") : "…"}
      </p>
    </div>
  );
};
