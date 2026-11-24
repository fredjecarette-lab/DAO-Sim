// Shared ink-and-gold pieces for the gathering minigames (mine, chop, forage, fish, hunt).
// The painting is the scene: these pieces sit on it, translucent and framed. Every animation is
// transform/opacity only and stops under prefers-reduced-motion.

import React, { useState } from "react";
import { artFor } from "../../data/artRegistry";

export const INK = "#111115";
export const INK_SOFT = "#2a2620";
export const PAPER = "#ece6d6";
export const GOLD = "#e2b85c";
export const GOLD_HI = "#ecc66e";
export const JADE = "#6fc4a0";
export const VERMILION = "#d66054";

const EASE = "cubic-bezier(.16,1,.3,1)";

/** Keyframes and classes for the gathering games, prefixed gp-. Render <GatherStyle /> once per game. */
const CSS = `
.gp-anim { will-change: transform, opacity; }
.gp-ring { animation: gpRing 640ms ${EASE} both; transform-box: fill-box; transform-origin: center; }
.gp-ring.b { animation-delay: 90ms; }
@keyframes gpRing { 0% { opacity: .95; transform: scale(.3); } 100% { opacity: 0; transform: scale(1.55); } }
.gp-speck { animation: gpSpeck 620ms ${EASE} both; }
@keyframes gpSpeck {
  0% { opacity: 1; transform: rotate(var(--a)) translateX(4px) scale(1); }
  100% { opacity: 0; transform: rotate(var(--a)) translateX(var(--d)) scale(.35); }
}
.gp-flash { animation: gpFlash 420ms ease-out both; }
@keyframes gpFlash { 0% { opacity: 0; } 18% { opacity: .95; } 100% { opacity: 0; } }
.gp-shake { animation: gpShake 340ms cubic-bezier(.36,.07,.19,.97) both; }
@keyframes gpShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-5px); }
  40% { transform: translateX(4px); }
  60% { transform: translateX(-3px); }
  80% { transform: translateX(2px); }
}
.gp-pop { animation: gpPop 420ms ${EASE} both; }
@keyframes gpPop { 0% { opacity: 0; transform: scale(.6); } 100% { opacity: 1; transform: scale(1); } }
.gp-fade-in { animation: gpFadeIn 260ms ease-out both; }
@keyframes gpFadeIn { from { opacity: 0; } to { opacity: 1; } }
.gp-countdown { animation: gpCountdown var(--dur) linear both; }
@keyframes gpCountdown { from { opacity: 1; transform: scale(1.32); } to { opacity: .25; transform: scale(.62); } }
.gp-drain { transform-origin: left center; animation: gpDrain var(--dur) linear both; }
@keyframes gpDrain { from { transform: scaleX(1); } to { transform: scaleX(0); } }
.gp-pulse { animation: gpPulse 900ms ease-in-out infinite; }
@keyframes gpPulse { 0%, 100% { opacity: .55; transform: scale(.94); } 50% { opacity: 1; transform: scale(1.06); } }
.gp-bob { animation: gpBob 1.1s ease-in-out infinite; }
@keyframes gpBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.gp-ripple { animation: gpRipple 2.4s ease-out infinite; transform-box: fill-box; transform-origin: center; }
.gp-ripple.b { animation-delay: 1.2s; }
@keyframes gpRipple { 0% { opacity: 0; transform: scale(.45); } 15% { opacity: .7; } 100% { opacity: 0; transform: scale(1.7); } }
.gp-splash { animation: gpSplash 620ms ${EASE} both; transform-box: fill-box; transform-origin: center; }
.gp-splash.b { animation-delay: 110ms; }
@keyframes gpSplash { 0% { opacity: 1; transform: scale(.35); } 100% { opacity: 0; transform: scale(2); } }
.gp-glint { animation: gpGlint var(--dur) ease-out both; }
@keyframes gpGlint {
  0% { opacity: 0; transform: translateY(6px) scale(.5); }
  30% { opacity: 1; }
  100% { opacity: 0; transform: translateY(-16px) scale(1); }
}
.gp-shimmer { animation: gpShimmer var(--dur) ease-in-out both; }
@keyframes gpShimmer { 0% { opacity: 0; } 25% { opacity: .9; } 50% { opacity: .4; } 75% { opacity: .85; } 100% { opacity: 0; } }
.gp-chip { animation: gpChip 560ms ${EASE} both; }
@keyframes gpChip {
  0% { opacity: 1; transform: translate(0, 0) rotate(0deg); }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(var(--rot)); }
}
.gp-arc { animation: gpArc 320ms ${EASE} both; transform-origin: 100% 100%; }
@keyframes gpArc { 0% { opacity: 1; transform: rotate(-38deg); } 100% { opacity: 0; transform: rotate(22deg); } }
.gp-gallop { animation: gpGallop 300ms ease-in-out infinite; }
/* The beast dash (trapping): a painted beast bounding across, body pitching, shadow stretching, dust behind. */
.gp-bound { animation: gpBound 360ms cubic-bezier(.45,0,.55,1) infinite; transform-origin: 50% 85%; }
@keyframes gpBound {
  0%, 100% { transform: translateY(0) rotate(2deg) scale(1.02, .97); }
  35% { transform: translateY(-9px) rotate(-6deg) scale(.98, 1.03); }
  65% { transform: translateY(-4px) rotate(-1deg) scale(1, 1); }
}
.gp-bound-shadow { animation: gpBoundShadow 360ms cubic-bezier(.45,0,.55,1) infinite; }
@keyframes gpBoundShadow { 0%, 100% { transform: scale(1, 1); opacity: .5; } 35% { transform: scale(.7, .8); opacity: .25; } }
.gp-dust { animation: gpDust 520ms ease-out infinite; }
@keyframes gpDust { 0% { opacity: .55; transform: translate(0, 0) scale(.5); } 100% { opacity: 0; transform: translate(-26px, -6px) scale(1.4); } }
.gp-streak { animation: gpStreak 360ms linear infinite; }
@keyframes gpStreak { 0% { opacity: 0; transform: translateX(10px) scaleX(.6); } 40% { opacity: .5; } 100% { opacity: 0; transform: translateX(-22px) scaleX(1.2); } }
@keyframes gpGallop { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-3px) rotate(-2deg); } }
.gp-leg-f { animation: gpLegF 300ms ease-in-out infinite; transform-box: view-box; }
.gp-leg-h { animation: gpLegH 300ms ease-in-out infinite; transform-box: view-box; }
@keyframes gpLegF { 0%, 100% { transform: rotate(-22deg); } 50% { transform: rotate(18deg); } }
@keyframes gpLegH { 0%, 100% { transform: rotate(20deg); } 50% { transform: rotate(-20deg); } }
.gp-rise { animation: gpRise 420ms ${EASE} both; }
@keyframes gpRise { 0% { opacity: 0; transform: translateY(8px); } 100% { opacity: 1; transform: none; } }
.gp-word { font-family: var(--font-heading, serif); text-shadow: 0 1px 3px rgba(0,0,0,.9), 0 0 14px rgba(0,0,0,.6); }
@media (prefers-reduced-motion: reduce) {
  .gp-ring, .gp-speck, .gp-chip, .gp-arc, .gp-splash, .gp-glint { animation: none; opacity: 0; }
  .gp-shake, .gp-pop, .gp-fade-in, .gp-countdown, .gp-pulse, .gp-bob, .gp-ripple, .gp-gallop,
  .gp-bound, .gp-bound-shadow, .gp-dust, .gp-streak,
  .gp-leg-f, .gp-leg-h, .gp-rise, .gp-flash { animation: none; }
  .gp-flash { opacity: .7; }
  .gp-ripple { opacity: .35; }
  .gp-shimmer { animation: none; opacity: .8; }
}
`;

/** The gathering games' style sheet plus shared SVG gradients (referenced as url(#gp-…)). */
export const GatherStyle: React.FC = () => (
  <>
    <style>{CSS}</style>
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        <linearGradient id="gp-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff4d2" />
          <stop offset=".45" stopColor={GOLD_HI} />
          <stop offset="1" stopColor="#a87a2c" />
        </linearGradient>
        <linearGradient id="gp-stone" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d372e" />
          <stop offset="1" stopColor="#17150f" />
        </linearGradient>
        <radialGradient id="gp-halo">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".75" />
          <stop offset=".45" stopColor={GOLD} stopOpacity=".3" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gp-bark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0f0f12" />
          <stop offset=".35" stopColor="#2a2620" />
          <stop offset=".7" stopColor="#3a342b" />
          <stop offset="1" stopColor="#141317" />
        </linearGradient>
        <linearGradient id="gp-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b68f55" />
          <stop offset="1" stopColor="#f3e2bb" />
        </linearGradient>
        <radialGradient id="gp-print" cx=".5" cy=".4" r=".7">
          <stop offset="0" stopColor="#f6f0e0" />
          <stop offset="1" stopColor="#c9bd9f" />
        </radialGradient>
      </defs>
    </svg>
  </>
);

/** An ore vein in the rock: dark crystal shards that blaze gold when `lit`. */
export const OreVein: React.FC<{ lit: boolean; variant: number }> = ({ lit, variant }) => {
  const shards = (
    <>
      <path d="M30 45 L24 30 L30 12 L37 28 Z" />
      <path d="M24 46 L15 37 L17 25 L26 35 Z" />
      <path d="M37 46 L45 35 L47 23 L38 32 Z" />
    </>
  );
  return (
    <svg viewBox="0 0 60 60" className="h-full w-full overflow-visible" style={{ transform: `rotate(${(variant % 3) * 14 - 14}deg)` }}>
      <circle cx="30" cy="32" r="30" fill="url(#gp-halo)" style={{ opacity: lit ? 1 : 0, transition: "opacity 140ms ease-out" }} />
      <path
        d="M9 44 L15 30 L27 22 L41 23 L52 34 L49 47 L35 53 L18 51 Z"
        fill="url(#gp-stone)"
        opacity=".8"
        stroke={PAPER}
        strokeOpacity=".18"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <g fill="#2b2720" stroke={GOLD} strokeOpacity=".5" strokeWidth="1.1" strokeLinejoin="round">
        {shards}
      </g>
      <g fill="url(#gp-gold)" stroke="#fff4d2" strokeWidth="1.1" strokeLinejoin="round" style={{ opacity: lit ? 1 : 0, transition: "opacity 140ms ease-out" }}>
        {shards}
      </g>
      <path d="M30 14 L30 44 M17 27 L24 44 M46 25 L38 44" stroke={lit ? "#8a6223" : PAPER} strokeOpacity={lit ? 0.6 : 0.16} strokeWidth=".8" fill="none" />
    </svg>
  );
};

export type PipState = "done" | "miss" | "now" | undefined;

/** The small line above a stage: label left, progress pips right (plus any `extra` pip). */
export const GatherHud: React.FC<{ label: React.ReactNode; pips: PipState[]; extra?: React.ReactNode }> = ({
  label,
  pips,
  extra,
}) => (
  <div className="mg-hud w-full">
    <span className="tabular-nums">{label}</span>
    <span className="mg-pips" aria-hidden="true">
      {pips.map((s, i) => (
        <span key={i} className="mg-pip" data-state={s} />
      ))}
      {extra}
    </span>
  </div>
);

/** A diamond-shaped pip (hunt's strike). */
export const DiamondPip: React.FC<{ state: PipState }> = ({ state }) => (
  <span className="ml-1 inline-block rotate-45" aria-hidden="true">
    <span className="mg-pip block !rounded-[2px]" data-state={state} />
  </span>
);

/**
 * A short ink burst centred on its parent's (x, y) in %: gold rings and droplets on a hit, a vermilion
 * flash on a miss. Re-key it to replay.
 */
export const InkBurst: React.FC<{ x: number | string; y: number | string; tone: "gold" | "miss"; size?: number }> = ({
  x,
  y,
  tone,
  size = 84,
}) => {
  const left = typeof x === "number" ? `${x}%` : x;
  const top = typeof y === "number" ? `${y}%` : y;
  if (tone === "miss")
    return (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{ left, top, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
      >
        <span
          className="gp-flash absolute inset-0 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(214,96,84,.6) 0%, rgba(184,69,60,.25) 45%, transparent 70%)" }}
        />
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
          <circle className="gp-ring" cx="50" cy="50" r="30" fill="none" stroke={VERMILION} strokeWidth="2.5" opacity=".9" />
        </svg>
      </span>
    );
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute"
      style={{ left, top, width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
    >
      <span
        className="gp-flash absolute inset-0 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,241,196,.75) 0%, rgba(232,185,84,.35) 35%, transparent 68%)" }}
      />
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full overflow-visible">
        <circle className="gp-ring" cx="50" cy="50" r="28" fill="none" stroke={GOLD_HI} strokeWidth="3" />
        <circle className="gp-ring b" cx="50" cy="50" r="28" fill="none" stroke={GOLD} strokeWidth="1.2" opacity=".7" />
      </svg>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => (
        <span
          key={a}
          className="gp-speck absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] block h-[6px] w-[6px] rounded-full"
          style={
            {
              background: i % 2 ? GOLD : "#fff1c4",
              "--a": `${a + 12}deg`,
              "--d": `${size * (i % 2 ? 0.42 : 0.55)}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
};

/** A round-timer bar (.mg-meter) that drains over `ms` via transform, re-keyed each round. */
export const DrainMeter: React.FC<{ ms: number; running: boolean; tone?: "jade" | "fire" }> = ({ ms, running, tone }) => (
  <div className="mg-meter w-full" aria-hidden="true">
    {running && (
      <div
        className="mg-meter-fill gp-drain"
        data-tone={tone}
        style={{ width: "100%", transition: "none", ["--dur" as string]: `${ms}ms` }}
      />
    )}
  </div>
);

/** A bar (.mg-meter) set to a fraction 0..1 each frame, via transform rather than width. */
export const FracMeter: React.FC<{ frac: number; tone?: "jade" | "fire" }> = ({ frac, tone }) => (
  <div className="mg-meter w-full" aria-hidden="true">
    <div
      className="mg-meter-fill"
      data-tone={tone}
      style={{
        width: "100%",
        transition: "none",
        transformOrigin: "left center",
        transform: `scaleX(${Math.max(0, Math.min(1, frac))})`,
      }}
    />
  </div>
);

/** One fern frond (stem + paired leaflets) as two path strings: the ink body and its pale edge. */
const frond = (bx: number, by: number, angleDeg: number, len: number, bend: number): string => {
  const a = (angleDeg * Math.PI) / 180;
  const tip = { x: bx + Math.sin(a) * len, y: by - Math.cos(a) * len };
  // Control point pushed sideways so the frond arches outward.
  const ctrl = { x: bx + Math.sin(a) * len * 0.5 + Math.cos(a) * bend, y: by - Math.cos(a) * len * 0.5 + Math.sin(a) * bend };
  const at = (t: number) => ({
    x: (1 - t) * (1 - t) * bx + 2 * (1 - t) * t * ctrl.x + t * t * tip.x,
    y: (1 - t) * (1 - t) * by + 2 * (1 - t) * t * ctrl.y + t * t * tip.y,
  });
  const tan = (t: number) => {
    const dx = 2 * (1 - t) * (ctrl.x - bx) + 2 * t * (tip.x - ctrl.x);
    const dy = 2 * (1 - t) * (ctrl.y - by) + 2 * t * (tip.y - ctrl.y);
    const m = Math.hypot(dx, dy) || 1;
    return { x: dx / m, y: dy / m };
  };
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(bx)} ${f(by)} Q${f(ctrl.x)} ${f(ctrl.y)} ${f(tip.x)} ${f(tip.y)}`;
  for (let t = 0.22; t < 0.96; t += 0.085) {
    const p = at(t);
    const tg = tan(t);
    const l = 2 + (1 - t) * 9;
    for (const side of [-1, 1]) {
      const nx = -tg.y * side;
      const ny = tg.x * side;
      d += ` M${f(p.x)} ${f(p.y)} L${f(p.x + nx * l + tg.x * l * 0.45)} ${f(p.y + ny * l + tg.y * l * 0.45)}`;
    }
  }
  return d;
};

const FERN_SETS: string[][] = [0, 1, 2, 3].map((v) => {
  const spread = [-58, -30, -6, 20, 46];
  return spread.map((ang, i) => frond(40 + (i - 2) * 2.5, 76, ang + v * 5 - 8, 44 + ((i * 7 + v * 5) % 14), (i < 2 ? -1 : 1) * (6 + v)));
});

/** A clump of ink ferns: dark brush body with a pale moonlit edge. */
export const FernClump: React.FC<{ variant: number; dim?: boolean }> = ({ variant, dim }) => {
  const set = FERN_SETS[variant % FERN_SETS.length];
  return (
    <svg
      viewBox="0 0 80 80"
      className="h-full w-full overflow-visible"
      style={{ opacity: dim ? 0.4 : 1, transition: "opacity 220ms ease-out", transform: variant % 2 ? "scaleX(-1)" : undefined }}
    >
      <ellipse cx="40" cy="76" rx="22" ry="4" fill="#000" opacity=".35" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {set.map((d, i) => (
          <path key={`b${i}`} d={d} stroke="#0d0f0e" strokeWidth="3.2" opacity=".9" />
        ))}
        {set.map((d, i) => (
          <path key={`e${i}`} d={d} stroke="#9fc2ae" strokeWidth="1" opacity={0.32 + (i % 2) * 0.12} />
        ))}
      </g>
    </svg>
  );
};

/** The spirit herb hidden in the ferns: pale petals, a gold heart, a halo. */
export const SpiritHerb: React.FC = () => (
  <svg viewBox="0 0 40 40" className="h-full w-full overflow-visible">
    <circle cx="20" cy="18" r="17" fill="url(#gp-halo)" />
    <path d="M20 36 C20 30 19 26 20 22" stroke={JADE} strokeWidth="1.4" fill="none" />
    <path d="M20 31 C14 31 11 28 10 24 C15 24 18 27 20 31 Z M20 29 C25 28 28 25 29 21 C24 22 21 25 20 29 Z" fill="#2f6e58" stroke={JADE} strokeWidth=".8" />
    <g fill={PAPER} stroke="#c9bd9f" strokeWidth=".6">
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="20" cy="12" rx="3.2" ry="6" transform={`rotate(${a} 20 18)`} />
      ))}
    </g>
    <circle cx="20" cy="18" r="3.4" fill="url(#gp-gold)" stroke="#fff4d2" strokeWidth=".6" />
  </svg>
);

/** A beast's paw print pressed into the earth (moonlit paper tone). */
export const PawPrint: React.FC<{ tint?: string }> = ({ tint }) => (
  <svg viewBox="3 1.5 18 21" className="h-full w-full overflow-visible">
    <g fill={tint ?? "url(#gp-print)"} stroke={INK} strokeOpacity=".55" strokeWidth=".6">
      <path d="M12 22 C7.4 22 5.8 19.2 6.8 16.6 C7.8 14.1 10 13.4 12 13.4 C14 13.4 16.2 14.1 17.2 16.6 C18.2 19.2 16.6 22 12 22 Z" />
      <ellipse cx="6.3" cy="10.6" rx="1.9" ry="2.6" transform="rotate(-28 6.3 10.6)" />
      <ellipse cx="9.9" cy="7.2" rx="2" ry="2.8" transform="rotate(-8 9.9 7.2)" />
      <ellipse cx="14.1" cy="7.2" rx="2" ry="2.8" transform="rotate(8 14.1 7.2)" />
      <ellipse cx="17.7" cy="10.6" rx="1.9" ry="2.6" transform="rotate(28 17.7 10.6)" />
    </g>
    <g stroke={tint ?? PAPER} strokeWidth=".9" strokeLinecap="round" opacity=".7">
      <path d="M5.2 7.6 L4.6 6.2 M9.6 3.9 L9.4 2.4 M14.4 3.9 L14.6 2.4 M18.8 7.6 L19.4 6.2" />
    </g>
  </svg>
);

/** A running spirit wolf in ink, rimmed in gold; legs gallop unless motion is reduced. */
/** Painted beasts (creature cut-outs, painted facing left) that can dash through the trapping scene. */
const DASH_BEASTS = [
  "bamboo_hollows_ironclaw_fox",
  "misty_thickets_antler_king",
  "cloud_sea_hound_lord",
  "frostveil_steppe_white_calamity",
  "misty_thickets_shrine_lion",
];

/**
 * A painted beast bounding to the right (flipped, since the cut-outs face left): a gallop rhythm (rise,
 * pitch, land), a ground shadow that stretches with each bound, wind streaks and dust behind. Picks one of
 * the beasts at random for each hunt; without the pictures it falls back to the ink drawing.
 */
export const BeastDash: React.FC<{ running: boolean }> = ({ running }) => {
  const [src] = useState(() => {
    const have = DASH_BEASTS.map((id) => artFor("creatures", id)).filter((u): u is string => Boolean(u));
    return have.length ? have[Math.floor(Math.random() * have.length)] : null;
  });
  if (!src) return <RunningBeast />;
  return (
    <span className="relative block h-full w-full">
      {/* ground shadow */}
      <span
        className={`absolute bottom-[2%] left-[18%] h-[10%] w-[64%] rounded-[50%] bg-black/50 blur-[1px] ${running ? "gp-bound-shadow" : ""}`}
      />
      {running && (
        <>
          {/* wind streaks and dust behind (to the left) */}
          <span className="gp-streak absolute left-[2%] top-[38%] h-[2px] w-[34%] rounded-full bg-[#ece6d6]/45" style={{ animationDelay: "-120ms" }} />
          <span className="gp-streak absolute left-[8%] top-[56%] h-[1.5px] w-[26%] rounded-full bg-[#ece6d6]/35" style={{ animationDelay: "-240ms" }} />
          <span className="gp-dust absolute bottom-[4%] left-[22%] h-3 w-3 rounded-full bg-[#cfc3a8]/45" />
          <span className="gp-dust absolute bottom-[2%] left-[30%] h-2 w-2 rounded-full bg-[#cfc3a8]/40" style={{ animationDelay: "-260ms" }} />
        </>
      )}
      <span className={`absolute inset-x-[6%] bottom-[6%] top-0 ${running ? "gp-bound" : ""}`}>
        <img
          src={src}
          alt=""
          draggable={false}
          decoding="async"
          className="h-full w-full object-contain object-bottom"
          style={{ transform: "scaleX(-1)", filter: "drop-shadow(0 2px 3px rgba(0,0,0,.45))" }}
        />
      </span>
    </span>
  );
};

/** The ink drawing (fallback when no beast picture exists). */
export const RunningBeast: React.FC = () => (
  <svg viewBox="0 0 80 44" className="h-full w-full overflow-visible">
    <g stroke={PAPER} strokeOpacity=".28" strokeWidth=".8" strokeLinecap="round">
      <path d="M-14 16 H2 M-20 22 H-2 M-10 28 H6" />
    </g>
    <g className="gp-leg-h" style={{ transformOrigin: "24px 22px" }} stroke={INK} strokeWidth="3.6" strokeLinecap="round">
      <path d="M24 22 L14 36" />
      <path d="M26 23 L21 38" opacity=".8" />
    </g>
    <g className="gp-leg-f" style={{ transformOrigin: "56px 22px" }} stroke={INK} strokeWidth="3.4" strokeLinecap="round">
      <path d="M56 22 L64 35" />
      <path d="M54 23 L59 38" opacity=".8" />
    </g>
    <g fill={INK} stroke={GOLD} strokeOpacity=".75" strokeWidth=".8" strokeLinejoin="round">
      <path d="M15 19 C10 17.5 5 14.5 0 15.5 C4 20 9.5 22.5 16 22.5 Z" />
      <path d="M14 18 C20 12 38 11 50 13 C55 9 60 6 63 5 L65 1 L67.5 6 C71.5 7 75.5 9.5 79 12.5 L78 14.5 C74 15.5 70 15.5 67 16.2 C65 19 62 22 58 24 C52 27 38 27.5 28 26.5 C22 26 17 24.5 14 22 Z" />
    </g>
    <path d="M30 13.5 C38 12 46 12.5 52 14" fill="none" stroke={PAPER} strokeOpacity=".3" strokeWidth=".8" />
    <circle cx="68.5" cy="9.6" r="1.3" fill={GOLD_HI} />
  </svg>
);
