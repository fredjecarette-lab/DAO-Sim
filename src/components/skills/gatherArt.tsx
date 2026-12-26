// Hand-drawn spots for the gathering scene (GatherStage): the rock you mine, the tree you fell, the herbs
// you pick, the water you fish and the snare you set. Each is drawn in the game's ink-and-wash manner and
// takes the look of what it yields: copper glows orange in its seams, spirit crystal grows clear blue
// prisms, bamboo is a bamboo clump, Fusang Sunwood wears a red-gold crown. The scene animates the parts
// that react (cracks, the notch, the crown, the buds) through the refs these components hand back.
// Shapes are deterministic per item (seeded), so a spot always looks the same.

import { Grain } from "./grain";
import React, { useId } from "react";
import type { GatheringSkillId } from "../../types/game";

// ------------------------------------------------------------------------------------------ profiles

export interface Tint {
  main: string;
  light: string;
  dark: string;
}
export type RockKind = "ore" | "crystal" | "jade" | "stone";
export type TreeKind = "broad" | "conifer" | "bamboo" | "willow";
export type PlantKind = "grass" | "flower" | "mushroom" | "lotus" | "leafy" | "fruit" | "vine" | "moss";

interface RockProfile { kind: RockKind; tint: Tint; stone: [string, string, string]; sparkle?: boolean }
interface TreeProfile { kind: TreeKind; bark: string; leaf: string; accent?: string }
interface PlantProfile { kind: PlantKind; leaf: string; tint: Tint }

const t = (main: string, light: string, dark: string): Tint => ({ main, light, dark });
const GREY: [string, string, string] = ["#7d7983", "#4d4a54", "#24222a"];
const WARM: [string, string, string] = ["#857668", "#55483f", "#2a221d"];
const COOL: [string, string, string] = ["#77808c", "#4a515c", "#22262e"];
const DUSK: [string, string, string] = ["#6a6378", "#3e384a", "#1c1824"];

export const ROCKS: Record<string, RockProfile> = {
  copper_ore: { kind: "ore", tint: t("#cf7a3c", "#f6b878", "#7a3d18"), stone: WARM },
  cold_iron: { kind: "ore", tint: t("#94a8b8", "#e2eef6", "#4a5a66"), stone: COOL },
  spirit_crystal: { kind: "crystal", tint: t("#6fd0e0", "#e0fbff", "#2b7f92"), stone: COOL },
  starsteel: { kind: "ore", tint: t("#b9c4ec", "#ffffff", "#5c6aa0"), stone: ["#5c6280", "#363b54", "#191c2c"], sparkle: true },
  cinnabar_ore: { kind: "crystal", tint: t("#d0382c", "#ff8a66", "#6e1410"), stone: WARM },
  heaven_jade: { kind: "jade", tint: t("#4fae84", "#c2f4da", "#1f5e44"), stone: GREY },
  void_essence: { kind: "crystal", tint: t("#8a64d8", "#e4d6ff", "#3a2370"), stone: DUSK },
  chaos_ore: { kind: "ore", tint: t("#a452c8", "#f0b6ff", "#3d1a52"), stone: DUSK, sparkle: true },
  nether_silver: { kind: "ore", tint: t("#cdd0da", "#ffffff", "#6b6f7c"), stone: DUSK },
  storm_iron: { kind: "ore", tint: t("#7a92b8", "#d8e8ff", "#2f3f58"), stone: COOL, sparkle: true },
  skystone: { kind: "stone", tint: t("#e4eef8", "#ffffff", "#8aa0b8"), stone: ["#c9d5e2", "#98a8ba", "#5e6e82"] },
  astral_gold: { kind: "ore", tint: t("#e6b84e", "#fff2b8", "#8a5d14"), stone: WARM, sparkle: true },
  profound_iron: { kind: "ore", tint: t("#d9a53c", "#ffe2a0", "#6a4a14"), stone: ["#6a6e78", "#3e424c", "#1c1e24"] },
  origin_stone: { kind: "stone", tint: t("#2a2620", "#5a544a", "#0e0c0a"), stone: ["#e8e2d4", "#c4bcaa", "#8a8274"] },
  // Second spots (skills/secondSpots.ts): gems and minerals.
  saltpetre: { kind: "crystal", tint: t("#e6e0d0", "#ffffff", "#9a927e"), stone: WARM },
  cave_sulphur: { kind: "crystal", tint: t("#e0c84a", "#fff4a8", "#8a7414"), stone: GREY },
  frost_opal: { kind: "crystal", tint: t("#cfe6f2", "#ffffff", "#6a98b8"), stone: COOL, sparkle: true },
  ash_obsidian: { kind: "stone", tint: t("#2a2628", "#6a6268", "#0a0808"), stone: ["#8a8480", "#5a5450", "#2a2624"] },
  wyrm_ruby: { kind: "crystal", tint: t("#c41a2a", "#ff7a6a", "#5a0810"), stone: WARM, sparkle: true },
  abyss_onyx: { kind: "stone", tint: t("#2a2430", "#6a5e78", "#0c0a10"), stone: DUSK },
  thunder_garnet: { kind: "crystal", tint: t("#8a2a4a", "#e07aa0", "#3a0a1a"), stone: COOL, sparkle: true },
  meteor_iron: { kind: "ore", tint: t("#6a7088", "#c8d0e8", "#2a2e40"), stone: DUSK, sparkle: true },
  seal_bronze: { kind: "ore", tint: t("#a8783a", "#e8c07a", "#4a3414"), stone: GREY },
  blank_jade: { kind: "jade", tint: t("#f4f0e8", "#ffffff", "#b8b0a0"), stone: ["#e8e2d4", "#c4bcaa", "#8a8274"] },
  lodestone: { kind: "stone", tint: t("#3a3a40", "#7a7a88", "#141418"), stone: GREY },
  galena: { kind: "crystal", tint: t("#8a8e98", "#e0e4ec", "#3a3e48"), stone: COOL },
  fire_agate: { kind: "stone", tint: t("#c8602a", "#ffb07a", "#5a2008"), stone: WARM },
  star_sapphire: { kind: "crystal", tint: t("#3a4ab0", "#a8b8ff", "#141a5a"), stone: DUSK, sparkle: true },
  blade_shard_relic: { kind: "ore", tint: t("#9a9aa2", "#ffffff", "#3a3a42"), stone: ["#8a8480", "#5a5450", "#2a2624"], sparkle: true },
};

export const TREES: Record<string, TreeProfile> = {
  spirit_bamboo: { kind: "bamboo", bark: "#5f9a6e", leaf: "#4f8a5e", accent: "#b8e0b0" },
  ironwood: { kind: "broad", bark: "#24201e", leaf: "#3a4840" },
  pine_resin: { kind: "conifer", bark: "#5a3e2a", leaf: "#3d5a44", accent: "#e8a840" },
  thunder_wood: { kind: "broad", bark: "#4a3a30", leaf: "#58705a", accent: "#ef9ab4" },
  ghost_willow: { kind: "willow", bark: "#6e6e76", leaf: "#b4c6c0", accent: "#e8f0ff" },
  immortal_wood: { kind: "broad", bark: "#5a4632", leaf: "#41704a", accent: "#7a2a62" },
  wutong_wood: { kind: "broad", bark: "#6a5a3a", leaf: "#5e8e5a", accent: "#e8703a" },
  world_tree_bark: { kind: "broad", bark: "#4a3c2c", leaf: "#30603c", accent: "#e0bc5e" },
  nether_cypress: { kind: "conifer", bark: "#2a2030", leaf: "#2e2840", accent: "#9a6ad8" },
  storm_pine: { kind: "conifer", bark: "#4a4a52", leaf: "#3a4c5e", accent: "#d8e8ff" },
  cloudwood: { kind: "broad", bark: "#a8a090", leaf: "#cfd8d6", accent: "#ffffff" },
  moon_osmanthus: { kind: "broad", bark: "#5a4a3a", leaf: "#3f5c4a", accent: "#f4d470" },
  fusang_wood: { kind: "broad", bark: "#6a3426", leaf: "#c0542c", accent: "#ffd25e" },
  jianmu_wood: { kind: "broad", bark: "#7a6a40", leaf: "#8e8c3c", accent: "#f0c850" },
  // Second spots: second woods.
  purple_bamboo: { kind: "bamboo", bark: "#7a5a8a", leaf: "#5a7a5e", accent: "#c8a8e0" },
  camphor_wood: { kind: "broad", bark: "#5a4a3a", leaf: "#4a6a4e", accent: "#c8e0b8" },
  ravine_oak: { kind: "broad", bark: "#4a3a2a", leaf: "#4a5a3a" },
  mangrove_wood: { kind: "willow", bark: "#7a2a26", leaf: "#3e5a40", accent: "#c44a3a" },
  dragonblood_resin: { kind: "broad", bark: "#5a4a3a", leaf: "#3a5a3a", accent: "#a81a1a" },
  bolt_ash: { kind: "broad", bark: "#6a6458", leaf: "#4e6050", accent: "#d8e8ff" },
  cloud_mulberry: { kind: "broad", bark: "#a8a090", leaf: "#7a9a7a", accent: "#ffffff" },
  star_willow: { kind: "willow", bark: "#6a6e7a", leaf: "#a8b8c8", accent: "#f0f4ff" },
  relic_sandalwood: { kind: "broad", bark: "#6a4a32", leaf: "#4a5e3e", accent: "#e0b870" },
  bamboo_core: { kind: "bamboo", bark: "#b8a050", leaf: "#5a8a5a", accent: "#f0e08a" },
  pagoda_heartbeam: { kind: "broad", bark: "#6a3e22", leaf: "#4a5a3a", accent: "#e0b060" },
};

export const PLANTS: Record<string, PlantProfile> = {
  dew_grass: { kind: "grass", leaf: "#4a7a5a", tint: t("#cfeeff", "#ffffff", "#6aa0c0") },
  cloud_mushroom: { kind: "mushroom", leaf: "#5a6a52", tint: t("#ebe4d2", "#ffffff", "#a8987a") },
  spirit_ginseng: { kind: "leafy", leaf: "#3f7a4e", tint: t("#d0382c", "#ff8a6e", "#7a1a14") },
  frost_lotus: { kind: "lotus", leaf: "#4a7a72", tint: t("#d6e8fa", "#ffffff", "#7aa4d0") },
  flame_lily: { kind: "flower", leaf: "#3f6a40", tint: t("#e8502a", "#ffc04a", "#8a2410") },
  snow_lotus: { kind: "lotus", leaf: "#5a7a70", tint: t("#f2f2ee", "#ffffff", "#b4c4d4") },
  bloodvine: { kind: "vine", leaf: "#4a2a30", tint: t("#b0202e", "#ff5a66", "#5a0a14") },
  dao_fruit: { kind: "fruit", leaf: "#3f6a46", tint: t("#e8b444", "#fff0a8", "#9a6414") },
  dreamshade: { kind: "flower", leaf: "#4a5a58", tint: t("#9466d4", "#e6d4ff", "#4a2a7a") },
  thunder_moss: { kind: "moss", leaf: "#4a6a5a", tint: t("#cfe2ff", "#ffffff", "#5a7aa8") },
  cloud_fern: { kind: "leafy", leaf: "#6a9a8a", tint: t("#e8f4f0", "#ffffff", "#8ab4a8") },
  star_grass: { kind: "grass", leaf: "#4a6a7a", tint: t("#ffe8a0", "#fffbe0", "#c09a3a") },
  nine_leaf_grass: { kind: "leafy", leaf: "#3f8a5a", tint: t("#e8c050", "#fff0b0", "#8a6414") },
  blank_blossom: { kind: "flower", leaf: "#5a5a54", tint: t("#f4efe2", "#ffffff", "#2a2620") },
  // Second spots: herbs.
  fox_clover: { kind: "leafy", leaf: "#4a8a4a", tint: t("#e8e0c8", "#ffffff", "#8a8a5a") },
  mist_mint: { kind: "leafy", leaf: "#5aa080", tint: t("#d8f4e8", "#ffffff", "#6aa88a") },
  ravine_lichen: { kind: "moss", leaf: "#8a9a72", tint: t("#d8dcc8", "#ffffff", "#8a9078") },
  lotus_seedpod: { kind: "fruit", leaf: "#5a6a4a", tint: t("#9a5a4a", "#d89a7a", "#4a2418") },
  glowcap: { kind: "mushroom", leaf: "#3a4a4a", tint: t("#9ad0c0", "#e0fff8", "#3a8a7a") },
  ember_thistle: { kind: "flower", leaf: "#4a5a3a", tint: t("#e0502a", "#ffb04a", "#7a1a0a") },
  ghost_lantern: { kind: "flower", leaf: "#4a5048", tint: t("#e8d87a", "#fff8c8", "#8a7a2a") },
  edelweiss: { kind: "flower", leaf: "#7a8a7a", tint: t("#f2efe2", "#ffffff", "#a8a490") },
  heaven_dew_lily: { kind: "lotus", leaf: "#6a8a7a", tint: t("#f4ecf4", "#ffffff", "#b8a0b8") },
  moonflower: { kind: "flower", leaf: "#4a5a6a", tint: t("#eeeefa", "#ffffff", "#9a9ac0") },
  lingxiao_vine: { kind: "vine", leaf: "#3f6a3a", tint: t("#e87a3a", "#ffc08a", "#8a3a0a") },
  bellflower_root: { kind: "flower", leaf: "#4a6a5a", tint: t("#b8a0d8", "#ece0ff", "#5a4a8a") },
  immortal_matsutake: { kind: "mushroom", leaf: "#4a5a3a", tint: t("#c89a6a", "#f4dcb8", "#6a4a2a") },
  blood_lotus_heart: { kind: "lotus", leaf: "#4a3a32", tint: t("#a81a2a", "#ff6a6a", "#4a0a10") },
};

export const FISH_TINT: Record<string, string> = {
  silver_minnow: "#c9d2da", jade_carp: "#4fae84", mist_eel: "#6a7a6e", thunder_sturgeon: "#6a7a8a", frostfin: "#bfe0f0",
  dragon_koi: "#e0702a", star_ray: "#4a5a8a", void_angler: "#4a3a6a", lanternfish: "#e6c050", storm_salmon: "#d06a4a",
  cloud_jelly: "#e0e8f4", star_carp: "#f0d070", kun_fry: "#2a3a5a", ink_koi: "#1a1a1a",
  // Second spots: fish.
  mud_loach: "#8a7a5a", thicket_crayfish: "#b0503a", marsh_snakehead: "#4a5a3a", blind_cavefish: "#e8d8d0",
  ice_whitefish: "#dfe6ea", magma_eel: "#d0602a", abyss_shrimp: "#b8c8d8",
  cloud_manta: "#a8b8d0", golden_arowana: "#e0b040", pearl_mussel: "#b8a89a", abyss_crab: "#d8d0c8", flying_fish: "#c8d8f0", night_pearl: "#3a3a5a",
};

const fallbackRock: RockProfile = { kind: "ore", tint: t("#c9a24a", "#f4dc96", "#6a4e1a"), stone: GREY };
const fallbackTree: TreeProfile = { kind: "broad", bark: "#4a3c2e", leaf: "#41604a" };
const fallbackPlant: PlantProfile = { kind: "flower", leaf: "#4a7a5a", tint: t("#e8d070", "#fff4c0", "#8a6a1a") };
export const rockOf = (key: string) => ROCKS[key] ?? fallbackRock;
export const treeOf = (key: string) => TREES[key] ?? fallbackTree;
export const plantOf = (key: string) => PLANTS[key] ?? fallbackPlant;

/** The colour of a spot's flying bits (sparks, chips, motes) for a skill and item. */
export function speckColour(skill: GatheringSkillId, key: string): string {
  if (skill === "mining") return rockOf(key).tint.light;
  if (skill === "logging") return "#d9bd8c";
  if (skill === "foraging") return plantOf(key).tint.light;
  return "#efe6d2";
}

// ------------------------------------------------------------------------------------------ helpers

/** A seeded random stream, so a spot is drawn the same every time. */
export function rng(seed: string) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let x = Math.imul(h ^ (h >>> 15), 1 | h);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

/** A soft, bumpy blob (a canopy cloud, a bush), closed path around (cx, cy). */
export function blob(cx: number, cy: number, rx: number, ry: number, bumps: number, r: () => number, depth = 0.16) {
  const pts: [number, number][] = [];
  for (let i = 0; i < bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    const k = 1 - depth + r() * depth * 2;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  // Rounded through the midpoints (quadratic curves): a hand-drawn cloud, not a polygon.
  const mid = (a: [number, number], b: [number, number]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = "";
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const n = pts[(i + 1) % pts.length];
    const m = mid(p, n);
    if (i === 0) {
      const s = mid(pts[pts.length - 1], p);
      d += `M${s[0].toFixed(1)} ${s[1].toFixed(1)}`;
    }
    d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
  }
  return d + " Z";
}

/** A jagged line from a to b (a crack, a vein), with `n` kinks. */
export function jag(ax: number, ay: number, bx: number, by: number, n: number, amp: number, r: () => number) {
  let d = `M${ax.toFixed(1)} ${ay.toFixed(1)}`;
  for (let i = 1; i < n; i++) {
    const f = i / n;
    const x = ax + (bx - ax) * f + (r() - 0.5) * amp;
    const y = ay + (by - ay) * f + (r() - 0.5) * amp;
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + ` L${bx.toFixed(1)} ${by.toFixed(1)}`;
}

/** Mix two #rrggbb colours (0 = a, 1 = b). */
export function mix(a: string, b: string, k: number): string {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((pa >> s) & 255) * (1 - k) + ((pb >> s) & 255) * k);
  return `#${((1 << 24) | (ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).slice(1)}`;
}

const INK = "#1c1915";

// ------------------------------------------------------------------------------------------ the rock

/**
 * A painted prop's still picture (and its ground shadow) in a layer of its own: drawn once, then only moved. The
 * glints, buds and cracks go on separate light layers above it (gp-live), so a twinkle never redraws the picture
 * (it did, every frame, and the scenes stuttered on the phone). Same viewBox and fit as the overlays, so they line up.
 */
const PaintedLayer: React.FC<{ viewBox: string; w: number; h: number; src?: string; shadow?: { cx: number; cy: number; rx: number; ry: number; o: number } }> = ({ viewBox, w, h, src, shadow }) => (
  <svg viewBox={viewBox} className="gp-still absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    {shadow && <ellipse cx={shadow.cx} cy={shadow.cy} rx={shadow.rx} ry={shadow.ry} fill="#000" opacity={shadow.o} />}
    {src && <image href={src} x="0" y="0" width={w} height={h} preserveAspectRatio="xMidYMax meet" />}
  </svg>
);

/** A layer clipped to a cut-out painting's alpha, placed as the painting is (contain, bottom centre: xMidYMax meet). */
function paintedMask(src: string): React.CSSProperties {
  const url = `url("${src}")`;
  return {
    maskImage: url,
    WebkitMaskImage: url,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskPosition: "50% 100%",
    WebkitMaskPosition: "50% 100%",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
  };
}

export interface RockRefs {
  cracks: (SVGPathElement | null)[];
  glints: SVGGElement | null;
}

/**
 * Rock silhouettes in the manner of a scholar's-rock painting: a main mass with a split and a ledge, and
 * a smaller stone or two at its foot. Facets light from the upper left.
 */
const ROCK_SHAPES = [
  {
    body: "M8 96 C6 88 10 80 18 76 C20 66 28 58 38 56 C42 46 52 38 63 36 C70 28 83 25 93 30 C103 32 111 40 114 50 C123 55 130 66 130 78 C132 86 131 93 129 96 Z",
    small: ["M-6 96 C-6 90 -2 86 4 86 C10 85 14 89 14 96 Z", "M124 96 C123 91 127 87 132 88 C137 89 140 92 140 96 Z"],
    lit: "M63 36 C70 28 83 25 93 30 L86 44 L70 48 Z",
    side: "M18 76 C20 66 28 58 38 56 L48 62 L34 80 Z",
    shade: "M93 30 C103 32 111 40 114 50 C123 55 130 66 130 78 C132 86 131 93 129 96 L102 92 L98 64 L86 44 Z",
    ridges: ["M38 56 L48 62 L70 48 L86 44", "M86 44 L98 64 L102 92", "M48 62 L46 92", "M70 48 L72 70"],
    seams: [[26, 82, 58, 78], [60, 64, 92, 66], [56, 88, 84, 86], [100, 76, 122, 72]],
    crackFrom: [[84, 34], [58, 50], [96, 58], [68, 72], [110, 54], [34, 66]],
    crystals: [[72, 38, 10, 30, -8], [86, 40, 8, 24, 14], [60, 44, 7, 18, -24], [98, 50, 6, 16, 26]],
    moss: [[40, 56], [50, 46], [66, 36], [80, 28], [96, 31], [110, 44], [22, 74]],
  },
  {
    body: "M12 96 C10 86 14 76 22 70 C24 58 32 48 42 44 C44 32 52 20 64 15 C74 12 82 18 86 28 C96 32 104 42 106 54 C116 60 124 72 124 84 C125 90 124 94 122 96 Z",
    small: ["M-4 96 C-4 89 1 85 7 86 C13 87 16 91 16 96 Z", "M118 96 C118 92 121 89 126 89 C131 89 134 92 134 96 Z"],
    lit: "M64 15 C74 12 82 18 86 28 L78 40 L62 40 Z",
    side: "M22 70 C24 58 32 48 42 44 L50 54 L34 74 Z",
    shade: "M86 28 C96 32 104 42 106 54 C116 60 124 72 124 84 C125 90 124 94 122 96 L98 90 L94 58 L78 40 Z",
    ridges: ["M42 44 L50 54 L62 40 L78 40", "M78 40 L94 58 L98 90", "M50 54 L48 92", "M64 15 L62 40"],
    seams: [[28, 82, 58, 76], [60, 58, 90, 62], [54, 88, 82, 86], [96, 74, 118, 72]],
    crackFrom: [[74, 22], [54, 48], [92, 56], [66, 70], [106, 62], [34, 70]],
    crystals: [[66, 22, 10, 30, -6], [80, 26, 8, 24, 16], [54, 34, 7, 18, -22], [92, 42, 6, 16, 24]],
    moss: [[44, 44], [56, 22], [70, 14], [84, 24], [100, 40], [26, 68]],
  },
];

const BRUSH = "#1c1915";
/** The hairline gold of the minigames' pieces (the qi vial, the ore veins). */
export const GOLD = "#d9b465";

export const RockNode: React.FC<{ itemKey: string; refs: React.MutableRefObject<RockRefs>; painted?: string }> = ({ itemKey, refs, painted }) => {
  const id = useId().replace(/:/g, "");
  const p = rockOf(itemKey);
  const r = rng(itemKey);
  const shape = ROCK_SHAPES[Math.floor(r() * ROCK_SHAPES.length)];
  const [sL, sM, sD] = p.kind === "stone" ? p.stone : (p.stone.map((c, i) => mix(c, p.tint.main, i === 0 ? 0.1 : 0.06)) as [string, string, string]);
  const cracks = shape.crackFrom.map(([x, y]) => jag(x, y, x + (r() - 0.5) * 26, y + 14 + r() * 16, 4, 7, r));
  const seams = shape.seams.map(([ax, ay, bx, by]) => jag(ax, ay, bx, by, 5, 6, r));
  const nuggets = shape.seams.flatMap(([ax, ay, bx, by]) => [0.3, 0.7].map((f) => [ax + (bx - ax) * f + (r() - 0.5) * 6, ay + (by - ay) * f + (r() - 0.5) * 5, 3 + r() * 2.6] as const));
  // Texture strokes (the painter's "wrinkles"): short curved marks, denser in the shade.
  const cun = Array.from({ length: 16 }, () => {
    const x = 20 + r() * 100;
    const y = 44 + r() * 46;
    const l = 4 + r() * 7;
    return `M${x.toFixed(1)} ${y.toFixed(1)} q ${(l * 0.4).toFixed(1)} ${(l * 0.5).toFixed(1)} ${(l * 0.1).toFixed(1)} ${l.toFixed(1)}`;
  });
  const specks = Array.from({ length: 18 }, () => [12 + r() * 114, 34 + r() * 58, 0.5 + r() * 0.8] as const);
  // Lacquer-and-gold manner (like the minigames' pieces): a dark stone body with hairline gold edges, the
  // ore only as light (seams, faceted nuggets edged in its colour, a glow), cracks that open in its light.
  // A painted rock (src/art/gemini/props/gather/<item>.webp, cut out): the picture, with the cracks opening in
  // the ore's light and its twinkles kept on top.
  if (painted) {
    const vb = "0 0 140 100";
    return (
      <>
        <PaintedLayer viewBox={vb} src={painted} w={140} h={100} shadow={{ cx: 70, cy: 96, rx: 60, ry: 4, o: 0.2 }} />
        {/* The cracks are drawn for the sketched rock's outline: drawn closer in to the middle here and clipped to the
            painting itself (its alpha), so none runs off the rock (playtest). The clip is a CSS mask on this HTML layer,
            not an SVG <mask> holding the picture: that re-rasterised the painting on every frame of a crack (Layers). */}
        <div className="gp-live absolute inset-0" style={paintedMask(painted)}>
          <svg viewBox={vb} className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
            <g transform="translate(70 64) scale(0.78) translate(-70 -64)">
              {cracks.map((d, i) => (
                <path
                  key={`k${i}`}
                  ref={(el) => void (refs.current.cracks[i] = el)}
                  d={d}
                  pathLength={1}
                  fill="none"
                  stroke={p.kind === "stone" ? "#2a2620" : p.tint.light}
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ strokeDasharray: 1, strokeDashoffset: 1, filter: p.kind === "stone" ? undefined : `drop-shadow(0 0 1.5px ${p.tint.main})` }}
                />
              ))}
            </g>
          </svg>
        </div>
        {/* The twinkles are little stars of their own (not SVG), so they twinkle on the compositor and never redraw
            anything. Placed as the sketch's nuggets were, drawn in towards the middle (the box has the viewBox's shape). */}
        {(p.kind === "stone" ? [] : nuggets.slice(0, p.sparkle ? 4 : 2)).map(([x, y], i) => (
          <span
            key={i}
            className="gs-twinkle gs-star"
            style={{ left: `${((70 + (x - 70) * 0.78) / 140) * 100}%`, top: `${((64 + (y - 64) * 0.78) / 100) * 100}%`, animationDelay: `${i * 0.7}s` }}
          />
        ))}
      </>
    );
  }
  const pale = p.kind === "stone";
  const body = pale ? [sL, sM, sD] : [mix("#4a443e", p.tint.main, 0.06), mix("#2a2622", p.tint.main, 0.04), "#151318"];
  const edge = pale ? mix(sD, "#000000", 0.2) : GOLD;
  return (
    <svg viewBox="0 0 140 100" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}s`} x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor={body[0]} />
          <stop offset="0.55" stopColor={body[1]} />
          <stop offset="1" stopColor={body[2]} />
        </linearGradient>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor={p.tint.light} stopOpacity="0.75" />
          <stop offset="0.4" stopColor={p.tint.main} stopOpacity="0.3" />
          <stop offset="1" stopColor={p.tint.main} stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}k`}>
          <path d={shape.body} />
        </clipPath>
        <Grain id={`${id}n`} freq={1.1} />
      </defs>
      <ellipse cx="66" cy="96" rx="70" ry="4.5" fill="#000" opacity="0.22" />
      <g filter={`url(#${id}n)`}>
      {/* Stones at its foot */}
      {shape.small.map((d, i) => (
        <g key={`sm${i}`}>
          <path d={d} fill={`url(#${id}s)`} stroke={edge} strokeOpacity="0.45" strokeWidth="0.6" strokeLinejoin="round" />
        </g>
      ))}
      <path d={shape.body} fill={`url(#${id}s)`} />
      <g clipPath={`url(#${id}k)`}>
        <path d={shape.lit} fill="#fff4dc" opacity={pale ? 0.18 : 0.07} />
        <path d={shape.side} fill="#fff4dc" opacity={pale ? 0.08 : 0.035} />
        <path d={shape.shade} fill="#000" opacity="0.28" />
        {cun.slice(0, 10).map((d, i) => (
          <path key={`c${i}`} d={d} fill="none" stroke={edge} strokeWidth="0.45" opacity={pale ? 0.35 : 0.16} strokeLinecap="round" />
        ))}
        {/* The ore: a soft glow, the seam as a thread of light, small faceted nuggets edged in its colour */}
        {p.kind !== "crystal" && !pale && (
          <>
            {nuggets.map(([x, y], i) => (
              <circle key={`h${i}`} cx={x} cy={y} r={8} fill={`url(#${id}g)`} />
            ))}
            {seams.map((d, i) => (
              <g key={`v${i}`}>
                <path d={d} fill="none" stroke={p.tint.main} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" opacity="0.28" />
                <path d={d} fill="none" stroke={p.tint.light} strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round" opacity="0.9" />
              </g>
            ))}
            {nuggets.map(([x, y, sz], i) =>
              p.kind === "jade" ? (
                <g key={`n${i}`}>
                  <ellipse cx={x} cy={y} rx={sz + 1} ry={sz * 0.85} fill={mix(p.tint.main, "#0e1a14", 0.35)} stroke={p.tint.light} strokeWidth="0.55" strokeOpacity="0.85" />
                  <ellipse cx={x - sz * 0.3} cy={y - sz * 0.3} rx={sz * 0.4} ry={sz * 0.22} fill={p.tint.light} opacity="0.55" />
                </g>
              ) : (
                <g key={`n${i}`}>
                  <path d={`M${x} ${y - sz} L${x + sz * 0.9} ${y} L${x} ${y + sz * 0.85} L${x - sz * 0.9} ${y} Z`} fill="#1e1b1c" stroke={p.tint.light} strokeWidth="0.55" strokeLinejoin="round" />
                  <path d={`M${x} ${y - sz} L${x + sz * 0.9} ${y} L${x} ${y} Z`} fill={p.tint.main} opacity="0.75" />
                  <path d={`M${x} ${y - sz} L${x} ${y + sz * 0.85}`} stroke={p.tint.light} strokeWidth="0.35" opacity="0.6" />
                </g>
              )
            )}
          </>
        )}
        {pale &&
          seams.map((d, i) => (
            <path key={`v${i}`} d={d} fill="none" stroke={p.tint.dark} strokeWidth="0.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
          ))}
      </g>
      </g>
      {/* Crystals growing out of the top (spirit crystal, cinnabar, void essence): glass-like, hairline-edged */}
      {p.kind === "crystal" &&
        shape.crystals.map(([x, y, w, h, rot], i) => (
          <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
            <ellipse cx={x} cy={y - h * 0.4} rx={w * 1.8} ry={h * 0.7} fill={`url(#${id}g)`} opacity="0.75" />
            <path d={`M${x - w / 2} ${y} L${x - w / 2} ${y - h * 0.72} L${x} ${y - h} L${x} ${y} Z`} fill={p.tint.light} opacity="0.72" />
            <path d={`M${x} ${y} L${x} ${y - h} L${x + w / 2} ${y - h * 0.72} L${x + w / 2} ${y} Z`} fill={p.tint.main} opacity="0.62" />
            <path d={`M${x - w / 2} ${y} L${x - w / 2} ${y - h * 0.72} L${x} ${y - h} L${x + w / 2} ${y - h * 0.72} L${x + w / 2} ${y}`} fill="none" stroke={p.tint.light} strokeWidth="0.55" strokeLinejoin="round" />
            <path d={`M${x - w * 0.22} ${y - h * 0.15} L${x - w * 0.22} ${y - h * 0.68}`} stroke="#fff" strokeWidth="0.5" opacity="0.8" />
          </g>
        ))}
      {/* Hairline edges: the outline and the chisel ridges, gold on dark stone */}
      <path d={shape.body} fill="none" stroke={edge} strokeOpacity={pale ? 0.7 : 0.62} strokeWidth="0.75" strokeLinejoin="round" />
      {shape.ridges.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={edge} strokeWidth="0.5" opacity={pale ? 0.5 : 0.34} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {/* Cracks, opening in the ore's light blow by blow (GatherStage) */}
      {cracks.map((d, i) => (
        <path
          key={`k${i}`}
          ref={(el) => void (refs.current.cracks[i] = el)}
          d={d}
          pathLength={1}
          fill="none"
          stroke={pale ? "#2a2620" : p.tint.light}
          strokeWidth="0.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
        />
      ))}
      {/* Little stars of light on the ore, twinkling */}
      <g ref={(el) => void (refs.current.glints = el)} opacity={p.sparkle ? 1 : 0.7}>
        {(pale ? [] : nuggets.slice(0, p.sparkle ? 5 : 3)).map(([x, y], i) => (
          <path key={i} className="gs-twinkle" style={{ animationDelay: `${i * 0.7}s`, transformOrigin: `${x}px ${y}px` }} d={`M${x} ${y - 4} L${x + 0.8} ${y - 0.8} L${x + 4} ${y} L${x + 0.8} ${y + 0.8} L${x} ${y + 4} L${x - 0.8} ${y + 0.8} L${x - 4} ${y} L${x - 0.8} ${y - 0.8} Z`} fill="#fff" />
        ))}
      </g>
      <path d="M2 96 C3 90 1 86 -2 83 M18 96 C19 89 22 85 26 82 M120 96 C120 89 123 85 127 83 M136 96 C137 91 140 88 143 87" fill="none" stroke="#2a3324" strokeWidth="0.7" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
};

// ------------------------------------------------------------------------------------------ the tree

export interface TreeRefs {
  /** The drawn crown (an SVG group), or the whole painted tree (a layer). */
  crown: Element | null;
  notch: SVGPathElement | null;
}

/** Where on the tree's box the axe bites (fraction of the box), for the scene's chips and drops. */
export const NOTCH_AT = { x: 0.42, y: 0.78 };

const BROAD_PADS = [
  [26, 60, 20, 14],
  [42, 38, 22, 15],
  [72, 34, 24, 16],
  [96, 74, 20, 13],
  [62, 52, 22, 14],
];
const PINE_PADS = [
  [20, 100, 22, 8],
  [100, 76, 22, 8],
  [28, 54, 20, 7],
  [92, 40, 18, 7],
  [60, 34, 16, 8],
];

/**
 * A cluster of foliage in the minigames' manner: a dark, quiet mass with a hairline edge in its own lighter
 * green, soft dabs of light heavier to the upper left, and a scatter of fine leaf strokes.
 */
export function Foliage({ cx, cy, rx, ry, leaf, r, flat = false }: { cx: number; cy: number; rx: number; ry: number; leaf: string; r: () => number; flat?: boolean }) {
  const dark = mix(leaf, "#0e120f", 0.55);
  const mid = mix(leaf, "#0e120f", 0.2);
  const light = mix(leaf, "#f4f0d8", 0.3);
  const mass = blob(cx, cy, rx, ry, 12, r, 0.22);
  const dabs = Array.from({ length: flat ? 12 : 14 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * d * 0.85;
    const y = cy + Math.sin(a) * ry * d * 0.8;
    const upperLeft = x < cx && y < cy;
    return { x, y, w: flat ? 3 + r() * 2.6 : 2 + r() * 2, h: flat ? 0.8 + r() * 0.6 : 1.2 + r() * 1.1, rot: flat ? (r() - 0.5) * 20 : r() * 180, c: upperLeft ? light : mid, o: upperLeft ? 0.5 + r() * 0.25 : 0.6 + r() * 0.3 };
  });
  const strokes = Array.from({ length: flat ? 7 : 9 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 0.8;
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    const ang = flat ? (r() - 0.5) * 0.5 : r() * Math.PI;
    const l = flat ? 4 + r() * 3 : 2.4 + r() * 2;
    return `M${(x - Math.cos(ang) * l).toFixed(1)} ${(y - Math.sin(ang) * l).toFixed(1)} Q${x.toFixed(1)} ${(y - 0.8).toFixed(1)} ${(x + Math.cos(ang) * l).toFixed(1)} ${(y + Math.sin(ang) * l).toFixed(1)}`;
  });
  return (
    <g>
      <path d={mass} fill={dark} stroke={light} strokeWidth="0.45" strokeOpacity="0.5" />
      {dabs.map((b, i) => (
        <ellipse key={i} cx={b.x} cy={b.y} rx={b.w} ry={b.h} fill={b.c} opacity={b.o} transform={`rotate(${b.rot} ${b.x} ${b.y})`} />
      ))}
      {strokes.map((d, i) => (
        <path key={`s${i}`} d={d} fill="none" stroke={light} strokeWidth="0.4" opacity="0.55" strokeLinecap="round" />
      ))}
    </g>
  );
}

export const TreeNode: React.FC<{ itemKey: string; refs: React.MutableRefObject<TreeRefs>; painted?: string }> = ({ itemKey, refs, painted }) => {
  const id = useId().replace(/:/g, "");
  const p = treeOf(itemKey);
  const r = rng(itemKey);
  const barkL = mix(p.bark, "#ffffff", 0.12);
  const barkD = mix(p.bark, "#000000", 0.55);
  const barkLine = mix(p.bark, "#f4e8cc", 0.45);
  const shape = p.kind === "conifer" ? (itemKey === "nether_cypress" ? "cypress" : "pine") : p.kind;
  // Crooked trunks with a lean and branches, rooted bottom middle; the notch on the side facing you.
  const TRUNKS: Record<string, { trunk: string; branches: string[] }> = {
    broad: {
      trunk: "M50 158 C53 142 52 128 49 114 C46 102 47 92 53 82 C57 74 57 66 53 58 L59 56 C63 64 63 72 61 80 C67 72 75 66 85 62 L87 66 C79 72 71 80 67 90 C63 100 63 114 65 128 C66 142 68 150 72 158 Z",
      branches: ["M53 82 C44 74 36 70 26 66", "M60 70 C64 58 68 48 72 40", "M59 94 C70 90 82 86 94 80", "M54 64 C48 54 44 48 40 40"],
    },
    pine: {
      trunk: "M56 158 C54 142 58 128 55 112 C51 98 55 86 61 74 C65 64 63 54 59 44 L63 42 C69 52 69 64 65 76 C61 88 59 100 63 114 C67 128 63 144 66 158 Z",
      branches: ["M58 106 C46 102 34 102 20 104", "M62 84 C74 80 86 78 100 80", "M60 64 C50 58 40 56 28 58", "M62 50 C70 44 80 42 92 44"],
    },
    cypress: { trunk: "M56 158 C56 140 57 120 58 100 L62 100 C63 120 64 140 64 158 Z", branches: [] },
    willow: {
      trunk: "M50 158 C53 144 51 130 48 118 C45 106 48 96 54 88 C50 80 46 74 40 70 L44 66 C50 70 55 76 58 82 C62 74 68 68 76 64 L79 68 C72 74 66 82 64 92 C62 104 64 120 66 134 C67 146 69 152 72 158 Z",
      branches: ["M42 68 C34 56 26 50 16 48", "M77 66 C86 56 96 52 106 52", "M58 82 C58 68 60 56 64 44"],
    },
  };
  const tk = TRUNKS[shape];
  const bark =
    tk && p.kind !== "bamboo" ? (
      <>
        <defs>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={barkD} />
            <stop offset="0.38" stopColor={mix(p.bark, "#000000", 0.15)} />
            <stop offset="1" stopColor={mix(barkD, "#000000", 0.3)} />
          </linearGradient>
        </defs>
        {tk.branches.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke={barkD} strokeWidth={3.4 - i * 0.35} strokeLinecap="round" />
            <path d={d} fill="none" stroke={barkLine} strokeWidth="0.45" strokeLinecap="round" opacity="0.55" transform="translate(-0.6 -0.6)" />
          </g>
        ))}
        <path d={tk.trunk} fill={`url(#${id}b)`} stroke={barkLine} strokeOpacity="0.5" strokeWidth="0.5" strokeLinejoin="round" />
        {/* The grain: fine pale lines running up the trunk */}
        {Array.from({ length: 9 }, (_, i) => {
          const y = 90 + i * 7.5 + r() * 4;
          const x = 52 + r() * 11;
          return <path key={i} d={`M${x} ${y} c ${1 + r() * 2} ${4 + r() * 3}, ${-1 - r() * 2} ${6 + r() * 3}, 0 ${9 + r() * 4}`} fill="none" stroke={barkLine} strokeWidth="0.4" opacity="0.4" />;
        })}
        {/* A knot and the roots */}
        <ellipse cx="60" cy="104" rx="2" ry="2.8" fill={barkD} stroke={barkLine} strokeOpacity="0.6" strokeWidth="0.45" />
        <path d="M50 158 C44 154 38 154 30 157 M70 158 C76 153 84 153 92 156" fill="none" stroke={barkD} strokeWidth="2.8" strokeLinecap="round" />
      </>
    ) : null;
  const notch = (
    <path
      ref={(el) => void (refs.current.notch = el)}
      d="M50 118 L59 124 L50 130 Z"
      fill="#e6d2a6"
      stroke={GOLD}
      strokeWidth="0.4"
      style={{ transformOrigin: "50px 124px", transformBox: "view-box", transform: "scaleX(0.25)" }}
    />
  );
  /** Blossoms, fruit or resin beads, scattered inside the given foliage clusters [cx, cy, rx, ry]. */
  const accents = (n: number, pads: number[][]) =>
    p.accent
      ? Array.from({ length: n }, (_, i) => {
          const [cx, cy, rx, ry] = pads[i % pads.length];
          const a = r() * Math.PI * 2;
          const d = Math.sqrt(r()) * 0.85;
          const x = cx + Math.cos(a) * rx * d;
          const y = cy + Math.sin(a) * ry * d;
          return (
            <g key={`a${i}`}>
              <circle cx={x} cy={y} r={2.6} fill={p.accent} opacity="0.18" />
              <circle cx={x} cy={y} r={1 + r() * 0.9} fill={p.accent} stroke={mix(p.accent ?? "#ffffff", "#ffffff", 0.5)} strokeWidth="0.3" />
            </g>
          );
        })
      : null;
  let crown: React.ReactNode = null;
  if (shape === "broad") {
    crown = (
      <>
        {BROAD_PADS.map(([x, y, rx, ry], i) => (
          <Foliage key={i} cx={x} cy={y} rx={rx} ry={ry} leaf={p.leaf} r={r} />
        ))}
        {accents(14, BROAD_PADS)}
      </>
    );
  } else if (shape === "pine") {
    // The mountain pine: flat clouds of needles held out on crooked branches.
    crown = (
      <>
        {PINE_PADS.map(([x, y, rx, ry], i) => (
          <Foliage key={i} cx={x} cy={y} rx={rx} ry={ry} leaf={p.leaf} r={r} flat />
        ))}
        {accents(9, PINE_PADS)}
      </>
    );
  } else if (shape === "cypress") {
    crown = (
      <>
        <Foliage cx={60} cy={72} rx={17} ry={58} leaf={p.leaf} r={r} />
        <Foliage cx={60} cy={44} rx={12} ry={34} leaf={mix(p.leaf, "#ffffff", 0.06)} r={r} />
        {accents(10, [[60, 72, 15, 52]])}
      </>
    );
  } else if (shape === "willow") {
    // A fountain of boughs rising from the crown and bending down, long strands of leaves hanging from them.
    const boughs: [number, number, number, number, number, number, number, number][] = [
      [56, 66, 46, 30, 28, 24, 12, 44],
      [58, 60, 54, 26, 40, 14, 30, 22],
      [62, 60, 66, 24, 82, 14, 92, 22],
      [64, 66, 76, 30, 94, 24, 108, 44],
      [60, 62, 60, 30, 60, 18, 60, 16],
    ];
    const at = (b: (typeof boughs)[number], k: number) => {
      const u = 1 - k;
      return [
        u * u * u * b[0] + 3 * u * u * k * b[2] + 3 * u * k * k * b[4] + k * k * k * b[6],
        u * u * u * b[1] + 3 * u * u * k * b[3] + 3 * u * k * k * b[5] + k * k * k * b[7],
      ];
    };
    const strands = boughs.flatMap((b, bi) =>
      [0.45, 0.6, 0.72, 0.84, 0.95].map((k, si) => {
        const [x, y] = at(b, k);
        const len = 36 + r() * 46 - (bi === 4 ? 18 : 0);
        const lean = (x < 60 ? -1 : 1) * (2 + r() * 4);
        return { d: `M${x.toFixed(1)} ${y.toFixed(1)} C ${(x + lean).toFixed(1)} ${(y + len * 0.35).toFixed(1)}, ${(x + lean * 0.4).toFixed(1)} ${(y + len * 0.75).toFixed(1)}, ${(x + lean * 0.8).toFixed(1)} ${(y + len).toFixed(1)}`, light: (bi + si) % 3 === 0 };
      })
    );
    crown = (
      <>
        {boughs.map((b, i) => (
          <path key={`h${i}`} d={`M${b[0]} ${b[1]} C ${b[2]} ${b[3]}, ${b[4]} ${b[5]}, ${b[6]} ${b[7]}`} fill="none" stroke={barkD} strokeWidth={i === 4 ? 1.2 : 1.7} strokeLinecap="round" opacity="0.9" />
        ))}
        {boughs.slice(0, 4).map((b, i) => {
          const [x, y] = at(b, 0.6);
          return <Foliage key={`f${i}`} cx={x} cy={y} rx={11} ry={5} leaf={p.leaf} r={r} flat />;
        })}
        {strands.map((s, i) => (
          <path key={i} d={s.d} fill="none" stroke={s.light ? mix(p.leaf, "#f4f0d8", 0.35) : mix(p.leaf, "#0e120f", 0.25)} strokeWidth={i % 4 ? 0.9 : 1.3} strokeLinecap="round" opacity="0.85" strokeDasharray="5 1.6" />
        ))}
        {accents(10, boughs.slice(0, 4).map((b) => [...at(b, 0.7), 10, 30]))}
      </>
    );
  } else if (p.kind === "bamboo") {
    // A clump of stalks, segmented, with dark lance leaves in the ink painter's manner.
    const stalks = [
      [38, 8, -3, 6],
      [50, 2, 2, 7],
      [64, 6, -2, 8],
      [76, 14, 3, 6],
    ];
    const leafDark = mix(p.leaf, "#0e120f", 0.5);
    const leafLine = mix(p.leaf, "#f4f0d8", 0.45);
    const leaves = Array.from({ length: 22 }, () => {
      const st = stalks[Math.floor(r() * stalks.length)];
      const y = 12 + r() * 74;
      const x = st[0] + (st[2] * y) / 160;
      const dir = r() < 0.5 ? -1 : 1;
      const len = 13 + r() * 10;
      const droop = 3 + r() * 6;
      return `M${x} ${y} q ${dir * len * 0.5} ${-2} ${dir * len} ${droop} q ${-dir * len * 0.55} ${-0.6} ${-dir * len} ${-droop + 1.4} Z`;
    });
    crown = (
      <>
        <defs>
          <linearGradient id={`${id}bb`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={mix(p.bark, "#0e120f", 0.55)} />
            <stop offset="0.4" stopColor={mix(p.bark, "#0e120f", 0.15)} />
            <stop offset="1" stopColor={mix(p.bark, "#0e120f", 0.6)} />
          </linearGradient>
        </defs>
        {stalks.map(([x, top, lean, w], i) => (
          <g key={i}>
            <path d={`M${x - w / 2} 158 L${x - w / 2 + lean} ${top} L${x + w / 2 + lean} ${top} L${x + w / 2} 158 Z`} fill={`url(#${id}bb)`} opacity={1 - i * 0.08} stroke={leafLine} strokeOpacity="0.45" strokeWidth="0.45" />
            <path d={`M${x - w / 2 + 1.2} 158 L${x - w / 2 + lean + 1.2} ${top}`} stroke={p.accent} strokeWidth="0.5" opacity="0.5" />
            {Array.from({ length: 6 }, (_, k) => {
              const y = top + 18 + k * 24;
              const xx = x + (lean * (158 - y)) / (158 - top);
              return (
                <g key={k}>
                  <path d={`M${xx - w / 2} ${y} Q${xx} ${y + 1.8} ${xx + w / 2} ${y}`} fill="none" stroke={leafDark} strokeWidth="1.2" />
                  <path d={`M${xx - w / 2} ${y - 0.9} Q${xx} ${y + 0.9} ${xx + w / 2} ${y - 0.9}`} fill="none" stroke={GOLD} strokeWidth="0.4" opacity="0.6" />
                </g>
              );
            })}
          </g>
        ))}
        {leaves.map((d, i) => (
          <path key={`l${i}`} d={d} fill={i % 3 ? leafDark : mix(p.leaf, "#0e120f", 0.25)} stroke={leafLine} strokeWidth="0.35" strokeOpacity="0.5" opacity="0.95" />
        ))}
      </>
    );
  }
  // A painted tree: the whole picture sways from its roots when struck (the scene's chips still fly from the notch).
  if (painted) {
    refs.current.notch = null;
    return (
      <>
        <PaintedLayer viewBox="0 0 120 160" w={120} h={160} shadow={{ cx: 60, cy: 157, rx: 38, ry: 3.4, o: 0.2 }} />
        <div ref={(el) => void (refs.current.crown = el)} className="gp-sway absolute inset-0" style={{ transformOrigin: "50% 95%" }}>
          <PaintedLayer viewBox="0 0 120 160" src={painted} w={120} h={160} />
        </div>
      </>
    );
  }
  return (
    <svg viewBox="0 0 120 160" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <Grain id={`${id}n`} freq={1} />
      </defs>
      <ellipse cx="60" cy="158" rx="40" ry="3.6" fill="#000" opacity="0.2" />
      <g filter={`url(#${id}n)`}>{bark}</g>
      <g ref={(el) => void (refs.current.crown = el)} style={{ transformOrigin: "60px 150px", transformBox: "view-box" }}>
        <g filter={`url(#${id}n)`}>{crown}</g>
      </g>
      {notch}
      <path d="M30 158 C31 152 29 148 26 145 M38 158 C39 151 42 148 46 146 M84 158 C84 151 87 147 91 145 M92 158 C93 153 96 150 99 149" fill="none" stroke="#3a4a34" strokeWidth="0.6" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
};

// ------------------------------------------------------------------------------------------ the herbs

export interface PlantRefs {
  buds: (Element | null)[];
  sway: Element | null;
}

export const PlantNode: React.FC<{ itemKey: string; refs: React.MutableRefObject<PlantRefs>; painted?: string }> = ({ itemKey, refs, painted }) => {
  const id = useId().replace(/:/g, "");
  const p = plantOf(itemKey);
  const r = rng(itemKey);
  const leafD = mix(p.leaf, "#0e120f", 0.45);
  const leafL = mix(p.leaf, "#f4f0d8", 0.3);
  const line = mix(p.tint.main, "#ffffff", 0.55);
  const blades = Array.from({ length: 16 }, (_, i) => {
    const x = 14 + i * 4.6 + (r() - 0.5) * 3;
    const h = 18 + r() * 22;
    const bend = (r() - 0.5) * 16;
    return `M${x} 78 C ${x + bend * 0.2} ${78 - h * 0.5}, ${x + bend * 0.8} ${78 - h * 0.8}, ${x + bend} ${78 - h}`;
  });
  // Where the yields grow: three of them (a bud, a cap, a fruit…), picked one at a time.
  const spots = [
    [32, 36],
    [52, 26],
    [70, 38],
  ].map(([x, y]) => [x + (r() - 0.5) * 6, y + (r() - 0.5) * 6] as const);
  const bud = (x: number, y: number, i: number) => {
    switch (p.kind) {
      case "mushroom":
        return (
          <>
            <path d={`M${x - 2.2} 78 Q${x - 1.5} ${y + 10} ${x - 1.6} ${y + 4} L${x + 1.6} ${y + 4} Q${x + 1.5} ${y + 10} ${x + 2.2} 78 Z`} fill="#cfc6b2" stroke={line} strokeOpacity="0.6" strokeWidth="0.4" />
            <path d={`M${x - 11} ${y + 5} Q${x} ${y - 9} ${x + 11} ${y + 5} Q${x} ${y + 8} ${x - 11} ${y + 5} Z`} fill={mix(p.tint.main, "#2a2620", 0.3)} stroke={line} strokeOpacity="0.8" strokeWidth="0.5" />
            {[-6, -3, 0, 3, 6].map((dx) => (
              <path key={dx} d={`M${x + dx * 1.2} ${y + 5.6} L${x + dx} ${y + 4}`} stroke={p.tint.dark} strokeWidth="0.35" opacity="0.7" />
            ))}
            <path d={`M${x - 6} ${y} Q${x - 2} ${y - 4} ${x + 3} ${y - 3}`} fill="none" stroke="#fff" strokeWidth="0.6" opacity="0.65" />
          </>
        );
      case "lotus":
        return (
          <>
            <path d={`M${x} 78 L${x} ${y + 6}`} stroke={leafD} strokeWidth="1.4" />
            {[-50, -25, 0, 25, 50].map((a, k) => (
              <path key={k} transform={`rotate(${a} ${x} ${y + 6})`} d={`M${x} ${y + 6} Q${x - 4} ${y - 2} ${x} ${y - 8} Q${x + 4} ${y - 2} ${x} ${y + 6} Z`} fill={k % 2 ? p.tint.light : p.tint.main} opacity="0.9" stroke={line} strokeWidth="0.4" />
            ))}
            <circle cx={x} cy={y + 3} r="1.8" fill="#f4d470" />
          </>
        );
      case "fruit":
        return (
          <>
            <path d={`M${x} ${y - 7} q 2 -3 5 -3`} fill="none" stroke={leafD} strokeWidth="1" />
            <circle cx={x} cy={y} r="6" fill={p.tint.main} stroke={line} strokeWidth="0.45" />
            <ellipse cx={x - 2} cy={y - 2} rx="2" ry="1.4" fill={p.tint.light} opacity="0.85" />
          </>
        );
      case "grass":
      case "moss":
        return (
          <>
            <circle cx={x} cy={y + 4} r="3.2" fill={p.tint.main} opacity="0.95" />
            <circle cx={x - 1} cy={y + 3} r="1.2" fill="#fff" />
          </>
        );
      default:
        // flower, leafy, vine: a bloom or berry cluster on a stem
        return (
          <>
            <path d={`M${x} 78 C ${x - 3} ${y + 26}, ${x + 3} ${y + 14}, ${x} ${y + 4}`} fill="none" stroke={leafD} strokeWidth="1.4" />
            {p.kind === "flower"
              ? [0, 72, 144, 216, 288].map((a, k) => (
                  <path key={k} transform={`rotate(${a + i * 11} ${x} ${y})`} d={`M${x} ${y} Q${x - 4} ${y - 5} ${x} ${y - 10} Q${x + 4} ${y - 5} ${x} ${y} Z`} fill={k % 2 ? p.tint.main : p.tint.light} opacity="0.92" stroke={line} strokeWidth="0.4" />
                ))
              : [[-3, 0], [3, 0], [0, -4], [-1.5, 4], [2.5, 4]].map(([dx, dy], k) => <circle key={k} cx={x + dx} cy={y + dy} r="2.2" fill={p.tint.main} stroke={line} strokeWidth="0.35" />)}
            <circle cx={x} cy={y} r="1.6" fill={p.tint.light} />
          </>
        );
    }
  };
  // A painted herb patch: the picture sways, and the buds you pick still glow on it.
  if (painted) {
    return (
      <>
        <PaintedLayer viewBox="0 0 100 80" w={100} h={80} shadow={{ cx: 50, cy: 78, rx: 40, ry: 3.4, o: 0.2 }} />
        <div ref={(el) => void (refs.current.sway = el)} className="gp-sway absolute inset-0" style={{ transformOrigin: "50% 97%" }}>
          <PaintedLayer viewBox="0 0 100 80" src={painted} w={100} h={80} />
          {/* The buds' glow: soft lights of their own (not SVG), breathing on the compositor; the picture under
              them is drawn once. The box has the viewBox's shape, so they sit where the sketch put them. */}
          {spots.map(([x, y], i) => (
            <span
              key={i}
              ref={(el) => void (refs.current.buds[i] = el)}
              className="gs-bud"
              style={{ left: `${x}%`, top: `${((y + 2) / 80) * 100}%`, transformOrigin: "50% 80%" }}
            >
              <i className="gs-breathe" style={{ animationDelay: `${i * 0.8}s`, background: `radial-gradient(closest-side, color-mix(in srgb, ${p.tint.light} 70%, transparent), color-mix(in srgb, ${p.tint.main} 0%, transparent))` }} />
            </span>
          ))}
        </div>
      </>
    );
  }
  return (
    <svg viewBox="0 0 100 80" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}g`}>
          <stop offset="0" stopColor={p.tint.light} stopOpacity="0.7" />
          <stop offset="1" stopColor={p.tint.main} stopOpacity="0" />
        </radialGradient>
        <Grain id={`${id}n`} freq={1.1} />
      </defs>
      <ellipse cx="50" cy="78" rx="42" ry="3.6" fill="#000" opacity="0.2" />
      {/* An earth mound under the leaves, hairline-edged */}
      <path d="M8 79 C 18 70, 34 66, 50 66 C 66 66, 82 70, 92 79 Z" fill="#2a2420" stroke={GOLD} strokeOpacity="0.35" strokeWidth="0.45" filter={`url(#${id}n)`} />
      <g ref={(el) => void (refs.current.sway = el)} style={{ transformOrigin: "50px 78px", transformBox: "view-box" }}>
        <g filter={`url(#${id}n)`}>
        {p.kind === "lotus" ? (
          <>
            <ellipse cx="50" cy="76" rx="40" ry="5" fill="#5a7a84" opacity="0.6" />
            {[28, 70].map((x, i) => (
              <path key={i} d={`M${x - 12} 74 A 12 4 0 1 0 ${x + 12} 74 L ${x} 74 Z`} fill={leafD} stroke={leafL} strokeOpacity="0.6" strokeWidth="0.45" />
            ))}
          </>
        ) : p.kind === "vine" ? (
          Array.from({ length: 5 }, (_, i) => (
            <path key={i} d={`M${18 + i * 16} 78 C ${10 + i * 16} 60, ${30 + i * 14} 50, ${20 + i * 16} 30`} fill="none" stroke={i % 2 ? p.leaf : leafD} strokeWidth="2" strokeLinecap="round" />
          ))
        ) : p.kind === "moss" ? (
          <path d={blob(50, 70, 36, 10, 14, r, 0.2)} fill={leafD} stroke={leafL} strokeOpacity="0.6" strokeWidth="0.45" />
        ) : (
          blades.map((d, i) => (
            <path key={i} d={d} fill="none" stroke={i % 3 ? mix(p.leaf, "#0e120f", 0.2) : i % 2 ? leafD : leafL} strokeWidth={p.kind === "leafy" ? 2.4 : 1.2} strokeLinecap="round" />
          ))
        )}
        </g>
        {spots.map(([x, y], i) => (
          <g key={i} ref={(el) => void (refs.current.buds[i] = el)} style={{ transformOrigin: `${x}px ${y + 6}px`, transformBox: "view-box" }}>
            <circle cx={x} cy={y + 2} r="11" fill={`url(#${id}g)`} className="gs-breathe" style={{ animationDelay: `${i * 0.8}s` }} />
            {bud(x, y, i)}
          </g>
        ))}
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------------------------------ the snare

export interface SnareRefs {
  spring: SVGGElement | null;
  bush: Element | null;
}

export const SnareNode: React.FC<{ refs: React.MutableRefObject<SnareRefs>; painted?: string }> = ({ refs, painted }) => {
  const id = useId().replace(/:/g, "");
  const r = rng("snare");
  if (painted) {
    refs.current.spring = null;
    return (
      <>
        <PaintedLayer viewBox="0 0 110 90" w={110} h={90} shadow={{ cx: 58, cy: 88, rx: 46, ry: 3.4, o: 0.22 }} />
        <div ref={(el) => void (refs.current.bush = el)} className="gp-sway absolute inset-0" style={{ transformOrigin: "50% 98%" }}>
          <PaintedLayer viewBox="0 0 110 90" src={painted} w={110} h={90} />
        </div>
      </>
    );
  }
  return (
    <svg viewBox="0 0 110 90" className="absolute inset-0 h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <Grain id={`${id}n`} freq={1.1} />
      </defs>
      <ellipse cx="60" cy="88" rx="48" ry="3.6" fill="#000" opacity="0.24" />
      <g ref={(el) => void (refs.current.bush = el)} filter={`url(#${id}n)`} style={{ transformOrigin: "86px 88px", transformBox: "view-box" }}>
        <Foliage cx={90} cy={70} rx={20} ry={17} leaf="#46583e" r={r} />
        <Foliage cx={78} cy={78} rx={13} ry={10} leaf="#52664a" r={r} />
        <path d="M84 88 C 84 82, 86 78, 90 74 M92 88 C 93 82, 96 78, 100 76" fill="none" stroke="#2a2018" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
      </g>
      <g ref={(el) => void (refs.current.spring = el)} filter={`url(#${id}n)`} style={{ transformOrigin: "22px 88px", transformBox: "view-box" }}>
        <path d="M22 88 C22 64, 30 38, 54 22 C64 16, 72 18, 76 24" fill="none" stroke="#2a2018" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M22 88 C22 64, 30 38, 54 22 C64 16, 72 18, 76 24" fill="none" stroke="#c9a878" strokeWidth="0.4" strokeLinecap="round" opacity="0.5" transform="translate(-0.7 -0.4)" />
        <path d="M26 66 l -8 -6 M30 48 l 8 -8 M44 30 l -4 -9" stroke="#2a2018" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M76 24 L 70 76" stroke="#e8d8b0" strokeWidth="0.6" opacity="0.9" />
      </g>
      <ellipse cx="66" cy="81" rx="13" ry="4.6" fill="none" stroke="#e8d8b0" strokeWidth="0.7" opacity="0.9" />
      <ellipse cx="66" cy="81" rx="13" ry="4.6" fill="none" stroke={GOLD} strokeWidth="0.3" strokeDasharray="1.4 1.2" opacity="0.8" />
      <circle cx="66" cy="82" r="2" fill="#b0503a" stroke="#f0c8a8" strokeWidth="0.35" />
      <path d="M6 88 C8 82 6 78 2 75 M14 88 C15 81 18 78 22 76 M50 88 C51 83 49 80 46 78 M100 88 C101 82 104 79 108 78" fill="none" stroke="#3a4a34" strokeWidth="0.6" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
};
