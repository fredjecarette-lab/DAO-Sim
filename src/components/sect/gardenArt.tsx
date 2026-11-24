// The Herb Terraces' beds and crops, drawn in the same ink-and-wash manner as the rocks and trees of the
// gathering scenes (skills/gatherArt.tsx): a bed of heaped soil with furrows, clods and pebbles behind a
// curb of mossy stones (darker and glinting when tended; cracked earth, weeds and a broken curb while the
// terrace is still in ruins), and every crop drawn by its kind, growing through its stages: a seed pressed
// into the soil, two seed-leaves, the young plant, then the plant in full flower or fruit in its colour.
// Shapes are seeded by bed and crop, so a bed always looks the same.

import { Grain } from "../skills/grain";
import React, { useId } from "react";
import type { CropKey } from "../../types/game";
import type { GrowthStage } from "../../data/garden";
import { Foliage, blob, jag, mix, rng } from "../skills/gatherArt";

const INK = "#1c1915";
/** Organic outlines are hairlines of pale light (like the minigames' ferns), never black ink. */
const HAIR = "rgba(242, 230, 200, 0.5)";
const GOLD = "#d9b465";

type PlantKind = "grass" | "grain" | "lotus" | "orchid" | "chrysanthemum" | "bell" | "berry" | "ginseng" | "peach" | "plum" | "dragonfruit" | "shoot";
const CROP_KIND: Record<string, PlantKind> = {
  grass: "grass",
  lotus: "lotus",
  orchid: "orchid",
  ginseng: "ginseng",
  dewflower: "bell",
  flameberry: "berry",
  goldmillet: "grain",
  frostplum: "plum",
  ashpepper: "berry",
  wyrmfruit: "dragonfruit",
  nightlotus: "lotus",
  thundershoot: "shoot",
  cloudrice: "grain",
  chrysanthemum: "chrysanthemum",
  pantao: "peach",
  chaoslotus: "lotus",
};

// ---------------------------------------------------------------------------------- brush strokes

/** A leaf as one brush stroke: a tapered lens from its base, darker at the base, a pale vein. */
function Leaf({ x, y, len, ang, w, c, vein = true }: { x: number; y: number; len: number; ang: number; w: number; c: string; vein?: boolean }) {
  const a = (ang * Math.PI) / 180;
  const tx = x + Math.cos(a) * len;
  const ty = y + Math.sin(a) * len;
  const nx = -Math.sin(a) * w;
  const ny = Math.cos(a) * w;
  const mx = x + Math.cos(a) * len * 0.45;
  const my = y + Math.sin(a) * len * 0.45;
  const d = `M${x.toFixed(1)} ${y.toFixed(1)} Q${(mx + nx).toFixed(1)} ${(my + ny).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${(mx - nx * 0.8).toFixed(1)} ${(my - ny * 0.8).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} Z`;
  return (
    <g>
      <path d={d} fill={c} stroke={HAIR} strokeWidth="0.4" />
      {/* Shade on the far side of the vein, so each leaf turns in the light */}
      <path d={`M${x.toFixed(1)} ${y.toFixed(1)} Q${(mx - nx * 0.8).toFixed(1)} ${(my - ny * 0.8).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${(mx - nx * 0.1).toFixed(1)} ${(my - ny * 0.1).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} Z`} fill="#000" opacity="0.18" />
      {vein && <path d={`M${x.toFixed(1)} ${y.toFixed(1)} Q${(mx + nx * 0.2).toFixed(1)} ${(my + ny * 0.2).toFixed(1)} ${(x + (tx - x) * 0.85).toFixed(1)} ${(y + (ty - y) * 0.85).toFixed(1)}`} fill="none" stroke={mix(c, "#ffffff", 0.55)} strokeWidth="0.5" opacity="0.85" />}
    </g>
  );
}

/** A flower of `n` petals around (x, y), with a darker heart and a light edge on each petal. */
function Bloom({ x, y, r, n, c, heart, rot = 0, cup = false }: { x: number; y: number; r: number; n: number; c: string; heart: string; rot?: number; cup?: boolean }) {
  const petals = Array.from({ length: n }, (_, i) => {
    const a = rot + (i / n) * 360;
    return (
      <g key={i} transform={`rotate(${a} ${x} ${y})`}>
        <path d={`M${x} ${y} Q${x - r * 0.55} ${y - r * 0.55} ${x} ${y - r} Q${x + r * 0.55} ${y - r * 0.55} ${x} ${y} Z`} fill={c} stroke={mix(c, "#ffffff", 0.5)} strokeWidth="0.4" />
        <path d={`M${x - r * 0.15} ${y - r * 0.6} Q${x} ${y - r * 0.9} ${x + r * 0.15} ${y - r * 0.6}`} fill="none" stroke="#ffffff" strokeWidth="0.45" opacity="0.7" />
      </g>
    );
  });
  return (
    <g transform={cup ? `translate(0 ${r * 0.2}) scale(1 0.7)` : undefined} style={cup ? { transformOrigin: `${x}px ${y}px`, transformBox: "view-box" } : undefined}>
      {petals}
      <circle cx={x} cy={y} r={r * 0.28} fill={heart} stroke={HAIR} strokeWidth="0.35" />
      <circle cx={x - r * 0.08} cy={y - r * 0.08} r={r * 0.1} fill="#fff8d8" opacity="0.9" />
    </g>
  );
}

/** A round fruit or berry with its shine. */
function Fruit({ x, y, r, c }: { x: number; y: number; r: number; c: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} stroke={mix(c, "#000000", 0.5)} strokeWidth="0.5" />
      <ellipse cx={x + r * 0.25} cy={y + r * 0.3} rx={r * 0.6} ry={r * 0.45} fill="#000" opacity="0.15" />
      <ellipse cx={x - r * 0.32} cy={y - r * 0.35} rx={r * 0.32} ry={r * 0.22} fill="#fff" opacity="0.75" />
    </g>
  );
}

const stem = (d: string, c = "#3f6a40", w = 1.1) => <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />;

// ---------------------------------------------------------------------------------- the plants

/** A crop drawn by its kind, at a growth stage, in a 60 × 60 box with the soil line at y = 58. */
export const CropPlant: React.FC<{ crop: CropKey; colour: string; stage: GrowthStage; seed: string }> = ({ crop, colour, stage, seed }) => {
  const r = rng(seed + crop);
  const kind = CROP_KIND[crop] ?? "grass";
  const leaf = kind === "plum" || kind === "peach" ? "#4f7a46" : kind === "dragonfruit" ? "#5f8a4a" : kind === "lotus" ? "#3f7a6a" : "#4a8a52";
  const leafL = mix(leaf, "#e8ecd8", 0.12);
  const leafD = mix(leaf, "#0e120f", 0.4);
  const ripe = stage === "Mature";
  const G = 58; // soil line

  if (stage === "Seed") {
    return (
      <g>
        <ellipse cx="30" cy={G - 0.5} rx="5" ry="1.6" fill="#2a1e14" opacity="0.7" />
        <ellipse cx="30" cy={G - 1.4} rx="2.4" ry="1.6" fill={mix(colour, "#c9a86a", 0.6)} stroke={HAIR} strokeWidth="0.4" />
        <circle cx="29.3" cy={G - 2} r="0.5" fill="#fff" opacity="0.8" />
        {[[-6, 0.4], [5, 0.2], [8, -0.3], [-9, -0.1]].map(([dx, dy], i) => (
          <circle key={i} cx={30 + dx} cy={G - 0.5 + dy} r="0.7" fill="#4a3624" />
        ))}
      </g>
    );
  }
  if (stage === "Sprout") {
    return (
      <g>
        {stem(`M30 ${G} C 30 ${G - 4}, 29.5 ${G - 7}, 30 ${G - 10}`, "#5a8a4a", 1.2)}
        <Leaf x={30} y={G - 10} len={8} ang={-155} w={3.2} c={leafL} />
        <Leaf x={30} y={G - 10} len={8} ang={-25} w={3.2} c={leaf} />
      </g>
    );
  }
  const young = stage === "Growing";
  const s = young ? 0.68 : 1;
  const T = (node: React.ReactNode) => <g transform={`translate(${30 * (1 - s)} ${G * (1 - s)}) scale(${s})`}>{node}</g>;

  switch (kind) {
    case "grass": {
      const blades = Array.from({ length: 11 }, (_, i) => {
        const x = 18 + i * 2.4 + (r() - 0.5) * 1.5;
        const h = 22 + r() * 16;
        const bend = (r() - 0.5) * 18;
        return { d: `M${x} ${G} C ${x + bend * 0.1} ${G - h * 0.5}, ${x + bend * 0.7} ${G - h * 0.8}, ${x + bend} ${G - h}`, tip: [x + bend, G - h] as const, c: i % 3 === 0 ? leafD : i % 2 ? colour : leafL };
      });
      return T(
        <g>
          {blades.map((b, i) => (
            <path key={i} d={b.d} fill="none" stroke={b.c} strokeWidth={1.7 - (i % 3) * 0.3} strokeLinecap="round" />
          ))}
          {ripe &&
            blades.filter((_, i) => i % 3 === 1).map((b, i) => (
              <g key={`d${i}`}>
                <circle cx={b.tip[0]} cy={b.tip[1] + 2} r="1.5" fill="#e8fbff" stroke="#8ab8c8" strokeWidth="0.35" />
                <circle cx={b.tip[0] - 0.4} cy={b.tip[1] + 1.6} r="0.5" fill="#fff" />
              </g>
            ))}
        </g>
      );
    }
    case "grain": {
      const stalks = Array.from({ length: 6 }, (_, i) => ({ x: 20 + i * 4 + (r() - 0.5) * 2, h: 34 + r() * 10, lean: 4 + r() * 5 }));
      return T(
        <g>
          {stalks.map((st, i) => (
            <g key={i}>
              {stem(`M${st.x} ${G} C ${st.x} ${G - st.h * 0.5}, ${st.x + st.lean * 0.3} ${G - st.h * 0.9}, ${st.x + st.lean} ${G - st.h}`, i % 2 ? leaf : leafD, 1)}
              <Leaf x={st.x} y={G - 8 - i} len={11} ang={i % 2 ? -150 : -30} w={1.8} c={leafL} vein={false} />
              {Array.from({ length: ripe ? 6 : 4 }, (_, k) => (
                <ellipse key={k} cx={st.x + st.lean + k * 0.8} cy={G - st.h + 2 + k * 2.3} rx="1.3" ry="2" fill={ripe ? colour : mix(colour, leaf, 0.6)} stroke={mix(colour, "#ffffff", 0.5)} strokeWidth="0.3" transform={`rotate(${20 + k * 4} ${st.x + st.lean + k * 0.8} ${G - st.h + 2 + k * 2.3})`} />
              ))}
            </g>
          ))}
        </g>
      );
    }
    case "lotus":
      return T(
        <g>
          <ellipse cx="30" cy={G - 1} rx="20" ry="3" fill="#5a8a94" opacity="0.5" />
          <path d={`M14 ${G - 3} a 10 3.4 0 1 0 14 1 l -5 -1 Z`} fill={leafD} stroke={HAIR} strokeWidth="0.4" />
          <path d={`M33 ${G - 2} a 11 3.6 0 1 0 14 -2 l -6 0 Z`} fill={leaf} stroke={HAIR} strokeWidth="0.4" />
          <path d={`M21 ${G - 3.5} L 22 ${G - 1.6} M40 ${G - 3} L 40.5 ${G - 1}`} stroke={mix(leaf, "#ffffff", 0.4)} strokeWidth="0.5" />
          {stem(`M30 ${G - 1} C 30 ${G - 12}, 31 ${G - 20}, 30 ${G - 28}`, "#3f6a50", 1.3)}
          {ripe ? (
            <g>
              {[-62, -32, 0, 32, 62].map((a, i) => (
                <path key={i} transform={`rotate(${a} 30 ${G - 26})`} d={`M30 ${G - 26} Q 25 ${G - 34} 30 ${G - 42} Q 35 ${G - 34} 30 ${G - 26} Z`} fill={i % 2 ? colour : mix(colour, "#ffffff", 0.35)} stroke={mix(colour, "#ffffff", 0.5)} strokeWidth="0.45" />
              ))}
              <ellipse cx="30" cy={G - 28} rx="3.2" ry="1.8" fill="#e8c44a" stroke={HAIR} strokeWidth="0.35" />
            </g>
          ) : (
            <path d={`M30 ${G - 27} Q 25 ${G - 33} 30 ${G - 40} Q 35 ${G - 33} 30 ${G - 27} Z`} fill={mix(colour, leaf, 0.4)} stroke={HAIR} strokeWidth="0.4" />
          )}
        </g>
      );
    case "orchid": {
      return T(
        <g>
          {[[-150, 22], [-30, 24], [-118, 18], [-62, 20], [-165, 14]].map(([a, l], i) => (
            <Leaf key={i} x={30} y={G - 1} len={l} ang={a} w={2.2} c={i % 2 ? leaf : leafD} />
          ))}
          {stem(`M30 ${G - 2} C 31 ${G - 18}, 36 ${G - 30}, 44 ${G - 34}`, "#4a6a3a", 0.9)}
          {(ripe ? [[37, G - 28], [41, G - 32], [45, G - 34]] : [[44, G - 34]]).map(([x, y], i) =>
            ripe ? <Bloom key={i} x={x} y={y} r={4.2} n={5} c={colour} heart="#f4e08a" rot={i * 20} /> : <ellipse key={i} cx={x} cy={y} rx="1.8" ry="2.6" fill={mix(colour, leaf, 0.5)} stroke={HAIR} strokeWidth="0.35" />
          )}
        </g>
      );
    }
    case "chrysanthemum":
    case "bell": {
      const heads = [[24, G - 30], [36, G - 34], [30, G - 24]] as const;
      return T(
        <g>
          {heads.map(([x, y], i) => stem(`M30 ${G} C 30 ${G - 10}, ${x} ${y + 12}, ${x} ${y}`, i ? leaf : leafD, 1))}
          {[[-140, 10], [-40, 11], [-120, 8], [-60, 9], [-160, 7], [-20, 8]].map(([a, l], i) => (
            <Leaf key={i} x={30 + (i % 2 ? 1 : -1) * (i * 0.6)} y={G - 4 - i * 3} len={l} ang={a} w={2.8} c={i % 2 ? leaf : leafL} />
          ))}
          {heads.map(([x, y], i) =>
            !ripe ? (
              <ellipse key={i} cx={x} cy={y} rx="2.4" ry="2.8" fill={mix(colour, leaf, 0.55)} stroke={HAIR} strokeWidth="0.35" />
            ) : kind === "chrysanthemum" ? (
              <g key={i}>
                <Bloom x={x} y={y} r={5.4} n={14} c={colour} heart="#c08a2a" rot={i * 13} />
              </g>
            ) : (
              <g key={i}>
                <path d={`M${x - 4} ${y - 2} Q ${x} ${y - 7} ${x + 4} ${y - 2} L ${x + 3} ${y + 3} Q ${x} ${y + 1.5} ${x - 3} ${y + 3} Z`} fill={colour} stroke={mix(colour, "#ffffff", 0.5)} strokeWidth="0.45" />
                <path d={`M${x - 2} ${y - 3} Q ${x} ${y - 5} ${x + 2} ${y - 3}`} fill="none" stroke="#fff" strokeWidth="0.5" opacity="0.8" />
                <circle cx={x} cy={y + 3.6} r="0.9" fill="#f4e08a" />
              </g>
            )
          )}
        </g>
      );
    }
    case "berry":
    case "ginseng": {
      const ginseng = kind === "ginseng";
      return T(
        <g>
          {ginseng ? (
            <>
              {stem(`M30 ${G} C 30 ${G - 14}, 30 ${G - 22}, 30 ${G - 30}`, leafD, 1.2)}
              {[-150, -110, -70, -30].map((a, i) => (
                <g key={i}>
                  {[-14, 0, 14].map((da, k) => (
                    <Leaf key={k} x={30} y={G - 22 + (i % 2) * 2} len={k === 1 ? 12 : 9} ang={a + da} w={2.6} c={k === 1 ? leaf : leafL} />
                  ))}
                </g>
              ))}
            </>
          ) : (
            <Foliage cx={30} cy={G - 16} rx={16} ry={13} leaf={leaf} r={r} />
          )}
          {(ginseng ? [[30, G - 33, 1]] : [[22, G - 18, 0], [36, G - 22, 1], [30, G - 10, 2], [40, G - 12, 3]]).map(([x, y], i) =>
            ripe || ginseng ? (
              <g key={i}>
                {Array.from({ length: ginseng ? 7 : 4 }, (_, k) => {
                  const a = (k / (ginseng ? 7 : 4)) * Math.PI * 2;
                  const rr = ginseng ? 2.4 : 1.8;
                  return <Fruit key={k} x={x + Math.cos(a) * rr} y={y + Math.sin(a) * rr} r={ripe ? 1.7 : 1.2} c={ripe ? colour : mix(colour, leaf, 0.6)} />;
                })}
              </g>
            ) : (
              <circle key={i} cx={x} cy={y} r="1.6" fill={mix(colour, leaf, 0.65)} stroke={HAIR} strokeWidth="0.35" />
            )
          )}
        </g>
      );
    }
    case "peach":
    case "plum":
    case "dragonfruit": {
      const plum = kind === "plum";
      const dragon = kind === "dragonfruit";
      return T(
        <g>
          {/* A young crooked trunk with branches */}
          <path d={`M28 ${G} C 29 ${G - 10}, 27 ${G - 18}, 30 ${G - 26} C 32 ${G - 30}, 34 ${G - 33}, 38 ${G - 36}`} fill="none" stroke="#3a2a1e" strokeWidth="2.6" strokeLinecap="round" />
          <path d={`M30 ${G - 24} C 26 ${G - 30}, 22 ${G - 32}, 18 ${G - 34}`} fill="none" stroke="#3a2a1e" strokeWidth="1.6" strokeLinecap="round" />
          <path d={`M29 ${G - 16} C 34 ${G - 20}, 40 ${G - 22}, 44 ${G - 24}`} fill="none" stroke="#3a2a1e" strokeWidth="1.3" strokeLinecap="round" />
          {!plum && (
            <>
              <Foliage cx={20} cy={G - 36} rx={9} ry={6} leaf={leaf} r={r} />
              <Foliage cx={38} cy={G - 38} rx={10} ry={6.5} leaf={leaf} r={r} />
              <Foliage cx={44} cy={G - 25} rx={7} ry={5} leaf={leafD} r={r} />
            </>
          )}
          {plum &&
            [[18, G - 34], [24, G - 31], [34, G - 34], [38, G - 36], [41, G - 23], [44, G - 24], [30, G - 27]].map(([x, y], i) =>
              ripe ? <Bloom key={i} x={x} y={y} r={2.6} n={5} c={colour} heart="#e8c44a" rot={i * 17} /> : <circle key={i} cx={x} cy={y} r="1.1" fill={mix(colour, "#6a4a3a", 0.4)} />
            )}
          {!plum &&
            ripe &&
            [[20, G - 32], [37, G - 34], [44, G - 21]].map(([x, y], i) =>
              dragon ? (
                <g key={i}>
                  <ellipse cx={x} cy={y} rx="3" ry="3.8" fill={colour} stroke={mix(colour, "#ffffff", 0.5)} strokeWidth="0.45" />
                  {[-1, 1].map((sgn) => (
                    <path key={sgn} d={`M${x + sgn * 2} ${y - 1} q ${sgn * 2.5} -1.5 ${sgn * 3} -4`} fill="none" stroke="#7aa84a" strokeWidth="1" strokeLinecap="round" />
                  ))}
                  <ellipse cx={x - 1} cy={y - 1.4} rx="0.9" ry="0.6" fill="#fff" opacity="0.7" />
                </g>
              ) : (
                <g key={i}>
                  <path d={`M${x} ${y - 3.6} C ${x + 4.5} ${y - 3}, ${x + 4} ${y + 3.6}, ${x} ${y + 3.4} C ${x - 4} ${y + 3.6}, ${x - 4.5} ${y - 3}, ${x} ${y - 3.6} Z`} fill={colour} stroke={mix(colour, "#ffffff", 0.5)} strokeWidth="0.45" />
                  <path d={`M${x} ${y - 3.4} Q ${x + 0.8} ${y} ${x} ${y + 3.2}`} fill="none" stroke={mix(colour, "#ffffff", 0.35)} strokeWidth="0.5" />
                  <ellipse cx={x - 1.4} cy={y - 1.2} rx="1" ry="0.7" fill="#fff" opacity="0.7" />
                  <Leaf x={x} y={y - 3.4} len={4} ang={-40} w={1.3} c={leafL} vein={false} />
                </g>
              )
            )}
        </g>
      );
    }
    case "shoot":
      return T(
        <g>
          {[-1, 1].map((sgn) => (
            <Leaf key={sgn} x={30 + sgn * 3} y={G - 2} len={10} ang={sgn < 0 ? -140 : -40} w={2} c={leafL} />
          ))}
          {Array.from({ length: 5 }, (_, k) => {
            const y0 = G - k * 7;
            const half = 7 - k * 1.2;
            return <path key={k} d={`M${30 - half} ${y0} Q 30 ${y0 - 12 + k} ${30 + half} ${y0} Z`} fill={k % 2 ? colour : mix(colour, "#3a2a1e", 0.35)} stroke={HAIR} strokeWidth="0.4" />;
          })}
          <path d={`M30 ${G - 38} L 30 ${G - 32}`} stroke={mix(colour, "#ffffff", 0.2)} strokeWidth="1.2" strokeLinecap="round" />
          {ripe && <path d={`M35 ${G - 34} l -3 4 h 3 l -3 5`} fill="none" stroke="#fff6b0" strokeWidth="1" strokeLinejoin="round" opacity="0.9" />}
        </g>
      );
  }
};

// ---------------------------------------------------------------------------------- the bed

/** The bed: heaped soil (furrows, clods, pebbles) behind a curb of mossy stones; ruins while closed. */
export const BedArt: React.FC<{ seed: string; open: boolean; wet: boolean; planted: boolean }> = ({ seed, open, wet, planted }) => {
  const id = useId().replace(/:/g, "");
  const r = rng(seed);
  const soilTop = wet ? "#3e2c22" : open ? "#5e4634" : "#6e6458";
  const soilBot = wet ? "#140e0a" : open ? "#221812" : "#34302a";
  const stones = Array.from({ length: 5 }, (_, i) => {
    const x = 1.5 + i * 11.6 + (r() - 0.5) * 1.6;
    const w = 8.6 + r() * 2.4;
    const h = 6.4 + r() * 2;
    return { x, w, h, broken: !open && i === 2 };
  });
  const clods = Array.from({ length: 12 }, () => [10 + r() * 40, 9 + r() * 9, 0.6 + r() * 0.9] as const);
  const furrows = [0, 1, 2].map((k) => jag(9 + k * 2, 11 + k * 3.2, 51 - k * 2, 11 + k * 3.2, 6, 1.2, r));
  const cracks = [jag(14, 12, 24, 17, 4, 2, r), jag(32, 10, 44, 16, 4, 2, r), jag(26, 15, 30, 19, 3, 1.5, r)];
  return (
    <svg viewBox="0 0 60 30" className="absolute inset-x-0 bottom-0 h-[50%] w-full overflow-visible" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}s`} x1="0.2" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor={soilTop} />
          <stop offset="1" stopColor={soilBot} />
        </linearGradient>
        <linearGradient id={`${id}k`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#5c5850" />
          <stop offset="1" stopColor="#25232a" />
        </linearGradient>
        <Grain id={`${id}n`} freq={1.7} />
      </defs>
      <ellipse cx="30" cy="29" rx="31" ry="2.4" fill="#000" opacity="0.25" />
      {/* The soil heap */}
      <path d={blob(30, 16, 27.5, 9.5, 14, r, 0.08)} fill={`url(#${id}s)`} stroke={GOLD} strokeWidth="0.45" strokeOpacity="0.45" filter={`url(#${id}n)`} />
      {open ? (
        <>
          {furrows.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke={wet ? "#0e0a06" : "#1a120c"} strokeWidth="0.8" opacity="0.6" strokeLinecap="round" />
              <path d={d} fill="none" stroke={HAIR} strokeWidth="0.3" opacity="0.55" transform="translate(0 -0.6)" strokeLinecap="round" />
            </g>
          ))}
          {clods.map(([x, y, s], i) => (
            <ellipse key={i} cx={x} cy={y} rx={s} ry={s * 0.7} fill={i % 3 ? (wet ? "#0e0a06" : "#2a1e14") : wet ? "#5a4636" : "#8a7258"} opacity="0.7" />
          ))}
          {!planted && <path d="M18 10 Q30 7.5 42 10" fill="none" stroke={GOLD} strokeWidth="0.35" opacity="0.5" />}
          {wet && (
            <>
              <path d="M14 10.5 Q20 8.6 27 9.4" fill="none" stroke="#c8e4f0" strokeWidth="0.7" opacity="0.7" strokeLinecap="round" />
              <path d="M34 9.6 Q39 8.8 44 10" fill="none" stroke="#c8e4f0" strokeWidth="0.5" opacity="0.55" strokeLinecap="round" />
              <circle cx="22" cy="13" r="0.5" fill="#e8f6ff" />
              <circle cx="38" cy="12" r="0.4" fill="#e8f6ff" />
            </>
          )}
        </>
      ) : (
        <>
          {cracks.map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#3e3428" strokeWidth="0.6" opacity="0.8" />
          ))}
          {/* Weeds, painted in a few quick blades */}
          {[12, 27, 41, 50].map((x, i) => (
            <g key={i}>
              {[-1, 0, 1].map((k) => (
                <path key={k} d={`M${x + k} 16 C ${x + k * 2} ${12 - (i % 2)}, ${x + k * 4} ${9 - (i % 2)}, ${x + k * 6} ${7 - (i % 2) - Math.abs(k)}`} fill="none" stroke={k ? "#4a5a38" : "#3a4a2c"} strokeWidth="0.9" strokeLinecap="round" />
              ))}
            </g>
          ))}
        </>
      )}
      {/* The curb of stones in front (one missing, one tumbled, while in ruins) */}
      <g filter={`url(#${id}n)`}>
      {stones.map((st, i) =>
        st.broken ? (
          <g key={i}>
            <path d={`M${st.x + 1} 28.6 L${st.x + 3} 25.4 L${st.x + 5.6} 26.4 L${st.x + 6.4} 28.6 Z`} fill={`url(#${id}k)`} stroke={GOLD} strokeOpacity="0.55" strokeWidth="0.35" />
          </g>
        ) : (
          <g key={i}>
            <path d={blob(st.x + st.w / 2, 28.6 - st.h / 2, st.w / 2, st.h / 2, 8, r, 0.12)} fill={`url(#${id}k)`} stroke={GOLD} strokeOpacity="0.55" strokeWidth="0.35" />
            <path d={`M${st.x + 1.2} ${28.6 - st.h * 0.7} Q ${st.x + st.w * 0.4} ${28.6 - st.h * 0.95} ${st.x + st.w * 0.7} ${28.6 - st.h * 0.8}`} fill="none" stroke="#fff" strokeWidth="0.45" opacity="0.4" />
            {i % 2 === 0 && <ellipse cx={st.x + st.w * 0.6} cy={28.6 - st.h * 0.92} rx="1.1" ry="0.55" fill="#3a4a2a" opacity="0.85" />}
          </g>
        )
      )}
      </g>
    </svg>
  );
};
