import { SCENE_BACKDROPS } from "../../data/companionIllustrations";
import { ITEM_ART } from "../../data/itemIllustrations";
import { CITIES } from "../../data/worldData";
import { artFor } from "../../data/artRegistry";
import { groveCreatureArt } from "../../data/groveCreatures";

/** Sect panorama shown when the hero is at home. */
export const SECT_ART = "/src/assets/images/sect_map_panorama_1794845936313.webp";
/** Ink-wash dragon frontier (world map backdrop, realm fallback). */
export const FRONTIER_ART = SCENE_BACKDROPS.dragon;

/** Same backdrop order the Lore archive uses for cities, so art stays consistent. */
const CITY_BACKDROPS = [
  SCENE_BACKDROPS.village,
  SCENE_BACKDROPS.pavilion,
  SCENE_BACKDROPS.alchemy,
  SCENE_BACKDROPS.arena,
  SCENE_BACKDROPS.dragon,
];

/** Pictures the World screen shows right under the map (where you are, the city cards), for preloading. */
export function worldScreenArt(): string[] {
  return [SECT_ART, FRONTIER_ART, ...CITIES.map((c) => cityArt(c.id))];
}

export function cityArt(cityId: string, small = false): string {
  // A city's own painting (src/art/gemini/cities/<id>.webp) wins over the shared backdrops. `small`: its 192 px copy,
  // for a list's thumbnail (the 1080 px copy was decoded for a 40 px tile on every row of the World list).
  const own = artFor("cities", cityId, small ? true : "mid");
  if (own) return own;
  const idx = Math.max(0, CITIES.findIndex((c) => c.id === cityId));
  return CITY_BACKDROPS[idx % CITY_BACKDROPS.length];
}

/** Older stand-ins, only if a grove beast's painting is ever missing. */
const GROVE_ART: Record<string, string> = {
  grove_mist_den: SCENE_BACKDROPS.dragon,
  grove_cold_cavern: ITEM_ART.ore,
  grove_wyrm_trench: ITEM_ART.monster,
  grove_immortal_ruins: ITEM_ART.arcane,
};

/** A domain's own painting (src/art/gemini/domains/<id>.webp), if there is one. */
export function domainArt(realmId: string, size: boolean | "mid" = false): string | undefined {
  return artFor("domains", realmId, size);
}

export function groveArt(groveId: string): string {
  // The grove beast's painting (the same one the fight and the Bestiary show).
  return groveCreatureArt(groveId) ?? GROVE_ART[groveId] ?? ITEM_ART.monster;
}

/** Short plaque names for the painted map (falls back to the first two words). */
const SHORT_NAMES: Record<string, string> = {
  qingyun_market: "Qingyun Market",
  jade_harbor: "Jade Harbour",
  cinnabar_valley: "Cinnabar Valley",
  starfall_citadel: "Starfall Citadel",
  ashfall_waystation: "Ashfall Waystation",
  cloudsea_market: "Cloud-Sea Market",
  willow_ferry: "Willow Ferry",
  inkstone_academy: "Inkstone Academy",
  thousand_bell_monastery: "Thousand Bells",
  moonwell_ghost_market: "Moonwell Market",
};

export function cityShortName(cityId: string, name: string): string {
  return SHORT_NAMES[cityId] ?? name.split(" ").slice(0, 2).join(" ");
}
