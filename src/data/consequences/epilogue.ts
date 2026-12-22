// The epilogue's narration (see types/consequence.ts).
// flagFates are shown in the order the flags were set (story order), one per decision; a fate whose
// flag starts with a companion id is shown under her ending in "Your court" (Session 6),
// so each line stands alone and reads as "years later". They never assume which ending was chosen.
import type { EpilogueText } from "../../types/consequence";

export const EPILOGUE_TEXT: EpilogueText = {
  pathIntro: {
    ending_pen_broken:
      "Years have passed since the Pen of Heaven snapped, and the sky over the Nine Provinces is only a sky. Threads still glimmer in your Fate Sight, but they are all one colour now, pale and quiet, and none of them ends in a sentence. Heroes still rise and fall, and some of them were villains first; the difference is that nobody wrote it. Cloudpeak stands rebuilt on its ridge, and on the old tablet by the gate someone has chiselled your name back in, a little crooked. This is what became of the world you set free.",
    ending_script_devoured:
      "Years have passed since you swallowed the Script, and the Heavenly Dao speaks with your voice now. Tribulations fall only where they are earned, luck pools where it was grown, and the seasons keep honest hours. There are no more Sons of Destiny, and no one's fortune is paid for with anyone else's life; the Nine Provinces took a generation to believe it, and then forgot they had ever lived otherwise. Cloudpeak's summit is the quiet centre of the world, and your court lives gladly beneath it. This is what became of the world you devoured.",
    ending_pen_kept:
      "Years have passed since you tucked the Pen of Heaven into your sleeve, and the world believes nothing changed. Heroes still rise, villains still fall, and gold threads still shine on genius boys with old men in their rings. Only you can see the small notes in the margins, in a hand very like your own, that bend every story at its last page: the sister lives, the village stands, the villain goes home for supper. The storytellers call it the luckiest age in history. This is what became of the world you quietly rewrote.",
  },

  flagFates: {
    // ── Chapter I · Ashes of Cloudpeak ────────────────────────────────────────
    vow_unwritten:
      "The vow you spoke to an empty courtyard was carved, years later, over Cloudpeak's rebuilt gate. Children who cannot yet read it can recite it, and a surprising number of them mean it.",
    vow_devour:
      "The ledger you began in the ruins was closed, line by line, in the years that followed. Every fortune Heaven had bought with someone else's life was collected and spent on the people who had paid for it, and cultivators across the Nine Provinces learned that luck fed on a village now came with a bill from Cloudpeak.",
    vow_villain:
      "You played the courteous villain so well that the storytellers still cannot agree whether you were ever one. Most decide it makes a better tale either way, which pleases you more than it should.",

    lin_yue_sheltered:
      "The girl who would not let go of your sleeve grew into the finest healer in the south. The evening the Script set for her death is a small festival in Azure Mist now, when lamps are lit for everyone who was meant to die and didn't.",
    lin_yue_anchor_held:
      "The three broken swords from that night are set into Cloudpeak's stair where they fell. Lin Yue learned long afterwards what you had held in your fist while she slept: the knot that made her death worth something to the Script. Every year since, on that evening, she ties her sash round your wrist, to say the knot is hers now.",
    lin_yue_rescued_by_villain:
      "To the end of her days Lin Yue told anyone who would listen that the 'demon' of Cloudpeak was the kindest man alive. Enough of them believed her that the valley's songs about you are mostly gentle ones.",

    // ── Chapter II · The Exiled Genius ────────────────────────────────────────
    ch2_fox_freed:
      "Three mist foxes grew up in the Bamboo Hollows below Cloudpeak, and their grandchildren still steal the woodcutters' dumplings. The village has never known how close it came to burying two families for a hero's mount, and you have never seen a reason to tell it.",
    ch2_fox_claimed:
      "The mist fox meant for Lin Feng slept on Cloudpeak's stair for the rest of her long life, and growled at anything in Lin clan colours to the last. The luck you drew out of Heaven's goad paid for the stair's new steps, which she seemed to think only right.",
    ch2_fox_staged:
      "The woodcutters below Azure Mist still put on the play of the hero who came to tame a fox that lay down at someone else's feet. The fox is always played by the smallest child, and the yawn always gets the biggest laugh.",

    spared_lin_feng:
      "The sword you handed back hilt-first hangs above the Azure Mist arena, and every new champion bows to it before the first bout. Lin Feng has never said what that bow costs him; he simply makes it, every year.",
    lin_feng_broken_in_ring:
      "The hand you broke with the ring set clean within the month, as you had said it would, and the ring never fitted it again. Azure Mist still tells the tale of the hero who spent Heaven's luck on two easy wins, and no one stakes a borrowed fortune in its arena without thinking of it.",
    framed_lin_feng:
      "The forged talisman found in Lin Feng's sleeve sits in the Azure Mist archive, labelled in Yun Xi's hand as the work of an old soul in a ring. Lin Feng asks to see it now and then. He says it reminds him whose voice he stopped listening to.",

    lin_feng_released:
      "Lin Feng grew old as a talented, ordinary swordsman who taught the valley's children and never once spoke to his ring. When he died, it was buried with him, and Elder Mo stayed silent to the last.",
    lin_feng_harvested:
      "Lin Feng lived out his years as an ordinary man with an empty ring, keeping an inn at the foot of Azure Mist. Travellers say he pours the best wine in the valley and never speaks of what he lost, though he looks toward Cloudpeak whenever it thunders.",
    lin_feng_exploited:
      "Lin Feng climbed again on his own two feet, and the Script never tried to feed him a second time; it knew who would come to collect. His sister wore his old luck like a quiet blessing: wherever Lin Yue walked, the sick recovered and the harvests came early.",

    // ── Chapter III · Lotus and Lantern ───────────────────────────────────────
    hua_qian_spared:
      "The Blood-Lotus never collected on Hua Qian's contract, and the knife that had never missed was retired to a drawer at Cloudpeak. Now and then she still takes it out, looks at it, and puts it back.",
    hua_qian_bound:
      "The brokers who sold Hua Qian learned what it had cost them when their own ledger came back up the chain in her hands. For as long as your name stood, no one in the Nine Provinces hired a knife against Cloudpeak twice, and the Blood-Lotus never sold another girl.",
    hua_qian_turned:
      "The report of your death that Hua Qian carried above the clouds was filed, sealed and believed for far longer than anyone would like to admit. Long afterward it was found in the Tribunal's archive, with corrections in your own hand.",

    chu_tianming_released:
      "Chu Tianming spent three years courting a ferryman's daughter the slow way, and married her in a village with no peach trees. The Gorge's lotuses still bloom all at once each spring, on the day he let his charm go.",
    chu_tianming_harvested:
      "Chu Tianming became a pretty, ordinary wanderer who sings in border taverns for his supper and is, for the first time in his life, sometimes refused. He says it is the most interesting thing that ever happened to him.",
    chu_tianming_exploited:
      "Chu Tianming wandered for decades, stumbling onto lost treasures in the vaults of every sect that once looted Cloudpeak. Each one went home to the mountain it had been carried off ten thousand years before, with a grateful letter, and he never once worked out why.",

    // ── Chapter IV · The Golden Ledger ────────────────────────────────────────
    mirror_returned:
      "The bronze mirror still hangs in the House of Zhao, where Zhao Linyu shows it to guests as the treasure that nearly left for three copper coins. Fang Yi's great moment is remembered, if at all, as an ordinary afternoon.",
    mirror_claimed:
      "The mirror you bought for four coppers hangs in Cloudpeak's treasury, and it has never once reflected Fang Yi's face. Auctioneers in the Metropolis still open the bidding at four coins, for luck.",
    mirror_swapped:
      "Fang Yi treasured his counterfeit mirror for years and built half a legend on it before anyone thought to test it. The real one never left your sleeve, and the leek grew exactly as tall as you needed.",

    fang_yi_released:
      "Fang Yi became a merchant of middling fortune and perfect honesty, the man the guilds send for when they need a fair weight. His heavenly eye never opened again, and he says he sleeps better for it.",
    fang_yi_harvested:
      "Without his heavenly eye, Fang Yi went back to being the Fang clan's third son, and found it less terrible than he remembered. Cloudpeak's treasury, meanwhile, never again bought a fake.",
    fang_yi_exploited:
      "Fang Yi appraised for Cloudpeak until his hair went white, and not one forgery crossed your threshold in all those years. The promissory note from the banquet stayed in your sleeve, never presented; he learned that on his seventieth birthday, when you gave it to him wrapped as a present.",

    // ── Chapter V · Bamboo and Cauldron ───────────────────────────────────────
    mu_qingyang_released:
      "Mu Qingyang became Gu Wen's field physician and, in time, his successor, treating plague villages the slow way. The bamboo grove over the buried cauldron grows a hand's height taller every year.",
    mu_qingyang_harvested:
      "Mu Qingyang kept his talent and lost his miracle, and became merely an excellent alchemist, which is to say a rich one. He never brewed a nine-pattern pill again, and never forgot what his cauldron had been eating.",
    mu_qingyang_exploited:
      "Mu Qingyang brewed for Cloudpeak all his life in a cauldron that was never again allowed to eat anything that breathed, and the provinces never lacked for pills. He still believes the arrangement was his idea. You have never corrected him; it was also very good business.",

    correction_shielded:
      "The scar the written lightning left on your Golden Core never faded, and you never asked it to. Those who stood in the courtyard that night tell every new disciple, so that none of them ever wonders who will stand in front.",
    correction_devoured:
      "The word sealed inside your black-gold core stayed there, unreadable to anyone but you. Scholars of the Script spent centuries arguing over what it said; you never told them, and it never stopped whispering.",
    correction_inverted:
      "Heaven's records still show a betrayal in your household that never happened. The companion it named became Cloudpeak's fiercest guardian, and laughs out loud whenever anyone mentions fate.",

    // ── Chapter VI · The Frost Crown ──────────────────────────────────────────
    frost_sword_sealed:
      "The Frost Emperor's sword sleeps beneath the glacier still, and Frostveil's winters have been gentler ever since. Once a year Ying Xue walks the tomb's seals, and she still takes the long way home.",
    frost_sword_taken:
      "The Frost Emperor's blade hung at your hip through every war that followed, cold enough to frost its scabbard. Qin Haoran kept your courteous note, framed, which tells you more about him than any duel did.",
    frost_sword_cracked:
      "The flaw you left in the Frost Emperor's sword waited patiently for the worst possible moment, and found it on a frozen lake. Frostveil's smiths still study the broken blade and cannot see what broke it.",

    ch6_sword_to_ying_xue:
      "Ying Xue carried the Frost Emperor's sword for the rest of her life, and never once drew it for a destiny. Frostveil's rangers still swear their oaths on it, at the door of a tomb she kept alone for three winters.",

    qin_haoran_released:
      "Qin Haoran went home engaged to no one and, a few years later, married a woman who beat him at weiqi. Every winter he sends Frostveil a letter thanking the Queen for not marrying him.",
    qin_haoran_harvested:
      "Qin Haoran spent his ordinary life as a border guard in Frostveil, where the ice is thick and nobody expects him to be destined. He is content, by all accounts, and never goes near frozen water.",
    qin_haoran_exploited:
      "Qin Haoran honoured his life-debt to the end of his days, carrying his still-burning destiny wherever you pointed it. Frostveil still weeps over the tale of your grace on the lake, and you have never corrected it.",
    qinshuang_life_shared_arena:
      "The dawn rota Qin Shuang drew up with Bai Ruoxi still hangs in the Celestial Martial Arena, much amended and twice set on fire. Every third dawn the whole sect comes to watch, and nobody has ever agreed on the score.",
    qinshuang_life_my_arena:
      "Dawn in the Celestial Martial Arena stayed Qin Shuang's to the end, by decree. Bai Ruoxi took the dusk and swore it had the better light, and the two of them met in the middle every evening to argue about it.",
    qinshuang_life_cousin_taken:
      "Qin Lan grew up at Cloudpeak, the whetstone Qin Shuang stole from her own clan's yard. When the Qin elders finally came to ask for her back, she beat their best blade in three moves and sent them home with skewers.",
    qinshuang_life_clan_cut:
      "Qin Shuang went back to the Qin sabre hall every winter to check, as she had promised, and every winter put its golden boys on their backs in the snow. Within ten years the clan had stopped using the word whetstone, and Qin Lan ran its yard.",
    yingxue_life_bed:
      "Ying Xue slept in the middle of the Sovereign's bed for the rest of her long life, where it was warmest, with her knife under the frame and her hand nowhere near it.",
    yingxue_life_door:
      "The Hound of Cloudpeak slept across the Sovereign's threshold every night for as long as she lived. Three assassins tried that door over the years, and none of them reached the latch.",
    yingxue_life_knives_pact:
      "The Two Knives of the Pavilion became a Cloudpeak legend that frightened envoys for a century. Zhao Linyu eventually stopped billing them for the brazier, but never stopped asking for receipts.",
    yingxue_life_linyu_truce:
      "Zhao Linyu kept the first thing Ying Xue ever killed for her on a silver plate in her counting room until it had to be buried. Her caravans crossed the north for decades with the best guide in Frostveil, and never once with a map to a bear den.",
    yingxue_life_band_left:
      "Ma Shen found the back tunnel on the third day, as Ying Xue had told him seven years before, and led the band out alive. Every winter since, a ranger's bone token has turned up on Ying Lu's grave, and she has never asked who brings it.",
    yingxue_life_leash_kept:
      "Ying Xue asked before every bite for the rest of her days, unless the knife was already moving. The ministers of the Upper Realm learned that a quiet hound was the frightening kind.",
    yingxue_life_leash_loose:
      "Ying Xue bit whatever she smelled, and the Sovereign cleaned up after her, for centuries. Every corridor in the Upper Citadel learned her scent, and very few ministers ever lied in them again.",
    yanfeiyan_ministers_spared:
      "The three ministers who sold the Iron Legion's grain died old in their beds, never knowing how close three wooden tablets had come to their doors. Yan Feiyan never spoke their names again, and slept better for it.",
    yanfeiyan_life_drilled:
      "The Blood Banner drilled between wars for as long as there were wars to drill for, and its granary was never once allowed below full. When the last Correction came for Cloudpeak, it found the Banner already on the line, and fed.",
    yanfeiyan_life_leave_taken:
      "Yan Feiyan took one day of leave a month for the rest of his life, under protest. He spent most of them fishing, badly, and filed a report on every one.",
    yanfeiyan_life_grain_city_broken:
      "The capital's northern grain city was broken open twice in one marshal's lifetime. The second time, the prefectures it fed carved the bandit general's name over their granary doors, beside the Sovereign's.",
    yanfeiyan_life_grain_bought:
      "The northern prefectures ate that winter on grain bought at the hoarders' own price, and not one village starved. Yan Feiyan kept the receipt folded in his coat beside the old ration list, and called it the better document.",
    yanfeiyan_life_abyss_recruits:
      "The grey regiment the Cardinal left starving behind his palace became the Blood Banner's Grey Company. They still eat slowly, as if the bowl might not be refilled, and their marshal still eats last.",
    yanfeiyan_life_no_lists:
      "No order with a list of the dead on it ever reached Yan Feiyan's desk again. When asked how the Blood Banner held so many passes without one, he said only: ‘Another plan. Every time.’",
    lengshuang_bowed:
      "Frostveil's annals record exactly one man who knelt to the Snow Queen at his first audience without being told to, and smiled while he did it. She had the page bound in white silk.",
    lengshuang_life_cousin_pardoned:
      "Leng Rui farmed his father's northern valley until his hair was white, and every autumn sent the Queen the first sack of its grain. She never thanked him in words. She sent back a pair of small red boots for each of his children.",
    lengshuang_life_cousin_exiled:
      "Leng Rui made a farm of his own beyond the southern passes and never came north again. Once a year an unsigned purse of silver reaches him there, and he has never asked whose it is.",
    lengshuang_life_fengling_frozen:
      "Feng Ling came to the Frozen Citadel every winter after that to ask properly, and was left waiting in the snow a little longer each year. She brought warmer furs each time. Neither queen ever admitted that the waiting was the visit.",
    lengshuang_life_yin_judged:
      "Cardinal Yin was judged in the Frozen Citadel in daylight, with every letter read aloud before the court. Frostveil's law has had a new first article ever since: no one in the kingdom may be promised to a prophecy.",
    lengshuang_life_yin_frozen:
      "In a cell beneath the Frozen Citadel sits a statue of ice that was once Cardinal Yin, still faintly surprised. Leng Shuang never visits it, and has never let it thaw.",

    // ── Chapter VII · Ash and Iron ────────────────────────────────────────────
    dugu_xue_tempered:
      "Dugu Xue kept her dawn duels long after the wars ended, and somewhere along the way began teaching the Dugu orphans a sword that protects. The clan's blood trial has not been held since.",
    dugu_xue_blooded:
      "You and Dugu Xue fought to the edge of death more times than either of you counted, and never once crossed it. The Wastes called it madness; she called it the only honest conversation of her life.",
    dugu_xue_intrigued:
      "Dugu Xue never stopped trying to learn what else you were hiding. By the end she knew more of your feints than anyone alive, and treasured each one like a scar.",
    ch7_dugu_xue_page_read:
      "Dugu Xue never did marry the war-god. She spent her life looking for the hand that wrote her page, sword raised to the sky, and the sky, by every account, learned to be nervous of her.",

    duan_lie_released:
      "Duan Lie took your advice and tried farming, and a war-god's patience turned out to suit millet very well. His fields lie on the plain of dropped flags, where the banners rotted into good soil.",
    duan_lie_harvested:
      "Duan Lie lived out a mortal life in the Ashen Wastes, a quiet man who sometimes woke shouting orders to armies that were not there. Feng Ling paid him a soldier's pension, which from her is very nearly pity.",
    duan_lie_exploited:
      "Duan Lie led Cloudpeak's legions against the sky that had used him, and won every battle you chose for him. Historians call him the greatest general of the age; none of them asks who drew his maps.",
    fengling_letter_war:
      "The nine-page reply that came back with the three hundred snow-oxen began what the two queens' clerks still call the Ox Correspondence. It ran for decades, grew ruder every winter, and both queens kept every page.",
    fengling_gold_turned:
      "Captain Bao of the Gold Crows sold Cardinal Yin false hours for as long as the Cardinal had anything left to pay with, and drew double wages for it. The Gold Crows still drink to a moonless night every year, and the War-Queen buys the wine.",

    // ── Chapter VIII · The Velvet Throne ──────────────────────────────────────
    lantern_souls_freed:
      "The thousand lights that rose over the Abyss came down as rain in a thousand places, and in each one someone erased from the page was remembered again. Every year on that night the Velvet Abyss lights lanterns and lets them go.",
    lantern_souls_devoured:
      "The grievance of a thousand erased souls rode with you to the end of the Script, and was read aloud, name by name, before the pen that wrote them out. On quiet nights you can still hear them, no longer angry, only checking that the reading was finished.",
    lantern_souls_sworn:
      "The dead kept watch for Cloudpeak in every graveyard of the Nine Provinces, and Shu Yao kept their ledger. No secret buried in your lands ever stayed buried for long.",
    ch8_lantern_names_restored:
      "A thousand names erased from the page stand in Cloudpeak's annals still, each beside the page the Script tore out. Scholars come from every province to read them, and the first entry is written in your own hand.",

    ye_xuan_released:
      "Ye Xuan took back his own name and a seat at the Empress's table, and in time became the Abyss's most patient diplomat. He never learned to like Ye Mo, but he learned to trust her, which in the Velvet Abyss is rarer.",
    ye_xuan_harvested:
      "Ye Xuan lived on as an ordinary man in a city of demons, his hidden bloodline gone quiet in his veins. He keeps a small tea shop under the violet mist, and the Abyss has the grace to leave him alone.",
    ye_xuan_exploited:
      "Ye Xuan wore his prince's crown beside Ye Mo's throne for centuries, and the two of them never stopped plotting against each other. None of the plots ever succeeded, because every one was reported to you first.",
    meiying_elixir_poured:
      "The last of Patriarch Cang's elixir was poured onto a fox grave under the Herb Terrace. Every spring eight silver-violet flowers come up there, out of season, and Mei Ying swears she has nothing to do with it.",

    // ── Chapter IX · The Upper Tribunal ───────────────────────────────────────
    jiang_wuya_released:
      "Jiang Wuya, Saint-Son no longer, spent his years undoing his grandfather's verdicts one step at a time on the Verdict Stair. The Upper Realm calls him the Penitent Son, and he has never asked it to stop.",
    jiang_wuya_harvested:
      "Heaven's final hero lived on without a destiny, a perfectly mannered man with nothing left to be perfect for. He tends the Citadel's gardens now, and sometimes stands at the edge of the clouds, looking down at a world that never needed him.",
    jiang_wuya_exploited:
      "Jiang Wuya kept his halo and turned it on the Tribunal, tearing down his grandfather's house with the righteous fury Heaven had grown for you. The heavens remember him as the hero who cleansed the Citadel, which is true, as far as it goes.",
    ch9_wuya_bride:
      "Shen Yi never married the hero she was written for, though she offered him her hand off the floor of the Jade Hall and he took it. They spar every morning on the Citadel's terraces, and in forty years he has never won, and never once asked Heaven for help.",

    cang_released:
      "Patriarch Cang lay a few years on the Citadel's highest terrace, under his own name; then you carried him down and buried him beneath Cloudpeak's gate, the first disciple brought home after ten thousand years. His stopped clocks were given to the sect's children, who wound them, and they run still. Cardinal Yin stood trial on the Verdict Stair, the first trial the Tribunal ever lost, and spends his years copying out the ledgers he once falsified.",
    cang_devoured:
      "Ten millennia of stolen time settled in your soul like silt. In long seclusions you sometimes catch yourself remembering a life you never lived, and an old man's apology in a hall of stopped clocks. Cardinal Yin, who saw what became of his master, confessed to everything before anyone asked, and was sent to the Abyss to answer to Empress Ye Mo.",
    cang_kept:
      "Cang sat his throne for centuries more, unwriting his own work one verdict at a time. Every year his report on the Tribunal's affairs reaches your desk, a little shorter than the last because there is less left to undo, and every year it ends the same way: ‘Thank you, Master.’ Cardinal Yin copies it out for him on a lower stool.",
    ch9_cang_confessed:
      "Cang lived out a short mortal life in the villages his heroes had burned, rebuilding them stone by stone. He never spoke of the Tribunal again, but on the first page of every village register he rebuilt, in the careful hand you once taught him, he wrote the names of the people it had lost.",

    // ── Chapter X · The Starfall Oracle ───────────────────────────────────────
    xing_lan_unbound:
      "Xing Lan has grown older since, one day at a time, and keeps careful count of every grey hair as if it were treasure. She still writes in margins, but now only in her own.",
    xing_lan_harvested:
      "The brightest fortune the Script ever wrote burned in your soul to the last, and Heaven's favourite daughter became the sharpest-tongued free woman in the Starfall Court. She tells anyone who asks that it was the best trade of her life.",
    xing_lan_allied:
      "Xing Lan kept her golden thread and her place in Heaven's favour, and used both to lie on your behalf for as long as there was anyone left to lie to. The two readers of the Script remained co-conspirators to the end, and now and then a good deal more.",
    ch10_xing_lan_ended:
      "Heaven's beloved Saintess lies in a tomb at Starfall that the Script itself sealed, and every year the Court mourns her with a night of falling stars. Xing Lan attends, veiled, a year older each time, and has never once been caught.",

    // ── Choices made with your companions (their own stories) ───────────────────
    linyue_spies_on_mo:
      "Lin Yue went home to Azure Mist as a sister and came back as your ear. Whatever whispered to her brother afterwards, it never again whispered unheard.",
    sutang_spreads_saint:
      "Su Tang steeped the valley in one story, the gentle master of Cloudpeak, and the valley drank it for a century. Strays still climb the stair because a teahouse aunt once told them the gate opens.",
    sutang_spreads_fear:
      "Su Tang taught the valley a silence: do not ask about Cloudpeak. Porters still lower their voices at the foot of the stair, and no one remembers who first told them to.",
    linyue_life_clinic:
      "The House by the river in Qingyun never kept a ledger. Ferrymen, porters and the girls from the boats were treated first and asked nothing, and the line outside still starts before dawn.",
    linyue_life_clinic_eyes:
      "Lin Yue's clinic by the river healed everyone who came, and wrote everything down afterwards. More than one poisoner in the Nine Provinces was caught by a healer who had simply kept good notes.",
    linyue_life_true_name:
      "One name in Lin Yue's herb book is written above all the others, very small. She is the only one alive who knows it, and she has never once said it aloud where anyone else could hear.",
    sutang_life_teahouse:
      "There is a Plain Grey Cup in every province now. The tea is cheap, the stools wobble, and a girl in danger hears it from the woman pouring before she hears it from anyone else.",
    sutang_life_teahouse_owned:
      "Every Plain Grey Cup in the Nine Provinces pours into one kettle. Nobody owns the Nine Provinces' silence, people say; nobody, that is, except a former maid who still refuses to let anyone else touch her teapot.",
    mingyue_life_tour:
      "Ming Yue's four-month tour became a legend that lasted forty years. Every court she played in remembers the night the Songstress of Cloudpeak sang, and none of them remember what they said in front of her.",
    mingyue_life_hall_ear:
      "Ming Yue never toured. She stayed on the roof and in the Shadow Hall, listening, and more than one envoy left Cloudpeak wondering how the Sovereign had known which of his promises were sour.",
    mingyue_life_boats_freed:
      "The pleasure boat that bought Ming Yue at nine was sunk in a quiet river, empty. Its girls learned to read. Magistrate Gou, they say, still flinches every time he hears a pipa.",
    mingyue_life_boat_sunk:
      "Ming Yue sang every name and every price at Magistrate Gou's sixtieth birthday. The district censor was at the third table. The Crimson river carries no pleasure boats now.",
    ruoxi_life_bai_head:
      "Bai Ruoxi took the Bai clan's seal on her own terms: nobody sold, nobody let win. The clan hall in Frostveil teaches Unbowed Frost now, and every elder who voted against her once has learned to lose with grace.",
    ruoxi_life_own_school:
      "Bai Ruoxi crushed the Bai clan's seal and built her own school instead. Its first rule is carved over the door: lose to someone stronger, learn, do not stop. Half its students are girls the north once threw away.",
    ruoxi_life_queen_forgiven:
      "Bai Ruoxi forgave her Queen. The Snow Queen and her once-disgraced swordswoman spar every winter in the Frozen Citadel, and the court has stopped trying to guess who will win.",
    linyue_told_thread:
      "Lin Yue kept the first diagnosis you ever gave her, a black knot in a red thread, said plainly on a cold night, and in all her years of practice she never once hid a hard truth from a patient who asked for it. She learned that from you, she says, and every healer she trains learns it from her.",
    linyue_kept_pure:
      "Kind when you can be, honest when you can't. Lin Yue asked it of you with a brush in her hand, and later stitched it into the curtain of her clinic, where it still hangs, faded, over the bench where the poorest patients wait.",
    linyue_letter_warned:
      "Lin Feng kept the letter about the dumplings and the crane folded inside his sleeve for the rest of his life. Whatever the old voice in his ring told him afterwards, it never again told him lies about his sister that he believed.",
    linyue_learned_ward:
      "Every apprentice in Lin Yue's clinic learns the poisoner's thumb before the pulse points: it goes white first. She learned it one evening from the man the Script called a villain, and caught him at it on the fifth try.",
    linyue_said_name:
      "Lin Yue said your name for the first time with a cracked voice and her face in her hands. After that it came easily, at court, before envoys, in front of Heaven itself, and she never had to practise it again.",
    linyue_saving_the_night:
      "The night the Script set for Lin Yue's death, she spent with you, as she had asked to on a narrow cot in the rain. She kept the date ever after, not as a mourning but as an anniversary, and planted something new every year on the morning after.",
    linyue_life_no_secrets:
      "Under 'Treatments' in Lin Yue's herb book there is one entry in a hand that isn't hers: every danger, told before you go. Whenever you came home late, she would open the book, tap the line, and wait.",
    linyue_life_waner_truce:
      "Lin Yue and Ye Wan'er never became friends. They became something more useful: two women who had said everything to each other's faces once, alone, and so never needed to say it again. At banquets they sit at opposite ends of the table and pass each other the salt.",
    linyue_echo_promise_brother:
      "In this life, too, Lin Yue held you to a promise made for a brother who did not remember the last one. Whatever you did with his sword, she never let either of you forget that you had promised.",
    sutang_chooses_the_rain:
      "Su Tang kept a count after all: every time she might have sold someone and didn't. The tally fills four pages of a ledger nobody else may open, and the first entry, underlined twice, is Lin Yue.",
    sutang_kissed:
      "Su Tang kept the receipt, as she had sworn to: a scrap of tea paper reading 'the whole order, no refunds, no returns', pinned inside the lid of her kettle box. Lin Yue is the only other person who has seen it. She squealed.",
    sutang_life_double_maid:
      "Azure Peak's spy maid went home in the end with a good reference and a head full of nonsense about the Sovereign's bedchamber. Her elders planned for a decade around it. Su Tang still has the chart.",
    sutang_life_hard:
      "Lin Hao left the valley with the clothes he stood in and never came back for his receipts. Su Tang keeps them in a drawer she does not open, as a reminder of how cold she can be, and how rarely she needs to.",
    ruoxi_kissed:
      "Bai Ruoxi never conceded that the sixty-second spar was anything but a duel. The score is still chalked on the arena wall: two circles, then a great many more, and beside the second, in very small characters, 'prize claimed'.",
    ruoxi_life_flank_rivals:
      "Bai Ruoxi and Su Qingxue took the first cup of the morning on alternate days for the rest of their lives, by treaty, after a draw at eleven apiece. The Spirit Kitchen keeps the calendar of whose day it is, and guards it more carefully than the treasury.",
    mingyue_life_aubade:
      "Ming Yue was awake at dawn every day for the rest of her life, cross about it, and played you a dawn song in a key she called 'furious major'. Cloudpeak's disciples learned to cultivate to it. She has never once admitted she likes the sunrise.",
    mingyue_life_own_key:
      "Ming Yue kept a cipher of her own, in music, that not even you could read, and played it at dinner for years. Some nights the whole court laughed and you never learned why. She says that was the point.",
    ruoxi_life_queen_unforgiven:
      "Bai Ruoxi made her Queen earn forgiveness the way she had earned everything: in battle, on the right flank, one winter at a time. Some years the Queen is ahead on the tally. Ruoxi is keeping count.",

    hanfeng_life_court_spy:
      "The old Court never got its captain back. It got a quiet young guard who smiled at everyone, whom Han Feng had trained himself. For twenty years the Regent's secrets reached Cloudpeak before they reached the Regent, and every New Year a jar arrives for the old man, unsigned.",
    hanfeng_life_court_refused:
      "The old Court offered Han Feng his name back if he would kneel with his banner. He never answered the letter. The Blood Banner marched under Cloudpeak's colours to the end, and its first rule is still carved over the hall door: nobody gets left on the field.",
    chilian_life_nightingale_tested:
      "The Nightingale Clause still hangs framed over the Demoness's bed. In all the years since, Liu Qing has never once had to read it again, and Ming Yue has never once found out it exists.",
    chilian_life_rim_conquered:
      "The six rim sects fell to the Crimson Gorge in a single month, and the Gorge kept them. Their seals still sit on a cushion beside the lotus-stone throne, and their masters still lower their voices when the steam turns red.",
    chilian_life_art_refused:
      "Chi Lian gave the art that tore the sky back to her grandmother and asked her to put it down. Chi Yue never used it again. Nobody in the Gorge knows whether that was obedience or love, and both women refuse to say.",

    qingcheng_life_exchange_open:
      "The Phoenix Exchange opened to every buyer in the Nine Provinces, and lying for a living became a poor trade within a generation. Heaven, it is said, still owes the Exchange for one unpaid secret.",
    qingcheng_life_exchange_private:
      "The Phoenix House never sold to strangers. It stayed small, slow and private, and in all its years not one of its secrets was ever found where it should not be.",
    qingcheng_life_huaqing_peace:
      "Every year a birthday letter comes down from the Upper Heavens. The first few were a day late. The Empress has got the date right ever since, and Gu Qingcheng still checks.",
    qingcheng_life_huaqing_ruin:
      "The Empress never wrote again, as she was told. Every year, on the wrong day, an unsigned letter arrives unopened at the Phoenix wing, and Gu Qingcheng files it under 'Settled'.",
    qingcheng_life_room_kept:
      "The Tribunal's old copying room has a lacquered door with a phoenix on it, and three thousand, two hundred and eighty-one marks on the wall. Clerks still wait outside it. Most of them read the marks while they wait.",
    qingcheng_life_room_burned:
      "Where the Tribunal's copying room stood there is a blank wall of new plaster. Gu Qingcheng had two words carved above it, small enough that you have to look: ‘Nothing owed.’",
    waner_life_marquis_owned:
      "The ninth girl's daughter took her father's house within the year, gracefully and completely. At the Crimson Moon's New Year feast there is still an empty chair beside the seal, and every sibling bows to it first.",
    waner_life_marquis_refused:
      "The Marquis of Crimson Moon kept his daughter's nine-word reply in his sleeve until he died, and was buried with it. She did not attend. She sent a very good review of the funeral.",
    waner_life_theatre:
      "Ye Wan'er's theatre in the Jade Metropolis never staged a hero's story straight. Children who grew up in its cheap seats laughed at the word 'destiny' all their lives, and the Script never again found an audience there.",
    shenlian_life_canon_public:
      "The Indecent Canon went to every province with its warnings printed very large. A great many alchemists blushed through Volume Two, and a great many villages that had no physician found that they had one.",
    shenlian_life_canon_sealed:
      "The Indecent Canon stayed sealed in Cloudpeak's library, and every sect in the Nine Provinces queued at the gate for a name on its list. Shen Lian answered the letters on the same day each year, in alphabetical order.",
    shenlian_life_lingsu_honoured:
      "Grandmaster Ling Su's tablet stands between the founders in Bamboo Sanctuary's Hall of Masters again. Gu Wen carried the petition himself and stood in the council chamber until they said yes.",
    shenlian_life_sanctuary_spurned:
      "Bamboo Sanctuary's Hall of Masters still has a gap between the founders that nobody has filled. Elders walk past it every morning. Shen Lian never answered their register, and never needed to.",
    shenlian_life_grow_old:
      "Shen Lian poured out the borrowed years and let herself go grey at her cauldron, shouting at disciples from a chair. When the stair to the twin cauldron grew too steep, the Sovereign carried her up it himself, as he had promised.",
    shenlian_life_shared_breath:
      "Shen Lian never stole a year. She and the Sovereign learned to share them, breath to breath, one night at a time, and the Alchemy Hall has a cauldron that has not gone cold since.",
    shenlian_life_hall_bed:
      "The Consort of the Nine Tripods slept beside her furnace to the end, in a narrow bed that smelled of sulphur. The silk suite the Pavilion prepared for her is a drying room for ginseng now.",
    shenlian_life_pavilion_furnace:
      "The consort's suite in the Inner Pavilion is the only one with a furnace in it. The silk walls were replaced eleven times. The steward kept count, and eventually stopped crying about it.",
    shenlian_life_qingxue_truce:
      "The frost saintess and the indecent consort never quite became friends. But every winter a sealed warming salve arrives at the arena in very large, respectable characters, and every winter it is used.",
    shenlian_life_qingxue_feud:
      "Su Qingxue never forgave Shen Lian for examining her in front of the whole arena. She also walked better for the rest of her life, and has never once admitted the two facts are related.",
    qingxue_life_mercy:
      "Elder Ning of Azure Peak went home with his life and his debt paid in full. He never came to Cloudpeak again. He kept a frost blade on his wall that he never drew, and told his disciples it was a gift.",
    qingxue_life_frost_judgment:
      "Azure Peak still tells of the morning its Saintess cut an elder's beard before forty swordsmen. The lock of white hair hangs in the Unwritten Sword's hall, labelled in a precise hand: ‘Debt paid.’",
    qingxue_life_order:
      "The Unwritten Sword outlived its first terrible recruits, and their students, and theirs. Its first rule is still written larger than the others: ‘We protect those no story protects.’",
    qingxue_life_waner:
      "Su Qingxue courted Ye Wan'er the only way she knew how, in numbered points and dawn duels. The two of them still argue at every meal, and nobody on the mountain believes a word of it.",

    yemo_life_fairy_truce:
      "Shen Yi still wears a sword-cord of black Abyss silk, a colour she says she detests. She has never once taken it off, and Empress Ye Mo has never once mentioned it, which is how the two of them make peace.",
    yemo_life_fairy_feud:
      "Breakfast between the Empress and the sword fairy stayed a war for a century: tasters, counter-tasters and one memorable morning of candour-laced tea. Neither ever missed a meal, and neither would say why.",
    yemo_life_xun_humbled:
      "Lord Xun of the Ninth Pit lost to Ye Mo at chess in public for the rest of his life, and was paid handsomely for it. The court learned more from his defeats than from any victory it ever watched.",
    yemo_life_cages_melted:
      "The tribute cages no longer hang over the Obsidian Throne. Eleven gilded lanterns burn in the ghost bride's hall instead, one brighter than the rest, and the Abyss has not sold a living thing since.",
    yemo_life_cages_hung:
      "The tribute cages still hang over the Obsidian Throne, and now and then one holds a slaver for a season, labelled like wine. Newcomers to the Velvet court still look up on their first day. Most of them look down again very quickly.",
    yemo_life_forgave_freely:
      "Ye Mo and her villain quarrelled, as empresses do, and settled it without terms. She says 'I' to him to this day, even when she is angry, and especially then.",
    yemo_life_kept_name:
      "The girl who came to the Abyss in a cage labelled 'Night Ink' kept the name and made it the most feared in the deep places. A-Ning rests. Ye Mo rules, and calls it the best bargain she ever struck.",
    yemo_life_rules_on:
      "Ye Mo answered Chi Yue's question about an heir in one line and never named one. She rules still, and the old Matriarch's reply hangs framed in her chambers. It says ‘Liar.’",
    yemo_life_heir_named:
      "Somewhere in Yan Luo's keeping is a sealed scroll with the name of Ye Mo's heir. The Velvet court has spent years trying to guess it and is terrified of everyone. The Empress says it is the best law she ever passed.",
    xuanji_letter_urged:
      "Xuan Ji opened her husband's last letter sooner than she meant to, because someone kept asking, gently, when. She says it is the only time in two centuries she was hurried, and that she is grateful for it.",
    xuanji_letter_waited:
      "Xuan Ji opened her husband's last letter when she was ready and not a day before, with someone waiting beside her who never once asked when. She says that patience was the second-best gift she was ever given.",
    xuanji_life_brew_lessons:
      "The Sovereign of Cloudpeak brews a passable pot of tea now, after many years of lessons. His teacher still sends back one cup in three, and drinks the other two.",
    xuanji_life_pavilion_elder:
      "Every tenth day the Inner Pavilion drinks tea with its eldest consort, and its quarrels end before the second cup. Nobody remembers who first called her Grandmother. She has stopped pretending to object.",
    xuanji_life_pavilion_apart:
      "Xuan Ji never mothered the Inner Pavilion. She kept to her spring and her tea and her man, and the young consorts gossiped about the widow who sat at the back and never once looked lonely.",
    xuanji_life_song_clan_welcomed:
      "Song Heng's nephews tend the eastern grove now, and walk his formation paths the way he drew them. Every Lantern Festival the Song clan brings wine to the Sanctuary, and drinks too much of it, as he always did.",
    xuanji_life_song_clan_refused:
      "The Song clan never got Song Heng's groves. They walk them every spring, by his widow's leave, and the eldest still mutters at the gate that the old man would have said the same.",
    xuanji_life_answered_him:
      "On still nights a small paper boat sometimes drifts from Cloudpeak's spring toward the grove. Nobody asks what is written in it. Xuan Ji says it is a private correspondence, and very overdue.",
    xuanji_life_ask_first:
      "The Spring Heart is Xuan Ji's, and the Sovereign asks before he draws on it. He has never once been refused, and he has never once failed to ask.",
    shenyi_life_liege_rival:
      "Shen Yi and her Empress met as equals ever after, and stood at court like two blades set side by side. The Upper Court still argues about which of them bowed first. Neither did.",
    shenyi_life_pavilion_defied:
      "Shen Yi kept her sword and broke her oath to the Sword Pavilion fairly, by its own rites. The Pavilion's disciples come to Cloudpeak now to learn the third form, and there are dumplings in the rite.",
    shenyi_life_lie_confessed:
      "Once, Shen Yi's verdict overruled the Sovereign's, publicly, and he bowed to it. The case is cited in every court of second hearing as proof that no one stands above the record, not even him.",
    shenyi_life_lie_defended:
      "A beautifully written dissent hangs on the Shadow Hall's door, signed by Shen Yi, disagreeing with the Sovereign on the record. He passes it every morning. He has never once taken it down.",
    shenyi_life_sword_named:
      "Shen Yi's book of forty-six rites is still copied by hand. The third, for a judge who was wrong, is the one most students learn first.",
    qingmo_life_private_annal:
      "Somewhere at Cloudpeak is a plain notebook in plain ink, unbound, in the Chronicler's hand. Every morning one line is added to it, by choice. Nobody else has ever read it.",
    qingmo_life_qingcheng_allies:
      "The spymaster writes the plans and the chronicler writes what happened, and between them nothing at Cloudpeak goes unrecorded or unprepared. Gu Qingcheng still sends a bottle every new year. Now it comes with a note.",
    qingmo_life_qingcheng_rivals:
      "Gu Qingcheng and Qing Mo audit each other every season, the plans against the record, and both of them are sharper for it. Neither has ever caught the other out, and neither has stopped trying.",
    lingxiao_order_burned:
      "The sealed order for Ling Xiao's heroic death went into a brazier at Cloudpeak, unread by anyone else. He calls it the first order he ever refused, and the only one he never regretted.",
    lingxiao_life_no_score:
      "Ling Xiao's ledger of Go games stands on a shelf, spine in, at a hundred. Nobody has counted since. Both players claim to be winning.",
    lingxiao_life_legions_cloudpeak:
      "The Cloud Legions camp on Cloudpeak's lower ridge, under the Sovereign's eye, and their marshal reminds him every season why a throne's soldiers must belong to the people first. He has never yet had to remind him twice.",
    moqing_line_forgives:
      "The last disciple of the lost line tells the torchbearer's story under the nameless star, mouth to ear, to anyone who will listen. In his telling it always ends the same way: the founder forgave him.",
    moqing_life_refused_trial:
      "The Conclave of Dark Charts offered Mo Qing the post of Chief Astrologer and he turned it down to pour breakfast at Cloudpeak. The astrologers of the Nine Provinces learned to read without a master. He says that was the lesson.",
    huaqing_life_portrait_alone:
      "Twelve portraits hang in the Cloud Palace's long gallery: eleven men the Empress refused, and one she did not. Visitors who know the custom walk the row slowly and understand. The others simply think the twelfth man looks pleased.",
    huaqing_life_letter_private:
      "Wen Jue's last letter has never been read by anyone but the Empress. She keeps it in her sleeve, against her wrist, and when the court grows too sweet she touches it once, and the room goes quiet.",
    xinglan_line_kept:
      "Xing Lan still reads one line aloud before she sleeps, the same line every night: 'and the villain refused.' She says she will stop when it stops being true.",
    xinglan_line_given:
      "The line of starlight that read 'and the villain refused' belongs to the Sovereign now. In exchange Xing Lan keeps a line he gave her from a night no one wrote. Neither of them has ever told anyone what it says.",
    xinglan_life_readers_school:
      "Forty readers who were trained on the Script now teach everything except fate. Their first lesson is a long conversation about rice prices, the smell of rain and a dog named Turnip.",
    chiyue_life_spared_the_insolent:
      "A horned exile still pours the Matriarch's wine at every feast, and says 'pet' to the Sovereign of Cloudpeak with a bow, and has never once been eaten. The Abyss calls it the cruellest mercy in its history.",
    chiyue_life_challenger_kept:
      "The Fourth Monarch never died for Heaven. Shen Tianxu went home, or stayed to pour, depending on who tells it, and either way Azure Peak has a story it would rather not tell.",
    chiyue_life_law_kept:
      "The Crimson Eclipse keeps one law still: never pity the Matriarch. A white hall stands on the rim beside it, and only one person has ever been allowed inside.",
    luchen_reassured:
      "Years later, when Lu Chen's students ask what the Sovereign was thinking with Lin Feng beaten at his feet, he tells them the answer he was given: his sister. He has never once wondered whether it was the whole truth.",

    yunxi_kissed_again:
      "Yun Xi annotated every love poem in the Azure Mist library in a small, precise hand. Most margins say 'overstated'. A few, near the back, say only 'second reading: understated'.",
    yunxi_mo_destroyed:
      "Nothing of Elder Mo was left to bind or bury. Lin Feng's ring sits in a dish on Yun Xi's windowsill, an ordinary band of old jade, and she dusts it every morning without once looking inside.",
    yunxi_life_chilian_truce:
      "The Fairy of Azure Mist and the Demoness of the Gorge take tea together every spring now, at the border where the steam meets the mist. They still quarrel. They quarrel like sisters, and nobody in either valley dares point it out.",
    yunxi_life_chilian_frost:
      "Every year a jar of improper steam goes south from Azure Mist, frozen solid, and every year it comes back thawed with a ruder shape in it. Both women would be devastated if the other stopped.",
    yunxi_life_school:
      "The school in Azure Mist takes the orphans of every province. Lan'er wears the white-jade hairpin now and runs the mist-step classes, and the children call Yun Xi by her name, which was the whole point.",
    yunxi_life_valley_shared:
      "Yun Xi never gave up her valley. She shares it instead: the mist rises an hour late whenever the Sovereign is home, and the villagers have learned to plan their markets by it.",
    yunxi_life_feng_refused:
      "Lin Feng never climbed the hundred and eight terraces again. Every winter a parcel of medicinal roots arrives at the valley mouth in falling, downhill handwriting, and Yun Xi plants them without reading the card.",
    yunxi_life_stele_named:
      "The oldest stele in Azure Mist carries a name again, freshly cut and a little uneven. The children trace it with their fingers on festival days, and none of them believe it is ten thousand years old.",
    yunxi_life_stele_blank:
      "The blank place on the oldest stele in Azure Mist was never filled. Yun Xi sweeps around it every morning, and if a child asks whose name belongs there, she says it is being kept.",

    huaqian_kissed:
      "Attempt twenty-one is the only one Hua Qian ever wrote down. The slip of paper is folded inside her mask, behind the poem, and nobody has ever been allowed to read it.",
    huaqian_first_night:
      "There is still a knife under the Sovereign's pillow, engraved with his name. In all the years since, Hua Qian has never once had to use it, and she still checks it is there every night.",
    huaqian_life_cabal:
      "Ye Wan'er and Hua Qian never did deal with the saintess. They formed a society to discuss it instead, which meets on the roof once a month, has two members, and has never once kept minutes.",
    huaqian_life_sister_killed:
      "Hua Qian never speaks of the other Blood-Lotus girl. There are two plum trees on the cliff ledge now, and she waters only one of them, and visits both.",
    huaqian_life_yin_dead:
      "Cardinal Yin died in a white-jade cell with a petal blade, quickly, which was more than he gave anyone. Hua Qian never cleaned that blade again. She hung it over the Shadow Hall door, and the Hall's new disciples learn on their first day whose it was.",
    huaqian_life_yin_spared:
      "Hua Qian left Cardinal Yin in his white-jade cell without a cut, waiting for a blade that never came, and never went back to see what became of him. She says not coming was the cruellest thing she ever did, and the only one she is proud of.",

    xiewuyou_fire_refused:
      "The Azure Peak granary near Qingyun still stands. It is Cloudpeak's now, and every spring it sells rice to the three villages at cost, under a sign Xie Wuyou wrote himself: ‘Outbid.’",
    xiewuyou_column_redirected:
      "The last column of the Ledger of Fortunate Men is headed 'Redirected', and it is the longest. Half the courts of the Nine Provinces owe Cloudpeak something, and Xie Wuyou still knows exactly what.",
    xiewuyou_life_evening_plots:
      "Every evening the Sovereign and his strategist share a jar of wine and a plot. Most of the plots are never used, and both men prefer it that way.",
    xiewuyou_life_play_private:
      "The play that laughed at Heaven's heroes was never staged before the court. It ran in forty teahouses instead, and the children of the Nine Provinces still act out the scene where the lucky boy trips over his own destiny.",
    xiewuyou_life_capital_spy:
      "Xie Wuyou went back to the court that burned his house and served it as Grand Secretary for many years, magnificently. Every decree reached Cloudpeak before it reached the Emperor, and he came home every month to lose at weiqi.",
    xiewuyou_life_capital_refused:
      "The Imperial Court's offer of a Grand Secretary's seal was answered with a recipe for pickled radish. The court has never asked again. Its censors still check every letter from Cloudpeak for vegetables.",
    xiewuyou_life_pawns_told:
      "Xie Wuyou never again spent a person without telling his brother first. Ruan Ji, the talisman scribe he once risked, runs the Talisman Pavilion now, and still beats him at weiqi on the twenty-ninth day of every month.",
    xiewuyou_life_receipt_burned:
      "Heaven's receipt for the lightning on a cloudless night was burned in the Upper Citadel, two hands on one slip. Xie Wuyou has slept facing the window ever since, and says the view is better.",
    xiewuyou_life_annals_true:
      "The Annals of Ash were published in one true edition, unflattering where they had to be. Scholars still argue over the chapters where the Sovereign was wrong, which is exactly what their author intended.",
    xiewuyou_life_annals_two_books:
      "The Annals of Ash exist in two editions: a public legend sold in every province, and a sealed history in Cloudpeak's vault. Somewhere, a clever archivist has just found both, and has not slept for a week.",

    zhaolinyu_life_two_purses:
      "The Inner Pavilion still keeps two chests, as Zhao Linyu's mother once did, and both keys hang at Linyu's hip. Unlike her mother, she has never once had to ask, and she opens the Sovereign's chest whenever she likes.",
    zhaolinyu_life_bridge_refused:
      "Princess Feng Zhi waited on the Pearl Bridge until the lanterns burned out, and never invited the Concubine again. The two queens of the Metropolis still trade insults by tariff, and both of them keep the letters.",
    zhaolinyu_life_silver_hunted:
      "Zhao Linyu followed Cardinal Yin's silver all the way up, and the old men who minted it learned, one by one, what it is to be audited. Her father's page in the Ledger now ends in a second line of red ink.",
    zhaolinyu_life_silver_closed:
      "Zhao Linyu closed the account on the Cardinal's silver and never reopened it. She says it is the only debt she ever wrote off on purpose, and that it bought her more mornings than it cost.",

    liuqing_secret_bought:
      "The worst secret ever sold at the Pavilion's going rate, that the Sovereign plays the flute like a goose with a grievance, hangs framed in the Silk-Lantern Wing. Liu Qing has never let him near a flute since, and calls it the best bargain of her career.",
    liuqing_secret_gifted:
      "Liu Qing kept giving the Sovereign things for the rest of her life, as she warned him she would: secrets, mornings, a plain answer now and then. She never sent an invoice. She kept count anyway.",
    liuqing_life_listening_house:
      "Where the Jade Pavilion burned there stands a house that only listens. Nobody is sold there, everybody is paid, and every word spoken under its roof in the Metropolis reaches Liu Qing before dawn.",
    liuqing_life_network_private:
      "Liu Qing's lantern network never opened its books. Every lie told in the Nine Provinces is still told to her first, and she wears the whole whispering world like a necklace, for an audience of one.",

    baizhan_life_letter_burned:
      "Every year on the day the food came late at the Iron Gate, Bai Zhan writes a letter in his own hand and burns it at the crossroads shrine. The smoke goes north, where the road goes.",
    baizhan_life_letter_kept:
      "Bai Ke's last letter is no longer alone. A new one joins it every year, in big, careful, steadily better characters, and the bundle is wrapped in the same oilcloth as the spear.",
    baizhan_life_marshal_friend:
      "Bai Zhan and Yan Feiyan drink together once a year, under the rewoven banner, to the youngest name on the list. Neither has ever said more than ten words on the night. Neither has ever missed it.",
    baizhan_life_marshal_cold:
      "Bai Zhan and the marshal of the Iron Legion never drank together. They ride side by side when the banner calls, and nod once at the gate, and that is the whole of it, and it is enough.",

    fengzhi_life_bridge_crossed:
      "The brass line on the Pearl Bridge is worn smooth in the middle now, where two queens of the Metropolis have dinner on it once a month and argue about the wine.",
    fengzhi_life_bridge_held:
      "No queen ever crossed the Pearl Bridge. The brass line at its centre is polished every morning by guild order, and both halves of the Metropolis grew rich watching each other across it.",
    fengzhi_life_huaqing_pupil:
      "Every winter the Princess of the Metropolis goes up to the Cloud Palace to sit at the Empress's weiqi board. She has never once won a game there, and she has never once been happier to lose.",
    fengzhi_life_huaqing_rival:
      "Feng Zhi and Empress Hua Qing never became teacher and pupil. They became rivals instead, by letter and by tariff, and the two courts that study them still cannot say who is ahead.",

    yaoling_life_xiuyin_waiting:
      "Yao Ling waited, as she promised, and Xiu Yin said it first in the end: a single line of flute music, played very badly, under the herb terrace at dawn. The bamboo outside the Scripture Tower has been allowed to dry out ever since.",

    xiuyin_life_edit_restraint:
      "Xiu Yin can still read Heaven's grammar, and she still keeps her rule. In all the years since, she has written only lines she could sign beside her teacher's name, and told the people she loves before the ink was dry.",
    xiuyin_life_yaoling_unsaid:
      "The grey stone with the white ring still sits on Xiu Yin's desk beside the unfinished third movement. She finished the music, eventually. Yao Ling cried at the first bar and has never let her play it to anyone else.",

    guwen_life_apprentice_linyue:
      "Lin Yue learned the field medic's craft at Gu Wen's elbow, and kept crying at amputations, as he hoped she would. Her students still find his cramped notes in the margins of every text she hands them.",
    guwen_life_apprentice_orphan:
      "Ah Shu learned to read before she learned a single cauldron, on her teacher's orders. She runs the clinic at Cloudpeak's gate now, and lectures every patient exactly as long as he did.",
    guwen_life_cosigned:
      "The forbidden formula went out under two names, Shen Lian's and Gu Wen's, and the signature that once condemned her now vouches for her. A dried mushroom wrapped in silk sits framed in his clinic, and nobody is allowed to ask about it.",
    guwen_life_refused_sign:
      "Gu Wen never signed Shen Lian's formula. She published it anyway, under her own name alone, and it saved a great many lives without him. He keeps a copy on his desk, annotated in the margin: ‘Correct. I was too proud to say so.’",
    guwen_life_ledger_kept:
      "Mu Qingyang never learned that a forged ledger once named his teacher a thief. The key to the drawer that holds it hangs on Gu Wen's belt to the end, and he never decided whether keeping it was kindness or a lie.",
    guwen_life_recipe_burned:
      "Three hundred and twelve blood recipes from the Tribunal's archive went into a bronze brazier, title by title. Every cure that survived was copied for the Scripture Tower in Gu Wen's cramped hand, and physicians below the clouds still call them 'the Refused Volumes'.",

    // ── Chapter XI · Crimson Eclipse ──────────────────────────────────────────
    chiyue_pact_free:
      "Matriarch Chi Yue watched with an old rebel's eye to see what you would make of your promise, and has never said whether you kept it. Chi Lian visits her in the wound every new moon now, and the scar in the sky glows a little warmer for it.",
    chiyue_pact_feast:
      "Chi Yue took the Scribe's hand, the one that wrote her daughter's death, exactly as you promised, and it did not resist her. What she did with it she has told only Chi Lian. She went home to the wound with the look of a woman who has finally set something down, and stayed a terrible enemy to anyone who forgot what she had carried.",
    chiyue_pact_pen:
      "Chi Yue never got the pen, and never once complained. “He lied beautifully,” she tells Chi Lian, “and I got to see the ending,” and she counts it the best bargain of her thirty thousand years.",

    echoes_released:
      "The eight young men who were once heroes lived out their lives across the Nine Provinces and never met. On the same spring morning every year, all eight wake early for no reason they can name, and go outside to look at the sky.",
    echoes_harvested:
      "The Script's last sentence lives in you now, eight heroes' stories folded into one soul. Some nights you dream their victories, and wake knowing exactly how each of them would have killed you.",
    echoes_exploited:
      "The Echo guard marched ahead of your banner for as long as you had somewhere to go, perfect and silent and unwritten. Children in the Nine Provinces play at being them, and squabble over who gets to be the villain.",
    ch11_echoes_bestowed:
      "Eight women the Script once wrote as prizes carried eight heroes' destinies to the end of their days, and spent them on nothing it would have recognised: a school, a harbour, a hot spring open to anyone, a frozen lake kept smooth for skating. No ballad has yet managed to cast any of them as a reward.",

    // ── The Throne Audience (rulings: aud_<petition id>_<ruling index>, and the rulings’ own flags) ──
    aud_toad_eyes:
      "Elder Gama kept the Gorge’s steam vents for another two centuries, and every month of them a letter reached Cloudpeak so damp it came in a jar. He never once missed a hero passing through the Gorge, and never once left out the steam.",
    aud_aud_fogchill_1:
      "The valley road still keeps a festival for the winter the fog-chill broke, when Cloudpeak’s alchemists walked from hamlet to hamlet with baskets on their backs. Physician Gou is long dead, and is remembered chiefly for having slept through it.",
    aud_lantern_boatman:
      "Ah Shui rowed the marsh channel for whoever paid him until his hair went grey, and every passenger he carried was known at Cloudpeak by morning. Granny Hong’s lamps still drift past his boat each festival, and he still salutes them.",
    aud_amnesty_wardens:
      "Ma Six-Fingers’ old band became the road wardens of the valley, thirty grey threads looped once around yours, and their grandsons keep the road still. Nobody on it has been robbed in living memory, except by the tolls, which remain very fair.",
    aud_aud_amnesty_3:
      "Two ropes hung at the valley crossroads for a single summer, and the road has not needed a third in all the years since. Ma Six-Fingers’ tea house still serves the hangman’s blend, and the old men who order it do not say why.",
    aud_aud_fangdebt_3:
      "The deep galleries under the Metropolis gave up more cold iron that season than in any before or since, and the gangs who dug it never sang underground again. Their children still go quiet when a Cloudpeak steward passes the quarry gate.",
    aud_forgespy_double:
      "Azure Peak and the Upper Tribunal both forged a generation of blades on temper marks that were beautifully wrong, and never learned why the steel kept failing. Smith Tie hung the boy’s roll above his anvil, with the receipts from both buyers in the drawer beneath.",
    aud_aud_withered_1:
      "The white stones along the Bamboo Hollows stream are still there, worn round by a century of farmers and hunters arguing over them at dawn. Nobody remembers what the quarrel was about. The breakfasts have outlived it.",
    aud_pearls_heir:
      "The Tang heir raised at Cloudpeak went home to the Gorge as a man, with your seal on his letters and his mother’s pearls in his purse, and took back his father’s spring. The Tang house bowed to him. He has never once bowed to the Tang.",
    aud_aud_b_lamps_1:
      "The Sovereign’s Congregation still floats its lamps on the Gorge causeway, thousands of them now, before a shrine whose statue grows more handsome with every repainting. Its ledger reaches Cloudpeak each new moon, and so, more quietly, do the physicians’ bills.",
    aud_b_charter_bought:
      "The Righteous Alliance’s Pill Charter still sells medicine in the Gorge marshes under its old seal, and its elders still believe the seal is theirs. Every tenth pill pays down a debt to Cloudpeak that none of them remembers signing.",
    aud_aud_b_deserters_0:
      "The forty deserters who came down the southern pass patrolled the steppe roads in Cloudpeak grey for the rest of their lives, and paid Grandmother Ulan back one yak at a time. The last of the debt was settled by a grandson, with interest, in cheese.",
    aud_b_wager_duel:
      "Lord Tuoba Heng’s grandfather’s sword still lies at the bottom of the frozen lake, and Frostveil’s lords have paid their debts promptly ever since. Nobody in the north has challenged a man under Cloudpeak’s protection to a duel of honour again.",
    aud_b_surety_twelve:
      "Twelve banner-lords’ sons grew up at Cloudpeak and went home banner-lords themselves. The Ashen Wastes have seen no banner war in all the years since; it is hard to march on the house where you learned your letters.",
    aud_aud_b_millet_0:
      "Every harvest on the edge of the Ashen Blade Wastes, the villages scratch a crude Sovereign into the threshing floor, holding a very large sickle. Their children believe you reaped the whole plain yourself, and nobody has the heart to correct them.",
    aud_c_citadel_banner:
      "Starfall Citadel flew Cloudpeak’s banner for the rest of your reign, and the finest lenses in the heavens kept your seal on their brass. Astronomers still argue whether the stars look different through them; the grinders insist they do.",
    aud_c_citadel_ward:
      "Starfall Citadel kept its keys, its magistrates and its name, and one very small street that it named after you without asking. The street is still there. So is the city, which is rather the point.",
    aud_c_drafts_sheltered:
      "The drafts who came in out of the rain lived small, odd, finished lives: gardeners, clerks, a few very bad poets. Their children have stars of their own, and none of them has ever betrayed anyone.",
    aud_c_drafts_turned:
      "Two hundred unwritten Sons of Destiny walked back into the Echo hosts as yours. For as long as anyone remembers, every camp of the Echoes had someone in it who answered to Cloudpeak.",
    aud_c_keepers_returned:
      "The Library’s books went home to the people whose lives they were. Most were never opened. The few that were ended differently than they had been written, which is all anyone could ask of a book.",
    aud_c_keepers_read:
      "The Library’s books stayed shelved at Cloudpeak, and a few were read very carefully. For generations the great houses found that Cloudpeak already knew how their stories ended, and were remarkably agreeable.",
    aud_alliance_concord:
      "The Concord of Cloudpeak outlived everyone who signed it. No sect has marched on another since without a public hearing, and every hearing still opens the same way: with a reading of Envoy Lan’s steady signature.",
    aud_alliance_exposed:
      "The Alliance’s ledgers, read aloud at the foot of your stair, are taught in every righteous school now, as a warning. The word for a hypocrite in the Nine Provinces is still “a Conclave elder”.",
    aud_alliance_duel:
      "The banners furled at the foot of Cloudpeak’s stair were never unfurled against it again. The eleven exchanges of that dawn are a sword form now, and both sides teach it, each insisting their man was winning.",
    aud_alliance_broken:
      "The abandoned banners of the Bamboo Hollows rotted where they fell; the villagers made rugs of the better ones. The righteous sects never marched again. They also never forgave, and their annals call you by a name the children are not allowed to say.",
    aud_alliance_reformed:
      "The Conclave of seven still sits in a circle in the Bamboo Hollows, quarrelsome and slow, its annals open to anyone who climbs the hill. Cloudpeak has one seat and one voice, and has never once needed more.",
    aud_alliance_chair:
      "The white jade seal sat on the arm of your throne for the rest of your reign. The righteous sects kept calling themselves righteous; they simply sent their disputes, their tribute and their sons up your stair.",
    aud_alliance_dissolved:
      "The Righteous Alliance ended on your step, broken along an old flaw. Its sects knelt one by one and never again together, and the few who went east still preach against Cloudpeak to anyone patient enough to listen.",
  },

  realmFates: {
    azure_mist_valley: {
      ruled:
        "As Lord of the Azure Mist you climbed the hundred and eight terraces more times than you could count, until Yun Xi stopped waiting at the top and came down to meet you. The valley's mist still parts a step before you arrive, and the lotus springs have never once run dry.",
      allied:
        "Azure Mist stayed an honoured ally to the end, its springs open and its terraces tended by the same families as ever. Fairy Yun Xi still pours two cups whenever Cloudpeak's banner is sighted on the valley road.",
      dominated:
        "Azure Mist sends its tribute to Cloudpeak every spring, and Fairy Yun Xi delivers it herself, which she insists is only custom. The valley prospers under your banner, though its elders still bow a little too carefully when you pass.",
      destroyed:
        "Where the Script's sealed basin lay there is a dry bowl of stone that the valley children dare each other to cross. The springs around it ran on, and the mist still rises on the hundred and eight terraces; Fairy Yun Xi tends them as she always did, and has never quite forgiven you for not asking her first.",
      untouched:
        "Azure Mist was never drawn under any banner, and Fairy Yun Xi kept it as she always had: misty, quiet and a little outside the world. Travellers say a paper lamp is still set on the spring every evening, though fewer and fewer remember for whom.",
    },
    crimson_lotus_gorge: {
      ruled:
        "The Crimson Steam Throne has two seats now, and the Gorge still lays wagers on which of you wades into the spring first. Under its Lord and its Lotus Queen, the six rim sects have grown too charmed, too indebted and too frightened to remember they ever meant to invade.",
      allied:
        "Chi Lian's palace stayed open to you at every twilight, and the Gorge grew rich on cinnabar and hot-spring wine. She still raises a crimson goblet toward Cloudpeak whenever she is in a good mood, which is more often than it used to be.",
      dominated:
        "The Gorge flies Cloudpeak's banner from every rim and pays its tribute in Blood Orchids and lotus incense. Chi Lian rules it under you with open amusement, and never lets anyone forget that the choice was hers.",
      destroyed:
        "The tunnels Chu Tianming's backers dug were never reopened, and no peach tree has bloomed out of season in the Gorge since. The springs stayed warm. Chi Lian kept her palace and her wine, and toasts the day you broke her valley's leash, though she still tells guests you should have knocked.",
      untouched:
        "The Crimson Lotus Gorge stayed Chi Lian's alone, steaming, dangerous and governed by no banner but her own. The six rim sects still circle it, and she still keeps them too charmed to try.",
    },
    jade_merchant_city: {
      ruled:
        "As Lord Protector of the Metropolis you sat across the weiqi board from your princess for years, and no guild-master ever again left the spire certain he had won. Every manifest in the harbour bears two crests, and the coins carry two profiles.",
      allied:
        "The Metropolis kept its auctions honest and its harbour busy, and Princess Feng Zhi kept a chair waiting for you at the top of the ninety-nine stairs. She calls it a courtesy between sovereigns; the guilds note that she has it dusted daily.",
      dominated:
        "Metropolis taxes flowed to Cloudpeak in a steady golden river, and Princess Feng Zhi shared the ledgers as she had promised. The guilds grumble that the city has two masters; the princess answers that it has one, and lets them guess which.",
      destroyed:
        "The sealed treasury where the Script banked its heroes' windfalls stands empty under the Grand Auction, its doors left open so the city can see there is nothing in it. The stalls still open at dawn. Princess Feng Zhi audits the harbour herself now, and keeps a ledger in which your name heads the debt column, and the credit column, and she will not say which is longer.",
      untouched:
        "The Metropolis went on as it always had: lanterns, auctions and two queens who will not cross the same bridge. Its ledgers carry no line for Cloudpeak at all, which its merchants consider a missed opportunity.",
    },
    emerald_bamboo_sanctuary: {
      ruled:
        "The whole grove sang for its Matron's second spring, and as Lord of the Emerald Springs you learned to be given tea first and heard second. The springs run sweet, half the Alliance's pill gardens flourish on them, and the old cauldron stays cold in the storehouse.",
      allied:
        "Matron Xuan Ji's jade pass never left your sleeve, and the springs she keeps never turned bitter again. The Sanctuary still sends Cloudpeak the first spirit herbs of every harvest, wrapped in bamboo leaves.",
      dominated:
        "The Sanctuary's herbs fed Cloudpeak's alchemy halls for centuries, and Matron Xuan Ji kept its springs under your banner with quiet, unwavering care. She never called it submission; she called it choosing the one who saved her gardens.",
      destroyed:
        "The vein Heaven planted to ripen its favourite's pills was pulled out by the root, and the cauldron that fed on it rang once and never rang again. The village gardens below grow as they always did. Matron Xuan Ji teaches her apprentices to brew the slow way, and when they ask why there is a scar across the high terrace, she says your name and nothing else.",
      untouched:
        "The Emerald Bamboo Sanctuary kept its own counsel, its own springs and its slow, patient alchemists. Its groves still whisper in a dead man's formation patterns, and no stranger's banner has ever stood among them.",
    },
    frostveil_domain: {
      ruled:
        "Every ninth snowfall since, Frostveil has celebrated the wedding the stars did not write. As Lord of the Frost Crown you stand beside a Queen who still lets no one argue with her, except, now and then and only in private, you.",
      allied:
        "Frostveil's gates stayed open to you, and its Queen kept her crown and her own counsel. Leng Shuang never married anyone the stars suggested, and each winter she sends Cloudpeak a single snow crystal that never melts.",
      dominated:
        "Frostveil stayed bound to Cloudpeak by its Queen's own choice, and the Snow Guard marched under your banner whenever you asked. Leng Shuang ruled as fiercely as ever, and made sure every noble knew she had picked an ally, not a master.",
      destroyed:
        "The star-vein altar that chose Frostveil's heroes lies in pieces under the glacier, and no star-reader has proclaimed a destiny in the Queen's hall since. The herders keep their hearths and the court its gauntlets. Queen Leng Shuang rules as she always ruled, and keeps her blade sharp for the day you come to explain yourself.",
      untouched:
        "Frostveil stayed frozen, proud and unaligned, its Queen still unmarried and its nobles still afraid of her. The star-readers who once proclaimed her destiny have, wisely, stopped proclaiming anything.",
    },
    ashen_blade_wastes: {
      ruled:
        "The twelve banners became thirteen, and the Wastes still sing of the day their Thirteenth Banner-Lord was carried around the black glass on the legions' shields. Feng Ling's widows' ledger grows shorter every year, which she counts as the only victory that matters.",
      allied:
        "Feng Ling's fortress feasted in your honour every time you returned, and the Wastes stayed loud, armed and loyal. The wyrm forges still roar beneath the mountain, mostly now on Cloudpeak's orders.",
      dominated:
        "Feng Ling's banner stood beside yours to the end, of her own free will, and the legions of the Wastes marched wherever Cloudpeak pointed. She never surrendered to anyone; she simply decided, every morning, to go on agreeing with you.",
      destroyed:
        "The forges the Script lit for its war-god went cold and stayed cold, and no army in the Wastes has grown larger on the morning after a victory since. The smiths' own forges roar on. War-Queen Feng Ling still holds her twelve banners, and the mercenary songs curse the Sovereign of Cloudpeak in all twelve dialects, mostly for spoiling a good war.",
      untouched:
        "The Ashen Blade Wastes burned on without you, banners rising and falling in the black sand as they always had. Feng Ling still holds her volcanic fortress, and still has never surrendered to anyone.",
    },
    velvet_abyss_citadel: {
      ruled:
        "The Velvet Abyss has an Emperor-Consort at last, and its courtiers have learned to report every plot twice: once to their Empress, and once to you. Ye Mo still pours your wine herself, and Yan Luo's block beside the throne has begun to gather dust.",
      allied:
        "Empress Ye Mo's palace stayed open to you forever, as she had declared, and the Abyss went on being silk, smoke and teeth. She survived the ending, just as she intended, and sends you a fox-fire lantern every year to prove it.",
      dominated:
        "The Velvet Abyss ruled itself as Cloudpeak's partner, and Empress Ye Mo never let anyone call it anything else. Every whisper in the city reached your ears sooner or later, usually with her compliments attached.",
      destroyed:
        "The violet spires where the Script stored its demon-emperor's awakening never relit, and stand over the city like snuffed candles. The streets below went on being silk, smoke and teeth. Empress Ye Mo outlived the spires, as she outlives everything, and her court has a very long memory for who put them out without asking her.",
      untouched:
        "The Velvet Abyss went on as it had for twelve centuries: silk, smoke, teeth and an Empress who knows everything. No banner but her own ever flew over the obsidian throne.",
    },
    immortal_citadel: {
      ruled:
        "The Cloud Throne of the Upper Heavens seats two equals now, its treaty sealed twice and witnessed by the whole sky. The Verdict Stair has been scrubbed of the Tribunal's judgements, and Empress Hua Qing's finger moves the hall a little more gently than it used to.",
      allied:
        "Empress Hua Qing received you as an equal sovereign to the last, and the Upper Realm ruled its clouds without the Tribunal's ink. The stair from below stays open, and people climb it now.",
      dominated:
        "The Upper Heavens were shared between Cloudpeak and the Cloud Throne, as Hua Qing had chosen. The Tribunal's seal sits in your treasury, and no verdict passes the clouds without a copy reaching your desk.",
      destroyed:
        "The Tribunal's vein-ledgers burned in violet fire, and with them the treasury that paid for three thousand years of verdicts. The white jade avenues stand as they stood, emptier of judges. Empress Hua Qing rules the Cloud Throne from the same seat, and after three thousand years she has learned a new kind of patience: the kind that waits for no one's verdict.",
      untouched:
        "The Upper Realm floats on above the clouds, its white jade avenues quieter than before. Empress Hua Qing rules the Cloud Throne alone, and whatever she thinks of Cloudpeak, she has never said it aloud.",
    },
    starfall_celestial_court: {
      ruled:
        "The Co-Author of the Starfall Court and his Saintess spoke their vows from no chart at all, and the star-maidens still argue over what was said. The mandate charts gather dust, and the Court reads the margins now.",
      allied:
        "The observatory doors stayed open to you, and Saintess Xing Lan walked out of them whenever she pleased. The Grand Astrologer's broken charts hang in the Court's hall as a warning against taking the stars too literally.",
      dominated:
        "The Starfall Court stands beside Cloudpeak, its mandate charts redrawn in your hand. The Nine Provinces still read their destinies from those charts, and none of them notices how kindly the stars treat Cloudpeak.",
      destroyed:
        "Every chart in the Starfall Court went dark, and stayed dark. The broken astrolabe pillars drift at the edge of the sky, and the stargazers who served them learned to read an ordinary night. Xing Lan watches it from her observatory, unwritten, and has not decided whether to forgive you for setting her free without her leave.",
      untouched:
        "Grand Astrologer Heng kept the Starfall Court to the letter of Heaven's mandate long after the mandate stopped meaning anything. His astrolabes still turn and still predict, and are more wrong every year.",
    },
    crimson_eclipse_abyss: {
      ruled:
        "You and your Matriarch were wed over the wound at the moment of total eclipse, before every power that ever tried to close it. The court beyond the sky still drinks eclipse-wine and duels for its seats, and its one law has a second clause now: never pity the Lord of the Torn Sky either.",
      allied:
        "Matriarch Chi Yue's covenant with Cloudpeak held, and her scarlet palace beyond the sky stayed open to your court. The exiles of every era gather there still, and toast your name with the wine they once poured for her rebellion.",
      dominated:
        "Chi Yue shared the Eclipse with you as she had chosen, and the wound in the sky became the road between your sect and the edge of everything. Her court of exiles obeys you, mostly, and she finds that hilarious.",
      destroyed:
        "The blood-core the Script used to raise the Echo Legion is gone, and the scar in the sky has faded to a thin pink line. Its people stand under an ordinary red dusk, free of a war written for them. Matriarch Chi Yue survived, of course, as she survives everything, and the immortal courts still speak of what you did there only in whispers.",
      untouched:
        "The Echo Legion broke itself at last against Chi Yue's scarlet walls, as everything eventually does. The Matriarch rules her wound in the sky alone, outliving one more era out of spite.",
    },
  },

  closing: {
    ending_pen_broken:
      "No one writes your ending now, not even you. One evening you sit by the old Spirit Vein where you first woke, and it hums beneath you, faint and loyal, as if asking whether you would like to begin again.\n\n*The wheel turns.*",
    ending_script_devoured:
      "Even a god grows hungry for a story he has not read. From the seat where the Scribe once sat you look down at the Nine Provinces, and feel the old wheel stir beneath it, offering you the first page again.\n\n*The wheel turns.*",
    ending_pen_kept:
      "Every story ends well now, which is exactly the trouble with them. One night you take the pen from your sleeve, turn it in the lamplight, and wonder how you would fare on a blank page.\n\n*The wheel turns.*",
  },
};
