// ---------------------------------------------------------------------------
// CHAPTER IX · The Upper Tribunal (Void Tribulation → Dao Sovereign) — weeks 2–4
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH09: MainStoryChapterDef = {
  id: "ch9_upper_tribunal",
  chapterNum: 9,
  title: "Chapter IX · The Upper Tribunal",
  realmTheme: "Void Tribulation → Dao Sovereign · Upper Realm Sovereign Citadel",
  unlockSummary: "Upper Realm Sovereign Citadel · Patriarch Cang · Why Cloudpeak burned",
  beats: [
    {
      id: "ch9_b1",
      title: "Stairs Above the Clouds",
      narrator:
        "There is a stair to the Upper Realm that no one from below has climbed in three thousand years, and you climb it with your court behind you, in no particular hurry. Cardinal Yin is waiting at the top with the Tribunal's guard; by the time you reach the last step, he has decided to be somewhere else. The Citadel beyond is white jade and silence, and its people line the avenues to stare at a villain from below who arrived on foot. Gu Qingcheng walks beside you with her hood down for the first time since she fled this place, and when someone in the crowd whispers her name, she smiles like a drawn knife.",
      objectiveLabel: "Mountain Gate Lv.5 and Void Tribulation, Layer 3",
      objectiveType: "building",
      targetId: "grand_gate",
      target: 5,
      also: [{ objectiveType: "layer", target: 75, more: 2 }],
      rewardInsight: 2,
      rewardStones: 3600,
      rewardResources: { immortal_wood: 8, heaven_jade: 16 },
    },
    {
      id: "ch9_b2",
      title: "The Purest Blade",
      narrator:
        "Shen Yi, the Nine-Heavens sword fairy, is sent to arrest you before you reach the Tribunal's hall. She is the purest blade in the Upper Realm, the Script's chosen bride for its final hero, and she has never once disobeyed. She searches the Tribunal's registry for your crimes and finds that your page is blank. “You do not exist,” she says, sword raised. “Then I cannot be arrested,” you answer mildly, and for the first time in her life she hesitates. Hesitation, in a perfect blade, is a crack, and you have always known what to do with cracks.",
      objectiveLabel: "Reach Combat Lv.58",
      objectiveType: "combat_level",
      target: 58,
      more: 2,
      rewardInsight: 2,
      rewardStones: 3800,
      rewardPills: { breakPill: 1, clarityPill: 2 },
    },
    {
      id: "ch9_b3",
      title: "The Chronicler and the Blind Oracle",
      narrator:
        "In the Tribunal's archive, the chronicler Qing Mo keeps history in an ink that binds whatever it records. She shows you a shelf where one volume has been scraped so thoroughly the paper is thin as breath: the founding of Cloudpeak. Beside her sits Mo Qing, a blindfolded star-oracle who has not spoken in a century, and who speaks now. “The Starfall Saintess read this page before it was scraped,” he says. “She has waited five hundred years for the man who was on it.” Then he turns his blindfold toward you, and bows.",
      objectiveLabel: "Open 48 acupoints",
      objectiveType: "acupoints",
      target: 48,
      more: 3,
      rewardInsight: 2,
      rewardStones: 4000,
      rewardScrolls: { insightScroll: 2, meditationScroll: 1 },
    },
    {
      id: "ch9_b4",
      title: "The Empress and the Spymaster",
      narrator:
        "Empress Hua Qing has ruled the Upper Heavens for three thousand years at Patriarch Cang's side, hating him with the patience of a glacier, and she hates Gu Qingcheng, who walked out of her court with its ledgers, almost as much. The two women face each other across the Jade Hall until the lanterns flicker. Then Qingcheng lays the last ledger on the table: every bargain Cang struck with the Script, every year of life he bought, every hero he planted. The Empress reads it very slowly, and a decade's enmity becomes an evening's alliance. Marshal Ling Xiao, listening at the door, unbuckles his Tribunal sash.",
      objectiveLabel: "Recruit 16 companions and share 15 bond scenes in all",
      objectiveType: "recruited",
      target: 16,
      also: [{ objectiveType: "bond_scenes", target: 15, more: 1 }],
      rewardInsight: 2,
      rewardStones: 4200,
      rewardResources: { void_essence: 8, world_tree_bark: 2 },
    },
    {
      id: "ch9_b5",
      title: "The Saint-Son",
      narrator:
        "Jiang Wuya, Patriarch Cang's grandson and the Tribunal's Saint-Son, is the most perfectly written hero you have met: flawless cultivation, flawless manners, and a flawless destiny that ends with him slaying the demon of Cloudpeak before all the heavens. He challenges you in the Jade Hall exactly as the Script intended. He has read none of it (his grandfather made sure), and he believes every word he says about justice. When Shen Yi refuses to stand at his side, he looks at her the way Lin Feng once looked at a dead beast in the western groves: a man discovering that his story has been rewritten without him.",
      objectiveLabel: "Reach Void Tribulation, Layer 7",
      objectiveType: "layer",
      target: 79,
      more: 2,
      rewardInsight: 3,
      rewardStones: 4450,
      rewardPills: { daoFruitPill: 1, tribulationPill: 1 },
      choices: [
        {
          label: "[Immortal] Defeat him, then tell him the truth about his grandfather",
          type: "right",
          r: 14,
          d: 0,
          fame: 20,
          setFlag: "jiang_wuya_released",
          outcomeText:
            "You win without humiliating him and hand him Qingcheng's ledger. The Saint-Son reads it on his knees. When his destiny drifts loose, he lets it go himself.",
        },
        {
          label: "[Heavenly Demon] Harvest Heaven's final hero to the last thread",
          type: "demon",
          r: 0,
          d: 18,
          infamy: 18,
          setFlag: "jiang_wuya_harvested",
          outcomeText:
            "The destiny Heaven spent three generations growing comes away in your hand like ripe fruit. The Jade Hall goes silent. Somewhere above it, a pen scratches in anger.",
        },
        {
          label: "[Fated Villain] Let him keep his halo, and point it at his grandfather",
          type: "neutral",
          r: 8,
          d: 9,
          influence: 18,
          setFlag: "jiang_wuya_exploited",
          outcomeText:
            "You lose the duel by a hair, gracefully, before everyone. Then you show the victorious Saint-Son what his grandfather has done, and step back to watch Heaven's hero do your work for you.",
        },
      ],
    },
    {
      id: "ch9_b6",
      title: "The First Disciple",
      narrator:
        "Patriarch Cang receives you alone in a hall full of clocks, every one of them stopped. He is very old beneath a young face, and he does not pretend. “Master,” he says. He was your first disciple, ten thousand years ago, the boy with the torch. On the night you reached for the page, the Script offered him a bargain: betray the villain, and live for as long as you serve the story. He has served it ever since, planting heroes, paying assassins, feeding it other people's lives. “I am sorry,” he says, and draws his sword, because the Script has written this scene too.",
      objectiveLabel: "Resolve 8 domains (Upper Realm Sovereign Citadel)",
      objectiveType: "conquered",
      targetId: "immortal_citadel",
      target: 8,
      rewardInsight: 3,
      rewardStones: 4700,
      rewardResources: { chaos_ore: 4, immortal_wood: 10 },
      choices: [
        {
          label: "[Immortal] Break the bargain, and let him finally grow old",
          type: "right",
          r: 16,
          d: 0,
          fame: 22,
          setFlag: "cang_released",
          outcomeText:
            "You break the bargain instead of the man. Ten thousand borrowed years leave him in a single breath. He dies an hour later, very old, holding your sleeve, and for that hour he is only your student.",
        },
        {
          label: "[Heavenly Demon] Devour the ten thousand years he stole",
          type: "demon",
          r: 0,
          d: 18,
          infamy: 20,
          setFlag: "cang_devoured",
          outcomeText:
            "You take back every year the Script paid him, with interest. The old man crumbles into dust among his stopped clocks, and your soul grows heavy with ten millennia of stolen time.",
        },
        {
          label: "[Fated Villain] Leave him on his throne, serving a new author",
          type: "neutral",
          r: 8,
          d: 10,
          influence: 20,
          setFlag: "cang_kept",
          outcomeText:
            "You let him live and keep his title, and you take up the leash the Script used to hold. The Upper Tribunal now rules in your name without knowing it. Cang knows. He thanks you anyway.",
        },
      ],
    },
    {
      id: "ch9_b7",
      title: "Dao Sovereign",
      narrator:
        "With the Tribunal broken, Ling Xiao brings Cardinal Yin down the Verdict Stair in chains. He was caught, of all places, in Qing Mo's archive, scraping his own name out of the ledgers. Then you sit in seclusion on the Citadel's highest terrace and let the Dao settle into your bones. When you rise as a Dao Sovereign, the stars above the Upper Realm rearrange themselves into a single line of the Script's characters, in the small star-shaped hand you first saw in a ledger in the Metropolis: “Come to Starfall. I have read your page. It is time someone told you what was on it.” Mo Qing touches his blindfold and smiles. Empress Hua Qing orders the Citadel's last gate opened.",
      objectiveLabel: "Break through to Dao Sovereign",
      objectiveType: "realm",
      target: 9,
      more: 1,
      rewardInsight: 3,
      rewardStones: 5000,
      rewardResources: { void_essence: 10, dragon_scale: 12 },
    },
  ],
};
