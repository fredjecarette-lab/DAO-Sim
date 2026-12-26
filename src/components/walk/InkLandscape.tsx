import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import walkPaper from "../../art/walk-paper.webp";
import { artFor } from "../../data/artRegistry";

/**
 * Painted layers dropped in at src/art/gemini/walk/<layer>.webp replace the drawn ones (same tile
 * size, seamless left-to-right, transparent above the land). See docs/art-guides/walk_guide.png:
 * the near layer's stone path must follow the guide's curve, because the walker stands on it.
 */
const WALK_ART = {
  sky: artFor("walk", "sky"),
  far: artFor("walk", "far"),
  mid: artFor("walk", "mid"),
  near: artFor("walk", "near"),
  fore: artFor("walk", "fore"),
};

type WalkLayer = keyof typeof WALK_ART;
const LAYERS: WalkLayer[] = ["sky", "far", "mid", "near", "fore"];

/**
 * A region's own strip (walk/<zone id>_<layer>, same sizes as the ridge's), shown on the road there; any layer not yet
 * painted keeps the ridge's.
 */
function regionLayers(region?: string): typeof WALK_ART {
  if (!region) return WALK_ART;
  const out = { ...WALK_ART };
  for (const l of LAYERS) out[l] = artFor("walk", `${region}_${l}`) ?? WALK_ART[l];
  return out;
}

/** The scene's pictures, for warming up before the Walk tab first opens (App). */
export const walkSceneArt = (): (string | undefined)[] => [walkPaper, ...Object.values(WALK_ART)];

/**
 * Shan-shui ink-wash landscape for the Spirit Walk (Cultivate › Walk).
 *
 * The scene is a stack of seamless, horizontally tiled SVG layers (far peaks,
 * mid cliffs + waterfall, near ridge with the stone path, foreground rocks).
 * Each layer travels at its own speed per stride (parallax) and glides with a
 * compositor-only CSS transform; under prefers-reduced-motion it simply jumps.
 * Everything here is decorative (aria-hidden); the panel owns the UI.
 */

export const SCENE_H = 280;
export const GLIDE_MS = 900;
const GLIDE_EASE = "cubic-bezier(0.33, 0.02, 0.2, 1)";

const C = {
  paper: "#f2f0ea",
  paper2: "#f8f7f3",
  ink: "#15151a",
  ink2: "#43434b",
  ink3: "#7b7a82",
  wash: "#7f8a99",
  washPale: "#b8bec7",
  gold: "#d6bc7c",
  vermilion: "#a8322a",
  bark: "#6d2d26",
};

type Pt = [number, number];

/* ------------------------------------------------------------------ utils */

function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r1 = (n: number) => Math.round(n * 10) / 10;
const TAU = Math.PI * 2;
const mod = (n: number, m: number) => ((n % m) + m) % m;

/** Catmull-Rom spline through the points, as an SVG path (open). */
function smooth(pts: Pt[]): string {
  if (pts.length < 2) return "";
  let d = `M${r1(pts[0][0])},${r1(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += `C${r1(c1x)},${r1(c1y)} ${r1(c2x)},${r1(c2y)} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return d;
}

/** Copies of an element centred at x (half-width w) needed so a tile of width T wraps seamlessly. */
function wraps(x: number, w: number, T: number): number[] {
  const out = [0];
  if (x - w < 0) out.push(T);
  if (x + w > T) out.push(-T);
  return out;
}

/* ------------------------------------------------------------ brush forms */

interface PeakSpec {
  cx: number;
  top: number;
  hw: number;
  base: number;
  lean?: number;
  round?: number;
  seed: number;
}

/** Shan-shui peak outline: steep flanks, rounded crown, a little lean and rock jitter. */
function peakSides(p: PeakSpec): { left: Pt[]; right: Pt[]; apex: Pt } {
  const r = rng(p.seed);
  const N = 10;
  const h = p.base - p.top;
  const lean = p.lean ?? 0;
  const round = p.round ?? 0.7;
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let i = 0; i < N; i++) {
    const t = i / N;
    const y = p.base - h * t;
    const prof = Math.pow(Math.cos((t * Math.PI) / 2), round);
    const shift = lean * h * t;
    const ledgeL = r() < 0.28 ? 1.12 : 1;
    const ledgeR = r() < 0.28 ? 1.12 : 1;
    left.push([p.cx + shift - p.hw * prof * (0.92 + r() * 0.16) * ledgeL, y + (r() - 0.5) * 3]);
    right.push([p.cx + shift + p.hw * prof * (0.92 + r() * 0.16) * ledgeR, y + (r() - 0.5) * 3]);
  }
  const apex: Pt = [p.cx + lean * h + (r() - 0.5) * p.hw * 0.12, p.top];
  return { left, right, apex };
}

const Peak: React.FC<{
  spec: PeakSpec;
  fill: string;
  shade: string;
  line: string;
  lineW?: number;
  texture?: number;
  dots?: number;
}> = ({ spec, fill, shade, line, lineW = 1.3, texture = 6, dots = 0 }) => {
  const { left, right, apex } = peakSides(spec);
  const outline = [...left, apex, ...[...right].reverse()];
  const body = smooth(outline) + "Z";
  // Shadow volume on the right flank gives the rock its turn.
  const inner = peakSides({
    ...spec,
    cx: spec.cx + spec.hw * 0.3,
    hw: spec.hw * 0.55,
    top: spec.top + (spec.base - spec.top) * 0.16,
    seed: spec.seed + 7,
  });
  const innerBody = smooth([...inner.left, inner.apex, ...[...inner.right].reverse()]) + "Z";
  const r = rng(spec.seed + 101);
  const h = spec.base - spec.top;
  const strokes: string[] = [];
  for (let i = 0; i < texture; i++) {
    const t = 0.12 + r() * 0.62;
    const side = r() < 0.6 ? 1 : -1;
    const prof = Math.pow(Math.cos((t * Math.PI) / 2), spec.round ?? 0.7);
    const x = spec.cx + (spec.lean ?? 0) * h * t + side * spec.hw * prof * (0.25 + r() * 0.5);
    const y = spec.base - h * t;
    const len = 6 + r() * 12;
    strokes.push(
      `M${r1(x)},${r1(y)}q${r1(side * 2.5)},${r1(len * 0.45)} ${r1(side * (1 + r() * 4))},${r1(len)}`
    );
  }
  const r2 = rng(spec.seed + 303);
  const dotEls: Pt[] = [];
  for (let i = 0; i < dots; i++) {
    const t = 0.72 + r2() * 0.26;
    const prof = Math.pow(Math.cos((t * Math.PI) / 2), spec.round ?? 0.7);
    dotEls.push([
      spec.cx + (spec.lean ?? 0) * h * t + (r2() - 0.5) * 2 * spec.hw * prof,
      spec.base - h * t + r2() * 3,
    ]);
  }
  return (
    <g>
      <path d={body} fill={fill} />
      <path d={innerBody} fill={shade} />
      <path d={smooth([left[3], ...left.slice(4), apex])} fill="none" stroke={line} strokeWidth={lineW} strokeLinecap="round" />
      <path
        d={smooth([apex, ...[...right].reverse().slice(0, 5)])}
        fill="none"
        stroke={line}
        strokeWidth={lineW * 0.6}
        strokeLinecap="round"
        opacity={0.7}
      />
      <path d={strokes.join("")} fill="none" stroke={line} strokeWidth={0.9} strokeLinecap="round" opacity={0.55} />
      {dotEls.map(([x, y], i) => (
        <ellipse key={i} cx={r1(x)} cy={r1(y)} rx={1.3} ry={0.9} fill={C.ink} opacity={0.75} />
      ))}
    </g>
  );
};

/** Soft cloud band: overlapping ellipses with a radial paper-white wash. */
const CloudBand: React.FC<{ x: number; y: number; w: number; h: number; grad: string; seed: number; puffs?: number }> = ({
  x,
  y,
  w,
  h,
  grad,
  seed,
  puffs = 5,
}) => {
  const r = rng(seed);
  return (
    <g>
      {Array.from({ length: puffs }, (_, i) => {
        const px = x - w / 2 + (w * (i + 0.5)) / puffs + (r() - 0.5) * (w / puffs) * 0.6;
        const rx = (w / puffs) * (0.9 + r() * 0.7);
        const ry = h * (0.55 + r() * 0.5);
        return <ellipse key={i} cx={r1(px)} cy={r1(y + (r() - 0.5) * h * 0.5)} rx={r1(rx)} ry={r1(ry)} fill={`url(#${grad})`} />;
      })}
    </g>
  );
};

/** Irregular closed blob (ink pad / wash). */
function blob(cx: number, cy: number, rx: number, ry: number, r: () => number, n = 10): string {
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const k = 0.82 + r() * 0.3;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k * (Math.sin(a) > 0 ? 0.7 : 1)]);
  }
  return smooth([...pts, pts[0], pts[1]]) + "Z";
}

/** Pine needle cluster: a grey wash pad crowned by radiating needle fans. */
function needleCluster(cx: number, cy: number, w: number, r: () => number): { wash: string; fans: string } {
  const wash = blob(cx, cy + w * 0.06, w * 1.05, w * 0.3, r);
  let fans = "";
  const nf = Math.max(2, Math.round(w / 5.5));
  for (let f = 0; f < nf; f++) {
    const fx = cx - w * 0.78 + (w * 1.56 * (f + 0.5)) / nf + (r() - 0.5) * 2.5;
    const fy = cy + (r() - 0.5) * w * 0.16;
    const rad = w * (0.3 + r() * 0.16);
    const k = 9 + Math.floor(r() * 4);
    for (let i = 0; i < k; i++) {
      const a = Math.PI * (0.94 + (1.12 * i) / (k - 1));
      const len = rad * (0.7 + r() * 0.4);
      fans += `M${r1(fx)},${r1(fy)}l${r1(Math.cos(a) * len)},${r1(Math.sin(a) * len)}`;
    }
  }
  return { wash, fans };
}

/** Gnarled pine: tapered red-brown trunk, crooked limbs, needle clusters. */
const Pine: React.FC<{ x: number; y: number; h: number; lean: number; seed: number; scale?: number }> = ({
  x,
  y,
  h,
  lean,
  seed,
  scale = 1,
}) => {
  const r = rng(seed);
  const P0: Pt = [x, y];
  const P1: Pt = [x + lean * h * 0.7 + (r() - 0.5) * 8, y - h * 0.33];
  const P2: Pt = [x - lean * h * 0.45 + (r() - 0.5) * 10, y - h * 0.68];
  const P3: Pt = [x + lean * h * 0.35, y - h];
  const at = (t: number): Pt => {
    const u = 1 - t;
    return [
      u * u * u * P0[0] + 3 * u * u * t * P1[0] + 3 * u * t * t * P2[0] + t * t * t * P3[0],
      u * u * u * P0[1] + 3 * u * u * t * P1[1] + 3 * u * t * t * P2[1] + t * t * t * P3[1],
    ];
  };
  const L: Pt[] = [];
  const R: Pt[] = [];
  const S = 14;
  for (let i = 0; i <= S; i++) {
    const t = i / S;
    const [cx, cy] = at(t);
    const [nx, ny] = at(Math.min(1, t + 0.02));
    const [px, py] = at(Math.max(0, t - 0.02));
    const dx = nx - px;
    const dy = ny - py;
    const len = Math.hypot(dx, dy) || 1;
    const flare = i === 0 ? 1.9 : i === 1 ? 1.25 : 1;
    const wdt = (5.2 * Math.pow(1 - t, 1.1) + 0.8) * scale * flare * (0.88 + r() * 0.24);
    L.push([cx - (dy / len) * wdt, cy + (dx / len) * wdt]);
    R.push([cx + (dy / len) * wdt, cy - (dx / len) * wdt]);
  }
  const trunk = smooth([...L, ...[...R].reverse()]) + "Z";
  const limbs: string[] = [];
  const clusters: { wash: string; fans: string }[] = [];
  const limbTs = [0.38, 0.5, 0.63, 0.74, 0.86];
  limbTs.forEach((t, i) => {
    const [bx, by] = at(t);
    const dir = i % 2 === 0 ? -Math.sign(lean || 1) : Math.sign(lean || 1);
    const len = h * (0.4 - t * 0.24) * (0.75 + r() * 0.5);
    const ex = bx + dir * len;
    const ey = by - len * (0.1 + r() * 0.25);
    const mx = bx + dir * len * 0.45;
    const my = by + 3 + r() * 5;
    limbs.push(`M${r1(bx)},${r1(by)}Q${r1(mx)},${r1(my)} ${r1(ex)},${r1(ey)}`);
    // a twig back toward the trunk, then two clusters along the limb
    clusters.push(needleCluster(ex, ey - 1.5, (10 + r() * 6) * scale, r));
    clusters.push(needleCluster(mx + dir * 2, my - 4.5, (6.5 + r() * 4) * scale, r));
  });
  clusters.push(needleCluster(P3[0], P3[1] - 1, 12 * scale, r));
  clusters.push(needleCluster(P3[0] - 5, P3[1] + 6, 8 * scale, r));
  let bark = "";
  for (let i = 0; i < 10; i++) {
    const [bx, by] = at(0.04 + r() * 0.7);
    const s = 1.6 + r() * 1.4;
    bark += `M${r1(bx - s)},${r1(by)}q${r1(s)},${r1(-s * 0.9)} ${r1(s * 2)},${r1(s * 0.2)}`;
  }
  return (
    <g>
      <path d={limbs.join("")} fill="none" stroke={C.bark} strokeWidth={2.6 * scale} strokeLinecap="round" />
      <path d={limbs.join("")} fill="none" stroke={C.ink} strokeWidth={0.8} strokeLinecap="round" opacity={0.7} transform="translate(0,1)" />
      <path d={trunk} fill={C.bark} stroke={C.ink} strokeWidth={1} strokeLinejoin="round" />
      <path d={smooth(R)} fill="none" stroke={C.ink} strokeWidth={1.8 * scale} opacity={0.55} strokeLinecap="round" />
      <path d={bark} fill="none" stroke={C.ink} strokeWidth={0.8} opacity={0.75} strokeLinecap="round" />
      <path d={clusters.map((c) => c.wash).join("")} fill={C.ink2} opacity={0.5} />
      <path d={clusters.map((c) => c.fans).join("")} fill="none" stroke={C.ink} strokeWidth={0.7} strokeLinecap="round" opacity={0.92} />
    </g>
  );
};

/** Small distant pine silhouette for cliff tops. */
const TinyPine: React.FC<{ x: number; y: number; s?: number; fill?: string }> = ({ x, y, s = 1, fill = C.ink }) => (
  <g transform={`translate(${r1(x)},${r1(y)}) scale(${s})`} fill={fill}>
    <path d="M-0.6,0 L-0.4,-14 L0.5,-14 L0.7,0Z" />
    <ellipse cx={-3} cy={-6} rx={4.5} ry={1.6} />
    <ellipse cx={2.5} cy={-9} rx={4} ry={1.5} />
    <ellipse cx={-1.5} cy={-12} rx={3.5} ry={1.4} />
    <ellipse cx={0.3} cy={-14.5} rx={2.6} ry={1.2} />
  </g>
);

/** Foreground boulder: dark ink mass with pale planes, a heavy contour, moss dots and grass. */
const Boulder: React.FC<{ x: number; base: number; w: number; h: number; seed: number; grad: string }> = ({
  x,
  base,
  w,
  h,
  seed,
  grad,
}) => {
  const r = rng(seed);
  const pts: Pt[] = [];
  const n = 8;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const a = Math.PI + t * Math.PI;
    pts.push([x + Math.cos(a) * w * (0.85 + r() * 0.25), base + Math.sin(a) * h * (0.75 + r() * 0.35)]);
  }
  const top = smooth(pts);
  const shape = `${top}L${r1(x + w)},${base + 14}L${r1(x - w)},${base + 14}Z`;
  let planes = "";
  for (let i = 0; i < 3; i++) {
    const px = x - w * 0.55 + r() * w * 0.9;
    const py = base - h * (0.35 + r() * 0.35);
    planes += `M${r1(px)},${r1(py)}q${r1(4 + r() * 5)},${r1(-3 - r() * 2)} ${r1(10 + r() * 8)},${r1(1 + r() * 3)}`;
  }
  let fibres = "";
  for (let i = 0; i < 6; i++) {
    const fx = x + (r() - 0.35) * w * 1.3;
    const fy = base - h * (0.2 + r() * 0.55);
    fibres += `M${r1(fx)},${r1(fy)}q${r1(-2 - r() * 3)},${r1(4 + r() * 4)} ${r1(-1 - r() * 3)},${r1(9 + r() * 7)}`;
  }
  let grass = "";
  for (let i = 0; i < 9; i++) {
    const gx = x + (r() < 0.5 ? -1 : 1) * w * (0.6 + r() * 0.5);
    const gh = 6 + r() * 9;
    grass += `M${r1(gx)},${base + 4}q${r1((r() - 0.5) * 3)},${r1(-gh * 0.6)} ${r1((r() - 0.3) * 8)},${r1(-gh)}`;
  }
  const dotsR = rng(seed + 9);
  return (
    <g>
      <path d={shape} fill={`url(#${grad})`} />
      <path d={planes} fill="none" stroke={C.paper2} strokeWidth={2.2} strokeLinecap="round" opacity={0.22} />
      <path d={fibres} fill="none" stroke={C.ink} strokeWidth={1} strokeLinecap="round" opacity={0.6} />
      <path d={top} fill="none" stroke={C.ink} strokeWidth={2.4} strokeLinecap="round" />
      <path d={grass} fill="none" stroke={C.ink} strokeWidth={1} strokeLinecap="round" opacity={0.9} />
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx={r1(x + (dotsR() - 0.5) * w * 1.2)} cy={r1(base - h * (0.82 + dotsR() * 0.12))} rx={1.7} ry={1.05} fill={C.ink} />
      ))}
    </g>
  );
};

/* ----------------------------------------------------------- the layers */

interface LayerDef {
  tile: number;
  /** px travelled per stride */
  speed: number;
  /** where along the strip the walk begins (frames the opening view) */
  start: number;
}

export const FAR: LayerDef = { tile: 960, speed: 9, start: 40 };
export const MID: LayerDef = { tile: 800, speed: 24, start: 150 };
export const NEAR: LayerDef = { tile: 600, speed: 56, start: 0 };
export const FORE: LayerDef = { tile: 840, speed: 92, start: 0 };

/** Crest of the near ridge and the stone path along it (periodic in NEAR.tile). */
const crestY = (x: number) =>
  205 +
  9 * Math.sin((TAU * 2 * x) / NEAR.tile + 0.4) +
  5 * Math.sin((TAU * 3 * x) / NEAR.tile + 1.7) +
  2 * Math.sin((TAU * 7 * x) / NEAR.tile);
const PATH_DROP = 2;
export const pathY = (x: number) => crestY(mod(x, NEAR.tile)) + PATH_DROP;

function FarLayer({ id }: { id: string }) {
  const T = FAR.tile;
  const base = 186;
  const peaks: Omit<PeakSpec, "base">[] = [
    { cx: 70, top: 78, hw: 44, seed: 11, lean: 0.06 },
    { cx: 128, top: 34, hw: 58, seed: 12, lean: -0.05, round: 0.6 },
    { cx: 196, top: 62, hw: 46, seed: 13, lean: 0.1 },
    { cx: 252, top: 96, hw: 40, seed: 14 },
    { cx: 440, top: 88, hw: 50, seed: 15, lean: -0.08 },
    { cx: 502, top: 46, hw: 54, seed: 16, lean: 0.04, round: 0.62 },
    { cx: 566, top: 74, hw: 44, seed: 17, lean: 0.12 },
    { cx: 730, top: 70, hw: 52, seed: 18, lean: -0.1 },
    { cx: 800, top: 28, hw: 62, seed: 19, lean: 0.05, round: 0.58 },
    { cx: 872, top: 66, hw: 46, seed: 20, lean: 0.08 },
    { cx: 932, top: 100, hw: 40, seed: 21 },
  ];
  const back: Pt[] = [];
  for (let x = 0; x <= T; x += 24) {
    back.push([x, 150 + 9 * Math.sin((TAU * 3 * x) / T + 0.6) + 6 * Math.sin((TAU * 7 * x) / T + 2.1)]);
  }
  return (
    <>
      <defs>
        <linearGradient id={`${id}fg`} gradientUnits="userSpaceOnUse" x1="0" y1="28" x2="0" y2={base}>
          <stop offset="0" stopColor={C.wash} stopOpacity={0.62} />
          <stop offset="0.45" stopColor={C.washPale} stopOpacity={0.42} />
          <stop offset="1" stopColor={C.washPale} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}fs`} gradientUnits="userSpaceOnUse" x1="0" y1="28" x2="0" y2={base - 20}>
          <stop offset="0" stopColor="#5d6672" stopOpacity={0.5} />
          <stop offset="1" stopColor={C.washPale} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}fl`} gradientUnits="userSpaceOnUse" x1="0" y1="28" x2="0" y2={base - 30}>
          <stop offset="0" stopColor="#4c535e" stopOpacity={0.75} />
          <stop offset="1" stopColor="#4c535e" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}fb`} gradientUnits="userSpaceOnUse" x1="0" y1="130" x2="0" y2="190">
          <stop offset="0" stopColor={C.washPale} stopOpacity={0.4} />
          <stop offset="1" stopColor={C.washPale} stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`${id}fc`}>
          <stop offset="0" stopColor={C.paper2} stopOpacity={0.95} />
          <stop offset="0.6" stopColor={C.paper2} stopOpacity={0.6} />
          <stop offset="1" stopColor={C.paper2} stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={`${smooth(back)}L${T},200L0,200Z`} fill={`url(#${id}fb)`} />
      {peaks.flatMap((p) =>
        wraps(p.cx, p.hw * 1.3, T).map((dx) => (
          <Peak
            key={`${p.seed}_${dx}`}
            spec={{ ...p, cx: p.cx + dx, base }}
            fill={`url(#${id}fg)`}
            shade={`url(#${id}fs)`}
            line={`url(#${id}fl)`}
            lineW={1.1}
            texture={4}
          />
        ))
      )}
      {/* distant vermilion pagoda on a shoulder of the middle massif */}
      <g transform="translate(521,74) scale(1.35)">
        <path d="M-2.6,14 L-2.2,-1 L2.2,-1 L2.6,14Z" fill={C.ink2} opacity={0.75} />
        {[
          [0, 7.5],
          [5, 6.4],
          [10, 5.3],
        ].map(([dy, w]) => (
          <g key={dy}>
            <path
              d={`M${-w},${dy + 0.6}Q${-w * 0.55},${dy - 0.2} ${-w * 0.42},${dy - 2.2}L${w * 0.42},${dy - 2.2}Q${w * 0.55},${dy - 0.2} ${w},${dy + 0.6}Q0,${dy - 0.6} ${-w},${dy + 0.6}Z`}
              fill={C.vermilion}
            />
            <rect x={-w * 0.32} y={dy + 0.4} width={w * 0.64} height={2.6} fill={C.ink2} opacity={0.6} />
          </g>
        ))}
        <path d="M0,-6.5 L0,-2" stroke={C.ink2} strokeWidth={0.7} />
        <circle cx={0} cy={-6.8} r={0.7} fill={C.vermilion} />
      </g>
      {/* birds */}
      <g fill="none" stroke={C.ink2} strokeWidth={0.9} strokeLinecap="round" opacity={0.75}>
        {[
          [330, 52, 1],
          [346, 46, 0.8],
          [356, 58, 0.7],
          [372, 50, 0.6],
          [660, 38, 0.75],
          [672, 44, 0.6],
        ].map(([bx, by, s], i) => (
          <path key={i} d={`M${bx - 5 * s},${by - 1.5 * s}q${2.5 * s},${-2 * s} ${5 * s},${1.5 * s}q${2.5 * s},${-3.5 * s} ${5 * s},${-1.5 * s}`} />
        ))}
      </g>
      <CloudBand x={320} y={172} w={300} h={14} grad={`${id}fc`} seed={5} puffs={6} />
      <CloudBand x={640} y={160} w={220} h={11} grad={`${id}fc`} seed={6} puffs={4} />
      <CloudBand x={900} y={176} w={260} h={13} grad={`${id}fc`} seed={7} puffs={5} />
      <CloudBand x={-60} y={176} w={260} h={13} grad={`${id}fc`} seed={7} puffs={5} />
    </>
  );
}

function MidLayer({ id }: { id: string }) {
  const T = MID.tile;
  const base = 214;
  const cliffs: Omit<PeakSpec, "base">[] = [
    { cx: 70, top: 150, hw: 70, seed: 41, lean: 0.05, round: 0.5 },
    { cx: 252, top: 70, hw: 72, seed: 42, lean: 0.06, round: 0.45 },
    { cx: 192, top: 118, hw: 50, seed: 43, lean: -0.1, round: 0.6 },
    { cx: 404, top: 96, hw: 66, seed: 44, lean: -0.08, round: 0.45 },
    { cx: 470, top: 140, hw: 52, seed: 45, round: 0.6 },
    { cx: 600, top: 104, hw: 34, seed: 46, lean: 0.1, round: 0.5 },
    { cx: 650, top: 124, hw: 32, seed: 47, lean: -0.08, round: 0.55 },
    { cx: 720, top: 146, hw: 60, seed: 48, round: 0.6 },
  ];
  const fallX = 330;
  // river: meanders from the falls across the tile
  const riverTop: Pt[] = [];
  const riverBot: Pt[] = [];
  for (let x = -20; x <= T + 20; x += 40) {
    const y = 203 + 3 * Math.sin((TAU * 2 * x) / T + 1) + 2 * Math.sin((TAU * 5 * x) / T);
    const w = 6 + 2 * Math.sin((TAU * 3 * x) / T);
    riverTop.push([x, y - w / 2]);
    riverBot.push([x, y + w / 2]);
  }
  let ripples = "";
  const rr = rng(77);
  for (let i = 0; i < 26; i++) {
    const x = rr() * T;
    const y = 203 + 3 * Math.sin((TAU * 2 * x) / T + 1) + 2 * Math.sin((TAU * 5 * x) / T) + (rr() - 0.5) * 5;
    ripples += `M${r1(x)},${r1(y)}h${r1(6 + rr() * 14)}`;
  }
  return (
    <>
      <defs>
        <linearGradient id={`${id}mg`} gradientUnits="userSpaceOnUse" x1="0" y1="70" x2="0" y2={base}>
          <stop offset="0" stopColor={C.ink2} stopOpacity={0.78} />
          <stop offset="0.45" stopColor={C.ink3} stopOpacity={0.5} />
          <stop offset="0.85" stopColor="#a3a7ae" stopOpacity={0.12} />
          <stop offset="1" stopColor="#a3a7ae" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}ms`} gradientUnits="userSpaceOnUse" x1="0" y1="70" x2="0" y2={base - 30}>
          <stop offset="0" stopColor={C.ink} stopOpacity={0.6} />
          <stop offset="1" stopColor={C.ink2} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}ml`} gradientUnits="userSpaceOnUse" x1="0" y1="70" x2="0" y2={base - 20}>
          <stop offset="0" stopColor={C.ink} stopOpacity={0.95} />
          <stop offset="1" stopColor={C.ink} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}wf`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.paper2} stopOpacity={0.55} />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="1" stopColor={C.paper2} stopOpacity={0.6} />
        </linearGradient>
        <radialGradient id={`${id}mc`}>
          <stop offset="0" stopColor={C.paper2} stopOpacity={1} />
          <stop offset="0.55" stopColor={C.paper2} stopOpacity={0.75} />
          <stop offset="1" stopColor={C.paper2} stopOpacity={0} />
        </radialGradient>
      </defs>
      {cliffs.flatMap((p) =>
        wraps(p.cx, p.hw * 1.3, T).map((dx) => (
          <Peak
            key={`${p.seed}_${dx}`}
            spec={{ ...p, cx: p.cx + dx, base }}
            fill={`url(#${id}mg)`}
            shade={`url(#${id}ms)`}
            line={`url(#${id}ml)`}
            lineW={1.6}
            texture={11}
            dots={p.top < 130 ? 7 : 3}
          />
        ))
      )}
      {/* pines on the spires */}
      <TinyPine x={598} y={106} s={1} />
      <TinyPine x={610} y={110} s={0.75} />
      <TinyPine x={250} y={73} s={1.1} />
      <TinyPine x={266} y={78} s={0.8} />
      <TinyPine x={652} y={127} s={0.7} />
      {/* two-tier waterfall: white water between dark cliff lips, dropping into mist */}
      <path d={`M${fallX - 6},94 q2,24 0,46 L${fallX + 8},142 q-2,-26 0,-48Z`} fill={C.ink} opacity={0.22} />
      <path d={`M${fallX - 3.5},95 q2,24 0.5,46 L${fallX + 5},142 q-1.5,-26 0,-47Z`} fill={`url(#${id}wf)`} />
      <path d={`M${fallX - 7},146 q3,30 -1,56 L${fallX + 13},202 q-3,-30 0,-56Z`} fill={C.ink} opacity={0.18} />
      <path d={`M${fallX - 4.5},146 q3,30 -1,56 L${fallX + 10},204 q-2,-30 0,-58Z`} fill={`url(#${id}wf)`} />
      <g className="sw-fall" fill="none" stroke="#aeb2b8" strokeWidth={0.7} strokeLinecap="round" opacity={0.9}>
        <path d={`M${fallX},98 q1.5,22 0,42`} strokeDasharray="8 6" />
        <path d={`M${fallX + 2.5},98 q1,22 0,42`} strokeDasharray="5 9" />
        <path d={`M${fallX - 1},149 q2.5,28 -1,52`} strokeDasharray="10 7" />
        <path d={`M${fallX + 2.5},149 q1.5,28 0,52`} strokeDasharray="14 9" />
        <path d={`M${fallX + 6},149 q1,28 0.5,52`} strokeDasharray="7 11" />
      </g>
      <path d={`M${fallX - 7},93 q3,26 1,50`} stroke={C.ink} strokeWidth={1.3} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d={`M${fallX + 8},95 q-2,24 0,46`} stroke={C.ink} strokeWidth={1} fill="none" strokeLinecap="round" opacity={0.65} />
      <path d={`M${fallX - 12},143 q10,-3 26,0`} stroke={C.ink} strokeWidth={1.6} fill="none" strokeLinecap="round" opacity={0.8} />
      <path d={`M${fallX - 8},147 q4,26 0,44`} stroke={C.ink} strokeWidth={1.1} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* river */}
      <path d={`${smooth(riverTop)}L${T + 20},230L-20,230Z`} fill={C.paper2} opacity={0.9} />
      <path d={smooth(riverTop)} fill="none" stroke={C.ink2} strokeWidth={0.9} strokeDasharray="22 9 5 12" opacity={0.6} />
      <path d={smooth(riverBot)} fill="none" stroke={C.ink3} strokeWidth={0.7} strokeDasharray="12 16" opacity={0.5} />
      <path d={ripples} stroke="#9ea3ab" strokeWidth={0.7} strokeLinecap="round" opacity={0.85} />
      <CloudBand x={fallX} y={198} w={90} h={9} grad={`${id}mc`} seed={31} puffs={4} />
      <CloudBand x={130} y={168} w={240} h={12} grad={`${id}mc`} seed={32} puffs={5} />
      <CloudBand x={560} y={176} w={280} h={13} grad={`${id}mc`} seed={33} puffs={6} />
    </>
  );
}

function NearLayer({ id }: { id: string }) {
  const T = NEAR.tile;
  const crest: Pt[] = [];
  for (let x = 0; x <= T; x += 8) crest.push([x, crestY(x)]);
  const along = (dy: number) => smooth(crest.map(([x, y]) => [x, y + dy] as Pt));
  const r = rng(91);

  // rock shoulders below the path: contour strokes over a pale wash
  const lumps: { x: number; top: number; w: number; seed: number }[] = [];
  for (let x = 20; x < T - 20; x += 50 + r() * 60) {
    lumps.push({ x, top: crestY(x) + 24 + r() * 14, w: 30 + r() * 26, seed: Math.floor(r() * 1e6) });
  }
  const lumpTop = (l: (typeof lumps)[number], dx: number) => {
    const lr = rng(l.seed);
    // slanting rock shoulder: steep on the left, easing away to the right
    const x0 = l.x + dx;
    const j = () => (lr() - 0.5) * 4;
    const pts: Pt[] = [
      [x0 - l.w, l.top + 30 + j()],
      [x0 - l.w * 0.72, l.top + 9 + j()],
      [x0 - l.w * 0.3, l.top + j() * 0.5],
      [x0 + l.w * 0.25, l.top + 5 + j()],
      [x0 + l.w * 0.7, l.top + 14 + j()],
      [x0 + l.w, l.top + 24 + j()],
    ];
    return smooth(pts);
  };

  // axe-cut texture strokes falling from beneath the path
  let axe = "";
  for (let i = 0; i < 30; i++) {
    const x = r() * T;
    const y0 = crestY(x) + PATH_DROP + 9 + r() * 8;
    const len = 6 + r() * 12;
    const lean = -3 - r() * 5;
    axe += `M${r1(x)},${r1(y0)}q${r1(lean * 0.4)},${r1(len * 0.5)} ${r1(lean)},${r1(len)}l1.5,-1q${r1(-lean * 0.3)},${r1(-len * 0.5)} ${r1(-lean + 0.6)},${r1(-len + 1)}Z`;
  }
  let grass = "";
  for (let i = 0; i < 26; i++) {
    const x = r() * T;
    const y = crestY(x) + PATH_DROP + 6;
    const gh = 3 + r() * 5;
    grass += `M${r1(x)},${r1(y)}q${r1((r() - 0.5) * 2)},${r1(-gh * 0.6)} ${r1((r() - 0.4) * 5)},${r1(-gh)}`;
  }
  let moss = "";
  for (let i = 0; i < 30; i++) {
    const x = r() * T;
    const y = crestY(x) + PATH_DROP + 7 + r() * 3;
    moss += `M${r1(x - 1.4)},${r1(y)}a1.4,0.9 0 1,0 2.8,0a1.4,0.9 0 1,0 -2.8,0`;
  }
  // cracks between paving stones, and pebbles at the path's lip
  let cracks = "";
  for (let x = 6; x < T - 4; x += 9 + r() * 16) {
    const y = crestY(x) + PATH_DROP;
    cracks += `M${r1(x)},${r1(y - 3.4)}l${r1((r() - 0.5) * 1.6)},${r1(3.4 + r() * 3)}`;
  }
  let pebbles = "";
  for (let i = 0; i < 30; i++) {
    const x = r() * T;
    const y = crestY(x) + PATH_DROP + 5.4 + r() * 1.2;
    const rx = 1.1 + r() * 1.7;
    pebbles += `M${r1(x - rx)},${r1(y)}a${r1(rx)},${r1(rx * 0.6)} 0 1,1 ${r1(rx * 2)},0Z`;
  }
  const pines = [
    { x: 116, h: 116, lean: -0.24, seed: 5, scale: 1.05 },
    { x: 404, h: 96, lean: 0.26, seed: 9, scale: 0.95 },
    { x: 436, h: 56, lean: -0.18, seed: 13, scale: 0.7 },
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${id}ng`} gradientUnits="userSpaceOnUse" x1="0" y1="192" x2="0" y2={SCENE_H}>
          <stop offset="0" stopColor={C.ink3} stopOpacity={0.5} />
          <stop offset="0.5" stopColor={C.ink3} stopOpacity={0.3} />
          <stop offset="1" stopColor={C.ink3} stopOpacity={0.12} />
        </linearGradient>
      </defs>
      {/* pale body of the ridge, then ink washes that cling under the path's lip */}
      <path d={`${smooth(crest)}L${T},${SCENE_H}L0,${SCENE_H}Z`} fill={`url(#${id}ng)`} />
      <path d={along(22)} fill="none" stroke={C.ink2} strokeWidth={26} opacity={0.16} />
      <path d={along(15)} fill="none" stroke={C.ink2} strokeWidth={14} opacity={0.3} />
      <path d={along(10)} fill="none" stroke="#24242b" strokeWidth={6} opacity={0.55} />
      {lumps.flatMap((l) =>
        wraps(l.x, l.w, T).map((dx) => {
          const top = lumpTop(l, dx);
          return (
            <g key={`${l.seed}_${dx}`}>
              <path d={top} fill="none" stroke={C.ink2} strokeWidth={9} strokeLinecap="round" opacity={0.12} transform="translate(0,5)" />
              <path d={top} fill="none" stroke={C.ink} strokeWidth={1.3} strokeLinecap="round" opacity={0.6} strokeDasharray="60 6 30 8" />
            </g>
          );
        })
      )}
      <path d={axe} fill={C.ink} opacity={0.38} />
      {/* worn stone path running along the crest */}
      <path d={along(PATH_DROP)} fill="none" stroke="#dcdad3" strokeWidth={9} strokeLinecap="round" />
      <path d={along(PATH_DROP - 1.2)} fill="none" stroke="#f3f2ee" strokeWidth={4} strokeLinecap="round" opacity={0.85} />
      <path d={along(PATH_DROP - 4.2)} fill="none" stroke={C.ink2} strokeWidth={0.8} strokeDasharray="30 12 8 20" opacity={0.45} />
      <path d={cracks} fill="none" stroke={C.ink3} strokeWidth={0.8} strokeLinecap="round" opacity={0.7} />
      <path d={along(PATH_DROP + 4.8)} fill="none" stroke={C.ink} strokeWidth={2} strokeDasharray="34 3 12 4 46 3 18 5" strokeLinecap="round" />
      <path d={grass} fill="none" stroke={C.ink} strokeWidth={0.9} strokeLinecap="round" />
      <path d={moss} fill={C.ink} />
      <path d={pebbles} fill="#cfcdc6" stroke={C.ink} strokeWidth={0.7} />
      {pines.flatMap((p) =>
        wraps(p.x, p.h * 0.6, T).map((dx) => (
          <Pine key={`${p.seed}_${dx}`} x={p.x + dx} y={crestY(p.x) + 2} h={p.h} lean={p.lean} seed={p.seed} scale={p.scale} />
        ))
      )}
    </>
  );
}

/** Tapered ink blade (orchid / grass leaf) rising from below the frame. */
function blade(bx: number, by: number, tx: number, ty: number, w: number, bend: number): string {
  const mx = (bx + tx) / 2 + bend;
  const my = (by + ty) / 2;
  return `M${r1(bx - w)},${r1(by)}Q${r1(mx - w * 0.6)},${r1(my)} ${r1(tx)},${r1(ty)}Q${r1(mx + w * 0.6)},${r1(my + 2)} ${r1(bx + w)},${r1(by)}Z`;
}

function ForeLayer({ id }: { id: string }) {
  const T = FORE.tile;
  const rocks = [
    { x: 58, base: 274, w: 40, h: 20, seed: 3 },
    { x: 452, base: 278, w: 50, h: 19, seed: 6 },
    { x: 712, base: 272, w: 32, h: 17, seed: 8 },
  ];
  const tufts = [
    { x: 100, n: 7, h: 34, seed: 21 },
    { x: 20, n: 4, h: 22, seed: 22 },
    { x: 396, n: 6, h: 30, seed: 23 },
    { x: 508, n: 4, h: 20, seed: 24 },
    { x: 756, n: 8, h: 38, seed: 25 },
    { x: 610, n: 3, h: 16, seed: 26 },
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${id}rg`} gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2={SCENE_H}>
          <stop offset="0" stopColor="#202026" stopOpacity={0.95} />
          <stop offset="0.6" stopColor={C.ink2} stopOpacity={0.8} />
          <stop offset="1" stopColor={C.ink3} stopOpacity={0.4} />
        </linearGradient>
      </defs>
      {rocks.flatMap((k) =>
        wraps(k.x, k.w * 1.2, T).map((dx) => <Boulder key={`${k.seed}_${dx}`} {...k} x={k.x + dx} grad={`${id}rg`} />)
      )}
      {tufts.flatMap((t) =>
        wraps(t.x, t.h, T).map((dx) => {
          const r = rng(t.seed);
          let d = "";
          for (let i = 0; i < t.n; i++) {
            const bx = t.x + dx + (r() - 0.5) * 14;
            const lean = (r() - 0.5) * t.h * 1.4;
            const hh = t.h * (0.5 + r() * 0.6);
            d += blade(bx, SCENE_H + 4, bx + lean, SCENE_H - hh, 1.3 + r() * 0.9, (r() - 0.5) * 10 + lean * 0.3);
          }
          return <path key={`${t.seed}_${dx}`} d={d} fill={C.ink} opacity={0.88} />;
        })
      )}
    </>
  );
}

/* --------------------------------------------------------- motion logic */

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

interface Travel {
  /** Where the layer rests, inside its first tile. */
  x: number;
  /** Gliding to it now. */
  glide: boolean;
  /** The layer's strip (its transform is driven here, not by React). */
  ref: React.RefObject<SVGSVGElement | null>;
}

const translate = (x: number) => `translate3d(${-x}px,0,0)`;
/** A glide that starts already moving: a stride taken while the last one still glides carries its speed on. */
const GLIDE_EASE_CHAIN = "cubic-bezier(0.22, 0.45, 0.3, 1)";

/**
 * Moves a tiled strip one stride at a time (owner, Dec 2026: tapping fast broke the layers apart). Each stride starts a
 * Web Animation from where the strip is now (read once, mid-glide or at rest) to where it should be; the strip repeats
 * every tile, so both ends are brought back into the first tile without any visible jump, and every layer keeps
 * gliding forward together however fast the strides come. Only transform is animated (compositor work).
 */
function useTravel(distance: number, layer: LayerDef, reduced: boolean): Travel {
  const T = layer.tile;
  const ref = useRef<SVGSVGElement | null>(null);
  const last = useRef<{ distance: number; x: number } | null>(null);
  const anim = useRef<Animation | null>(null);
  const [glide, setGlide] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prev = last.current;
    const rest = (x: number) => {
      anim.current?.cancel();
      anim.current = null;
      el.style.transform = translate(x);
      last.current = { distance, x };
    };
    if (!prev) {
      rest(mod(distance, T));
      return;
    }
    if (distance === prev.distance) return;
    const delta = distance - prev.distance;
    if (reduced || delta <= 0 || delta > T || typeof el.animate !== "function") {
      rest(mod(distance, T));
      setGlide(false);
      return;
    }
    const running = anim.current?.playState === "running";
    let from = prev.x;
    if (running) {
      const m = getComputedStyle(el).transform;
      if (m && m !== "none") from = -new DOMMatrixReadOnly(m).m41;
    }
    // Into the first tile (a whole tile further on looks exactly the same), and never more than a tile ahead.
    const shift = Math.floor(from / T) * T;
    from -= shift;
    let to = prev.x - shift + delta;
    while (to - from > T) to -= T;
    while (to < from) to += T;
    anim.current?.cancel();
    el.style.transform = translate(to);
    const a = el.animate([{ transform: translate(from) }, { transform: translate(to) }], {
      duration: GLIDE_MS,
      easing: running ? GLIDE_EASE_CHAIN : GLIDE_EASE,
    });
    anim.current = a;
    last.current = { distance, x: to };
    setGlide(true);
    a.onfinish = () => {
      if (anim.current !== a) return;
      anim.current = null;
      const x = mod(to, T);
      el.style.transform = translate(x);
      last.current = { distance, x };
      setGlide(false);
    };
  }, [distance, T, reduced]);

  useEffect(() => () => anim.current?.cancel(), []);

  return { x: mod(distance, T), glide, ref };
}

const TiledLayer: React.FC<{
  layer: LayerDef;
  travel: Travel;
  width: number;
  render: (id: string) => React.ReactNode;
  className?: string;
  /** A painted tile (drop-in art) used instead of the drawn one. */
  art?: string;
}> = ({ layer, travel, width, render, className, art }) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  // Room for the strip to rest anywhere in its first tile and glide up to a tile further.
  const copies = Math.max(3, Math.ceil((width + 2 * layer.tile) / layer.tile));
  const content = useMemo(
    () => (art ? <image href={art} width={layer.tile} height={SCENE_H} preserveAspectRatio="none" /> : render(id)),
    [render, id, art, layer.tile]
  );
  const W = layer.tile * copies;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute left-0 top-0 will-change-transform ${className ?? ""}`}
      width={W}
      height={SCENE_H}
      viewBox={`0 0 ${W} ${SCENE_H}`}
      ref={travel.ref}
    >
      <defs>
        <clipPath id={`${id}clip`}>
          <rect width={layer.tile} height={SCENE_H} />
        </clipPath>
      </defs>
      <g id={`${id}tile`} clipPath={`url(#${id}clip)`}>
        {content}
      </g>
      {Array.from({ length: copies - 1 }, (_, i) => (
        <use key={i} href={`#${id}tile`} x={layer.tile * (i + 1)} />
      ))}
    </svg>
  );
};

/* ------------------------------------------------------------ the scene */

const renderFar = (id: string) => <FarLayer id={id} />;
const renderMid = (id: string) => <MidLayer id={id} />;
const renderNear = (id: string) => <NearLayer id={id} />;
const renderFore = (id: string) => <ForeLayer id={id} />;

const STARDUST: { x: number; y: number; r: number; o: number; tw: boolean }[] = (() => {
  const r = rng(2024);
  return Array.from({ length: 46 }, () => ({
    x: r() * 100,
    y: 6 + r() * 120,
    r: 0.5 + r() * 1,
    o: 0.4 + r() * 0.5,
    tw: r() < 0.35,
  }));
})();

/** A few four-point gold glints (px from the left edge, so they stay put at any width). */
const GLINTS: [number, number, number][] = [
  [64, 70, 0.9],
  [206, 116, 0.7],
  [236, 96, 0.6],
  [430, 34, 0.8],
  [560, 84, 0.65],
];

const SCENE_CSS = `
@keyframes swTwinkle { 0%,100% { opacity: .25 } 50% { opacity: 1 } }
@keyframes swDrift { 0%,100% { transform: translate3d(-14px,0,0) } 50% { transform: translate3d(14px,0,0) } }
@keyframes swFall { to { stroke-dashoffset: -34 } }
@keyframes swRegion { from { opacity: 0 } }
.sw-region { animation: swRegion 1.6s ease-out backwards; transition: opacity 1.2s ease-out, transform 1.2s ease-out; will-change: transform, opacity; }
@keyframes swScarf { 0%,100% { transform: rotate(0deg) skewY(0deg) } 50% { transform: rotate(-5deg) skewY(4deg) } }
.sw-twinkle { animation: swTwinkle 3.6s ease-in-out infinite; }
.sw-drift { animation: swDrift 18s ease-in-out infinite; }
.sw-drift-slow { animation: swDrift 26s ease-in-out infinite reverse; }
.sw-fall path { animation: swFall 1.1s linear infinite; }
.sw-scarf { animation: swScarf 2.2s ease-in-out infinite; transform-origin: 100% 30%; }
@media (prefers-reduced-motion: reduce) {
  .sw-twinkle, .sw-drift, .sw-drift-slow, .sw-fall path, .sw-scarf, .sw-region { animation: none !important; }
}
`;

export interface InkLandscapeProps {
  walkSteps: number;
  /** Measured scene width in px (layers render enough tiles to cover it). */
  width: number;
  /** Rendered between the near ridge and the foreground rocks (walkers, markers). */
  children?: (nearX: number, glide: boolean) => React.ReactNode;
  /** On the road to a region (its zone id): its own strip, or until that is painted, its painting rising behind the
   *  hills as you near it (`progress` 0-1 along the road). */
  region?: string;
  progress?: number;
}

/** The painted scene itself: paper, sky, four parallax layers, mist and a seal. */
export const InkLandscape: React.FC<InkLandscapeProps> = ({ walkSteps, width, children, region, progress = 0 }) => {
  const art = useMemo(() => regionLayers(region), [region]);
  // No painted sky of its own yet: the region's painting shows faintly through the sky, stronger as you near it.
  const backdrop = region && art.sky === WALK_ART.sky ? artFor("zones", region, "mid") : undefined;
  const pct = Math.max(0, Math.min(1, progress));
  const reduced = usePrefersReducedMotion();
  const far = useTravel(FAR.start + walkSteps * FAR.speed, FAR, reduced);
  const mid = useTravel(MID.start + walkSteps * MID.speed, MID, reduced);
  const near = useTravel(NEAR.start + walkSteps * NEAR.speed, NEAR, reduced);
  const fore = useTravel(FORE.start + walkSteps * FORE.speed, FORE, reduced);
  const gid = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <>
      <style>{SCENE_CSS}</style>
      {/* rice paper + sky */}
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`${gid}sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ecebe7" />
            <stop offset="0.35" stopColor={C.paper2} />
            <stop offset="0.75" stopColor={C.paper} />
            <stop offset="1" stopColor="#e9e7e0" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${gid}sky)`} />
      </svg>
      {/* The painted sky on a still layer of its own: the twinkling glints and dust are drawn in the SVG over it, so
          the painting is not redrawn with every frame of their animation (CLAUDE.md, "Motion"). */}
      {art.sky && (
        <img
          src={art.sky}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover"
          style={{ willChange: "transform" }}
        />
      )}
      <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={`${gid}moon`}>
            <stop offset="0" stopColor={C.gold} stopOpacity={0.28} />
            <stop offset="0.45" stopColor={C.gold} stopOpacity={0.1} />
            <stop offset="1" stopColor={C.gold} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx="62%" cy="62" r="46" fill={`url(#${gid}moon)`} />
        <circle cx="62%" cy="62" r="17" fill={C.paper2} stroke={C.gold} strokeOpacity={0.55} strokeWidth={0.8} />
        <g fill={C.gold} opacity={0.8}>
          {GLINTS.map(([x, y, k], i) => (
            <path
              key={i}
              transform={`translate(${x},${y}) scale(${k})`}
              d="M0,-4 C0.4,-0.8 0.8,-0.4 4,0 C0.8,0.4 0.4,0.8 0,4 C-0.4,0.8 -0.8,0.4 -4,0 C-0.8,-0.4 -0.4,-0.8 0,-4Z"
              className="sw-twinkle"
              style={{ animationDelay: `${i * 1.1}s` }}
            />
          ))}
        </g>
        <g fill={C.gold}>
          {STARDUST.map((s, i) => (
            <circle
              key={i}
              cx={`${s.x}%`}
              cy={s.y}
              r={s.r}
              opacity={s.o}
              className={s.tw ? "sw-twinkle" : undefined}
              style={s.tw ? { animationDelay: `${(i % 7) * 0.5}s` } : undefined}
            />
          ))}
        </g>
      </svg>

      <TiledLayer layer={FAR} travel={far} width={width} render={renderFar} art={art.far} />
      {/* high cloud band drifting between far and mid */}
      <svg aria-hidden="true" focusable="false" className="sw-drift pointer-events-none absolute -inset-x-6 top-[118px] h-[60px] w-[calc(100%+48px)]" preserveAspectRatio="none" viewBox="0 0 400 60">
        <defs>
          <radialGradient id={`${gid}cl`}>
            <stop offset="0" stopColor={C.paper2} stopOpacity={0.85} />
            <stop offset="1" stopColor={C.paper2} stopOpacity={0} />
          </radialGradient>
        </defs>
        <ellipse cx="70" cy="34" rx="90" ry="9" fill={`url(#${gid}cl)`} />
        <ellipse cx="300" cy="26" rx="110" ry="8" fill={`url(#${gid}cl)`} />
      </svg>
      <TiledLayer layer={MID} travel={mid} width={width} render={renderMid} art={art.mid} />
      {backdrop && (
        // The region ahead: its painting rises over the home hills as the road goes on, and pans with the walk.
        <img
          key={region}
          src={backdrop}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="sw-region pointer-events-none absolute left-0 top-0 h-[82%] w-[140%] max-w-none object-cover"
          style={{
            opacity: 0.18 + 0.72 * pct,
            transform: `translateX(${-28.5 * pct}%)`,
            WebkitMaskImage: "linear-gradient(to bottom, #000 55%, transparent)",
            maskImage: "linear-gradient(to bottom, #000 55%, transparent)",
          }}
        />
      )}
      <TiledLayer layer={NEAR} travel={near} width={width} render={renderNear} art={art.near} />
      {children?.(near.x, near.glide)}
      <TiledLayer layer={FORE} travel={fore} width={width} render={renderFore} art={art.fore} />
      {/* ground mist + paper fibres */}
      <div
        aria-hidden="true"
        className="sw-drift-slow pointer-events-none absolute -inset-x-6 bottom-0 h-16"
        style={{
          background:
            "radial-gradient(60% 70% at 25% 100%, rgba(248,247,243,0.85), rgba(248,247,243,0) 72%), radial-gradient(50% 60% at 78% 100%, rgba(248,247,243,0.8), rgba(248,247,243,0) 72%), linear-gradient(rgba(242,240,234,0), rgba(242,240,234,0.55))",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `url(${walkPaper})`,
          backgroundSize: "220px 220px",
          boxShadow: "inset 0 0 40px rgba(67,67,75,0.16)",
        }}
      />
    </>
  );
};
