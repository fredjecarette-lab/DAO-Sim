import React, { memo, useId, useMemo } from "react";
import { DaoImg } from "../DaoImg";
import { tapThen } from "../ui/tapThen";
import { BakedSvg } from "../ui/bakedSvg";
import { artFor, thumbFor } from "../../data/artRegistry";
import { smallArt } from "../../utils/smallArt";
import { MapAmbience } from "../ui/MapAmbience";

const PAINTED_WORLD = artFor("maps", "world");
import { cx } from "../ui/cx";
import { InkIcon } from "../ui/InkIcons";
import {
  MAP_H,
  MAP_W,
  PLACE_IDS,
  PLACE_POS,
  ROAD_GEOM,
  type Pt,
  pointAlong,
  smoothPath,
  travelPolyline,
} from "./inkWorldMapGeometry";

export { mapDistance } from "./inkWorldMapGeometry";

/**
 * InkWorldMap: a tall white-paper / black-ink travel map of the Nine Provinces.
 * One static SVG painting (memoised) + a light overlay SVG for the journey + absolutely
 * positioned HTML plaque buttons at percentage coordinates. The page scrolls; the map has
 * no inner pan/zoom. Purely presentational: the parent owns all state.
 */

export type WorldNodeKind = "sect" | "city" | "realm";
export interface WorldMapNode {
  id: string; // "sect", a city id or a realm id
  kind: WorldNodeKind;
  name: string; // full name (aria-label)
  short: string; // short plaque label, e.g. "Qingyun Market"
  locked: boolean; // not reachable yet (drawn faded with a lock)
  lockReason?: string; // e.g. "Gate Lv.2" (shown small under the plaque)
  status?: "allied" | "dominated" | "destroyed" | null; // realms only: small seal colour
  here: boolean; // the player is here (vermilion seal / figure)
  destination: boolean; // currently travelling there (gentle pulse)
}
export interface InkWorldMapProps {
  nodes: WorldMapNode[]; // only nodes passed in are drawn as buttons; unknown ids are ignored
  selectedId: string | null;
  onSelect: (id: string) => void;
  /** Active journey: draw the traveller along the road. progress 0..1. */
  travel?: { fromId: string; toId: string; progress: number } | null;
  /** The hero's portrait: drawn as a medallion that glides along the road (like the companions on
   *  the sect map). Without it, the small ink figure is used. */
  travellerPortrait?: string;
  className?: string;
}

/* ------------------------------------------------------------------ palette */
const C = {
  paper: "var(--paper, #f2f0ea)",
  paper2: "var(--paper-2, #f8f7f3)",
  paper3: "var(--paper-3, #e3e0d7)",
  paper4: "var(--paper-4, #fcfbf8)",
  ink: "var(--ink, #15151a)",
  ink2: "var(--ink-2, #43434b)",
  ink3: "var(--ink-3, #7b7a82)",
  gold: "var(--gold, #a8853a)",
  gold2: "var(--gold-2, #d6bc7c)",
  verm: "var(--vermilion, #a8322a)",
  jade: "var(--jade, #2f7d62)",
};

type CSS = React.CSSProperties;
/** Fill style (colours go through `style` so CSS variables work in every browser). */
const F = (c: string, o?: number): CSS => (o === undefined ? { fill: c } : { fill: c, fillOpacity: o });
/** Stroke style (no fill). */
const S = (c: string, w: number, o?: number, extra?: CSS): CSS => ({ fill: "none", stroke: c, strokeWidth: w, strokeOpacity: o, ...extra });
/** Fill + stroke. */
const FS = (fc: string, sc: string, w: number, fo?: number): CSS => ({ fill: fc, fillOpacity: fo, stroke: sc, strokeWidth: w });

/** Deterministic PRNG so the painting is identical on every render. */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------- ink pieces */

/** Upturned Chinese roof: eave line at y, eave width w, height h, centred on x. */
function roofD(x: number, y: number, w: number, h: number): string {
  const l = x - w / 2;
  const r = x + w / 2;
  const t = w * 0.1;
  return (
    `M${l - t} ${y - h * 0.42} Q${l + t * 0.6} ${y + h * 0.12} ${l + w * 0.18} ${y} L${r - w * 0.18} ${y} ` +
    `Q${r - t * 0.6} ${y + h * 0.12} ${r + t} ${y - h * 0.42} Q${r - w * 0.12} ${y - h * 0.55} ${r - w * 0.24} ${y - h} ` +
    `L${l + w * 0.24} ${y - h} Q${l + w * 0.12} ${y - h * 0.55} ${l - t} ${y - h * 0.42} Z`
  );
}

const Roof: React.FC<{ x: number; y: number; w: number; h: number; c?: string }> = ({ x, y, w, h, c = C.ink }) => (
  <path d={roofD(x, y, w, h)} style={{ ...F(c), stroke: C.ink, strokeWidth: 1.6 }} />
);

/** Hall: paper body with columns under a curled roof. y is the floor line. */
const Hall: React.FC<{ x: number; y: number; w: number; h: number; roof?: string; cols?: number }> = ({
  x,
  y,
  w,
  h,
  roof = C.ink,
  cols = 3,
}) => {
  const bw = w * 0.74;
  return (
    <g>
      <rect x={x - bw / 2} y={y - h} width={bw} height={h} style={FS(C.paper4, C.ink, 2)} />
      {Array.from({ length: cols }, (_, i) => {
        const cxp = x - bw / 2 + (bw * (i + 1)) / (cols + 1);
        return <line key={i} x1={cxp} y1={y - h + 3} x2={cxp} y2={y} style={S(C.ink, 1.6, 0.8)} />;
      })}
      <Roof x={x} y={y - h} w={w} h={Math.max(8, h * 0.62)} c={roof} />
    </g>
  );
};

const Pine: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 0.9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M0 0 C1 -12 -2 -22 1 -38" style={S(C.ink, 2.6)} />
    <path d="M-19 -10 Q-4 -19 17 -11 Q2 -6 -19 -10Z" style={F(C.ink)} />
    <path d="M-15 -22 Q0 -31 15 -23 Q1 -18 -15 -22Z" style={F(C.ink)} />
    <path d="M-10 -33 Q1 -42 10 -34 Q0 -29 -10 -33Z" style={F(C.ink)} />
  </g>
);

/** Auspicious cloud scroll centred on (x, y). */
const Cloud: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path
      d="M-44 8 C-50 -4 -38 -14 -26 -8 C-24 -22 -6 -26 4 -16 C10 -28 32 -26 34 -10 C46 -12 52 2 42 8 Z"
      style={FS(C.paper4, C.ink, 2)}
    />
    <path d="M-26 -8 C-18 -8 -16 2 -24 2 C-30 2 -30 -4 -26 -5" style={S(C.ink, 1.6)} />
    <path d="M4 -16 C12 -14 12 -2 4 -2 C-2 -2 -2 -8 2 -9" style={S(C.ink, 1.6)} />
  </g>
);

const Sparkle: React.FC<{ x: number; y: number; r: number; c?: string; o?: number }> = ({ x, y, r, c = C.gold, o = 1 }) => (
  <path
    d={`M${x} ${y - r} Q${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y} Q${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r} Q${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y} Q${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r}Z`}
    style={F(c, o)}
  />
);

/** Ink-wash mountain range: rounded peaks [x, height] standing on `base`. */
const Range: React.FC<{ uid: string; base: number; peaks: [number, number][]; o?: number; cun?: boolean }> = ({
  uid,
  base,
  peaks,
  o = 1,
  cun = true,
}) => {
  const pts: Pt[] = [];
  const first = peaks[0];
  const last = peaks[peaks.length - 1];
  pts.push([first[0] - first[1] * 0.9, base]);
  peaks.forEach(([px, h], i) => {
    if (i > 0) {
      const [qx, qh] = peaks[i - 1];
      pts.push([(px + qx) / 2, base - Math.min(h, qh) * 0.42]);
    }
    pts.push([px, base - h]);
  });
  pts.push([last[0] + last[1] * 0.9, base]);
  const ridge = smoothPath(pts);
  return (
    <g opacity={o}>
      <path d={`${ridge} Z`} style={{ fill: `url(#${uid}-wash)` }} />
      <path d={ridge} style={S(C.ink, 2.6, 0.85)} />
      {cun &&
        peaks.map(([px, h], i) => (
          <g key={i} style={S(C.ink, 1.7, 0.55)}>
            <path d={`M${px - 2} ${base - h + 8} C${px - h * 0.12} ${base - h * 0.7} ${px - h * 0.2} ${base - h * 0.5} ${px - h * 0.34} ${base - h * 0.32}`} />
            <path d={`M${px + 4} ${base - h + 14} C${px + h * 0.08} ${base - h * 0.66} ${px + h * 0.14} ${base - h * 0.52} ${px + h * 0.24} ${base - h * 0.4}`} />
          </g>
        ))}
    </g>
  );
};

/* -------------------------------------------------------------- landmarks */
/* Each glyph is drawn around (0,0) with its ground near y≈+32; the plaque hangs below. */

const SectGlyph: React.FC<{ uid: string }> = ({ uid }) => (
  <g>
    <path d="M-185 34 C-160 0 -138 -40 -116 -72 C-104 -86 -94 -88 -86 -78 C-70 -52 -54 -18 -34 34 Z" style={{ fill: `url(#${uid}-wash)` }} opacity={0.65} />
    <path d="M160 34 C140 0 126 -30 112 -50 C104 -60 96 -60 90 -50 C78 -30 66 -6 50 34 Z" style={{ fill: `url(#${uid}-wash)` }} opacity={0.55} />
    <path
      d="M-138 34 C-100 -10 -74 -70 -46 -130 C-34 -158 -18 -182 -2 -188 C12 -180 24 -152 42 -120 C64 -82 98 -30 152 34 Z"
      style={{ fill: `url(#${uid}-wash)` }}
    />
    <path d="M-138 34 C-100 -10 -74 -70 -46 -130 C-34 -158 -18 -182 -2 -188 C12 -180 24 -152 42 -120 C64 -82 98 -30 152 34" style={S(C.ink, 3.2)} />
    <g style={S(C.ink, 1.9, 0.6)}>
      <path d="M-14 -168 C-26 -140 -34 -118 -52 -92" />
      <path d="M8 -170 C14 -140 22 -118 34 -102" />
      <path d="M-62 -62 C-68 -42 -76 -26 -92 -6" />
      <path d="M58 -66 C66 -46 78 -30 96 -12" />
    </g>
    <ellipse cx={0} cy={-72} rx={130} ry={14} style={F(C.paper4, 0.9)} filter={`url(#${uid}-blur)`} />
    {/* pagoda on the upper slope */}
    <g>
      <rect x={20} y={-128} width={16} height={34} style={FS(C.paper4, C.ink, 1.8)} />
      <Roof x={28} y={-96} w={36} h={9} />
      <Roof x={28} y={-108} w={30} h={8} />
      <Roof x={28} y={-120} w={24} h={8} />
      <line x1={28} y1={-128} x2={28} y2={-142} style={S(C.ink, 2)} />
    </g>
    {/* main hall */}
    <Hall x={-8} y={-6} w={118} h={30} cols={4} />
    <Roof x={-8} y={-50} w={78} h={14} />
    <rect x={-30} y={-50} width={44} height={10} style={FS(C.paper4, C.ink, 1.6)} />
    <Roof x={-8} y={-50} w={70} h={13} />
    {/* sect gate (paifang) */}
    <g>
      <line x1={-30} y1={34} x2={-30} y2={2} style={S(C.ink, 3)} />
      <line x1={14} y1={34} x2={14} y2={2} style={S(C.ink, 3)} />
      <rect x={-36} y={6} width={56} height={6} style={F(C.verm)} />
      <Roof x={-8} y={4} w={70} h={10} />
    </g>
    {/* vermilion banner */}
    <line x1={-78} y1={30} x2={-78} y2={-30} style={S(C.ink, 2.2)} />
    <path d="M-78 -28 L-58 -24 L-62 -16 L-78 -12Z" style={F(C.verm)} />
    <line x1={74} y1={30} x2={74} y2={-22} style={S(C.ink, 2.2)} />
    <path d="M74 -20 L94 -16 L90 -8 L74 -4Z" style={F(C.verm)} />
  </g>
);

const MarketGlyph: React.FC = () => {
  const lanterns = [0.14, 0.32, 0.5, 0.68, 0.86].map((t) => {
    const x = -76 * (1 - t) * (1 - t) + 2 * (1 - t) * t * 0 + 76 * t * t;
    const y = -34 * (1 - t) * (1 - t) + 2 * (1 - t) * t * -4 + -34 * t * t;
    return [x, y] as const;
  });
  return (
    <g>
      <path d="M-90 32 Q0 24 90 32" style={S(C.ink2, 2.2)} />
      <line x1={-76} y1={32} x2={-76} y2={-40} style={S(C.ink, 2.6)} />
      <line x1={76} y1={32} x2={76} y2={-40} style={S(C.ink, 2.6)} />
      <path d="M-76 -34 Q0 -4 76 -34" style={S(C.ink, 1.5)} />
      {lanterns.map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x} y2={y + 5} style={S(C.ink, 1.2)} />
          <ellipse cx={x} cy={y + 10} rx={5.5} ry={7} style={{ ...F(C.verm), stroke: C.ink, strokeWidth: 1 }} />
        </g>
      ))}
      <path d="M-76 -40 L-56 -36 L-60 -29 L-76 -26Z" style={F(C.jade)} />
      <Hall x={-44} y={30} w={46} h={20} cols={2} />
      <Hall x={4} y={28} w={56} h={28} cols={3} roof={C.jade} />
      <Hall x={50} y={30} w={44} h={18} cols={2} />
      <g style={S(C.ink, 1.6, 0.7)}>
        <path d="M-60 28 l6 -6 l6 6" />
        <path d="M34 28 l5 -5 l5 5" />
      </g>
    </g>
  );
};

const Boat: React.FC<{ x: number; y: number; s?: number; sail?: string }> = ({ x, y, s = 1, sail = C.paper4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-28 -2 Q0 12 28 -2 L22 -6 L-24 -6Z" style={{ ...F(C.ink) }} />
    <line x1={0} y1={-6} x2={0} y2={-52} style={S(C.ink, 2)} />
    <path d="M2 -50 Q16 -46 22 -32 Q18 -20 22 -9 L2 -9Z" style={FS(sail, C.ink, 1.8)} />
    <g style={S(C.ink, 1.2, 0.8)}>
      <line x1={2} y1={-40} x2={19} y2={-38} />
      <line x1={2} y1={-29} x2={20} y2={-27} />
      <line x1={2} y1={-18} x2={20} y2={-17} />
    </g>
  </g>
);

const HarborGlyph: React.FC = () => (
  <g>
    {/* crenellated wall with gate tower */}
    <rect x={-92} y={-4} width={86} height={30} style={FS(C.paper4, C.ink, 2.2)} />
    {Array.from({ length: 7 }, (_, i) => (
      <rect key={i} x={-90 + i * 12} y={-10} width={7} height={7} style={F(C.ink)} />
    ))}
    <path d="M-58 26 L-58 14 Q-49 4 -40 14 L-40 26Z" style={F(C.ink)} />
    <Hall x={-49} y={-4} w={58} h={18} cols={2} roof={C.ink} />
    <path d="M-72 -26 L-72 -48 L-56 -44 L-72 -40" style={{ ...S(C.ink, 1.8), fill: C.gold }} />
    {/* pier */}
    <line x1={-6} y1={24} x2={60} y2={24} style={S(C.ink, 3)} />
    {[6, 22, 38, 54].map((x) => (
      <line key={x} x1={x} y1={24} x2={x} y2={34} style={S(C.ink, 2)} />
    ))}
    <Boat x={44} y={18} sail={C.gold2} />
    <Boat x={86} y={34} s={0.62} />
    <g style={S(C.ink2, 1.6, 0.8)}>
      <path d="M-10 38 q8 -5 16 0 t16 0" />
      <path d="M40 42 q8 -5 16 0 t16 0" />
      <path d="M70 48 q6 -4 12 0 t12 0" />
    </g>
  </g>
);

const CinnabarGlyph: React.FC<{ uid: string }> = ({ uid }) => (
  <g>
    <path d="M-92 32 L-84 -26 Q-78 -70 -60 -80 Q-46 -62 -40 -38 L-26 32 Z" style={F(C.verm, 0.5)} />
    <path d="M-92 32 L-84 -26 Q-78 -70 -60 -80 Q-46 -62 -40 -38 L-26 32 Z" style={{ fill: `url(#${uid}-wash)`, stroke: C.ink, strokeWidth: 2.6 }} />
    <path d="M92 32 L84 -36 Q78 -84 60 -92 Q44 -70 38 -40 L26 32 Z" style={F(C.verm, 0.5)} />
    <path d="M92 32 L84 -36 Q78 -84 60 -92 Q44 -70 38 -40 L26 32 Z" style={{ fill: `url(#${uid}-wash)`, stroke: C.ink, strokeWidth: 2.6 }} />
    <g style={S(C.ink, 1.6, 0.7)}>
      <path d="M-82 -36 L-56 -40" />
      <path d="M-84 -6 L-46 -10" />
      <path d="M-86 16 L-36 12" />
      <path d="M80 -50 L50 -54" />
      <path d="M82 -16 L42 -20" />
      <path d="M86 12 L34 8" />
    </g>
    {/* cauldron */}
    <path d="M-20 -2 Q-18 20 0 20 Q18 20 20 -2 Z" style={F(C.ink)} />
    <line x1={-25} y1={-3} x2={25} y2={-3} style={S(C.ink, 3)} />
    <path d="M-17 -4 q-6 -10 -12 -4 M17 -4 q6 -10 12 -4" style={S(C.ink, 2)} />
    <path d="M-11 18 L-14 32 M11 18 L14 32 M0 20 L0 32" style={S(C.ink, 2.4)} />
    <path d="M-7 32 Q-4 22 0 26 Q4 20 7 32Z" style={F(C.verm)} />
    <g style={S(C.ink3, 2.2, 0.85)}>
      <path d="M-4 -8 C-14 -22 6 -30 -4 -44 C-12 -54 2 -62 -2 -74" />
      <path d="M8 -8 C16 -20 2 -28 10 -40 C16 -48 8 -54 12 -62" />
    </g>
  </g>
);

const StarCitadelGlyph: React.FC<{ uid: string }> = ({ uid }) => (
  <g>
    <line x1={86} y1={-104} x2={48} y2={-70} style={S(C.gold2, 5, 0.7)} />
    <line x1={86} y1={-104} x2={48} y2={-70} style={S(C.gold, 1.8)} />
    <Sparkle x={48} y={-70} r={7} />
    <path d="M-60 0 Q0 -6 60 0 Q42 18 22 26 Q8 40 0 46 Q-8 38 -24 26 Q-46 16 -60 0Z" style={{ fill: `url(#${uid}-wash)`, stroke: C.ink, strokeWidth: 2.4 }} />
    <g style={S(C.ink, 1.6, 0.7)}>
      <path d="M-30 8 L-22 24" />
      <path d="M14 10 L6 30" />
      <path d="M34 6 L28 18" />
    </g>
    <rect x={-48} y={-8} width={96} height={8} style={FS(C.paper4, C.ink, 2)} />
    <rect x={-15} y={-58} width={30} height={50} style={FS(C.paper4, C.ink, 2)} />
    <line x1={-5} y1={-50} x2={-5} y2={-10} style={S(C.ink, 1.4, 0.8)} />
    <line x1={5} y1={-50} x2={5} y2={-10} style={S(C.ink, 1.4, 0.8)} />
    <Roof x={0} y={-30} w={48} h={10} />
    <Roof x={0} y={-58} w={42} h={12} c={C.ink} />
    <line x1={0} y1={-70} x2={0} y2={-78} style={S(C.ink, 2)} />
    <circle cx={0} cy={-90} r={12} style={S(C.gold, 2.4)} />
    <ellipse cx={0} cy={-90} rx={13} ry={4.5} transform="rotate(-25 0 -90)" style={S(C.gold, 1.8)} />
    <circle cx={0} cy={-90} r={2.6} style={F(C.gold)} />
    <Cloud x={-50} y={30} s={0.6} />
    <Cloud x={52} y={22} s={0.5} flip />
  </g>
);

const AzureGlyph: React.FC<{ uid: string }> = ({ uid }) => (
  <g>
    <path d="M-96 30 C-74 -10 -60 -62 -42 -82 C-30 -62 -18 -28 -2 30Z" style={{ fill: `url(#${uid}-wash)` }} />
    <path d="M-96 30 C-74 -10 -60 -62 -42 -82 C-30 -62 -18 -28 -2 30" style={S(C.ink, 2.6)} />
    <path d="M96 30 C74 -20 60 -70 40 -88 C28 -64 16 -28 2 30Z" style={{ fill: `url(#${uid}-wash)` }} />
    <path d="M96 30 C74 -20 60 -70 40 -88 C28 -64 16 -28 2 30" style={S(C.ink, 2.6)} />
    <path d="M24 -46 C22 -20 20 0 16 18" style={S(C.paper4, 7)} />
    <path d="M24 -46 C22 -20 20 0 16 18" style={S(C.ink2, 1.2, 0.7, { strokeDasharray: "6 5" })} />
    <ellipse cx={0} cy={-18} rx={100} ry={12} style={F(C.paper4, 0.92)} filter={`url(#${uid}-blur)`} />
    <ellipse cx={-4} cy={24} rx={44} ry={9} style={FS(C.paper4, C.ink, 1.8)} />
    <g style={F(C.jade)}>
      <ellipse cx={-26} cy={24} rx={6} ry={2.6} />
      <ellipse cx={-10} cy={27} rx={6} ry={2.6} />
      <ellipse cx={18} cy={23} rx={6} ry={2.6} />
    </g>
    <path d="M4 22 C2 16 4 12 6 10 C8 12 10 16 8 22Z" style={F(C.verm)} />
  </g>
);

const LotusGlyph: React.FC<{ uid: string }> = ({ uid }) => {
  const petal = "M0 14 C-9 2 -7 -12 0 -22 C7 -12 9 2 0 14Z";
  return (
    <g>
      <path d="M-92 32 L-78 -62 Q-70 -92 -52 -88 L-36 -20 L-26 32Z" style={F(C.verm, 0.28)} />
      <path d="M-92 32 L-78 -62 Q-70 -92 -52 -88 L-36 -20 L-26 32Z" style={{ fill: `url(#${uid}-wash)`, stroke: C.ink, strokeWidth: 2.6 }} />
      <path d="M92 32 L80 -70 Q70 -96 54 -92 L38 -16 L26 32Z" style={F(C.verm, 0.28)} />
      <path d="M92 32 L80 -70 Q70 -96 54 -92 L38 -16 L26 32Z" style={{ fill: `url(#${uid}-wash)`, stroke: C.ink, strokeWidth: 2.6 }} />
      <g style={S(C.ink, 1.5, 0.6)}>
        <path d="M-74 -50 L-62 -10 L-70 20" />
        <path d="M72 -60 L60 -14 L66 18" />
      </g>
      <Hall x={0} y={-30} w={40} h={14} cols={2} roof={C.verm} />
      <g style={S(C.ink3, 2, 0.8)}>
        <path d="M-14 -46 C-20 -56 -8 -62 -14 -72" />
        <path d="M14 -46 C20 -58 8 -64 14 -76" />
      </g>
      <ellipse cx={0} cy={28} rx={30} ry={6} style={F(C.jade, 0.85)} />
      <g transform="translate(0 16)">
        {[-64, -32, 32, 64].map((a) => (
          <path key={a} d={petal} transform={`rotate(${a} 0 14)`} style={{ ...F(C.verm, 0.75), stroke: C.ink, strokeWidth: 1.3 }} />
        ))}
        <path d={petal} style={{ ...F(C.verm), stroke: C.ink, strokeWidth: 1.3 }} />
      </g>
    </g>
  );
};

const JadeCityGlyph: React.FC = () => (
  <g>
    <Hall x={-50} y={-4} w={30} h={10} cols={1} />
    <Hall x={46} y={-4} w={34} h={12} cols={1} />
    <rect x={-96} y={-4} width={192} height={32} style={FS(C.paper4, C.ink, 2.4)} />
    {Array.from({ length: 15 }, (_, i) => (
      <rect key={i} x={-95 + i * 13} y={-10} width={7} height={7} style={F(C.ink)} />
    ))}
    <path d="M-11 28 L-11 12 Q0 0 11 12 L11 28Z" style={F(C.ink)} />
    <Hall x={-86} y={-8} w={26} h={12} cols={1} />
    <Hall x={86} y={-8} w={26} h={12} cols={1} />
    <Hall x={0} y={-6} w={78} h={26} cols={4} roof={C.jade} />
    <rect x={-17} y={-56} width={34} height={14} style={FS(C.paper4, C.ink, 1.8)} />
    <Roof x={0} y={-56} w={56} h={14} c={C.jade} />
    <line x1={0} y1={-70} x2={0} y2={-80} style={S(C.ink, 2)} />
    <circle cx={0} cy={-82} r={3} style={F(C.gold)} />
    <path d="M-86 -24 L-86 -46 L-70 -42 L-86 -38" style={{ ...S(C.ink, 1.6), fill: C.gold }} />
    <path d="M86 -24 L86 -46 L102 -42 L86 -38" style={{ ...S(C.ink, 1.6), fill: C.gold }} />
  </g>
);

const BambooGlyph: React.FC = () => {
  const stalks: [number, number][] = [[-78, -84], [-64, -100], [-50, -76], [50, -88], [64, -104], [78, -80]];
  const leaf = "M0 0 Q9 -4 20 -1 Q9 3 0 0Z";
  return (
    <g>
      {stalks.map(([x, top], i) => (
        <g key={i}>
          <line x1={x} y1={30} x2={x + (i % 2 ? 2 : -2)} y2={top} style={S(C.ink2, 3.4)} />
          {[0.25, 0.5, 0.75].map((k) => (
            <line key={k} x1={x - 3} y1={30 + (top - 30) * k} x2={x + 3} y2={30 + (top - 30) * k} style={S(C.paper4, 1.6)} />
          ))}
          {[0.55, 0.82].map((k, j) => (
            <g key={k} transform={`translate(${x} ${30 + (top - 30) * k})`} style={F(C.jade, 0.9)}>
              <path d={leaf} transform={`rotate(${(i + j) % 2 ? -150 : -30})`} />
              <path d={leaf} transform={`rotate(${(i + j) % 2 ? -190 : 10})`} />
              <path d={leaf} transform={`rotate(${(i + j) % 2 ? -120 : -60})`} />
            </g>
          ))}
        </g>
      ))}
      <rect x={-26} y={-6} width={52} height={36} style={FS(C.paper4, C.ink, 2)} />
      <circle cx={0} cy={14} r={11} style={FS(C.paper3, C.ink, 2)} />
      <Roof x={0} y={-6} w={72} h={16} c={C.jade} />
      <Roof x={0} y={-24} w={44} h={12} c={C.jade} />
      <line x1={0} y1={-36} x2={0} y2={-46} style={S(C.ink, 2)} />
    </g>
  );
};

const FrostGlyph: React.FC = () => (
  <g>
    <path
      d="M-96 30 L-72 -20 L-60 -10 L-38 -72 L-24 -46 L-6 -100 L12 -52 L26 -66 L46 -18 L60 -34 L96 30 Z"
      style={{ ...FS(C.paper4, C.ink, 2.6), strokeLinejoin: "miter" }}
    />
    <g style={F(C.ink, 0.16)}>
      <path d="M-38 -72 L-30 -24 L-44 30 L-20 30 L-24 -46Z" />
      <path d="M-6 -100 L2 -40 L-8 30 L22 30 L12 -52Z" />
      <path d="M26 -66 L32 -16 L28 30 L58 30 L46 -18Z" />
      <path d="M60 -34 L66 4 L62 30 L96 30Z" />
    </g>
    <g style={S(C.ink, 1.5, 0.75)}>
      <path d="M-38 -72 L-30 -24 L-44 30" />
      <path d="M-6 -100 L2 -40 L-8 30" />
      <path d="M26 -66 L32 -16 L28 30" />
      <path d="M-72 -20 L-64 8" />
    </g>
    <g style={S(C.ink2, 1.2, 0.6)}>
      <path d="M-16 -60 l-6 10 M-12 -48 l-7 10 M-8 -36 l-7 10" />
      <path d="M-50 -40 l-6 10 M-46 -28 l-6 10" />
    </g>
    {/* ice spire */}
    <path d="M70 30 L70 -30 L76 -54 L82 -30 L82 30Z" style={FS(C.paper4, C.ink, 2)} />
    <line x1={76} y1={-28} x2={76} y2={24} style={S(C.ink2, 1.2, 0.7)} />
    {([[-80, -58], [-60, -92], [58, -88], [90, -54]] as const).map(([x, y], i) => (
      <g key={i} style={S(C.ink2, 1.4)} transform={`translate(${x} ${y})`}>
        <path d="M-6 0 L6 0 M-3 -5.2 L3 5.2 M-3 5.2 L3 -5.2" />
      </g>
    ))}
    <Sparkle x={34} y={-96} r={6} />
    <Sparkle x={-30} y={-104} r={4.5} o={0.8} />
  </g>
);

const AshenGlyph: React.FC<{ uid: string }> = ({ uid }) => {
  const sword = (x: number, y: number, a: number, k: number) => (
    <g key={k} transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d="M-2 0 L-2 -34 L0 -40 L2 -34 L2 0Z" style={FS(C.paper4, C.ink, 1.6)} />
      <line x1={-8} y1={-4} x2={8} y2={-4} style={S(C.ink, 3.2)} />
      <line x1={0} y1={-4} x2={0} y2={6} style={S(C.ink, 2.6)} />
    </g>
  );
  return (
    <g>
      <ellipse cx={42} cy={-84} rx={20} ry={11} style={F(C.ink, 0.35)} filter={`url(#${uid}-blur)`} />
      <ellipse cx={24} cy={-98} rx={26} ry={12} style={F(C.ink, 0.28)} filter={`url(#${uid}-blur)`} />
      <ellipse cx={0} cy={-108} rx={30} ry={12} style={F(C.ink, 0.2)} filter={`url(#${uid}-blur)`} />
      <path d="M2 4 L36 -60 Q46 -66 56 -60 L92 4Z" style={{ fill: `url(#${uid}-wash)`, stroke: C.ink, strokeWidth: 2.4 }} />
      <path d="M38 -60 Q46 -54 54 -60" style={S(C.verm, 3)} />
      <g style={F(C.verm)}>
        <circle cx={40} cy={-72} r={2.2} />
        <circle cx={52} cy={-78} r={1.8} />
        <circle cx={30} cy={-82} r={1.6} />
      </g>
      <path d="M-96 32 L-96 10 Q-62 -6 -30 8 T30 6 T96 10 L96 32Z" style={F(C.ink, 0.14)} />
      <path d="M-96 10 Q-62 -6 -30 8 T30 6 T96 10" style={S(C.ink2, 2.4)} />
      <path d="M-84 24 Q-52 14 -20 22 T44 20 T92 24" style={S(C.ink2, 1.8, 0.8)} />
      {sword(-62, 10, -12, 1)}
      {sword(-34, 6, 8, 2)}
      {sword(-8, 12, -4, 3)}
      {sword(22, 8, 14, 4)}
    </g>
  );
};

const VelvetGlyph: React.FC<{ uid: string }> = ({ uid }) => (
  <g>
    <ellipse cx={0} cy={24} rx={84} ry={14} style={F(C.ink, 0.8)} filter={`url(#${uid}-blur)`} />
    <path d="M-62 -84 A15 15 0 1 0 -50 -60 A12 12 0 1 1 -62 -84Z" style={F(C.gold)} />
    <path d="M-34 26 L-26 -10 L26 -10 L34 26Z" style={F(C.ink)} />
    <rect x={-40} y={-20} width={80} height={14} style={F(C.ink)} />
    {Array.from({ length: 7 }, (_, i) => (
      <rect key={i} x={-40 + i * 12} y={-26} width={6} height={7} style={F(C.ink)} />
    ))}
    <path d="M-34 -20 L-34 -50 L-26 -72 L-18 -50 L-18 -20Z" style={F(C.ink)} />
    <path d="M34 -20 L34 -50 L26 -72 L18 -50 L18 -20Z" style={F(C.ink)} />
    <path d="M-9 -20 L-9 -66 L0 -104 L9 -66 L9 -20Z" style={F(C.ink)} />
    <g style={F(C.gold2)}>
      <rect x={-2} y={-58} width={4} height={7} rx={2} />
      <rect x={-28} y={-44} width={4} height={6} rx={2} />
      <rect x={24} y={-44} width={4} height={6} rx={2} />
      <rect x={-2} y={-14} width={4} height={6} rx={2} />
    </g>
    <g style={S(C.gold, 1.8, 0.85)}>
      <path d="M54 -40 C64 -46 60 -58 52 -56 C46 -54 50 -46 56 -50" />
      <path d="M-58 -20 C-68 -26 -64 -36 -56 -34 C-50 -32 -54 -26 -60 -28" />
    </g>
    <path d="M-60 30 L-40 22 L-30 30 M34 24 L50 30 L66 22" style={S(C.verm, 1.6, 0.7)} />
  </g>
);

const ImmortalGlyph: React.FC = () => (
  <g>
    <g style={S(C.gold2, 2, 0.7)}>
      {[-60, -35, -12, 12, 35, 60].map((a) => (
        <line key={a} x1={0} y1={-70} x2={Math.sin((a * Math.PI) / 180) * 90} y2={-70 - Math.cos((a * Math.PI) / 180) * 50} />
      ))}
    </g>
    <rect x={-58} y={-8} width={116} height={8} style={FS(C.paper4, C.ink, 2)} />
    <Hall x={0} y={-8} w={104} h={26} cols={4} roof={C.gold} />
    <rect x={-22} y={-64} width={44} height={16} style={FS(C.paper4, C.ink, 1.8)} />
    <Roof x={0} y={-64} w={66} h={15} c={C.gold} />
    <line x1={0} y1={-78} x2={0} y2={-90} style={S(C.ink, 2)} />
    <circle cx={0} cy={-92} r={3.4} style={F(C.gold)} />
    <Hall x={-76} y={-2} w={34} h={14} cols={1} roof={C.gold} />
    <Hall x={76} y={-2} w={34} h={14} cols={1} roof={C.gold} />
    <Cloud x={-54} y={12} s={0.95} />
    <Cloud x={46} y={14} s={1.05} flip />
    <Cloud x={-4} y={26} s={0.85} />
  </g>
);

const CelestialGlyph: React.FC = () => {
  const stars: Pt[] = [[-86, -86], [-62, -106], [-30, -96], [22, -116], [58, -98], [84, -80]];
  return (
    <g>
      <path d={`M${stars.map((p) => p.join(" ")).join(" L")}`} style={S(C.gold, 1.4, 0.8)} />
      {stars.map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} r={i % 2 ? 5 : 6.5} />
      ))}
      <path d="M-58 -26 Q-40 -40 -24 -26 M24 -26 Q40 -40 58 -26" style={S(C.ink, 2.2)} />
      {([[-42, 0.75], [42, 0.75], [0, 1]] as const).map(([x, k]) => (
        <g key={x} transform={`translate(${x} 30) scale(${k})`}>
          <rect x={-9} y={-90} width={18} height={90} style={FS(C.paper4, C.ink, 2.2)} />
          <path d="M-14 -90 L0 -130 L14 -90Z" style={F(C.ink)} />
          <rect x={-14} y={-60} width={28} height={5} style={F(C.ink)} />
          <rect x={-14} y={-30} width={28} height={5} style={F(C.ink)} />
          <circle cx={0} cy={-136} r={3} style={F(C.gold)} />
        </g>
      ))}
      <Sparkle x={70} y={-50} r={11} />
    </g>
  );
};

const EclipseGlyph: React.FC<{ uid: string }> = ({ uid }) => (
  <g>
    <circle cx={0} cy={-30} r={70} style={F(C.verm, 0.55)} filter={`url(#${uid}-blurBig)`} />
    <circle cx={0} cy={-30} r={52} style={S(C.gold2, 1.4, 0.7)} />
    <circle cx={0} cy={-30} r={44} style={S(C.verm, 7)} />
    <circle cx={0} cy={-30} r={38} style={F(C.ink)} />
    <path d="M-30 -52 A38 38 0 0 1 22 -60" style={S(C.gold2, 2, 0.6)} />
    <path d="M-80 30 L-56 6 L-40 18 L-20 -4 L0 14 L18 -6 L38 16 L56 2 L80 30Z" style={{ fill: C.ink, stroke: C.verm, strokeWidth: 2, strokeOpacity: 0.85 }} />
    <path d="M-30 30 L-18 22 L-6 28 L6 20 L22 30" style={S(C.verm, 2.4)} />
  </g>
);

const GLYPHS: Record<string, (uid: string) => React.ReactNode> = {
  sect: (uid) => <SectGlyph uid={uid} />,
  qingyun_market: () => <MarketGlyph />,
  jade_harbor: () => <HarborGlyph />,
  cinnabar_valley: (uid) => <CinnabarGlyph uid={uid} />,
  starfall_citadel: (uid) => <StarCitadelGlyph uid={uid} />,
  ashfall_waystation: () => <MarketGlyph />,
  cloudsea_market: () => <HarborGlyph />,
  willow_ferry: () => <HarborGlyph />,
  inkstone_academy: () => <MarketGlyph />,
  thousand_bell_monastery: () => <MarketGlyph />,
  moonwell_ghost_market: () => <MarketGlyph />,
  azure_mist_valley: (uid) => <AzureGlyph uid={uid} />,
  crimson_lotus_gorge: (uid) => <LotusGlyph uid={uid} />,
  jade_merchant_city: () => <JadeCityGlyph />,
  emerald_bamboo_sanctuary: () => <BambooGlyph />,
  frostveil_domain: () => <FrostGlyph />,
  ashen_blade_wastes: (uid) => <AshenGlyph uid={uid} />,
  velvet_abyss_citadel: (uid) => <VelvetGlyph uid={uid} />,
  immortal_citadel: () => <ImmortalGlyph />,
  starfall_celestial_court: () => <CelestialGlyph />,
  crimson_eclipse_abyss: (uid) => <EclipseGlyph uid={uid} />,
};

/* ------------------------------------------------------------- scenery */

const ECLIPSE = PLACE_POS.crimson_eclipse_abyss;

/** Coastline (north → south); the sea lies to its east. */
const COAST: Pt[] = [[1000, 1985], [962, 2060], [930, 2150], [905, 2250], [872, 2330], [820, 2420], [760, 2510], [716, 2600]];
const RIVER: Pt[] = [[150, 1215], [96, 1330], [110, 1450], [150, 1560], [130, 1650], [170, 1700], [420, 1835], [545, 1990], [600, 2110], [700, 2190], [790, 2265], [895, 2290]];

function coastX(y: number): number {
  for (let i = 1; i < COAST.length; i++) {
    const [ax, ay] = COAST[i - 1];
    const [bx, by] = COAST[i];
    if (y >= ay && y <= by) return ax + ((bx - ax) * (y - ay)) / (by - ay);
  }
  return 1000;
}

const SCENERY = (() => {
  const r = rng(20261118);
  // Gold stardust: density rises toward the celestial top.
  const dust: { x: number; y: number; r: number; o: number }[] = [];
  for (let i = 0; i < 300; i++) {
    const y = Math.pow(r(), 2.1) * 1750;
    dust.push({ x: r() * MAP_W, y, r: 1.2 + r() * (y < 700 ? 2.8 : 1.6), o: 0.35 + r() * 0.55 * (1 - y / 2400) });
  }
  const sparkles: { x: number; y: number; r: number }[] = [];
  for (let i = 0; i < 22; i++) sparkles.push({ x: 30 + r() * 940, y: 30 + Math.pow(r(), 1.6) * 900, r: 5 + r() * 8 });
  // Waves in the sea.
  const waves: { x: number; y: number; w: number }[] = [];
  for (let i = 0; i < 70 && waves.length < 34; i++) {
    const y = 2010 + r() * 580;
    const x = coastX(y) + 22 + r() * 180;
    if (x < 980) waves.push({ x, y, w: 14 + r() * 14 });
  }
  return { dust, sparkles, waves };
})();

/** Vortex spiral arms around the eclipse. */
const VORTEX_ARMS = Array.from({ length: 7 }, (_, k) => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 18; i++) {
    const rad = 70 + i * 17;
    const th = (k * 2 * Math.PI) / 7 + i * 0.2;
    pts.push([ECLIPSE[0] + Math.cos(th) * rad, ECLIPSE[1] - 30 + Math.sin(th) * rad * 0.72]);
  }
  return smoothPath(pts);
});

const PINES: [number, number, number][] = [
  [80, 2470, 1.1], [112, 2492, 0.85], [300, 2290, 0.9], [330, 2310, 0.75], [640, 2520, 1], [672, 2540, 0.8],
  [600, 2240, 0.8], [380, 2120, 0.9], [410, 2140, 0.7], [70, 2050, 0.9], [640, 2040, 0.85], [905, 1880, 0.9],
  [60, 1820, 0.8], [470, 1640, 0.8], [880, 1660, 0.85], [920, 1690, 0.7], [40, 1520, 0.9], [520, 1430, 0.8],
  [900, 1420, 0.8], [880, 1210, 0.7], [470, 1300, 0.7],
];

const Painting = memo(function Painting({ uid, dim }: { uid: string; dim: string }) {
  const dimmed = new Set(dim ? dim.split(",") : []);
  const seaD = `${smoothPath(COAST)} L1000 2600 L1000 ${COAST[0][1]} Z`;
  const riverD = smoothPath(RIVER);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${MAP_W} ${MAP_H}`}
      className="block h-auto w-full"
      aria-hidden="true"
      focusable="false"
      style={{ strokeLinecap: "round", strokeLinejoin: "round" }}
    >
      <defs>
        <linearGradient id={`${uid}-wash`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: C.ink, stopOpacity: 0.62 }} />
          <stop offset="0.45" style={{ stopColor: C.ink, stopOpacity: 0.22 }} />
          <stop offset="1" style={{ stopColor: C.ink, stopOpacity: 0 }} />
        </linearGradient>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: C.ink, stopOpacity: 0.5 }} />
          <stop offset="0.5" style={{ stopColor: C.ink, stopOpacity: 0.14 }} />
          <stop offset="1" style={{ stopColor: C.ink, stopOpacity: 0 }} />
        </linearGradient>
        <radialGradient id={`${uid}-vortex`} cx={ECLIPSE[0]} cy={ECLIPSE[1] - 30} r={430} gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: C.ink, stopOpacity: 1 }} />
          <stop offset="0.4" style={{ stopColor: C.ink, stopOpacity: 0.9 }} />
          <stop offset="0.72" style={{ stopColor: C.ink, stopOpacity: 0.4 }} />
          <stop offset="1" style={{ stopColor: C.ink, stopOpacity: 0 }} />
        </radialGradient>
        <radialGradient id={`${uid}-vignette`} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.6" style={{ stopColor: C.ink, stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: C.ink, stopOpacity: 0.16 }} />
        </radialGradient>
        <filter id={`${uid}-blur`} x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={`${uid}-blurBig`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
        <filter id={`${uid}-rough`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="6" />
        </filter>
      </defs>

      {/* paper */}
      <rect width={MAP_W} height={MAP_H} style={F(C.paper2)} />
      <rect width={MAP_W} height={1100} style={{ fill: `url(#${uid}-sky)` }} opacity={0.22} />

      {/* distant wash mountains */}
      <g filter={`url(#${uid}-blurBig)`} opacity={0.38}>
        <path d="M0 2200 C80 2120 140 2090 220 2150 C300 2060 380 2080 440 2140 L440 2260 L0 2260Z" style={F(C.ink, 0.35)} />
        <path d="M560 2080 C640 1990 700 2000 760 2050 C820 1990 900 1990 1000 2040 L1000 2140 L560 2140Z" style={F(C.ink, 0.3)} />
        <path d="M0 1610 C90 1540 160 1560 230 1600 L230 1680 L0 1680Z" style={F(C.ink, 0.3)} />
        <path d="M800 1460 C860 1400 940 1400 1000 1440 L1000 1520 L800 1520Z" style={F(C.ink, 0.3)} />
        <path d="M0 1010 C80 940 160 950 220 1000 L220 1080 L0 1080Z" style={F(C.ink, 0.35)} />
        <path d="M780 860 C850 790 940 800 1000 840 L1000 920 L780 920Z" style={F(C.ink, 0.35)} />
        <path d="M0 700 C90 630 170 640 230 690 L230 760 L0 760Z" style={F(C.ink, 0.35)} />
      </g>

      {/* crimson eclipse vortex */}
      <circle cx={ECLIPSE[0]} cy={ECLIPSE[1] - 30} r={430} style={{ fill: `url(#${uid}-vortex)` }} />
      <g style={S(C.paper3, 3, 0.16)}>
        {VORTEX_ARMS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g style={S(C.verm, 1.6, 0.35)}>
        {VORTEX_ARMS.slice(0, 3).map((d, i) => (
          <path key={i} d={d} transform={`rotate(${12 + i * 3} ${ECLIPSE[0]} ${ECLIPSE[1] - 30})`} />
        ))}
      </g>

      {/* sea and coast */}
      <path d={seaD} style={F(C.paper3, 0.75)} />
      <path d={smoothPath(COAST)} style={S(C.ink, 3)} filter={`url(#${uid}-rough)`} />
      <path d={smoothPath(COAST.map(([x, y]) => [x + 14, y + 4] as Pt))} style={S(C.ink2, 1.4, 0.55, { strokeDasharray: "18 10" })} />
      <g style={S(C.ink2, 1.6, 0.6)}>
        {SCENERY.waves.map((w, i) => (
          <path key={i} d={`M${w.x} ${w.y} q${w.w / 4} ${-w.w / 4} ${w.w / 2} 0 t${w.w / 2} 0`} />
        ))}
      </g>

      {/* river */}
      <path d={riverD} style={S(C.ink, 26, 0.5)} filter={`url(#${uid}-rough)`} />
      <path d={riverD} style={S(C.paper3, 22)} filter={`url(#${uid}-rough)`} />
      <path d={riverD} style={S(C.ink, 14, 0.06)} />
      <path d={riverD} style={S(C.ink2, 1.6, 0.55, { strokeDasharray: "7 6 2 30" })} transform="translate(-3 -2)" />
      <path d={riverD} style={S(C.ink2, 1.3, 0.45, { strokeDasharray: "4 34 9 12" })} transform="translate(4 3)" />

      {/* mountain ranges */}
      <Range uid={uid} base={2600} peaks={[[40, 120], [110, 80], [170, 54]]} />
      <Range uid={uid} base={2600} peaks={[[300, 70], [360, 110], [420, 66]]} o={0.75} />
      <Range uid={uid} base={2205} peaks={[[350, 96], [420, 140], [480, 92], [540, 120]]} o={0.85} />
      <Range uid={uid} base={2010} peaks={[[600, 70], [660, 110]]} o={0.7} />
      <Range uid={uid} base={1990} peaks={[[860, 90], [930, 140], [990, 90]]} />
      <Range uid={uid} base={1780} peaks={[[480, 90], [540, 130], [600, 80]]} o={0.8} />
      <Range uid={uid} base={1700} peaks={[[30, 100], [90, 70]]} />
      <Range uid={uid} base={1560} peaks={[[860, 110], [930, 160], [990, 100]]} />
      <Range uid={uid} base={1400} peaks={[[480, 80], [530, 120]]} o={0.75} />
      <Range uid={uid} base={1380} peaks={[[20, 110], [80, 80]]} />
      <Range uid={uid} base={1240} peaks={[[470, 70], [520, 100], [570, 60]]} o={0.7} />
      <Range uid={uid} base={1110} peaks={[[860, 120], [940, 170], [1000, 120]]} />
      <Range uid={uid} base={1090} peaks={[[0, 140], [60, 110], [110, 70]]} />
      <Range uid={uid} base={960} peaks={[[470, 80], [530, 110]]} o={0.7} />
      <Range uid={uid} base={830} peaks={[[860, 110], [930, 150], [990, 100]]} />
      <Range uid={uid} base={780} peaks={[[20, 120], [80, 90]]} />

      {/* frost glaciers around Frostveil */}
      <g opacity={dimmed.has("frostveil_domain") ? 0.45 : 1}>
        <path d="M80 1230 L110 1170 L124 1186 L150 1120 L170 1160 L186 1140 L214 1230Z" style={{ ...FS(C.paper4, C.ink, 2.2), strokeLinejoin: "miter" }} />
        <path d="M150 1120 L156 1170 L146 1230 L176 1230 L170 1160Z" style={F(C.ink, 0.15)} />
        <path d="M420 1200 L440 1160 L452 1172 L470 1132 L486 1170 L510 1200Z" style={{ ...FS(C.paper4, C.ink, 2), strokeLinejoin: "miter" }} />
      </g>

      {/* ash dunes and drifting ash */}
      <g opacity={0.6} style={S(C.ink2, 1.8)}>
        <path d="M820 1060 q30 -14 60 0 t60 0" />
        <path d="M850 1080 q24 -10 48 0 t48 0" />
        <path d="M560 1060 q24 -10 48 0 t48 0" />
      </g>

      {/* clouds under the Sovereign Citadel */}
      <Cloud x={560} y={760} s={0.9} />
      <Cloud x={880} y={720} s={1.1} flip />
      <Cloud x={860} y={620} s={0.7} />
      <Cloud x={430} y={655} s={0.7} flip />

      {/* mist bands */}
      <g filter={`url(#${uid}-blur)`}>
        {[2160, 1985, 1790, 1660, 1395, 1235, 1095, 950, 800].map((y, i) => (
          <ellipse key={y} cx={i % 2 ? 640 : 360} cy={y} rx={300} ry={13} style={F(C.paper4, 0.85)} />
        ))}
      </g>

      {/* pines */}
      {PINES.map(([x, y, s], i) => (
        <Pine key={i} x={x} y={y} s={s * 1.2} />
      ))}

      {/* birds */}
      <g style={S(C.ink, 2)}>
        <path d="M560 1520 q8 -8 14 0 q6 -8 14 0" />
        <path d="M590 1500 q6 -6 11 0 q5 -6 11 0" />
        <path d="M380 2000 q8 -8 14 0 q6 -8 14 0" />
        <path d="M620 1160 q7 -7 12 0 q5 -7 12 0" />
      </g>

      {/* gold stardust */}
      <g style={F(C.gold)}>
        {SCENERY.dust.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} opacity={d.o} />
        ))}
      </g>
      {SCENERY.sparkles.map((s, i) => (
        <Sparkle key={i} x={s.x} y={s.y} r={s.r} c={i % 3 ? C.gold : C.gold2} o={0.85} />
      ))}

      {/* roads */}
      {ROAD_GEOM.map((r) => {
        const faint = dimmed.has(r.a) || dimmed.has(r.b);
        return (
          <g key={`${r.a}-${r.b}`} opacity={faint ? 0.4 : 1}>
            <path d={r.d} style={S(C.paper4, 9, 0.8)} />
            <path d={r.d} style={S(C.ink, 3.6, 0.85, { strokeDasharray: "0.1 11" })} />
          </g>
        );
      })}

      {/* landmarks */}
      {PLACE_IDS.map((id) => {
        const [x, y] = PLACE_POS[id];
        const faded = dimmed.has(id);
        const dark = id === "crimson_eclipse_abyss";
        return (
          <g key={id} transform={`translate(${x} ${y})`}>
            {!dark && <ellipse cx={0} cy={-18} rx={id === "sect" ? 150 : 104} ry={id === "sect" ? 110 : 74} style={F(C.paper2, 0.8)} filter={`url(#${uid}-blurBig)`} />}
            <g opacity={faded ? 0.38 : 1} style={faded ? { filter: "grayscale(1)" } : undefined}>
              {GLYPHS[id]?.(uid)}
            </g>
          </g>
        );
      })}

      {/* paper vignette */}
      <rect width={MAP_W} height={MAP_H} style={{ fill: `url(#${uid}-vignette)` }} />
    </svg>
  );
});

/* -------------------------------------------------------- traveller layer */

/** Small robed cultivator; `sword` puts them on a flying sword. */
/** Compass, title column and seals: drawn live over the baked map (images can't use the brush font). */
const MapLettering: React.FC = () => (
  <svg
    viewBox={`0 0 ${MAP_W} ${MAP_H}`}
    className="pointer-events-none absolute inset-0 h-full w-full"
    aria-hidden="true"
    focusable="false"
    style={{ strokeLinecap: "round", strokeLinejoin: "round" }}
  >
      {/* compass rose */}
    <g transform="translate(108 128)">
      <circle r={54} style={S(C.ink2, 1.6)} />
      <circle r={46} style={S(C.ink2, 1, 0.6, { strokeDasharray: "2 5" })} />
      <path d="M0 -62 L9 -9 L0 0 L-9 -9Z" style={F(C.verm)} />
      <path d="M0 62 L9 9 L0 0 L-9 9Z" style={F(C.ink)} />
      <path d="M62 0 L9 9 L0 0 L9 -9Z" style={F(C.ink)} />
      <path d="M-62 0 L-9 9 L0 0 L-9 -9Z" style={F(C.ink)} />
      <path d="M30 -30 L6 6 M-30 30 L-6 -6 M30 30 L6 -6 M-30 -30 L-6 6" style={S(C.ink2, 2)} />
      <text y={-70} textAnchor="middle" style={{ fill: C.ink, fontFamily: "var(--font-seal, serif)", fontSize: 26 }}>
        北
      </text>
    </g>

    {/* title column + seal */}
    <g style={{ fill: C.ink, fontFamily: "var(--font-seal, serif)", fontSize: 44 }} textAnchor="middle" opacity={0.85}>
      {"九州行旅圖".split("").map((ch, i) => (
        <text key={i} x={940} y={90 + i * 50}>
          {ch}
        </text>
      ))}
    </g>
    <g transform="translate(940 370)">
      <rect x={-26} y={-26} width={52} height={52} rx={5} style={F(C.verm)} />
      <rect x={-21} y={-21} width={42} height={42} rx={3} style={S(C.paper4, 1.4, 0.7)} />
      <text y={13} textAnchor="middle" style={{ fill: C.paper4, fontFamily: "var(--font-seal, serif)", fontSize: 34 }}>
        道
      </text>
    </g>
    <g transform="translate(935 2530) rotate(-4)">
      <rect x={-34} y={-46} width={68} height={92} rx={6} style={F(C.verm, 0.9)} />
      <rect x={-28} y={-40} width={56} height={80} rx={4} style={S(C.paper4, 1.6, 0.7)} />
      <text y={-6} textAnchor="middle" style={{ fill: C.paper4, fontFamily: "var(--font-seal, serif)", fontSize: 32 }}>
        天
      </text>
      <text y={30} textAnchor="middle" style={{ fill: C.paper4, fontFamily: "var(--font-seal, serif)", fontSize: 32 }}>
        命
      </text>
    </g>

  </svg>
);

const Figure: React.FC<{ sword?: boolean }> = ({ sword }) => (
  <g>
    <ellipse cx={0} cy={-16} rx={24} ry={30} style={F(C.paper4, 0.75)} />
    {sword && (
      <g>
        <path d="M-30 10 L26 6 L34 8 L26 10Z" style={FS(C.gold2, C.ink, 1.4)} />
        <line x1={-24} y1={4} x2={-24} y2={14} style={S(C.ink, 2.4)} />
      </g>
    )}
    <path d="M0 -26 C-6 -14 -12 -2 -14 8 L14 8 C12 -2 6 -14 0 -26Z" style={F(C.ink)} />
    <path d="M-4 -20 C-14 -16 -20 -10 -24 -4 M4 -20 C14 -18 22 -14 26 -10" style={S(C.ink, 3)} />
    <path d="M-8 -6 L8 -6" style={S(C.verm, 2.6)} />
    <circle cx={0} cy={-32} r={6} style={F(C.ink)} />
    <circle cx={0} cy={-40} r={3} style={F(C.ink)} />
  </g>
);

const Journey: React.FC<{ fromId: string; toId: string; progress: number; hideFigure?: boolean }> = ({ fromId, toId, progress, hideFigure }) => {
  const poly = useMemo(() => travelPolyline(fromId, toId), [fromId, toId]);
  if (!poly) return null;
  const t = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const { p, angle, index } = pointAlong(poly, t);
  const done = [...poly.slice(0, index), p];
  const rest = [p, ...poly.slice(index)];
  const line = (pts: Pt[]) => `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L")}`;
  // sword-light streak: the last ~110 units of the travelled path
  const trail: Pt[] = [p];
  let acc = 0;
  for (let i = done.length - 2; i >= 0 && acc < 110; i--) {
    acc += Math.hypot(done[i + 1][0] - done[i][0], done[i + 1][1] - done[i][1]);
    trail.unshift(done[i]);
  }
  const facingLeft = Math.cos(angle) < 0;
  return (
    <g>
      <path d={line(rest)} style={S(C.paper4, 12, 0.9)} />
      <path d={line(rest)} style={S(C.gold, 6, 1, { strokeDasharray: "0.1 13" })} />
      {done.length > 1 && <path d={line(done)} style={S(C.verm, 3.2, 0.75, { strokeDasharray: "12 8" })} />}
      {trail.length > 1 && (
        <>
          <path d={line(trail)} style={S(C.gold2, 11, 0.45)} />
          <path d={line(trail)} style={S(C.gold, 3, 0.9)} />
        </>
      )}
      {!hideFigure && (
        <g transform={`translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`}>
          <g className="iwm-bob">
            <g transform={`scale(${facingLeft ? -1.35 : 1.35} 1.35)`}>
              <Figure sword />
            </g>
          </g>
        </g>
      )}
    </g>
  );
};

/* ------------------------------------------------------------------ styles */

const STYLES = `
.iwm-hero { transform: translate(-50%, -50%); transition: left 1s linear, top 1s linear; }
.iwm-hero-medal { display: block; width: clamp(30px, 9cqw, 44px); height: clamp(30px, 9cqw, 44px); border-radius: 9999px; overflow: hidden;
  background: #17181d; box-shadow: 0 0 0 2px var(--paper-4, #fcfbf8), 0 0 0 3.5px var(--gold, #a8853a), 0 4px 10px rgba(10,10,14,.35); }
.iwm-hero-medal img { width: 100%; height: 100%; object-fit: cover; object-position: center 14%; transform: scale(1.3); }
.iwm-bob-html { animation: iwmBobHtml 1.6s ease-in-out infinite; }
@keyframes iwmBobHtml { 0%, 100% { translate: 0 0; } 50% { translate: 0 -3px; } }
@media (prefers-reduced-motion: reduce) { .iwm-hero { transition: none; } .iwm-bob-html { animation: none; } }
.iwm-root { container-type: inline-size; --iwm-hit: max(44px, 12.5cqw); --iwm-fs: clamp(10.5px, 3.1cqw, 14.5px); --iwm-pw: clamp(96px, 29cqw, 196px); }
.iwm-node { position: absolute; display: flex; flex-direction: column; align-items: center; width: max-content; max-width: var(--iwm-pw);
  transform: translate(-50%, calc(var(--iwm-hit) / -2)); padding: 0; border: 0; background: none; cursor: pointer;
  -webkit-tap-highlight-color: transparent; touch-action: manipulation; outline: none; color: inherit; }
/* A press must not move a place: the global button:active nudge would replace this centring transform
   (the place jumped half its width right and down while held). */
.iwm-node:not(:disabled):active { transform: translate(-50%, calc(var(--iwm-hit) / -2)); transition: none; }
.iwm-hit { position: relative; display: block; width: var(--iwm-hit); height: var(--iwm-hit); border-radius: 9999px; }
.iwm-node:focus-visible .iwm-hit { box-shadow: inset 0 0 0 2px ${C.gold}, 0 0 0 2px ${C.paper4}; }
.iwm-node:focus-visible .iwm-plaque { outline: 2px solid ${C.gold}; outline-offset: 3px; }
.iwm-plaque { position: relative; display: flex; flex-direction: column; align-items: center; margin-top: -6px; max-width: var(--iwm-pw);
  padding: .26em .62em .3em; border-radius: 3px; font-family: var(--font-heading, serif); font-weight: 700; font-size: var(--iwm-fs);
  line-height: 1.12; letter-spacing: .01em; color: ${C.ink}; text-align: center; text-wrap: balance;
  background: linear-gradient(${C.paper4}, ${C.paper2});
  border: 1px solid color-mix(in srgb, ${C.gold} 70%, transparent);
  box-shadow: inset 0 0 0 2px ${C.paper4}, inset 0 0 0 2.6px color-mix(in srgb, ${C.gold2} 70%, transparent), 0 1px 3px rgba(21,21,26,.22); }
.iwm-plaque::before, .iwm-plaque::after { content: ""; position: absolute; top: -3px; bottom: -3px; width: 3px; border-radius: 2px; background: ${C.ink}; }
.iwm-plaque::before { left: -2px; } .iwm-plaque::after { right: -2px; }
.iwm-sub { display: inline-flex; align-items: center; gap: .25em; margin-top: .14em; font-family: var(--font-body, sans-serif); font-weight: 600; font-size: .74em; letter-spacing: .02em; color: ${C.ink3}; white-space: nowrap; }
.iwm-lock { flex: none; width: 1.55em; height: 1.55em; color: ${C.ink2}; }
.iwm-seal { position: absolute; top: -.62em; display: grid; place-items: center; width: 1.35em; height: 1.35em; border-radius: 2px; font-family: var(--font-seal, serif); font-weight: 400; font-size: .92em; line-height: 1; color: ${C.paper4}; box-shadow: inset 0 0 0 1px rgba(255,255,255,.3), 0 1px 2px rgba(21,21,26,.25); }
.iwm-seal-l { left: -.75em; }
.iwm-seal-r { right: -.75em; }
.iwm-locked .iwm-plaque { color: ${C.ink3}; background: ${C.paper3}; border-color: color-mix(in srgb, ${C.ink3} 45%, transparent); box-shadow: 0 1px 2px rgba(21,21,26,.12); }
.iwm-locked .iwm-plaque::before, .iwm-locked .iwm-plaque::after { background: ${C.ink3}; }
.iwm-here .iwm-plaque { border-color: ${C.verm}; box-shadow: inset 0 0 0 2px ${C.paper4}, inset 0 0 0 2.6px color-mix(in srgb, ${C.verm} 45%, transparent), 0 1px 4px rgba(168,50,42,.3); }
.iwm-here .iwm-sub { color: ${C.verm}; }
.iwm-dest .iwm-sub { color: ${C.gold}; }
.iwm-ring, .iwm-pulse { position: absolute; inset: 6%; border-radius: 9999px; border: 2px solid ${C.gold}; pointer-events: none; }
.iwm-ring { border-color: color-mix(in srgb, ${C.gold2} 85%, transparent); }
.iwm-pulse { animation: iwmPulse 2s ease-out infinite; }
@keyframes iwmPulse { 0% { transform: scale(.75); opacity: .95; } 80%, 100% { transform: scale(1.3); opacity: 0; } }
.iwm-bob { animation: iwmBob 2.4s ease-in-out infinite; }
@keyframes iwmBob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
@media (prefers-reduced-motion: reduce) {
  .iwm-pulse, .iwm-bob { animation: none; }
  .iwm-pulse { transform: none; opacity: .7; }
}`;

const STATUS_SEAL: Record<"allied" | "dominated" | "destroyed", { glyph: string; bg: string; label: string }> = {
  allied: { glyph: "盟", bg: C.jade, label: "allied" },
  dominated: { glyph: "霸", bg: C.gold, label: "dominated" },
  destroyed: { glyph: "燼", bg: C.ink3, label: "destroyed" },
};

function nodeLabel(n: WorldMapNode): string {
  const bits = [n.name];
  if (n.here) bits.push("you are here");
  if (n.destination) bits.push("travelling here");
  if (n.status) bits.push(STATUS_SEAL[n.status].label);
  if (n.locked) bits.push(n.lockReason ? `locked, ${n.lockReason}` : "locked");
  return bits.join(", ");
}

/* --------------------------------------------------------------- component */

/** Redraw only when the map's content changes (the game ticks every second; the parent rebuilds the
 *  node list each time). A journey redraws as the traveller moves. */
function sameWorldMap(a: InkWorldMapProps, b: InkWorldMapProps): boolean {
  if (a.selectedId !== b.selectedId || a.className !== b.className) return false;
  const ta = a.travel, tb = b.travel;
  if (Boolean(ta) !== Boolean(tb)) return false;
  if (a.travellerPortrait !== b.travellerPortrait) return false;
  if (ta && tb && (ta.fromId !== tb.fromId || ta.toId !== tb.toId || Math.abs(ta.progress - tb.progress) > 0.002)) return false;
  if (a.nodes === b.nodes) return true;
  if (a.nodes.length !== b.nodes.length) return false;
  return a.nodes.every((n, i) => JSON.stringify(n) === JSON.stringify(b.nodes[i]));
}

export const InkWorldMap: React.FC<InkWorldMapProps> = React.memo(function InkWorldMap({ nodes, selectedId, onSelect, travel, travellerPortrait, className }) {
  const uid = `iwm${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const known = nodes.filter((n) => PLACE_POS[n.id]);
  const byId = new Map(known.map((n) => [n.id, n]));
  const dim = PLACE_IDS.filter((id) => !byId.has(id) || byId.get(id)!.locked).join(",");
  const journey = travel && PLACE_POS[travel.fromId] && PLACE_POS[travel.toId] && travel.fromId !== travel.toId ? travel : null;
  const here = known.find((n) => n.here);
  // Where the hero stands: along the road while travelling, else beside the current place.
  const heroPt = useMemo((): Pt | null => {
    if (journey) {
      const poly = travelPolyline(journey.fromId, journey.toId);
      return poly ? pointAlong(poly, Math.max(0, Math.min(1, journey.progress))).p : null;
    }
    if (here) {
      const [x, y] = PLACE_POS[here.id];
      const dx = here.id === "sect" ? 112 : 78;
      // Beside the place, on the side that is clear of the neighbours' plaques (at the Crimson Lotus the medal sat
      // on the Inkstone Academy's name). In map units: a plaque hangs under its place, up to 290 wide and 100 tall;
      // the medal is about 100 across.
      const spots: Pt[] = [[x + dx, y - 6], [x - dx, y - 6], [x + dx, y - 64], [x - dx, y - 64]];
      const clear = ([mx, my]: Pt) =>
        known.every((o) => {
          if (o.id === here.id) return true;
          const [ox, oy] = PLACE_POS[o.id];
          return mx + 50 < ox - 145 || mx - 50 > ox + 145 || my + 50 < oy + 48 || my - 50 > oy + 150;
        });
      return spots.find(clear) ?? spots[0];
    }
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [journey?.fromId, journey?.toId, journey?.progress, here?.id, known.length]);

  return (
    <div className={cx("iwm-root relative w-full select-none overflow-hidden", className)} role="group" aria-label="Map of the Nine Provinces">
      <style>{STYLES}</style>
      {/* The painted map is baked to an image once per set of locked places (no live filters). */}
      {/* A painted map dropped in at src/art/gemini/maps/world.webp (same 1000 × 2600 frame, see
          docs/art-guides/) replaces the generated one; places, roads and the traveller stay on top. */}
      {PAINTED_WORLD ? (
        <DaoImg src={PAINTED_WORLD} alt="" aria-hidden="true" draggable={false} loading="eager" className="block h-auto w-full" />
      ) : (
        <BakedSvg cacheKey={`world:${dim}`} render={() => <Painting uid="iwm" dim={dim} />} className="block h-auto w-full" />
      )}
      {/* Drifting clouds, stardust and rising motes over the painting (under the buttons). */}
      <MapAmbience variant="world" />
      <MapLettering />
      <svg
        viewBox={`0 0 ${MAP_W} ${MAP_H}`}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
        focusable="false"
        style={{ strokeLinecap: "round", strokeLinejoin: "round" }}
      >
        {journey ? (
          <Journey fromId={journey.fromId} toId={journey.toId} progress={journey.progress} hideFigure={Boolean(travellerPortrait)} />
        ) : here && !travellerPortrait ? (
          <g transform={`translate(${PLACE_POS[here.id][0] + (here.id === "sect" ? 112 : 72)} ${PLACE_POS[here.id][1] + 26})`}>
            <g transform="scale(1.2)">
              <Figure />
            </g>
          </g>
        ) : null}
      </svg>
      {travellerPortrait && heroPt && (
        // The hero's medallion: glides between the once-a-second travel updates (CSS transition).
        <span
          aria-hidden="true"
          className="iwm-hero pointer-events-none absolute z-[3]"
          style={{ left: `${(heroPt[0] / MAP_W) * 100}%`, top: `${(heroPt[1] / MAP_H) * 100}%` }}
        >
          <span className={cx("iwm-hero-medal", journey && "iwm-bob-html")}>
            {/* A 44 px medal: the portrait's tile copy, not the 1200 px painting. */}
            <img decoding="async" src={thumbFor(smallArt(travellerPortrait) ?? travellerPortrait)} alt="" draggable={false} />
          </span>
        </span>
      )}
      {known.map((n) => {
        const [x, y] = PLACE_POS[n.id];
        const selected = selectedId === n.id;
        // A locked place shows just a lock; what opens it is in its sheet (every plaque said "Win its campaign"; playtest).
        const sub = n.here ? "You are here" : n.destination ? "Travelling here" : undefined;
        const lockOnly = n.locked && !sub;
        const seal = n.kind === "realm" && n.status ? STATUS_SEAL[n.status] : null;
        return (
          <button
            key={n.id}
            type="button"
            className={cx("iwm-node", n.locked && "iwm-locked", n.here && "iwm-here", n.destination && "iwm-dest")}
            style={{ left: `${(x / MAP_W) * 100}%`, top: `${(y / MAP_H) * 100}%` }}
            aria-label={nodeLabel(n)}
            aria-pressed={selected}
            onClick={(e) => tapThen(e.currentTarget, () => onSelect(n.id), { urgent: true })}
          >
            <span className="iwm-hit" aria-hidden="true">
              {n.destination && (
                <>
                  <span className="iwm-ring" />
                  <span className="iwm-pulse" />
                </>
              )}
            </span>
            <span className="iwm-plaque" aria-hidden="true">
              {n.here && (
                <span className="iwm-seal iwm-seal-l" style={{ background: C.verm }}>
                  此
                </span>
              )}
              {seal && (
                <span className="iwm-seal iwm-seal-r" style={{ background: seal.bg }}>
                  {seal.glyph}
                </span>
              )}
              <span>{n.short}</span>
              {sub && <span className="iwm-sub">{sub}</span>}
              {lockOnly && (
                <span className="iwm-sub">
                  <InkIcon name="lock" size={12} className="iwm-lock" />
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}, sameWorldMap);

export default InkWorldMap;
