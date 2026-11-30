import React, { useEffect, useRef, useState } from "react";
import { useMotionIdle } from "../../utils/idleMotion";

interface LayerRingProps {
  /** Current layer 1..9. */
  layer: number;
  /** 0..1 progress inside the current layer. */
  frac: number;
  /** Peak layer full: ready for the major breakthrough. */
  peakFull: boolean;
  size?: number;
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

/**
 * Nine beads around an ink circle: filled beads are completed layers, the current
 * layer's bead fills as a jade arc. At the peak the whole ring turns gold.
 */
export const LayerRing: React.FC<LayerRingProps> = ({ layer, frac, peakFull, size = 112 }) => {
  const arc = useSmoothArc(layer, frac, peakFull);
  const c = 60;
  const r = 46;
  const arcR = 38;
  const circ = 2 * Math.PI * arcR;
  const beads = Array.from({ length: 9 }, (_, i) => {
    const a = (-90 + (i * 360) / 9) * (Math.PI / 180);
    return { x: c + r * Math.cos(a), y: c + r * Math.sin(a), i };
  });
  const gold = peakFull;
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      role="img"
      aria-label={peakFull ? "Peak layer, Qi full" : `Layer ${layer} of 9, ${Math.round(frac * 100)}% through`}
      className="shrink-0"
    >
      <defs>
        <radialGradient id="lr-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={gold ? "#f3d58a" : "#cfe9dc"} stopOpacity="0.9" />
          <stop offset="100%" stopColor={gold ? "#b98a2c" : "#2f7d62"} stopOpacity="0.15" />
        </radialGradient>
      </defs>
      {/* brush circle */}
      <circle cx={c} cy={c} r={r} fill="none" stroke="var(--ink-3)" strokeOpacity="0.35" strokeWidth="1.4" strokeDasharray="2 3" />
      <circle cx={c} cy={c} r={arcR} fill="none" stroke="var(--ink-2)" strokeOpacity="0.12" strokeWidth="6" />
      <circle
        cx={c}
        cy={c}
        r={arcR}
        fill="none"
        stroke={gold ? "var(--gold)" : "var(--jade)"}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={`${circ * Math.max(0.01, arc.v)} ${circ}`}
        transform={`rotate(-90 ${c} ${c})`}
        style={{ transition: arc.ms ? `stroke-dasharray ${arc.ms}ms ${arc.ease}` : "none" }}
      />
      <circle cx={c} cy={c} r={28} fill="url(#lr-core)" />
      <text x={c} y={c - 3} textAnchor="middle" className="font-heading" fontSize="24" fontWeight="700" fill="var(--ink)">
        {layer}
      </text>
      {/* ink-2 with a paper halo: reads on the jade core in both themes (ink-3 vanished in the dark theme). */}
      <text x={c} y={c + 14} textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1" fill="var(--ink-2)" stroke="var(--paper-2)" strokeOpacity="0.55" strokeWidth="2" paintOrder="stroke">
        {peakFull ? "PEAK" : "LAYER"}
      </text>
      {beads.map((b) => {
        const done = b.i < layer - 1 || peakFull;
        const cur = b.i === layer - 1 && !peakFull;
        return (
          <circle
            key={b.i}
            cx={b.x}
            cy={b.y}
            r={cur ? 5.2 : 4.2}
            fill={done ? (gold ? "var(--gold)" : "var(--jade)") : cur ? "var(--paper-4)" : "var(--paper-3)"}
            stroke={cur ? "var(--vermilion)" : done ? "none" : "var(--ink-3)"}
            strokeOpacity={done ? 1 : 0.5}
            strokeWidth={cur ? 1.8 : 1}
          />
        );
      })}
    </svg>
  );
};
