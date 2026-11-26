// The second gathering spot of every craft in every region (playtest: "one material per region feels a bit
// light"). Each region's first spots open at the tier levels (1, 7, 14 … 91); these open halfway to the next
// (4, 11, 18 … 95), in the same region and realm, each with a material of its own:
//   mining      a gem or mineral   → that region's jewellery (pendant, ring, sash)
//   woodcutting a second wood      → that region's ward, greaves and boots
//   trapping    a beast part       → that region's crown, mantle and bracers
//   foraging    a herb             → a dish or pill near its level
//   fishing     a fish             → a dish near its level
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

/** Level each region's second spots open at (halfway between the tiers of nodes.ts). */
export const SECOND_SPOT_LEVELS = [4, 11, 18, 25, 32, 39, 46, 53, 60, 67, 74, 81, 88, 95];
/** Material tier (1-8: rarity and sale price) of each region's second materials. */
export const SECOND_SPOT_TIERS = [1, 2, 3, 3, 4, 5, 5, 6, 6, 6, 7, 7, 8, 8];

type Region = Record<GatheringSkillId, SecondMaterial>;
const ore = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Ore" });
const wood = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Timber" });
const herb = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Herb" });
const fish = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Fish" });
const part = (m: Omit<SecondMaterial, "category">): SecondMaterial => ({ ...m, category: "Monster" });

/** One entry per region, in the order of ZONES (martial/zones.ts). */
export const SECOND_SPOTS: Region[] = [
  // 0 · The Bamboo Hollows
  {
    mining: ore({ key: "mist_jade", name: "River Mist Jade", color: "#9cc9b0", glyph: "玉", desc: "Pale green pebbles of jade the mountain streams wash out of the hollows. Cloudy, cheap and lucky.", uses: "Bamboo Hollows jewellery, talismans", spot: { id: "mine_mist_jade", name: "Jade-Pebble Streambed", desc: "A cold stream that rolls jade pebbles out of the hill. Sift the gravel and mind your fingers." } }),
    logging: wood({ key: "purple_bamboo", name: "Purple-Vein Bamboo", color: "#7a5a8a", glyph: "紫", desc: "Bamboo streaked with violet veins, springier than the common kind. Bows and wards love it.", uses: "Bamboo Hollows wards, greaves and boots, talismans", spot: { id: "log_purple_bamboo", name: "Violet Bamboo Thicket", desc: "A thicket where the bamboo grows striped with purple. It sings when the wind is right." } }),
    foraging: herb({ key: "fox_clover", name: "Fox-Ear Clover", color: "#6aa35a", glyph: "苜", desc: "Clover with leaves shaped like a fox’s ears. Foxes eat it to see through mist; cooks put it in porridge.", uses: "Cooking, talismans", spot: { id: "forage_fox_clover", name: "Fox-Run Clearing", desc: "A clearing the mist-foxes cross at dawn, carpeted with pointed clover." } }),
    fishing: fish({ key: "mud_loach", name: "Mud Loach", color: "#8a7a5a", glyph: "鰍", desc: "A whiskered loach that hides in the brook’s mud. Slippery to catch, sweet in a broth.", uses: "Cooking, talismans", spot: { id: "fish_mud_flats", name: "Bamboo-Root Mud Flats", desc: "Where the brook slows among bamboo roots, loaches burrow into the warm mud." } }),
    hunting: part({ key: "pheasant_plume", name: "Silver Pheasant Plume", color: "#c9c2b4", glyph: "雉", desc: "A long tail plume from the hollows’ silver pheasants, prized for fletching and fine hems.", uses: "Bamboo Hollows crowns, mantles and bracers, talismans", spot: { id: "hunt_pheasant_runs", name: "Pheasant Runs", desc: "Snares among the bamboo where silver pheasants scratch for seed." } }),
  },
  // 1 · The Misty Thickets
  {
    mining: ore({ key: "fog_agate", name: "Fog Agate", color: "#b8b0c4", glyph: "瑪", desc: "Banded agate grey as morning fog. Held to the light, its bands drift.", uses: "Misty Thickets jewellery, talismans", spot: { id: "mine_fog_agate", name: "Fog-Agate Outcrop", desc: "Grey boulders split by frost, banded inside like a cloudy morning." } }),
    logging: wood({ key: "camphor_wood", name: "Mistbark Camphor", color: "#8a7a5e", glyph: "樟", desc: "Camphor whose scent clears the head and keeps moths and lesser spirits out of chests.", uses: "Misty Thickets wards, greaves and boots, talismans", spot: { id: "log_camphor", name: "Camphor Hollow", desc: "Old camphor trees whose scent cuts through the thicket’s fog." } }),
    foraging: herb({ key: "mist_mint", name: "Thicket Mint", color: "#7ec3a0", glyph: "薄", desc: "Cool mint that grows in the fog’s shadow. One leaf in the soup and the dantian feels rinsed.", uses: "Cooking, talismans", spot: { id: "forage_mist_mint", name: "Dripping Mint Banks", desc: "Stream banks where mint grows thick and the fog drips off every leaf." } }),
    fishing: fish({ key: "thicket_crayfish", name: "Thicket Crayfish", color: "#b0503a", glyph: "蝦", desc: "A red crayfish from the shaded streams. It pinches like a disciple who has missed dinner.", uses: "Cooking, talismans", spot: { id: "fish_crayfish_stream", name: "Shaded Crayfish Stream", desc: "A slow stream under ferns where crayfish crawl between the stones." } }),
    hunting: part({ key: "fog_hare_fur", name: "Fog Hare Fur", color: "#d8d4cc", glyph: "兔", desc: "Soft grey fur from the hares that vanish into the fog. Warm, light and hard to come by.", uses: "Misty Thickets crowns, mantles and bracers, talismans", spot: { id: "hunt_fog_hare", name: "Fog-Hare Warrens", desc: "Burrows in the thicket where grey hares flicker in and out of the mist." } }),
  },
  // 2 · Ironback Ravine
  {
    mining: ore({ key: "saltpetre", name: "Ravine Saltpetre", color: "#e6e0d0", glyph: "硝", desc: "White crusts scraped from the ravine walls. Alchemists fear it; firework-makers adore it.", uses: "Ironback Ravine jewellery, talismans", spot: { id: "mine_saltpetre", name: "Saltpetre Ledges", desc: "Ledges crusted white where the ravine’s water seeps out of the rock." } }),
    logging: wood({ key: "ravine_oak", name: "Ironback Oak", color: "#5e4a36", glyph: "橡", desc: "Gnarled oak that grows in the ravine’s teeth, its grain so tight it turns a boar’s tusk.", uses: "Ironback Ravine wards, greaves and boots, talismans", spot: { id: "log_ravine_oak", name: "Gnarled Oak Ledge", desc: "Oaks clinging to the ravine wall, twisted by a thousand years of wind." } }),
    foraging: herb({ key: "ravine_lichen", name: "Goat’s-Beard Lichen", color: "#a7b38a", glyph: "蘿", desc: "Pale lichen hanging from the rocks like an old man’s beard. Steeped, it steadies the breath.", uses: "Tea, talismans", spot: { id: "forage_lichen", name: "Bearded Rock Face", desc: "A rock face hung with pale lichen that sways like beards in the updraught." } }),
    fishing: fish({ key: "iron_catfish", name: "Iron-Scale Catfish", color: "#5a5e66", glyph: "鯰", desc: "A catfish with scales like hammered iron, fat from the ravine’s deep pools.", uses: "Cooking, talismans", spot: { id: "fish_catfish_pool", name: "Ravine-Bottom Pools", desc: "Deep, still pools at the foot of the ravine where whiskered shadows wait." } }),
    hunting: part({ key: "boar_tusk", name: "Ironback Boar Tusk", color: "#e4d8bc", glyph: "獠", desc: "A curved tusk from the ravine’s iron-backed boars, hard enough to scratch steel.", uses: "Ironback Ravine crowns, mantles and bracers, talismans", spot: { id: "hunt_boar_wallow", name: "Boar Wallows", desc: "Muddy wallows where the iron-backed boars come to cool their hides." } }),
  },
  // 3 · The Blood-Lotus Marshes
  {
    mining: ore({ key: "bog_iron", name: "Marsh Bog Iron", color: "#7a4a32", glyph: "沼", desc: "Rusty lumps of iron the marsh grows in its own mud. Ugly, but it takes a fine edge.", uses: "Blood-Lotus Marshes jewellery, talismans", spot: { id: "mine_bog_iron", name: "Rust-Red Bog", desc: "A bog where iron gathers in red lumps under the moss. Dig, then wash." } }),
    logging: wood({ key: "mangrove_wood", name: "Bloodwood Mangrove", color: "#8a2e2a", glyph: "紅", desc: "Mangrove wood with red sap that sets like lacquer. It never rots, even underwater.", uses: "Blood-Lotus Marshes wards, greaves and boots, talismans", spot: { id: "log_mangrove", name: "Bloodwood Mangroves", desc: "Mangroves standing in the marsh on red roots, bleeding sap wherever you cut." } }),
    foraging: herb({ key: "lotus_seedpod", name: "Blood-Lotus Seedpod", color: "#9a5a4a", glyph: "蓮", desc: "A dried seedpod of the marsh’s red lotus, rattling with bitter seeds that calm a racing heart.", uses: "Cooking, talismans", spot: { id: "forage_seedpods", name: "Seedpod Shallows", desc: "Shallows where last year’s lotus stand dry, heavy with rattling seedpods." } }),
    fishing: fish({ key: "marsh_snakehead", name: "Marsh Snakehead", color: "#4a5a3a", glyph: "鱧", desc: "A fierce fish that breathes air and crosses mud. Cooks say its fight goes into the broth.", uses: "Cooking, talismans", spot: { id: "fish_snakehead_reeds", name: "Snakehead Reeds", desc: "Reed channels where snakeheads lurk and strike at anything that moves." } }),
    hunting: part({ key: "heron_plume", name: "Crimson Heron Plume", color: "#c45a5a", glyph: "鷺", desc: "A long red plume from the marsh herons, light as breath and stained with lotus.", uses: "Blood-Lotus Marshes crowns, mantles and bracers, talismans", spot: { id: "hunt_heron_roost", name: "Heron Roosts", desc: "Dead trees in the marsh where crimson herons roost at dusk." } }),
  },
  // 4 · The Cold-Iron Caverns
  {
    mining: ore({ key: "cave_sulphur", name: "Cave Sulphur", color: "#e0c84a", glyph: "硫", desc: "Yellow sulphur crystals from the caverns’ hot vents. It stinks, and it drives off damp spirits.", uses: "Cold-Iron Caverns jewellery, talismans", spot: { id: "mine_sulphur", name: "Sulphur Vents", desc: "Vents in the cavern floor ringed with yellow crystal and foul steam." } }),
    logging: wood({ key: "petrified_wood", name: "Petrified Ironwood", color: "#7a7470", glyph: "化", desc: "Ironwood the caverns turned half to stone. Heavier than iron, it still shows its rings.", uses: "Cold-Iron Caverns wards, greaves and boots, talismans", spot: { id: "log_petrified", name: "Stone Forest Grotto", desc: "A grotto of trees the cave turned to stone a hundred thousand years ago." } }),
    foraging: herb({ key: "glowcap", name: "Cave Glowcap", color: "#9ad0c0", glyph: "菇", desc: "A mushroom that glows soft blue in the dark. Miners follow them home.", uses: "Cooking, talismans", spot: { id: "forage_glowcap", name: "Glowcap Gallery", desc: "A long gallery lit only by the blue glow of mushrooms on the walls." } }),
    fishing: fish({ key: "blind_cavefish", name: "Blind Cavefish", color: "#e8d8d0", glyph: "盲", desc: "A pale fish that has never seen light. It finds the hook by the hum of your Qi.", uses: "Cooking, talismans", spot: { id: "fish_cave_lake", name: "Underground Lake", desc: "A black lake deep under the caverns, still as glass and full of pale fish." } }),
    hunting: part({ key: "bat_leather", name: "Frost-Bat Leather", color: "#4a4e5a", glyph: "蝠", desc: "Thin, cold leather from the cavern bats’ wings. It sheds water and frost alike.", uses: "Cold-Iron Caverns crowns, mantles and bracers, talismans", spot: { id: "hunt_bat_roost", name: "Frost-Bat Roost", desc: "A high chamber where frost bats hang in their thousands." } }),
  },
  // 5 · The Frostveil Steppe
  {
    mining: ore({ key: "frost_opal", name: "Frost Opal", color: "#d6e8f0", glyph: "瑩", desc: "An opal with frost trapped inside, flashing blue and white. Always cold to the touch.", uses: "Frostveil Steppe jewellery, talismans", spot: { id: "mine_frost_opal", name: "Opal Ice-Falls", desc: "Frozen waterfalls on the steppe’s edge, opals glinting inside the ice." } }),
    logging: wood({ key: "snow_birch", name: "Snow Birch Bark", color: "#e8e4dc", glyph: "樺", desc: "Paper-white bark from the steppe’s birches. Waterproof, it makes boxes, boots and talisman sheets.", uses: "Frostveil Steppe wards, greaves and boots, talismans", spot: { id: "log_snow_birch", name: "Snow-Birch Stand", desc: "A lone stand of birches, white on white, the only trees for a hundred li." } }),
    foraging: herb({ key: "frost_thyme", name: "Frost Thyme", color: "#8aa8a0", glyph: "芷", desc: "Low thyme that flowers under snow. Its smoke keeps the cold out of a traveller’s bones.", uses: "Cooking, talismans", spot: { id: "forage_frost_thyme", name: "Wind-Scoured Slopes", desc: "Slopes the wind keeps bare of snow, where thyme grows flat to the ground." } }),
    fishing: fish({ key: "ice_whitefish", name: "Ice-Hole Whitefish", color: "#dfe6ea", glyph: "鮊", desc: "A silver whitefish caught through holes in the ice. Its flesh is sweet and almost clear.", uses: "Cooking, talismans", spot: { id: "fish_ice_holes", name: "Ice-Fishing Holes", desc: "Holes cut in a frozen lake, each with its own little drift of snow." } }),
    hunting: part({ key: "yak_wool", name: "Steppe Yak Wool", color: "#6a5848", glyph: "犛", desc: "Long, oily wool from the steppe’s wild yaks. A coat of it laughs at blizzards.", uses: "Frostveil Steppe crowns, mantles and bracers, talismans", spot: { id: "hunt_yak_herds", name: "Wild Yak Grounds", desc: "Grazing grounds where wild yaks shed their wool on the thorn bushes." } }),
  },
  // 6 · The Ashen Blade Wastes
  {
    mining: ore({ key: "ash_obsidian", name: "Ash Obsidian", color: "#2a2628", glyph: "曜", desc: "Black glass born when the old wars burned the wastes. Its edges are sharper than any blade.", uses: "Ashen Wastes jewellery, talismans", spot: { id: "mine_obsidian", name: "Obsidian Scars", desc: "Long black scars of glass where a battle once burned the ground." } }),
    logging: wood({ key: "ash_charwood", name: "Battlefield Charwood", color: "#3a3632", glyph: "炭", desc: "Wood charred by sword-fire that never quite went out. Smiths want it for the hottest forges.", uses: "Ashen Wastes wards, greaves and boots, talismans", spot: { id: "log_charwood", name: "Charred Grove", desc: "A grove that burned a thousand years ago and still smoulders at the roots." } }),
    foraging: herb({ key: "ember_thistle", name: "Ember Thistle", color: "#c45a3a", glyph: "薊", desc: "A thistle with glowing red heads that grows from old sword-wounds in the earth.", uses: "Pills, talismans", spot: { id: "forage_ember_thistle", name: "Thistle Battlefield", desc: "A field of spearheads gone to rust, crowded with glowing thistles." } }),
    fishing: fish({ key: "cinder_crab", name: "Cinder Crab", color: "#a83a2a", glyph: "蟹", desc: "A crab from the wastes’ hot springs, its shell already red as if cooked.", uses: "Cooking, talismans", spot: { id: "fish_hot_springs", name: "Ash Hot Springs", desc: "Steaming springs among the ash where red crabs scuttle over the stones." } }),
    hunting: part({ key: "vulture_quill", name: "Ash Vulture Quill", color: "#5a4e46", glyph: "鷲", desc: "A quill from the vultures that circle the old battlefields. Scribes say it writes of endings.", uses: "Ashen Wastes crowns, mantles and bracers, talismans", spot: { id: "hunt_vultures", name: "Vulture Circles", desc: "High ground where the ash vultures land to pick at what the wars left." } }),
  },
  // 7 · Crimson Wyrm Trench
  {
    mining: ore({ key: "wyrm_ruby", name: "Wyrmfire Ruby", color: "#c41a2a", glyph: "焱", desc: "A ruby grown in the heat of a wyrm’s lair, a flame still turning in its heart.", uses: "Wyrm Trench jewellery, talismans", spot: { id: "mine_wyrm_ruby", name: "Ruby Lair Walls", desc: "The walls of an empty wyrm lair, studded with rubies the heat has grown." } }),
    logging: wood({ key: "dragonblood_resin", name: "Dragonblood Resin", color: "#8a1a1a", glyph: "血", desc: "Dark red resin bled from the trench’s dragon trees. It hardens like glass and heals like a salve.", uses: "Wyrm Trench wards, greaves and boots, talismans", spot: { id: "log_dragonblood", name: "Dragonblood Trees", desc: "Umbrella-shaped trees on the trench rim, weeping red resin down their trunks." } }),
    foraging: herb({ key: "dragon_whisker", name: "Dragon-Whisker Fern", color: "#8a6a2a", glyph: "須", desc: "A fern whose fronds curl like a dragon’s whiskers. It burns the tongue and wakes the blood.", uses: "Pills, talismans", spot: { id: "forage_dragon_whisker", name: "Whisker-Fern Ledges", desc: "Hot ledges above the trench where curling ferns grow out of the cracks." } }),
    fishing: fish({ key: "magma_eel", name: "Magma Eel", color: "#d0602a", glyph: "鱔", desc: "An eel that swims in the trench’s molten pools. Cook it quickly, before it cooks you.", uses: "Cooking, talismans", spot: { id: "fish_magma_pools", name: "Molten Pools", desc: "Pools of slow lava where eels glow like coals beneath the crust." } }),
    hunting: part({ key: "salamander_skin", name: "Salamander Skin", color: "#d06a3a", glyph: "蜥", desc: "Fireproof skin shed by the trench’s salamanders. Wrap a hand in it and pick up a coal.", uses: "Wyrm Trench crowns, mantles and bracers, talismans", spot: { id: "hunt_salamanders", name: "Salamander Vents", desc: "Steam vents where fire salamanders bask and shed their skins." } }),
  },
  // 8 · The Abyss Underways
  {
    mining: ore({ key: "abyss_onyx", name: "Abyssal Onyx", color: "#1e1a24", glyph: "墨", desc: "Onyx so black it seems to swallow lamplight. Hold it and your shadow leans toward it.", uses: "Abyss Underways jewellery, talismans", spot: { id: "mine_onyx", name: "Onyx Galleries", desc: "Long galleries where onyx veins run like ink through the dark stone." } }),
    logging: wood({ key: "shadow_bamboo", name: "Shadow Bamboo", color: "#2e3a3a", glyph: "影", desc: "Black bamboo that grows without light. Cut, it casts no shadow of its own.", uses: "Abyss Underways wards, greaves and boots, talismans", spot: { id: "log_shadow_bamboo", name: "Lightless Bamboo Grove", desc: "A bamboo grove in a cavern that has never seen the sun. The stalks are black." } }),
    foraging: herb({ key: "ghost_lantern", name: "Ghost Lantern Flower", color: "#d8c86a", glyph: "籠", desc: "A flower like a paper lantern with a pale light inside. The dead are said to follow it home.", uses: "Pills, talismans", spot: { id: "forage_ghost_lantern", name: "Lantern Meadow", desc: "An underground meadow lit by drooping flowers that glow like lanterns." } }),
    fishing: fish({ key: "abyss_shrimp", name: "Abyss Glass Shrimp", color: "#b8c8d8", glyph: "鰕", desc: "A shrimp so clear you can see its heart beat. It lights up when it is afraid.", uses: "Cooking, talismans", spot: { id: "fish_glass_shoals", name: "Glass-Shrimp Shoals", desc: "Shallows of a black river where clear shrimp drift in glowing clouds." } }),
    hunting: part({ key: "gloom_moth_wing", name: "Gloom-Moth Wing", color: "#5a4a6a", glyph: "蛾", desc: "A wing as wide as a hand from the moths of the Underways. Its dust dims any light nearby.", uses: "Abyss Underways crowns, mantles and bracers, talismans", spot: { id: "hunt_gloom_moths", name: "Gloom-Moth Caverns", desc: "Caverns where great moths gather around anything that glows." } }),
  },
  // 9 · Thunder Roc Peaks
  {
    mining: ore({ key: "thunder_garnet", name: "Thunder Garnet", color: "#8a2a4a", glyph: "榴", desc: "A dark garnet that crackles when rubbed. Lightning seems to look for it.", uses: "Thunder Roc Peaks jewellery, talismans", spot: { id: "mine_garnet", name: "Struck Garnet Crags", desc: "Crags split by lightning, garnets glittering in every fresh crack." } }),
    logging: wood({ key: "bolt_ash", name: "Bolt-Struck Ash", color: "#8a8270", glyph: "梣", desc: "Ash wood from trees the storms have struck. Its grain runs in the shape of a lightning bolt.", uses: "Thunder Roc Peaks wards, greaves and boots, talismans", spot: { id: "log_bolt_ash", name: "Lightning-Ash Saddle", desc: "A high saddle between peaks where every ash tree bears a lightning scar." } }),
    foraging: herb({ key: "edelweiss", name: "Roc-Cliff Edelweiss", color: "#e8e4d0", glyph: "絨", desc: "A woolly white flower that grows only where rocs nest. Brave pickers only.", uses: "Pills, talismans", spot: { id: "forage_edelweiss", name: "Roc-Nest Cliffs", desc: "Cliffs below the roc nests, starred with woolly white flowers." } }),
    fishing: fish({ key: "thunder_trout", name: "Thunder Trout", color: "#6a7aa0", glyph: "鱒", desc: "A trout that rises when thunder rolls. Its flesh has a faint, pleasant sting.", uses: "Cooking, talismans", spot: { id: "fish_trout_tarn", name: "Storm Tarn", desc: "A high mountain tarn where trout leap at every flash of lightning." } }),
    hunting: part({ key: "ibex_horn", name: "Cliff Ibex Horn", color: "#a89878", glyph: "羚", desc: "A ridged horn from the ibex that climb where rocs hunt. Each ridge is a year it survived.", uses: "Thunder Roc Peaks crowns, mantles and bracers, talismans", spot: { id: "hunt_ibex_ledges", name: "Ibex Ledges", desc: "Ledges too narrow for a boot, where the cliff ibex graze above the clouds." } }),
  },
  // 10 · The Sea of Clouds
  {
    mining: ore({ key: "cloud_crystal", name: "Cloud Crystal", color: "#e8f0ff", glyph: "澈", desc: "Crystal grown from condensed cloud on the floating reefs. Nearly invisible, nearly weightless.", uses: "Sea of Clouds jewellery, talismans", spot: { id: "mine_cloud_crystal", name: "Crystal Cloud-Reef", desc: "A reef of floating stone furred with crystals that grew from the passing clouds." } }),
    logging: wood({ key: "cloud_mulberry", name: "Cloud Mulberry Bark", color: "#c8c0b0", glyph: "桑", desc: "Bark from the mulberries of the cloud isles; silkworms fed on their leaves spin thread like mist.", uses: "Sea of Clouds wards, greaves and boots, talismans", spot: { id: "log_cloud_mulberry", name: "Mulberry Isle", desc: "A drifting isle of old mulberry trees, their roots trailing into the clouds." } }),
    foraging: herb({ key: "heaven_dew_lily", name: "Heaven-Dew Lily", color: "#f0e8f0", glyph: "百", desc: "A lily that opens only to catch dew falling from heaven. One drop of it is worth a day’s meditation.", uses: "Cooking, talismans", spot: { id: "forage_dew_lily", name: "Dew-Lily Shelves", desc: "Cloud shelves where lilies open their cups toward the sky." } }),
    fishing: fish({ key: "cloud_manta", name: "Cloud Manta", color: "#a8b8d0", glyph: "鱝", desc: "A manta that glides through cloud instead of water. Fishermen catch it with kites.", uses: "Cooking, talismans", spot: { id: "fish_manta_drifts", name: "Manta Drifts", desc: "Open cloud where mantas glide in slow circles, rising with the warm air." } }),
    hunting: part({ key: "crane_down", name: "Cloud Crane Down", color: "#f4f4f0", glyph: "鶴", desc: "Down from the cranes that nest on the floating isles. A pillow of it brings dreams of flight.", uses: "Sea of Clouds crowns, mantles and bracers, talismans", spot: { id: "hunt_crane_isles", name: "Crane Isles", desc: "Small floating isles where the white cranes nest and shed their down." } }),
  },
  // 11 · Ruins of the Starfall Court
  {
    mining: ore({ key: "meteor_iron", name: "Meteoric Iron", color: "#4a4e60", glyph: "隕", desc: "Iron that fell from the sky with the Starfall Court, faintly patterned like frost on a window.", uses: "Starfall Court jewellery, talismans", spot: { id: "mine_meteor_iron", name: "Fallen-Star Shards", desc: "Black shards of a fallen star scattered across the ruined courtyards." } }),
    logging: wood({ key: "star_willow", name: "Starwillow", color: "#a8b8c8", glyph: "柳", desc: "Willow whose catkins glow like stars at night. The court planted it to light its paths.", uses: "Starfall Court wards, greaves and boots, talismans", spot: { id: "log_star_willow", name: "Starwillow Walk", desc: "A ruined avenue still lined with willows whose catkins glow at dusk." } }),
    foraging: herb({ key: "moonflower", name: "Moonflower", color: "#e8e8f8", glyph: "曇", desc: "A white flower that blooms for one night under the full moon, then closes for a year.", uses: "Pills, talismans", spot: { id: "forage_moonflower", name: "Moon Garden", desc: "The court’s ruined moon garden, where white flowers open only at night." } }),
    fishing: fish({ key: "star_squid", name: "Starlight Squid", color: "#5a5aa0", glyph: "魷", desc: "A small squid with stars along its mantle. The court’s cooks served it in black ink sauce.", uses: "Cooking, talismans", spot: { id: "fish_star_squid", name: "Star-Pool Fountains", desc: "The court’s old fountains, still full, where small squid swim like constellations." } }),
    hunting: part({ key: "star_owl_feather", name: "Star-Owl Feather", color: "#6a6a8a", glyph: "鴞", desc: "A dark feather spotted with silver, from the owls that roost in the court’s broken towers.", uses: "Starfall Court crowns, mantles and bracers, talismans", spot: { id: "hunt_star_owls", name: "Owl Towers", desc: "Broken observatory towers where star-owls watch the sky all night." } }),
  },
  // 12 · Nine-Heavens Relic Ruins
  {
    mining: ore({ key: "seal_bronze", name: "Heaven-Sealing Bronze", color: "#a8783a", glyph: "銅", desc: "Bronze from the ruins’ sealing bells, green with age and still humming a little.", uses: "Relic Ruins jewellery, talismans", spot: { id: "mine_seal_bronze", name: "Fallen Bell Field", desc: "A field of great bronze bells fallen from the pagoda, half sunk in the earth." } }),
    logging: wood({ key: "relic_sandalwood", name: "Ancient Sandalwood", color: "#8a5a3a", glyph: "檀", desc: "Sandalwood from the ruins’ temple groves, ten thousand years old. One shaving scents a hall.", uses: "Relic Ruins wards, greaves and boots, talismans", spot: { id: "log_sandalwood", name: "Temple Sandalwood Grove", desc: "The overgrown grove behind a temple, its sandalwood still fragrant." } }),
    foraging: herb({ key: "lingxiao_vine", name: "Lingxiao Trumpet Vine", color: "#e07a3a", glyph: "凌", desc: "An orange trumpet vine that climbs the pagoda’s ruins toward heaven. Its flowers open the channels.", uses: "Pills, talismans", spot: { id: "forage_lingxiao", name: "Vine-Grown Pagoda Steps", desc: "Pagoda steps climbed by orange trumpet vines, every flower pointing up." } }),
    fishing: fish({ key: "golden_arowana", name: "Golden Arowana", color: "#e0b040", glyph: "黃", desc: "A golden fish from the ruins’ moats, said to bring fortune to any sect that keeps one.", uses: "Cooking, talismans", spot: { id: "fish_relic_moat", name: "Relic Moat", desc: "The ruins’ moat, choked with lotus, where golden fish still patrol." } }),
    hunting: part({ key: "luan_plume", name: "Luan Bird Plume", color: "#c08ac0", glyph: "鸞", desc: "A five-coloured plume from the luan birds on the pagoda’s roofs. It sings when the wind passes.", uses: "Relic Ruins crowns, mantles and bracers, talismans", spot: { id: "hunt_luan_roofs", name: "Luan Rooftops", desc: "The pagoda’s broken roofs, where luan birds strut and drop their plumes." } }),
  },
  // 13 · The Unwritten Edge
  {
    mining: ore({ key: "blank_jade", name: "Blank Jade", color: "#f4f0e8", glyph: "璞", desc: "Jade with no colour and no flaw, waiting to be told what it is.", uses: "Unwritten Edge jewellery, talismans", spot: { id: "mine_blank_jade", name: "Uncarved Jade Bed", desc: "A bed of raw jade at the edge of the world, white as an empty page." } }),
    logging: wood({ key: "script_reed", name: "First-Brush Reed", color: "#c8b88a", glyph: "葦", desc: "Reeds from the shore where the first brush was cut. Write with one and the ink stays.", uses: "Unwritten Edge wards, greaves and boots, talismans", spot: { id: "log_script_reed", name: "Reed Shore of the First Brush", desc: "A shore of tall reeds that rustle like pages turning." } }),
    foraging: herb({ key: "inkwell_lily", name: "Inkwell Lily", color: "#2a2a3a", glyph: "硯", desc: "A black lily whose cup fills with ink overnight. Alchemists drink it; scribes write with it.", uses: "Pills, talismans", spot: { id: "forage_inkwell_lily", name: "Inkwell Pond", desc: "A still pond of black lilies, each cup brimming with fresh ink at dawn." } }),
    fishing: fish({ key: "paper_carp", name: "Paper Carp", color: "#e8e0d0", glyph: "紙", desc: "A carp folded out of an unfinished page. It tastes of whatever you were going to write.", uses: "Cooking, talismans", spot: { id: "fish_paper_shallows", name: "Half-Written Shallows", desc: "Shallows where loose pages fold themselves into fish and swim away." } }),
    hunting: part({ key: "quill_feather", name: "Quill-Beast Feather", color: "#3a3a4a", glyph: "翮", desc: "A feather from the beasts that live in the margins. Every one is already a perfect pen.", uses: "Unwritten Edge crowns, mantles and bracers, talismans", spot: { id: "hunt_quill_beasts", name: "Margin Grounds", desc: "The blank margins of the world, where quill-beasts preen and shed their feathers." } }),
  },
];

/** Every second-spot material key (for the ResourceKey union check and the brief). */
export const SECOND_MATERIAL_KEYS: string[] = SECOND_SPOTS.flatMap((r) => Object.values(r).map((m) => m.key));
