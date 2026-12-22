// Working side by side (game/workTogether.ts): favoured crafts, scenes and keepsakes for Ming Yue, Hua Qian, Xie Wuyou,
// Chi Lian, Zhao Linyu, Liu Qing, Bai Zhan, Feng Zhi, Yao Ling and Xiu Yin.
import type { WorkTogetherDef } from "./workTogetherTypes";

export const WORK_TOGETHER_B: Record<string, WorkTogetherDef> = {
  mingyue: {
    craft: "logging",
    join: "Mm, the grove has a lovely low hum today, darling. I’ll tune by your axe.",
    scenes: [
      {
        title: "The Grove Sings",
        text: "Ming Yue does not swing an axe so much as listen to one. She walks the sandalwood stand with her palm flat to each trunk, head tilted, while you work the first notch into an old tree. “Not that one, darling. Hollow at the heart. A flat B.” You move. She raps the next with a knuckle and smiles. “There. Hear how it rings?” You don’t, until she makes you set the axe down and lay your ear beside hers against the bark. The wood is warm and faintly sweet. Somewhere inside it, under your cheek, there is a low thrum, and on the other side of the trunk you can hear her breathing. Your next strike lands clean, a deep round note, and she laughs, delighted. “You see? You’re a low C. Trees like you.”",
      },
      {
        title: "A Song for the Felled",
        text: "Weeks of axe-work have taught your hands the grain, and taught Ming Yue the rhythm of your swing; she hums to it now without noticing, a slow work-song from the river boats. When the great sandalwood finally groans and leans, she goes quiet. You watch it fall through the canopy together, a long tearing chord, then silence and drifting leaves. She sits on the stump, still warm, and pulls you down beside her. “Do you know what your heart does when a tree goes? It skips. Right… there.” Her fingers rest on your chest as if on a string. “I used to sing only for people who paid. I’d like to sing for you, darling, for nothing at all.” She leans so close you feel the first note against your mouth, then sings it instead, softly, into the sawdust and the evening.",
      },
    ],
    keepsake: { name: "Sandalwood Pipa Peg", line: "A tuning peg for her pipa, cut from the tree you felled together; she swears it holds a low C perfectly." },
  },

  huaqian: {
    craft: "hunting",
    join: "Snares. Quiet work. I’ll come. Don’t talk.",
    scenes: [
      {
        title: "Silent Snares",
        text: "Hua Qian sets snares the way she once set traps for men: without a sound. You kneel in the frost of the hare warrens, tying a loop of cord to a bent sapling, and she watches for exactly three breaths before taking it out of your hands. “Too loud.” She reties it, fingers quick and pale, and the noose hangs in the grass like a held breath. “Again. You.” Your second loop is better. Your third she inspects, sniffs at, and leaves alone, which you understand to be praise. For an hour neither of you speaks. A fog hare comes down the run, pauses at the cord, and steps neatly around it. Beside you Hua Qian’s mouth twitches, very nearly a smile. “Smart hare,” she whispers. “Like you. Gets a count too. Hare, attempt one. Tomorrow, two.”",
      },
      {
        title: "Waiting in the Rain",
        text: "By now you know the warrens as well as she does: which runs the hares favour, where the wind turns, how to lie still in wet bracken until your legs forget themselves. Tonight you wait together under one oiled cloak while rain ticks on the leaves. Her shoulder rests against yours. She has stopped minding. Somewhere down the slope a snare snaps shut, and neither of you moves to check it. “Was hired to kill you,” she says, so quietly it is almost the rain. “Studied you for weeks. Your habits. Your hands.” She turns her head; her breath is warm at your jaw. “Still studying.” Her fingers find yours beneath the cloak and lace through them, cold and very sure. “Attempt...” she murmurs, and for once does not give it a number. She does not let go, and you do not ask her to.",
      },
    ],
    keepsake: { name: "Plum-Ink Snare Cord", line: "A snare cord you braided together and she dyed in plum-blossom ink; she says it has never once missed." },
  },

  xiewuyou: {
    craft: "scribing",
    join: "Ink and paper, my lord? The Annals of Ash say a brush is a blade that waits.",
    scenes: [
      {
        title: "The Strategist’s Brush",
        text: "The Talisman Pavilion smells of pine soot and cinnabar. Xie Wuyou grinds his ink with the patience of a man setting a trap forty moves deep, then watches you lay the first stroke of a warding talisman. “Ah. You lead with the wrist, my lord. Most do.” He takes up his own brush and writes the same character beside yours, and the paper hums faintly as the qi settles. His line is flawless and faintly cruel. “In the Gorge I forged seals for anyone who paid,” he says pleasantly. “One learns to write as other men.” He corrects your grip with two fingers, light as a weiqi stone placed on the board. By the hour’s end your talismans glow steady and his lie in a neat stack, each a little too perfect. He fans both stacks dry with equal care, as if yours were worth as much.",
      },
      {
        title: "His Back to the Door",
        text: "These days you work without speaking, brushes moving in one rhythm, the ink stone between you. You glance up and notice something you have never seen: Xie Wuyou is sitting with his back to the door. The fan lies closed on the desk. He follows your look and smiles, a little ruefully. “Twelve years, my lord, and I have not once let a doorway out of my sight. A man whose house burns learns where the exits are.” He dips his brush and, for once, writes nothing clever: a plain protective seal, the kind a father pins above a child’s bed. His hand does not shake. “The Annals of Ash say, ‘A brother is the wall at your back.’ I invented that just now.” He slides the talisman across to you. “It is still true.”",
      },
    ],
    keepsake: { name: "Talisman of Two Hands", line: "A warding talisman half in his flawless script and half in yours; he insists your half does the actual warding." },
  },

  chilian: {
    craft: "foraging",
    join: "Gathering weeds, boy? Fine. You carry the basket. I’ll decide what’s worth picking.",
    scenes: [
      {
        title: "Orchids in the Steam",
        text: "Chi Lian forages the way she rules: lounging. She reclines on a warm rock above the steaming gullies while you climb for blood orchids, pointing with one crooked finger. “That one. No, boy, the one beside it, with the darker heart.” The orchids grow where the springs breathe hottest, and your sleeves are soon soaked with mist and red pollen. When you bring the basket up she inspects every bloom, discards two with a flick, and holds the third under your nose. It smells of iron and honey. “Better. Most men pick the prettiest. The pretty ones are hollow.” Then she looks at you through the steam, unblinking, until it becomes a contest. Neither of you wins. A gust of steam rolls between you and ends it, and she pretends that was her doing.",
      },
      {
        title: "Barefoot in the Shallows",
        text: "Many days in the gullies, and at some point Chi Lian has come down off her rock. You did not see it happen. Now she wades barefoot in the hot shallows beside you, robes knotted at the knee, working lotus root out of the silt with her own pale hands and pretending this is beneath her. “Three hundred years,” she says, without looking up, “I have had other people stoop for me.” A root comes free; she tosses it into your basket. “And here I am, stooping. For a boy.” The steam curls between you. She steps closer, close enough that the heat of the water and the heat of her are the same, and tilts her face up to yours. You wait. So does she. “Don’t look so pleased,” she murmurs at last, and taps your lips with one muddy finger instead.",
      },
    ],
    keepsake: { name: "Steam-Dried Orchid Sachet", line: "Blood orchids you picked and she judged, dried in her spring’s steam and sewn into crimson silk; it smells of her." },
  },

  zhaolinyu: {
    craft: "mining",
    join: "Noted. A morning in the vein with the Sect Master. Let’s call it an investment.",
    scenes: [
      {
        title: "Appraising the Seam",
        text: "Zhao Linyu arrives at the Spirit Vein in gold-stitched boots that last exactly one hour before she kicks them off and borrows a disciple’s clogs. You swing the pick; she holds the lamp and appraises everything that falls. “Cinnabar, poor. Cinnabar, decent. That,” she says, plucking a dull lump from the rubble, “is fire agate, and whoever sold your sect this vein undercharged you by half.” She clicks an imaginary abacus bead with her thumbnail. Her ledger fills as fast as your cart. By the end she is smudged with rock dust from brow to chin and has not noticed, and you decide not to tell her. “Noted,” she says, catching you looking. “Whatever that face is, I’m charging interest on it.”",
      },
      {
        title: "What the Rock Pays",
        text: "A month of mornings underground, and the account between you stopped balancing long ago. Deep in the vein your pick breaks into a pocket of spirit crystal, clear as water, and for once Zhao Linyu does not name a price. She kneels and holds the lamp to it, and the light comes back at her in a hundred small suns. “My father taught me to appraise in a vault like this,” she says quietly. “He was always wrong in the same direction. Too kind.” She stops counting; you hear the moment she stops. “I don’t want to sell this one.” She takes your dusty hand and turns it over in hers, like a coin she is deciding whether to keep. “Let’s call it…” she begins, and then calls it nothing at all, only leans her head against your shoulder in the dark.",
      },
    ],
    keepsake: { name: "Spirit Crystal Abacus Bead", line: "A bead cut from the crystal pocket you found together, now strung on her abacus; she never slides it." },
  },

  liuqing: {
    craft: "fishing",
    join: "Shall we say a quiet line, warm water, and you? I’ll take all three, patron.",
    scenes: [
      {
        title: "Patience on the Water",
        text: "Liu Qing fishes from the end of the jetty with her skirts tucked beneath her, her line already in the water before you have baited yours. “Did you think I’d never held a rod, patron? I grew up on a boat.” She says it lightly, the way she says everything, and casts again with a flick of the wrist that would shame a river guide. The float drifts on dark water. She talks while you wait, three stories at once, each a question in disguise, and halfway through you realise she has learned more about your morning than you have about her whole life. When your line jerks taut, she sets her hand over yours on the rod. “Slowly, patron. Shall we say… let it think it’s winning?” The spirit carp comes up silver and furious, and she hums, pleased.",
      },
      {
        title: "The Boat She Left",
        text: "These evenings you fish at dusk, the jetty lanterns doubling in the water. Liu Qing has stopped telling three stories at once. She tells one, about a pleasure boat on the Crimson river and a girl of nine who learned to drop a line from the stern so she would have somewhere else to look. She does not say whose boat. She does not need to. “Water was the only thing on that boat nobody owned,” she says, and hums softly at the end of it. Her line goes slack; she lets it. When you take her cold hand she looks down at it, then at you, with the face she never wears at banquets. “Mm. And what will you give me, my dear, to keep quiet about how much I like this?” She leans in until your foreheads touch, and stays there.",
      },
    ],
    keepsake: { name: "Silk-Lantern Fishing Float", line: "A float you carved together and she painted like a Jade Pavilion lantern, so you can always find it at dusk." },
  },

  baizhan: {
    craft: "hunting",
    join: "Snares. Good. Road taught me a few knots, Captain.",
    scenes: [
      {
        title: "Knots from the Road",
        text: "Bai Zhan nods first and speaks second, so for a while he only nods: at the deer path, at the wind, at the hollow under a fallen pine where the first snare should go. His hands, big and scarred from the spear, tie a running knot faster than you can follow. “Caravan knot,” he says. “Holds a tarp in a gale. Holds a boar, too.” He shows you again, slower, and lets you fumble it twice without a word. On the third try he grunts. It is approval. You work down the slope together, setting a line of snares in the wet ferns, his limp barely showing on the soft ground. When the rain starts he hands you the oilcloth without asking and keeps the worse half for himself. “Road’s long,” he says, which seems to cover it.",
      },
      {
        title: "The Long Watch",
        text: "A season of snares, and you have settled into his silences like a good saddle. Tonight you wait out a storm in a trappers’ lean-to while your line of snares creaks in the wind. Bai Zhan whittles a toggle by the small fire. After a long time he says, “Bai Ke and I trapped hares as boys. Winter, on the frontier. He was better at it.” He turns the toggle over in his fingers. “Talked the whole time. Scared off half of them.” His hand goes, out of habit, to the inside of his coat, where something folded sits against his chest, and stays there. He doesn’t take it out. You don’t ask. You pass him the water skin instead, and he drinks, and nods. “Good to have someone on the watch, Captain,” he says. “Someone who knows when not to talk.”",
      },
    ],
    keepsake: { name: "Oilcloth Snare Roll", line: "A roll of oilcloth stitched with pockets for every snare you two have set, tied with his caravan knot." },
  },

  fengzhi: {
    craft: "cooking",
    join: "It is decreed that We shall cook. We have never cooked. Show Us.",
    scenes: [
      {
        title: "A Princess at the Stove",
        text: "Princess Feng Zhi enters the Spirit Kitchen as if it were a hostile court, dismisses the cooks with a glance, and takes her place at the stove in imperial silk with her sleeves bound up in a scarlet cord. “We have dined at nine hundred banquets,” she announces. “We have never once seen an onion whole.” You hand her a cleaver. She studies it like a treaty, then cuts the spring onions with ruthless precision, every slice the same width. The wok spits and she does not flinch. When the oil flares she steps back exactly one pace and taps her jade seal against her lips, thinking. “Heat is like a magistrate,” she decides. “Give it too much power and it ruins everything.” She lowers the flame. The dish, when it comes, is very good, and she pretends she expected nothing less.",
      },
      {
        title: "Her Mother’s Sauce",
        text: "After many evenings at the stove, Feng Zhi no longer says ‘We’ in the kitchen. Tonight she wants to make something she cannot name: a sweet osmanthus sauce her mother used to stir in a minor consort’s little kitchen, far from the princes’ halls. “I was a child,” she says. “I remember the smell, and nothing else.” You try it three ways. The first is too sharp, the second too thin. At the third she goes very still with the spoon at her lips, and you see her eyes shine before she turns to the window. “That is it,” she says, and her voice is not regal at all. “I did not think I would taste it again.” She offers you the spoon, then wipes a drop of sauce from the corner of your mouth with her thumb, and does not take her hand away at once.",
      },
    ],
    keepsake: { name: "Consort’s Osmanthus Sauce", line: "A jar of her mother’s sauce, rebuilt together by taste, sealed with wax and stamped with her jade seal." },
  },

  yaoling: {
    craft: "farming",
    join: "Mm-hm! The terraces! Sunlight, the little ones have been asking for you!",
    scenes: [
      {
        title: "Talking to Seedlings",
        text: "Yao Ling works the Mystic Herb Terrace barefoot and humming, and she talks to every plant before she touches it. “Good morning. This is Sunlight. Be nice.” You kneel beside her in the soft dark soil, pressing spirit-grass seeds in at the depth she shows you: two knuckles, no more. She counts in leaves. “Three leaves deep is too deep for these. They get sulky.” Water from the bamboo pipe runs cold over your wrists. At one point she stops with a seed on her palm and looks at it a long moment. “When I was still a mushroom, I watched people pull my brothers and sisters off the cliff,” she says brightly. “It’s nice, putting some back.” Then she flicks mud onto your nose, giggles, and says, “Mm-hm! Now you’re planted too.”",
      },
      {
        title: "Moonlight on the Terrace",
        text: "By midsummer the terrace you sowed together stands waist-high and silver-green, and tonight it flowers all at once under the moon. Yao Ling grabs your hand and pulls you into the rows, and the herbs lean toward her as she passes, rustling like gossip. “They grew fast because you were here,” she says. “Plants can tell when someone’s warm.” She falls quiet for a moment, which for her is a long time. “Three hundred years and I never wanted to stay in one place, Sunlight. Now I keep wanting to put down roots.” She tucks a sprig of spirit-orchid behind your ear, then rises on her toes to fix it, and stays there, very close, her breath smelling of rain and green things. “Mm-hm,” she whispers, as if the plants had asked her something, and she had finally decided yes.",
      },
    ],
    keepsake: { name: "Sunlight Seedling Pot", line: "A clay pot where you both planted one seed; she checks it every morning and tells it about you." },
  },

  xiuyin: {
    craft: "logging",
    join: "Woodcutting… mm. The grain is a kind of array. I’ll read it for you.",
    scenes: [
      {
        title: "Reading the Grain",
        text: "Xiu Yin dislikes brute force, so she treats the bamboo grove as a problem to be solved. She walks the stand once, measuring with her eyes, then marks each culm you are to cut with a dot of chalk at a precise height. “Here. The fibres converge… mm. Strike here and it falls left, into the clearing.” You do, and it does, with a single clean crack. She writes something in a small notebook. Every stalk after that, she watches your feet more than your blade. “Your footwork is… careless. Adequate. I mean adequate.” When a split culm sings in the wind she tilts her head toward it, and for a moment her calm face is entirely open. Then she notices you noticing, turns very pink, and says nothing at all for a quarter of an hour.",
      },
      {
        title: "Seven Nodes",
        text: "Many days in the grove, and Xiu Yin no longer marks the culms with chalk; she simply touches your elbow where the stroke should go, and you have learned to feel it. Tonight she chooses one last stalk with great care, counting its nodes twice. “Seven. Mm. For a flute.” You fell it together, her hands over yours on the haft, and the bamboo comes down with a long, clear note that makes her catch her breath. You sit among the cut stalks while she bores the first hole by lantern light. “My teacher said every array is a sentence,” she says softly, not looking up. “I have been trying to write one about you. It keeps… coming out wrong. Too warm. Imprecise.” She lifts the rough flute, plays three notes, misses the fourth, and reaches for your sleeve instead, and holds on.",
      },
    ],
    keepsake: { name: "Seven-Node Bamboo Flute", line: "A rough flute from the last stalk you felled together; she plays it only for you, and still misses the fourth note." },
  },
};
