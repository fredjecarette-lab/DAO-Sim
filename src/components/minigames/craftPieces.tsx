// Ink-and-bronze pieces for the crafting and garden minigames (CauldronGame, GardenGame):
// the bronze ding, its splash / steam effects, ingredient art, and the garden's soil beds.
// Every animation is transform / opacity only, and none of it loops or bursts under
// prefers-reduced-motion.

import React, { useState } from "react";
import { resolveItemArt } from "../ui";
import type { CraftIngredient } from "./types";
import { Piece } from "./playArt";

const EASE = "cubic-bezier(.16,1,.3,1)";

/* ------------------------------------------------------------------ */
/* Cauldron                                                            */
/* ------------------------------------------------------------------ */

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

/* The target: the open cauldron (ui/Brew.tsx) */

.cg-target[data-shake] .cg-body { animation: cgShake 420ms cubic-bezier(.36,.07,.19,.97) both; }
.cg-origin { position: absolute; width: 0; height: 0; pointer-events: none; }
.cg-glow {
  position: absolute; width: calc(var(--mw) * 1.5); height: calc(var(--mw) * .62);
  margin-left: calc(var(--mw) * -.75); margin-top: calc(var(--mw) * -.31); border-radius: 9999px;
  background: radial-gradient(closest-side, rgba(236,198,110,.62), rgba(236,198,110,.18) 55%, rgba(236,198,110,0));
  opacity: 0; transition: opacity 260ms ease;
}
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

@media (prefers-reduced-motion: reduce) {
  .cg-step[data-state="now"] .cg-medal::after { animation: none; opacity: .8; }
  .cg-ring, .cg-flare, .cg-drop, .cg-puff, .cg-fly-x, .cg-fly-y, .cg-check { animation: none; opacity: 0; }
  .cg-check { opacity: 1; }
  .cg-tile[data-state="bad"], .cg-target[data-shake] .cg-body { animation: none; }
  .cg-medal { transition: none; }
}
`;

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
.gd-plot { aspect-ratio: 1 / 1.22; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: 6px; }
.gd-plot::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: 0;
  transition: opacity 320ms ease;
}
.gd-plot[data-need="dry"]::before { opacity: 1; background: radial-gradient(90% 70% at 50% 85%, rgba(184,122,60,.22), rgba(184,122,60,0) 70%); }
.gd-plot[data-need="ripe"]::before { opacity: 1; background: radial-gradient(80% 70% at 50% 55%, rgba(236,198,110,.26), rgba(236,198,110,0) 70%); }
.gd-plot[data-need="done"]::before { opacity: 1; background: radial-gradient(80% 60% at 50% 80%, rgba(79,165,132,.16), rgba(79,165,132,0) 70%); }
.gd-plot[data-need="done"] { box-shadow: inset 0 0 0 1px rgba(111,196,160,.28), 0 3px 10px rgba(0,0,0,.35); }
.gd-bed { position: absolute; left: 10%; width: 80%; bottom: 17px; height: auto; pointer-events: none; }
.gd-scene { position: relative; display: grid; place-items: center; width: 70%; aspect-ratio: 1 / 1; margin-bottom: 27%; pointer-events: none; }
.gd-sprite { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; filter: drop-shadow(0 2px 3px rgba(0,0,0,.5)) brightness(1.5) saturate(1.15); }
.gd-sprite[data-need="weed"], .gd-sprite[data-need="ripe"] { filter: drop-shadow(0 2px 3px rgba(0,0,0,.5)) brightness(1.18) saturate(1.2); }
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
  <Piece id="planter" className="gd-bed" style={dry ? { filter: "sepia(.35) brightness(1.12) saturate(.75)" } : undefined} />
);
