// Companion endings for the epilogue (see types/consequence.ts).
// One entry per companion, five tiers each (see game/consequences.ts endingTier):
//   devoted  = all bond scenes done or wed: the culmination, true to her elevation rank;
//   bonded   = affection ≥ 60;  friend = recruited;
//   strained = hurt and never mended: bittersweet, always with a door left open;
//   absent   = never joined you: where her life went without you.
// Written to read true under all three world endings: they speak of "the Scribe's ink running
// dry" (which happens on every path) and never of what became of the Pen.
import type { CompanionEnding } from "../../types/consequence";

const e = (
  companionId: string,
  devoted: string,
  bonded: string,
  friend: string,
  strained: string,
  absent: string
): CompanionEnding => ({ companionId, endings: { devoted, bonded, friend, strained, absent } });

export const COMPANION_ENDINGS: CompanionEnding[] = [
  // ---------------------------------------------------------------- Cloudpeak & Azure Mist
  e(
    "linyue",
    "Lin Yue never became anyone's ending. As your Dao Partner she runs the great sickroom of Cloudpeak, where her students learn on their first day that no patient is ever given up, whatever any thread says. She still takes your pulse far longer than any diagnosis needs, and on rainy nights there is always lotus-root broth for two. Her thread, the one that was black, is the only one you never look at any more: you already know how it ends.",
    "Lin Yue grew into the finest healer of the Nine Provinces and opened a house of medicine at the foot of Cloudpeak that turns no one away. She never married; she says she is waiting for a pulse that quickens the way yours did, and smiles when she says it, so no one knows if she is joking. Every new moon she sends you a pressed flower, and you have kept every one.",
    "Lin Yue went home to Azure Mist and became its healer, with Su Tang's teahouse next door and Fairy Yun Xi braiding her hair on feast days. She tells the story of the Senior Brother who stood in the lightning for her so often that the village children act it out with sticks. She lived. That was always the whole of your gift, and she has never wasted a day of it.",
    "Lin Yue left Cloudpeak with her bandages and her silence, and set up a clinic in a mountain town where no one knew your name. She sends nothing. But Su Tang visits her every spring and comes back with exactly one piece of news, delivered at your table with great ceremony: ‘She asked if you're eating. Then she said not to tell you she asked.’ The broth, Su Tang adds, is still on the stove.",
    "The lightning the Script wrote for Lin Yue still fell. But Fairy Yun Xi had watched the sky over the medicine hut for seven nights without saying why, and she was faster. Lin Yue lived, stayed the quiet girl who boiled the medicine, and slowly stopped flinching at falling beams. She never learned that a stranger on Cloudpeak once saw her black thread and wished it otherwise."
  ),
  e(
    "sutang",
    "Su Tang, Lady of the Teacup Court, rules the Inner Pavilion's gossip from a silk cushion and a teapot older than most sects. Forty-one teahouses became four hundred, and every servant the Script forgot to name listens for her, and therefore for you. She still prices everything in cups of tea except her love for you, which she says cannot be counted. ‘He's mine first,’ she tells every new concubine. ‘You didn't hear it from me.’",
    "Su Tang built the finest information network in the Nine Provinces out of teacups and laundry lines, and ran it from a cheerful teahouse beneath Cloudpeak. She married no one, flirted with everyone, and kept the table by the window reserved for you. Between you and her, she would have said yes if you'd asked. You didn't hear it from her.",
    "Su Tang went back to pouring tea, except that now the teahouse is hers, and so is half the gossip in Azure Mist. Lin Yue drinks there every morning; Ming Yue sings on the roof on festival nights. When travellers ask about the Sovereign of Cloudpeak, she tells them a different story every time and charges them a cup.",
    "Su Tang stopped talking about you, which for Su Tang is a scandal in itself. She runs a teahouse three provinces away and changes the subject whenever your name comes up. Yet every rumour about Cloudpeak that passes through her teahouse leaves a little kinder than it arrived, corrected in your favour by a maid nobody notices. She would deny it. You know a door left open when you see one.",
    "No one ever looked twice at the tea-terrace maid, which is exactly how Su Tang liked it. She spent her life listening, sold one secret too many to the wrong sect, and was clever enough to vanish before they came for her. The last anyone heard, she owns a ferry on the southern rivers and knows everything about everyone, and has never once given the same name twice."
  ),
  e(
    "waner",
    "Ye Wan'er, your Crimson Devotee, still kneels to peel your lychees before the whole court and still steals your cushions in private. She has staged the ruin of a dozen would-be heroes, three corrupt elders and one very bad poet, and calls you ‘Playwright’ in front of envoys who never understand why it makes her smile. She chose the floor at your feet, she says, because it is the best seat in the house. She still leaves a Jade Snow Lotus on a certain sword rack every winter, and still denies it.",
    "Ye Wan'er never knelt to anyone, but she never left either. She runs the Shadow Hall's theatre of lies with Xie Wuyou and spends her evenings provoking Su Qingxue into duels she loses on purpose. Whenever the court gathers she takes the front row of whatever you are doing, fan open, delighted. ‘The play's not over, my saint. I've no intention of missing the last act~’",
    "Ye Wan'er drifted from your court to a pleasure-house of her own in the capital, where every secret in the Nine Provinces is performed sooner or later. She still sends you reviews of your conduct in the margins of her letters, mostly scathing, occasionally ‘adequate’. Once a month she and Gu Qingcheng drink a toast to the only man who ever saw through them both.",
    "Ye Wan'er walked out in the middle of an act, which she has never done in her life. She performs now in the courts of minor sects, wicked, brilliant and bored. But every season a ticket arrives at Cloudpeak in her hand: front row, for a play that hasn't been written yet. The seat beside it is always empty, and always reserved.",
    "The Script wrote Ye Wan'er as a seductress who dies on a hero's sword, and she found the role so dull she rewrote it herself. She spent her life wearing masks for men who never saw past them, and toppled a dozen of them for sport. She became a legend of the Crimson Moon pleasure-houses: the enchantress who was never caught. Sometimes, over wine, she admits she wishes someone had."
  ),
  e(
    "qingxue",
    "Su Qingxue walks beside you as your Dao Partner: two swords, one path. Azure Peak, rebuilt on better principles, offered her the Saintess's title again; she declined, and teaches there every spring anyway, the forms you refined together at dawn. She still numbers her points when you argue and calls you {name} now as if it were the most natural word in the world. Ye Wan'er still leaves lotuses on her windowsill, and she keeps every one.",
    "Su Qingxue became the sword the righteous sects send for when they no longer trust their own elders. She founded a small hall where she teaches that a red thread is only a suggestion. She never took a partner. Every year she climbs Cloudpeak for a single dawn duel with you, and every year she says, very formally, that she will win next time.",
    "Su Qingxue returned to Azure Peak and spent twenty years dismantling its worst habits from within, one stubborn reform at a time. She speaks of you as ‘Sect Master {surname}, who answered my questions directly’, which from her is high praise. Every winter she and Bai Ruoxi spar in silence and call it friendship.",
    "Su Qingxue left with three points unsaid and frost on her sword. She guards border villages now that no sect bothers with. Once a year a letter arrives in her clipped hand: ‘First: I am well. Second: I am still angry. Third…’ and then nothing. The space has been blank for years, and she has never once crossed it out.",
    "The Script wrote Su Qingxue as Lin Feng's first love, and no one was there to tell her who had given it permission. She worked it out for herself in the end, and walked away from the boy and the story both. She became Azure Peak's most feared Grand Elder, the one who answers every question directly and allows no talk of fate in her hall."
  ),
  e(
    "luchen",
    "Lu Chen, your Sworn Brother, became the Sword of Cloudpeak, the man every young swordsman in the Nine Provinces wants to be. He still calls you ‘Big Brother’ in front of emperors and challenges you to dawn duels he always loses. At his master's grave he tells how Heaven wanted him to betray you, and the story gets more dramatic every year. He practises.",
    "Lu Chen founded a sword hall for orphans and stray boys and runs it on oaths, loud speeches and clear spring wine. He named the first practice hall after you without asking, and refuses to change it. ‘Master always said honour your brothers,’ he explains. ‘I've only got one I'd name a building after!’",
    "Lu Chen became a sword-errant of the old kind, righting wrongs and making speeches nobody asked for. Every few years he turns up at Cloudpeak with a new scar and the same grin, and tries to drink Han Feng under the table. He still believes in heroes. He has simply decided that some of them wear villains' faces.",
    "Lu Chen left formally, with a full bow, and has been formal ever since: his letters are addressed to ‘Sect Master {surname}’ and signed with his whole name. But every one describes a new technique he wants you to see, and every one ends: ‘Master always said a door between brothers is never locked.’ You know exactly which door he means.",
    "The Script wrote Lu Chen as the loyal brother who turns on the villain at the climax. With no villain on Cloudpeak to betray, he never learned what the role would have cost him. He became an earnest, honest swordsman of the Azure Cloud Sect, loved by his juniors and overlooked by his elders. Han Feng drinks with him sometimes, and thinks he deserved a bigger story."
  ),
  e(
    "hanfeng",
    "Han Feng, Blood Marshal of Cloudpeak, breaks in its recruits with a wine gourd at his hip and thirty-one names carved into it. He calls you ‘Commander’ on the training ground and ‘kid’ in private, and no one else alive would dare either. Lu Chen became the son he never had, and Shen Lian still insults his liver. Every year at Black Reed Pass he pours a cup for his dead men and one for you, and says the same thing: ‘Point me at the next one. Heh.’",
    "Han Feng retired, loudly and often, and never managed it. He trains Cloudpeak's body-tempering disciples with insults and beast ribs on a spear, and drinks with you on the gate steps when the moon is full. ‘Good kid,’ he tells strangers. ‘Better commander than the one I had. Don't tell him I said so. Heh.’",
    "Han Feng took his gourd back to the road and became a legend of the border taverns, the old guard who drinks thirty-one cups a night and never gets drunk enough to forget. Every few years he passes through Cloudpeak to see Lu Chen and steal your wine. ‘Not bad, kid,’ he says, and leaves before anyone can thank him.",
    "Han Feng left without a word, the way a soldier leaves a commander he no longer trusts, and guards northern caravans now. Last winter a drunk in a border tavern called the Sovereign of Cloudpeak a jumped-up lucky prince. Han Feng broke his nose, paid for the table and sat back down. ‘Only I get to say that,’ he told the room. ‘Heh.’ Word travels. He knew it would.",
    "Han Feng never found a commander worth saluting. He drank through twenty more years of border taverns, counting nothing, and taught a few lucky farm boys to hold a line. When the lucky prince who got his men killed finally fell from grace with no help from Heaven, Han Feng was in the crowd. He poured one cup on the ground and walked away lighter."
  ),
  e(
    "yunxi",
    "Fairy Yun Xi, your Dao Partner, still keeps the mists of Azure Mist, but no longer alone. She lets herself be guarded now and then, and lets herself want, which she says took a hundred and twenty years to learn and was worth every year. On still mornings she sits beside you at the water's edge cracking lotus seeds, and when you ask what she wants, she always has an answer.",
    "Fairy Yun Xi returned to her mists, but they were never quite so still again; she visits Cloudpeak more often than any sovereign should, always with a polite excuse. She has stopped pretending to be cold. Asked whether she regrets the century she guarded alone, she says only, ‘Not since someone asked what I wanted.’",
    "Fairy Yun Xi guarded Azure Mist for another century, as she had the one before, and the valley flourished under her care. She speaks of you with gentle irony, as the young master who talked like someone older than she was. Lin Yue visits every new moon, and the two of them laugh about you, fondly.",
    "Fairy Yun Xi withdrew into her mists, and for many years frost lingered on her terrace well into spring. But she never closed the valley to you. Every autumn a basket of lotus seeds, roasted in the shell, arrives at Cloudpeak with one line in her hand: ‘The water is very still this year.’ It is an invitation, and she has the patience to wait until you read it.",
    "The Script wrote Yun Xi as one of Lin Feng's destined loves, and she spent years refusing a boy she had raised, in quiet, growing horror. Without you, no one ever told her she was not imagining the pull. She endured it alone and outlasted it, the way she outlasts everything. She guards Azure Mist still, serene and weary, and has never once been asked what she wants."
  ),

  // ---------------------------------------------------------------- Crimson Gorge & early sect
  e(
    "shenlian",
    "Shen Lian, Consort of the Nine Tripods, rules the Alchemy Hall and its dual cauldron with a sharp tongue and an unlocked door. Three academies now teach her forbidden elixirs under her own name, and her students are not permitted to blush. She still calls you ‘little Sovereign’ before the whole court and prescribes ‘close supervision’ after every breakthrough. Nobody has thought her shameful in years; she made sure of it.",
    "Shen Lian took her name back from the Sanctuary that expelled her and published every one of her burned notes. She teaches at Cloudpeak, flirts with everyone, and keeps a furnace banked for you on cold nights. ‘Strictly medicinal,’ she says, and no one has believed her in years.",
    "Shen Lian opened an apothecary in the Jade Metropolis that sells hangover cures to princes and forbidden elixirs to anyone with good references. She and Gu Wen finally laugh about the trial, over too much wine. She sends you her best pills and her worst insults every season, which is how she says she misses you.",
    "Shen Lian left Cloudpeak with her cauldron and her pride, and banked her furnace in a valley where no one could call her shameful. For years she did not write. Then a small jar arrived, labelled in her sharp hand: ‘For the patient's heart. Take as needed. Consult your physician.’ The physician's address was written underneath.",
    "Without you, Shen Lian never won back the cauldron Heaven gave away. She lived out her exile in a border town, curing rich men's ailments and their sons' embarrassments, and teaching one maddening herb-spirit disciple in secret. She never stopped being brilliant; she only stopped being proud of it. Long after, when the Sanctuary's golden boy fell out of luck, her notes surfaced again with her name on them at last."
  ),
  e(
    "ruoxi",
    "Bai Ruoxi, your Dao Partner, still counts things: duels won, losses learned from, mornings beside you. Unbowed Frost is taught across the north now, and page nine is still the page she will not let anyone read in front of her. She still does not give compliments. Once a year she gives you one, and it lands like a blow, and you keep it until the next.",
    "Bai Ruoxi returned to Frostveil, reclaimed her clan's hall and rebuilt it around her own art rather than her grandmother's. She never married. A single standing invitation hangs on her wall for you: ‘Rematch. Any day. Any year.’ She keeps a tally of your duels and will not say who leads.",
    "Bai Ruoxi became the most feared duellist of the north, and the fairest. Qin Shuang still sends her challenge letters, and she still answers every one. When anyone mentions Cloudpeak she says, ‘Strong,’ which from her is an entire speech.",
    "Bai Ruoxi left without a duel, which you know is worse than leaving with one. Years later you met her by chance on a northern pass, in snow to the knee. She looked at you until the snow had settled on both your shoulders, then drew a line in the snow between you with her glaive. ‘Not today,’ she said, and walked on. She did not rub the line out.",
    "Bai Ruoxi spent years chasing the art her clan gave away, and the swordsman who carried it. Luck always turned his way at the last moment, so she stopped fighting the luck and fought the moment: she struck a breath early, and beat him with what came after, then turned her back on the clan that sold her out. She teaches now in a cold northern hall, and lesson one is the same: lose to someone stronger, learn, do not stop."
  ),
  e(
    "mingyue",
    "Ming Yue, Songstress of the Inner Court, plays for you on most nights from the Inner Pavilion roof, for Liu Qing on the others, and on festival nights for both at once. She has room in her heart for two melodies, and at last the courage to play them aloud. Her pipa can still stop a heart, but mostly she uses it now to keep yours steady. ‘A low C, darling,’ she says. ‘Perfectly in tune.’",
    "Ming Yue and Liu Qing opened a pavilion of their own on the Jade Metropolis waterfront, where music and secrets are sold in equal measure. She still sings at Cloudpeak whenever you call, and sometimes when you don't. She says you made her brave enough to send the songs; she still writes you one every year.",
    "Ming Yue went back to the rooftops of the Crimson Gorge and, at last, back to Liu Qing. Their songs are sung on every pleasure-boat in the south. One of them has a single true note in the middle of a sour verse; when boatmen ask who it is about, she only smiles and plays it again.",
    "Ming Yue left with her pipa and her silence, and the songs she sings in the south are sad ones. But every year a scroll of music reaches Cloudpeak, unsigned, in a key only the two of you know. The last bar is always left blank, for someone else to finish.",
    "No charm Ming Yue ever heard rang true enough to trust. She sang at the Gorge's springs for many more years and wrote song after song for Liu Qing, and never sent one. Then, in the quiet years, someone stole the box of unsent songs and delivered every one: Su Tang, of course. Ming Yue has been furious and happy ever since."
  ),
  e(
    "huaqian",
    "Hua Qian, your Sworn Blade, is still trying to kill you; somewhere past attempt nine thousand she stopped counting aloud. The guild that owned her is ash, and Cloudpeak's shadows are hers to keep. She sleeps at the foot of your bed with a knife under the pillow, and nobody who means you harm has ever reached the door. ‘Nobody owns me,’ she still says. ‘Chose you anyway.’",
    "Hua Qian went off the books and stayed off them, a ghost on Cloudpeak's rooftops. Every few nights she climbs through your window, and every few nights she is gone before dawn. She never says where she goes. She always comes back.",
    "Hua Qian burned her contract and her guild and vanished south. Some say she takes contracts only on the guilty; some say she keeps a herb shop. Xie Wuyou still receives coded letters from her that he will decode for no one, and each one ends in the same cipher: your name.",
    "Hua Qian left the way she came, through the window, without a word. Months later you woke to a knife in your bedpost with a plum blossom tied to the hilt. Not an attempt. Not a warning. An invitation, in the only language she trusts.",
    "The Blood-Lotus Pavilion sent Hua Qian to kill a man she never met, and when that contract fell through it sent her on the next, and the next. She learned the antidote one ingredient at a time, from the guild's own ledgers, and on the night she had the last of it she burned the Pavilion herself and walked out of the fire free. She lives quietly somewhere now. She counts sunrises instead of attempts."
  ),
  e(
    "xiewuyou",
    "Xie Wuyou, your Sworn Brother, keeps the Ledger of Fortunate Men in his finest hand, its last column closed and plays blind Go with Mo Qing, cheating without ever being caught. He has been proven right about nearly everything and still smiles at the worst moments. In your presence, alone among all men, he sits with his back to the door. He calls it his greatest triumph.",
    "Xie Wuyou became the master strategist of the Shadow Hall, whose schemes are so elegant his enemies applaud them. His invented quotations from the Annals of Ash are now cited as genuine. One reads: ‘A lord who listens to a madman is either a fool or a sovereign.’ He never says which you are. He smiles.",
    "Xie Wuyou returned to the court that disgraced him, as an adviser nobody dares dismiss, and spent a decade watching old enemies discover they had been the scheme. Every month he sends you a weiqi problem. You have never failed to solve one, and he considers it the purest friendship of his life.",
    "Xie Wuyou retired, very politely, to a small house with a weiqi board, and stopped calling you ‘my lord’. But every season a courier brings you a half-played position, your colour to move. He has left one liberty open. A strategist does not leave openings by accident.",
    "Xie Wuyou spent his life being called mad for a truth no one wanted to hear. With no lord to agree with him, he wrote it all into an archive no one read and played Go against himself for decades. Then Qing Mo, cataloguing a forbidden archive, found his notes and cited them in the Annals, and the scholars called them prophecy. He finds this very funny, and very late."
  ),
  e(
    "chilian",
    "Demoness Chi Lian, Concubine of her own choosing, holds court at the steaming springs of the Gorge and at your side, and makes very clear which of you is doing the other a favour. The flame she pressed into your palm still burns there. She and her grandmother speak now, warily, through the steam. ‘I chose you, boy,’ she says to anyone who asks. ‘That means I won.’",
    "Chi Lian rules the Crimson Gorge as imperiously as ever and keeps one spring warm that no one but you may enter. She calls you ‘boy’ to the faces of emperors and visits Cloudpeak whenever she is bored, which is often. She has never admitted she loves you. She still swears she has never once looked away first, and you have stopped correcting her.",
    "Chi Lian went back to her steam and her throne and her bored, beautiful games, though she plays them with a little more mercy now. Ming Yue still sings at her springs for pearls. When envoys ask about the Sovereign of Cloudpeak, she smiles slowly. ‘The boy? He's tolerable.’",
    "Chi Lian closed her springs to you, and she does nothing by halves. But every year at the blood moon, the steam over the Gorge rises in a single character, tall enough to see from Cloudpeak's summit. It is your name. She has never explained it, and no one has dared to ask.",
    "The Script fated a charming wanderer to tame the demoness of the Gorge. She ate his peach-blossom luck for breakfast and went back to her long boredom. No one she met was worth choosing. But in the long quiet afterwards she finally answered the voice in the steam, and her grandmother, it turned out, had been waiting."
  ),

  // ---------------------------------------------------------------- Jade Metropolis
  e(
    "qingcheng",
    "Gu Qingcheng is your Dao Partner, not a concubine, and the contract on her wall says so in its first line; the clause about who may touch you is still non-negotiable. She runs the Phoenix Pavilion's networks from your study, teaches Su Tang to price a secret, and drinks with Ye Wan'er on the last day of every month. She keeps the receipts for everything. The longest ledger she owns records every time you made her laugh.",
    "Gu Qingcheng owns a quarter of the Jade Metropolis and all of its secrets, and sends you a quarterly report bound in red silk that is half intelligence and half love letter. She keeps a page for you in her ledgers. It is the only one marked ‘Paid in full’.",
    "Gu Qingcheng became the most dangerous woman in the Jade Metropolis, and the most courteous. Even the Empress of the Upper Heavens writes to her now, in carefully worded letters that are very nearly apologies. She remembers you as the only client who ever made her a counter-offer she didn't see coming.",
    "Gu Qingcheng closed your account with one precise stroke and no longer does business with you. But somewhere in her red-silk ledgers there is a page with your name on it, and it has never been crossed out. Every year she adds one line: ‘Interest waived.’ She is waiting for you to settle it in person.",
    "Gu Qingcheng walked out of the Upper Court with its cipher ledgers and spent her life selling secrets in the Jade Metropolis, never trusting anyone with her own. She laid the last of them before the Empress once, bought an evening's alliance with it, and went home before the lanterns were cold. She is rich, feared and alone, and she tells herself it was a good negotiation."
  ),
  e(
    "zhaolinyu",
    "Zhao Linyu, your Imperial Concubine and keeper of the Golden Seal of the Inner Pavilion, runs the treasuries of Cloudpeak and the Golden Vault both, and prices nothing about you at all. She still clicks an abacus bead before she answers you, and still takes a commission on every lucky boy's ledger she closes. Bai Zhan still guards her door, and Princess Feng Zhi still taxes her. She pays slowly, in protest, and happily.",
    "Zhao Linyu built the Golden Vault into the greatest auction house in the Nine Provinces and sends you the first look at every lot. She keeps one ledger she shows no one. It has a single line, about you: ‘Priceless. Noted.’",
    "Zhao Linyu collected her father's debt, closed the book on Heaven's luck, and ran the Golden Vault for forty profitable years. Bai Zhan kept her alive through all of them. She remembers you as the only partner whose accounts always balanced.",
    "Zhao Linyu marked your account ‘suspended’, never ‘closed’. Every new year she sends Cloudpeak an itemised invoice of your faults, every line accurate. At the bottom, in red ink: ‘Outstanding balance may be settled in person.’",
    "The Script wrote Zhao Linyu as Fang Yi's patroness, and she read the bill and refused to pay it. She fought his impossible luck alone for years, lost a fortune, and kept fighting. When his luck finally ran out, she bought up his debts at a discount and framed the receipt. Bai Zhan says it is the happiest he has ever seen her."
  ),
  e(
    "liuqing",
    "Liu Qing, your Dao Partner, signed the charter in her own name and has never once called it a price. She still answers your questions with questions and still lists three things when she means one. Ming Yue sings for you both on the pavilion roof. ‘Shall we say I'm happy, my dear? Or content? Or simply home?’ All three. She means all three.",
    "Liu Qing kept the Jade Pavilion and her freedom, and gave you the hour after the last guest for the rest of her life. She and Ming Yue stopped pretending to be sisters long ago. She still sells secrets. Yours, she keeps.",
    "Liu Qing became the most expensive conversation in the Nine Provinces and finally stopped calling Ming Yue her sister. ‘Shall we say I had one honest patron?’ she tells new clients. ‘He let me sell his secrets on the very first day, and never once asked for a refund.’",
    "Liu Qing stopped selling your secrets, and stopped selling you anything at all. But in the Jade Pavilion a lantern still burns in the window after the last guest has gone, every night. Ming Yue says it is for you. Liu Qing says, ‘Shall we say it's for whoever comes?’ and hums.",
    "Liu Qing bought her freedom with other people's secrets and spent her life in the Jade Pavilion, holding the room. Without you, no one ever asked her for a secret told sober. But Ming Yue's songs found her at last, years late, and the two of them stopped calling each other sister. It was, she says, the best price she ever paid."
  ),
  e(
    "baizhan",
    "Bai Zhan, your Sworn Brother, rides at the head of every Cloudpeak convoy with his spear unbroken. He still nods before he speaks, and he still has not let Zhao Linyu pay for a single drink. He calls you ‘Brother’ and nothing else. Between the two of you, the road has never once been long.",
    "Bai Zhan guards the long roads between Cloudpeak and the Jade Metropolis, and no caravan under his banner has been lost in twenty years. When the road brings him past he stands with you at the gate, saying little. ‘Road's long,’ he says as he leaves. ‘Not that long.’",
    "Bai Zhan lived, which the Script never meant him to. He kept Zhao Linyu safe for forty more years and, one quiet winter, read the list he never could, with Yan Feiyan sitting beside him. The spear hangs above his bunk, whole. ‘Captain wouldn't let it break,’ he says, if asked. Nobody asks twice.",
    "Bai Zhan took his spear back to the road and never writes. But every caravan he guards stops for one night at the foot of Cloudpeak, and the captain sits by the fire facing the gate. He is waiting. He is patient. Road's long.",
    "The Script gave Bai Zhan a single scene, breaking his spear on Fang Yi's luck, and a quiet death a chapter later. The spear broke as written. But the quiet death came late, and then not at all, in the years when Heaven's scenes stopped arriving on time. He guards Zhao Linyu still, with a mended spear and fewer words than ever."
  ),
  e(
    "fengzhi",
    "Princess Feng Zhi, your Sworn Blade and Shadow Empress of the Jade Metropolis, rules the city's gold and sets your seal beside hers on every decree. She has outlived three conspiracies and arranged a fourth for her own entertainment. She uses the royal ‘We’ in public and, with you, only ever ‘I’. ‘It is decreed,’ she tells the court, smiling, ‘that the Sovereign is right,’ and no one is ever quite sure she is joking.",
    "Feng Zhi rules the Jade Metropolis, and her decrees now bear two seals: hers, and a small mark only you would recognise. She plays weiqi with you by letter, one move a day, and is winning. She claims she has always been winning.",
    "Princess Feng Zhi made the Jade Metropolis the richest fortress in the Nine Provinces and kept the one boast no other princess in the histories can make: nobody ever rescued her. Envoys from Cloudpeak are received at once and in person, an honour she grants no other court.",
    "Feng Zhi struck your name from her court in public, with great ceremony. Then, in private and with no ceremony at all, she sent you her jade seal with a note: ‘We did not decree this. I did. Return it in person.’ You still have it.",
    "The Script said Fang Yi would save Feng Zhi at the Lantern Festival and win her heart. She hired the assassins herself to see whom Heaven would send, watched the boy stumble through his lucky rescue, and declined his heart with royal courtesy. She ruled her golden fortress alone after that, magnificently, and never again let Heaven choose her guests."
  ),

  // ---------------------------------------------------------------- Bamboo Sanctuary
  e(
    "yaoling",
    "Yao Ling, your Dao Partner, still runs barefoot through the grove that grows in both your names, telling the lingzhi all about you. She calls you ‘Sunlight’ before the whole court, and the plants lean toward you as you pass. At dusk Xiu Yin plays the flute, and Yao Ling has finally worked out why her leaves rustle. ‘Mm-hm!’ she says when anyone asks if she is happy. ‘Nine leaves of happy.’",
    "Yao Ling tends Cloudpeak's healing gardens and keeps a sunny corner of the terrace for you. Nobody has dared to look at her like an ingredient since. She and Xiu Yin share a house now and argue cheerfully over whether arrays or herbs are more beautiful.",
    "Yao Ling went back to the Bamboo Sanctuary as a person, not an ingredient, and became its best-loved healer. Gu Wen still nags her about shoes. ‘Sunlight that didn't burn,’ she tells the seedlings when they ask about Cloudpeak. ‘Mm-hm. Very rare.’",
    "Yao Ling went home to the Sanctuary, and Cloudpeak's herbs sulked for a year. Then, one spring, a single lingzhi sprouted by your door, uninvited, its cap turned toward your window. She has never explained it. Lingzhi only grow where they mean to come back.",
    "The Script wrote Yao Ling a love story with Mu Qingyang that ends inside his cauldron. She came very close. But Xiu Yin drew an array no one else could see, Shen Lian kicked over a cauldron at exactly the right moment, and the herb spirit walked out of the Sanctuary barefoot and alive. She still doesn't like the smell of furnaces."
  ),
  e(
    "xiuyin",
    "Xiu Yin, of the Inner Court, left the Mist Pavilion for good, and her arrays guard Cloudpeak now. In every one of them your thread is no longer the blank line but the line every other connects to. She still trails off with ‘...mm’ and corrects herself mid-sentence. She plays the flute at dusk for you and for Yao Ling, and has stopped burning the pages with Yao Ling's name in the margins.",
    "Xiu Yin became the foremost formation master of the Nine Provinces, and still blushes when anyone says so. She sends you diagrams instead of letters, and you have learned to read them. The last one was a heart, technically, if you held it sideways. Efficient, she would say. Lovely, she meant.",
    "Xiu Yin cleared her teacher's name and came out of the Mist Pavilion slowly, a little further every year. She and Qing Mo exchange letters that are mostly diagrams, and she finally found a way to thank Gu Wen. Every array she draws marks one point in the margin, outside the pattern but in plain view: where someone once stood so she could see him.",
    "Xiu Yin went back into the Mist Pavilion and redrew her boundary. But one line in the array around the tower is left open, a gap only you would notice. She has redrawn the array four times since, and the gap is there every time.",
    "For many more years the only light in the Mist Pavilion was Xiu Yin's lamp, burning over arrays nobody saw. Her teacher's verdict stood until a small herb spirit began visiting the tower with soup and loud questions. Slowly, Yao Ling coaxed her out. She cleared her teacher's name at last, stammering, with her hand held tight."
  ),
  e(
    "guwen",
    "Gu Wen, your Sworn Brother and Physician of the Sworn Hall, still takes your pulse every morning without asking. ‘Steady, Brother,’ he says, and it always is. His folio is now the standard text of every field medic in the Nine Provinces. Every new year he and Shen Lian argue over the same bottle, laugh until their eyes are red, and blame the wine.",
    "Gu Wen runs Cloudpeak's infirmary with dry wit and exact dosages, and has never betrayed anyone, whatever the Script once claimed. He drinks bitter tea with you on the terrace in the evenings. ‘Hm,’ he says, which you have learned means content.",
    "Gu Wen went back to the field, healing soldiers on every border and refusing every emperor's poison. He made his peace with Shen Lian at last. He remembers you as the patient who followed instructions once, and still finds it remarkable.",
    "Gu Wen left with his folio and a frown, and has not written. But when spotted fever reached the villages below Cloudpeak, a physician arrived before your own healers did, treated every house and was gone by the time you rode down. The dosage cards were in his hand. The last one read: ‘For the Patient's people. Consultations resume on request.’",
    "The Script wrote Gu Wen's betrayal of his student, and he spent years feeling it coming without knowing why. When the moment arrived he simply refused, and no one ever knew to thank him. He lives quietly as a country physician, still carrying the old guilt over Shen Lian's trial. In the quiet years, Xuan Ji made the two of them share a bottle. It helped."
  ),
  e(
    "xuanji",
    "Matron Xuan Ji, your one allowed scandal, still pours tea before any serious conversation and still calls you ‘young man’ with heavy irony. She lives loudly now, as an old letter told her to, and scandalises the Bamboo Sanctuary at least twice a year. Xiu Yin and Yao Ling come to supper every week. Asked if she is happy, she says, ‘Mm. We'll see,’ and she has been seeing for a very long time.",
    "Xuan Ji still keeps the Sanctuary's springs, unhurried and amused, and has begun living a little louder. Every evening she brews a pot for two, exactly long enough. When you cannot come, she drinks the second cup herself and tells you about it later.",
    "Xuan Ji outlived a few more friends and grieved them properly, and then began to live loudly, as her husband's letter asked. She remembers you as the young man who listened, which she says is rarer than wisdom.",
    "Xuan Ji withdrew to her springs and her tea. Then one spring you met her by chance in a Sanctuary market. She bought you a cup at a stall, let it steep exactly long enough, and talked of nothing but the weather; not one word of the quarrel. At parting she said, ‘Mm. We'll see,’ which from her has never once meant no.",
    "Without you, Xuan Ji never found the courage to open her husband's last letter. She kept the springs, gave everything away as she always had, and buried another generation of friends. Then Xiu Yin, braver than anyone expected, opened it for her. ‘Live loudly,’ it said. She is trying."
  ),

  // ---------------------------------------------------------------- Frostveil
  e(
    "qinshuang",
    "Qin Shuang, your Dao Partner, has lost count of your duels and denies it. Equal blades, she says, and means it. She still kicks doors open, still shouts ‘Again!’, and still goes scarlet when you say her name quietly. The tally on the wall of your training hall is a mess of scratches and crossings-out, and every one she lost ‘doesn't count’.",
    "Qin Shuang became the Thunder Sabre of Frostveil, the loudest blade in the north, and duels you every year in a storm. She swears she will win the forty-third. She has won it four times and claims none of them counted.",
    "Qin Shuang beat her cousin, finally and fairly, and spent the rest of her life fighting anyone who would agree to it. Bai Ruoxi still trades duels with her, and Ying Xue still teases her. She remembers you as her rival, which from her is the highest praise there is.",
    "Qin Shuang stormed off with forty-two on her tally and swore never to set foot on Cloudpeak again. So the next winter Bai Ruoxi arrived instead, glaive drawn: ‘She says I am to fight you for her and report back.’ You fought. Ruoxi wrote three words to Frostveil: ‘Still strong. Come.’ Qin Shuang's reply was so loud the gate guards heard about it.",
    "Qin Shuang lost forty-one duels to her cousin before she understood none of them were fair. It took her years to learn how to beat a man the wind loved. But she did it, alone, out of sheer stubbornness, and the whole clan heard her count: ‘Forty-two.’"
  ),
  e(
    "yingxue",
    "Ying Xue, the Hound of Cloudpeak, still sniffs the air before she answers and still never says thank you. Half her oath is the Snow Queen's and half is yours, and she has brought you the heart of everything you ever pointed at. She sleeps by your brazier in her furs. ‘Wind's good, Big Cat,’ she says. It always is now.",
    "Ying Xue still tracks for the Snow Queen, but every season she walks the long way round through Cloudpeak, with something she killed and a skin of mulled wine. She never says why she came. She always stays the night.",
    "Ying Xue walked out of a fourth star-tomb that killed everyone else, then a fifth, and became a legend of the tundra. Whenever her path crosses Hua Qian's, the two of them share a brazier without a word. If anyone mentions Cloudpeak she sniffs the wind in that direction. ‘Big Cat,’ she says. ‘Only predator I ever liked.’",
    "Ying Xue went back to the snow. But every winter there are fresh tracks circling Cloudpeak's gate, the same set each year, never quite coming in. Hounds come back. They wait to be called.",
    "Ying Xue served the Snow Queen all her life, walking into tombs that killed everyone else. Without you she never went back to open the door she once sealed, but she outlived every tomb she entered. In time her Queen ordered her to retire, with a fur cloak and a cup of mulled wine. She refused, obviously."
  ),
  e(
    "yanfeiyan",
    "Yan Feiyan, Blood Marshal of Cloudpeak, commands from a full granary beneath a banner stitched with two thousand two hundred names. He still asks whether everyone has eaten before he eats, and still calls you ‘Brother’ in a parade-ground voice that cracks only for you. ‘How many?’ he asks after every campaign. Fewer, every year.",
    "Yan Feiyan settled his veterans on the rich land below Cloudpeak, and they farm it with military precision. Bai Zhan finally read his brother's name on the list, and the two of them drank together. Every harvest Yan Feiyan brings you the first sack of rice himself.",
    "Yan Feiyan kept his legion fed and never rebelled against anyone, which disappointed the Script enormously. Each year he reads the names of his dead aloud at the granary door, and tells the recruits about the lord who once asked him how many, and then listened.",
    "Yan Feiyan took his men north and sends you formal reports, ‘My Lord’, every one. But every report ends the same way: ‘Granary full. Men fed. One seat at mess kept empty.’ He keeps it for you.",
    "The Script needed a rebel general for its hero to defeat, and very nearly made one of Yan Feiyan. His legion came within a week of starving. Then the Snow Queen, who had let them camp on her border and never said why, finally told him: she remembered being hungry. The legion farms in Frostveil now, and he counts sacks instead of men."
  ),
  e(
    "lengshuang",
    "Queen Leng Shuang, your Dao Partner, rules two thrones through one winter and sits by the hearth of the Frozen Citadel with her gauntlets off. She says ‘We’ to her court and ‘I’ only to you. She still begins ‘Kneel…’ at you and stops, and her court has learned not to notice her smile. The prophecy said she would yield. She chose. That is all.",
    "Leng Shuang rules Frostveil, and for the first time in its history its Queen visits a foreign court every winter: Cloudpeak's. She sits by your hearth with her gauntlets on, her chair a little nearer the fire each winter. ‘This is not a state visit,’ she says. ‘That is all.’",
    "The Snow Queen ruled Frostveil for a century, coldly and justly, and kept her border with Feng Ling in a state of eternal, insulting correspondence. Her court's register of equals holds a single foreign name. Her ministers have learned not to read it aloud.",
    "Leng Shuang closed her court to Cloudpeak's envoys. But once a year a single gauntlet arrives, the pair to one she kept. Ying Xue, who delivers it, says only: ‘She wants the other one back. In person.’",
    "The prophecy said Leng Shuang would yield to a wandering swordsman. Qin Haoran came to her court with the wind at his back, and she froze him out in a single sentence. She never yielded to anyone. She ruled Frostveil for a long, cold century, and sometimes wished someone had warmed her fingertips."
  ),

  // ---------------------------------------------------------------- Ashen Wastes
  e(
    "duguxue",
    "Dugu Xue, Heaven's Enemy, carries a plain steel blade with no inscription and has never let anyone call her your blade. She is the woman who decided to fight beside you, and she has fought beside you in every battle since. The hundredth stone in the Dugu Tomb is still blank. ‘Much later,’ she says, and laughs instead of flinching.",
    "Dugu Xue roams the Ashen Wastes in search of a duel worth having, and comes home to Cloudpeak whenever she can't find one. You always give her one. Yan Ming always scolds her for the broken blade afterwards.",
    "Dugu Xue cut the page Heaven wrote for her in half and went back to the Wastes. ‘He never held back,’ she says of you, as if it were a love poem. Tie Shan still cooks her stew after every failed attempt on his shield.",
    "Dugu Xue left without a duel. Months later a plain steel blade arrived at Cloudpeak, no inscription, edge perfect; Yan Ming said it had been forged to your hand. It was Dugu Xue's way of saying: draw it, and come and find me.",
    "Heaven wrote Dugu Xue as a sword-wife for the war-god Duan Lie. She cut that page herself, the hard way, with a sword and no manners. She roams the Wastes still, starved for a true duel and laughing at every wound. Yan Ming still mends her blades."
  ),
  e(
    "yanming",
    "Yan Ming, Mistress of the Inner Forge, runs Cloudpeak's Celestial Artifact Forge, and the bell she cast there rings over the mountain every dawn; it has never cracked. She never made the halberd of her dreams; she made a hundred blades for your court instead, and a ring for your finger she swears she hammered out in one night. These days she only says your name softly when she's scared, and she hasn't been scared in years.",
    "Yan Ming went back to her furnaces with a new bell and an open door. She forges your court's blades and refuses payment, and you come to work the bellows whenever she asks. She always asks.",
    "Yan Ming lived, and never forged the halberd the Script needed. She still makes half the province's sabres, still refuses Feng Ling a second crown, and secretly reads every chronicle Qing Mo writes. The bell over her furnace rings every morning now. When apprentices ask what for, she laughs: ‘Because someone gave me a reason. Pump!’",
    "Yan Ming banked her forge against you, and that is a long cooling for a smith. Dugu Xue says she writes to you most nights and feeds every letter to the furnace before the ink is dry. Once Dugu fished one out on the point of her sword and brought it to Cloudpeak, half burned. Only the last line survived: ‘…a crack's not the end of a blade, if the smith's honest. Come back and be honest.’",
    "Yan Ming dreamed of the halberd every night for a year, and woke each time with her hands already reaching for the tongs. So she forged it, exactly as dreamed, and folded one flaw into the heart of the steel that only a smith would know to look for. It shattered on the war-god's first swing. She forges ploughshares now, mostly. She laughs more."
  ),
  e(
    "tieshan",
    "Tie Shan, your Sworn Brother, keeps the Quiet Watch on Cloudpeak's walls every night before dawn, where nothing ever happens. That's the point. He makes stew for twenty, calls you ‘little brother’ in front of emperors, and still argues with Yan Feiyan about who ate more at Grey Ford. ‘You came,’ he says, when anyone asks why he stayed. ‘That's the whole of it.’",
    "Tie Shan guards Cloudpeak's gate, and his stew is the most famous dish in the sect. He never says much. He knocks twice on your shoulder as you pass, and it means everything it needs to.",
    "Tie Shan did not die shielding the war-god, which ruined the Script's chapter entirely. He went home to the forge town he once held a wall for, and they built him a house beside the gate. He remembers you as the one who came.",
    "Tie Shan went back to his wall and his silence, and does not write. But Yan Feiyan visits him every autumn and reports the same exchange each year. ‘Eating?’ Tie Shan asks. ‘Who?’ ‘You know who.’ Then he makes stew for twenty, keeps one bowl back, and pretends nobody saw.",
    "Heaven wrote the day Tie Shan dies shielding the war-god, and the day came. He raised his shield as he always had, and the blow that should have finished him met a second shield beside his: Yan Feiyan's, who had no orders to be there and came anyway. He lived, with a scar and a limp, and went home to cook for twenty."
  ),
  e(
    "fengling",
    "War-Queen Feng Ling, your Sworn Blade, swore thirteen banners to your war, and the thirteenth is still crooked. She marches beside you as an equal, by treaty, and has used her one allowed beheading exactly once, on a man who called her your vassal. She still laughs from the belly. Every year on your treaty's anniversary she courts you all over again like a siege: openly, with drums.",
    "Feng Ling rules the Ashen Wastes under twelve banners, and her thirteenth flies over Cloudpeak beside yours. She arrives with drums and leaves with your wine. Leng Shuang still receives her insults, and still keeps every letter.",
    "Feng Ling never surrendered to the war-god, nor to anyone else. She remembers you as the only man who could out-cheat her, and every few years she sends you a captured banner, just to remind you.",
    "Feng Ling broke the treaty with you, loudly, with drums. But she never lowered the thirteenth banner. It still flies over her tent, crooked, your sigil beside hers. ‘Treaties can be renegotiated,’ she tells her generals. ‘In person.’",
    "Heaven scheduled Feng Ling's surrender to the war-god Duan Lie. She missed the appointment. She fought her way across the Ashen Wastes alone and grew old as a legend, wearing the war-crown Yan Ming forged. She and the Snow Queen still trade insults, and both keep every letter."
  ),

  // ---------------------------------------------------------------- Velvet Abyss
  e(
    "meiying",
    "Mei Ying, First Fox of the Inner Court, stole the ceremony of her own elevation and has been stealing your earrings ever since. With you she wears one tail, silver-violet and a little ragged; for everyone else, nine. She lights a fox-fire lantern at Shu Yao's door every night and denies it every morning. She still calls you ‘darling liar’, which means she has stopped lying to you.",
    "Mei Ying runs the most entertaining intrigues in the Velvet Abyss and visits Cloudpeak whenever she has stolen something good. Sometimes she shows you the real tail. She has never shown anyone else.",
    "Mei Ying went back to Ye Mo's court and stole more lovers, more earrings and, once, the throne for an entire afternoon. ‘The only mark I never fooled,’ she sighs over wine, ‘and I liked it, darling, which is the real scandal.’ The lantern at Shu Yao's door is still lit.",
    "Mei Ying vanished in a cloud of illusions. But every few months something of yours goes missing, a hairpin, a ring, a seal, and turns up a week later wherever you least expect it, wrapped in a ribbon. She is still stealing from you, which means she is still coming back.",
    "Mei Ying fooled emperors, saints and Empress Ye Mo, and never met anyone who could see through her. Without you she wore nine tails for another long age, and only Shu Yao ever saw the one that was real. That turned out, in the end, to be enough."
  ),
  e(
    "shuyao",
    "Shu Yao, your Dao Partner, finished her wedding on her own terms and walks beside you now, slowly, because ghosts drift. Cloudpeak's soul-lanterns burn steady and silver. She still says ‘this one’ and ‘if it please you’, and her jokes are so dry the court notices them a day later. Mei Ying keeps a lantern at her door, and Shu Yao has stopped pretending not to see it.",
    "Shu Yao keeps the soul-lanterns of the Velvet Abyss and of Cloudpeak both, and speaks the names of the forgotten dead aloud each evening. She has stopped waiting for anyone. When she wishes to, she walks to you, and stays.",
    "Shu Yao burned her wedding veil and stopped waiting. She trades the names of the forgotten dead with Qing Mo and lets Mei Ying tease her without mercy. Among the names she speaks each evening is one that belongs to no one dead. ‘He did not come to save this one,’ she says, if asked, ‘and came anyway.’",
    "Shu Yao closed the shutter of her soul-lantern, and the lanterns of her hall went dark for a season. But one lantern on Cloudpeak never went out: the one she lit by your gate the day she arrived. It still burns silver, without oil. She knows. She is waiting to see if you do.",
    "Shu Yao waited four hundred years for a groom who chose his destiny over her, and she might have waited four hundred more. But a fox kept leaving lanterns at her door, night after night, and one night Shu Yao opened it. The veil burned. She has stopped waiting."
  ),
  e(
    "yanluo",
    "Yan Luo, headsman of the Abyss and Blood Marshal of Cloudpeak's red-lined banner, read the charges at the edge of the sky, as he asked to, and procedure was followed. His ledger has a new section now: the spared. It is longer than the other. Once a year he drinks one cup of blood-wine with you and laughs once, and everyone in the hall is unnerved.",
    "Yan Luo serves as Cloudpeak's judge, and his verdicts are feared for their fairness. He and Xie Wuyou still drink, at length, to the people who disgraced them. He calls you ‘Brother’ rarely, and always with complete judicial seriousness.",
    "Yan Luo laid down his axe and became the Velvet Abyss's high judge, where every sentence is now read twice. Tie Shan still calls him ‘the butcher’, with respect. His court cites one precedent above all others: an accused who once pleaded honestly. He does not say whom.",
    "Yan Luo closed his ledger on you without writing a sentence, which is not how he does things. Every year he sends you the same page, the charge written and the verdict blank. ‘Procedure,’ the note says, ‘requires the accused to appear.’",
    "Heaven wrote Yan Luo as the lackey a hero beheads on the palace steps. He climbed those steps and found the hero's blade slower than the Script had promised, slow enough for him to speak. He spoke, and walked away with his head. He has spent the years since drafting very strongly worded charges against Heaven, for the record."
  ),
  e(
    "yemo",
    "Empress Ye Mo, your Consort both ways, still rules the Velvet Abyss and has conferred on you a title of her own in return. She is never bored now. She says ‘I’ to you always, ‘We’ to her court, and sometimes, off guard, calls you ‘friend’, the most dangerous word she knows. Mei Ying still steals her earrings, and she has stopped asking for them back.",
    "Ye Mo returned to her obsidian throne, but it is only a chair now, as an old enemy once told her. Every year she leaves it to walk the Citadel stairs on your arm, slowly, because she wants to remember the day. She suspects she is happy. She is still getting used to it.",
    "Ye Mo survived the coup written as her ending and turned it into her greatest joke. She rules the Velvet Abyss with renewed interest, and whenever she is bored she sends a black orchid to the only opponent who ever surprised her.",
    "Ye Mo declared herself bored of you, publicly, and for once there was no orchid, no hint and no door left ajar. Twelve centuries of court have taught her how to end a thing cleanly. Mei Ying only laughs about it. The Empress, she says, never troubles to lock a door unless she is afraid she will open it.",
    "Ye Mo thanked you for the eclipse with a single black orchid and a closed door, and never came to Cloudpeak. She dealt with the Cardinal's leftover ministers alone, bored and magnificent, the way she deals with everything: by being crueller than her enemies expected. She rules still. Only Mei Ying and Shu Yao know she was lonely, and they make a point of being very annoying about it."
  ),

  // ---------------------------------------------------------------- Upper Citadel
  e(
    "shenyi",
    "Shen Yi, your Dao Partner, still walks beside you to make sure you answer for everything, and she is very thorough. She still says ‘This one requests’ at court and still turns crimson whenever her honesty slips out. The cranes of the Sword Pavilion circle Cloudpeak at dawn. Her sword bears no master's name, by her own verdict.",
    "Shen Yi serves the Empress as her own judge rather than the Tribunal's, and comes to Cloudpeak each spring for a dawn duel and tea. She says she is checking that you have answered for your sins. She always stays a few days longer than the inspection requires.",
    "Shen Yi walked away from her place as Jiang Wuya's bride and became the Empress's own sword. She and Su Qingxue still compare notes on being somebody's ‘fated’, and the notes are not flattering to Heaven. Her casebook holds a single file she never closed: yours. ‘This one could not convict,’ says the margin. ‘This one does not regret it.’",
    "Shen Yi delivered her verdict and left, but the sentence was never read: ‘pending’, the record says, in her careful hand. When a minister of the Upper Court later moved to condemn Cloudpeak, she rose before the whole court. ‘This one's verdict on the Sovereign is pending,’ she said. ‘No one else may pass it.’ The motion died where it stood.",
    "The Script wrote Shen Yi as Jiang Wuya's destined bride. She walked toward the altar in perfect composure, and halfway there her conscience cracked straight through it. She stopped, bowed to the Empress and walked out. Hua Qing, who had seen it coming, already had a post waiting for her."
  ),
  e(
    "qingmo",
    "Qing Mo, of the Inner Court, entered her own elevation into the Annals and footnoted it shamelessly. She writes only true things now, whoever else is writing, and the truest is on the first page of her private annal, in your hand. She still argues by citation, and when she loses her composure she still writes on whatever is nearest, which is usually you.",
    "Qing Mo keeps the Annals honestly at last and writes you long letters footnoted far beyond reason. Xing Lan says the footnotes are love letters. Qing Mo says that, strictly speaking, is an unsupported claim.",
    "Qing Mo returned to the Annals and began, slowly, to restore everything she had once been ordered to erase. The first restored entry is dated the day someone asked her to write something true; strictly speaking, she footnotes, that is where the record begins.",
    "Qing Mo recorded your quarrel in the Annals, as she must. But she left a footnote marker after it, and nothing at the foot of the page. A chronicler does not leave a note blank by accident. It is waiting for you to supply the source.",
    "Qing Mo went on writing what the Tribunal told her for a while longer. Then Xing Lan sent her a letter of one line: ‘You are allowed to stop.’ She began with a long correction of the record, in very small handwriting, and it has not ended yet."
  ),
  e(
    "lingxiao",
    "Ling Xiao, your Sworn Brother, commands Cloudpeak's cloud legions and asks ‘why’ before every order, including yours. You always answer. He won the hundredth game of Go at last, by half a point, and has not let you forget it. Riverbend is a city again, and its children run through streets he once watched burn.",
    "Ling Xiao rebuilt Riverbend and governs it now, a marshal turned magistrate. He visits Cloudpeak with a Go board under his arm and plays every game to the last stone. He still asks why, and you still answer.",
    "Ling Xiao left the Tribunal's armies and became a teacher of commanders, and his first lesson is always the same: ask why. Shen Yi still pretends not to know his halberd forms. His second lesson is shorter: follow the commander who answers. He learned it, he tells them, at Cloudpeak.",
    "Ling Xiao withdrew from your councils with perfect courtesy and no explanation, which for him is a shout. Two years later, Tribunal remnants laid an ambush for your envoys in the Riverbend gorges. A legion no one had summoned broke it before dawn and was gone by noon, leaving one halberd stroke carved into the cliff: the character for ‘why’. The question still stands.",
    "Ling Xiao never opened the sealed order for his own heroic death. He marched where it sent him, and it might have ended there, but in those years Heaven's orders came late and strangely, and his legion held out longer than the Script had planned. He came home. For the first time in his life, he began to ask why."
  ),
  e(
    "moqing",
    "Mo Qing, your Sworn Brother, charted a space in the sky that no one wrote and named it for you. He serves you breakfast every morning, as he insisted a brother should, and calls you ‘young master’ with open amusement. His blindfold stays in his sleeve, for dark days. There have not been many.",
    "Mo Qing keeps Cloudpeak's observatory and drinks tea with you at the hour of the rat. He reads the sky for you only when you ask, and lately you seldom ask. He calls that the best fortune he has ever told.",
    "Mo Qing took off his blindfold for good and taught the stars to anyone who would listen. He and Xing Lan made their peace, eventually, after a century of apologies. One star on his charts is left unnamed on purpose. Students who ask are told it belongs to someone who would rather name himself.",
    "Mo Qing tied his blindfold back on and left. But he still watches your star every night, and every year a chart arrives at Cloudpeak with one point circled. Beside it, in his old hand: ‘Still bright. Still unwritten.’",
    "Mo Qing wore his blindfold for centuries, certain of the Script's last page, and the nameless star stayed nameless. Then one night a kitchen girl asked him what it was called, and on a whim he told her to name it herself. She called it Dumpling. He untied the blindfold to look at it properly, and laughed until dawn."
  ),
  e(
    "huaqing",
    "Empress Hua Qing, your Dao Partner, rules from the Cloud Throne in the Upper Realm and comes down to Cloudpeak far more often than any empress should, to say with a perfectly straight face that she is still watching you closely. She has watched three thousand years of sovereigns, and she watches you closest. She never says what she feels, only what she will do about it, and what she does is come back. Shen Yi minds the court while she is away, and once a year, against all odds, she dines with Gu Qingcheng.",
    "Hua Qing rules the Upper Heavens, and nobody on the Tribunal speaks before she does now. She visits Cloudpeak in plain robes and drinks nectar from plain cups. She has never said she loves you. She has rearranged her entire calendar around you, which is worse.",
    "Hua Qing kept her throne, and no grandson of the Patriarch ever wore her crown. She learned the truth about Gu Qingcheng's ledgers, and it cost her pride as dearly as she feared. In three thousand years of courtiers she has kept the words of exactly one man who never flattered her, and has them read aloud when the court grows too sweet.",
    "Hua Qing sealed her gate to Cloudpeak by edict. Then she drafted a second edict, unsigned, revoking the first. It has lain on her desk for years. Shen Yi says the Empress is waiting for someone to come and sign it with her.",
    "The Script expected Hua Qing to crown Jiang Wuya and abdicate. She did neither. Once the ledgers had been read in the Jade Hall she thanked you, correctly, and never needed anyone again, least of all a sect master from below the clouds. She keeps her throne still, proud and alone, and right about Cang, as she always knew she was."
  ),

  // ---------------------------------------------------------------- Starfall & Eclipse
  e(
    "xinglan",
    "Saintess Xing Lan, your Dao Partner, is ageing, slowly, and loves every grey hair. She reads nothing now that she has not chosen to read, and lets you surprise her, which she says is the only gift she ever wanted. She writes in the margins of every book you own and argues with your notes in hers. Whatever page the world has turned to, she says, she would rather read it beside you than ahead of you.",
    "Xing Lan left the Starfall Court for a house without a library and filled it with uncatalogued books within the year. She writes to you constantly, cutting herself off mid-sentence because she knows what you'll say, and she is delighted every time she's wrong.",
    "Xing Lan stopped reading Heaven's pages and started reading novels, terrible ones, with surprise endings. She and Qing Mo still write each other letters three hundred years long. In her copy of Heaven's book every line is struck out but one, and she will not say whose.",
    "Xing Lan closed her book on you, coldly. Qing Mo says she has written you a letter every month since and burned every one, because she could predict exactly how you would answer. One draft she kept. She cannot work out what you would say to it, and that frightens her so much she has neither sent it nor burned it.",
    "Xing Lan was offered to hero after hero for five hundred years and hated every page. She went on hating them, alone. But after the Scribe's ink ran dry she opened the Script one morning and found it no longer spoke to her. She was frightened. Then she laughed, and went out to find something she couldn't predict."
  ),
  e(
    "chiyue",
    "Matriarch Chi Yue, your Partner at the Edge of Heaven, finished her thirty-thousand-year climb with you beside her and has been celebrating, decadently, ever since. She calls you ‘boy’ and means everything by it. She and Chi Lian speak now, carefully, in the steam; it is the one subject on which she still goes quiet. She remembers your name, and she will remember it longer than anyone.",
    "Chi Yue lounges at the edge of her throne in the Crimson Eclipse, watching blood moons she summons whenever she likes. She sends you elixirs older than dynasties and very rude letters. She considers you the only worthy opponent left alive, which, in her vocabulary, is devotion.",
    "Chi Yue went back to the Crimson Eclipse with the wound in the sky finally quiet and thirty thousand years of spite beginning, slowly, to rest. She remembers you as the boy who refused her once, and refused Heaven when it counted.",
    "Chi Yue sealed the Crimson Eclipse and sent no word. But every year, on the night you met, a blood moon rises over Cloudpeak, and she is the only one who can summon it. Thirty thousand years have taught her patience. She is waiting to see whether you call her bluff.",
    "Chi Yue waited at the wound in the sky for thirty thousand years, outliving monarchs and heroes, and she went on waiting. But she felt it when the Scribe's ink ran dry, and laughed until the eclipse shook. Then, for the first time in three hundred years, she wrote a letter to her granddaughter."
  ),
];
