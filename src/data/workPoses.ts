// Painted poses for the work scenes (gathering: components/skills/GatherStage.tsx; crafting: CraftStage.tsx; the
// Herb Terrace: sect/GardenStage.tsx), as drop-in art. Brief: docs/gemini-content/COMPANION_ART_BRIEF.md
// part 1 (scripts/companion-art-brief.ts).
//
//   figures/gather/<skill>_rest    the Sovereign takes a breather at this craft (shown now and then, and while idle)
//   figures/gather/<skill>_yield   he looks over what he just got (shown now and then when an action yields)
//   figures/work/<companion>_1     a companion at their own craft: the wind-up …
//   figures/work/<companion>_2     … and the action; swapped in rhythm beside you (the only other figure in a work
//                                  scene: overseers and Hall Masters show in their panels, not there).
// Until a companion's pair is painted they stand in their fighting figure (figures/companions/<id>).
import type { IdleSkillId } from "../types/game";
import { artFor } from "./artRegistry";
import { WORK_TOGETHER } from "./companions/workTogether";

/** The crafts that have a scene with the Sovereign's painted poses. */
export const HERO_SCENE_SKILLS = ["mining", "logging", "foraging", "fishing", "hunting", "cooking", "alchemy", "forging", "scribing", "tempering"] as const;
export type HeroSceneSkill = (typeof HERO_SCENE_SKILLS)[number];

/** What each extra stance shows (the brief). */
export const HERO_EXTRA_POSES: Record<HeroSceneSkill, { rest: string; yield: string }> = {
  mining: { rest: "leaning on his pickaxe, wiping his brow with a sleeve", yield: "holding up a fresh chunk of ore to the light, turning it" },
  logging: { rest: "axe resting on his shoulder, catching his breath", yield: "lifting a cut log onto his shoulder, satisfied" },
  foraging: { rest: "crouched, sniffing a herb sprig, basket at his side", yield: "standing, holding up a bundle of herbs, basket on his arm" },
  fishing: { rest: "seated on the bank, rod propped beside him, a gourd of tea", yield: "holding up a fresh catch by the gills, rod in the other hand" },
  hunting: { rest: "kneeling in cover, a coil of snare cord in his lap, watching", yield: "carrying a trapped catch over his shoulder, snare cord in hand" },
  cooking: { rest: "tasting from a ladle, eyes closed, judging the broth", yield: "presenting a finished steaming dish in both hands" },
  alchemy: { rest: "seated cross-legged, eyes closed, a hand over the cauldron's warmth", yield: "holding a fresh glowing pill between two fingers, studying it" },
  forging: { rest: "wiping his hands on a cloth, hammer set on the anvil", yield: "raising a finished blade, sighting along its edge" },
  scribing: { rest: "brush held aside, reading over the talisman sheet", yield: "holding up a finished talisman, its script faintly glowing" },
  tempering: { rest: "standing still, breathing out a long plume of qi, eyes closed", yield: "flexing a fist, a sheen of hardened qi over his forearm" },
};

export const heroRestId = (skill: string) => `${skill}_rest`;
export const heroYieldId = (skill: string) => `${skill}_yield`;

/** Stances painted at a larger figure scale than his work poses (the head measured against the work poses'), so
 *  he would grow when one fades in (owner, Dec 2026). Each is drawn this much smaller, feet on the same ground. */
export const HERO_POSE_SCALE: Record<string, number> = {
  alchemy_rest: 0.74,
  alchemy_yield: 0.78,
  foraging_rest: 0.74,
  hunting_rest: 0.72,
  // Seated on his rock, robes spread: drawn smaller still, so he sits lower than he stands.
  fishing_rest: 0.8,
  // The standing ones fill the whole picture, and their long sleeves and robes make him read bulkier than in his
  // work poses: at the work poses' height he still looked bigger (owner, Dec 2026: cooking and fishing), so they are
  // drawn a touch under it. Tempering's stances are painted larger, so its rest and yield need less.
  cooking_rest: 0.88,
  cooking_yield: 0.88,
  fishing_yield: 0.88,
  foraging_yield: 0.88,
  forging_rest: 0.88,
  forging_yield: 0.88,
  hunting_yield: 0.88,
  logging_rest: 0.88,
  logging_yield: 0.88,
  mining_rest: 0.88,
  mining_yield: 0.88,
  scribing_rest: 0.88,
  scribing_yield: 0.88,
  tempering_rest: 0.93,
  tempering_yield: 0.93,
};
/** Stances painted from the knee up, with no feet: drawn on the floor line he stood sunk to the knees (owner, Dec 2026:
 *  “the one where he is looking at the item” in alchemy). Kept out of the scene, and asked of Gemini again full length. */
export const HERO_POSE_CROPPED = new Set<string>(["alchemy_yield"]);
/** Style for a pose picture: scaled down to match the work poses where painted bigger (still, never animated). */
export const heroPoseStyle = (poseId: string): { transform: string; transformOrigin: string } | undefined => {
  const s = HERO_POSE_SCALE[poseId];
  if (!s) return undefined;
  return { transform: `scale(${s})`, transformOrigin: "50% 100%" };
};

/** The Sovereign's extra stances at a craft, where painted (tile copies, drawn in a scene), with their scale. */
export function heroExtraPoses(skill: string): {
  rest?: string;
  yield?: string;
  restStyle?: ReturnType<typeof heroPoseStyle>;
  yieldStyle?: ReturnType<typeof heroPoseStyle>;
} {
  return {
    rest: artFor("figures/gather", heroRestId(skill), "tile"),
    yield: HERO_POSE_CROPPED.has(heroYieldId(skill)) ? undefined : artFor("figures/gather", heroYieldId(skill), "tile"),
    restStyle: heroPoseStyle(heroRestId(skill)),
    yieldStyle: heroPoseStyle(heroYieldId(skill)),
  };
}

/** A companion's two work poses at this craft: only at their own craft, and only once both are painted. */
export function mateWorkPoses(
  companionId: string | undefined,
  skill: IdleSkillId | string | undefined,
  /** "tile" in a work scene (drawn about 100 px tall); the cards that show the pose large keep "mid". */
  size: "mid" | "tile" = "mid"
): [string, string] | undefined {
  if (!companionId || !skill || WORK_TOGETHER[companionId]?.craft !== skill) return undefined;
  const a = artFor("figures/work", `${companionId}_1`, size);
  const b = artFor("figures/work", `${companionId}_2`, size);
  return a && b ? [a, b] : undefined;
}

/** What each craft's two companion poses are (the brief). */
export const MATE_POSE_NOTES: Record<string, [string, string]> = {
  mining: ["pick raised overhead", "pick striking the rock"],
  logging: ["axe drawn back", "axe biting into a trunk"],
  foraging: ["reaching for a herb", "gathering it into a basket"],
  fishing: ["casting the line", "reeling in, rod bent"],
  hunting: ["setting a snare, crouched", "waiting in cover, alert"],
  farming: ["watering a herb bed", "kneeling, tending the sprouts"],
  alchemy: ["feeding qi into a cauldron, palm out", "tending the fire, adding an ingredient"],
  forging: ["hammer raised over the anvil", "hammer striking, sparks"],
  scribing: ["dipping the brush", "writing a talisman stroke"],
  cooking: ["stirring the wok", "tossing the wok, ingredients in the air"],
};
