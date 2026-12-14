import type { RoadMilestone } from "./types";

export const TOGETHER: Record<string, RoadMilestone[]> = {
  luchen: [
    {
      li: 100,
      title: "Races to the Cedar",
      text: "Somewhere in the first hundred li it became a rule, though neither of you ever said so: at the third bend of the ridge path, where the old cedar leans over the drop, Lu Chen shouts “Go!” and runs. You walk. You reach the cedar first. Every time. He has started tying a knot in his sword tassel for each loss, and the tassel is now more knot than silk. Today he arrives panting, ties another, and holds it up to the light like a medal. “Forty-one, Big Brother! Master always said a man who counts his losses honestly will one day have a win worth counting!” He salutes the cedar, then you, then, for good measure, a passing crow.",
      choices: [
        { label: "Tell him the tassel is worth more than any win", tone: "right", r: 2, qi: 30, affection: 5, msg: "He retied the tassel very carefully that evening, as if it had become something worth keeping." },
        { label: "Run next time, and show him how far ahead you are", tone: "demon", d: 2, qi: 35, trust: 4, msg: "You were at the cedar before he finished shouting, and he laughed so hard he forgot to tie the knot." },
        { label: "Teach him to start on the downhill stride", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "might", amount: 35 }, msg: "He lost the next race by a single breath and celebrated as though he had conquered a province." },
      ],
    },
    {
      li: 300,
      title: "Old Hat Ledge",
      text: "On the south ridge there is a flat ledge with an overhanging lip of stone like the brim of a hat, and Lu Chen has decided it belongs to the two of you. He calls it Old Hat Ledge, after his master's hat, and sweeps it with a pine branch every time you pass. Today he sits with his legs over the drop and, for once, speaks quietly. “People say things about you in the market, Big Brother. Dark things. I punch them less than I used to.” He picks at the moss. “So here's my promise, on this ledge. If I ever hear something I can't punch away, I'll walk up here and ask you to your face. Never behind your back.”",
      choices: [
        { label: "Promise you'll always answer him truthfully", tone: "right", r: 3, qi: 35, trust: 6, msg: "He clasped your forearm the sword-errant way and swept the ledge twice over before you left." },
        { label: "Warn him that some answers will frighten him", tone: "demon", d: 2, qi: 40, trust: 5, msg: "He swallowed hard, then said he would rather be frightened by you than lied to by anyone else." },
        { label: "Ask which market rumour he punched hardest", tone: "neutral", qi: 30, affection: 5, msg: "A fishmonger had called you a demon in a jade mask, he admitted, and the fish had suffered for it." },
      ],
    },
    {
      li: 1000,
      title: "Every Time I Lost",
      text: "A thousand li. Lu Chen has counted every one aloud, which you have endured with a patience the sect calls saintly. At the cedar on the third bend he does not shout “Go!” today. He unties the tassel from his sword, a fat rope of blue knots, and adds one more in red thread. “I won once, Big Brother. Last spring, in the rain, when you stopped to help that carter. It doesn't count, and I counted it anyway.” He presses it into your hand. “Master gave me a stick and called it a sword. You gave me a mountain and called it home. I've nothing big enough for that. So you get every time I lost to you, which is nearly the same.”",
      choices: [
        { label: "Tie it to your own sword before his eyes", tone: "right", r: 3, qi: 45, affection: 7, msg: "He saluted so hard he nearly fell off the path, then claimed something had blown into his eye." },
        { label: "Tell him you'll never let him win again", tone: "demon", d: 2, qi: 45, trust: 6, msg: "He grinned and swore on his master's name that the next red knot would be earned honestly." },
        { label: "Ask what he'll tie onto his new tassel", tone: "neutral", qi: 40, affection: 5, trust: 3, msg: "Wins, he said firmly, and then, after some thought, perhaps a few more honest losses." },
      ],
      keepsake: {
        name: "Knotted Sword Tassel",
        desc: "Blue silk from Lu Chen's sword, a knot for every race he lost to you at the cedar, and one red knot for the day he won. He says the losses were the better part.",
      },
    },
  ],
  hanfeng: [
    {
      li: 100,
      title: "A Swallow for the Road",
      text: "Every walk, at the split stone where the ridge path forks, Han Feng stops, taps his gourd twice, and pours one swallow onto the path. “For the road, kid. Road takes you there; least you can do is buy it a drink.” Somewhere in the first hundred li you started carrying a small clay cup for him, so the road gets a proper measure instead of a splash. He pretends not to notice. Today he takes the cup without a word, pours, then fills it a second time and hands it to you. “Old guard rule. Man who carries the cup drinks second.” He wipes his beard. “Heh. Took me a hundred li to decide you'd earned it.”",
      choices: [
        { label: "Pour yours for the road as well", tone: "right", r: 2, qi: 30, trust: 5, msg: "He watched the second swallow sink into the dust and said the road had never been so well looked after." },
        { label: "Drink it, and claim first cup next time", tone: "demon", d: 2, qi: 35, affection: 5, msg: "He roared with laughter and said a man who claims first cup had better be ready to buy the jar." },
        { label: "Ask what the road did to deserve sorghum", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "ironbody", amount: 35 }, msg: "It had carried him home drunk more often than any sergeant ever had, he said, and that was worth a swallow." },
      ],
    },
    {
      li: 300,
      title: "The Quartermaster",
      text: "Halfway along the east ridge there is a boulder with a dry hollow under its lip, and in the hollow, wrapped in oilcloth, Han Feng keeps a spare gourd. He calls the rock the Quartermaster. “Only officer I ever met who never lost a delivery.” Today he does not open the spare. He sits with his back to the Quartermaster, taps his own gourd twice, and the joking goes out of his face. “Twenty years, kid, I drank so I'd sleep. Up here I sleep without it. Don't know what that means yet.” He looks at you sidelong. “So hear this, Commander, once. Day you need a pass held, you don't send a boy. You send me.”",
      choices: [
        { label: "Accept, and swear you'll hold it beside him", tone: "right", r: 3, qi: 40, trust: 6, msg: "He grunted that a commander's place was behind the line, then shook your hand far too hard." },
        { label: "Tell him nobody gives you orders, not even him", tone: "demon", d: 2, qi: 40, affection: 5, msg: "He laughed into his beard and said that was the right answer and he was going to ignore it." },
        { label: "Ask what's really in the spare gourd", tone: "neutral", qi: 35, affection: 3, trust: 3, skillXp: { skill: "cooking", amount: 40 }, msg: "Su Tang's tea, he admitted at last, kept for emergencies, and you were never to tell a soul." },
      ],
    },
    {
      li: 1000,
      title: "Right Way Up",
      text: "“A thousand li, kid.” Han Feng says it at the split stone where it began, and pours the road its swallow from the cup you have carried all this way. Then he unpins the broken imperial badge from his coat, the one he has worn upside down for twenty years, and turns it right way up in his big palm. “Wore it wrong so I'd never forget what that court was worth.” He taps the gourd twice. “Don't need reminding any more.” He pins it on your sleeve, crooked, and steps back to look. “Captain's badge. Belongs to the man the captain answers to. You keep it, Commander, and let an old guard walk lighter.”",
      choices: [
        { label: "Wear it right way up, and thank him properly", tone: "right", r: 3, qi: 45, affection: 7, msg: "He grumbled that thanks were for clerks, then walked the rest of the ridge humming an old guard song." },
        { label: "Swear the court that broke it will bow to it", tone: "demon", d: 3, qi: 50, trust: 6, msg: "He poured a second swallow for the road and said he would very much like to see that day." },
        { label: "Pin it upside down, as he wore it", tone: "neutral", qi: 45, affection: 4, trust: 4, msg: "He stared, then laughed until he had to sit on the split stone, and told you to leave it that way." },
      ],
      keepsake: {
        name: "The Upside-Down Badge",
        desc: "The cracked captain's badge of the old Imperial Court's guard, which Han Feng wore pinned upside down for twenty years so he would never forget what that court was worth. He says he doesn't need reminding now.",
      },
    },
  ],
  xiewuyou: [
    {
      li: 100,
      title: "The Game With No Board",
      text: "On your first walk Xie Wuyou said, “Star point, upper right,” and nothing else. You answered, “Small knight's move,” and so began a game of weiqi with no board and no stones, carried in both your heads from one walk to the next. A hundred li later it stands at move two hundred and twelve. He has never once had to remind you where a stone lies, and that seems to delight him more than any victory. Today he stops on the path, fan half open. “The Annals of Ash say: the best board is the one your enemy cannot see.” He taps the air. “Move two hundred and thirteen, my lord. I am about to lose a great many stones, and I would like you to enjoy it.”",
      choices: [
        { label: "Offer him a draw, for the pleasure of playing on", tone: "right", r: 2, qi: 30, trust: 5, msg: "He refused the draw with great courtesy and spent the next li looking happier than you had ever seen him." },
        { label: "Take every stone, without mercy", tone: "demon", d: 2, qi: 35, affection: 5, msg: "He lost a whole corner and snapped his fan shut in admiration, as if a scheme of his own had completed." },
        { label: "Ask him to recite the board, stone by stone", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 40 }, msg: "He named every stone in order without a pause, and you found the one he had quietly misplaced." },
      ],
    },
    {
      li: 300,
      title: "The Unwatched Door",
      text: "Where the north ridge narrows there is a slab of rock wide enough for two, and Xie Wuyou has named it the Unwatched Door. He sits there with his back to the open path, the only place in the Nine Provinces he does, because you sit facing it. Today he explains. “A confession, my lord, which I make only out here, where the wind takes the words before anyone can file them.” The fan turns in his fingers. “I have planned the downfall of every master I ever served. Quietly. As a precaution. I began yours the night we met.” He smiles at the valley. “The board would not lay out. Every line ended with me on your side of it. I have stopped trying.”",
      choices: [
        { label: "Tell him you're glad he tried, and glad he failed", tone: "right", r: 2, qi: 40, trust: 6, msg: "He laughed softly, the rare real laugh, and did not look behind him once all the way home." },
        { label: "Ask to see the plan; you'd like to admire it", tone: "demon", d: 3, qi: 45, affection: 5, msg: "He recited it with shining eyes, and you showed him exactly where it would have failed him." },
        { label: "Say a precaution you can't use is a hobby", tone: "neutral", qi: 35, affection: 4, trust: 3, skillXp: { skill: "scribing", amount: 40 }, msg: "He conceded the point with a bow and promised to take up a gentler hobby, such as calligraphy." },
      ],
    },
    {
      li: 1000,
      title: "The Last Open Point",
      text: "A thousand li, and the board with no board has filled: one open point remains. Xie Wuyou stops on the path and does not call it. Instead he takes something from his sleeve and places it in your palm: a single black stone, polished obsidian, warm from his arm. “It is from the set in my old study, my lord. I had it in my sleeve the night I presented the Ledger, worrying it like a fool. The rest of the set did not survive the evening.” He closes your fingers over it. “For twelve years I have carried one stone with nowhere to put it. Play the last point with it. Then the game is finished, and I may begin another with you.”",
      choices: [
        { label: "Play the point, and call the game a draw", tone: "right", r: 3, qi: 45, affection: 7, msg: "He bowed very low and said a draw was the only result he could have borne, and meant it." },
        { label: "Keep the stone, and tell him the game never ends", tone: "demon", d: 2, qi: 50, trust: 6, msg: "His fan snapped shut, and he said that was precisely the answer a man should hope his lord would give." },
        { label: "Count the board honestly and name the winner", tone: "neutral", qi: 45, affection: 4, trust: 4, skillXp: { skill: "meditation", amount: 50 }, msg: "You won by the narrowest margin there is, and he laughed so long the crows left the ridge." },
      ],
      keepsake: {
        name: "A Single Black Stone",
        desc: "A polished obsidian weiqi stone, the last of the set in Xie Wuyou's old study; it was in his sleeve the night his house burned. Twelve years it had nowhere to go. He says it has found its point.",
      },
    },
  ],
  baizhan: [
    {
      li: 100,
      title: "A Word Each Stone",
      text: "It began with a single character scratched in the dust at a li-stone: road. Bai Zhan studied it a long while, then copied it beside yours with the butt of his spear, stroke by careful stroke. Now it is how every walk goes. At each marker you write one word, he writes it under yours and says it aloud, and you walk on without remarking on it. Today, at the hundredth stone, he does not wait for you. He writes a word himself, slow and crooked: brother. Then he nods first, the way he does, and the words come second. “Hundred words, Captain.” He shoulders the spear. “Road's long. Getting shorter.”",
      choices: [
        { label: "Write ‘brother’ beside his, in your own hand", tone: "right", r: 2, qi: 30, affection: 5, msg: "He looked at the two words side by side, nodded once, and walked a long way without speaking." },
        { label: "Make tomorrow's word a hard one", tone: "demon", d: 1, qi: 35, trust: 4, skillXp: { skill: "scribing", amount: 40 }, msg: "You chose ‘vengeance’, and he wrote it over and over until it satisfied him, then rubbed it out with his boot." },
        { label: "Correct the crooked stroke, plainly", tone: "neutral", qi: 30, affection: 3, trust: 3, msg: "He fixed it without a word, and the next morning it was the first thing he wrote." },
      ],
    },
    {
      li: 300,
      title: "The Eighth Pass",
      text: "There is a notch in the ridge where the path squeezes between two leaning stones, just wide enough for a laden mule. Bai Zhan stopped there on your first walk, measured it with his eyes and grunted. Now he calls it the Eighth Pass. “Seven for the Zhao convoys. This one's mine.” He has swept it clear and wedged a flat rock for sitting. Today he sits longer than usual, rubbing the old leg. “Road truth, Captain.” A long pause. “Leg won't get better. One day you'll ride, and I won't keep up.” He looks at the gap between the stones, not at you. “Doesn't matter. Wherever you go, I walk it. Slow. But I get there.”",
      choices: [
        { label: "Promise you'll always wait at the next pass", tone: "right", r: 3, qi: 40, trust: 6, msg: "He nodded first, and the word came after, so quietly the wind nearly took it: “Good.”" },
        { label: "Tell him you'll carry him if the leg fails", tone: "demon", d: 2, qi: 40, affection: 5, msg: "He gave you his long flat look, then barked his one short laugh, and did not refuse." },
        { label: "Work the leg through a tempering drill here", tone: "neutral", qi: 35, affection: 3, trust: 3, skillXp: { skill: "ironbody", amount: 45 }, msg: "He swore at every stretch and left the Eighth Pass with less of a hitch than he had brought to it." },
      ],
    },
    {
      li: 1000,
      title: "Ride Far",
      text: "A thousand li. Bai Zhan says it at the first li-stone, where your words still lie faintly in the dust, written over each other like tracks. He does not write today. He unknots a thong from his neck and holds out what hangs on it: a worn iron ring, black with age. “Ash's bridle,” he says. Then nothing for a long while. “Cut it free that night in the snow. Carried it since.” He puts it in your hand and closes your fingers over it with his rough ones. “Never rode again, Captain. You will. Ride far.” He nods first; the words come second, as they always do. “I'll walk it after you. Road's long. Not so long now.”",
      choices: [
        { label: "Hang it beside your seal, where he'll see it", tone: "right", r: 3, qi: 45, affection: 7, msg: "He saw it there the next morning, nodded once, and whistled under his breath all the way to the gate." },
        { label: "Tell him you'll breed a horse fit to wear it", tone: "demon", d: 2, qi: 45, trust: 6, msg: "He asked, very quietly, whether it might be grey like Ash, and you said that it would be." },
        { label: "Walk at his pace the whole way home", tone: "neutral", qi: 50, affection: 4, trust: 4, msg: "Neither of you mentioned the pace, and the evening came down slow and gold over the passes." },
      ],
      keepsake: {
        name: "Ash's Bridle Ring",
        desc: "A worn iron ring from the bridle of Ash, the warhorse who fell on Bai Zhan in the snow and kept him warm all night. He wore it on a thong for years. It belongs, he says, with a rider.",
      },
    },
  ],
  guwen: [
    {
      li: 100,
      title: "Two Fingers at the Gate",
      text: "At the foot of the ridge, before the first step, Gu Wen takes your wrist. It is not a question. Two fingers, eyes half closed, a count under his breath, and then a line in the folio, on a page he has headed Walks. At the end of the path he does it again. A hundred li of entries now, and you have read a few over his shoulder: ‘Pulse ancient. Mood improved.’ ‘Patient refused to sweat. Suspicious.’ Somewhere along the way you began taking his wrist in return, and he let you, which for Gu Wen is a kind of confession. “Hm. Your diagnosis, Patient?” He waits, perfectly grave. “Be honest. I'll know if you're not. It's in the pulse.”",
      choices: [
        { label: "Tell him his heart is steadier on the road", tone: "right", r: 2, qi: 30, trust: 5, msg: "He wrote that down too, under his own name, and underlined it once without comment." },
        { label: "Diagnose overwork and order him a day off", tone: "demon", d: 1, qi: 35, affection: 5, msg: "He protested that physicians cannot be prescribed rest, then took the day off and slept until noon." },
        { label: "Ask what the folio says about today", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "vitality", amount: 40 }, msg: "He read aloud that the patient walked faster than the physician and was advised to show more consideration." },
      ],
    },
    {
      li: 300,
      title: "The Second Clinic",
      text: "Below the east ridge a cold spring rises among willows, and Gu Wen has quietly turned it into a garden: woundwort, bitter mint, a row of yarrow he weeds on every walk. He calls it the Second Clinic. Today he kneels there and does not weed. “Hm. A truth, Brother, since the willows don't gossip.” He holds a leaf close to his eyes, then further away. “My mother's sight went at fifty. Mine has begun to blur at the edges, in lamplight.” He sets the leaf down, steady as ever. “That is why I've been teaching you pulses on these walks. Not for your sake. For the day I need a pair of hands I trust to read mine.”",
      choices: [
        { label: "Promise to learn every pulse he can teach", tone: "right", r: 3, qi: 40, trust: 6, skillXp: { skill: "vitality", amount: 45 }, msg: "He set you to reading his wrist again at once, and corrected you less often than he expected to." },
        { label: "Swear you'll find an elixir to mend his eyes", tone: "demon", d: 2, qi: 40, affection: 5, msg: "“Hm. Arrogant,” he said, and then, more softly, that he would not refuse it if you did." },
        { label: "Weed the yarrow with him and say nothing", tone: "neutral", qi: 35, affection: 4, trust: 3, msg: "The row was clean by dusk, and he walked home with his hand resting on your shoulder." },
      ],
    },
    {
      li: 1000,
      title: "Some Charts Stay",
      text: "A thousand li. At the foot of the ridge, where the first entry was written, Gu Wen takes your wrist, counts, writes, and then, carefully, tears the page from his folio. He never tears pages, not even the ones at the back. It is the one headed Walks, filled top to bottom in his small exact hand. “Hm. Medical practice says a chart stays with the physician.” He folds it once and puts it in your palm. “I've decided medical practice is wrong. Some charts belong with the patient.” His fingers rest on your wrist a moment longer than any count needs. “Read the last line when I'm not watching, Brother. I find I've no talent for watching that.”",
      choices: [
        { label: "Read it later, alone, as he asked", tone: "right", r: 3, qi: 45, affection: 7, msg: "You read it that night by lamplight, and in the morning you took his wrist before he could take yours." },
        { label: "Read it at once, in front of him", tone: "demon", d: 1, qi: 45, trust: 6, msg: "He turned scarlet, muttered that you had no bedside manner whatever, and did not ask for it back." },
        { label: "Start a page of your own, headed Walks", tone: "neutral", qi: 40, affection: 4, trust: 4, skillXp: { skill: "vitality", amount: 50 }, msg: "Your first entry read ‘Physician: well, despite himself,’ and he laughed until he had to sit down." },
      ],
      keepsake: {
        name: "The Walks Page",
        desc: "The page torn from Gu Wen's folio, headed Walks: a thousand li of your pulse in his small exact hand, ‘ancient’ on nearly every line. The last entry reads ‘Patient: family.’ He says some charts belong with the patient.",
      },
    },
  ],
  yanfeiyan: [
    {
      li: 100,
      title: "Have You Eaten",
      text: "Every walk begins the same way. At the gate Yan Feiyan looks you over and asks, hoarse and flat, “Have you eaten, My Lord?” and he will not take a step until he has seen proof. Somewhere in the first hundred li you started bringing two steamed buns from the Spirit Kitchen, one for you and one for him, because he never brings his own; the buns in his pockets are for the line, and the line, he insists, still needs them. Today, at the halfway stone, he eats his to the last crumb and looks almost sheepish. “Noted. Carry on.” Then, quietly: “First time in twenty years anyone fed the marshal before the men.”",
      choices: [
        { label: "Tell him the marshal counts as one of the men", tone: "right", r: 2, qi: 30, affection: 5, msg: "He chewed on that longer than on the bun, then asked gruffly whether there was another." },
        { label: "Order him to eat first from now on", tone: "demon", d: 2, qi: 35, trust: 5, msg: "He saluted, scowled and obeyed, and you caught him slipping half his bun into his pocket anyway." },
        { label: "Ask how many buns are in his pockets now", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "cooking", amount: 40 }, msg: "He emptied them onto the stone in silence: enough for a squad, and not one of them fresh." },
      ],
    },
    {
      li: 300,
      title: "The Granary",
      text: "A grassy shoulder of the ridge looks down on every terrace that feeds Cloudpeak, and Yan Feiyan has claimed it. He calls it the Granary. He stops there on every walk to count the rows below, lips moving, and you have learned not to interrupt. Today he finishes and keeps looking. “Truth, My Lord. Only telling it here.” His ruined voice is quieter than usual. “Since the Gate, food tastes of nothing. Ash. I eat because men watch me eat.” He turns a dried bun over in his fingers. “Last walk, the bun you brought. Plain flour, too much salt. I tasted it.” He clears his throat hard. “Noted. That's all. Carry on.”",
      choices: [
        { label: "Promise there'll always be a bun on this road", tone: "right", r: 3, qi: 40, affection: 6, msg: "He nodded once, very fast, and pretended to recount a terrace he had already counted." },
        { label: "Have the kitchen oversalt everything he's served", tone: "demon", d: 2, qi: 40, affection: 5, msg: "The cook complained for a month, and the marshal cleaned his plate with nobody watching." },
        { label: "Count the rows with him, aloud", tone: "neutral", qi: 35, affection: 3, trust: 4, skillXp: { skill: "farming", amount: 40 }, msg: "You lost count once, he corrected you without looking, and he smiled for the first time that day." },
      ],
    },
    {
      li: 1000,
      title: "Seed From the North",
      text: "A thousand li. Yan Feiyan marks it at the Granary, standing to attention out of habit, then sitting down out of something newer. From inside his armour he draws a small leather pouch, worn shiny, and tips a little into his palm: millet seed, northern, hard as shot. “Father's last harvest. Before the drought.” He looks at it for a while, as he looks at the terraces. “Carried it through Grey Ford. Through the Gate. Never planted it. Never ate it. Hungry men saw it once; I told them it was gravel.” The pouch goes into your hand. “Plant it where we walk, My Lord. Somewhere the tax man can't find. I'd like to see it come up.”",
      choices: [
        { label: "Sow it with him on the Granary slope", tone: "right", r: 3, qi: 45, affection: 7, skillXp: { skill: "farming", amount: 50 }, msg: "You knelt together in the turned earth, and he patted each row flat like a sergeant settling recruits." },
        { label: "Promise his father's fields back from whoever holds them", tone: "demon", d: 2, qi: 50, trust: 6, msg: "He looked at you a long moment and said, hoarsely, that he would hold you to that one." },
        { label: "Ask how many rows it will make", tone: "neutral", qi: 45, affection: 4, trust: 4, msg: "He counted in his head, frowned, and said one good row, which was where every field started." },
      ],
      keepsake: {
        name: "Northern Seed Millet",
        desc: "A leather pouch of millet seed from the last harvest before drought took Yan Feiyan's father's farm. He carried it through Grey Ford and the Iron Gate, never sown, never eaten. He wants it planted where you walk.",
      },
    },
  ],
  tieshan: [
    {
      li: 100,
      title: "A Pot for Twenty",
      text: "Tie Shan carries a cookpot on the walk. Not a small one: a black iron pot that could feed twenty, slung across his shield like a second shield. At the same hollow every time, out of the wind beneath a split rock, he builds a fire and makes stew, and you have learned your part without being told: you gather the wood, he does everything else, and neither of you speaks until the first bowl. Today he ladles yours, watches you eat, and knocks twice on your shoulder. “Pot only knows one size,” he says, deadpan, sealing the rest in a jar for the gate guards. “Hundred li of stew, Sect Master. You've stopped looking thin.”",
      choices: [
        { label: "Carry the jar down to the gate guards yourself", tone: "right", r: 2, qi: 30, trust: 5, msg: "The guards stood up so fast they spilled their tea, and Tie Shan looked quietly pleased all evening." },
        { label: "Finish the pot, every last bowl of it", tone: "demon", d: 1, qi: 35, affection: 5, msg: "He watched in deep, silent approval and called it the first sensible thing a sect master had ever done." },
        { label: "Ask for the recipe, ingredient by ingredient", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "cooking", amount: 45 }, msg: "There was no recipe, he said; you put in what the road gave you and stirred until it was honest." },
      ],
    },
    {
      li: 300,
      title: "The Short Wall",
      text: "Where the ridge path crumbles over the gully, Tie Shan has been building a wall. One stone a walk, sometimes two, set by hand and knocked twice. It is knee-high now and runs for twenty paces, and he calls it the Short Wall, because it guards nothing but the path and the two of you on it. Today he sets the stone, knocks, and sits on it. “Truth, Sect Master. Thirty years I've held one wall or another.” He rubs his big hands. “Some nights I wonder what I'm for, when nobody's coming over it.” He knocks twice on the stone beside him, an invitation. “Then I walk up here with you and build one for no reason. Helps.”",
      choices: [
        { label: "Set the next stone beside his and knock twice", tone: "right", r: 2, qi: 40, trust: 6, msg: "He listened to your knock, nodded slowly, and said it was a good wall now, because two men meant it." },
        { label: "Tell him he's for whatever you need him for", tone: "demon", d: 2, qi: 40, affection: 5, msg: "He weighed that with total seriousness and said it was better than most orders he had ever been given." },
        { label: "Suggest a gate in it, for the goats", tone: "neutral", qi: 35, affection: 4, trust: 3, skillXp: { skill: "ironbody", amount: 40 }, msg: "He built one that afternoon, very narrow, and a goat used it before he had even finished." },
      ],
    },
    {
      li: 1000,
      title: "The Smallest Part",
      text: "A thousand li, and Tie Shan has not mentioned it once, which is how you know he has counted. At the Short Wall, waist-high now and long enough to sit along, he sets the last stone, knocks twice, and opens his big hand over yours. In it lies an iron rivet, black and blunt, its head worn smooth. “From my Grey Ford shield. Worked loose in the Gate years. Kept it.” He looks along the wall. “Rivet's the smallest part of a shield. Decides if it holds.” He knocks twice on your shoulder, slower than usual. “You held, little brother. Every li.” A pause, perfectly deadpan. “Sect Master. Little brother. Whichever.”",
      choices: [
        { label: "Tell him the wall held because he built it", tone: "right", r: 3, qi: 45, affection: 7, msg: "He knocked on the wall, then on your shoulder, and said nothing for a long and very contented while." },
        { label: "Tell him only he may call you little brother", tone: "demon", d: 2, qi: 45, trust: 6, msg: "He nodded as if accepting a posting, and from then on he never once got it wrong." },
        { label: "Sit on the wall and share the last of the stew", tone: "neutral", qi: 50, affection: 4, trust: 4, msg: "The pot was nearly empty, so he gave you the larger share and claimed he was not hungry." },
      ],
      keepsake: {
        name: "Grey Ford Rivet",
        desc: "A blunt iron rivet from the shield Tie Shan carried at Grey Ford, worked loose in the Iron Gate years and kept in his pouch. The smallest part of a shield, he says, and it decides whether it holds.",
      },
    },
  ],
  yanluo: [
    {
      li: 100,
      title: "Verdicts of the Road",
      text: "Yan Luo keeps two ledgers now. The iron-bound one stays in his room by the Shadow Hall. The other is thin and cheap and lives in his sleeve, and at the end of every walk he writes one line in it with great solemnity: the day's verdicts. You have read it. ‘Rain: guilty, of intent.’ ‘The ridge stair: guilty. Sentence deferred.’ ‘A hawk: acquitted, on reflection.’ Somewhere in the first hundred li you began lodging appeals, and he began hearing them, with full procedure, on the walk home. Today he writes, blots, and turns the page toward you. ‘The Sect Master: no finding.’ “Insufficient evidence,” he says gravely. “The court is still gathering it.”",
      choices: [
        { label: "Accept the finding with a bow to the court", tone: "right", r: 2, qi: 30, trust: 5, msg: "He returned the bow precisely, and you were almost certain the corner of his mouth moved." },
        { label: "Lodge an appeal and demand a verdict now", tone: "demon", d: 2, qi: 35, affection: 5, msg: "He heard the appeal on the walk home, denied it, and then laughed, which badly unnerved a passing woodcutter." },
        { label: "Ask what the hawk was charged with", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "hunting", amount: 40 }, msg: "Theft of a field mouse, he said, dismissed because the mouse had been caught stealing first." },
      ],
    },
    {
      li: 300,
      title: "The Bench",
      text: "There is a flat granite shelf above the north gorge, smooth as a judge's bench, and Yan Luo has named it accordingly: the Bench. Appeals are heard there. Today there are none, and he sits beside you with the red blade across his knees, unwrapped, as he seldom has it in company. “A fact for the record, Sect Master.” He looks at the gorge. “For three hundred years, every man who walked beside me was walking to the block.” A long, dry pause. “You are the first who has walked back.” He turns the blade so the light runs along it. “So. Should you ever need a sentence no one else will carry, I will carry it. And should you be wrong, I will say so to your face first.”",
      choices: [
        { label: "Thank him for the second promise most", tone: "right", r: 3, qi: 40, trust: 6, msg: "He considered that, nodded, and noted in his thin ledger that the Sect Master showed sound judgement." },
        { label: "Tell him you are rarely wrong", tone: "demon", d: 2, qi: 40, affection: 5, msg: "“Rarely,” he repeated, savouring it, “is a word that keeps executioners in work,” and very nearly smiled." },
        { label: "Ask what he'd say, if you were wrong", tone: "neutral", qi: 35, affection: 3, trust: 4, msg: "He said exactly what he had always said to magistrates: show me the evidence, and then sit down." },
      ],
    },
    {
      li: 1000,
      title: "The Court Finds",
      text: "A thousand li. Yan Luo records it at the Bench in the thin ledger, a single line, and you do not read it, because he has asked you not to. Then he takes from his sleeve a grey stone, smooth and plain, and sets it in your hand. You know what it is before he says it. “A whetstone. From the stream below this Bench.” He watches you weigh it. “I carry forty-three, one for every province of my century on the roads. I have added none in two hundred years. Nowhere was worth it.” The faintest dry curl at his mouth. “This is the forty-fourth. It tells the truth about a blade. Keep it, Sect Master. The court finds it belongs with you.”",
      choices: [
        { label: "Hone his red blade with it, then and there", tone: "right", r: 2, qi: 45, affection: 7, msg: "He counted your strokes aloud and, when a crow interrupted, for once did not start again." },
        { label: "Ask what verdict he wrote at the Bench today", tone: "demon", d: 2, qi: 45, trust: 6, msg: "He shut the ledger and said the court's findings were sealed, but that you would not dislike them." },
        { label: "Find him a stone of his own from the stream", tone: "neutral", qi: 50, affection: 4, trust: 4, skillXp: { skill: "mining", amount: 50 }, msg: "You searched the stream bed until dusk, and he rejected every stone but the last, which he called honest." },
      ],
      keepsake: {
        name: "The Forty-Fourth Whetstone",
        desc: "A plain grey whetstone from the stream below the Bench on Cloudpeak's ridge, the first Yan Luo has chosen since his century on the roads. He carries forty-three others; this one, he says, tells the truth best.",
      },
    },
  ],
  lingxiao: [
    {
      li: 100,
      title: "Morale, Good",
      text: "Every walk ends the same way. At the gate Ling Xiao halts, turns to face you, and delivers a report as if you had just ridden in from a campaign. “Distance, nine li. Weather, mist clearing to fair. Casualties, none. Enemy contact, one goose, repelled.” Somewhere in the first hundred li you began answering in kind, and he received it without the faintest smile, which you now know is how he smiles. Today he stands a moment longer. “Cumulative distance, one hundred li, Sect Master. Morale…” He pauses, as a man does over a word he has never had cause to write. “Morale, good. First time I've reported it so. It seemed accurate.”",
      choices: [
        { label: "Report back: morale good on your side too", tone: "right", r: 2, qi: 30, affection: 5, msg: "He nodded crisply, filed it away, and walked to his quarters very slightly faster than usual." },
        { label: "Demand a full casualty report on the goose", tone: "demon", d: 1, qi: 35, affection: 3, trust: 3, msg: "He reported with grave precision that the goose had suffered injury to its pride alone, and neither of you laughed." },
        { label: "Ask what morale he reported in the Legions", tone: "neutral", qi: 30, trust: 4, skillXp: { skill: "might", amount: 40 }, msg: "Adequate, he said, for as long as he had commanded them, because nobody had ever asked for more precision." },
      ],
    },
    {
      li: 300,
      title: "The Low Cloud Post",
      text: "Above the treeline on the east face there is a bare spur where the clouds drift past below your boots, and Ling Xiao has named it the Low Cloud Post. In the Upper Realm, he says, he lived above the clouds for two hundred years and never once looked down at them. Here he stands at the edge and watches them go by like a column on the march. “I'd like to make you a promise, Sect Master. I've given orders all my life. I find I have no practice at promises.” He clasps his hands behind his back. “Whatever you command me, I will ask you why. Every time. And then, if the answer holds, I will do it better than anyone alive.”",
      choices: [
        { label: "Promise to answer every why honestly", tone: "right", r: 3, qi: 40, trust: 6, msg: "He saluted, the full Cloud Legion salute, and then, after a pause, offered you his hand instead." },
        { label: "Ask why he thinks you'll always have an answer", tone: "demon", d: 2, qi: 40, affection: 5, msg: "He considered it the length of the spur and said that if you ever lacked one, he would like to be there." },
        { label: "Order him to sit down, to test the promise", tone: "neutral", qi: 35, affection: 4, trust: 3, msg: "“Why?” he asked at once, and when you said for the view, he sat, and stayed a long time." },
      ],
    },
    {
      li: 1000,
      title: "Concerning Weather, Mostly",
      text: "A thousand li. Ling Xiao delivers the report at the Low Cloud Post instead of the gate, and it is short. “Cumulative distance, one thousand li. Casualties, none.” Then he takes a slip of bamboo from inside his vambrace and holds it out to you exactly as he would hand over a dispatch. “One poem a campaign, since my first command. I've counted these walks as a campaign.” A pause. “It concerns weather. Mostly.” You read it while he studies the clouds with great attention. There is mist in it, and a ridge, and two men walking, one a step behind the other; and at the end the one behind stops treading in the other's footprints, and walks beside him.",
      choices: [
        { label: "Tell him honestly that it is good", tone: "right", r: 3, qi: 45, affection: 7, msg: "He said nothing at all, which was the most moved you had ever seen him, and walked home beside you." },
        { label: "Tell him it's terrible, and you'll keep it forever", tone: "demon", d: 2, qi: 45, trust: 6, msg: "The corner of his mouth moved, unmistakably, and he said that was a fair and accurate assessment." },
        { label: "Ask for a second draft next campaign", tone: "neutral", qi: 50, affection: 4, trust: 4, skillXp: { skill: "scribing", amount: 50 }, msg: "He agreed gravely, then asked whether you might consider a campaign with better weather." },
      ],
      keepsake: {
        name: "A Poem on Bamboo",
        desc: "A bamboo slip in Ling Xiao's square marshal's hand: the poem of a thousand li of walking, the first of all his campaigns that is not entirely about weather. He maintains it is still not good.",
      },
    },
  ],
  moqing: [
    {
      li: 100,
      title: "What Colour Is It Now",
      text: "It became a game on the first walk and a habit by the tenth. At every li-stone Mo Qing stops, tilts his blindfolded face to the sky, and asks, “What colour is it now, young master?” You tell him: pale gold, or the grey of wet slate, or a blue so thin it is nearly white. Then he names, without hesitating, the stars hidden behind it in daylight, where they stand and what the old astrologers said they meant. Today the sky is cloudless and very blue. He listens, smiling, and taps a slow rhythm on his astrolabe. “Behind that blue sits the Drunken Abbot, upside down. He has no idea you're walking under him. I find that restful.”",
      choices: [
        { label: "Describe the sky more slowly, for his sake", tone: "right", r: 2, qi: 30, affection: 5, msg: "He listened with his head tilted until you were done, and thanked you as if you had given him a painting." },
        { label: "Describe a colour that isn't there, to test him", tone: "demon", d: 1, qi: 35, trust: 4, msg: "“There is no violet at this hour,” he said mildly, “but I admire the ambition,” and tapped a cheerful rhythm." },
        { label: "Ask what the Drunken Abbot is said to mean", tone: "neutral", qi: 30, affection: 3, trust: 3, skillXp: { skill: "meditation", amount: 40 }, msg: "Good fortune for anyone who forgets an appointment, he said, which explained a great deal about astrologers." },
      ],
    },
    {
      li: 300,
      title: "The Unwritten Bend",
      text: "There is a bend in the west path where Mo Qing always slows, and one evening he told you why. “The charts have a blind spot here, young master. A crease in the sky. No omen falls on this bend.” He named it the Unwritten Bend, and now you stop there together, as you might at a shrine. Tonight he sits on the low wall with his teapot, pours two cups without spilling a drop, and does not tap a rhythm at all. “A truth, since nothing here is listening. For two hundred years I walked looking for the ending.” He turns his cup. “On this road I keep forgetting to look. If I ever do see it, I shan't tell you. Some things a man should find out on foot.”",
      choices: [
        { label: "Tell him you'd rather find it out together", tone: "right", r: 3, qi: 40, trust: 6, msg: "He smiled under the black silk and said that was the first prophecy he had ever liked." },
        { label: "Tell him you'll write the ending yourself", tone: "demon", d: 2, qi: 45, affection: 5, msg: "His fingers began a fast rhythm, slowed into a pleased one, and he said, “Yes. I suppose you will.”" },
        { label: "Pour the tea yourself next time, and spill some", tone: "neutral", qi: 35, affection: 4, trust: 3, msg: "You spilled a good deal on purpose, and he laughed so warmly that a night bird answered from the pines." },
      ],
    },
    {
      li: 1000,
      title: "Only Where We Have Been",
      text: "A thousand li. Mo Qing marks it at the Unwritten Bend, and instead of tea he unrolls a sheet of mulberry paper on the wall between you. It is covered in tiny holes, pricked by hand with a needle. “I chart by touch these days, young master. This took me some months.” He guides your fingers along the paper from hole to hole. “Every li-stone we passed. The bends. The spring. This crease, here.” He lifts it toward the setting sun, and the light pours through: a winding thread of small bright stars. “Five centuries I read charts Heaven drew. This is the first I ever drew myself.” He smiles. “It is not a prophecy. It is only where we have been.”",
      choices: [
        { label: "Hang it in his star-platform, facing east", tone: "right", r: 3, qi: 45, affection: 7, msg: "He ran his fingers over it there each evening after, and called it the only chart that never changed its mind." },
        { label: "Tell him to leave room for a great deal more", tone: "demon", d: 2, qi: 45, trust: 6, msg: "He tapped a quick and merry rhythm and promised to buy a much larger sheet of paper." },
        { label: "Ask him to find the hole for today", tone: "neutral", qi: 50, affection: 4, trust: 4, skillXp: { skill: "meditation", amount: 50 }, msg: "He found it at once by touch, the very last, and you pressed your thumb over it beside his." },
      ],
      keepsake: {
        name: "The Pinhole Road",
        desc: "Mulberry paper Mo Qing pricked by hand with a needle, one hole for every li-stone you passed together. Held to the light it shines like a constellation: the only chart, he says, that Heaven did not write.",
      },
    },
  ],
};
