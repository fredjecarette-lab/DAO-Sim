// ---------------------------------------------------------------------------
// CHAPTER XI · Crimson Eclipse (Mahayana → True Immortal) — months 2–3
// Chi Yue remembers the man who climbed past her ten thousand years ago; the Echo War.
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** Display names for the flags this chapter adds, and new wording for older ones that read too dark. */
export const CH11_FLAGS: Record<string, { label: string; desc: string }> = {
  chiyue_pact_free: { label: "Chi Yue's Pact: Freedom", desc: "You promised to free every fate, hers first of all." },
  chiyue_pact_feast: { label: "Chi Yue's Pact: The Reckoning", desc: "You promised her the hand that wrote her daughter's death." },
  chiyue_pact_pen: { label: "Chi Yue's Pact: The Pen", desc: "You promised her the pen, and she enjoyed the lie." },
  echoes_released: { label: "The Echoes Released", desc: "Eight destinies fell on the provinces they were stolen from, as an impossible spring." },
  echoes_harvested: { label: "The Last Sentence Swallowed", desc: "You swallowed the Script's last heroes whole, so it can never send them at anyone again." },
  echoes_exploited: { label: "The Echo Guard", desc: "Heaven's perfect heroes, unwritten, march under your banner to protect people." },
  ch11_echoes_bestowed: { label: "The Prizes Crowned", desc: "You gave the Echoes' eight destinies to the women the Script once wrote as prizes." },
};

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
        "Chi Lian has not answered her grandmother's voice in three hundred years, and on the road she tells you why: her mother climbed into the Eclipse after the old woman and never came down. Matriarch Chi Yue tore the sky open thirty thousand years ago trying to reach the Scribe, failed, and has lived in the wound ever since, outliving three Immortal Monarchs largely out of spite. “Ten thousand years ago a man climbed past her throne and reached the desk,” Chi Lian says, watching your face. “She has talked about nobody else since. She will like you. That is the problem.” You do not tell her that you remember a red throne in the dark, and a woman on it shouting something you did not stop to hear. The road to the Eclipse begins at your own Mountain Gate. Raise it to the sky.",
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
        "Lin Feng's Echo comes first, because Lin Feng came first. It is everything the original was supposed to be: no doubt, no sister to lose, no old soul in its ring, only a gold thread and a perfect sword aimed at your heart. However you dealt with the real Lin Feng, this one has never met you and hates you already, and it fights like a sentence being written. You meet it in the open, alone, because it came for you and not for them. Your people disagree and fight beside you anyway (unpredictably, and together), and the Echo has no lines for that. In the end it draws back into the red dark, unfinished, to wait for its brothers.",
      variants: [
        {
          flag: "lin_feng_exploited",
          narrator:
            "Lin Feng's Echo comes first, because Lin Feng came first. It is everything the original was supposed to be: no doubt, no sister to lose, no old soul in its ring, only a gold thread and a perfect sword aimed at your heart. The real Lin Feng is waiting for it. He has been climbing since Azure Mist on the years you let him grow, and he is no Son of Destiny now, only a very good swordsman who knows exactly what he owes you. “Let me,” he says. “I want to meet the man I was supposed to be.” The Echo fights like a sentence being written. Lin Feng fights like someone with a sister to go home to, and your people fight beside him (unpredictably, and together), and the Echo has no lines for any of it. In the end it draws back into the red dark, unfinished, to wait for its brothers.",
        },
        {
          flag: "lin_feng_released",
          narrator:
            "Lin Feng's Echo comes first, because Lin Feng came first. It is everything the original was supposed to be: no doubt, no sister to lose, no old soul in its ring, only a gold thread and a perfect sword aimed at your heart. Lin Yue looks at it once and says, very quietly, that it has her brother's face and none of his kindness. Far below, at that moment, the real Lin Feng sets down a hoe in a lotus field in Azure Mist and looks up at the sky, and does not know why. The Echo fights like a sentence being written. Your people fight like people (unpredictably, and together), and the Echo has no lines for that. In the end it draws back into the red dark, unfinished, to wait for its brothers.",
        },
        {
          flag: "lin_feng_harvested",
          narrator:
            "Lin Feng's Echo comes first, because Lin Feng came first. It is everything the original was supposed to be: no doubt, no sister to lose, no old soul in its ring, only a gold thread and a perfect sword aimed at your heart. Through Fate Sight you see what the Script has done: it has written a fresh copy of the luck you took back at Azure Mist, as if that fortune were not already spent on your sect's walls. You almost laugh. The Echo fights like a sentence being written. Your people fight like people (unpredictably, and together), and the Echo has no lines for that. When it breaks off into the red dark to wait for its brothers, it leaves the copy behind, and you take that too, because it is only fair.",
        },
      ],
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
        "Matriarch Chi Yue receives you on a throne of cooled red lightning at the bottom of the wound in the sky. She looks forty, has lived thirty thousand years, and looks you over the way she once looked over three Immortal Monarchs, unimpressed, until she stops. “You,” she says. “Ten thousand years ago you walked past this throne on your way up and did not so much as nod. You were the only one who ever got through. I watched the sky burn your mountain for whatever you did at the top.” Then she sees Chi Lian behind you, and for one moment the oldest rebel in the world forgets to be terrifying. She names her price for the road: not treasure, not power, but a promise about what you will do when you hold the pen.",
      objectiveLabel: "Resolve all 10 domains (Crimson Eclipse Abyss)",
      objectiveType: "conquered",
      targetId: "crimson_eclipse_abyss",
      target: 10,
      rewardInsight: 3,
      rewardStones: 8100,
      rewardResources: { chaos_ore: 8, demon_core: 16 },
      choices: [
        {
          label: "Promise her every fate set free, hers first of all",
          type: "right",
          r: 16,
          d: 0,
          fame: 22,
          setFlag: "chiyue_pact_free",
          outcomeText:
            "“Fool,” she says, almost fondly. “I made the same promise once, on this throne, to a daughter I could not save.” She studies you through three slow breaths of the eclipse, then opens the road. Chi Lian takes her grandmother's hand, three hundred years late, and the oldest rebel in the world lets her.",
        },
        {
          label: "Promise her the hand that wrote her daughter's death",
          type: "demon",
          r: 0,
          d: 18,
          infamy: 20,
          setFlag: "chiyue_pact_feast",
          outcomeText:
            "Her laughter shakes the Abyss. “At last, someone honest.” For thirty thousand years she has wanted exactly one thing from the Scribe, and it is not an apology. You do not dress it up for her: she can have the hand, you get the pen, and anyone who objects can take it up with you both. She opens the road and follows you up it, as hungry as the day she tore the sky.",
        },
        {
          label: "Promise her the pen, smiling, and let her catch you lying",
          type: "neutral",
          r: 8,
          d: 10,
          influence: 20,
          setFlag: "chiyue_pact_pen",
          outcomeText:
            "She studies your smile as if it were a forged seal, then laughs in delight. “You are lying, and you are good at it. You were good at it ten thousand years ago, too.” She opens the road, and spends the whole climb plotting to snatch the pen before you can, which is exactly where you want her looking.",
        },
      ],
    },
    {
      id: "ch11_b3h",
      title: "The Road Up the Wound",
      narrator:
        "The road Chi Yue opens does not go up so much as inward: a stair of cooled red lightning that climbs through the wound in the sky, where every step is a page the Script tore out and threw away. You climb it for days. Chi Yue walks ahead and does not look back; Chi Lian walks beside her grandmother and pretends not to be holding her sleeve. On the third night, at a landing made of discarded endings, the old Matriarch finally speaks. “I tore this sky open to reach the Scribe,” she says, “and when I got here I had forgotten what I meant to say.” She looks at you. “You didn't forget, last time. That is what frightened it. Don't forget now.” Somewhere above, the half-step to immortality waits like the last stair in the dark.",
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
        "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. Su Qingxue meets Lin Feng's Echo a second time and cuts it down without hesitating; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands, while Dugu Xue and Feng Ling argue over who gets the war-god's. Every woman the Script wrote as a prize has chosen her own side, and her side is yours.",
      variants: [
        {
          flag: "duan_lie_exploited",
          narrator:
            "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. The real Duan Lie meets his own Echo at the head of the army you gave him, and the war-god discovers what it is like to fight a general who has something to lose; Dugu Xue and Feng Ling, cheated of him, take the Abyss's flank instead. Su Qingxue meets Lin Feng's Echo a second time and cuts it down; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands. Every woman the Script wrote as a prize, and every hero it wrote to kill you that you let live, has chosen a side. It is yours.",
        },
        {
          flag: "ye_xuan_exploited",
          narrator:
            "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. Ye Xuan rides out of the dark with the Velvet Abyss's host and both its crowns' banners, and runs his own Echo through with an expression of mild distaste, as if correcting a forged signature. Su Qingxue meets Lin Feng's Echo a second time and cuts it down; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands, while Dugu Xue and Feng Ling argue over the war-god's. Every woman the Script wrote as a prize, and every hero it wrote to kill you that you let live, has chosen a side. It is yours.",
        },
        {
          flag: "ye_xuan_released",
          narrator:
            "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. Ye Xuan, a young man with his mother's eyes and no destiny at all, rides at the head of the Velvet Abyss's host because Empress Ye Mo told him he could, and holds the line against his own perfect Echo for an hour on nothing but stubbornness. Su Qingxue meets Lin Feng's Echo a second time and cuts it down; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands. Every woman the Script wrote as a prize, and every hero it wrote to kill you that you let live, has chosen a side. It is yours.",
        },
        {
          flag: "qin_haoran_exploited",
          narrator:
            "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. Qin Haoran arrives with a letter in his sleeve asking where you would like his destiny pointed, and you point it at his Echo; Leng Shuang, who was written to marry them both, freezes the copy where it stands and lets the original finish it. Su Qingxue meets Lin Feng's Echo a second time and cuts it down; Chi Lian and Ming Yue drown Chu Tianming's in fire and music, while Dugu Xue and Feng Ling argue over the war-god's. Every woman the Script wrote as a prize, and every hero it wrote to kill you that you let live, has chosen a side. It is yours.",
        },
        {
          flag: "fang_yi_exploited",
          narrator:
            "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. Fang Yi, trembling, appraises every Echo on the field from behind a rock and marks each one's flaw in red ink, exactly as he marks forgeries for you each week; your court fights from his list. Su Qingxue meets Lin Feng's Echo a second time and cuts it down; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands, while Dugu Xue and Feng Ling argue over the war-god's. Every woman the Script wrote as a prize, and every hero it wrote to kill you that you let live, has chosen a side. It is yours.",
        },
        {
          flag: "mu_qingyang_exploited",
          narrator:
            "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. Behind your lines Mu Qingyang's cauldron boils day and night, and no one in your court stays wounded for long; his own Echo, with its heaven-sent cauldron, runs out of miracles first. Su Qingxue meets Lin Feng's Echo a second time and cuts it down; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands, while Dugu Xue and Feng Ling argue over the war-god's. Every woman the Script wrote as a prize, and every hero it wrote to kill you that you let live, has chosen a side. It is yours.",
        },
        {
          flag: "chu_tianming_exploited",
          narrator:
            "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. A wagon of destined treasures arrives at your camp the night before, with a grateful letter from Chu Tianming, who has no idea how his luck keeps tripping over your doorstep; your court goes into battle armed with his fortune. Su Qingxue meets Lin Feng's Echo a second time and cuts it down; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands, while Dugu Xue and Feng Ling argue over the war-god's. Every woman the Script wrote as a prize has chosen her own side, and her side is yours.",
        },
      ],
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
        "The Echoes are broken but one, and the last of them is gathering itself out past the edge of the Abyss, where you can feel it the way you feel weather. Your court makes camp on the red stone anyway, because they are your court, and nobody fights the Script's finest sentence on an empty stomach. Lin Yue has brought tea that tastes of the herb terrace. Su Qingxue sharpens her sword for the ninth time and admits she is not nervous. Chi Lian sits with her grandmother and they do not talk, which for them is a great deal of talking. Late in the night someone asks what you will do with the pen, and you find that you know, and that you are not going to say it yet. You do not sleep. Nobody makes you. In the morning the Hero of Ten Thousand Fates is waiting.",
      variants: [
        {
          flag: "chiyue_pact_free",
          narrator:
            "The Echoes are broken but one, and the last of them is gathering itself out past the edge of the Abyss, where you can feel it the way you feel weather. Your court makes camp on the red stone anyway, because nobody fights the Script's finest sentence on an empty stomach. Lin Yue has brought tea that tastes of the herb terrace. Su Qingxue sharpens her sword for the ninth time and admits she is not nervous. Chi Lian sits with her grandmother, holding hands like two girls on a wall, and Chi Yue asks her, very carefully, what she would like to be when every fate is free. Chi Lian does not know. Neither of them has ever been allowed to wonder. Late in the night someone asks what you will do with the pen, and you find that you know, and that you are not going to say it yet. In the morning the Hero of Ten Thousand Fates is waiting.",
        },
        {
          flag: "chiyue_pact_feast",
          narrator:
            "The Echoes are broken but one, and the last of them is gathering itself out past the edge of the Abyss, where you can feel it the way you feel weather. Your court makes camp on the red stone anyway, because nobody fights the Script's finest sentence on an empty stomach. Lin Yue has brought tea that tastes of the herb terrace. Su Qingxue sharpens her sword for the ninth time. By the fire Chi Yue tells Chi Lian, for the first time in three hundred years, how her mother died: which hero the Scribe wrote her death for, and what it wrote him to feel about it. Chi Lian listens without a word and then goes to sharpen her nails beside her grandmother. Late in the night someone asks what you will do with the pen, and you find that you know, and that you are not going to say it yet. In the morning the Hero of Ten Thousand Fates is waiting.",
        },
        {
          flag: "chiyue_pact_pen",
          narrator:
            "The Echoes are broken but one, and the last of them is gathering itself out past the edge of the Abyss, where you can feel it the way you feel weather. Your court makes camp on the red stone anyway, because nobody fights the Script's finest sentence on an empty stomach. Lin Yue has brought tea that tastes of the herb terrace. Su Qingxue sharpens her sword for the ninth time and admits she is not nervous. Chi Yue spends the evening pretending not to watch your sleeve, and Chi Lian spends it pretending not to watch her grandmother watch you. It is the most family either of them has had in centuries. Late in the night someone asks what you will do with the pen. Chi Yue leans in. You smile and say nothing, and she laughs until she has to wipe her eyes. In the morning the Hero of Ten Thousand Fates is waiting.",
        },
      ],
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
        "When seven Echoes have fallen, the eighth, Jiang Wuya's, gathers their broken destinies into itself and becomes something new: the Hero of Ten Thousand Fates, every Son of Destiny in a single body, the Script's last and finest sentence. It does not strike at once: the Script always lets its villain prepare, so that his fall will look fair. Cloudpeak spends the time the way it has spent every day since the ruins, Yan Ming at the anvil, Shen Lian at the furnace, Su Tang at the stove and you beside them, making by hand everything Heaven only ever handed out. It speaks with all their voices at once. “The villain dies,” it says. “It is written.” You heard those words once before, in a burning hall ten thousand years ago, from the mouths of children you had raised. That night you did not answer them. This time you do. When it falls, eight destinies spill across the Abyss like a broken string of suns.",
      variants: [
        {
          flag: "jiang_wuya_released",
          narrator:
            "When seven Echoes have fallen, the eighth, Jiang Wuya's, gathers their broken destinies into itself and becomes the Hero of Ten Thousand Fates, every Son of Destiny in a single body. It does not strike at once: the Script always lets its villain prepare, so that his fall will look fair. Cloudpeak spends the time the way it has spent every day since the ruins, Yan Ming at the anvil, Shen Lian at the furnace, Su Tang at the stove and you beside them, making by hand everything Heaven only ever handed out. The real Jiang Wuya stands at your shoulder, ordinary and steady, and watches what Heaven meant him to become. “Was I going to be that?” he asks. “Yes.” He is quiet a moment. “Then thank you.” The Hero speaks with all their voices at once. “The villain dies. It is written.” You heard those words once before, in a burning hall ten thousand years ago, from the mouths of children you had raised. That night you did not answer them. This time you do, and a young man who was once its hero answers beside you. When it falls, eight destinies spill across the Abyss like a broken string of suns.",
        },
        {
          flag: "jiang_wuya_exploited",
          narrator:
            "When seven Echoes have fallen, the eighth, Jiang Wuya's, gathers their broken destinies into itself and becomes the Hero of Ten Thousand Fates, every Son of Destiny in a single body. It does not strike at once: the Script always lets its villain prepare, so that his fall will look fair. Cloudpeak spends the time the way it has spent every day since the ruins, Yan Ming at the anvil, Shen Lian at the furnace, Su Tang at the stove and you beside them, making by hand everything Heaven only ever handed out. The real Jiang Wuya, who spent a year tearing his grandfather's work apart with Heaven's own fury, draws his sword beside yours and looks at his perfect copy with open contempt. “It still believes every word,” he says. “I used to.” The Hero speaks with all their voices at once. “The villain dies. It is written.” You heard those words once before, in a burning hall ten thousand years ago, from the mouths of children you had raised. That night you did not answer them. This time you do. When it falls, eight destinies spill across the Abyss like a broken string of suns.",
        },
        {
          flag: "ch9_wuya_bride",
          narrator:
            "When seven Echoes have fallen, the eighth, Jiang Wuya's, gathers their broken destinies into itself and becomes the Hero of Ten Thousand Fates, every Son of Destiny in a single body. It does not strike at once: the Script always lets its villain prepare, so that his fall will look fair. Cloudpeak spends the time the way it has spent every day since the ruins, Yan Ming at the anvil, Shen Lian at the furnace, Su Tang at the stove and you beside them, making by hand everything Heaven only ever handed out. Its first act is to look for its bride. Shen Yi steps out of your ranks, sword drawn, and the Script's finest sentence falters for the length of a breath, because it has met this scene before and lost it. The Hero speaks with all their voices at once. “The villain dies. It is written.” You heard those words once before, in a burning hall ten thousand years ago, from the mouths of children you had raised. That night you did not answer them. This time you do. When it falls, eight destinies spill across the Abyss like a broken string of suns.",
        },
      ],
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
          label: "Scatter all eight destinies over the provinces they were stolen from",
          type: "right",
          r: 18,
          d: 0,
          fame: 26,
          setFlag: "echoes_released",
          outcomeText:
            "The light falls on the Nine Provinces as a gentle, impossible spring: on burned villages, on graves, on fields that fed heroes and were never thanked. Somewhere below, eight young men who were once heroes look up at the same moment and feel, for no reason they can name, free.",
        },
        {
          label: "Swallow the Script's last sentence whole, so it is never written again",
          type: "demon",
          r: 0,
          d: 20,
          infamy: 24,
          setFlag: "echoes_harvested",
          outcomeText:
            "You take all eight at once and keep them. For a moment you carry every hero's story inside you and understand why the Scribe loved them: they were so easy to love, and so expensive. Then they are simply yours. The Script has nothing left to send against anyone's village again, and if that makes you the strongest man alive, you can live with it.",
        },
        {
          label: "Unwrite the eight and give them a banner: Heaven's heroes as your guard",
          type: "neutral",
          r: 9,
          d: 10,
          influence: 24,
          setFlag: "echoes_exploited",
          outcomeText:
            "Heaven's perfect heroes kneel to you, still perfect, now unwritten, with nothing in their heads but the first honest order they have ever been given: guard the people behind you. Wherever you go next, the Script's own last sentence marches ahead of you, carrying your banner and saluting your companions, who find this hilarious.",
        },
        {
          label: "Give each destiny to the woman the Script once wrote as its prize",
          type: "neutral",
          r: 10,
          d: 8,
          influence: 22,
          setFlag: "ch11_echoes_bestowed",
          outcomeText:
            "Eight destinies, eight women the Script wrote as rewards, and you hand each the luck that was meant to win her. Su Qingxue's sword hums with a hero's fortune; Chi Lian tucks Chu Tianming's into her sleeve like a stolen sweet; Leng Shuang weighs Qin Haoran's and decides to keep it. For one breath the Script tries to rewrite them all as heroines, and cannot catch a single one.",
        },
      ],
    },
    {
      id: "ch11_b6",
      title: "True Immortal",
      narrator:
        "You cross the Half-Step and then the last mortal threshold in one long seclusion at the edge of the wound, while Chi Yue keeps watch and, to everyone's astonishment, tells Chi Lian bedtime stories about the sky; once, when she thinks you are asleep, the story is about a young man who climbed past her ten thousand years ago and never came back down. When you rise as a True Immortal, the Crimson Eclipse finally opens all the way. Beyond it there is no sky, no void and no stars, only shelves, endless and quiet, and the smell of ink. Somewhere among them, a pen has stopped writing.",
      variants: [
        {
          flag: "echoes_released",
          narrator:
            "You cross the Half-Step and then the last mortal threshold in one long seclusion at the edge of the wound, while Chi Yue keeps watch and, to everyone's astonishment, tells Chi Lian bedtime stories about the sky. Far below, the provinces have an early spring that no almanac predicted, and every burned village the heroes passed through puts out green. When you rise as a True Immortal, the Crimson Eclipse finally opens all the way. Beyond it there is no sky, no void and no stars, only shelves, endless and quiet, and the smell of ink. Somewhere among them, a pen has stopped writing.",
        },
        {
          flag: "echoes_harvested",
          narrator:
            "You cross the Half-Step and then the last mortal threshold in one long seclusion at the edge of the wound, while Chi Yue keeps watch and, to everyone's astonishment, tells Chi Lian bedtime stories about the sky. Eight heroes' fortunes settle into your Dao like stones into a riverbed, and some nights you dream their endings, and wake, and go back to work. When you rise as a True Immortal, the Crimson Eclipse finally opens all the way. Beyond it there is no sky, no void and no stars, only shelves, endless and quiet, and the smell of ink. Somewhere among them, a pen has stopped writing.",
        },
        {
          flag: "echoes_exploited",
          narrator:
            "You cross the Half-Step and then the last mortal threshold in one long seclusion at the edge of the wound. Eight unwritten heroes stand guard at your door in perfect silence, and Chi Yue, who finds them unbearably tidy, tells Chi Lian bedtime stories about the sky just loudly enough to make them listen. When you rise as a True Immortal, the Crimson Eclipse finally opens all the way. Beyond it there is no sky, no void and no stars, only shelves, endless and quiet, and the smell of ink. Your Echo guard steps forward first, as if they know the way. Somewhere among the shelves, a pen has stopped writing.",
        },
        {
          flag: "ch11_echoes_bestowed",
          narrator:
            "You cross the Half-Step and then the last mortal threshold in one long seclusion at the edge of the wound, while eight women carrying eight heroes' destinies take turns at your door and argue about whose turn it is. Chi Yue keeps watch over all of them and, to everyone's astonishment, tells Chi Lian bedtime stories about the sky. When you rise as a True Immortal, the Crimson Eclipse finally opens all the way. Beyond it there is no sky, no void and no stars, only shelves, endless and quiet, and the smell of ink. Somewhere among them, a pen has stopped writing.",
        },
      ],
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
