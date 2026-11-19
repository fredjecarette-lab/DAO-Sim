// Builds the cauldron minigame's ingredient order from a running job's recipe.
// Icons are placeholders (emoji) until real art is added.

import { CROPS, PILLS } from "../../data/gameData";
import { FORGE_RECIPES, RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { TimedJob } from "../../data/timedActions";
import { LIBRARY_STUDIES } from "../../data/sectBuildings";
import { CropKey, ResourceKey } from "../../types/game";
import { CraftIngredient, MinigameParams } from "./types";
import { getTool } from "../../data/skills/tools";
import { getDish } from "../../data/skills/recipes";

const CROP_ICON: Partial<Record<CropKey, string>> = {
  grass: "🌱",
  lotus: "🪷",
  orchid: "🥀",
  ginseng: "🫚",
  flameberry: "🍓",
  goldmillet: "🌾",
  frostplum: "🫐",
  ashpepper: "🌶️",
  wyrmfruit: "🐉",
  thundershoot: "🎋",
  cloudrice: "🍚",
  chrysanthemum: "🌼",
  pantao: "🍑",
};
const CATEGORY_ICON: Record<string, string> = {
  Ore: "🪨",
  Timber: "🪵",
  Monster: "🦴",
  Arcane: "💠",
  Herb: "🌿",
  Fish: "🐟",
  Meat: "🍖",
  Treasure: "💎",
};

const CATALYST: Record<string, CraftIngredient> = {
  alchemy: { id: "cat_flame", name: "Spirit Flame", icon: "🔥" },
  forge: { id: "cat_quench", name: "Quench Water", icon: "💧" },
  scribe: { id: "cat_ink", name: "Cinnabar Ink", icon: "🖋️" },
  library: { id: "cat_lamp", name: "Reading Lamp", icon: "🏮" },
  cooking: { id: "cat_wok", name: "Hot Wok", icon: "🍳" },
};

const DECOYS: CraftIngredient[] = [
  { id: "decoy_ash", name: "Cold Ash", icon: "🌫️" },
  { id: "decoy_mud", name: "Swamp Mud", icon: "🟤" },
  { id: "decoy_bone", name: "Cracked Bone", icon: "🦷" },
];

function resourceIngredient(key: ResourceKey): CraftIngredient {
  const r = RESOURCES[key];
  return { id: `res_${key}`, name: r?.name ?? key, icon: CATEGORY_ICON[r?.category] ?? "🔹" };
}

export function craftParamsForJob(job: TimedJob, difficulty = 0.3): MinigameParams {
  const seq: CraftIngredient[] = [];
  if (job.station === "alchemy") {
    const def = PILLS.find((p) => p.key === job.targetId);
    Object.keys(def?.recipe ?? {}).forEach((k) =>
      seq.push({ id: `crop_${k}`, name: CROPS[k as CropKey].name, icon: CROP_ICON[k as CropKey] ?? "🌸" })
    );
    Object.keys(def?.materials ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
  } else if (job.station === "forge") {
    const def = FORGE_RECIPES.find((r) => r.id === job.targetId) ?? getTool(job.targetId);
    Object.keys(def?.materials ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
  } else if (job.station === "cooking") {
    const def = getDish(job.targetId);
    Object.keys(def?.herbs ?? {}).forEach((k) =>
      seq.push({ id: `crop_${k}`, name: CROPS[k as CropKey].name, icon: CROP_ICON[k as CropKey] ?? "🌸" })
    );
    Object.keys(def?.materials ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
  } else if (job.station === "scribe") {
    const def = SCROLL_RECIPES.find((r) => r.key === job.targetId);
    Object.keys(def?.materials ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
  } else if (job.station === "library") {
    const def = LIBRARY_STUDIES.find((s) => s.id === job.targetId);
    Object.keys(def?.cost.herbs ?? {}).forEach((k) =>
      seq.push({ id: `crop_${k}`, name: CROPS[k as CropKey].name, icon: CROP_ICON[k as CropKey] ?? "🌸" })
    );
    Object.keys(def?.cost.resources ?? {}).forEach((k) => seq.push(resourceIngredient(k as ResourceKey)));
    if (seq.length === 0) seq.push({ id: "slip_jade", name: "Jade Slip", icon: "📜" });
  }
  const sequence = [...seq.slice(0, 3), CATALYST[job.station] ?? CATALYST.alchemy];
  const decoyCount = sequence.length >= 4 ? 2 : 3;
  const decoys = [...DECOYS].sort(() => Math.random() - 0.5).slice(0, decoyCount);
  return { sequence, decoys, difficulty };
}
