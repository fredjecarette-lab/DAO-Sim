// ---------------------------------------------------------------------------
// CHAPTER XII · The Pen of Heaven (True Immortal → Eternal Dao Monarch) — month 3+
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH12: MainStoryChapterDef = {
  id: "ch12_pen_of_heaven",
  chapterNum: 12,
  title: "Chapter XII · The Pen of Heaven",
  realmTheme: "True Immortal → Eternal Dao Monarch · Beyond the Sky",
  unlockSummary: "The Scribe's Library · The Pen of Heaven · Your ending",
  beats: [
    {
      id: "ch12_b1",
      title: "The Library Beyond the Sky",
      narrator:
        "The library beyond the sky has no walls and no end. Every book on its shelves is a life, and every life is written in the same patient hand. You find Lin Yue's book, and Su Tang's, and those of the three outer disciples who chased a girl up your stair on the first evening. Your companions walk the aisles beside you, reading their own pages in silence; some weep, some laugh, and Ye Wan'er tears a page out of hers and eats it. Deeper in, the shelves grow older, and the sound of the pen returns.",
      objectiveLabel: "Reach True Immortal, Layer 3",
      objectiveType: "layer",
      target: 111,
      more: 2,
      rewardInsight: 3,
      rewardStones: 10500,
      rewardScrolls: { worldTreeScroll: 1 },
    },
    {
      id: "ch12_b2",
      title: "Your Book",
      narrator:
        "On a lectern at the centre of the library lies a book with a scraped cover. Inside, the first page is blank; the last page is fresh, the ink still wet: “And the villain, having come at last to the Pen's door, fell there, and was written.” A Heart Demon that belongs to no threshold rises out of the paper wearing every face you have defeated, then your own old face, then young Cang's with the torch. It asks whether you are certain you are not the villain. You answer it.",
      objectiveLabel: "Reach True Immortal, Layer 6",
      objectiveType: "layer",
      target: 114,
      more: 2,
      rewardInsight: 3,
      rewardStones: 11000,
      rewardPills: { purifyPill: 2, daoFruitPill: 1 },
    },
    {
      id: "ch12_b3",
      title: "The Scribe of Ten Thousand Fates",
      narrator:
        "The Scribe waits at its desk. It has no face of its own; it wears borrowed ones that flicker as it speaks: Elder Mo, Cardinal Yin, Patriarch Cang, a younger Xing Lan, and, longest of all, yours. Its voice is the scratch of a pen. “I gave every era a hero,” it says. “I gave every hero a villain. A world without a story does not know what it is for, Sovereign. You have read my work. Tell me you could have written it better.” Behind you, your whole court fills the aisle and does not move.",
      objectiveLabel: "Gather 25 companions and reach True Immortal, Layer 7",
      objectiveType: "recruited",
      target: 25,
      also: [{ objectiveType: "layer", target: 115, more: 1 }],
      rewardInsight: 3,
      rewardStones: 11800,
      rewardResources: { world_tree_bark: 8, chaos_ore: 10 },
    },
    {
      id: "ch12_b4",
      title: "The Final Correction",
      narrator:
        "The Scribe makes its last Correction the way it made its first: not against you, but against the people who love you. One by one, through Fate Sight, you watch your companions' threads turn black (healers and assassins, saintesses and schemers, every sworn brother and every beloved) exactly as your disciples' threads turned ten thousand years ago. You do not move. You trust them. And one by one, without a word from you, they cut the black from their own threads and step closer to your side. For the first time in all of history, the pen hesitates.",
      objectiveLabel: "Share 35 bond scenes in all and reach True Immortal, Layer 8",
      objectiveType: "bond_scenes",
      target: 35,
      more: 1,
      also: [{ objectiveType: "layer", target: 116 }],
      rewardInsight: 3,
      rewardStones: 12600,
      rewardPills: { daoFruitPill: 2 },
    },
    {
      id: "ch12_b5",
      title: "Ink Runs Dry",
      narrator:
        "The Scribe does not fall like a hero or a villain. It simply runs out (of words, of heroes, of Corrections) and sits back from its desk, smaller than it was: a tired hand that has been writing for longer than the world has had a name. “Then you write it,” it says, and the borrowed faces fade until there is no face at all. On the desk lies the Pen of Heaven, a plain brush of black bamboo, still wet. Your Qi climbs toward the peak of True Immortality, and the brush leans toward your hand.",
      objectiveLabel: "Reach True Immortal Peak (Layer 9)",
      objectiveType: "layer",
      target: 117,
      more: 1,
      rewardInsight: 3,
      rewardStones: 13500,
      rewardScrolls: { phoenixScroll: 2, worldTreeScroll: 1 },
    },
    {
      id: "ch12_b6",
      title: "The Pen of Heaven",
      narrator:
        "You become an Eternal Dao Monarch with the Pen of Heaven in your hand, and the library holds its breath. Every life ever written waits on the shelves to see what you will do. Your court stands behind you: the girl you saved on the broken stair, the woman who came to watch, the assassin who never struck, the Saintess who wrote in your margins. Ten thousand years ago you reached for this brush and lost everything. Now it is yours. Write the ending.",
      objectiveLabel: "Ascend to Eternal Dao Monarch",
      objectiveType: "realm",
      target: 13,
      more: 1,
      rewardInsight: 3,
      rewardStones: 15000,
      choices: [
        {
          label: "[Immortal] Break the pen. Let fate be free for everyone.",
          type: "right",
          r: 40,
          d: 0,
          fame: 100,
          setFlag: "ending_pen_broken",
          outcomeText:
            "The brush snaps with a sound like a spring thaw. Across the Nine Provinces every thread (gold, red, grey and black) goes pale and quiet and free. No one will ever be a hero or a villain again unless they choose to be. You walk home to Cloudpeak with your court, and for the first time in two lives, nobody knows what happens next.",
        },
        {
          label: "[Heavenly Demon] Devour the Script. Become the Dao.",
          type: "demon",
          r: 0,
          d: 40,
          infamy: 100,
          setFlag: "ending_script_devoured",
          outcomeText:
            "You consume the Script page by page, every life and every ending, until there is no author left but you. Heaven's laws rewrite themselves in your voice. The Nine Provinces wake beneath a new sky and a new god, and your court kneels gladly in its shadow.",
        },
        {
          label: "[Fated Villain] Keep the pen, and write yourself the hero of every story",
          type: "neutral",
          r: 20,
          d: 20,
          influence: 100,
          setFlag: "ending_pen_kept",
          outcomeText:
            "You tuck the Pen of Heaven into your sleeve and smile your gentlest smile. Below, the world goes on as before (heroes rise, villains fall), except that every story, in every era, now ends well for one courteous young master from Cloudpeak. No one will ever know. That is the point.",
        },
      ],
    },
  ],
};
