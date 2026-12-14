import type { RoadMilestone } from "./types";

export const TOGETHER: Record<string, RoadMilestone[]> = {
  yunxi: [
    {
      li: 100,
      title: "One Want at Every Spring",
      text: "There are seven springs between the Cloudpeak gate and the high ridge, and at each one Yun Xi stops, cups the water and waits. It began as a joke on an early walk: you asked her what she wanted, and she was so startled that she answered truthfully, “roasted lotus seeds,” and coloured at her own greed. Now it is the rule of the road. One spring, one want. She has wanted a warm wind, a book with a happy ending, a goat on a wall, a stranger who calls her Yun Xi. Today, at the seventh spring, she drinks, considers, and laughs under her breath. “A century without wanting anything, Sect Master, and now I keep a list. I have begun saving the best ones for the last spring.” She does not say what today's is.",
      choices: [
        { label: "Ask her what she wants, as you always do", tone: "right", r: 2, qi: 30, affection: 4, trust: 4, msg: "She told you, at last, that she wanted the road to have more springs, and you both pretended it was a small want." },
        { label: "Tell her to want anything, and you will see to it", tone: "demon", d: 2, qi: 32, affection: 6, msg: "Her mist drew close as silk around you both, and she said that was a dangerous promise to make a patient woman." },
        { label: "Fill her gourd at the spring and walk on", tone: "neutral", qi: 36, trust: 5, skillXp: { skill: "meditation", amount: 40 }, msg: "You drank from the same cold spring, and her calm settled into your breathing for the rest of the climb." },
      ],
    },
    {
      li: 300,
      title: "A Valley Nobody Guards",
      text: "Below the ridge's western shoulder lies a dip of moss and stone so small that the mist pools in it every dawn like milk in a bowl. Yun Xi stops there on every walk now, and today she gives it a name. “The Second Valley. It is mine, and I shall not guard it.” She sits on its rim with her sleeves in the fog. Then, quietly, the thing she says only out here: in a hundred years she never once left Azure Mist for longer than a day, and told everyone it was duty. “It was not duty. I was afraid that if I left, no one below would notice the Fairy was gone.” She lets her mist drift out and does not call it back. “Here, I should like to be missed, Sect Master. By one person will do.”",
      choices: [
        { label: "Promise she would be missed, and say it by name", tone: "right", r: 3, qi: 34, trust: 6, msg: "You told her you would notice the very hour she was gone, and she let the mist settle over you both like a shawl." },
        { label: "Swear you would tear the sky down to find her", tone: "demon", d: 2, qi: 36, affection: 7, msg: "She said that was far too much, Sect Master, and leaned her shoulder against yours until the mist burned off." },
        { label: "Sit in the Second Valley and let the mist pool", tone: "neutral", qi: 40, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 45 }, msg: "You sat until the sun came over the rim, and neither of you guarded anything at all." },
      ],
    },
    {
      li: 1000,
      title: "The Seed Never Planted",
      text: "A thousand li, Yun Xi says, is farther than she walked in the whole of her first century. She has counted. At the ridge's highest cairn she unties a small silk pouch from inside her sleeve and tips a single lotus seed into your palm, dark and polished by handling. It is from her father's ponds, the last of a pod she picked the autumn he died. She has carried it ever since. “I never planted it. There was nowhere that was mine to plant it in.” She closes your fingers over it, one by one, as carefully as she once cracked shells for a child who could not. “Keep it until you know where the road ends, Sect Master. Then plant it there, and tell me. I should like to be standing beside you when it comes up.”",
      keepsake: {
        name: "Her Father's Lotus Seed",
        desc: "A dark lotus seed from her father's ponds in Azure Mist, polished by a century in her sleeve. She never planted it, having nowhere of her own, and asks you to plant it where the road ends.",
      },
      choices: [
        { label: "Promise to plant it where she can watch it grow", tone: "right", r: 3, qi: 44, affection: 5, trust: 6, msg: "She nodded very solemnly, and then her mist turned warm as breath around you both." },
        { label: "Tell her the road ends wherever she is", tone: "demon", d: 3, qi: 42, affection: 8, msg: "Yun Xi went quiet, then laughed low and unsteady, and did not let go of your closed hand." },
        { label: "Wear the seed in her silk pouch at your belt", tone: "neutral", qi: 48, trust: 6, stones: 40, msg: "You hung the pouch at your belt, and she tied the knot herself before she would let you walk on." },
      ],
    },
  ],

  mingyue: [
    {
      li: 100,
      title: "The Walking Song",
      text: "Somewhere in your first few walks Ming Yue began a song to keep your pace, a lazy thing in the key of the ridge wind, and she has added a bar for every li you have walked together since. It is a long song now. She plays it on the way up, pipa slung low, and every so often she breaks off to tell you which bar belongs to which day: the dropped note is the morning you slipped on the shale, the bright run is the day of the cherry rain. “A hundred bars, darling. Nobody pays for this one. Nobody ever will.” She tilts her head at your boots. “And you're still half a beat behind on the uphill. I've written that in, too.”",
      choices: [
        { label: "Ask her to play it from the very first bar", tone: "right", r: 2, qi: 30, trust: 5, msg: "She played the whole road back to you, and you heard each shared morning come round in its turn." },
        { label: "Tell her the song is yours, bar by bar", tone: "demon", d: 2, qi: 30, affection: 6, msg: "“Greedy as ever, darling,” she sighed, delighted, and wrote your name above the opening bar." },
        { label: "Fix your step and catch the beat on the uphill", tone: "neutral", qi: 38, affection: 3, trust: 3, skillXp: { skill: "vitality", amount: 40 }, msg: "You found the beat before the next switchback, and she grudgingly struck out the line about your feet." },
      ],
    },
    {
      li: 300,
      title: "The Low C Hollow",
      text: "Halfway along the northern ridge a cleft in the rock answers any sound made before it, and answers in tune. Ming Yue found it by accident, laughing at something you said, and stopped dead when the stone laughed back a perfect fifth below. She calls it the Low C Hollow now, because, she says, that is the note you are. Today she sits on its lip and plays nothing. “I'll tell you a thing I only say out here, darling. I hear every lie as a sour note. Yours I've never heard sour.” She frowns at the strings. “But there's something under your note I can't find the bottom of. I used to try. I've stopped.” She looks up. “I'd rather keep listening. Will you let me?”",
      choices: [
        { label: "Tell her she may listen as long as she likes", tone: "right", r: 2, qi: 34, affection: 3, trust: 6, msg: "She played a single low note into the hollow, and it rang back to you both for a long while." },
        { label: "Promise that one day she will hear the bottom", tone: "demon", d: 3, qi: 36, affection: 6, trust: 3, msg: "She shivered as though a string had been plucked inside her, and said she would hold you to that." },
        { label: "Speak a word into the hollow for her to tune to", tone: "neutral", qi: 42, trust: 5, skillXp: { skill: "rites", amount: 45 }, msg: "She tuned her lowest string to the echo of your voice and swore she would never retune it." },
      ],
    },
    {
      li: 1000,
      title: "A Thousand Bars",
      text: "The walking song has a thousand bars now, and Ming Yue says it is finished. Not because the road is, darling, but because a song should end while you still want more of it. She plays it to the last bar at the head of the ridge, the wind carrying it down both slopes, and then she does something you have never seen her do. She unscrews a worn rosewood tuning peg from her pipa and fits a new one in its place. “It's held my lowest string since the boat. That string has been tuned to you since our first week.” She presses the peg into your hand, warm from hers. “Every other peg on this pipa was paid for, darling. This one never was. Keep it, and whenever you want the song, come and find me.”",
      keepsake: {
        name: "The Low String's Peg",
        desc: "A worn rosewood tuning peg that held her pipa's lowest string from her days on the pleasure boat. She tuned that string to the note she hears in you, and gave you the peg so the song has a home.",
      },
      choices: [
        { label: "Promise to come and find her for the song", tone: "right", r: 3, qi: 44, affection: 5, trust: 5, msg: "She hummed the opening bar against the wind, satisfied, as if you had signed something better than a contract." },
        { label: "Tell her the song and its singer are both yours", tone: "demon", d: 2, qi: 42, affection: 8, msg: "“Outrageous,” she murmured, and leaned into your side to play the last bar again, just for you." },
        { label: "Ask her to play the last bar once more", tone: "neutral", qi: 50, affection: 4, trust: 4, skillXp: { skill: "meditation", amount: 50 }, msg: "She played it slower, and the ridge held its breath until the final note had gone down into the valley." },
      ],
    },
  ],

  huaqian: [
    {
      li: 100,
      title: "Counting Li",
      text: "Hua Qian walks half a pace behind you, on the left, blade side, and she counts. Not aloud, at first. You only learned of it at the fortieth li, when a pheasant broke cover and she said, “Forty,” without thinking. Since then she has counted under her breath, one li at a time, the way she counts her attempts. She never misses. At the bend above the old shrine she stops, looks back down the road, and says it plainly. “Hundred.” A pause. “Not a contract.” Another pause, longer, while the wind lifts the ribbons of her mask. “Just counting. Something that isn't a kill.” She falls back into step, on the left, half a pace behind, and starts again from one.",
      choices: [
        { label: "Count the next li aloud with her", tone: "right", r: 2, qi: 30, trust: 5, msg: "She let you count, corrected nothing, and at the end of it said “good” as though it were a great deal." },
        { label: "Tell her to walk beside you, not behind", tone: "demon", d: 2, qi: 32, affection: 6, msg: "She weighed the order, then moved up to your shoulder and stayed there, very pleased with herself." },
        { label: "Ask how she keeps count without looking", tone: "neutral", qi: 36, affection: 3, trust: 3, skillXp: { skill: "hunting", amount: 40 }, msg: "“Breath,” she said, and showed you how stride and breath fall together until the road counts itself." },
      ],
    },
    {
      li: 300,
      title: "The Watcher's Pine",
      text: "A dead pine stands on a crag above the ridge road, bleached white, its lowest branch worn smooth. Hua Qian climbs it without a word and sits on that branch, and after a moment you understand: before she ever walked beside you, she watched you walk from here. “Attempts five to nine,” she says. “This branch.” She names it, flatly: the Watcher's Pine. Then the truth she gives only on the road. These days, every dawn, she walks the ridge alone before you wake and checks the forty places a killer could wait for you. She has scratched a small petal into each. “Forty. Clear. Every morning.” She looks down at you from the branch. “Nobody passes. Ever.” A pause. “That's mine now.”",
      choices: [
        { label: "Thank her, and ask to walk the dawn round too", tone: "right", r: 3, qi: 34, trust: 6, msg: "She thought about it for a long breath, then said “Dawn. Don't be late,” which was a yes." },
        { label: "Climb up and sit on her branch beside her", tone: "demon", d: 2, qi: 36, affection: 6, msg: "The old branch creaked under you both, and she did not move over, and neither did you." },
        { label: "Ask her to show you where the petals are cut", tone: "neutral", qi: 40, trust: 5, skillXp: { skill: "hunting", amount: 45 }, msg: "She led you to each scratched petal in turn, and you learned the ridge the way a killer sees it." },
      ],
    },
    {
      li: 1000,
      title: "Attempt One, Returned",
      text: "A thousand li. Hua Qian says the number once, at the summit cairn, and then nothing for a long time. When she moves, it is to unwind a strip of blade-cloth from her forearm. Inside lies a throat-petal blade, thin as a leaf, its edge dull with old oil. You know it at once: the blade you caught between two fingers on the night she came to kill you. “Never used it again,” she says. “Never sold it. Couldn't.” She sets it on your palm hilt first, the way a blade is handed to a friend and never to a target. “Attempt one.” A breath. “Returned.” Her eyes, above the mask, are steady and very bright. “Thousand li. Not one of them for a fee.”",
      keepsake: {
        name: "The First Petal Blade",
        desc: "The throat-petal blade you caught between two fingers on the night she came for you. She never used it again or sold it, and carried it a thousand li in blade-cloth to give back, hilt first.",
      },
      choices: [
        { label: "Take it hilt first, and bow to her as to a friend", tone: "right", r: 3, qi: 44, affection: 4, trust: 7, msg: "She returned the bow, stiff and exact, and her eyes creased above the mask in an unmistakable smile." },
        { label: "Tell her the next attempt is welcome any night", tone: "demon", d: 3, qi: 42, affection: 8, msg: "“Counting on it,” she said, very dry, and her hip brushed yours as she passed, which you suspected was an attempt." },
        { label: "Oil the blade and wrap it as she would", tone: "neutral", qi: 50, trust: 6, skillXp: { skill: "forging", amount: 45 }, msg: "She watched you oil it, corrected your grip on the cloth once, and nodded as if you had passed a guild test." },
      ],
    },
  ],

  chilian: [
    {
      li: 100,
      title: "The Warming Stone",
      text: "Each morning at the foot of the ridge Chi Lian picks a river stone, rolls it between her palms until it glows a sullen red, and drops it into your sleeve for the climb. She has done it since the first frost. She never offers it; it is simply there, heavy and hot against your wrist, and if you thank her she looks away first, which she never does. “Don't flatter yourself, boy. I hate cold hands, and yours are always cold.” She walks on, steam curling off her shoulders into the thin air. Then, without turning, as if remarking on the weather: “I haven't warmed a stone for anyone since I was a girl. Three hundred years. Keep walking.”",
      choices: [
        { label: "Thank her plainly, and let her look away", tone: "right", r: 2, qi: 30, trust: 5, msg: "She did look away, for a long moment, and the stone in your sleeve stayed warm until the summit." },
        { label: "Hand the stone back and offer her your cold hand", tone: "demon", d: 3, qi: 32, affection: 6, msg: "“Impudent boy,” she purred, and held your hand in both of hers the rest of the climb, complaining throughout." },
        { label: "Pick a stone for her in return, a cold one", tone: "neutral", qi: 38, affection: 3, trust: 3, skillXp: { skill: "mining", amount: 40 }, msg: "She laughed at the cold pebble, then kept it on her palm all day to feel it slowly warm." },
      ],
    },
    {
      li: 300,
      title: "The Lesser Spring",
      text: "High on the ridge lay a frozen tarn the size of a banquet table. On some walk long ago Chi Lian sat on its rim out of boredom and rested one bare foot on the ice, and it has never quite frozen since. Now it steams faintly all winter; she has named it the Lesser Spring and claims it as a province of the Gorge. Today she sits on the rim, foot in the warm water, and does not look at you when she speaks. “Every woman in my line leaves, boy. My grandmother. My mother. I swore at fifteen I'd chase nothing.” She stirs the water with her toe. “And then I chased this road. Up here, and back, and up again.” A long pause. “I'll always come back to this pool. Remember I said so.”",
      choices: [
        { label: "Promise the pool will be here when she comes back", tone: "right", r: 2, qi: 34, trust: 6, msg: "She snorted at the promise, then flicked warm water at you, which in the Gorge counts as gratitude." },
        { label: "Tell her she'll come back because you'll be waiting", tone: "demon", d: 2, qi: 36, affection: 7, msg: "She finally looked at you, slow and appraising, and said that was the first leash she might enjoy." },
        { label: "Sit on the rim and put your feet in beside hers", tone: "neutral", qi: 42, affection: 3, trust: 3, skillXp: { skill: "vitality", amount: 45 }, msg: "The warm water eased the climb out of your legs, and she declared you a loyal subject of her province." },
      ],
    },
    {
      li: 1000,
      title: "The Waiting Pearl",
      text: "At the thousandth li Chi Lian demands a halt, a fire and warm wine, in that order, and gets all three. Then she reaches into the fold of her robe and draws out a pearl the size of a thumbnail, faintly pink, and warm, you discover, like a living thing. On the day she swore to chase nothing, she says, she dropped an oyster into the deepest spring of her palace and waited. “The first thing in my life I ever waited for, boy. It took two centuries to grow. I meant to wear it at my own funeral, to annoy everyone.” She drops it into your palm and closes your hand over it with her hot one. “Keep it warm. It was waiting for something all this time. I think it was this.”",
      keepsake: {
        name: "The Waiting Pearl",
        desc: "A pink pearl from the deepest spring of her palace, grown over two centuries from an oyster she dropped in on the day she swore to chase nothing. The first thing she ever waited for, and still warm.",
      },
      choices: [
        { label: "Thank her, and promise to keep it warm", tone: "right", r: 3, qi: 44, affection: 5, trust: 6, msg: "She called you sentimental, poured your wine herself, and watched the fire with a small, unguarded smile." },
        { label: "Hold her gaze until she is the one to look away", tone: "demon", d: 3, qi: 42, affection: 8, msg: "She held out a long while, then looked away with a furious, delighted laugh and declared it a draw." },
        { label: "Pour her the warm wine and toast the road", tone: "neutral", qi: 50, affection: 3, trust: 4, stones: 40, msg: "You toasted the road and the pearl, and she drank as if the wine were a treaty worth signing." },
      ],
    },
  ],

  zhaolinyu: [
    {
      li: 100,
      title: "The Road Account",
      text: "Zhao Linyu keeps an account for the road. Of course she does. It lives at the back of her travelling ledger, a page ruled in red, and every li you walk together has its own line: date, weather, distance, and a column headed ‘Paid in’ that she fills with whatever she thinks the li was worth. A bad joke. A shared bun. The look on a pedlar's face. Today she rules off the page at the hundredth line and clicks a bead. “Balance carried: one hundred li. Noted.” Then she turns the ledger so you can see the foot of the page, where she has written, small, ‘Interest owed to me: nil. Interest owed by me: considerable.’ She snaps it shut. “Don't read into it. It's a rounding error.”",
      choices: [
        { label: "Ask her to read you a few of the lines", tone: "right", r: 2, qi: 30, trust: 5, msg: "She read them in her brisk auction voice, and by the bun she was laughing too hard to go on." },
        { label: "Tell her you will collect that interest in full", tone: "demon", d: 2, qi: 32, affection: 6, msg: "“Terms to be negotiated,” she said, flushed to the ears, and walked very close for the rest of the morning." },
        { label: "Check her arithmetic for her", tone: "neutral", qi: 36, affection: 3, trust: 3, skillXp: { skill: "scribing", amount: 40 }, msg: "Her sums were perfect, and she was so pleased you had checked that she ruled you a column of your own." },
      ],
    },
    {
      li: 300,
      title: "Off the Books",
      text: "Where the ridge looks south, a flat rock juts over the drop, and on a clear day you can see the caravan road to the Metropolis threading the far hills like gold wire. Zhao Linyu sat on it once to rest her feet and has sat on it every walk since. She calls it Off the Books: whatever is said on this rock is not recorded, priced or repeated. Today she sets her abacus face down beside her. “Something I don't say elsewhere. My father never saw the pattern. Every lucky boy, every cheap treasure, and he never saw it.” Her voice is short now, unpriced. “I'm afraid I inherited that. That I'll miss it when it counts.” She looks at you. “So I've stopped counting you. On purpose.”",
      choices: [
        { label: "Tell her she saw the pattern her father missed", tone: "right", r: 3, qi: 34, trust: 6, msg: "She let out a long breath, and for the rest of the walk she did not once reach for the abacus." },
        { label: "Tell her to count on you, and on nothing else", tone: "demon", d: 2, qi: 36, affection: 7, msg: "“That's a terrible investment strategy,” she said, and leaned against your shoulder as if she had made it anyway." },
        { label: "Price the caravans below with her, wagon by wagon", tone: "neutral", qi: 40, affection: 3, trust: 3, stones: 40, msg: "She priced each wagon by its wheel ruts, and was right about the silk, and the rice, and the salt." },
      ],
    },
    {
      li: 1000,
      title: "The Top Bead",
      text: "On the thousandth li Zhao Linyu stops at the summit, takes out her golden abacus and, with a small knife she has plainly brought for the purpose, prises the top bead off its rod. The frame looks wrong without it: a gap at the head of the highest row. “This was my father's,” she says. “The bead for the largest sum. I've counted with it every day for ten years.” She does not click anything. She sets the bead in your palm, still warm from her hand. “It isn't a payment. I looked up the difference.” Her mouth twists, half a smile. “I'm leaving the gap. When the clerks ask, I'll tell them the largest sum isn't kept on the frame any more.” She closes your hand. “No receipt.”",
      keepsake: {
        name: "Her Father's Top Bead",
        desc: "The worn gold bead from the highest row of her father's abacus, the one for the largest sum. She counted with it every day for ten years, prised it free to give you, and left the gap on purpose.",
      },
      choices: [
        { label: "Thank her, and promise to keep it unspent", tone: "right", r: 3, qi: 44, affection: 5, trust: 6, msg: "“Unspent,” she repeated, as if trying the word, and for once had no figure to add to it." },
        { label: "Tell her she is the largest sum you keep", tone: "demon", d: 3, qi: 42, affection: 8, msg: "Linyu opened her mouth to negotiate, found nothing at all to say, and simply held on to your sleeve." },
        { label: "Write her a receipt anyway, in your own hand", tone: "neutral", qi: 48, affection: 3, trust: 5, skillXp: { skill: "scribing", amount: 50 }, msg: "She read your receipt with a merchant's frown, then folded it into her ledger beside her father's last page." },
      ],
    },
  ],

  liuqing: [
    {
      li: 100,
      title: "Nothing Charged at the Cairn",
      text: "Halfway up the ridge stands a shepherd's cairn, and halfway up the ridge you and Liu Qing stop and trade. It began as a game she proposed with a hum, patron, a secret for a secret, and turned, somewhere along the road, into something she had not priced: one true thing each, told sober, given away. Nothing charged. Nothing sold on. Today she sets a pebble on the cairn for the hundredth li and studies it. “Do you know what this is, my dear? A ledger I can't sell from. A habit I can't profit by. A place I tell the truth for nothing.” She hums. “Shall we say I've grown fond of being robbed?” Then she waits, chin on her hand, for your turn.",
      choices: [
        { label: "Tell her a true thing you have told no one", tone: "right", r: 2, qi: 30, trust: 6, msg: "She heard it in silence, said nothing clever at all, and set a pebble on the cairn for it." },
        { label: "Tell her the truth is you like robbing her", tone: "demon", d: 2, qi: 32, affection: 6, msg: "“Thief,” she murmured, delighted, and paid you a truth of her own that made your ears burn." },
        { label: "Ask her to go first, for once", tone: "neutral", qi: 36, affection: 3, trust: 3, skillXp: { skill: "scribing", amount: 40 }, msg: "She went first, answered with a question, then laughed and told you the real answer anyway." },
      ],
    },
    {
      li: 300,
      title: "The Hour After",
      text: "An empty herdsman's hut stands near the top of the ridge, its door off and its roof half sky. Your walks end there at dusk more often than not, and Liu Qing has named it the Hour After, for her favourite hour of the night, the one after the last guest leaves. Today she sits on its sill and tells you a thing she would never sell. Since the day she bought her freedom she has kept a purse packed: a change of clothes, a forged pass and ten silver taels, sewn into the lining of a cloak, in case she had to run. “Every house I've lived in, patron.” She hums, very softly. “I unpicked the lining last month. It's all in a drawer now, like a sensible woman's.” She looks at you. “Ask me why.”",
      choices: [
        { label: "Don't ask; tell her a drawer is a fine place for it", tone: "right", r: 2, qi: 34, trust: 6, msg: "She smiled as if you had answered the question better than she could, and let the dusk come in." },
        { label: "Ask why, and make her say it", tone: "demon", d: 2, qi: 36, affection: 7, msg: "She made you wait, hummed, and finally said it against your shoulder, so quietly that only you could hear." },
        { label: "Help her set the hut's door back on its hinges", tone: "neutral", qi: 40, affection: 3, trust: 3, skillXp: { skill: "logging", amount: 45 }, msg: "The door hung crooked, but it hung, and she declared the Hour After open for business, admission free." },
      ],
    },
    {
      li: 1000,
      title: "The Boatman's Promise",
      text: "Liu Qing marks the thousandth li at the rope bridge on the eastern trail, sitting on its anchor stone with the gorge breathing below. She takes a cord of crimson silk from her sleeve and ties it slowly, so you can watch: the fortieth and last knot old Uncle Pei taught her on Madam Rong's boat, the one he called the Boatman's Promise. It holds against any pull, she says, and gives way at once to the right tail. “I have tied this knot for nobody, my dear. Not a patron, not a lover, not a friend.” Three things, meaning one. She lays the cord across your palm and touches a single tail. “This one. Only you know now.” A soft hum. “Shall we say I've told you the last secret I had?”",
      keepsake: {
        name: "The Boatman's Promise",
        desc: "A crimson silk cord tied in old Uncle Pei's last knot, which holds against any pull and gives way at once to the right tail. She has tied it for nobody else, and showed only you which tail.",
      },
      choices: [
        { label: "Promise never to pull the tail but for her", tone: "right", r: 3, qi: 44, affection: 3, trust: 7, msg: "She tucked the cord into your sleeve herself, and her hand lingered there longer than any broker's would." },
        { label: "Pull the tail at once and make her tie it again", tone: "demon", d: 2, qi: 42, affection: 8, msg: "It fell open in your hand like a sigh, and she laughed and tied it again, slower, watching your face." },
        { label: "Ask her to teach you to tie it yourself", tone: "neutral", qi: 48, affection: 3, trust: 5, msg: "She taught you with her hands over yours, and said a man who could tie it was a man who could keep it." },
      ],
    },
  ],

  fengzhi: [
    {
      li: 100,
      title: "One Stone Per Li",
      text: "Feng Zhi carries a weiqi board no larger than a book, its stones held in place by tiny lodestones, and on the road there is one rule: one move per li. Not one more. She decreed it on your first walk, and the game has gone on ever since, carried between walks in her sleeve, never once reset. Today, at the hundredth li, she sets a white stone at the edge of the board and studies it, tapping her jade seal against her lips. “It is decreed that the game continues. We are winning.” Then, after a long look at the board, in the voice she keeps for when there is no court to hear: “I am losing, actually. Very slowly. I find I do not mind.”",
      choices: [
        { label: "Point out her best move, and let her take it", tone: "right", r: 2, qi: 30, trust: 5, msg: "She took it, accused you of mercy, and then held the advantage with great satisfaction for the next li." },
        { label: "Take her corner and make her fight for every li", tone: "demon", d: 2, qi: 32, affection: 6, msg: "Her eyes lit like a general's at dawn, and she played on with a ferocity that delighted you both." },
        { label: "Write the game down, move by move, for her", tone: "neutral", qi: 36, affection: 3, trust: 3, skillXp: { skill: "scribing", amount: 40 }, msg: "She checked your record against her memory, found it exact, and declared you Keeper of the Road Game." },
      ],
    },
    {
      li: 300,
      title: "The Tax-Free Gate",
      text: "Near the eastern crest stand the ruins of an old toll gate: two posts, a lintel and no one to collect. Feng Zhi has walked through it on every walk, and today she stops beneath the lintel and decrees it, with full ceremony, the only ground in her dominion on which nothing is taxed: no goods, no passage, no truths. “We have taxed everything else. Let there be one place.” Then she drops the ‘We’. “I was never allowed to walk anywhere without a reason. Palace, lessons, barge, council. Every step had a purpose and a guard.” She touches the weathered post. “My mother walked with me in that little courtyard, round and round the plum tree, for nothing. This is the first walk since.” She looks at you. “Do not make it mean anything. Simply keep walking it with me.”",
      choices: [
        { label: "Promise to keep walking it with her, for nothing", tone: "right", r: 3, qi: 34, trust: 6, msg: "She inclined her head as if accepting a treaty, and walked the rest of the way without a single decree." },
        { label: "Say you'd walk it with her, decree or no decree", tone: "demon", d: 2, qi: 36, affection: 7, msg: "“Insubordinate,” she said, and took your arm beneath the lintel as though it were the palace gate." },
        { label: "Carve her decree into the gatepost", tone: "neutral", qi: 40, affection: 3, trust: 3, skillXp: { skill: "rites", amount: 45 }, msg: "She corrected your wording once, approved the rest, and touched the cut letters every time you passed." },
      ],
    },
    {
      li: 1000,
      title: "The Seal Marked Zhi",
      text: "The game on the little board ends at the thousandth li, and neither of you is sure who has won, which Feng Zhi declares the correct result. She packs the stones away one by one. Then she takes from inside her collar a jade seal no bigger than a thumb, on a plain cord, and unknots it. It is not the seal of the Metropolis. It is carved with a single character: her given name. “I cut it the night of my exile, on the barge, with a hairpin. It has never stamped a decree, a tax or a treaty.” She does not say ‘We’ once. “I used it one time only. On the first page of the record of our game.” She lays it in your hand. “It is not decreed. It is only given.”",
      keepsake: {
        name: "The Seal Marked Zhi",
        desc: "A thumb-sized jade seal carved with her given name alone, cut with a hairpin on the night of her exile. It has never stamped a decree, a tax or a treaty; she gives it to you instead.",
      },
      choices: [
        { label: "Bow and receive it as you would an empire's seal", tone: "right", r: 3, qi: 44, affection: 4, trust: 7, msg: "She returned the bow precisely, then spoiled it by smiling like the girl under the plum tree." },
        { label: "Say you will keep it, and its owner, close", tone: "demon", d: 3, qi: 42, affection: 8, msg: "Feng Zhi called it an outrageous claim upon a princess, and did not take her hand from yours to argue it." },
        { label: "Stamp it beside hers on your record of the game", tone: "neutral", qi: 48, affection: 3, trust: 4, skillXp: { skill: "scribing", amount: 50 }, msg: "The seal printed small and red beside her own mark, and she studied them side by side for a long time." },
      ],
    },
  ],

  yaoling: [
    {
      li: 100,
      title: "A Seed at Every Rest",
      text: "Every time you stop to rest on the ridge, Yao Ling plants something. A seed from her sleeve, a cutting from her hair, once a whole acorn she had been saving for a special occasion. Then she pats the earth flat, tells it its name, and on the way down you both stop to see how it is getting on. You carry the water; that was settled early, without discussion. Now the road is dotted with small green things, and she knows every one. “Mm-hm! That's Pebble, that's Sulky, that nettle's Teacher because it bites, and that one,” a pine seedling, crooked and stubborn, “is you, Sunlight. You're doing very well.” She squints at it. “You lean toward the light a lot. I approve.”",
      choices: [
        { label: "Water every one of them on the way down", tone: "right", r: 2, qi: 30, trust: 5, skillXp: { skill: "farming", amount: 40 }, msg: "You watered them all, and she introduced you to each of them as if presenting you at court." },
        { label: "Plant one of your own and name it after her", tone: "demon", d: 2, qi: 32, affection: 6, msg: "She went pink to the tips of her ears, and checked on that seedling before any other ever after." },
        { label: "Ask what the crooked pine will grow into", tone: "neutral", qi: 36, affection: 3, trust: 3, msg: "“Something that holds the slope together,” she said, and then, quite seriously, that pines take their time." },
      ],
    },
    {
      li: 300,
      title: "Sunlight's Patch",
      text: "Under the old cedar on the ridge's northern shoulder, where the ground stays soft and the light comes down in coins, her first seeds all came up together, and Yao Ling has claimed the whole hollow. She calls it Sunlight's Patch and refuses to explain. Today she sits cross-legged among the seedlings, barefoot, and for once she does not chatter. “Can I tell you a thing I only say up here? Herb spirits last. Mushrooms always outlive the pickers.” She strokes a leaf. “Teacher will go, one day. Lots of people I like will go. I count them in leaves, Sunlight, and it's a lot of leaves.” A small breath. “So I'm growing something here that lasts as long as I do. Then the road will still be here, after.”",
      choices: [
        { label: "Promise to tend the patch with her, however long", tone: "right", r: 3, qi: 34, trust: 6, skillXp: { skill: "farming", amount: 45 }, msg: "She hooked her little finger round yours, very solemnly, the way she said humans sealed things." },
        { label: "Tell her you mean to outlast her, out of stubbornness", tone: "demon", d: 2, qi: 36, affection: 7, msg: "She laughed so hard she toppled into the seedlings, and called you the most arrogant root she had ever met." },
        { label: "Plant a cedar sapling to watch over the patch", tone: "neutral", qi: 42, affection: 3, trust: 3, skillXp: { skill: "foraging", amount: 45 }, msg: "She chose the spot, you dug the hole, and she told the sapling it had a very important job now." },
      ],
    },
    {
      li: 1000,
      title: "A Sprout of Her Own",
      text: "A thousand li. Yao Ling announces it to the cedar, to the patch, to every seedling by name, and only then to you. Then she kneels and draws out a length of green bamboo stoppered with moss, and inside, in a thumb of dark earth, stands a tiny lingzhi sprout, glossy as lacquer. She grew it under the cedar, she says, from a spore she shook from her own hair. “Three hundred years, and I've never grown anything from me before, Sunlight. Only been grown.” She holds it out with both hands, suddenly shy. “It's a little bit me. Water it on the seventh day, not before, it sulks. Keep it in the light.” She hesitates. “And when you walk without me, take it along. Then you won't be.”",
      keepsake: {
        name: "A Sprout of Her Own",
        desc: "A thumb-high lingzhi sprout in a moss-stoppered bamboo tube, grown under the ridge cedar from a spore she shook from her own hair. The first thing she has ever grown from herself; it likes the light.",
      },
      choices: [
        { label: "Promise to keep it in the light, always", tone: "right", r: 3, qi: 44, affection: 4, trust: 6, msg: "“Mm-hm,” she said, very wobbly, and told the sprout that it had chosen exactly the right person." },
        { label: "Tell her you'll never walk without her, sprout or not", tone: "demon", d: 2, qi: 42, affection: 8, msg: "Her leaves rustled as though a wind had gone through them, and she hid her face against your sleeve, laughing." },
        { label: "Find the sunniest place in your robe to carry it", tone: "neutral", qi: 48, affection: 3, trust: 5, skillXp: { skill: "farming", amount: 50 }, msg: "You tucked it where the light fell through your collar, and she checked on it every few steps all the way down." },
      ],
    },
  ],
};
