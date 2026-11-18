import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motion } from "../ui";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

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

  return (
    <div className="flex w-full select-none flex-col items-center gap-3">
      <p className="text-center text-sm text-[#e8d5b0]">
        {phase === "track" ? (
          <>Tap each <span className="font-semibold text-[#e8b954]">footprint</span> as it appears.</>
        ) : (
          <>Strike the beast while it is inside the <span className="font-semibold text-[#e8b954]">gold ring</span>.</>
        )}
      </p>

      <div className="flex w-full items-center justify-between text-xs text-[#cbbda2]">
        <span>{phase === "track" ? "Tracking" : "Strike"}</span>
        <span className="flex gap-1">
          {Array.from({ length: PRINTS }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${
                printHits[i] === undefined ? "bg-[#5c4b35]" : printHits[i] ? "bg-[#36a67d]" : "bg-[#c2414f]"
              }`}
            />
          ))}
          <span
            className={`ml-1 h-2.5 w-2.5 rotate-45 ${
              strike == null ? "bg-[#5c4b35]" : strike === "hit" ? "bg-[#e8b954]" : "bg-[#c2414f]"
            }`}
          />
        </span>
      </div>

      <div
        className="relative h-52 w-full overflow-hidden rounded-xl border-2 border-[#5c4b35]"
        style={{ background: "linear-gradient(#34331f 0%, #26261a 60%, #1c1c13 100%)", touchAction: "none" }}
        onPointerDown={onFieldDown}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Grass tufts */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <g fill="none" stroke="#4b5a33" strokeWidth="1.2" opacity="0.7">
            {[
              [8, 90],
              [30, 14],
              [47, 92],
              [72, 18],
              [90, 88],
            ].map(([x, y]) => (
              <path
                key={`${x}-${y}`}
                d={`M${x} ${y} l-2 -6 M${x} ${y} l0 -7 M${x} ${y} l2 -6`}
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
                className="absolute grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              >
                {live &&
                  (reduce ? (
                    <span aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-[#e8b954]/70" />
                  ) : (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full border-2 border-[#e8b954]"
                      initial={{ scale: 1.25, opacity: 1 }}
                      animate={{ scale: 0.7, opacity: 0.2 }}
                      transition={{ duration: printMs / 1000, ease: "linear" }}
                    />
                  ))}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-8 w-8"
                  style={{ transform: `rotate(${p.rot}deg)`, opacity: live ? 1 : 0.3 }}
                >
                  <g fill={past ? (printHits[i] ? "#7ee3bc" : "#c2414f") : "#e8d5b0"}>
                    <ellipse cx="12" cy="15" rx="5" ry="4.2" />
                    <circle cx="6.2" cy="9.5" r="1.9" />
                    <circle cx="10" cy="6.5" r="1.9" />
                    <circle cx="14" cy="6.5" r="1.9" />
                    <circle cx="17.8" cy="9.5" r="1.9" />
                  </g>
                </svg>
              </button>
            );
          })}

        {/* Strike phase: ring + beast */}
        {phase !== "track" && (
          <span
            data-hunt="ring"
            aria-hidden="true"
            className={`absolute top-[60%] aspect-square min-w-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] transition-colors duration-75 ${
              showBeast && beastInRing
                ? "border-[#f5d78a] bg-[#e8b954]/25 shadow-[0_0_18px_rgba(232,185,84,0.7)]"
                : "border-[#e8b954]/70 bg-[#e8b954]/5"
            }`}
            style={{ left: `${ringX}%`, width: `${ringW}%` }}
          />
        )}
        {phase === "ready" && (
          <span className="absolute left-1/2 top-[22%] -translate-x-1/2 font-heading text-[18px] font-bold text-[#e8b954]">
            Ready…
          </span>
        )}
        {showBeast && (
          <button
            type="button"
            data-hunt="beast"
            aria-label="Beast"
            className="absolute top-[60%] grid h-12 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center"
            style={{ left: `${beastX}%` }}
          >
            <svg aria-hidden="true" viewBox="0 0 64 40" className="h-10 w-16">
              <g fill="#0b0806" stroke="#b0832b" strokeWidth="1">
                <rect x="16" y="27" width="3.5" height="11" rx="1" />
                <rect x="23" y="28" width="3.5" height="10" rx="1" />
                <rect x="37" y="28" width="3.5" height="10" rx="1" />
                <rect x="43" y="27" width="3.5" height="11" rx="1" />
                <ellipse cx="30" cy="22" rx="20" ry="11" />
                <path d="M45 14 L60 21 L58 28 L45 29 Z" />
                <path d="M14 14 L18 9 L22 13 L26 8 L30 12 L34 8 L38 12 L42 9" fill="none" />
              </g>
              <path d="M57 26 q4 -1 3 -6" fill="none" stroke="#f3e6c8" strokeWidth="1.4" />
              <circle cx="52" cy="19" r="1.5" fill="#e8b954" />
            </svg>
          </button>
        )}
        {phase === "done" && strike && (
          <span
            className={`absolute left-1/2 top-[18%] -translate-x-1/2 whitespace-nowrap font-heading text-[18px] font-bold ${
              strike === "hit" ? "text-[#e8b954]" : "text-[#f0a3a0]"
            }`}
          >
            {strike === "hit" ? "Struck!" : strike === "miss" ? "Missed!" : "It escaped"}
          </span>
        )}
      </div>

      <p className="text-xs text-[#cbbda2]">
        {phase === "track" ? "Follow the trail…" : "Tap the beast inside the ring"}
      </p>
    </div>
  );
};
