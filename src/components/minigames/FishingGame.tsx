import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motion } from "../ui";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

const CASTS = 3;
const PAUSE_MS = 450;

type Phase = "waiting" | "bite" | "hooked" | "spooked" | "missed";

interface Cast {
  outcome: "hooked" | "spooked" | "missed";
  /** 0..1, 1 = instant reaction (hooked casts only). */
  speed: number;
}

/**
 * Fishing: the float bobs on the water. After a random wait it dips with a splash
 * (and a haptic pulse). Tap within the hook window to hook the fish. Tapping before
 * the dip spooks the fish and loses that cast.
 */
export const FishingGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.2));
  // 550ms at 0.2, 350ms at 1. Worst case total: 3 * (2000 + 600 + 450) ≈ 9.2s.
  const windowMs = Math.round(600 - difficulty * 250);
  const reduce = useReducedMotion();

  const [phase, setPhase] = useState<Phase>("waiting");
  const [castIdx, setCastIdx] = useState(0);
  const [casts, setCasts] = useState<Cast[]>([]);

  const phaseRef = useRef<Phase>("waiting");
  const biteAt = useRef(0);
  const castsRef = useRef<Cast[]>([]);
  const doneRef = useRef(false);
  const timers = useRef(new Set<number>());
  const stepTimer = useRef<number | null>(null);

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
    return id;
  };
  const clearStep = () => {
    if (stepTimer.current != null) {
      window.clearTimeout(stepTimer.current);
      timers.current.delete(stepTimer.current);
      stepTimer.current = null;
    }
  };
  const go = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    const res = castsRef.current;
    const hooked = res.filter((c) => c.outcome === "hooked").length;
    const spooked = res.filter((c) => c.outcome === "spooked").length;
    const missed = res.filter((c) => c.outcome === "missed").length;
    // A hook is worth 0.75 plus up to 0.25 for a quick reaction.
    const quality = res.reduce((s, c) => s + (c.outcome === "hooked" ? 0.75 + 0.25 * c.speed : 0), 0) / CASTS;
    const success = quality >= 0.5;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality,
      detail:
        hooked === CASTS
          ? quality >= 0.9
            ? "Hooked every fish the instant it bit."
            : `Hooked all ${CASTS} fish.`
          : hooked === 0
          ? spooked >= missed
            ? "Struck too early and spooked the fish."
            : "Too slow: the fish stole the bait."
          : `Hooked ${hooked} of ${CASTS} fish.`,
      stats: { hooked, spooked, missed },
    });
  };

  const startCast = (i: number) => {
    if (doneRef.current) return;
    if (i >= CASTS) {
      finish();
      return;
    }
    setCastIdx(i);
    go("waiting");
    const wait = 1000 + Math.random() * 1000;
    stepTimer.current = later(() => {
      if (phaseRef.current !== "waiting") return;
      biteAt.current = performance.now();
      go("bite");
      haptic.pulse(1);
      stepTimer.current = later(() => endCast("missed", 0), windowMs);
    }, wait);
  };

  const endCast = (outcome: Cast["outcome"], speed: number) => {
    if (doneRef.current) return;
    clearStep();
    castsRef.current = [...castsRef.current, { outcome, speed }];
    setCasts(castsRef.current);
    go(outcome);
    const next = castsRef.current.length;
    later(() => startCast(next), PAUSE_MS);
  };

  useEffect(() => {
    startCast(0);
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
      pending.clear();
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tap = (e: React.PointerEvent) => {
    e.preventDefault();
    if (doneRef.current) return;
    if (phaseRef.current === "waiting") {
      haptic.fail();
      endCast("spooked", 0);
    } else if (phaseRef.current === "bite") {
      const rt = performance.now() - biteAt.current;
      haptic.tap();
      endCast("hooked", Math.max(0, 1 - rt / windowMs));
    }
  };

  const floatY = phase === "bite" ? 14 : phase === "hooked" ? -10 : 0;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <p className="text-center text-sm text-[#e3dfd4]">
        Wait for the float to <span className="font-semibold text-[#e8b954]">dip</span>, then tap at once.
      </p>

      <div className="flex w-full items-center justify-between text-xs text-[#cbc7be]">
        <span className="tabular-nums">
          Cast {Math.min(castIdx + 1, CASTS)} / {CASTS}
        </span>
        <span className="flex gap-1">
          {Array.from({ length: CASTS }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${
                casts[i] === undefined
                  ? "bg-[#4a4a52]"
                  : casts[i].outcome === "hooked"
                  ? "bg-[#e8b954]"
                  : "bg-[#c2414f]"
              }`}
            />
          ))}
        </span>
      </div>

      <button
        type="button"
        aria-label={phase === "bite" ? "The float dipped, hook now" : "Water, tap when the float dips"}
        onPointerDown={tap}
        onContextMenu={(e) => e.preventDefault()}
        className="relative h-56 w-full overflow-hidden rounded-xl border-2 border-[#4a4a52]"
        style={{ background: "linear-gradient(#1d2c2f 0%, #132022 55%, #0d1719 100%)", touchAction: "manipulation" }}
      >
        {/* Ink wave strokes + fishing line */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <g fill="none" stroke="#3e5a5c" strokeWidth="1" opacity="0.6">
            <path d="M6 30 q6 -3 12 0 t12 0" vectorEffect="non-scaling-stroke" />
            <path d="M62 22 q6 -3 12 0 t12 0" vectorEffect="non-scaling-stroke" />
            <path d="M10 82 q6 -3 12 0 t12 0" vectorEffect="non-scaling-stroke" />
            <path d="M66 86 q6 -3 12 0 t12 0" vectorEffect="non-scaling-stroke" />
          </g>
          <line
            x1="100"
            y1="0"
            x2="50"
            y2={phase === "bite" ? 60 : 52}
            stroke="#cbc7be"
            strokeWidth="1"
            opacity="0.55"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Ripple under the float */}
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[62%] h-3 w-16 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border border-[#5f8486]/60"
        />

        {/* Splash rings on the dip */}
        {phase === "bite" &&
          (reduce ? (
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-[62%] h-8 w-28 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-2 border-[#e8b954]"
            />
          ) : (
            [0, 0.12].map((delay) => (
              <motion.span
                key={`${castIdx}-${delay}`}
                aria-hidden="true"
                className="absolute left-1/2 top-[62%] -ml-10 -mt-3 h-6 w-20 rounded-[50%] border-2 border-[#e8b954]"
                initial={{ scale: 0.4, opacity: 1 }}
                animate={{ scale: 1.9, opacity: 0 }}
                transition={{ duration: 0.5, delay, ease: "easeOut" }}
              />
            ))
          ))}

        {/* Float */}
        <motion.span
          aria-hidden="true"
          className="absolute left-1/2 top-[52%] -ml-[7px] block"
          animate={
            reduce
              ? { y: floatY }
              : phase === "waiting"
              ? { y: [0, -3, 0] }
              : { y: floatY }
          }
          transition={
            !reduce && phase === "waiting"
              ? { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
              : { duration: reduce ? 0 : 0.12 }
          }
        >
          <span className="mx-auto block h-2.5 w-0.5 bg-[#cbc7be]" />
          <span className="block h-3 w-3.5 rounded-t-full bg-[#c2414f]" />
          <span className="block h-3 w-3.5 rounded-b-full bg-[#f1eee6]" />
        </motion.span>

        {phase === "bite" && (
          <span className="absolute left-1/2 top-[22%] -translate-x-1/2 font-heading text-[28px] font-bold text-[#e8b954]">
            !
          </span>
        )}
      </button>

      <p
        className={`h-5 text-center font-heading text-[15px] font-bold ${
          phase === "bite" || phase === "hooked"
            ? "text-[#e8b954]"
            : phase === "waiting"
            ? "text-[#fbfaf6]"
            : "text-[#f0a3a0]"
        }`}
      >
        {phase === "waiting"
          ? "Steady… wait for it"
          : phase === "bite"
          ? "Now!"
          : phase === "hooked"
          ? "Hooked!"
          : phase === "spooked"
          ? "Too early, the fish fled"
          : "It stole the bait"}
      </p>
    </div>
  );
};
