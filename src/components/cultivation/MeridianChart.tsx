import React, { useId, useMemo, useRef, useState } from "react";
import { bakeSvg } from "../ui/bakedSvg";
import { artFor } from "../../data/artRegistry";

const PAINTED_BODY = artFor("cultivation", "meridian_body");
/** Feathers the figure's paper into the panel on all four sides. */
const BODY_MASK = "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent), linear-gradient(to bottom, transparent, #000 6%, #000 94%, transparent)";
import { cx } from "../ui/cx";

/**
 * MeridianChart: ink-wash body chart of the 12 primary meridians and 8 extraordinary
 * vessels, 3 acupoints per channel. Purely presentational: the parent owns all state.
 *
 * Layout convention: yin on the viewer's left (Lung / Pericardium / Heart arm; Spleen /
 * Liver / Kidney + Yin Heel / Yin Linking leg), yang on the right (Large Intestine / Triple
 * Burner / Small Intestine arm; Stomach / Gallbladder / Bladder + Yang Heel / Yang Linking
 * leg). Conception runs the front midline, Thrusting is the core line hugging the dantian,
 * Governing rises from the top of the spine over the crown, Girdle rings the waist.
 * Every path runs in classical flow direction and acupoints[0..2] sit on its `nodes`.
 */

export type ChannelId =
  | "lung" | "large_intestine" | "stomach" | "spleen" | "heart" | "small_intestine"
  | "bladder" | "kidney" | "pericardium" | "triple_burner" | "gallbladder" | "liver"
  | "conception" | "governing" | "thrusting" | "girdle"
  | "yin_linking" | "yang_linking" | "yin_heel" | "yang_heel";
export type AcupointVisualState = "open" | "opening" | "available" | "locked";
export interface ChartChannel {
  id: ChannelId;
  kind: "meridian" | "vessel";
  name: string; // e.g. "Lung Meridian"
  element: "metal" | "wood" | "water" | "fire" | "earth"; // tints the channel when opened
  acupoints: { id: string; name: string; state: AcupointVisualState }[]; // exactly 3, in order along the channel
}
export interface MeridianChartProps {
  channels: ChartChannel[];
  selectedChannelId: ChannelId | null;
  onSelectChannel: (id: ChannelId) => void;
  /** 0..1 fill of the lower dantian glow (dantian reserve fullness). */
  dantianFill: number;
  className?: string;
}

type P = readonly [number, number];
interface ChannelLayout {
  /** Waypoints in the 240×420 viewBox, joined by a smooth Catmull-Rom curve. */
  pts: readonly P[];
  /** Indices into `pts` of the three acupoints (start, middle, end). */
  nodes: readonly [number, number, number];
  closed?: boolean;
}

/* ------------------------------------------------------------------ layout */
const LAYOUT: Record<ChannelId, ChannelLayout> = {
  // Yin arm (viewer-left), chest → fingertips. Lanes outer→inner: Lung, Pericardium, Heart.
  lung: { pts: [[97, 86], [86, 90], [76, 100], [69, 122], [60, 156], [53, 186], [46, 213], [38, 236]], nodes: [0, 4, 7] },
  pericardium: { pts: [[101, 106], [93, 100], [82, 104], [75, 123], [66.5, 157], [59, 186], [52, 215], [47, 249]], nodes: [0, 5, 7] },
  heart: { pts: [[87, 109], [81, 132], [72.5, 158], [64, 188], [57, 215], [55, 244]], nodes: [0, 2, 5] },
  // Yang arm (viewer-right), fingertips → shoulder. Lanes outer→inner: Large Intestine, Triple Burner, Small Intestine.
  large_intestine: { pts: [[198, 247], [194, 214], [187, 186], [180, 156], [172, 124], [167, 104], [164, 95]], nodes: [0, 3, 6] },
  triple_burner: { pts: [[190, 249], [188, 214], [181, 188], [173.5, 157], [165, 124], [161, 104], [158, 88]], nodes: [0, 2, 6] },
  small_intestine: { pts: [[184, 244], [183, 215], [175, 186], [167, 158], [160, 124], [156.5, 108], [155, 100]], nodes: [0, 3, 6] },
  // Yang leg (viewer-right), head → foot. Leg lanes medial→lateral: Stomach, Yang Linking, Gallbladder, Yang Heel, Bladder.
  stomach: { pts: [[129, 38], [133, 49], [131, 62], [134, 76], [133, 108], [131, 150], [130.5, 190], [129, 222], [128.2, 250], [135.3, 318], [138.6, 380], [140, 405]], nodes: [0, 9, 11] },
  gallbladder: { pts: [[133, 29], [139, 21], [142, 33], [141, 46], [138, 60], [141, 74], [140, 104], [137, 150], [137.5, 190], [141, 222], [140.8, 250], [144.5, 300], [145, 340], [145, 380], [149, 406]], nodes: [0, 11, 14] },
  bladder: { pts: [[124, 30], [127, 20], [133, 12], [142, 9], [148.5, 19], [149.5, 36], [147.5, 56], [148.5, 78], [147, 104], [143, 140], [143, 176], [148, 210], [153.5, 250], [154.9, 322], [151.4, 380], [156, 404]], nodes: [0, 13, 15] },
  // Yin leg (viewer-left), foot → torso. Leg lanes lateral→medial: Spleen, Yin Linking, Liver, Yin Heel, Kidney.
  spleen: { pts: [[86, 402], [88.5, 380], [86.8, 340], [85.5, 318], [86.5, 250], [92, 222], [97, 190], [97, 150], [93, 124]], nodes: [0, 3, 8] },
  liver: { pts: [[95, 405], [95, 380], [95, 340], [95.5, 300], [99, 256], [102.5, 228], [102.5, 200], [102.5, 170], [102, 148]], nodes: [0, 3, 8] },
  kidney: { pts: [[102, 403], [101.4, 380], [103.2, 340], [104.5, 322], [106.3, 300], [113, 245], [110, 228], [107, 205], [107.5, 150], [108, 110], [106, 84]], nodes: [0, 3, 10] },
  // Extraordinary vessels.
  conception: { pts: [[120, 231], [120, 200], [120, 160], [120, 112], [120, 80], [120, 49]], nodes: [0, 3, 5] },
  governing: { pts: [[109, 64], [97, 52], [91, 32], [98, 13], [110, 5], [120, 5], [121, 11], [120, 17]], nodes: [0, 5, 7] },
  thrusting: { pts: [[114.5, 224], [112.5, 208], [112, 196], [113, 175], [114, 150], [114, 94]], nodes: [0, 4, 5] },
  girdle: {
    pts: [[92.5, 176], [99, 180.5], [110, 182.3], [125.5, 182.4], [141, 180.5], [147.5, 176], [141, 171.5], [120, 169.5], [99, 171.5]],
    nodes: [0, 3, 5],
    closed: true,
  },
  yin_heel: { pts: [[98.5, 372], [99.1, 340], [100.9, 300], [102.6, 280], [105.5, 250], [105, 238]], nodes: [0, 3, 5] },
  yin_linking: { pts: [[91, 336], [90.1, 300], [92.3, 260], [95, 238]], nodes: [0, 2, 3] },
  yang_heel: { pts: [[151, 380], [149.1, 340], [149.9, 300], [149.2, 280], [147.2, 250], [146, 234]], nodes: [0, 3, 5] },
  yang_linking: { pts: [[141, 345], [139.1, 300], [135.7, 260], [134, 236]], nodes: [0, 2, 3] },
};

/** Paint order of hit paths, bottom → top: long meridians first, short vessels last (on top). */
const HIT_ORDER: ChannelId[] = [
  "bladder", "stomach", "gallbladder", "spleen", "kidney", "liver",
  "large_intestine", "triple_burner", "small_intestine", "lung", "pericardium", "heart",
  "conception", "governing", "thrusting",
  "yin_heel", "yin_linking", "yang_heel", "yang_linking", "girdle",
];

/* Half silhouette (viewer-left): neck → shoulder → arm → torso → leg → crotch, mirrored for the right. */
const HALF_BODY: P[] = [
  [110, 54], [108, 65], [97, 71], [84, 76], [75, 86],
  [70, 104], [64, 130], [57, 156], [50, 186], [44, 212],
  [39, 226], [36, 238], [41, 249], [49, 252], [55, 245], [58, 230], [60, 216],
  [67, 186], [76, 158], [81, 134], [85, 116], [87, 108], [91, 122],
  [92, 142], [93, 160], [93, 176], [89, 194], [87, 212],
  [84, 240], [82, 270], [82, 300], [84, 330], [86, 360], [87, 382],
  [82, 394], [78, 404], [90, 409], [104, 407], [104, 396], [103, 384],
  [104, 360], [106, 330], [109, 300], [113, 270], [116, 245],
];
const BODY: P[] = [...HALF_BODY, [120, 236], ...[...HALF_BODY].reverse().map(([x, y]) => [240 - x, y] as P)];
const DANTIAN: P = [120, 197];

const ELEMENT_COLOR: Record<ChartChannel["element"], string> = {
  metal: "#b9b2a3",
  wood: "#3f7a4a",
  water: "#2f5f8a",
  fire: "#b8452c",
  earth: "#a4772c",
};
const INK = "#231b14";
const GOLD = "#b0832b";
const GOLD_2 = "#d9b465";
const VERMILION = "#a8322a";
const PAPER = "#f8f7f3";

/* ----------------------------------------------------------------- helpers */
const r1 = (n: number) => Math.round(n * 10) / 10;

/** Catmull-Rom spline through the points as cubic Bézier segments [p1, c1, c2, p2]. */
function bezierSegments(pts: readonly P[], closed = false): P[][] {
  const n = pts.length;
  const at = (i: number): P => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const segs: P[][] = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    segs.push([p1, c1, c2, p2]);
  }
  return segs;
}
function curve(pts: readonly P[], closed = false): string {
  const xy = (p: P) => `${r1(p[0])} ${r1(p[1])}`;
  const d = bezierSegments(pts, closed).map(([, c1, c2, p2]) => ` C${xy(c1)} ${xy(c2)} ${xy(p2)}`);
  return `M${xy(pts[0])}${d.join("")}${closed ? " Z" : ""}`;
}
/** Points along the curve (8 per segment) for nearest-channel tap resolution. */
function samples(pts: readonly P[], closed = false): P[] {
  const out: P[] = [];
  for (const [a, b, c, d] of bezierSegments(pts, closed))
    for (let k = 0; k < 8; k++) {
      const t = k / 8, u = 1 - t;
      const w = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      out.push([w[0] * a[0] + w[1] * b[0] + w[2] * c[0] + w[3] * d[0], w[0] * a[1] + w[1] * b[1] + w[2] * c[1] + w[3] * d[1]]);
    }
  out.push(pts[closed ? 0 : pts.length - 1]);
  return out;
}

const CHANNEL_IDS = Object.keys(LAYOUT) as ChannelId[];
const PATHS = Object.fromEntries(CHANNEL_IDS.map((id) => [id, curve(LAYOUT[id].pts, LAYOUT[id].closed)])) as Record<ChannelId, string>;
const SAMPLES = Object.fromEntries(CHANNEL_IDS.map((id) => [id, samples(LAYOUT[id].pts, LAYOUT[id].closed)])) as Record<ChannelId, P[]>;
const BODY_PATH = curve(BODY, true);
/** For docs/art-guides/meridian_body_guide (scripts/meridian-guide.ts): the exact shapes the game draws. */
export const MERIDIAN_GUIDE = { BODY_PATH, PATHS, LAYOUT, DANTIAN };

/**
 * The figure as an ink-wash painting (baked to an image once, no live filters): a brushed ensō
 * circle and golden qi mist behind, a soft wash giving the body volume (darker towards the edges),
 * a double brush outline (broad faint stroke + fine dark line), and a few anatomy strokes.
 */
function silhouetteUrl(): string {
  return bakeSvg(
    "meridian-silhouette-v3",
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 420">
      <defs>
        <filter id="b" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves={2} seed={11} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={2.6} result="d" />
          <feGaussianBlur in="d" stdDeviation={0.3} />
        </filter>
        <filter id="ens" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves={3} seed={4} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={7} result="d" />
          <feGaussianBlur in="d" stdDeviation={0.6} />
        </filter>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={5} />
        </filter>
        <radialGradient id="vol" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#fbf6ea" stopOpacity={0.95} />
          <stop offset="70%" stopColor="#efe4cc" stopOpacity={0.9} />
          <stop offset="100%" stopColor={INK} stopOpacity={0.22} />
        </radialGradient>
        <radialGradient id="m">
          <stop offset="0%" stopColor={GOLD_2} stopOpacity={0.34} />
          <stop offset="60%" stopColor={GOLD_2} stopOpacity={0.12} />
          <stop offset="100%" stopColor={GOLD_2} stopOpacity={0} />
        </radialGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={INK} stopOpacity={0} />
          <stop offset="100%" stopColor={INK} stopOpacity={0.14} />
        </linearGradient>
      </defs>
      {/* Golden qi mist and a brushed ensō circle behind the figure. */}
      <ellipse cx={120} cy={200} rx={112} ry={200} fill="url(#m)" />
      <g filter="url(#ens)" fill="none" stroke={INK} strokeLinecap="round">
        {/* Nearly closed, the brush lifting at the top right, centred on the body. */}
        <path d="M 172.5 114.1 A 105 105 0 1 1 101.8 101.6" strokeOpacity={0.07} strokeWidth={11} />
        <path d="M 170 117 A 101 101 0 1 1 103 106" strokeOpacity={0.14} strokeWidth={1.8} />
      </g>
      {/* Ink ground wash under the feet. */}
      <ellipse cx={120} cy={408} rx={70} ry={9} fill="url(#ground)" filter="url(#soft)" />
      {/* The body: shadow, volume wash, broad faint stroke, fine brush line. */}
      <path d={BODY_PATH} fill={INK} fillOpacity={0.12} transform="translate(2.5 3)" filter="url(#soft)" />
      <g filter="url(#b)" strokeLinecap="round" strokeLinejoin="round">
        <path d={BODY_PATH} fill="url(#vol)" stroke={INK} strokeOpacity={0.16} strokeWidth={4.2} />
        <path d={BODY_PATH} fill="none" stroke={INK} strokeOpacity={0.72} strokeWidth={1.15} />
        <ellipse cx={120} cy={34} rx={19} ry={23} fill="url(#vol)" stroke={INK} strokeOpacity={0.72} strokeWidth={1.25} />
        {/* Hair knot, brows, eyes closed in meditation, collarbones, chest, navel, knees. */}
        <path d="M110 13 q10 -9 20 0 q-2 -9 -10 -10 q-8 1 -10 10 z" fill={INK} fillOpacity={0.55} stroke="none" />
        <path
          d="M108 30 q4 -2 8 0 M124 30 q4 -2 8 0 M109 35 q4 2.4 7 0 M124 35 q4 2.4 7 0 M117 49 q3 1.2 6 0 M96 82 q12 6 22 1 M122 83 q12 5 22 -1 M104 112 q6 4 12 1 M124 113 q6 3 12 -1 M119.6 162 q1 1.5 0 2.6 M92 318 q4 3 8 0 M140 318 q4 3 8 0"
          fill="none"
          stroke={INK}
          strokeOpacity={0.42}
          strokeWidth={0.9}
        />
      </g>
    </svg>
  );
}

/** Channel drawn nearest to a point (acupoints count 4 units closer), within 10 units. */
function nearestChannel(x: number, y: number, ids: ChannelId[]): ChannelId | null {
  let best: ChannelId | null = null;
  let bestD = 10;
  const consider = (id: ChannelId, d: number) => d < bestD && ((bestD = d), (best = id));
  for (const id of ids) {
    const s = SAMPLES[id];
    for (let i = 1; i < s.length; i++) {
      const [ax, ay] = s[i - 1], [bx, by] = s[i];
      const t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2 || 1)));
      consider(id, Math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y));
    }
    for (const pi of LAYOUT[id].nodes) consider(id, Math.hypot(LAYOUT[id].pts[pi][0] - x, LAYOUT[id].pts[pi][1] - y) - 4);
  }
  return best;
}

const STYLES = `
@keyframes mcPulse { 0% { transform: scale(.75); opacity: .9 } 70%, 100% { transform: scale(2); opacity: 0 } }
.mc-pulse { transform-box: fill-box; transform-origin: center; animation: mcPulse 1.6s ease-out infinite; }
.mc-hit { cursor: pointer; outline: none; -webkit-tap-highlight-color: transparent; }
@keyframes mcFlow { to { stroke-dashoffset: -28; } }
.mc-flow { animation: mcFlow 1.4s linear infinite; }
.mc-fade { transition: opacity 180ms ease-out; }
@media (prefers-reduced-motion: reduce) {
  .mc-pulse { animation: none; transform: scale(1.35); opacity: .55; }
  .mc-flow { animation: none; }
  .mc-fade { transition: none; }
}`;

/* ------------------------------------------------------------------- nodes */
interface NodeProps {
  x: number;
  y: number;
  state: AcupointVisualState;
  color: string;
  glowId: string;
  /** Static ring instead of the pulse, and no halo (legend). */
  still?: boolean;
}

const AcupointNode: React.FC<NodeProps> = ({ x, y, state, color, glowId, still }) => {
  if (state === "open")
    return (
      <g>
        {/* The halo only on the chart: in the small legend box it fills the box as a grey square. */}
        {!still && <circle cx={x} cy={y} r={10} fill={`url(#${glowId})`} />}
        <circle cx={x} cy={y} r={4.3} fill={color} stroke={INK} strokeOpacity={0.55} strokeWidth={0.7} />
        <circle cx={x - 1.2} cy={y - 1.2} r={1.2} fill="#fff" opacity={0.65} />
      </g>
    );
  if (state === "opening")
    return (
      <g>
        <circle className={still ? undefined : "mc-pulse"} cx={x} cy={y} r={still ? 4.6 : 4.6} fill="none"
          stroke={color} strokeWidth={still ? 0.8 : 1.3} opacity={still ? 0.6 : undefined} />
        <circle cx={x} cy={y} r={3.9} fill={PAPER} stroke={color} strokeWidth={1.5} />
        <circle cx={x} cy={y} r={1.7} fill={color} />
      </g>
    );
  // Ready to open: a gold ring that pulses, so what you can do stands out among the locked dots.
  if (state === "available")
    return (
      <g>
        {!still && <circle className="mc-pulse" cx={x} cy={y} r={4.4} fill="none" stroke={GOLD} strokeWidth={1.4} />}
        <circle cx={x} cy={y} r={4} fill={PAPER} stroke={GOLD} strokeWidth={1.7} />
        <circle cx={x} cy={y} r={1.4} fill={GOLD} />
      </g>
    );
  // In the legend (on the card, not the painted chart) the dot follows the text colour, so it shows in the dark theme.
  return <circle cx={x} cy={y} r={2.3} fill={still ? "currentColor" : INK} opacity={0.4} />;
};

/** Tiny channel glyph for list rows: element-tinted arc with its three acupoint states. */
export const ChannelGlyph: React.FC<{ channel: ChartChannel; size?: number; className?: string }> = ({
  channel,
  size = 20,
  className,
}) => {
  const color = ELEMENT_COLOR[channel.element];
  return (
    <svg viewBox="0 0 20 20" width={size} height={size} className={className} aria-hidden="true">
      <path d="M3 14 C6 5, 14 5, 17 14" fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round"
        strokeDasharray={channel.kind === "vessel" ? "2.5 2" : undefined} />
      {([[3, 14], [10, 7.3], [17, 14]] as const).map(([x, y], i) => {
        const s = channel.acupoints[i]?.state ?? "locked";
        return (
          <circle key={i} cx={x} cy={y} r={s === "locked" ? 1.4 : 2.2}
            fill={s === "open" ? color : s === "locked" ? INK : PAPER} fillOpacity={s === "locked" ? 0.4 : 1}
            stroke={s === "available" ? GOLD : s === "opening" ? color : "none"} strokeWidth={1.1} />
        );
      })}
    </svg>
  );
};

const LEGEND: { state: AcupointVisualState; label: string }[] = [
  { state: "open", label: "Open" },
  { state: "opening", label: "Opening" },
  { state: "available", label: "Available" },
  { state: "locked", label: "Locked" },
];

/* --------------------------------------------------------------- component */
export const MeridianChart: React.FC<MeridianChartProps> = ({
  channels,
  selectedChannelId,
  onSelectChannel,
  dantianFill,
  className,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [focusedId, setFocusedId] = useState<ChannelId | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const fill = Number.isFinite(dantianFill) ? Math.max(0, Math.min(1, dantianFill)) : 0;

  const byId = useMemo(() => {
    const m = new Map<ChannelId, ChartChannel>();
    channels.forEach((c) => LAYOUT[c.id] && m.set(c.id, c));
    return m;
  }, [channels]);
  const ordered = HIT_ORDER.filter((id) => byId.has(id));
  /** Visual paint order: the selected channel is drawn last, over its neighbours. */
  const drawn = selectedChannelId && byId.has(selectedChannelId)
    ? [...ordered.filter((id) => id !== selectedChannelId), selectedChannelId]
    : ordered;
  const openCount = (c: ChartChannel) => c.acupoints.slice(0, 3).filter((a) => a.state === "open").length;
  const glow = (el: ChartChannel["element"]) => `${uid}-glow-${el}`;
  const onKey = (id: ChannelId) => (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectChannel(id);
    }
  };
  /** Hit strokes overlap where lanes run close, so a tap picks the channel drawn nearest to it. */
  const onTap = (id: ChannelId) => (e: React.MouseEvent<SVGElement>) => {
    const ctm = svgRef.current?.getScreenCTM();
    if (!ctm) return onSelectChannel(id);
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    onSelectChannel(nearestChannel(p.x, p.y, ordered) ?? id);
  };

  return (
    <div className={cx("w-full", className)}>
      {/* The figure's box (240:420, at most 240 × 420 px, as the SVG's own box drew it): the painting on a still
          layer underneath, the SVG with the live channels and acupoints over it, so the pulses and the flowing Qi
          never redraw the painting (CLAUDE.md, "Motion"). Its paper fades out at the edges (it read as a hard
          cream rectangle on the dark panel). */}
      <div className="relative mx-auto aspect-[240/420] w-full max-w-[240px]">
      <img
        src={PAINTED_BODY ?? silhouetteUrl()}
        alt=""
        aria-hidden="true"
        decoding="async"
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full select-none rounded-xl object-cover"
        style={{ willChange: "transform", WebkitMaskImage: BODY_MASK, maskImage: BODY_MASK, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}
      />
      <svg ref={svgRef} viewBox="0 0 240 420" className="absolute inset-0 block h-full w-full select-none" role="group" aria-label="Meridian chart">
        <style>{STYLES}</style>
        <defs>
          <radialGradient id={`${uid}-wash`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor={INK} stopOpacity={0.1} />
            <stop offset="100%" stopColor={INK} stopOpacity={0.03} />
          </radialGradient>
          <radialGradient id={`${uid}-mist`}>
            <stop offset="0%" stopColor={GOLD_2} stopOpacity={0.2} />
            <stop offset="100%" stopColor={GOLD_2} stopOpacity={0} />
          </radialGradient>
          <radialGradient id={`${uid}-dantian`}>
            <stop offset="0%" stopColor="#fff2c8" />
            <stop offset="45%" stopColor={GOLD_2} stopOpacity={0.9} />
            <stop offset="100%" stopColor={VERMILION} stopOpacity={0} />
          </radialGradient>
          {(Object.keys(ELEMENT_COLOR) as ChartChannel["element"][]).map((el) => (
            <radialGradient key={el} id={glow(el)}>
              <stop offset="0%" stopColor={ELEMENT_COLOR[el]} stopOpacity={0.75} />
              <stop offset="100%" stopColor={ELEMENT_COLOR[el]} stopOpacity={0} />
            </radialGradient>
          ))}
        </defs>

        {/* The silhouette (baked once) or the painted figure (Gemini, src/art/gemini/cultivation/meridian_body.webp,
            painted on docs/art-guides/meridian_body_guide.png so the channels line up) is the <img> under this SVG. */}

        {/* Channels (visual only) */}
        <g aria-hidden="true" pointerEvents="none" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {drawn.map((id) => {
            const c = byId.get(id)!;
            const n = openCount(c);
            const sel = id === selectedChannelId;
            const tint = ELEMENT_COLOR[c.element];
            const d = PATHS[id];
            return (
              <g key={id} className="mc-fade" opacity={selectedChannelId && !sel ? 0.4 : 1}>
                {(sel || focusedId === id) && (
                  <path d={d} stroke={GOLD_2} strokeOpacity={sel ? 0.6 : 0.45} strokeWidth={sel ? 6.5 : 5}
                    strokeDasharray={sel ? undefined : "3 3"} />
                )}
                {n === 3 && !sel && <path d={d} stroke={tint} strokeOpacity={0.22} strokeWidth={5} />}
                {n > 0 && !sel && <path d={d} stroke={tint} strokeOpacity={0.16} strokeWidth={4 + n} />}
                <path d={d} stroke={sel ? VERMILION : n > 0 ? tint : INK}
                  strokeOpacity={sel ? 0.95 : n > 0 ? 0.5 + 0.17 * n : 0.3}
                  strokeWidth={c.kind === "vessel" ? 2.6 : sel ? 2.8 : 1.4 + 0.35 * n} />
                {/* Qi flowing along the chosen channel. */}
                {sel && <path className="mc-flow" d={d} stroke="#ffe9a8" strokeOpacity={0.95} strokeWidth={1.3} strokeDasharray="3 11" />}
                {c.kind === "vessel" && <path d={d} stroke={PAPER} strokeOpacity={0.95} strokeWidth={0.8} strokeDasharray="4 3" />}
              </g>
            );
          })}
        </g>

        {/* Lower dantian: reserve glow, brushed ring and swirl */}
        <g aria-hidden="true" pointerEvents="none">
          <circle cx={DANTIAN[0]} cy={DANTIAN[1]} r={3 + 9 * fill} fill={`url(#${uid}-dantian)`} opacity={0.2 + 0.8 * fill} />
          <circle cx={DANTIAN[0]} cy={DANTIAN[1]} r={7.5} fill="none" stroke={GOLD} strokeOpacity={0.7} strokeWidth={0.9} strokeDasharray="30 4 9 4" />
          <path d="M120 191.5 a5.5 5.5 0 0 1 0 11 a2.75 2.75 0 0 1 0 -5.5 a2.75 2.75 0 0 0 0 -5.5" fill="none" stroke={INK} strokeOpacity={0.5} strokeWidth={0.8} />
        </g>

        {/* Acupoints */}
        <g aria-hidden="true" pointerEvents="none">
          {drawn.map((id) => {
            const c = byId.get(id)!;
            const L = LAYOUT[id];
            return (
              <g key={id} className="mc-fade" opacity={selectedChannelId && id !== selectedChannelId ? 0.55 : 1}>
                {L.nodes.map((pi, i) => (
                  <AcupointNode key={i} x={L.pts[pi][0]} y={L.pts[pi][1]} state={c.acupoints[i]?.state ?? "locked"}
                    color={ELEMENT_COLOR[c.element]} glowId={glow(c.element)} />
                ))}
              </g>
            );
          })}
        </g>

        {/* Hit targets: wide invisible strokes (one focusable button per channel), then acupoint discs above them all */}
        <g fill="none" stroke="transparent" strokeLinecap="round">
          {ordered.map((id) => {
            const c = byId.get(id)!;
            const sel = id === selectedChannelId;
            return (
              <path key={id} d={PATHS[id]} data-channel={id} strokeWidth={18} pointerEvents="stroke" className="mc-hit"
                role="button" tabIndex={0} aria-pressed={sel}
                aria-label={`${c.name}: ${openCount(c)} of 3 acupoints open${sel ? ", selected" : ""}`}
                onClick={onTap(id)} onKeyDown={onKey(id)}
                onFocus={(e) => e.currentTarget.matches(":focus-visible") && setFocusedId(id)} onBlur={() => setFocusedId((f) => (f === id ? null : f))} />
            );
          })}
        </g>
        <g fill="transparent">
          {ordered.map((id) =>
            LAYOUT[id].nodes.map((pi, i) => (
              <circle key={`${id}-${i}`} data-channel={id} cx={LAYOUT[id].pts[pi][0]} cy={LAYOUT[id].pts[pi][1]} r={11}
                className="mc-hit" aria-hidden="true" onClick={onTap(id)} />
            ))
          )}
        </g>
      </svg>
      </div>

      <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1 text-[12px] leading-4 text-ink-2" aria-label="Acupoint legend">
        {LEGEND.map(({ state, label }) => (
          <li key={state} className="flex items-center gap-1">
            <svg viewBox="-7 -7 14 14" width={16} height={16} aria-hidden="true">
              <AcupointNode x={0} y={0} state={state} color={ELEMENT_COLOR.water} glowId={glow("water")} still />
            </svg>
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MeridianChart;
