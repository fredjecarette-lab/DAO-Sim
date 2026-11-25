// Which painted creature (src/art/gemini/creatures/<id>) stands for each Secret Grove's beast.
// The Mist Fox and the Stone Golem roam hunting grounds and have their own paintings; the Flame Wyrm
// and the Pagoda Guardian borrow the closest painted creature of their kind. Shared by the grove list,
// the grove fight and the Bestiary, so the same beast always looks the same.
import { artFor } from "./artRegistry";

export const GROVE_CREATURE: Record<string, string> = {
  grove_mist_den: "bamboo_hollows_ironclaw_fox",
  grove_cold_cavern: "coldiron_caverns_frost_golem",
  grove_wyrm_trench: "wyrm_trench_huoluan",
  grove_immortal_ruins: "cloud_sea_verdict_sentinel",
};

/** The grove beast's painting, if there is one. */
export function groveCreatureArt(groveId: string): string | undefined {
  const id = GROVE_CREATURE[groveId];
  return id ? artFor("creatures", id) : undefined;
}
