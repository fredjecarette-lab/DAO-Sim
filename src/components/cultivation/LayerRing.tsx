import React, { useEffect, useRef, useState } from "react";
import { useMotionIdle } from "../../utils/idleMotion";
import { Piece } from "../minigames/playArt";
import { QiLiquid } from "../ui/QiLiquid";
import { cx } from "../ui/cx";

interface LayerRingProps {
  /** Current layer 1..9. */
  layer: number;
  /** 0..1 progress inside the current layer. */
  frac: number;
  /** Peak layer full: ready for the major breakthrough. */
  peakFull: boolean;
  size?: number;
  matte?: boolean;
}

/** Qi arrives once a second (the idle tick), so the arc glides for one second between updates. */
const GLIDE_MS = 1000;

type Shown = { v: number; ms: number; ease: string };

/**
 * The arc's fill, smoothed: it glides linearly between the once-a-second updates instead of jumping
 * in steps, and when a layer completes it runs on to the top first, then starts the next layer from
 * the top (it used to sweep backwards from nearly full to empty). Playtest, Nov 2026.
 */
function useSmoothArc(layer: number, frac: number, peakFull: boolean): Shown {
  // Resting (no touch for a while): set each step at once instead of gliding (utils/idleMotion.ts).
  const resting = useMotionIdle();
  const target = peakFull ? 1 : frac;
  const [shown, setShown] = useState<Shown>({ v: target, ms: 0, ease: "linear" });
  const last = useRef({ layer, target });
  const wrapping = useRef(false);
  const latest = useRef(target);
  latest.current = target;
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  useEffect(() => {
    const prev = last.current;
    last.current = { layer, target };
    if (wrapping.current) return; // finishing the old layer; the newest value is picked up after
    const reduced = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    // A new realm starts again at layer 1: show it at once rather than sweeping back.
    if (reduced || layer < prev.layer) {
      setShown({ v: target, ms: 0, ease: "linear" });
      return;
    }
    if (layer > prev.layer && !peakFull) {
      // Layer complete: fill to the top, then restart the arc at the top with no sweep back.
      wrapping.current = true;
      setShown({ v: 1, ms: 450, ease: "ease-out" });
      const t1 = window.setTimeout(() => {
        setShown({ v: 0, ms: 0, ease: "linear" });
        const t2 = window.setTimeout(() => {
          wrapping.current = false;
          setShown({ v: latest.current, ms: 600, ease: "ease-out" });
        }, 40);
        timers.current.push(t2);
      }, 500);
      timers.current.push(t1);
      return;
    }
    // Steps glide linearly across the whole second, so the arc never pauses between ticks (even early
    // on, when one tick is a large share of a layer). Only a huge jump or Qi going down eases instead.
    const big = target - prev.target > 0.35 || target < prev.target;
    // A step too small to see (later layers take minutes) is set at once: gliding it repainted the ring on
    // every frame, all the time, for no visible change (playtest: the phone ran warm).
    if (!big && (resting || Math.abs(target - prev.target) < 0.004)) {
      setShown({ v: target, ms: 0, ease: "linear" });
      return;
    }
    setShown({ v: target, ms: big ? 500 : GLIDE_MS, ease: big ? "ease-out" : "linear" });
  }, [layer, target, peakFull, resting]);
  return shown;
}

/** The plate's own measures (scripts/table-art/crown.py `plate`), out of the ring's 120. */
const C = 60;
const ARC_R = 38.7;
const SOCKET_R = 49.5;
const BEADS = Array.from({ length: 9 }, (_, i) => {
  const a = (-90 + (i * 360) / 9) * (Math.PI / 180);
  return { left: `${((C + SOCKET_R * Math.cos(a)) / 120) * 100}%`, top: `${((C + SOCKET_R * Math.sin(a)) / 120) * 100}%` };
});

/**
 * A lacquer dish with nine sockets: each layer done is a bead of jade in its socket, the layer you are in a bead of
 * gold, and its Qi fills the groove round the jade in the middle. At the peak all of it is gold. The pictures lie still
 * on layers of their own; only the arc redraws.
 */
export const LayerRing: React.FC<LayerRingProps> = ({ layer, frac, peakFull, matte, size = 112 }) => {
  const arc = useSmoothArc(layer, frac, peakFull);
  const circ = 2 * Math.PI * ARC_R;
  return (
    <div
      role="img"
      aria-label={peakFull ? "Peak layer, Qi full" : `Layer ${layer} of 9, ${Math.round(frac * 100)}% through`}
      className={cx("relative shrink-0", matte && "abode-jade", matte && peakFull && "abode-peak")}
      style={{ width: size, height: size }}
    >
      {!matte && <Piece id="plate" className="absolute inset-0 h-full w-full rounded-full shadow-[0_4px_12px_-3px_rgba(20,12,6,0.55)]" />}
      <svg viewBox="0 0 120 120" aria-hidden="true" className="absolute inset-0 h-full w-full">
        {matte ? (
          <circle cx={C} cy={C} r={ARC_R} fill="none" stroke="currentColor" strokeOpacity=".22" strokeWidth="3" />
        ) : (
          <defs>
            <linearGradient id="lr-arc" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={peakFull ? "#ffe9a8" : "#b9f5d6"} />
              <stop offset="1" stopColor={peakFull ? "#c98a1e" : "#1f9f6b"} />
            </linearGradient>
          </defs>
        )}
        <circle
          cx={C}
          cy={C}
          r={ARC_R}
          fill="none"
          stroke={matte ? "currentColor" : "url(#lr-arc)"}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${circ * Math.max(0.01, arc.v)} ${circ}`}
          transform={`rotate(-90 ${C} ${C})`}
          style={{ transition: arc.ms ? `stroke-dasharray ${arc.ms}ms ${arc.ease}` : "none" }}
        />
      </svg>
      {/* The Qi of this layer, swirling in its glass ball (fx/liquid.ts). */}
      {!matte && <QiLiquid shape="orb" level={peakFull ? 1 : frac} tone={peakFull ? "gold" : "jade"} className="absolute left-[21.5%] top-[21.5%] h-[57%] w-[57%]" />}
      <span
        aria-hidden="true"
        className="absolute inset-0 flex flex-col items-center justify-center font-bold leading-none"
        style={matte ? undefined : peakFull ? { color: "#fffaf0", textShadow: "0 0 3px rgba(60,28,0,0.95), 0 1px 3px rgba(60,28,0,0.9)" } : { color: "#f3fff8", textShadow: "0 0 3px rgba(0,30,18,0.95), 0 1px 3px rgba(0,30,18,0.9)" }}
      >
        <span className="font-heading" style={{ fontSize: size * 0.2 }}>{layer}</span>
        <span className="mt-[2px] tracking-[0.1em]" style={{ fontSize: size * 0.085 }}>{peakFull ? "PEAK" : "LAYER"}</span>
      </span>
      {BEADS.map((at, i) =>
        matte ? (
          <span
            key={i}
            aria-hidden="true"
            className={cx("abode-bead", (i < layer || peakFull) && "filled", i === layer - 1 && "current")}
            style={at}
          />
        ) : i < layer || peakFull ? (
          <span key={i} aria-hidden="true" className={cx("absolute h-[8.2%] w-[8.2%] -translate-x-1/2 -translate-y-1/2 rounded-full", i === layer - 1 && !peakFull && "shadow-[0_0_7px_2px_rgba(255,205,110,0.7)]")} style={at}>
            <Piece id={peakFull || i === layer - 1 ? "bead_gold" : "bead_jade"} className="block h-full w-full" />
          </span>
        ) : null
      )}
    </div>
  );
};
