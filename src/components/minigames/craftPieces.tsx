// Ink-and-bronze pieces for the crafting and garden minigames (CauldronGame, GardenGame):
// the bronze ding, its splash / steam effects, ingredient art, and the garden's soil beds.
// Every animation is transform / opacity only, and none of it loops or bursts under
// prefers-reduced-motion.

import React, { useState } from "react";
import { resolveItemArt } from "../ui";
import type { CraftIngredient } from "./types";

const EASE = "cubic-bezier(.16,1,.3,1)";

/* ------------------------------------------------------------------ */
/* Cauldron                                                            */
/* ------------------------------------------------------------------ */

/** Where the mouth of the drawn cauldron sits, as fractions of its box (x, y = centre; w = width). */
export const DRAWN_MOUTH = { x: 0.5, y: 0.28, w: 0.575 };

export const CRAFT_CSS = `
.cg-recipe { display: flex; justify-content: center; align-items: flex-start; gap: 4px; }
.cg-step { position: relative; display: flex; width: 74px; flex-direction: column; align-items: center; gap: 12px; }
.cg-step + .cg-step::before {
  content: ""; position: absolute; top: 23px; right: calc(50% + 27px); width: 28px; height: 1px;
  background: linear-gradient(90deg, rgba(226,184,92,0), rgba(226,184,92,.55), rgba(226,184,92,0));
}
.cg-medal {
  position: relative; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 9999px;
  background: radial-gradient(circle at 50% 38%, rgba(58,52,42,.92), rgba(20,19,22,.92) 72%);
  box-shadow: inset 0 0 0 1px rgba(217,180,101,.3), 0 3px 10px rgba(0,0,0,.45);
  transition: transform 320ms ${EASE}, box-shadow 260ms ease, opacity 260ms ease;
}
.cg-medal::after {
  content: ""; position: absolute; inset: -5px; border-radius: inherit; pointer-events: none;
  box-shadow: 0 0 0 1.5px rgba(236,198,110,.75), 0 0 16px rgba(232,185,84,.4); opacity: 0;
}
.cg-step[data-state="now"] .cg-medal { transform: scale(1.08); box-shadow: inset 0 0 0 1.5px rgba(236,198,110,.95), 0 3px 12px rgba(0,0,0,.5); }
.cg-step[data-state="now"] .cg-medal::after { animation: cgBreath 1.4s ease-in-out infinite; }
.cg-step[data-state="done"] .cg-medal { box-shadow: inset 0 0 0 1.5px rgba(226,184,92,.9), 0 0 14px rgba(232,185,84,.32); }
.cg-step[data-state="done"] .cg-medal > :first-child { opacity: .45; }
.cg-step[data-state="todo"] .cg-medal { opacity: .72; }
.cg-num {
  position: absolute; left: -3px; top: -3px; display: grid; place-items: center; width: 18px; height: 18px;
  border-radius: 9999px; font-size: 10px; font-weight: 700; line-height: 1; color: #1a1712;
  background: radial-gradient(circle at 40% 35%, #f3d98f, #c9963f); box-shadow: 0 1px 3px rgba(0,0,0,.6);
}
.cg-step[data-state="todo"] .cg-num { color: #ece6d6; background: #2a2620; box-shadow: inset 0 0 0 1px rgba(217,180,101,.45); }
.cg-check { animation: cgPop 420ms ${EASE} both; }
.cg-step-name {
  max-width: 74px; text-align: center; font-size: 10.5px; line-height: 1.25; color: #d9d2bf;
  text-shadow: 0 1px 2px rgba(0,0,0,.9); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.cg-step[data-state="now"] .cg-step-name { color: #f3dc9c; }
.cg-step[data-state="done"] .cg-step-name { color: #a99f86; }

.cg-tray { display: grid; gap: 8px; padding: 10px; }
.cg-tile { display: flex; min-height: 80px; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 8px 4px; }
.cg-tile-name { font-size: 11px; line-height: 1.25; color: #e3dccb; text-align: center; }
.cg-tile:disabled { opacity: 1; }
.cg-tile:disabled > * { opacity: .18; transition: opacity 320ms ease; }
.cg-tile:disabled { box-shadow: inset 0 0 0 1px rgba(217,180,101,.12); }
.cg-tile[data-lift] > * { opacity: .28; }
.cg-tile[data-state="bad"] { animation: cgShake 380ms cubic-bezier(.36,.07,.19,.97) both; }

.cg-art { object-fit: contain; filter: drop-shadow(0 2px 3px rgba(0,0,0,.65)); pointer-events: none; user-select: none; -webkit-user-drag: none; }
.cg-glyph {
  display: grid; place-items: center; border-radius: 9999px; font-family: var(--font-seal, serif); line-height: 1;
  color: #ecc66e; text-shadow: 0 1px 2px rgba(0,0,0,.85);
  background: radial-gradient(circle at 50% 45%, rgba(236,230,214,.12), rgba(236,230,214,0) 68%);
}

.cg-ghost { filter: drop-shadow(0 8px 10px rgba(0,0,0,.55)); transform: translate(-50%, -50%) rotate(-6deg) scale(1.08); }

/* The target: drawn ding or the painted one */

.cg-target[data-shake] .cg-body { animation: cgShake 420ms cubic-bezier(.36,.07,.19,.97) both; }
.cg-origin { position: absolute; width: 0; height: 0; pointer-events: none; }
.cg-glow {
  position: absolute; width: calc(var(--mw) * 1.5); height: calc(var(--mw) * .62);
  margin-left: calc(var(--mw) * -.75); margin-top: calc(var(--mw) * -.31); border-radius: 9999px;
  background: radial-gradient(closest-side, rgba(236,198,110,.62), rgba(236,198,110,.18) 55%, rgba(236,198,110,0));
  opacity: 0; transition: opacity 260ms ease;
}
.cg-target[data-painted] .cg-glow { animation: cgIdle 2.6s ease-in-out infinite; }
.cg-target[data-hover] .cg-glow { animation: none; opacity: 1; }
.cg-ring {
  position: absolute; width: calc(var(--mw) * 1.1); height: calc(var(--mw) * .3);
  margin-left: calc(var(--mw) * -.55); margin-top: calc(var(--mw) * -.15); border-radius: 50%;
  border: 1.5px solid rgba(236,198,110,.95); opacity: 0;
  animation: cgRipple 760ms ${EASE} both;
}
.cg-ring.b { animation-delay: 120ms; border-width: 1px; }
.cg-flare {
  position: absolute; width: calc(var(--mw) * 1.6); height: calc(var(--mw) * 1.1);
  margin-left: calc(var(--mw) * -.8); margin-top: calc(var(--mw) * -.75); border-radius: 9999px;
  background: radial-gradient(closest-side, rgba(243,220,156,.75), rgba(232,185,84,.25) 50%, rgba(232,185,84,0));
  opacity: 0; animation: cgFlare 640ms ease-out both;
}
.cg-flare[data-tone="bad"] { background: radial-gradient(closest-side, rgba(214,96,84,.8), rgba(184,69,60,.3) 50%, rgba(184,69,60,0)); }
.cg-drop {
  position: absolute; width: 7px; height: 7px; margin: -3.5px 0 0 -3.5px; border-radius: 9999px;
  background: radial-gradient(circle at 40% 35%, #fff3cf, #ecc66e 55%, #b88a35); opacity: 0;
  animation: cgDrop 680ms cubic-bezier(.2,.75,.45,1) both;
}
.cg-puff {
  position: absolute; width: calc(var(--mw) * .62); height: calc(var(--mw) * .62);
  margin-left: calc(var(--mw) * -.31); margin-top: calc(var(--mw) * -.4); border-radius: 9999px;
  background: radial-gradient(closest-side, rgba(236,230,214,.55), rgba(236,230,214,0)); opacity: 0;
  animation: cgPuff 1100ms ${EASE} both;
}
.cg-puff[data-tone="bad"] { background: radial-gradient(closest-side, rgba(214,96,84,.6), rgba(70,30,26,.35) 55%, rgba(30,20,18,0)); }
.cg-fly-x { position: absolute; animation: cgFlyX 460ms cubic-bezier(.35,.55,.45,1) both; }
.cg-fly-y { animation: cgFlyY 460ms linear both; }

@keyframes cgBreath { 0%, 100% { opacity: .35; transform: scale(.98); } 50% { opacity: 1; transform: scale(1.04); } }
@keyframes cgIdle { 0%, 100% { opacity: .28; } 50% { opacity: .55; } }
@keyframes cgPop { from { opacity: 0; transform: scale(.4); } to { opacity: 1; transform: scale(1); } }
@keyframes cgShake {
  0%, 100% { transform: translateX(0); } 20% { transform: translateX(-6px); } 40% { transform: translateX(5px); }
  60% { transform: translateX(-3px); } 80% { transform: translateX(2px); }
}
@keyframes cgRipple { 0% { opacity: .95; transform: scale(.2); } 100% { opacity: 0; transform: scale(1.35); } }
@keyframes cgFlare { 0% { opacity: 0; transform: scale(.6); } 25% { opacity: 1; } 100% { opacity: 0; transform: scale(1.15); } }
@keyframes cgDrop {
  0% { opacity: 1; transform: translate(0, 0) scale(.5); }
  45% { opacity: 1; transform: translate(calc(var(--dx) * .6), var(--dy)) scale(1); }
  100% { opacity: 0; transform: translate(var(--dx), calc(var(--dy) * .1 + 12px)) scale(.45); }
}
@keyframes cgPuff {
  0% { opacity: 0; transform: translate(0, 0) scale(.35); }
  22% { opacity: .9; }
  100% { opacity: 0; transform: translate(var(--sx), calc(var(--mw) * -.95)) scale(1.5); }
}
@keyframes cgFlyX { from { transform: translateX(var(--fx)); } to { transform: translateX(0); } }
@keyframes cgFlyY {
  0% { transform: translateY(var(--fy)) scale(1); opacity: 1; animation-timing-function: cubic-bezier(.2,.7,.4,1); }
  42% { transform: translateY(var(--peak)) scale(.92); animation-timing-function: cubic-bezier(.6,0,.85,.4); }
  86% { transform: translateY(-2px) scale(.55); opacity: 1; }
  100% { transform: translateY(8px) scale(.32); opacity: 0; }
}

/* Drawn ding: fire and steam */
.cg-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: cgFlicker 900ms ease-in-out infinite; }
.cg-flame.b { animation-duration: 1.2s; animation-delay: -.4s; }
.cg-flame.c { animation-duration: 1s; animation-delay: -.7s; }
@keyframes cgFlicker { 0%, 100% { transform: scale(1, 1); opacity: .95; } 35% { transform: scale(.92, 1.12); opacity: 1; } 70% { transform: scale(1.05, .9); opacity: .82; } }
.cg-steam { transform-box: fill-box; transform-origin: 50% 100%; animation: cgSteam 3.2s ease-in-out infinite; opacity: 0; }
.cg-steam.b { animation-delay: 1.1s; } .cg-steam.c { animation-delay: 2.1s; }
@keyframes cgSteam { 0% { opacity: 0; transform: translateY(10px) scale(.7, .6); } 30% { opacity: .5; } 100% { opacity: 0; transform: translateY(-30px) scale(1.1, 1.2); } }

@media (prefers-reduced-motion: reduce) {
  .cg-step[data-state="now"] .cg-medal::after { animation: none; opacity: .8; }
  .cg-target[data-painted] .cg-glow { animation: none; opacity: .35; }
  .cg-ring, .cg-flare, .cg-drop, .cg-puff, .cg-fly-x, .cg-fly-y, .cg-check { animation: none; opacity: 0; }
  .cg-check { opacity: 1; }
  .cg-tile[data-state="bad"], .cg-target[data-shake] .cg-body { animation: none; }
  .cg-flame { animation: none; }
  .cg-steam { animation: none; opacity: .3; }
  .cg-medal { transition: none; }
}
`;

/** A bronze ding on a small fire, in ink and gold, after the one in the alchemy hall painting. */
export const BronzeCauldron: React.FC<{ width?: number; fire?: boolean }> = ({ width = 160, fire = true }) => (
  <svg viewBox="0 0 160 150" width={width} height={(width * 150) / 160} aria-hidden="true" className="cg-body block overflow-visible">
    <defs>
      <linearGradient id="cgBronze" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#332c22" />
        <stop offset=".28" stopColor="#26211a" />
        <stop offset=".7" stopColor="#17140f" />
        <stop offset="1" stopColor="#0e0c0a" />
      </linearGradient>
      <linearGradient id="cgLeg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2c261d" />
        <stop offset="1" stopColor="#100e0b" />
      </linearGradient>
      <radialGradient id="cgBrew" cx=".42" cy=".4" r=".7">
        <stop offset="0" stopColor="#6d5a2c" />
        <stop offset=".55" stopColor="#2d2a1d" />
        <stop offset="1" stopColor="#14130f" />
      </radialGradient>
      <radialGradient id="cgFireGlow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stopColor="#f0a24a" stopOpacity=".55" />
        <stop offset="1" stopColor="#b8453c" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="cgFlameFill" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#b8453c" stopOpacity=".9" />
        <stop offset=".55" stopColor="#e2a04e" stopOpacity=".85" />
        <stop offset="1" stopColor="#f3dc9c" stopOpacity=".2" />
      </linearGradient>
    </defs>

    {/* steam */}
    <g fill="none" stroke="#ece6d6" strokeWidth="2.2" strokeLinecap="round">
      <path className="cg-steam" d="M64 30 C58 22 70 16 64 6" />
      <path className="cg-steam b" d="M82 28 C76 18 90 12 82 0" />
      <path className="cg-steam c" d="M98 30 C92 22 104 16 98 6" />
    </g>

    {/* fire glow on the floor */}
    {fire && <ellipse cx="80" cy="138" rx="46" ry="12" fill="url(#cgFireGlow)" />}

    {/* legs (back one first) */}
    <path d="M77 104 C76 118 76 128 80 140 C84 128 84 118 83 104 Z" fill="url(#cgLeg)" stroke="#0d0c0a" strokeWidth="1.6" />
    {fire && (
      <g>
        <path className="cg-flame" d="M66 140 C62 132 68 126 68 118 C74 126 76 132 72 140 Z" fill="url(#cgFlameFill)" />
        <path className="cg-flame b" d="M86 140 C82 130 90 122 92 114 C96 124 98 132 94 140 Z" fill="url(#cgFlameFill)" />
        <path className="cg-flame c" d="M75 141 C71 130 79 122 80 112 C86 122 88 132 84 141 Z" fill="url(#cgFlameFill)" opacity=".9" />
      </g>
    )}
    <path d="M46 92 C42 108 40 124 44 138 C50 130 54 112 58 98 Z" fill="url(#cgLeg)" stroke="#0d0c0a" strokeWidth="1.6" />
    <path d="M114 92 C118 108 120 124 116 138 C110 130 106 112 102 98 Z" fill="url(#cgLeg)" stroke="#0d0c0a" strokeWidth="1.6" />

    {/* upright handles */}
    <g fill="none" strokeLinejoin="round">
      <path d="M38 44 V20 H48 V40" stroke="#0d0c0a" strokeWidth="7" />
      <path d="M38 44 V20 H48 V40" stroke="#3a3124" strokeWidth="4.2" />
      <path d="M38.5 42 V21" stroke="#e2b85c" strokeOpacity=".55" strokeWidth="1" />
      <path d="M122 44 V20 H112 V40" stroke="#0d0c0a" strokeWidth="7" />
      <path d="M122 44 V20 H112 V40" stroke="#2a2620" strokeWidth="4.2" />
      <path d="M112.5 40 V21" stroke="#e2b85c" strokeOpacity=".35" strokeWidth="1" />
    </g>

    {/* body */}
    <path d="M32 44 C30 70 38 96 80 104 C122 96 130 70 128 44 Z" fill="url(#cgBronze)" stroke="#0d0c0a" strokeWidth="2.2" />
    {/* rim light on the left flank */}
    <path d="M36 50 C35 70 42 88 60 98" fill="none" stroke="#e2b85c" strokeOpacity=".4" strokeWidth="1.4" strokeLinecap="round" />
    {/* taotie band with leiwen (thunder fret), as on old bronzes */}
    <path d="M35 58 C60 63 100 63 125 58" fill="none" stroke="#e2b85c" strokeOpacity=".38" strokeWidth="1" />
    <path d="M37 74 C60 79 100 79 123 74" fill="none" stroke="#e2b85c" strokeOpacity=".38" strokeWidth="1" />
    <path
      d="M44 70 h5 v-5 h-3 v3 M56 71 h5 v-5 h-3 v3 M68 71.5 h5 v-5 h-3 v3 M80 71.5 h5 v-5 h-3 v3 M92 71 h5 v-5 h-3 v3 M104 70.5 h5 v-5 h-3 v3 M115 69.5 h4"
      stroke="#e2b85c"
      strokeOpacity=".4"
      strokeWidth="1.1"
      fill="none"
      strokeLinejoin="round"
    />
    <circle cx="80" cy="67" r="3.2" fill="none" stroke="#e2b85c" strokeOpacity=".6" strokeWidth="1.1" />

    {/* rim and brew */}
    <ellipse cx="80" cy="43" rx="50" ry="9" fill="#17140f" stroke="#0d0c0a" strokeWidth="2.4" />
    <ellipse cx="80" cy="43" rx="50" ry="9" fill="none" stroke="#e2b85c" strokeOpacity=".55" strokeWidth="1" />
    <ellipse cx="80" cy="43.5" rx="42" ry="5.6" fill="url(#cgBrew)" />
    <path d="M52 42 C62 39 72 39 80 40" fill="none" stroke="#f3dc9c" strokeOpacity=".45" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

/** One drop's visual record: what landed, how, and where it flew from (relative to the mouth). */
export interface CauldronFxEvent {
  n: number;
  kind: "good" | "bad";
  ing: CraftIngredient;
  /** Start of the flight relative to the mouth centre, px (absent: no flight). */
  from?: { x: number; y: number };
}

const DROPS = [
  [-30, -34],
  [-18, -48],
  [-6, -56],
  [8, -52],
  [20, -44],
  [32, -30],
  [-40, -18],
  [42, -16],
];

/** Splash, ripple and steam at the cauldron's mouth (or a vermilion puff for a wrong ingredient). */
export const CauldronFx: React.FC<{ fx: CauldronFxEvent | null }> = ({ fx }) => {
  if (!fx) return null;
  const fly = fx.kind === "good" && fx.from;
  const delay = fly ? 400 : 0;
  const d = (ms: number) => ({ animationDelay: `${delay + ms}ms` });
  return (
    <React.Fragment key={fx.n}>
      {fly && fx.from && (
        <span
          className="cg-fly-x"
          style={{ ["--fx" as string]: `${fx.from.x}px`, left: -23, top: -23 } as React.CSSProperties}
        >
          <span
            className="cg-fly-y block"
            style={{ ["--fy" as string]: `${fx.from.y}px`, ["--peak" as string]: `${Math.min(fx.from.y, 0) - 42}px` } as React.CSSProperties}
          >
            <IngredientArt ing={fx.ing} size={46} />
          </span>
        </span>
      )}
      <span className="cg-flare" data-tone={fx.kind} style={d(0)} />
      {fx.kind === "good" ? (
        <>
          <span className="cg-ring" style={d(0)} />
          <span className="cg-ring b" style={d(0)} />
          {DROPS.map(([x, y], i) => (
            <span
              key={i}
              className="cg-drop"
              style={{ ...d(i * 14), ["--dx" as string]: `${x}px`, ["--dy" as string]: `${y}px` } as React.CSSProperties}
            />
          ))}
          <span className="cg-puff" style={{ ...d(90), ["--sx" as string]: "-14px" } as React.CSSProperties} />
          <span className="cg-puff" style={{ ...d(200), ["--sx" as string]: "12px" } as React.CSSProperties} />
        </>
      ) : (
        <>
          <span className="cg-puff" data-tone="bad" style={{ ...d(0), ["--sx" as string]: "-10px" } as React.CSSProperties} />
          <span className="cg-puff" data-tone="bad" style={{ ...d(110), ["--sx" as string]: "14px" } as React.CSSProperties} />
          <span className="cg-puff" data-tone="bad" style={{ ...d(220), ["--sx" as string]: "0px" } as React.CSSProperties} />
        </>
      )}
    </React.Fragment>
  );
};

/** An ingredient: its real item art (a cut-out painting) when it has one, otherwise a gold ink glyph. */
export const IngredientArt: React.FC<{ ing: CraftIngredient; size: number }> = ({ ing, size }) => {
  const [broken, setBroken] = useState(false);
  const art = ing.art ? resolveItemArt(ing.art.kind, ing.art.key) : {};
  if (art.src && !broken)
    return (
      <img
        src={art.src}
        alt=""
        aria-hidden="true"
        draggable={false}
        decoding="async"
        onError={() => setBroken(true)}
        className="cg-art block shrink-0"
        style={{ width: size, height: size, ...(art.filter ? { filter: `${art.filter} drop-shadow(0 2px 3px rgba(0,0,0,.65))` } : null) }}
      />
    );
  return (
    <span aria-hidden="true" className="cg-glyph shrink-0" style={{ width: size, height: size, fontSize: Math.round(size * 0.6) }}>
      {ing.icon}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/* Garden                                                              */
/* ------------------------------------------------------------------ */

export const GARDEN_CSS = `
.gd-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; padding: 12px; }
.gd-plot { aspect-ratio: 1 / 1; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: 6px; }
.gd-plot::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0;
  transition: opacity 320ms ease;
}
.gd-plot[data-need="dry"]::before { opacity: 1; background: radial-gradient(90% 70% at 50% 85%, rgba(184,122,60,.22), rgba(184,122,60,0) 70%); }
.gd-plot[data-need="ripe"]::before { opacity: 1; background: radial-gradient(80% 70% at 50% 55%, rgba(236,198,110,.26), rgba(236,198,110,0) 70%); }
.gd-plot[data-need="done"]::before { opacity: 1; background: radial-gradient(80% 60% at 50% 80%, rgba(79,165,132,.16), rgba(79,165,132,0) 70%); }
.gd-plot[data-need="done"] { box-shadow: inset 0 0 0 1px rgba(111,196,160,.28), 0 3px 10px rgba(0,0,0,.35); }
.gd-bed { position: absolute; left: 8%; right: 8%; bottom: 20%; height: 26%; pointer-events: none; }
.gd-scene { position: relative; display: grid; place-items: center; width: 68%; aspect-ratio: 1 / 1; margin-bottom: 2px; pointer-events: none; }
.gd-sprite { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 3px 4px rgba(0,0,0,.55)); }
.gd-sprite[data-need="weed"], .gd-sprite[data-need="ripe"] { filter: drop-shadow(0 3px 4px rgba(0,0,0,.55)) brightness(.86); }
.gd-in { animation: gdIn 460ms ${EASE} both; }
.gd-hint { position: relative; min-height: 13px; font-size: 10.5px; line-height: 13px; color: #d9d2bf; text-shadow: 0 1px 2px rgba(0,0,0,.95); pointer-events: none; }
.gd-plot[data-need="ripe"] .gd-hint { color: #f3dc9c; }
.gd-halo {
  position: absolute; inset: 4%; border-radius: 9999px; pointer-events: none;
  background: radial-gradient(closest-side, rgba(243,220,156,.5), rgba(232,185,84,.16) 60%, rgba(232,185,84,0));
  animation: gdHalo 1.2s ease-in-out infinite;
}
.gd-fade {
  position: absolute; inset: -6%; border-radius: 9999px; pointer-events: none;
  box-shadow: inset 0 0 0 1.5px rgba(236,198,110,.8);
  animation: gdFade 1600ms linear both;
}
.gd-glint { position: absolute; width: 12px; height: 12px; pointer-events: none; animation: gdGlint 1.1s ease-in-out infinite; }
.gd-out { position: absolute; inset: 0; pointer-events: none; }
.gd-out-pull { animation: gdPull 560ms cubic-bezier(.3,.6,.4,1) both; }
.gd-out-water { animation: gdSoak 520ms ease-out both; }
.gd-out-catch { animation: gdCatch 620ms ${EASE} both; }
.gd-speck {
  position: absolute; left: 50%; top: 72%; width: 5px; height: 5px; margin: -2.5px; border-radius: 9999px;
  background: #2a2620; box-shadow: 0 0 0 1px rgba(217,180,101,.25); opacity: 0;
  animation: gdSpeck 560ms cubic-bezier(.2,.75,.45,1) both;
}
.gd-ripple {
  position: absolute; left: 14%; right: 14%; top: 60%; height: 22%; border-radius: 50%; pointer-events: none;
  border: 2px solid rgba(206,232,220,.9); opacity: 0; animation: gdRipple 820ms ${EASE} both;
}
.gd-ripple.b { animation-delay: 160ms; border-color: rgba(111,196,160,.7); }
.gd-rain {
  position: absolute; top: 8%; width: 4px; height: 9px; margin-left: -2px; border-radius: 50% 50% 50% 50% / 65% 65% 35% 35%;
  background: linear-gradient(180deg, rgba(220,240,232,.2), rgba(206,232,220,.95)); opacity: 0;
  animation: gdRain 460ms cubic-bezier(.55,0,.9,.5) both;
}
.gd-burst {
  position: absolute; left: 50%; top: 45%; width: 70%; aspect-ratio: 1 / 1; margin-left: -35%; border-radius: 9999px;
  transform: translateY(-50%); pointer-events: none;
}
.gd-burst > span { position: absolute; inset: 0; border-radius: inherit; border: 1.5px solid rgba(236,198,110,.9); opacity: 0; animation: gdRing 700ms ${EASE} both; }
.gd-ray {
  position: absolute; left: 50%; top: 45%; width: 14px; height: 2.5px; margin: -1.25px 0 0 -7px; border-radius: 9999px;
  background: linear-gradient(90deg, rgba(236,198,110,0), #f3dc9c); opacity: 0; animation: gdRay 640ms ${EASE} both;
}
.gd-star { position: absolute; left: 50%; top: 45%; width: 10px; height: 10px; margin: -5px; opacity: 0; animation: gdStar 720ms ${EASE} both; }

@keyframes gdIn { from { opacity: 0; transform: translateY(6px) scale(.72); } to { opacity: 1; transform: none; } }
@keyframes gdHalo { 0%, 100% { opacity: .55; transform: scale(.92); } 50% { opacity: 1; transform: scale(1.06); } }
@keyframes gdFade { 0% { opacity: .9; transform: scale(1); } 100% { opacity: .15; transform: scale(.62); } }
@keyframes gdGlint { 0%, 100% { opacity: .2; transform: scale(.6) rotate(0deg); } 50% { opacity: 1; transform: scale(1.1) rotate(45deg); } }
@keyframes gdPull {
  0% { opacity: 1; transform: none; }
  30% { opacity: 1; transform: translateY(-6px) rotate(-6deg) scale(1.04); }
  100% { opacity: 0; transform: translateY(-42px) rotate(-16deg) scale(.82); }
}
@keyframes gdSoak { 0% { opacity: 1; transform: none; } 100% { opacity: 0; transform: scale(.94); } }
@keyframes gdCatch { 0% { opacity: 1; transform: none; } 35% { opacity: 1; transform: translateY(-8px) scale(1.14); } 100% { opacity: 0; transform: translateY(-34px) scale(.6); } }
@keyframes gdSpeck {
  0% { opacity: 1; transform: translate(0, 0); }
  50% { opacity: 1; transform: translate(calc(var(--dx) * .6), var(--dy)); }
  100% { opacity: 0; transform: translate(var(--dx), calc(var(--dy) * .2 + 10px)); }
}
@keyframes gdRipple { 0% { opacity: .95; transform: scale(.25); } 100% { opacity: 0; transform: scale(1.25); } }
@keyframes gdRain { 0% { opacity: 0; transform: translateY(-14px); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(44px) scaleY(.6); } }
@keyframes gdRing { 0% { opacity: .95; transform: scale(.3); } 100% { opacity: 0; transform: scale(1.3); } }
@keyframes gdRay {
  0% { opacity: 0; transform: rotate(var(--r)) translateX(10px) scaleX(.4); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: rotate(var(--r)) translateX(42px) scaleX(1); }
}
@keyframes gdStar {
  0% { opacity: 0; transform: translate(0, 0) scale(.3) rotate(0deg); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) scale(1) rotate(90deg); }
}

@media (prefers-reduced-motion: reduce) {
  .gd-in, .gd-halo, .gd-glint { animation: none; }
  .gd-fade { animation: none; opacity: .6; }
  .gd-out, .gd-speck, .gd-ripple, .gd-rain, .gd-burst > span, .gd-ray, .gd-star { animation: none; opacity: 0; }
  .gd-plot::before { transition: none; }
}
`;

/** A small four-point sparkle, in gold. */
export const Sparkle: React.FC<{ className?: string; style?: React.CSSProperties }> = ({ className, style }) => (
  <svg viewBox="0 0 12 12" aria-hidden="true" className={className} style={style}>
    <path d="M6 0 L7.2 4.8 L12 6 L7.2 7.2 L6 12 L4.8 7.2 L0 6 L4.8 4.8 Z" fill="#fff1c4" />
  </svg>
);

/** A raised bed of dark earth with an ink edge, for one garden plot. Dry soil is paler and cracked. */
export const SoilBed: React.FC<{ dry?: boolean }> = ({ dry }) => (
  <svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true" className="gd-bed">
    <defs>
      <radialGradient id="gdEarth" cx=".45" cy=".35" r=".75">
        <stop offset="0" stopColor="#3a3226" />
        <stop offset=".7" stopColor="#1f1b16" />
        <stop offset="1" stopColor="#141210" />
      </radialGradient>
      <radialGradient id="gdEarthDry" cx=".45" cy=".35" r=".75">
        <stop offset="0" stopColor="#4d3c29" />
        <stop offset=".7" stopColor="#2e241a" />
        <stop offset="1" stopColor="#1a1510" />
      </radialGradient>
    </defs>
    {/* the stone edging */}
    <ellipse cx="50" cy="17" rx="48" ry="12" fill="#111115" opacity=".6" />
    <ellipse cx="50" cy="15" rx="47" ry="11" fill={dry ? "url(#gdEarthDry)" : "url(#gdEarth)"} stroke="#0d0c0a" strokeWidth="1.4" />
    <path d="M6 13 C24 6 76 6 94 13" fill="none" stroke="#e2b85c" strokeOpacity=".32" strokeWidth=".8" />
    {dry ? (
      <path d="M22 16 L32 13 L38 18 L50 12 L60 17 L72 13 L80 16 M38 18 L36 23 M60 17 L63 22" fill="none" stroke="#151210" strokeWidth="1" strokeLinecap="round" />
    ) : (
      <g fill="#0f0d0b" opacity=".55">
        <ellipse cx="28" cy="17" rx="2.2" ry="1" />
        <ellipse cx="70" cy="14" rx="1.8" ry=".9" />
        <ellipse cx="58" cy="20" rx="2.4" ry="1" />
      </g>
    )}
  </svg>
);
