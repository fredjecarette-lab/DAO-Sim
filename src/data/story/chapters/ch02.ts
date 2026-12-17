// ---------------------------------------------------------------------------
// CHAPTER II · The Exiled Genius (Qi Condensation I → III) — hours 1–3
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH02: MainStoryChapterDef = {
  id: "ch2_exiled_genius",
  chapterNum: 2,
  title: "Chapter II · The Exiled Genius",
  realmTheme: "Qi Condensation I → III · Azure Mist Spirit Valley",
  unlockSummary: "Azure Mist Spirit Valley · Martial Arena & Forge · The first Fate Harvest",
  beats: [
    {
      id: "ch2_b1",
      title: "The Ring and the Old Man Inside",
      narrator:
        "Su Tang brings the gossip with your morning tea: an exiled genius named Lin Feng has camped below Azure Mist, cutting down bandits by day and talking to his ring by night. You do not need Fate Sight to recognise the story (the cast-out prodigy, the cruel clan, the ancient master asleep in a ring), but you look anyway. His thread is gold enough to hurt. Coiled inside the ring sits a second soul, old and patient, and it has already told the boy that Cloudpeak's new master is a demon who stole his sister.",
      objectiveLabel: "Reach Qi Condensation I, Layer 5",
      objectiveType: "layer",
      target: 14,
      more: 2,
      rewardInsight: 1,
      rewardStones: 130,
      rewardResources: { copper_ore: 15, spirit_bamboo: 12 },
    },
    {
      id: "ch2_b2",
      title: "A Brother Worth Swearing",
      narrator:
        "Lu Chen climbs your mountain with a notched sword and a speech about slaying demons that he has clearly practised on the way. You let him finish, then disarm him with the lid of your teacup. He stares at his empty hand, then kneels and asks to learn, and his ordinary grey thread turns toward yours like a plant toward a window. Behind him a scarred man with a wine gourd laughs: Han Feng, once an imperial guard, says any sect that humbles a fool that kindly deserves an arena. Build one, and forge the boy a sword that will not notch.",
      objectiveLabel: "Build the Martial Arena and forge 1 artifact",
      objectiveType: "forged",
      target: 1,
      more: 2,
      also: [{ objectiveType: "building", target: 1, targetId: "martial_arena" }],
      rewardInsight: 1,
      rewardStones: 150,
      rewardResources: { cold_iron: 8, beast_hide: 8 },
    },
    {
      id: "ch2_b3",
      title: "The Rescue That Came Too Late",
      narrator:
        "The Script says Su Qingxue, Saintess of Azure Peak, will be wounded by a spirit beast in the western groves tonight, and that Lin Feng will save her and win her heart. So you go hunting first. When Lin Feng bursts through the bamboo with his sword blazing, he finds the beast already dead, the Saintess unharmed, and the two of you sharing tea on its back. She looks at him, then at you, and asks him very politely whether he is lost.",
      objectiveLabel: "Win 2 grove duels (World › Hunt, below the hunting grounds)",
      objectiveType: "groves",
      target: 2,
      more: 2,
      rewardInsight: 1,
      rewardStones: 170,
      rewardScrolls: { shieldTalisman: 1 },
    },
    {
      id: "ch2_b4",
      title: "The Tournament Written for You",
      narrator:
        "Fairy Yun Xi, guardian of Azure Mist, calls a tournament to settle the valley's quarrels, and you read the page before you arrive: the villain cheats, is exposed, and is beaten bloody by Lin Feng before the whole valley. Lin Feng enters the ring certain of his lines, with Elder Mo whispering in his ring. You bow to him like a gentle young master and ask him to go easy on you. The crowd laughs. Lin Feng laughs. Only Yun Xi, who can see a little of what you see, does not.",
      objectiveLabel: "Resolve 1 domain: Azure Mist Spirit Valley",
      objectiveType: "conquered",
      targetId: "azure_mist_valley",
      target: 1,
      rewardInsight: 2,
      rewardStones: 200,
      rewardResources: { beast_core: 4, cold_iron: 10 },
      choices: [
        {
          label: "[Immortal] Beat him cleanly and leave him his pride",
          type: "right",
          r: 10,
          d: 0,
          fame: 12,
          setFlag: "spared_lin_feng",
          outcomeText:
            "Three exchanges, no cruelty. You catch his falling sword and hand it back hilt-first. The valley cheers, and Lin Feng does not know where to put his eyes.",
        },
        {
          label: "[Heavenly Demon] Let him win two rounds, then break him in the final",
          type: "demon",
          r: 0,
          d: 10,
          infamy: 10,
          setFlag: "lin_feng_broken_in_ring",
          outcomeText:
            "You let him taste victory twice, so the third fall is from higher. When his ring hand breaks, a wisp of gold luck snaps loose, and you breathe it in.",
        },
        {
          label: "[Fated Villain] Play the cheating scene, with his name on the evidence",
          type: "neutral",
          r: 5,
          d: 6,
          influence: 10,
          setFlag: "framed_lin_feng",
          outcomeText:
            "The forged talisman the Script meant for your sleeve turns up in his. You plead for leniency with tears in your eyes; the elders praise your mercy as he is dragged off, cursing.",
        },
      ],
    },
    {
      id: "ch2_b5",
      title: "Elder Mo Wakes",
      narrator:
        "That night the ring speaks without its host. Elder Mo rises out of it, an old cultivator made of smoke, and stares at you for a long time. “{fullName},” he whispers. “I watched them burn your mountain. You were erased.” Then the Script turns a page: the old soul seizes Lin Feng's body, and Lin Yue's thread goes black from end to end. The Correction has decided she dies tonight, by her own brother's hand, so that his grief will make him a hero. Stand beside her.",
      objectiveLabel: "Reach 30 affection with Lin Yue and open 8 acupoints",
      objectiveType: "bond",
      targetId: "linyue",
      target: 30,
      also: [{ objectiveType: "acupoints", target: 8, more: 2 }],
      rewardInsight: 2,
      rewardStones: 220,
      rewardPills: { qiPill: 1, meridianPill: 1 },
    },
    {
      id: "ch2_b6",
      title: "The First Fate Harvest",
      narrator:
        "One finger on the boy's brow breaks Elder Mo's grip, and the old soul shrieks back into the ring. Lin Feng kneels in the wet grass with his sister alive behind you, his gold thread fraying where Heaven's luck no longer knows whom to serve. For the first time you see a Fate Harvest from the inside: a whole destiny, loose and shining, waiting for a hand. Your own cultivation surges toward it; Qi Condensation III is one breath away. Decide what a Son of Destiny is worth.",
      objectiveLabel: "Break through to Qi Condensation III",
      objectiveType: "realm",
      target: 3,
      more: 1,
      rewardInsight: 2,
      rewardStones: 260,
      rewardResources: { starsteel: 4, spirit_quartz: 6 },
      choices: [
        {
          label: "[Immortal] Release his stolen luck back into the valley",
          type: "right",
          r: 12,
          d: 0,
          fame: 15,
          setFlag: "lin_feng_released",
          outcomeText:
            "The gold scatters over Azure Mist like warm rain, and lotus springs that were dry for years run clear. Lin Feng, now simply a talented young man, bows to you and takes his sister's hand. Elder Mo falls silent in the ring.",
        },
        {
          label: "[Heavenly Demon] Harvest it: every last thread",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 14,
          setFlag: "lin_feng_harvested",
          outcomeText:
            "You draw the destiny into your dantian in one long breath. Lin Feng lives, an ordinary man with an empty ring, and the Script's ink around his name smears. Your meridians sing.",
        },
        {
          label: "[Fated Villain] Pour it into Lin Yue, and let him grow again",
          type: "neutral",
          r: 6,
          d: 7,
          influence: 14,
          setFlag: "lin_feng_exploited",
          outcomeText:
            "His luck flows into his sister's thread; you leave him the ring and the hunger. He will grow again, believing you merciful, and whatever he grows, you can reap later.",
        },
      ],
    },
  ],
};
