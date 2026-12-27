// The Tempering Chamber, drawn (used by CraftStage for station "tempering"). Each session has its own trial:
//   tub:     you sit soaking in a coopered tub of tinted brew (beast cores, pine resin, qilin marrow, star-horn broth),
//            or buried to the chest in cold iron sand; the scene draws the tub's back, then you, then its front;
//   scrub:   coarse beast hide worked over the skin: warm strokes sweep the body and bristle dust flies;
//   fire:    a ring of cinnabar flame (or dragon fire) around you;
//   ice:     a sheet of ice under you, frost creeping up, breath of cold;
//   void:    a dark dome pressing down (the void, floating skystone, the Hundun's unmaking);
//   drum:    the Thunder-Kui war drum behind you, booming;
//   needles: fine silver needles hanging around you, flying in to your acupoints one by one;
//   rest:    nothing (the chamber between sessions).
// A beat hardens the body (a golden pulse through you and the trial's own effect); a finished session
// ends in a surge of light. The scene's loop calls `temperBeat` and `temperDone`.

import React, { useId } from "react";
import { play, puffs, ring, spawn, removeOnEnd, boxIn } from "./sceneFx";
import { Grain } from "./grain";

export type TemperKind = "tub" | "scrub" | "fire" | "ice" | "void" | "drum" | "needles" | "rest";

export interface TemperTheme {
  kind: TemperKind;
  /** Brew, flame, aura colour. */
  tint: string;
  /** A lighter companion colour (steam, sparks, motes). */
  light: string;
  /** A tub of sand, not of brew: no steam, a grainy mound. */
  sand?: boolean;
}

export const TEMPER_THEME: Record<string, TemperTheme> = {
  hide_scrub: { kind: "scrub", tint: "#b77a4a", light: "#f0d2a8" },
  iron_sand_bath: { kind: "tub", tint: "#5c6068", light: "#c9ced8", sand: true },
  core_infusion: { kind: "tub", tint: "#3f9a6e", light: "#c8f2dc" },
  resin_steam: { kind: "tub", tint: "#c98a2a", light: "#ffe2a6" },
  frost_trial: { kind: "ice", tint: "#8fc6e8", light: "#ffffff" },
  cinnabar_baptism: { kind: "fire", tint: "#e0442a", light: "#ffcf7a" },
  qilin_marrow: { kind: "tub", tint: "#e8d6a0", light: "#fffbe8" },
  void_pressure: { kind: "void", tint: "#4a2f7a", light: "#c9a8ff" },
  nether_needles: { kind: "needles", tint: "#c9ced8", light: "#ffffff" },
  kui_drum_trial: { kind: "drum", tint: "#5a7ab0", light: "#d8e8ff" },
  skystone_burial: { kind: "void", tint: "#8aa0b8", light: "#f2f6ff" },
  astral_horn_steeping: { kind: "tub", tint: "#2e3a78", light: "#d8e0ff" },
  dragon_bone_forging: { kind: "fire", tint: "#c0281e", light: "#ffd27a" },
  hundun_rebirth: { kind: "void", tint: "#1c1a22", light: "#e8e0ff" },
};
export const temperTheme = (id: string): TemperTheme => TEMPER_THEME[id] ?? { kind: "rest", tint: "#b77a4a", light: "#f0d2a8" };

/** The tub, in the scene's 150 × 130 box: where its rim, its brew and its foot lie. The scene sinks you to `TUB.water`. */
export const TUB = { cx: 75, rim: 75, rx: 35, ry: 8, water: 78, wrx: 31.5, wry: 6.4, foot: 121, frx: 29, fry: 6 } as const;

const INK = "#1c1915";
/** The hairline gold of the minigames' pieces. */
const GOLD = "#d9b465";

/** A flame in the minigames' manner: a translucent body fading upward, a soft heart, a fine pale hairline at its core. */
const Flame: React.FC<{ x: number; base: number; h: number; w: number; tint: string; light: string; delay: number; id: string; lean?: number }> = ({ x, base, h, w, light, delay, id, lean = 0 }) => {
  // A tongue of fire: a broad foot, a waist, and a tip that licks to one side.
  const d = (k: number) => {
    const tx = x + lean * w * 0.9 * k;
    return `M${x - w * k} ${base} C ${x - w * 1.35 * k} ${base - h * 0.3 * k}, ${x - w * 0.55 * k} ${base - h * 0.5 * k}, ${x - w * 0.3 * k + lean * w * 0.2} ${base - h * 0.68 * k} C ${x - w * 0.1 * k + lean * w * 0.5 * k} ${base - h * 0.84 * k}, ${tx - w * 0.1} ${base - h * 0.92 * k}, ${tx} ${base - h * k} C ${tx + w * 0.1} ${base - h * 0.8 * k}, ${x + w * 0.75 * k} ${base - h * 0.62 * k}, ${x + w * 0.62 * k} ${base - h * 0.44 * k} C ${x + w * 0.55 * k} ${base - h * 0.3 * k}, ${x + w * 1.3 * k} ${base - h * 0.22 * k}, ${x + w * k} ${base} Z`;
  };
  return (
    <g className="cs-flame" style={{ animationDelay: `${delay}s` }}>
      <path d={d(1)} fill={`url(#${id})`} opacity="0.86" />
      <path d={d(0.6)} fill={`url(#${id}h)`} opacity="0.8" />
      <path d={`M${x} ${base - 1} Q ${x - w * 0.2} ${base - h * 0.3}, ${x + lean * w * 0.25} ${base - h * 0.5}`} fill="none" stroke="#fff6dc" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
    </g>
  );
};
const FlameDefs: React.FC<{ id: string; tint: string; light: string }> = ({ id, tint, light }) => (
  <defs>
    <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor={light} />
      <stop offset="0.22" stopColor={`color-mix(in srgb, ${tint} 70%, ${light})`} />
      <stop offset="0.6" stopColor={tint} stopOpacity="0.85" />
      <stop offset="1" stopColor={`color-mix(in srgb, ${tint} 70%, #3a0a06)`} stopOpacity="0.15" />
    </linearGradient>
    <linearGradient id={`${id}h`} x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stopColor="#fff2c8" />
      <stop offset="0.5" stopColor={light} stopOpacity="0.8" />
      <stop offset="1" stopColor={light} stopOpacity="0" />
    </linearGradient>
    <radialGradient id={`${id}g`}>
      <stop offset="0" stopColor={light} stopOpacity="0.55" />
      <stop offset="0.5" stopColor={tint} stopOpacity="0.3" />
      <stop offset="1" stopColor={tint} stopOpacity="0" />
    </radialGradient>
    <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4a3a2a" />
      <stop offset="1" stopColor="#17110e" />
    </linearGradient>
  </defs>
);
/** The low bronze ring the flames rise from, gold-edged, with the fire's light on its lip. */
const FireRing: React.FC<{ id: string; cy: number; rx: number; ry: number; tint: string; front: boolean }> = ({ id, cy, rx, ry, tint, front }) => {
  const arc = (r: number, ry2: number) => (front ? `M${60 - r} ${cy} A ${r} ${ry2} 0 0 0 ${60 + r} ${cy}` : `M${60 - r} ${cy} A ${r} ${ry2} 0 0 1 ${60 + r} ${cy}`);
  return (
    <g>
      <path d={arc(rx, ry)} fill="none" stroke={`url(#${id}r)`} strokeWidth="3.2" strokeLinecap="round" />
      <path d={arc(rx, ry)} fill="none" stroke={tint} strokeWidth="1.2" opacity="0.35" transform="translate(0 -1.2)" strokeLinecap="round" />
      <path d={arc(rx + 1.5, ry + 1.2)} fill="none" stroke={GOLD} strokeWidth="0.45" opacity="0.7" />
      <path d={arc(rx - 1.5, ry - 1.2)} fill="none" stroke={GOLD} strokeWidth="0.35" opacity="0.45" />
    </g>
  );
};

/** A floating skystone: dark faceted rock, a lit face, a gold hairline edge, a faint glow of the void's light. */
const SkyStone: React.FC<{ tint: string; light: string; seed: number }> = ({ tint, light, seed }) => {
  const shapes = ["M2 8 L6 2 L14 1 L19 6 L16 12 L7 13 Z", "M1 6 L5 1 L12 2 L19 4 L18 11 L9 13 L3 11 Z", "M3 7 L8 1 L15 3 L18 9 L12 13 L5 12 Z"];
  const facets = ["M6 2 L9 7 L14 1 M9 7 L16 12", "M5 1 L10 6 L19 4 M10 6 L9 13", "M8 1 L10 7 L18 9 M10 7 L5 12"];
  return (
    <svg viewBox="0 0 20 14" width="100%" height="100%" overflow="visible" aria-hidden="true">
      <path d={shapes[seed % 3]} fill={light} opacity="0.18" transform="translate(10 7) scale(1.35) translate(-10 -7)" style={{ filter: "blur(1.5px)" }} />
      <path d={shapes[seed % 3]} fill={`color-mix(in srgb, ${tint} 45%, #121016)`} stroke={GOLD} strokeWidth="0.5" strokeOpacity="0.7" strokeLinejoin="round" />
      <path d={facets[seed % 3]} fill="none" stroke={light} strokeWidth="0.35" opacity="0.45" />
    </svg>
  );
};

/** Shared paint for the tub's two halves (ids differ per half so both can sit in the page). */
const TubDefs: React.FC<{ id: string; theme: TemperTheme }> = ({ id, theme }) => (
  <defs>
    {/* Staves turning round the curve: dark at both sides, lit left of the middle. */}
    <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#170e08" />
      <stop offset="0.13" stopColor="#4a2e19" />
      <stop offset="0.34" stopColor="#9a683c" />
      <stop offset="0.6" stopColor="#6e4627" />
      <stop offset="0.86" stopColor="#2f1d0e" />
      <stop offset="1" stopColor="#120b06" />
    </linearGradient>
    <linearGradient id={`${id}d`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity="0.34" />
      <stop offset="0.16" stopColor="#000" stopOpacity="0" />
      <stop offset="0.7" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity="0.5" />
    </linearGradient>
    <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#14110f" />
      <stop offset="0.36" stopColor="#8d8676" />
      <stop offset="0.5" stopColor="#4c463d" />
      <stop offset="1" stopColor="#0f0d0c" />
    </linearGradient>
    <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#3a2414" />
      <stop offset="0.36" stopColor="#b98a58" />
      <stop offset="0.7" stopColor="#7a5230" />
      <stop offset="1" stopColor="#2a1a0e" />
    </linearGradient>
    <radialGradient id={`${id}l`} cx="0.45" cy="0.4" r="0.75">
      <stop offset="0" stopColor={theme.light} stopOpacity={theme.sand ? 0.55 : 0.85} />
      <stop offset="0.45" stopColor={theme.tint} />
      <stop offset="1" stopColor={`color-mix(in srgb, ${theme.tint} 55%, #0c0a08)`} />
    </radialGradient>
    <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={theme.tint} stopOpacity="0.72" />
      <stop offset="1" stopColor={`color-mix(in srgb, ${theme.tint} 62%, #0c0a08)`} />
    </linearGradient>
    <radialGradient id={`${id}s`}>
      <stop offset="0" stopColor="#060404" stopOpacity="0.62" />
      <stop offset="0.6" stopColor="#060404" stopOpacity="0.3" />
      <stop offset="1" stopColor="#060404" stopOpacity="0" />
    </radialGradient>
  </defs>
);

const SVG_BOX = "absolute inset-0 h-full w-full overflow-visible";

/** Behind you: the tub's shadow on the floor, its far inside wall, the brew (or sand) and the back of the rim. */
const TubBack: React.FC<{ theme: TemperTheme }> = ({ theme }) => {
  const id = `tb${useId().replace(/:/g, "")}`;
  const T = TUB;
  return (
    <>
    <svg viewBox="0 0 150 130" className={SVG_BOX} aria-hidden="true">
      <TubDefs id={id} theme={theme} />
      <ellipse cx={T.cx} cy={T.foot + 3.5} rx={T.frx + 18} ry="7" fill={`url(#${id}s)`} />
      {/* The far inside wall, in shadow, with the brew's light on it. */}
      <ellipse cx={T.cx} cy={T.rim} rx={T.rx - 1} ry={T.ry - 0.6} fill="#1a110b" />
      <ellipse cx={T.cx} cy={T.rim} rx={T.rx - 1} ry={T.ry - 0.6} fill={theme.light} opacity={theme.sand ? 0.05 : 0.12} />
      <ellipse cx={T.cx} cy={T.water} rx={T.wrx} ry={T.wry} fill={`url(#${id}l)`} />
      {theme.sand ? (
        // Cold iron sand: grains and a few glints.
        <g>
          {Array.from({ length: 34 }, (_, i) => {
            const a = i * 2.399;
            const r = Math.sqrt((i + 0.5) / 34);
            return <circle key={i} cx={T.cx + Math.cos(a) * r * (T.wrx - 3)} cy={T.water + Math.sin(a) * r * (T.wry - 1.5)} r={i % 5 === 0 ? 0.8 : 0.55} fill={i % 3 === 0 ? "#e6eaf2" : "#22252b"} opacity={i % 3 === 0 ? 0.75 : 0.6} />;
          })}
        </g>
      ) : (
        // The brew's surface: a pale sheen and slow rings spreading from where you sit.
        <g>
          <ellipse cx={T.cx - 9} cy={T.water - 2.2} rx="13" ry="1.8" fill="#fff" opacity="0.22" />
        </g>
      )}
      {/* The back of the rim: its thickness, and a lit top edge. */}
      <path d={`M${T.cx - T.rx} ${T.rim} A ${T.rx} ${T.ry} 0 0 1 ${T.cx + T.rx} ${T.rim}`} fill="none" stroke={`url(#${id}r)`} strokeWidth="3" />
      <path d={`M${T.cx - T.rx} ${T.rim - 1.3} A ${T.rx} ${T.ry} 0 0 1 ${T.cx + T.rx} ${T.rim - 1.3}`} fill="none" stroke="#f0d9a8" strokeWidth="0.45" opacity="0.55" />
    </svg>
    {!theme.sand && (
      // Slow rings spreading over the brew from where you sit (live, so outside the drawing).
      <div className="tm-water" style={{ left: `${((T.cx - T.wrx) / 150) * 100}%`, top: `${((T.water - T.wry) / 130) * 100}%`, width: `${((T.wrx * 2) / 150) * 100}%`, height: `${((T.wry * 2) / 130) * 100}%`, ["--tm-l" as string]: theme.light }}>
        <i className="tm-ripple" />
        <i className="tm-ripple tm-ripple-b" />
      </div>
    )}
    </>
  );
};

/** In front of you: the near half of the brew closing round your chest, the front rim, the staves and their hoops. */
const TubFront: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  const id = `tf${useId().replace(/:/g, "")}`;
  const T = TUB;
  const staves = [-0.86, -0.68, -0.48, -0.26, -0.04, 0.2, 0.42, 0.62, 0.8, 0.93];
  const top = (t: number) => [T.cx + T.rx * t, T.rim + T.ry * Math.sqrt(1 - t * t)] as const;
  const bot = (t: number) => [T.cx + T.frx * t, T.foot + T.fry * Math.sqrt(1 - t * t)] as const;
  const wall = `M${T.cx - T.rx} ${T.rim} A ${T.rx} ${T.ry} 0 0 0 ${T.cx + T.rx} ${T.rim} L${T.cx + T.frx} ${T.foot} A ${T.frx} ${T.fry} 0 0 1 ${T.cx - T.frx} ${T.foot} Z`;
  const hoop = (f: number) => {
    const y = T.rim + (T.foot - T.rim) * f;
    const rx = T.rx + (T.frx - T.rx) * f + 0.6;
    const ry = T.ry + (T.fry - T.ry) * f;
    return `M${T.cx - rx} ${y} A ${rx} ${ry} 0 0 0 ${T.cx + rx} ${y}`;
  };
  return (
    <svg viewBox="0 0 150 130" className={SVG_BOX} aria-hidden="true">
      <TubDefs id={id} theme={theme} />
      <g ref={(el) => void (refs.current.prop = el)}>
        {/* The near half of the surface, over you: you rise out of it. */}
        <path d={`M${T.cx - T.wrx} ${T.water} A ${T.wrx} ${T.wry} 0 0 0 ${T.cx + T.wrx} ${T.water} Z`} fill={`url(#${id}f)`} />
        {theme.sand ? (
          <g>
            {/* The sand heaped against your chest. */}
            <path d={`M${T.cx - 22} ${T.water + 1} Q ${T.cx - 10} ${T.water - 5} ${T.cx} ${T.water - 4.4} Q ${T.cx + 11} ${T.water - 5} ${T.cx + 23} ${T.water + 1} Q ${T.cx} ${T.water + 6} ${T.cx - 22} ${T.water + 1} Z`} fill={`color-mix(in srgb, ${theme.tint} 82%, #0c0a08)`} />
            <path d={`M${T.cx - 20} ${T.water - 0.6} Q ${T.cx - 9} ${T.water - 4.6} ${T.cx} ${T.water - 4.2} Q ${T.cx + 9} ${T.water - 4.6} ${T.cx + 19} ${T.water - 0.8}`} fill="none" stroke={theme.light} strokeWidth="0.5" opacity="0.5" />
            {Array.from({ length: 13 }, (_, i) => (
              <circle key={i} cx={T.cx - 24 + i * 4} cy={T.water + 1.6 + ((i * 7) % 3)} r="0.55" fill={i % 2 ? "#e6eaf2" : "#1c1e22"} opacity="0.7" />
            ))}
          </g>
        ) : (
          <g>
            {/* Where you break the surface: a dark line of wet cloth, a ring of light round it. */}
            <path d={`M${T.cx - 16} ${T.water + 0.6} A 16 3 0 0 0 ${T.cx + 16} ${T.water + 0.6}`} fill="none" stroke={theme.light} strokeWidth="0.8" opacity="0.8" />
            <path d={`M${T.cx - 25} ${T.water + 1.2} A 25 4.6 0 0 0 ${T.cx + 25} ${T.water + 1.2}`} fill="none" stroke={theme.light} strokeWidth="0.5" opacity="0.32" />
          </g>
        )}
        {/* The staves. */}
        <path d={wall} fill={`url(#${id}w)`} />
        {staves.map((t, i) => {
          const [x1, y1] = top(t);
          const [x2, y2] = bot(t);
          return (
            <g key={i}>
              <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#120b07" strokeWidth="0.7" opacity="0.6" />
              <path d={`M${x1 + 0.6} ${y1} L${x2 + 0.6} ${y2}`} stroke="#e8c79a" strokeWidth="0.3" opacity="0.22" />
              <path d={`M${x1 + 3.2} ${y1 + 4 + (i % 3) * 3} L${x2 + 2.8} ${y2 - 6 - (i % 2) * 5}`} stroke="#1a0f08" strokeWidth="0.35" opacity="0.22" />
            </g>
          );
        })}
        <path d={wall} fill={`url(#${id}d)`} />
        {/* Two iron hoops, lit where the light falls. */}
        {[0.26, 0.74].map((f) => (
          <g key={f}>
            <path d={hoop(f)} fill="none" stroke="#0c0a08" strokeWidth="4.2" opacity="0.35" transform="translate(0 0.9)" />
            <path d={hoop(f)} fill="none" stroke={`url(#${id}h)`} strokeWidth="3.4" />
            <path d={hoop(f)} fill="none" stroke="#f2ecdc" strokeWidth="0.4" opacity="0.4" transform="translate(0 -1.2)" />
          </g>
        ))}
        {[-0.5, 0.1, 0.66].map((t) => {
          const y = T.rim + (T.foot - T.rim) * 0.26;
          const rx = T.rx + (T.frx - T.rx) * 0.26;
          const ry = T.ry + (T.fry - T.ry) * 0.26;
          return <circle key={t} cx={T.cx + rx * t} cy={y + ry * Math.sqrt(1 - t * t)} r="0.8" fill="#bdb6a4" stroke="#0c0a08" strokeWidth="0.25" />;
        })}
        {/* The front of the rim: a band with thickness, its top catching the light. */}
        <path
          d={`M${T.cx - T.rx} ${T.rim} A ${T.rx} ${T.ry} 0 0 0 ${T.cx + T.rx} ${T.rim} L${T.cx + T.rx - 3} ${T.rim + 0.2} A ${T.rx - 3} ${T.ry - 1.6} 0 0 1 ${T.cx - T.rx + 3} ${T.rim + 0.2} Z`}
          fill={`url(#${id}r)`}
        />
        <path d={`M${T.cx - T.rx} ${T.rim} A ${T.rx} ${T.ry} 0 0 0 ${T.cx + T.rx} ${T.rim}`} fill="none" stroke="#1a100a" strokeWidth="0.6" opacity="0.7" transform="translate(0 0.5)" />
        <path d={`M${T.cx - T.rx + 4} ${T.rim + 1.6} A ${T.rx - 3} ${T.ry - 1.6} 0 0 0 ${T.cx + 6} ${T.rim + T.ry - 1.5}`} fill="none" stroke="#ffe9bd" strokeWidth="0.5" opacity="0.6" />
        {/* The brew's colour thrown on the inside of the rim. */}
        <path d={`M${T.cx - T.rx + 3} ${T.rim + 0.2} A ${T.rx - 3} ${T.ry - 1.6} 0 0 0 ${T.cx + T.rx - 3} ${T.rim + 0.2}`} fill="none" stroke={theme.light} strokeWidth="0.6" opacity={theme.sand ? 0.15 : 0.4} />
      </g>
    </svg>
  );
};

export interface TemperRefs {
  prop: SVGGElement | null;
  /** The golden pulse over you (masked to the feathered portrait). */
  aura: HTMLDivElement | null;
}

/** What stands behind you (drawn before you). */
export const TemperBack: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  if (theme.kind === "drum") {
    return (
      <svg viewBox="0 0 120 110" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <g ref={(el) => void (refs.current.prop = el)} style={{ transformOrigin: "60px 60px", transformBox: "view-box" }}>
          <path d="M30 104 L40 84 M90 104 L80 84" stroke="#241a14" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 104 L40 84 M90 104 L80 84" stroke={GOLD} strokeWidth="0.4" opacity="0.5" />
          <ellipse filter="url(#tm-grain)" cx="60" cy="58" rx="40" ry="38" fill="#4a1814" stroke={GOLD} strokeOpacity="0.75" strokeWidth="0.7" />
          <ellipse cx="60" cy="58" rx="37" ry="35" fill="none" stroke={GOLD} strokeWidth="0.4" opacity="0.45" />
          <defs>
            <Grain id="tm-grain" />
            <radialGradient id="tm-skin" cx="0.42" cy="0.38" r="0.7">
              <stop offset="0" stopColor="#d6c49c" />
              <stop offset="0.7" stopColor="#b9a47a" />
              <stop offset="1" stopColor="#8a7552" />
            </radialGradient>
          </defs>
          <ellipse filter="url(#tm-grain)" cx="60" cy="58" rx="32" ry="30" fill="url(#tm-skin)" stroke={GOLD} strokeWidth="0.6" />
          <ellipse cx="60" cy="58" rx="32" ry="30" fill={theme.tint} opacity="0.1" />
          <circle cx="60" cy="58" r="13" fill="none" stroke="#9a2a1e" strokeWidth="0.9" opacity="0.8" />
          <circle cx="60" cy="58" r="10.5" fill="none" stroke="#9a2a1e" strokeWidth="0.4" opacity="0.6" />
          <path d="M60 47.5 Q 66 52.5 60 58 Q 54 63.5 60 68.5" fill="none" stroke="#9a2a1e" strokeWidth="0.9" opacity="0.8" strokeLinecap="round" />
          <circle cx="60" cy="52.5" r="1.4" fill="#9a2a1e" opacity="0.75" />
          <circle cx="60" cy="63.5" r="1.4" fill="none" stroke="#9a2a1e" strokeWidth="0.5" opacity="0.75" />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return <circle key={i} cx={60 + Math.cos(a) * 34.5} cy={58 + Math.sin(a) * 32.5} r="1.1" fill="#ecc66e" stroke="#7a5a1e" strokeWidth="0.3" />;
          })}
        </g>
      </svg>
    );
  }
  if (theme.kind === "void") {
    return (
      <div className="tm-void absolute inset-0" style={{ ["--tm" as string]: theme.tint, ["--tm-l" as string]: theme.light }}>
        {[0, 1, 2].map((i) => (
          <i key={i}>
            <SkyStone tint={theme.tint} light={theme.light} seed={i} />
          </i>
        ))}
      </div>
    );
  }
  if (theme.kind === "fire") return <FireBack theme={theme} />;
  if (theme.kind === "tub") return <TubBack theme={theme} />;
  if (theme.kind === "needles") {
    // Fine silver needles hanging in a slow ring around you, points inward, waiting their turn.
    return (
      <div className="tm-orbit absolute" style={{ left: "50%", top: "50%", ["--tm-l" as string]: theme.light }}>
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} style={{ transform: `rotate(${i * 45 + 12}deg) translateX(41px)` }} />
        ))}
      </div>
    );
  }
  return null;
};

const FireBack: React.FC<{ theme: TemperTheme }> = ({ theme }) => {
  const id = `tmf${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 120 60" className="absolute inset-x-0 bottom-0 h-[62%] w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <FlameDefs id={id} tint={theme.tint} light={theme.light} />
      <ellipse cx="60" cy="50" rx="58" ry="16" fill={`url(#${id}g)`} />
      <FireRing id={id} cy={55} rx={50} ry={7} tint={theme.tint} front={false} />
      {[13, 25, 37, 49, 60, 71, 83, 95, 107].map((x, i) => (
        <Flame key={i} id={id} x={x} base={55 - Math.sqrt(Math.max(0, 1 - ((x - 60) / 50) ** 2)) * 7} h={20 + ((i * 5) % 4) * 5} w={7.5} lean={i % 2 ? 0.7 : -0.6} tint={theme.tint} light={theme.light} delay={-i * 0.21} />
      ))}
    </svg>
  );
};

/** What stands in front of you (drawn after you): the tub's front, the near flames, the ice, the needles' glints. */
export const TemperFront: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  if (theme.kind === "tub") {
    return (
      <>
        <TubFront theme={theme} refs={refs} />
        {!theme.sand && (
          <div className="cs-steam tm-steam pointer-events-none absolute" style={{ left: "50%", top: `${((TUB.water - 8) / 130) * 100}%`, ["--tm-l" as string]: theme.light }}>
            <i />
            <i />
            <i />
            <i />
          </div>
        )}
      </>
    );
  }
  if (theme.kind === "ice") {
    return (
      <>
      <svg viewBox="0 0 120 40" className="absolute inset-x-0 bottom-0 h-[34%] w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <g ref={(el) => void (refs.current.prop = el)}>
          <defs>
            <linearGradient id="tm-ice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e6f4fc" stopOpacity="0.7" />
              <stop offset="0.45" stopColor="#7fa6c2" stopOpacity="0.55" />
              <stop offset="1" stopColor="#1e3446" stopOpacity="0.75" />
            </linearGradient>
            <linearGradient id="tm-ice-f" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9cc4de" stopOpacity="0.85" />
              <stop offset="1" stopColor="#16283a" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="tm-icicle" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor="#4a6e88" stopOpacity="0.7" />
              <stop offset="1" stopColor="#f2fbff" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          {/* A block of ice: its top (you stand on it), its front face, the light caught in its edges. */}
          <path d="M3 33 L15 24 L105 24 L117 33 Z" fill="url(#tm-ice)" />
          <path d="M3 33 L117 33 L115 40 L5 40 Z" fill="url(#tm-ice-f)" />
          <path d="M15 24 L105 24" stroke="#ffffff" strokeWidth="0.6" opacity="0.75" />
          <path d="M3 33 L117 33" stroke="#ffffff" strokeWidth="0.8" opacity="0.85" />
          <path d="M3 33 L15 24 M117 33 L105 24" stroke="rgba(242, 248, 255, 0.6)" strokeWidth="0.45" fill="none" />
          <path d="M22 26.5 L42 29.5 L38 32 M70 25.5 L90 29 L95 32 M54 27 L60 31.5" stroke="#f2fbff" strokeWidth="0.45" opacity="0.7" fill="none" />
          <path d="M28 25 L48 25 M66 25 L82 25" stroke="#ffffff" strokeWidth="0.9" opacity="0.35" strokeLinecap="round" />
          {[12, 24, 33, 47, 58, 66, 79, 91, 103, 110].map((x, i) => (
            <path key={x} d={`M${x} 33.4 L${x + (i % 2 ? 1.5 : -1)} ${37 + (i % 3)}`} stroke="#eaf7ff" strokeWidth="0.4" opacity="0.5" />
          ))}
          <path d="M8 35 L30 35.6 M84 36 L112 35.2" stroke="#ffffff" strokeWidth="0.5" opacity="0.4" strokeLinecap="round" />
          {/* Crystals grown at its corners. */}
          {[
            [9, 31, 3.2, 20],
            [15, 30, 2.6, 12],
            [21, 31.5, 2.2, 8],
            [97, 31.5, 2.2, 9],
            [103, 30, 2.8, 14],
            [109, 31, 3.2, 22],
          ].map(([x, y, w, h], i) => (
            <g key={i}>
              <path d={`M${x - w} ${y} L${x + (i < 3 ? -0.8 : 0.8)} ${y - h} L${x + w} ${y} Z`} fill="url(#tm-icicle)" stroke="rgba(242, 251, 255, 0.8)" strokeWidth="0.4" strokeLinejoin="round" />
              <path d={`M${x + (i < 3 ? -0.8 : 0.8)} ${y - h + 1} L${x} ${y - 0.5}`} stroke="#ffffff" strokeWidth="0.35" opacity="0.65" />
            </g>
          ))}
        </g>
      </svg>
      {/* Cold mist creeping off the ice. */}
      <div className="tm-mist pointer-events-none absolute inset-x-0 bottom-0">
        <i />
        <i />
        <i />
      </div>
      </>
    );
  }
  if (theme.kind === "fire") return <FireFront theme={theme} refs={refs} />;
  return null;
};

const FireFront: React.FC<{ theme: TemperTheme; refs: React.MutableRefObject<TemperRefs> }> = ({ theme, refs }) => {
  const id = `tmf${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 120 40" className="absolute inset-x-0 bottom-0 h-[34%] w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <FlameDefs id={id} tint={theme.tint} light={theme.light} />
      <g ref={(el) => void (refs.current.prop = el)} style={{ transformOrigin: "60px 40px", transformBox: "view-box" }}>
        {[14, 27, 41, 79, 93, 106].map((x, i) => (
          <Flame key={i} id={id} x={x} base={33 + Math.sqrt(Math.max(0, 1 - ((x - 60) / 50) ** 2)) * 5} h={15 + ((i * 3) % 3) * 4} w={7} lean={i % 2 ? -0.7 : 0.6} tint={theme.tint} light={theme.light} delay={-i * 0.27} />
        ))}
        {/* Low flames across the front, so the ring burns all the way round without hiding you. */}
        {[52, 62, 70].map((x, i) => (
          <Flame key={x} id={id} x={x} base={38} h={8 + (i % 2) * 3} w={5.5} lean={i % 2 ? 0.6 : -0.6} tint={theme.tint} light={theme.light} delay={-i * 0.33 - 0.1} />
        ))}
        <FireRing id={id} cy={33} rx={50} ry={6} tint={theme.tint} front={true} />
      </g>
    </svg>
  );
};

/** A soft puff in a colour (the dust speck is a blurred oval: a flat colour made it a hard brown disc). */
const SOFT = (c: string) => `radial-gradient(closest-side, color-mix(in srgb, ${c} 70%, transparent), color-mix(in srgb, ${c} 0%, transparent))`;

/** One beat of the trial. `scene` is the scene's box, `hero` the hero's box (both relative to it). */
export function temperBeat(theme: TemperTheme, fx: HTMLDivElement | null, refs: TemperRefs, world: HTMLElement | null, heroEl: HTMLElement | null, reduced: boolean) {
  const h = boxIn(heroEl, world);
  // The body hardens: a golden pulse runs through you, a small shudder.
  play(refs.aura, [{ opacity: 0 }, { opacity: 0.55, offset: 0.25 }, { opacity: 0 }], { duration: 900, easing: "ease-out" });
  if (!reduced) play(heroEl, [{ transform: "none" }, { transform: "translate3d(-1.5px, 0, 0)", offset: 0.2 }, { transform: "translate3d(1.5px, 0, 0)", offset: 0.4 }, { transform: "none" }], { duration: 300 });
  const cx = h.x + h.w / 2;
  switch (theme.kind) {
    case "tub": {
      // The surface, in the scene: where the tub's box puts it.
      const prop = boxIn(refs.prop, world);
      const wy = prop.h ? prop.y + 3 : h.y + h.h * 0.5;
      const wx = prop.w ? prop.x + prop.w / 2 : cx;
      if (theme.sand) {
        // The sand shifts and settles round you: soft puffs of it, a few grains thrown up.
        puffs(fx, wx, wy, "dust", 5, SOFT("#9aa0ac"));
        puffs(fx, wx, wy - 2, "drop", 4, "#d4d9e2");
      } else {
        puffs(fx, wx + (Math.random() - 0.5) * 30, wy - 2, "mote", 4, theme.light);
        const el = spawn(fx, "tm-ring", wx, wy + 1, { borderColor: theme.light });
        if (el) removeOnEnd(el.animate([{ opacity: 0.85, transform: "translate(-50%, -50%) scale(0.45)" }, { opacity: 0, transform: "translate(-50%, -50%) scale(1.9)" }], { duration: 1300, easing: "ease-out" }), el);
      }
      break;
    }
    case "scrub": {
      // The hide worked down the body: warm strokes cross the chest and arms, bristle dust flies off.
      for (let i = 0; i < 3; i++) {
        const sx = cx + (i - 1) * h.w * 0.13;
        const sy = h.y + h.h * (0.3 + i * 0.1);
        const el = spawn(fx, "tm-stroke", sx, sy, { background: `linear-gradient(90deg, transparent, ${theme.light} 35%, #ffb070 65%, transparent)`, rotate: `${i % 2 ? 28 : -28}deg` });
        if (!el) break;
        const dir = i % 2 ? 1 : -1;
        removeOnEnd(
          el.animate(
            [
              { opacity: 0, transform: `translate(-50%, -50%) translate3d(${-12 * dir}px, -9px, 0) scaleX(0.5)` },
              { opacity: 0.95, transform: "translate(-50%, -50%) translate3d(0, 0, 0) scaleX(1)", offset: 0.45 },
              { opacity: 0, transform: `translate(-50%, -50%) translate3d(${12 * dir}px, 9px, 0) scaleX(0.6)` },
            ],
            { duration: 520, delay: i * 170, easing: "ease-in-out", fill: "backwards" }
          ),
          el
        );
      }
      const flush = spawn(fx, "tm-flush", cx, h.y + h.h * 0.3);
      if (flush)
        removeOnEnd(
          flush.animate(
            [
              { opacity: 0, transform: "translate(-50%, -50%) translate3d(0, 0, 0)" },
              { opacity: 1, transform: `translate(-50%, -50%) translate3d(0, ${h.h * 0.1}px, 0)`, offset: 0.3 },
              { opacity: 0.8, transform: `translate(-50%, -50%) translate3d(0, ${h.h * 0.26}px, 0)`, offset: 0.7 },
              { opacity: 0, transform: `translate(-50%, -50%) translate3d(0, ${h.h * 0.34}px, 0)` },
            ],
            { duration: 1100, easing: "ease-in-out" }
          ),
          flush
        );
      window.setTimeout(() => puffs(fx, cx, h.y + h.h * 0.48, "dust", 5, SOFT(theme.light)), 260);
      window.setTimeout(() => puffs(fx, cx, h.y + h.h * 0.36, "mote", 2, "#ffd9b0"), 420);
      break;
    }
    case "fire":
      puffs(fx, cx + (Math.random() - 0.5) * h.w, h.y + h.h * 0.85, "mote", 7, theme.light);
      if (!reduced) play(refs.prop, [{ transform: "scale(1)" }, { transform: "scale(1.08, 1.25)", offset: 0.3 }, { transform: "scale(1)" }], { duration: 600 });
      break;
    case "ice":
      for (let i = 0; i < 6; i++) {
        const el = spawn(fx, "tm-frost", cx + (Math.random() - 0.5) * h.w * 0.9, h.y + h.h * (0.4 + Math.random() * 0.5));
        if (el) removeOnEnd(el.animate([{ opacity: 0, transform: "scale(0.3) rotate(0deg)" }, { opacity: 1, transform: "scale(1) rotate(30deg)", offset: 0.4 }, { opacity: 0, transform: "scale(0.6) rotate(60deg)" }], { duration: 900, delay: i * 60, fill: "backwards" }), el);
      }
      puffs(fx, h.x + h.w * 0.6, h.y + h.h * 0.22, "mote", 3, "rgba(255,255,255,0.9)");
      break;
    case "void": {
      const el = spawn(fx, "tm-press", cx, h.y + h.h * 0.5, { borderColor: theme.light });
      if (el) removeOnEnd(el.animate([{ opacity: 0, transform: "translate(-50%, -50%) scale(2.2)" }, { opacity: 0.8, transform: "translate(-50%, -50%) scale(1.4)", offset: 0.5 }, { opacity: 0, transform: "translate(-50%, -50%) scale(0.7)" }], { duration: 1100, easing: "ease-in" }), el);
      if (!reduced) play(heroEl, [{ transform: "none" }, { transform: "scale(1, 0.97)", offset: 0.5 }, { transform: "none" }], { duration: 1100, easing: "ease-in-out" });
      break;
    }
    case "drum": {
      if (!reduced) play(refs.prop, [{ transform: "scale(1)" }, { transform: "scale(1.05)", offset: 0.12 }, { transform: "scale(0.99)", offset: 0.35 }, { transform: "scale(1)" }], { duration: 500, easing: "ease-out" });
      ring(fx, cx, h.y + h.h * 0.5);
      window.setTimeout(() => ring(fx, cx, h.y + h.h * 0.5), 140);
      break;
    }
    case "needles": {
      // Two needles leave the ring and go in at acupoints (shoulder, chest, arm, hip…): each lands with a gold spark
      // and its point glows a moment.
      const first = Math.floor(Math.random() * ACUPOINTS.length);
      for (let i = 0; i < 2; i++) {
        const [px, py] = ACUPOINTS[(first + i * 3) % ACUPOINTS.length];
        const tx = h.x + h.w * px;
        const ty = h.y + h.h * py;
        const ang = Math.atan2(ty - (h.y + h.h * 0.42), tx - cx) + (Math.random() - 0.5) * 0.5;
        const from = 40;
        // The needle sits on its point and is turned to face you: it flies along its own length, and stays in a moment.
        const el = spawn(fx, "tm-needle", tx + Math.cos(ang) * from, ty + Math.sin(ang) * from);
        if (!el) break;
        const turn = `rotate(${(ang * 180) / Math.PI + 180}deg)`;
        const a = el.animate(
          [
            { opacity: 0, transform: `${turn} translate3d(0, 0, 0)` },
            { opacity: 1, transform: `${turn} translate3d(0, 0, 0)`, offset: 0.1 },
            { opacity: 1, transform: `${turn} translate3d(${from}px, 0, 0)`, offset: 0.34, easing: "linear" },
            { opacity: 1, transform: `${turn} translate3d(${from}px, 0, 0)`, offset: 0.86 },
            { opacity: 0, transform: `${turn} translate3d(${from}px, 0, 0)` },
          ],
          { duration: 1450, delay: i * 240, easing: "cubic-bezier(0.6, 0, 0.9, 0.6)", fill: "backwards" }
        );
        removeOnEnd(a, el);
        window.setTimeout(() => {
          const g = spawn(fx, "tm-point", tx, ty);
          if (g) removeOnEnd(g.animate([{ opacity: 0, transform: "translate(-50%,-50%) scale(0.2)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1.25)", offset: 0.22 }, { opacity: 0.85, transform: "translate(-50%,-50%) scale(0.8)", offset: 0.6 }, { opacity: 0, transform: "translate(-50%,-50%) scale(0.6)" }], { duration: 900 }), g);
        }, 480 + i * 240);
      }
      break;
    }
    case "rest":
      break;
  }
}

/** Where the needles go in, as fractions of your figure's box (the horse stance). */
const ACUPOINTS: [number, number][] = [
  [0.44, 0.27],
  [0.63, 0.28],
  [0.54, 0.36],
  [0.36, 0.4],
  [0.7, 0.42],
  [0.5, 0.47],
  [0.42, 0.56],
  [0.62, 0.57],
];

/** A session completes: a surge of light through you and gold rising. */
export function temperDone(theme: TemperTheme, fx: HTMLDivElement | null, refs: TemperRefs, world: HTMLElement | null, heroEl: HTMLElement | null) {
  let h = boxIn(heroEl, world);
  // In a tub you sit sunk in it: the light rises from the brew.
  const prop = theme.kind === "tub" ? boxIn(refs.prop, world) : null;
  if (prop?.w) h = { x: prop.x, y: prop.y - 40, w: prop.w, h: 48 };
  play(refs.aura, [{ opacity: 0 }, { opacity: 0.95, offset: 0.2 }, { opacity: 0.6, offset: 0.5 }, { opacity: 0 }], { duration: 1500, easing: "ease-out" });
  const col = spawn(fx, "cs-column", h.x + h.w / 2, h.y + h.h);
  if (col) removeOnEnd(col.animate([{ opacity: 0, transform: "translate(-50%, -100%) scaleY(0.2)" }, { opacity: 0.9, transform: "translate(-50%, -100%) scaleY(1)", offset: 0.3 }, { opacity: 0, transform: "translate(-50%, -100%) scaleY(1.1)" }], { duration: 1400, easing: "ease-out" }), col);
  ring(fx, h.x + h.w / 2, h.y + h.h - 4);
  puffs(fx, h.x + h.w / 2, h.y + h.h * 0.6, "mote", 12, "#ffe8a0");
}
