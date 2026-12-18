import {
  CampaignChoiceOutcome,
  CampaignPrepSpec,
  CampaignStageDef,
  CityDef,
  EquipSlot,
  GameState,
  MerchantStockItem,
  RealmOutpostDef,
  RealmTarget,
  ResourceKey,
} from "../types/game";
import { FORGED_TOOL_SPEED, TOOLS } from "./skills/tools";
import { SKILL_DEFS } from "./skills/skillDefs";
import { REALM_TARGETS, getTechniqueMasteryLevel } from "./gameData";
import { tierForLevel } from "../game/combatMath";
import { canWear } from "../game/martialEngine";
import { DISHES, getDish } from "./skills/recipes";
import { campaignSupplyCounts } from "../game/duelSupplies";
import { featureOpen } from "../game/storyUnlocks";

export const SECT_HOME_TRAVEL_SEC = 8;
export const MAX_ACTIVE_OUTPOSTS = 3;

const BASE_CITIES: CityDef[] = [
  {
    id: "qingyun_market",
    name: "Qingyun Border Market",
    subtitle: "Border Crossroads below Cloudpeak · Herbs, Bamboo & Rumours",
    travelSec: 12,
    minGateLevel: 0,
    accentColor: "#1b7a58",
    desc: "Lantern-strung stalls at the foot of Cloudpeak Ridge, where wandering cultivators trade herbs, beast hides and gossip. Every tea house here has a theory about the gentle young master who rebuilt the ruins on the ridge.",
    descLater: [
      { minChapter: 4, text: "Lantern-strung stalls at the foot of Cloudpeak Ridge, busier every season since the sect above them rose again. The tea houses have stopped arguing about who the master of Cloudpeak really is and started arguing about which of them he once drank in." },
      { minChapter: 9, text: "Lantern-strung stalls at the foot of Cloudpeak Ridge, now the busiest market in the south. Envoys from realms that once had never heard of the ridge haggle over herbs beside its porters, and every storyteller keeps a Cloudpeak tale ready, priced by how few people believe it." },
    ],
    exclusiveRecipeId: "qingyun_jade_fan",
    exclusiveRecipeCost: 55,
    exclusiveTechniqueId: "qingyun_cloud_step",
    exclusiveTechniqueCost: 75,
    merchantName: "Old Peddler Gao",
    merchantGreeting:
      "Foothill herbs, quartz chips, talisman ink! Buy from old Gao, young master. Your sect's coin spends the same as anyone's, whatever they say about the ridge.",
    merchantStock: [
      {
        id: "qm_grass",
        kind: "herb",
        itemKey: "grass",
        name: "Spirit Grass Bundle",
        qty: 3,
        costStones: 22,
        desc: "Essential Qi-refining herb used for Spirit Qi Pills.",
      },
      {
        id: "qm_bamboo",
        kind: "resource",
        itemKey: "spirit_bamboo",
        name: "Cloudpeak Bamboo",
        qty: 4,
        costStones: 24,
        desc: "Supple green stalks for early weapons and scroll shafts.",
      },
      {
        id: "qm_ink",
        kind: "resource",
        itemKey: "spirit_ink",
        name: "Spirit Ink",
        qty: 3,
        costStones: 28,
        desc: "Condensed talisman ink for combat wards.",
      },
      {
        id: "qm_qipill",
        kind: "pill",
        itemKey: "qiPill",
        name: "Spirit Qi Pill",
        qty: 1,
        costStones: 30,
        desc: "Essential healing and Qi pill for expeditions.",
      },
      {
        id: "qm_shield",
        kind: "scroll",
        itemKey: "shieldTalisman",
        name: "Jade Bell Shield Talisman",
        qty: 1,
        costStones: 36,
        desc: "Blocks a boss strike and restores 18% HP.",
      },
    ],
    npcs: [
      {
        id: "npc_qingyun_elder",
        name: "Scoutmaster Shen",
        title: "Retired Border Pathfinder",
        greeting:
          "Heading out into the Nine Provinces, young master? Don't walk into a domain blind. Pack pills, forge real steel, and remember that the 'heroes' out there are luckier than they are good.",
        lore: "Qingyun once paid half its taxes to Azure Mist. Then Lin Feng came home with that ring of his, fenced off the upper lotus springs for his followers, and called it destiny.",
        rumor:
          "Rumour from Azure Mist: Lin Feng never fights his own vanguard battles. He waits for his ring to whisper the perfect moment. A Shield Talisman takes the first blow, and then the moment is yours.",
        rumorRealmId: "azure_mist_valley",
        quest: {
          id: "sq_qingyun_lanterns",
          npcName: "Scoutmaster Shen",
          title: "Repack Border Supply Crates",
          prompt: "Bring 4 Spirit Copper Ore and 2 Spirit Bamboo so the border scouts can repair their signal beacons.",
          reqResources: { copper_ore: 4, spirit_bamboo: 2 },
          rewardStones: 85,
          rewardInsight: 1,
          rewardRenown: 8,
          completionLine:
            "“Steady work! Take these Spirit Stones, and an insight slip I found up in the old ruins. Funny, the handwriting looks a bit like yours.”",
        },
      },
      {
        id: "npc_qingyun_chronicler",
        name: "Storyteller Wen",
        title: "Nine Provinces Chronicler",
        greeting: "A cup of mist-tea and a true story, cultivator? The true ones cost extra. The ones about Cloudpeak's master cost the most, because nobody believes them.",
        lore: "Ten thousand years ago a Sovereign founded a sect on that ridge, saw something in the sky nobody else could, and refused to bow to it. Heaven burned his sect and erased his name. Or so my grandmother told it. Nobody else remembers the story at all.",
        rumor:
          "Whisper from the Gorge: a wanderer named Chu Tianming fell off a cliff into Demoness Chi Lian's hot springs and climbed out with a forbidden manual. His admirers fight with poisoned hairpins. Bring a Qi Pill.",
        rumorRealmId: "crimson_lotus_gorge",
      },
    ],
  },
  {
    id: "jade_harbor",
    name: "Jade Metropolis Harbour",
    subtitle: "Grand Canal Port · Ore Guilds & Auction Spires",
    travelSec: 18,
    minGateLevel: 1,
    accentColor: "#a46a10",
    desc: "A river port of gilded barges, swordsmith halls and auction spires below the Jade Merchant Metropolis. Lately every auction ends the same way: a shabby young master walks out with the one lot everyone else ignored.",
    descLater: [
      { minChapter: 5, text: "A river port of gilded barges, swordsmith halls and auction spires below the Jade Merchant Metropolis. The auctions have gone back to ending the ordinary way, with the highest bid, and the old dealers find they rather miss the excitement." },
    ],
    exclusiveRecipeId: "harbor_gilded_saber",
    exclusiveRecipeCost: 140,
    exclusiveTechniqueId: "golden_abacus_sutra",
    exclusiveTechniqueCost: 185,
    merchantName: "Guild Factor Qiao",
    merchantGreeting:
      "Cold Iron from the north, Starsteel shavings, ironwood timber. Name your weight in Spirit Stones. And no, I won't sell you a rusted pot. Not after last month.",
    merchantStock: [
      {
        id: "jh_cold_iron",
        kind: "resource",
        itemKey: "cold_iron",
        name: "Cold Iron Ore",
        qty: 3,
        costStones: 55,
        desc: "Frost-tempered ore for Tier 2 swords and armour.",
      },
      {
        id: "jh_ironwood",
        kind: "resource",
        itemKey: "ironwood",
        name: "Black Ironwood",
        qty: 3,
        costStones: 48,
        desc: "Dense dark timber for scabbards and staffs.",
      },
      {
        id: "jh_sand",
        kind: "resource",
        itemKey: "runic_sand",
        name: "Cinnabar Runic Sand",
        qty: 3,
        costStones: 52,
        desc: "Talisman sand prized by combat scribes.",
      },
      {
        id: "jh_lightning",
        kind: "scroll",
        itemKey: "lightningScroll",
        name: "Nine-Lightning Sword Scroll",
        qty: 1,
        costStones: 72,
        desc: "Blasts expedition bosses for 1.65x Party Power.",
      },
      {
        id: "jh_lotus_seed",
        kind: "seed",
        itemKey: "lotus",
        name: "Jade Lotus Seed Pack",
        qty: 2,
        costStones: 34,
        desc: "High-grade herb seeds for your sect garden.",
      },
    ],
    npcs: [
      {
        id: "npc_harbor_quartermaster",
        name: "Quartermaster Pei",
        title: "Canal Guild Inspector",
        greeting:
          "Half the quay curses Fang Yi's name, and the other half wants to be him. Three coppers for a rusted pot, and it turns out to be a Heaven-grade cauldron. Again.",
        lore: "Jade Harbour's auction houses fund half the flying-sword smiths between Cloudpeak and Frostveil.",
        rumor:
          "Intel on the Metropolis: Fang Yi's heavenly eye can see a treasure through rust, but not a trap through silk. Heiress Zhao Linyu's caravan guards follow him everywhere. Break their formation and he is only a boy with good eyes.",
        rumorRealmId: "jade_merchant_city",
        quest: {
          id: "sq_harbor_escort",
          npcName: "Quartermaster Pei",
          title: "Arm the Harbour Watch",
          prompt: "Supply 3 Cold Iron Ore and 2 Beast Cores to reinforce the canal patrol blades.",
          reqResources: { cold_iron: 3, beast_core: 2 },
          rewardStones: 195,
          rewardInsight: 1,
          rewardInfluence: 14,
          completionLine:
            "“The Harbour Guild won't forget this. Here is your fee, and our seal. They say Cloudpeak's master is soft. I'll tell them otherwise.”",
        },
      },
      {
        id: "npc_harbor_smith",
        name: "Master Forger Iron-Hand",
        title: "Travelling Guild Armorer",
        greeting: "A dull blade kills its wielder faster than any rival. Temper your weapon before you march, whatever the star-readers promise you.",
        lore: "Every era the sky picks a few young men to be lucky. The rest of us have to forge. I have outlived four 'chosen heroes' by keeping my steel honest.",
        rumor:
          "Rumour from the Ashen Blade Wastes: the war-god Duan Lie broke his slave chains with his bare hands, and his legions wear iron plate. Bring Tier 3 forged weapons or Lightning Scrolls.",
        rumorRealmId: "ashen_blade_wastes",
      },
    ],
  },
  {
    id: "cinnabar_valley",
    name: "Cinnabar Pill Valley",
    subtitle: "Steaming Cauldron Ravine · Herbs, Elixirs & Old Grudges",
    travelSec: 22,
    minGateLevel: 2,
    accentColor: "#9e2433",
    desc: "An aromatic canyon warmed by earth-fire, where apothecaries trade Jade Lotuses, Blood Orchids and furnace sutras, and still gossip about the alchemist Shen Lian, whom the Bamboo Sanctuary expelled and the valley never stopped buying from.",
    exclusiveRecipeId: "cinnabar_pill_censer",
    exclusiveRecipeCost: 260,
    exclusiveTechniqueId: "vermilion_cauldron_sutra",
    exclusiveTechniqueCost: 340,
    merchantName: "Apothecary Wan",
    merchantGreeting:
      "True alchemy marries patience with fearless flame. Mature lotuses? A Breakthrough Elixir? Not a heaven-sent cauldron, I'm afraid. Those only fall on certain young men.",
    merchantStock: [
      {
        id: "cv_lotus",
        kind: "herb",
        itemKey: "lotus",
        name: "Jade Lotus Blossom",
        qty: 2,
        costStones: 62,
        desc: "Pure blossom for breakthrough and meridian pills.",
      },
      {
        id: "cv_orchid",
        kind: "herb",
        itemKey: "orchid",
        name: "Blood Orchid Bloom",
        qty: 2,
        costStones: 68,
        desc: "Scarlet herb for Blood-Marrow Pills and Lotus Incense.",
      },
      {
        id: "cv_breakpill",
        kind: "pill",
        itemKey: "breakPill",
        name: "Jade Breakthrough Elixir",
        qty: 1,
        costStones: 115,
        desc: "Boosts breakthrough rate and is needed from Foundation onward.",
      },
      {
        id: "cv_bloodseal",
        kind: "scroll",
        itemKey: "bloodSeal",
        name: "Abyssal Blood-Siphon Seal",
        qty: 1,
        costStones: 110,
        desc: "Combat talisman dealing 1.25x power & healing 35% of damage.",
      },
      {
        id: "cv_breakward",
        kind: "scroll",
        itemKey: "breakTalisman",
        name: "Heaven-Stabilising Ward",
        qty: 1,
        costStones: 105,
        desc: "Grants +16% Breakthrough chance; required from Golden Core on.",
      },
    ],
    npcs: [
      {
        id: "npc_cinnabar_alchemist",
        name: "Elder Vermilion",
        title: "Valley Furnace Keeper",
        greeting:
          "The Emerald Bamboo Sanctuary's springs are turning bitter, and the Alliance blames demons. I blame that boy Mu Qingyang's cauldron. It drinks whatever it stands on.",
        lore: "Matron Xuan Ji studied beside this valley's founders two centuries ago, before she married and founded her bamboo sanctuary. She still sends us her best lotuses every spring.",
        rumor:
          "Apothecary secret: Mu Qingyang's heavenly cauldron refines by itself, so it never learned to cool. Carry a Jade Breakthrough Elixir or a strong flame skill, and it will choke on its own fire.",
        rumorRealmId: "emerald_bamboo_sanctuary",
        quest: {
          id: "sq_cinnabar_elixir",
          npcName: "Elder Vermilion",
          title: "Cool the Twin Cauldrons",
          prompt: "Deliver 3 Jade Lotus and 2 Spirit Qi Pills to stabilise an overheating furnace.",
          reqHerbs: { lotus: 3 },
          reqPills: { qiPill: 2 },
          rewardStones: 280,
          rewardInsight: 2,
          rewardResources: { dragon_scale: 2 },
          completionLine:
            "“Just in time! Take these Crimson Wyrm Scales from deep storage, and two Dao Insight slips. Give Shen Lian our regards. Or don't.”",
        },
      },
      {
        id: "npc_cinnabar_courier",
        name: "Courier Tuo",
        title: "Snow-Pass Messenger",
        greeting:
          "Crossing Frostveil's glaciers takes more than courage. Your meridians freeze if your technique mastery is shallow. Ask me how I know.",
        lore: "Queen Leng Shuang killed three treacherous uncles to keep her throne. She rewards allies who keep their word, and buries the ones who don't.",
        rumor:
          "Frostveil tip: Qin Haoran, the 'destined consort,' duels only by the star-readers' timetable. Break his noble backers' relay pylons first and the stars will have nothing to say.",
        rumorRealmId: "frostveil_domain",
      },
    ],
  },
  {
    id: "starfall_citadel",
    name: "Starfall Citadel",
    subtitle: "Floating Observatory Market · High-Realm Relics",
    travelSec: 28,
    minGateLevel: 3,
    accentColor: "#593b8b",
    desc: "Marble terraces floating above meteoric clouds, in the shadow of the Upper Realm. Old cultivators trade Starsteel, Wyrm Scales, Void Essence and forbidden manuals here, and speak of the Upper Tribunal only in whispers.",
    descLater: [
      { minChapter: 10, text: "Marble terraces floating above meteoric clouds, in the shadow of the Upper Realm. Old cultivators trade Starsteel, Wyrm Scales, Void Essence and forbidden manuals here, and speak of the Upper Tribunal in the past tense, a little too loudly, as if to be sure." },
    ],
    exclusiveRecipeId: "starfall_astral_mantle",
    exclusiveRecipeCost: 520,
    exclusiveTechniqueId: "astral_void_mirror",
    exclusiveTechniqueCost: 680,
    merchantName: "Star-Steward Qiu",
    merchantGreeting:
      "Only high-realm materials pass through this observatory. Inspect the crates at your leisure. The stars have been restless since your sect rose, master of Cloudpeak. Business has never been better.",
    merchantStock: [
      {
        id: "sc_starsteel",
        kind: "resource",
        itemKey: "starsteel",
        name: "Astral Starsteel",
        qty: 2,
        costStones: 145,
        desc: "Meteoric alloy for Tier 3–4 sovereign gear.",
      },
      {
        id: "sc_wyrm",
        kind: "resource",
        itemKey: "dragon_scale",
        name: "Crimson Wyrm Scale",
        qty: 2,
        costStones: 175,
        desc: "Heat-forged monster scale for high-tier armours.",
      },
      {
        id: "sc_demoncore",
        kind: "resource",
        itemKey: "demon_core",
        name: "Abyssal Fiend Core",
        qty: 2,
        costStones: 185,
        desc: "Condensed core brimming with dark qi.",
      },
      {
        id: "sc_void",
        kind: "resource",
        itemKey: "void_essence",
        name: "Void Crystal Essence",
        qty: 1,
        costStones: 240,
        desc: "Rare spatial dust for Immortal-tier crafting.",
      },
      {
        id: "sc_tribulation",
        kind: "pill",
        itemKey: "tribulationPill",
        name: "Heaven-Defying Pill",
        qty: 1,
        costStones: 340,
        desc: "+50% Breakthrough chance; required at Soul Transformation+.",
      },
    ],
    npcs: [
      {
        id: "npc_starfall_seer",
        name: "Astronomer Yue",
        title: "Celestial Astrolabe Keeper",
        greeting:
          "The stars above the Starfall Celestial Court have been flickering. The Grand Astrologer says it means nothing. The Grand Astrologer always says that.",
        lore: "The Upper Tribunal judges the Nine Provinces from its floating Citadel. Patriarch Cang has led it for longer than any cultivator should live, and his lineage never seems to fail a tribulation.",
        rumor:
          "Starfall omen: the Grand Astrologer keeps Saintess Xing Lan locked in her observatory, and his mandate charts guard the Court. Do not march on Starfall, the Citadel or the Eclipse without Tier 4+ gear and full talismans.",
        rumorRealmId: "starfall_celestial_court",
        quest: {
          id: "sq_starfall_astrolabe",
          npcName: "Astronomer Yue",
          title: "Calibrate the Falling Star Mirror",
          prompt: "Bring 3 Astral Starsteel and 2 Abyssal Fiend Cores to mend the southern astrolabe.",
          reqResources: { starsteel: 3, demon_core: 2 },
          rewardStones: 620,
          rewardInsight: 2,
          rewardResources: { heaven_jade: 2, void_essence: 1 },
          completionLine:
            "“The mirror shines again. Accept this Nine-Heavens Jade and Void Essence. Strange, though. It reflects everyone's fate thread except yours.”",
        },
      },
      {
        id: "npc_starfall_envoy",
        name: "Envoy Fei",
        title: "Velvet Abyss Defector",
        greeting:
          "Empress Ye Mo rules the Velvet Abyss with silk and venom. Now a young hero with demon blood wants her throne, and someone in the Upper Realm keeps clearing his road.",
        lore: "Cardinal Yin is the Tribunal's enforcer. He smiles, writes beautiful letters, and the people he writes them to tend to have accidents.",
        rumor:
          "Abyssal counsel: Ye Xuan fights on blood altars his patron built for him. Break the altars in Stage 2 and the hero's demon blood turns sluggish.",
        rumorRealmId: "velvet_abyss_citadel",
      },
    ],
  },
  // Two cities for the second half of the journey (review: the map stopped growing after the fourth).
  {
    id: "ashfall_waystation",
    name: "Ashfall Waystation",
    subtitle: "Frontier Caravanserai · Void Essence, Fiend Cores & War Rumours",
    travelSec: 34,
    minGateLevel: 6,
    accentColor: "#8a3a22",
    desc: "A walled caravanserai on the black road between the Ashen Blade Wastes and the Velvet Abyss, roofed with old shields and lit by braziers that never go out. Mercenaries, smugglers and deserters from three legions trade here, and nobody asks where anything came from.",
    descLater: [
      { minChapter: 9, text: "A walled caravanserai on the black road north, roofed with old shields. Since the war-god's legion broke, the deserters have become caravan guards, and the braziers burn for travellers instead of armies. They call the road the Cloudpeak road now, and grumble that it's too safe." },
    ],
    exclusiveRecipeId: "ashfall_cinder_greaves",
    exclusiveRecipeCost: 900,
    exclusiveTechniqueId: "ashfall_cinder_canon",
    exclusiveTechniqueCost: 1200,
    merchantName: "Quartermaster Ruan",
    merchantGreeting:
      "Everything here fell off a cart, Sovereign, and the carts were all heading somewhere worse. Void Essence, fiend cores, dragon scale, tribulation pills. No receipts. No questions. Fair prices, for the frontier.",
    merchantStock: [
      { id: "aw_void", kind: "resource", itemKey: "void_essence", name: "Void Crystal Essence", qty: 2, costStones: 640, desc: "Late-realm essence for high-tier gear and halls." },
      { id: "aw_core", kind: "resource", itemKey: "demon_core", name: "Abyssal Fiend Cores", qty: 3, costStones: 560, desc: "Cores pried from the Wastes' fiends. Talismans, gear and the Shadow Hall." },
      { id: "aw_scale", kind: "resource", itemKey: "dragon_scale", name: "Dragon Scales", qty: 2, costStones: 720, desc: "Scales shed in the wyrm trench, for armour and arenas." },
      { id: "aw_obsidian", kind: "resource", itemKey: "ash_obsidian", name: "Ash Obsidian", qty: 4, costStones: 520, desc: "Battlefield glass from the Wastes, for war gear." },
      { id: "aw_trib", kind: "pill", itemKey: "tribulationPill", name: "Heaven-Defying Pill", qty: 1, costStones: 980, desc: "+50% on your next breakthrough (within the +50 cap)." },
      { id: "aw_ward", kind: "scroll", itemKey: "breakTalisman", name: "Heaven-Stabilising Ward", qty: 1, costStones: 420, desc: "A breakthrough offering from Golden Core on." },
    ],
    npcs: [
      {
        id: "npc_ashfall_deserter",
        name: "Sergeant Mo Dan",
        title: "Deserter of the Iron Legion",
        greeting:
          "Don't look at the brand on my arm, Sovereign. Everyone here has one. I marched for the war-god for nine years and never once saw him lose. That's how you know a thing's been written.",
        lore: "The Waystation was a fortress once, built by a sect that held this road against the Abyss for a thousand years. When it fell, the caravans moved in, and the walls have been more useful as a market than they ever were as a wall.",
        rumor:
          "Frontier word: Ye Xuan's patron sends his letters up this road, always sealed in black wax, always to the same Upper Realm address. Break his blood altars before the coronation and his demon blood runs cold.",
        rumorRealmId: "velvet_abyss_citadel",
        quest: {
          id: "sq_ashfall_braziers",
          npcName: "Sergeant Mo Dan",
          title: "Keep the Braziers Burning",
          prompt: "Bring 4 Ash Obsidian and 2 Abyssal Fiend Cores so the night watch can relight the outer braziers.",
          reqResources: { ash_obsidian: 4, demon_core: 2 },
          rewardStones: 1600,
          rewardInsight: 2,
          rewardRenown: 20,
          completionLine:
            "“Lit, all of them. The caravans will see this road from three valleys off.” *He hesitates.* “The legion never thanked anyone. Thank you, Sovereign.”",
        },
      },
    ],
  },
  {
    id: "cloudsea_market",
    name: "Cloud-Sea Floating Market",
    subtitle: "Isles Adrift above the Clouds · Skystone, Ambergris & Star Relics",
    travelSec: 42,
    minGateLevel: 8,
    accentColor: "#3f7fa8",
    desc: "A raft of floating isles tethered together by rope bridges above an endless sea of cloud, where kite-fishers haul up cloud mantas and merchants from the Upper Realm sell skystone, whale ambergris and relics that fell from the stars.",
    descLater: [
      { minChapter: 12, text: "A raft of floating isles above an endless sea of cloud. The merchants have started carving a new figure on the market's prow beside the old gods: a young master from the south, with a teacup in one hand and, the carvers insist, a pen in the other." },
    ],
    exclusiveRecipeId: "cloudsea_skywhale_mantle",
    exclusiveRecipeCost: 2400,
    exclusiveTechniqueId: "cloudsea_drifting_sutra",
    exclusiveTechniqueCost: 3200,
    merchantName: "Kite-Mistress Lan",
    merchantGreeting:
      "Mind the gap between the isles, Sovereign; it's a long way down and the clouds don't catch. Skystone, ambergris, star sapphire, Dao Fruit if you're lucky. Everything up here is rare. So are customers.",
    merchantStock: [
      { id: "cs_skystone", kind: "resource", itemKey: "skystone", name: "Cloud-Sea Skystone", qty: 4, costStones: 1700, desc: "Stone that floats, from the isles' undersides. Late gear and halls." },
      { id: "cs_amber", kind: "resource", itemKey: "cloud_ambergris", name: "Cloud-Whale Ambergris", qty: 2, costStones: 2300, desc: "Sweet, rare and precious. Incense, pills and gear." },
      { id: "cs_jade", kind: "resource", itemKey: "heaven_jade", name: "Nine-Heavens Jade", qty: 3, costStones: 1600, desc: "The jade every late hall and blade asks for." },
      { id: "cs_sapphire", kind: "resource", itemKey: "star_sapphire", name: "Star Sapphire", qty: 2, costStones: 2700, desc: "A fallen star's heart, cut small." },
      { id: "cs_fruit", kind: "pill", itemKey: "daoFruitPill", name: "Dao Fruit Ascension Pill", qty: 1, costStones: 3600, desc: "The rarest pill in the south, sold here by the one." },
      { id: "cs_ward", kind: "scroll", itemKey: "thunderWard", name: "Thunder-Warding Seal", qty: 1, costStones: 1900, desc: "A ward against tribulation lightning." },
    ],
    npcs: [
      {
        id: "npc_cloudsea_kitefisher",
        name: "Old Hu",
        title: "Kite-Fisher of the Outer Isle",
        greeting:
          "Sixty years I've fished the cloud sea, Sovereign. Caught a manta, a whale's tooth, a falling star once. Never caught a hero. They fall past too fast to net.",
        lore: "The isles drift a little further north every year. The merchants say it's the wind. The old fishers say the Upper Realm is pulling them up, one isle at a time, and that someday the market will simply be part of Heaven and nobody will notice.",
        rumor:
          "Cloud word: the Tribunal's guard drills on the Verdict Stair every dawn, and they read the old verdict-ledgers aloud for courage. Read them louder, and see whose courage breaks first.",
        rumorRealmId: "immortal_citadel",
        quest: {
          id: "sq_cloudsea_kites",
          npcName: "Old Hu",
          title: "Mend the Kite Lines",
          prompt: "Bring 4 Cloud-Sea Skystone and 2 Cloud-Whale Ambergris to weight the fishers' kite lines before the storm season.",
          reqResources: { skystone: 4, cloud_ambergris: 2 },
          rewardStones: 4800,
          rewardInsight: 3,
          rewardRenown: 30,
          completionLine:
            "“The kites will hold through the storms now.” *He squints at you.* “You know, I did net a falling star once. It looked a bit like you. Probably the light.”",
        },
      },
      {
        id: "npc_cloudsea_cartographer",
        name: "Cartographer Wei",
        title: "Mapmaker of the Drifting Isles",
        greeting: "Every map of the cloud sea is wrong by morning. I sell them anyway. People like to hold something that was true once.",
        lore: "The Starfall Celestial Court floats at the edge of the sky, past the last isle. On clear nights you can see its observatory, and a single lamp in the highest window that never goes out.",
        rumor:
          "Starfall word: the Grand Astrologer binds his charts to the astrolabes with a meridian seal. Loose the charts with the right pill, and he reads an empty sky.",
        rumorRealmId: "starfall_celestial_court",
      },
    ],
  },
];

// --- Phase 7: life-skill wares (tools and gathering materials) added to each city merchant ---
const toolStock = (tier: number, prefix: string): MerchantStockItem[] =>
  TOOLS.filter((t) => t.tier === tier && t.buyPrice).map((t) => ({
    id: `${prefix}_${t.id}`,
    kind: "tool" as const,
    itemKey: t.id,
    name: t.name,
    qty: 1,
    costStones: t.buyPrice ?? 0,
    desc: `${SKILL_DEFS[t.skill].name} tool: +${Math.round(t.speed * 100)}% speed (one you forge: +${Math.round((t.speed + FORGED_TOOL_SPEED) * 100)}%). Wield at Lv.${t.reqSkill}.`,
  }));
const mat = (id: string, key: ResourceKey, name: string, qty: number, cost: number, desc: string): MerchantStockItem => ({
  id,
  kind: "resource",
  itemKey: key,
  name,
  qty,
  costStones: cost,
  desc,
});

export const LIFE_MERCHANT_WARES: Record<string, MerchantStockItem[]> = {
  qingyun_market: [
    ...toolStock(1, "qm"),
    mat("qm_dew", "dew_grass", "Morning Dew Grass", 5, 20, "Wild grass for porridge and Qi-Gathering Powder."),
    mat("qm_minnow", "silver_minnow", "Silver Minnows", 4, 18, "Fresh fish for your first dishes."),
  ],
  jade_harbor: [
    ...toolStock(2, "jh"),
    mat("jh_carp", "jade_carp", "Jade Carp", 3, 40, "Pond carp for Jade Carp Soup."),
    mat("jh_meat", "game_meat", "Spirit Game Meat", 4, 30, "Hunter's cut for roasts and skewers."),
  ],
  cinnabar_valley: [
    mat("cv_mushroom", "cloud_mushroom", "Cloudcap Mushrooms", 4, 45, "Soft mushrooms for Clarity Pills."),
    mat("cv_ginseng", "spirit_ginseng", "Cliff Spirit Ginseng", 2, 90, "Hundred-year ginseng for strong pills."),
  ],
  starfall_citadel: [
    mat("sc_crystal", "spirit_crystal", "Spirit Crystals", 3, 120, "Crystals for tools, gear and tempering."),
    mat("sc_resin", "pine_resin", "Resin-Pine Amber", 4, 90, "Amber for talismans and tempering."),
  ],
};

/** What a city looks like now: its latest `descLater` whose chapter and flag gates hold, else `desc`. */
export function cityDesc(state: Pick<GameState, "storyChapterIndex" | "storyFlags">, city: CityDef): string {
  const later = (city.descLater ?? []).filter(
    (d) => (d.minChapter ?? 0) <= state.storyChapterIndex + 1 && (!d.flag || state.storyFlags.includes(d.flag))
  );
  return later.length ? later[later.length - 1].text : city.desc;
}

export const CITIES: CityDef[] = BASE_CITIES.map((c) => ({
  ...c,
  merchantStock: [...c.merchantStock, ...(LIFE_MERCHANT_WARES[c.id] ?? [])],
}));

// What each campaign asks of you before the march (playtest, Nov 2026: “campaigns need proper attention to gear, not
// just easy peasy”: one T1 piece anywhere, mastery Lv.1 and one pill used to pass). Gear: that many worn pieces, that
// you can wear, of the boss's tier (the tier of its Combat Level) or the one below. Provisions: dishes of your chosen food, which heal
// you in the duel (they replaced technique mastery: fighting runs only on fighting, Dec 2026). Supplies rise with it.
// Each check you miss costs you on the march (campaignMarchStart).
export const REALM_CAMPAIGN_PREP: Record<string, CampaignPrepSpec> = {
  azure_mist_valley: { minGearPieces: 3, minDishes: 3, minPills: 3, minScrolls: 1 },
  crimson_lotus_gorge: { minGearPieces: 4, minDishes: 4, minPills: 4, minScrolls: 2 },
  jade_merchant_city: { minGearPieces: 5, minDishes: 5, minPills: 5, minScrolls: 2 },
  emerald_bamboo_sanctuary: { minGearPieces: 5, minDishes: 5, minPills: 5, minScrolls: 2 },
  frostveil_domain: { minGearPieces: 6, minDishes: 6, minPills: 6, minScrolls: 3 },
  ashen_blade_wastes: { minGearPieces: 6, minDishes: 7, minPills: 6, minScrolls: 3 },
  velvet_abyss_citadel: { minGearPieces: 7, minDishes: 8, minPills: 7, minScrolls: 4 },
  immortal_citadel: { minGearPieces: 7, minDishes: 8, minPills: 8, minScrolls: 4 },
  starfall_celestial_court: { minGearPieces: 8, minDishes: 9, minPills: 9, minScrolls: 5 },
  crimson_eclipse_abyss: { minGearPieces: 8, minDishes: 10, minPills: 10, minScrolls: 5 },
};

export interface CampaignPrepReport {
  spec: CampaignPrepSpec;
  /** What isn't asked yet: the hall that makes it hasn't opened in this tale. */
  waived: { dishes: boolean; pills: boolean; scrolls: boolean };
  /** Worn pieces of the needed tier, and how many are needed. */
  gearPieces: number;
  needPieces: number;
  powerOk: boolean;
  gearOk: boolean;
  provisionsOk: boolean;
  suppliesOk: boolean;
  score: number; // 0..4
  unpreparedRisk: boolean;
  highestGearTier: number;
  /** The boss's tier: worn pieces of it or better count. */
  gearTier: number;
  /** Dishes of your chosen provision in the bag. */
  dishCount: number;
  dishName?: string;
  /** The chosen dish is too far below the boss to count. */
  dishTooWeak: boolean;
  pillsCount: number;
  scrollsCount: number;
  ratingLabel: "Well-Prepared" | "Passable" | "Underprepared Risk";
  riskWarning: string;
}

/** A provision counts for a campaign if its Cooking level is within this many levels of the boss's Combat Level. */
export const PROVISION_LEVEL_SPAN = 15;

export function evaluateCampaignPrep(
  game: GameState,
  target: RealmTarget,
  playerPower: number
): CampaignPrepReport {
  const base = REALM_CAMPAIGN_PREP[target.id] ?? {
    minDishes: 1,
    minPills: 1,
    minScrolls: 0,
  };
  // In a story-led game nothing is asked of a hall the tale hasn't opened yet (owner, Dec 2026: the first campaign
  // asked for food, pills and talismans while the Kitchen, Alchemy Hall and Talisman Pavilion were still shut).
  const waived = {
    dishes: !featureOpen(game, "kitchen"),
    pills: !featureOpen(game, "alchemy"),
    scrolls: !featureOpen(game, "talisman"),
  };
  const spec: CampaignPrepSpec = {
    ...base,
    minDishes: waived.dishes ? 0 : base.minDishes,
    minPills: waived.pills ? 0 : base.minPills,
    minScrolls: waived.scrolls ? 0 : base.minScrolls,
  };
  // Every worn piece you can wear counts (all twelve slots): a full kit, not one good sword. A piece of the boss's tier
  // or the one below counts (week review, Dec 2026: drops land on a random one of thirteen pieces and forging trails the
  // fight, so a kit of the boss's own tier came days after the level, and the campaign stalled the story).
  const gearTier = Math.max(1, tierForLevel(target.recommendedPower) - 1);
  const equippedTiers = Object.values(game.protagonistGear ?? {}).map((uid) => {
    const item = uid ? game.inventoryGear.find((g) => g.uid === uid) : null;
    return item && canWear(game, item) ? item.tier ?? 0 : 0;
  });
  const highestGearTier = Math.max(0, ...equippedTiers);
  const gearPieces = equippedTiers.filter((t) => t >= gearTier).length;
  const needPieces = spec.minGearPieces ?? 1;
  // Only food fit for the fight counts: a dish within PROVISION_LEVEL_SPAN levels of the boss (a stack of Lv.1
  // minnows heals nothing worth having against a Lv.46 boss). The duel eats your chosen food, else the best you hold
  // (game/duelSupplies.ts), so every fit dish in the bag counts.
  const dishId = game.lifeSkills?.provisionDishId;
  const dish = dishId ? getDish(dishId) : undefined;
  const fitFloor = target.recommendedPower - PROVISION_LEVEL_SPAN;
  const dishCount = DISHES.filter((d) => d.heal > 0 && d.reqLevel >= fitFloor).reduce((n, d) => n + (game.lifeSkills?.dishes?.[d.id] ?? 0), 0);
  const dishTooWeak = Boolean(dish && dish.reqLevel < fitFloor && dishCount === 0);
  const dishName = dish && dish.reqLevel >= fitFloor && (game.lifeSkills?.dishes?.[dish.id] ?? 0) >= dishCount ? dish.name : undefined;
  // Supplies: Qi Pills and war pills, fighting talismans and war seals (all of them work in the duel).
  const supply = campaignSupplyCounts(game);
  const pillsCount = supply.pills;
  const scrollsCount = supply.scrolls;

  const powerOk = playerPower >= target.recommendedPower;
  const gearOk = gearPieces >= needPieces;
  const provisionsOk = dishCount >= spec.minDishes;
  const suppliesOk = pillsCount >= spec.minPills && scrollsCount >= spec.minScrolls;

  const score =
    (powerOk ? 1 : 0) + (gearOk ? 1 : 0) + (provisionsOk ? 1 : 0) + (suppliesOk ? 1 : 0);
  const unpreparedRisk = score <= 1 || (!powerOk && !gearOk);

  const ratingLabel =
    score >= 3
      ? "Well-Prepared"
      : !unpreparedRisk
      ? "Passable"
      : "Underprepared Risk";

  const riskWarning = unpreparedRisk
    ? "Critical gaps in gear, power, or supplies! Marching now risks an opening Ambush (-25% starting HP & +15% Enemy Boss Power)."
    : score < 4
    ? "Gaps remain: each one costs you on the march (see each line)."
    : "Your squad is battle-ready: the foe's scouts report it, and he wavers.";

  return {
    spec,
    waived,
    powerOk,
    gearOk,
    provisionsOk,
    suppliesOk,
    score,
    unpreparedRisk,
    highestGearTier,
    gearPieces,
    needPieces,
    gearTier,
    dishCount,
    dishName,
    dishTooWeak,
    pillsCount,
    scrollsCount,
    ratingLabel,
    riskWarning,
  };
}

/** Per-domain campaign narration: each domain's Son of Destiny (or Heaven's agent) and ruler, per the story bible. */
/** Where each campaign's last duel is fought, and how to speak of the foe (review: every realm had one stock
 *  "Throne Hall", and called the Echo Legion "him"). */
const CAMPAIGN_FINALE: Record<string, { place: string; them: "him" | "her" | "them" }> = {
  azure_mist_valley: { place: "The Tournament Ring", them: "him" },
  crimson_lotus_gorge: { place: "The Peach-Blossom Pavilion", them: "him" },
  jade_merchant_city: { place: "The Grand Auction Floor", them: "him" },
  emerald_bamboo_sanctuary: { place: "Beneath Heaven's Cauldron", them: "him" },
  frostveil_domain: { place: "The Frozen Star Altar", them: "him" },
  ashen_blade_wastes: { place: "The Promised Battlefield", them: "him" },
  velvet_abyss_citadel: { place: "The Coronation Dais", them: "him" },
  immortal_citadel: { place: "The Head of the Verdict Stair", them: "him" },
  starfall_celestial_court: { place: "The Astrolabe Gallery", them: "him" },
  crimson_eclipse_abyss: { place: "The Heart of the Eclipse", them: "them" },
};
export function campaignFinale(realmId: string): { place: string; them: "him" | "her" | "them" } {
  return CAMPAIGN_FINALE[realmId] ?? { place: "The Last Stand", them: "him" };
}

const CAMPAIGN_STAGE_FLAVOR: Record<string, { s1Sub: string; s1: string; s2Sub: string; s2: string }> = {
  azure_mist_valley: {
    s1Sub: "The Sealed Lotus Springs",
    s1: "Mist pools in the valley mouth. Lin Feng's followers have roped off the lotus springs and post sentries in borrowed Azure Peak robes, each certain their master is the hero of this story. Somewhere ahead, an old voice in a ring is already whispering advice.",
    s2Sub: "Fairy Yun Xi's Terrace",
    s2: "On the upper terrace, Lin Feng has drawn the springs' spirit array into a single basin to feed his breakthrough, and Fairy Yun Xi cannot bring herself to strike the boy she raised. To Fate Sight his thread blazes gold. One move now decides how much of that luck is left when you face him.",
  },
  crimson_lotus_gorge: {
    s1Sub: "Peach Blossoms in the Red Mist",
    s1: "Peach blossoms drift through the Gorge's red mist where no peach tree grows. Chu Tianming's admirers guard the cliff paths with hairpin-darts and wounded pride, each convinced she alone has his heart.",
    s2Sub: "The Hot-Spring Palace",
    s2: "Steam rolls from Demoness Chi Lian's spring palace. Chu Tianming waits in her courtyard for the scene the Script promised him, the one where the demoness is tamed. Chi Lian, lounging on her balcony, looks considerably less tamed than advertised, and watches to see what you will do.",
  },
  jade_merchant_city: {
    s1Sub: "The Auction Quarter",
    s1: "Lanterns sway over the auction quarter. Heiress Zhao Linyu's caravan spears guard every hall Fang Yi has bid in this month, and appraisers whisper that the trash young master has never once picked the wrong lot.",
    s2Sub: "Below Princess Feng Zhi's Spire",
    s2: "In the Grand Auction Hall, Fang Yi's heavenly eye has found the city's treasury itself, and he means to buy it out from under Princess Feng Zhi with luck alone. The exiled princess watches from her spire, calculating. One move before the final lot changes everything.",
  },
  emerald_bamboo_sanctuary: {
    s1Sub: "The Bitter Springs",
    s1: "The bamboo groves are yellowing at the roots. Righteous Alliance disciples guard the paths, hailing Mu Qingyang as the Sanctuary's savior, and refuse to notice that the springs go bitter wherever his cauldron has stood.",
    s2Sub: "Matron Xuan Ji's Pill Gardens",
    s2: "Deep in the Sanctuary, Mu Qingyang's heaven-sent cauldron squats over the oldest spring, drinking it dry to refine pills that make him famous. Matron Xuan Ji stands among her dying gardens with Xiu Yin's formation flute in her hand, out of patience.",
  },
  frostveil_domain: {
    s1Sub: "The Star-Readers' Pylons",
    s1: "Blue relay pylons hum across the glacier, carrying the star-readers' proclamation to every hall in Frostveil: Qin Haoran is the Snow Queen's destined consort. The nobles who backed him guard the passes.",
    s2Sub: "The Ice Citadel's Duelling Floor",
    s2: "Qin Haoran waits on the frozen duelling floor in a wedding robe, as the prophecy instructed. Queen Leng Shuang watches from her throne with the face of a woman who killed three uncles for less. The stars have scheduled a duel. They did not schedule you.",
  },
  ashen_blade_wastes: {
    s1Sub: "The Black-Sand Front",
    s1: "War drums roll across black sand. Duan Lie's freed slave-legions hold the passes, chanting the name of a war-god who has only just remembered he was one.",
    s2Sub: "Before War-Queen Feng Ling's Fortress",
    s2: "Duan Lie has ringed War-Queen Feng Ling's volcanic fortress with siege fire, sure that the Script has promised him her surrender. Twelve mercenary banners hang from her walls. Feng Ling has never surrendered anything, and she is waiting to see if you are worth standing beside.",
  },
  velvet_abyss_citadel: {
    s1Sub: "The Violet Mist",
    s1: "Violet mist coils between obsidian towers. Ye Xuan's rebels hold the outer gates under Righteous Alliance banners, armed far better than any rebel should be. Someone above the clouds has been paying for this hero.",
    s2Sub: "The Obsidian Throne",
    s2: "Ye Xuan's demon blood burns on altars built by his patron, and his blade is at the throne-room door. Inside, Empress Ye Mo has not even risen from her seat. Twelve centuries of rule have taught her that heroes come and go. She is curious which kind you are.",
  },
  immortal_citadel: {
    s1Sub: "The Cloud Stair",
    s1: "The white-jade stair to the Upper Realm is lined with Tribunal enforcers in silver masks. Every step is inscribed with a verdict passed against some sect of the Nine Provinces. Several mention Cloudpeak.",
    s2Sub: "The Verdict Stair",
    s2: "At the head of the Verdict Stair, Cardinal Yin has drawn up the Tribunal's guard beneath Patriarch Cang's banners, every blade blessed for a hero who is no longer coming. Empress Hua Qing watches from the gallery. She has waited three thousand years for someone to climb this stair uninvited.",
  },
  starfall_celestial_court: {
    s1Sub: "The Mandate Charts",
    s1: "Silver astrolabes turn in the void. The Grand Astrologer's star-guards patrol the charts that tell the Court what Heaven wants, and none of them has ever read the charts themselves.",
    s2Sub: "Saintess Xing Lan's Observatory",
    s2: "Grand Astrologer Heng has sealed the observatory, with Saintess Xing Lan inside it, 'for her protection.' Through the glass she watches you approach, and for the first time in five hundred years, she does not know what happens next. She seems to like it.",
  },
  crimson_eclipse_abyss: {
    s1Sub: "The Edge of the Scar",
    s1: "The sky ends in a scarlet wound. Pale warriors with borrowed faces stand along its edge. Some of those faces you have seen before. They do not bleed, and they do not speak, except to call you villain.",
    s2Sub: "Matriarch Chi Yue's Scarlet Palace",
    s2: "The Echo Legion beats against Matriarch Chi Yue's palace walls like a tide that does not tire. Chi Yue sits on her throne with a cup of red wine, watching. She tore this sky open thirty thousand years ago, some say. She would like to see what you tear.",
  },
};

/** The Combat Level a choice's `reqPowerRatio` asks (the check in CampaignRunnerPanel and useCultivationActions). */
export const powerRatioLevel = (t: RealmTarget, ratio: number) => t.recommendedPower + Math.round((ratio - 1) * 10);

/** One choice per realm that cashes in what its rumours promise (review: all ten shared the same six). */
const CAMPAIGN_BESPOKE: Record<string, (t: RealmTarget) => CampaignChoiceOutcome> = {
  azure_mist_valley: (t) => ({
    label: "Let the ring's whisper break on a Jade Bell",
    hint: "Uses 1 Jade Bell Shield · foe −15% ATK, +5% HP",
    tone: "mystic",
    reqScroll: "shieldTalisman",
    bossAtkWeakenPct: 15,
    hpDeltaPct: 5,
    resultText: `${t.enemyName} waits for his ring's perfect moment, and the moment lands on your ward instead. He looks, for the first time, unsure.`,
  }),
  crimson_lotus_gorge: () => ({
    label: "Brew antidotes for the poisoned hairpins",
    hint: "Uses 1 Spirit Qi Pill · +15% HP, +6% ATK",
    tone: "tactical",
    reqPill: "qiPill",
    hpDeltaPct: 15,
    heroAtkBuffPct: 6,
    resultText: "His admirers' hairpins find skin and do nothing at all. They stare at their own weapons as you walk past.",
  }),
  jade_merchant_city: (t) => ({
    label: "Break the heiress's caravan formation",
    hint: `Needs Combat Lv.${powerRatioLevel(t, 0.9)} · foe −15% HP`,
    tone: "martial",
    reqPowerRatio: 0.9,
    bossHpDamagePct: 15,
    resultText: `The caravan guards scatter like spilled coins, and ${t.enemyName} is left alone with his good eyes and nobody to point them at.`,
  }),
  emerald_bamboo_sanctuary: (t) => ({
    label: "Choke the cauldron with a Breakthrough Elixir",
    hint: "Uses 1 Jade Breakthrough Elixir · foe −20% HP, −10% ATK",
    tone: "mystic",
    reqPill: "breakPill",
    bossHpDamagePct: 20,
    bossAtkWeakenPct: 10,
    resultText: `The heavenly cauldron gulps the elixir, overheats and spits fire at its own master. ${t.enemyName} comes to the duel with singed sleeves.`,
  }),
  frostveil_domain: (t) => ({
    label: "Topple the star-readers' relay pylons",
    hint: "Uses 1 Nine-Lightning Scroll · foe −18% ATK",
    tone: "mystic",
    reqScroll: "lightningScroll",
    bossAtkWeakenPct: 18,
    resultText: `The pylons fall one after another, and the timetable ${t.enemyName} duels by goes blank. The stars have nothing to say.`,
  }),
  ashen_blade_wastes: (t) => ({
    label: "Crack the legion's iron plate with lightning",
    hint: "Uses 1 Nine-Lightning Scroll · foe −15% HP, +10% ATK",
    tone: "martial",
    reqScroll: "lightningScroll",
    bossHpDamagePct: 15,
    heroAtkBuffPct: 10,
    resultText: `Lightning runs down the legion's iron like water. ${t.enemyName}'s front rank kneels without meaning to.`,
  }),
  velvet_abyss_citadel: (t) => ({
    label: "Shatter the blood altars",
    hint: "Uses 1 Heaven-Stabilising Ward · foe −20% ATK",
    tone: "mystic",
    reqScroll: "breakTalisman",
    bossAtkWeakenPct: 20,
    resultText: `The altars his patron built crack one by one, and the demon blood in ${t.enemyName}'s veins runs slow and cold.`,
  }),
  immortal_citadel: (t) => ({
    label: "Read the Tribunal's ledgers aloud on the Stair",
    hint: `Needs Combat Lv.${powerRatioLevel(t, 0.9)} · foe −12% ATK, +Renown`,
    tone: "tactical",
    reqPowerRatio: 0.9,
    bossAtkWeakenPct: 12,
    fame: 12,
    resultText: "You read out what the Tribunal paid for each hero it planted. Halfway down the list, its guards stop meeting each other's eyes.",
  }),
  starfall_celestial_court: (t) => ({
    label: "Loose the Saintess's charts from the astrolabes",
    hint: "Uses 1 Nine-Star Meridian Pill · foe −15% HP, −10% ATK",
    tone: "mystic",
    reqPill: "meridianPill",
    bossHpDamagePct: 15,
    bossAtkWeakenPct: 10,
    resultText: `The charts slip free and drift up to their own stars. ${t.enemyName} reaches for a destiny to read and finds an empty sky.`,
  }),
  crimson_eclipse_abyss: (t) => ({
    label: "Call the echoes of your court to your banner",
    hint: `Needs Combat Lv.${powerRatioLevel(t, 0.95)} · +18% ATK, +10% HP`,
    tone: "martial",
    reqPowerRatio: 0.95,
    heroAtkBuffPct: 18,
    hpDeltaPct: 10,
    resultText: "Every life your court remembers stands up behind you in the red light, and the Echo Legion, for once, hesitates.",
  }),
};

/** The favours a Sovereign can call in before a campaign: Influence spent to turn the Son's backers. */
export function campaignInfluenceCost(target: RealmTarget): number {
  return 10 + (target.minChapter ?? 2) * 8;
}

export function getCampaignStages(target: RealmTarget): [CampaignStageDef, CampaignStageDef] {
  const flavor = CAMPAIGN_STAGE_FLAVOR[target.id];
  const stage1: CampaignStageDef = {
    stageNum: 1,
    title: `Stage 1 · ${target.name} Perimeter`,
    subtitle: flavor?.s1Sub ?? "Vanguard Checkpoint & Reconnaissance",
    narrative:
      flavor?.s1 ??
      `Your banner reaches the borders of ${target.name}. ${target.enemyName}'s forward sentries guard the pass while ${target.rulerName}'s scouts signal from the ridge.`,
    choices: [
      {
        label: `Turn ${target.enemyName}'s backers with court favours`,
        hint: `Spends ${campaignInfluenceCost(target)} Influence · foe −12% ATK, −8% HP`,
        tone: "tactical",
        reqInfluence: campaignInfluenceCost(target),
        bossAtkWeakenPct: 12,
        bossHpDamagePct: 8,
        resultText: `A few quiet letters, a few old debts called in, and the families who backed ${target.enemyName} discover urgent business elsewhere.`,
      },
      {
        label: "Deploy Jade Shield & Breach Cleanly",
        hint: "Uses 1 Jade Bell Shield · +5% HP, foe −10% ATK, +Stones",
        tone: "tactical",
        reqScroll: "shieldTalisman",
        hpDeltaPct: 5,
        bossAtkWeakenPct: 10,
        bonusStones: Math.round(target.rewardStones * 0.12),
        resultText: `Your Jade Bell ward swallows the sentries' first volley whole, and your vanguard takes the supply caches along the pass.`,
      },
      {
        label: "Shadow-Flank with Cultivation Technique",
        hint: `Needs Combat Lv.${powerRatioLevel(target, 0.95)} · +12% ATK`,
        tone: "martial",
        reqPowerRatio: 0.95,
        heroAtkBuffPct: 12,
        fame: 4,
        resultText: `Moving like mist along the ridge, you silence the lookouts before an alarm horn sounds. They expected a villain to come at the front gate.`,
      },
      {
        label: "Storm the Frontier Gate Head-On",
        hint: "Always open · −12% HP, +8% ATK, +Stones",
        tone: "risky",
        hpDeltaPct: -12,
        heroAtkBuffPct: 8,
        dread: 4,
        bonusStones: Math.round(target.rewardStones * 0.15),
        resultText: `You smash straight through the vanguard barricade amid flying splinters, taking scrapes while scattering their ranks.`,
      },
    ],
  };

  const stage2: CampaignStageDef = {
    stageNum: 2,
    title: `Stage 2 · Approaching ${target.rulerName}'s Citadel`,
    subtitle: flavor?.s2Sub ?? "Inner Crisis & Tactical Edge",
    narrative:
      flavor?.s2 ??
      `Deeper inside ${target.name}, ${target.enemyName} (${target.enemyTitle}) is draining spirit arrays to corner ${target.rulerName}. One decisive move before the final hall shapes the duel ahead.`,
    choices: [
      ...(CAMPAIGN_BESPOKE[target.id] ? [CAMPAIGN_BESPOKE[target.id](target)] : []),
      {
        label: "Unleash Nine-Lightning Scroll on Array Core",
        hint: "Uses 1 Nine-Lightning Scroll · foe −18% HP, −12% ATK",
        tone: "mystic",
        reqScroll: "lightningScroll",
        bossHpDamagePct: 18,
        bossAtkWeakenPct: 12,
        resultText: `Thunderbolts tear through ${target.enemyName}'s defensive formation before the final duel even begins!`,
      },
      {
        label: "Share a Spirit Qi Pill with Wounded Scouts",
        hint: "Uses 1 Spirit Qi Pill · +18% HP, +10% ATK, +Renown",
        tone: "tactical",
        reqPill: "qiPill",
        hpDeltaPct: 18,
        heroAtkBuffPct: 10,
        fame: 8,
        resultText: `${target.rulerName}'s grateful scouts rally behind your banner and show you a hidden flank into the inner hall.`,
      },
      {
        label: "Cut the Enemy Supply Caravan",
        hint: "Always open · −10% HP, foe −8% HP, +Stones",
        tone: "risky",
        hpDeltaPct: -10,
        bossHpDamagePct: 8,
        bonusStones: Math.round(target.rewardStones * 0.18),
        dread: 5,
        resultText: `You torch the enemy supply wagons outside the gate and seize their war chest before the final doors open.`,
      },
    ],
  };

  return [stage1, stage2];
}

export const REALM_OUTPOSTS: Record<string, RealmOutpostDef> = {
  azure_mist_valley: {
    realmId: "azure_mist_valley",
    travelSec: 15,
    outpostName: "Azure Lotus Terrace Outpost",
    gatherCycleSec: 12,
    primaryDrop: { key: "spirit_quartz", qty: 1 },
    secondaryDrop: { kind: "herb", key: "grass", qty: 2, chance: 0.7 },
    merchantName: "Valley Herbalist Mei",
    merchantStock: [
      {
        id: "am_grass",
        kind: "herb",
        itemKey: "grass",
        name: "Fresh Spirit Grass",
        qty: 4,
        costStones: 24,
        desc: "Dew-soaked blades cut from Fairy Yun Xi's mist terraces.",
      },
      {
        id: "am_quartz",
        kind: "resource",
        itemKey: "spirit_quartz",
        name: "Valley Spirit Quartz",
        qty: 2,
        costStones: 30,
        desc: "Clear crystal shards washed up along the spring basin.",
      },
    ],
    npcs: [
      {
        id: "npc_am_disciple",
        name: "Elder Sister Qing",
        title: "Valley Spring Keeper",
        greeting: "Since Lin Feng's blockade broke, the springs run for everyone again. The Fairy still lights a lamp for the Lin siblings every evening.",
        lore: "Fairy Yun Xi raised Lin Feng and Lin Yue after their clan cast them out. She set aside one whole lotus terrace for Cloudpeak. She says it is a debt.",
        rumor: "Caravans from the Jade Metropolis say a 'trash young master' named Fang Yi keeps buying junk that turns into treasure.",
        quest: {
          id: "sq_realm_azure",
          npcName: "Elder Sister Qing",
          title: "Restore the Dew Conduit",
          prompt: "Bring 3 Cloudpeak Bamboo to repair the valley spring aqueduct.",
          reqResources: { spirit_bamboo: 3 },
          rewardStones: 95,
          rewardInsight: 1,
          rewardRenown: 10,
          completionLine: "“The lotus water flows clean again! Please accept this token of Azure Mist, with the Fairy's thanks.”",
        },
      },
    ],
  },
  crimson_lotus_gorge: {
    realmId: "crimson_lotus_gorge",
    travelSec: 18,
    outpostName: "Crimson Cinnabar Mine Outpost",
    gatherCycleSec: 14,
    primaryDrop: { key: "runic_sand", qty: 1 },
    secondaryDrop: { kind: "herb", key: "orchid", qty: 1, chance: 0.5 },
    merchantName: "Silk-Knife Merchant Bao",
    merchantStock: [
      {
        id: "clg_orchid",
        kind: "herb",
        itemKey: "orchid",
        name: "Gorge Blood Orchid",
        qty: 2,
        costStones: 58,
        desc: "Crimson petals steeped in hot-spring mist.",
      },
      {
        id: "clg_sand",
        kind: "resource",
        itemKey: "runic_sand",
        name: "Cinnabar Runic Sand",
        qty: 3,
        costStones: 48,
        desc: "Fine crimson sand for lightning and blood seals.",
      },
    ],
    npcs: [
      {
        id: "npc_clg_guard",
        name: "Crimson Guard Captain Hong",
        title: "Hot-Spring Palace Sentinel",
        greeting: "Lady Chi Lian hasn't laughed like that in a century. That wanderer Chu Tianming thought he was going to tame her. She's still telling the story.",
        lore: "Deep beneath the hot springs lie cinnabar veins that feed half the talisman scribes in the south. Lady Chi Lian never speaks of her grandmother, and nobody asks twice.",
        rumor: "Herb runners say the Emerald Bamboo Sanctuary's springs are going bitter wherever a certain heaven-blessed alchemist sets down his cauldron.",
      },
    ],
  },
  jade_merchant_city: {
    realmId: "jade_merchant_city",
    travelSec: 20,
    outpostName: "Guild Assay Depot",
    gatherCycleSec: 14,
    primaryDrop: { key: "cold_iron", qty: 1 },
    secondaryDrop: { kind: "resource", key: "copper_ore", qty: 2, chance: 0.75 },
    merchantName: "Imperial Broker Zhu",
    merchantStock: [
      {
        id: "jmc_iron",
        kind: "resource",
        itemKey: "cold_iron",
        name: "Assayed Cold Iron",
        qty: 3,
        costStones: 52,
        desc: "Tax-free ingots reserved for allied sect leaders.",
      },
      {
        id: "jmc_qipill",
        kind: "pill",
        itemKey: "qiPill",
        name: "Guild-Grade Qi Pill",
        qty: 2,
        costStones: 54,
        desc: "Two crisp Spirit Qi Pills from Princess Feng Zhi's reserves.",
      },
    ],
    npcs: [
      {
        id: "npc_jmc_clerk",
        name: "Stewardess Ling",
        title: "Princess Feng Zhi's Chief Accountant",
        greeting: "With Fang Yi's auctions broken, trade on the Grand Canal is honest again, or at least evenly crooked.",
        lore: "Every manifest in the city now carries Cloudpeak's seal beside Princess Feng Zhi's crest. Heiress Zhao Linyu pretends not to mind.",
        rumor: "Northern merchants say star-readers in Frostveil have named a wandering swordsman the Snow Queen's destined consort. The Queen has not been asked.",
      },
    ],
  },
  emerald_bamboo_sanctuary: {
    realmId: "emerald_bamboo_sanctuary",
    travelSec: 22,
    outpostName: "Purified Bamboo Apothecary",
    gatherCycleSec: 15,
    primaryDrop: { key: "spirit_bamboo", qty: 2 },
    secondaryDrop: { kind: "herb", key: "lotus", qty: 1, chance: 0.55 },
    merchantName: "Apothecary Pupil Tang",
    merchantStock: [
      {
        id: "ebs_lotus",
        kind: "herb",
        itemKey: "lotus",
        name: "Sanctuary Jade Lotus",
        qty: 2,
        costStones: 56,
        desc: "Pure emerald-spring lotus blossom.",
      },
      {
        id: "ebs_meridian",
        kind: "pill",
        itemKey: "meridianPill",
        name: "Nine-Star Meridian Pill",
        qty: 1,
        costStones: 165,
        desc: "Rare pill that permanently tempers one Meridian rank.",
      },
    ],
    npcs: [
      {
        id: "npc_ebs_elder",
        name: "Elder Herbalist Lu",
        title: "Purified Spring Caretaker",
        greeting: "The springs taste sweet again. The heaven-sent cauldron sits cold in the Matron's storehouse, and nobody misses it.",
        lore: "Matron Xuan Ji has kept these springs since she was widowed. She grows orchids and lotuses found nowhere else in the Nine Provinces, and young Xiu Yin plays her formations among them.",
        rumor: "Refugees from the Ashen Blade Wastes speak of Duan Lie, a slave-pit fighter who woke up remembering he was a god of war.",
      },
    ],
  },
  frostveil_domain: {
    realmId: "frostveil_domain",
    travelSec: 25,
    outpostName: "Frostveil Astral Quarry",
    gatherCycleSec: 16,
    primaryDrop: { key: "cold_iron", qty: 2 },
    secondaryDrop: { kind: "resource", key: "starsteel", qty: 1, chance: 0.45 },
    merchantName: "Glacier Quartermaster Han",
    merchantStock: [
      {
        id: "fv_starsteel",
        kind: "resource",
        itemKey: "starsteel",
        name: "Glacier Starsteel",
        qty: 2,
        costStones: 135,
        desc: "Starlight-infused ingots pried from Frostveil glaciers.",
      },
      {
        id: "fv_shield",
        kind: "scroll",
        itemKey: "shieldTalisman",
        name: "Frost-Bell Shield Talisman",
        qty: 2,
        costStones: 66,
        desc: "Two protective combat wards tempered in snow-jade.",
      },
    ],
    npcs: [
      {
        id: "npc_fv_knight",
        name: "Snow Guard Captain Ruan",
        title: "Queen's Snow Guard",
        greeting: "You won the duel the stars wrote for someone else. Frostveil's spears honour strength above all prophecy.",
        lore: "Fallen meteorites embed themselves in the glacier spires every winter, birthing Astral Starsteel.",
        rumor: "Whispers drift from the Velvet Abyss: a demon-blooded young hero means to overthrow Empress Ye Mo, and an Upper Realm cardinal is paying for his swords.",
      },
    ],
  },
  ashen_blade_wastes: {
    realmId: "ashen_blade_wastes",
    travelSec: 26,
    outpostName: "Volcanic Wyrm-Forge Outpost",
    gatherCycleSec: 18,
    primaryDrop: { key: "thunder_wood", qty: 1 },
    secondaryDrop: { kind: "resource", key: "dragon_scale", qty: 1, chance: 0.5 },
    merchantName: "Forge-Trader Huo",
    merchantStock: [
      {
        id: "abw_scale",
        kind: "resource",
        itemKey: "dragon_scale",
        name: "Molten Wyrm Scale",
        qty: 2,
        costStones: 160,
        desc: "Tough subterranean wyrm plates for Tier 4+ armour.",
      },
      {
        id: "abw_demonpill",
        kind: "pill",
        itemKey: "demonPill",
        name: "Blood-Marrow Pill",
        qty: 1,
        costStones: 95,
        desc: "Surges +85% Max Qi and feeds fiery demonic tempering.",
      },
    ],
    npcs: [
      {
        id: "npc_abw_smith",
        name: "Berserker Forgemaster Gang",
        title: "War-Queen's Chief Armorer",
        greeting: "Since the war-god's legions broke, our furnaces haven't stopped roaring! Turns out a second life doesn't make you better at the first one.",
        lore: "War-Queen Feng Ling's fortress sits on a dormant wyrm nest rich in scales and lightning-struck timber. Twelve mercenary banners hang in her hall. Yours is the only one she didn't take by force.",
        rumor: "They say the Upper Tribunal has a Saint-Son now, Patriarch Cang's own grandson, and that the heavens sing when he walks.",
      },
    ],
  },
  velvet_abyss_citadel: {
    realmId: "velvet_abyss_citadel",
    travelSec: 28,
    outpostName: "Obsidian Velvet Collector",
    gatherCycleSec: 18,
    primaryDrop: { key: "demon_core", qty: 1 },
    secondaryDrop: { kind: "resource", key: "spirit_ink", qty: 2, chance: 0.7 },
    merchantName: "Velvet Broker Wu",
    merchantStock: [
      {
        id: "vac_core",
        kind: "resource",
        itemKey: "demon_core",
        name: "Abyssal Fiend Core",
        qty: 2,
        costStones: 170,
        desc: "Condensed core prized by dark-art crafters.",
      },
      {
        id: "vac_incense",
        kind: "pill",
        itemKey: "lotusIncense",
        name: "Velvet Lotus Incense",
        qty: 1,
        costStones: 130,
        desc: "Aromatic companion gift cherished in inner chambers.",
      },
    ],
    npcs: [
      {
        id: "npc_vac_attendant",
        name: "Shadow Maiden Zi",
        title: "Obsidian Throne Attendant",
        greeting: "The hero's rebellion is over. The Empress laughs more these days. It unsettles the court.",
        lore: "Empress Ye Mo keeps her cellars stocked with spirit ink and abyssal cores. Lady Mei Ying and the ghost Shu Yao argue in its corridors most nights.",
        rumor: "Cardinal Yin's letters still arrive from the Upper Realm, all beautifully written. The Empress uses them to light her pipe.",
      },
    ],
  },
  immortal_citadel: {
    realmId: "immortal_citadel",
    travelSec: 30,
    outpostName: "Cloud-Throne Jade Vein",
    gatherCycleSec: 20,
    primaryDrop: { key: "heaven_jade", qty: 1 },
    secondaryDrop: { kind: "resource", key: "immortal_wood", qty: 1, chance: 0.45 },
    merchantName: "Cloud-Treasury Envoy",
    merchantStock: [
      {
        id: "ic_jade",
        kind: "resource",
        itemKey: "heaven_jade",
        name: "Nine-Heavens Jade",
        qty: 1,
        costStones: 230,
        desc: "Immortal mineral crystallised in celestial dragon veins.",
      },
      {
        id: "ic_trib",
        kind: "pill",
        itemKey: "tribulationPill",
        name: "Heaven-Defying Pill",
        qty: 1,
        costStones: 310,
        desc: "+50% Breakthrough success for high-tier ascensions.",
      },
    ],
    npcs: [
      {
        id: "npc_ic_minister",
        name: "Grand Chancellor Lü",
        title: "Cloud Court Minister",
        greeting: "The Tribunal has fallen, and its verdicts no longer rain on ten thousand junior sects. The Empress breathes easier. So do we.",
        lore: "Empress Hua Qing opened the Upper Cloud veins to Cloudpeak's forge. She has ruled for three thousand years and has never shared them before.",
        rumor: "Star-watchers say the Starfall Court's Saintess has not left her observatory in five hundred years, and that she reads something there no one else can.",
      },
    ],
  },
  starfall_celestial_court: {
    realmId: "starfall_celestial_court",
    travelSec: 32,
    outpostName: "Astrolabe Meteor Extractor",
    gatherCycleSec: 20,
    primaryDrop: { key: "starsteel", qty: 2 },
    secondaryDrop: { kind: "resource", key: "void_essence", qty: 1, chance: 0.55 },
    merchantName: "Astral Archivist Lian",
    merchantStock: [
      {
        id: "scc_void",
        kind: "resource",
        itemKey: "void_essence",
        name: "Void Crystal Essence",
        qty: 1,
        costStones: 225,
        desc: "Condensed spatial dust from broken astrolabe pillars.",
      },
      {
        id: "scc_wood",
        kind: "resource",
        itemKey: "immortal_wood",
        name: "Immortal Mulberry",
        qty: 2,
        costStones: 210,
        desc: "Celestial bark humming with thousand-year spirit vigour.",
      },
    ],
    npcs: [
      {
        id: "npc_scc_scribe",
        name: "Star-Maiden Rou",
        title: "Observatory Keeper",
        greeting: "With the mandate charts broken, the Saintess walks the terraces at night. She looks at the sky as if it owed her something.",
        lore: "Saintess Xing Lan divines fallen starsteel from the outer void every night. Lately she has stopped reading the charts and started reading you.",
        rumor: "Beyond the sky lies the scarlet scar of the Crimson Eclipse. Something there has started to wake.",
      },
    ],
  },
  crimson_eclipse_abyss: {
    realmId: "crimson_eclipse_abyss",
    travelSec: 35,
    outpostName: "Eclipse Core Sanctum",
    gatherCycleSec: 22,
    primaryDrop: { key: "void_essence", qty: 1 },
    secondaryDrop: { kind: "resource", key: "heaven_jade", qty: 1, chance: 0.6 },
    merchantName: "Scarlet Vault Steward",
    merchantStock: [
      {
        id: "cea_jade",
        kind: "resource",
        itemKey: "heaven_jade",
        name: "Eclipse-Forged Jade",
        qty: 2,
        costStones: 410,
        desc: "Twin bars of Nine-Heavens Jade from Chi Yue's treasury.",
      },
      {
        id: "cea_void",
        kind: "resource",
        itemKey: "void_essence",
        name: "Abyssal Void Essence",
        qty: 2,
        costStones: 420,
        desc: "Apex void crystals harvested beneath eternal eclipse light.",
      },
    ],
    npcs: [
      {
        id: "npc_cea_marshal",
        name: "Blood-Banner Marshal Tu",
        title: "Scarlet Palace Warden",
        greeting: "Heaven's pale legion is ink and ash, and Matriarch Chi Yue keeps your banner beside hers. In thirty thousand years she has never done that.",
        lore: "The Eclipse is the scar where an ancient rebel tore the sky open. The Matriarch will not say who. She smiles when asked.",
        rumor: "Above the scar there is only one thing left: whoever writes the sky. The Matriarch says you should meet them.",
      },
    ],
  },
};

export function getLocationDisplayName(locationId: string): string {
  if (!locationId || locationId === "sect") return "Cloudpeak Sect (Home)";
  const city = CITIES.find((c) => c.id === locationId);
  if (city) return city.name;
  const realm = REALM_TARGETS.find((r) => r.id === locationId);
  if (realm) return realm.name;
  return "Cloudpeak Sect (Home)";
}

/** What the march costs or gives, from the preparation report: each missed check weakens you before the duel, and
 *  being ready for everything shakes the foe. An ambush (most checks missed) hits on top. */
export const CAMPAIGN_PREP_EFFECT = {
  gearMiss: { hp: -10, boss: -10 },
  foodMiss: { hp: 0, boss: -5 },
  suppliesMiss: { hp: -15, boss: 0 },
  allReady: { hp: 0, boss: 6 },
  ambush: { hp: -25, boss: -15 },
};
export function campaignMarchStart(r: CampaignPrepReport): { heroHpPct: number; bossWeakenPct: number; notes: string[] } {
  const E = CAMPAIGN_PREP_EFFECT;
  let hp = 100;
  let boss = 0;
  const notes: string[] = [];
  if (!r.gearOk) {
    hp += E.gearMiss.hp;
    boss += E.gearMiss.boss;
    notes.push("Thin armour: the squad takes wounds on the road and the foe presses harder.");
  }
  if (!r.provisionsOk) {
    boss += E.foodMiss.boss;
    notes.push("Short of food: the squad marches hungry and the foe presses harder.");
  }
  if (!r.suppliesOk) {
    hp += E.suppliesMiss.hp;
    notes.push("Too few pills and talismans: wounds go untreated on the march.");
  }
  if (r.score >= 4) {
    boss += E.allReady.boss;
    notes.push("Fully prepared: the foe's scouts report your strength and he wavers.");
  }
  if (r.unpreparedRisk) {
    hp += E.ambush.hp;
    boss += E.ambush.boss;
  }
  return { heroHpPct: Math.max(35, hp), bossWeakenPct: Math.max(-20, Math.min(40, boss)), notes };
}
