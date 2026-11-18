import React, { useEffect, useMemo, useRef, useState } from "react";
import { capturePointer, haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";

/**
 * Cultivating: press and hold to draw Qi into the meter, release while the meter
 * is inside the golden zone. Holding past 100% bursts the meridians (miss).
 * Haptic pulses get stronger as the meter fills.
 */
export const QiMeterGame: React.FC<MinigameProps> = ({ params, onComplete }) => {
  const difficulty = params?.difficulty ?? 0.3;
  const zone = useMemo(() => {
    const width = 18 - difficulty * 6; // % of meter
    const start = 55 + Math.random() * (82 - 55 - width);
    return { start, end: start + width, center: start + width / 2 };
  }, [difficulty]);

  const [fill, setFill] = useState(0);
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);
  const fillRef = useRef(0);
  const holdRef = useRef(false);
  const lastPulse = useRef(0);
  const doneRef = useRef(false);
  const startRef = useRef(performance.now());

  const finish = (value: number) => {
    if (doneRef.current) return;
    doneRef.current = true;
    setDone(true);
    holdRef.current = false;
    setHolding(false);
    stopVibration();
    const inZone = value >= zone.start && value <= zone.end;
    const halfWidth = (zone.end - zone.start) / 2;
    const quality = inZone
      ? Math.max(0.5, 1 - Math.abs(value - zone.center) / Math.max(1, halfWidth) / 2)
      : 0;
    if (inZone) haptic.success();
    else haptic.fail();
    onComplete({
      success: inZone,
      quality,
      detail: inZone
        ? quality > 0.9
          ? "Perfect circulation, dead centre of the golden zone!"
          : "Released inside the golden zone."
        : value > zone.end
        ? value >= 100
          ? "The Qi overflowed and burst out."
          : "Released too late."
        : "Released too early.",
    });
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min(50, t - last);
      last = t;
      if (holdRef.current && !doneRef.current) {
        // Fill accelerates slightly as it rises: ~1.7s to full.
        const speed = (0.045 + fillRef.current * 0.00035) * (1 + difficulty * 0.4);
        fillRef.current = Math.min(100, fillRef.current + speed * dt);
        setFill(fillRef.current);
        const gap = 160 - fillRef.current; // pulses get closer together
        if (t - lastPulse.current > gap) {
          lastPulse.current = t;
          haptic.pulse(fillRef.current / 100);
        }
        if (fillRef.current >= 100) finish(100);
      }
      // Give up after 9s of not finishing.
      if (!doneRef.current && t - startRef.current > 9000) finish(fillRef.current);
      raf = requestAnimationFrame(loop);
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
    if (doneRef.current) return;
    capturePointer(e);
    holdRef.current = true;
    setHolding(true);
  };
  const up = () => {
    if (!holdRef.current || doneRef.current) return;
    holdRef.current = false;
    setHolding(false);
    if (fillRef.current > 2) finish(fillRef.current);
  };

  const inZone = fill >= zone.start && fill <= zone.end;

  return (
    <div className="flex flex-col items-center gap-5 select-none">
      <p className="text-center text-sm text-[#e3dfd4]">
        Hold to draw in Qi. Release inside the <span className="font-semibold text-[#e8b954]">golden zone</span>.
      </p>

      <div className="relative h-56 w-14 overflow-hidden rounded-full border-2 border-[#4a4a52] bg-[#0f1014]">
        <div
          className="absolute left-0 right-0 border-y-2 border-[#e8b954] bg-[#e8b954]/25"
          style={{ bottom: `${zone.start}%`, height: `${zone.end - zone.start}%` }}
        />
        <div
          className={`absolute bottom-0 left-0 right-0 transition-colors ${
            inZone ? "bg-[#e8b954]" : fill > zone.end ? "bg-[#c2414f]" : "bg-[#36a67d]"
          }`}
          style={{ height: `${fill}%`, opacity: 0.85 }}
        />
      </div>

      <button
        type="button"
        disabled={done}
        onPointerDown={down}
        onPointerUp={up}
        onPointerCancel={up}
        onContextMenu={(e) => e.preventDefault()}
        style={{ touchAction: "none" }}
        className={`flex h-28 w-28 items-center justify-center rounded-full border-4 text-sm font-semibold transition-transform ${
          holding
            ? "scale-95 border-[#e8b954] bg-[#1b7a58] text-white shadow-[0_0_30px_rgba(232,185,84,0.6)]"
            : "border-[#4a4a52] bg-[#212228] text-[#e3dfd4]"
        }`}
      >
        {done ? "…" : holding ? "Release!" : "Hold"}
      </button>
    </div>
  );
};
