import React, { useEffect, useRef, useState } from "react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { Piece } from "./playArt";
import { BoltStrike, Cultivator, EASE, GOLD, GOLD_2, TribStyle, jaggedRing, useShake } from "./tribulationPieces";
import { useReducedMotion } from "motion/react";
import { useTempest } from "./useTempest";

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
  const stageRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  // The storm itself: cloud, bolts, the closing ring and the shield (fx/tempest.ts).
  const { live, storm } = useTempest("lightning", stageRef);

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
          storm.current?.strike(blocked);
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
      if (storm.current) {
        const near = boltRef.current < boltCount && t >= boltStart.current ? Math.max(0, 1 - (t - boltStart.current) / plan.current[boltRef.current].telegraphMs) : -1;
        storm.current.ring = near;
        storm.current.charge = near < 0 ? 0 : 1 - near;
        storm.current.shield = holdRef.current && reserveRef.current > 0;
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
  const misses = results.filter((r) => !r).length;
  useShake(stageRef, misses, reduce);
  const last = results.length ? results[results.length - 1] : null;
  const ringScale = 0.58 + ring * 0.42;
  const low = reserve < 25;

  return (
    <div
      className="flex w-full select-none flex-col items-center gap-3.5 py-1"
      style={{ touchAction: "none" }}
      onPointerDown={down}
      onPointerUp={up}
      onPointerCancel={up}
      onContextMenu={(e) => e.preventDefault()}
    >
      <TribStyle />
      <p className="mg-prompt max-w-[320px]">
        Heavenly lightning gathers. <span className="mg-em">Hold anywhere</span> as the ring closes; holding drains your Qi.
      </p>

      <div className="mg-hud w-full" style={{ maxWidth: BAR_W }}>
        <span>
          Bolt {Math.min(boltIdx + 1, boltCount)} / {boltCount}
        </span>
        <span className="mg-pips" aria-hidden="true">
          {Array.from({ length: boltCount }, (_, i) => (
            <span
              key={i}
              className="mg-pip"
              data-state={results[i] === undefined ? (i === boltIdx ? "now" : undefined) : results[i] ? "done" : "miss"}
            />
          ))}
        </span>
      </div>

      <div className="relative my-[11%] aspect-square" style={{ width: STAGE_W }}>
        <Piece id="dial" className="absolute left-1/2 top-1/2 h-[119%] w-[119%] -translate-x-1/2 -translate-y-1/2" style={{ filter: "drop-shadow(0 10px 14px rgba(0,0,0,.55))" }} />
        <div ref={stageRef} className="absolute inset-0 overflow-hidden rounded-full" style={{ background: "radial-gradient(circle, rgba(30,34,60,.35), rgba(8,8,20,.72))" }}>
          {/* the storm darkens as the bolt gathers */}
          <span
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle, rgba(8,8,14,0) 30%, rgba(8,8,14,.7) 100%)",
              opacity: boltIdx < boltCount ? (1 - ring) * 0.85 : 0,
            }}
          />
          {/* the formation drawn on the rock */}
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            <g fill="none" stroke={GOLD} strokeLinecap="round">
              <circle cx="50" cy="50" r="44" strokeOpacity=".16" strokeWidth=".5" />
              <circle cx="50" cy="50" r="31" strokeOpacity=".12" strokeWidth=".4" strokeDasharray="1 2.2" />
              {Array.from({ length: 8 }, (_, k) => {
                const a = (k / 8) * Math.PI * 2;
                return (
                  <path
                    key={k}
                    d={`M${50 + Math.cos(a) * 38} ${50 + Math.sin(a) * 38} L${50 + Math.cos(a) * 42} ${50 + Math.sin(a) * 42}`}
                    strokeOpacity=".28"
                    strokeWidth=".8"
                  />
                );
              })}
              {/* where the bolt lands: the shield's edge */}
              <circle cx="50" cy="50" r="28" stroke={GOLD_2} strokeOpacity={0.25 + (1 - ring) * 0.35} strokeWidth=".6" strokeDasharray="2 1.6" />
            </g>
          </svg>

          {/* the closing ring of lightning: scaled on its box, its spin and crackle on whole drawings (compositor) */}
          {!live && boltIdx < boltCount && (
            <div aria-hidden="true" className="absolute inset-0" style={{ transform: `scale(${ringScale})`, opacity: 0.3 + (1 - ring) * 0.7, willChange: "transform, opacity" }}>
              <RingHalo />
              <svg viewBox="0 0 100 100" className="trib-ring-spin absolute inset-0 h-full w-full overflow-visible">
                <path d={RING_A} fill="none" strokeLinejoin="round" strokeLinecap="round" stroke="#eef0ff" strokeWidth="1.1" />
              </svg>
              <div className="trib-crackle absolute inset-0">
                <svg viewBox="0 0 100 100" className="trib-ring-spin rev absolute inset-0 h-full w-full overflow-visible">
                  <path d={RING_B} fill="none" strokeLinejoin="round" strokeLinecap="round" stroke={ring < 0.3 ? GOLD_2 : "#c9ccff"} strokeOpacity=".75" strokeWidth=".6" />
                </svg>
              </div>
            </div>
          )}

          {/* the golden shield */}
          {!live && <span
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[56%] w-[56%] rounded-full"
            style={{
              opacity: shieldUp ? 1 : 0,
              transform: `translate(-50%, -50%) scale(${shieldUp ? 1 : 0.82})`,
              transition: `opacity 140ms ease-out, transform 220ms ${EASE}`,
              background: "radial-gradient(circle, rgba(236,198,110,.05) 40%, rgba(236,198,110,.28) 78%, rgba(236,198,110,0) 100%)",
              boxShadow: `inset 0 0 0 1.5px ${GOLD_2}, 0 0 22px rgba(232,185,84,.45)`,
            }}
          />}
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[52%]">
            <Cultivator size={122} tone={flash === "hit" ? "bad" : shieldUp ? "good" : "calm"} />
          </span>
        </div>
        {!live && last !== null && <BoltStrike key={results.length} ok={last} seed={results.length * 7 + 1} shieldR={0.28} />}
      </div>

      <div className="w-full" style={{ maxWidth: BAR_W }}>
        <div className="mg-hud mb-1.5">
          <span>Qi reserve</span>
          <span className="tabular-nums">{Math.round(reserve)}%</span>
        </div>
        <div className="mg-meter">
          <div
            className="mg-meter-fill"
            data-tone={low ? "fire" : "jade"}
            style={{ width: "100%", transform: `scaleX(${reserve / 100})`, transformOrigin: "0 50%", transition: "none" }}
          />
        </div>
      </div>

      <span aria-hidden="true" className="mg-hold" data-active={holding ? "" : undefined} style={{ width: 104, height: 104 }}>
        <span className="flex flex-col items-center leading-tight">
          <span className="font-seal text-[26px] text-[#fff3cf]">{shieldUp ? "盾" : "雷"}</span>
          <span className="text-[13px]">{shieldUp ? "Shielded" : holding ? "Spent" : "Brace"}</span>
        </span>
      </span>

      <p className="mg-caption" aria-live="polite">
        {/* The instruction stands once, above the ring; this line only answers what happens. */}
        {shieldUp ? "Shield raised!" : low ? "Your Qi runs thin; let it gather." : "\u00a0"}
      </p>
    </div>
  );
};

const STAGE_W = "min(71%, 236px, 30vh)";
const BAR_W = 300;
const RING_A = jaggedRing(47, 56, 1.8, 3);
const RingHalo = React.memo(() => (
  <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
    <circle cx="50" cy="50" r="47" fill="none" stroke="#c9ccff" strokeOpacity=".16" strokeWidth="5" />
  </svg>
));
const RING_B = jaggedRing(46, 40, 2.6, 9);
