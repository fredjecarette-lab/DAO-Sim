import React from "react";
import { currentSeason, type Season } from "../../game/seasons";
import sunrays from "./sunrays.webp";

/**
 * The season over a scene (the Spirit Garden, the Abode, the season's paintings): snow in winter, cherry blossom
 * petals in spring, a sun whose rays fan out and shimmer over drifting golden motes in summer, small leaves in autumn, and a
 * faint wash of the season's light. HTML on its own layer, transform and opacity only (index.css .sw-*), so it never redraws the painting beneath.
 * A falling bit rides a full-height column (.sw-col, which falls the scene's own height) and sways and tumbles inside it; summer's motes ride
 * the same columns upwards. `sun` is where the summer sun stands (left, top): on a painting, over its own light.
 */
export const SeasonWeather: React.FC<{ season?: Season; count?: number; className?: string; sun?: [string, string] }> = ({
  season = currentSeason(),
  count = 12,
  className = "",
  sun = ["80%", "4%"],
}) => {
  // A fixed scatter (no Math.random, so it doesn't jump on a re-render).
  const r = (i: number, n: number) => ((Math.sin((i + 1) * n) * 10000) % 1 + 1) % 1;
  const summer = season === "summer";
  const bits = Array.from({ length: count }, (_, i) => ({
    left: `${Math.round(r(i, 12.9898) * 100)}%`,
    delay: -(r(i, 39.425) * 12),
    dur: (season === "winter" ? 9 : summer ? 11 : 10) + r(i, 93.989) * 5,
    sway: 2.6 + r(i, 51.17) * 2,
    size: 0.7 + r(i, 17.17) * 0.6,
  }));
  // Summer's twinkles: small four-pointed glints that flash in place where the light catches.
  const glints = summer ? Array.from({ length: Math.max(4, Math.round(count * 0.6)) }, (_, i) => i + 40) : [];
  return (
    <div aria-hidden="true" className={`sw-layer sw-${season} pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="sw-wash absolute inset-0" />
      {summer && (
        <div className="sw-sun" style={{ left: sun[0], top: sun[1] }}>
          <img src={sunrays} alt="" className="sw-rays" />
          <img src={sunrays} alt="" className="sw-rays sw-rays-b" />
          <span className="sw-sun-core" />
        </div>
      )}
      {bits.map((b, i) => (
        <span key={i} className="sw-col" style={{ left: b.left, animationDelay: `${b.delay.toFixed(2)}s`, animationDuration: `${b.dur.toFixed(2)}s` }}>
          <span
            className="sw-flake"
            style={{ animationDelay: `${(b.delay / 3).toFixed(2)}s`, animationDuration: `${b.sway.toFixed(2)}s`, ["--sw-s" as string]: b.size } as React.CSSProperties}
          />
        </span>
      ))}
      {glints.map((i) => (
        <span
          key={i}
          className="sw-glint"
          style={
            {
              left: `${Math.round(r(i, 12.9898) * 100)}%`,
              top: `${12 + Math.round(r(i, 78.233) * 76)}%`,
              animationDelay: `${(-r(i, 39.425) * 6).toFixed(2)}s`,
              animationDuration: `${(3 + r(i, 93.989) * 3).toFixed(2)}s`,
              ["--sw-s" as string]: 0.7 + r(i, 17.17) * 0.7,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
