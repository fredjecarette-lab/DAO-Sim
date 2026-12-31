import { bondEntry } from "../game/bondLadder";
import { heartsFromBond } from "../game/hearts";
import { IDLE_NEEDS } from "./companions/idleNeeds";
import { REST_SCENES, REST_SHARED } from "./companions/restScenes";
import { composeGiftReply } from "./giftReplies";
import { bondScenePace, installTalkPassedCheck, talkOutgrown, talkWaitsForCostar, type TalkPassed } from "../game/bondPacing";
import {
  AlignmentType,
  Companion,
  DialogueOption,
  DialogueRequirement,
  Encounter,
  GameState,
  GatheringOccasion,
  MilestoneSceneDef,
} from "../types/game";
import { getCompanionBondQuest } from "./storyQuests";
import { installDreams } from "./dreams";
import { talkRestMs } from "../game/socialClock";
import { dreamBeatById, dreamProgress, dreamReady, getDream, nextDreamBeat } from "../game/dreams";
import { passesGate } from "../game/storyGate";
import { COMPANION_MOMENTS, COMPANION_TALKS, ECHO_ARRIVALS, JOINT_SCENES, PAIR_ARCS, REACH_OUTS, getCompanionPack } from "./companions";
import { friendBeatNotes, isFriendBeat } from "./companions/friendBeats";
import { absentCostars, missingCostars } from "./companions/costars";
import { introOf } from "./storyIntro";
import { textFlags, variedText } from "../game/stepVariants";
import { nextTalkIn, talkClock, talkedRecently, talkJustEnded } from "../game/socialClock";
import { DOMAIN_COURTS_A } from "./domains/courtsA";
import { DOMAIN_COURTS_B } from "./domains/courtsB";
import type { CompanionMoment, CompanionTalk, ReachOutNote } from "../types/companionStory";
import { MAIN_STORY_CHAPTERS, MAIN_STORY_FLAG_META } from "./mainStory";
import { REALM_NAMES_SHORT } from "./cultivation/names";

export const STORY_FLAG_META: Record<string, { label: string; desc: string }> = {
  ...MAIN_STORY_FLAG_META,
  framed_lin_feng: {
    label: "Returned to Sender",
    desc: "The frame the Script meant for your sleeve turned up in Lin Feng's own. The elders praised your mercy; the Script lost its first scene.",
  },
  spared_lin_feng: {
    label: "Merciful Restraint",
    desc: "You beat Lin Feng cleanly, handed his sword back and let him walk away with his pride whole. His destiny is still growing.",
  },
  vowed_orthodox_pillar: {
    label: "The Honest Man of the Province",
    desc: "You saved an Alliance elder the Script had marked for death, and he has not stopped telling people about it.",
  },
  embraced_fated_villain: {
    label: "Fated Villain Awakening",
    desc: "You accepted the role Heaven wrote for you, and decided to play it better than its author.",
  },
  conquered_first_realm: {
    label: "Beyond Azure Mist",
    desc: "Cloudpeak's banner has settled the fate of a domain beyond its own ridge, and a Son of Destiny's luck has come loose.",
  },
  secret_pavilion_pact: {
    label: "Lantern Pavilion Host",
    desc: "You hosted several guests together in the Crimson-Jade Inner Pavilion, and kept the peace among them.",
  },
  crimson_envoy_debt: {
    label: "A Debt above the Clouds",
    desc: "An Upper Realm courier owes you his life, and repays it in quiet warnings.",
  },
  pill_vault_monopoly: {
    label: "Owner of the Dusty Box",
    desc: "You bought out an auction before its fated hero could find the hidden treasure.",
  },
  crowned_inner_favorite: {
    label: "Crowned Favourite",
    desc: "You gave the Golden Lotus Hairpin to the companion closest to your heart.",
  },
  velvet_court_truce: {
    label: "Velvet Court Accord",
    desc: "The rivalries of your household have settled into something close to sisterhood, at least for now.",
  },
  lantern_festival_sovereign: {
    label: "Lord of Ten Thousand Lanterns",
    desc: "You wrote your own wish to the heavens at the Cloudpeak Sky-Lantern Festival, knowing who reads them.",
  },
  blood_moon_harvester: {
    label: "Master of the Blood Moon",
    desc: "You faced the cinnabar moon, the scar beyond the sky bleeding through, and made its tide serve Cloudpeak.",
  },
  humiliated_young_master: {
    label: "Breaker of Betrothal Caravans",
    desc: "A young master came certain he was the hero of the scene. He went home on foot.",
  },
  ancient_sword_tomb_heir: {
    label: "Keeper of the Turned Blades",
    desc: "You opened the tomb of the swords that betrayed you when Cloudpeak burned, and decided what they would become.",
  },
  freed_a_fated_thread: {
    label: "Thread Cutter",
    desc: "You took a life the Script had written for someone else's story and gave it back to its owner.",
  },
  nurtured_destiny_leek: {
    label: "Letting the Leeks Grow",
    desc: "You are raising a young bearer of Heaven's favour as your own disciple, so that his destiny ripens in your garden.",
  },
  eternal_dao_crowned: {
    label: "The Pen of Heaven",
    desc: "You stood before the author of the Heavenly Script and decided how the last page would read.",
  },
};

/** Short display names for companion ids, used to turn raw flags into readable labels. */
const FLAG_COMPANION_NAMES: Record<string, string> = {
  linyue: "Lin Yue", sutang: "Su Tang", qingxue: "Su Qingxue", waner: "Ye Wan'er", luchen: "Lu Chen",
  hanfeng: "Han Feng", yunxi: "Yun Xi", shenlian: "Shen Lian", ruoxi: "Bai Ruoxi", mingyue: "Ming Yue",
  huaqian: "Hua Qian", xiewuyou: "Xie Wuyou", chilian: "Chi Lian", qingcheng: "Gu Qingcheng",
  zhaolinyu: "Zhao Linyu", liuqing: "Liu Qing", baizhan: "Bai Zhan", fengzhi: "Feng Zhi", yaoling: "Yao Ling",
  xiuyin: "Xiu Yin", guwen: "Gu Wen", xuanji: "Xuan Ji", qinshuang: "Qin Shuang", yingxue: "Ying Xue",
  yanfeiyan: "Yan Feiyan", lengshuang: "Leng Shuang", duguxue: "Dugu Xue", yanming: "Yan Ming",
  tieshan: "Tie Shan", fengling: "Feng Ling", meiying: "Mei Ying", shuyao: "Shu Yao", yanluo: "Yan Luo",
  yemo: "Ye Mo", shenyi: "Shen Yi", qingmo: "Qing Mo", lingxiao: "Ling Xiao", moqing: "Mo Qing",
  huaqing: "Hua Qing", xinglan: "Xing Lan", chiyue: "Chi Yue",
};

const FLAG_SMALL_WORDS = new Set(["a", "an", "the", "of", "to", "in", "on", "at", "and", "or", "for", "with", "by", "as", "from"]);

/** "anchor_broken" → "Anchor Broken"; companion ids inside a flag become their names. */
function titleCaseFlagWords(words: string[]): string {
  return words
    .filter(Boolean)
    .map((w, i) => FLAG_COMPANION_NAMES[w] ?? (i > 0 && FLAG_SMALL_WORDS.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}

/** Flags set by pair-arc choices → the arc's title; petition flags → the petition's title. Built once. */
let FLAG_SOURCE_INDEX: { arcs: Record<string, string>; petitions: Record<string, string>; petitionChoices: Record<string, string> } | null = null;
function flagSourceIndex() {
  if (FLAG_SOURCE_INDEX) return FLAG_SOURCE_INDEX;
  const arcs: Record<string, string> = {};
  for (const arc of PAIR_ARCS) for (const step of arc.steps) for (const ch of step.choices) if (ch.setFlag) arcs[ch.setFlag] = arc.title;
  const petitions: Record<string, string> = {};
  const petitionChoices: Record<string, string> = {};
  for (const court of [...DOMAIN_COURTS_A, ...DOMAIN_COURTS_B])
    for (const pet of court.petitions) {
      petitions[pet.id] = pet.title;
      for (const opt of pet.options) if (opt.setFlag) petitionChoices[opt.setFlag] = pet.title;
    }
  FLAG_SOURCE_INDEX = { arcs, petitions, petitionChoices };
  return FLAG_SOURCE_INDEX;
}

/**
 * A readable name for any story flag. Authored labels (STORY_FLAG_META) come first; everything
 * else (hundreds of flags set by talks, courts, petitions, pair arcs and joint scenes) is named
 * from its pattern, so the player never sees a raw id with underscores.
 */
export function getFlagDisplayName(flag: string): string {
  if (STORY_FLAG_META[flag]) return STORY_FLAG_META[flag].label;
  const name = (id: string) => FLAG_COMPANION_NAMES[id] ?? titleCaseFlagWords(id.split("_"));
  let m: RegExpMatchArray | null;
  if ((m = flag.match(/^flag_([a-z]+)_(confided|tempted|oath)$/)))
    return `${name(m[1])}: ${m[2] === "confided" ? "Shared Secret" : m[2] === "tempted" ? "Velvet Temptation" : "Sworn Bond"}`;
  if ((m = flag.match(/^bond_([a-z]+)_complete$/))) return `${name(m[1])}'s Story Complete`;
  if ((m = flag.match(/^covenant_([a-z]+)_complete$/))) return `Covenant with ${name(m[1])}`;
  if ((m = flag.match(/^maiden_done_([a-z]+)$/))) return `${name(m[1])}: Sworn to You`;
  if ((m = flag.match(/^pact_([a-z]+)$/)) && FLAG_COMPANION_NAMES[m[1]]) return `Pact with ${name(m[1])}`;
  if ((m = flag.match(/^wed_([a-z]+)$/)) && FLAG_COMPANION_NAMES[m[1]]) return `Wed to ${name(m[1])}`;
  if (flag === "wed_any_domain") return "Wed a Domain Sovereign";
  const idx = flagSourceIndex();
  if ((m = flag.match(/^petition_(.+)$/)) && idx.petitions[m[1]]) return `Petition Judged: ${idx.petitions[m[1]]}`;
  if ((m = flag.match(/^joint_(.+?)(_declined)?$/))) {
    const js = JOINT_SCENES.find((j) => j.id === m![1]);
    if (js) return m[2] ? `Declined: ${js.title}` : `Shared Night: ${js.title}`;
  }
  if (idx.arcs[flag]) {
    // b_ts_yl_cooked / pa_wq_duel → the arc's title and the choice's last word(s).
    const rest = flag.replace(/^b_[a-z]{2}_[a-z]{2}_/, "").replace(/^pa_[a-z]{2}_/, "");
    return `${idx.arcs[flag]}: ${titleCaseFlagWords(rest.split("_"))}`;
  }
  if (idx.petitionChoices[flag]) return `${idx.petitionChoices[flag]}: ${titleCaseFlagWords(flag.split("_").slice(1))}`;
  // <companion>_<words> (talks, life talks, courts): "Lin Yue: Anchor Broken".
  const [head, ...tail] = flag.split("_");
  if (FLAG_COMPANION_NAMES[head] && tail.length) {
    const words = tail[0] === "life" && tail.length > 1 ? tail.slice(1) : tail;
    return `${FLAG_COMPANION_NAMES[head]}: ${titleCaseFlagWords(words)}`;
  }
  return titleCaseFlagWords(flag.split("_"));
}

export function getAlignmentTypeFromState(state: GameState): AlignmentType {
  const diff = state.righteous - state.demon;
  const total = state.righteous + state.demon;
  if (total < 10) return "neutral";
  if (state.righteous >= 25 && state.demon >= 25) return "villain";
  if (diff >= 15) return "right";
  if (diff <= -15) return "demon";
  return "neutral";
}

export function checkOptionRequirements(
  req: DialogueRequirement | undefined,
  companion: Companion,
  state: GameState
): { met: boolean; reason?: string } {
  if (!req) return { met: true };
  if (req.affection !== undefined && companion.affection < req.affection) {
    return {
      met: false,
      reason: `Needs a closer bond (${companion.gender === "male" ? "Brotherhood" : "Affection"} ${req.affection})`,
    };
  }
  if (req.trust !== undefined && companion.trust < req.trust) {
    return { met: false, reason: `Needs deeper trust (Trust ${req.trust})` };
  }
  if (req.awe !== undefined && companion.awe < req.awe) {
    return { met: false, reason: `Needs more awe of you (Awe ${req.awe})` };
  }
  if (req.renown !== undefined && state.fame.renown < req.renown) {
    return { met: false, reason: `Needs a greater name (Renown ${req.renown})` };
  }
  if (req.dread !== undefined && state.fame.dread < req.dread) {
    return { met: false, reason: `Needs a more feared name (Dread ${req.dread})` };
  }
  if (req.influence !== undefined && state.fame.influence < req.influence) {
    return { met: false, reason: `Needs more sway (Influence ${req.influence})` };
  }
  if (req.realmIndex !== undefined && state.realmIndex < req.realmIndex) {
    return { met: false, reason: `Needs ${REALM_NAMES_SHORT[req.realmIndex] ?? "a higher realm"}` };
  }
  if (req.alignment && req.alignment.length > 0) {
    const align = getAlignmentTypeFromState(state);
    if (!req.alignment.includes(align)) {
      return {
        met: false,
        reason: `Only on the ${req.alignment.map((a) => (a === "right" ? "Immortal" : a === "villain" ? "Fated Villain" : a === "demon" ? "Demon" : "Neutral")).join(" or ")} path`,
      };
    }
  }
  if (req.flag && !state.storyFlags.includes(req.flag)) {
    // A choice still to come says where it is made, so the lock reads as a road ahead, not a missing piece.
    const at = choiceSourceTitle(req.flag);
    return { met: false, reason: at ? `Opens with a choice in “${at}”` : `Needs: ${getFlagDisplayName(req.flag)}` };
  }
  if (req.notFlag && state.storyFlags.includes(req.notFlag)) {
    return { met: false, reason: `Already Chosen` };
  }
  return { met: true };
}

/** Seek Fate cards tied to the story only appear while they still make sense. */
export function encounterFits(e: Encounter, g: GameState): boolean {
  if (e.title === "The Genius at the Gate")
    return g.storyChapterIndex <= 1 && !g.storyFlags.some((f) => f.startsWith("lin_feng_"));
  if (e.title === "The Exiled Apothecary") return !g.companions.find((c) => c.id === "shenlian")?.recruited;
  // “Three of your companions have cooked… in the Spirit Kitchen”: needs the three, and the kitchen.
  if (e.title === "A Wager over Dinner")
    return g.companions.filter((c) => c.recruited && !c.staysInDomain).length >= 3 && (g.buildings.spirit_kitchen ?? 0) >= 1;
  return true;
}

export const ENCOUNTER_DECK: Encounter[] = [
  {
    title: "The Genius at the Gate",
    text: "Lin Feng, the exiled genius of Azure Mist, stands at the Grand Mountain Gate with an old ring on his finger and the easy certainty of a man who has never lost a scene. “Cloudpeak's master is a fraud,” he tells the gathering disciples. “I will prove it in three moves.” To Fate Sight his thread is gold and thick as rope. This is the face-slapping the Script wrote for him, and you are the face.",
    choices: [
      {
        tag: "[Immortal] Accept, and win cleanly without shaming him",
        type: "right",
        r: 12,
        d: 0,
        qi: 30,
        stones: 20,
        fame: 14,
        setFlag: "spared_lin_feng",
        msg: "Three moves, as promised. Just not his. The disciples cheered your restraint, and Lin Feng left with his pride bruised but whole.",
      },
      {
        tag: "[Fated Villain] Praise his talent warmly, then let the theft he meant to pin on you turn up in his bag",
        type: "demon",
        r: 4,
        d: 14,
        qi: 45,
        stones: 52,
        fame: 8,
        infamy: 12,
        setFlag: "framed_lin_feng",
        msg: "The elders praised your forgiving grace as Lin Feng was led away in chains, shouting about a frame. It was his own.",
      },
      {
        tag: "[Neutral] Decline politely and go back to your meditation",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 24,
        stones: 16,
        msg: "He shouted at an empty pavilion for an hour. The Script had no page for a villain who simply did not come out.",
      },
    ],
  },
  {
    title: "The Elder with a Black Thread",
    text: "On the bamboo ridge above Qingyun Market lies a wounded outer elder of the Righteous Alliance, clutching a sealed jade slip. The “bandits” who cut him down wore Alliance boots. To Fate Sight his thread has gone black: he learned something the Script would rather keep unwritten.",
    choices: [
      {
        tag: "[Immortal] Tend his wounds and escort him home",
        type: "right",
        r: 10,
        d: 0,
        qi: 26,
        stones: 22,
        fame: 10,
        setFlag: "vowed_orthodox_pillar",
        msg: "He lived, against the Script's plans. He now tells everyone that Cloudpeak's master is the last honest man in the province.",
      },
      {
        tag: "[Neutral] Trade him a spirit pill for a copy of the slip",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 42,
        stones: 15,
        fame: 3,
        msg: "A quiet exchange. Neither of you will speak of it, and the slip makes for very interesting reading.",
      },
      {
        tag: "[Heavenly Demon] Wait for the ‘bandits’ to return, take their Qi, and lay false tracks",
        type: "demon",
        r: 0,
        d: 13,
        qi: 75,
        stones: 38,
        infamy: 12,
        setFlag: "embraced_fated_villain",
        msg: "The black thread snapped in your hand. His would-be killers' Qi settled in your dantian while their trail pointed somewhere else entirely.",
      },
    ],
  },
  {
    title: "A Spring Meant for Someone Else",
    text: "Beneath silver mist lies an untouched spirit pool brimming with heaven-and-earth aura. Fate Sight shows golden threads woven through the water, all pointing down the road. Tomorrow, some lucky young hero was supposed to stumble in here by “accident.” You are a day early.",
    choices: [
      {
        tag: "[Immortal] Share the spring with your companions",
        type: "right",
        r: 10,
        d: 0,
        qi: 32,
        stones: 14,
        fame: 9,
        msg: "Laughter and gratitude rippled across the courtyard. The hero, wherever he is, will have to find his own miracle.",
      },
      {
        tag: "[Neutral] Meditate quietly in the shallows",
        type: "neutral",
        r: 2,
        d: 2,
        qi: 58,
        stones: 14,
        msg: "An hour of perfect stillness. Your meridians gleamed afterward.",
      },
      {
        tag: "[Heavenly Demon] Drain the spring's heart-core alone",
        type: "demon",
        r: 0,
        d: 12,
        qi: 92,
        stones: 30,
        infamy: 10,
        msg: "You swallowed the core whole and left cracked jade behind. Somewhere a Son of Destiny is going to be very confused.",
      },
    ],
  },
  {
    title: "The Shabby Youth at the Auction",
    text: "Two merchant houses bid furiously over a crate of rare spirit herbs. At the back of the hall, a young man in patched robes keeps glancing at a dusty box no one else has noticed. You know this scene. The shabby youth always buys the dusty box. The box always holds a treasure. A masked broker catches your eye.",
    choices: [
      {
        tag: "[Immortal] Expose the counterfeit herbs before honest buyers are cheated",
        type: "right",
        r: 9,
        d: 0,
        qi: 24,
        stones: 28,
        fame: 12,
        msg: "The guilds saluted your integrity. You also bought the dusty box, at a fair price, before anyone else thought to.",
      },
      {
        tag: "[Fated Villain] Buy up both houses' debts and walk out owning the crate",
        type: "demon",
        r: 3,
        d: 11,
        qi: 36,
        stones: 65,
        infamy: 8,
        setFlag: "pill_vault_monopoly",
        msg: "With one whispered signature you owned the herbs, the vaults, and the dusty box. The shabby youth is still staring at the empty table.",
      },
      {
        tag: "[Neutral] Broker a truce between the houses for a fee",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 28,
        stones: 40,
        fame: 5,
        msg: "Both merchants bowed and left half their commission in your sleeve.",
      },
    ],
  },
  {
    title: "A Courier Falls from the Clouds",
    text: "A battered courier in cloud-white livery tumbles from the sky and collapses at your gate, clutching dispatches sealed with an Upper Realm sigil. Something hunted him all the way down. His thread is black at the tip, and fading toward grey.",
    choices: [
      {
        tag: "[Immortal] Heal him and guard the letters unread",
        type: "right",
        r: 11,
        d: 0,
        qi: 28,
        stones: 25,
        fame: 12,
        setFlag: "crimson_envoy_debt",
        msg: "He wept when he saw the seals intact, and swore a quiet favour from above the clouds.",
      },
      {
        tag: "[Fated Villain] Memorise the cipher, reseal the letters and accept his thanks",
        type: "demon",
        r: 4,
        d: 12,
        qi: 38,
        stones: 48,
        infamy: 9,
        setFlag: "crimson_envoy_debt",
        msg: "He thanked you tearfully, never knowing his masters' secrets now live in your head.",
      },
      {
        tag: "[Neutral] Point him to the nearest merchant post",
        type: "neutral",
        r: 3,
        d: 1,
        qi: 26,
        stones: 22,
        msg: "You stayed clear of court affairs and collected a modest toll for the directions.",
      },
    ],
  },
  {
    title: "Steel on the Roof Tiles",
    text: "Steel glints on the roof of the Crimson-Jade Inner Pavilion. An assassin freezes under your gaze, contract slip in his teeth. It names you “the villain of Cloudpeak” in a hand that is far too elegant for a rival clan's bookkeeper.",
    choices: [
      {
        tag: "[Immortal] Disarm him and hand him to the Law Hall",
        type: "right",
        r: 10,
        d: 0,
        qi: 25,
        stones: 26,
        fame: 11,
        msg: "Even the strictest elders admired how little force you needed.",
      },
      {
        tag: "[Heavenly Demon] Put a soul seal on him and send him home",
        type: "demon",
        r: 0,
        d: 14,
        qi: 52,
        stones: 45,
        infamy: 12,
        setFlag: "embraced_fated_villain",
        msg: "By sunrise his employer was receiving false reports straight from your hand.",
      },
      {
        tag: "[Neutral] Empty his pouch and toss him down the ridge",
        type: "neutral",
        r: 2,
        d: 4,
        qi: 32,
        stones: 38,
        msg: "A tidy profit for very little lost sleep.",
      },
    ],
  },
  {
    title: "The Betrothal Caravan",
    text: "Young Master Gongsun of the Golden-Roc Clan arrives with eight palanquins of silk and a speech about how one of Cloudpeak's women is destined to marry into his house. He clearly believes he is the hero of this scene. He has not checked the Script.",
    choices: [
      {
        tag: "[Immortal] Duel him at the gate and send him home with his dignity, barely",
        type: "right",
        r: 12,
        d: 0,
        qi: 42,
        stones: 45,
        fame: 15,
        setFlag: "humiliated_young_master",
        msg: "One flick of your sleeve shattered his ceremonial halberd. Every woman on the mountain cheered.",
      },
      {
        tag: "[Fated Villain] Keep the dowry as ‘compensation for the insult’ and send him home on foot",
        type: "demon",
        r: 2,
        d: 15,
        qi: 55,
        stones: 88,
        infamy: 14,
        setFlag: "humiliated_young_master",
        msg: "The silks went to the outer disciples' winter robes. Young Master Gongsun walked the whole way down.",
      },
      {
        tag: "[Neutral] Charge him a ‘gate inspection fee’ until he gives up",
        type: "neutral",
        r: 4,
        d: 4,
        qi: 30,
        stones: 65,
        msg: "His caravan ran out of silver before it reached the inner courtyard, and turned back in shame.",
      },
    ],
  },
  {
    title: "The Overheated Cauldron",
    text: "Violet-gold smoke billows from the Nine-Tripod Alchemy Hall. A batch of spirit pills has caught a subterranean fire vein and the bronze tripod is ringing like a bell about to crack.",
    choices: [
      {
        tag: "[Immortal] Seal the vents with frost-jade Qi",
        type: "right",
        r: 10,
        d: 0,
        qi: 48,
        stones: 32,
        fame: 10,
        msg: "The cauldron chimed once, sweetly, and gave up a batch of flawless golden pills.",
      },
      {
        tag: "[Heavenly Demon] Inhale the pill-fire into your own dantian",
        type: "demon",
        r: 0,
        d: 13,
        qi: 96,
        stones: 25,
        infamy: 9,
        msg: "Scorching medicinal essence tore through your veins and left your Qi sea wider.",
      },
      {
        tag: "[Neutral] Vent the fragrant steam into the Inner Pavilion baths",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 52,
        stones: 44,
        msg: "Everyone who bathed that evening came out glowing.",
      },
    ],
  },
  {
    title: "Silk from the Velvet Caravan",
    text: "A veiled merchant from Jade Harbour unrolls bolts of moon-gauze and phoenix brocade outside the Crimson-Jade Inner Pavilion. “First pick to the master of the mountain,” she says, and adds, more quietly, “they say you are a gentle young master. I wonder.”",
    choices: [
      {
        tag: "[Immortal] Gift matching snow-silk robes to everyone in your household",
        type: "right",
        r: 11,
        d: 0,
        qi: 38,
        stones: 30,
        fame: 12,
        msg: "The evening promenade turned into a vision of quiet harmony.",
      },
      {
        tag: "[Fated Villain] Commission midnight-crimson robes, and smile so she stops wondering",
        type: "demon",
        r: 2,
        d: 12,
        qi: 64,
        stones: 48,
        infamy: 8,
        msg: "She stopped wondering. She also never overcharged Cloudpeak again.",
      },
      {
        tag: "[Neutral] Resell half the rare bolts in Cinnabar Pill Valley",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 28,
        stones: 78,
        msg: "Clean arbitrage padded the sect's coffers.",
      },
    ],
  },
  {
    title: "A Wounded Fox at the Gate",
    text: "A three-tailed silver fox limps out of the mountain mist with a hunter's barbed talisman in its shoulder and lies down beneath your gate, as if it knew this was the place to come.",
    choices: [
      {
        tag: "[Immortal] Draw out the barb and heal its spirit core",
        type: "right",
        r: 13,
        d: 0,
        qi: 54,
        stones: 35,
        fame: 13,
        msg: "Next morning a cache of spirit stones sat neatly on your threshold.",
      },
      {
        tag: "[Heavenly Demon] Bind it as a scout for the Shadow Intelligence Hall",
        type: "demon",
        r: 0,
        d: 13,
        qi: 46,
        stones: 62,
        infamy: 11,
        msg: "With a crimson contract rune on its brow, the fox now watches rival elders for you.",
      },
      {
        tag: "[Neutral] Let the herb disciples adopt it",
        type: "neutral",
        r: 6,
        d: 2,
        qi: 44,
        stones: 40,
        msg: "The fox now rules the Mystic Herb Terrace and is fed far too many spirit peaches.",
      },
    ],
  },
  {
    title: "The Blood Moon",
    text: "Once every three years the moon turns cinnabar red above Cloudpeak. Old women in Qingyun say it is the scar beyond the sky, bleeding through. Every cultivator on the mountain feels it: dormant Yin veins stirring, ambition sharpening, Heart Demons whispering louder.",
    choices: [
      {
        tag: "[Immortal] Raise a Nine-Lotus Purification Array over the sect",
        type: "right",
        r: 14,
        d: 0,
        qi: 62,
        stones: 36,
        fame: 15,
        setFlag: "blood_moon_harvester",
        msg: "Golden lotus light kept every disciple safe from their Heart Demons through the long red night.",
      },
      {
        tag: "[Heavenly Demon] Drink the moon-tide until dawn",
        type: "demon",
        r: 0,
        d: 16,
        qi: 105,
        stones: 55,
        infamy: 14,
        setFlag: "blood_moon_harvester",
        msg: "Under the red light your dantian surged with cold, intoxicating abyssal power.",
      },
      {
        tag: "[Neutral] Harvest the eclipse-blooming Blood Orchids on the cliff",
        type: "neutral",
        r: 3,
        d: 5,
        qi: 50,
        stones: 68,
        msg: "Rare midnight blossoms filled your baskets.",
      },
    ],
  },
  {
    title: "The Tomb of Turned Blades",
    text: "An earthquake splits the ivy behind the Celestial Martial Arena and reveals steps down into a forgotten sword tomb. Three hundred rusted blades stand in rows below. You know every one of them. They belonged to the disciples who turned on you, the night Cloudpeak burned.",
    choices: [
      {
        tag: "[Immortal] Kneel, forgive them, and accept what clarity remains",
        type: "right",
        r: 12,
        d: 0,
        qi: 68,
        stones: 40,
        fame: 14,
        setFlag: "ancient_sword_tomb_heir",
        msg: "The blades bowed in unison. Whatever the Script made of them, the sword-intent they left behind was honest.",
      },
      {
        tag: "[Fated Villain] Melt them down into Starsteel and tribute",
        type: "demon",
        r: 1,
        d: 14,
        qi: 52,
        stones: 95,
        infamy: 12,
        setFlag: "ancient_sword_tomb_heir",
        msg: "Your forge roared all night. Betrayal makes a surprisingly fine alloy.",
      },
      {
        tag: "[Neutral] Seal the tomb as a private training ground for your vanguard",
        type: "neutral",
        r: 5,
        d: 4,
        qi: 58,
        stones: 52,
        setFlag: "ancient_sword_tomb_heir",
        msg: "Your vanguard trains among the old blades now. Their discipline has never been sharper.",
      },
    ],
  },
  {
    title: "Two Trays in the Corridor",
    text: "Two of your companions meet outside your study at the same late hour, one with snow-lotus soup, the other with spiced plum wine. Neither is willing to yield the doorway, and both are pretending this is a coincidence.",
    choices: [
      {
        tag: "[Immortal] Invite both in for tea and poetry until the rain stops",
        type: "right",
        r: 10,
        d: 0,
        qi: 55,
        stones: 35,
        fame: 8,
        setFlag: "velvet_court_truce",
        msg: "Warm conversation melted the rivalry into something close to friendship.",
      },
      {
        tag: "[Fated Villain] Invite both in, and close the door",
        type: "demon",
        r: 2,
        d: 12,
        qi: 88,
        stones: 45,
        infamy: 8,
        msg: "What was said behind that door stayed there. Both of them were smiling in the morning.",
      },
      {
        tag: "[Neutral] Taste both, praise both, and walk each home",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 48,
        stones: 50,
        msg: "Each returned to her pavilion content, with a lingering goodnight.",
      },
    ],
  },
  {
    title: "The Sky-Lantern Festival",
    text: "Thousands of paper lanterns drift up from the mountain terraces as disciples, servants and companions write their wishes to the heavens. You have read the heavens' reply to most wishes. You write one anyway.",
    choices: [
      {
        tag: "[Immortal] Write a vow to protect Cloudpeak and everyone in it",
        type: "right",
        r: 13,
        d: 0,
        qi: 60,
        stones: 42,
        fame: 16,
        setFlag: "lantern_festival_sovereign",
        msg: "Your lantern rose highest of all, watched by many fond eyes.",
      },
      {
        tag: "[Fated Villain] Write ‘Heaven will read what I write’ in bold vermilion",
        type: "demon",
        r: 3,
        d: 14,
        qi: 75,
        stones: 60,
        infamy: 14,
        setFlag: "lantern_festival_sovereign",
        msg: "Your calligraphy drew more than a few long looks, and one or two worried ones.",
      },
      {
        tag: "[Neutral] Slip away with your favourite to watch from the roof",
        type: "neutral",
        r: 6,
        d: 4,
        qi: 68,
        stones: 45,
        setFlag: "lantern_festival_sovereign",
        msg: "High above a sea of lanterns, she leaned into your shoulder until midnight.",
      },
    ],
  },
  {
    title: "The Imperial Censor",
    text: "A censor bearing the old Imperial Court's seal demands an “inspection tribute” of Spirit Stones from your Spirit Vein. He speaks to you the way men speak to minor villains in other people's stories: slowly, loudly, and with great confidence.",
    choices: [
      {
        tag: "[Immortal] Present Cloudpeak's charter and let him read it aloud",
        type: "right",
        r: 11,
        d: 0,
        qi: 44,
        stones: 48,
        fame: 13,
        msg: "Faced with spotless records and many witnesses, he paid a fine for wasting your morning.",
      },
      {
        tag: "[Fated Villain] Wine him, record his indiscretions on memory-jade, and smile",
        type: "demon",
        r: 2,
        d: 14,
        qi: 50,
        stones: 96,
        infamy: 12,
        msg: "He waived the tax and left his own purse behind, hands shaking.",
      },
      {
        tag: "[Neutral] Give him a tour of the Martial Arena",
        type: "neutral",
        r: 4,
        d: 5,
        qi: 40,
        stones: 58,
        msg: "One look at your vanguard convinced him to tax a softer mountain.",
      },
    ],
  },
  {
    title: "The Painting That Remembers",
    text: "An old ink painting on the Scripture Tower's third floor begins to bleed pink mist. Junior scholars who breathe it fall into waking dreams of Cloudpeak burning, ten thousand years ago. The painting was made by one of your first disciples. It remembers the night better than you do.",
    choices: [
      {
        tag: "[Immortal] Shatter the illusion with a single clap of sword-heart Qi",
        type: "right",
        r: 12,
        d: 0,
        qi: 56,
        stones: 38,
        fame: 12,
        msg: "The mist broke like glass. The scholars woke and bowed, and did not ask why your hands were shaking.",
      },
      {
        tag: "[Heavenly Demon] Refine the painting's memory-spirit into a talisman",
        type: "demon",
        r: 0,
        d: 14,
        qi: 82,
        stones: 54,
        infamy: 11,
        msg: "You bound the old memory into your sleeve. It whispers sometimes, about who held the torch.",
      },
      {
        tag: "[Neutral] Move the painting to the Inner Pavilion and seal it",
        type: "neutral",
        r: 4,
        d: 6,
        qi: 62,
        stones: 46,
        msg: "In your private gallery its dreams are gentle, and only of the good years.",
      },
    ],
  },
  {
    title: "The Blind Zither Player",
    text: "A blind musician pauses beneath your mountain pine and plucks a seven-string melody that makes Cloudpeak's ambient Qi ripple like golden water. “Strange,” he murmurs. “Most men have a destiny I can hear. You sound like silence.”",
    choices: [
      {
        tag: "[Immortal] Offer warm wine and listen in silence until the last note",
        type: "right",
        r: 11,
        d: 0,
        qi: 72,
        stones: 30,
        fame: 11,
        msg: "Moved, he left you a jade tuning peg humming with Dao insight.",
      },
      {
        tag: "[Fated Villain] Answer his zither with your own Qi resonance",
        type: "demon",
        r: 3,
        d: 12,
        qi: 84,
        stones: 48,
        infamy: 10,
        msg: "His seventh string snapped before your pressure. He bowed, smiling, as if he had been hoping for it.",
      },
      {
        tag: "[Neutral] Pay him to play a moonlit concert for the household",
        type: "neutral",
        r: 6,
        d: 2,
        qi: 60,
        stones: 42,
        msg: "Music drifted over the lotus pond late into the night.",
      },
    ],
  },
  {
    title: "Smuggled Meteor Iron",
    text: "Night-watch disciples stop a mule train sneaking past your western cliff with unrefined meteor iron hidden under sacks of grain. The muleteers kneel, certain they are about to meet the cruel master of the mountain they have heard about.",
    choices: [
      {
        tag: "[Immortal] Buy the ore at a fair price and hire the miners",
        type: "right",
        r: 10,
        d: 0,
        qi: 40,
        stones: 52,
        fame: 12,
        msg: "The miners joined your Spirit Vein crew and still cannot quite believe their luck.",
      },
      {
        tag: "[Heavenly Demon] Seize the contraband as forfeit",
        type: "demon",
        r: 0,
        d: 13,
        qi: 48,
        stones: 92,
        infamy: 12,
        msg: "Every ingot went straight into the Celestial Artifact Forge.",
      },
      {
        tag: "[Neutral] Take a thirty-percent toll and wave them through",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 35,
        stones: 68,
        msg: "Effortless mountain customs revenue.",
      },
    ],
  },
  {
    title: "Lightning in the Bamboo",
    text: "Tribulation lightning strikes the bamboo grove behind your abode on a cloudless day. You were meant to be standing there. Instead it leaves a single stalk of ancient Thunder-Jade Bamboo crackling with silver arcs.",
    choices: [
      {
        tag: "[Immortal] Transplant the living stalk beside the Scripture Tower",
        type: "right",
        r: 11,
        d: 0,
        qi: 66,
        stones: 38,
        fame: 11,
        msg: "Its soft thunder-hum keeps every meditating disciple awake and clear.",
      },
      {
        tag: "[Heavenly Demon] Strip out the lightning marrow to temper your spine",
        type: "demon",
        r: 0,
        d: 14,
        qi: 98,
        stones: 40,
        infamy: 10,
        msg: "Silver arcs danced across your knuckles. Heaven's attack, digested.",
      },
      {
        tag: "[Neutral] Carve the branches into lightning-warded hairpins",
        type: "neutral",
        r: 6,
        d: 2,
        qi: 54,
        stones: 55,
        msg: "Every member of your household received one from your hand.",
      },
    ],
  },
  {
    title: "The Exiled Apothecary",
    text: "An apothecary expelled from the Bamboo Sanctuary begs for refuge at your gate. In exchange he offers a tattered scroll for “Heavenly Blossom Dual-Qi Nectar.” Shen Lian, if she were here, would recognise her own handwriting on it.",
    choices: [
      {
        tag: "[Immortal] Take him in, reform his habits and give him the herb terrace",
        type: "right",
        r: 10,
        d: 0,
        qi: 46,
        stones: 44,
        fame: 10,
        msg: "Under firm oversight his herb yields doubled within a week.",
      },
      {
        tag: "[Fated Villain] Keep the nectar scroll for the Inner Pavilion",
        type: "demon",
        r: 2,
        d: 13,
        qi: 86,
        stones: 58,
        infamy: 9,
        msg: "One drop was enough to make an ordinary evening memorable.",
      },
      {
        tag: "[Neutral] Buy the scroll and send him safely on to Jade Harbour",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 50,
        stones: 52,
        msg: "A discreet acquisition with no diplomatic friction.",
      },
    ],
  },
  {
    title: "The Ladder in the Clouds",
    text: "At golden hour the clouds part above Cloudpeak to show a staircase of white jade climbing toward the Upper Realm. It is only a mirage, the elders say. But the people who live at the top of it are real, and someone up there is looking down.",
    choices: [
      {
        tag: "[Immortal] Lead the whole sect in a dawn meditation beneath it",
        type: "right",
        r: 14,
        d: 0,
        qi: 80,
        stones: 45,
        fame: 16,
        msg: "Faint bells answered from the clouds and blessed the sect's foundation.",
      },
      {
        tag: "[Fated Villain] Raise your sword-intent toward it, politely, like a promise",
        type: "demon",
        r: 2,
        d: 15,
        qi: 94,
        stones: 55,
        infamy: 15,
        msg: "The mirage trembled. Somewhere above, a cup of tea was set down very carefully.",
      },
      {
        tag: "[Neutral] Collect the falling cloud-dew into jade vats",
        type: "neutral",
        r: 5,
        d: 4,
        qi: 64,
        stones: 76,
        msg: "Three vats of crystalline dew, and no questions from above.",
      },
    ],
  },
  {
    title: "Laughter in the Hot Spring",
    text: "Steam rises thick from the Inner Pavilion's private spring. Soft splashing and hushed laughter carry over the bamboo screen; several of your companions are bathing together after evening practice, and someone has just said your name.",
    choices: [
      {
        tag: "[Immortal] Leave warm towels and lotus wine on the ledge, and go",
        type: "right",
        r: 9,
        d: 0,
        qi: 52,
        stones: 36,
        fame: 8,
        msg: "Touched, they invited you to moonlit tea afterward, fully dressed and very pleased with you.",
      },
      {
        tag: "[Fated Villain] Clear your throat on the other side of the screen",
        type: "demon",
        r: 2,
        d: 12,
        qi: 90,
        stones: 45,
        infamy: 6,
        msg: "Shrieks, laughter, and then an invitation. The lamps went out early.",
      },
      {
        tag: "[Neutral] Warm the spring's array with Yang Qi from outside",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 66,
        stones: 42,
        msg: "Everyone came out glowing, and none of them knew why.",
      },
    ],
  },
  {
    title: "The Straw-Cloak Hermit",
    text: "An old man in a straw cloak taps a bamboo stick against the boulder at the Grand Mountain Gate. “I hear the master here is a gentle young man,” he says. “I'd like to see if that's true. One move.”",
    choices: [
      {
        tag: "[Immortal] Exchange one plain, honest palm strike",
        type: "right",
        r: 13,
        d: 0,
        qi: 78,
        stones: 42,
        fame: 15,
        msg: "He laughed, tossed you a manual fragment, and was gone into the mist.",
      },
      {
        tag: "[Heavenly Demon] Open your full domain and push him back three steps",
        type: "demon",
        r: 0,
        d: 15,
        qi: 88,
        stones: 58,
        infamy: 14,
        msg: "His straw hat split in two. He bowed low. ‘Not gentle at all,’ he said, delighted.",
      },
      {
        tag: "[Neutral] Offer him aged spirit wine instead",
        type: "neutral",
        r: 6,
        d: 3,
        qi: 64,
        stones: 50,
        msg: "Over the wine he mentioned a spirit-stone seam along the north cliff.",
      },
    ],
  },
  {
    title: "A Wager over Dinner",
    text: "To settle a friendly wager about who knows your tastes best, three of your companions have cooked rival spirit feasts in the Spirit Kitchen. All three are watching you lift your chopsticks. None of them is breathing.",
    choices: [
      {
        tag: "[Immortal] Praise each dish's heart and declare a three-way tie",
        type: "right",
        r: 10,
        d: 0,
        qi: 62,
        stones: 38,
        fame: 9,
        setFlag: "velvet_court_truce",
        msg: "Radiant smiles all round. Nobody believed the tie, and nobody minded.",
      },
      {
        tag: "[Fated Villain] Announce that dessert will be judged in private",
        type: "demon",
        r: 2,
        d: 11,
        qi: 85,
        stones: 46,
        infamy: 6,
        msg: "Chopsticks clattered. Three faces went pink. The wager was extended indefinitely.",
      },
      {
        tag: "[Neutral] Judge the Qi density of each dish with scholarly precision",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 72,
        stones: 44,
        msg: "The rich culinary Qi nourished your meridians for days.",
      },
    ],
  },
  {
    title: "A Line of the Script",
    text: "Deep in meditation, you glimpse a single line of the Heavenly Script hanging in the dark behind your eyes: “On this day, the villain of Cloudpeak loses his temper before the whole sect.” The day is young. Someone is already walking up the steps to provoke you.",
    choices: [
      {
        tag: "[Immortal] Stay calm all day, whatever comes",
        type: "right",
        r: 11,
        d: 0,
        qi: 40,
        stones: 20,
        fame: 10,
        msg: "Insults, a spilled teapot, a forged letter. You smiled through all of it. By sunset, the line had faded from the page.",
      },
      {
        tag: "[Fated Villain] Lose your temper exactly once, at the provocateur, on purpose",
        type: "demon",
        r: 3,
        d: 11,
        qi: 55,
        stones: 45,
        infamy: 8,
        msg: "The Script got its scene. It just had the wrong target. The man who came to provoke you will not be coming back.",
      },
      {
        tag: "[Neutral] Spend the whole day in Closed-door Seclusion",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 70,
        stones: 10,
        msg: "Nobody can provoke a closed door. Your cultivation deepened in the quiet.",
      },
    ],
  },
  {
    title: "The Cancelled Engagement",
    text: "A minor clan's envoy arrives at the gate, flushed with righteous anger, to publicly cancel the engagement between his young mistress and “the worthless master of Cloudpeak.” There has never been any such engagement. The Script, it seems, has misfiled a scene.",
    choices: [
      {
        tag: "[Immortal] Gently explain the mistake and send him home with tea",
        type: "right",
        r: 10,
        d: 0,
        qi: 30,
        stones: 30,
        fame: 12,
        msg: "He left mortified and grateful. His young mistress sent a very apologetic letter, and then another, less apologetic one.",
      },
      {
        tag: "[Fated Villain] Accept the cancellation with tears in your eyes, before witnesses",
        type: "demon",
        r: 2,
        d: 10,
        qi: 40,
        stones: 60,
        infamy: 6,
        msg: "Half the province now pities you, and his clan is paying 'compensation' to make the story go away.",
      },
      {
        tag: "[Neutral] Charge him for wasting the gatekeeper's afternoon",
        type: "neutral",
        r: 4,
        d: 4,
        qi: 25,
        stones: 50,
        msg: "He paid, still not entirely sure what had happened.",
      },
    ],
  },
  {
    title: "Gold in an Outer Disciple's Blood",
    text: "At the spirit-root test, a scrawny outer disciple cuts his finger and his blood glows faintly gold. Fate Sight shows a thin new thread of Heaven's favour spooling out of him. A hidden bloodline is waking, and a small Son of Destiny with it.",
    choices: [
      {
        tag: "[Immortal] Teach him honestly, and help him cut the thread when he is ready",
        type: "right",
        r: 12,
        d: 0,
        qi: 35,
        stones: 20,
        fame: 10,
        setFlag: "freed_a_fated_thread",
        msg: "He will rise on his own strength, not Heaven's. The thread is already thinner.",
      },
      {
        tag: "[Fated Villain] Raise him as your own, and let the leek grow",
        type: "demon",
        r: 4,
        d: 12,
        qi: 30,
        stones: 40,
        infamy: 6,
        setFlag: "nurtured_destiny_leek",
        msg: "He calls you Master with shining eyes. When his destiny ripens, it will ripen in your garden.",
      },
      {
        tag: "[Neutral] Note his name and change nothing",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 45,
        stones: 25,
        msg: "Every good player watches the pieces before moving any.",
      },
    ],
  },
  {
    title: "A Black Thread in the Market",
    text: "In Qingyun Border Market a noodle-seller's daughter laughs at a customer's joke. Fate Sight shows her thread black from end to end. In some hero's story, she is the girl who dies so that he can swear vengeance. She has no idea.",
    choices: [
      {
        tag: "[Immortal] Hire her family into Cloudpeak, far from the hero's road",
        type: "right",
        r: 13,
        d: 0,
        qi: 25,
        stones: 10,
        fame: 12,
        setFlag: "freed_a_fated_thread",
        msg: "On the third day in Cloudpeak, her thread turned an ordinary, beautiful grey.",
      },
      {
        tag: "[Fated Villain] Save her at the last moment, right in front of the hero",
        type: "demon",
        r: 2,
        d: 12,
        qi: 50,
        stones: 55,
        infamy: 10,
        msg: "The hero arrived for his tragedy and found you already playing his part. The province now tells the story with you as its saviour.",
      },
      {
        tag: "[Neutral] Buy a bowl of noodles and watch",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 30,
        stones: 15,
        msg: "Good noodles. A troubling thread. You will remember both.",
      },
    ],
  },
  {
    title: "The Rigged Bracket",
    text: "The Righteous Alliance posts the bracket for its junior tournament. A Cloudpeak disciple has been drawn, by pure chance, against the Alliance's favourite son in the final round, and the judges are all the favourite son's uncles. Everyone expects a humiliation. They are not wrong. They are only wrong about whose.",
    choices: [
      {
        tag: "[Immortal] Train your disciple to win fairly in front of everyone",
        type: "right",
        r: 12,
        d: 0,
        qi: 30,
        stones: 35,
        fame: 15,
        msg: "Your disciple won so cleanly that even the uncles had to applaud.",
      },
      {
        tag: "[Fated Villain] Let the judges cheat, loudly, and have it recorded on memory-jade",
        type: "demon",
        r: 3,
        d: 12,
        qi: 40,
        stones: 70,
        infamy: 9,
        msg: "The recording circulated by nightfall. The favourite son's 'victory' has become a province-wide joke.",
      },
      {
        tag: "[Neutral] Bet heavily on your own disciple",
        type: "neutral",
        r: 4,
        d: 4,
        qi: 20,
        stones: 85,
        msg: "Very long odds. Very satisfying payout.",
      },
    ],
  },
  {
    title: "Devotion, Unrequested",
    text: "Three of your disciples kneel outside your study at dawn. A slanderer who spread lies about you in Qingyun Market has, they report, 'decided to leave the province.' They do not say how. They look up at you with shining, terrifying devotion, waiting to be praised.",
    choices: [
      {
        tag: "[Immortal] Thank their loyalty, then teach them where the line is",
        type: "right",
        r: 11,
        d: 0,
        qi: 35,
        stones: 20,
        fame: 8,
        msg: "They listened closely. Devotion with a conscience is worth ten without.",
      },
      {
        tag: "[Fated Villain] Praise them softly, and give them their next name",
        type: "demon",
        r: 0,
        d: 13,
        qi: 50,
        stones: 50,
        infamy: 11,
        setFlag: "embraced_fated_villain",
        msg: "They left glowing. By evening, a second slanderer had also decided to travel.",
      },
      {
        tag: "[Neutral] Say nothing, and let them wonder what you think",
        type: "neutral",
        r: 3,
        d: 4,
        qi: 40,
        stones: 30,
        msg: "Your silence frightened them more than any order could. Good.",
      },
    ],
  },
];

export interface GuidedTopicGroup {
  id: string;
  title: string;
  options: DialogueOption[];
}

const SIGNATURE_GUIDED_OVERRIDES: Record<string, GuidedTopicGroup[]> = {
  qingxue: [
    {
      id: "heart",
      title: "Heart & Secrets",
      options: [
        {
          id: "qx_snow_tea",
          tone: "noble",
          label: "Drink snow-petal tea & ask why she avoids the elders",
          prompt: "You carry Azure Peak's expectations alone on your shoulders. Sit with me. No titles, no sword stances tonight.",
          localReply: "*Her cold fingers pause over the porcelain cup.* Everyone praises the 'peerless Saintess,' yet never asks how heavy frost feels after ten years. Stay... just until the tea cools.",
          localThought: "Around him, my sword heart stops trembling.",
          setFlag: "flag_qingxue_confided",
          deltas: { affection: 6, trust: 7, awe: 2, corruption: -4 },
        },
        {
          id: "qx_trust_veil",
          tone: "charm",
          label: "Step inside her frost aura & steady her wrist",
          prompt: "Your frost-meridian trembles slightly at dusk, Qingxue. Let my Qi warm your pulse before the elders notice.",
          localReply: "*She stiffens as your fingers clasp hers, then slowly exhales.* Shameless... Your Qi runs warmer than any furnace, Senior Brother.",
          localThought: "If anyone saw how easily I let him touch my wrist...",
          req: { trust: 25 },
          deltas: { affection: 7, trust: 4, jealousy: -3 },
        },
        {
          id: "qx_villain_crack",
          tone: "villain",
          label: "Whisper that orthodoxy uses her like an ornament",
          prompt: "The elders call you a Saintess only so long as you bleed quietly for their pride. How long before you choose yourself, and me?",
          localReply: "*Her gaze narrows sharply, yet she does not draw her sword.* Speak blasphemy like that to anyone else and I'd freeze their tongue... Why do your lies sound truer than their vows?",
          localThought: "He's poison wrapped in silk, yet I'm leaning closer.",
          req: { affection: 30 },
          setFlag: "flag_qingxue_tempted",
          deltas: { awe: 6, affection: 5, corruption: 8, demon: 3 },
        },
      ],
    },
    {
      id: "reputation",
      title: "Reputation & Flags",
      options: [
        {
          id: "qx_linfeng_framed",
          tone: "villain",
          label: "Discuss Lin Feng's disgrace with an innocent smile",
          prompt: "A pity about Lin Feng's trial, isn't it? Still, Cloudpeak must appear spotless under our watch.",
          localReply: "*She studies your serene smile in silence.* Everyone celebrated your mercy that day... Only I noticed Lin Feng never stood a chance once you stepped onto the stage.",
          localThought: "He plays the hero and the judge in the same breath.",
          req: { flag: "framed_lin_feng" },
          deltas: { awe: 7, trust: 3, corruption: 5 },
        },
        {
          id: "qx_linfeng_spared",
          tone: "noble",
          label: "Reflect on sparing Lin Feng cleanly",
          prompt: "Defeating an arrogant rival without humiliating the outer hall kept the sect united. Do you agree, Junior Sister?",
          localReply: "*A genuine, rare smile softens her frosty features.* Most prodigies would have crushed him to boast. Your restraint proved why the whole peak respects your name.",
          localThought: "Perhaps he truly is the pillar Cloudpeak awaited.",
          req: { flag: "spared_lin_feng" },
          deltas: { trust: 8, affection: 6, corruption: -5, righteous: 3 },
        },
        {
          id: "qx_renown_pillar",
          tone: "noble",
          label: "Speak of your righteous renown across the provinces",
          prompt: "Word of our Cloudpeak justice now reaches distant valleys. Stand beside me when the Grand Summit convenes.",
          localReply: "With your reputation shining beside my sword, no hidden sect will dare mock us again.",
          localThought: "Standing equal beside him feels like fate.",
          req: { renown: 40 },
          deltas: { affection: 6, trust: 6, awe: 5 },
        },
        {
          id: "qx_dread_confront",
          tone: "intimate",
          label: "Own the rumours of your ruthless reputation",
          prompt: "They whisper I wear a saint's robes over a demon's heart. Tell me: are you afraid to stay in this chamber with me?",
          localReply: "*She steps right up to your chest, lifting her chin defiantly.* Afraid? If you are truly a demon, then try conquering a Saintess right here.",
          localThought: "Heaven help me, I want him to win.",
          req: { dread: 35, affection: 40 },
          deltas: { affection: 8, awe: 5, corruption: 6 },
        },
      ],
    },
  ],
  waner: [
    {
      id: "heart",
      title: "Heart & Secrets",
      options: [
        {
          id: "wn_mask_game",
          tone: "charm",
          label: "Pour crimson wine & ask what she really hides",
          prompt: "You laugh effortlessly through every banquet, Wan'er. Drop the silk fan. Show me the woman beneath the Crimson Moon title.",
          localReply: "*She leans across the low table, tapping your lips with her fan.* Careful, Master~ Peek behind my veil and you'll have to take responsibility for everything you find.",
          localThought: "He actually looked past my smile instead of staring at my sleeves.",
          setFlag: "flag_waner_confided",
          deltas: { affection: 6, trust: 6, awe: 3 },
        },
        {
          id: "wn_schemers_toast",
          tone: "villain",
          label: "Trade blackmail ledgers over spiced wine",
          prompt: "Here: the three elders secretly skimming herb tributes. Decide tonight whether we ruin them slowly or let them beg.",
          localReply: "*Her crimson eyes sparkle with wicked delight.* Oh, how romantic~ Most men bring flowers; you bring me ruined elders on a silver tray.",
          localThought: "Nobody in nine realms matches my appetite like he does.",
          req: { trust: 25 },
          setFlag: "flag_waner_tempted",
          deltas: { affection: 8, trust: 5, awe: 5, corruption: 5, demon: 3 },
        },
        {
          id: "wn_jealousy_soothe",
          tone: "intimate",
          label: "Pull her onto your lap & silence her teasing",
          prompt: "Stop counting my other allies for five breaths, Wan'er. Right now my eyes are only on you.",
          localReply: "*She gasps softly before melting against your shoulder with a wicked purr.* Mm... keep pinning me down like that and I might almost forgive your crowded courtyard~",
          localThought: "His grip makes my knees weak every single time.",
          req: { affection: 45 },
          deltas: { affection: 8, jealousy: -8, trust: 3 },
        },
      ],
    },
    {
      id: "reputation",
      title: "Reputation & Flags",
      options: [
        {
          id: "wn_framed_applause",
          tone: "villain",
          label: "Laugh over Lin Feng's courtroom humiliation",
          prompt: "Watching Lin Feng shout about a frame while the elders praised my 'humility': admit it, you enjoyed the show.",
          localReply: "*She giggles behind her velvet sleeve.* Enjoyed it? Darling, I nearly wrote poetry about his face when the chains snapped shut~",
          localThought: "So shameless, so sly... completely irresistible.",
          req: { flag: "framed_lin_feng" },
          deltas: { affection: 8, awe: 6, corruption: 6 },
        },
        {
          id: "wn_pavilion_tease",
          tone: "charm",
          label: "Tease her about the multi-guest Pavilion Banquet",
          prompt: "Watching you trade velvet barbs across the wine table was half the evening's entertainment.",
          localReply: "Oh please, you orchestrated every glance in that hall! Don't pretend you didn't love watching us vie for your cup.",
          localThought: "I'm determined to outshine every single rival at his table.",
          req: { flag: "secret_pavilion_pact" },
          deltas: { affection: 6, trust: 4 },
        },
        {
          id: "wn_influence_empire",
          tone: "villain",
          label: "Plan shadow-court control across the provinces",
          prompt: "Our Influence already shapes half the merchant guilds. Together we'll make every sect bow before a sword is even drawn.",
          localReply: "Now you're speaking my favourite prayer. Name the next target, Sovereign.",
          localThought: "With him, I won't just rule shadows; I'll crown the night.",
          req: { influence: 35 },
          deltas: { affection: 6, trust: 6, awe: 6 },
        },
      ],
    },
  ],
  linyue: [
    {
      id: "heart",
      title: "Heart & Secrets",
      options: [
        {
          id: "ly_warm_broth",
          tone: "noble",
          label: "Share lotus-seed broth & comfort her worries",
          prompt: "You've been tending wounded disciples since dawn, Lin Yue. Sit beside me and let someone take care of you for once.",
          localReply: "*She cradles the warm bowl with both hands, her lashes fluttering softly.* Everyone in Azure Mist only ever asked what my Gentle Dew vein could heal for them... Thank you for seeing me, Senior Brother.",
          localThought: "Why does his kindness make my chest ache more than any wound?",
          setFlag: "flag_linyue_confided",
          deltas: { affection: 7, trust: 8, corruption: -4 },
        },
        {
          id: "ly_brother_doubt",
          tone: "villain",
          label: "Warn her bluntly about the ring on her brother's hand",
          prompt: "I tried to spare your brother's pride, Lin Yue, but the thing in his ring endangers you most of all. Stay inside my inner courtyard until I've dealt with it.",
          localReply: "*She bites her lower lip, clutching your sleeve tightly.* Brother never listens when I beg him to stop... Only beside you do I actually feel safe.",
          localThought: "Even if the world says I should stand by my brother, my heart already belongs to this courtyard.",
          req: { trust: 25 },
          setFlag: "flag_linyue_tempted",
          deltas: { affection: 8, trust: 5, corruption: 8, demon: 4 },
        },
        {
          id: "ly_thunder_shelter",
          tone: "intimate",
          label: "Hold her close as mountain thunder rolls overhead",
          prompt: "Your fingers are trembling again. Come here. Rest your head against my chest until the storm passes.",
          localReply: "*She buries her warm cheek against your collar without a second of hesitation, her breath soft against your throat.* Please don't let go yet...",
          localThought: "If this polite mask of his ever breaks, I won't even try to run.",
          req: { affection: 40 },
          deltas: { affection: 8, trust: 5, jealousy: -4 },
        },
      ],
    },
  ],
  shenlian: [
    {
      id: "heart",
      title: "Heart & Secrets",
      options: [
        {
          id: "sl_cauldron_night",
          tone: "charm",
          label: "Join her by the midnight furnace & test her pulse",
          prompt: "Sixty years tending cold tripods alone is too long, Elder Shen. Let me tend the fire tonight while you rest.",
          localReply: "*A slow, sultry smile warms her emerald-silk poise as she rests two fingers below your wrist.* Careful, young Sovereign. An apothecary knows exactly what a racing pulse means.",
          localThought: "One hour beside him melts sixty years of seclusion.",
          setFlag: "flag_shenlian_confided",
          deltas: { affection: 7, trust: 6, awe: 3 },
        },
        {
          id: "sl_taboo_elixir",
          tone: "villain",
          label: "Fund her outlawed Dual-Essence Elixir research",
          prompt: "The orthodox elders banned your master's Dual-Qi formula out of cowardice. Refine it with me in secret; we'll test its warmth ourselves.",
          localReply: "*Her breath catches near the brazier glow, emerald eyes darkening with desire.* You truly fear no taboo... Lock the hall doors, and I will show you why the elders feared this prescription.",
          localThought: "He turns my forbidden research into pure temptation.",
          req: { trust: 28 },
          setFlag: "flag_shenlian_tempted",
          deltas: { affection: 8, awe: 5, corruption: 7, demon: 3 },
        },
      ],
    },
  ],
  ruoxi: [
    {
      id: "heart",
      title: "Heart & Secrets",
      options: [
        {
          id: "rx_post_spar",
          tone: "noble",
          label: "Toss her a jar of northern wine after a heavy spar",
          prompt: "Your glaive nearly cleaved my sleeve on the seventh strike, Ruoxi. Drink. No clan politics on these arena steps.",
          localReply: "*She wipes sweat from her collarbone and drinks deeply, grinning fiercely.* Ha! Every other nobleman begs me to hold back so their pride stays intact. You only strike harder!",
          localThought: "Finally, a man whose back is strong enough to stand beside.",
          setFlag: "flag_ruoxi_confided",
          deltas: { affection: 7, trust: 7, awe: 5 },
        },
        {
          id: "rx_pin_blade",
          tone: "intimate",
          label: "Pin her frost glaive & step inside her guard",
          prompt: "You always fight like you're still defending a fallen clan alone. Drop your guard for ten breaths. I've got you.",
          localReply: "*Pinned against the weapon rack, her fierce glare wavers into a hot crimson flush.* T-ten breaths, no more... and don't you dare tell the others I let you this close!",
          localThought: "Why does my heart pound harder now than during the duel?",
          req: { affection: 38, awe: 25 },
          setFlag: "flag_ruoxi_tempted",
          deltas: { affection: 8, awe: 5, jealousy: -4 },
        },
      ],
    },
  ],
  qingcheng: [
    {
      id: "heart",
      title: "Heart & Secrets",
      options: [
        {
          id: "qc_cipher_wine",
          tone: "villain",
          label: "Toast over stolen Imperial Court cipher ledgers",
          prompt: "You walked out of the Upper Court with half their secrets in your sleeve, Qingcheng. Tell me what price finally wins the Matriarch herself.",
          localReply: "*Her golden hairpin chimes softly as she traces your jawline with a painted nail.* Gold buys informants, darling. Only a throne carved by your own hand buys me.",
          localThought: "A predator who speaks my language without blinking.",
          setFlag: "flag_qingcheng_confided",
          deltas: { affection: 7, trust: 5, awe: 6, corruption: 4 },
        },
        {
          id: "qc_velvet_throne",
          tone: "intimate",
          label: "Catch the drop of amber wine from her fingertips",
          prompt: "You love testing men from behind a silk screen. Come sit on the armrest and see who commands this room tonight.",
          localReply: "*A low, breathless laugh escapes her throat as you catch her wrist and pull her down.* Bold Sovereign... It seems the spy has finally been captured.",
          localThought: "I never thought kneeling beside a throne would taste this intoxicating.",
          req: { affection: 40 },
          setFlag: "flag_qingcheng_tempted",
          deltas: { affection: 8, trust: 5, awe: 4, jealousy: -5 },
        },
      ],
    },
  ],
};

function getArchetypeHeartOptions(c: Companion, visitCount: number): DialogueOption[] {
  const fav = c.favoriteThings?.[0] ?? "quiet spirit tea";
  const fav2 = c.favoriteThings?.[1] ?? "moonlit silk";
  const peeve = c.petPeeves?.[0] ?? "empty boasts";
  const quirk =
    c.spicyQuirk ??
    "Her composure cracks completely whenever you speak low beside her ear.";

  if (c.gender === "male") {
    const v = visitCount % 3;
    return [
      {
        id: `${c.id}_heart_drink`,
        tone: "noble",
        label: `Share ${fav} & ask about his clan past`,
        prompt:
          v === 0
            ? `Enough battle reports for tonight. Pour ${fav} and tell me what drove you to pick up steel in the first place.`
            : v === 1
            ? `Bring out the ${fav2}, Brother. Tell me which battle in the Nine Provinces left that scar on your guard.`
            : `The mountain is quiet tonight. Drink with me and speak plainly of the oath that brought you to Cloudpeak.`,
        localReply:
          v === 0
            ? `*${c.name} lets out a quiet breath, setting his weapon beside the bench.* Few ask without wanting a favour afterward. Sit. Let me tell you about the autumn my banner first fell.`
            : v === 1
            ? `*${c.name} laughs roughly, clinking his jar against yours.* That scar taught me never to trust a smiling magistrate. With you leading Cloudpeak, at least our blades strike true.`
            : `*He drains his cup and nods with fierce respect.* From the day you welcomed me at the Mountain Gate, my steel found its real home.`,
        localThought: "He treats sworn brothers like blood, not disposable pawns.",
        setFlag: `flag_${c.id}_confided`,
        deltas: { affection: 7, trust: 7, awe: 3 },
      },
      {
        id: `${c.id}_heart_strategy`,
        tone: "charm",
        label: "Respect his dislike of hypocrisy & ask straight counsel",
        prompt: `I know you hate ${peeve}. Give me your unvarnished judgment on Cloudpeak's readiness, no flattery.`,
        localReply: `*${c.name} grins sharply, clapping a heavy palm to your shoulder.* That's why I follow you. Here's every weak seam in our flank, and how we turn it into a lethal ambush.`,
        localThought: "A leader who actually listens to blunt steel.",
        req: { trust: 25 },
        deltas: { trust: 7, awe: 5, affection: 5 },
      },
      {
        id: `${c.id}_heart_oath`,
        tone: "villain",
        label: "Forge an iron pact to reshape the Nine Provinces",
        prompt: `When the orthodox hypocrites gather against Cloudpeak, stand at my vanguard and I'll carve an entire province for your banner.`,
        localReply: `*His eyes flare with fierce conviction.* Say the word, Sovereign. Wherever your shadow falls, my weapon clears the ground.`,
        localThought: "An ambition vast enough to match a warrior's life.",
        req: { awe: 35 },
        setFlag: `flag_${c.id}_oath`,
        deltas: { awe: 7, affection: 6, trust: 4, corruption: 4 },
      },
    ];
  }

  return [
    {
      id: `${c.id}_heart_fav`,
      tone: "charm",
      label: `Bring ${fav} & ask what she truly desires`,
      prompt: `I remembered you favour ${fav}. Leave sect duties at the threshold. Tell me what your heart actually seeks beneath Cloudpeak's eaves.`,
      localReply: `*${c.name}'s lashes lift in genuine surprise as she accepts the gift.* You noticed something so small? Careful... spoiling me like this makes it terribly hard to keep my guard up.`,
      localThought: `How did he remember my fondness for ${fav}?`,
      setFlag: `flag_${c.id}_confided`,
      deltas: { affection: 7, trust: 6, jealousy: -2 },
    },
    {
      id: `${c.id}_heart_trust`,
      tone: "noble",
      label: `Swear never to tolerate ${peeve} around her`,
      prompt: `I despise ${peeve} just as much as you do. Inside my Crimson-Jade Pavilion, no elder or rival will ever force your hand.`,
      localReply: `*She looks at you quietly for three heartbeats, tension melting from her shoulders.* Nobody in the Nine Provinces has promised me shelter without strings attached... Don't break that word.`,
      localThought: "Beside him, I don't have to wear armour every waking hour.",
      req: { trust: 25 },
      deltas: { trust: 8, affection: 5, corruption: -3 },
    },
    {
      id: `${c.id}_heart_tempt`,
      tone: "intimate",
      label: "Step close & test her secret vulnerability",
      prompt: `Everyone in the outer halls admires your poise, ${c.name}. Come closer and let me see how quickly that composure melts for me alone.`,
      localReply: `*${quirk}* *Her breath catches softly as she refuses to step back.* Bold words, Sovereign... Show me you can handle what happens when I stop holding back.`,
      localThought: "My pulse races every time he drops his polite mask.",
      req: { affection: 35 },
      setFlag: `flag_${c.id}_tempted`,
      deltas: { affection: 8, awe: 4, corruption: 5 },
    },
  ];
}

/**
 * Generates an extensive, repeatable & rotating suite of Flirty, Sensual & Silk-Curtain
 * options for female companions so a 100+ hour playthrough always offers fresh intimacy.
 */
function getFlirtAndChambersOptions(
  c: Companion,
  state: GameState,
  visitCount: number
): DialogueOption[] {
  const fav = c.favoriteThings?.[0] ?? "spiced lotus wine";
  const quirk =
    c.spicyQuirk ??
    "She leans into your touch with a soft, breathless shiver.";
  const isFav = state.favoriteCompanionId === c.id;
  const kissCycle = ((c.kissCount ?? 0) + visitCount) % 4;
  const trystCycle = ((c.trystCount ?? 0) + visitCount) % 4;

  const kissReplies = [
    `*You hook two fingers beneath ${c.name}'s chin beneath the swaying lantern and claim her lips in a slow, lingering kiss.* *Her fingers curl tightly into your lapel before she parts with a flushed gasp.* “You never play fair when the courtyard grows quiet...”`,
    `*Pinning ${c.name} gently against the carved cedar pillar, your thumb brushes her lower lip before silencing her teasing with a deep kiss.* *${quirk}* “If a patrol walks past right now, my reputation is ruined because of you...”`,
    `*Over a shared cup of ${fav}, you lean across the low table and steal the taste straight from her lips.* *Her eyes flutter shut, leaning into your palm until both of you are breathless.* “Greedy Sovereign... one cup wasn't enough?”`,
    `*Drawing ${c.name} against your chest on the moonlit balcony, you kiss from the corner of her jaw to her parted lips.* *She shivers warmly against your robes.* “Hold me a little tighter. The mountain wind is cold without you.”`,
  ];

  const bathReplies = [
    `*Steam rises thick across the spirit spring as ${c.name} sinks beside you, wet silk clinging to her shoulders before sliding loose.* *She rests her flushed cheek against your damp collarbone as your hands trace her waist beneath the warm mineral water, gasps echoing softly before the mist veils you both until midnight...*\n\n(Spring Intimacy · Fade to Black)`,
    `*Inside the private jade bathhouse, ${c.name} pours warm lotus-scented water over your shoulders, her fingers lingering lower down your chest.* *Turning in the water, you pull her straight onto your lap; passionate kisses melt into breathless whispers as the bamboo screen latches shut...*\n\n(Spring Intimacy · Fade to Black)`,
    `*${c.name} teases you from the edge of the steaming pool until you catch her ankle and draw her into your arms.* *Laughter turns to a soft moan against your throat as wet hair tangles across your shoulders and the lantern light dims behind rising mist...*\n\n(Spring Intimacy · Fade to Black)`,
    `*Beneath floating jade-lotus petals, ${c.name} presses her warm back against your chest in the deep spring, letting your hands guide her breathing.* *Soon her composure shatters into hungry kisses as the water ripples wildly around the secluded alcove...*\n\n(Spring Intimacy · Fade to Black)`,
  ];

  const canopyReplies = [
    `*Velvet lotus incense curls through the bedchamber as you untie ${c.name}'s outer sash.* *${quirk}* *She pulls you down by the collar onto the embroidered cushions; lingering kisses trail down her throat as the heavy crimson silk curtains fall shut until golden dawn warms Cloudpeak...*\n\n(Velvet Canopy Night · Fade to Black)`,
    `*With the pavilion lattice locked from within, ${c.name} sits waiting upon your silk divan in loose evening gauze.* *The moment you step close, her arms wind around your neck; soft sighs and tangled silk fill the candlelit dark until morning birdsong wakes the eaves...*\n\n(Velvet Canopy Night · Fade to Black)`,
    `*You lift ${c.name} effortlessly onto the canopy bed, silencing her playful protest with a bruisingly sweet kiss.* *Her fingernails press into your shoulders as dual-cultivation warmth surges between your intertwined silhouettes behind the drawn curtains...*\n\n(Velvet Canopy Night · Fade to Black)`,
    `*Candlelight gilds ${c.name}'s bare shoulders as she whispers your name against your lips, surrendering every ounce of sect pride to your touch.* *The silk canopy sways gently through the small hours of the night, leaving her curled contentedly against your chest at sunrise...*\n\n(Velvet Canopy Night · Fade to Black)`,
  ];

  const options: DialogueOption[] = [
    {
      id: `${c.id}_flirt_tease_${visitCount % 3}`,
      tone: "charm",
      label: "Compliment her figure & tease her composure",
      prompt: `That ${c.title} poise fools the outer disciples, ${c.name}, yet your pulse jumps every time my hand brushes your waist.`,
      localReply: `*${quirk}* *A rosy flush climbs her neck as she shoots you a sidelong glance.* “Only because you have zero respect for personal space, Sovereign... Though I didn't tell you to move your hand, did I?”`,
      localThought: "He knows rearrangements of a single hairpin on me. How am I supposed to resist?",
      deltas: { affection: 6, trust: 2, jealousy: -3 },
    },
    {
      id: `${c.id}_flirt_lap_${visitCount % 3}`,
      tone: "intimate",
      label: "Pull her onto your lap while reviewing sect scrolls",
      prompt: `These province reports are dry. Sit across my lap and pour the ${fav} yourself while I read.`,
      localReply: `*She lets out a startled gasp as your arm locks around her waist, settling onto your lap with warm silk brushing your knees.* “What if an elder knocks?! ...Fine, read your scrolls, but don't blame me if you can't concentrate.”`,
      localThought: "Sitting this close, I can feel every beat of his heart.",
      req: { affection: 25 },
      deltas: { affection: 7, trust: 3, jealousy: -4 },
    },
    {
      id: `${c.id}_flirt_kiss_${kissCycle}`,
      tone: "intimate",
      label: "Steal a slow, breathless kiss beneath the lanterns",
      prompt: `Stop talking about cultivation for one moment, ${c.name}. Look at me.`,
      localReply: kissReplies[kissCycle],
      localThought: "One kiss from him and my knees turn to water.",
      req: { affection: 40 },
      deltas: { affection: 8, trust: 4, jealousy: -6 },
    },
    {
      id: `${c.id}_flirt_meridian_${visitCount % 3}`,
      tone: "villain",
      label: "Skin-to-skin Dual-Qi meridian warming",
      prompt: `Loosen your outer robe and press your back against my palms. My Sovereign Qi will temper your meridians directly tonight.`,
      localReply: `*Silk rustles softly as she lowers her shoulder sash, trembling as your scorching palms press against her bare skin.* “Ah... your Qi burns so deep... Careful, or I won't be able to suppress my voice...”`,
      localThought: "Dual cultivation with him feels more addictive than any immortal elixir.",
      req: { affection: 50, trust: 35 },
      deltas: { affection: 8, awe: 5, corruption: 5, jealousy: -5 },
    },
    {
      id: `${c.id}_flirt_bath_${trystCycle}`,
      tone: "intimate",
      label: "Invite her into the steaming Jade Hot Spring (Spicy)",
      prompt: `The mineral spring behind the pavilion is heated and bolted from the inside. Shed your robes and join me in the mist, ${c.name}.`,
      localReply: bathReplies[trystCycle],
      localThought: "Wrapped in his arms in the steaming water, nothing else in the Nine Provinces exists.",
      req: { affection: 60, trust: 45 },
      isFadeToBlack: true,
      deltas: { affection: 10, trust: 5, jealousy: -8 },
    },
    {
      id: `${c.id}_flirt_canopy_${trystCycle}`,
      tone: "intimate",
      label: "Draw the crimson silk bedchamber curtains until dawn",
      prompt: `Tonight the entire sect can wait outside. Come behind the crimson canopy with me, ${c.name}. I want every breath of yours until sunrise.`,
      localReply: canopyReplies[trystCycle],
      localThought: "Body and soul, I belong beneath his silk canopy forever.",
      req: { affection: 70, trust: 55 },
      isFadeToBlack: true,
      deltas: { affection: 11, trust: 6, awe: 4, jealousy: -10 },
    },
  ];

  if (isFav || c.formalRank) {
    options.push({
      id: `${c.id}_flirt_crowned_${trystCycle}`,
      tone: "intimate",
      label: isFav
        ? "Indulge your Crowned Favourite on the Sovereign Divan"
        : `Claim your ${c.formalRank}'s private midnight tribute`,
      prompt: isFav
        ? `You wear my Golden Lotus Hairpin before the entire court, ${c.name}. Now show me in private why you outshine every beauty in the Nine Provinces.`
        : `As my crowned ${c.formalRank}, come claim the Sovereign chamber that belongs to you tonight.`,
      localReply: `*Her eyes blaze with intoxicating pride and devotion as she unpins her hair, letting it cascade over bare shoulders before climbing onto your lap.* “Let the whole inner court listen outside if they dare. Tonight, my Sovereign belongs only to me...” *The gold-threaded curtains sweep shut as passionate whispers echo until dawn.*\n\n(Sovereign Chamber · Fade to Black)`,
      localThought: "Wearing his crown by day and melting in his arms by night is peak bliss.",
      isFadeToBlack: true,
      deltas: { affection: 12, trust: 7, awe: 5, jealousy: -12 },
    });
  }

  return options;
}

/**
 * Deep repeatable Court, Harem Interdynamics & Lore conversations so players can talk
 * to every companion dozens of times and discover new facets of the world and harem.
 */
function getHaremAndLoreOptions(
  c: Companion,
  state: GameState,
  visitCount: number
): DialogueOption[] {
  const isMale = c.gender === "male";
  const isFav = state.favoriteCompanionId === c.id;
  const favComp = state.favoriteCompanionId
    ? state.companions.find((x) => x.id === state.favoriteCompanionId)
    : null;
  const likedComp = state.companions.find(
    (x) => x.recruited && c.likes.includes(x.id) && x.id !== c.id
  );
  const rivalComp = state.companions.find(
    (x) => x.recruited && c.dislikes.includes(x.id) && x.id !== c.id
  );
  const rot = visitCount % 3;

  if (isMale) {
    return [
      {
        id: `${c.id}_lore_home_${rot}`,
        tone: "noble",
        label: "Ask about the history & factions of his home province",
        prompt: `Tell me what the scrolls leave out about ${c.homeRealmId.replace(/_/g, " ")} and its old martial lineages.`,
        localReply:
          rot === 0
            ? `*${c.name} leans over the railing.* “${c.backstory ?? c.bio} The elders there preach tradition, yet every spirit vein was won in blood.”`
            : rot === 1
            ? `*He taps the hilt of his weapon.* “Before Cloudpeak rose, three great clans taxed the border roads dry. Watching our banner break their monopoly still feels unreal, Brother.”`
            : `*“Keep an eye on the ancient Secret Groves along the ridge: every beast alpha there guards remnants from the Primordial Immortal War.”*`,
        localThought: "Sharing war history with a true Sovereign sharpens the mind.",
        deltas: { trust: 5, affection: 4, awe: 3 },
      },
      {
        id: `${c.id}_lore_comrades_${rot}`,
        tone: "charm",
        label: likedComp
          ? `Ask how he coordinates on the vanguard with ${likedComp.name}`
          : "Discuss training the outer disciples in the Martial Arena",
        prompt: likedComp
          ? `I saw you and ${likedComp.name} drilling formations at dawn. How is the vanguard shaping up?`
          : "How are the younger Cloudpeak recruits holding up under your drills?",
        localReply: likedComp
          ? `*He grins warmly.* “${likedComp.name}'s timing is razor-sharp. Put the two of us at your flank and no realm boss will breach our line!”`
          : `*“Tougher every week! Half of them used to tremble at Qi Condensation beasts; now they march like veterans.”*`,
        localThought: "Our brotherhood is forging an unstoppable army.",
        deltas: { trust: 6, affection: 4 },
      },
    ];
  }

  const options: DialogueOption[] = [
    {
      id: `${c.id}_court_fav_status_${rot}`,
      tone: isFav ? "intimate" : "charm",
      label: isFav
        ? "Ask how she enjoys reigning as your Crowned Favourite"
        : favComp
        ? `Ask her honest thoughts on ${favComp.name} being Crowned Favourite`
        : "Hint that you are choosing a Crowned Favourite for the Inner Court",
      prompt: isFav
        ? `Every sister in the Crimson-Jade Pavilion watches the Golden Lotus Hairpin in your hair, ${c.name}. Does the crown suit you?`
        : favComp
        ? `Be honest with me, ${c.name}: does seeing ${favComp.name} wear the Crowned Favourite hairpin stir envy in your breast?`
        : `The Inner Court grows livelier every week. Soon I will crown one lady as my First Favourite.`,
      localReply: isFav
        ? `*${c.name} touches the golden lotus pin in her hair with a radiant, possessive smile.* “Let them stare all they like. Wearing your highest favour by day only makes me hungrier to prove why I keep it every night.”`
        : favComp
        ? c.likes.includes(favComp.id)
          ? `*She sighs with a playful pout.* “I adore ${favComp.name} as a sister, truly, yet don't think I won't steal you into my curtains whenever she's busy!”`
          : `*Her eyes flash with delicious competitive fire.* “${favComp.name} carries herself like an empress now, doesn't she? Spend tonight in my pavilion, Sovereign, and we'll see who truly deserves that hairpin.”`
        : `*She steps closer, smoothing your lapel with slow deliberate grace.* “Then look no further than the woman standing right in front of you, Master.”`,
      localThought: isFav
        ? "I will never surrender my place as his Crowned Favourite."
        : "I'll make sure I'm the name on his lips when midnight falls.",
      deltas: isFav
        ? { affection: 7, trust: 5, jealousy: -8 }
        : { affection: 6, awe: 4, jealousy: favComp ? 2 : -3 },
    },
    {
      id: `${c.id}_court_sisterhood_${rot}`,
      tone: "noble",
      label: likedComp
        ? `Ask about her inner-court friendship with ${likedComp.name}`
        : rivalComp
        ? `Mediate her courtyard rivalry with ${rivalComp.name}`
        : "Discuss harmony among your concubines & partners",
      prompt: likedComp
        ? `I often see you and ${likedComp.name} sharing tea on the terrace. It warms me to see my inner court so close.`
        : rivalComp
        ? `You and ${rivalComp.name} practically shoot sparks across the courtyard. Can my ladies keep the peace under one roof?`
        : "With so many proud beauties under Cloudpeak's roof, how do you find life inside the Crimson-Jade Pavilion?",
      localReply: likedComp
        ? `*She smiles fondly.* “${likedComp.name} and I understand each other well, and truth be told, comparing notes on how to spoil you is half our fun.”`
        : rivalComp
        ? `*She arches a brow, then softens.* “For anyone else, I'd never share a courtyard with ${rivalComp.name}. For you... I suppose I can refrain from freezing her teacup.”`
        : `*“At first I thought pride would tear this pavilion apart. Yet your gravity holds us all in orbit; even our rivalries feel lively now.”*`,
      localThought: "Only a true Sovereign could gather women like us beneath one banner, and keep every heart exclusively his.",
      setFlag: "velvet_court_truce",
      deltas: { trust: 6, affection: 5, jealousy: -7 },
    },
    {
      id: `${c.id}_court_lore_${rot}`,
      tone: "charm",
      label: "Ask about her childhood & the secrets of her home realm",
      prompt: `Tell me something about your past in ${c.homeRealmId.replace(/_/g, " ")} that you've never told another soul.`,
      localReply:
        rot === 0
          ? `*She gazes out toward the misted peaks.* “${c.backstory ?? c.bio} Back then, I swore I would never belong to any man, until I met you at Cloudpeak.”`
          : rot === 1
          ? `*Her fingers trace the jade railing.* “Every noble suitor in my province only saw my ${c.signatureSkill} or my title as ${c.title}. You were the first to look straight into my soul.”`
          : `*She leans her head lightly against your shoulder.* “Sometimes I still dream of the old lantern streets in my homeland... Promise me we'll walk them together once all Nine Provinces kneel to you.”`,
      localThought: "No man has ever held my heart before him, and none ever will again.",
      deltas: { affection: 6, trust: 7, jealousy: -3 },
    },
  ];

  return options;
}

export function getGuidedDialogueTopics(
  companion: Companion,
  state: GameState
): GuidedTopicGroup[] {
  const custom = SIGNATURE_GUIDED_OVERRIDES[companion.id];
  const isMale = companion.gender === "male";
  const visitCount = (state.chatHistory?.[companion.id] ?? []).length;

  const heartGroup: GuidedTopicGroup = custom?.[0] ?? {
    id: "heart",
    title: "Heart & Secrets",
    options: getArchetypeHeartOptions(companion, visitCount),
  };

  const reputationGroup: GuidedTopicGroup = custom?.[1] ?? {
    id: "reputation",
    title: "Reputation & Flags",
    options: [
      {
        id: `${companion.id}_rep_renown`,
        tone: "noble",
        label: "Leverage your Righteous Renown for deeper trust",
        prompt: `Half the Nine Provinces speaks of Cloudpeak's honour. Walk beside me openly as my trusted ${isMale ? "commander" : "confidante"}.`,
        localReply: isMale
          ? `“Your name commands respect across every frontier camp, Brother. Our blades are steadier under your banner.”`
          : `*${companion.name} inclines her head warmly.* “Your reputation shines brighter than most grand elders. I'm proud to stand beside you.”`,
        localThought: "His renown opens doors swords alone cannot.",
        req: { renown: 30 },
        deltas: { trust: 7, affection: 6, awe: 4 },
      },
      {
        id: `${companion.id}_rep_dread`,
        tone: "villain",
        label: "Invoke your Fated Villain Dread & authority",
        prompt: `They fear what happens when our shadow falls across their borders. Tell me: does ruthless power thrill you or frighten you?`,
        localReply: isMale
          ? `“Fear keeps treacherous elders in line. Better they tremble before us than stab us in the dark.”`
          : `*Her eyes trace your silhouette with breathless fascination.* “Frighten me? No... watching rivals kneel while you smile is intoxicating.”`,
        localThought: "Standing under his shadow makes the rest of the world look tiny.",
        req: { dread: 30 },
        deltas: { awe: 7, affection: 5, corruption: 6 },
      },
      {
        id: `${companion.id}_rep_linfeng`,
        tone: "villain",
        label: "Mention Lin Feng's disgrace in the Law Hall",
        prompt: `So-called 'Chosen Ones' crumble the instant someone turns their own arrogance against them.`,
        localReply: isMale
          ? `“That loudmouthed kid had it coming. Smart move burying him cleanly.”`
          : `*She hides a knowing smile.* “The elders still haven't realised you orchestrated that entire spectacle, have they?”`,
        localThought: "Never cross him unless you're ready to lose everything.",
        req: { flag: "framed_lin_feng" },
        deltas: { awe: 6, trust: 4, corruption: 4 },
      },
      {
        id: `${companion.id}_rep_conquest`,
        tone: "charm",
        label: "Toast your Cross-Realm Conquests together",
        prompt: `Our banner now stretches beyond Azure Peak. Let us drink to the realms still waiting to yield.`,
        localReply: isMale
          ? `“To nine more provinces beneath our boots! Pour another cup!”`
          : `*She raises her porcelain cup with gleaming eyes.* “Then save the finest throne beside yours for tonight, Sovereign.”`,
        localThought: "The whole world is opening before him.",
        req: { flag: "conquered_first_realm" },
        deltas: { affection: 6, awe: 5, trust: 4 },
      },
    ],
  };

  const bondGroup: GuidedTopicGroup = isMale
    ? {
        id: "bond",
        title: "Brotherhood & Tactics",
        options: [
          {
            id: `${companion.id}_bro_spar`,
            tone: "noble",
            label: "Spar ten stances & sharpen his martial guard",
            prompt: "Your third strike leaves your ribs open by half an inch. Draw your steel; let's drill until dusk.",
            localReply: "*Sweat and sparks fly before he laughs loudly.* Sharp eyes! Ten breaths against you taught me more than three elders all year.",
            localThought: "His martial foundation runs frighteningly deep.",
            deltas: { awe: 6, trust: 5, affection: 4 },
          },
          {
            id: `${companion.id}_bro_toast`,
            tone: "charm",
            label: "Share spirit wine & swap frontier campaign stories",
            prompt: "Pour another bowl of aged sorghum liquor, Brother. Tell me which rival sect we should humble next.",
            localReply: "*He slams his bowl down with a booming grin.* Ha! Point your spear toward any arrogant citadel. Our vanguard will crack their gates before the wine cools!",
            localThought: "No finer Sovereign to march beside in the Nine Provinces.",
            deltas: { affection: 6, trust: 5 },
          },
          {
            id: `${companion.id}_bro_scheme`,
            tone: "villain",
            label: "Order a ruthless covert flank behind enemy lines",
            prompt: "Forget honourable duels. Cut their supply veins at midnight and plant their rival's seal on the ashes.",
            localReply: "*He folds his arms with a dark grin.* Clean, merciless, and profitable. Consider their fortress blind by dawn.",
            localThought: "Serving a commander who wins without preaching is refreshing.",
            req: { trust: 30 },
            deltas: { awe: 6, trust: 4, corruption: 6, demon: 3 },
          },
        ],
      }
    : {
        id: "bond",
        title: "Bond & Temptation",
        options: [
          {
            id: `${companion.id}_bond_dual`,
            tone: "noble",
            label: "Guide her meridians in calm dual circulation",
            prompt: "Your Qi catches near your heart-vein. Sit across from me, palms to palms, and let me smooth your flow.",
            localReply: "*Warmth blooms where your palms meet.* Such gentle precision... I didn't want the circulation to end.",
            localThought: "Every session leaves me trusting him deeper.",
            deltas: { trust: 6, affection: 5, awe: 3, corruption: -3 },
          },
          {
            id: `${companion.id}_bond_tease`,
            tone: "charm",
            label: "Reassure her place amidst your crowded courtyard",
            prompt: "Whatever alliances I hold across the Nine Provinces, none of them dim how intently I watch you.",
            localReply: "*Her cheeks tint softly as she glances away.* Shameless words... Make sure your actions keep pace when twilight falls.",
            localThought: "Why does one sentence from him erase an entire afternoon of jealousy?",
            deltas: { affection: 6, trust: 4, jealousy: -7 },
          },
          {
            id: `${companion.id}_bond_forbidden`,
            tone: "villain",
            label: "Tempt her with forbidden Dual-Shadow cultivation",
            prompt: "Orthodox meditation wastes decades. Surrender your pulse to my abyssal art tonight and shatter your bottleneck.",
            localReply: "*She trembles slightly as your dark Qi coils gently around her waist.* Poison wrapped in velvet... Why am I stepping closer instead of fleeing?",
            localThought: "Falling for his dark Dao feels dangerously sweet.",
            req: { affection: 35, alignment: ["villain", "demon"] },
            deltas: { affection: 7, awe: 5, corruption: 8, demon: 4 },
          },
          {
            id: `${companion.id}_bond_whisper`,
            tone: "intimate",
            label: "Brush her hair behind her ear & linger close",
            prompt: "Leave the lanterns low tonight. I want your undivided warmth without a single disciple knocking at the door.",
            localReply: `*She leans lightly into your palm, her voice dropping to a breath.* Then lock the lattice yourself, Sovereign...`,
            localThought: "One kiss right now and I'd forget every sect rule I ever memorised.",
            req: { affection: 45, trust: 35 },
            deltas: { affection: 7, trust: 3, jealousy: -4 },
          },
        ],
      };

  const pronounAct = isMale
    ? `*He clasps your forearm with an iron grip.*`
    : `*She rests her warm hand tenderly in yours.*`;

  const specialOptions: DialogueOption[] = [
    ...getHaremAndLoreOptions(companion, state, visitCount),
    {
      id: `${companion.id}_sp_domain`,
      tone: "charm",
      label: companion.staysInDomain
        ? "Discuss governing her Sovereign Domain together"
        : `Ask how ${isMale ? "he" : "she"} adapts to life inside Cloudpeak Sect`,
      prompt: companion.staysInDomain
        ? "Managing an entire realm alone is exhausting. Rely on my banner whenever external elders press your borders."
        : "Cloudpeak grows livelier every week with you here. Tell me honestly: does our mountain feel like home yet?",
      localReply: companion.staysInDomain
        ? `*She traces the realm seal on her desk.* Knowing your shadow backs my borders makes ruling infinitely sweeter, and makes me look forward to every visit.`
        : `*${companion.name} smiles at the lantern-lit eaves.* Far more than any sect I knew before. Just promise you won't leave me behind as you ascend.`,
      localThought: "Our fates are already knotted together.",
      req: { affection: 25 },
      deltas: { affection: 5, trust: 5 },
    },
    {
      id: `${companion.id}_sp_rank`,
      tone: isMale ? "noble" : "intimate",
      label: companion.formalRank
        ? `Honoring your crowned ${companion.formalRank}`
        : "Speak of the day your bond reaches its pinnacle",
      prompt: companion.formalRank
        ? `As my crowned ${companion.formalRank}, your seat beside me is eternal across every tribulation.`
        : `Fill our Trust and ${isMale ? "Brotherhood" : "Affection"} to the pinnacle, and I will formally crown your place beside my throne.`,
      localReply: companion.formalRank
        ? `${pronounAct} “Eternal: no heaven or abyss can sever this covenant.”`
        : `*A bright flame lights ${companion.name}'s eyes.* “Then let's see how quickly we reach the summit together, Sovereign.”`,
      localThought: "I want that highest vow beside him.",
      req: { affection: 60, trust: 55 },
      deltas: { affection: 6, trust: 5, awe: 4 },
    },
  ];

  const filterOutDone = (opts: DialogueOption[]) =>
    opts.filter((o) => !o.onceFlag || !state.storyFlags.includes(o.onceFlag));

  const groups: GuidedTopicGroup[] = [
    { ...heartGroup, options: filterOutDone(heartGroup.options) },
    { ...bondGroup, options: filterOutDone(bondGroup.options) },
  ];

  if (!isMale) {
    groups.push({
      id: "chambers",
      title: "Flirt & Chambers",
      options: filterOutDone(getFlirtAndChambersOptions(companion, state, visitCount)),
    });
  }

  groups.push(
    { id: "special", title: isMale ? "Provinces & Lore" : "Harem & Lore", options: filterOutDone(specialOptions) },
    { ...reputationGroup, options: filterOutDone(reputationGroup.options) }
  );

  return groups;
}

export type DispositionArchetype =
  | "eager_devoted"
  | "hesitant_aloof"
  | "forced_defiant"
  | "temptress_schemer"
  | "honor_vanguard";

/** Each heroine's courting style (docs/STORY_BIBLE.md): devoted, slow-burn, proud, or a seductive power player. */
const COURTING_STYLE: Record<string, DispositionArchetype> = {
  linyue: "eager_devoted", sutang: "eager_devoted", yaoling: "eager_devoted", shuyao: "eager_devoted", yingxue: "eager_devoted",
  qingxue: "hesitant_aloof", yunxi: "hesitant_aloof", xiuyin: "hesitant_aloof", huaqian: "hesitant_aloof", lengshuang: "hesitant_aloof",
  shenyi: "hesitant_aloof", qingmo: "hesitant_aloof", xinglan: "hesitant_aloof",
  ruoxi: "forced_defiant", qinshuang: "forced_defiant", duguxue: "forced_defiant", huaqing: "forced_defiant",
  waner: "temptress_schemer", qingcheng: "temptress_schemer", chilian: "temptress_schemer", mingyue: "temptress_schemer",
  liuqing: "temptress_schemer", zhaolinyu: "temptress_schemer", fengzhi: "temptress_schemer", meiying: "temptress_schemer",
  yemo: "temptress_schemer", chiyue: "temptress_schemer", yanming: "temptress_schemer", shenlian: "temptress_schemer",
  xuanji: "temptress_schemer", fengling: "temptress_schemer",
};

export type TailoredGiftKey =
  | "qiPill"
  | "lotusIncense"
  | "grass"
  | "lotus"
  | "orchid"
  | "ginseng"
  | "dewflower"
  | "flameberry";

export interface GiftCatalogItem {
  key: TailoredGiftKey;
  name: string;
  shortName: string;
  category: "pill" | "herb";
  desc: string;
}

export const COMPANION_GIFT_CATALOG: GiftCatalogItem[] = [
  {
    key: "qiPill",
    name: "Spirit Qi Pill",
    shortName: "Qi Pill",
    category: "pill",
    desc: "Warm meridian elixir refined in the Alchemy Hall.",
  },
  {
    key: "lotusIncense",
    name: "Velvet Lotus Incense",
    shortName: "Lotus Incense",
    category: "pill",
    desc: "Fragrant inner-chamber incense that calms jealousy and stirs intimacy.",
  },
  {
    key: "lotus",
    name: "Jade Snow Lotus",
    shortName: "Snow Lotus",
    category: "herb",
    desc: "Pure frost-petal blossom prized by aloof sword maidens and saintesses.",
  },
  {
    key: "orchid",
    name: "Crimson Blood Orchid",
    shortName: "Blood Orchid",
    category: "herb",
    desc: "Sultry midnight flower favoured by demonesses and schemers.",
  },
  {
    key: "ginseng",
    name: "Golden Dragon Ginseng",
    shortName: "Dragon Ginseng",
    category: "herb",
    desc: "Hearty spirit root loved by martial vanguards and ambitious cultivators.",
  },
  {
    key: "dewflower",
    name: "Moonlight Dewflower",
    shortName: "Moon Dewflower",
    category: "herb",
    desc: "Luminous starlit bloom treasured by gentle and devoted hearts.",
  },
  {
    key: "flameberry",
    name: "Phoenix Flameberry",
    shortName: "Flameberry",
    category: "herb",
    desc: "Fiery crimson fruit that delights proud, fiery-tempered beauties.",
  },
  {
    key: "grass",
    name: "Mystic Spirit Grass",
    shortName: "Spirit Grass",
    category: "herb",
    desc: "Freshly harvested terrace herb carrying clean mountain Qi.",
  },
];

export interface CompanionCourtingProfile {
  archetype: DispositionArchetype;
  archetypeLabel: string;
  arcanaTitle: string;
  confidantRank: number; // 1..10
  confidantRoman: string;
  hearts: number; // 0..10
  questStage: number; // 0..5 completed chapters
  maxQuestStages: number; // 5
  flirtUnlocked: boolean;
  kissUnlocked: boolean;
  trystUnlocked: boolean;
  elevationUnlocked: boolean;
  intimacyGateReason: string;
  dispositionStage: string;
  dispositionDesc: string;
  pacingHint: string;
  lovedGifts: TailoredGiftKey[];
  likedGifts: TailoredGiftKey[];
  lovedGiftNames: string[];
  activePerks: { rank: number; label: string; unlocked: boolean }[];
  affMult: number;
  trustMult: number;
  aweMult: number;
}

const ROMAN_NUMERALS = ["I", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

export function getCompanionCourtingProfile(
  companion: Companion,
  state?: GameState
): CompanionCourtingProfile {
  const bioText = `${companion.id} ${companion.title} ${companion.bio} ${companion.backstory ?? ""} ${(companion.personalityTags ?? []).join(" ")}`.toLowerCase();
  const hallMode = state?.buildingMasters
    ? Object.values(state.buildingMasters).find((m) => m?.companionId === companion.id)?.mode
    : undefined;
  const domainDominated =
    companion.staysInDomain &&
    state?.realmStatus?.[companion.homeRealmId] === "dominated";

  let archetype: DispositionArchetype = "eager_devoted";
  const authored = COURTING_STYLE[companion.id];
  if (companion.gender === "male") {
    archetype = "honor_vanguard";
  } else if (domainDominated || hallMode === "ordered") {
    // Taken by force or ordered into a hall: proud and defiant, whatever her nature.
    archetype = "forced_defiant";
  } else if (authored) {
    archetype = authored;
  } else if (
    companion.id === "hongling" ||
    /captive|defiant|proud|rival|demon|blood|conquered|haughty|fierce|empress|tyrant/.test(bioText)
  ) {
    archetype = "forced_defiant";
  } else if (
    companion.id === "qingxue" ||
    /cold|aloof|ice|frost|saintess|stoic|guarded|distant|sword|glacial|moon/.test(bioText)
  ) {
    archetype = "hesitant_aloof";
  } else if (
    companion.id === "waner" ||
    /schem|teas|playful|fox|shadow|bewitch|sly|charm|seduc|merchant/.test(bioText)
  ) {
    archetype = "temptress_schemer";
  } else {
    archetype = "eager_devoted";
  }

  const {
    questStage,
    maxQuestStages,
    weightedBond,
    rawHearts,
    questHeartCap,
    hearts,
    confidantRank,
    confidantRoman,
    isFemale,
    flirtUnlocked,
    kissUnlocked,
    hasSharedFirstKiss,
    trystUnlocked,
    elevationUnlocked,
  } = bondReadiness(companion, state);
  // What opens next and what it needs (the conversation screen shows the same gate as a checklist).
  const intimacyGateReason = bondGateText(bondGate(companion, state));
  // A companion's personal quest is their tale (the "Her tale" tab): "Tale II".
  const TALE = ["", "I", "II", "III", "IV", "V"];
  const tale = (n: number) => `Tale ${TALE[n] ?? n}`;

  let archetypeLabel = "Eager & Devoted";
  let arcanaTitle = "Red-Thread Destiny";
  let dispositionStage = "Warm Admirer";
  let dispositionDesc = "";
  let pacingHint = "";
  let lovedGifts: TailoredGiftKey[] = ["dewflower", "lotusIncense"];
  let likedGifts: TailoredGiftKey[] = ["qiPill", "lotus", "grass"];
  let affMult = 1.0;
  let trustMult = 1.0;
  let aweMult = 1.0;

  if (archetype === "eager_devoted") {
    archetypeLabel = "Eager & Devoted";
    arcanaTitle = "Red-Thread Destiny";
    lovedGifts = ["dewflower", "lotusIncense"];
    likedGifts = ["qiPill", "lotus", "grass"];
    affMult = 1.05;
    trustMult = 1.05;
    if (hearts < 3) {
      dispositionStage = "Grateful & Eager to Please";
      dispositionDesc = `${companion.name} admires your vision for Cloudpeak and brightens whenever you visit or help with her duties.`;
    } else if (hearts < 5) {
      dispositionStage = "Blushing Confidante";
      dispositionDesc = `You've earned her trust; her cheeks warm at your compliments, though she waits for deeper proof before a first kiss.`;
    } else if (hearts < 7) {
      dispositionStage = "First Kiss & Growing Yearning";
      dispositionDesc = `Having helped her settle into the sect and shared tender words, she now welcomes your lingering kisses.`;
    } else {
      dispositionStage = "Wholeheartedly Devoted Consort";
      dispositionDesc = `You have earned her heart, body, and soul through steady devotion and shared trials.`;
    }
    pacingHint = `Steady warmth · Tale ${questStage}/${maxQuestStages}`;
  } else if (archetype === "hesitant_aloof") {
    archetypeLabel = "Hesitant & Guarded";
    arcanaTitle = "Frost-Lotus Heart";
    lovedGifts = ["lotus", "qiPill"];
    likedGifts = ["dewflower", "ginseng", "lotusIncense"];
    const guardMelted = companion.trust >= 36 && questStage >= 1;
    affMult = guardMelted ? 1.05 : 0.85;
    trustMult = 1.05;
    if (hearts < 3) {
      dispositionStage = "Frost-Guarded & Hesitant";
      dispositionDesc = `${companion.name} keeps a polite, protective distance. Earn her trust through sincere talks, the first chapter of her tale and Snow Lotus gifts before rushing romance.`;
    } else if (hearts < 5) {
      dispositionStage = "Thawing Beneath the Frost";
      dispositionDesc = `Your patience and reliability have cracked her icy shell; she listens closely and permits gentle flirting.`;
    } else if (hearts < 7) {
      dispositionStage = "First Thaw & Stolen Kisses";
      dispositionDesc = `After standing beside her through the second chapter of her tale, she finally lets you past her guard for quiet, breathless kisses.`;
    } else {
      dispositionStage = "Unshakable Soul-Bound Devotion";
      dispositionDesc = `Once the hardest heart to win, she now loves you with a fierce, exclusive intensity behind closed doors.`;
    }
    pacingHint = guardMelted
      ? `Guard thawed · Tale ${questStage}/${maxQuestStages}`
      : `Slow to warm · needs Trust 36 · ${tale(1)}`;
  } else if (archetype === "forced_defiant") {
    archetypeLabel = "Proud → Won Over";
    arcanaTitle = "Sovereign's Conquest";
    lovedGifts = ["flameberry", "orchid"];
    likedGifts = ["lotusIncense", "ginseng", "qiPill"];
    const wonOver = (companion.awe >= 30 || companion.trust >= 36) && questStage >= 1;
    affMult = wonOver ? 1.1 : 0.85;
    aweMult = 1.1;
    trustMult = 1.0;
    if (hearts < 3) {
      dispositionStage = "Proud · Testing Your Worth";
      dispositionDesc = `${companion.name} gives respect only to strength she has measured herself. Prove your greatness and stand by her through the first chapter of her tale to win it.`;
    } else if (hearts < 5) {
      dispositionStage = "Reluctant Admiration";
      dispositionDesc = `She tried to resent your authority, yet watching you restore Cloudpeak and honour her pride has left her secretly fascinated.`;
    } else if (hearts < 7) {
      dispositionStage = "Pride Melted into Passion";
      dispositionDesc = `Having proven yourself through her own trials, her defiance has turned into breathless romantic tension.`;
    } else {
      dispositionStage = "Fiercely Loyal Imperial Consort";
      dispositionDesc = `What began as a proud challenge is now unbreakable devotion; she takes pride in having chosen you.`;
    }
    pacingHint = wonOver
      ? `Pride won over · Tale ${questStage}/${maxQuestStages}`
      : `Proud · needs Awe 30 or Trust 36 · ${tale(1)}`;
  } else if (archetype === "temptress_schemer") {
    archetypeLabel = "Playful Schemer";
    arcanaTitle = "Velvet Fox Karma";
    lovedGifts = ["orchid", "lotusIncense"];
    likedGifts = ["flameberry", "dewflower", "qiPill"];
    affMult = 1.0;
    aweMult = 1.05;
    if (hearts < 3) {
      dispositionStage = "Teasing Behind a Silk Fan";
      dispositionDesc = `${companion.name} banters playfully to test your composure, hiding her real heart behind clever riddles.`;
    } else if (hearts < 5) {
      dispositionStage = "Intrigued Co-Conspirator";
      dispositionDesc = `Your sharp wit matches hers step for step; her teasing smiles now carry genuine warmth.`;
    } else if (hearts < 7) {
      dispositionStage = "Caught in Her Own Web";
      dispositionDesc = `After you backed her schemes in the second chapter of her tale, the temptress who meant to toy with you now craves your kiss.`;
    } else {
      dispositionStage = "Devoted Queen of Your Shadow Court";
      dispositionDesc = `Every scheme she weaves and every whisper in the dark belongs exclusively to you.`;
    }
    pacingHint = `Wit and ambition · Tale ${questStage}/${maxQuestStages}`;
  } else {
    archetypeLabel = "Sworn Martial Vanguard";
    arcanaTitle = "Sworn Dragon Oath";
    lovedGifts = ["ginseng", "qiPill"];
    likedGifts = ["flameberry", "grass"];
    affMult = 1.0;
    trustMult = 1.05;
    if (hearts < 3) {
      dispositionStage = "Measuring Your Banner";
      dispositionDesc = `${companion.name} respects action over titles: spar, drink, and equip the halls to earn his brotherhood.`;
    } else if (hearts < 6) {
      dispositionStage = "Trusted Shield-Brother";
      dispositionDesc = `He stands ready to hold the front line or oversee your sect's halls without hesitation.`;
    } else if (hearts < 8) {
      dispositionStage = "Blood-Wine Vanguard";
      dispositionDesc = `Bound by shared victories and mountain liquor, his blade is yours through life and death.`;
    } else {
      dispositionStage = "Immortal Sworn Brother";
      dispositionDesc = `Not even the Nine Heavens could make him turn his back on your brotherhood.`;
    }
    pacingHint = `Martial brotherhood · Tale ${questStage}/${maxQuestStages}`;
  }

  // Her pace, said plainly at the front of the line (bondPace).
  const paceWord = bondPace(companion);
  if (paceWord !== "even") pacingHint = `${paceWord === "slow" ? "A slow burn" : "Quick to warm"} · ${pacingHint}`;
  // Her own tastes first: what she loves follows her favourite things, so two companions of the same type
  // no longer love the same gifts (review: 14 women shared one profile). The type's lists fill the rest.
  const own = personalTastes(companion, [...lovedGifts, ...likedGifts]);
  lovedGifts = own.loved;
  likedGifts = own.liked;
  const lovedGiftNames = lovedGifts.map(
    (k) => COMPANION_GIFT_CATALOG.find((g) => g.key === k)?.shortName ?? k
  );

  const activePerks = [
    {
      rank: 2,
      label: "II · Spirit Tea Resonance · gifts +15%",
      unlocked: confidantRank >= 2,
    },
    {
      rank: 3,
      label:
        companion.gender === "male"
          ? `III · Courtyard comradeship · ${tale(1)}`
          : `III · Flirting and hand-holding · ${tale(1)}`,
      unlocked: flirtUnlocked,
    },
    {
      rank: 5,
      label:
        companion.gender === "male"
          ? `V · Moonlit blade spar · ${tale(2)}`
          : `V · First kiss · 5♥ · ${tale(2)}`,
      unlocked: companion.gender === "male" ? hearts >= 5 && questStage >= 2 : kissUnlocked,
    },
    {
      rank: 7,
      label:
        companion.gender === "male"
          ? `VII · Blood-wine vanguard pact · ${tale(3)}`
          : `VII · Bedchamber trysts · 7♥ · ${tale(3)}`,
      unlocked: companion.gender === "male" ? hearts >= 7 && questStage >= 3 : trystUnlocked,
    },
    {
      rank: 8,
      label:
        companion.gender === "male"
          ? `VIII · Sworn Brother or Marshal crown · ${tale(4)}`
          : `VIII · Concubine or Dao Partner crown · 8♥ · ${tale(4)}`,
      unlocked: elevationUnlocked,
    },
  ];

  return {
    archetype,
    archetypeLabel,
    arcanaTitle,
    confidantRank,
    confidantRoman,
    hearts,
    questStage,
    maxQuestStages,
    flirtUnlocked,
    kissUnlocked,
    trystUnlocked,
    elevationUnlocked,
    intimacyGateReason,
    dispositionStage,
    dispositionDesc,
    pacingHint,
    lovedGifts,
    likedGifts,
    lovedGiftNames,
    activePerks,
    affMult,
    trustMult,
    aweMult,
  };
}

export function evaluateTailoredGift(
  companion: Companion,
  giftKey: TailoredGiftKey,
  state?: GameState
): {
  taste: "loved" | "liked" | "neutral";
  tasteLabel: string;
  affGain: number;
  trustGain: number;
  aweGain: number;
  jealousyDelta: number;
  replyText: string;
  innerThought: string;
} {
  const profile = getCompanionCourtingProfile(companion, state);
  const item = COMPANION_GIFT_CATALOG.find((g) => g.key === giftKey) ?? COMPANION_GIFT_CATALOG[0];
  const isLoved = profile.lovedGifts.includes(giftKey);
  const isLiked = !isLoved && profile.likedGifts.includes(giftKey);
  const taste: "loved" | "liked" | "neutral" = isLoved
    ? "loved"
    : isLiked
    ? "liked"
    : "neutral";

  // Slow-burn gift values: Loved = +3 Aff/+2 Trust, Liked = +2 Aff/+1 Trust, Neutral = +1 Aff/+1 Trust
  const affGain = isLoved ? 3 : isLiked ? 2 : 1;
  const trustGain = isLoved ? 2 : 1;
  const aweGain = isLoved || isLiked ? 1 : 0;
  const jealousyDelta = giftKey === "lotusIncense" ? -6 : isLoved ? -4 : -2;

  const quirk =
    companion.spicyQuirk ??
    (companion.gender === "male"
      ? "He clasps your shoulder with a hearty grin."
      : "Her lashes flutter as a warm blush climbs her neck.");

  let replyText = "";
  let innerThought = "";

  if (isLoved) {
    if (profile.archetype === "forced_defiant") {
      replyText = `*${companion.name}'s guarded posture falters as she takes the ${item.name}, her eyes widening in genuine surprise.* “You... remembered that I treasure ${item.shortName}? I thought a Sovereign only knew how to issue decrees... Thank you.”`;
      innerThought = "How am I supposed to keep my guard up when he treats me this thoughtfully?";
    } else if (profile.archetype === "hesitant_aloof") {
      replyText = `*${companion.name} cradles the ${item.name} carefully in both hands, the frost in her gaze melting into soft warmth.* *${quirk}* “A ${item.shortName}... You went out of your way to find my favourite. I will treasure it.”`;
      innerThought = "He pays closer attention to my heart than anyone ever has.";
    } else if (companion.gender === "male") {
      replyText = `*${companion.name}'s eyes light up as he catches the ${item.name}.* “Ha! ${item.name}! You know my tastes better than my own kin, Brother!”`;
      innerThought = "Following a Sovereign this generous makes every battle worth fighting.";
    } else {
      replyText = `*${companion.name} gasps softly as you press the ${item.name} into her palm.* *${quirk}* “My favourite ${item.shortName}! You always know how to warm my heart, Sovereign...”`;
      innerThought = "Every thoughtful gift from his hand draws me closer to him.";
    }
  } else if (isLiked) {
    replyText = `*${companion.name} accepts the ${item.name} with a pleased smile.* “This ${item.shortName} carries rich spirit energy. Thank you for thinking of me today.”`;
    innerThought = "His steady kindness is impossible to ignore.";
  } else {
    replyText = `*${companion.name} nods in appreciation as ${companion.gender === "male" ? "he" : "she"} receives the ${item.name}.* “A thoughtful token for my cultivation. Thank you, Sovereign.”`;
    innerThought = "Even a small gesture from him warms the day.";
  }

  // Her own words for gifts she loves or likes (Bond Ladder content), in place of the templates.
  const own = bondEntry(companion.id);
  const ownReply = own && (isLoved ? own.lovedGiftReply : isLiked ? own.likedGiftReply : null);
  // A reply made of the gift itself, her temperament and her taste, so it differs by what you give and by who
  // she is; her own authored reply comes back every so often (playtest: replies felt the same every time).
  const male = companion.gender === "male";
  const favs = companion.favoriteThings ?? [];
  // Seeded by every gift given (not by the kinds tried), so the same gift twice in a row gets a new answer.
  const given = state?.giftsGiven?.[companion.id] ?? state?.giftsTried?.[companion.id]?.length ?? 0;
  const seed = (state?.day ?? 0) * 7 + given * 5 + item.key.length;
  const useOwn = Boolean(ownReply) && seed % (isLoved ? 2 : 3) === 0;
  if (useOwn && ownReply) {
    replyText = ownReply.text.replace(/\{gift\}/g, item.name);
    innerThought = ownReply.thought.replace(/\{gift\}/g, item.name);
  } else {
    const composed = composeGiftReply(
      {
        name: companion.name,
        male,
        pace: bondPace(companion),
        taste,
        gift: giftKey,
        giftName: item.name,
        short: item.shortName,
        fav: favs.length ? favs[seed % favs.length] : undefined,
        id: companion.id,
        milestones: companion.completedMilestones?.length ?? 0,
      },
      seed
    );
    replyText = composed.text;
    innerThought = composed.thought;
  }
  if ((companion.completedMilestones?.length ?? 0) >= 3 && isLoved) {
    replyText += male ? ` *Later you see him show it off to anyone who will stand still.*` : ` *She keeps it close the rest of the day.*`;
  }


  return {
    taste,
    tasteLabel: isLoved ? "★★ Loved Gift!" : isLiked ? "★ Liked Gift" : "Appreciated Gift",
    affGain,
    trustGain,
    aweGain,
    jealousyDelta,
    replyText,
    innerThought,
  };
}

/** Words in a companion's favourite things that point to each gift. */
const TASTE_WORDS: Record<TailoredGiftKey, RegExp> = {
  lotusIncense: /incense|perfume|silk|lantern|ribbon|embroider/i,
  lotus: /\blotus(?!.*incense)|snow|jasmine|jade/i,
  orchid: /orchid|blood|crimson|black|blackmail|poison|secret/i,
  ginseng: /stew|ribs|mutton|granary|cakes|meat|feeds|fistfight|spar|steel/i,
  flameberry: /spic|wine|liquor|sorghum|ale\b|fire|molten|furnace|fold|flame/i,
  dewflower: /moon|dew|mist|star|meteor|rain|bells|ink|rooftop|eclipse|cloud/i,
  qiPill: /pill|elixir|nectar|folio|scripture|ledger|primary sources/i,
  grass: /tea|herb|flowers|oolong|bamboo|garden/i,
};

/** Loved (2) and liked (3) gifts from her favourite things, filled from her type's lists. */
function personalTastes(c: Companion, fallback: TailoredGiftKey[]): { loved: TailoredGiftKey[]; liked: TailoredGiftKey[] } {
  const text = (c.favoriteThings ?? []).join(" · ");
  const scored = (Object.keys(TASTE_WORDS) as TailoredGiftKey[])
    .map((k) => ({ k, n: (text.match(new RegExp(TASTE_WORDS[k].source, "gi")) ?? []).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .map((x) => x.k);
  const order = [...new Set([...scored, ...fallback])];
  return { loved: order.slice(0, 2), liked: order.slice(2, 5) };
}

/** How close a companion is to each step of the romance (or brotherhood): hearts, and what each step needs. */
export function bondReadiness(companion: Companion, state?: GameState) {
  const questStage = state?.companionQuests?.[companion.id] ?? 0;
  const maxQuestStages = 5;
  // 0..10 hearts from weighted Affection + Trust + Awe, capped by how far their tale (personal quest) has
  // gone, so hearts are earned through talks and gifts AND their story.
  const weightedBond = Math.round(companion.affection * 0.58 + companion.trust * 0.28 + companion.awe * 0.14);
  const rawHearts = heartsFromBond(weightedBond);
  const questHeartCap = questStage <= 0 ? 3 : questStage === 1 ? 5 : questStage === 2 ? 7 : questStage === 3 ? 8 : 10;
  const hearts = state ? Math.min(rawHearts, questHeartCap) : rawHearts;
  const confidantRank = Math.max(1, Math.min(10, hearts === 0 ? 1 : hearts));
  const confidantRoman = ROMAN_NUMERALS[confidantRank] ?? "I";
  const isFemale = companion.gender === "female";
  const flirtUnlocked = hearts >= 3 && companion.trust >= 24 && questStage >= 1;
  const kissUnlocked = isFemale && hearts >= 5 && companion.affection >= 48 && companion.trust >= 38 && questStage >= 2;
  const hasSharedFirstKiss = (companion.kissCount ?? 0) > 0 || (companion.completedMilestones ?? []).includes("m2");
  const trystUnlocked =
    isFemale && hearts >= 7 && companion.affection >= 68 && companion.trust >= 52 && questStage >= 3 && hasSharedFirstKiss;
  const elevationUnlocked = hearts >= 8 && companion.affection >= 76 && companion.trust >= 62 && questStage >= 4;
  return {
    questStage, maxQuestStages, weightedBond, rawHearts, questHeartCap, hearts, confidantRank, confidantRoman,
    isFemale, flirtUnlocked, kissUnlocked, hasSharedFirstKiss, trystUnlocked, elevationUnlocked,
  };
}

/** One thing the next step needs, with where you stand: "Trust 18 of 24". */
export interface BondGateNeed {
  label: string;
  have: number;
  need: number;
  met: boolean;
}
/** The next step of the romance (or brotherhood) and what it still needs. */
export interface BondGate {
  /** "Flirting", "First kiss", …; or a finished state ("Her heart is wholly yours"). */
  title: string;
  needs: BondGateNeed[];
  /** Instead of needs: something to do now ("Share your first kiss"). */
  note?: string;
}

export function bondGate(companion: Companion, state?: GameState): BondGate {
  // Follows her (his) real bond scenes, the same ones the History tab plays, so this line never promises a
  // step the scenes don't open, nor calls the bond complete while a scene is still waiting (review).
  const male = companion.gender !== "female";
  const questStage = state?.companionQuests?.[companion.id] ?? 0;
  const need = (label: string, have: number, n: number): BondGateNeed => ({ label, have: Math.floor(have), need: n, met: have >= n });
  const done = new Set(companion.completedMilestones ?? []);
  const ms = getCompanionMilestones(companion);
  const pending = ms.filter((m) => !done.has(m.id) && !(m.elevationRank && companion.formalRank));
  if (!pending.length) return { title: male ? "Sworn brothers for life" : "Her heart is wholly yours", needs: [] };
  const titleOf = (m: MilestoneSceneDef) => {
    const i = ms.indexOf(m);
    // A scene's own title, without its "Milestone III:" heading (read as a name in “Ready: …”).
    const own = m.title.replace(/^Milestone [IVXL]+:\s*/, "");
    if (male) return m.kind === "elevation" ? "Sworn brother" : i === 0 ? "Deeper brotherhood" : i === 1 ? "Moonlit blade spar" : own;
    if (m.kind === "kiss") return "First kiss";
    if (m.kind === "elevation") return "Concubine or Dao Partner";
    if (m.isFadeToBlack) return "A night together";
    return i === 0 ? "Flirting" : own;
  };
  const needsOf = (m: MilestoneSceneDef): BondGateNeed[] => [
    need(male ? "Brotherhood" : "Affection", companion.affection, m.reqAffection),
    need("Trust", companion.trust, m.reqTrust),
    ...(m.reqQuestStage ? [need(male ? "His tale" : "Her tale", questStage, m.reqQuestStage)] : []),
    ...(m.reqAwe !== undefined ? [need("Awe", companion.awe, m.reqAwe)] : []),
  ];
  const talkHeard = (m: MilestoneSceneDef) =>
    !m.reqTalk || (state?.companionStoryProgress?.[companion.id]?.completedEpisodes ?? []).includes(m.reqTalk);
  // Pacing (game/bondPacing.ts): her talks come first, and scenes rest between them.
  const paceOf = (m: MilestoneSceneDef) => (state ? bondScenePace(m, companion, state) : null);
  // A scene she is ready for comes first: say so plainly.
  const ready = pending.find((m) => needsOf(m).every((n) => n.met) && talkHeard(m) && !paceOf(m));
  if (ready) {
    const t = titleOf(ready);
    const note =
      t === "First kiss" ? "Ready: share your first kiss" : t === "A night together" ? "Ready: a night together awaits" : `Ready: ${t}`;
    return { title: t, needs: [], note };
  }
  const next = pending[0];
  const needs = needsOf(next);
  if (needs.every((n) => n.met)) {
    const pace = talkHeard(next) ? paceOf(next) : null;
    return { title: titleOf(next), needs: [], note: pace ? `Ready ${pace.charAt(0).toLowerCase()}${pace.slice(1)}` : "Ready after your next talk" };
  }
  return { title: titleOf(next), needs };
}

/** Loved gifts the player has discovered by giving them (only those are named; giftKnowledge.ts). */
export function knownLovedGifts(companion: Companion, state: GameState): string[] {
  return getCompanionCourtingProfile(companion, state)
    .lovedGifts.filter((k) => (state.giftsTried?.[companion.id] ?? []).includes(k))
    .map((k) => COMPANION_GIFT_CATALOG.find((g) => g.key === k)?.shortName ?? k);
}

/** The gate as one plain line: "Next: Flirting · 3 hearts · Trust 24 · Her tale, step 1". */
export function bondGateText(g: BondGate): string {
  if (g.note) return `${g.note}.`;
  if (!g.needs.length) return `${g.title}.`;
  const part = (n: BondGateNeed) =>
    n.label === "Hearts" ? `${n.need} hearts` : n.label.endsWith("tale") ? `${n.label}, step ${n.need}` : `${n.label} ${n.need}`;
  return `Next: ${g.title} · ${g.needs.map(part).join(" · ")}`;
}

export interface DynamicConversationBeat {
  episodeId: string;
  sceneTitle: string;
  sceneNarrative: string;
  nextGoalHint: string;
  beatNumber: number; // 1, 2, or 3
  totalBeats: number; // 3
  episodeConcluded: boolean;
  conclusionSummary?: string;
  options: DialogueOption[];
}

interface StoryEpisodeStage {
  narrative: string;
  options: DialogueOption[];
}

interface StoryEpisodeDef {
  id: string;
  title: string;
  stages: StoryEpisodeStage[];
  conclusionSummary: string;
}

/**
 * Builds a purposeful 3-Part Scripted Story Episode with a clear Beginning (Part 1/3),
 * Middle (Part 2/3), and Climax/Conclusion (Part 3/3).
 * Once Part 3 is completed (beatStep >= 3) or if today's Story Episode for this companion
 * was already finished on `state.day`, `episodeConcluded` becomes true so the player cannot
 * infinitely farm reputation in one sitting.
 */
export function getDynamicConversationBeat(
  companion: Companion,
  state: GameState,
  _usedIds: string[],
  beatStep: number
): DynamicConversationBeat {
  const profile = getCompanionCourtingProfile(companion, state);
  const knownLoved = knownLovedGifts(companion, state);
  const nextGoalHint = knownLoved.length
    ? `${profile.intimacyGateReason} · Loved Gifts: ${knownLoved.join(", ")}`
    : profile.intimacyGateReason;
  const progress = state.companionStoryProgress?.[companion.id];
  const completedSet = new Set(progress?.completedEpisodes ?? []);

  // One conversation a day. Right after it, show how it ended; later, say so plainly
  // (and never preview the next one).
  if (talkedRecently(state, companion.id) || (beatStep > 0 && talkJustEnded(state, companion.id))) {
    const lastId = progress?.completedEpisodes?.[(progress?.completedEpisodes?.length ?? 0) - 1];
    const talk = (COMPANION_TALKS[companion.id] ?? []).find((t) => t.id === lastId);
    const moment = (COMPANION_MOMENTS[companion.id] ?? []).find((m) => m.id === lastId) ?? (lastId ? dreamBeatById(state, companion.id, lastId) ?? undefined : undefined);
    const title = talk?.title ?? moment?.title;
    const ending = talk?.conclusion ?? (moment ? momentClosing(companion, moment) : null);
    if (beatStep > 0 && title && ending) {
      return {
        episodeId: lastId!,
        sceneTitle: title,
        sceneNarrative: ending,
        nextGoalHint,
        beatNumber: 1,
        totalBeats: 1,
        episodeConcluded: true,
        conclusionSummary: ending,
        options: [],
      };
    }
    return restBeat(companion, restVignette(companion, state.day + 1), nextGoalHint, `Next talk ${nextTalkIn(state, companion.id)}`);
  }

  // What to talk about, in order: a strained bond, a new authored talk, then an everyday moment.
  const strainedTalk = companion.strained ? strainedEpisode(companion, state.day) : null;
  const authoredTalk = strainedTalk ? null : nextAuthoredTalk(companion, state, completedSet);
  const moment = strainedTalk || authoredTalk ? null : nextMoment(companion, state, completedSet);
  const activeEpisode: StoryEpisodeDef | null = strainedTalk
    ? strainedTalk
    : authoredTalk
    ? { id: authoredTalk.id, title: authoredTalk.title, stages: authoredTalk.stages, conclusionSummary: authoredTalk.conclusion }
    : moment
    ? momentEpisode(companion, moment)
    : null;

  if (!activeEpisode) {
    const next = nextTalkToShow(COMPANION_TALKS[companion.id] ?? [], companion, state, completedSet);
    const when = next ? talkLockHint(next, companion, state, completedSet) : null;
    if (dreamReady(state, companion) && !dreamProgress(state, companion.id).told) {
      const her = companion.gender === "male" ? "his" : "her";
      const she = companion.gender === "male" ? "he" : "she";
      const n = companion.name;
      const almost = [
        `*${n} keeps almost saying something, then laughing it off. There is something ${she} wants to tell you, about what comes next for ${her}.*`,
        `*${n} has started a sentence three times today with “When all this is settled…” and stopped each time at the same word.*`,
        `*You catch ${n} drawing something on the back of a requisition slip: a door, a road, a roof. ${she[0].toUpperCase()}${she.slice(1)} folds it away and says it is nothing. It is very carefully drawn for nothing.*`,
        `*${n} asks you, out of nowhere, what you would build if the Script let you alone for a hundred years. Before you can answer, ${she} changes the subject, as if ${she} only wanted to know that you would think about it.*`,
      ];
      return restBeat(
        companion,
        almost[state.day % almost.length],
        nextGoalHint,
        `${her[0].toUpperCase()}${her.slice(1)} dream · on ${her} page`
      );
    }
    const dreamStep = dreamProgress(state, companion.id);
    if (dreamStep.told && !dreamStep.done) {
      const d = getDream(companion.id);
      const step = d?.steps[dreamStep.step];
      if (d && step) {
        return restBeat(companion, `*${companion.gender === "male" ? "His" : "Her"} mind is on ${d.title.replace(/^The /, "the ")}.* ${step.ask}`, nextGoalHint);
      }
    }
    return restBeat(companion, restVignette(companion, state.day), nextGoalHint, when ? `Next talk ${when}` : "Gifts, gatherings, time together");
  }

  const total = activeEpisode.stages.length;
  if (beatStep >= total) {
    return {
      episodeId: activeEpisode.id,
      sceneTitle: activeEpisode.title,
      sceneNarrative: activeEpisode.conclusionSummary,
      nextGoalHint,
      beatNumber: total,
      totalBeats: total,
      episodeConcluded: true,
      conclusionSummary: activeEpisode.conclusionSummary,
      options: [],
    };
  }
  const idx = Math.min(total - 1, Math.max(0, beatStep));
  const stage = activeEpisode.stages[idx];
  return {
    episodeId: activeEpisode.id,
    // Just the scene's name: how far it has gone shows as ink dots in the reply drawer.
    sceneTitle: activeEpisode.title,
    sceneNarrative: stage.narrative,
    nextGoalHint,
    beatNumber: idx + 1,
    totalBeats: total,
    episodeConcluded: false,
    options: openOptions(stage.options, activeEpisode.id, idx, state),
  };
}

// ----------------------------------------------------------------------------- roads not taken
// A locked option that can still open (a stat, a realm, renown, a story still to come) is shown with
// its reason, so the player knows the scene will answer them later. One that remembers a choice the
// player made the other way can never open, so it is hidden: the scene remembers what you did, and
// does not keep showing you what you didn't (Session 6).

let flagSetters: Map<string, { talk: string; stage: number; title: string }[]> | null = null;
let mainFlagAt: Map<string, { pos: number; title: string }> | null = null;
let courtFlagAt: Map<string, { petition?: string; arc?: string; step?: number; title: string }[]> | null = null;
function setterIndex() {
  if (!flagSetters) {
    flagSetters = new Map();
    for (const talks of Object.values(COMPANION_TALKS))
      for (const t of talks)
        t.stages.forEach((st, i) =>
          st.options.forEach((o) => {
            if (o.setFlag) flagSetters!.set(o.setFlag, [...(flagSetters!.get(o.setFlag) ?? []), { talk: t.id, stage: i, title: t.title }]);
          })
        );
    // Talks load in the background; don't cache an empty index.
    if (flagSetters.size === 0) {
      flagSetters = null;
      return new Map<string, { talk: string; stage: number; title: string }[]>();
    }
  }
  return flagSetters;
}
function mainFlagIndex() {
  if (!mainFlagAt) {
    mainFlagAt = new Map();
    MAIN_STORY_CHAPTERS.forEach((ch, ci) =>
      ch.beats.forEach((b, bi) => b.choices?.forEach((c) => c.setFlag && mainFlagAt!.set(c.setFlag, { pos: ci * 1000 + bi, title: b.title })))
    );
  }
  return mainFlagAt;
}
/** Flags set by one answer of a domain court's petition, or one choice of a pair arc's step. */
function courtFlagIndex() {
  if (!courtFlagAt) {
    const m = new Map<string, { petition?: string; arc?: string; step?: number; title: string }[]>();
    const add = (f: string | undefined, v: { petition?: string; arc?: string; step?: number; title: string }) => f && m.set(f, [...(m.get(f) ?? []), v]);
    for (const court of [...DOMAIN_COURTS_A, ...DOMAIN_COURTS_B])
      for (const pet of court.petitions) for (const opt of pet.options) add(opt.setFlag, { petition: pet.id, title: pet.title });
    for (const arc of PAIR_ARCS) arc.steps.forEach((st, i) => st.choices.forEach((ch) => add(ch.setFlag, { arc: arc.id, step: i, title: arc.title })));
    courtFlagAt = m;
  }
  return courtFlagAt;
}

/** A flag set by a player's choice in a talk, the main story, a domain court or a pair arc (not by a system milestone). */
export function isChoiceFlag(flag: string): boolean {
  return mainFlagIndex().has(flag) || setterIndex().has(flag) || courtFlagIndex().has(flag);
}

/** Where a choice flag is chosen (the beat, talk, petition or pair arc's title), for a lock's reason. */
function choiceSourceTitle(flag: string): string | undefined {
  return mainFlagIndex().get(flag)?.title ?? setterIndex().get(flag)?.[0]?.title ?? courtFlagIndex().get(flag)?.[0]?.title;
}

/** True when a flag is unset and can no longer be set: every choice that could set it has been made the other way. */
export function flagClosed(flag: string, state: GameState, here?: { talk: string; stage: number }): boolean {
  if (state.storyFlags.includes(flag)) return false;
  const beat = mainFlagIndex().get(flag);
  const talks = setterIndex().get(flag) ?? [];
  const courts = courtFlagIndex().get(flag) ?? [];
  if (beat === undefined && talks.length === 0 && courts.length === 0) return false;
  if (beat !== undefined && state.storyChapterIndex * 1000 + state.storyBeatIndex <= beat.pos) return false;
  const done = new Set(Object.values(state.companionStoryProgress ?? {}).flatMap((p) => p.completedEpisodes ?? []));
  // A flag may be offered in two talks: closed only once every one has passed.
  if (!talks.every((w) => done.has(w.talk) || (here && w.talk === here.talk && w.stage < here.stage))) return false;
  return courts.every((c) =>
    c.petition ? state.storyFlags.includes(`petition_${c.petition}`) : (state.pairArcs?.[c.arc!]?.step ?? 0) > (c.step ?? 0)
  );
}

/** A stage's options without the roads not taken (never empties a stage). */
export function openOptions<T extends { req?: DialogueRequirement }>(options: T[], talkId: string, stage: number, state: GameState): T[] {
  const open = options.filter((o) => {
    const r = o.req;
    if (!r) return true;
    if (r.notFlag && state.storyFlags.includes(r.notFlag)) return false;
    if (r.flag && flagClosed(r.flag, state, { talk: talkId, stage })) return false;
    return true;
  });
  return open.length ? open : options;
}

/** A beat with nothing to choose: a small scene of the day, and a compact note (when the next talk opens) under it. */
function restBeat(companion: Companion, text: string, nextGoalHint: string, note?: string): DynamicConversationBeat {
  return {
    episodeId: `rest_${companion.id}`,
    sceneTitle: companion.name,
    sceneNarrative: text,
    nextGoalHint,
    beatNumber: 1,
    totalBeats: 1,
    episodeConcluded: true,
    conclusionSummary: note ?? text,
    options: [],
  };
}

/** Between talks: a glimpse of their day instead of a notice (one a day, the same all day). Their own glimpses
 *  (companions/restScenes.ts) alternate day by day with the sect's, so the same one seldom comes back within a week. */
function restVignette(c: Companion, day: number): string {
  const m = c.gender === "male";
  const fill = (s: string) =>
    s
      .replace(/\{n\}/g, c.name)
      .replace(/\{They\}/g, m ? "He" : "She")
      .replace(/\{they\}/g, m ? "he" : "she")
      .replace(/\{them\}/g, m ? "him" : "her")
      .replace(/\{their\}/g, m ? "his" : "her");
  let h = 0;
  for (const ch of c.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const own = REST_SCENES[c.id] ?? [];
  const d = day + h;
  if (own.length && d % 2 === 0) return own[(d / 2) % own.length];
  return fill(REST_SHARED[(Math.floor(d / 2) + h) % REST_SHARED.length]);
}

/** The next everyday moment they haven't shared with you yet (each plays once). */
export function nextMoment(companion: Companion, state: GameState, completed: Set<string>): CompanionMoment | null {
  return (
    (COMPANION_MOMENTS[companion.id] ?? []).find(
      (m) =>
        !completed.has(m.id) &&
        (m.minAffection ?? 0) <= companion.affection &&
        (m.minChapter ?? 0) <= state.storyChapterIndex + 1 &&
        (!m.minMilestones || milestonesDone(companion, state) >= m.minMilestones)
    ) ??
    // Then the everyday life you share as her dream grows (game/dreams.ts).
    nextDreamBeat(state, companion, completed)
  );
}

function momentEpisode(companion: Companion, m: CompanionMoment): StoryEpisodeDef {
  return {
    id: m.id,
    title: m.title,
    stages: [
      {
        narrative: m.scene,
        options: m.options.map((o, i) => ({
          id: `${m.id}_o${i}`,
          tone: o.tone,
          label: o.label,
          prompt: o.prompt,
          localReply: o.reply,
          localThought: o.thought,
          deltas: o.deltas,
        })),
      },
    ],
    conclusionSummary: momentClosing(companion, m),
  };
}

/** How an everyday moment closes: a line that files it in their book (game/companionBook.ts keeps it), varied by moment. */
function momentClosing(c: Companion, m: CompanionMoment): string {
  const their = c.gender === "male" ? "his" : "her";
  let h = 0;
  for (const ch of m.id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const forms = [
    `A page for ${c.name}’s book: “${m.title}”.`,
    `Pressed into ${their} book like a leaf between pages: “${m.title}”.`,
    `${c.name}’s book keeps this one: “${m.title}”.`,
    `Ink for ${their} book, while it is still wet: “${m.title}”.`,
  ];
  return forms[h % forms.length];
}

/** Talks that only open after a rebirth (echo talks). They are listed first, so "what's next" must skip
 *  them in a first life, or every companion seemed to wait for Samsara (playtest, Nov 2026). */
export function isPastLifeTalk(t: CompanionTalk): boolean {
  return Boolean(t.unlock.pastLife || t.unlock.pastFlag);
}

/** The talk to point at as "next": the first open one, else the first unheard one that this life can reach. */
export function nextTalkToShow(
  talks: CompanionTalk[],
  c: Companion,
  state: GameState,
  done: Set<string>
): CompanionTalk | undefined {
  const reborn = (state.pastLives?.length ?? 0) > 0;
  const unheard = talks.filter((t) => !done.has(t.id) && !talkPassed(t, c, state, done));
  return (
    unheard.find((t) => isTalkUnlocked(t, c, state, done)) ??
    unheard.find((t) => reborn || !isPastLifeTalk(t)) ??
    unheard[0]
  );
}

/** Why a talk is still locked, in plain words (shared with the Journey panel). Only conditions that are
 *  really unmet are named. */
export function talkLockHint(t: CompanionTalk, c: Companion, state: GameState, done: Set<string>): string {
  const u = t.unlock;
  if (c.strained) return "once you have made amends";
  if (u.recruited !== false && !c.recruited) return "after they join your sect";
  if (u.minChapter && state.storyChapterIndex + 1 < u.minChapter)
    return u.minChapter > MAIN_STORY_CHAPTERS.length ? "once you have written your ending" : `when the story reaches Chapter ${u.minChapter}`;
  if (earlierTalkPending(t, c, state, done)) return "after an earlier conversation";
  if (u.minAffection && c.affection < u.minAffection) return `at ${u.minAffection} ${c.gender === "male" ? "Brotherhood" : "Affection"}`;
  if (u.minTrust && c.trust < u.minTrust) return `at ${u.minTrust} Trust`;
  if (u.minQuestStage && (state.companionQuests?.[c.id] ?? 0) < u.minQuestStage)
    return `after Tale ${["", "I", "II", "III", "IV", "V"][u.minQuestStage] ?? u.minQuestStage}`;
  if (u.minMilestones && milestonesDone(c, state) < u.minMilestones)
    return u.minMilestones >= 5 ? "after your final bond scene together" : `after bond scene ${u.minMilestones}`;
  if (u.restHours) {
    const last = talkClock(state, c.id);
    const left = last + talkRestMs(u.restHours) - Date.now();
    if (last && left > 0) return `in about ${Math.ceil(left / 3_600_000)}h`;
  }
  if (u.pastLife && !pastLifeBond(c.id, state, u.pastLife)) return "only in a life after Samsara";
  if (u.pastFlag && !(state.pastLives?.[state.pastLives.length - 1]?.flags ?? []).includes(u.pastFlag))
    return "only in a life after Samsara";
  if (u.waitsFor && !state.storyFlags.includes(u.waitsFor)) {
    const told = /^bond_(\w+)_complete$/.exec(u.waitsFor);
    const who = told && state.companions.find((x) => x.id === told[1]);
    return who ? `once ${who.name}'s tale is told` : "later in the main story";
  }
  if (talkWaitsForCostar(t, c, state)) {
    // Name who the talk waits for (playtest: "someone she mentions" left the player guessing for days).
    const absent = absentCostars(`talk:${t.id}`, t.stages.map((st) => st.narrative).join("\n"), state.companions, [c.id], state.chatHistory)
      .map((id) => state.companions.find((x) => x.id === id))
      .filter((x): x is Companion => Boolean(x));
    if (absent.length) {
      const names = absent.map((x) => x.name).join(" and ");
      const ch = Math.max(...absent.map((x) => joinChapter(x)));
      const when = ch > state.storyChapterIndex + 1 ? ` (Chapter ${ch})` : "";
      return absent.some((x) => x.staysInDomain) ? `once you have met ${names}${when}` : `once ${names} ${absent.length > 1 ? "have" : "has"} joined your sect${when}`;
    }
    return `once someone ${c.gender === "male" ? "he" : "she"} mentions has joined your sect`;
  }
  if (u.flag || u.notFlag) return "depends on a choice you made";
  if (u.alignment) return "only on a certain path (Righteous / Demonic)";
  return "tomorrow (one new conversation a day)";
}

/** Is an authored talk available right now (story chapter, closeness, flags, earlier talks…)? */
/** The daily conversation while a companion is strained: short, honest, never groveling. */
function strainedEpisode(companion: Companion, day: number): StoryEpisodeDef {
  const n = companion.name;
  const they = companion.gender === "male" ? "he" : "she";
  const them = companion.gender === "male" ? "him" : "her";
  const their = companion.gender === "male" ? "his" : "her";
  const id = `mend_${companion.id}_${day}`;
  const hurt = companion.strained?.line ?? `*${n} keeps ${their} distance today.*`;
  const opt = (k: string, tone: DialogueOption["tone"], label: string, prompt: string, reply: string, thought: string): DialogueOption => ({
    id: `${id}_${k}`,
    tone,
    label,
    prompt,
    localReply: reply,
    localThought: thought,
    deltas: { affection: 1, trust: 1 },
  });
  // A few days of mending: each day opens, turns and closes a little differently.
  const pickDay = (xs: string[]) => xs[day % xs.length];
  const They = they[0].toUpperCase() + they.slice(1);
  return {
    id,
    title: "Still Hurting",
    stages: [
      {
        narrative: `${pickDay([
          `*${n} answers when you speak, but only just. What you did is still sitting between you, and you both know which moment it was.*`,
          `*${n} has taken the far end of the bench, the end with the splinter, rather than sit nearer. ${They} has not said a word about why. ${They} does not need to.*`,
          `*There is a cup of tea poured for you at ${n}’s table, because ${they} would never be so petty as not to pour one. It is the chipped cup. That is the message.*`,
        ])}\n\n${hurt}`,
        options: [
          opt("a1", "noble", "Don't explain. Just sit with " + them, `*You sit down beside ${them} and say nothing at all.*`, `*The incense burns down a full finger before ${they} speaks.* “...You're not going to argue?” *${their[0].toUpperCase() + their.slice(1)} shoulders loosen a little.* “Fine. Stay, then.”`, "I didn't send them away. Why didn't I send them away?"),
          opt("a2", "charm", "Ask how " + they + " is, and mean it", `How are you, really?`, `*${they[0].toUpperCase() + they.slice(1)} looks at you as if checking the question for a trap.* “Tired. Angry. ...Better for being asked, which is annoying.”`, "Don't be kind to me yet. I'm not done being angry."),
        ],
      },
      {
        narrative: pickDay([
          `*The silence changes. Not warm yet, but no longer a wall.*`,
          `*${n} picks up the thing ${they} was mending, puts it down again, and looks at you properly for the first time today.*`,
          `*Somewhere below, the sect’s evening bell rings for supper. Neither of you moves to go.*`,
        ]),
        options: [
          opt("b1", "noble", "Own what you did, without excuses", `I made that choice. I'd rather you hear it from me than pretend it was fate.`, `“...That's the first thing you've said that I believe.” *A breath.* “Keep doing that.”`, "Honest. Of course it had to be honest."),
          opt("b2", "intimate", "Tell " + them + " what " + they + " means to you", `Whatever I chose, it wasn't because you didn't matter.`, `*${they[0].toUpperCase() + they.slice(1)} doesn't answer, but ${they} doesn't leave either.*`, "Don't say things like that when I'm trying to stay angry."),
        ],
      },
      {
        narrative: pickDay([
          `*It isn't fixed. But it's one more day of you showing up.*`,
          `*Not mended. A crack in a bowl can hold water for years, the potters at Lower Qing say, if no one drops it again.*`,
          `*When you rise to go, ${n} does not say goodbye. ${They} does watch you all the way to the gate.*`,
        ]),
        options: [
          opt("c1", "charm", "Promise to come back tomorrow", `Same time tomorrow?`, `“...If you're late, I'll notice.” *That's almost a smile.*`, "I'll be here. I hate that I'll be here."),
        ],
      },
    ],
    conclusionSummary: `${n} is still hurt, but you came, and that counts. A few more days of talks and gifts ${they} loves will bring ${them} back to your side.`,
  };
}

/** Her talks in the order they play: past-life echoes are a line of their own; her story and life together
 *  are one line. */
function talkLine(companionId: string, t: CompanionTalk): CompanionTalk[] {
  const echo = isPastLifeTalk(t);
  return (COMPANION_TALKS[companionId] ?? []).filter((x) => isPastLifeTalk(x) === echo);
}

/** The story chapter in which a companion can first join: her own chapter, or that of the scene that brings
 *  her in if it is later. */
export function joinChapter(c: Pick<Companion, "id" | "name">): number {
  const intro = introOf(c);
  return Math.max(getCompanionPack(c.id)?.chapter ?? 1, intro ? intro.chapterIndex + 1 : 1);
}

/** How many chapters a talk waits for a co-star who is late (or for its `waitsFor` flag) before it is let go. */
export const TALK_WAIT_CHAPTERS = 2;

/** The chapter from which a talk waiting since `from` is let go: two chapters on, and never later than the
 *  last chapter, so nothing is still waiting while the story ends. */
const waitEnds = (from: number) => Math.min(from + TALK_WAIT_CHAPTERS, MAIN_STORY_CHAPTERS.length);

/**
 * Has the talk's outside wait run out? Its co-star's realm was destroyed (a sovereign who can never be met), or
 * the story has moved two chapters past both the co-star's chapter and the talk's own while they still haven't
 * joined (a guest never recruited, a sovereign never visited), or reached its last chapter. A `waitsFor` flag
 * gets the same time.
 */
function outsideWaitLost(t: CompanionTalk, c: Companion, state: GameState): boolean {
  const chapter = state.storyChapterIndex + 1;
  const own = t.unlock.minChapter ?? joinChapter(c);
  if (t.unlock.waitsFor && !state.storyFlags.includes(t.unlock.waitsFor) && chapter >= waitEnds(own)) return true;
  const text = t.stages.map((st) => st.narrative).join("\n");
  return absentCostars(`talk:${t.id}`, text, state.companions, [c.id], state.chatHistory).some((id) => {
    const d = state.companions.find((x) => x.id === id);
    if (!d) return false;
    if (d.staysInDomain && state.realmStatus?.[d.homeRealmId] === "destroyed") return true;
    return chapter >= waitEnds(Math.max(joinChapter(d), own));
  });
}

/** Whether a talk's `notFlag` (one flag or several) is set. */
const anyFlagSet = (f: string | string[] | undefined, state: GameState) =>
  Boolean(f) && (Array.isArray(f) ? f : [f as string]).some((x) => state.storyFlags.includes(x));

/**
 * Why a talk will never be offered now, or null. Each of these lets the talks after it go on:
 * - "outgrown": an early talk she is well past (game/bondPacing.ts);
 * - "closed": the choice it follows was made the other way;
 * - "later": a talk after it has already been heard (an older save), so it never plays out of order;
 * - "lost": its co-star (or story flag) did not come in time (outsideWaitLost).
 */
export function talkPassed(t: CompanionTalk, c: Companion, state: GameState, done: Set<string>): TalkPassed {
  if (talkOutgrown(t, c, state)) return "outgrown";
  const u = t.unlock;
  if (anyFlagSet(u.notFlag, state)) return "closed";
  if (u.flag && flagClosed(u.flag, state)) return "closed";
  const line = talkLine(c.id, t);
  const i = line.findIndex((x) => x.id === t.id);
  if (line.slice(i + 1).some((x) => done.has(x.id))) return "later";
  if (outsideWaitLost(t, c, state)) return "lost";
  return null;
}
installTalkPassedCheck(talkPassed);

/** The first talk before this one in her line that is still to come (unheard and not passed by), if any. */
function earlierTalkPending(t: CompanionTalk, c: Companion, state: GameState, done: Set<string>): CompanionTalk | null {
  for (const x of talkLine(c.id, t)) {
    if (x.id === t.id) return null;
    if (!done.has(x.id) && !talkPassed(x, c, state, done)) return x;
  }
  return null;
}

/**
 * Talks play strictly in order (owner, Dec 2026: “a later talk must never play before an earlier one”): a talk
 * waits until every talk before it in her line has been heard or passed by for good (talkPassed). Talks that
 * bring in another companion are placed after that companion joins, so in a normal game nothing waits on a
 * co-star; one who is never recruited, or a sovereign whose realm falls, lets the talk go after a while.
 */
export function isTalkUnlocked(
  talk: CompanionTalk,
  companion: Companion,
  state: GameState,
  completed: Set<string>,
  ignoreCostars = false
): boolean {
  const u = talk.unlock;
  // A strained bond: new conversations wait until you make amends.
  if (companion.strained) return false;
  const joined = companion.recruited || (companion.staysInDomain === true && u.recruited === false);
  if (u.recruited !== false && !companion.recruited) return false;
  if (!joined && !companion.recruited) return false;
  if (u.minChapter && state.storyChapterIndex + 1 < u.minChapter) return false;
  if (u.minAffection && companion.affection < u.minAffection) return false;
  if (u.minTrust && companion.trust < u.minTrust) return false;
  if (u.flag && !state.storyFlags.includes(u.flag)) return false;
  if (anyFlagSet(u.notFlag, state)) return false;
  if (u.minQuestStage && (state.companionQuests?.[companion.id] ?? 0) < u.minQuestStage) return false;
  if (u.alignment && !u.alignment.includes(getAlignmentTypeFromState(state))) return false;
  if (u.minMilestones && milestonesDone(companion, state) < u.minMilestones) return false;
  if (u.restHours) {
    const last = talkClock(state, companion.id);
    if (last && Date.now() - last < talkRestMs(u.restHours)) return false;
  }
  if (u.pastLife && !pastLifeBond(companion.id, state, u.pastLife)) return false;
  if (u.pastFlag && !(state.pastLives?.[state.pastLives.length - 1]?.flags ?? []).includes(u.pastFlag)) return false;
  if (!ignoreCostars && talkWaitsForCostar(talk, companion, state)) return false;
  // Outgrown, closed by a choice, passed by: never offered. Then strict order.
  if (talkPassed(talk, companion, state, completed)) return false;
  if (earlierTalkPending(talk, companion, state, completed)) return false;
  return true;
}

/**
 * One of her private thoughts (pack idleThoughts) for the companion card. More of the list opens
 * as affection grows (it is written roughly in story order), one is chosen per real day, and a
 * thought that names a companion who hasn't joined yet is skipped.
 */
export function idleThought(companion: Companion, state: GameState, now = Date.now()): string | null {
  if (!companion.recruited) return null;
  const all = getCompanionPack(companion.id)?.idleThoughts ?? [];
  if (all.length === 0) return null;
  const open = Math.min(all.length, Math.max(2, Math.ceil((all.length * (companion.affection + 10)) / 100)));
  // Someone named, or brought in only by an epithet (“the frost saintess”, data/companions/idleNeeds.ts), waits
  // until they have joined (playtest: the roster's quote spoke of people not met yet).
  const needs = IDLE_NEEDS[companion.id] ?? {};
  const joined = (id: string) => {
    const c = state.companions.find((x) => x.id === id);
    if (!c) return true;
    return c.recruited || (c.staysInDomain ? (state.chatHistory?.[id]?.length ?? 0) > 0 : false);
  };
  const pool = all
    .slice(0, open)
    .filter((t, i) => !missingCostars(`idle:${companion.id}:${i}`, t, state.companions, [companion.id], state.chatHistory) && (needs[i] ?? []).every(joined));
  if (pool.length === 0) return null;
  let seed = Math.floor(now / 86_400_000);
  for (const ch of companion.id) seed += ch.charCodeAt(0);
  return pool[seed % pool.length];
}

/** Her bond scenes completed (a wedded domain maiden counts as all five). */
export function milestonesDone(companion: Companion, state: GameState): number {
  const n = companion.completedMilestones?.length ?? 0;
  const wed = state.storyFlags.includes(`wed_${companion.id}`);
  return wed ? Math.max(n, 5) : n;
}

/** Her arrival scene; a déjà-vu version if she was close to you in your last life. */
export function getArrivalScene(c: Companion, state: GameState): string | undefined {
  if (ECHO_ARRIVALS[c.id] && pastLifeBond(c.id, state, "bonded")) return ECHO_ARRIVALS[c.id];
  const pack = getCompanionPack(c.id);
  return pack && variedText(pack.arrivalScene, pack.arrivalVariants, textFlags(state));
}

/** Was she close to you in your last life? */
export function pastLifeBond(id: string, state: GameState, level: "met" | "bonded" | "elevated"): boolean {
  const life = state.pastLives?.[state.pastLives.length - 1];
  const b = life?.bonds[id];
  if (!b) return false;
  if (level === "met") return b.recruited || b.affection >= 20;
  if (level === "bonded") return b.affection >= 60;
  return b.elevated || b.wed;
}

/** The next authored talk for this companion, or null (then a generic episode plays). */
export function nextAuthoredTalk(companion: Companion, state: GameState, completed?: Set<string>): CompanionTalk | null {
  const done = completed ?? new Set(state.companionStoryProgress?.[companion.id]?.completedEpisodes ?? []);
  return (COMPANION_TALKS[companion.id] ?? []).find((t) => !done.has(t.id) && isTalkUnlocked(t, companion, state, done)) ?? null;
}

/** How fast a woman lets the romance run, from her temperament: eager, a slow burn, or neither. */
/** Hand-set paces where her tags read misleadingly (a proud siren who plays games, a shy scholar…). */
const PACE_OVERRIDES: Record<string, "eager" | "slow" | "even"> = {
  chilian: "eager",
  xiuyin: "slow",
  fengling: "eager",
  chiyue: "eager",
};

export function bondPace(c: Companion): "eager" | "slow" | "even" {
  if (c.gender !== "female") return "even";
  if (PACE_OVERRIDES[c.id]) return PACE_OVERRIDES[c.id];
  const tags = (c.personalityTags ?? []).join(" ");
  if (/Proud|Reluctant|Slow to|Thaw|Cold|Glacial|Untameable|Patience|Bored/i.test(tags)) return "slow";
  if (/Flirt|Teaser|Villainess|Possessive|Charmer|Shameless|Chatterbox|Sunlit/i.test(tags)) return "eager";
  return "even";
}

export function getCompanionMilestones(c: Companion): MilestoneSceneDef[] {
  // Authored milestone scenes from the companion's story pack come first.
  const pack = getCompanionPack(c.id);
  const authored = pack?.milestones;
  if (authored && authored.length > 0) {
    // Never ask for more bond-quest steps than the companion's quest has.
    const steps = pack.bondQuest.steps.length;
    // Her temperament sets the pace of the early scenes (bible §2: some eager, some a slow burn); the first
    // night and the crown keep the same gates for everyone.
    const pace = bondPace(c);
    const shift = pace === "slow" ? 4 : pace === "eager" ? -4 : 0;
    return authored.map((m, i) => {
      const capped = m.reqQuestStage && m.reqQuestStage > steps ? { ...m, reqQuestStage: steps } : m;
      return shift && i < 3 ? { ...capped, reqAffection: capped.reqAffection + shift, reqTrust: Math.max(0, capped.reqTrust + shift) } : capped;
    });
  }
  return genericMilestones(c);
}

function genericMilestones(c: Companion): MilestoneSceneDef[] {
  const fav = c.favoriteThings?.[0] ?? "spirit tea";
  const quirk =
    c.spicyQuirk ??
    "Her composure cracks completely whenever you speak low beside her ear.";

  if (c.gender === "male") {
    return [
      {
        id: "m1",
        stageNum: 1,
        title: "Milestone I: Tavern Steel & Old Scars",
        subtitle: "3♥ · Brotherhood 28 · Trust 24 · Tale I",
        kind: "fun",
        reqAffection: 28,
        reqTrust: 24,
        reqQuestStage: 1,
        sceneText: `*After three jugs of fiery mountain liquor, ${c.name} kicks off his boots on the pavilion veranda and laughs himself breathless recounting the time he accidentally blew up an elder's alchemy furnace.* “Swear you'll never repeat that to the recruits, or I'll tell everyone you nearly fell asleep during your own sword trial!”`,
        innerThought: "First time in years I've laughed without checking my back for knives.",
        deltas: { affection: 2, trust: 2, awe: 2 },
      },
      {
        id: "m2",
        stageNum: 2,
        title: "Milestone II: Moonlit Blade Spar",
        subtitle: "5♥ · Brotherhood 48 · Trust 38 · Tale II",
        kind: "fun",
        reqAffection: 48,
        reqTrust: 38,
        reqQuestStage: 2,
        sceneText: `*Beneath silver lantern light, steel sparks against steel until both of you drop onto the stone steps, chests heaving.* ${c.name} grins and tosses you a jade flask. “Against anyone else, I hold three stances back. Against you, I have to fight for my life, Brother.”`,
        innerThought: "There isn't another leader in the Nine Provinces worth matching blades with.",
        deltas: { affection: 3, trust: 2, awe: 2 },
      },
      {
        id: "m3",
        stageNum: 3,
        title: "Milestone III: Blood-Wine War Pact",
        subtitle: "7♥ · Brotherhood 68 · Trust 52 · Tale III",
        kind: "intimate",
        reqAffection: 68,
        reqTrust: 52,
        reqQuestStage: 3,
        sceneText: `*Nick-drawing steel across your palms, you and ${c.name} let twin drops of crimson Qi fall into porcelain cups and drain them at midnight.* “From Cloudpeak to the Nine Heavens, alive or dead, my banner marches beside yours!”`,
        innerThought: "My life and steel belong to this brotherhood forever.",
        deltas: { affection: 3, trust: 3, awe: 3 },
      },
      {
        id: "m4_brother",
        stageNum: 4,
        title: "Crown as Sworn Brother",
        subtitle: "8♥ · Brotherhood 78 · Trust 62 · Tale IV",
        kind: "elevation",
        reqAffection: 78,
        reqTrust: 62,
        reqQuestStage: 4,
        elevationRank: "Sworn Brother",
        sceneText: `*Before the Grand Sect banners, you clasp ${c.name}'s forearm and proclaim him your eternal Sworn Brother-in-Arms.* “No decree in heaven outranks a brother's oath. Lead our vanguard into legend!”`,
        innerThought: "An honour greater than any mortal throne.",
        deltas: { affection: 3, trust: 3, awe: 3, righteous: 5 },
      },
      {
        id: "m4_marshal",
        stageNum: 4,
        title: "Appoint Blood-Banner Marshal",
        subtitle: "8♥ · Brotherhood 78 · Awe 50 · Tale IV",
        kind: "elevation",
        reqAffection: 78,
        reqTrust: 50,
        reqAwe: 50,
        reqQuestStage: 4,
        elevationRank: "Blood Marshal",
        sceneText: `*You drape the obsidian commander's cloak across ${c.name}'s shoulders beneath crimson war drums.* “Let rival sects tremble when your Blood-Banner crosses their horizon. Take full command of my legions!”`,
        innerThought: "Under his sovereign shadow, we will conquer every province.",
        deltas: { affection: 3, trust: 3, awe: 4, corruption: 8, demon: 5 },
      },
      {
        id: "m5_eternal_oath",
        stageNum: 5,
        title: "Milestone V: Immortal Vanguard Feast",
        subtitle: "9♥+ · Brotherhood 92 · Trust 78 · Tale V",
        kind: "fun",
        reqAffection: 92,
        reqTrust: 78,
        reqQuestStage: 5,
        sceneText: `*Atop Cloudpeak's highest cliff after another victorious campaign, ${c.name} plants his weapon beside yours and pours hundred-year dragon wine across the stone.* “Ten thousand years from now, when storytellers sing of the Sovereign who conquered the Nine Heavens, they'll know ${c.name} held his right flank!”`,
        innerThought: "Not even Samsara itself can break this brotherhood.",
        deltas: { affection: 4, trust: 4, awe: 4 },
      },
    ];
  }

  return [
    {
      id: "m1",
      stageNum: 1,
      title: "Milestone I: Lantern Confidences",
      subtitle: "3♥ · Affection 28 · Trust 24 · Tale I",
      kind: "fun",
      reqAffection: 28,
      reqTrust: 24,
      reqQuestStage: 1,
      sceneText: `*You ambush ${c.name}'s late-night terrace with ${fav}. Ten minutes later, all sect etiquette vanishes as she kicks off her embroidered slippers and steals half your wine cup while teasing you about how stiffly the elders bow around you.* (${quirk})`,
      innerThought: "I haven't felt this carefree since before I entered the cultivation world.",
      deltas: { affection: 2, trust: 2, awe: 1, jealousy: -3 },
    },
    {
      id: "m2",
      stageNum: 2,
      title: "Milestone II: Moonlit Pavilion First Kiss",
      subtitle: "5♥ · Affection 48 · Trust 38 · Tale II",
      kind: "kiss",
      reqAffection: 48,
      reqTrust: 38,
      reqQuestStage: 2,
      sceneText: `*After weeks of patient talks, gifts, and standing beside her through her personal trials, ${c.name} lingers on the cherry-mist bridge with shining eyes. When your thumb tilts her chin up and your lips capture hers in a slow, breathless first kiss, her fingers curl tightly into your silk collar.* “You... made me wait so long for that, Sovereign...”`,
      innerThought: "Everything inside me went dizzy the second his lips finally touched mine.",
      deltas: { affection: 3, trust: 2, jealousy: -4 },
    },
    {
      id: "m3",
      stageNum: 3,
      title: "Milestone III: Behind the Crimson Silk Canopy",
      subtitle: "7♥ · Affection 68 · Trust 52 · Tale III",
      kind: "intimate",
      isFadeToBlack: true,
      reqAffection: 68,
      reqTrust: 52,
      reqQuestStage: 3,
      sceneText: `*With lotus incense curling lazily through the warm chamber, ${c.name} laughs, breathless, as you untie her outer sash and pull her past the crimson silk curtains.* *Lingering kisses melt into soft gasps against your shoulder, and then the heavy silk drapes fall shut, veiling your intertwined silhouettes until golden dawn warms the eaves.*\n\n(Milestone III Concluded · Fade to Black)`,
      innerThought: "Not even ten thousand immortal decrees could pull me out of his arms after tonight.",
      deltas: { affection: 3, trust: 3, jealousy: -8 },
    },
    {
      id: "m4_concubine",
      stageNum: 4,
      title: "Elevate as Imperial Concubine",
      subtitle: "8♥ · Affection 78 · Trust 62 · Tale IV",
      kind: "elevation",
      reqAffection: 78,
      reqTrust: 62,
      reqQuestStage: 4,
      elevationRank: "Imperial Concubine",
      sceneText: `*Inside the Crimson-Jade Inner Palace, ${c.name} kneels gracefully upon velvet cushions as you drape the imperial phoenix ribbon around her waist.* *Smiling wickedly, she tilts her face up to steal a kiss.* “Share your court with whoever you please, Sovereign. Just remember whose pavilion warms your nights first.”`,
      innerThought: "Being claimed beneath his crimson canopy feels far sweeter than standing alone.",
      deltas: { affection: 3, trust: 3, awe: 3, jealousy: -10 },
    },
    {
      id: "m4_partner",
      stageNum: 4,
      title: "Crown as Dao Partner",
      subtitle: "8♥ · Affection 82 · Trust 68 · Tale IV",
      kind: "elevation",
      reqAffection: 82,
      reqTrust: 68,
      reqQuestStage: 4,
      elevationRank: "Dao Partner",
      sceneText: `*Under starlight lanterns and ringing jade bells, you slip an immortal twin-lotus ring onto ${c.name}'s hand and declare her your Dao Partner.* *Tears shimmer quietly against her smiling lashes as she clasps your fingers.* “Life after life, tribulation after tribulation, I stand equal beside you forever.”`,
      innerThought: "All the uncertainty is gone. This hand is mine for eternity.",
      deltas: { affection: 4, trust: 4, jealousy: -12, righteous: 6 },
    },
    {
      id: "m4_devotee",
      stageNum: 4,
      title: "Swear as Sworn Blade",
      subtitle: "8♥ · Affection 78 · Awe 50 · Tale IV",
      kind: "elevation",
      reqAffection: 78,
      reqTrust: 52,
      reqAwe: 50,
      reqQuestStage: 4,
      elevationRank: "Corrupted Devotee",
      sceneText: `*Black-gold lotus runes bloom across ${c.name}'s collar. She lays her weapon at your feet before the whole court, then takes it up again and turns to stand at your shoulder, facing outward.* “The orthodox will call this a fall. Let them. Nobody wrote me here; I walked.” *Her hand finds yours.* “Point me at whatever Heaven sends next. I'll choose to go, every time.”`,
      innerThought: "Nobody ordered me to his side. That's what makes it hold.",
      deltas: { affection: 3, awe: 4, corruption: 14, demon: 8 },
    },
    {
      id: "m5_velvet_dawn",
      stageNum: 5,
      title: "Milestone V: Eternal Velvet Bridal Dawn",
      subtitle: "9♥+ · Affection 92 · Trust 78 · Tale V",
      kind: "intimate",
      isFadeToBlack: true,
      reqAffection: 92,
      reqTrust: 78,
      reqQuestStage: 5,
      sceneText: `*Draped in sheer crimson-and-gold bridal gauze inside your private Sovereign chamber, ${c.name} offers you a twin-cupped marriage chalice with trembling, adoring lashes.* *${quirk}* *Drinking the warm nectar lip-to-lip, she melts into your embrace as twenty-four phoenix candles flicker behind the silk screen, sealing an unbreakable soul-and-body union until sunrise gilds Cloudpeak.*\n\n(Milestone V Concluded · Fade to Black)`,
      innerThought: "Across every incarnation of Samsara, my body and soul belong solely to my Sovereign.",
      deltas: { affection: 4, trust: 4, awe: 4, jealousy: -15 },
    },
  ];
}

export function getPavilionGuidedChoices(
  occasion: GatheringOccasion,
  invited: Companion[],
  state: GameState
): DialogueOption[] {
  const highAffLady = invited.find((c) => c.gender === "female" && c.affection >= 45);
  const favLady = invited.find((c) => c.id === state.favoriteCompanionId && c.gender === "female");
  const veryHighLadies =
    invited.filter((c) => c.gender === "female").length > 0 &&
    invited.every((c) => c.gender === "male" || c.affection >= 65);
  const firstLady = favLady ?? invited.find((c) => c.gender === "female") ?? invited[0];
  const hasRivals = invited.some((a) =>
    invited.some((b) => a.id !== b.id && a.dislikes.includes(b.id))
  );

  const choices: DialogueOption[] = [
    {
      id: "pav_harmony_toast",
      tone: "noble",
      label: "Raise a generous toast praising every guest equally",
      prompt:
        "Tonight no sect rank divides this table. Each of you earned your seat beside me. Drink freely and speak plainly.",
      req: { renown: 10 },
      deltas: { affection: 4, trust: 5, jealousy: -5 },
    },
    {
      id: "pav_playful_game",
      tone: "charm",
      label: hasRivals
        ? "Tease the rivals across the table into a wine challenge"
        : "Challenge the table to share an embarrassing sect secret",
      prompt: hasRivals
        ? "Why sit stiffly glaring over porcelain cups? Whoever finishes three lotus cups without blushing chooses tomorrow's pavilion music."
        : "No cultivation talk for the next ten breaths: every guest must confess one secret before refilling their cup.",
      deltas: { affection: 6, trust: 3, jealousy: hasRivals ? 3 : -2 },
    },
    {
      id: "pav_villain_whisper",
      tone: "villain",
      label: "Whisper a double-edged compliment that sparks competition",
      prompt:
        "Several high thrones still wait beside mine. Show me tonight which of you understands my ambition without flinching.",
      req: { dread: 20 },
      deltas: { awe: 5, affection: 5, jealousy: 5, corruption: 4 },
    },
  ];

  if (favLady) {
    choices.push({
      id: "pav_honor_favorite",
      tone: "intimate",
      label: `Seat your Crowned Favourite ${favLady.name} beside your cup`,
      prompt: `*Youpour the first cup of imperial lotus wine directly for your Crowned Favourite, ${favLady.name}, letting your hand rest openly at her waist before the table.*`,
      deltas: { affection: 7, trust: 4, jealousy: 2 },
    });
  }

  if (occasion === "council") {
    choices.push({
      id: "pav_war_map",
      tone: "villain",
      label: "Unroll the Nine Provinces map & divide spoils",
      prompt:
        "Mark your chosen sectors on the jade map. When our vanguard marches next, half the vaults belong to those seated here.",
      req: { influence: 15 },
      deltas: { awe: 6, trust: 5, affection: 3 },
    });
  }

  // The order of firsts (bible §2): a kiss before everyone waits for her milestone 2, the curtains
  // for milestone 4 with every guest (and a night together is never with the men).
  const kissable = (c: Companion) => c.gender === "female" && c.affection >= 45 && milestonesDone(c, state) >= 2;
  const kissLady = favLady && kissable(favLady) ? favLady : invited.find(kissable);
  const curtainsOk = invited.length > 0 && invited.every((c) => c.gender === "female" && milestonesDone(c, state) >= 4);
  if (highAffLady && kissLady) {
    const targetLady = kissLady;
    choices.push({
      id: "pav_kiss_guest",
      tone: "intimate",
      label: `Pull ${targetLady.name} close for a bold pavilion kiss`,
      prompt: `*Right beneath everyone's watching eyes, you hook a finger under ${targetLady.name}'s chin and kiss her deeply before letting her catch her breath.*`,
      req: { affection: 45 },
      deltas: { affection: 7, jealousy: 3 },
    });
  }

  if ((occasion === "tryst" || veryHighLadies) && curtainsOk) {
    choices.push({
      id: "pav_fade_curtains",
      tone: "intimate",
      label: `Dismiss the lanterns & draw the crimson silk curtains (${firstLady.name} & company)`,
      prompt:
        "*You extinguish the outer lotus lamps and draw the crimson silk drapes around the cushions, letting warm laughter and lingering kisses fade peacefully behind velvet until dawn.*",
      isFadeToBlack: true,
      req: { trust: 50 },
      deltas: { affection: 9, trust: 5, jealousy: -8 },
    });
  }

  if (state.storyFlags.includes("conquered_first_realm")) {
    choices.push({
      id: "pav_realm_victory_toast",
      tone: "charm",
      label: "Celebrate your Cross-Realm Conquest across the Pavilion",
      prompt:
        "To every realm already beneath our banner, and every sovereign maiden seated beneath these lanterns tonight!",
      deltas: { affection: 6, awe: 4, trust: 4 },
    });
  }

  return choices.map((ch) => {
    if (ch.id === "pav_kiss_guest" || ch.id === "pav_fade_curtains") {
      return { ...ch, req: undefined };
    }
    return ch;
  });
}

/** When you last heard from or spoke with them (a visit, a chat line, a talk), in real ms; 0 = never. */
function lastContactAt(c: Companion, state: GameState): number {
  const chat = state.chatHistory?.[c.id] ?? [];
  const visits = state.visitLog?.[c.id] ?? [];
  return Math.max(
    0,
    chat[chat.length - 1]?.timestamp ?? 0,
    visits[visits.length - 1]?.at ?? 0,
    state.companionStoryProgress?.[c.id]?.lastCompletedAt ?? 0
  );
}

/** Notes at or above this band wait for her first kiss; at or above the next, for your first night (women). */
export const REACH_OUT_KISS_BAND = 60;
export const REACH_OUT_NIGHT_BAND = 75;

/**
 * The authored notes she could send now: her dream's messages, and notes from the bands nearest her affection
 * (her top two), never below a band she has already reached in an earlier note, and never an intimate note
 * before the bond scene it assumes (playtest: a lowest-band note after a night together, a bedroom note before
 * a first kiss). Nothing that has been sent before; an empty list means she stays quiet.
 */
export function reachOutNotes(c: Companion, state: GameState): ReachOutNote[] {
  const all = REACH_OUTS[c.id] ?? [];
  if (all.length === 0) return [];
  // Everything she has already sent: visits, inbox notes, her chat lines, and a visit still waiting.
  const sent = new Set([
    ...(state.chatHistory?.[c.id] ?? []).map((m) => m.text.trim()),
    ...(state.visitLog?.[c.id] ?? []).map((v) => v.text.trim()),
    ...(state.inbox ?? []).filter((m) => m.companionId === c.id && m.text).map((m) => m.text!.trim()),
    ...(state.pendingVisit?.companionId === c.id ? [state.pendingVisit.text.trim()] : []),
  ]);
  const female = c.gender === "female";
  const done = new Set(c.completedMilestones ?? []);
  const kissed = Boolean(c.formalRank) || (c.kissCount ?? 0) > 0 || done.has("m2");
  const night =
    Boolean(c.formalRank) || (c.trystCount ?? 0) > 0 || getCompanionMilestones(c).some((m) => m.isFadeToBlack && done.has(m.id));
  const stageOk = (n: ReachOutNote) =>
    !female || n.minAffection < REACH_OUT_KISS_BAND || (n.minAffection < REACH_OUT_NIGHT_BAND ? kissed : night);
  const fits = (n: ReachOutNote) =>
    n.minAffection <= c.affection &&
    stageOk(n) &&
    passesGate(state, c.id, n) &&
    (!n.residence || (n.residence === "domain") === Boolean(c.staysInDomain));
  const open = all.filter(fits);
  const fresh = (n: ReachOutNote) =>
    !sent.has(n.text.trim()) &&
    !missingCostars(`note:${n.text.slice(0, 60)}`, `${n.text}\n${n.thought}`, state.companions, [c.id], state.chatHistory);
  const dream = open.filter((n) => n.priority && fresh(n));
  // Word about someone close to her (a friend's tale, a rival's night, a sister's wedding) comes first, once.
  const friends = friendBeatNotes(c, state).filter(fresh);
  // Bands: her top two that fit now, and never below the highest band she has already written from.
  const bandsOpen = [...new Set(open.filter((n) => !n.priority).map((n) => n.minAffection))].sort((a, b) => b - a);
  const lastSent = Math.max(-1, ...all.filter((n) => !n.priority && sent.has(n.text.trim())).map((n) => n.minAffection));
  const floor = Math.max(lastSent, bandsOpen[1] ?? bandsOpen[0] ?? 0);
  const bands = open.filter((n) => !n.priority && n.minAffection >= floor && fresh(n));
  return [...friends, ...dream, ...bands];
}

/**
 * Selects a recruited companion to proactively reach out to the player with a personalised
 * doorstep visit, midnight note, or flirty invitation without the player having to seek them out first.
 */
export function generateProactiveReachOut(state: GameState): {
  companionId: string;
  companionName: string;
  text: string;
  innerThought: string;
  affectionDelta: number;
  trustDelta: number;
  /** One of her dream's messages (it goes to the Messages inbox, not a pop-up); "letter" from a sovereign's court. */
  dream?: "letter" | "note";
} | null {
  installDreams();
  const recruited = state.companions.filter((c) => c.recruited);
  if (recruited.length === 0) return null;

  // Never pick a companion who already has an unread reach-out OR whose last chat bubble was already a proactive reach-out
  // (they must wait until the player replies before seeking the player out again!)
  const unreadSet = new Set(state.unreadCompanionIds ?? []);
  const candidates = recruited.filter((c) => {
    if (unreadSet.has(c.id)) return false;
    const history = state.chatHistory?.[c.id] ?? [];
    const lastMsg = history[history.length - 1];
    if (lastMsg?.isProactive) return false;
    return true;
  });
  if (candidates.length === 0) return null;
  // What each one could send now (an empty list: they stay quiet); only those with something to say are drawn.
  const options = new Map(candidates.map((c) => [c.id, reachOutNotes(c, state)]));
  const ready = candidates.filter((c) => (options.get(c.id) ?? []).length > 0);
  if (ready.length === 0) return null;
  // The Inner Circle comes first: outsiders seek you out only now and then.
  const circle = state.innerCircle ?? [];
  const pinned = ready.filter((c) => circle.includes(c.id));
  const pool = pinned.length > 0 && Math.random() < 0.85 ? pinned : ready;

  // A fair share for everyone (playtest: the brothers never wrote while the crowned women wrote seven times):
  // whoever you've heard from least lately is likeliest, whatever their gender, rank or closeness.
  const now = Date.now();
  const weight = (c: Companion) => {
    const hours = (now - lastContactAt(c, state)) / 3_600_000;
    return 1 + Math.min(6, Math.max(0, hours) / 8) + (c.id === state.favoriteCompanionId ? 1 : 0) + (c.jealousy >= 12 ? 1 : 0);
  };
  const total = pool.reduce((t, c) => t + weight(c), 0);
  let r = Math.random() * total;
  const chosen = pool.find((c) => (r -= weight(c)) <= 0) ?? pool[pool.length - 1];
  if (!chosen) return null;

  const notes = options.get(chosen.id) ?? [];
  if (notes.length > 0) {
    // Her dream's messages (data/dreams) come first while they are open; otherwise her closest bands.
    const friends = notes.filter(isFriendBeat);
    const dream = notes.filter((n) => n.priority && !isFriendBeat(n));
    const bands = notes.filter((n) => !n.priority && !isFriendBeat(n));
    const top = friends.length ? friends : dream.length && (!bands.length || Math.random() < 0.7) ? dream : bands;
    const note = top[Math.floor(Math.random() * top.length)];
    return {
      companionId: chosen.id,
      companionName: chosen.name,
      text: note.text,
      innerThought: note.thought,
      affectionDelta: 1,
      trustDelta: 1,
      dream: note.priority ? (note.residence === "domain" ? "letter" : "note") : undefined,
    };
  }

  // No fresh authored note: stay quiet rather than send a generic one.
  return null;
}
