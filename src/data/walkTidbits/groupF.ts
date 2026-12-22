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
        { label: "Learn the copper game", tone: "right", r: 2, qi: 18, trust: 4, skillXp: { skill: "hunting", amount: 25 }, msg: "She dropped a copper in a drift and walked off. She was back with tea before you found it, and drank it watching you dig." },
        { label: "“I’d have stolen her purse”", tone: "demon", d: 2, qi: 20, affection: 4, msg: "She sniffed, approving, and admitted the last nine coppers had never been anywhere near the snow." },
        { label: "Read the tracks with her", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "They ended at a snow hare’s warren. Ying Xue nodded once, which from her was a speech of praise." },
      ],
    },
    {
      id: "yingxue_mouse",
      minAffection: 0,
      title: "They Called Her Mouse",
      text: "Thaw on the lower trail, all mud and meltwater. Ying Xue sits on a rock greasing her boots with tallow, working it into every seam. “First boots I ever owned squeaked. Took them off a dead tomb robber. Twelve years old.” She sniffs. “Every step, squeak. Band called me Mouse for a winter.” She works the tallow harder. “Greased them with bear fat till they shut up. Smelled like bear till spring. Nobody called me Mouse again.”",
      choices: [
        { label: "Promise her silent boots", tone: "right", r: 1, qi: 16, affection: 2, trust: 3, msg: "She did not say thank you. A fat grouse turned up on your doorstep that evening instead." },
        { label: "Call her Mouse, once", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Her knife was at your collar before the word was out. She was grinning when she put it away." },
        { label: "Borrow some tallow", tone: "neutral", qi: 20, affection: 2, trust: 2, msg: "Your boots went as quiet as hers. She sniffed them, then you, and ruled you fit to hunt downwind of her." },
      ],
    },
    {
      id: "yingxue_open_doors",
      minAffection: 35,
      title: "Eleven Doors",
      text: "A ruined shrine sits under the pines, its one door hanging from a single hinge. Before she sits, Ying Xue wedges it wide open with a stone. “Can't sit behind a shut door. Not since the tomb.” She sniffs the air coming through. “At the Citadel the Queen's chamberlain kept closing mine. I kept taking it off. Eleven doors.” Deadpan: “He thinks it's a feud. It is now. Don't tell the Queen. She'd make him stop, and then what would I do all winter?”",
      choices: [
        { label: "Take your own door off", tone: "right", r: 2, qi: 18, trust: 5, msg: "She said nothing. That night you heard her pad past your open doorway twice, checking." },
        { label: "“No door between us, ever”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "Sniff. “Predator’s promise,” she said, and walked so close on the way down that your sleeves brushed." },
        { label: "Wedge the door properly", tone: "neutral", qi: 24, affection: 2, trust: 2, skillXp: { skill: "might", amount: 25 }, msg: "The stone held and the wind came through. She sat with her back to the wall, at ease for once." },
      ],
    },
    {
      id: "yingxue_second_verse",
      minAffection: 60,
      look: "winter",
      title: "The Second Verse",
      text: "A snow squall pins you both under an overhang on the high ledge. Ying Xue sits close, her cloak over both your knees, humming something low and tuneless. “Ma's song. For when the wind gets in the tents.” Sniff. “Sing it with someone, means you share a fire till spring. Ranger rule.” She stops partway. “Never learned the second verse. Ma died first. Been making one up for years.” She watches the snow, not you. “Bad one. Needs a second voice.”",
      choices: [
        { label: "Learn the first verse", tone: "right", r: 2, qi: 20, affection: 4, trust: 2, msg: "You learned it badly, which she said was the ranger way, and she leaned her whole weight on you until the squall gave up." },
        { label: "“I’ll be the second voice”", tone: "demon", d: 2, qi: 22, affection: 6, msg: "She stared. Sniffed the air. “Wind’s turned,” she said, and kept your arm until the snow stopped." },
        { label: "Keep the snow off her", tone: "neutral", qi: 28, affection: 2, trust: 3, msg: "She hummed the first verse twice and her own second once, very quietly, while the squall blew past." },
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
        { label: "Count the icicles with her", tone: "right", r: 1, qi: 20, trust: 4, msg: "You counted in silence. She pronounced your total wrong in a tone very close to warmth." },
        { label: "Ask what else she toppled", tone: "demon", d: 2, qi: 22, affection: 4, msg: "“A chancellor’s hat,” she said. You were almost certain it was a joke." },
        { label: "Offer her an icicle sceptre", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "She bore it like a sceptre for twenty paces, chin high, then let it fall into the snow and never mentioned it again." },
      ],
    },
    {
      id: "lengshuang_fortune_sticks",
      minAffection: 0,
      title: "Unshaken Sticks",
      text: "Mist fills a ruined shrine on the ridge, where a cup of bamboo fortune sticks still waits on the altar. Leng Shuang regards it as she would an envoy. “Our court astrologer read Our stars each new year. At fifteen We bribed his servant to learn the reading a month early, and practised hearing it without a flicker.” She turns away. “It cost a jade bracelet a year. When We were crowned, We dismissed him.” Coldly: “He had not foreseen it.”",
      choices: [
        { label: "Leave the sticks be", tone: "right", r: 2, qi: 20, trust: 4, msg: "A queen’s nod, no more. But she walked on with her shoulder an inch nearer yours, and kept it there." },
        { label: "Shake out a false fortune", tone: "demon", d: 2, qi: 18, affection: 5, msg: "Yours promised her a tiresome man who knows too much. She called it the first accurate reading of her life." },
        { label: "Tip them into the box", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "rites", amount: 25 }, msg: "The box rattled shut and the mist thinned. She remarked that the shrine’s god looked relieved." },
      ],
    },
    {
      id: "lengshuang_old_qiu",
      minAffection: 35,
      look: "travel",
      title: "Old Dou’s Chestnuts",
      text: "Dusk, and the smell of roasting chestnuts drifts up from a village below the ridge. Leng Shuang stops, and something in her face thaws a hair. “There is a kitchen beneath Our throne room. Old Dou has cooked there for fifty winters.” Her voice lowers. “She does not kneel. She hands me chestnuts too hot to hold and tells me I am too thin.” She hears the I, and lets it stand. “We go down there at night. No one knows. Now you do.”",
      choices: [
        { label: "Fetch her hot chestnuts", tone: "right", r: 2, qi: 18, affection: 4, trust: 2, msg: "She held the paper cone in her gauntlets all the way back, and ate one only when she thought you were not looking." },
        { label: "Scold her in Dou’s voice", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She stopped dead, stared, and said “That is all” in a voice that did not quite hold." },
        { label: "Ask what else Dou says", tone: "neutral", qi: 24, trust: 4, msg: "“That I will marry late and badly.” For once, she did not sound as though she minded." },
      ],
    },
    {
      id: "lengshuang_snow_for_nothing",
      minAffection: 60,
      look: "winter",
      title: "Snow for Nothing",
      text: "The last light lies gold on the ledge, and the air is still. Leng Shuang removes one gauntlet and looks at her bare palm. “The first snow I ever called, I was six. It fell on my mother's bed, and she laughed so loudly the guards came running.” A long silence. “Since the crown, every frost I have made has been a sentence or a border.” She lifts her hand, and a slow, soft snow begins to fall on you both. “This one is for nothing. I wished to know if I still could.”",
      choices: [
        { label: "Let it settle on you", tone: "right", r: 2, qi: 26, affection: 4, trust: 2, msg: "It fell on the two of you alone until the sun was gone. She could have stopped it at any time, and did not." },
        { label: "Take her hand, ask for more", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She let you keep her hand. The flurry thickened until the ledge was white and the world was gone." },
        { label: "Study a single flake", tone: "neutral", qi: 30, trust: 3, skillXp: { skill: "meditation", amount: 30 }, msg: "Every flake was a six-pointed crown. She admitted she had made them so without meaning to." },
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
        { label: "Ask her to show the cut", tone: "right", r: 1, qi: 20, trust: 3, skillXp: { skill: "might", amount: 30 }, msg: "She showed you slow, then fast, and laughed like a struck bell when your needle came down in one piece." },
        { label: "Split one before she can", tone: "demon", d: 2, qi: 24, affection: 5, msg: "She stared at the two halves, grinned like a wolf, and booked a rematch for breakfast." },
        { label: "Ask after Drillmaster Gong", tone: "neutral", qi: 18, affection: 2, trust: 2, msg: "He sells terrible pickles in the Wastes now, she said, and she buys a jar every year anyway." },
      ],
    },
    {
      id: "duguxue_river_won",
      minAffection: 0,
      title: "The River Won",
      text: "Rain has swollen the stream across the trail, and the only crossing is a slick log. Dugu Xue eyes it like an opponent. “Can't swim. Tomb had no water. Clan had less.” She steps up anyway. “Sixteen, a boy in the Wastes said I couldn't cross a river. I stood on the bank half a day cutting at it.” A bark of laughter. “River won. Only fight I ever lost to something that didn't fight back.”",
      choices: [
        { label: "Lend her your shoulder", tone: "right", r: 2, qi: 18, trust: 4, msg: "She refused it, grabbed it at the middle, and swore afterwards that you were the one who stumbled." },
        { label: "Offer swimming lessons, grinning", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She swore by the Tomb you would regret it, and named the day of the first lesson before the far bank." },
        { label: "Fell a pine for a bridge", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "logging", amount: 30 }, msg: "The pine came down clean across the water, and she marched it like a parade ground, grinning." },
      ],
    },
    {
      id: "duguxue_red_sand",
      minAffection: 35,
      look: "travel",
      title: "Bowls at Red Sand",
      text: "Smoke rises from a village below the ridge, and Dugu Xue stops to watch a woman pulling noodles in a doorway. “At fourteen I ran from the clan. Three months washing bowls at an inn in Red Sand. Broke more bowls than I've broken swords.” She laughs. “Innkeeper's wife taught me noodles. Then bandits came, and I used her kitchen knife, and she looked at me like I was the Tomb.” A shrug. “Went home next morning. Never told anyone. Not even Yan Ming.”",
      choices: [
        { label: "“She owed you a life”", tone: "right", r: 2, qi: 22, trust: 5, msg: "She went quiet for half a li. Then, gruffly: she still remembered how to pull noodles, if anyone was asking." },
        { label: "Ask if she’d do it again", tone: "demon", d: 2, qi: 24, affection: 4, msg: "“Same knife. Same bandits. Faster.” She barked a laugh, and walked lighter for having been asked." },
        { label: "Buy two bowls of noodles", tone: "neutral", qi: 20, affection: 3, trust: 2, skillXp: { skill: "cooking", amount: 25 }, msg: "She criticised the pull of every strand, ate both bowls, and sent you back down for a third." },
      ],
    },
    {
      id: "duguxue_dimmest_star",
      minAffection: 60,
      title: "The Dimmest Star",
      text: "Dusk on the high ledge, and the first stars come out over the Wastes' side of the sky. Dugu Xue points at a faint one, nearly lost. “My brother's. We had a game on the clan wall, before the Tomb. A star each, every night. He always took the dimmest. Said nobody would fight him for it.” She laughs, short. “Nineteen years I've kept it for him. Thought I'd stop looking. Haven't.” She nudges you. “Pick yours, Sovereign. Pick a bright one.”",
      choices: [
        { label: "Pick the star beside his", tone: "right", r: 3, qi: 26, trust: 5, msg: "She looked at the two faint stars side by side, and said gruffly that he’d have liked the company." },
        { label: "Claim the brightest, and her", tone: "demon", d: 2, qi: 24, affection: 6, msg: "“Sloppy guard,” she laughed, and leaned into your side and stayed there until the sky filled up." },
        { label: "Count stars until dark", tone: "neutral", qi: 32, affection: 3, trust: 2, msg: "You lost count at two hundred. She didn’t, claimed the victory, and stayed sitting anyway." },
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
        { label: "Dig at the roots with her", tone: "right", r: 1, qi: 20, trust: 3, skillXp: { skill: "mining", amount: 30 }, msg: "You came up sooty to the elbows holding a rod of sky glass, and she declared it a fine first find." },
        { label: "“You’ve the worse temper now”", tone: "demon", d: 2, qi: 18, affection: 5, msg: "Her laugh startled a crane off the ridge, and she threatened to temper you next." },
        { label: "Ask what it’s good for", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "She explained flux and folding for a whole li, happily, and you understood about a third." },
      ],
    },
    {
      id: "yanming_carp_heads",
      minAffection: 0,
      title: "Carp-Head Soup",
      text: "By a stream below the trail, a mortal boy is pulling out carp by the dozen. Yan Ming wrinkles her nose. “Can't stand fish. Not since I was ten. Bet the fishmonger's girl in Furnace Town I could out-hammer her. Lost.” Her big laugh rolls down the slope. “Price was a bowl of carp-head soup, eyes and all. She's a smith now, a good one. I taught her.” A shudder. “Still sends me dried carp every New Year, the wretch.”",
      choices: [
        { label: "Buy the catch and free it", tone: "right", r: 2, qi: 18, trust: 4, msg: "The boy ran off rich and puzzled, and Yan Ming thanked you for sparing her a fishy supper." },
        { label: "Promise her carp-head soup", tone: "demon", d: 2, qi: 20, affection: 5, msg: "She brandished her hammer at you, roared with laughter, and made you swear there would be ale with it." },
        { label: "Fish beside the boy", tone: "neutral", qi: 22, affection: 2, trust: 2, skillXp: { skill: "fishing", amount: 30 }, msg: "You caught two small carp and gave both away, and Yan Ming cheered each like a finished blade." },
      ],
    },
    {
      id: "yanming_quick_not_brave",
      minAffection: 35,
      title: "Quick, Not Brave",
      text: "Rain drums on the pine you shelter under, and Yan Ming holds her hands to the little fire. Across her right palm runs a shiny scar the width of a ladle. “I tell people it's from a bet.” She turns the hand over. “Twelve. A crucible tipped toward Da's apprentice, Little Dou. I grabbed it.” She grins, but it's a small one. “Everyone said brave. I wasn't. I was quick. Brave is what they call you when they didn't see you shake after.”",
      choices: [
        { label: "“Quick and shaking is brave”", tone: "right", r: 2, qi: 20, trust: 5, msg: "She went quiet, which she seldom did, then bumped your shoulder hard enough to hurt." },
        { label: "Take her scarred hand", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She grumbled that you would grade her calluses next, and did not take the hand back until the rain stopped." },
        { label: "Ask after Little Dou", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "Little Dou kept every finger, she said, became a farrier, and still sends her a horseshoe each spring." },
      ],
    },
    {
      id: "yanming_wish_nail",
      minAffection: 60,
      look: "festival",
      title: "A Wish in a Nail",
      text: "Lanterns bob at a village festival far below, and drums carry up to the ledge. Yan Ming fishes an iron nail from her apron. “Furnace Town's First Pour. Every smith hammers a wish into a nail and drives it into the old gate.” She taps it with her little hammer, carefully. “At sixteen I wished for a forge of my own. Got it.” She closes her fist over the new nail. “This one I'm not telling.” A sideways look, unusually shy. “Bit of it's come true already.”",
      choices: [
        { label: "Drive the nail in together", tone: "right", r: 2, qi: 26, affection: 4, trust: 2, msg: "It rang true into the old pine. She said, low, that it was the cleanest note she had ever heard." },
        { label: "Guess the wish, correctly", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She went red to the ears, called you a cheat, and said your name instead of “Sovereign” all night." },
        { label: "Hammer a wish of your own", tone: "neutral", qi: 30, trust: 3, skillXp: { skill: "forging", amount: 30 }, msg: "She turned your nail over with a smith’s squint, called it passable, and drove the two in side by side, ringing." },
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
        { label: "Learn the marching beat", tone: "right", r: 1, qi: 20, trust: 3, msg: "She beat it out on your shoulder, then a stump, then your shoulder again, and by the next bend your feet had it." },
        { label: "Tap out the charge", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She was up and reaching for a sabre before she knew it, then roared with laughter and called you a dirty cheat." },
        { label: "Tally her supply list", tone: "neutral", qi: 18, affection: 2, trust: 2, stones: 25, msg: "You tallied her rice and arrows in an hour. She paid in spirit stones and called it war tribute." },
      ],
    },
    {
      id: "fengling_yak_queen",
      minAffection: 0,
      look: "winter",
      title: "Yak Queen",
      text: "Snow starts on the ridge, thin and sideways, and Feng Ling swears at it in three camp dialects. “Frostveil weather. It follows me.” She hunches into her cloak. “Nineteen, my first winter march on the border. Wind took my tent the first night. Took my captain's the second. Third night I gutted a dead yak and slept inside it.” A belly laugh. “Warmest night of the campaign. The men called me Yak Queen till spring. Two still do. Quietly.”",
      choices: [
        { label: "Give her your cloak", tone: "right", r: 2, qi: 18, affection: 3, trust: 3, msg: "“I’m no delicate thing,” she grumbled, burrowing into the cloak, and did not give it back until the snow stopped." },
        { label: "Salute the Yak Queen", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She tackled you into a drift, howling with laughter, and won the wrestle by cheating outrageously." },
        { label: "Shelter behind a lee rock", tone: "neutral", qi: 24, trust: 4, msg: "Behind the rock she drew the old border march in the snow, and you learned more than you expected." },
      ],
    },
    {
      id: "fengling_sand_letters",
      minAffection: 35,
      title: "Letters in the Sand",
      text: "Where the stream slows over a sand bar, Feng Ling squats with a stick, draws a character, scowls, and scrubs it out. “Don't laugh. I practise. Every night, a tray of sand.” She tries again. “My scribes write my orders. But the letters to Frostveil I write myself. First one took four nights and a jug of wine.” She stabs the stick in. “You don't send a queen a scribe's hand. Even to call her a frozen fish.”",
      choices: [
        { label: "Guide her hand through it", tone: "right", r: 2, qi: 20, trust: 5, skillXp: { skill: "scribing", amount: 30 }, msg: "On the third try the stroke came out straight, and she glared at it as if it had just surrendered to her." },
        { label: "Ask for her last insult", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She recited it word for word. You laughed so hard she had to grab your belt to keep you out of the stream." },
        { label: "Praise her brush’s strength", tone: "neutral", qi: 18, affection: 3, trust: 2, msg: "“Strength’s what counts,” she agreed, and stabbed out three more characters with real violence." },
      ],
    },
    {
      id: "fengling_a_door",
      minAffection: 60,
      title: "A Door That Locks",
      text: "Summer evening, and from the ledge you can see a farmstead far below: one roof, a dog, washing on a line. Feng Ling watches it until the dog stops barking. “Ma used to point at houses like that from the baggage carts. Said one day we'd have a door that locked from the inside.” Her thumb works at a callus. “She never got one. I've taken twelve banners since, and I still sleep in a tent.” Quietly: “I'd like a door, pretty one. One door. Somewhere you know the way to.”",
      choices: [
        { label: "Promise her the only key", tone: "right", r: 2, qi: 26, affection: 4, trust: 3, msg: "She looked at you hard, the way she sizes up a recruit, then let out a belly laugh loud enough to cover how pleased she was. It did not cover it." },
        { label: "“I’ll never knock”", tone: "demon", d: 2, qi: 24, affection: 6, msg: "“A besieger,” she grinned. “Nothing less for a war-queen.” She held your arm all the way down." },
        { label: "Ask what her Ma would plant", tone: "neutral", qi: 30, trust: 4, skillXp: { skill: "farming", amount: 25 }, msg: "“Chillies. She burned everything,” Feng Ling said, and argued garden beds with you all the way home." },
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
        { label: "Leave an egg on the plinth", tone: "right", r: 2, qi: 18, affection: 2, trust: 3, msg: "She laughed, then went quiet, and stroked the stone fox’s nose once more before you walked on." },
        { label: "Kneel and pray for rain", tone: "demon", d: 2, qi: 22, affection: 5, msg: "A cloud the size of a hat gathered over your head and rained on you alone. “Divine favour, darling,” she purred." },
        { label: "Clear the moss from its ear", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "rites", amount: 25 }, msg: "Under the moss the carver had given the fox only one tail. Mei Ying pretended not to notice." },
      ],
    },
    {
      id: "meiying_washerwoman",
      minAffection: 0,
      title: "The Washerwoman's Face",
      text: "Mist lies thick on the stream, where flat stones are worn smooth by mortal washing. Mei Ying perches on one and laughs. “My first human face was a washerwoman's, at a stream like this. I was a very young fox, eighty or so. I wore her to steal a steamed bun.” She sighs happily. “Her husband kissed my cheek and asked why I was home early. I bit him.” A flourish of her sleeve. “Nine hundred years, darling, and I still feel that was fair.”",
      choices: [
        { label: "Ask after the washerwoman", tone: "right", r: 1, qi: 18, trust: 4, msg: "Mei Ying admitted she left a stolen silver hairpin on that stone every spring until the woman died." },
        { label: "“I’d know you in any face”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“You always do,” she pouted, and pressed close in the mist, as though daring you to prove it twice." },
        { label: "Skip a stone across", tone: "neutral", qi: 20, affection: 2, trust: 2, msg: "Yours skipped seven times; hers skipped nine, and you were fairly sure four were illusions." },
      ],
    },
    {
      id: "meiying_mothers_ears",
      minAffection: 35,
      look: "travel",
      title: "Her Mother's Ears",
      text: "A still pool lies in a fold of the ridge, clear as a mirror. Mei Ying kneels and lets her illusions slip, and a russet fox face looks back from the water. “I come to water to remember her,” she says, plain for once. “My mother. I can wear any face in the Nine Provinces, and I cannot hold hers. So I look at mine. I have her ears.” A breath, and the flourish returns. “Tell anyone, little villain, and I'll wear your face to court.”",
      choices: [
        { label: "Kneel and look with her", tone: "right", r: 2, qi: 22, trust: 5, msg: "You knelt in silence beside her. The fox face stayed in the water longer than she had ever let it." },
        { label: "Dare her to wear your face", tone: "demon", d: 2, qi: 20, affection: 5, msg: "Your own face grinned back at you for twenty paces, swaggering exactly as you do. She dropped it in a huff: it suited her far too well." },
        { label: "“She had lovely ears”", tone: "neutral", qi: 20, affection: 3, trust: 2, msg: "A small wet laugh, and she flicked water at you before her eight false tails came back." },
      ],
    },
    {
      id: "meiying_honest_tracks",
      minAffection: 60,
      look: "winter",
      title: "Honest Tracks",
      text: "Snow on the high pass, untouched. Mei Ying steps carefully, setting each foot inside her last print. “My mother's lesson. Step in your own tracks and the hunters count one fox where there are nine.” She looks back at the single neat line behind her. “Nine hundred years, darling, and I have never once left an honest trail.” Then she steps out beside your prints, plainly, and in the snow behind her lies, for the first time, the brush of one real tail. “There. Don't tell anyone.”",
      choices: [
        { label: "Walk beside her trail", tone: "right", r: 2, qi: 26, affection: 2, trust: 4, msg: "Two honest trails ran side by side down the pass. She glanced back at them more than once, as if they might vanish." },
        { label: "Step in her prints", tone: "demon", d: 2, qi: 24, affection: 6, msg: "She laughed, low, and called it the most possessive thing anyone had done in nine centuries." },
        { label: "Let the snow cover them", tone: "neutral", qi: 30, affection: 3, trust: 2, msg: "Fresh snow filled the prints by the next bend. She said she liked knowing they had been there." },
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
        { label: "Try to name the paper", tone: "right", r: 1, qi: 18, trust: 4, msg: "Bamboo, you guessed. Wrongly. She told you so with the gravest, gentlest courtesy, and let you guess again." },
        { label: "“That’s a ghost who likes me”", tone: "demon", d: 2, qi: 20, affection: 5, msg: "The lantern flared silver. She said nothing at all, and walked a little closer under the rain." },
        { label: "Shelter the lantern", tone: "neutral", qi: 22, affection: 2, trust: 2, msg: "She thanked you in the old courtly way and noted, kindly, that a ghost’s lantern does not mind rain. You kept your sleeve there anyway." },
      ],
    },
    {
      id: "shuyao_eleven_freckles",
      minAffection: 0,
      look: "summer",
      title: "Eleven Freckles",
      text: "Noon on the open ridge, and Shu Yao goes from pine shadow to pine shadow like a girl crossing stepping stones. “The sun thins this one,” she explains, from under a branch. “It was not always so. In life she dried lantern paper on the workshop roof all summer.” A pause. “She had eleven freckles. Mother counted them each autumn and despaired for her marriage.” Another pause. “Mother was correct about the marriage. Not, this one maintains, because of the freckles.”",
      choices: [
        { label: "Shade her from the sun", tone: "right", r: 2, qi: 18, affection: 2, trust: 4, msg: "She stepped from your shadow to the next pine’s as if crossing a bridge, and bowed to you there, very properly." },
        { label: "Ask where the freckles were", tone: "demon", d: 2, qi: 20, affection: 5, msg: "One by one she touched eleven places on her cheek, and dared you with her eyes to count them." },
        { label: "Wait out noon in shade", tone: "neutral", qi: 26, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "You sat until the shadows grew long, and she told you the names of three ghosts who were fond of noon." },
      ],
    },
    {
      id: "shuyao_carp_lantern",
      minAffection: 35,
      look: "festival",
      title: "The Carp Lantern",
      text: "Below the ridge a village floats lanterns down its river, a slow line of small fires. Shu Yao watches without blinking. “At sixteen this one made a carp lantern for the festival. Red scales, each one cut by hand. It won the magistrate's silver bell.” She touches her sleeve, and a tiny bell sounds, clear and thin. “She has told no one she kept it. It is vanity. Four hundred years of vanity.” A whisper: “She was very proud of that carp.”",
      choices: [
        { label: "Ask for a carp lantern", tone: "right", r: 2, qi: 20, affection: 3, trust: 3, msg: "The scales would take a month, she said gravely, and began counting them on her fingers there and then." },
        { label: "Steal the bell, playfully", tone: "demon", d: 2, qi: 22, affection: 5, msg: "She went perfectly still, laughed without a sound, and stole it back from your sleeve at the next bend." },
        { label: "“Pride in good work isn’t vanity”", tone: "neutral", qi: 24, trust: 4, msg: "She considered this for half a li, then allowed that perhaps it was a little of both." },
      ],
    },
    {
      id: "shuyao_plum_at_noon",
      minAffection: 60,
      title: "Plum at Noon",
      text: "Snow on the ridge, and a wild plum blooms against it, every branch heavy. In the dusk Shu Yao drifts close to it, almost touching. “In moonlight they are grey,” she says. “Four hundred winters, this one has only seen them grey.” She turns to you, very formal, very quiet. “If it please you, tell her what colour they are at noon. Slowly. She would like to keep it.” Her cool fingers find your wrist. “She will not ask anyone else.”",
      choices: [
        { label: "Tell her, petal by petal", tone: "right", r: 2, qi: 26, affection: 2, trust: 4, msg: "She listened with her eyes closed, then said the colour back to you, word for word." },
        { label: "Vow to show her noon", tone: "demon", d: 2, qi: 24, affection: 6, msg: "Her soul-lantern flared silver in the dusk. “She will hold you to it,” she whispered." },
        { label: "Break her a flowering branch", tone: "neutral", qi: 30, affection: 3, trust: 2, skillXp: { skill: "foraging", amount: 25 }, msg: "She carried it home in both hands, and it stood on her lantern shelf until spring." },
      ],
    },
  ],
};
