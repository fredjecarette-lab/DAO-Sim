import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { CultivationStyles } from "./cultivationPieces";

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
  const halfNow = cur ? plan.indexOf(cur) : -1;
  const lastScore = scores.length ? scores[scores.length - 1] : null;
  const R = 46;
  const C = 2 * Math.PI * R;
  const orbScale = reduce ? 0.72 + size * 0.06 : scale;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <CultivationStyles />
      <style>{BREATH_CSS}</style>
      <p className="mg-prompt">
        <span className="mg-em">Hold</span> as the circle swells, <span className="mg-em">release</span> as it sinks.
      </p>

      <div className="mg-hud w-full max-w-[300px]">
        <span>
          Breath {breathNo} / {breaths}
        </span>
        <span className="mg-pips" aria-hidden="true">
          {Array.from({ length: breaths * 2 }, (_, i) => (
            <span
              key={i}
              className="mg-pip"
              style={i % 2 ? { borderRadius: 2, transform: i === halfNow ? "scale(1.25) rotate(45deg)" : "rotate(45deg) scale(.85)" } : undefined}
              data-state={scores[i] !== undefined ? (scores[i] >= PASS ? "done" : "miss") : i === halfNow ? "now" : undefined}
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
        className="br-wheel relative grid aspect-square w-full max-w-[260px] place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2b85c]"
        data-want={cur ? (want ? "in" : "out") : undefined}
        data-sync={cur ? (inSync ? "yes" : "no") : undefined}
      >
        {/* The frame: a translucent disc ringed in gold, so the misty dawn shows through */}
        <span aria-hidden="true" className="br-disc" />
        <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
          {/* Twelve faint marks, like a water clock face */}
          {Array.from({ length: 12 }, (_, k) => (
            <line key={k} x1="50" y1="1.8" x2="50" y2={k % 3 ? 3.4 : 4.6} stroke="#d9b465" strokeOpacity=".5" strokeWidth=".6" transform={`rotate(${k * 30} 50 50)`} />
          ))}
          {/* Brush-stroke arc: the rhythm of this half-breath (it also carries the rhythm under reduced motion) */}
          <g transform="rotate(-90 50 50)" opacity={cur ? 1 : 0} style={{ transition: "opacity 300ms ease" }}>
            <circle cx="50" cy="50" r={R} fill="none" stroke={want ? "#4fa584" : "#e2b85c"} strokeOpacity=".22" strokeWidth="5" strokeDasharray={C} strokeDashoffset={C * (1 - (cur ? p : 0))} strokeLinecap="round" />
            <circle cx="50" cy="50" r={R} fill="none" stroke={want ? "#6fc4a0" : "#ecc66e"} strokeWidth="1.8" strokeDasharray={C} strokeDashoffset={C * (1 - (cur ? p : 0))} strokeLinecap="round" />
          </g>
        </svg>
        {/* The bead at the head of the arc (rotates: transform only) */}
        <span aria-hidden="true" className="br-bead-track" style={{ transform: `rotate(${(cur ? p : 0) * 360}deg)`, opacity: cur ? 1 : 0 }}>
          <i className="br-bead" />
        </span>

        {/* The breath itself: a mist orb that swells and sinks */}
        <span aria-hidden="true" className="br-orb" style={{ transform: `scale(${orbScale})` }}>
          <i className="br-orb-layer br-orb-in" style={{ opacity: want ? 1 : 0 }} />
          <i className="br-orb-layer br-orb-out" style={{ opacity: want ? 0 : 1 }} />
          <svg viewBox="-50 -50 100 100" className="br-swirl" style={{ opacity: 0.25 + size * 0.5 }}>
            <path d="M-26 26 C -14 16, 6 34, 24 22" />
            <path d="M-14 36 C -4 30, 8 40, 16 34" strokeOpacity=".55" />
            <path d="M-22 -26 C -10 -36, 8 -18, 22 -30" strokeOpacity=".45" />
          </svg>
          <i className="br-orb-ring" />
          <i className="br-orb-ring br-ring-sync" style={{ opacity: inSync ? 1 : 0 }} />
          <i className="br-orb-ring br-ring-off" style={{ opacity: cur && holding && !inSync ? 1 : 0 }} />
        </span>

        {/* A ripple at each turn of the breath: gold if that half was in rhythm, vermilion if not */}
        {lastScore !== null && (
          <span key={scores.length} aria-hidden="true" className="br-ripple" data-tone={lastScore >= PASS ? "gold" : "vermilion"} />
        )}

        <span className="relative font-heading text-[20px] tracking-[.06em] text-[#fbf6e8] [text-shadow:0_1px_4px_rgba(0,0,0,.85)]" aria-live="polite">
          {!cur ? (elapsed < LEAD_MS ? "Settle…" : "…") : want ? "Inhale" : "Exhale"}
        </span>
      </button>

      <p className="mg-caption h-5" data-tone={inSync ? "sync" : undefined}>
        {!cur ? (window.matchMedia?.("(pointer: coarse)").matches ? "Hold the circle" : "Hold the circle or Space / Enter") : inSync ? "In rhythm" : want ? "Hold now" : "Let go"}
      </p>
    </div>
  );
};

const BREATH_CSS = `
.br-wheel { -webkit-tap-highlight-color: transparent; }
.br-disc {
  position: absolute; inset: 0; border-radius: 9999px; pointer-events: none;
  background: radial-gradient(circle at 50% 45%, rgba(236,230,214,.06) 0%, rgba(12,13,17,.22) 55%, rgba(8,9,12,.5) 100%);
  box-shadow: inset 0 0 0 1px rgba(217,180,101,.42), inset 0 0 0 5px rgba(8,8,11,.25), inset 0 0 0 6px rgba(217,180,101,.14), inset 0 0 40px rgba(0,0,0,.4), 0 8px 28px rgba(0,0,0,.35);
}
.br-bead-track { position: absolute; inset: 0; pointer-events: none; transition: opacity 300ms ease; }
.br-bead {
  position: absolute; left: 50%; top: 4%; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 9999px;
  background: radial-gradient(circle at 40% 35%, #fff6da, #ecc66e 55%, #a8792c);
  box-shadow: 0 0 10px rgba(236,198,110,.8);
}
.br-wheel[data-want="in"] .br-bead { background: radial-gradient(circle at 40% 35%, #effaf3, #6fc4a0 55%, #2f7d61); box-shadow: 0 0 10px rgba(111,196,160,.75); }
.br-orb { position: absolute; inset: 14%; border-radius: 9999px; pointer-events: none; will-change: transform; }
.br-orb-layer, .br-orb-ring { position: absolute; inset: 0; border-radius: inherit; transition: opacity 320ms ease; }
.br-orb-in { background: radial-gradient(circle at 50% 40%, rgba(220,240,228,.34) 0%, rgba(111,196,160,.24) 40%, rgba(47,125,97,.16) 70%, rgba(47,125,97,0) 100%); }
.br-orb-out { background: radial-gradient(circle at 50% 40%, rgba(250,236,200,.3) 0%, rgba(226,184,92,.2) 40%, rgba(168,122,44,.12) 70%, rgba(168,122,44,0) 100%); }
.br-orb-ring { box-shadow: inset 0 0 0 1.2px rgba(236,230,214,.35); }
.br-ring-sync { box-shadow: inset 0 0 0 2px rgba(236,198,110,.95), 0 0 22px rgba(232,185,84,.4), inset 0 0 18px rgba(232,185,84,.25); }
.br-ring-off { box-shadow: inset 0 0 0 2px rgba(214,96,84,.9), 0 0 18px rgba(184,69,60,.35); }
.br-swirl { position: absolute; inset: 18%; width: 64%; height: 64%; fill: none; stroke: #f1eee6; stroke-width: 2.2; stroke-linecap: round; transition: opacity 200ms linear; }
.br-ripple {
  position: absolute; inset: 14%; border-radius: 9999px; pointer-events: none;
  border: 2px solid #ecc66e; box-shadow: 0 0 16px rgba(232,185,84,.45);
  animation: brRipple 900ms cubic-bezier(.16,1,.3,1) both;
}
.br-ripple[data-tone="vermilion"] { border-color: #d66054; box-shadow: 0 0 16px rgba(184,69,60,.5); animation-duration: 620ms; }
@keyframes brRipple { 0% { opacity: .95; transform: scale(.7); } 100% { opacity: 0; transform: scale(1.22); } }
.mg-caption[data-tone="sync"] { color: #f3dc9c; }
@media (prefers-reduced-motion: reduce) {
  .br-ripple { display: none; }
  .br-orb-layer, .br-orb-ring, .br-bead-track { transition: none; }
}
`;
