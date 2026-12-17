// ---------------------------------------------------------------------------
// CHAPTER IV · The Golden Ledger (Foundation, deeper layers) — day 1
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

export const CH04: MainStoryChapterDef = {
  id: "ch4_golden_ledger",
  chapterNum: 4,
  title: "Chapter IV · The Golden Ledger",
  realmTheme: "Foundation Establishment · Jade Merchant Metropolis",
  unlockSummary: "Jade Merchant Metropolis · Shadow Intelligence Hall · Word of the Upper Tribunal",
  beats: [
    {
      id: "ch4_b1",
      title: "The Engagement Banquet",
      narrator:
        "The Jade Merchant Metropolis is preparing a famous humiliation. Fang Yi, the Fang clan's 'trash young master', is to have his engagement cancelled before half the city by the family of the heiress Zhao Linyu, and you have read what follows: the vow of revenge, the heavenly eye that opens that very night, the climb from mockery to legend. You take a seat at the banquet as a polite guest from the provinces. When Fang Yi rises, trembling, to swear that one day this whole hall will kneel to him, you are the only person in the room quietly mouthing the words along with him.",
      objectiveLabel: "Reach Foundation Establishment, Layer 3",
      objectiveType: "layer",
      target: 39,
      more: 2,
      rewardInsight: 2,
      rewardStones: 480,
      rewardResources: { spirit_quartz: 10, spirit_ink: 10 },
    },
    {
      id: "ch4_b2",
      title: "Ledgers in a Spymaster's Sleeve",
      narrator:
        "A woman in plain grey is waiting in your guest room when you return, though no guard saw her enter. Gu Qingcheng was once chosen as a concubine for the Upper Court; she walked out of it instead, carrying its cipher ledgers in her sleeves. “Every accident in the Nine Provinces has a line in here,” she says, opening one. “Who paid, who died, which hero profited.” Your name is on the newest page in black ink, beside a seal you have seen before, on Hua Qian's contract. The payer is the Upper Tribunal, and the hand that signs is Patriarch Cang's.",
      objectiveLabel: "Build the Shadow Hall and recruit 3 companions",
      objectiveType: "recruited",
      target: 3,
      also: [{ objectiveType: "building", target: 1, targetId: "shadow_hall", more: 1 }],
      rewardInsight: 2,
      rewardStones: 520,
      rewardScrolls: { companionManual: 1 },
    },
    {
      id: "ch4_b3",
      title: "Lot Forty-One",
      narrator:
        "At the Golden Vault auction house, lot forty-one is a cracked bronze mirror that no one wants. The Script says Fang Yi's new heavenly eye will see through the rust to a Heaven-forged treasure, that he will buy it for three copper coins, and that the room will laugh until it learns what he bought. You arrive early. Liu Qing, a courtesan broker who bought her own freedom and sells everyone else's secrets, tells you the auctioneer's habits for the price of a smile. Bai Zhan, the heiress's spear captain, watches you the way soldiers watch the sky before a storm.",
      objectiveLabel: "Raise your life skills to a combined level 100",
      objectiveType: "life_total",
      target: 100,
      more: 12,
      rewardInsight: 2,
      rewardStones: 560,
      rewardResources: { cinnabar_ore: 6, spirit_crystal: 4 },
      choices: [
        {
          label: "[Immortal] Expose the rigged lot and let the heiress's house keep it",
          type: "right",
          r: 10,
          d: 0,
          fame: 12,
          setFlag: "mirror_returned",
          outcomeText:
            "You show the room what the mirror is before the bidding opens. Zhao Linyu's house keeps its treasure and its honour, and Fang Yi's great moment becomes an ordinary afternoon.",
        },
        {
          label: "[Heavenly Demon] Outbid him by one coin and take its luck",
          type: "demon",
          r: 0,
          d: 12,
          infamy: 10,
          setFlag: "mirror_claimed",
          outcomeText:
            "‘Four coppers,’ you say. The room laughs at the eccentric guest, then stops, as the rust falls away in your hands and Fang Yi turns the colour of ash.",
        },
        {
          label: "[Fated Villain] Let him buy it, after you swap it for a fake",
          type: "neutral",
          r: 5,
          d: 7,
          influence: 12,
          setFlag: "mirror_swapped",
          outcomeText:
            "Fang Yi wins his lot and his moment and walks out glowing. The real mirror is already in your sleeve. Let the leek grow a little taller.",
        },
      ],
    },
    {
      id: "ch4_b4",
      title: "The Princess and the Heiress",
      narrator:
        "The Metropolis has two queens and they despise each other: Princess Feng Zhi, exiled from the old Imperial Court, who rules the harbour, and Zhao Linyu, auction-house heiress, who rules the money. The Script has written both into Fang Yi's future: the heiress whose house scorned him, who will pour her fortune at his feet, and the princess he will rescue at the Lantern Festival, who will hand him the city's keys. Neither has read it, and both would be insulted. You take tea with each of them on the same afternoon, in different pavilions, and leave each one certain you came for her. Now settle the Metropolis.",
      objectiveLabel: "Resolve 3 domains (Jade Merchant Metropolis)",
      objectiveType: "conquered",
      targetId: "jade_merchant_city",
      target: 3,
      rewardInsight: 2,
      rewardStones: 600,
      rewardResources: { heaven_jade: 8, starsteel: 6 },
    },
    {
      id: "ch4_b5",
      title: "The Eye That Saw Nothing",
      narrator:
        "Fang Yi comes to settle accounts, his heavenly eye blazing; it has appraised every treasure, every weakness and every price in the city. He turns it on you, and his face goes slack. Where every other man carries a value written in Heaven's gold, you carry a blank: the eye that reads what Heaven prizes cannot appraise a man whose name Heaven no longer writes. While he stands frozen, the banquet he arranged to unmask you as a fraud unmasks his own debts instead, line by line, in Gu Qingcheng's neat hand.",
      objectiveLabel: "Reach Foundation Establishment, Layer 6",
      objectiveType: "layer",
      target: 42,
      more: 2,
      rewardInsight: 2,
      rewardStones: 650,
      rewardPills: { clarityPill: 1, qiPill: 2 },
      choices: [
        {
          label: "[Immortal] Release his luck and pay off his clan's debts",
          type: "right",
          r: 12,
          d: 0,
          fame: 15,
          setFlag: "fang_yi_released",
          outcomeText:
            "His heavenly eye closes for good, and you settle the debts that made a boy desperate. Fang Yi becomes a decent merchant, a happier ending than the one he was written.",
        },
        {
          label: "[Heavenly Demon] Harvest the eye's fortune and leave him the rest",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 14,
          setFlag: "fang_yi_harvested",
          outcomeText:
            "You lift the appraiser's luck out of him the way a jeweller lifts a stone from its setting. For a moment every treasure in the city glows in your sight. Then they are simply yours.",
        },
        {
          label: "[Fated Villain] Make him your appraiser, on a very short leash",
          type: "neutral",
          r: 6,
          d: 7,
          influence: 14,
          setFlag: "fang_yi_exploited",
          outcomeText:
            "You forgive his debts in public and own them in private. Fang Yi now appraises every auction in the Metropolis for Cloudpeak, grateful and terrified in equal measure.",
        },
      ],
    },
    {
      id: "ch4_b6",
      title: "Ink from Above the Clouds",
      narrator:
        "Gu Qingcheng spends three nights decoding the last ledger, then brings it to you without a word. Beside Patriarch Cang's seal, in the margin, someone has written in a second hand (small, neat, shaped like falling stars), not in the Tribunal's cipher but in the Script's own characters: “This one is not where he was written.” Someone else reads the Script. Someone else annotates it. Above the clouds the Upper Tribunal is balancing its books, and your column is in deficit. Climb to the peak of Foundation; you will need it.",
      objectiveLabel: "Reach Foundation Peak (Layer 9) and open 20 acupoints",
      objectiveType: "layer",
      target: 45,
      more: 2,
      also: [{ objectiveType: "acupoints", target: 20 }],
      rewardInsight: 3,
      rewardStones: 720,
      // Golden Core comes next and asks a Heaven-Stabilising Ward: the first is given, as the Elixir was.
      rewardScrolls: { insightScroll: 1, breakTalisman: 1 },
    },
  ],
};
