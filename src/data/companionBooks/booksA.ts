// Book prose A (“Her story”): linyue, waner, qingxue, shenlian, ruoxi, qingcheng, sutang.
// Parts follow her bond scenes (types.ts); each part's text knows only what came before it.
import type { CompanionBookText } from "./types";

export const BOOKS_A: Record<string, CompanionBookText> = {
  linyue: {
    title: "Not Anyone's Ending",
    prologue:
      "Lin Yue grew up in exile at her brother's side, knitting his broken bones with a Gentle Dew vein before she could read, and for years she was only the quiet girl who boiled the medicine at Azure Mist. Nobody told her that the Script had already written her last night: a death in her brother's arms, so that his grief could wake his blood. She came to you in the rain, up the last broken steps of Cloudpeak's gate with a bruised wrist and torches laughing below her, and through your Fate Sight her thread was red, bound to her brother's, with a black knot pulled tight a hand's breadth from her wrist.",
    parts: [
      {
        title: "The Pulse That Wouldn't Count",
        text: "She could not pay you, so she took your pulse instead, and held your wrist far longer than any diagnosis needed. Whatever you told her that night about the thing you kept looking at on her wrist, she decided to stay alive out of stubbornness. Then the accidents came: a roof beam cracking over her sickroom, the terrace well turning bitter overnight, and every time you were there a breath before the Script. Somewhere between the mended eaves and the purging tonic, she began brewing medicine with you in mind.",
      },
      {
        title: "Forty Jars of Bitter Medicine",
        text: "You drank her worst tonic to the dregs without a grimace, and something in her settled for good. She asked for the sickroom next, tied back her sleeves with a strip of bandage and planted her feet in its doorway: a healer standing her ground among forty jars, not a victim waiting in bed. The summer turned wet, and you both kept finding reasons to be out on the herb terrace when the storms rolled in.",
      },
      {
        title: "Lightning at the Lotus Rites",
        text: "She called the kiss medicine, and you did not argue with the physician. But the Script had not given up on its page, and the black knot in her thread drew taut as the Azure Mist lotus rites came near: the springs that raised her, where her brother would be standing in the crowd. You read what Heaven had written for that terrace, and you went anyway.",
      },
      {
        title: "A Date Circled in Black",
        text: "The lightning left your sleeve smoking and her thread cut clean through, and she fell asleep with two fingers on your pulse, as if to make sure it stayed. She had seen her brother standing in the crowd like a man waiting for his cue, and she had begun to understand what she had been written for. There was still Lin Feng to answer for, and somewhere ahead a date the Script had once circled for her in black.",
      },
      {
        title: "Flameberries on the Terrace",
        text: "The night that was meant to end her ended at dawn instead, with Lin Yue wrapped in your inner robe, sleeves past her fingertips, pretending to sleep so you would not leave. Her sentences grew shorter and firmer after that, and she stopped glancing at her wrist when the thunder came. She planted Flameberries on the terrace where she had once waited to die, and told everyone she meant to be there to pick them, and Su Tang, who hears everything, began quietly pricing red cord.",
      },
      {
        title: "The Long Herbal",
        text: "The black knot was gone, and in its place ran a colour the Heavenly Script had no word for. She stopped writing her herbal in a hurry: she meant to fill it plant by plant, drawn from life, and finish it only when she was very old, and she asked you to help her grow old. The years that followed were her answer to everyone who had written her as a tragedy: a clinic by the river, a fever chart with a single entry, and Flameberries fruiting every summer, just as she had promised.",
      },
    ],
    epilogue:
      "They wrote her as an ending. She became the happiest woman on Cloudpeak out of spite, and the herbal is still, gloriously, unfinished.",
  },

  sutang: {
    title: "A Name She Chose",
    prologue:
      "Su Tang was left as a baby on the steps of an Azure Mist tea house and raised among kettles, ledgers and drunk inner disciples, where she learned that a maid is furniture and furniture hears everything. She sold whispers to anyone who paid, and the only person she never sold was Lin Yue. The morning after her friend reached Cloudpeak, Su Tang came up the steps behind her with a tea chest on her back, a wooden ladle held like a sword, and a list. Through your Fate Sight her thread was plain grey: the Script had not even troubled to give her a name.",
    parts: [
      {
        title: "Cloudpeak's Ear",
        text: "You read the gold-sashed name on her list first, and she decided on the spot that she was going to like working for you. You gave her the old gate kitchen and one rule, never to sell anything about Lin Yue, and she bit the key like a coin before tucking it into her collar. Behind new bamboo screens she poured for everyone who climbed the mountain, and by evening she knew who thought you a saint, who thought you a fraud, and who was sleeping with whose wife. It was only a matter of time before she wanted something from you in return.",
      },
      {
        title: "The Mole in the Kitchen",
        text: "Your one secret was that you could not whistle, and she tested it at every breakfast. Then someone in the outer court began passing notes to Lin Hao, and you watched her work: marked tea leaves, a forged letter for bait, outer disciple Feng caught at the third bunk from the door, and a request for a bonus, payable in ribbons. Somewhere in those weeks she told you, in very short sentences, about the worst secret she ever sold, and started a page in her ledger for the things that made the Sect Master laugh.",
      },
      {
        title: "One Harmless Powder",
        text: "She kissed you on the gate-kitchen steps and called it the first thing she had ever owned that was not for sale, then threatened ruin if you told anyone but Lin Yue. For a while she hummed over her kettles like a girl with a fortune in her sleeve. But the people who used to buy her whispers had not forgotten her, and the Script, which had never bothered with the maid, was still very interested in the maid's best friend.",
      },
      {
        title: "People Nobody Looks At",
        text: "She switched the pots, caught the buyer, and afterwards sat on the kitchen floor and told you she had not even thought about the money. Late that night, with the kettle cold, she gave you the one secret she had never shown anyone, a scrap of paper with a single name on it, and you told her a name is something you choose; she made you say it again, slower. Not long after, she began looking at the maids, porters and ferrymen of the Nine Provinces the way other people look at a map.",
      },
      {
        title: "Whose Tea You Drink",
        text: "The kettle boiled dry that night, and in the morning she served the whole outer court with a smug little hum and a kiss-bruise she did not bother to hide. Forty-one teahouses, nine ferries and the Azure Peak Saintess's laundry reported to her chair in the Shadow Hall, and you had called it brilliant, a word she meant to keep until she died. The outer court had a fresh rumour by noon, and for once Su Tang had started it herself: that the maid with no family name would soon have silk to trip over.",
      },
      {
        title: "The House of Found Names",
        text: "She tied one of her absurd ribbons around your wrist in trade for the phoenix one, so that everyone would know whose tea you drink. Silk hems and three maids of her own changed nothing about the kettle: she still poured for you herself, and forbade anyone else to touch it. Then one night a baby girl was left on the steps of one of her teahouses with no note at all, and Su Tang, who had once been that baby, decided what a family name is for.",
      },
    ],
    epilogue:
      "The Script never troubled to name her. She chose a name of her own, gave it to every child left on a doorstep, and wrote yours beneath it, underlined.",
  },

  waner: {
    title: "An Encore in Crimson",
    prologue:
      "Ye Wan'er was the unacknowledged daughter of a Crimson Moon marquis, raised in a house where every smile hid a knife, and she had poisoned two suitors and ruined a minor sect mostly out of boredom. The Script had a page for her too, the wicked seductress who drugs Lin Feng and dies on his sword as a lesson, and your Fate Sight showed it to you, black and short. She saw none of it. The morning after Lin Yue came, she sat on your half-collapsed gate wall under a red parasol, swinging one bare foot and eating your only peach, and told you she had come to see the liar for herself.",
    parts: [
      {
        title: "The Critic on the Wall",
        text: "You let her sit on the rotten beam until the breath before it cracked, and she dropped to the flagstones laughing and decided on the spot that she was staying. She took the east courtyard and your travelling funds on the single condition that she ask before killing anyone, and appointed herself your only honest audience, along with your second-best teacup. Her first gift was three Azure Peak elders, each signing a confession against the other two, and she would not leave your desk until you said you liked it.",
      },
      {
        title: "A Hundred Concubines' Children",
        text: "Everyone else got the mask; Wan'er got the rehearsal, and she reviewed every performance from behind a screen, docking marks for an overdone sigh. She told you about her father's house as if it were a comedy, and laughed only in the wrong places. And she watched you the way she watched the frost saintess's sword forms at dawn, which she denied doing, until the night she asked why you looked at her as if you already knew how her story ended.",
      },
      {
        title: "A Poor Dramatist",
        text: "On the wall where you first met, you told her exactly what you would do if she betrayed you, down to the dry well and the lantern left burning at its top, and she kissed you for the detail. Your heartbeat never changed under her hand; she bit your lip for that. She had drafted a revenge on Heaven in three acts by then, and Heaven, being a poor dramatist, was about to hand her a stage.",
      },
      {
        title: "Free of the Script",
        text: "She came home from Qingyun Border Market at dawn with Lin Feng's jade token swinging from her finger, having left him a love letter signed in your sect's name. Then, on the roof one night without her fan, she asked whether you would keep her if she ever stopped being interesting, in a voice she had never heard herself use. With her black thread snapped she had to choose what to be for the first time in her life, and behind her chamber door she had been rehearsing something for weeks.",
      },
      {
        title: "Not the Audience",
        text: "She forgot every line she had rehearsed, called it a terrible performance, and demanded an encore. After that she stopped calling you ‘my saint’ when you were alone: the mask, she said, was for audiences, and she was not the audience any more. Visiting elders began to notice a woman in crimson who never quite left the edge of your hall, smiling like someone waiting for her cue.",
      },
      {
        title: "A Company of Wicked Women",
        text: "She tied the crimson ribbon around your wrist instead of her own, and somewhere in the hall a visiting elder decided to leave early. Devotion did not make her any less wicked; it only gave the wickedness a direction. She knelt to serve you in public and stole your cushions in private, and one midnight she unrolled a list across your desk of every woman Heaven had written as a cheap villainess, one scene and a moral, and asked you to help her recast them all.",
      },
    ],
    epilogue:
      "Ye Wan'er gave up writing endings. The play simply goes on, every night, with the same two leads, and she has not been bored for a single day of it.",
  },

  qingxue: {
    title: "The Sword That Chose",
    prologue:
      "Su Qingxue was six when a demonic raid burned her border village, and the Azure Peak elders found her alive under a frozen well-lid, already holding a kitchen knife like a sword. They raised her as the Righteous Alliance's shining example, and she believed in that Alliance with everything she had. She came to your Scripture Tower with a writ of inspection and a frost sword laid across her palm, and through your Fate Sight a bright red thread ran from her heart toward the valley where Lin Feng trained; she had no idea it was there.",
    parts: [
      {
        title: "Inspection, Day One",
        text: "You opened every shelf for her, and she searched for an hour, found nothing, and declared it the most suspicious thing she had ever seen. She stayed to watch you, for the Alliance, as she said twice, and her notebook filled with entries she did not know how to file. When her frost blade began to chip and Azure Peak left her letters unanswered, your forge rebuilt it in a day; she thanked you, and informed you that it changed nothing.",
      },
      {
        title: "Before the First Snow",
        text: "Twenty entries and not one wrongdoing: she snatched the notebook back, crimson to the ears, and the stray cat went on liking her regardless. You corrected her seventh stance with one finger, and she did not sleep properly for some time, which she maintained was unrelated. She started a second notebook after all, not for the things she liked about you but for questions about her own sect, and it was already the longer of the two when the Grand Elder's letter came.",
      },
      {
        title: "The Page in the Snow",
        text: "Nothing had happened, she said; it was a tactical error and you were not to mention it, and then she stopped at the arena gate and touched her lips. The Alliance still meant her for Lin Feng, and the Script still meant her to fall for him in the snow, rescued at the Azure Mist lotus rites. You had read that page long ago. All you had done about it was make sure, weeks before, that her seventh stance had no opening.",
      },
      {
        title: "The Saintess Token",
        text: "Lin Feng arrived with his heroic speech half spoken and found her standing over three disarmed ‘demons’, and the seal on one of their tokens was Azure Peak's own. That night she sat with her sword across her knees until the stars came out, asking whether even the raid had been written, and told you to stay until she said go, and never said it. There remained the Grand Elder, and the Saintess token she had carried since she was a girl.",
      },
      {
        title: "The Sword by the Door",
        text: "She slept that night with her blade on the far side of the room for the first time since she was six, and at dawn you found her at the window in your inner shirt, practising the seventh form badly and smiling at nothing. Her sword moved to a stand by the door, not the bed, for reasons of tactical positioning. She refused, in advance and in numbered points, any ceremony that involved a ribbon.",
      },
      {
        title: "The Village Above the Well",
        text: "You crossed blades once at dawn, edge to edge, the old vow of equals, and she promised to duel you twice for any lie. A woman who had walked out of Azure Peak still meant to protect people, and before long she sat beside you on the arena steps with a map in her notebook: a border valley, a ring of burned foundations, and a well drawn with special care. The notebook beside it was titled ‘Observations: Partnership’, and point two was underlined.",
      },
    ],
    epilogue:
      "They wrote her as a prize for a boy, saved in the snow. She lifted the well-lid herself, and every dawn since she has met you in the arena, sword drawn, as your equal.",
  },

  shenlian: {
    title: "A Better Fire",
    prologue:
      "Shen Lian was the brightest disciple of Grandmaster Ling Su, and together they refined pills with two cultivators breathing through one furnace, which the elders of Bamboo Sanctuary called indecent. When her master died they burned her notes, expelled her, and announced that the Nine-Phoenix Cauldron had been lost in a landslide. Twenty years of wandering later, the smell of your botched Qi-Gathering Pill drew a woman in emerald silk straight past your gate guard, and she informed you that whoever taught you alchemy should be flogged.",
    parts: [
      {
        title: "Your Fire's Too Hot, Child",
        text: "You adjusted her fire by a hair and named her master's breath, which no one alive should have known, and she decided at once that she had to stay and find out how. She reorganised the Alchemy Hall overnight, called it a disgrace, and began writing out twenty years of burned formulas from memory, with ink on her fingers and her cheek; when you wiped it away with your thumb, she knew she was in trouble. She declared your circulation medically interesting and scheduled you for nightly examinations, which she conducted with enormous dignity until the seventh night.",
      },
      {
        title: "A Furnace for Two",
        text: "You took her pulse while she slept and caught it doing something unprofessional, and she never quite forgave you for stealing her line. She told you about her trial in her driest voice, and stopped making jokes only when she reached Old Gu. Then she began preparing the first dual-qi elixir in twenty years, the formula that had cost her everything, and it needed a second pair of hands.",
      },
      {
        title: "A Gold Thread",
        text: "Six hours across the cauldron with your palms against hers, and she learned that you cannot lie to someone whose qi is inside your meridians; the dose she kissed from your lip, she admitted later, had been perfect. She caught herself touching her own wrist all day. But Bamboo Sanctuary had a new prodigy that year, and you had already seen his thread: gold, and heavy with something that was not his.",
      },
      {
        title: "Ling Su's Note",
        text: "The retrievers left without her notes and with several new phobias, and she learned that her master's cauldron had never been lost at all, only handed to a boy because a story wanted him to have it. That night you read Ling Su's last note aloud to her, slowly, and she went to bed as she was told. She would not chase the Nine-Phoenix Cauldron like a beggar, she decided at the furnace at midnight, very calmly. She had other plans for the forge, and for a locked door.",
      },
      {
        title: "Physician Unrepentant",
        text: "At dawn there were two gold pills in the new cauldron, and she was asleep across your chest with her hair everywhere. Soon a jade box of perfect pills went down the mountain to Bamboo Sanctuary, unsigned, and Gu Wen wrote back to ask, very stiffly, what was in them; she never answered. The Inner Pavilion had a phoenix ribbon waiting for her, and she let it be known that she would receive it in the Alchemy Hall or not at all.",
      },
      {
        title: "The Twin Furnace Lineage",
        text: "Expelled for indecency, elevated for it: she tied the ribbon around her waist and told you to write to the Sanctuary that she had never been less sorry. She explained to the Inner Pavilion's weeping steward, with diagrams, that a consort of the Nine Tripods sleeps by the furnace. And one midnight, sitting on the rim of the twin cauldron and swinging one foot as no woman of a hundred and forty should, she told you she wanted a lineage, with her master's forgotten name at the head of its tablet.",
      },
    ],
    epilogue:
      "Twenty years they called her shameful. Now Ling Su's name heads a tablet at Cloudpeak, children from the border villages bank the fire without blushing, and she still checks your pulse every night, purely clinically.",
  },

  ruoxi: {
    title: "Unbowed Frost",
    prologue:
      "Bai Ruoxi was raised to inherit the Bai clan of Frostveil and its Shattered Glacier art, her grandmother's life's work, until her elders gave the art away to a wandering swordsman as a ‘chance encounter’ in the snow and named her a traitor for objecting. She fought her way south through thirty-one masters, losing to none and trusting none, and it was a long while before she understood that none of them had truly tried. She came to Cloudpeak to challenge the master of its new arena, and three exchanges later she was still deciding whether she had lost.",
    parts: [
      {
        title: "Again. Tomorrow.",
        text: "You turned her glaive flat on the third exchange without drawing, and she wrenched it out of the stone and demanded a rematch every day until you did. She took the left flank and your weapon rack, which was good, which was not a compliment but a fact. She sent Frostveil a letter four characters long and very rude, and when the strength she gained against you outgrew her northern glaive, she thanked you for its new haft as though losing a tooth. On the wall beside her rack, chalk marks began to appear.",
      },
      {
        title: "Fourteen Duels, Seven Each",
        text: "Forty-eight marks, then forty-nine, and you had asked her what she would do with a blank wall, and she had frowned at it like a weapon she had never trained with: a question that was not a challenge. She told you why she had walked south in eleven short sentences, then challenged you before you could reply. Then a letter came from Qin Shuang, as one did every season, insulting and affectionate in equal measure, and this one had a postscript.",
      },
      {
        title: "Sixty-One",
        text: "One point on the sixty-first spar, and she claimed her prize like a strike and marched off insisting it had been a duel, her ears bright red. She had told you all of it by then, in short hard sentences, and she leaned on you the way one leans on a wall. And Frostveil, which had thrown her out, had begun to remember that it once had an heiress.",
      },
      {
        title: "What Comes After",
        text: "You let her fight the envoys she could see and dropped the archers she could not, and her fist-salute was the first she had given anyone since Frostveil. She let you bind her forearm on the arena steps, rigid as a post, and asked you to teach her how to fight the story. She would not beg for her grandmother's art back; she meant to write a better one. And the chalk marks on the wall had never been so many.",
      },
      {
        title: "A Clean Wall",
        text: "She wiped every chalk mark away with one sweep of her palm, chose, and won the dawn spar after as well, because you were still distracted. The new manual was called Unbowed Frost, and you were on page nine, which she had forbidden you to read in front of her. In the end she let you, and lost the next dawn spar herself, and forbade anyone to mention it. She still wanted the right flank, and she had said so from the first day.",
      },
      {
        title: "The Open Ring",
        text: "Left flank, right flank, same side: she planted her glaive beside yours before the whole sect and said ‘Dao Partner’ like a stance she was testing. She still challenged you every morning, and still won sometimes, and when she won, winner chose. One morning she was not in the arena at all; you found her on its lower terrace, where the road from the Nine Provinces climbs to your gate, drawing a circle thirty paces across in the dirt.",
      },
    ],
    epilogue:
      "Her grandmother's art was given away, so she wrote a better one and lost to someone stronger every morning, and learned. There is one chalk mark on the clean wall now, and only you know what it counts.",
  },

  qingcheng: {
    title: "Terms She Wrote Herself",
    prologue:
      "Gu Qingcheng was Empress Hua Qing's favourite lady-in-waiting at fourteen and her political gift at sixteen, presented to the Patriarch of the Upper Tribunal, who wanted nothing from her but her handwriting. For nine years she copied his cipher ledgers by lamplight, and at twenty-five she walked out of the Citadel with half of them sewn into her phoenix sleeves. She came to your gate at sunset in a lacquered sedan chair borne by Upper Court guards in disguise, a red-bound ledger under her arm, to see whether you were worth the investment.",
    parts: [
      {
        title: "Due Diligence",
        text: "You looked at her bearers' feet before her face, and she raised her price on the spot. You gave her the upper lantern wing and a contract with one clause, never to sell you, and she accepted it with two cool fingers pressed to your collarbone like a signature, warning you that she charged interest. By the time the first page of the red ledger came clear, Corrections paid for in years of life, she had noticed that you read the cipher faster than she did, and did not look surprised once.",
      },
      {
        title: "Twenty Drops of Amber",
        text: "You let thieves steal just enough rice to walk you to their buyer, and she found it the most attractive thing she had ever seen in a man. Every evening she poured amber wine over her fingertips and you caught the drop, and she kept the tally in the margin of her most secret ledger; one night she showed you the rule written at the top of her own: never property. Deep in the oldest of the Tribunal's books, copied forward through ten thousand years of clerks, there was an entry she had never understood, and she had begun to suspect you could read it.",
      },
      {
        title: "Interest Due",
        text: "She named the price of a kiss and you paid double, on purpose, so that she would owe you, and she had never been in debt to a man in her life. She called you ‘my lord’ now when you were alone, as if signing a contract she had read very carefully. Eighteen years she had waited to send the Empress a bill, and it seemed that half the powers of Heaven were about to come and collect her ledgers at once.",
      },
      {
        title: "Closed for the Day",
        text: "The harbour burned for two nights while the Empress's guards and the Cardinal's men settled the bill with each other, and she watched from a rooftop with a cup of amber wine. Then she told you about the birthday she had spent being fitted for a ribbon, and woke to an empty desk and a line in your hand on the Shadow Hall door. She had every page of the stolen ledgers by heart now. A woman who had been property for nine years began, very carefully, to draft terms.",
      },
      {
        title: "The Fourth Clause",
        text: "She dictated the terms of the first night and you fulfilled every one, then added a few of your own; by dawn she was in your robe, correcting the grammar of your correspondence. Her contract soon had a fourth clause in your handwriting, and she made no attempt to remove it. The court expected a concubine's ribbon for her. She had already drafted something else, with two spaces for seals, and rewritten it eleven times.",
      },
      {
        title: "The House of Returned Gifts",
        text: "Equal shares, equal votes, equal risk: she pressed her seal beside yours over the brazier and warned Heaven that she had already bought every page it meant to write on. She opened the household accounts of a Dao Partnership in three columns, and kept looking at the third. Then she laid a plain grey book on your desk, nearly empty, holding a dozen names: women given away as gifts, as she had been, whom nobody had ever thought to account for.",
      },
    ],
    epilogue:
      "Gu Qingcheng belongs to no one, and chose you anyway: the most expensive thing she ever gave away. Heaven's oldest ledger still reads ‘Cloudpeak: Corrected’, but there is a line beneath it now, in her hand.",
  },
};
