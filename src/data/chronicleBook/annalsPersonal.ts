// The annals' entries that belong to one companion: her wedding (as Principal Consort, or as a consort) and the day
// a thread turned violet (game/unwritten.ts). Each in that person's own register, from their story; the shared lines
// in annalsRest.ts are the fallback. These can fall before the Tribunal, so none of them states the Sovereign's age.
// {who} is the companion's name as the game holds it.

export const WEDDING_BY: Record<string, { principal: string; consort: string }> = {
  linyue: {
    principal:
      "You wed Lin Yue before the whole court and raised her to Principal Consort, Empress of your reign. The girl who had climbed your broken stair asking only for water tied the red cord with a healer's knot, quick and sure, and then checked your pulse under the sleeve, because she could not help it.",
    consort:
      "Lin Yue entered your house as a consort on a spring morning, the red cord tied on the herb terrace where she had boiled her first medicine for Cloudpeak. Her brother came up the stair to give her away, and nobody chased him.",
  },
  sutang: {
    principal:
      "Su Tang, the first soul you saw at Cloudpeak, became your Principal Consort and Empress. She had every teahouse in the provinces telling a different version of the wedding by nightfall, and her thread did not glint once while she said her vows.",
    consort:
      "Su Tang entered your house as a consort with a tea chest for a dowry and a ladle tucked in her sash for luck. The register lists her as ‘Tang, of Cloudpeak’; she insisted on writing it herself.",
  },
  qingxue: {
    principal:
      "Su Qingxue, once Saintess of Azure Peak, became your Principal Consort and Empress, and laid her frost sword across the throne steps as a bride lays down her maiden name. She had been written to marry Lin Feng in grief; she married you in winter sunlight, and smiled the whole way through.",
    consort:
      "Su Qingxue entered your house as a consort under a white-and-red veil, lotuses from the burned village's shrine in her hands. The Script had written her rescue; she wrote her own wedding, and asked the Azure Peak elders to stand at the back.",
  },
  waner: {
    principal:
      "Ye Wan'er, who had come to Cloudpeak for the best seat in the house, took the throne beside yours as Principal Consort and Empress. She closed her red parasol at the altar, tied the cord in a showy, impractical bow, and asked the hall whether it had enjoyed the performance.",
    consort:
      "Ye Wan'er entered your house as a consort and stole the peach from the wedding table before the toasts, as she had stolen your only one on the gate wall. The Crimson Moon sent a gift and a warning, in that order; she framed the warning.",
  },
  yunxi: {
    principal:
      "Fairy Yun Xi, guardian of Azure Mist, became your Principal Consort and Empress. She had once cut a thread Heaven tied to her smallest finger; at the altar she held out that hand and let you tie the red cord there instead, and the valley's mist came up the mountain to watch.",
    consort:
      "Yun Xi entered your house as a consort with the mist of her terraces trailing behind the procession like a veil too long for anyone to carry. She had seen a little of what you saw from the first; she married the rest.",
  },
  shenlian: {
    principal:
      "Shen Lian became your Principal Consort and Empress, and refused to let the court alchemists brew the wedding wine. She brewed it herself, in the hall she had taken over on her first afternoon, and it was the best anyone had tasted; she said so before they could.",
    consort:
      "Shen Lian entered your house as a consort, her cracked old cauldron set at the foot of the marriage bed for luck, because she said a first pill and a first night should both be witnessed by something that had seen worse.",
  },
  ruoxi: {
    principal:
      "Bai Ruoxi, who had climbed your stair to duel you and stayed to lose again, became your Principal Consort and Empress. She took the vows with her glaive at her back and the first form of her own art in her feet, and asked for a rematch on the wedding night.",
    consort:
      "Bai Ruoxi entered your house as a consort after a duel on the morning of the wedding which, by both your accounts, she won. Qin Shuang, keeping count, wrote it down as a draw.",
  },
  mingyue: {
    principal:
      "Ming Yue became your Principal Consort and Empress, and played her own wedding procession on the pipa because she would not trust it to anyone else. The last chord went on ringing after she lifted her hand, as if it had found the bottom of something.",
    consort:
      "Ming Yue entered your house as a consort with a song nobody had heard before and nobody heard again: she played it once, for you, and then put the score in the fire, smiling.",
  },
  huaqian: {
    principal:
      "Hua Qian of the Blood-Lotus, who had come through your window with a knife, became your Principal Consort and Empress. She poured the wedding cups herself, both of them, and drank first, out of habit; then she laughed at herself, and drank again from yours.",
    consort:
      "Hua Qian entered your house as a consort at night, by the door for once, under a veil the colour of plum blossom. She fed the wedding brazier the one thing she had kept from the Blood-Lotus, a broker's jade seal, and watched it crack all the way through.",
  },
  chilian: {
    principal:
      "Demoness Chi Lian of the Crimson Gorge became your Principal Consort and Empress, and was carried up your mountain in a red palanquin she complained about the whole way. At the altar she bit through the cord's knot herself, as she had knotted the oath-ribbon on your wrist, and the hall cheered as if it were a battle won.",
    consort:
      "Chi Lian entered your house as a consort in steam and red silk, the Gorge's hot springs sending up a cloud you could see from the Mountain Gate. Heaven had sent her boys for three hundred years; she had married, she told her court, a man.",
  },
  qingcheng: {
    principal:
      "Gu Qingcheng, who had walked out of the Upper Court's marriage market with its ledgers in her sleeves, became your Principal Consort and Empress. She read the marriage contract twice, struck out three clauses, and signed it in front of everyone; it was, she said, the first bargain she had ever made in which no one was being sold.",
    consort:
      "Gu Qingcheng entered your house as a consort and poured amber wine over her fingertips at the wedding table, as she always did. You caught the drop, as you always did, and the inner palace learned that this was a vow.",
  },
  zhaolinyu: {
    principal:
      "Zhao Linyu, heiress of the Golden Vault, became your Principal Consort and Empress, and paid for the wedding herself, to the copper. Her father's ledger page was struck through in red that morning, ‘Debt collected’, and she wore the abacus bead you gave her instead of a jade pendant.",
    consort:
      "Zhao Linyu entered your house as a consort with a dowry the Metropolis is still discussing and a contract with no clause for return. She had been written to pour her fortune at a hero's feet; she set it at yours, and kept the receipt.",
  },
  liuqing: {
    principal:
      "Liu Qing, who had once sold your plans before dawn, became your Principal Consort and Empress. Eighteen silk lanterns lit her way up the mountain, one for every secret she had ever sold about you, and she put each one out herself before she said her vows.",
    consort:
      "Liu Qing entered your house as a consort and sold the story of her own wedding to nine teahouses in advance, each a different version. The true one is recorded here, and nowhere else: she wept.",
  },
  fengzhi: {
    principal:
      "Princess Feng Zhi of the old Imperial Court became your Principal Consort and Empress, and was pleased to accept the phoenix seal on behalf of Ourselves. The harbour bell rang until noon. When the court bowed, she was seen to bow back, very slightly, to you.",
    consort:
      "Feng Zhi entered your house as a consort across a weiqi board laid in the wedding hall, and played the first stone of a game she has not, by her own decree, been permitted to finish.",
  },
  yaoling: {
    principal:
      "Yao Ling, who had been a lingzhi for three hundred years before she was a person, became your Principal Consort and Empress. She came to the altar barefoot with leaves in her hair, and the spirit herbs along the whole mountain stair flowered at once.",
    consort:
      "Yao Ling entered your house as a consort and planted a sapling outside the bridal chamber before she would go in, because things that are meant to last should put down roots first, Sunlight.",
  },
  xiuyin: {
    principal:
      "Xiu Yin became your Principal Consort and Empress, and said her vows so softly that the whole court leaned in to hear them, and none of them did. You did. That night she drew one formation, two lines running side by side, and left it on the floor of the Scripture Tower.",
    consort:
      "Xiu Yin entered your house as a consort to the sound of her own flute, played by her grandmother from the Sanctuary's springs, a single note that carried all the way to Cloudpeak.",
  },
  xuanji: {
    principal:
      "Matron Xuan Ji of the Emerald Bamboo Sanctuary, a widow who had kept her husband's springs for years after his burial, became your Principal Consort and Empress. She poured two cups at the altar, as she had poured them for one man before, and did not apologise to his memory; she had chosen again, and the tea was hot.",
    consort:
      "Xuan Ji entered your house as a consort, a widow choosing again in spring, with her granddaughter carrying her train and the Sanctuary's healing springs running warm the whole length of the day.",
  },
  qinshuang: {
    principal:
      "Qin Shuang became your Principal Consort and Empress after a thunderstorm on a cloudless morning which nobody could prove she had caused. She wrote the wedding in her notebook of duels, on the first blank page after the last tally, as ‘Won’.",
    consort:
      "Qin Shuang entered your house as a consort with her sabre on her hip and her cousin Qin Haoran in the crowd, looking exactly as surprised as she had hoped.",
  },
  yingxue: {
    principal:
      "Ying Xue, tundra ranger, became your Principal Consort and Empress, and came to the altar in white wolf-fur with snow on her boots. She had tracked you south from the glacier without once asking why a dead emperor knelt to you; at the altar, she still did not ask.",
    consort:
      "Ying Xue entered your house as a consort on the first snow of the year. She was seen afterwards on the roof of the bridal chamber at dawn, keeping watch, which she said was how wolves stayed married.",
  },
  lengshuang: {
    principal:
      "Queen Leng Shuang of Frostveil became your Principal Consort and Empress on terms she wrote herself. The prophecy had said she would yield to someone; she held out the gauntleted hand she had bared once on the lake of the ninth snowfall, and let you take it before the whole court, and Frostveil's glacier was heard to crack a little, as if in relief.",
    consort:
      "Queen Leng Shuang entered your house as a consort and took you, that night, to the warm room Queen Leng Yuhan had built under the palace three hundred years before, which she had found at twelve and kept as her own. The annals record only that the door was closed.",
  },
  duguxue: {
    principal:
      "Dugu Xue, who had survived a hundred cousins to be handed to a war-god, became your Principal Consort and Empress on her own terms. She planted her sword in the throne-room floor before the vows, and left it there, because a bride should keep one thing she did not have to give away.",
    consort:
      "Dugu Xue entered your house as a consort and fought you at dawn on the wedding day, to be sure; she failed to kill you, again, and declared the marriage valid.",
  },
  yanming: {
    principal:
      "Yan Ming became your Principal Consort and Empress and forged her own phoenix seal for the occasion, because the court's had a flaw in the fold that she could not stand. Her laugh at the toasts was as loud as her bellows, and there was ale; she had seen to the ale.",
    consort:
      "Yan Ming entered your house as a consort under Cloudpeak's new bell, which rang nine times and did not crack. The wedding cups were from her own anvil, and nobody has managed to dent them since.",
  },
  fengling: {
    principal:
      "War-Queen Feng Ling became your Principal Consort and Empress, and had all twelve of her banners carried up your mountain to fly beside the thirteenth. Hers flew crooked, she said, so that everyone would know which one was the bride's.",
    consort:
      "Feng Ling entered your house as a consort and tossed you a wineskin at the altar without getting up, as she had in her war tent. The officiant took it as consent, and so did you.",
  },
  meiying: {
    principal:
      "Mei Ying, last of the nine-tailed foxes, became your Principal Consort and Empress. For nine hundred years she had worn whatever face the room wanted; she came to the altar in her own, and kept it on all night.",
    consort:
      "Mei Ying entered your house as a consort. Three identical brides came up the stair that morning; you married the one standing slightly behind, and the other two vanished with a sound very like laughter.",
  },
  shuyao: {
    principal:
      "Shu Yao, who had died on her wedding night four hundred years before, became your Principal Consort and Empress, and lived through this one. Her soul-lantern hung over the marriage bed, every light in it burning steady, and she finally sent the letter she had carried unsent for four centuries.",
    consort:
      "Shu Yao entered your house as a consort in a new veil, the old faded one folded away in a lacquer box. At dawn she was found on the terrace, laughing quietly to herself, because it was morning, and she was married, and both were true.",
  },
  yemo: {
    principal:
      "Empress Ye Mo of the Velvet Abyss, who had sat twelve centuries on an obsidian throne, became your Principal Consort and Empress of a second throne. She poured the wedding wine herself, as she had poured it on the night before the eclipse, and told the court it might breathe again.",
    consort:
      "Ye Mo entered your house as a consort, which the Velvet Abyss had not believed possible of its Empress. She made a note of the occasion on her ivory tablet: the first time anyone had surprised her twice.",
  },
  shenyi: {
    principal:
      "Shen Yi, the Nine-Heavens sword fairy, written as the bride of the Script's final hero, became your Principal Consort and Empress. She had never once disobeyed an order until she hesitated before you; at the altar she gave the order herself, and the court obeyed.",
    consort:
      "Shen Yi entered your house as a consort, arriving on her flying sword with her ribbons floating as if underwater. She apologised for being early, and then for apologising, and then not at all.",
  },
  qingmo: {
    principal:
      "Qing Mo, chronicler of the Upper Court, became your Principal Consort and Empress, and recorded her own wedding in the ink that binds whatever it records, so that no hand, Heaven's included, could ever scrape it.",
    consort:
      "Qing Mo entered your house as a consort and brought the Annals to the altar, open at her own entry, where ‘No personal history of note’ had been struck through. Beneath it she wrote one line.",
  },
  huaqing: {
    principal:
      "Empress Hua Qing of the Upper Heavens, twice widowed and three thousand years a throne, became your Principal Consort and Empress. She had been given away twice; this time she walked the length of the Cloud Hall alone and chose, and the lotus smoke hung in the air long after the cord was tied.",
    consort:
      "Hua Qing entered your house as a consort, a widow twice over who had sworn never to be anyone's bride a third time, and changed her mind in the open. She forbade flattery at the wedding feast, and was flattered anyway, and allowed it.",
  },
  xinglan: {
    principal:
      "Saintess Xing Lan, Heaven's own Daughter of Destiny, offered for five hundred years to every hero the Script wrote, became your Principal Consort and Empress. She had read every page of every wedding ever written for her; this was the only one she had not read first.",
    consort:
      "Xing Lan entered your house as a consort under a sky whose stars, that night, could not agree on anything. She said “Oh, there you are” at the altar, very softly, as if you had only just arrived.",
  },
  chiyue: {
    principal:
      "Matriarch Chi Yue, who had torn the sky open and outlived three Immortal Monarchs largely out of spite, became your Principal Consort and Empress. Her granddaughter gave her away, which neither of them would discuss, and the scar over the Crimson Gorge glowed rose instead of red.",
    consort:
      "Chi Yue entered your house as a consort and examined the wedding cups like a jeweller who has seen too many fakes, and found them genuine. She is the oldest bride in any record; she said so at the feast, often.",
  },
};

export const UNWRITTEN_BY: Record<string, string> = {
  linyue:
    "Lin Yue came home from Azure Mist in the rain and told her brother who she was: Lin Yue of Cloudpeak. The last of the black slid off her thread like an old bandage, and the knot the Script had pulled in it was gone. It ran violet from her wrist to yours.",
  sutang:
    "Su Tang wrote her name on the first page of the Shadow Intelligence Hall's ledger, ‘Tang, of Cloudpeak. By choice’, and the grey of a maid in the Script's margins did not fade so much as stop being grey. It was violet, bright as a new ribbon.",
  qingxue:
    "Su Qingxue lifted the iron lid of the well in the burned village where the Alliance had found her, and found it small. The Script had written her for Lin Feng; her thread, when she stood up from the well, ran violet and straight to yours.",
  waner:
    "Ye Wan'er, written as the seductress Lin Feng slays for a lesson, sat on the gate wall with two peaches and let her loose thread tie itself to yours. It was violet, in a bow she had tied herself, showy and impractical.",
  luchen:
    "Lu Chen, written as the sworn brother who betrays you, asked you to look at his thread once. The red strand that had pulled him toward Lin Feng was not cut but gone, as if never spun, and the grey had changed the way iron changes in the forge: violet, wound once round yours like a sword-knot.",
  hanfeng:
    "Han Feng sat by the fire after the stone at Black Reed Pass, thirty-one names on it and none of them his, with two cups of water and no gourd. The soldier's knot by which the Script had tied him to the pass came undone. His thread ran violet, steady as a banner pole.",
  yunxi:
    "Fairy Yun Xi cut the thread Heaven had tied to her smallest finger and stood at the terrace edge to see what a cut thread becomes. It did not wither, and the Script did not pick it up. It turned violet, the colour of your own.",
  shenlian:
    "Shen Lian lifted the lid on the first pill of her new furnace and wrote on its rim, in her atrocious calligraphy: Ling Su taught. Shen Lian made. The disgraced elder of Mu Qingyang's legend was gone from her thread; it burned violet, warm as a banked fire.",
  ruoxi:
    "Bai Ruoxi performed the first form of Unbowed Frost in the arena at dawn, every cut one she had learned losing to you. The knot that had tied her grandmother's art off into Qin Haoran's gold was gone, and her cord ran violet and clean.",
  mingyue:
    "Ming Yue sent four years of songs east in a lacquered box and sat on the roof all evening not playing, which for her was shouting. The peach-blossom bow that had tied her to Chu Tianming fell away, and what was left was violet, with one strand east that she had tied herself.",
  huaqian:
    "Hua Qian sat under the plum tree on the first morning since she was six that no poison counted the days in her veins. The gold hook was gone from her black thread, and the black drained out of it like ink leaving water: violet, from end to end, owing nothing.",
  xiewuyou:
    "Xie Wuyou played weiqi with his back to an open door, for the first time in twelve years, and let it be someone else's problem. The scorch of the Script's madman, burned once and left unfinished, was gone from his thread; it ran violet, steady as ink that has dried.",
  chilian:
    "Chi Lian tied a crimson ribbon to your wrist with her teeth before her whole court, and that night looked up at the scar her grandmother had torn in the sky, which she had not looked at in three hundred years. The leash Heaven had spun for her was gone; her thread ran violet along the ribbon to yours.",
  qingcheng:
    "Gu Qingcheng burned the last of the Tribunal's ledgers, every page memorised, and found she did not know what to do with her hands. The black knot the Tribunal had tied in a copyist's grey thread was gone. It was violet, a page nobody had priced.",
  zhaolinyu:
    "Zhao Linyu set the golden abacus on a shelf the night her father's page was struck through, ‘Debt collected’. Fang Yi's three knots slid free of it, and her thread ran violet, owing nothing to anyone.",
  liuqing:
    "Liu Qing signed the Silk-Lantern Wing's charter and slipped out of her own feast to ask what you saw when you looked at her wrist. Where the red that had carried Fang Yi's lucky tips had run, there was violet, fine as lantern silk: the one thing of hers that had never been for sale.",
  baizhan:
    "Bai Zhan wrote his first whole letter, to his brother Ke, in characters carved more than written: I was meant to die on a road and I did not. The black of the heiress's dog was gone from his thread. It ran violet, wound round the spear-haft where the black had been.",
  fengzhi:
    "Princess Feng Zhi felt the red silk the Script had tied for Fang Yi fall from her wrist like a hairpin coming loose. What remained was a thread of Our own choosing, violet, knotted to no one's hand.",
  yaoling:
    "Yao Ling sat in her week-old grove of young lingzhi and asked what you saw when you looked at her. The red that had run from her heart into the mouth of Mu Qingyang's cauldron was gone. Her thread was violet, running down into Cloudpeak's soil and up again into your hand.",
  xiuyin:
    "Xiu Yin drew her own fate at last, in nine formations, in good cinnabar ink. In every one, the line that had once run straight to Mu Qingyang's wall came out blank: a line no brush drew, violet, running beside yours.",
  guwen:
    "Gu Wen, who had kept a chart on everyone he ever met, opened a fresh page and kept one on himself: ‘Patient: Gu Wen. Presenting symptoms: none.’ The ledger, the hearing and the rope the Script had written for him were gone from his thread. It ran violet, steady as a good pulse, and tied to nothing but his own hands.",
  xuanji:
    "Matron Xuan Ji sat by the springs long after the Sanctuary slept, an empty cup in her hands that she would never rinse, and felt two things leave her: the strand you cut, and another that slipped loose on its own. Her thread was violet, warm as spring steam, and knotted to nothing she had not chosen.",
  qinshuang:
    "Qin Shuang underlined the forty-second tally in her notebook so hard the brush tore the paper, and after it left the pages blank. The red that had tied her to her cousin's destiny was gone; her thread ran violet, bright as a lightning branch, from her heart to her own sword hand.",
  yingxue:
    "Ying Xue buried Ying Lu under snow lotus on the north slope and broke her own third rule for him, twice: nobody talks about the dead. Then she asked you to read her thread the way she read spoor. It was violet, like the sky just before snow, with no knot anywhere along it.",
  yanfeiyan:
    "Yan Feiyan stood on the wall beneath the rewoven banner, two thousand two hundred names in crimson thread, with a dried bun in his pocket though there was no ration line any more. The rope and the pike the Script had written for him were gone. His thread ran violet, and his men's grey threads fell in behind it like soldiers behind a banner.",
  lengshuang:
    "Queen Leng Shuang, written as Qin Haoran's destined consort, looked at her own wrist and found a colour that was not in the prophecy: violet, like the glacier sky the minute before the first star.",
  duguxue:
    "Dugu Xue said all ninety-nine names aloud on the day her nameless sword was finished, plain steel still warm from Yan Ming's quench. For nineteen years her red thread had been wound round a sword hilt, with a knot running from it to a war-god she never chose. The knot was gone, and the thread was violet, plain as unmarked steel.",
  yanming:
    "Yan Ming sat under Cloudpeak's new bell with a jug of ale, the bell that had rung nine times that day and not cracked; the Script had meant her father's to ring once while it melted. The black wound into the gold of Duan Lie's halberd was gone from her thread. It glowed violet, steady as banked coals.",
  tieshan:
    "Tie Shan sat on the rampart of the Grand Mountain Gate with the arrow Heaven had aimed at his heart at Ashfall across his knees, and said that the old soldier's feeling on the back of his neck, which he had carried for thirty years, was gone. So was the black the Script had given Uncle Shan. His thread ran violet, the colour of a man who has chosen his wall.",
  fengling:
    "War-Queen Feng Ling, written as Duan Lie's destined consort, sewed a thirteenth banner by lamplight, refusing all help, with your sigil beside hers and a drop of her own blood in her name. It was crooked, and it was hers. Her thread, as she sewed, turned violet, tied to no god and no page.",
  meiying:
    "Mei Ying buried her eight stolen tails on the Herb Terrace with her clan's names, and sat on the wall as she was: one tail, one scar, no glamour left to drop. The red the Script had tied to Ye Xuan was simply finished, the way a lie finishes when no one is left to tell it to. Her thread was violet, deep as fox-fire.",
  shuyao:
    "Shu Yao came to your door near midnight without her veil, its ashes in the hall below and the unsent letter gone from her hands at last, and asked what colour she was now. The red that had hung from her veil, waiting for a hand, was gone. Her thread was violet, clear as lantern light through dark paper.",
  yanluo:
    "Yan Luo sharpened his new blade on the cliff above Cloudpeak by lamplight, counting aloud, and stopped at three hundred to ask what you saw at his neck. The black was gone, the way a sentence is gone when the court that passed it no longer has a say. What ran from him was violet, plain and straight as a rule.",
  yemo:
    "Empress Ye Mo, written as the tyrant Ye Xuan overthrows, found you on the obsidian balcony after the rite beneath the cages and told you that you had the face of a man reading. Her black thread ran violet, dark as black orchid and twice as proud: no knot, no chain, no cage.",
  shenyi:
    "Shen Yi resigned from the Tribunal, gave away its ledger and stood on the cloud-steps at dawn with a sword that bore no master's name, and asked, by the rites, one question. The black thread wound for six years round her sword hand let go. Her thread was violet, and her sword hand was bare at last.",
  qingmo:
    "Qing Mo opened the Annals at her own entry, ‘Of the hereditary line. No personal history of note’, with ‘Disputed’ beside it in your hand. She had drafted it nine times and every draft had read like a correction order; she drew a single line through the old words instead. Her copyist's grey had become a colour no ink of the Tribunal ever held: violet.",
  lingxiao:
    "Ling Xiao sat on the hill above New Riverbend, where you had read four hundred names together, and asked while its bell rang the hours badly what colour his thread was. The black debt written to Heaven, owed in his own blood, was gone. It ran violet from root to end, and was tied to no one.",
  moqing:
    "Mo Qing poured the midnight blend and poured yours first, on purpose, and asked what colour he had been the night he came to your gate. Gold, thin, tied to Jiang Wuya like a messenger's ribbon: Heaven's herald. Now it was violet, the colour of the nameless star he had climbed a mountain to follow.",
  huaqing:
    "Empress Hua Qing kept the cup with the thumbprint after the rite and asked you to tell her exactly what you saw. The thread that had run from her crown all the way down the Verdict Stair to a boy was gone. Hers was violet, the colour of the lotus smoke still drifting among the dragon pillars: nobody's page.",
  xinglan:
    "Saintess Xing Lan, Heaven's own Daughter of Destiny and the prize of every era, struck ‘alone’ out of her star catalogue, closed her eyes, and tried to read ahead into her own next page, as she had every night of her life. She could not. Her golden chain was violet, the one colour that had never appeared in any of Heaven's drafts.",
  chiyue:
    "Matriarch Chi Yue, written as the old witch at the top of the stair whom Heaven's final hero slays, sat on the lip of the wound with her legs over thirty thousand years of nothing and two goblets of wine gone into it, and asked what you were staring at. Her thread, the oldest black in the world, dyed through, was violet, bright against the scarlet wound, and held by no one's hand.",
};
