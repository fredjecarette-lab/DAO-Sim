// ---------------------------------------------------------------------------
// CHAPTER VIII · The Velvet Throne (Soul Transformation → Void Tribulation) — days 8–14
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH08: MainStoryChapterDef = {
  id: "ch8_velvet_throne",
  chapterNum: 8,
  title: "Chapter VIII · The Velvet Throne",
  realmTheme: "Soul Transformation → Void Tribulation · Velvet Abyss Citadel",
  unlockSummary: "Velvet Abyss Citadel · Cardinal Yin's coup · The lantern of erased souls",
  beats: [
    {
      id: "ch8_b1",
      title: "The Hidden Bloodline",
      narrator:
        "The Velvet Abyss is a city of silk, smoke and teeth, ruled for twelve centuries by Empress Ye Mo. Its newest legend is Ye Xuan: a foundling raised by Cardinal Yin, who learned at nineteen that a demon-emperor's blood runs in his veins and that he is destined to overthrow the throne that wronged his ancestors. You know this story too: the hidden bloodline, the wise mentor, the tyrant on the throne. What it never says is who hid the bloodline, who raised the boy, and who profits when he wins. Through Fate Sight, the Cardinal's thread runs straight up into the clouds.",
      objectiveLabel: "Mountain Gate Lv.4 and Soul Transformation, Layer 3",
      objectiveType: "layer",
      target: 66,
      more: 2,
      also: [{ objectiveType: "building", target: 4, targetId: "grand_gate" }],
      rewardInsight: 2,
      rewardStones: 2600,
      rewardResources: { demon_core: 10, ghost_willow: 6 },
    },
    {
      id: "ch8_b2",
      title: "A Fox in the Velvet Court",
      narrator:
        "Mei Ying, last scion of the nine-tailed foxes, meets you at the city gate wearing your own face, to see what you will do. You compliment the likeness and suggest the eyes are too kind. She drops the illusion, laughing. “Nine hundred years, and you are the first man who did not flinch.” She is the Empress's courtier and her rival, and the Script has written her as Ye Xuan's first conquest, which she finds deeply insulting. In exchange for your company she offers you the court: every whisper, every knife, every door.",
      objectiveLabel: "Hold 30 conversations in total and recruit 9 companions",
      objectiveType: "chats",
      target: 30,
      more: 5,
      also: [{ objectiveType: "recruited", target: 9 }],
      rewardInsight: 2,
      rewardStones: 2750,
      rewardPills: { lotusIncense: 2 },
    },
    {
      id: "ch8_b3",
      title: "The Ghost Bride's Lantern",
      narrator:
        "Shu Yao died at twenty-six on her wedding night, four centuries ago, and has walked the Abyss ever since with a soul-lantern in her hands. Inside it flicker the people the Script killed off the page: villains who had served their purpose, rivals who were inconvenient, girls who died so a hero could grieve. One light flares when it sees you. It was a disciple of Cloudpeak, she says: one who did not raise a sword against you. He has waited ten thousand years to tell you he is sorry he could not stop the others.",
      objectiveLabel: "Raise your life skills to a combined level 320",
      objectiveType: "life_total",
      target: 320,
      more: 12,
      rewardInsight: 2,
      rewardStones: 2900,
      rewardResources: { spirit_crystal: 10, phoenix_feather: 2 },
      choices: [
        {
          label: "[Immortal] Free every soul in the lantern",
          type: "right",
          r: 14,
          d: 0,
          fame: 16,
          setFlag: "lantern_souls_freed",
          outcomeText:
            "The lantern opens, and a thousand forgotten lights rise over the Abyss like a festival. Shu Yao watches them go and weeps for the first time in four hundred years. Afterward, she stays.",
        },
        {
          label: "[Heavenly Demon] Take their resentment as fuel against Heaven",
          type: "demon",
          r: 0,
          d: 16,
          infamy: 14,
          setFlag: "lantern_souls_devoured",
          outcomeText:
            "Every erased villain hates the Script as much as you do; you give that hatred a body. Your soul darkens and widens, and Shu Yao, who has always liked dangerous men, draws closer.",
        },
        {
          label: "[Fated Villain] Swear them in as your unseen witnesses",
          type: "neutral",
          r: 7,
          d: 8,
          influence: 16,
          setFlag: "lantern_souls_sworn",
          outcomeText:
            "The dead have nothing to do and see everything. By the next moon Cloudpeak has ears in every graveyard of the Nine Provinces, and Shu Yao keeps the ledger.",
        },
      ],
    },
    {
      id: "ch8_b4",
      title: "Dinner with the Empress",
      narrator:
        "Empress Ye Mo invites you to dinner on the night before the eclipse, with her executioner Yan Luo standing silent behind her chair. She knows about the coup. She knows about the boy. She has known for nineteen years and let it grow, because she wanted to see who held the leash. “You and I,” she says, pouring the wine herself, 'are the only two people in this city who have read the ending. The difference is that I intend to survive it.' Yan Luo says nothing at all, but his thread leans toward you like a blade toward a whetstone.",
      objectiveLabel: "Open 42 acupoints",
      objectiveType: "acupoints",
      target: 42,
      more: 3,
      rewardInsight: 2,
      rewardStones: 3050,
      rewardPills: { daoFruitPill: 1 },
    },
    {
      id: "ch8_b5",
      title: "The Coup at the Eclipse",
      narrator:
        "At the eclipse Ye Xuan storms the throne room exactly as written, his demon blood blazing, Cardinal Yin's legions at his back. Then he sees what you made sure he would see: the Cardinal's orders, in Gu Qingcheng's decoded cipher, naming him a disposable heir to be killed by the Tribunal the moment he took the throne. The hero stops in the middle of his own destiny. Cardinal Yin flees upward through a crack in the sky toward the Upper Realm, leaving behind a boy who was raised as a weapon and never told.",
      objectiveLabel: "Resolve 7 domains (Velvet Abyss Citadel)",
      objectiveType: "conquered",
      targetId: "velvet_abyss_citadel",
      target: 7,
      rewardInsight: 3,
      rewardStones: 3250,
      rewardResources: { void_essence: 6, dragon_scale: 10 },
      choices: [
        {
          label: "[Immortal] Release his destiny and give him back his own name",
          type: "right",
          r: 14,
          d: 0,
          fame: 18,
          setFlag: "ye_xuan_released",
          outcomeText:
            "The demon-emperor's fortune burns away and leaves a young man with his mother's eyes. Empress Ye Mo, who was ready to kill him, offers him a seat at her table instead.",
        },
        {
          label: "[Heavenly Demon] Harvest a bloodline Heaven spent nineteen years growing",
          type: "demon",
          r: 0,
          d: 16,
          infamy: 16,
          setFlag: "ye_xuan_harvested",
          outcomeText:
            "You drink the hidden bloodline's luck in a single breath. The Abyss bows, not to the Empress, not to the boy, but to the guest who walked out of the eclipse carrying their fortune.",
        },
        {
          label: "[Fated Villain] Seat him beside the Empress, both in your debt",
          type: "neutral",
          r: 7,
          d: 9,
          influence: 16,
          setFlag: "ye_xuan_exploited",
          outcomeText:
            "You broker a peace in which Ye Xuan wears a prince's crown, Ye Mo keeps her throne, and both of them owe you everything. The Velvet Abyss has two rulers now, and one master.",
        },
      ],
    },
    {
      id: "ch8_b6",
      title: "The Void Tribulation",
      narrator:
        "The Void Tribulation comes for you while the Abyss is still smoking, and it is the first one Heaven has bothered to write in person. Nine strokes of lightning fall, and each is a sentence: your crimes, your name, your end. Through the storm you glimpse Cardinal Yin's crack in the sky closing, and beyond it a citadel of white jade floating over the clouds: the Upper Realm, where an old man has been buying years with other people's stories. Mei Ying and Shu Yao guard your seclusion door and let no one through, Heaven included.",
      objectiveLabel: "Reach Void Tribulation",
      objectiveType: "realm",
      target: 8,
      more: 1,
      rewardInsight: 3,
      rewardStones: 3500,
      rewardScrolls: { breakTalisman: 2 },
    },
  ],
};
