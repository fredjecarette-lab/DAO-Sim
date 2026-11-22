import React from "react";
import type { CombatStyle } from "../../types/martial";

/**
 * The strike itself, drawn per fighting style (transform/opacity animations only):
 *  blade        a brushed crescent arc
 *  flyingsword  a long streak of sword-light crossing the gap
 *  spellcraft   a radial burst of Qi with talisman rays
 * `color` tints it (crit gold, palm amber…). Animation classes live in index.css (fx-strike-*).
 */
export const StrikeFx: React.FC<{ style?: CombatStyle; color: string; className?: string; size?: number }> = ({
  style = "blade",
  color,
  className,
  size = 56,
}) => {
  if (style === "flyingsword") {
    return (
      <svg viewBox="0 0 120 40" width={size * 1.9} height={size * 0.65} className={className} aria-hidden="true">
        <defs>
          <linearGradient id="fx-streak" x1="0" x2="1">
            <stop offset="0" stopColor={color} stopOpacity="0" />
            <stop offset="0.7" stopColor={color} stopOpacity="0.85" />
            <stop offset="1" stopColor="#fffdf5" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d="M2 21 L100 17 L118 20 L100 23 Z" fill="url(#fx-streak)" />
        <path d="M30 20 L112 20" stroke="#fffdf5" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
        <circle cx="114" cy="20" r="3.2" fill="#fffdf5" />
      </svg>
    );
  }
  if (style === "spellcraft") {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="none" stroke={color} strokeWidth="3" opacity="0.85" />
        <circle cx="32" cy="32" r="12" fill={color} opacity="0.35" />
        <circle cx="32" cy="32" r="5" fill="#fffdf5" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={32 + Math.cos(a) * 14}
              y1={32 + Math.sin(a) * 14}
              x2={32 + Math.cos(a) * 29}
              y2={32 + Math.sin(a) * 29}
              stroke={i % 2 ? "#fffdf5" : color}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      <path d="M12 50 C 24 18, 42 14, 54 12 C 44 26, 30 36, 16 54 Z" fill={color} opacity="0.92" />
      <path d="M18 48 C 28 24, 40 20, 50 18" stroke="#fcfbf8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
};

/** The animation class that suits each style's shape (see index.css). */
export const strikeAnimClass = (style?: CombatStyle) =>
  style === "flyingsword" ? "fx-strike-streak" : style === "spellcraft" ? "fx-strike-burst" : "anim-slash-arc";
