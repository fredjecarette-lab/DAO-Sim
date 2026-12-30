import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { haptic, stopVibration } from "./haptics";
import { MinigameProps } from "./types";
import { FracMeter, GatherHud, GatherStyle, InkBurst } from "./gatherPieces";
import { Piece, playArt } from "./playArt";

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

const CHIPS = [
  [44, -30, 240, 15],
  [60, -4, -200, 12],
  [48, 26, 300, 16],
  [26, -50, -160, 10],
  [30, 46, 220, 11],
  [70, 18, -260, 9],
];

const AXE_CSS = `
.wc-axe { transform-origin: 70% 100%; transform: rotate(34deg); }
.wc-swing { animation: wcSwing 520ms cubic-bezier(.5,0,.3,1) both; }
@keyframes wcSwing { 0% { transform: rotate(46deg); } 16% { transform: rotate(-9deg); } 34% { transform: rotate(-9deg); } 100% { transform: rotate(34deg); } }
.wc-rail { border: solid transparent; border-width: 0 32px; border-image: url("${playArt("rail")}") 0 50 fill / 0 32px stretch; filter: drop-shadow(0 4px 5px rgba(0,0,0,.5)); }
.wc-zone { border-radius: 5px; background: linear-gradient(180deg, #d9ffeb 0%, #6fdcaa 24%, #26935f 75%, #0f5a39 100%); box-shadow: 0 0 0 1.5px #f0cb7c, 0 0 14px rgba(120,255,195,.55); }
`;

/**
 * Woodcutting: a marker sweeps back and forth along the bar. Tap anywhere to swing
 * when it is inside the jade notch. Each clean hit notches the trunk and the notch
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
  // Cut i sits at this height on the trunk, in % (as carved in trunk_cut).
  const cutY = (i: number) => 21.9 + i * 22.1;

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
      <style>{AXE_CSS}</style>
      <p className="mg-prompt">
        Tap to swing when the bead is in the <span className="mg-em">jade notch</span>.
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

      {/* The old trunk in the painted grove, and the axe that bites it */}
      <div className="mg-stage h-64 w-full">
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16" style={{ background: "linear-gradient(0deg, rgba(8,10,8,.75), transparent)" }} />
        <div className="absolute bottom-[-16px] left-1/2 h-[284px] w-[169px] -translate-x-[58%]">
          <div key={chop ? `t-${chop.n}` : "t"} className={`absolute inset-0 ${chop && !reduce ? "gp-shake" : ""}`}>
            <Piece id="trunk" className="absolute inset-0 h-full w-full" />
            {swings.map((a, i) =>
              a >= 0.6 ? (
                <Piece key={i} id="trunk_cut" className="absolute inset-0 h-full w-full" style={{ clipPath: `inset(${cutY(i) - 9}% 0 ${100 - cutY(i) - 9}% 0)` }} />
              ) : null
            )}
          </div>
          {chop && !reduce && (
            <span key={`fx-${chop.n}`} aria-hidden="true" className="pointer-events-none absolute left-[70%]" style={{ top: `${cutY(chop.n - 1)}%` }}>
              {chop.hit ? (
                <>
                  <InkBurst x={0} y={0} tone="gold" size={110} />
                  {CHIPS.map(([dx, dy, rot, w], k) => (
                    <span
                      key={k}
                      className="gp-chip absolute left-0 top-0 block rounded-[2px]"
                      style={{ width: w, height: w * 0.45, background: k % 2 ? "linear-gradient(120deg,#e9c58b,#b07c40)" : "linear-gradient(120deg,#fbe7bd,#d3a463)", "--dx": `${dx}px`, "--dy": `${dy}px`, "--rot": `${rot}deg` } as React.CSSProperties}
                    />
                  ))}
                </>
              ) : (
                <InkBurst x={0} y={0} tone="miss" size={70} />
              )}
            </span>
          )}
          <span aria-hidden="true" className="absolute left-[74%] h-[132px] w-[62px]" style={{ top: `calc(${cutY(Math.min(chop ? chop.n - 1 : 0, SWINGS - 1))}% - 26px)` }}>
            <span key={chop ? `a-${chop.n}` : "a"} className={`wc-axe block h-full w-full ${chop && !reduce ? "wc-swing" : ""}`}>
              <Piece id="axe" className="h-full w-auto" style={{ filter: "drop-shadow(0 5px 5px rgba(0,0,0,.55))" }} />
            </span>
          </span>
        </div>
      </div>

      {/* The swing track: a lacquer rail, a jade notch and the bead that runs along it */}
      <div className="relative h-11 w-full" aria-hidden="true">
        <span className="wc-rail absolute inset-0" />
        <div className="absolute inset-y-0 left-[32px] right-[32px]">
          <span key={`z-${swings.length}`} className="wc-zone gp-fade-in absolute top-1/2 h-[24px] -translate-y-1/2" style={{ left: `${zone.start}%`, width: `${zone.width}%` }} />
          <span className="absolute inset-0" style={{ transform: `translateX(${marker}%)` }}>
            <span className="absolute left-0 top-1/2 block h-[34px] w-[34px] -translate-x-1/2 -translate-y-1/2">
              <span
                className="absolute inset-[-55%] rounded-full"
                style={{ background: "radial-gradient(closest-side, rgba(255,240,186,.95), rgba(255,206,104,.4) 50%, transparent)", opacity: inZone ? 1 : 0, transition: "opacity 90ms ease-out" }}
              />
              <Piece id="bead" className="absolute inset-0 h-full w-full" />
            </span>
          </span>
          {chop && !reduce && <InkBurst key={`m-${chop.n}`} x={chop.x} y={50} tone={chop.hit ? "gold" : "miss"} size={chop.hit ? 90 : 60} />}
        </div>
      </div>

      <div className="mg-hold mt-1" data-active={pressed ? "" : undefined}>
        Swing
      </div>
    </div>
  );
};
