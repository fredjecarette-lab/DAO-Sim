// ---------------------------------------------------------------------------
// CHAPTER XII · The Pen of Heaven (True Immortal → Eternal Dao Monarch) — month 3+
// The Scribe who wrote his first fall. Three endings, each a corrupt system beaten.
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** New wording for the endings' flags, so none of them reads as a tyrant's. */
export const CH12_FLAGS: Record<string, { label: string; desc: string }> = {
  ending_pen_broken: { label: "Ending: The Pen Broken", desc: "You broke the Pen of Heaven; fate is free for everyone." },
  ending_script_devoured: { label: "Ending: The New Dao", desc: "You devoured the Script and became a Dao that feeds on no one." },
  ending_pen_kept: { label: "Ending: The Hidden Author", desc: "You kept the pen, and every story now ends well, and no one knows who writes them." },
};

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
        "The library beyond the sky has no walls and no end. Every book on its shelves is a life, and every life is written in the same patient hand. You find Lin Yue's book, and Su Tang's, and those of the three Lin clan swordsmen who chased a girl up your stair on the first evening. Your companions walk the aisles beside you, reading their own pages in silence; some weep, some laugh, and Ye Wan'er tears a page out of hers and eats it. Deeper in, the shelves grow older, until you reach a row of small books bound in the blue cord Cloudpeak once used for its disciples' first lessons. You know every name on every spine. Each one falls open at the same page: a night, a hall, a torch. You put them back very carefully, one by one. Ahead, the sound of the pen returns.",
      variants: [
        {
          flag: "lin_yue_sheltered",
          narrator:
            "The library beyond the sky has no walls and no end. Every book on its shelves is a life, and every life is written in the same patient hand. You find Lin Yue's book first. It falls open at the evening the Script set for her death, and the page is crossed through in a hand that is not the Scribe's; standing in the aisle, she realises that the evening you took her in was that evening, and she does not let go of your sleeve for some time. Your companions walk the aisles beside you, reading their own pages; some weep, some laugh, and Ye Wan'er tears a page out of hers and eats it. Deeper in, you reach a row of small books bound in the blue cord Cloudpeak once used for its disciples' first lessons. You know every name on every spine. Each falls open at the same page: a night, a hall, a torch. You put them back very carefully. Ahead, the sound of the pen returns.",
        },
        {
          flag: "lin_yue_anchor_held",
          narrator:
            "The library beyond the sky has no walls and no end. Every book on its shelves is a life, and every life is written in the same patient hand. You find Lin Yue's book first. Her pages as her brother's luck anchor end in a knot the Script pulled at for years and could never tighten, because the other end of the tether was in your hand. She reads it twice and then, without a word, ties the end of her sash to your sleeve. Your companions walk the aisles beside you, reading their own pages; some weep, some laugh, and Ye Wan'er tears a page out of hers and eats it. Deeper in, you reach a row of small books bound in the blue cord Cloudpeak once used for its disciples' first lessons. You know every name on every spine. Each falls open at the same page: a night, a hall, a torch. You put them back very carefully. Ahead, the sound of the pen returns.",
        },
        {
          flag: "lin_yue_rescued_by_villain",
          narrator:
            "The library beyond the sky has no walls and no end. Every book on its shelves is a life, and every life is written in the same patient hand. You find Lin Yue's book first. It records her rescue by “the demon of Cloudpeak”, and then, in a smaller and angrier hand, tries three times to cross it out. Lin Yue underlines it instead. Your companions walk the aisles beside you, reading their own pages; some weep, some laugh, and Ye Wan'er tears a page out of hers and eats it. Deeper in, the shelves grow older, until you reach a row of small books bound in the blue cord Cloudpeak once used for its disciples' first lessons. You know every name on every spine. Each falls open at the same page: a night, a hall, a torch. You put them back very carefully, one by one. Ahead, the sound of the pen returns.",
        },
      ],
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
        "On a lectern at the centre of the library lies a book with a scraped cover. Inside, the first page is blank; the last page is fresh, the ink still wet: “And the villain, having come at last to the Pen's door, fell there, and was written.” A Heart Demon that belongs to no threshold rises out of the paper wearing every face you have defeated, then your own old face, then young Cang's with the torch. It asks whether you are certain you are not the villain. It asks why, if you were innocent, you let them burn you. You answer it: because they were your children, and it was the story holding the torch. This time your voice does not shake.",
      variants: [
        {
          flag: "cang_released",
          narrator:
            "On a lectern at the centre of the library lies a book with a scraped cover. Inside, the first page is blank; the last page is fresh, the ink still wet: “And the villain, having come at last to the Pen's door, fell there, and was written.” A Heart Demon that belongs to no threshold rises out of the paper wearing every face you have defeated, then your own old face, then young Cang's with the torch. That face is wrong, and you know it at once: the last time you saw him he was very old, and forgiven, and holding your sleeve. The demon asks why, if you were innocent, you let them burn you. You answer it: because they were your children, and it was the story holding the torch. This time your voice does not shake.",
        },
        {
          flag: "cang_devoured",
          narrator:
            "On a lectern at the centre of the library lies a book with a scraped cover. Inside, the first page is blank; the last page is fresh, the ink still wet: “And the villain, having come at last to the Pen's door, fell there, and was written.” A Heart Demon that belongs to no threshold rises out of the paper wearing every face you have defeated, then your own old face, then young Cang's with the torch. Behind that face you hear the names you read aloud in the Verdict Hall, every one of them, and the demon flinches before you do. It asks why, if you were innocent, you let them burn you. You answer it: because they were your children, and it was the story holding the torch, and you have since collected the debt. This time your voice does not shake.",
        },
        {
          flag: "cang_kept",
          narrator:
            "On a lectern at the centre of the library lies a book with a scraped cover. Inside, the first page is blank; the last page is fresh, the ink still wet: “And the villain, having come at last to the Pen's door, fell there, and was written.” A Heart Demon that belongs to no threshold rises out of the paper wearing every face you have defeated, then your own old face, then young Cang's with the torch, though the real one is far below, signing a verdict that undoes another of his own. The demon asks why, if you were innocent, you let them burn you. You answer it: because they were your children, and it was the story holding the torch, and one of them is still working off the night. This time your voice does not shake.",
        },
        {
          flag: "ch9_cang_confessed",
          narrator:
            "On a lectern at the centre of the library lies a book with a scraped cover. Inside, the first page is blank; the last page is fresh, the ink still wet: “And the villain, having come at last to the Pen's door, fell there, and was written.” A Heart Demon that belongs to no threshold rises out of the paper wearing every face you have defeated, then your own old face, then young Cang's with the torch, though the real one is an old mortal now, carrying stones to a burned village. The demon asks why, if you were innocent, you let them burn you. You answer it: because they were your children, and it was the story holding the torch, and one of them has said so out loud, to everyone. This time your voice does not shake.",
        },
      ],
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
        "The Scribe waits at its desk. It has no face of its own; it wears borrowed ones that flicker as it speaks: Elder Mo, Cardinal Yin, Patriarch Cang, a younger Xing Lan, and, longest of all, yours. “I wrote your first fall,” it says, in the scratch of a pen, and then it reads your page aloud as it wrote it: an upstart who coveted Heaven's brush, who murdered his disciples in their beds, who was justly burned. Behind you your whole court fills the aisle. Lin Yue says “No” first, quite clearly, and then the others, one after another, until the library rings with it. The Scribe stops reading. “I gave every era a hero,” it says. “I gave every hero a villain. A world without a story does not know what it is for, Sovereign. Tell me you could have written it better.”",
      variants: [
        {
          flag: "xing_lan_allied",
          narrator:
            "The Scribe waits at its desk. It has no face of its own; it wears borrowed ones that flicker as it speaks: Elder Mo, Cardinal Yin, Patriarch Cang, a younger Xing Lan, and, longest of all, yours. “I wrote your first fall,” it says, in the scratch of a pen, and reads your page aloud as it wrote it: an upstart who coveted Heaven's brush, who murdered his disciples in their beds, who was justly burned. Xing Lan, still wearing the golden thread it trusts, steps out of your court and reads the true page over it from memory, word for word, louder. Then Lin Yue says “No”, and the others after her, until the library rings with it. The Scribe stops reading and looks at its favourite daughter, and every borrowed face on it stops flickering at once. “I gave every era a hero,” it says at last. “I gave every hero a villain. A world without a story does not know what it is for. Tell me you could have written it better.”",
        },
        {
          flag: "xing_lan_unbound",
          narrator:
            "The Scribe waits at its desk. It has no face of its own; it wears borrowed ones that flicker as it speaks: Elder Mo, Cardinal Yin, Patriarch Cang, a younger Xing Lan, and, longest of all, yours. “I wrote your first fall,” it says, in the scratch of a pen, and reads your page aloud as it wrote it: an upstart who coveted Heaven's brush, who murdered his disciples in their beds, who was justly burned. The young face it wears for Xing Lan flickers, because the real one beside you has a grey hair now and is visibly proud of it. Lin Yue says “No” first, quite clearly, and then the others, until the library rings with it. The Scribe stops reading. “I gave every era a hero,” it says. “I gave every hero a villain. A world without a story does not know what it is for, Sovereign. Tell me you could have written it better.”",
        },
        {
          flag: "ch10_xing_lan_ended",
          narrator:
            "The Scribe waits at its desk. It has no face of its own; it wears borrowed ones that flicker as it speaks: Elder Mo, Cardinal Yin, Patriarch Cang, a younger Xing Lan, and, longest of all, yours. “I wrote your first fall,” it says, in the scratch of a pen, and reads your page aloud as it wrote it: an upstart who coveted Heaven's brush, who murdered his disciples in their beds, who was justly burned, and who struck down Heaven's beloved Saintess at Starfall. “I am right here,” says Xing Lan, waving. The Scribe's pen skips. Then Lin Yue says “No”, and the others after her, until the library rings with it. “I gave every era a hero,” the Scribe says, more quietly. “I gave every hero a villain. A world without a story does not know what it is for. Tell me you could have written it better.”",
        },
      ],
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
        "The Scribe makes its last Correction the way it made its first: not against you, but against the people who love you. One by one, through Fate Sight, you watch your companions' threads turn black (healers and assassins, saintesses and schemers, every sworn brother and every beloved) exactly as your disciples' threads turned ten thousand years ago. You do not move. You did not move that night either, and you lost everything; you stand still now for the opposite reason. You trust them. And one by one, without a word from you, they cut the black from their own threads and step closer to your side. Above them all, the pen lifts from the page, and stays lifted.",
      variants: [
        {
          flag: "correction_shielded",
          narrator:
            "The Scribe makes its last Correction the way it made the one at your Golden Core: not against you, but against the people who love you. This time it comes for all of them at once, and you cannot stand in front of every one. Through Fate Sight you watch their threads turn black (healers and assassins, saintesses and schemers, every sworn brother and every beloved) exactly as your disciples' threads turned ten thousand years ago. You do not move. You trust them. They remember who stood in front of the sky for them, and one by one, without a word from you, they cut the black from their own threads and step in front of you instead. Above them all, the pen lifts from the page, and stays lifted.",
        },
        {
          flag: "correction_devoured",
          narrator:
            "The Scribe makes its last Correction the way it made its first: not against you, but against the people who love you. The word you swallowed at your Golden Core wakes, and reads you the sentence before it falls. One by one, through Fate Sight, you watch your companions' threads turn black (healers and assassins, saintesses and schemers, every sworn brother and every beloved) exactly as your disciples' threads turned ten thousand years ago. You do not move. You trust them. And one by one, without a word from you, they cut the black from their own threads and step closer to your side, while the Scribe's own ink, inside you, laughs. Above them all, the pen lifts from the page, and stays lifted.",
        },
        {
          flag: "correction_inverted",
          narrator:
            "The Scribe makes its last Correction the way it made its first: not against you, but against the people who love you. One by one, through Fate Sight, you watch your companions' threads turn black (healers and assassins, saintesses and schemers, every sworn brother and every beloved) exactly as your disciples' threads turned ten thousand years ago. You do not move. You trust them. The first to cut the black away is the companion Heaven chose for its staged betrayal at your Golden Core, who has done this once already and does it now with a grin. The rest follow, one by one, without a word from you, and step closer to your side. Above them all, the pen lifts from the page, and stays lifted.",
        },
      ],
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
        "The Scribe does not fall like a hero or a villain. It simply runs out (of words, of heroes, of Corrections) and sits back from its desk, smaller than it was: a tired hand that has been writing for longer than the world has had a name. “Then you write it,” it says, and the borrowed faces fade until there is no face at all. On the desk lies the Pen of Heaven, a plain brush of black bamboo, still wet. Ten thousand years ago your hand was on it for one heartbeat. Your Qi climbs toward the peak of True Immortality, and the brush leans toward your hand as if it remembers.",
      variants: [
        {
          flag: "chiyue_pact_feast",
          narrator:
            "The Scribe does not fall like a hero or a villain. It simply runs out (of words, of heroes, of Corrections) and sits back from its desk: a tired hand that has been writing for longer than the world has had a name. Chi Yue steps past you and takes that hand, the one that wrote her daughter's death, as you promised her she could, and the Scribe does not resist. “Then you write it,” it says to you, as its borrowed faces fade until there is no face at all. Chi Lian puts her arm round her grandmother and leads her away from the desk. On it lies the Pen of Heaven, a plain brush of black bamboo, still wet. Your Qi climbs toward the peak of True Immortality, and the brush leans toward your hand as if it remembers.",
        },
        {
          flag: "chiyue_pact_pen",
          narrator:
            "The Scribe does not fall like a hero or a villain. It simply runs out (of words, of heroes, of Corrections) and sits back from its desk: a tired hand that has been writing for longer than the world has had a name. “Then you write it,” it says, and the borrowed faces fade. The instant the Pen of Heaven lies free, Chi Yue lunges for it, thirty thousand years of wanting in one movement, and you catch her wrist an inch from the brush. Barely. She laughs until she has to sit down on the Scribe's own stool. “Worth a try,” she says. Your Qi climbs toward the peak of True Immortality, and the plain black bamboo brush leans toward your hand as if it remembers.",
        },
        {
          flag: "chiyue_pact_free",
          narrator:
            "The Scribe does not fall like a hero or a villain. It simply runs out (of words, of heroes, of Corrections) and sits back from its desk: a tired hand that has been writing for longer than the world has had a name. Chi Yue looks at it as she once looked at the sky before she tore it. “That's it?” she says. “Thirty thousand years, and that's it?” Chi Lian takes her hand. “Then you write it,” the Scribe tells you, and the borrowed faces fade until there is no face at all. On the desk lies the Pen of Heaven, a plain brush of black bamboo, still wet. You promised the old woman beside you that she would be free first, and you have not forgotten. Your Qi climbs toward the peak of True Immortality, and the brush leans toward your hand.",
        },
      ],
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
        "You become an Eternal Dao Monarch with the Pen of Heaven in your hand, and the library holds its breath. Every life ever written waits on the shelves to see what you will do. Your court stands behind you: the girl you saved on the broken stair, the woman who came to watch, the assassin who never struck, the Saintess who wrote in your margins, and a great many others the Script wrote as prizes, pawns and corpses, who came anyway. Ten thousand years ago you reached for this brush to stop it writing your children into murderers, and lost everything, and the world called you the villain for it. Nobody in this library is calling you that now. Write the ending.",
      objectiveLabel: "Ascend to Eternal Dao Monarch",
      objectiveType: "realm",
      target: 13,
      more: 1,
      rewardInsight: 3,
      rewardStones: 15000,
      choices: [
        {
          label: "Snap the pen across your knee, and let every fate be free",
          type: "right",
          r: 40,
          d: 0,
          fame: 100,
          setFlag: "ending_pen_broken",
          outcomeText:
            "The brush snaps with a sound like a spring thaw. Across the Nine Provinces every thread (gold, red, grey and black) goes pale and quiet and free. No sister will die to make a hero again; no one will be a hero or a villain unless they choose to be. You walk home to Cloudpeak with your court, and for the first time in two lives, nobody knows what happens next. That night you sleep until noon.",
        },
        {
          label: "Devour the Script, and become a Dao that feeds on no one",
          type: "demon",
          r: 0,
          d: 40,
          infamy: 100,
          setFlag: "ending_script_devoured",
          outcomeText:
            "You consume the Script page by page, every life and every ending, until there is no author left but you. Then you do what it never did: you stop eating. Heaven's laws rewrite themselves in your voice, and the first of them is that no one's fortune will ever again be paid for with someone else's life. The Nine Provinces wake beneath a new sky that asks nothing of them. Your court tries to kneel. You tell them not to be ridiculous.",
        },
        {
          label: "Keep the pen in your sleeve, and quietly write every story to end well",
          type: "neutral",
          r: 20,
          d: 20,
          influence: 100,
          setFlag: "ending_pen_kept",
          outcomeText:
            "You tuck the Pen of Heaven into your sleeve and smile your gentlest smile. Below, the world goes on as before (heroes rise, villains fall), except that in every era, now, the sister lives, the village stands, and the villain gets to go home for supper. No one will ever know who is writing. That is the point. And if a courteous young master from Cloudpeak writes himself a few good endings too, nobody is checking.",
        },
      ],
    },
  ],
};
