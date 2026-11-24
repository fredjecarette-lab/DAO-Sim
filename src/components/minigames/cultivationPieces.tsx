// Shared ink-and-gold pieces for the cultivation minigames (cultivate, breath, comprehend, build):
// a gold ink burst for hits, a vermilion flash for misses, a shake, and a scaled meter.
// Transform/opacity animations only; nothing loops or bursts under prefers-reduced-motion.

import React from "react";

const CSS = `
.cv-burst { position: absolute; width: 0; height: 0; pointer-events: none; z-index: 3; }
.cv-burst > i { position: absolute; left: 0; top: 0; display: block; }
.cv-burst .cv-ring {
  width: var(--s); height: var(--s); margin: calc(var(--s) / -2) 0 0 calc(var(--s) / -2);
  border-radius: 9999px; border: 2.5px solid var(--c); box-shadow: 0 0 16px var(--g), inset 0 0 12px var(--g);
  animation: cvRing 720ms cubic-bezier(.16, 1, .3, 1) both;
}
.cv-burst .cv-wash {
  width: var(--s); height: var(--s); margin: calc(var(--s) / -2) 0 0 calc(var(--s) / -2);
  border-radius: 9999px; background: radial-gradient(circle, var(--g) 0%, transparent 68%);
  animation: cvWash 620ms cubic-bezier(.16, 1, .3, 1) both;
}
.cv-burst .cv-dot {
  width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 9999px; background: var(--c);
  box-shadow: 0 0 6px var(--g);
  animation: cvDot 680ms cubic-bezier(.16, 1, .3, 1) both;
}
.cv-burst .cv-dot:nth-child(even) { width: 4px; height: 4px; margin: -2px 0 0 -2px; animation-duration: 560ms; }
.cv-burst[data-tone="gold"] { --c: #ecc66e; --g: rgba(232, 185, 84, .68); }
.cv-burst[data-tone="vermilion"] { --c: #d66054; --g: rgba(184, 69, 60, .62); }
@keyframes cvRing { 0% { opacity: 1; transform: scale(.25); } 45% { opacity: .85; } 100% { opacity: 0; transform: scale(1.25); } }
@keyframes cvWash { 0% { opacity: .9; transform: scale(.4); } 100% { opacity: 0; transform: scale(1.1); } }
@keyframes cvDot {
  0% { opacity: 1; transform: rotate(var(--r)) translateX(4px) scale(1.2); }
  100% { opacity: 0; transform: rotate(var(--r)) translateX(var(--d)) scale(.4); }
}
.cv-shake { animation: cvShake 380ms cubic-bezier(.36, .07, .19, .97) both; }
@keyframes cvShake {
  10%, 90% { transform: translateX(-1px); }
  20%, 80% { transform: translateX(2px); }
  30%, 50%, 70% { transform: translateX(-3px); }
  40%, 60% { transform: translateX(3px); }
}
.cv-meter-fill { width: 100%; transform-origin: 0 50%; transition: opacity 300ms ease; will-change: transform; }
@media (prefers-reduced-motion: reduce) {
  .cv-burst { display: none; }
  .cv-shake { animation: none; }
}
`;

/** The shared styles; render once per game. */
export const CultivationStyles: React.FC = () => <style>{CSS}</style>;

/**
 * A short ink burst at (x, y) inside a positioned parent: a ring, a soft wash and a few droplets.
 * Give it a new `key` to play it again.
 */
export const InkBurst: React.FC<{
  x: number | string;
  y: number | string;
  tone?: "gold" | "vermilion";
  size?: number;
  drops?: number;
}> = ({ x, y, tone = "gold", size = 56, drops = 8 }) => (
  <span aria-hidden="true" className="cv-burst" data-tone={tone} style={{ left: x, top: y, ["--s" as string]: `${size}px` }}>
    <i className="cv-wash" />
    <i className="cv-ring" />
    {tone === "gold" &&
      Array.from({ length: drops }, (_, k) => (
        <i
          key={k}
          className="cv-dot"
          style={{ ["--r" as string]: `${(360 / drops) * k + 12}deg`, ["--d" as string]: `${size * (k % 2 ? 0.42 : 0.6)}px` }}
        />
      ))}
  </span>
);

/** A .mg-meter whose fill scales (transform) instead of changing width, for bars that move every frame. */
export const ScaleMeter: React.FC<{ value: number; tone?: "jade" | "fire"; className?: string }> = ({ value, tone, className }) => (
  <div className={`mg-meter ${className ?? ""}`} aria-hidden="true">
    <div
      className="mg-meter-fill cv-meter-fill"
      data-tone={tone}
      style={{ transform: `scaleX(${Math.max(0, Math.min(1, value))})`, transition: "none" }}
    />
  </div>
);
