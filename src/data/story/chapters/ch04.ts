// ---------------------------------------------------------------------------
// CHAPTER IV · The Golden Ledger (Foundation, deeper layers) — day 1
// ---------------------------------------------------------------------------

import type { MainStoryChapterDef } from "../../../types/game";

/** Display names for this chapter's flags where the older wording read crueller than the man (overrides MAIN_STORY_FLAG_META). */
export const CH04_FLAGS: Record<string, { label: string; desc: string }> = {
  mirror_claimed: { label: "Lot Forty-One Claimed", desc: "You outbid the hero by one copper coin, and the mirror woke in your hand." },
  fang_yi_harvested: { label: "Fang Yi: Harvested", desc: "You took back the heavenly eye's fortune, and every forger in the city felt it." },
  fang_yi_exploited: { label: "Fang Yi: Your Appraiser", desc: "You paid the trash young master's debts and hired his heavenly eye." },
};

export const CH04: MainStoryChapterDef = {
  id: "ch4_golden_ledger",
  chapterNum: 4,
  title: "Chapter IV · The Golden Ledger",
  realmTheme: "Foundation Establishment · Jade Merchant Metropolis",
  unlockSummary: "Jade Merchant Metropolis · Inner Pavilion & Throne · Shadow Hall & Archive · Word of the Upper Tribunal",
  beats: [
    {
      id: "ch4_b1",
      title: "The Engagement Banquet",
      narrator:
        "The Jade Merchant Metropolis is preparing a famous humiliation. Fang Yi, the Fang clan's ‘trash young master’, is to have his engagement cancelled before half the city by the family of the heiress Zhao Linyu, and you have read what follows: the vow of revenge, the heavenly eye that opens that very night, the climb from mockery to legend. You take a seat at the banquet as a polite guest from the provinces. When Fang Yi rises, trembling, to swear that one day this whole hall will kneel to him, you are the only person in the room quietly mouthing the words along with him.",
      variants: [
        {
          flag: "chu_tianming_harvested",
          narrator:
            "The Jade Merchant Metropolis is preparing a famous humiliation. Fang Yi, the Fang clan's ‘trash young master’, is to have his engagement cancelled before half the city by the family of the heiress Zhao Linyu, and you have read what follows: the vow of revenge, the heavenly eye that opens that very night, the climb from mockery to legend. You take a seat at the banquet as a polite guest from the provinces, and smile carefully; since the Gorge, an unguarded smile makes the servants drop things. When Fang Yi rises, trembling, to swear that one day this whole hall will kneel to him, you are the only person in the room quietly mouthing the words along with him.",
        },
        {
          flag: "chu_tianming_exploited",
          narrator:
            "The Jade Merchant Metropolis is preparing a famous humiliation. Fang Yi, the Fang clan's ‘trash young master’, is to have his engagement cancelled before half the city by the family of the heiress Zhao Linyu, and you have read what follows: the vow of revenge, the heavenly eye that opens that very night, the climb from mockery to legend. You take a seat at the banquet as a polite guest from the provinces. Two tables away a sect elder is boasting of a manual that went missing from his vault last month; you have been reading it on the road. When Fang Yi rises, trembling, to swear that one day this whole hall will kneel to him, you are the only person in the room quietly mouthing the words along with him.",
        },
      ],
      objectiveLabel: "Reach Foundation Establishment, Layer 3",
      objectiveType: "layer",
      target: 39,
      more: 2,
      rewardInsight: 2,
      rewardStones: 480,
      rewardResources: { spirit_quartz: 10, spirit_ink: 10 },
    },
    {
      id: "ch3_pavilion",
      title: "Tea in the Inner Pavilion",
      narrator:
        "Word of the banquet reaches Cloudpeak before you do: an engagement torn up before half a city, a young man vowing revenge, and in all that shouting not one person asking the bride what she wanted. That evening the Crimson-Jade Inner Pavilion opens its silk screens over the misted cliffs, and by nightfall it is the loudest room on the mountain. Bai Ruoxi has challenged Ming Yue's pipa to a duel no one understands. Su Tang is selling the banquet at two rumours for a copper. Ye Wan'er is betting on everything, the heiress included. Every woman here was written as somebody's prize: a hero's first love, a hero's reward, a hero's grief. Not one of them was written a scene in which she sits with other women and chooses anything. The Script counts strength in swords; yours is this room, and the small quarrels, hopes and gossip that run through it like a pulse. Light the lanterns and host them.",
      variants: [
        {
          flag: "hua_qian_bound",
          narrator:
            "Word of the banquet reaches Cloudpeak before you do: an engagement torn up before half a city, a young man vowing revenge, and in all that shouting not one person asking the bride what she wanted. That evening the Crimson-Jade Inner Pavilion opens its silk screens over the misted cliffs, and by nightfall it is the loudest room on the mountain. Bai Ruoxi has challenged Ming Yue's pipa to a duel no one understands. Su Tang is selling the banquet at two rumours for a copper. Ye Wan'er is betting on everything, the heiress included, and Hua Qian sits with her back to the wall, the Blood-Lotus ledger in her lap, slowly learning that nobody here is for sale. Every woman in the room was written as somebody's prize. Not one was written a scene in which she sits with other women and chooses anything. The Script counts strength in swords; yours is this room, and the small quarrels, hopes and gossip that run through it like a pulse. Light the lanterns and host them.",
        },
        {
          flag: "hua_qian_turned",
          narrator:
            "Word of the banquet reaches Cloudpeak before you do: an engagement torn up before half a city, a young man vowing revenge, and in all that shouting not one person asking the bride what she wanted. That evening the Crimson-Jade Inner Pavilion opens its silk screens over the misted cliffs, and by nightfall it is the loudest room on the mountain. Bai Ruoxi has challenged Ming Yue's pipa to a duel no one understands. Su Tang is selling the banquet at two rumours for a copper, and your funeral at three. Ye Wan'er is betting on everything, the heiress included. Every woman here was written as somebody's prize: a hero's first love, a hero's reward, a hero's grief. Not one of them was written a scene in which she sits with other women and chooses anything. The Script counts strength in swords; yours is this room, and the small quarrels, hopes and gossip that run through it like a pulse. Light the lanterns and host them.",
        },
      ],
      objectiveLabel: "Host a gathering",
      objectiveType: "did",
      targetId: "gathering",
      target: 1,
      quick: true,
      opens: ["gatherings"],
      rewardInsight: 1,
      rewardStones: 490,
      rewardHerbs: { lotus: 2, orchid: 1 },
    },
    {
      id: "ch4_b2",
      title: "Ledgers in a Spymaster's Sleeve",
      narrator:
        "A woman in plain grey is waiting in your guest room when you return, though no guard saw her enter. Gu Qingcheng was once chosen as a concubine for the Upper Court; she walked out of it instead, carrying its cipher ledgers in her sleeves. “Every accident in the Nine Provinces has a line in here,” she says. “Who paid, who died, which hero profited.” Your name is on the newest page in black ink, beside a seal you have seen before, on Hua Qian's contract. The payer is the Upper Tribunal, and the hand that signs is Patriarch Cang's. “Give me a hall with no windows,” she says, “and I will give you eyes in every city, and a price on every man who sells an accident.”",
      variants: [
        {
          flag: "hua_qian_turned",
          narrator:
            "A woman in plain grey is waiting in your guest room when you return, though no guard saw her enter. Gu Qingcheng was once chosen as a concubine for the Upper Court; she walked out of it instead, carrying its cipher ledgers in her sleeves. “Every accident in the Nine Provinces has a line in here,” she says. “Who paid, who died, which hero profited.” Your name is on the newest page, struck through and marked deceased, beside the seal from Hua Qian's contract. Below it, in fresher ink, someone has written it again. The payer is the Upper Tribunal, and the hand that signs is Patriarch Cang's. “Give me a hall with no windows,” she says, “and I will give you eyes in every city, and a price on every man who sells an accident.”",
        },
        {
          flag: "hua_qian_bound",
          narrator:
            "A woman in plain grey is waiting in your guest room when you return, though no guard saw her enter. Gu Qingcheng was once chosen as a concubine for the Upper Court; she walked out of it instead, carrying its cipher ledgers in her sleeves. “Every accident in the Nine Provinces has a line in here,” she says. “Who paid, who died, which hero profited.” Several of the newest lines are brokers of the Blood-Lotus, closed in red; Hua Qian has been busy. Your own name sits beside the seal from her contract. The payer is the Upper Tribunal, and the hand that signs is Patriarch Cang's. “Give me a hall with no windows,” she says, “and I will give you eyes in every city, and a price on every man who sells an accident.”",
        },
      ],
      objectiveLabel: "Build the Shadow Hall and recruit 3 companions",
      objectiveType: "recruited",
      target: 3,
      also: [{ objectiveType: "building", target: 1, targetId: "shadow_hall", more: 1 }],
      opens: ["shadow"],
      rewardInsight: 2,
      rewardStones: 520,
      rewardScrolls: { companionManual: 1 },
    },
    {
      id: "ch3_throne",
      title: "The Seat Under the Dust",
      narrator:
        "Gu Qingcheng's ledgers name the accidents. Within the week the accidents themselves are climbing your stair: a farmer whose field a young master trampled while chasing his destiny, a widow whose son was beaten for standing in a hero's way, a herb girl a righteous sect refused to hear. Each of them is a line in the spymaster's cipher, paid for and closed, and not one has ever been told so. They came expecting a demon, because the Righteous Alliance would not see them and a demon at least might listen. Su Tang sweeps out the Hall of the Sovereign for them, and under the dust of ages stands the throne where you once judged a sect of ten thousand. The armrests are worn smooth in the shape of your hands. The Script hands justice to whoever it is flattering this year; you never needed its permission. Sit, and hear the first of them.",
      variants: [
        {
          flag: "lin_feng_released",
          narrator:
            "Gu Qingcheng's ledgers name the accidents. Within the week the accidents themselves are climbing your stair: a farmer whose field a young master trampled while chasing his destiny, a widow whose son was beaten for standing in a hero's way, and an old woman from Azure Mist, where the lotus springs run clear again, who has come to thank the demon of Cloudpeak and does not know how to begin. Each of the others is a line in the spymaster's cipher, paid for and closed, and not one has ever been told so. They came because the Righteous Alliance would not see them. Su Tang sweeps out the Hall of the Sovereign for them, and under the dust of ages stands the throne where you once judged a sect of ten thousand. The armrests are worn smooth in the shape of your hands. The Script hands justice to whoever it is flattering this year; you never needed its permission. Sit, and hear the first of them.",
        },
      ],
      objectiveLabel: "Hold an audience on the throne",
      objectiveType: "did",
      targetId: "audience",
      target: 1,
      quick: true,
      opens: ["throne"],
      rewardInsight: 1,
      rewardStones: 510,
      rewardResources: { spirit_ink: 6 },
    },
    {
      id: "ch4_archive",
      title: "The Locked Shelf",
      narrator:
        "At the bottom of Gu Qingcheng's ledger chest lies the first page of the Tribunal's first ledger, written before it had a cipher, in a careful upright hand that holds its brush the way you once told children to: ‘Cloudpeak library, burned in full. Paid.’ It was not burned in full. Under the collapsed pagoda of the Scripture Tower, behind a lock that answers only your Qi, one shelf of jade slips survived the Correction. The manuals are in your own hand. In their margins, in a dozen younger hands, are your disciples' practice notes: ‘Master says breathe from the heel.’ ‘Master says I am too proud. Master is right.’ The righteous sects teach your arts today under other men's names, and the Script calls that history. The shelf beside it Su Tang has already claimed for something new: a book for each person who has climbed your stair, filling a page at a time as you live it with them. Most of the pages are still blank. She has read every one that is not. Restore the tower, and give those slips a shelf again.",
      variants: [
        {
          flag: "chu_tianming_exploited",
          narrator:
            "At the bottom of Gu Qingcheng's ledger chest lies the first page of the Tribunal's first ledger, written before it had a cipher, in a careful upright hand that holds its brush the way you once told children to: ‘Cloudpeak library, burned in full. Paid.’ It was not burned in full. Under the collapsed pagoda of the Scripture Tower, behind a lock that answers only your Qi, one shelf of jade slips survived the Correction, and beside it waits the pile Chu Tianming's luck keeps tripping over and sending home. The manuals are in your own hand. In their margins, in a dozen younger hands, are your disciples' practice notes: ‘Master says breathe from the heel.’ ‘Master says I am too proud. Master is right.’ The righteous sects teach your arts under other men's names, and the Script calls that history. The shelf beside it Su Tang has already claimed for something new: a book for each person who has climbed your stair, filling a page at a time as you live it with them. Most of the pages are still blank. She has read every one that is not. Restore the tower, and give those slips a shelf again.",
        },
      ],
      objectiveLabel: "Restore the Archive Pavilion (Lv.1)",
      objectiveType: "building",
      targetId: "scripture_tower",
      target: 1,
      quick: true,
      opens: ["archive"],
      rewardInsight: 1,
      rewardStones: 500,
      rewardScrolls: { meditationScroll: 1 },
    },
    {
      id: "ch4_b3",
      title: "Lot Forty-One",
      narrator:
        "At the Golden Vault auction house, lot forty-one is a cracked bronze mirror that no one wants. The Script says Fang Yi's new heavenly eye will see through the rust to a Heaven-forged treasure, that he will buy it for three copper coins, and that the room will laugh until it learns what he bought. You arrive early. Liu Qing, a courtesan broker who bought her own freedom and sells everyone else's secrets, tells you the auctioneer's habits for the price of a smile. Bai Zhan, the heiress's spear captain, watches you the way soldiers watch the sky before a storm. The Golden Vault seats its bidders by trade, not by rank: a guest who cannot name the grade of a pill, the temper of a blade or the age of an ink sits at the back, and the back bids last. Earn a seat at the front.",
      variants: [
        {
          flag: "chu_tianming_harvested",
          narrator:
            "At the Golden Vault auction house, lot forty-one is a cracked bronze mirror that no one wants. The Script says Fang Yi's new heavenly eye will see through the rust to a Heaven-forged treasure, that he will buy it for three copper coins, and that the room will laugh until it learns what he bought. You arrive early. Liu Qing, a courtesan broker who bought her own freedom and sells everyone else's secrets, tells you the auctioneer's habits for the price of a smile, then looks at you sharply and says the smile is worth more than she charged. Bai Zhan, the heiress's spear captain, watches you the way soldiers watch the sky before a storm. The Golden Vault seats its bidders by trade, not by rank: a guest who cannot name the grade of a pill, the temper of a blade or the age of an ink sits at the back, and the back bids last. Earn a seat at the front.",
        },
      ],
      objectiveLabel: "Raise your life skills to a combined level 100",
      objectiveType: "life_total",
      target: 100,
      more: 12,
      rewardInsight: 2,
      rewardStones: 560,
      rewardResources: { cinnabar_ore: 6, spirit_crystal: 4 },
      choices: [
        {
          label: "Name the mirror aloud before the bidding opens",
          type: "right",
          r: 10,
          d: 0,
          fame: 12,
          setFlag: "mirror_returned",
          outcomeText:
            "You show the room what the mirror is before the bidding opens. Zhao Linyu's house keeps its treasure and its honour, the auctioneer who rigged the lot loses his licence, and Fang Yi's great moment becomes an ordinary afternoon.",
        },
        {
          label: "Outbid him by one copper, and wake the mirror in your own hand",
          type: "demon",
          r: 0,
          d: 12,
          infamy: 10,
          setFlag: "mirror_claimed",
          outcomeText:
            "‘Four coppers,’ you say. The room laughs at the eccentric guest, then stops, as the rust falls away in your hands as if it had been waiting for them. For one heartbeat the bronze shows a younger mountain with your banner on it. Fang Yi turns the colour of ash.",
        },
        {
          label: "Let him win the lot, after you swap it for a fake",
          type: "neutral",
          r: 5,
          d: 7,
          influence: 12,
          setFlag: "mirror_swapped",
          outcomeText:
            "Fang Yi wins his lot and his moment and walks out glowing. The real mirror is already in your sleeve. A fake that shows a man exactly what he wants to see will teach him more than the real one ever could. Let the leek grow a little taller.",
        },
      ],
    },
    {
      id: "ch4_b4",
      title: "The Princess and the Heiress",
      narrator:
        "The Metropolis has two queens and they despise each other: Princess Feng Zhi, exiled from the old Imperial Court, who rules the harbour, and Zhao Linyu, auction-house heiress, who rules the money. The Script has written both into Fang Yi's future: the heiress whose house scorned him, who will pour her fortune at his feet, and the princess he will rescue at the Lantern Festival, who will hand him the city's keys. Neither has read it, and both would be insulted. You take tea with each of them on the same afternoon, in different pavilions, and show each the page she was written on. Both are furious, and neither at you. Now settle the Metropolis.",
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
        "Fang Yi comes to settle accounts, his heavenly eye blazing; it has appraised every treasure, every weakness and every price in the city. He turns it on you, and his face goes slack. Where every other man carries a value written in Heaven's gold, you carry a blank: the eye that reads what Heaven prizes cannot appraise a man whose name Heaven no longer writes. It gropes for your age instead, and gives up somewhere before the city was founded. While he stands frozen, the banquet he arranged to unmask you as a fraud unmasks his own debts instead, line by line, in Gu Qingcheng's neat hand.",
      variants: [
        {
          flag: "mirror_swapped",
          narrator:
            "Fang Yi comes to settle accounts, his heavenly eye blazing and lot forty-one in his hands. He raises the mirror to unmask you before the city, and it shows the crowd exactly what he wants it to: his own face, very heroic, and nothing else. Then the paint flakes. He turns the eye on you instead, and his face goes slack. Where every other man carries a value written in Heaven's gold, you carry a blank; it gropes for your age, and gives up somewhere before the city was founded. While he stands frozen, the banquet he arranged to unmask you as a fraud unmasks his own debts instead, line by line, in Gu Qingcheng's neat hand.",
        },
        {
          flag: "mirror_claimed",
          narrator:
            "Fang Yi comes to settle accounts, his heavenly eye blazing; he wants his mirror back, and the city behind it. He turns the eye on you, and his face goes slack. Where every other man carries a value written in Heaven's gold, you carry a blank: the eye that reads what Heaven prizes cannot appraise a man whose name Heaven no longer writes. It gropes for your age instead, and gives up somewhere before the city was founded. While he stands frozen, the banquet he arranged to unmask you as a thief unmasks his own debts instead, line by line, in Gu Qingcheng's neat hand.",
        },
      ],
      objectiveLabel: "Reach Foundation Establishment, Layer 6",
      objectiveType: "layer",
      target: 42,
      more: 2,
      rewardInsight: 2,
      rewardStones: 650,
      rewardPills: { clarityPill: 1, qiPill: 2 },
      choices: [
        {
          label: "Close his heavenly eye for good, and pay his clan's debts",
          type: "right",
          r: 12,
          d: 0,
          fame: 15,
          setFlag: "fang_yi_released",
          outcomeText:
            "His heavenly eye closes for good, and you settle the debts that made a boy desperate enough to want one. Fang Yi becomes a decent merchant who weighs silk honestly, a happier ending than the one he was written, and nobody kneels to anybody.",
        },
        {
          label: "Lift the eye's fortune out of him like a stone from its setting",
          type: "demon",
          r: 0,
          d: 14,
          infamy: 14,
          setFlag: "fang_yi_harvested",
          outcomeText:
            "Every price that eye read, some honest merchant lost. You lift its luck out of him the way a jeweller lifts a stone from its setting, and he sags, ordinary and unhurt. For a moment every treasure in the city glows in your sight. Every forger in the Metropolis sleeps badly that night, and is right to.",
        },
        {
          label: "Pay his debts before the banquet, keep the note, and hire his eye",
          type: "neutral",
          r: 6,
          d: 7,
          influence: 14,
          setFlag: "fang_yi_exploited",
          outcomeText:
            "You forgive his debts before the whole banquet and keep the promissory note in your sleeve. Fang Yi now appraises every auction in the Metropolis for Cloudpeak, and his first report, unasked, is on the Tribunal's own accounts. He thinks you saved him. You did; you simply kept the receipt.",
        },
      ],
    },
    {
      id: "ch4_b6",
      title: "Ink from Above the Clouds",
      narrator:
        "Gu Qingcheng spends three nights decoding the last ledger, then brings it to you without a word. Beside Patriarch Cang's seal, in the margin, someone has written in a second hand (small, neat, shaped like falling stars), not in the Tribunal's cipher but in the Script's own characters: “This one is not where he was written.” Someone else reads the Script. Someone else annotates it. Above the clouds the Upper Tribunal is balancing its books, and your column is in deficit. Climb to the peak of Foundation; you will need it.",
      variants: [
        {
          flag: "hua_qian_turned",
          narrator:
            "Gu Qingcheng spends three nights decoding the last ledger, then brings it to you without a word. Beside Patriarch Cang's seal, in the margin, someone has written in a second hand (small, neat, shaped like falling stars), not in the Tribunal's cipher but in the Script's own characters: “This one is not where he was written. Nor is he dead.” Someone else reads the Script. Someone else annotates it, and was not fooled by your funeral. Above the clouds the Upper Tribunal is balancing its books, and your column is in deficit. Climb to the peak of Foundation; you will need it.",
        },
        {
          flag: "fang_yi_exploited",
          narrator:
            "Gu Qingcheng spends three nights decoding the last ledger, and Fang Yi spends one appraising its ink, then goes very pale. Beside Patriarch Cang's seal, in the margin, someone has written in a second hand (small, neat, shaped like falling stars), not in the Tribunal's cipher but in the Script's own characters: “This one is not where he was written.” Fang Yi looks from the seal to the jade slip from your archive on the desk. “Same brushwork,” he whispers. “Whoever carved this seal learned to write from whoever wrote that.” Someone else reads the Script. Someone else annotates it. Above the clouds the Upper Tribunal is balancing its books, and your column is in deficit. Climb to the peak of Foundation; you will need it.",
        },
      ],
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
