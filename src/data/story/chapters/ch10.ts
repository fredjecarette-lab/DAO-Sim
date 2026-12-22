// ---------------------------------------------------------------------------
// CHAPTER X · The Starfall Oracle (Dao Sovereign → Mahayana) — weeks 4–6
// Xing Lan, the other reader of the Script, tells him what was on his page.
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** Display names for the flags this chapter adds, and new wording for older ones. */
export const CH10_FLAGS: Record<string, { label: string; desc: string }> = {
  xing_lan_unbound: { label: "Xing Lan: Unbound", desc: "You cut the golden chain of Heaven's favourite daughter, and she began to grow older." },
  xing_lan_harvested: { label: "Xing Lan: A Gift of Destiny", desc: "At her asking, you took the fortune she never wanted and kept it out of Heaven's reach." },
  xing_lan_allied: { label: "Xing Lan: Co-Conspirator", desc: "Two readers, one Script, and a great many lies told to Heaven on your behalf." },
  ch10_xing_lan_ended: { label: "The Saintess Written Out", desc: "You staged Xing Lan's death so the Script would close her book and stop watching her." },
};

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
        "The Starfall Celestial Court floats at the edge of the sky, a palace built on the bones of fallen stars, where every star still burning is somebody's destiny. Word of the Verdict Hall has climbed faster than you have. The guardians do not stop you, and some of them bow the old way, a bow no one has made in ten thousand years. Their master, Grand Astrologer Heng, does not bow. He keeps the Saintess under guard in her observatory “for her protection”, and his oldest star chart has a hole in it, where one star went out on the night Cloudpeak burned. The Saintess's tower stands at the very rim, where the sky thins to the colour of old paper, and if you listen you can hear, faintly, the sound of a pen. Open the last road for your court.",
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
        "Saintess Xing Lan looks twenty-two and has looked twenty-two for five hundred years, because the Script cannot write her older until her story ends, and it has never let her story end. She is Heaven's Daughter of Destiny, the most beloved character it has ever written, and she can read every page, and she hates every line. Grand Astrologer Heng's guards find somewhere else to stand. “The margin in the ledger was mine,” she says. “And the letter in the snow, and the stars. I have been searching for the one character it could not finish.” She reads you the way she reads a page, top to bottom and twice. “You are older than my court. Older than the stars on its ceiling. And you still do not sleep.” Her thread is the brightest gold you have ever seen, and it is a chain.",
      objectiveLabel: "Resolve 9 domains (Starfall Celestial Court)",
      objectiveType: "conquered",
      targetId: "starfall_celestial_court",
      target: 9,
      rewardInsight: 3,
      rewardStones: 5500,
      rewardPills: { daoFruitPill: 1 },
      choices: [
        {
          label: "Cut her golden chain at the clasp, and let her be no one's heroine",
          type: "right",
          r: 16,
          d: 0,
          fame: 22,
          setFlag: "xing_lan_unbound",
          outcomeText:
            "You cut the chain where Heaven fastened it five centuries ago, and her destiny falls away like a heavy robe. Xing Lan, who has been twenty-two for five hundred years, feels a single day settle on her like the first snow of winter. She laughs until she cries, and then she makes Grand Astrologer Heng watch her eat a whole plate of the sweets the Script never let her want.",
        },
        {
          label: "Take the fortune she never wanted, and keep it out of Heaven's reach",
          type: "demon",
          r: 0,
          d: 18,
          infamy: 18,
          setFlag: "xing_lan_harvested",
          outcomeText:
            "“Take it,” she says. “All of it. I want to see its face.” You do, without ceremony. The brightest fortune the Script ever wrote comes away in a long gold ribbon, and you keep it, because someone should hold it who will never spend it on a hero. Heaven's favourite daughter becomes a free woman with a sharp tongue, and Grand Astrologer Heng sits down very suddenly.",
        },
        {
          label: "Propose a partnership: two readers, one Script, a great many lies",
          type: "neutral",
          r: 8,
          d: 10,
          influence: 20,
          setFlag: "xing_lan_allied",
          outcomeText:
            "She keeps her golden thread and her place in Heaven's favour, and uses both to lie to it on your behalf. By dusk she has filed three false prophecies and a report that you were last seen fleeing east. The Script's beloved heroine is now your co-conspirator, and she has not enjoyed anything this much in five centuries.",
        },
        {
          label: "Give her the ending it withheld: stage her death at the villain's hand",
          type: "neutral",
          r: 10,
          d: 8,
          influence: 20,
          setFlag: "ch10_xing_lan_ended",
          outcomeText:
            "The Script cannot let her age until her story ends, so you end it. Before the whole Court the villain of Cloudpeak strikes down Heaven's beloved Saintess, the stars dim in mourning, and the Script writes her last page with a flourish and closes the book. That night she climbs out of her own tomb in borrowed robes, one day older and entirely unwatched. Grand Astrologer Heng weeps at her funeral. She attends it, veiled.",
        },
      ],
    },
    {
      id: "ch10_b3",
      title: "The Page With No Name",
      narrator:
        "Xing Lan opens the oldest volume in her tower and shows you what she read before Cang's scribes scraped it. Ten thousand years ago you did not merely refuse your role. You climbed beyond the sky to the desk where the Script is written, and laid your hand on the pen. The Scribe of Ten Thousand Fates, the hand behind every Correction, turned your children against you in a single night, burned Cloudpeak, and erased your name not only from history but from the Script itself. “That is why your thread is black and your page is blank,” she says. “You were the first it ever wrote who read his own page, and the first who would not stay written. You are the only person in the world it cannot write. It has been trying to write you back in ever since.” She closes the book very gently, as if it might still hurt you.",
      variants: [
        {
          flag: "xing_lan_unbound",
          narrator:
            "Xing Lan, eleven days older and still delighted about each of them, opens the oldest volume in her tower and shows you what she read before Cang's scribes scraped it. Ten thousand years ago you did not merely refuse your role. You climbed beyond the sky to the desk where the Script is written, and laid your hand on the pen. The Scribe of Ten Thousand Fates turned your children against you in a single night, burned Cloudpeak, and erased your name from history and from the Script itself. “That is why your thread is black and your page is blank,” she says. “You were the first it ever wrote who read his own page, and the first who would not stay written. It cannot write you. It has been trying to write you back in ever since.” She closes the book very gently, as if it might still hurt you, and her free hand finds yours.",
        },
        {
          flag: "xing_lan_harvested",
          narrator:
            "Xing Lan reads by lamplight now, like anyone, since the gold went out of her, and she complains about her eyes with enormous satisfaction. She opens the oldest volume in her tower and shows you what she read before Cang's scribes scraped it. Ten thousand years ago you did not merely refuse your role. You climbed beyond the sky to the desk where the Script is written, and laid your hand on the pen. The Scribe of Ten Thousand Fates turned your children against you in a single night, burned Cloudpeak, and erased your name from history and from the Script itself. “That is why your thread is black,” she says. “You were the first it ever wrote who read his own page, and the first who would not stay written. It has been trying to write you back in ever since.” She closes the book very gently, as if it might still hurt you.",
        },
        {
          flag: "xing_lan_allied",
          narrator:
            "Xing Lan reads with her golden thread lit, so that Heaven believes she is reading on its behalf. She opens the oldest volume in her tower and shows you what she read before Cang's scribes scraped it. Ten thousand years ago you did not merely refuse your role. You climbed beyond the sky to the desk where the Script is written, and laid your hand on the pen. The Scribe of Ten Thousand Fates turned your children against you in a single night, burned Cloudpeak, and erased your name from history and from the Script itself. “That is why your page is blank,” she says. “You were the first it ever wrote who read his own page, and the first who would not stay written. It has been trying to write you back in ever since.” She closes the book very gently, as if it might still hurt you, and reports to Heaven that you wept. You did not.",
        },
        {
          flag: "ch10_xing_lan_ended",
          narrator:
            "Xing Lan, three days dead and in excellent spirits, lets you into her own tower by the servants' stair. She opens the oldest volume and shows you what she read before Cang's scribes scraped it. Ten thousand years ago you did not merely refuse your role. You climbed beyond the sky to the desk where the Script is written, and laid your hand on the pen. The Scribe of Ten Thousand Fates turned your children against you in a single night, burned Cloudpeak, and erased your name from history and from the Script itself. “That is why your thread is black,” she says. “You were the first it ever wrote who read his own page, and the first who would not stay written. Now there are two of us off the page.” She closes the book very gently, as if it might still hurt you.",
        },
      ],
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
        "The rest of the truth is worse, and Xing Lan will not tell it to a man with idle hands. She sets your hands to work beside hers, herbs to sort, ink to grind, a blade to temper, because you listen better busy, she says, and she is not sure she could say it to your face. She tells it gently. Your rebirth in the ruins was not luck. The Scribe wrote it: a starved mortal body, a burned sect, a villain's role, and a procession of heroes, each one a word in a single sentence meant to end with your death. Die inside the Script, and your name is written again, and you belong to it. Lin Feng, Chu Tianming, Fang Yi and all the rest were words in that sentence. However you dealt with them, it was never finished. You listen to the whole of it without a flicker, the way you once listened to your disciples recite. Then you ask her what the sentence would have cost the people around you. She does not have to answer. The Scribe is running out of words.",
      variants: [
        {
          flag: "vow_unwritten",
          narrator:
            "The rest of the truth is worse, and Xing Lan will not tell it to a man with idle hands. She sets your hands to work beside hers, herbs to sort, ink to grind, a blade to temper, because you listen better busy, she says, and she is not sure she could say it to your face. She tells it gently. Your rebirth in the ruins was not luck. The Scribe wrote it: a starved mortal body, a burned sect, a villain's role, and a procession of heroes, each one a word in a single sentence meant to end with your death. Die inside the Script, and your name is written again, and you belong to it. Lin Feng, Chu Tianming, Fang Yi and all the rest were words in that sentence, and every word needed someone to die to be spoken: a sister, a village, a girl in the snow. “You swore on your first night that no one would,” she says, “and no one has. It cannot finish a sentence nobody pays for.” She looks at you as if you have done something impossible. You only kept a promise. The Scribe is running out of words.",
        },
        {
          flag: "vow_devour",
          narrator:
            "The rest of the truth is worse, and Xing Lan will not tell it to a man with idle hands. She sets your hands to work beside hers, herbs to sort, ink to grind, a blade to temper, because you listen better busy, she says, and she is not sure she could say it to your face. She tells it gently. Your rebirth in the ruins was not luck. The Scribe wrote it: a starved mortal body, a burned sect, a villain's role, and a procession of heroes, each one a word in a single sentence meant to end with your death. Die inside the Script, and your name is written again, and you belong to it. Lin Feng, Chu Tianming, Fang Yi and all the rest were words in that sentence. “It sent you heroes fattened on other people's lives,” she says, “and you took the fortune back off every one of them. You have been eating its sentence one word at a time.” She sounds approving. You find you do not mind being approved of. The Scribe is running out of words.",
        },
        {
          flag: "vow_villain",
          narrator:
            "The rest of the truth is worse, and Xing Lan will not tell it to a man with idle hands. She sets your hands to work beside hers, herbs to sort, ink to grind, a blade to temper, because you listen better busy, she says, and she is not sure she could say it to your face. She tells it gently. Your rebirth in the ruins was not luck. The Scribe wrote it: a starved mortal body, a burned sect, a villain's role, and a procession of heroes, each one a word in a single sentence meant to end with your death. Die inside the Script, and your name is written again, and you belong to it. Lin Feng, Chu Tianming, Fang Yi and all the rest were words in that sentence. “And you played the villain it wrote,” she says, “every line, better than it was written, until the scenes stopped ending the way it meant. Do you know how many of its pages are crossed out since you woke? I counted.” She shows you the number. You are rather proud of it. The Scribe is running out of words.",
        },
      ],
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
        "The next night every star in the Court goes out at once. When they return, they hang in eight new constellations, each shaped like a young man with a sword: Lin Feng, Chu Tianming, Fang Yi, Mu Qingyang, Qin Haoran, Duan Lie, Ye Xuan, Jiang Wuya. “Echoes,” Xing Lan whispers. “It is going to write them all again: flawless, untouched by whatever you did to them. One last sentence.” You look up at eight perfect heroes in the sky and feel nothing but tired, the way you felt ten thousand years ago, watching torches climb your stair. Then your court gathers without being called: healers checking their medicine chests, assassins sharpening knives, and Ye Wan'er smiling as if she has finally been promised a good seat. It is not like that night at all.",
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
        "You ascend to Mahayana beneath eight hostile constellations, and as the breakthrough ends the old scar across the sky (the Crimson Eclipse, the wound you have looked at every night since Chi Lian's hot springs) opens a fraction wider. Out of it comes a woman's laughter, very old and very pleased. “Ten thousand years,” says the voice Chi Lian has heard in her steam for three hundred years and never once answered, and far below in her Gorge she drops her wine cup. “Ten thousand years since the last man climbed past my door without stopping to say good evening. I knew that one would come back. Come up, little villain. Bring my granddaughter.”",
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
