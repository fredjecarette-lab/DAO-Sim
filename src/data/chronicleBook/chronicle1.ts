// The Chronicle as a book, part 1: the prologue and chapters I–IV (Cloudpeak, Azure Mist, the Crimson Lotus Gorge,
// the Jade Merchant Metropolis). Second person, past tense; see types.ts.
import type { ChronicleBookText } from "./types";

export const CHRONICLE_1: ChronicleBookText = {
  prologue:
    "Ten thousand years ago you founded Cloudpeak Sect, and you were the first cultivator ever to see the Heavenly Script: the hidden story Heaven writes for every era, in which its chosen Sons of Destiny rise on borrowed luck and the villains cast against them fall on cue. You read the part written for you, and refused it. The Script answered with a Correction; when it was done, your sect was ash and your name had been chiselled out of history. For ten thousand years Heaven had every reason to believe it was finished with you. Then a starved young nobody died in the ruins of Cloudpeak, and it was you who opened his eyes.",

  chapters: {
    ch1_ashes_of_cloudpeak: {
      opening:
        "Cloudpeak Ridge had been a ruin for so long that the valley below had stopped calling it anything else. Nobody living remembered who had built the sect there, which was exactly how Heaven had wanted it. Somewhere above the clouds the Script was already writing this era's story, and it had a small, unflattering part in mind for whoever lived on the ridge.",
      closing:
        "Cloudpeak had one green terrace, a girl whose death had been postponed, a guest with a red parasol who showed no sign of leaving, and a master whose thread now hummed. In Azure Mist the ring stayed warm on its young man's finger. Heaven had noticed you, and you had noticed it noticing.",
    },
    ch2_exiled_genius: {
      opening:
        "Azure Mist Spirit Valley was the nearest of the Script's stages, all lotus springs and bamboo groves and the soft mist it liked to raise its heroes in. The ring that had grown warm was there, and so was the young man who wore it, and so was the page on which the villain of Cloudpeak was due to be humiliated for the first time.",
      closing:
        "Azure Mist went quiet after that, its quarrels settled and its Son of Destiny no longer the brightest thing in the valley. Lin Yue was alive on a night the Script had circled for her death, and the Script would have to write around her. Somewhere in its columns of gold, the villain of Cloudpeak had failed to die on schedule.",
    },
    ch3_lotus_and_lantern: {
      opening:
        "The Script wasted no grief on Lin Feng; it simply turned the page. Its next hero was already on the road to the Crimson Lotus Gorge, where hot springs steamed beneath an old red scar in the sky, and its next attempt on your life was already being paid for. Meanwhile Cloudpeak, for the first time in ten thousand years, had more visitors than it had rooms.",
      closing:
        "The Gorge had settled, a second Son of Destiny had arrived on schedule to find his scene already struck, and the Script had come for you twice, once with a knife and once with your own memory. Neither had worked. Cloudpeak now kept an alchemist, a duellist, a songstress, an assassin of uncertain employment and a schemer with a fan, and it was beginning to look less like a ruin than a court.",
    },
    ch4_golden_ledger: {
      opening:
        "With your foundation laid, you turned toward the Jade Merchant Metropolis, a city of auction houses and harbour tolls where everything had a price. The Script's third hero lived there, priced by his own clan at nothing at all, and Heaven was about to correct the valuation.",
      closing:
        "The Metropolis went back to its auctions with a third Son of Destiny written out of his own legend. But the ledger stayed on your desk, open at the page with the falling-star hand, and you caught yourself reading it at night the way you had once read the Script: looking for the author.",
    },
  },

  beats: {
    // Chapter I · Ashes of Cloudpeak
    ch1_b1:
      "You woke on a cracked altar with ash under your fingernails and a stranger's starved body wrapped around your soul. Cloudpeak lay broken around you: toppled halls, a gate split in two, a stone tablet where someone had chiselled away the founder's name. You knew whose name it had been. Ten thousand years ago it was yours. Beneath the flagstones the old Spirit Vein still hummed, faint and loyal, like a dog that had never stopped waiting at the door. So you sat down among the ruins and breathed, five slow breaths drawn up out of the stone, until the Vein remembered you.",
    ch1_b2:
      "On the fifth breath your eyes opened differently. Every living thing trailed a thread: the crows on the broken eaves trailed grey, and so did the tea-terrace maid climbing the slope with a basket, Su Tang by the way she gossiped to herself, though hers glinted whenever she told a small lie. Your own thread was black. Marked for Correction. Very well. You cleared ten thousand years of weeds from the old Herb Terrace, coaxed it back to life, and made a thin soup of the first two herbs it gave you; a man Heaven had marked ought at least to face it on a full stomach, and you had no intention of facing it soon.",
    ch1_b3:
      "When you forced Qi into your first acupoint, the world tore like wet paper. Behind it hung the Heavenly Script: columns of gold characters written by no hand you could see, describing this era as calmly as a recipe. The genius Lin Feng would rise in Azure Mist. His sister would die so that he might awaken in grief. And the villain of Cloudpeak, a nameless upstart, would humiliate him three times and die on the fourth. You opened two more acupoints with the gold still burning behind your eyes, and read every line. You had read a story like this before. Last time you had torn the page, and the Script had burned your sect for it.",
    ch1_b4:
      "She had come up the last broken steps of your gate in the rain, with a bruised wrist and the Lin clan's torches laughing below her, and you had taken her in. Now Lin Yue slept in the room by the herb terraces with her medicine basket hugged to her chest, and you sat up with your tea and looked at her thread. It was still black, and still very short: the Script did not cancel an appointment because a villain had opened his gate. Beneath the black ran her own red thread, knotted to a gold one far away. She was Lin Feng's sister, his luck anchor, and the torches would be back before dawn to finish what the Script had begun. You set down your tea.",
    ch1_b5:
      "A red parasol arrived at your broken gate the next morning. Ye Wan'er of the Crimson Moon folded it, studied your borrowed face, and laughed. “The valley calls you a gentle young master. I have killed gentle young masters. You are not one.” Her thread was grey and perfectly calm, bound by no Script, and she had come for the best seat in the house. You spent the rest of that day in conversation with your people, learning who believed the mask and who liked what was under it. Ye Wan'er, lounging on your one unbroken bench, made no secret of which she was.",
    ch1_b6:
      "The Vein answered you at last. Qi poured through your new meridians in a cold, bright flood, and the mortal shell cracked like an eggshell; you stepped out of it into Qi Condensation like a man stepping back into a room he had left only a moment before. Far away in Azure Mist, a ring on a young man's finger grew warm, and an old voice inside it muttered, “Something has come back that should not have.” Your black thread did not fade. But now it hummed, like a blade that had found its scabbard.",

    // Chapter II · The Exiled Genius
    ch2_b1:
      "Su Tang brought the gossip with your morning tea: an exiled genius named Lin Feng had camped below Azure Mist, cutting down bandits by day and talking to his ring by night. You did not need Fate Sight to recognise the story, the cast-out prodigy and the cruel clan and the ancient master asleep in a ring, but you looked anyway. His thread was gold enough to hurt. Coiled inside the ring sat a second soul, old and patient, and it had already told the boy that Cloudpeak's new master was a demon who had stolen his sister. You finished your tea and went back to your cultivation, settling the new Qi deeper day by day; a boy with a grandfather in his ring was in no hurry, and neither were you.",
    ch2_b2:
      "Lu Chen climbed your mountain with a notched sword and a speech about slaying demons that he had clearly practised on the way. You let him finish, then disarmed him with the lid of your teacup. He stared at his empty hand, then knelt and asked to learn, and his ordinary grey thread turned toward yours like a plant toward a window. Behind him a scarred man with a wine gourd laughed: Han Feng, once an imperial guard, declared that any sect that humbled a fool that kindly deserved an arena. So you raised one on the old training ground, and at the forge beside it you hammered out a sword for the boy that would not notch.",
    ch2_b3:
      "The Script said that Su Qingxue, Saintess of Azure Peak, would be wounded by a spirit beast in the western groves that night, and that Lin Feng would save her and win her heart. So you went hunting first, and the groves made you fight for it twice before they gave up the beast. When Lin Feng burst through the bamboo with his sword blazing, he found it already dead, the Saintess unharmed, and the two of you sharing tea on its back. She looked at him, then at you, and asked him very politely whether he was lost.",
    ch2_b4:
      "Fairy Yun Xi, guardian of Azure Mist, called a tournament to settle the valley's quarrels, and you read the page before you arrived: the villain would cheat, be exposed, and be beaten bloody by Lin Feng before the whole valley. Lin Feng entered the ring certain of his lines, with the old soul in his ring, Elder Mo, feeding him his cues. You bowed to him like a gentle young master and asked him to go easy on you. The crowd laughed. Lin Feng laughed. Only Yun Xi, who could see a little of what you saw, did not.",
    ch2_b5:
      "That night the ring spoke without its host. Elder Mo rose out of it, an old cultivator made of smoke, and stared at you for a long time. “{fullName},” he whispered. “I watched them burn your mountain. You were erased.” Then the Script turned a page: the old soul seized Lin Feng's body, and Lin Yue's thread went black from end to end. The Correction had decided she would die that night, by her own brother's hand, so that his grief would make him a hero. You stood beside her, every meridian you had opened that month alight, and after those weeks of learning to trust you she held your sleeve instead of her basket.",
    ch2_b6:
      "One finger on the boy's brow broke Elder Mo's grip, and the old soul shrieked back into the ring. Lin Feng knelt in the wet grass with his sister alive behind you, his gold thread fraying where Heaven's luck no longer knew whom to serve. For the first time you saw a Fate Harvest from the inside: a whole destiny, loose and shining, waiting for a hand. Your own cultivation surged toward it, one breath short of the third stage of Qi Condensation, and you took that breath. What remained was to decide what a Son of Destiny was worth.",

    // Chapter III · Lotus and Lantern
    ch3_b1:
      "Word of the Azure Mist tournament travelled faster than you did, and it brought strays. Bai Ruoxi, a Frostveil heiress sold out by her own elders, climbed your stair to duel the man who had ‘won by smiling’, lost in three exchanges, and stayed so that she could lose again the next day. Shen Lian, an alchemist expelled from her sect for forbidden dual-qi elixirs, arrived with a cracked cauldron on her back and inspected your ruined Alchemy Hall like a debt collector. “Show me you can do something useful with your hands,” she said. You rebuilt the hall to suit her temper, and when your first three pills came out of the cauldron round and whole, she sniffed, and stayed.",
    ch3_b2:
      "Ming Yue the pipa songstress played at the Qingyun Border Market, and her song carried a rumour: a charming wanderer named Chu Tianming was walking to the Crimson Lotus Gorge to tame the demoness of its hot springs. His thread was gold braided with peach-blossom pink. Every woman in his pages was written to fall for him on sight, the songstress herself included, in a scene set for the following week. Ming Yue mentioned him with a small frown, as if she had dreamed of him and disliked it. You spent those days raising the Grand Mountain Gate over Cloudpeak's stair, so that its banner could travel, and travel faster than a wanderer on foot.",
    ch3_b3:
      "The assassin came on the night of the lantern festival, exactly when the Script had promised your death. You had spent the days before it in seclusion, opening acupoint after acupoint, and had made no plans to die. Hua Qian of the Blood-Lotus slipped through your window with a knife that had never missed, and found the lamp lit, two cups poured, and you reading her contract. “Your client pays in jade seals from above the clouds,” you observed. “He doesn't expect you to come back.” Her thread was crimson and black at once; she was carrying your Correction like a parcel. The knife stayed very still.",
    ch3_b4:
      "Demoness Chi Lian had ruled the Crimson Lotus Gorge for nearly three hundred years, and she received you in the steam of her own hot spring with a cup of wine and no intention of being tamed. “A boy with peach blossoms in his hair is coming to save me from you,” she said. “Heaven keeps sending me boys.” At night the old red scar across the sky, the Crimson Eclipse, glowed above her valley, and she would not look at it. “My grandmother put that there,” was all she would say. You did not try to tame her. You settled the Gorge instead, one quarrel and then the next, until there was nothing left in it for a hero to rescue anyone from.",
    ch3_b5:
      "Chu Tianming arrived exactly on schedule, sword drawn, to rescue the demoness and the songstress from the villain of Cloudpeak. But Chi Lian was laughing in your pavilion, Ming Yue was playing for your court and not for him, and the peach-blossom luck he had always worn like perfume found no one to cling to. It rebounded. Every charm he cast tangled in his own thread until he stood alone in the steam, very handsome and very confused. The women the Script had written for him had chosen their own story; you had spent the days before his arrival among the people of your court, in quiet hours no page had planned, and it showed.",
    ch3_b6:
      "At the threshold of Foundation the Script pushed back in earnest for the first time. Your Heart Demon wore the shape of Cloudpeak burning, and of a young disciple holding the torch who said “Forgive me, Master” in a voice you almost remembered. You walked through the fire anyway, and came out the other side with your foundation laid. When you opened your eyes, a fan-wielding scholar was sitting on your steps: Xie Wuyou, a disgraced minister who had followed your name across two provinces. “Every hero they send you loses,” he said, bowing. “I would like to serve whoever keeps winning.”",

    // Chapter IV · The Golden Ledger
    ch4_b1:
      "The Metropolis was preparing a famous humiliation. Fang Yi, the Fang clan's ‘trash young master’, was to have his engagement cancelled before half the city by the family of the heiress Zhao Linyu, and you had read what followed: the vow of revenge, the heavenly eye that would open that very night, the climb from mockery to legend. You spent the days before it steadying your new foundation, then took a seat at the banquet as a polite guest from the provinces. When Fang Yi rose, trembling, to swear that one day this whole hall would kneel to him, you were the only person in the room quietly mouthing the words along with him.",
    ch4_b2:
      "A woman in plain grey was waiting in your guest room when you returned, though no guard had seen her enter. Gu Qingcheng had once been chosen as a concubine for the Upper Court; she had walked out of it instead, carrying its cipher ledgers in her sleeves. “Every accident in the Nine Provinces has a line in here,” she said, opening one. “Who paid, who died, which hero profited.” Your name was on the newest page in black ink, beside a seal you had seen before, on Hua Qian's contract. The payer was the Upper Tribunal, and the hand that signed was Patriarch Cang's. You built her a Shadow Hall to keep her ledgers in, and by the time its lamps were lit, Cloudpeak's household had grown again.",
    ch4_b3:
      "At the Golden Vault auction house, lot forty-one was a cracked bronze mirror that no one wanted. The Script said that Fang Yi's new heavenly eye would see through the rust to a Heaven-forged treasure, that he would buy it for three copper coins, and that the room would laugh until it learned what he had bought. You arrived early, with hands that had spent weeks at the forge, the stove and the herb beds, and a craftsman's eye of your own. Liu Qing, a courtesan broker who had bought her own freedom and sold everyone else's secrets, told you the auctioneer's habits for the price of a smile. Bai Zhan, the heiress's spear captain, watched you the way a soldier watches the sky before a storm.",
    ch4_b4:
      "Two queens ruled the Metropolis, and they despised each other: Princess Feng Zhi, exiled from the old Imperial Court, who held the harbour, and Zhao Linyu, auction-house heiress, who held the money. The Script had written both into Fang Yi's future: the heiress whose house had scorned him, who would pour her fortune at his feet, and the princess he would rescue at the Lantern Festival, who would hand him the city's keys. Neither had read it, and both would have been insulted. You took tea with each of them on the same afternoon, in different pavilions, and left each one certain you had come for her. Then you set the Metropolis in order, harbour and counting-house and the streets between, so that by the time the hero came for its keys there was no lock left for them to fit.",
    ch4_b5:
      "Fang Yi came to settle accounts, his heavenly eye blazing; it had appraised every treasure, every weakness and every price in the city. He turned it on you, and his face went slack. Where every other man carried a value written in Heaven's gold, you carried a blank: the eye that read what Heaven prized could not appraise a man whose name Heaven no longer wrote. While he stood frozen, the banquet he had arranged to unmask you as a fraud unmasked his own debts instead, line by line, in Gu Qingcheng's neat hand. You had not even needed to stand up.",
    ch4_b6:
      "Gu Qingcheng spent three nights decoding the last ledger, then brought it to you without a word. Beside Patriarch Cang's seal, in the margin, someone had written in a second hand, small and neat and shaped like falling stars, not in the Tribunal's cipher but in the Script's own characters: “This one is not where he was written.” Someone else read the Script. Someone else annotated it. Above the clouds the Upper Tribunal was balancing its books, and your column was in deficit. You climbed to the peak of Foundation in the weeks that followed and opened your meridians wider than this body had ever allowed; whoever kept those accounts would come to collect, and you meant to be solvent.",
  },

  choices: {
    // ch1_b3 · The Script Unrolls
    "ch1_b3:0":
      "Ten thousand years ago you had defied the Script for your own sake; this time you did it for theirs. You spoke a vow aloud to the empty courtyard: that no one would die to feed this story, not the sister, not anyone. It was a reckless promise for a marked man to make, and you meant every word. Somewhere far above the clouds, a pen paused.",
    "ch1_b3:1":
      "You looked at the heroes' gold threads the way a wolf reads a herd. Once you had fought the Script and lost everything; this time you meant to eat what it fattened. Gold threads, you decided, were only meat that had not been eaten yet. Your black thread drank the thought and darkened.",
    "ch1_b3:2":
      "Defying the Script had cost you a sect, and devouring it was a young man's ambition; you chose instead to learn it. Every line, every cue, every scene in which the villain of Cloudpeak was meant to stumble: you would know them all better than their author did. You smiled, and decided to be the most courteous villain this Script had ever cast. Let them underestimate you on schedule.",

    // ch1_b4 · The Thread That Stayed Black
    "ch1_b4:0":
      "You sheltered her openly, because hiding her would only have told the valley she was worth hunting. When the torches climbed the stair again, you met them on the steps with empty hands, in front of the whole valley. They went home. The black ebbed from her thread like ink in rain, and in the morning Lin Yue did not let go of your sleeve for an hour.",
    "ch1_b4:1":
      "The Script had told you exactly what she was: the root of her brother's luck, and roots could be pulled. One cold glance from the gate sent the torches back down the stair. You moved her to a quiet room beside the Vein, where she slept warm and safe and never thought to ask why. Her brother's luck had a tether now, and the tether lived in your courtyard.",
    "ch1_b4:2":
      "You saved her with your gentlest smile, and took care that the hero would hear of it. The torches turned back on the stair before a courtesy so perfect that the men holding them nearly apologised, and by morning the whole valley was saying that the ‘demon’ of Cloudpeak had saved Lin Feng's sister. The Script's evening scene curdled before it could be played. Lin Yue, for her part, believed you were the kindest man alive, and you saw no reason to correct her.",

    // ch2_b4 · The Tournament Written for You
    "ch2_b4:0":
      "You beat him cleanly and left him his pride; a humiliation was what the Script had ordered, and you declined to serve it. It took three exchanges and no cruelty. When his sword fell, you caught it and handed it back hilt-first. The valley cheered, its quarrels settled, and Lin Feng did not know where to put his eyes.",
    "ch2_b4:1":
      "A fall was worth more from a height, so you let him win the first two rounds. He tasted victory twice before the whole valley, and in the final he went down from much higher. When his ring hand broke, a wisp of gold luck snapped loose from his thread, and you breathed it in. Nobody in Azure Mist quarrelled with Cloudpeak after that.",
    "ch2_b4:2":
      "The Script wanted a cheating scene, and you gave it one, with a different name on the evidence. The forged talisman meant for your sleeve turned up in his. You pleaded for leniency with tears in your eyes, and the elders praised your mercy as he was dragged off, cursing. The villain of the piece had been exposed exactly on schedule; it simply was not you.",

    // ch2_b6 · The First Fate Harvest
    "ch2_b6:0":
      "Heaven had poured a valley's worth of fortune into one boy, and you poured it back. The gold scattered over Azure Mist like warm rain, and lotus springs that had been dry for years ran clear. Lin Feng, now simply a talented young man, bowed to you and took his sister's hand. In the ring, Elder Mo fell silent.",
    "ch2_b6:1":
      "You harvested it, every last thread; Heaven had fattened this destiny on villains, and it seemed only fair that a villain should dine. You drew it into your dantian in one long breath. Lin Feng lived, an ordinary man with an empty ring, and the Script's ink around his name smeared. Your meridians sang.",
    "ch2_b6:2":
      "You poured his luck into Lin Yue, where it would guard the one person the Script had meant to spend, and you left him the ring and the hunger. The gold settled into his sister's thread like light into water. He would grow again, believing you merciful, and whatever he grew, you could reap later.",

    // ch3_b3 · A Knife in the Lantern Light
    "ch3_b3:0":
      "She was a knife someone else had thrown, and you had no quarrel with knives, so you burned the contract and let her walk free. The paper curled up in the lamp. She left without a word, and three nights later she came back without a knife, only to find out why.",
    "ch3_b3:1":
      "Anyone who could buy her once could buy her again, so you offered her a better master than coin. “Kill for me,” you said, “and no one will ever sell you again.” She laughed, then realised you meant it. From that night on, your enemies began to die in their sleep.",
    "ch3_b3:2":
      "You paid her double to report you dead. A dead man draws no more assassins, and Heaven's attention was a thing you could do with less of. She carried your ‘death’ back to her client with a report you dictated over the second cup. Somewhere above the clouds someone believed it, and stopped watching you quite so closely.",

    // ch3_b5 · Peach Blossoms in the Wrong Season
    "ch3_b5:0":
      "You released his peach-blossom luck into the Gorge; a charm that had never asked the women it fell on, or the man who wore it, was no gift to anyone. The pink gold drifted into the springs, and every lotus in the valley bloomed at once. Freed of a charm he had never chosen, Chu Tianming left to court someone the slow way.",
    "ch3_b5:1":
      "You harvested it before it could rot, since peach-blossom luck with no one left to cling to only spoils. One breath drew the fortune in whole. He walked out of the Gorge an ordinary, pretty wanderer; you walked out a shade more dangerous to look at.",
    "ch3_b5:2":
      "You let him keep his luck, and found it a use. Over wine you ‘forgave’ him, then pointed his wandering feet at the sects that had mocked Cloudpeak; a hero aimed was worth more than a hero emptied. A destined hero always stumbled onto treasure, and now, each month, a share of it stumbled onto your doorstep.",

    // ch4_b3 · Lot Forty-One
    "ch4_b3:0":
      "Before the bidding opened, you stood and showed the room what lot forty-one really was. A treasure belonged to the house that owned it, not to whoever Heaven had lent the eyes to see it. Zhao Linyu's house kept its mirror and its honour, and Fang Yi's great moment became an ordinary afternoon.",
    "ch4_b3:1":
      "You outbid him by a single coin. “Four coppers,” you said. The room laughed at the eccentric guest from the provinces, then stopped, as the rust fell away in your hands and Fang Yi turned the colour of ash. Heaven had set that treasure, and the luck in it, aside for its hero; it suited the villain rather better.",
    "ch4_b3:2":
      "You let Fang Yi buy his mirror, after you had swapped it for a fake. He won his lot and his moment and walked out glowing, as a hero who believes he is winning always does. The real mirror was already in your sleeve. Let the leek grow a little taller.",

    // ch4_b5 · The Eye That Saw Nothing
    "ch4_b5:0":
      "You released his luck and paid off his clan's debts, because it was the debts, not the eye, that had made a boy desperate enough to be useful to Heaven. His heavenly eye closed for good. Fang Yi became a decent merchant, which was a happier ending than the one he had been written.",
    "ch4_b5:1":
      "You harvested the eye's fortune and left him the rest; an eye that could price a whole city was wasted on a man who could not even see you. The appraiser's luck came out of him the way a jeweller lifts a stone from its setting. For a moment every treasure in the city glowed in your sight. Then they were simply yours.",
    "ch4_b5:2":
      "A heavenly eye was too useful to waste on a hero, so you made Fang Yi your appraiser, on a very short leash. You forgave his debts in public and owned them in private. From then on he appraised every auction in the Metropolis for Cloudpeak, grateful and terrified in equal measure, and the Script's third hero became the most useful clerk you had ever employed.",
  },
};
