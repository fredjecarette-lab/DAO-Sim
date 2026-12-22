// Making amends with a strained companion (see types/consequence.ts).
// One scene per companion: a story choice of yours hurt her (or him), and the bond is strained.
// A relationship can always be saved: every option mends it. Speech uses “curly quotes”;
// *asterisks* mark actions. Sworn brothers get brotherly versions.
import type { MendScene } from "../../types/consequence";

type Option = MendScene["options"][number];

const o = (label: string, reply: string, affection: number): Option => ({ label, reply, affection });

const mend = (companionId: string, opening: string, ...options: Option[]): MendScene => ({
  companionId,
  opening,
  options,
});

export const MEND_SCENES: MendScene[] = [
  // ---------------------------------------------------------------- Cloudpeak & Azure Mist
  mend(
    "linyue",
    "*Lin Yue is rolling bandages in the sickroom and does not stop when you come in. She does not apologise for anything, which is how you know.* “I'm not angry, Senior Brother. Angry is a fever; it breaks.” *She ties off a roll, too tight.* “This is a bone set crooked. I need to know if you'll help me reset it.”",
    o(
      "Tell her the whole truth, even the ugly part",
      "*She listens the way she takes a pulse, eyes on your face, counting.* “...That hurt to hear. Good. Truth is supposed to sting when it goes in clean.” *She sets the bandage down and takes your hand instead.* “There. Reset. It'll only ache when it rains.”",
      4
    ),
    o(
      "Apologise by name: “Lin Yue, I was wrong.”",
      "“You said my name.” *Her chin wobbles, and she scowls at it.* “That's cheating, {name}. You know being thanked by name is my weakness, and being apologised to by name is worse.” *She rests her forehead on your shoulder, just for a moment.*",
      3
    ),
    o(
      "Bring lotus-root broth and sit with her in the rain",
      "*She looks at the bowl, then at the rain, then at you sitting down like a man who plans to stay.* “You remembered the broth.” *She drinks, and her shoulders finally come down.* “...Next time you hurt me, bring the broth first. It's very hard to stay cross over lotus root.”",
      3
    )
  ),
  mend(
    "sutang",
    "*Su Tang pours your tea exactly right and sets it down exactly right, and says nothing at all. No gossip. No ‘between you and me’. The silence is so loud the cups seem to rattle.* “Tea, Sect Master.” *Flat.* “Anything else.”",
    o(
      "Ask her to say all of it. You'll listen to every word",
      "*For a breath, nothing. Then it all comes out at once: every grievance priced to the cup, three stories that aren't about you, and one that is.* “…and THAT is why I'm cross, and you didn't hear it from me.” *She drinks your tea herself.* “...Better. Annoyingly. You're a good listener, for a villain.”",
      4
    ),
    o(
      "Apologise properly, with no tricks in it",
      "“No tricks? From you?” *She eyes you over the teapot, then sniffs.* “That's worth forty cups at least. Fine. Forgiven. Mostly. I'm keeping a ledger.” *By evening there is an absurd orange ribbon back in her hair.*",
      3
    ),
    o(
      "Give her a secret nobody else knows yet",
      "*Her eyes go round.* “Nobody? Not Wan'er? Not the spymistress?” *You shake your head, and she clutches the secret to her chest like an osmanthus cake.* “Oh, that's dirty. That's a bribe. ...It's a very good bribe. We're friends again, obviously.”",
      4
    )
  ),
  mend(
    "waner",
    "*Ye Wan'er sits in your window seat with her fan closed, which is never a good sign.* “That scene you just played, my saint. You didn't cast me. You didn't even tell me the curtain was rising.” *Her voice drops, very quiet, very dangerous.* “I came to this mountain for a front-row seat. Not to be scenery~”",
    o(
      "Tell her the whole plot, every act of it",
      "*She listens with her chin on her fist, and the fan slowly opens.* “Oh. Oh, that's wicked. You should have told me sooner; I'd have given it a better second act.” *She taps your nose with the fan.* “Front row again, darling. Don't make me buy my own ticket twice.”",
      4
    ),
    o(
      "Kneel and beg the critic's pardon, theatrically",
      "*She stares at you on one knee, then laughs, delighted and a little helpless.* “Overacted. Shamelessly. Perfect.” *She tips your chin up with the fan, and for one breath the purr is gone.* “The critic forgives you. The woman wants you not to do it again, {name}.”",
      4
    ),
    o(
      "Cast her as the lead in your next scheme",
      "*Her eyes light like lanterns.* “The lead? Not the seductress? Not the mysterious accomplice?” *She is already rewriting it behind her eyes.* “Hmm. Still unforgivable. I forgive you anyway~ The lead needs a costume. You're paying.”",
      3
    )
  ),
  mend(
    "qingxue",
    "*Su Qingxue waits in the Martial Arena with two practice swords, frost creeping along both edges.* “{fullName}. I have three things to say. First: I trusted you. Second: you did not trust me.” *She tosses you a sword.* “Third, I will say after I have hit you.”",
    o(
      "Fight her properly, without a single trick",
      "*Nine exchanges, no feints. On the tenth she stops her blade a finger from your throat and holds it there.* “You did not hold back to flatter me. Good.” *She lowers it.* “Third: I am still angry. But I am not leaving, Sect Master {surname}. That is also a point.”",
      4
    ),
    o(
      "Lower your sword. Say you were wrong, and why",
      "“You... are explaining. Directly.” *The frost on her blade thaws a little.* “That is all I have ever asked of anyone. Begin with the first point. Do not skip any.” *By the fourth point she has sat down beside you on the arena steps.*",
      4
    ),
    o(
      "Bring snow-petal jasmine tea and wait out her forms",
      "*She trains for an hour pretending not to see you. Then she sits and drinks the tea, which has gone cold.* “I will accept this as the first point of an apology.” *A pause.* “There will be further points. You will be present for all of them.”",
      3
    )
  ),
  mend(
    "luchen",
    "*Lu Chen bows to you in the courtyard: the full, correct bow a junior gives a sect master he has never met.* “Sect Master {surname}.” *No ‘Big Brother’. No grin.* “Master always said a man should state his grievance to your face. So. This disciple is grieved.”",
    o(
      "Drop the formality: “Lu Chen, you were right.”",
      "*His mouth wobbles.* “You can't just say I was right, I had a whole speech prepared!” *He gives up on the bow and hugs you hard enough to crack a rib.* “Big Brother! Don't ever do that to me again!”",
      4
    ),
    o(
      "Explain your reasons honestly, man to man",
      "*He listens with his arms crossed, frowning hard, nodding at the parts he hates.* “I still don't like it. Master wouldn't have liked it.” *Then he sticks out his hand.* “But you told me straight. Master said that's what a real elder does. We're good, Big Brother!”",
      4
    ),
    o(
      "Challenge him to a dawn duel, then share wine",
      "“A duel? At dawn? Yes!” *He loses magnificently and laughs the whole time.* *Over the clear spring wine he says, grinning:* “Don't think I've forgotten. I've just decided you're worth forgiving. Again tomorrow!”",
      3
    )
  ),
  mend(
    "hanfeng",
    "*Han Feng sits on the gate steps with his wine gourd, and for once he isn't drinking from it.* “Saw a lucky prince make a call like that once, kid. Good men paid for it.” *He doesn't look at you.* “Didn't figure you for the type. Maybe I figured wrong.”",
    o(
      "Sit beside him and tell him why, plainly",
      "*He hears you out, gourd untouched.* “Hn. Still don't like it.” *He uncorks the gourd and hands it over.* “But a commander who explains himself to an old drunk ain't a lucky prince. Drink, Commander. Heh.”",
      4
    ),
    o(
      "Admit the mistake, soldier to soldier",
      "“Huh. Commanders don't usually say that out loud.” *He knocks his fist against your shoulder.* “That's the difference, see. The ones who got my men killed never once said it. We're square.”",
      4
    ),
    o(
      "Bring aged sorghum and beast ribs on a spear",
      "*He sniffs the air.* “Bribing an old soldier with ribs.” *He takes one anyway.* “...It's working. Damn you. Sit down, kid, before I change my mind. Heh.”",
      3
    )
  ),
  mend(
    "yunxi",
    "*The mist on the terrace has turned to frost, and Fairy Yun Xi does not turn from the still water when you come.* “I have lived a hundred and twenty years, Sect Master, and I have learned that most hurts pass if one simply waits long enough.” *The frost thickens.* “I find I do not wish to wait for this one. That is new, and I do not care for it.”",
    o(
      "Ask her what she needs, and truly listen",
      "“What I need.” *She is silent a long while.* “No one has asked me that in a century. I need to be neither guarded like something fragile nor spent like something useful.” *The frost softens into dew.* “You listened to the very end. Sit with me, then.”",
      4
    ),
    o(
      "Tell her the truth, with nothing gentle to hide it",
      "*She hears it all without a flicker, as she hears everything.* “That was not kind.” *A slow breath, and the mist begins to rise again from the water.* “But it was true, and I have had a century of kindness that was not. I will take the true thing, Sect Master. Thank you.”",
      4
    ),
    o(
      "Bring roasted lotus seeds; stay until the mist returns",
      "*She cracks the first shell without looking at you, and the second, and by the tenth she is handing you the seeds she has shelled.* “You are very patient, for a young man.” *A faint, dry smile.* “I suspect you are not a young man at all. Stay a little longer.”",
      3
    )
  ),

  // ---------------------------------------------------------------- Crimson Gorge & early sect
  mend(
    "shenlian",
    "*Shen Lian is banking the furnace with her back to you, sleeves rolled with surgical precision.* “Ah. The patient returns. Sit, child. I'm diagnosing.” *The poker clangs.* “Symptoms: one sharp-tongued teacher who trusted you, one decision made over her head. Prognosis: uncertain.”",
    o(
      "Submit to her examination, and explain yourself",
      "*She takes your pulse, ruthlessly long, while you talk.* “Hm. Steady. You're not lying.” *She lets your wrist go, then doesn't quite.* “Treatment accepted, little Sovereign. Next time, consult your physician first.”",
      4
    ),
    o(
      "Apologise, and tell her she was never shameful",
      "*She turns, and for once she has no innuendo ready.* “...Who told you that was the wound?” *She flicks your forehead, hard.* “Wretched, clever child. Forgiven. Now help me with the furnace; it's gone sulky too.”",
      4
    ),
    o(
      "Bring her a rare Jade Lotus, and a wicked smile",
      "*She turns the lotus in her fingers.* “A bribe. Rare, expensive and shamelessly delivered.” *A slow smile spreads.* “I've taught you well. Come by tonight; your meridians need a very thorough... follow-up.”",
      3
    )
  ),
  mend(
    "ruoxi",
    "*Bai Ruoxi is at the practice post. Forty-seven strikes. Forty-eight. She does not stop for you.* “You made a move I did not see coming. Against me.” *Forty-nine.* “That is not strength. That is a feint. I do not spar with people who feint their friends.”",
    o(
      "Stand in the post's place and let her strike",
      "*Her glaive stops a hair from your collarbone. She stares at you.* “You did not guard.” *A long breath.* “Fine. One exchange forfeited. One debt cleared. Do not do it twice.”",
      4
    ),
    o(
      "State it plainly: “I was wrong.” No feints",
      "“Short. No excuses.” *Her glaive lowers.* “Good. That is how a loss is admitted.” *A pause.* “I will count it as a draw. Do not tell Qin Shuang.”",
      4
    ),
    o(
      "Bring her first-rate steel and ask for a rematch",
      "*She tests the edge on her thumb.* “Good steel.” *She does not look up.* “Rematch accepted. Dawn. If you win, we are even. If I win, we are also even.” *The corner of her mouth twitches. It might be a smile.*",
      3
    )
  ),
  mend(
    "mingyue",
    "*Ming Yue is on the Inner Pavilion roof, plucking one string of her pipa over and over, deliberately out of tune.* “Hear that, darling? That's you, this week. A low C gone sour.” *Pluck.* “I can't play around it. I've tried all evening.”",
    o(
      "Let her hear the truth in you, eyes closed",
      "*She listens with her head tilted and her eyes half shut.* “...There. That's a true note. Ugly, but true.” *She turns the peg, and the string sings again.* “Come sit, darling. I'd like to play you something that isn't angry.”",
      4
    ),
    o(
      "Apologise plainly, with no charm at all",
      "“No charm? From you?” *She sets the pipa aside, plainly moved.* “That's the sweetest sound you've made since I met you, and it hasn't got a melody.” *She leans her head against your shoulder.* “Forgiven. Don't make me tune you again.”",
      4
    ),
    o(
      "Bring sweet pear wine and ask for a song for Liu Qing",
      "*She stops with one hand on the door, then laughs, wet-eyed.* “You cheat. You found the one tune I can't stay cross through.” *She pours the wine and starts to play, and somewhere in the second verse she forgets to be angry with you.*",
      3
    )
  ),
  mend(
    "huaqian",
    "*A knife thunks into the bedpost beside your ear. Hua Qian sits on the windowsill with the moon behind her.* “Not an attempt.” *Pause.* “A warning.” *She does not come down from the sill.*",
    o(
      "Leave the knife. Open the window wider",
      "*She watches the open window until the candle needs trimming.* “...Reckless.” *She climbs down, pulls the knife from the post and sits on the edge of your bed.* “Fine. Attempts resume.”",
      4
    ),
    o(
      "Match her: “I was wrong.” Nothing more",
      "“Three words.” *A long silence.* “Enough.” *She climbs down and leaves the knife on your pillow, hilt toward you.* “Gift. Don't need a fourth word.”",
      4
    ),
    o(
      "Bring plum-blossom ink and a fine whetstone",
      "*She tests the stone against her blade. Once. Twice.* “Bribe.” *The faintest curve of her mouth.* “Accepted.” *She stays until dawn, sharpening, and doesn't leave by the window.*",
      3
    )
  ),
  mend(
    "xiewuyou",
    "*Xie Wuyou has set up a weiqi board in your study and is playing both sides, smiling pleasantly.* “The Annals of Ash say: a lord who sacrifices a stone without telling it is merely playing; a lord who tells it is commanding.” *Click.* “I find myself wondering, my lord, which I am to you.”",
    o(
      "Sit opposite him and explain the whole board",
      "*He studies the position you lay out, and his fan goes still.* “Ah. Ah, my lord. That is a far better game than I thought you were playing.” *He sweeps the stones into their bowls.* “I was a stone that sulked. Forgive the stone.”",
      4
    ),
    o(
      "Tell him: “You're no stone. You're the one I'd never trade.”",
      "*For once the smile slips.* “...The Annals have no saying for that.” *He raises the fan to hide his face and clears his throat behind it.* “I shall have to invent one, my lord. It will be insufferably sentimental.”",
      4
    ),
    o(
      "Lose a game to him on purpose, and let him see it",
      "“You let me win. Badly.” *He laughs, genuinely delighted.* “That is the clumsiest apology in the history of the board, my lord. I accept it completely, and I shall tell no one.”",
      3
    )
  ),
  mend(
    "chilian",
    "*The hot spring is boiling. Not steaming: boiling. Chi Lian lounges at its edge in crimson, eyes half-lidded.* “Boy. You made a move without asking the queen of this board.” *The water hisses higher.* “Three centuries, and no one has made me feel overlooked. You managed it in an afternoon.”",
    o(
      "Kneel at the spring's edge, and don't look away",
      "*She studies you on one knee. You don't lower your eyes. Neither does she.* “Kneeling, but not looking down.” *The boil quiets to steam.* “That is the only apology I accept. Get in, boy. I'm still cross. You can make it up to me in the warm.”",
      4
    ),
    o(
      "Tell her the truth: you didn't think to ask her",
      "*She stares, then laughs, rich and genuinely surprised.* “Brazen. Three hundred years of suitors, and not one dared tell me I slipped his mind.” *She flicks spring water at your face.* “Never let it happen again and I'll let you live. Generous of me, isn't it?”",
      3
    ),
    o(
      "Bring velvet lotus incense and warmed crimson wine",
      "*She lets you light the incense and pour the wine before she even acknowledges you.* “Tribute. How old-fashioned.” *She takes the cup and drinks you in over the rim.* “Acceptable tribute. You may stay, boy. Sit closer; the steam is better here.”",
      3
    )
  ),

  // ---------------------------------------------------------------- Jade Metropolis
  mend(
    "qingcheng",
    "*Gu Qingcheng has a ledger open on the table, bound in red silk, with one new entry in very fine ink.* “I keep accounts on everyone who wrongs me, my lord. I never thought I'd open a page for you.” *She turns it toward you.* “The interest is accruing. Shall we discuss terms?”",
    o(
      "Let her set the terms. Sign without reading",
      "*She looks at your signature, then at you, very slowly.* “Unread.” *She tears out the page and burns it over the lamp.* “That's the most dangerous thing anyone has ever done to me, my lord. Debt forgiven. Don't make me regret it.”",
      4
    ),
    o(
      "Make her a counter-offer she didn't see coming",
      "*A pause; a smile like a lock closing.* “...Oh, that's good. That's very good.” *She strikes the entry with a single line.* “Accepted, with interest. Payable tonight, in my rooms. I'll be keeping the receipt.”",
      4
    ),
    o(
      "Open your own accounts: every hidden figure",
      "*She reads your reasons the way she reads a stolen cipher: twice, then once more for the gaps.* “No hidden columns. How unusual.” *She closes the ledger.* “Very well. The account is settled, my lord. The trust I'll have to rebuild myself, a little each day.”",
      3
    )
  ),
  mend(
    "zhaolinyu",
    "*Zhao Linyu clicks an abacus bead, then another, without looking up from her ledger.* “Noted: one partner who didn't consult me. Cost: considerable.” *Click.* “I'm working out whether you're still worth the investment, Sovereign. It's close.”",
    o(
      "Lay out the full accounts, every hidden cost",
      "*She checks every figure twice, then sets the abacus down.* “The numbers hold. Your judgement doesn't always. Your honesty does.” *Short, sincere:* “Good. Keep it.”",
      4
    ),
    o(
      "Offer to repay her in full: name your price",
      "“Name my price.” *A bead clicks.* “Let's call it a dinner, a gold-thread sash and your undivided attention for one whole evening.” *A pause.* “And you don't do it again. That clause isn't negotiable.”",
      3
    ),
    o(
      "Say you're sorry, without counting anything",
      "*Her fingers stop on the beads.* “No terms?” *She turns one bead over and over between finger and thumb, and does not move it along.* “That's worth more than gold, which is a ridiculous thing for me to say.” *She pushes the ledger aside.* “Don't tell anyone I said it.”",
      4
    )
  ),
  mend(
    "liuqing",
    "*Liu Qing pours two cups and hands you neither.* “Shall we say I was disappointed, patron? Or wounded? Or simply reminded what men are?” *A soft hum.* “Choose one. I'll tell you if you're right.”",
    o(
      "Answer: none. She deserved better than all three",
      "*Her hum stops.* “A fourth answer. You cheat, patron.” *She finally slides a cup toward you.* “Shall we say I'll forgive you, I'll remember it, and I'll make you earn the rest? All three, my dear. I mean all three.”",
      4
    ),
    o(
      "Tell her a true secret of yours, stone sober",
      "*She listens with the cup halfway to her lips, then sets it down untouched.* “A secret told sober.” *Her smile is slow and real.* “Those are worth more than wine. I'll keep this one. I won't even sell it.”",
      4
    ),
    o(
      "Stay with her through the hour after the last guest",
      "*The lanterns burn down. The pavilion empties. You are still there.* “Most men leave before this hour, patron.” *She rests her head against your arm.* “It's my favourite hour. You knew that. Of course you did.”",
      3
    )
  ),
  mend(
    "baizhan",
    "*Bai Zhan is oiling his spear at the gate. He nods when you come. Then nothing.* “Road's long, Captain.” *He keeps oiling.* “Long enough to walk alone, if I have to.”",
    o(
      "Walk the gate road beside him, saying nothing",
      "*A mile in silence. Two. At the turn of the road he stops and holds out the oilcloth for your sword, unasked.* *A nod, then the words.* “Road's shorter with company.”",
      4
    ),
    o(
      "Tell him straight what you did and why",
      "*He nods first, as he always does. The words come later.* “Straight's good. Didn't like it. Understand it.” *He hands you the oil rag.* “Help me with the spear.”",
      4
    ),
    o(
      "Bring him a new spearhead of honest steel",
      "*He turns it in the light, looking for nicks. There are none.* “Good steel.” *He fits it to the shaft without another word, then claps you on the shoulder, once.* “Kept promise. Like the spearhead.”",
      3
    )
  ),
  mend(
    "fengzhi",
    "*Princess Feng Zhi receives you in full court silk, seated, seal in hand, as if you were a foreign envoy.* “We have reviewed your conduct, Sovereign. We find it presumptuous.” *She taps the jade seal against her lips.* “It is decreed that you will explain yourself. We are not joking today.”",
    o(
      "Bow as an envoy, then speak to her, not the throne",
      "*The court silk does not move, but her voice does.* “...Speak to me, then. Not to Us.” *When you're finished she lets the seal fall into her lap.* “I was hurt. There. The throne does not say such things. I just did.”",
      4
    ),
    o(
      "Offer back her seal: you failed her trust",
      "*She closes your fingers back over the seal, firmly.* “Keep it. That is the point, Sovereign. We did not trust you never to fail. We trusted you to come and tell Us.” *A beat.* “I trust you. Still.”",
      4
    ),
    o(
      "Challenge her to weiqi at dusk; concede nothing",
      "*She plays like a besieging army, and you yield not one stone.* “You didn't let Us win.” *She smiles for the first time all day, sharp and pleased.* “Good. Pity would have been unforgivable. Rivalry, We can forgive.”",
      3
    )
  ),

  // ---------------------------------------------------------------- Bamboo Sanctuary
  mend(
    "yaoling",
    "*Yao Ling sits in the herb terrace with her knees drawn up, and every lingzhi around her has closed its cap.* “Mm. Not ‘mm-hm’. Just ‘mm’.” *She pokes a sulking sprout.* “When I was a sprout I learned that some sunlight burns. I didn't think yours would, Sunlight.”",
    o(
      "Sit in the dirt beside her and explain gently",
      "*She listens with her chin on her knees, wriggling her bare toes in the soil.* “Oh. Oh, you had roots I couldn't see.” *One lingzhi cap uncurls, then another.* “Mm-hm. Okay. Next time show me the roots first, Sunlight.”",
      4
    ),
    o(
      "Tell her she's a person, and you forgot it",
      "*Her eyes fill instantly.* “You said person.” *She throws both muddy arms around your neck.* “Three hundred years and people still forget. You remembered you forgot. That counts double. That counts nine leaves.”",
      4
    ),
    o(
      "Water the whole terrace with her, barefoot",
      "*She watches you take off your boots and sputters into laughter.* “The Sovereign of Cloudpeak, barefoot in the mud!” *By the last row she is humming again and talking to the plants about you.* “He's sorry. He's very silly. We like him.”",
      3
    )
  ),
  mend(
    "xiuyin",
    "*Xiu Yin has drawn an array on the floor of the Scripture Tower and is standing in the middle of it.* “It is a boundary. Not a wall. A boundary.” *She doesn't look up.* “Your thread used to be the blank line in all my arrays. Now it is... mm. A crossed line.”",
    o(
      "Stop at the edge of her array, and wait",
      "*She watches your feet stop exactly on the line.* “You didn't step over. You... waited.” *She erases one stroke with her toe.* “There. An opening, for you specifically. Efficient… kind, I mean. I meant kind.”",
      4
    ),
    o(
      "Explain your reasons precisely, line by line",
      "*She follows every step, lips moving as she checks it.* “Every line connects. Even the one I hated.” *She sits down inside the array, then pats the floor beside her.* “I still don't like the shape. But it's a true shape. Sit.”",
      4
    ),
    o(
      "Play her a flute melody you composed, badly",
      "*She winces at the third note, then the fifth, then covers her mouth to keep from laughing.* “That was... mm. Structurally unsound.” *She takes the flute from you.* “Like this. Listen.” *By the end the array on the floor is forgotten.*",
      3
    )
  ),
  mend(
    "guwen",
    "*Gu Wen takes your wrist the moment you walk in, which is normal, and then lets it go without a word, which is not.* “Hm.” *He returns to his mortar.* “Pulse is fine. It's your judgement I'm worried about.” *He writes your name in the patients' book, not the household one.* “Patient, today.”",
    o(
      "Accept the diagnosis: you made the wrong call",
      "*He stops grinding.* “Self-diagnosed. Rare in a patient.” *He pours two cups of something bitter.* “Drink. It's for both of us. One dose for the patient's judgement and one for the physician's temper.” *A pause.* “...Brother.”",
      4
    ),
    o(
      "Lay out your reasoning like a case history",
      "*He listens the way he reads a folio, missing nothing.* “Symptoms, cause, treatment. You'd have made a passable physician.” *He makes a note in the margin.* “I disagree with the treatment. I accept the physician. Sit, Brother.”",
      4
    ),
    o(
      "Follow his instructions to the letter for a week",
      "*Seven days of bitter tonics, early nights and no wine. On the eighth he finds you on the terrace.* “Hm. You actually did it.” *His deadpan cracks.* “No one ever follows the instructions. Fine. Cured. Both of us.”",
      3
    )
  ),
  mend(
    "xuanji",
    "*Matron Xuan Ji pours two cups before you sit, which means it's serious. She lets them steep too long, which means it's very serious.* “Young man. I've seen every mistake twice. I'd hoped not to see this one from you.” *She slides the over-brewed cup across.* “Drink. It's bitter. So am I.”",
    o(
      "Drink every bitter drop, then tell her the truth",
      "*She watches you finish it without a grimace, then hears you out without a word.* “Mm.” *She tips the dregs into the spring.* “That was the last of the bitter. We'll brew the next pot properly, young man. We'll see how it tastes.”",
      4
    ),
    o(
      "Listen to her, without defending yourself once",
      "*She talks for a long while, unhurried. You don't interrupt. When she stops, she looks faintly surprised.* “You listened. Young people never listen.” *She refills your cup, properly this time.* “There. You're forgiven, and I feel two hundred years younger.”",
      4
    ),
    o(
      "Brew her a fresh pot, exactly long enough",
      "*She watches your hands, the water, the leaves, and says nothing until the very moment you pour.* “...Exactly long enough.” *She sips, and her face softens.* “Someone taught you patience. Mm. Perhaps it was me.”",
      3
    )
  ),

  // ---------------------------------------------------------------- Frostveil
  mend(
    "qinshuang",
    "*Qin Shuang kicks your door open with her sabre already crackling.* “You! Outside! Now!” *She's red to the ears, and not from the cold.* “I don't know what that was, but it was a cheap shot, and cheap shots get a duel!”",
    o(
      "Duel her at full strength, holding nothing back",
      "*Thunder, sparks, and a whole courtyard of broken tiles later, she's flat on her back, laughing.* “That's forty-three! Or forty-two, I've lost count!” *She grabs your offered hand.* “That doesn't count as forgiving you. ...It counts a bit.”",
      4
    ),
    o(
      "Admit it was a cheap shot, and you were wrong",
      "*She stops mid-swing, mouth open.* “You can't just say that! I was going to win it out of you!” *The sabre lowers.* “...Fine. FINE. Apology counted. That's one.” *She glares, scarlet.* “Don't make me count to two.”",
      4
    ),
    o(
      "Bring spicy mutton skewers and sit in her storm",
      "*She eats three skewers furiously, glaring at you through the sleet, then a fourth less furiously.* “You're soaked. Idiot.” *She shoves over so you can share her cloak.* “This isn't forgiveness. It's tactics. Rivals don't let rivals freeze.”",
      3
    )
  ),
  mend(
    "yingxue",
    "*Ying Xue is crouched by the brazier, skinning something, and doesn't look up.* “Wind's turned, Big Cat.” *A sniff.* “You smell like a hunter who left his pack out in the snow.” *The knife keeps working.* “Pack remembers.”",
    o(
      "Crouch by the brazier and tell her straight",
      "*She lets you talk until the coals settle.* “Straight trail. No doubling back.” *She wipes the knife on her furs.* “Good. Pack forgives a straight trail.” *She shifts over and gives you half the brazier.*",
      4
    ),
    o(
      "Bring her something you hunted yourself",
      "*She turns your kill over and checks the cut.* “Clean.” *She sniffs it, twice, as if the cut might be lying.* “...You learned.” *She never says thank you; she starts skinning it for your supper instead, and the wind turns back.*",
      4
    ),
    o(
      "Give her your fur cloak, and stay out in the cold",
      "*She takes the cloak, sniffs it, and wraps herself in it to the nose.* “Smells like you.” *Her eyes narrow above the fur.* “You'll freeze, Big Cat.” *She lifts one side of the cloak.* “Get in. Hounds share heat.”",
      3
    )
  ),
  mend(
    "yanfeiyan",
    "*Yan Feiyan is counting sacks in the granary, lips moving.* “My Lord.” *Formal as a dispatch, every word in its rank.* “Noted that you made the call. Noted who paid for it.” *He makes a mark on the tally.* “Carry on. I will.”",
    o(
      "Ask him how many, and listen to the whole count",
      "*He looks up, surprised, then gives it to you: names, not numbers. You hear every one.* “...Nobody asks how many.” *He sets the tally down.* “You asked. Noted.” *He crosses out the tally mark beside your name.* “Carry on.”",
      4
    ),
    o(
      "Tell him: the cost was yours to carry, not his",
      "*His jaw works.* “That's not how it goes. The marshal carries it.” *You tell him again.* *He breathes out, long and hoarse.* “...Then we carry it together. Like the Gate.”",
      4
    ),
    o(
      "See the whole legion fed tonight, then sit with him",
      "*He watches eight hundred bowls go round before he'll touch his own.* “Everyone's eaten?” *Everyone has.* *He finally sits beside you and eats, and halfway through he laughs, hoarsely.* “You know exactly how to apologise to a starving man.”",
      4
    )
  ),
  mend(
    "lengshuang",
    "*The Snow Queen receives you with her gauntlets back on. She does not speak. The silence stretches until frost thickens on the windows.* “We are displeased.” *A pause sharp as a blade.* “Kneel…” *She stops herself, as she always does with you. This time it costs her.*",
    o(
      "Kneel anyway, of your own will",
      "*The frost on the windows stops spreading.* “...We did not command it.” *You tell her you know.* *Her gauntleted hand settles on your head, steel cold through your hair, and stays longer than a queen's hand should.* “Then We accept it. Rise. That is all.”",
      4
    ),
    o(
      "Stand as her equal and tell her the truth",
      "*She listens without blinking.* “You did not kneel. You did not flatter.” *The frost on the windows begins, very slowly, to run.* “That is why I listen to you and to no one else.” *She drops the ‘We’.* “I was hurt. I am less so now.”",
      4
    ),
    o(
      "Sit by her hidden hearth, unasked, and wait",
      "*She finds you there at midnight, by the hearth no one else is allowed to see.* “Presumptuous.” *She sits down beside you anyway and takes off her gauntlets to warm her hands.* “...Stay. That is not a command. That is all.”",
      3
    )
  ),

  // ---------------------------------------------------------------- Ashen Wastes
  mend(
    "duguxue",
    "*Dugu Xue meets you in the yard with a bare blade and no laugh, which for her is like screaming.* “You cut me, Sovereign. Not with steel.” *She rolls her shoulders.* “By the Tomb, I'd rather you'd used steel. That I know how to heal.”",
    o(
      "Draw your sword and give her a true duel",
      "*A hundred exchanges, no mercy on either side. When it's over she's grinning with blood on her lip.* “There. That's the man.” *She knocks her forehead against yours.* “Don't you dare cut me the other way again.”",
      4
    ),
    o(
      "Tell her straight, with your guard down",
      "*She listens with the blade resting on her shoulder.* “No guard.” *She grunts.* “Stupid opening. Brave.” *She sheathes her sword.* “Fine. I'll take that over an apology with armour on.”",
      4
    ),
    o(
      "Drink sorghum straight from the jar with her",
      "*She drinks, you drink, she drinks.* “You're bad at this.” *She drinks.* “...I'm still angry.” *She hands you the jar back and finally laughs.* “Less angry. The Tomb take you, Sovereign. Pass the jar.”",
      3
    )
  ),
  mend(
    "yanming",
    "*The forge is cold. Yan Ming sits at it with her arms crossed, which nobody in Furnace Town has ever seen.* “Know what happens when you quench too fast, Sovereign? The steel cracks. Doesn't show for a while.” *She doesn't laugh.* “Then it does. I'm showing.”",
    o(
      "Light the forge with her, and talk while it heats",
      "*She lets you work the bellows. You talk. The coals go from black to red to white.* “There.” *She sets the first piece in the fire.* “A crack's not the end of a blade, if the smith's honest about it. You were. Hand me the tongs.”",
      4
    ),
    o(
      "Admit the flaw plainly, and ask her to temper it",
      "*She stares at you, then the big laugh finally comes, startled out of her.* “Asking a smith to fix you!” *She grabs your collar and kisses you, soot and all.* “Fine. Folded, tempered, mended. You'll ring true again, {name}.”",
      4
    ),
    o(
      "Bring spiced amber ale and a hard day's work",
      "*You bring the ale and work the forge till your hands blister. She inspects the calluses.* “Honest calluses.” *She drinks.* “That's the only apology a smith believes. Sit down before you fall down, Sovereign.”",
      3
    )
  ),
  mend(
    "tieshan",
    "*Tie Shan has made stew. A pot that feeds twenty. He is eating it alone.* “Sect Master.” *Not little brother.* *He does not offer you a bowl, which is the cruellest thing he has ever done.*",
    o(
      "Sit down across from him and wait for the bowl",
      "*An hour. The stew cools. You don't move.* *Finally he grunts, fills a bowl and pushes it across.* “Eat, little brother.” *He watches you take the first spoonful.* “Wall's still standing. That's the whole of it.”",
      4
    ),
    o(
      "Tell him plainly why you did it",
      "*He listens and chews.* “Hn.” *He chews some more, the whole of a slow mouthful.* “Wouldn't have done it.” *He fills you a bowl anyway.* “Didn't have to. You did. You told me. Eat.”",
      4
    ),
    o(
      "Cook for him yourself, however badly",
      "*He tastes. Chews. Sets the spoon down, which he never does mid-bowl.* “Terrible.” *He eats the whole bowl, then another.* “Forgiven, little brother.” *Deadpan:* “Never cook again.”",
      4
    )
  ),
  mend(
    "fengling",
    "*War-drums. Actual war-drums, outside your hall. Feng Ling strides in in full armour and slams her gauntlet on your table.* “We have been insulted, Sovereign. We came to discuss it the way the Twelve Banners discuss insults.” *She leans in.* “Loudly.”",
    o(
      "Stand up and shout back, as her equal",
      "*You match her roar for roar until the drummers outside stop to listen. Then she laughs from the belly.* “Ha! There he is!” *She claps you on the back hard enough to bruise.* “Treaty restored. Next time, shout first.”",
      4
    ),
    o(
      "Concede the field: “I was wrong, Queen.”",
      "*She blinks. The drums stop.* “...No siege? You just open the gate?” *She sits heavily on your table.* “That's no fun at all. Forgiven. I hate it. Pour me some wine.”",
      4
    ),
    o(
      "Win her a banner in the field. Don't just give it",
      "*Three days later you plant a captured banner in front of her tent.* *She runs her hand along the torn silk.* “Taken, not given.” *Her grin is all teeth.* “You know how to court a war-queen. Insult forgotten. Mostly.”",
      3
    )
  ),

  // ---------------------------------------------------------------- Velvet Abyss
  mend(
    "meiying",
    "*Every lantern in your chambers has been replaced with fox-fire, and Mei Ying lounges in nine illusory tails, smiling much too wide.* “Darling liar. I'm not upset. Look at me, perfectly not upset.” *One tail lashes and the illusion stutters.* “...I've fooled emperors with less effort. Why is it so hard with you?”",
    o(
      "Tell her you see through it, and you're staying",
      "*The tails flicker out, eight at once. One silver-violet tail is left, ragged at the tip.* “You always see through it.” *Plain and quiet:* “That was the part that hurt. That you saw, and did it anyway.” *She leans into you.* “Stay. That's all.”",
      4
    ),
    o(
      "Apologise plainly, with no flourishes",
      "*She stares at you as if you'd drawn a knife.* “No flourishes. Oh, that's cruel, little villain. I don't know what to do with plain.” *She hides her face in your sleeve.* “...Forgiven. Say it again some time. Plainly.”",
      4
    ),
    o(
      "Let her steal something of yours, unprotested",
      "*She takes your jade hairpin, then your ring, then waits for you to protest. You don't.* “You're letting me rob you.” *A slow, delighted grin.* “That's the most romantic thing a mark has ever done. I'm keeping all of it. And you.”",
      3
    )
  ),
  mend(
    "shuyao",
    "*The soul-lanterns go out one by one as you enter. Shu Yao stands perfectly still among them.* “If it please you, Sovereign, this one would like to be very calm for a while.” *The last lantern dies.* “Once she waited four hundred years for a man who chose his destiny over her. She did not think to wait again.”",
    o(
      "Relight her lanterns one by one, saying her name",
      "*Shu Yao. A lantern glows. Shu Yao. Another.* *By the ninth she has turned to watch you.* “You are saying it aloud.” *Her voice is barely a breath.* “This one forgives you, if it please you. Say it once more.”",
      4
    ),
    o(
      "Sit down in the dark and tell her you won't leave",
      "*You sit among the dead lanterns. Time passes, the way it does for ghosts.* *At last a cold hand finds yours.* “You did not drift away.” *Very dry, very quiet:* “How unlike a hero. This one approves.”",
      4
    ),
    o(
      "Ring silver spirit bells at dusk outside her door",
      "*Three evenings of bells. On the fourth the door opens.* “The whole hall can hear you, Sovereign.” *Her lips twitch.* “That was rather the point, wasn't it.” *The lanterns behind her are lit again.*",
      3
    )
  ),
  mend(
    "yanluo",
    "*Yan Luo has his ledger open on the block. There is a new line in it, and the ink is still wet.* “Sect Master. I've entered a charge.” *He turns the ledger toward you.* “I have not yet written the sentence. Procedure says the accused may speak first.”",
    o(
      "Plead guilty, without mitigation",
      "*He regards you as he would a ledger that has, against all precedent, balanced.* “No mitigation.” *He writes: ‘Sentence commuted. The accused did the rare thing.’ He closes the ledger.* “Sit. One cup only.”",
      4
    ),
    o(
      "Present your full defence, every reason",
      "*He hears it all with judicial patience, nodding at each point of procedure.* “A sound defence. I still find the act regrettable.” *He blots the page.* “Verdict: forgiven, with a note in the margin. I keep a very long margin for you, Brother.”",
      4
    ),
    o(
      "Pour the blood-wine, one cup each, and wait",
      "*He looks at the cup, then at you.* “Bribing the court.” *He drinks.* “...It is very good wine.” *The rare laugh comes, low and unnerving.* “Case dismissed. Don't tell the Empress I'm this cheap.”",
      3
    )
  ),
  mend(
    "yemo",
    "*Empress Ye Mo does not rise when you are announced. She does not even look bored. She looks politely, perfectly uninterested, which is worse.* “We were told you would come. We have had twelve centuries of people coming to apologise. They blur.” *She turns a black orchid in her fingers.* “Surprise us, villain. Or don't trouble us.”",
    o(
      "Surprise her: no apology, only the naked truth",
      "*Her eyes lift from the orchid.* “...Oh.” *She sets it down.* “I. Very well: I am interested.” *She pats the throne's arm beside her.* “Sit. You were cruel and honest about it. That is the rarest thing in my court.”",
      4
    ),
    o(
      "Speak to her as a friend, not an empress",
      "*Something unguarded crosses her face, and she looks away too late to hide it.* “Friend. You would say that word to me.” *A long silence.* “I was hurt, {name}. I am told that is what friends do to each other. Don't make a habit of it.”",
      4
    ),
    o(
      "Bow with perfect manners, and let her see your teeth",
      "*She watches your flawless bow and the smile that is all predator.* “There it is.” *She laughs, low and delighted.* “The thing I fell for. You may stay. We were very nearly bored of you, and you've ruined it.”",
      3
    )
  ),

  // ---------------------------------------------------------------- Upper Citadel
  mend(
    "shenyi",
    "*Shen Yi stands in the Sword Pavilion with her blade unsheathed and laid flat across her palms, as if presenting evidence.* “This one has reached a verdict on your recent conduct, Sect Master.” *Her composure holds. Barely.* “By the Pavilion's rites, the accused may speak before sentence. This one would like very much for you to speak.”",
    o(
      "Answer every charge, honestly and in order",
      "*She listens like a judge, then like a friend, and somewhere in the third charge the blade on her palms begins to tremble.* “You did not evade one of them.” *She sheathes it.* “Verdict: forgiven. This one will be watching. Closely.”",
      4
    ),
    o(
      "Accept her verdict: guilty. Ask for a sentence",
      "*She blinks.* “You accept.” *Then the composure cracks, all at once.* “I was so angry. I am mortified by how angry I was.” *Scarlet, formal again:* “Sentence: a dawn duel, and tea after. This one will pour.”",
      4
    ),
    o(
      "Watch the cloud-sea at dawn with her, and wait",
      "*The cranes rise from the Sword Pavilion as the sun breaks the clouds. She says nothing until the last crane is out of sight.* “You waited without asking.” *She lets her shoulder touch yours.* “This one has decided. You may stay beside her.”",
      3
    )
  ),
  mend(
    "qingmo",
    "*Qing Mo is writing in the Annals when you arrive. She doesn't stop.* “Strictly speaking, I'm not angry. I'm recording.” *Scratch of the brush.* “Footnote: the Sovereign, who asked me to write only true things, did a thing I would rather not have had to write down.”",
    o(
      "Give her a primary source: the whole truth",
      "*She takes notes as you speak, then stops taking them and simply listens.* “A primary source. Unredacted.” *She sets the brush down.* “The record is amended. So, for what it's worth, is the chronicler.”",
      4
    ),
    o(
      "Ask her to footnote your apology, verbatim",
      "*She raises one ink-stained brow.* “Verbatim. You want it in the Annals.” *She writes it, word for word, then glances up.* “Strictly speaking, that is now history. You can never take it back.” *A small smile.* “I'll hold you to it.”",
      4
    ),
    o(
      "Concede the argument before she can make it",
      "*She opens her mouth, closes it.* “That's cheating. I had citations.” *She writes on the back of your hand, in very small characters: ‘conceded’.* “There. Recorded. Now come and lose the next argument properly.”",
      3
    )
  ),
  mend(
    "lingxiao",
    "*Ling Xiao sits at the Go board, alone, a game half-played.* “Sect Master.” *A stone placed.* “For a hundred and fifty years I followed orders without asking why. I swore I would ask, from now on.” *He looks up.* “So. Why?”",
    o(
      "Give him the why, all of it",
      "*He listens like a field commander receiving a report: still, attentive, missing nothing.* “Understood.” *He places a stone.* “I would have chosen otherwise. But I asked, and you answered. That is all I ever wanted from a commander. Brother.”",
      4
    ),
    o(
      "Admit you had no good answer",
      "*His hand stops over the bowl with a stone still in it.* “...In a hundred and fifty years, every commander I served had an answer. The answers were usually lies.” *He clears the board.* “Then we find a better one together. Sit. Your move.”",
      4
    ),
    o(
      "Sit and play the game to the last stone with him",
      "*You play until the lamps burn low and the board is full.* *He counts the territory, twice.* “Half a point.” *Understated, for him a roar of laughter:* “To me. I believe that settles it.”",
      3
    )
  ),
  mend(
    "moqing",
    "*Mo Qing sits on the observatory steps with his blindfold on, the way he wore it in the bad years.* “I saw this coming, young master. Forty nights ago, in the third house of the Ox.” *A small, tired smile.* “I had hoped I was misreading. I have not misread anything in years.”",
    o(
      "Ask him to take off the blindfold and look at you",
      "*He hesitates, then unties it.* *His eyes find yours, not the stars.* “Ah.” *He laughs softly.* “The sky said one thing. Your face says another. I trust the face, young master. I always did, once I learned how.”",
      4
    ),
    o(
      "Tell him: it was written. It needn't stay so",
      "“Was written.” *He turns the words over like a coin.* “You keep teaching an old fatalist new grammar.” *He tucks the blindfold into his sleeve.* “Very well. It was written. It is mended. I like the tense.”",
      4
    ),
    o(
      "Sit with him through the hour of the rat, with tea",
      "*You pour. He drinks. The stars wheel overhead and neither of you reads them.* “Quiet tea at the hour of the rat.” *He sighs, content.* “You remember my small pleasures, young master. That's worth more than any prophecy.”",
      3
    )
  ),
  mend(
    "huaqing",
    "*Empress Hua Qing receives you on the Cloud Throne with her crown on, which she has not worn in your presence since the rift.* “I've drafted three edicts this morning, Sovereign. One exiles you. One imprisons you. One does nothing at all.” *She lays them side by side.* “I'm undecided. Persuade me.”",
    o(
      "Don't flatter her. Tell her she's right",
      "*She studies you for a long while.* “Three thousand years of courtiers, and not one has ever said that without wanting something.” *She burns the first two edicts.* “I'll keep the third. It does nothing at all. I find that's what I wanted.”",
      4
    ),
    o(
      "Pick up the third edict and sign it with her",
      "*She watches your brush stroke beside her seal.* “Presumptuous.” *The faintest crack in that perfectly straight face.* “Correct, but presumptuous.” *She removes her crown and sets it aside.* “Sit. We'll discuss the terms of your presumption over nectar.”",
      3
    ),
    o(
      "Bring celestial nectar in plain clay cups",
      "*She turns the clay cup in her hands twice.* “Plain cups.” *She drinks.* “You remembered.” *She does not say she forgives you; she says she'll have the Pavilion keep a cup like that by her throne. It's the same thing.*",
      3
    )
  ),

  // ---------------------------------------------------------------- Starfall & Eclipse
  mend(
    "xinglan",
    "*Xing Lan doesn't look up from her book.* “Don't. I know how this conversation goes. You'll say…” *She stops, and turns a page she isn't reading.* “No. I don't, actually. You were never in any draft I read. That's the problem. I don't know whether to forgive you, because nobody wrote it.”",
    o(
      "Tell her to write it herself, in the margin",
      "*She stares at the blank margin, brush hovering.* “Write it myself.” *She writes something, small, and hides it with her hand.* “...Done. I'm not showing you.” *A startled almost-smile.* “It ends well. I was surprised too.”",
      4
    ),
    o(
      "Say something she can't possibly predict",
      "*You do. She opens her mouth to cut you off, and can't.* “I didn't…” *She closes the book.* “I didn't see that coming at all.” *She goes quiet with surprise, then laughs once.* “That's the only apology that could ever work on me. Infuriating man.”",
      4
    ),
    o(
      "Watch an uncatalogued meteor shower with her",
      "*She lies back on the observatory roof beside you, counting streaks no one has ever named.* “Fourteen. Fifteen. That one has no record at all.” *Her hand finds yours in the dark.* “Fine. Forgiven. Unplanned, uncatalogued, forgiven.”",
      3
    )
  ),
  mend(
    "chiyue",
    "*Matriarch Chi Yue lounges on the edge of her throne, watching a blood-moon eclipse she has apparently summoned for the occasion.* “Boy. I have been betrayed by three Immortal Monarchs, my own daughter and the sky itself. You are not the worst.” *She sips something older than dynasties.* “But you are the first in a thousand years to surprise me unpleasantly. Do explain.”",
    o(
      "Call her bluff: she's not as indifferent as she plays",
      "*Her cup stops halfway to her lips.* “...Bold.” *A slow, dangerous smile.* “Thirty thousand years, and you're still the only one who calls my bluffs.” *She sets the cup down.* “Yes, boy. It stung. Now come here and make it stop.”",
      4
    ),
    o(
      "Explain unhurried, as one ancient to another",
      "*She listens with her chin on her hand as the eclipse crawls across the sky.* “Mm. A reasonable move, played badly.” *She pours you a cup of the old wine.* “I've done worse to better people. Drink, boy. You're forgiven, which almost no one is.”",
      4
    ),
    o(
      "Offer a forbidden elixir and a long, decadent evening",
      "*She sniffs the vial and arches a brow.* “Older than the Tribunal. Where did you…” *She laughs, delighted.* “Never mind. Bribery, decadence and good taste. You remembered what I like. The rest of the night, boy, belongs to me.”",
      3
    )
  ),
];
