// Builds the cauldron minigame's ingredient order from a running job's recipe.
// Ingredients show their real item art (crops, materials); catalysts and decoys are ink glyphs.

import { CROPS, PILLS } from "../../data/gameData";
import { FORGE_RECIPES, RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { TimedJob } from "../../data/timedActions";
import { LIBRARY_STUDIES } from "../../data/sectBuildings";
import { CropKey, ResourceKey } from "../../types/game";
import { CraftIngredient, MinigameParams } from "./types";
import { getTool } from "../../data/skills/tools";
import { getDish } from "../../data/skills/recipes";
import { resourceGlyph } from "../../data/skills/items";


const CATALYST: Record<string, CraftIngredient> = {
  alchemy: { id: "cat_flame", name: "Spirit Flame", icon: "火" },
  forge: { id: "cat_quench", name: "Quench Water", icon: "淬" },
  scribe: { id: "cat_ink", name: "Cinnabar Ink", icon: "墨" },
  library: { id: "cat_lamp", name: "Reading Lamp", icon: "燈" },
  cooking: { id: "cat_wok", name: "Hot Wok", icon: "鍋" },
};

const DECOYS: CraftIngredient[] = [
  { id: "decoy_ash", name: "Cold Ash", icon: "灰" },
  { id: "decoy_mud", name: "Swamp Mud", icon: "泥" },
  { id: "decoy_bone", name: "Cracked Bone", icon: "骨" },
];

function resourceIngredient(key: ResourceKey): CraftIngredient {
  const r = RESOURCES[key];
  return { id: `res_${key}`, name: r?.name ?? key, icon: resourceGlyph(key) ?? "材", art: { kind: "resource", key } };
}

function cropIngredient(key: string): CraftIngredient {
  const c = CROPS[key as CropKey];
  return { id: `crop_${key}`, name: c?.name ?? key, icon: c?.glyph ?? "草", art: { kind: "crop", key } };
}

export function craftParamsForJob(job: TimedJob, difficulty = 0.3): MinigameParams {
  const seq: CraftIngredient[] = [];
  if (job.station === "alchemy") {
    const def = PILLS.find((p) => p.key === job.targetId);
    Object.keys(def?.recipe ?? {}).forEach((k) =>
      seq.push(cropIngredient(k))
    );
    Object.keys(def?.materials ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
  } else if (job.station === "forge") {
    const def = FORGE_RECIPES.find((r) => r.id === job.targetId) ?? getTool(job.targetId);
    Object.keys(def?.materials ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
  } else if (job.station === "cooking") {
    const def = getDish(job.targetId);
    Object.keys(def?.herbs ?? {}).forEach((k) =>
      seq.push(cropIngredient(k))
    );
    Object.keys(def?.materials ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
  } else if (job.station === "scribe") {
    const def = SCROLL_RECIPES.find((r) => r.key === job.targetId);
    Object.keys(def?.materials ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
  } else if (job.station === "library") {
    const def = LIBRARY_STUDIES.find((s) => s.id === job.targetId);
    Object.keys(def?.cost.herbs ?? {}).forEach((k) =>
      seq.push(cropIngredient(k))
    );
    Object.keys(def?.cost.resources ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
    if (seq.length === 0) seq.push({ id: "slip_jade", name: "Jade Slip", icon: "簡" });
  }
  const sequence = [...seq.slice(0, 3), CATALYST[job.station] ?? CATALYST.alchemy];
  const decoyCount = sequence.length >= 4 ? 2 : 3;
  const decoys = [...DECOYS].sort(() => Math.random() - 0.5).slice(0, decoyCount);
  return { sequence, decoys, difficulty };
}
