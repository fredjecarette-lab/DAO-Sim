import {
  AlignmentType,
  Companion,
  DialogueOption,
  GatheringBeat,
  GatheringOccasion,
  GatheringTurn,
  SectPulseEvent,
} from "../types/game";

/**
 * What the court calls a companion sworn at the "Corrupted Devotee" rank (the saved key stays; the
 * story never calls anyone corrupted to her face). Each has her own; anyone else is a Sworn Blade.
 */
export const SWORN_TITLES: Record<string, string> = {
  waner: "Crimson Devotee",
  huaqian: "Sworn Blade",
  duguxue: "Heaven's Enemy",
  yingxue: "Hound of Cloudpeak",
  fengling: "Thirteenth Banner",
  fengzhi: "Shadow Empress",
};

/** A companion's formal rank as shown to the player. */
export function formalRankTitle(c: Pick<Companion, "id" | "formalRank">): string | undefined {
  if (c.formalRank === "Corrupted Devotee") return SWORN_TITLES[c.id] ?? "Sworn Blade";
  return c.formalRank;
}
import { COURT_SCENES, JOINT_SCENES, getCompanionPack } from "./companions";
import { missingCostars } from "./companions/costars";
import type { JointScene } from "../types/companionStory";
import { introLabel, introRead, storyBringsIn } from "./storyIntro";
import { withStepVariant } from "../game/stepVariants";
import { GATHERING_LINES, GATHERING_NARRATION, GATHERING_REPLIES, GATHERING_THOUGHTS, pickLine, type LineCase } from "./companions/gatheringLines";
import { INTERPLAY, REPLY_REACTIONS, SOLEMN_INTENTS, intentOfPrompt } from "./companions/gatheringReactions";

const IMG = {
  // 6 Early Sect Arrivals (Unified 3:4 Gufeng Ink-Brush & Watercolor Style)
  qingxue: "/src/assets/images/char_qingxue_base_1794906492930.webp",
  waner: "/src/assets/images/char_waner_base_1794906402409.webp",
  shenlian: "/src/assets/images/char_shenlian_mature_1795075696432.webp",
  ruoxi: "/src/assets/images/char_ruoxi_base_1794906494014.webp",
  qingcheng: "/src/assets/images/char_qingcheng_mature_1795076763209.webp",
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
  yanming: "/src/assets/images/char_yanming_mature_1795076763928.webp",
  meiying: "/src/assets/images/char_meiying_fox_1794843250799.webp",
  shuyao: "/src/assets/images/char_shuyao_ghost_1794843251126.webp",
  shenyi: "/src/assets/images/char_shenyi_fairy_1794843253223.webp",
  qingmo: "/src/assets/images/char_qingmo_scholar_1794843251487.webp",
  // 10 Realm Maidens & Sovereigns
  yunxi: "/src/assets/images/char_yunxi_base_1794906499492.webp",
  chilian: "/src/assets/images/char_chilian_base_1794906497864.webp",
  fengzhi: "/src/assets/images/char_fengzhi_princess_1794843150016.webp",
  xuanji: "/src/assets/images/char_xuanji_matron_1794843149640.webp",
  lengshuang: "/src/assets/images/char_lengshuang_queen_1794843153139.webp",
  fengling: "/src/assets/images/char_fengling_mature_1795076763391.webp",
  yemo: "/src/assets/images/char_yemo_mature_1795076764051.webp",
  huaqing: "/src/assets/images/char_huaqing_mature_1795075694013.webp",
  xinglan: "/src/assets/images/char_xinglan_base_1794906495925.webp",
  chiyue: "/src/assets/images/char_chiyue_mature_1795075694743.webp",
  // 10 Male Brothers, Tacticians & Generals
  luchen: "/src/assets/images/char_luchen_base_1794906499752.webp",
  hanfeng: "/src/assets/images/char_hanfeng_base_1794906498030.webp",
  xiewuyou: "/src/assets/images/char_xiewuyou_base_1794906501590.webp",
  baizhan: "/src/assets/images/char_baizhan_spear_1794843254540.webp",
  guwen: "/src/assets/images/char_guwen_mature_1795076764286.webp",
  yanfeiyan: "/src/assets/images/char_yanfeiyan_base_1794906499912.webp",
  tieshan: "/src/assets/images/char_tieshan_bastion_1794843254303.webp",
  yanluo: "/src/assets/images/char_yanluo_mature_1795075694323.webp",
  lingxiao: "/src/assets/images/char_lingxiao_marshal_1794843254553.webp",
  moqing: "/src/assets/images/char_moqing_mature_1795075696556.webp",
};

/** The roster with each companion's story pack applied (unique bios, ages, relations, recruit steps). */
export function createFullCompanionRoster(): Companion[] {
  return baseCompanionRoster().map(applyStoryPack);
}

function applyStoryPack(c: Companion): Companion {
  const p = getCompanionPack(c.id);
  if (!p) return c;
  return {
    ...c,
    title: p.title ?? c.title,
    sectRole: p.sectRole ?? c.sectRole,
    bio: p.bio,
    backstory: p.backstory,
    personalityTags: p.personalityTags,
    favoriteThings: p.favoriteThings,
    petPeeves: p.petPeeves,
    spicyQuirk: p.spicyQuirk ?? c.spicyQuirk,
    likes: p.likes,
    dislikes: p.dislikes,
    // The pack decides companion-to-companion romances (only the bible's pairs).
    interRomance: c.gender === "female" ? p.interRomance : undefined,
    recruitSteps: p.recruitSteps ?? c.recruitSteps,
  };
}

function baseCompanionRoster(): Companion[] {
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
            "Stepping out to meet her calmly: ‘You may rest inside Cloudpeak Sect. Tell me who dared pursue you up my mountain.’",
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
            "Pouring steaming Spirit Grass tea: ‘Take this courtyard room beside the herb terraces. Stay, and cultivate beside me.’",
          replyLine:
            "*Her cheeks tint warm pink as she clasps the jade token with both hands.* 'I'll mend every wound you suffer. Just don't abandon me like the others.'",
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
      bio: "Arrogant rival Lin Feng's gentle younger sister. Believes in your 'kindness', making her the sweetest prize for a Fated Villain or true Immortal.",
      backstory:
        "Born with a rare Gentle Dew Spirit Vein that kept her hot-headed brother Lin Feng alive during their childhood exile. When you subtly shield her from sect bullies while dismantling her brother's luck, her innocent devotion slowly turns all-consuming.",
      personalityTags: ["Devoted Innocent", "Corruptible Flower", "Gentle Healer"],
      favoriteThings: ["Warm broth", "Pressed lotus bookmarks", "Gentle praise"],
      petPeeves: ["Her brother's temper", "Cruel elders", "Being called naive"],
      spicyQuirk: "Clutches the hem of your robe whenever thunder rolls, and secretly craves the moment your polite restraint finally breaks.",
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
            "*She drops lightly onto the flagstones, smiling behind her silk fan.* 'Oh, please, nobody in this mountain sees past your saintly smile except me. Doesn't a mastermind need an accomplice?'",
          innerThought: "He didn't even blink. Oh, I'm going to enjoy serving beside this man.",
        },
        {
          title: "2. Seal the Velvet Pact",
          desc: "Provide Crimson travelling funds (or Blood Orchid essence) to bring her Velvet Nightmare arts into your sect.",
          reqStones: 25,
          dialogueLine:
            "Tossing her a pouch of Spirit Stones: ‘Settle into the east courtyard and keep your eyes on every hypocrite elder.’",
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
        "Illegitimate daughter of a shattered demonic marquis who infiltrated the outer sect wearing sheer crimson-trimmed silks. She spotted the predatory gleam beneath your saintly facade on day one, and immediately decided she wanted a front-row seat.",
      personalityTags: ["Velvet Tease", "Fated Villain Admirer", "Shameless"],
      favoriteThings: ["Watching hypocrites ruined", "Spiced plum wine", "Silk ribbons"],
      petPeeves: ["Preachy moralists", "Dull hesitation", "Timid men"],
      spicyQuirk: "Deliberately lets one sheer crimson shoulder slip off whenever she leans over your desk to whisper rumours.",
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
            "Inviting her inside calmly: ‘Examine my scriptures as long as you wish, Saintess. A true Dao fears no scrutiny.’",
          replyLine:
            "*Her frost-blue eyes narrow thoughtfully as she lowers her hilt an inch.* ‘Most outer prodigies stammer before me. Very well. Prove your foundation matches your composure.’",
          innerThought: "He didn't hide a single scroll... Why does his calm gaze unsettle me more than any blade?",
        },
        {
          title: "2. Exchange Sword Intent & Token",
          desc: "Demonstrate steady Qi circulation and gift a modest Spirit Stone offering for her Azure Peak escort.",
          reqStones: 35,
          dialogueLine:
            "Extending an engraved jade sect waist-tally: 'Trade Azure Peak's stale lectures for a seat beside my sword pavilion.'",
          replyLine:
            "*Her fingers brush yours cleanly as she accepts the cold jade.* ‘Do not mistake my staying for blind trust... I will be watching every move you make.’",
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
      bio: "Cold, proud, and sworn to the Righteous Path. Easily suspicious, yet strangely drawn to the shadows behind your calm smile.",
      backstory:
        "Orphaned during an ancient demonic border raid and raised atop Azure Peak as the sect's frost-hearted beacon of orthodoxy. Though she swore never to fall for courtly flattery, she secretly struggles with how effortlessly you see past her cold sword-veil.",
      personalityTags: ["Frosty Saintess", "Conflicted Loyalist", "Sword-Bound"],
      favoriteThings: ["Snow-petal jasmine tea", "Midnight sword forms", "Quiet candour"],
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
            "Bowing respectfully yet stepping close: ‘My cauldron awaits a true Grand Alchemist, Elder Shen. Stay and refine beside me.’",
          replyLine:
            "*A warm flush touches her cheek near the brazier light.* ‘Bold invitation... Most disciples fear my dual-essence formulas.’",
          innerThought: "Sixty years alone by cold furnaces, and his steady gaze already warms my pulse.",
        },
        {
          title: "2. Stock Her Apothecary Bench",
          desc: "Provide 2 Spirit Grass and 40 Spirit Stones to outfit Shen Lian's private alchemy wing.",
          reqHerbs: { grass: 2 },
          reqStones: 40,
          dialogueLine:
            "Placing fresh dew-kissed herbs in her palm: ‘Use anything in my garden. From tonight, this hall is yours.’",
          replyLine:
            "*Her fingers linger gently over your wrist as she tests your pulse.* ‘Your meridians run deep... Let me brew elixirs only the two of us will share.’",
          innerThought: "Let the orthodox elders gossip; I'm staying right here.",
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
      sectRole: "Blade Duellist",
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
            "Stepping into the ring unarmed: ‘Three exchanges, Lady Ruoxi. If you force me back one step, I bow.’",
          replyLine:
            "*Your palm deflects her glaive flat cleanly; she exhales hard, eyes blazing.* ‘Solid bone-tempering! You actually fight instead of hiding behind elders!’",
          innerThought: "Not bad at all... I finally found someone worth crossing blades with daily.",
        },
        {
          title: "2. Forge Her Arena Quarters",
          desc: "Outfit her weapon rack and sparring banner so she joins your vanguard.",
          reqStones: 45,
          dialogueLine:
            "Tossing a crimson-tasseled banner to her: ‘Guard my left flank when we march beyond the mountain.’",
          replyLine:
            "*She catches the banner with a fierce grin.* 'Deal. Point your spear at any arrogant clan; I'll break their front gate first.'",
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
        "Eldest heiress of a martial northern clan crushed by treacherous elders. She trains until dusk in sleeveless combat silks, determined never to bow again, unless beaten cleanly or out-commanded by a Sovereign worth kneeling to.",
      personalityTags: ["Proud Duellist", "Strength Worshipper", "Fierce Loyalty"],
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
            "Pouring amber wine calmly: ‘You came to trade secrets, Matriarch, or to see whether I am worth backing?’",
          replyLine:
            "*She tilts her chin, golden hairpin chimes chiming softly.* 'Clever tongue. Half the Upper Court underestimates you; let's see what you build from the shadows.'",
          innerThought: "Such dangerous poise in a young master... I must keep him close.",
        },
        {
          title: "2. Open the Inner Ledger Chamber",
          desc: "Provide 55 Spirit Stones to establish her Phoenix Intelligence wing inside your sect.",
          reqStones: 55,
          dialogueLine:
            "Handing over a sovereign seal: ‘Take the upper lantern wing. No rival moves across the Nine Provinces without our knowing.’",
          replyLine:
            "*She presses two warm fingers against your collarbone with a slow smile.* ‘Partner in intrigue, and whatever else tonight demands.’",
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
      bio: "Regal, sultry broker of Nine Provinces intelligence. Trades secrets for ambition and recognises a kindred predator immediately.",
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
        note: "Inner-court pillow-sisters who share midnight tea and jade pipa melodies while awaiting your step.",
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
      bio: "Noble young swordsman of Cloudpeak Sect who treats you as an inspiring senior brother, unaware of any schemes behind your courteous smile.",
      backstory:
        "Raised by travelling righteous sword-errants before entering Azure Mist Valley. Honest to a fault and the first shield beside you whenever ambush horns blow.",
      personalityTags: ["Sworn Brother", "Orthodox Blade", "Steadfast"],
      favoriteThings: ["Crisp sword dawn", "Clear spring wine", "Keeping oaths"],
      petPeeves: ["Poisoned daggers", "Bully elders", "Abandoning comrades"],
      likes: ["hanfeng", "yanfeiyan", "tieshan"],
      dislikes: ["waner", "xiewuyou"],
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
      bio: "Graceful Heavenly Maiden guarding Azure Mist Valley. She remains governing her misted palace, yet deep devotion can coax her to join your sect vanguard.",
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
        note: "Tenderly protective of Su Tang beneath the lantern pavilion; both eagerly share your evening favour.",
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
      bio: "Masked assassin in slit crimson silk who speaks in sparse, dangerous whispers, decoding plum-blossom ciphers until only your hand earns her quiet devotion.",
      backstory:
        "Trained from childhood in the Blood-Lotus Shadow Guild before slaying her own handler. She kills cleanly, wears backless slit-silk robes for mobility, and reserves her silent loyalty for a Sovereign bold enough to unmask her.",
      personalityTags: ["Sultry Assassin", "Slit-Silk Lethal", "Silent Shadow"],
      favoriteThings: ["Rooftop moonlight", "Oiled daggers", "Plum-blossom ink"],
      petPeeves: ["Noisy bells", "Sloppy targets", "Empty threats"],
      spicyQuirk: "Drops silently from the rafters straight behind your chair, pressing her warm hip against your shoulder instead of a blade.",
      likes: ["waner", "yingxue", "shuyao"],
      dislikes: ["luchen", "qinshuang"],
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
      bio: "Your sharpest male confidant and spymaster. Always smiling behind a gilded fan while framing rival prodigies on Cloudpeak's behalf.",
      backstory:
        "Disgraced scholar-minister who burned his academy's corrupt archives and vanished into Crimson Lotus Gorge. Loyal solely to a master who plays the Nine Provinces like a brutal weiqi board.",
      personalityTags: ["Ruthless Advisor", "Silver Fan", "Master Schemer"],
      favoriteThings: ["Weiqi ambushes", "Forged seals", "Bitter oolong"],
      petPeeves: ["Short-sighted brawlers", "Naive heroes", "Clumsy spies"],
      likes: ["moqing", "yanluo", "guwen"],
      dislikes: ["qingxue", "luchen", "hanfeng"],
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
      bio: "Tempting crimson demoness ruling the Lotus Gorge hot springs. Remain her protector or dominant master, or complete her pact to bring her fire into your vanguard.",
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
      bio: "Sharp-minded beauty commanding the city's auction houses. Values exclusivity, and can buy half a sect's loyalty with one flick of her sleeve.",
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
        "Bought her own freedom, and Ming Yue's, with blackmail gathered from intoxicated sect masters, then stayed at the Jade Pavilion purely because she loved controlling the room.",
      personalityTags: ["Seductive Broker", "Whispering Jewel", "Silken Grace"],
      favoriteThings: ["Orchid perfume", "Drunk elders' secrets", "Warm lantern nights"],
      petPeeves: ["Clumsy hands", "Boring guests", "Dry wine"],
      spicyQuirk: "Slips warm folded notes (and occasionally a scented silk garter) straight into your sleeve during crowded banquets.",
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
      bio: "Stoic spearman sworn to protect the merchant routes. Deeply honourable yet fiercely loyal to anyone who honours their bond.",
      backstory:
        "Former frontier cavalryman who escorted Zhao Linyu's treasure convoys through seven bandit passes with a single gilded spear.",
      personalityTags: ["Stoic Guardian", "Spear Captain", "Quiet Devotion"],
      favoriteThings: ["Polished spearheads", "Open roads", "Kept promises"],
      petPeeves: ["Highway extortion", "Betrayal", "Unnecessary bloodshed"],
      likes: ["yanfeiyan", "hanfeng", "tieshan"],
      dislikes: ["yanluo"],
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
        "Granddaughter of the Bamboo Formation Patriarch who locked herself inside the Mist Pavilion after an unjust tribunal, until you caught her attention.",
      personalityTags: ["Aloof Mystic", "Formation Genius", "Hidden Passion"],
      favoriteThings: ["Jade flutes", "Rain on bamboo", "Unraveled arrays"],
      petPeeves: ["Loud crowds", "Brute force", "Careless footwork"],
      spicyQuirk: "Behind her calm icy poise, one whispered compliment near her ear makes her miss a note, and reach for your sleeve.",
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
      bio: "Calm pill scholar who treats potion-craft as sacred art, and becomes your fiercest medical anchor on hard raids.",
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
      bio: "Blunt, fiery duel-addict whose lightning sabre crackles across the Martial Arena, demanding an equal sovereign strong enough to pin her blade and steal her breath.",
      backstory:
        "Struck by astral thunder as a child and forged into Frostveil's loudest vanguard. Straightforward, athletic, and secretly thrilled whenever you step into the ring to tame her storm.",
      personalityTags: ["Fiery Vanguard", "Lightning Sabre", "Passionate Rival"],
      favoriteThings: ["Full-power spars", "Spicy skewers", "Stormy nights"],
      petPeeves: ["Cowardly poison", "Passive waiting", "Sly teasing"],
      spicyQuirk: "Wears minimal leather-bound storm armour and gets hilariously flustered the moment your conversation leaves battle tactics.",
      likes: ["ruoxi", "yingxue", "yanming"],
      dislikes: ["huaqian", "xiewuyou"],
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
      spicyQuirk: "Shrugs off her heavy white wolf-fur cloak indoors to reveal sleek fitted winter-silks, and always sits right against your warmth.",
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
      bio: "Indomitable crimson-armoured general who swears blood-oaths only to a ruler worth bleeding for. Fiercely protective of Cloudpeak's war-brothers.",
      backstory:
        "Commanded the Northern Iron Legion until corrupt ministers starved his garrison. Now pledges his spear and crimson banner to your rising sect.",
      personalityTags: ["Crimson Marshal", "Blood-Oath Brother", "Frontline Lion"],
      favoriteThings: ["Unbroken battle lines", "Good steel", "Ironclad loyalty"],
      petPeeves: ["Backstabbing courtiers", "Retreating first", "Wasted lives"],
      likes: ["hanfeng", "luchen", "baizhan", "lingxiao"],
      dislikes: ["xiewuyou"],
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
        "Sole survivor of the cursed Dugu Bloodline Trial. Wild, raven-haired, and draped in torn crimson-black battle silks; she treats danger like intoxicating wine.",
      personalityTags: ["Wild Sword-Demoness", "Thrill Seeker", "Fierce"],
      favoriteThings: ["Lethal duels", "Strong liquor", "Dominant partners"],
      petPeeves: ["Cautious cowards", "Sermons", "Polite small talk"],
      spicyQuirk: "Bites her lower lip grinning whenever battle bloodlust rises, and demands an equally rough kiss afterward.",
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
      likes: ["qinshuang", "fengling", "hanfeng"],
      dislikes: ["qingmo"],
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
      bio: "Towering scarred elder brother whose shield turns aside calamity strikes. Steady as granite and fierce in defence of Cloudpeak's forge towns.",
      backstory:
        "Stood alone in a volcanic breach for three days holding back a beast tide so his frontier forge town could evacuate safely.",
      personalityTags: ["Iron Shield", "Devoted Brother", "Unbreakable"],
      favoriteThings: ["Heavy ironwork", "Hot camp stew", "Protecting the line"],
      petPeeves: ["Cowardly ambushes", "Shoddy armour", "Cruelty to artisans"],
      likes: ["hanfeng", "baizhan", "yanfeiyan"],
      dislikes: ["yanluo"],
    },
    {
      id: "fengling",
      name: "War-Queen Feng Ling",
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
        "Last noble scion of the Nine-Tails Illusion Clan. She survived abyssal politics by turning desire itself into a weapon, until meeting a villain even more intoxicating than she.",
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
        "Proclaimed the cleanest sword-jade of the Upper Heavens, until she witnessed the corrupt tribunal bow to your cunning and realised righteousness belonged to whoever shaped destiny.",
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
      bio: "Aristocratic court archivist who records dynastic rise and fall, until you rewrite her ledger with your own name.",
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
      bio: "Serene astrolabe sage who reads destiny threads and chose to hitch his star to the greatest anomaly of the era: you.",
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
        "Crowned Empress of the Upper Heavens whose golden robes command a thousand lower sects. Only one man has ever dared cross her cloud threshold uninvited, and walk out with her heart.",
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
        "Born under a falling star cluster with cosmic silver-gold eyes that foresee dynastic collapse. She foresaw your dark rise in the heavens, and chose to meet her fated storm in person.",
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
      bio: "Apex Matriarch of the Crimson Eclipse Abyss, the pinnacle demon sovereign of the Nine Provinces. Ruling her scarlet domain at your word, she rewards your visits with supreme demonic elixirs and breathless devotion.",
      backstory:
        "Outlived three Immortal Monarchs by turning the Abyssal Eclipse itself into her throne room. Draped in sheer scarlet-gold eclipse silk, she bows to no heaven, save the one Sovereign bold enough to conquer her.",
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
  // Strictly female-female harem pillow-sisters resonance (never male-female romance)
  if (
    a.gender === "female" &&
    b.gender === "female" &&
    (a.interRomance?.partnerId === b.id || b.interRomance?.partnerId === a.id)
  ) {
    return { bonusPct: 22, label: `Kindred hearts (${a.name} & ${b.name})` };
  }
  if (
    a.gender === "female" &&
    b.gender === "female" &&
    a.formalRank &&
    b.formalRank
  ) {
    return { bonusPct: 18, label: `Inner Court Consorts (${a.name} & ${b.name})` };
  }
  if (a.likes.includes(b.id) || b.likes.includes(a.id)) {
    return { bonusPct: 14, label: `Allied Synergy (${a.name} & ${b.name})` };
  }
  if (a.dislikes.includes(b.id) || b.dislikes.includes(a.id)) {
    return { bonusPct: 8, label: `Rival Fury (${a.name} vs ${b.name})` };
  }
  return { bonusPct: 5, label: `Coordinated Pair` };
}

/** Template scenes (no hand-written text for the pair) rest this long before the same pair gets one again. */
export const PULSE_TEMPLATE_REST_MS = 4 * 24 * 3600 * 1000;

const templateName = (title: string) => title.split(":")[0].replace(/\s*\(again\)\s*$/, "").trim();

/**
 * A new courtyard scene that isn't a repeat: never one already in the list, never a template scene
 * the same pair had recently, and never the same kind of scene twice in a row. If nothing fresh is
 * left, the courtyard is simply quiet (null).
 */

/**
 * The generic pulse scenes' conversations. Each entry is ONE exchange whose lines answer each other (playtest:
 * the ask and the answer came from separate lists with different picks, so answers didn't follow). One index
 * picks the whole exchange for a pair, the same whichever of the two speaks first (pairPick).
 * `intimate`: talks of a night with him; only when both women have shared their first night with him.
 */
type Named = (n: string) => string;
interface Exchange3 { a: Named; b: Named | string; c: string; intimate?: boolean }
interface Exchange2 { a: Named; b: Named | string; intimate?: boolean }

/** Crowned favourite and a fellow consort, both trusting (rival speaks, favourite answers, rival agrees). */
const FAV_WARM: Exchange3[] = [
  {
    a: (n) => `“The Golden Lotus Hairpin suits you, Sister ${n}. I used to envy your place at his right hand, until I saw how tirelessly you help him restore Cloudpeak.”`,
    b: (n) => `“You know his heart is vast enough for both of us, ${n}. Come, help me steep his tea. When he finishes meditating, neither of us is letting him sleep early.”`,
    c: `“A joint ambush in the inner chamber? ...Count me in, Sister.”`,
    intimate: true,
  },
  {
    a: (n) => `“Your hairpin is crooked, Sister ${n}. Let me fix it. I'd hate the Sovereign to think his favourite can't dress herself.”`,
    b: (n) => `“There's room at his table for both of us, ${n}. Sit. If we're going to compete, we'll do it over decent tea.”`,
    c: `“You steep, I'll guard the door. If he so much as yawns, we start the second pot.”`,
  },
  {
    a: (n) => `“I came to quarrel with you over that hairpin, Sister ${n}, and you poured me tea first. That's cheating.”`,
    b: (n) => `“Envy me if you like, ${n}. Then help me. He hasn't slept properly since the east hall went up.”`,
    c: `“Allies, then. Only until he sleeps. Possibly tomorrow. We'll review it weekly.”`,
  },
  {
    a: (n) => `“Sister ${n}, I watched you sit up with the sect ledgers all night so he could sleep. I've stopped envying you. Mostly.”`,
    b: (n) => `“He never once asked me to be the only one, ${n}. Come. Two pots are better than one.”`,
    c: `“He did say he wanted the court to get along. He didn't say how. I'm in.”`,
  },
  {
    a: (n) => `“The hairpin suits you, ${n}. I'd say so to his face, if he ever stopped looking at you long enough to hear me.”`,
    b: (n) => `“Keep your envy, ${n}, and bring your best tea. We'll see which of us he thanks first.”`,
    c: `“Two cups, then, and one sleepless Sovereign. I like those odds.”`,
  },
];
/** Crowned favourite and a sharper rival (rival teases, favourite boasts, rival answers). */
const FAV_RIVAL: Exchange3[] = [
  {
    a: (n) => `“Another Bolt of Cloud-Silk for the Crowned Favourite? Careful, Sister ${n}: if I brew my best tea for him tonight, he might forget whose pavilion he meant to visit.”`,
    b: (n) => `“He placed this Golden Lotus Hairpin in my hair with his own hands, ${n}. If you want a taste of his favour tonight, you'll have to impress us both.”`,
    c: `“Wait, isn't that his footstep outside the screen right now?!”`,
  },
  {
    a: (n) => `“More silk, Sister ${n}? Careful. A favourite who wins everything gets very dull to watch.”`,
    b: (n) => `“He tied this ribbon himself, ${n}, and badly. I'm never letting anyone retie it.”`,
    c: `“A ribbon tied badly by the Sovereign himself. ...I hate how much I want one.”`,
  },
  {
    a: (n) => `“Enjoy the Cloud-Silk, ${n}. I've taken the evening he was going to spend admiring it.”`,
    b: (n) => `“Impress me, ${n}. He's been easy to impress lately. I haven't.”`,
    c: `“Impress you? ...Then hold the lamp still. I'm about to try very hard.”`,
  },
  {
    a: (n) => `“Cloud-Silk again, ${n}. I'll have to think of something he can't buy. Like my company.”`,
    b: (n) => `“Favour isn't kept by the jewellery, ${n}. It's kept by being there when he comes back tired.”`,
    c: `“Then I'll be at the gate before you tonight, Sister. Earlier, and far less tired.”`,
  },
  {
    a: (n) => `“That bolt of silk is lovely, Sister ${n}. I'm told he chose it himself. I'm told he asked me what colour.”`,
    b: (n) => `“Try, by all means, ${n}. I'll even tell you which tea he likes. I'm that sure of myself.”`,
    c: `“You're very sure of yourself for someone whose hairpin is crooked. Let me fix it, so the contest is fair.”`,
  },
];
/** Two women close to him and to each other plan an evening (all intimate). */
const PACT: Exchange3[] = (
  [
  {
    a: (n) => `“Have you noticed how warm his hands are when he checks our meridians after dusk, ${n}? I can never keep my pulse steady around him.”`,
    b: `“You too? Last night he stayed until the incense burned down, and I still didn't want him to leave... Why compete when we can warm his bedchamber together tonight?”`,
    c: `“I'll bring the warm wine, and you light the incense. The moment he steps inside, we lock the lattice behind him.”`,
  },
  {
    a: (n) => `“Have you noticed how he hums when he thinks nobody's listening, ${n}? Off-key. I find it unbearable. I find it lovely.”`,
    b: `“Off-key, and he never notices. I've caught myself humming it too. Why are we sitting here sighing at each other when we could be sighing at him?”`,
    c: `“You keep him talking at dinner. I'll have the bath drawn and the lamps turned low before he thinks to ask why.”`,
  },
  {
    a: (n) => `“${n}, when he looks at you during council, do you lose your place too? Tell me it's not only me.”`,
    b: `“Not only you. I lose my place, my brush and my dignity. Then he says goodnight at the door and I stand there counting to a hundred. Shall we save ourselves the counting tonight?”`,
    c: `“The east pavilion, after the second bell. Wear the colour he can't stop looking at. I'll handle the door.”`,
  },
  {
    a: (n) => `“Has he ever walked you back to your door, ${n}? He waits until the lamp is lit. Every time.”`,
    b: `“Every time. I've started lighting it slowly. I told myself I'd stop keeping score of whose door he walks to. Let's simply both be behind the same one, and there'll be nothing to count.”`,
    c: `“Tell him there's a matter of sect business that needs his seal, in my rooms. Technically true. I'll have it on the pillow.”`,
  },
  {
    a: (n) => `“He remembered the name of my old teacher, ${n}. I said it once, months ago. I can't stop thinking about it.”`,
    b: `“He remembers everything, the wretch. It's unfair. I say we stop competing for his evenings and conspire for one instead.”`,
    c: `“I'll steal the good wine from the kitchen; you steal his evening from the council. Whoever's caught takes the blame.”`,
  },
  {
    a: (n) => `“${n}, have you noticed he walks past my window only when he wants me to notice? My heart skips every time.”`,
    b: `“Mine skips when he only walks past. Rivals are tiresome. Allies, on the other hand... allies get to share a very good evening.”`,
    c: `“Let him think it's tea. It is tea, at first. After that we'll see how long he keeps his composure.”`,
  },
  ] as Exchange3[]
).map((x) => ({ ...x, intimate: true }));
/** A guarded woman asks a trusting one about him (ask, answer, softening). */
const MELT: Exchange3[] = [
  {
    a: (n) => `“Tell me honestly, ${n}... A man with such terrifying cultivation and ambition: does he truly treasure the women in his inner court, or are we merely ornaments to his throne?”`,
    b: `“I wondered the same thing at first. Then I watched him remember every little thing I love, and shield our halls in person. Once you let him past your guard, you'll realise no one in the Nine Heavens protects his own like he does.”`,
    c: `“...When you put it like that, my chest feels strangely warm. Perhaps I'll stay a little longer the next time he calls for me.”`,
  },
  {
    a: (n) => `“Be honest, ${n}. When a man that powerful smiles at you, how do you know it isn't strategy?”`,
    b: `“Strategy doesn't ask what I think before a council. He does. Every time, even when he's already decided.”`,
    c: `“...I'll watch him more closely, then. Not because I believe you. Because I want to.”`,
  },
  {
    a: (n) => `“${n}, you trust him. I can see it. What did it take? I'd like to know the price before I pay it.”`,
    b: `“No price. I fell ill once and expected to be left behind. He came to my rooms every night of the fever instead. That was all it took.”`,
    c: `“That's a dangerous thing to say to someone who was looking for a reason to stay guarded.”`,
  },
  {
    a: (n) => `“Tell me, ${n}, have you ever seen him angry? Truly angry? I'd like to know what I'm sharing a mountain with.”`,
    b: `“Once. A man threatened one of us at the market. He didn't raise his voice, and the man left the valley that night.” *A small smile.* “He was gentle with me the whole way home.”`,
    c: `“Then I'll stop counting the exits every time I sit at his table. Perhaps. One meal at a time.”`,
  },
  {
    a: (n) => `“${n}. You've been here longer. Does he keep his promises, or only the ones that suit him?”`,
    b: `“He promised nobody would shame me here. Then I made a mistake in front of the whole sect, and he took the blame before I could open my mouth. That one didn't suit him at all.”`,
    c: `“You make it sound simple. ...I'll try asking him something real tonight. Don't tell him I said that.”`,
  },
  {
    a: (n) => `“${n}, he's ambitious. Everyone says so. Where does that leave the people standing beside his throne?”`,
    b: `“He's ambitious, yes. But watch who he looks at before he takes a risk. It's never the throne. It's us.”`,
    c: `“Hm. I'll give him one more chance to surprise me. He seems to like being given those.”`,
  },
];
/** The less favoured asks the more favoured her secret (ask, answer, vow). */
const FAVOR: Exchange3[] = [
  {
    a: (n) => `“Don't think I haven't noticed, ${n}! Every time the Sovereign walks past the courtyard, his eyes linger on you first. What secret charm are you using on him?”`,
    b: `“A secret charm? I simply don't hide how much I love being near him. Though if you want a hint... he never turns down a warm cup of tea after cultivating.”`,
    c: `“Just watch me: next time he visits the pavilion, I'll make sure his heart beats just as fast for me!”`,
  },
  {
    a: (n) => `“${n}! He laughed at your joke at supper. He never laughs at mine. What's your secret?”`,
    b: `“No charm. I laugh at his jokes before he finishes them. He pretends to be annoyed and then tells me another.”`,
    c: `“Then I'll find my own way. I'm not copying your laugh. I'll invent something worse and he'll love it more.”`,
  },
  {
    a: (n) => `“Don't pretend, ${n}. He saved you the seat beside him again. Tell me how.”`,
    b: `“I let him be tired around me. Everyone else wants the Sovereign. I'm happy with the man who falls asleep over the reports.”`,
    c: `“Thank you for the hint. I'm going to ignore it completely and be myself, loudly.”`,
  },
  {
    a: (n) => `“${n}, you've been humming all morning. Does he have anything to do with that?”`,
    b: `“Perhaps. I asked him about the old days last night and then actually listened. Try it. Nobody else does.”`,
    c: `“You make it sound easy. It isn't easy. ...Tell me again what he said about the old days.”`,
  },
  {
    a: (n) => `“Every time you walk into the hall, ${n}, he stops reading. Every time. Explain yourself.”`,
    b: `“Charm? I told him he was wrong in front of three elders. He's looked at me like that ever since.”`,
    c: `“Good. I like a contest. Don't be too upset when I win it.”`,
  },
  {
    a: (n) => `“${n}, he went to the library three times today. You were in the library three times today. Coincidence?”`,
    b: `“I keep his favourite seat warm in the library. It's not magic. It's timing.”`,
    c: `“Timing, hm? Next time, I'll be standing where he looks first.”`,
  },
];
/** Two women on the veranda, caught talking about him (ask, answer, tease). */
const TERRACE: Exchange3[] = [
  {
    a: (n) => `“Be honest with me, ${n}: since the Sovereign began restoring Cloudpeak's ancient halls, haven't you caught yourself watching him from the terrace too?”`,
    b: `“Who wouldn't? When he speaks, it feels as though the mountain itself bows to his voice... Wait, why are you smiling at me like that?”`,
    c: `“Because he's standing right behind you on the veranda steps right now!”`,
  },
  {
    a: (n) => `“Confess it, ${n}: you walked the long way past the new hall this morning, didn't you? Because he was on the scaffold.”`,
    b: `“Watching? I was supervising. The masons were slow. ...Fine. I was watching. Why are you grinning?”`,
    c: `“Because he's been on the stair below us for the whole of that, and he heard every word.”`,
  },
  {
    a: (n) => `“${n}, do you ever stand on the old gate at dusk and think about how this place was ash when he came?”`,
    b: `“Every morning. He stands on the old gate as if he's remembering where everything used to be. ...What? Why is your face doing that?”`,
    c: `“Because the terrace carries sound. Ask the Sovereign. He's just there, pretending to read.”`,
  },
  {
    a: (n) => `“Tell the truth, ${n}. When he carried that beam up the stair himself, did you stop breathing too?”`,
    b: `“He carried it as if the disciples weren't there. Of course I watched. Why are you laughing?”`,
    c: `“Because you've just described the man walking up behind you, and he's trying very hard not to smile.”`,
  },
  {
    a: (n) => `“Be honest, ${n}: you've started keeping a list of the halls he's raised. I've seen your notebook.”`,
    b: `“I count the halls he's raised. It's for the records. ...Why do you look so pleased with yourself?”`,
    c: `“Because the man in your records has stopped to listen. Turn round slowly.”`,
  },
  {
    a: (n) => `“${n}, how often do you look up at the high terrace when he's training? Be honest.”`,
    b: `“Only once or twice a day. That's hardly anything. ...Stop smiling. What is it?”`,
    c: `“Because he heard. Look, he's gone red. I didn't know he could do that.”`,
  },
];
/** Two women courting each other dress for his visit (the first is a night's plan). */
const CRUSH: Exchange2[] = [
  {
    a: (n) => `“Hold still, ${n}; let me pin this spirit-orchid in your hair the way he likes it. When he visits tonight, I want him breathless the instant the screen parts.”`,
    b: (n) => `“Only if you stay beside me on the silk cushions too, Sister ${n}. Serving him together feels ten times sweeter than waiting alone.”`,
    intimate: true,
  },
  {
    a: (n) => `“Sit still, ${n}, I'm nearly done with your hair. When he walks in tonight I want to watch him forget his own name.”`,
    b: (n) => `“Only if you sit beside me when he comes, ${n}. I'm braver with company.”`,
  },
  {
    a: (n) => `“Turn your head, ${n}. There. If he says one sensible word tonight, I've failed you.”`,
    b: (n) => `“And then you'll let me return the favour, ${n}. It's only fair if we both ruin his evening.”`,
  },
  {
    a: (n) => `“Let me lend you my earrings, ${n}. He noticed them on me. He'll notice them twice on you.”`,
    b: (n) => `“Stay, ${n}. Waiting is easier with two of us, and so is being looked at.”`,
  },
  {
    a: (n) => `“Hold the mirror, ${n}. Tonight we're going to make the Sovereign of Cloudpeak stammer.”`,
    b: (n) => `“Fine, ${n}, but if he stammers, I'm claiming half the credit.”`,
  },
];
/** Two rivals at the stove. */
const STOVE: Exchange2[] = [
  {
    a: (n) => `“Step aside from the stove, ${n}. You already monopolised the Sovereign's veranda yesterday; tonight's tea is mine to pour.”`,
    b: (n) => `“If you think I'm surrendering a single evening with him without a fight, ${n}, you underestimate how fiercely I guard what's mine.”`,
  },
  {
    a: (n) => `“Out of my kitchen, ${n}. You had him all yesterday afternoon. Tonight's pot is mine.”`,
    b: (n) => `“Then we'll both pour, ${n}, and let him choose. I'm not afraid of a fair contest.”`,
  },
  {
    a: (n) => `“Hand me the kettle, ${n}. You poured last time and he's still talking about it. My turn to be talked about.”`,
    b: (n) => `“Take the kettle, ${n}. I'll take the seat beside him. We'll see which matters more.”`,
  },
  {
    a: (n) => `“That's my tea caddy, ${n}, and that's my evening. You'll have to fight me for both.”`,
    b: (n) => `“Fight you for it, ${n}? Gladly. Loser carries the tray and pretends she wanted to.”`,
  },
  {
    a: (n) => `“${n}, move. I've been planning tonight's tea for a week.”`,
    b: (n) => `“Plan all you like, ${n}. I've been planning since the moon was full.”`,
  },
];
/** A spar in the arena. */
const SPAR: Exchange2[] = [
  {
    a: (n) => `“Show me the footwork the Sovereign taught you, ${n}! If we're to guard Cloudpeak's vanguard, our strikes must be sharper than lightning!”`,
    b: `“Sharper than lightning? He said water. Flow first, lightning after. Again!”`,
  },
  {
    a: (n) => `“Spar with me, ${n}! He fixed my stance this morning and I want to see if it holds.”`,
    b: `“Then keep up! He told me the third step is where everyone gets lazy. Prove him wrong.”`,
  },
  {
    a: (n) => `“${n}, show me that turn he taught you. Slowly, then fast. I'm going to steal it.”`,
    b: `“Like this: weight low, eyes on the shoulder, not the blade. He made me do it a hundred times.”`,
  },
  {
    a: (n) => `“Again, ${n}! If the Script sends anything up this mountain, I want us both ready for it.”`,
    b: `“Fine, but if you knock me down, you explain it to him. He hates bruises he didn't teach.”`,
  },
  {
    a: (n) => `“${n}, he says your footwork is better than mine. I refuse to accept that until you prove it.”`,
    b: `“Watch my feet, not my hands. He says the hands lie and the feet confess.”`,
  },
  {
    a: (n) => `“${n}, he's watching us from the high terrace. Let's give him something worth watching!”`,
    b: `“Watch closely then; I'm not holding back just because he's looking.”`,
  },
];
/** Tea in the inner pavilion. */
const TEA: Exchange2[] = [
  {
    a: (n) => `“The ancient arrays of Cloudpeak feel brighter every day under his hand, ${n}.”`,
    b: `“Indeed, and here he comes now. Pour a third cup quickly!”`,
  },
  {
    a: (n) => `“Can you feel the vein waking up under the terrace, ${n}? It hums when he walks over it.”`,
    b: `“Even the old stones hum when he walks past. I've started humming back. Don't laugh.”`,
  },
  {
    a: (n) => `“The old wards are singing again, ${n}. I heard them last night for the first time.”`,
    b: `“I heard them too. I sleep through the night now. I didn't, before.”`,
  },
  {
    a: (n) => `“Cloudpeak smells different this spring, ${n}. Like a place someone means to stay in.”`,
    b: `“Mm. Leave the third cup out. He has a way of turning up when the tea is just right.”`,
  },
  {
    a: (n) => `“Every week another hall opens, ${n}. I keep forgetting this mountain was ash.”`,
    b: `“I noticed the east array woke this morning. Shall we pour a cup for whoever woke it?”`,
  },
];
function pairHash(a: string, b: string): number {
  let h = 0;
  for (const ch of a + "|" + b) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}
/** The rest/log key of a template scene: the same for a pair whichever of the two is named first. */
export function pulseKey(templateTitle: string, a: string, b: string): string {
  return `gen_${templateTitle}|${[a, b].sort().join("+")}`;
}
/**
 * One exchange for a pair: one index for all its lines, the same whichever of the two speaks first, moved on
 * by how often the pair has had this scene (so a repeat after the rest is a different exchange). Intimate
 * exchanges are left out unless both have shared a night with him.
 */
export function pairPick<T extends { intimate?: boolean }>(list: T[], a: string, b: string, seen = 0, intimateOk = true): T {
  const pool = intimateOk ? list : list.filter((x) => !x.intimate);
  const [x, y] = a < b ? [a, b] : [b, a];
  return pool[(pairHash(x, y) + seen) % pool.length];
}
const said = (line: Named | string, n: string) => (typeof line === "string" ? line : line(n));
/** Has she kissed him / shared a night with him (her bond scenes, or a crown)? */
const hasKissed = (c: Companion) => Boolean(c.formalRank) || (c.kissCount ?? 0) > 0 || (c.completedMilestones ?? []).includes("m2");
const hadNight = (c: Companion) => Boolean(c.formalRank) || (c.trystCount ?? 0) > 0;

export function generateSectPulseEvent(
  companions: Companion[],
  day: number,
  favoriteCompanionId?: string | null,
  storyChapter?: number,
  storyFlags?: string[],
  sceneLog?: Record<string, { count: number; last: number }>,
  recent: SectPulseEvent[] = []
): SectPulseEvent | null {
  const now = Date.now();
  const recentKeys = new Set(recent.slice(0, 10).map((e) => e.sceneKey ?? `gen_${e.title}`));
  // One waiting scene per companion: nobody already in an unanswered scene appears in a new one.
  const busy = new Set(recent.filter((e) => !e.resolved).flatMap((e) => [e.actorId, e.targetId]));
  const lastKinds = recent.slice(0, 2).map((e) => templateName(e.title));
  // A court scene still waiting for an answer counts as shown today (pacing of new authored scenes).
  const log = { ...(sceneLog ?? {}) };
  for (const e of recent) if (!e.resolved && e.sceneKey?.startsWith("court_") && !log[e.sceneKey]) log[e.sceneKey] = { count: 1, last: now };
  // Template scenes rest per pair (whichever is named first), so it can take more draws to find a fresh one.
  for (let attempt = 0; attempt < 100; attempt++) {
    const ev = generateSectPulseEventOnce(companions, day, favoriteCompanionId, storyChapter, storyFlags, log);
    if (!ev) return null;
    // Template scenes rest per pair, whichever of the two is named first.
    const key = ev.sceneKey ?? pulseKey(templateName(ev.title), ev.actorId, ev.targetId);
    if (recentKeys.has(key)) continue;
    if (busy.has(ev.actorId) || busy.has(ev.targetId)) continue;
    if (!ev.sceneKey) {
      const seen = sceneLog?.[key];
      if (seen && now - seen.last < PULSE_TEMPLATE_REST_MS) continue;
      if (lastKinds.includes(templateName(ev.title))) continue;
    }
    return ev.sceneKey ? ev : { ...ev, sceneKey: key };
  }
  return null;
}

function generateSectPulseEventOnce(
  companions: Companion[],
  day: number,
  favoriteCompanionId?: string | null,
  /** Main-story chapter (1-based) for authored court scenes. */
  storyChapter?: number,
  /** Story flags (joint-scene chains). */
  storyFlags?: string[],
  /** Which authored scenes were seen and when (they rest before repeating). */
  sceneLog?: Record<string, { count: number; last: number }>
): SectPulseEvent | null {
  // Only people who have joined (or rulers of allied courts) appear in courtyard scenes.
  const active = companions.filter((c) => c.recruited || (c.staysInDomain && c.affection >= 30));
  if (active.length < 2) return null;

  const activeMap = new Map(active.map((c) => [c.id, c]));
  const favComp = favoriteCompanionId ? activeMap.get(favoriteCompanionId) : undefined;
  const activeLadies = active.filter((c) => c.gender === "female");

  const candidates: {
    actor: Companion;
    target: Companion;
    kind: SectPulseEvent["kind"];
  }[] = [];

  // 1. Strongly prioritize Concubine / Female Companion inter-dynamics driven by Affection & Trust
  if (favComp && favComp.gender === "female") {
    const otherLadies = activeLadies.filter((c) => c.id !== favComp.id);
    for (const challenger of otherLadies) {
      candidates.push({
        actor: challenger,
        target: favComp,
        kind: "harem",
      });
      candidates.push({
        actor: challenger,
        target: favComp,
        kind: "harem",
      });
    }
  }

  for (let i = 0; i < activeLadies.length; i++) {
    for (let j = i + 1; j < activeLadies.length; j++) {
      const a = activeLadies[i];
      const b = activeLadies[j];
      // Weight female-female harem conversations highest so the harem feels alive
      candidates.push({ actor: a, target: b, kind: "harem" });
      candidates.push({ actor: a, target: b, kind: "harem" });
      if (a.jealousy >= 12 || b.jealousy >= 12 || a.dislikes.includes(b.id) || b.dislikes.includes(a.id)) {
        candidates.push({ actor: a, target: b, kind: "jealousy" });
      }
      if (
        ((a.interRomance && a.interRomance.partnerId === b.id) || (b.interRomance && b.interRomance.partnerId === a.id)) &&
        // Dressing each other for his visit: only once both have kissed him.
        hasKissed(a) &&
        hasKissed(b)
      ) {
        candidates.push({ actor: a, target: b, kind: "crush" });
      }
    }
  }

  for (const c of active) {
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
      kind:
        shuffled[0].gender === "female" && shuffled[1].gender === "female"
          ? "harem"
          : "spar",
    };
  }

  // Invitations between two close women who both love the Sovereign (once each).
  const now = Date.now();
  const joint = eligibleJointScenes(active, storyChapter ?? 99, storyFlags ?? [], sceneLog ?? {}, now);
  if (joint.length > 0 && Math.random() < 0.5) {
    const js = joint[0];
    const host = activeMap.get(js.hostId)!;
    const guest = activeMap.get(js.guestId)!;
    const seen = sceneLog?.[`joint_${js.id}`]?.count ?? 0;
    const variant =
      seen > 0 && js.repeats && js.repeats.length > 0 ? js.repeats[(seen - 1) % js.repeats.length] : null;
    const v = variant ?? js;
    return {
      id: `joint_${js.id}_${now}`,
      sceneKey: `joint_${js.id}`,
      actorId: js.hostId,
      targetId: js.guestId,
      kind: "harem",
      title: seen > 0 && !variant ? `${js.title} (again)` : js.title,
      summary: v.invitation,
      dialogueLines: [
        { speakerId: host.id, speakerName: host.name, text: v.hostLine },
        { speakerId: guest.id, speakerName: guest.name, text: v.guestLine },
      ],
      day,
      resolved: false,
      choices: [
        {
          label: "Accept the invitation",
          outcomeText: `You spend the night with ${host.name} and ${guest.name}.`,
          sceneText: v.scene,
          isFadeToBlack: true,
          actorAff: 4,
          targetAff: 4,
          actorTrust: 2,
          targetTrust: 2,
          deepenInterRomance: true,
          setFlag: `joint_${js.id}`,
        },
        {
          label: "Kiss them both goodnight (another time)",
          outcomeText: js.declineText,
          actorAff: 1,
          targetAff: 1,
          actorTrust: 2,
          targetTrust: 2,
          setFlag: `joint_${js.id}_declined`,
        },
      ],
    };
  }

  // Authored scenes between these two specific companions come first (most of the time).
  const possible = COURT_SCENES.filter(
    (sc) =>
      activeMap.has(sc.actorId) &&
      activeMap.has(sc.targetId) &&
      (sc.minChapter ?? 0) <= (storyChapter ?? 99) &&
      (!sc.flag || (storyFlags ?? []).includes(sc.flag)) &&
      // Nobody in the scene who hasn't joined yet.
      !missingCostars(`court:${sc.id}`, JSON.stringify([sc.summary, sc.lines]), companions, [sc.actorId, sc.targetId])
  );
  // Pacing (Session 7): at most one new authored scene per real day, so a chapter's handful of new
  // scenes lasts about as long as the chapter instead of being used up in two days.
  const today = new Date(now).toDateString();
  const newToday = Object.entries(sceneLog ?? {}).some(
    ([k, l]) => k.startsWith("court_") && l.count === 1 && new Date(l.last).toDateString() === today
  );
  const unseen = newToday ? [] : possible.filter((sc) => !sceneLog?.[`court_${sc.id}`]);
  const rested = possible.filter((sc) => {
    const l = sceneLog?.[`court_${sc.id}`];
    return l && now - l.last >= SCENE_REPEAT.courtRestMs;
  });
  const authored = unseen.length > 0 ? unseen : rested;
  if (authored.length > 0 && Math.random() < 0.65) {
    const sc = authored[Math.floor(Math.random() * authored.length)];
    return {
      id: `court_${sc.id}_${now}`,
      sceneKey: `court_${sc.id}`,
      actorId: sc.actorId,
      targetId: sc.targetId,
      kind: sc.kind,
      title: sc.title,
      summary: sc.summary,
      dialogueLines: sc.lines,
      day,
      resolved: false,
      choices: sc.choices,
    };
  }

  const { actor, target, kind } = pair;
  // How often this pair has had a template scene: a repeat (after its rest) brings a different exchange.
  const seenOf = (name: string, a: Companion, b: Companion) => sceneLog?.[pulseKey(name, a.id, b.id)]?.count ?? 0;
  const terrace = pairPick(TERRACE, actor.id, target.id, seenOf("Lantern-Veranda Whispers", actor, target));
  const crush = pairPick(CRUSH, actor.id, target.id, seenOf("Pillow-Sister Alliance", actor, target), hadNight(actor) && hadNight(target));
  const stove = pairPick(STOVE, actor.id, target.id, seenOf("Pavilion Friction", actor, target));
  const spar = pairPick(SPAR, actor.id, target.id, seenOf("Martial Spar", actor, target));
  const tea = pairPick(TEA, actor.id, target.id, seenOf("Jade Terrace Tea", actor, target));
  const id = `pulse_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  // ===== CONCUBINE / HAREM MINI-EVENTS DRIVEN BY AFFECTION & TRUST WITH THE PROTAGONIST =====
  if (
    (kind === "harem" || kind === "tea") &&
    actor.gender === "female" &&
    target.gender === "female"
  ) {
    const involvesFav = favComp && (actor.id === favComp.id || target.id === favComp.id);
    const highTrustComp = actor.trust >= target.trust ? actor : target;
    const lowTrustComp = actor.trust >= target.trust ? target : actor;
    const highAffComp = actor.affection >= target.affection ? actor : target;
    const lowAffComp = actor.affection >= target.affection ? target : actor;
    // Every scene that fits these two is a candidate; one is chosen at random (no single template
    // wins every time once affection is high).
    const fits: ("fav" | "pact" | "melt" | "favor" | "banter")[] = ["banter"];
    if (involvesFav && favComp) fits.push("fav");
    // Planning a night together: only once each of them has shared her first night with him.
    if (actor.affection >= 50 && target.affection >= 50 && actor.trust >= 40 && target.trust >= 40 && hadNight(actor) && hadNight(target))
      fits.push("pact");
    if (highTrustComp.trust - lowTrustComp.trust >= 10 || (highTrustComp.trust >= 38 && lowTrustComp.trust < 38)) fits.push("melt");
    if (highAffComp.affection - lowAffComp.affection >= 12) fits.push("favor");
    const pick = fits[Math.floor(Math.random() * fits.length)];

    // Sub-case A: Crowned Favorite & Fellow Consort
    if (pick === "fav" && favComp) {
      const rival = actor.id === favComp.id ? target : actor;
      const bothHighTrust = favComp.trust >= 45 && rival.trust >= 40;
      const fx = bothHighTrust
        ? pairPick(FAV_WARM, rival.id, favComp.id, seenOf("Golden Lotus Confidences", rival, favComp), hadNight(rival) && hadNight(favComp))
        : pairPick(FAV_RIVAL, rival.id, favComp.id, seenOf("Crowned Favourite's Privilege", rival, favComp));
      return {
        id,
        actorId: rival.id,
        targetId: favComp.id,
        kind: "harem",
        title: bothHighTrust
          ? `Golden Lotus Confidences: ${rival.name} & ${favComp.name}`
          : `Crowned Favourite's Privilege: ${rival.name} & ${favComp.name}`,
        bondContextTag: `Crowned Favourite (${favComp.name}: ${favComp.affection}♥ / ${favComp.trust} Trust) & ${rival.name} (${rival.affection}♥ / ${rival.trust} Trust)`,
        summary: bothHighTrust
          ? `Passing the Crimson-Jade Pavilion lattice, you overhear ${rival.name} admiring the Golden Lotus Hairpin in ${favComp.name}'s hair, before the two of them start whispering about how to spoil you tonight.`
          : `${rival.name} pauses beneath the Crimson-Jade Pavilion doorway as attendants carry fresh spirit-lotus silks to your Crowned Favourite, ${favComp.name}. Smiling sweetly yet sharply, ${rival.name} lingers until you step out.`,
        dialogueLines: bothHighTrust
          ? [
              {
                speakerId: rival.id,
                speakerName: rival.name,
                emotion: `Affection ${rival.affection} · Trust ${rival.trust}`,
                text: fx.a(favComp.name),
              },
              {
                speakerId: favComp.id,
                speakerName: favComp.name,
                emotion: `Crowned Favourite · Affection ${favComp.affection}`,
                text: said(fx.b, rival.name),
              },
              {
                speakerId: rival.id,
                speakerName: rival.name,
                emotion: "Blushing Conspiracy",
                text: fx.c,
              },
            ]
          : [
              {
                speakerId: rival.id,
                speakerName: rival.name,
                emotion: `Affection ${rival.affection} · Vying for Favour`,
                text: fx.a(favComp.name),
              },
              {
                speakerId: favComp.id,
                speakerName: favComp.name,
                emotion: `Crowned Favourite · Trust ${favComp.trust}`,
                text: said(fx.b, rival.name),
              },
              {
                speakerId: rival.id,
                speakerName: rival.name,
                emotion: "Competitive Spark",
                text: fx.c,
              },
            ],
        day,
        resolved: false,
        choices: [
          {
            label: `Draw the silk screen & invite both ${favComp.name} and ${rival.name} to serve your tea together`,
            outcomeText: `Your effortless warmth melts every trace of tension; soon both consorts sit pressed against either side of your cushions.`,
            actorAff: 7,
            targetAff: 6,
            actorTrust: 5,
            targetTrust: 5,
            actorJeal: -7,
            targetJeal: -5,
            righteous: 3,
          },
          {
            label: `Reaffirm ${favComp.name}'s Crown while promising ${rival.name} a private midnight walk`,
            outcomeText: `${favComp.name} beams with quiet pride while ${rival.name}'s heart races at your whispered promise for later tonight.`,
            actorAff: 6,
            targetAff: 8,
            actorTrust: 4,
            targetTrust: 6,
            actorJeal: -3,
            targetJeal: -6,
          },
          {
            label: `Kiss ${rival.name}'s bold cheek in front of ${favComp.name} to stoke their passionate rivalry`,
            outcomeText: `${rival.name} gasps in breathless triumph while ${favComp.name} pulls you by the collar into the inner chamber to reclaim her throne.`,
            actorAff: 9,
            targetAff: 5,
            actorAwe: 5,
            targetAwe: 5,
            actorJeal: -5,
            targetJeal: 6,
            demon: 4,
          },
        ],
      };
    }

    // Sub-case B: Both High Affection (>= 50) & High Trust (>= 40) -> Deep Sisterly Conspiracy
    if (pick === "pact") {
      const ex = pairPick(PACT, actor.id, target.id, seenOf("Velvet Pavilion Pact", actor, target));
      return {
        id,
        actorId: actor.id,
        targetId: target.id,
        kind: "harem",
        title: `Velvet Pavilion Pact: ${actor.name} & ${target.name}`,
        bondContextTag: `High Affection & Deep Trust (${actor.name}: ${actor.affection}♥/${actor.trust}✦ · ${target.name}: ${target.affection}♥/${target.trust}✦)`,
        summary: `Because both ${actor.name} and ${target.name} deeply trust and adore you, their rivalry has blossomed into an intimate sisterhood, and you catch them plotting how to pamper you behind closed doors.`,
        dialogueLines: [
          {
            speakerId: actor.id,
            speakerName: actor.name,
            emotion: `Devoted · ${actor.affection}♥ / ${actor.trust} Trust`,
            text: ex.a(target.name),
          },
          {
            speakerId: target.id,
            speakerName: target.name,
            emotion: `Smitten · ${target.affection}♥ / ${target.trust} Trust`,
            text: said(ex.b, actor.name),
          },
          {
            speakerId: actor.id,
            speakerName: actor.name,
            emotion: "Whispered Conspiracy",
            text: ex.c,
          },
        ],
        day,
        resolved: false,
        choices: [
          {
            label: "Step inside & let both devoted consorts spoil you behind the crimson curtains",
            outcomeText: `Soft laughter and intertwined silk sleeves fill the candlelit chamber as both women pour their whole hearts into pleasing you.`,
            actorAff: 8,
            targetAff: 8,
            actorTrust: 6,
            targetTrust: 6,
            actorJeal: -8,
            targetJeal: -8,
            stones: 30,
          },
          {
            label: `Praise their harmony & gift them twin jade hairpins for the Inner Court`,
            outcomeText: `Touched by your generosity, ${actor.name} and ${target.name} vow to keep the Crimson-Jade Pavilion in perfect harmony under your name.`,
            actorAff: 6,
            targetAff: 6,
            actorTrust: 8,
            targetTrust: 8,
            actorJeal: -10,
            targetJeal: -10,
            righteous: 4,
          },
          {
            label: "Tease them that whoever pours the sweetest cup claims the first kiss",
            outcomeText: `Playful gasps echo across the veranda as both scramble to press their cups (and their lips) to yours first.`,
            actorAff: 9,
            targetAff: 9,
            actorAwe: 4,
            targetAwe: 4,
            demon: 3,
          },
        ],
      };
    }

    // Sub-case C: Trust Gap (One companion trusts you deeply >= 38, the other is still guarded < 38)
    if (pick === "melt") {
      const ex = pairPick(MELT, lowTrustComp.id, highTrustComp.id, seenOf("Melting a Guarded Heart", highTrustComp, lowTrustComp));
      return {
        id,
        actorId: lowTrustComp.id,
        targetId: highTrustComp.id,
        kind: "harem",
        title: `Melting a Guarded Heart: ${highTrustComp.name} & ${lowTrustComp.name}`,
        bondContextTag: `Trust Bridge (${highTrustComp.name}: ${highTrustComp.trust} Trust reassures ${lowTrustComp.name}: ${lowTrustComp.trust} Trust)`,
        summary: `By the moonlit lotus pond, you overhear ${highTrustComp.name} speaking warmly about your character to ${lowTrustComp.name}, helping melt the last of ${lowTrustComp.name}'s hesitation.`,
        dialogueLines: [
          {
            speakerId: lowTrustComp.id,
            speakerName: lowTrustComp.name,
            emotion: `Hesitant · ${lowTrustComp.affection}♥ / ${lowTrustComp.trust} Trust`,
            text: ex.a(highTrustComp.name),
          },
          {
            speakerId: highTrustComp.id,
            speakerName: highTrustComp.name,
            emotion: `Deep Trust · ${highTrustComp.affection}♥ / ${highTrustComp.trust} Trust`,
            text: said(ex.b, lowTrustComp.name),
          },
          {
            speakerId: lowTrustComp.id,
            speakerName: lowTrustComp.name,
            emotion: "Softening Gaze",
            text: ex.c,
          },
        ],
        day,
        resolved: false,
        choices: [
          {
            label: `Step onto the terrace & gently reassure ${lowTrustComp.name} while thanking ${highTrustComp.name}`,
            outcomeText: `${lowTrustComp.name}'s guarded posture melts into a shy, genuine smile, while ${highTrustComp.name} beams with pride at bringing her closer to you.`,
            actorAff: 8,
            targetAff: 6,
            actorTrust: 10,
            targetTrust: 6,
            actorJeal: -5,
            targetJeal: -5,
            righteous: 4,
          },
          {
            label: `Wrap your outer robe around ${lowTrustComp.name}'s shoulders against the night chill`,
            outcomeText: `${lowTrustComp.name} clutches your warm collar with flushing cheeks, her doubts vanishing in a single heartbeat.`,
            actorAff: 10,
            targetAff: 5,
            actorTrust: 8,
            targetTrust: 4,
            actorAwe: 4,
          },
          {
            label: `Declare that both of their fates belong eternally to your Sovereign banner`,
            outcomeText: `Your commanding certainty leaves both women breathless with admiration.`,
            actorAff: 6,
            targetAff: 7,
            actorTrust: 6,
            targetTrust: 5,
            actorAwe: 7,
            targetAwe: 6,
            demon: 3,
          },
        ],
      };
    }

    // Sub-case D: Affection Disparity (One companion is much more smitten than the other)
    if (pick === "favor") {
      const ex = pairPick(FAVOR, lowAffComp.id, highAffComp.id, seenOf("Secrets of His Favour", lowAffComp, highAffComp));
      return {
        id,
        actorId: lowAffComp.id,
        targetId: highAffComp.id,
        kind: "harem",
        title: `Secrets of His Favour: ${lowAffComp.name} & ${highAffComp.name}`,
        bondContextTag: `Affection Gap (${highAffComp.name}: ${highAffComp.affection}♥ vs ${lowAffComp.name}: ${lowAffComp.affection}♥)`,
        summary: `In the herb-scented corridor, ${lowAffComp.name} corners ${highAffComp.name} to ask how she managed to capture so much of your attention lately.`,
        dialogueLines: [
          {
            speakerId: lowAffComp.id,
            speakerName: lowAffComp.name,
            emotion: `Curious & Flustered · ${lowAffComp.affection}♥`,
            text: ex.a(highAffComp.name),
          },
          {
            speakerId: highAffComp.id,
            speakerName: highAffComp.name,
            emotion: `Smitten Glow · ${highAffComp.affection}♥`,
            text: said(ex.b, lowAffComp.name),
          },
          {
            speakerId: lowAffComp.id,
            speakerName: lowAffComp.name,
            emotion: "Determined Blush",
            text: ex.c,
          },
        ],
        day,
        resolved: false,
        choices: [
          {
            label: `Surprise ${lowAffComp.name} by asking her to pour your first cup right now`,
            outcomeText: `${lowAffComp.name} nearly drops the teapot in delighted shock as her affection for you surges, while ${highAffComp.name} laughs warmly beside you.`,
            actorAff: 10,
            targetAff: 5,
            actorTrust: 6,
            targetTrust: 5,
            actorJeal: -6,
            targetJeal: -4,
            righteous: 3,
          },
          {
            label: `Pull ${highAffComp.name} against your waist to show ${lowAffComp.name} what devotion earns`,
            outcomeText: `${highAffComp.name} melts against your shoulder with a breathless sigh, leaving ${lowAffComp.name} blushing crimson and eager to earn the same embrace.`,
            actorAff: 7,
            targetAff: 9,
            actorAwe: 5,
            targetAwe: 4,
            actorJeal: 3,
            targetJeal: -6,
            demon: 3,
          },
          {
            label: "Invite both ladies into your study to share spirit fruit and mountain lore",
            outcomeText: `An easy, affectionate warmth fills the study as both women compete to sit closer to your desk.`,
            actorAff: 7,
            targetAff: 7,
            actorTrust: 6,
            targetTrust: 6,
            actorJeal: -5,
            targetJeal: -5,
          },
        ],
      };
    }

    // Sub-case E: Balanced / Warming Up Concubine Banter
    return {
      id,
      actorId: actor.id,
      targetId: target.id,
      kind: "harem",
      title: `Lantern-Veranda Whispers: ${actor.name} & ${target.name}`,
      bondContextTag: `Growing Harem Bond (${actor.name}: ${actor.affection}♥/${actor.trust}✦ · ${target.name}: ${target.affection}♥/${target.trust}✦)`,
      summary: `Stepping toward the Lantern Hall at dusk, you overhear ${actor.name} and ${target.name} sitting side by side over twin porcelain cups, comparing notes on you when they think you're out of earshot.`,
      dialogueLines: [
        {
          speakerId: actor.id,
          speakerName: actor.name,
          emotion: `Affection ${actor.affection} · Trust ${actor.trust}`,
          text: terrace.a(target.name),
        },
        {
          speakerId: target.id,
          speakerName: target.name,
          emotion: `Affection ${target.affection} · Trust ${target.trust}`,
          text: said(terrace.b, actor.name),
        },
        {
          speakerId: actor.id,
          speakerName: actor.name,
          emotion: "Playful Tease",
          text: terrace.c,
        },
      ],
      day,
      resolved: false,
      choices: [
        {
          label: "Sit right between them & share their evening pot of spirit tea",
          outcomeText: `Both women flush prettily and scoot closer from either side, delighted that you heard every word.`,
          actorAff: 7,
          targetAff: 7,
          actorTrust: 5,
          targetTrust: 5,
          actorJeal: -5,
          targetJeal: -5,
          righteous: 2,
        },
        {
          label: `Compliment ${actor.name}'s wit and brush a stray lock of hair behind ${target.name}'s ear`,
          outcomeText: `A single smooth gesture leaves both beauties flustered and vying for your next compliment.`,
          actorAff: 8,
          targetAff: 8,
          actorTrust: 4,
          targetTrust: 4,
          actorAwe: 3,
          targetAwe: 3,
        },
        {
          label: "Tell them to prepare the Crimson-Jade Pavilion for a late night",
          outcomeText: `Velvet sleeves brush your wrists as their exchanged glance turns from shyness to anticipation.`,
          actorAff: 7,
          targetAff: 7,
          actorAwe: 6,
          targetAwe: 6,
          demon: 4,
        },
      ],
    };
  }

  if (kind === "crush") {
    return {
      id,
      actorId: actor.id,
      targetId: target.id,
      kind: "crush",
      title: `Pillow-Sister Alliance: ${actor.name} & ${target.name}`,
      bondContextTag: `Pillow-Sister Bond (${actor.name}: ${actor.affection}♥ · ${target.name}: ${target.affection}♥)`,
      summary: `${actor.name} braids crimson silk beside ${target.name} in your Crimson-Jade Pavilion, whispering softly about how much sweeter Cloudpeak nights feel when they share the lantern terrace awaiting you.`,
      dialogueLines: [
        {
          speakerId: actor.id,
          speakerName: actor.name,
          emotion: `Pillow-Sister · ${actor.affection}♥`,
          text: crush.a(target.name),
        },
        {
          speakerId: target.id,
          speakerName: target.name,
          emotion: `Pillow-Sister · ${target.affection}♥`,
          text: said(crush.b, actor.name),
        },
      ],
      day,
      resolved: false,
      choices: [
        {
          label: "Bless their sisterhood & send lotus wine for three cups",
          outcomeText: `Both beam brightly as you sit right between them; their bond only deepens their shared devotion to you.`,
          actorAff: 7,
          targetAff: 7,
          actorTrust: 6,
          targetTrust: 6,
          actorJeal: -8,
          targetJeal: -8,
          righteous: 3,
          deepenInterRomance: true,
        },
        {
          label: "[Fated Villain] Whisper that neither gets a turn without kissing first",
          outcomeText: `Red stains both pairs of cheeks as they exchange a breathless glance, and lean in together to indulge their Sovereign.`,
          actorAff: 9,
          targetAff: 9,
          actorAwe: 5,
          targetAwe: 5,
          actorJeal: -4,
          targetJeal: -4,
          demon: 5,
          deepenInterRomance: true,
        },
        {
          label: "Leave them rare honeyed pastries & watch their laughter",
          outcomeText: `Gentle warmth ripples across the inner court, harmonising the whole pavilion tonight.`,
          actorAff: 5,
          targetAff: 5,
          stones: 25,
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
      bondContextTag: `Rival Sparks (${actor.name}: ${actor.affection}♥ / Jealousy ${actor.jealousy} · ${target.name}: ${target.affection}♥ / Jealousy ${target.jealousy})`,
      summary: `Frost hangs in the Cloudpeak courtyard as ${actor.name} and ${target.name} trade razor-sharp barbs over who deserves to brew your midnight spirit tea tonight.`,
      dialogueLines: [
        {
          speakerId: actor.id,
          speakerName: actor.name,
          emotion: `Jealous Spark · ${actor.affection}♥`,
          text: stove.a(target.name),
        },
        {
          speakerId: target.id,
          speakerName: target.name,
          emotion: `Unwilling to Yield · ${target.affection}♥`,
          text: said(stove.b, actor.name),
        },
      ],
      day,
      resolved: false,
      choices: [
        {
          label: "Take both of their hands & invite them for moonlit tea together",
          outcomeText: `Neither yields an inch at first, yet both soften visibly when you hold each hand beneath the lantern table.`,
          actorAff: 6,
          targetAff: 6,
          actorTrust: 5,
          targetTrust: 5,
          actorJeal: -8,
          targetJeal: -8,
          righteous: 3,
        },
        {
          label: "Command both to serve side by side in your inner chamber tonight",
          outcomeText: `Their eyes lock with competitive fire; both vow to outdo the other in pleasing you tonight.`,
          actorAff: 7,
          targetAff: 7,
          actorAwe: 6,
          targetAwe: 6,
          actorJeal: -3,
          targetJeal: -3,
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
      bondContextTag: `Martial Camaraderie (${actor.name}: ${actor.affection} · ${target.name}: ${target.affection})`,
      summary: `Steel rings across the Celestial Martial Arena as ${actor.name} tests ${target.name}'s guard in front of cheering Cloudpeak disciples.`,
      dialogueLines: [
        {
          speakerId: actor.id,
          speakerName: actor.name,
          emotion: `Martial Spirit · ${actor.affection}`,
          text: spar.a(target.name),
        },
        {
          speakerId: target.id,
          speakerName: target.name,
          emotion: `Focused · ${target.affection}`,
          text: said(spar.b, actor.name),
        },
      ],
      day,
      resolved: false,
      choices: [
        {
          label: "Step in & demonstrate Sovereign technique",
          outcomeText: `Your effortless stance halts both blades at once, earning deep martial awe from both.`,
          actorAff: 5,
          targetAff: 5,
          actorTrust: 6,
          targetTrust: 6,
          actorAwe: 6,
          targetAwe: 6,
          stones: 25,
        },
        {
          label: "Wager a jar of Spirit Wine on the victor",
          outcomeText: `Laughter echoes across the arena as both fight twice as hard to impress their leader.`,
          actorAff: 6,
          targetAff: 6,
          stones: 35,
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
    bondContextTag: `Courtyard Bond (${actor.name}: ${actor.affection}♥/${actor.trust}✦ · ${target.name}: ${target.affection}♥/${target.trust}✦)`,
    summary: `${actor.name} and ${target.name} are sharing spiced tea in the inner pavilion, trading gossip about rival Nine Provinces sects and how fiercely you command the room.`,
    dialogueLines: [
      {
        speakerId: actor.id,
        speakerName: actor.name,
        emotion: `Warm Fondness · ${actor.affection}♥`,
        text: tea.a(target.name),
      },
      {
        speakerId: target.id,
        speakerName: target.name,
        emotion: `Shared Trust · ${target.trust}✦`,
        text: said(tea.b, actor.name),
      },
    ],
    day,
    resolved: false,
    choices: [
      {
        label: "Join them & share sect plans",
        outcomeText: `They welcome you warmly at the table, sharing rumours and genuine affection.`,
        actorAff: 6,
        targetAff: 6,
        actorTrust: 6,
        targetTrust: 6,
      },
      {
        label: "Send sweet lotus pastries from afar",
        outcomeText: `Both appreciate your thoughtful gesture, raising their fondness for you.`,
        actorAff: 5,
        targetAff: 5,
        righteous: 2,
      },
    ],
  };
}

export function buildLocalGatheringTurn(
  invited: Companion[],
  occasion: GatheringOccasion,
  playerLine: string | undefined,
  alignType: AlignmentType,
  favoriteCompanionId?: string | null,
  /** Lines, thoughts and your replies already said this gathering (never repeated). */
  history: string[] = [],
  /** How many turns came before (rotates narration and replies). */
  turnIndex = 0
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
  const favInRoom = invited.find((g) => g.id === favoriteCompanionId);
  const used = new Set(history);
  const usedThoughts = new Set(history);
  const seed = Date.now() + turnIndex * 7;
  // What you just said decides how the turn opens: the first guest answers it, a second picks it up, and
  // only then do the others turn to each other (review: guests spoke past your words).
  const intent = intentOfPrompt(GATHERING_REPLIES, isTryst ? "tryst" : occasion, playerLine);
  const reaction = intent ? REPLY_REACTIONS[intent] : null;

  const beats: GatheringBeat[] = invited.slice(0, 4).map((c, idx) => {
    // The first guest turns to the next; everyone after her answers the guest who spoke just before.
    const other = idx === 0 ? invited[(idx + 1) % invited.length] : invited[idx - 1];
    const dislikesOther = other && c.dislikes.includes(other.id);
    const likesOther =
      other &&
      (c.likes.includes(other.id) ||
        (c.gender === "female" &&
          other.gender === "female" &&
          c.interRomance?.partnerId === other.id));
    const isFav = c.id === favoriteCompanionId;
    const reactsToFav = Boolean(favInRoom && favInRoom.id !== c.id && c.gender === "female");

    const vars = {
      other: other && other.id !== c.id ? other.name : "the others",
      fav: favInRoom?.name ?? "",
    };
    const occ = isTryst ? "tryst" : occasion;
    const pools = GATHERING_LINES[occ];
    const male = c.gender === "male";
    const lineCase: LineCase = male
      ? "male"
      : isFav
      ? "fav"
      : reactsToFav
      ? "reactsFav"
      : isTryst && idx === 0
      ? "first"
      : dislikesOther
      ? "dislikes"
      : likesOther
      ? "likes"
      : "neutral";
    const s0 = seed + idx * 13 + c.id.length;
    // Their own situation first, then the general pool, and only then (a long evening) a repeat.
    // Any other unused line that suits them before repeating anything.
    const others = male
      ? []
      : (["neutral", "likes", "first"] as LineCase[]).flatMap((k) => pools[k] ?? []);
    const reactLines = reaction ? (male ? reaction.male : idx === 0 ? reaction.lead : idx === 1 ? reaction.echo : undefined) : undefined;
    // After the opening reply, guests play off the one before them: warm, sharp or curious, by how they
    // feel about her (the general pools below only when every such line is used tonight).
    const interplay = () =>
      idx >= 1 && (playerLine || idx >= 2) && other && other.id !== c.id
        ? pickLine(
            INTERPLAY[male ? "male" : intent && SOLEMN_INTENTS.has(intent) ? "solemn" : dislikesOther ? "dislikes" : likesOther ? "likes" : "neutral"],
            used,
            vars,
            s0 + 7,
            false
          )
        : null;
    const reacted = (reactLines ? pickLine(reactLines, used, vars, s0, idx === 0) : null) ?? interplay();
    const text =
      reacted ??
      pickLine(pools[lineCase], used, vars, s0, false) ??
      (male ? null : pickLine(pools.neutral, used, vars, s0, false)) ??
      pickLine(others, used, vars, s0, false) ??
      pickLine(pools[lineCase] ?? pools.neutral, used, vars, s0) ??
      `*${c.name} raises a cup to you.*`;
    const thoughtPools = GATHERING_THOUGHTS[occ];
    const thoughtCase = male && thoughtPools.male ? "male" : isFav ? "fav" : dislikesOther ? "dislikes" : "neutral";
    // Her own kind of thought, then a general one; when both are used up she keeps it to herself
    // (an empty thought beats hearing the same one again).
    const innerThought =
      pickLine(thoughtPools[thoughtCase] ?? thoughtPools.neutral, usedThoughts, vars, s0 + 3, false) ??
      pickLine(thoughtPools.neutral, usedThoughts, vars, s0 + 5, false) ??
      "";
    deltas[c.id] = isTryst
      ? { affection: 8, trust: 3, awe: 2, jealousy: dislikesOther ? 4 : -4 }
      : occasion === "hotspring"
      ? { affection: 6, trust: 3, awe: 1, jealousy: dislikesOther || reactsToFav ? 3 : -2 }
      : occasion === "council"
      ? { affection: 2, trust: 5, awe: 4, jealousy: 0 }
      : { affection: 5, trust: 3, awe: 1, jealousy: dislikesOther ? 4 : -2 };
    void alignType;

    return {
      id: `beat_${Date.now()}_${idx}`,
      speakerId: c.id,
      speakerName: c.name,
      text,
      innerThought,
      towardName: other && other.id !== c.id ? other.name : undefined,
    };
  });

  const occKey: GatheringOccasion = isTryst ? "tryst" : occasion;
  const notes = GATHERING_NARRATION[occKey];
  const narratorNote = notes[turnIndex % notes.length];
  // Three replies, rotating through the pool as the evening goes on (always one intimate option).
  // Never offer something you've already said tonight (unless the whole pool is used up).
  const allReplies = GATHERING_REPLIES[occKey];
  const unsaid = allReplies.filter((r) => !used.has(r.prompt));
  const replies = unsaid.length >= 3 ? unsaid : allReplies;
  const start = (turnIndex * 2) % replies.length;
  const picked = [0, 1, 2].map((k) => replies[(start + k) % replies.length]);
  const followUpChoices: DialogueOption[] = picked.map((r) => ({
    tone: r.tone,
    label: r.tone === "intimate" && favInRoom ? r.label.replace("the closest guest", favInRoom.name).replace("someone", favInRoom.name) : r.label,
    prompt: r.prompt,
  }));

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

/**
 * Gate pacing: visitors arrive one at a time, in story order (pack chapter), with a gap between
 * arrivals. `gateArrivals` (id → arrival time) lives in the save; see admitGateVisitors.
 */
export const GATE_TUNING = {
  /** The first few visitors come quickly (the opening)… */
  earlyCount: 3,
  earlyGapMinutes: 2,
  /** …then a handful over the first days (the early chapters ask for 4–8 recruits)… */
  rampCount: 8,
  rampGapHours: 8,
  /** …then one a day, so each newcomer has a day to be met (all ~40 over about five weeks). */
  gapHours: 24,
};

/** How long after the last arrival the next visitor may come, given how many have come so far. `speed`: the Mountain
 *  Gate's master (data/sectBuildings.ts hallWorkMult) brings them sooner. */
export function gateGapMs(count: number, speed = 1): number {
  if (count < GATE_TUNING.earlyCount) return GATE_TUNING.earlyGapMinutes * 60_000;
  if (count < GATE_TUNING.rampCount) return (GATE_TUNING.rampGapHours * 3600_000) / speed;
  return (GATE_TUNING.gapHours * 3600_000) / speed;
}

export function getCompanionArrivalInfo(
  c: Companion,
  buildings: Record<string, number>,
  realmIndex: number,
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">,
  gateArrivals?: Record<string, number>,
  gateSpeed = 1
): { arrived: boolean; requirementHint: string } {
  const base = companionGateReady(c, buildings, realmIndex, realmStatus);
  // The story brings her in: she comes with her scene (admitStoryCompanions), not with her hall or realm rule or
  // the visitor timer (playtest: Su Tang was in the story's opening scenes but waited for Qi Condensation).
  if (gateArrivals && storyBringsIn(c) && !c.recruited && !c.staysInDomain) {
    return gateArrivals[c.id] != null
      ? { arrived: true, requirementHint: base.requirementHint }
      : { arrived: false, requirementHint: introLabel(c) ?? base.requirementHint };
  }
  if (!gateArrivals || !base.arrived) return base;
  if (gateArrivals[c.id] != null) return base;
  const times = Object.values(gateArrivals);
  const due = times.length ? Math.max(...times) + gateGapMs(times.length, gateSpeed) - Date.now() : 0;
  const hours = Math.ceil(due / 3600_000);
  const when = due <= 60_000 ? "the next visitor is at the gate any moment" : hours <= 1 ? "the next visitor arrives within the hour" : `the next visitor arrives in about ${hours} hours`;
  return { arrived: false, requirementHint: `On the road to Cloudpeak: guests come one at a time, and ${when}` };
}

/** Is this companion's arrival condition met (building / realm / gate level / story chapter)? */
export function companionGateReady(
  c: Companion,
  buildings: Record<string, number>,
  realmIndex: number,
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">,
  storyChapter?: number
): { arrived: boolean; requirementHint: string } {
  if (c.recruited || c.staysInDomain) {
    return { arrived: false, requirementHint: c.recruitHint };
  }
  const chapter = getCompanionPack(c.id)?.chapter;
  if (storyChapter !== undefined && chapter !== undefined && storyChapter < chapter) {
    return { arrived: false, requirementHint: `Appears in Chapter ${chapter} of the main story` };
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
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">,
  /** The story's flags: a step may read differently after a main-story choice (step `variants`). */
  storyFlags?: readonly string[]
) {
  if (c.recruitSteps && c.recruitSteps.length > 0) {
    return storyFlags ? c.recruitSteps.map((st) => withStepVariant(st, storyFlags)) : c.recruitSteps;
  }

  const realmFree =
    realmStatus[c.homeRealmId] === "allied" ||
    realmStatus[c.homeRealmId] === "dominated";
  const cost = realmFree ? 0 : c.recruitCostStones;

  return [
    {
      title: "1. Audience at the Mountain Gate",
      desc: `${c.name} (${c.title}) has heard rumours of your rising sect and seeks an audience beneath the gate lanterns.`,
      dialogueLine:
        c.gender === "male"
          ? `Stepping forward with a firm salute: “Your blade reputation precedes you, ${c.name}. Tell me what oath you seek inside my sect.”`
          : `Welcoming ${c.name} into the courtyard: “You travelled far from your province. Speak plainly: what draws you to my Mountain Gate?”`,
      replyLine:
        c.gender === "male"
          ? `*${c.name} returns a sharp martial fist-salute.* “I'm tired of serving spineless elders. Show me a Sovereign with real ambition, and my ${c.signatureSkill} is yours.”`
          : `*${c.name} studies you through lowered lashes with an intrigued smile.* “Every province whispers your name lately. Let's see if you're truly worthy of my ${c.signatureSkill}.”`,
      innerThought: c.bio,
    },
    {
      title: realmFree ? "2. Realm Covenant Oath (Free)" : "2. Present Sect Induction Stipend",
      desc: realmFree
        ? `${c.homeRealmId.replace(/_/g, " ")} stands beneath your banner. Welcome ${c.name} into your sect roster without cost.`
        : `Grant ${cost} Spirit Stones for courtyard quarters and supplies so ${c.name} joins your sect.`,
      reqStones: cost,
      dialogueLine:
        c.gender === "male"
          ? `“Take your quarters beside the Martial Arena. From today on, we march together, Brother.”`
          : `“Accept this jade sect token and courtyard keys. Stand beside me, and the Nine Provinces will remember our name.”`,
      replyLine:
        c.gender === "male"
          ? `*${c.name} claps your shoulder firmly.* “Say no more. Wherever your banner points, I'll clear the vanguard!”`
          : `*${c.name} tucks the jade token gently into her sleeve.* “A wise invitation. You won't regret keeping me close~”`,
      innerThought: `${c.name} has formally joined Cloudpeak Sect and can now join raids or training expeditions.`,
    },
  ];
}


/**
 * The story calls its people: everyone the main story brings in whose introducing scene has been read (and whose
 * own arrival condition is met, e.g. her hall built) reaches the Mountain Gate now. Never on the visitor timer.
 */
export function admitStoryCompanions<T extends {
  companions: Companion[];
  buildings: Record<string, number>;
  realmIndex: number;
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">;
  storyChapterIndex: number;
  storyBeatIndex: number;
  storyBeatsSeen?: string[];
  storyLog?: { beatId: string }[];
  gateArrivals?: Record<string, number>;
}>(state: T, now = Date.now(), gateSpeed = 1): T {
  const arrivals = state.gateArrivals ?? {};
  const come = state.companions.filter(
    (c) =>
      storyBringsIn(c) &&
      !c.recruited &&
      !c.staysInDomain &&
      arrivals[c.id] == null &&
      introRead(state, c.id) &&
      // Her scene is her arrival: only her chapter has to have come (one the story names early may belong to a
      // later chapter's cast). Her hall or realm rule is for guests the story never names.
      (getCompanionPack(c.id)?.chapter ?? 0) <= state.storyChapterIndex + 1
  );
  if (come.length === 0) return state;
  return { ...state, gateArrivals: { ...arrivals, ...Object.fromEntries(come.map((c, i) => [c.id, now + i])) } };
}

/** Admits the next waiting visitor to the Mountain Gate when the gap since the last arrival has passed. */
export function admitGateVisitors<T extends {
  companions: Companion[];
  buildings: Record<string, number>;
  realmIndex: number;
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">;
  storyChapterIndex: number;
  storyBeatIndex: number;
  storyBeatsSeen?: string[];
  storyLog?: { beatId: string }[];
  gateArrivals?: Record<string, number>;
}>(state: T, now = Date.now(), gateSpeed = 1): T {
  const arrivals = state.gateArrivals ?? {};
  const times = Object.values(arrivals);
  const count = times.length;
  const last = times.length ? Math.max(...times) : 0;
  if (count > 0 && now - last < gateGapMs(count, gateSpeed)) return state;
  const chapter = state.storyChapterIndex + 1;
  // Turns alternate: someone the current chapter is introducing, then the longest-waiting guest from an
  // earlier chapter (the opening chapters pass in an evening, so their people would otherwise wait weeks).
  const chOf = (id: string) => getCompanionPack(id)?.chapter ?? 99;
  const lastId = count ? Object.keys(arrivals).reduce((a, b) => (arrivals[a] >= arrivals[b] ? a : b)) : undefined;
  const lastCh = lastId ? chOf(lastId) : 0;
  const ready = state.companions
    .map((c, i) => ({ c, i }))
    // Only people the main story never brings in: the story's own arrive with their scene (App, data/storyIntro.ts).
    .filter(({ c }) => arrivals[c.id] == null && !storyBringsIn(c) && companionGateReady(c, state.buildings, state.realmIndex, state.realmStatus, chapter).arrived)
    .sort((a, b) => chOf(a.c.id) - chOf(b.c.id) || a.i - b.i);
  const current = ready.filter(({ c }) => chOf(c.id) === chapter);
  const backlog = ready.filter(({ c }) => chOf(c.id) < chapter);
  const next = (lastCh >= chapter ? backlog[0] ?? current[0] : current[0] ?? backlog[0]) ?? ready[0];
  if (!next) return state;
  return { ...state, gateArrivals: { ...arrivals, [next.c.id]: now } };
}

/** Joint scenes whose two women are both present, close enough, and both love the Sovereign enough. */
/** How long authored scenes rest before they can happen again (real time). */
export const SCENE_REPEAT = {
  /** A court scene between two companions, before it may replay (a replay is a noticed repeat). */
  courtRestMs: 8 * 24 * 3600 * 1000,
  /** An invitation for a shared night (accepted or declined). Grows a little each time. */
  jointRestMs: 6 * 24 * 3600 * 1000,
  jointRestGrowthMs: 2 * 24 * 3600 * 1000,
  jointRestMaxMs: 14 * 24 * 3600 * 1000,
};

/** One thing a shared night waits for, as a compact check ("Chapter 5", "Liu Qing · Affection 62/70"). */
export interface JointNeed {
  label: string;
  met: boolean;
}

/**
 * Everything a shared night needs, met or not (the Story page shows them), and whether the invitation can
 * come now. The same rules eligibleJointScenes() uses, so the page never says "ready" for one that can't come.
 */
export function jointSceneNeeds(
  js: JointScene,
  companions: Companion[],
  storyChapter: number,
  flags: string[],
  sceneLog: Record<string, { count: number; last: number }> = {},
  now = Date.now()
): { needs: JointNeed[]; ready: boolean; againAt?: number } {
  const host = companions.find((c) => c.id === js.hostId);
  const guest = companions.find((c) => c.id === js.guestId);
  if (!host || !guest || host.gender !== "female" || guest.gender !== "female") return { needs: [], ready: false };
  const both = [host, guest];
  const needs: JointNeed[] = [];
  for (const c of both) if (!c.recruited) needs.push({ label: `${c.name} in your sect`, met: false });
  for (const c of both) if (c.strained) needs.push({ label: `Mend things with ${c.name}`, met: false });
  const minChapter = js.minChapter ?? 0;
  if (minChapter > 0) needs.push({ label: `Chapter ${minChapter}`, met: storyChapter >= minChapter });
  const short = both.filter((c) => c.affection < js.minAffection);
  if (short.length === 0) needs.push({ label: `Affection ${js.minAffection}`, met: true });
  else for (const c of short) needs.push({ label: `${c.name} · Affection ${c.affection}/${js.minAffection}`, met: false });
  // The order of firsts (bible §2): a shared night waits for the first night with each of them.
  const bondScenes = (c: Companion) => Math.max(c.completedMilestones?.length ?? 0, flags.includes(`wed_${c.id}`) ? 5 : 0);
  const needMs = js.minMilestones ?? 4;
  const behind = both.filter((c) => bondScenes(c) < needMs);
  const firstLabel = needMs === 4 ? "First night" : `${needMs} bond scenes`;
  needs.push({ label: behind.length === 0 ? firstLabel : `${firstLabel} with ${behind.map((c) => c.name).join(" & ")}`, met: behind.length === 0 });
  const romance =
    (host.interRomance?.partnerId === guest.id && host.interRomance.status !== "secret_crush") ||
    (guest.interRomance?.partnerId === host.id && guest.interRomance.status !== "secret_crush");
  if (js.requires === "lovers") needs.push({ label: "They’re courting", met: romance });
  else {
    const rel = getCompanionPack(host.id)?.relations.find((r) => r.id === guest.id);
    const close = romance || Boolean(rel && ["sister", "friend", "lover", "mentor", "disciple"].includes(rel.kind));
    if (!close) needs.push({ label: "Closer to each other", met: false });
  }
  if (js.afterScene) {
    const before = JOINT_SCENES.find((j) => j.id === js.afterScene);
    needs.push({ label: `After “${before?.title ?? "their first"}”`, met: flags.includes(`joint_${js.afterScene}`) });
  }
  if (js.flag) {
    const tale = /^bond_(.+)_complete$/.exec(js.flag);
    const teller = tale ? companions.find((c) => c.id === tale[1]) : undefined;
    needs.push({ label: teller ? `${teller.name}’s tale told` : "A moment in their story", met: flags.includes(js.flag) });
  }
  // An invitation answered rests a while before it comes again (longer each time).
  const log = sceneLog[`joint_${js.id}`];
  let againAt: number | undefined;
  if (log) {
    const rest = Math.min(SCENE_REPEAT.jointRestMaxMs, SCENE_REPEAT.jointRestMs + (log.count - 1) * SCENE_REPEAT.jointRestGrowthMs);
    if (now - log.last < rest) againAt = log.last + rest;
  }
  return { needs, ready: needs.every((n) => n.met) && againAt === undefined, againAt };
}

export function eligibleJointScenes(
  active: Companion[],
  storyChapter: number,
  flags: string[],
  sceneLog: Record<string, { count: number; last: number }> = {},
  now = Date.now()
) {
  return JOINT_SCENES.filter((js) => {
    // Both must be at hand (in the court or an open domain) as well as meeting every need.
    if (!active.some((c) => c.id === js.hostId) || !active.some((c) => c.id === js.guestId)) return false;
    return jointSceneNeeds(js, active, storyChapter, flags, sceneLog, now).ready;
  });
}
