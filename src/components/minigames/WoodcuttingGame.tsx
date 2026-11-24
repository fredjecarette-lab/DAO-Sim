import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { FracMeter, GOLD_HI, GatherHud, GatherStyle, INK, InkBurst, PAPER } from "./gatherPieces";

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

/** Ink bark on the trunk (viewBox 120 x 220): long broken furrows down the trunk and a few cross-cracks,
 *  the way ink paintings draw old pine (a grid of plates read as windows). */
const BARK: { furrows: string[]; cracks: string[] } = (() => {
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const t = (v: number) => v.toFixed(1);
  const furrows: string[] = [];
  const cracks: string[] = [];
  for (let x = 47; x < 78; x += 4.2 + rnd() * 2.2) {
    for (let y = 4 + rnd() * 18; y < 186; ) {
      const len = 22 + rnd() * 46;
      const end = Math.min(190, y + len);
      const bend = (rnd() - 0.5) * 3;
      furrows.push(`M${t(x)} ${t(y)} C${t(x + bend)} ${t(y + len * 0.35)} ${t(x - bend)} ${t(y + len * 0.7)} ${t(x + bend * 0.4)} ${t(end)}`);
      if (rnd() < 0.35) cracks.push(`M${t(x - 1.5)} ${t(end + 2)} q${t(2 + rnd() * 3)} ${t(-1 - rnd() * 2)} ${t(5 + rnd() * 3)} 0`);
      y = end + 5 + rnd() * 10;
    }
  }
  return { furrows, cracks };
})();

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
  const [chop, setChop] = useState<{ n: number; hit: boolean; x: number } | null>(null);
  // Visual only: the swing button looks pressed while a finger is down.
  const [pressed, setPressed] = useState(false);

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
    setChop({ n: swingsRef.current.length, hit, x });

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
  // Notch i sits at this height on the trunk (viewBox units, 220 tall).
  const notchY = (i: number) => 220 * (0.22 + i * 0.22);

  return (
    <div
      className="flex w-full select-none flex-col items-center gap-3"
      style={{ touchAction: "none" }}
      onPointerDown={(e) => {
        setPressed(true);
        swing(e);
      }}
      onPointerUp={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      <GatherStyle />
      <p className="mg-prompt">
        Tap to swing when the marker is in the <span className="mg-em">gold notch</span>.
      </p>

      <div className="flex w-full flex-col gap-2">
        <GatherHud
          label={`Notches ${hits} / ${SWINGS}`}
          pips={Array.from({ length: SWINGS }, (_, i) =>
            swings[i] === undefined ? (i === swings.length ? "now" : undefined) : swings[i] >= 0.6 ? "done" : "miss"
          )}
        />
        <FracMeter frac={timePct / 100} />
      </div>

      {/* The trunk, standing in the painted grove */}
      <div className="mg-stage h-56 w-full">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full"
          viewBox="0 0 100 20"
          preserveAspectRatio="none"
        >
          <path d="M0 13 C20 10 34 14 50 12 S80 10 100 13 L100 20 L0 20 Z" fill="#0c0c0f" opacity=".55" />
          <path d="M0 13 C20 10 34 14 50 12 S80 10 100 13" fill="none" stroke={PAPER} strokeOpacity=".18" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="absolute inset-y-0 left-1/2 w-[120px] -translate-x-1/2">
          <div
            key={chop ? `t-${chop.n}` : "t"}
            className={`absolute inset-0 ${chop && !reduce ? "gp-shake" : ""}`}
          >
            <svg aria-hidden="true" viewBox="0 0 120 220" preserveAspectRatio="none" className="h-full w-full overflow-visible">
              {/* a sawn-off branch */}
              <path d="M39 74 L19 63 L16 70 L38 84 Z" fill="url(#gp-bark)" stroke={PAPER} strokeOpacity=".2" strokeWidth="1" />
              <ellipse cx="17.5" cy="66.5" rx="2.6" ry="4" transform="rotate(30 17.5 66.5)" fill="url(#gp-wood)" opacity=".85" />
              <path
                d="M38 -6 C37 60 36 150 33 186 C30 198 20 205 6 211 L114 211 C100 205 90 198 87 186 C84 150 83 60 82 -6 Z"
                fill="url(#gp-bark)"
                stroke={PAPER}
                strokeOpacity=".24"
                strokeWidth="1"
              />
              {/* bark plates */}
              <g fill="none" strokeLinecap="round">
                {BARK.furrows.map((d, k) => (
                  <path key={k} d={d} stroke="#000" strokeOpacity={k % 3 === 0 ? ".42" : ".26"} strokeWidth={k % 4 === 0 ? 1.6 : 1.05} />
                ))}
                {BARK.furrows.map((d, k) =>
                  k % 2 === 0 ? <path key={`h${k}`} d={d} transform="translate(1.4 0)" stroke={PAPER} strokeOpacity=".07" strokeWidth=".8" /> : null
                )}
                {BARK.cracks.map((d, k) => (
                  <path key={`c${k}`} d={d} stroke="#000" strokeOpacity=".32" strokeWidth=".9" />
                ))}
              </g>
              <path d="M44 4 C42 70 42 140 39 190" fill="none" stroke="#000" strokeOpacity=".35" strokeWidth="3" />
              <path d="M78 4 C79 70 80 140 82 190" fill="none" stroke={PAPER} strokeOpacity=".1" strokeWidth="2" />
              <path d="M22 206 c7 -4 12 -10 14 -18 M98 206 c-7 -4 -12 -10 -14 -18" fill="none" stroke="#000" strokeOpacity=".5" strokeWidth="1.2" />
              {Array.from({ length: SWINGS }, (_, i) =>
                swings[i] !== undefined && swings[i] >= 0.6 ? (
                  <g key={i} className="gp-pop" style={{ transformBox: "fill-box", transformOrigin: "right center" }}>
                    <path d={`M86 ${notchY(i) - 14} L56 ${notchY(i)} L86 ${notchY(i) + 14} Z`} fill="url(#gp-wood)" />
                    <path d={`M86 ${notchY(i) - 14} L56 ${notchY(i)} L86 ${notchY(i)} Z`} fill="#000" opacity=".22" />
                    <path
                      d={`M86 ${notchY(i) - 14} L56 ${notchY(i)} L86 ${notchY(i) + 14}`}
                      fill="none"
                      stroke={INK}
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </g>
                ) : null
              )}
            </svg>
          </div>

          {/* The axe's arc and the flying chips */}
          {chop && !reduce && (
            <span
              key={`fx-${chop.n}`}
              aria-hidden="true"
              className="pointer-events-none absolute left-[71%]"
              style={{ top: `${(notchY(chop.n - 1) / 220) * 100}%` }}
            >
              <svg viewBox="0 0 80 80" className="gp-arc absolute bottom-0 left-0 h-[80px] w-[80px] overflow-visible" style={{ transformOrigin: "0% 100%" }}>
                <path
                  d="M3 78 C8 40 36 10 78 3 C46 18 20 42 12 78 Z"
                  fill={chop.hit ? "url(#gp-gold)" : PAPER}
                  opacity={chop.hit ? 1 : 0.5}
                />
              </svg>
              {chop.hit ? (
                [
                  [26, -22, 140],
                  [38, -6, -120],
                  [30, 14, 200],
                  [18, -34, -80],
                ].map(([dx, dy, rot], k) => (
                  <span
                    key={k}
                    className="gp-chip absolute left-0 top-0 block h-[5px] w-[9px] rounded-[1px]"
                    style={
                      {
                        background: k % 2 ? "#d8be8c" : "#f3e2bb",
                        boxShadow: "0 0 0 .5px rgba(17,17,21,.6)",
                        "--dx": `${dx}px`,
                        "--dy": `${dy}px`,
                        "--rot": `${rot}deg`,
                      } as React.CSSProperties
                    }
                  />
                ))
              ) : (
                <InkBurst x={0} y={0} tone="miss" size={64} />
              )}
            </span>
          )}
        </div>
      </div>

      {/* The swing track: a lacquered rail with the gold notch and the sweeping marker */}
      <div className="relative h-11 w-full" aria-hidden="true">
        <span
          className="absolute inset-x-0 top-1/2 h-2.5 -translate-y-1/2 rounded-full"
          style={{
            background: "linear-gradient(180deg, rgba(8,8,11,.75), rgba(30,28,24,.7))",
            boxShadow: "inset 0 0 0 1px rgba(236,230,214,.16), 0 2px 8px rgba(0,0,0,.4)",
          }}
        />
        <span
          key={`z-${swings.length}`}
          className="gp-fade-in absolute top-1/2 h-6 -translate-y-1/2 rounded-[6px]"
          style={{
            left: `${zone.start}%`,
            width: `${zone.width}%`,
            background: "linear-gradient(180deg, rgba(236,198,110,.42), rgba(184,138,53,.28))",
            boxShadow: `inset 0 0 0 1.5px ${GOLD_HI}, 0 0 12px rgba(232,185,84,.3)`,
          }}
        />
        <span className="absolute inset-0" style={{ transform: `translateX(${marker}%)` }}>
          <span className="absolute left-0 top-0 h-full w-0">
            <span
              className="absolute -left-[9px] top-1/2 h-[18px] w-[18px] -translate-y-1/2 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(255,233,168,.9) 0%, rgba(232,185,84,.35) 50%, transparent 72%)",
                opacity: inZone ? 1 : 0,
                transition: "opacity 90ms ease-out",
                transform: "scale(2.2)",
              }}
            />
            <span
              className="absolute -left-[1.5px] top-0.5 bottom-0.5 w-[3px] rounded-full"
              style={{ background: inZone ? "#fff1c4" : PAPER, boxShadow: "0 0 0 1px rgba(17,17,21,.55)" }}
            />
            <span
              className="absolute -left-[5px] -top-0.5 h-[10px] w-[10px] rotate-45 rounded-[2px]"
              style={{ background: inZone ? GOLD_HI : PAPER, boxShadow: "0 0 0 1px rgba(17,17,21,.6)" }}
            />
          </span>
        </span>
        {chop && !reduce && (
          <InkBurst key={`m-${chop.n}`} x={chop.x} y={50} tone={chop.hit ? "gold" : "miss"} size={chop.hit ? 70 : 56} />
        )}
      </div>

      <div className="mg-hold mt-1" data-active={pressed ? "" : undefined}>
        Swing
      </div>
    </div>
  );
};
