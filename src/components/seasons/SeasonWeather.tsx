import React from "react";
import { currentSeason, type Season } from "../../game/seasons";

/**
 * The season over a scene (the Spirit Garden, the Abode): snow in winter, blossom in spring, fireflies in summer,
 * leaves in autumn, and a faint wash of the season's light. HTML on its own layer, transform and opacity only
 * (index.css .sw-*), so it never redraws the painting beneath.
 */
export const SeasonWeather: React.FC<{ season?: Season; count?: number; className?: string }> = ({ season = currentSeason(), count = 12, className = "" }) => {
  const bits = Array.from({ length: count }, (_, i) => {
    // A fixed scatter (no Math.random, so it doesn't jump on a re-render).
    const r = (n: number) => ((Math.sin((i + 1) * n) * 10000) % 1 + 1) % 1;
    return {
      left: `${Math.round(r(12.9898) * 100)}%`,
      top: season === "summer" ? `${20 + Math.round(r(78.233) * 70)}%` : undefined,
      delay: `${-(r(39.425) * 9).toFixed(2)}s`,
      dur: `${(season === "summer" ? 5 : season === "winter" ? 8 : 7) + r(93.989) * 4}s`,
      size: 0.7 + r(17.17) * 0.6,
    };
  });
  return (
    <div aria-hidden="true" className={`sw-layer sw-${season} pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="sw-wash absolute inset-0" />
      {bits.map((b, i) => (
        <span
          key={i}
          className="sw-bit"
          style={{ left: b.left, top: b.top, animationDelay: b.delay, animationDuration: b.dur, ["--sw-s" as string]: b.size } as React.CSSProperties}
        />
      ))}
    </div>
  );
};
