import React, { useEffect, useRef, useState } from "react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { InkIcon } from "../ui";

const GAP_MS = 650;
const DRAIN_PER_SEC = 45;
const REGEN_PER_SEC = 28;

interface BoltPlan {
  telegraphMs: number;
}

/**
 * Breakthrough challenge: heavenly lightning strikes. Hold to raise your Qi shield
 * at the moment each bolt lands. Holding drains your Qi reserve, so you cannot
 * simply hold forever: watch the closing ring and brace just before impact.
 */
export const TribulationGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const boltCount = params?.bolts ?? 3;
  const difficulty = params?.difficulty ?? 0.3;
  const plan = useRef<BoltPlan[]>(
    Array.from({ length: boltCount }, () => ({
      telegraphMs: 1500 - difficulty * 300 + Math.random() * 700,
    }))
  );

  const [boltIdx, setBoltIdx] = useState(0);
  const [ring, setRing] = useState(1); // 1 = far, 0 = impact
  const [reserve, setReserve] = useState(100);
  const [holding, setHolding] = useState(false);
  const [flash, setFlash] = useState<"blocked" | "hit" | null>(null);
  const [results, setResults] = useState<boolean[]>([]);

  const holdRef = useRef(false);
  const reserveRef = useRef(100);
  const boltRef = useRef(0);
  const boltStart = useRef(performance.now() + 900); // short calm before the first bolt
  const resultsRef = useRef<boolean[]>([]);
  const doneRef = useRef(false);
  const lastPulse = useRef(0);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    stopVibration();
    const blocked = resultsRef.current.filter(Boolean).length;
    const missed = resultsRef.current.length - blocked;
    onComplete({
      success: blocked >= Math.ceil(boltCount / 2),
      quality: blocked / Math.max(1, boltCount),
      detail:
        missed === 0
          ? "You stood unbroken beneath every bolt."
          : blocked === 0
          ? "The lightning tore through your guard."
          : `Withstood ${blocked} of ${boltCount} bolts.`,
      stats: { blocked, missed },
    });
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min(50, t - last) / 1000;
      last = t;
      // Qi reserve
      if (holdRef.current && reserveRef.current > 0) {
        reserveRef.current = Math.max(0, reserveRef.current - DRAIN_PER_SEC * dt);
      } else if (!holdRef.current) {
        reserveRef.current = Math.min(100, reserveRef.current + REGEN_PER_SEC * dt);
      }
      setReserve(reserveRef.current);

      const idx = boltRef.current;
      if (idx < boltCount) {
        const bp = plan.current[idx];
        const sinceStart = t - boltStart.current;
        const r = sinceStart < 0 ? 1 : Math.max(0, 1 - sinceStart / bp.telegraphMs);
        setRing(r);
        // Warning pulses speed up as the bolt closes in
        if (sinceStart > 0 && t - lastPulse.current > 120 + r * 380) {
          lastPulse.current = t;
          haptic.pulse(1 - r);
        }
        if (sinceStart >= bp.telegraphMs) {
          const blocked = holdRef.current && reserveRef.current > 0;
          resultsRef.current = [...resultsRef.current, blocked];
          setResults(resultsRef.current);
          setFlash(blocked ? "blocked" : "hit");
          if (blocked) haptic.tap();
          else haptic.strike();
          window.setTimeout(() => setFlash(null), 280);
          boltRef.current = idx + 1;
          setBoltIdx(idx + 1);
          boltStart.current = t + GAP_MS;
          if (idx + 1 >= boltCount) {
            window.setTimeout(finish, 500);
          }
        }
      }
      if (!doneRef.current) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const down = (e: React.PointerEvent) => {
    e.preventDefault();
    capturePointer(e);
    holdRef.current = true;
    setHolding(true);
  };
  const up = () => {
    holdRef.current = false;
    setHolding(false);
  };

  const shieldUp = holding && reserve > 0;

  return (
    <div
      className="flex h-full w-full select-none flex-col items-center justify-between gap-4 py-2"
      style={{ touchAction: "none" }}
      onPointerDown={down}
      onPointerUp={up}
      onPointerCancel={up}
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="flex w-full max-w-xs items-center justify-between text-xs text-[#cbc7be]">
        <span>
          Bolt {Math.min(boltIdx + 1, boltCount)} / {boltCount}
        </span>
        <span className="flex gap-1">
          {Array.from({ length: boltCount }, (_, i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${
                results[i] === undefined ? "bg-[#4a4a52]" : results[i] ? "bg-[#7ee3bc]" : "bg-[#c2414f]"
              }`}
            />
          ))}
        </span>
      </div>

      <div className="relative flex h-64 w-64 items-center justify-center">
        {/* Closing warning ring */}
        {boltIdx < boltCount && (
          <div
            className="absolute rounded-full border-4 border-[#b9a6ff]"
            style={{
              width: `${40 + ring * 60}%`,
              height: `${40 + ring * 60}%`,
              opacity: 0.35 + (1 - ring) * 0.65,
              boxShadow: `0 0 ${10 + (1 - ring) * 30}px rgba(185,166,255,0.8)`,
            }}
          />
        )}
        {/* Impact flash */}
        {flash && (
          <div
            className={`absolute inset-0 rounded-full ${
              flash === "blocked" ? "bg-[#7ee3bc]/40" : "bg-[#f4f0ff]/80"
            }`}
          />
        )}
        {/* Shield */}
        <div
          className={`absolute h-[38%] w-[38%] rounded-full border-4 transition-colors duration-100 ${
            shieldUp
              ? "border-[#e8b954] bg-[#e8b954]/25 shadow-[0_0_40px_rgba(232,185,84,0.8)]"
              : "border-transparent"
          }`}
        />
        {/* Placeholder cultivator */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25262d] text-gold-2 shadow-[0_0_0_1px_rgba(176,131,43,0.55)]">
          <InkIcon name="character" size={34} />
        </div>
      </div>

      <div className="w-full max-w-xs">
        <div className="mb-1 flex justify-between text-[11px] text-[#cbc7be]">
          <span>Qi Reserve</span>
          <span className="tabular-nums">{Math.round(reserve)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[#0f1014]">
          <div
            className={`h-full ${reserve < 25 ? "bg-[#c2414f]" : "bg-[#36a67d]"}`}
            style={{ width: `${reserve}%` }}
          />
        </div>
        <p className="mt-3 text-center font-heading text-[15px] font-bold text-[#fbfaf6]">
          {shieldUp ? "Shield raised!" : "Hold anywhere as the ring closes"}
        </p>
      </div>
    </div>
  );
};
