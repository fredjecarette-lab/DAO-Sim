import type { FriendWords } from "./types";

// Shen Lian: a hundred and forty, headmistress of five troublesome students, and still blowing the lids off things.
export const FRIEND_SHENLIAN: FriendWords = {
  id: "shenlian",
  game: "draughts",
  pick: "Draughts. Six little men a side, and you’re obliged to jump whenever you can. I’ve had decades like that.",
  plays: {
    pitch: {
      in: [
        "In the mouth. There, and you were frowning at it as if it had a temperature.",
        "Two points, very clean. I’d let you hold the tongs for that.",
        "Straight in. Some men need a map, child. Carry on.",
      ],
      inHers: [
        "Two. A hundred and forty, no spectacles, and I had a bun in the other hand.",
        "I’ve been dropping things into narrow hot vessels since before your grandfather could walk. That one wasn’t even hot.",
        "In it goes, and never touched the sides. Write that down for my students. Leave out who said it.",
      ],
      ear: [
        "Through the ear! Well, now. Where’ve you been hiding that, and does it come in tablets?",
        "Three. Show me those fingers. No, I’m not checking for anything, I just think that they’ve earned it.",
        "That’s a surgeon’s throw. Wasted on a sovereign. You could’ve had an honest trade.",
      ],
      earHers: [
        "The ear, little Sovereign. It’s where I usually have to shout at people, so I know the way.",
        "Three! My shoulder’s going to send me a letter about it tomorrow. Worth every word.",
        "Ha! Did you see it wriggle through? I’d like to pretend that was science.",
      ],
      miss: [
        "That’s gone clean past, child. I’ve seen better aim from a man being sick.",
        "On the floor. Take a breath, let it out, and stop trying to impress me. I was impressed on the stairs.",
        "Missed. Dose too strong, patient too eager. We’ll halve it.",
      ],
      missHers: [
        "Damn. I was thinking about dinner. It’s an occupational hazard, thinking about dinner.",
        "Floor. Say one word about my age and I’ll put something in your tea that makes you honest for a week.",
        "Well, that’s how I lost the east window, too. Pass me another.",
      ],
      plan: [
        "The vase has wandered off again. Find it first and throw second. You’d be amazed how many physicians get that backwards.",
        "Three behind, are you? Then the mouth won’t cure it. Try the ear, child, and grit your teeth.",
        "You’ve got the lead, so be boring. Boring’s how I got to be this old. Between explosions.",
      ],
    },
    draughts: {
      take: [
        "Off he goes. He had a wife, you know. He bored her stiff. She’ll be fine.",
        "You’ve had one of mine. I’d noticed him going pale since the last move.",
        "Taken, and quite right too. The rules say that you must, and I say it’s good for you.",
      ],
      takeHers: [
        "Hop. That’s one of yours in my saucer, child. I’ll keep him warm.",
        "I had to take him. It’s compulsory. It’s the only rule I’ve ever enjoyed obeying.",
        "He was standing there with nobody behind him. I’ve told you about going out without a coat.",
      ],
      chain: [
        "One, and another? Slow down, you’ll get hiccups.",
        "Two at a sitting! I laid that out so neatly for you, and I didn’t even know I was cooking.",
        "And on, and on. You’re like a dog in a butcher’s, little Sovereign. I’m half proud.",
      ],
      chainHers: [
        "Hop, and hop again. My knees can’t do that any more, so I let the pieces have the fun.",
        "Two for the old woman. Close your mouth, child, you’ll catch a draught.",
        "One leads to another. That’s how I explained most of my youth to the Council, as well.",
      ],
      crown: [
        "All the way to my back row, and he wants a hat. Fine. Hats off to him, or on.",
        "You’ve been crowned. He’ll be wanting to walk backwards now. They always do, once they’re somebody.",
        "I saw him coming and I didn’t stop him. I’ve a weakness for the ones who just keep walking.",
      ],
      crownHers: [
        "Crowned! Look at her. Backwards, forwards, answers to nobody. I know exactly how she feels.",
        "My girl’s made it to the far side. It took patience, and you gawping at my left flank.",
        "There she sits, with her crown on. Expelled from the near row, and see how that turned out.",
      ],
      plan: [
        "If you can jump, you must, and so must I. So think about what you’re feeding me, and why I’d hate to swallow it.",
        "Leave your back row at home as long as you can. The minute it goes out, I’m putting on a crown.",
        "Walk them in pairs, child. A piece with a friend at its back can’t be jumped. People either.",
      ],
    },
  },
  claims: {
    day: [
      {
        line: "I’ve won, so you’re mine for the length of a tasting. Three spoons. One’s a tonic for the liver, one’s my lunch, and one’s for polishing brass. Tell me which is which, and don’t swallow till you’re sure.",
        pay: ["The brown one’s lunch", "Which one’s the antidote?"],
        back: "The brown one is never lunch. *She takes the spoon away from you in good time, and looks at the end of it.* Hm. I’ve been putting that on the door knobs. Well, you’ve a fine palate for brass, little Sovereign, I’ll say that.",
      },
      {
        line: "The loser reads to the winner. It’s my students’ essays. I’ve forty pages here on ‘Moisture’, and if I have to go through them on my own, then somebody’s going to be expelled, and I swore I’d never do that to a child.",
        pay: ["I’ll do all the voices", "Which of them is worst?"],
        back: "The third one. He’s spelled ‘vapour’ four ways and got the answer right in every one of them. *She puts her feet up and shuts her eyes.* Do him with a lisp. No. Do him nicely. He tried so hard on the diagram.",
      },
    ],
    night: [
      {
        line: "I win, {name}. So here’s my fee. *She slides out a card with one finger and turns it up, unhurried, between the lamp and the plum wine.* Painted from life, and I didn’t let him flatter me. I told him to put in everything I’d earned.",
        pay: ["He was an honest man", "I’d like a second opinion"],
        back: "He needed to lie down after. *She watches you look, with her chin on her fist.* You know what I like about you? The young ones look at that and think ‘still’. You’ve never once thought ‘still’. You just think ‘yes’.",
      },
      {
        line: "House rules: the loser gets the lamp, and the winner gets undivided attention. I’ve had professors who couldn’t manage it. *Her hand is flat on a card, and it doesn’t move yet.* Pulse first. Oh, that’s quick. I’ve not even turned it over, {name}.",
        pay: ["Then turn it over", "Your hand’s doing that"],
        back: "*She turns it, and there’s the picture, and there’s the woman, wearing the same slow look.* A hundred and forty years I’ve been telling people not to exceed the dose. Move that lamp closer. I’m about to be a very poor example.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "shenlian_g_dice",
        about: ["xuanji"],
        line: "Xuan Ji’s owed me dice money for a hundred years. Yesterday she paid. Not in silver, oh no. She paid me in prophecy. She looked into the smoke, and she said, ‘You will regret the soup,’ and then she went home.",
        replies: [
          { say: "Which soup?", back: "That’s the whole bill, child! She won’t say! I’ve had nothing but bread for nine days. I dream about broth. I turned down a bisque that would’ve made you weep. A century of friendship, and she’s got me beaten with four words.", later: "I had the soup. I couldn’t stand it. And it was perfect, little Sovereign, and I regretted every one of the nine days I’d gone without. That old witch. She was right." },
          { say: "Pay her back in kind", back: "I’ve sent her a pill in a box. Gold paper. The label says, ‘You’ll know when.’ It’s a peppermint. *She rubs her hands together.* She’ll have it on her bedside table for forty years." },
        ],
      },
      {
        id: "shenlian_g_turnip",
        about: ["yaoling"],
        when: { arc: "pa_disciple_who_outlives" },
        line: "There’s a turnip living in my third cauldron. Yao Ling put it there. My own heir, child. It was poorly, and the bronze is ‘just the right sort of warm’, and now it’s settled. She’s asked me not to light the fire until it’s ready to talk about leaving.",
        replies: [
          { say: "You could simply evict it", back: "I went in with a spade! I’d got my sleeves up. And it had put out a leaf. One. Like a hand out of a blanket. So I’m brewing in a saucepan now, at the peak of my career, and I say good morning to a vegetable.", later: "The turnip’s moved out. Yao Ling carried it down to the beds, and she had the whole class wave. And I went to light the cauldron, and I stood there. It looked so big, child." },
          { say: "She’s three hundred years old", back: "And she’s still got no more notion of property than a bee. She’s just the same with the lineage. I say ‘one day all this’ll be yours,’ and she says, ‘Oh, good, can the frogs come in?’" },
        ],
      },
      {
        id: "shenlian_g_manners",
        about: ["linyue"],
        line: "I’ve been through Lin Yue’s dispensary. It’s spotless. It’s a joy. But she writes the labels herself, child, so the headache powders say, ‘Please take one, if you’d like to, sorry.’ A mason had a bad head for a week. He didn’t like to impose.",
        replies: [
          { say: "Did you rewrite them?", back: "I did. ‘ONE. NOW. SIT DOWN.’ And nobody would touch those either, they thought the bottle was angry with them. So we’ve met in the middle. ‘Take one, dear, and don’t argue.’ That’s her ‘dear’. I want that understood.", later: "Lin Yue has written a label with no ‘sorry’ in it. She brought it to show me. It only said ‘Rub well in.’ I’ve had it framed." },
          { say: "I’d take it for her", back: "Of course you would, you’d drink lamp oil if she asked you nicely. So would half the valley. That’s what’s so annoying. I spent a century learning to frighten people into health, and she just looks hopeful at them." },
        ],
      },
      {
        id: "shenlian_g_lunch",
        about: ["chilian"],
        line: "You’ll recall that I told Chi Lian her temper was mostly lunch. Well, she’s had it made policy. There’s a man with a hamper who walks three paces behind her. Last month a border went from ‘insolent’ to ‘charming’ on the strength of a pork bun.",
        replies: [
          { say: "Peace by pork bun", back: "The envoys have caught on, they turn up with pastry now. The treaty’s got a grease mark on it. *She wipes a happy eye.* I’ve cured plagues, child, and nobody put up so much as a plaque. I’ve half a mind to ask for one in the shape of a bun.", later: "Chi Lian’s hamper man took a day off. One day! Somebody’s ballroom has got no ceiling. He’s been given a deputy, and a medal." },
          { say: "Would that work on me?", back: "You? You go the other way. Feed you, and you start forgiving people. I’ve told the kitchen to keep it to two dishes on days when there’s sentencing." },
        ],
      },
      {
        id: "shenlian_g_judges",
        about: ["guwen"],
        when: { beat: "ch5_b4" },
        line: "The Pill Conference wants me back. To judge! They threw a fit when I turned up last time, and now it’s ‘esteemed colleague’ and a chair with arms. And who’s got the other chair? Gu Wen. One table, one gong, and a clerk with a wicked sense of humour.",
        replies: [
          { say: "Will the table survive it?", back: "We’ve agreed on terms. He marks method, I mark nerve, and neither of us is to sigh. We did a trial run on a boy from the south. I gave him ten and Gu Wen gave him two, and then we both gave him our own handkerchiefs, because he’d burst.", later: "We judged, child, and I’ve a confession. We gave the same mark. To the same girl. We were so upset that we recounted." },
          { say: "Are you going to go?", back: "I’ve said that I’m considering it. I’ve been considering it in front of the mirror, in three different robes. Twenty years I’ve wanted them to ask me, so that I could say no. And do you know, I seem to have mislaid the no." },
        ],
      },
      {
        id: "shenlian_g_gourd",
        about: ["hanfeng"],
        line: "Every rest day Han Feng brings me his gourd to be looked at, like a boy with his slate. I shake it, I smell it, and I put a scratch on the side for how far down he’s gone. It was ten scratches in the spring. It’s three.",
        replies: [
          { say: "You must be proud of him", back: "I told him his eyes were less yellow. From me that’s a sonnet. He went red, and he said that it’s only because the wine’s got worse. So I’ve been watering his jar since the summer. And he knows, and I know, and nobody’s said a thing.", later: "Han Feng’s gourd came in with no scratches to add. I shook it. It was tea. I said, ‘Hm,’ and he said, ‘Hm.’ I had to go and shout at a student." },
          { say: "What do you talk about?", back: "Knees. Weather. Whether soup’s a food. He sits just where you’re sitting. *She fishes out a scrap of blue wool from under your cushion and looks at it.* And he’s learning to darn, it seems. Badly. Say nothing, child." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "So {realm} belongs to you now, little Sovereign. I sent for a jar of their mud. Everyone else asks after the treasury. But it’s good mud, it’s got iron in it, and something that made my spoon go blue. I haven’t slept.",
          replies: [
            { say: "Is the spoon all right?", back: "The spoon’s better than it’s ever been. It’s the table I’m worried about. *She pats your knee, absently, twice.* You go on collecting kingdoms, child. I’ll go on licking them." },
            { say: "You could ask how I am", back: "I looked when you came through the door. Left knee, no sleep, and you’ve bitten your thumb. You’ll live. There’s a poultice under your hat. I put it there while you were talking." },
          ],
        },
      ],
      arrival: [
        {
          line: "I’ve had a look at {who} for you. Sound heart, good teeth, and jumps at a slammed door. I’ve been round the corridor with a bit of felt for the doors. It’s cheaper than a tonic, and nobody has to be told that they need it.",
          replies: [
            { say: "You’re kinder than you let on", back: "Repeat that, and I’ll tell them what you called my sofa, that time you had the fever. *She licks a thread and pokes it at a needle.* It’s only felt." },
            { say: "Did you do that for me?", back: "Your door? The first week. You’ve been here all this time thinking that it was well hung." },
          ],
        },
      ],
      wedding: [
        {
          line: "Another wedding! I danced with four uncles, and one of them will never be the same. And {who} came and sat by me with her shoes off, bless her, and asked if I’d any advice. A hundred and forty years’ worth, child. I kept it to a page.",
          replies: [
            { say: "What was on the page?", back: "‘Eat breakfast together. Laugh in the bath. Never go to sleep on a clever remark.’ There was some more on the back, with a sketch. She’s folded it very small, so she’s read it." },
            { say: "Which uncle?", back: "The bony one. He told me that he hadn’t danced since his wife died. So I gave him my worst jokes for three tunes running. He’s written, you know. He wants to learn about compost." },
          ],
        },
      ],
      office: [
        {
          line: "{who}’s been given a seal? High time that somebody was. I’ve sent up my usual for new officials: a jar for the stomach, a jar for the nerves, and an empty one for screaming into. Nobody ever thanks me for the third till winter.",
          replies: [
            { say: "Could I have an empty one?", back: "Yours is on the shelf behind you. Blue lid. It’s had your name on since they first called you Sovereign. *She doesn’t look up.* It’s soundproof. I tested it, after that letter from the Council." },
            { say: "You’d make a fine official", back: "I’d make a dreadful one, and we’d all enjoy ourselves. Give me a seal, and by supper there’d be a tax on pomposity. You’d be able to pave the river." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}! I was pouring off a distillate, and it went up, child, straight up out of the beaker, and stood in the air like a cat on a fence. I’ve got it in a bottle. I’ve written ‘{name}, Tuesday’ on it. No idea what it does.",
          replies: [
            { say: "Should I drink it?", back: "Good heavens, no. One of us ought to be sensible. *She holds it against the light, where it’s turning slowly, all by itself.* Isn’t it gorgeous, though? That was you, being pleased." },
            { say: "How do I look, teacher?", back: "Taller. No, you’re not, it’s only that you’ve stopped apologising with your shoulders. I’ve been working on those shoulders for years. Trust you to go and fix it with lightning." },
          ],
        },
      ],
      shadow: [
        {
          line: "I heard that you went out and dealt with that shadow by hand. Shirt off. No, not for the usual reason. I want to see whether you’ve cracked that rib again, and I want you to tell me about it in the wrong order, so I’ll know which bit you’re leaving out.",
          replies: [
            { say: "I ran. Then I won", back: "And in between, you stood there while somebody hit you, so that he wouldn’t hit anybody else. *She prods, not very gently, and grunts.* Sound. You’re an idiot. Put your shirt on before I lose my train of thought." },
            { say: "The rib’s fine, I swear", back: "They all swear. I’d a man swear with his ear in his pocket. *She has her palm flat on your side, and she keeps it there for three slow breaths.* Hm. So it is. Well, somebody’s got to look." },
          ],
        },
      ],
      ruling: [
        {
          line: "I sent my five down to watch your last ruling, instead of a lecture. I asked them what they’d learnt. Four said ‘law’. And the skinny one said, ‘He read the smudged bit twice.’ I could’ve wept on that boy’s horrible hair.",
          replies: [
            { say: "The smudge mattered", back: "It’s always the smudge. Any fool can read the clean part. I got thrown out of a sanctuary by nine men who’d read the clean part. *She sniffs, and refills your cup until it’s dangerous.* Good lad." },
            { say: "He’s welcome any time", back: "Don’t tell him that, he’ll bring a stool. He’ll bring notes. He’d have your throne facing the other way by Friday, for the light, and the worst of it is, he’d be right." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "{who} thrashed you at {game}, did they? Come here. Eyes. Tongue. Ah. Acute pride, with swelling. It’s very common, and I’ve never yet lost anybody to it.",
          replies: [
            { say: "Is there a cure?", back: "A bigger thrashing. It drives out the first one. Set up the board, child." },
            { say: "It only hurts when I laugh", back: "Then I’ll be careful. *She isn’t. She’s got the story of the abbot’s leech halfway out already.*" },
          ],
        },
        {
          line: "Lost to {who} at {game}. I had it from a student, who had it from a porter, who’s asked for something for his cough. That’s how I run this mountain, you know. Coughs.",
          replies: [
            { say: "What did the porter say?", back: "That you shook hands and went back for another. I gave him the good syrup, for that." },
            { say: "Let me beat you, then", back: "Out of charity? I’d sooner sell you a tooth." },
          ],
        },
      ],
      won: [
        {
          line: "You beat {who} at {game}! Look at you, you’re shining like a buttered loaf. Enjoy it. It wears off in about an hour, and then the knees start.",
          replies: [
            { say: "My knees are splendid", back: "They’re adequate. I’ve seen the splendid ones. In a temple. On a statue." },
            { say: "I’d like it to last longer", back: "Then don’t scratch it. Tell the tale to one person, who likes you, and leave it at that. There. You’ve told me." },
          ],
        },
        {
          line: "Hm, so {who} went down at {game}. Did you send anything round? I always sent a cake to people I’d beaten. It confuses them, and one likes to be asked back.",
          replies: [
            { say: "What sort of cake?", back: "Poppy seed. A sensible amount. Well, I say sensible. The Abbot of White Cloud slept through a coronation." },
            { say: "I sent a kind word", back: "Cheaper than flour, and it keeps. You’re learning, little Sovereign. I’d still have gone with the cake." },
          ],
        },
      ],
    },
    views: {
      linyue: "I’ve taught cleverer girls, and I’ve taught braver ones, and I’d swap the lot for Lin Yue. She once came to tell me that my dosage was wrong. She was shaking like a wet dog. And she stood on my rug, and she stayed there till I’d looked. It was wrong, child. Somebody’s alive because of that rug.",
      yaoling: "My disciple’s older than I am, she’s got moss on her good hat, and she’ll bury me. I used to lie awake over that. Then I heard her telling a seedling about me, in the present tense, for practice. ‘Shen Lian says.’ Not ‘said’. I’ve slept very well since. The fungus has got plans for me.",
      guwen: "Pompous, stiff as a frozen sock, and he’s got a nose on him like a legal opinion. We’ve wasted twenty years being right at each other. When he walks in here, I tell him that his collar’s a disgrace. And if Gu Wen ever stopped walking in, I don’t know who I’d be cleverer than. Damn the man.",
      xuanji: "We met over a corpse. Neither of us had done it. A century on, she’s the only soul alive who remembers me before I was frightening. She sees everything coming, Xuan Ji, and she never warns you, she just turns up beforehand with a bottle and talks about hats. When that woman brings two bottles, I make my will.",
      hanfeng: "There’s a kind of man who’ll tell you that he doesn’t care, while he’s cutting up your meat. I’ve had Han Feng on that stool, grumbling, every week for years, and in all that time he’s never complained about a single thing that was actually wrong with him. I have to find it by poking. He yelps very politely.",
      huaqian: "She was brought up on poison, a spoonful at breakfast. I’ve read all there is on it, and I’d like to dig up whoever wrote it. So I taught Hua Qian to make toffee. That’s all. It’s hot sugar, and you’ve got to stand there. She ate the first piece as though someone was going to stop her.",
      waner: "I’ve a great deal of time for Wan’er. She came to me for a poison once, for a play, and she wanted to know if it’d hurt the actor’s throat. She asked me twice. I’ve known saints who’d not have asked at all. She’s a kind girl who’s got herself dressed in the dark, and come out in feathers.",
      qingxue: "Lovely posture. You could hang a coat on Su Qingxue. She came to ask me about a pain, here, whenever a certain person was late home. She’d drawn a chart. I told her what it was called, and she thanked me, and wrote it down, and asked me how it was spelled. I’ve never been so fond of a chart.",
    },
  },
  pastime: {
    kind: "brew",
    title: "Something Inadvisable",
    place: "Her private furnace, door bolted",
    start: [
      "Bolt that, child, and take off anything you’re fond of. The Sanctuary banned this one twice. It goes in as it’s written, quickly, or it goes through the roof.",
      "Now, it isn’t dangerous. It’s opinionated. Drop them in just as I show you, before the heat goes, and if it hisses, compliment it.",
      "Sleeves. Goggles. Those are my spare eyebrows, don’t sit on them. Follow the order, little Sovereign, and I’ll follow you, at a distance of about nine feet.",
    ],
    mid: [
      "Not yet, not yet... now. Oh, well dropped.",
      "It’s purring. That’s either very good or it’s the other thing.",
      "Next! It gets sulky if you make it wait.",
      "Purple’s allowed. If you see green, we’re leaving.",
      "You’ve got your tongue out. Leave it. It helps.",
    ],
    splendid: [
      "Do you hear that? *There’s nothing to hear. The whole room is holding perfectly quiet, and the thing in the bowl is glowing like a peach.* Twenty years, child, and I’ve never got it past pink. I’m going to need to sit on you, or a chair.",
      "Every drop, bang on its beat! I shall write to the Sanctuary tonight, and I’ll be gracious, and I’ll be so smug that they’ll have to open it with tongs. Come here, you wonderful creature, you’ve soot on your nose.",
      "Would you look at that. It’s stopped arguing. One hot thing, one cold thing, in the same pot, and they’ve decided to get on. I was expelled for saying they would. Drink to it, little Sovereign. Not with it.",
    ],
    fair: [
      "It works. It smells like a wet monk, but it works. I’ll tell people that the smell’s for their own good. You can sell anybody anything, if you look stern.",
      "Hm. Eight parts genius to two parts washing-up. One of those went in on the wrong foot, but it’s had a word with itself. We’ll call it ‘mild’, and put a warning on.",
      "Not what I was after. But stick your finger in, go on. Tingles, doesn’t it? That’s somebody’s bad shoulder cured by accident. I built most of my reputation that way.",
    ],
    poor: [
      "Under the table! *A cough, a green flash, and some while later a hand comes down with a biscuit in it.* There. Lovely. Everybody ought to lose a pot now and then, it keeps you off committees. Have I got both of them on? The eyebrows?",
      "Well, that’s glue. I’ve no notion how, but it’s superb glue. The spoon’s ours for life, and so’s the ladle, and I’d take your elbow off that bench, child, fairly soon.",
    ],
    talks: [
      {
        id: "shenlian_p_statue",
        line: "I’ve had a letter from the village at Three Wells. They’re putting up a statue! I put on my good robe to read the rest of it. It’s of the goat, child. ‘In memory of the winter of the fever.’ The goat carried the bags. The goat ate half of what was in the bags.",
        replies: [
          { say: "It’s an outrage. We’ll protest", back: "We’ll do nothing of the sort. I’ve sent them ten taels and some notes on the ears. *She scrapes at the pot for a bit.* They were alive to put it to a vote, you see. All those people, arguing about a goat. I read it four times.", later: "The statue’s up. They’ve sent me a drawing. And there’s a woman on the plinth behind her, ever so small, holding the rope. They’ve got my eyebrows crooked. I’ve pinned it over the sink." },
          { say: "She must have been a fine goat", back: "She was a menace. She bit a tax man through his paperwork. I’ve been in love with several people who had less character. Wash that, would you, and don’t use the good cloth." },
        ],
      },
      {
        id: "shenlian_p_boy",
        line: "The skinny one’s proved me wrong. In front of the class, with chalk. He says I’ve been cooling the lotus too fast since before he was born. I threw a book at him. Then I went and tried it his way, at midnight, with the shutters closed. *She hands you a cloth.* Ask me how it came out.",
        replies: [
          { say: "How did it come out?", back: "It was beautiful. The little toad. I sat on this floor and laughed till I got a stitch. My own master had something I’d done better, once, and called it ‘too much heat’, and I’ve been cross about it for a lifetime. So I went in this morning and told him. In front of the class. With chalk.", later: "I’ve put the boy’s name on the lotus formula, first, and mine under it. He asked if it was a mistake. He’s gone about all week, walking into things." },
          { say: "What was the book?", back: "Mine. The heavy one. He caught it! And he said, ‘Page ninety, teacher, it’s the same error there.’ I’d expel him, if it weren’t that I like getting up in the mornings." },
        ],
      },
      {
        id: "shenlian_p_books",
        night: true,
        line: "At a hundred and forty you’ve got an arrangement with your own bed, {name}. One side’s for me, and the other’s for books. It’s been like that since before the Academy had a roof. *She’s drying a jar that’s been dry for some time.* I moved the books this morning.",
        replies: [
          { say: "All of them?", back: "I kept one back, so I’d have something to pretend to be reading when you came in. *She puts the jar on the shelf, and takes the cloth out of your hands.* I’ve cured seven kinds of plague. You wouldn’t think that a bit of empty mattress could make me so shy. Come along, before I start reading out of nerves.", later: "The books have asked to come back, {name}. I told them there’s somebody sleeping there now. He steals the pillow, and he’s warmer than the encyclopaedia." },
          { say: "Where did you put them?", back: "On the floor, on top of a colleague’s treatise. It’s holding something up at last. *Her laugh is low, and she’s come round the bench to have it nearer you.* Don’t trip over them in the dark. Or do. I’m a physician." },
        ],
      },
    ],
  },
};
