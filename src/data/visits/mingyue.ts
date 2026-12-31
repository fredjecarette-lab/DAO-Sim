import type { VisitWords } from "./types";

// Ming Yue when you go to her: lying down, as a rule. She heard you on the stairs, and has had time to arrange herself badly.
const ROOF = { art: "halls/jade_pavilion_3", name: "The Inner Pavilion, her roof" };
const WALL = { art: "halls/jade_pavilion_3", name: "Under the Inner Pavilion" };
const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };
const TAVERN = { art: "cities/cinnabar_valley", name: "Cinnabar Valley" };

export const VISIT_MINGYUE: VisitWords = {
  id: "mingyue",
  home: ROOF,
  hello: {
    morning: [
      "Is it still going on, the morning? How persistent. Come in under the blanket, darling, and don’t describe it to me.",
      "You’ve got dew on your boots. I can hear it. You’ve been *walking about*, you poor thing.",
      "Shh. I’m not here until noon. But you may sit next to where I’d be.",
    ],
    day: [
      "Forty-one steps, and you stopped to do up your collar. For me? I’m touched. It’s crooked.",
      "There you are, darling. Mind the strings. Mind the cup. Mind the other cup. Now, fall down anywhere.",
      "I was just thinking about getting up. You’ve saved me from it.",
      "Mm. That’s a day with three meetings in it. Put it down by the door and come here.",
    ],
    night: [
      "Now I’m awake. Isn’t it lovely? Everyone’s stopped *talking*.",
      "Blow that lamp out, darling, it hums. There. That’s the moon’s job.",
      "I left the stair unlocked. I don’t know why I bother to say so. You’re standing on my sleeve.",
    ],
  },
  back: ["You went away, and it was all right, and I didn’t care for it. Sit.", "Did you leave something? Do look for it. Look for it slowly."],
  scenes: [
    {
      id: "mingyue_vs_hoist",
      place: WALL,
      hour: "day",
      find: "The Inner Pavilion has a hoist, for firewood: a big basket on a rope. Today it’s stuck halfway up the wall. There’s a bare foot hanging over the edge, and it’s keeping time. “Is that you, darling?” says the basket. Ming Yue looks over the rim. There’s a cushion in there with her, and some grapes. “There are ninety-four stairs. I’ve counted. So I gave the man a silver to wind me up; and then somebody rang the dinner bell.” She pops a grape into her mouth. “That was at eleven. I’ve been a sort of cloud.”",
      answers: [
        {
          label: "Take the handle. Wind her up.",
          tone: "righteous",
          reply: "It’s heavier than you’d think, a songstress, with grapes. You put your back into it. “Oh, that’s nice,” says the voice above you, going slowly up. “That’s very smooth. You’ve no idea how that poor man jerks.” A grape falls on your head. She calls down what she can see: washing; a love affair, in the herb beds; Bai Zhan, looking for his hat with his hat on. It takes you some time to notice that you’ve had her at the top for a while now. She hasn’t mentioned it. “Would you send me down again, darling?” says Ming Yue. “I missed the part about the hat.”",
          later: "I went up in the basket again, but that man’s got no *phrasing*. He just winds. I came back down and waited for you.",
        },
        {
          label: "Climb the rope and get in.",
          tone: "neutral",
          reply: "It wasn’t built for two. You arrive over the edge head first. There’s a good deal of rearranging, and somebody’s knee, and the cushion goes. When it’s stopped swinging you’ve got your back against the wicker and she’s got hers against you, and there’s nowhere else for anybody’s arms to be. “Hello,” says Ming Yue. The rope creaks. She listens to it, with her head tipped back on your shoulder. “It does two notes, when it’s only me,” she says. “Now it does three. I think that’s *you*.” The hoist man comes back from his dinner at one. He looks up. He’s a man of feeling; he goes and has another.",
        },
        {
          label: "Tie it off, and have lunch sent up.",
          tone: "demon",
          reply: "“You’re leaving me here?” “You said that you were a cloud.” She thinks it over, chin on the rim. “With the little dumplings?” says Ming Yue. They go up on a pole. So does some wine; and a blanket, and at about three, by request, the pipa. By evening there are forty disciples sitting on the grass below with their necks bent back, and music’s coming down out of the air like something that somebody’s spilled. You let her down at dusk. She steps over the edge on to your boots, warm all through. “I’ve never had such a good stage,” she says. “Nobody could reach me to say anything *helpful*.”",
          later: "I’ve been asked when I’ll next be performing in the firewood, darling. There’s a queue. Somebody’s selling neck cushions.",
        },
      ],
    },
    {
      id: "mingyue_vs_liars",
      place: TAVERN,
      find: "You find her in the best chair of a packed tavern, with a paper crown on her head that says JUDGE. It’s the Cinnabar Valley Liars’ Supper; they hold it every year. A miner is standing on a table. “And so,” he booms, “I looked the wyrm in the eye, and *he* asked *me* for the loan of a shovel!” Everyone roars. Ming Yue has her hands clapped over her ears, and there are tears of pure happiness running down her face. “It’s like being beaten with saucepans, darling,” she says. “I’ve heard nineteen. Every tooth in my head’s *ringing*. Come and sit by me. There’s one more to go.”",
      answers: [
        {
          label: "Get on the table. Tell them one.",
          tone: "righteous",
          reply: "You’re given a mug. The room goes quiet. “I set up as a terror to the whole world,” you tell them. “I got a mountain, and a black gate. And they came up to kill me, one after another, and I’ve had to build a second dormitory.” They’re weeping; they’re banging the boards. “They’ve named the hens,” you say. The roof nearly comes off. When you get back to your chair she’s taken her hands off her ears. “There wasn’t one,” says Ming Yue. “Not one sour note. All the way down.” She lifts off the paper crown, and has to stand on the rung to get it on to your head.",
          later: "They’re still talking about you in Cinnabar Valley. The Terror with the Hens. They want you back to defend it. I said you’d only tell the truth again, darling, and they *howled*.",
        },
        {
          label: "“Who’s the last one?”",
          tone: "neutral",
          reply: "He’s a little old man with a cap in his hands. He caught a carp, he says, and it had a ring in it; it was his wife’s, and she’d lost it there at eighteen. They all cheer him. He’s told it here every year, says the landlord, and never won. But Ming Yue has got up. “I’m so sorry,” she says, and her voice has nothing on it at all. “You’re disqualified.” There’s a silence. “It’s *true*,” she says. The old man looks at her. “Forty years,” he says. “Forty years I’ve been telling these fools.” The miner’s gone out to fetch the wife.",
          later: "She brought me the ring to see, darling. The old man’s wife. It’s quite plain. It’s got a tooth mark on it. She says that nobody’s ever asked before *which* carp.",
        },
        {
          label: "Lean down. “I don’t care who wins.”",
          tone: "demon",
          reply: "“Mm. That’s in tune.” “I don’t care for this wine.” “That too.” “And I only came in,” you say, “to get out of the wind.” It’s a still night. She winces all down one side, deliciously, like someone who’s bitten a lemon. “Again,” says Ming Yue. You hadn’t noticed the dress, you tell her. You’ve never once stood on the forty-first stair to listen before you knocked. She’s holding on to your sleeve by now. “Stop, stop,” she says, “I’ll have a *nosebleed*.” She gets up on the chair. “The prize,” she tells the tavern, rather out of breath, “goes to this gentleman. He’s the worst I’ve ever heard.” It’s a ham.",
          later: "Say the one about the dress again, darling. Quickly, I’m tired. It’s better than ginger.",
        },
      ],
    },
    {
      id: "mingyue_vs_slate",
      place: ROOF,
      hour: "night",
      find: "There’s no music on the stair tonight. You find out why at the top. Ming Yue has lost her voice. She’s got a scarf up to her chin, and a slate around her neck on a string, and a look of the most noble suffering. *3 DAYS*, it says. *NOT ONE WORD. LIN YUE IS A TYRANT.* She rubs that out with her elbow. You see that at the top of the slate, in good white paint, so that she won’t have to do it every time, it says DARLING. She writes under it, rather slowly, with her tongue between her teeth. *SAY SOMETHING. ANYTHING. I’M SO BORED I TIDIED.*",
      answers: [
        {
          label: "Read to her until she sleeps.",
          tone: "righteous",
          reply: "There’s one book up here, and it’s propping up the bed. It’s about drains. You read it to her. You do the voices: there’s a rather hot-tempered culvert. She lies there with her head on your knee, and shakes, without a sound, and hits you when it gets too much. By the chapter on silt she’s stopped doing that. You go on for a while in case. When you look down, she isn’t asleep at all; she’s watching your throat. She feels around for the chalk. *I NEVER GET TO LISTEN TO THE END OF YOU,* it says. *USUALLY I INTERRUPT.*",
          later: "You may have noticed that I’m not speaking, darling. I’ve been cured since Tuesday. I was hoping that we’d get as far as gutters.",
        },
        {
          label: "Take the chalk. Write back.",
          tone: "neutral",
          reply: "So there are two of you not talking. *HOW WAS YOUR DAY*, you put. *SILENT.* It goes to and fro. She draws Lin Yue, with a spoon and horns. You draw her on the roof, asleep; she improves the nose. She’s a good deal ruder with chalk. After an hour there’s no room left except in the corner. She holds the slate against her chest so that you can’t see; she writes something, very small, and looks at it. She rubs it out with her thumb. You ask her what it was. Ming Yue shakes her head, and there’s white all down the side of her thumb, and she lays it against your mouth.",
          later: "You never asked again what I’d rubbed out. I waited, you know. It’s still on my thumb. I’ve washed since, but one can tell.",
        },
        {
          label: "Ask her only what she can’t mime.",
          tone: "demon",
          reply: "“What did you think of the harbour tariff?” Her eyes widen. She looks round for the slate, but you’ve got it behind your back. The harbour tariff, it appears, was tall. It had a moustache. It fell in love with somebody unsuitable, and got its foot caught in a door. She gives it a death scene. You ask what she’d say to a second reading, and she looks at you for a long moment over the scarf; then she takes you by the collar and answers it, quite slowly and thoroughly, and it doesn’t need a single word. When she lets go she’s got her eyebrows up. *Any other questions?* they say.",
          later: "I’ve got my voice back, darling, and I must say it’s a disappointment. Ask me about the tariff. I’d sooner do it the other way.",
        },
      ],
    },
    {
      id: "mingyue_vs_horn",
      place: GATE,
      hour: "day",
      find: "Ming Yue is at the Mountain Gate, in the morning, in her nightgown, with somebody’s military coat on top. She’s sitting on the guard bench in a very upright and unnatural way. In front of her there’s a boy of seventeen in a cap too big for him, almost in tears. “Please, Lady Ming Yue,” he says. “I’ve got to blow the second watch.” “With what, darling?” says Ming Yue. “My horn, please.” “*What* horn?” She winces. It’s so bad a lie that it’s hurt her own ears. Something shiny is sticking out from under the coat. “He starts at *five*,” she says to you, brokenly. “He’s only got the two notes. And he can’t get from one to the other. He *slides*.”",
      answers: [
        {
          label: "“Then teach him a third.”",
          tone: "righteous",
          reply: "She closes her eyes. She’s weighing it: one morning, against all the mornings there’ll ever be. “Give me your mouth,” says Ming Yue. The boy goes scarlet. It’s only so that she can push the corners in. It takes an hour. She’s lying flat on the bench by then with the coat over her face, saying “No,” and “No,” and “That was a cow.” And then a single clean note goes out over the valley, and lies down on the mist, and stays there. Nobody says “No”. The boy takes the horn away to look at it. “There,” says the coat, muffled. “That’s a *dawn*. I could almost forgive you for having one.”",
          later: "He’s got five notes now, my little horn. He did them this morning, very softly, just under my window. I got all the way to the sill. I thought that you ought to know.",
        },
        {
          label: "Hold out your hand. Blow it yourself.",
          tone: "neutral",
          reply: "She gives it up to you at once, with perfect trust. That’s her mistake. You fill your chest. What comes out is like an ox being dragged through a keyhole. Up and down the mountain the shutters go: bang, bang, bang. The last of it dies away in the pines, and there’s a small wet noise at the end, all by itself. The boy’s mouth has come open. “*Oh*,” he says. “You slide too!” Ming Yue is face down on the bench. It takes you some time to be sure she’s laughing. “Let him do it,” she gasps. “Darling, let him do it. I’ve been *spoiled*.”",
          later: "Han Feng says that when you blew the second watch, two of the pickets surrendered. I’ve asked for it to be done at my funeral.",
        },
        {
          label: "“By my order, dawn’s at noon.”",
          tone: "demon",
          reply: "The boy’s jaw drops. Ming Yue looks at you as though you’d come down from a cloud. “Can you do that?” she says. You’ve done worse to calendars. It goes up on the gate, with your seal: *Henceforth.* The first day, it’s glorious. The second, breakfast’s at two in the afternoon, and the hens are upset. On the third she comes and finds you. She’s got shadows under her eyes. “They’re all up at MIDNIGHT, darling,” says Ming Yue. “With *lanterns*. They’re drilling! It’s when I *live*!” She has brought the horn back; she puts it into your hands. She’s tied a ribbon round it. “Tell him that he may slide,” she says.",
          later: "Five o’clock this morning, darling, that horn. I lay there and I thought, oh, thank goodness. They’ll all be asleep by ten.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "mingyue_v_plaster",
      ask: "What’s the most famous thing you’ve written?",
      line: "*She looks at the ceiling for quite some time.* You’ll have heard ‘Lanterns over the Weir’. It’s been called the saddest air in the Nine Provinces. No, darling. It’s ‘Auntie Mo’s Corn Plasters’. I did it for a bowl of noodles. They sing it in countries that haven’t got *feet*.",
      replies: [
        { say: "You wrote CORN PLASTERS?", back: "I was hungry! It took me as long as the noodles did! I’ve worked for six years on something with a moth in it. And I was at a queen’s bedside, darling, she was dying, she took my hand. She whispered, ‘Play me the one about the *toe*.’", later: "A bird has got hold of the corn plaster song. A real one, in the pines. It does the bit about the bunion better than I do." },
        { say: "Do they know that it’s yours?", back: "I tell people. They laugh so kindly. *She’s not altogether sorry about it.* I was in a crowd once, and a very old man was singing it to his donkey, to get it up a hill. All four verses. And I thought, well. The moth never got anybody up a hill." },
      ],
    },
    {
      id: "mingyue_v_toe",
      after: "mingyue_v_plaster",
      by: 0,
      ask: "Sing me the one about the toe.",
      line: "With my own mouth? *She sits up, though. She puts her hair back. She does it as if it were for emperors.* ‘Oh, my toe, my poor toe, it was never so sore, till Auntie put something upon it...’ *It’s so beautiful that it takes you a moment. There’s a bunion in the second verse.*",
      replies: [
        { say: "I want to weep. Why?", back: "It’s in the mode for widows. I’ve never told a soul. *She’s put her finger to her lips, wickedly.* I’d only the one good tune in my head that day, and I was saving it for somebody’s grave, and then I smelled the noodles. So there they all are, darling, sobbing their hearts out in the market, and they go and buy a *plaster*.", later: "I heard you on the stairs, {name}. ‘Till Auntie put something upon it.’ You came in on the wrong beat. I’ve never been so honoured." },
        { say: "*You take the second part.*", back: "*She turns her head and stares at you, and doesn’t miss a note. You do the bunion. She goes up over the top of you and comes down on the other side.* Nobody’s ever put a second part to it. *She’s delighted; she’s taken hold of your ear.* It was *lonely*. All these years! The poor little toe wanted another toe!", later: "I’ve written down your part, for the plaster song. It’s got its own page. I had to call it something. It says, ‘The Other Foot.’" },
      ],
    },
    {
      id: "mingyue_v_lies",
      ask: "How do I sound, when I’m lying?",
      line: "Polite. *She hasn’t had to think.* You don’t go sour like other people, you go *upholstered*. There are three. ‘I’ve eaten.’ ‘It doesn’t hurt.’ And there’s the one at the top of my stairs, with your hand on the door and your hair combed. ‘I was just passing.’",
      replies: [
        { say: "I was just passing.", back: "*It goes through her like a cold spoon down the back; she curls up, toes and all.* Ninety-four stairs, darling! There’s nothing up here to pass TO! *She’s wiping her eyes on your cuff.* Don’t ever stop. I lie here and wait for it. It’s the nicest wrong note I own.", later: "You didn’t say it! You came up all those stairs, you put your hand on the door, and you just said ‘Hello’. I hardly knew where to *look*." },
        { say: "And when I say that I’m fine?", back: "That one isn’t a lie. That’s the trouble with it. *She says it plainly.* It’s quite in tune, only there’s nobody in. It sounds like a house with the lamps lit, to keep off thieves. I’d sooner have the sour one, darling. Then I’d know that you were home." },
      ],
    },
    {
      id: "mingyue_v_carried",
      ask: "What’s the laziest thing you’ve ever done?",
      line: "I slept through my own abduction. *There’s a modest pause.* Bandits. They took me out of an inn, bed and all, and I didn’t wake until the second mountain. And by then they’d carried me so *smoothly*. I said, ‘Good morning,’ and one of them said, ‘Sorry about the bump at the bridge.’",
      replies: [
        { say: "Who paid the ransom?", back: "They did! They gave a man eleven silver to come and take me home. *She’s very dignified about it.* I’d only mentioned the draught. And the soup. And that Second Brother came in late on his whistle. I did it for his own good. They were in *tears*, darling, when I left. I’ve chosen to believe that it was love.", later: "I’ve had a letter from my bandits! Second Brother’s come in on time! They’ve started a choir. They want to know, would I care to be abducted for the spring?" },
        { say: "You didn’t scream?", back: "Lying down? One can’t support it. *Then she turns over on her front and puts her chin on her arms, and she’s a bit less lazy about it.* I’d been carried off before, you see. The first time I made a great deal of noise. So I knew what to listen for. These ones were only hungry. One of them kept tucking my foot in." },
      ],
    },
    {
      id: "mingyue_v_dance",
      ask: "Do you dance as well as you play?",
      line: "*She looks to the left and right. She beckons, and says it into your ear.* I can’t. Not a step. Everybody thinks that I’m *above* it. But I hear where the beat is, darling, so exactly, and I send my foot, and the foot gets there in time for the next one. I’ve broken a duke.",
      replies: [
        { say: "Get up. Show me.", back: "You’ll be hurt. *She’s given you her hands, though. It’s dreadful; it’s like steering a tent in a wind. She’s laughing so much by the second turn that she’s given up on her feet and simply hung herself round your neck.* There. That’s where I always meant it to end. Now don’t *move*, darling, and we’ll be marvellous.", later: "My foot’s still where you trod on it, darling. No, I trod on yours. I’ve been over it all afternoon, and I should like to appeal." },
        { say: "What happened to the duke?", back: "He limps in three-four. *Remorsefully.* He was so gallant. He said that it was an old wound. And it was such a sour, brave little note, darling, with his boot filling up, that I sat out the whole of the evening beside him and played to his foot. He sends me a goose every winter. I believe that he rather misses it." },
      ],
    },
    {
      id: "mingyue_v_noon",
      ask: "Do you honestly sleep until noon?",
      line: "*One eye.* Shut the door. ...No. I wake at nine. I’ve never told anybody. I wake up, darling, and I lie there, for three whole hours, and nobody’s allowed to come in. On the boat they had a stick, and they’d run it along the bunks. So I like to listen to it not happening.",
      replies: [
        { say: "What do you do for three hours?", back: "I hear you all get on with it. There’s the bucket, and the bread. There’s a girl who sings to the stairs while she scrubs, she thinks that I’m asleep. It’s like lying in a warm bath with people in it. *She pulls up the blanket.* And at noon I stretch and say, ‘Is it *late*?’ They do love that.", later: "You went by at ten this morning, on tiptoe, with your boots in your hand. I was lying there, wide awake, with my fist in my mouth. It was adorable." },
        { say: "I’ll keep them out till one.", back: "Would you? *It’s come out before she’s had time to put any music on it.* No, I couldn’t bear one o’clock. I’d be starving. It’s only that you’d stand there. *She’s feeling along the edge of the blanket for your hand.* Come in with me instead, some time. At ten. I’ll show you which one’s the bread.", later: "I kept you a bit of the blanket this morning. At ten. It was a good bucket, too, there was a lovely ring to it. You’ll just have to imagine it." },
      ],
    },
    {
      id: "mingyue_v_chimes",
      ask: "Is there any music you can’t stand?",
      line: "Wind chimes. *She’s sat straight up. You’ve never seen it happen so quickly.* They’ve only the five notes, and no idea what to do with them, and they never, *never* stop to breathe! It’s like being shut up with a clever child! If I want to know that there’s wind, darling, I’ll look at a *tree*.",
      replies: [
        { say: "I’ve got some outside my window.", back: "You had. *Her face is as smooth as milk.* They’re still up. They look very pretty. I crept in, in the spring, and I took out all the clappers. *She opens a lacquer box, and there they lie, five of them, on velvet.* You never noticed, did you? You said that you’d been sleeping so *well*.", later: "I’ve been thinking about your poor chimes, darling, and I put one clapper back. Only the low one. If it’s very windy you’ll get a sort of ‘mm’." },
        { say: "What about bagpipes?", back: "*She lays a hand on her heart.* I love them. They’re so *upset*. One can’t be clever with a bagpipe, you’ve just got to hold on to the animal until it’s told you everything. I had one once, for a week. We were evicted. It’s the only time that I’ve ever been moved by music, darling, by six men, down the stairs." },
      ],
    },
    {
      id: "mingyue_v_laugh",
      when: { flag: ["hua_qian_spared", "hua_qian_bound", "hua_qian_turned"] },
      ask: "Who’s got the best laugh on the mountain?",
      line: "Hua Qian. *She’s watching your face to see it arrive.* She has! It’s all in the nose. It’s one breath, about so long, and she looks at the wall afterwards as if the wall had done it. I’ve heard it twice, darling. I’ve got it written down. The first time, I’d fallen off a cushion.",
      replies: [
        { say: "And the second time?", back: "I’d fallen off it on purpose. *She lifts one shoulder.* I was hoping. She knew quite well. She stood there and gave me that look, like a drawer closing; and she’d got as far as the door. And then it got out. *She lets a breath go down her nose, just so, and it’s uncanny.* I bruised my hip. I’d do it again.", later: "Three! Hua Qian’s done it a third time, darling, and I was only eating a peach! I don’t know what I did! I’ve eaten eleven since, and *nothing*!" },
        { say: "What’s mine like?", back: "Late. *She thinks about it, winding a curl round one finger.* You hear the joke, and you look round to see whether it’s safe. And then it comes, from quite far down, and it’s got rust on it. It’s younger than you are. I play the fool a good deal, darling. You may have wondered why." },
      ],
    },
    {
      id: "mingyue_v_gate",
      ask: "Do you remember home, before the boat?",
      line: "A gate. *There’s no tune in it.* I was nine, you’d think that I’d have more. I can’t get my mother’s face. I’ve tried; I only get a sort of warm place with an apron on. But there was a gate, and it wanted oil. It went up when somebody came in, and down when they left. That’s all I’ve got.",
      replies: [
        { say: "Play it for me.", back: "*She reaches behind her without looking. It’s two notes, close together: a small, rusty, homely sort of a question. She does it again. She puts her hand flat on the strings.* That’s in. *It’s some time before she says any more.* I don’t play the other way round. I expect you can work it out." },
        { say: "Have you ever looked for it?", back: "I listen. Every village I go through, darling, I stop in the lane like a madwoman till somebody’s come home. *She nearly manages to be funny about it.* I’ve had gates that were a shade too high. There was one in the hills that was so near I sat down in the ditch. They’d have oiled it by now. Or it’s firewood." },
      ],
    },
    {
      id: "mingyue_v_hinge",
      after: "mingyue_v_gate",
      ask: "Has the garden gate always squeaked like that?",
      line: "*She’s gone perfectly still.* No. It hasn’t. It was as quiet as a cat until this week. And last night it went, and I was halfway down the stairs, darling, with one shoe on, before I knew that I’d got up. *She has hold of the front of your coat.* Up. Somebody came *in*. What have you done?",
      replies: [
        { say: "Salt on the hinge. Sorry about the noise.", back: "Salt. *She’s laughing, or it’s near that.* You went down there in the dark, with a pinch of... and you’ve got no *ear*, you must have been hours! *She puts her forehead against your collarbone.* It’s a hair flat. Don’t you touch it. Don’t let anybody near it with oil. I’ll have them flogged.", later: "It goes all day long, that gate. Gardeners, darling, and a goat. In, in, in. I lie up here and I think, good heavens, what a lot of us there are." },
        { say: "And when it goes down? Do you mind?", back: "I thought I should. I put a pillow ready. *She listens. Below you somebody goes out with a barrow, and it drops, the one note to the other, and she lets it.* But then, you see, one only waits a bit. *And it goes up. It’s the same man; he’s forgotten his hat.* There. I never got to hear that part." },
      ],
    },
    {
      id: "mingyue_v_darling",
      ask: "You call everyone darling. What am I?",
      line: "Also darling. *She smiles without opening her eyes.* It saves such a lot of trouble. There were four hundred gentlemen a season on that boat, and one mustn’t mix them up. It’s a very good word. It’s like a dish by the door, one can put anybody in it. *A string sounds, under her thumb.* I don’t use it in the dark.",
      replies: [
        { say: "What do you use in the dark?", back: "{name}. *It’s hardly voiced. She’s said it to your sleeve, and it’s got nothing on, no silk and no scent. She sounds as if she’d found it lying about, and was turning it over.* I practise. You’re not supposed to hear it. *Then she yawns enormously.* Now do go away, darling, I’ve gone quite pink.", later: "Hello, {name}. *She tries it out loud, in the daylight, and looks round as though somebody might have dropped a tray.* Hm. Nothing fell down." },
        { say: "Then I’ll call you darling too.", back: "*Her eyes come open.* Say it again. No, not like that, that’s like a man ordering fish. Lower. *You say it lower. She’s listening with her whole face.* Oh, that’s not the same word at all. You’ve only gone and put something *in* it. *She takes a cushion and holds it over her head.* You’ll have to stop. I’ve got to live here." },
      ],
    },
    {
      id: "mingyue_v_dirge",
      ask: "Would you play at my funeral?",
      line: "I’ve already written it. *She points with her toe, at a shelf.* The blue one. It’s awfully good, darling, it’s ruined two handkerchiefs, and I only hummed it. There’s a joke in the middle. *She waits; and then, since you’re so slow,* There’s a rest. It’s a very, very long one. They’ll think it’s over.",
      replies: [
        { say: "And then?", back: "And then somebody knocks. *She raps it on the wood, twice, just as you do at her door.* From *inside*. I’ve scored it for box. *She’s thoroughly pleased with herself. Then she isn’t, quite; she has taken your hand and laid it back down on the bench, and put hers on top.* You see that you’d have to come in on time.", later: "I’ve changed the end of your funeral, darling. He gets up, and there’s a dance. I’ll have to be carried through it. You’d better be there to do that." },
        { say: "I don’t intend to have one.", back: "No. *She’s stopped smiling; it’s as plain as bread.* I didn’t write it because I wanted one. I had a bad night, when you were away. I thought that if I’d got it all down, every bar, then it’d be *done*, and it wouldn’t have to happen. *Then she says it lightly again:* It’s marked ‘not to be performed’. In red." },
      ],
    },
  ],
  favours: [
    {
      id: "mingyue_vf_cloak",
      title: "A cloak for hearing snow",
      glyph: "雪",
      ask: "Is there anything you’ve never heard?",
      asked: "“Snow,” says Ming Yue. You think that it’s one of her jokes. She rolls over on her back and looks at the rafters.\n\n“I’ve heard it *off* things. I’ve heard it go down a roof, and squeak under boots, and I’ve heard people being tiresome in it. But it must land, darling. There’s so much of it. It can’t all come down and not make any sound; somebody would have to be holding their breath.” She has thought about this before. “I’ve gone out to it. Three winters. I stand there and I’m perfectly quiet; and then I *shiver*. And I’ve got silk on, so it’s like standing inside a bonfire.”\n\nShe pulls the blanket up, and it hisses, and she makes a face at it. “Everything one wears is always *talking*,” she says.",
      answers: [
        { label: "“Big enough for two to keep still.”", tone: "righteous", reply: "“Two?” She turns her head on the cushion. “But I’d hear you. You go on like a mill, darling, there’s your heart, and that knee.” You say you could wait indoors. “No,” says Ming Yue, a good deal faster than she says most things. She’s listening to you now, to the place where your coat is done up. She’s quiet for eight or nine beats of it. “I’d know that it was only you, though,” she says. “I could count you out. One does, with a drone.”" },
        { label: "“So quiet you’d lose yourself in it.”", tone: "neutral", reply: "“Oh,” says Ming Yue. She holds up her arm and lets the sleeve drop back, *hush*, and holds it up again. “Not a rustle? Not when I breathe? I’ve never been in a room with nobody in it. I’m always *there*, making a little noise.” It seems to tickle her. “I’d have to feel about for my own feet. I’d say, is anyone home?” She looks across at you, rather shyly for her. “You might stand somewhere that I could see you,” she adds. “In case I don’t come back.”" },
        { label: "“Purple. Let the snow stare at you.”", tone: "demon", reply: "Her eyebrows go up. “I’m going out there to *listen*, darling.” “Every snowflake on that mountain,” you say, “is going to fall over itself to get a look.” She starts to laugh, low down. “And landing badly,” she says. “With little thuds!” She’s got up on one elbow; the blanket’s slid, and she lets it. “Dark purple. With a great deal of white about the neck. If I’m to have an audience,” says Ming Yue, “I may as well give them something to *drop* for.”" },
      ],
      needs: [
        { kind: "resource", key: "snow_leopard_pelt", qty: 5, use: "The collar. He never made a sound" },
        { kind: "resource", key: "yak_wool", qty: 10, use: "Felted. Wool that’s given up talking" },
        { kind: "resource", key: "heron_plume", qty: 6, use: "To line it, all lying the one way" },
      ],
      bring: "“Shake it. Listen.”",
      made: [
        "The snow comes on the ninth night, late, without any wind. She doesn’t send for you. There’s just a hand in the dark, pulling at your sleeve.\n\nThere’s a plum tree by the old pavilion that’s got its flowers out too soon. You stand under that. The cloak’s purple, and so deep in white fur at the collar that there’s not much of her but eyes; and when she throws it open, and gets you in, and shuts it, it makes no more noise than a thought. You feel her counting you out. Heart. Knee. She stops. Her head goes slowly back. It’s coming down past the lantern in great soft pieces, on the branch, on her lashes, and she’s holding on to your wrist as if she’d been handed something full. “It’s all *different*,” says Ming Yue, with no voice.",
        "The snow comes on the ninth night, late, without any wind. You’re to stand by the lantern. She’s been very firm about it.\n\nShe goes on alone, as far as the plum tree by the old pavilion that’s got its flowers out too soon. The cloak’s purple, with a great white drift of fur at the neck. You watch her take the last six steps, and you can’t hear one of them. She stands. There’s snow on her shoulders, on her hair, and she doesn’t shiver; she might have been left out there by somebody. You begin to be a little afraid of how still she is. Then she turns round. She’s looking for you, along the wall and past the lantern, and it takes her a moment. “*There* you are,” says Ming Yue, as though you’d been the one who was gone.",
        "The snow comes on the ninth night, late, without any wind. She makes an entrance. There’s nobody there but you and a plum tree, and it’s got its flowers out too soon, as if it couldn’t wait to be asked.\n\nIt’s the purple of the sky just before it’s dark, and it goes back a yard behind her over the snow. Round her neck and down the front there’s white fur, so deep that her chin’s gone. The moon pins are in her hair. She stops underneath the branch, and turns, and looks up at it all coming down. She waits. You see her face change. “They *are*, darling,” she whispers. “They’re falling over each other. They’re going, ‘Is that her?’” One comes down on her mouth, and she shuts her eyes. “What very small feet,” says Ming Yue.",
      ],
      thanks: [
        { label: "“What does it sound like?”", tone: "righteous", reply: "She takes a breath to tell you. You see her look for it; she’s got a word for everything, this woman. She lets the breath out again. It hangs there white between you. “Do you know,” says Ming Yue, “I don’t think I’ll say.” She’s smiling as if she’d got something in her cheek. “I’ve told people about every single thing I ever heard. I’d like to have one.” She puts up her collar. Halfway home she stops, and goes up on her toes, and tells you after all. It takes about as long as a flake does." },
        { label: "Keep quiet. Hold out your arm.", tone: "neutral", reply: "She takes it. You go back the long way, by the wall, and neither of you says a thing. She walks with her face up and her mouth a little bit open, and once she stops you, with a hand on your chest, until some small matter in a hedge has finished. At her door she reaches up to brush off your shoulders, and thinks better of it. She leaves it there. “You’ve still got some *playing*,” says Ming Yue, very low. She stands on the stair and listens to you all the way across the court." },
        { label: "“And what’s under the cloak?”", tone: "demon", reply: "“Under it?” She looks at you sidelong out of all that fur. “I was told that silk was so noisy.” It takes you a moment. She watches it take you a moment. A lump of snow falls off the plum tree with a flop. “Oh, that was a *loud* one, darling,” says Ming Yue. “That was your heart, wasn’t it? You’ve woken the owls.” She draws the cloak together at the neck, with great modesty, and goes off up the path in front of you, leaving hardly any track. She’s humming something. It’s got your knee in it." },
      ],
      look: "winter",
    },
    {
      id: "mingyue_vf_waker",
      title: "Something to wake her",
      glyph: "醒",
      ask: "What’s the matter with breakfast?",
      asked: "“Nothing. I’ve never been,” says Ming Yue. She has her ear to the floor. Two storeys down there’s a burst of laughter, with plates in it. She pats the boards, and moves along, so you get down there too.\n\n“Every day, at seven,” she says. “I hear them through my pillow. Somebody says something, and then *all* of them go. I can hear that it’s funny, darling. I can hear it’s about a spoon. But by the time I’ve got one foot out, they’re doing the washing up.” She lies there with her cheek squashed. “I’ve paid three maids to wake me. They come in; they say, ‘Oh, but she looks so peaceful.’ And they put another blanket on.”\n\nIt’s gone quiet below. “It was about a spoon,” she says again. “I’ve been wondering since the *autumn*.”",
      answers: [
        { label: "“Something gentle. That won’t give up.”", tone: "righteous", reply: "“Like a cat,” says Ming Yue. “Like water,” you say. “One drop, on your hand. And then another one.” She turns that hand over and looks at the back of it. “They used a stick,” she says. “I go a long way down, darling, so as not to hear it. I’ve got rather good.” She lets you put a fingertip there, and take it away, and put it back. “I’d come up for that,” she says. “I’d want to see who it was.”" },
        { label: "“Not a sound. A smell.”", tone: "neutral", reply: "She lifts her head. “A *what*?” “You’ve got a guard on both ears. Nobody’s watching your nose.” Ming Yue feels the end of it, thoughtfully, as though she’d been told that there was a door there. “Bacon,” she says. “On a hot plate. Just under the bed.” She’s lain down again on her back; there’s a look of real wonder on her. “I’d be halfway down the stairs before I found out that I was up,” she says. “It’s so *underhand*, darling. It’s like being burgled by a pig.”" },
        { label: "“A gong. The ugliest one there is.”", tone: "demon", reply: "“You wouldn’t.” “It’ll be out of reach. It’ll be nearly in tune.” The blood leaves her face. “*Nearly?*” says Ming Yue faintly. “By a hair. And it won’t stop until you’ve crossed the room.” She’s got hold of your collar. You’re a monster, she says; there’ll be plays about you. And then she’s quiet, and you can tell that she’s hearing it: seven o’clock, that note, and her own bare feet on the boards. “That would *do* it,” she whispers. “You horrible man. That would actually do it.”" },
      ],
      needs: [
        { kind: "resource", key: "bamboo_core", qty: 4, use: "The spout that tips at seven" },
        { kind: "resource", key: "copper_ore", qty: 10, use: "Bowl, pan, whatever it falls on" },
        { kind: "resource", key: "spirit_quartz", qty: 3, use: "It keeps the time. She never has" },
      ],
      bring: "Set it for seven",
      made: [
        "It’s seven in the morning, and the whole of the long table has a spoon halfway to its mouth.\n\nMing Yue is standing in the doorway. She has a blanket on over nothing much, and her hair’s like a hedge. She holds up her hand to show them; there’s a drop of water on the back. “It was so *polite*,” she says. Nobody moves. Then somebody shoves up. Somebody’s passed her a bowl; and a small boy, who’s been bursting with it, says, “Please, Lady Ming Yue, do you want to hear about the SPOON?” It’s a terrible story. It’s got no point at all, there’s a radish, he tells the end first. And she puts back her head and laughs, the one with the crack in it, on the same beat as everybody else.",
        "It’s seven in the morning, and the whole of the long table has a spoon halfway to its mouth.\n\nMing Yue has come in. That is, her nose has; the rest of her’s following it, with both eyes shut and a blanket dragging. There’s a smear of bacon on her cheek. She sits down on the first lap that there is. It belongs to an elder. “Go on,” she says to the room, and yawns. “Somebody say it. I’ve come such a long way.” They look at one another. “We said it just now,” says a girl. “It was about the spoon.” “Say it AGAIN,” says Ming Yue. So they do. They all of them do, together, and nobody can get to the end. The elder hasn’t dared to breathe out for some time. He’s cutting up her egg.",
        "At seven in the morning a sound goes across Cloudpeak like a dropped tray that’s got a grudge. It does it again. All down the long table people take hold of their cups.\n\nThen there are feet. You’ve never heard those feet go at that speed. The door flies back, and there’s Ming Yue, in a blanket, barefoot, blazing awake, with a small ugly gong in her fist by the neck like a goose. “It’s an *eighth* of a tone!” she cries. “I’ll KILL him!” You’re behind the teapot. She sees the steam, the bread; she sees thirty faces with their mouths full. And someone at the end can’t hold it in, and it’s the spoon story, it’s started; and she slides down on the bench with the gong in her lap, and says, “Wait, wait. From the *beginning*.”",
      ],
      thanks: [
        { label: "Pour her tea. Say good morning.", tone: "righteous", reply: "“Is that what this is?” says Ming Yue. She holds the cup in both hands and looks out at it over the rim. There’s sun coming in flat along the table, and there’s dust in it, and crumbs. “It’s rather *yellow*, darling,” she says. “Nobody told me.” She leans on you. She has two eggs and part of somebody’s fish. By half past eight she’s fast asleep in the middle of it all with her cheek on the butter dish, and there are people passing things over her head, and laughing, and not one of them’s keeping their voice down." },
        { label: "“So what WAS it about the spoon?”", tone: "neutral", reply: "She tries to tell you. She can’t. She gets as far as the radish, and goes off into a sort of wheeze; and you say, “But what did the spoon DO?” and that finishes her. She has to put her head down between the bowls. “You had to *be* there,” Ming Yue gets out at last. Then she hears what she’s said. She sits up. She says it over again, slowly, as you might try on a hat. “You had to be there, darling,” she tells you. “I’m so sorry. It really won’t mean anything to you. I was *there*.”" },
        { label: "“Same time tomorrow, then?”", tone: "demon", reply: "“*Every* day?” She’s appalled. She looks along the bench, at the jam, at the boy with the spoon on his nose. She’s doing sums. “Rest days,” says Ming Yue. “And Thursdays, if there’s that fish.” She holds out her hand for you to shake, and doesn’t let you have yours back; she tucks it under the blanket with her own. “And you’ve got to be here,” she says. “I’m not coming down all those stairs to be looked at by *eggs*.” Next to her somebody’s started off on a story. “Shh,” she tells you. “It’s about a bucket.”" },
      ],
    },
  ],
  enough: [
    "That’s the lot, darling. I’m all rests. Lie down, and we’ll do some of those.",
    "I’ve said everything twice, and once in a minor key. Take me somewhere. You’ll have to do the walking.",
    "Mm. No more words. Pass me that, no, the one with strings on. Or deal the cards.",
  ],
  bye: ["Go slowly on the stairs. I like the end of you.", "Off you go, darling. I’ll hear if you turn round.", "Leave the door on the latch.", "Goodnight. Or whatever it is out there."],
};
