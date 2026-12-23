import React from "react";
import { DaoImg } from "../DaoImg";
import { ArtReveal } from "../ArtReveal";
import { artFor } from "../../data/artRegistry";
import { romanNumeral } from "../../game/bookSpine";

/**
 * The page designs of the special books: each realm maiden's and the Chronicle's. A theme is her paper (a light and a
 * night colouring), a pattern tile laid faintly over it, the flourish in the page's corners, the divider between parts
 * and chapters, and how a chapter's first letter is set. Light and dark are designed apart: the night pages are not the
 * day pages darkened (stars glow, gold catches the lamplight, frost turns silver).
 *
 * Everything is line drawing in SVG. The pattern is a data URL in fixed colours (one per theme); the corners and
 * dividers are inline and drawn in currentColor, so they follow the book's ink (--book-ink) in either theme.
 */

type Cap = "square" | "double" | "round" | "tint";

export interface PageTheme {
  /** The paper, head to foot: day, then night (night colours may carry alpha; the grain shows through). */
  paper: [string, string];
  paperDark: [string, string];
  /** A soft wash of colour over the paper (CSS gradients), day and night. */
  glow: string;
  glowDark: string;
  /** The pattern tile: its size in px and its drawing (viewBox 0 0 size size), given its ink and whether it is night. */
  tile: number;
  pattern: (ink: string, night: boolean) => string;
  patternInk: string;
  patternInkDark: string;
  /** The corner flourish (viewBox 0 0 80 80, the page's corner at 0,0) and the divider (viewBox 0 0 240 28). */
  corner: string;
  divider: string;
  cap: Cap;
  /** Four corners of their own (top left, top right, bottom left, bottom right), for a page married from several
   *  (blendThemes); else `corner` in each. */
  corners?: [string, string, string, string];
}

const g = (x: number, y: number, inner: string, s = 1, r = 0) => `<g transform='translate(${x} ${y}) rotate(${r}) scale(${s})'>${inner}</g>`;
const stroke = (ink: string, o: number, w = 1.1) => `fill='none' stroke='${ink}' stroke-opacity='${o}' stroke-width='${w}' stroke-linecap='round' stroke-linejoin='round'`;
const dot = (x: number, y: number, r: number) => `<circle cx='${x}' cy='${y}' r='${r}'/>`;

// ---- Shapes shared by several drawings (centred on 0,0) ----
const CLOUD = "<path d='M-18 6 c-6 0 -9 -4 -8 -8 c1 -4 5 -6 9 -5 c1 -6 7 -9 13 -7 c4 -5 13 -4 15 2 c6 -1 10 3 10 8 c0 4 -4 7 -8 7 Z'/><path d='M-6 -1 c0 -3 3 -5 6 -4 c2 1 2 4 0 5 c-1 1 -3 0 -3 -1'/>";
const LOTUS = "<path d='M0 0 C-5 -6 -5 -14 0 -20 C5 -14 5 -6 0 0Z'/><path d='M0 0 C-8 -2 -13 -8 -13 -15 C-6 -13 -2 -8 0 0Z'/><path d='M0 0 C8 -2 13 -8 13 -15 C6 -13 2 -8 0 0Z'/><path d='M-15 2 Q0 6 15 2'/>";
const FLAME = "<path d='M0 0 C-7 -4 -6 -12 0 -22 C1 -15 8 -13 5 -5 C7 -7 8 -10 7 -12 C11 -6 7 0 0 0Z'/>";
const FRET = "<path d='M-12 12 V-12 H12 V8 H-6 V-6 H6 V2 H0'/>";
const COIN = "<circle r='8'/><rect x='-3' y='-3' width='6' height='6'/>";
const LEAF = "<path d='M0 0 C6 -3 16 -3 24 0 C16 3 6 3 0 0Z'/>";
const SNOW = [0, 60, 120].map((a) => `<g transform='rotate(${a})'><path d='M0 -10 V10 M0 -6 l-3 -3 M0 -6 l3 -3 M0 6 l-3 3 M0 6 l3 3'/></g>`).join("");
const SPEAR = "<path d='M-24 0 H14'/><path d='M14 -3 L26 0 L14 3 Z'/><path d='M12 0 c-2 5 -1 8 -4 11 M12 0 c0 5 2 8 0 11'/>";
const PEONY = [0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx='0' cy='-7' rx='5' ry='8' transform='rotate(${a})'/>`).join("") + "<circle r='4'/><path d='M-2 -1 l2 -3 l2 3'/>";
const SUN = "<circle r='6'/>" + Array.from({ length: 12 }, (_, i) => `<path d='M0 -9 V-${i % 2 ? 12 : 15}' transform='rotate(${i * 30})'/>`).join("");
const STAR4 = "<path d='M0 -6 L1.4 -1.4 L6 0 L1.4 1.4 L0 6 L-1.4 1.4 L-6 0 L-1.4 -1.4Z'/>";
const CRESCENT = "<path d='M0 -8 A8 8 0 1 0 0 8 A5.5 8 0 1 1 0 -8Z'/>";

/** The ruled bracket every corner sits on: two rules meeting in a rounded corner. */
const BRACKET = "<path d='M3 78 V12 Q3 3 12 3 H78' stroke-width='1.2'/><path d='M8 78 V16 Q8 8 16 8 H78' stroke-width='0.6' opacity='0.6'/>";
/** A divider's two arms, from the edges to the ornament in the middle (leaving room either side of it). */
const arms = (gap = 26) => `<path d='M8 14 H${120 - gap}' stroke-width='0.8'/><path d='M${120 + gap} 14 H232' stroke-width='0.8'/><circle cx='6' cy='14' r='1.4'/><circle cx='234' cy='14' r='1.4'/>`;

export const BOOK_THEMES: Record<string, PageTheme> = {
  // Azure Mist: mist banks and auspicious clouds, jade-white by day, moonlit teal by night.
  yunxi: {
    paper: ["#f3f7f2", "#e1ebe5"],
    paperDark: ["rgba(14,30,31,0.95)", "rgba(9,20,21,0.96)"],
    glow: "radial-gradient(120% 40% at 50% 0%, rgba(26,97,104,0.12), transparent 70%)",
    glowDark: "radial-gradient(120% 45% at 50% 0%, rgba(134,204,210,0.12), transparent 70%), radial-gradient(90% 30% at 50% 100%, rgba(134,204,210,0.08), transparent 70%)",
    tile: 170,
    patternInk: "#1a6168",
    patternInkDark: "#a6dbe0",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.16 : 0.13)}>${g(40, 46, CLOUD, 1.1)}${g(128, 122, CLOUD, 0.9)}<path d='M0 84 C28 78 46 90 74 84 S120 78 170 84'/><path d='M60 156 C84 151 100 161 124 156'/><path d='M100 30 C118 26 130 34 150 30'/></g>`,
    corner: `${BRACKET}<path d='M22 22 c0 -7 6 -11 12 -9 c5 2 6 9 1 11 c-4 2 -7 -2 -5 -5'/><path d='M34 22 c10 2 16 -4 26 -3 c6 1 10 4 16 2'/><path d='M22 34 c2 10 -4 16 -3 26 c1 6 4 10 2 16'/>${g(48, 34, CLOUD, 0.55)}${g(30, 52, CLOUD, 0.5, 90)}`,
    divider: `${arms(30)}<path d='M24 14 C40 9 54 19 70 14 S84 9 90 14' stroke-width='0.7'/><path d='M150 14 C156 19 170 9 186 14 S210 19 216 14' stroke-width='0.7'/>${g(121, 16, CLOUD, 0.95)}`,
    cap: "round",
  },
  // Crimson Lotus Gorge: red lotus and tongues of flame; by night, embers on charred paper.
  chilian: {
    paper: ["#fbf2ea", "#f0dbc9"],
    paperDark: ["rgba(30,14,9,0.95)", "rgba(20,9,6,0.96)"],
    glow: "radial-gradient(120% 35% at 50% 100%, rgba(160,48,12,0.12), transparent 70%)",
    glowDark: "radial-gradient(110% 40% at 50% 100%, rgba(244,120,60,0.16), transparent 70%), radial-gradient(80% 25% at 50% 0%, rgba(244,147,106,0.08), transparent 70%)",
    tile: 130,
    patternInk: "#a0300c",
    patternInkDark: "#f4936a",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.15 : 0.12)}>${g(34, 44, LOTUS, 0.9)}${g(100, 112, FLAME, 0.8)}${g(96, 40, FLAME, 0.5, 12)}</g><g fill='${ink}' fill-opacity='${night ? 0.35 : 0.14}'>${dot(70, 20, 1.2)}${dot(18, 100, 1)}${dot(120, 76, 1.4)}${dot(60, 92, 0.9)}${dot(110, 10, 0.8)}</g>`,
    corner: `${BRACKET}${g(24, 26, LOTUS, 0.95, -45)}<path d='M40 8 C46 4 50 10 56 6 C60 3 64 8 70 5'/><path d='M8 40 C4 46 10 50 6 56 C3 60 8 64 5 70'/>${g(60, 18, FLAME, 0.45, 70)}${g(18, 60, FLAME, 0.45, 160)}`,
    divider: `${arms(28)}${g(120, 20, LOTUS, 0.85)}${g(96, 18, FLAME, 0.45, -60)}${g(144, 18, FLAME, 0.45, 60)}`,
    cap: "tint",
  },
  // The Jade Capital: an imperial key-fret lattice and cash coins; by night, gold fret on plum lacquer.
  fengzhi: {
    paper: ["#f8f2f2", "#ebdfe6"],
    paperDark: ["rgba(26,16,32,0.95)", "rgba(17,10,22,0.96)"],
    glow: "linear-gradient(90deg, rgba(91,45,124,0.07), transparent 12%, transparent 88%, rgba(91,45,124,0.07))",
    glowDark: "linear-gradient(90deg, rgba(224,190,92,0.07), transparent 12%, transparent 88%, rgba(224,190,92,0.07)), radial-gradient(100% 35% at 50% 0%, rgba(199,162,227,0.1), transparent 70%)",
    tile: 64,
    patternInk: "#5b2d7c",
    patternInkDark: "#e0be5c",
    pattern: (ink, night) => `<g ${stroke(ink, night ? 0.13 : 0.1, 1)}>${g(32, 32, FRET, 1)}<path d='M0 0 H6 M58 0 H64 M0 64 H6 M58 64 H64'/></g>`,
    corner: `${BRACKET}${g(22, 22, FRET, 0.95)}<path d='M38 12 H44 V20 H52 V12 H60 V20 H68 V12 H76'/><path d='M12 38 V44 H20 V52 H12 V60 H20 V68 H12 V76'/>${g(42, 42, COIN, 0.7)}`,
    divider: `${arms(24)}<path d='M30 14 H40 V8 H48 V20 H56 V8 H64 V20 H72 V8 H80 V14 H92' stroke-width='0.8'/><path d='M148 14 H160 V8 H168 V20 H176 V8 H184 V20 H192 V8 H200 V14 H210' stroke-width='0.8'/>${g(120, 14, COIN, 1.05)}`,
    cap: "double",
  },
  // The Emerald Bamboo Sanctuary: bamboo sprigs; by night, jade leaves on a dark grove.
  xuanji: {
    paper: ["#f3f7ee", "#e1eadb"],
    paperDark: ["rgba(12,26,19,0.95)", "rgba(8,18,13,0.96)"],
    glow: "radial-gradient(70% 50% at 0% 50%, rgba(31,94,70,0.08), transparent 70%)",
    glowDark: "radial-gradient(70% 55% at 0% 40%, rgba(127,207,168,0.1), transparent 70%), radial-gradient(60% 40% at 100% 90%, rgba(127,207,168,0.07), transparent 70%)",
    tile: 140,
    patternInk: "#1f5e46",
    patternInkDark: "#8fdcb6",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.15 : 0.12)}><path d='M30 70 C36 50 40 34 52 18'/>${g(52, 18, LEAF, 0.9, -40)}${g(44, 34, LEAF, 0.8, 200)}${g(38, 50, LEAF, 0.85, -20)}<path d='M110 140 C112 120 118 106 128 96'/>${g(128, 96, LEAF, 0.8, -60)}${g(118, 112, LEAF, 0.75, 160)}</g>`,
    corner: `<path d='M5 78 V3 M11 78 V9' stroke-width='1'/><path d='M3 78 H78 M9 72 H78' stroke-width='0' /><path d='M5 3 H78 M11 9 H78' stroke-width='1'/><path d='M3 30 h10 M3 56 h10 M30 1 v10 M56 1 v10'/>${g(14, 14, LEAF, 1.1, 45)}${g(14, 14, LEAF, 0.85, 15)}${g(14, 14, LEAF, 0.85, 75)}`,
    divider: `<path d='M14 12 H226 M14 16 H226' stroke-width='0.8'/><path d='M60 10 v8 M100 10 v8 M140 10 v8 M180 10 v8'/>${g(120, 14, LEAF, 1.1, -30)}${g(120, 14, LEAF, 0.9, 200)}${g(120, 14, LEAF, 0.8, -160)}`,
    cap: "tint",
  },
  // Frostveil: an ice-crack lattice and snowflakes; by night, silver frost on midnight blue.
  lengshuang: {
    paper: ["#f3f7fb", "#e0e9f2"],
    paperDark: ["rgba(11,22,36,0.95)", "rgba(7,14,25,0.96)"],
    glow: "radial-gradient(120% 35% at 50% 0%, rgba(28,76,124,0.1), transparent 70%)",
    glowDark: "radial-gradient(120% 40% at 50% 0%, rgba(200,225,250,0.12), transparent 70%), radial-gradient(100% 30% at 50% 100%, rgba(156,200,240,0.07), transparent 70%)",
    tile: 140,
    patternInk: "#1c4c7c",
    patternInkDark: "#d4e7fa",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.14 : 0.11, 0.9)}><path d='M0 30 L40 20 L70 45 L140 30'/><path d='M40 20 L50 0 M50 140 L60 110 L70 45'/><path d='M70 45 L110 80 L140 75 M0 75 L30 90 L60 110'/><path d='M110 80 L120 140 M120 0 L118 18 L100 38 L70 45'/><path d='M30 90 L20 140 M20 0 L40 20'/>${g(98, 112, SNOW, 0.55)}${g(24, 54, SNOW, 0.4)}</g>`,
    corner: `${BRACKET}${g(22, 22, SNOW, 1.15)}<path d='M38 6 L48 11 L56 5 L66 10 L76 6'/><path d='M6 38 L11 48 L5 56 L10 66 L6 76'/><path d='M48 11 L46 18 M11 48 L18 46'/>`,
    divider: `${arms(22)}<path d='M40 14 l2 6 l2 -6 M60 14 l2 8 l2 -8 M80 14 l2 5 l2 -5 M156 14 l2 5 l2 -5 M176 14 l2 8 l2 -8 M196 14 l2 6 l2 -6'/>${g(120, 14, SNOW, 1.05)}`,
    cap: "square",
  },
  // The Ashen Blade Wastes: crossed spears, sword-cuts and embers; by night, ember on dark iron.
  fengling: {
    paper: ["#f6f0e8", "#e5dccf"],
    paperDark: ["rgba(27,21,17,0.95)", "rgba(17,13,10,0.96)"],
    glow: "linear-gradient(170deg, rgba(154,52,18,0.08), transparent 35%)",
    glowDark: "radial-gradient(110% 35% at 50% 100%, rgba(245,158,107,0.15), transparent 70%), linear-gradient(170deg, rgba(245,158,107,0.06), transparent 35%)",
    tile: 130,
    patternInk: "#9a3412",
    patternInkDark: "#f59e6b",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.14 : 0.11)}>${g(36, 36, SPEAR, 0.75, 45)}${g(36, 36, SPEAR, 0.75, 135)}<path d='M86 104 L104 86 M92 108 L108 92 M80 100 L98 82'/></g><g fill='${ink}' fill-opacity='${night ? 0.4 : 0.14}'>${dot(100, 30, 1.2)}${dot(20, 96, 1)}${dot(66, 70, 0.9)}${dot(120, 120, 1.1)}</g>`,
    corner: `${BRACKET}${g(30, 14, SPEAR, 1, 0)}${g(14, 30, SPEAR, 1, 90)}<path d='M20 14 V36 L30 30 L40 36 V14' stroke-width='0.9'/>`,
    divider: `<path d='M14 14 H40' stroke-width='0.8'/><circle cx='46' cy='14' r='4'/><path d='M50 14 H66 M66 6 V22'/><path d='M66 11 H200 L214 14 L200 17 H66' /><path d='M76 14 H196' stroke-width='0.5'/><path d='M40 14 c-3 5 -2 8 -6 11 M40 14 c-1 5 0 8 -2 11'/>`,
    cap: "square",
  },
  // The Velvet Abyss: a peony damask; by night, magenta blooms on black velvet.
  yemo: {
    paper: ["#faf0f4", "#ecdbe4"],
    paperDark: ["rgba(26,10,22,0.95)", "rgba(16,6,14,0.96)"],
    glow: "radial-gradient(90% 40% at 100% 0%, rgba(123,29,99,0.09), transparent 70%)",
    glowDark: "radial-gradient(90% 45% at 100% 0%, rgba(230,154,210,0.12), transparent 70%), radial-gradient(80% 40% at 0% 100%, rgba(230,154,210,0.08), transparent 70%)",
    tile: 120,
    patternInk: "#7b1d63",
    patternInkDark: "#e69ad2",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.14 : 0.11, 0.9)}>${g(30, 30, PEONY, 0.75)}<path d='M90 66 C100 78 110 82 114 90 C110 98 100 102 90 114 C80 102 70 98 66 90 C70 82 80 78 90 66Z'/>${g(90, 90, PEONY, 0.45)}${g(46, 44, LEAF, 0.6, 40)}${g(16, 44, LEAF, 0.6, 140)}</g>`,
    corner: `${BRACKET}${g(24, 24, PEONY, 1.25)}<path d='M40 12 C48 6 56 14 64 9 S74 7 78 7'/><path d='M12 40 C6 48 14 56 9 64 S7 74 7 78'/>${g(50, 10, LEAF, 0.55, -20)}${g(10, 50, LEAF, 0.55, 110)}`,
    divider: `${arms(26)}<path d='M40 14 C54 8 70 20 84 14 S94 10 96 14' stroke-width='0.7'/><path d='M144 14 C146 18 156 20 170 14 S186 8 200 14' stroke-width='0.7'/>${g(120, 14, PEONY, 0.95)}${g(86, 12, LEAF, 0.5, -30)}${g(154, 12, LEAF, 0.5, 210)}`,
    cap: "round",
  },
  // The Upper Citadel: sun-rays and golden clouds; by night, black lacquer and gold.
  huaqing: {
    paper: ["#fcf6e4", "#f0e2bc"],
    paperDark: ["rgba(24,19,9,0.95)", "rgba(15,12,6,0.96)"],
    glow: "radial-gradient(90% 40% at 50% 0%, rgba(232,190,80,0.2), transparent 70%)",
    glowDark: "radial-gradient(90% 45% at 50% 0%, rgba(224,190,92,0.16), transparent 70%), radial-gradient(70% 30% at 50% 100%, rgba(224,190,92,0.08), transparent 70%)",
    tile: 150,
    patternInk: "#6e5200",
    patternInkDark: "#e9c96a",
    pattern: (ink, night) => `<g ${stroke(ink, night ? 0.15 : 0.12, 0.9)}>${g(38, 38, SUN, 0.85)}${g(112, 108, CLOUD, 0.9)}<path d='M0 140 C20 134 30 146 50 140'/></g>`,
    corner: `${BRACKET}<path d='M3 22 A19 19 0 0 0 22 3' stroke-width='1.2'/><path d='M3 30 A27 27 0 0 0 30 3' stroke-width='0.6'/>${Array.from({ length: 8 }, (_, i) => {
      const a = ((i + 0.5) * 90) / 8 * (Math.PI / 180);
      const r2 = i % 2 ? 46 : 58;
      return `<path d='M${(3 + 33 * Math.cos(a)).toFixed(1)} ${(3 + 33 * Math.sin(a)).toFixed(1)} L${(3 + r2 * Math.cos(a)).toFixed(1)} ${(3 + r2 * Math.sin(a)).toFixed(1)}'/>`;
    }).join("")}`,
    divider: `${arms(34)}<path d='M92 14 C80 6 68 8 56 12 M92 16 C80 22 66 20 54 16' stroke-width='0.7'/><path d='M148 14 C160 6 172 8 184 12 M148 16 C160 22 174 20 186 16' stroke-width='0.7'/>${g(120, 14, SUN, 1)}`,
    cap: "double",
  },
  // The Starfall Court: star fields and constellations; by night, the stars glow on deep violet.
  xinglan: {
    paper: ["#f5f3fb", "#e3e0f2"],
    paperDark: ["rgba(13,13,34,0.95)", "rgba(7,8,22,0.96)"],
    glow: "radial-gradient(100% 40% at 50% 0%, rgba(79,61,143,0.09), transparent 70%)",
    glowDark: "radial-gradient(100% 45% at 50% 0%, rgba(185,170,240,0.14), transparent 70%), radial-gradient(60% 30% at 85% 70%, rgba(185,170,240,0.07), transparent 70%)",
    tile: 170,
    patternInk: "#4f3d8f",
    patternInkDark: "#d9d0ff",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.16 : 0.1, 0.7)}><path d='M24 40 L52 28 L78 46 L96 30 L120 52'/></g><g fill='${ink}' fill-opacity='${night ? 0.55 : 0.22}'>${dot(24, 40, 1.6)}${dot(52, 28, 1.3)}${dot(78, 46, 1.8)}${dot(96, 30, 1.2)}${dot(120, 52, 1.5)}${dot(150, 110, 0.9)}${dot(40, 130, 1.1)}${dot(100, 150, 0.8)}${dot(140, 20, 0.8)}${dot(10, 92, 0.7)}${dot(70, 100, 0.7)}${g(130, 130, STAR4, 0.9)}${g(30, 100, STAR4, 0.6)}</g>`,
    corner: `${BRACKET}<g fill='currentColor'>${g(20, 20, STAR4, 1.5)}${dot(40, 14, 1.4)}${dot(56, 22, 1.1)}${dot(70, 12, 1.3)}${dot(14, 42, 1.3)}${dot(24, 58, 1.1)}${dot(12, 70, 1.2)}</g><path d='M28 18 L40 14 L56 22 L70 12 M18 28 L14 42 L24 58 L12 70' stroke-width='0.6'/><path d='M50 46 L36 36 M54 44 L42 36' stroke-width='0.6' opacity='0.7'/>`,
    divider: `<path d='M18 14 H100 M140 14 H222' stroke-width='0.6' stroke-dasharray='1 5'/><g fill='currentColor'>${g(120, 14, STAR4, 1.6)}${g(96, 14, STAR4, 0.7)}${g(144, 14, STAR4, 0.7)}${dot(70, 14, 1.3)}${dot(170, 14, 1.3)}${dot(44, 14, 1)}${dot(196, 14, 1)}${dot(18, 14, 0.8)}${dot(222, 14, 0.8)}</g>`,
    cap: "round",
  },
  // The Crimson Eclipse: the moon eaten and returned; by night, a red corona on blood-dark paper.
  chiyue: {
    paper: ["#f9efef", "#ecd8da"],
    paperDark: ["rgba(28,9,13,0.95)", "rgba(17,5,8,0.96)"],
    glow: "radial-gradient(80% 35% at 50% 0%, rgba(138,21,48,0.1), transparent 70%)",
    glowDark: "radial-gradient(60% 30% at 50% 0%, rgba(240,138,158,0.16), transparent 70%), radial-gradient(100% 30% at 50% 100%, rgba(240,100,120,0.08), transparent 70%)",
    tile: 150,
    patternInk: "#8a1530",
    patternInkDark: "#f08a9e",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.15 : 0.11, 0.9)}><circle cx='40' cy='40' r='10'/>${Array.from({ length: 12 }, (_, i) => `<path d='M40 26 V22' transform='rotate(${i * 30} 40 40)'/>`).join("")}</g><g fill='${ink}' fill-opacity='${night ? 0.2 : 0.1}'><circle cx='43' cy='38' r='9'/>${g(112, 104, CRESCENT, 0.9, 20)}${g(60, 124, CRESCENT, 0.55, -40)}${g(124, 36, CRESCENT, 0.45, 70)}</g>`,
    corner: `${BRACKET}<circle cx='22' cy='22' r='11' stroke-width='1.2'/><circle cx='25' cy='20' r='9' fill='currentColor' fill-opacity='0.35' stroke='none'/>${Array.from({ length: 16 }, (_, i) => `<path d='M22 ${i % 2 ? 8 : 6} V9' transform='rotate(${i * 22.5} 22 22)'/>`).join("")}<path d='M40 9 C50 5 56 13 66 9 L76 7 M48 7 l1 -4 M60 11 l2 3'/><path d='M9 40 C5 50 13 56 9 66 L7 76 M7 48 l-4 1 M11 60 l3 2'/>`,
    divider: `${arms(18)}<g fill='currentColor' fill-opacity='0.55'>${g(66, 14, CRESCENT, 0.6, 180)}${g(174, 14, CRESCENT, 0.6)}</g><circle cx='92' cy='14' r='4.5'/><circle cx='148' cy='14' r='4.5'/><circle cx='120' cy='14' r='8' stroke-width='1.2'/><circle cx='123' cy='13' r='6.5' fill='currentColor' fill-opacity='0.4' stroke='none'/>`,
    cap: "round",
  },
  // The Chronicle: the Sovereign's annals. By day, imperial parchment with a sea-wave hem; by night, black lacquer
  // and gold leaf.
  chronicle: {
    paper: ["#fbf5e3", "#efe1c2"],
    paperDark: ["rgba(16,13,9,0.95)", "rgba(10,8,6,0.97)"],
    glow: "linear-gradient(rgba(142,27,18,0.07), transparent 7%, transparent 93%, rgba(142,27,18,0.07))",
    glowDark: "linear-gradient(rgba(201,162,78,0.1), transparent 8%, transparent 92%, rgba(201,162,78,0.1)), radial-gradient(90% 35% at 50% 0%, rgba(201,162,78,0.1), transparent 70%)",
    tile: 120,
    patternInk: "#8e1b12",
    patternInkDark: "#d9b45e",
    pattern: (ink, night) =>
      `<g ${stroke(ink, night ? 0.12 : 0.08, 0.9)}><path d='M0 120 A20 20 0 0 1 40 120 A20 20 0 0 1 80 120 A20 20 0 0 1 120 120'/><path d='M8 120 A12 12 0 0 1 32 120 M48 120 A12 12 0 0 1 72 120 M88 120 A12 12 0 0 1 112 120'/><path d='M-20 60 A20 20 0 0 1 20 60 A20 20 0 0 1 60 60 A20 20 0 0 1 100 60 A20 20 0 0 1 140 60'/><path d='M-12 60 A12 12 0 0 1 12 60 M28 60 A12 12 0 0 1 52 60 M68 60 A12 12 0 0 1 92 60 M108 60 A12 12 0 0 1 132 60'/></g>`,
    corner: `${BRACKET}${g(22, 22, FRET, 0.9)}${g(50, 22, CLOUD, 0.5)}${g(22, 50, CLOUD, 0.5, 90)}<path d='M66 8 H76 M8 66 V76'/>`,
    divider: `${arms(20)}<path d='M120 4 L130 14 L120 24 L110 14Z' stroke-width='1.1'/><path d='M120 9 L125 14 L120 19 L115 14Z' fill='currentColor' fill-opacity='0.5' stroke='none'/><path d='M60 10 L64 14 L60 18 L56 14Z M180 10 L184 14 L180 18 L176 14Z'/>`,
    cap: "double",
  },
};

export const bookThemeFor = (id?: string): PageTheme | undefined => (id ? BOOK_THEMES[id] : undefined);

const PLUM = [0, 72, 144, 216, 288].map((a) => `<circle cx='0' cy='-5' r='4' transform='rotate(${a})'/>`).join("") + "<circle r='1.6'/>";
const MAPLE = "<path d='M0 10 V2 M0 2 L-9 -2 L-5 -4 L-8 -9 L-3 -7 L0 -13 L3 -7 L8 -9 L5 -4 L9 -2 Z'/>";
const PAD = "<path d='M0 0 m-11 0 a11 7 0 1 0 22 0 a11 7 0 1 0 -22 0 M0 0 L9 -3'/>";

/**
 * The seasons' pages (game/seasons.ts): the Lantern Festival and Season's Eve wear the season, in her ink, for every
 * companion without a theme of her own (a realm maiden keeps hers). Snow and plum, blossom and rain, lotus and
 * fireflies, maple and the harvest moon.
 */
export const SEASON_THEMES: Record<"winter" | "spring" | "summer" | "autumn", PageTheme> = {
  winter: {
    paper: ["#f4f6f9", "#e2e8ef"],
    paperDark: ["rgba(14,20,30,0.95)", "rgba(9,13,21,0.96)"],
    glow: "radial-gradient(120% 40% at 50% 0%, rgba(70,100,150,0.12), transparent 70%)",
    glowDark: "radial-gradient(120% 45% at 50% 0%, rgba(190,215,250,0.12), transparent 70%)",
    tile: 120,
    patternInk: "#3e5a82",
    patternInkDark: "#cfe0f7",
    pattern: (ink, night) => `<g ${stroke(ink, night ? 0.16 : 0.12)}>${g(30, 30, SNOW, 0.8)}${g(92, 84, SNOW, 0.55)}${g(70, 20, SNOW, 0.35)}${g(18, 98, SNOW, 0.4)}</g><g fill='${ink}' fill-opacity='${night ? 0.3 : 0.12}'>${dot(52, 60, 1.2)}${dot(108, 30, 1)}${dot(40, 112, 0.9)}</g>`,
    corner: `${BRACKET}${g(24, 24, SNOW, 1)}<path d='M40 9 C48 6 54 12 62 9 L76 7'/><path d='M9 40 C6 48 12 54 9 62 L7 76'/>${g(54, 22, PLUM, 0.6)}${g(22, 54, PLUM, 0.5)}`,
    divider: `${arms(26)}${g(120, 14, SNOW, 0.9)}${g(88, 14, PLUM, 0.45)}${g(152, 14, PLUM, 0.45)}`,
    cap: "round",
  },
  spring: {
    paper: ["#fbf5f4", "#f1e1e3"],
    paperDark: ["rgba(30,16,22,0.95)", "rgba(20,10,15,0.96)"],
    glow: "radial-gradient(120% 40% at 50% 0%, rgba(190,80,120,0.1), transparent 70%)",
    glowDark: "radial-gradient(120% 45% at 50% 0%, rgba(245,170,200,0.12), transparent 70%)",
    tile: 130,
    patternInk: "#a2466b",
    patternInkDark: "#f4b3ca",
    pattern: (ink, night) => `<g ${stroke(ink, night ? 0.16 : 0.12)}>${g(34, 36, PLUM, 1.3)}${g(100, 98, PLUM, 1)}<path d='M0 70 C30 64 50 78 80 70 S110 62 130 70'/><path d='M84 20 l-4 10 M110 50 l-4 10 M20 110 l-4 10'/></g>`,
    corner: `${BRACKET}<path d='M14 14 C26 22 34 30 44 46'/>${g(24, 22, PLUM, 1.1)}${g(40, 38, PLUM, 0.8)}${g(56, 16, PLUM, 0.6)}${g(16, 56, PLUM, 0.6)}`,
    divider: `${arms(26)}<path d='M96 14 C106 8 114 20 124 14 C130 10 136 12 144 14' stroke-width='0.8'/>${g(120, 14, PLUM, 1)}${g(98, 12, PLUM, 0.5)}${g(142, 16, PLUM, 0.5)}`,
    cap: "tint",
  },
  summer: {
    paper: ["#f6f8ef", "#e6ecd9"],
    paperDark: ["rgba(14,26,20,0.95)", "rgba(8,18,13,0.96)"],
    glow: "radial-gradient(120% 40% at 50% 100%, rgba(60,120,80,0.12), transparent 70%)",
    glowDark: "radial-gradient(110% 40% at 50% 100%, rgba(230,236,140,0.12), transparent 70%)",
    tile: 140,
    patternInk: "#2f6b4a",
    patternInkDark: "#e6ec8c",
    pattern: (ink, night) => `<g ${stroke(ink, night ? 0.15 : 0.12)}>${g(36, 50, LOTUS, 0.9)}${g(104, 110, PAD, 1)}${g(110, 40, PAD, 0.7)}<path d='M0 128 C30 122 50 134 80 128 S120 122 140 128'/></g><g fill='${ink}' fill-opacity='${night ? 0.45 : 0.14}'>${dot(70, 24, 1.4)}${dot(20, 100, 1.1)}${dot(124, 74, 1.3)}${dot(64, 92, 1)}</g>`,
    corner: `${BRACKET}${g(26, 30, LOTUS, 0.9, -45)}${g(52, 18, PAD, 0.6)}${g(18, 54, PAD, 0.6, 90)}`,
    divider: `${arms(26)}${g(120, 20, LOTUS, 0.8)}${g(92, 16, PAD, 0.5)}${g(148, 16, PAD, 0.5)}`,
    cap: "square",
  },
  autumn: {
    paper: ["#fbf3e6", "#f0dfc4"],
    paperDark: ["rgba(30,18,10,0.95)", "rgba(20,12,6,0.96)"],
    glow: "radial-gradient(120% 40% at 50% 0%, rgba(170,80,20,0.12), transparent 70%)",
    glowDark: "radial-gradient(120% 45% at 50% 0%, rgba(240,170,90,0.14), transparent 70%)",
    tile: 130,
    patternInk: "#9a4a16",
    patternInkDark: "#f0b066",
    pattern: (ink, night) => `<g ${stroke(ink, night ? 0.15 : 0.12)}>${g(34, 40, MAPLE, 1.4, -20)}${g(100, 100, MAPLE, 1.1, 30)}${g(98, 30, LEAF, 0.7, 40)}${g(20, 104, LEAF, 0.6, -30)}</g><g fill='${ink}' fill-opacity='${night ? 0.2 : 0.08}'><circle cx='104' cy='34' r='9'/></g>`,
    corner: `${BRACKET}${g(24, 26, MAPLE, 1.4, -45)}${g(52, 16, LEAF, 0.7, 10)}${g(16, 52, LEAF, 0.7, 80)}`,
    divider: `${arms(26)}${g(120, 15, MAPLE, 1)}${g(92, 14, LEAF, 0.5, 180)}${g(148, 14, LEAF, 0.5)}`,
    cap: "double",
  },
};


const MOON = "<path d='M4 -9 A10 10 0 1 0 4 9 A8 8 0 1 1 4 -9 Z'/>";
/**
 * Her Unwritten night's page (game/unwrittenNights.ts), for every woman without a theme of her own, in her own ink:
 * a crescent moon and plum blossom on rose paper by day, candlelight on wine-dark silk by night.
 */
export const NIGHT_THEME: PageTheme = {
  paper: ["#faf3f2", "#efdfe1"],
  paperDark: ["rgba(26,12,20,0.95)", "rgba(16,8,14,0.96)"],
  glow: "radial-gradient(120% 40% at 50% 0%, rgba(150,60,90,0.12), transparent 70%)",
  glowDark: "radial-gradient(120% 45% at 50% 0%, rgba(240,160,120,0.14), transparent 70%)",
  tile: 130,
  patternInk: "#8a3150",
  patternInkDark: "#f0b4a0",
  pattern: (ink, night) => `<g ${stroke(ink, night ? 0.16 : 0.12)}>${g(32, 34, MOON, 1.1)}${g(98, 96, PLUM, 1)}${g(104, 30, PLUM, 0.6)}${g(24, 104, PLUM, 0.55)}</g><g fill='${ink}' fill-opacity='${night ? 0.35 : 0.12}'>${dot(64, 64, 1.2)}${dot(116, 68, 1)}${dot(60, 118, 0.9)}</g>`,
  corner: `${BRACKET}${g(24, 24, MOON, 1)}${g(50, 18, PLUM, 0.6)}${g(18, 50, PLUM, 0.6)}`,
  divider: `${arms(26)}${g(120, 14, MOON, 0.8)}${g(96, 14, PLUM, 0.45)}${g(144, 14, PLUM, 0.45)}`,
  cap: "tint",
};

const svgUrl = (size: number, inner: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'>${inner}</svg>`)}")`;

const styleCache = new Map<PageTheme, React.CSSProperties>();
/** The page's paper (index.css .book-themed reads these): set on the book's FullScreenPage. */
export function themeStyle(t: PageTheme): React.CSSProperties {
  let s = styleCache.get(t);
  if (!s) {
    s = {
      "--bk-pattern": svgUrl(t.tile, t.pattern(t.patternInk, false)),
      "--bk-pattern-dark": svgUrl(t.tile, t.pattern(t.patternInkDark, true)),
      "--bk-tile": `${t.tile}px`,
      "--bk-glow": t.glow,
      "--bk-glow-dark": t.glowDark,
      "--bk-paper-a": t.paper[0],
      "--bk-paper-b": t.paper[1],
      "--bk-dark-a": t.paperDark[0],
      "--bk-dark-b": t.paperDark[1],
    } as React.CSSProperties;
    styleCache.set(t, s);
  }
  return s;
}

/**
 * A painted page, when Gemini has made one (art/gemini/bookpages/<book id>, and <book id>_dark for the night):
 * it lies under a veil of the theme's paper in place of the drawn pattern (index.css .bk-painted). Set its
 * class and style on the book's page beside themeStyle's.
 */
export function pageArt(bookId: string): { className: string; style: React.CSSProperties } {
  // The night painting by night when there is one, else the day's (lighter under the night veil, which is fine).
  const day = artFor("bookpages", bookId, "mid");
  const night = artFor("bookpages", `${bookId}_dark`, "mid") ?? day;
  return {
    className: `${day ? " bk-painted" : ""}${night ? " bk-painted-dark" : ""}`,
    style: { ...(day ? { "--bk-art": `url("${day}")` } : {}), ...(night ? { "--bk-art-dark": `url("${night}")` } : {}) } as React.CSSProperties,
  };
}

/** The class that sets a chapter's first letter in the theme's way (index.css .bk-cap-*). */
export const capClass = (t?: PageTheme) => (t ? `bk-cap-${t.cap}` : "");

const SVG_INK = "fill='none' stroke='currentColor' stroke-width='0.9' stroke-linecap='round' stroke-linejoin='round'";

/** The page's frame: a ruled border and the theme's flourish in each corner (mirrored, so it always faces inward).
 *  Passed to FullScreenPage as its `frame`: the text scrolls inside it (index.css .page-framed-body). */
/** Her frame and corner flourishes. `small` for a short card (a court card, a note): 28 px corners, so its words, set
 * 32 px in (`.court-card`), clear them. */
export const ThemeFrame: React.FC<{ theme: PageTheme; small?: boolean }> = ({ theme, small }) => (
  <div aria-hidden className={`pointer-events-none absolute text-[color:var(--book-ink)] ${small ? "inset-1" : "inset-1.5"}`}>
    <div className="book-frame absolute inset-0" />
    {["left-0 top-0", "right-0 top-0 -scale-x-100", "bottom-0 left-0 -scale-y-100", "bottom-0 right-0 -scale-100"].map((pos, i) => (
      <svg key={pos} viewBox="0 0 80 80" className={`bk-corner absolute opacity-75 ${small ? "h-7 w-7" : "h-11 w-11"} ${pos}`} dangerouslySetInnerHTML={{ __html: `<g ${SVG_INK}>${theme.corners?.[i] ?? theme.corner}</g>` }} />
    ))}
  </div>
);

/** The theme's divider between parts, chapters and passages. */
export const ThemeDivider: React.FC<{ theme: PageTheme; className?: string; small?: boolean }> = ({ theme, className = "", small }) => (
  <div aria-hidden className={`flex justify-center text-[color:var(--book-ink)] ${className}`}>
    <svg viewBox="0 0 240 28" className={`bk-divider ${small ? "h-5 w-44 opacity-70" : "h-7 w-60 opacity-85"}`} dangerouslySetInnerHTML={{ __html: `<g ${SVG_INK}>${theme.divider}</g>` }} />
  </div>
);

/**
 * A painting made for a book alone (data/bookArt): its title, the painting as tall as the screen allows (9:16,
 * a phone screen of its own), and a line beneath. It waits to be tapped (ArtReveal): seen whole, it is kept in the Gallery.
 */
export const BookPainting: React.FC<{ url: string; title: string; caption: string; plateNo?: number }> = ({ url, title, caption, plateNo }) => (
  <figure className="book-painting my-10">
    <p className="bk-plate-no !mt-0">{plateNo ? `Plate ${romanNumeral(plateNo)} · ${title}` : title}</p>
    {/* Printed with the book (bookPages.css): square, a double rule in the book's ink on a mat of paper. */}
    <div className="bk-print-frame mx-auto mt-2.5 aspect-[9/16]" style={{ width: "min(100%, calc((100dvh - 160px) * 9 / 16))" }}>
      <ArtReveal full={url} label={title} className="h-full w-full">
        <DaoImg src={url} alt={title} loading="lazy" className="h-full w-full object-cover" />
      </ArtReveal>
    </div>
    <figcaption className="mx-auto mt-2.5 max-w-xs text-center text-[13.5px] italic leading-relaxed text-ink-2">{caption}</figcaption>
  </figure>
);

/**
 * Several pages married into one (the Concord's couples, baths and trios, components/concord): the paper runs from
 * the first's colour at the head to the last's at the foot under both their glows; the pattern is woven, each one's
 * tile in its own ink set in a chequer; the corners go round the members (a pair crosswise: hers top left and bottom
 * right, hers the other two); the divider is cut in equal parts, each her own, so the emblems meet at the seam.
 * Corner and divider inks come from `--cc-ink-<i>` (each member's ink, day or night: concord.css .cc-blend).
 */
const blendCache = new Map<string, PageTheme>();
export function blendThemes(themes: PageTheme[]): PageTheme {
  const key = themes.map((t) => Object.keys(BOOK_THEMES).find((k) => BOOK_THEMES[k] === t) ?? "?").join("+");
  const cached = blendCache.get(key);
  if (cached) return cached;
  const n = themes.length;
  const inked = (i: number, inner: string) => `<g style='color:var(--cc-ink-${i});stroke:var(--cc-ink-${i})'>${inner}</g>`;
  const T = Math.max(...themes.map((t) => t.tile));
  // A chequer of n x n cells (a Latin square), each cell one member's tile scaled to the cell.
  const weave = (night: boolean) =>
    Array.from({ length: n * n }, (_, c) => {
      const row = Math.floor(c / n);
      const col = c % n;
      const t = themes[(row + col) % n];
      return `<svg x='${col * T}' y='${row * T}' width='${T}' height='${T}' viewBox='0 0 ${t.tile} ${t.tile}'>${t.pattern(night ? t.patternInkDark : t.patternInk, night)}</svg>`;
    }).join("");
  const seg = 240 / n;
  const blended: PageTheme = {
    paper: [themes[0].paper[0], themes[n - 1].paper[1]],
    paperDark: [themes[0].paperDark[0], themes[n - 1].paperDark[1]],
    glow: themes.map((t) => t.glow).join(", "),
    glowDark: themes.map((t) => t.glowDark).join(", "),
    tile: T * n,
    pattern: (_ink, night) => weave(night),
    patternInk: themes[0].patternInk,
    patternInkDark: themes[0].patternInkDark,
    corner: inked(0, themes[0].corner),
    corners: (n === 2 ? [0, 1, 1, 0] : [0, 1, 2, 0]).map((i) => inked(i % n, themes[i % n].corner)) as [string, string, string, string],
    divider: themes
      .map((t, i) => inked(i, `<svg x='${i * seg}' y='0' width='${seg}' height='28' viewBox='${i * seg} 0 ${seg} 28'>${t.divider}</svg>`))
      .join(""),
    cap: themes[0].cap,
  };
  blendCache.set(key, blended);
  return blended;
}

