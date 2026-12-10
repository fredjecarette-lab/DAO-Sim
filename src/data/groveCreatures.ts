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

/** The grove beast's painting, if there is one (`small`: the 192 px icon copy, for pictures drawn at 64 px or less). */
export function groveCreatureArt(groveId: string, small = false): string | undefined {
  const id = GROVE_CREATURE[groveId];
  return id ? artFor("creatures", id, small) : undefined;
}

/** Paintings that face right. An enemy stands on the right and should face left, toward you, so these are mirrored
 *  wherever they fight (playtest: “the troll in the second grove is facing right”). The rest face left. */
const FACES_RIGHT = ["coldiron_caverns_frost_golem", "abyss_underways_silk_crawler"];
let facesRightUrls: Set<string> | null = null;
/** Does this creature picture face away from the hero? (by its art URL) */
export function creatureFacesRight(src: string | undefined): boolean {
  if (!src) return false;
  facesRightUrls ??= new Set(FACES_RIGHT.map((id) => artFor("creatures", id)).filter((x): x is string => !!x));
  return facesRightUrls.has(src);
}
