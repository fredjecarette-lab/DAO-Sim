import type { WalkTidbit } from "./types";

export const TIDBITS: Record<string, WalkTidbit[]> = {
  yanfeiyan: [
    {
      id: "yanfeiyan_millet_rows",
      minAffection: 0,
      look: "summer",
      title: "Millet Rows Below",
      text: "On a sun-warm ledge above a mortal village, Yan Feiyan stops to count the millet terraces below, lips moving. “Forty-one rows on that slope. Thin seed on the fifth.” He shrugs at your look. “Grew up behind a plough in the north. My father made me count rows before I could count coins. Said a field never lies to you, only the tax man does.” He squints. “Drought took ours the year I turned fifteen. So I joined the legion. They promised rice.” A dry laugh. “Mostly.”",
      choices: [
        { label: "Warn the headman about row five", tone: "right", r: 2, qi: 20, trust: 4, msg: "The headman found a blocked channel under row five, and Yan Feiyan watched the water run free like a man watching a wall hold." },
        { label: "“The legion still owes you rice”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "He laughed until he coughed. “Then I’ll collect it from Heaven, My Lord. With interest.”" },
        { label: "Count the rows and check him", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "farming", amount: 30 }, msg: "You made it forty-two. He recounted twice, conceded, and looked oddly proud of you." },
      ],
    },
    {
      id: "yanfeiyan_mess_call",
      minAffection: 0,
      look: "winter",
      title: "The Mess Call",
      text: "First snow on the trail. Yan Feiyan whistles three falling notes without seeming to notice. “Mess call,” he says when you ask. “Iron Legion's. Cook's boy, Fatty Gou, played it on a tin pipe. Couldn't hold a spear, could hold a tune.” He whistles it again, softer. “Walked out with the eight hundred. Sells noodles in the Qingyun Border Market now.” A hoarse chuckle. “Tried the call in the Spirit Kitchen last week, My Lord. Half the sect came running. Your cook was not pleased.”",
      choices: [
        { label: "“Let’s eat at Fatty Gou’s stall”", tone: "right", r: 2, qi: 18, trust: 4, msg: "He brightened at once and began planning the order like a siege." },
        { label: "Whistle it for the whole ridge", tone: "demon", d: 2, qi: 24, affection: 5, msg: "Two veterans on patrol rounded the bend at a trot, spoons out, and he nearly fell over laughing." },
        { label: "Learn the call note by note", tone: "neutral", qi: 20, affection: 3, trust: 2, stones: 20, msg: "Strict as a drillmaster, he made you repeat it until the fourth try earned a grunt: “Passable.”" },
      ],
    },
    {
      id: "yanfeiyan_bent_spoon",
      minAffection: 35,
      look: "travel",
      title: "The Spoon in His Boot",
      text: "At a stream crossing Yan Feiyan pulls off a boot to shake out a pebble, and a bent iron spoon falls out with it. He picks it up quickly. “Sergeant Qiao's. Taught me to march, to cook for forty, to ladle the sick their share first.” He turns it over. “Grey Ford took him on the sixtieth day. I've eaten with this every day since.” A pause. “At the Iron Gate I did the opposite of what he taught me. Sick last. Kept the spoon anyway.”",
      choices: [
        { label: "“You kept eight hundred alive”", tone: "right", r: 2, qi: 22, trust: 5, msg: "He turned the spoon over twice, then slid it back into his boot more gently." },
        { label: "“Ministers chose who starved. Not you”", tone: "demon", d: 2, qi: 24, affection: 4, trust: 2, msg: "His jaw set like iron. “I’ll remember that,” he said, “the next time I see a minister’s seal.”" },
        { label: "Rinse the spoon in the stream", tone: "neutral", qi: 18, affection: 4, skillXp: { skill: "cooking", amount: 25 }, msg: "He dried it on his sleeve, and that night he stirred the campfire pot with it." },
      ],
    },
    {
      id: "yanfeiyan_tired_enough",
      minAffection: 60,
      title: "Come Home When Tired",
      text: "The sun goes down red over the ridge, and Yan Feiyan sits on a ledge with his helmet in his lap. “Mother wrote once a year, while she could. Same last line every time: ‘Come home when you're tired.’” He turns the helmet. “Never was. Not tired enough.” Then, quieter: “When the legion's grey and fed and doesn't need me, I want a field below the Gate, My Lord. Eight hundred rows. Harvest to whoever's hungry.” He clears his throat hard. “Noted. Carry on.”",
      choices: [
        { label: "Promise him the field and plough", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "His hand closed on your forearm like a vice. He opened his mouth for a “Noted” and nothing came out at all." },
        { label: "“Right after we conquer Heaven”", tone: "demon", d: 2, qi: 26, affection: 5, msg: "A gap-toothed grin. “Then the legion had better start marching on the sky, My Lord.”" },
        { label: "“What grows in the extra row?”", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "farming", amount: 35 }, msg: "He thought about it the length of the ridge. “Beans. For the cook’s kid.” Then he laughed at himself all the way down." },
      ],
    },
  ],

  tieshan: [
    {
      id: "tieshan_hollow_pine",
      minAffection: 0,
      title: "The Hollow Pine",
      text: "Halfway up the trail Tie Shan stops at a tall pine, knocks twice on the trunk and listens. He frowns. “Hollow.” He knocks again to be sure. “My father was a mason in a river town. Set ten thousand stones and knocked twice on every one. One for the stone, one for the man who'll stand behind it.” He pats the pine almost kindly. “This one comes down on somebody in the first big wind. Pity. Looks honest.”",
      choices: [
        { label: "Fell it before it falls", tone: "right", r: 2, qi: 18, trust: 4, skillXp: { skill: "logging", amount: 30 }, msg: "It came down clean across the slope. He knocked twice on the stump, satisfied, and had it split for the gate’s woodpile by dark." },
        { label: "Knock twice on his shield", tone: "demon", d: 2, qi: 22, affection: 5, msg: "“Hollow,” you announced. A long deadpan look, then one short laugh like a door slamming." },
        { label: "“And the stones that rang false?”", tone: "neutral", qi: 20, affection: 2, trust: 3, msg: "“Garden walls,” he said, “where nobody has to stand behind them.” You walked on smiling." },
      ],
    },
    {
      id: "tieshan_trout_tickling",
      minAffection: 0,
      look: "summer",
      title: "A Slow Hand",
      text: "At a cold summer stream Tie Shan rolls up his sleeves and lies flat on a rock, one huge hand in the water. He lies there as still as the rock. “River boys learn this before they learn to swim,” he murmurs. “Slow hand. Tickle the belly. Trout thinks it's weed.” A flick, and a fat trout lands on the bank. He looks deeply satisfied. “Mother fed six of us on what I brought home. Best thing I was ever good at.” He reaches back in. “Two more. You look thin, Sect Master.”",
      choices: [
        { label: "Cook the trout his way", tone: "right", r: 2, qi: 20, trust: 4, skillXp: { skill: "cooking", amount: 30 }, msg: "Ash and wild sage for salt, a flat stone for a pan, and he would not eat until you had finished every bite of the biggest." },
        { label: "Snatch his trout and run", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He came after you like a landslide, two bends downstream, laughing, then ruled the trout a fair spoil of war." },
        { label: "Try the slow hand yourself", tone: "neutral", qi: 18, trust: 3, skillXp: { skill: "fishing", amount: 30 }, msg: "Your first trout escaped and your second did not, and he nodded once, as if you had passed inspection." },
      ],
    },
    {
      id: "tieshan_lullaby",
      minAffection: 35,
      title: "The Only Song",
      text: "Mist fills the ridge so thick you hear Tie Shan before you see him: a low, tuneless voice singing a river-town lullaby. He is crouched on a ledge with a lost goat kid tucked inside his cloak. He stops when he sees you. Then, deadpan: “Mother sang it to six of us. Only song I know. Works on goats, children and new recruits.” He tucks the kid closer. “Feiyan doesn't know. Twenty years. Keep it that way, Sect Master.”",
      choices: [
        { label: "Swear silence; carry the kid", tone: "right", r: 2, qi: 20, trust: 5, msg: "The kid slept in your arms all the way down while he hummed the rest under his breath, and at the bottom he knocked twice on your shoulder." },
        { label: "Threaten to tell Yan Feiyan", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He stared, then offered a whole pot of stew for your silence. You took it." },
        { label: "“Is there a second verse?”", tone: "neutral", qi: 22, affection: 3, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "He sang it, badly and gravely, and the goat kid was asleep before the end." },
      ],
    },
    {
      id: "tieshan_salt_for_the_wall",
      minAffection: 60,
      look: "winter",
      title: "Salt for the Wall",
      text: "Snow lies on a ruined watchtower along the ridge. Tie Shan knocks twice on its one standing wall, then takes a pinch of salt from his pouch and lays it on the top stone. “Grey Ford custom. Salt for the ones who held it.” He is quiet a while. “Boy called Peng lied about his age to join my shield line. Fourteen. I knew. Let him stay, because he could cook.” He brushes the snow off the salt. “Every wall I've held since, I hold for him.”",
      choices: [
        { label: "Lay your salt beside his", tone: "right", r: 3, qi: 24, trust: 5, msg: "Two pinches of salt on the cold stone. He knocked twice on your shoulder, and left his hand there a breath longer than usual." },
        { label: "“Heaven pays for every starved wall”", tone: "demon", d: 3, qi: 26, affection: 5, msg: "He said nothing. He set his shield higher on his back and walked the rest of the ridge like a man marching to war." },
        { label: "“What did Peng cook?”", tone: "neutral", qi: 22, affection: 4, trust: 2, skillXp: { skill: "cooking", amount: 35 }, msg: "Turnip dumplings with far too much pepper, he said, and that night he cooked you a pot of them." },
      ],
    },
  ],

  yanluo: [
    {
      id: "yanluo_honest_stones",
      minAffection: 0,
      title: "Stones From the Stream",
      text: "At a clear stream Yan Luo crouches and sorts pebbles with the care of a clerk sorting files. He holds one to the light, rubs it with a wet thumb and pockets it. “A good whetstone tells you the truth about a blade.” He tests another and drops it. “Liar.” You ask how many he owns. “Forty-three. One from every province I crossed in my century on the roads. The best came from a ditch outside a pig farm.” A dry pause. “Truth is rarely found in palaces.”",
      choices: [
        { label: "Find him one honest stone", tone: "right", r: 2, qi: 20, trust: 4, skillXp: { skill: "forging", amount: 30 }, msg: "After a long inspection he accepted it, and entered its source in his ledger with your name beside it." },
        { label: "Hand him your blade to judge", tone: "demon", d: 2, qi: 24, affection: 4, trust: 2, msg: "Three strokes, and he pronounced your edge guilty of vanity, then honed it better than any smith had." },
        { label: "“Which stone lies the most?”", tone: "neutral", qi: 18, affection: 3, msg: "“Palace jade. Polished to flatter.” Then he skipped a liar across the stream, seven bounces, with unexpected skill." },
      ],
    },
    {
      id: "yanluo_sugared_haws",
      minAffection: 0,
      look: "festival",
      title: "Two Hundred and Six",
      text: "Lanterns are going up in the village below for a harvest festival, and the smell of hot sugar drifts all the way to the ridge. Yan Luo's nose wrinkles. “Sugared haws.” He walks on, a little faster. “The magistrate I served gave his headsman one after every sentence. To sweeten the work, he said.” A long, dry pause. “I ate two hundred and six. I have not been able to look at a hawthorn since. Procedure has its costs, Sect Master.”",
      choices: [
        { label: "Fetch him something savoury", tone: "right", r: 2, qi: 20, affection: 4, msg: "You came back with salted pancakes. He ate two with grave approval and noted the stall’s name." },
        { label: "Eat a haw, slowly, beside him", tone: "demon", d: 2, qi: 22, affection: 5, msg: "He watched as a judge hears a confession, then gave one low laugh that sent a passing farmer hurrying on his way." },
        { label: "“You counted every one?”", tone: "neutral", qi: 18, trust: 4, skillXp: { skill: "scribing", amount: 30 }, msg: "“I kept a ledger,” he said, as if it were obvious, then admitted the habit had begun with the haws." },
      ],
    },
    {
      id: "yanluo_badge_in_the_river",
      minAffection: 35,
      look: "travel",
      title: "The Badge Over the Sty",
      text: "Rain catches you on the ridge, and you shelter under a ruined shrine's eaves while Yan Luo watches the runoff pour down the slope. “I threw my badge into a river once. The Lanshui, in the south.” He says it plainly, as he says everything. “I went back a century later. The river had moved. A farmer had ploughed up the badge and nailed it over his pigsty.” Something close to a smile. “Best use it was ever put to. I left it there, and paid him for the privilege.”",
      choices: [
        { label: "“What did you feel, seeing it?”", tone: "right", r: 2, qi: 20, trust: 5, msg: "“Relief,” he said after a long while, “that it finally guarded something innocent.” The rain eased soon after." },
        { label: "“I’ll move the pigsty to Cloudpeak”", tone: "demon", d: 2, qi: 24, affection: 5, msg: "That rare, unnerving laugh. Then he ruled that the pigs had earned their peace and quiet." },
        { label: "“The pigs have the better magistrate”", tone: "neutral", qi: 22, affection: 3, trust: 2, stones: 25, msg: "“Fewer appeals,” he agreed gravely. You sat out the rain passing sentence on every goose and ox in sight." },
      ],
    },
    {
      id: "yanluo_name_on_the_tang",
      minAffection: 60,
      title: "The Name on the Tang",
      text: "At sunset on a high ledge Yan Luo unwraps the red blade and, unusually, takes the hilt apart. Scratched into the tang is a name: Yan Shou. “My father. Headsman of the province before me.” He turns the steel to the light. “He never judged once. ‘The law decides; we finish the sentence.’ He died certain he had never killed an innocent man.” A pause. “I had read his cases by then. I let him believe it. Three centuries, and I still cannot rule whether that was mercy or cowardice.”",
      choices: [
        { label: "Rule it mercy, and say why", tone: "right", r: 3, qi: 24, trust: 5, msg: "He heard your reasons without interrupting, then fitted the hilt back together with unusual care." },
        { label: "“Cowardice. And you’ve outgrown it”", tone: "demon", d: 2, qi: 26, affection: 3, trust: 3, msg: "He bowed his head as to a fair sentence. “You are right to be harsh,” was all he said." },
        { label: "“Leave the case open a while”", tone: "neutral", qi: 22, affection: 4, skillXp: { skill: "scribing", amount: 30 }, msg: "He wrote ‘verdict reserved’ in the margin of his ledger, and seemed at peace with not knowing." },
      ],
    },
  ],

  lingxiao: [
    {
      id: "lingxiao_braided_mane",
      minAffection: 0,
      look: "travel",
      title: "The Marshal's Knot",
      text: "On the trail you overtake a mortal carter whose old pony has stopped dead and won't budge. Ling Xiao studies it, then begins braiding its mane in quick, neat knots. The pony sighs and leans into him. “My brother taught me to ride. Badly,” he says, not looking up. “The stablemaster taught me to braid, so the horses would forgive us. We had a cloud-horse called Old Cinder who bit everyone but me.” He ties the last knot. “Braiding calms them. It calmed me, mostly.”",
      choices: [
        { label: "Shoulder half the carter’s load", tone: "right", r: 2, qi: 18, trust: 4, skillXp: { skill: "might", amount: 25 }, msg: "The pony plodded on under the lighter load, braids swinging, and the carter blessed you both without ever learning who you were." },
        { label: "“Did Cinder ever bite your brother?”", tone: "demon", d: 1, qi: 22, affection: 5, msg: "“Twice.” The corner of his mouth moved: the most satisfied smile the Marshal had worn in a century." },
        { label: "Learn the marshal’s knot", tone: "neutral", qi: 20, affection: 3, trust: 2, msg: "He taught it knot by knot and inspected your third attempt like a formation on parade. “Acceptable. The pony agrees.”" },
      ],
    },
    {
      id: "lingxiao_in_your_prints",
      minAffection: 0,
      look: "winter",
      title: "In Your Footprints",
      text: "Fresh snow on the ridge path, and after a while you notice Ling Xiao is stepping exactly in your footprints. He notices you noticing. “Cloud Legion winter march. The whole column treads in the leader's prints, so an enemy scout counts one man.” A pause. “I did it behind my father at nine, on a hunt. He never looked back once to see if I kept up.” He steps neatly into your next print. “You've looked back four times, Sect Master. Very poor marching discipline.”",
      choices: [
        { label: "Shorten your stride for him", tone: "right", r: 2, qi: 20, affection: 4, msg: "He noticed at once. Not a word; only print for print in the snow behind you, all the way to the summit." },
        { label: "Leave him a long leap", tone: "demon", d: 2, qi: 22, affection: 3, trust: 2, msg: "He cleared it without breaking stride, landed dead in your print, and noted that you would make a very poor quartermaster." },
        { label: "Look back a fifth time", tone: "neutral", qi: 18, affection: 2, trust: 3, msg: "“Five,” he reported gravely. The wind took the rest, but not before you saw the smile." },
      ],
    },
    {
      id: "lingxiao_weather_poems",
      minAffection: 35,
      title: "A Poem About Mist",
      text: "By a waterfall on the north face you find Ling Xiao writing on a slip of bamboo, and he puts it away with the speed of a man sheathing a blade. A pause. Then, stiffly: “Poetry. One poem a campaign, since my first command. Some three hundred of them.” He takes it out again. “They are all about weather. Field commanders think about weather.” He holds it out like a report. “This one concerns mist. It is not good. I would value an honest assessment.”",
      choices: [
        { label: "Praise its one true line", tone: "right", r: 2, qi: 20, trust: 5, skillXp: { skill: "scribing", amount: 30 }, msg: "He received your praise like a citation, at attention, then marched back to the waterfall to write a second verse." },
        { label: "“Read them all at the feast”", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He came to attention without meaning to. “Is that an order, Sect Master, or a threat?”" },
        { label: "“Honestly? Less mist”", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "“Understood.” He struck out two lines and looked oddly relieved to have been told straight." },
      ],
    },
    {
      id: "lingxiao_count_yourself",
      minAffection: 60,
      title: "Count Yourself Last",
      text: "Rain drums on the ridge, and you shelter under a leaning pine. Ling Xiao unbuckles his vambraces, a rare informality. “The night before I took the Legions, my mother came to the stables. She said: ‘Count your soldiers every night, Xiao. Count yourself last. But count yourself.’” He sets the vambraces down neatly. “Every night of every campaign I left myself off the roll.” He squares the vambraces on the stone, edge to edge. “Lately I've begun to count one more than I used to. A strange arithmetic, Sect Master.”",
      choices: [
        { label: "“I count you too. Every night”", tone: "right", r: 3, qi: 24, affection: 3, trust: 4, msg: "He looked at you a long moment. The vambraces stayed off for the rest of the walk, tucked under his arm like a truce." },
        { label: "“Keep counting. That’s an order”", tone: "demon", d: 2, qi: 26, affection: 5, msg: "His salute was perfect, crisp as a parade ground. For once, there was a smile behind it." },
        { label: "“What else did she tell you?”", tone: "neutral", qi: 22, affection: 4, trust: 2, skillXp: { skill: "meditation", amount: 30 }, msg: "“To wear a dry cloak,” he said gravely. You both looked at his soaked one and laughed." },
      ],
    },
  ],

  moqing: [
    {
      id: "moqing_rain_by_ear",
      minAffection: 0,
      title: "Rain by Ear",
      text: "A soft rain finds the ridge, and Mo Qing stops, head tilted, smiling under the black silk. “Listen, young master. Pine sounds like a whisper. Oak like coins. The broad leaves by the shrine like someone drumming fingers on a table.” He taps two fingers on his staff in imitation. “When I tied on the blindfold, rain became my star chart. I can tell you where every tree on this slope stands.” A pause. “Except that one. That one I walked into.”",
      choices: [
        { label: "Guide him past that tree", tone: "right", r: 2, qi: 18, trust: 4, msg: "He took your sleeve without protest and named every tree you passed for the rest of the walk." },
        { label: "“Bet you can’t name three more”", tone: "demon", d: 2, qi: 22, affection: 5, msg: "Cedar, birch, a dead larch, and a thrush in the larch. He collected your wager with unholy delight." },
        { label: "Close your eyes and listen", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 30 }, msg: "Pine, then oak. He praised your ear as if you had just read a whole constellation." },
      ],
    },
    {
      id: "moqing_fallen_stars",
      minAffection: 0,
      look: "summer",
      title: "Stars in a Jar",
      text: "Fireflies rise from the summer grass along the ridge at dusk, and Mo Qing stops as if he can feel them. “Fireflies?” You tell him yes, hundreds. He smiles. “As a boy I thought they were stars that had fallen. I caught them in a jar every night to carry them back up.” He taps a slow rhythm on his astrolabe. “My master let me try for a whole summer. Then he said the sky had plenty, and these ones had chosen to stay down here. I believed him for a century.”",
      choices: [
        { label: "Set a firefly in his hands", tone: "right", r: 2, qi: 20, affection: 4, msg: "He held it cupped and still until it flew. “The first star I have held in centuries,” he said." },
        { label: "“I’ll hang them back up myself”", tone: "demon", d: 2, qi: 22, affection: 3, trust: 2, msg: "“Heaven will complain,” he laughed, “and I would very much like to hear it.”" },
        { label: "“Was your master ever honest?”", tone: "neutral", qi: 18, trust: 4, stones: 20, msg: "“Often, but always dressed as a lie, so I would remember it.” His fingers tapped a fond rhythm." },
      ],
    },
    {
      id: "moqing_dreams_in_colour",
      minAffection: 35,
      look: "winter",
      title: "Dreams in Colour",
      text: "Snow falls on the ridge in fat, slow flakes, settling on Mo Qing's black blindfold. He doesn't brush them off. “May I tell you a secret, young master? I am not as blind as I pretend at night.” He smiles. “I dream in colour. Every night. Red lanterns, green tea, the blue of a Starfall morning.” His fingers tap a slow rhythm. “It's the only place I let myself look. Lately the dreams have a mountain in them. Very green. Rather noisy.”",
      choices: [
        { label: "Describe the snow, colour by colour", tone: "right", r: 2, qi: 20, trust: 5, msg: "He turned his face up into the flakes while you spoke. Next morning he swore the night’s dream had been entirely white." },
        { label: "“That noisy mountain is yours now”", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He laughed into his sleeve. “A prophet should never be told his own future so plainly, young master.”" },
        { label: "Brush the snow from his silk", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "He held still and let you. Under his fingers the restless tapping slowed, then stopped, like a heart at rest." },
      ],
    },
    {
      id: "moqing_facing_east",
      minAffection: 60,
      title: "Only Weather",
      text: "A ledge at dawn, the sky turning from ash to gold. Mo Qing sits facing east with his tea untouched. “My master asked to be buried facing the sunrise. ‘Nights are for the young,’ he said. ‘Let me see the morning first.’” His fingers keep time on the rim of the cup. “I was too busy reading omens to visit him for three hundred years.” A breath. “When this is over, young master, I'd like to take the blindfold off on an ordinary morning and see nothing in the sky at all. No omens. Only weather.”",
      choices: [
        { label: "“That morning, and I’ll share it”", tone: "right", r: 3, qi: 24, affection: 3, trust: 4, msg: "His hand found yours without a moment’s fumbling, as if the stars had told him long ago exactly where it would be." },
        { label: "“Heaven won’t dare send omens”", tone: "demon", d: 2, qi: 26, affection: 5, msg: "He laughed so hard the cold tea went over his knees. “My master would have adored you, young master. And feared you a little.”" },
        { label: "Brew him a fresh pot", tone: "neutral", qi: 22, affection: 3, trust: 3, skillXp: { skill: "rites", amount: 30 }, msg: "You brewed it the way his line teaches, and he lifted the first steaming cup to the rising sun, for his master." },
      ],
    },
  ],
};
