/**
 * Geometry for InkWorldMap: where every place sits on the 1000 × 2600 painting, the road
 * network between them, and helpers to measure / walk along those roads.
 *
 * Geography reads bottom → top: Cloudpeak Sect at the foot of the map, the four first cities
 * around it (two more frontier cities further north), then the ten conquerable realms climbing northward in order of difficulty
 * (zig-zagging left/right so their plaques never collide), ending in the Crimson Eclipse
 * Abyss at the very top.
 */

export type Pt = readonly [number, number];

export const MAP_W = 1000;
export const MAP_H = 2600;

/** Landmark centre of each place (map units). Plaques hang below this point. */
export const PLACE_POS: Record<string, Pt> = {
  sect: [500, 2395],
  qingyun_market: [180, 2320],
  jade_harbor: [815, 2235],
  cinnabar_valley: [240, 2040],
  starfall_citadel: [770, 1930],
  azure_mist_valley: [285, 1760],
  crimson_lotus_gorge: [725, 1610],
  jade_merchant_city: [275, 1460],
  emerald_bamboo_sanctuary: [725, 1310],
  frostveil_domain: [280, 1160],
  ashen_blade_wastes: [725, 1010],
  ashfall_waystation: [215, 1010],
  velvet_abyss_citadel: [275, 860],
  immortal_citadel: [715, 710],
  cloudsea_market: [790, 575],
  starfall_celestial_court: [290, 545],
  crimson_eclipse_abyss: [530, 270],
  // The four later cities, in the painting's quiet margins.
  willow_ferry: [140, 1640],
  inkstone_academy: [845, 1470],
  thousand_bell_monastery: [845, 1165],
  moonwell_ghost_market: [155, 705],
};

export const PLACE_IDS = Object.keys(PLACE_POS);

/** Roads: [from, to, waypoints]. Drawn as dotted ink trails through the waypoints. */
export const ROADS: readonly (readonly [string, string, readonly Pt[]])[] = [
  ["sect", "qingyun_market", [[330, 2400]]],
  ["sect", "jade_harbor", [[650, 2370], [770, 2300]]],
  ["qingyun_market", "cinnabar_valley", [[120, 2200]]],
  ["jade_harbor", "starfall_citadel", [[870, 2090]]],
  ["cinnabar_valley", "starfall_citadel", [[420, 2010], [590, 1950]]],
  ["cinnabar_valley", "azure_mist_valley", [[150, 1900]]],
  ["starfall_citadel", "crimson_lotus_gorge", [[840, 1760]]],
  ["azure_mist_valley", "crimson_lotus_gorge", [[440, 1735], [600, 1650]]],
  ["crimson_lotus_gorge", "jade_merchant_city", [[590, 1575], [410, 1500]]],
  ["jade_merchant_city", "emerald_bamboo_sanctuary", [[430, 1440], [600, 1335]]],
  ["emerald_bamboo_sanctuary", "frostveil_domain", [[590, 1270], [420, 1195]]],
  ["frostveil_domain", "ashen_blade_wastes", [[440, 1135], [600, 1040]]],
  ["ashen_blade_wastes", "velvet_abyss_citadel", [[585, 975], [410, 895]]],
  ["velvet_abyss_citadel", "immortal_citadel", [[430, 840], [590, 735]]],
  ["immortal_citadel", "starfall_celestial_court", [[590, 665], [420, 590]]],
  ["starfall_celestial_court", "crimson_eclipse_abyss", [[330, 420], [430, 320]]],
  ["frostveil_domain", "ashfall_waystation", [[200, 1090]]],
  ["ashfall_waystation", "velvet_abyss_citadel", [[200, 930]]],
  ["immortal_citadel", "cloudsea_market", [[790, 650]]],
  ["cloudsea_market", "starfall_celestial_court", [[700, 520], [470, 520]]],
  ["azure_mist_valley", "willow_ferry", [[190, 1700]]],
  ["willow_ferry", "jade_merchant_city", [[150, 1535]]],
  ["crimson_lotus_gorge", "inkstone_academy", [[830, 1540]]],
  ["inkstone_academy", "emerald_bamboo_sanctuary", [[830, 1375]]],
  ["emerald_bamboo_sanctuary", "thousand_bell_monastery", [[830, 1240]]],
  ["thousand_bell_monastery", "ashen_blade_wastes", [[830, 1080]]],
  ["velvet_abyss_citadel", "moonwell_ghost_market", [[175, 790]]],
  ["moonwell_ghost_market", "starfall_celestial_court", [[190, 615]]],
];

/* ------------------------------------------------------------------ curves */

/** Catmull-Rom spline through the points as cubic Bézier segments [p1, c1, c2, p2]. */
export function bezierSegments(pts: readonly Pt[]): Pt[][] {
  const n = pts.length;
  const at = (i: number): Pt => pts[Math.max(0, Math.min(n - 1, i))];
  const segs: Pt[][] = [];
  for (let i = 0; i < n - 1; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    segs.push([p1, c1, c2, p2]);
  }
  return segs;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** Smooth SVG path through the points. */
export function smoothPath(pts: readonly Pt[], closed = false): string {
  const xy = (p: Pt) => `${r1(p[0])} ${r1(p[1])}`;
  const all = closed ? [...pts, pts[0]] : pts;
  const d = bezierSegments(all).map(([, c1, c2, p2]) => ` C${xy(c1)} ${xy(c2)} ${xy(p2)}`);
  return `M${xy(all[0])}${d.join("")}${closed ? " Z" : ""}`;
}

/** Dense polyline along the smooth curve (16 samples per segment). */
function sampleCurve(pts: readonly Pt[]): Pt[] {
  const out: Pt[] = [];
  for (const [a, b, c, d] of bezierSegments(pts))
    for (let k = 0; k < 16; k++) {
      const t = k / 16;
      const u = 1 - t;
      const w0 = u * u * u, w1 = 3 * u * u * t, w2 = 3 * u * t * t, w3 = t * t * t;
      out.push([w0 * a[0] + w1 * b[0] + w2 * c[0] + w3 * d[0], w0 * a[1] + w1 * b[1] + w2 * c[1] + w3 * d[1]]);
    }
  out.push(pts[pts.length - 1]);
  return out;
}

function polyLength(poly: readonly Pt[]): number {
  let len = 0;
  for (let i = 1; i < poly.length; i++) len += Math.hypot(poly[i][0] - poly[i - 1][0], poly[i][1] - poly[i - 1][1]);
  return len;
}

export interface RoadGeom {
  a: string;
  b: string;
  d: string;
  /** Sampled points from a to b. */
  poly: Pt[];
  length: number;
}

export const ROAD_GEOM: RoadGeom[] = ROADS.map(([a, b, via]) => {
  const pts: Pt[] = [PLACE_POS[a], ...via, PLACE_POS[b]];
  const poly = sampleCurve(pts);
  return { a, b, d: smoothPath(pts), poly, length: polyLength(poly) };
});

/* ------------------------------------------------------------------ routes */

const ADJ: Record<string, { to: string; road: RoadGeom }[]> = {};
for (const road of ROAD_GEOM) {
  (ADJ[road.a] ??= []).push({ to: road.b, road });
  (ADJ[road.b] ??= []).push({ to: road.a, road });
}

/** Shortest road route (Dijkstra) as a list of place ids, or null if unknown / unreachable. */
export function roadRoute(from: string, to: string): string[] | null {
  if (!PLACE_POS[from] || !PLACE_POS[to]) return null;
  if (from === to) return [from];
  const dist: Record<string, number> = { [from]: 0 };
  const prev: Record<string, string> = {};
  const open = new Set<string>([from]);
  const done = new Set<string>();
  while (open.size) {
    let cur = "";
    for (const id of open) if (!cur || dist[id] < dist[cur]) cur = id;
    open.delete(cur);
    done.add(cur);
    if (cur === to) break;
    for (const { to: nb, road } of ADJ[cur] ?? []) {
      if (done.has(nb)) continue;
      const nd = dist[cur] + road.length;
      if (dist[nb] === undefined || nd < dist[nb]) {
        dist[nb] = nd;
        prev[nb] = cur;
        open.add(nb);
      }
    }
  }
  if (dist[to] === undefined) return null;
  const route = [to];
  while (route[0] !== from) route.unshift(prev[route[0]]);
  return route;
}

function roadBetween(a: string, b: string): RoadGeom | undefined {
  return ADJ[a]?.find((e) => e.to === b)?.road;
}

/**
 * Polyline the traveller walks from `from` to `to`: the road if the places are adjacent,
 * the chain of roads along the shortest route otherwise, or a straight line as a fallback.
 */
export function travelPolyline(from: string, to: string): Pt[] | null {
  const pa = PLACE_POS[from];
  const pb = PLACE_POS[to];
  if (!pa || !pb) return null;
  const route = roadRoute(from, to);
  if (!route || route.length < 2) return [pa, pb];
  const out: Pt[] = [];
  for (let i = 1; i < route.length; i++) {
    const road = roadBetween(route[i - 1], route[i]);
    if (!road) return [pa, pb];
    const seg = road.a === route[i - 1] ? road.poly : [...road.poly].reverse();
    out.push(...(i === 1 ? seg : seg.slice(1)));
  }
  return out;
}

/** Point and heading (radians) at fraction t (0..1) of a polyline's length. */
export function pointAlong(poly: readonly Pt[], t: number): { p: Pt; angle: number; index: number } {
  const total = polyLength(poly);
  let want = Math.max(0, Math.min(1, t)) * total;
  for (let i = 1; i < poly.length; i++) {
    const [ax, ay] = poly[i - 1];
    const [bx, by] = poly[i];
    const seg = Math.hypot(bx - ax, by - ay);
    if (want <= seg || i === poly.length - 1) {
      const k = seg > 0 ? Math.min(1, want / seg) : 0;
      return { p: [ax + (bx - ax) * k, ay + (by - ay) * k], angle: Math.atan2(by - ay, bx - ax), index: i };
    }
    want -= seg;
  }
  return { p: poly[0], angle: 0, index: 0 };
}

/**
 * Map distance between two places in map units, measured along the roads (shortest route).
 * Same place → 0; unknown ids → 0. For scale: Sect → Qingyun Market ≈ 341, Sect → Jade Harbor ≈ 372,
 * Sect → Azure Mist Valley ≈ 1048, Sect → Crimson Eclipse Abyss ≈ 4802.
 */
export function mapDistance(a: string, b: string): number {
  if (a === b || !PLACE_POS[a] || !PLACE_POS[b]) return 0;
  const route = roadRoute(a, b);
  if (!route) return Math.round(Math.hypot(PLACE_POS[a][0] - PLACE_POS[b][0], PLACE_POS[a][1] - PLACE_POS[b][1]));
  let len = 0;
  for (let i = 1; i < route.length; i++) len += roadBetween(route[i - 1], route[i])!.length;
  return Math.round(len);
}
