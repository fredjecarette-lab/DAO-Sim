import type { WalkTidbit } from "./types";

export const TIDBITS: Record<string, WalkTidbit[]> = {
  liuqing: [
    {
      id: "liuqing_boatmans_knots",
      minAffection: 0,
      look: "travel",
      title: "The Boatman's Knots",
      text: "A rope bridge sways over a gorge on the eastern trail, one of its knots worn to a whisker. Liu Qing kneels and reties it without looking, her fingers quicker than her words. “Old Uncle Pei poled Madam Rong's boat at night. He taught me forty knots, and every one holds until you pull the right tail.” She tugs it, satisfied. “A knot is only a secret with a tail, patron. Shall we say I learned my trade from a boatman?”",
      choices: [
        { label: "Ask her to teach you one of Uncle Pei's knots", tone: "right", r: 2, qi: 18, trust: 4, msg: "She taught you the boatman's hitch twice, then laughed when your hands remembered it before your head did." },
        { label: "Ask her which tail unties her", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She hummed, slid the end of her sash into your palm and walked on without waiting for an answer." },
        { label: "Check the rest of the bridge before you cross", tone: "neutral", qi: 16, affection: 2, trust: 3, msg: "Three more knots were rotten; she retied them all and charged you a kiss she never collected." },
      ],
    },
    {
      id: "liuqing_orchid_oil",
      minAffection: 0,
      look: "summer",
      title: "Orchid Oil",
      text: "Wild orchids grow out of a crack in the cliff, pale and stubborn, and Liu Qing stops to breathe them in with her eyes shut. “On the boat every girl was washed in the same jasmine water, so no guest could say which of us he'd had.” A soft hum. “The first coin I ever kept from Madam Rong, I spent on a thimble of orchid oil. I smelled like myself for the first time. Three days hungry, and worth every one.”",
      choices: [
        { label: "Tell her she has smelled like herself ever since", tone: "right", r: 2, qi: 16, affection: 3, trust: 3, msg: "She laughed softly and pretended the mountain wind had brought the colour to her cheeks." },
        { label: "Lean close and say you'd know her anywhere", tone: "demon", d: 2, qi: 18, affection: 5, msg: "“Flatterer,” she murmured, and walked the next stretch near enough for you to prove it." },
        { label: "Dig her a root to make a proper oil", tone: "neutral", qi: 12, affection: 3, skillXp: { skill: "foraging", amount: 30 }, msg: "You eased a single orchid root from the rock, and she wrapped it in her sleeve like a jewel." },
      ],
    },
    {
      id: "liuqing_sound_teeth",
      minAffection: 35,
      title: "Sound Teeth",
      text: "In the village below, a farmer at the horse fair pries open a mule's mouth to count its teeth, and Liu Qing stops walking. “That is how they checked me. Father counted the silver twice; the clerk counted my teeth once.” She touches her lip. “I bit his thumb to the bone. The only time I've ever bitten anyone in earnest.” A slow, crooked smile. “I've always wondered if that's why he wrote ‘sound teeth’. Professional respect.”",
      choices: [
        { label: "Say nobody will ever count her again", tone: "right", r: 2, qi: 20, trust: 5, msg: "She took your arm and did not let go of it until the fair was out of sight." },
        { label: "Ask the clerk's name, and say no more", tone: "demon", d: 3, qi: 18, trust: 4, msg: "She told you his name with a cat's smile, and you both knew he would sleep badly this year." },
        { label: "Point out that the mule has just bitten the farmer", tone: "neutral", qi: 16, affection: 4, msg: "Liu Qing laughed until she had to lean on a fence post, and blessed the mule by name." },
      ],
    },
    {
      id: "liuqing_unfinished_lullaby",
      minAffection: 60,
      look: "winter",
      title: "The Unfinished Lullaby",
      text: "Snow falls soft on a ledge above the sleeping valley, and Liu Qing hums under her breath, a little river lullaby about a crane. She stops, as she always does, before the last line. “I taught it to a frightened girl on the boat once. I never sang her the ending: it's where the crane flies home, and neither of us had one.” Her gloved hand finds yours. “Lately I wonder how it goes, my dear. I may need somewhere to learn it.”",
      choices: [
        { label: "Tell her Cloudpeak will do for a home", tone: "right", r: 3, qi: 24, trust: 5, msg: "She sang the last line then, very quietly, and it turned out to be about a mountain." },
        { label: "Pull her into your cloak and say she has one", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She stayed inside your cloak until the snow stopped, humming the ending against your chest." },
        { label: "Hum the tune back to her, badly", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "She corrected you twice, then gave up and laughed, and the lullaby kept you both warm downhill." },
      ],
    },
  ],

  fengzhi: [
    {
      id: "fengzhi_plum_shade",
      minAffection: 0,
      look: "summer",
      title: "The Plum Tree's Shade",
      text: "The trail passes a cottage whose single plum tree shades half the road, and Feng Zhi pauses beneath it, tapping her jade seal against her lips. “As third daughter We were given the smallest courtyard in the palace. One plum tree, nothing else.” A faint smile. “We rented its shade to the eunuchs at a copper an hour. Our first revenue. We were eight, and the Chamberlain called it treason.” She glances up at the branches. “It was merely good accounting.”",
      choices: [
        { label: "Pay the cottager a copper for the shade", tone: "right", r: 2, qi: 16, trust: 4, msg: "The old woman stared at the coin, and Feng Zhi decreed you an honest tenant for life." },
        { label: "Ask what she charged the Chamberlain", tone: "demon", d: 2, qi: 20, affection: 5, msg: "“Double,” she said, “and he paid it,” and her laugh was the first unguarded one of the day." },
        { label: "Point out she undercharged for a palace tree", tone: "neutral", affection: 3, stones: 20, msg: "She conceded the point gravely, and spent the next li pricing every tree you passed." },
      ],
    },
    {
      id: "fengzhi_frog_inkstone",
      minAffection: 0,
      title: "A Frog in the Inkstone",
      text: "Rain drums on the roof of a hillside pavilion where you shelter, and a small green frog hops onto the bench between you. Feng Zhi regards it coldly. “At the governor's lessons, Zhao Linyu counted her sums on her toes beneath the table. We reported her. The next morning there was a frog in Our inkstone.” She sniffs. “Master Lou called it a lesson in consequences. We have taxed her family ever since. We have not forgiven the frog.”",
      choices: [
        { label: "Carry the frog out to the long grass", tone: "right", r: 2, qi: 16, trust: 4, msg: "She watched you set it down gently and remarked that mercy to frogs was noted, if unwise." },
        { label: "Suggest it ends up in Zhao Linyu's teacup", tone: "demon", d: 2, qi: 18, affection: 5, msg: "Feng Zhi did not smile, quite, but she wrote the idea down in her little ledger." },
        { label: "Ask who was better at sums in the end", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 25 }, msg: "“Linyu,” she admitted, and then taught you harbour arithmetic until the rain stopped." },
      ],
    },
    {
      id: "fengzhi_palmed_stone",
      minAffection: 35,
      title: "The Palmed Stone",
      text: "On a flat rock at the summit someone has scratched a weiqi grid, and shepherds have left pebbles on it. Feng Zhi takes a black stone from her own sleeve and sets it down. “My mother hid one of these in her sleeve every game. Badly. The whole court knew.” She speaks softly, without the royal ‘We’. “She said a cheat you let them see is forgiven; it's the one they find later that hangs you. This was the last stone she palmed. I have carried it eight years.”",
      choices: [
        { label: "Tell her you would have liked her mother", tone: "right", r: 2, qi: 20, trust: 5, msg: "Feng Zhi said her mother would have cheated you blind, and looked pleased about it all afternoon." },
        { label: "Palm the stone yourself and make her find it", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She found it in your collar within three breaths, and her fingers stayed rather longer than a search required." },
        { label: "Play the shepherds' game out with her", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "She won by one stone, checked your sleeves for a hidden one, and seemed disappointed to find nothing." },
      ],
    },
    {
      id: "fengzhi_lights_below",
      minAffection: 60,
      look: "winter",
      title: "Lights Below",
      text: "At dusk the first snow dusts the ridge, and far below a river town lights its lanterns one by one. Feng Zhi stands very still. “When they exiled me, the barge left the capital at dusk. I counted its lights as they went out behind us, and swore I would never look back at a lit city again.” Her hand finds your sleeve. “I have kept that oath eight years. Tonight I find I am looking.” A breath. “Do not make me say why.”",
      choices: [
        { label: "Say nothing, and look with her", tone: "right", r: 3, qi: 24, trust: 5, msg: "You watched the town together until the last lantern went out, and she never let go of your sleeve." },
        { label: "Say why for her, softly, in her ear", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She declared it an outrageous liberty, and leaned back against you while the snow settled on you both." },
        { label: "Count the lanterns aloud with her", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "There were ninety-one; she said the number belonged to her now, and wrote it in her ledger." },
      ],
    },
  ],

  yaoling: [
    {
      id: "yaoling_slow_moss",
      minAffection: 0,
      look: "summer",
      title: "The Slow Moss",
      text: "Halfway up the trail Yao Ling presses her cheek to a mossy boulder and listens, eyes closed. “Mm-hm. A deer at dawn, and a hunter who overslept.” She beams at you. “When I was a mushroom, moss were the only ones who talked back. Very slowly. One word a season.” She pats the stone fondly. “The moss on my old cliff started saying ‘hello’ when I was a sprout, Sunlight. I'm still waiting for the rest of the sentence. I think it'll be lovely.”",
      choices: [
        { label: "Sit and wait with her for another word", tone: "right", r: 2, qi: 22, trust: 4, msg: "No word came, but she said the moss liked you, and that was nearly as good." },
        { label: "Whisper to the moss that she belongs to you", tone: "demon", d: 2, qi: 18, affection: 5, msg: "Yao Ling went pink to the ears and said the moss would be gossiping about it for a century." },
        { label: "Ask what the moss says about you", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "“Old roots,” she reported gravely, then showed you where the best spirit moss grew." },
      ],
    },
    {
      id: "yaoling_planted_sandals",
      minAffection: 0,
      title: "Planted Sandals",
      text: "A goatherd's child skips past in new straw sandals, and Yao Ling watches her feet with deep suspicion. “My first day in human shape, a goatherd girl gave me a pair just like those. I didn't know what they were for.” She sighs. “So I planted them. Watered them every morning for a month. Nothing came up, Sunlight. Not one leaf.” She wiggles her bare toes on the warm stones. “I've been disappointed in shoes ever since.”",
      choices: [
        { label: "Kick off your boots and walk barefoot with her", tone: "right", r: 2, qi: 18, affection: 4, trust: 2, msg: "She whooped, and the two of you walked the next li over warm stones, scandalising a passing goat." },
        { label: "Offer to carry her instead, shoes or no shoes", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She accepted at once, rode on your back for half a li and named every plant you passed." },
        { label: "Point out that sandals are made of dead straw", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "farming", amount: 25 }, msg: "She gasped on the straw's behalf, then made you plant a proper seed in the goatherd's field." },
      ],
    },
    {
      id: "yaoling_out_of_spite",
      minAffection: 35,
      title: "Out of Spite",
      text: "In a misty clearing a cluster of wild lingzhi grows from a fallen log, and Yao Ling kneels to stroke their caps. “A picker reached for me once. Old woman, kind face, a basket full of my cousins.” Her voice stays light; her leaves do not. “I was so angry I stood up. Just stood up, out of the bark, with legs. She screamed and dropped the basket.” A small grin. “Everyone thinks I took human shape to see the world. It was spite, Sunlight. Pure spite.”",
      choices: [
        { label: "Help her hide this log's lingzhi from pickers", tone: "right", r: 3, qi: 20, trust: 5, msg: "You draped the log in ferns together, and she whispered to each little cap that it was safe now." },
        { label: "Tell her spite suits her beautifully", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She tried to look stern, failed, and announced she would be spiteful at you far more often." },
        { label: "Ask what became of the basket", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "foraging", amount: 30 }, msg: "She had tipped every cousin back onto the hillside, she said, and three of them still grow there." },
      ],
    },
    {
      id: "yaoling_leaves_kept",
      minAffection: 60,
      title: "Leaves Kept",
      text: "Autumn has turned the ridge maples red, and Yao Ling keeps reaching up to touch the leaves in her own hair. “Every autumn I drop a few. It's nothing. Herb spirits shed.” She goes quiet, which she almost never does. “Since I met you I've kept every one, pressed in a book under my pillow. Thirty-one. I count in leaves, you know.” She holds your hand against her hair. “This year I don't want to drop any, Sunlight. I want to keep every bit of this.”",
      choices: [
        { label: "Promise to help her keep every one", tone: "right", r: 3, qi: 24, trust: 5, msg: "She pressed a red maple leaf into your palm for you to keep as well, and you did." },
        { label: "Catch the next leaf that falls and keep it yourself", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She watched you tuck her leaf inside your robe, over your heart, and forgot what she had been saying." },
        { label: "Tell her a few falling leaves make room to grow", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "farming", amount: 25 }, msg: "“Spoken like a gardener,” she said, laughing through wet eyes, and let one leaf go to the wind." },
      ],
    },
  ],

  xiuyin: [
    {
      id: "xiuyin_missing_step",
      minAffection: 0,
      look: "travel",
      title: "The Missing Step",
      text: "A ruined shrine sits at the top of a mossy stair, and Xiu Yin climbs it slowly, lips moving. At the top she frowns. “A hundred and seven. It should be a hundred and eight.” She looks back down. “My teacher made me count every stair I ever climbed. Stairs are where the old builders hid their nodes… mm. Their array points, I mean.” She crouches by a cracked slab. “Someone took a step away. Badly. I'd like to know why.”",
      choices: [
        { label: "Help her search the ferns for the missing step", tone: "right", r: 2, qi: 18, trust: 4, msg: "You found it in the ferns, carved with a crooked ward, and she sketched it until the light went." },
        { label: "Kick the cracked slab and see what wakes", tone: "demon", d: 2, qi: 24, affection: 4, msg: "Nothing woke but a startled pheasant, and Xiu Yin laughed aloud before she could stop herself." },
        { label: "Ask how many steps the Scripture Tower has", tone: "neutral", qi: 16, affection: 3, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "“Three hundred and twelve,” she said at once, and drew you its hidden array in the margin of her notes." },
      ],
    },
    {
      id: "xiuyin_crooked_flute",
      minAffection: 0,
      title: "The Crooked Flute",
      text: "Wind combs through a stand of mountain bamboo, and one hollow stem whistles a single clear note. Xiu Yin stops as if called by name. “My first flute was cut from a crooked stem like that one. Teacher said straight bamboo is for scholars and crooked bamboo is for music.” She turns her own flute in her fingers. “I couldn't play it for a whole year. Only the wind could, when I left it in the window.” A pause. “…Mm. Some days it still plays better than I do.”",
      choices: [
        { label: "Ask her to answer the bamboo's note", tone: "right", r: 2, qi: 22, trust: 4, msg: "She played one note back to the grove, and for a moment the whole ridge seemed to hold its breath." },
        { label: "Cut the crooked stem and make her a new flute", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She scolded you for brute force, then kept the rough-cut stem tucked carefully in her sleeve." },
        { label: "Admit the wind plays better than you, too", tone: "neutral", qi: 18, affection: 4, msg: "She made a small, strangled sound that you later realised was Xiu Yin trying very hard not to laugh." },
      ],
    },
    {
      id: "xiuyin_sparrow_sill",
      minAffection: 35,
      title: "The Sparrow on the Sill",
      text: "A sparrow lands on a pine branch close enough to touch, and Xiu Yin whistles one soft note. It cocks its head. “In the Pavilion I had a sparrow. I taught her to come at that note.” She watches it hop. “Three years. Most of my hundred words were to her. I told her about the arrays, and Teacher, and… other things.” Her ears go red. “When I left, I left the window open. I hope she found someone who talks less.”",
      choices: [
        { label: "Ask what she told the sparrow about her teacher", tone: "right", r: 2, qi: 18, trust: 5, msg: "She told you, slowly, and it was the most she had said of Song Heng to anyone but her grandmother." },
        { label: "Ask what the ‘other things’ were", tone: "demon", d: 2, qi: 20, affection: 4, msg: "She went completely silent for a whole li, which you took, correctly, as an answer." },
        { label: "Whistle the note yourself and see who comes", tone: "neutral", qi: 16, affection: 3, trust: 2, msg: "A crow came, and Xiu Yin had to sit down on a root until she stopped laughing." },
      ],
    },
    {
      id: "xiuyin_four_notes",
      minAffection: 60,
      look: "winter",
      title: "Four Notes",
      text: "Snow muffles the whole ridge, and in the hush Xiu Yin raises her flute and plays a phrase you have never heard: slow, exact, a little sad. “Teacher made it from the rhythm of the oldest array on Grandmother's springs. It was my lullaby.” She lowers the flute. “I've added a bar. Four notes. It never resolved before; it does now.” She doesn't look at you. “It resolves on you. That's… technical. It's purely technical.”",
      choices: [
        { label: "Ask her to play it again, all the way through", tone: "right", r: 3, qi: 26, trust: 5, msg: "She played it three times, and on the third her four new notes were the steadiest of all." },
        { label: "Tell her you'll want a whole movement next", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Greedy,” she whispered, scarlet, and it turned out she had already begun writing one." },
        { label: "Hum the four notes back to her, nearly right", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "You were a quarter-tone flat, she said, and kept humming it with you all the way down." },
      ],
    },
  ],

  xuanji: [
    {
      id: "xuanji_thousand_cups",
      minAffection: 0,
      title: "A Thousand Cups",
      text: "At a wayside tea stall the old keeper scalds his leaves, and Xuan Ji winces, very politely. “Granny Hou taught me tea when I was eleven. She made me brew the same leaf a thousand times.” She accepts the cup anyway and sips. “Nine hundred and ninety-nine cups she spat into the stream. The thousandth she drank, and said nothing at all.” A dry smile. “Highest praise I ever had, young man. I've been chasing it for two hundred years.”",
      choices: [
        { label: "Thank the keeper and finish your cup", tone: "right", r: 2, qi: 16, trust: 4, msg: "Xuan Ji finished hers too, slowly, and left the old man a coin and a quiet word about his water." },
        { label: "Ask her to show the keeper how it's done", tone: "demon", d: 2, qi: 18, affection: 4, trust: 2, msg: "She took over his stall for a quarter hour, and the queue down the trail outgrew his firewood." },
        { label: "Ask whether you would pass Granny Hou's test", tone: "neutral", qi: 20, affection: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "“Mm. We'll see,” she said, and spent the walk teaching you how long a breath of steeping is." },
      ],
    },
    {
      id: "xuanji_village_wells",
      minAffection: 0,
      look: "summer",
      title: "Village Wells",
      text: "From the ridge you can see three villages smoking in the valley, and Xuan Ji names their wells by the colour of their cooking steam. “That one draws from a copper vein. Strong teeth, sour tempers.” She points. “That one boils lake water and adds too much ginger to hide it. And that one…” She narrows her eyes. “Mm. That one has a very good well, and lies to its neighbours about it.” She sips from her flask, amused. “Water never keeps a secret from me.”",
      choices: [
        { label: "Ask how to sweeten the lake village's water", tone: "right", r: 2, qi: 18, trust: 4, msg: "She told you which spirit reeds would clean it, and you sent word down to the headman that evening." },
        { label: "Say the liars will be sharing their well by spring", tone: "demon", d: 2, qi: 20, affection: 3, trust: 2, msg: "Xuan Ji laughed into her sleeve and said you would make a dreadful, wonderful magistrate." },
        { label: "Ask what your own water says about you", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "She tasted from your flask, considered at length, and would say nothing but “old”." },
      ],
    },
    {
      id: "xuanji_four_months",
      minAffection: 35,
      look: "travel",
      title: "Four Months Away",
      text: "A narrow goat track forks off the ridge toward the distant lowlands, and Xuan Ji looks down it for a long moment. “When I was thirty I ran away from the springs to become a wandering cultivator. Sword, hat, the whole costume.” She pours from her flask before going on. “Four months. I won one duel and lost two hats. Then the springs silted up without me, and I went home.” A dry, fond smile. “Song Heng never believed it. He met me after. I was very sensible by then.”",
      choices: [
        { label: "Tell her the springs were lucky to have her back", tone: "right", r: 2, qi: 18, trust: 5, msg: "“Mm. The springs were,” she agreed, and took your arm for the steep part without being asked." },
        { label: "Dare her to walk a li down the track with you", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She walked two, laughing, and came back with mud on her hem and colour in her face." },
        { label: "Ask about the one duel she won", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "might", amount: 25 }, msg: "A bandit with a cleaver, she said; she had beaten him with a teapot, and kept the dent to prove it." },
      ],
    },
    {
      id: "xuanji_snow_tea",
      minAffection: 60,
      look: "winter",
      title: "Snow-Water Tea",
      text: "Snow drifts onto the lid of her travelling kettle, and Xuan Ji brushes it in rather than away. “Song Heng proposed with snow tea. He melted it over a candle for an hour and steeped the leaves far too long.” She pours. “It was dreadful. I married him for it.” She hands you the cup and keeps her fingers on it a moment. “I'm telling you because I want you to know what I keep, young man. And that I find there's room beside it.”",
      choices: [
        { label: "Drink slowly and ask her to tell you more of him", tone: "right", r: 3, qi: 24, trust: 5, msg: "She talked of him until the kettle went cold, and laughed far more than she cried." },
        { label: "Brew the next pot yourself, badly, on purpose", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She drank your dreadful tea to the last drop, eyes bright, and called you an impossible young man." },
        { label: "Ask how long he steeped it, exactly", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "“Eleven breaths too long,” she said at once, and you understood she had counted them for a century and more." },
      ],
    },
  ],

  qinshuang: [
    {
      id: "qinshuang_nineteen_skips",
      minAffection: 0,
      look: "summer",
      title: "Nineteen Skips",
      text: "A still mountain tarn lies below the trail, and Qin Shuang is already scooping up flat stones. “Frostveil lakes freeze nine months a year. You can't skip on ice. Tried.” She flings one: eleven skips. “Learned on the one pond that thawed. Every summer. Alone, because Haoran was off being lucky.” Another stone: fourteen. “My record's nineteen. Nobody saw it. Still counts.” She slaps a stone into your palm and glares. “Go on. Beat nineteen, or don't talk to me.”",
      choices: [
        { label: "Throw your best and give her the true count", tone: "right", r: 2, qi: 18, trust: 4, msg: "You managed twelve; she counted aloud, called it seventeen out of pity, then took it back." },
        { label: "Skip one twenty times and watch her face", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“That doesn't count!” she shouted, and threw stones at the tarn until the sun went down." },
        { label: "Ask her to show you the wrist flick", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "She showed you three times, scowling, and when your fourth stone made nine she called it acceptable." },
      ],
    },
    {
      id: "qinshuang_losers_eat_first",
      minAffection: 0,
      title: "Losers Eat First",
      text: "The smell of mutton fat drifts up from a village below, and Qin Shuang's stomach growls loud enough to startle a crow. She glares at it. “Old Ba sold skewers at the clan gate. Every time I lost to Haoran, he gave me one free. Hottest on the grill.” She counts on her fingers, then gives up. “Forty-one skewers. He said losers eat first, so they've the strength to lose again.” Her jaw sets. “Best skewers in Frostveil. I hated every one.”",
      choices: [
        { label: "Promise her the first skewer after her next win", tone: "right", r: 2, qi: 18, trust: 4, msg: "She said it was a stupid promise, and held you to it before the day was out." },
        { label: "Go down and buy the whole grill", tone: "demon", d: 2, qi: 20, affection: 5, msg: "You came back with thirty skewers; she ate eleven, glaring, and called it a strategic resupply." },
        { label: "Ask whether Old Ba is still at the gate", tone: "neutral", qi: 16, affection: 3, trust: 3, msg: "“Still there,” she muttered, “still saving me a spicy one,” and her voice went a little rough." },
      ],
    },
    {
      id: "qinshuang_snow_cave",
      minAffection: 35,
      look: "winter",
      title: "The Snow Cave",
      text: "Snow piles against an overhang on the north face, and Qin Shuang kicks a hollow into the drift without thinking. “Dug one like this after loss nineteen. Cried in it. All night.” She says it fast, like tearing off a bandage. “Grandmother Qin came at dawn with a lantern. Didn't scold. Didn't say I'd win next time. Just sat in the snow with me till my hands stopped shaking.” She kicks the drift flat. “Only one who never told me to wait. Don't tell anyone about the crying.”",
      choices: [
        { label: "Sit down in the snow beside her", tone: "right", r: 3, qi: 22, trust: 5, msg: "She sat too, shoulder to shoulder, and neither of you said a word until the cold won." },
        { label: "Swear you'll make Haoran dig his own cave", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She snorted so hard she nearly fell, then said it was the nicest thing anyone had ever threatened." },
        { label: "Ask what cost her loss nineteen", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "tempering", amount: 25 }, msg: "A bootlace that snapped mid-lunge, she said; she still ties every lace twice, and showed you how." },
      ],
    },
    {
      id: "qinshuang_second_chair",
      minAffection: 60,
      look: "battle",
      title: "A Second Chair",
      text: "A storm breaks over the ridge and you shelter under a rock ledge, Qin Shuang pressed against your side, grinning at the lightning. “When I'm old I want a house with a roof that leaks. Just a bit. So I can hear the storms.” Thunder rolls; she doesn't flinch. “Sabre rack. Skewer grill. And a second chair by the window.” She stares hard at the rain. “That's all. A second chair. Don't make it a thing.” Her hand finds yours anyway, and holds on.",
      choices: [
        { label: "Tell her you'll build the chair yourself", tone: "right", r: 3, qi: 24, trust: 5, skillXp: { skill: "logging", amount: 25 }, msg: "“Badly, probably,” she muttered, and held your hand until the storm had rolled all the way past." },
        { label: "Say the second chair had better be yours", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She went scarlet, said nothing for a whole thunderclap, then said “obviously” very quietly." },
        { label: "Ask how much the roof should leak, exactly", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "“One bucket a storm,” she decided, and spent the rest of the rain designing the house aloud." },
      ],
    },
  ],
};
