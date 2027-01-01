// The crafting scene (a running job at the Spirit Kitchen, the Alchemy Cauldron, the Artifact Forge or the
// Talisman Desk): you at work in front of the hall, like the gathering scene, at a carved station
// (ui/Brew.tsx: bronze, lacquer and fine gold, what it holds and its fire poured live; owner, Jan 2027: calm, all of one kind).
//   Kitchen: a lacquered stove and an open wok, its broth in the dish's own colour; steam rises.
//   Alchemy: a bronze cauldron on its fire; your palm streams qi into it, the brew turns in the pill's own colour.
//   Forge:   a glowing ingot on the anvil; your hammer rings on it in sparks, metal turns in the open furnace.
//   Desk:    a talisman on the desk; your brush lays the vermilion script stroke by stroke.
// Each unit the job delivers (job count / duration) comes out as its own illustration: the dish leaps from
// the wok, the pill rises out of the cauldron in a column of light, the piece lifts from the anvil in a hiss
// of steam, the finished talisman flares; it lands, glints, and flies into the loot feed.
// Everything runs on the Web Animations API and CSS loops against refs (transform and opacity only).

import { workmate } from "../../game/workTogether";
import React, { useEffect, useMemo, useRef } from "react";
import { planCraft } from "../../game/skillsEngine";
import type { GameState, IdleSkillId } from "../../types/game";
import { JobStation, TimedJob, stationBuildingLevel } from "../../data/timedActions";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { STATION_BUILDING } from "../../data/timedActions";
import { FORGE_RECIPES } from "../../data/craftingData";
import { resolveItemArt } from "../ui/ItemIcon";
import { windowOpen } from "../../utils/windowNav";
import type { LiquidTone } from "../../fx/liquid";
import { CarvedStation, STATIONS, Seal, cx, useBrewTone, type CarvedStationId } from "../ui";
import { boxIn, dropItems, failWord, flakes, glyphRise, inkBlot, leap, lob, play, puffs, ring, smoke, sparks, spawn, removeOnEnd, swingTrail } from "./sceneFx";
import { CRAFT_FAILED_EVENT, FAIL_RULES } from "../../data/skills/failure";
import { TemperBack, TemperFront, temperBeat, temperDone, temperTheme, type TemperRefs } from "./temperScene";
import "../world/huntStage.css";
import "./gatherStage.css";
import "./craftStage.css";
import { artFor } from "../../data/artRegistry";
import { heroExtraPoses, mateWorkPoses } from "../../data/workPoses";
import { PET_CORNER, SpiritPetFigure } from "./SpiritPetFigure";

/** Gemini's cut-out poses at each station (figures/gather/<id>): the wind-up and the action, swapped on every
 *  beat as in the gathering scene. Until they are painted, your portrait stands in its vignette. */
const CRAFT_POSES: Partial<Record<JobStation, [string, string]>> = {
  cooking: ["cooking_stir", "cooking_toss"],
  alchemy: ["alchemy_channel", "alchemy_tend"],
  forge: ["forging_raise", "forging_strike"],
  scribe: ["scribing_dip", "scribing_write"],
  tempering: ["tempering_stance", "tempering_strike"],
};

export const SCENE_STATIONS: JobStation[] = ["cooking", "alchemy", "forge", "scribe", "tempering"];

/** The hall's painting is only the far atmosphere: framed on a quiet part of it (the alchemy hall's own
 *  cauldron stays out of shot), softened and washed out so the station in front leads. */
const BACKDROP_FRAME: Partial<Record<JobStation, React.CSSProperties>> = {
  cooking: { backgroundSize: "150%", backgroundPosition: "8% 30%" },
  alchemy: { backgroundSize: "175%", backgroundPosition: "0% 35%" },
  forge: { backgroundSize: "150%", backgroundPosition: "0% 30%" },
  scribe: { backgroundSize: "150%", backgroundPosition: "15% 40%" },
  tempering: { backgroundSize: "150%", backgroundPosition: "50% 40%" },
};

/** One beat of work (a toss, a palm push, a hammer blow, a brush stroke). */
/** Holding up the finished piece lasts this long, and comes at most this often. */
const YIELD_HOLD_MS = 1600;
const YIELD_EVERY_MS = 8000;
const BEAT_MS: Partial<Record<JobStation, number>> = { cooking: 1500, alchemy: 1800, forge: 1100, scribe: 1300, tempering: 1700 };

const svgUrl = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
/** Until dishes and tools are painted: a steaming bowl, a forged tool head. */
const BOWL = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M22 14 q-4 -6 2 -10 M32 12 q-4 -6 2 -10 M42 14 q-4 -6 2 -10' fill='none' stroke='#ffffff' stroke-width='2' stroke-linecap='round' opacity='.8'/><ellipse cx='32' cy='30' rx='24' ry='7' fill='#c9813a'/><ellipse cx='26' cy='28' rx='6' ry='3' fill='#6fa860'/><ellipse cx='38' cy='29' rx='5' ry='2.6' fill='#e05a3a'/><path d='M8 30 Q10 52 32 54 Q54 52 56 30 Z' fill='#f2ead8' stroke='#1c1915' stroke-width='2'/><path d='M14 40 Q32 46 50 40' fill='none' stroke='#2f6fb8' stroke-width='2.4'/><ellipse cx='32' cy='56' rx='10' ry='2.4' fill='#1c1915' opacity='.5'/></svg>`
);
const TOOL_HEAD = svgUrl(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M32 58 L32 18' stroke='#4a3220' stroke-width='5' stroke-linecap='round'/><path d='M8 22 C 18 8, 46 8, 56 22 C 46 15, 18 15, 8 22 Z' fill='#aeb4c0' stroke='#1c1915' stroke-width='1.6'/><path d='M14 17 C 24 11, 40 11, 50 17' fill='none' stroke='#fff' stroke-width='1' opacity='.7'/></svg>`
);

/** The picture of what a job makes. */
export function jobItemArt(job: TimedJob): string | undefined {
  switch (job.station) {
    case "alchemy":
      return resolveItemArt("pill", job.targetId).src;
    case "scribe":
      return resolveItemArt("scroll", job.targetId).src;
    case "cooking":
      return resolveItemArt("dish", job.targetId).src ?? BOWL;
    case "forge": {
      if (job.targetId.startsWith("tool_")) return resolveItemArt("tool", job.targetId).src ?? TOOL_HEAD;
      const r = FORGE_RECIPES.find((x) => x.id === job.targetId);
      return r ? resolveItemArt("gear", r.slot, r.id).src : TOOL_HEAD;
    }
    default:
      return undefined;
  }
}

function useReducedMotion(): boolean {
  const ref = useRef(typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  return ref.current;
}

/** Each crafting station's carving, and where its effects start (sparks, qi, steam), as fractions of the box. */
const CARVED: Partial<Record<JobStation, { id: CarvedStationId; hot: { x: number; y: number }; steam?: { x: number; y: number } }>> = {
  alchemy: { id: "cauldron", hot: STATIONS.cauldron.mouth, steam: { x: 0.5, y: 0.1 } },
  cooking: { id: "kitchen", hot: { x: 0.5, y: 0.31 }, steam: { x: 0.5, y: 0.1 } },
  forge: { id: "forge", hot: { x: 0.772, y: 0.335 } },
  scribe: { id: "scribe", hot: { x: 0.538, y: 0.4 } },
};
/** The working stance steps out only once the other stands whole over it, and is back before it goes: never two ghosts. */
const STANCE_OUT: Keyframe[] = [{ opacity: 1 }, { opacity: 1, offset: 0.32 }, { opacity: 0, offset: 0.33 }, { opacity: 0, offset: 0.74 }, { opacity: 1, offset: 0.75 }, { opacity: 1 }];
/** A dish's colour as a broth has it: let down with cream (the pure colour looked like lava in the wok). */
function brothOf(tone: string): LiquidTone {
  const c = /^#[0-9a-f]{6}$/i.test(tone) ? [1, 3, 5].map((i) => parseInt(tone.slice(i, i + 2), 16)) : [150, 170, 110];
  return `#${c.map((v, i) => Math.round(v * 0.34 + [226, 196, 146][i] * 0.66).toString(16).padStart(2, "0")).join("")}`;
}
/** What goes into it, as small pictures: the scene throws in what you are really cooking or brewing. */
function jobInputs(game: GameState, job: TimedJob | null): string[] {
  const cost = job ? planCraft(game, job.station, job.targetId)?.unitCost : undefined;
  if (!cost) return [];
  return Object.keys({ ...cost.herbs, ...cost.resources })
    .map((k) => resolveItemArt(cost.herbs && k in cost.herbs ? "crop" : "resource", k, undefined, true).src)
    .filter((x): x is string => !!x);
}
/** Characters that rise off a finished talisman. */
const CHARMS = ["敕", "令", "福", "鎮", "靈"];

/** The talisman's script, a stroke a beat. */
const SCRIPT = ["M10 8 L30 8", "M20 8 L20 30", "M8 18 C14 16 26 16 32 19", "M12 30 C16 36 24 36 28 30", "M20 36 L20 52", "M10 44 L30 44", "M12 52 C18 49 22 55 29 51"];

// ---------------------------------------------------------------------------------- the scene

export interface CraftStageProps {
  game: GameState;
  /** The running job; null while the station is idle (the scene stays, at rest: playtest, the panel vanishing
   *  when a craft finished made the page jump). */
  job: TimedJob | null;
  /** The station, needed when there is no job. */
  station?: JobStation;
  heroPortrait?: string;
  className?: string;
}

/** Seated in a tempering tub: how far you sink, the step that centres the breather's stance on the tub (it is painted
 *  left of its picture's middle, its breath trailing right), a touch larger since only your head and shoulders show,
 *  and where the scene stops drawing you (px from its bottom: under the tub's rim, hidden by its staves). */
const SOAK = { dx: 15, sink: 27.5, scale: 1.12, clip: 30 } as const;

/** The skill each station trains (whose spirit pet keeps you company there). */
const STATION_SKILL: Record<string, IdleSkillId> = { cooking: "cooking", alchemy: "alchemy", forge: "forging", scribe: "scribing", tempering: "tempering" };
const MATE_CRAFT: Partial<Record<JobStation, IdleSkillId>> = { alchemy: "alchemy", forge: "forging", scribe: "scribing", cooking: "cooking" };

export const CraftStage: React.FC<CraftStageProps> = ({ game, job, station: idleStation, heroPortrait, className }) => {
  const station = (job?.station ?? idleStation) as JobStation;
  const reduced = useReducedMotion();
  const world = useRef<HTMLDivElement>(null);
  const fx = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const poseRefA = useRef<HTMLImageElement>(null);
  const poseRefB = useRef<HTMLImageElement>(null);
  const poseRefYield = useRef<HTMLImageElement>(null);
  const poseRefRest = useRef<HTMLImageElement>(null);
  const mateRefA = useRef<HTMLImageElement>(null);
  const mateRefB = useRef<HTMLImageElement>(null);
  /** The finished-piece stance is showing until then (the work waits meanwhile); and when it last did. */
  const holdUntil = useRef(0);
  const lastShown = useRef(0);
  const spot = useRef<HTMLDivElement>(null);
  const brew = useRef<HTMLSpanElement | null>(null);
  const ingot = useRef<HTMLDivElement | null>(null);
  const fire = useRef<HTMLSpanElement | null>(null);
  const made = job ? jobItemArt(job) : undefined;
  const pure = useBrewTone(station === "alchemy" || station === "cooking" ? made : undefined);
  const brewTone = station === "cooking" ? brothOf(pure) : pure;
  const inputsFor = `${job?.station}:${job?.targetId}`;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const inputs = useMemo(() => jobInputs(game, job), [inputsFor]);
  const carved = CARVED[station];
  const hotIn = (sp: { x: number; y: number; w: number; h: number }) => ({ x: sp.x + sp.w * (carved?.hot.x ?? 0.5), y: sp.y + sp.h * (carved?.hot.y ?? 0.4) });
  /** The fire is stoked: it stands up a moment. */
  const stoke = () => fire.current?.dispatchEvent(new Event("qi-surge"));
  /** A ring of light runs out over what the station holds. */
  const stir = () => brew.current?.dispatchEvent(new Event("qi-surge"));
  const paper = useRef<HTMLDivElement | null>(null);
  const strokes = useRef<(SVGPathElement | null)[]>([]);
  const temper = useRef<TemperRefs>({ prop: null, aura: null });
  const theme = temperTheme(job?.targetId ?? "");
  /** Soaking in a tub (set below, read by the beat): you sit in it, eyes closed, and no stance changes. */
  const soakRef = useRef(false);

  const level = stationBuildingLevel(game, station);
  const building = STATION_BUILDING[station];
  const backdrop = building ? getBuildingStageArt(building, level).imageUrl : undefined;

  // The latest job (its end moves when you Focus it), read by the loop.
  const live = useRef(job);
  live.current = job;

  /** One beat of work. */
  const beat = (k: number) => {
    const w = world.current;
    if (!w) return;
    // The companion beside you at their own craft, a little behind your beat.
    if (mateRefA.current && mateRefB.current && !reduced) {
      play(mateRefB.current, [{ opacity: 0 }, { opacity: 0, offset: 0.25 }, { opacity: 1, offset: 0.32 }, { opacity: 1, offset: 0.75 }, { opacity: 0, offset: 0.82 }], { duration: 1000, delay: 300 });
      play(mateRefA.current, STANCE_OUT, { duration: 1000, delay: 300 });
    }
    // The painted poses: the action pose shows through the middle of the beat.
    if (poseRefA.current && poseRefB.current && !reduced && !soakRef.current && performance.now() >= holdUntil.current) {
      play(poseRefB.current, [{ opacity: 0 }, { opacity: 0, offset: 0.25 }, { opacity: 1, offset: 0.32 }, { opacity: 1, offset: 0.75 }, { opacity: 0, offset: 0.82 }], { duration: 1000 });
      play(poseRefA.current, STANCE_OUT, { duration: 1000 });
    }
    const sp = boxIn(spot.current, w);
    if (station === "cooking") {
      if (!reduced) {
        play(hero.current, [{ transform: "none" }, { transform: "translate3d(-3px, 1px, 0) rotate(-2deg)", offset: 0.2 }, { transform: "translate3d(6px, -3px, 0) rotate(3deg)", offset: 0.42 }, { transform: "none" }], { duration: 820, easing: "ease-in-out" });
      }
      const { x, y } = hotIn(sp);
      const splash = () => {
        stir();
        puffs(fx.current, x, y, "drop", 5, String(brewTone));
      };
      stoke();
      if (!inputs.length || reduced) window.setTimeout(splash, 260);
      else if (k % 3 === 1) {
        // In goes one of what the dish is made of, thrown from your hand.
        const h = boxIn(hero.current, w);
        lob(fx.current, inputs[Math.floor(k / 3) % inputs.length], { x: h.x + h.w * 0.9, y: h.y + h.h * 0.42 }, { x: x - 4, y: y + 2 }, 220, splash);
      } else {
        // The pan is tossed: it all leaps up and falls back in.
        window.setTimeout(() => leap(fx.current, inputs, x, y, 4, splash), 240);
        play(spot.current, [{ transform: "none" }, { transform: "translate3d(0, 1px, 0) rotate(-0.8deg)", offset: 0.3 }, { transform: "translate3d(0, -1px, 0) rotate(0.6deg)", offset: 0.5 }, { transform: "none" }], { duration: 620, easing: "ease-in-out" });
      }
    } else if (station === "alchemy") {
      // Your palm streams qi into the cauldron; a ring of light runs out over the brew.
      if (!reduced) play(hero.current, [{ transform: "none" }, { transform: "translate3d(6px, 0, 0)", offset: 0.35 }, { transform: "translate3d(6px, 0, 0)", offset: 0.7 }, { transform: "none" }], { duration: 1200, easing: "ease-in-out" });
      const h = boxIn(hero.current, w);
      const from = { x: h.x + h.w * 0.92, y: h.y + h.h * 0.48 };
      const to = hotIn(sp);
      if (inputs.length && !reduced && k % 2 === 1)
        lob(fx.current, inputs[Math.floor(k / 2) % inputs.length], { x: from.x - 4, y: from.y - 6 }, { x: to.x - 6, y: to.y + 2 }, 60, () => puffs(fx.current, to.x - 6, to.y, "drop", 6, String(brewTone)));
      for (let i = 0; i < 10; i++) {
        const el = spawn(fx.current, "cs-qi", from.x, from.y);
        if (!el) break;
        const mid = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 16 - Math.random() * 14 };
        const a = el.animate(
          [
            { transform: "translate3d(0, 0, 0) scale(0.4)", opacity: 0 },
            { transform: `translate3d(${mid.x - from.x}px, ${mid.y - from.y + (Math.random() - 0.5) * 10}px, 0) scale(1)`, opacity: 1, offset: 0.5 },
            { transform: `translate3d(${to.x - from.x}px, ${to.y - from.y}px, 0) scale(0.5)`, opacity: 0 },
          ],
          { duration: 800, delay: 200 + i * 70, easing: "cubic-bezier(0.4, 0, 0.6, 1)", fill: "backwards" }
        );
        removeOnEnd(a, el);
      }
      window.setTimeout(() => {
        stir();
        puffs(fx.current, to.x, to.y - 6, "mote", 5, "#c9ffe0");
        ring(fx.current, to.x, to.y);
        stoke();
      }, 900);
    } else if (station === "forge") {
      if (!reduced) {
        play(hero.current, [
          { transform: "none", easing: "cubic-bezier(0.3, 0.6, 0.4, 1)" },
          { transform: "translate3d(-6px, -3px, 0) rotate(-5deg)", offset: 0.4, easing: "cubic-bezier(0.6, 0, 0.9, 0.5)" },
          { transform: "translate3d(9px, 3px, 0) rotate(5deg)", offset: 0.55 },
          { transform: "none" },
        ], { duration: 760 });
      }
      window.setTimeout(() => {
        const { x: ix, y: iy } = hotIn(sp);
        sparks(fx.current, ix, iy, "#ffd27a", 11);
        flakes(fx.current, ix, iy, sp.y + sp.h * 0.97, 9);
        // Every fifth blow is the heavy one: the metal rings, and the furnace answers.
        if (k % 5 === 0) {
          ring(fx.current, ix, iy + 2);
          smoke(fx.current, sp.x + sp.w * 0.29, sp.y + sp.h * 0.18, "rgba(120, 104, 92, 0.5)", 3);
        }
        stoke();
        play(ingot.current, [{ opacity: 1, transform: "scale(1.45)" }, { opacity: 0.7, transform: "scale(1)" }], { duration: 520, easing: "ease-out" });
        if (!reduced) play(spot.current, [{ transform: "none" }, { transform: "translate3d(0, 2px, 0)", offset: 0.2 }, { transform: "translate3d(0, -0.5px, 0)", offset: 0.5 }, { transform: "none" }], { duration: 240 });
      }, 760 * 0.55);
    } else if (station === "tempering") {
      temperBeat(temperTheme(live.current?.targetId ?? ""), fx.current, temper.current, w, hero.current, reduced);
    } else if (station === "scribe") {
      // One stroke of the script goes down.
      if (!reduced) play(hero.current, [{ transform: "none" }, { transform: "translate3d(5px, 3px, 0) rotate(3deg)", offset: 0.4 }, { transform: "none" }], { duration: 900, easing: "ease-in-out" });
      // The sheet glows a little and gold rises off the fresh stroke.
      const p = hotIn(sp);
      window.setTimeout(() => {
        play(paper.current, [{ opacity: 0 }, { opacity: 0.45, offset: 0.35 }, { opacity: 0 }], { duration: 900 });
        puffs(fx.current, p.x + (Math.random() - 0.5) * sp.w * 0.1, p.y, "mote", 5, "#ffe08a");
        // The brush flicks as it lifts: a drop or two of cinnabar.
        puffs(fx.current, p.x - sp.w * 0.06, p.y + sp.h * 0.03, "drop", 3, "#b53524");
      }, 320);
      const list = strokes.current;
      const s = list[(k - 1) % list.length];
      play(s, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 520, delay: 260, easing: "ease-in-out", fill: "forwards" });
    }
  };

  /** A unit is done: the station's finishing flourish (the piece flies to the loot feed from craftLoot.ts). */
  /** A failed unit (burnt, spoiled, smudged): its own small moment in place of the finishing flourish. */
  const fail = () => {
    const w = world.current;
    if (!w || windowOpen() || document.hidden) return;
    const sp = boxIn(spot.current, w);
    const word = FAIL_RULES[station]?.word ?? "lost";
    const label = word[0].toUpperCase() + word.slice(1);
    if (station === "cooking") {
      const { x, y } = hotIn(sp);
      // Dark smoke billows, a few embers spit, the broth sinks dull.
      play(brew.current, [{ filter: "none" }, { filter: "brightness(0.5) saturate(0.4)", offset: 0.25 }, { filter: "none" }], { duration: 1500 });
      if (!reduced) play(hero.current, [{ transform: "none" }, { transform: "translate3d(-6px, 0, 0) rotate(-3deg)", offset: 0.3 }, { transform: "none" }], { duration: 700, easing: "ease-out" });
      smoke(fx.current, x, y, "rgba(78, 70, 62, 0.85)", reduced ? 3 : 7);
      puffs(fx.current, x, y + 4, "mote", 4, "#e0703a");
      failWord(fx.current, x, y - 26, label);
    } else if (station === "alchemy") {
      const { x, y } = hotIn(sp);
      // A sour cloud coughs out, the brew sinks dull.
      play(brew.current, [{ filter: "none" }, { filter: "brightness(0.55) saturate(0.4)", offset: 0.25 }, { filter: "none" }], { duration: 1500 });
      smoke(fx.current, x, y - 6, "rgba(108, 118, 84, 0.7)", reduced ? 3 : 6);
      failWord(fx.current, x, y - 30, label);
    } else if (station === "scribe") {
      const { x, y } = hotIn(sp);
      // The brush slips: a blot spreads on the sheet, and the script is washed out.
      inkBlot(fx.current, x, y);
      failWord(fx.current, x, y - 26, label);
      window.setTimeout(() => {
        for (const s of strokes.current) s?.getAnimations().forEach((a) => a.cancel());
      }, 1300);
    }
  };
  /** Failed units the engine has told us of (craftLoot.CRAFT_FAILED_EVENT), played in place of the next flourishes. */
  const pendingFail = useRef(0);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ station: string; n: number }>).detail;
      if (d?.station === station) pendingFail.current += d.n;
    };
    window.addEventListener(CRAFT_FAILED_EVENT, on);
    return () => window.removeEventListener(CRAFT_FAILED_EVENT, on);
  }, [station]);

  /** `last`: the order's final piece, which you always hold up unless you just did. */
  const deliver = (last = false) => {
    if (pendingFail.current > 0) {
      pendingFail.current -= 1;
      fail();
      return;
    }
    const w = world.current;
    if (!w || windowOpen() || document.hidden) return;
    const sp = boxIn(spot.current, w);
    // Now and then you hold up what you made (figures/gather/<skill>_yield), a moment before going on.
    const now = performance.now();
    const yp = poseRefYield.current;
    if (yp && poseRefA.current && !reduced && !soakRef.current && now - lastShown.current > (last ? YIELD_HOLD_MS + 1000 : YIELD_EVERY_MS)) {
      lastShown.current = now;
      holdUntil.current = now + YIELD_HOLD_MS;
      poseRefB.current?.getAnimations().forEach((a) => a.cancel());
      play(yp, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.88 }, { opacity: 0 }], { duration: YIELD_HOLD_MS });
      // Whichever stance shows (at work, or the breather once the order is done) steps aside for it and comes back
      // to what it was (no first or last keyframe: from and to its own value). It used to bring the work stance back
      // even when the order had ended, over the breather: two of you at once.
      for (const el of [poseRefA.current, poseRefRest.current])
        play(el, [{ opacity: 0, offset: 0.1 }, { opacity: 0, offset: 0.88 }], { duration: YIELD_HOLD_MS });
    }
    // The finished piece itself flies from the station into the loot feed (craftLoot.ts, raised by the engine
    // when the unit is done, so the last one shows too); here the station plays its finishing flourish.
    if (station === "cooking") {
      const { x, y } = hotIn(sp);
      stir();
      stoke();
      if (!reduced) leap(fx.current, inputs, x, y, 6, stir);
      smoke(fx.current, x, y - 4, "rgba(255, 250, 240, 0.55)", reduced ? 2 : 5);
      puffs(fx.current, x, y - 8, "mote", 6, "#fff3c4");
    } else if (station === "alchemy") {
      const { x: cx, y: cy } = hotIn(sp);
      stoke();
      const col = spawn(fx.current, "cs-column", cx, cy);
      if (col) removeOnEnd(col.animate([{ opacity: 0, transform: "translate(-50%, -100%) scaleY(0.2)" }, { opacity: 1, transform: "translate(-50%, -100%) scaleY(1)", offset: 0.3 }, { opacity: 0, transform: "translate(-50%, -100%) scaleY(1.1)" }], { duration: 1300, easing: "ease-out" }), col);
      ring(fx.current, cx, cy);
      puffs(fx.current, cx, cy - 10, "mote", 7, "#fff3c4");
    } else if (station === "forge") {
      const { x: ix, y: iy } = hotIn(sp);
      // Into the trough: a hiss, and white steam over it all.
      smoke(fx.current, ix, iy - 2, "rgba(232, 236, 240, 0.75)", reduced ? 3 : 8);
      puffs(fx.current, ix, iy, "drop", 8, "#dfeaf0");
      play(ingot.current, [{ opacity: 1 }, { opacity: 0, offset: 0.2 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], { duration: 1600 });
    } else if (station === "tempering") {
      temperDone(temperTheme(live.current?.targetId ?? ""), fx.current, temper.current, w, hero.current);
    } else if (station === "scribe") {
      play(paper.current, [{ opacity: 0 }, { opacity: 0.9, offset: 0.3 }, { opacity: 0 }], { duration: 1200 });
      const { x: px, y: py } = hotIn(sp);
      puffs(fx.current, px, py, "mote", 10, "#ffe08a");
      if (!reduced) for (let i = 0; i < 3; i++) window.setTimeout(() => glyphRise(fx.current, px + (i - 1) * 15, py - 4, CHARMS[(Math.floor(now / 1000) + i) % CHARMS.length], (i - 1) * 15), i * 190);
      // A fresh sheet: the script fades and is drawn again from the first stroke.
      window.setTimeout(() => {
        for (const s of strokes.current) {
          s?.getAnimations().forEach((a) => a.cancel());
        }
      }, 900);
    }
  };

  // The rhythm: beats every BEAT_MS; a unit delivered when the game has made it (the job's unitsDone, or the job gone
  // at its end). Not by the job's own clock: the game makes the piece on its next second, and only then says whether
  // it failed (CRAFT_FAILED_EVENT) and sends it flying to the loot feed; read ahead of it, a burnt dish showed as the
  // next one, and the last one's failure waited for the next order.
  const unitsOf = (j: TimedJob | null | undefined) => j?.unitsDone ?? 0;
  // A breath later, so the word of a failure sent with the same second (a timer of its own) is surely in.
  const deliverSoon = (last: boolean) => window.setTimeout(() => deliver(last), 60);
  useEffect(() => {
    let timer = 0;
    let lastBeat = performance.now();
    let k = 0;
    let lastUnits = unitsOf(live.current);
    let lastJob = live.current;
    const every = BEAT_MS[station] ?? 1400;
    const loop = () => {
      const j = live.current;
      if (j?.id !== lastJob?.id) {
        // The order ended: its last piece (a one-piece order's only one) is made as the game takes it away, and shown
        // now; a cancelled order shows nothing. (It used to be missed: the scene was rebuilt as the order ended.)
        if (lastJob && Date.now() >= lastJob.endsAt && lastUnits < (lastJob.count ?? 1)) deliverSoon(true);
        lastUnits = unitsOf(j);
        k = 0;
      }
      lastJob = j; // the latest copy (Focus moves its end)
      // Idle: the scene rests until the next order.
      if (!j) {
        timer = window.setTimeout(loop, 400);
        return;
      }
      const now = performance.now();
      // While you hold up a finished piece the work waits, and picks up as you lower it. Scrolled out of view
      // (utils/offscreenPause.ts marks the card), no beats either.
      if (now - lastBeat >= every && now >= holdUntil.current && !document.hidden && !world.current?.closest(".anim-off")) {
        lastBeat = now;
        k += 1;
        beat(k);
      }
      const units = unitsOf(j);
      if (units > lastUnits) {
        lastUnits = units;
        k = 0;
        deliverSoon(units >= (j.count ?? 1));
      }
      timer = window.setTimeout(loop, 80);
    };
    timer = window.setTimeout(loop, 300);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [station]);

  const poseIds = CRAFT_POSES[station];
  const poseA = poseIds ? artFor("figures/gather", poseIds[0], "tile") : undefined;
  const poseB = poseIds ? artFor("figures/gather", poseIds[1], "tile") : undefined;
  const SPOT: Record<string, React.CSSProperties> = {
    cooking: { right: "10%", bottom: 5, width: 116, height: 105.7 },
    alchemy: { right: "12%", bottom: 5, width: 114, height: 109 },
    forge: { right: "3%", bottom: 4, width: 152, height: 117.5 },
    scribe: { right: "10%", bottom: 3, width: 130, height: 106.6 },
    tempering: { left: "calc(50% - 75px)", bottom: 4, width: 150, height: 130 },
  };
  const mateSkill = MATE_CRAFT[station];
  const mate = mateSkill ? workmate(game, mateSkill) : undefined;
  const mateFigure = mate ? artFor("figures/companions", mate.id, "tile") : undefined;
  // At their own craft, once painted, they work in their own two poses.
  const matePoses = mate ? mateWorkPoses(mate.id, mateSkill, "tile") : undefined;
  // Your breather while the station is idle, and the finished piece held up now and then.
  const extra = heroExtraPoses(STATION_SKILL[station]);
  // In a tempering tub you sit sunk to the chest in your breather's stance (eyes closed), between the tub's back and front.
  const soak = station === "tempering" && theme.kind === "tub" && !!extra.rest;
  soakRef.current = soak;
  // Tempering's breather is painted left of its picture's middle (his breath trails right): stood on the chamber's
  // spot, under the light and over his shadow, he is stepped across (the tub does its own centring).
  const restStyle = station === "tempering" && !soak ? { ...extra.restStyle, transform: `translate3d(22px, 0, 0) ${extra.restStyle?.transform ?? ""}` } : extra.restStyle;
  const resting = (!job || soak) && !!extra.rest;
  // The breather and the work stance cross-fade as an order ends or starts. With the Web Animations API, not a CSS
  // transition: a running transition outranks every animation, so the held-up piece could not hide them meanwhile.
  const wasResting = useRef(resting);
  useEffect(() => {
    if (wasResting.current === resting || reduced) return;
    wasResting.current = resting;
    // The beat's swing stops where it is (else its action stance stayed up over the breather for a moment).
    poseRefB.current?.getAnimations().forEach((a) => a.cancel());
    // Holding up the last piece: it already hands over to the right stance as it ends.
    if (performance.now() < holdUntil.current) return;
    poseRefA.current?.getAnimations().forEach((a) => a.cancel());
    play(poseRefA.current, [{ opacity: resting ? 1 : 0 }, { opacity: resting ? 0 : 1 }], { duration: 500, easing: "ease-in-out" });
    play(poseRefRest.current, [{ opacity: resting ? 0 : 1 }, { opacity: resting ? 1 : 0 }], { duration: 500, easing: "ease-in-out" });
  }, [resting, reduced]);
  // On the ice, and in the ring of fire, you stand a little higher.
  const stand = station === "tempering" && theme.kind === "ice" ? 18 : station === "tempering" && theme.kind === "fire" ? 14 : 8;
  const HERO_LEFT: Record<string, string> = { cooking: "24%", alchemy: "20%", forge: "18%", scribe: "26%", tempering: "calc(50% - 40px)" };

  return (
    <div className={cx("hs-stage gs-stage cs-stage relative h-[150px] overflow-hidden rounded-md border border-ink/15", !job && "cs-resting", station === "tempering" && "cs-temper", className)} aria-hidden="true">
      <div ref={world} className="absolute inset-0">
        <div className="absolute inset-0 overflow-hidden">
          <div className="hs-tile gs-sky cs-sky" style={{ left: 0, width: "100%", backgroundImage: backdrop ? `url(${backdrop})` : undefined, ...BACKDROP_FRAME[station] }} />
        </div>
        <div className="hs-wash cs-wash absolute inset-0" />
        <div className="hs-shade absolute inset-0" />
        {/* Warm light from the fire or furnace */}
        {station !== "scribe" && (station !== "tempering" || theme.kind === "fire") && <div className="cs-warm absolute inset-0" />}
        {/* The chamber: dim at the edges, a pool of lamplight on the floor where you stand. */}
        {station === "tempering" && (
          <>
            <div className="tm-vignette absolute inset-0" />
            <div className="tm-pool absolute" style={{ ["--tm-t" as string]: theme.kind === "rest" || theme.kind === "scrub" || theme.kind === "tub" || theme.kind === "drum" ? "#ffd9a0" : theme.light }} />
          </>
        )}

        <div ref={spot} data-craft-spot={station} className="absolute z-[1]" style={{ ...SPOT[station], transformOrigin: "50% 100%" }}>
          {carved && <i className="cs-foot" />}
          {carved ? (
            // The carved station, what it holds and its fire live in it; the hot ingot or the sheet's glow on top.
            <>
              <CarvedStation
                of={carved.id}
                tone={station === "scribe" ? "cinnabar" : !job ? undefined : station === "forge" ? "ember" : brewTone}
                lit={!!job}
                mouthRef={brew}
                fireRef={fire}
              />
              {station === "forge" && <div ref={ingot} className="cs-painted-glow absolute rounded-full" style={{ left: "63%", top: "24%", width: "29%", height: "20%", ["--glow" as string]: "rgba(255, 150, 60, 0.75)", opacity: job ? undefined : 0 }} />}
              {station === "scribe" && (
                <>
                  {/* The script goes down stroke by stroke (the beat draws the next one); a finished sheet lights up and is changed. */}
                  <svg viewBox="0 0 40 60" preserveAspectRatio="none" className="cs-script pointer-events-none absolute" style={{ left: "47%", top: "30%", width: "13.6%", height: "20%" }} aria-hidden="true">
                    {SCRIPT.map((d, i) => (
                      <path key={i} ref={(el) => void (strokes.current[i] = el)} d={d} pathLength={1} fill="none" strokeWidth="3.4" strokeLinecap="round" style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
                    ))}
                  </svg>
                  <div ref={paper} className="cs-painted-glow absolute rounded-full opacity-0" style={{ left: "38%", top: "20%", width: "32%", height: "40%", ["--glow" as string]: "rgba(255, 224, 138, 0.85)", opacity: 0 }} />
                </>
              )}
            </>
          ) : (
            <TemperBack theme={theme} refs={temper} />
          )}
          {/* Steam and vapour rising (kitchen, cauldron) */}
          {(station === "cooking" || station === "alchemy") && (
            <div
              className="cs-steam pointer-events-none absolute left-1/2 top-[18%]"
              style={carved?.steam ? ({ left: `${carved.steam.x * 100}%`, top: `${carved.steam.y * 100}%`, "--steam": /^#/.test(brewTone) && station === "alchemy" ? brewTone : undefined } as React.CSSProperties) : undefined}
            >
              <i />
              <i />
              <i />
            </div>
          )}
        </div>

        {/* The companion working beside you (game/workTogether.ts), a step behind */}
        {mateFigure && (
          <div className="pointer-events-none absolute z-[1]" style={{ left: `calc(${HERO_LEFT[station]} - 58px)`, bottom: 14 }}>
            <div className="hs-shadow" style={{ width: 52 }} />
            <div className="hs-idle" style={{ animationDelay: "-1.1s" }}>
              {matePoses ? (
                <div className="relative" style={{ height: 104, width: 104 * 0.8 }}>
                  <img ref={mateRefA} src={matePoses[0]} alt={mate?.name ?? ""} decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom" />
                  <img ref={mateRefB} src={matePoses[1]} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />
                </div>
              ) : (
                <img src={mateFigure} alt={mate?.name ?? ""} decoding="async" className="object-contain object-bottom" style={{ height: 100, width: 80 }} />
              )}
            </div>
          </div>
        )}

        {/* You */}
        <div className={cx("absolute z-[2]", soak && "overflow-hidden")} style={soak ? { left: 0, right: 0, top: 0, bottom: SOAK.clip } : { left: HERO_LEFT[station], bottom: stand }}>
         <div style={soak ? { position: "absolute", left: HERO_LEFT[station], bottom: 8 - SOAK.clip, transform: `translate3d(${SOAK.dx}px, ${SOAK.sink}px, 0) scale(${SOAK.scale})`, transformOrigin: "50% 100%" } : undefined}>
          <div className="hs-shadow" style={{ width: station === "tempering" ? 88 : 70 }} />
          <div ref={hero} style={{ transformOrigin: "50% 100%" }}>
            <div className="hs-idle">
              {poseA ? (
                <div className="relative" style={{ height: 124, width: 124 * 0.8 }}>
                  <img ref={poseRefA} src={poseA} alt="" decoding="async" className={cx("absolute inset-0 h-full w-full object-contain object-bottom", resting && "opacity-0")} />
                  {poseB && <img ref={poseRefB} src={poseB} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" />}
                  {extra.rest && <img ref={poseRefRest} src={extra.rest} alt="" decoding="async" className={cx("absolute inset-0 h-full w-full object-contain object-bottom", !resting && "opacity-0")} style={restStyle} />}
                  {extra.yield && <img ref={poseRefYield} src={extra.yield} alt="" decoding="async" className="absolute inset-0 h-full w-full object-contain object-bottom opacity-0" style={extra.yieldStyle} />}
                  {station === "tempering" && <div ref={(el) => void (temper.current.aura = el)} className="tm-aura absolute inset-0" style={soak ? { transform: "translate3d(-24%, -12%, 0)" } : undefined} />}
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
                  {station === "tempering" && <div ref={(el) => void (temper.current.aura = el)} className="tm-aura absolute inset-0" />}
                </div>
              )}
            </div>
          </div>
         </div>
        </div>

        {station === "tempering" && (
          <div className="pointer-events-none absolute z-[2]" style={{ left: "calc(50% - 75px)", bottom: 4, width: 150, height: 130 }}>
            <TemperFront theme={theme} refs={temper} />
          </div>
        )}

        {/* Your spirit pet of this craft keeps watch from the corner (as on the meditation card) */}
        <SpiritPetFigure
          game={game}
          skill={STATION_SKILL[station]}
          className="z-[2]"
          style={PET_CORNER}
          size={44}
        />

        <div ref={fx} className="gs-fx pointer-events-none absolute inset-0 z-[3]" />
      </div>
    </div>
  );
};
