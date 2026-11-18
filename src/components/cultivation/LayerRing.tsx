import React from "react";

interface LayerRingProps {
  /** Current layer 1..9. */
  layer: number;
  /** 0..1 progress inside the current layer. */
  frac: number;
  /** Peak layer full: ready for the major breakthrough. */
  peakFull: boolean;
  size?: number;
}

/**
 * Nine beads around an ink circle: filled beads are completed layers, the current
 * layer's bead fills as a jade arc. At the peak the whole ring turns gold.
 */
export const LayerRing: React.FC<LayerRingProps> = ({ layer, frac, peakFull, size = 112 }) => {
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
        strokeDasharray={`${circ * (peakFull ? 1 : Math.max(0.01, frac))} ${circ}`}
        transform={`rotate(-90 ${c} ${c})`}
        style={{ transition: "stroke-dasharray 300ms ease-out" }}
      />
      <circle cx={c} cy={c} r={28} fill="url(#lr-core)" />
      <text x={c} y={c - 3} textAnchor="middle" className="font-heading" fontSize="24" fontWeight="700" fill="var(--ink)">
        {layer}
      </text>
      <text x={c} y={c + 14} textAnchor="middle" fontSize="9" fontWeight="600" letterSpacing="1" fill="var(--ink-3)">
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
