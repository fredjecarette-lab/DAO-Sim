// The extra gathering spots of each region (playtest: "not just a static second spot: some regions are
// more bountiful than others, and it should tie into the lore"). Every region keeps one main spot per
// craft (skills/nodes.ts); on top of that each has 0-2 extra spots per craft, by what its land holds (the
// Cold-Iron Caverns are thick with ore and have no trees; the Sea of Clouds teems with fish but has little
// stone; the Unwritten Edge has barely been written at all), and six regions hide one rare spot.
//   one extra spot opens halfway to the next tier (Lv.4, 11, 18 … 95); two open at the tier + 2 and + 5
//   a hidden spot opens at the tier + 6: slow, one treasure per action, the region's best weapons want it
// What the materials are for:
//   mining      a gem or mineral   → that region's jewellery (pendant, ring, sash)
//   woodcutting a second wood      → that region's ward, greaves and boots
//   trapping    a beast part       → that region's crown, mantle and bracers
//   foraging    a herb             → a dish or pill near its level
//   fishing     a fish             → a dish or pill near its level
// and every one goes into its region's specialty talisman (regionSpecialties.ts).
// Pure data: no imports beyond types, so items.ts, nodes.ts and gearLines.ts can all read it.

import type { GatheringSkillId, ResourceDef } from "../../types/game";

export type SecondMaterial = Omit<ResourceDef, "key" | "tier"> & {
  key: string;
  glyph: string;
  uses: string;
  /** The spot that yields it. */
  spot: { id: string; name: string; desc: string };
};

export interface RegionGathering {
  /** Why the region yields what it does (shown on the gathering page). */
  lore: string;
  /** Extra spots per craft after the main one, in the order they open (none, one or two). */
  extra: Partial<Record<GatheringSkillId, SecondMaterial[]>>;
  /** A rare, hidden spot: opens late in the region, slow, one treasure per action. */
  hidden?: { skill: GatheringSkillId; material: SecondMaterial };
}

const TIER_LEVELS = [1, 7, 14, 21, 28, 35, 42, 49, 56, 63, 70, 77, 84, 91];
/** Level each region's first extra spot opens at (halfway between the tiers of nodes.ts). */
export const SECOND_SPOT_LEVELS = [4, 11, 18, 25, 32, 39, 46, 53, 60, 67, 74, 81, 88, 95];
/** Where a craft has two extra spots, they open at the tier + 2 and + 5 (even steps to the next tier at + 7). */
export const EARLY_SPOT_LEVELS = TIER_LEVELS.map((l) => l + 2);
export const THIRD_SPOT_LEVELS = TIER_LEVELS.map((l) => l + 5);
/** Level a region's hidden spot opens at. */
export const HIDDEN_SPOT_LEVELS = TIER_LEVELS.map((l) => l + 6);
/** Material tier (1-8: rarity and sale price) of each region's extra materials; hidden treasures are one higher. */
export const SECOND_SPOT_TIERS = [1, 2, 3, 3, 4, 5, 5, 6, 6, 6, 7, 7, 8, 8];

const ore = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Ore" });
const wood = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Timber" });
const herb = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Herb" });
const fish = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Fish" });
const part = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Monster" });
const treasure = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Treasure" });

/** One entry per region, in the order of ZONES (martial/zones.ts). */
export const REGION_GATHERING: RegionGathering[] = [
  // 0 · The Bamboo Hollows
  {
    lore: "A soft green valley of bamboo seas and slow streams. The hills are mostly clay, so ore is scarce.",
    extra: {
      logging: [
        wood({ key: "purple_bamboo", name: "Purple-Vein Bamboo", color: "#7a5a8a", glyph: "紫", desc: "Bamboo streaked with violet veins, springier than the common kind. Bows and wards love it.", uses: "Bamboo Hollows wards, greaves and boots, talismans", spot: { id: "log_purple_bamboo", name: "Violet Bamboo Thicket", desc: "A thicket where the bamboo grows striped with purple. It sings when the wind is right." } }),
        wood({ key: "bamboo_core", name: "Thousand-Year Bamboo Core", color: "#c8b060", glyph: "節", desc: "The golden heartwood of a bamboo older than the sect, hard as horn and still faintly green inside.", uses: "Bamboo Hollows wards, greaves and boots, talismans", spot: { id: "log_bamboo_core", name: "Ancestral Bamboo Stand", desc: "The oldest stand in the hollows, stalks as thick as pillars. The elders cut one a season." } }),
      ],
      foraging: [
        herb({ key: "fox_clover", name: "Fox-Ear Clover", color: "#6aa35a", glyph: "苜", desc: "Clover with leaves shaped like a fox’s ears. Foxes eat it to see through mist; cooks put it in porridge.", uses: "Cooking, talismans", spot: { id: "forage_fox_clover", name: "Fox-Run Clearing", desc: "A clearing the mist-foxes cross at dawn, carpeted with pointed clover." } }),
      ],
      fishing: [
        fish({ key: "mud_loach", name: "Mud Loach", color: "#8a7a5a", glyph: "鰍", desc: "A whiskered loach that hides in the brook’s mud. Slippery to catch, sweet in a broth.", uses: "Cooking, talismans", spot: { id: "fish_mud_flats", name: "Bamboo-Root Mud Flats", desc: "Where the brook slows among bamboo roots, loaches burrow into the warm mud." } }),
      ],
      hunting: [
        part({ key: "pheasant_plume", name: "Silver Pheasant Plume", color: "#c9c2b4", glyph: "雉", desc: "A long tail plume from the hollows’ silver pheasants, prized for fletching and fine hems.", uses: "Bamboo Hollows crowns, mantles and bracers, talismans", spot: { id: "hunt_pheasant_runs", name: "Pheasant Runs", desc: "Snares among the bamboo where silver pheasants scratch for seed." } }),
      ],
    },
  },
  // 1 · The Misty Thickets
  {
    lore: "Fog feeds the thicket: herbs crowd every hollow and small game is everywhere, but the fog hides the rock.",
    extra: {
      logging: [
        wood({ key: "camphor_wood", name: "Mistbark Camphor", color: "#8a7a5e", glyph: "樟", desc: "Camphor whose scent clears the head and keeps moths and lesser spirits out of chests.", uses: "Misty Thickets wards, greaves and boots, talismans", spot: { id: "log_camphor", name: "Camphor Hollow", desc: "Old camphor trees whose scent cuts through the thicket’s fog." } }),
      ],
      foraging: [
        herb({ key: "mist_mint", name: "Thicket Mint", color: "#7ec3a0", glyph: "薄", desc: "Cool mint that grows in the fog’s shadow. One leaf in the soup and the dantian feels rinsed.", uses: "Cooking, talismans", spot: { id: "forage_mist_mint", name: "Dripping Mint Banks", desc: "Stream banks where mint grows thick and the fog drips off every leaf." } }),
        herb({ key: "bellflower_root", name: "Shade Bellflower Root", color: "#b8a0d8", glyph: "桔", desc: "The pale root of a violet bellflower that grows only under the thickest fog. It opens the lungs and loosens stuck Qi.", uses: "Pills, talismans", spot: { id: "forage_bellflower", name: "Bellflower Shade", desc: "Deep shade under the canopy where violet bellflowers nod in the mist." } }),
      ],
      fishing: [
        fish({ key: "thicket_crayfish", name: "Thicket Crayfish", color: "#b0503a", glyph: "蝦", desc: "A red crayfish from the shaded streams. It pinches like a disciple who has missed dinner.", uses: "Cooking, talismans", spot: { id: "fish_crayfish_stream", name: "Shaded Crayfish Stream", desc: "A slow stream under ferns where crayfish crawl between the stones." } }),
      ],
      hunting: [
        part({ key: "fog_hare_fur", name: "Fog Hare Fur", color: "#d8d4cc", glyph: "兔", desc: "Soft grey fur from the hares that vanish into the fog. Warm, light and hard to come by.", uses: "Misty Thickets crowns, mantles and bracers, talismans", spot: { id: "hunt_fog_hare", name: "Fog-Hare Warrens", desc: "Burrows in the thicket where grey hares flicker in and out of the mist." } }),
      ],
    },
  },
  // 2 · Ironback Ravine
  {
    lore: "A raw cut through the mountain: stone in every wall, and only a trickle of water at the bottom.",
    extra: {
      mining: [
        ore({ key: "saltpetre", name: "Ravine Saltpetre", color: "#e6e0d0", glyph: "硝", desc: "White crusts scraped from the ravine walls. Alchemists fear it; firework-makers adore it.", uses: "Ironback Ravine jewellery, talismans", spot: { id: "mine_saltpetre", name: "Saltpetre Ledges", desc: "Ledges crusted white where the ravine’s water seeps out of the rock." } }),
        ore({ key: "lodestone", name: "Ironback Lodestone", color: "#3a3a40", glyph: "磁", desc: "Black stone that tugs at iron. Lay a needle on it and the needle points home.", uses: "Ironback Ravine jewellery, talismans", spot: { id: "mine_lodestone", name: "Lodestone Wall", desc: "A black wall in the ravine where dropped picks slide toward the rock on their own." } }),
      ],
      logging: [
        wood({ key: "ravine_oak", name: "Ironback Oak", color: "#5e4a36", glyph: "橡", desc: "Gnarled oak that grows in the ravine’s teeth, its grain so tight it turns a boar’s tusk.", uses: "Ironback Ravine wards, greaves and boots, talismans", spot: { id: "log_ravine_oak", name: "Gnarled Oak Ledge", desc: "Oaks clinging to the ravine wall, twisted by a thousand years of wind." } }),
      ],
      foraging: [
        herb({ key: "ravine_lichen", name: "Goat’s-Beard Lichen", color: "#a7b38a", glyph: "蘿", desc: "Pale lichen hanging from the rocks like an old man’s beard. Steeped, it steadies the breath.", uses: "Tea, talismans", spot: { id: "forage_lichen", name: "Bearded Rock Face", desc: "A rock face hung with pale lichen that sways like beards in the updraught." } }),
      ],
      hunting: [
        part({ key: "boar_tusk", name: "Ironback Boar Tusk", color: "#e4d8bc", glyph: "獠", desc: "A curved tusk from the ravine’s iron-backed boars, hard enough to scratch steel.", uses: "Ironback Ravine crowns, mantles and bracers, talismans", spot: { id: "hunt_boar_wallow", name: "Boar Wallows", desc: "Muddy wallows where the iron-backed boars come to cool their hides." } }),
      ],
    },
  },
  // 3 · The Blood-Lotus Marshes
  {
    lore: "Water everywhere and nothing solid to dig. The marsh teems with fish, and its heart hides a lotus older than the sect.",
    extra: {
      logging: [
        wood({ key: "mangrove_wood", name: "Bloodwood Mangrove", color: "#8a2e2a", glyph: "紅", desc: "Mangrove wood with red sap that sets like lacquer. It never rots, even underwater.", uses: "Blood-Lotus Marshes wards, greaves and boots, talismans", spot: { id: "log_mangrove", name: "Bloodwood Mangroves", desc: "Mangroves standing in the marsh on red roots, bleeding sap wherever you cut." } }),
      ],
      foraging: [
        herb({ key: "lotus_seedpod", name: "Blood-Lotus Seedpod", color: "#9a5a4a", glyph: "蓮", desc: "A dried seedpod of the marsh’s red lotus, rattling with bitter seeds that calm a racing heart.", uses: "Cooking, talismans", spot: { id: "forage_seedpods", name: "Seedpod Shallows", desc: "Shallows where last year’s lotus stand dry, heavy with rattling seedpods." } }),
      ],
      fishing: [
        fish({ key: "marsh_snakehead", name: "Marsh Snakehead", color: "#4a5a3a", glyph: "鱧", desc: "A fierce fish that breathes air and crosses mud. Cooks say its fight goes into the broth.", uses: "Cooking, talismans", spot: { id: "fish_snakehead_reeds", name: "Snakehead Reeds", desc: "Reed channels where snakeheads lurk and strike at anything that moves." } }),
        fish({ key: "pearl_mussel", name: "Marsh Pearl Mussel", color: "#b8a89a", glyph: "蚌", desc: "A fat mussel from the marsh bed. Most hold only meat; one in a hundred holds a red pearl.", uses: "Pills, talismans", spot: { id: "fish_mussel_beds", name: "Mussel Beds", desc: "Shallow beds where mussels crust the roots of the lotus." } }),
      ],
      hunting: [
        part({ key: "heron_plume", name: "Crimson Heron Plume", color: "#c45a5a", glyph: "鷺", desc: "A long red plume from the marsh herons, light as breath and stained with lotus.", uses: "Blood-Lotus Marshes crowns, mantles and bracers, talismans", spot: { id: "hunt_heron_roost", name: "Heron Roosts", desc: "Dead trees in the marsh where crimson herons roost at dusk." } }),
      ],
    },
    hidden: { skill: "foraging", material: treasure({ key: "blood_lotus_heart", name: "Blood-Lotus Heart", color: "#a81a2a", glyph: "心", desc: "The seed-heart of the lotus that drank a river of blood. It beats, slowly, if you hold it long enough.", uses: "Bastion Pill, talismans", spot: { id: "forage_lotus_heart", name: "The Lotus That Drank a River", desc: "At the marsh’s heart one lotus grew on a battlefield’s blood for a thousand years. It gives a seed-heart to the patient." } }) },
  },
  // 4 · The Cold-Iron Caverns
  {
    lore: "Deep underground, ore runs in every gallery, but no tree has ever grown down here.",
    extra: {
      mining: [
        ore({ key: "cave_sulphur", name: "Cave Sulphur", color: "#e0c84a", glyph: "硫", desc: "Yellow sulphur crystals from the caverns’ hot vents. It stinks, and it drives off damp spirits.", uses: "Cold-Iron Caverns jewellery, talismans", spot: { id: "mine_sulphur", name: "Sulphur Vents", desc: "Vents in the cavern floor ringed with yellow crystal and foul steam." } }),
        ore({ key: "galena", name: "Silver-Lead Galena", color: "#8a8e98", glyph: "鉛", desc: "Heavy grey cubes of lead ore laced with silver. The caverns grow them like salt.", uses: "Cold-Iron Caverns jewellery, talismans", spot: { id: "mine_galena", name: "Galena Grottoes", desc: "Grottoes where grey crystals grow in perfect cubes, stacked like a child’s blocks." } }),
      ],
      foraging: [
        herb({ key: "glowcap", name: "Cave Glowcap", color: "#9ad0c0", glyph: "菇", desc: "A mushroom that glows soft blue in the dark. Miners follow them home.", uses: "Cooking, talismans", spot: { id: "forage_glowcap", name: "Glowcap Gallery", desc: "A long gallery lit only by the blue glow of mushrooms on the walls." } }),
      ],
      fishing: [
        fish({ key: "blind_cavefish", name: "Blind Cavefish", color: "#e8d8d0", glyph: "盲", desc: "A pale fish that has never seen light. It finds the hook by the hum of your Qi.", uses: "Cooking, talismans", spot: { id: "fish_cave_lake", name: "Underground Lake", desc: "A black lake deep under the caverns, still as glass and full of pale fish." } }),
      ],
      hunting: [
        part({ key: "bat_leather", name: "Frost-Bat Leather", color: "#4a4e5a", glyph: "蝠", desc: "Thin, cold leather from the cavern bats’ wings. It sheds water and frost alike.", uses: "Cold-Iron Caverns crowns, mantles and bracers, talismans", spot: { id: "hunt_bat_roost", name: "Frost-Bat Roost", desc: "A high chamber where frost bats hang in their thousands." } }),
      ],
    },
  },
  // 5 · The Frostveil Steppe
  {
    lore: "Open tundra under ice: great herds roam it, while trees and herbs barely hold on.",
    extra: {
      mining: [
        ore({ key: "frost_opal", name: "Frost Opal", color: "#d6e8f0", glyph: "瑩", desc: "An opal with frost trapped inside, flashing blue and white. Always cold to the touch.", uses: "Frostveil Steppe jewellery, talismans", spot: { id: "mine_frost_opal", name: "Opal Ice-Falls", desc: "Frozen waterfalls on the steppe’s edge, opals glinting inside the ice." } }),
      ],
      fishing: [
        fish({ key: "ice_whitefish", name: "Ice-Hole Whitefish", color: "#dfe6ea", glyph: "鮊", desc: "A silver whitefish caught through holes in the ice. Its flesh is sweet and almost clear.", uses: "Cooking, talismans", spot: { id: "fish_ice_holes", name: "Ice-Fishing Holes", desc: "Holes cut in a frozen lake, each with its own little drift of snow." } }),
      ],
      hunting: [
        part({ key: "yak_wool", name: "Steppe Yak Wool", color: "#6a5848", glyph: "犛", desc: "Long, oily wool from the steppe’s wild yaks. A coat of it laughs at blizzards.", uses: "Frostveil Steppe crowns, mantles and bracers, talismans", spot: { id: "hunt_yak_herds", name: "Wild Yak Grounds", desc: "Grazing grounds where wild yaks shed their wool on the thorn bushes." } }),
        part({ key: "snow_leopard_pelt", name: "Snow Leopard Pelt", color: "#e0dcd0", glyph: "豹", desc: "A pale spotted pelt from the leopards that follow the yak herds. Warm as a hearth.", uses: "Frostveil Steppe crowns, mantles and bracers, talismans", spot: { id: "hunt_snow_leopards", name: "Leopard Crags", desc: "Rocky crags above the herds where snow leopards watch and wait." } }),
      ],
    },
  },
  // 6 · The Ashen Blade Wastes
  {
    lore: "An old battlefield gone to desert. Little lives here, but the ground is full of what the armies left.",
    extra: {
      mining: [
        ore({ key: "ash_obsidian", name: "Ash Obsidian", color: "#2a2628", glyph: "曜", desc: "Black glass born when the old wars burned the wastes. Its edges are sharper than any blade.", uses: "Ashen Wastes jewellery, talismans", spot: { id: "mine_obsidian", name: "Obsidian Scars", desc: "Long black scars of glass where a battle once burned the ground." } }),
      ],
      foraging: [
        herb({ key: "ember_thistle", name: "Ember Thistle", color: "#c45a3a", glyph: "薊", desc: "A thistle with glowing red heads that grows from old sword-wounds in the earth.", uses: "Pills, talismans", spot: { id: "forage_ember_thistle", name: "Thistle Battlefield", desc: "A field of spearheads gone to rust, crowded with glowing thistles." } }),
      ],
      hunting: [
        part({ key: "vulture_quill", name: "Ash Vulture Quill", color: "#5a4e46", glyph: "鷲", desc: "A quill from the vultures that circle the old battlefields. Scribes say it writes of endings.", uses: "Ashen Wastes crowns, mantles and bracers, talismans", spot: { id: "hunt_vultures", name: "Vulture Circles", desc: "High ground where the ash vultures land to pick at what the wars left." } }),
      ],
    },
    hidden: { skill: "mining", material: treasure({ key: "blade_shard_relic", name: "Fallen General’s Blade-Shard", color: "#6a6a72", glyph: "刃", desc: "A shard of a general’s sword from the old wars. It still cuts the hand that holds it carelessly.", uses: "Ashen Wastes weapons, talismans", spot: { id: "mine_buried_armoury", name: "Buried Armoury", desc: "A whole army’s weapons lie under one dune, where its last general fell. Dig slowly; the dead are proud." } }) },
  },
  // 7 · Crimson Wyrm Trench
  {
    lore: "The trench burns: gems grow in its heat, and herbs wither before they flower.",
    extra: {
      mining: [
        ore({ key: "wyrm_ruby", name: "Wyrmfire Ruby", color: "#c41a2a", glyph: "焱", desc: "A ruby grown in the heat of a wyrm’s lair, a flame still turning in its heart.", uses: "Wyrm Trench jewellery, talismans", spot: { id: "mine_wyrm_ruby", name: "Ruby Lair Walls", desc: "The walls of an empty wyrm lair, studded with rubies the heat has grown." } }),
        ore({ key: "fire_agate", name: "Fire Agate", color: "#c8602a", glyph: "瑪", desc: "Agate banded in orange and red, as if a flame had been frozen mid-flicker.", uses: "Wyrm Trench jewellery, talismans", spot: { id: "mine_fire_agate", name: "Fire-Agate Seams", desc: "Seams in the trench wall where banded agate cools out of the molten rock." } }),
      ],
      logging: [
        wood({ key: "dragonblood_resin", name: "Dragonblood Resin", color: "#8a1a1a", glyph: "血", desc: "Dark red resin bled from the trench’s dragon trees. It hardens like glass and heals like a salve.", uses: "Wyrm Trench wards, greaves and boots, talismans", spot: { id: "log_dragonblood", name: "Dragonblood Trees", desc: "Umbrella-shaped trees on the trench rim, weeping red resin down their trunks." } }),
      ],
      fishing: [
        fish({ key: "magma_eel", name: "Magma Eel", color: "#d0602a", glyph: "鱔", desc: "An eel that swims in the trench’s molten pools. Cook it quickly, before it cooks you.", uses: "Cooking, talismans", spot: { id: "fish_magma_pools", name: "Molten Pools", desc: "Pools of slow lava where eels glow like coals beneath the crust." } }),
      ],
      hunting: [
        part({ key: "salamander_skin", name: "Salamander Skin", color: "#d06a3a", glyph: "蜥", desc: "Fireproof skin shed by the trench’s salamanders. Wrap a hand in it and pick up a coal.", uses: "Wyrm Trench crowns, mantles and bracers, talismans", spot: { id: "hunt_salamanders", name: "Salamander Vents", desc: "Steam vents where fire salamanders bask and shed their skins." } }),
      ],
    },
  },
  // 8 · The Abyss Underways
  {
    lore: "Lightless rivers run through the Underways, rich with strange fish. Nothing that needs the sun grows here.",
    extra: {
      mining: [
        ore({ key: "abyss_onyx", name: "Abyssal Onyx", color: "#1e1a24", glyph: "墨", desc: "Onyx so black it seems to swallow lamplight. Hold it and your shadow leans toward it.", uses: "Abyss Underways jewellery, talismans", spot: { id: "mine_onyx", name: "Onyx Galleries", desc: "Long galleries where onyx veins run like ink through the dark stone." } }),
      ],
      foraging: [
        herb({ key: "ghost_lantern", name: "Ghost Lantern Flower", color: "#d8c86a", glyph: "籠", desc: "A flower like a paper lantern with a pale light inside. The dead are said to follow it home.", uses: "Pills, talismans", spot: { id: "forage_ghost_lantern", name: "Lantern Meadow", desc: "An underground meadow lit by drooping flowers that glow like lanterns." } }),
      ],
      fishing: [
        fish({ key: "abyss_shrimp", name: "Abyss Glass Shrimp", color: "#b8c8d8", glyph: "鰕", desc: "A shrimp so clear you can see its heart beat. It lights up when it is afraid.", uses: "Cooking, talismans", spot: { id: "fish_glass_shoals", name: "Glass-Shrimp Shoals", desc: "Shallows of a black river where clear shrimp drift in glowing clouds." } }),
        fish({ key: "abyss_crab", name: "Pale Abyss Crab", color: "#d8d0c8", glyph: "蟹", desc: "A white crab from the black rivers, its shell thin as paper and its meat sweet as pear.", uses: "Cooking, talismans", spot: { id: "fish_crab_banks", name: "Pale-Crab Banks", desc: "Silt banks on a black river where white crabs scuttle toward any light." } }),
      ],
      hunting: [
        part({ key: "gloom_moth_wing", name: "Gloom-Moth Wing", color: "#5a4a6a", glyph: "蛾", desc: "A wing as wide as a hand from the moths of the Underways. Its dust dims any light nearby.", uses: "Abyss Underways crowns, mantles and bracers, talismans", spot: { id: "hunt_gloom_moths", name: "Gloom-Moth Caverns", desc: "Caverns where great moths gather around anything that glows." } }),
      ],
    },
    hidden: { skill: "fishing", material: treasure({ key: "night_pearl", name: "Abyssal Night-Pearl", color: "#3a3a5a", glyph: "珠", desc: "A black pearl that gives off its own light. Lamps in the Underways are lit with nothing else.", uses: "Abyss Underways weapons, talismans", spot: { id: "fish_pearl_abyss", name: "Pearl-Oyster Abyss", desc: "A pool so deep its bottom has never been seen, where great oysters open only for a still line." } }) },
  },
  // 9 · Thunder Roc Peaks
  {
    lore: "Peaks where rocs nest and herds climb. The water falls away too fast for fish to stay.",
    extra: {
      mining: [
        ore({ key: "thunder_garnet", name: "Thunder Garnet", color: "#8a2a4a", glyph: "榴", desc: "A dark garnet that crackles when rubbed. Lightning seems to look for it.", uses: "Thunder Roc Peaks jewellery, talismans", spot: { id: "mine_garnet", name: "Struck Garnet Crags", desc: "Crags split by lightning, garnets glittering in every fresh crack." } }),
      ],
      logging: [
        wood({ key: "bolt_ash", name: "Bolt-Struck Ash", color: "#8a8270", glyph: "梣", desc: "Ash wood from trees the storms have struck. Its grain runs in the shape of a lightning bolt.", uses: "Thunder Roc Peaks wards, greaves and boots, talismans", spot: { id: "log_bolt_ash", name: "Lightning-Ash Saddle", desc: "A high saddle between peaks where every ash tree bears a lightning scar." } }),
      ],
      foraging: [
        herb({ key: "edelweiss", name: "Roc-Cliff Edelweiss", color: "#e8e4d0", glyph: "絨", desc: "A woolly white flower that grows only where rocs nest. Brave pickers only.", uses: "Pills, talismans", spot: { id: "forage_edelweiss", name: "Roc-Nest Cliffs", desc: "Cliffs below the roc nests, starred with woolly white flowers." } }),
      ],
      hunting: [
        part({ key: "ibex_horn", name: "Cliff Ibex Horn", color: "#a89878", glyph: "羚", desc: "A ridged horn from the ibex that climb where rocs hunt. Each ridge is a year it survived.", uses: "Thunder Roc Peaks crowns, mantles and bracers, talismans", spot: { id: "hunt_ibex_ledges", name: "Ibex Ledges", desc: "Ledges too narrow for a boot, where the cliff ibex graze above the clouds." } }),
        part({ key: "storm_weasel_pelt", name: "Storm Weasel Pelt", color: "#8a7a5a", glyph: "貂", desc: "The silky pelt of the weasels that run ahead of thunderstorms. It crackles when stroked.", uses: "Thunder Roc Peaks crowns, mantles and bracers, talismans", spot: { id: "hunt_storm_weasels", name: "Weasel Scree", desc: "Loose scree where storm weasels dart between the stones before the rain." } }),
      ],
    },
    hidden: { skill: "hunting", material: treasure({ key: "roc_crown_plume", name: "Roc King’s Crown Plume", color: "#3a5aa0", glyph: "冠", desc: "A crest feather of the roc king, storm-blue and taller than a man. It is shed once a season.", uses: "Thunder Roc Peaks weapons, talismans", spot: { id: "hunt_roc_king", name: "The Roc King’s Eyrie", desc: "The highest nest on the highest peak. The roc king tolerates one visitor a season, if they are quick." } }) },
  },
  // 10 · The Sea of Clouds
  {
    lore: "Floating isles over an endless cloud sea: the cloud teems with fish, but the isles hold little stone.",
    extra: {
      logging: [
        wood({ key: "cloud_mulberry", name: "Cloud Mulberry Bark", color: "#c8c0b0", glyph: "桑", desc: "Bark from the mulberries of the cloud isles; silkworms fed on their leaves spin thread like mist.", uses: "Sea of Clouds wards, greaves and boots, talismans", spot: { id: "log_cloud_mulberry", name: "Mulberry Isle", desc: "A drifting isle of old mulberry trees, their roots trailing into the clouds." } }),
      ],
      foraging: [
        herb({ key: "heaven_dew_lily", name: "Heaven-Dew Lily", color: "#f0e8f0", glyph: "百", desc: "A lily that opens only to catch dew falling from heaven. One drop of it is worth a day’s meditation.", uses: "Cooking, talismans", spot: { id: "forage_dew_lily", name: "Dew-Lily Shelves", desc: "Cloud shelves where lilies open their cups toward the sky." } }),
      ],
      fishing: [
        fish({ key: "cloud_manta", name: "Cloud Manta", color: "#a8b8d0", glyph: "鱝", desc: "A manta that glides through cloud instead of water. Fishermen catch it with kites.", uses: "Cooking, talismans", spot: { id: "fish_manta_drifts", name: "Manta Drifts", desc: "Open cloud where mantas glide in slow circles, rising with the warm air." } }),
        fish({ key: "flying_fish", name: "Cloud Flying Fish", color: "#c8d8f0", glyph: "飛", desc: "A silver fish with wing-fins that skims from cloud to cloud. Catch it mid-leap.", uses: "Cooking, talismans", spot: { id: "fish_flying_shoals", name: "Leaping Shoals", desc: "Cloud where flying fish break the surface in silver arcs." } }),
      ],
      hunting: [
        part({ key: "crane_down", name: "Cloud Crane Down", color: "#f4f4f0", glyph: "鶴", desc: "Down from the cranes that nest on the floating isles. A pillow of it brings dreams of flight.", uses: "Sea of Clouds crowns, mantles and bracers, talismans", spot: { id: "hunt_crane_isles", name: "Crane Isles", desc: "Small floating isles where the white cranes nest and shed their down." } }),
      ],
    },
  },
  // 11 · Ruins of the Starfall Court
  {
    lore: "Fallen stars litter the courtyards. The court’s fountains have run dry, but its gardens linger.",
    extra: {
      mining: [
        ore({ key: "meteor_iron", name: "Meteoric Iron", color: "#4a4e60", glyph: "隕", desc: "Iron that fell from the sky with the Starfall Court, faintly patterned like frost on a window.", uses: "Starfall Court jewellery, talismans", spot: { id: "mine_meteor_iron", name: "Fallen-Star Shards", desc: "Black shards of a fallen star scattered across the ruined courtyards." } }),
        ore({ key: "star_sapphire", name: "Star Sapphire", color: "#3a4ab0", glyph: "藍", desc: "A blue stone with a six-rayed star inside. The court set them in its astrolabes.", uses: "Starfall Court jewellery, talismans", spot: { id: "mine_star_sapphire", name: "Shattered Observatory", desc: "The ruined observatory, its floor glittering with sapphires shaken from the instruments." } }),
      ],
      logging: [
        wood({ key: "star_willow", name: "Starwillow", color: "#a8b8c8", glyph: "柳", desc: "Willow whose catkins glow like stars at night. The court planted it to light its paths.", uses: "Starfall Court wards, greaves and boots, talismans", spot: { id: "log_star_willow", name: "Starwillow Walk", desc: "A ruined avenue still lined with willows whose catkins glow at dusk." } }),
      ],
      foraging: [
        herb({ key: "moonflower", name: "Moonflower", color: "#e8e8f8", glyph: "曇", desc: "A white flower that blooms for one night under the full moon, then closes for a year.", uses: "Pills, talismans", spot: { id: "forage_moonflower", name: "Moon Garden", desc: "The court’s ruined moon garden, where white flowers open only at night." } }),
      ],
      hunting: [
        part({ key: "star_owl_feather", name: "Star-Owl Feather", color: "#6a6a8a", glyph: "鴞", desc: "A dark feather spotted with silver, from the owls that roost in the court’s broken towers.", uses: "Starfall Court crowns, mantles and bracers, talismans", spot: { id: "hunt_star_owls", name: "Owl Towers", desc: "Broken observatory towers where star-owls watch the sky all night." } }),
      ],
    },
  },
  // 12 · Nine-Heavens Relic Ruins
  {
    lore: "An immortal’s gardens gone wild: herbs and old wood everywhere, but the beasts fled long ago.",
    extra: {
      mining: [
        ore({ key: "seal_bronze", name: "Heaven-Sealing Bronze", color: "#a8783a", glyph: "銅", desc: "Bronze from the ruins’ sealing bells, green with age and still humming a little.", uses: "Relic Ruins jewellery, talismans", spot: { id: "mine_seal_bronze", name: "Fallen Bell Field", desc: "A field of great bronze bells fallen from the pagoda, half sunk in the earth." } }),
      ],
      logging: [
        wood({ key: "relic_sandalwood", name: "Ancient Sandalwood", color: "#8a5a3a", glyph: "檀", desc: "Sandalwood from the ruins’ temple groves, ten thousand years old. One shaving scents a hall.", uses: "Relic Ruins wards, greaves and boots, talismans", spot: { id: "log_sandalwood", name: "Temple Sandalwood Grove", desc: "The overgrown grove behind a temple, its sandalwood still fragrant." } }),
      ],
      foraging: [
        herb({ key: "lingxiao_vine", name: "Lingxiao Trumpet Vine", color: "#e07a3a", glyph: "凌", desc: "An orange trumpet vine that climbs the pagoda’s ruins toward heaven. Its flowers open the channels.", uses: "Pills, talismans", spot: { id: "forage_lingxiao", name: "Vine-Grown Pagoda Steps", desc: "Pagoda steps climbed by orange trumpet vines, every flower pointing up." } }),
        herb({ key: "immortal_matsutake", name: "Immortal Pine Mushroom", color: "#a87a4a", glyph: "茸", desc: "A pine mushroom from an immortal’s grove, its scent alone enough to steady a wandering mind.", uses: "Cooking, talismans", spot: { id: "forage_matsutake", name: "Immortal Pine Needles", desc: "Deep beds of pine needles under the garden’s old pines, where mushrooms push up after rain." } }),
      ],
      fishing: [
        fish({ key: "golden_arowana", name: "Golden Arowana", color: "#e0b040", glyph: "黃", desc: "A golden fish from the ruins’ moats, said to bring fortune to any sect that keeps one.", uses: "Cooking, talismans", spot: { id: "fish_relic_moat", name: "Relic Moat", desc: "The ruins’ moat, choked with lotus, where golden fish still patrol." } }),
      ],
    },
    hidden: { skill: "logging", material: treasure({ key: "pagoda_heartbeam", name: "Pagoda Heart-Beam", color: "#7a4a2a", glyph: "樑", desc: "Wood from the central beam that held the Nine-Heavens pagoda up. It hums with the weight it carried.", uses: "Relic Ruins weapons, talismans", spot: { id: "log_pagoda_heartbeam", name: "The Fallen Heart-Beam", desc: "The pagoda’s great central beam lies across the ruins. Take only a sliver at a time; it is still holding something up." } }) },
  },
  // 13 · The Unwritten Edge
  {
    lore: "The world is still unwritten here: one place for each craft, and a single bed of jade that someone finished.",
    extra: {
    },
    hidden: { skill: "mining", material: treasure({ key: "blank_jade", name: "Blank Jade", color: "#f4f0e8", glyph: "璞", desc: "Jade with no colour and no flaw, waiting to be told what it is. The only thing at the Edge written in full.", uses: "Unwritten Edge weapons, talismans", spot: { id: "mine_blank_jade", name: "Uncarved Jade Bed", desc: "A bed of raw jade at the edge of the world, white as an empty page. Someone finished this one place." } }) },
  },];

/** Every extra and hidden material, with its region and craft (items.ts, the brief, the tests). */
export const EXTRA_MATERIALS: { region: number; skill: GatheringSkillId; index: number; hidden: boolean; material: SecondMaterial }[] =
  REGION_GATHERING.flatMap((r, region) => [
    ...(Object.entries(r.extra) as [GatheringSkillId, SecondMaterial[]][]).flatMap(([skill, list]) =>
      list.map((material, index) => ({ region, skill, index, hidden: false, material }))
    ),
    ...(r.hidden ? [{ region, skill: r.hidden.skill, index: 0, hidden: true, material: r.hidden.material }] : []),
  ]);
export const SECOND_MATERIAL_KEYS: string[] = EXTRA_MATERIALS.map((e) => e.material.key);
