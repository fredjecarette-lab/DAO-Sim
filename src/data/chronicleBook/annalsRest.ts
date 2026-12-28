// The rest of the annals (annals.ts, ReignAnnals): conquests, arrivals, offices, weddings, breakthroughs.
// Each companion's own wedding and Unwritten entries are in annalsPersonal.ts.
import type { ReignAnnals } from "./annals";
import { UNWRITTEN_BY, WEDDING_BY } from "./annalsPersonal";

export const ANNALS_REST: Omit<ReignAnnals, "ruling"> = {
  // What the campaign broke: the faction the Script had raised around its hero. The hero's own reckoning comes later,
  // in the chapter, so these stay true whether the realm was helped, taken or razed.
  conquest: {
    azure_mist_valley:
      "Lin Feng, the Exiled Genius of the Ring, had sealed the lotus springs of Azure Mist Spirit Valley for his followers and called it destiny, and the valley's lesser sects had rallied to his banner. You broke his blockade pass by pass and post by post, until no one was left to march with him. The elders who had praised him found by evening that they had always had their doubts; what was left of his destiny would have to be settled in the ring.",
    crimson_lotus_gorge:
      "Chu Tianming drifted toward the Crimson Lotus Gorge with peach blossoms in his wake and a page that promised him its demoness. You reached the Gorge first, and took its roads, its springs and the six sects that had wagered on him out from under his luck before it could arrive. The Peach-Blossom Wanderer's blossoms were still falling; there was simply no one left in the Gorge to catch them.",
    jade_merchant_city:
      "In the Jade Merchant Metropolis every auction had been written to end in Fang Yi's favour, and half the city had lent him credit on the strength of it. Then you began to bid against him. The campaign was fought as much in the auction halls as in the streets, and by its end the houses that had backed the Trash Young Master had quietly called in their loans. The Metropolis, which prices everything, had begun to revise his price.",
    emerald_bamboo_sanctuary:
      "At the Emerald Bamboo Sanctuary the Righteous Alliance hailed Mu Qingyang as a saviour while his star-fallen cauldron drank the spirit springs bitter, and every door that mattered had been redrawn to open for him alone. You marched on the Sanctuary and took its doors back from the Alliance one at a time. The Heaven-Cauldron Alchemist still had his cauldron; the Sanctuary no longer had to feed it.",
    frostveil_domain:
      "Star-readers had named Qin Haoran the Destined Consort of Frostveil, and half its nobles had rallied to a wedding whose bride had said no three times. You broke the faction the Script had built around him hall by hall, until the only thing in the Shattered Star Domain still waiting for him was a frozen lake. The prophecy was never formally withdrawn; it simply ran out of sponsors.",
    ashen_blade_wastes:
      "Duan Lie had woken at seventeen with a dead war-god's memories, and every army he led grew larger after a victory; nobody counted the villages emptied to fill it. You did not fight his banners. You went to the villages instead, forge-town by forge-town across the Ashen Blade Wastes, and one by one they stopped sending him their sons. His drums still beat; the Reincarnated War-God had begun to notice that fewer feet answered them.",
    velvet_abyss_citadel:
      "Behind the violet mist of the Velvet Abyss Citadel, the Demon-Blooded Hero Ye Xuan had found every door unlocked for him by someone very high up. You closed them, one at a time, and learned whose keys they were. By the night written for his coup, every lock in the Citadel had changed hands, and the ghost lanterns, which have watched a great many heroes, were watching someone else.",
    immortal_citadel:
      "You carried the war above the clouds to the Upper Realm Sovereign Citadel, where Cardinal Yin, Enforcer of the Upper Tribunal, had drawn the Tribunal's guard up on the Verdict Stair. For three thousand years that Stair had passed sentence on the realms below; that day it was climbed from below, and the Cardinal, finding no one left to command, went looking for somewhere in the archives to hide. Patriarch Cang, in his hall of stopped clocks, was left with nothing between himself and the stair.",
    starfall_celestial_court:
      "On the floating silver astrolabes of the Starfall Celestial Court, Grand Astrologer Heng had kept Heaven's mandate to the letter, and kept its Saintess under guard to the letter too. You took the Court spire by spire. Its old guardians stood aside, and the Keeper of the Mandate Charts was left with an observatory he could no longer lock and a chart with a hole in it, where one star had gone out on the night Cloudpeak burned. The astrolabes turned that night without his hand on them, and kept perfect time.",
    crimson_eclipse_abyss:
      "At the scar where the sky was torn open, the Echo Legion, Heaven's Returning Host, had laid siege to the scarlet palace of the Crimson Eclipse Abyss with faces borrowed from the dead. They did not bleed, and they did not stop; you made them do both. Heaven had sent them through its own wound, and what was left of them drew back into it, to wait for their brothers.",
  },

  // Where the story first met each of them (the chapters are the canon); nothing here states the Sovereign's age.
  arrival: {
    linyue:
      "Lin Yue came to Cloudpeak at dusk in your first days, up the broken stair of the Mountain Gate in a healer's apron, a medicine basket hugged to her chest and the Lin clan's torches behind her. She asked for water, not shelter. You gave her both, and by morning she was boiling medicine on your herb terrace before anyone had asked for any.",
    sutang:
      "Su Tang was the first living soul you saw at Cloudpeak: a tea-terrace maid climbing the slope with a basket and gossiping to herself, whose plain grey thread glinted every time she told a small lie. She was entered in the sect's register as a maid. What she knew about everyone in the valley was entered nowhere, which was how she preferred it.",
    waner:
      "Ye Wan'er of the Crimson Moon arrived at your broken gate the morning after Lin Yue, under a red parasol. She folded it, studied your borrowed face and laughed: she had killed gentle young masters, she said, and you were not one. She stayed to find out what you were, and whose great-grandfather's eyes you had.",
    qingxue:
      "Su Qingxue, Saintess of Azure Peak, was written to be wounded in the western groves and saved by Lin Feng. You hunted the beast first, and when Lin Feng burst through the bamboo with his sword blazing he found the two of you sharing tea on its back. She asked him, very politely, whether he was lost; it was the first line of hers the Script had not written.",
    luchen:
      "Lu Chen climbed your mountain with a notched sword and a speech about slaying demons that he had plainly practised on the way. You let him finish, then disarmed him with the lid of your teacup. He stared at his empty hand, knelt and asked to learn, and his ordinary grey thread turned toward yours like a plant toward a window.",
    hanfeng:
      "Han Feng came up the mountain behind Lu Chen, a scarred former imperial guard with a wine gourd, and laughed through the whole of the teacup lesson. Any sect that humbled a fool that kindly, he said, deserved an arena. Cloudpeak had once had one; he stayed to see it raised again, and to drink in it.",
    yunxi:
      "Fairy Yun Xi, guardian of Azure Mist, called the tournament that was meant to see you beaten bloody before the whole valley. When you bowed like a gentle young master and asked Lin Feng to go easy on you, the crowd laughed and so did he. Only Yun Xi, who could see a little of what you saw, did not; it was the beginning of her pledge to your court.",
    shenlian:
      "Shen Lian arrived with a cracked cauldron on her back, expelled from her sect for forbidden dual-qi elixirs, and inspected the ruined Nine-Tripod Alchemy Hall like a debt collector. The earth-fire vein beneath it still breathed. She declared it acceptable, took over the hall that afternoon, and did not give it back.",
    ruoxi:
      "Bai Ruoxi, a Frostveil heiress sold out by her own elders, climbed your stair to duel the man who had won the Azure Mist tournament ‘by smiling’. She lost in three exchanges, and stayed so that she could lose again tomorrow.",
    mingyue:
      "Ming Yue was playing her pipa at the Qingyun Border Market when you first heard her, and her song carried a rumour about a charming wanderer named Chu Tianming. She mentioned him with a small frown, as if she had dreamed of him and disliked it. She came to Cloudpeak to find out why, and stayed for the answer.",
    huaqian:
      "Hua Qian of the Blood-Lotus came through your window on the first night of the lantern festival, exactly when the Script had promised your death, with a knife that had never missed. She found the lamp lit, two cups poured, and you reading her contract. “You were meant to be asleep,” she said. The finest assassin in the provinces joined your sect still under contract to kill its master.",
    xiewuyou:
      "When you opened your eyes after laying your Foundation, a disgraced Grand Secretary with a fan was sitting on your steps. Xie Wuyou had followed your name across two provinces. Every hero they sent you lost, he observed, bowing; he would like to serve whoever kept winning.",
    chilian:
      "Demoness Chi Lian received you in the steam of her own hot spring with a cup of wine and no intention of being tamed. Heaven kept sending her boys, she said; you were not one, and you talked to her as if she were the young one there. It was the beginning of her pledge to your court, though she would not have called it that for some while.",
    qingcheng:
      "A woman in plain grey was waiting in your guest room when you came back from the Metropolis's banquet, and no guard had seen her enter. Gu Qingcheng had once been chosen as a concubine for the Upper Court and had walked out of it instead, carrying its cipher ledgers in her sleeves. Every accident in the Nine Provinces had a line in them, she said: who paid, who died, which hero profited.",
    zhaolinyu:
      "Zhao Linyu was to be the Metropolis's famous humiliation: the heiress whose family cancelled Fang Yi's engagement before half the city, and who was written to pour her fortune at his feet. You took tea with her in a pavilion of her choosing and showed her the page she was written on. She was furious, and not with you; that afternoon opened her account with Cloudpeak.",
    liuqing:
      "Liu Qing, a courtesan broker who had bought her own freedom and sold everyone else's secrets, told you the auctioneer's habits for the price of a smile, and sold your plans to Fang Yi before dawn. He followed every one of them off a cliff. Long after the next midnight she came up the mountain under a silk lantern to ask why being forgiven felt like flattery.",
    baizhan:
      "Bai Zhan, the heiress's spear captain, watched you at the Golden Vault auction the way soldiers watch the sky before a storm. He would not swear to a man he had not seen fight, and so, at his own insistence, his oath to Cloudpeak was given after the fighting.",
    fengzhi:
      "Princess Feng Zhi, exiled from the old Imperial Court, ruled the Metropolis's harbour and despised the heiress who ruled its money. You took tea with her on the same afternoon as her rival, in a different pavilion, and showed her the page on which Fang Yi rescued her at the Lantern Festival and was handed the city's keys. She was insulted on her own behalf, and pledged herself to your court on Ours.",
    yaoling:
      "A barefoot girl with leaves in her hair was found hiding in your herb terrace, chatting with the spirit grass. Yao Ling had been a lingzhi for three hundred years before she became a person, and had run from the Sanctuary because Mu Qingyang's cauldron dreamed about her. She sniffed you and frowned: you smelled of old roots, she said, much older than you looked.",
    xiuyin:
      "Xiu Yin asked for help on her grandmother's behalf, in a voice so soft you had to lean in, with the whole of the Sanctuary's sealed formation mapped on a single sheet of paper and flute tunings in the margins. She had found its flaw herself: it had been redrawn to open only for Mu Qingyang. She came to Cloudpeak with that sheet folded in her sleeve.",
    guwen:
      "Gu Wen, the Sanctuary's master physician, came to Cloudpeak an hour after Yao Ling to fetch her home. He listened to what she had seen, took your pulse before you could stop him, and then asked, quietly, whether he might stay too.",
    xuanji:
      "Matron Xuan Ji had guarded the Sanctuary's healing springs for two centuries and buried her husband three years before you came, and she was far too proud to ask a stranger for help. Her granddaughter asked instead. When the springs were open again, the Matron poured you tea herself and pledged her house to your court, as if she had decided it some time ago and was only now letting you know.",
    qinshuang:
      "Qin Shuang blocked the road to Frostveil with a thunder sabre and a wish to fight everyone, beginning with you. She was cousin to Qin Haoran, the Script's destined consort, and had duelled Bai Ruoxi since childhood: fourteen bouts, seven wins each, and a fifteenth on a frozen river that neither would call a draw. You obliged her, and went on obliging her, until she followed you home to keep count.",
    yingxue:
      "Ying Xue, a tundra ranger sworn to the Snow Queen, led you down into the tomb beneath the glacier where the Frost Emperor's sword waited for Qin Haoran. In the last chamber she saw the Emperor's shade kneel to you. Her hand stopped on her bow; she asked nothing, then or afterwards, and followed your tracks south.",
    yanfeiyan:
      "Yan Feiyan was a legion marshal whose soldiers were starving on Frostveil's border so that every coin in the realm could guard a wedding the bride had refused. You fed his men before you spoke to him. He remembered that, and brought his eight hundred to Cloudpeak, and ate last.",
    lengshuang:
      "Queen Leng Shuang received you in a throne room so cold your breath fell as small crystals. She had taken her crown by killing three treacherous uncles, and had outlived three people who told her what her destiny was. She looked at you a moment too long, as if measuring a mountain, and pledged herself to your court on terms she wrote herself.",
    duguxue:
      "Dugu Xue, the only survivor of a blood trial in which a hundred cousins fought so that the Dugu clan could hand Heaven a perfect bride for its war-god, walked into your camp at midnight with her sword drawn. She would follow no one she had not failed to kill, she said. The war-god was strong; you were something else, and she wanted to know what.",
    yanming:
      "Yan Ming ran the last free forge in the Wastes, inside a volcano, and refused to arm either side of what she called ‘two boys shouting’. You sketched a fold on the back of her own invoice, and her grandmother's grandmother's song came back to her: the man who invented it had died when the old mountain burned. Her laugh was as loud as her bellows, and she moved into your Artifact Forge the same week.",
    tieshan:
      "Tie Shan, the Iron Mountain, held the single pass between Duan Lie's legions and your border, as he had held one wall or another for thirty years against everyone. Yan Feiyan rode out to meet his old comrade and the two grey veterans drank an entire night away in the snow. By morning Tie Shan had decided that a sect master who could earn that was worth a wall.",
    fengling:
      "War-Queen Feng Ling of the Ashen Wastes was massing on Frostveil's border when you first heard of her, hoping a wedding would distract a queen. She spent a week listening to Xie Wuyou explain whose sons the war-god's battle would spend, and on the day the horns sounded, her mercenaries went home. She counted your court as her thirteenth banner, and said it flew crooked.",
    meiying:
      "Mei Ying, last scion of the nine-tailed foxes, met you at the gate of the Velvet Abyss wearing your own face, to see what you would do. You complimented the likeness and suggested the eyes were too young. She dropped the illusion and stopped laughing halfway: you were the first man in nine hundred years who had not flinched, she said, and the first whose eyes were older than hers.",
    shuyao:
      "Shu Yao had died at twenty-six on her wedding night, four centuries before, and walked the Abyss ever since with a soul-lantern full of the people the Script had killed off the page. One light flared when it saw you, brighter than it had burned in all her centuries. She looked from the light to your face and did not ask, and afterwards she did not leave.",
    yanluo:
      "Yan Luo stood behind the Empress's chair on the night before the eclipse and said nothing through the whole of dinner, but through Fate Sight his thread leaned toward you like a blade toward a whetstone. The Headsman of the Velvet Abyss had judged every sentence himself for two hundred years, and he came to Cloudpeak having, by his own account, judged you.",
    yemo:
      "Empress Ye Mo, who had ruled the Velvet Abyss for twelve centuries, invited you to dinner on the night before the eclipse and poured the wine herself. You and she, she said, were the only two people in the city who had read the ending; then she studied you over the rim and suspected you had read it long before she was born. It was the beginning of her pledge to your court.",
    shenyi:
      "Shen Yi, the Nine-Heavens sword fairy, was sent to arrest you before you reached the Tribunal's hall. She searched its registry back to the first volume for your crimes, and found your page scraped blank in a book older than the Tribunal itself. “You do not exist,” she said. “Then I cannot be arrested,” you answered, and for the first time in her life the purest blade in the Upper Realm hesitated.",
    qingmo:
      "Qing Mo kept the Tribunal's history in an ink that binds whatever it records, and she showed you a shelf where one volume had been scraped as thin as breath: the founding of Cloudpeak. You took it from her and opened it to the right page without looking. She watched your hands the way a scholar watches someone handle a book they wrote themselves, and in time she followed the book.",
    lingxiao:
      "Marshal Ling Xiao was listening at the door of the Jade Hall while the Empress read Cang's ledger, and when she looked up at you and frowned, he unbuckled his Tribunal sash. He had carried the sealed order for his own heroic death for years without once asking why. He came to Cloudpeak to start asking.",
    moqing:
      "Mo Qing, a blindfolded star-oracle who had not spoken in a century, spoke in the Tribunal's archive for you: the Starfall Saintess had read the scraped page before it was scraped, and had waited five hundred years for someone to ask what was on it. Then he turned toward you and bowed lower than he had ever bowed to the Patriarch. He gave his name at your gate as Mo Qing, and bowed again, as if the first syllable of it were owed to you.",
    huaqing:
      "Empress Hua Qing had ruled the Upper Heavens for three thousand years at Patriarch Cang's side, hating him with the patience of a glacier. In the Jade Hall she read Gu Qingcheng's last ledger, every year of life Cang had bought, and a decade's enmity became an evening's alliance. Only then did she look at you, and frown, like a woman who has found a seal older than her throne on a decree she thought she wrote.",
    xinglan:
      "Saintess Xing Lan had looked twenty-two for five hundred years, because the Script could not write her older until her story ended. She was Heaven's Daughter of Destiny and could read every page; the margin in the ledger had been hers, and the letter in the snow, and the stars. She had been searching for the one character it could not finish. When she found you, her golden thread was the brightest you had ever seen, and it was a chain.",
    chiyue:
      "Matriarch Chi Yue received you on a throne of cooled red lightning at the bottom of the wound in the sky, and knew you before you had finished your bow. Ten thousand years before, she said, you had walked past that throne on your way up and not so much as nodded; you were the only one who had ever got through. Then she saw her granddaughter behind you, and for one moment the oldest rebel in the world forgot to be terrifying.",
  },

  office: {
    chancellor:
      "{who} received the seal 相 as Grand Chancellor, keeper of Cloudpeak's treasury and ledgers, and of the patience of everyone who owed it money.",
    justice:
      "The seal 刑 passed to {who} as Minister of Justice, with the court's law to keep, its sentences to weigh, and the uncomfortable duty of being fair to people nobody liked.",
    physician:
      "You named {who} Grand Physician under the seal 醫, and every pulse at court, the Sovereign's first of all, became a matter of official concern.",
    spymaster:
      "{who} took the seal 影 and with it the shadows, as Spymaster of a court that would now hear every whisper about Cloudpeak before Cloudpeak's enemies had finished making it.",
    envoy:
      "Under the seal 使, {who} became Envoy to the Sects, charged with carrying Cloudpeak's word to every sect hall in the realm and seeing that it arrived whole.",
    marshal:
      "You gave the seal 帥 to {who}, Marshal of Hosts thereafter, so that when Cloudpeak marched it would march in step, and come home in step.",
    works:
      "{who} was made Master of Works under the seal 工, answerable for every beam, stair and wall at Cloudpeak, several of which had been waiting some time for someone to be.",
    astrologer:
      "The seal 星 went to {who} as Court Astrologer, to read the sky over Cloudpeak and warn the throne before the heavens moved against it.",
  },

  concord: {
    kiss_yunxi_yemo:
      "The guardian of the Azure Mist and the Empress of the Velvet Abyss were joined in your presence, mist and dark together, and neither realm has had a quiet night of gossip since.",
    kiss_chilian_lengshuang:
      "Demoness Chi Lian and Queen Leng Shuang, written as fire and ice to melt and freeze each other forever, chose each other instead, in your arms and in the open. The Frostveil thawed a finger's width that winter.",
    kiss_fengzhi_fengling:
      "The Princess of the Jade Capital and the War-Queen of the Twelve Banners sealed a pact no treaty clerk drafted: each other, and you between them. The merchants called it the best bargain of the age.",
    kiss_xuanji_huaqing:
      "Matron Xuan Ji and Empress Hua Qing of the Upper Heavens were joined before your throne, the healer of the bamboo and the empress of the clouds, and the Immortal Citadel sent down blossom instead of decrees.",
    kiss_xinglan_chiyue:
      "Heaven's own Daughter of Destiny and the Matriarch who tore its sky became lovers in your court, the pairing the Script feared most. The stars over Starfall were seen, that night, to rearrange themselves.",
    banquet:
      "For the first time in the history of the realms, ten sovereigns sat at one table at your invitation, and none of them brought poison. The banquet ran until dawn.",
    throne:
      "Before your empty throne the ten realm sovereigns swore the Concord: not fealty, not alliance, but a family the Script had never written. The histories call it the Oath of Ten Thrones.",
    huddle:
      "A court painter was summoned to Cloudpeak to paint the ten sovereigns together, and was found the next morning weeping over the finished canvas, which he said had painted itself.",
    huddle_2:
      "The last page of the Script's story for the ten sovereigns was never written, because they wrote it themselves: wed, unwritten, and home, all ten of them, at your side.",
  },
  unwritten: [
    "In those days {who} walked out of the part Heaven had written and did not look back. Where your Fate Sight had always seen the Script's colour, it saw violet: a thread no author held.",
    "The Script lost {who} quietly, with no thunder and no envoy. One morning the thread that had tied {who} to its story was simply violet, and the choice to stand beside you had been made in the open.",
    "{who} chose, in the open and with witnesses, the side the rumour mills had painted black. Your Fate Sight recorded what the histories would not: a thread gone violet, unwritten.",
  ],
  unwrittenBy: UNWRITTEN_BY,
  wedding: {
    principal: [
      "You wed {who} before the whole court and raised her to Principal Consort, Empress of your reign. The red cord was tied and the phoenix seal given, and the hall bowed to two thrones on a mountain that had long had none.",
      "On a day the astrologers had chosen and Heaven had not, {who} became your Principal Consort and Empress. The Script had written a great many weddings for this era; this was not one of them.",
    ],
    consort: [
      "You wed {who} as a consort of your house, with red lanterns down the length of the mountain and the sect at table until the small hours. The inner palace gained a name in its register, and Cloudpeak a reason to drink.",
      "{who} entered your house as a consort under a red veil, the cord tied and the cups exchanged before the ancestral tablets of a sect that Heaven had tried very hard to forget.",
    ],
    byCompanion: WEDDING_BY,
  },

  // No age stated before the Tribunal: the realms you had walked before are hinted, never counted.
  realm: {
    "1": "You drew your first thread of Qi into a body that had died starving in the ruins, and kept it there. It was the smallest step on the path, and your feet knew it as they knew the uneven stair at the Mountain Gate; the difference was that this time you knew where the path was meant to end.",
    "2": "The second layer of Qi Condensation settled into your meridians like water finding an old riverbed. The valley stopped calling Cloudpeak's master a nobody and began calling him lucky, which was worse.",
    "3": "You completed the third layer of Qi Condensation, and the Qi in you grew dense enough to be felt across a room. Sects that had been ignoring Cloudpeak began, instead, to ask about it.",
    "4": "You laid your Foundation, and the dao platform in your dantian took the shape of a mountain that had once been ash. From that day the sects counted you a true cultivator, and a few of them began to count you a problem.",
    "5": "Your Golden Core condensed beneath a sky that wrote, and then thought better of it. Elders who had addressed you as a junior found, on reflection, that they had always meant to address you as a peer.",
    "6": "Your Nascent Soul opened its eyes inside your core, and it did not wear the face the valley knew. A cultivator who no longer dies with his body is a different matter to Heaven, and Heaven took note; so did the few at your side who had seen the face.",
    "7": "In Soul Transformation your spirit took the measure of the land for a hundred li in every direction, and found it smaller than it used to be. Sect masters began sending gifts without being asked, which is how the world says it is afraid.",
    "8": "You stood beneath the Void Tribulation while Heaven read out its sentences in lightning, and you were still standing when the clouds ran dry. The Nine Provinces felt it, and the old powers quietly began to revise what they knew of Cloudpeak.",
    "9": "You became a Dao Sovereign, and the land around you answered to your Dao as if it had been waiting to. The world that had chiselled a name off Cloudpeak's founding stone began, unprompted, to carve one back.",
    "10": "At your Mahayana Ascension the heavens over Cloudpeak opened a door and waited, with great courtesy, for you to walk through it and be gone. You declined, and stayed in a world that now counted you among the handful who could unmake it.",
    "11": "You took the half step that most cultivators spend their last thousand years staring at, and stood with one foot beyond the Heavens. For the first time in this era, the Script found it had to write about you in the present tense.",
    "12": "You became a True Immortal, and your lifespan ceased to be a number anyone troubled to write down. Heaven had once taken everything from you and then settled down to wait; it would have to find some other way to wait you out.",
    "13": "You ascended to Eternal Dao Monarch, and for the first time since the Script was written the Dao of the world turned around a will that Heaven had not authored. There is no realm above it in any record, and by morning every star chart in the Nine Provinces had to be drawn again.",
    "14": "You rose past the last page of the Script and found the sky there unwritten, and only sky. The records had no word for the realm, so the Chronicler left a space; the disciples, who are less careful, have been calling it Unbound Heaven ever since.",
    "15": "A small world woke in you, with a river, a mountain and somebody’s supper smoke, and you became the World Bearer. You were seen that evening walking very carefully down the stair, as a man does who carries a full bowl.",
    "16": "You came to the still water that was there before the first word, stood a while at the Primordial Origin, and let the word fall. Everything recorded in this book happened because of it. You said only that you had been tempted, and that you were glad of the company.",
    "17": "You reached the Dao that has no name and set your own down beside it. Nothing was lost; the court went on calling you to table by it that same night. After this the Chronicle keeps no more realms. It keeps the days.",
  },
};
