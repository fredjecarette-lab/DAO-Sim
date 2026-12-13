// Her book's small passages (types.ts, CompanionBookFlavour): the lead-in to her reply when you give her gifts, and
// how each kind of gathering opened from her side. A: linyue, waner, qingxue, shenlian, ruoxi, qingcheng, sutang,
// luchen, hanfeng, yunxi, mingyue, huaqian, xiewuyou, chilian.
import type { CompanionBookFlavour } from "./types";

export const FLAVOUR_1: Record<string, CompanionBookFlavour> = {
  linyue: {
    gifts: {
      one: [
        "You found her on the herb terrace with her sleeves tied back in a strip of bandage, and held out {item}. She wiped her stained fingers twice on her apron before she would take it, and only then looked up to answer.",
        "{item} reached her in the sickroom, between one patient's fever and the next, and she set it on the shelf among her jars of tonic as though it might need tending too. She apologised for keeping you waiting, and then she told you what she thought.",
      ],
      many: [
        "Over those days {items} found their way to her medicine table one at a time, and she folded each into clean paper as carefully as she pressed flowers between the pages of her scriptures. When at last she spoke of them, it was of one in particular.",
        "You kept arriving at the herb terrace with something in your sleeve, {items}, until she began to listen for your step on the stairs. She thanked you for each of them by name, and for one she found more to say.",
      ],
    },
    gatherings: {
      banquet:
        "Lin Yue came to the banquet with her sleeves still smelling of the herb terrace, and took the seat nearest the door in case a patient needed her. She watched the wine go round and quietly counted everyone's cups, the way she counted a pulse.",
      hotspring:
        "She waded into the spring a little at a time, testing the heat with the inside of her wrist as if it were a child's bath, and settled where the steam was thickest. Within a few breaths she had stopped apologising for being there.",
      council:
        "Lin Yue brought a basket of bandages to the war table, because in her experience councils ended in fighting, and sat with it on her knees. She did not speak first, but when she spoke it was about who would be hurt.",
      tryst:
        "Lin Yue came to the night with her hair unbound and a sprig of something fragrant tucked behind her ear, and stopped just inside the curtain, breathless, as if she had climbed the whole mountain. Then she crossed the room, found your wrist, and did not let go of it.",
    },
  },

  waner: {
    gifts: {
      one: [
        "Wan'er accepted {item} as an actress accepts a bouquet thrown from the stalls, with one hand and a slow look, and held it up to the lamp as if checking it for a hidden blade. Then she gave you her review.",
        "You found her sitting on your desk, as usual, and set {item} in her lap instead of asking her to move. She considered it, and you, for a long and amused moment before she spoke.",
      ],
      many: [
        "Over those days you kept leaving things where she would find them, {items}, and she began to treat each one as a scene in a play whose plot nobody had told her. Being Wan'er, she had opinions about the direction.",
        "She lined up {items} along the edge of your desk like props waiting for their cue, and walked past them with her fan the way a director walks a stage. Then she delivered her notes.",
      ],
    },
    gatherings: {
      banquet:
        "Wan'er arrived when every seat was taken, as she always meant to, and took the one with the best view of everyone else. She spent the first course watching the guests as she watched a play, smiling at the parts she thought were badly acted.",
      hotspring:
        "Wan'er draped herself along the warmest stretch of the rim with a cup of spiced plum wine and her hair pinned high, playing the part of a woman entirely at her ease. Through the steam she kept a close eye on who was looking at whom.",
      council:
        "Wan'er did not sit at the council table; she sat on it, at the corner nearest you, swinging one bare foot above the map. She heard out every plan with the look of a critic at a dress rehearsal, waiting for the line that would ruin it.",
      tryst:
        "Wan'er had dressed for the night as if for an opening, in crimson that caught every candle, and then let the curtain fall behind her without making an entrance at all. She was smiling like a woman who, for once, had no script.",
    },
  },

  qingxue: {
    gifts: {
      one: [
        "Su Qingxue received {item} with both hands, as Azure Peak had taught her to receive a writ, and examined it with the care of someone looking for the catch. When she answered, it was in the voice she kept for inspections.",
        "You left {item} on the arena steps beside her scabbard after the dawn forms, and she pretended not to see it until her blade was clean. Then she picked it up, wrote something in her notebook, and turned to you.",
      ],
      many: [
        "Over those days her notebook acquired a new heading and a list beneath it, {items}, each entry dated and none of them filed anywhere. She read the list back to you without expression and then, unprompted, added a remark of her own.",
        "She could not account for {items}, which kept appearing at her door with no request attached, and she did not trust what she could not account for. So she came to ask you directly, which was how she preferred everything.",
      ],
    },
    gatherings: {
      banquet:
        "Su Qingxue sat at the banquet as she sat everywhere, back straight and sword within reach, and drank snow-petal jasmine tea while the others drank wine. She did not laugh at the first joke, but those watching closely saw her consider it.",
      hotspring:
        "Su Qingxue came to the spring last, having first walked its edge once as if inspecting a perimeter, and laid her frost sword on the stones within reach. Only then did she step into the water, and let her shoulders come down a little at a time.",
      council:
        "Su Qingxue arrived at the council with her notebook already open and three questions written in it, numbered. She stood until you sat, then sat very straight, and studied the map as though it might be lying to her.",
      tryst:
        "Su Qingxue came with her hair unbound and set her sword down by the door with great precision, as though its placement were the only matter at hand. After that she said very little, and her ears, scarlet to the tips, said the rest.",
    },
  },

  shenlian: {
    gifts: {
      one: [
        "Shen Lian took {item} without looking up from the furnace, weighed it in an ink-stained palm and sniffed it, as she did every reagent that crossed her bench. Only when she had judged its quality did she turn to judge you.",
        "You set {item} on the corner of her bench among the crucibles, and she made you wait out a whole refining before she so much as glanced at it, because a furnace waits for no one. Then she wiped her hands and gave her verdict in her driest voice.",
      ],
      many: [
        "Over those days the corner of her bench filled with things you had left there, {items}, and she catalogued them as she catalogued reagents, by potency and by what they might do to a man's circulation. One of them earned a remark.",
        "When you came by the Alchemy Hall yet again with something in your hand, {items} by her count, she put down her ladle and looked at you as she looked at an interesting pulse. Then she told you, with enormous dignity, what she made of it all.",
      ],
    },
    gatherings: {
      banquet:
        "Shen Lian came to the banquet late, with ink on one cheek and the smell of the furnace in her emerald sleeves, and inspected the dishes as though she suspected the cook of malpractice. She ate with an excellent appetite all the same, and had diagnosed two guests before the soup.",
      hotspring:
        "Shen Lian lowered herself into the spring with a long sigh and pronounced the minerals excellent for the meridians, as if she had come purely on medical grounds. Within a few breaths she was correcting the posture of everyone in reach.",
      council:
        "Shen Lian brought the council a tray of small pills, one for each seat, ‘for clarity’, and would not say what was in them. She heard the plans out with the patience of a physician who has already made her diagnosis.",
      tryst:
        "Shen Lian came with her sleeves pushed back and her hair loosely pinned, carrying nothing but a lamp, and observed, deadpan, that the room was a little warm for proper circulation. She did nothing whatever to cool it.",
    },
  },

  ruoxi: {
    gifts: {
      one: [
        "Bai Ruoxi took {item} the way she took a blade handed across the ring, watching your eyes and not your hands, ready for the trick. Finding none, she weighed it in one palm and answered in as few words as would do.",
        "You found her at the weapon rack after the dusk drills and set {item} beside her glaive. She looked at it, then at you, as if deciding whether this was a challenge.",
      ],
      many: [
        "Over those days {items} came her way, and she kept count of them as she kept count of everything, in chalk on the wall beside her rack, in a column apart from the duels. Then she told you what the column came to.",
        "She did not know what to do with being given things, {items} one after another, so she treated it as a contest she was losing. She held out for several days before she came to settle it.",
      ],
    },
    gatherings: {
      banquet:
        "Bai Ruoxi came to the banquet straight from the arena, her hair still damp and her glaive left at the door under protest. She ate like a soldier, quickly and without comment, from the seat that faced the door.",
      hotspring:
        "Bai Ruoxi walked into the spring as if it were a river crossing, without ceremony, and sat down in the hottest part of it because someone had said it was too hot. She did not move from there all evening, and dared anyone to mention it.",
      council:
        "Bai Ruoxi did not sit at the council table; she stood at it, arms folded, and looked at the map as she looked at an opponent's feet. She weighed every plan she heard in exchanges: how many to win, and how many to lose.",
      tryst:
        "Bai Ruoxi came to the night as she came to the ring, straight-backed and a little too early, and then stood just inside the door, unsure for once of the first move. She settled it as she settled everything, by making it herself.",
    },
  },

  qingcheng: {
    gifts: {
      one: [
        "Gu Qingcheng accepted {item} with a gracious inclination of the head, and you watched her enter it somewhere behind her eyes, under assets or under debts. Then she gave you her valuation.",
        "You set {item} on her ledger desk between two open account books, and she let it lie there a moment, as she let an offer lie, before she touched it. Her reply was weighed like a coin.",
      ],
      many: [
        "Over those days she opened a page for you in the red ledger and wrote down {items}, one line each, in her finest hand. When the page was full enough to interest her, she called you up to the lantern wing to discuss the balance.",
        "She noticed the pattern before anyone else did, {items} in close succession, and she had never let a pattern pass without asking what it was worth. So she asked.",
      ],
    },
    gatherings: {
      banquet:
        "Gu Qingcheng arrived at the banquet precisely late enough to be noticed, in phoenix silk, with a jar of vintage amber wine of her own. She poured the first cup for you, and kept a quiet tally of everyone who watched her do it.",
      hotspring:
        "Gu Qingcheng came to the spring with her hair pinned in jade and a cup of amber wine she had no intention of letting get wet. She chose the place from which she could see every face, and sank into the water like a woman settling into a negotiation she expects to enjoy.",
      council:
        "Gu Qingcheng brought a red-bound ledger to the council, opened it at a marked page, and said nothing until everyone else had spoken. She liked to know the price of every plan on the table before she laid down her own.",
      tryst:
        "Gu Qingcheng came to the night with her terms already drafted, or so she said, and set the folded paper on the lamp table without once reading from it. Whatever was written there, she let the evening amend.",
    },
  },

  sutang: {
    gifts: {
      one: [
        "You caught Su Tang between two kettles and pressed {item} into her free hand. She priced it at a glance, the way she priced everything, in cups of tea, and then gave you her verdict.",
        "{item} vanished into her apron pocket before you had finished holding it out, and she glanced down the gate kitchen to see who had been watching. Nobody had, so she said exactly what she thought.",
      ],
      many: [
        "Over those days she kept a page in her ledger for what you gave her, {items}, each line dated and marked with a small sign she would not explain. One entry had a note all of its own.",
        "Word went round the outer court that the Sect Master kept giving the maid presents, and Su Tang, who usually started such rumours, found herself in the middle of one: {items}, by her own count. She had something to say about it, naturally.",
      ],
    },
    gatherings: {
      banquet:
        "Su Tang came to the banquet meaning to sit and be served for once, and lasted until the first cup ran dry before she was up with the kettle again. By the second course she knew who had quarrelled on the way in, and why.",
      hotspring:
        "Su Tang arrived at the spring with a tray of cups balanced on one hand and a ribbon in an alarming colour holding up her hair. She set the tray afloat, slid in after it, and began in a low, delighted voice to pass round the day's whispers.",
      council:
        "Su Tang took no seat at the council table; she poured, and stood at your shoulder with the kettle, where people forget a maid is listening. Each time she bent to refill your cup, a name or two the scouts had missed came with the tea.",
      tryst:
        "Su Tang came in last, closed the door behind her and for once had nothing to report, not a whisper, not a rumour. She untied the ribbon from her hair, wound it once round her finger, and set it where she would find it in the morning.",
    },
  },

  luchen: {
    gifts: {
      one: [
        "Lu Chen saluted you twice before he would even take {item}, then held it as carefully as a sword handed to him hilt-first. He looked from it to you as though you had paid him an honour he would have to live up to, and then he answered.",
        "You found him drilling the juniors at dawn and tossed {item} across the arena sand; he caught it one-handed and very nearly saluted with it. He sent the juniors off to run the steps before he answered you.",
      ],
      many: [
        "Over those days {items} came his way, and Lu Chen began to suspect he was being rewarded for something, and to worry about what. So he went to ask his big brother outright, as his master had taught him.",
        "He told the cook about every one of them, {items}, and the gate lions, and very possibly the goose. When at last he told you, he was every bit as loud about it.",
      ],
    },
    gatherings: {
      banquet:
        "Lu Chen came to the banquet with his hair still wet from the well and his good blue robe on, and saluted the whole table twice before he sat. He raised his first cup of clear spring wine to a master who was not there, and his second to you.",
      hotspring:
        "Lu Chen jumped into the spring rather than wading, and came up laughing and apologising to everyone he had splashed. Afterwards he sat with his sword laid on the stones beside him, one hand never far from it.",
      council:
        "Lu Chen sat at the council table as though it were an oath, back straight and sword across his knees. He listened hardest to whichever plan left nobody behind.",
    },
  },

  hanfeng: {
    gifts: {
      one: [
        "Han Feng took {item} in one big hand and turned it over as he would a recruit's sword, squinting along it for flaws. Then he tapped his gourd twice, and the room went quiet for his verdict.",
        "You caught him on the arena steps with his boots up and set {item} down beside his gourd. He looked at it a long while, then at you, and took a pull of wine before he said anything.",
      ],
      many: [
        "Over those days {items} turned up wherever he had slept off the night before, and Han Feng grumbled to the whole outer court that the Sect Master was spoiling an old soldier. He came to have a word about it all the same.",
        "Gifts, in Han Feng's experience, came just before an order nobody wanted to give, so when {items} kept arriving he waited a while for the order. When none came, he came looking for you instead.",
      ],
    },
    gatherings: {
      banquet:
        "Han Feng came to the banquet with his gourd already half empty and a spear of roast beast ribs over his shoulder, which he laid down the middle of the table as his share. He was the loudest man in the room by the second cup, and kept the quietest eye on the door.",
      hotspring:
        "Han Feng lowered himself into the spring with the groan of a man whose every old wound had a name, and floated his gourd beside him like a faithful dog. He shut his eyes, and anyone who thought he was asleep was wrong.",
      council:
        "Han Feng came to the council sober, which the court had learned to take seriously, and set his gourd stoppered on the table in front of him. When the talk turned to who would hold which ground, he tapped it twice, and everyone listened.",
    },
  },

  yunxi: {
    gifts: {
      one: [
        "Yun Xi received {item} with the unhurried grace of someone who had been given offerings for a hundred years, and then, after a moment, looked at it properly, as she had seldom troubled to look at offerings. Her mist drifted in to see it too before she spoke.",
        "You found her watching the morning mist over still water and set {item} on the rail beside her. She let a long while pass, as she let most things pass, before she turned to you.",
      ],
      many: [
        "Over those days {items} came to her one after another, and Yun Xi, who had spent a century being given things as a guardian is given things, began to wonder whether these were meant for the guardian or for her. In the end she decided it for herself, and told you so.",
        "She set {items} along the sill of her pavilion where the morning mist could reach them, as her valley set its offerings at the roadside shrines. When you next came, she had an opinion ready, unhurried and a little dry.",
      ],
    },
    gatherings: {
      banquet:
        "Yun Xi came to the banquet in plain white with her veil folded at her wrist, and a faint mist followed her in and settled under the table like a cat. She ate very little, listened to everything, and smiled at the noise as though she had missed it for a hundred years.",
      hotspring:
        "Yun Xi slipped into the spring so quietly the water hardly marked it, and the steam on her side of the pool thickened at once, out of courtesy. She sat with her eyes half closed in the stillness of a guardian at rest, and listened to everyone else enjoy themselves.",
      council:
        "Yun Xi came to the council with the patience of one who had outlived every war council she had ever sat through, and took the seat nearest the window. When the plans grew loud she did not raise her voice; the room simply grew a little cooler until they settled.",
      tryst:
        "Yun Xi came to the night unveiled, and the mist that always walked a pace behind her came in with her and closed softly around the lamps. She asked nothing of anyone at first, and then, very simply, she asked for what she wanted.",
    },
  },

  mingyue: {
    gifts: {
      one: [
        "Ming Yue plucked {item} from your hand as lightly as she plucked a string, and turned it in the lamplight with her head on one side, listening, it seemed, for a sour note. Then she gave you her reading of it.",
        "You found her tuning on the rooftop under the moon and set {item} beside her pipa case. She finished the string she was on before she looked, because a musician always finishes the string, and then she answered in her lazy, musical voice.",
      ],
      many: [
        "Over those days {items} came to her one after another, and Ming Yue began to hear them as a phrase, the same player repeating himself in a new key. She waited until she could tell where the phrase was going before she spoke.",
        "She kept {items} on the lid of her pipa case, arranged like the notes of a chord she had not yet decided she liked. When she had decided, she told you.",
      ],
    },
    gatherings: {
      banquet:
        "Ming Yue came to the banquet with her pipa on her hip and played nothing at all, which made everyone listen harder. Between dishes she drank sweet pear wine and heard every word at the table, including the ones that did not ring true.",
      hotspring:
        "Ming Yue sank into the spring with a long, contented note at the back of her throat and let her hair fan out on the water. She closed her eyes and listened, and held afterwards that the court sounded better in steam: rounder, and less inclined to lie.",
      council:
        "Ming Yue came to the council without her pipa, since every plan, in her experience, announced itself in a key. She sat back with her eyes half shut and listened for the sour note in each, and once or twice, very quietly, she found one.",
      tryst:
        "Ming Yue came to the night with her pipa and set it on its stand by the door, unplayed, its strings still faintly humming from the walk. Whatever music the night held, she meant to hear it with her eyes closed.",
    },
  },

  huaqian: {
    gifts: {
      one: [
        "Hua Qian took {item} from your hand before you had quite offered it, as she took everything, and turned it over for poison, seams and hidden blades. Then, sparing as ever, she spoke.",
        "You left {item} on your desk overnight with the lamp out, and in the morning it was gone and a single plum blossom lay in its place. That evening she dropped from the rafters to give her answer.",
      ],
      many: [
        "Over those days {items} went missing from wherever you left them, one after another, and each time a plum blossom took its place. When she came to give her answer, she counted them off first.",
        "She was used to things taken, not given, and she watched {items} arrive with the narrow look she kept for a target who broke his routine. Then she came down from the roof to settle it.",
      ],
    },
    gatherings: {
      banquet:
        "Hua Qian came to the banquet through the door, which in itself unsettled the guests, and sat with her back to the wall and every lantern within reach of her hand. She ate nothing she had not watched being poured.",
      hotspring:
        "Hua Qian came to the spring in a dark robe and left it folded on the stones with only one blade inside, which for her was a great concession. She sat in the darkest corner of the water, silent, and watched the steam as other people watch a fire.",
      council:
        "Hua Qian attended the council from the rafters until you looked up and pointed at a chair, and then took it with the air of one granting a great favour. She said very little, and every word of it was a name, a distance or a way in.",
      tryst:
        "Hua Qian came in by the window rather than the door, and set her petal blade on the table, unsheathed, where everyone could see it and nobody could reach it. Then, with no more ceremony than that, she let herself be found.",
    },
  },

  xiewuyou: {
    gifts: {
      one: [
        "Xie Wuyou received {item} with a bow so exact it might have been measured, and studied it over the rim of his fan as he would a stone placed in an unexpected corner of the board. Then he smiled, which with him might mean anything, and gave his answer.",
        "You set {item} beside the weiqi board in his study, on your own side of it. He considered it as though you had made an unexpected move, and took his time choosing a reply.",
      ],
      many: [
        "Over those days {items} arrived in his study one after another, and Xie Wuyou laid them out like stones on a board, looking for the shape. Finding none, he came to ask you about it.",
        "He kept {items} on the shelf behind his desk, the one he could see without turning his back to the door. When you next sat down to play, he spoke of them before the first stone.",
      ],
    },
    gatherings: {
      banquet:
        "Xie Wuyou came to the banquet with his obsidian fan and a pot of his own bitter oolong, and took the seat that faced the door, as he always did. He smiled politely at everyone all evening, which made several guests look twice at their cups.",
      hotspring:
        "Xie Wuyou entered the spring with the dignity of a minister entering a hall of audience, and chose the corner from which he could see the gate. He left his fan folded on the stones within reach, and sat back like a man who had forgotten that evenings like this existed.",
      council:
        "Xie Wuyou came to the council with a weiqi board under his arm, as though the map alone could not be trusted to tell the truth, and set out a few stones while the others talked. By the time anyone asked his opinion, he had played the whole campaign through twice.",
    },
  },

  chilian: {
    gifts: {
      one: [
        "Chi Lian did not reach for {item}; she beckoned it closer with one crooked finger and made you bring it the last step yourself. Then she looked at it, and at you, and kept you waiting a very long time before she gave her opinion.",
        "You set {item} on the warm rim of her spring, beside the wine, and she studied it through the steam without lifting a hand. She let the silence run to see which of you would look away first, and then she spoke.",
      ],
      many: [
        "Over those days {items} came to her one after another, and Chi Lian, who had taken tribute from six sects for three hundred years, could not decide whether this was tribute or a challenge. She settled it as she settled most things, by summoning you.",
        "She had {items} laid out along the rim of her spring, warm from the steam, and lounged among them like a queen among the spoils of a war. Then she tilted her cup at you, and you came to hear her judgement.",
      ],
    },
    gatherings: {
      banquet:
        "Chi Lian came to the banquet as one sovereign comes to another's court: late, in crimson, and with her own wine, warmed in a spring that very afternoon. She took the seat beside yours as though it had been set for her, and looked round the table to see who would object.",
      hotspring:
        "Chi Lian came to the spring as a queen comes home, and allowed within a breath that it was a passable spring, for a mountain. She settled along the rim with her wine warming beside her, and quietly raised the heat a little, to see who would be first to climb out.",
      council:
        "Chi Lian lounged through the council with one leg over the arm of her chair and did not look at the map once. She watched faces instead, and whoever looked away from hers first had lost the argument before it began.",
      tryst:
        "Chi Lian came to the night trailing velvet lotus incense and the warmth of the springs, and arranged herself on the cushions as though she had been the one to summon everyone. Then she waited, with three centuries of patience, to see who would come to her first.",
    },
  },
};
