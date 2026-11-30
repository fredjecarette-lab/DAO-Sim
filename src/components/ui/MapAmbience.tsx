// Living layer over a painted map: slow clouds drifting across, gold stardust that twinkles, and
// spirit motes rising like sparks from incense. Sits between the painting and the buttons, never
// takes a touch, and moves only transform/opacity (compositor-only, cheap on phones). Off under
// prefers-reduced-motion. Suggested at the playtest of 22 November ("make the maps feel magical").
// Counts halved after the playtest of 28 November (the phone ran warm): each one is its own layer.

import React, { useMemo } from "react";
import "./mapAmbience.css";

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface Props {
  /** Seeds the layout; also sets how many of each effect (a tall map gets more). */
  variant: "world" | "sect";
}


export const MapAmbience: React.FC<Props> = React.memo(({ variant }) => {
  const layout = useMemo(() => {
    const r = rng(variant === "world" ? 9 : 4);
    const tall = variant === "world";
    const clouds = Array.from({ length: tall ? 7 : 4 }, (_, i) => ({
      top: ((i + 0.3 + r() * 0.6) / (tall ? 7 : 4)) * 100,
      w: 45 + r() * 35, // % of map width
      h: (tall ? 2.2 : 4) + r() * (tall ? 1.6 : 3), // % of map height
      dur: 70 + r() * 70,
      delay: -r() * 140,
      o: 0.45 + r() * 0.35,
    }));
    const dust = Array.from({ length: tall ? 24 : 14 }, () => ({
      x: r() * 100,
      y: r() * 100,
      s: 2 + r() * 2.5,
      dur: 2.4 + r() * 3.2,
      delay: -r() * 5,
    }));
    const glints = Array.from({ length: tall ? 8 : 5 }, () => ({ x: 6 + r() * 88, y: 4 + r() * 92, dur: 5 + r() * 6, delay: -r() * 11 }));
    const motes = Array.from({ length: tall ? 16 : 10 }, () => ({
      x: r() * 100,
      y: 10 + r() * 88,
      dur: 5 + r() * 5,
      delay: -r() * 10,
      sway: (r() - 0.5) * 30,
    }));
    return { clouds, dust, glints, motes };
  }, [variant]);

  return (
    <div className="mapamb" aria-hidden="true">
      {layout.motes.map((m, i) => (
        <span
          key={`m${i}`}
          className="mapamb-mote"
          style={{ left: `${m.x}%`, top: `${m.y}%`, animationDuration: `${m.dur}s`, animationDelay: `${m.delay}s`, ["--mapamb-sway" as string]: `${m.sway}px` }}
        />
      ))}
      {layout.dust.map((d, i) => (
        <span
          key={`d${i}`}
          className="mapamb-dust"
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s` }}
        />
      ))}
      {layout.glints.map((g, i) => (
        <span key={`g${i}`} className="mapamb-glint" style={{ left: `${g.x}%`, top: `${g.y}%`, animationDuration: `${g.dur}s`, animationDelay: `${g.delay}s` }} />
      ))}
      {layout.clouds.map((c, i) => (
        <span
          key={`c${i}`}
          className="mapamb-cloud"
          style={{
            top: `${c.top}%`,
            width: `${c.w}%`,
            height: `${c.h}%`,
            opacity: c.o,
            animationDuration: `${c.dur}s`,
            animationDelay: `${c.delay}s`,
            // travel from off the left edge to off the right edge (in % of the cloud's own width)
            ["--mapamb-travel" as string]: `${Math.round((100 / c.w) * 100 + 10)}%`,
          }}
        />
      ))}
    </div>
  );
});
MapAmbience.displayName = "MapAmbience";
