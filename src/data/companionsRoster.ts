import {
  AlignmentType,
  Companion,
  DialogueOption,
  GatheringBeat,
  GatheringOccasion,
  GatheringTurn,
  SectPulseEvent,
} from "../types/game";

const IMG = {
  // 6 Early Sect Arrivals (Unified 3:4 Gufeng Ink-Brush & Watercolor Style)
  qingxue: "/src/assets/images/char_qingxue_base_1794906492930.webp",
  waner: "/src/assets/images/char_waner_base_1794906402409.webp",
  shenlian: "/src/assets/images/char_shenlian_base_1794906494588.webp",
  ruoxi: "/src/assets/images/char_ruoxi_base_1794906494014.webp",
  qingcheng: "/src/assets/images/char_qingcheng_base_1794906496558.webp",
  linyue: "/src/assets/images/char_linyue_base_1794906396551.webp",
  // 15 Recruitable Realm Women
  sutang: "/src/assets/images/char_sutang_base_1794906497247.webp",
  mingyue: "/src/assets/images/char_mingyue_pipa_1794843147043.webp",
  huaqian: "/src/assets/images/char_huaqian_assassin_1794843149017.webp",
  zhaolinyu: "/src/assets/images/char_zhaolinyu_heiress_1794843147891.webp",
  liuqing: "/src/assets/images/char_liuqing_courtesan_1794843149745.webp",
  yaoling: "/src/assets/images/char_yaoling_herbfairy_1794843152426.webp",
  xiuyin: "/src/assets/images/char_xiuyin_flute_1794843152350.webp",
  qinshuang: "/src/assets/images/char_qinshuang_thunder_1794843151889.webp",
  yingxue: "/src/assets/images/char_yingxue_ranger_1794843151059.webp",
  duguxue: "/src/assets/images/char_duguxue_woman_1794843248970.webp",
  yanming: "/src/assets/images/char_yanming_forge_1794843250025.webp",
  meiying: "/src/assets/images/char_meiying_fox_1794843250799.webp",
  shuyao: "/src/assets/images/char_shuyao_ghost_1794843251126.webp",
  shenyi: "/src/assets/images/char_shenyi_fairy_1794843253223.webp",
  qingmo: "/src/assets/images/char_qingmo_scholar_1794843251487.webp",
  // 10 Realm Maidens & Sovereigns
  yunxi: "/src/assets/images/char_yunxi_base_1794906499492.webp",
  chilian: "/src/assets/images/char_chilian_base_1794906497864.webp",
  fengzhi: "/src/assets/images/char_fengzhi_princess_1794843150016.webp",
  xuanji: "/src/assets/images/char_xuanji_base_1794906520133.webp",
  lengshuang: "/src/assets/images/char_lengshuang_queen_1794843153139.webp",
  fengling: "/src/assets/images/char_fengling_warqueen_1794843250578.webp",
  yemo: "/src/assets/images/char_yemo_empress_1794843250146.webp",
  huaqing: "/src/assets/images/char_huaqing_base_1794906406923.webp",
  xinglan: "/src/assets/images/char_xinglan_base_1794906495925.webp",
  chiyue: "/src/assets/images/char_chiyue_base_1794906499887.webp",
  // 10 Male Brothers, Tacticians & Generals
  luchen: "/src/assets/images/char_luchen_base_1794906499752.webp",
  hanfeng: "/src/assets/images/char_hanfeng_base_1794906498030.webp",
  xiewuyou: "/src/assets/images/char_xiewuyou_base_1794906501590.webp",
  baizhan: "/src/assets/images/char_baizhan_spear_1794843254540.webp",
  guwen: "/src/assets/images/char_guwen_alchemist_1794843254219.webp",
  yanfeiyan: "/src/assets/images/char_yanfeiyan_base_1794906499912.webp",
  tieshan: "/src/assets/images/char_tieshan_bastion_1794843254303.webp",
  yanluo: "/src/assets/images/char_duguxue_bloodsword_1794843154412.webp",
  lingxiao: "/src/assets/images/char_lingxiao_marshal_1794843254553.webp",
  moqing: "/src/assets/images/char_moqing_oracle_1794843255126.webp",
};

export function createFullCompanionRoster(): Companion[] {
  return [
    // =========================================================
    // 6 EARLY GATE VISITORS (Start unrecruited — arrive as Sect & Realm grow)
    // =========================================================
    {
      id: "linyue",
      name: "Lin Yue",
      title: "Fallen Chosen's Sister",
      sectRole: "Lotus Healer",
      gender: "female",
      recruited: false,
      homeRealmId: "azure_mist_valley",
      recruitCostStones: 15,
      recruitHint: "Arrives immediately at your Mountain Gate (Spirit Vein Lv.1)",
      arrivalTrigger: {
        buildingId: "spirit_vein",
        minBuildingLevel: 1,
        hint: "Spirit Vein Pavilion Lv.1 built (Arrived at Gate!)",
      },
      recruitSteps: [
        {
          title: "1. Sanctuary at the Mountain Gate",
          desc: "Lin Yue waits softly beneath the gate lanterns, clutching a bruised wrist after fleeing her brother's arrogant rivals.",
          dialogueLine:
            "Stepping out to meet her calmly: 'You may rest inside Cloudpeak Sect. Tell me who dared pursue you up my mountain.'",
          replyLine:
            "*She blinks up in stunned relief, lowering her veil.* 'You'd truly shelter an outer stranger without asking for tribute first? Thank you, Senior Brother...'",
          innerThought: "Everyone warned me sect prodigies were cold, yet his voice feels safer than home.",
        },
        {
          title: "2. Brew Warm Dew Tea & Induct Her",
          desc: "Offer warm spirit tea and a modest courtyard stipend so Lin Yue formally pledges her Gentle Dew healing art to your sect.",
          reqHerbs: { grass: 1 },
          reqStones: 15,
          dialogueLine:
            "Pouring steaming Spirit Grass tea: 'Take this courtyard room beside the herb terraces. Stay, and cultivate beside me.'",
          replyLine:
            "*Her cheeks tint warm pink as she clasps the jade token with both hands.* 'I'll mend every wound you suffer—just don't abandon me like the others.'",
          innerThought: "From this night forward, my Gentle Dew meridian belongs to his pavilion alone.",
        },
      ],
      portraitUrl: IMG.linyue,
      bg: "#261b2c",
      combatRole: "Support",
      signatureSkill: "Gentle Dew Sanctuary",
      basePower: 60,
      affection: 22,
      trust: 28,
      awe: 10,
      jealousy: 0,
      corruption: -45,
      romanceStage: "Acquaintance",
      level: 1,
      bio: "Arrogant rival Lin Feng's gentle younger sister. Believes in your 'kindness'—making her the sweetest prize for a Fated Villain or true Immortal.",
      backstory:
        "Born with a rare Gentle Dew Spirit Vein that kept her hot-headed brother Lin Feng alive during their childhood exile. When you subtly shield her from sect bullies while dismantling her brother's luck, her innocent devotion slowly turns all-consuming.",
      personalityTags: ["Devoted Innocent", "Corruptible Flower", "Gentle Healer"],
      favoriteThings: ["Warm broth", "Pressed lotus bookmarks", "Gentle praise"],
      petPeeves: ["Her brother's temper", "Cruel elders", "Being called naive"],
      spicyQuirk: "Clutches the hem of your robe whenever thunder rolls—and secretly craves the moment your polite restraint finally breaks.",
      likes: ["qingxue", "shenlian", "sutang"],
      dislikes: ["waner", "duguxue"],
    },
    {
      id: "waner",
      name: "Ye Wan'er",
      title: "Crimson Moon Enchantress",
      sectRole: "Shadow Tactician",
      gender: "female",
      recruited: false,
      homeRealmId: "crimson_lotus_gorge",
      recruitCostStones: 25,
      recruitHint: "Arrives when Mystic Herb Terrace Lv.1 is built or Realm reaches Qi Condensation I",
      arrivalTrigger: {
        buildingId: "herb_terrace",
        minBuildingLevel: 1,
        minRealmIndex: 1,
        hint: "Build Mystic Herb Terrace Lv.1 OR reach Qi Condensation I",
      },
      recruitSteps: [
        {
          title: "1. Midnight Visitor in Sheer Crimson",
          desc: "A veiled beauty perches playfully atop your gate wall, tossing down an intoxicating crimson petal.",
          dialogueLine:
            "Looking up without flinching: 'Bold of you to climb a rising sovereign's wall without an invitation, Lady Wan'er.'",
          replyLine:
            "*She drops lightly onto the flagstones, smiling behind her silk fan.* 'Oh, please—nobody in this mountain sees past your saintly smile except me. Doesn't a mastermind need an accomplice?'",
          innerThought: "He didn't even blink. Oh, I'm going to enjoy serving beside this man.",
        },
        {
          title: "2. Seal the Velvet Pact",
          desc: "Provide Crimson traveling funds (or Blood Orchid essence) to bring her Velvet Nightmare arts into your sect.",
          reqStones: 25,
          dialogueLine:
            "Tossing her a pouch of Spirit Stones: 'Settle into the east courtyard and keep your eyes on every hypocrite elder.'",
          replyLine:
            "*She catches the stones and leans close enough for spiced wine to brush your lips.* 'Consider every secret in the Nine Provinces yours by dawn~'",
          innerThought: "Let's see how deliciously wicked this 'saint' really becomes.",
        },
      ],
      portraitUrl: IMG.waner,
      bg: "#2e1526",
      combatRole: "Tactician",
      signatureSkill: "Velvet Nightmare Lotus",
      basePower: 75,
      affection: 25,
      trust: 15,
      awe: 20,
      jealousy: 10,
      corruption: 30,
      romanceStage: "Acquaintance",
      level: 1,
      bio: "Playful, scheming, and intoxicatingly sharp. Despises sanctimonious heroes and adores watching a ruthless mastermind work.",
      backstory:
        "Illegitimate daughter of a shattered demonic marquis who infiltrated the outer sect wearing sheer crimson-trimmed silks. She spotted the predatory gleam beneath your saintly facade on day one—and immediately decided she wanted a front-row seat.",
      personalityTags: ["Velvet Tease", "Fated Villain Admirer", "Shameless"],
      favoriteThings: ["Watching hypocrites ruined", "Spiced plum wine", "Silk ribbons"],
      petPeeves: ["Preachy moralists", "Dull hesitation", "Timid men"],
      spicyQuirk: "Deliberately lets one sheer crimson shoulder slip off whenever she leans over your desk to whisper rumors.",
      likes: ["qingcheng", "xiewuyou", "chilian"],
      dislikes: ["qingxue", "linyue", "luchen"],
    },
    {
      id: "qingxue",
      name: "Su Qingxue",
      title: "Azure Peak Saintess",
      sectRole: "Sword Prodigy",
      gender: "female",
      recruited: false,
      homeRealmId: "azure_mist_valley",
      recruitCostStones: 35,
      recruitHint: "Arrives when Scripture Tower Lv.1 is built or Realm reaches Qi Condensation I",
      arrivalTrigger: {
        buildingId: "scripture_tower",
        minBuildingLevel: 1,
        minRealmIndex: 1,
        hint: "Build Scripture & Technique Tower Lv.1 OR reach Qi Condensation I",
      },
      recruitSteps: [
        {
          title: "1. Frost Sword Inspection",
          desc: "Su Qingxue arrives from Azure Peak to inspect your newly raised Scripture Tower, frost sword resting on her palm.",
          dialogueLine:
            "Inviting her inside calmly: 'Examine my scriptures as long as you wish, Saintess. A true Dao fears no scrutiny.'",
          replyLine:
            "*Her frost-blue eyes narrow thoughtfully as she lowers her hilt an inch.* 'Most outer prodigies stammer before me. Very well—prove your foundation matches your composure.'",
          innerThought: "He didn't hide a single scroll... Why does his calm gaze unsettle me more than any blade?",
        },
        {
          title: "2. Exchange Sword Intent & Token",
          desc: "Demonstrate steady Qi circulation and gift a modest Spirit Stone offering for her Azure Peak escort.",
          reqStones: 35,
          dialogueLine:
            "Extending an engraved jade sect waist-tally: 'Trade Azure Peak's stale lectures for a seat beside my sword pavilion.'",
          replyLine:
            "*Her fingers brush yours cleanly as she accepts the cold jade.* 'Do not mistake my staying for blind trust... I will be watching every move you make.'",
          innerThought: "And yet, why am I reluctant to leave his side already?",
        },
      ],
      portraitUrl: IMG.qingxue,
      bg: "#152538",
      combatRole: "Vanguard",
      signatureSkill: "Nine-Heavens Frost Slash",
      basePower: 70,
      affection: 20,
      trust: 30,
      awe: 15,
      jealousy: 5,
      corruption: -35,
      romanceStage: "Acquaintance",
      level: 1,
      bio: "Cold, proud, and sworn to the Righteous Path. Easily suspicious—yet strangely drawn to the shadows behind your calm smile.",
      backstory:
        "Orphaned during an ancient demonic border raid and raised atop Azure Peak as the sect's frost-hearted beacon of orthodoxy. Though she swore never to fall for courtly flattery, she secretly struggles with how effortlessly you see past her cold sword-veil.",
      personalityTags: ["Frosty Saintess", "Conflicted Loyalist", "Sword-Bound"],
      favoriteThings: ["Snow-petal jasmine tea", "Midnight sword forms", "Quiet candor"],
      petPeeves: ["Hypocritical elders", "Crude bragging", "Being lied to with a smile"],
      spicyQuirk: "Her pale ears flush crimson the moment you pin her wrist beside a lantern, even while her frost sword stays half-drawn.",
      likes: ["ruoxi", "linyue", "luchen"],
      dislikes: ["waner", "qingcheng", "xiewuyou"],
    },
    {
      id: "shenlian",
      name: "Shen Lian",
      title: "Starfall Alchemist Elder",
      sectRole: "Grand Apothecary",
      gender: "female",
      recruited: false,
      homeRealmId: "emerald_bamboo_sanctuary",
      recruitCostStones: 40,
      recruitHint: "Arrives once Nine-Tripod Alchemy Hall Lv.1 is built",
      arrivalTrigger: {
        buildingId: "alchemy_hall",
        minBuildingLevel: 1,
        hint: "Construct Nine-Tripod Alchemy Hall Lv.1 on your Sect Map",
      },
      recruitSteps: [
        {
          title: "1. Scent of the Nine-Tripod Flame",
          desc: "Drawn by rising pill aroma, elder apothecary Shen Lian visits your courtyard carrying jade reagent vials.",
          dialogueLine:
            "Bowing respectfully yet stepping close: 'My cauldron awaits a true Grand Alchemist, Elder Shen. Stay and refine beside me.'",
          replyLine:
            "*A warm flush touches her cheek near the brazier light.* 'Bold invitation... Most disciples fear my dual-essence formulas.'",
          innerThought: "Sixty years alone by cold furnaces—and his steady gaze already warms my pulse.",
        },
        {
          title: "2. Stock Her Apothecary Bench",
          desc: "Provide 2 Spirit Grass and 40 Spirit Stones to outfit Shen Lian's private alchemy wing.",
          reqHerbs: { grass: 2 },
          reqStones: 40,
          dialogueLine:
            "Placing fresh dew-kissed herbs in her palm: 'Use anything in my garden. From tonight, this hall is yours.'",
          replyLine:
            "*Her fingers linger gently over your wrist as she tests your pulse.* 'Your meridians run deep... Let me brew elixirs only the two of us will share.'",
          innerThought: "Let the orthodox elders gossip—I'm staying right here.",
        },
      ],
      portraitUrl: IMG.shenlian,
      bg: "#122b23",
      combatRole: "Support",
      signatureSkill: "Emerald Cauldron Restoration",
      basePower: 65,
      affection: 18,
      trust: 25,
      awe: 12,
      jealousy: 0,
      corruption: -10,
      romanceStage: "Stranger",
      level: 1,
      bio: "Poised senior alchemist in emerald silk. Publicly proper, yet secretly fascinated by forbidden pill formulas and anyone bold enough to brew them.",
      backstory:
        "A senior apothecary who spent sixty secluded years tending Starfall cauldrons until orthodoxy outlawed her late master's Dual-Qi Elixir research. Behind her composed elder dignity hides a woman starved for thrilling touch and dangerous intellect.",
      personalityTags: ["Sultry Elder", "Forbidden Alchemist", "Warmly Possessive"],
      favoriteThings: ["Rare Jade Lotuses", "Warm cauldron steam", "Late-night pulse readings"],
      petPeeves: ["Wasted herbs", "Reckless meridian damage", "Interruptions during refining"],
      spicyQuirk: "Insists on checking your 'meridian pulse' by pressing her warm fingers right below your collarbone while breathless from alchemy heat.",
      likes: ["linyue", "yaoling", "guwen"],
      dislikes: ["duguxue", "yanluo"],
    },
    {
      id: "ruoxi",
      name: "Bai Ruoxi",
      title: "Frostveil Martial Prodigy",
      sectRole: "Blade Duelist",
      gender: "female",
      recruited: false,
      homeRealmId: "frostveil_domain",
      recruitCostStones: 45,
      recruitHint: "Arrives once Celestial Martial Arena Lv.1 is built",
      arrivalTrigger: {
        buildingId: "martial_arena",
        minBuildingLevel: 1,
        hint: "Construct Celestial Martial Arena Lv.1 on your Sect Map",
      },
      recruitSteps: [
        {
          title: "1. Challenge on the Flagstone Ring",
          desc: "Bai Ruoxi steps onto your Martial Arena stones with her frost glaive shouldered, demanding a test of strength.",
          reqPower: 115,
          dialogueLine:
            "Stepping into the ring unarmed: 'Three exchanges, Lady Ruoxi. If you force me back one step, I bow.'",
          replyLine:
            "*Your palm deflects her glaive flat cleanly; she exhales hard, eyes blazing.* 'Solid bone-tempering! You actually fight instead of hiding behind elders!'",
          innerThought: "Not bad at all... I finally found someone worth crossing blades with daily.",
        },
        {
          title: "2. Forge Her Arena Quarters",
          desc: "Outfit her weapon rack and sparring banner so she joins your vanguard.",
          reqStones: 45,
          dialogueLine:
            "Tossing a crimson-tasseled banner to her: 'Guard my left flank when we march beyond the mountain.'",
          replyLine:
            "*She catches the banner with a fierce grin.* 'Deal. Point your spear at any arrogant clan—I'll break their front gate first.'",
          innerThought: "And if he beats me again tomorrow... maybe I'll let him pour the wine.",
        },
      ],
      portraitUrl: IMG.ruoxi,
      bg: "#162036",
      combatRole: "Vanguard",
      signatureSkill: "Shattered Glacier Thrust",
      basePower: 82,
      affection: 12,
      trust: 18,
      awe: 22,
      jealousy: 0,
      corruption: -20,
      romanceStage: "Stranger",
      level: 1,
      bio: "Fierce, proud martial heiress of Frostveil Clan. Respects overwhelming strength above empty titles.",
      backstory:
        "Eldest heiress of a martial northern clan crushed by treacherous elders. She trains until dusk in sleeveless combat silks, determined never to bow again—unless beaten cleanly or out-commanded by a Sovereign worth kneeling to.",
      personalityTags: ["Proud Duelist", "Strength Worshipper", "Fierce Loyalty"],
      favoriteThings: ["First-rate steel", "Unflinching eye contact", "Post-spar wine"],
      petPeeves: ["Cowardice", "Flowery excuses", "Weak posturing"],
      spicyQuirk: "Only softens after an exhausting spar, letting you wipe sweat from her bare collar while glaring up through tangled hair.",
      likes: ["qingxue", "yanfeiyan", "lengshuang"],
      dislikes: ["qingcheng", "xiewuyou"],
    },
    {
      id: "qingcheng",
      name: "Gu Qingcheng",
      title: "Phoenix Pavilion Matriarch",
      sectRole: "Diplomat & Spymaster",
      gender: "female",
      recruited: false,
      homeRealmId: "immortal_citadel",
      recruitCostStones: 55,
      recruitHint: "Arrives once Crimson-Jade Inner Pavilion Lv.1 OR Shadow Hall Lv.1 is built",
      arrivalTrigger: {
        buildingId: "jade_pavilion",
        minBuildingLevel: 1,
        hint: "Construct Crimson-Jade Inner Pavilion Lv.1 (or Shadow Hall Lv.1)",
      },
      recruitSteps: [
        {
          title: "1. Velvet Negotiator at Sunset",
          desc: "Phoenix Pavilion Matriarch Gu Qingcheng arrives in silk robes, dangling a cipher ledger of rival elders.",
          dialogueLine:
            "Pouring amber wine calmly: 'You came to trade secrets, Matriarch—or to see whether I am worth backing?'",
          replyLine:
            "*She tilts her chin, golden hairpin chimes chiming softly.* 'Clever tongue. Half the Upper Court underestimates you—let's see what you build from the shadows.'",
          innerThought: "Such dangerous poise in a young master... I must keep him close.",
        },
        {
          title: "2. Open the Inner Ledger Chamber",
          desc: "Provide 55 Spirit Stones to establish her Phoenix Intelligence wing inside your sect.",
          reqStones: 55,
          dialogueLine:
            "Handing over a sovereign seal: 'Take the upper lantern wing. No rival moves across the Nine Provinces without our knowing.'",
          replyLine:
            "*She presses two warm fingers against your collarbone with a slow smile.* 'Partner in intrigue—and whatever else tonight demands.'",
          innerThought: "Finally, a throne partner who won't bore me before autumn.",
        },
      ],
      portraitUrl: IMG.qingcheng,
      bg: "#2b162e",
      combatRole: "Tactician",
      signatureSkill: "Imperial Phoenix Seal",
      basePower: 80,
      affection: 15,
      trust: 12,
      awe: 25,
      jealousy: 5,
      corruption: 15,
      romanceStage: "Stranger",
      level: 1,
      bio: "Regal, sultry broker of Nine Provinces intelligence. Trades secrets for ambition and recognizes a kindred predator immediately.",
      backstory:
        "Former imperial concubine-designate who walked out of the Upper Court with half its cipher ledgers tucked inside her phoenix sleeves. She treats power as foreplay and only shares her silk-draped bedchamber with someone ruthless enough to match her.",
      personalityTags: ["Regal Spymaster", "Dominant Elegance", "Velvet Strategist"],
      favoriteThings: ["Blackmail ledgers", "Vintage amber wine", "Shared thrones"],
      petPeeves: ["Sloppy lies", "Unambitious men", "Cheap perfume"],
      spicyQuirk: "Pours wine over her own fingertips just to see if you dare catch the drop from her palm without breaking eye contact.",
      likes: ["waner", "yunxi", "xiewuyou"],
      dislikes: ["qingxue", "ruoxi"],
    },

    // =========================================================
    // REALM 1: AZURE MIST VALLEY (Gate Lv.0)
    // =========================================================
    {
      id: "sutang",
      name: "Su Tang",
      title: "Peach-Blossom Attendant",
      sectRole: "Courtyard Maid & Scout",
      gender: "female",
      recruited: false,
      homeRealmId: "azure_mist_valley",
      recruitCostStones: 45,
      recruitHint: "Invite from Azure Mist Valley (Gate Lv.0)",
      portraitUrl: IMG.sutang,
      bg: "#2b1e28",
      combatRole: "Support",
      signatureSkill: "Petal Breeze Tea Veil",
      basePower: 58,
      affection: 22,
      trust: 24,
      awe: 14,
      jealousy: 0,
      corruption: -15,
      romanceStage: "Acquaintance",
      level: 1,
      bio: "Bright-eyed maid of the misted tea pavilions who hears every outer-sect whisper while pouring warm wine.",
      backstory:
        "An orphan taken in by Azure Mist Valley's tea terraces whose graceful autumn-silk dances hide razor-sharp ears for outer-sect gossip.",
      personalityTags: ["Sweet Temptress", "Tea-Pavilion Spy", "Playful"],
      favoriteThings: ["Honeyed osmanthus cakes", "Ribbons", "Late-night secrets"],
      petPeeves: ["Stingy tips", "Spilled tea", "Rude outer disciples"],
      spicyQuirk: "Hums softly while kneeling to unlace your boots, glancing up through long lashes to ask if you're staying the night.",
      likes: ["mingyue", "linyue", "qingxue"],
      dislikes: ["waner"],
      interRomance: {
        partnerId: "mingyue",
        status: "courting",
        note: "Shares late-night tea and tender silk-ribbons with Ming Yue.",
      },
    },
    {
      id: "luchen",
      name: "Lu Chen",
      title: "Azure Cloud Sword Brother",
      sectRole: "Orthodox Vanguard",
      gender: "male",
      recruited: false,
      homeRealmId: "azure_mist_valley",
      recruitCostStones: 45,
      recruitHint: "Recruit from Azure Mist Valley (Gate Lv.0)",
      portraitUrl: IMG.luchen,
      bg: "#162438",
      combatRole: "Vanguard",
      signatureSkill: "Cloud-Cleaving Righteous Edge",
      basePower: 78,
      affection: 18,
      trust: 26,
      awe: 16,
      jealousy: 0,
      corruption: -40,
      romanceStage: "Acquaintance",
      level: 1,
      bio: "Noble young swordsman who treats you as an inspiring senior brother—completely unaware of any schemes behind your courteous smile.",
      backstory:
        "Raised by traveling righteous sword-errants before entering Azure Mist Valley. Honest to a fault and the first shield beside you whenever ambush horns blow.",
      personalityTags: ["Sworn Brother", "Orthodox Blade", "Steadfast"],
      favoriteThings: ["Crisp sword dawn", "Clear spring wine", "Keeping oaths"],
      petPeeves: ["Poisoned daggers", "Bully elders", "Abandoning comrades"],
      likes: ["qingxue", "yanfeiyan", "qinshuang"],
      dislikes: ["waner", "xiewuyou"],
      interRomance: {
        partnerId: "qingxue",
        status: "secret_crush",
        note: "Holds quiet, respectful admiration for Su Qingxue from afar.",
      },
    },
    {
      id: "hanfeng",
      name: "Han Feng",
      title: "Wandering Wine-Gourd Elder",
      sectRole: "Body Tempering Mentor",
      gender: "male",
      recruited: false,
      homeRealmId: "azure_mist_valley",
      recruitCostStones: 55,
      recruitHint: "Recruit from Azure Mist Valley (Gate Lv.0)",
      portraitUrl: IMG.hanfeng,
      bg: "#261d18",
      combatRole: "Vanguard",
      signatureSkill: "Drunken Iron Mountain Slam",
      basePower: 85,
      affection: 20,
      trust: 22,
      awe: 12,
      jealousy: 0,
      corruption: 0,
      romanceStage: "Acquaintance",
      level: 2,
      bio: "Loud, dependable older martial brother with an endless wine gourd and fists strong enough to shatter mountain gates.",
      backstory:
        "Washed out of an imperial guard legion after decking a corrupt prince, then wandered Azure Mist Valley trading fists and pickled boar meat for spirit wine.",
      personalityTags: ["Jovial Brawler", "Big Brother", "Iron Fist"],
      favoriteThings: ["Aged sorghum liquor", "Roasted beast ribs", "Honest brawls"],
      petPeeves: ["Empty gourds", "Snobbish nobles", "Long lectures"],
      likes: ["yanfeiyan", "shenlian", "tieshan"],
      dislikes: ["xiewuyou"],
    },
    {
      id: "yunxi",
      name: "Fairy Yun Xi",
      title: "Azure Mist Domain Saintess",
      sectRole: "Domain Regent",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Spirit Grass, Passive Qi & Azure Dew",
      homeRealmId: "azure_mist_valley",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Azure Mist Valley; complete her 3-Stage Questline to invite her",
      portraitUrl: IMG.yunxi,
      bg: "#1c273b",
      combatRole: "Support",
      signatureSkill: "Celestial Mist Veil",
      basePower: 150,
      affection: 22,
      trust: 22,
      awe: 24,
      jealousy: 5,
      corruption: -30,
      romanceStage: "Acquaintance",
      level: 5,
      bio: "Graceful Heavenly Maiden guarding Azure Mist Valley. She remains governing her misted palace—yet deep devotion can coax her to join your sect vanguard.",
      backstory:
        "Descendant of the Azure Mist Lineage who spent decades shielding her valley's lotus basins from greedy outer prodigies like Lin Feng. Ethereal, gentle, and breathtaking once her veil parts in private.",
      personalityTags: ["Heavenly Maiden", "Questline Recruitable", "Misted Grace"],
      favoriteThings: ["Pure morning mist", "Lotus blossoms", "Sincere protection"],
      petPeeves: ["Arrogant thieves", "Desecrated springs", "Vulgar force"],
      spicyQuirk: "When alone in her misted bath pavilion, her translucent white sleeves cling effortlessly while she whispers your name.",
      likes: ["qingcheng", "qingxue", "yaoling"],
      dislikes: ["yanluo", "chilian"],
    },

    // =========================================================
    // REALM 2: CRIMSON LOTUS GORGE (Gate Lv.1)
    // =========================================================
    {
      id: "mingyue",
      name: "Ming Yue",
      title: "Star-Silk Pavilion Songstress",
      sectRole: "Illusionist & Musician",
      gender: "female",
      recruited: false,
      homeRealmId: "crimson_lotus_gorge",
      recruitCostStones: 85,
      recruitHint: "Recruit from Crimson Lotus Gorge (Gate Lv.1)",
      portraitUrl: IMG.mingyue,
      bg: "#2b192d",
      combatRole: "Tactician",
      signatureSkill: "Moonlight Lute Bewitchment",
      basePower: 84,
      affection: 24,
      trust: 20,
      awe: 18,
      jealousy: 5,
      corruption: 10,
      romanceStage: "Acquaintance",
      level: 2,
      bio: "Sultry pipa virtuoso whose melodies soothe Qi backlash or lull rival elders into fatal traps.",
      backstory:
        "Star courtesan-musician of the Crimson Moon waters whose jade pipa strings carry invisible sonic Qi that unmans drunk elders before they ever draw steel.",
      personalityTags: ["Sensual Musician", "Silk Illusionist", "Velvet Voice"],
      favoriteThings: ["Moonlit rooftops", "Sweet pear wine", "Tender embraces"],
      petPeeves: ["Tone-deaf brutes", "Broken strings", "Cold silence"],
      spicyQuirk: "Plucks a single slow chord right beside your ear while sitting across your lap between verses.",
      likes: ["sutang", "waner", "liuqing"],
      dislikes: ["ruoxi"],
      interRomance: {
        partnerId: "sutang",
        status: "courting",
        note: "Tenderly protective of Su Tang; the two often share moonlight balconies.",
      },
    },
    {
      id: "huaqian",
      name: "Hua Qian",
      title: "Moonshadow Blade",
      sectRole: "Velvet Assassin",
      gender: "female",
      recruited: false,
      homeRealmId: "crimson_lotus_gorge",
      recruitCostStones: 95,
      recruitHint: "Recruit from Crimson Lotus Gorge (Gate Lv.1)",
      portraitUrl: IMG.huaqian,
      bg: "#261421",
      combatRole: "Vanguard",
      signatureSkill: "Silent Crimson Throat-Petal",
      basePower: 94,
      affection: 14,
      trust: 16,
      awe: 24,
      jealousy: 4,
      corruption: 35,
      romanceStage: "Stranger",
      level: 2,
      bio: "Masked assassin in slit crimson silk who speaks in sparse, dangerous whispers—and secretly exchanges coded poems with Xie Wuyou.",
      backstory:
        "Trained from childhood in the Blood-Lotus Shadow Guild before slaying her own handler. She kills cleanly, wears backless slit-silk robes for mobility, and answers only to lethal brilliance.",
      personalityTags: ["Sultry Assassin", "Slit-Silk Lethal", "Coded Poet"],
      favoriteThings: ["Rooftop moonlight", "Oiled daggers", "Plum-blossom ink"],
      petPeeves: ["Noisy bells", "Sloppy targets", "Empty threats"],
      spicyQuirk: "Drops silently from the rafters straight behind your chair, pressing her warm hip against your shoulder instead of a blade.",
      likes: ["xiewuyou", "waner", "yingxue"],
      dislikes: ["luchen", "qinshuang"],
      interRomance: {
        partnerId: "xiewuyou",
        status: "secret_crush",
        note: "Leaves unmarked plum-blossom ciphers on Xie Wuyou's desk.",
      },
    },
    {
      id: "xiewuyou",
      name: "Xie Wuyou",
      title: "Obsidian Fan Strategist",
      sectRole: "Shadow Advisor",
      gender: "male",
      recruited: false,
      homeRealmId: "crimson_lotus_gorge",
      recruitCostStones: 90,
      recruitHint: "Recruit from Crimson Lotus Gorge (Gate Lv.1)",
      portraitUrl: IMG.xiewuyou,
      bg: "#1e162e",
      combatRole: "Tactician",
      signatureSkill: "Ten-Thousand Schemes Array",
      basePower: 90,
      affection: 16,
      trust: 18,
      awe: 26,
      jealousy: 0,
      corruption: 40,
      romanceStage: "Acquaintance",
      level: 2,
      bio: "Your sharpest male confidant and spymaster. Always smiling behind a gilded fan while framing rival prodigies on your behalf.",
      backstory:
        "Disgraced scholar-minister who burned his academy's corrupt archives and vanished into Crimson Lotus Gorge. Loyal solely to a master who plays the Nine Provinces like a brutal weiqi board.",
      personalityTags: ["Ruthless Advisor", "Silver Fan", "Master Schemer"],
      favoriteThings: ["Weiqi ambushes", "Forged seals", "Bitter oolong"],
      petPeeves: ["Short-sighted brawlers", "Naive heroes", "Clumsy spies"],
      likes: ["waner", "qingcheng", "huaqian"],
      dislikes: ["qingxue", "luchen", "hanfeng"],
      interRomance: {
        partnerId: "huaqian",
        status: "secret_crush",
        note: "Quietly decodes Hua Qian's midnight poems whenever no one watches.",
      },
    },
    {
      id: "chilian",
      name: "Demoness Chi Lian",
      title: "Crimson Lotus Sovereign",
      sectRole: "Domain Demoness",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Orchid Petals, Incense & Demon Surge",
      homeRealmId: "crimson_lotus_gorge",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Crimson Lotus Gorge; finish her 3-Stage Questline to invite her",
      portraitUrl: IMG.chilian,
      bg: "#331220",
      combatRole: "Tactician",
      signatureSkill: "Blood-Lotus Enchantment",
      basePower: 175,
      affection: 24,
      trust: 14,
      awe: 26,
      jealousy: 8,
      corruption: 55,
      romanceStage: "Acquaintance",
      level: 6,
      bio: "Tempting crimson demoness ruling the Lotus Gorge hot springs. Remain her protector or dominant master—or complete her pact to bring her fire into your vanguard.",
      backstory:
        "Sovereign of the Red-Misted Gorge whose velvet charm keeps six rival sects too distracted to invade. She secretly despises weak elders and aches for an arrogant monarch strong enough to claim her.",
      personalityTags: ["Siren Demoness", "Questline Recruitable", "Hot-Spring Queen"],
      favoriteThings: ["Velvet lotus incense", "Crimson wine", "Being commanded boldly"],
      petPeeves: ["Cowardly mutineers", "Cold beds", "Moral sermons"],
      spicyQuirk: "Lounges barefoot on crimson velvet cushions with one bare leg draped over the armrest whenever you step through her door.",
      likes: ["waner", "meiying", "xiewuyou"],
      dislikes: ["yunxi", "qingxue"],
    },

    // =========================================================
    // REALM 3: JADE MERCHANT CITY (Gate Lv.1)
    // =========================================================
    {
      id: "zhaolinyu",
      name: "Zhao Linyu",
      title: "Golden Vault Heiress",
      sectRole: "Merchant Matron",
      gender: "female",
      recruited: false,
      homeRealmId: "jade_merchant_city",
      recruitCostStones: 110,
      recruitHint: "Recruit from Jade Merchant City (Gate Lv.1)",
      portraitUrl: IMG.zhaolinyu,
      bg: "#262115",
      combatRole: "Support",
      signatureSkill: "Rain of Ten-Thousand Spirit Coins",
      basePower: 86,
      affection: 18,
      trust: 22,
      awe: 18,
      jealousy: 5,
      corruption: 10,
      romanceStage: "Acquaintance",
      level: 2,
      bio: "Sharp-minded beauty commanding the city's auction houses. Values exclusivity—and can buy half a sect's loyalty with one flick of her sleeve.",
      backstory:
        "Inherited a debt-ridden merchant house at nineteen and turned it into the Nine Provinces' premier spirit-auction empire in three ruthless seasons.",
      personalityTags: ["Opulent Heiress", "Sharp Negotiator", "Golden Glamour"],
      favoriteThings: ["Rare auction relics", "Gold embroidery", "Profitable alliances"],
      petPeeves: ["Unpaid tabs", "Cheap imitations", "Sloppy accounting"],
      spicyQuirk: "Taps a golden abacus bead along your jawline whenever negotiating the 'interest rate' on her affections.",
      likes: ["qingcheng", "xiewuyou", "baizhan"],
      dislikes: ["duguxue"],
    },
    {
      id: "liuqing",
      name: "Liu Qing",
      title: "Silk-Lantern Courtesan",
      sectRole: "Information Broker",
      gender: "female",
      recruited: false,
      homeRealmId: "jade_merchant_city",
      recruitCostStones: 100,
      recruitHint: "Recruit from Jade Merchant City (Gate Lv.1)",
      portraitUrl: IMG.liuqing,
      bg: "#2e1a24",
      combatRole: "Tactician",
      signatureSkill: "Fragrant Silk Entanglement",
      basePower: 88,
      affection: 26,
      trust: 18,
      awe: 16,
      jealousy: 6,
      corruption: 20,
      romanceStage: "Acquaintance",
      level: 2,
      bio: "Graceful jewel of the Jade Pavilion who pours wine for arrogant elders while slipping their secrets straight into your palm.",
      backstory:
        "Bought her own freedom contract at eighteen with blackmail gathered from intoxicated sect masters, then stayed at the Jade Pavilion purely because she loved controlling the room.",
      personalityTags: ["Seductive Broker", "Whispering Jewel", "Silken Grace"],
      favoriteThings: ["Orchid perfume", "Drunk elders' secrets", "Warm lantern nights"],
      petPeeves: ["Clumsy hands", "Boring guests", "Dry wine"],
      spicyQuirk: "Slips warm folded notes—and occasionally a scented silk garter—straight into your sleeve during crowded banquets.",
      likes: ["mingyue", "waner", "qingcheng"],
      dislikes: ["lengshuang"],
    },
    {
      id: "baizhan",
      name: "Bai Zhan",
      title: "Gilded Spear Escort",
      sectRole: "Caravan Commander",
      gender: "male",
      recruited: false,
      homeRealmId: "jade_merchant_city",
      recruitCostStones: 105,
      recruitHint: "Recruit from Jade Merchant City (Gate Lv.1)",
      portraitUrl: IMG.baizhan,
      bg: "#291b18",
      combatRole: "Vanguard",
      signatureSkill: "Dragon-Breaking Caravan Thrust",
      basePower: 98,
      affection: 15,
      trust: 24,
      awe: 20,
      jealousy: 0,
      corruption: 5,
      romanceStage: "Acquaintance",
      level: 2,
      bio: "Stoic spearman sworn to protect the merchant routes. Deeply honorable yet fiercely loyal to anyone who honors their bond.",
      backstory:
        "Former frontier cavalryman who escorted Zhao Linyu's treasure convoys through seven bandit passes with a single gilded spear.",
      personalityTags: ["Stoic Guardian", "Spear Captain", "Quiet Devotion"],
      favoriteThings: ["Polished spearheads", "Open roads", "Kept promises"],
      petPeeves: ["Highway extortion", "Betrayal", "Unnecessary bloodshed"],
      likes: ["zhaolinyu", "yanfeiyan", "hanfeng"],
      dislikes: ["yanluo"],
      interRomance: {
        partnerId: "zhaolinyu",
        status: "secret_crush",
        note: "Has guarded Zhao Linyu's carriage for five years without confessing a word.",
      },
    },
    {
      id: "fengzhi",
      name: "Princess Feng Zhi",
      title: "Jade Capital Sovereign",
      sectRole: "Domain Princess",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Spirit Stones, Influence & Dynasty Tax",
      homeRealmId: "jade_merchant_city",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Jade Merchant City to unlock her Spire Domain",
      portraitUrl: IMG.fengzhi,
      bg: "#1f2433",
      combatRole: "Tactician",
      signatureSkill: "Imperial Jade Decree",
      basePower: 190,
      affection: 18,
      trust: 16,
      awe: 28,
      jealousy: 6,
      corruption: 5,
      romanceStage: "Acquaintance",
      level: 6,
      bio: "Imperial princess governing Jade Merchant City from her emerald spire. She stays upon her gilded throne, routing guild dividends and private audiences to you alone.",
      backstory:
        "Exiled from the imperial palace for outshining her crown-prince brothers, she turned Jade Metropolis into an independent golden fortress.",
      personalityTags: ["Domain Sovereign", "Imperial Poise", "Guild Empress"],
      favoriteThings: ["Imperial jade seals", "Velvet dusk tea", "Masterful ambition"],
      petPeeves: ["Corrupt magistrates", "Petty greed", "Disrespect"],
      spicyQuirk: "Dismisses every attendant except you inside her spire observatory, letting her golden hairpin slide loose beside the star maps.",
      likes: ["qingcheng", "zhaolinyu", "huaqing"],
      dislikes: ["yanluo"],
    },

    // =========================================================
    // REALM 4: EMERALD BAMBOO SANCTUARY (Gate Lv.2)
    // =========================================================
    {
      id: "yaoling",
      name: "Yao Ling",
      title: "Spirit-Herb Fairy",
      sectRole: "Elixir Prodigy",
      gender: "female",
      recruited: false,
      homeRealmId: "emerald_bamboo_sanctuary",
      recruitCostStones: 140,
      recruitHint: "Recruit from Emerald Bamboo Sanctuary (Gate Lv.2)",
      portraitUrl: IMG.yaoling,
      bg: "#162b22",
      combatRole: "Support",
      signatureSkill: "Nine-Leaf Spirit Renewal",
      basePower: 95,
      affection: 20,
      trust: 28,
      awe: 15,
      jealousy: 2,
      corruption: -25,
      romanceStage: "Acquaintance",
      level: 3,
      bio: "Gentle emerald-robed apothecary whose laughter makes spirit lotuses bloom early. Looks up to Shen Lian like an elder sister.",
      backstory:
        "Born with a Wood-Spirit physique inside the Bamboo Sanctuary. Innocent on the surface, yet endlessly curious about human warmth and intimate dual-alchemy.",
      personalityTags: ["Sunlit Fairy", "Herb Savant", "Affectionate"],
      favoriteThings: ["Morning dew", "Bamboo flutes", "Gentle headpats"],
      petPeeves: ["Withered roots", "Poison clouds", "Cruel pranks"],
      spicyQuirk: "Smears cooling spirit-salve across your shoulders in sheer green gauze, lingering far longer than strictly medicinal.",
      likes: ["shenlian", "linyue", "guwen"],
      dislikes: ["duguxue"],
    },
    {
      id: "xiuyin",
      name: "Xiu Yin",
      title: "Bamboo Flute Mystic",
      sectRole: "Array Master",
      gender: "female",
      recruited: false,
      homeRealmId: "emerald_bamboo_sanctuary",
      recruitCostStones: 150,
      recruitHint: "Recruit from Emerald Bamboo Sanctuary (Gate Lv.2)",
      portraitUrl: IMG.xiuyin,
      bg: "#14262b",
      combatRole: "Tactician",
      signatureSkill: "Emerald Resonance Seal",
      basePower: 102,
      affection: 15,
      trust: 22,
      awe: 20,
      jealousy: 4,
      corruption: -15,
      romanceStage: "Stranger",
      level: 3,
      bio: "Serene formation scholar in misty green robes. Rare to smile, yet effortlessly disarmed by quiet late-night intellectual intimacy.",
      backstory:
        "Granddaughter of the Bamboo Formation Patriarch who locked herself inside the Mist Pavilion after an unjust tribunal—until you caught her attention.",
      personalityTags: ["Aloof Mystic", "Formation Genius", "Hidden Passion"],
      favoriteThings: ["Jade flutes", "Rain on bamboo", "Unraveled arrays"],
      petPeeves: ["Loud crowds", "Brute force", "Careless footwork"],
      spicyQuirk: "Behind her calm icy poise, one whispered compliment near her ear makes her miss a note—and reach for your sleeve.",
      likes: ["shenlian", "qingxue", "qingmo"],
      dislikes: ["chilian"],
    },
    {
      id: "guwen",
      name: "Gu Wen",
      title: "Emerald Cauldron Scholar",
      sectRole: "Master Alchemist",
      gender: "male",
      recruited: false,
      homeRealmId: "emerald_bamboo_sanctuary",
      recruitCostStones: 145,
      recruitHint: "Recruit from Emerald Bamboo Sanctuary (Gate Lv.2)",
      portraitUrl: IMG.guwen,
      bg: "#182b27",
      combatRole: "Support",
      signatureSkill: "Jade Pill Barrier",
      basePower: 96,
      affection: 16,
      trust: 28,
      awe: 18,
      jealousy: 0,
      corruption: -20,
      romanceStage: "Acquaintance",
      level: 3,
      bio: "Calm pill scholar who treats potion-craft as sacred art—and becomes your fiercest medical anchor on hard raids.",
      backstory:
        "Refused a royal court appointment after the Emperor demanded toxic longevity elixirs, choosing instead to guard the Bamboo Sanctuary's clean springs.",
      personalityTags: ["Gentleman Alchemist", "Field Medic", "Principled"],
      favoriteThings: ["Balanced flames", "Herbal folios", "Clear consciences"],
      petPeeves: ["Blight alchemy", "Wasted elixirs", "Arrogant tyrants"],
      likes: ["shenlian", "yaoling", "luchen"],
      dislikes: ["yanluo", "xiewuyou"],
    },
    {
      id: "xuanji",
      name: "Matron Xuan Ji",
      title: "Sanctuary Spirit Sovereign",
      sectRole: "Domain Matriarch",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Jade Lotuses, Breakthrough Pills & Recovery",
      homeRealmId: "emerald_bamboo_sanctuary",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Emerald Sanctuary to visit her Domain",
      portraitUrl: IMG.xuanji,
      bg: "#122923",
      combatRole: "Support",
      signatureSkill: "Primordial Wood Nirvana",
      basePower: 215,
      affection: 20,
      trust: 24,
      awe: 24,
      jealousy: 4,
      corruption: -10,
      romanceStage: "Acquaintance",
      level: 7,
      bio: "Mature, intoxicatingly graceful immortal matron tending the ancient spirit-vein springs. She stays in her Sanctuary, rewarding your visits with rare elixirs and serene devotion.",
      backstory:
        "Two centuries of youthful immortality preserved in lush emerald silk. A widowed sect matriarch whose loneliness melts swiftly beneath your decisive strength.",
      personalityTags: ["Mature Matron", "Domain Sovereign", "Voluptuous Grace"],
      favoriteThings: ["Centuries-old lotus", "Warm spirit baths", "Decisive men"],
      petPeeves: ["Blight poisoners", "Disrespectful youths", "Cold isolation"],
      spicyQuirk: "Greets your visits in loose emerald lounging robes, feeding you warm elixir fruit right from her own painted fingertips.",
      likes: ["shenlian", "yunxi", "yaoling"],
      dislikes: ["duguxue"],
    },

    // =========================================================
    // REALM 5: FROSTVEIL DOMAIN (Gate Lv.2)
    // =========================================================
    {
      id: "qinshuang",
      name: "Qin Shuang",
      title: "Thunderblade Maiden",
      sectRole: "Shock Vanguard",
      gender: "female",
      recruited: false,
      homeRealmId: "frostveil_domain",
      recruitCostStones: 165,
      recruitHint: "Recruit from Frostveil Domain (Gate Lv.2)",
      portraitUrl: IMG.qinshuang,
      bg: "#192238",
      combatRole: "Vanguard",
      signatureSkill: "Nine-Fold Lightning Sever",
      basePower: 112,
      affection: 16,
      trust: 20,
      awe: 24,
      jealousy: 3,
      corruption: -10,
      romanceStage: "Stranger",
      level: 3,
      bio: "Blunt, fiery duel-addict whose lightning sabre clashes endlessly with General Yan Feiyan—until sparks turn surprisingly warm.",
      backstory:
        "Struck by astral thunder as a child and forged into Frostveil's loudest vanguard. Straightforward, athletic, and secretly thrilled whenever someone pins her mid-charge.",
      personalityTags: ["Fiery Vanguard", "Lightning Sabre", "Tsundere Rival"],
      favoriteThings: ["Full-power spars", "Spicy skewers", "Stormy nights"],
      petPeeves: ["Cowardly poison", "Passive waiting", "Sly teasing"],
      spicyQuirk: "Wears minimal leather-bound storm armor and gets hilariously flustered the moment conversation leaves battle tactics.",
      likes: ["yanfeiyan", "ruoxi", "luchen"],
      dislikes: ["huaqian", "xiewuyou"],
      interRomance: {
        partnerId: "yanfeiyan",
        status: "courting",
        note: "Spars with General Yan Feiyan every dawn, though neither admits why they stay past dusk.",
      },
    },
    {
      id: "yingxue",
      name: "Ying Xue",
      title: "Winter-Plum Ranger",
      sectRole: "Frost Scout",
      gender: "female",
      recruited: false,
      homeRealmId: "frostveil_domain",
      recruitCostStones: 160,
      recruitHint: "Recruit from Frostveil Domain (Gate Lv.2)",
      portraitUrl: IMG.yingxue,
      bg: "#1b2136",
      combatRole: "Tactician",
      signatureSkill: "Snowfall Phantom Arrow",
      basePower: 108,
      affection: 18,
      trust: 20,
      awe: 22,
      jealousy: 4,
      corruption: 5,
      romanceStage: "Acquaintance",
      level: 3,
      bio: "Agile fur-cloaked ranger with sharp amber eyes who tracks ancient tombs and warms instantly beside a crackling brazier.",
      backstory:
        "Lone tracker of the Frostveil tundra who survived three years inside ruined star-tombs before entering Queen Leng Shuang's retinue.",
      personalityTags: ["Arctic Ranger", "Sharp-Eyed", "Brazier Cuddler"],
      favoriteThings: ["Warm fur cloaks", "Mulled wine", "Starlight hunting"],
      petPeeves: ["Squeaky boots", "Spoiled aristocrats", "Freezing rations"],
      spicyQuirk: "Shrugs off her heavy white wolf-fur cloak indoors to reveal sleek fitted winter-silks—and always sits right against your warmth.",
      likes: ["huaqian", "ruoxi", "lengshuang"],
      dislikes: ["zhaolinyu"],
    },
    {
      id: "yanfeiyan",
      name: "Yan Feiyan",
      title: "Crimson Vanguard General",
      sectRole: "Army Marshal",
      gender: "male",
      recruited: false,
      homeRealmId: "frostveil_domain",
      recruitCostStones: 175,
      recruitHint: "Recruit from Frostveil Domain (Gate Lv.2)",
      portraitUrl: IMG.yanfeiyan,
      bg: "#2d171c",
      combatRole: "Vanguard",
      signatureSkill: "Sovereign Banner Charge",
      basePower: 120,
      affection: 18,
      trust: 24,
      awe: 26,
      jealousy: 0,
      corruption: 0,
      romanceStage: "Acquaintance",
      level: 4,
      bio: "Indomitable crimson-armored general who swears blood-oaths only to a ruler worth bleeding for. Fiercely protective of his comrades.",
      backstory:
        "Commanded the Northern Iron Legion until corrupt ministers starved his garrison. Now pledges his spear and crimson banner to your rising sect.",
      personalityTags: ["Crimson Marshal", "Blood-Oath Brother", "Frontline Lion"],
      favoriteThings: ["Unbroken battle lines", "Good steel", "Ironclad loyalty"],
      petPeeves: ["Backstabbing courtiers", "Retreating first", "Wasted lives"],
      likes: ["qinshuang", "hanfeng", "luchen", "ruoxi"],
      dislikes: ["xiewuyou"],
      interRomance: {
        partnerId: "qinshuang",
        status: "courting",
        note: "Polishes Qin Shuang's sabre after every campaign without saying a word.",
      },
    },
    {
      id: "lengshuang",
      name: "Queen Leng Shuang",
      title: "Frostveil Snow Sovereign",
      sectRole: "Domain Queen",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Qi Surge, Meridian Clarity & Astral Stones",
      homeRealmId: "frostveil_domain",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Frostveil Domain; finish her 3-Stage Questline to invite her",
      portraitUrl: IMG.lengshuang,
      bg: "#151e33",
      combatRole: "Vanguard",
      signatureSkill: "Absolute Zero Coronation",
      basePower: 240,
      affection: 16,
      trust: 18,
      awe: 30,
      jealousy: 6,
      corruption: -15,
      romanceStage: "Stranger",
      level: 7,
      bio: "Imperious silver-crowned queen of the Frozen Wastes. Melt her icy pride through her 3-stage questline, and the Snow Queen herself steps down from her throne to fight beside you.",
      backstory:
        "Ascended the Frozen Citadel alone at twenty-two after slaying three treacherous uncles. Beneath her frost-queen severity burns a fierce craving for an equal who refuses to freeze before her gaze.",
      personalityTags: ["Ice Queen", "Questline Recruitable", "Silver Sovereign"],
      favoriteThings: ["Snowfall silence", "Unflinching defiance", "Warm hearth fire"],
      petPeeves: ["Usurpers", "Flattery", "Tepid hesitation"],
      spicyQuirk: "Even on her ice throne, one dominant brush of your thumb across her cold lower lip makes her breath hitch violently.",
      likes: ["ruoxi", "yingxue", "qingxue"],
      dislikes: ["liuqing", "waner"],
    },

    // =========================================================
    // REALM 6: ASHEN BLADE WASTES (Gate Lv.3)
    // =========================================================
    {
      id: "duguxue",
      name: "Dugu Xue",
      title: "Ashen Blood-Sword Prodigy",
      sectRole: "Berserker Swordswoman",
      gender: "female",
      recruited: false,
      homeRealmId: "ashen_blade_wastes",
      recruitCostStones: 220,
      recruitHint: "Recruit from Ashen Blade Wastes (Gate Lv.3)",
      portraitUrl: IMG.duguxue,
      bg: "#2e141c",
      combatRole: "Vanguard",
      signatureSkill: "Ashen Heaven Cleaver",
      basePower: 135,
      affection: 14,
      trust: 14,
      awe: 28,
      jealousy: 6,
      corruption: 45,
      romanceStage: "Stranger",
      level: 4,
      bio: "Scarred, breathtaking sword-maniac who laughs in the teeth of tribulations and kneels only to someone whose blade outmatches hers.",
      backstory:
        "Sole survivor of the cursed Dugu Bloodline Trial. Wild, raven-haired, and draped in torn crimson-black battle silks—she treats danger like intoxicating wine.",
      personalityTags: ["Wild Sword-Demoness", "Thrill Seeker", "Fierce"],
      favoriteThings: ["Lethal duels", "Strong liquor", "Dominant partners"],
      petPeeves: ["Cautious cowards", "Sermons", "Polite small talk"],
      spicyQuirk: "Bites her lower lip grinning whenever battle bloodlust rises—and demands an equally rough kiss afterward.",
      likes: ["yanluo", "ruoxi", "chilian"],
      dislikes: ["shenlian", "linyue", "yaoling"],
    },
    {
      id: "yanming",
      name: "Yan Ming",
      title: "Crimson Forge Mistress",
      sectRole: "Artifact Smith",
      gender: "female",
      recruited: false,
      homeRealmId: "ashen_blade_wastes",
      recruitCostStones: 210,
      recruitHint: "Recruit from Ashen Blade Wastes (Gate Lv.3)",
      portraitUrl: IMG.yanming,
      bg: "#2e1b14",
      combatRole: "Support",
      signatureSkill: "Molten Phoenix Anvil",
      basePower: 124,
      affection: 20,
      trust: 22,
      awe: 20,
      jealousy: 3,
      corruption: 10,
      romanceStage: "Acquaintance",
      level: 4,
      bio: "Sunlit forge artisan draped in heat-kissed silk, crafting spirit blades by day and teasing tired warriors over spiced liquor by night.",
      backstory:
        "Master smith of the Volcanic Furnaces whose golden hammer forged half the Ashen Wastes' spirit sabres. Warm-hearted, curvaceous, and utterly fearless.",
      personalityTags: ["Fiery Artisan", "Warm Sensuality", "Bold Tease"],
      favoriteThings: ["Volcanic embers", "Spiced amber ale", "Broad shoulders"],
      petPeeves: ["Chipped blades", "Cold attitudes", "Broken tools"],
      spicyQuirk: "Sweat-glistened collarbones and bare forearms resting right against your chest while asking if your 'blade' needs tempering.",
      likes: ["tieshan", "hanfeng", "yanfeiyan"],
      dislikes: ["qingmo"],
      interRomance: {
        partnerId: "tieshan",
        status: "bonded",
        note: "Partnered with Tie Shan at the furnace for years—sparring as loudly as their hammers.",
      },
    },
    {
      id: "tieshan",
      name: "Tie Shan",
      title: "Iron Mountain Bastion",
      sectRole: "Shield General",
      gender: "male",
      recruited: false,
      homeRealmId: "ashen_blade_wastes",
      recruitCostStones: 215,
      recruitHint: "Recruit from Ashen Blade Wastes (Gate Lv.3)",
      portraitUrl: IMG.tieshan,
      bg: "#241d19",
      combatRole: "Vanguard",
      signatureSkill: "Unbreakable Bastion Roar",
      basePower: 132,
      affection: 20,
      trust: 26,
      awe: 20,
      jealousy: 0,
      corruption: 0,
      romanceStage: "Acquaintance",
      level: 4,
      bio: "Towering scarred elder brother whose shield turns aside calamity strikes. Steady as granite and deeply devoted to Yan Ming.",
      backstory:
        "Stood alone in a volcanic breach for three days holding back a beast tide so Yan Ming's forge town could evacuate safely.",
      personalityTags: ["Iron Shield", "Devoted Brother", "Unbreakable"],
      favoriteThings: ["Heavy ironwork", "Yan Ming's stew", "Protecting the line"],
      petPeeves: ["Cowardly ambushes", "Shoddy armor", "Cruelty to artisans"],
      likes: ["yanming", "hanfeng", "baizhan"],
      dislikes: ["yanluo"],
      interRomance: {
        partnerId: "yanming",
        status: "bonded",
        note: "Never steps onto a battlefield without a talisman forged by Yan Ming.",
      },
    },
    {
      id: "fengling",
      name: "Demoness Feng Ling",
      title: "Ashen Wastes War-Queen",
      sectRole: "Domain Warlord",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Blood Orchids, Demon Pills & Battle Stones",
      homeRealmId: "ashen_blade_wastes",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Ashen Blade Wastes to visit her Fortress Domain",
      portraitUrl: IMG.fengling,
      bg: "#301622",
      combatRole: "Vanguard",
      signatureSkill: "Crimson Scorched Sky",
      basePower: 265,
      affection: 18,
      trust: 16,
      awe: 32,
      jealousy: 8,
      corruption: 50,
      romanceStage: "Acquaintance",
      level: 8,
      bio: "Bold war-queen presiding over the Ashen Wastes fortress. She remains commanding her molten legions, greeting your visits inside her crimson war tent with spoils and heated devotion.",
      backstory:
        "Conquered twelve mercenary banners before turning twenty-five, ruling the volcanic frontier in gilded war-silks that leave spectators breathless.",
      personalityTags: ["War-Queen", "Domain Sovereign", "Fierce Glamour"],
      favoriteThings: ["Conquest banners", "Molten spirit wine", "Overwhelming victors"],
      petPeeves: ["Siege tyrants", "Weak excuses", "Indecision"],
      spicyQuirk: "Unbuckles her heavy gold war-pauldron the instant the tent flaps close, pulling you onto the tiger-pelt divan by your collar.",
      likes: ["duguxue", "yanfeiyan", "chilian"],
      dislikes: ["yunxi"],
    },

    // =========================================================
    // REALM 7: VELVET ABYSS CITADEL (Gate Lv.4)
    // =========================================================
    {
      id: "meiying",
      name: "Mei Ying",
      title: "Nine-Tails Illusionist",
      sectRole: "Phantom Enchantress",
      gender: "female",
      recruited: false,
      homeRealmId: "velvet_abyss_citadel",
      recruitCostStones: 290,
      recruitHint: "Recruit from Velvet Abyss Citadel (Gate Lv.4)",
      portraitUrl: IMG.meiying,
      bg: "#2d152c",
      combatRole: "Tactician",
      signatureSkill: "Fox-Fire Velvet Dream",
      basePower: 146,
      affection: 24,
      trust: 14,
      awe: 24,
      jealousy: 10,
      corruption: 60,
      romanceStage: "Acquaintance",
      level: 5,
      bio: "Bewitching fox-lineage demoness who adores velvet decadence, midnight whispers, and watching proud saints fall under your spell.",
      backstory:
        "Last noble scion of the Nine-Tails Illusion Clan. She survived abyssal politics by turning desire itself into a weapon—until meeting a villain even more intoxicating than she.",
      personalityTags: ["Fox Temptress", "Pure Allure", "Jealous Kitten"],
      favoriteThings: ["Velvet pillows", "Fox-fire lanterns", "Corruption games"],
      petPeeves: ["Prudish saints", "Being ignored", "Cold nights alone"],
      spicyQuirk: "Traces soft circles over your chest with a shimmering violet fox-tail whenever another woman enters the courtyard.",
      likes: ["chilian", "waner", "yanluo"],
      dislikes: ["qingxue", "luchen"],
    },
    {
      id: "shuyao",
      name: "Shu Yao",
      title: "Twilight Ghost-Cloak",
      sectRole: "Nether Tactician",
      gender: "female",
      recruited: false,
      homeRealmId: "velvet_abyss_citadel",
      recruitCostStones: 280,
      recruitHint: "Recruit from Velvet Abyss Citadel (Gate Lv.4)",
      portraitUrl: IMG.shuyao,
      bg: "#22162e",
      combatRole: "Tactician",
      signatureSkill: "Soul-Veil Eclipse",
      basePower: 144,
      affection: 16,
      trust: 16,
      awe: 26,
      jealousy: 5,
      corruption: 45,
      romanceStage: "Stranger",
      level: 5,
      bio: "Quiet silver-bell necromancer draped in dark gossamer. Fiercely possessive once claimed, guarding your shadow like a phantom bride.",
      backstory:
        "Born beneath a crimson eclipse and raised among abyssal soul-lanterns. Rarely speaks above a murmur, yet her devotion borders on haunting obsession.",
      personalityTags: ["Gossamer Mystic", "Possessive Shadow", "Haunting Beauty"],
      favoriteThings: ["Silver spirit bells", "Eclipse nights", "Possessive promises"],
      petPeeves: ["Blinding sunlight", "Loud braggarts", "Broken vows"],
      spicyQuirk: "Drapes translucent dark gossamer over both of you from behind without a sound, resting her cool cheek against your neck.",
      likes: ["huaqian", "qingmo", "qingcheng"],
      dislikes: ["yaoling"],
    },
    {
      id: "yanluo",
      name: "Yan Luo",
      title: "Nether-Blade Enforcer",
      sectRole: "Abyssal Executioner",
      gender: "male",
      recruited: false,
      homeRealmId: "velvet_abyss_citadel",
      recruitCostStones: 300,
      recruitHint: "Recruit from Velvet Abyss Citadel (Gate Lv.4)",
      portraitUrl: IMG.yanluo,
      bg: "#1f1326",
      combatRole: "Vanguard",
      signatureSkill: "Ten-Deaths Shadow Guillotine",
      basePower: 152,
      affection: 14,
      trust: 18,
      awe: 28,
      jealousy: 0,
      corruption: 65,
      romanceStage: "Acquaintance",
      level: 5,
      bio: "Rival demonic enforcer who knelt to your greater Sovereign aura. Utterly lethal in realm raids and unapologetically ruthless.",
      backstory:
        "Hunted down seven rogue demonic elders across the Abyssal Wastes before bowing his bloodied sabre to your superior Sovereign aura.",
      personalityTags: ["Abyssal Executioner", "Ruthless Blade", "Fearless Enforcer"],
      favoriteThings: ["Decisive conquests", "Abyssal blood-wine", "Zero mercy"],
      petPeeves: ["Sanctimonious speeches", "Mercy to traitors", "Weak hesitation"],
      likes: ["duguxue", "meiying", "xiewuyou"],
      dislikes: ["baizhan", "guwen", "yunxi"],
    },
    {
      id: "yemo",
      name: "Empress Ye Mo",
      title: "Velvet Abyss Matriarch",
      sectRole: "Domain Empress",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Demon Pills, Lotus Incense & Abyss Stones",
      homeRealmId: "velvet_abyss_citadel",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Velvet Abyss Citadel; finish her 3-Stage Questline to invite her",
      portraitUrl: IMG.yemo,
      bg: "#2b1026",
      combatRole: "Tactician",
      signatureSkill: "Abyssal Velvet Decree",
      basePower: 285,
      affection: 22,
      trust: 16,
      awe: 34,
      jealousy: 12,
      corruption: 70,
      romanceStage: "Acquaintance",
      level: 8,
      bio: "Sovereign demoness enthroned atop obsidian spires. Complete her 3-stage Velvet Throne Covenant to persuade the Abyss Empress herself to join your personal vanguard.",
      backstory:
        "Ruled the Velvet Abyss Citadel through dazzling cruelty and velvet opulence until Cardinal Yin tried to usurp her crown. Proud, sensual, and endlessly thrilling to tame.",
      personalityTags: ["Abyss Empress", "Questline Recruitable", "Opulent Siren"],
      favoriteThings: ["Obsidian silk", "Velvet incense", "Power plays"],
      petPeeves: ["Traitors", "Boring orthodox robes", "Modesty"],
      spicyQuirk: "Tilts your chin gently with a gilded nail before whispering that even an Empress enjoys kneeling in private.",
      likes: ["meiying", "chilian", "qingcheng"],
      dislikes: ["huaqing"],
    },

    // =========================================================
    // REALM 8: UPPER REALM SOVEREIGN CITADEL (Gate Lv.5)
    // =========================================================
    {
      id: "shenyi",
      name: "Shen Yi",
      title: "Nine-Heavens Sword Fairy",
      sectRole: "Celestial Sword",
      gender: "female",
      recruited: false,
      homeRealmId: "immortal_citadel",
      recruitCostStones: 380,
      recruitHint: "Recruit from Upper Realm Citadel (Gate Lv.5)",
      portraitUrl: IMG.shenyi,
      bg: "#18243a",
      combatRole: "Vanguard",
      signatureSkill: "Heaven-Splitting Starlight",
      basePower: 168,
      affection: 14,
      trust: 22,
      awe: 26,
      jealousy: 4,
      corruption: -35,
      romanceStage: "Stranger",
      level: 6,
      bio: "Transcendent Upper Realm prodigy in floating white ribbons. Turning such a pure celestial maiden into your devoted lover is peak Fated Villain bliss.",
      backstory:
        "Proclaimed the cleanest sword-jade of the Upper Heavens—until she witnessed the corrupt tribunal bow to your cunning and realized righteousness belonged to whoever shaped destiny.",
      personalityTags: ["Celestial Fairy", "Pure Temptation", "Starlight Sword"],
      favoriteThings: ["Cloud-top dawn", "Celestial cranes", "Honest strength"],
      petPeeves: ["Upper-court rot", "Empty decrees", "Cruel deceit"],
      spicyQuirk: "When her immaculate white celestial ribbons come undone in your pavilion, she hides her burning face against your shoulder.",
      likes: ["huaqing", "qingxue", "xiuyin"],
      dislikes: ["yanluo", "meiying"],
    },
    {
      id: "qingmo",
      name: "Qing Mo",
      title: "Ink-Lotus Elder",
      sectRole: "Upper Court Chronicler",
      gender: "female",
      recruited: false,
      homeRealmId: "immortal_citadel",
      recruitCostStones: 360,
      recruitHint: "Recruit from Upper Realm Citadel (Gate Lv.5)",
      portraitUrl: IMG.qingmo,
      bg: "#1a2030",
      combatRole: "Support",
      signatureSkill: "Scroll of Eternal Seals",
      basePower: 160,
      affection: 16,
      trust: 20,
      awe: 26,
      jealousy: 4,
      corruption: 5,
      romanceStage: "Stranger",
      level: 6,
      bio: "Aristocratic court archivist who records dynastic rise and fall—until you rewrite her ledger with your own name.",
      backstory:
        "Keeper of the Upper Citadel's imperial annals whose calligraphy holds binding Dao authority. Cool, aristocratic, and secretly intoxicated by watching history bend to your will.",
      personalityTags: ["Aristocratic Scholar", "Calligraphy Sovereign", "Refined"],
      favoriteThings: ["Fine inkstones", "Imperial poetry", "Midnight debates"],
      petPeeves: ["Blotted scrolls", "Illiterate brutes", "Disorder"],
      spicyQuirk: "Absently draws tiny ink-lotus sigils along your bare collarbone while reciting forbidden court history.",
      likes: ["xiuyin", "shuyao", "qingcheng"],
      dislikes: ["yanming"],
    },
    {
      id: "lingxiao",
      name: "Ling Xiao",
      title: "Upper Heavens Marshal",
      sectRole: "Grand Commander",
      gender: "male",
      recruited: false,
      homeRealmId: "immortal_citadel",
      recruitCostStones: 390,
      recruitHint: "Recruit from Upper Realm Citadel (Gate Lv.5)",
      portraitUrl: IMG.lingxiao,
      bg: "#1b2436",
      combatRole: "Vanguard",
      signatureSkill: "Astral Halberd Judgment",
      basePower: 175,
      affection: 15,
      trust: 22,
      awe: 28,
      jealousy: 0,
      corruption: -10,
      romanceStage: "Acquaintance",
      level: 6,
      bio: "Golden-tier Upper Realm prince-general who betrayed the corrupt tribunal to swear brotherhood under your rising Sovereign banner.",
      backstory:
        "Scion of an Upper Star Marquisate who grew sick of Patriarch Cang's rigged trials and joined your banner to carve out a truer dynasty.",
      personalityTags: ["Upper Marshal", "Golden Halberd", "Sworn Commander"],
      favoriteThings: ["Cloud campaigns", "Honest brothers", "Starlight steel"],
      petPeeves: ["Tribunal politics", "Backstabbing elders", "Sloth"],
      likes: ["yanfeiyan", "luchen", "huaqing"],
      dislikes: ["yanluo"],
    },
    {
      id: "moqing",
      name: "Mo Qing",
      title: "Star-Vein Oracle",
      sectRole: "Astrolabe Tactician",
      gender: "male",
      recruited: false,
      homeRealmId: "immortal_citadel",
      recruitCostStones: 370,
      recruitHint: "Recruit from Upper Realm Citadel (Gate Lv.5)",
      portraitUrl: IMG.moqing,
      bg: "#171c2e",
      combatRole: "Tactician",
      signatureSkill: "Heavenly Fate Reversal",
      basePower: 165,
      affection: 16,
      trust: 20,
      awe: 28,
      jealousy: 0,
      corruption: 15,
      romanceStage: "Acquaintance",
      level: 6,
      bio: "Serene astrolabe sage who reads destiny threads and chose to hitch his star to the greatest anomaly of the era—you.",
      backstory:
        "Blindfolded half his youth watching stars shift above the Citadel until he saw your shadow devour three Chosen Ones' fate halos in one night.",
      personalityTags: ["Fate Oracle", "Calm Sage", "Loyal Strategist"],
      favoriteThings: ["Star maps", "Unpredictable anomalies", "Quiet tea"],
      petPeeves: ["Blind superstition", "Ignoring omens", "Noise"],
      likes: ["guwen", "xiewuyou", "qingmo"],
      dislikes: ["duguxue"],
    },
    {
      id: "huaqing",
      name: "Empress Hua Qing",
      title: "Upper Citadel Sovereign",
      sectRole: "Domain Empress",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Tribulation Pills, Supreme Qi & Celestial Wealth",
      homeRealmId: "immortal_citadel",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Upper Realm Citadel to visit her Cloud Throne",
      portraitUrl: IMG.huaqing,
      bg: "#262018",
      combatRole: "Tactician",
      signatureSkill: "Nine-Heavens Sovereign Crown",
      basePower: 310,
      affection: 18,
      trust: 18,
      awe: 34,
      jealousy: 10,
      corruption: 0,
      romanceStage: "Acquaintance",
      level: 9,
      bio: "Pinnacle Empress of the Upper Realm Citadel. Whether she rules beside you in velvet alliance or bends beneath your sovereign authority, her cloud palace yields supreme treasures on your visits.",
      backstory:
        "Crowned Empress of the Upper Heavens whose golden robes command a thousand lower sects. Only one man has ever dared cross her cloud threshold uninvited—and walk out with her heart.",
      personalityTags: ["Heavenly Empress", "Domain Sovereign", "Supreme Majesty"],
      favoriteThings: ["Golden crowns", "Celestial nectar", "Equal Emperors"],
      petPeeves: ["Tribunal arrogance", "Weaklings", "Disrespect"],
      spicyQuirk: "Commands all palace guards out of the cloud hall before slowly slipping off her golden crown beside your silk cushion.",
      likes: ["fengzhi", "shenyi", "lingxiao"],
      dislikes: ["yemo", "yanluo"],
    },

    // =========================================================
    // REALM 9: STARFALL CELESTIAL COURT (Gate Lv.6)
    // =========================================================
    {
      id: "xinglan",
      name: "Saintess Xing Lan",
      title: "Starfall Celestial Maiden",
      sectRole: "Domain Saintess",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Breakthrough Boost, Jade Lotuses & Astral Power",
      homeRealmId: "starfall_celestial_court",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Starfall Court; finish her 3-Stage Questline to invite her",
      portraitUrl: IMG.xinglan,
      bg: "#1b1d36",
      combatRole: "Tactician",
      signatureSkill: "Meteorite Destiny Decree",
      basePower: 340,
      affection: 18,
      trust: 20,
      awe: 34,
      jealousy: 8,
      corruption: -20,
      romanceStage: "Acquaintance",
      level: 10,
      bio: "Radiant Starfall Saintess reading celestial constellations atop silver spires. Complete her Starfall Destiny Seal questline to coax this supreme maiden into your personal vanguard.",
      backstory:
        "Born under a falling star cluster with cosmic silver-gold eyes that foresee dynastic collapse. She foresaw your dark rise in the heavens—and chose to meet her fated storm in person.",
      personalityTags: ["Celestial Saintess", "Questline Recruitable", "Star Oracle"],
      favoriteThings: ["Meteor showers", "Pristine Jade Lotuses", "Fated encounters"],
      petPeeves: ["Astrolabe sabotage", "Petty greed", "Cowardly fate"],
      spicyQuirk: "Whispers prophecies inches from your lips while tracing constellations down your chest beneath falling starlight.",
      likes: ["huaqing", "shenyi", "moqing"],
      dislikes: ["chiyue", "yanluo"],
    },

    // =========================================================
    // REALM 10: CRIMSON ECLIPSE ABYSS (Gate Lv.7)
    // =========================================================
    {
      id: "chiyue",
      name: "Matriarch Chi Yue",
      title: "Crimson Eclipse Demon Sovereign",
      sectRole: "Apex Domain Matriarch",
      gender: "female",
      recruited: false,
      staysInDomain: true,
      domainBenefitLabel: "+Supreme Tribulation Pills, Orchids & Sovereign Qi",
      homeRealmId: "crimson_eclipse_abyss",
      recruitCostStones: 0,
      recruitHint: "Help or Dominate Crimson Eclipse Abyss to visit her Apex Throne",
      portraitUrl: IMG.chiyue,
      bg: "#321020",
      combatRole: "Tactician",
      signatureSkill: "Blood-Eclipse Eternal Crown",
      basePower: 420,
      affection: 20,
      trust: 14,
      awe: 38,
      jealousy: 12,
      corruption: 80,
      romanceStage: "Acquaintance",
      level: 12,
      bio: "Apex Matriarch of the Crimson Eclipse Abyss—the pinnacle demon sovereign of the Nine Provinces. Ruling her scarlet domain at your word, she rewards your visits with supreme demonic elixirs and breathless devotion.",
      backstory:
        "Outlived three Immortal Monarchs by turning the Abyssal Eclipse itself into her throne room. Draped in sheer scarlet-gold eclipse silk, she bows to no heaven—save the one Sovereign bold enough to conquer her.",
      personalityTags: ["Apex Demon Matriarch", "Domain Sovereign", "Crimson Eclipse"],
      favoriteThings: ["Blood-moon eclipses", "Fearless Emperors", "Forbidden elixirs"],
      petPeeves: ["Orthodox hypocrisy", "Timid courtiers", "Broken oaths"],
      spicyQuirk: "Pulls you straight onto her scarlet eclipse throne, purring that a true Heavenly Monarch takes whatever crown he desires.",
      likes: ["yemo", "chilian", "waner"],
      dislikes: ["xinglan", "yunxi"],
    },
  ];
}

export function computePartySynergy(party: Companion[]): {
  bonusPct: number;
  label: string | null;
} {
  if (party.length < 2) return { bonusPct: 0, label: null };
  const [a, b] = party;
  if (
    a.interRomance?.partnerId === b.id ||
    b.interRomance?.partnerId === a.id
  ) {
    return { bonusPct: 20, label: `Resonant Bond (${a.name} & ${b.name})` };
  }
  if (a.likes.includes(b.id) || b.likes.includes(a.id)) {
    return { bonusPct: 14, label: `Allied Synergy (${a.name} & ${b.name})` };
  }
  if (a.dislikes.includes(b.id) || b.dislikes.includes(a.id)) {
    return { bonusPct: 8, label: `Rival Fury (${a.name} vs ${b.name})` };
  }
  return { bonusPct: 5, label: `Coordinated Pair` };
}

export function generateSectPulseEvent(
  companions: Companion[],
  day: number
): SectPulseEvent | null {
  const active = companions.filter((c) => c.recruited);
  if (active.length < 2) return null;

  const activeMap = new Map(active.map((c) => [c.id, c]));

  const candidates: {
    actor: Companion;
    target: Companion;
    kind: SectPulseEvent["kind"];
  }[] = [];

  for (const c of active) {
    if (c.interRomance && activeMap.has(c.interRomance.partnerId)) {
      candidates.push({
        actor: c,
        target: activeMap.get(c.interRomance.partnerId)!,
        kind: "crush",
      });
    }
    for (const dId of c.dislikes) {
      const t = activeMap.get(dId);
      if (t) {
        candidates.push({
          actor: c,
          target: t,
          kind: c.gender === "female" && t.gender === "female" ? "jealousy" : "spar",
        });
      }
    }
    for (const lId of c.likes) {
      const t = activeMap.get(lId);
      if (t) {
        candidates.push({
          actor: c,
          target: t,
          kind: c.gender === "male" || t.gender === "male" ? "spar" : "tea",
        });
      }
    }
  }

  let pair = candidates[Math.floor(Math.random() * candidates.length)];
  if (!pair) {
    const shuffled = [...active].sort(() => Math.random() - 0.5);
    pair = {
      actor: shuffled[0],
      target: shuffled[1],
      kind: "banter",
    };
  }

  const { actor, target, kind } = pair;
  const id = `pulse_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  if (kind === "crush") {
    return {
      id,
      actorId: actor.id,
      targetId: target.id,
      kind: "crush",
      title: `Quiet Sparks: ${actor.name} & ${target.name}`,
      summary: `${actor.name} lingers near ${target.name} beneath the lantern eaves, passing a folded silk sleeve with an unmistakable flush. ${actor.interRomance?.note ?? ""}`,
      day,
      resolved: false,
      choices: [
        {
          label: "Bless their bond & leave them wine",
          outcomeText: `Both smile warmly at your generosity. Their mutual bond deepens while their loyalty to your sect surges.`,
          actorAff: 4,
          targetAff: 4,
          actorTrust: 6,
          targetTrust: 6,
          righteous: 4,
          deepenInterRomance: true,
        },
        {
          label: "[Fated Villain] Interrupt smoothly & claim their attention",
          outcomeText: `With one velvet remark, you draw ${target.name}'s gaze straight onto yourself—leaving ${actor.name} clenching their fist in quiet frustration.`,
          actorAff: -2,
          targetAff: 7,
          actorJeal: 8,
          demon: 5,
          breakInterRomance: true,
        },
        {
          label: "Observe quietly from the corridor",
          outcomeText: `You memorize every nuance of their unspoken feelings for future leverage.`,
          stones: 15,
        },
      ],
    };
  }

  if (kind === "jealousy") {
    return {
      id,
      actorId: actor.id,
      targetId: target.id,
      kind: "jealousy",
      title: `Pavilion Friction: ${actor.name} vs ${target.name}`,
      summary: `Frost hangs in the courtyard as ${actor.name} and ${target.name} trade razor-sharp barbs over who deserves to escort you tonight.`,
      day,
      resolved: false,
      choices: [
        {
          label: "Invite both for moonlit tea together",
          outcomeText: `Neither yields an inch, yet both soften slightly when you pour tea for each of them equally.`,
          actorAff: 4,
          targetAff: 4,
          actorJeal: -5,
          targetJeal: -5,
          righteous: 3,
        },
        {
          label: "Whisper praise to one & stoke their rivalry",
          outcomeText: `Their eyes lock with competitive fire—both vow to outdo the other for your favor.`,
          actorAff: 5,
          targetAff: 2,
          actorJeal: 6,
          targetJeal: 8,
          demon: 4,
        },
      ],
    };
  }

  if (kind === "spar") {
    return {
      id,
      actorId: actor.id,
      targetId: target.id,
      kind: "spar",
      title: `Martial Spar: ${actor.name} & ${target.name}`,
      summary: `Steel rings across the Martial Arena as ${actor.name} tests ${target.name}'s guard in front of cheering outer disciples.`,
      day,
      resolved: false,
      choices: [
        {
          label: "Step in & demonstrate Sovereign technique",
          outcomeText: `Your effortless stance halts both blades at once, earning deep martial awe from both.`,
          actorAff: 4,
          targetAff: 4,
          actorTrust: 4,
          targetTrust: 4,
          stones: 20,
        },
        {
          label: "Wager a jar of Spirit Wine on the victor",
          outcomeText: `Laughter echoes across the arena as both fight twice as hard to impress you.`,
          actorAff: 5,
          targetAff: 5,
          stones: 30,
        },
      ],
    };
  }

  return {
    id,
    actorId: actor.id,
    targetId: target.id,
    kind: "tea",
    title: `Jade Terrace Tea: ${actor.name} & ${target.name}`,
    summary: `${actor.name} and ${target.name} are sharing spiced tea and trading rumors about rival sects and your latest exploits.`,
    day,
    resolved: false,
    choices: [
      {
        label: "Join them & share sect plans",
        outcomeText: `They welcome you warmly at the table, sharing gossip and genuine affection.`,
        actorAff: 5,
        targetAff: 5,
        actorTrust: 4,
        targetTrust: 4,
      },
      {
        label: "Send sweet lotus pastries from afar",
        outcomeText: `Both appreciate your thoughtful gesture, raising their fondness for you.`,
        actorAff: 4,
        targetAff: 4,
        righteous: 2,
      },
    ],
  };
}

export function buildLocalGatheringTurn(
  invited: Companion[],
  occasion: GatheringOccasion,
  playerLine: string | undefined,
  alignType: AlignmentType
): {
  turn: GatheringTurn;
  followUpChoices: DialogueOption[];
  deltas: Record<string, { affection: number; trust: number; awe: number; jealousy: number }>;
} {
  const isTryst = occasion === "tryst";
  const deltas: Record<
    string,
    { affection: number; trust: number; awe: number; jealousy: number }
  > = {};

  const beats: GatheringBeat[] = invited.slice(0, 4).map((c, idx) => {
    const other = invited[(idx + 1) % invited.length];
    const dislikesOther = other && c.dislikes.includes(other.id);
    const likesOther = other && (c.likes.includes(other.id) || c.interRomance?.partnerId === other.id);

    let text = "";
    let innerThought = "";

    if (isTryst && c.gender === "female") {
      text =
        idx === 0
          ? `*She leans close against your shoulder as the silk canopy lowers, her fingertips tracing your collar.* "If we're sharing tonight, then don't hold back..."`
          : dislikesOther
          ? `*Glancing across the cushions at ${other.name}, she smiles wickedly and steals your chin with two fingers.* "Look at me first—let ${other.name} wait her turn."`
          : `*Her breath warms your cheek beside ${other?.name ?? "the lantern"}.* "Together beneath one veil... you truly know how to spoil us."`;
      innerThought = "My heart is hammering—even with the others here, I can't look away from him.";
      deltas[c.id] = { affection: 7, trust: 2, awe: 2, jealousy: dislikesOther ? 4 : -3 };
    } else if (occasion === "hotspring") {
      text = dislikesOther
        ? `*Steam curls over her shoulders as she eyes ${other.name} across the spirit pool.* "The spring is wide enough, ${other.name}—though some of us clearly came to monopolize our host."`
        : likesOther
        ? `*She splashes warm spirit water gently toward ${other.name} with a playful laugh.* "Careful, Sovereign—if you relax too much between us, you'll never leave this pool."`
        : `*Resting her arms along the carved jade rim, she watches mist drift across your collarbone.* "Every meridian feels reborn in this spring."`;
      innerThought = "The heat of the spring has nothing on the way he's watching us.";
      deltas[c.id] = { affection: 5, trust: 3, awe: 1, jealousy: dislikesOther ? 3 : -2 };
    } else if (occasion === "council") {
      text =
        c.gender === "male"
          ? `*He sets down his porcelain cup with steady resolve.* "Say the word, Brother, and our vanguard will crush their outer gates before dawn—even ${other?.name ?? "the elders"} won't slow us."`
          : dislikesOther
          ? `*Tapping her sleeve thoughtfully, she smirks at ${other.name}.* "Brute force is charming, ${other.name}, yet intelligence still wins provinces."`
          : `*She traces the border map beside your hand.* "With this alliance seated at one table, no rival sect in the Nine Provinces can touch us."`;
      innerThought = "With him commanding the table, victory feels inevitable.";
      deltas[c.id] = { affection: 2, trust: 5, awe: 4, jealousy: 0 };
    } else {
      text =
        c.gender === "male"
          ? `*Raising a brimming jade goblet toward you and ${other?.name ?? "the hall"}.* "To rising higher than every arrogant elder in the mountain—drink!"`
          : dislikesOther
          ? `*Swirling crimson wine in her cup while casting a sidelong glance at ${other.name}.* "Interesting guest list tonight... Tell me, which of us poured the sweeter cup?"`
          : likesOther
          ? `*Clinking her jade cup softly against ${other.name}'s before smiling at you.* "When the courtyard gathers like this, even cultivating feels effortless."`
          : alignType === "villain"
          ? `*She lowers her lashes over the candlelight.* "Half the sect thinks you're a saint, yet here we sit drinking to your next conquest."`
          : `*Warm lantern light softens her expression.* "Moments like this make every bitter tribulation worth enduring."`;
      innerThought = dislikesOther
        ? `Why does ${other?.name} always sit closest to him?`
        : "I'm genuinely glad I accepted this invitation tonight.";
      deltas[c.id] = { affection: 4, trust: 3, awe: 1, jealousy: dislikesOther ? 4 : -2 };
    }

    return {
      id: `beat_${Date.now()}_${idx}`,
      speakerId: c.id,
      speakerName: c.name,
      text,
      innerThought,
      towardName: other && other.id !== c.id ? other.name : undefined,
    };
  });

  const narratorNote = isTryst
    ? "*The fragrant lotus candles gutter low behind layers of embroidered crimson silk. Outside, night wind sweeps quietly over the bamboo eaves until dawn tints the courtyard gold... (Fade to Black)*"
    : occasion === "hotspring"
    ? "Warm mineral mist drifts across the moonlit Jade Spring as laughter and sharp banter mingle."
    : occasion === "council"
    ? "Lanterns illuminate province maps, jade tallies, and steel resolve across the war table."
    : "Spiced lotus wine flows freely beneath swaying golden lanterns in your private pavilion.";

  const followUpChoices: DialogueOption[] = [
    {
      tone: "charm",
      label: "Toast everyone & bridge old rivalries",
      prompt: "Leave sect feuds outside my door tonight. Drink with me, and let's see who laughs loudest by dawn.",
    },
    {
      tone: "intimate",
      label: "Pull the closest guest into a slow kiss",
      prompt: "Actions speak truer than wine. Come closer—let me reward the devotion in your eyes.",
    },
    {
      tone: "villain",
      label: "Unveil your next scheme over the wine",
      prompt: "Before sunrise, our rivals will tear each other apart while our pavilion takes their spirit veins.",
    },
  ];

  return {
    turn: {
      id: `turn_${Date.now()}`,
      playerLine,
      narratorNote,
      isFadeToBlack: isTryst,
      beats,
      timestamp: Date.now(),
    },
    followUpChoices,
    deltas,
  };
}

const REALM_GATE_MAP: Record<string, { gate: number; realmName: string }> = {
  azure_mist_valley: { gate: 0, realmName: "Azure Mist Spirit Valley" },
  crimson_lotus_gorge: { gate: 1, realmName: "Crimson Lotus Gorge" },
  jade_merchant_city: { gate: 1, realmName: "Jade Merchant Metropolis" },
  emerald_bamboo_sanctuary: { gate: 2, realmName: "Emerald Bamboo Sanctuary" },
  frostveil_domain: { gate: 2, realmName: "Frostveil Shattered Star Domain" },
  ashen_blade_wastes: { gate: 3, realmName: "Ashen Blade Wastes" },
  velvet_abyss_citadel: { gate: 4, realmName: "Velvet Abyss Citadel" },
  immortal_citadel: { gate: 5, realmName: "Upper Realm Sovereign Citadel" },
  starfall_celestial_court: { gate: 6, realmName: "Starfall Celestial Court" },
  crimson_eclipse_abyss: { gate: 7, realmName: "Crimson Eclipse Abyss" },
};

export function getCompanionArrivalInfo(
  c: Companion,
  buildings: Record<string, number>,
  realmIndex: number,
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">
): { arrived: boolean; requirementHint: string } {
  if (c.recruited || c.staysInDomain) {
    return { arrived: false, requirementHint: c.recruitHint };
  }

  // Custom early-sect arrivals (Lin Yue, Wan'er, Qingxue, Shen Lian, Ruoxi, Qingcheng)
  if (c.arrivalTrigger) {
    const trig = c.arrivalTrigger;
    const bLvl = trig.buildingId ? buildings[trig.buildingId] ?? 0 : 0;
    const metBuilding =
      trig.buildingId && trig.minBuildingLevel
        ? bLvl >= trig.minBuildingLevel
        : false;
    const metShadowAlt =
      c.id === "qingcheng" && (buildings.shadow_hall ?? 0) >= 1;
    const metRealm =
      trig.minRealmIndex !== undefined ? realmIndex >= trig.minRealmIndex : false;
    const metAlly =
      realmStatus[c.homeRealmId] === "allied" ||
      realmStatus[c.homeRealmId] === "dominated";

    if (metBuilding || metShadowAlt || metRealm || metAlly) {
      return { arrived: true, requirementHint: trig.hint };
    }
    return { arrived: false, requirementHint: trig.hint };
  }

  // Male martial brothers (Lu Chen opens at Arena Lv.1 or Realm 1)
  if (c.id === "luchen") {
    const arrived = (buildings.martial_arena ?? 0) >= 1 || realmIndex >= 1;
    return {
      arrived,
      requirementHint: "Construct Celestial Martial Arena Lv.1 OR reach Qi Condensation I",
    };
  }

  // All other 23 Realm Companions arrive once Mountain Gate opens their realm OR their realm is allied/dominated
  const gateLvl = buildings.grand_gate ?? 0;
  const info = REALM_GATE_MAP[c.homeRealmId] ?? { gate: 1, realmName: "Outer Provinces" };
  const realmClear =
    realmStatus[c.homeRealmId] === "allied" ||
    realmStatus[c.homeRealmId] === "dominated";

  if (gateLvl >= info.gate && (info.gate > 0 || realmIndex >= 1 || realmClear)) {
    return {
      arrived: true,
      requirementHint: `${info.realmName} emissary waiting at your Mountain Gate`,
    };
  }
  return {
    arrived: false,
    requirementHint:
      info.gate === 0
        ? `Reach Qi Condensation I (or build Grand Gate Lv.1) for ${info.realmName} visitors`
        : `Upgrade Grand Sect Mountain Gate to Lv.${info.gate} (${info.realmName})`,
  };
}

export function getCompanionRecruitSteps(
  c: Companion,
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">
) {
  if (c.recruitSteps && c.recruitSteps.length > 0) {
    return c.recruitSteps;
  }

  const realmFree =
    realmStatus[c.homeRealmId] === "allied" ||
    realmStatus[c.homeRealmId] === "dominated";
  const cost = realmFree ? 0 : c.recruitCostStones;

  return [
    {
      title: "1. Audience at the Mountain Gate",
      desc: `${c.name} (${c.title}) has heard rumors of your rising sect and seeks an audience beneath the gate lanterns.`,
      dialogueLine:
        c.gender === "male"
          ? `Stepping forward with a firm salute: "Your blade reputation precedes you, ${c.name}. Tell me what oath you seek inside my sect."`
          : `Welcoming ${c.name} into the courtyard: "You traveled far from your province. Speak plainly—what draws you to my Mountain Gate?"`,
      replyLine:
        c.gender === "male"
          ? `*${c.name} returns a sharp martial fist-salute.* "I'm tired of serving spineless elders. Show me a Sovereign with real ambition, and my ${c.signatureSkill} is yours."`
          : `*${c.name} studies you through lowered lashes with an intrigued smile.* "Every province whispers your name lately. Let's see if you're truly worthy of my ${c.signatureSkill}."`,
      innerThought: c.bio,
    },
    {
      title: realmFree ? "2. Realm Covenant Oath (Free)" : "2. Present Sect Induction Stipend",
      desc: realmFree
        ? `${c.homeRealmId.replace(/_/g, " ")} stands beneath your banner—welcome ${c.name} into your sect roster without cost.`
        : `Grant ${cost} Spirit Stones for courtyard quarters and supplies so ${c.name} joins your sect.`,
      reqStones: cost,
      dialogueLine:
        c.gender === "male"
          ? `"Take your quarters beside the Martial Arena. From today on, we march together, Brother."`
          : `"Accept this jade sect token and courtyard keys. Stand beside me, and the Nine Provinces will remember our name."`,
      replyLine:
        c.gender === "male"
          ? `*${c.name} claps your shoulder firmly.* "Say no more—wherever your banner points, I'll clear the vanguard!"`
          : `*${c.name} tucks the jade token gently into her sleeve.* "A wise invitation. You won't regret keeping me close~"`,
      innerThought: `${c.name} has formally joined Cloudpeak Sect and can now join raids or training expeditions.`,
    },
  ];
}

