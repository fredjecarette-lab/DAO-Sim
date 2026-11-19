import React from "react";
import { SectStyleId } from "../../types/game";

/** Painting units: the SVG viewBox. Buttons are placed in % of these. */
export const MAP_W = 1000;
export const MAP_H = 1560;

export interface PaintTheme {
  name: string;
  /** Rice-paper ground and its brighter highlight (mist, plaque, glow). */
  paper: string;
  paperHi: string;
  /** Brush ink for rings and fine lines. */
  ink: string;
  /** Mountain wash tint (stroked + faded). */
  wash: string;
  /** Distant peaks. */
  far: string;
  water: string;
  /** Small roof / accent colour (fallback icons, style swatch). */
  accent: string;
}

/** The four sect styles are subtle tints of the same ink painting. */
export const PAINT_THEMES: Record<SectStyleId, PaintTheme> = {
  inkwash: {
    name: "Ink-Wash Bamboo",
    paper: "#f2f0ea",
    paperHi: "#fcfbf8",
    ink: "#15151a",
    wash: "#1c1c22",
    far: "#7b7a82",
    water: "#7f9aa0",
    accent: "#a8322a",
  },
  azure: {
    name: "Azure Cloudpeak",
    paper: "#edf1f1",
    paperHi: "#fafcfc",
    ink: "#14202a",
    wash: "#1d3442",
    far: "#6d8794",
    water: "#5f97ab",
    accent: "#2f6f86",
  },
  imperial: {
    name: "Gilded Imperial",
    paper: "#f4f1e8",
    paperHi: "#fdfbf5",
    ink: "#1a1712",
    wash: "#2a251c",
    far: "#8d8268",
    water: "#86a497",
    accent: "#a8853a",
  },
  crimson: {
    name: "Crimson Abyss",
    paper: "#f3eeed",
    paperHi: "#fcf9f8",
    ink: "#1d1214",
    wash: "#2c1a1f",
    far: "#86696f",
    water: "#9a8790",
    accent: "#a8322a",
  },
};

const GOLD = "var(--gold, #a8853a)";
const GOLD_2 = "var(--gold-2, #d6bc7c)";
const VERMILION = "var(--vermilion, #a8322a)";
const JADE = "var(--jade, #2f7d62)";

/** Sparse gold stardust in the sky (x, y, r). */
const STARDUST: [number, number, number][] = [
  [92, 248, 2.2], [176, 118, 1.4], [248, 54, 1.8], [318, 132, 1.2], [372, 30, 1.6], [640, 40, 1.5],
  [702, 112, 2.1], [776, 58, 1.3], [858, 120, 1.7], [930, 46, 2.3], [968, 168, 1.3], [598, 150, 1.1],
  [412, 96, 1.2], [140, 196, 1.3], [884, 236, 1.2], [742, 196, 1.0], [262, 236, 1.1], [160, 40, 1.2],
];
const SKY_SPARKS: [number, number, number][] = [
  [214, 84, 7],
  [818, 86, 8],
  [566, 22, 5],
  [954, 296, 5],
];

function sparkPath(x: number, y: number, k: number): string {
  const q = k * 0.16;
  return `M${x} ${y - k}Q${x + q} ${y - q} ${x + k} ${y}Q${x + q} ${y + q} ${x} ${y + k}Q${x - q} ${y + q} ${x - k} ${y}Q${x - q} ${y - q} ${x} ${y - k}Z`;
}

/** Shan-shui pine: bent trunk with flat layered needle clumps. */
const Pine: React.FC<{ x: number; y: number; s?: number; flip?: boolean; color: string; filter: string }> = ({
  x,
  y,
  s = 1,
  flip,
  color,
  filter,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} filter={filter}>
    <path d="M0 0 C-3 -14 5 -24 1 -38 C-1 -46 3 -52 2 -58" stroke={color} strokeWidth="3.4" fill="none" strokeLinecap="round" />
    <path d="M1 -30 C8 -32 14 -30 20 -34" stroke={color} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <ellipse cx="2" cy="-60" rx="17" ry="5" fill={color} opacity="0.88" />
    <ellipse cx="-9" cy="-48" rx="15" ry="4.6" fill={color} opacity="0.8" />
    <ellipse cx="17" cy="-37" rx="13" ry="4.2" fill={color} opacity="0.82" />
    <ellipse cx="-6" cy="-24" rx="11" ry="3.8" fill={color} opacity="0.72" />
  </g>
);

/**
 * A mountain mass: a crisp brushed contour over a blurred wash that fades downwards
 * (the fill bleeds like ink on damp paper, so its far edges never read as hard lines).
 */
const Mass: React.FC<{
  top: string;
  close: string;
  fill: string;
  stroke: string;
  fx: { wash: string; brush: string };
  sw?: number;
  so?: number;
}> = ({ top, close, fill, stroke, fx, sw = 2.6, so = 0.7 }) => (
  <>
    <path d={`${top} ${close}`} fill={fill} filter={fx.wash} />
    <path
      d={top}
      fill="none"
      stroke={stroke}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={so}
      filter={fx.brush}
    />
  </>
);

/** Soft horizontal mist band (several blurred paper ellipses). */
const Mist: React.FC<{ y: number; parts: [number, number, number][]; color: string; filter: string; opacity?: number }> = ({
  y,
  parts,
  color,
  filter,
  opacity = 0.85,
}) => (
  <g filter={filter} opacity={opacity}>
    {parts.map(([cx, rx, ry], i) => (
      <ellipse key={i} cx={cx} cy={y + (i % 2 ? 6 : -4)} rx={rx} ry={ry} fill={color} />
    ))}
  </g>
);

/** A thin waterfall: white ribbon with broken ink edges, lost in mist at its foot. */
const Waterfall: React.FC<{ x: number; y0: number; y1: number; w: number; ink: string; fill: string; soft: string }> = ({
  x,
  y0,
  y1,
  w,
  ink,
  fill,
  soft,
}) => {
  const h = y1 - y0;
  return (
    <g>
      <path
        d={`M${x} ${y0} C${x - 2} ${y0 + h * 0.4} ${x - 3} ${y0 + h * 0.7} ${x - 4} ${y1} L${x + w + 4} ${y1} C${x + w + 3} ${
          y0 + h * 0.7
        } ${x + w + 1} ${y0 + h * 0.4} ${x + w} ${y0} Z`}
        fill={fill}
        filter={soft}
      />
      <g stroke={ink} fill="none" strokeLinecap="round">
        <path d={`M${x} ${y0} C${x - 2} ${y0 + h * 0.4} ${x - 3} ${y0 + h * 0.7} ${x - 4} ${y1 - 30}`} strokeWidth="1.5" opacity="0.55" strokeDasharray="46 12 20 10" />
        <path d={`M${x + w} ${y0} C${x + w + 1} ${y0 + h * 0.4} ${x + w + 3} ${y0 + h * 0.7} ${x + w + 4} ${y1 - 40}`} strokeWidth="1.1" opacity="0.4" strokeDasharray="30 16 50 12" />
        <path d={`M${x + w * 0.45} ${y0 + 16} L${x + w * 0.4} ${y0 + h * 0.45} M${x + w * 0.6} ${y0 + h * 0.3} L${x + w * 0.58} ${y1 - 40}`} strokeWidth="0.8" opacity="0.25" />
      </g>
    </g>
  );
};

/**
 * The ink-wash mountain itself (one inline SVG, decorative). Building medallions are
 * HTML buttons laid over it at MOUNTAIN_SPOTS.
 */
export const MountainPainting: React.FC<{ theme: PaintTheme; uid: string; buildings: Record<string, number> }> = ({
  theme,
  uid,
  buildings,
}) => {
  const id = (n: string) => `msm-${uid}-${n}`;
  const url = (n: string) => `url(#${id(n)})`;
  const lv = (b: string) => buildings[b] ?? 0;
  const { wash, far, paper, paperHi, water } = theme;
  const fx = { wash: url("washBlur"), brush: url("brush") };
  const fine = url("brushFine");

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      className="pointer-events-none block h-auto w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={paperHi} />
          <stop offset="0.4" stopColor={paper} />
          <stop offset="1" stopColor={paper} />
        </linearGradient>
        <linearGradient id={id("washMain")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wash} stopOpacity="0.62" />
          <stop offset="0.07" stopColor={wash} stopOpacity="0.36" />
          <stop offset="0.2" stopColor={wash} stopOpacity="0.16" />
          <stop offset="0.38" stopColor={wash} stopOpacity="0.05" />
          <stop offset="0.55" stopColor={wash} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("washRidge")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wash} stopOpacity="0.46" />
          <stop offset="0.3" stopColor={wash} stopOpacity="0.16" />
          <stop offset="1" stopColor={wash} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("washRock")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wash} stopOpacity="0.62" />
          <stop offset="0.45" stopColor={wash} stopOpacity="0.3" />
          <stop offset="1" stopColor={wash} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("washFar")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={far} stopOpacity="0.4" />
          <stop offset="0.55" stopColor={far} stopOpacity="0.08" />
          <stop offset="1" stopColor={far} stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("water")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={water} stopOpacity="0.36" />
          <stop offset="1" stopColor={water} stopOpacity="0.12" />
        </linearGradient>
        <linearGradient id={id("fadeR")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.62" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={id("terraceMask")} maskUnits="userSpaceOnUse" x="-20" y="900" width="420" height="300">
          <rect x="-20" y="900" width="420" height="300" fill={url("fadeR")} />
        </mask>
        <radialGradient id={id("goldGlow")}>
          <stop offset="0" style={{ stopColor: GOLD_2 }} stopOpacity="0.55" />
          <stop offset="1" style={{ stopColor: GOLD_2 }} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("forgeGlow")}>
          <stop offset="0" style={{ stopColor: VERMILION }} stopOpacity="0.4" />
          <stop offset="0.5" style={{ stopColor: GOLD_2 }} stopOpacity="0.2" />
          <stop offset="1" style={{ stopColor: GOLD_2 }} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={id("veinGlow")}>
          <stop offset="0" style={{ stopColor: JADE }} stopOpacity="0.3" />
          <stop offset="1" style={{ stopColor: JADE }} stopOpacity="0" />
        </radialGradient>
        <filter id={id("brush")} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.045" numOctaves="3" seed="11" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={id("washBlur")} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="2" seed="5" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="7" />
        </filter>
        <filter id={id("brushFine")} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id={id("mist")} x="-30%" y="-200%" width="160%" height="500%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id={id("soft")} x="-30%" y="-10%" width="160%" height="120%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id={id("grain")} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.1  0 0 0 0 0.12  0 0 0 0.07 0" />
        </filter>
      </defs>

      {/* Rice paper */}
      <rect width={MAP_W} height={MAP_H} fill={url("sky")} />
      <rect width={MAP_W} height={MAP_H} filter={url("grain")} />

      {/* Gold stardust in the sky */}
      <g style={{ fill: GOLD }}>
        {STARDUST.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} opacity={0.4 + (i % 4) * 0.12} />
        ))}
        {SKY_SPARKS.map(([x, y, k], i) => (
          <path key={`s${i}`} d={sparkPath(x, y, k)} opacity="0.75" />
        ))}
      </g>

      {/* Distant peaks */}
      <Mass
        fx={fx}
        top="M-20 360 L40 290 C70 250 90 210 118 200 C140 214 160 250 196 280 C226 262 250 244 274 252 C300 276 320 300 350 330"
        close="C300 400 140 470 -20 480 Z"
        fill={url("washFar")}
        stroke={far}
        sw={2}
        so={0.45}
      />
      <Mass
        fx={fx}
        top="M640 330 C680 300 710 270 742 258 C770 268 790 250 820 214 C846 184 866 160 886 168 C910 188 930 226 960 250 C980 262 1000 270 1020 272"
        close="L1020 480 C860 470 720 400 640 330 Z"
        fill={url("washFar")}
        stroke={far}
        sw={2}
        so={0.45}
      />

      {/* Summit aura */}
      <circle cx="500" cy="80" r="130" fill={url("goldGlow")} opacity="0.7" />

      {/* Main peak */}
      <Mass
        fx={fx}
        top="M-20 500 C60 470 120 430 170 380 C210 340 250 320 292 286 C336 250 368 214 398 168 C424 128 446 100 470 74 L484 66 L516 66 L530 76 C552 104 572 134 600 170 C636 214 676 236 716 268 C764 306 812 322 860 352 C910 384 960 410 1020 432"
        close="L1020 1100 L-20 1100 Z"
        fill={url("washMain")}
        stroke={wash}
        sw={3}
        so={0.78}
      />
      {/* Texture strokes (cun) on the peak */}
      <g filter={fine} stroke={wash} fill="none" strokeLinecap="round" opacity="0.42">
        <path d="M486 72 C470 112 452 150 430 196 C414 230 392 258 362 288" strokeWidth="2.6" />
        <path d="M516 74 C532 118 548 152 574 196 C592 226 620 256 650 280" strokeWidth="2.2" />
        <path d="M456 120 C446 140 438 156 424 170 M440 160 C428 178 418 192 404 204" strokeWidth="1.6" />
        <path d="M548 124 C560 144 566 158 580 170 M566 168 C578 186 590 198 606 208" strokeWidth="1.6" />
        <path d="M300 300 C280 318 262 330 236 344 M690 262 C712 280 736 292 760 304" strokeWidth="1.8" />
        <path d="M352 310 C340 330 328 344 308 360 M650 300 C664 318 680 330 700 340" strokeWidth="1.4" />
      </g>

      {/* Summit meditation platform (decorative) */}
      <g>
        <ellipse cx="500" cy="70" rx="40" ry="8" fill={paperHi} stroke={wash} strokeWidth="2" opacity="0.95" />
        <ellipse cx="500" cy="67" rx="22" ry="3.6" fill="none" style={{ stroke: GOLD }} strokeWidth="1.2" opacity="0.8" />
        <circle cx="500" cy="50" r="13" fill={url("goldGlow")} />
        <circle cx="500" cy="52" r="3.6" fill={wash} />
        <path d="M491 66 C492 59 496 56 500 56 C504 56 508 59 509 66 Z" fill={wash} />
        <Pine x={536} y={68} s={0.42} color={wash} filter={fine} />
      </g>

      {/* Cloud band the summit pierces */}
      <Mist
        y={186}
        color={paperHi}
        filter={url("mist")}
        opacity={0.95}
        parts={[
          [210, 190, 22],
          [420, 160, 18],
          [600, 170, 22],
          [820, 200, 20],
        ]}
      />

      {/* Upper-left misty ravine (Shadow Hall) */}
      <Mass
        fx={fx}
        top="M-20 318 C12 330 44 360 60 410 C72 452 66 500 44 548 C30 580 10 604 -20 620"
        close="Z"
        fill={url("washRock")}
        stroke={wash}
        sw={2.6}
      />
      <Mass
        fx={fx}
        top="M392 334 C362 352 330 380 318 420 C306 462 316 510 344 548 C362 572 384 588 410 598"
        close="C432 520 436 420 392 334 Z"
        fill={url("washRock")}
        stroke={wash}
        sw={2.4}
        so={0.6}
      />
      <g filter={fine} stroke={wash} fill="none" strokeLinecap="round" opacity="0.45">
        <path d="M30 380 C40 410 44 440 40 470 M18 420 C24 450 24 480 16 510" strokeWidth="1.8" />
        <path d="M340 410 C332 440 334 470 344 500 M362 440 C358 470 362 500 374 520" strokeWidth="1.6" />
      </g>
      <Pine x={34} y={336} s={0.8} flip color={wash} filter={fine} />
      <Pine x={356} y={346} s={0.62} color={wash} filter={fine} />
      <Mist
        y={470}
        color={paperHi}
        filter={url("mist")}
        opacity={0.9}
        parts={[
          [90, 130, 18],
          [300, 110, 16],
        ]}
      />

      {/* Right cliff (Inner Pavilion overlooking the mist) */}
      <Mass
        fx={fx}
        top="M1020 330 C980 336 930 352 880 382 C840 406 800 430 744 452 C724 462 714 474 712 492 C710 530 718 568 738 600 C758 632 790 656 840 670"
        close="C900 690 960 700 1020 700 Z"
        fill={url("washRock")}
        stroke={wash}
        sw={3}
        so={0.8}
      />
      <g filter={fine} stroke={wash} fill="none" strokeLinecap="round" opacity="0.5">
        <path d="M728 488 C724 520 728 552 742 584 M748 470 C744 500 748 530 758 556" strokeWidth="2" />
        <path d="M964 352 C944 380 936 410 940 440 M990 360 C976 390 972 420 976 450" strokeWidth="1.6" />
      </g>
      <Pine x={716} y={460} s={0.7} flip color={wash} filter={fine} />

      {/* Waterfall off the cliff, its pool, and the stream past the Alchemy Hall */}
      <Waterfall x={700} y0={486} y1={830} w={16} ink={wash} fill={paperHi} soft={url("soft")} />
      <ellipse cx="710" cy="842" rx="62" ry="14" fill={url("water")} />
      <Mist y={818} color={paperHi} filter={url("mist")} opacity={0.95} parts={[[708, 54, 16]]} />
      <path
        d="M694 850 C660 884 614 906 586 936 C556 968 532 1010 524 1052"
        fill="none"
        stroke={water}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path d="M684 846 C650 878 606 900 578 930 C548 962 524 1004 516 1046" fill="none" stroke={wash} strokeWidth="1.2" opacity="0.3" />

      {/* Dragon-vein spring: waterfall cave on the right */}
      {lv("spirit_vein") > 0 && <circle cx="848" cy="712" r="180" fill={url("veinGlow")} />}
      <Waterfall x={962} y0={560} y1={812} w={18} ink={wash} fill={paperHi} soft={url("soft")} />
      <ellipse cx="950" cy="822" rx="62" ry="13" fill={url("water")} />
      <Mist y={798} color={paperHi} filter={url("mist")} opacity={0.95} parts={[[968, 50, 16]]} />

      {/* Middle-left slope with pines (Talisman Workshop) */}
      <Mass
        fx={fx}
        top="M-20 640 C40 636 96 650 150 672 C206 696 252 736 300 760 C340 780 380 792 420 800"
        close="C300 880 140 940 -20 960 Z"
        fill={url("washRidge")}
        stroke={wash}
        sw={2.4}
        so={0.6}
      />
      <Pine x={302} y={752} s={0.95} color={wash} filter={fine} />
      <Pine x={340} y={796} s={0.7} flip color={wash} filter={fine} />
      <Pine x={28} y={662} s={0.85} color={wash} filter={fine} />
      <Pine x={22} y={872} s={0.7} flip color={wash} filter={fine} />

      {/* Mid mist */}
      <Mist
        y={588}
        color={paperHi}
        filter={url("mist")}
        parts={[
          [140, 140, 14],
          [600, 130, 16],
          [880, 130, 14],
        ]}
      />

      {/* Terraced herb fields on the left slope */}
      <g filter={fine} mask={url("terraceMask")}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const y0 = 944 + i * 38;
          return (
            <g key={i}>
              <path
                d={`M-20 ${y0} C70 ${y0 - 16} 220 ${y0 - 14} 380 ${y0 + 18} L380 ${y0 + 30} C220 ${y0} 70 ${y0 - 2} -20 ${y0 + 14} Z`}
                style={{ fill: JADE }}
                opacity={0.08 + (i % 2) * 0.05}
              />
              <path
                d={`M-20 ${y0} C70 ${y0 - 16} 220 ${y0 - 14} 380 ${y0 + 18}`}
                fill="none"
                stroke={wash}
                strokeWidth="1.8"
                opacity="0.42"
              />
            </g>
          );
        })}
      </g>

      {/* Bare rock behind the Forge */}
      <Mass
        fx={fx}
        top="M650 1150 C660 1080 680 1030 706 984 L738 950 L776 928 L812 906 L850 912 L884 890 L924 900 L962 884 L1020 894"
        close="L1020 1190 C900 1196 760 1186 650 1150 Z"
        fill={url("washRock")}
        stroke={wash}
        sw={3}
        so={0.8}
      />
      <g filter={fine} stroke={wash} fill="none" strokeLinecap="round" opacity="0.5">
        <path d="M704 992 L692 1040 M720 970 L704 1030 M744 950 L732 996" strokeWidth="2" />
        <path d="M960 892 L948 946 M984 900 L976 954 M938 904 L924 952" strokeWidth="1.8" />
      </g>
      {lv("artifact_forge") > 0 && (
        <>
          <circle cx="830" cy="1060" r="160" fill={url("forgeGlow")} />
          <g style={{ fill: GOLD_2 }}>
            <circle cx="716" cy="1050" r="2.4" opacity="0.8" />
            <circle cx="730" cy="1018" r="1.8" opacity="0.7" />
            <circle cx="954" cy="976" r="2.2" opacity="0.75" />
            <circle cx="970" cy="946" r="1.6" opacity="0.6" />
          </g>
        </>
      )}

      {/* Central lake on the stair spine */}
      <g>
        <ellipse cx="514" cy="1072" rx="112" ry="24" fill={url("water")} filter={url("soft")} />
        <path d="M436 1070 C470 1064 520 1076 560 1068 M462 1082 C496 1078 530 1086 574 1080" stroke={wash} strokeWidth="1.2" fill="none" opacity="0.3" />
      </g>

      {/* Alchemy smoke */}
      {lv("alchemy_hall") > 0 && (
        <g fill="none" stroke={far} strokeLinecap="round" filter={url("soft")}>
          <path d="M478 606 C462 586 476 568 494 556 C512 544 506 526 490 514 C476 504 482 490 500 482" strokeWidth="3.4" opacity="0.38" />
          <path d="M500 604 C514 588 506 572 494 562 C480 550 490 536 508 528" strokeWidth="2.2" opacity="0.28" />
        </g>
      )}

      {/* Lower mist */}
      <Mist
        y={918}
        color={paperHi}
        filter={url("mist")}
        opacity={0.75}
        parts={[
          [200, 130, 14],
          [470, 120, 16],
          [770, 140, 14],
        ]}
      />

      {/* Lower foothills */}
      <Mass
        fx={fx}
        top="M-20 1236 C60 1214 140 1214 220 1230 C290 1244 340 1262 400 1268"
        close="C300 1330 120 1370 -20 1380 Z"
        fill={url("washRidge")}
        stroke={wash}
        sw={2.4}
        so={0.6}
      />
      <Mass
        fx={fx}
        top="M600 1262 C660 1250 720 1234 790 1226 C880 1216 950 1222 1020 1234"
        close="L1020 1380 C880 1370 700 1330 600 1262 Z"
        fill={url("washRidge")}
        stroke={wash}
        sw={2.4}
        so={0.6}
      />
      <Pine x={378} y={1262} s={0.7} color={wash} filter={fine} />
      <Pine x={968} y={1228} s={0.75} flip color={wash} filter={fine} />

      {/* Training plaza (lower-left): a flat paved stone platform */}
      <g>
        <ellipse cx="190" cy="1398" rx="170" ry="36" fill={paperHi} opacity="0.9" />
        <ellipse cx="190" cy="1398" rx="170" ry="36" fill="none" stroke={wash} strokeWidth="1.6" opacity="0.5" filter={fine} />
        <ellipse cx="190" cy="1398" rx="124" ry="25" fill="none" stroke={wash} strokeWidth="1" strokeDasharray="6 7" opacity="0.35" />
      </g>

      {/* Koi pond (Spirit Kitchen) */}
      <g>
        <ellipse cx="664" cy="1244" rx="70" ry="20" fill={url("water")} />
        <ellipse cx="664" cy="1244" rx="70" ry="20" fill="none" stroke={wash} strokeWidth="1.2" opacity="0.35" filter={fine} />
        <path d="M634 1240 q8 -6 16 0" fill="none" style={{ stroke: VERMILION }} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M672 1250 q8 -6 16 0" fill="none" style={{ stroke: GOLD }} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M700 1236 q6 -5 12 0" fill="none" style={{ stroke: VERMILION }} strokeWidth="2.8" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* River at the foot of the mountain, with a small arched bridge at the gate */}
      <g>
        <path d="M-20 1478 C180 1458 340 1494 500 1480 C660 1466 820 1498 1020 1474 L1020 1560 L-20 1560 Z" fill={url("water")} />
        <g stroke={wash} fill="none" strokeLinecap="round" opacity="0.35" filter={fine}>
          <path d="M-20 1478 C180 1458 340 1494 500 1480 C660 1466 820 1498 1020 1474" strokeWidth="2" />
          <path d="M40 1510 C90 1504 140 1514 190 1508 M250 1530 C300 1522 350 1534 400 1528 M620 1522 C670 1514 720 1526 770 1518 M840 1536 C880 1530 930 1540 980 1532" strokeWidth="1.2" />
        </g>
        <path d="M444 1512 Q500 1470 556 1512" fill="none" stroke={paperHi} strokeWidth="12" />
        <path d="M444 1512 Q500 1470 556 1512" fill="none" stroke={wash} strokeWidth="2.2" opacity="0.75" />
        <path d="M448 1498 Q500 1462 552 1498" fill="none" stroke={wash} strokeWidth="1.2" opacity="0.5" />
        <path d="M444 1512 Q500 1546 556 1512" fill="none" stroke={wash} strokeWidth="1" opacity="0.25" />
      </g>

      {/* Stone stairway: winds up from the gate past every hall to the summit */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {[
          { stroke: paperHi, sw: 13, op: 0.85, dash: undefined },
          { stroke: wash, sw: 5.5, op: 0.6, dash: "0.1 11" },
        ].map((l, i) => (
          <g key={i} stroke={l.stroke} strokeWidth={l.sw} opacity={l.op} strokeDasharray={l.dash}>
            <path d="M500 1490 L500 1350 C500 1270 420 1240 430 1190 C438 1146 600 1150 604 1112 C610 1068 660 1048 648 1000 C636 950 470 950 452 912 C436 876 490 830 484 668 C482 604 572 566 566 512 C560 470 470 480 478 430 C486 380 500 330 500 262 L500 76" />
            <path d="M500 1384 C400 1390 300 1388 190 1384" />
            <path d="M500 1384 C600 1390 700 1384 814 1376" />
            <path d="M436 1176 C380 1150 330 1092 300 1062 C270 1038 220 1034 172 1032" />
            <path d="M646 1010 C700 1028 760 1030 830 1026" />
            <path d="M460 918 C380 880 320 790 280 756 C240 728 200 722 158 720" />
            <path d="M622 966 C664 930 704 884 744 846 C786 796 822 752 848 714" />
            <path d="M478 436 C400 436 300 420 178 410" />
            <path d="M560 496 C640 476 720 444 826 402" />
          </g>
        ))}
      </g>

      {/* Mist along the slopes */}
      <Mist
        y={330}
        color={paperHi}
        filter={url("mist")}
        opacity={0.55}
        parts={[[880, 130, 12]]}
      />
      <Mist
        y={1196}
        color={paperHi}
        filter={url("mist")}
        opacity={0.7}
        parts={[
          [90, 120, 12],
          [520, 130, 12],
          [930, 110, 12],
        ]}
      />

      {/* Birds */}
      <g stroke={wash} fill="none" strokeLinecap="round" strokeWidth="2" opacity="0.6">
        <path d="M760 150 q7 -6 13 0 q6 -6 13 0" />
        <path d="M800 172 q5 -4 9 0 q4 -4 9 0" />
        <path d="M738 182 q4 -4 8 0 q4 -4 8 0" />
      </g>
    </svg>
  );
};

/**
 * Calligraphy column + vermilion seal, drawn as a light overlay on the baked painting
 * (an image can't use the page's brush font, so text stays live).
 */
export const MountainCalligraphy: React.FC<{ theme: PaintTheme }> = ({ theme }) => {
  const { wash, paperHi } = theme;
  return (
    <svg
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      className="pointer-events-none absolute inset-0 block h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      {/* Calligraphy column + vermilion painter's seal */}
        <g>
          {["雲", "峰", "宗"].map((ch, i) => (
            <text
              key={ch}
              x="58"
              y={74 + i * 46}
              textAnchor="middle"
              fontSize="40"
              fill={wash}
              opacity="0.82"
              style={{ fontFamily: "var(--font-seal, serif)" }}
            >
              {ch}
            </text>
          ))}
          <rect x="42" y="176" width="32" height="32" rx="3" style={{ fill: VERMILION }} opacity="0.9" />
          <text x="58" y="200" textAnchor="middle" fontSize="23" fill={paperHi} style={{ fontFamily: "var(--font-seal, serif)" }}>
            道
          </text>
        </g>

    </svg>
  );
};
