import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { Ground, paintedProps, shuffled } from "./playArt";
import { DrainMeter, FernClump, GatherHud, GatherStyle, InkBurst, SpiritHerb } from "./gatherPieces";

const ROUNDS = 3;
const COLS = 4;
const TILES = 12;
const LEAD_MS = 300;
const HINT_DELAY_MS = 250;
const GAP_MS = 450;

/** Plants that make the thicket, and the herbs worth finding under them. */
const PLANTS = ["dew_grass", "cloud_fern", "mist_mint", "star_grass"];
const HERBS = ["spirit_ginseng", "frost_lotus", "nine_leaf_grass", "snow_lotus", "glowcap"];

type Outcome = { found: boolean; speed: number };
type Mark = { tile: number; kind: "found" | "wrong" | "reveal" };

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
  const [thicket] = useState(() => {
    const have = paintedProps(PLANTS);
    return Array.from({ length: TILES }, (_, i) => have[(i * 7 + Math.floor(i / 4)) % have.length]);
  });
  const [herbs] = useState(() => shuffled(paintedProps(HERBS)));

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

  const found = outcomes.filter((o) => o.found).length;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <GatherStyle />
      <p className="mg-prompt">
        Watch for the <span className="mg-em">faint shimmer</span>, then tap where the herb hides.
      </p>

      <div className="flex w-full flex-col gap-2">
        <GatherHud
          label={`Patch ${Math.min(Math.max(round, 0) + 1, ROUNDS)} / ${ROUNDS}`}
          pips={Array.from({ length: ROUNDS }, (_, i) =>
            outcomes[i] === undefined
              ? i === outcomes.length && target != null
                ? "now"
                : undefined
              : outcomes[i].found
              ? "done"
              : "miss"
          )}
        />
        {/* Round timer */}
        <DrainMeter key={`timer-${round}`} ms={roundMs} running={target != null} tone="jade" />
      </div>

      <div className="mg-stage w-full p-2">
        <Ground id="forage" at="50% 96%" zoom={150} light={1.7} />
        <div className="grid w-full gap-1" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
          {Array.from({ length: TILES }, (_, i) => {
            const m = mark.find((x) => x.tile === i);
            const shimmering = hint && target === i;
            const herb = m?.kind === "found" || m?.kind === "reveal";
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
                className="relative aspect-square min-h-11 rounded-full"
                style={{ touchAction: "manipulation", WebkitTapHighlightColor: "transparent" }}
              >
                {/* The fern clump (shakes on a wrong guess) */}
                <span
                  key={m?.kind === "wrong" ? `w-${outcomes.length}` : "f"}
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-[-16%] ${m?.kind === "wrong" ? "gp-shake" : ""}`}
                >
                  <span
                    className="block h-full w-full"
                    style={{
                      transform: `translate(${((i * 37) % 9) - 4}px, ${((i * 23) % 7) - 3}px) rotate(${((i * 53) % 13) - 6}deg) scale(${0.88 + ((i * 29) % 21) / 100})`,
                    }}
                  >
                    <FernClump plant={thicket[i]} flip={i % 2 === 1} dim={herb} />
                  </span>
                </span>

                {/* The hidden herb, shown once found or revealed */}
                {herb && (
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-[-10%] ${m.kind === "found" ? "gp-pop" : "gp-fade-in"}`}
                    style={{ opacity: m.kind === "reveal" ? 0.6 : 1 }}
                  >
                    <SpiritHerb herb={herbs[(outcomes.length - 1 + herbs.length) % herbs.length]} />
                  </span>
                )}

                {/* The shimmer hint: a soft gold breath and rising motes */}
                {shimmering && (
                  <span
                    aria-hidden="true"
                    className="gp-shimmer pointer-events-none absolute inset-0"
                    style={{ ["--dur" as string]: `${hintMs}ms` }}
                  >
                    <span
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 55%, rgba(255,233,168,.5) 0%, rgba(232,185,84,.18) 42%, transparent 68%)",
                      }}
                    />
                    {[
                      [34, 58, 0],
                      [58, 48, 120],
                      [46, 36, 240],
                    ].map(([x, y, delay]) => (
                      <span
                        key={x}
                        className="gp-glint absolute block h-[7px] w-[7px]"
                        style={
                          {
                            left: `${x}%`,
                            top: `${y}%`,
                            animationDelay: `${delay}ms`,
                            "--dur": `${Math.max(300, hintMs - delay)}ms`,
                          } as React.CSSProperties
                        }
                      >
                        <svg viewBox="0 0 10 10" className="h-full w-full overflow-visible">
                          <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" fill="#fff1c4" />
                        </svg>
                      </span>
                    ))}
                  </span>
                )}

                {m && m.kind !== "reveal" && !reduce && (
                  <InkBurst
                    key={`fx-${outcomes.length}`}
                    x={50}
                    y={50}
                    tone={m.kind === "found" ? "gold" : "miss"}
                    size={m.kind === "found" ? 130 : 80}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mg-caption tabular-nums">Herbs found: {found}</p>
    </div>
  );
};
