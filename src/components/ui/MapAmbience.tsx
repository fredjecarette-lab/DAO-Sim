// Living layer over a painted map: slow clouds drifting across, gold stardust that twinkles, and
// spirit motes rising like sparks from incense. Sits between the painting and the buttons, never
// takes a touch, and moves only transform/opacity (compositor-only, cheap on phones). Off under
// prefers-reduced-motion. Suggested at the playtest of 22 November ("make the maps feel magical").
// Counts halved after the playtest of 28 November (the phone ran warm): each one is its own layer.

import React, { useMemo } from "react";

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

const CSS = `
.mapamb { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.mapamb-cloud { position: absolute; left: 0; border-radius: 50%; will-change: transform;
  background: radial-gradient(closest-side, rgba(252,251,248,.92), rgba(252,251,248,.55) 45%, rgba(252,251,248,0));
  animation: mapambDrift linear infinite; }
@keyframes mapambDrift { from { transform: translate3d(-100%, 0, 0); } to { transform: translate3d(var(--mapamb-travel), 0, 0); } }
.mapamb-dust { position: absolute; border-radius: 50%; background: #e2c070;
  box-shadow: 0 0 8px 2px rgba(240,205,120,.85); animation: mapambTwinkle ease-in-out infinite; }
@keyframes mapambTwinkle { 0%,100% { opacity: .1; transform: scale(.6); } 50% { opacity: 1; transform: scale(1.15); } }
.mapamb-glint { position: absolute; width: 18px; height: 18px; margin: -9px 0 0 -9px; animation: mapambGlint ease-in-out infinite; }
.mapamb-glint::before, .mapamb-glint::after { content: ""; position: absolute; left: 50%; top: 50%; background: #f3dc9c;
  border-radius: 2px; transform: translate(-50%, -50%); box-shadow: 0 0 6px rgba(243,220,156,.9); }
.mapamb-glint::before { width: 2px; height: 18px; }
.mapamb-glint::after { width: 18px; height: 2px; }
@keyframes mapambGlint { 0%,70%,100% { opacity: 0; transform: scale(.3) rotate(0deg); } 82% { opacity: 1; transform: scale(1) rotate(20deg); } }
.mapamb-mote { position: absolute; width: 6px; height: 6px; box-shadow: 0 0 10px 2px rgba(255,226,150,.7); border-radius: 50%;
  background: radial-gradient(circle, #fff6d8, #d9b465 60%, rgba(217,180,101,0)); animation: mapambRise ease-out infinite; }
@keyframes mapambRise { 0% { opacity: 0; transform: translate3d(0, 0, 0); } 15% { opacity: .95; }
  100% { opacity: 0; transform: translate3d(var(--mapamb-sway), -70px, 0); } }
@media (prefers-reduced-motion: reduce) { .mapamb { display: none; } }
`;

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
      <style>{CSS}</style>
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
