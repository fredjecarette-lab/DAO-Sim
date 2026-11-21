// The fourteen hunting grounds (one per major realm). Content is written in zonesA.ts (zones 0–6)
// and zonesB.ts (zones 7–13); this file only orders them and fills any zone not written yet.

import type { CombatStyle, MonsterDef, MonsterKind, ZoneDef } from "../../types/martial";
import type { ResourceKey } from "../../types/game";
import { ZONES_A } from "./zonesA";
import { ZONES_B } from "./zonesB";

/** The frame every zone follows (writers keep these ids, realm and material). */
export const ZONE_FRAME: { id: string; realmIndex: number; material: ResourceKey; theme: string }[] = [
  { id: "bamboo_hollows", realmIndex: 0, material: "mistfox_fang", theme: "Bamboo-sea hollows below Cloudpeak: mist foxes, bamboo vipers, wild spirit beasts" },
  { id: "misty_thickets", realmIndex: 1, material: "jade_stag_antler", theme: "Fog-bound valley thickets toward Azure Mist: stags, mist sprites, bandit-cultivators" },
  { id: "ironback_ravine", realmIndex: 2, material: "ironback_plate", theme: "A rocky ravine of armoured beasts: ironback boars, rock lizards, rogue disciples" },
  { id: "lotus_marshes", realmIndex: 3, material: "bloodcrow_plume", theme: "Crimson Lotus Gorge marshes: blood-lotus crows, steam toads, drowned ghosts" },
  { id: "coldiron_caverns", realmIndex: 4, material: "golem_heartstone", theme: "Cold-iron caverns under the mountains: stone golems, ore spirits, cave wyrmlings" },
  { id: "frostveil_steppe", realmIndex: 5, material: "frostfang_ivory", theme: "The white Frostveil steppe: frost wolves, ice wraiths, Frostveil deserters" },
  { id: "ashen_wastes", realmIndex: 6, material: "ashsteel_shard", theme: "Ashen Blade Wastes battlefields: blade spirits, ash ghouls, war-beasts of old armies" },
  { id: "wyrm_trench", realmIndex: 7, material: "wyrm_ember_heart", theme: "The Crimson Wyrm Trench: flame wyrms, magma golems, fire demons" },
  { id: "abyss_underways", realmIndex: 8, material: "abyssal_silk", theme: "Tunnels below the Velvet Abyss: silk-spinners, fox illusions, nether fiends" },
  { id: "roc_peaks", realmIndex: 9, material: "storm_talon", theme: "Storm-lashed peaks of the thunder rocs: rocs, lightning qilin, storm cultivators" },
  { id: "cloud_sea", realmIndex: 10, material: "cloudsea_scale", theme: "The sea of clouds below the Upper Citadel: cloud whales, celestial sentinels, heavenly hounds" },
  { id: "starfall_ruins", realmIndex: 11, material: "fallen_star_core", theme: "Ruins of the Starfall Court: star beasts, fallen astrologers, constellation constructs" },
  { id: "relic_ruins", realmIndex: 12, material: "pagoda_relic_shard", theme: "Nine-Heavens Relic Ruins: pagoda guardians, ancient immortal echoes, dragon remnants" },
  { id: "unwritten_edge", realmIndex: 13, material: "script_ash", theme: "The edge of the Heavenly Script by the Crimson Eclipse: Correction wardens, Echoes, unwritten things" },
];

const KINDS: MonsterKind[] = ["beast", "spirit", "construct", "cultivator", "demon", "undead", "dragon", "celestial"];
const STYLES: CombatStyle[] = ["blade", "flyingsword", "spellcraft"];

/** Stand-in creatures for a zone that has no written content yet (keeps the game playable). */
function placeholder(i: number): ZoneDef {
  const f = ZONE_FRAME[i];
  const mon = (rank: number): MonsterDef => ({
    id: `${f.id}_m${rank}`,
    name: `${f.id.replace(/_/g, " ")} creature ${rank}`,
    title: rank === 10 ? "Guardian" : rank === 9 ? "Elite" : "Denizen",
    kind: KINDS[(i + rank) % KINDS.length],
    weak: STYLES[(i + rank) % 3],
    resist: STYLES[(i + rank + 1) % 3],
    rank,
    lore: ["Not yet recorded.", "Not yet recorded.", "Not yet recorded."],
    drops: [{ key: f.material, min: 1, max: 1, chance: 0.15 + rank * 0.02 }],
  });
  return {
    id: f.id,
    name: f.id.replace(/_/g, " "),
    subtitle: f.theme,
    realmIndex: f.realmIndex,
    desc: f.theme,
    material: f.material,
    monsters: [1, 2, 3, 4, 5, 6, 7, 8].map(mon),
    elite: mon(9),
    boss: mon(10),
  };
}

const WRITTEN = new Map([...ZONES_A, ...ZONES_B].map((z) => [z.id, z]));

/** All hunting grounds, in order. */
export const ZONES: ZoneDef[] = ZONE_FRAME.map((f, i) => WRITTEN.get(f.id) ?? placeholder(i));
