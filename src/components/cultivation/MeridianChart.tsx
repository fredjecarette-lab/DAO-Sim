import React, { useEffect, useMemo, useRef, useState } from "react";
import layout from "../../data/cultivation/meridianLayout.json";
import { playArt } from "../minigames/playArt";
import { cx } from "../ui/cx";
import "./meridians.css";

/**
 * The meridians on a jade figure, after the bronze acupuncture men: carved in Blender with every channel let into him in
 * gold wire and a stud at each acupoint (scripts/table-art/meridian.py, which writes the picture and where the channels
 * lie, `meridianLayout.json`). What is open shines over the gold. Purely presentational: the parent owns all state.
 *
 * Yin on the viewer's left (Lung / Pericardium / Heart arm; Spleen / Liver / Kidney + Yin Heel / Yin Linking leg), yang
 * on the right (Large Intestine / Triple Burner / Small Intestine arm; Stomach / Gallbladder / Bladder + Yang Heel /
 * Yang Linking leg). Conception runs the front midline, Thrusting hugs the dantian, Governing rises over the crown,
 * Girdle rings the waist. Every path runs in classical flow direction and acupoints[0..2] sit on its `nodes`.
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
const LAYOUT = layout.channels as unknown as Record<ChannelId, ChannelLayout>;
const DANTIAN = layout.dantian as unknown as P;

/** Paint order of hit paths, bottom → top: long meridians first, short vessels last (on top). */
const HIT_ORDER: ChannelId[] = [
  "bladder", "stomach", "gallbladder", "spleen", "kidney", "liver",
  "large_intestine", "triple_burner", "small_intestine", "lung", "pericardium", "heart",
  "conception", "governing", "thrusting",
  "yin_heel", "yin_linking", "yang_heel", "yang_linking", "girdle",
];

/** The light of each element: [glow, core]. */
export const ELEMENT_LIGHT: Record<ChartChannel["element"], [string, string]> = {
  metal: ["#e9dcb4", "#fffdf2"],
  wood: ["#5fe08c", "#e9ffe9"],
  water: ["#4fb4ff", "#e6f6ff"],
  fire: ["#ff7a45", "#ffeadb"],
  earth: ["#ffc247", "#fff6d8"],
};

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

const r1 = (v: number) => Math.round(v * 10) / 10;
const CHANNEL_IDS = Object.keys(LAYOUT) as ChannelId[];
const PATHS = Object.fromEntries(CHANNEL_IDS.map((id) => [id, curve(LAYOUT[id].pts, LAYOUT[id].closed)])) as Record<ChannelId, string>;
const SAMPLES = Object.fromEntries(CHANNEL_IDS.map((id) => [id, samples(LAYOUT[id].pts, LAYOUT[id].closed)])) as Record<ChannelId, P[]>;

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

/** A mote of Qi runs along its channel: moved by transform alone, in shares of the chart's box. */
const RUNS = CHANNEL_IDS.map((id) => {
  const s = SAMPLES[id];
  const far = s.reduce<number[]>((l, p, i) => [...l, i ? l[i - 1] + Math.hypot(p[0] - s[i - 1][0], p[1] - s[i - 1][1]) : 0], []);
  const long = far[far.length - 1];
  const stops = Array.from({ length: 25 }, (_, k) => {
    const i = Math.max(1, far.findIndex((d) => d >= (long * k) / 24 - 1e-6));
    const t = ((long * k) / 24 - far[i - 1]) / (far[i] - far[i - 1] || 1);
    const [x, y] = [0, 1].map((c) => s[i - 1][c] + (s[i][c] - s[i - 1][c]) * t);
    const o = k === 0 || k === 24 ? 0 : 1;
    return `${((k / 24) * 100).toFixed(1)}%{transform:translate3d(${((x / 240) * 100).toFixed(2)}cqw,${((y / 420) * 100).toFixed(2)}cqh,0);opacity:${o}}`;
  });
  return { id, long, css: `@keyframes mc-run-${id}{${stops.join("")}}` };
});
const LONG = Object.fromEntries(RUNS.map((r) => [r.id, r.long])) as Record<ChannelId, number>;
const RUN_STYLES = RUNS.map((r) => r.css).join("\n");

/** A pearl for an acupoint: lit in its element when open, gold-rimmed when it can be opened, a dark socket until then. */
export const AcupointPearl: React.FC<{ state: AcupointVisualState; element: ChartChannel["element"]; size?: number }> = ({ state, element, size = 10 }) => (
  <span
    aria-hidden="true"
    className={cx("mc-pearl", state === "open" && "mc-pearl-open", state === "opening" && "mc-pearl-open mc-breathe", state === "available" && "mc-pearl-ready")}
    style={{ width: size, height: size, "--glow": ELEMENT_LIGHT[element][0], "--core": ELEMENT_LIGHT[element][1] } as React.CSSProperties}
  />
);

const at = ([x, y]: P): React.CSSProperties => ({ left: `${(x / 240) * 100}%`, top: `${(y / 420) * 100}%` });

/* --------------------------------------------------------------- component */
export const MeridianChart: React.FC<MeridianChartProps> = ({ channels, selectedChannelId, onSelectChannel, dantianFill, className }) => {
  const [focusedId, setFocusedId] = useState<ChannelId | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const fill = Number.isFinite(dantianFill) ? Math.max(0, Math.min(1, dantianFill)) : 0;

  const byId = useMemo(() => new Map(channels.filter((c) => LAYOUT[c.id]).map((c) => [c.id, c])), [channels]);
  const ordered = HIT_ORDER.filter((id) => byId.has(id));
  /** The chosen channel is drawn last, over its neighbours. */
  const drawn = selectedChannelId && byId.has(selectedChannelId) ? [...ordered.filter((id) => id !== selectedChannelId), selectedChannelId] : ordered;
  const openCount = (c: ChartChannel) => c.acupoints.slice(0, 3).filter((a) => a.state === "open").length;

  // An acupoint that opens while you watch: light bursts from it once.
  const openNow = channels.flatMap((c) => c.acupoints.map((a, i) => (a.state === "open" ? `${c.id}:${i}` : ""))).filter(Boolean);
  const before = useRef(new Set(openNow));
  const [burst, setBurst] = useState<string[]>([]);
  const openKey = openNow.join();
  useEffect(() => {
    const fresh = openNow.filter((k) => !before.current.has(k));
    before.current = new Set(openNow);
    if (!fresh.length) return;
    setBurst(fresh);
    const t = window.setTimeout(() => setBurst([]), 1500);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openKey]);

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
  const chosen = selectedChannelId ? byId.get(selectedChannelId) : undefined;
  const light = (c: ChartChannel): React.CSSProperties => ({ "--glow": ELEMENT_LIGHT[c.element][0], "--core": ELEMENT_LIGHT[c.element][1] }) as React.CSSProperties;

  return (
    <div className={cx("mc-box relative mx-auto aspect-[240/420]", className)}>
      <style>{RUN_STYLES}</style>
      <img src={playArt("dial")} alt="" aria-hidden="true" draggable={false} decoding="async" className="mc-dial pointer-events-none absolute select-none" />
      <img src={playArt("meridian")} alt="" aria-hidden="true" draggable={false} decoding="async" className="pointer-events-none absolute inset-0 h-full w-full select-none" />

      {/* What is open, lit along the gold. Nothing in here moves, so it is painted once. */}
      <svg ref={svgRef} viewBox="0 0 240 420" className="absolute inset-0 block h-full w-full select-none" role="group" aria-label="Meridian chart">
        <g aria-hidden="true" pointerEvents="none" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {drawn.map((id) => {
            const c = byId.get(id)!;
            const n = openCount(c);
            const sel = id === selectedChannelId;
            if (!n && !sel && focusedId !== id) return null;
            const [glow, core] = ELEMENT_LIGHT[c.element];
            const d = PATHS[id];
            return (
              <g key={id} className="mc-fade" opacity={sel ? 1 : 0.22 + 0.11 * n}>
                <path d={d} stroke={glow} strokeOpacity={sel ? 0.3 : 0.16} strokeWidth={sel ? 8 : 5} />
                <path d={d} stroke={glow} strokeOpacity={sel ? 0.6 : 0.4} strokeWidth={sel ? 4 : 2.6} />
                <path d={d} stroke={sel || n === 3 ? core : glow} strokeWidth={sel ? 1.9 : 0.9} />
              </g>
            );
          })}
        </g>
        {/* Wide unseen strokes to tap (one focusable button per channel), then the acupoints above them all. */}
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
              <circle key={`${id}-${i}`} data-channel={id} cx={LAYOUT[id].pts[pi][0]} cy={LAYOUT[id].pts[pi][1]} r={11} className="mc-hit" aria-hidden="true" onClick={onTap(id)} />
            ))
          )}
        </g>
      </svg>

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <span className="mc-dantian" style={{ ...at(DANTIAN), opacity: 0.35 + 0.65 * fill, scale: String(0.6 + 0.6 * fill) }} />
        {drawn.map((id) => {
          const c = byId.get(id)!;
          const sel = id === selectedChannelId;
          return LAYOUT[id].nodes.map((pi, i) => {
            const st = c.acupoints[i]?.state ?? "locked";
            if (st === "locked" && !sel) return null; // its gold stud is in the carving
            return (
              <span key={`${id}-${i}`} className={cx("mc-node", sel && "mc-node-sel", `mc-node-${st}`)} style={{ ...at(LAYOUT[id].pts[pi]), ...light(c) }}>
                {st === "available" && <i className="mc-ring" />}
                {st === "opening" && <i className="mc-breathe mc-halo" />}
                {burst.includes(`${id}:${i}`) && <i className="mc-burst" />}
              </span>
            );
          });
        })}
        {/* Qi running through every full channel, and quicker through the one you chose. */}
        {drawn.map((id) => {
          const c = byId.get(id)!;
          const sel = id === selectedChannelId && openCount(c) > 0;
          const full = openCount(c) === 3;
          if (!sel && !full) return null;
          const n = sel ? 4 : 1;
          const s = LONG[id] / (sel ? 46 : 30) + 1.4;
          return Array.from({ length: n }, (_, k) => (
            <i key={`${id}-${k}`} className={cx("mc-mote", sel && "mc-mote-sel")}
              style={{ ...light(c), animation: `mc-run-${id} ${s.toFixed(2)}s linear ${(-(s * k) / n - (full && !sel ? LONG[id] % 3 : 0)).toFixed(2)}s infinite` }} />
          ));
        })}
      </div>
      {chosen && <span className="sr-only">{chosen.name}</span>}
    </div>
  );
};

export default MeridianChart;
