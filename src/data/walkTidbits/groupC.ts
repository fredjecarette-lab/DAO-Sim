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
        { label: "Send word to the village about the thin row", tone: "right", r: 2, qi: 20, trust: 4, msg: "The headman found a blocked channel there, and Yan Feiyan watched the water run with deep satisfaction." },
        { label: "Tell him the legion still owes him that rice", tone: "demon", d: 2, qi: 22, affection: 5, msg: "He laughed until he coughed, and swore he would collect it from Heaven, with interest." },
        { label: "Count the rows with him and check his sum", tone: "neutral", qi: 18, affection: 2, trust: 2, skillXp: { skill: "farming", amount: 30 }, msg: "You made it forty-two; he recounted twice, conceded, and looked oddly proud of you." },
      ],
    },
    {
      id: "yanfeiyan_mess_call",
      minAffection: 0,
      look: "winter",
      title: "The Mess Call",
      text: "First snow on the trail. Yan Feiyan whistles three falling notes without seeming to notice. “Mess call,” he says when you ask. “Iron Legion's. Cook's boy, Fatty Gou, played it on a tin pipe. Couldn't hold a spear, could hold a tune.” He whistles it again, softer. “Walked out with the eight hundred. Sells noodles in the Qingyun Border Market now.” A hoarse chuckle. “Tried the call in the Spirit Kitchen last week, My Lord. Half the sect came running. Your cook was not pleased.”",
      choices: [
        { label: "Promise to eat at Fatty Gou's stall together", tone: "right", r: 2, qi: 18, trust: 4, msg: "He brightened at once and began planning the order as if it were a siege." },
        { label: "Whistle it louder, so the whole ridge hears", tone: "demon", d: 2, qi: 24, affection: 5, msg: "Two patrolling veterans came round the bend at a trot, spoons out, and he nearly fell over laughing." },
        { label: "Ask him to teach you the tune properly", tone: "neutral", qi: 20, affection: 3, trust: 2, stones: 20, msg: "He taught it note by note, strict as a drillmaster, and passed you on the fourth try." },
      ],
    },
    {
      id: "yanfeiyan_bent_spoon",
      minAffection: 35,
      look: "travel",
      title: "The Spoon in His Boot",
      text: "At a stream crossing Yan Feiyan pulls off a boot to shake out a pebble, and a bent iron spoon falls out with it. He picks it up quickly. “Sergeant Qiao's. Taught me to march, to cook for forty, to ladle the sick their share first.” He turns it over. “Grey Ford took him on the sixtieth day. I've eaten with this every day since.” A pause. “At the Iron Gate I did the opposite of what he taught me. Sick last. Kept the spoon anyway.”",
      choices: [
        { label: "Tell him Qiao fed one wall; he fed eight hundred", tone: "right", r: 2, qi: 22, trust: 5, msg: "He looked at the spoon a long while, then put it back in his boot more gently." },
        { label: "Tell him the ministers chose who starved, not him", tone: "demon", d: 2, qi: 24, affection: 4, trust: 2, msg: "His jaw set hard, and he said he would remember that the next time he saw a minister's seal." },
        { label: "Wash the spoon in the stream and hand it back", tone: "neutral", qi: 18, affection: 4, skillXp: { skill: "cooking", amount: 25 }, msg: "He dried it on his sleeve and cooked with it that night over your campfire." },
      ],
    },
    {
      id: "yanfeiyan_tired_enough",
      minAffection: 60,
      title: "Come Home When Tired",
      text: "The sun goes down red over the ridge, and Yan Feiyan sits on a ledge with his helmet in his lap. “Mother wrote once a year, while she could. Same last line every time: ‘Come home when you're tired.’” He turns the helmet. “Never was. Not tired enough.” Then, quieter: “When the legion's grey and fed and doesn't need me, I want a field below the Gate, My Lord. Eight hundred rows. Harvest to whoever's hungry.” He clears his throat hard. “Noted. Carry on.”",
      choices: [
        { label: "Promise him the field, and the first plough", tone: "right", r: 3, qi: 24, affection: 4, trust: 4, msg: "He gripped your forearm hard and said nothing, which for Yan Feiyan was a long speech." },
        { label: "Tell him he'll have it once Heaven is conquered", tone: "demon", d: 2, qi: 26, affection: 5, msg: "He grinned, gap-toothed, and said the legion had better start marching on the sky, then." },
        { label: "Ask what he'd plant in the eight hundred and first", tone: "neutral", qi: 20, affection: 3, trust: 3, skillXp: { skill: "farming", amount: 35 }, msg: "“Beans, for the cook's kid,” he decided after a long think, and laughed at himself all the way down." },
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
        { label: "Fell it now, before it falls on a pilgrim", tone: "right", r: 2, qi: 18, trust: 4, skillXp: { skill: "logging", amount: 30 }, msg: "You brought it down cleanly across the slope, and he split it for the gate's woodpile before dark." },
        { label: "Knock twice on his shield and call it hollow", tone: "demon", d: 2, qi: 22, affection: 5, msg: "He gave you a long, deadpan look, then laughed one short bark, like a door slamming." },
        { label: "Ask what his father did with stones that rang false", tone: "neutral", qi: 20, affection: 2, trust: 3, msg: "“Garden walls,” he said, “where nobody has to stand behind them,” and you walked on smiling." },
      ],
    },
    {
      id: "tieshan_trout_tickling",
      minAffection: 0,
      look: "summer",
      title: "A Slow Hand",
      text: "At a cold summer stream Tie Shan rolls up his sleeves and lies flat on a rock, one huge hand in the water. He doesn't move for a long time. “River boys learn this before they learn to swim,” he murmurs. “Slow hand. Tickle the belly. Trout thinks it's weed.” A flick, and a fat trout lands on the bank. He looks deeply satisfied. “Mother fed six of us on what I brought home. Best thing I was ever good at.” He reaches back in. “Two more. You look thin, Sect Master.”",
      choices: [
        { label: "Help him cook them his way over a small fire", tone: "right", r: 2, qi: 20, trust: 4, skillXp: { skill: "cooking", amount: 30 }, msg: "He salted them with ash and sage and watched until you had eaten every bite of the biggest." },
        { label: "Snatch his trout and dare him to take it back", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He chased you two bends downstream, laughing, and declared the fish a fair spoil of war." },
        { label: "Try it yourself, with a slow hand", tone: "neutral", qi: 18, trust: 3, skillXp: { skill: "fishing", amount: 30 }, msg: "Your first trout escaped, your second did not, and he nodded once as if you had passed inspection." },
      ],
    },
    {
      id: "tieshan_lullaby",
      minAffection: 35,
      title: "The Only Song",
      text: "Mist fills the ridge so thick you hear Tie Shan before you see him: a low, tuneless voice singing a river-town lullaby. He is crouched on a ledge with a lost goat kid tucked inside his cloak. He stops when he sees you. Then, deadpan: “Mother sang it to six of us. Only song I know. Works on goats, children and new recruits.” He tucks the kid closer. “Feiyan doesn't know. Twenty years. Keep it that way, Sect Master.”",
      choices: [
        { label: "Promise silence, and carry the kid down for him", tone: "right", r: 2, qi: 20, trust: 5, msg: "He walked beside you humming under his breath, and knocked twice on your shoulder at the bottom." },
        { label: "Threaten to sing it at Yan Feiyan's next visit", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He stared at you, then offered a whole pot of stew for your silence, and you took it." },
        { label: "Ask him to sing the second verse", tone: "neutral", qi: 22, affection: 3, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "He sang it, badly and gravely, and the goat kid fell asleep before the end." },
      ],
    },
    {
      id: "tieshan_salt_for_the_wall",
      minAffection: 60,
      look: "winter",
      title: "Salt for the Wall",
      text: "Snow lies on a ruined watchtower along the ridge. Tie Shan knocks twice on its one standing wall, then takes a pinch of salt from his pouch and lays it on the top stone. “Grey Ford custom. Salt for the ones who held it.” He is quiet a while. “Boy called Peng lied about his age to join my shield line. Fourteen. I knew. Let him stay, because he could cook.” He brushes the snow off the salt. “Every wall I've held since, I hold for him.”",
      choices: [
        { label: "Lay a pinch of salt beside his", tone: "right", r: 3, qi: 24, trust: 5, msg: "He watched you do it, then knocked twice on your shoulder and left his hand there a moment." },
        { label: "Swear Heaven will answer for every starved wall", tone: "demon", d: 3, qi: 26, affection: 5, msg: "He said nothing, but he walked the rest of the ridge like a man marching to war." },
        { label: "Ask what Peng used to cook", tone: "neutral", qi: 22, affection: 4, trust: 2, skillXp: { skill: "cooking", amount: 35 }, msg: "Turnip dumplings with far too much pepper, he said, and that night he cooked a pot of them for you." },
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
        { label: "Help him find one honest stone for his collection", tone: "right", r: 2, qi: 20, trust: 4, skillXp: { skill: "forging", amount: 30 }, msg: "He accepted your find after a long inspection and entered its source in his ledger, with your name." },
        { label: "Hand him your own blade to judge on it", tone: "demon", d: 2, qi: 24, affection: 4, trust: 2, msg: "He drew three strokes, pronounced your edge guilty of vanity, and honed it better than any smith had." },
        { label: "Ask which stone lies the most", tone: "neutral", qi: 18, affection: 3, msg: "“Palace jade,” he said at once, “polished to flatter,” and skipped a pebble across the stream with unexpected skill." },
      ],
    },
    {
      id: "yanluo_sugared_haws",
      minAffection: 0,
      look: "festival",
      title: "Two Hundred and Six",
      text: "Lanterns are going up in the village below for a harvest festival, and the smell of hot sugar drifts all the way to the ridge. Yan Luo's nose wrinkles. “Sugared haws.” He walks on, a little faster. “The magistrate I served gave his headsman one after every sentence. To sweeten the work, he said.” A long, dry pause. “I ate two hundred and six. I have not been able to look at a hawthorn since. Procedure has its costs, Sect Master.”",
      choices: [
        { label: "Fetch him something savoury from the stalls instead", tone: "right", r: 2, qi: 20, affection: 4, msg: "You came back with salted pancakes, and he ate two with grave approval and noted the stall's name." },
        { label: "Buy a haw and eat it slowly in front of him", tone: "demon", d: 2, qi: 22, affection: 5, msg: "He watched like a judge hearing a confession, then laughed once, low, and unsettled a passing farmer." },
        { label: "Ask how he can count them so exactly", tone: "neutral", qi: 18, trust: 4, skillXp: { skill: "scribing", amount: 30 }, msg: "“I kept a ledger,” he said, as if it were obvious, and admitted the habit had begun with the haws." },
      ],
    },
    {
      id: "yanluo_badge_in_the_river",
      minAffection: 35,
      look: "travel",
      title: "The Badge Over the Sty",
      text: "Rain catches you on the ridge, and you shelter under a ruined shrine's eaves while Yan Luo watches the runoff pour down the slope. “I threw my badge into a river once. The Lanshui, in the south.” He says it plainly, as he says everything. “I went back a century later. The river had moved. A farmer had ploughed up the badge and nailed it over his pigsty.” Something close to a smile. “Best use it was ever put to. I left it there, and paid him for the privilege.”",
      choices: [
        { label: "Ask him what he felt, seeing it there", tone: "right", r: 2, qi: 20, trust: 5, msg: "“Relieved,” he said after a long while, “that it finally guarded something innocent,” and the rain eased soon after." },
        { label: "Offer to have the whole pigsty moved to Cloudpeak", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He laughed, the rare unnerving laugh, and ruled that the pigs had earned their peace and quiet." },
        { label: "Say the pigs have the better magistrate now", tone: "neutral", qi: 22, affection: 3, trust: 2, stones: 25, msg: "“Fewer appeals,” he agreed gravely, and you sat out the rain trading verdicts on the local livestock." },
      ],
    },
    {
      id: "yanluo_name_on_the_tang",
      minAffection: 60,
      title: "The Name on the Tang",
      text: "At sunset on a high ledge Yan Luo unwraps the red blade and, unusually, takes the hilt apart. Scratched into the tang is a name: Yan Shou. “My father. Headsman of the province before me.” He turns the steel to the light. “He never judged once. ‘The law decides; we finish the sentence.’ He died certain he had never killed an innocent man.” A pause. “I had read his cases by then. I let him believe it. Three centuries, and I still cannot rule whether that was mercy or cowardice.”",
      choices: [
        { label: "Rule it mercy, and tell him why", tone: "right", r: 3, qi: 24, trust: 5, msg: "He heard your reasons without interrupting, then put the hilt back together with unusual care." },
        { label: "Rule it cowardice, and tell him he's outgrown it", tone: "demon", d: 2, qi: 26, affection: 3, trust: 3, msg: "He bowed his head as to a fair sentence, and said only that you were right to be harsh." },
        { label: "Tell him the case can stay open a while longer", tone: "neutral", qi: 22, affection: 4, skillXp: { skill: "scribing", amount: 30 }, msg: "He wrote “verdict reserved” in the margin of his ledger, and seemed at peace with not knowing." },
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
        { label: "Shoulder half the carter's load to the next bend", tone: "right", r: 2, qi: 18, trust: 4, skillXp: { skill: "might", amount: 25 }, msg: "The pony walked on, and the carter blessed you both without ever knowing who you were." },
        { label: "Ask if Old Cinder ever bit his brother", tone: "demon", d: 1, qi: 22, affection: 5, msg: "“Twice,” he said, with the faintest, most satisfied smile you had ever seen on him." },
        { label: "Learn the marshal's knot from him", tone: "neutral", qi: 20, affection: 3, trust: 2, msg: "He taught it with a field commander's patience and inspected your third attempt like a formation." },
      ],
    },
    {
      id: "lingxiao_in_your_prints",
      minAffection: 0,
      look: "winter",
      title: "In Your Footprints",
      text: "Fresh snow on the ridge path, and after a while you notice Ling Xiao is stepping exactly in your footprints. He notices you noticing. “Cloud Legion winter march. The whole column treads in the leader's prints, so an enemy scout counts one man.” A pause. “I did it behind my father at nine, on a hunt. He never looked back once to see if I kept up.” He steps neatly into your next print. “You've looked back four times, Sect Master. Very poor marching discipline.”",
      choices: [
        { label: "Shorten your stride so he needn't stretch", tone: "right", r: 2, qi: 20, affection: 4, msg: "He noticed at once, said nothing, and matched you print for print all the way to the summit." },
        { label: "Leave him a long leap, just to see", tone: "demon", d: 2, qi: 22, affection: 3, trust: 2, msg: "He cleared it without breaking stride and observed that you would make a very poor quartermaster." },
        { label: "Look back a fifth time, on purpose", tone: "neutral", qi: 18, affection: 2, trust: 3, msg: "“Five,” he reported gravely, and you caught the corner of a smile before the wind took it." },
      ],
    },
    {
      id: "lingxiao_weather_poems",
      minAffection: 35,
      title: "A Poem About Mist",
      text: "By a waterfall on the north face you find Ling Xiao writing on a slip of bamboo, and he puts it away with the speed of a man sheathing a blade. A pause. Then, stiffly: “Poetry. One poem a campaign, since my first command. A hundred and fifty years.” He takes it out again. “They are all about weather. Field commanders think about weather.” He holds it out like a report. “This one concerns mist. It is not good. I would value an honest assessment.”",
      choices: [
        { label: "Read it carefully and praise its one true line", tone: "right", r: 2, qi: 20, trust: 5, skillXp: { skill: "scribing", amount: 30 }, msg: "He listened as if receiving a citation, then went back to the waterfall to write a second verse." },
        { label: "Demand he read all of them aloud at the next feast", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He went very still, then asked, with perfect gravity, whether that was an order or a threat." },
        { label: "Tell him plainly it needs less mist", tone: "neutral", qi: 22, affection: 3, trust: 2, msg: "“Understood,” he said, struck out two lines, and looked oddly relieved to have been told straight." },
      ],
    },
    {
      id: "lingxiao_count_yourself",
      minAffection: 60,
      title: "Count Yourself Last",
      text: "Rain drums on the ridge, and you shelter under a leaning pine. Ling Xiao unbuckles his vambraces, a rare informality. “The night before I took the Legions, my mother came to the stables. She said: ‘Count your soldiers every night, Xiao. Count yourself last. But count yourself.’” He sets the vambraces down neatly. “For a hundred and fifty years I left myself off the roll.” A long pause. “Lately I've begun to count one more than I used to. A strange arithmetic, Sect Master.”",
      choices: [
        { label: "Tell him you count him too, every night", tone: "right", r: 3, qi: 24, affection: 3, trust: 4, msg: "He looked at you a long moment, then left his vambraces off for the rest of the walk." },
        { label: "Order him to keep counting, on pain of your anger", tone: "demon", d: 2, qi: 26, affection: 5, msg: "He saluted, perfectly, and for once there was a smile behind the salute." },
        { label: "Ask what else his mother told him", tone: "neutral", qi: 22, affection: 4, trust: 2, skillXp: { skill: "meditation", amount: 30 }, msg: "“To wear a dry cloak,” he said gravely, and you both looked at his soaked one and laughed." },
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
        { label: "Guide him round the tree he walked into", tone: "right", r: 2, qi: 18, trust: 4, msg: "He took your sleeve without protest, and named every tree you passed for the rest of the walk." },
        { label: "Bet him he can't name the next three", tone: "demon", d: 2, qi: 22, affection: 5, msg: "He named all three and the bird in the third, and collected your wager with unholy delight." },
        { label: "Close your eyes and try to hear it yourself", tone: "neutral", qi: 20, affection: 2, trust: 2, skillXp: { skill: "meditation", amount: 30 }, msg: "You heard pine and oak, and he praised your ear as if you had read a whole constellation." },
      ],
    },
    {
      id: "moqing_fallen_stars",
      minAffection: 0,
      look: "summer",
      title: "Stars in a Jar",
      text: "Fireflies rise from the summer grass along the ridge at dusk, and Mo Qing stops as if he can feel them. “Fireflies?” You tell him yes, hundreds. He smiles. “As a boy I thought they were stars that had fallen. I caught them in a jar every night to carry them back up.” He taps a slow rhythm on his astrolabe. “My master let me try for a whole summer. Then he said the sky had plenty, and these ones had chosen to stay down here. I believed him for a century.”",
      choices: [
        { label: "Catch one gently and set it in his hands", tone: "right", r: 2, qi: 20, affection: 4, msg: "He held it cupped and still until it flew, and said it was the first star he had held in centuries." },
        { label: "Promise to hang them back in the sky yourself", tone: "demon", d: 2, qi: 22, affection: 3, trust: 2, msg: "He laughed and said Heaven would complain, and that he would very much like to hear it." },
        { label: "Ask whether his master ever told him the truth", tone: "neutral", qi: 18, trust: 4, stones: 20, msg: "“Often,” he said, “but always dressed as a lie, so I would remember it,” and tapped a fond rhythm." },
      ],
    },
    {
      id: "moqing_dreams_in_colour",
      minAffection: 35,
      look: "winter",
      title: "Dreams in Colour",
      text: "Snow falls on the ridge in fat, slow flakes, settling on Mo Qing's black blindfold. He doesn't brush them off. “May I tell you a secret, young master? I am not as blind as I pretend at night.” He smiles. “I dream in colour. Every night. Red lanterns, green tea, the blue of a Starfall morning.” His fingers tap a slow rhythm. “It's the only place I let myself look. Lately the dreams have a mountain in them. Very green. Rather noisy.”",
      choices: [
        { label: "Describe the snow to him, colour by colour", tone: "right", r: 2, qi: 20, trust: 5, msg: "He listened with his face turned up into the flakes, and later swore that night's dream was white." },
        { label: "Tell him the noisy mountain is his now, like it or not", tone: "demon", d: 2, qi: 24, affection: 5, msg: "He laughed into his sleeve and said a prophet should never be told his own future so plainly." },
        { label: "Brush the snow from his blindfold", tone: "neutral", qi: 18, affection: 3, trust: 2, skillXp: { skill: "meditation", amount: 25 }, msg: "He let you, and for a moment the rhythm under his fingers slowed to something like contentment." },
      ],
    },
    {
      id: "moqing_facing_east",
      minAffection: 60,
      title: "Only Weather",
      text: "A ledge at dawn, the sky turning from ash to gold. Mo Qing sits facing east with his tea untouched. “My master asked to be buried facing the sunrise. ‘Nights are for the young,’ he said. ‘Let me see the morning first.’” He taps a slow, steady rhythm. “I was too busy reading omens to visit him for three hundred years.” A breath. “When this is over, young master, I'd like to take the blindfold off on an ordinary morning and see nothing in the sky at all. No omens. Only weather.”",
      choices: [
        { label: "Promise him that morning, and to share it", tone: "right", r: 3, qi: 24, affection: 3, trust: 4, msg: "He reached for your hand without fumbling, as if he had always known exactly where it was." },
        { label: "Swear to make Heaven too afraid to send omens", tone: "demon", d: 2, qi: 26, affection: 5, msg: "He laughed so hard he spilled his tea, and said his master would have adored you." },
        { label: "Pour out his cold tea and brew a fresh pot", tone: "neutral", qi: 22, affection: 3, trust: 3, skillXp: { skill: "rites", amount: 30 }, msg: "You brewed it as his line taught, and he raised the first cup to the east, for his master." },
      ],
    },
  ],
};
