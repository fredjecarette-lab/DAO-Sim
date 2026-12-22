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
        { label: "Learn one of Pei’s knots", tone: "right", r: 2, qi: 18, trust: 4, msg: "She guided your fingers through the boatman’s hitch twice; on the third try your hands found it before your head did, and she clapped once, delighted." },
        { label: "“Which tail unties you?”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She hummed, laid the end of her sash in your palm and walked on, leaving you holding both the tail and the question." },
        { label: "Test the other knots first", tone: "neutral", qi: 16, affection: 2, trust: 3, msg: "Three more were rotten through. She retied every one, humming, and billed you a kiss she never came to collect." },
      ],
    },
    {
      id: "liuqing_orchid_oil",
      minAffection: 0,
      look: "summer",
      title: "Orchid Oil",
      text: "Wild orchids grow out of a crack in the cliff, pale and stubborn, and Liu Qing stops to breathe them in with her eyes shut. “On the boat every girl was washed in the same jasmine water, so no guest could say which of us he'd had.” A soft hum. “The first coin I ever kept from Madam Rong, I spent on a thimble of orchid oil. I smelled like myself for the first time. Three days hungry, and worth every one.”",
      choices: [
        { label: "“You still smell like yourself”", tone: "right", r: 2, qi: 16, affection: 3, trust: 3, msg: "Her eyes stayed shut a moment longer. She blamed the colour in her cheeks on the mountain wind, though no wind was blowing." },
        { label: "Breathe her in, not the orchids", tone: "demon", d: 2, qi: 18, affection: 5, msg: "“Shameless patron,” she murmured, and did not move an inch away; the next stretch you walked close enough to tell orchid from jasmine." },
        { label: "Dig her an orchid root", tone: "neutral", qi: 12, affection: 3, skillXp: { skill: "foraging", amount: 30 }, msg: "You eased one pale root from the crack without snapping it. She wrapped it in her sleeve like a jewel and promised you the first drop of the oil." },
      ],
    },
    {
      id: "liuqing_sound_teeth",
      minAffection: 35,
      title: "Sound Teeth",
      text: "In the village below, a farmer at the horse fair pries open a mule's mouth to count its teeth, and Liu Qing stops walking. “That is how they checked me. Father counted the silver twice; the clerk counted my teeth once.” She touches her lip. “I bit his thumb to the bone. The only time I've ever bitten anyone in earnest.” A slow, crooked smile. “I've always wondered if that's why he wrote ‘sound teeth’. Professional respect.”",
      choices: [
        { label: "“Nobody counts you again”", tone: "right", r: 2, qi: 20, trust: 5, msg: "She took your arm without a word and kept it until the horse fair was a smudge of dust behind you." },
        { label: "Ask the clerk’s name", tone: "demon", d: 3, qi: 18, trust: 4, msg: "She gave it with a cat’s smile, and the street he lives on for good measure. Somewhere a clerk would sleep badly this year." },
        { label: "Point at the biting mule", tone: "neutral", qi: 16, affection: 4, msg: "The mule had just clamped onto the farmer’s thumb. Liu Qing laughed until she had to hold a fence post, and blessed the beast by name." },
      ],
    },
    {
      id: "liuqing_unfinished_lullaby",
      minAffection: 60,
      look: "winter",
      title: "The Unfinished Lullaby",
      text: "Snow falls soft on a ledge above the sleeping valley, and Liu Qing hums under her breath, a little river lullaby about a crane. She stops, as she always does, before the last line. “I taught it to a frightened girl on the boat once. I never sang her the ending: it's where the crane flies home, and neither of us had one.” Her gloved hand finds yours. “Lately I wonder how it goes, my dear. I may need somewhere to learn it.”",
      choices: [
        { label: "Offer her Cloudpeak as home", tone: "right", r: 3, qi: 24, trust: 5, msg: "She sang the last line then, very softly. The crane, it turned out, flew home to a mountain." },
        { label: "Pull her into your cloak", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She stayed inside it until the snow stopped, humming the ending against your chest as if she had always known it." },
        { label: "Hum the tune back, badly", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "She corrected you twice, gave up in giggles, and the two of you hummed it off-key all the way down to the valley." },
      ],
    },
  ],

  fengzhi: [
    {
      id: "fengzhi_plum_shade",
      minAffection: 0,
      look: "summer",
      title: "The Plum Tree's Shade",
      text: "The trail passes a cottage whose single plum tree shades half the road, and Feng Zhi pauses beneath it, tapping her jade seal against her lips. “As third daughter, We were given the smallest courtyard in the palace. One plum tree, nothing else.” A faint smile. “We rented its shade to the eunuchs at a copper an hour. Our first revenue. We were eight, and the Chamberlain called it treason.” She glances up at the branches. “It was merely good accounting.”",
      choices: [
        { label: "Pay the cottager for shade", tone: "right", r: 2, qi: 16, trust: 4, msg: "The old woman stared at the copper. Feng Zhi entered you in her ledger as an honest tenant, with a small approving tick." },
        { label: "Ask the Chamberlain’s rate", tone: "demon", d: 2, qi: 20, affection: 5, msg: "“Double,” she said, “and he paid it.” The laugh escaped before she could stop it, the first unguarded one all day." },
        { label: "Say she undercharged", tone: "neutral", affection: 3, stones: 20, msg: "She conceded the point with great gravity, then priced every tree you passed for the next li." },
      ],
    },
    {
      id: "fengzhi_frog_inkstone",
      minAffection: 0,
      title: "A Frog in the Inkstone",
      text: "Rain drums on the roof of a hillside pavilion where you shelter, and a small green frog hops onto the bench between you. Feng Zhi regards it coldly. “At the governor's lessons, Zhao Linyu counted her sums on her toes beneath the table. We reported her. The next morning there was a frog in Our inkstone.” She sniffs. “Master Lou called it a lesson in consequences. We have taxed her family ever since. We have not forgiven the frog.”",
      choices: [
        { label: "Carry the frog to the grass", tone: "right", r: 2, qi: 16, trust: 4, msg: "She watched you set it down gently and observed, for the record, that mercy to frogs was admirable and unwise." },
        { label: "Send it to Linyu’s teacup", tone: "demon", d: 2, qi: 18, affection: 5, msg: "Feng Zhi did not smile, quite. She did write the idea in her little ledger, under a heading you were not permitted to read." },
        { label: "Ask who won at sums", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "scribing", amount: 25 }, msg: "“Linyu,” she admitted, as though it cost a tooth, then taught you harbour arithmetic until the rain gave out." },
      ],
    },
    {
      id: "fengzhi_palmed_stone",
      minAffection: 35,
      title: "The Palmed Stone",
      text: "On a flat rock at the summit someone has scratched a weiqi grid, and shepherds have left pebbles on it. Feng Zhi takes a black stone from her own sleeve and sets it down. “My mother hid one of these in her sleeve every game. Badly. The whole court knew.” She speaks softly, without the royal ‘We’. “She said a cheat you let them see is forgiven; it's the one they find later that hangs you. This was the last stone she palmed. I have carried it eight years.”",
      choices: [
        { label: "“I’d have liked your mother”", tone: "right", r: 2, qi: 20, trust: 5, msg: "“She would have cheated you blind,” Feng Zhi said, and looked pleased about it for the rest of the afternoon." },
        { label: "Palm the stone yourself", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She found it in your collar within three breaths. Her fingers lingered rather longer than any search required." },
        { label: "Finish the shepherds' game", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "She won by a single stone, then checked your sleeves for a hidden one and seemed faintly disappointed to find them empty." },
      ],
    },
    {
      id: "fengzhi_lights_below",
      minAffection: 60,
      look: "winter",
      title: "Lights Below",
      text: "At dusk the first snow dusts the ridge, and far below a river town lights its lanterns one by one. Feng Zhi stands very still. “When they exiled me, the barge left the capital at dusk. I counted its lights as they went out behind us, and swore I would never look back at a lit city again.” Her hand finds your sleeve. “I have kept that oath eight years. Tonight I find I am looking.” A breath. “Do not make me say why.”",
      choices: [
        { label: "Say nothing; look with her", tone: "right", r: 3, qi: 24, trust: 5, msg: "You watched the town together until its last lantern went out. She never once let go of your sleeve." },
        { label: "Say it for her, softly", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She called it an outrageous liberty, then leaned back against your chest while the snow settled on you both." },
        { label: "Count the lanterns aloud", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "Ninety-one. She declared the number hers and wrote it in her ledger, on a page of its own." },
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
        { label: "Wait with her for a word", tone: "right", r: 2, qi: 22, trust: 4, msg: "No word came all afternoon. She said the moss liked you anyway, which, for moss, is nearly a whole sentence." },
        { label: "Tell the moss she’s yours", tone: "demon", d: 2, qi: 18, affection: 5, msg: "Yao Ling went pink to the tips of her ears. The moss, she said, would be gossiping about it for a century." },
        { label: "Ask the moss about you", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "“Old roots,” she reported gravely, ear to the stone, then led you to a hollow thick with spirit moss." },
      ],
    },
    {
      id: "yaoling_planted_sandals",
      minAffection: 0,
      title: "Planted Sandals",
      text: "A goatherd's child skips past in new straw sandals, and Yao Ling watches her feet with deep suspicion. “My first day in human shape, a goatherd girl gave me a pair just like those. I didn't know what they were for.” She sighs. “So I planted them. Watered them every morning for a month. Nothing came up, Sunlight. Not one leaf.” She wiggles her bare toes on the warm stones. “I've been disappointed in shoes ever since.”",
      choices: [
        { label: "Kick off your boots too", tone: "right", r: 2, qi: 18, affection: 4, trust: 2, msg: "She whooped. You walked the next li barefoot over the warm stones together, scandalising a passing goat." },
        { label: "Carry her on your back", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She was up before you finished offering, rode half a li like a queen on a palanquin and named every plant you passed." },
        { label: "Mention sandals are dead straw", tone: "neutral", qi: 16, affection: 2, trust: 3, skillXp: { skill: "farming", amount: 25 }, msg: "She gasped on the straw’s behalf, then marched you into the goatherd’s field to plant a proper seed in apology." },
      ],
    },
    {
      id: "yaoling_out_of_spite",
      minAffection: 35,
      title: "Out of Spite",
      text: "In a misty clearing a cluster of wild lingzhi grows from a fallen log, and Yao Ling kneels to stroke their caps. “A picker reached for me once. Old woman, kind face, a basket full of my cousins.” Her voice stays light; her leaves do not. “I was so angry I stood up. Just stood up, out of the bark, with legs. She screamed and dropped the basket.” A small grin. “Everyone thinks I took human shape to see the world. It was spite, Sunlight. Pure spite.”",
      choices: [
        { label: "Hide the lingzhi from pickers", tone: "right", r: 3, qi: 20, trust: 5, msg: "You draped the log in ferns together, and she whispered to every little cap that it was safe now." },
        { label: "Tell her spite suits her", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She tried to look stern, failed completely, and announced she would be spiteful at you far more often." },
        { label: "Ask what became of the basket", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "foraging", amount: 30 }, msg: "She tipped every cousin back onto the hillside, she said proudly. Three of them still grow there, and she visits." },
      ],
    },
    {
      id: "yaoling_leaves_kept",
      minAffection: 60,
      title: "Leaves Kept",
      text: "Autumn has turned the ridge maples red, and Yao Ling keeps reaching up to touch the leaves in her own hair. “Every autumn I drop a few. It's nothing. Herb spirits shed.” She goes quiet, which she almost never does. “Since I met you I've kept every one, pressed in a book under my pillow. Thirty-one. I count in leaves, you know.” She holds your hand against her hair. “This year I don't want to drop any, Sunlight. I want to keep every bit of this.”",
      choices: [
        { label: "Help her keep every leaf", tone: "right", r: 3, qi: 24, trust: 5, msg: "She pressed a red maple leaf into your palm, one for a book of your own. You kept it." },
        { label: "Catch a leaf and claim it", tone: "demon", d: 2, qi: 22, affection: 6, msg: "You tucked her falling leaf inside your robe, over your heart, and she forgot entirely what she had been saying." },
        { label: "Say falling leaves make room", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "farming", amount: 25 }, msg: "“Spoken like a gardener,” she said, laughing through wet eyes, and let one leaf go on the wind to see where it went." },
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
        { label: "Search the ferns with her", tone: "right", r: 2, qi: 18, trust: 4, msg: "You found the step face down in the ferns, carved with a crooked ward. She sketched it until the light failed." },
        { label: "Kick the slab, see what wakes", tone: "demon", d: 2, qi: 24, affection: 4, msg: "Nothing woke but an outraged pheasant. Xiu Yin laughed aloud before she could stop herself, then looked very surprised about it." },
        { label: "Ask the Scripture Tower’s count", tone: "neutral", qi: 16, affection: 3, trust: 2, skillXp: { skill: "scribing", amount: 30 }, msg: "“Three hundred and twelve.” No pause at all. By the next bend she had drawn its hidden array in the margin of her notes and slid the page to you." },
      ],
    },
    {
      id: "xiuyin_crooked_flute",
      minAffection: 0,
      title: "The Crooked Flute",
      text: "Wind combs through a stand of mountain bamboo, and one hollow stem whistles a single clear note. Xiu Yin stops as if called by name. “My first flute was cut from a crooked stem like that one. Teacher said straight bamboo is for scholars and crooked bamboo is for music.” She turns her own flute in her fingers. “I couldn't play it for a whole year. Only the wind could, when I left it in the window.” A pause. “…Mm. Some days it still plays better than I do.”",
      choices: [
        { label: "Ask her to answer the bamboo", tone: "right", r: 2, qi: 22, trust: 4, msg: "She played one note back to the grove, and for a breath the whole ridge seemed to listen." },
        { label: "Cut that stem for her", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She scolded you for brute force in five whole words, then tucked the rough-cut stem carefully into her sleeve." },
        { label: "“The wind beats me too”", tone: "neutral", qi: 18, affection: 4, msg: "She made a small strangled sound you later understood to be Xiu Yin trying very hard not to laugh." },
      ],
    },
    {
      id: "xiuyin_sparrow_sill",
      minAffection: 35,
      title: "The Sparrow on the Sill",
      text: "A sparrow lands on a pine branch close enough to touch, and Xiu Yin whistles one soft note. It cocks its head. “In the Pavilion I had a sparrow. I taught her to come at that note.” She watches it hop. “Three years. Most of my hundred words were to her. I told her about the arrays, and Teacher, and… other things.” Her ears go red. “When I left, I left the window open. I hope she found someone who talks less.”",
      choices: [
        { label: "Ask what she told the sparrow", tone: "right", r: 2, qi: 18, trust: 5, msg: "She told you slowly, between long silences. It was the most she had said of Song Heng to anyone but her grandmother." },
        { label: "Ask about the ‘other things’", tone: "demon", d: 2, qi: 20, affection: 4, msg: "She did not speak again for a full li, and her ears stayed red. You took that, correctly, as an answer." },
        { label: "Whistle her note yourself", tone: "neutral", qi: 16, affection: 3, trust: 2, msg: "A crow came. Xiu Yin had to sit down on a pine root until she could breathe again." },
      ],
    },
    {
      id: "xiuyin_four_notes",
      minAffection: 60,
      look: "winter",
      title: "Four Notes",
      text: "Snow muffles the whole ridge, and in the hush Xiu Yin raises her flute and plays a phrase you have never heard: slow, exact, a little sad. “Teacher made it from the rhythm of the oldest array on Grandmother's springs. It was my lullaby.” She lowers the flute. “I've added a bar. Four notes. It never resolved before; it does now.” She doesn't look at you. “It resolves on you. That's… technical. It's purely technical.”",
      choices: [
        { label: "Ask to hear it again", tone: "right", r: 3, qi: 26, trust: 5, msg: "She played it three times. On the third, her four new notes were the steadiest of all." },
        { label: "“Now write me a movement”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "“Greedy,” she whispered, scarlet. It turned out she had already begun one." },
        { label: "Hum the four notes back", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "A quarter-tone flat, she said. Then she hummed it with you, very quietly, all the way down the ridge." },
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
        { label: "Finish the old man’s tea", tone: "right", r: 2, qi: 16, trust: 4, msg: "Xuan Ji finished hers too, slowly, then left the keeper a coin and a quiet word about his water. He bowed to her twice." },
        { label: "Dare her to brew for him", tone: "demon", d: 2, qi: 18, affection: 4, trust: 2, msg: "She rolled up her sleeves and took the stall for a quarter hour. The queue ran down the trail, and the old man ran out of firewood." },
        { label: "Ask if you’d pass Granny Hou", tone: "neutral", qi: 20, affection: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "“Mm. We’ll see,” she said, and spent the walk teaching you exactly how long a breath of steeping is." },
      ],
    },
    {
      id: "xuanji_village_wells",
      minAffection: 0,
      look: "summer",
      title: "Village Wells",
      text: "From the ridge you can see three villages smoking in the valley, and Xuan Ji names their wells by the colour of their cooking steam. “That one draws from a copper vein. Strong teeth, sour tempers.” She points. “That one boils lake water and adds too much ginger to hide it. And that one…” She narrows her eyes. “Mm. That one has a very good well, and lies to its neighbours about it.” She sips from her flask, amused. “Water never keeps a secret from me.”",
      choices: [
        { label: "Ask how to sweeten the lake", tone: "right", r: 2, qi: 18, trust: 4, msg: "She named the spirit reeds that would clean it, and that evening you sent seedlings down to the headman." },
        { label: "Make the liars share", tone: "demon", d: 2, qi: 20, affection: 3, trust: 2, msg: "Xuan Ji hid her laugh in her sleeve, badly, and said you would make a dreadful, wonderful magistrate." },
        { label: "Have her taste your water", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "She sipped from your flask, let it steep on her tongue, and would say only one word: “Old.”" },
      ],
    },
    {
      id: "xuanji_four_months",
      minAffection: 35,
      look: "travel",
      title: "Four Months Away",
      text: "A narrow goat track forks off the ridge toward the distant lowlands, and Xuan Ji looks down it for a long moment. “When I was thirty I ran away from the springs to become a wandering cultivator. Sword, hat, the whole costume.” She pours from her flask before going on. “Four months. I won one duel and lost two hats. Then the springs silted up without me, and I went home.” A dry, fond smile. “Song Heng never believed it. He met me after. I was very sensible by then.”",
      choices: [
        { label: "Say the springs needed her", tone: "right", r: 2, qi: 18, trust: 5, msg: "“Mm. The springs did,” she agreed, and took your arm on the steep part without being asked." },
        { label: "Dare her down the track", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She went two li down it, laughing, and came back with mud on her hem and colour in her face." },
        { label: "Ask about the duel she won", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "might", amount: 25 }, msg: "A bandit with a cleaver, she said. She beat him with a teapot, and kept the dent to prove it." },
      ],
    },
    {
      id: "xuanji_snow_tea",
      minAffection: 60,
      look: "winter",
      title: "Snow-Water Tea",
      text: "Snow drifts onto the lid of her travelling kettle, and Xuan Ji brushes it in rather than away. “Song Heng proposed with snow tea. He melted it over a candle for an hour and steeped the leaves far too long.” She pours. “It was dreadful. I married him for it.” She hands you the cup and keeps her fingers on it a moment. “I'm telling you because I want you to know what I keep, young man. And that I find there's room beside it.”",
      choices: [
        { label: "Drink slowly; ask about him", tone: "right", r: 3, qi: 24, trust: 5, msg: "She talked of Song Heng until the kettle went cold, and laughed far more than she cried." },
        { label: "Brew the next pot, badly", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She drank every drop of your dreadful tea with bright eyes, set the cup down and named you an impossible young man." },
        { label: "Ask how long he steeped it", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "cooking", amount: 25 }, msg: "“Eleven breaths too long,” she said at once. She had been counting them for more than a century." },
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
        { label: "Throw, and count it true", tone: "right", r: 2, qi: 18, trust: 4, msg: "You managed twelve. She counted aloud, called it seventeen out of pity, then took it back." },
        { label: "Skip one twenty times", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“That doesn’t count!” she shouted, and hurled stones at the tarn until the sun went down." },
        { label: "Ask for the wrist flick", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "She showed you three times, scowling. When your fourth stone made nine she grunted “acceptable” and looked away, pleased." },
      ],
    },
    {
      id: "qinshuang_losers_eat_first",
      minAffection: 0,
      title: "Losers Eat First",
      text: "The smell of mutton fat drifts up from a village below, and Qin Shuang's stomach growls loud enough to startle a crow. She glares at it. “Old Ba sold skewers at the clan gate. Every time I lost to Haoran, he gave me one free. Hottest on the grill.” She counts on her fingers, then gives up. “Forty-one skewers. He said losers eat first, so they've the strength to lose again.” Her jaw sets. “Best skewers in Frostveil. I hated every one.”",
      choices: [
        { label: "Promise a skewer for her win", tone: "right", r: 2, qi: 18, trust: 4, msg: "Stupid promise, she said, and held you to it before the day was out." },
        { label: "Buy the whole grill", tone: "demon", d: 2, qi: 20, affection: 5, msg: "You came back with thirty skewers. She ate eleven, glaring, and called it a strategic resupply." },
        { label: "Ask if Old Ba’s still there", tone: "neutral", qi: 16, affection: 3, trust: 3, msg: "“Still there,” she muttered. “Still saving me a spicy one.” Her voice went rough on the last word." },
      ],
    },
    {
      id: "qinshuang_snow_cave",
      minAffection: 35,
      look: "winter",
      title: "The Snow Cave",
      text: "Snow piles against an overhang on the north face, and Qin Shuang kicks a hollow into the drift without thinking. “Dug one like this after loss nineteen. Cried in it. All night.” She says it fast, like tearing off a bandage. “Grandmother Qin came at dawn with a lantern. Didn't scold. Didn't say I'd win next time. Just sat in the snow with me till my hands stopped shaking.” She kicks the drift flat. “Only one who never told me to wait. Don't tell anyone about the crying.”",
      choices: [
        { label: "Sit in the snow beside her", tone: "right", r: 3, qi: 22, trust: 5, msg: "She dropped down beside you, shoulder hard against yours. Neither of you said a word until the cold won." },
        { label: "Vow Haoran digs his own cave", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She snorted so hard she nearly fell over, then said it was the nicest thing anyone had ever threatened." },
        { label: "Ask what lost her nineteen", tone: "neutral", qi: 18, affection: 2, trust: 3, skillXp: { skill: "tempering", amount: 25 }, msg: "A bootlace snapped mid-lunge, she said. She ties every lace twice now, and showed you how." },
      ],
    },
    {
      id: "qinshuang_second_chair",
      minAffection: 60,
      look: "battle",
      title: "A Second Chair",
      text: "A storm breaks over the ridge and you shelter under a rock ledge, Qin Shuang pressed against your side, grinning at the lightning. “When I'm old I want a house with a roof that leaks. Just a bit. So I can hear the storms.” Thunder rolls; she doesn't flinch. “Sabre rack. Skewer grill. And a second chair by the window.” She stares hard at the rain. “That's all. A second chair. Don't make it a thing.” Her hand finds yours anyway, and holds on.",
      choices: [
        { label: "Offer to build the chair", tone: "right", r: 3, qi: 24, trust: 5, skillXp: { skill: "logging", amount: 25 }, msg: "“You’ll build it crooked,” she muttered, and kept hold of your hand until the last of the thunder had gone over the hill." },
        { label: "“That chair is mine”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She went scarlet, said nothing for a whole thunderclap, then “obviously”, very quietly." },
        { label: "Ask how much it should leak", tone: "neutral", qi: 20, affection: 3, trust: 3, msg: "“One bucket a storm,” she decided, and spent the rest of the rain designing the whole house aloud." },
      ],
    },
  ],
};
