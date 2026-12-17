// ---------------------------------------------------------------------------
// CHAPTER X · The Starfall Oracle (Dao Sovereign → Mahayana) — weeks 4–6
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH10: MainStoryChapterDef = {
  id: "ch10_starfall_oracle",
  chapterNum: 10,
  title: "Chapter X · The Starfall Oracle",
  realmTheme: "Dao Sovereign → Mahayana Ascension · Starfall Celestial Court",
  unlockSummary: "Starfall Celestial Court · Saintess Xing Lan · The truth of your erased life",
  beats: [
    {
      id: "ch10_b1",
      title: "The Court Where Stars Are Kept",
      narrator:
        "The Starfall Celestial Court floats at the edge of the sky, a palace built on the bones of fallen stars, where every star still burning is somebody's destiny. Its guardians do not stop you. They were told to expect you five hundred years ago and seem mostly relieved; their master, Grand Astrologer Heng, is not, and he keeps the Saintess under guard in her observatory “for her protection”. The Saintess's tower stands at the very rim, where the sky thins to the colour of old paper, and if you listen you can hear, faintly, the sound of a pen. Open the last road for your court.",
      objectiveLabel: "Mountain Gate Lv.6 and Dao Sovereign, Layer 3",
      objectiveType: "building",
      targetId: "grand_gate",
      target: 6,
      also: [{ objectiveType: "layer", target: 84, more: 2 }],
      rewardInsight: 2,
      rewardStones: 5200,
      rewardResources: { phoenix_feather: 4, spirit_crystal: 14 },
    },
    {
      id: "ch10_b2",
      title: "Daughter of Destiny",
      narrator:
        "Saintess Xing Lan looks twenty-two and has looked twenty-two for five hundred years, because the Script cannot write her older until her story ends, and it has never let her story end. She is Heaven's Daughter of Destiny, the most beloved character it has ever written, and she can read every page, and she hates every line. “The margin in the ledger was mine,” she says. “And the letter in the snow, and the stars. I have been searching for the one character it could not finish.” Her thread is the brightest gold you have ever seen, and it is a chain.",
      objectiveLabel: "Resolve 9 domains (Starfall Celestial Court)",
      objectiveType: "conquered",
      targetId: "starfall_celestial_court",
      target: 9,
      rewardInsight: 3,
      rewardStones: 5500,
      rewardPills: { daoFruitPill: 1 },
      choices: [
        {
          label: "[Immortal] Cut her golden chain; she is no one's heroine",
          type: "right",
          r: 16,
          d: 0,
          fame: 22,
          setFlag: "xing_lan_unbound",
          outcomeText:
            "Her destiny falls away like a heavy robe. For the first time in five centuries Xing Lan feels herself grow one day older, and she laughs until she cries.",
        },
        {
          label: "[Heavenly Demon] Take the destiny she never wanted, with her blessing",
          type: "demon",
          r: 0,
          d: 18,
          infamy: 18,
          setFlag: "xing_lan_harvested",
          outcomeText:
            "“Take it,” she says. “All of it.” You do. Heaven's favourite daughter becomes a free woman with a sharp tongue, and you carry the brightest fortune the Script ever wrote.",
        },
        {
          label: "[Fated Villain] Propose a partnership: two readers, one Script",
          type: "neutral",
          r: 8,
          d: 10,
          influence: 20,
          setFlag: "xing_lan_allied",
          outcomeText:
            "She keeps her golden thread and her place in Heaven's favour, and uses both to lie to it on your behalf. The Script's beloved heroine is now your co-conspirator.",
        },
      ],
    },
    {
      id: "ch10_b3",
      title: "The Page With No Name",
      narrator:
        "Xing Lan opens the oldest volume in her tower and shows you what she read before Cang's scribes scraped it. Ten thousand years ago you did not merely refuse your role. You climbed beyond the sky to the desk where the Script is written, and laid your hand on the pen. The Scribe of Ten Thousand Fates, the hand behind every Correction, burned Cloudpeak for it and erased your name not only from history but from the Script itself. “That is why your thread is black and your page is blank,” she says. “You are the only person in the world it cannot write. It has been trying to write you back in ever since.”",
      objectiveLabel: "Open 54 acupoints",
      objectiveType: "acupoints",
      target: 54,
      more: 3,
      rewardInsight: 3,
      rewardStones: 5800,
      rewardScrolls: { phoenixScroll: 1, insightScroll: 2 },
    },
    {
      id: "ch10_b4",
      title: "Why You Were Reborn",
      narrator:
        "The rest of the truth is worse, and Xing Lan tells it gently. Your rebirth in the ruins was not luck. The Scribe wrote it: a starved mortal body, a burned sect, a villain's role, and a procession of heroes, each one a word in a single sentence meant to end with your death. Die inside the Script, and your name is written again, and you belong to it. Lin Feng, Chu Tianming, Fang Yi and all the rest were words in that sentence. However you dealt with them, it was never finished. The Scribe is running out of words.",
      objectiveLabel: "Raise your life skills to a combined level 520",
      objectiveType: "life_total",
      target: 520,
      more: 12,
      rewardInsight: 3,
      rewardStones: 6100,
      rewardResources: { world_tree_bark: 4, heartwood_seed: 2 },
    },
    {
      id: "ch10_b5",
      title: "The Scribe Answers",
      narrator:
        "The next night every star in the Court goes out at once. When they return, they hang in eight new constellations, each shaped like a young man with a sword: Lin Feng, Chu Tianming, Fang Yi, Mu Qingyang, Qin Haoran, Duan Lie, Ye Xuan, Jiang Wuya. “Echoes,” Xing Lan whispers. “It is going to write them all again: flawless, untouched by whatever you did to them. One last sentence.” Your court gathers without being called: healers checking their medicine chests, assassins sharpening knives, and Ye Wan'er smiling as if she has finally been promised a good seat.",
      objectiveLabel: "Reach Combat Lv.65 and recruit 20 companions",
      objectiveType: "combat_level",
      target: 65,
      more: 2,
      also: [{ objectiveType: "recruited", target: 20 }],
      rewardInsight: 3,
      rewardStones: 6400,
      rewardPills: { breakPill: 2, purifyPill: 1 },
    },
    {
      id: "ch10_b6",
      title: "Mahayana Ascension",
      narrator:
        "You ascend to Mahayana beneath eight hostile constellations, and as the breakthrough ends the old scar across the sky (the Crimson Eclipse, the wound you have looked at every night since Chi Lian's hot springs) opens a fraction wider. Out of it comes a woman's laughter, very old and very pleased. “Thirty thousand years,” says a voice that makes Chi Lian, far below in her Gorge, drop her wine cup. “Thirty thousand years I have waited for someone else to get this far. Come up, little villain. Bring my granddaughter.”",
      objectiveLabel: "Break through to Mahayana Ascension",
      objectiveType: "realm",
      target: 10,
      more: 1,
      rewardInsight: 3,
      rewardStones: 7000,
      rewardResources: { chaos_ore: 6, void_essence: 12 },
    },
  ],
};
