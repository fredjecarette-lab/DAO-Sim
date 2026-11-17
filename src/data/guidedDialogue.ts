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

export const STORY_FLAG_META: Record<string, { label: string; desc: string }> = {
  framed_lin_feng: {
    label: "Framed the 'Chosen One'",
    desc: "You smiled like a saint while framing Lin Feng for sect theft—turning elders to your side.",
  },
  spared_lin_feng: {
    label: "Merciful Restraint",
    desc: "You defeated Lin Feng fairly without crushing his standing before the outer sect.",
  },
  vowed_orthodox_pillar: {
    label: "Orthodox Pillar Oath",
    desc: "You pledged openly before the Mountain Gate to uphold righteous Dao order.",
  },
  embraced_fated_villain: {
    label: "Fated Villain Awakening",
    desc: "You accepted that destiny favors the ruthless schemer wearing a saint's halo.",
  },
  conquered_first_realm: {
    label: "Cross-Realm Conqueror",
    desc: "Your sect banner has resolved a sovereign conflict beyond the Azure Peak.",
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
    desc: "You cornered rare spirit herbs during an auction dispute.",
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
    text: "Lin Feng, a loud outer prodigy wearing an ancient ring, demands you surrender your Spirit Plot before the watching elders.",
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
        msg: "Your restrained swordsmanship earns thunderous applause across Azure Peak.",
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
    text: "Behind the bamboo ridge, a wounded Outer Elder clutches a sealed jade manual stained with demonic frost.",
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
        msg: "The Elder spreads word of your pure filial righteousness throughout the sect.",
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
          prompt: "A pity about Lin Feng's theft trial, isn't it? Still, the Azure Peak must appear spotless under our watch.",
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
          localThought: "Perhaps he truly is the pillar Azure Peak awaited.",
          req: { flag: "spared_lin_feng" },
          deltas: { trust: 8, affection: 6, corruption: -5, righteous: 3 },
        },
        {
          id: "qx_renown_pillar",
          tone: "noble",
          label: "Speak of your righteous renown across the provinces",
          prompt: "Word of our Azure Peak justice now reaches distant valleys. Stand beside me when the Grand Summit convenes.",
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
};

function getArchetypeHeartOptions(c: Companion): DialogueOption[] {
  const fav = c.favoriteThings?.[0] ?? "quiet spirit tea";
  const peeve = c.petPeeves?.[0] ?? "empty boasts";
  if (c.gender === "male") {
    return [
      {
        id: `${c.id}_heart_drink`,
        tone: "noble",
        label: `Share ${fav} & ask about his clan past`,
        prompt: `Enough battle reports for tonight. Pour ${fav} and tell me what drove you to pick up steel in the first place.`,
        localReply: `*${c.name} lets out a quiet breath, setting his weapon beside the bench.* Few ask without wanting a favor afterward. Sit—let me tell you about the autumn my banner first fell.`,
        localThought: "He treats brothers like blood, not disposable pawns.",
        setFlag: `flag_${c.id}_confided`,
        deltas: { affection: 7, trust: 7, awe: 3 },
      },
      {
        id: `${c.id}_heart_strategy`,
        tone: "charm",
        label: "Respect his dislike of hypocrisy & ask straight counsel",
        prompt: `I know you hate ${peeve}. Give me your unvarnished judgment on our sect's readiness—no flattery.`,
        localReply: `*${c.name} grins sharply, clapping a heavy palm to your shoulder.* That's why I follow you. Here's every weak seam in our flank—and how we turn it into a trap.`,
        localThought: "A leader who actually listens to blunt steel.",
        req: { trust: 25 },
        deltas: { trust: 7, awe: 5, affection: 5 },
      },
      {
        id: `${c.id}_heart_oath`,
        tone: "villain",
        label: "Forge an iron pact to reshape the Nine Provinces",
        prompt: `When the orthodox hypocrites gather against us, stand at my vanguard and I'll carve an entire province for your banner.`,
        localReply: `*His eyes flare with fierce conviction.* Say the word, Sovereign. Wherever your shadow falls, my spear clears the ground.`,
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
      prompt: `I remembered you favor ${fav}. Leave sect duties at the threshold—tell me what your heart actually seeks beneath this mountain.`,
      localReply: `*${c.name}'s lashes lift in genuine surprise as she accepts the gift.* You noticed something so small? Careful... spoiling me like this makes it terribly hard to keep my guard up.`,
      localThought: `How did he know about ${fav}?`,
      setFlag: `flag_${c.id}_confided`,
      deltas: { affection: 7, trust: 6, jealousy: -2 },
    },
    {
      id: `${c.id}_heart_trust`,
      tone: "noble",
      label: `Swear never to tolerate ${peeve} around her`,
      prompt: `I despise ${peeve} just as much as you do. Inside my inner pavilion, no elder or rival will ever force your hand.`,
      localReply: `*She looks at you quietly for three heartbeats, tension melting from her shoulders.* Nobody has promised me shelter without strings attached... Don't break that word.`,
      localThought: "Beside him, I don't have to wear armor every waking hour.",
      req: { trust: 25 },
      deltas: { trust: 8, affection: 5, corruption: -3 },
    },
    {
      id: `${c.id}_heart_tempt`,
      tone: "intimate",
      label: "Trace her chin & whisper a possessive invitation",
      prompt: `Everyone in the outer halls watches your poise, ${c.name}. Come closer and let me see how quickly that composure melts for me alone.`,
      localReply: `*Her breath catches softly as she refuses to back away.* Bold words... Show me you can handle what happens if I stop holding back.`,
      localThought: "My pulse races every time he drops his polite mask.",
      req: { affection: 40 },
      setFlag: `flag_${c.id}_tempted`,
      deltas: { affection: 8, awe: 4, corruption: 5 },
    },
  ];
}

export function getGuidedDialogueTopics(
  companion: Companion,
  state: GameState
): GuidedTopicGroup[] {
  const custom = SIGNATURE_GUIDED_OVERRIDES[companion.id];
  const isMale = companion.gender === "male";

  const heartGroup: GuidedTopicGroup = custom?.[0] ?? {
    id: "heart",
    title: "Heart & Secrets",
    options: getArchetypeHeartOptions(companion),
  };

  const reputationGroup: GuidedTopicGroup = custom?.[1] ?? {
    id: "reputation",
    title: "Reputation & Flags",
    options: [
      {
        id: `${companion.id}_rep_renown`,
        tone: "noble",
        label: "Leverage your Righteous Renown for deeper trust",
        prompt: `Half the Nine Provinces speaks of our sect's honor. Walk beside me openly as my trusted ${isMale ? "commander" : "confidante"}.`,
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
            label: "Share spirit wine & swap pavilion rumors",
            prompt: "Half the outer camp says you've been lingering by the Lantern Hall. Don't tell me an iron warrior finally caught someone's eye?",
            localReply: "*He nearly chokes on his wine.* Tch—worry about your own crowded inner pavilion before teasing mine, Brother!",
            localThought: "Nothing slips past his eyes.",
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
            localReply: `*She leans lightly into your palm, her voice dropping to a breath.* Then lock the lattice yourself, Master... Check Milestones above when you're ready for more.`,
            localThought: "One kiss right now and I'd forget every sect rule I ever memorized.",
            req: { affection: 45, trust: 35 },
            deltas: { affection: 7, trust: 3, jealousy: -4 },
          },
        ],
      };

  const specialOptions: DialogueOption[] = [
    {
      id: `${companion.id}_sp_domain`,
      tone: "charm",
      label: companion.staysInDomain
        ? "Discuss governing her Sovereign Domain together"
        : "Ask how she adapts to life inside your Sect",
      prompt: companion.staysInDomain
        ? "Managing an entire realm alone is exhausting. Rely on my banner whenever external elders press your borders."
        : "The sect grows livelier every week with you here. Tell me honestly—does our peak feel like home yet?",
      localReply: companion.staysInDomain
        ? `*She traces the realm seal on her desk.* Knowing your shadow backs my borders makes ruling infinitely sweeter—and makes me look forward to every visit.`
        : `*${companion.name} smiles gently at the lantern-lit eaves.* Far more than any sect I knew before. Just promise you won't leave me behind as you ascend.`,
      localThought: "Our fates are already knotted together.",
      req: { affection: 25 },
      deltas: { affection: 5, trust: 5 },
    },
    {
      id: `${companion.id}_sp_rival`,
      tone: "villain",
      label: "Probe her true feelings about her sect rivals",
      prompt: "Don't give me polite sect etiquette. Tell me who in this courtyard truly gets under your skin.",
      localReply:
        companion.dislikes.length > 0
          ? `*Her brow arches delicately.* Since you ask so plainly—keep certain noisy rivals out of my pavilion unless you want porcelain flying across the tea table.`
          : `*She chuckles softly.* So long as nobody challenges what stands between us, I can play graceful elder sister all day.`,
      localThought: "At least he actually notices the sparks in his own courtyard.",
      req: { trust: 30 },
      deltas: { trust: 5, jealousy: -3, affection: 3 },
    },
    {
      id: `${companion.id}_sp_rank`,
      tone: "intimate",
      label: companion.formalRank
        ? `Whisper to your crowned ${companion.formalRank}`
        : "Speak of the day your bond reaches its peak",
      prompt: companion.formalRank
        ? `As my crowned ${companion.formalRank}, your seat beside me is eternal across every tribulation.`
        : `Fill our Trust and Affection to the pinnacle, and I will formally crown your place beside my throne.`,
      localReply: companion.formalRank
        ? `*She/He rests a hand firmly in yours.* Eternal—no heaven or abyss can sever this covenant.`
        : `*A soft flame lights ${companion.name}'s eyes.* Then let's see how quickly you earn every last ounce of my heart, Sovereign.`,
      localThought: "I want that highest vow beside him.",
      req: { affection: 60, trust: 55 },
      deltas: { affection: 6, trust: 5, awe: 4 },
    },
  ];

  const filterOutDone = (opts: DialogueOption[]) =>
    opts.filter((o) => !o.onceFlag || !state.storyFlags.includes(o.onceFlag));

  return [
    { ...heartGroup, options: filterOutDone(heartGroup.options) },
    { ...reputationGroup, options: filterOutDone(reputationGroup.options) },
    { ...bondGroup, options: filterOutDone(bondGroup.options) },
    { id: "special", title: "Realm & Covenant", options: filterOutDone(specialOptions) },
  ];
}

export function getCompanionMilestones(c: Companion): MilestoneSceneDef[] {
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
        subtitle: "Req Brotherhood 25 · Trust 25",
        kind: "fun",
        reqAffection: 25,
        reqTrust: 25,
        sceneText: `*After three jugs of fiery mountain liquor, ${c.name} kicks off his boots on the pavilion veranda and laughs himself breathless recounting the time he accidentally blew up an elder's alchemy furnace.* "Swear you'll never repeat that to the recruits—or I'll tell everyone you nearly fell asleep during your own sword trial!"`,
        innerThought: "First time in years I've laughed without checking my back for knives.",
        deltas: { affection: 6, trust: 6, awe: 3 },
      },
      {
        id: "m2",
        stageNum: 2,
        title: "Milestone II: Moonlit Blade Spar",
        subtitle: "Req Brotherhood 45 · Trust 45",
        kind: "fun",
        reqAffection: 45,
        reqTrust: 45,
        sceneText: `*Beneath silver lantern light, steel sparks against steel until both of you drop onto the stone steps, chests heaving.* ${c.name} grins and tosses you a jade flask. "Against anyone else, I hold three stances back. Against you—I have to fight for my life, Brother."`,
        innerThought: "There isn't another leader in the Nine Provinces worth matching blades with.",
        deltas: { affection: 7, trust: 6, awe: 6 },
      },
      {
        id: "m3",
        stageNum: 3,
        title: "Milestone III: Blood-Wine War Pact",
        subtitle: "Req Brotherhood 65 · Trust 65 · Awe 50",
        kind: "intimate",
        reqAffection: 65,
        reqTrust: 65,
        reqAwe: 50,
        sceneText: `*Nick-drawing steel across your palms, you and ${c.name} let twin drops of crimson Qi fall into porcelain cups and drain them at midnight.* "From Azure Peak to the Nine Heavens—alive or dead, my banner marches beside yours!"`,
        innerThought: "My life and steel belong to this brotherhood forever.",
        deltas: { affection: 8, trust: 8, awe: 7 },
      },
      {
        id: "m4_brother",
        stageNum: 4,
        title: "Maxed Bond: Crown as Sworn Brother",
        subtitle: "Req Brotherhood 90 · Trust 80 · Awe 60",
        kind: "elevation",
        reqAffection: 90,
        reqTrust: 80,
        reqAwe: 60,
        elevationRank: "Sworn Brother",
        sceneText: `*Before the Grand Sect banners, you clasp ${c.name}'s forearm and proclaim him your eternal Sworn Brother-in-Arms.* "No decree in heaven outranks a brother's oath—lead our vanguard into legend!"`,
        innerThought: "An honor greater than any mortal throne.",
        deltas: { affection: 10, trust: 10, awe: 8, righteous: 8 },
      },
      {
        id: "m4_marshal",
        stageNum: 4,
        title: "Maxed Bond: Appoint Blood-Banner Marshal",
        subtitle: "Req Brotherhood 90 · Trust 80 · Dread 30",
        kind: "elevation",
        reqAffection: 90,
        reqTrust: 80,
        reqAwe: 65,
        reqDread: 30,
        elevationRank: "Blood Marshal",
        sceneText: `*You drape the obsidian commander's cloak across ${c.name}'s shoulders beneath crimson war drums.* "Let rival sects tremble when your Blood-Banner crosses their horizon—take full command of my legions!"`,
        innerThought: "Under his sovereign shadow, we will conquer every province.",
        deltas: { affection: 8, trust: 8, awe: 12, corruption: 10, demon: 8 },
      },
    ];
  }

  return [
    {
      id: "m1",
      stageNum: 1,
      title: "Milestone I: Lantern Confidences",
      subtitle: "Req Affection 25 · Trust 25",
      kind: "fun",
      reqAffection: 25,
      reqTrust: 25,
      sceneText: `*You ambush ${c.name}'s late-night terrace with ${fav}. Ten minutes later, all sect etiquette vanishes as she kicks off her embroidered slippers and steals half your wine cup while teasing you about how stiffly the elders bow around you.* (${quirk})`,
      innerThought: "I haven't felt this carefree since before I entered the cultivation world.",
      deltas: { affection: 7, trust: 7, awe: 3, jealousy: -4 },
    },
    {
      id: "m2",
      stageNum: 2,
      title: "Milestone II: Moonlit Pavilion Kiss",
      subtitle: "Req Affection 45 · Trust 45",
      kind: "kiss",
      reqAffection: 45,
      reqTrust: 45,
      sceneText: `*Beneath drifting cherry mist, ${c.name} starts another sharp remark—only for your thumb to tilt her chin up and your lips to silence hers in a slow, breathless kiss.* *When you finally part, her fingers remain curled tightly into your silk collar, eyes bright and flustered.* "You... you planned that from the moment you stepped onto the bridge..."`,
      innerThought: "Everything inside me went dizzy the second his lips touched mine.",
      deltas: { affection: 9, trust: 6, jealousy: -6 },
    },
    {
      id: "m3",
      stageNum: 3,
      title: "Milestone III: Behind the Crimson Silk Canopy",
      subtitle: "Req Affection 65 · Trust 65",
      kind: "intimate",
      isFadeToBlack: true,
      reqAffection: 65,
      reqTrust: 65,
      sceneText: `*With lotus incense curling lazily through the warm chamber, ${c.name} lets out a breathless laugh as you untie her outer sash and pull her past the crimson silk curtains.* *Lingering kisses melt into soft gasps against your shoulder—and then the heavy silk drapes fall shut, veiling your intertwined silhouettes until golden dawn warms the eaves.*\n\n(Milestone III Concluded — Fade to Black)`,
      innerThought: "Not even ten thousand immortal decrees could pull me out of his arms after tonight.",
      deltas: { affection: 10, trust: 8, jealousy: -10 },
    },
    {
      id: "m4_partner",
      stageNum: 4,
      title: "Maxed Bond: Crown as Dao Partner",
      subtitle: "Req Affection 90 · Trust 85 · Renown 30",
      kind: "elevation",
      reqAffection: 90,
      reqTrust: 85,
      reqAwe: 60,
      reqRenown: 30,
      elevationRank: "Dao Partner",
      sceneText: `*Under starlight lanterns and ringing jade bells, you slip an immortal twin-lotus ring onto ${c.name}'s hand and declare her your Dao Partner.* *Tears shimmer quietly against her smiling lashes as she clasps your fingers.* "Life after life, tribulation after tribulation—I stand equal beside you forever."`,
      innerThought: "All the uncertainty is gone. This hand is mine for eternity.",
      deltas: { affection: 10, trust: 10, jealousy: -15, righteous: 8 },
    },
    {
      id: "m4_concubine",
      stageNum: 4,
      title: "Maxed Bond: Elevate as Imperial Concubine",
      subtitle: "Req Affection 90 · Trust 80",
      kind: "elevation",
      reqAffection: 90,
      reqTrust: 80,
      reqAwe: 60,
      elevationRank: "Imperial Concubine",
      sceneText: `*Inside the Crimson-Jade Inner Palace, ${c.name} kneels gracefully upon velvet cushions as you drape the imperial phoenix ribbon around her waist.* *Smiling wickedly, she tilts her face up to steal a kiss.* "Share your court with whoever you please, Sovereign—just remember whose pavilion warms your nights first."`,
      innerThought: "Being claimed beneath his crimson canopy feels far sweeter than standing alone.",
      deltas: { affection: 10, trust: 8, awe: 6, jealousy: -12 },
    },
    {
      id: "m4_devotee",
      stageNum: 4,
      title: "Maxed Bond: Seal as Corrupted Devotee",
      subtitle: "Req Affection 90 · Trust 80 · Dread 30",
      kind: "elevation",
      reqAffection: 90,
      reqTrust: 80,
      reqAwe: 65,
      reqDread: 30,
      reqAlignment: ["villain", "demon"],
      elevationRank: "Corrupted Devotee",
      sceneText: `*Black-gold lotus runes bloom across ${c.name}'s collar as she bows her forehead to your palm, surrendering pride, sect, and soul to your Fated Villain Dao.* "Orthodoxy means nothing beside your whisper, Master. Command me to ruin a kingdom or warm your bed—I am yours entirely."`,
      innerThought: "Complete surrender to him is the sharpest pleasure I have ever known.",
      deltas: { affection: 10, awe: 10, corruption: 18, demon: 10 },
    },
  ];
}

export function getPavilionGuidedChoices(
  occasion: GatheringOccasion,
  invited: Companion[],
  state: GameState
): DialogueOption[] {
  const highAffLady = invited.find((c) => c.gender === "female" && c.affection >= 45);
  const veryHighLadies =
    invited.filter((c) => c.gender === "female").length > 0 &&
    invited.every((c) => c.gender === "male" || c.affection >= 65);
  const firstLady = invited.find((c) => c.gender === "female") ?? invited[0];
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
    choices.push({
      id: "pav_kiss_guest",
      tone: "intimate",
      label: `Pull ${highAffLady.name} close for a bold pavilion kiss`,
      prompt: `*Right beneath everyone's watching eyes, you hook a finger under ${highAffLady.name}'s chin and kiss her deeply before letting her catch her breath.*`,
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

  // Already gated by invited guests
  return choices.map((ch) => {
    if (ch.id === "pav_kiss_guest" || ch.id === "pav_fade_curtains") {
      return { ...ch, req: undefined };
    }
    return ch;
  });
}

export function getGlobalStoryFlagList(state: GameState): string[] {
  return state.storyFlags ?? [];
}
