// The gathering scene (Character › Life › a gathering skill, while it runs): you at work on a strip of
// the region's painting, like the hunting scene. Mining and woodcutting swing a pick or an axe into the
// vein or the trunk (sparks, chips, a shudder); foraging stoops to the herbs; fishing watches the float
// bob; trapping waits by the snare. When an action completes (the engine's lastGather), the spot gives
// up its yield: every item pops out as its own illustration and flies to the reward box.
//
// Until Gemini's cut-outs exist (figures/gather/<skill>_<pose>, figures/targets/<id>) your portrait is
// feathered into the mist and the tools and targets are drawn in ink here, with the item's own
// illustration in them. Like HuntStage, nothing re-renders per frame: the strokes run on the Web
// Animations API against refs, transform and opacity only.

import React, { useEffect, useLayoutEffect, useRef } from "react";
import type { GameState, GatheringNodeDef, GatheringSkillId, ResourceKey } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { RESOURCES } from "../../data/craftingData";
import { CROPS } from "../../data/gameData";
import { resolveItemArt } from "../ui/ItemIcon";
import { emitItemBurst } from "../RewardFlyOverlay";
import { windowOpen } from "../../utils/windowNav";
import inkMountains from "../../art/ink-mountains.webp";
import { Seal, cx } from "../ui";
import "../world/huntStage.css";
import "./gatherStage.css";

/** Gemini's poses for each craft (figures/gather/<id>): wind-up and the action itself. */
const POSES: Record<GatheringSkillId, [string, string]> = {
  mining: ["mining_raise", "mining_strike"],
  logging: ["logging_raise", "logging_strike"],
  foraging: ["foraging_reach", "foraging_gather"],
  fishing: ["fishing_cast", "fishing_reel"],
  hunting: ["hunting_wait", "hunting_set"],
};
/** Gemini's painted targets (figures/targets/<id>); fishing's is the water itself. */
const TARGET: Partial<Record<GatheringSkillId, string>> = { mining: "ore_vein", logging: "spirit_tree", foraging: "herb_patch", hunting: "snare" };

/** How long one stroke takes, and how many fit in an action (the last lands as it completes). */
const STROKE_MS = 760;
const strokesPer = (actionMs: number, skill: GatheringSkillId) =>
  skill === "fishing" || skill === "hunting" ? Math.max(1, Math.min(4, Math.round(actionMs / 1800))) : Math.max(1, Math.min(6, Math.round(actionMs / 1250)));

export interface GatherStageProps {
  game: GameState;
  node: GatheringNodeDef;
  /** One action's length, and how far into the current one you are (ms). */
  actionMs: number;
  elapsedMs: number;
  heroPortrait?: string;
  backdrop?: string;
  className?: string;
}

interface Rig {
  hero: HTMLDivElement | null;
  tool: HTMLDivElement | null;
  target: HTMLDivElement | null;
  targetFlash: HTMLDivElement | null;
  fx: HTMLDivElement | null;
  float: HTMLDivElement | null;
  rod: SVGGElement | null;
  spring: HTMLDivElement | null;
  poseA: HTMLImageElement | null;
  poseB: HTMLImageElement | null;
}

function play(el: Element | null, frames: Keyframe[], opts: KeyframeAnimationOptions) {
  if (!el || typeof (el as HTMLElement).animate !== "function") return null;
  return (el as HTMLElement).animate(frames, opts);
}

function useReducedMotion(): boolean {
  const ref = useRef(typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  return ref.current;
}

/** Specks thrown from a point: sparks (mining), chips (woodcutting), motes (foraging), drops (fishing), dust (trapping). */
function burstSpecks(fx: HTMLDivElement | null, x: number, y: number, kind: "spark" | "chip" | "mote" | "drop" | "dust", n: number) {
  if (!fx || document.hidden) return;
  while (fx.childElementCount > 40) fx.firstElementChild?.remove();
  for (let i = 0; i < n; i++) {
    const el = document.createElement("span");
    el.className = `gs-speck gs-speck-${kind}`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    fx.appendChild(el);
    const up = kind === "mote" || kind === "dust";
    const a = kind === "drop" ? -Math.PI / 2 + (Math.random() - 0.5) * 1.6 : up ? -Math.PI / 2 + (Math.random() - 0.5) * 1.2 : Math.PI + (Math.random() - 0.5) * 2.2;
    const d = (kind === "mote" ? 26 : kind === "dust" ? 18 : 22) + Math.random() * 22;
    const dx = Math.cos(a) * d;
    const dy = Math.sin(a) * d;
    const fall = kind === "chip" || kind === "drop" ? 26 : kind === "spark" ? 10 : 0;
    const anim = el.animate(
      [
        { opacity: 0, transform: "translate3d(0, 0, 0) scale(0.6)" },
        { opacity: 1, transform: `translate3d(${dx * 0.35}px, ${dy * 0.35}px, 0) scale(1)`, offset: 0.18 },
        { opacity: 0, transform: `translate3d(${dx}px, ${dy + fall}px, 0) scale(${kind === "mote" ? 0.4 : 0.7}) rotate(${(Math.random() - 0.5) * 220}deg)` },
      ],
      { duration: (kind === "mote" ? 1100 : kind === "dust" ? 700 : 560) + Math.random() * 200, delay: i * (kind === "mote" ? 70 : 12), easing: "cubic-bezier(0.2, 0.7, 0.3, 1)", fill: "backwards" }
    );
    const done = () => el.remove();
    anim.onfinish = done;
    anim.oncancel = done;
  }
}

/** One stroke of work. `final`: the stroke that completes the action. */
function stroke(rig: Rig, skill: GatheringSkillId, reduced: boolean, final: boolean, world: HTMLElement | null) {
  const box = (el: Element | null) => {
    if (!el || !world) return { x: 0, y: 0, w: 0, h: 0 };
    const a = el.getBoundingClientRect();
    const b = world.getBoundingClientRect();
    return { x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height };
  };
  const t = box(rig.target);
  const swap = () => {
    // A painted figure swaps to its action pose for the stroke.
    play(rig.poseB, [{ opacity: 0 }, { opacity: 0, offset: 0.38 }, { opacity: 1, offset: 0.44 }, { opacity: 1, offset: 0.8 }, { opacity: 0, offset: 0.86 }], { duration: STROKE_MS });
  };
  if (skill === "mining" || skill === "logging") {
    if (!reduced) {
      play(rig.hero, [
        { transform: "none", easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" },
        { transform: "translate3d(-5px, -2px, 0) rotate(-4deg)", offset: 0.4, easing: "cubic-bezier(0.6, 0, 0.9, 0.5)" },
        { transform: "translate3d(20px, 1px, 0) rotate(4deg)", offset: 0.55 },
        { transform: "translate3d(20px, 1px, 0) rotate(4deg)", offset: 0.62, easing: "ease-out" },
        { transform: "none" },
      ], { duration: STROKE_MS });
      play(rig.tool, [
        { transform: "rotate(-12deg)", easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" },
        { transform: "rotate(-74deg)", offset: 0.4, easing: "cubic-bezier(0.7, 0, 0.9, 0.4)" },
        { transform: "rotate(96deg)", offset: 0.55 },
        { transform: "rotate(90deg)", offset: 0.62, easing: "ease-out" },
        { transform: "rotate(-12deg)" },
      ], { duration: STROKE_MS });
    }
    swap();
    window.setTimeout(() => {
      if (!reduced) play(rig.target, [{ transform: "none" }, { transform: "translate3d(3px, 0, 0) rotate(0.8deg)", offset: 0.2 }, { transform: "translate3d(-2px, 0, 0)", offset: 0.5 }, { transform: "none" }], { duration: 300 });
      play(rig.targetFlash, [{ opacity: 0 }, { opacity: final ? 0.9 : 0.55, offset: 0.15 }, { opacity: 0 }], { duration: final ? 520 : 320 });
      burstSpecks(rig.fx, t.x + t.w * 0.3, t.y + t.h * (skill === "mining" ? 0.55 : 0.6), skill === "mining" ? "spark" : "chip", final ? 12 : 7);
    }, STROKE_MS * 0.55);
  } else if (skill === "foraging") {
    if (!reduced) {
      play(rig.hero, [
        { transform: "none", easing: "ease-in-out" },
        { transform: "translate3d(9px, 5px, 0) rotate(5deg)", offset: 0.45 },
        { transform: "translate3d(9px, 5px, 0) rotate(5deg)", offset: 0.6, easing: "ease-in-out" },
        { transform: "none" },
      ], { duration: STROKE_MS * 1.3 });
      play(rig.target, [{ transform: "none" }, { transform: "rotate(-5deg)", offset: 0.3 }, { transform: "rotate(3deg)", offset: 0.6 }, { transform: "none" }], { duration: 900, delay: STROKE_MS * 0.4, easing: "ease-in-out" });
    }
    swap();
    window.setTimeout(() => burstSpecks(rig.fx, t.x + t.w * 0.5, t.y + t.h * 0.45, "mote", final ? 9 : 4), STROKE_MS * 0.5);
  } else if (skill === "fishing") {
    // A bite: the float dips, a ring spreads; the rod twitches.
    play(rig.float, [{ transform: "none" }, { transform: "translate3d(0, 5px, 0)", offset: 0.25, easing: "ease-in" }, { transform: "translate3d(0, -1px, 0)", offset: 0.55 }, { transform: "none" }], { duration: 900 });
    if (!reduced) play(rig.rod, [{ transform: "none" }, { transform: "rotate(3deg)", offset: 0.3 }, { transform: "none" }], { duration: 700 });
    const f = box(rig.float);
    spawnRing(rig.fx, f.x + f.w / 2, f.y + f.h * 0.8);
    swap();
  } else {
    // Trapping: the grass by the snare stirs; you lean in to watch.
    if (!reduced) {
      play(rig.hero, [{ transform: "none" }, { transform: "translate3d(4px, 2px, 0) rotate(2deg)", offset: 0.4 }, { transform: "translate3d(4px, 2px, 0) rotate(2deg)", offset: 0.7 }, { transform: "none" }], { duration: 1400, easing: "ease-in-out" });
      play(rig.target, [{ transform: "none" }, { transform: "rotate(2.5deg)", offset: 0.2 }, { transform: "rotate(-2deg)", offset: 0.45 }, { transform: "none" }], { duration: 700, delay: 200 });
    }
    swap();
  }
}

function spawnRing(fx: HTMLDivElement | null, x: number, y: number) {
  if (!fx || document.hidden) return;
  const el = document.createElement("span");
  el.className = "gs-ring";
  el.style.left = `${x}px`;
  el.style.top = `${y}px`;
  fx.appendChild(el);
  const a = el.animate([{ opacity: 0.9, transform: "translate(-50%, -50%) scale(0.3, 0.3)" }, { opacity: 0, transform: "translate(-50%, -50%) scale(1.6, 1.2)" }], { duration: 900, easing: "ease-out" });
  a.onfinish = () => el.remove();
  a.oncancel = () => el.remove();
}

/** The action completes: the spot gives up its yield (a flourish here; the items fly from it). */
function yieldFx(rig: Rig, skill: GatheringSkillId, reduced: boolean, world: HTMLElement | null) {
  const wb = world?.getBoundingClientRect();
  const tb = rig.target?.getBoundingClientRect();
  if (!wb || !tb) return;
  const x = tb.left - wb.left + tb.width / 2;
  const y = tb.top - wb.top + tb.height * 0.5;
  play(rig.targetFlash, [{ opacity: 0 }, { opacity: 0.85, offset: 0.2 }, { opacity: 0 }], { duration: 600 });
  if (skill === "fishing") {
    const f = rig.float?.getBoundingClientRect();
    const fx = f ? f.left - wb.left + f.width / 2 : x;
    const fy = f ? f.top - wb.top + f.height : y;
    burstSpecks(rig.fx, fx, fy, "drop", 12);
    spawnRing(rig.fx, fx, fy);
    if (!reduced) play(rig.rod, [{ transform: "none" }, { transform: "rotate(-7deg)", offset: 0.3 }, { transform: "rotate(2deg)", offset: 0.7 }, { transform: "none" }], { duration: 800, easing: "ease-out" });
  } else if (skill === "hunting") {
    if (!reduced) play(rig.spring, [{ transform: "none" }, { transform: "rotate(-24deg)", offset: 0.25, easing: "cubic-bezier(0.2, 1.4, 0.4, 1)" }, { transform: "rotate(-18deg)", offset: 0.6 }, { transform: "none" }], { duration: 1400 });
    burstSpecks(rig.fx, x, tb.bottom - wb.top - 6, "dust", 10);
  } else if (skill === "foraging") {
    burstSpecks(rig.fx, x, y, "mote", 12);
  }
}

/** Where an item's illustration comes from: resources, herbs and seeds have their own. */
function itemsOf(g: NonNullable<GameState["lifeSkills"]["lastGather"]>) {
  const out: { src?: string; name: string; qty: number }[] = [];
  for (const [k, q] of Object.entries(g.resources)) if (q && q > 0) out.push({ src: resolveItemArt("resource", k).src, name: RESOURCES[k as ResourceKey]?.name ?? k, qty: q });
  for (const [k, q] of Object.entries(g.herbs)) if (q && q > 0) out.push({ src: resolveItemArt("crop", k).src, name: CROPS[k as keyof typeof CROPS]?.name ?? k, qty: q });
  for (const [k, q] of Object.entries(g.seeds)) if (q && q > 0) out.push({ src: resolveItemArt("seed", k).src, name: `${CROPS[k as keyof typeof CROPS]?.name ?? k} seed`, qty: q });
  if (g.stones > 0) out.push({ name: "Spirit Stones", qty: g.stones });
  return out;
}

// ---------------------------------------------------------------- ink stand-ins (tools and targets)

const PICK = (
  <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true">
    <path d="M30 56 L30 14" stroke="#5b3d22" strokeWidth="4" strokeLinecap="round" />
    <path d="M30 56 L30 14" stroke="#8a6338" strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
    <path d="M6 18 C 16 8, 44 8, 54 18 C 44 13, 16 13, 6 18 Z" fill="#2a2a30" stroke="#c9c2b2" strokeWidth=".8" />
    <path d="M26 10 h8 v7 h-8 z" fill="#3a3a42" />
  </svg>
);
const AXE = (
  <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true">
    <path d="M30 56 L30 12" stroke="#5b3d22" strokeWidth="4" strokeLinecap="round" />
    <path d="M30 56 L30 12" stroke="#8a6338" strokeWidth="1.4" strokeLinecap="round" opacity=".8" />
    <path d="M31 10 C 44 8, 52 14, 54 26 C 46 22, 38 22, 31 24 Z" fill="#2a2a30" stroke="#c9c2b2" strokeWidth=".8" />
  </svg>
);

/** The ore itself (its own illustration is a lump of rock with the seam in it), a big one and a smaller one behind. */
const OreStandIn: React.FC<{ ore?: string }> = ({ ore }) =>
  ore ? (
    <div className="relative h-full w-full">
      <img src={ore} alt="" decoding="async" className="gs-ore-back absolute bottom-[4%] left-0 h-[58%] w-[58%] object-contain object-bottom" />
      <img src={ore} alt="" decoding="async" className="absolute bottom-0 right-0 h-[96%] w-[84%] object-contain object-bottom" />
    </div>
  ) : (
    <div className="grid h-full w-full place-items-end justify-center">
      <Seal glyph="礦" tone="ink" size={52} />
    </div>
  );

/** A chopping stump with the wood across it (the wood's own illustration). */
const WoodStandIn: React.FC<{ wood?: string }> = ({ wood }) => (
  <div className="relative h-full w-full">
    <svg viewBox="0 0 100 60" className="absolute inset-x-0 bottom-0 h-[46%] w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <linearGradient id="gs-stump" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#241d17" />
          <stop offset=".5" stopColor="#4d3f31" />
          <stop offset="1" stopColor="#1d1713" />
        </linearGradient>
      </defs>
      <path d="M18 20 L 16 56 C 30 61, 70 61, 84 56 L 82 20 Z" fill="url(#gs-stump)" />
      <path d="M10 60 C 14 54, 16 52, 18 48 M90 60 C 86 54, 84 52, 82 48" fill="none" stroke="#1d1713" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="50" cy="20" rx="32" ry="8" fill="#b89a6c" />
      <ellipse cx="50" cy="20" rx="22" ry="5" fill="none" stroke="#7d6242" strokeWidth="1" />
      <ellipse cx="50" cy="20" rx="12" ry="2.6" fill="none" stroke="#7d6242" strokeWidth="1" />
      <path d="M34 34 C 36 44, 34 50, 36 56 M62 32 C 60 42, 63 48, 61 56" fill="none" stroke="#0f0c0a" strokeWidth="1.2" opacity=".55" />
    </svg>
    {wood ? (
      <img src={wood} alt="" decoding="async" className="gs-wood absolute" />
    ) : (
      <div className="absolute inset-x-0 top-0 grid place-items-center">
        <Seal glyph="木" tone="ink" size={40} />
      </div>
    )}
  </div>
);

/** The herbs themselves (their illustration), a patch of two or three. */
const HerbStandIn: React.FC<{ herb?: string }> = ({ herb }) =>
  herb ? (
    <div className="relative h-full w-full">
      <img src={herb} alt="" decoding="async" className="absolute bottom-0 left-[2%] h-[62%] w-[62%] object-contain object-bottom opacity-80" style={{ transform: "scaleX(-1)" }} />
      <img src={herb} alt="" decoding="async" className="absolute bottom-0 right-0 h-[88%] w-[88%] object-contain object-bottom" />
    </div>
  ) : (
    <div className="grid h-full w-full place-items-end justify-center">
      <Seal glyph="草" tone="jade" size={44} />
    </div>
  );

/** A snare: a bent sapling holding a noose over a little bait. */
const SnareStandIn: React.FC<{ springRef: (el: HTMLDivElement | null) => void }> = ({ springRef }) => (
  <div className="relative h-full w-full">
    <div ref={springRef} className="absolute inset-0" style={{ transformOrigin: "22% 100%" }}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <path d="M22 100 C 22 70, 30 40, 58 22 C 70 16, 80 18, 84 24" fill="none" stroke="#3b2c1e" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M26 72 l -8 -6 M30 52 l 8 -8 M44 32 l -4 -9" stroke="#3b2c1e" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M84 24 L 84 70" stroke="#c8b48a" strokeWidth="1.2" />
      </svg>
    </div>
    <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <ellipse cx="84" cy="92" rx="14" ry="5" fill="none" stroke="#c8b48a" strokeWidth="1.6" />
      <circle cx="84" cy="93" r="2.6" fill="#9c4a2a" />
      <path d="M70 100 C 72 92, 70 88, 66 84 M98 100 C 96 93, 98 89, 100 86 M8 100 C 10 94, 8 90, 4 87" fill="none" stroke="#1b1714" strokeWidth="1.3" strokeLinecap="round" opacity=".8" />
    </svg>
  </div>
);

// ---------------------------------------------------------------------------------- the scene

/** Where you stand: right up to the vein, stump or herbs; back on the bank or in cover by the snare. */
const HERO_LEFT: Record<GatheringSkillId, string> = { mining: "27%", logging: "27%", foraging: "30%", fishing: "8%", hunting: "10%" };

export const GatherStage: React.FC<GatherStageProps> = ({ game, node, actionMs, elapsedMs, heroPortrait, backdrop, className }) => {
  const skill = node.skill;
  const reduced = useReducedMotion();
  const rig = useRef<Rig>({ hero: null, tool: null, target: null, targetFlash: null, fx: null, float: null, rod: null, spring: null, poseA: null, poseB: null }).current;
  const world = useRef<HTMLDivElement>(null);

  const [poseIdA, poseIdB] = POSES[skill];
  const poseA = artFor("figures/gather", poseIdA);
  const poseB = artFor("figures/gather", poseIdB);
  const targetArt = TARGET[skill] ? artFor("figures/targets", TARGET[skill]!) : undefined;
  const itemArt = resolveItemArt("resource", node.primaryDrop.key).src;

  // The stroke rhythm, anchored to the action's own clock (re-anchored when the game reports in).
  const anchor = useRef(performance.now() - elapsedMs);
  const live = useRef({ actionMs, skill, reduced });
  live.current = { actionMs, skill, reduced };
  useLayoutEffect(() => {
    const want = performance.now() - elapsedMs;
    // Small drift is the 1-second tick; only a real jump (resumed, a new action length) moves the beat.
    if (Math.abs(want - anchor.current) > 400) anchor.current = want;
  }, [elapsedMs]);

  useEffect(() => {
    let timer = 0;
    let lastStroke = -1;
    const loop = () => {
      const { actionMs: ams, skill: sk, reduced: rd } = live.current;
      const n = strokesPer(ams, sk);
      const now = performance.now();
      const pos = (((now - anchor.current) % ams) + ams) % ams;
      const cycle = Math.floor((now - anchor.current) / ams);
      // Strokes land at k/n of the action (k = 1..n), so the last one lands as it completes.
      const gap = ams / n;
      const k = Math.floor((pos + STROKE_MS * 0.55) / gap); // the stroke whose contact is next
      const contactAt = k * gap - STROKE_MS * 0.55;
      const id = cycle * 100 + k;
      if (k >= 1 && k <= n && pos >= contactAt && id !== lastStroke && !document.hidden) {
        lastStroke = id;
        stroke(rig, sk, rd, k === n, world.current);
      }
      timer = window.setTimeout(loop, 60);
    };
    timer = window.setTimeout(loop, 120);
    return () => window.clearTimeout(timer);
  }, [rig]);

  // The yield: when the game completes an action, its items pop out of the spot and fly to the reward box.
  const lastAt = useRef(game.lifeSkills.lastGather?.at ?? 0);
  useEffect(() => {
    const g = game.lifeSkills.lastGather;
    if (!g || g.at <= lastAt.current) return;
    lastAt.current = g.at;
    // Offline catch-up, or a window over the scene (the top bar's shortcut shows the "+N"): no fireworks.
    if (g.nodeId !== node.id || Date.now() - g.at > 4000 || windowOpen()) return;
    yieldFx(rig, skill, reduced, world.current);
    const t = rig.target?.getBoundingClientRect();
    const items = itemsOf(g);
    if (t && items.length) emitItemBurst(items, { x: t.left + t.width * 0.5, y: t.top + t.height * (skill === "fishing" ? 0.2 : 0.4) });
  }, [game.lifeSkills.lastGather, node.id, rig, skill, reduced]);

  const sky = backdrop ?? inkMountains;
  const skyBg = backdrop ? `url(${sky})` : `url(${sky}), linear-gradient(var(--paper-4), var(--paper-2))`;
  const tool = skill === "mining" ? PICK : skill === "logging" ? AXE : null;
  const mask = (src?: string): React.CSSProperties | undefined => (src ? { WebkitMaskImage: `url(${src})`, maskImage: `url(${src})` } : undefined);

  // Target box per craft (the tree is tall, the herb patch and snare low).
  const targetBox: React.CSSProperties =
    skill === "logging"
      ? { right: "14%", bottom: 8, width: 110, height: 100 }
      : skill === "mining"
        ? { right: "13%", bottom: 8, width: 124, height: 98 }
        : skill === "foraging"
          ? { right: "17%", bottom: 10, width: 100, height: 88 }
          : skill === "hunting"
            ? { right: "8%", bottom: 8, width: 112, height: 92 }
            : { left: "calc(78% - 8px)", bottom: 22, width: 16, height: 22 }; // fishing: the float, where the line ends

  return (
    <div className={cx("hs-stage gs-stage relative h-[150px] overflow-hidden rounded-md border border-ink/15", className)} aria-hidden="true">
      <div ref={world} className="absolute inset-0">
        <div className="absolute inset-0 overflow-hidden">
          <div className="hs-tile gs-sky" style={{ left: 0, width: "100%", backgroundImage: skyBg }} />
        </div>
        <div className="hs-wash absolute inset-0" />
        <div className="hs-shade absolute inset-0" />
        {skill === "fishing" && (
          <div className="gs-water absolute bottom-0 right-0">
            <svg viewBox="0 0 200 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <path className="gs-wave" d="M0 9 C 25 6, 45 12, 70 9 S 120 6, 150 9 S 185 12, 200 9" fill="none" stroke="#f2ede2" strokeWidth="1.1" opacity=".55" vectorEffect="non-scaling-stroke" />
              <path className="gs-wave gs-wave-b" d="M10 19 C 40 16, 60 22, 95 19 S 150 16, 190 19" fill="none" stroke="#f2ede2" strokeWidth="1" opacity=".35" vectorEffect="non-scaling-stroke" />
              <path className="gs-wave" d="M30 29 C 60 27, 90 31, 120 29 S 170 27, 200 29" fill="none" stroke="#f2ede2" strokeWidth=".9" opacity=".25" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        )}
        <div className="hs-groundline absolute inset-x-0" style={skill === "fishing" ? { opacity: 0 } : undefined} />
        {skill !== "fishing" && <div className="hs-tufts absolute bottom-0 left-0" style={{ backgroundImage: TUFTS }} />}

        {/* What you work on */}
        <div ref={(el) => void (rig.target = el)} className="absolute z-[1]" style={{ ...targetBox, transformOrigin: "50% 100%" }}>
          {skill === "fishing" ? (
            <div ref={(el) => void (rig.float = el)} className="gs-float absolute inset-0" />
          ) : targetArt ? (
            <img src={targetArt} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
          ) : skill === "mining" ? (
            <OreStandIn ore={itemArt} />
          ) : skill === "logging" ? (
            <WoodStandIn wood={itemArt} />
          ) : skill === "foraging" ? (
            <HerbStandIn herb={itemArt} />
          ) : (
            <SnareStandIn springRef={(el) => void (rig.spring = el)} />
          )}
          {skill !== "fishing" && (
            <div
              ref={(el) => void (rig.targetFlash = el)}
              className="gs-flash absolute inset-0"
              style={targetArt ? mask(targetArt) : (skill === "foraging" || skill === "mining") && itemArt ? mask(itemArt) : undefined}
            />
          )}
        </div>

        {/* The rod and line (fishing) */}
        {skill === "fishing" && (
          <svg className="pointer-events-none absolute inset-0 z-[2] h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <g ref={(el) => void (rig.rod = el)} style={{ transformOrigin: "30% 70%", transformBox: "view-box" }}>
              <path d="M30 70 Q 52 24, 74 14" fill="none" stroke="#3b2c1e" strokeWidth="2.2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
              <path d="M74 14 L 78 79" fill="none" stroke="#efe6d2" strokeWidth="0.8" vectorEffect="non-scaling-stroke" opacity=".85" />
            </g>
          </svg>
        )}

        {/* You */}
        <div className="absolute z-[2]" style={{ left: HERO_LEFT[skill], bottom: 8 }}>
          <div className="hs-shadow" style={{ width: 70 }} />
          <div ref={(el) => void (rig.hero = el)} style={{ transformOrigin: "50% 100%" }}>
            <div className="hs-idle">
              {poseA ? (
                <div className="relative" style={{ height: 124, width: 124 * 0.8 }}>
                  <img ref={(el) => void (rig.poseA = el)} src={poseA} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
                  {poseB && <img ref={(el) => void (rig.poseB = el)} src={poseB} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />}
                </div>
              ) : (
                <div className="hs-vignette relative" style={{ width: 80, height: 112 }}>
                  {heroPortrait ? (
                    <img src={heroPortrait} alt="" decoding="async" className="h-full w-full object-cover" />
                  ) : (
                    <div className="grid h-full w-full place-items-center">
                      <Seal glyph="主" tone="vermilion" size={38} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          {skill === "hunting" && (
            <svg className="gs-cover" viewBox="0 0 110 46" preserveAspectRatio="none" aria-hidden="true">
              <g fill="none" stroke="#2a3324" strokeLinecap="round">
                <path d="M8 46 C 10 30, 6 18, 2 8" strokeWidth="2" />
                <path d="M16 46 C 18 28, 24 16, 30 6" strokeWidth="1.8" />
                <path d="M26 46 C 26 34, 22 24, 18 16" strokeWidth="1.5" />
                <path d="M44 46 C 46 30, 42 20, 38 12" strokeWidth="1.7" />
                <path d="M58 46 C 58 32, 62 20, 68 10" strokeWidth="2" />
                <path d="M72 46 C 74 34, 70 26, 66 20" strokeWidth="1.4" />
                <path d="M86 46 C 88 30, 94 20, 100 12" strokeWidth="1.8" />
                <path d="M98 46 C 98 36, 102 30, 108 24" strokeWidth="1.4" />
              </g>
            </svg>
          )}
          {/* The tool in your hands (until the painted poses hold their own). */}
          {tool && !poseA && (
            <div className="gs-tool-slot absolute" style={{ right: -10, bottom: 50 }}>
              <div ref={(el) => void (rig.tool = el)} className="gs-tool" style={{ transform: "rotate(-12deg)" }}>
                {tool}
              </div>
            </div>
          )}
        </div>

        <div ref={(el) => void (rig.fx = el)} className="pointer-events-none absolute inset-0 z-[3]" />
      </div>
    </div>
  );
};

/** The same ink grass strip as the hunting scene. */
const TUFTS = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='26' viewBox='0 0 160 26'><g fill='none' stroke='#1b1714' stroke-linecap='round'><path d='M8 26 C9 19 7 15 4 12' stroke-width='1.4'/><path d='M10 26 C11 20 13 16 17 13' stroke-width='1.2'/><path d='M70 26 C71 21 69 18 67 16' stroke-width='1.2'/><path d='M118 26 C118 18 115 13 111 10' stroke-width='1.5'/><path d='M120 26 C121 19 124 14 129 11' stroke-width='1.3'/></g><g fill='#1b1714'><ellipse cx='42' cy='24.5' rx='6' ry='2.2' opacity='.55'/><ellipse cx='97' cy='25' rx='4' ry='1.6' opacity='.5'/></g></svg>`
)}")`;
