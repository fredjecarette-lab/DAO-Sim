// ---------------------------------------------------------------------------
// CHAPTER VIII · The Velvet Throne (Soul Transformation → Void Tribulation) — days 8–14
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH08: MainStoryChapterDef = {
  id: "ch8_velvet_throne",
  chapterNum: 8,
  title: "Chapter VIII · The Velvet Throne",
  realmTheme: "Soul Transformation → Void Tribulation · Velvet Abyss Citadel",
  unlockSummary: "Velvet Abyss Citadel · The Samsara Wheel · Cardinal Yin's coup · The lantern of erased souls",
  beats: [
    {
      id: "ch8_b1",
      title: "The Hidden Bloodline",
      narrator:
        "The Velvet Abyss is a city of silk, smoke and teeth, ruled for twelve centuries by Empress Ye Mo. Its newest legend is Ye Xuan: a foundling raised by Cardinal Yin, who learned at nineteen that a demon-emperor's blood runs in his veins and that he is destined to overthrow the throne that wronged his ancestors. You see him once, across a crowded bridge: a beautiful, furious young man in borrowed black, with the Cardinal's hand resting on his shoulder like a collar he has never noticed. You know this story too: the hidden bloodline, the wise mentor, the tyrant on the throne. What it never says is who hid the bloodline, who raised the boy, and who profits when he wins. Through Fate Sight, the Cardinal's thread runs straight up into the clouds.",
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
        "Mei Ying, last scion of the nine-tailed foxes, meets you at the city gate wearing your own face, to see what you will do. You compliment the likeness and suggest the eyes are too young. She drops the illusion, and stops laughing halfway. “Nine hundred years, and you are the first man who did not flinch,” she says slowly. “And the first whose eyes are older than mine.” She is the Empress's courtier and her rival, and somewhere in the Script she is down as Ye Xuan's first conquest, a line she finds deeply insulting. In exchange for your company she offers you the court: every whisper, every knife, every door.",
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
      id: "ch8_wheel",
      title: "The Empty Spoke",
      narrator:
        "Mei Ying's words follow you home from the Abyss: the first whose eyes are older than mine. That night, as your new soul settles, the seal under your seclusion chamber wears through like old paper, and the ring of pale bronze beneath the floor turns up into the lamplight: a window onto the Wheel of Samsara, the door every soul walks through between one life and the next. It takes rank, riches and name, and lets a soul keep only what is worn into it, the Dao Marks of a life truly lived. Only a transformed soul can walk through it awake. Ten thousand years of the dead have polished its spokes bright, all but one. That spoke is grey with dust. It has turned empty since the night Cloudpeak burned, keeping a place for a soul that died and never arrived. When you touch it, the Wheel stops turning, like an old servant who has kept a lamp lit in an empty room and hears the door. You need not turn it yet. Let your soul settle first.",
      objectiveLabel: "Reach Soul Transformation, Layer 6",
      objectiveType: "layer",
      target: 69,
      more: 2,
      opens: ["samsara"],
      rewardInsight: 2,
      rewardStones: 2820,
      rewardResources: { ghost_willow: 4, spirit_crystal: 6 },
    },
    {
      id: "ch8_b3",
      title: "The Ghost Bride's Lantern",
      narrator:
        "Shu Yao died at twenty-six on her wedding night, four centuries ago, and has walked the Abyss ever since with a soul-lantern in her hands. Inside it flicker the people the Script killed off the page: villains who had served their purpose, rivals who were inconvenient, girls who died so a hero could grieve. One light flares when it sees you, brighter than it has burned in all the centuries she has carried it. A disciple of old Cloudpeak, she says, from before the fire. In all that time it has said only one thing, “I am sorry I could not stop them,” and it is saying it now, to you. She looks from the light to your face and does not ask. You know his name before she reads it off the lantern's paper. You know all of their names. The lights burn steadiest beside living hands at work, she tells you, and the lantern will not open for a man sitting still: keep the vigil with her, at furnace, forge and terrace, until every light is steady enough to choose.",
      objectiveLabel: "Raise your life skills to a combined level 320",
      objectiveType: "life_total",
      target: 320,
      more: 12,
      rewardInsight: 2,
      rewardStones: 2900,
      rewardResources: { spirit_crystal: 10, phoenix_feather: 2 },
      choices: [
        {
          label: "Open the lantern and let every erased light go home",
          type: "right",
          r: 14,
          d: 0,
          fame: 16,
          setFlag: "lantern_souls_freed",
          outcomeText:
            "The lantern opens, and a thousand forgotten lights rise over the Abyss like a festival. The disciple of Cloudpeak goes last, and bows. Shu Yao watches them go, and four hundred years of tears she never shed fall into the empty lantern and make no light at all. Afterward, she stays, because you are the only one who did not ask her to keep carrying them.",
        },
        {
          label: "Promise the dead their debt collected, and take their fury as a weapon",
          type: "demon",
          r: 0,
          d: 16,
          infamy: 14,
          setFlag: "lantern_souls_devoured",
          outcomeText:
            "“Rest later,” you tell them. “Collect first.” A thousand erased souls pour their grievance into you, every page that killed them, sealed in your soul like an indictment to be read aloud before the pen that wrote it. Your soul darkens and widens with their witness. Shu Yao, who has always liked dangerous men, draws closer.",
        },
        {
          label: "Swear them in as witnesses in every graveyard of the provinces",
          type: "neutral",
          r: 7,
          d: 8,
          influence: 16,
          setFlag: "lantern_souls_sworn",
          outcomeText:
            "The dead have nothing to do and see everything, and the Script never thought to hide its work from them. By the next moon Cloudpeak has ears in every graveyard of the Nine Provinces, Heaven's every quiet edit is on record, and Shu Yao keeps the ledger, and is caught humming a wedding song over it.",
        },
        {
          label: "Read every name aloud, and write it back into the world's annals",
          type: "right",
          r: 10,
          d: 3,
          fame: 14,
          setFlag: "ch8_lantern_names_restored",
          outcomeText:
            "You know what it is to be erased. So you sit with Shu Yao through the night and read each light its own name, and Cloudpeak's scribes copy every one into the annals, with the page the Script tore out. By dawn a thousand people exist again. The disciple's name goes in first, in your hand.",
        },
      ],
    },
    {
      id: "ch8_b4",
      title: "Dinner with the Empress",
      narrator:
        "Empress Ye Mo invites you to dinner on the night before the eclipse, with her executioner Yan Luo standing silent behind her chair. She knows about the coup. She knows about the boy. She has known for nineteen years and let it grow, because she wanted to see who held the leash. “You and I,” she says, pouring the wine herself, “are the only two people in this city who have read the ending.” She studies you over the rim, the way she would study a wine whose vintage she cannot place. “Though I suspect you read it long before I was born.” Yan Luo says nothing at all, but his thread leans toward you like a blade toward a whetstone.",
      variants: [
        {
          flag: "duan_lie_exploited",
          narrator:
            "Empress Ye Mo invites you to dinner on the night before the eclipse, with her executioner Yan Luo standing silent behind her chair. Outside her walls, Duan Lie's army waits under your banner, and she observes that most guests bring wine. She knows about the coup. She knows about the boy. She has known for nineteen years and let it grow, because she wanted to see who held the leash. “You and I,” she says, pouring the wine herself, “are the only two people in this city who have read the ending.” She studies you over the rim, the way she would study a wine whose vintage she cannot place. “Though I suspect you read it long before I was born.” Yan Luo says nothing, but his thread leans toward you like a blade toward a whetstone.",
        },
        {
          flag: "duan_lie_harvested",
          narrator:
            "Empress Ye Mo invites you to dinner on the night before the eclipse, with her executioner Yan Luo standing silent behind her chair. She has heard about the war-god: that you took ten thousand battles out of him and left him alive, which in twelve centuries she has never seen anyone bother to do. She knows about the coup. She knows about the boy. She has let it grow for nineteen years to see who held the leash. “You and I,” she says, pouring the wine herself, “are the only two people in this city who have read the ending.” She studies you over the rim, the way she would study a wine whose vintage she cannot place. “Though I suspect you read it long before I was born.” Yan Luo's thread leans toward you like a blade toward a whetstone.",
        },
      ],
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
        "At the eclipse Ye Xuan storms the throne room exactly as written, his demon blood blazing, Cardinal Yin's legions at his back. Then he sees what you made sure he would see: the Cardinal's orders, in Gu Qingcheng's decoded cipher, naming him a disposable heir to be killed by the Tribunal the moment he took the throne. The hero stops in the middle of his own destiny. Cardinal Yin does not argue. He looks at you over the boy's head, says pleasantly, “The Patriarch will be so glad to meet you,” and flees upward through a crack in the sky toward the Upper Realm, leaving behind a boy who was raised as a weapon and never told.",
      variants: [
        {
          flag: "lantern_souls_sworn",
          narrator:
            "At the eclipse Ye Xuan storms the throne room exactly as written, his demon blood blazing, Cardinal Yin's legions at his back. Then the dead speak. Your sworn witnesses watched the Cardinal write his orders, and Shu Yao reads them out from her ledger while Gu Qingcheng's decoded cipher confirms every word: the boy is a disposable heir, to be killed by the Tribunal the moment he takes the throne. The hero stops in the middle of his own destiny. Cardinal Yin does not argue. He looks at you over the boy's head, says pleasantly, “The Patriarch will be so glad to meet you,” and flees upward through a crack in the sky toward the Upper Realm, leaving behind a boy who was raised as a weapon and never told.",
        },
        {
          flag: "ch8_lantern_names_restored",
          narrator:
            "At the eclipse Ye Xuan storms the throne room exactly as written, his demon blood blazing, Cardinal Yin's legions at his back. You meet him with a single page from Cloudpeak's new annals: one of the names you read back into the world was his mother's, a palace singer the Script wrote out the night he was born, so that a foundling would need a mentor. Gu Qingcheng's decoded cipher does the rest: the Cardinal's orders name him a disposable heir, to be killed the moment he takes the throne. The hero stops in the middle of his own destiny. Cardinal Yin does not argue. He looks at you over the boy's head, says pleasantly, “The Patriarch will be so glad to meet you,” and flees upward through a crack in the sky, leaving behind a boy who was raised as a weapon and never told.",
        },
        {
          flag: "lantern_souls_devoured",
          narrator:
            "At the eclipse Ye Xuan storms the throne room exactly as written, his demon blood blazing, Cardinal Yin's legions at his back. Half the legion's torches gutter as you walk in: a thousand erased souls ride in your shadow, and several of them remember the Cardinal personally. Then the boy sees what you made sure he would see: the Cardinal's orders, in Gu Qingcheng's decoded cipher, naming him a disposable heir to be killed by the Tribunal the moment he took the throne. The hero stops in the middle of his own destiny. Cardinal Yin does not argue. He looks at you over the boy's head, says pleasantly, “The Patriarch will be so glad to meet you,” and flees upward through a crack in the sky toward the Upper Realm, leaving behind a boy who was raised as a weapon and never told.",
        },
      ],
      objectiveLabel: "Resolve 7 domains (Velvet Abyss Citadel)",
      objectiveType: "conquered",
      targetId: "velvet_abyss_citadel",
      target: 7,
      rewardInsight: 3,
      rewardStones: 3250,
      rewardResources: { void_essence: 6, dragon_scale: 10 },
      choices: [
        {
          label: "Burn off the Cardinal's leash and give him back his own name",
          type: "right",
          r: 14,
          d: 0,
          fame: 18,
          setFlag: "ye_xuan_released",
          outcomeText:
            "The demon-emperor's fortune burns away like paper and leaves a young man with his mother's eyes and nobody's orders in his head. Empress Ye Mo, who came to the throne room ready to kill him, looks at him until the candles gutter and offers him a seat at her table instead. He takes it. He keeps glancing at you, as if checking that he is allowed.",
        },
        {
          label: "Rip out the bloodline the Cardinal farmed in him, and keep it",
          type: "demon",
          r: 0,
          d: 16,
          infamy: 16,
          setFlag: "ye_xuan_harvested",
          outcomeText:
            "“It was never yours,” you tell him plainly. “They grew it in you like a crop.” Then you take it in a single breath. The boy staggers, a foundling again, alive and free of every plan made for him. The Abyss bows, not to the Empress, not to the boy, but to the guest who walked out of the eclipse carrying nineteen years of Heaven's harvest.",
        },
        {
          label: "Seat him beside the Empress, both of them in your debt",
          type: "neutral",
          r: 7,
          d: 9,
          influence: 16,
          setFlag: "ye_xuan_exploited",
          outcomeText:
            "You broker a peace over the Cardinal's abandoned banners: Ye Xuan wears a prince's crown, Ye Mo keeps her throne, and both of them owe you everything. The Script wrote a tyrant's fall and an heir's rise; it got neither. The Velvet Abyss has two rulers now, and one guest whose letters they both answer first.",
        },
      ],
    },
    {
      id: "ch8_b6",
      title: "The Void Tribulation",
      narrator:
        "The Void Tribulation comes for you while the Abyss is still smoking, and it is the first one Heaven has bothered to write in person. Nine strokes of lightning fall, and each is a sentence: your crimes, your name, your end. The name it writes is the old one, erased ten thousand years ago, spelled without a single mistake in characters no living scholar can read; the pen has been practising. Through the storm you glimpse Cardinal Yin's crack in the sky closing, and beyond it a citadel of white jade floating over the clouds: the Upper Realm, where an old man has been buying years with other people's stories. Mei Ying and Shu Yao guard your seclusion door and let no one through, Heaven included.",
      variants: [
        {
          flag: "ye_xuan_exploited",
          narrator:
            "The Void Tribulation comes for you while the Abyss is still smoking, and it is the first one Heaven has bothered to write in person. Nine strokes of lightning fall, and each is a sentence: your crimes, your name, your end. The name it writes is the old one, erased ten thousand years ago, spelled without a single mistake in characters no living scholar can read. Through the storm you glimpse Cardinal Yin's crack in the sky closing, and beyond it a citadel of white jade over the clouds: the Upper Realm, where an old man buys years with other people's stories. Mei Ying and Shu Yao guard your seclusion door. On the palace steps below, the Empress and her new prince stand side by side, in your debt, and the Script's demon-blooded hero holds up his own sword to catch the eighth stroke for you.",
        },
        {
          flag: "ye_xuan_released",
          narrator:
            "The Void Tribulation comes for you while the Abyss is still smoking, and it is the first one Heaven has bothered to write in person. Nine strokes of lightning fall, and each is a sentence: your crimes, your name, your end. The name it writes is the old one, erased ten thousand years ago, spelled without a single mistake in characters no living scholar can read. Through the storm you glimpse Cardinal Yin's crack in the sky closing, and beyond it a citadel of white jade over the clouds: the Upper Realm, where an old man buys years with other people's stories. Mei Ying and Shu Yao guard your seclusion door and let no one through, Heaven included. Ye Xuan, with no destiny left to protect him, stands beside them anyway.",
        },
      ],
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

/** Display names for this chapter's flags (new ones, and overrides where the old wording read too dark). */
export const CH08_FLAGS: Record<string, { label: string; desc: string }> = {
  ch8_lantern_names_restored: { label: "A Thousand Names Restored", desc: "You read every erased soul its name and wrote them back into the annals." },
  lantern_souls_devoured: { label: "The Debt of the Erased", desc: "You took the erased souls' grievance against the Script, to be read before Heaven." },
  ye_xuan_harvested: { label: "Ye Xuan: Harvested", desc: "You took back the bloodline the Cardinal farmed in him, and left a free foundling." },
};
