import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { DiamondPip, GOLD, GOLD_HI, GatherHud, GatherStyle, InkBurst, PAPER, PawPrint, RunningBeast, VERMILION } from "./gatherPieces";

const PRINTS = 3;
const LEAD_MS = 350;
const PRINT_GAP_MS = 180;
const STRIKE_LEAD_MS = 500;
const END_PAUSE_MS = 350;

interface Print {
  x: number;
  y: number;
  rot: number;
}

/** Three prints along a rough trail, left to right, in % of the field. */
const makeTrail = (): Print[] =>
  Array.from({ length: PRINTS }, (_, i) => ({
    x: 18 + i * 32 + (Math.random() * 10 - 5),
    y: 22 + Math.random() * 40,
    rot: 60 + Math.random() * 50,
  }));

/**
 * Hunting, in two phases:
 *  1. Track: three footprints appear one after another. Tap each quickly.
 *  2. Strike: a beast runs across the clearing. Tap it while it is inside the gold ring.
 * Quality = 40% tracking + 60% strike.
 */
export const HuntingGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.2));
  // Track ~1.02s per print and a ~2.44s run at 0.2. Worst case total ≈ 0.35 + 3.6 + 0.5 + 2.6 + 0.35 ≈ 7.4s.
  const printMs = Math.round(1100 - difficulty * 400);
  const crossMs = Math.round(2600 - difficulty * 800);
  const ringW = 26 - difficulty * 8; // % of field width
  const reduce = useReducedMotion();

  const [trail] = useState<Print[]>(makeTrail);
  const [ringX] = useState(() => 38 + Math.random() * 30);
  const [phase, setPhase] = useState<"track" | "ready" | "strike" | "done">("track");
  const [printIdx, setPrintIdx] = useState(-1);
  const [printHits, setPrintHits] = useState<boolean[]>([]);
  const [beastX, setBeastX] = useState(-10);
  const [strike, setStrike] = useState<"hit" | "miss" | "fled" | null>(null);

  const phaseRef = useRef<"track" | "ready" | "strike" | "done">("track");
  const printRef = useRef(-1);
  const printAt = useRef(0);
  const trackScores = useRef<number[]>([]);
  const strikeScore = useRef(0);
  const beastRef = useRef(-10);
  const doneRef = useRef(false);
  const timers = useRef(new Set<number>());
  const printTimer = useRef<number | null>(null);
  const raf = useRef(0);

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
    const tracked = trackScores.current.filter((s) => s > 0).length;
    const track = trackScores.current.reduce((s, v) => s + v, 0) / PRINTS;
    const strikeQ = strikeScore.current;
    const quality = 0.4 * track + 0.6 * strikeQ;
    const success = quality >= 0.5;
    if (success) haptic.success();
    else haptic.fail();
    const struck = strikeQ > 0;
    onComplete({
      success,
      quality,
      detail: `Tracked ${tracked} of ${PRINTS} prints ${
        struck ? (strikeQ >= 0.9 ? "and struck dead centre." : "and struck true.") : "but the beast escaped."
      }`,
      stats: { tracked, struck: struck ? 1 : 0 },
    });
  };

  // ---- Track phase ----
  const showPrint = (i: number) => {
    if (doneRef.current) return;
    if (i >= PRINTS) {
      phaseRef.current = "ready";
      setPhase("ready");
      later(startStrike, STRIKE_LEAD_MS);
      return;
    }
    printRef.current = i;
    printAt.current = performance.now();
    setPrintIdx(i);
    printTimer.current = later(() => resolvePrint(false), printMs);
  };

  const resolvePrint = (hit: boolean) => {
    const i = printRef.current;
    if (i < 0 || doneRef.current || phaseRef.current !== "track") return;
    if (printTimer.current != null) {
      window.clearTimeout(printTimer.current);
      timers.current.delete(printTimer.current);
      printTimer.current = null;
    }
    const speed = Math.max(0, 1 - (performance.now() - printAt.current) / printMs);
    trackScores.current = [...trackScores.current, hit ? 0.6 + 0.4 * speed : 0];
    setPrintHits((prev) => [...prev, hit]);
    printRef.current = -1;
    setPrintIdx(-1);
    later(() => showPrint(i + 1), PRINT_GAP_MS);
  };

  // ---- Strike phase ----
  const startStrike = () => {
    if (doneRef.current) return;
    phaseRef.current = "strike";
    setPhase("strike");
    const t0 = performance.now();
    const loop = (t: number) => {
      if (phaseRef.current !== "strike") return;
      const p = (t - t0) / crossMs;
      const x = -8 + p * 116; // runs fully across and off the far edge
      beastRef.current = x;
      setBeastX(x);
      if (p >= 1) {
        endStrike("fled");
        return;
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
  };

  const endStrike = (outcome: "hit" | "miss" | "fled") => {
    if (phaseRef.current !== "strike") return;
    cancelAnimationFrame(raf.current);
    phaseRef.current = "done";
    setPhase("done");
    setStrike(outcome);
    later(finish, END_PAUSE_MS);
  };

  useEffect(() => {
    later(() => showPrint(0), LEAD_MS);
    const pending = timers.current;
    return () => {
      pending.forEach((id) => window.clearTimeout(id));
      pending.clear();
      cancelAnimationFrame(raf.current);
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFieldDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (doneRef.current) return;
    const el = (e.target as HTMLElement | null)?.closest?.("[data-hunt]");
    const kind = el?.getAttribute("data-hunt");
    if (phaseRef.current === "track") {
      if (kind === "print" && printRef.current >= 0) {
        haptic.tap();
        resolvePrint(true);
      }
      return;
    }
    if (phaseRef.current === "strike" && (kind === "beast" || kind === "ring")) {
      const dist = Math.abs(beastRef.current - ringX);
      const half = ringW / 2;
      if (dist <= half) {
        strikeScore.current = 0.6 + 0.4 * (1 - dist / half);
        haptic.strike();
        endStrike("hit");
      } else {
        strikeScore.current = 0;
        haptic.fail();
        endStrike("miss");
      }
    }
  };

  const beastInRing = Math.abs(beastX - ringX) <= ringW / 2;
  const showBeast = phase === "strike" || (phase === "done" && strike !== "fled");
  const lastPrint = printHits.length - 1;

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <GatherStyle />
      <p className="mg-prompt">
        {phase === "track" ? (
          <>Tap each <span className="mg-em">footprint</span> as it appears.</>
        ) : (
          <>Strike the beast while it is inside the <span className="mg-em">gold ring</span>.</>
        )}
      </p>

      <GatherHud
        label={phase === "track" ? "Tracking" : "Strike"}
        pips={Array.from({ length: PRINTS }, (_, i) =>
          printHits[i] === undefined ? (i === printIdx ? "now" : undefined) : printHits[i] ? "done" : "miss"
        )}
        extra={
          <DiamondPip
            state={strike == null ? (phase === "strike" ? "now" : undefined) : strike === "hit" ? "done" : "miss"}
          />
        }
      />

      <div
        className="mg-stage h-56 w-full"
        style={{ touchAction: "none" }}
        onPointerDown={onFieldDown}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* The forest floor: a faint trail and ink grass at the edges */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            d="M-4 70 C18 58 30 36 50 42 S82 62 104 40"
            fill="none"
            stroke={PAPER}
            strokeOpacity=".06"
            strokeWidth="26"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <g fill="none" stroke={PAPER} strokeOpacity=".2" strokeWidth="1" strokeLinecap="round">
            {[4, 11, 23, 30, 44, 57, 66, 79, 88, 96].map((x, k) => (
              <path
                key={x}
                d={`M${x} 100 q${-1 - (k % 3)} -${6 + (k % 4) * 2} ${-3 - (k % 2) * 2} -${10 + (k % 3) * 3} M${x + 1} 100 q1 -${5 + (k % 3) * 2} ${2 + (k % 2)} -${8 + (k % 4) * 2}`}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
        </svg>

        {/* Track phase: footprints (earlier ones stay as a faint trail) */}
        {phase === "track" &&
          trail.map((p, i) => {
            const live = printIdx === i;
            const past = printHits[i] !== undefined;
            if (!live && !past) return null;
            return (
              <button
                key={i}
                type="button"
                data-hunt="print"
                aria-label={live ? "Fresh footprint" : "Old footprint"}
                disabled={!live}
                className="absolute grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                style={{ left: `${p.x}%`, top: `${p.y}%`, WebkitTapHighlightColor: "transparent" }}
              >
                {live && (
                  <>
                    <span
                      aria-hidden="true"
                      className="gp-pulse pointer-events-none absolute inset-1 rounded-full"
                      style={{ background: "radial-gradient(circle, rgba(232,185,84,.32) 0%, rgba(232,185,84,.08) 55%, transparent 72%)" }}
                    />
                    <span
                      key={`cd-${i}`}
                      aria-hidden="true"
                      className="gp-countdown pointer-events-none absolute inset-0 rounded-full"
                      style={{
                        boxShadow: `inset 0 0 0 1.5px ${GOLD_HI}, 0 0 10px rgba(232,185,84,.3)`,
                        ["--dur" as string]: `${printMs}ms`,
                      }}
                    />
                  </>
                )}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none block h-11 w-11 ${live ? "gp-pop" : ""}`}
                  style={{ opacity: live ? 1 : 0.4, transition: "opacity 260ms ease-out" }}
                >
                  <span className="block h-full w-full" style={{ transform: `rotate(${p.rot}deg)` }}>
                    <PawPrint tint={past ? (printHits[i] ? GOLD : VERMILION) : undefined} />
                  </span>
                </span>
              </button>
            );
          })}
        {phase === "track" && lastPrint >= 0 && !reduce && (
          <InkBurst
            key={`pfx-${lastPrint}`}
            x={trail[lastPrint].x}
            y={trail[lastPrint].y}
            tone={printHits[lastPrint] ? "gold" : "miss"}
            size={printHits[lastPrint] ? 88 : 64}
          />
        )}

        {/* Strike phase: the gold ring (a hunter's sight) and the running beast */}
        {phase !== "track" && (
          <span
            data-hunt="ring"
            aria-hidden="true"
            className="gp-fade-in absolute top-[60%] aspect-square min-w-11 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: `${ringX}%`,
              width: `${ringW}%`,
              boxShadow: `inset 0 0 0 1.5px ${GOLD_HI}, inset 0 0 0 5px rgba(8,8,11,.3), inset 0 0 0 6px rgba(236,198,110,.35)`,
            }}
          >
            <span
              className="pointer-events-none absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,233,168,.32) 0%, rgba(232,185,84,.12) 50%, transparent 70%)",
                boxShadow: "0 0 22px rgba(232,185,84,.5)",
                opacity: showBeast && beastInRing ? 1 : 0,
                transition: "opacity 90ms ease-out",
              }}
            />
            <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
              <g stroke={GOLD_HI} strokeWidth="2.2" strokeLinecap="round" opacity=".85">
                <path d="M50 -8 V6 M50 94 V108 M-8 50 H6 M94 50 H108" />
              </g>
            </svg>
          </span>
        )}
        {phase === "ready" && (
          <span className="gp-word gp-rise pointer-events-none absolute inset-x-0 top-[16%] text-center text-[19px] text-[#ecc66e]">
            Ready…
          </span>
        )}
        {showBeast && (
          <span
            className="pointer-events-none absolute inset-0"
            style={{ transform: `translateX(${beastX}%)` }}
          >
            <button
              type="button"
              data-hunt="beast"
              aria-label="Beast"
              className="pointer-events-auto absolute left-0 top-[60%] grid h-16 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center"
              style={{ WebkitTapHighlightColor: "transparent" }}
            >
              <span className={`pointer-events-none block h-[3.3rem] w-24 ${phase === "strike" ? "gp-gallop" : ""}`}>
                <RunningBeast />
              </span>
            </button>
          </span>
        )}
        {phase === "done" && strike === "hit" && !reduce && (
          <InkBurst key="hit" x={ringX} y={60} tone="gold" size={130} />
        )}
        {phase === "done" && strike === "miss" && !reduce && (
          <InkBurst key="miss" x={beastX} y={60} tone="miss" size={90} />
        )}
        {phase === "done" && strike && (
          <span
            className={`gp-word gp-rise pointer-events-none absolute inset-x-0 top-[14%] whitespace-nowrap text-center text-[19px] ${
              strike === "hit" ? "text-[#ecc66e]" : "text-[#eba79f]"
            }`}
          >
            {strike === "hit" ? "Struck!" : strike === "miss" ? "Missed!" : "It escaped"}
          </span>
        )}
      </div>

      <p className="mg-caption">{phase === "track" ? "Follow the trail…" : "Tap the beast inside the ring"}</p>
    </div>
  );
};
