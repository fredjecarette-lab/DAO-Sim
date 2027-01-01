// Ink-and-gold drawings for the minigames (no emoji): the alchemy cauldron, garden plots and
// ingredient tiles. Everything animates with transform/opacity only, so it stays smooth on phones.

import React from "react";
import { artFor } from "../../data/artRegistry";
import { ItemIcon } from "../ui";
import type { CraftIngredient } from "./types";

const GOLD = "#d9b465";
const INK = "#e9e3d4";

/** A bronze ding (three-legged cauldron) with rising steam; the rim glows on good / bad drops. */
export const Cauldron: React.FC<{ flash: "good" | "bad" | null; size?: number }> = ({ flash, size = 150 }) => {
  const glow = flash === "good" ? "#4fd19c" : flash === "bad" ? "#e0566a" : GOLD;
  return (
    <svg viewBox="0 0 160 130" width={size} height={size * 0.81} aria-hidden="true" className="overflow-visible">
      <style>{`
        .mg-steam { animation: mgSteam 2.6s ease-in-out infinite; transform-origin: center bottom; transform-box: fill-box; }
        .mg-steam.b { animation-delay: .9s } .mg-steam.c { animation-delay: 1.7s }
        @keyframes mgSteam { 0% { opacity: 0; transform: translateY(8px) scaleY(.6) } 30% { opacity: .55 } 100% { opacity: 0; transform: translateY(-26px) scaleY(1.15) } }
        @media (prefers-reduced-motion: reduce) { .mg-steam { animation: none; opacity: .35 } }
      `}</style>
      {/* steam */}
      <path className="mg-steam" d="M62 30 C56 22 68 16 62 6" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path className="mg-steam b" d="M80 28 C74 18 88 12 80 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path className="mg-steam c" d="M98 30 C92 22 104 16 98 6" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* handles */}
      <path d="M38 40 C30 40 28 28 38 26" stroke={GOLD} strokeWidth="4" fill="none" />
      <path d="M122 40 C130 40 132 28 122 26" stroke={GOLD} strokeWidth="4" fill="none" />
      {/* legs */}
      <path d="M52 100 L44 126 M80 104 L80 128 M108 100 L116 126" stroke="#8a6a2e" strokeWidth="6" strokeLinecap="round" />
      {/* body */}
      <path d="M30 40 H130 C130 86 112 106 80 106 C48 106 30 86 30 40 Z" fill="#2a2620" stroke={GOLD} strokeWidth="2.5" />
      {/* taotie band */}
      <path d="M38 56 H122" stroke={GOLD} strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="6 4" />
      {/* leiwen (thunder fret) band, as on old bronzes */}
      <path
        d="M42 70 h6 v-6 h-3 v3 M54 70 h6 v-6 h-3 v3 M66 70 h6 v-6 h-3 v3 M78 70 h6 v-6 h-3 v3 M90 70 h6 v-6 h-3 v3 M102 70 h6 v-6 h-3 v3 M114 70 h4"
        stroke={GOLD}
        strokeOpacity=".55"
        strokeWidth="1.3"
        fill="none"
        strokeLinejoin="round"
      />
      {/* rim (glows) */}
      <ellipse cx="80" cy="40" rx="51" ry="8" fill="#141210" stroke={glow} strokeWidth="3" style={{ transition: "stroke .2s" }} />
      <ellipse cx="80" cy="40" rx="42" ry="4.5" fill={flash === "bad" ? "#5a1c24" : "#3e5b3f"} opacity=".8" style={{ transition: "fill .2s" }} />
    </svg>
  );
};

/** An ingredient: its real item art when it has one, otherwise an ink glyph. */
export const IngredientIcon: React.FC<{ ing: CraftIngredient; size?: number }> = ({ ing, size = 36 }) =>
  ing.art ? (
    <ItemIcon kind={ing.art.kind} itemKey={ing.art.key} size={size} className="border-gold/40" />
  ) : (
    <span
      className="grid shrink-0 place-items-center rounded-lg border border-gold/40 bg-[radial-gradient(circle_at_50%_40%,#3a352c,#211e19)] font-seal leading-none text-[#efe4c8]"
      style={{ width: size, height: size, fontSize: Math.round(size * 0.52) }}
    >
      {ing.icon}
    </span>
  );
