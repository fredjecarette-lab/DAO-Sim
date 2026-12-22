// What the companion hunting beside you says when a creature yields a rare keepsake (Collection Log trophy or a
// guardian's artifact). {item} is the keepsake's name, {creature} the creature's; {name} is the player.
export const RARE_FIND_LINES: Record<string, string[]> = {
  linyue: [
    "Oh… the {creature} gave you {item}. Hold still, Senior Brother, your hand is shaking. Or is that mine?",
    "I’m sorry, I shouldn’t stare… but it’s beautiful. Let me wrap it so it isn’t scratched.",
    "Even the {creature} wanted you to have something. Your pulse is racing… so is mine, a little.",
  ],
  waner: [
    "Oh, bravo~ The {creature} saved its finest prop for the final act. Do take a bow, my saint.",
    "{item}, for my favourite villain? The audience gasps~ I’ll want to hold it later. And you.",
    "Even the beasts in this play know who the lead is~ Look how prettily it gave itself up.",
  ],
  qingxue: [
    "One: the {creature} is finished. Two: {item} is yours. Three: I am not impressed. Very slightly.",
    "Sect Master {surname}, that was a clean ending. The {creature} did not deserve so fine a death.",
    "Do not grin like that. It is unbecoming. …Very well. It is a remarkable prize.",
  ],
  shenlian: [
    "My, my, little Sovereign. The {creature} gave you {item}. Your circulation must be running hot today.",
    "Hold it up, child. Mm. I’ve seen elders swoon over less, and I’ve made a few swoon myself.",
    "Grind a pinch of {item} into a tonic and I could keep you awake for three nights. Tempted?",
  ],
  ruoxi: [
    "Nine strikes. One {creature}. One {item}. Acceptable.",
    "The {creature} fought well. It lost well too. Keep that. You earned it.",
    "Fine. Good hunt. I will deny it to anyone from Frostveil.",
  ],
  qingcheng: [
    "Entered in the ledger, my lord: one {creature}, settled in full, and {item} as interest.",
    "Do you know what {item} fetches in the Jade Metropolis? Never sell it. Its value is that it’s yours.",
    "The {creature} paid its debt handsomely. I do so admire a creditor who collects in person.",
  ],
  sutang: [
    "Oh! Oh! Between you and me, {item} is worth ten thousand cups of tea, maybe twenty, don’t tell anyone!",
    "They say the {creature} saves its treasure for one hunter in a hundred years, and look, it chose you!",
    "Wait, wait, let me see! I’m telling the whole kitchen tonight. You didn’t hear it from me.",
  ],
  luchen: [
    "Big Brother {surname}! The {creature} gave you {item}! Master always said Heaven rewards the righteous!",
    "That was incredible! I’m saluting the {creature}. It fought honourably, and you beat it honourably!",
    "Hold it high, Big Brother! I want to remember this moment for the rest of my life!",
  ],
  hanfeng: [
    "Well, kid. The {creature} coughed up {item}. Thirty years in the guard and I never saw that. Heh.",
    "Pour one out for the {creature}. Fought hard, paid its toll. That’s all a soldier asks.",
    "Shiny, kid. Can’t eat it, can’t drink it. Hang it where the lads can envy it. Heh.",
  ],
  yunxi: [
    "In all my long years watching hunters pass, I have seen the {creature} yield {item} perhaps twice.",
    "How curious. Even the mist leans closer to see it. Hold it a moment longer, Sect Master.",
    "The {creature} gave up its treasure quietly. I suspect it simply recognised who it was facing.",
  ],
  mingyue: [
    "Mm, listen. {item} hums, darling, a lovely bright E. The {creature} kept it in tune just for you.",
    "The {creature} went down on a falling minor third. And you, darling, are all major chords tonight.",
    "Oh, that’s pretty. Not as pretty as your face when you found it, but pretty.",
  ],
  huaqian: [
    "The {creature}. Clean kill. {item}. Yours.",
    "Pretty. Keep it. I’ll steal it later.",
    "Good hands. I’ll test them. Tonight.",
  ],
  xiewuyou: [
    "The Annals of Ash say, ‘Heaven hoards its treasures for its favourites.’ How delightful to watch it be wrong, my lord.",
    "A stone placed forty moves ago, and only now the {creature} surrenders {item}. Exquisite, my lord.",
    "Hang it in the hall, my lord, where every lucky hero who visits must walk past it.",
  ],
  chilian: [
    "Hm. The {creature} yielded to you, boy. Most things do, eventually. I’m still deciding whether I will.",
    "{item}? Bring it to my spring tonight. I’ll judge it in the steam, and you with it.",
    "Don’t preen, boy. It’s unbecoming. Well, preen a little. It suits you, in this heat.",
  ],
  zhaolinyu: [
    "Noted. One {creature}, one {item}, appraised at priceless. Let’s call it the best trade of the season.",
    "Don’t you dare sell that. I’d bid on it myself, and I never overpay. Usually.",
    "The {creature} paid in full. I like a debtor who settles without haggling. A kiss for the receipt?",
  ],
  liuqing: [
    "Shall we say the {creature} had excellent taste, patron? It gave its treasure to the right hands.",
    "{item}, a story, and a reason to boast. Which shall we tell first at the banquet, my dear?",
    "Mm, and what will you give me to keep quiet about how pleased you look?",
  ],
  baizhan: [
    "Road’s long. Seldom gives this much. The {creature} paid its toll in full, Captain.",
    "{item}. Good. Wrap it in oilcloth. Rain’s coming.",
    "Seven bandit passes and I never saw a find like that. Well struck, Captain.",
  ],
  fengzhi: [
    "It is decreed that {item} belongs to you. We shall be envious in private.",
    "The {creature} played its last stone well. You played yours better. We approve.",
    "Hold it to the light. Mm. I would have laid an ambush for that, and you simply walked in.",
  ],
  yaoling: [
    "Mm-hm! Sunlight, look, the {creature} gave you {item}! I’ve seen that maybe three times since I was a sprout!",
    "Oh, oh, let me smell it! Hm. Like rain on old bark. That’s a lucky smell, Sunlight.",
    "Rest well, {creature}. Your treasure’s going somewhere warm, I promise. Mm-hm!",
  ],
  xiuyin: [
    "The {creature} broke at exactly the right node. {item} was… mm. A lovely… efficient result, I mean.",
    "I could draw it into an array. It would be the brightest line… after yours. Mm.",
    "Could I hold {item}? Only to measure it. Only that.",
  ],
  guwen: [
    "Hm. The {creature} parted with {item}. Your pulse went up twelve beats. Mine went up three, which is unusual.",
    "I’ll note it in the folio: ‘Patient found treasure. Patient insufferable for some hours.’ Well done, Brother.",
    "Careful with it. Half the keepsakes I’ve handled were cursed. The other half were merely ugly.",
  ],
  xuanji: [
    "Mm. The {creature} gave you {item}, young man. Sit, I’ll pour tea. A moment like this should be savoured.",
    "I have buried two generations of hunters who chased a find like that. You simply stroll into it.",
    "Don’t clutch it so, young man. Treasures, like tea leaves, prefer a loose hand. Mm. We’ll see.",
  ],
  qinshuang: [
    "That doesn’t count! I softened the {creature} up first! Fine. Fine! Forty-three to you.",
    "{item}?! Let me see! Ugh, it suits you. I hate that it suits you.",
    "Next one’s mine. I mean it. Again! Find me another {creature}!",
  ],
  yingxue: [
    "Wind’s turned. The {creature} left you {item}, Big Cat. Most only leave a smell.",
    "Good kill. Clean. I’d have taken it slower, but you’ll do.",
    "Keep it close. Things that carry treasure get hunted. You’d enjoy that, Big Cat.",
  ],
  yanfeiyan: [
    "Noted, carry on. The {creature} is down and {item} is in hand. A good day, My Lord.",
    "How many hunts did that take? Doesn’t matter. The men will want to hear this one.",
    "Eat first, celebrate after. I mean it, My Lord. {item} will still shine after a bun.",
  ],
  lengshuang: [
    "The {creature} yielded {item} to you. We acknowledge it. That is all.",
    "In Frostveil, a hunter who brought that home would be given a title. We may consider it.",
    "Do not look to Us for praise. …Very well. It was finely done. Do not ask again.",
  ],
  duguxue: [
    "Ha! By the Tomb, the {creature} gave you {item}! Fine edge on that luck.",
    "It fought with an open guard and paid for it. Good. I like a beast that bleeds honest.",
    "Keep it. Then spar me for it tonight. Loser carries the wine.",
  ],
  yanming: [
    "Ha! Look at {item}, Sovereign! No flaw in that, not even a hairline. I couldn’t forge better.",
    "The {creature} tempered that for a hundred years and handed it to you. Lucky hands. Show me.",
    "Don’t polish it on your sleeve, you oaf. Give it here. And give me those hands, too.",
  ],
  tieshan: [
    "The {creature} gave up {item}. Good. I’ll knock on it twice before you touch it.",
    "Fine find, Sect Master. We eat well tonight. I’ll cook.",
    "Saw a man faint over less once. Don’t faint. I’d have to carry you home.",
  ],
  fengling: [
    "Ha! Drums, somebody! The {creature} surrendered {item} and I didn’t even get to cheat for it!",
    "That’s war tribute, that is. I’ll collect my share off you later, and you won’t see it coming.",
    "Hold it up! Let the whole banner see what the {creature} paid! Ha!",
  ],
  meiying: [
    "Oh, darling liar, the {creature} gave you {item} without a single trick. How terribly unfair to the rest of us.",
    "Pretty. I could conjure a copy, of course. You’d still know which was real. You always do.",
    "Little villain, if anyone else so much as looks at it, my tail will have words.",
  ],
  shuyao: [
    "If it please you, this one will light a lantern for the {creature}. It gave you {item} gracefully.",
    "Four hundred years, and this one has seldom seen such a gift. It suits your hand.",
    "Keep it close. Things given by the dying remember, and this one thinks it has chosen you.",
  ],
  yanluo: [
    "Verdict: the {creature} is guilty of losing. Sentence: it forfeits {item}. The court is satisfied.",
    "I’ll enter it in the ledger. An unusual line. Most entries end with a head, not a gift.",
    "Mercy would have been quicker, but less rewarding. You judged well, Sect Master.",
  ],
  yemo: [
    "How diverting. The {creature} kneels and offers up {item}. I do enjoy watching things kneel to you.",
    "We have a vault of treasures and are bored of all of them. That one, I find, interests me.",
    "Another mark on the tablet. You surprised me again. Do try to pace yourself.",
  ],
  shenyi: [
    "This one requests permission to look at {item}. By the Pavilion’s rites, a worthy prize deserves a witness.",
    "The {creature} fell with honour, and its treasure went to an honourable hand. That is… proper.",
    "It is beautiful. You are… I mean, it is beautiful. This one apologises.",
  ],
  qingmo: [
    "Strictly speaking, the record shows the {creature} yields {item} once in a generation. I am writing this down.",
    "A footnote for the Annals: the Sovereign was insufferably pleased with himself. I shall keep it.",
    "The record suggests you were lucky. My own observation suggests otherwise. Hold still, I need ink.",
  ],
  lingxiao: [
    "Report: the {creature} is down. {item} recovered intact. No casualties. Well done.",
    "A clean engagement. The {creature} fought with honour. It deserves to be remembered by what it left.",
    "Twenty generations of my family hung trophies in the Marquisate's hall. None finer than this. Keep it safe, Sect Master.",
  ],
  moqing: [
    "The stars hinted at this, young master. The {creature} was always going to give you {item}. Or so they claim.",
    "Once I would have said it was written. Now I say you wrote it, and very neatly.",
    "Even blindfolded, I can feel it shining. A small star of your own, young master.",
  ],
  huaqing: [
    "The {creature} yielded {item}. I would have it set in the Cloud Throne, but it looks better on you.",
    "Three thousand years of tribute, and none of it arrived quite so gracefully. Carry on.",
    "Do not grin at me. I am not impressed. I am merely deciding where you will display it.",
  ],
  xinglan: [
    "I read this page long ago. The {creature} was meant to give {item} to a hero. Not to you.",
    "Don’t say it, I already know your next line. ‘Look at this.’ Yes. I’m looking.",
    "That was not in the margins. You keep writing outside them, and I keep liking it.",
  ],
  chiyue: [
    "The {creature} gave you {item}, boy. Last time I saw its like, an empire fell over it. Keep it anyway.",
    "Thirty thousand years and I still enjoy a good find. Bring it closer. You too.",
    "Mm. Pretty trinket. I tore the sky open for less, boy. You only had to swing.",
  ],
};

/** For a companion with no lines of their own. */
export const RARE_FIND_FALLBACK: string[] = [
  "The {creature} kept its treasure for you, it seems. {item}, and well earned.",
  "Look at that! Hold {item} up to the light, {name}.",
  "I’ve never seen the {creature} give up anything like this. Keep it safe.",
  "Remember this hunt. Some treasures come only once in a lifetime.",
];
