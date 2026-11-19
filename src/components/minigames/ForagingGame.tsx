import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motion } from "../ui";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

const ROUNDS = 3;
const COLS = 4;
const TILES = 12;
const LEAD_MS = 300;
const HINT_DELAY_MS = 250;
const GAP_MS = 450;

type Outcome = { found: boolean; speed: number };
type Mark = { tile: number; kind: "found" | "wrong" | "reveal" };

/** Leaf tint per tile so the thicket does not look tiled. */
const LEAF_TINTS = ["#2f4a26", "#365429", "#2b4423", "#3c5e30"];

/**
 * Foraging: a spirit herb hides under one foliage tile. A faint shimmer flickers over it
 * for a moment; tap that tile before the round timer runs out. Three rounds.
 */
export const ForagingGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.2));
  // ~2.26s per round and a ~680ms hint at 0.2. Worst case total ≈ 0.3 + 3 * (2.4 + 0.45) ≈ 8.9s.
  const roundMs = Math.round(2400 - difficulty * 700);
  const hintMs = Math.round(750 - difficulty * 350);
  const reduce = useReducedMotion();

  const [round, setRound] = useState(-1);
  const [target, setTarget] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [mark, setMark] = useState<Mark[]>([]);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);

  const targetRef = useRef<number | null>(null);
  const lastTargetRef = useRef<number | null>(null);
  const roundStartRef = useRef(0);
  const outcomesRef = useRef<Outcome[]>([]);
  const doneRef = useRef(false);
  const timers = useRef(new Set<number>());
  const roundTimer = useRef<number | null>(null);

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
    const res = outcomesRef.current;
    const found = res.filter((r) => r.found).length;
    // A find is worth 0.75 plus up to 0.25 for speed.
    const quality = res.reduce((s, r) => s + (r.found ? 0.75 + 0.25 * r.speed : 0), 0) / ROUNDS;
    const success = quality >= 0.5;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality,
      detail:
        found === ROUNDS
          ? quality >= 0.9
            ? "Spotted every spirit herb in a heartbeat."
            : `Found all ${ROUNDS} spirit herbs.`
          : found === 0
          ? "The herbs stayed hidden in the thicket."
          : `Found ${found} of ${ROUNDS} spirit herbs.`,
      stats: { found, rounds: ROUNDS },
    });
  };

  const startRound = (i: number) => {
    if (doneRef.current) return;
    if (i >= ROUNDS) {
      finish();
      return;
    }
    let t = Math.floor(Math.random() * TILES);
    if (t === lastTargetRef.current) t = (t + 1 + Math.floor(Math.random() * (TILES - 1))) % TILES;
    targetRef.current = t;
    lastTargetRef.current = t;
    roundStartRef.current = performance.now();
    setTarget(t);
    setRound(i);
    setMark([]);
    // Guard on the round so a stale hint timer never touches the next round's hint.
    later(() => {
      if (targetRef.current === t && outcomesRef.current.length === i) setHint(true);
    }, HINT_DELAY_MS);
    later(() => {
      if (outcomesRef.current.length === i) setHint(false);
    }, HINT_DELAY_MS + hintMs);
    roundTimer.current = later(() => endRound(false, null), roundMs);
  };

  const endRound = (found: boolean, wrongTile: number | null) => {
    const t = targetRef.current;
    if (t == null || doneRef.current) return;
    if (roundTimer.current != null) {
      window.clearTimeout(roundTimer.current);
      timers.current.delete(roundTimer.current);
      roundTimer.current = null;
    }
    const speed = found ? Math.max(0, 1 - (performance.now() - roundStartRef.current) / roundMs) : 0;
    targetRef.current = null;
    setTarget(null);
    setHint(false);
    outcomesRef.current = [...outcomesRef.current, { found, speed }];
    setOutcomes(outcomesRef.current);
    setMark(
      found
        ? [{ tile: t, kind: "found" }]
        : wrongTile != null
        ? [
            { tile: wrongTile, kind: "wrong" },
            { tile: t, kind: "reveal" },
          ]
        : [{ tile: t, kind: "reveal" }]
    );
    const next = outcomesRef.current.length;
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
    if (doneRef.current || targetRef.current == null) return;
    if (i === targetRef.current) {
      haptic.tap();
      endRound(true, null);
    } else {
      haptic.fail();
      endRound(false, i);
    }
  };

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <p className="text-center text-sm text-[#e3dfd4]">
        Watch for the <span className="font-semibold text-[#e8b954]">faint shimmer</span>, then tap where the herb hides.
      </p>

      <div className="flex w-full items-center justify-between text-xs text-[#cbc7be]">
        <span className="tabular-nums">
          Patch {Math.min(Math.max(round, 0) + 1, ROUNDS)} / {ROUNDS}
        </span>
        <span className="flex gap-1">
          {Array.from({ length: ROUNDS }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${
                outcomes[i] === undefined ? "bg-[#4a4a52]" : outcomes[i].found ? "bg-[#36a67d]" : "bg-[#c2414f]"
              }`}
            />
          ))}
        </span>
      </div>

      {/* Round timer */}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0f1014]">
        {target != null && (
          <motion.div
            key={`timer-${round}`}
            className="h-full bg-[#36a67d]"
            initial={{ width: "100%" }}
            animate={{ width: "0%" }}
            transition={{ duration: roundMs / 1000, ease: "linear" }}
          />
        )}
      </div>

      <div className="grid w-full gap-2.5" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
        {Array.from({ length: TILES }, (_, i) => {
          const m = mark.find((x) => x.tile === i);
          const shimmering = hint && target === i;
          const tint = LEAF_TINTS[(i * 7) % LEAF_TINTS.length];
          return (
            <button
              key={i}
              type="button"
              aria-label="Foliage"
              onPointerDown={(e) => {
                e.preventDefault();
                tap(i);
              }}
              onContextMenu={(e) => e.preventDefault()}
              className={`relative aspect-square min-h-11 overflow-hidden rounded-xl border-2 transition-colors duration-100 ${
                m?.kind === "found"
                  ? "border-[#e8b954] bg-[#3a2f17]"
                  : m?.kind === "wrong"
                  ? "border-[#c2414f] bg-[#3a1a1a]"
                  : m?.kind === "reveal"
                  ? "border-[#e8b954]/60 bg-[#22301a]"
                  : "border-[#3d5530] bg-[#1d2a17]"
              }`}
              style={{ touchAction: "manipulation" }}
            >
              {/* Leaves (ink shapes) */}
              <svg aria-hidden="true" viewBox="0 0 40 40" className="absolute inset-0 h-full w-full">
                <g fill={tint} stroke="#0f1014" strokeWidth="0.8">
                  <ellipse cx="14" cy="22" rx="9" ry="5" transform={`rotate(${-30 + (i % 3) * 8} 14 22)`} />
                  <ellipse cx="26" cy="20" rx="9" ry="5" transform={`rotate(${35 - (i % 4) * 6} 26 20)`} />
                  <ellipse cx="20" cy="28" rx="8" ry="4.5" transform="rotate(85 20 28)" />
                </g>
              </svg>

              {/* Hidden herb, shown once found or revealed */}
              {(m?.kind === "found" || m?.kind === "reveal") && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 40"
                  className={`absolute inset-0 h-full w-full ${m.kind === "reveal" ? "opacity-60" : ""}`}
                >
                  <g fill="#f1eee6">
                    {[0, 72, 144, 216, 288].map((a) => (
                      <ellipse key={a} cx="20" cy="13" rx="3" ry="6" transform={`rotate(${a} 20 19)`} />
                    ))}
                  </g>
                  <circle cx="20" cy="19" r="3.5" fill="#e8b954" />
                </svg>
              )}

              {/* The shimmer hint */}
              {shimmering &&
                (reduce ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[10px] border-2 border-[#e8b954]/70 bg-[#e8b954]/15"
                  />
                ) : (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 45%, rgba(245,215,138,0.55) 0%, rgba(232,185,84,0.18) 45%, transparent 70%)",
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 0.9, 0.4, 0.85, 0] }}
                    transition={{ duration: hintMs / 1000, ease: "easeInOut" }}
                  />
                ))}
            </button>
          );
        })}
      </div>

      <p className="text-xs tabular-nums text-[#cbc7be]">
        Found: {outcomes.filter((o) => o.found).length}
      </p>
    </div>
  );
};
