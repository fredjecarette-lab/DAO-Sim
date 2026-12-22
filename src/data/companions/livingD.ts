// Living Together content (see docs/LIVING_TOGETHER.md and LivingTogetherPack in src/types/companionStory.ts).
// Batch D: liuqing, baizhan (male), fengzhi (domain sovereign), yaoling, xiuyin.
// Speech uses “curly quotes”; *asterisks* mark actions.
import type {
  CloseScene,
  HangoutScene,
  LivingTogetherPack,
  SceneOption,
  Vignette,
} from "../../types/companionStory";

/** One reply: tone, short label, what you say, their answer, their private thought, approval. */
function o(
  tone: SceneOption["tone"],
  label: string,
  prompt: string,
  reply: string,
  thought: string,
  affection: number,
  trust = 0,
  awe = 0
): SceneOption {
  const deltas: NonNullable<SceneOption["deltas"]> = {};
  if (affection) deltas.affection = affection;
  if (trust) deltas.trust = trust;
  if (awe) deltas.awe = awe;
  return { tone, label, prompt, reply, thought, deltas };
}

/** One activity scene: activity, how they feel about it, title, scene, three replies. */
function h(
  activity: HangoutScene["activity"],
  feeling: HangoutScene["feeling"],
  title: string,
  scene: string,
  a: SceneOption,
  b: SceneOption,
  c: SceneOption
): HangoutScene {
  return { activity, feeling, title, scene, options: [a, b, c] };
}

/** A one-time turning point. */
function cs(title: string, scene: string, a: SceneOption, b: SceneOption, c: SceneOption): CloseScene {
  return { title, scene, options: [a, b, c] };
}

/** A short repeatable moment. */
function v(title: string, text: string, thought: string): Vignette {
  return { title, text, thought };
}

// ============================================================================ Liu Qing
// Languid, warm, layered; answers with questions; “Shall we say…?”, a soft hum, lists three things
// when she means one. “Patron” with irony; “my dear” once close.
// Loves: tea, market · Dislikes: spar · Likes: herbwalk, cooking, stargazing.
const LIUQING: LivingTogetherPack = {
  companionId: "liuqing",
  hangouts: [
    h(
      "tea",
      "loves",
      "One Cup, One Confidence",
      "*The terrace in the hour after the last lamp, the valley gone blue below. Liu Qing has set out two cups and a pot, and left the pot exactly halfway between you.* “Patron. A game from the Pavilion: each cup, one confidence. Whoever pours first speaks first.” *She folds her hands and settles in like a cat on a warm stone.* “I could play this until the moon sets. Shall we see who's thirstier?”",
      o("noble", "Pour, and offer to go first", "Then I'll pour, and go first. Ask me anything.",
        "*She watches the cup fill, chin on her hand, warm with something close to delight.* “Anything. Do you know how rarely a man says that and means it?” *A soft hum.* “I'll save my question, patron. Questions are like tea; they're better once they've steeped.”",
        "He poured and offered first. I'd stay on this terrace till dawn if he keeps doing that.", 3, 1),
      o("charm", "Wait her out in pleasant silence", "I can wait as long as you can.",
        "*Birdsong. The tea cools. At last she laughs and reaches for the pot.* “Three confidences, then. I cheat at cards, I can't abide the colour mustard, and this is the best hour of my week.” *She sips.* “Guess which one is true. Wrong, patron. All three.”",
        "Three confidences for the price of one. I'm giving my stock away on this terrace and I don't mind at all.", 3),
      o("intimate", "Ask for the confidence she'd never sell", "Tell me the one you'd never sell.",
        "*Her cup stops halfway to her lips.* “Hm.” *She watches the steam instead of you for a while.* “That I sleep through the night here. I never did, anywhere else. It's worth nothing to anyone but me, which is why I've never sold it.”",
        "I told him I sleep here. Of all the things. It felt like setting down something heavy.", 2, 2)
    ),
    h(
      "spar",
      "dislikes",
      "A Duel Fought in Silk",
      "*The Celestial Martial Arena, mid-morning. Liu Qing stands at the very edge of the sand in plum gauze, holding a practice sword the way one holds a dead fish.* “Patron. I agreed to come. I did not agree to sweat.” *She lifts the blade an inch and lowers it again with a sigh.* “Shall we say I'll fight you with the weapon I actually own?”",
      o("noble", "Teach her one simple guard", "One guard. That's all. Feet here, wrists like this.",
        "*She lets you set her feet and wrists, sighing at every adjustment, and holds the guard for exactly three breaths.* “Wonderful. Now I can be hit with excellent posture.” *She drops it.* “I learned to read a man's hands across a room so I'd never need to block them, patron. It's the same skill. It's only slower in sand.”",
        "He taught me a guard. Kind of him. I'll never use it, but I'll remember he tried.", 1, 1),
      o("charm", "Let her fight with words, then", "Fine. Your weapon. Try to make me drop my guard.",
        "*She strolls a slow circle around you, describing in a low, pleasant voice what the herb disciples whisper about your shoulders.* *Your blade dips a finger's breadth; she taps it with hers, primly.* “A hit. I'll take the rest of the day off to celebrate.”",
        "One touch, without breaking a sweat. That's the only kind of duel I'll ever win, and I won it.", 1),
      o("villain", "Strike at full speed and see what she does", "Guard yourself.",
        "*She doesn't. She lets the sword fall into the sand and stands quite still as your strike stops a hair from her collar.* “There. I knew you'd stop.” *Her smile is late arriving, then it does.* “Men who mean to hurt you never tell you to guard, patron. Now may we have tea? I've proven my point and ruined my shoes.”",
        "I bet my neck on him stopping. I'd bet it again. I'd still rather not do it in sand.", 0, 1)
    ),
    h(
      "herbwalk",
      "likes",
      "Where the Orchid Chose",
      "*The ridge in the cool after rain, Liu Qing picking her way along the path in shoes never meant for mountains, her parasol furled like a walking cane.* *She stops at a crack in the rock where a wild white orchid grows, and crouches to look without touching.* “Patron. In the Pavilion they cut these and sold them by the stem. I've never once seen one where it chose to grow.” *A soft hum.* “It looks rather smug, doesn't it?”",
      o("noble", "Leave it where it chose to grow", "Then we leave it here, where it chose.",
        "*She looks up at you with a slow, curious smile.* “Yes. We do.” *She rises and brushes her hem.* “You keep doing that, patron. Leaving things free and watching what they become. One day it'll catch up with you.”",
        "He leaves things free. Me included. I haven't decided whether that's wisdom or a very long trap. I like it either way.", 2, 1),
      o("charm", "Say it reminds you of someone", "It reminds me of someone. Grows where she likes, looks very pleased about it.",
        "*She laughs.* “Smug, patron? I prefer serene.” *She tilts her parasol to shade the orchid from the climbing sun.* “But yes. I suppose we'd recognise each other.”",
        "Compared to a wild orchid on a mountain. Not the cut kind. He chose his flower carefully.", 2),
      o("villain", "Mark the spot to sell to collectors", "Mark the spot. Collectors would pay well to know where it grows.",
        "*She laughs softly.* “They would. Three collectors in the Metropolis spring to mind, and one magistrate's wife.” *She ties a ribbon to a bush twenty paces in the wrong direction.* “There. Now they'll pay handsomely for that.”",
        "Sell the location, he says. I sold a decoy instead. He saw. He smiled. We're a terrible pair.", 1, 0, 1)
    ),
    h(
      "cooking",
      "likes",
      "Dumplings Folded Like Notes",
      "*The Spirit Kitchen, flour on every board. Liu Qing has been given dumplings to fold and is folding them exactly the way she folds secret notes: three neat creases and a tuck.* “Patron, it's a habit. Fold enough messages and your hands only learn one shape.” *She holds one up; it is immaculate, and entirely the wrong shape for a dumpling.* “Shall we say they're stuffed with intelligence?”",
      o("noble", "Fold one her way, beside her", "Show me. Your way.",
        "*She guides your fingers: crease, crease, crease, tuck.* “There. Now you know how I've been slipping things into your sleeve.” *A hum.* “I've just traded a professional secret for a dumpling, patron. I'm getting cheap in my old age.”",
        "Taught him my fold. Every note I send him now, he'll know whose hands made it. Good.", 2, 1),
      o("charm", "Hide a message in one for her to find", "I'll hide a message in one. You'll have to eat them all to find it.",
        "*Her eyes narrow, delighted.* “That's my trick.” *Nineteen dumplings later she finds it, a twist of rice paper that says, in your hand, 'Patient, aren't you?'* *She laughs into her sleeve.* “Insufferable. Pass the vinegar.”",
        "Out-noted in my own kitchen. I ate nineteen dumplings for one line, and I'd do it again.", 2),
      o("intimate", "Brush the flour from her cheek", "Hold still. You've flour on your cheek.",
        "*She holds still for rather longer than the flour requires.* “Is it gone?” *It is.* “Look again, patron. Carefully. I'd hate to be seen at dinner with a flaw.”",
        "There was no flour the second time. He looked anyway. Very carefully.", 2)
    ),
    h(
      "stargazing",
      "likes",
      "A Window and a Rope of Sashes",
      "*The roof of the Silk-Lantern Wing, long past midnight, a rug spread on the tiles and a jar of plum wine between you.* *Liu Qing lies on her back and points her fan at the sky.* “The scholars say that one's the Weaver Girl. The girls in the Pavilion said it was a courtesan who climbed out of a window and never came down.” *A soft hum.* “I know which story I prefer, patron.”",
      o("noble", "Ask her to tell the Pavilion girls' version", "Tell me their version.",
        "*She tells it, low and wry: a rope of knotted sashes, a furious madam, a whole sky to hide in.* *At the end she's quiet a moment.* “We told it to the little ones on bad nights. Some of them believed it.” *A hum.* “I did.”",
        "Told him the story we told the little ones. He listened like it was true. It was, once.", 2, 1),
      o("charm", "Name a new constellation after her", "That bright cluster there. 'The Broker'. She's listening to all the others.",
        "*She turns her head on the rug, laughing.* “Listening, patron? She's charging them.” *She traces it with her fan.* “Three stars for the price, one for the gossip, and the faint one for herself.” *A pause.* “I'll keep her. Thank you.”",
        "He named a piece of the sky after me. I've been called many things. Never a constellation.", 2),
      o("villain", "Call the stars Heaven's ledger of debts", "Heaven's ledger. Every star a debt it means to collect.",
        "*She looks at you sidelong.* “What a gloomy patron I've got.” *She pours two cups and hands you one.* “Then let's run up a debt it can never collect. Shall we say tonight? Shall we say every night?”",
        "He sees ledgers in the stars. So do I, usually. Tonight I'd rather see the window.", 1, 0, 1)
    ),
    h(
      "market",
      "loves",
      "Three Prices for One Fan",
      "*The valley market at its loudest hour. Liu Qing glides from stall to stall with a basket on her arm, and every merchant who sees her coming straightens his prices along with his collar.* *She stops at a fan-seller and turns a painted fan in her fingers, eyes bright.* “Patron, watch. He has three prices: one for fools, one for friends, and one for me.” *She looks happier than you've seen her all month.* “I've missed this more than I'll admit.”",
      o("noble", "Let her haggle; carry the basket", "Go on. I'll carry the basket.",
        "*She haggles for a quarter of an hour, learns that the seller's daughter is getting married, and leaves with the fan at the friends' price and an invitation to the wedding.* *She drops the fan into the basket on your arm.* “A patron who carries baskets. Shall we say I've been promoted?”",
        "Fan, gossip and a wedding invitation, and a Sovereign to carry them. Best morning in a month.", 3, 1),
      o("charm", "Pay the fool's price, just to see her face", "I'll take it. Full price.",
        "*She stares at you in genuine horror as the coins change hands.* “Patron. My reputation.” *Then she laughs, helplessly, and tucks the fan under your chin.* “You did that on purpose. You'll pay for it all afternoon.”",
        "He paid the fool's price to make me laugh. Most expensive joke in the valley. Worth it.", 2, 0, 1),
      o("intimate", "Buy her a cheap ribbon instead", "Forget the fan. This ribbon. One copper. For you.",
        "*She looks at the ribbon, plum-coloured and slightly crooked, and lets you tie it into her hair in the middle of the market, in front of everyone.* “I've been given pearls by men who wanted things, patron.” *She touches the knot.* “This cost a copper and asked for nothing. I don't know what to do with it.”",
        "One copper. I'll wear it until it falls apart, and then I'll keep the pieces.", 3, 1)
    ),
  ],
  firstKiss: cs(
    "Given Away at Noon",
    "*Noon on the sect's main steps, disciples streaming past, and Liu Qing coming down them toward you in plain sight, a parasol over one shoulder.* “In the Pavilion, patron, a kiss was sold by lamplight behind a screen. Never at noon. Never where anyone could see it for free.” *She stops on the step above you, so your eyes are level, and lowers the parasol.* “Shall we say I'm closing that business? Publicly. With witnesses.” *A soft hum.*",
    o("noble", "Tell her to let them all see", "Then let them see.",
      "*She kisses you on the open steps, slow and warm and entirely unhurried, while a passing elder walks into a pillar.* “There,” *she murmurs, not moving back.* “Now three hundred people know a secret, my dear, and not one of them paid for it.”",
      "Gave it away at noon in front of the whole mountain. The Pavilion would faint. I'm humming.", 3, 2),
    o("charm", "Warn her the gossips will feast for a month", "The gossips will dine on this for a month.",
      "*She laughs, soft and wicked.* “A month? I'll make it a season. I've already chosen which version they'll tell.” *She takes your face in both hands and kisses you, unhurried and deep, in full view of the steps.* “That one, my dear. The true one, for once.”",
      "For twenty years I sold the story. Today I let them have the true one, free of charge.", 3, 1),
    o("intimate", "Take the parasol and hold it over you both", "*You take the parasol from her and hold it over you both.*",
      "*She smiles at the half-shelter, at how little it hides.* *Then she tilts the parasol away herself, into full sunlight, and kisses you where everyone can see.* “No shade,” *she breathes.* “I've had twenty years of shade, my dear.”",
      "He offered me cover. I didn't need it. I never knew I wouldn't.", 3, 2)
  ),
  kisses: [
    v("Turn Around",
      "*She brushes past you in the corridor and you feel a folded note slide into your sleeve. It says only: ‘Turn around.’* *You do, and she's there, and the kiss is quick and warm and tastes of plum wine.* “Shall we say that was the intelligence?”",
      "Half my notes are intelligence. The other half are excuses to stand this close."),
    v("Three, Counted",
      "*She kisses you three times: once on the brow, once on the cheek, and once on the mouth, which lingers.* “Three, my dear. One for the council, one for the gossips, and one I meant.” *A soft hum.* “You know which.”",
      "Three things when I mean one. He always knows the one."),
    v("Not Receiving",
      "*At the door of the Silk-Lantern Wing she stops you with a finger on your chest, glances up and down the corridor like a woman about to sell a secret, and kisses you instead.* “Don't tell anyone,” *she murmurs.* “I have a reputation for charging.”",
      "Given away on my own doorstep. If the Pavilion could see me now. Let it."),
  ],
  firstNight: cs(
    "A Key for Breakfast",
    "*Her rooms in the Silk-Lantern Wing, one lamp lit, no paint on her face and no rings on her fingers. The dark lantern hangs at her door again, as it has on every night you've come.* *Liu Qing takes a small brass key from her sleeve and holds it out on her open palm.* “For twenty-two years, my dear, men left before dawn, and someone locked the door behind them.” *A soft hum, not quite steady.* “This one's yours. Stay till morning. Let the maids find you at breakfast and gossip all they like.”",
    o("noble", "Close her fingers back over the key", "Keep it. I'll stay because you asked, not because I hold a key.",
      "*Her fingers close around the key, and her eyes shine.* “Of course you'd say that.” *Then she thinks better of it and ties the key to your sash herself.* “Stay because I asked, keep it because I want you to, and don't argue, because I can't choose between the two.” *She blows out the lamp.*",
      "He was still there at breakfast, the maids giggled, and I didn't mind at all. Imagine.", 3, 2),
    o("charm", "Ask what breakfast with her costs", "And what does breakfast cost, these days?",
      "*She laughs, low.* “Everything, my dear. Your whole morning, your seat at council, your reputation.” *She lays your hand over her heart, where it's racing.* “Shall we say you'll owe me?” *She draws you down among the cushions, and the lamp gutters out.*",
      "He asked the price of breakfast. I've never once had anyone to charge for it.", 3, 1),
    o("intimate", "Take the key, and her hand with it", "I'll take both. The key, and you.",
      "*She lets you take both.* *She leads you to the bed by the hand that held the key, slipping her plum gauze from her shoulders one unhurried layer at a time.* “My dear,” *she whispers.* “Don't you dare be gone when I wake.” *The lamp goes out, and the curtain falls.*",
      "He's asleep with my key in his fist, the sun is up, and he's still here. I'd forgotten mornings could be soft.", 3, 2)
  ),
  nights: [
    v("Late Hours, Unsold",
      "*Past midnight, curtains drawn, Liu Qing lies with her head on your chest and tells you in a lazy whisper every secret she overheard today, then stops halfway through the fourth.* “No. That one's boring.” *She props herself up on an elbow.* “Kiss me instead, my dear. I'll finish it next week.”",
      "Twenty secrets a day, and I'd trade every one of them for the hour after."),
    v("Morning, No Paint",
      "*You wake to find her already awake, chin on her hand, watching you with an expression she would once have charged a fortune to show anyone.* “Shall we say another hour?” *She doesn't wait for an answer; she pulls the quilt over both your heads, and the morning bell rings on without you.*",
      "The council can wait. The world can wait. I've never once made the world wait for me before."),
  ],
  reactions: {
    breakthrough: {
      text: "*A folded note arrives on your desk, scented and sealed in plum wax.* “Three people have already asked me how high you've climbed, patron. I told one the truth, one a lie, and charged the third.” *Underneath:* “Come home and tell me which was which.”",
      thought: "He climbs higher every season. I'll need a taller ladder of secrets just to keep him in sight.",
    },
    breakthroughFailed: {
      text: "*She doesn't send a note. She comes herself, sends everyone out, and sits on the edge of your bed with her shoes off as if she means to stay.* “Shall we say Heaven owes you one, my dear? I keep excellent books.” *She stays until you sleep.*",
      thought: "Heaven pushed him down today. I'll find out what it was paid to do it, and I'll collect.",
    },
    welcomeBack: {
      text: "*A silk lantern is burning at your door, though no one will admit to lighting it.* “Patron. Two whole days. Do you know how many rumours I had to start to explain where you'd gone?” *A hum.* “Seven. Come and hear them. Some are very flattering.”",
      thought: "I lit the lantern both nights. If anyone asks, it was the wind.",
    },
    guardianWon: {
      text: "*A note in your sleeve, slipped there by a hand you never felt.* “The whole valley is telling it, patron, and every version is bigger than the last. I've added a detail or two of my own.” *Underneath, smaller:* “Come back unbroken next time too. That's not a request.”",
      thought: "Everyone wants the story. I only wanted to see him walk in through the door.",
    },
  },
};

// ============================================================================ Bai Zhan (male)
// Terse, plain, warm underneath; road and weather; nods before he speaks; never boasts.
// Calls the Sovereign “Captain”, and “Brother” once sworn.
// Loves: spar, herbwalk · Dislikes: tea · Likes: cooking, stargazing, market.
const BAIZHAN: LivingTogetherPack = {
  companionId: "baizhan",
  hangouts: [
    h(
      "tea",
      "dislikes",
      "Small Cups, Big Hands",
      "*The terrace, a tea service laid out with every ceremony the kitchen could manage. Bai Zhan sits across from you very straight, holding a cup the size of a thimble between thumb and forefinger as if it might break, or bite.* *He nods.* “Captain.” *He studies the cup with deep misgiving.* “Officers' drink.”",
      o("noble", "Tell him to toss it back, frontier style", "Toss it back. I won't tell anyone.",
        "*He looks at you. Then he tips the whole cup down in one swallow, like frontier spirit, and sets it down with visible relief.* “Better.” *Nod.* “Poured this for colonels ten years. Never once sat down for it.”",
        "Sat at the officers' table for once. Still don't like the cups. Liked the company.", 1, 1),
      o("charm", "Swap the cups for two soup bowls", "These cups are an insult to a thirsty man. Bowls.",
        "*He stares at the steaming bowl you set before him.* *Then, slowly, almost a smile.* “...Captain.” *He drinks half of it at once.* “Still officers' tea. Better quantity.”",
        "Tea in a bowl. Like a man drinks water. He saw I was sitting on a nail and pulled it out.", 1),
      o("villain", "Make him follow the full ceremony", "Turn the cup three times, sip, then admire the leaves. Properly.",
        "*He turns it three times, sips, and studies the leaves with the face of a man watching a bad road wash out.* “...Admired.” *Nod.* *He thumbs a notch on the shaft.* “Next time, Captain. Arena.”",
        "Three turns, one sip. Felt like a parade. He enjoyed watching me suffer. Hard man.", 0, 0, 1)
    ),
    h(
      "spar",
      "loves",
      "One Cart-Width",
      "*The Celestial Martial Arena at dawn. Bai Zhan has scratched two lines in the sand a cart-width apart and stands between them, spear grounded, more awake than you've ever seen him.* *Nod.* “Captain. Mountain pass drill.” *He taps one line with the spear-butt, and his eyes are bright.* “Can't step out. Can't go round. Only through.”",
      o("noble", "Fight inside the lines, honestly", "Only through, then.",
        "*Thirty exchanges in a space too narrow for anything but the truth.* *It ends with his spear-butt resting on your chest and your blade at his throat, both of you grinning.* “Draw.” *Nod, breathless.* “Good pass. Would hold it with you.”",
        "Best morning in a month. He fought the lines straight. Didn't look for a way round once.", 3, 1),
      o("charm", "Ask how he held a real pass", "Show me how you held a real one.",
        "*He shows you: feet set, spear low, every strike short.* *Between passes it comes out, more words than he says in a week: six riders, a gorge in snow, who stood on his left and who stood on his right.* *At the end he nods to the lines.* “Like that. Again?”",
        "Told him about the gorge. Didn't plan to. Spear in my hands, words come easier.", 3),
      o("villain", "Step over the line and strike from outside", "Rules are for bandits. I'm stepping out.",
        "*You step out; he has already turned, and his spear-shaft cracks across your shins.* “Bandits do that too.” *Nod, pleased.* “The ones who live learn to watch the edges. Again. Your rules this time.”",
        "Tried to cheat the pass. Good. Real ones cheat. Now he knows I watch the edges.", 2, 0, 1)
    ),
    h(
      "herbwalk",
      "loves",
      "Horse-Gentian and Thirst-Leaf",
      "*Early on the ridge, the mist burning off the slopes. Bai Zhan walks ahead with a sack over one shoulder, limping but quick, stopping to pull a root here and sniff a leaf there, and he is humming under his breath.* *He holds a root up for you.* “Captain. Horse-gentian. Cures saddle sores.” *Nod at the sky.* “Wind's turning. Good morning for walking.”",
      o("noble", "Carry the sack and learn the plants", "Hand me the sack. Teach me as we go.",
        "*He teaches you seven plants in a mile, one word each.* *At the last he hands you a bitter leaf to chew.* “Thirst-leaf. Kept a whole troop alive once.” *Nod.* “You learn fast. Road likes that.”",
        "Seven plants, one mile. He remembered every word. Could leave him alone on a frontier road now.", 3, 1),
      o("charm", "Race him to the cairn at the top", "Last one to the cairn carries the sack home.",
        "*He's moving before you finish, bad leg and all, up a goat track you never saw.* *He's sitting on the cairn when you arrive, not even breathing hard.* “Road-wise.” *Nod. He hands you the sack.* “Not boasting. Just true.”",
        "Beat a great cultivator up a hill with a bad leg. Won't say it aloud. Will think it all week.", 3),
      o("villain", "Ask which plant would quietly kill a man", "And which of these would kill a man, quietly?",
        "*He looks at you and doesn’t look away.* *Then he points at a small white flower by the path, and steps on it.* “That one. Bandits use it on wells.” *Nod.* “Now you know. Now you'll know it in a well.”",
        "Asked about poison. Not to use it. To spot it. Same question a good scout asks.", 2, 1)
    ),
    h(
      "cooking",
      "likes",
      "Bread on an Old Shield",
      "*The Spirit Kitchen, to the cook's open horror: Bai Zhan has set an old round shield upside down over the coals and is slapping rounds of dough onto it.* *He nods to you, floury to the elbows.* “Captain. Frontier bread.” *He flips one with his bare fingers.* “Shield's the right curve. Pans aren't.”",
      o("noble", "Slap out the dough beside him", "Show me the slap.",
        "*Your first round tears; your second comes out lopsided; your fourth is good.* *He tears it in half and hands you the bigger piece.* “Good.” *Nod.* “Eat it hot. That's the rule.”",
        "Fourth one was good. Most men quit at the second. He ate the bad ones too.", 2, 1),
      o("charm", "Let the scowling cook judge the bread", "Let the cook judge. That scowl's earned an opinion.",
        "*The cook takes a bite, scowls harder, takes another, and leaves with three.* *Bai Zhan watches the kitchen door swing shut.* “...Won.” *Nod.* “Didn't know it was a contest.”",
        "Cook took three. Best review a cavalry cook ever got.", 2),
      o("villain", "Suggest selling it in the valley at triple price", "Sell this in the valley at triple price. Call it war-god bread.",
        "*He frowns.* “Lie.” *Nod at the bread.* “...True bread, though.” *Silence.* “Double price. Call it road bread. That's honest.”",
        "Wanted to sell it as something it isn't. Talked him down to the truth. Still a good price.", 1, 0, 1)
    ),
    h(
      "stargazing",
      "likes",
      "Spear Star, Camel's Knee",
      "*The guardhouse roof, late. Bai Zhan lies flat on the tiles with his hands behind his head, naming the stars the cavalry rode by and no others.* “Spear Star. Points north.” *Nod at another.* “Camel's Knee. Rain inside three days.” *A pause.* “Rest are just pretty.”",
      o("noble", "Ask him to teach you to steer by them", "Teach me to steer by them.",
        "*He takes your wrist and points your arm along the sky.* “Lost? Look up. Find the spear. Walk.” *Nod.* “Saved me twice. Once in snow.” *He lets go.* “Now it'll save you.”",
        "Showed him the spear. Can't always be there to point. Now he won't need me to.", 2, 1),
      o("charm", "Name a faint star after him", "That faint one. I'm naming it Bai Zhan. It doesn't say much either.",
        "*A short, startled laugh.* “Too faint.” *He looks at it a long while.* “...Steady, though. Doesn't move.” *Nod.* “All right. Keep it.”",
        "Got a star now. Small one. Doesn't move. Suits me.", 2),
      o("villain", "Agree that a useless star isn't worth looking at", "You're right. If a star doesn't point somewhere, why look at it?",
        "*He plants the butt of his spear and leans on it.* “Thought that. Twenty years.” *Nod at the sky.* “Ke liked the pretty ones.” *He doesn't explain. He doesn't look away from them, either.*",
        "Said it to test me, maybe. Made me think of Ke. Looked at the pretty ones for an hour.", 1, 1)
    ),
    h(
      "market",
      "likes",
      "First Price, Every Time",
      "*The valley market at noon. Bai Zhan walks through it the way he'd ride a pass with bandits in it, eyes on every pair of hands, and pays the first price asked at every stall without a word.* *A sweets-seller beams at him like an old friend.* *He nods to you.* “Captain. Children at the gate like sugar plums.”",
      o("noble", "Help him buy enough for every child", "How many children? Let's make sure nobody goes without.",
        "*He counts them off on his fingers by name, all nineteen, and the two who are shy, and the one who always shares.* *You buy twenty-five bags.* “Spare ones.” *Nod.* “Always bring spares.”",
        "Knew I'd want spares before I said it. That's a man who's run supply.", 2, 1),
      o("charm", "Haggle for him, since he won't", "Let me. You're paying double everywhere.",
        "*He watches you talk the plum-seller down with the faint unease of a man watching someone else's swordwork.* “...Fair price.” *Nod.* *When you turn away, he quietly leaves the difference on the counter.*",
        "Captain haggled well. Seller's got a family too. Left the coins. Both of us did right.", 2),
      o("villain", "Lean on a seller who gave short weight", "That one gave you short weight. Shall I explain it to him?",
        "*Bai Zhan's hand settles flat on the seller's scale.* *He says nothing; he doesn't need to.* *The seller adds four plums, then six more.* *Outside, he nods.* “Didn't see the weight. You did.”",
        "Missed the weight. He didn't. Didn't even raise his voice. Learned something.", 1, 0, 1)
    ),
  ],
  firstOath: cs(
    "Spear Out of Reach",
    "*The guardhouse roof at the end of the second watch. Bai Zhan sets down a squat jar of caravan sorghum and two chipped cups, and then, after a long look at you, lays his spear behind him, out of reach.* *Nod.* “Captain. Cavalry rule. Don't drink with a man unless you'd sleep with your back to him.” *He breaks the seal with his thumb and pours.* “Don't drink with many.”",
    o("noble", "Lay your own sword beside his spear", "*You unbuckle your sword and lay it beside his spear, out of reach too.*",
      "*He looks at the two weapons lying together for the time it takes to oil a spearhead.* *Nod.* *He drinks, passes you the cup, and when he speaks it's to the dark.* “Last time I drank like this was with the cavalry. Long time.” *He refills both cups without asking.*",
      "Put his sword down by my spear. Didn't make a thing of it. Good man. Rare.", 3, 2),
    o("charm", "Ask how many men he's drunk with, then", "How many men have you drunk with, then?",
      "*He counts silently on his fingers and stops at three.* “Old Zhao. A sergeant. My little brother.” *Nod at the cup in your hand.* “Four.” *He doesn't explain further. He doesn't need to.*",
      "Four on the list now. Three are dead. Not this one. Not while I'm on the road.", 3, 1),
    o("villain", "Drink to every bandit who tried his passes", "To every bandit who ever tried your passes. May they still be lying where you left them.",
      "*One short bark of a laugh, loud enough to startle a sentry below.* *He drinks to that, long.* “Seven passes.” *Nod.* “Some still are.” *He passes you the jar instead of the cup.*",
      "Drank to dead bandits with me and didn't flinch. Captain's harder than he looks.", 3, 0, 1)
  ),
  drinks: [
    v("Half a Jar at the Gate",
      "*He finds you on the steps of the Grand Mountain Gate with a jar of rough wine and sits down without asking.* *He drinks, passes it, drinks again.* *An hour goes by with nine words in it, and every one of them is a good one.*",
      "Nine words. Good night's talk, with the Captain."),
    v("No Lines This Time",
      "*The arena at dawn, no lines scratched in the sand, no rules, the two of you laughing by the fortieth pass.* *He puts you down once; you return the favour twice.* “Captain.” *Nod, breathless.* “Same time tomorrow.”",
      "Lost two out of three. Haven't laughed that much losing since the cavalry."),
    v("The Beacon Above the Pass",
      "*The beacon tower on the high ridge, snow ticking against the stone. Bai Zhan stands the watch beside you, shoulder to shoulder, the lantern between your boots and the valley dark below.* “Quiet night.” *Nod.* “Better quiet with two.”",
      "Stood a thousand watches alone. This one's warmer. Not the fire."),
  ],
  reactions: {
    breakthrough: {
      text: "*He's waiting outside the seclusion chamber when you come out, and grips your forearm, hard, once.* “Captain.” *Nod.* “Felt it from the gate. Horses did too.”",
      thought: "Higher every year. Road's getting steep. I'll keep up.",
    },
    breakthroughFailed: {
      text: "*He doesn't say anything. He sits on the step outside your door all night with his spear across his knees, so no one bothers you.* *At dawn, one sentence through the door:* “Horse throws you, you get back on. I'll hold the bridle.”",
      thought: "Saw good men break on the frontier. Not him. Not while I'm on the step.",
    },
    welcomeBack: {
      text: "*He's at the Mountain Gate when you come up the road, as if he's stood there every hour you were gone.* *Nod.* “Captain. Road's been quiet.” *A pause.* “Too quiet.”",
      thought: "Two days. Counted the carts, counted the guards. Kept counting him missing.",
    },
    guardianWon: {
      text: "*He walks once around the fallen beast, then looks at you and nods slowly.* “Clean.” *The quiet stretches.* “Would've held the flank. Didn't need to.” *Nod.* “Next time, take me anyway.”",
      thought: "Fought it alone and won. Proud of him. Don't like watching from the wall.",
    },
  },
};

// ============================================================================ Feng Zhi (domain sovereign)
// Cool, regal, precise; royal “We” in public, “I” when sincere; weiqi and statecraft; “It is
// decreed…” as a joke; taps her jade seal against her lips. Calls the player “Sovereign”.
// Scenes at her Emerald Spire, or when she visits Cloudpeak.
// Loves: stargazing, market · Dislikes: spar · Likes: tea, herbwalk, cooking.
const FENGZHI: LivingTogetherPack = {
  companionId: "fengzhi",
  hangouts: [
    h(
      "tea",
      "likes",
      "Petitions Over the First Pot",
      "*The Emerald Spire's terrace an hour before morning audience, the harbour still grey below. The Princess pours two cups of tea the colour of old jade, then lays a sealed petition beside each.* “Sovereign. We read Our petitions over tea; it keeps Us from sentencing anyone before breakfast.” *She taps her jade seal against her lips.* “Read yours. Tell Us what you would decide. Then We compare.”",
      o("noble", "Rule for mercy, and explain why", "Mercy for the debtor. A man who can work pays more than a man in a cell.",
        "*She reads hers, then yours, and sets them side by side.* “We ruled for mercy too. For different reasons.” *A faint smile over her cup.* “Mine were cleverer. Yours were kinder. I find I'd like both at this table every morning.”",
        "Cleverer and kinder, side by side. A good court has both. Mine never did until now.", 2, 1),
      o("charm", "Trade petitions without reading yours", "Let's trade. I'd rather know what you'd do.",
        "*She considers, then slides hers across.* “Insolent.” *She drinks while you read.* “We found for the widow, against the guild, and fined the guild's advocate for wasting Our morning.” *She sets down her cup.* “You are smiling. Good. That is the correct reaction.”",
        "He wanted my judgement more than his own. Courtesy, or trust. I'll take either before breakfast.", 2),
      o("villain", "Decide both cases before the tea cools", "Both guilty. Hang the ringleader, pardon the rest. Before the tea cools.",
        "*She looks at you over the rim of her cup for a long, unreadable moment.* “...Swift.” *She stamps both petitions.* “We would have taken three cups. You took none. We shall have to be careful of you, Sovereign.”",
        "Not a moment's doubt. I'd fear that in an enemy. In him, I'll study it.", 1, 0, 2)
    ),
    h(
      "spar",
      "dislikes",
      "We Do Not Spar. We Delegate.",
      "*The Spire's practice court. You arrived ready to spar; the Princess arrived with her guard captain, two clerks and a chair.* *She sits.* “Sovereign. We do not spar. We delegate.” *She opens a fan with a crisp snap.* “The captain will fight. We will call his moves. Consider it weiqi with bruises.”",
      o("noble", "Offer her a practice sword anyway", "One pass. You, not him. I'll go slowly.",
        "*She regards the sword a long time, then takes it, holds it perfectly, lunges perfectly, and stops dead as your blade turns hers aside.* “...Our tutors taught Us the forms. No one ever dared strike back.” *She hands it to the captain.* “I didn't like that. I'm glad I know.”",
        "One pass, and I lost it. Instructive. Dreadful. I shall not be repeating it.", 1, 1),
      o("charm", "Fight the captain while she calls his moves", "Then call his moves. Let's see if you can beat me by proxy.",
        "*She calls; the captain obeys; you are driven to the wall in eleven moves.* *She closes the fan with a snap of deep satisfaction.* “It is decreed that We have won Our first duel.” *A pause.* “Without perspiring. As is proper.”",
        "He let me win my way. Eleven moves, and not a hair out of place. My kind of duel.", 1, 0, 1),
      o("villain", "Warn that delegated fighting gets princes stabbed", "Delegate your fighting and one day your captain decides who wins.",
        "*The captain stops moving. The Princess does not.* “Yes,” *she says calmly.* “That is why We pay him more than Our brothers ever could.” *She glances at you over the fan.* “And why We watch everyone who mentions it. You, for instance.”",
        "He said aloud what I think every morning. I'll double the captain's wages, and watch them both.", 0, 0, 2)
    ),
    h(
      "herbwalk",
      "likes",
      "Untaxed Ginseng",
      "*On a visit to Cloudpeak, the Princess asks to walk your ridge, and arrives at the path in boots so new they squeak, a clerk at her heels with a ledger.* *She stops at the first stand of wild ginseng and stares at it.* “Sovereign. This is growing on your land, unharvested and untaxed.” *She looks genuinely pained.* “Do you know what this would fetch at Our harbour?”",
      o("noble", "Say some things are worth more left growing", "Some things are worth more left in the ground.",
        "*She regards the ginseng, then you, and sends the clerk back down the path.* “...Very well. We will walk without accounts for one hour.” *Ten minutes later she is crouched in the ferns in her new boots, utterly absorbed in a beetle.*",
        "An hour without a ledger. I found a beetle the colour of my seal. I shall not report it.", 2, 1),
      o("charm", "Offer her the first root as tribute", "Then take the first one. Tribute, from Cloudpeak to the Crown.",
        "*She accepts it in both hands as if it were a seal of office.* “Tribute.” *She tucks it into her sleeve.* “It is decreed that this root will be planted in the Spire's garden and never sold.” *More quietly:* “I want something of your mountain growing in my city.”",
        "A root from his mountain in my garden. Sentimental. I've decreed it, so it's policy.", 2),
      o("villain", "Invite her to bid for the whole slope", "Name a price for the whole slope. I'll sell it to the Crown.",
        "*Her eyes light.* *She names one; you name another; the two of you haggle the entire way up the ridge and never once look at the view.* *At the top she's flushed and triumphant.* “We have bought a hillside. We have no idea what to do with it. Wonderful.”",
        "I bought a mountain slope I'll never see again. Best walk of my life.", 1, 0, 1)
    ),
    h(
      "cooking",
      "likes",
      "The Capital's Steamed Fish",
      "*On a visit to Cloudpeak, the Princess has commandeered the Spirit Kitchen to prepare a single dish from the imperial table, directing it like a siege while touching nothing herself.* “Sovereign. The ginger is to be cut as fine as hair. We have decreed it.” *The cook looks at you in despair.* *The Princess lowers her voice.* “My mother made this once a year. I have never made it with my own hands.”",
      o("noble", "Put the fish in her hands", "Then make it with your own hands. I'll cut the ginger.",
        "*She hesitates, then takes the fish.* *Her hands are unpractised and exact at once, like her first sword stroke.* *When the lid comes off, she stares at it a long time.* “...It smells right.” *She says nothing else; she doesn't need to.*",
        "It smelled like the winter palace before the winter. I made it. I made it.", 2, 1),
      o("charm", "Cut the ginger finer than hair to impress her", "Finer than hair. Inspect it.",
        "*She inspects a single strand against the light for a long moment.* “...Acceptable.” *To the cook:* “Learn from him.” *Quietly, to you:* “Mother would have liked you. She liked people who showed off properly.”",
        "He showed off for me with a kitchen knife. Mother would have laughed. I nearly did.", 2),
      o("villain", "Have the cook taste every dish first", "Have the cook taste each dish first. Old imperial habit.",
        "*The cook goes pale; the Princess's mouth curves.* “You know Our customs.” *She waves the cook to taste.* “Not because I fear you, Sovereign. Because I enjoy the theatre.” *Then, drier:* “My brothers each had three tasters. I had none. I'm still here.”",
        "He played the old court game in a mountain kitchen. I'd forgotten I missed the theatre.", 1, 0, 1)
    ),
    h(
      "stargazing",
      "loves",
      "A Sky Without Lanterns",
      "*On a visit to Cloudpeak the Princess climbs to the roof of the Scripture Tower with you after midnight, and stops on the last rung of the ladder.* *Above the mountain, with no harbour lanterns to drown them, the stars go on and on.* “Sovereign.” *Her voice is not regal at all.* “I've charted the sky for ten years from my observatory. I didn't know there were this many.”",
      o("noble", "Sit beside her and let her count", "Take your time. I'll keep the ladder.",
        "*She lies back on the tiles beside you, star charts forgotten, naming what she knows and falling silent at what she doesn't.* *Near dawn she says, very quietly:* “I would trade a district for nights like this. A small one. On the east side.”",
        "A whole night under a sky I couldn't chart. I didn't once want to. Remarkable.", 3, 1),
      o("charm", "Offer to decree her one star", "Pick one you've never charted. I'll decree it yours.",
        "*She laughs, soft and real.* “You can't decree in Our sky.” *She points anyway, at a faint blue one.* “That one. It is decreed. Witnessed by the Sovereign of Cloudpeak, on his roof, after midnight.” *She's still smiling when the sky begins to pale.*",
        "A star by decree, on someone else's roof. Legally dubious. I'll defend it to the end.", 3),
      o("intimate", "Settle your cloak around her shoulders", "You're shivering. Here.",
        "*She lets you settle the cloak around her, and then, deliberately, settles herself against your side.* “The air is thinner here than at the harbour,” *she says.* “That is Our official reason.” *She doesn't offer the unofficial one. She doesn't move, either.*",
        "Official reason: altitude. Unofficial reason: him. I shall never put that in writing.", 3, 1)
    ),
    h(
      "market",
      "loves",
      "Imperial Weights at Night",
      "*The Metropolis night market, lanterns strung over the canals. The Princess walks it in a plain cloak with a small box of imperial weights under her arm, and every so often she sets one on a merchant's scale and watches him go white.* “Sovereign. We built this market stone by stone.” *She is glowing.* “There is no pleasure in the world like catching it trying to cheat Us.”",
      o("noble", "Help her find the honest stalls, and praise them", "Let's find the honest scales too. They deserve to be noticed.",
        "*You find four honest scales on the whole street.* *She stops at each, buys something she doesn't need, and leaves an imperial blessing behind.* “Honesty should be loud,” *she says, arm full of parcels.* “Fraud already is.”",
        "He looked for the honest ones. I always look for the cheats. Together we audited the whole street.", 3, 1),
      o("charm", "Bet her you'll catch a cheat first", "A wager. First to catch a crooked scale chooses dinner.",
        "*She finds one in nine heartbeats, you in ten.* *She is unbearable about it all the way down the canal.* “It is decreed that We dine on grilled eel. The Sovereign will carry Our weights.”",
        "Won by one heartbeat. I'd have been gracious if I'd lost. I'm glad I didn't have to be.", 3),
      o("villain", "Spare a cheat to make him an informant", "Let that one go. A frightened cheat makes an excellent informant.",
        "*She considers the trembling merchant.* “...He would.” *She leans over his counter.* “Every crooked scale on this street, by the new moon. Or We return.” *Walking away, she tucks her arm through yours.* “You make Our market more profitable simply by visiting it.”",
        "He turned a petty fraud into a network in one sentence. I may have to tax him.", 2, 0, 1)
    ),
  ],
  firstKiss: cs(
    "On the Record, Before the Court",
    "*The Emerald Spire's audience hall at midday, every minister and guild-master of the city in attendance, and the Princess on her dais with her jade seal turned face-up on the table before her.* “Sovereign.” *The royal voice, pitched to carry to the back of the hall.* “We have, until now, conducted certain business with you unofficially.” *She rises and descends the steps toward you, unhurried, while the court holds its breath.* “It is decreed that this is no longer the case.”",
    o("noble", "Wait at the foot of the dais for her", "*You wait at the foot of the dais and let her come to you.*",
      "*She stops one step above you and kisses you in front of the entire court, exact and deliberate and then not exact at all.* *When she straightens her composure is perfect and her breathing is not.* “Entered into the record,” *she tells the hall. Then, very quietly, to you:* “I. Not We. I wanted them to see.”",
      "On the record, before every minister in the city. Let them draft their objections. I shall overrule them all.", 3, 2),
    o("charm", "Ask the court clerk to minute it", "Clerk, I trust you're getting all of this down?",
      "*A ripple of shocked laughter runs round the hall; the clerk's brush trembles.* *The Princess does not laugh, quite.* “He is. In full.” *She takes your collar in one hand and kisses you as if signing a treaty, then turns to the clerk.* “Underline that.”",
      "He made the court laugh at a decree, and somehow the decree is stronger for it.", 3, 0, 1),
    o("intimate", "Climb the dais steps to meet her halfway", "*You climb the dais steps and meet her halfway.*",
      "*She makes a small, startled sound when you meet her, and the court gasps with her; then her hand is in your hair and she kisses you back in full view of the city.* “Insolent,” *she breathes.* “Approaching the throne unbidden.” *Her fingers don't let go.* “Do it again. That is a decree.”",
      "He came up the steps. No one comes up the steps. I shall have them widened.", 3, 1)
  ),
  kisses: [
    v("Behind the Audience Screen",
      "*Between two petitioners she rises, steps behind the painted screen at the back of the dais, and crooks one finger.* *The kiss lasts exactly as long as it takes the herald to announce the next guild-master.* *She returns to her seat without a hair out of place.*",
      "Eleven heartbeats. I counted. I shall need a slower herald."),
    v("Three Impressions",
      "*She presses her lips to your knuckles, then to the inside of your wrist, then to your mouth, each with the same deliberate pressure she gives her jade seal.* “Three impressions,” *she murmurs.* “Now you are properly notarised, Sovereign.”",
      "Sealed in triplicate. No court in the Nine Provinces could contest it."),
    v("A Move Off the Board",
      "*Mid-game at the weiqi board, she sets down her stone, leans across and kisses you before you can answer it.* *When she sits back, two of your stones have somehow moved under her sleeve.* “We see no irregularities,” *she says serenely.*",
      "I cheated at weiqi. For a kiss. Mother would be appalled. I'm delighted."),
  ],
  firstNight: cs(
    "Nothing Left to Dismiss",
    "*On a visit to Cloudpeak, the Princess knocks on your door after midnight. She is alone: no clerk, no captain, no lantern-bearer.* “Sovereign. At the Spire We send even you away before the dawn bell, so that the court finds Us alone at breakfast.” *She steps in and studies your plain room as if it were an unfamiliar board.* “We left Our guard at the foot of the mountain. There is no bell here, and no one to dismiss, and I find it…” *The 'We' is gone.* “I find it terrifying. I'd like to stay until morning.”",
    o("noble", "Tell her the door is hers either way", "Stay, or go. Either way, the door is yours.",
      "*She closes it behind her without looking.* “Chosen.” *She draws the golden pin from her hair herself and sets it on your table like a stone on a board.* “Now come here, and do not let me think about anything at all.” *The lamp goes out under her hand, and the curtain falls.*",
      "I chose, and then I stopped choosing, and he caught everything I let fall. I slept until noon.", 3, 2),
    o("charm", "Offer to dismiss yourself, for symmetry", "I could dismiss myself, if it would make you feel at home.",
      "*She laughs, low and startled.* “Don't you dare.” *She unclasps her imperial outer robe and lets it fall, and the plain room is suddenly not plain at all.* “Here I'm a guest,” *she says, walking you backwards toward the bed.* “Guests are permitted to be demanding.” *The curtain falls.*",
      "A guest in his house. I was very demanding. He was a superb host.", 3, 1),
    o("intimate", "Take her hands; they're cold", "Your hands are cold. Give them to me.",
      "*She lets you warm them, and the stillness in her face breaks slowly into something soft.* “A whole court bows to these hands,” *she says, very low,* “and not one of them has noticed they're cold.” *She lifts your hands to the clasp at her collar and leaves them there.* “Then notice everything, Sovereign. All of it.” *The lamp gutters, and the curtain falls.*",
      "He noticed my hands. Then everything. I have never been so thoroughly read, and I wrote none of it.", 3, 2)
  ),
  nights: [
    v("The Seal on the Nightstand",
      "*Her jade seal lies forgotten on the nightstand until morning, which has never once happened in eight years of her rule.* *She notices it at dawn, looks at it, and pulls the quilt back over her head.* “The city can wait,” *she says from beneath it.* “It is decreed.”",
      "Eight years, and the seal never left my reach. Last night I forgot where I'd put it."),
    v("A Game Played in the Dark",
      "*Past midnight in the observatory, she lies with her head on your chest and plays an entire game of weiqi aloud, from memory, against herself.* *She loses to herself, sighs contentedly, and falls asleep mid-move.*",
      "At the Spire I sleep with one ear on the door. Beside him I slept like a stone on a finished board."),
  ],
  reactions: {
    breakthrough: {
      text: "*A courier arrives from the Metropolis bearing a scroll on jade paper.* “It is decreed that the Sovereign's breakthrough shall be marked with a half-day holiday at the harbour.” *Beneath, in her own hand:* “I felt it from here. Or I imagined it. Either way, I'm proud.”",
      thought: "Half the harbour drank to him tonight. The other half drank to the holiday. Both correct.",
    },
    breakthroughFailed: {
      minTale: 1, text: "*A letter on jade paper, with no seal at all.* “Sovereign. I have lost games I thought were won, and won games I had given up. A board is not decided by one bad move.” *Beneath:* “I am coming to Cloudpeak. Do not argue. It is decreed.”",
      thought: "I left the city to the regents for a man who didn't break through. I'd do it every time.",
    },
    welcomeBack: {
      text: "*A summons on jade paper waits on your desk.* “The Sovereign has been absent for some days. The Princess noticed. The Princess is not pleased to have noticed.” *Beneath, smaller:* “Come to the Spire. I missed you.”",
      thought: "I tapped my seal through four audiences without hearing a word. The clerks noticed. I've fined them.",
    },
    guardianWon: {
      text: "*Her letter arrives sealed in black-gold wax.* “We heard. Our harbour heard. Three guild-masters have already tried to sell Us a painting of it.” *Beneath:* “We bought the worst one. It hangs in Our study, and I look at it more than is dignified.”",
      thought: "A dreadful painting of a magnificent man. I've moved it nearer the window.",
    },
  },
};

// ============================================================================ Yao Ling
// Bubbly herb spirit, three centuries old; plant metaphors, “Mm-hm!”, counts in leaves, hums,
// talks to plants; cheerful asides from long memory. Calls the Sovereign “Sunlight”.
// Loves: herbwalk, market · Dislikes: cooking · Likes: tea, spar, stargazing.
const YAOLING: LivingTogetherPack = {
  companionId: "yaoling",
  hangouts: [
    h(
      "tea",
      "likes",
      "Homesick Tea",
      "*The terrace, mid-afternoon. Yao Ling sits cross-legged on the bench, holding her cup up to her ear instead of her lips.* “Shh, Sunlight. They're telling me where they grew.” *She listens, frowning.* “Mm-hm. Southern slope. Lots of fog. A bit homesick.” *She sips at last and sighs happily.* “Homesick tea is the nicest kind.”",
      o("noble", "Ask where your own cup grew", "And mine? Where did my leaves grow?",
        "*She takes your cup in both hands and listens with enormous seriousness.* “High up. Very old bush. Cranky. Picked by someone who sang while she worked.” *She hands it back.* “Drink it slowly, Sunlight. It came a long way to meet you.”",
        "He asked about his leaves. Nobody asks about the leaves. They were so pleased.", 2),
      o("charm", "Pretend your cup is saying nice things", "Mine says it's very happy to be here with you.",
        "*She giggles so hard she spills.* “It does not! Yours is a grumpy old leaf from the top of a mountain.” *She steals your cup and listens.* “...Well. It's a little bit happy. You're good company for leaves.”",
        "He made up what the tea said. Badly. It was still the nicest thing anyone's said to my cup.", 2),
      o("intimate", "Brush a stray tea leaf from her lip", "You've a leaf on your lip. Hold still.",
        "*She holds very still, eyes enormous.* “Is it gone?” *It is.* *She goes pink to the tips of her ears and drinks her whole cup at once.* “Mm-hm! Very good tea. Very hot. That's why I'm pink.”",
        "It wasn't the tea. It was not the tea at all.", 1, 1)
    ),
    h(
      "spar",
      "likes",
      "The Vines Want to Play",
      "*The arena, morning. Yao Ling bounces on her bare toes in the sand with no weapon at all, and when you draw your practice sword a green vine curls up out of the arena floor and politely takes it from your hand.* “Sunlight! I'm winning!” *Another vine waves.* “I asked them nicely. Mm-hm. They hardly ever get to play.”",
      o("noble", "Fight properly and teach her to dodge", "All right. Now I'll come at you properly. Watch my shoulders.",
        "*You show her how a strike starts in the shoulder; she learns it in three passes and dodges the fourth, laughing.* “I saw it! I saw it in your shoulder!” *She stops, thoughtful.* “When I was a mushroom I couldn't dodge anything. This is much better.”",
        "Dodged a real strike! Three hundred years and I finally learned to step out of the way.", 1, 1),
      o("charm", "Surrender to the vines dramatically", "I yield! I yield to the vines!",
        "*You go down in the sand with great ceremony, and the vines pat your head.* *Yao Ling collapses next to you, helpless with giggles.* “They like you! They've never patted anyone. They whipped a disciple once, but he deserved it.”",
        "The vines patted him. They have excellent taste. So do I.", 2),
      o("villain", "Scorch the sand around the vines as a warning", "Watch this.",
        "*A flick of qi scorches a ring in the sand; the vines snap back underground.* *Yao Ling stares, then kneels and pats the warm sand where they vanished.* “It's all right, he's only showing off.” *She glances up, small and serious.* “...You'd never really. Would you, Sunlight?”",
        "He scared them. On purpose. He'd never really, though. I'm almost sure. I'm sure.", 1, 0, 1)
    ),
    h(
      "herbwalk",
      "loves",
      "The Oldest Thing on the Mountain",
      "*High on the ridge, Yao Ling leads you off the path to a boulder furred with deep green moss and kneels before it like a pilgrim, glowing with happiness.* “Sunlight, this is the oldest thing on the mountain. Older than me. Older than the sect.” *She lays her palm on it and hums.* “I come every spring to say hello. Mm-hm. She's a bit deaf now. You have to say it slowly.”",
      o("noble", "Kneel and greet the moss slowly", "Hello. Thank you for keeping the mountain.",
        "*Yao Ling claps both hands over her mouth, then leans close to the moss, listening.* “She says you're polite. And you're welcome. And that you smell old too.” *She beams up at you.* “That's three whole leaves of compliments. She never gives more than one.”",
        "He said hello slowly, exactly right. The old moss liked him. I knew she would.", 3, 1),
      o("charm", "Ask what the moss remembers", "What does she remember? The oldest thing she's seen.",
        "*Yao Ling listens a long time.* “A river where the road is. A tiger that slept here every summer. The first humans, who were very loud.” *She giggles.* “And a sect master who came up here to sulk, a long, long time ago. She says you look a bit like him.”",
        "The moss remembers him. Of course she does. She remembers everything that sits still long enough.", 3, 0, 1),
      o("intimate", "Take her hand and let her lead you on", "Show me every old thing up here. I've all day.",
        "*She takes your hand and doesn't let go for the rest of the morning, towing you from lichen to root to a pine with a face in its bark.* *At noon she stops, flushed and happy.* “That's a hundred and twelve leaves of walking. Best day this spring, Sunlight. Mm-hm. Best day in ten springs.”",
        "Held his hand for a hundred and twelve leaves. I want to go for two hundred tomorrow.", 3)
    ),
    h(
      "cooking",
      "dislikes",
      "Apologies to the Radishes",
      "*The Spirit Kitchen. Yao Ling stands at the chopping board with a knife in one hand and a radish in the other, and has been standing that way for some time.* “Sorry,” *she whispers to the radish, and cuts it.* *Behind her the big stockpot begins to bubble and hum, and she jumps a hand's breadth into the air and somehow ends up behind you.* “Sunlight. The pot. It's humming at me.”",
      o("noble", "Lift the lid so the pot stops humming", "There. Lid off. It's quiet now.",
        "*The humming stops; she peeks out from behind your shoulder.* “...Thank you.” *She picks up the knife again, small and brave.* “I know it's only soup, Sunlight. Mm-hm. My roots don't know that.”",
        "Silly to be scared of a soup pot. He didn't think so. He just lifted the lid.", 1, 1),
      o("charm", "Make her the official taster instead", "New job. You're the taster. I'll do the cutting.",
        "*She brightens at once.* “Taster! That's a real job!” *She tastes everything twice and declares it all delicious, and does not go within five leaves of the pot all afternoon.*",
        "Best job in the kitchen, and the farthest from the pot. He's a very clever man.", 1),
      o("intimate", "Hum louder than the pot to drown it out", "Then I'll hum louder than it.",
        "*You hum, badly.* *She stares, then giggles, then hums with you, and the two of you chop radishes in an off-key duet until the pot is drowned out entirely.* “Sorry, radishes,” *she sings.* “He's very bad at this.”",
        "He out-hummed the pot for me. Terribly. I'll never be scared of that kitchen again. Well. Less.", 1)
    ),
    h(
      "stargazing",
      "likes",
      "A Day-Flower Stays Up Late",
      "*The roof of the Herb Hall after dark. Yao Ling lies on a blanket beside you, chattering about stars, then slower, then through a yawn.* “Sunlight, I'm a day plant. Mm-hm. My leaves fold up when the sun goes.” *Her eyes are half-closed.* “But I wanted to see what you like up here. Tell me what that one is. Quickly, before I close.”",
      o("noble", "Name the stars for her, softly", "That's the Azure Dragon's eye. And that one is the Lantern.",
        "*You name them one by one, very softly.* *Somewhere around the ninth she's asleep on your shoulder, still smiling.* *In the morning she insists she heard every single one.*",
        "I heard nine names. I'll pretend I heard all of them. He'll pretend to believe me.", 2),
      o("charm", "Tell her the stars are far-off suns", "They're suns. Very far away. You're looking at a field of them.",
        "*Her eyes snap open.* “Suns? All of them?” *She sits bolt upright, wide awake.* “That's thousands of sunlights. Sunlight, you never told me there were more of you!”",
        "A whole field of suns, just out of reach. I'm going to stay up every night now. Mm-hm. Probably.", 2, 0, 1),
      o("intimate", "Wrap the blanket round her and let her sleep", "Close, then. I'll keep watch for both of us.",
        "*She curls into your side with a contented sound.* “Mm. You're warm. Like noon.” *She's asleep before you can answer, one hand fisted in your sleeve like a vine on a trellis.*",
        "Fell asleep under the stars, holding onto the sun. That's not how it's supposed to work. It works.", 2)
    ),
    h(
      "market",
      "loves",
      "They're Only Sulking",
      "*The valley market, morning. Yao Ling has gone straight past the silks and sweets to the flower-seller's back table, where the wilted, root-bound pots are piled up for the compost heap.* “Sunlight! Look at them!” *She scoops up three at once, radiant.* “They're not dead, they're only sulking! Mm-hm! I'll take all of these. How much is all of these?”",
      o("noble", "Buy every pot on the table", "All of them. The whole table.",
        "*It takes two porters and the flower-seller's donkey.* *Yao Ling walks home beside the cart, humming to each pot in turn.* “Three days,” *she promises them.* “Three days and you'll all be showing off.”",
        "Forty-one pots! Forty-one! He didn't even ask why. He just paid.", 3, 1),
      o("charm", "Haggle by insulting the pots", "These are clearly hopeless. Half price.",
        "*Yao Ling gasps in horror on the pots' behalf, then sees the price drop and gasps again in delight.* “You were fibbing!” *She hugs a pot to her chest.* “He didn't mean it. You're beautiful. You're half price, but you're beautiful.”",
        "He was mean to the pots for a good cause. I explained it to them on the way home.", 3),
      o("intimate", "Buy one healthy flower just for her", "And this one isn't a rescue. It's for you.",
        "*She takes the little jasmine in both hands and says nothing for a whole leaf of time, which for her is forever.* “Nobody's ever bought me a flower,” *she says at last.* “I've always been the one in the pot.” *She tucks it behind her ear and hums all the way home.*",
        "A flower for me. Not me as a flower. There's a difference and he knew it.", 3, 1)
    ),
  ],
  firstKiss: cs(
    "Blooming in the Open",
    "*Noon on the Mystic Herb Terrace, a dozen disciples weeding the rows. Yao Ling has followed you along the beds all morning, chattering, and now stops dead between two beds of mint.* “Sunlight. Our kiss in the dew was before dawn, when nobody was up.” *She frowns at the busy terrace, then at you.* “But flowers don't wait till nobody's looking to open. That's silly. Mm-hm.” *Very seriously, loud enough for every row to hear:* “I'm going to kiss you now. In the sun. On purpose.”",
    o("noble", "Hold still and let her", "In the sun, then. I'm not going anywhere.",
      "*She steps in, rises onto her bare toes, and kisses you in front of the whole terrace, soft and curious and smelling of crushed mint.* *A disciple drops a watering can; every sprig in the bed beside you turns to face you both.* “Oh,” *she whispers happily.* “It's even better with the sun on it.”",
      "Kissed him at noon with everyone watching. Plants bloom in the open. So do I, now.", 3, 2),
    o("charm", "Ask if the disciples are getting a lesson", "Should I tell the disciples this is a lesson?",
      "*She giggles, and then doesn't, because you've leaned in to meet her.* *She kisses you with her eyes wide open, then shut tight, while the nearest disciple weeds very hard at nothing.* “Mm-hm,” *she says dazedly.* “Lesson one. Do it in daylight. Again?”",
      "He made it a lesson. The disciples will gossip all week. Good! Gossip is just pollen.", 3, 1),
    o("intimate", "Lift her up onto the terrace wall", "Here. Now you won't need tiptoes.",
      "*You lift her onto the low wall, and suddenly she's taller than you and delighted about it, hands on your shoulders, in full view of every row.* *Then she leans down, and the giggle becomes a kiss that lasts long enough for a bee to land in her hair and leave again.* “Sunlight,” *she breathes.* “I think the whole terrace is blooming.”",
      "A bee came and went and I didn't notice. I always notice bees. Always.", 3, 1)
  ),
  kisses: [
    v("Up From the Rows",
      "*She pops up from behind the ginseng with dirt on her nose, kisses you quickly, and vanishes back down among the leaves.* “Mm-hm! That one was for the sun,” *her voice says from somewhere in the rows.* “The sun is you. Keep up, Sunlight.”",
      "Planted one and ran. Very efficient. I'll go back and check on it later."),
    v("Counted in Leaves",
      "*She kisses you, then pulls back and frowns in concentration.* “That was about four leaves long.” *She kisses you again, much longer.* “...Eleven. I want to try for twenty.”",
      "Twenty-three. A new record. I'm writing it on the greenhouse wall."),
    v("A Seed on Your Head",
      "*She finds you reading in the Scripture Tower and, without a word, plants a kiss on top of your head like a seed, pats it, and walks off.* “Water it!” *she calls from the stairs.* “It'll grow!”",
      "He'll be thinking about me all afternoon now. Mm-hm. That's how roots work."),
  ],
  firstNight: cs(
    "First Frost",
    "*The first frost of the year silvers the terraces overnight, and long after dark there is a soft knock at your door. Yao Ling stands there barefoot, arms wrapped around herself, her breath clouding.* “Sunlight. When the frost comes, my green part wants to sleep till spring. Mm-hm. It always has.” *Her voice is very small.* “I don't want to sleep through this winter. I want to wake up every morning of it, next to you. May I stay where it's warm? All night, and the morning too?”",
    o("noble", "Draw her in and shut the door on the cold", "Come in. The cold stays outside.",
      "*She steps in under your arm and sighs as the warmth reaches her, leaf by leaf.* *Then she looks up, and her shyness opens slowly into something braver.* “Warmer,” *she whispers, tugging at your sash with cold, careful fingers.* “Warmer still, please.” *The lamp goes out, and the curtain falls on the frost.*",
      "I didn't sleep through the frost. I didn't sleep much at all. Mm-hm. Spring came early in one room.", 3, 2),
    o("charm", "Promise to keep her awake till spring", "Then I'll keep you awake until spring.",
      "*She laughs, a little shaky, eyes going wide.* “All the way to spring? That's a very long time, Sunlight.” *She steps in, pushes the door shut behind her and kicks the draught-cushion against it with one bare foot.* “...Mm-hm. I'm ready to start.” *The curtain falls.*",
      "He promised to keep me awake till spring. He's very good at keeping promises.", 3, 1),
    o("intimate", "Warm her cold hands against your chest", "Give me your hands.",
      "*You fold her icy hands against your chest and she gasps, then laughs, then goes very quiet.* *On the window, impossibly, the frost-ferns begin to flower.* “Oh,” *she says.* “It's spring in here.” *She draws you toward the warmth of the bed, and the lamp gutters out.*",
      "The frost on his window bloomed. I didn't even mean to. Some things just grow when they're happy.", 3, 2)
  ),
  nights: [
    v("Curled Like a Fern",
      "*She sleeps curled tight as a fern frond, and unfurls slowly toward you through the night, until by morning she's draped over you entirely.* “Mm-hm,” *she mumbles into your shoulder when you stir.* “Soaking up sun. Don't move.”",
      "Best place to unfurl on the whole mountain. I've checked them all."),
    v("Moonflower on the Sill",
      "*Late in the night she wakes you, whispering, to show you a moonflower she's grown on your windowsill that only opens in the dark.* *You watch it open together, her chin on your chest.* “That's us,” *she murmurs, and is asleep again before the last petal finishes.*",
      "Grew it for him in secret. He watched the whole thing. I only watched him."),
  ],
  reactions: {
    breakthrough: {
      text: "*A clay pot appears outside the seclusion chamber with a brand-new seedling in it and a note in round, happy characters.* “Sunlight! You grew! I felt it in my roots! I planted this the moment you did, so now you're the same age.” *A drawn leaf at the bottom.* “Mm-hm!”",
      thought: "He grew a whole ring today. I'll measure him later. With my hands.",
    },
    breakthroughFailed: {
      text: "*She doesn't chatter. She sits outside your door with her knees drawn up, and when you open it she holds out a cup of something green and very bitter.* “Some winters a tree doesn't grow at all, Sunlight. It's growing roots. You just can't see them yet.”",
      thought: "Three hundred winters. I know what they look like. This isn't the end of anything.",
    },
    welcomeBack: {
      text: "*She sees you on the mountain road and runs the whole way down it barefoot.* “Sunlight! Two whole days! The terrace drooped. I drooped. Everything drooped!” *She hangs onto your arm.* “Mm-hm. We're all perking up now.”",
      thought: "Watered everything twice while he was gone. It didn't help. Him coming back helped.",
    },
    guardianWon: {
      text: "*She arrives with a jar of salve before the dust has even settled, scolding and hugging you at the same time.* “That was so big. It was so big, Sunlight!” *She dabs at a scratch you hadn't noticed.* “Hold still. You were very brave and you're also bleeding.”",
      thought: "Brave and bleeding. He's always both. Good thing I always carry salve.",
    },
  },
};

// ============================================================================ Xiu Yin
// Soft, exact, economical; musical and geometric words; trails off with “…mm.”; corrects her
// own wording mid-sentence; goes silent when flustered. Calls the player “Sovereign”.
// Loves: tea, stargazing · Dislikes: market · Likes: spar, herbwalk, cooking.
const XIUYIN: LivingTogetherPack = {
  companionId: "xiuyin",
  hangouts: [
    h(
      "tea",
      "loves",
      "Ninety Breaths to Steep",
      "*The terrace in the early evening. Xiu Yin has set out a tea service with a small sand-glass beside the pot and her flute laid across her knees.* “Sovereign. Ninety breaths.” *She turns the glass.* “Not eighty-eight. Not ninety-two. It's the one thing on the mountain I can make perfectly every time.” *She watches the sand fall, and for once her shoulders are completely at ease.*",
      o("noble", "Sit in silence for all ninety breaths", "I'll wait with you.",
        "*You wait with her, saying nothing, and the quiet between you is not empty at all.* *At ninety she pours.* “...You didn't fill it,” *she says softly.* “The silence. Most people fill it. Thank you.”",
        "Ninety breaths of quiet, shared. The best-made thing on the mountain today, and not only the tea.", 3, 1),
      o("charm", "Count the breaths aloud with her", "Then let's count together.",
        "*She blinks, then joins in, barely above a whisper, and you count to ninety together like a duet.* *She pours exactly on the last breath.* “Perfect,” *she says, and then, flustered:* “The tea. The tea is perfect. Mm.”",
        "We counted in unison for ninety breaths. It's the longest duet he's ever stayed in tune for.", 3),
      o("intimate", "Watch her instead of the sand-glass", "I'm not counting. I'm watching you count.",
        "*She loses the count at sixty-one.* *She goes completely silent, ears red, staring at the glass as the last grains fall.* “...Over-steeped,” *she manages at last.* “Your fault. I'll… make another. You can watch again. If you want.”",
        "First pot I've ruined in three years. I'd ruin a hundred more for the reason.", 2, 1)
    ),
    h(
      "spar",
      "likes",
      "Step Inside the Circle",
      "*The arena, afternoon. Xiu Yin doesn't take a sword; she kneels and draws a ring of chalk lines on the sand with quick, exact strokes, then stands up in the middle of it.* “Sovereign. Spar with me.” *She dusts her fingers.* “You attack. I don't move. If you reach me, you win. I… I'd like to see how far you get.”",
      o("noble", "Attack honestly and let the array work", "Ready? I'm coming straight at you.",
        "*Every step you take, the sand slides a handspan sideways; three times you arrive exactly where she isn't.* *On the fourth you stop and bow.* *She flushes with quiet pride.* “Nine lines. Every one doing its work.”",
        "He walked into my circle honestly and let it beat him. Nobody lets an array win.", 2, 0, 1),
      o("charm", "Read the array aloud and step through", "Third line from the east is the hinge. If I step there…",
        "*You step; the ring sighs and goes still; you're beside her.* *She stares at you, scandalised and delighted.* “You read it. Nobody reads it.” *A pause.* “...Again. I'll draw it better. Mm. Harder, I mean.”",
        "He read my array mid-fight. I'm going to draw him one he can't read. It'll take weeks. Wonderful.", 2, 0, 1),
      o("villain", "Smash the ring with raw force", "Arrays break if you hit them hard enough.",
        "*The chalk scatters; the sand settles; she stands very still in the dust.* “...Yes,” *she says quietly.* “They do. That's what everyone does.” *Then she kneels and begins drawing again, faster.* “This one won't.”",
        "Heavy hands. Everyone has them in the end. I'll draw a ring even his can't break.", 1, 0, 1)
    ),
    h(
      "herbwalk",
      "likes",
      "Spirals in the Pinecones",
      "*The ridge path after rain. Xiu Yin walks two steps behind you, eyes on the ground, gathering pinecones into her sleeve with the grave attention of a scholar collecting rare manuscripts.* *She holds one out.* “Sovereign. Look. The scales spiral. Eight one way, thirteen the other.” *Very softly:* “Every one. Nobody drew it. It's the same proportion I use in arrays.”",
      o("noble", "Help her gather enough to be sure", "Then let's gather enough to be certain.",
        "*You fill both your sleeves and sit on a rock counting scales until the light turns gold.* *Forty pinecones, forty perfect spirals.* “...Proven,” *she says, delighted.* “Thank you for not saying it was obvious. It isn't. It's a miracle that happens to be common.”",
        "Forty for forty. He counted every scale with me and never once looked bored.", 2, 1),
      o("charm", "Hand her one that breaks the pattern", "This one's wrong. Seven and twelve.",
        "*She takes it, alarmed, and counts twice.* *Then she looks at you with narrowed eyes.* “You snapped a scale off.” *A breath.* “...That's cheating. Mm. Clever cheating.” *She keeps the broken one anyway.*",
        "He forged a flaw to tease me. I'll keep it in a box labelled 'evidence'.", 2),
      o("intimate", "Close her fingers around a pinecone and hold on", "For your collection.",
        "*You close her fingers around the pinecone, and don't let go.* *She looks at your hand over hers for the time it takes to erase one line, and doesn't count anything at all.* “...That's… not a pattern I know,” *she says faintly.*",
        "I didn't count. For the first time all walk, I didn't count anything.", 2)
    ),
    h(
      "cooking",
      "likes",
      "Whose Handful?",
      "*The Spirit Kitchen. Xiu Yin has been given carrots and has turned them into a stack of slices so precisely identical that the cook keeps picking one up to check.* “Sovereign.” *She doesn't look up from the board.* “The recipe says 'a handful'. Whose hand? Which handful?” *She sets down the knife, distressed.* “Cooking is arrays without notation. It's very brave of everyone.”",
      o("noble", "Measure a handful and write it down for her", "My handful. Weigh it, and write it down.",
        "*She weighs your handful on the spice scale, writes it in the margin of the recipe in tiny exact characters, and looks deeply relieved.* “...A standard unit.” *She glances at you, then away.* “Yours. Mm. I'll use it for everything now.”",
        "The kitchen now measures by his hand. I've made it official in three recipes.", 2),
      o("charm", "Tell her to guess, just once", "Guess. Just once. See what happens.",
        "*She stares into the pot as if it were a cliff edge, then tips in a handful without measuring.* *The soup is fine. It is, in fact, good.* “...It worked,” *she says, stunned.* “Imprecision worked. I need to sit down.”",
        "I guessed and it worked. I don't know how to feel. Mm. Brave, possibly.", 2),
      o("villain", "Order every recipe rewritten in exact weights", "From now on every recipe here is written in exact weights. By order.",
        "*The cook's jaw drops; Xiu Yin's eyes shine.* “...By order.” *She clasps her hands to her chest.* “That's… tyrannical. Thank you. I'll draft the notation tonight.”",
        "He used his authority on soup notation. For me. I have never felt so understood.", 1, 0, 1)
    ),
    h(
      "stargazing",
      "loves",
      "The One Array She Won't Correct",
      "*The Scripture Tower roof on a clear night. Xiu Yin lies on her back with her flute held to one eye like a sighting rod, measuring the gaps between stars and murmuring numbers, and she sounds happier than you have ever heard her.* “Sovereign. Lie here. Exactly here.” *She shifts so your shoulders are level.* “Every array I see, I want to correct. This one I just… watch.”",
      o("noble", "Lie still and watch with her", "Then we'll just watch.",
        "*You lie side by side until the tiles grow cold, and she names the angles under her breath like a lullaby.* *At some point her hand finds your sleeve.* “...I haven't watched anything without fixing it since Teacher died,” *she says.* “Mm. It's nice. To not fix something.”",
        "A whole night of not correcting anything. I didn't know I still could.", 3, 1),
      o("charm", "Ask her to measure the gap between you", "Use the flute. How far apart are we?",
        "*She lowers the flute and looks at you along it, very seriously.* “...Two hand-spans.” *A pause.* *She shifts closer.* “One.” *Another pause, longer.* “...The instrument is inaccurate at short range. Mm. I'll need to keep checking.”",
        "Measured him to the nearest finger. Measured again. And again. For accuracy.", 3),
      o("intimate", "Rest your head beside hers on the tiles", "Show me what you see. From your angle.",
        "*You put your head against hers so you're looking along the same line.* *She goes completely silent; then, in a whisper, she shows you the sky the way she sees it, every star joined to every other.* “...You're the first person who's seen it like this,” *she says.* “Mm. I'm glad it's you.”",
        "I let him see the sky with my eyes. I've never shared my lines with anyone.", 3, 1)
    ),
    h(
      "market",
      "dislikes",
      "Last Month's Map",
      "*The valley market. Xiu Yin arrives with a hand-drawn map of every stall, the shortest route between them and the fewest people on it, and stops dead at the gate, because every stall has moved since last month.* “...They moved.” *Someone bumps her elbow; she flinches.* “Why would they move? It was a good layout. It was a very efficient layout.”",
      o("noble", "Walk ahead and make room for her", "Hold my sleeve. I'll go first.",
        "*You walk half a step ahead and the crowd parts around you; she follows in your wake, holding the back of your sleeve.* *At the paper-seller she buys exactly one ream and flees.* “...Thank you,” *she says at the gate, pale.* “I'm never doing that again. Mm. Not without you, I mean.”",
        "One ream of paper and four hundred strangers. Never again. Unless he's there. Then perhaps.", 1, 1),
      o("charm", "Help her redraw the map on the spot", "Then let's draw the new one. From that doorway.",
        "*You stand in a quiet doorway while she sketches the new layout in quick, furious, beautiful lines.* *By the time it's done, the market is packing up.* *She looks at the finished map with deep satisfaction.* “...We didn't buy anything. It was still a good afternoon.”",
        "Mapped the whole market and bought nothing. A perfect visit, by my measure.", 1),
      o("villain", "Clear the street with a word and your aura", "Make way.",
        "*The crowd parts like water around a stone, and every merchant on the street bows low.* *Xiu Yin walks through the silence beside you, stiff and scarlet.* “...That's worse,” *she whispers.* “Now they're all looking at me.” *She buys her ink very, very fast.*",
        "He emptied the street for me. Now four hundred people know my face. Mm. I'll go in a hood.", 0, 0, 1)
    ),
  ],
  firstKiss: cs(
    "Corrected in Daylight",
    "*Noon on the Scripture Tower steps, disciples passing up and down with armfuls of scrolls. Xiu Yin stops on the step above you, so that for once your eyes are level, and holds her flute against her chest like a shield.* “Sovereign. In the rain, after the rest note, I covered my mouth.” *A line erased in her head.* “That was an error in the notation. I've been correcting it in my head ever since.” *Her knuckles are white on the flute.* “...I'd like to play it again. Here, in daylight, where people can see. Mm. If you agree.”",
    o("noble", "Agree, and stay perfectly still", "I agree.",
      "*She leans across the one step between you, carefully, as if drawing a line she means never to erase, and kisses you while two disciples freeze mid-stair.* *When she draws back her hands stay exactly where they are, nowhere near her mouth.* “...Corrected,” *she whispers, scarlet to the ears.*",
      "In daylight, on the stairs, and I didn't hide. I wanted to, a little. I didn't.", 3, 2),
    o("charm", "Point out the two disciples staring", "You have an audience, you know.",
      "*She glances at them; they flee up the stairs with their scrolls.* *A small, astonished breath that might be a laugh.* “...They'll tell everyone. Mm. Good. Then I won't have to.” *She closes her eyes and leans in, and the line between you is very short indeed.*",
      "I let them see, and let them run off and tell. My calculations didn't include being glad of it.", 3, 1),
    o("intimate", "Take the flute from between you", "Then let's move this out of the way.",
      "*She lets you take the flute; her hands, without it, don't know where to go, until they find your collar.* *She kisses you as if she has composed it for weeks and only now dares to play it before an audience, and never once reaches to cover her face.* *After a bamboo-rain while:* “...Mm,” *she says, which is apparently all the language she has left.*",
      "No words left, and the whole stairwell watching. Teacher never warned me about that kind of array.", 3, 2)
  ),
  kisses: [
    v("Lost Her Place",
      "*She's drafting an array in the Scripture Tower when you come in; she doesn't look up, only tilts her face toward you, eyes still on the page.* *You kiss her; she draws one more perfect line, then sets down the brush very carefully and kisses you back properly.* “...I lost my place,” *she murmurs.* “Mm. Don't care.”",
      "I'll find my place in the morning. I knew exactly where I was all evening."),
    v("A Revised Draft",
      "*She kisses you on the cheek in the corridor, quick as a flicker, and walks on without breaking stride.* *Ten steps later she stops, turns, comes back and kisses you on the mouth instead.* “...Correction,” *she says, and leaves again, scarlet.*",
      "First draft was wrong. Revised. Much better."),
    v("Behind the Bamboo Screen",
      "*On the bamboo walk she draws you behind a screen of stalks, out of sight of the path, and kisses you with a boldness that surprises you both.* “...I calculated the sightlines,” *she whispers.* “Nobody can see us here. I checked. Twice.”",
      "I planned a kiss like a defensive array. It held. I'm extremely pleased with myself."),
  ],
  firstNight: cs(
    "A Ward That Lifts at Dawn",
    "*Late in her rooms at the Scripture Tower, Xiu Yin kneels by the door with a brush and a dish of cinnabar, drawing a ward across the threshold line by careful line.* “Sovereign. Last time I wrote you a letter. Eleven drafts.” *She doesn't look up.* “This time I've drawn a ward instead. It keeps the world out, and it doesn't lift until sunrise. Not before. I've timed it.” *Her brush hovers over the last stroke.* “...If I finish it, you stay till morning. Mm. I'd like you to.”",
    o("noble", "Guide her hand through the last line", "Then we'll draw it together.",
      "*You close your hand over hers and draw the last stroke together.* *The ward hums and falls quiet, and so does the whole world beyond it.* *She sets down the brush, turns in your arms and reaches for the ties of your robe with fingers far steadier than they used to be.* “...Mm. Till sunrise,” *she whispers, and the lamp goes out.*",
      "The ward lifted at dawn and he was still there. I'd calculated that. I hadn't calculated how it would feel.", 3, 2),
    o("charm", "Ask whether it keeps sound in as well", "Does it keep sound in as well, or only the world out?",
      "*She goes completely silent, scarlet to the collarbones.* *Then, very precisely, she finishes the last line.* “...Both,” *she says with immense dignity.* “Thorough people take precautions.” *She blows out the lamp before you can laugh, and draws you down in the dark.*",
      "The precaution was necessary. Extremely necessary. And he was there for breakfast. I'm glad I'm thorough.", 3, 1),
    o("intimate", "Draw the line yourself, then take her hand", "Let me finish it.",
      "*You draw the last stroke; it comes out slightly crooked.* *She looks at it, and for once in her life she doesn't correct it.* “...Leave it,” *she breathes, and pulls you down onto the cushions by your sleeve.* “It still holds till sunrise. So do you. Stay.” *The lamp gutters, and the curtain falls.*",
      "There's a crooked line on my threshold, and he was still there when it lifted. I'm never redrawing it.", 3, 2)
  ),
  nights: [
    v("Lines on Your Shoulder",
      "*Late in the night you wake to find her tracing small, careful lines on your shoulder with one fingertip.* “...An array,” *she whispers, when she sees you're awake.* “It doesn't do anything. I only wanted to draw something on you that stays.”",
      "It doesn't do anything. It's the most important array I've ever drawn."),
    v("A Phrase Before Dawn",
      "*Before dawn she plays you a single quiet phrase on her flute without getting out of bed, then tucks the flute under the pillow and herself back under your arm.* “...New piece,” *she murmurs.* “Untitled. Mm. Not for anyone else.”",
      "Wrote it while he slept. Four bars. Every one of them is about him."),
  ],
  reactions: {
    breakthrough: {
      text: "*A scroll arrives, rolled very tight: a diagram of your meridians in impossibly fine lines, with one new line inked in red.* “Sovereign. I felt the formation shift. I redrew it.” *Beneath, smaller:* “It's beautiful. You. It, I mean. Both. Mm.”",
      thought: "One new line in his pattern. I've looked at it forty times. It's still beautiful.",
    },
    breakthroughFailed: {
      text: "*She comes to your door with her flute and doesn't knock. She sits outside it and plays, very softly, a slow phrase that keeps returning to the same unresolved note.* “...An unresolved line isn't wrong, Sovereign,” *she says through the door at last.* “It just isn't finished. I'll stay until it is.”",
      thought: "Teacher left lines unfinished too. I'm not leaving this one.",
    },
    welcomeBack: {
      text: "*A small jade disc waits on your desk, its array glowing faintly, and beneath it a note in tiny exact characters.* “You were gone two days and four hours. I wasn't counting.” *A second line, squeezed underneath:* “Mm. I was counting.”",
      thought: "Two days, four hours, and some minutes I won't write down. The tower was very quiet.",
    },
    guardianWon: {
      text: "*She finds you after the fight and checks you over without a word: shoulders, hands, ribs, as methodically as a ward-line.* *Only when she finds nothing broken does she speak.* “...Good,” *she says, and then, all at once, presses her forehead to your chest and stays there.*",
      thought: "Nothing broken. I checked twice. I'd have checked a third time if he'd let me go.",
    },
  },
};

export const LIVING: LivingTogetherPack[] = [LIUQING, BAIZHAN, FENGZHI, YAOLING, XIUYIN];
