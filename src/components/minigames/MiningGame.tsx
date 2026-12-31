import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { GOLD_HI, GatherHud, GatherStyle, InkBurst, OreVein } from "./gatherPieces";
import { Ground, paintedProps, shuffled } from "./playArt";

const ROUNDS = 7;
const LEAD_MS = 400;
const GAP_MS = 220;

/** The ores in the wall, six at random each time. */
const ORES = ["copper_ore", "cinnabar_ore", "spirit_crystal", "cold_iron", "starsteel", "galena", "heaven_jade", "fire_agate", "origin_stone"];

const CHIPS = [
  [-46, 18, 200, 9],
  [-30, 44, -160, 7],
  [12, 50, 240, 8],
  [40, 30, -220, 10],
  [50, -6, 180, 6],
  [-52, -12, -140, 6],
];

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
  const [ores] = useState(() => shuffled(paintedProps(ORES)));

  const [active, setActive] = useState<number | null>(null);
  const [round, setRound] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [flash, setFlash] = useState<{ spot: number; hit: boolean } | null>(null);
  // Visual only: the last strike's burst (kept until the next one so its animation can finish).
  const [fx, setFx] = useState<{ spot: number; hit: boolean; n: number } | null>(null);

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
    setFx({ spot: wrongSpot ?? spot, hit, n: resultsRef.current.length });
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

  const struck = results.filter(Boolean).length;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <GatherStyle />
      <p className="mg-prompt">
        Tap the <span className="mg-em">glowing vein</span> before it fades.
      </p>

      <GatherHud
        label={`Vein ${Math.min(round + 1, ROUNDS)} / ${ROUNDS}`}
        pips={Array.from({ length: ROUNDS }, (_, i) =>
          results[i] === undefined ? (i === results.length ? "now" : undefined) : results[i] ? "done" : "miss"
        )}
      />

      <div className="mg-stage h-[17rem] w-full" style={{ touchAction: "manipulation" }}>
        <Ground id="mine" at="50% 70%" light={1.7} />
        {/* Stone chips fall where a vein was struck */}
        {fx?.hit && !reduce && (
          <span key={`c-${fx.n}`} aria-hidden="true" className="pointer-events-none absolute z-[2]" style={{ left: `${SPOTS[fx.spot].x}%`, top: `${SPOTS[fx.spot].y}%` }}>
            {CHIPS.map(([dx, dy, rot, s], k) => (
              <span
                key={k}
                className="gp-chip absolute block rounded-[2px]"
                style={{ width: s, height: s * 0.7, background: "linear-gradient(140deg,#b9ab95,#4d443a)", "--dx": `${dx}px`, "--dy": `${dy}px`, "--rot": `${rot}deg` } as React.CSSProperties}
              />
            ))}
          </span>
        )}

        {SPOTS.map((s, i) => {
          const isActive = active === i;
          const f = flash?.spot === i ? flash : null;
          const mine = fx?.spot === i ? fx : null;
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
              className="absolute grid h-[86px] w-[86px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
              style={{ left: `${s.x}%`, top: `${s.y}%`, WebkitTapHighlightColor: "transparent" }}
            >
              {isActive && (
                <span
                  key={`ring-${round}`}
                  aria-hidden="true"
                  className="gp-countdown pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    boxShadow: `inset 0 0 0 1.5px ${GOLD_HI}, 0 0 10px rgba(232,185,84,.35)`,
                    ["--dur" as string]: `${windowMs}ms`,
                  }}
                />
              )}
              <span
                key={mine && !mine.hit ? `v-${mine.n}` : "v"}
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-[15px] block ${mine && !mine.hit ? "gp-shake" : ""}`}
              >
                <OreVein lit={isActive || !!f?.hit} ore={ores[i % ores.length]} />
              </span>
              {mine && !reduce && (
                <InkBurst key={`fx-${mine.n}`} x={50} y={50} tone={mine.hit ? "gold" : "miss"} size={mine.hit ? 130 : 90} />
              )}
            </button>
          );
        })}
      </div>

      <p className="mg-caption tabular-nums">Veins struck: {struck}</p>
    </div>
  );
};
