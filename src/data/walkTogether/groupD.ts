import type { RoadMilestone } from "./types";

export const TOGETHER: Record<string, RoadMilestone[]> = {
  xiuyin: [
    {
      li: 100,
      title: "Lines of the Road",
      text: "At the third bend, where the path turns under the split cedar, Xiu Yin stops as she always does and opens her notebook on her knee. You hold the ink stone without being asked now; somewhere along the road it became your task. She draws one line: today's road, every turn of it, to scale. Then she turns the book so you can see. A hundred li of lines have crossed and folded over one another into something that is no longer a map. “It's a formation,” she says, and then, quieter, “Mm. It wasn't meant to be. The roads we took made it.” She traces the centre, where every line passes. “Teacher said an array is only a record of where someone walked with purpose. I thought he meant cultivators.” She closes the book and keeps her hand on the cover. “…He meant this, I think. Walking. With someone.”",
      choices: [
        { label: "Ask her to teach you to read the figure", tone: "right", r: 2, qi: 30, trust: 5, skillXp: { skill: "scribing", amount: 40 }, msg: "She walked you through every crossing line until dusk, and let you draw the last one yourself." },
        { label: "Tell her the centre of any array you walk is yours", tone: "demon", d: 2, qi: 28, affection: 6, msg: "She went silent and scarlet, then wrote your name at the centre of the figure in very small characters." },
        { label: "Point out that the ink stone is getting heavy", tone: "neutral", qi: 34, affection: 3, trust: 3, msg: "She laughed without a sound and promised to grind less ink, then ground exactly as much the next morning." },
      ],
    },
    {
      li: 300,
      title: "The Answering Ledge",
      text: "Halfway along the eastern ridge there is a lip of grey stone above the valley, and when Xiu Yin plays a note there, the far cliffs give it back one beat late, like someone answering. She stops here every walk now. Today she sits, flute across her knees, and names it. “The Answering Ledge. I've written it on Teacher's old map. In ink. Officially.” For a while she listens to the valley. “In the Pavilion I used to rehearse conversations. Whole evenings. With Grandmother, with Teacher… with people who were never going to climb the stair.” She turns the flute slowly. “On this road I've stopped rehearsing. I say a thing and it comes back, a little late, and it isn't wrong.” Her ears colour. “…Mm. I'll keep one tune that I only play here. So the ledge has something of ours to answer.”",
      choices: [
        { label: "Listen in silence while she plays it for the ledge", tone: "right", r: 2, qi: 32, affection: 5, trust: 3, msg: "The valley answered her a beat late, and she smiled each time as if it had passed a test." },
        { label: "Tell her you'll answer before the cliffs ever do", tone: "demon", d: 2, qi: 30, affection: 7, msg: "She missed a note, glared at you, and then played the whole phrase again so you could prove it." },
        { label: "Clap once to test exactly how late the echo comes", tone: "neutral", qi: 36, trust: 5, skillXp: { skill: "meditation", amount: 35 }, msg: "She timed the echo against her pulse with great seriousness and declared your clap almost perfectly in measure." },
      ],
    },
    {
      li: 1000,
      title: "The Blank at the Centre",
      text: "A thousand li. Xiu Yin has counted every one, of course, and when the last falls behind you at the split cedar she draws a square of pale green silk from her sleeve, folded eight times. “I copied it,” she says. “All of it. Every road, from the notebook.” Unfolded, the silk is a web of fine black lines, bend over bend, a formation no master ever designed. At its heart the lines meet around one small space that holds no ink at all. “That's you,” she says. “In every divination I ever drew, your line was blank. I used to think it meant Heaven couldn't see you.” She smooths the silk against your palm. “Now I think it's only waiting. Mm. For whatever you choose to write there.” She does not let go of the silk at once. “…Or whoever walks with you. Technically.”",
      choices: [
        { label: "Promise nothing written there will grieve her", tone: "right", r: 3, qi: 40, trust: 7, msg: "She folded the silk back into your hand very carefully, as though sealing an array that needed no more lines." },
        { label: "Tell her the blank is kept for her name alone", tone: "demon", d: 2, qi: 38, affection: 8, msg: "She stopped breathing for a moment, then laughed under her breath and did not argue with you at all." },
        { label: "Ask her to mark today's bend so the map stays true", tone: "neutral", qi: 44, affection: 4, trust: 4, skillXp: { skill: "scribing", amount: 50 }, msg: "She inked the split cedar into the corner with three neat strokes and said the formation was finally balanced." },
      ],
      keepsake: {
        name: "The Walked Formation",
        desc: "A square of green silk, folded eight times, on which Xiu Yin copied a thousand li of your shared roads in fine black ink. Every line meets at the centre, around one space she left blank for you.",
      },
    },
  ],

  xuanji: [
    {
      li: 100,
      title: "Guessing the Pines",
      text: "Xuan Ji does not walk the ridge; she strolls it, and somewhere in the first hundred li you stopped trying to hurry her. Now you match her pace without thinking, and the game begins at the first old pine, as it always does. “That one,” she says, tapping its bark with her fan. “Your guess, young man.” You say three hundred years. She smiles. “Two hundred and eighty. Close. Suspiciously close.” At the next tree she guesses, and so on up the slope: pines, boulders, a crumbling boundary stone you both agree is older than either of you will admit to being. “Mm. Do you know why I keep playing?” She stops to pour from her flask before answering herself. “Young people guess everything too young. You never do. One day you'll guess a tree, and I'll know exactly how long you've been looking at the world.”",
      choices: [
        { label: "Guess the next tree honestly, and let her see it", tone: "right", r: 2, qi: 30, trust: 6, msg: "She heard your answer, looked at you for a long moment, and only said that tea would taste better tonight." },
        { label: "Guess her age instead, to the very month", tone: "demon", d: 1, qi: 28, affection: 6, msg: "She rapped your knuckles with her fan, laughing, and admitted you had been rude and correct at once." },
        { label: "Ask which tree on the ridge she thinks is oldest", tone: "neutral", qi: 34, affection: 3, trust: 3, skillXp: { skill: "logging", amount: 35 }, msg: "She led you off the path to a hollow, split yew, and you both sat inside it for a while." },
      ],
    },
    {
      li: 300,
      title: "The Kept Spring",
      text: "Below the third ridge there is a seep in the rock no wider than a teacup, and over many walks Xuan Ji has cleared it: a leaf here, a pebble there, her sleeves tied back, refusing your help with great dignity. Today the water runs clear into a little basin she has shaped with her thumbs. She kneels beside it and fills two cups. “I'm calling it the Kept Spring,” she says. “Every water I have ever tended, I tended for someone. The Sanctuary, the disciples, a husband, two hundred years of strangers at the gate.” She hands you a cup. “This one is too small to be of use to anybody. I find I like it very much.” She sips. “I'll tell no one where it is, young man. You and I will know.” A slow, amused breath. “Mm. That will do.”",
      choices: [
        { label: "Swear on your cup that its secret stays with you", tone: "right", r: 2, qi: 34, trust: 6, msg: "She accepted the oath with perfect gravity and made you drink a second cup to seal it." },
        { label: "Say the spring is yours now, and so is its keeper", tone: "demon", d: 2, qi: 30, affection: 7, msg: "She looked at you over the rim of her cup for a long while, then said, very drily, that you were presumptuous." },
        { label: "Cut a channel so it won't silt up in the rains", tone: "neutral", qi: 38, affection: 3, trust: 3, skillXp: { skill: "farming", amount: 40 }, msg: "You cut a neat runnel with a flat stone, and she inspected it like a disciple's first array and approved." },
      ],
    },
    {
      li: 1000,
      title: "A Thousand Cups",
      text: "At the Kept Spring, a thousand li from the first step, Xuan Ji unwraps something from blue cloth: a plain clay cup, crazed brown, chipped once at the lip. “Granny Hou's,” she says. “The thousandth cup, she drank from this. When she died she left it to me, and in two hundred years no one else has drunk from it. Not my students. Not Song Heng.” She fills it at the spring and, for once, does not pour tea first; she simply holds it out. “A thousand cups taught me tea. A thousand li have taught me something too, and I'm too old to be coy about what.” You take it. Her fingers stay on the clay a breath longer than they need to. “Drink, young man. Then keep it. I find I would rather it went on a road than sat on my shelf.”",
      choices: [
        { label: "Drink, and promise to carry it on every road", tone: "right", r: 3, qi: 40, trust: 7, msg: "She watched you drink the spring water as if it were her finest tea, and said nothing at all, like Granny Hou." },
        { label: "Drink, then fill it and make her drink after you", tone: "demon", d: 2, qi: 38, affection: 8, msg: "She took the cup from your hand, drank from the same chipped lip, and called you an outrageous young man." },
        { label: "Ask what Granny Hou would say of your tea", tone: "neutral", qi: 44, affection: 4, trust: 4, skillXp: { skill: "cooking", amount: 50 }, msg: "She considered it honestly and said Granny Hou would have spat it into the stream, but kindly." },
      ],
      keepsake: {
        name: "Granny Hou's Cup",
        desc: "A plain brown clay cup, chipped at the lip, from which old Granny Hou drank Xuan Ji's thousandth brew. Xuan Ji kept it for two centuries and let no one, not even her husband, drink from it.",
      },
    },
  ],

  qinshuang: [
    {
      li: 100,
      title: "The Boundary Stone",
      text: "The last bend before the sect gate has a mossy boundary stone, and somewhere in the first hundred li it became the finish line. Qin Shuang doesn't announce the race any more. She just goes. Today she slaps the stone half a stride ahead of you and spins round, breathing hard, notebook already out. “Thirty-three. To your thirty-one.” She licks her brush and marks it, then frowns at the page. It's the same battered notebook where she kept her cousin's ‘accidents’. The back pages are all your races now. “Know what's strange? Not one slip. Not one gust of wind. Not one cracked boot.” She snaps it shut. “Every time I lose to you, I lost. Every time I win, I won.” She glares as if it's your fault. “Best tally I ever kept. Again tomorrow. Don't you dare let me win.”",
      choices: [
        { label: "Swear you have never let her win and never will", tone: "right", r: 2, qi: 30, trust: 6, msg: "She studied your face for a long moment, then nodded once, sharply, as if accepting a duel's terms." },
        { label: "Take the stone tomorrow by a full length", tone: "demon", d: 2, qi: 32, affection: 5, skillXp: { skill: "might", amount: 40 }, msg: "You won by a length the next morning, and she shouted for a rematch before she had caught her breath." },
        { label: "Point out the tally is two races short", tone: "neutral", qi: 34, affection: 3, trust: 3, msg: "She recounted every mark, found the error was in her favour, and grudgingly crossed out a win." },
      ],
    },
    {
      li: 300,
      title: "Even Ground",
      text: "There is a flat shelf of rock on the north ridge, bare and level and swept clean by wind, and Qin Shuang has stopped there every walk to spar until her arms shake. Today she drives her sabre's point into a crack at its edge like a banner. “Even Ground. That's its name. Nothing here's lucky. No ice. No roots. Wind's the same both ways.” She sits on the rock, legs dangling over nothing. Then, without looking at you: “Fourteen years I was the whetstone. I knew who I was. The one who loses.” Her jaw works. “Up here I win sometimes. Lose sometimes. And I don't know who that is yet.” She drums her heels on the stone. “Scares me worse than the thunder did. Don't tell anyone.” A pause. “Whatever the clan says. I'll come back here. You'd better too.”",
      choices: [
        { label: "Tell her that person is only Qin Shuang, at last", tone: "right", r: 3, qi: 34, trust: 7, msg: "She went red to the ears, called that the worst thing you had ever said, and did not stop smiling." },
        { label: "Draw on her now: the ground has to be tested", tone: "demon", d: 2, qi: 36, affection: 6, skillXp: { skill: "might", amount: 40 }, msg: "She was on her feet with a roar before you finished, and the fight ran until the stars came out." },
        { label: "Pull her sabre from the crack before it rusts", tone: "neutral", qi: 38, affection: 3, trust: 4, msg: "She snatched it back, grumbled about rust, and oiled the blade sitting so close her shoulder touched yours." },
      ],
    },
    {
      li: 1000,
      title: "Two Best Blades",
      text: "A thousand li. Qin Shuang announces it at the boundary stone as if declaring war, then digs in her belt pouch and slaps something into your hand: a grey whetstone, palm-sized, worn hollow in the middle from years of strokes. “Grandmother Qin's. Gave it to me the morning after the snow cave.” She scowls at it. “The clan called me their whetstone. She said a whetstone sharpens itself too, if it's stubborn enough. Every blade I ever lost with, I sharpened on that.” She folds your fingers shut around it, hard. “Don't need it. Not since I started winning honest.” Her voice drops, as it rarely does. “Keep it. Sharpen something of yours on it. Then it's sharpened the two best blades in the Nine Provinces.” A beat. “Mine first. Obviously.” She turns away very fast, and her ears are crimson.",
      choices: [
        { label: "Sharpen your blade on it there and then, beside her", tone: "right", r: 2, qi: 40, trust: 7, skillXp: { skill: "forging", amount: 45 }, msg: "You sat on the boundary stone sharpening side by side, and she corrected your angle every few strokes." },
        { label: "Say the second-best blade will need more practice", tone: "demon", d: 2, qi: 38, affection: 8, msg: "She shoved you off the path, laughed louder than the wind, and challenged you to settle it immediately." },
        { label: "Ask what she means to carry now instead", tone: "neutral", qi: 44, affection: 4, trust: 4, msg: "She thought hard, said nothing came to mind, and then admitted, scowling, that the answer was probably you." },
      ],
      keepsake: {
        name: "Grandmother Qin's Whetstone",
        desc: "A palm-sized grey whetstone, worn hollow by years of strokes, given to Qin Shuang by her grandmother after the night in the snow cave. Every losing blade she ever carried was sharpened on it.",
      },
    },
  ],

  yingxue: [
    {
      li: 100,
      title: "Lay Sign, Follow Sign",
      text: "Ying Xue left the path at the first bend, as she always does now, and you have been reading her trail for an hour: a twig bent at knee height, a stone turned dark side up, a pine needle laid across another in a cross. You find her crouched on a boulder above the stream, chewing a strip of dried venison. She sniffs once. “Slow. Better than last time.” She tosses you the other half. “Rangers make a game of it, children. Lay sign, follow sign.” She chews. “Three years in the tomb I killed anyone who followed me.” The deadpan doesn't change, but she doesn't look away. “You follow every walk. Hundred li of it. I lay the sign so you can.” Sniff. “Wind's turned. Next stretch I'm going harder. Keep up, Big Cat.”",
      choices: [
        { label: "Tell her you will always find her, wherever she goes", tone: "right", r: 2, qi: 30, trust: 6, msg: "She sniffed, said that was a threat in ranger country, and laid an easier trail the whole way home." },
        { label: "Lay a trail of your own and make her hunt you", tone: "demon", d: 2, qi: 32, affection: 5, skillXp: { skill: "hunting", amount: 40 }, msg: "It took her until dusk to find you, and she was grinning the whole way when she did." },
        { label: "Ask what the crossed needle means in ranger sign", tone: "neutral", qi: 34, affection: 3, trust: 3, msg: "She said it meant safe water ahead, then admitted she had made it up for you on your first walk." },
      ],
    },
    {
      li: 300,
      title: "The Den",
      text: "On the south face, below a leaning slab of granite, there is a dry hollow that holds the afternoon sun, and Ying Xue has started stopping there the way a lynx stops at a warm rock. Today she scratches a mark on the slab with her knife: two lines and a paw. “Den,” she says. “Ours. Marked now.” She drops her fur cloak, curls on it, and turns her back to you. Sniff. “Ranger rule. You only sleep with your back to your band.” A long pause. “Haven't, since Lu.” Her voice is already going slow and heavy with sun. “Wake me if anything bigger than you comes up the slope.” Another pause. “Nothing will.” Within a few breaths she is asleep, and you sit with your back against the warm stone beside her, keeping watch, until the shadows move.",
      choices: [
        { label: "Keep watch, still, until she wakes on her own", tone: "right", r: 2, qi: 34, trust: 7, msg: "She woke at dusk, sniffed the air, found you exactly where she left you, and said nothing for a long while." },
        { label: "Throw your cloak over her and claim half the den", tone: "demon", d: 2, qi: 32, affection: 7, msg: "She muttered that you were a greedy cat, then shifted over to give you exactly half the warm stone." },
        { label: "Carve your own mark beside hers on the slab", tone: "neutral", qi: 38, affection: 3, trust: 4, msg: "She opened one eye, judged your mark a poor paw and a worse cat, and went back to sleep content." },
      ],
    },
    {
      li: 1000,
      title: "One Note, Band Comes",
      text: "A thousand li, and Ying Xue marks it the ranger way: she drops a fresh-killed snow hare at your feet without a word. Then, after a sniff at the wind, she pulls a cord from inside her collar. On it hangs a small whistle of yellowed bone. “Lu carved it. Caribou shin. I was six.” She turns it in her fingers. “Band whistle. One note. Blow it, band comes.” Her face doesn't move. “Blew it in the tomb three years. Nobody came.” She loops the cord over your head and tugs it straight, rough, like checking a snare. “Yours now. You blow it, I come. Anywhere. Through anything.” Sniff. “Don't waste it on supper.” She turns to go, then stops without looking back. “Thousand li, Big Cat. Never followed anyone so far. Never let anyone follow me half of it.”",
      choices: [
        { label: "Promise to blow it only when you truly need her", tone: "right", r: 2, qi: 40, trust: 8, msg: "She nodded once, satisfied, and walked the rest of the way home close enough for your sleeves to brush." },
        { label: "Blow it at once, just to watch her come", tone: "demon", d: 2, qi: 38, affection: 8, msg: "She was at your side before the note faded, called you a terrible cat, and did not step away." },
        { label: "Skin the hare and cook it for both of you", tone: "neutral", qi: 44, affection: 4, trust: 4, skillXp: { skill: "cooking", amount: 50 }, msg: "You roasted the hare on the ridge, and she ate her half and never once said thank you, which meant it." },
      ],
      keepsake: {
        name: "Ying Lu's Bone Whistle",
        desc: "A small whistle of yellowed caribou bone that Ying Xue's brother carved for her when she was six. She blew it for three years in the tomb and no one came. Now, when you blow it, she will.",
      },
    },
  ],

  lengshuang: [
    {
      li: 100,
      title: "The First Silent Li",
      text: "The first li of every walk is silent. Leng Shuang set the rule on your first day out, with a look rather than a word, and you have kept it ever since: the crunch of the path, her white cloak moving beside you, the wind along the ridge. At the old marker post she speaks at last, as she always does there. “At court, silence is a blade. We let it hang over an envoy until he confesses things We never asked.” She looks along the ridge, not at you. “Ten years We have not had a silence that was not drawn.” Her breath smokes in the cold air. “Yours is not drawn. It simply walks beside Us.” A long pause, a court pause, then something softer. “I find I wait for that first li all morning. That is all.” She walks on, a little more slowly than before.",
      choices: [
        { label: "Keep the next li silent too, as a gift", tone: "right", r: 2, qi: 32, trust: 6, skillXp: { skill: "meditation", amount: 40 }, msg: "You walked on without a word, and when you glanced at her, the Queen was very nearly smiling." },
        { label: "Say her silences belong to you now, drawn or not", tone: "demon", d: 2, qi: 30, affection: 6, msg: "She stopped, regarded you as she would a rebel lord, and then, unbelievably, did not deny it." },
        { label: "Ask what she says to envoys who never confess", tone: "neutral", qi: 34, affection: 3, trust: 3, msg: "She told you, coldly and in detail, and you were glad that no envoy had ever walked this ridge." },
      ],
    },
    {
      li: 300,
      title: "The Quiet Mirror",
      text: "High on the ridge there is a shallow pool in the rock, and each walk Leng Shuang lays her bare palm on it and freezes it clear as glass. Today she names it. “The Quiet Mirror. It reflects no court.” She steps onto the ice and, after a moment, glides. Once. Then a wide, careful arc. “My mother taught me on a pool like this. Before Our eighth winter, before the audiences.” She turns, slow, cloak drifting. “A queen does not skate. A queen cannot be seen to fall.” She completes the circle and stops in front of you, cheeks faintly coloured by the cold, or by something else. “I had not skated in ten years. Here I have skated every walk.” A pause. “Should We ever fall on this ice, Sovereign, you will not have seen it.” Her eyes hold yours. “Promise Us.”",
      choices: [
        { label: "Promise, and mean it as an oath", tone: "right", r: 2, qi: 34, trust: 7, msg: "She accepted the oath with a regal nod, and then skated until the light failed, falling exactly once." },
        { label: "Step onto the ice and catch her before she falls", tone: "demon", d: 2, qi: 32, affection: 7, msg: "She did not fall, but she let you keep hold of her hands for one whole circle of the pool." },
        { label: "Ask her to teach you, since you have never skated", tone: "neutral", qi: 38, affection: 4, trust: 3, skillXp: { skill: "vitality", amount: 40 }, msg: "You fell often and gracelessly, and the Snow Queen of Frostveil laughed aloud on the Quiet Mirror." },
      ],
    },
    {
      li: 1000,
      title: "Something Only Hers",
      text: "A thousand li ends at the Quiet Mirror, and Leng Shuang does not freeze the pool today. Instead she unclasps something from beneath her collar: a bead of clear ice-jade on a silver chain, and inside it a single snowflake, perfect, unmelted. “The first snow I ever called,” she says. “My mother caught one flake on her fingertip and sealed it, laughing. She said every queen needs one thing that is only hers.” She holds it out on her bare palm. “I have worn it under Our armour through every audience, every war, every winter of the crown.” Her voice does not shake; it simply drops, all the way to I. “A thousand li, {name}. I have not walked so far beside anyone in my life. I wish you to carry something that is only mine.” A breath. “That is all.” It is not all, and you both know it.",
      choices: [
        { label: "Wear it beneath your robes, over your heart", tone: "right", r: 3, qi: 40, trust: 8, msg: "She fastened the chain herself, her bare fingers careful at your nape, and stepped back only slowly." },
        { label: "Take it, and her bare hand with it", tone: "demon", d: 2, qi: 38, affection: 8, msg: "She let you keep her hand all the way back down the ridge, and her court would never have believed it." },
        { label: "Ask what her mother meant her to keep it for", tone: "neutral", qi: 44, affection: 5, trust: 3, skillXp: { skill: "rites", amount: 50 }, msg: "She said her mother never told her, and that she thought, at last, she had worked it out alone." },
      ],
      keepsake: {
        name: "The Unmelted Snowflake",
        desc: "A bead of clear ice-jade on a silver chain, holding the first snowflake Leng Shuang ever called, at six. Her mother sealed it, laughing; the Queen wore it beneath her armour for every year of her reign.",
      },
    },
  ],

  duguxue: [
    {
      li: 100,
      title: "Ambush at Any Bend",
      text: "Somewhere on every walk Dugu Xue attacks you. No warning, no speech: a flick of steel from behind a pine, a heel hooked at your ankle on a narrow ledge. It started on the first day and became the rule by the tenth. Whoever is caught off guard carries both swords the rest of the way. Today she drops on you from a rock at the hundredth li, and you turn her blade a hair from your ear and catch her wrist. She lands, laughs, and slings your sword over her shoulder beside her own. “My carry. Caught me reaching. Sloppy.” She walks on, pleased. “Clan never ambushed me. Too scared. Tomb didn't need to.” A grin over her shoulder. “You're the only one who fights me just to walk home with me. By the Tomb, I like it.”",
      choices: [
        { label: "Thank her for a clean fight, and mean it", tone: "right", r: 2, qi: 30, trust: 6, msg: "She looked surprised, then laughed and said nobody had ever thanked her for trying to take their ear off." },
        { label: "Ambush her back before the next bend", tone: "demon", d: 2, qi: 32, affection: 5, skillXp: { skill: "might", amount: 40 }, msg: "You caught her at the next bend, and she carried every sword home, laughing the whole way." },
        { label: "Point out that her guard drops when she laughs", tone: "neutral", qi: 34, affection: 3, trust: 3, msg: "She scowled, tested it against a pine, found you were right, and fixed it before the gate." },
      ],
    },
    {
      li: 300,
      title: "Twin Cut",
      text: "On the west ridge there is a boulder split clean down the middle, both halves still standing a hand's width apart, as if one stroke went through and nothing fell. Dugu Xue sits between them every walk, back against one half, boots on the other. Today she pats the stone. “Twin Cut. Named it.” She uncorks her jar of sorghum spirit, drinks, passes it. “When they opened the Tomb, the elders took my brother's sword first. Checked its edge. Then they looked at me.” She laughs, short. “Eleven. Blood to the eyebrows. They checked the sword.” She takes the jar back. “Nobody's asked about him since. Nineteen years. Then you did.” She knocks her knuckles on the stone beside her. “Same rock. Two halves. Both still standing. That's what I want for him. Not a grave. Not a song. Just that.”",
      choices: [
        { label: "Ask her to tell you one thing about him", tone: "right", r: 2, qi: 34, trust: 7, msg: "She told you he cheated at every game on the clan wall, and laughed until she had to wipe her eyes." },
        { label: "Say you'd have cut down every elder who did that", tone: "demon", d: 2, qi: 32, affection: 6, msg: "She grinned with all her teeth, said most of them were dead already, and drank to the ones who weren't." },
        { label: "Sit against the other half and share the jar", tone: "neutral", qi: 38, affection: 4, trust: 3, msg: "You drank in silence between the halves, and she put her boots up on your knees as though they belonged there." },
      ],
    },
    {
      li: 1000,
      title: "The Point of It",
      text: "At the thousandth li Dugu Xue does not ambush you. That alone tells you something is coming. At Twin Cut she sits, unwraps a strip of black leather, and lays what it holds across your palm: a short knife no longer than your hand, its blade a sliver of old dark steel with a nick in the edge. “My first sword. The point of it. Snapped in the Tomb, second night.” She taps it. “Held it in my fist all the way out. Cut my hand to the bone. Didn't let go.” She laughs. “Yan Ming ground it into that when I was fifteen. Nobody's touched it since.” She closes your fingers over it, rough, quick. “Thousand li. Never walked that far with anyone who didn't want to fight me or bury me.” A sideways look, almost shy. “You only ever wanted the first. By the Tomb. Keep it.”",
      choices: [
        { label: "Carry it at your belt, where she can see it", tone: "right", r: 2, qi: 40, trust: 8, msg: "She checked the knot you tied, grunted approval, and walked beside you instead of a step ahead." },
        { label: "Cut your own palm on it, so it knows you too", tone: "demon", d: 2, qi: 38, affection: 8, msg: "She stared, then laughed so hard she had to sit down, and bound your hand herself with her sleeve." },
        { label: "Offer to hone out the nick before it catches", tone: "neutral", qi: 44, affection: 4, trust: 4, skillXp: { skill: "forging", amount: 50 }, msg: "She told you to leave the nick, because it was where the Tomb had bitten, and you left it." },
      ],
      keepsake: {
        name: "The Tomb Point",
        desc: "The snapped point of the sword Dugu Xue carried into the Sword Tomb at eleven, held in her fist all the way out. Yan Ming ground it into a small knife; nobody else has touched it since.",
      },
    },
  ],

  yanming: [
    {
      li: 100,
      title: "The Singing Stone",
      text: "At the spring halfway up the ridge there is a grey stone the size of an anvil, and when Yan Ming first rapped it with her little hammer, it rang. Now she strikes it on every walk, once, and the two of you stand still until the note dies away over the valley. Today she listens with her eyes shut. “Hear that? Clean. No crack in it anywhere.” She pockets the hammer. “Da's last commission was a bell for Furnace Town. I've cast it six times since he passed. Six cracks.” Her big laugh comes, but smaller. “So I come and listen to a rock that gets it right without trying. Reminds my ears.” She nudges you with a sooty elbow. “And you stand there like it's a temple bell, every time, Sovereign. Never once asked to move on. That's why I let you carry the ale.”",
      choices: [
        { label: "Tell her the seventh casting will ring like this", tone: "right", r: 2, qi: 30, trust: 6, msg: "She snorted at your confidence, then hummed the stone's note under her breath all the way home." },
        { label: "Strike it yourself, harder, and make it sing", tone: "demon", d: 2, qi: 32, affection: 5, skillXp: { skill: "mining", amount: 40 }, msg: "The stone rang loud enough to scatter the crows, and she whooped as if you had pulled a perfect pour." },
        { label: "Ask what alloy a bell with that voice would need", tone: "neutral", qi: 34, affection: 3, trust: 3, skillXp: { skill: "forging", amount: 40 }, msg: "She sketched the mix in the mud with a stick and argued with herself about tin until the ale was gone." },
      ],
    },
    {
      li: 300,
      title: "Banked Fire",
      text: "On the far shoulder of the ridge, where the black rock stays warm long after sunset, Yan Ming has made a little hearth of stones, and every walk she lights it with a coal carried up in a clay pot. Today she sits back on her heels and names it. “Banked Fire. That's what this is.” She rakes ash gently over the coals. “Da banked the forge every night. Said a fire that never rests burns the house down.” She laughs, warm and rough. “Never listened. Twenty years I've had my own forge, and I've never once let it go low. Folk tell me to rest and I hit something.” She holds her big scarred hands to the coals. “Up here I bank it. Sit. Do nothing. Don't even mind.” Then, quieter, to the coals and not to you: “Only with you, mind. Don't go telling the Wastes.”",
      choices: [
        { label: "Promise to keep her secret and her fire", tone: "right", r: 2, qi: 34, trust: 7, msg: "She laughed and told you that was a smith's oath, then made you swear it again over the coals." },
        { label: "Tell her this fire answers to you now", tone: "demon", d: 2, qi: 32, affection: 7, msg: "She grinned and called you a cheeky Sovereign, but she let you rake the ash for the rest of the evening." },
        { label: "Set a pot of ale by the coals to warm", tone: "neutral", qi: 38, affection: 4, trust: 3, skillXp: { skill: "cooking", amount: 40 }, msg: "The ale came out spiced with ash, and she declared it the finest she had drunk outside Furnace Town." },
      ],
    },
    {
      li: 1000,
      title: "A Bell That Rang True",
      text: "At the singing stone, a thousand li from the first walk, Yan Ming strikes it once, as always. Then she fishes something out of her apron and rings it beside the rock: a little bronze bell no bigger than a plum. The two notes meet in the air and are the same note. “Cast it from the six cracked bells,” she says, and her grin wobbles. “Melted the lot. Every one I spoiled for Da. Took the note from this rock, walk by walk.” She turns it in her fingers: no crack, anywhere. “Not the town's bell. That one's still waiting. But it's the first I ever cast that rang true.” She presses it into your palm and holds your hand closed round it with both of hers, hot as a forge. “{name}.” Your name, not your title. “Thousand li. Ring it when you need someone loud.”",
      choices: [
        { label: "Ring it once, gently, and thank her by name", tone: "right", r: 2, qi: 40, trust: 8, msg: "The little bell rang true over the valley, and she wiped her eyes with a sooty thumb and blamed the smoke." },
        { label: "Say you'll ring it whenever you want her near", tone: "demon", d: 2, qi: 38, affection: 8, msg: "She roared with laughter, told you she would come running anyway, and dared you to test it before supper." },
        { label: "Tap it with her hammer to check the temper", tone: "neutral", qi: 44, affection: 4, trust: 4, skillXp: { skill: "forging", amount: 50 }, msg: "She handed you the hammer, watched you listen like a smith, and nodded slowly as if you had passed." },
      ],
      keepsake: {
        name: "The Ridge-Note Bell",
        desc: "A plum-sized bronze bell Yan Ming cast from the melted metal of six cracked bells she made for her father's last commission. Tuned to the singing stone on the ridge, it is the first she ever cast that rang true.",
      },
    },
  ],

  fengling: [
    {
      li: 100,
      title: "War Tribute",
      text: "Every walk begins with a wager. Feng Ling calls it at the first step, before the gate has closed behind you: first hawk, first deer, whose boot hits the crest stone first. The stakes are always ‘war tribute’, never named in advance. Today she wins the hawk by a heartbeat and pokes your chest. “Tribute. I'll think of something worse than last time.” You point out that she could simply ask for whatever she likes. She snorts. “Ask? Pretty one, I was raised in a baggage cart. Anything handed to you there was bait.” She shoulders her cloak and marches on, setting a camp cadence you could walk to in your sleep by now. “Things you win, you keep. Things you're given, someone comes back for.” A sideways grin. “So I win you. Hundred li of it. Get used to it.”",
      choices: [
        { label: "Hand her your cloak pin, freely, nothing owed", tone: "right", r: 2, qi: 30, trust: 6, msg: "She turned the pin over suspiciously, waited for the catch, and pinned it to her own collar when none came." },
        { label: "Raise the stakes for tomorrow: winner takes all", tone: "demon", d: 2, qi: 32, affection: 6, msg: "She laughed from the belly, shook on it like a treaty, and was at the gate before dawn to collect." },
        { label: "Insist on naming the tribute before the next bet", tone: "neutral", qi: 34, affection: 3, trust: 3, stones: 30, msg: "She haggled like a quartermaster, settled on a jug of spirit wine, and won it back from you by noon." },
      ],
    },
    {
      li: 300,
      title: "The Thirteenth Banner",
      text: "On a bare knoll above the pass, Feng Ling has driven a pine pole into a crack in the rock. No cloth flies from it; she has never let you tie one on. Today she leans her shoulder against it and names it. “The Thirteenth Banner.” She looks out over the ridges. “Twelve I took. Every one has a page in my ledger. Names. Copied out letter by letter, badly.” Her thumb works along the grain of the pole. “This one has no page. Nobody died for this hill. Nobody sold anyone for it. We just walked here, you and me, enough times that it's ours.” She turns, and for once there is no grin. “That ledger's long, pretty one. I'll not write your name in it. You hear me? Not ever.” Then the grin comes back, fierce. “That's an order. Even villains take orders from a queen.”",
      choices: [
        { label: "Promise she will never have to write it", tone: "right", r: 2, qi: 34, trust: 7, msg: "She held your gaze like a captain judging a recruit, then clasped your forearm, soldier to soldier." },
        { label: "Tell her you take no orders, only banners", tone: "demon", d: 2, qi: 32, affection: 7, msg: "She barked a laugh, called you insufferable, and leaned against the pole beside you until the light went." },
        { label: "Offer to cut a proper flag for the pole", tone: "neutral", qi: 38, affection: 4, trust: 3, stones: 35, msg: "She refused at once, said an empty pole frightened her rivals more, and let you carve a mark on it instead." },
      ],
    },
    {
      li: 1000,
      title: "Notches on Both Sides",
      text: "At the Thirteenth Banner, a thousand li from the first wager, Feng Ling doesn't call a bet. She pulls something from her boot instead: a short drumstick of dark wood, its grip worn pale and its whole length cut with tiny notches. “Drummer Pang's. He left it to me. One stick. The other went in the pyre with him.” She runs her thumb down the notches. “One for every march I came home from. Ran out of room at twenty-six.” She turns it over. The other side is notched too, fresher, in neat rows. “Our walks. Every one. I counted.” She slaps it into your palm and closes your hand round it with a grip like a vice. “Not a gift. Tribute. You won it.” Her voice roughens. “Won it walking, pretty one, which is harder than any siege I ever laid. So keep it. And don't you dare stop.”",
      choices: [
        { label: "Accept it as tribute, and vow to keep walking", tone: "right", r: 2, qi: 40, trust: 8, msg: "She nodded once, as at a treaty sealed, and set a slower pace home than she ever had before." },
        { label: "Beat out a charge on her pauldron with it", tone: "demon", d: 2, qi: 38, affection: 8, msg: "She roared with laughter, answered the beat on your chest with her fist, and marched you home in step." },
        { label: "Cut today's notch yourself, before you forget", tone: "neutral", qi: 44, affection: 4, trust: 4, stones: 50, msg: "You cut it with her knife, crooked, and she inspected it and declared it worse than her handwriting." },
      ],
      keepsake: {
        name: "Drummer Pang's Stick",
        desc: "A worn drumstick of dark wood that old Drummer Pang left Feng Ling. One side is notched for every march she came home from; the other, in fresher cuts, for every walk she has taken with you.",
      },
    },
  ],
};
