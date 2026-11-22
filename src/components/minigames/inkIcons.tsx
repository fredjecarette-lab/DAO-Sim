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

/** Garden plot drawings: a weed to pull, cracked dry soil, glowing spirit fruit, a tended sprout. */
export const PlotArt: React.FC<{ need: "weed" | "dry" | "ripe" | "done" }> = ({ need }) => {
  // Painted sprites (src/art/gemini/minigames/garden/<need>.webp) win over the drawn glyphs.
  const painted = artFor("minigames/garden", need);
  if (painted) return <img decoding="async" src={painted} alt="" aria-hidden="true" draggable={false} width={60} height={60} className="h-[60px] w-[60px] object-contain" />;
  if (need === "weed")
    return (
      <svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true">
        <path d="M24 42 V22" stroke="#6f8f4c" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M24 30 C14 28 10 20 8 12 C16 14 22 20 24 30 Z" fill="#4e6b34" />
        <path d="M24 26 C32 22 38 16 40 8 C32 10 26 16 24 26 Z" fill="#5d7d3d" />
        <path d="M24 36 C18 36 13 33 10 28 C16 28 21 31 24 36 Z" fill="#3f5a2a" />
        <path d="M24 36 L20 40 M24 36 L28 40" stroke="#6f8f4c" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  if (need === "dry")
    return (
      <svg viewBox="0 0 48 48" width="54" height="54" aria-hidden="true">
        <ellipse cx="24" cy="30" rx="18" ry="9" fill="#5a3f24" />
        <path d="M10 30 L18 27 L22 32 L29 26 L36 31 M18 27 L17 22 M29 26 L31 21" stroke="#2c1d10" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <path d="M15 12 q-3 5 0 7 q3 -2 0 -7 Z" fill="#7fb6d8" opacity=".85" />
        <path d="M33 10 q-2.5 4 0 6 q2.5 -2 0 -6 Z" fill="#7fb6d8" opacity=".6" />
      </svg>
    );
  if (need === "ripe")
    return (
      <svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true" className="overflow-visible">
        <style>{`.mg-glint{animation:mgGlint 1.1s ease-in-out infinite;transform-origin:center;transform-box:fill-box}@keyframes mgGlint{0%,100%{opacity:.4;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}@media (prefers-reduced-motion: reduce){.mg-glint{animation:none}}`}</style>
        <path d="M24 12 V6 M24 8 C28 4 32 5 34 7 C30 9 27 9 24 8" stroke="#6f8f4c" strokeWidth="1.8" fill="#5d7d3d" />
        <circle cx="24" cy="26" r="13" fill="#e8b954" />
        <circle cx="24" cy="26" r="13" fill="url(#mgPeach)" />
        <path d="M24 14 C20 20 20 32 24 38" stroke="#c98a2e" strokeWidth="1.3" fill="none" opacity=".6" />
        <path className="mg-glint" d="M38 10 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 Z" fill="#fff4cf" />
        <defs>
          <radialGradient id="mgPeach" cx=".35" cy=".3" r=".8">
            <stop offset="0" stopColor="#fff1c4" stopOpacity=".9" />
            <stop offset=".5" stopColor="#f0b4a0" stopOpacity=".35" />
            <stop offset="1" stopColor="#c0503c" stopOpacity=".35" />
          </radialGradient>
        </defs>
      </svg>
    );
  return (
    <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true" opacity=".85">
      <ellipse cx="24" cy="36" rx="14" ry="5" fill="#2f4a33" />
      <path d="M24 36 V24" stroke="#7fbf8a" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 26 C18 26 15 22 14 18 C19 18 23 21 24 26 Z M24 24 C29 23 32 19 33 15 C28 16 25 19 24 24 Z" fill="#6fae7a" />
    </svg>
  );
};
