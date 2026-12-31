import type { VisitWords } from "./types";

// Gu Qingcheng when you go to her: she has always known that you were coming, and has never once managed to be ready for it.
const HALL = { art: "halls/shadow_hall_3", name: "The Shadow Hall" };
const HARBOUR = { art: "cities/jade_harbor", name: "The harbour steps" };
const PAVILION = { art: "halls/jade_pavilion_3", name: "The Inner Pavilion" };

export const VISIT_QINGCHENG: VisitWords = {
  id: "qingcheng",
  home: HALL,
  hello: {
    morning: [
      "Good morning, my lord. You were expected at nine. It’s four minutes past, and I’ve been perfectly calm.",
      "You’ve had an egg. It’s on your cuff. I mention it only because three people outside have already written it down.",
      "Come in, and shut the day out. It’s been arriving in envelopes since five.",
    ],
    day: [
      "There you are. I had you reported at the stair, the landing and the door. They get slower as you get closer.",
      "Sit, my lord. Move the Duke of Lan. No, he’s that pile, there. Put him on the floor.",
      "I’m not busy. I’m merely surrounded.",
      "Whatever it is that you want, I’ve decided to be difficult about it. Do go on.",
    ],
    night: [
      "The lamps are low because it’s late, my lord. It isn’t for effect. I’ll own that the effect is good.",
      "Everyone respectable is in bed. Draw up a chair.",
      "I’ve one letter left to read, and I’ve been reading it since you started up the stair.",
    ],
  },
  back: ["Again? I’d barely finished the entry for the last time.", "You forgot your gloves. You don’t own gloves, my lord, but I’m willing to put it down as that."],
  scenes: [
    {
      id: "qingcheng_vs_hiccups",
      place: HALL,
      hour: "day",
      find: "You can’t get near her door. The passage is packed with people in grey, and all of them are listening. One has a pigeon under each arm. From behind the door comes a small, sharp sound: “Hic.” Forty brushes move. “Two short, and one after a pause,” whispers the senior clerk, dead white. “That’s ‘burn the harbour books’.” “It can’t be. She did that one at breakfast.” You try the handle. It’s locked. “My lord?” says Gu Qingcheng’s voice, very level, through the wood. “I’m entirely well. I shall be out in a hic.”",
      answers: [
        {
          label: "Go in. Bring water, and a big cup.",
          tone: "righteous",
          reply: "She lets you in by the width of one person. She’s flushed to the collar, and there’s a hairpin hanging. “Since six,” says Gu Qingcheng. “I’ve recalled two embassies.” You show her how it’s done: head down, and drink from the far side of the cup. She regards you, and it, and shuts her eyes, and does it, and pours half a pint of cold water up her own nose. There’s an awful silence. You both wait. Nothing. “My lord,” she says, streaming, “if you tell a soul,” and she’s laughing too much to get to the price.",
          later: "Not one since, my lord. I did have a moment on Thursday in front of the salt guild. I drank from the wrong side of the cup, and now they’re all doing it.",
        },
        {
          label: "Stay outside, and translate.",
          tone: "neutral",
          reply: "“Hic,” says the door. “‘Go and have your lunch,’” you tell them. They look at one another. “Hic. Hic.” “‘With pudding.’” The senior clerk has written it down before he’s thought. He counts it on his fingers, and his face slowly clears. “Is there one for a half holiday, my lord?” Everybody looks at the door. For some while nothing comes at all; you’d say that somebody was holding her breath in there. And then, quite distinctly, with every appearance of being done on purpose: “Hic.” They’re down the stair in under a minute, pigeons and all.",
          later: "It’s got into the code book. One short, ‘have your lunch.’ I found it this morning, in ink, with a page number.",
        },
        {
          label: "“I’ve sold the red ledger.”",
          tone: "demon",
          reply: "The bolt goes back like a shot. She’s standing there with no colour in her face at all. “To whom?” says Gu Qingcheng. “To whom? For how...” You hold up a finger. She stops. In the passage forty people stop as well. You all listen. Somewhere below, a pigeon clears its throat. “They’ve gone,” she says, wondering, with a hand on her ribs. Then she takes in the rest of it. She’s a woman of legendary self-command. Not one of the forty would have believed how far she can throw a cushion.",
        },
      ],
    },
    {
      id: "qingcheng_vs_lock",
      place: HALL,
      hour: "night",
      find: "There’s a light on the landing, down on the floor. Next to it, on her knees in front of her own door, is Gu Qingcheng, with her hair down her back, her stockings showing, and a hairpin in the lock. She doesn’t turn round. “I stepped out to listen to a noise,” she says. “It was the cat. The door closed.” Something in the lock goes *tick*, and takes the hairpin. There are four more of them in a row on the boards, all bent. “I paid a man eleven hundred taels to make this so that nobody on earth could open it,” she says. “I’ve never been so angry with anybody for being honest.”",
      answers: [
        {
          label: "Put your coat round her. Wait for morning.",
          tone: "righteous",
          reply: "“The locksmith comes at seven,” she says. “I needn’t tell you how it will look.” But she has moved up, to leave you half the top stair. The coat’s too big; she turns the cuffs back twice. She points out, one after another, which snore belongs to whom. By two o’clock she’s talking about nothing. By three she’s leaning. When the locksmith comes up with his bag he finds the first lady of secrets in nine provinces asleep on the landing with her mouth open, and he puts the bag down, and tiptoes all the way back to the street.",
          later: "The locksmith won’t send in his bill, my lord. He writes, ‘No door was seen.’ I believe that I’ve met another honest man. They’re becoming a nuisance.",
        },
        {
          label: "“What’s it guarding?”",
          tone: "neutral",
          reply: "“Nine years of the Tribunal’s...” She sits back on her heels. “No. That’s in the wall. The good cipher’s in the stove-pipe.” You can see her go round the room in her mind, picking things up. “My slippers,” says Gu Qingcheng slowly. “A pot of tea, which will be cold. Half an almond cake.” She looks at the lock, all eleven hundred taels of it. “I had thought that I was keeping people out. I seem to have built the strongest cake tin in the Metropolis.” She gives the last hairpin to you. “Your turn, my lord. I’ll hold the light, and be of no use.”",
        },
        {
          label: "Kick it in.",
          tone: "demon",
          reply: "The lock’s perfect. It’s still perfect afterwards, shut fast, holding on to a small square of splintered wood in the middle of the floor. The rest of the door’s on the bed. Heads come out all down the passage. “Go back to sleep,” says Gu Qingcheng. “It’s only his lordship, returning a hairpin.” She steps over the wreckage in her stockings, with her chin up. Inside, she looks about her at the draught, and the lamplight running all the way in from the stair. “How dreadfully exposed,” she says. She doesn’t have it mended until the end of the week.",
          later: "The new door has come. It has a plain latch, the sort that one puts on a hen-house. I’ve been told that I must have lost my mind, and by some very good judges.",
        },
      ],
    },
    {
      id: "qingcheng_vs_puppets",
      place: HARBOUR,
      find: "They told you she was seeing an informant at the harbour. She’s in the front row of a puppet show, on a bench made for people of six, with her knees up to her chin. On the stage a puppet in red with fangs is biting a chancellor. “I am the wicked Lady Gu!” it shrieks. “I eat SECRETS!” “I’ve never worn that sleeve in my life,” mutters the wicked Lady Gu. There’s a boy on either side of her, and one of them passes her a peanut without looking. “Hush,” she tells you. “You’re on next. I’ve seen you in the box, my lord. You’ve been given a very large hat.”",
      answers: [
        {
          label: "Squeeze in, and watch it properly.",
          tone: "righteous",
          reply: "You come on in a clap of thunder, and the hat falls off. The puppet of you says that he fears nobody. The puppet of her comes up behind him with a club. “Behind you!” scream the children. “Behind him,” says Gu Qingcheng, under her breath. In the end the two of them sit down on the edge of the stage and share a bun. It isn’t clear why. You suspect that they’d run out of story. She claps until the bench shakes, and afterwards she goes round to the back with her purse out, to see the man about the sleeve.",
          later: "I went to see our puppets again. They’ve corrected my sleeve. The fangs were put to a vote of the audience, my lord, and they stay.",
        },
        {
          label: "Heckle. “She’d have read him first!”",
          tone: "neutral",
          reply: "The wicked Lady Gu stops with her jaws round the chancellor’s hat. “What?” says the puppet. “She’d know what he owed,” you call out. “She’d have had it from the cook.” A great many small faces turn round, and then turn back. “WHAT DOES HE OWE?” roars the bench. There’s some hurried whispering behind the cloth. The chancellor owes forty taels to a duck. It’s the best ending that they’ve ever had. Beside you the real one has her sleeve in her mouth. “Two hundred,” she gets out, wiping her eyes. “It was two hundred, and it was a goose farm. How did you *know*?”",
        },
        {
          label: "Go round the back and take over.",
          tone: "demon",
          reply: "The puppet-man takes one look at you and hands you yourself. You kneel behind the cloth with an arm in the air. “I am the Sovereign of Cloudpeak,” you announce, “and I’ve come about the fangs.” There’s a scream of joy. Something bumps up next to you: she has the red one on, and a peanut shell in her hair. “You’re late, my lord,” says the puppet, in that cool clear voice which has emptied council rooms. “There were terms.” Nobody has ever taken so long to surrender to a glove. They have to light the lamps. The hat takes a collection of nine coppers and a button.",
          later: "Our nine coppers, my lord, from the harbour. I’ve had them entered. It’s the first money I ever made by saying exactly what I thought.",
        },
      ],
    },
    {
      id: "qingcheng_vs_no",
      place: PAVILION,
      hour: "day",
      find: "“Again,” says Gu Qingcheng. “I’m your aunt. I’ve found you a husband. He’s sixty, he has a mill, and I’ve already told him yes.” In front of her stand five of the new maids and the widow who does the bread, all in a line, with their hands clenched. “N-no, Auntie?” says the first. “That went up at the end. That’s a door left on the latch.” She walks down the row like a sergeant. “It’s a whole sentence. It wants no reason, no smile, and no ‘I’m so sorry, but’. Again.” Then she sees you, and lights up like someone who’s been sent a new piece of equipment. “My lord. Come and be refused.”",
      answers: [
        {
          label: "Be the aunt. Lay it on thick.",
          tone: "neutral",
          reply: "You clutch your heart. You’ve a cough. You carried this girl through a flood on your back, and you ask for so little. The widow bursts into tears and accepts the mill. The second maid gives you her savings. But the smallest of them, who has said nothing whatever until now, looks at you with her eyes brimming and her chin stuck out. “No,” she says. It drops like a bolt going home. Gu Qingcheng doesn’t speak for a moment. “There,” she says. “Did you all hear that? Nothing fell down.” She touches the girl’s cheek with one knuckle, and has to go and straighten a vase.",
          later: "Little Pan refused an actual aunt on Sunday, my lord. There was an actual mill. She came straight to tell me, and we both had to sit on the stairs.",
        },
        {
          label: "“Who taught it to you?”",
          tone: "righteous",
          reply: "She doesn’t answer at once. The maids look at their feet. “Nobody,” says Gu Qingcheng. “I was twenty-five. I’d had to say it with my shoes.” She turns back to them, crisply. “I practised afterwards, in front of a mirror. I said it to the fishmonger, and he’d only asked if I wanted the head on.” Somebody giggles. She lets them. “It came out far too loud for about a year. So will yours. Be loud. You may mend the manners later; one can’t do it the other way about.” And the widow squares her shoulders, looks you up and down, and says, “NO,” so that the windows ring.",
        },
        {
          label: "Ask each of them for a kiss.",
          tone: "demon",
          reply: "“No,” says the first. “No!” “No, my lord.” “Certainly not,” says the fourth, rather well. The fifth asks whether she might think about it, and gets a look. The widow says no, and then she asks when you’ll be round again. You’ve come to the end of the line, and there’s only the teacher left. You raise your eyebrows. The whole row leans forward to see it done. Gu Qingcheng draws herself up. She opens her mouth. It goes on being open for some time. “Class dismissed,” she says; and they go off along the passage in a flock, shrieking, all the way down to the kitchens.",
          later: "The maids have a new exercise. They stand one of them up, and the rest say ‘his lordship, his lordship’ at her until she blushes. The record’s mine, I’m told.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "qingcheng_v_teeth",
      ask: "What’s the pettiest secret you own?",
      line: "Chancellor Rui wears his brother’s teeth. *She doesn’t so much as blink.* They’ve one good set between the two of them, carved by a man in Willow Ferry. That’s why they’re never seen at the same banquet. I’ve known it for eleven years, my lord, and I’ve never sold it. It would be like selling a sunset.",
      replies: [
        {
          say: "What happens at weddings?",
          back: "One attends, and the other has a cold. I was once sent an urgent dispatch that said only, ‘Both here. Soup.’ *She presses two fingers to her lips.* I sat up all night for the next one. They’d taken it in turns behind a screen.",
          later: "News, my lord. The younger Rui has a sweetheart, and the elder hasn’t smiled for a week. We think he’s lent them.",
        },
        {
          say: "Why keep it, if you won’t use it?",
          back: "Because somebody ought to. *She turns her cup a quarter round.* I’ve a drawer for that sort. Things I bought and found I couldn’t sell on. It’s very bad business. I had to have a second drawer made last spring.",
          later: "I’ve been turning out the second drawer. I meant to throw some away. I read until it was light, my lord, and I’ve ordered a third.",
        },
      ],
    },
    {
      id: "qingcheng_v_drawer",
      after: "qingcheng_v_teeth",
      by: 1,
      ask: "What’s in the drawer you never sell from?",
      line: "A general who reads to his horse. A tax collector who sings his boy to sleep every night, and doesn’t know the last line, and hums it. *She’s counting on her fingers, and looks caught.* A lady who writes her husband’s poems for him, and claps the loudest. I paid good silver for all of that, my lord. I was after their debts.",
      replies: [
        { say: "Tell him the last line.", back: "Of the lullaby? I couldn’t possibly. He’d know that somebody had been under the window. *She looks at the ink, and then at you.* One might have it sung in his street. By a melon-seller, say. Going by, at bedtime. It would be very cheap.", later: "The melon-seller went by at eight. The whole of the last line, twice. My man says that the humming stopped, my lord, and then the lamp went out." },
        { say: "Is there anything of mine?", back: "You talk to doors when they stick. You say ‘Come along, old girl.’ *It’s out before she can price it.* Nobody sold me that. I was behind the door. You may consider it filed." },
      ],
    },
    {
      id: "qingcheng_v_ring",
      ask: "Why do you always turn that ring?",
      line: "It’s a seal. There’s a needle in it, and it has seen off two dukes. *You wait. She holds out a little under a minute.* It’s so that I know which hand is my right. I’ve never been able to tell. I’ve moved armies, my lord. I’ve moved them left, and had to say afterwards that it was a feint.",
      replies: [
        { say: "Who else knows this?", back: "The Empress. I took her the wrong way into her own coronation supper; we came in through the scullery. She never told anyone. She put this on me the next morning, and she said, ‘That one.’ *She looks at the ring as though it had spoken out of turn.* I’d forgotten that part.", later: "I took the ring off to wash, my lord, and sent a trade delegation up a dead end. They’ve sent back a painting of the wall. They thought that it was a message." },
        { say: "“Turn left at the harbour,” you told me.", back: "And you came back at midnight with a goat! You said it had been a most instructive route. You *knew*. *She covers her eyes with the hand that has the ring on it.* I had two men looking for the ‘goat contact’ for a month." },
      ],
    },
    {
      id: "qingcheng_v_shoe",
      ask: "What’s the first thing you ever bought yourself?",
      line: "A left shoe. *She smooths her skirt over the place where it would be.* Court slippers have paper soles. It’s so that one doesn’t get far. I’d got as far as Cobbler’s Steps, my lord, with three provinces’ worth of ledgers up my sleeves, and two coppers. He sold shoes at four. So he sold me one.",
      replies: [
        { say: "And the right foot?", back: "Rags, and the Chancellor’s correspondence. It took five weeks until I could go back. He had stood the other one in the window all that time, with a ticket on it. ‘Sold.’ *She stops.* He’d told eleven people that a lady was coming for it.", later: "I passed Cobbler’s Steps on Monday. There’s one child’s boot in the window. ‘Sold.’ I went in and paid for the pair, my lord, and I was told quite sharply that it was arranged." },
        { say: "Which was your left, though?", back: "*She opens her mouth, and shuts it again. Then, very slowly, a hand comes up to hide the whole lower half of her face.* I put it on the wrong foot. I walked across half the Metropolis like that. I thought that freedom simply hurt." },
      ],
    },
    {
      id: "qingcheng_v_soles",
      after: "qingcheng_v_shoe",
      by: 0,
      ask: "Do you still have those shoes?",
      line: "In the wall, behind the Tribunal ledgers. *She says it like a confession.* If this house were ever searched, they’d take out the bribes, the ciphers and the lists of names; and then there would be some worn brown shoes, resoled four times. I’ve often thought about that officer’s face. He’d have them boiled for messages.",
      replies: [
        { say: "Put them on. We’ll go for a walk.", back: "They let in water. They’re out at the toe. They don’t go with anything I... *She’s already looking at the wall.* Turn your back, my lord. It’s a secret panel. I should be sorry to have to have you killed, I’ve only just found my coat.", later: "The brown shoes are at the cobbler’s. A fifth sole, my lord. He turned them over, and he asked me where on earth I’d been. I said, ‘Out.’" },
        { say: "What would they tell him?", back: "If he were any good? *She considers it as an expert.* That somebody ran at first; it’s all in the toe. And then, about the second pair of soles, that she’d started putting her heels down. *A small pause.* I’d hire him, if he saw that." },
      ],
    },
    {
      id: "qingcheng_v_liar",
      ask: "Who’s the best liar on this mountain?",
      line: "Not I. I’m only the best paid. *She folds her hands, all business.* It’s Lin Yue. ‘This won’t hurt a bit.’ I’ve watched her say it to a man with a hook in his thumb, and look him straight in the eye. He believed her until a quarter past four. I couldn’t do that. My ears would go pink.",
      replies: [
        { say: "And the worst?", back: "Lu Chen. I asked him where he’d been, and he said, ‘Nowhere, it’s a surprise, it’s not the shed.’ *She closes her eyes, as one does at music.* I had the shed left alone. It turned out to be my name-day cake. It had a sword on it.", later: "I asked Lin Yue to teach me ‘This won’t hurt a bit.’ She says that the trick is to be holding their hand already. It isn’t a trick at all, my lord. I’m most put out." },
        { say: "Do your ears go pink?", back: "They do not. *You look at them. She puts her hair forward, on one side and then the other, with dignity.* It’s the lamp. I’ve had it moved twice. I’ll thank you not to share that with the couriers; at least three of them play cards with me." },
      ],
    },
    {
      id: "qingcheng_v_buyers",
      ask: "What do people pay you to find out about me?",
      line: "Your weak side, chiefly. Your sleeping hours. One duchess wants the name of your soap. *She’s taken out a slim grey file, and hasn’t opened it.* And there’s somebody who asks the same thing on the first of every month, by way of four go-betweens, and pays in very old coppers. ‘Is he eating?’ I’ve never been able to trace it.",
      replies: [
        { say: "What do you answer?", back: "‘Yes. Badly, and standing up.’ I charge nothing. It wouldn’t be proper, when I’ve a personal interest in the... in the accuracy. *The file goes back into the drawer rather fast.* I’ll find out who it is, my lord. I don’t like a mystery with better manners than mine.", later: "I’ve found out who asks if you’re eating. Four go-betweens, two dead drops and a ferryman, my lord, and at the end of it was Lin Yue. She sits next to you at supper!" },
        { say: "And the soap?", back: "I told her pine tar and vinegar. The duchess has been washing in it since the spring. *She’s looking modestly at her nails.* The Duke’s moved out to the hunting lodge. I’ve had a very warm note from the Duke.", later: "The Duke has sent a brace of pheasants, my lord, and asks what other soaps you don’t use." },
      ],
    },
    {
      id: "qingcheng_v_clock",
      ask: "Did the Patriarch ever talk to you?",
      line: "Thirty-one times, in nine years. *She doesn’t need to look it up.* He had a water clock, and one could hear it think. ‘Blot that’ was nineteen of them. Eleven were ‘Leave it there.’ And once he raised his head, my lord, and he looked right at me, quite kindly. He said, ‘Are you new?’ I’d been there for seven years.",
      replies: [
        { say: "What did you say to him?", back: "I said, ‘Yes, Excellency.’ *She lays her brush straight.* And I went back and sat down. And I thought, if he’s never seen me, then I could be carrying anything. That was the night I began to sew. I’ve been insulted by experts since then. Nobody else’s was ever so useful." },
        { say: "Say something, and I’ll look up.", back: "*She laughs; and then she doesn’t. You’ve put down what you were reading, and you’re waiting.* Oh. You’re in earnest. I don’t... It’s raining, my lord. *You look up. It takes her a moment.* That’s all. It’s only raining. How very odd. I’ve gone and lost my place.", later: "It’s stopped raining, my lord. *She waits until you’ve looked up.* That’s all it was. I find that I’ve got rather a taste for it." },
      ],
    },
    {
      id: "qingcheng_v_eulogy",
      ask: "Has a disguise ever gone wrong?",
      line: "I went to a funeral in Cinnabar Valley as a cousin from the coast, to stand behind two pill-lords while they whispered. *She closes her eyes.* It was the wrong funeral. There were nine people there. They were so pleased that anybody had come from the coast, my lord. They asked me to say a few words.",
      replies: [
        { say: "You didn’t.", back: "I gave them a quarter of an hour. I said that he’d loved soup. How there’d always been soup. They howled. *She’s holding on to the desk.* He couldn’t abide it. The widow told me afterwards. She said, ‘He’d have laughed until he was sick, dear. Whoever are you?’", later: "A card has come from Cinnabar Valley. It’s been a year since the wrong funeral. ‘Soup on Thursday, if the coast can spare you.’ I’ve rearranged two ministers." },
        { say: "What did you find out?", back: "That he’d mended every pump in the valley, and he never sent a bill. That he was called Old Drip. *She turns a page that has nothing on it.* The pill-lords made four thousand taels that afternoon, and I never heard how. I’ve still got the black ribbon." },
      ],
    },
    {
      id: "qingcheng_v_bridge",
      ask: "What’s the best thing you’ve ever done?",
      line: "The Reed Bridge War. *She waits.* You’ve never heard of it? No. *It’s pure, quiet pride, like a cat’s.* Two governors, eleven thousand men and one bridge. It cost me a fortnight and forty taels, my lord, and it didn’t happen. Nobody has ever heard of it. It’s by far my finest work.",
      replies: [
        { say: "How do you stop a war for forty taels?", back: "I changed a seating plan. I put the two quartermasters next to each other. They’d both been selling the boots. By the fish they’d each found out that the other army was barefoot, and by the pudding neither of them could possibly afford to let it be noticed.", later: "I’ve heard from one of my quartermasters, my lord. He’s selling boots, honestly, with a partner. You’ll never guess who sat next to him." },
        { say: "I’d like to see that bridge.", back: "There’s nothing to see. Some reeds. There’s a man who sells eels, and his boy fishes for them off the third plank. They’ll tell you themselves that nothing ever happens there. *She’s gone a little hoarse.* That’s what there is to see." },
      ],
    },
    {
      id: "qingcheng_v_outing",
      after: "qingcheng_v_bridge",
      by: 1,
      ask: "What would you charge to show me that bridge?",
      line: "A day of my time? A border fort. Two, if I’m to carry my own parasol. *You offer an eel.* An eel. One? Smoked? Done. *There’s a pause, in which you hear the greatest negotiator in the Metropolis realise what she’s just said.* I took that a great deal too fast. Withdraw it, my lord. Say it again, and I’ll hold out.",
      replies: [
        { say: "One eel. Final offer.", back: "*She folds her arms. She looks out of the door, at the ceiling, at the state of the inkwell. She lasts, by the clock, for eleven breaths.* Smoked on both sides. And you’re to sit next to me on the plank. ...I’ve lost my touch. It’s your fault, and it’s glorious. Where’s my hat?", later: "I’ve eel grease on the treaty, my lord. The man on the bridge asked what I did for a living. I looked at his boy fishing, and I said, ‘Not much.’" },
        { say: "Two eels. You’re worth it.", back: "You don’t go UP, my lord! One never bids against oneself, it’s the first... *She’s stopped. She is looking at you very much as she looks at a figure that’s come out larger than she had any right to expect.* I’ll take the two. And I shall say nothing more, in case you make it three." },
      ],
    },
  ],
  favours: [
    {
      id: "qingcheng_vf_coat",
      title: "A coat for going out",
      glyph: "衣",
      ask: "Which of your agents is this coat for?",
      asked: "“It’s for a field agent,” says Gu Qingcheng. “Female. Tall.” It’s a proper requisition, with a drawing on it and three signatures. The drawing has been rubbed out in places and gone over again by somebody who was enjoying herself. “She has an excellent wardrobe, but it was made to hide things. If she sits down, she rustles. She’s never owned anything to go out *in*.”\n\nYou ask where this agent’s going. “Nowhere. A road. By day, through the front gate, while people are looking.” She has gone back to her letters, and she turns one of them the right way up. “The last time that she left a house for good, my lord, it was past midnight, and by way of the laundry. She’d like to find out what the other thing is like.”",
      answers: [
        { label: "“Then it had better be red.”", tone: "righteous", reply: "“She’d be seen for miles.” “Yes.” The pen has stopped. “It’s against every rule of the...” says Gu Qingcheng. “I wrote those rules. ‘Grey, my dears, and never the same grey twice.’” She pulls the requisition towards her. Under *Colour* somebody had put *dust*. She strikes it out so hard that the nib spits, and she writes the other word, and sits there and looks at how short it is." },
        { label: "“She’ll want a sword with it.”", tone: "demon", reply: "“She’s a needle, a garrotte and a number of dukes. What would she want with a...” She trails off. “A long one?” “Down to here. So that it knocks into things.” She stands up to see where that would come to. She’s got the ruler from the desk, and she puts it through her sash, on the wrong side, and then the right. She walks as far as the door with one hand on the ruler. “Oh,” says Gu Qingcheng. “One has to *swagger*. It’s simply a matter of balance.”" },
        { label: "“And a hat with a veil.”", tone: "neutral", reply: "“To hide behind. Naturally.” “To put up,” you say. “When she’s sick of hiding.” She thinks about that. She’s had veils that carried messages, and one that carried a rather good poison, but she says she’s never had one just for the flies. She draws it in. It takes up most of the page, with a brim like a cartwheel; and under it, very small, she’s drawn a nose, tipped up, as if it had got the sun on it." },
      ],
      needs: [
        { kind: "resource", key: "cinnabar_ore", qty: 8, use: "The red. A red that gives evidence" },
        { kind: "resource", key: "bat_leather", qty: 6, use: "Bracers: worn outside, for a change" },
        { kind: "resource", key: "purple_bamboo", qty: 12, use: "The hat, split fine and shamelessly wide" },
      ],
      bring: "“For your tall agent”",
      made: [
        "She comes out by the front gate at noon. She’d had it announced as an inspection, so the whole of the Shadow Hall’s lined up on the steps, and nobody’s inspecting anything.\n\nIt’s red. It’s red like the first line of a letter that starts without any greeting. There’s black leather at the shoulders and the wrists, a sword at her hip, and a hat as wide as a table with its veil blowing out behind; and you can see her from the river, because a barge has stopped. “They’re staring,” says Gu Qingcheng, out of the corner of her mouth. She takes six paces down the road. Then she looks round at the open gate behind her, in the broad daylight, with the sun full on her face. “My lord,” she says. “Do you know, there’s nothing to it?”",
        "She comes out by the front gate at noon. You hear her first. There’s a clank, and a pause, and a remark, and another clank: that’s the sword, meeting the gatepost.\n\nShe’s all in red, with black leather at the shoulder and wrist, and a great wide hat with the veil flying off the back. Her hand’s on the hilt. She’s got the walk by now. She comes down the middle of the road as if she’d been told that it was for sale and didn’t think much of it. A carter pulls his mules right into the ditch and takes off his cap. “He thought I was somebody,” says Gu Qingcheng. She looks back at him over her shoulder. “I’ve been nobody for a living, my lord. I was extremely good at it. I believe I may give it up on Wednesdays.”",
        "She comes out by the front gate at noon, with the veil down. You can see a long red coat, black leather at the wrists, a sword, and above it a sort of pale and dignified mist.\n\n“I’m told that it’s a fine view,” says the mist. She takes ten steps on the open road. There’s a wind up there, off the pines, and it gets under the brim. She puts up a hand to catch the veil. Then you see her think better of it. She lets it go, and it streams right out behind her like a flag, and there’s her whole face, bare, blinking, thirty-four years old, with the little mole and no expression ready. “There are *flies*,” says Gu Qingcheng, enchanted, and she starts off down the hill to meet some more of them.",
      ],
      thanks: [
        { label: "“Where to, my lady?”", tone: "righteous", reply: "She looks down the road; it goes to the left, and it goes to the right. She has a quick look at her ring. “Whichever one that is,” says Gu Qingcheng, pointing. You walk until the mountain’s a hand high. She buys plums out of a basket, with coin, and eats them, and nobody writes it down. About four o’clock she says, “I don’t have to go back.” You say no. She walks on a bit. “Then I think that I shall,” she says. “After the next bend.”" },
        { label: "Salute the field agent.", tone: "neutral", reply: "She returns it, with the wrong hand. “Report,” you say. She clasps her wrists behind her, and lifts her chin, and looks out over your head. “Subject left the house at noon,” says Gu Qingcheng. “By the front. Subject was observed by forty-one people, a barge and a dog.” Her voice gives a kind of skip. “Subject has a stone in her boot, my lord, and has never been so happy, and requests permission not to put that in writing.” You refuse it. It’s in the files, in red." },
        { label: "“I’d know you anywhere. Pity.”", tone: "demon", reply: "“That’s the end of a great career, then,” she says. She comes up close, so that the brim’s over the two of you, and the veil blows round and shuts out the road. It’s warm in there, and it smells of new leather. “You always did know me,” says Gu Qingcheng, rather low. “It was exceedingly inconvenient. I went past you once in the rain as a fishwife, with a real fish. You said, ‘Good evening, Lady Gu.’” She straightens your collar. “I kept the fish for a week.”" },
      ],
      look: "travel",
    },
    {
      id: "qingcheng_vf_stair",
      title: "The seventh stair",
      glyph: "階",
      ask: "What have you got against that stair?",
      asked: "“It’s been mended,” says Gu Qingcheng. She’s out on the landing with a lamp, looking down at the seventh step as if it had let her down in public. “I gave the order myself. ‘No board in this house is to make a sound.’ They got to it on Friday. They did it very well.”\n\nYou go down, and come up. There’s nothing. “That one used to say ‘eek’,” she says. “There’s only one person who ever trod on the left side of the seventh, with his whole weight, as though he owned it.” She trims a wick that doesn’t need it. “It gave me nine steps’ warning. It was just time enough to put down the pen, and pick up a book, and be found reading. I’ve been caught at my desk three times this week, my lord. With my *face* like anything.”",
      answers: [
        { label: "“What did it say, exactly?”", tone: "neutral", reply: "“‘Eek,’” says Gu Qingcheng. “No. It began lower down. ‘Oo-eek.’ With a sort of question at the end of it.” She does it again, better. A clerk puts his head out, sees who it is, and takes it in. She has had to imitate cardinals in her time, but you’ve never seen her take such pains. By the fifth attempt it’s perfect. It sounds exactly like a stair that’s very pleased to see somebody, and is trying not to make a fuss." },
        { label: "“I’ll just say that I’m here.”", tone: "righteous", reply: "“From the seventh stair?” “If you like.” She doesn’t laugh. “What would you say?” You try one or two. ‘It’s me’ is thought too bald, and ‘Good evening’ might be anyone. In the end you go down in the dark, and come up as far as the seventh, and say her name. Only that. It’s quiet up there. “Yes,” says her voice, after a moment, not quite as steady as it was. “That would serve. But I should like the ‘eek’ as well, my lord. In case you’re ever hoarse.”" },
        { label: "“Make it howl. Wake the whole house.”", tone: "demon", reply: "“I’ve ninety people asleep in this building.” “Then they’ll know, too.” You watch it take hold. “They’d look out,” says Gu Qingcheng slowly. “Every time. They’d all of them see who it was, and at what hour, and which way he was going.” There’s a spot of colour on each cheek. For the whole of her life someone else’s footstep has been a thing that she had to deny. “How loud,” she says, “can one get a plank to go? Purely as a matter of interest.”" },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 10, use: "A new tread. Oak only sulks" },
        { kind: "resource", key: "copper_ore", qty: 6, use: "Nails, to be put in slightly wrong" },
      ],
      bring: "Take up the seventh stair",
      made: [
        "It’s harder to do a thing badly than you’d think. You’re on your knees till past eleven with a mallet, and she’s above you, on the eighth, with her head on one side.\n\n“‘Ark,’” she reports. “That’s a rook.” You ease a nail. “‘Urk.’ My lord, that’s somebody being poisoned.” You plane a shaving off the left edge, about as thick as a thought. You get up, and put your whole weight on it. *Oo-eek?* says the stair. Neither of you speaks. She’s got both hands clasped under her chin. “Again,” says Gu Qingcheng. You must go up and down it thirty times. In the morning the senior clerk reports a fault on the staircase, and he’s given the day off.",
        "It’s harder to do a thing badly than you’d think. You’re on your knees till past eleven with a mallet, and she’s gone in and closed her door, so as to hear it fairly.\n\nWhen it’s done you go all the way down to the street. You come up in your usual manner: the third, the fifth, the left side of the seventh. *Eek*, it says. You wait there, with your hand on the rail, and you say her name. There’s a scuffle, and something falls over, and the door’s open. She has got a book. She’s holding it upside down, and it’s the tide tables. “Oh, it’s you,” says Gu Qingcheng, very cool, with her hair coming down. “I didn’t hear a thing.”",
        "It’s harder to do a thing badly than you’d think. You’re on your knees till past eleven with a mallet, and then you stand up and tread on it, and something dies.\n\nIt begins as a groan. It goes up, through the noise of a pig in a gate, to a long clear shriek that you can feel in your back teeth. Doors bang open on every floor. There are ninety people in nightshirts, with candles and knives. They look at the stair, and at you, and then up to the top of the flight, where Gu Qingcheng’s standing in the lamplight in a very good dressing gown. She has every chance to explain it. “It’s only his lordship,” she tells the entire house. “He’s come to see *me*.” And she stays there until they’ve all had a proper look.",
      ],
      thanks: [
        { label: "Go down and come up again.", tone: "neutral", reply: "You’ve hardly put your foot to it when there’s a rustle overhead. You give her the nine steps. You take them slowly; it seems only fair. When you get there she’s in the big chair with one ankle over the other, reading, the very picture of a woman who wasn’t expecting anybody. “My lord,” says Gu Qingcheng, and looks up, and turns the page. “What a surprise.” She’s been doing it for years, you realise. You never once saw how much trouble she went to." },
        { label: "“Don’t pick up the book, next time.”", tone: "righteous", reply: "“And be found doing what? Listening?” She says it lightly. You just look at her. She takes a while over it. The next evening the stair says its word, and you come up the last nine steps, and there’s no book. There’s nothing in her hands at all. She’s sitting quite straight with them in her lap, looking at the door, and her whole face is there with nobody minding it. “There,” she says, a little breathless. “I shouldn’t care to do that every day.” But she does." },
        { label: "Jump on it with both feet.", tone: "demon", reply: "It’s heard in the kitchens. It’s heard at the Mountain Gate, where a sentry throws down his pike. When you’ve stopped, and the last of the echo has come home, there’s no sound from above but somebody trying to breathe. She’s sitting down on the top step with her head against the banister, quite helpless. “I’ve run a silent house for nine years,” says Gu Qingcheng, when she’s able. “There’s a *manual*.” She wipes her eyes on ninety taels’ worth of cuff. “Do it again, my lord. I want to see if we can get the Elders.”" },
      ],
    },
  ],
  enough: [
    "I’ve nothing left that I’d tell you for free, my lord, and I’d feel foolish charging. Take me somewhere instead.",
    "You’ve had the whole of today’s stock. New goods come in with the tide. Shall we go and do something that I can’t write down?",
    "My voice has given out. I’m not accustomed to using it for the truth, it’s a different muscle.",
  ],
  bye: ["Go, my lord. I’ll read about it in the evening summary.", "Mind the clerk on the landing. He’s asleep, and I’m pretending not to know.", "Come back soon. That isn’t code.", "You leave a draught. I’ve never had the heart to have it seen to."],
};
