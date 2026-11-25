// Secret-Realm Expeditions: timed journeys into secret realms, one per realm (written with Gemini,
// Nov 2026). The signature source of rare materials, blueprints, legendary pieces and spirit pets.
// Rules in game/expeditions.ts.

export interface ExpeditionDraft {
  id: string;
  name: string;
  location: string;
  minRealm: number;
  durationMin: number;
  desc: string;
  squadHint: string;
  favouredRole: "Vanguard" | "Tactician" | "Support";
  favouredCompanions: string[];
  loot: { key: string; weight: "common" | "uncommon" | "rare" }[];
  blueprint?: string;
  pet?: string;
  outcomes: { kind: "triumph" | "closeCall" | "strangeFind"; text: string }[];
}

export const EXPEDITIONS: ExpeditionDraft[] = [
  /* ------------------------------------------------------ Realm 0: Mortal Body */
  {
    id: "exp_drowned_bamboo_shrine",
    name: "The Drowned Bamboo Shrine",
    location: "Beneath the Misty Bamboo Hollows",
    minRealm: 0,
    durationMin: 30,
    desc: "A hillside shrine swallowed by root and stream a century ago, its old lantern wards still humming below the mossy flagstones. Clever mist foxes den in its sunken alcoves and lead unwary novices in circles.",
    squadHint: "Someone nimble who reads valley fog and keeps novices steady.",
    favouredRole: "Support",
    favouredCompanions: ["linyue", "sutang", "waner"],
    loot: [
      { key: "mistfox_fang", weight: "common" },
      { key: "spirit_bamboo", weight: "common" },
      { key: "dew_grass", weight: "uncommon" },
      { key: "spirit_quartz", weight: "rare" },
    ],
    blueprint: "qingyun_jade_fan",
    pet: "pet_logging",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} return mud to the knees and beaming, hauling dry reed bundles packed tight with shrine lacquer and mist-fox trophies. A brass altar bell jingles smugly from a sleeve, though nobody will confess who pocketed it.",
      },
      {
        kind: "closeCall",
        text: "A collapsing sluice flooded the lower cloister just as {squad} pried open the offering chest. They scrambled out over slick bamboo roots with drenched hems, intact ribs and most of the haul still dry.",
      },
      {
        kind: "strangeFind",
        text: "Behind a mossy fox statue, {squad} uncovered a child's inkstone untouched by water and a neat row of gnawed bamboo shoots. Something small and round-eared watched them leave from the ridge, then trotted right after their boots.",
      },
    ],
  },

  /* ------------------------------------------------ Realm 1: Qi Condensation I */
  {
    id: "exp_whispering_antler_glade",
    name: "Whispering Antler Glade",
    location: "Deep in the Misty Thickets",
    minRealm: 1,
    durationMin: 40,
    desc: "A fog-locked clearing where ancient spirit stags shed luminous antlers beneath knotted spirit pines. The mist mimics familiar voices, luring careless scouts straight into thorny gullies.",
    squadHint: "A keen-eyed tactician or swordsman who refuses to follow phantom voices.",
    favouredRole: "Tactician",
    favouredCompanions: ["waner", "qingxue", "luchen", "yunxi"],
    loot: [
      { key: "jade_stag_antler", weight: "common" },
      { key: "cloud_mushroom", weight: "common" },
      { key: "spirit_ink", weight: "uncommon" },
      { key: "beast_hide", weight: "uncommon" },
      { key: "refining_essence", weight: "rare" },
    ],
    blueprint: "legendary_misty_thickets",
    pet: "pet_foraging",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} march back through the gate before sundown with gleaming antlers lashed across their packs and mist-spores bottled clean. Not a single phantom voice managed to turn their stride.",
      },
      {
        kind: "closeCall",
        text: "Two rival stag herds collided in the fog while {squad} were cutting mushrooms along the hollow log. They slid down a shale bank with scratched cuffs and a hasty retreat, laughing once the hoofbeats faded.",
      },
      {
        kind: "strangeFind",
        text: "Beneath a fallen pine, {squad} found a circle of pale mushrooms arranged like tiny tea cups around a snoring root. When someone sneezed, half the mushrooms bolted into the brush.",
      },
    ],
  },

  /* ----------------------------------------------- Realm 2: Qi Condensation II */
  {
    id: "exp_ironback_sunken_galleries",
    name: "The Ironback Sunken Galleries",
    location: "Under Ironback Ravine",
    minRealm: 2,
    durationMin: 50,
    desc: "Abandoned mining drifts braced with rusted ironwood beams where armoured beasts scrape sparks from raw cold-iron seams. Loose ceiling shale answers every heavy footstep with a warning rumble.",
    squadHint: "Heavy vanguard steel and an eye for unstable cave timber.",
    favouredRole: "Vanguard",
    favouredCompanions: ["luchen", "hanfeng", "ruoxi", "baizhan"],
    loot: [
      { key: "ironback_plate", weight: "common" },
      { key: "cold_iron", weight: "common" },
      { key: "ironwood", weight: "uncommon" },
      { key: "runic_sand", weight: "uncommon" },
      { key: "beast_core", weight: "rare" },
    ],
    blueprint: "harbor_gilded_saber",
    pet: "pet_mining",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} stride out of the ravine covered in iron dust, dragging sacks heavy with cold-iron ingots and intact pangolin plates. Even the forge apprentices whistled when the ore hit the weighing stone.",
      },
      {
        kind: "closeCall",
        text: "A startled ironback rolled straight through a support pillar and sealed the eastern drift behind {squad}. They dug free through an old ventilation shaft with bruised knuckles and every crate accounted for.",
      },
      {
        kind: "strangeFind",
        text: "Deep inside an untouched pocket, {squad} pried open a miner's tin lunchbox holding a century-old caravan map and one smooth iron ball that uncurled to sniff their boots.",
      },
    ],
  },

  /* ---------------------------------------------- Realm 3: Qi Condensation III */
  {
    id: "exp_crimson_ferry_ruins",
    name: "The Sunken Ferryman's Pier",
    location: "Heart of the Blood-Lotus Marshes",
    minRealm: 3,
    durationMin: 60,
    desc: "Rotting lacquer piers jut out over crimson peat pools where blood-crows nest in lanterns that never quite go out. Marsh miasma dulls careless Qi circulation and turns stepping-stones slick as oil.",
    squadHint: "An alchemist or domain veteran who knows marsh poisons and crimson smoke.",
    favouredRole: "Support",
    favouredCompanions: ["shenlian", "chilian", "mingyue", "huaqian"],
    loot: [
      { key: "bloodcrow_plume", weight: "common" },
      { key: "spirit_ginseng", weight: "common" },
      { key: "mist_eel", weight: "uncommon" },
      { key: "river_pearl", weight: "rare" },
      { key: "demon_core", weight: "rare" },
    ],
    blueprint: "legendary_lotus_marshes",
    pet: "pet_meditation",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} step off the reed skiff with dry boots, sealed jars of marsh pearls and bundles of glossy blood-crow plumes. The miasma parted cleanly ahead of their incense lanterns.",
      },
      {
        kind: "closeCall",
        text: "A flock of crimson crows ambushed the narrow causeway just as the mist thickened around {squad}. Quick ward-flares bought three paces of clear air, leaving only torn ribbons and scorched feathers behind.",
      },
      {
        kind: "strangeFind",
        text: "Moored beneath a willow root, {squad} found a lantern-lit ferryman's punt holding an unblotted brush scroll and a plump jade toad croaking in perfect breathing cadence.",
      },
    ],
  },

  /* ----------------------------------------- Realm 4: Foundation Establishment */
  {
    id: "exp_sealed_golem_foundry",
    name: "The Sealed Golem Foundry",
    location: "Deep Cold-Iron Caverns",
    minRealm: 4,
    durationMin: 75,
    desc: "A subterranean workshop built by a forgotten sect to cast stone sentinels around pulsing heartstone cores. Half its furnaces still smoulder, and its half-finished guardians wake whenever anyone touches the tool racks.",
    squadHint: "A sharp tactician or smith who can shut down ancient foundry wards.",
    favouredRole: "Tactician",
    favouredCompanions: ["xiewuyou", "qingcheng", "zhaolinyu", "fengzhi"],
    loot: [
      { key: "golem_heartstone", weight: "common" },
      { key: "starsteel", weight: "common" },
      { key: "spirit_crystal", weight: "uncommon" },
      { key: "pine_resin", weight: "uncommon" },
      { key: "jade_shell", weight: "rare" },
    ],
    blueprint: "cinnabar_pill_censer",
    pet: "pet_forging",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} return with glowing heartstones wrapped in oiled leather and intact starsteel blanks pulled straight from the dormant moulds. Every sentinel along the hall remained neatly unpowered.",
      },
      {
        kind: "closeCall",
        text: "One stray footstep tripped an ancient slag-chute, waking two stone sentinels right across the exit bridge. {squad} jammed the gear-teeth with an iron crowbar and slipped under the closing portcullis with a breath to spare.",
      },
      {
        kind: "strangeFind",
        text: "Inside the master caster's cool hearth, {squad} discovered an uncracked bronze crucible beside a small iron-shelled tortoise whose back rang like a tuned bell when tapped.",
      },
    ],
  },

  /* ------------------------------------------------------ Realm 5: Golden Core */
  {
    id: "exp_glass_glacier_vault",
    name: "Vault Beneath the Glass Glacier",
    location: "Far Edge of the Frostveil Steppe",
    minRealm: 5,
    durationMin: 90,
    desc: "A frozen star-tomb encased in translucent blue ice where snow-wolves prowl around half-buried war banners. The cold bites straight through flimsy robes and turns unguarded breath into razor frost.",
    squadHint: "Northern trackers and frost-tempered blades who thrive in biting wind.",
    favouredRole: "Vanguard",
    favouredCompanions: ["lengshuang", "yingxue", "qinshuang", "yanfeiyan"],
    loot: [
      { key: "frostfang_ivory", weight: "common" },
      { key: "frost_wolf_pelt", weight: "common" },
      { key: "frost_lotus", weight: "uncommon" },
      { key: "thunder_sturgeon", weight: "uncommon" },
      { key: "heaven_jade", weight: "rare" },
    ],
    blueprint: "legendary_frostveil_steppe",
    pet: "pet_fishing",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} stamp snow from their cloaks at Cloudpeak's gate, unloading gleaming frostfang ivory and intact ice-lotus blooms preserved in cedar cases. Not a single pack-mule lost footing on the ridge.",
      },
      {
        kind: "closeCall",
        text: "A sudden whiteout erased the glacier trail while {squad} were crossing a crevasse bridge. Guided only by taut rope and sharp instincts, they reached shelter with frostbitten ears and the entire vault cache strapped tight.",
      },
      {
        kind: "strangeFind",
        text: "By a meltwater hole glowing blue beneath the ice, {squad} spotted a neat stack of freshly caught sturgeon laid beside an old Frostveil compass, and a sleek otter unapologetically chewing the tenth fish.",
      },
    ],
  },

  /* ----------------------------------------------------- Realm 6: Nascent Soul */
  {
    id: "exp_twelve_anvil_crater",
    name: "Crater of the Twelve Anvils",
    location: "Heart of the Ashen Blade Wastes",
    minRealm: 6,
    durationMin: 105,
    desc: "A ring of shattered battle-forges left behind by an ancient blade clan whose broken sabres still hum with residual intent. Cinder winds strip careless shields and wake orphaned sword-spirits from the ash.",
    squadHint: "Unflinching vanguard fighters and smiths who can endure ash-blade squalls.",
    favouredRole: "Vanguard",
    favouredCompanions: ["duguxue", "yanming", "tieshan", "fengling"],
    loot: [
      { key: "ashsteel_shard", weight: "common" },
      { key: "thunder_wood", weight: "common" },
      { key: "immortal_wood", weight: "uncommon" },
      { key: "dragon_scale", weight: "rare" },
      { key: "void_essence", weight: "rare" },
    ],
    blueprint: "legendary_ashen_wastes",
    pet: "pet_tempering",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} return smelling of forge smoke and triumph, carrying wrapped bundles of resonant ash-steel shards and unburnt thunder-wood. Every restless blade in the crater bowed quiet before they turned home.",
      },
      {
        kind: "closeCall",
        text: "An ash-squall whipped dozens of broken sabres into a howling vortex across the middle anvil. {squad} locked shields beneath a stone lip until the storm burned itself out, emerging singed, grinning and loaded with steel.",
      },
      {
        kind: "strangeFind",
        text: "Beside the largest cracked anvil, {squad} found a neat line of practice notches cut into solid basalt, and a metallic green mantis shadow-boxing furiously against its own reflection.",
      },
    ],
  },

  /* ---------------------------------------------- Realm 7: Soul Transformation */
  {
    id: "exp_molten_caldera_shelves",
    name: "The Molten Caldera Shelves",
    location: "Below Crimson Wyrm Trench",
    minRealm: 7,
    durationMin: 120,
    desc: "Stepped obsidian ledges suspended above slow rivers of crimson magma where flame-lilies bloom on heat alone. Wyrm-spawn patrol the sulphur bridges, and a single cracked cooling talisman means a short stay.",
    squadHint: "Alchemists and healers who balance furnace heat before it scorches meridians.",
    favouredRole: "Support",
    favouredCompanions: ["guwen", "yaoling", "xuanji", "shenlian"],
    loot: [
      { key: "wyrm_ember_heart", weight: "common" },
      { key: "cinnabar_ore", weight: "common" },
      { key: "flame_lily", weight: "uncommon" },
      { key: "wyrm_meat", weight: "uncommon" },
      { key: "earth_marrow", weight: "rare" },
    ],
    blueprint: "legendary_wyrm_trench",
    pet: "pet_alchemy",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} climb back into cool mountain air carrying jade flasks brimming with wyrm ember-hearts and unblemished flame-lilies. Every cooling ward held right down to the final ledge.",
      },
      {
        kind: "closeCall",
        text: "A magma plume cracked the lower obsidian bridge moments after {squad} harvested the cinnabar shelf. They vaulted across the rising updraught on flying blades, losing one singed bootlace and nothing else.",
      },
      {
        kind: "strangeFind",
        text: "Curled inside an abandoned alchemist's firebox that had cooled to warm ash, {squad} uncovered a sealed pill-gourd and a glowing red salamander that refused to leave their warm lantern.",
      },
    ],
  },

  /* ------------------------------------------------- Realm 8: Void Tribulation */
  {
    id: "exp_velvet_lantern_catacombs",
    name: "The Velvet Lantern Catacombs",
    location: "Deep Beneath the Abyss Underways",
    minRealm: 8,
    durationMin: 140,
    desc: "Silk-draped subterranean galleries lit by soul-lamps that burn without oil and remember every lie spoken beneath them. Phantom weavers spin invisible snares across the arches and drink stray Qi.",
    squadHint: "Abyss-wise tacticians and illusionists who never trust the first corridor they see.",
    favouredRole: "Tactician",
    favouredCompanions: ["yemo", "meiying", "shuyao", "yanluo"],
    loot: [
      { key: "abyssal_silk", weight: "common" },
      { key: "nether_silver", weight: "common" },
      { key: "nether_cypress", weight: "uncommon" },
      { key: "dreamshade", weight: "uncommon" },
      { key: "nether_hide", weight: "rare" },
      { key: "ancient_lingzhi", weight: "rare" },
    ],
    blueprint: "legendary_abyss_underways",
    pet: "pet_rites",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} emerge from the obsidian stairs with bolts of shimmering abyssal silk and boxed nether-silver unmarked by phantom webs. Even the whispering lanterns bowed dim as they passed.",
      },
      {
        kind: "closeCall",
        text: "A shifting archway split the return hall in two and dropped {squad} into a silent gallery of mirror-phantoms. A single calm incense-seal broke the glamour, letting them walk out with steady pulses and full satchels.",
      },
      {
        kind: "strangeFind",
        text: "In an alcove smelling faintly of plum smoke, {squad} found a four-century-old lacquer censer still faintly warm, and a small fox curled neatly beside the ash tray, sniffing every passing sleeve.",
      },
    ],
  },

  /* ---------------------------------------------------- Realm 9: Dao Sovereign */
  {
    id: "exp_ninth_thunder_eyrie",
    name: "The Ninth-Thunder Eyrie",
    location: "Crown of the Thunder Roc Peaks",
    minRealm: 9,
    durationMin: 160,
    desc: "Jagged cloud-spires where ancient storm rocs nest amid perpetual dry lightning and split thunder-pines. Every metal buckle draws stray arcs, and only lightning-fast footing survives the open ledges.",
    squadHint: "Battle-hardened vanguards and scouts who move between thunderclaps.",
    favouredRole: "Vanguard",
    favouredCompanions: ["shenyi", "lingxiao", "qinshuang", "ruoxi"],
    loot: [
      { key: "storm_talon", weight: "common" },
      { key: "storm_iron", weight: "common" },
      { key: "storm_pine", weight: "uncommon" },
      { key: "roc_feather", weight: "uncommon" },
      { key: "thunder_moss", weight: "rare" },
      { key: "kui_hide", weight: "rare" },
    ],
    blueprint: "legendary_roc_peaks",
    pet: "pet_hunting",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} glide down from the storm-line with static still crackling in their hair, bearing storm-talons and luminous roc pinions lashed tight in insulated silk. Not a single lightning bolt caught their cloak hems.",
      },
      {
        kind: "closeCall",
        text: "A territorial thunder roc swept the narrow eyrie ledge right as {squad} pried free the storm-iron cache. Ducking beneath an overhanging pine root while feathers rained sparks, they waited out its dive and bolted clean.",
      },
      {
        kind: "strangeFind",
        text: "Wedged inside an empty roc nest, {squad} recovered a scorched brass commander's seal and a bright-eyed fledgling falcon that sparked with blue lightning whenever someone offered dried meat.",
      },
    ],
  },

  /* ---------------------------------------------- Realm 10: Mahayana Ascension */
  {
    id: "exp_drifting_cloud_terraces",
    name: "The Drifting Cloud-Scale Terraces",
    location: "High Above the Sea of Clouds",
    minRealm: 10,
    durationMin: 180,
    desc: "Floating jade pavilions adrift on white cloud-tides where celestial koi leap between sky-ponds and dragon-scaled guardians sleep on pearl pillars. One misstep off the mist bridges drops leagues into open sky.",
    squadHint: "Array scholars and imperial tacticians who chart shifting cloud-tides.",
    favouredRole: "Tactician",
    favouredCompanions: ["huaqing", "xiuyin", "qingmo", "yunxi"],
    loot: [
      { key: "cloudsea_scale", weight: "common" },
      { key: "cloudwood", weight: "common" },
      { key: "cloud_fern", weight: "uncommon" },
      { key: "dragon_koi", weight: "uncommon" },
      { key: "cloud_ambergris", weight: "rare" },
      { key: "qilin_horn", weight: "rare" },
    ],
    blueprint: "legendary_cloud_sea",
    pet: "pet_farming",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} descend on a gentle updraught with cloud-scales glittering in jade coffers and live spirit koi sealed in mist-gourds. The Upper Cloud wards never once mistook them for intruders.",
      },
      {
        kind: "closeCall",
        text: "The cloud-tide ebbed early, dissolving the jade walkway half a breath behind {squad}. Linking flying-sword arrays across open air, they crossed the gap with racing hearts and every coffer intact.",
      },
      {
        kind: "strangeFind",
        text: "In a quiet moonlit courtyard untouched by wind, {squad} found an overgrown herb terrace neatly weeded in tiny rows, with a snow-white rabbit sternly pounding dew-leaves in a stone mortar.",
      },
    ],
  },

  /* ---------------------------------------------- Realm 11: Half-Step Immortal */
  {
    id: "exp_shattered_orrery_vault",
    name: "Vault of the Shattered Orrery",
    location: "Inner Ruins of the Starfall Court",
    minRealm: 11,
    durationMin: 200,
    desc: "A tilted celestial observatory where bronze star-rings still orbit above pools of liquid silver ink. Fallen astrologer phantoms rewrite local gravity, sending careless climbers tumbling straight towards the rafters.",
    squadHint: "Star-oracles and chroniclers who read shifting constellations and margin wards.",
    favouredRole: "Tactician",
    favouredCompanions: ["xinglan", "moqing", "qingmo", "xiuyin"],
    loot: [
      { key: "fallen_star_core", weight: "common" },
      { key: "astral_gold", weight: "common" },
      { key: "star_grass", weight: "uncommon" },
      { key: "moon_osmanthus", weight: "uncommon" },
      { key: "moon_pearl", weight: "rare" },
      { key: "phoenix_feather", weight: "rare" },
    ],
    blueprint: "starfall_astral_mantle",
    pet: "pet_scribing",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} step back onto Cloudpeak carrying warm star-cores and astral-gold astrolabe plates wrapped in dark velvet. Even the drifting starlight lingered along their sleeves until dusk.",
      },
      {
        kind: "closeCall",
        text: "The observatory's bronze rings suddenly reversed spin, pulling loose stone columns towards the vaulted ceiling while {squad} raced for the threshold. A timely array-pin steadied the floor long enough to dash clear.",
      },
      {
        kind: "strangeFind",
        text: "Floating calmly inside a shallow basin of black celestial ink, {squad} spotted an unedited star-chart and a tiny glossy carp that leaped straight into a scholar's water-dropper.",
      },
    ],
  },

  /* --------------------------------------------------- Realm 12: True Immortal */
  {
    id: "exp_nine_heavens_banquet_pagoda",
    name: "The Nine-Heavens Relic Pagoda",
    location: "Crown of the Relic Ruins",
    minRealm: 12,
    durationMin: 220,
    desc: "A nine-tiered immortal pagoda frozen mid-collapse, its lacquer halls still holding ancient monarch regalia and sealed celestial larders. Guardian seals test the Dao Heart of every intruder who sets foot on the stair.",
    squadHint: "Steady support elders and immortal-rank commanders whose hearts refuse to waver.",
    favouredRole: "Support",
    favouredCompanions: ["huaqing", "shenyi", "lingxiao", "xuanji"],
    loot: [
      { key: "pagoda_relic_shard", weight: "common" },
      { key: "profound_iron", weight: "common" },
      { key: "fusang_wood", weight: "uncommon" },
      { key: "dao_fruit", weight: "uncommon" },
      { key: "dragon_bone", weight: "rare" },
      { key: "pixiu_claw", weight: "rare" },
    ],
    blueprint: "legendary_relic_ruins",
    pet: "pet_cooking",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} return beneath a halo of golden pagoda dust, bearing intact relic shards, fragrant Dao fruit and profound-iron plates. Not a single ancient seal managed to bend their resolve.",
      },
      {
        kind: "closeCall",
        text: "The seventh storey's gravity seal snapped shut like a stone lid while {squad} were lifting a bronze reliquary. Splitting a path with combined sword-light, they burst through the lattice window with the chest cradled safe.",
      },
      {
        kind: "strangeFind",
        text: "Inside the immortal kitchen vault, {squad} found three untouched jars of celestial honey, and a round pink piglet fast asleep in an overturned steamer basket, entirely unbothered by three millennia of history.",
      },
    ],
  },

  /* --------------------------------------------- Realm 13: Eternal Dao Monarch */
  {
    id: "exp_unwritten_margin_rift",
    name: "The Unwritten Margin",
    location: "Beyond the Unwritten Edge",
    minRealm: 13,
    durationMin: 240,
    desc: "A pale frontier where mountains dissolve into blank silk and discarded drafts drift like grey snow. Correction wardens patrol the white horizon, erasing anything that lacks the will to insist upon its own name.",
    squadHint: "Apex sovereigns and ancient rebels who refuse to be edited out of existence.",
    favouredRole: "Tactician",
    favouredCompanions: ["chiyue", "xinglan", "yemo", "moqing"],
    loot: [
      { key: "script_ash", weight: "common" },
      { key: "chaos_ore", weight: "common" },
      { key: "origin_stone", weight: "uncommon" },
      { key: "blank_blossom", weight: "uncommon" },
      { key: "world_tree_bark", weight: "rare" },
      { key: "hundun_heart", weight: "rare" },
    ],
    blueprint: "legendary_unwritten_edge",
    outcomes: [
      {
        kind: "triumph",
        text: "{squad} walk back out of the white horizon with crisp shadows still anchored to their heels, bearing sealed jars of script ash and luminous origin stones. Every blank hill behind them stayed stubbornly real.",
      },
      {
        kind: "closeCall",
        text: "A sweeping tide of pale ink erased the stepping-stones right beneath {squad} as they withdrew from the margin vault. Speaking each other's names aloud held the ground solid until Cloudpeak's pines came back into view.",
      },
      {
        kind: "strangeFind",
        text: "Tucked beneath a half-drawn pavilion roof that had never been finished, {squad} found a flawless blank blossom pressed between two uncut pages, neither signed nor dated, waiting for a mortal hand.",
      },
    ],
  },
];
