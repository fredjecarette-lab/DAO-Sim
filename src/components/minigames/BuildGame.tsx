import React, { useEffect, useRef, useState } from "react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

const TIME_LIMIT_MS = 10000;
const HOLD_MS = 900;
const TAPS = 3;

/**
 * Building: hold to set the beam in place, then tap when the marker
 * crosses the green zone to reinforce it.
 */
export const BuildGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = params?.difficulty ?? 0.3;
  const [phase, setPhase] = useState<"place" | "reinforce">("place");
  const [holdPct, setHoldPct] = useState(0);
  const [marker, setMarker] = useState(0);
  const [hits, setHits] = useState<boolean[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const holding = useRef(false);
  const holdStart = useRef(0);
  const doneRef = useRef(false);
  const startRef = useRef(performance.now());
  const markerRef = useRef(0);
  const hitsRef = useRef<boolean[]>([]);
  const phaseRef = useRef<"place" | "reinforce">("place");
  const zone = { start: 40, end: 60 - difficulty * 6 };

  const finish = (placed: boolean) => {
    if (doneRef.current) return;
    doneRef.current = true;
    stopVibration();
    const good = hitsRef.current.filter(Boolean).length;
    const success = placed && good >= 2;
    const quality = placed ? good / TAPS : 0;
    if (success) haptic.success();
    else haptic.fail();
    onComplete({
      success,
      quality,
      detail: !placed
        ? "The beam was never set in place."
        : success
        ? good === TAPS
          ? "Every joint reinforced perfectly."
          : "The structure holds firm."
        : "The reinforcements missed. The frame creaks.",
    });
  };

  useEffect(() => {
    let raf = 0;
    const loop = (t: number) => {
      const e = t - startRef.current;
      setElapsed(e);
      if (phaseRef.current === "place" && holding.current) {
        const pct = Math.min(100, ((t - holdStart.current) / HOLD_MS) * 100);
        setHoldPct(pct);
        if (pct >= 100) {
          haptic.success();
          holding.current = false;
          phaseRef.current = "reinforce";
          setPhase("reinforce");
        }
      }
      if (phaseRef.current === "reinforce") {
        // Marker bounces 0..100..0; ~1.4s per sweep.
        const period = 1400 - difficulty * 400;
        const x = (t % (period * 2)) / period;
        markerRef.current = (x <= 1 ? x : 2 - x) * 100;
        setMarker(markerRef.current);
      }
      if (!doneRef.current && e > TIME_LIMIT_MS) finish(phaseRef.current === "reinforce");
      if (!doneRef.current) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stopVibration();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onDown = (e: React.PointerEvent) => {
    e.preventDefault();
    if (doneRef.current) return;
    if (phaseRef.current === "place") {
      capturePointer(e);
      holding.current = true;
      holdStart.current = performance.now();
      haptic.pulse(0.3);
    } else {
      const hit = markerRef.current >= zone.start && markerRef.current <= zone.end;
      if (hit) haptic.tap();
      else haptic.fail();
      hitsRef.current = [...hitsRef.current, hit];
      setHits(hitsRef.current);
      if (hitsRef.current.length >= TAPS) finish(true);
    }
  };
  const onUp = () => {
    if (phaseRef.current === "place" && holding.current) {
      holding.current = false;
      setHoldPct(0);
    }
  };

  const timePct = Math.max(0, 100 - (elapsed / TIME_LIMIT_MS) * 100);

  return (
    <div className="flex select-none flex-col items-center gap-4">
      <p className="text-center text-sm text-[#e8d5b0]">
        {phase === "place"
          ? "Hold to lift the beam into place."
          : `Tap when the marker is in the green zone (${hits.length}/${TAPS}).`}
      </p>
      <div className="h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-[#14110d]">
        <div className="h-full bg-[#e8b954] transition-[width] duration-100" style={{ width: `${timePct}%` }} />
      </div>

      <div className="relative h-40 w-full max-w-xs overflow-hidden rounded-xl border-2 border-[#5c4b35] bg-[#1c1712]">
        {/* Placeholder structure: two pillars and a beam that rises with the hold */}
        <div className="absolute bottom-0 left-8 h-28 w-4 rounded-t bg-[#7a5a35]" />
        <div className="absolute bottom-0 right-8 h-28 w-4 rounded-t bg-[#7a5a35]" />
        <div
          className={`absolute left-6 right-6 h-4 rounded ${phase === "reinforce" ? "bg-[#e8b954]" : "bg-[#a47a45]"}`}
          style={{ bottom: phase === "reinforce" ? "7rem" : `${(holdPct / 100) * 7}rem` }}
        />
        {phase === "reinforce" && (
          <div className="absolute bottom-3 left-3 right-3 h-6 rounded-full bg-[#14110d]">
            <div
              className="absolute top-0 h-full rounded-full bg-[#36a67d]/60"
              style={{ left: `${zone.start}%`, width: `${zone.end - zone.start}%` }}
            />
            <div
              className="absolute top-[-4px] h-8 w-1.5 -translate-x-1/2 rounded bg-[#faf5ea]"
              style={{ left: `${marker}%` }}
            />
          </div>
        )}
      </div>

      <div className="flex gap-2">
        {Array.from({ length: TAPS }, (_, i) => (
          <span
            key={i}
            className={`h-3 w-3 rounded-full ${
              hits[i] === undefined ? "bg-[#5c4b35]" : hits[i] ? "bg-[#36a67d]" : "bg-[#c2414f]"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onContextMenu={(e) => e.preventDefault()}
        style={{ touchAction: "none" }}
        className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#5c4b35] bg-[#26211c] text-sm font-semibold text-[#e8d5b0] active:scale-95 active:border-[#e8b954]"
      >
        {phase === "place" ? (holdPct > 0 ? `${Math.round(holdPct)}%` : "Hold") : "Tap!"}
      </button>
    </div>
  );
};
