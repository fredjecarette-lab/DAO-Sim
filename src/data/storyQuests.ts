import {
  Companion,
  CompanionBondQuestDef,
  CompanionBondStepDef,
  EncounterChoice,
  GameState,
  MainStoryBeatDef,
  MainStoryChapterDef,
  StoryDispatchEvent,
} from "../types/game";
import { getIdleSkillLevel } from "./craftingData";
import { getCompanionPack } from "./companions";
import { layerOf } from "./cultivation/layers";
import { levelForXp } from "./skills/xp";

export const MAIN_STORY_CHAPTERS: MainStoryChapterDef[] = [
  {
    id: "ch1_awakening",
    chapterNum: 1,
    title: "Chapter I · The Reincarnated Sovereign's Ruined Sect",
    realmTheme: "Mortal Body · Reclaiming Forgotten Cloudpeak",
    unlockSummary: "Unlocks first Gate Companions, Ruined Hall Restoration, and Hall Masters",
    beats: [
      {
        id: "ch1_b1",
        title: "Soul Return in the Mossy Ruins",
        narrator:
          "Wandering in a newly reincarnated mortal vessel, you discover the shattered gates and collapsed pavilions of ancient Cloudpeak Sect. Beneath the cracked flagstones, a dormant Spirit Vein still hums in recognition of your past-life Dao.",
        objectiveLabel: "Meditate 5 times inside your ruined Cave Abode",
        objectiveType: "meditates",
        target: 5,
        rewardInsight: 1,
        rewardStones: 40,
        rewardSeeds: { grass: 2 },
      },
      {
        id: "ch1_b2",
        title: "Clearing the Ruined Herb Terrace",
        narrator:
          "Even a reincarnated Sovereign cannot restore ten ruined halls on empty pockets. Clear the weeds from the collapsed Mystic Herb Terrace on the Sect Map and harvest your first spirit herbs.",
        objectiveLabel: "Restore Mystic Herb Terrace Lv.1 & Harvest 2 Herbs",
        objectiveType: "harvested",
        target: 2,
        rewardInsight: 1,
        rewardStones: 55,
        rewardResources: { copper_ore: 12, spirit_bamboo: 10 },
      },
      {
        id: "ch1_b3",
        title: "First Hall Masters at the Broken Gate",
        narrator:
          "To restore the sect's ruined halls back to their former glory under your name, you need capable companions running each hall. Lin Yue and Ye Wan'er arrive at the broken mountain arch—ready to be asked kindly or ordered by Sovereign decree.",
        objectiveLabel: "Recruit 1 Companion from Gate Visitors to serve as a Hall Master",
        objectiveType: "recruited",
        target: 1,
        rewardInsight: 1,
        rewardStones: 80,
        rewardPills: { qiPill: 1 },
        choices: [
          {
            label: "[Immortal] Ask companions kindly to help rebuild Cloudpeak in harmony",
            type: "right",
            r: 8,
            d: 0,
            fame: 10,
            setFlag: "vowed_orthodox_pillar",
            outcomeText:
              "Disciples and heroines alike pledge their hearts to help restore your ancient halls.",
          },
          {
            label: "[Fated Villain] Smile warmly while binding Hall Masters to your decree",
            type: "demon",
            r: 3,
            d: 8,
            infamy: 8,
            influence: 8,
            setFlag: "embraced_fated_villain",
            outcomeText:
              "Ye Wan'er laughs behind her silk fan as you turn the ruined sect into a gilded web.",
          },
          {
            label: "[Pragmatic] Assign each hall strictly by aptitude and Spirit Stone yield",
            type: "neutral",
            r: 4,
            d: 3,
            fame: 4,
            outcomeText:
              "Every ruined hall is matched to its sharpest overseer as Cloudpeak rises brick by brick.",
          },
        ],
      },
    ],
  },
  {
    id: "ch2_anvil_cauldron",
    chapterNum: 2,
    title: "Chapter II · Restoring the Workshops of Old",
    realmTheme: "Qi Condensation I · Hall Masters & Reconstruction",
    unlockSummary: "Unlocks Artifact Forging, Scroll Scribing & First Realm Ascension",
    beats: [
      {
        id: "ch2_b1",
        title: "Relighting the Collapsed Forge",
        narrator:
          "Assign a companion Hall Master to oversee the ruined Celestial Artifact Forge, clear the cold slag, and hammer out your first true spirit weapon.",
        objectiveLabel: "Forge 1 Artifact in the Celestial Artifact Forge",
        objectiveType: "forged",
        target: 1,
        rewardInsight: 1,
        rewardStones: 75,
        rewardResources: { spirit_ink: 8, beast_hide: 8 },
      },
      {
        id: "ch2_b2",
        title: "Unsealing the Talisman Pavilion",
        narrator:
          "Appoint an overseer to restore the Scribe & Talisman Pavilion and pen your first combat or utility talisman.",
        objectiveLabel: "Scribe 1 Scroll or Talisman",
        objectiveType: "scribed",
        target: 1,
        rewardInsight: 1,
        rewardStones: 90,
        rewardScrolls: { shieldTalisman: 1 },
      },
      {
        id: "ch2_b3",
        title: "Shattering the Mortal Vessel",
        narrator:
          "Ambient Qi circles your dantian like a coiled dragon. Break into Qi Condensation I—just as Lin Feng arrives outside the hall claiming you stole outer-sect resources.",
        objectiveLabel: "Break through to Qi Condensation I",
        objectiveType: "realm",
        target: 1,
        rewardInsight: 2,
        rewardStones: 130,
        rewardSeeds: { lotus: 1 },
        choices: [
          {
            label: "[Immortal] Best Lin Feng cleanly in front of the watching elders",
            type: "right",
            r: 10,
            d: 0,
            fame: 12,
            setFlag: "spared_lin_feng",
            outcomeText:
              "Your restrained sword aura leaves Lin Feng speechless while elders nod in approval.",
          },
          {
            label: "[Fated Villain] Plant stolen treasury slips in his sleeve & weep for him",
            type: "demon",
            r: 3,
            d: 12,
            fame: 6,
            infamy: 10,
            influence: 10,
            setFlag: "framed_lin_feng",
            outcomeText:
              "Elders praise your 'mercy' as Lin Feng is dragged away cursing your innocent smile.",
          },
          {
            label: "[Neutral] Buy off the hall steward & walk away undisturbed",
            type: "neutral",
            r: 3,
            d: 4,
            influence: 6,
            outcomeText:
              "A quiet bribe settles the hall before tea even cools.",
          },
        ],
      },
    ],
  },
  {
    id: "ch3_inner_courtyard",
    chapterNum: 3,
    title: "Chapter III · Lanterns & Mist Border",
    realmTheme: "Qi Condensation II · Companionship & First Expedition",
    unlockSummary: "Unlocks Inner Pavilion Gatherings, Secret Groves & Azure Mist Valley",
    beats: [
      {
        id: "ch3_b1",
        title: "Confidences After Dusk",
        narrator:
          "True power in the Nine Provinces binds hearts as tightly as blades. Step into your companions' chambers for private Fullscreen audiences.",
        objectiveLabel: "Hold 3 Companion Conversations (Talk Fullscreen)",
        objectiveType: "chats",
        target: 3,
        rewardInsight: 1,
        rewardStones: 110,
        rewardPills: { lotusIncense: 1 },
      },
      {
        id: "ch3_b2",
        title: "Mist Over Azure Valley",
        narrator:
          "Across the border, arrogant bandit-disciples besiege Fairy Yun Xi's misted terraces. Form your expedition party and resolve the crisis in Azure Mist Valley.",
        objectiveLabel: "Ally, Dominate, or Plunder 1 Realm",
        objectiveType: "conquered",
        target: 1,
        rewardInsight: 2,
        rewardStones: 165,
        rewardResources: { cold_iron: 12, beast_core: 4 },
      },
      {
        id: "ch3_b3",
        title: "Lanterns of the Crimson-Jade Pavilion",
        narrator:
          "With your first valley secured, raise the Crimson-Jade Inner Pavilion and deepen your bond with a favored companion.",
        objectiveLabel: "Build Inner Pavilion Lv.1 & Reach 35 Affection with a Companion",
        objectiveType: "affection",
        target: 35,
        rewardInsight: 2,
        rewardStones: 150,
        choices: [
          {
            label: "[Immortal] Promise harmony & equal respect across your inner court",
            type: "right",
            r: 8,
            d: 0,
            fame: 10,
            setFlag: "secret_pavilion_pact",
            outcomeText:
              "Lantern light warms the courtyard; even rivals lower their blades for tonight.",
          },
          {
            label: "[Fated Villain] Let your companions vie sweetly for your sole favor",
            type: "demon",
            r: 2,
            d: 10,
            influence: 10,
            setFlag: "secret_pavilion_pact",
            outcomeText:
              "Sharp glances and silk whispers turn every evening tea into intoxicating intrigue.",
          },
          {
            label: "[Neutral] Keep private rooms strictly separate & peaceful",
            type: "neutral",
            r: 4,
            d: 2,
            outcomeText:
              "Quiet discipline keeps pavilion quarrels mild and productivity high.",
          },
        ],
      },
    ],
  },
  {
    id: "ch4_crimson_gorge",
    chapterNum: 4,
    title: "Chapter IV · Crimson Gorge & Secret Groves",
    realmTheme: "Qi Condensation III · Forge & Gorge Intrigue",
    unlockSummary: "Unlocks Tier 2 Recipes, Secret Grove Farming & Crimson Lotus Gorge",
    beats: [
      {
        id: "ch4_b1",
        title: "Treasures Beneath the Bamboo Grotto",
        narrator:
          "Sect scouts report shifting mist inside the repeatable Secret Groves. Raid the grottos for Cold Iron, Spirit Ink, and ancient gear drops.",
        objectiveLabel: "Clear 2 Secret Grove Expeditions",
        objectiveType: "groves",
        target: 2,
        rewardInsight: 1,
        rewardStones: 185,
        rewardResources: { starsteel: 8, spirit_quartz: 8 },
      },
      {
        id: "ch4_b2",
        title: "Heat of the Nine-Tripod Flame",
        narrator:
          "Upgrading your Alchemy Hall and refining potent elixirs prepares both your body and your allies for deeper tribulations.",
        objectiveLabel: "Brew 4 Alchemy Pills & Reach Gathering Skill Lv.3",
        objectiveType: "brewed",
        target: 4,
        rewardInsight: 1,
        rewardStones: 210,
        rewardHerbs: { orchid: 2, lotus: 2 },
      },
      {
        id: "ch4_b3",
        title: "Crimson Lotus Gorge",
        narrator:
          "Blood-Moon elders threaten Demoness Chi Lian's hot-spring gorge. Ascend to Qi Condensation III and bend Crimson Lotus Gorge to your will.",
        objectiveLabel: "Reach Qi Condensation III & Resolve 2 Realms",
        objectiveType: "conquered",
        target: 2,
        rewardInsight: 2,
        rewardStones: 270,
        choices: [
          {
            label: "[Immortal] Cleanse the gorge's blood-altars & protect its springs",
            type: "right",
            r: 12,
            d: 0,
            fame: 16,
            outcomeText:
              "Even Chi Lian admits your righteous banner carries an unexpected warmth.",
          },
          {
            label: "[Fated Villain] Claim Chi Lian's gorge throne over hot-spring wine",
            type: "demon",
            r: 2,
            d: 14,
            infamy: 12,
            influence: 14,
            outcomeText:
              "Crimson silk wraps your wrist as Chi Lian kneels smiling beside the steam.",
          },
          {
            label: "[Neutral] Secure exclusive herb tribute from the gorge guilds",
            type: "neutral",
            r: 5,
            d: 5,
            influence: 8,
            outcomeText:
              "Crates of Blood Orchids flow steadily toward your sect storehouse.",
          },
        ],
      },
    ],
  },
  {
    id: "ch5_foundation_sect",
    chapterNum: 5,
    title: "Chapter V · Pillar of Foundation",
    realmTheme: "Foundation Establishment · Expanding the Roster",
    unlockSummary: "Unlocks Elite Techniques, Tier 3 Artifacts & Jade Metropolis",
    beats: [
      {
        id: "ch5_b1",
        title: "A Banner Worth Following",
        narrator:
          "Word of Cloudpeak's workshops and warm inner pavilion spreads. Gather an active roster of skilled companions and equip them from your Forge.",
        objectiveLabel: "Recruit 4 Active Sect Companions",
        objectiveType: "recruited",
        target: 4,
        rewardInsight: 2,
        rewardStones: 300,
        rewardScrolls: { companionManual: 1 },
      },
      {
        id: "ch5_b2",
        title: "Shattering into Foundation",
        narrator:
          "Gaseous Qi condenses into liquid jade inside your dantian. Temper your meridians, swallow Breakthrough Elixirs if needed, and establish your Foundation.",
        objectiveLabel: "Break through to Foundation Establishment",
        objectiveType: "realm",
        target: 4,
        rewardInsight: 2,
        rewardStones: 380,
        rewardResources: { heaven_jade: 8, runic_sand: 10 },
      },
      {
        id: "ch5_b3",
        title: "Vaults of Jade Metropolis",
        narrator:
          "Princess Feng Zhi's gilded spires control half the merchant guilds. Resolve Jade Merchant City and weave your influence through its auction houses.",
        objectiveLabel: "Resolve 3 Realms & Reach 550 Party Power",
        objectiveType: "power",
        target: 550,
        rewardInsight: 2,
        rewardStones: 450,
        choices: [
          {
            label: "[Immortal] Expose the crooked guild magistrates before Princess Feng Zhi",
            type: "right",
            r: 14,
            d: 0,
            fame: 20,
            setFlag: "pill_vault_monopoly",
            outcomeText:
              "Honest merchant houses flock beneath Cloudpeak's golden seal.",
          },
          {
            label: "[Fated Villain] Buy the auction houses' debts & whisper in Feng Zhi's ear",
            type: "demon",
            r: 4,
            d: 14,
            influence: 18,
            setFlag: "pill_vault_monopoly",
            outcomeText:
              "Every caravan stamp in Jade Metropolis now answers first to your Shadow Hall.",
          },
          {
            label: "[Neutral] Take a silent 30% trade cut & depart cleanly",
            type: "neutral",
            r: 5,
            d: 5,
            outcomeText:
              "Carriages of Spirit Stones roll smoothly up Cloudpeak Mountain.",
          },
        ],
      },
    ],
  },
  {
    id: "ch6_golden_core",
    chapterNum: 6,
    title: "Chapter VI · Sanctuary & Golden Core",
    realmTheme: "Golden Core · Masterwork Crafting & Emerald Borders",
    unlockSummary: "Unlocks Tier 4 Forging, Upper Realms & Golden Core Authority",
    beats: [
      {
        id: "ch6_b1",
        title: "Masterwork Upon the Celestial Anvil",
        narrator:
          "Rival patriarchs wield Earth-grade blades. Temper your smithing skill, gather high-tier cores, and forge an arsenal worthy of a Golden Core master.",
        objectiveLabel: "Forge 5 Artifacts & Reach Artifact Forge Lv.2+",
        objectiveType: "forged",
        target: 5,
        rewardInsight: 2,
        rewardStones: 520,
        rewardResources: { dragon_scale: 6, thunder_wood: 8 },
      },
      {
        id: "ch6_b2",
        title: "The Emerald Bamboo Accord",
        narrator:
          "March into Emerald Bamboo Sanctuary to aid Matron Xuan Ji—or bend the ancient formation valleys under your command.",
        objectiveLabel: "Resolve 4 Realms Across the Nine Provinces",
        objectiveType: "conquered",
        target: 4,
        rewardInsight: 2,
        rewardStones: 620,
        rewardPills: { tribulationPill: 1 },
      },
      {
        id: "ch6_b3",
        title: "Condensing the Golden Core",
        narrator:
          "Thunder clouds gather above Cloudpeak as your liquid Qi spins into an immortal golden sphere.",
        objectiveLabel: "Break through to Golden Core",
        objectiveType: "realm",
        target: 5,
        rewardInsight: 3,
        rewardStones: 760,
        choices: [
          {
            label: "[Immortal] Scatter the lightning tribulation with pure sword clarity",
            type: "right",
            r: 16,
            d: 0,
            fame: 24,
            outcomeText:
              "Nine-colored clouds part into dawn; your Golden Core hums without blemish.",
          },
          {
            label: "[Fated Villain] Swallow the tribulation lightning to temper a Tyrant Core",
            type: "demon",
            r: 4,
            d: 18,
            infamy: 18,
            influence: 14,
            outcomeText:
              "Violet sparks dance along your obsidian cloak as elders bow in awe and dread.",
          },
          {
            label: "[Neutral] Channel the storm smoothly into your Spirit Veins",
            type: "neutral",
            r: 6,
            d: 6,
            outcomeText:
              "A balanced, unshakable Golden Core settles inside your dantian.",
          },
        ],
      },
    ],
  },
  {
    id: "ch7_glacial_ashen",
    chapterNum: 7,
    title: "Chapter VII · Frostveil & Ashen War",
    realmTheme: "Nascent Soul · Twin Frontiers of Ice & Flame",
    unlockSummary: "Unlocks Nascent Soul Sovereignty & War-Queen / Snow-Queen Bonds",
    beats: [
      {
        id: "ch7_b1",
        title: "Thawing the Frozen Crown",
        narrator:
          "Northern glaciers groan beneath ancient star-beasts. Break the siege of Frostveil Domain and decide Queen Leng Shuang's fate.",
        objectiveLabel: "Resolve 5 Realms & Forge 7 Total Artifacts",
        objectiveType: "conquered",
        target: 5,
        rewardInsight: 2,
        rewardStones: 920,
        rewardResources: { heaven_jade: 10, demon_core: 6 },
      },
      {
        id: "ch7_b2",
        title: "Volcanic War-Banners",
        narrator:
          "Raise your party's might with tempered gear, 3+ Vanguard slots via Dao Keystones, and favored companion weapons before confronting the Ashen Wastes.",
        objectiveLabel: "Reach 1,600 Party Power",
        objectiveType: "power",
        target: 1600,
        rewardInsight: 2,
        rewardStones: 1100,
        rewardScrolls: { lightningScroll: 2, bloodSeal: 2 },
      },
      {
        id: "ch7_b3",
        title: "Birth of the Nascent Soul",
        narrator:
          "Crack open your Golden Core to give birth to an immortal Nascent Soul—the threshold where mortals truly step out of destiny's cage.",
        objectiveLabel: "Break through to Nascent Soul",
        objectiveType: "realm",
        target: 6,
        rewardInsight: 3,
        rewardStones: 1350,
        choices: [
          {
            label: "[Immortal] Share your Nascent Soul enlightenment with your sect assembly",
            type: "right",
            r: 18,
            d: 0,
            fame: 30,
            outcomeText:
              "Companions and disciples alike break bottlenecks under your radiant aura.",
          },
          {
            label: "[Fated Villain] Bind your Nascent Soul to the fates of Nine Provinces",
            type: "demon",
            r: 5,
            d: 20,
            infamy: 24,
            influence: 20,
            outcomeText:
              "A phantom sovereign crown floats briefly behind your brow before vanishing.",
          },
          {
            label: "[Neutral] Seal your soul aura silently to conceal your true depth",
            type: "neutral",
            r: 8,
            d: 8,
            outcomeText:
              "Let rivals think you are weak until the instant your blade lands.",
          },
        ],
      },
    ],
  },
  {
    id: "ch8_abyss_heavens",
    chapterNum: 8,
    title: "Chapter VIII · Velvet Abyss & Upper Tribunal",
    realmTheme: "Soul Transformation · Sovereigns Kneel",
    unlockSummary: "Unlocks Soul Transformation, Samsara Awakening & Upper Court",
    beats: [
      {
        id: "ch8_b1",
        title: "Velvet Throne of the Abyss",
        narrator:
          "Empress Ye Mo's obsidian palace awaits an equal—or a master. Deepen a companion bond to 65+ Affection and assert your dominance over the deeper realms.",
        objectiveLabel: "Reach 65 Affection with any Companion",
        objectiveType: "affection",
        target: 65,
        rewardInsight: 2,
        rewardStones: 1600,
        rewardPills: { lotusIncense: 2 },
      },
      {
        id: "ch8_b2",
        title: "Breaking the Upper Citadel",
        narrator:
          "Patriarch Cang's heavenly tribunal looks down upon the lower provinces. Shatter his false decrees and claim the Upper Citadel's awe.",
        objectiveLabel: "Resolve 7 Realms Across the Nine Provinces",
        objectiveType: "conquered",
        target: 7,
        rewardInsight: 3,
        rewardStones: 1950,
        rewardResources: { immortal_wood: 8, void_essence: 6 },
      },
      {
        id: "ch8_b3",
        title: "Soul Transformation Horizon",
        narrator:
          "Your spirit detaches from flesh to command heaven-and-earth aura directly. Ascend to Soul Transformation (and unlock Samsara Reincarnation if desired!).",
        objectiveLabel: "Break through to Soul Transformation",
        objectiveType: "realm",
        target: 7,
        rewardInsight: 3,
        rewardStones: 2300,
        choices: [
          {
            label: "[Immortal] Reconstruct the Upper Court's broken covenant",
            type: "right",
            r: 22,
            d: 0,
            fame: 35,
            outcomeText:
              "Your sect name is carved upon the Jade Stele of the Upper Heavens.",
          },
          {
            label: "[Fated Villain] Replace the old immortals while smiling in white robes",
            type: "demon",
            r: 6,
            d: 24,
            infamy: 30,
            influence: 28,
            outcomeText:
              "Every Upper-Realm emissary now begs an audience at Cloudpeak's gate.",
          },
          {
            label: "[Neutral] Stand aloof above both orthodox and demonic courts",
            type: "neutral",
            r: 10,
            d: 10,
            outcomeText:
              "Sovereign independence—neither court dares summon you lightly.",
          },
        ],
      },
    ],
  },
  {
    id: "ch9_starfall_eclipse",
    chapterNum: 9,
    title: "Chapter IX · Starfall & Crimson Eclipse",
    realmTheme: "Void Tribulation → Dao Sovereign",
    unlockSummary: "Unlocks Immortal-Tier Forging & Apex Realm Conquests",
    beats: [
      {
        id: "ch9_b1",
        title: "Astrolabe of Starfall",
        narrator:
          "Star-Lord Xuan's stolen destiny halo trembles before your banner. Gather Immortal Timber & Void Essence, forge 10 Artifacts, and march into the stars.",
        objectiveLabel: "Forge 10 Total Artifacts & Clear 5 Secret Groves",
        objectiveType: "forged",
        target: 10,
        rewardInsight: 3,
        rewardStones: 2800,
        rewardResources: { void_essence: 10, dragon_scale: 10 },
      },
      {
        id: "ch9_b2",
        title: "Sovereign of All Nine Realms",
        narrator:
          "From Azure Mist to the Crimson Eclipse Abyss, bend the final frontiers into alliance or vassalage.",
        objectiveLabel: "Resolve All 9 Realms in Expeditions",
        objectiveType: "conquered",
        target: 9,
        rewardInsight: 3,
        rewardStones: 3400,
        rewardScrolls: { breakTalisman: 2 },
      },
      {
        id: "ch9_b3",
        title: "Ascension to Dao Sovereign",
        narrator:
          "Survive Void Tribulation and take your rightful throne as a Dao Sovereign.",
        objectiveLabel: "Reach Dao Sovereign (Realm 10)",
        objectiveType: "realm",
        target: 9,
        rewardInsight: 4,
        rewardStones: 4200,
        choices: [
          {
            label: "[Immortal] Crown your Dao with every loyal companion beside you",
            type: "right",
            r: 25,
            d: 0,
            fame: 45,
            outcomeText:
              "Starlight rains over Cloudpeak as your covenant echoes into eternity.",
          },
          {
            label: "[Fated Villain] Declare your word the sole law of the Nine Provinces",
            type: "demon",
            r: 8,
            d: 28,
            infamy: 40,
            influence: 40,
            outcomeText:
              "Old patriarchs kneel before dawn; your legend becomes inescapable fate.",
          },
          {
            label: "[Neutral] Walk unburdened toward the Immortal Gate",
            type: "neutral",
            r: 12,
            d: 12,
            outcomeText:
              "Nothing mortal remains capable of holding you back.",
          },
        ],
      },
    ],
  },
  {
    id: "ch10_eternal_monarch",
    chapterNum: 10,
    title: "Chapter X · Crown of the Eternal Dao",
    realmTheme: "Mahayana → Eternal Dao Monarch",
    unlockSummary: "Final Ascension & Eternal Samsara Legacy",
    beats: [
      {
        id: "ch10_b1",
        title: "The Unrivaled Host",
        narrator:
          "Temper your vanguard and artifacts until your combined Sect Power shakes the astral heavens.",
        objectiveLabel: "Reach 8,500 Party Power",
        objectiveType: "power",
        target: 8500,
        rewardInsight: 4,
        rewardStones: 5500,
      },
      {
        id: "ch10_b2",
        title: "Crossing the Immortal Gate",
        narrator:
          "Shatter mortal samsara limits and refine an unblemished True Immortal vessel.",
        objectiveLabel: "Reach True Immortal (Realm 13)",
        objectiveType: "realm",
        target: 12,
        rewardInsight: 4,
        rewardStones: 7200,
      },
      {
        id: "ch10_b3",
        title: "Eternal Dao Monarch",
        narrator:
          "At the summit of all realms, those who stood beside your lantern nights watch you step onto the eternal throne.",
        objectiveLabel: "Reach Eternal Dao Monarch (Realm 14)",
        objectiveType: "realm",
        target: 13,
        rewardInsight: 6,
        rewardStones: 12000,
        choices: [
          {
            label: "[Immortal] Ascend hand-in-hand with your beloved Dao Companions",
            type: "right",
            r: 40,
            d: 0,
            fame: 100,
            setFlag: "eternal_dao_crowned",
            outcomeText:
              "Across ten thousand worlds, songs remember the Sovereign who ascended without abandoning a single vow.",
          },
          {
            label: "[Fated Villain] Reclaim every Samsara cycle beneath your smiling shadow",
            type: "demon",
            r: 15,
            d: 40,
            infamy: 80,
            influence: 80,
            setFlag: "eternal_dao_crowned",
            outcomeText:
              "Fate itself kneels at your threshold, offering eternity on a velvet platter.",
          },
          {
            label: "[Neutral] Transcend all cycles as the Silent Origin",
            type: "neutral",
            r: 20,
            d: 20,
            setFlag: "eternal_dao_crowned",
            outcomeText:
              "Clouds part forever; you stand timeless above the Nine Provinces.",
          },
        ],
      },
    ],
  },
];

export const COMPANION_BOND_QUESTS: CompanionBondQuestDef[] = [
  {
    companionId: "linyue",
    title: "Threads Beneath Her Brother's Shadow",
    subtitle: "Gentle Dew Healing & Quiet Courage",
    steps: [
      {
        id: "ly_q1",
        title: "I. Dew-Steeped Remedy",
        storyPrompt:
          "Lin Yue mixes trembling herbal poultices for wounded outer disciples—yet lacks fresh Spirit Grass and a Spirit Qi Pill to stabilize her Gentle Dew vein.",
        completionReply:
          "*She breathes out softly as the warm pill melts between her palms.* 'My brother always called healing arts weak... Yet with you beside me, I feel strong enough to guard the whole courtyard.'",
        innerThought: "Every stone and herb he spares for me feels heavier than gold.",
        reqAffection: 26,
        reqHerbs: { grass: 2 },
        reqPills: 1,
        rewardInsight: 1,
        rewardStones: 60,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "hunting", amount: 40 },
      },
      {
        id: "ly_q2",
        title: "II. Carve a Sanctuary Hairpin",
        storyPrompt:
          "Before rival disciples intimidate her again, forge an artifact in the sect anvil and bring Spirit Bamboo so Lin Yue carries your sect's quiet protection.",
        completionReply:
          "*Her fingers trace the warm spirit-bamboo carving before tucking it into her hair.* 'If anyone from Lin Feng's faction dares threaten me again, I'll show them whose courtyard protects me now.'",
        innerThought: "I'm done hiding behind my brother's loud name.",
        reqAffection: 38,
        reqResources: { spirit_bamboo: 10 },
        reqForgedCount: 1,
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 9,
        trustGain: 8,
        aweGain: 6,
      },
      {
        id: "ly_q3",
        title: "III. Midnight Lantern Promise",
        storyPrompt:
          "Share a quiet Spirit Array Scroll or warm companionship by the lotus terrace so Lin Yue steps past her brother's shadow forever.",
        completionReply:
          "*She leans softly against your shoulder beneath the rain-soaked eaves.* 'Brother swore you were ruthless... Maybe I prefer being spoiled by a ruthless man who never lets me cry alone.'",
        innerThought: "Whatever path he chooses next, my Gentle Dew meridian belongs to him.",
        reqAffection: 52,
        reqTrust: 42,
        reqStones: 110,
        rewardInsight: 2,
        rewardStones: 150,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_linyue_complete",
      },
    ],
  },
  {
    companionId: "waner",
    title: "The Crimson Cipher & Velvet Stakes",
    subtitle: "Shadow Intrigue & Wicked Games",
    steps: [
      {
        id: "wn_q1",
        title: "I. Ink of Three Elders",
        storyPrompt:
          "Ye Wan'er taps her silk fan impatiently—she needs fresh Spirit Ink and Spirit Stones to forge counterfeit debt seals against two greedy Law Hall elders.",
        completionReply:
          "*Her crimson eyes dance as she blots the forged seal.* 'Two greedy elders ruined before breakfast~ Care to guess whose names land in your treasury ledger tonight, Master?'",
        innerThought: "No man in the Nine Provinces plays dirty with half his elegance.",
        reqAffection: 28,
        reqStones: 70,
        reqResources: { spirit_ink: 6 },
        rewardInsight: 1,
        rewardStones: 100,
        affGain: 8,
        trustGain: 6,
        aweGain: 6,
        xpBonus: { skill: "scribing", amount: 50 },
      },
      {
        id: "wn_q2",
        title: "II. Blood-Siphon Betrothal",
        storyPrompt:
          "Scribe a Blood-Siphon Seal in the Talisman Workshop so Wan'er can test your boldest shadow craftsmanship.",
        completionReply:
          "*She catches your wrist and presses the talisman playfully against your chest.* 'Ooh, dark crimson runes~ Tell me, Sovereign—are you sealing enemies, or trying to bind me a little tighter?'",
        innerThought: "Even his talismans carry his scent. I want more.",
        reqAffection: 42,
        reqScrolls: { bloodSeal: 1 },
        rewardInsight: 1,
        rewardStones: 140,
        affGain: 10,
        trustGain: 7,
        aweGain: 6,
      },
      {
        id: "wn_q3",
        title: "III. Unmask the Crimson Moon",
        storyPrompt:
          "Light Velvet Lotus Incense in a private pavilion chamber to hear what Ye Wan'er truly left behind when she climbed your mountain wall.",
        completionReply:
          "*For once her teasing fan drops beside the velvet cushions as she curls against your throat.* 'I spent years wearing masks to survive my father's house... With you, I finally don't have to pretend.'",
        innerThought: "If the world burns around us, I'll pour the wine while we watch.",
        reqAffection: 56,
        reqIncense: 1,
        rewardInsight: 2,
        rewardStones: 210,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_waner_complete",
      },
    ],
  },
  {
    companionId: "qingxue",
    title: "Tempering the Frost Sword-Heart",
    subtitle: "Orthodox Doubt & Thawing Steel",
    steps: [
      {
        id: "qx_q1",
        title: "I. Cold Iron Scabbard",
        storyPrompt:
          "Su Qingxue's frost blade is chipping under mounting tribulation pressure. Bring Copper Ore or Cold Iron to reinforce her sheath.",
        completionReply:
          "*She runs gloved fingers over the newly balanced scabbard.* 'Even the Sword Pavilion artisans rarely temper cold edges this cleanly. Thank you... Senior Brother.'",
        innerThought: "Why does his attention feel steadier than all of Azure Peak's elders?",
        reqAffection: 26,
        reqTrust: 30,
        reqResources: { copper_ore: 12 },
        rewardInsight: 1,
        rewardStones: 80,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "mining", amount: 50 },
      },
      {
        id: "qx_q2",
        title: "II. Proof Beneath Falling Snow",
        storyPrompt:
          "Prove your martial & crafting foundation (2+ Artifacts forged, 250+ Party Power) in a moonlit spar beside the Pavilion.",
        completionReply:
          "*Snow swirls around her breathless silhouette as she lowers her frost sword.* 'You matched my seventh stance without drawing blood... Perhaps I judged your silent smile too harshly.'",
        innerThought: "When he stands that close, my sword-heart forgets how to freeze.",
        reqAffection: 40,
        reqPower: 250,
        reqForgedCount: 2,
        rewardInsight: 1,
        rewardStones: 145,
        affGain: 10,
        trustGain: 8,
        aweGain: 8,
      },
      {
        id: "qx_q3",
        title: "III. Snow-Petal Oath",
        storyPrompt:
          "Present 2 Jade Lotuses in quiet candor—asking the Frost Saintess to choose your side over Azure Peak's stale decrees.",
        completionReply:
          "*Her pale cheeks warm crimson as she accepts the frost-white lotus.* 'If the Grand Elders ever force my sword between duty and your pavilion... I already know where I will stand.'",
        innerThought: "Even orthodoxy bends when a single heart refuses to let go.",
        reqAffection: 55,
        reqTrust: 45,
        reqHerbs: { lotus: 2 },
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_qingxue_complete",
      },
    ],
  },
  {
    companionId: "shenlian",
    title: "The Forbidden Twin-Cauldron",
    subtitle: "Alchemical Heat & Unspoken Longing",
    steps: [
      {
        id: "sl_q1",
        title: "I. Stabilizing the Emerald Flame",
        storyPrompt:
          "Grand Alchemist Shen Lian needs Jade Lotuses and Spirit Stones to restore her banned Dual-Harmony cauldron notes.",
        completionReply:
          "*Steam curls against her flushed collar as the cauldron hums smoothly.* 'Sixty years of elders calling my research reckless—and one night with you brings it alive.'",
        innerThought: "My hands haven't trembled at an alchemy bench since I was twenty.",
        reqAffection: 26,
        reqStones: 75,
        reqHerbs: { lotus: 1 },
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 7,
      },
      {
        id: "sl_q2",
        title: "II. Crimson Orchid Infusion",
        storyPrompt:
          "Deliver 2 Blood Orchids so Shen Lian can refine a potent meridian-awakening tonic—testing its warmth on your pulse.",
        completionReply:
          "*Her warm palm lingers right beneath your throat while she checks your pulse.* 'Your Qi surges remarkably fast... Careful, little Sovereign—this tonic heats more than meridians.'",
        innerThought: "Every 'pulse check' is just an excuse to touch him longer.",
        reqAffection: 40,
        reqHerbs: { orchid: 2 },
        rewardInsight: 1,
        rewardStones: 155,
        affGain: 10,
        trustGain: 8,
        aweGain: 5,
      },
      {
        id: "sl_q3",
        title: "III. Sealed Apothecary Chamber",
        storyPrompt:
          "Bring Velvet Lotus Incense after midnight to finish the forbidden Twin-Cauldron refinement together.",
        completionReply:
          "*She locks the alchemy hall latch with a soft click and loosens her emerald outer sash.* 'Tonight no disciples enter this furnace room... Let your senior alchemist tend your meridians personally.'",
        innerThought: "Sixty lonely winters burned to ash in a single glance.",
        reqAffection: 54,
        reqIncense: 1,
        rewardInsight: 2,
        rewardStones: 240,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_shenlian_complete",
      },
    ],
  },
  {
    companionId: "ruoxi",
    title: "Steel, Sweat & Northern Frost",
    subtitle: "A Warrior's Pride Won Fairly",
    steps: [
      {
        id: "rx_q1",
        title: "I. Heavy Glaive Whetstone",
        storyPrompt:
          "Bai Ruoxi's northern glaive craves denser metal. Bring 15 Copper Ore & prove 180 Party Power.",
        completionReply:
          "*Sparks fly off the grindstone before she flashes a sharp grin.* 'Good weight! You don't hand out flimsy ceremonial trinkets—that already puts you ahead of ten outer elders.'",
        innerThought: "Strength and steel—this man speaks my language.",
        reqAffection: 22,
        reqPower: 180,
        reqResources: { copper_ore: 15 },
        rewardInsight: 1,
        rewardStones: 90,
        affGain: 8,
        trustGain: 7,
        aweGain: 8,
        xpBonus: { skill: "forging", amount: 55 },
      },
      {
        id: "rx_q2",
        title: "II. Five Hundred Blows",
        storyPrompt:
          "Meet Bai Ruoxi in the Martial Arena at 450+ Party Power and bring a Jade Shield Talisman to match her fiercest storm thrust.",
        completionReply:
          "*Chest heaving beside the stone railing, she tosses back a swig of liquor and glares up flushed.* 'You actually held the ring cleanly! Fine... if anyone orders me around, it might as well be you.'",
        innerThought: "My knees are shaking—and not just from the spar.",
        reqAffection: 36,
        reqPower: 450,
        reqScrolls: { shieldTalisman: 1 },
        rewardInsight: 1,
        rewardStones: 165,
        affGain: 10,
        trustGain: 8,
        aweGain: 9,
      },
      {
        id: "rx_q3",
        title: "III. Reclaiming the Northern Banner",
        storyPrompt:
          "Provide 10 Starsteel to reforge her fallen clan's crest beside yours.",
        completionReply:
          "*She kneels on one knee, clasping your hand to her brow—before rising swiftly to steal a bold kiss.* 'My clan's glaive and my stubborn heart both answer to Cloudpeak now.'",
        innerThought: "Let those treacherous elders wait—their reckoning comes with us.",
        reqAffection: 52,
        reqResources: { starsteel: 10 },
        rewardInsight: 2,
        rewardStones: 260,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_ruoxi_complete",
      },
    ],
  },
  {
    companionId: "qingcheng",
    title: "Phoenix Ledger of the Upper Court",
    subtitle: "Blackmail, Wine & Shared Ambition",
    steps: [
      {
        id: "qc_q1",
        title: "I. Greasing the Courier Guilds",
        storyPrompt:
          "Fund Gu Qingcheng's Phoenix courier network with 100 Spirit Stones & 8 Spirit Ink.",
        completionReply:
          "*She seals three midnight dispatches in one fluent motion.* 'By sunrise we'll know which elder owes gambling debts to Crimson Gorge. Careful, darling—competence makes you terribly attractive.'",
        innerThought: "He funds empires without blinking. My kind of predator.",
        reqAffection: 26,
        reqStones: 100,
        reqResources: { spirit_ink: 8 },
        rewardInsight: 1,
        rewardStones: 120,
        affGain: 8,
        trustGain: 7,
        aweGain: 6,
      },
      {
        id: "qc_q2",
        title: "II. Amber Wine & Rival Ledger",
        storyPrompt:
          "Prove your court stature (350+ Party Power) and bring 2 Blood Orchids for a quiet intelligence toast.",
        completionReply:
          "*She pours amber wine across her own ring-adorned fingers, smiling lazily.* 'Still think you're merely a mountain sect master? Half the provinces are already dancing to our tune.'",
        innerThought: "With him, I don't need an emperor's cage—we'll build our own throne.",
        reqAffection: 42,
        reqPower: 350,
        reqHerbs: { orchid: 2 },
        rewardInsight: 1,
        rewardStones: 190,
        affGain: 10,
        trustGain: 8,
        aweGain: 7,
      },
      {
        id: "qc_q3",
        title: "III. Two Halves of One Crown",
        storyPrompt:
          "Light Velvet Lotus Incense inside her upper ledger wing to seal an unspoken sovereign pact.",
        completionReply:
          "*Her golden hairpin clinks softly against the lacquered table as she guides your hand to her waist.* 'Let the others play at loyalty, Sovereign. You and I share the entire chessboard.'",
        innerThought: "Nobody else gets to stand beside him at the summit.",
        reqAffection: 58,
        reqIncense: 1,
        rewardInsight: 2,
        rewardStones: 300,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_qingcheng_complete",
      },
    ],
  },
  {
    companionId: "luchen",
    title: "Oath of Cloud & Iron",
    subtitle: "Brotherhood Tested in Battle",
    steps: [
      {
        id: "lc_q1",
        title: "I. Bamboo Sword-Frames",
        storyPrompt:
          "Lu Chen drills the outer vanguard daily. Bring 12 Spirit Bamboo to rebuild training dummies.",
        completionReply:
          "*He wipes sweat from his brow with a bright grin.* 'With proper bamboo frames, our junior disciples won't break wrists on day one. Much obliged, Brother!'",
        innerThought: "A senior brother who actually equips his front line is worth dying for.",
        reqAffection: 24,
        reqTrust: 28,
        reqResources: { spirit_bamboo: 12 },
        rewardInsight: 1,
        rewardStones: 80,
        affGain: 8,
        trustGain: 8,
        xpBonus: { skill: "logging", amount: 50 },
      },
      {
        id: "lc_q2",
        title: "II. Vanguard Shieldwall",
        storyPrompt:
          "Reach 320 Party Power & deliver 1 Lightning Scroll so Lu Chen can practice breaking enemy arrays.",
        completionReply:
          "*Thunder crackles across his sword edge cleanly.* 'That lightning talisman split the practice boulder clean in two! Wherever you point our banner next, I charge first.'",
        innerThought: "No hypocrite elder could ever inspire steel like this.",
        reqAffection: 36,
        reqPower: 320,
        reqScrolls: { lightningScroll: 1 },
        rewardInsight: 1,
        rewardStones: 140,
        affGain: 9,
        trustGain: 9,
        aweGain: 8,
      },
      {
        id: "lc_q3",
        title: "III. Twin Swords Under Dawn",
        storyPrompt:
          "Provide 10 Starsteel and 120 Spirit Stones to forge Lu Chen's sworn vanguard edge.",
        completionReply:
          "*He slams his fist to his chestplate, eyes shining.* 'From Azure Peak to the Nine Heavens—alive or dead, my sword guards your flank, Brother!'",
        innerThought: "May heaven witness this brotherhood never rusts.",
        reqAffection: 50,
        reqTrust: 45,
        reqResources: { starsteel: 10 },
        reqStones: 120,
        rewardInsight: 2,
        rewardStones: 230,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_luchen_complete",
      },
    ],
  },
  {
    companionId: "hanfeng",
    title: "The Broken Legion's Wine-Gourd",
    subtitle: "Old Scars & Unyielding Fists",
    steps: [
      {
        id: "hf_q1",
        title: "I. Spiced Sorghum & Herbs",
        storyPrompt:
          "Han Feng misses frontier liquor steeped with 3 Spirit Grass and 70 Spirit Stones.",
        completionReply:
          "*He takes one roaring gulp and laughs till the rafters shake.* 'Hah! That burns just like the northern frontier! You've got good taste, kid!'",
        innerThought: "First warm cup since my old platoon fell.",
        reqAffection: 24,
        reqStones: 70,
        reqHerbs: { grass: 3 },
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 8,
      },
      {
        id: "hf_q2",
        title: "II. Beast-Hide Gauntlets",
        storyPrompt:
          "Gather 12 Beast Hide from Hunting so Han Feng can wrap fresh knuckle-straps for body tempering.",
        completionReply:
          "*He cracks his knuckles with a deafening snap.* 'Solid hide! Come on—let me teach you three body-tempering stances that crack iron gates.'",
        innerThought: "This young master doesn't shrink from real sweat.",
        reqAffection: 36,
        reqResources: { beast_hide: 12 },
        rewardInsight: 1,
        rewardStones: 145,
        affGain: 9,
        trustGain: 8,
        xpBonus: { skill: "hunting", amount: 65 },
      },
      {
        id: "hf_q3",
        title: "III. Toast to Fallen Brothers",
        storyPrompt:
          "Pour 150 Spirit Stones' worth of memorial spirit-liquor beside the gate ridge at 48+ Brotherhood.",
        completionReply:
          "*He pours half the gourd onto the mountain stone before gripping your shoulder hard.* 'My old platoon's banner died in snow... Today Cloudpeak gives me a reason to carry fists again.'",
        innerThought: "Count on this old iron mountain whenever storms roll in.",
        reqAffection: 48,
        reqStones: 150,
        rewardInsight: 2,
        rewardStones: 220,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_hanfeng_complete",
      },
    ],
  },
  {
    companionId: "xiewuyou",
    title: "Ten-Thousand Schemes on the Weiqi Board",
    subtitle: "Obsidian Strategy & Ruthless Trust",
    steps: [
      {
        id: "xw_q1",
        title: "I. Cipher Ink & Sleeves",
        storyPrompt:
          "Xie Wuyou needs 8 Spirit Ink and 80 Spirit Stones to map rival sect supply routes.",
        completionReply:
          "*His gilded fan snaps shut cleanly.* 'Every trade lane mapped down to the mule cart. Watching you fund shadow-work without preaching makes serving you effortless, Sovereign.'",
        innerThought: "Finally, a master who understands weiqi requires sacrificing pawns.",
        reqAffection: 22,
        reqStones: 80,
        reqResources: { spirit_ink: 8 },
        rewardInsight: 1,
        rewardStones: 110,
        affGain: 7,
        trustGain: 8,
        aweGain: 7,
      },
      {
        id: "xw_q2",
        title: "II. Runic Sand Counter-Seals",
        storyPrompt:
          "Bring 12 Runic Sand from Mining to forge untraceable shadow dispatches.",
        completionReply:
          "*He smiles thinly as silver-flecked sand seals the scroll.* 'By dawn, two rival elders will blame each other for missing spirit ores—while our vaults grow fatter.'",
        innerThought: "We think in the exact same shadows.",
        reqAffection: 36,
        reqResources: { runic_sand: 12 },
        rewardInsight: 1,
        rewardStones: 160,
        affGain: 8,
        trustGain: 9,
        aweGain: 8,
      },
      {
        id: "xw_q3",
        title: "III. Burning the Past Archives",
        storyPrompt:
          "Deliver 1 Companion Manual (or 180 Stones) when Trust reaches 44+ to cement an unbreakable strategist covenant.",
        completionReply:
          "*He folds his obsidian fan and bows deeply—rare sincerity replacing his courtly mask.* 'I burned my academy rather than kneel to fools. For you, I'll lay the Nine Provinces at your boots.'",
        innerThought: "My sharpest moves belong exclusively to Cloudpeak's Sovereign.",
        reqAffection: 48,
        reqTrust: 44,
        reqStones: 180,
        rewardInsight: 2,
        rewardStones: 250,
        affGain: 12,
        trustGain: 12,
        setFlag: "bond_xiewuyou_complete",
      },
    ],
  },
  {
    companionId: "sutang",
    title: "Lanterns Along the Mist Terrace",
    subtitle: "Sweet Tea, Gossip & Secret Devotion",
    steps: [
      {
        id: "st_q1",
        title: "I. New Bamboo Tea-Screens",
        storyPrompt:
          "Su Tang wants 10 Spirit Bamboo to mend the breezy tea veranda where she gathers outer-sect rumors.",
        completionReply:
          "*She claps delightedly as you set down the emerald bamboo.* 'Now nobody will eavesdrop on us while I tell you everything the elders whispered over breakfast~'",
        innerThought: "He actually listens to every tiny wish I mention.",
        reqAffection: 28,
        reqResources: { spirit_bamboo: 10 },
        rewardInsight: 1,
        rewardStones: 75,
        affGain: 8,
        trustGain: 7,
      },
      {
        id: "st_q2",
        title: "II. Osmanthus Spirit Tea",
        storyPrompt:
          "Bring 2 Spirit Grass & 1 Spirit Qi Pill so Su Tang can steep sweet calming tea for your late evenings.",
        completionReply:
          "*She kneels beside your cushion, pouring steaming tea before leaning close.* 'Careful, Master—this batch is extra sweet. Drink too much and you'll have to stay till sunrise~'",
        innerThought: "Every cup I pour pulls him back to my veranda.",
        reqAffection: 42,
        reqHerbs: { grass: 2 },
        reqPills: 1,
        rewardInsight: 1,
        rewardStones: 120,
        affGain: 10,
        trustGain: 8,
      },
      {
        id: "st_q3",
        title: "III. Embroidered Ribbon Vow",
        storyPrompt:
          "Gift 130 Spirit Stones for silk bolts to weave matching courtyard lantern sashes.",
        completionReply:
          "*She loops a soft autumn-pink ribbon around your wrist and kisses your knuckles shyly.* 'I may just be a tea maid to outsiders—but here in your pavilion, I'm yours first.'",
        innerThought: "Never letting go of this sleeve.",
        reqAffection: 56,
        reqStones: 130,
        rewardInsight: 2,
        rewardStones: 185,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_sutang_complete",
      },
    ],
  },
  {
    companionId: "huaqian",
    title: "Plum Ink on Rooftop Steel",
    subtitle: "Shadow Assassin's Quiet Warmth",
    steps: [
      {
        id: "hq_q1",
        title: "I. Oiled Dagger Wraps",
        storyPrompt:
          "Hua Qian needs 10 Beast Hide to re-wrap her concealed wrist sheaths.",
        completionReply:
          "*She tests a silent draw so swift the lantern flame doesn't flicker.* 'Supple hide. Most masters fear an assassin's blades; you upgrade them.'",
        innerThought: "Strange... I feel safest leaving my back unguarded near him.",
        reqAffection: 24,
        reqResources: { beast_hide: 10 },
        rewardInsight: 1,
        rewardStones: 95,
        affGain: 8,
        trustGain: 8,
      },
      {
        id: "hq_q2",
        title: "II. Coded Plum Verse",
        storyPrompt:
          "Deliver 10 Spirit Ink & 1 Blood Orchid so she can transcribe her shadow-guild escape ciphers.",
        completionReply:
          "*She tucks the crimson petal behind her mask ribbon before glancing sideways.* 'One line of poetry for my freedom... and another just for tonight.'",
        innerThought: "No guild contract ever felt worth keeping until now.",
        reqAffection: 40,
        reqResources: { spirit_ink: 10 },
        reqHerbs: { orchid: 1 },
        rewardInsight: 1,
        rewardStones: 155,
        affGain: 10,
        trustGain: 8,
      },
      {
        id: "hq_q3",
        title: "III. Mask Off at Midnight",
        storyPrompt:
          "Meet her atop the Pavilion eaves with 420+ Party Power & 54+ Affection.",
        completionReply:
          "*For the first time, she unhooks her dark silk veil and rests her warm forehead against yours.* 'Only one name stays in my ledger now, Sovereign—and I guard it with every shadow I cast.'",
        innerThought: "Nobody else will ever see my face behind moonlight.",
        reqAffection: 54,
        reqPower: 420,
        rewardInsight: 2,
        rewardStones: 235,
        affGain: 12,
        trustGain: 11,
        setFlag: "bond_huaqian_complete",
      },
    ],
  },
  {
    companionId: "yaoling",
    title: "Bloom of the Nine-Leaf Spirit",
    subtitle: "Sunlit Herb Fairy & Gentle Touch",
    steps: [
      {
        id: "yl_q1",
        title: "I. Morning-Dew Planters",
        storyPrompt:
          "Yao Ling wants 3 Spirit Grass & 10 Spirit Bamboo to nurture rare spirit seedlings.",
        completionReply:
          "*Tiny green buds unfurl straight into her palms as she beams.* 'Look! Even the seedlings adore your Qi aura!'",
        innerThought: "His hands are so warm whenever we tend the terraces together.",
        reqAffection: 26,
        reqHerbs: { grass: 3 },
        reqResources: { spirit_bamboo: 10 },
        rewardInsight: 1,
        rewardStones: 85,
        affGain: 8,
        trustGain: 8,
      },
      {
        id: "yl_q2",
        title: "II. Twin-Lotus Salve",
        storyPrompt:
          "Bring 2 Jade Lotuses so Yao Ling can blend cooling meridian balm for your post-combat bruises.",
        completionReply:
          "*She kneels softly to smooth fragrant lotus salve across your collarbone, cheeks bright pink.* 'Hold still... if you move closer like that, my Wood-Spirit Qi goes all dizzy!'",
        innerThought: "Why does healing him make my heart beat faster than fighting?",
        reqAffection: 42,
        reqHerbs: { lotus: 2 },
        rewardInsight: 1,
        rewardStones: 145,
        affGain: 10,
        trustGain: 9,
      },
      {
        id: "yl_q3",
        title: "III. Sanctuary Blossom Promise",
        storyPrompt:
          "Deliver 180 Spirit Stones & reach 56+ Affection to plant an eternal spirit-lotus grove in her name.",
        completionReply:
          "*She twines emerald blossoms around your wrist and hugs your arm tightly.* 'Wherever your sect marches, I'll bloom beside you forever!'",
        innerThought: "My favorite season is whichever one he stays near the garden.",
        reqAffection: 56,
        reqStones: 180,
        rewardInsight: 2,
        rewardStones: 225,
        affGain: 12,
        trustGain: 10,
        setFlag: "bond_yaoling_complete",
      },
    ],
  },
];

interface DispatchTemplate {
  id: string;
  title: string;
  subtitle: string;
  category: "companion" | "sect" | "wilds" | "rival";
  speakerId?: string;
  repeatable?: boolean;
  condition: (state: GameState) => boolean;
  text: (state: GameState) => string;
  choices: EncounterChoice[];
}

const DISPATCH_TEMPLATES: DispatchTemplate[] = [
  {
    id: "pop_linyue_broth",
    title: "Midnight Knock with Warm Lotus Broth",
    subtitle: "Companion Encounter · Lin Yue",
    category: "companion",
    speakerId: "linyue",
    condition: (s) => s.companions.some((c) => c.id === "linyue" && c.recruited),
    text: () =>
      "Thunder rumbles softly outside your cave abode. Lin Yue stands beneath the eaves holding a steaming porcelain tureen, rain-damp hems clinging lightly to her ankles. \"You didn't come down for evening meal... Shall I set the bowl inside?\"",
    choices: [
      {
        tag: "[Warmth] Invite her inside out of the rain & share the broth",
        type: "right",
        r: 4,
        d: 0,
        qi: 38,
        stones: 20,
        fame: 3,
        msg: "You shared warm lotus broth with Lin Yue by candlelight (+Qi, +Affection).",
      },
      {
        tag: "[Tease] Pull her wrist gently & tell her she's sweeter than tea",
        type: "demon",
        r: 1,
        d: 4,
        qi: 34,
        stones: 30,
        msg: "Lin Yue blushed scarlet and lingered until the storm cleared (+Qi, +Stones).",
      },
      {
        tag: "[Cultivate] Thank her graciously and resume meridian circulation",
        type: "neutral",
        r: 2,
        d: 1,
        qi: 55,
        stones: 15,
        msg: "The nourishing broth surged smoothly through your dantian (+55 Qi).",
      },
    ],
  },
  {
    id: "pop_waner_ledger",
    title: "Crimson Silhouette on the Window Sill",
    subtitle: "Companion Encounter · Ye Wan'er",
    category: "companion",
    speakerId: "waner",
    condition: (s) => s.companions.some((c) => c.id === "waner" && c.recruited),
    text: () =>
      "Your lattice window slides open soundlessly. Ye Wan'er perches on the sill in loose crimson silk, dangling a purloined elder's seal ring between two fingertips. \"Look what fell off Elder Zhou's desk while he napped~ How should we spend his tribute?\"",
    choices: [
      {
        tag: "[Fated Villain] Copy his treasury seal & return the ring before he wakes",
        type: "demon",
        r: 2,
        d: 6,
        qi: 30,
        stones: 85,
        infamy: 5,
        msg: "Ye Wan'er giggled softly as you diverted Zhou's silver straight into your vault (+85 Stones).",
      },
      {
        tag: "[Immortal] Confiscate the ring cleanly to discipline him tomorrow",
        type: "right",
        r: 6,
        d: 0,
        qi: 30,
        stones: 40,
        fame: 8,
        msg: "Elder Zhou bowed trembling at dawn when you returned his 'lost' seal (+8 Renown).",
      },
      {
        tag: "[Charm] Pull Wan'er off the sill & claim a kiss as finder's fee",
        type: "neutral",
        r: 2,
        d: 3,
        qi: 42,
        stones: 55,
        msg: "Wan'er purred softly against your collarbone before vanishing into moonlight.",
      },
    ],
  },
  {
    id: "pop_qingxue_scabbard",
    title: "Frost Blade by Starlight",
    subtitle: "Companion Encounter · Su Qingxue",
    category: "companion",
    speakerId: "qingxue",
    condition: (s) => s.companions.some((c) => c.id === "qingxue" && c.recruited),
    text: () =>
      "On the high stone terrace, Su Qingxue wipes snow-oil along her frost blade, pauses as your footsteps approach, and softly murmurs without turning: \"You move quieter than any elder. Sit... tell me if my seventh stance still leaves an opening.\"",
    choices: [
      {
        tag: "[Immortal] Step behind her & guide her sword wrist cleanly",
        type: "right",
        r: 5,
        d: 0,
        qi: 45,
        stones: 25,
        fame: 6,
        msg: "Standing chest-to-back, you corrected her frost stance as her ears flushed faintly.",
      },
      {
        tag: "[Villain] Whisper that perfection belongs to those who break rules",
        type: "demon",
        r: 1,
        d: 5,
        qi: 48,
        stones: 35,
        infamy: 4,
        msg: "Su Qingxue glared fiercely—yet did not pull her hand back from yours.",
      },
      {
        tag: "[Pragmatic] Exchange quiet sword notes & split a jade spirit tea",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 55,
        stones: 30,
        msg: "Both your sword-hearts sharpened under clear mountain starlight.",
      },
    ],
  },
  {
    id: "pop_shenlian_tonic",
    title: "Steam from the Late-Night Furnace",
    subtitle: "Companion Encounter · Shen Lian",
    category: "companion",
    speakerId: "shenlian",
    condition: (s) => s.companions.some((c) => c.id === "shenlian" && c.recruited),
    text: () =>
      "Grand Alchemist Shen Lian steps out of the Nine-Tripod Hall holding two glowing jade cups, emerald hairpins slightly askew from cauldron heat. \"A refined Dual-Lotus cordial... Test it with me before the volatile essence cools.\"",
    choices: [
      {
        tag: "[Intimate] Drink from her cup & steady her swaying waist",
        type: "demon",
        r: 1,
        d: 5,
        qi: 68,
        stones: 25,
        msg: "Warm elixir heat bloomed between you both until the furnace embers dimmed (+68 Qi).",
      },
      {
        tag: "[Immortal] Circulate the tonic safely through both your meridians",
        type: "right",
        r: 6,
        d: 0,
        qi: 62,
        stones: 30,
        fame: 5,
        msg: "Smooth dual circulation purified your dantian without backlash (+62 Qi).",
      },
      {
        tag: "[Alchemical] Bottle half the batch for sect reserves",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 35,
        stones: 65,
        msg: "Surplus elixir essence sold cleanly to passing guild merchants (+65 Stones).",
      },
    ],
  },
  {
    id: "pop_ruoxi_spar",
    title: "Rooftop Challenge at Dusk",
    subtitle: "Companion Encounter · Bai Ruoxi",
    category: "companion",
    speakerId: "ruoxi",
    condition: (s) => s.companions.some((c) => c.id === "ruoxi" && c.recruited),
    text: () =>
      "Clang! Bai Ruoxi vaults cleanly onto your courtyard roof tiles with a broad grin and two wooden sparring staves. \"Too much sitting on meditation cushions dulls your edge, Master! Ten breaths—catch!\"",
    choices: [
      {
        tag: "[Martial] Meet her full force & win cleanly by half a step",
        type: "right",
        r: 5,
        d: 1,
        qi: 44,
        stones: 45,
        fame: 7,
        msg: "Bai Ruoxi laughed breathless on the ridge tiles, eyeing you with fierce admiration.",
      },
      {
        tag: "[Dominate] Hook her staff aside & pin her lightly against the eaves",
        type: "demon",
        r: 1,
        d: 5,
        qi: 40,
        stones: 55,
        infamy: 4,
        msg: "Flushed and startled, Ruoxi muttered about demanding a rematch after dinner.",
      },
      {
        tag: "[Tactical] Drill joint vanguard counter-steps together",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 52,
        stones: 40,
        msg: "Your party vanguard coordination noticeably tightened (+52 Qi).",
      },
    ],
  },
  {
    id: "pop_qingcheng_auction",
    title: "Two Gilded Invitations",
    subtitle: "Companion Encounter · Gu Qingcheng",
    category: "companion",
    speakerId: "qingcheng",
    condition: (s) => s.companions.some((c) => c.id === "qingcheng" && c.recruited),
    text: () =>
      "Gu Qingcheng slides two black-gold auction passes across your desk, leaning forward on folded arms. \"An unappraised relic box just surfaced in the river market. Shall we bid politely—or arrange for the rival bidder to lose his purse?\"",
    choices: [
      {
        tag: "[Fated Villain] Tip off his creditors & buy the box at half price",
        type: "demon",
        r: 2,
        d: 6,
        qi: 32,
        stones: 110,
        infamy: 6,
        msg: "Gu Qingcheng clinked wine cups as you netted the treasure vault cheaply (+110 Stones).",
      },
      {
        tag: "[Immortal] Bid openly and outclass the rival with sheer sect wealth",
        type: "right",
        r: 6,
        d: 0,
        qi: 40,
        stones: 60,
        fame: 10,
        msg: "Merchants bowed deeply to Cloudpeak's dignified display (+10 Renown).",
      },
      {
        tag: "[Broker] Flip your second pass to a desperate elder for tidy profit",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 28,
        stones: 85,
        msg: "Easy commission slipped straight into your sect coffers (+85 Stones).",
      },
    ],
  },
  {
    id: "pop_linfeng_retaliation",
    title: "Whispers from Lin Feng's Faction",
    subtitle: "Flag Event · Framed the 'Chosen One'",
    category: "rival",
    condition: (s) => s.storyFlags.includes("framed_lin_feng"),
    text: () =>
      "Since Lin Feng's public disgrace, his hot-blooded cousin Lin Hao has been cornering outer disciples, claiming your evidence was forged. A Shadow Hall scout asks how to silence the rumor.",
    choices: [
      {
        tag: "[Fated Villain] Leak Lin Hao's own gambling slips to the Law Hall",
        type: "demon",
        r: 2,
        d: 8,
        qi: 36,
        stones: 95,
        infamy: 9,
        msg: "Within an hour Lin Hao was scrubbing alchemy cauldrons in tears (+95 Stones).",
      },
      {
        tag: "[Immortal Mask] Publicly pardon him in front of elders to look saintly",
        type: "right",
        r: 8,
        d: 2,
        qi: 32,
        stones: 45,
        fame: 12,
        msg: "Everyone wept at your boundless magnanimity while his faction collapsed from shame.",
      },
      {
        tag: "[Neutral] Assign extra night patrols to keep the gate quiet",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 40,
        stones: 50,
        msg: "Order returned swiftly to Cloudpeak's outer stone steps.",
      },
    ],
  },
  {
    id: "pop_linfeng_rematch",
    title: "Lin Feng's Humbled Bow",
    subtitle: "Flag Event · Merciful Restraint",
    category: "rival",
    condition: (s) => s.storyFlags.includes("spared_lin_feng"),
    text: () =>
      "Lin Feng stands silently outside your gate without shouting this time, holding a wooden box of Spirit Stones. \"I came to repay the face you spared me on the stage... and to ask how you balance sword and stillness.\"",
    choices: [
      {
        tag: "[Immortal] Offer genuine sword advice & turn a rival into an ally",
        type: "right",
        r: 8,
        d: 0,
        qi: 48,
        stones: 70,
        fame: 12,
        msg: "Lin Feng bowed ninety degrees—your righteous stature climbed across the peak.",
      },
      {
        tag: "[Fated Villain] Feed him a subtly flawed stance while smiling warmly",
        type: "demon",
        r: 2,
        d: 7,
        qi: 42,
        stones: 85,
        infamy: 6,
        msg: "He left thanking you profusely, carrying a three-month bottleneck home.",
      },
      {
        tag: "[Neutral] Accept his stone gift politely and part in peace",
        type: "neutral",
        r: 4,
        d: 1,
        qi: 35,
        stones: 80,
        msg: "A clean end to an outer-sect feud (+80 Stones).",
      },
    ],
  },
  {
    id: "pop_courtyard_tea_clash",
    title: "Two Tea Trays at One Door",
    subtitle: "Pavilion Intrigue · Crowded Courtyard",
    category: "companion",
    condition: (s) =>
      s.companions.filter((c) => c.recruited && !c.staysInDomain && c.gender === "female").length >= 2,
    text: () =>
      "You step out of meditation to find two of your recruited ladies standing three paces apart outside your threshold—both carrying porcelain tea trays, both smiling razor-thin polite smiles while waiting to see whose door you invite inside.",
    choices: [
      {
        tag: "[Immortal] Set one shared table & praise both teas graciously",
        type: "right",
        r: 6,
        d: 0,
        qi: 42,
        stones: 35,
        fame: 6,
        msg: "Neither got to gloat alone, yet both softened beneath your calm courtesy.",
      },
      {
        tag: "[Fated Villain] Drink one cup in a single gulp & tease them both",
        type: "demon",
        r: 1,
        d: 6,
        qi: 45,
        stones: 45,
        infamy: 5,
        msg: "Laughter and sharp whispers echoed down the lantern hall till midnight.",
      },
      {
        tag: "[Pragmatic] Declare today a joint Pavilion Council over snacks",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 40,
        stones: 55,
        msg: "A shared table turned rivalry into productive sect gossip (+55 Stones).",
      },
    ],
  },
  {
    id: "pop_envoy_crane",
    title: "Paper Crane from the Upper Clouds",
    subtitle: "Flag Event · Envoy's Debt",
    category: "sect",
    condition: (s) => s.storyFlags.includes("crimson_envoy_debt"),
    text: () =>
      "A vermilion paper crane folds into an unsealed dispatch beside your sleeve—sent by the Upper-Realm courier whose life you once held in your hands. A satchel of tribute stones and court rumors awaits.",
    choices: [
      {
        tag: "[Immortal] Send back calming herbs & decline political favors",
        type: "right",
        r: 7,
        d: 0,
        qi: 55,
        stones: 90,
        fame: 10,
        msg: "Your incorruptible reply earned rare quiet respect from Upper-Realm envoys.",
      },
      {
        tag: "[Fated Villain] Extract border troop routes in return for silence",
        type: "demon",
        r: 2,
        d: 7,
        qi: 50,
        stones: 145,
        infamy: 8,
        msg: "Priceless Upper-Realm shipping tariffs dropped cleanly into your pocket (+145 Stones).",
      },
      {
        tag: "[Neutral] Accept the gift pouch without writing back",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 45,
        stones: 115,
        msg: "Clean tribute collected with zero court strings attached (+115 Stones).",
      },
    ],
  },
  {
    id: "pop_mine_relic",
    title: "Glinting Vein Inside the Ore Shaft",
    subtitle: "Gathering Discovery · Mining",
    category: "wilds",
    repeatable: true,
    condition: (s) => getIdleSkillLevel(s.skillXp?.mining ?? 0) >= 2 || (s.counters?.forged ?? 0) >= 1,
    text: () =>
      "Your miners strike hollow jade three fathoms down—uncovering an ancient rusted sword-core wrapped inside crystallized Spirit Quartz!",
    choices: [
      {
        tag: "[Artisan] Refine the quartz cleanly for the Forge stockpile",
        type: "neutral",
        r: 3,
        d: 1,
        qi: 35,
        stones: 95,
        msg: "Workers hauled up gleaming Spirit Stones & crystal shards (+95 Stones).",
      },
      {
        tag: "[Immortal] Cleanse the sword-core's lingering intent & absorb its Qi",
        type: "right",
        r: 6,
        d: 0,
        qi: 85,
        stones: 35,
        fame: 5,
        msg: "A crisp wave of ancient sword Qi flooded your dantian (+85 Qi).",
      },
      {
        tag: "[Heavenly Demon] Crack the core open & siphon its raw demonic marrow",
        type: "demon",
        r: 0,
        d: 7,
        qi: 105,
        stones: 55,
        infamy: 6,
        msg: "Fierce ancient marrow surged straight into your meridians (+105 Qi).",
      },
    ],
  },
  {
    id: "pop_bamboo_fox",
    title: "Nine-Tailed Spirit Kit in the Bamboo",
    subtitle: "Gathering Discovery · Wilds",
    category: "wilds",
    repeatable: true,
    condition: (s) =>
      getIdleSkillLevel(s.skillXp?.logging ?? 0) >= 2 ||
      getIdleSkillLevel(s.skillXp?.hunting ?? 0) >= 2 ||
      s.day >= 3,
    text: () =>
      "A silver-furred spirit fox drops from the bamboo canopy holding a stolen pouch of Spirit Herbs, tilting its head suspiciously at your robes.",
    choices: [
      {
        tag: "[Immortal] Toss it a spirit fruit & follow it to a hidden dew spring",
        type: "right",
        r: 6,
        d: 0,
        qi: 75,
        stones: 45,
        fame: 5,
        msg: "The grateful fox led you to an untouched spirit moss hollow (+75 Qi).",
      },
      {
        tag: "[Hunter] Snatch its hidden stash of shiny river stones",
        type: "neutral",
        r: 2,
        d: 3,
        qi: 35,
        stones: 90,
        msg: "The kit bolted up a bamboo stalk leaving behind gleaming Spirit Stones (+90 Stones).",
      },
      {
        tag: "[Demon] Capture its illusion-pearl essence before releasing it",
        type: "demon",
        r: 0,
        d: 6,
        qi: 90,
        stones: 60,
        infamy: 5,
        msg: "Cold fox-fire condensed neatly inside your dantian (+90 Qi, +60 Stones).",
      },
    ],
  },
  {
    id: "pop_sutang_mingyue_duet",
    title: "Moonlight Pipa & Silk Ribbons",
    subtitle: "Pavilion Duet · Su Tang & Ming Yue",
    category: "companion",
    condition: (s) =>
      s.companions.some((c) => c.id === "sutang" && c.recruited) &&
      s.companions.some((c) => c.id === "mingyue" && c.recruited),
    text: () =>
      "You stroll past the lotus bridge to spot Su Tang threading autumn ribbons onto Ming Yue's jade pipa while Ming Yue whispers softly, making the younger maid blush to her ears.",
    choices: [
      {
        tag: "[Warm] Applaud their duet & request a song for all three of you",
        type: "right",
        r: 5,
        d: 0,
        qi: 55,
        stones: 35,
        fame: 4,
        msg: "Both beauties smiled warmly, playing an intoxicating midnight harmony.",
      },
      {
        tag: "[Playful] Slip beside them on the stone bench & claim both hands",
        type: "demon",
        r: 1,
        d: 5,
        qi: 60,
        stones: 45,
        msg: "Ming Yue laughed low while Su Tang hid her crimson cheeks behind your sleeve.",
      },
      {
        tag: "[Quiet] Leave a warm pot of honey wine at their rail and withdraw",
        type: "neutral",
        r: 3,
        d: 1,
        qi: 40,
        stones: 50,
        msg: "Their grateful music drifted sweetly up to your meditation window.",
      },
    ],
  },
  {
    id: "pop_merchant_caravan",
    title: "Passing Nine-Provinces Caravan",
    subtitle: "Sect Road · Trade Opportunity",
    category: "sect",
    repeatable: true,
    condition: (s) => s.realmIndex >= 1 || s.day >= 2,
    text: () =>
      "Lantern wagons bearing Jade Metropolis crests pause beneath Cloudpeak Ridge. Their caravan master offers surplus workshop stock in exchange for quick escort clearance.",
    choices: [
      {
        tag: "[Immortal] Grant free road-talisman protection & earn guild goodwill",
        type: "right",
        r: 6,
        d: 0,
        qi: 40,
        stones: 70,
        fame: 10,
        msg: "The merchant captain sang Cloudpeak's virtues all the way to Jade City (+10 Renown).",
      },
      {
        tag: "[Fated Villain] Levy a polite 'mountain fog maintenance toll'",
        type: "demon",
        r: 2,
        d: 6,
        qi: 30,
        stones: 135,
        infamy: 6,
        msg: "They paid smilingly just to pass before nightfall (+135 Stones).",
      },
      {
        tag: "[Trade] Barter sect surplus for brisk Spirit Stones",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 35,
        stones: 105,
        msg: "A crisp, mutually profitable roadside deal (+105 Stones).",
      },
    ],
  },
  {
    id: "pop_disciple_petition",
    title: "Outer Disciple's Midnight Petition",
    subtitle: "Sect Governance · Cloudpeak Hall",
    category: "sect",
    repeatable: true,
    condition: (s) => s.companions.filter((c) => c.recruited).length >= 1,
    text: () =>
      "Two exhausted outer disciples kneel outside your hall clutching conflicting herb-grove ledgers—one accuses a senior deacon of skimming morning harvests.",
    choices: [
      {
        tag: "[Immortal] Audit the ledger fairly & restore the stolen share",
        type: "right",
        r: 7,
        d: 0,
        qi: 45,
        stones: 60,
        fame: 9,
        msg: "Outer disciples cheered your swift justice across the terraces (+9 Renown).",
      },
      {
        tag: "[Fated Villain] Fine the deacon double—and keep half for your vault",
        type: "demon",
        r: 3,
        d: 6,
        qi: 35,
        stones: 125,
        infamy: 5,
        msg: "Both disciples bowed gratefully while your vault grew heavier (+125 Stones).",
      },
      {
        tag: "[Neutral] Reassign both shifts cleanly & dismiss them",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 50,
        stones: 75,
        msg: "Smooth administration kept harvests humming undisturbed.",
      },
    ],
  },
  {
    id: "pop_heavenly_comet",
    title: "Violet Comet Over Cloudpeak",
    subtitle: "Celestial Omen · Cultivation Surge",
    category: "wilds",
    repeatable: true,
    condition: (s) => s.realmIndex >= 2,
    text: () =>
      "A streak of violet starlight splits the night sky above the Scripture Tower, showering the mountain peaks in dense primordial Qi for half an incense stick!",
    choices: [
      {
        tag: "[Meditate] Absorb the falling astral mist straight into your dantian",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 140,
        stones: 40,
        msg: "Starlight Qi flooded your meridians like molten jade (+140 Qi).",
      },
      {
        tag: "[Immortal] Guide the starlight across your companions' pavilions",
        type: "right",
        r: 8,
        d: 0,
        qi: 90,
        stones: 50,
        fame: 10,
        msg: "Every companion stepped onto their veranda in awe as silver mist healed fatigue.",
      },
      {
        tag: "[Heavenly Demon] Condense the fallen comet-sparks into blood-jade",
        type: "demon",
        r: 0,
        d: 8,
        qi: 110,
        stones: 110,
        infamy: 7,
        msg: "Dense comet-shards crystallized directly in your palm (+110 Qi, +110 Stones).",
      },
    ],
  },
  {
    id: "pop_harem_tea_rivalry",
    title: "Frost & Fire Over Jasmine Tea",
    subtitle: "Inner Court · Su Qingxue & Ye Wan'er",
    category: "companion",
    repeatable: true,
    condition: (s) =>
      s.companions.some((c) => c.id === "qingxue" && c.recruited) &&
      s.companions.some((c) => c.id === "waner" && c.recruited),
    text: () =>
      "Passing the Inner Court veranda, you find Su Qingxue and Ye Wan'er seated across a jade tea-table. Frost rimes half the porcelain pot while crimson demon-fire keeps the other half boiling—both beauties arguing in hushed voices over whose pavilion you should visit tonight.",
    choices: [
      {
        tag: "[Sovereign] Sit between them, claim both teacups, and keep both by your side tonight",
        type: "demon",
        r: 2,
        d: 6,
        qi: 95,
        stones: 65,
        msg: "Qingxue's ears turned pink while Wan'er purred triumphantly against your shoulder (+95 Qi, +65 Stones).",
        setFlag: "velvet_court_truce",
      },
      {
        tag: "[Warm] Praise Qingxue's sword-grace and Wan'er's devotion equally",
        type: "right",
        r: 6,
        d: 1,
        qi: 85,
        stones: 50,
        fame: 6,
        msg: "Both ladies softened, pouring fragrant snow-lotus tea into your cup together (+85 Qi).",
      },
      {
        tag: "[Playful] Decree a midnight Dual-Qi sparring match in the hot springs",
        type: "neutral",
        r: 3,
        d: 4,
        qi: 105,
        stones: 45,
        msg: "Their rivalry melted into breathless laughter behind the steaming jade screens (+105 Qi).",
      },
    ],
  },
  {
    id: "pop_crowned_favorite_envy",
    title: "Whispers Outside the Sovereign's Bedchamber",
    subtitle: "Harem Court · Crowned Favorite Decree",
    category: "companion",
    repeatable: true,
    condition: (s) =>
      Boolean(s.favoriteCompanionId) &&
      s.companions.filter((c) => c.recruited && c.gender === "female").length >= 2,
    text: (s) => {
      const fav = s.companions.find((c) => c.id === s.favoriteCompanionId);
      const other = s.companions.find(
        (c) => c.recruited && c.gender === "female" && c.id !== s.favoriteCompanionId
      );
      return `${other?.name ?? "One of your consorts"} intercepts you beneath the plum-blossom arch with a sultry, jealous pout—holding a jar of spiced peach wine to rival the privileges you bestowed upon your Crowned Favorite, ${fav?.name ?? "your First Consort"}.`;
    },
    choices: [
      {
        tag: "[Indulgent] Pull her behind the silk screen for a stolen kiss before returning to court",
        type: "demon",
        r: 1,
        d: 6,
        qi: 100,
        stones: 60,
        msg: "Her jealous pout melted into a breathless sigh against your collar (+100 Qi, +60 Stones).",
      },
      {
        tag: "[Harmonious] Invite her to join you and your Crowned Favorite under the lanterns",
        type: "right",
        r: 6,
        d: 2,
        qi: 90,
        stones: 70,
        fame: 6,
        msg: "The evening banquet turned warm and intoxicating as sisterly harmony returned (+90 Qi, +70 Stones).",
      },
      {
        tag: "[Regal] Bestow a carved jade hairpin upon her as a token of your favor",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 75,
        stones: 80,
        msg: "She touched the hairpin to her lips with a devoted bow (+75 Qi, +80 Stones).",
      },
    ],
  },
  {
    id: "pop_linyue_alchemy_steam",
    title: "Fragrant Steam in the Pill Hall",
    subtitle: "Midnight Visit · Lin Yue",
    category: "companion",
    speakerId: "linyue",
    repeatable: true,
    condition: (s) => s.companions.some((c) => c.id === "linyue" && c.recruited),
    text: () =>
      "Lin Yue sends a paper-crane talisman tapping against your window at midnight: 'The Nine-Turn Velvet Elixir is condensing! Come quickly—the cauldron steam is making my robes cling and my meridians tingle!'",
    choices: [
      {
        tag: "[Intimate] Steady her hands from behind & absorb the rose-gold elixir mist together",
        type: "demon",
        r: 2,
        d: 5,
        qi: 115,
        stones: 50,
        msg: "Lin Yue leaned back against your chest, cheeks flushed crimson as warm Qi surged (+115 Qi).",
      },
      {
        tag: "[Immortal] Channel calm Wood-element Qi into the tripod for a flawless batch",
        type: "right",
        r: 7,
        d: 0,
        qi: 95,
        stones: 75,
        fame: 5,
        msg: "Three extra spirit pills condensed with a chime of golden light (+95 Qi, +75 Stones).",
      },
      {
        tag: "[Merchant] Bottle the surplus fragrant露 for the Qingyun luxury auction",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 60,
        stones: 130,
        msg: "Noble matrons paid handsomely for Cloudpeak's fragrant dew (+130 Stones).",
      },
    ],
  },
  {
    id: "pop_shenlian_moon_hotspring",
    title: "Silk Veil by the Steaming Spring",
    subtitle: "Private Invitation · Shen Lian",
    category: "companion",
    speakerId: "shenlian",
    repeatable: true,
    condition: (s) => s.companions.some((c) => c.id === "shenlian" && c.recruited),
    text: () =>
      "A single crimson lotus petal rests on your desk, perfumed with Shen Lian's unmistakable sandalwood scent: 'The upper jade spring is empty tonight, my Lord. Leave your guards at the gate.'",
    choices: [
      {
        tag: "[Passion] Step into the steaming mist & draw her against your chest",
        type: "demon",
        r: 1,
        d: 7,
        qi: 125,
        stones: 55,
        msg: "Waterripples and whispered vows echoed beneath the silver pines until dawn (+125 Qi).",
      },
      {
        tag: "[Refined] Listen to her zither beside the warm stone pool & circulate Dual Qi",
        type: "right",
        r: 6,
        d: 1,
        qi: 110,
        stones: 65,
        fame: 6,
        msg: "Her music harmonized effortlessly with your dantian (+110 Qi, +65 Stones).",
      },
      {
        tag: "[Spycraft] Review her secret ledger of Nine-Provinces noble secrets over wine",
        type: "neutral",
        r: 3,
        d: 4,
        qi: 70,
        stones: 140,
        msg: "Her whispered intelligence yielded immediate tribute from three merchant houses (+140 Stones).",
      },
    ],
  },
  {
    id: "pop_ancient_stele_rubbing",
    title: "Moss-Veiled Stele of the First Patriarch",
    subtitle: "Nine Provinces Lore · Cloudpeak Cliff",
    category: "wilds",
    repeatable: true,
    condition: (s) => (s.buildings.scripture_tower ?? 0) >= 1 || s.realmIndex >= 1,
    text: () =>
      "While clearing ivy behind the Scripture Tower, disciples uncover a cracked basalt stele carved eight hundred years ago by Cloudpeak's founding Sovereign—recording how the Nine Provinces were sundered during the Blood-Moon War.",
    choices: [
      {
        tag: "[Scholar] Transcribe the ancient Dao-script into the Sect Archive",
        type: "right",
        r: 7,
        d: 0,
        qi: 105,
        stones: 65,
        fame: 8,
        msg: "Ancient breath-cadences illuminated your Scripture Tower (+105 Qi, +8 Renown).",
      },
      {
        tag: "[Sovereign] Extract the hidden conqueror's seal embedded beneath the stone",
        type: "demon",
        r: 1,
        d: 7,
        qi: 95,
        stones: 120,
        infamy: 6,
        msg: "The First Patriarch's secret war-seal resonated with your ambition (+95 Qi, +120 Stones).",
      },
      {
        tag: "[Artisan] Sell ink rubbings of the calligraphy to Grand Sky Library scholars",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 65,
        stones: 135,
        msg: "Imperial chroniclers paid generously for authentic Cloudpeak rubbings (+135 Stones).",
      },
    ],
  },
  {
    id: "pop_ruoxi_midnight_spar",
    title: "Steel Sparks Beneath the Full Moon",
    subtitle: "Midnight Arena · Bai Ruoxi",
    category: "companion",
    speakerId: "ruoxi",
    repeatable: true,
    condition: (s) => s.companions.some((c) => c.id === "ruoxi" && c.recruited),
    text: () =>
      "You hear the rhythmic whistle of a heavy glaive from the Martial Arena after midnight. Bai Ruoxi practices alone in a sleeveless martial vest, her skin glistening with sweat under the silver moon—waiting to see if you'll step into the ring.",
    choices: [
      {
        tag: "[Dominant] Pin her glaive in three moves & claim a breathless victory kiss",
        type: "demon",
        r: 1,
        d: 7,
        qi: 120,
        stones: 55,
        msg: "Pinned against the arena pillar, Ruoxi tilted her chin up with a fierce, surrendered blush (+120 Qi, +55 Stones).",
      },
      {
        tag: "[Martial] Exchange a hundred full-force stances to temper both your foundations",
        type: "right",
        r: 7,
        d: 0,
        qi: 135,
        stones: 50,
        fame: 7,
        msg: "Resonant shockwaves cleared every bottleneck in your martial meridians (+135 Qi).",
      },
      {
        tag: "[Tender] Toss her a jar of northern ice-wine & massage her sore shoulders",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 95,
        stones: 70,
        msg: "The proud northern warrior melted under your hands with a soft sigh (+95 Qi, +70 Stones).",
      },
    ],
  },
  {
    id: "pop_qingcheng_caravan_bet",
    title: "Velvet Ledger in the Candlelit Study",
    subtitle: "Treasury Intrigue · Mu Qingcheng",
    category: "companion",
    speakerId: "qingcheng",
    repeatable: true,
    condition: (s) => s.companions.some((c) => c.id === "qingcheng" && c.recruited),
    text: () =>
      "Mu Qingcheng perches on the edge of your mahogany desk after hours, tapping a gilded abacus against your knee: 'I cornered three spirit-silk futures in Jade Harbor today, Sovereign. Guess the profit margin and I'll let you name my reward tonight~'",
    choices: [
      {
        tag: "[Intimate] Sweep the ledgers aside & pull her onto your lap",
        type: "demon",
        r: 1,
        d: 7,
        qi: 115,
        stones: 110,
        msg: "Her golden abacus clattered to the rug as she wrapped her arms around your neck (+115 Qi, +110 Stones).",
      },
      {
        tag: "[Sovereign] Reinvest half into Cloudpeak's Spirit Vein & reward her with a jade seal",
        type: "right",
        r: 6,
        d: 1,
        qi: 90,
        stones: 145,
        fame: 7,
        msg: "Qingcheng beamed with pride at your long-sighted statecraft (+90 Qi, +145 Stones).",
      },
      {
        tag: "[Shrewd] Liquidate the entire futures position for immediate Spirit Stones",
        type: "neutral",
        r: 2,
        d: 3,
        qi: 60,
        stones: 185,
        msg: "Silver chests rolled through the Mountain Gate before sunrise (+185 Stones).",
      },
    ],
  },
  {
    id: "pop_pavilion_lantern_banquet",
    title: "Mooncake & Lotus Wine on the Lake",
    subtitle: "Seasonal Festival · Crimson-Jade Pavilion",
    category: "companion",
    repeatable: true,
    condition: (s) => s.companions.filter((c) => c.recruited && c.gender === "female").length >= 3,
    text: () =>
      "Your inner-court ladies have moored a painted dragon-boat in the center of the Spirit Lotus Pond, hanging red silk lanterns from the eaves and calling for you to join their moonlit banquet.",
    choices: [
      {
        tag: "[Emperor] Recline among silk cushions while each consort offers you a cup lip-to-lip",
        type: "demon",
        r: 2,
        d: 8,
        qi: 145,
        stones: 75,
        setFlag: "velvet_court_truce",
        msg: "Sweet wine, soft laughter, and fluttering silk sleeves turned the pond into an immortal paradise (+145 Qi).",
      },
      {
        tag: "[Harmonious] Compose a poem honoring each maiden's grace beneath the silver moon",
        type: "right",
        r: 8,
        d: 0,
        qi: 125,
        stones: 85,
        fame: 10,
        setFlag: "velvet_court_truce",
        msg: "Every lady treasured your verse in her private chamber (+125 Qi, +85 Stones, +10 Renown).",
      },
      {
        tag: "[Playful] Release a hundred glowing wish-lanterns across the water together",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 115,
        stones: 90,
        msg: "Golden lantern reflections danced across the water until dawn (+115 Qi, +90 Stones).",
      },
    ],
  },
  {
    id: "pop_domain_maiden_tribute",
    title: "Perfumed Palanquin from a Vassal Realm",
    subtitle: "Domain Sovereign · Cross-Realm Envoy",
    category: "companion",
    repeatable: true,
    condition: (s) => Object.keys(s.realmStatus ?? {}).length >= 1,
    text: (s) => {
      const maiden = s.companions.find((c) => c.staysInDomain && c.recruited);
      return `${maiden?.name ?? "One of your allied Domain Rulers"} dispatches a gilded palanquin bearing tribute chests and a private jade voice-slip that plays only when pressed against your ear: 'My realm is peaceful, yet my throne feels cold without your shadow...'`;
    },
    choices: [
      {
        tag: "[Sovereign] Send back a warm Qi-imprinted talisman promising a private visit tonight",
        type: "demon",
        r: 2,
        d: 6,
        qi: 120,
        stones: 130,
        msg: "Her delighted reply arrived within the hour alongside an extra chest of stones (+120 Qi, +130 Stones).",
      },
      {
        tag: "[Righteous] Bestow Cloudpeak protective wards upon her border garrisons",
        type: "right",
        r: 8,
        d: 0,
        qi: 105,
        stones: 115,
        fame: 10,
        msg: "Allied realms praised your unwavering covenant (+105 Qi, +115 Stones, +10 Renown).",
      },
      {
        tag: "[Treasury] Deposit the realm tribute directly into the Spirit Vein array",
        type: "neutral",
        r: 3,
        d: 2,
        qi: 85,
        stones: 165,
        msg: "Vassal tribute enriched your mountain coffers (+85 Qi, +165 Stones).",
      },
    ],
  },
  {
    id: "pop_spirit_beast_tide_warning",
    title: "Howls Along the Crimson Gorge Border",
    subtitle: "Frontier Defense · Cloudpeak Watch",
    category: "wilds",
    repeatable: true,
    condition: (s) => s.realmIndex >= 1,
    text: () =>
      "Watchtower bells chime at dusk—a migrating pack of Iron-Back Spirit Wolves is fleeing a deeper mountain tremor and pressing against Cloudpeak's outer timber palisades.",
    choices: [
      {
        tag: "[Vanguard] Lead your party out the gate to cull the alpha & harvest cores",
        type: "right",
        r: 8,
        d: 0,
        qi: 100,
        stones: 95,
        fame: 9,
        msg: "Your swift strike scattered the pack and secured prime beast cores (+100 Qi, +95 Stones).",
      },
      {
        tag: "[Heavenly Demon] Unleash a Blood-Siphon formation to devour the pack's vitality",
        type: "demon",
        r: 0,
        d: 9,
        qi: 150,
        stones: 70,
        infamy: 8,
        msg: "Crimson mist funneled straight into your dantian as the pack fled in terror (+150 Qi).",
      },
      {
        tag: "[Tactical] Funnel the stampede toward a rival clan's illegal mining camp",
        type: "neutral",
        r: 1,
        d: 6,
        qi: 80,
        stones: 135,
        msg: "The wolves wrecked the rival camp while your disciples salvaged the ore (+135 Stones).",
      },
    ],
  },
  {
    id: "pop_sword_washing_assembly",
    title: "Envoys of the Sword-Washing Assembly",
    subtitle: "Nine Provinces Summit · Grand Gate",
    category: "sect",
    repeatable: true,
    condition: (s) => s.realmIndex >= 3,
    text: () =>
      "Young sword-prodigies from three neighboring valleys arrive at your Grand Mountain Gate to witness Cloudpeak's rising prestige and request pointers from your inner pavilion.",
    choices: [
      {
        tag: "[Immortal] Demonstrate a single transcendent sword-intent wave that leaves them enlightened",
        type: "right",
        r: 10,
        d: 0,
        qi: 130,
        stones: 90,
        fame: 14,
        msg: "The visiting prodigies bowed to the ground and left generous gifts (+130 Qi, +14 Renown).",
      },
      {
        tag: "[Fated Villain] Crush their lead champion in one breath & demand his sect's manuals",
        type: "demon",
        r: 1,
        d: 10,
        qi: 120,
        stones: 155,
        infamy: 12,
        msg: "None dared lift their eyes as they surrendered their wagered treasures (+155 Stones).",
      },
      {
        tag: "[Host] Charge admission to the Martial Arena gallery & sell Cloudpeak talismans",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 85,
        stones: 170,
        msg: "Your workshop sold out of talismans in a single afternoon (+170 Stones).",
      },
    ],
  },
];

export const REALM_UNLOCK_ROADMAP: {
  realmIndex: number;
  title: string;
  unlocks: string;
}[] = [
  {
    realmIndex: 1,
    title: "Qi Condensation I",
    unlocks: "Azure Sword & Nine-Nether Techniques · Ye Wan'er & Su Qingxue Gate Arrivals · Crimson Marshal Wardrobe",
  },
  {
    realmIndex: 2,
    title: "Qi Condensation II",
    unlocks: "Companion Mentoring (Train/Corrupt) · Secret Grove Raids · Traveling Comet Events",
  },
  {
    realmIndex: 3,
    title: "Qi Condensation III",
    unlocks: "Myriad Illusion Sovereign Mask · Crimson Lotus Gorge Campaign · Tier 3 Gathering Nodes",
  },
  {
    realmIndex: 4,
    title: "Foundation Establishment",
    unlocks: "Taiyi Dual-Harmony Method · Nine-Heavens Imperial Wardrobe · Tier 3–4 Forge & Scrolls",
  },
  {
    realmIndex: 5,
    title: "Golden Core",
    unlocks: "Frostveil & Ashen Wastes Campaigns · Dragon Scale / Starsteel Mastery",
  },
  {
    realmIndex: 6,
    title: "Nascent Soul",
    unlocks: "Sovereign Title Evolution · Velvet Abyss & Upper Citadel Domains",
  },
  {
    realmIndex: 7,
    title: "Soul Transformation",
    unlocks: "Samsara Reincarnation Cycle (Dao Marks Prestige) · Void Essence Gathering",
  },
];

/** Current progress for one objective type (shared by main beats and their extra conditions). */
export function storyObjectiveProgress(
  type: MainStoryBeatDef["objectiveType"],
  targetId: string | undefined,
  state: GameState,
  playerPower: number
): number {
  const counters = state.counters ?? {
    meditates: 0,
    forged: 0,
    scribed: 0,
    brewed: 0,
    harvested: 0,
    chats: 0,
    groves: 0,
  };
  switch (type) {
    case "meditates":
      return counters.meditates;
    case "harvested":
      return counters.harvested;
    case "forged":
      return Math.max(counters.forged, (state.inventoryGear ?? []).length);
    case "scribed":
      return counters.scribed;
    case "brewed":
      return counters.brewed;
    case "chats":
      return counters.chats;
    case "groves":
      return counters.groves;
    case "realm":
      return state.realmIndex;
    case "power":
      return playerPower;
    case "building":
      return targetId ? state.buildings[targetId] ?? 0 : 0;
    case "recruited":
      return state.companions.filter((c) => c.recruited && !c.staysInDomain).length;
    case "conquered":
      return Object.keys(state.realmStatus ?? {}).length;
    case "gather_level":
      return Math.max(
        getIdleSkillLevel(state.skillXp?.mining ?? 0),
        getIdleSkillLevel(state.skillXp?.logging ?? 0),
        getIdleSkillLevel(state.skillXp?.hunting ?? 0)
      );
    case "affection":
      return state.companions.filter((c) => c.recruited).reduce((max, c) => Math.max(max, c.affection), 0);
    case "layer":
      return state.realmIndex * 9 + layerOf(state.realmIndex, state.qi);
    case "acupoints":
      return state.cultivation?.acupoints.length ?? 0;
    case "life_total":
      return Object.values(state.skillXp ?? {}).reduce((sum, xp) => sum + levelForXp(xp ?? 0), 0);
    case "heart_demons":
      return state.cultivation?.heartDemonsPassed.length ?? 0;
    case "bond":
      return state.companions.find((c) => c.id === targetId)?.affection ?? 0;
    case "flag":
      return targetId && state.storyFlags.includes(targetId) ? 1 : 0;
  }
  return 0;
}

export function evaluateStoryObjective(
  beat: MainStoryBeatDef,
  state: GameState,
  playerPower: number
): { current: number; target: number; met: boolean } {
  const current = storyObjectiveProgress(beat.objectiveType, beat.targetId, state, playerPower);
  const extraMet = (beat.also ?? []).every(
    (c) => storyObjectiveProgress(c.objectiveType, c.targetId, state, playerPower) >= c.target
  );
  return {
    current: Math.min(beat.target, current),
    target: beat.target,
    met: current >= beat.target && extraMet,
  };
}

export function pickEligibleDispatch(state: GameState): StoryDispatchEvent | null {
  const seen = new Set(state.seenDispatchIds ?? []);
  const pendingDefIds = new Set(
    (state.pendingDispatches ?? []).map((d) => d.defId)
  );

  // Prefer unseen eligible events first
  const unseen = DISPATCH_TEMPLATES.filter(
    (t) => !seen.has(t.id) && !pendingDefIds.has(t.id) && t.condition(state)
  );
  const pool =
    unseen.length > 0
      ? unseen
      : DISPATCH_TEMPLATES.filter(
          (t) => t.repeatable && !pendingDefIds.has(t.id) && t.condition(state)
        );

  if (pool.length === 0) return null;
  const chosen = pool[Math.floor(Math.random() * pool.length)];

  return {
    id: `disp_${chosen.id}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    defId: chosen.id,
    title: chosen.title,
    subtitle: chosen.subtitle,
    category: chosen.category,
    speakerId: chosen.speakerId,
    text: chosen.text(state),
    choices: chosen.choices,
    triggeredAt: Date.now(),
  };
}

export interface ActiveBondCommission {
  companionId: string;
  companionName: string;
  portraitUrl: string;
  questTitle: string;
  stepTitle: string;
  stepPrompt: string;
  stageNum: number;
  totalStages: number;
  canComplete: boolean;
  rewardText: string;
  category: "forge" | "scrolls" | "alchemy" | "other";
}

const HALL_DISPLAY_NAMES: Record<string, string> = {
  spirit_vein: "Spirit Vein Pavilion",
  herb_terrace: "Mystic Herb Terrace",
  alchemy_hall: "Nine-Tripod Alchemy Hall",
  scripture_tower: "Scripture & Technique Tower",
  martial_arena: "Celestial Martial Arena",
  jade_pavilion: "Crimson-Jade Inner Pavilion",
  shadow_hall: "Shadow Intelligence Hall",
  grand_gate: "Grand Sect Mountain Gate",
  artifact_forge: "Celestial Artifact Forge",
  talisman_pavilion: "Scribe & Talisman Workshop",
};

/**
 * Returns the full 5-Chapter Personal Story Progression Questline for any companion.
 * Chapters cover:
 *   I. Arrival & First Footing at Ruined Cloudpeak
 *   II. Duty & Stewardship in the Restored Halls (Unlocks First Kiss readiness at 5♥)
 *   III. Courtyard Bonds, Friends & Rivals (Unlocks Bedchamber Tryst readiness at 7♥)
 *   IV. Shadows of the Past & Personal Crisis (Unlocks Formal Elevation at 8♥)
 *   V. Red-Thread Sovereign Covenant
 */
export function getCompanionBondQuest(
  companion: Companion,
  state?: GameState
): CompanionBondQuestDef {
  // Authored personal quest from the companion's story pack comes first.
  const packQuest = getCompanionPack(companion.id)?.bondQuest;
  if (packQuest && packQuest.steps.length > 0) return packQuest;
  const baseDef = COMPANION_BOND_QUESTS.find((q) => q.companionId === companion.id);
  const isMale = companion.gender === "male";
  const fav = companion.favoriteThings?.[0] ?? "spirit tea";
  const peeve = companion.petPeeves?.[0] ?? "arrogant sect elders";
  const quirk =
    companion.spicyQuirk ??
    (isMale
      ? "He grips his hilt with steady martial resolve."
      : "Her lashes tremble softly whenever you step within arm's reach.");

  // Resolve named ally & rival from roster for Chapter III (Courtyard Bonds & Friction)
  const allyComp = state?.companions.find((c) => companion.likes.includes(c.id));
  const rivalComp = state?.companions.find((c) => companion.dislikes.includes(c.id));
  const allyName = allyComp?.name ?? "Lin Yue";
  const rivalName = rivalComp?.name ?? "Ye Wan'er";

  // Check assigned hall if any
  const assignedHallEntry = Object.entries(state?.buildingMasters ?? {}).find(
    ([, m]) => m?.companionId === companion.id
  );
  const assignedHallName = assignedHallEntry?.[0]
    ? HALL_DISPLAY_NAMES[assignedHallEntry[0]] ?? "Sect Pavilion"
    : companion.combatRole === "Vanguard"
    ? "Celestial Martial Arena"
    : companion.combatRole === "Tactician"
    ? "Scripture & Shadow Halls"
    : "Mystic Herb & Alchemy Terraces";

  if (baseDef) {
    // Normalize existing 3 bespoke steps to slow-burn stat gains and append Chapters IV & V
    // so every bespoke companion also has a complete 5-stage saga!
    const tunedBaseSteps: CompanionBondStepDef[] = baseDef.steps.map((s, idx) => ({
      ...s,
      chapterTheme: idx === 0 ? "arrival" : idx === 1 ? "duty" : "crisis",
      reqAffection: idx === 0 ? 20 : idx === 1 ? 34 : 60,
      reqTrust: idx === 0 ? 18 : idx === 1 ? 26 : 48,
      affGain: idx === 0 ? 4 : idx === 1 ? 5 : 6,
      trustGain: idx === 0 ? 4 : idx === 1 ? 4 : 5,
      aweGain: idx === 0 ? 2 : idx === 1 ? 3 : 4,
    }));

    const step3Courtyard: CompanionBondStepDef = {
      id: `${companion.id}_q_courtyard`,
      title: `III. Courtyard Friction & ${allyName}'s Counsel`,
      chapterTheme: "courtyard",
      storyPrompt: `${companion.name} is finding ${isMale ? "his" : "her"} footing among the other disciples—warming to ${allyName} while clashing with ${rivalName}'s habits. Share 80 Spirit Stones and 2 Spirit Grass over an evening courtyard mediation so ${companion.name} truly feels at home in Cloudpeak.`,
      completionReply: isMale
        ? `*${companion.name} clinks his cup against yours after settling the dispute with ${rivalName}.* "A sect where brothers and sisters actually watch each other's backs... You've built more than stone halls here, Sovereign."`
        : `*${companion.name} exhales softly as the courtyard lanterns glow, leaning closer to your sleeve.* *${quirk}* "Between ${allyName}'s kindness and your steady hand over ${rivalName}, this mountain finally feels like my real home."`,
      innerThought: isMale
        ? "No matter how many experts gather under Cloudpeak, his word holds us together."
        : "He didn't just give me a roof—he gave me a place beside his heart.",
      reqAffection: 46,
      reqTrust: 36,
      reqStones: 80,
      reqHerbs: { grass: 2 },
      rewardInsight: 1,
      rewardStones: 135,
      affGain: 5,
      trustGain: 5,
      aweGain: 3,
    };

    const step5Covenant: CompanionBondStepDef = {
      id: `${companion.id}_q_covenant`,
      title: isMale
        ? "V. Eternal Banner of the Risen Peak"
        : "V. Red-Thread Covenant Under Ten-Thousand Lanterns",
      chapterTheme: "covenant",
      storyPrompt: isMale
        ? `At 74+ Brotherhood and 62+ Trust, forge a final blood-and-spirit oath with ${companion.name} (160 Spirit Stones & 1 Spirit Qi Pill) as Cloudpeak's halls stand fully restored.`
        : `At 74+ Affection and 62+ Trust, bring 160 Spirit Stones and 1 Velvet Lotus Incense (or Spirit Qi Pill) to seal your Red-Thread Covenant with ${companion.name} beneath the restored eaves of Cloudpeak.`,
      completionReply: isMale
        ? `*${companion.name} kneels on one knee before the risen sect banner, blade across his palms.* "When I first walked through your ruined gate, I only hoped for a fair fight. Now my life, my blade, and my name belong to Cloudpeak forever!"`
        : `*${companion.name} presses her palm over your heart as lantern light dances across her eyes.* *${quirk}* "From the day I stepped into your mossy ruins to tonight beneath these golden eaves—every step of my Dao led me into your arms, my Sovereign."`,
      innerThought: isMale
        ? "Through ten thousand tribulations, this brotherhood is unbreakable."
        : "Body, meridian, and soul—I am his across every lifetime.",
      reqAffection: 74,
      reqTrust: 62,
      reqStones: 160,
      reqPills: 1,
      rewardInsight: 2,
      rewardStones: 280,
      affGain: 6,
      trustGain: 6,
      aweGain: 5,
      setFlag: `covenant_${companion.id}_complete`,
    };

    return {
      ...baseDef,
      steps: [
        tunedBaseSteps[0],
        tunedBaseSteps[1],
        step3Courtyard,
        {
          ...tunedBaseSteps[2],
          title: tunedBaseSteps[2].title.replace(/^III\./, "IV."),
        },
        step5Covenant,
      ],
    };
  }

  // Dynamic 5-Stage Personal Saga for all other companions in the 46-character roster
  const steps: CompanionBondStepDef[] = [
    {
      id: `${companion.id}_s1_arrival`,
      title: `I. Footsteps in the Ruined Courtyard`,
      chapterTheme: "arrival",
      storyPrompt: `${companion.name} (${companion.title}) has only recently settled into Cloudpeak's recovering quarters. Prepare ${isMale ? "his" : "her"} residence with 50 Spirit Stones and 2 Spirit Grass so ${isMale ? "he" : "she"} knows your sect honors its own.`,
      completionReply: isMale
        ? `*${companion.name} surveys the repaired timber and fresh spirit mats with a slow nod.* "Most patriarchs treat newcomers like expendable pawns. You actually care how your vanguard lives, Brother."`
        : `*${companion.name} runs her fingers along the freshly swept lattice window, a soft warmth softening her gaze.* *${quirk}* "I expected a cold, crumbling ruin when I arrived... Thank you for making a place for me beside you, Sovereign."`,
      innerThought: isMale
        ? "This Sovereign leads with action, not empty bragging."
        : "Perhaps coming to Cloudpeak was the luckiest turn of my fate.",
      reqAffection: 20,
      reqTrust: 18,
      reqStones: 50,
      reqHerbs: { grass: 2 },
      rewardInsight: 1,
      rewardStones: 80,
      affGain: 4,
      trustGain: 4,
      aweGain: 2,
    },
    {
      id: `${companion.id}_s2_duty`,
      title: `II. Stewardship of the ${assignedHallName}`,
      chapterTheme: "duty",
      storyPrompt: `As ${companion.sectRole}, ${companion.name} is working late to restore the ${assignedHallName}. Deliver 1 Spirit Qi Pill and 75 Spirit Stones to support ${isMale ? "his" : "her"} hall duties and prove your trust.`,
      completionReply: isMale
        ? `*${companion.name} catches the elixir vial and grins.* "With your backing, the ${assignedHallName} is running twice as fast. Say the word and I'll push our output even higher!"`
        : `*${companion.name} accepts the warm elixir as lantern light flickers across the ${assignedHallName}.* *${quirk}* "Working under your banner doesn't feel like a chore when you come check on me yourself..."`,
      innerThought: isMale
        ? "Serving a leader who notices hard work makes every drop of sweat worthwhile."
        : "Whenever he visits my hall, my heart beats faster than my Qi.",
      reqAffection: 34,
      reqTrust: 26,
      reqStones: 75,
      reqPills: 1,
      rewardInsight: 1,
      rewardStones: 115,
      affGain: 5,
      trustGain: 4,
      aweGain: 3,
    },
    {
      id: `${companion.id}_s3_courtyard`,
      title: `III. Between ${allyName} & ${rivalName}`,
      chapterTheme: "courtyard",
      storyPrompt: `Living inside the sect means navigating other strong personalities: ${companion.name} enjoys sharing ${fav} with ${allyName}, but bristles at ${rivalName} and ${peeve}. Bring 1 Jade Lotus and 95 Spirit Stones to host a private reconciliation tea.`,
      completionReply: isMale
        ? `*${companion.name} laughs after clearing the air.* "You know how to keep a courtyard of proud cultivators from drawing blades on each other. Even ${rivalName} had to respect your judgment!"`
        : `*${companion.name} sips her ${fav} beside you, her fingers brushing your wrist beneath the table.* "I don't mind ${rivalName}'s temper anymore—so long as you keep saving your warmest smile for me."`,
      innerThought: isMale
        ? "He commands both strength and wisdom."
        : "I'm not just a guest in his sect anymore; I want to be the one closest to him.",
      reqAffection: 46,
      reqTrust: 36,
      reqStones: 95,
      reqHerbs: { lotus: 1 },
      rewardInsight: 1,
      rewardStones: 145,
      affGain: 5,
      trustGain: 5,
      aweGain: 3,
    },
    {
      id: `${companion.id}_s4_crisis`,
      title: `IV. Severing Shadows of the Past`,
      chapterTheme: "crisis",
      storyPrompt: `Old troubles from ${companion.name}'s past (${companion.backstory ? companion.backstory.slice(0, 90) + "..." : companion.bio.slice(0, 90) + "..."}) resurface at the mountain gate. Stand with ${isMale ? "him" : "her"} at 300+ Party Power and provide 125 Spirit Stones to settle the score permanently.`,
      completionReply: isMale
        ? `*${companion.name} sheathes his weapon as the last remnants of his old grievance scatter into the mountain mist.* "For years I carried that weight alone. Today, you helped me bury it for good, Brother!"`
        : `*${companion.name} steps straight into your embrace, hiding her flushed face against your collar as the crisis passes.* *${quirk}* "No one has ever protected me like that without demanding a price... My heart is yours, Sovereign."`,
      innerThought: isMale
        ? "My past is dead; my future belongs to Cloudpeak's Sovereign."
        : "Every wall around my heart just crumbled completely.",
      reqAffection: 60,
      reqTrust: 48,
      reqPower: 300,
      reqStones: 125,
      rewardInsight: 2,
      rewardStones: 200,
      affGain: 6,
      trustGain: 5,
      aweGain: 4,
      setFlag: `bond_${companion.id}_complete`,
    },
    {
      id: `${companion.id}_s5_covenant`,
      title: isMale
        ? `V. Sworn Pillar of Cloudpeak`
        : `V. Red-Thread Vow Behind Crimson Silk`,
      chapterTheme: "covenant",
      storyPrompt: isMale
        ? `At 74+ Brotherhood and 62+ Trust, bring 160 Spirit Stones and 1 Blood Orchid to toast ${companion.name}'s unbreakable place at the summit of your restored sect.`
        : `At 74+ Affection and 62+ Trust, bring 160 Spirit Stones and 1 Blood Orchid to seal an intimate, lifelong vow with ${companion.name} in the Crimson-Jade Pavilion.`,
      completionReply: isMale
        ? `*${companion.name} drains the crimson spirit wine and clasps your forearm with fierce pride.* "Let the Nine Heavens send whatever tribulations they dare—we'll break them together!"`
        : `*${companion.name} tilts her chin up for a slow, breathless kiss beneath the crimson silk lanterns.* *${quirk}* "You rebuilt this sect from ruins, and you rebuilt my life along with it. Keep me beside you forever, my Lord."`,
      innerThought: isMale
        ? "One banner, one brotherhood, for ten thousand years."
        : "Nothing in the three thousand worlds could part me from him now.",
      reqAffection: 74,
      reqTrust: 62,
      reqStones: 160,
      reqHerbs: { orchid: 1 },
      rewardInsight: 2,
      rewardStones: 280,
      affGain: 6,
      trustGain: 6,
      aweGain: 5,
      setFlag: `covenant_${companion.id}_complete`,
    },
  ];

  return {
    companionId: companion.id,
    title: `Chronicle of the ${companion.title}`,
    subtitle: `${companion.sectRole} · 5-Chapter Personal Saga`,
    steps,
  };
}

export function getActiveBondCommissions(
  state: GameState,
  playerPower: number
): ActiveBondCommission[] {
  const forgedCount = Math.max(
    state.counters?.forged ?? 0,
    state.inventoryGear?.length ?? 0
  );
  const results: ActiveBondCommission[] = [];

  for (const comp of state.companions) {
    if (!comp.recruited || comp.staysInDomain) continue;
    const q = getCompanionBondQuest(comp, state);
    const stage = state.companionQuests?.[comp.id] ?? 0;
    if (stage >= q.steps.length) continue;
    const step = q.steps[stage];
    if (!step) continue;

    let met = comp.affection >= step.reqAffection;
    if (step.reqTrust !== undefined && comp.trust < step.reqTrust) met = false;
    if (step.reqStones && state.stones < step.reqStones) met = false;
    if (step.reqPower && playerPower < step.reqPower) met = false;
    if (step.reqPills && (state.pills.qiPill ?? 0) < step.reqPills) met = false;
    if (step.reqIncense && (state.pills.lotusIncense ?? 0) < step.reqIncense)
      met = false;
    if (step.reqForgedCount && forgedCount < step.reqForgedCount) met = false;

    if (step.reqHerbs) {
      for (const [k, amt] of Object.entries(step.reqHerbs) as [
        keyof GameState["herbs"],
        number
      ][]) {
        if ((state.herbs[k] ?? 0) < amt) met = false;
      }
    }
    if (step.reqResources) {
      for (const [k, amt] of Object.entries(step.reqResources) as [
        keyof GameState["resources"],
        number
      ][]) {
        if ((state.resources?.[k] ?? 0) < amt) met = false;
      }
    }
    if (step.reqScrolls) {
      for (const [k, amt] of Object.entries(step.reqScrolls) as [
        keyof GameState["scrolls"],
        number
      ][]) {
        if ((state.scrolls?.[k] ?? 0) < amt) met = false;
      }
    }

    let category: ActiveBondCommission["category"] = "other";
    if (step.reqScrolls) {
      category = "scrolls";
    } else if (step.reqForgedCount || step.reqResources) {
      category = "forge";
    } else if (step.reqPills || step.reqIncense || step.reqHerbs) {
      category = "alchemy";
    }

    results.push({
      companionId: comp.id,
      companionName: comp.name,
      portraitUrl: comp.portraitUrl,
      questTitle: q.title,
      stepTitle: step.title,
      stepPrompt: step.storyPrompt,
      stageNum: stage + 1,
      totalStages: q.steps.length,
      canComplete: met,
      rewardText: `+${step.rewardInsight} Dao Insight · +${step.rewardStones} Stones · +${step.affGain} Aff · +${step.trustGain} Trust`,
      category,
    });
  }

  return results;
}

