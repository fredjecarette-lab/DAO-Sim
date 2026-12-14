import type { WalkTidbit } from "./types";

export const TIDBITS: Record<string, WalkTidbit[]> = {
  yingxue: [
    {
      id: "yingxue_auntie_ke",
      minAffection: 0,
      look: "winter",
      title: "Auntie Ke's Coppers",
      text: "Fresh snow on the north trail, and Ying Xue crouches over a line of tracks, reading them like a letter. “Auntie Ke taught every ranger child on the tundra. Nine fingers, no patience. Dropped a copper in the snow and walked off. Found it before dark, you kept it.” She sniffs the air. “Forty-one coppers by the time I was eight. Spent every one on honey cakes.” Deadpan: “Best tracker in the band. Worst teeth.”",
      choices: [
        { label: "Ask her to teach you the coin game", tone: "right", r: 2, qi: 18, trust: 4, skillXp: { skill: "hunting", amount: 25 }, msg: "She dropped a copper in a drift and walked off, and you were still searching when she came back with tea." },
        { label: "Say you'd have stolen Auntie Ke's purse instead", tone: "demon", d: 2, qi: 20, affection: 4, msg: "She sniffed, approving, and admitted that the last nine coppers had not come out of the snow." },
        { label: "Follow the tracks before the wind fills them", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "The tracks ended at a snow hare's warren, and Ying Xue nodded once, which from her was high praise." },
      ],
    },
    {
      id: "yingxue_mouse",
      minAffection: 0,
      title: "They Called Her Mouse",
      text: "Thaw on the lower trail, all mud and meltwater. Ying Xue sits on a rock greasing her boots with tallow, working it into every seam. “First boots I ever owned squeaked. Took them off a dead tomb robber. Twelve years old.” She sniffs. “Every step, squeak. Band called me Mouse for a winter.” She works the tallow harder. “Greased them with bear fat till they shut up. Smelled like bear till spring. Nobody called me Mouse again.”",
      choices: [
        { label: "Promise her Forge boots that never squeak", tone: "right", r: 1, qi: 16, affection: 2, trust: 3, msg: "She did not say thank you; she left a fat grouse on your doorstep that evening instead." },
        { label: "Call her Mouse, once, to see what happens", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Her knife was at your collar before the word was out, and she was grinning when she put it away." },
        { label: "Borrow the tallow for your own boots", tone: "neutral", qi: 20, affection: 2, trust: 2, msg: "Your boots went silent beside hers, and she declared you fit to hunt downwind of her." },
      ],
    },
    {
      id: "yingxue_open_doors",
      minAffection: 35,
      title: "Eleven Doors",
      text: "A ruined shrine sits under the pines, its one door hanging from a single hinge. Before she sits, Ying Xue wedges it wide open with a stone. “Can't sit behind a shut door. Not since the tomb.” She sniffs the air coming through. “At the Citadel the Queen's chamberlain kept closing mine. I kept taking it off. Eleven doors.” Deadpan: “He thinks it's a feud. It is now. Don't tell the Queen. She'd make him stop, and then what would I do all winter?”",
      choices: [
        { label: "Take your own door off its hinges tonight", tone: "right", r: 2, qi: 18, trust: 5, msg: "She said nothing, but that night you heard her pad past your open doorway twice, checking." },
        { label: "Swear no door will ever stand between you", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She sniffed, called it a predator's promise, and walked closer at your side all the way down." },
        { label: "Help her wedge the old door open properly", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "might", amount: 25 }, msg: "The stone held, the wind came through, and she sat with her back to the wall, at ease for once." },
      ],
    },
    {
      id: "yingxue_second_verse",
      minAffection: 60,
      look: "winter",
      title: "The Second Verse",
      text: "A snow squall pins you both under an overhang on the high ledge. Ying Xue sits close, her cloak over both your knees, humming something low and tuneless. “Ma's song. For when the wind gets in the tents.” Sniff. “Sing it with someone, means you share a fire till spring. Ranger rule.” She stops partway. “Never learned the second verse. Ma died first. Been making one up for years.” She watches the snow, not you. “Bad one. Needs a second voice.”",
      choices: [
        { label: "Ask her to teach you the first verse", tone: "right", r: 2, qi: 20, affection: 4, trust: 2, msg: "You learned it badly, as is proper, and she leaned on you through the whole squall." },
        { label: "Tell her the second verse is yours to share now", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She stared, sniffed the air, said “Wind's turned,” and did not leave your arm until the snow stopped." },
        { label: "Keep the snow off and let her hum it through", tone: "neutral", qi: 28, affection: 2, trust: 3, msg: "She hummed the first verse twice and her made-up second once, very quietly, while the squall blew past." },
      ],
    },
  ],

  lengshuang: [
    {
      id: "lengshuang_icicles",
      minAffection: 0,
      title: "Four Hundred and Twelve",
      text: "A frozen waterfall hangs over the trail, a curtain of icicles. Leng Shuang stops before it and does not speak for some while. “Our uncles made Us sit through every audience from Our eighth winter. Silent. Unmoving.” Her eyes travel the ice. “We counted the icicles on the hall's eaves. Four hundred and twelve.” A pause long enough to freeze. “When We took the crown, We had them knocked down. The court called it a judgement. It was boredom. That is all.”",
      choices: [
        { label: "Count the icicles of the falls beside her", tone: "right", r: 1, qi: 20, trust: 4, msg: "You counted in silence, and she pronounced your total wrong in a tone very close to warmth." },
        { label: "Ask what else she has knocked down from boredom", tone: "demon", d: 2, qi: 22, affection: 4, msg: "“A chancellor's hat,” she said, and you were almost certain it was a joke." },
        { label: "Snap off an icicle and offer it as a sceptre", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "She carried it like a sceptre for twenty paces, then dropped it in the snow without comment." },
      ],
    },
    {
      id: "lengshuang_fortune_sticks",
      minAffection: 0,
      title: "Unshaken Sticks",
      text: "Mist fills a ruined shrine on the ridge, where a cup of bamboo fortune sticks still waits on the altar. Leng Shuang regards it as she would an envoy. “Our court astrologer read Our stars each new year. At fifteen We bribed his servant to learn the reading a month early, and practised hearing it without a flicker.” She turns away. “It cost a jade bracelet a year. When We were crowned, We dismissed him.” Coldly: “He had not foreseen it.”",
      choices: [
        { label: "Leave the sticks unshaken and walk on with her", tone: "right", r: 2, qi: 20, trust: 4, msg: "She inclined her head, a queen's thanks, and walked on with her shoulder an inch nearer yours." },
        { label: "Shake the cup and invent her a fortune", tone: "demon", d: 2, qi: 18, affection: 5, msg: "Your fortune promised her a tiresome man who knows too much, and she called it the first accurate one." },
        { label: "Tip the sticks into the offering box", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "rites", amount: 25 }, msg: "The box rattled shut, the mist thinned, and she remarked that the shrine's god looked relieved." },
      ],
    },
    {
      id: "lengshuang_old_qiu",
      minAffection: 35,
      look: "travel",
      title: "Old Qiu's Chestnuts",
      text: "Dusk, and the smell of roasting chestnuts drifts up from a village below the ridge. Leng Shuang stops, and something in her face thaws a hair. “There is a kitchen beneath Our throne room. Old Qiu has cooked there for fifty winters.” Her voice lowers. “She does not kneel. She hands me chestnuts too hot to hold and tells me I am too thin.” She hears the I, and lets it stand. “We go down there at night. No one knows. Now you do.”",
      choices: [
        { label: "Fetch her a paper cone of chestnuts", tone: "right", r: 2, qi: 18, affection: 4, trust: 2, msg: "She held them in her gauntlets all the way back and ate one only when she thought you were not looking." },
        { label: "Tell her she is too thin, in Old Qiu's voice", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She stopped dead, stared at you, and said “That is all” in a voice that did not quite hold." },
        { label: "Ask what else Old Qiu tells her", tone: "neutral", qi: 24, trust: 4, msg: "“That I will marry late and badly,” she said, and for once did not sound as though she minded." },
      ],
    },
    {
      id: "lengshuang_snow_for_nothing",
      minAffection: 60,
      look: "winter",
      title: "Snow for Nothing",
      text: "The last light lies gold on the ledge, and the air is still. Leng Shuang removes one gauntlet and looks at her bare palm. “The first snow I ever called, I was six. It fell on my mother's bed, and she laughed so loudly the guards came running.” A long silence. “Since the crown, every frost I have made has been a sentence or a border.” She lifts her hand, and a slow, soft snow begins to fall on you both. “This one is for nothing. I wished to know if I still could.”",
      choices: [
        { label: "Stand still and let it settle on you", tone: "right", r: 2, qi: 26, affection: 4, trust: 2, msg: "The snow fell only on the two of you until the sun was gone, and she did not stop it." },
        { label: "Catch her bare hand and ask for a blizzard", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She let you keep her hand, and the flurry thickened until the ledge was white and the world gone." },
        { label: "Catch a flake and study its pattern", tone: "neutral", qi: 30, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "Every flake was a six-pointed crown, and she admitted she had made them so without meaning to." },
      ],
    },
  ],

  duguxue: [
    {
      id: "duguxue_pine_needles",
      minAffection: 0,
      look: "battle",
      title: "Ten Thousand Needles",
      text: "Wind combs the pines, and needles drift down across the trail. Dugu Xue's sword is out and back before you see it move; a needle falls in two halves. “After the Tomb they gave me to Drillmaster Gong. One eye, no teeth, no patience. Ten thousand needles a winter.” She laughs. “First one I split, he gave me a jar of sorghum spirit. Twelve years old. Sick for two days.” She sheathes the blade. “Best day of my life. By the Tomb, it was.”",
      choices: [
        { label: "Ask her to show you the cut, slowly", tone: "right", r: 1, qi: 20, trust: 3, skillXp: { skill: "might", amount: 30 }, msg: "She showed you twice, slowly, then fast, and laughed when your needle came down in one piece." },
        { label: "Split a needle yourself before it reaches her", tone: "demon", d: 2, qi: 24, affection: 5, msg: "She stared at the two halves, grinned like a wolf, and challenged you to a rematch at breakfast." },
        { label: "Ask what became of Drillmaster Gong", tone: "neutral", qi: 18, affection: 2, trust: 2, msg: "She said he sold terrible pickles in the Wastes now, and that she bought a jar every year anyway." },
      ],
    },
    {
      id: "duguxue_river_won",
      minAffection: 0,
      title: "The River Won",
      text: "Rain has swollen the stream across the trail, and the only crossing is a slick log. Dugu Xue eyes it like an opponent. “Can't swim. Tomb had no water. Clan had less.” She steps up anyway. “Sixteen, a boy in the Wastes said I couldn't cross a river. I stood on the bank half a day cutting at it.” A bark of laughter. “River won. Only fight I ever lost to something that didn't fight back.”",
      choices: [
        { label: "Offer her your shoulder across the log", tone: "right", r: 2, qi: 18, trust: 4, msg: "She refused it, took it anyway at the middle, and claimed afterwards that you were the one who stumbled." },
        { label: "Promise to teach her to swim, and laugh first", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She swore by the Tomb you would regret it, and named the day of the lesson before the far bank." },
        { label: "Fell a pine across for a wider bridge", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "logging", amount: 30 }, msg: "The pine came down clean across the water, and she walked it like a parade ground, grinning." },
      ],
    },
    {
      id: "duguxue_red_sand",
      minAffection: 35,
      look: "travel",
      title: "Bowls at Red Sand",
      text: "Smoke rises from a village below the ridge, and Dugu Xue stops to watch a woman pulling noodles in a doorway. “At fourteen I ran from the clan. Three months washing bowls at an inn in Red Sand. Broke more bowls than I've broken swords.” She laughs. “Innkeeper's wife taught me noodles. Then bandits came, and I used her kitchen knife, and she looked at me like I was the Tomb.” A shrug. “Went home next morning. Never told anyone. Not even Yan Ming.”",
      choices: [
        { label: "Say that woman owed her a life, not a look", tone: "right", r: 2, qi: 22, trust: 5, msg: "Dugu Xue said nothing for half a li, then muttered that she still remembered how to pull noodles." },
        { label: "Ask whether she'd use the knife again", tone: "demon", d: 2, qi: 24, affection: 4, msg: "“Same knife, same bandits, faster,” she said, and laughed, and seemed lighter for having been asked." },
        { label: "Go down and buy two bowls of noodles", tone: "neutral", qi: 20, affection: 3, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "She criticised the pull of every strand, ate both bowls, and sent you back for a third." },
      ],
    },
    {
      id: "duguxue_dimmest_star",
      minAffection: 60,
      title: "The Dimmest Star",
      text: "Dusk on the high ledge, and the first stars come out over the Wastes' side of the sky. Dugu Xue points at a faint one, nearly lost. “My brother's. We had a game on the clan wall, before the Tomb. A star each, every night. He always took the dimmest. Said nobody would fight him for it.” She laughs, short. “Nineteen years I've kept it for him. Thought I'd stop looking. Haven't.” She nudges you. “Pick yours, Sovereign. Pick a bright one.”",
      choices: [
        { label: "Pick the dim star beside her brother's", tone: "right", r: 3, qi: 26, trust: 5, msg: "She looked at the two faint stars side by side and said, gruffly, that he would have liked the company." },
        { label: "Take the brightest, and say she comes with it", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She laughed, called it a sloppy guard, and leaned into your side until the sky was full." },
        { label: "Sit with her and count stars until full dark", tone: "neutral", qi: 32, affection: 3, trust: 2, msg: "You lost count at two hundred; she did not, claimed the victory, and stayed sitting anyway." },
      ],
    },
  ],

  yanming: [
    {
      id: "yanming_sky_glass",
      minAffection: 0,
      look: "summer",
      title: "Sky Glass",
      text: "A summer storm has passed, and a pine on the ridge still smokes where lightning split it. Yan Ming is on her knees at its roots before you reach it, digging with both hands. “Sky glass! Da dragged me up Emberthroat after every storm to dig for this.” She holds up a twisted, glittering rod and laughs. “Said lightning's the only smith that works for free. And the only one with a worse temper than his.”",
      choices: [
        { label: "Help her dig out the glass at the roots", tone: "right", r: 1, qi: 20, trust: 3, skillXp: { skill: "mining", amount: 30 }, msg: "You came away sooty to the elbows with a rod of sky glass she declared a fine first find." },
        { label: "Tease that she's the worse-tempered smith now", tone: "demon", d: 2, qi: 18, affection: 5, msg: "She laughed loud enough to startle a crane off the ridge and threatened to temper you next." },
        { label: "Ask what sky glass is good for", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "She explained flux and folding for a whole li, happily, and you understood about a third of it." },
      ],
    },
    {
      id: "yanming_carp_heads",
      minAffection: 0,
      title: "Carp-Head Soup",
      text: "By a stream below the trail, a mortal boy is pulling out carp by the dozen. Yan Ming wrinkles her nose. “Can't stand fish. Not since I was ten. Bet the fishmonger's girl in Furnace Town I could out-hammer her. Lost.” Her big laugh rolls down the slope. “Price was a bowl of carp-head soup, eyes and all. She's a smith now, a good one. I taught her.” A shudder. “Still sends me dried carp every New Year, the wretch.”",
      choices: [
        { label: "Buy the boy's catch and let it go", tone: "right", r: 2, qi: 18, trust: 4, msg: "The boy ran off rich and puzzled, and Yan Ming laughed that you had saved her from a fishy supper." },
        { label: "Promise to cook her carp-head soup tonight", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She threatened you with her hammer, then laughed, and made you swear there would be ale with it." },
        { label: "Borrow a line and fish a while beside the boy", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "fishing", amount: 30 }, msg: "You caught two small carp and gave both away, and Yan Ming cheered each one like a finished blade." },
      ],
    },
    {
      id: "yanming_quick_not_brave",
      minAffection: 35,
      title: "Quick, Not Brave",
      text: "Rain drums on the pine you shelter under, and Yan Ming holds her hands to the little fire. Across her right palm runs a shiny scar the width of a ladle. “I tell people it's from a bet.” She turns the hand over. “Twelve. A crucible tipped toward Da's apprentice, Little Dou. I grabbed it.” She grins, but it's a small one. “Everyone said brave. I wasn't. I was quick. Brave is what they call you when they didn't see you shake after.”",
      choices: [
        { label: "Tell her quick and shaking still counts as brave", tone: "right", r: 2, qi: 20, trust: 5, msg: "She went quiet, which she seldom does, and then bumped your shoulder hard enough to hurt." },
        { label: "Take her scarred hand and keep it", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She grumbled that you would grade her calluses next, and did not take her hand back until the rain stopped." },
        { label: "Ask what became of Little Dou", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "She said Little Dou kept every finger, became a farrier, and still sent her a horseshoe each spring." },
      ],
    },
    {
      id: "yanming_wish_nail",
      minAffection: 60,
      look: "festival",
      title: "A Wish in a Nail",
      text: "Lanterns bob at a village festival far below, and drums carry up to the ledge. Yan Ming fishes an iron nail from her apron. “Furnace Town's First Pour. Every smith hammers a wish into a nail and drives it into the old gate.” She taps it with her little hammer, carefully. “At sixteen I wished for a forge of my own. Got it.” She closes her fist over the new nail. “This one I'm not telling.” A sideways look, unusually shy. “Bit of it's come true already.”",
      choices: [
        { label: "Drive the nail into the old pine with her", tone: "right", r: 2, qi: 26, affection: 4, trust: 2, msg: "The nail rang true into the pine, and she said, low, that it was the cleanest note she had heard." },
        { label: "Guess the wish aloud, and be right", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She went red to the ears, called you a cheat, and said your name instead of Sovereign all night." },
        { label: "Hammer a wish of your own into a second nail", tone: "neutral", qi: 30, trust: 3, skillXp: { skill: "forging", amount: 30 }, msg: "She inspected your nail, called the work passable, and drove the two in side by side." },
      ],
    },
  ],

  fengling: [
    {
      id: "fengling_drummer_pang",
      minAffection: 0,
      look: "battle",
      title: "Drummer Pang's Beat",
      text: "A woodpecker hammers at a dead pine above the trail, and Feng Ling taps her boot in time without noticing. “Baggage-train brat,” she says when she catches you looking. “Old Drummer Pang let me carry his sticks. Taught me my numbers on the beat. Still can't add a supply list without tapping.” She grins. “My quartermasters think it's a war signal. Half of them stand up every time I do sums.”",
      choices: [
        { label: "Ask her to teach you the old marching beat", tone: "right", r: 1, qi: 20, trust: 3, msg: "She drummed it on your shoulder, then on a stump, and you were marching in step by the next bend." },
        { label: "Tap out the charge and watch her stand", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She was on her feet before she knew it, laughed from the belly, and called you a dirty cheat." },
        { label: "Offer to do the sums on her next supply list", tone: "neutral", qi: 18, affection: 2, trust: 2, stones: 25, msg: "You tallied her rice and arrows in an hour, and she paid you in spirit stones she called war tribute." },
      ],
    },
    {
      id: "fengling_yak_queen",
      minAffection: 0,
      look: "winter",
      title: "Yak Queen",
      text: "Snow starts on the ridge, thin and sideways, and Feng Ling swears at it in three camp dialects. “Frostveil weather. It follows me.” She hunches into her cloak. “Nineteen, my first winter march on the border. Wind took my tent the first night. Took my captain's the second. Third night I gutted a dead yak and slept inside it.” A belly laugh. “Warmest night of the campaign. The men called me Yak Queen till spring. Two still do. Quietly.”",
      choices: [
        { label: "Give her your cloak and take the windward side", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "She grumbled that she was no delicate thing, and kept the cloak until the snow had stopped." },
        { label: "Salute her, very smartly, as Yak Queen", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She tackled you into a drift, laughing, and won the wrestle by cheating outrageously." },
        { label: "Find a lee rock and wait out the squall", tone: "neutral", qi: 24, trust: 4, msg: "Under the rock she drew the old border march in the snow, and you learned more than you expected." },
      ],
    },
    {
      id: "fengling_sand_letters",
      minAffection: 35,
      title: "Letters in the Sand",
      text: "Where the stream slows over a sand bar, Feng Ling squats with a stick, draws a character, scowls, and scrubs it out. “Don't laugh. I practise. Every night, a tray of sand.” She tries again. “My scribes write my orders. But the letters to Frostveil I write myself. First one took four nights and a jug of wine.” She stabs the stick in. “You don't send a queen a scribe's hand. Even to call her a frozen fish.”",
      choices: [
        { label: "Guide her hand through the stroke order", tone: "right", r: 2, qi: 20, trust: 5, skillXp: { skill: "scribing", amount: 30 }, msg: "Her character came out straight on the third try, and she glared at it as if it had surrendered." },
        { label: "Ask what she called the Snow Queen last time", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She told you word for word, and you laughed so hard she had to keep you out of the stream." },
        { label: "Praise the strength of her brush, if not its shape", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "She agreed that strength was what counted, and wrote three more characters with real violence." },
      ],
    },
    {
      id: "fengling_a_door",
      minAffection: 60,
      title: "A Door That Locks",
      text: "Summer evening, and from the ledge you can see a farmstead far below: one roof, a dog, washing on a line. Feng Ling watches it a long while. “Ma used to point at houses like that from the baggage carts. Said one day we'd have a door that locked from the inside.” Her thumb works at a callus. “She never got one. I've taken twelve banners since, and I still sleep in a tent.” Quietly: “I'd like a door, pretty one. One door. Somewhere you know the way to.”",
      choices: [
        { label: "Promise her a door, and a key she alone holds", tone: "right", r: 2, qi: 26, affection: 4, trust: 3, msg: "She looked at you a long while, then laughed from the belly to cover how pleased she was." },
        { label: "Tell her you'll find that door, and never knock", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She grinned that a war-queen expected nothing less from a besieger, and held your arm all the way down." },
        { label: "Ask what her mother would have planted by it", tone: "neutral", qi: 30, trust: 4, skillXp: { skill: "farming", amount: 25 }, msg: "“Chillies, she burned everything,” Feng Ling said, and spent the walk home arguing about garden beds." },
      ],
    },
  ],

  meiying: [
    {
      id: "meiying_shrine_fox",
      minAffection: 0,
      title: "Eggs and Singing Goats",
      text: "A ruined shrine on the ridge still keeps a stone fox on its plinth, moss for one ear. Mei Ying strokes its nose fondly. “I had one just like this, darling liar. A river village, long before the Abyss. Seventy years they left me eggs and prayed for rain.” She sighs grandly. “I could not make rain. I made the headman's goats sing. They were thrilled.” A wicked smile. “When they moved away, I sulked for a decade.”",
      choices: [
        { label: "Leave an egg on the plinth, for old times' sake", tone: "right", r: 2, qi: 18, affection: 2, trust: 3, msg: "She laughed, then went quiet, and stroked the stone fox once more before you walked on." },
        { label: "Kneel and pray to her for rain, very solemnly", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She conjured a cloud the size of a hat over your head, and called it divine favour." },
        { label: "Clear the moss from the stone fox's ear", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "rites", amount: 25 }, msg: "Under the moss the carver had given the fox a single tail, and Mei Ying pretended not to notice." },
      ],
    },
    {
      id: "meiying_washerwoman",
      minAffection: 0,
      title: "The Washerwoman's Face",
      text: "Mist lies thick on the stream, where flat stones are worn smooth by mortal washing. Mei Ying perches on one and laughs. “My first human face was a washerwoman's, at a stream like this. I was a very young fox, eighty or so. I wore her to steal a steamed bun.” She sighs happily. “Her husband kissed my cheek and asked why I was home early. I bit him.” A flourish of her sleeve. “Nine hundred years, darling, and I still feel that was fair.”",
      choices: [
        { label: "Ask what became of the washerwoman", tone: "right", r: 1, qi: 18, trust: 4, msg: "Mei Ying admitted she left a stolen silver hairpin on that stone every spring until the woman died." },
        { label: "Say you'd have known it was her at once", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She pouted that you always did, and pressed close in the mist as though daring you to prove it." },
        { label: "Skip a stone across the stream", tone: "neutral", qi: 20, affection: 2, trust: 2, msg: "Your stone skipped seven times; hers skipped nine, and you were fairly sure four of them were illusions." },
      ],
    },
    {
      id: "meiying_mothers_ears",
      minAffection: 35,
      look: "travel",
      title: "Her Mother's Ears",
      text: "A still pool lies in a fold of the ridge, clear as a mirror. Mei Ying kneels and lets her illusions slip, and a russet fox face looks back from the water. “I come to water to remember her,” she says, plain for once. “My mother. I can wear any face in the Nine Provinces, and I cannot hold hers. So I look at mine. I have her ears.” A breath, and the flourish returns. “Tell anyone, little villain, and I'll wear your face to court.”",
      choices: [
        { label: "Kneel and look at the reflection with her", tone: "right", r: 2, qi: 22, trust: 5, msg: "You knelt in silence, and she let the fox face stay in the water longer than she ever had." },
        { label: "Dare her to wear your face, just once", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She wore it for twenty paces, walked exactly like you, and was furious at how well it suited her." },
        { label: "Say her mother had very good ears", tone: "neutral", qi: 20, affection: 3, trust: 2, msg: "She laughed, a little wet, and flicked water at you before her eight false tails returned." },
      ],
    },
    {
      id: "meiying_honest_tracks",
      minAffection: 60,
      look: "winter",
      title: "Honest Tracks",
      text: "Snow on the high pass, untouched. Mei Ying steps carefully, setting each foot inside her last print. “My mother's lesson. Step in your own tracks and the hunters count one fox where there are nine.” She looks back at the single neat line behind her. “Nine hundred years, darling, and I have never once left an honest trail.” Then she steps out beside your prints, plainly, and in the snow behind her lies, for the first time, the brush of one real tail. “There. Don't tell anyone.”",
      choices: [
        { label: "Walk beside her trail all the way down", tone: "right", r: 2, qi: 26, affection: 2, trust: 4, msg: "Two honest trails ran side by side down the pass, and she looked back at them more than once." },
        { label: "Step in her prints, so the hunters count one", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She laughed, low, and said it was the most possessive thing anyone had done in nine centuries." },
        { label: "Let the snow fill the tracks and walk on", tone: "neutral", qi: 30, affection: 3, trust: 2, msg: "Fresh snow filled the prints by the next bend, and she said she liked knowing they had been there." },
      ],
    },
  ],

  shuyao: [
    {
      id: "shuyao_rain_paper",
      minAffection: 0,
      title: "Rain on Lantern Paper",
      text: "Rain comes in over the ridge, soft and steady, and Shu Yao lifts her soul-lantern so it patters on the paper. She closes her eyes. “Mulberry,” she murmurs. “Father's game. On wet evenings he hung a dozen lanterns at the workshop door, and this one had to name each paper by the rain on it.” Her mouth moves, very slightly. “Mulberry sounds like sparrows. Bamboo sounds like someone too polite to knock.” She opens her eyes. “She is still never wrong.”",
      choices: [
        { label: "Close your eyes and try to name the paper", tone: "right", r: 1, qi: 18, trust: 4, msg: "You guessed bamboo, wrongly, and she told you so with the gravest, gentlest courtesy." },
        { label: "Say this one sounds like a ghost who likes you", tone: "demon", d: 2, qi: 20, affection: 5, msg: "The lantern flared silver, she said nothing at all, and walked a little closer under the rain." },
        { label: "Hold your sleeve over the lantern", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "She thanked you in the old courtly way, and noted that a ghost's lantern does not mind rain." },
      ],
    },
    {
      id: "shuyao_eleven_freckles",
      minAffection: 0,
      look: "summer",
      title: "Eleven Freckles",
      text: "Noon on the open ridge, and Shu Yao goes from pine shadow to pine shadow like a girl crossing stepping stones. “The sun thins this one,” she explains, from under a branch. “It was not always so. In life she dried lantern paper on the workshop roof all summer.” A pause. “She had eleven freckles. Mother counted them each autumn and despaired for her marriage.” Another pause. “Mother was correct about the marriage. Not, this one maintains, because of the freckles.”",
      choices: [
        { label: "Walk on her sunward side to shade her", tone: "right", r: 2, qi: 18, affection: 2, trust: 4, msg: "She walked in your shadow to the next stand of pines, and bowed to you there, very properly." },
        { label: "Ask her to show you where the freckles were", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She touched eleven places on her cheek, slowly, and dared you with her eyes to count them." },
        { label: "Wait out the noon beneath the pines", tone: "neutral", qi: 26, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "You sat until the shadows lengthened, and she told you the names of three ghosts who liked noon." },
      ],
    },
    {
      id: "shuyao_carp_lantern",
      minAffection: 35,
      look: "festival",
      title: "The Carp Lantern",
      text: "Below the ridge a village floats lanterns down its river, a slow line of small fires. Shu Yao watches without blinking. “At sixteen this one made a carp lantern for the festival. Red scales, each one cut by hand. It won the magistrate's silver bell.” She touches her sleeve, and a tiny bell sounds, clear and thin. “She has told no one she kept it. It is vanity. Four hundred years of vanity.” A whisper: “She was very proud of that carp.”",
      choices: [
        { label: "Ask her to make you a carp lantern one day", tone: "right", r: 2, qi: 20, affection: 3, trust: 3, msg: "She said, gravely, that the scales would take a month, and began counting them on her fingers." },
        { label: "Take the bell and say she must win it back", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She went perfectly still, then laughed without a sound, and stole it back from your sleeve at the next bend." },
        { label: "Tell her pride in good work is not vanity", tone: "neutral", qi: 24, trust: 4, msg: "She considered this for half a li, and then allowed that perhaps it was a little of both." },
      ],
    },
    {
      id: "shuyao_plum_at_noon",
      minAffection: 60,
      title: "Plum at Noon",
      text: "Snow on the ridge, and a wild plum blooms against it, every branch heavy. In the dusk Shu Yao drifts close to it, almost touching. “In moonlight they are grey,” she says. “Four hundred winters, this one has only seen them grey.” She turns to you, very formal, very quiet. “If it please you, tell her what colour they are at noon. Slowly. She would like to keep it.” Her cool fingers find your wrist. “She will not ask anyone else.”",
      choices: [
        { label: "Describe the colour slowly, petal by petal", tone: "right", r: 2, qi: 26, affection: 2, trust: 4, msg: "She listened with her eyes closed, and afterwards said the colour back to you, word for word." },
        { label: "Promise to show her them at noon yourself", tone: "demon", d: 2, qi: 24, affection: 6, msg: "Her soul-lantern flared silver in the dusk, and she whispered that she would hold you to it." },
        { label: "Break off a flowering branch for her to keep", tone: "neutral", qi: 30, affection: 3, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "She carried the branch home in both hands, and it stood on her lantern shelf until spring." },
      ],
    },
  ],
};
