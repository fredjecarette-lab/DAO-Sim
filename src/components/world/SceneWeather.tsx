// The air of a region, drifting through the hunting and gathering scenes: bamboo leaves in the Bamboo
// Hollows, snow on the Frostveil Steppe, embers over the Wyrm Trench, ash on the Blade Wastes, rain on the
// Roc Peaks, stardust in the Starfall Court… A dozen small flakes on CSS loops (transform and opacity only),
// laid out the same way every time (seeded by the region), and still under reduced motion.

import React, { useMemo } from "react";
import "./sceneWeather.css";

type Kind = "leaf" | "petal" | "snow" | "ash" | "ember" | "rain" | "mote" | "drip" | "wisp" | "ink";

const REGION_WEATHER: Record<string, { kind: Kind; colour: string; n: number }> = {
  bamboo_hollows: { kind: "leaf", colour: "#6f9a6a", n: 9 },
  misty_thickets: { kind: "mote", colour: "#e9efe6", n: 12 },
  ironback_ravine: { kind: "ash", colour: "#a99a86", n: 10 },
  lotus_marshes: { kind: "petal", colour: "#e6a2b0", n: 10 },
  coldiron_caverns: { kind: "drip", colour: "#b9d4e6", n: 8 },
  frostveil_steppe: { kind: "snow", colour: "#ffffff", n: 16 },
  ashen_wastes: { kind: "ash", colour: "#8a847c", n: 14 },
  wyrm_trench: { kind: "ember", colour: "#ff9a4a", n: 12 },
  abyss_underways: { kind: "wisp", colour: "#b28cf0", n: 9 },
  roc_peaks: { kind: "rain", colour: "#d6e2f0", n: 22 },
  cloud_sea: { kind: "mote", colour: "#ffffff", n: 12 },
  starfall_ruins: { kind: "mote", colour: "#ffe8a8", n: 14 },
  relic_ruins: { kind: "mote", colour: "#f0cf7a", n: 12 },
  unwritten_edge: { kind: "ink", colour: "#2a2620", n: 10 },
};

function rng(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let x = Math.imul(h ^ (h >>> 15), 1 | h);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

export const SceneWeather: React.FC<{ region?: string; className?: string }> = ({ region, className }) => {
  const w = region ? REGION_WEATHER[region] : undefined;
  const flakes = useMemo(() => {
    if (!w) return [];
    const r = rng(region ?? "");
    const rising = w.kind === "ember" || w.kind === "wisp" || w.kind === "mote";
    return Array.from({ length: w.n }, () => ({
      left: r() * 100,
      top: rising ? 40 + r() * 70 : -10 - r() * 30,
      dur: (w.kind === "rain" ? 0.9 : w.kind === "drip" ? 2.4 : 7) * (0.75 + r() * 0.6),
      delay: -r() * 10,
      size: 0.7 + r() * 0.6,
      sway: (r() - 0.5) * 2,
    }));
  }, [region, w]);
  if (!w) return null;
  return (
    <div className={`sw-layer sw-${w.kind} pointer-events-none absolute inset-0 overflow-hidden ${className ?? ""}`} aria-hidden="true" style={{ ["--sw-c" as string]: w.colour }}>
      {flakes.map((f, i) => (
        <i
          key={i}
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            ["--sw-s" as string]: f.size,
            ["--sw-x" as string]: f.sway,
          }}
        />
      ))}
    </div>
  );
};
