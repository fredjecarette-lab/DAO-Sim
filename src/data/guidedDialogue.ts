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
import { COMPANION_TALKS, getCompanionPack } from "./companions";
import type { CompanionTalk } from "../types/companionStory";
import { MAIN_STORY_FLAG_META } from "./mainStory";

export const STORY_FLAG_META: Record<string, { label: string; desc: string }> = {
  ...MAIN_STORY_FLAG_META,
  framed_lin_feng: {
    label: "Framed the 'Chosen One'",
    desc: "You smiled like a saint while framing Lin Feng for sect theft—turning Cloudpeak elders to your side.",
  },
  spared_lin_feng: {
    label: "Merciful Restraint",
    desc: "You defeated Lin Feng fairly without crushing his standing before the outer sect.",
  },
  vowed_orthodox_pillar: {
    label: "Orthodox Pillar Oath",
    desc: "You pledged openly before the Cloudpeak Mountain Gate to uphold righteous Dao order.",
  },
  embraced_fated_villain: {
    label: "Fated Villain Awakening",
    desc: "You accepted that destiny favors the ruthless schemer wearing a saint's halo.",
  },
  conquered_first_realm: {
    label: "Cross-Realm Conqueror",
    desc: "Your Cloudpeak banner has resolved a sovereign conflict beyond Azure Mist Valley.",
  },
  secret_pavilion_pact: {
    label: "Lantern Pavilion Host",
    desc: "You hosted multiple guests together inside the Crimson-Jade Inner Pavilion.",
  },
  crimson_envoy_debt: {
    label: "Envoy's Debt",
    desc: "A mysterious Upper-Realm courier owes your courtyard a silent favor.",
  },
  pill_vault_monopoly: {
    label: "Pill Vault Leverage",
    desc: "You cornered rare spirit herbs during an auction dispute in Qingyun Market.",
  },
  crowned_inner_favorite: {
    label: "Crowned Inner-Court Favorite",
    desc: "You bestowed the Golden Lotus Hairpin upon your favored lady of the Crimson-Jade Pavilion.",
  },
  velvet_court_truce: {
    label: "Velvet Court Accord",
    desc: "You forged a delicate sisterhood pact among your concubines and partners beneath one roof.",
  },
  lantern_festival_sovereign: {
    label: "Lord of the Ten-Thousand Lanterns",
    desc: "You presided over the Cloudpeak Sky-Lantern Festival with your inner court beside you.",
  },
  blood_moon_harvester: {
    label: "Blood-Moon Eclipse Master",
    desc: "You harnessed the crimson eclipse tide to temper your dantian and shield your pavilions.",
  },
  humiliated_young_master: {
    label: "Crusher of Arrogant Suitors",
    desc: "You shattered a rival clan heir who dared send betrothal gifts toward your Cloudpeak maidens.",
  },
  ancient_sword_tomb_heir: {
    label: "Keeper of the Buried Sword Tomb",
    desc: "You unlocked the subterranean sword-mound beneath Cloudpeak's back cliff.",
  },
};

export function getFlagDisplayName(flag: string): string {
  if (STORY_FLAG_META[flag]) return STORY_FLAG_META[flag].label;
  if (flag.endsWith("_confided")) return "Shared Secret";
  if (flag.endsWith("_tempted")) return "Velvet Temptation";
  if (flag.endsWith("_oath")) return "Sworn Bond";
  return flag.replace(/_/g, " ");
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
      reason: `Req ${companion.gender === "male" ? "Brotherhood" : "Affection"} ${req.affection}`,
    };
  }
  if (req.trust !== undefined && companion.trust < req.trust) {
    return { met: false, reason: `Req Trust ${req.trust}` };
  }
  if (req.awe !== undefined && companion.awe < req.awe) {
    return { met: false, reason: `Req Awe ${req.awe}` };
  }
  if (req.renown !== undefined && state.fame.renown < req.renown) {
    return { met: false, reason: `Req Renown ${req.renown}` };
  }
  if (req.dread !== undefined && state.fame.dread < req.dread) {
    return { met: false, reason: `Req Dread ${req.dread}` };
  }
  if (req.influence !== undefined && state.fame.influence < req.influence) {
    return { met: false, reason: `Req Influence ${req.influence}` };
  }
  if (req.realmIndex !== undefined && state.realmIndex < req.realmIndex) {
    return { met: false, reason: `Req Higher Realm` };
  }
  if (req.alignment && req.alignment.length > 0) {
    const align = getAlignmentTypeFromState(state);
    if (!req.alignment.includes(align)) {
      return {
        met: false,
        reason: `Req ${req.alignment.map((a) => (a === "right" ? "Immortal" : a === "villain" ? "Fated Villain" : a === "demon" ? "Demon" : "Neutral")).join("/")} Path`,
      };
    }
  }
  if (req.flag && !state.storyFlags.includes(req.flag)) {
    return { met: false, reason: `Req: ${getFlagDisplayName(req.flag)}` };
  }
  if (req.notFlag && state.storyFlags.includes(req.notFlag)) {
    return { met: false, reason: `Already Chosen` };
  }
  return { met: true };
}

export const ENCOUNTER_DECK: Encounter[] = [
  {
    title: "The Arrogant 'Chosen One'",
    text: "Lin Feng, a loud outer prodigy wearing an ancient ring, demands you surrender your Spirit Plot before the watching Cloudpeak elders.",
    choices: [
      {
        tag: "[Immortal] Humble him in an honorable public spar",
        type: "right",
        r: 12,
        d: 0,
        qi: 30,
        stones: 20,
        fame: 14,
        setFlag: "spared_lin_feng",
        msg: "Your restrained swordsmanship earns thunderous applause across Cloudpeak Sect.",
      },
      {
        tag: "[Fated Villain] Smile warmly & frame him for sect theft",
        type: "demon",
        r: 4,
        d: 14,
        qi: 45,
        stones: 52,
        fame: 8,
        infamy: 12,
        setFlag: "framed_lin_feng",
        msg: "Elders praise your 'forgiving grace' while Lin Feng is dragged away in chains.",
      },
      {
        tag: "[Neutral] Ignore his provocation and claim quiet profit",
        type: "neutral",
        r: 4,
        d: 2,
        qi: 24,
        stones: 16,
        msg: "He shouts at an empty pavilion while you refine Qi undisturbed.",
      },
    ],
  },
  {
    title: "The Fallen Elder's Jade Slip",
    text: "Behind the bamboo ridge above Qingyun Market, a wounded Outer Elder clutches a sealed jade manual stained with demonic frost.",
    choices: [
      {
        tag: "[Immortal] Tend his wounds & escort him safely",
        type: "right",
        r: 10,
        d: 0,
        qi: 26,
        stones: 22,
        fame: 10,
        setFlag: "vowed_orthodox_pillar",
        msg: "The Elder spreads word of your pure filial righteousness throughout Cloudpeak.",
      },
      {
        tag: "[Neutral] Trade a spirit pill for a silent copy",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 42,
        stones: 15,
        fame: 3,
        msg: "A clean transaction. Neither side speaks a word of it afterward.",
      },
      {
        tag: "[Heavenly Demon] Absorb his remnant Qi & bury the trail",
        type: "demon",
        r: 0,
        d: 13,
        qi: 75,
        stones: 38,
        infamy: 12,
        setFlag: "embraced_fated_villain",
        msg: "His sealed Qi dissolves into your dantian while false tracks point toward Crimson Gorge.",
      },
    ],
  },
  {
    title: "Moonlit Spirit Spring",
    text: "Hidden beneath silver mist lies an unguarded spirit pool overflowing with ancient heaven-and-earth aura.",
    choices: [
      {
        tag: "[Immortal] Share the spring with your inner companions",
        type: "right",
        r: 10,
        d: 0,
        qi: 32,
        stones: 14,
        fame: 9,
        msg: "Warm laughter and gratitude ripple across your sect courtyard.",
      },
      {
        tag: "[Neutral] Meditate quietly in the shallow mist",
        type: "neutral",
        r: 2,
        d: 2,
        qi: 58,
        stones: 14,
        msg: "Your meridians gleam softly after an hour of undisturbed stillness.",
      },
      {
        tag: "[Heavenly Demon] Drain the spring's heart-core alone",
        type: "demon",
        r: 0,
        d: 12,
        qi: 92,
        stones: 30,
        infamy: 10,
        msg: "You swallow the spirit core whole, leaving cracked jade stone behind.",
      },
    ],
  },
  {
    title: "The Velvet Auction Conspiracy",
    text: "Two merchant houses bid furiously over a crate of rare spirit herbs while a masked broker catches your eye.",
    choices: [
      {
        tag: "[Immortal] Expose the counterfeit herbs to protect honest buyers",
        type: "right",
        r: 9,
        d: 0,
        qi: 24,
        stones: 28,
        fame: 12,
        msg: "Guilds salute your integrity and gift you a token of pure silver.",
      },
      {
        tag: "[Fated Villain] Buy both houses' debts & seize the crate",
        type: "demon",
        r: 3,
        d: 11,
        qi: 36,
        stones: 65,
        infamy: 8,
        setFlag: "pill_vault_monopoly",
        msg: "With one whispered signature, you walk out owning both the herbs and their vaults.",
      },
      {
        tag: "[Neutral] Quietly broker a truce for a finder's fee",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 28,
        stones: 40,
        fame: 5,
        msg: "Both merchants bow and leave half the commission in your sleeve.",
      },
    ],
  },
  {
    title: "Upper-Realm Courier in Distress",
    text: "A battered astral courier carrying sealed imperial dispatches collapses outside your Mountain Gate.",
    choices: [
      {
        tag: "[Immortal] Heal him and protect the sealed letter unread",
        type: "right",
        r: 11,
        d: 0,
        qi: 28,
        stones: 25,
        fame: 12,
        setFlag: "crimson_envoy_debt",
        msg: "Grateful beyond words, the courier pledges a silent Upper-Realm favor.",
      },
      {
        tag: "[Fated Villain] Memorize the cipher, reseal it, and claim thanks",
        type: "demon",
        r: 4,
        d: 12,
        qi: 38,
        stones: 48,
        infamy: 9,
        setFlag: "crimson_envoy_debt",
        msg: "He thanks you tearfully—never realizing his clan's secrets now sit in your head.",
      },
      {
        tag: "[Neutral] Point him toward the nearest merchant post",
        type: "neutral",
        r: 3,
        d: 1,
        qi: 26,
        stones: 22,
        msg: "You avoid court entanglements and collect a modest travel toll.",
      },
    ],
  },
  {
    title: "Midnight Assassin at the Inner Wall",
    text: "Steel glints across the roof tiles—an infiltrator sent by a jealous clan elder freezes beneath your gaze.",
    choices: [
      {
        tag: "[Immortal] Disarm and hand him cleanly to the Law Pavilion",
        type: "right",
        r: 10,
        d: 0,
        qi: 25,
        stones: 26,
        fame: 11,
        msg: "Order prevails; even strict elders admire your spotless restraint.",
      },
      {
        tag: "[Heavenly Demon] Turn him into a double agent with a Soul Seal",
        type: "demon",
        r: 0,
        d: 14,
        qi: 52,
        stones: 45,
        infamy: 12,
        setFlag: "embraced_fated_villain",
        msg: "By sunrise, the rival elder receives false intelligence straight from your palm.",
      },
      {
        tag: "[Neutral] Confiscate his pouch and toss him down the ridge",
        type: "neutral",
        r: 2,
        d: 4,
        qi: 32,
        stones: 38,
        msg: "A tidy profit for minimal midnight effort.",
      },
    ],
  },
  {
    title: "The Rival Young Master's Betrothal Caravan",
    text: "Young Master Zhao of the Golden-Roc Clan arrives at your Mountain Gate with eight palanquins of silk, demanding that one of Cloudpeak's peerless female disciples be wed to his house.",
    choices: [
      {
        tag: "[Immortal] Duel him before the gate & send him packing in disgrace",
        type: "right",
        r: 12,
        d: 0,
        qi: 42,
        stones: 45,
        fame: 15,
        setFlag: "humiliated_young_master",
        msg: "One flick of your sleeve shattered his ceremonial halberd; every maiden in Cloudpeak cheered your protective stance.",
      },
      {
        tag: "[Fated Villain] Keep all eight palanquins of dowry silk & break his meridians",
        type: "demon",
        r: 2,
        d: 15,
        qi: 55,
        stones: 88,
        infamy: 14,
        setFlag: "humiliated_young_master",
        msg: "You distributed his luxury silks among your own concubines while Zhao crawled back down the mountain.",
      },
      {
        tag: "[Neutral] Charge him an absurd 'Gate Inspection Fee' until he flees",
        type: "neutral",
        r: 4,
        d: 4,
        qi: 30,
        stones: 65,
        msg: "Bankrupted before reaching the inner courtyard, his caravan retreated in humiliation.",
      },
    ],
  },
  {
    title: "Overheated Nine-Dragon Cauldron",
    text: "Thick violet-gold smoke billows from the Alchemy Hall—a batch of Nine-Turn Spirit Pills is resonating with subterranean fire veins and threatening to burst the bronze tripod!",
    choices: [
      {
        tag: "[Immortal] Seal the furnace vents with pure frost-jade Qi",
        type: "right",
        r: 10,
        d: 0,
        qi: 48,
        stones: 32,
        fame: 10,
        msg: "The cauldron chimed like a temple bell, condensing flawless golden elixirs.",
      },
      {
        tag: "[Heavenly Demon] Inhale the volatile pill-fire straight into your dantian",
        type: "demon",
        r: 0,
        d: 13,
        qi: 96,
        stones: 25,
        infamy: 9,
        msg: "Scorching medicinal essence surged violently through your veins, expanding your Qi sea.",
      },
      {
        tag: "[Neutral] Vent the fragrant steam into the Inner Pavilion baths",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 52,
        stones: 44,
        msg: "Your companions enjoyed an afternoon of spirit-infused hot baths (+52 Qi, +44 Stones).",
      },
    ],
  },
  {
    title: "Silk Merchant of the Velvet Caravan",
    text: "A veiled merchant from Jade Harbor unrolls bolts of sheer Moon-Gauze and Phoenix Brocade outside the Crimson-Jade Inner Pavilion, offering first pick to the Sovereign.",
    choices: [
      {
        tag: "[Immortal] Gift matching snow-silk vestments to your entire inner court",
        type: "right",
        r: 11,
        d: 0,
        qi: 38,
        stones: 30,
        fame: 12,
        msg: "Your generosity turned the evening promenade into a breathtaking vision of harmony.",
      },
      {
        tag: "[Fated Villain] Commission sheer midnight-crimson robes for private chamber trysts",
        type: "demon",
        r: 2,
        d: 12,
        qi: 64,
        stones: 48,
        infamy: 8,
        msg: "Whispers and blushes echoed behind the Crimson-Jade curtains all night.",
      },
      {
        tag: "[Neutral] Resell half the rare bolts at Cinnabar Valley for profit",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 28,
        stones: 78,
        msg: "Clean arbitrage padded your sect coffers by 78 Spirit Stones.",
      },
    ],
  },
  {
    title: "The Weeping Spirit-Fox at the Gate",
    text: "A three-tailed silver spirit fox limps through the mountain mist with a barbed hunter's talisman embedded in its shoulder, seeking sanctuary beneath your gate.",
    choices: [
      {
        tag: "[Immortal] Extract the barb & heal its spirit core with pure Qi",
        type: "right",
        r: 13,
        d: 0,
        qi: 54,
        stones: 35,
        fame: 13,
        msg: "The grateful fox left a cache of rare mountain spirit stones at your threshold.",
      },
      {
        tag: "[Heavenly Demon] Bind the fox as a shadow-scout for your intelligence hall",
        type: "demon",
        r: 0,
        d: 13,
        qi: 46,
        stones: 62,
        infamy: 11,
        msg: "With a crimson contract rune on its brow, the fox now spies on rival elders for you.",
      },
      {
        tag: "[Neutral] Let your female companions adopt and pamper it in the garden",
        type: "neutral",
        r: 6,
        d: 2,
        qi: 44,
        stones: 40,
        msg: "Delighted laughter filled the herb terrace as the fox curled in their laps.",
      },
    ],
  },
  {
    title: "Blood-Moon Eclipse Over the Nine Peaks",
    text: "Once everythree years, the moon turns deep cinnabar red above Cloudpeak, awakening dormant Yin-veins and stirring restless ambition in every cultivator's heart.",
    choices: [
      {
        tag: "[Immortal] Erect a Nine-Lotus Purification Array over the sect",
        type: "right",
        r: 14,
        d: 0,
        qi: 62,
        stones: 36,
        fame: 15,
        setFlag: "blood_moon_harvester",
        msg: "Golden lotus light shielded every disciple from heart-demons through the eclipse.",
      },
      {
        tag: "[Heavenly Demon] Drink the crimson moon-tide & dual-cultivate until dawn",
        type: "demon",
        r: 0,
        d: 16,
        qi: 105,
        stones: 55,
        infamy: 14,
        setFlag: "blood_moon_harvester",
        msg: "Beneath blood-red lantern light, your dantian surged with intoxicating abyssal power.",
      },
      {
        tag: "[Neutral] Harvest the eclipse-blooming Blood Orchids along the cliff",
        type: "neutral",
        r: 3,
        d: 5,
        qi: 50,
        stones: 68,
        msg: "Rare midnight blossoms filled your apothecary baskets (+50 Qi, +68 Stones).",
      },
    ],
  },
  {
    title: "Subterranean Sword-Mound Tremor",
    text: "An earthquake splits the ivy behind the Martial Arena, revealing stone steps descending into a forgotten Sword Tomb humming with ancient slaughter-intent.",
    choices: [
      {
        tag: "[Immortal] Pay homage to the fallen sword-saints & inherit their clarity",
        type: "right",
        r: 12,
        d: 0,
        qi: 68,
        stones: 40,
        fame: 14,
        setFlag: "ancient_sword_tomb_heir",
        msg: "Three hundred rusted blades bowed in unison as pure sword-intent entered your meridian.",
      },
      {
        tag: "[Fated Villain] Melt the ancient spirit-blades into raw Starsteel & tribute",
        type: "demon",
        r: 1,
        d: 14,
        qi: 52,
        stones: 95,
        infamy: 12,
        setFlag: "ancient_sword_tomb_heir",
        msg: "Your forge roared all night, turning antique relics into sovereign wealth.",
      },
      {
        tag: "[Neutral] Seal the entrance as a private training ground for your vanguard",
        type: "neutral",
        r: 5,
        d: 4,
        qi: 58,
        stones: 52,
        setFlag: "ancient_sword_tomb_heir",
        msg: "Your party's blade discipline sharpened noticeably within the sealed cavern.",
      },
    ],
  },
  {
    title: "Jealous Whisper in the Inner Corridor",
    text: "Two of your female companions cross paths outside your study bearing late-night trays—one with snow-lotus soup, the other with spiced plum wine—neither willing to yield the doorway.",
    choices: [
      {
        tag: "[Immortal] Invite both inside to share tea and poetry until the rain stops",
        type: "right",
        r: 10,
        d: 0,
        qi: 55,
        stones: 35,
        fame: 8,
        setFlag: "velvet_court_truce",
        msg: "Warm conversation melted their rivalry into sisterly warmth.",
      },
      {
        tag: "[Fated Villain] Pull both through the silk screen and lock the study latch",
        type: "demon",
        r: 2,
        d: 12,
        qi: 88,
        stones: 45,
        infamy: 8,
        msg: "Soft gasps and tangled silk robes turned the rivalry into a breathless midnight memory.",
      },
      {
        tag: "[Neutral] Taste both trays, praise their devotion, and walk them to their pavilions",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 48,
        stones: 50,
        msg: "Each returned to her quarters with a contented smile and a lingering kiss.",
      },
    ],
  },
  {
    title: "Sky-Lantern Festival Over Cloudpeak",
    text: "Thousands of paper lanterns drift upward from the mountain terraces as outer disciples and inner-court beauties gather to write wishes to the heavens.",
    choices: [
      {
        tag: "[Immortal] Inscribe a vow of eternal protection over Cloudpeak & your beloveds",
        type: "right",
        r: 13,
        d: 0,
        qi: 60,
        stones: 42,
        fame: 16,
        setFlag: "lantern_festival_sovereign",
        msg: "Your golden lantern rose highest of all, watched by adoring eyes across the terrace.",
      },
      {
        tag: "[Fated Villain] Write 'The Nine Heavens Belong to Me' in bold vermilion ink",
        type: "demon",
        r: 3,
        d: 14,
        qi: 75,
        stones: 60,
        infamy: 14,
        setFlag: "lantern_festival_sovereign",
        msg: "Your domineering calligraphy made every watching maiden's heart skip a beat.",
      },
      {
        tag: "[Neutral] Slip away from the crowd with your favorite consort to watch from the roof",
        type: "neutral",
        r: 6,
        d: 4,
        qi: 68,
        stones: 45,
        setFlag: "lantern_festival_sovereign",
        msg: "High above the glowing sea of lanterns, she leaned into your embrace until midnight.",
      },
    ],
  },
  {
    title: "Corrupt Tax Envoy from the Imperial Capital",
    text: "An arrogant censor wearing an Imperial Ministry seal demands an 'inspection tribute' of Spirit Stones from your Spirit Vein Pavilion.",
    choices: [
      {
        tag: "[Immortal] Present an immaculate orthodox charter that forces him to bow and apologize",
        type: "right",
        r: 11,
        d: 0,
        qi: 44,
        stones: 48,
        fame: 13,
        msg: "Faced with your spotless renown, the censor paid a fine for disturbing your peak.",
      },
      {
        tag: "[Fated Villain] Wine him, photograph his compromises, and blackmail his entire ministry",
        type: "demon",
        r: 2,
        d: 14,
        qi: 50,
        stones: 96,
        infamy: 12,
        msg: "Not only did he waive the tax—he left his own purse behind with trembling hands.",
      },
      {
        tag: "[Neutral] Show him the Martial Arena vanguard until he politely excuses himself",
        type: "neutral",
        r: 4,
        d: 5,
        qi: 40,
        stones: 58,
        msg: "One look at your armed formations convinced him to tax a softer mountain.",
      },
    ],
  },
  {
    title: "Runaway Heart-Demon in the Scripture Tower",
    text: "An ancient ink-painting on the third floor of the Scripture Tower begins exuding bewitching pink illusion-mist, trapping junior scholars in waking dreams.",
    choices: [
      {
        tag: "[Immortal] Dispel the illusion with a resonant clap of Sword-Heart Qi",
        type: "right",
        r: 12,
        d: 0,
        qi: 56,
        stones: 38,
        fame: 12,
        msg: "The mist shattered like glass; the awakened scholars bowed deeply to your clarity.",
      },
      {
        tag: "[Heavenly Demon] Refine the painting's illusion-spirit into a charm talisman",
        type: "demon",
        r: 0,
        d: 14,
        qi: 82,
        stones: 54,
        infamy: 11,
        msg: "You bound the ancient mirage into your sleeve, deepening your captivating aura.",
      },
      {
        tag: "[Neutral] Lock the painting in the private Inner Pavilion gallery",
        type: "neutral",
        r: 4,
        d: 6,
        qi: 62,
        stones: 46,
        msg: "Moved to your private chambers, its warm dream-aura enhances evening dual cultivation.",
      },
    ],
  },
  {
    title: "Wandering Zither Immortal at Dusk",
    text: "A blind lutist pauses beneath your mountain pine, plucking a seven-stringed melody that makes the ambient Qi of Cloudpeak ripple like golden water.",
    choices: [
      {
        tag: "[Immortal] Offer warm wine & listen in respectful silence until the final note",
        type: "right",
        r: 11,
        d: 0,
        qi: 72,
        stones: 30,
        fame: 11,
        msg: "Touched by your comprehension, the elder left a jade tuning-peg humming with Dao insight.",
      },
      {
        tag: "[Fated Villain] Match his zither with your own domineering Qi-resonance",
        type: "demon",
        r: 3,
        d: 12,
        qi: 84,
        stones: 48,
        infamy: 10,
        msg: "His seventh string snapped before your sovereign pressure; he saluted your覇-Dao in awe.",
      },
      {
        tag: "[Neutral] Pay him to perform a private moonlit concert for your consorts",
        type: "neutral",
        r: 6,
        d: 2,
        qi: 60,
        stones: 42,
        msg: "Music drifted across the lotus pond while your ladies leaned fondly around your couch.",
      },
    ],
  },
  {
    title: "Smuggled Star-Meteor Iron Crate",
    text: "Night-watch disciples intercept a mule train skirting your western cliff, carrying unrefined Star-Meteor Iron hidden beneath sacks of mountain grain.",
    choices: [
      {
        tag: "[Immortal] Purchase the ore at fair price & hire the miners into Cloudpeak",
        type: "right",
        r: 10,
        d: 0,
        qi: 40,
        stones: 52,
        fame: 12,
        msg: "The grateful miners joined your Spirit Vein crew, boosting sect output.",
      },
      {
        tag: "[Heavenly Demon] Seize the contraband as sovereign forfeiture",
        type: "demon",
        r: 0,
        d: 13,
        qi: 48,
        stones: 92,
        infamy: 12,
        msg: "Every ingot went straight into your Celestial Artifact Forge vault.",
      },
      {
        tag: "[Neutral] Tax a thirty-percent transit share and wave them through",
        type: "neutral",
        r: 3,
        d: 3,
        qi: 35,
        stones: 68,
        msg: "Effortless mountain customs revenue (+68 Stones).",
      },
    ],
  },
  {
    title: "Thunder-Jade Bamboo Awakening",
    text: "A lightning bolt strikes the bamboo grove behind your abode, leaving a single stalk of millennia-old Thunder-Jade Bamboo crackling with silver arcs.",
    choices: [
      {
        tag: "[Immortal] Transplant the living stalk beside the Scripture Tower",
        type: "right",
        r: 11,
        d: 0,
        qi: 66,
        stones: 38,
        fame: 11,
        msg: "Its gentle thunder-hum clears drowsiness for every meditating disciple.",
      },
      {
        tag: "[Heavenly Demon] Strip the lightning marrow to temper your own spine",
        type: "demon",
        r: 0,
        d: 14,
        qi: 98,
        stones: 40,
        infamy: 10,
        msg: "Silver arcs danced across your knuckles as your body-refining surged.",
      },
      {
        tag: "[Neutral] Carve the branches into protective hairpins for your inner court",
        type: "neutral",
        r: 6,
        d: 2,
        qi: 54,
        stones: 55,
        msg: "Each consort received a lightning-warded jade hairpin from your hand.",
      },
    ],
  },
  {
    title: "Disgraced Alchemist's Secret Recipe",
    text: "An exiled Cinnabar Valley apothecary begs for asylum at your gate, offering a tattered scroll for 'Heavenly Blossom Dual-Qi Nectar.'",
    choices: [
      {
        tag: "[Immortal] Reform his reckless habits and assign him to the herb terrace",
        type: "right",
        r: 10,
        d: 0,
        qi: 46,
        stones: 44,
        fame: 10,
        msg: "Under strict oversight, his herbal yields doubled within a week.",
      },
      {
        tag: "[Fated Villain] Take the forbidden dual-cultivation nectar scroll for your chambers",
        type: "demon",
        r: 2,
        d: 13,
        qi: 86,
        stones: 58,
        infamy: 9,
        msg: "A single drop of the nectar turned your next pavilion evening into pure wildfire.",
      },
      {
        tag: "[Neutral] Buy the scroll outright and send him safely to Jade Harbor",
        type: "neutral",
        r: 4,
        d: 3,
        qi: 50,
        stones: 52,
        msg: "A discreet acquisition with zero diplomatic friction.",
      },
    ],
  },
  {
    title: "Mirage of the Nine-Heavens Ladder",
    text: "At golden hour, clouds part above Cloudpeak to reveal a shimmering phantom staircase of white jade ascending toward the Immortal Plane.",
    choices: [
      {
        tag: "[Immortal] Lead the entire sect in a synchronized dawn meditation",
        type: "right",
        r: 14,
        d: 0,
        qi: 80,
        stones: 45,
        fame: 16,
        msg: "Immortal bells echoed faintly from the clouds, blessing your sect's foundation.",
      },
      {
        tag: "[Fated Villain] Slash your sword-intent at the phantom gate as a promise of conquest",
        type: "demon",
        r: 2,
        d: 15,
        qi: 94,
        stones: 55,
        infamy: 15,
        msg: "Even the upper-realm mirage trembled before your sovereign ambition.",
      },
      {
        tag: "[Neutral] Condense the falling cloud-dew into liquid Spirit Stones",
        type: "neutral",
        r: 5,
        d: 4,
        qi: 64,
        stones: 76,
        msg: "Crystalline immortal dew filled three jade vats (+64 Qi, +76 Stones).",
      },
    ],
  },
  {
    title: "Midnight Hot-Spring Mist Intrigue",
    text: "Steam rises thick from the Crimson-Jade Pavilion's private hot spring. You hear soft splashes and hushed giggling as several of your consorts bathe together after evening practice.",
    choices: [
      {
        tag: "[Immortal] Leave warm towels and honeyed lotus wine on the stone ledge respectfully",
        type: "right",
        r: 9,
        d: 0,
        qi: 52,
        stones: 36,
        fame: 8,
        msg: "Touched by your thoughtfulness, they invited you to join them for moonlit tea afterward.",
      },
      {
        tag: "[Fated Villain] Part the bamboo curtain with a wicked smile & step into the water",
        type: "demon",
        r: 2,
        d: 12,
        qi: 90,
        stones: 45,
        infamy: 6,
        msg: "Playful shrieks quickly melted into warm embraces amidst the rose-petal steam.",
      },
      {
        tag: "[Neutral] Infuse the spring's spirit-vein array with soothing Yang Qi from outside",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 66,
        stones: 42,
        msg: "The warm spirit current left every maiden glowing and refreshed (+66 Qi).",
      },
    ],
  },
  {
    title: "Challenge from the Hidden Sword Hermit",
    text: "An old vagabond in a straw cloak taps a bamboo stick against your Mountain Gate boulder, asking to test a single move against the Sovereign of Cloudpeak.",
    choices: [
      {
        tag: "[Immortal] Exchange one pure, unembellished palm strike in mutual respect",
        type: "right",
        r: 13,
        d: 0,
        qi: 78,
        stones: 42,
        fame: 15,
        msg: "The hermit laughed heartily and tossed you a manual fragment before vanishing into the mist.",
      },
      {
        tag: "[Heavenly Demon] Unleash your full abyssal domain to force him back three steps",
        type: "demon",
        r: 0,
        d: 15,
        qi: 88,
        stones: 58,
        infamy: 14,
        msg: "His straw hat split in two; he bowed deeply to your terrifying cultivation depth.",
      },
      {
        tag: "[Neutral] Offer him a jar of aged spirit wine instead of fighting",
        type: "neutral",
        r: 6,
        d: 3,
        qi: 64,
        stones: 50,
        msg: "Over shared liquor, he pointed out a hidden spirit-stone seam along the north cliff.",
      },
    ],
  },
  {
    title: "Concubines' Culinary Banquet Bet",
    text: "To settle a friendly wager over who knows your palate best, three ladies of your Inner Pavilion have prepared rival spirit-feast dishes in your dining hall.",
    choices: [
      {
        tag: "[Immortal] Praise each dish's unique heart & crown all three winners with jade pins",
        type: "right",
        r: 10,
        d: 0,
        qi: 62,
        stones: 38,
        fame: 9,
        setFlag: "velvet_court_truce",
        msg: "Radiant smiles lit the banquet table as you feasted like an emperor.",
      },
      {
        tag: "[Fated Villain] Whisper that the true dessert awaits behind the bedchamber curtains",
        type: "demon",
        r: 2,
        d: 11,
        qi: 85,
        stones: 46,
        infamy: 6,
        msg: "Chopsticks clattered softly as crimson blushes swept around the table.",
      },
      {
        tag: "[Neutral] Judge the spirit-energy density of each dish with scholarly precision",
        type: "neutral",
        r: 5,
        d: 3,
        qi: 72,
        stones: 44,
        msg: "The rich culinary Qi nourished your meridians for days (+72 Qi, +44 Stones).",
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
          prompt: "You carry Azure Peak's expectations alone on your shoulders. Sit with me—no titles, no sword stances tonight.",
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
          prompt: "The elders call you a Saintess only so long as you bleed quietly for their pride. How long before you choose yourself—and me?",
          localReply: "*Her gaze narrows sharply, yet she does not draw her sword.* Speak blasphemy like that to anyone else and I'd freeze their tongue... Why do your lies sound truer than their vows?",
          localThought: "He's poison wrapped in silk—yet I'm leaning closer.",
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
          prompt: "A pity about Lin Feng's theft trial, isn't it? Still, Cloudpeak must appear spotless under our watch.",
          localReply: "*She studies your serene smile in silence.* Everyone celebrated your mercy that day... Only I noticed Lin Feng never stood a chance once you stepped onto the stage.",
          localThought: "He plays the hero and the executioner in the same breath.",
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
          label: "Own the rumors of your ruthless reputation",
          prompt: "They whisper I wear a saint's robes over a demon's heart. Tell me—are you afraid to stay in this chamber with me?",
          localReply: "*She steps right up to your chest, lifting her chin defiantly.* Afraid? If you are truly a demon, then try conquering a Saintess right here.",
          localThought: "Heaven help me—I want him to win.",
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
          prompt: "You laugh effortlessly through every banquet, Wan'er. Drop the silk fan—show me the woman beneath the Crimson Moon title.",
          localReply: "*She leans across the low table, tapping your lips with her fan.* Careful, Master~ Peek behind my veil and you'll have to take responsibility for everything you find.",
          localThought: "He actually looked past my smile instead of staring at my sleeves.",
          setFlag: "flag_waner_confided",
          deltas: { affection: 6, trust: 6, awe: 3 },
        },
        {
          id: "wn_schemers_toast",
          tone: "villain",
          label: "Trade blackmail ledgers over spiced wine",
          prompt: "Here—the three elders secretly skimming herb tributes. Decide tonight whether we ruin them slowly or let them beg.",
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
          prompt: "Watching Lin Feng shout his innocence while the elders praised my 'humility'—admit it, you enjoyed the show.",
          localReply: "*She giggles behind her velvet sleeve.* Enjoyed it? Darling, I nearly wrote poetry about his face when the chains snapped shut~",
          localThought: "So shameless, so vicious... completely irresistible.",
          req: { flag: "framed_lin_feng" },
          deltas: { affection: 8, awe: 6, corruption: 6 },
        },
        {
          id: "wn_pavilion_tease",
          tone: "charm",
          label: "Tease her about the multi-guest Pavilion Banquet",
          prompt: "Watching you trade velvet barbs across the wine table was half the evening's entertainment.",
          localReply: "Oh please—you orchestrated every glance in that hall! Don't pretend you didn't love watching us vie for your cup.",
          localThought: "I'm determined to outshine every single rival at his table.",
          req: { flag: "secret_pavilion_pact" },
          deltas: { affection: 6, trust: 4 },
        },
        {
          id: "wn_influence_empire",
          tone: "villain",
          label: "Plan shadow-court control across the provinces",
          prompt: "Our Influence already shapes half the merchant guilds. Together we'll make every sect bow before a sword is even drawn.",
          localReply: "Now you're speaking my favorite prayer. Name the next target, Sovereign.",
          localThought: "With him, I won't just rule shadows—I'll crown the night.",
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
          label: "Gently sow doubt about her brother Lin Feng's temper",
          prompt: "I tried to spare your brother's pride, Lin Yue, yet his reckless temper endangers you most of all. Stay inside my inner courtyard where he cannot drag you down.",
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
          prompt: "Your fingers are trembling again. Come here—rest your head against my chest until the storm passes.",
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
          localReply: "*A slow, sultry smile warms her emerald-silk poise as she rests two fingers below your wrist.* Careful, young Sovereign—an apothecary knows exactly what a racing pulse means.",
          localThought: "One hour beside him melts sixty years of seclusion.",
          setFlag: "flag_shenlian_confided",
          deltas: { affection: 7, trust: 6, awe: 3 },
        },
        {
          id: "sl_taboo_elixir",
          tone: "villain",
          label: "Fund her outlawed Dual-Essence Elixir research",
          prompt: "The orthodox elders banned your master's Dual-Qi formula out of cowardice. Refine it with me in secret—we'll test its warmth ourselves.",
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
          prompt: "Your glaive nearly cleaved my sleeve on the seventh strike, Ruoxi. Drink—no clan politics on these arena steps.",
          localReply: "*She wipes sweat from her collarbone and drinks deeply, grinning fiercely.* Ha! Every other nobleman begs me to hold back so their pride stays intact. You only strike harder!",
          localThought: "Finally, a man whose back is strong enough to stand beside.",
          setFlag: "flag_ruoxi_confided",
          deltas: { affection: 7, trust: 7, awe: 5 },
        },
        {
          id: "rx_pin_blade",
          tone: "intimate",
          label: "Pin her frost glaive & step inside her guard",
          prompt: "You always fight like you're still defending a fallen clan alone. Drop your guard for ten breaths—I've got you.",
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
            ? `*${c.name} lets out a quiet breath, setting his weapon beside the bench.* Few ask without wanting a favor afterward. Sit—let me tell you about the autumn my banner first fell.`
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
        prompt: `I know you hate ${peeve}. Give me your unvarnished judgment on Cloudpeak's readiness—no flattery.`,
        localReply: `*${c.name} grins sharply, clapping a heavy palm to your shoulder.* That's why I follow you. Here's every weak seam in our flank—and how we turn it into a lethal ambush.`,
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
      prompt: `I remembered you favor ${fav}. Leave sect duties at the threshold—tell me what your heart actually seeks beneath Cloudpeak's eaves.`,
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
      localThought: "Beside him, I don't have to wear armor every waking hour.",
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
    `*You hook two fingers beneath ${c.name}'s chin beneath the swaying lantern and claim her lips in a slow, lingering kiss.* *Her fingers curl tightly into your lapel before she parts with a flushed gasp.* "You never play fair when the courtyard grows quiet..."`,
    `*Pinning ${c.name} gently against the carved cedar pillar, your thumb brushes her lower lip before silencing her teasing with a deep kiss.* *${quirk}* "If a patrol walks past right now, my reputation is ruined because of you..."`,
    `*Over a shared cup of ${fav}, you lean across the low table and steal the taste straight from her lips.* *Her eyes flutter shut, leaning into your palm until both of you are breathless.* "Greedy Sovereign... one cup wasn't enough?"`,
    `*Drawing ${c.name} against your chest on the moonlit balcony, you kiss from the corner of her jaw to her parted lips.* *She shivers warmly against your robes.* "Hold me a little tighter—the mountain wind is cold without you."`,
  ];

  const bathReplies = [
    `*Steam rises thick across the spirit spring as ${c.name} sinks beside you, wet silk clinging to her shoulders before sliding loose.* *She rests her flushed cheek against your damp collarbone as your hands trace her waist beneath the warm mineral water, gasps echoing softly before the mist veils you both until midnight...*\n\n(Spring Intimacy — Fade to Black)`,
    `*Inside the private jade bathhouse, ${c.name} pours warm lotus-scented water over your shoulders, her fingers lingering lower down your chest.* *Turning in the water, you pull her straight onto your lap; passionate kisses melt into breathless whispers as the bamboo screen latches shut...*\n\n(Spring Intimacy — Fade to Black)`,
    `*${c.name} teases you from the edge of the steaming pool until you catch her ankle and draw her into your arms.* *Laughter turns to a soft moan against your throat as wet hair tangles across your shoulders and the lantern light dims behind rising mist...*\n\n(Spring Intimacy — Fade to Black)`,
    `*Beneath floating jade-lotus petals, ${c.name} presses her warm back against your chest in the deep spring, letting your hands guide her breathing.* *Soon her composure shatters into hungry kisses as the water ripples wildly around the secluded alcove...*\n\n(Spring Intimacy — Fade to Black)`,
  ];

  const canopyReplies = [
    `*Velvet lotus incense curls through the bedchamber as you untie ${c.name}'s outer sash.* *${quirk}* *She pulls you down by the collar onto the embroidered cushions; lingering kisses trail down her throat as the heavy crimson silk curtains fall shut until golden dawn warms Cloudpeak...*\n\n(Velvet Canopy Night — Fade to Black)`,
    `*With the pavilion lattice locked from within, ${c.name} sits waiting upon your silk divan in loose evening gauze.* *The moment you step close, her arms wind around your neck—soft sighs and tangled silk fill the candlelit dark until morning birdsong wakes the eaves...*\n\n(Velvet Canopy Night — Fade to Black)`,
    `*You lift ${c.name} effortlessly onto the canopy bed, silencing her playful protest with a bruisingly sweet kiss.* *Her fingernails press into your shoulders as dual-cultivation warmth surges between your intertwined silhouettes behind the drawn curtains...*\n\n(Velvet Canopy Night — Fade to Black)`,
    `*Candlelight gilds ${c.name}'s bare shoulders as she whispers your name against your lips, surrendering every ounce of sect pride to your touch.* *The silk canopy sways gently through the small hours of the night, leaving her curled contentedly against your chest at sunrise...*\n\n(Velvet Canopy Night — Fade to Black)`,
  ];

  const options: DialogueOption[] = [
    {
      id: `${c.id}_flirt_tease_${visitCount % 3}`,
      tone: "charm",
      label: "Compliment her figure & tease her composure",
      prompt: `That ${c.title} poise fools the outer disciples, ${c.name}, yet your pulse jumps every time my hand brushes your waist.`,
      localReply: `*${quirk}* *A rosy flush climbs her neck as she shoots you a sidelong glance.* "Only because you have zero respect for personal space, Sovereign... Though I didn't tell you to move your hand, did I?"`,
      localThought: "He knows rearrangements of a single hairpin on me—how am I supposed to resist?",
      deltas: { affection: 6, trust: 2, jealousy: -3 },
    },
    {
      id: `${c.id}_flirt_lap_${visitCount % 3}`,
      tone: "intimate",
      label: "Pull her onto your lap while reviewing sect scrolls",
      prompt: `These province reports are dry. Sit across my lap and pour the ${fav} yourself while I read.`,
      localReply: `*She lets out a startled gasp as your arm locks around her waist, settling onto your lap with warm silk brushing your knees.* "What if an elder knocks?! ...Fine, read your scrolls, but don't blame me if you can't concentrate."`,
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
      localReply: `*Silk rustles softly as she lowers her shoulder sash, trembling as your scorching palms press against her bare skin.* "Ah... your Qi burns so deep... Careful, or I won't be able to suppress my voice..."`,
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
      prompt: `Tonight the entire sect can wait outside. Come behind the crimson canopy with me, ${c.name}—I want every breath of yours until sunrise.`,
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
        ? "Indulge your Crowned Favorite on the Sovereign Divan"
        : `Claim your ${c.formalRank}'s private midnight tribute`,
      prompt: isFav
        ? `You wear my Golden Lotus Hairpin before the entire court, ${c.name}. Now show me in private why you outshine every beauty in the Nine Provinces.`
        : `As my crowned ${c.formalRank}, come claim the Sovereign chamber that belongs to you tonight.`,
      localReply: `*Her eyes blaze with intoxicating pride and devotion as she unpins her hair, letting it cascade over bare shoulders before climbing onto your lap.* "Let the whole inner court listen outside if they dare—tonight, my Sovereign belongs only to me..." *The gold-threaded curtains sweep shut as passionate whispers echo until dawn.*\n\n(Sovereign Chamber — Fade to Black)`,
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
            ? `*${c.name} leans over the railing.* "${c.backstory ?? c.bio} The elders there preach tradition, yet every spirit vein was won in blood."`
            : rot === 1
            ? `*He taps the hilt of his weapon.* "Before Cloudpeak rose, three great clans taxed the border roads dry. Watching our banner break their monopoly still feels unreal, Brother."`
            : `*"Keep an eye on the ancient Secret Groves along the ridge—every beast alpha there guards remnants from the Primordial Immortal War."*`,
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
          ? `*He grins warmly.* "${likedComp.name}'s timing is razor-sharp. Put the two of us at your flank and no realm boss will breach our line!"`
          : `*"Tougher every week! Half of them used to tremble at Qi Condensation beasts—now they march like veterans."*`,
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
        ? "Ask how she enjoys reigning as your Crowned Favorite"
        : favComp
        ? `Ask her honest thoughts on ${favComp.name} being Crowned Favorite`
        : "Hint that you are choosing a Crowned Favorite for the Inner Court",
      prompt: isFav
        ? `Every sister in the Crimson-Jade Pavilion watches the Golden Lotus Hairpin in your hair, ${c.name}. Does the crown suit you?`
        : favComp
        ? `Be honest with me, ${c.name}—does seeing ${favComp.name} wear the Crowned Favorite hairpin stir envy in your breast?`
        : `The Inner Court grows livelier every week. Soon I will crown one lady as my First Favorite.`,
      localReply: isFav
        ? `*${c.name} touches the golden lotus pin in her hair with a radiant, possessive smile.* "Let them stare all they like. Wearing your highest favor by day only makes me hungrier to prove why I keep it every night."`
        : favComp
        ? c.likes.includes(favComp.id)
          ? `*She sighs with a playful pout.* "I adore ${favComp.name} as a sister, truly—yet don't think I won't steal you into my curtains whenever she's busy!"`
          : `*Her eyes flash with delicious competitive fire.* "${favComp.name} carries herself like an empress now, doesn't she? Spend tonight in my pavilion, Sovereign, and we'll see who truly deserves that hairpin."`
        : `*She steps closer, smoothing your lapel with slow deliberate grace.* "Then look no further than the woman standing right in front of you, Master."`,
      localThought: isFav
        ? "I will never surrender my place as his Crowned Favorite."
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
        ? `*She smiles fondly.* "${likedComp.name} and I understand each other well—and truth be told, comparing notes on how to spoil you is half our fun."`
        : rivalComp
        ? `*She arches a brow, then softens.* "For anyone else, I'd never share a courtyard with ${rivalComp.name}. For you... I suppose I can refrain from freezing her teacup."`
        : `*"At first I thought pride would tear this pavilion apart. Yet your gravity holds us all in orbit—even our rivalries feel lively now."*`,
      localThought: "Only a true Sovereign could gather women like us beneath one banner—and keep every heart exclusively his.",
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
          ? `*She gazes out toward the misted peaks.* "${c.backstory ?? c.bio} Back then, I swore I would never belong to any man—until I met you at Cloudpeak."`
          : rot === 1
          ? `*Her fingers trace the jade railing.* "Every noble suitor in my province only saw my ${c.signatureSkill} or my title as ${c.title}. You were the first to look straight into my soul."`
          : `*She leans her head lightly against your shoulder.* "Sometimes I still dream of the old lantern streets in my homeland... Promise me we'll walk them together once all Nine Provinces kneel to you."`,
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
        prompt: `Half the Nine Provinces speaks of Cloudpeak's honor. Walk beside me openly as my trusted ${isMale ? "commander" : "confidante"}.`,
        localReply: isMale
          ? `"Your name commands respect across every frontier camp, Brother. Our blades are steadier under your banner."`
          : `*${companion.name} inclines her head warmly.* "Your reputation shines brighter than most grand elders—I'm proud to stand beside you."`,
        localThought: "His renown opens doors swords alone cannot.",
        req: { renown: 30 },
        deltas: { trust: 7, affection: 6, awe: 4 },
      },
      {
        id: `${companion.id}_rep_dread`,
        tone: "villain",
        label: "Invoke your Fated Villain Dread & authority",
        prompt: `They fear what happens when our shadow falls across their borders. Tell me—does ruthless power thrill you or frighten you?`,
        localReply: isMale
          ? `"Fear keeps treacherous elders in line. Better they tremble before us than stab us in the dark."`
          : `*Her eyes trace your silhouette with breathless fascination.* "Frighten me? No... watching rivals kneel while you smile is intoxicating."`,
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
          ? `"That loudmouthed kid had it coming. Smart move burying him cleanly."`
          : `*She hides a knowing smile.* "The elders still haven't realized you orchestrated that entire spectacle, have they?"`,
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
          ? `"To nine more provinces beneath our boots! Pour another cup!"`
          : `*She raises her porcelain cup with gleaming eyes.* "Then save the finest throne beside yours for tonight, Sovereign."`,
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
            prompt: "Your third strike leaves your ribs open by half an inch. Draw your steel—let's drill until dusk.",
            localReply: "*Sweat and sparks fly before he laughs loudly.* Sharp eyes! Ten breaths against you taught me more than three elders all year.",
            localThought: "His martial foundation runs frighteningly deep.",
            deltas: { awe: 6, trust: 5, affection: 4 },
          },
          {
            id: `${companion.id}_bro_toast`,
            tone: "charm",
            label: "Share spirit wine & swap frontier campaign stories",
            prompt: "Pour another bowl of aged sorghum liquor, Brother. Tell me which rival sect we should humble next.",
            localReply: "*He slams his bowl down with a booming grin.* Ha! Point your spear toward any arrogant citadel—our vanguard will crack their gates before the wine cools!",
            localThought: "No finer Sovereign to march beside in the Nine Provinces.",
            deltas: { affection: 6, trust: 5 },
          },
          {
            id: `${companion.id}_bro_scheme`,
            tone: "villain",
            label: "Order a ruthless covert flank behind enemy lines",
            prompt: "Forget honorable duels. Cut their supply veins at midnight and plant their rival's seal on the ashes.",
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
            prompt: "Your Qi catches near your heart-vein. Sit across from me—palms to palms—and let me smooth your flow.",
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
            localThought: "One kiss right now and I'd forget every sect rule I ever memorized.",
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
        : "Cloudpeak grows livelier every week with you here. Tell me honestly—does our mountain feel like home yet?",
      localReply: companion.staysInDomain
        ? `*She traces the realm seal on her desk.* Knowing your shadow backs my borders makes ruling infinitely sweeter—and makes me look forward to every visit.`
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
        ? `${pronounAct} "Eternal—no heaven or abyss can sever this covenant."`
        : `*A bright flame lights ${companion.name}'s eyes.* "Then let's see how quickly we reach the summit together, Sovereign."`,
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
    desc: "Sultry midnight flower favored by demonesses and schemers.",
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
  if (companion.gender === "male") {
    archetype = "honor_vanguard";
  } else if (
    domainDominated ||
    hallMode === "ordered" ||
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

  const questStage = state?.companionQuests?.[companion.id] ?? 0;
  const maxQuestStages = 5;

  // Compute 0..10 Hearts & Rank I..X from weighted Affection + Trust + Awe
  // Gated by Personal Story Quest progression so hearts must be earned through both talks/gifts AND story quests!
  const weightedBond = Math.round(
    companion.affection * 0.58 + companion.trust * 0.28 + companion.awe * 0.14
  );
  const rawHearts = Math.max(0, Math.min(10, Math.floor(weightedBond / 9.8)));
  const questHeartCap =
    questStage <= 0
      ? 3
      : questStage === 1
      ? 5
      : questStage === 2
      ? 7
      : questStage === 3
      ? 8
      : 10;
  const hearts = state ? Math.min(rawHearts, questHeartCap) : rawHearts;
  const confidantRank = Math.max(1, Math.min(10, hearts === 0 ? 1 : hearts));
  const confidantRoman = ROMAN_NUMERALS[confidantRank] ?? "I";

  // Earned Intimacy Readiness Checks
  const isFemale = companion.gender === "female";
  const flirtUnlocked = hearts >= 3 && companion.trust >= 24 && questStage >= 1;
  const kissUnlocked =
    isFemale &&
    hearts >= 5 &&
    companion.affection >= 48 &&
    companion.trust >= 38 &&
    questStage >= 2;
  const hasSharedFirstKiss =
    (companion.kissCount ?? 0) > 0 ||
    (companion.completedMilestones ?? []).includes("m2");
  const trystUnlocked =
    isFemale &&
    hearts >= 7 &&
    companion.affection >= 68 &&
    companion.trust >= 52 &&
    questStage >= 3 &&
    hasSharedFirstKiss;
  const elevationUnlocked =
    hearts >= 8 &&
    companion.affection >= 76 &&
    companion.trust >= 62 &&
    questStage >= 4;

  let intimacyGateReason = "";
  if (!isFemale) {
    if (questStage < 1) {
      intimacyGateReason = "Complete Personal Quest Ch. I to deepen sworn brotherhood beyond 3♥.";
    } else if (questStage < 2 || hearts < 5) {
      intimacyGateReason = "Reach 5♥ (Brotherhood 48 · Trust 38) & complete Quest Ch. II for Moonlit Blade Spar.";
    } else if (questStage < 4 || hearts < 8) {
      intimacyGateReason = "Reach 8♥ (Brotherhood 76 · Trust 62) & complete Quest Ch. IV to crown as Sworn Brother.";
    } else {
      intimacyGateReason = "Full Sworn Brotherhood unlocked.";
    }
  } else if (!flirtUnlocked) {
    intimacyGateReason =
      questStage < 1
        ? `Complete Personal Quest Ch. I & reach 3♥ (Trust 24+) before romantic flirting.`
        : `Build Trust to 24+ & reach 3♥ through Story Episodes and gifts to unlock flirting.`;
  } else if (!kissUnlocked) {
    intimacyGateReason =
      questStage < 2
        ? `Complete Personal Quest Ch. II & reach 5♥ (Aff 48 · Trust 38) to earn your First Kiss.`
        : `Reach 5♥ (Aff 48 · Trust 38) through deeper talks and gifts to earn your First Kiss.`;
  } else if (!hasSharedFirstKiss) {
    intimacyGateReason = `Share your First Kiss (or Milestone II) before advancing to the bedchamber.`;
  } else if (!trystUnlocked) {
    intimacyGateReason =
      questStage < 3
        ? `Complete Personal Quest Ch. III & reach 7♥ (Aff 68 · Trust 52) to unlock Bedchamber Trysts.`
        : `Reach 7♥ (Aff 68 · Trust 52) to unlock private Bedchamber Trysts.`;
  } else if (!elevationUnlocked) {
    intimacyGateReason =
      questStage < 4
        ? `Complete Personal Quest Ch. IV & reach 8♥ (Aff 76 · Trust 62) to crown as Concubine / Dao Partner.`
        : `Reach 8♥ (Aff 76 · Trust 62) to crown as Imperial Concubine or Dao Partner.`;
  } else {
    intimacyGateReason = "Full Heart & Bedchamber Devotion Earned.";
  }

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
    pacingHint = `Quest Ch. ${questStage}/${maxQuestStages} · Steady Warmth`;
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
      dispositionDesc = `${companion.name} keeps a polite, protective distance. Earn her Trust through sincere talks, Quest Ch. I, and Snow Lotus gifts before rushing romance.`;
    } else if (hearts < 5) {
      dispositionStage = "Thawing Beneath the Frost";
      dispositionDesc = `Your patience and reliability have cracked her icy shell; she listens closely and permits gentle flirting.`;
    } else if (hearts < 7) {
      dispositionStage = "First Thaw & Stolen Kisses";
      dispositionDesc = `After standing beside her through Quest Ch. II, she finally lets you past her guard for quiet, breathless kisses.`;
    } else {
      dispositionStage = "Unshakable Soul-Bound Devotion";
      dispositionDesc = `Once the hardest heart to win, she now loves you with a fierce, exclusive intensity behind closed doors.`;
    }
    pacingHint = guardMelted
      ? `Quest Ch. ${questStage}/${maxQuestStages} · Guard Thawed`
      : `Slow-Burn · Build Trust 36+ & complete Quest Ch. I first`;
  } else if (archetype === "forced_defiant") {
    archetypeLabel = "Reluctant → Won Over";
    arcanaTitle = "Sovereign's Conquest";
    lovedGifts = ["flameberry", "orchid"];
    likedGifts = ["lotusIncense", "ginseng", "qiPill"];
    const wonOver = (companion.awe >= 30 || companion.trust >= 36) && questStage >= 1;
    affMult = wonOver ? 1.1 : 0.85;
    aweMult = 1.1;
    trustMult = 1.0;
    if (hearts < 3) {
      dispositionStage = "Bound by Decree · Testing Your Worth";
      dispositionDesc = `${companion.name} bows out of necessity rather than affection. Prove your Sovereign greatness and help her settle in (Quest Ch. I) to win her respect.`;
    } else if (hearts < 5) {
      dispositionStage = "Reluctant Admiration";
      dispositionDesc = `She tried to resent your authority, yet watching you restore Cloudpeak and honor her pride has left her secretly fascinated.`;
    } else if (hearts < 7) {
      dispositionStage = "Pride Melted into Passion";
      dispositionDesc = `Having proven yourself through her personal quests, her defiance has turned into breathless romantic tension.`;
    } else {
      dispositionStage = "Fiercely Loyal Imperial Consort";
      dispositionDesc = `What began as reluctant submission is now unbreakable devotion; she takes pride in belonging to you.`;
    }
    pacingHint = wonOver
      ? `Quest Ch. ${questStage}/${maxQuestStages} · Pride Won Over`
      : `Prideful · Build Awe 30+, Trust 36+ & Quest Ch. I`;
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
      dispositionDesc = `After you backed her schemes in Quest Ch. II, the temptress who meant to toy with you now craves your kiss.`;
    } else {
      dispositionStage = "Devoted Queen of Your Shadow Court";
      dispositionDesc = `Every scheme she weaves and every whisper in the dark belongs exclusively to you.`;
    }
    pacingHint = `Quest Ch. ${questStage}/${maxQuestStages} · Wit & Ambition`;
  } else {
    archetypeLabel = "Sworn Martial Vanguard";
    arcanaTitle = "Sworn Dragon Oath";
    lovedGifts = ["ginseng", "qiPill"];
    likedGifts = ["flameberry", "grass"];
    affMult = 1.0;
    trustMult = 1.05;
    if (hearts < 3) {
      dispositionStage = "Measuring Your Banner";
      dispositionDesc = `${companion.name} respects action over titles—spar, drink, and equip the halls to earn his brotherhood.`;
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
    pacingHint = `Quest Ch. ${questStage}/${maxQuestStages} · Martial Brotherhood`;
  }

  const lovedGiftNames = lovedGifts.map(
    (k) => COMPANION_GIFT_CATALOG.find((g) => g.key === k)?.shortName ?? k
  );

  const activePerks = [
    {
      rank: 2,
      label: "Karma Tier II · Spirit Tea Resonance (+15% Gift Bond)",
      unlocked: confidantRank >= 2,
    },
    {
      rank: 3,
      label:
        companion.gender === "male"
          ? "Karma Tier III · Courtyard Comradeship (Req Quest Ch. I)"
          : "Karma Tier III · Romantic Flirting & Hand-Holding (Req Quest Ch. I)",
      unlocked: flirtUnlocked,
    },
    {
      rank: 5,
      label:
        companion.gender === "male"
          ? "Karma Tier V · Moonlit Blade Spar (Req Quest Ch. II)"
          : "Karma Tier V · Earned First Kiss (Req 5♥ & Quest Ch. II)",
      unlocked: companion.gender === "male" ? hearts >= 5 && questStage >= 2 : kissUnlocked,
    },
    {
      rank: 7,
      label:
        companion.gender === "male"
          ? "Karma Tier VII · Blood-Wine Vanguard Pact (Req Quest Ch. III)"
          : "Karma Tier VII · Crimson Bedchamber Trysts (Req 7♥ & Quest Ch. III)",
      unlocked: companion.gender === "male" ? hearts >= 7 && questStage >= 3 : trystUnlocked,
    },
    {
      rank: 8,
      label:
        companion.gender === "male"
          ? "Karma Tier VIII · Sworn Brother / Marshal Crown (Req Quest Ch. IV)"
          : "Karma Tier VIII · Concubine / Dao Partner Crown (Req 8♥ & Quest Ch. IV)",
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
      replyText = `*${companion.name}'s guarded posture falters as she takes the ${item.name}, her eyes widening in genuine surprise.* "You... remembered that I treasure ${item.shortName}? I thought a Sovereign only knew how to issue decrees... Thank you."`;
      innerThought = "How am I supposed to keep my guard up when he treats me this thoughtfully?";
    } else if (profile.archetype === "hesitant_aloof") {
      replyText = `*${companion.name} cradles the ${item.name} carefully in both hands, the frost in her gaze melting into soft warmth.* *${quirk}* "A ${item.shortName}... You went out of your way to find my favorite. I will treasure it."`;
      innerThought = "He pays closer attention to my heart than anyone ever has.";
    } else if (companion.gender === "male") {
      replyText = `*${companion.name}'s eyes light up as he catches the ${item.name}.* "Ha! ${item.name}! You know my tastes better than my own kin, Brother!"`;
      innerThought = "Following a Sovereign this generous makes every battle worth fighting.";
    } else {
      replyText = `*${companion.name} gasps softly as you press the ${item.name} into her palm.* *${quirk}* "My favorite ${item.shortName}! You always know how to warm my heart, Sovereign..."`;
      innerThought = "Every thoughtful gift from his hand draws me closer to him.";
    }
  } else if (isLiked) {
    replyText = `*${companion.name} accepts the ${item.name} with a pleased smile.* "This ${item.shortName} carries rich spirit energy. Thank you for thinking of me today."`;
    innerThought = "His steady kindness is impossible to ignore.";
  } else {
    replyText = `*${companion.name} nods in appreciation as she receives the ${item.name}.* "A thoughtful token for my cultivation—thank you, Sovereign."`;
    innerThought = "Even a small gesture from him warms the day.";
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
  stages: [StoryEpisodeStage, StoryEpisodeStage, StoryEpisodeStage];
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
  const isMale = companion.gender === "male";
  const fav = companion.favoriteThings?.[0] ?? "spirit tea";
  const peeve = companion.petPeeves?.[0] ?? "arrogant elders";
  const quirk =
    companion.spicyQuirk ??
    (isMale
      ? "He rests a hand on his weapon hilt with steady loyalty."
      : "Her composure wavers slightly whenever you step within arm's reach.");
  const profile = getCompanionCourtingProfile(companion, state);
  const bondQuest = getCompanionBondQuest(companion, state);
  const activeQuestStep = bondQuest.steps[profile.questStage] ?? null;

  // Check Hall assignment
  const assignedHallEntry = Object.entries(state.buildingMasters ?? {}).find(
    ([, m]) => m?.companionId === companion.id
  );
  const assignedHallId = assignedHallEntry?.[0];
  const assignedHallMode = assignedHallEntry?.[1]?.mode;
  const hallNames: Record<string, string> = {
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
  const assignedHallName = assignedHallId ? hallNames[assignedHallId] ?? assignedHallId : null;

  // Resolve named ally & rival in the courtyard
  const allyComp = state.companions.find((c) => companion.likes.includes(c.id));
  const rivalComp = state.companions.find((c) => companion.dislikes.includes(c.id));
  const allyName = allyComp?.name ?? "Lin Yue";
  const rivalName = rivalComp?.name ?? "Ye Wan'er";

  // Build adaptive library of 3-Part Scripted Story Episodes
  const episodes: StoryEpisodeDef[] = [
    // EPISODE 1: Arrival & First Footing at Ruined Cloudpeak
    {
      id: "ep_arrival",
      title: `Chapter of Arrival · Footsteps in Ruined Cloudpeak`,
      conclusionSummary: `You and ${companion.name} finished discussing ${isMale ? "his" : "her"} arrival at Cloudpeak and how ${isMale ? "he" : "she"} is settling into the restored quarters.`,
      stages: [
        {
          narrative: `Part 1 of 3 (Opening) — ${companion.name} pauses beside the moss-covered pillars of Cloudpeak Courtyard, looking out over the misted valley where she first arrived (${companion.bio}). ${quirk}`,
          options: [
            {
              id: `${companion.id}_ep1_s1_noble`,
              tone: "noble",
              label: `Ask how ${isMale ? "he" : "she"} is settling into ${isMale ? "his" : "her"} new quarters`,
              prompt: `Cloudpeak was little more than ruined stone when I reclaimed it, ${companion.name}. Are your new quarters warm enough against the mountain mist?`,
              localReply: `*${companion.name} turns toward you, ${profile.archetype === "forced_defiant" ? "her proud gaze softening by a fraction" : "a quiet warmth entering her eyes"}.* "The roof holds the rain and the spirit vein hums beneath the floorboards. Honestly... it is calmer here than anywhere I've lived before."`,
              localThought: "He has an entire sect to rebuild, yet he checks on my room first.",
              deltas: { affection: 2, trust: 2 },
            },
            {
              id: `${companion.id}_ep1_s1_charm`,
              tone: "charm",
              label: `Pour warm ${fav} to welcome ${isMale ? "him" : "her"} properly`,
              prompt: `I remembered you had a fondness for ${fav}. Sit with me on the veranda and tell me what brought you to my mountain gate.`,
              localReply: `*${companion.name} accepts the cup, surprised you noticed ${isMale ? "his" : "her"} taste for ${fav}.* *${quirk}* "You observe people far too closely, Sovereign... Few leaders bother learning what their followers actually enjoy."`,
              localThought: "Just one cup of tea with him makes the whole courtyard feel warmer.",
              deltas: { affection: 2, trust: 1, awe: 1 },
            },
            {
              id: `${companion.id}_ep1_s1_villain`,
              tone: "villain",
              label: `Speak of your past-life Sovereign vision for this ruined sect`,
              prompt: `Outsiders see collapsed walls, ${companion.name}. I see the throne that will soon overshadow all Nine Provinces—and I chose you to help me raise it.`,
              localReply: `*${companion.name} studies your unwavering posture.* "When you speak like that, it's impossible to believe you're merely a mortal cultivator. Let's see how high your banner rises."`,
              localThought: "His ambition carries the weight of an ancient immortal.",
              deltas: { awe: 2, affection: 1, trust: 1 },
            },
          ],
        },
        {
          narrative: `Part 2 of 3 (Deepening) — Warming ${isMale ? "his" : "her"} fingers over the cup of ${fav}, ${companion.name} reflects on what ${isMale ? "he" : "she"} left behind before walking through Cloudpeak's gate (${companion.backstory ?? companion.bio}).`,
          options: [
            {
              id: `${companion.id}_ep1_s2_noble`,
              tone: "noble",
              label: `Promise that ${peeve} will never trouble ${isMale ? "him" : "her"} under your roof`,
              prompt: `I know you despise ${peeve}. Whatever grievances chased you in the outside world stop at my Mountain Gate.`,
              localReply: `*${companion.name} exhales a long breath ${isMale ? "and nods firmly" : "as her shoulders relax"}.* "In the orthodox clans, everyone promises sanctuary while counting your price. Hearing it from you... I actually believe it."`,
              localThought: "For the first time in years, I don't have to sleep with one hand on my blade.",
              deltas: { trust: 2, affection: 2 },
            },
            {
              id: `${companion.id}_ep1_s2_charm`,
              tone: "charm",
              label: `Tease ${isMale ? "him" : "her"} about ${isMale ? "his" : "her"} first impression of you`,
              prompt: `Be honest, ${companion.name}—when you first saw me standing in these ruins, did you think I was mad for reclaiming a dead sect?`,
              localReply: `*A faint smile tugs at ${companion.name}'s lips.* "Mad? No... dangerous, perhaps. Nobody wears a smile that calm in a ruined courtyard unless they hold a trump card."`,
              localThought: "The more we talk, the harder it is to look away from him.",
              deltas: { affection: 2, trust: 1, jealousy: -2 },
            },
            {
              id: `${companion.id}_ep1_s2_villain`,
              tone: "villain",
              label: `Remind ${isMale ? "him" : "her"} that your enemies will soon regret crossing you both`,
              prompt: `Those who wronged you before you came to Cloudpeak are already on my ledger. When we march out, we settle every debt with interest.`,
              localReply: `*${companion.name}'s eyes glint in the lantern light.* "Careful, Sovereign—make promises like that and you'll never get rid of me."`,
              localThought: "A man who avenges his own without hesitation... my kind of leader.",
              deltas: { awe: 2, affection: 2, demon: 1 },
            },
          ],
        },
        {
          narrative: `Part 3 of 3 (Resolution) — Evening bells echo softly across the valley as the conversation reaches its quiet close. ${companion.name} lingers at the steps, waiting for your parting word.`,
          options: [
            {
              id: `${companion.id}_ep1_s3_noble`,
              tone: "noble",
              label: `Walk ${isMale ? "him" : "her"} back to ${isMale ? "his" : "her"} courtyard by lantern light`,
              prompt: `The mountain steps are slick with night mist. Let me walk you back to your quarters before I return to my meditation.`,
              localReply: `*Walking side by side beneath the eaves, ${companion.name} pauses at ${isMale ? "his" : "her"} threshold and looks back warmly.* "Thank you for tonight, Sovereign. Come visit me again tomorrow."`,
              localThought: "I'm already looking forward to our next talk.",
              deltas: { affection: 2, trust: 2, righteous: 1 },
            },
            {
              id: `${companion.id}_ep1_s3_charm`,
              tone: "charm",
              label: `Ask ${isMale ? "him" : "her"} to save tomorrow's ${fav} for the two of you`,
              prompt: `Next time you brew ${fav}, don't drink it alone—save a cup for me, ${companion.name}.`,
              localReply: `*${quirk}* "A cup will be waiting whenever your footsteps cross my threshold."`,
              localThought: "Tomorrow can't come soon enough.",
              deltas: { affection: 2, trust: 1, jealousy: -2 },
            },
          ],
        },
      ],
    },

    // EPISODE 2: Duty in the Restored Halls
    {
      id: "ep_hall_duty",
      title: assignedHallName
        ? `Stewardship of the ${assignedHallName}`
        : `Restoring Cloudpeak's Ancient Halls`,
      conclusionSummary: `You reviewed sect restoration work and ${companion.name}'s role in rebuilding Cloudpeak's halls.`,
      stages: [
        {
          narrative: assignedHallName
            ? `Part 1 of 3 (Opening) — Inside the newly restored ${assignedHallName}, ${companion.name} (${assignedHallMode === "ordered" ? "appointed by your Sovereign Decree" : "serving at your personal request"}) inspects the glowing formation lines as you enter.`
            : `Part 1 of 3 (Opening) — ${companion.name} stands beside the Sect Map table, studying the blueprints for Cloudpeak's ten ancient halls and waiting to hear where ${isMale ? "his" : "her"} talents are needed most.`,
          options: [
            {
              id: `${companion.id}_ep2_s1_noble`,
              tone: "noble",
              label: assignedHallName
                ? `Praise ${isMale ? "his" : "her"} tireless work in the ${assignedHallName}`
                : `Ask how ${isMale ? "his" : "her"} ${companion.sectRole} skills can best serve the sect`,
              prompt: assignedHallName
                ? `The ancient arrays of the ${assignedHallName} haven't hummed this cleanly in centuries. Your stewardship is bringing Cloudpeak back to life, ${companion.name}.`
                : `As ${companion.sectRole}, your eye for detail is sharper than mine. Which of our ruined halls should we prioritize next?`,
              localReply: `*${companion.name} straightens with unmistakable pride.* "A ruined sect doesn't come back through stones alone—it needs people who care about every beam and rune. I won't let your trust go to waste."`,
              localThought: "He treats my work as the backbone of his sect.",
              deltas: { trust: 2, affection: 2 },
            },
            {
              id: `${companion.id}_ep2_s1_charm`,
              tone: "charm",
              label: `Bring ${fav} so ${isMale ? "he" : "she"} doesn't overwork`,
              prompt: `You've been reviewing sect ledgers and formations since dawn. Set the scroll down for ten breaths and share this ${fav} with me.`,
              localReply: `*${quirk}* "Bribed with ${fav} by the Sovereign himself? ...Fine, I suppose the formations won't collapse if I sit with you for a while."`,
              localThought: "He notices even when I skip rest to work for him.",
              deltas: { affection: 2, trust: 1, jealousy: -2 },
            },
            {
              id: `${companion.id}_ep2_s1_villain`,
              tone: "villain",
              label: `Remind ${isMale ? "him" : "her"} that every restored hall fuels your conquest`,
              prompt: `Every pill, blade, and spirit stone these halls produce brings us one step closer to making the great clans kneel.`,
              localReply: `*${companion.name} nods slowly, a spark of awe in ${isMale ? "his" : "her"} eyes.* "Then I'll make sure our output doubles before the next moon."`,
              localThought: "His drive is relentless—and contagious.",
              deltas: { awe: 2, trust: 1, affection: 1 },
            },
          ],
        },
        {
          narrative: `Part 2 of 3 (Deepening) — A minor dispute over spirit stone allocations surfaces on the work ledger, testing how you and ${companion.name} handle sect discipline together.`,
          options: [
            {
              id: `${companion.id}_ep2_s2_noble`,
              tone: "noble",
              label: `Back ${companion.name}'s judgment openly before the outer disciples`,
              prompt: `Tell the outer stewards that any word from ${companion.name} carries the exact weight of my own seal.`,
              localReply: `*${companion.name}'s eyes widen slightly before warming with deep gratitude.* "With your seal behind me, not a single steward will dare slack off again."`,
              localThought: "Being trusted this completely makes me want to give him everything I have.",
              deltas: { trust: 2, affection: 2, awe: 1 },
            },
            {
              id: `${companion.id}_ep2_s2_villain`,
              tone: "villain",
              label: `Cut off the complainers' rations to set an iron example`,
              prompt: `Anyone who questions how ${companion.name} runs this hall can spend three nights mining cold iron on half rations.`,
              localReply: `*${companion.name} lets out a quiet laugh.* "Harsh—yet undeniably effective. Nobody crosses your favored steward twice."`,
              localThought: "He protects my authority even more fiercely than I do.",
              deltas: { awe: 2, affection: 2, demon: 1 },
            },
          ],
        },
        {
          narrative: `Part 3 of 3 (Resolution) — With the hall's work settled for the evening, ${companion.name} locks the ledger cabinet and turns back to you beneath the lantern glow.`,
          options: [
            {
              id: `${companion.id}_ep2_s3_noble`,
              tone: "noble",
              label: `Thank ${isMale ? "him" : "her"} for being an indispensable pillar of Cloudpeak`,
              prompt: `Rebuilding Cloudpeak from ruins would be a lonely road without you beside me, ${companion.name}. Rest well tonight.`,
              localReply: `*${companion.name} offers a sincere, lingering smile.* "You're never walking that road alone while I'm here, Sovereign."`,
              localThought: "Every day we build this place together, our bond grows deeper.",
              deltas: { affection: 2, trust: 2 },
            },
            {
              id: `${companion.id}_ep2_s3_charm`,
              tone: "charm",
              label: `Brush dust from ${isMale ? "his" : "her"} sleeve before parting`,
              prompt: `*You step close and brush a speck of stone dust from ${companion.name}'s collar.* Next time, leave the heavy lifting to the juniors.`,
              localReply: `*${companion.name} freezes for a heartbeat as your fingers brush ${isMale ? "his" : "her"} collar.* *${quirk}* "I... I'll remember that, Sovereign."`,
              localThought: "My pulse is still racing from how close he stood.",
              deltas: { affection: 2, trust: 1, jealousy: -2 },
            },
          ],
        },
      ],
    },

    // EPISODE 3: Courtyard Bonds & Rivals
    {
      id: "ep_courtyard_rivals",
      title: `Courtyard Life · Between ${allyName} & ${rivalName}`,
      conclusionSummary: `You and ${companion.name} talked through ${isMale ? "his" : "her"} friendship with ${allyName} and friction with ${rivalName} inside the living sect.`,
      stages: [
        {
          narrative: `Part 1 of 3 (Opening) — As you cross the inner terrace, you find ${companion.name} finishing a conversation with ${allyName} while casting an exasperated glance toward ${rivalName}'s pavilion across the pond.`,
          options: [
            {
              id: `${companion.id}_ep3_s1_noble`,
              tone: "noble",
              label: `Ask what ${companion.name} and ${allyName} were discussing`,
              prompt: `It brings me peace seeing you and ${allyName} getting along so well. What were the two of you plotting over tea?`,
              localReply: `*${companion.name}'s expression softens immediately.* "${allyName} and I were just comparing notes on the courtyard arrays. At least someone in this sect has sensible manners—unlike ${rivalName}."`,
              localThought: "He pays attention to who I get along with in the courtyard.",
              deltas: { trust: 2, affection: 1 },
            },
            {
              id: `${companion.id}_ep3_s1_charm`,
              tone: "charm",
              label: `Tease ${companion.name} about ${rivalName} getting under ${isMale ? "his" : "her"} skin`,
              prompt: `You've been glaring toward ${rivalName}'s eaves for five minutes, ${companion.name}. Did ${rivalName} steal your favorite ${fav} again?`,
              localReply: `*${companion.name} huffs softly, cheeks coloring.* "It's not about the ${fav}! ${rivalName} just knows how to test my patience whenever you aren't looking..."`,
              localThought: "Why does he look so amused when I'm complaining to him?",
              deltas: { affection: 2, trust: 1, jealousy: -2 },
            },
          ],
        },
        {
          narrative: `Part 2 of 3 (Deepening) — ${companion.name} walks beside you along the lotus bridge, opening up about how different life in a bustling sect feels compared to wandering alone.`,
          options: [
            {
              id: `${companion.id}_ep3_s2_noble`,
              tone: "noble",
              label: `Assure ${companion.name} that ${isMale ? "his" : "her"} place beside you is irreplaceable`,
              prompt: `No matter how many talented cultivators join Cloudpeak—whether ${allyName} or ${rivalName}—none of them could ever replace what you mean to me.`,
              localReply: `*${companion.name} stops on the bridge, looking up at you with quiet intensity.* *${quirk}* "Do you mean that? ...Keep saying things like that and I won't care who else walks these halls."`,
              localThought: "Hearing him say I'm irreplaceable melts every bit of doubt in my chest.",
              deltas: { affection: 2, trust: 2, jealousy: -4 },
            },
            {
              id: `${companion.id}_ep3_s2_villain`,
              tone: "villain",
              label: `Tell ${isMale ? "him" : "her"} a little rivalry keeps the inner court sharp`,
              prompt: `Let ${rivalName} compete with you, ${companion.name}. Iron sharpens iron—and I enjoy watching you prove why you stand first.`,
              localReply: `*A competitive fire lights in ${companion.name}'s eyes.* "Fine! Watch closely then, Sovereign—I have no intention of losing to ${rivalName} in combat or in your eyes."`,
              localThought: "I'll outshine every rival in this courtyard for him.",
              deltas: { awe: 2, affection: 2, jealousy: 1 },
            },
          ],
        },
        {
          narrative: `Part 3 of 3 (Resolution) — Lanterns begin reflecting across the lotus pond as the courtyard settles into evening calm.`,
          options: [
            {
              id: `${companion.id}_ep3_s3_noble`,
              tone: "noble",
              label: `Invite ${companion.name} and ${allyName} for courtyard tea tomorrow`,
              prompt: `Tomorrow evening, let's have ${fav} prepared on the main terrace with ${allyName}. Tonight, rest your mind.`,
              localReply: `*${companion.name} smiles warmly as ${isMale ? "he clasps your wrist" : "her fingers brush your sleeve"}.* "I'd like that very much, Sovereign. Goodnight."`,
              localThought: "This sect truly feels like a living family around him.",
              deltas: { trust: 2, affection: 2 },
            },
            {
              id: `${companion.id}_ep3_s3_charm`,
              tone: "charm",
              label: `Whisper that tonight your attention belongs only to ${isMale ? "him" : "her"}`,
              prompt: `Forget ${rivalName} and the rest of the courtyard for tonight. Right now, I'm only looking at you.`,
              localReply: `*${companion.name}'s breath catches softly beneath the lantern light.* *${quirk}* "Unfair... how am I supposed to argue when you look at me like that?"`,
              localThought: "One look from him and the whole world disappears.",
              deltas: { affection: 2, trust: 1, jealousy: -3 },
            },
          ],
        },
      ],
    },

    // EPISODE 4: Personal Quest & Shadows of the Past
    {
      id: "ep_personal_quest",
      title: activeQuestStep
        ? `Personal Saga · ${activeQuestStep.title}`
        : `Personal Saga · Reflections on a Shared Path`,
      conclusionSummary: activeQuestStep
        ? `You discussed ${companion.name}'s active personal quest (${activeQuestStep.title}) and promised to help ${isMale ? "him" : "her"} fulfill it.`
        : `You reflected with ${companion.name} on all five chapters of ${isMale ? "his" : "her"} completed personal saga.`,
      stages: [
        {
          narrative: activeQuestStep
            ? `Part 1 of 3 (Opening) — ${companion.name} seems lost in thought over an old matter (${activeQuestStep.storyPrompt}). When you approach, ${isMale ? "he" : "she"} hesitates before speaking.`
            : `Part 1 of 3 (Opening) — Having resolved every shadow from ${isMale ? "his" : "her"} past with your help, ${companion.name} gazes out from the high pavilion with serene confidence.`,
          options: [
            {
              id: `${companion.id}_ep4_s1_noble`,
              tone: "noble",
              label: activeQuestStep
                ? `Ask ${companion.name} to share the burden of "${activeQuestStep.title}"`
                : `Reflect on how far the two of you have come since ${isMale ? "his" : "her"} arrival`,
              prompt: activeQuestStep
                ? `You've been carrying this quietly on your own, ${companion.name}. Tell me what you need for "${activeQuestStep.title}"—we'll handle it together.`
                : `Look at you now, ${companion.name}. Every shadow that once weighed on your heart is gone.`,
              localReply: activeQuestStep
                ? `*${companion.name} looks up at you with quiet relief.* "I didn't want to trouble you while you were busy restoring the sect... Knowing you're willing to help me with this means more than you know."`
                : `*${companion.name} smiles with deep emotion.* "Because you stood beside me through every chapter, Sovereign."`,
              localThought: "Whenever I'm troubled, he is the first to notice.",
              deltas: { trust: 2, affection: 2 },
            },
            {
              id: `${companion.id}_ep4_s1_charm`,
              tone: "charm",
              label: `Remind ${isMale ? "him" : "her"} that your shoulders are broad enough for both of you`,
              prompt: `What kind of Patriarch would I be if I let my favorite ${companion.title} worry alone in the dark?`,
              localReply: `*${quirk}* "Always so confident... Yet whenever you say it, I find myself believing everything will work out."`,
              localThought: "Leaning on him feels dangerously addictive.",
              deltas: { affection: 2, trust: 1, awe: 1 },
            },
          ],
        },
        {
          narrative: `Part 2 of 3 (Deepening) — ${companion.name} speaks more candidly about ${isMale ? "his" : "her"} deepest fears and hopes (${companion.backstory ?? companion.bio}).`,
          options: [
            {
              id: `${companion.id}_ep4_s2_noble`,
              tone: "noble",
              label: `Listen without interrupting & clasp ${isMale ? "his" : "her"} hand in support`,
              prompt: `*You listen in quiet understanding and rest a steady hand over ${companion.name}'s.* Take all the time you need. I'm right here.`,
              localReply: `*${companion.name} does not pull ${isMale ? "his" : "her"} hand away, fingers tightening slightly around yours.* "I never told anyone in my old clan about this... Thank you for listening without judging me."`,
              localThought: "His warmth reaches places in my heart I thought were locked forever.",
              deltas: { trust: 2, affection: 2 },
            },
            {
              id: `${companion.id}_ep4_s2_villain`,
              tone: "villain",
              label: `Swear that anyone who hurt ${isMale ? "him" : "her"} in the past will answer to you`,
              prompt: `Your past is under my protection now. Whoever thinks they still hold leverage over you will learn what a Sovereign's wrath looks like.`,
              localReply: `*A fierce tremor runs through ${companion.name}'s gaze.* "With you behind me, I'm not afraid of any ghost from my past."`,
              localThought: "No one has ever stood up for me this fiercely.",
              deltas: { awe: 2, affection: 2 },
            },
          ],
        },
        {
          narrative: `Part 3 of 3 (Resolution) — The heavy mood lifts, replaced by a quiet, hard-earned closeness between the two of you.`,
          options: [
            {
              id: `${companion.id}_ep4_s3_noble`,
              tone: "noble",
              label: activeQuestStep
                ? `Pledge to gather what is needed for "${activeQuestStep.title}" soon`
                : `Share a quiet toast to your unbreakable bond`,
              prompt: activeQuestStep
                ? `Leave the preparations to me, ${companion.name}. Soon we'll put this matter to rest for good.`
                : `To every trial we've overcome—and the long road ahead of us.`,
              localReply: `*${companion.name} nods with shining eyes.* "I'll be waiting for your word, Sovereign."`,
              localThought: "Step by step, he's earning every piece of my trust.",
              deltas: { trust: 2, affection: 2 },
            },
          ],
        },
      ],
    },
  ];

  // EPISODE 5: Unlocked once Flirting is earned (3+ Hearts & Quest Ch. I complete)
  if (profile.flirtUnlocked && !isMale) {
    episodes.push({
      id: "ep_first_flirt",
      title: `Moonlit Veranda · Lingering Glances (${profile.hearts}♥)`,
      conclusionSummary: `You and ${companion.name} shared a tender evening of unspoken romantic tension on the moonlit veranda.`,
      stages: [
        {
          narrative: `Part 1 of 3 (Opening) — Having helped ${companion.name} through her arrival and earned her trust, the air between you feels different tonight. She lingers by the moonlit railing with ${fav}, her gaze softening as you step close.`,
          options: [
            {
              id: `${companion.id}_ep5_s1_charm`,
              tone: "charm",
              label: `Stand close beside her at the railing & compliment her in the moonlight`,
              prompt: `The mountain moon is bright tonight, ${companion.name}—though it still pales beside you in evening silk.`,
              localReply: `*A rosy flush climbs ${companion.name}'s neck as she glances sideways at you.* *${quirk}* "Flattery like that didn't work on me when I first arrived... Why does it make my heart race now?"`,
              localThought: "Because he's proven with actions—not just words—how much he cares for me.",
              deltas: { affection: 2, trust: 1, jealousy: -2 },
            },
            {
              id: `${companion.id}_ep5_s1_noble`,
              tone: "noble",
              label: `Drape your outer cloak across her shoulders against the night breeze`,
              prompt: `Your hands are cool from the night mist. Wear my cloak while we talk.`,
              localReply: `*${companion.name} pulls your warm cloak closer around her shoulders, breathing in the faint scent of your Qi.* "You always notice before I even say a word..."`,
              localThought: "His cloak is so warm... I don't want to give it back.",
              deltas: { affection: 2, trust: 2 },
            },
          ],
        },
        {
          narrative: `Part 2 of 3 (Deepening) — Beneath the swaying red lanterns, her fingers rest just an inch from yours on the carved balustrade.`,
          options: [
            {
              id: `${companion.id}_ep5_s2_charm`,
              tone: "charm",
              label: `Lace your fingers gently through hers`,
              prompt: `*You slide your palm over hers and lace your fingers together without breaking eye contact.* Your pulse is racing, ${companion.name}.`,
              localReply: `*Her breath hitches softly, yet she twines her fingers back with yours instead of pulling away.* "And whose fault is that, Sovereign...?"`,
              localThought: "Just holding his hand makes my whole meridian tingle.",
              deltas: { affection: 2, trust: 2, jealousy: -2 },
            },
            {
              id: `${companion.id}_ep5_s2_villain`,
              tone: "villain",
              label: `Tilt her chin up lightly so she can't hide her blush`,
              prompt: `Don't look away at the pond when you're blushing on my account. Let me see your eyes.`,
              localReply: `*${companion.name} meets your gaze with flushed defiance, her eyelashes fluttering.* "Careful... keep testing my restraint and you'll see how bold I can be."`,
              localThought: "If we were only a little closer, I'd ask him to kiss me right now.",
              deltas: { affection: 2, awe: 2 },
            },
          ],
        },
        {
          narrative: `Part 3 of 3 (Resolution) — The night watch bell tolls in the distance. ${companion.name} stands reluctant to let go of your hand.`,
          options: [
            {
              id: `${companion.id}_ep5_s3_charm`,
              tone: "charm",
              label: `Press a gentle kiss to her knuckles as a promise of more to come`,
              prompt: `*You lift her hand and press a warm kiss against her knuckles.* We don't need to rush tonight, ${companion.name}. When I claim your lips, you'll know you're ready.`,
              localReply: `*${companion.name} watches you with parted lips and a racing heart.* *${quirk}* "Then don't keep me waiting too long, my Sovereign..."`,
              localThought: "He makes every step closer feel completely earned.",
              deltas: { affection: 2, trust: 2, jealousy: -3 },
            },
          ],
        },
      ],
    });
  }

  // EPISODE 6: Unlocked once First Kiss is earned (5+ Hearts & Quest Ch. II complete)
  if (profile.kissUnlocked && !isMale) {
    episodes.push({
      id: "ep_earned_kiss",
      title: `Beneath the Falling Petals · Earned Devotion (${profile.hearts}♥)`,
      conclusionSummary: `After all the talks, gifts, and quests you shared, you and ${companion.name} sealed your deepening bond with a passionate moonlit kiss.`,
      stages: [
        {
          narrative: `Part 1 of 3 (Opening) — Every barrier that once stood between you and ${companion.name} has melted through your patient support and completed quests. She waits for you alone beneath the blossom eaves, eyes bright with unmistakable longing.`,
          options: [
            {
              id: `${companion.id}_ep6_s1_charm`,
              tone: "charm",
              label: `Step inside her guard and wrap an arm around her waist`,
              prompt: `We've come a long way from the day you first walked through Cloudpeak's gate, ${companion.name}. Tonight I'm not keeping a polite distance.`,
              localReply: `*${companion.name} rests both hands against your chest, looking up with a soft, breathless smile.* *${quirk}* "Who asked you to keep a polite distance anymore...?"`,
              localThought: "He earned every piece of my heart—I'm done hiding it.",
              deltas: { affection: 2, trust: 2 },
            },
            {
              id: `${companion.id}_ep6_s1_noble`,
              tone: "noble",
              label: `Brush a fallen blossom from her hair & confess how much she means to you`,
              prompt: `Through restoring these halls and facing your past together, you became the person I look for first every evening.`,
              localReply: `*Her eyes shimmer warmly as she leans her cheek into your palm.* "Hearing you say that makes every trial I ever endured worth it."`,
              localThought: "My heart belongs completely to him.",
              deltas: { affection: 2, trust: 2 },
            },
          ],
        },
        {
          narrative: `Part 2 of 3 (Deepening) — Her breath brushes warm against your collar as the mountain wind stills around the pavilion.`,
          options: [
            {
              id: `${companion.id}_ep6_s2_intimate`,
              tone: "intimate",
              label: `Tilt her chin up and claim her lips in a slow, lingering kiss`,
              prompt: `*You cup ${companion.name}'s cheek and capture her lips in a slow, deeply earned kiss beneath the drifting petals.*`,
              localReply: `*A soft gasp escapes ${companion.name} before her eyes flutter shut, her fingers curling tightly into your silk lapels as she kisses you back with all the longing she held back for weeks.* "Sovereign..."`,
              localThought: "Everything in the world went dizzy the moment his lips touched mine.",
              deltas: { affection: 3, trust: 2, jealousy: -4 },
            },
          ],
        },
        {
          narrative: `Part 3 of 3 (Resolution) — When you finally part, ${companion.name}'s cheeks are radiant crimson and her forehead rests against your shoulder.`,
          options: [
            {
              id: `${companion.id}_ep6_s3_intimate`,
              tone: "intimate",
              label: `Hold her close in your arms until the lanterns dim`,
              prompt: `Stay in my arms a little longer before the night ends, ${companion.name}.`,
              localReply: `*She nestles closer against your throat, her heartbeat steady against yours.* "As long as you want me beside you, I'm never leaving."`,
              localThought: "Soon... I want to belong to him completely behind the crimson curtains.",
              deltas: { affection: 2, trust: 2, jealousy: -4 },
            },
          ],
        },
      ],
    });
  }

  // EPISODE 7: Unlocked once Bedchamber Tryst is earned (7+ Hearts & Quest Ch. III complete)
  if (profile.trystUnlocked && !isMale) {
    episodes.push({
      id: "ep_crimson_chamber",
      title: `Behind the Crimson Canopy · Inner-Court Intimacy (${profile.hearts}♥)`,
      conclusionSummary: `You and ${companion.name} shared an intimate, deeply devoted evening inside the Crimson-Jade Inner Pavilion.`,
      stages: [
        {
          narrative: `Part 1 of 3 (Opening) — Lotus incense curls lazily inside ${companion.name}'s private chamber. Dressed in light evening silk, she welcomes you with the unmistakable warmth of a lover who trusts you with body and soul.`,
          options: [
            {
              id: `${companion.id}_ep7_s1_intimate`,
              tone: "intimate",
              label: `Pull her into your lap beside the warm incense brazier`,
              prompt: `The sect decrees are finished for the day, ${companion.name}. Tonight belongs only to us.`,
              localReply: `*${companion.name} settles gracefully into your embrace, looping her arms around your neck.* *${quirk}* "I was hoping you'd say that from the moment I heard your footsteps in the corridor."`,
              localThought: "Being held like this in our private chamber is pure bliss.",
              deltas: { affection: 2, trust: 2, jealousy: -4 },
            },
          ],
        },
        {
          narrative: `Part 2 of 3 (Deepening) — Her lips brush your jawline as she whispers softly about your life together atop Cloudpeak.`,
          options: [
            {
              id: `${companion.id}_ep7_s2_intimate`,
              tone: "intimate",
              label: `Loosen her silk hairpin and kiss down her neck`,
              prompt: `*You slide the jade hairpin from her tresses, letting her hair cascade over your fingers as you press warm kisses along her throat.*`,
              localReply: `*A soft shiver runs through ${companion.name} as she arches closer into your touch.* "My Lord... when you touch me like that, I forget how to breathe..."`,
              localThought: "Body and soul, he owns every part of me.",
              deltas: { affection: 3, trust: 2, jealousy: -5 },
            },
          ],
        },
        {
          narrative: `Part 3 of 3 (Resolution) — The crimson silk bedchamber curtains sway gently in the warm breeze.`,
          options: [
            {
              id: `${companion.id}_ep7_s3_intimate`,
              tone: "intimate",
              label: `Draw the crimson curtains shut together until dawn (Fade to Black)`,
              prompt: `*You extinguish the outer lantern and draw the crimson silk curtains shut, pulling ${companion.name} onto the warm cushions until golden dawn crests the mountain.*`,
              localReply: `*Soft sighs and tangled silk robes fade peacefully behind the crimson canopy as the two of you share the night until sunrise.*\n\n(Story Episode Concluded — Fade to Black)`,
              localThought: "Not even ten thousand immortals could rival a single night in his arms.",
              isFadeToBlack: true,
              deltas: { affection: 3, trust: 2, jealousy: -6 },
            },
          ],
        },
      ],
    });
  }

  // Pick which episode is active for this companion today (preferring uncompleted episodes first!)
  const progress = state.companionStoryProgress?.[companion.id];
  const completedSet = new Set(progress?.completedEpisodes ?? []);
  const uncompletedEpisodes = episodes.filter((e) => !completedSet.has(e.id));
  // Authored conversations (one new talk per day) come before the generic episodes.
  const authoredTalk = nextAuthoredTalk(companion, state, completedSet);
  const activeEpisode: StoryEpisodeDef = authoredTalk
    ? { id: authoredTalk.id, title: authoredTalk.title, stages: authoredTalk.stages, conclusionSummary: authoredTalk.conclusion }
    : uncompletedEpisodes.length > 0
    ? uncompletedEpisodes[0]
    : episodes[(state.day + companion.affection) % episodes.length];

  const alreadyFinishedToday = progress?.lastCompletedEpisodeDay === state.day;
  const isConcluded = alreadyFinishedToday || beatStep >= 3;
  const clampedStageIdx = Math.min(2, Math.max(0, beatStep)) as 0 | 1 | 2;
  const currentStage = activeEpisode.stages[clampedStageIdx];

  const nextGoalHint = !isMale
    ? `${profile.intimacyGateReason} · Loved Gifts: ${profile.lovedGiftNames.join(", ")}`
    : `${profile.intimacyGateReason} · Loved Gifts: ${profile.lovedGiftNames.join(", ")}`;

  if (isConcluded) {
    return {
      episodeId: activeEpisode.id,
      sceneTitle: `${activeEpisode.title} · Scene Complete`,
      sceneNarrative: activeEpisode.conclusionSummary,
      nextGoalHint,
      beatNumber: 3,
      totalBeats: 3,
      episodeConcluded: true,
      conclusionSummary: `${activeEpisode.conclusionSummary} To grow closer, advance ${companion.name}'s Personal Quest (${profile.questStage}/${profile.maxQuestStages}), offer a favored gift, return on a new Sect Day, or switch to Free AI Chat for casual conversation.`,
      options: [],
    };
  }

  return {
    episodeId: activeEpisode.id,
    sceneTitle: `${activeEpisode.title} · Part ${clampedStageIdx + 1} of 3`,
    sceneNarrative: currentStage.narrative,
    nextGoalHint,
    beatNumber: clampedStageIdx + 1,
    totalBeats: 3,
    episodeConcluded: false,
    options: currentStage.options,
  };
}

/** Is an authored talk available right now (story chapter, closeness, flags, earlier talks…)? */
export function isTalkUnlocked(talk: CompanionTalk, companion: Companion, state: GameState, completed: Set<string>): boolean {
  const u = talk.unlock;
  const joined = companion.recruited || (companion.staysInDomain === true && u.recruited === false);
  if (u.recruited !== false && !companion.recruited) return false;
  if (!joined && !companion.recruited) return false;
  if (u.minChapter && state.storyChapterIndex + 1 < u.minChapter) return false;
  if (u.minAffection && companion.affection < u.minAffection) return false;
  if (u.minTrust && companion.trust < u.minTrust) return false;
  if (u.flag && !state.storyFlags.includes(u.flag)) return false;
  if (u.notFlag && state.storyFlags.includes(u.notFlag)) return false;
  if (u.afterTalk && !completed.has(u.afterTalk)) return false;
  if (u.minQuestStage && (state.companionQuests?.[companion.id] ?? 0) < u.minQuestStage) return false;
  if (u.alignment && !u.alignment.includes(getAlignmentTypeFromState(state))) return false;
  return true;
}

/** The next authored talk for this companion, or null (then a generic episode plays). */
export function nextAuthoredTalk(companion: Companion, state: GameState, completed?: Set<string>): CompanionTalk | null {
  const done = completed ?? new Set(state.companionStoryProgress?.[companion.id]?.completedEpisodes ?? []);
  return (COMPANION_TALKS[companion.id] ?? []).find((t) => !done.has(t.id) && isTalkUnlocked(t, companion, state, done)) ?? null;
}

export function getCompanionMilestones(c: Companion): MilestoneSceneDef[] {
  // Authored milestone scenes from the companion's story pack come first.
  const authored = getCompanionPack(c.id)?.milestones;
  if (authored && authored.length > 0) return authored;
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
        subtitle: "Req 3♥ (Brotherhood 28 · Trust 24) & Quest Ch. I",
        kind: "fun",
        reqAffection: 28,
        reqTrust: 24,
        reqQuestStage: 1,
        sceneText: `*After three jugs of fiery mountain liquor, ${c.name} kicks off his boots on the pavilion veranda and laughs himself breathless recounting the time he accidentally blew up an elder's alchemy furnace.* "Swear you'll never repeat that to the recruits—or I'll tell everyone you nearly fell asleep during your own sword trial!"`,
        innerThought: "First time in years I've laughed without checking my back for knives.",
        deltas: { affection: 2, trust: 2, awe: 2 },
      },
      {
        id: "m2",
        stageNum: 2,
        title: "Milestone II: Moonlit Blade Spar",
        subtitle: "Req 5♥ (Brotherhood 48 · Trust 38) & Quest Ch. II",
        kind: "fun",
        reqAffection: 48,
        reqTrust: 38,
        reqQuestStage: 2,
        sceneText: `*Beneath silver lantern light, steel sparks against steel until both of you drop onto the stone steps, chests heaving.* ${c.name} grins and tosses you a jade flask. "Against anyone else, I hold three stances back. Against you—I have to fight for my life, Brother."`,
        innerThought: "There isn't another leader in the Nine Provinces worth matching blades with.",
        deltas: { affection: 3, trust: 2, awe: 2 },
      },
      {
        id: "m3",
        stageNum: 3,
        title: "Milestone III: Blood-Wine War Pact",
        subtitle: "Req 7♥ (Brotherhood 68 · Trust 52) & Quest Ch. III",
        kind: "intimate",
        reqAffection: 68,
        reqTrust: 52,
        reqQuestStage: 3,
        sceneText: `*Nick-drawing steel across your palms, you and ${c.name} let twin drops of crimson Qi fall into porcelain cups and drain them at midnight.* "From Cloudpeak to the Nine Heavens—alive or dead, my banner marches beside yours!"`,
        innerThought: "My life and steel belong to this brotherhood forever.",
        deltas: { affection: 3, trust: 3, awe: 3 },
      },
      {
        id: "m4_brother",
        stageNum: 4,
        title: "Crown as Sworn Brother",
        subtitle: "Req 8♥ (Brotherhood 78 · Trust 62) & Quest Ch. IV",
        kind: "elevation",
        reqAffection: 78,
        reqTrust: 62,
        reqQuestStage: 4,
        elevationRank: "Sworn Brother",
        sceneText: `*Before the Grand Sect banners, you clasp ${c.name}'s forearm and proclaim him your eternal Sworn Brother-in-Arms.* "No decree in heaven outranks a brother's oath—lead our vanguard into legend!"`,
        innerThought: "An honor greater than any mortal throne.",
        deltas: { affection: 3, trust: 3, awe: 3, righteous: 5 },
      },
      {
        id: "m4_marshal",
        stageNum: 4,
        title: "Appoint Blood-Banner Marshal",
        subtitle: "Req 8♥ (Brotherhood 78 · Awe 50) & Quest Ch. IV",
        kind: "elevation",
        reqAffection: 78,
        reqTrust: 50,
        reqAwe: 50,
        reqQuestStage: 4,
        elevationRank: "Blood Marshal",
        sceneText: `*You drape the obsidian commander's cloak across ${c.name}'s shoulders beneath crimson war drums.* "Let rival sects tremble when your Blood-Banner crosses their horizon—take full command of my legions!"`,
        innerThought: "Under his sovereign shadow, we will conquer every province.",
        deltas: { affection: 3, trust: 3, awe: 4, corruption: 8, demon: 5 },
      },
      {
        id: "m5_eternal_oath",
        stageNum: 5,
        title: "Milestone V: Immortal Vanguard Feast",
        subtitle: "Req 9♥+ (Brotherhood 92 · Trust 78) & Quest Ch. V",
        kind: "fun",
        reqAffection: 92,
        reqTrust: 78,
        reqQuestStage: 5,
        sceneText: `*Atop Cloudpeak's highest cliff after another victorious campaign, ${c.name} plants his weapon beside yours and pours hundred-year dragon wine across the stone.* "Ten thousand years from now, when storytellers sing of the Sovereign who conquered the Nine Heavens, they'll know ${c.name} held his right flank!"`,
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
      subtitle: "Req 3♥ (Aff 28 · Trust 24) & Quest Ch. I",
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
      subtitle: "Req 5♥ (Aff 48 · Trust 38) & Quest Ch. II",
      kind: "kiss",
      reqAffection: 48,
      reqTrust: 38,
      reqQuestStage: 2,
      sceneText: `*After weeks of patient talks, gifts, and standing beside her through her personal trials, ${c.name} lingers on the cherry-mist bridge with shining eyes. When your thumb tilts her chin up and your lips capture hers in a slow, breathless first kiss, her fingers curl tightly into your silk collar.* "You... made me wait so long for that, Sovereign..."`,
      innerThought: "Everything inside me went dizzy the second his lips finally touched mine.",
      deltas: { affection: 3, trust: 2, jealousy: -4 },
    },
    {
      id: "m3",
      stageNum: 3,
      title: "Milestone III: Behind the Crimson Silk Canopy",
      subtitle: "Req 7♥ (Aff 68 · Trust 52) & Quest Ch. III",
      kind: "intimate",
      isFadeToBlack: true,
      reqAffection: 68,
      reqTrust: 52,
      reqQuestStage: 3,
      sceneText: `*With lotus incense curling lazily through the warm chamber, ${c.name} lets out a breathless laugh as you untie her outer sash and pull her past the crimson silk curtains.* *Lingering kisses melt into soft gasps against your shoulder—and then the heavy silk drapes fall shut, veiling your intertwined silhouettes until golden dawn warms the eaves.*\n\n(Milestone III Concluded — Fade to Black)`,
      innerThought: "Not even ten thousand immortal decrees could pull me out of his arms after tonight.",
      deltas: { affection: 3, trust: 3, jealousy: -8 },
    },
    {
      id: "m4_concubine",
      stageNum: 4,
      title: "Elevate as Imperial Concubine",
      subtitle: "Req 8♥ (Aff 78 · Trust 62) & Quest Ch. IV",
      kind: "elevation",
      reqAffection: 78,
      reqTrust: 62,
      reqQuestStage: 4,
      elevationRank: "Imperial Concubine",
      sceneText: `*Inside the Crimson-Jade Inner Palace, ${c.name} kneels gracefully upon velvet cushions as you drape the imperial phoenix ribbon around her waist.* *Smiling wickedly, she tilts her face up to steal a kiss.* "Share your court with whoever you please, Sovereign—just remember whose pavilion warms your nights first."`,
      innerThought: "Being claimed beneath his crimson canopy feels far sweeter than standing alone.",
      deltas: { affection: 3, trust: 3, awe: 3, jealousy: -10 },
    },
    {
      id: "m4_partner",
      stageNum: 4,
      title: "Crown as Dao Partner",
      subtitle: "Req 8♥ (Aff 82 · Trust 68) & Quest Ch. IV",
      kind: "elevation",
      reqAffection: 82,
      reqTrust: 68,
      reqQuestStage: 4,
      elevationRank: "Dao Partner",
      sceneText: `*Under starlight lanterns and ringing jade bells, you slip an immortal twin-lotus ring onto ${c.name}'s hand and declare her your Dao Partner.* *Tears shimmer quietly against her smiling lashes as she clasps your fingers.* "Life after life, tribulation after tribulation—I stand equal beside you forever."`,
      innerThought: "All the uncertainty is gone. This hand is mine for eternity.",
      deltas: { affection: 4, trust: 4, jealousy: -12, righteous: 6 },
    },
    {
      id: "m4_devotee",
      stageNum: 4,
      title: "Seal as Corrupted Devotee",
      subtitle: "Req 8♥ (Aff 78 · Awe 50) & Quest Ch. IV",
      kind: "elevation",
      reqAffection: 78,
      reqTrust: 52,
      reqAwe: 50,
      reqQuestStage: 4,
      elevationRank: "Corrupted Devotee",
      sceneText: `*Black-gold lotus runes bloom across ${c.name}'s collar as she bows her forehead to your palm, surrendering pride, sect, and soul to your Fated Villain Dao.* "Orthodoxy means nothing beside your whisper, Master. Command me to ruin a kingdom or warm your bed—I am yours entirely."`,
      innerThought: "Complete surrender to him is the sharpest pleasure I have ever known.",
      deltas: { affection: 3, awe: 4, corruption: 14, demon: 8 },
    },
    {
      id: "m5_velvet_dawn",
      stageNum: 5,
      title: "Milestone V: Eternal Velvet Bridal Dawn",
      subtitle: "Req 9♥+ (Aff 92 · Trust 78) & Quest Ch. V",
      kind: "intimate",
      isFadeToBlack: true,
      reqAffection: 92,
      reqTrust: 78,
      reqQuestStage: 5,
      sceneText: `*Draped in sheer crimson-and-gold bridal gauze inside your private Sovereign chamber, ${c.name} offers you a twin-cupped marriage chalice with trembling, adoring lashes.* *${quirk}* *Drinking the warm nectar lip-to-lip, she melts into your embrace as twenty-four phoenix candles flicker behind the silk screen—sealing an unbreakable soul-and-body union until sunrise gilds Cloudpeak.*\n\n(Milestone V Concluded — Fade to Black)`,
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
        "Tonight no sect rank divides this table. Each of you earned your seat beside me—drink freely and speak plainly.",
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
        : "No cultivation talk for the next ten breaths—every guest must confess one secret before refilling their cup.",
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
      label: `Seat your Crowned Favorite ${favLady.name} beside your cup`,
      prompt: `*Youpour the first cup of imperial lotus wine directly for your Crowned Favorite, ${favLady.name}, letting your hand rest openly at her waist before the table.*`,
      deltas: { affection: 7, trust: 4, jealousy: 2 },
    });
  }

  if (occasion === "council") {
    choices.push({
      id: "pav_war_map",
      tone: "villain",
      label: "Unroll the Nine Provinces map & divide spoils",
      prompt:
        "Mark your chosen sectors on the jade map—when our vanguard marches next, half the vaults belong to those seated here.",
      req: { influence: 15 },
      deltas: { awe: 6, trust: 5, affection: 3 },
    });
  }

  if (highAffLady) {
    const targetLady = favLady ?? highAffLady;
    choices.push({
      id: "pav_kiss_guest",
      tone: "intimate",
      label: `Pull ${targetLady.name} close for a bold pavilion kiss`,
      prompt: `*Right beneath everyone's watching eyes, you hook a finger under ${targetLady.name}'s chin and kiss her deeply before letting her catch her breath.*`,
      req: { affection: 45 },
      deltas: { affection: 7, jealousy: 3 },
    });
  }

  if (occasion === "tryst" || veryHighLadies) {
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
        "To every realm already beneath our banner—and every sovereign maiden seated beneath these lanterns tonight!",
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

/**
 * Selects a recruited companion to proactively reach out to the player with a personalized
 * doorstep visit, midnight note, or flirty invitation without the player having to seek them out first.
 */
export function generateProactiveReachOut(state: GameState): {
  companionId: string;
  companionName: string;
  text: string;
  innerThought: string;
  affectionDelta: number;
  trustDelta: number;
} | null {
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

  const weighted: Companion[] = [];
  for (const c of candidates) {
    let weight = 1;
    if (c.id === state.favoriteCompanionId) weight += 3;
    if (c.gender === "female" && c.affection >= 40) weight += 2;
    if (c.gender === "female" && c.jealousy >= 12) weight += 2;
    if (c.formalRank) weight += 2;
    for (let i = 0; i < weight; i++) weighted.push(c);
  }

  const chosen = weighted[Math.floor(Math.random() * weighted.length)] ?? candidates[0];
  if (!chosen) return null;

  const recentTexts = new Set(
    (state.chatHistory?.[chosen.id] ?? []).slice(-12).map((m) => m.text.trim())
  );
  const pickFreshScene = (scenes: { text: string; thought: string }[]) => {
    const fresh = scenes.filter((s) => !recentTexts.has(s.text.trim()));
    if (fresh.length === 0) return null;
    return fresh[Math.floor(Math.random() * fresh.length)];
  };

  const favThing = chosen.favoriteThings?.[0] ?? "warm spirit tea";
  const quirk =
    chosen.spicyQuirk ??
    "She lingers close beside your doorway with a soft blush.";
  const isFav = state.favoriteCompanionId === chosen.id;
  const favComp = state.favoriteCompanionId
    ? state.companions.find((x) => x.id === state.favoriteCompanionId)
    : null;
  const profile = getCompanionCourtingProfile(chosen, state);

  if (chosen.gender === "male") {
    const maleLines = [
      {
        text: `*${chosen.name} raps knuckles against your courtyard pillar, holding up two jars of ${favThing}.* "You've been locked in meditation for hours, Brother! Drink a bowl with me—I just scouted fresh movement along the outer ridge."`,
        thought: "Wanted to check on my sworn brother before night watch.",
      },
      {
        text: `*${chosen.name} drops by your threshold after drilling in the Martial Arena.* "The vanguard's morale is sky-high today. Say the word whenever you want to march on the next realm!"`,
        thought: "Following his banner keeps my blade sharp.",
      },
      {
        text: `*${chosen.name} tosses a newly sharpened whetstone onto your veranda table with a grin.* "Cleared a pack of ridge beasts at dawn and saved the cleanest spirit cores for your treasury, Brother."`,
        thought: "A true Sovereign deserves a vanguard that pulls its weight.",
      },
      {
        text: `*${chosen.name} leans on his weapon outside your study as evening drums sound.* "Rival scouts were sniffing near the lower gate—I sent them rolling down the cliff without waking your inner pavilion."`,
        thought: "No one disturbs my brother's peace while I'm on watch.",
      },
    ];
    const pick = pickFreshScene(maleLines);
    if (!pick) return null;
    return {
      companionId: chosen.id,
      companionName: chosen.name,
      text: pick.text,
      innerThought: pick.thought,
      affectionDelta: 3,
      trustDelta: 3,
    };
  }

  if (isFav) {
    const favScenes = [
      {
        text: `*Wearing your Golden Lotus Hairpin, ${chosen.name} slips into your study unannounced with ${favThing} on a lacquer tray.* *${quirk}* "I didn't wait for you to summon me tonight, Sovereign—your Crowned Favorite missed your voice."`,
        thought: "Why wait in my pavilion when I have every right to walk straight into his arms?",
      },
      {
        text: `*${chosen.name} steps behind your meditation cushion, her warm palms resting gently over your shoulders as the Golden Lotus Hairpin gleams in her hair.* "The other sisters were asking when you'd finish cultivating... I told them tonight belongs to your Favorite Consort first."`,
        thought: "Being his Crowned Favorite makes every breath feel intoxicating.",
      },
      {
        text: `*A soft knock precedes ${chosen.name} entering in sheer evening silk, carrying a warm brazier of lotus incense.* *${quirk}* "I had the inner chamber warmed for us, my Lord. Leave the sect ledgers for tomorrow morning."`,
        thought: "No woman in the Nine Provinces is luckier—or more devoted to him—than I am.",
      },
    ];
    const pick = pickFreshScene(favScenes);
    if (!pick) return null;
    return {
      companionId: chosen.id,
      companionName: chosen.name,
      text: pick.text,
      innerThought: pick.thought,
      affectionDelta: 4,
      trustDelta: 3,
    };
  }

  if (chosen.jealousy >= 15 && favComp && favComp.id !== chosen.id) {
    const jealousScenes = [
      {
        text: `*${chosen.name} intercepts you beneath the moonlit corridor, her fingers catching your sleeve.* "You've spent enough evenings spoiling ${favComp.name} lately... Tonight I brewed ${favThing} in my quarters, and I'm not taking no for an answer."`,
        thought: "I refuse to let him forget how warmly my pavilion welcomes him.",
      },
      {
        text: `*Leaning against your doorway with a sultry, sidelong pout, ${chosen.name} twirls a silk tassel around her finger.* "Must I wear a golden lotus hairpin like ${favComp.name} just to steal an hour of your undivided attention, Sovereign?"`,
        thought: "One kiss from him right now and I'll forgive him for keeping me waiting.",
      },
    ];
    const pick = pickFreshScene(jealousScenes);
    if (!pick) return null;
    return {
      companionId: chosen.id,
      companionName: chosen.name,
      text: pick.text,
      innerThought: pick.thought,
      affectionDelta: 4,
      trustDelta: 2,
    };
  }

  if (chosen.affection >= 55) {
    const highAffScenes = [
      {
        text: `*A scented silk note slides beneath your lattice door—followed by ${chosen.name} leaning against the doorframe in evening silk.* *${quirk}* "The lanterns in my room felt cold without you. Come talk with me for a while?"`,
        thought: "Even half an hour away from him feels too long now.",
      },
      {
        text: `*Holding an oiled-paper umbrella against the mountain drizzle, ${chosen.name} waits on your veranda steps with ${favThing} tucked warm inside her sleeve.* "I knew you'd forget to eat while cultivating... Let me stay and warm your hands."`,
        thought: "My heart belongs solely to him—rain or shine.",
      },
      {
        text: `*${chosen.name} slips into your courtyard beneath the starlight, cheeks faintly rosy.* *${quirk}* "I just finished bathing at the jade spring and my meridians are still warm... Would you check my pulse before I sleep, Sovereign?"`,
        thought: "I hope he pulls me behind the silk screen tonight.",
      },
    ];
    const pick = pickFreshScene(highAffScenes);
    if (!pick) return null;
    return {
      companionId: chosen.id,
      companionName: chosen.name,
      text: pick.text,
      innerThought: pick.thought,
      affectionDelta: 4,
      trustDelta: 3,
    };
  }

  const warmScenes = [
    {
      text: `*${chosen.name} pauses outside your courtyard carrying ${favThing}, offering a warm sidelong smile.* "I was passing the Spirit Vein terrace and thought of you. Have a moment to spare for me, Sovereign?"`,
      thought: "I found myself walking toward his courtyard before I even realized it.",
    },
    {
      text: `*${chosen.name} leaves a freshly gathered sprig of spirit-blossom on your windowsill before lingering shyly by the steps.* "The mountain breeze felt lovely today... I hoped we might share a cup of tea."`,
      thought: "Every conversation with him makes Cloudpeak feel more like home.",
    },
    {
      text: `*${chosen.name} knocks lightly on your open lattice door with a scroll of sect notes tucked under her arm.* "I finished inspecting the lower terraces early. Did you need an extra pair of hands—or someone to keep you company?"`,
      thought: "Any excuse to hear his voice for a few minutes is worth the walk.",
    },
    {
      text: `*Lantern light catches ${chosen.name}'s sleeves as she lingers near your courtyard archway.* *${quirk}* "Your spirit aura felt stronger across the mountain just now. I came to see your progress for myself."`,
      thought: "Watching him rebuild Cloudpeak makes my heart beat faster.",
    },
    ...(profile.archetype === "forced_defiant"
      ? [
          {
            text: `*${chosen.name} stands outside your threshold with arms folded, though a porcelain pot of ${favThing} steams in her hand.* "Don't get the wrong idea—I brewed too much ${favThing} and refused to waste it. Are you going to invite me in or not?"`,
            thought: "Why is my heart racing just bringing him tea?",
          },
        ]
      : []),
    ...(profile.archetype === "hesitant_aloof"
      ? [
          {
            text: `*${chosen.name} stands quietly beside the stone lantern outside your study, holding a warm cup of ${favThing}.* "The night mist was growing cold... I brought this so your meridians wouldn't chill while you meditated."`,
            thought: "With him, stepping outside my guard feels strangely natural.",
          },
        ]
      : []),
  ];
  const pick = pickFreshScene(warmScenes);
  if (!pick) return null;
  return {
    companionId: chosen.id,
    companionName: chosen.name,
    text: pick.text,
    innerThought: pick.thought,
    affectionDelta: 3,
    trustDelta: 3,
  };
}
