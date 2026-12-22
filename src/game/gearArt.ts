// Which picture a piece of gear shows. Most pieces show their recipe's (gear/recipe/<recipe id>). A named piece made
// on a hunting-ground line (a companion's tale or court keepsake, a chapter heirloom) has a picture of its own
// (gear/recipe/keepsake_<tale|court>_<companion id>, gear/recipe/heirloom_<chapter id>); until it is painted, the
// nearest painted thing of its kind stands in (a hairpin for a hairpin, a bell for a bell), never the line's pendant
// that every keepsake once shared.
import type { GearInstance } from "../types/game";
import { artFor } from "../data/artRegistry";
import { STORY_HEIRLOOMS } from "../data/storyHeirlooms";
import { keepsakeObject, type KeepsakeSource } from "./taleKeepsake";

const HEIRLOOM_BY_NAME = new Map(Object.entries(STORY_HEIRLOOMS).map(([id, h]) => [h.name, id]));

/** The piece's own picture id and the object it is, when it is a keepsake or an heirloom. */
export function ownGearArt(g: Pick<GearInstance, "name"> & { uid?: string; art?: string }): { id: string; object: string } | null {
  if (g.art) return { id: g.art, object: g.name };
  const m = /^keepsake_(tale|court)_([a-z0-9]+)_/.exec(g.uid ?? "");
  if (m) return { id: `keepsake_${m[1]}_${m[2]}`, object: keepsakeObject(m[2], m[1] as KeepsakeSource).object };
  const chapter = HEIRLOOM_BY_NAME.get(g.name);
  if (chapter) return { id: `heirloom_${chapter}`, object: g.name };
  return null;
}

/** Painted pieces of each kind, to stand in for one not yet painted (checked in order; the first that matches). */
const STAND_INS: [RegExp, string[]][] = [
  [/hairpin|hair-comb|comb/i, ["jade_hairpin"]],
  [/bell/i, ["samsara_bell", "blood_pendant"]],
  [/lantern/i, ["moonwell_memory_lantern"]],
  [/crown|circlet/i, ["qilin_crown", "legendary_misty_thickets"]],
  [/\bring\b/i, ["copper_ring", "inkstone_vermilion_seal_ring"]],
  [/seal/i, ["astral_crown"]],
  [/goblet|gourd|cauldron|censer/i, ["cinnabar_pill_censer"]],
  [/fan\b/i, ["qingyun_jade_fan"]],
  [/flying sword/i, ["cold_iron_saber"]],
  [/sword|blade|sabre/i, ["bamboo_sword", "cinnabar_sword", "thunder_sword", "wutong_phoenix_blade", "immortal_blade"]],
  [/robe|cloak|mantle|vestment/i, ["iron_silk_robe", "thunder_robe", "roc_feather_robe", "void_regalia", "starfall_astral_mantle", "wyrmscale_mantle", "frost_wolf_cloak"]],
  [/armour|armor/i, ["chaos_dragon_regalia", "hide_vestment", "wyrmscale_mantle"]],
  [/pendant|charm|key|blindfold|flute/i, ["pearl_pendant", "blood_pendant"]],
  [/bracers|gauntlet/i, ["bell_stair_ward"]],
];

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/** The stand-in picture for an unpainted named piece, given which gear/recipe pictures exist. */
export function standInArt(ownId: string, object: string, painted: (id: string) => boolean): string | undefined {
  for (const [re, ids] of STAND_INS) {
    if (!re.test(object)) continue;
    const have = ids.filter(painted);
    if (have.length) return have[hash(ownId) % have.length];
  }
  return undefined;
}

const hasArt = (id: string) => !!artFor("gear/recipe", id);

/** The id to look up under gear/recipe for this piece: its own picture, else a stand-in of its kind, else its recipe's. */
export function gearArtKey(g: Pick<GearInstance, "name" | "recipeId"> & { uid?: string; art?: string }): string | undefined {
  const own = ownGearArt(g);
  if (!own) return g.recipeId;
  if (hasArt(own.id)) return own.id;
  return standInArt(own.id, own.object, hasArt) ?? g.recipeId;
}
