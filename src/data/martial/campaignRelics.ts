// The Sons of Destiny's Fated Relics: each realm's invader carries the treasure the Heavenly Script handed him, and
// the first conquest of his realm takes it (owner, Dec 2026: campaigns should feed the chase for the best gear).
// Recipes are built in gearLines.ts (`relic_<realm id>`, and `relic_<realm id>_shattered` for a Destroy verdict).
// `zi` is the realm's gear line: its campaign boss's tier is zi + 1 (gameData's campaign levels, 4 + 7r; a test checks).
import type { EquipSlot } from "../../types/game";
import type { CombatStyle } from "../../types/martial";

export interface CampaignRelicDef {
  realmId: string;
  /** The gear line (tier − 1) of the realm's campaign boss. */
  zi: number;
  slot: EquipSlot;
  style?: CombatStyle;
  name: string;
  desc: string;
}

export const CAMPAIGN_RELICS: CampaignRelicDef[] = [
  {
    realmId: "azure_mist_valley",
    zi: 1,
    slot: "ring",
    name: "Black Ring of the Sleeping Elder",
    desc: "The second black ring the Script hid for Lin Feng in a cave below the lotus springs, for the night his first one failed him. You found it first. The soul meant to wake in it never did; the ring still remembers everything it would have taught.",
  },
  {
    realmId: "crimson_lotus_gorge",
    zi: 3,
    slot: "weapon",
    style: "blade",
    name: "Peach-Blossom Fate Fan",
    desc: "Chu Tianming’s folding fan, its ribs carved from peachwood that never grew in the Gorge. Open it and petals fall from nowhere; close it and the edge is sharper than it looks.",
  },
  {
    realmId: "jade_merchant_city",
    zi: 4,
    slot: "belt",
    name: "Bottomless Purse-Sash",
    desc: "The brocade sash Fang Yi’s heavenly eye picked out of a rag-seller’s basket, which the Script then filled with a city’s fortune. Its purse has no bottom, and coins slip into it by themselves.",
  },
  {
    realmId: "emerald_bamboo_sanctuary",
    zi: 4,
    slot: "treasure",
    name: "Heaven-Fallen Cauldron",
    desc: "The palm-sized bronze twin that fell in the same star as Mu Qingyang’s great cauldron, kept in his sleeve for the day the great one failed him. It never drank from the Sanctuary’s springs; it hums at your hip and refines the Qi around you.",
  },
  {
    realmId: "frostveil_domain",
    zi: 5,
    slot: "weapon",
    style: "flyingsword",
    name: "Star-Wed Frost Sword",
    desc: "The long sword the eleven noble houses forged for their destined consort, to be laid in his hands on the ice, its blade engraved with the star-readers’ prophecy of a wedding that never came. It never reached him. Frost gathers on it whenever it is drawn.",
  },
  {
    realmId: "ashen_blade_wastes",
    zi: 6,
    slot: "armor",
    name: "Ashen War-God’s Armour",
    desc: "The ghost armour of the war-god Duan Lie remembered being, hammered into ash-grey plates. Embers still stir in its seams when drums sound.",
  },
  {
    realmId: "velvet_abyss_citadel",
    zi: 7,
    slot: "weapon",
    style: "blade",
    name: "Demon-Blood Black Spear",
    desc: "Ye Xuan’s black spear, forged on his patron’s blood altars. The red veins along its shaft pulse with a heartbeat that is not yours.",
  },
  {
    realmId: "immortal_citadel",
    zi: 8,
    slot: "weapon",
    style: "spellcraft",
    name: "Jade Tablet of Judgment",
    desc: "The Upper Tribunal’s tablet that Cardinal Yin carried before him on the Verdict Stair. Every sentence it passed is still written on it, and a few new ones in your hand.",
  },
  {
    realmId: "starfall_celestial_court",
    zi: 9,
    slot: "offhand",
    name: "Armillary of the Mandate",
    desc: "Grand Astrologer Heng’s bronze armillary sphere, which turned to show what Heaven wanted. Its rings have stopped. It shows what you want now.",
  },
  {
    realmId: "crimson_eclipse_abyss",
    zi: 10,
    slot: "cape",
    name: "Mantle of Borrowed Faces",
    desc: "A mantle woven from the Echo Legion’s pale banners. Faces of old Sons of Destiny drift across it like reflections in water, and none of them can call you villain any more.",
  },
];

export const RELIC_BY_REALM = new Map(CAMPAIGN_RELICS.map((r) => [r.realmId, r]));
