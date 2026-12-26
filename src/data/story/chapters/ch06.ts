// ---------------------------------------------------------------------------
// CHAPTER VI · The Frost Crown (Golden Core → Nascent Soul) — days 2–4
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH06: MainStoryChapterDef = {
  id: "ch6_frost_crown",
  chapterNum: 6,
  title: "Chapter VI · The Frost Crown",
  realmTheme: "Golden Core → Nascent Soul · Frostveil Shattered Star Domain",
  unlockSummary: "Frostveil Shattered Star Domain · The Snow Queen · Letters in starlight",
  beats: [
    {
      id: "ch6_b1",
      title: "A Letter Written in Starlight",
      narrator:
        "On the first night of your Golden Core a star falls into your courtyard and leaves a letter in the snow, written in the Script's own characters, in the same small star-shaped hand you saw in the Tribunal's ledger. “Frostveil. The Snow Queen's wedding is written for the ninth snowfall. She has killed three men to avoid it. You are not the only reader.” The letter melts as you finish it. Bai Ruoxi, reading over your shoulder, goes pale: Frostveil is the home that sold her, and the Script means to sell its queen the same way.",
      objectiveLabel: "Reach Golden Core, Layer 3",
      objectiveType: "layer",
      target: 48,
      more: 2,
      rewardInsight: 2,
      rewardStones: 1200,
      rewardResources: { cold_iron: 20, spirit_crystal: 6 },
    },
    {
      id: "ch6_b2",
      title: "Cousins of the Thunder Sabre",
      narrator:
        "The road to Frostveil is blocked by a girl with a thunder sabre who wants to fight everyone. Qin Shuang is cousin to Qin Haoran, the wandering swordsman the Script has named the Snow Queen's destined consort; she has lost to him forty-one times and believes in none of them. She has also duelled Bai Ruoxi since childhood: seven wins each, and a fifteenth bout on a frozen river that neither will admit was a draw. Behind her waits Yan Feiyan, a legion marshal whose soldiers are starving at the border because every coin in Frostveil now goes to guarding a wedding the bride refused. You feed his men before you speak to him. He remembers that.",
      variants: [
        {
          flag: "mu_qingyang_exploited",
          narrator:
            "The road to Frostveil is blocked by a girl with a thunder sabre who wants to fight everyone. Qin Shuang is cousin to Qin Haoran, the wandering swordsman the Script has named the Snow Queen's destined consort; she has lost to him forty-one times and believes in none of them. She has also duelled Bai Ruoxi since childhood: seven wins each, and a fifteenth bout on a frozen river that neither will admit was a draw. Behind her waits Yan Feiyan, a legion marshal whose soldiers are starving at the border so that Frostveil can guard a wedding the bride refused. Mu Qingyang's leashed cauldron rides in your second cart, and by sundown it has brewed ration pills for three thousand men. The Script's miracle, feeding the people it was written to ignore. Yan Feiyan remembers that.",
        },
        {
          flag: "mu_qingyang_released",
          narrator:
            "The road to Frostveil is blocked by a girl with a thunder sabre who wants to fight everyone. Qin Shuang is cousin to Qin Haoran, the wandering swordsman the Script has named the Snow Queen's destined consort; she has lost to him forty-one times and believes in none of them. She has also duelled Bai Ruoxi since childhood: seven wins each, and a fifteenth bout on a frozen river that neither will admit was a draw. Behind her waits Yan Feiyan, a legion marshal whose soldiers are starving at the border so that Frostveil can guard a wedding the bride refused. You feed his men with grain from the Sanctuary's new harvest, the one you gave back, and Mu Qingyang, who came along to learn field medicine, treats their frostbite by hand. Yan Feiyan remembers that.",
        },
        {
          flag: "mu_qingyang_harvested",
          narrator:
            "The road to Frostveil is blocked by a girl with a thunder sabre who wants to fight everyone. Qin Shuang is cousin to Qin Haoran, the wandering swordsman the Script has named the Snow Queen's destined consort; she has lost to him forty-one times and believes in none of them. She has also duelled Bai Ruoxi since childhood: seven wins each, and a fifteenth bout on a frozen river that neither will admit was a draw. Behind her waits Yan Feiyan, a legion marshal whose soldiers are starving at the border so that Frostveil can guard a wedding the bride refused. You feed his men before you speak to him, and the warming pills in their soup were brewed by Mu Qingyang, by hand, the slow way: ordinary pills from an ordinary man, and the best his soldiers have eaten all winter. Yan Feiyan remembers that.",
        },
      ],
      objectiveLabel: "Reach Combat Lv.36 and recruit 5 companions",
      objectiveType: "combat_level",
      target: 36,
      more: 2,
      also: [{ objectiveType: "recruited", target: 5 }],
      rewardInsight: 2,
      rewardStones: 1280,
      rewardPills: { frostMarrowPill: 1, qiPill: 2 },
    },
    {
      id: "ch6_b3",
      title: "The Tomb of the Frost Emperor",
      narrator:
        "Ying Xue, a tundra ranger sworn to the Queen, leads you to a tomb beneath the glacier where, the Script says, Qin Haoran will find the Frost Emperor's sword, and with it the strength to win a bride who has said no three times. The tomb's guardians are still awake, and in the last chamber the Emperor himself rises from the ice, a shade ten thousand years old, sword in hand. He looks at you. Then he kneels, slowly, as a boy kneels in a courtyard, and says a name that has not been spoken since Cloudpeak burned, so low that only you hear it. Then, aloud: “Sect Master. I swept your snow. I told them you would come back.” Ying Xue's hand stops on her bow. Bai Ruoxi, behind her, stops breathing. The sword hums between you, waiting for a destiny that is not yours.",
      variants: [
        {
          flag: "correction_devoured",
          narrator:
            "Ying Xue, a tundra ranger sworn to the Queen, leads you to a tomb beneath the glacier where, the Script says, Qin Haoran will find the Frost Emperor's sword, and with it the strength to win a bride who has said no three times. In the last chamber the Emperor himself rises from the ice, a shade ten thousand years old, and the word sealed in your black-gold core turns over, answering the frost-script on his armour. He looks at you. Then he kneels, slowly, as a boy kneels in a courtyard, and says a name that has not been spoken since Cloudpeak burned, so low that only you hear it. Then, aloud: “Sect Master. I swept your snow. I told them you would come back.” Ying Xue's hand stops on her bow. Bai Ruoxi stops breathing. The sword hums between you, waiting for a destiny that is not yours.",
        },
        {
          flag: "correction_shielded",
          narrator:
            "Ying Xue, a tundra ranger sworn to the Queen, leads you to a tomb beneath the glacier where, the Script says, Qin Haoran will find the Frost Emperor's sword, and with it the strength to win a bride who has said no three times. The cold finds the Correction's scar in your core and makes it ache. In the last chamber the Emperor himself rises from the ice, a shade ten thousand years old, sword in hand. He looks at you, at the way you stand in front of your people. Then he kneels, slowly, as a boy kneels in a courtyard. “Sect Master. You still stand in front. I swept your snow. I told them you would come back.” Ying Xue's hand stops on her bow. Bai Ruoxi stops breathing. The sword hums between you, waiting for a destiny that is not yours.",
        },
      ],
      objectiveLabel: "Fell 8 grove beasts in total (World › Hunt › Groves)",
      objectiveType: "groves",
      target: 8,
      more: 2,
      rewardInsight: 2,
      rewardStones: 1360,
      rewardResources: { starsteel: 10, beast_core: 8 },
      choices: [
        {
          label: "Let the old boy sleep, and pour your own Qi into his seals",
          type: "right",
          r: 12,
          d: 0,
          fame: 14,
          setFlag: "frost_sword_sealed",
          outcomeText:
            "You raise the shade to his feet, tell him he swept well, and send him back to sleep with his sword in his arms. Your own Qi goes into the seals until your hands are white. A blade that could freeze a province will freeze no one now. Ying Xue says nothing all the way up, but she takes the long way home so she can walk beside you.",
        },
        {
          label: "Take the sword; it was your school's before it was his prize",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 12,
          setFlag: "frost_sword_taken",
          outcomeText:
            "The shade holds out the hilt and you take it without ceremony. The blade bites your palm to the bone, tastes you, and bows; it remembers whose sword taught its master. When Qin Haoran reaches the tomb a day later, he finds an empty block of ice and a courteous note: the sword has gone home, and he is welcome to come and ask for it. Nobody expects him to.",
        },
        {
          label: "Set it back for the hero, with a flaw only you can see",
          type: "neutral",
          r: 6,
          d: 8,
          influence: 12,
          setFlag: "frost_sword_cracked",
          outcomeText:
            "The shade watches you run one fingertip along the steel, and grins like a boy who has seen this trick before. A fault no smith alive could find now waits inside the blade for the worst possible moment. You set the sword back exactly where the hero expects to discover it, and the old Emperor lies down to wait for the show.",
        },
        {
          label: "Lay the sword in Ying Xue's hands; she kept this door",
          type: "neutral",
          r: 8,
          d: 5,
          influence: 12,
          setFlag: "ch6_sword_to_ying_xue",
          outcomeText:
            "Ying Xue sealed this tomb at nineteen and guarded it three winters alone, so that a stranger could walk in and collect his destiny. You take the sword from the shade and put it in her hands instead. The old Emperor laughs, delighted, and bows to her too. The Script wrote her as a doorkeeper for another man's prize. Now she is the one carrying it.",
        },
      ],
    },
    {
      id: "ch6_b4",
      title: "The Snow Queen",
      narrator:
        "Queen Leng Shuang receives you in a throne room so cold your breath falls as small crystals. She took her crown by killing three treacherous uncles, and she has no intention of handing it to a husband Heaven picked from a list. “Everyone tells me he is my destiny,” she says. “I have outlived three people who told me what my destiny was.” Ying Xue has told her about the tomb; the Queen looks at you a moment too long, as if measuring a mountain. Beside the throne stands a casket of clear ice, and in it, kept ten years the way a ruler keeps the knife that nearly killed her, lie the letters in which her uncles arranged the wedding. Through Fate Sight their seal is one you know: the Upper Tribunal's, from Hua Qian's contract and Gu Qingcheng's ledgers. Someone above the clouds was matchmaking long before Heaven made it a prophecy. You name the seal aloud, and she does not thank you; she asks why she should trust a man who knows too much. War-Queen Feng Ling of the Ashen Wastes is massing on her southern border, hoping the wedding will distract her. Stand with Frostveil, on whatever terms you choose.",
      objectiveLabel: "Resolve 5 domains (Frostveil Shattered Star Domain)",
      objectiveType: "conquered",
      targetId: "frostveil_domain",
      target: 5,
      rewardInsight: 2,
      rewardStones: 1450,
      rewardResources: { heaven_jade: 12, demon_core: 4 },
    },
    {
      id: "ch6_b5",
      title: "The Destined Duel on the Frozen Lake",
      narrator:
        "On the ninth snowfall Qin Haoran walks onto the frozen lake to duel the villain for the Queen's hand, before a crowd the Script has gathered to watch him win; the eleven noble houses who backed him have lit a road of torches from the lower city to the shore, so that all Frostveil can come down and see it. He is a decent swordsman with an honest face, and he is entirely sure of the ending; no one ever told him the bride said no. You bow, and wait. The ice he chose for his triumph remembers the weight of three dead uncles, and Heaven, busy with its staging, forgot to check it. When the lake cracks under the hero's feet, the whole court sees which of you keeps his balance.",
      variants: [
        {
          flag: "frost_sword_cracked",
          narrator:
            "On the ninth snowfall Qin Haoran walks onto the frozen lake with the Frost Emperor's sword on his back, to duel the villain for the Queen's hand before a crowd the Script has gathered to watch him win. He is a decent swordsman with an honest face, and entirely sure of the ending. You bow, and wait. At the first exchange the destined blade meets your hand, and the flaw you left in it wakes: the sword of the Frost Emperor parts in two with a sound like a bell. The ice hears it. Heaven, busy with its staging, forgot to check the lake. When it cracks under the hero's feet, the whole court sees which of you keeps his balance.",
        },
        {
          flag: "frost_sword_taken",
          narrator:
            "On the ninth snowfall Qin Haoran walks onto the frozen lake to duel the villain for the Queen's hand, carrying an ordinary sword and your courteous note, which he has read many times. The crowd the Script gathered to watch him win notices the Frost Emperor's blade at your hip and begins, uneasily, to reread the programme. He is a decent swordsman with an honest face, and he still believes in the ending. You bow, and wait. The ice he chose for his triumph remembers the weight of three dead uncles, and Heaven forgot to check it. When the lake cracks under the hero's feet, the whole court sees which of you keeps his balance.",
        },
        {
          flag: "ch6_sword_to_ying_xue",
          narrator:
            "On the ninth snowfall Qin Haoran walks onto the frozen lake to duel the villain for the Queen's hand, before a crowd the Script has gathered to watch him win. At the lake's edge Ying Xue stands guard with the Frost Emperor's sword on her back, and every time the hero glances at it, his certainty slips a little. He is a decent swordsman with an honest face, and no one ever told him the bride said no. You bow, and wait. The ice he chose for his triumph remembers the weight of three dead uncles, and Heaven, busy with its staging, forgot to check it. When the lake cracks under the hero's feet, the whole court sees which of you keeps his balance.",
        },
      ],
      objectiveLabel: "Reach Golden Core, Layer 7 and open 32 acupoints",
      objectiveType: "layer",
      target: 52,
      more: 2,
      also: [{ objectiveType: "acupoints", target: 32 }],
      rewardInsight: 2,
      rewardStones: 1550,
      rewardPills: { breakPill: 1 },
      choices: [
        {
          label: "Haul him out by the collar and let his borrowed fate blow away",
          type: "right",
          r: 12,
          d: 0,
          fame: 16,
          setFlag: "qin_haoran_released",
          outcomeText:
            "You fish the hero out by his collar and hold him up while his borrowed fortune drifts off on the wind like snow from a roof. He thanks you through chattering teeth. Then, because you ask, he turns to the Queen and apologises for a wedding he never thought to ask her about. He goes home a free man, engaged to no one, and visibly relieved.",
        },
        {
          label: "Reclaim the bride-luck Heaven stole from a queen who said no",
          type: "demon",
          r: 0,
          d: 15,
          infamy: 14,
          setFlag: "qin_haoran_harvested",
          outcomeText:
            "As he flounders his gold thread snaps, and you gather it in: a destiny built on a woman's refusal, spent at last on someone she chose to stand beside. He crawls out alive, ordinary and soaked, nobody's consort. Leng Shuang watches the luck that was meant to bind her vanish into your sleeve, and for the first time in your acquaintance, she laughs out loud.",
        },
        {
          label: "Dive in, save him before the whole court, and keep his fate on loan",
          type: "neutral",
          r: 6,
          d: 8,
          influence: 15,
          setFlag: "qin_haoran_exploited",
          outcomeText:
            "You drag your rival from the water and wrap him in your own cloak, and the court weeps at the villain's grace. Qin Haoran swears a life-debt through chattering teeth. His destiny still burns, aimed now at the Script's enemies, which is to say wherever you aim it. Heaven wrote this duel as your fall. Every ballad in Frostveil will tell it otherwise.",
        },
      ],
    },
    {
      id: "ch6_b6",
      title: "The Face Beneath the Ice",
      narrator:
        "Your Nascent Soul opens its eyes inside your dantian, and it does not wear your borrowed face. It wears the old one: the founder of Cloudpeak, as he looked ten thousand years ago. Leng Shuang, keeping watch over your seclusion, sees it reflected in the frost on the walls: a stranger's face, older than any portrait in her palace, wearing your expression. She keeps her questions until you open your eyes, and then asks only one. “How old are you?” “Older than I look.” “That is not an answer.” You agree that it is not. She considers that, and does not leave. That night War-Queen Feng Ling's banners cross the southern pass, and among her mercenaries rides a young general whose thread burns like a forge. The Script's next hero has found you first.",
      variants: [
        {
          flag: "qin_haoran_exploited",
          narrator:
            "Your Nascent Soul opens its eyes inside your dantian, and it does not wear your borrowed face. It wears the old one: the founder of Cloudpeak, as he looked ten thousand years ago. Leng Shuang, keeping watch over your seclusion, sees it reflected in the frost on the walls: a stranger's face, older than any portrait in her palace, wearing your expression. She keeps her questions until you open your eyes, and then asks only one. “How old are you?” “Older than I look.” “That is not an answer.” You agree that it is not. She considers that, and does not leave. Outside, Qin Haoran stands guard in the snow, paying his life-debt by the hour. At midnight he bursts in: War-Queen Feng Ling's banners have crossed the southern pass, and among her mercenaries rides a young general whose thread burns like a forge. The Script's next hero has found you first.",
        },
      ],
      objectiveLabel: "Break through to Nascent Soul",
      objectiveType: "realm",
      target: 6,
      more: 1,
      rewardInsight: 3,
      rewardStones: 1700,
      rewardResources: { dragon_scale: 6, void_essence: 2 },
    },
  ],
};

/** Display names for this chapter's new flags. */
export const CH06_FLAGS: Record<string, { label: string; desc: string }> = {
  ch6_sword_to_ying_xue: { label: "The Doorkeeper's Sword", desc: "You gave the Frost Emperor's sword to Ying Xue, who had guarded its tomb alone." },
  qin_haoran_harvested: { label: "Qin Haoran: Harvested", desc: "You reclaimed the bride-luck Heaven had built on the Snow Queen's refusal." },
};
