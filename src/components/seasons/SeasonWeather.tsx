import React from "react";
import { currentSeason, type Season } from "../../game/seasons";

/**
 * The season over a scene (the Spirit Garden, the Abode, the season's paintings): snow in winter, cherry blossom
 * petals in spring, sun rays with drifting motes in summer, small leaves in autumn, and a faint wash of the season's
 * light. HTML on its own layer, transform and opacity only (index.css .sw-*), so it never redraws the painting beneath.
 * A falling bit rides a full-height column (.sw-col, which falls the scene's own height) and sways and tumbles inside it.
 */
export const SeasonWeather: React.FC<{ season?: Season; count?: number; className?: string }> = ({ season = currentSeason(), count = 12, className = "" }) => {
  // A fixed scatter (no Math.random, so it doesn't jump on a re-render).
  const r = (i: number, n: number) => ((Math.sin((i + 1) * n) * 10000) % 1 + 1) % 1;
  const summer = season === "summer";
  const bits = Array.from({ length: summer ? Math.max(4, Math.round(count * 0.6)) : count }, (_, i) => ({
    left: `${Math.round(r(i, 12.9898) * 100)}%`,
    top: `${25 + Math.round(r(i, 78.233) * 65)}%`,
    delay: -(r(i, 39.425) * 12),
    dur: (season === "winter" ? 9 : summer ? 7 : 10) + r(i, 93.989) * 5,
    sway: 2.6 + r(i, 51.17) * 2,
    size: 0.7 + r(i, 17.17) * 0.6,
  }));
  const rays = summer ? [{ left: "22%", w: "14%", d: 0 }, { left: "42%", w: "8%", d: -2.5 }, { left: "58%", w: "18%", d: -5 }, { left: "84%", w: "10%", d: -7.5 }] : [];
  return (
    <div aria-hidden="true" className={`sw-layer sw-${season} pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="sw-wash absolute inset-0" />
      {rays.map((ray, i) => (
        <span key={`r${i}`} className="sw-sunray" style={{ left: ray.left, width: ray.w, animationDelay: `${ray.d}s` }} />
      ))}
      {bits.map((b, i) =>
        summer ? (
          <span
            key={i}
            className="sw-glint"
            style={{ left: b.left, top: b.top, animationDelay: `${b.delay.toFixed(2)}s`, animationDuration: `${b.dur.toFixed(2)}s`, ["--sw-s" as string]: b.size } as React.CSSProperties}
          />
        ) : (
          <span key={i} className="sw-col" style={{ left: b.left, animationDelay: `${b.delay.toFixed(2)}s`, animationDuration: `${b.dur.toFixed(2)}s` }}>
            <span
              className="sw-flake"
              style={{ animationDelay: `${(b.delay / 3).toFixed(2)}s`, animationDuration: `${b.sway.toFixed(2)}s`, ["--sw-s" as string]: b.size } as React.CSSProperties}
            />
          </span>
        ),
      )}
    </div>
  );
};
