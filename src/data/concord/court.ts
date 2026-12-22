// The Concord's court (see ./types.ts): all ten realm maidens together. The banquet (all ten sworn, the first time
// every throne sits at one table), the oath before your empty throne (every couple together), the portrait after
// (all ten past the pact) and the epilogue (all ten wed): the last scene of their story, and the family the Script
// never wrote. Every one of the ten has a moment across the four; the five couples stay in sight.

import type { ConcordSceneDef } from "./types";

const ALL = ["yunxi", "chilian", "fengzhi", "xuanji", "lengshuang", "fengling", "yemo", "huaqing", "xinglan", "chiyue"];

export const COURT: ConcordSceneDef[] = [
  /* ============================================================ The banquet */
  {
    id: "banquet",
    kind: "court",
    members: [...ALL],
    title: "Ten at One Table",
    place: "The Crimson-Jade Inner Pavilion",
    pages: [
      `*The Crimson-Jade Inner Pavilion stands open on the sunset, and down its length runs a single table, cushions and couches on either side, laid for ten sovereigns who were written to be one another’s ruin.* *The seating took a month. Empress Hua Qing sent a plan by precedence; Princess Feng Zhi, a counter-plan by treasury; War-Queen Feng Ling proposed seating by kills, and Matriarch Chi Yue by age, which she would have won by twenty-seven thousand years.* *You settled it by having no head at all, and sitting in the middle of one side.* *They come in one at a time, crowned, and each pauses at the door to count the exits.* *Then Matron Xuan Ji sits, lifts the pot and pours for all ten before anyone can object, beginning with the Empress of the Upper Heavens, who notices, says nothing, and drinks.*`,
      `*The first course is barbs.* *Demoness Chi Lian lifts her cup to Fairy Yun Xi.* “The glacier with good posture.” *Yun Xi inclines her head one perfect inch.* “The Demoness, who has not yet set fire to the tablecloth. I am so proud of you.” *Queen Leng Shuang, who has begun eleven years of letters ‘To the bonfire in armour’, says it aloud for the first time, and Feng Ling grins as if handed a sword.* *Empress Ye Mo lifts each cup that comes near the Fairy and tastes it first, from nine hundred years of habit, and Yun Xi lets her, which the whole table sees.* *Chi Lian warms Leng Shuang’s cold wine with one fingertip, unasked. Feng Ling steals from Feng Zhi’s plate; Feng Zhi charges her interest.* *A stick of candied hawthorn travels, unremarked, from the Matriarch’s sleeve to the Saintess’s.*`,
      `*Over the wine someone asks Saintess Xing Lan, who has read every page Heaven ever drafted, what the Script wrote for tonight.* *She sets down her cup.* “Nothing. There’s no page for it.” *The table goes quiet.* “It wrote each of us against the others. Never beside them.” *She counts on cold fingers.* “The War-Queen’s banners on the Snow Queen’s border. The Empress’s taxes on the Princess’s harbour. The Matriarch’s shadow over the Gorge. The Velvet Abyss as the Fairy’s nightmare. Every one of us written as somebody else’s obstacle, alone on a throne.” *Leng Shuang, very quietly:* “We were never once in a room together.” *Xuan Ji, refilling the nearest cup:* “Mm. Only on battlefields.” *Ten crowned women look down the table at one another as if for the first time, and not one of them reaches for a knife.*`,
      `*At the far end the Matriarch of the Crimson Eclipse rises with her goblet, and nobody tells her to sit, because nobody has in thirty thousand years.* *The sunset stands behind her and makes her look exactly what the exiles say she is.* “I keep one law at my table,” *she says.* “You know it. Never pity the Matriarch.” *She looks down the length of this one: at her granddaughter, who will not look back; at the pup she once told that thrones are only chairs; at the girl from the stair.* “I’m adding a second. At this table, nobody is anybody’s obstacle.” *She lifts the goblet to you, in the middle of one side, where there is no head.* “To the boy who laid it. Then try to behave.” *Nine cups rise.* *Princess Feng Zhi’s stays on the cloth a moment longer, her fingers resting on it like a weiqi stone she has not yet decided to play.*`,
    ],
    ask: `“Before We drink, Sovereign, We must know what We are signing. Is this a treaty, or something none of us has a word for yet?”`,
    answers: [
      {
        label: "“A family, if you’ll have it.”",
        tone: "righteous",
        reply: `*The word goes down the table like a dropped cup.* *Feng Ling laughs first, because she has never been afraid of a word.* “Family. I’ve had banners. Never had one of those.” *Yun Xi keeps her eyes on her cup, perfectly composed, and does not see the Empress of the Abyss watching her over the rim of her own.* *Leng Shuang says nothing for a long, measured moment.* “We accept,” *she says at last.* “Provisionally.” *Feng Zhi lifts her cup, and her voice is not quite as cool as she means it to be.* “Then We are outnumbered. That has never once happened at a table of Ours.” *She drinks.* “We find We do not mind.”`,
        warms: "fengzhi",
      },
      {
        label: "“A conspiracy against Heaven. Drink.”",
        tone: "demon",
        reply: `*Chi Lian whoops. Ye Mo sets down her knife with a gilded click and, for once, smiles with her whole mouth.* “At last, villain. Something I understand.” *Hua Qing, dry as dust:* “Conspiracy is a crime under eleven statutes of the Upper Heavens.” “Which you wrote,” *says Ye Mo.* “Which I wrote,” *the Empress agrees, and drinks.* *Feng Zhi laughs, low and startled, and lifts her cup.* “Then We are conspirators. Mother would have adored this.” *At the far end Chi Yue grins like a jar labelled ‘Do not’ coming unsealed.* “Ten thrones and a villain, plotting against the sky. I’d have waited thirty thousand years for this dinner, boy.” *She drinks.* “Oh. I did.”`,
        warms: "yemo",
      },
      {
        label: "“Find the word yourselves. I’ll wait.”",
        tone: "neutral",
        reply: `*Feng Zhi regards you over her cup as she would a board on which you have declined to move.* “You would let Us name it.” *You tell her they are ten of the cleverest women alive, and you would like to hear what they come up with.* *What they come up with, over four hours, is eleven drafts, a quarrel about the word ‘sisters’ that the Matriarch wins by being older than the word, and a toast from Xuan Ji that makes the Empress of the Upper Heavens hide her mouth behind her sleeve.* *At dawn Xing Lan reads out the final word, very precisely. It is the Concord. Nobody remembers whose idea it was. Everyone claims it.*`,
      },
    ],
    close: `*The banquet runs until the sunset has gone round the world and come back as dawn. Nobody brings poison; Ye Mo checks.* *Feng Ling falls asleep on a couch with her boots in Feng Zhi’s lap, and the Princess does not move them. Chi Lian and Leng Shuang are found at sunrise on the terrace, arguing about the proper temperature of tea.* *When the last of them goes home, ten cups stand on the long table, and every one of them is empty.*`,
  },

  /* ============================================================ The oath before your throne */
  {
    id: "throne",
    kind: "court",
    members: [...ALL],
    title: "Before the Empty Throne",
    place: "The Hall of the Sovereign, Cloudpeak",
    pages: [
      `*The Hall of the Sovereign has never been so quiet with so many crowns in it. Braziers burn along the walls, lanterns hang in rows from the beams, and before your golden throne, in a half-moon on cushions, sit the ten sovereigns of the Nine Provinces and the skies above them.* *They sit in pairs. Nobody arranged it. Yun Xi with Ye Mo’s violet sleeve across her white. Chi Lian with her head on Leng Shuang’s shoulder, a faint steam rising where they touch. Feng Ling sprawled with her boots off, Feng Zhi upright beside her, one hand on her knee as on a ledger. Xuan Ji and Hua Qing sharing one cup. Xing Lan and Chi Yue at the end of the curve, a hand’s width apart, the hand’s width full of fingers.* *You come in, look at your throne, and sit down on its lowest step instead.*`,
      `*Hua Qing, dry, to the hall:* “He did that in my Cloud Hall, the day he took it.” *Then she unrolls the Concord.* *It took a season to write. The Empress drafted it; the Princess amended it; the Saintess checked every word against every page Heaven ever drafted, so that no Script had used it first; the War-Queen cut it by half; the Matriarch struck out ‘for ever’, because for ever is Heaven’s word.* *What is left is one line each, spoken to one another.* *Yun Xi first:* “I will not keep cold what ought to be said.” *Chi Lian:* “I will pour the cup, and not leave it on the rim.” *Feng Zhi:* “We will keep the fourth watch for one another. We, meaning all of us.” *Xuan Ji:* “Mm. I will let someone pour for me.” *Leng Shuang lifts her chin.* “I will say ‘I’ in this hall.” *She has. The hall feels it.*`,
      `*Feng Ling, too loudly, as if on a parade ground:* “Nobody here is bought, sold or owed. Not ever.” *Ye Mo, lightly, her red eyes on Yun Xi:* “I will taste what you give me without testing it first.” *Hua Qing:* “I will be inconvenient to every one of you, and never merely kind.” *Xing Lan, her hands folded:* “I will not read ahead.” *Then the Matriarch, last, because she is oldest and would have it no other way. She looks along the half-moon at each crowned woman in turn.* “I will remember every one of you,” *she says.* “Hands and all. Not one of you will be a painting on my wall.” *Nobody pities her; the law holds.* *But Chi Lian reaches across Leng Shuang’s knees and, without looking at her grandmother, lays her hand over Chi Yue’s on the cushion, and leaves it there.*`,
      `*Then they turn to you, all ten, in the lantern light. Not to the throne: to you, on its lowest step, elbows on your knees.* *It is not fealty. Every one of them has knelt to something in her life: a Script, a Tribunal, a page, a crown. None of them is kneeling now. The Concord asks nothing of the golden chair behind you. It was sworn to one another, and to the man who sat down below it.* *Ye Mo glances at the empty throne, then at Chi Yue, and lifts one gilded nail an inch, as if to say: a chair.* *Yun Xi folds her hands in her lap and waits, because she was the first of them to meet you, and she has always been very good at waiting.* *A brazier snaps. A flake of ash drifts down through the lantern light like a petal.* *It is Chi Yue who says it, of course.*`,
    ],
    ask: `“Your line, boy. Make it one the Script can’t edit.”`,
    answers: [
      {
        label: "“Wherever it aims at you, I stand.”",
        tone: "righteous",
        reply: `*It goes along the half-moon like warmth along a cold hand.* *Yun Xi closes her eyes. Xuan Ji murmurs “Mm” into her cup, and Hua Qing beside her does not say ‘ratified’, though her lips move.* *Feng Ling grunts, satisfied.* “Short. Good.” *Leng Shuang inclines her head exactly as far as one sovereign to another, and then, after a measured pause, a little further.* *Chi Yue looks at you over her goblet and, for once, does not drink.* “You said something like that to Heaven once, boy, ten thousand years ago, with nobody beside you.” *Her crimson eyes go round the hall.* “Look who’s sitting in front of you now.” *You do not need to look. You can hear ten women breathing.*`,
        warms: "yunxi",
      },
      {
        label: "“And the villain refused, for you all.”",
        tone: "demon",
        reply: `*Xing Lan’s hand goes to her sleeve, where that line has lived for five hundred years, and her composure goes with it.* “That’s mine,” *she says, unsteadily.* “That was mine.” *Chi Yue, beside her, laughs low.* “It’s everybody’s now, girl. He’s published it.” *Chi Lian whoops. Ye Mo applauds slowly with gilded nails. Feng Ling bangs her cup on the floor like a war drum, and after a moment Feng Zhi, scandalised, joins in.* *Hua Qing begins,* “Let the record show,” *and does not finish, because Xuan Ji has kissed her cheek.* *The Saintess wipes her eyes with the back of her wrist, crisply, like blotting ink.* “Footnoted,” *she says.* “Permanently.”`,
        warms: "xinglan",
      },
      {
        label: "“It’s only a chair. Leave it empty.”",
        tone: "neutral",
        reply: `*Ye Mo’s laugh is the first sound in the hall, rich and delighted.* “Only a chair.” *She turns her red eyes on Chi Yue.* “Do you hear him, old woman? He’s stealing your advice.” “I gave it to you,” *says the Matriarch,* “and you sent it back to me as furniture.” *You tell them the throne can stay empty. Whatever this is, it was never going to be ruled from up there.* *Yun Xi looks at the golden chair behind you, then at you on the step, and her composure breaks into a small, real smile.* “Then sit with us, {name}. The floor is warmer.” *You do. Ten women shift to make room, and there is not quite enough, and nobody minds.*`,
        warms: "yemo",
      },
    ],
    close: `*The Concord is sworn over no cup and sealed in no vault. Hua Qing proposed one; the others voted her down nine to one, and she was delighted.* *It is kept instead the way the Matriarch kept a name: said aloud, every ninety-nine days, by whichever of them remembers first.* *That night none of them goes home to her own realm. The braziers burn down, the lanterns gutter, and the Hall of the Sovereign fills with ten sleeping sovereigns on cushions before an empty throne, and you among them.*`,
  },

  /* ============================================================ The portrait */
  {
    id: "huddle",
    kind: "court",
    members: [...ALL],
    title: "The Portrait of Ten",
    place: "The Hall of the Sovereign, Cloudpeak",
    pages: [
      `*The court painter came from the Jade Metropolis on Feng Zhi’s commission and the Upper Heavens’ safe conduct, and he has spent three hours in the Hall of the Sovereign trying to make ten sovereigns hold still.* *Feng Ling wants the front, because she has always had it. Leng Shuang will not be hurried into any position whatever. Hua Qing has a diagram; Feng Zhi has amended the diagram. Chi Lian keeps setting the rose petals alight, by accident, she says. Ye Mo brought her own chair and has been told to put it away.* *Feng Zhi has paid for ten thousand petals to fall from the beams, and they keep falling, and the painter keeps sweeping them up and weeping quietly.* *You stand beside his easel. That was the Empress’s idea.* “Paint us looking at him. Then at least we shall all be looking at the same thing.”`,
      `*Slowly the diagram collapses into something better.* *Yun Xi ends in the middle because Ye Mo put her there, and the Empress of the Velvet Abyss wraps both arms round her from behind and rests her chin on the Fairy’s shoulder, and Yun Xi, once the stillest woman in the Nine Provinces, laughs.* *Chi Lian pulls Leng Shuang in by the wrist. The Queen keeps her crown on, and leans.* *Feng Ling throws one arm round Feng Zhi and the other round Xuan Ji, and Hua Qing finds herself with the Matron’s hand in hers and the War-Queen’s elbow in her ribs, and says nothing, because she is smiling.* *Xing Lan finds her place without being told. Then she looks round for the tenth.* *The Matriarch stands apart by the brazier with a goblet, watching.*`,
      `“Go on without me, boy.” *Chi Yue says it lightly, the way she tells apocalypses.* “I don’t sit for portraits.” *Not a cup moves in the hall. Rose petals settle on nine crowns.* “It isn’t vanity. It’s arithmetic. Hang a face on the wall, and one morning you find you only remember the painting.” *She swirls her wine.* “I’ve outlived everyone I ever had painted. I’ll outlive this. I’d rather keep you as you are than as he puts you.” *Nobody pities her; not one of them. But Chi Lian, at the edge of the embrace, looks at her grandmother across the petals with a face like steam over a spring, and Xing Lan takes one step out of the group, and stops.* *Xuan Ji, without letting go of Hua Qing, says gently,* “Mm. Then come and be remembered properly.” *The Matriarch does not move.*`,
      `*It is Yun Xi who speaks, from the heart of it, composed as mist.* “You kept his name for ten thousand years by saying it aloud.” *She does not raise her voice; she never has.* “Then let him say ours.” *Ye Mo’s chin is on her shoulder; her own hands are full of other women’s hands.* “Come here, Matriarch. Every one of us is already holding on to somebody. There is room for you to hold on.” *Chi Yue looks at the nine of them, one by one, then at you beside the painter, and her hand tightens on the goblet.* *The painter, who has painted emperors and wept for none of them, sets down his brush and waits.* *And every face in the embrace turns, not to the easel, but to you.*`,
    ],
    ask: `“They’re all looking at you, boy. Give me one good reason to let a man with a brush put me on a wall.”`,
    answers: [
      {
        label: "“I’ll tell you which hand is whose.”",
        tone: "righteous",
        reply: `*Chi Yue sets her goblet down.* *You tell her: when the painting is all that is left of a morning, and she cannot remember, you will stand before it with her and say, that is Yun Xi’s hand, and that is Feng Ling’s, and that one, holding on, is yours.* “Mine.” *Her voice catches on it, only slightly.* *She sets the goblet on the rim of the brazier and crosses the petals without hurrying, and steps in beside Xing Lan, and the Saintess’s arm goes round her waist at once, and Chi Lian’s hand finds her sleeve.* “Paint the hands,” *she tells the painter, rough.* “All of them. Leave out one finger and I’ll eat you.”`,
        warms: "chiyue",
      },
      {
        label: "“We’ll all be here to correct it.”",
        tone: "demon",
        reply: `*Her eyes flash crimson.* “Correct it.” *You tell her the painting will be wrong by spring. Xing Lan’s hair will be longer. Hua Qing will have another line, and Feng Ling another scar she lies about. And every one of them will stand in front of it and complain for as long as any of you live, and that is how she will remember them: not the painting, the arguing.* *Feng Ling roars with laughter. Leng Shuang says, “Accurate.”* *The Matriarch laughs so hard she spills her wine.* “A painting with ten critics.” *She tosses the goblet into the brazier and comes, unhurried, through the petals.* “Fine. But I stand where I can see all of them.”`,
        warms: "fengling",
      },
      {
        label: "“Ask Chi Lian.”",
        tone: "neutral",
        reply: `*Every head turns to the Demoness. Chi Lian goes scarlet and folds her arms.* “Don’t look at me.” *Then she looks at her grandmother across the petals, for the first time all day.* “You weren’t at my mother’s funeral,” *she says.* “There’s no painting of us. Not one, in my whole life. I don’t know what we look like in the same room.” *Her voice goes rough as steam.* “I’d like to know.” *Chi Yue does not answer. She sets down the goblet, comes through the rose petals, and stands beside her granddaughter, and after a moment Chi Lian leans, the smallest degree, like a flame toward the wind.* “Paint that,” *says the Matriarch, not quite steady.*`,
        warms: "chilian",
      },
    ],
    close: `*The painter works until the braziers burn low and the last rose petal has fallen, been swept up, and fallen again. Nobody moves. Nobody, for once, argues.* *When it is finished he looks at it until the light has changed, then sits down on the floor and weeps, and swears to anyone who will listen that he never painted the hands: they were simply there, ten pairs of them, holding on.* *The Matriarch has it hung in the Hall of the Sovereign, low, where she can reach it.*`,
  },

  /* ============================================================ The epilogue */
  {
    id: "huddle_2",
    kind: "court",
    members: [...ALL],
    title: "What the Script Never Wrote",
    place: "The Hall of the Sovereign, Cloudpeak",
    pages: [
      `*The painter comes back, because the Matriarch has paid him, in eclipse-wine and in advance, for one sitting every year for the next thousand.* *The first portrait hangs low on the wall where she can reach it, and the ten of them stand before it and complain, as they do every year. Feng Ling’s scar is on the wrong cheek. Leng Shuang’s crown is a finger too tall. Feng Zhi has found a petal the painter missed, and charges him for it.* *Then they find their places without a diagram, because by now they know where they go: the Fairy in the middle, the Empress of the Abyss at her shoulder, the rest closing round them like a hand.* *You stand beside the easel. They are married to you, all ten, and they look at you as if that were the least surprising thing in the world.*`,
      `*The painter paints what has changed, because that is what the Matriarch pays him for.* *There is salt in Yun Xi’s hair. She has been to the sea, and come home, and says the tide is exactly as loud as her brother promised.* *Chi Lian holds a cup she has emptied, and will not set it on any rim.* *A white weiqi stone hangs on a cord at Feng Zhi’s throat. She has played it once, and will not say for whom she cheated.* *Xuan Ji smells faintly of peach blossom; the sixty-first tree has flowered.* *Leng Shuang left her crown at the door, all eleven pins, and came in with her silver hair loose, and the painter has to sit down for a moment.*`,
      `*Feng Ling wears the key to her oak door on a red cord, and there are ten copies of it now; she gave them away herself.* *Ye Mo’s lips are faintly gold. She has given up her nightly drop for honey, and complains that she can taste everything now, including the Fairy’s tea.* *There are new lines at the corners of Hua Qing’s eyes, and in her cloud-garden the mulberries are said to be immortal.* *Xing Lan’s hair is a hand’s width longer than last year. Rou has run out of bedpost.* *And the Matriarch has a bunch of small black grapes tucked in her sash, sour as spite, from a vine that grew on void rubble because the Steward said it could not.* *Two slates, one in the Gorge and one beside a scarlet throne, have both been wiped clean. Neither woman will say who stopped counting first.*`,
      `*When the painter lays down his brush, Xing Lan draws a page from her sleeve, soft as cloth from handling.* “I looked for our last page,” *she says.* “Every era, every draft.” *She folds it away.* “There isn’t one. The Script stops at the stair, the wedding and the war, and after that it simply never imagined us.” *The Matriarch, at her side, says,* “Good.” *Then the Saintess reads aloud the line she kept in a margin for five hundred years, and adds one beneath it, in her own voice, for all of them.* “And the villain refused,” *says Xing Lan,* “and was not alone.” *Ten women in one embrace turn, as they did the first time, not to the easel, but to you.*`,
    ],
    ask: `“The Script has no page left for us, husband. You began all this; so tell us, what happens tomorrow?”`,
    answers: [
      {
        label: "“The same as today. All of us.”",
        tone: "righteous",
        reply: `*Yun Xi closes her eyes as if tasting it.* “The same.” *Round her the embrace tightens by a degree, ten women holding on to one thought.* *Xuan Ji, unhurried:* “Mm. Tea, then.” *Feng Ling:* “Breakfast first.” *Leng Shuang:* “In order.” *Hua Qing:* “I shall draft the order.” *Ye Mo, into the Fairy’s hair:* “She’ll draft it, and we’ll ignore it. Same as today.” *Yun Xi opens her eyes and looks at you, and for once in her long, composed life she does not try to hide how happy she is.* “The same,” *she says again.* “Every day the Script forgot to write. I have never wanted anything so much.”`,
        warms: "yunxi",
      },
      {
        label: "“Something Heaven will hate. Together.”",
        tone: "demon",
        reply: `*Chi Lian laughs, bright as a spark on dry wood.* “Now he’s talking.” *Feng Ling whoops; Feng Zhi, beside her, is already counting on her fingers.* “We have ten realms, a Concord, a villain and a great deal of money. We could build Heaven a rival.” *Ye Mo:* “Or a very large chair.” *The Matriarch, delighted:* “Both, boy, and charge it rent.” *Xing Lan, crisply:* “I’ll forecast its reaction. Badly.” *Yun Xi, at the heart of it, smiles with the whole of her face.* “I have been to the sea,” *she says.* “I should like very much to see what lies past it.”`,
        warms: "chilian",
      },
      {
        label: "“Sleep late. All of us.”",
        tone: "neutral",
        reply: `*There is a pause in which ten sovereigns of the Nine Provinces and the skies above them consider this.* *Hua Qing, first:* “The throne shall not be hurried.” *Leng Shuang:* “We concur.” *Xuan Ji:* “Mm. I’ll be late to my own kettle again.” *Feng Zhi, aghast and delighted:* “We have never once slept past the fourth watch.” *Feng Ling:* “Then start.” *Yun Xi laughs, softly, the terrace girl’s laugh.* “For a hundred and twenty years I wasted one hour on purpose, husband. Now you ask me to waste a whole morning.” *She tips her head back onto Ye Mo’s shoulder.* “Very well. Tomorrow, and the morning after, and all the ones nobody wrote.”`,
      },
    ],
    close: `*The painter finishes the second portrait by lamplight: the same ten, the same embrace, every hand where it was and a little further in.* *Then they come for you, all of them, and the painting is left alone on its easel in the empty hall among the rose petals and the low braziers.* *Somewhere beyond the sky an old hand turns a page, finds it blank, and cannot write on it.* *Below, in the Hall of the Sovereign, nobody is listening. They are home.*`,
  },
];
