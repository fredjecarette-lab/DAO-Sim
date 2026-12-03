// Working side by side (game/workTogether.ts): favoured crafts, scenes and keepsakes for Mei Ying, Shu Yao, Yan Luo,
// Empress Ye Mo, Shen Yi, Qing Mo, Ling Xiao, Mo Qing, Empress Hua Qing, Saintess Xing Lan and Matriarch Chi Yue.
// The domain sovereigns (Ye Mo, Hua Qing, Xing Lan, Chi Yue) work beside you on their visits to Cloudpeak.
import type { WorkTogetherDef } from "./workTogetherTypes";

export const WORK_TOGETHER_D: Record<string, WorkTogetherDef> = {
  // ------------------------------------------------------------------ Mei Ying (fox, "darling liar")
  meiying: {
    craft: "foraging",
    join: "Grubbing in the mud for roots? Darling liar, how deliciously beneath me. Hand me a basket.",
    scenes: [
      {
        title: "Twelve Patches of Moss",
        text: "The hillside is still wet with dawn, and every clump of spirit moss you reach for turns to fox-fire under your fingers. Mei Ying lounges on a root with an empty basket, terribly pleased with herself. “Wrong again, darling liar.” It is not wrong again. You part the ferns by the real patch, work the stems loose so the roots come up whole, and lay them in her basket. Your hands smell of crushed green and cold earth. Her smile slips. She kneels beside you, violet sleeves shoved past her elbows, and eases a cloud-mushroom free with two careful fingers, the way a kit is taught. “My mother showed me that,” she says, quite plainly. Then she hears herself. “Before the warren. Don’t look at me like that. Pass the trowel.”",
      },
      {
        title: "By Her Own Fire",
        text: "Dusk on the slope, and the baskets are heavy. Mei Ying has not cast a single illusion all afternoon, and she knows you have noticed. She lights one small flame of real fox-fire in her palm and holds it low over a bed of closed white buds. One by one they open to it, silver-veined, smelling of rain and honey. “Moonbells,” she murmurs. “They only bloom for foxes. I haven’t shown anyone in two hundred years.” You reach for the same stem she does. Something warm and russet curls around your wrist: her tail, the real one, and she does not take it back. “Don’t,” she says softly, when you look at it. “Don’t say anything clever. I’m having a very plain moment, little villain, and I’d like to finish it.”",
      },
    ],
    keepsake: {
      name: "The Moonbell Sachet",
      line: "Night-blooming herbs you picked by her fox-fire, sewn into violet silk with one russet hair from her only real tail.",
    },
  },

  // ------------------------------------------------------------------ Shu Yao (ghost bride, "this one", "Sovereign")
  shuyao: {
    craft: "fishing",
    join: "If it please you, this one will hold the lantern. Fish rise for light, as the lost do.",
    scenes: [
      {
        title: "A Lantern Over the Water",
        text: "At dusk Shu Yao hangs a soul-lantern from a bamboo pole and leans it out over the black water, and the pale spirit fish come up to it like moths. She sits on the bank beside you, her hem never quite touching the reeds. “My father fished beneath his workshop,” she says, very quietly. “This one sat on the steps and held his lantern.” Your line twitches, then goes taut, and you play the fish in slowly through the cold water until it lies silver in your hands, too small to keep. Before you let it go, she asks, with old-fashioned gravity, what you will call it. You give it a name. She repeats it aloud, softly, as if tasting it. “No one names things for this one’s sake,” she says. “Thank you, Sovereign.”",
      },
      {
        title: "Rain on Lantern Paper",
        text: "The rain begins in the tenth hour, and you share one oiled umbrella on the bank while the drops tick and hiss on her lantern paper. Shu Yao does not drift away to keep herself dry. Her cool fingers rest on your wrist, and for once she does not pretend she was always standing there. The float dips. The line sings tight. She sets her hands over yours on the rod, cold as river stones, and together you bring up a fish as long as your forearm, its scales flashing every colour of her lanterns. She laughs, so softly the rain nearly takes it. “This one has waited at a great many water’s edges,” she says, watching the far bank as if something has finally left it. “This is the first she did not want to leave.”",
      },
    ],
    keepsake: {
      name: "The Silver-Bell Float",
      line: "A float of folded lantern paper hung with a tiny silver spirit bell, so it chimes whenever a fish rises to your line.",
    },
  },

  // ------------------------------------------------------------------ Yan Luo (headsman, "Sect Master"): sworn brother
  yanluo: {
    craft: "hunting",
    join: "Snares are honest work. The beast walks in on its own verdict. Show me your ground, Sect Master.",
    scenes: [
      {
        title: "A Knot Meant for Supper",
        text: "The game trail is pressed flat through the bracken, and Yan Luo crouches over it like a magistrate over evidence. He reads the droppings, the bent stems, a tuft of grey fur on a thorn, then shows you how high to hang the loop: a hand’s width, no more. His fingers tie the noose without looking. “I learned this knot for the scaffold,” he says, unhurried. “Pleasant to tie one that ends in supper.” By noon your snares hold two fat spirit hares and one leveret no bigger than your fist. He frees the little one himself, turns it once in his scarred hands, and sets it down in the ferns. “Not guilty. Too young to have done anything.” He takes out his ledger and makes a small mark. You notice it goes in a column you have never seen him use.",
      },
      {
        title: "The Second Cup",
        text: "Ten hours of snares, and the evening fire spits fat from the hare you are both turning. Yan Luo skins the second with clean, patient strokes and pegs the hide out to dry beside your own, which he corrects without comment. Then he does something no one in the Abyss has seen: he uncorks his blood-wine, pours his one cup, and pours another. He hands it to you. “One cup only. That is my rule.” He considers the second cup. “It appears I have amended it.” He opens the ledger and shows you the new column. It is headed Kept, and there are already eleven marks in it. “Two hundred years I filled one side of this book,” he says. “You have given me cause to start the other.” Then he laughs, low, and every bird in the trees takes flight.",
      },
    ],
    keepsake: {
      name: "Hare-Hide Ledger Cover",
      line: "The hide of your first shared catch, cured and stitched over his iron-bound ledger, with your knot holding the clasp.",
    },
  },

  // ------------------------------------------------------------------ Empress Ye Mo ("villain", "we" when bored, "I" when interested)
  yemo: {
    craft: "scribing",
    join: "Talismans? We are bored already. Show me something that surprises me, villain, and I will hold the brush.",
    scenes: [
      {
        title: "An Empress Grinds Ink",
        text: "On her visit Ye Mo sweeps into the Talisman Pavilion in obsidian silk, trailing black orchid incense, and sits at your desk as if it were a throne. “We have servants for ink,” she observes, and grinds it herself anyway, the stick whispering in slow circles on the stone. You lay out yellow paper and brush a warding seal in one breath, cinnabar bright as a cut. She tries. Her stroke is magnificent, imperious, and the talisman fizzles into ash. “It refuses me.” She sounds delighted. You tell her a seal is asked, not commanded. She stares at you, then at the paper, and the second time she writes softly, as if coaxing a courtier. It flares gold. “I was taught calligraphy to be decorative,” she says. “No one ever taught me to be heard.”",
      },
      {
        title: "Two Hands, One Seal",
        text: "By the tenth hour the pavilion smells of orchid and cinnabar, and Ye Mo has stopped saying “we” entirely. She draws your hand to the paper and sets hers over it, one gilded nail resting on your knuckle. “Together,” she says. “I want to see who leads.” Neither of you does. The brush moves as if it has always known the stroke, and the seal blazes so bright the lamp gutters. She is very close; her shoulder rests against yours and she does not move it. She takes the ivory tablet from her sleeve, the one where she tallies every time you surprise her, and lifts her stylus. Then she sets it down unmarked. “No,” she murmurs. “That one I’ll keep somewhere you can’t count it, villain.”",
      },
    ],
    keepsake: {
      name: "The Twice-Brushed Seal",
      line: "A warding talisman in cinnabar and her black-orchid ink, half your stroke and half hers; neither will say where they meet.",
    },
  },

  // ------------------------------------------------------------------ Shen Yi (sword fairy, "this one", "Sect Master")
  shenyi: {
    craft: "fishing",
    join: "This one has never fished. By your leave, Sect Master, teach me the rules and I will keep them.",
    scenes: [
      {
        title: "The Rules of the Line",
        text: "Mist lies on the water at dawn, and Shen Yi holds the rod in a perfect sword guard, ribbons floating. Her first cast is flawless in form and lands squarely in a willow. She goes scarlet to the ears. You take her wrist and show her the easy flick instead, and she frowns at the hook in your palm. “Sect Master. Is bait not a lie told kindly?” You tell her the fish knows exactly what a hook is, and may always refuse. She considers this with great seriousness. “Then it is an honest duel.” She casts again. The float bobs, the line tightens, and she hauls up a gleaming spirit carp with a most undignified shriek of joy. Then she remembers herself and bows to you, dripping. “This one apologises. That was not correct.”",
      },
      {
        title: "Cranes Over the Water",
        text: "The cloud-sea glows in the water at dawn, and you have fished together long enough that she no longer sits as if on parade. A white crane lands in the shallows nearby. “At the Sword Pavilion,” she says, “this one thought the cranes were her family. They were the only ones who came every morning.” Your line snaps on a snag. Without a word she unties a ribbon from her sleeve and binds the break, her fingers brushing yours, and does not tie the ribbon back. Then she straightens, very formal. “Sect Master. This one formally apologises in advance for what she is about to…” The float plunges. She seizes the rod, the moment shatters, and she laughs aloud, startled, her shoulder pressed to yours as the fish fights. She does not move away after.",
      },
    ],
    keepsake: {
      name: "The Ribbon-Wound Rod",
      line: "The bamboo rod you taught her on, its grip wound with the white ribbon she loosened for you and never retied.",
    },
  },

  // ------------------------------------------------------------------ Qing Mo (chronicler, "Sect Master", footnotes)
  qingmo: {
    craft: "scribing",
    join: "Strictly speaking, talismans are not my discipline. The brushwork, however, is. Move over, Sect Master.",
    scenes: [
      {
        title: "Footnotes in Cinnabar",
        text: "Qing Mo corrects your stroke order before you have finished the first stroke. In the Talisman Pavilion she grinds plain cinnabar, not her own star-dust ink. “Mine makes the world believe what it says,” she explains. “A ward should only have to work.” Her brush moves like a scholar’s argument, precise and faintly smug, and her seals light on the first attempt. You notice that every border she draws has a tiny gap in it, a hair’s breadth, always at the top. When you ask, she pauses. “Habit. The Annals taught me to leave room for corrections.” You tell her nothing here will be corrected. She looks at the gap a long moment. Then, very slowly, she closes it, and the talisman flares so warm she drops the brush.",
      },
      {
        title: "An Annotation Too High",
        text: "Midnight, the tenth hour, and only one lamp left burning. Qing Mo has given up on paper and is drawing small ink lotuses up the inside of your wrist while you brush. “Annotations,” she says, as she always does. Tonight they climb past your elbow. You finish a seal; she reads it with a critic’s frown. “In my Annals your name will not sit still. The ink crawls whenever I write you.” She dips her brush, takes your palm, and writes a single character in it, small and careful, the way she would write a word she meant to keep. It does not crawl. She closes your fingers over it before you can read it. “A footnote,” she says, a little unsteadily, rising with her sleeves held very straight. “You may read it after I’ve gone to bed. Not before.”",
      },
    ],
    keepsake: {
      name: "The Lotus-Margin Scroll",
      line: "A warding scroll you brushed together, its border closed at last, with one small ink lotus annotating the margin.",
    },
  },

  // ------------------------------------------------------------------ Ling Xiao (marshal, "Sect Master"): sworn brother
  lingxiao: {
    craft: "forging",
    join: "Reporting to the forge. I can work bellows and hammer. Tell me where you want me.",
    scenes: [
      {
        title: "Bellows on a Marching Count",
        text: "Ling Xiao takes the bellows at the Artifact Forge and works them on a slow marching count, and the coals climb from red to white without a flicker. When you call for a striker he takes up the sledge, and the two of you settle into it: your small hammer shows the place, his heavy one falls there, sparks spitting across the stone floor. He speaks in short reports. “Heat’s good. Edge is true.” You hand him the tongs to quench. The steel shrieks in the trough and steam rolls over you both. He watches the colour run down the metal. “I signed for forty thousand of these,” he says. “Never once saw one made.” Then, carefully: “What is this one for?” A sickle, you tell him, for the herb terraces. He nods slowly. “Good.”",
      },
      {
        title: "A Brother’s Beat",
        text: "By the tenth hour neither of you counts any more. Your hammer and his sledge fall in a rhythm that needs no word, and the starsteel moves under it like river clay. Ling Xiao wipes soot from his jaw with the back of his wrist. “In the Legions we had a name for this,” he says. “Two men at an anvil who no longer need to count. A brother’s beat.” He does not look up from the work, and you do not make him. Late, the blade cools on the rack: plain, sound, unnamed. “Soldiers name weapons for what they have killed,” he says. “This one has killed nothing. Leave it nameless a while.” Then, so dry you nearly miss it: “Though if it cuts a weed, I expect a full report.”",
      },
    ],
    keepsake: {
      name: "The Two-Hammer Sickle",
      line: "A starsteel sickle for the terraces, struck by two hammers to one rhythm, and forged on nobody’s orders.",
    },
  },

  // ------------------------------------------------------------------ Mo Qing (blindfolded oracle, "young master"): sworn brother
  moqing: {
    craft: "alchemy",
    join: "Ah, young master. A cauldron is only a small sky with a lid. I’ll listen for it.",
    scenes: [
      {
        title: "Listening to the Cauldron",
        text: "In the Alchemy Hall Mo Qing sits beside the bronze cauldron with his head tilted, blindfold neat, teacup balanced on his knee. “Your fire is a little proud, young master. Hear it?” You hear only the bubbling. He hears more: a thinner note, he says, like the wind before frost. You bank the coals, and the brew settles to a low, contented murmur. He tells you when to add the frost-lily, the ginseng, the drop of honey, each by sound alone, and the hall fills with a green, sweet fragrance. Three pills roll up out of the steam. The third has a hairline crack. “Ah,” he says mildly. “It was written that the third would crack.” You look at him. He smiles into his tea. “I wrote that one myself, just now. Old habits.”",
      },
      {
        title: "The Hour of the Rat",
        text: "Midnight, the hour he loves best, and the tenth hour you have brewed together. Tonight Mo Qing does not tell you anything at all. He sits with his tea, two fingers tapping a slow rhythm on the bench, and lets you work the fire alone. The cauldron hums. You add the herbs when the sound turns, without thinking about it, and the pill that rises is round and pale as a pearl. He listens to it settle in the dish, and his fingers go still. “Your hands remember things your head was made to forget,” he says softly. “I watched the sky for two hundred years waiting for one star.” He pours you a cup, very carefully. “I did not expect it to brew such a fine pill. Drink, young master. You have earned it.”",
      },
    ],
    keepsake: {
      name: "The Midnight Pill",
      line: "One pearl-pale pill from the batch you brewed at midnight, kept in a jade vial; he swears it rings like a star.",
    },
  },

  // ------------------------------------------------------------------ Empress Hua Qing (Cloud Throne, "villain")
  huaqing: {
    craft: "farming",
    join: "I have ruled three thousand years and never knelt in soil. Hand me the hoe, villain.",
    scenes: [
      {
        title: "An Empress on the Terraces",
        text: "Empress Hua Qing arrives at the herb terraces in court silk and rolls up her sleeves without a word. She kneels in the wet soil and sets out spirit-herb seedlings in rows as straight as a legion on parade, pressing the earth around each stem with her thumbs. You do not compliment her; she would know. She works in silence for an hour, then sits back on her heels. “Is there mud on my face?” There is. “Good. Say nothing.” She looks down the green, sun-warmed slope. “Plants do not flatter. That is why I like them.” A pause. “Someone kept a garden in the Cloud Palace once. It went to weeds a thousand years ago.” She does not say who, and you do not ask. She plants the next seedling a little more gently.",
      },
      {
        title: "The Row She Planted",
        text: "Harvest, after ten hours on the terraces, and her row has come up taller than any other, the leaves glowing faintly jade in the evening light. Hua Qing cuts the stems with brisk, exact strokes and lays them in your basket. Afterwards she sits on the terrace wall beside you and pours celestial nectar into two plain clay cups. She does not tell you what she feels; she has never once done that. Instead she tells you what she will do. “I will come back next season,” she says. “And the one after that. You will keep this row for me, villain, and you will not let anyone else weed it.” Her hand settles over yours on the wall, dry and warm, and stays there. “That,” she says, “was not a request.”",
      },
    ],
    keepsake: {
      name: "Seeds From the Empress’s Row",
      line: "A paper of seeds saved from the row she planted, sealed with her imperial chop, for a garden that won’t go to weeds.",
    },
  },

  // ------------------------------------------------------------------ Saintess Xing Lan (Starfall Court, "villain")
  xinglan: {
    craft: "foraging",
    join: "I already know where every herb on this slope grows. Come anyway. I’d like to be wrong.",
    scenes: [
      {
        title: "The Herb Not Written",
        text: "Xing Lan walks the slope ahead of you, naming every herb a heartbeat before you find it. “Wormwood. Under that stone. Bitter-root, three steps left. You’re about to say…” You say it. She sighs. Her white sleeves are muddy to the wrist and she is annoyed about it; five hundred years, and her nails have never had dirt under them. Then you turn over a flat rock and find a tiny white herb shaped like a star, its scent cool and sharp as frost. Xing Lan stops mid-word. She kneels and touches one petal as if it were a note in a margin. “That isn’t on the page,” she says slowly. “The Script lists every herb a hero will find. It never listed any for you.” She picks it herself and tucks it into her sleeve.",
      },
      {
        title: "Marginalia in the Moss",
        text: "The baskets are full by the tenth hour, and Xing Lan lies back in the moss among them, watching the first stars come out. A meteor slides across the sky, uncatalogued. You begin to say something about it, and she does not finish your sentence. You finish it yourself, and she turns her head to look at you. “I could have said that,” she admits. “I didn’t want to.” Then, before she has planned it: “I like hearing how you end things.” She goes very quiet, startled by herself. She tucks a sprig of the star-herb behind your ear. “Marginalia,” she says. She begins her next line and stops halfway, eyes on yours, leaving a space in it. She has never once left anyone an opening. She is leaving you one now.",
      },
    ],
    keepsake: {
      name: "Star-Herb in the Margin",
      line: "The little white herb she never foresaw, pressed in the margin of her oldest book, beside a line in your hand.",
    },
  },

  // ------------------------------------------------------------------ Matriarch Chi Yue (Crimson Eclipse Abyss, "boy")
  chiyue: {
    craft: "cooking",
    join: "Cook? Boy, the last time I cooked, a dynasty fell. Fetch me an apron. A red one.",
    scenes: [
      {
        title: "A Matriarch at the Stove",
        text: "On her visit Chi Yue commandeers the Spirit Kitchen like a battlefield. The wok shrieks; the oil spits; she throws in a fistful of dried chillies and the whole room coughs. “I once roasted a phoenix for an Immortal Monarch,” she says, tossing the pan. “He wanted the feathers on. He did not enjoy the evening.” She tastes from your spoon, critically, and adds more salt. Then, while your fish steams, she makes plain rice congee in a small pot and stirs it a long time without a word, slicing ginger into thin gold coins. Far too much ginger. “Someone used to like it this way,” she says, and nothing else, and her voice has gone very quiet. Then she ladles you a bowl. “Eat, boy. You’re too thin for a villain.”",
      },
      {
        title: "Eclipse-Wine Glaze",
        text: "Late, after ten hours at the stove together, the kitchen is warm and dim and smells of star anise. Chi Yue sits on the counter with her ankles crossed, glazing spirit pork with eclipse-wine until it shines red as a blood moon. She feeds you a piece from her own chopsticks and watches you chew. “Ten thousand years ago you refused my alliance and my dinner,” she says. “Very politely. Now look at you, eating out of my hand.” There is a smear of glaze on her thumb; she holds it out, eyes crimson and amused, until you take her wrist. She lets you. When she speaks again it is softly, without a single flourish. “It’s good, cooking for someone who will still be here tomorrow. I’d forgotten.”",
      },
    ],
    keepsake: {
      name: "Blood-Moon Chilli Oil",
      line: "A sealed jar of chilli oil you cooked together, red as a blood moon and hot enough to start a small war.",
    },
  },
};
