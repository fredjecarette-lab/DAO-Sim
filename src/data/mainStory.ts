// =============================================================================
// MAIN STORY — "Sovereign of the Fated Dao" (12 chapters, see docs/STORY_BIBLE.md)
//
// One beat = one scene. `narrator` sets the scene (shown on the Dao Path while the
// objective is open, and again when it completes); `choices` resolve the big
// decisions. Chapters end on the realm breakthroughs of the bible's outline.
// Objective types and their meaning: see StoryObjectiveType in src/types/game.ts
// ("layer" = realmIndex × 9 + layer, e.g. Foundation layer 5 = 4×9+5 = 41).
// Choice tags: [Immortal] = right, [Heavenly Demon] = demon, [Fated Villain] = neutral.
// =============================================================================

import type { MainStoryChapterDef } from "../types/game";

export const MAIN_STORY_CHAPTERS: MainStoryChapterDef[] = [
  // ---------------------------------------------------------------------------
  // CHAPTER I · Ashes of Cloudpeak (Mortal Body → Qi Condensation I) — first hour
  // ---------------------------------------------------------------------------
  {
    id: "ch1_ashes_of_cloudpeak",
    chapterNum: 1,
    title: "Chapter I · Ashes of Cloudpeak",
    realmTheme: "Mortal Body → Qi Condensation I",
    unlockSummary: "Fate Sight awakens · Mountain Gate visitors · Herb Terrace & first acupoints",
    beats: [
      {
        id: "ch1_b1",
        title: "Ash Under the Fingernails",
        narrator:
          "You wake on a cracked altar with ash under your fingernails and a stranger's starved body wrapped around your soul. Cloudpeak lies broken around you: toppled halls, a gate split in two, a stone tablet where someone chiselled away the founder's name. You know whose name it was. Ten thousand years ago it was yours. Beneath the flagstones the old Spirit Vein still hums, faint and loyal, like a dog that never stopped waiting at the door. Sit, breathe, and let it remember you.",
        objectiveLabel: "Meditate 5 times in the ruins",
        objectiveType: "meditates",
        target: 5,
        rewardInsight: 1,
        rewardStones: 40,
        rewardSeeds: { grass: 2 },
      },
      {
        id: "ch1_b2",
        title: "Threads of Gold, Red and Black",
        narrator:
          "On the fifth breath your eyes open differently. Every living thing trails a thread: the crows on the broken eaves trail grey, and so does the tea-terrace maid climbing the slope with a basket (Su Tang, by the way she gossips to herself), though hers glints whenever she tells a small lie. Your own thread is black. Marked for Correction. Very well. Restore the old Herb Terrace and eat something; a man Heaven has marked should at least face it on a full stomach, and you have no intention of facing it soon.",
        objectiveLabel: "Restore the Herb Terrace (Lv.1) and harvest 2 herbs",
        objectiveType: "harvested",
        target: 2,
        also: [{ objectiveType: "building", target: 1, targetId: "herb_terrace" }],
        rewardInsight: 1,
        rewardStones: 55,
        rewardResources: { copper_ore: 12, spirit_bamboo: 10 },
      },
      {
        id: "ch1_b3",
        title: "The Script Unrolls",
        narrator:
          "When you force Qi into your first acupoint, the world tears like wet paper. Behind it hangs the Heavenly Script: columns of gold characters written by no hand you can see, describing this era as calmly as a recipe. The genius Lin Feng rises in Azure Mist. His sister dies so that he may awaken in grief. And the villain of Cloudpeak, a nameless upstart, humiliates him three times and dies on the fourth. You have read a story like this before. Last time you tore the page, and the Script burned your sect for it.",
        objectiveLabel: "Open 3 acupoints on your meridians",
        objectiveType: "acupoints",
        target: 3,
        rewardInsight: 1,
        rewardStones: 65,
        rewardPills: { qiPill: 1 },
        choices: [
          {
            label: "[Immortal] Vow that no one will die to feed this story",
            type: "right",
            r: 8,
            d: 0,
            fame: 8,
            setFlag: "vow_unwritten",
            outcomeText:
              "You speak the vow aloud to an empty courtyard. Somewhere far above the clouds, a pen pauses.",
          },
          {
            label: "[Heavenly Demon] Read the heroes' luck the way a wolf reads a herd",
            type: "demon",
            r: 0,
            d: 8,
            infamy: 6,
            setFlag: "vow_devour",
            outcomeText:
              "Gold threads are only meat that has not been eaten yet. Your black thread drinks the thought and darkens.",
          },
          {
            label: "[Fated Villain] Learn every line, then play the villain better",
            type: "neutral",
            r: 4,
            d: 4,
            influence: 8,
            setFlag: "vow_villain",
            outcomeText:
              "You smile, and decide to be the most courteous villain this Script has ever cast. Let them underestimate you on schedule.",
          },
        ],
      },
      {
        id: "ch1_b4",
        title: "The Thread That Stayed Black",
        narrator:
          "Lin Yue sleeps in the room by the herb terraces with her medicine basket hugged to her chest, and you sit up with your tea and look at her thread. It is still black, and still very short: the Script does not cancel an appointment because a villain opened his gate. Beneath the black runs her own red thread, knotted to a gold one far away. She is Lin Feng's sister, his luck anchor, and the Lin clan's torches will be back before dawn to finish what the Script began. You set down your tea.",
        objectiveLabel: "Take in your first companion at the Mountain Gate",
        objectiveType: "recruited",
        target: 1,
        rewardInsight: 1,
        rewardStones: 80,
        rewardHerbs: { grass: 2 },
        choices: [
          {
            label: "[Immortal] Shelter her openly and cut the black from her thread",
            type: "right",
            r: 10,
            d: 0,
            fame: 8,
            setFlag: "lin_yue_sheltered",
            outcomeText:
              "When the torches climb the stair again, you meet them on the steps with empty hands, in front of the whole valley. They go home. The black ebbs from her thread like ink in rain, and in the morning Lin Yue does not let go of your sleeve for an hour.",
          },
          {
            label: "[Heavenly Demon] Take her in; an anchor is a root, and roots can be pulled",
            type: "demon",
            r: 0,
            d: 10,
            infamy: 6,
            setFlag: "lin_yue_anchor_held",
            outcomeText:
              "One cold glance from the gate sends the torches back down the stair. You move her to a quiet room beside the vein. Her brother's luck now has a tether, and the tether lives in your courtyard.",
          },
          {
            label: "[Fated Villain] Save her with your gentlest smile, and let the hero hear of it",
            type: "neutral",
            r: 5,
            d: 5,
            influence: 8,
            setFlag: "lin_yue_rescued_by_villain",
            outcomeText:
              "You turn the torches back with your gentlest smile, and by morning the whole valley says the 'demon' of Cloudpeak saved Lin Feng's sister. The Script's evening scene curdles, and Lin Yue believes you are the kindest man alive.",
          },
        ],
      },
      {
        id: "ch1_b5",
        title: "The Woman Who Came to Watch",
        narrator:
          "A red parasol arrives at your broken gate the next morning. Ye Wan'er of the Crimson Moon folds it, studies your borrowed face, and laughs. “The valley calls you a gentle young master. I have killed gentle young masters. You are not one.” Her thread is grey and perfectly calm (no Script binds her), and she has come for the best seat in the house. Talk with your people; learn who believes the mask, and who likes what is under it.",
        objectiveLabel: "Hold 2 conversations with companions",
        objectiveType: "chats",
        target: 2,
        rewardInsight: 1,
        rewardStones: 90,
        rewardResources: { beast_hide: 8, spirit_ink: 6 },
      },
      {
        id: "ch1_b6",
        title: "First Breath of Qi",
        narrator:
          "The vein answers you at last. Qi pours through your new meridians in a cold, bright flood, and the mortal shell cracks like an eggshell. Far away in Azure Mist, a ring on a young man's finger grows warm, and an old voice inside it mutters, “Something has come back that should not have.” Your black thread does not fade. But now it hums, like a blade that has found its scabbard.",
        objectiveLabel: "Break through to Qi Condensation I",
        objectiveType: "realm",
        target: 1,
        rewardInsight: 2,
        rewardStones: 120,
        rewardPills: { qiPill: 1 },
        rewardSeeds: { lotus: 1 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // CHAPTER II · The Exiled Genius (Qi Condensation I → III) — hours 1–3
  // ---------------------------------------------------------------------------
  {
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
  },

  // ---------------------------------------------------------------------------
  // CHAPTER III · Lotus and Lantern (Qi Condensation III → Foundation) — hours 3–6
  // ---------------------------------------------------------------------------
  {
    id: "ch3_lotus_and_lantern",
    chapterNum: 3,
    title: "Chapter III · Lotus and Lantern",
    realmTheme: "Qi Condensation III → Foundation Establishment · Crimson Lotus Gorge",
    unlockSummary: "Crimson Lotus Gorge · Alchemy Hall & Mountain Gate · The first Heart Demon",
    beats: [
      {
        id: "ch3_b1",
        title: "Strays at the Gate",
        narrator:
          "Word of the Azure Mist tournament travels faster than you do, and it brings strays. Bai Ruoxi, a Frostveil heiress sold out by her own elders, climbs your stair to duel the man who 'won by smiling', loses in three exchanges, and stays so she can lose again tomorrow. Shen Lian, an alchemist expelled from her sect for forbidden dual-qi elixirs, arrives with a cracked cauldron on her back and inspects your ruined Alchemy Hall like a debt collector. “Show me you can do something useful with your hands,” she says. Give her a hall worth her temper.",
        objectiveLabel: "Build the Alchemy Hall and brew 3 pills",
        objectiveType: "brewed",
        target: 3,
        more: 3,
        also: [{ objectiveType: "building", target: 1, targetId: "alchemy_hall" }],
        rewardInsight: 1,
        rewardStones: 280,
        rewardHerbs: { orchid: 2, lotus: 2 },
      },
      {
        id: "ch3_b2",
        title: "The Peach-Blossom Wanderer",
        narrator:
          "Ming Yue the pipa songstress plays at the Qingyun Border Market, and her song carries a rumour: a charming wanderer named Chu Tianming is walking to the Crimson Lotus Gorge to tame the demoness of its hot springs. His thread is gold braided with peach-blossom pink; every woman in his pages is written to fall for him on sight, the songstress herself included, in a scene set for next week. Ming Yue mentions him with a small frown, as if she has dreamed of him and disliked it. Raise the Mountain Gate so Cloudpeak's banner can travel.",
        objectiveLabel: "Build the Grand Mountain Gate (Lv.1)",
        objectiveType: "building",
        targetId: "grand_gate",
        target: 1,
        more: 1,
        rewardInsight: 1,
        rewardStones: 300,
        rewardResources: { runic_sand: 8, cold_iron: 10 },
      },
      {
        id: "ch3_b3",
        title: "A Knife in the Lantern Light",
        narrator:
          "The assassin comes on the night of the lantern festival, exactly when the Script promised your death. Hua Qian of the Blood-Lotus slips through your window with a knife that has never missed, and finds the lamp lit, two cups poured, and you reading her contract. “Your client pays in jade seals from above the clouds,” you observe. “He doesn't expect you to come back.” Her thread is crimson and black at once; she is carrying your Correction like a parcel. The knife stays very still.",
        objectiveLabel: "Open 15 acupoints",
        objectiveType: "acupoints",
        target: 15,
        more: 3,
        rewardInsight: 2,
        rewardStones: 330,
        rewardScrolls: { shieldTalisman: 2 },
        choices: [
          {
            label: "[Immortal] Burn the contract and let her walk free",
            type: "right",
            r: 10,
            d: 0,
            fame: 8,
            setFlag: "hua_qian_spared",
            outcomeText:
              "The contract curls up in the lamp. She leaves without a word, and comes back three nights later without a knife, only to find out why.",
          },
          {
            label: "[Heavenly Demon] Offer her a better master than coin",
            type: "demon",
            r: 0,
            d: 10,
            infamy: 8,
            setFlag: "hua_qian_bound",
            outcomeText:
              "‘Kill for me and no one will ever sell you again.’ She laughs, then realises you mean it. From that night on, your enemies begin to die in their sleep.",
          },
          {
            label: "[Fated Villain] Pay her double to report you dead",
            type: "neutral",
            r: 5,
            d: 6,
            influence: 10,
            setFlag: "hua_qian_turned",
            outcomeText:
              "She carries your 'death' back to her client with a report you dictate. Somewhere above the clouds, someone believes it, and stops watching you quite so closely.",
          },
        ],
      },
      {
        id: "ch3_b4",
        title: "The Demoness of the Hot Springs",
        narrator:
          "Demoness Chi Lian has ruled the Crimson Lotus Gorge for nearly three hundred years, and she receives you in the steam of her own hot spring with a cup of wine and no intention of being tamed. “A boy with peach blossoms in his hair is coming to save me from you,” she says. “Heaven keeps sending me boys.” At night the old red scar across the sky, the Crimson Eclipse, glows above her valley, and she will not look at it. “My grandmother put that there,” is all she will say. Settle the Gorge before Chu Tianming settles it for you.",
        objectiveLabel: "Resolve 2 domains (Crimson Lotus Gorge)",
        objectiveType: "conquered",
        targetId: "crimson_lotus_gorge",
        target: 2,
        rewardInsight: 2,
        rewardStones: 360,
        rewardResources: { beast_core: 6, spirit_quartz: 8 },
      },
      {
        id: "ch3_b5",
        title: "Peach Blossoms in the Wrong Season",
        narrator:
          "Chu Tianming arrives exactly on schedule, sword drawn, to rescue the demoness and the songstress from the villain of Cloudpeak. But Chi Lian is laughing in your pavilion, Ming Yue is playing for your court and not for him, and the peach-blossom luck he has always worn like perfume finds no one to cling to. It rebounds. Every charm he casts tangles in his own thread until he stands alone in the steam, very handsome and very confused. The women the Script wrote for him have chosen their own story.",
        objectiveLabel: "Share 3 bond scenes with your companions",
        objectiveType: "bond_scenes",
        target: 3,
        more: 1,
        rewardInsight: 2,
        rewardStones: 390,
        // The next scene asks for Foundation Establishment, whose offering is a Breakthrough Elixir (week review, Dec 2026:
        // players stalled there not knowing it is brewed); one is given, the next are yours to brew.
        rewardPills: { foundationPill: 1, breakPill: 1 },
        choices: [
          {
            label: "[Immortal] Release his peach-blossom luck into the Gorge",
            type: "right",
            r: 12,
            d: 0,
            fame: 15,
            setFlag: "chu_tianming_released",
            outcomeText:
              "The pink gold drifts into the springs and every lotus in the Gorge blooms at once. Freed of a charm he never chose, Chu Tianming leaves to court someone the slow way.",
          },
          {
            label: "[Heavenly Demon] Harvest it before it rots",
            type: "demon",
            r: 0,
            d: 14,
            infamy: 12,
            setFlag: "chu_tianming_harvested",
            outcomeText:
              "You inhale the peach-blossom fortune whole. He walks out of the Gorge an ordinary, pretty wanderer; you walk out a shade more dangerous to look at.",
          },
          {
            label: "[Fated Villain] Let him keep it, and send him at your rivals",
            type: "neutral",
            r: 6,
            d: 7,
            influence: 14,
            setFlag: "chu_tianming_exploited",
            outcomeText:
              "You 'forgive' him over wine and point his wandering feet at the sects that mocked Cloudpeak. A destined hero always stumbles onto treasure; now, each month, a share of it stumbles onto your doorstep.",
          },
        ],
      },
      {
        id: "ch3_b6",
        title: "Foundation Under a Bleeding Moon",
        narrator:
          "At the threshold of Foundation the Script pushes back in earnest for the first time. Your Heart Demon wears the shape of Cloudpeak burning, and of a young disciple holding the torch who says “Forgive me, Master” in a voice you almost remember. You walk through the fire anyway. When you open your eyes, a fan-wielding scholar is sitting on your steps: Xie Wuyou, a disgraced minister who has followed your name across two provinces. “Every hero they send you loses,” he says, bowing. “I would like to serve whoever keeps winning.”",
        objectiveLabel: "Break through to Foundation Establishment",
        objectiveType: "realm",
        target: 4,
        more: 1,
        rewardInsight: 3,
        rewardStones: 450,
        rewardResources: { heaven_jade: 6, runic_sand: 10 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // CHAPTER IV · The Golden Ledger (Foundation, deeper layers) — day 1
  // ---------------------------------------------------------------------------
  {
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
  },

  // ---------------------------------------------------------------------------
  // CHAPTER V · Bamboo and Cauldron (Foundation → Golden Core) — days 1–2
  // ---------------------------------------------------------------------------
  {
    id: "ch5_bamboo_and_cauldron",
    chapterNum: 5,
    title: "Chapter V · Bamboo and Cauldron",
    realmTheme: "Foundation Establishment → Golden Core · Emerald Bamboo Sanctuary",
    unlockSummary: "Emerald Bamboo Sanctuary · Mountain Gate Lv.2 · The first great Correction",
    beats: [
      {
        id: "ch5_b1",
        title: "A Cauldron Fell from the Sky",
        narrator:
          "In the Emerald Bamboo Sanctuary a bronze cauldron fell out of a clear sky into the courtyard of a young alchemist named Mu Qingyang, and since then every pill he touches comes out perfect. The Sanctuary calls it a blessing. Shen Lian calls it cheating and wants to see it. Through Fate Sight the cauldron is the brightest object you have ever seen, and it is hungry: thin threads run from it into every living herb for a hundred li. Prepare your own furnace. The Script has scheduled a Pill Conference, and your pill is written to explode.",
        objectiveLabel: "Alchemy Hall Lv.3 and brew 10 pills in total",
        objectiveType: "brewed",
        target: 10,
        more: 3,
        also: [{ objectiveType: "building", target: 3, targetId: "alchemy_hall" }],
        rewardInsight: 2,
        rewardStones: 760,
        rewardHerbs: { orchid: 3, lotus: 3 },
      },
      {
        id: "ch5_b2",
        title: "The Herb Spirit's Question",
        narrator:
          "A barefoot girl with leaves in her hair is hiding in your herb terrace, chatting with your spirit grass. Yao Ling was a lingzhi for three hundred years before she became a person, and she ran from the Sanctuary because Mu Qingyang's cauldron dreams about her. “It wants me as an ingredient,” she says brightly, as if discussing the weather. “He doesn't know yet. Heaven's gifts are always hungry for someone.” Gu Wen, the Sanctuary's master physician, arrives an hour later to fetch her, listens, and quietly asks whether he may stay too.",
        objectiveLabel: "Raise your life skills to a combined level 160",
        objectiveType: "life_total",
        target: 160,
        more: 12,
        rewardInsight: 2,
        rewardStones: 820,
        rewardResources: { dew_grass: 6, spirit_peach: 4 },
      },
      {
        id: "ch5_b3",
        title: "The Flute in the Formation",
        narrator:
          "The Sanctuary's healing springs lie sealed behind a formation no one can open, and Matron Xuan Ji, who has guarded them for two centuries and buried her husband three years ago, is too proud to ask a stranger for help. Her spirit-granddaughter Xiu Yin asks instead, in a voice so soft you have to lean in. She has mapped the whole formation on a single sheet of paper, flute tunings in the margins, and found its flaw: it was drawn to open only for Mu Qingyang. Raise your Mountain Gate so your banner can stand at the Sanctuary's door.",
        objectiveLabel: "Mountain Gate Lv.2 and recruit 4 companions",
        objectiveType: "building",
        targetId: "grand_gate",
        target: 2,
        more: 1,
        also: [{ objectiveType: "recruited", target: 4 }],
        rewardInsight: 2,
        rewardStones: 880,
        rewardScrolls: { spiritArrayScroll: 1 },
      },
      {
        id: "ch5_b4",
        title: "The Pill Conference",
        narrator:
          "The Pill Conference fills the Sanctuary's great hall, and the Script's scene unfolds as written. Almost. Your furnace shudders at exactly the moment it should explode, but Shen Lian taught you which herbs Heaven would sour, and you never put them in. Mu Qingyang's heaven-sent cauldron hums, opens, and yields a nine-pattern pill so beautiful the hall falls silent. Then it keeps humming, and turns its hunger toward the herb spirit standing behind you. The whole Sanctuary sees it. Settle the Sanctuary before its hero eats it.",
        objectiveLabel: "Resolve 4 domains (Emerald Bamboo Sanctuary)",
        objectiveType: "conquered",
        targetId: "emerald_bamboo_sanctuary",
        target: 4,
        rewardInsight: 2,
        rewardStones: 950,
        rewardResources: { thunder_wood: 6, heaven_jade: 8 },
      },
      {
        id: "ch5_b5",
        title: "What the Cauldron Wanted",
        narrator:
          "Mu Qingyang was never cruel; he simply never asked what his gift was eating. When the cauldron drags at Yao Ling he tries to stop it and cannot, and for one terrible moment the hero of the Sanctuary understands what he is. You lay your palm on the bronze and it goes quiet, the way the Spirit Vein went quiet for you on the first day. Xiu Yin's flute steadies the girl; Gu Wen steadies the boy. The cauldron's stolen fortune hangs in the air between you, and the young alchemist looks at you as if you were the hero.",
        objectiveLabel: "Share 6 bond scenes in all and open 25 acupoints",
        objectiveType: "bond_scenes",
        target: 6,
        more: 1,
        also: [{ objectiveType: "acupoints", target: 25, more: 2 }],
        rewardInsight: 2,
        rewardStones: 1020,
        rewardPills: { tribulationPill: 1 },
        choices: [
          {
            label: "[Immortal] Return the cauldron's luck to the herbs it fed on",
            type: "right",
            r: 12,
            d: 0,
            fame: 16,
            setFlag: "mu_qingyang_released",
            outcomeText:
              "The fortune sinks back into bamboo and spring, and the Sanctuary's herbs grow a hand's height overnight. Mu Qingyang buries the cauldron and asks Gu Wen to teach him medicine the slow way.",
          },
          {
            label: "[Heavenly Demon] Harvest the cauldron and all it ever swallowed",
            type: "demon",
            r: 0,
            d: 15,
            infamy: 14,
            setFlag: "mu_qingyang_harvested",
            outcomeText:
              "You drink the cauldron's hunger and its centuries of stolen virtue. Mu Qingyang keeps his talent and loses his miracle; your Qi turns dense and sweet as old honey.",
          },
          {
            label: "[Fated Villain] Keep the cauldron, keep the boy, and feed it carefully",
            type: "neutral",
            r: 6,
            d: 8,
            influence: 14,
            setFlag: "mu_qingyang_exploited",
            outcomeText:
              "The boy brews for Cloudpeak now, in a cauldron that answers to you. He thinks you saved him. You did. You also own the most productive alchemist in the provinces.",
          },
        ],
      },
      {
        id: "ch5_b6",
        title: "The First Great Correction",
        narrator:
          "As your Golden Core begins to condense, the sky over Cloudpeak darkens into characters. The tribulation comes not as lightning but as handwriting, and through Fate Sight you read what it writes: one of your own companions' threads turning black, as your disciples' threads turned ten thousand years ago on the night they raised their swords. For one heartbeat you see the hand behind the clouds (vast, ink-stained, patient) and hear a pen scratch. This is a Correction. Heaven has stopped sending heroes and started rewriting your household.",
        objectiveLabel: "Condense your Golden Core",
        objectiveType: "realm",
        target: 5,
        more: 1,
        rewardInsight: 3,
        rewardStones: 1150,
        rewardResources: { dragon_scale: 4, starsteel: 10 },
        choices: [
          {
            label: "[Immortal] Take the written lightning on yourself",
            type: "right",
            r: 14,
            d: 0,
            fame: 18,
            setFlag: "correction_shielded",
            outcomeText:
              "You stand between the sky and your people and let the sentence strike you instead. Your core forms scarred and stubborn, and everyone watching remembers who stood in front.",
          },
          {
            label: "[Heavenly Demon] Devour the Correction's ink",
            type: "demon",
            r: 0,
            d: 16,
            infamy: 16,
            setFlag: "correction_devoured",
            outcomeText:
              "You open your mouth to the sky and swallow the sentence. Heaven's ink tastes of iron and old paper, and your Golden Core forms black-gold, with a word inside it no one else can read.",
          },
          {
            label: "[Fated Villain] Let it seem to work, then show them the strings",
            type: "neutral",
            r: 7,
            d: 8,
            influence: 16,
            setFlag: "correction_inverted",
            outcomeText:
              "You let the black thread run its course for the sky's benefit, then meet your companion at the end of it and show them who was pulling. Heaven records a betrayal that never happened, and the one it chose becomes the most fiercely loyal soul in Cloudpeak.",
          },
        ],
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // CHAPTER VI · The Frost Crown (Golden Core → Nascent Soul) — days 2–4
  // ---------------------------------------------------------------------------
  {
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
          "On the first night of your Golden Core a star falls into your courtyard and leaves a letter in the snow, written in the Script's own characters, in the same small star-shaped hand you saw in the Tribunal's ledger. “Frostveil. The Snow Queen's wedding is written for the ninth snowfall. She has killed three men to avoid it. You are not the only reader.” The letter melts as you finish it. Bai Ruoxi, reading over your shoulder, goes pale: Frostveil is the home that sold her.",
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
          "The road to Frostveil is blocked by a girl with a thunder sabre who wants to fight everyone. Qin Shuang is cousin to Qin Haoran, the wandering swordsman the Script has named the Snow Queen's destined consort, and she has duelled Bai Ruoxi since childhood: seven wins each, and a fifteenth bout on a frozen river that neither will admit was a draw. Behind her waits Yan Feiyan, a legion marshal whose soldiers are starving at the border because every coin in Frostveil now goes to guarding a wedding. You feed his men before you speak to him. He remembers that.",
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
          "Ying Xue, a tundra ranger sworn to the Queen, leads you to a tomb beneath the glacier where, the Script says, Qin Haoran will find the Frost Emperor's sword, and with it the strength to win his bride. The tomb's guardians are still awake. When you reach the last chamber, the sword waits in the ice, humming toward a destiny that is not yours. Ying Xue watches you with a tracker's patience, waiting to see what kind of man you are when no one important is looking.",
        objectiveLabel: "Win 8 grove duels in total (World › Hunt)",
        objectiveType: "groves",
        target: 8,
        more: 2,
        rewardInsight: 2,
        rewardStones: 1360,
        rewardResources: { starsteel: 10, beast_core: 8 },
        choices: [
          {
            label: "[Immortal] Reseal the tomb; that blade would freeze a province",
            type: "right",
            r: 12,
            d: 0,
            fame: 14,
            setFlag: "frost_sword_sealed",
            outcomeText:
              "You pour your own Qi into the seals and leave the blade asleep. Ying Xue says nothing, but she takes the long way home so she can walk beside you.",
          },
          {
            label: "[Heavenly Demon] Take the sword and the luck asleep inside it",
            type: "demon",
            r: 0,
            d: 14,
            infamy: 12,
            setFlag: "frost_sword_taken",
            outcomeText:
              "The blade bites your palm, then bows to you. When Qin Haoran reaches the tomb a day later, he finds an empty block of ice and a courteous note.",
          },
          {
            label: "[Fated Villain] Leave it there, with a flaw only you can see",
            type: "neutral",
            r: 6,
            d: 8,
            influence: 12,
            setFlag: "frost_sword_cracked",
            outcomeText:
              "One fingertip along the steel leaves a fault no smith could find. Then you set the sword back exactly where the hero expects to discover it.",
          },
        ],
      },
      {
        id: "ch6_b4",
        title: "The Snow Queen",
        narrator:
          "Queen Leng Shuang receives you in a throne room so cold your breath falls as small crystals. She took her crown by killing three treacherous uncles, and she has no intention of handing it to a husband Heaven picked from a list. “Everyone tells me he is my destiny,” she says. “I have outlived three people who told me what my destiny was.” War-Queen Feng Ling of the Ashen Wastes is massing on her southern border, hoping the wedding will distract her. Stand with Frostveil, on whatever terms you choose.",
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
          "On the ninth snowfall Qin Haoran walks onto the frozen lake to duel the villain for the Queen's hand, before a crowd the Script has gathered to watch him win. He is a decent swordsman with an honest face, and he is entirely sure of the ending. You bow, and wait. The ice he chose for his triumph remembers the weight of three dead uncles, and Heaven, busy with its staging, forgot to check it. When the lake cracks under the hero's feet, the whole court sees which of you keeps his balance.",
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
            label: "[Immortal] Pull him from the water and release his destiny",
            type: "right",
            r: 12,
            d: 0,
            fame: 16,
            setFlag: "qin_haoran_released",
            outcomeText:
              "You haul the hero out by his collar and let his borrowed fortune drift away on the wind. He thanks you through chattering teeth and goes home a free man, engaged to no one.",
          },
          {
            label: "[Heavenly Demon] Harvest his destiny while the lake takes his pride",
            type: "demon",
            r: 0,
            d: 15,
            infamy: 14,
            setFlag: "qin_haoran_harvested",
            outcomeText:
              "As he flounders, his gold thread snaps and you gather it in. He crawls out alive, ordinary and soaked; you walk off the lake carrying a destined consort's luck.",
          },
          {
            label: "[Fated Villain] Save him theatrically, and keep his destiny on loan",
            type: "neutral",
            r: 6,
            d: 8,
            influence: 15,
            setFlag: "qin_haoran_exploited",
            outcomeText:
              "You rescue your rival before the whole court, and the court weeps at your grace. Qin Haoran swears a life-debt; his destiny still burns, now pointed wherever you point it.",
          },
        ],
      },
      {
        id: "ch6_b6",
        title: "The Face Beneath the Ice",
        narrator:
          "Your Nascent Soul opens its eyes inside your dantian, and it does not wear your borrowed face. It wears the old one: the founder of Cloudpeak, as he looked ten thousand years ago. Leng Shuang, keeping watch over your seclusion, sees it reflected in the frost on the walls and says nothing for a long while. That night War-Queen Feng Ling's banners cross the southern pass, and among her mercenaries rides a young general whose thread burns like a forge. The Script's next hero has found you first.",
        objectiveLabel: "Break through to Nascent Soul",
        objectiveType: "realm",
        target: 6,
        more: 1,
        rewardInsight: 3,
        rewardStones: 1700,
        rewardResources: { dragon_scale: 6, void_essence: 2 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // CHAPTER VII · Ash and Iron (Nascent Soul → Soul Transformation) — days 4–8
  // ---------------------------------------------------------------------------
  {
    id: "ch7_ash_and_iron",
    chapterNum: 7,
    title: "Chapter VII · Ash and Iron",
    realmTheme: "Nascent Soul → Soul Transformation · Ashen Blade Wastes",
    unlockSummary: "Ashen Blade Wastes · Volcanic forges · The war-god's last campaign",
    beats: [
      {
        id: "ch7_b1",
        title: "The War-God Remembers",
        narrator:
          "Duan Lie remembers being a god. At seventeen the Script handed him the memories of a war-deity who died ten thousand battles ago, and since then every army he leads is larger on the morning after a victory. Now he has named the Sovereign of Cloudpeak a demon and marched into the Ashen Blade Wastes to unite its twelve mercenary banners against you. Through Fate Sight his thread is not gold but molten bronze, wrapped around a battlefield that does not exist yet. He has already written your defeat; he simply has not fought it.",
        objectiveLabel: "Reach Nascent Soul, Layer 3 and recruit 7 companions",
        objectiveType: "layer",
        target: 57,
        more: 2,
        also: [{ objectiveType: "recruited", target: 7 }],
        rewardInsight: 2,
        rewardStones: 1800,
        rewardResources: { demon_core: 6, ironwood: 12 },
      },
      {
        id: "ch7_b2",
        title: "Forge-Mistress of the Volcano",
        narrator:
          "Yan Ming runs the last free forge in the Wastes, inside a volcano, and refuses to arm either side of a war she calls 'two boys shouting'. She changes her mind when you sketch, on the back of her own invoice, a blade that should not be possible, and ask how she would temper it. Her laugh is as loud as her bellows. “Finally, a customer with taste,” she says, and moves into your Artifact Forge the same week, bringing her own anvil and a great many opinions about your furnace.",
        objectiveLabel: "Artifact Forge Lv.4 and forge 12 artifacts in total",
        objectiveType: "forged",
        target: 12,
        more: 2,
        also: [{ objectiveType: "building", target: 4, targetId: "artifact_forge" }],
        rewardInsight: 2,
        rewardStones: 1900,
        rewardResources: { starsteel: 14, earth_marrow: 4 },
      },
      {
        id: "ch7_b3",
        title: "The Iron Mountain",
        narrator:
          "Between Duan Lie's legions and your border lies a single pass, and in it stands a single man: Tie Shan, the Iron Mountain, who has held one wall or another for thirty years against everyone. Yan Feiyan rides out to meet his old comrade, and the two grey veterans drink an entire night away in the snow. By morning Tie Shan has decided that a sect master who feeds soldiers before he recruits them is worth holding a pass for. Open your Mountain Gate to the Wastes.",
        objectiveLabel: "Mountain Gate Lv.3 and reach Combat Lv.44",
        objectiveType: "building",
        targetId: "grand_gate",
        target: 3,
        also: [{ objectiveType: "combat_level", target: 44, more: 2 }],
        rewardInsight: 2,
        rewardStones: 2000,
        rewardScrolls: { thunderWard: 1, lightningScroll: 2 },
      },
      {
        id: "ch7_b4",
        title: "The Dugu Blood Trial",
        narrator:
          "Dugu Xue is the only survivor of the Dugu clan's blood trial, where a hundred cousins fought until one remained, and the Script has written her as Duan Lie's sword-wife. She has other plans. She walks into your camp at midnight with her sword drawn and announces that she will follow no one she has not failed to kill. “He is strong,” she says of the war-god. “You are something else. I want to know what.” Her thread is red, but it is not tied to him; it is tied to her own blade.",
        objectiveLabel: "Open 36 acupoints",
        objectiveType: "acupoints",
        target: 36,
        more: 3,
        rewardInsight: 2,
        rewardStones: 2150,
        rewardPills: { flameCorePill: 1, meridianPill: 1 },
        choices: [
          {
            label: "[Immortal] Duel her without killing: show her a sword that protects",
            type: "right",
            r: 12,
            d: 0,
            fame: 14,
            setFlag: "dugu_xue_tempered",
            outcomeText:
              "You fight until dawn and never once strike to kill. She is furious, then curious, then, at sunrise, quiet. “Again tomorrow,” she says, which from her is a vow.",
          },
          {
            label: "[Heavenly Demon] Fight to the edge of death, hers and yours",
            type: "demon",
            r: 0,
            d: 14,
            infamy: 12,
            setFlag: "dugu_xue_blooded",
            outcomeText:
              "You both bleed and neither falls. When she finally lowers her sword she is laughing, delighted, as if she has found the only other person alive who speaks her language.",
          },
          {
            label: "[Fated Villain] Lose the first exchange, on purpose",
            type: "neutral",
            r: 6,
            d: 8,
            influence: 12,
            setFlag: "dugu_xue_intrigued",
            outcomeText:
              "You let her nick your sleeve, and bow. She sees the feint at once, and it fascinates her more than any victory could. She follows you to learn what else you are hiding.",
          },
        ],
      },
      {
        id: "ch7_b5",
        title: "The Field of Empty Banners",
        narrator:
          "The war-god's great battle comes on the day the Script appointed, on the plain it appointed, and Duan Lie leads twelve banners onto it in perfect order. Your army is not there. War-Queen Feng Ling, who conquered those twelve banners in the first place, has spent the week listening to Xie Wuyou explain exactly whose war this is, and when the horns sound, her mercenaries simply turn around and go home. The reincarnated god of war stands alone on a field of dropped flags, with ten thousand battles in his memory and no one to fight.",
        objectiveLabel: "Resolve 6 domains (Ashen Blade Wastes)",
        objectiveType: "conquered",
        targetId: "ashen_blade_wastes",
        target: 6,
        rewardInsight: 2,
        rewardStones: 2300,
        rewardResources: { dragon_scale: 8, demon_core: 8 },
        choices: [
          {
            label: "[Immortal] Release the war-god's fortune and send his soldiers home",
            type: "right",
            r: 14,
            d: 0,
            fame: 18,
            setFlag: "duan_lie_released",
            outcomeText:
              "The bronze thread uncoils, and ten thousand remembered battles finally rest. Duan Lie, a young man again, asks what people do when there is no war. You tell him to try farming.",
          },
          {
            label: "[Heavenly Demon] Harvest ten thousand battles of destiny",
            type: "demon",
            r: 0,
            d: 16,
            infamy: 16,
            setFlag: "duan_lie_harvested",
            outcomeText:
              "You draw the war-god's fortune into your soul, and for a moment every victory he ever won is yours to remember. He kneels, mortal and empty, while Feng Ling watches you with open hunger.",
          },
          {
            label: "[Fated Villain] Make the war-god your general",
            type: "neutral",
            r: 7,
            d: 8,
            influence: 16,
            setFlag: "duan_lie_exploited",
            outcomeText:
              "You offer him a war worth fighting: against the sky that used him. Duan Lie swears his sword to Cloudpeak, never quite noticing that you chose his battlefield before he did.",
          },
        ],
      },
      {
        id: "ch7_b6",
        title: "An Invitation in Black Lacquer",
        narrator:
          "Your soul transforms in the ash of the battlefield, and in the heat of it another memory surfaces: the young disciple with the torch, ten thousand years ago, had an old man's eyes. When you open your own, an envoy in white is kneeling at the edge of camp, holding a box of black lacquer. Inside is an invitation from Cardinal Yin of the Upper Tribunal, Patriarch Cang's enforcer, to attend a coronation in the Velvet Abyss. Feng Ling reads it over your shoulder and laughs. “Whose coronation?” The invitation does not say.",
        objectiveLabel: "Break through to Soul Transformation",
        objectiveType: "realm",
        target: 7,
        more: 1,
        rewardInsight: 3,
        rewardStones: 2500,
        rewardResources: { void_essence: 4, immortal_wood: 4 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // CHAPTER VIII · The Velvet Throne (Soul Transformation → Void Tribulation) — days 8–14
  // ---------------------------------------------------------------------------
  {
    id: "ch8_velvet_throne",
    chapterNum: 8,
    title: "Chapter VIII · The Velvet Throne",
    realmTheme: "Soul Transformation → Void Tribulation · Velvet Abyss Citadel",
    unlockSummary: "Velvet Abyss Citadel · Cardinal Yin's coup · The lantern of erased souls",
    beats: [
      {
        id: "ch8_b1",
        title: "The Hidden Bloodline",
        narrator:
          "The Velvet Abyss is a city of silk, smoke and teeth, ruled for twelve centuries by Empress Ye Mo. Its newest legend is Ye Xuan: a foundling raised by Cardinal Yin, who learned at nineteen that a demon-emperor's blood runs in his veins and that he is destined to overthrow the throne that wronged his ancestors. You know this story too: the hidden bloodline, the wise mentor, the tyrant on the throne. What it never says is who hid the bloodline, who raised the boy, and who profits when he wins. Through Fate Sight, the Cardinal's thread runs straight up into the clouds.",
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
          "Mei Ying, last scion of the nine-tailed foxes, meets you at the city gate wearing your own face, to see what you will do. You compliment the likeness and suggest the eyes are too kind. She drops the illusion, laughing. “Nine hundred years, and you are the first man who did not flinch.” She is the Empress's courtier and her rival, and the Script has written her as Ye Xuan's first conquest, which she finds deeply insulting. In exchange for your company she offers you the court: every whisper, every knife, every door.",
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
        id: "ch8_b3",
        title: "The Ghost Bride's Lantern",
        narrator:
          "Shu Yao died at twenty-six on her wedding night, four centuries ago, and has walked the Abyss ever since with a soul-lantern in her hands. Inside it flicker the people the Script killed off the page: villains who had served their purpose, rivals who were inconvenient, girls who died so a hero could grieve. One light flares when it sees you. It was a disciple of Cloudpeak, she says: one who did not raise a sword against you. He has waited ten thousand years to tell you he is sorry he could not stop the others.",
        objectiveLabel: "Raise your life skills to a combined level 320",
        objectiveType: "life_total",
        target: 320,
        more: 12,
        rewardInsight: 2,
        rewardStones: 2900,
        rewardResources: { spirit_crystal: 10, phoenix_feather: 2 },
        choices: [
          {
            label: "[Immortal] Free every soul in the lantern",
            type: "right",
            r: 14,
            d: 0,
            fame: 16,
            setFlag: "lantern_souls_freed",
            outcomeText:
              "The lantern opens, and a thousand forgotten lights rise over the Abyss like a festival. Shu Yao watches them go and weeps for the first time in four hundred years. Afterward, she stays.",
          },
          {
            label: "[Heavenly Demon] Take their resentment as fuel against Heaven",
            type: "demon",
            r: 0,
            d: 16,
            infamy: 14,
            setFlag: "lantern_souls_devoured",
            outcomeText:
              "Every erased villain hates the Script as much as you do; you give that hatred a body. Your soul darkens and widens, and Shu Yao, who has always liked dangerous men, draws closer.",
          },
          {
            label: "[Fated Villain] Swear them in as your unseen witnesses",
            type: "neutral",
            r: 7,
            d: 8,
            influence: 16,
            setFlag: "lantern_souls_sworn",
            outcomeText:
              "The dead have nothing to do and see everything. By the next moon Cloudpeak has ears in every graveyard of the Nine Provinces, and Shu Yao keeps the ledger.",
          },
        ],
      },
      {
        id: "ch8_b4",
        title: "Dinner with the Empress",
        narrator:
          "Empress Ye Mo invites you to dinner on the night before the eclipse, with her executioner Yan Luo standing silent behind her chair. She knows about the coup. She knows about the boy. She has known for nineteen years and let it grow, because she wanted to see who held the leash. “You and I,” she says, pouring the wine herself, 'are the only two people in this city who have read the ending. The difference is that I intend to survive it.' Yan Luo says nothing at all, but his thread leans toward you like a blade toward a whetstone.",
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
          "At the eclipse Ye Xuan storms the throne room exactly as written, his demon blood blazing, Cardinal Yin's legions at his back. Then he sees what you made sure he would see: the Cardinal's orders, in Gu Qingcheng's decoded cipher, naming him a disposable heir to be killed by the Tribunal the moment he took the throne. The hero stops in the middle of his own destiny. Cardinal Yin flees upward through a crack in the sky toward the Upper Realm, leaving behind a boy who was raised as a weapon and never told.",
        objectiveLabel: "Resolve 7 domains (Velvet Abyss Citadel)",
        objectiveType: "conquered",
        targetId: "velvet_abyss_citadel",
        target: 7,
        rewardInsight: 3,
        rewardStones: 3250,
        rewardResources: { void_essence: 6, dragon_scale: 10 },
        choices: [
          {
            label: "[Immortal] Release his destiny and give him back his own name",
            type: "right",
            r: 14,
            d: 0,
            fame: 18,
            setFlag: "ye_xuan_released",
            outcomeText:
              "The demon-emperor's fortune burns away and leaves a young man with his mother's eyes. Empress Ye Mo, who was ready to kill him, offers him a seat at her table instead.",
          },
          {
            label: "[Heavenly Demon] Harvest a bloodline Heaven spent nineteen years growing",
            type: "demon",
            r: 0,
            d: 16,
            infamy: 16,
            setFlag: "ye_xuan_harvested",
            outcomeText:
              "You drink the hidden bloodline's luck in a single breath. The Abyss bows, not to the Empress, not to the boy, but to the guest who walked out of the eclipse carrying their fortune.",
          },
          {
            label: "[Fated Villain] Seat him beside the Empress, both in your debt",
            type: "neutral",
            r: 7,
            d: 9,
            influence: 16,
            setFlag: "ye_xuan_exploited",
            outcomeText:
              "You broker a peace in which Ye Xuan wears a prince's crown, Ye Mo keeps her throne, and both of them owe you everything. The Velvet Abyss has two rulers now, and one master.",
          },
        ],
      },
      {
        id: "ch8_b6",
        title: "The Void Tribulation",
        narrator:
          "The Void Tribulation comes for you while the Abyss is still smoking, and it is the first one Heaven has bothered to write in person. Nine strokes of lightning fall, and each is a sentence: your crimes, your name, your end. Through the storm you glimpse Cardinal Yin's crack in the sky closing, and beyond it a citadel of white jade floating over the clouds: the Upper Realm, where an old man has been buying years with other people's stories. Mei Ying and Shu Yao guard your seclusion door and let no one through, Heaven included.",
        objectiveLabel: "Reach Void Tribulation",
        objectiveType: "realm",
        target: 8,
        more: 1,
        rewardInsight: 3,
        rewardStones: 3500,
        rewardScrolls: { breakTalisman: 2 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // CHAPTER IX · The Upper Tribunal (Void Tribulation → Dao Sovereign) — weeks 2–4
  // ---------------------------------------------------------------------------
  {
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
  },

  // ---------------------------------------------------------------------------
  // CHAPTER X · The Starfall Oracle (Dao Sovereign → Mahayana) — weeks 4–6
  // ---------------------------------------------------------------------------
  {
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
  },

  // ---------------------------------------------------------------------------
  // CHAPTER XI · Crimson Eclipse (Mahayana → True Immortal) — months 2–3
  // ---------------------------------------------------------------------------
  {
    id: "ch11_crimson_eclipse",
    chapterNum: 11,
    title: "Chapter XI · Crimson Eclipse",
    realmTheme: "Mahayana Ascension → True Immortal · Crimson Eclipse Abyss",
    unlockSummary: "Crimson Eclipse Abyss · Matriarch Chi Yue · The Echoes of the Sons of Destiny",
    beats: [
      {
        id: "ch11_b1",
        title: "The Grandmother's Door",
        narrator:
          "Chi Lian has not spoken to her grandmother in three hundred years, and on the road she tells you why. Matriarch Chi Yue tore the sky open thirty thousand years ago trying to reach the Scribe, failed, and has lived in the wound ever since, outliving three Immortal Monarchs largely out of spite. “She will like you,” Chi Lian says darkly. “That is the problem.” The road to the Eclipse begins at your own Mountain Gate. Raise it to the sky.",
        objectiveLabel: "Mountain Gate Lv.7 and Mahayana Ascension, Layer 3",
        objectiveType: "building",
        targetId: "grand_gate",
        target: 7,
        also: [{ objectiveType: "layer", target: 93, more: 2 }],
        rewardInsight: 2,
        rewardStones: 7300,
        rewardResources: { phoenix_feather: 6, wutong_wood: 8 },
      },
      {
        id: "ch11_b2",
        title: "The First Echo",
        narrator:
          "Lin Feng's Echo comes first, because Lin Feng came first. It is everything the original was supposed to be: no doubt, no sister to lose, no old soul in its ring, only a gold thread and a perfect sword aimed at your heart. However you dealt with the real Lin Feng, this one has never met you and hates you already. It fights like a sentence being written. Your people fight like people (unpredictably, and together), and the Echo has no lines for that.",
        objectiveLabel: "Reach Combat Lv.72",
        objectiveType: "combat_level",
        target: 72,
        more: 2,
        rewardInsight: 2,
        rewardStones: 7700,
        rewardScrolls: { thunderWard: 2, breakTalisman: 2 },
      },
      {
        id: "ch11_b3",
        title: "Matriarch Chi Yue",
        narrator:
          "Matriarch Chi Yue receives you on a throne of cooled red lightning at the bottom of the wound in the sky. She looks forty, has lived thirty thousand years, and examines you like a jeweller who has seen too many fakes. “Everyone who reaches me wants the road to the Scribe,” she says. “Few survive the first step.” Then she sees Chi Lian behind you, and for one moment the oldest rebel in the world forgets to be terrifying. She names her price for the road: not treasure, not power, but a promise about what you will do when you hold the pen.",
        objectiveLabel: "Resolve all 10 domains (Crimson Eclipse Abyss)",
        objectiveType: "conquered",
        targetId: "crimson_eclipse_abyss",
        target: 10,
        rewardInsight: 3,
        rewardStones: 8100,
        rewardResources: { chaos_ore: 8, demon_core: 16 },
        choices: [
          {
            label: "[Immortal] Promise to free every fate, hers included",
            type: "right",
            r: 16,
            d: 0,
            fame: 22,
            setFlag: "chiyue_pact_free",
            outcomeText:
              "“Fool,” she says, almost fondly. “I made the same promise once.” She opens the road. Chi Lian takes her grandmother's hand for the first time in three centuries.",
          },
          {
            label: "[Heavenly Demon] Promise her a share of the Scribe's remains",
            type: "demon",
            r: 0,
            d: 18,
            infamy: 20,
            setFlag: "chiyue_pact_feast",
            outcomeText:
              "Her laughter shakes the Abyss. “At last, someone honest.” She opens the road and follows you up it, as hungry as the day she tore the sky.",
          },
          {
            label: "[Fated Villain] Promise her the pen, and let her believe you",
            type: "neutral",
            r: 8,
            d: 10,
            influence: 20,
            setFlag: "chiyue_pact_pen",
            outcomeText:
              "She studies your smile for a long time, then laughs in delight. “You are lying, and you are good at it. Fine. I want to see how this ends.” She opens the road.",
          },
        ],
      },
      {
        id: "ch11_b3h",
        title: "The Road Up the Wound",
        narrator:
          "The road Chi Yue opens does not go up so much as inward: a stair of cooled red lightning that climbs through the wound in the sky, where every step is a page the Script tore out and threw away. You climb it for days. Chi Yue walks ahead and does not look back; Chi Lian walks beside her grandmother and pretends not to be holding her sleeve. On the third night, at a landing made of discarded endings, the old Matriarch finally speaks. “I tore this sky open to reach the Scribe,” she says, “and when I got here I had forgotten what I meant to say.” She looks at you. “Don't forget yours.” Somewhere above, the half-step to immortality waits like the last stair in the dark.",
        objectiveLabel: "Break through to Half-Step Immortal",
        objectiveType: "realm",
        target: 11,
        more: 1,
        rewardInsight: 3,
        rewardStones: 8300,
        rewardPills: { tribulationPill: 1 },
      },
      {
        id: "ch11_b4",
        title: "The Echo War",
        narrator:
          "The Echoes come all at once at the mouth of the wound: eight perfect heroes and the armies their destinies conjure. The Script stages its last great battle the way it stages everything, matching each hero with the heroine it once wrote for him. It does not work. Su Qingxue cuts down Lin Feng's Echo without hesitating; Chi Lian and Ming Yue drown Chu Tianming's in fire and music; Leng Shuang freezes Qin Haoran's where it stands, while Dugu Xue and Feng Ling argue over who gets the war-god's. Every woman the Script wrote as a prize has chosen her own side, and her side is yours.",
        objectiveLabel: "Half-Step Immortal, Layer 3; 25 bond scenes in all; 24 recruited",
        objectiveType: "bond_scenes",
        target: 25,
        more: 1,
        also: [{ objectiveType: "recruited", target: 24 }, { objectiveType: "layer", target: 102 }],
        rewardInsight: 3,
        rewardStones: 8600,
        rewardPills: { daoFruitPill: 2 },
      },
      {
        id: "ch11_b4h",
        title: "The Night Before the Last Sentence",
        narrator:
          "The Echoes are broken but one, and the last of them is gathering itself out past the edge of the Abyss, where you can feel it the way you feel weather. Your court makes camp on the red stone anyway, because they are your court, and nobody fights the Script's finest sentence on an empty stomach. Lin Yue has brought tea that tastes of the herb terrace. Su Qingxue sharpens her sword for the ninth time and admits she is not nervous. Chi Lian sits with her grandmother and they do not talk, which for them is a great deal of talking. Late in the night someone asks what you will do with the pen, and you find that you know, and that you are not going to say it yet. In the morning the Hero of Ten Thousand Fates is waiting.",
        objectiveLabel: "Reach Half-Step Immortal, Layer 5",
        objectiveType: "layer",
        target: 104,
        more: 2,
        rewardInsight: 3,
        rewardStones: 8900,
        rewardResources: { demon_core: 10 },
      },
      {
        id: "ch11_b5",
        title: "The Hero of Ten Thousand Fates",
        narrator:
          "When seven Echoes have fallen, the eighth, Jiang Wuya's, gathers their broken destinies into itself and becomes something new: the Hero of Ten Thousand Fates, every Son of Destiny in a single body, the Script's last and finest sentence. It speaks with all their voices at once. “The villain dies,” it says. “It is written.” You heard those words once before, in a burning hall ten thousand years ago. This time you answer them. When it falls, eight destinies spill across the Abyss like a broken string of suns.",
        objectiveLabel: "Half-Step Immortal, Layer 7; life skills at combined level 750; all 60 acupoints",
        objectiveType: "life_total",
        target: 750,
        more: 12,
        also: [{ objectiveType: "acupoints", target: 60 }, { objectiveType: "layer", target: 106 }],
        rewardInsight: 3,
        rewardStones: 9200,
        rewardResources: { world_tree_bark: 6, heartwood_seed: 4 },
        choices: [
          {
            label: "[Immortal] Release all eight destinies to the world below",
            type: "right",
            r: 18,
            d: 0,
            fame: 26,
            setFlag: "echoes_released",
            outcomeText:
              "The light falls on the Nine Provinces as a gentle, impossible spring. Somewhere below, eight young men who were once heroes look up at the same moment and feel, for no reason they can name, free.",
          },
          {
            label: "[Heavenly Demon] Devour the Script's last sentence",
            type: "demon",
            r: 0,
            d: 20,
            infamy: 24,
            setFlag: "echoes_harvested",
            outcomeText:
              "You take all eight at once. For a moment you carry every hero's story inside you and understand why the Scribe loved them. Then they are simply yours.",
          },
          {
            label: "[Fated Villain] Bind them as your Echo guard",
            type: "neutral",
            r: 9,
            d: 10,
            influence: 24,
            setFlag: "echoes_exploited",
            outcomeText:
              "Heaven's perfect heroes kneel to you, still perfect, now unwritten. Wherever you go next, the Script's own last sentence marches ahead of you, carrying your banner.",
          },
        ],
      },
      {
        id: "ch11_b6",
        title: "True Immortal",
        narrator:
          "You cross the Half-Step and then the last mortal threshold in one long seclusion at the edge of the wound, while Chi Yue keeps watch and, to everyone's astonishment, tells Chi Lian bedtime stories about the sky. When you rise as a True Immortal, the Crimson Eclipse finally opens all the way. Beyond it there is no sky, no void and no stars, only shelves, endless and quiet, and the smell of ink. Somewhere among them, a pen has stopped writing.",
        objectiveLabel: "Break through to True Immortal",
        objectiveType: "realm",
        target: 12,
        more: 1,
        rewardInsight: 3,
        rewardStones: 10000,
        rewardResources: { chaos_ore: 10, phoenix_feather: 8 },
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // CHAPTER XII · The Pen of Heaven (True Immortal → Eternal Dao Monarch) — month 3+
  // ---------------------------------------------------------------------------
  {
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
  },
];

/** Display names for the flags the main story's choices set (merged into STORY_FLAG_META). */
export const MAIN_STORY_FLAG_META: Record<string, { label: string; desc: string }> = {
  vow_unwritten: { label: "Vow of the Unwritten", desc: "You swore that no one would die to feed Heaven's story." },
  vow_devour: { label: "The Wolf Reads the Herd", desc: "You resolved to feed on the luck of Heaven's chosen." },
  vow_villain: { label: "The Courteous Villain", desc: "You chose to play the villain's role better than its author." },
  lin_yue_sheltered: { label: "Shelter on the Broken Stair", desc: "You cut the black from Lin Yue's thread and took her in." },
  lin_yue_anchor_held: { label: "The Anchor in Your Courtyard", desc: "You took in Lin Feng's luck anchor, and kept the tether." },
  lin_yue_rescued_by_villain: { label: "The Villain's Rescue", desc: "The 'demon' of Cloudpeak saved the hero's sister, and the valley heard of it." },
  lin_feng_broken_in_ring: { label: "The Third Fall", desc: "You let Lin Feng win twice, then broke him in the final." },
  lin_feng_released: { label: "Lin Feng: Released", desc: "You returned the exiled genius's stolen luck to Azure Mist." },
  lin_feng_harvested: { label: "Lin Feng: Harvested", desc: "You drew the first Son of Destiny's fortune into yourself." },
  lin_feng_exploited: { label: "Lin Feng: Left to Grow", desc: "You gave his luck to his sister and left him to grow for a later harvest." },
  hua_qian_spared: { label: "The Burned Contract", desc: "You let the Blood-Lotus assassin walk free." },
  hua_qian_bound: { label: "A Knife That Chose Its Master", desc: "Hua Qian now kills for you rather than for coin." },
  hua_qian_turned: { label: "Reported Dead", desc: "Your hired 'death' convinced someone above the clouds." },
  chu_tianming_released: { label: "Chu Tianming: Released", desc: "His peach-blossom luck bloomed the whole Gorge instead." },
  chu_tianming_harvested: { label: "Chu Tianming: Harvested", desc: "You inhaled the wanderer's peach-blossom fortune." },
  chu_tianming_exploited: { label: "Chu Tianming: Sent Wandering", desc: "His destined treasures now stumble onto your doorstep." },
  mirror_returned: { label: "Lot Forty-One Returned", desc: "You exposed the rigged auction and left the heiress her treasure." },
  mirror_claimed: { label: "Lot Forty-One Claimed", desc: "You outbid the hero by one copper coin." },
  mirror_swapped: { label: "Lot Forty-One Swapped", desc: "The hero bought a fake; the real mirror is in your sleeve." },
  fang_yi_released: { label: "Fang Yi: Released", desc: "His heavenly eye closed, and his debts were paid." },
  fang_yi_harvested: { label: "Fang Yi: Harvested", desc: "You took the appraiser's luck like a stone from its setting." },
  fang_yi_exploited: { label: "Fang Yi: Your Appraiser", desc: "The trash young master appraises every auction for Cloudpeak." },
  mu_qingyang_released: { label: "Mu Qingyang: Released", desc: "The cauldron's stolen fortune went back to the Sanctuary's herbs." },
  mu_qingyang_harvested: { label: "Mu Qingyang: Harvested", desc: "You drank the heaven-sent cauldron's hunger." },
  mu_qingyang_exploited: { label: "Mu Qingyang: Your Alchemist", desc: "The boy and his cauldron now brew for Cloudpeak." },
  correction_shielded: { label: "Stood in Front", desc: "You took Heaven's first great Correction on yourself." },
  correction_devoured: { label: "Ate the Sentence", desc: "You swallowed the Correction's ink at your Golden Core." },
  correction_inverted: { label: "A Betrayal Staged for the Sky", desc: "Heaven recorded a betrayal that never happened." },
  frost_sword_sealed: { label: "The Frost Tomb Resealed", desc: "You left the Frost Emperor's sword asleep." },
  frost_sword_taken: { label: "The Frost Emperor's Sword", desc: "You took the hero's destined blade before he arrived." },
  frost_sword_cracked: { label: "A Flaw in the Ice", desc: "You left the destined blade with a flaw only you can see." },
  qin_haoran_released: { label: "Qin Haoran: Released", desc: "The destined consort went home engaged to no one." },
  qin_haoran_harvested: { label: "Qin Haoran: Harvested", desc: "You walked off the frozen lake with his destiny." },
  qin_haoran_exploited: { label: "Qin Haoran: Life-Debt", desc: "Your rescued rival's destiny now points where you point it." },
  dugu_xue_tempered: { label: "A Sword That Protects", desc: "You fought Dugu Xue until dawn without striking to kill." },
  dugu_xue_blooded: { label: "Blood Trial Kin", desc: "You and Dugu Xue bled to the edge and both stood." },
  dugu_xue_intrigued: { label: "The Deliberate Feint", desc: "You lost the first exchange on purpose, and she noticed." },
  duan_lie_released: { label: "Duan Lie: Released", desc: "The war-god's ten thousand battles finally rest." },
  duan_lie_harvested: { label: "Duan Lie: Harvested", desc: "You took the war-god's fortune on the field of empty banners." },
  duan_lie_exploited: { label: "Duan Lie: Your General", desc: "The war-god fights the sky that used him, on your battlefield." },
  lantern_souls_freed: { label: "The Lantern Opened", desc: "You freed the souls the Script killed off the page." },
  lantern_souls_devoured: { label: "The Erased Made Flesh", desc: "You gave the erased villains' hatred a body." },
  lantern_souls_sworn: { label: "Witnesses in Every Graveyard", desc: "The lantern's dead now watch the provinces for you." },
  ye_xuan_released: { label: "Ye Xuan: Released", desc: "The hidden bloodline burned away and left a young man his name." },
  ye_xuan_harvested: { label: "Ye Xuan: Harvested", desc: "You drank a bloodline Heaven spent nineteen years growing." },
  ye_xuan_exploited: { label: "Ye Xuan: The Indebted Prince", desc: "Two rulers in the Velvet Abyss, and one master." },
  jiang_wuya_released: { label: "Jiang Wuya: Released", desc: "The Saint-Son read the ledger and let his destiny go." },
  jiang_wuya_harvested: { label: "Jiang Wuya: Harvested", desc: "You took Heaven's final hero to the last thread." },
  jiang_wuya_exploited: { label: "Jiang Wuya: Turned on His House", desc: "Heaven's hero did your work against his grandfather." },
  cang_released: { label: "The First Disciple Forgiven", desc: "Patriarch Cang grew old in an hour, holding your sleeve." },
  cang_devoured: { label: "Ten Thousand Years Reclaimed", desc: "You took back every year the Script paid your betrayer." },
  cang_kept: { label: "The Leash Changes Hands", desc: "The Upper Tribunal now rules in your name." },
  xing_lan_unbound: { label: "Xing Lan: Unbound", desc: "You cut the golden chain of Heaven's favourite daughter." },
  xing_lan_harvested: { label: "Xing Lan: A Gift of Destiny", desc: "She gave you the fortune she never wanted." },
  xing_lan_allied: { label: "Xing Lan: Co-Conspirator", desc: "Two readers, one Script." },
  chiyue_pact_free: { label: "Chi Yue's Pact: Freedom", desc: "You promised to free every fate, hers included." },
  chiyue_pact_feast: { label: "Chi Yue's Pact: The Feast", desc: "You promised her a share of the Scribe's remains." },
  chiyue_pact_pen: { label: "Chi Yue's Pact: The Pen", desc: "You promised her the pen, and she enjoyed the lie." },
  echoes_released: { label: "The Echoes Released", desc: "Eight destinies fell on the provinces as an impossible spring." },
  echoes_harvested: { label: "The Last Sentence Devoured", desc: "You consumed every Echo of Heaven's heroes." },
  echoes_exploited: { label: "The Echo Guard", desc: "Heaven's perfect heroes march under your banner." },
  ending_pen_broken: { label: "Ending: The Pen Broken", desc: "You broke the Pen of Heaven; fate is free for everyone." },
  ending_script_devoured: { label: "Ending: The New Dao", desc: "You devoured the Script and became the Dao." },
  ending_pen_kept: { label: "Ending: The Hidden Author", desc: "You kept the pen, and every story now ends well for you." },
};

/**
 * The main story remembers (Session 6). At the start of each chapter, one line recalls how the last
 * chapter's decisive choice turned out, keyed by that choice's flag. Shown in the Dao Path on the
 * chapter's first beat. Each line reads true whatever else the player chose.
 */
export const CHAPTER_RECALLS: Record<number, Record<string, string>> = {
  2: {
    lin_yue_sheltered:
      "Lin Yue has stopped flinching at footsteps on the stair. The evening the Script set for her death came and went while she was grinding herbs in your kitchen, and she never knew.",
    lin_yue_anchor_held:
      "There is a lamp in the quiet room beside the vein every night now. Lin Yue tends it, and her brother's luck, tethered to your courtyard, tugs at the edge of your Fate Sight whenever he draws his sword.",
    lin_yue_rescued_by_villain:
      "The valley still tells the story of the 'demon' who saved Lin Feng's sister, and every telling makes you a little kinder. Lin Yue tells it best. The Script, which wrote her evening very differently, has gone quiet about her for now.",
  },
  3: {
    lin_feng_released:
      "Azure Mist's lotus springs still run clear where Lin Feng's luck fell on them, and the ring on his finger has not said a word since. The Script has noticed the gap where its first hero stood, and it is already writing the next.",
    lin_feng_harvested:
      "The first Son of Destiny's fortune still hums in your meridians like a second pulse. Below Azure Mist an ordinary young man is learning to live with an empty ring, and the Script has smeared his name and moved on.",
    lin_feng_exploited:
      "Lin Yue walks in her brother's luck now: the sick she tends recover a little faster than they should. Lin Feng is climbing again, grateful and hungry, and you have marked his thread for a later season.",
  },
  4: {
    chu_tianming_released:
      "Every lotus in the Gorge bloomed at once the day you let Chu Tianming's charm go, and the springs still smell faintly of peach. He has gone to court someone the slow way, and for once the Script has nothing to say about it.",
    chu_tianming_harvested:
      "The peach-blossom fortune you inhaled in the Gorge has not quite settled: envoys lose their place mid-sentence when you smile, and you have learned to smile carefully. Chu Tianming sings for his supper in border taverns, and is sometimes refused.",
    chu_tianming_exploited:
      "The first of Chu Tianming's lucky finds arrived this month: a sealed manual from a sect that once laughed at Cloudpeak, wrapped in a grateful letter. He has no idea whose doorstep his luck keeps tripping over.",
  },
  5: {
    fang_yi_released:
      "Fang Yi weighs silk for the guilds now, honestly, with his debts paid and his heavenly eye shut. The Metropolis has already forgotten the trash young master's great revenge, because it never happened.",
    fang_yi_harvested:
      "Since the Metropolis you can tell a forgery across a room; the appraiser's luck sits behind your eyes like a jeweller's loupe. Fang Yi has gone home to be the Fang clan's third son again.",
    fang_yi_exploited:
      "Fang Yi's appraisals arrive every week in a trembling hand, every forgery in the Metropolis marked in red. He thinks you saved him. In a sense you did; you simply kept the receipt.",
  },
  6: {
    correction_shielded:
      "Your Golden Core formed around the scar the Correction left, and it aches before storms. Everyone who stood behind you that day remembers it, and so, you suspect, does the sky.",
    correction_devoured:
      "The word sealed in your black-gold core turns over in the night, in a script only Heaven and you can read. The sky has not tried another Correction since. It is thinking.",
    correction_inverted:
      "Somewhere in Heaven's ledger a betrayal at Cloudpeak is entered in good faith, and it never happened. The one the sky chose for it has not left your side since, and Heaven is still waiting for a knife that will never come.",
  },
  7: {
    qin_haoran_released:
      "Frostveil's destined consort went home engaged to no one, and the wedding the Script wrote for this spring will not take place. The lake has frozen smooth again over the place where his story ended.",
    qin_haoran_harvested:
      "A destined consort's luck still lies cold along your meridians, like frost that will not melt. Qin Haoran guards a border fort now, ordinary and dry, and the Script has crossed out his wedding.",
    qin_haoran_exploited:
      "Qin Haoran writes every month to ask where you would like his destiny pointed next. Frostveil's court calls you the most gracious man alive; the life-debt in his letters says otherwise, very politely.",
  },
  8: {
    duan_lie_released:
      "Duan Lie wrote to ask what grows in stony ground. His ten thousand remembered battles are at rest, and the Wastes are quieter than they have been in a generation.",
    duan_lie_harvested:
      "Sometimes, on the edge of sleep, you remember a battle you never fought: the war-god's victories, still settling in your soul. Duan Lie has gone home mortal and empty, and his twelve banners have scattered.",
    duan_lie_exploited:
      "Duan Lie drills a war-god's army in your name now, against the sky that used him. He thinks the war was his idea. You have not corrected him.",
  },
  9: {
    ye_xuan_released:
      "Ye Xuan eats at the Empress's table now, a young man with his mother's eyes and no destiny at all. The Velvet Abyss has one ruler again, and a guest it will not forget.",
    ye_xuan_harvested:
      "The Abyss still bows when your name is spoken, to the guest who walked out of the eclipse carrying a bloodline Heaven spent nineteen years growing. The hidden emperor is only a foundling again.",
    ye_xuan_exploited:
      "The Velvet Abyss has two thrones and one master, and both crowned heads write to you before they write to each other. Ye Xuan wears his prince's crown carefully, as if it might be taken back.",
  },
  10: {
    cang_released:
      "Your first disciple died very old, an hour after you broke his bargain, holding your sleeve. You have told no one what he said in that hour. The Tribunal's stair stands open to anyone who climbs.",
    cang_devoured:
      "Ten thousand years of stolen time sit heavy in your soul, and every clock in the Tribunal stopped at the hour Cang crumbled. Heaven has lost the hand that ruled the Upper Realm for it.",
    cang_kept:
      "The Upper Tribunal still sits and still judges, and does not know whose verdicts it reads aloud. Cang knows. He signs each one with a hand that has stopped shaking.",
  },
  11: {
    xing_lan_unbound:
      "Xing Lan has found her first grey hair and shown it to everyone. Heaven's favourite daughter is five hundred years old and, for the first time, getting older, and she has never been happier about anything.",
    xing_lan_harvested:
      "The brightest fortune the Script ever wrote burns in you now, and Xing Lan, free and sharp-tongued, has taken to correcting your posture. Heaven has no favourite daughter any more.",
    xing_lan_allied:
      "Xing Lan still wears her golden thread and lies to Heaven with it daily on your behalf. She reports that the Script suspects nothing, and that this is the funniest thing she has ever done.",
  },
  12: {
    echoes_released:
      "Eight young men who were once heroes are scattered across the provinces, free, and none of them knows why spring came early this year. The Script has spent its last heroes. Only the author is left.",
    echoes_harvested:
      "Eight heroes' stories are folded into your soul, and some nights you dream their endings. The Script has spent its last heroes. Only the author is left.",
    echoes_exploited:
      "Heaven's perfect heroes march ahead of your banner, silent and unwritten. The Script has spent its last heroes on you. Only the author is left.",
  },
};

/** The recall line for a chapter (1-based), from the flags the player set, or null. */
export function chapterRecall(chapterNum: number, flags: string[]): string | null {
  const lines = CHAPTER_RECALLS[chapterNum];
  if (!lines) return null;
  const f = flags.find((x) => lines[x]);
  return f ? lines[f] : null;
}
