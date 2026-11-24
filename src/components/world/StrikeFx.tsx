import React, { useId } from "react";
import type { CombatStyle } from "../../types/martial";

/**
 * The strike itself, drawn per fighting style (transform/opacity animations only):
 *  blade        a brushed crescent arc with a pale edge and a few flung ink drops
 *  flyingsword  a flying sword with a long tail of sword-light, tip to the right
 *  spellcraft   a radial burst of Qi with talisman rays
 * `color` tints it (crit gold, palm amber…). Animation classes live in index.css (fx-strike-*);
 * the hunting scene (HuntStage) animates these with the Web Animations API instead.
 */
export const StrikeFx: React.FC<{ style?: CombatStyle; color: string; className?: string; size?: number }> = ({
  style = "blade",
  color,
  className,
  size = 56,
}) => {
  // Unique gradient ids: several strikes can be on screen at once.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  if (style === "flyingsword") {
    const g = `fx-streak-${uid}`;
    return (
      <svg viewBox="0 0 120 40" width={size * 1.9} height={size * 0.65} className={className} aria-hidden="true">
        <defs>
          <linearGradient id={g} x1="0" x2="1">
            <stop offset="0" stopColor={color} stopOpacity="0" />
            <stop offset="0.65" stopColor={color} stopOpacity="0.75" />
            <stop offset="1" stopColor="#fffdf5" stopOpacity="1" />
          </linearGradient>
        </defs>
        {/* The tail of sword-light. */}
        <path d="M0 20 L78 15.5 L84 20 L78 24.5 Z" fill={`url(#${g})`} />
        <path d="M14 13 L70 16" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.45" />
        <path d="M18 27 L70 24" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.4" />
        {/* The sword: hilt, guard, blade. */}
        <path d="M74 18.6 L84 18.6 L84 21.4 L74 21.4 Z" fill="#3a2c1c" />
        <path d="M84 14.5 L87 14.5 L87 25.5 L84 25.5 Z" fill="#c9a24e" />
        <path d="M87 17.6 L114 19 L119 20 L114 21 L87 22.4 Z" fill="#fffdf5" stroke="#2a2c33" strokeWidth="0.6" strokeLinejoin="round" />
        <path d="M89 20 L114 20" stroke={color} strokeWidth="0.8" opacity="0.7" />
      </svg>
    );
  }
  if (style === "spellcraft") {
    const g = `fx-qi-${uid}`;
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
        <defs>
          <radialGradient id={g}>
            <stop offset="0" stopColor="#fffdf5" stopOpacity="1" />
            <stop offset="0.35" stopColor={color} stopOpacity="0.7" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="32" cy="32" r="26" fill={`url(#${g})`} />
        <circle cx="32" cy="32" r="22" fill="none" stroke={color} strokeWidth="2.6" opacity="0.85" />
        <circle cx="32" cy="32" r="28" fill="none" stroke={color} strokeWidth="1" strokeDasharray="3 5" opacity="0.6" />
        <circle cx="32" cy="32" r="5" fill="#fffdf5" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={32 + Math.cos(a) * 13}
              y1={32 + Math.sin(a) * 13}
              x2={32 + Math.cos(a) * (i % 2 ? 26 : 31)}
              y2={32 + Math.sin(a) * (i % 2 ? 26 : 31)}
              stroke={i % 2 ? "#fffdf5" : color}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          );
        })}
        {/* Four talisman slips flung outward. */}
        {[0.6, 2.2, 3.8, 5.4].map((a, i) => (
          <rect
            key={i}
            x={32 + Math.cos(a) * 20 - 1.6}
            y={32 + Math.sin(a) * 20 - 3}
            width="3.2"
            height="6"
            rx="0.6"
            fill="#f3e2b0"
            stroke={color}
            strokeWidth="0.6"
            transform={`rotate(${(a * 180) / Math.PI + 90} ${32 + Math.cos(a) * 20} ${32 + Math.sin(a) * 20})`}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} className={className} aria-hidden="true">
      {/* A fainter echo of the arc, then the crescent, then its pale cutting edge. */}
      <path d="M8 58 C 18 30, 36 14, 60 8 C 44 20, 28 36, 13 58 Z" fill={color} opacity="0.3" transform="translate(-4 3)" />
      <path d="M8 56 C 18 26, 38 12, 61 7 C 46 21, 30 36, 15 57 Z" fill={color} opacity="0.95" />
      <path d="M14 52 C 24 28, 40 16, 56 11" stroke="#fffdf5" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.95" />
      <circle cx="54" cy="20" r="1.8" fill={color} opacity="0.85" />
      <circle cx="49" cy="26" r="1.1" fill={color} opacity="0.7" />
      <circle cx="60" cy="15" r="1.2" fill={color} opacity="0.75" />
    </svg>
  );
};

/** The animation class that suits each style's shape (see index.css). */
export const strikeAnimClass = (style?: CombatStyle) =>
  style === "flyingsword" ? "fx-strike-streak" : style === "spellcraft" ? "fx-strike-burst" : "anim-slash-arc";
