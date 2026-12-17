// ---------------------------------------------------------------------------
// CHAPTER XI · Crimson Eclipse (Mahayana → True Immortal) — months 2–3
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH11: MainStoryChapterDef = {
  id: "ch11_crimson_eclipse",
  chapterNum: 11,
  title: "Chapter XI · Crimson Eclipse",
  realmTheme: "Mahayana Ascension → True Immortal · Crimson Eclipse Abyss",
  unlockSummary: "Crimson Eclipse Abyss · Matriarch Chi Yue · The Echoes of the Sons of Destiny",
  beats: [
    {
      id: "ch11_b1",
      title: "The Grandmother's Door",
      narrator:
        "Chi Lian has not spoken to her grandmother in three hundred years, and on the road she tells you why. Matriarch Chi Yue tore the sky open thirty thousand years ago trying to reach the Scribe, failed, and has lived in the wound ever since, outliving three Immortal Monarchs largely out of spite. “She will like you,” Chi Lian says darkly. “That is the problem.” The road to the Eclipse begins at your own Mountain Gate. Raise it to the sky.",
      objectiveLabel: "Mountain Gate Lv.7 and Mahayana Ascension, Layer 3",
      objectiveType: "building",
      targetId: "grand_gate",
      target: 7,
      also: [{ objectiveType: "layer", target: 93, more: 2 }],
      rewardInsight: 2,
      rewardStones: 7300,
      rewardResources: { phoenix_feather: 6, wutong_wood: 8 },
    },
    {
      id: "ch11_b2",
      title: "The First Echo",
      narrator:
        "Lin Feng's Echo comes first, because Lin Feng came first. It is everything the original was supposed to be: no doubt, no sister to lose, no old soul in its ring, only a gold thread and a perfect sword aimed at your heart. However you dealt with the real Lin Feng, this one has never met you and hates you already. It fights like a sentence being written. Your people fight like people (unpredictably, and together), and the Echo has no lines for that.",
      objectiveLabel: "Reach Combat Lv.72",
      objectiveType: "combat_level",
      target: 72,
      more: 2,
      rewardInsight: 2,
      rewardStones: 7700,
      rewardScrolls: { thunderWard: 2, breakTalisman: 2 },
    },
    {
      id: "ch11_b3",
      title: "Matriarch Chi Yue",
      narrator:
        "Matriarch Chi Yue receives you on a throne of cooled red lightning at the bottom of the wound in the sky. She looks forty, has lived thirty thousand years, and examines you like a jeweller who has seen too many fakes. “Everyone who reaches me wants the road to the Scribe,” she says. “Few survive the first step.” Then she sees Chi Lian behind you, and for one moment the oldest rebel in the world forgets to be terrifying. She names her price for the road: not treasure, not power, but a promise about what you will do when you hold the pen.",
      objectiveLabel: "Resolve all 10 domains (Crimson Eclipse Abyss)",
      objectiveType: "conquered",
      targetId: "crimson_eclipse_abyss",
      target: 10,
      rewardInsight: 3,
      rewardStones: 8100,
      rewardResources: { chaos_ore: 8, demon_core: 16 },
      choices: [
        {
          label: "[Immortal] Promise to free every fate, hers included",
          type: "right",
          r: 16,
          d: 0,
          fame: 22,
          setFlag: "chiyue_pact_free",
          outcomeText:
            "“Fool,” she says, almost fondly. “I made the same promise once.” She opens the road. Chi Lian takes her grandmother's hand for the first time in three centuries.",
        },
        {
          label: "[Heavenly Demon] Promise her a share of the Scribe's remains",
          type: "demon",
          r: 0,
          d: 18,
          infamy: 20,
          setFlag: "chiyue_pact_feast",
          outcomeText:
            "Her laughter shakes the Abyss. “At last, someone honest.” She opens the road and follows you up it, as hungry as the day she tore the sky.",
        },
        {
          label: "[Fated Villain] Promise her the pen, and let her believe you",
          type: "neutral",
          r: 8,
          d: 10,
          influence: 20,
          setFlag: "chiyue_pact_pen",
          outcomeText:
            "She studies your smile for a long time, then laughs in delight. “You are lying, and you are good at it. Fine. I want to see how this ends.” She opens the road.",
        },
      ],
    },
    {
      id: "ch11_b3h",
      title: "The Road Up the Wound",
      narrator:
        "The road Chi Yue opens does not go up so much as inward: a stair of cooled red lightning that climbs through the wound in the sky, where every step is a page the Script tore out and threw away. You climb it for days. Chi Yue walks ahead and does not look back; Chi Lian walks beside her grandmother and pretends not to be holding her sleeve. On the third night, at a landing made of discarded endings, the old Matriarch finally speaks. “I tore this sky open to reach the Scribe,” she says, “and when I got here I had forgotten what I meant to say.” She looks at you. “Don't forget yours.” Somewhere above, the half-step to immortality waits like the last stair in the dark.",
      objectiveLabel: "Break through to Half-Step Immortal",
      objectiveType: "realm",
      target: 11,
      more: 1,
      rewardInsight: 3,
      rewardStones: 8300,
      rewardPills: { tribulationPill: 1 },
    },
    {
      id: "ch11_b4",
      title: "The Echo War",
      narrator:
        "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. Su Qingxue cuts down Lin Feng's Echo without hesitating; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands, while Dugu Xue and Feng Ling argue over who gets the war-god's. Every woman the Script wrote as a prize has chosen her own side, and her side is yours.",
      objectiveLabel: "Half-Step Immortal, Layer 3; 25 bond scenes in all; 24 recruited",
      objectiveType: "bond_scenes",
      target: 25,
      more: 1,
      also: [{ objectiveType: "recruited", target: 24 }, { objectiveType: "layer", target: 102 }],
      rewardInsight: 3,
      rewardStones: 8600,
      rewardPills: { daoFruitPill: 2 },
    },
    {
      id: "ch11_b4h",
      title: "The Night Before the Last Sentence",
      narrator:
        "The Echoes are broken but one, and the last of them is gathering itself out past the edge of the Abyss, where you can feel it the way you feel weather. Your court makes camp on the red stone anyway, because they are your court, and nobody fights the Script's finest sentence on an empty stomach. Lin Yue has brought tea that tastes of the herb terrace. Su Qingxue sharpens her sword for the ninth time and admits she is not nervous. Chi Lian sits with her grandmother and they do not talk, which for them is a great deal of talking. Late in the night someone asks what you will do with the pen, and you find that you know, and that you are not going to say it yet. In the morning the Hero of Ten Thousand Fates is waiting.",
      objectiveLabel: "Reach Half-Step Immortal, Layer 5",
      objectiveType: "layer",
      target: 104,
      more: 2,
      rewardInsight: 3,
      rewardStones: 8900,
      rewardResources: { demon_core: 10 },
    },
    {
      id: "ch11_b5",
      title: "The Hero of Ten Thousand Fates",
      narrator:
        "When seven Echoes have fallen, the eighth, Jiang Wuya's, gathers their broken destinies into itself and becomes something new: the Hero of Ten Thousand Fates, every Son of Destiny in a single body, the Script's last and finest sentence. It speaks with all their voices at once. “The villain dies,” it says. “It is written.” You heard those words once before, in a burning hall ten thousand years ago. This time you answer them. When it falls, eight destinies spill across the Abyss like a broken string of suns.",
      objectiveLabel: "Half-Step Immortal, Layer 7; life skills at combined level 750; all 60 acupoints",
      objectiveType: "life_total",
      target: 750,
      more: 12,
      also: [{ objectiveType: "acupoints", target: 60 }, { objectiveType: "layer", target: 106 }],
      rewardInsight: 3,
      rewardStones: 9200,
      rewardResources: { world_tree_bark: 6, heartwood_seed: 4 },
      choices: [
        {
          label: "[Immortal] Release all eight destinies to the world below",
          type: "right",
          r: 18,
          d: 0,
          fame: 26,
          setFlag: "echoes_released",
          outcomeText:
            "The light falls on the Nine Provinces as a gentle, impossible spring. Somewhere below, eight young men who were once heroes look up at the same moment and feel, for no reason they can name, free.",
        },
        {
          label: "[Heavenly Demon] Devour the Script's last sentence",
          type: "demon",
          r: 0,
          d: 20,
          infamy: 24,
          setFlag: "echoes_harvested",
          outcomeText:
            "You take all eight at once. For a moment you carry every hero's story inside you and understand why the Scribe loved them. Then they are simply yours.",
        },
        {
          label: "[Fated Villain] Bind them as your Echo guard",
          type: "neutral",
          r: 9,
          d: 10,
          influence: 24,
          setFlag: "echoes_exploited",
          outcomeText:
            "Heaven's perfect heroes kneel to you, still perfect, now unwritten. Wherever you go next, the Script's own last sentence marches ahead of you, carrying your banner.",
        },
      ],
    },
    {
      id: "ch11_b6",
      title: "True Immortal",
      narrator:
        "You cross the Half-Step and then the last mortal threshold in one long seclusion at the edge of the wound, while Chi Yue keeps watch and, to everyone's astonishment, tells Chi Lian bedtime stories about the sky. When you rise as a True Immortal, the Crimson Eclipse finally opens all the way. Beyond it there is no sky, no void and no stars, only shelves, endless and quiet, and the smell of ink. Somewhere among them, a pen has stopped writing.",
      objectiveLabel: "Break through to True Immortal",
      objectiveType: "realm",
      target: 12,
      more: 1,
      rewardInsight: 3,
      rewardStones: 10000,
      rewardResources: { chaos_ore: 10, phoenix_feather: 8 },
    },
  ],
};
