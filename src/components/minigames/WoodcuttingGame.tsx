import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { motion } from "../ui";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

const SWINGS = 3;
const TIME_LIMIT_MS = 9000;
const LEAD_MS = 300;
const PAUSE_MS = 380;

interface Zone {
  start: number;
  width: number;
}

const randomZone = (width: number): Zone => ({
  start: 8 + Math.random() * (92 - 8 - width),
  width,
});

/**
 * Woodcutting: a marker sweeps back and forth along the bar. Tap anywhere to swing
 * when it is inside the gold notch. Each clean hit notches the trunk and the notch
 * shrinks and moves. Quality is the average accuracy of three swings.
 */
export const WoodcuttingGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = Math.max(0, Math.min(1, params?.difficulty ?? 0.2));
  // One sweep across the bar: ~1.07s at 0.2, 0.75s at 1.
  const sweepMs = 1150 - difficulty * 400;
  const reduce = useReducedMotion();

  const [zone, setZone] = useState<Zone>(() => randomZone(22 - difficulty * 8));
  const [marker, setMarker] = useState(0);
  const [swings, setSwings] = useState<number[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [chop, setChop] = useState<{ n: number; hit: boolean } | null>(null);

  const zoneRef = useRef(zone);
  const markerRef = useRef(0);
  const dirRef = useRef(1);
  const pauseUntil = useRef(0);
  const swingsRef = useRef<number[]>([]);
  const doneRef = useRef(false);
  const startRef = useRef(0);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    const acc = swingsRef.current;
    const hits = acc.filter((a) => a >= 0.6).length;
    const quality = acc.reduce((sum, a) => sum + a, 0) / SWINGS;
    const success = quality >= 0.5;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality,
      detail:
        hits === SWINGS
          ? quality >= 0.9
            ? "Three clean notches. The trunk falls."
            : "Notched the trunk on every swing."
          : acc.length < SWINGS
          ? `Notched ${hits} of ${SWINGS} before your arms tired.`
          : `Notched the trunk on ${hits} of ${SWINGS} swings.`,
      stats: { hits, swings: SWINGS },
    });
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    startRef.current = last;
    pauseUntil.current = last + LEAD_MS;
    const loop = (t: number) => {
      const dt = Math.min(50, t - last);
      last = t;
      if (t >= pauseUntil.current) {
        let x = markerRef.current + dirRef.current * (100 / sweepMs) * dt;
        if (x >= 100) {
          x = 200 - x;
          dirRef.current = -1;
        } else if (x <= 0) {
          x = -x;
          dirRef.current = 1;
        }
        markerRef.current = x;
        setMarker(x);
      }
      const e = t - startRef.current;
      setElapsed(e);
      if (e >= TIME_LIMIT_MS) finish();
      if (!doneRef.current) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const swing = (e: React.PointerEvent) => {
    e.preventDefault();
    const now = performance.now();
    if (doneRef.current || now < pauseUntil.current) return;
    const z = zoneRef.current;
    const x = markerRef.current;
    const center = z.start + z.width / 2;
    const half = z.width / 2;
    const dist = Math.abs(x - center);
    // Inside the notch: 0.6..1 by closeness to centre. Outside: fades from 0.4 to 0 over 10%.
    const accuracy = dist <= half ? 1 - 0.4 * (dist / half) : Math.max(0, 0.4 - (dist - half) * 0.04);
    const hit = dist <= half;
    if (hit) haptic.strike();
    else haptic.fail();

    swingsRef.current = [...swingsRef.current, accuracy];
    setSwings(swingsRef.current);
    setChop({ n: swingsRef.current.length, hit });

    if (swingsRef.current.length >= SWINGS) {
      pauseUntil.current = Infinity;
      finish();
      return;
    }
    pauseUntil.current = now + PAUSE_MS;
    // Hits shrink the notch; every swing moves it.
    const nextWidth = hit ? Math.max(8, z.width * 0.78) : z.width;
    const nz = randomZone(nextWidth);
    zoneRef.current = nz;
    setZone(nz);
  };

  const hits = swings.filter((a) => a >= 0.6).length;
  const timePct = Math.max(0, 100 - (elapsed / TIME_LIMIT_MS) * 100);
  const inZone = marker >= zone.start && marker <= zone.start + zone.width;

  return (
    <div
      className="flex w-full select-none flex-col items-center gap-3"
      style={{ touchAction: "none" }}
      onPointerDown={swing}
      onContextMenu={(e) => e.preventDefault()}
    >
      <p className="text-center text-sm text-[#e8d5b0]">
        Tap to swing when the marker is in the <span className="font-semibold text-[#e8b954]">gold notch</span>.
      </p>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#14110d]">
        <div className="h-full bg-[#e8b954]" style={{ width: `${timePct}%` }} />
      </div>

      {/* Trunk with notches */}
      <div className="relative flex h-36 w-full items-end justify-center overflow-hidden rounded-xl border-2 border-[#5c4b35] bg-[#1c1712]">
        <div className="absolute bottom-0 left-0 right-0 h-3 bg-[#2a2016]" />
        <motion.div
          className="relative mb-3 h-28 w-16 rounded-t-md border-x-2 border-[#3b2a1a]"
          style={{
            background:
              "repeating-linear-gradient(90deg, #6b4c2c 0px, #6b4c2c 6px, #5a3f24 6px, #5a3f24 9px)",
            transformOrigin: "50% 100%",
          }}
          animate={!reduce && chop ? { x: [0, chop.hit ? -4 : -1, 0] } : { x: 0 }}
          transition={{ duration: 0.18 }}
          key={chop ? `t-${chop.n}` : "t"}
        >
          {Array.from({ length: SWINGS }, (_, i) =>
            swings[i] !== undefined && swings[i] >= 0.6 ? (
              <span
                key={i}
                aria-hidden="true"
                className="absolute -right-0.5 h-5 w-5 bg-[#e8c99a]"
                style={{
                  top: `${22 + i * 22}%`,
                  clipPath: "polygon(100% 0, 15% 50%, 100% 100%)",
                }}
              />
            ) : null
          )}
        </motion.div>
        {chop && !reduce && (
          <motion.span
            key={`arc-${chop.n}`}
            aria-hidden="true"
            className={`pointer-events-none absolute right-[calc(50%-4.5rem)] top-6 h-14 w-14 rounded-full border-r-4 border-t-4 ${
              chop.hit ? "border-[#e8b954]" : "border-[#cbbda2]/50"
            }`}
            initial={{ opacity: 1, rotate: -40 }}
            animate={{ opacity: 0, rotate: 30 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </div>

      {/* Swing bar */}
      <div className="relative h-10 w-full rounded-full border-2 border-[#5c4b35] bg-[#14110d]">
        <div
          className="absolute top-0 h-full rounded-md border-x-2 border-[#e8b954] bg-[#e8b954]/30"
          style={{ left: `${zone.start}%`, width: `${zone.width}%` }}
        />
        <div
          className={`absolute -top-2 h-[calc(100%+1rem)] w-1.5 -translate-x-1/2 rounded ${
            inZone ? "bg-[#f5d78a] shadow-[0_0_10px_rgba(232,185,84,0.9)]" : "bg-[#faf5ea]"
          }`}
          style={{ left: `${marker}%` }}
        />
      </div>

      <div className="flex items-center gap-3">
        <span className="flex gap-1.5">
          {Array.from({ length: SWINGS }, (_, i) => (
            <span
              key={i}
              className={`h-3 w-3 rounded-full ${
                swings[i] === undefined ? "bg-[#5c4b35]" : swings[i] >= 0.6 ? "bg-[#e8b954]" : "bg-[#c2414f]"
              }`}
            />
          ))}
        </span>
        <span className="text-xs tabular-nums text-[#cbbda2]">
          Notches: {hits} / {SWINGS}
        </span>
      </div>

      <div className="flex h-14 w-full items-center justify-center rounded-xl border-2 border-[#5c4b35] bg-[#26211c] font-heading text-[15px] font-bold text-[#faf5ea]">
        Tap anywhere to swing
      </div>
    </div>
  );
};
