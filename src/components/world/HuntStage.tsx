// The hunt, drawn: you (and the companion hunting with you) face your quarry on a strip of the
// region's painting. You lean back, lunge and strike on your real swing rhythm; the creature
// flashes, is knocked back and answers on its own rhythm; damage numbers pop (crits in gold with
// a small shake). When it dies it flushes dark red, topples and thins into ink smoke, you walk
// on while the backdrop pans, and the next one steps in.
//
// The parent re-renders about once a second, so nothing here re-renders per frame: the phase
// loops are CSS (huntStage.css) and every swing runs on the Web Animations API against refs,
// transform and opacity only. Creature art comes from src/art/gemini/creatures/<id>.webp; until
// it exists, an ink seal stands in.

import { creatureFacesRight, groveCreatureArt } from "../../data/groveCreatures";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatNum } from "../../utils/formatNum";
import type { CombatStyle, MonsterDef } from "../../types/martial";
import { artFor } from "../../data/artRegistry";
import inkMountains from "../../art/ink-mountains.webp";
import { Seal, cx } from "../ui";
import { StrikeFx } from "./StrikeFx";
import { SceneWeather } from "./SceneWeather";
import "./huntStage.css";

export const KIND_GLYPH: Record<MonsterDef["kind"], string> = {
  beast: "獸",
  spirit: "靈",
  construct: "傀",
  cultivator: "修",
  demon: "魔",
  undead: "屍",
  dragon: "龍",
  celestial: "仙",
};

/** A creature's portrait: drop-in art, or its kind glyph as an ink seal. */
export const CreatureArt: React.FC<{ monster: MonsterDef; size: number; className?: string; tone?: "ink" | "vermilion" | "gold" | "jade" | "muted" }> = ({
  monster,
  size,
  className,
  tone = "ink",
}) => {
  // A grove's beast (an idle grove hunt) borrows its painted creature (data/groveCreatures.ts).
  const src = artFor("creatures", monster.id, size <= 64) ?? groveCreatureArt(monster.id, size <= 64);
  return src ? (
    <img decoding="async" src={src} alt="" aria-hidden="true" width={size} height={size} className={cx("shrink-0 object-contain", className)} style={{ width: size, height: size }} />
  ) : (
    <Seal glyph={KIND_GLYPH[monster.kind]} tone={tone} size={size} className={className} />
  );
};

/**
 * Most creatures have no painting yet. Rather than a seal tile, the scene shows an ink silhouette
 * of a painted creature of the same kind (picked steadily by id), so it reads as a shape in the
 * mist; the creature's own painting replaces it the moment it exists.
 */
const STAND_IN: Record<MonsterDef["kind"], string[]> = {
  beast: ["bamboo_hollows_ironclaw_fox", "frostveil_steppe_white_calamity", "ironback_ravine_mountain_splitter", "misty_thickets_shrine_lion", "misty_thickets_antler_king", "cloud_sea_hound_lord"],
  spirit: ["bamboo_hollows_mistweaver_moth", "bamboo_hollows_withered_shade", "abyss_underways_nine_mirror_vixen", "cloud_sea_taixu"],
  cultivator: ["bamboo_hollows_ruin_scavenger", "relic_ruins_exiled_genius_echo", "frostveil_steppe_frozen_bannerman", "ashen_wastes_blood_trial_revenant"],
  construct: ["coldiron_caverns_frost_golem", "starfall_ruins_mandate_orrery", "ashen_wastes_unburied_marshal"],
  undead: ["ironback_ravine_gravecrag_ghoul", "bamboo_hollows_withered_shade", "ashen_wastes_unburied_marshal", "relic_ruins_three_crowned_revenant"],
  dragon: ["starfall_ruins_stardrake", "wyrm_trench_huoluan", "coldiron_caverns_old_silt_coil", "wyrm_trench_ashwing_matriarch"],
  demon: ["abyss_underways_yinsi", "lotus_marshes_nine_petal_lotus", "lotus_marshes_crow_mother", "ashen_wastes_blood_trial_revenant"],
  celestial: ["roc_peaks_tribunal_skyrider", "unwritten_edge_proofreader", "unwritten_edge_last_correction", "roc_peaks_kunlei"],
};
const hashId = (id: string) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
/** A silhouette for a creature without its own painting (or undefined when none of its kind is painted). */
export function creatureStandIn(monster: MonsterDef): string | undefined {
  const pool = (STAND_IN[monster.kind] ?? []).map((id) => artFor("creatures", id)).filter((x): x is string => !!x);
  return pool.length ? pool[hashId(monster.id) % pool.length] : undefined;
}

export type HuntPerk = "strike" | "crit" | "guard" | "weaken" | "mend" | "leech" | "haste" | "spoils" | "insight" | "provision" | "bane" | "style";

export interface HuntStageProps {
  monster: MonsterDef;
  /** A square portrait (shown as a standee) until a cut-out figure exists. */
  heroPortrait?: string;
  /** Cut-out figures (transparent PNG/WebP): `strike` is shown at the moment of the hit, `walk` while you walk on,
   *  `hurt` for a moment when the creature's blow lands. */
  heroFigure?: { ready: string; strike?: string; walk?: string; hurt?: string };
  /** Your swing interval and the creature's, in ms. */
  heroMs: number;
  foeMs: number;
  /** Share of the current fight done (0..1): the creature's health is 1 - fightDone. */
  fightDone: number;
  /** Average damage per swing you deal, and per swing you take. */
  hit: number;
  foeHit: number;
  className?: string;
  /** Your fighting style: shapes the strike. */
  combatStyle?: CombatStyle;
  /** ms into the current cycle: fighting is [0, fightMs), walking on is [fightMs, fightMs + respawnMs). */
  progressMs?: number;
  fightMs?: number;
  respawnMs?: number;
  /** Total kills of this creature: when it goes up, the creature just died. */
  kills?: number;
  /** Your crit chance (0..1): that share of hits shows as crits. */
  crit?: number;
  /** Your health now (shown on the scene, top left); `low` turns the bar red. */
  heroHp?: { value: number; max: number; low?: boolean };
  /** The creature's full health (its number shows by its bar, as yours does). */
  foeHp?: number;
  /** The region (its weather drifts through the scene). */
  region?: string;
  /** The region painting (16:9) behind the scene; ink mountains when missing. */
  backdrop?: string;
  /** The plaque while the next creature is on its way (default “Walking on…”; a grove: when its alpha returns). */
  walkCaption?: string;
  /** The companion hunting with you, if any (acts on its first perk). */
  companion?: {
    name: string;
    portrait?: string;
    figure?: string;
    perks: HuntPerk[];
  };
}

type Phase = "fight" | "dying" | "walk" | "enter";
interface Scene {
  phase: Phase;
  /** The walk follows a death on screen (so the body keeps fading instead of vanishing). */
  died: boolean;
}

/** When the walk starts after a death, and how long the next creature takes to step in. */
const WALK_AT = 650;
const ENTER_MS = 720;
const DEFAULT_RESPAWN = 2500;

const STYLE_COLOR: Record<CombatStyle, string> = { blade: "#a9e3cc", flyingsword: "#5fd0c4", spellcraft: "#2fae86" };
const CRIT_COLOR = "#d9a53c";
const ALLY_COLOR = "#5cc79c";

/** A tileable strip of ink grass and pebbles for the near ground (160 × 26). */
const TUFTS = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='26' viewBox='0 0 160 26'><g fill='none' stroke='#1b1714' stroke-linecap='round'><path d='M8 26 C9 19 7 15 4 12' stroke-width='1.4'/><path d='M10 26 C11 20 13 16 17 13' stroke-width='1.2'/><path d='M12 26 C12 21 11 18 10 16' stroke-width='1'/><path d='M70 26 C71 21 69 18 67 16' stroke-width='1.2'/><path d='M72 26 C73 20 76 17 79 15' stroke-width='1'/><path d='M118 26 C118 18 115 13 111 10' stroke-width='1.5'/><path d='M120 26 C121 19 124 14 129 11' stroke-width='1.3'/><path d='M122 26 C122 21 123 18 125 16' stroke-width='1'/><path d='M116 26 C115 22 113 20 110 19' stroke-width='1'/></g><g fill='#1b1714'><ellipse cx='42' cy='24.5' rx='6' ry='2.2' opacity='.55'/><ellipse cx='48' cy='25' rx='3' ry='1.5' opacity='.45'/><ellipse cx='97' cy='25' rx='4' ry='1.6' opacity='.5'/><ellipse cx='148' cy='24.8' rx='5' ry='1.9' opacity='.45'/></g></svg>`
)}")`;

/** Smoke puffs and embers for a death (position in % of the creature box, drift in px). */
const SMOKE = [
  { x: 22, y: 8, s: 56, dx: -18, dy: -24, d: 540 },
  { x: 40, y: 14, s: 66, dx: -4, dy: -34, d: 590 },
  { x: 58, y: 10, s: 60, dx: 12, dy: -30, d: 640 },
  { x: 76, y: 6, s: 50, dx: 24, dy: -20, d: 700 },
  { x: 48, y: 26, s: 46, dx: 2, dy: -42, d: 760 },
  { x: 30, y: 22, s: 40, dx: -14, dy: -38, d: 820 },
];
const EMBERS = [
  { x: 40, y: 22, dx: -10, dy: -52, d: 600 },
  { x: 55, y: 16, dx: 6, dy: -62, d: 660 },
  { x: 62, y: 28, dx: 16, dy: -46, d: 700 },
  { x: 48, y: 12, dx: -18, dy: -40, d: 760 },
  { x: 70, y: 18, dx: 22, dy: -58, d: 820 },
  { x: 58, y: 8, dx: 2, dy: -70, d: 880 },
];
const DUST = [
  { x: 30, dx: -22, s: 30 },
  { x: 50, dx: 4, s: 36 },
  { x: 70, dx: 24, s: 28 },
];

/** The backdrop strip resting on tile i (0 painting, 1 mirrored, 2 painting again). */
const tileX = (i: number) => `translate3d(${(-i * 100) / 3}%, 0, 0)`;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const jitter = (v: number, spread = 0.14) => v * (1 - spread + Math.random() * spread * 2);
const fmtDmg = (v: number) => formatNum(Math.max(1, Math.round(v)));
const fmtHp = (v: number) => formatNum(Math.max(0, Math.ceil(v)));

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

/** The elements the swings animate (all set by ref; React never re-renders for a swing). */
interface Rig {
  world: HTMLDivElement | null;
  fx: HTMLDivElement | null;
  heroSlot: HTMLDivElement | null;
  heroAct: HTMLDivElement | null;
  heroReact: HTMLDivElement | null;
  heroTint: HTMLDivElement | null;
  heroReadyImg: HTMLImageElement | null;
  heroStrikeImg: HTMLImageElement | null;
  heroHurtImg: HTMLImageElement | null;
  shield: HTMLDivElement | null;
  compSlot: HTMLDivElement | null;
  compAct: HTMLDivElement | null;
  foeSlot: HTMLDivElement | null;
  foeAct: HTMLDivElement | null;
  foeReact: HTMLDivElement | null;
  foeWeaken: HTMLDivElement | null;
  foeWhite: HTMLDivElement | null;
  foeRed: HTMLDivElement | null;
  strike: HTMLDivElement | null;
  strikeCrit: HTMLDivElement | null;
  allyStrike: HTMLDivElement | null;
  missile: HTMLDivElement | null;
  missileCrit: HTMLDivElement | null;
  spark: HTMLDivElement | null;
  mark: HTMLDivElement | null;
  seal: HTMLDivElement | null;
  barFill: HTMLDivElement | null;
  barGhost: HTMLDivElement | null;
  barNum: HTMLSpanElement | null;
}

/** The latest props and a little shared state, read by the swing loops. */
interface Live {
  style: CombatStyle;
  heroMs: number;
  foeMs: number;
  hit: number;
  foeHit: number;
  crit: number;
  perk?: HuntPerk;
  reduced: boolean;
  /** A companion's mark is on the creature: the next hit is a crit. */
  marked: boolean;
  /** Creature health shown (0..1); falls with each hit (never between hits), refills when the next one steps in. */
  bar: number;
  /** The creature's full health, for the number by its bar. */
  foeMaxHp: number;
  /** Where the fight is (for the health bar between ticks). */
  sync: { done: number; at: number; perMs: number };
  /** Your swing runs until then (performance.now()): the hurt pose waits, so two poses never show at once. */
  swingUntil: number;
  /** The hurt pose's flash, cut short when you swing. */
  hurt: Animation[];
}

const NO_RIG: Rig = {
  world: null, fx: null, heroSlot: null, heroAct: null, heroReact: null, heroTint: null, heroReadyImg: null, heroStrikeImg: null, heroHurtImg: null, shield: null,
  compSlot: null, compAct: null, foeSlot: null, foeAct: null, foeReact: null, foeWeaken: null, foeWhite: null, foeRed: null,
  strike: null, strikeCrit: null, allyStrike: null, missile: null, missileCrit: null, spark: null, mark: null, seal: null,
  barFill: null, barGhost: null, barNum: null,
};

type Later = (ms: number, fn: () => void) => void;

/** How long a creature may stand at 0 while the fight goes on before the scene puts itself back in step. */
const WATCHDOG_MS = 2000;
/** How far the scene's walk may drift from the game's before it is re-timed. */
const RESYNC_MS = 3000;

/** Box of an element relative to the scene. */
function boxIn(el: HTMLElement | null, world: HTMLElement | null) {
  if (!el || !world) return { x: 0, y: 0, w: 0, h: 0 };
  const a = el.getBoundingClientRect();
  const b = world.getBoundingClientRect();
  return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
}

function play(el: Element | null, frames: Keyframe[], opts: KeyframeAnimationOptions): Animation | null {
  if (!el || typeof (el as HTMLElement).animate !== "function") return null;
  return (el as HTMLElement).animate(frames, opts);
}

/** Show the creature's health (0..1) on the bar: the fill drops at once, the pale ghost follows. */
function setBar(rig: Rig, live: Live, v: number, instant = false) {
  live.bar = clamp(v, 0, 1);
  for (const el of [rig.barFill, rig.barGhost]) {
    if (!el) continue;
    if (instant) el.style.transition = "none";
    el.style.transform = `scaleX(${live.bar})`;
    if (instant) {
      void el.offsetWidth;
      el.style.transition = "";
    }
  }
  if (rig.barNum) rig.barNum.textContent = live.foeMaxHp > 0 ? fmtHp(live.bar * live.foeMaxHp) : "";
  // For the combat scene check (scripts/combat-scene-check.ts): the creature's health as shown.
  rig.world?.setAttribute("data-foe", live.bar.toFixed(3));
}

/** Where the fight should be now (0..1 done), carried forward from the last tick for at most ~1 s. */
function doneNow(live: Live): number {
  const { done, at, perMs } = live.sync;
  return clamp(done + Math.min(1100, performance.now() - at) * perMs, 0, 1);
}

function popNumber(rig: Rig, live: Live, x: number, y: number, text: string, kind: "hit" | "crit" | "foe" | "ally") {
  const fx = rig.fx;
  if (!fx || (typeof document !== "undefined" && document.hidden)) return;
  while (fx.childElementCount > 16) fx.firstElementChild?.remove();
  const el = document.createElement("span");
  el.className = `hs-num hs-num-${kind}`;
  el.textContent = text;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  fx.appendChild(el);
  const big = kind === "crit";
  const dx = (Math.random() - 0.5) * 18;
  const rise = kind === "foe" || kind === "ally" ? 20 : 28;
  const a = live.reduced
    ? el.animate([{ opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.65 }, { opacity: 0 }], { duration: 900 })
    : el.animate(
        [
          { opacity: 0, transform: "translate3d(0, 6px, 0) scale(0.35)" },
          { opacity: 1, transform: `translate3d(0, 0, 0) scale(${big ? 1.5 : 1.22})`, offset: 0.09, easing: "ease-out" },
          { opacity: 1, transform: "translate3d(0, -2px, 0) scale(1)", offset: 0.2, easing: "ease-out" },
          { opacity: 1, transform: `translate3d(${dx}px, ${-rise}px, 0) scale(1)`, offset: 0.72, easing: "ease-in" },
          { opacity: 0, transform: `translate3d(${dx * 1.3}px, ${-rise - 12}px, 0) scale(0.95)` },
        ],
        { duration: big ? 1150 : 920 }
      );
  const done = () => el.remove();
  a.onfinish = done;
  a.oncancel = done;
}

/** Small drifting bits (healing motes, a glint) made on the fly and removed when done. */
function spawnBit(rig: Rig, className: string, x: number, y: number, frames: Keyframe[], opts: KeyframeAnimationOptions, html?: string) {
  const fx = rig.fx;
  if (!fx || (typeof document !== "undefined" && document.hidden)) return;
  const el = document.createElement("div");
  el.className = className;
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  if (html) el.innerHTML = html;
  fx.appendChild(el);
  const a = el.animate(frames, opts);
  const done = () => el.remove();
  a.onfinish = done;
  a.oncancel = done;
}

const GLINT_SVG = (c: string, size = 18) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 18 18"><path d="M9 0 L10.6 7.4 L18 9 L10.6 10.6 L9 18 L7.4 10.6 L0 9 L7.4 7.4 Z" fill="${c}"/><circle cx="9" cy="9" r="2" fill="#fffdf5"/></svg>`;

/** Your swing: lean back, a fast lunge, the strike at contact, a short hit-stop, recover. */
function heroSwing(rig: Rig, live: Live, later: Later, finisher = false) {
  const { style, reduced } = live;
  const s = finisher ? 0.55 : Math.min(1, (live.heroMs * 0.9) / 640);
  const t = (ms: number) => ms * s;
  const hero = boxIn(rig.heroSlot, rig.world);
  const foe = boxIn(rig.foeSlot, rig.world);
  const gap = foe.x + foe.w * 0.2 - (hero.x + hero.w);
  const crit = live.marked || Math.random() < live.crit;
  const antic = t(160);
  const lungeEnd = t(250);
  const contact = style === "blade" ? lungeEnd : t(style === "flyingsword" ? 350 : 330);
  const total = t(640);
  const stop = reduced ? 0 : 60;

  if (!reduced) {
    const reach = style === "blade" ? clamp(gap - 6, 18, 230) : style === "flyingsword" ? 14 : 10;
    const back = style === "blade" ? "translate3d(-10px, 1px, 0) rotate(-6deg)" : style === "flyingsword" ? "translate3d(-6px, 0, 0) rotate(-4deg)" : "translate3d(-4px, -3px, 0) scale(1.03)";
    const out = style === "spellcraft" ? `translate3d(${reach}px, -2px, 0) scale(1.06)` : `translate3d(${reach}px, -4px, 0) rotate(${style === "blade" ? 7 : 4}deg) scale(1.05)`;
    play(
      rig.heroAct,
      [
        { transform: "none", offset: 0, easing: "cubic-bezier(0.2, 0.8, 0.4, 1)" },
        { transform: back, offset: antic / total, easing: "cubic-bezier(0.4, 0, 0.9, 0.5)" },
        { transform: out, offset: lungeEnd / total },
        { transform: out, offset: Math.min(0.9, (Math.max(lungeEnd, contact) + stop) / total), easing: "cubic-bezier(0.3, 0.6, 0.3, 1)" },
        { transform: "none", offset: 1 },
      ],
      { duration: total }
    );
  }
  // The cut-out swaps to its striking pose around the hit.
  // One pose at a time: the ready stance gives way while the strike shows (a hurt pose still showing ends now).
  live.hurt.forEach((a) => a.cancel());
  live.hurt = [];
  live.swingUntil = performance.now() + total;
  if (rig.heroStrikeImg) {
    play(rig.heroStrikeImg, [{ opacity: 0 }, { opacity: 0, offset: 0.3 }, { opacity: 1, offset: 0.36 }, { opacity: 1, offset: 0.7 }, { opacity: 0, offset: 0.76 }], { duration: total });
    play(rig.heroReadyImg, [{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0, offset: 0.36 }, { opacity: 0, offset: 0.7 }, { opacity: 1, offset: 0.76 }], { duration: total });
  }

  // Ranged styles: the sword or qi bolt flies across the gap to land at contact.
  if (style !== "blade") {
    const missile = crit ? rig.missileCrit : rig.missile;
    const fromX = hero.x + hero.w * 0.85 - (foe.x + foe.w * 0.42);
    // Arrives at 82% of its run (exactly at contact), then passes through and fades.
    const fly = contact - t(200);
    play(
      missile,
      reduced
        ? [{ opacity: 0 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }]
        : [
            { opacity: 0, transform: `translate3d(${fromX}px, -6px, 0)` },
            { opacity: 1, transform: `translate3d(${fromX * 0.8}px, -5px, 0)`, offset: 0.15, easing: "cubic-bezier(0.4, 0, 1, 1)" },
            { opacity: 1, transform: "translate3d(0, 0, 0)", offset: 0.82, easing: "ease-out" },
            { opacity: 0, transform: `translate3d(${style === "flyingsword" ? 26 : 0}px, 0, 0) scale(${style === "flyingsword" ? "0.6, 1" : "1.4"})` },
          ],
      { duration: fly / 0.82, delay: t(200) }
    );
  }
  later(contact, () => impact(rig, live, crit, stop, finisher));
  return total;
}

/** The hit lands: strike effect, flash, knockback, number, maybe a crit shake. */
function impact(rig: Rig, live: Live, rolled: boolean, stop: number, finisher: boolean) {
  const { style, reduced } = live;
  // A companion's mark that landed while this swing was already under way still makes it a crit.
  const crit = rolled || live.marked;
  const fxEl = crit ? rig.strikeCrit : rig.strike;
  if (style === "blade") {
    play(
      fxEl,
      reduced
        ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }]
        : [
            { opacity: 0, transform: "rotate(-30deg) scale(0.5)" },
            { opacity: 1, transform: "rotate(-4deg) scale(1.08)", offset: 0.22 },
            { opacity: 1, transform: "rotate(2deg) scale(1.12)", offset: 0.45 },
            { opacity: 0, transform: "rotate(10deg) scale(1.22)" },
          ],
      { duration: 300, easing: "ease-out" }
    );
  } else if (style === "flyingsword") {
    play(
      fxEl,
      reduced
        ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }]
        : [
            { opacity: 0, transform: "translate3d(-18px, 0, 0) scale(0.7, 1)" },
            { opacity: 1, transform: "translate3d(4px, 0, 0) scale(1.15, 1.3)", offset: 0.25 },
            { opacity: 0, transform: "translate3d(30px, 0, 0) scale(0.5, 0.6)" },
          ],
      { duration: 260, easing: "ease-out" }
    );
  } else if (style === "spellcraft") {
    play(
      fxEl,
      reduced
        ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }]
        : [
            { opacity: 0, transform: "scale(0.3) rotate(0deg)" },
            { opacity: 1, transform: "scale(1.05) rotate(25deg)", offset: 0.28 },
            { opacity: 0, transform: "scale(1.5) rotate(55deg)" },
          ],
      { duration: 400, easing: "ease-out" }
    );
  }
  // A white spark at the point of contact (all styles).
  play(
    rig.spark,
    reduced ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }] : [{ opacity: 0, transform: "scale(0.3) rotate(0deg)" }, { opacity: 1, transform: "scale(1.25) rotate(20deg)", offset: 0.3 }, { opacity: 0, transform: "scale(0.8) rotate(45deg)" }],
    { duration: crit ? 260 : 200, easing: "ease-out" }
  );
  // Sparks thrown off the blow: short streaks that fly out along their own line.
  if (!reduced) {
    const at = boxIn(rig.foeSlot, rig.world);
    const n = crit ? 8 : 4;
    for (let i = 0; i < n; i++) {
      const a = -100 + ((i + Math.random()) / n) * 200;
      const d = (crit ? 46 : 30) + Math.random() * 26;
      spawnBit(
        rig,
        crit ? "hs-spark hs-spark-gold" : "hs-spark",
        at.x + at.w * 0.42,
        at.y + at.h * 0.46,
        [
          { opacity: 1, transform: `rotate(${a}deg) translateX(8px) scaleX(0.5)` },
          { opacity: 1, transform: `rotate(${a}deg) translateX(${d * 0.7}px) scaleX(1.2)`, offset: 0.45 },
          { opacity: 0, transform: `rotate(${a}deg) translateX(${d}px) scaleX(0.2)` },
        ],
        { duration: 300 + Math.random() * 120, easing: "cubic-bezier(0.15, 0.8, 0.4, 1)" }
      );
    }
  }
  // Flash white for the hit-stop, then a red pulse as it reels.
  play(rig.foeWhite, [{ opacity: 0.78 }, { opacity: 0.78, offset: 0.3 }, { opacity: 0 }], { duration: stop + 140 });
  play(rig.foeRed, [{ opacity: 0 }, { opacity: 0.5, offset: 0.3 }, { opacity: 0 }], { duration: 300, delay: stop });
  if (!reduced) {
    const k = finisher ? 24 : crit ? 20 : 11;
    play(
      rig.foeReact,
      [
        { transform: "none", easing: "cubic-bezier(0.1, 0.9, 0.3, 1)" },
        { transform: `translate3d(${k}px, -2px, 0) rotate(${k / 3}deg)`, offset: 0.22, easing: "ease-in-out" },
        { transform: "none" },
      ],
      { duration: crit ? 380 : 300, delay: stop }
    );
    if (crit) {
      play(
        rig.world,
        [
          { transform: "none" },
          { transform: "translate3d(-4px, 2px, 0)", offset: 0.15 },
          { transform: "translate3d(4px, -2px, 0)", offset: 0.35 },
          { transform: "translate3d(-3px, 1px, 0)", offset: 0.55 },
          { transform: "translate3d(2px, 0, 0)", offset: 0.75 },
          { transform: "none" },
        ],
        { duration: 220, delay: stop * 0.5 }
      );
    }
  }
  if (live.marked) {
    live.marked = false;
    play(rig.mark, [{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.8)" }], { duration: 260, fill: "forwards", easing: "ease-out" });
  }
  const foe = boxIn(rig.foeSlot, rig.world);
  const dmg = jitter(live.hit) * (crit ? 2 : 1);
  popNumber(rig, live, foe.x + foe.w * (0.38 + Math.random() * 0.2), foe.y + foe.h * 0.22, fmtDmg(dmg), crit ? "crit" : "hit");
  setBar(rig, live, finisher ? 0 : Math.min(live.bar, 1 - doneNow(live)));
}

/** The creature's swing: rears back, lunges at you; you flinch (or the jade guard takes it). */
function foeSwing(rig: Rig, live: Live, later: Later) {
  const { reduced } = live;
  const s = Math.min(1, (live.foeMs * 0.9) / 560);
  const t = (ms: number) => ms * s;
  const hero = boxIn(rig.heroSlot, rig.world);
  const foe = boxIn(rig.foeSlot, rig.world);
  const reach = clamp((foe.x + foe.w * 0.2 - (hero.x + hero.w)) * 0.5, 14, 90);
  const total = t(560);
  const contact = t(230);
  if (!reduced) {
    const out = `translate3d(${-reach}px, -3px, 0) rotate(-6deg) scale(1.04)`;
    play(
      rig.foeAct,
      [
        { transform: "none", easing: "ease-out" },
        { transform: "translate3d(9px, 0, 0) rotate(5deg)", offset: t(140) / total, easing: "cubic-bezier(0.5, 0, 0.9, 0.5)" },
        { transform: out, offset: contact / total },
        { transform: out, offset: t(280) / total, easing: "ease-in-out" },
        { transform: "none" },
      ],
      { duration: total }
    );
  }
  later(contact, () => {
    const guard = live.perk === "guard";
    if (!reduced) {
      play(
        rig.heroReact,
        [{ transform: "none" }, { transform: `translate3d(${guard ? -3 : -8}px, 1px, 0) rotate(${guard ? -1 : -4}deg)`, offset: 0.22 }, { transform: "none" }],
        { duration: 300, easing: "ease-out" }
      );
    }
    // Your hurt pose (figures/hero/hurt) for a moment, unless you are mid-swing; it stands in for the red flash.
    const hurtPose = !guard && rig.heroHurtImg && rig.heroReadyImg && performance.now() >= live.swingUntil;
    if (hurtPose) {
      const frames = (from: number, to: number) => [{ opacity: from }, { opacity: to, offset: 0.12 }, { opacity: to, offset: 0.78 }, { opacity: from }];
      live.hurt = [play(rig.heroHurtImg, frames(0, 1), { duration: 420 }), play(rig.heroReadyImg, frames(1, 0), { duration: 420 })].filter(
        (a): a is Animation => !!a
      );
    }
    if (guard) {
      play(
        rig.shield,
        [
          { opacity: 0, transform: "scale(0.7, 0.8)" },
          { opacity: 1, transform: "scale(1.06, 1.04)", offset: 0.2 },
          { opacity: 0.85, transform: "scale(1, 1)", offset: 0.6 },
          { opacity: 0, transform: "scale(1.1, 1.06)" },
        ],
        { duration: 560, easing: "ease-out" }
      );
    } else if (!hurtPose) {
      play(rig.heroTint, [{ opacity: 0 }, { opacity: 0.45, offset: 0.2 }, { opacity: 0 }], { duration: 300 });
    }
    const h = boxIn(rig.heroSlot, rig.world);
    popNumber(rig, live, h.x + h.w * (0.35 + Math.random() * 0.3), h.y + h.h * 0.32, `−${fmtDmg(jitter(live.foeHit))}`, "foe");
  });
}

/** The companion's turn, by its first perk. */
function allyAct(rig: Rig, live: Live, later: Later) {
  const perk = live.perk;
  if (!perk) return;
  const { reduced } = live;
  if (!reduced) {
    const hop = perk === "strike" ? "translate3d(16px, -3px, 0) rotate(5deg)" : "translate3d(5px, -5px, 0)";
    play(rig.compAct, [{ transform: "none" }, { transform: hop, offset: 0.35 }, { transform: "none" }], { duration: 440, easing: "ease-out" });
  }
  const foe = boxIn(rig.foeSlot, rig.world);
  const hero = boxIn(rig.heroSlot, rig.world);
  const comp = boxIn(rig.compSlot, rig.world);
  if (perk === "strike") {
    later(160, () => {
      play(
        rig.allyStrike,
        reduced ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 0 }] : [{ opacity: 0, transform: "rotate(30deg) scale(0.5)" }, { opacity: 1, transform: "rotate(6deg) scale(1)", offset: 0.25 }, { opacity: 0, transform: "rotate(-6deg) scale(1.15)" }],
        { duration: 260, easing: "ease-out" }
      );
      if (!reduced) play(rig.foeReact, [{ transform: "none" }, { transform: "translate3d(6px, 0, 0) rotate(2deg)", offset: 0.25 }, { transform: "none" }], { duration: 240 });
      play(rig.foeWhite, [{ opacity: 0.6 }, { opacity: 0 }], { duration: 140 });
      popNumber(rig, live, foe.x + foe.w * 0.62, foe.y + foe.h * 0.42, fmtDmg(jitter(live.hit * 0.3)), "ally");
      setBar(rig, live, Math.min(live.bar, 1 - doneNow(live)));
    });
  } else if (perk === "crit" || perk === "bane" || perk === "style") {
    // A gold mark on the creature; your next hit is a crit.
    later(180, () => {
      live.marked = true;
      play(rig.mark, reduced ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: "scale(2) rotate(-20deg)" }, { opacity: 1, transform: "scale(0.9) rotate(0deg)", offset: 0.7 }, { opacity: 1, transform: "scale(1)" }], {
        duration: 260,
        fill: "forwards",
        easing: "ease-out",
      });
    });
  } else if (perk === "weaken") {
    later(160, () => {
      play(
        rig.seal,
        reduced
          ? [{ opacity: 0 }, { opacity: 1, offset: 0.2 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }]
          : [
              { opacity: 0, transform: "translate3d(0, -30px, 0) scale(1.7)" },
              { opacity: 1, transform: "translate3d(0, 0, 0) scale(0.92)", offset: 0.2, easing: "ease-out" },
              { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)", offset: 0.3 },
              { opacity: 1, transform: "translate3d(0, 2px, 0) scale(1)", offset: 0.72 },
              { opacity: 0, transform: "translate3d(0, 2px, 0) scale(1.15)" },
            ],
        { duration: 1150 }
      );
      if (!reduced)
        play(
          rig.foeWeaken,
          [{ transform: "none" }, { transform: "scale(0.92, 0.9)", offset: 0.18, easing: "ease-in-out" }, { transform: "scale(0.94, 0.92)", offset: 0.8 }, { transform: "none" }],
          { duration: 1500, easing: "ease-out" }
        );
    });
  } else if (perk === "mend" || perk === "leech") {
    for (let i = 0; i < 8; i++) {
      const x = hero.x + hero.w * (0.1 + Math.random() * 0.8);
      const y = hero.y + hero.h * (0.55 + Math.random() * 0.35);
      spawnBit(
        rig,
        "hs-mote",
        x,
        y,
        reduced ? [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }] : [{ opacity: 0, transform: "translate3d(0, 0, 0) scale(0.6)" }, { opacity: 1, transform: "translate3d(0, -12px, 0) scale(1)", offset: 0.3 }, { opacity: 0, transform: `translate3d(${(Math.random() - 0.5) * 10}px, -40px, 0) scale(0.5)` }],
        { duration: 1000, delay: 120 + i * 90, easing: "ease-out", fill: "backwards" }
      );
    }
  } else {
    // spoils, provision (gold) · insight, haste, guard (jade): a small glint.
    const gold = perk === "spoils" || perk === "provision";
    const x = (perk === "guard" ? hero.x + hero.w * 0.9 : comp.x + comp.w * 0.75) || hero.x;
    const y = (perk === "guard" ? hero.y + hero.h * 0.3 : comp.y + 8) || hero.y;
    spawnBit(
      rig,
      "hs-glint",
      x,
      y,
      reduced ? [{ opacity: 0 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }] : [{ opacity: 0, transform: "scale(0.2) rotate(0deg)" }, { opacity: 1, transform: "scale(1.1) rotate(45deg)", offset: 0.4 }, { opacity: 0, transform: "scale(0.3) rotate(90deg)" }],
      { duration: 700, delay: 150, easing: "ease-out", fill: "backwards" },
      GLINT_SVG(gold ? "#e2b54e" : "#4fbf95", 28)
    );
  }
}

export const HuntStage: React.FC<HuntStageProps> = ({
  monster,
  heroPortrait,
  heroFigure,
  heroMs,
  foeMs,
  fightDone,
  hit,
  foeHit,
  className,
  combatStyle,
  progressMs,
  fightMs,
  respawnMs,
  kills,
  crit = 0,
  backdrop,
  companion,
  heroHp,
  foeHp,
  region,
  walkCaption,
}) => {
  const style: CombatStyle = combatStyle ?? "blade";
  const reduced = useReducedMotion();
  const respawn = respawnMs ?? DEFAULT_RESPAWN;
  const hasClock = progressMs != null && fightMs != null && fightMs > 0;
  // Without a clock, a full fight bar means the creature is down and you are walking on.
  const propWalking = hasClock ? progressMs >= fightMs : fightDone >= 1;
  const walkElapsed = hasClock ? Math.max(0, progressMs - fightMs) : 0;
  // The game clock as of this render, for the watchdog below (its loop outlives a render).
  const clockNow = useRef({ walking: false, walkElapsed: 0, respawn: 0 });
  clockNow.current = { walking: propWalking, walkElapsed, respawn };
  const perk = companion?.perks[0];
  const ownArt = artFor("creatures", monster.id) ?? groveCreatureArt(monster.id);
  const standIn = ownArt ? undefined : creatureStandIn(monster);
  const foeArt = ownArt ?? standIn;
  const bigFoe = monster.rank >= 9;
  // Small fry stand smaller than the region's elite and guardian.
  const foeSize = bigFoe ? 140 : Math.round(104 + clamp(monster.rank, 1, 8) * 3);

  const rig = useRef<Rig>({ ...NO_RIG }).current;
  const live = useRef<Live>({
    style,
    heroMs,
    foeMs,
    hit,
    foeHit,
    crit,
    perk,
    reduced,
    marked: false,
    bar: 1,
    foeMaxHp: foeHp ?? 0,
    sync: { done: 0, at: 0, perMs: 0 },
    swingUntil: 0,
    hurt: [],
  }).current;
  Object.assign(live, { style, heroMs, foeMs, hit, foeHit, crit: clamp(crit, 0, 1), perk, reduced, foeMaxHp: foeHp ?? 0 });

  const [scene, setScene] = useState<Scene>(() => ({ phase: propWalking ? "walk" : "enter", died: false }));
  const [seq, setSeq] = useState(0);
  const sceneRef = useRef(scene);
  sceneRef.current = scene;
  const seqTimers = useRef<number[]>([]);
  // When the creature last stepped in to fight. A death shown just before the game counts it (the blow is foreseen)
  // must not be shown twice; that is the only guard needed. It was "since the last walk began", which with a grove's
  // eight-minute return swallowed the next kill: the alpha stood at 0 and the fight went on (owner, Dec 2026).
  const fightSince = useRef(-1e9);
  // When the scene's walk ends and the next creature steps into the fight (performance.now()).
  const walkEnds = useRef(0);
  const panMs = useRef(1200);
  const tile = useRef(0);
  const strip = useRef<HTMLDivElement>(null);
  const tufts = useRef<HTMLDivElement>(null);

  const clearSeq = () => {
    seqTimers.current.forEach((id) => window.clearTimeout(id));
    seqTimers.current = [];
  };
  const at = (ms: number, fn: () => void) => {
    seqTimers.current.push(window.setTimeout(fn, ms));
  };

  /** A creature falls (or is simply gone): walk on for `len` ms, then the next one steps in. */
  const runSequence = (len: number, died: boolean) => {
    clearSeq();
    const walkAt = died ? WALK_AT : 0;
    const L = Math.max(walkAt + ENTER_MS + 300, len);
    panMs.current = Math.max(500, L - 120 - walkAt);
    walkEnds.current = performance.now() + L;
    if (died) {
      setSeq((n) => n + 1);
      // At once, so another effect of the same render (a kill counted on waking) does not show a second death.
      sceneRef.current = { phase: "dying", died: true };
      setScene(sceneRef.current);
      at(walkAt, () => setScene({ phase: "walk", died: true }));
    } else setScene({ phase: "walk", died: false });
    at(L - ENTER_MS, () => setScene({ phase: "enter", died: false }));
    at(L, () => setScene({ phase: "fight", died: false }));
  };

  // First appearance: step in, or carry on walking if we arrive mid-walk.
  useEffect(() => {
    if (sceneRef.current.phase === "walk") runSequence(Math.max(900, respawn - walkElapsed), false);
    else at(ENTER_MS, () => setScene({ phase: "fight", died: false }));
    return clearSeq;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A different creature chosen: it simply steps in.
  const shownId = useRef(monster.id);
  useEffect(() => {
    if (shownId.current === monster.id) return;
    shownId.current = monster.id;
    clearSeq();
    setScene({ phase: "enter", died: false });
    at(ENTER_MS, () => setScene({ phase: "fight", died: false }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [monster.id]);

  // Follow the game clock: note where the fight is, foresee the killing blow, catch up on a walk.
  useEffect(() => {
    const now = performance.now();
    // On the walk the next creature is still unhurt (a scene that steps in a moment early must not show it at 0).
    const done = hasClock ? (propWalking ? 0 : clamp(progressMs / fightMs, 0, 1)) : clamp(fightDone, 0, 1);
    live.sync = { done, at: now, perMs: hasClock ? 1 / fightMs : 0 };
    const sc = sceneRef.current;
    // The scene stepped in a moment before the game's walk ended: let the clock catch up.
    const recent = now - fightSince.current < 2500;
    if (sc.phase === "fight") {
      const v = 1 - done;
      // Only a blow lowers the bar (impact); the clock just lifts it back if the scene fell out of step.
      if (v > live.bar + 0.3) setBar(rig, live, v);
    }
    if (propWalking && sc.phase === "fight" && !recent) {
      runSequence(Math.max(1800, respawn - walkElapsed), true);
      return;
    }
    // Keep the walk in step with the game's (a phone that slept wakes with every timer late or early): the game
    // already fights, so the creature steps in now; or the game's walk ends well before or after the scene's.
    if (hasClock && (sc.phase === "walk" || sc.phase === "enter")) {
      if (!propWalking && progressMs > RESYNC_MS) {
        if (sc.phase === "walk") {
          clearSeq();
          setScene({ phase: "enter", died: false });
          at(ENTER_MS, () => setScene({ phase: "fight", died: false }));
        }
        return;
      }
      if (propWalking && sc.phase === "walk") {
        const gameLeft = respawn - walkElapsed;
        if (Math.abs(walkEnds.current - now - gameLeft) > RESYNC_MS) {
          // Re-time the rest of the walk (the fallen creature stays as it lies).
          const L = Math.max(ENTER_MS + 300, gameLeft);
          clearSeq();
          walkEnds.current = now + L;
          at(L - ENTER_MS, () => setScene({ phase: "enter", died: false }));
          at(L, () => setScene({ phase: "fight", died: false }));
        }
      }
    }
    // The fight ends before the next tick: time the death to the moment it does.
    if (hasClock && !propWalking && sc.phase === "fight") {
      const left = fightMs - progressMs;
      if (left <= 1150) {
        const id = window.setTimeout(() => {
          if (sceneRef.current.phase !== "fight") return;
          if (performance.now() - live.sync.at > 2200) return; // the game stopped ticking
          runSequence(respawn, true);
        }, Math.max(0, left));
        return () => window.clearTimeout(id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progressMs, fightMs, fightDone, propWalking]);

  // A kill counted that the clock did not show (several fights in one tick): show a death anyway.
  const lastKills = useRef({ id: monster.id, kills });
  useEffect(() => {
    const before = lastKills.current;
    lastKills.current = { id: monster.id, kills };
    // Another creature chosen: its own count, no death (switching to one hunted more played a death and a walk while
    // the game already fought the new one).
    if (before.id !== monster.id) return;
    if (kills == null || before.kills == null || kills <= before.kills) return;
    if (sceneRef.current.phase !== "fight") return;
    if (performance.now() - fightSince.current < 2500) return;
    // Counted late (a phone waking): only the rest of the walk is left.
    runSequence(propWalking ? Math.max(1800, respawn - walkElapsed) : respawn, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kills, monster.id]);

  useLayoutEffect(() => {
    if (scene.phase === "fight") fightSince.current = performance.now();
  }, [scene]);

  // Health bar per phase: empties as it dies, refills as the next one steps in.
  useLayoutEffect(() => {
    // Dying: the killing blow empties it (impact, finisher) as it lands, not before.
    if (scene.phase === "walk" && scene.died) setBar(rig, live, 0);
    else if (scene.phase === "walk") setBar(rig, live, 0, true);
    else if (scene.phase === "enter") {
      setBar(rig, live, 0, true);
      const id = window.setTimeout(() => setBar(rig, live, 1), 200);
      return () => window.clearTimeout(id);
    }
  }, [scene, rig, live]);

  const fighting = scene.phase === "fight";

  // The fight itself: your swings, its swings, the companion's turn.
  useEffect(() => {
    if (!fighting) return;
    const timers = new Set<number>();
    const later: Later = (ms, fn) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
    };
    const heroEvery = Math.max(450, heroMs);
    const foeEvery = Math.max(520, foeMs);
    const heroLoop = () => {
      if (!document.hidden) heroSwing(rig, live, later);
      later(heroEvery, heroLoop);
    };
    const foeLoop = () => {
      if (!document.hidden) foeSwing(rig, live, later);
      later(foeEvery, foeLoop);
    };
    later(Math.min(380, heroEvery * 0.35), heroLoop);
    later(foeEvery * 0.55, foeLoop);
    if (perk) {
      const every = Math.max(1500, heroEvery * 2.5);
      const allyLoop = () => {
        if (!document.hidden) allyAct(rig, live, later);
        later(every, allyLoop);
      };
      later(Math.max(700, every * 0.5), allyLoop);
    }
    // Watchdog (owner, Dec 2026: “can we be sure no more such bugs creep in”): a creature never stands at 0 while the
    // fight goes on. Whatever let the scene fall out of step with the game, within ~2 s it follows the clock again:
    // the walk if the game has moved on to it, else the health the fight has really left.
    let zeroSince = 0;
    const watch = () => {
      const t = performance.now();
      if (live.bar > 0.001) zeroSince = 0;
      else if (!zeroSince) zeroSince = t;
      else if (t - zeroSince >= WATCHDOG_MS && sceneRef.current.phase === "fight") {
        zeroSince = 0;
        const c = clockNow.current;
        if (c.walking) {
          runSequence(Math.max(1800, c.respawn - c.walkElapsed), true);
          return;
        }
        setBar(rig, live, Math.max(0.02, 1 - doneNow(live)));
      }
      later(500, watch);
    };
    later(500, watch);
    return () => timers.forEach((id) => window.clearTimeout(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fighting, heroMs, foeMs, perk, style, reduced, rig, live]);

  // The killing blow lands as the death begins.
  useEffect(() => {
    if (scene.phase !== "dying") return;
    const timers: number[] = [];
    heroSwing(rig, live, (ms, fn) => timers.push(window.setTimeout(fn, ms)), true);
    return () => timers.forEach((id) => window.clearTimeout(id));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.phase, seq]);

  // Walking on: the backdrop pans one full width (onto the mirrored copy, so it rests seamlessly)
  // and the near grass passes faster. It runs on through the entrance, so it is not tied to the phase.
  const pan = useRef<Animation[]>([]);
  const settlePan = () => {
    for (const a of pan.current) {
      a.onfinish = null;
      a.cancel();
    }
    pan.current = [];
    if (strip.current) strip.current.style.transform = tileX(tile.current);
  };
  useEffect(() => {
    if (scene.phase !== "walk" || reduced) return;
    settlePan();
    const dur = panMs.current;
    const from = tile.current;
    tile.current = (from + 1) % 2;
    const ease = "cubic-bezier(0.45, 0, 0.35, 1)";
    const a = play(strip.current, [{ transform: tileX(from) }, { transform: tileX(from + 1) }], { duration: dur, easing: ease, fill: "forwards" });
    const w = strip.current?.parentElement?.clientWidth ?? 360;
    const near = Math.min(6, Math.max(2, Math.round((w * 1.5) / 160))) * 160;
    const b = play(tufts.current, [{ transform: "translate3d(0, 0, 0)" }, { transform: `translate3d(${-near}px, 0, 0)` }], { duration: dur, easing: ease });
    pan.current = [a, b].filter((x): x is Animation => !!x);
    if (a) a.onfinish = settlePan;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene.phase, reduced]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => settlePan, []);

  const walking = scene.phase === "walk" || scene.phase === "enter";
  const foeMode = scene.phase === "dying" || (scene.phase === "walk" && scene.died) ? "die" : scene.phase === "walk" ? "away" : scene.phase === "enter" ? "enter" : "fight";
  const sky = backdrop ?? inkMountains;
  const skyBg = backdrop ? `url(${sky})` : `url(${sky}), linear-gradient(var(--paper-4), var(--paper-2))`;
  const tileStyle = (i: number): React.CSSProperties => ({ left: `${(i * 100) / 3}%`, backgroundImage: skyBg });
  const mask = (src?: string): React.CSSProperties | undefined => (src ? { WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` } : undefined);
  const strikeSize = style === "flyingsword" ? 72 : style === "spellcraft" ? 92 : 88;

  const figure = (who: "hero" | "comp") => {
    const isHero = who === "hero";
    const cut = isHero ? heroFigure?.ready : companion?.figure;
    const portrait = isHero ? heroPortrait : companion?.portrait;
    const w = isHero ? 84 : 68;
    const h = isHero ? 118 : 96;
    if (cut) {
      const fh = isHero ? 132 : 108;
      return (
        <div className="relative" style={{ height: fh, width: fh * 0.7 }}>
          <img
            ref={isHero ? (el) => void (rig.heroReadyImg = el) : undefined}
            src={cut}
            alt=""
            decoding="async"
            className={cx("absolute inset-0 h-full w-full object-contain object-bottom", isHero && heroFigure?.walk && "hs-pose-ready")}
          />
          {isHero && heroFigure?.walk && <img src={heroFigure.walk} alt="" decoding="async" className="hs-pose-walk absolute inset-0 h-full w-full object-contain object-bottom" />}
          {isHero && heroFigure?.hurt && <img ref={(el) => void (rig.heroHurtImg = el)} src={heroFigure.hurt} alt="" decoding="async" className="hs-pose-hurt absolute inset-0 h-full w-full object-contain object-bottom" />}
          {isHero && heroFigure?.strike && <img ref={(el) => void (rig.heroStrikeImg = el)} src={heroFigure.strike} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />}
          {isHero && <div ref={(el) => void (rig.heroTint = el)} className="hs-tint hs-tint-red" style={mask(cut)} />}
        </div>
      );
    }
    // No cut-out yet: the portrait, feathered into the mist (a painted figure emerging from the scene).
    return (
      <div className="hs-vignette relative" style={{ width: w, height: h }}>
        {portrait ? (
          <img src={portrait} alt="" decoding="async" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full w-full place-items-center">
            <Seal glyph={isHero ? "主" : "友"} tone={isHero ? "vermilion" : "jade"} size={isHero ? 40 : 32} />
          </div>
        )}
        {isHero && <div ref={(el) => void (rig.heroTint = el)} className="hs-tint hs-tint-red hs-vignette" />}
      </div>
    );
  };

  return (
    <div className={cx("hs-stage relative h-[172px] overflow-hidden rounded-md border border-ink/15", walking && "hs-walking", className)} aria-hidden="true" data-phase={scene.phase} data-deaths={seq}>
      <div ref={(el) => void (rig.world = el)} className="absolute inset-0">
        {/* Backdrop and near ground */}
        <div className="absolute inset-0 overflow-hidden">
          <div ref={strip} className="hs-strip absolute inset-y-0 left-0" style={{ transform: tileX(tile.current) }}>
            <div className="hs-tile" style={tileStyle(0)} />
            <div className="hs-tile hs-tile-m" style={tileStyle(1)} />
            <div className="hs-tile" style={tileStyle(2)} />
          </div>
        </div>
        <div className="hs-wash absolute inset-0" />
        <div className="hs-shade absolute inset-0" />
        <SceneWeather region={region} />
        <div className="hs-groundline absolute inset-x-0" />
        <div ref={tufts} className="hs-tufts absolute bottom-0 left-0" style={{ backgroundImage: TUFTS }} />

        {/* The companion, a step behind you */}
        {companion && (
          <div ref={(el) => void (rig.compSlot = el)} className="absolute z-[1]" style={{ left: "1.5%", bottom: 18 }}>
            <div ref={(el) => void (rig.compAct = el)}>
              <div className="hs-bob hs-bob-b">
                <div className="hs-idle-slow">{figure("comp")}</div>
              </div>
            </div>
            <div className="hs-shadow" style={{ width: 58 }} />
          </div>
        )}

        {/* You */}
        <div ref={(el) => void (rig.heroSlot = el)} className="absolute z-[2]" style={{ left: companion ? "17%" : "8%", bottom: 10 }}>
          <div className="hs-shadow" style={{ width: 74 }} />
          <div ref={(el) => void (rig.heroAct = el)} style={{ transformOrigin: "50% 100%" }}>
            <div ref={(el) => void (rig.heroReact = el)} style={{ transformOrigin: "50% 100%" }}>
              <div className="hs-bob">
                <div className="hs-idle">{figure("hero")}</div>
              </div>
            </div>
          </div>
          {/* The companion's guard: a jade shield in front of you. */}
          <div ref={(el) => void (rig.shield = el)} className="pointer-events-none absolute opacity-0" style={{ right: -20, bottom: 6, width: 28, height: 84 }}>
            <svg viewBox="0 0 28 84" width="28" height="84">
              <path d="M6 4 C 24 22, 24 62, 6 80" fill="none" stroke="#4fbf95" strokeWidth="4" strokeLinecap="round" />
              <path d="M2 10 C 16 26, 16 58, 2 74" fill="none" stroke="#bff0d8" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
            </svg>
          </div>
        </div>

        {/* The creature */}
        <div
          ref={(el) => void (rig.foeSlot = el)}
          className={cx("absolute z-[1]", `hs-foe-${foeMode}`)}
          style={{ right: "4%", bottom: 10, width: foeSize, height: foeSize }}
        >
          <div className="hs-shadow" style={{ width: foeSize * 0.62, bottom: -3 }} />
          <div className="hs-foe-body absolute inset-0">
            <div ref={(el) => void (rig.foeAct = el)} className="absolute inset-0" style={{ transformOrigin: "50% 100%" }}>
              <div ref={(el) => void (rig.foeReact = el)} className="absolute inset-0" style={{ transformOrigin: "50% 100%" }}>
                <div ref={(el) => void (rig.foeWeaken = el)} className="absolute inset-0" style={{ transformOrigin: "50% 100%" }}>
                  <div className="hs-idle absolute inset-0">
                    {foeArt ? (
                      <div className="absolute inset-0" style={creatureFacesRight(foeArt) ? { transform: "scaleX(-1)" } : undefined}>
                        {standIn ? (
                          <div className="hs-silhouette absolute inset-0">
                            <div className="hs-silhouette-ink absolute inset-0" style={mask(foeArt)} />
                          </div>
                        ) : (
                          <img src={foeArt} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
                        )}
                        <div className="hs-tint hs-tint-die" style={mask(foeArt)} />
                        <div ref={(el) => void (rig.foeRed = el)} className="hs-tint hs-tint-red" style={mask(foeArt)} />
                        {/* On an ink silhouette a full white flash would turn it into a ghost: half as strong. */}
                        <div className="absolute inset-0" style={standIn ? { opacity: 0.5 } : undefined}>
                          <div ref={(el) => void (rig.foeWhite = el)} className="hs-tint hs-tint-white" style={mask(foeArt)} />
                        </div>
                      </div>
                    ) : (
                      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center">
                        <div className="relative">
                          <Seal glyph={KIND_GLYPH[monster.kind]} tone={bigFoe ? "gold" : "ink"} size={bigFoe ? 78 : 68} />
                          <div className="hs-tint hs-tint-die rounded-[4px]" />
                          <div ref={(el) => void (rig.foeRed = el)} className="hs-tint hs-tint-red rounded-[4px]" />
                          <div ref={(el) => void (rig.foeWhite = el)} className="hs-tint hs-tint-white rounded-[4px]" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* What lands on it */}
          <div ref={(el) => void (rig.strike = el)} className="hs-at" style={{ left: "44%", top: "46%" }}>
            <StrikeFx style={style} color={STYLE_COLOR[style]} size={strikeSize} />
          </div>
          <div ref={(el) => void (rig.strikeCrit = el)} className="hs-at" style={{ left: "44%", top: "46%" }}>
            <StrikeFx style={style} color={CRIT_COLOR} size={strikeSize * 1.2} />
          </div>
          {style !== "blade" && (
            <>
              <div ref={(el) => void (rig.missile = el)} className={cx("hs-at", style === "flyingsword" && "hs-at-tip")} style={{ left: "46%", top: "46%" }}>
                {style === "flyingsword" ? <StrikeFx style="flyingsword" color={STYLE_COLOR.flyingsword} size={strikeSize} /> : <div className="hs-orb" />}
              </div>
              <div ref={(el) => void (rig.missileCrit = el)} className={cx("hs-at", style === "flyingsword" && "hs-at-tip")} style={{ left: "46%", top: "46%" }}>
                {style === "flyingsword" ? <StrikeFx style="flyingsword" color={CRIT_COLOR} size={strikeSize * 1.15} /> : <div className="hs-orb hs-orb-crit" style={{ width: 24, height: 24 }} />}
              </div>
            </>
          )}
          <div ref={(el) => void (rig.spark = el)} className="hs-at" style={{ left: "42%", top: "46%" }} ><div className="hs-flare" /></div>
          {perk === "strike" && (
            <div ref={(el) => void (rig.allyStrike = el)} className="hs-at" style={{ left: "58%", top: "40%" }}>
              <StrikeFx style="blade" color={ALLY_COLOR} size={56} />
            </div>
          )}
          {(perk === "crit" || perk === "bane" || perk === "style") && (
            <div ref={(el) => void (rig.mark = el)} className="hs-at" style={{ left: "52%", top: "30%" }}>
              <div className="hs-mark hs-mark-gold">破</div>
            </div>
          )}
          {perk === "weaken" && (
            <div ref={(el) => void (rig.seal = el)} className="hs-at" style={{ left: "50%", top: "24%" }}>
              <div className="hs-mark hs-mark-violet">衰</div>
            </div>
          )}
          {/* Death: ink smoke and embers. Entrance: a puff of dust. */}
          {foeMode === "die" && !reduced && (
            <div key={`d${seq}`} className="pointer-events-none absolute inset-0">
              {SMOKE.map((p, i) => (
                <span
                  key={i}
                  className="hs-smoke"
                  style={{ left: `${p.x}%`, bottom: `${p.y}%`, width: p.s, height: p.s * 0.8, marginLeft: -p.s / 2, animationDelay: `${p.d}ms`, ["--dx" as string]: `${p.dx}px`, ["--dy" as string]: `${p.dy}px` }}
                />
              ))}
              {EMBERS.map((p, i) => (
                <span key={`e${i}`} className="hs-ember" style={{ left: `${p.x}%`, bottom: `${p.y}%`, animationDelay: `${p.d}ms`, ["--dx" as string]: `${p.dx}px`, ["--dy" as string]: `${p.dy}px` }} />
              ))}
            </div>
          )}
          {foeMode === "enter" && !reduced && (
            <div key={`n${seq}`} className="pointer-events-none absolute inset-x-0 bottom-0 h-6">
              {DUST.map((p, i) => (
                <span
                  key={i}
                  className="hs-dust"
                  style={{ left: `${p.x}%`, bottom: -4, width: p.s, height: p.s * 0.55, marginLeft: -p.s / 2, animationDelay: `${ENTER_MS - 240 + i * 40}ms`, ["--dx" as string]: `${p.dx}px` }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Numbers, motes and glints are added here on the fly, above the health bars (a tall foe's numbers rose under its bar). */}
        <div ref={(el) => void (rig.fx = el)} className="gs-fx pointer-events-none absolute inset-0 z-[5]" />
      </div>

      {/* Your health (left) and the creature's (right), facing each other like the fighters below. */}
      {heroHp && (
        <div className="hs-hud absolute left-2 top-2 z-[4] w-[40%] max-w-[190px]">
          <div className="hs-plaque flex items-center gap-1.5 rounded-[5px] px-1.5 py-[4px]">
            <div className="hs-track relative h-[5px] min-w-0 flex-1 overflow-hidden rounded-full">
              <div
                className={cx("hs-bar-hero absolute inset-0 rounded-full", heroHp.low && "hs-bar-hero-low")}
                style={{ transform: `scaleX(${clamp(heroHp.value / Math.max(1, heroHp.max), 0, 1)})` }}
              />
            </div>
            <span className="min-w-[2.6ch] shrink-0 text-right text-[10px] font-semibold leading-none tabular-nums">{fmtHp(heroHp.value)}</span>
          </div>
        </div>
      )}
      <div className={cx("hs-hud absolute right-2 top-2 z-[4] w-[40%] max-w-[190px]", (foeMode === "die" || foeMode === "away") && "hs-hud-off")}>
        <div className="hs-plaque flex items-center gap-1.5 rounded-[5px] px-1.5 py-[4px]">
          {/* Mirrored: the numbers face each other across the scene. */}
          {foeHp != null && <span ref={(el) => void (rig.barNum = el)} className="min-w-[2.6ch] shrink-0 text-[10px] font-semibold leading-none tabular-nums" />}
          <div className="hs-track relative h-[5px] min-w-0 flex-1 overflow-hidden rounded-full">
            <div ref={(el) => void (rig.barGhost = el)} className="hs-bar-ghost absolute inset-0 rounded-full" />
            <div ref={(el) => void (rig.barFill = el)} className="hs-bar-fill absolute inset-0 rounded-full" />
          </div>
        </div>
      </div>
      {/* Walking on */}
      <div className={cx("hs-caption hs-plaque absolute left-1/2 top-[38px] z-[4] rounded-full px-3 py-[3px] font-heading text-[12px] italic", scene.phase === "walk" && "hs-caption-on")}>{walkCaption ?? "Walking on…"}</div>
    </div>
  );
};
