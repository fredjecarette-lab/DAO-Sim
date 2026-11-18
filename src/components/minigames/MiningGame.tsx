import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motion } from "../ui";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

const ROUNDS = 7;
const LEAD_MS = 400;
const GAP_MS = 220;

/** Vein spots on the rock face, in % of the face (centre points). */
const SPOTS: { x: number; y: number }[] = [
  { x: 18, y: 28 },
  { x: 50, y: 20 },
  { x: 82, y: 30 },
  { x: 20, y: 72 },
  { x: 52, y: 68 },
  { x: 81, y: 74 },
];

/**
 * Mining: one ore vein glows at a time for a short window. Tap the glowing vein
 * before it fades. Tapping the wrong vein shatters that strike (counts as a miss).
 */
export const MiningGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.2));
  // ~800ms at 0.2, 500ms at 1. Worst case total: 400 + 7 * (880 + 220) ≈ 8.1s.
  const windowMs = Math.round(880 - difficulty * 380);
  const reduce = useReducedMotion();

  const [active, setActive] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [flash, setFlash] = useState<{ spot: number; hit: boolean } | null>(null);

  const activeRef = useRef<number | null>(null);
  const lastSpotRef = useRef<number | null>(null);
  const resultsRef = useRef<boolean[]>([]);
  const wrongRef = useRef(0);
  const doneRef = useRef(false);
  const timers = useRef(new Set<number>());
  const windowTimer = useRef<number | null>(null);

  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(() => {
      timers.current.delete(id);
      fn();
    }, ms);
    timers.current.add(id);
    return id;
  };

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    const hits = resultsRef.current.filter(Boolean).length;
    const quality = hits / ROUNDS;
    const success = quality >= 0.5;
    if (success) haptic.success();
    else haptic.fail();
    const wrong = wrongRef.current;
    onComplete({
      success,
      quality,
      detail:
        hits === ROUNDS
          ? `Struck all ${ROUNDS} veins cleanly.`
          : `Struck ${hits} of ${ROUNDS} veins${wrong > 0 ? ` (${wrong} wrong strike${wrong > 1 ? "s" : ""})` : ""}.`,
      stats: { hits, rounds: ROUNDS, wrong },
    });
  };

  const startRound = (i: number) => {
    if (doneRef.current) return;
    if (i >= ROUNDS) {
      finish();
      return;
    }
    const prev = lastSpotRef.current;
    let spot = Math.floor(Math.random() * SPOTS.length);
    if (spot === prev) spot = (spot + 1 + Math.floor(Math.random() * (SPOTS.length - 1))) % SPOTS.length;
    activeRef.current = spot;
    lastSpotRef.current = spot;
    setActive(spot);
    setRound(i);
    windowTimer.current = later(() => resolve(false, null), windowMs);
  };

  /** End the current round. `wrongSpot` is set when a wrong vein was tapped. */
  const resolve = (hit: boolean, wrongSpot: number | null) => {
    const spot = activeRef.current;
    if (spot == null || doneRef.current) return;
    if (windowTimer.current != null) {
      window.clearTimeout(windowTimer.current);
      timers.current.delete(windowTimer.current);
      windowTimer.current = null;
    }
    activeRef.current = null;
    setActive(null);
    resultsRef.current = [...resultsRef.current, hit];
    setResults(resultsRef.current);
    setFlash({ spot: wrongSpot ?? spot, hit });
    later(() => setFlash(null), GAP_MS);
    const next = resultsRef.current.length;
    later(() => startRound(next), GAP_MS);
  };

  useEffect(() => {
    later(() => startRound(0), LEAD_MS);
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
      pending.clear();
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tap = (i: number) => {
    if (doneRef.current || activeRef.current == null) return;
    if (i === activeRef.current) {
      haptic.tap();
      resolve(true, null);
    } else {
      haptic.fail();
      wrongRef.current += 1;
      resolve(false, i);
    }
  };

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <p className="text-center text-sm text-[#e3dfd4]">
        Tap the <span className="font-semibold text-[#e8b954]">glowing vein</span> before it fades.
      </p>

      <div className="flex w-full items-center justify-between text-xs text-[#cbc7be]">
        <span className="tabular-nums">
          Vein {Math.min(round + 1, ROUNDS)} / {ROUNDS}
        </span>
        <span className="flex gap-1">
          {Array.from({ length: ROUNDS }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${
                results[i] === undefined ? "bg-[#4a4a52]" : results[i] ? "bg-[#e8b954]" : "bg-[#c2414f]"
              }`}
            />
          ))}
        </span>
      </div>

      <div
        className="relative h-52 w-full overflow-hidden rounded-xl border-2 border-[#4a4a52]"
        style={{
          background: "radial-gradient(circle at 30% 20%, #3a3029 0%, #241d18 55%, #17120e 100%)",
          touchAction: "manipulation",
        }}
      >
        {/* Ink cracks in the rock */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <g fill="none" stroke="#0b0b0e" strokeWidth="1.4" opacity="0.7" vectorEffect="non-scaling-stroke">
            <polyline points="0,48 14,44 30,52 46,46 60,50 74,44 100,52" vectorEffect="non-scaling-stroke" />
            <polyline points="34,0 36,14 32,30 38,46" vectorEffect="non-scaling-stroke" />
            <polyline points="66,100 64,84 70,66 66,50" vectorEffect="non-scaling-stroke" />
            <polyline points="88,0 84,12 90,22" vectorEffect="non-scaling-stroke" />
          </g>
        </svg>

        {SPOTS.map((s, i) => {
          const isActive = active === i;
          const f = flash?.spot === i ? flash : null;
          return (
            <button
              key={i}
              type="button"
              aria-label={isActive ? "Glowing vein, strike now" : "Ore vein"}
              onPointerDown={(e) => {
                e.preventDefault();
                tap(i);
              }}
              onContextMenu={(e) => e.preventDefault()}
              className="absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              {isActive && (
                <span aria-hidden="true" className="absolute inset-0 rounded-full bg-[#e8b954]/20" />
              )}
              {isActive &&
                (reduce ? (
                  <span aria-hidden="true" className="absolute inset-1 rounded-full border-2 border-[#e8b954]" />
                ) : (
                  <motion.span
                    key={`ring-${round}`}
                    aria-hidden="true"
                    className="absolute inset-1 rounded-full border-2 border-[#e8b954]"
                    initial={{ scale: 1.3, opacity: 1 }}
                    animate={{ scale: 0.55, opacity: 0.25 }}
                    transition={{ duration: windowMs / 1000, ease: "linear" }}
                  />
                ))}
              <span
                aria-hidden="true"
                className={`relative block h-6 w-6 rotate-45 rounded-[3px] border-2 transition-colors duration-100 ${
                  f
                    ? f.hit
                      ? "border-[#7ee3bc] bg-[#36a67d]"
                      : "border-[#f0a3a0] bg-[#c2414f]"
                    : isActive
                    ? "border-[#f5d78a] bg-[#e8b954] shadow-[0_0_22px_rgba(232,185,84,0.85)]"
                    : "border-[#4a4a52] bg-[#2f2822]"
                }`}
              />
            </button>
          );
        })}
      </div>

      <p className="text-xs tabular-nums text-[#cbc7be]">
        Struck: {results.filter(Boolean).length}
      </p>
    </div>
  );
};
