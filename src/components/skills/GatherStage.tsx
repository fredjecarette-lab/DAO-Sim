// The gathering scene (Character › Life › a gathering skill, while it runs): you at work on a strip of
// the region's painting, like the hunting scene, at a hand-drawn spot that looks like what it yields
// (gatherArt.tsx: the rock, the tree, the herbs, the water, the snare).
//
// Every blow lands on the action's own clock and leaves a mark: cracks spread through the rock, sparks
// and stone chips fly and bounce; the notch in the trunk deepens, chips fly, the crown shakes and loose
// leaves drift down; the herbs sway and glow as you reach for one; the float dips and rings spread; the
// bush by the snare rustles. When the game completes an action (lifeSkills.lastGather) the spot gives up
// what it really yielded: each item breaks out as its own illustration, lands with a bounce and a glint,
// then flies into the loot feed. The rock's cracks then close, the notch heals, a plucked bud regrows.
//
// Like HuntStage, nothing re-renders per frame: everything runs on the Web Animations API against refs,
// transform and opacity (and the cracks' dash offset) only.

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { GameState, GatheringNodeDef, GatheringSkillId, ResourceKey } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { heroExtraPoses } from "../../data/workPoses";
import { RESOURCES } from "../../data/craftingData";
import { CROPS } from "../../data/gameData";
import { resolveItemArt } from "../ui/ItemIcon";
import { windowOpen } from "../../utils/windowNav";
import { boxIn, debris, dropItems, leaf, levelBurst, play, puffs, ring, rustleLeaves, sparks, swingTrail } from "./sceneFx";
import { useLevelBurst } from "./useLevelBurst";
import inkMountains from "../../art/ink-mountains.webp";
import { Seal, cx } from "../ui";
import { SceneWeather } from "../world/SceneWeather";
import {
  FISH_TINT,
  NOTCH_AT,
  PlantNode,
  RockNode,
  SnareNode,
  TreeNode,
  mix,
  plantOf,
  rockOf,
  speckColour,
  treeOf,
  type PlantRefs,
  type RockRefs,
  type SnareRefs,
  type TreeRefs,
} from "./gatherArt";
import { SpiritPetFigure } from "./SpiritPetFigure";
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

/** Pieces in the pile of gathered items, and where it lies (left edge, % of the scene). */
const HEAP_MAX = 6;
const HEAP_LEFT: Record<GatheringSkillId, string> = { mining: "4%", logging: "5%", foraging: "6%", fishing: "30%", hunting: "33%" };

/** How long one stroke takes; its blow lands at CONTACT of it. */
const STROKE_MS = 760;
const CONTACT = 0.55;
const strokesPer = (actionMs: number, skill: GatheringSkillId) =>
  skill === "fishing" || skill === "hunting" ? Math.max(1, Math.min(4, Math.round(actionMs / 1800))) : Math.max(1, Math.min(6, Math.round(actionMs / 1250)));

/** An extra stance (breather, or a look at the yield) lasts this long, and comes at most this often. */
const EXTRA_HOLD_MS = 1500;
const EXTRA_EVERY_MS = 7000;

/** Where you stand: up to the rock, the trunk or the herbs; back on the bank, or in cover away from the snare. */
const HERO_LEFT: Record<GatheringSkillId, string> = { mining: "21%", logging: "34%", foraging: "29%", fishing: "6%", hunting: "8%" };
/** Where the painted rod's tip sits in each fishing pose (fractions of the picture), so the line hangs from it. */
const ROD_TIP = { cast: { x: 0.966, y: 0.144 }, reel: { x: 0.858, y: 0.23 } };
/** Where your spirit pet keeps you company: in front of you, the otter out in the water. */
const PET_AT: Record<GatheringSkillId, React.CSSProperties> = {
  mining: { left: "calc(21% - 34px)", bottom: 3 },
  logging: { left: "calc(34% - 34px)", bottom: 3 },
  foraging: { left: "calc(29% - 34px)", bottom: 3 },
  hunting: { left: "1%", bottom: 3 },
  fishing: { left: "50%", bottom: 4 },
};
/** The spot's box (the drawings keep their own aspect inside it). */
const SPOT_BOX: Record<GatheringSkillId, React.CSSProperties> = {
  mining: { right: "8%", bottom: 6, width: 138, height: 98 },
  logging: { right: "15%", bottom: 4, width: 112, height: 148 },
  foraging: { right: "11%", bottom: 6, width: 112, height: 90 },
  hunting: { right: "5%", bottom: 6, width: 124, height: 100 },
  fishing: { left: "calc(76% - 8px)", bottom: 24, width: 16, height: 12 },
};

export interface GatherStageProps {
  game: GameState;
  node: GatheringNodeDef;
  /** One action's length, and how far into the current one you are (ms). */
  actionMs: number;
  elapsedMs: number;
  heroPortrait?: string;
  backdrop?: string;
  /** The region (its weather drifts through the scene). */
  region?: string;
  /** A companion working here too (the craft's overseer, in their painted cut-out); `alone`: they work it
   *  in your place, while you are elsewhere. */
  /** Who works here with you (or alone): their figure, and their two work poses at their own craft once painted. */
  worker?: { figure: string; name: string; alone: boolean; poses?: [string, string] };
  /** This craft's overseer, when they run the same spot you are at: a separate post from the companion beside you, so
   *  they stand further back on their own, never in the companion's place. */
  overseer?: { figure: string; name: string; poses?: [string, string] };
  className?: string;
}

interface Rig {
  world: HTMLDivElement | null;
  hero: HTMLDivElement | null;
  tool: HTMLDivElement | null;
  spot: HTMLDivElement | null;
  flash: HTMLDivElement | null;
  fx: HTMLDivElement | null;
  float: HTMLDivElement | null;
  rod: SVGGElement | null;
  line: SVGPathElement | null;
  poseA: HTMLImageElement | null;
  poseB: HTMLImageElement | null;
  /** The extra stances showing now and then: a breather, and a look over the yield. */
  poseRest: HTMLImageElement | null;
  poseYield: HTMLImageElement | null;
  mateA: HTMLImageElement | null;
  mateB: HTMLImageElement | null;
  ovA: HTMLImageElement | null;
  ovB: HTMLImageElement | null;
}

function useReducedMotion(): boolean {
  const ref = useRef(typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  return ref.current;
}

// ---------------------------------------------------------------------------------- the scene

export const GatherStage: React.FC<GatherStageProps> = ({ game, node, actionMs, elapsedMs, heroPortrait, backdrop, region, worker, overseer, className }) => {
  const skill = node.skill;
  const key = node.primaryDrop.key;
  const reduced = useReducedMotion();
  const rig = useRef<Rig>({ world: null, hero: null, tool: null, spot: null, flash: null, fx: null, float: null, rod: null, line: null, poseA: null, poseB: null, poseRest: null, poseYield: null, mateA: null, mateB: null, ovA: null, ovB: null }).current;
  const rock = useRef<RockRefs>({ cracks: [], glints: null });
  const tree = useRef<TreeRefs>({ crown: null, notch: null });
  const plant = useRef<PlantRefs>({ buds: [], sway: null });
  const snare = useRef<SnareRefs>({ spring: null, bush: null });
  // What you've gathered this sitting piles up on the ground beside you (a few pieces, then it just grows
  // taller in your imagination). It starts afresh at a new spot.
  const [heap, setHeap] = useState<{ id: number; src?: string; x: number; rot: number; y: number }[]>([]);
  const heapId = useRef(0);
  const addToHeap = (src?: string) => {
    if (!src) return;
    setHeap((h) => {
      if (h.length >= HEAP_MAX) return h;
      const i = h.length;
      const row = i < 4 ? 0 : 1;
      const x = row === 0 ? i * 15 + (Math.random() - 0.5) * 4 : 8 + (i - 4) * 15 + (Math.random() - 0.5) * 4;
      return [...h, { id: heapId.current++, src, x, y: row * 10, rot: (Math.random() - 0.5) * 50 }];
    });
  };
  useEffect(() => setHeap([]), [node.id]);
  // Marks that build up through an action (cracks, the notch) and are undone when it yields.
  const marks = useRef<Animation[]>([]);
  const picked = useRef(0);

  const [poseIdA, poseIdB] = POSES[skill];
  // The painted poses are yours; an overseer working alone stands in their own cut-out instead.
  // A painted prop for what you work on, when Gemini has painted it (props/gather/<item id>, the snare as "snare");
  // until then the drawn one (gatherArt.tsx).
  const propArt = artFor("props/gather", skill === "hunting" ? "snare" : key, "mid");
  // Alone, an overseer works in their own two poses when painted (else stands in their figure).
  const poseA = worker?.alone ? worker.poses?.[0] : artFor("figures/gather", poseIdA, "mid");
  const poseB = worker?.alone ? worker.poses?.[1] : artFor("figures/gather", poseIdB, "mid");
  // Your breather and your look at the yield, now and then (not for an overseer alone).
  const extra = worker?.alone ? {} : heroExtraPoses(skill);
  const holdUntil = useRef(0);
  const lastExtra = useRef(performance.now());
  const extras = useRef(0);
  const matePoses = worker && !worker.alone ? worker.poses : undefined;
  const paintedRod = skill === "fishing" && !!poseA;

  // A level reached while you watch: the moment lands on you (sceneFx.levelBurst).
  useLevelBurst(skill, (level) => levelBurst(rig.fx, rig.world, rig.hero, level));

  // Fishing with the painted poses: the line runs from the rod tip in whichever pose shows to the float,
  // following the figure as it breathes, swaps pose and the float bobs.
  useEffect(() => {
    if (!paintedRod) return;
    let raf = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      const world = rig.world;
      const a = rig.poseA;
      if (!world || !a || !rig.line || !rig.float) return;
      // A breather or a look at the catch: the rod is out of hand, no line.
      if (performance.now() < holdUntil.current) {
        rig.line.setAttribute("d", "");
        return;
      }
      const k = rig.poseB ? Number(getComputedStyle(rig.poseB).opacity) || 0 : 0;
      const img = boxIn(a, world);
      const tx = img.x + img.w * (ROD_TIP.cast.x + (ROD_TIP.reel.x - ROD_TIP.cast.x) * k);
      const ty = img.y + img.h * (ROD_TIP.cast.y + (ROD_TIP.reel.y - ROD_TIP.cast.y) * k);
      const f = boxIn(rig.float, world);
      const fx = f.x + f.w / 2;
      const fy = f.y + f.h * 0.3;
      // Slack while waiting (it hangs from the tip and lies flat into the float), straight while reeling in.
      const cx = tx + (fx - tx) * (0.3 + 0.2 * k);
      const cy = fy + (ty - fy) * 0.5 * k;
      rig.line.setAttribute("d", `M${tx.toFixed(1)} ${ty.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)}, ${fx.toFixed(1)} ${fy.toFixed(1)}`);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [paintedRod, rig]);

  /** One blow (k of n in this action). */
  const stroke = (k: number, n: number) => {
    const world = rig.world;
    if (!world) return;
    const H = world.clientHeight;
    const groundY = H - 9;
    const final = k === n;
    // An extra stance is showing: this stroke is a pause.
    if (performance.now() < holdUntil.current) return;
    // The action pose replaces the wind-up (one shows at a time; the cut-outs differ in outline).
    const swap = () => {
      // The companion beside you works in their own rhythm, a little behind yours.
      if (rig.mateA && rig.mateB) {
        play(rig.mateB, [{ opacity: 0 }, { opacity: 0, offset: 0.38 }, { opacity: 1, offset: 0.44 }, { opacity: 1, offset: 0.8 }, { opacity: 0, offset: 0.86 }], { duration: STROKE_MS, delay: 280 });
        play(rig.mateA, [{ opacity: 1 }, { opacity: 1, offset: 0.38 }, { opacity: 0, offset: 0.44 }, { opacity: 0, offset: 0.8 }, { opacity: 1, offset: 0.86 }], { duration: STROKE_MS, delay: 280 });
      }
      // The overseer at the same spot keeps their own, slower rhythm.
      if (rig.ovA && rig.ovB) {
        play(rig.ovB, [{ opacity: 0 }, { opacity: 0, offset: 0.38 }, { opacity: 1, offset: 0.44 }, { opacity: 1, offset: 0.8 }, { opacity: 0, offset: 0.86 }], { duration: STROKE_MS, delay: 560 });
        play(rig.ovA, [{ opacity: 1 }, { opacity: 1, offset: 0.38 }, { opacity: 0, offset: 0.44 }, { opacity: 0, offset: 0.8 }, { opacity: 1, offset: 0.86 }], { duration: STROKE_MS, delay: 560 });
      }
      if (!rig.poseB) return;
      play(rig.poseB, [{ opacity: 0 }, { opacity: 0, offset: 0.38 }, { opacity: 1, offset: 0.44 }, { opacity: 1, offset: 0.8 }, { opacity: 0, offset: 0.86 }], { duration: STROKE_MS });
      play(rig.poseA, [{ opacity: 1 }, { opacity: 1, offset: 0.38 }, { opacity: 0, offset: 0.44 }, { opacity: 0, offset: 0.8 }, { opacity: 1, offset: 0.86 }], { duration: STROKE_MS });
    };
    const sp = boxIn(rig.spot, world);
    if (skill === "mining" || skill === "logging") {
      if (!reduced) {
        play(rig.hero, [
          { transform: "none", easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" },
          { transform: "translate3d(-6px, -2px, 0) rotate(-4deg)", offset: 0.4, easing: "cubic-bezier(0.6, 0, 0.9, 0.5)" },
          { transform: "translate3d(18px, 1px, 0) rotate(4deg)", offset: CONTACT },
          { transform: "translate3d(18px, 1px, 0) rotate(4deg)", offset: 0.64, easing: "ease-out" },
          { transform: "none" },
        ], { duration: STROKE_MS });
        play(rig.tool, [
          { transform: "rotate(-12deg)", easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" },
          { transform: "rotate(-80deg)", offset: 0.4, easing: "cubic-bezier(0.7, 0, 0.9, 0.4)" },
          { transform: "rotate(96deg)", offset: CONTACT },
          { transform: "rotate(88deg)", offset: 0.66, easing: "ease-out" },
          { transform: "rotate(-12deg)" },
        ], { duration: STROKE_MS });
      }
      swap();
      if (!reduced && rig.tool) {
        window.setTimeout(() => {
          const t = boxIn(rig.tool, world);
          swingTrail(rig.fx, t.x + t.w * 0.55, t.y + t.h * 0.75, skill === "mining" ? rockOf(key).tint.light : "#f2ead6");
        }, STROKE_MS * 0.42);
      }
      window.setTimeout(() => {
        if (skill === "mining") {
          const p = rockOf(key);
          const hitX = sp.x + sp.w * 0.2;
          const hitY = sp.y + sp.h * 0.55;
          if (!reduced) play(rig.spot, [{ transform: "none" }, { transform: "translate3d(3px, 0, 0) scale(1.015, 0.985)", offset: 0.15 }, { transform: "translate3d(-2px, 0, 0)", offset: 0.45 }, { transform: "translate3d(1px, 0, 0)", offset: 0.7 }, { transform: "none" }], { duration: 320 });
          // The next crack runs through the rock.
          const crack = rock.current.cracks[(k - 1) % Math.max(1, rock.current.cracks.length)];
          const ca = play(crack, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 160, easing: "ease-out", fill: "forwards" });
          if (ca) marks.current.push(ca);
          play(rig.flash, [{ opacity: 0 }, { opacity: final ? 0.85 : 0.5, offset: 0.12 }, { opacity: 0 }], { duration: final ? 500 : 300 });
          sparks(rig.fx, hitX, hitY, p.tint.light, final ? 10 : 6);
          debris(rig.fx, hitX, hitY, groundY, [p.stone[0], p.stone[1], p.tint.main], final ? 7 : 4, -1, "stone");
          if (final) puffs(rig.fx, sp.x + sp.w * 0.5, groundY - 2, "dust", 6);
        } else {
          const p = treeOf(key);
          const hitX = sp.x + sp.w * NOTCH_AT.x;
          const hitY = sp.y + sp.h * NOTCH_AT.y;
          // The notch deepens blow by blow; the crown shudders and sheds a leaf or two.
          const depth = 0.25 + 0.75 * (k / n);
          const na = play(tree.current.notch, [{ transform: `scaleX(${0.25 + 0.75 * ((k - 1) / n)})` }, { transform: `scaleX(${depth})` }], { duration: 120, fill: "forwards", easing: "ease-out" });
          if (na) marks.current.push(na);
          if (!reduced) {
            play(rig.spot, [{ transform: "none" }, { transform: "translate3d(2px, 0, 0)", offset: 0.15 }, { transform: "translate3d(-1px, 0, 0)", offset: 0.5 }, { transform: "none" }], { duration: 260 });
            const amp = final ? 3.2 : 1.6;
            play(tree.current.crown, [{ transform: "rotate(0deg)" }, { transform: `rotate(${amp}deg)`, offset: 0.18 }, { transform: `rotate(${-amp * 0.6}deg)`, offset: 0.42 }, { transform: `rotate(${amp * 0.3}deg)`, offset: 0.66 }, { transform: "rotate(0deg)" }], { duration: final ? 1100 : 800, easing: "ease-out" });
          }
          play(rig.flash, [{ opacity: 0 }, { opacity: final ? 0.6 : 0.35, offset: 0.12 }, { opacity: 0 }], { duration: 280 });
          debris(rig.fx, hitX, hitY, groundY, ["#e8d2a2", "#cdb084", mix(p.bark, "#ffffff", 0.3)], final ? 7 : 4, -1, "wood");
          const nLeaves = p.kind === "bamboo" || p.kind === "conifer" ? (final ? 3 : 1) : final ? 4 : 2;
          for (let i = 0; i < nLeaves; i++) {
            window.setTimeout(() => leaf(rig.fx, sp.x + sp.w * (0.2 + Math.random() * 0.6), sp.y + sp.h * (0.1 + Math.random() * 0.25), groundY, Math.random() < 0.3 && p.accent ? p.accent : p.leaf), i * 120);
          }
        }
      }, STROKE_MS * CONTACT);
    } else if (skill === "foraging") {
      const p = plantOf(key);
      if (!reduced) {
        play(rig.hero, [
          { transform: "none", easing: "ease-in-out" },
          { transform: "translate3d(12px, 6px, 0) rotate(6deg)", offset: 0.45 },
          { transform: "translate3d(12px, 6px, 0) rotate(6deg)", offset: 0.62, easing: "ease-in-out" },
          { transform: "none" },
        ], { duration: STROKE_MS * 1.4 });
        play(plant.current.sway, [{ transform: "none" }, { transform: "rotate(-3deg)", offset: 0.3 }, { transform: "rotate(2deg)", offset: 0.6 }, { transform: "none" }], { duration: 1100, delay: STROKE_MS * 0.4, easing: "ease-in-out" });
      }
      swap();
      // The bud you reach for brightens.
      const bud = plant.current.buds[picked.current % 3];
      play(bud, [{ transform: "scale(1)" }, { transform: "scale(1.16)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 700, delay: STROKE_MS * 0.4, easing: "ease-in-out" });
      window.setTimeout(() => {
        const b = boxIn(bud, world);
        puffs(rig.fx, b.x + b.w / 2, b.y + b.h / 2, "mote", final ? 8 : 4, p.tint.light);
      }, STROKE_MS * 0.5);
    } else if (skill === "fishing") {
      // A bite: the float dips, rings spread, the rod twitches.
      play(rig.float, [{ transform: "none" }, { transform: "translate3d(0, 5px, 0)", offset: 0.25, easing: "ease-in" }, { transform: "translate3d(0, -1px, 0)", offset: 0.55 }, { transform: "none" }], { duration: 900 });
      if (!reduced) play(rig.rod, [{ transform: "none" }, { transform: "rotate(3deg)", offset: 0.3 }, { transform: "none" }], { duration: 700 });
      const f = boxIn(rig.float, world);
      ring(rig.fx, f.x + f.w / 2, f.y + f.h);
      window.setTimeout(() => ring(rig.fx, f.x + f.w / 2, f.y + f.h), 260);
      swap();
    } else {
      // Trapping: the bush by the snare stirs; you lean in to watch.
      if (!reduced) {
        play(rig.hero, [{ transform: "none" }, { transform: "translate3d(4px, 2px, 0) rotate(2deg)", offset: 0.4 }, { transform: "translate3d(4px, 2px, 0) rotate(2deg)", offset: 0.7 }, { transform: "none" }], { duration: 1400, easing: "ease-in-out" });
        play(snare.current.bush, [{ transform: "none" }, { transform: "rotate(3deg)", offset: 0.15 }, { transform: "rotate(-2.5deg)", offset: 0.35 }, { transform: "rotate(1.5deg)", offset: 0.55 }, { transform: "none" }], { duration: 900, delay: 200 });
      }
      // Something moves in the cover: a leaf or two shaken loose.
      const sb = boxIn(rig.spot, world);
      window.setTimeout(() => rustleLeaves(rig.fx, sb.x + sb.w * 0.82, sb.y + sb.h * 0.62, world.clientHeight - 9, BUSH_LEAVES, 2), 260);
      swap();
    }
  };

  /** Now and then (at most every few seconds), after a yield: a breather, or a look at what came in. */
  const showExtra = () => {
    const now = performance.now();
    if (reduced || now - lastExtra.current < EXTRA_EVERY_MS || !rig.poseA) return;
    const breather = extras.current % 3 === 2;
    const x = breather ? rig.poseRest ?? rig.poseYield : rig.poseYield ?? rig.poseRest;
    const a = rig.poseA;
    if (!x || !a) return;
    lastExtra.current = now;
    extras.current += 1;
    holdUntil.current = now + EXTRA_HOLD_MS;
    // The stance fades in over the work poses, holds, and gives way again.
    rig.poseB?.getAnimations().forEach((an) => an.cancel());
    a.getAnimations().forEach((an) => an.cancel());
    play(x, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.88 }, { opacity: 0 }], { duration: EXTRA_HOLD_MS });
    play(a, [{ opacity: 0 }, { opacity: 0, offset: 0.88 }, { opacity: 1 }], { duration: EXTRA_HOLD_MS });
  };

  /** The action completes: the spot gives up the real yield, then mends. */
  const yieldNow = (items: { src?: string; name: string; qty: number }[]) => {
    const world = rig.world;
    if (!world) return;
    window.setTimeout(showExtra, 260);
    const groundY = world.clientHeight - 9;
    const sp = boxIn(rig.spot, world);
    if (skill === "mining") {
      dropItems(rig, items, { x: sp.x + sp.w * 0.32, y: sp.y + sp.h * 0.5 }, groundY, true, false, undefined, addToHeap);
      // The cracks close as the vein settles (a fresh face of rock).
      const done = marks.current.splice(0);
      window.setTimeout(() => {
        for (const c of rock.current.cracks) play(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: "ease-in" });
        window.setTimeout(() => done.forEach((a) => a.cancel()), 520);
      }, 700);
    } else if (skill === "logging") {
      dropItems(rig, items, { x: sp.x + sp.w * NOTCH_AT.x, y: sp.y + sp.h * NOTCH_AT.y }, groundY, true, false, undefined, addToHeap);
      const done = marks.current.splice(0);
      window.setTimeout(() => {
        play(tree.current.notch, [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }], { duration: 700 });
        window.setTimeout(() => done.forEach((a) => a.cancel()), 350);
      }, 600);
    } else if (skill === "foraging") {
      const bud = plant.current.buds[picked.current % 3];
      picked.current += 1;
      const b = boxIn(bud, world);
      play(bud, [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(0.2)", opacity: 0, offset: 0.25 }, { transform: "scale(0.2)", opacity: 0, offset: 0.55 }, { transform: "scale(1)", opacity: 1 }], { duration: 2600, easing: "ease-in-out" });
      puffs(rig.fx, b.x + b.w / 2, b.y + b.h / 2, "mote", 10, plantOf(key).tint.light);
      dropItems(rig, items, { x: b.x + b.w / 2, y: b.y + b.h / 2 }, groundY, true, false, undefined, addToHeap);
    } else if (skill === "fishing") {
      const f = boxIn(rig.float, world);
      puffs(rig.fx, f.x + f.w / 2, f.y + f.h, "drop", 14);
      ring(rig.fx, f.x + f.w / 2, f.y + f.h);
      if (!reduced) play(rig.rod, [{ transform: "none" }, { transform: "rotate(-8deg)", offset: 0.3 }, { transform: "rotate(2deg)", offset: 0.7 }, { transform: "none" }], { duration: 900, easing: "ease-out" });
      // The catch leaps out and lands on the bank.
      dropItems(rig, items, { x: f.x + f.w / 2, y: f.y }, groundY, true, true, world.clientWidth * 0.36, addToHeap);
    } else {
      if (!reduced) {
        play(snare.current.spring, [{ transform: "none" }, { transform: "rotate(-22deg)", offset: 0.22, easing: "cubic-bezier(0.2, 1.4, 0.4, 1)" }, { transform: "rotate(-17deg)", offset: 0.6 }, { transform: "none" }], { duration: 1500 });
        // The catch thrashes in the cover: the bush (or the painted snare) jolts.
        play(snare.current.bush, [{ transform: "none" }, { transform: "rotate(-4deg) translate3d(-1px, 0, 0)", offset: 0.12 }, { transform: "rotate(4deg)", offset: 0.3 }, { transform: "rotate(-3deg)", offset: 0.48 }, { transform: "rotate(2deg)", offset: 0.66 }, { transform: "none" }], { duration: 1000 });
      }
      // Every catch rustles a burst of leaves out of the cover (playtest: trapping had little to watch).
      rustleLeaves(rig.fx, sp.x + sp.w * 0.82, sp.y + sp.h * 0.62, groundY, BUSH_LEAVES, reduced ? 3 : 8);
      puffs(rig.fx, sp.x + sp.w * 0.6, groundY - 4, "dust", 8);
      dropItems(rig, items, { x: sp.x + sp.w * 0.6, y: sp.y + sp.h * 0.7 }, groundY, true, false, undefined, addToHeap);
    }
  };

  // The stroke rhythm, anchored to the action's own clock (re-anchored when the game reports in).
  const anchor = useRef(performance.now() - elapsedMs);
  const live = useRef({ actionMs, stroke });
  live.current = { actionMs, stroke };
  useLayoutEffect(() => {
    const want = performance.now() - elapsedMs;
    // Small drift is the 1-second tick; only a real jump (resumed, a new action length) moves the beat.
    if (Math.abs(want - anchor.current) > 400) anchor.current = want;
  }, [elapsedMs]);
  useEffect(() => {
    let timer = 0;
    let last = -1;
    const loop = () => {
      const { actionMs: ams, stroke: doStroke } = live.current;
      const n = strokesPer(ams, skill);
      const now = performance.now();
      const pos = (((now - anchor.current) % ams) + ams) % ams;
      const cycle = Math.floor((now - anchor.current) / ams);
      const gap = ams / n;
      // Strokes land at k/n of the action (k = 1..n), so the last one lands as it completes.
      const k = Math.floor((pos + STROKE_MS * CONTACT) / gap);
      const id = cycle * 100 + k;
      if (k >= 1 && k <= n && id !== last && !document.hidden) {
        last = id;
        doStroke(k, n);
      }
      timer = window.setTimeout(loop, 50);
    };
    timer = window.setTimeout(loop, 120);
    return () => window.clearTimeout(timer);
  }, [skill]);

  // A new spot: start clean.
  useEffect(() => {
    marks.current.splice(0).forEach((a) => a.cancel());
  }, [node.id]);

  // The yield: when the game completes an action, what it really brought in breaks out of the spot.
  const lastAt = useRef(game.lifeSkills.lastGather?.at ?? 0);
  const yieldRef = useRef(yieldNow);
  yieldRef.current = yieldNow;
  useEffect(() => {
    const g = game.lifeSkills.lastGather;
    if (!g || g.at <= lastAt.current) return;
    lastAt.current = g.at;
    // Offline catch-up, or a window over the scene (the top bar's shortcut shows the "+N"): no fireworks.
    if (g.nodeId !== node.id || Date.now() - g.at > 4000 || windowOpen() || document.hidden) return;
    yieldRef.current(itemsOf(g));
  }, [game.lifeSkills.lastGather, node.id]);

  const sky = backdrop ?? inkMountains;
  const skyBg = backdrop ? `url(${sky})` : `url(${sky}), linear-gradient(var(--paper-4), var(--paper-2))`;
  const tool = skill === "mining" ? PICK : skill === "logging" ? AXE : null;
  const fishTint = FISH_TINT[key] ?? "#3a4a52";

  return (
    <div className={cx("hs-stage gs-stage relative h-[150px] overflow-hidden rounded-md border border-ink/15", className)} aria-hidden="true">
      <div ref={(el) => void (rig.world = el)} className="absolute inset-0">
        <div className="absolute inset-0 overflow-hidden">
          <div className="hs-tile gs-sky" style={{ left: 0, width: "100%", backgroundImage: skyBg }} />
        </div>
        <div className="hs-wash absolute inset-0" />
        <div className="hs-shade absolute inset-0" />
        <SceneWeather region={region} />
        {skill === "fishing" && (
          <div className="gs-water absolute bottom-0 right-0">
            <svg viewBox="0 0 200 44" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <linearGradient id="gs-water-g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7d969c" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#1e2c30" stopOpacity="0.85" />
                </linearGradient>
              </defs>
              <rect x="0" y="0" width="200" height="44" fill="url(#gs-water-g)" />
              <path d="M0 1 L200 1" stroke="#f2ede2" strokeWidth="1.2" opacity=".5" vectorEffect="non-scaling-stroke" />
              <path className="gs-wave" d="M0 11 C 25 8, 45 14, 70 11 S 120 8, 150 11 S 185 14, 200 11" fill="none" stroke="#f2ede2" strokeWidth="1.1" opacity=".5" vectorEffect="non-scaling-stroke" />
              <path className="gs-wave gs-wave-b" d="M10 22 C 40 19, 60 25, 95 22 S 150 19, 190 22" fill="none" stroke="#f2ede2" strokeWidth="1" opacity=".32" vectorEffect="non-scaling-stroke" />
              <path className="gs-wave" d="M30 33 C 60 31, 90 35, 120 33 S 170 31, 200 33" fill="none" stroke="#f2ede2" strokeWidth=".9" opacity=".22" vectorEffect="non-scaling-stroke" />
            </svg>
            {/* A fish's shadow circling under the surface */}
            <div className="gs-fish" style={{ ["--fish" as string]: fishTint }} />
          </div>
        )}
        <div className="hs-groundline absolute inset-x-0" style={skill === "fishing" ? { opacity: 0 } : undefined} />
        {skill !== "fishing" && <div className="hs-tufts absolute bottom-0 left-0" style={{ backgroundImage: TUFTS }} />}

        {/* What you work on */}
        <div ref={(el) => void (rig.spot = el)} className="absolute z-[1]" style={{ ...SPOT_BOX[skill], transformOrigin: "50% 100%" }}>
          {skill === "fishing" ? (
            <div ref={(el) => void (rig.float = el)} className="gs-float absolute inset-0" />
          ) : skill === "mining" ? (
            <RockNode itemKey={key} refs={rock} painted={propArt} />
          ) : skill === "logging" ? (
            <TreeNode itemKey={key} refs={tree} painted={propArt} />
          ) : skill === "foraging" ? (
            <PlantNode itemKey={key} refs={plant} painted={propArt} />
          ) : (
            <SnareNode refs={snare} painted={propArt} />
          )}
          {skill !== "fishing" && <div ref={(el) => void (rig.flash = el)} className="gs-flash absolute" style={skill === "logging" ? { left: "20%", top: "62%", width: "46%", height: "30%" } : { inset: 0 }} />}
        </div>

        {/* The line from the painted rod (fishing) */}
        {paintedRod && (
          <svg className="pointer-events-none absolute inset-0 z-[3] h-full w-full" aria-hidden="true">
            <path ref={(el) => void (rig.line = el)} fill="none" stroke="#f2ead6" strokeWidth="0.8" opacity=".85" />
          </svg>
        )}
        {/* The drawn rod and line (fishing, until the painted poses hold their own) */}
        {skill === "fishing" && !paintedRod && (
          <svg className="pointer-events-none absolute inset-0 z-[2] h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <g ref={(el) => void (rig.rod = el)} style={{ transformOrigin: "27% 68%", transformBox: "view-box" }}>
              <path d="M27 68 Q 50 22, 72 12" fill="none" stroke="#241a14" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
              <path d="M27 68 Q 50 22, 72 12" fill="none" stroke="#d9b465" strokeWidth="0.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" opacity=".45" />
              <path d="M27 68 Q 50 22, 72 12" fill="none" stroke="#d9b465" strokeWidth="2.6" vectorEffect="non-scaling-stroke" strokeDasharray="0.9 18" strokeLinecap="butt" opacity=".9" />
              <path d="M72 12 Q 75 50, 76 76" fill="none" stroke="#f2ead6" strokeWidth="0.5" vectorEffect="non-scaling-stroke" opacity=".85" />
            </g>
          </svg>
        )}

        {/* The overseer of this craft, working the same spot on their own post: further back, smaller */}
        {overseer && (
          <div
            className="pointer-events-none absolute z-0"
            style={{ left: skill === "fishing" || skill === "hunting" ? `calc(${HERO_LEFT[skill]} + 40px)` : "1%", bottom: 24 }}
          >
            <div className="hs-shadow" style={{ width: 42 }} />
            <div className="hs-idle" style={{ animationDelay: "-2.3s" }}>
              {overseer.poses ? (
                <div className="relative" style={{ height: 84, width: 84 * 0.8 }}>
                  <img ref={(el) => void (rig.ovA = el)} src={overseer.poses[0]} alt={overseer.name} decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
                  <img ref={(el) => void (rig.ovB = el)} src={overseer.poses[1]} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />
                </div>
              ) : (
                <img src={overseer.figure} alt={overseer.name} decoding="async" className="object-contain object-bottom" style={{ height: 82, width: 66 }} />
              )}
            </div>
          </div>
        )}

        {/* The companion working beside you (behind, a step back) */}
        {worker && !worker.alone && (
          <div
            className="pointer-events-none absolute z-[1]"
            style={{ left: skill === "fishing" || skill === "hunting" ? `calc(${HERO_LEFT[skill]} + 74px)` : `calc(${HERO_LEFT[skill]} - 58px)`, bottom: 14 }}
          >
            <div className="hs-shadow" style={{ width: 52 }} />
            <div className="hs-idle" style={{ animationDelay: "-1.1s" }}>
              {matePoses ? (
                <div className="relative" style={{ height: 104, width: 104 * 0.8 }}>
                  <img ref={(el) => void (rig.mateA = el)} src={matePoses[0]} alt={worker.name} decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
                  <img ref={(el) => void (rig.mateB = el)} src={matePoses[1]} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />
                </div>
              ) : (
                <img src={worker.figure} alt={worker.name} decoding="async" className="object-contain object-bottom" style={{ height: 100, width: 80 }} />
              )}
            </div>
          </div>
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
                  {extra.rest && <img ref={(el) => void (rig.poseRest = el)} src={extra.rest} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />}
                  {extra.yield && <img ref={(el) => void (rig.poseYield = el)} src={extra.yield} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />}
                </div>
              ) : worker?.alone ? (
                <div className="relative" style={{ height: 120, width: 120 * 0.8 }}>
                  <img src={worker.figure} alt={worker.name} decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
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
            <div className="absolute" style={{ right: -10, bottom: 50 }}>
              <div ref={(el) => void (rig.tool = el)} className="gs-tool" style={{ transform: "rotate(-12deg)" }}>
                {tool}
              </div>
            </div>
          )}
        </div>

        {/* The pile of what you've gathered here */}
        <div className="pointer-events-none absolute z-[1]" style={{ left: HEAP_LEFT[skill], bottom: 7, width: 76, height: 34 }}>
          {heap.map((p) => (
            <img
              key={p.id}
              src={p.src}
              alt=""
              decoding="async"
              className="gs-heap-piece absolute"
              style={{ left: p.x, bottom: p.y, transform: `rotate(${p.rot}deg)` }}
            />
          ))}
        </div>

        {/* Your spirit pet of this skill: at your feet, or (the otter) out in the water */}
        <SpiritPetFigure game={game} skill={skill} className="z-[2]" style={PET_AT[skill]} size={skill === "fishing" ? 40 : 46} />

        <div ref={(el) => void (rig.fx = el)} className="gs-fx pointer-events-none absolute inset-0 z-[3]" />
      </div>
    </div>
  );
};

/** Where an item's illustration comes from: resources, herbs and seeds have their own. */
function itemsOf(g: NonNullable<GameState["lifeSkills"]["lastGather"]>) {
  const out: { src?: string; name: string; qty: number }[] = [];
  for (const [k, q] of Object.entries(g.resources)) if (q && q > 0) out.push({ src: resolveItemArt("resource", k, undefined, true).src, name: RESOURCES[k as ResourceKey]?.name ?? k, qty: q });
  for (const [k, q] of Object.entries(g.herbs)) if (q && q > 0) out.push({ src: resolveItemArt("crop", k, undefined, true).src, name: CROPS[k as keyof typeof CROPS]?.name ?? k, qty: q });
  for (const [k, q] of Object.entries(g.seeds)) if (q && q > 0) out.push({ src: resolveItemArt("seed", k, undefined, true).src, name: `${CROPS[k as keyof typeof CROPS]?.name ?? k} seed`, qty: q });
  if (g.stones > 0) out.push({ name: "Spirit Stones", qty: g.stones });
  return out;
}

// Ink tools: a pick with a steel head, a broad-bladed axe (handles of ash wood).
const PICK = (
  <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="gs-steel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7c828c" />
        <stop offset="0.5" stopColor="#3e424a" />
        <stop offset="1" stopColor="#1e2026" />
      </linearGradient>
      <linearGradient id="gs-haft" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#1e1612" />
        <stop offset="0.45" stopColor="#4a3424" />
        <stop offset="1" stopColor="#1a1310" />
      </linearGradient>
    </defs>
    {/* A dark lacquered haft with gold bands; a steel head edged in a gold hairline */}
    <rect x="28.2" y="13" width="3.6" height="45" rx="1.6" fill="url(#gs-haft)" stroke="#d9b465" strokeOpacity=".45" strokeWidth=".5" />
    <path d="M28 52 h4 M28 49.5 h4" stroke="#d9b465" strokeWidth=".9" />
    <path d="M4 19 C 14 7.5, 46 7.5, 56 19 C 46 13.6, 14 13.6, 4 19 Z" fill="url(#gs-steel)" stroke="#d9b465" strokeOpacity=".7" strokeWidth=".6" strokeLinejoin="round" />
    <path d="M10 14.6 C 20 10, 40 10, 50 14.6" fill="none" stroke="#fff" strokeWidth=".5" opacity=".55" />
    <rect x="26.4" y="9.6" width="7.2" height="7.4" rx="1.2" fill="#1e1c20" stroke="#d9b465" strokeWidth=".7" />
    <path d="M28 13.3 h4" stroke="#d9b465" strokeOpacity=".7" strokeWidth=".5" />
  </svg>
);
const AXE = (
  <svg viewBox="0 0 60 60" width="100%" height="100%" aria-hidden="true">
    <rect x="28.2" y="11" width="3.6" height="47" rx="1.6" fill="url(#gs-haft)" stroke="#d9b465" strokeOpacity=".45" strokeWidth=".5" />
    <path d="M28 52 h4 M28 49.5 h4" stroke="#d9b465" strokeWidth=".9" />
    <path d="M31 9 C 44 6, 54 13, 55 27 C 47 22, 39 22, 31 25 Z" fill="url(#gs-steel)" stroke="#d9b465" strokeOpacity=".7" strokeWidth=".6" strokeLinejoin="round" />
    <path d="M52.5 14 C 54.2 18, 55 22, 55 26" fill="none" stroke="#fff" strokeWidth=".6" opacity=".7" />
    <path d="M36 12.5 C 43 11.5, 48 14, 50 18" fill="none" stroke="#d9b465" strokeWidth=".4" opacity=".6" />
    <rect x="26.4" y="8" width="7.2" height="8" rx="1.2" fill="#1e1c20" stroke="#d9b465" strokeWidth=".7" />
  </svg>
);

/** Leaves shaken out of the snare's cover: greens with a dry one or two. */
const BUSH_LEAVES = ["#5f7a48", "#7a9a5a", "#46583e", "#a8a050", "#8a6a3a"];

/** The same ink grass strip as the hunting scene. */
const TUFTS = `url("data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='26' viewBox='0 0 160 26'><g fill='none' stroke='#1b1714' stroke-linecap='round'><path d='M8 26 C9 19 7 15 4 12' stroke-width='1.4'/><path d='M10 26 C11 20 13 16 17 13' stroke-width='1.2'/><path d='M70 26 C71 21 69 18 67 16' stroke-width='1.2'/><path d='M118 26 C118 18 115 13 111 10' stroke-width='1.5'/><path d='M120 26 C121 19 124 14 129 11' stroke-width='1.3'/></g><g fill='#1b1714'><ellipse cx='42' cy='24.5' rx='6' ry='2.2' opacity='.55'/><ellipse cx='97' cy='25' rx='4' ry='1.6' opacity='.5'/></g></svg>`
)}")`;
