import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

/**
 * Breathing Rhythm (live meditation). The breath circle slowly swells (inhale) and
 * sinks (exhale). HOLD while it inhales, RELEASE while it exhales. Each half-breath
 * is scored by how much of it your input matched; the first moments after each turn
 * are forgiven (grace). success = mean alignment >= 0.6, quality = mean alignment.
 * Controls: hold the circle (pointer/touch) or hold Space / Enter.
 */
const LEAD_MS = 1400; // calm before the first inhale
const HALF_BASE_MS = 3000; // half-breath length at difficulty 0
const HALF_DIFF_MS = 700; // removed at difficulty 1 (=> ~2.3s)
const HALF_JITTER_MS = 180; // random +/- per half
const HALF_MIN_MS = 2200;
const GRACE_MS = 280; // forgiven time after each transition
const PASS = 0.6;
const MIN_SCALE = 0.42;

interface Half {
  inhale: boolean;
  start: number; // ms from game start
  dur: number;
}

const makePlan = (breaths: number, difficulty: number): Half[] => {
  const plan: Half[] = [];
  let t = LEAD_MS;
  for (let i = 0; i < breaths * 2; i++) {
    const jitter = (Math.random() * 2 - 1) * HALF_JITTER_MS;
    const dur = Math.max(HALF_MIN_MS, HALF_BASE_MS - difficulty * HALF_DIFF_MS + jitter);
    plan.push({ inhale: i % 2 === 0, start: t, dur });
    t += dur;
  }
  return plan;
};

export const BreathGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.3));
  const breaths = difficulty > 0.5 ? 5 : 4;
  const reduce = useReducedMotion();

  const [plan] = useState(() => makePlan(breaths, difficulty));
  const [elapsed, setElapsed] = useState(0);
  const [holding, setHolding] = useState(false);
  const [scores, setScores] = useState<number[]>([]); // per half-breath alignment

  const holdRef = useRef(false);
  const doneRef = useRef(false);
  const matched = useRef(0);
  const counted = useRef(0);
  const halfIdx = useRef(-1);
  const scoresRef = useRef<number[]>([]);

  const setHold = (v: boolean) => {
    if (doneRef.current || holdRef.current === v) return;
    holdRef.current = v;
    setHolding(v);
  };

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    holdRef.current = false;
    setHolding(false);
    stopVibration();
    const s = scoresRef.current;
    const avg = s.reduce((a, b) => a + b, 0) / Math.max(1, s.length);
    let inRhythm = 0;
    for (let i = 0; i < breaths; i++) if (((s[2 * i] ?? 0) + (s[2 * i + 1] ?? 0)) / 2 >= PASS) inRhythm++;
    const success = avg >= PASS;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality: Math.max(0, Math.min(1, avg)),
      detail:
        success && avg >= 0.85
          ? "Your breath moved with heaven and earth."
          : success
          ? `Breath steady, ${inRhythm} of ${breaths} in rhythm.`
          : `Breath ragged, ${inRhythm} of ${breaths} in rhythm.`,
      stats: { inRhythm, breaths },
    });
  };

  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    const closeHalf = () => {
      const score = counted.current > 0 ? matched.current / counted.current : 0;
      scoresRef.current = [...scoresRef.current, score];
      setScores(scoresRef.current);
      matched.current = 0;
      counted.current = 0;
    };
    const loop = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      const t = now - t0;
      setElapsed(t);
      const idx = plan.findIndex((h) => t >= h.start && t < h.start + h.dur);
      if (idx !== halfIdx.current) {
        if (halfIdx.current >= 0) closeHalf();
        halfIdx.current = idx;
        if (idx >= 0) haptic.tap();
      }
      if (idx >= 0) {
        const h = plan[idx];
        if (t - h.start > GRACE_MS) {
          counted.current += dt;
          if (holdRef.current === h.inhale) matched.current += dt;
        }
      } else if (t >= plan[plan.length - 1].start + plan[plan.length - 1].dur) {
        finish();
        return;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const key = (e: KeyboardEvent, v: boolean) => {
      if (e.key !== " " && e.key !== "Enter") return;
      e.preventDefault();
      if (!e.repeat) setHold(v);
    };
    const kd = (e: KeyboardEvent) => key(e, true);
    const ku = (e: KeyboardEvent) => key(e, false);
    const blur = () => setHold(false);
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    window.addEventListener("blur", blur);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      window.removeEventListener("blur", blur);
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Current phase + progress for the visuals.
  const cur = plan.find((h) => elapsed >= h.start && elapsed < h.start + h.dur);
  const p = cur ? (elapsed - cur.start) / cur.dur : 0;
  const ease = (1 - Math.cos(Math.PI * p)) / 2;
  const size = cur ? (cur.inhale ? ease : 1 - ease) : 0; // 0 = empty lungs, 1 = full
  const scale = MIN_SCALE + (1 - MIN_SCALE) * size;
  const want = cur?.inhale ?? false;
  const inSync = !!cur && holding === want;
  const breathNo = cur ? Math.floor(plan.indexOf(cur) / 2) + 1 : elapsed < LEAD_MS ? 1 : breaths;
  const R = 46;
  const C = 2 * Math.PI * R;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <p className="text-center text-sm text-[#e8d5b0]">
        <span className="font-semibold text-[#8fd6b4]">Hold</span> as the circle swells,{" "}
        <span className="font-semibold text-[#e8b954]">release</span> as it sinks.
      </p>

      <div className="flex w-full max-w-xs items-center justify-between text-xs text-[#cbbda2]">
        <span>
          Breath {breathNo} / {breaths}
        </span>
        <span className="flex gap-1" aria-hidden="true">
          {Array.from({ length: breaths * 2 }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 ${i % 2 ? "rounded-sm" : "rounded-full"} ${
                scores[i] === undefined ? "bg-[#5c4b35]" : scores[i] >= PASS ? "bg-[#7ee3bc]" : "bg-[#c2414f]"
              }`}
            />
          ))}
        </span>
      </div>

      <button
        type="button"
        aria-label="Breathe: hold while inhaling, release while exhaling"
        aria-pressed={holding}
        onPointerDown={(e) => {
          e.preventDefault();
          capturePointer(e);
          setHold(true);
        }}
        onPointerUp={() => setHold(false)}
        onPointerCancel={() => setHold(false)}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && e.preventDefault()}
        style={{ touchAction: "none" }}
        className="relative grid aspect-square w-full max-w-[240px] place-items-center rounded-full"
      >
        <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
          {/* Ink wash backdrop and phase-progress arc (the arc carries the rhythm under reduced motion) */}
          <circle cx="50" cy="50" r="48" fill="#14110d" stroke="#5c4b35" strokeWidth="1.2" />
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke={want ? "#4fa584" : "#d9b465"}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - (cur ? p : 0))}
            transform="rotate(-90 50 50)"
            opacity={cur ? 0.85 : 0}
          />
          <g transform={`translate(50 50) scale(${reduce ? 0.72 + size * 0.06 : scale})`}>
            <circle
              r="38"
              fill={want ? "rgba(47,125,98,0.35)" : "rgba(176,131,43,0.22)"}
              stroke={inSync ? "#e8b954" : holding ? "#c4473c" : "#8a7656"}
              strokeWidth={inSync ? 2.6 : 1.6}
              style={{ transition: "stroke 120ms, fill 300ms" }}
            />
            <path
              d="M-24 6 C -12 -10, 10 14, 24 -4"
              fill="none"
              stroke="#e8d5b0"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity={0.25 + size * 0.4}
            />
          </g>
        </svg>
        <span className="relative font-heading text-[19px] font-bold text-[#faf5ea]" aria-live="polite">
          {!cur ? (elapsed < LEAD_MS ? "Settle…" : "…") : want ? "Inhale" : "Exhale"}
        </span>
      </button>

      <p className="h-5 text-center text-[13px] text-[#cbbda2]">
        {!cur ? "Hold the circle or Space / Enter" : inSync ? "In rhythm" : want ? "Hold now" : "Let go"}
      </p>
    </div>
  );
};
