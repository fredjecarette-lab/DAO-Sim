import type { VisitWords } from "./types";

// Su Qingxue when you go to her: doing something quite absurd with perfect form, and prepared to explain it in three points.
const HALL = { art: "halls/martial_arena_3", name: "The Frozen Well Sword Hall" };

export const VISIT_QINGXUE: VisitWords = {
  id: "qingxue",
  home: HALL,
  hello: {
    morning: [
      "Good morning, Sect Master {surname}. You have missed dawn. I have described it to the students, so you may ask any of them.",
      "One: good morning. Two: your belt is on backwards. Three: I am glad to see it.",
      "You are early. I have only two cups out. That was not a coincidence, and I do not know why I said it.",
    ],
    day: [
      "Come in. Mind the floor, it has been waxed. I have no particular reason for mentioning the floor.",
      "Sect Master {surname}. I was not looking at the road. I was facing it.",
      "They are at their dinner. We have half an hour, and I have cleared it of everything.",
      "You may sit. That is the visitors’ cushion. It is generally you, and so I have stopped putting it away.",
    ],
    night: [
      "They are all asleep. I have counted them. I count them twice, it is not a matter of arithmetic.",
      "You walk more softly after dark. I heard you at the bridge. I have had the kettle on since the bridge.",
      "Good evening. I had put my hair up again for visitors. Then I heard that it was you.",
    ],
  },
  back: ["You have returned within the hour. Point one: did you forget something? Point two: good.", "Again? I had not finished thinking of what I ought to have said the first time."],
  scenes: [
    {
      id: "qingxue_vs_melons",
      place: { art: "cities/qingyun_market", name: "The melon stall, Qingyun Market" },
      hour: "day",
      find: "There’s a queue for melons, and it goes right round the well and past the tooth-puller. At the head of it Su Qingxue is behind a stall, with her sword on her back. “One: it is ripe,” she’s telling a woman. “Two: it has been dropped. Three: I would have the one next to it.” The woman takes the one next to it, and thanks her, and is a little tearful. “Sect Master {surname},” says Qingxue, without turning her head. “A man asked whether I would mind his melons for a moment. He did not specify the moment. It was at the second bell.” It’s long past noon. “I have sold a hundred and six,” she says. “I believe that I may have stolen a business.”",
      answers: [
        {
          label: "Get behind the stall, and wrap.",
          tone: "righteous",
          reply: "You wrap, and she judges. You’ve never been in so quiet a market. “That’s a handsome one,” says a carter, hopefully. “It is hollow,” says Qingxue. “It would look well on a table.” He buys it. At dusk the melon man comes pelting back up the street with something in the crook of his arm. It’s two hours old; he’d clean forgotten that he had a stall. Qingxue gives him his money, in columns. Then she bends down to look at the baby. “One,” she says, and stops, and looks again. “I can find nothing to deduct,” she tells him.",
        },
        {
          label: "Join the queue. Ask her advice.",
          tone: "neutral",
          reply: "It takes you an hour to get to the front. “It’s for a friend,” you say. “She’s hard to buy for. She’d sooner have the truth than the melon.” The whole queue leans in. Qingxue knocks on nine of them, with her ear down and her face getting steadily pinker, and she’s a long time over the last. “This,” she says. “There is a mark on it. It is only in the rind. People will judge it by that.” You hold out two coppers. She closes your hand on them. “It is on the house,” says Qingxue stiffly. “I am told that that is an expression.”",
          later: "The melon man has offered me Thursdays. I replied that I have thirty students and a sword hall. I have agreed to look in on the pears.",
        },
        {
          label: "“Put the price up.”",
          tone: "demon",
          reply: "“On what grounds?” says Qingxue. You say that they’d pay it. She thinks this through. “And it would go to the man,” she says, and takes up the chalk. At three coppers the queue doubles. At five you’re standing on a crate bawling “The Saintess’s OWN!”, and there’s a guild-master bidding against a priest. When the melon man comes strolling back at dusk he looks into the money box, and has to sit down on a marrow. “I only went to get my hair cut,” he says. Qingxue walks round him, once. “It is an excellent haircut,” she says. “One would not want to have rushed it.”",
        },
      ],
    },
    {
      id: "qingxue_vs_bath",
      place: { art: "spots/azure_spring", name: "The ladies’ spring, behind the screen" },
      find: "“Do not come in,” says Su Qingxue’s voice, extremely level, from the far side of the bamboo screen. “There has been an incident.” There’s always steam over the spring. It’s still there, but it’s hanging in the air in small crystals. “One: Su Tang advised me to try the public bath. Two: the ladies made me very welcome. Three: one of them said that I was as stiff as a plank, and that I ought to *let go*.” Nobody says anything for a moment. “I let go,” says Qingxue. There’s a cackle. “Solid right across, dear!” calls somebody else. “There’s the six of us in it, up to our necks. We’re like a row of CABBAGES.”",
      answers: [
        {
          label: "Turn your back. Send in kettles.",
          tone: "righteous",
          reply: "You make a chain of it: the bath-woman, and two porters with towels round their eyes, and you at the end with your nose to the wall, handing kettles backwards. It takes forty. “I’ve got a knee!” cries somebody. “I apologise,” Qingxue’s saying, at every kettle. “I apologise.” “Don’t you dare,” says the oldest of them. “My back’s not felt like this since the old Emperor.” When at last she comes out she’s got her collar done up wrong, and a bun in each hand that she’s been told to eat. “I am expected on Tuesday,” says Su Qingxue.",
          later: "I have been to the bath again, Sect Master {surname}. I relaxed. Only the one corner froze. The ladies kept their wine in it.",
        },
        {
          label: "“Can I get anybody anything?”",
          tone: "neutral",
          reply: "You take the orders through the screen. It’s tea, and melon seeds, and somebody’s knitting. After that there’s nothing to do in there but talk, and they ask her things that in sixteen years nobody has dared to. Has she got a young man? What’s he like, then? Go on, he can’t hear. “One: he is kind,” says Su Qingxue. She’s always been truthful. “It is not generally known. Two: he can hear. He is behind the screen, he has your knitting.” The shriek that goes up cracks the ice from end to end.",
        },
        {
          label: "“Everyone hold on to something.”",
          tone: "demon",
          reply: "You shut your eyes, and put one arm round the edge of the screen, and lay your palm on the ice; and you let it have a very little of the wrong sort of Qi. It goes up like a thunderclap. “OOH,” say six voices. You’re still standing there in the fog with your eyes shut when somebody takes hold of your sleeve through the crack. It’s a pink hand, and quite warm. “Point four,” whispers Su Qingxue. “That was excessive. I have nothing on, and I tell you so in order that you may go away.” The hand seems to have been given no orders about letting go.",
        },
      ],
    },
    {
      id: "qingxue_vs_tooth",
      place: { art: "halls/martial_arena_3", name: "Up on the sword hall roof" },
      hour: "night",
      find: "There’s a light going to and fro on the roof of the sword hall. It’s Su Qingxue, in black, on her hands and knees, with a candle. “It is a question of a tooth,” she says. “It is Nian’s. She is our smallest, she is six. In her village one throws it on the roof, and in the night a sparrow takes it, and leaves a copper.” She sits back on her heels. She has the copper all ready in her glove. “Last night no sparrow came. She was very brave about it. Therefore I am the sparrow. But I cannot find the tooth, and one cannot pay for goods that have not been collected. It would be fraud.” She holds the candle out over the roof. It’s made of nine thousand small white tiles.",
      answers: [
        {
          label: "Start from the other end.",
          tone: "righteous",
          reply: "You meet in the middle at the third watch, nose to nose. She’s found four nails, an arrow and a shuttlecock. You’ve got it. It’s no bigger than a grain of rice, and she takes it on her palm as if it were asleep. “I lost two in one week,” says Qingxue. “I swallowed the second. I did not want to have to report it.” She lays the copper down exactly where the tooth had been. Then she gets a small brown feather out of her sleeve and puts that on top. She has had it since breakfast, she tells you. It’s for the sake of realism.",
        },
        {
          label: "“Sparrows don’t carry candles.”",
          tone: "neutral",
          reply: "She blows it out at once. So now there are the two of you on a roof in the pitch dark. “What do they do?” says her voice, after a time. You say that they hop. “I am not going to hop,” says Su Qingxue. The wind gets up. Then, somewhere to your left, there’s a small, correct, two-footed thump. There’s another. Down below a shutter creaks open by an inch. “It’s HOPPING,” breathes someone, quite beside herself. And off it goes, thump, thump, with great dignity, all the way along the ridge to the far chimney.",
          later: "Nian has informed the whole hall that it was a very LARGE sparrow. I have been consulted, as an authority, on what it would weigh.",
        },
        {
          label: "Leave a silver tael and a note.",
          tone: "demon",
          reply: "“In what hand would a sparrow write?” she says. It’s the only objection that she makes. You do it with a twig, holding it in your teeth. *Madam: Tooth to hand, with thanks. First quality. Sorry for delay, was at my sister’s. S.* Su Qingxue holds the candle close and reads it over twice. “There is a smudge,” she says. “That’s the beak.” She slides it under a tile, and pats it. She’s quite cheerful all the way down the ladder. In the morning they find eleven students in the yard, in a row, with their teeth tied to the gate.",
        },
      ],
    },
    {
      id: "qingxue_vs_shout",
      place: { art: "spots/pine_grove", name: "The pine wood above the hall" },
      find: "“Hello,” someone’s saying in the wood. “Hello.” It’s said very civilly, and to a pine. Su Qingxue’s in front of it with her feet apart. Next to her, on an upturned bucket, there’s a fishwife four feet high with a pipe in her mouth. “From the BELLY, lovey,” says the fishwife. “You’re only TELLING it. You’ve got to sell it.” “This is Madam Kang,” Qingxue says to you, going pink. “I am having lessons. One: the yard is long. Two: the wind is against me. Three: I was brought up not to raise my voice, and I find that I have not got one to raise. My back row has been practising the wrong form for a month. They had thought that I was coughing.”",
      answers: [
        {
          label: "Go two hundred paces off. Wait.",
          tone: "neutral",
          reply: "You stop by the stream. You can’t see her from there. For a long time there’s only the wind. You think you hear a “Sect Master”, but it might have been a leaf. Then there’s some advice from the bucket. And then it comes, clean through the wood from one side to the other, and a whole treeful of crows goes up. “{name}!” It goes away down the valley, and hits the far hill, and comes back. When you get to her she’s got both hands clapped over her mouth. “I do not know where that was,” says Qingxue through her fingers. “That’ll shift ’em,” says Madam Kang.",
          later: "My back row now does the correct form. So does a farmer in the next valley. He has written to ask about his elbow.",
        },
        {
          label: "Stand next to her and bellow.",
          tone: "righteous",
          reply: "“What does one shout?” says Qingxue. “I’d always do haddock,” says Madam Kang. So you do haddock. It isn’t dignified; you sound like an ox in a well. “Haddock,” says Su Qingxue, as if she were introducing it. She looks at you, all red in the face, with needles in your hair, and something in her chin makes up its mind. “Haddock. HADDOCK.” By the sixth there are cones coming down. The three of you stand there in a row, selling it to the mountains. “It is out,” she says, when she’s got her breath, “before one has had time to look at it!”",
        },
        {
          label: "“Tell Azure Peak what you never told them.”",
          tone: "demon",
          reply: "“There is a list,” she says. “Don’t READ it, lovey,” says Madam Kang. So Qingxue turns to the north, where the Peak is, nine days off, behind the clouds. You see the breath go in, and down, and down. “I WAS COLD!” It hits the wood like a door. “I WAS COLD, AND THE PORRIDGE WAS SALT!” There’s a silence, with bark falling in it. She stands with her fists shut, waiting. Nothing comes down out of the sky. “There were eleven more,” says Su Qingxue presently, in a hoarse, surprised little voice. “I believe that that was all of them.”",
        },
      ],
    },
  ],
  topics: [
    {
      id: "qingxue_v_stocking",
      ask: "How did you get that hole in your stocking?",
      line: "One: the floor of this hall has been waxed. Two: at the noon bell they all go in to dinner. *She looks to see that the door’s shut.* Three: if one takes off one’s boots, and runs from the weapon rack as far as the second pillar, and then stops running, one does not stop. I have travelled fourteen paces. It is a test of balance.",
      replies: [
        { say: "Show me.", back: "It would not be suitable. *She is already unlacing.* You will stand there, by the wall, and observe the knees. Then I shall come to a halt in front of you, in good order. ...I had not allowed for the draught. You may let go of me when I have reported.", later: "You will have seen that there is a mattress against the end wall. It is for the wall’s protection. My record is sixteen." },
        { say: "And who holds the record?", back: "Deng, who is ten. Nineteen paces. He was not aware that there was anybody behind the pillar. *Her jaw sets.* I could forbid it. I have written the notice out, and I have not put it up. I should prefer to beat him fairly." },
      ],
    },
    {
      id: "qingxue_v_pebble",
      after: "qingxue_v_stocking",
      ask: "Did nobody ever play, on Azure Peak?",
      line: "No. *Then she goes back and checks it.* There was a pebble. At the dawn office somebody would put it into your sleeve, and you put it into the next one, all down the line, three hundred of us, looking straight ahead. It was never spoken of. I took it to be a discipline. I was nineteen before it struck me that they had been including me.",
      replies: [
        { say: "Who started it?", back: "Nobody knows. Yun Xi says that it was old in her day, and that it was not even the same pebble. They had worn the first one out. *She opens and shuts her hand, as if she were weighing it.* It was grey. It was always warm. Three hundred people had just been holding it." },
        { say: "Hold out your sleeve.", back: "Why? *You drop it in. It’s only a bit of gravel, off the path.* ...I see. It is a poor specimen. It has a corner. *And then very quietly, looking straight ahead:* I am not permitted to keep it. You will have to stand next to me.", later: "Your pebble has been round the whole council twice. The Law Elder had it for an hour, he did not know what to do. It came back to me warm." },
      ],
    },
    {
      id: "qingxue_v_late",
      ask: "What have you done lately that you’re proud of?",
      line: "I was late. *She lets you take that in.* It was on the ninth, by a quarter of an hour. I had never been late before. There was a ferryman telling a story, and I wished to know how it ended. One: it ended badly. Two: he had forgotten the middle. Three: I walked the remainder of the way. I did not run.",
      replies: [
        { say: "What did they say when you got in?", back: "That they were glad I was not dead. They had formed a search party. *It clearly still moves her.* They had packed me buns. I had been afraid all the way up the hill of what I should say, and in the end I was asked whether I wanted the one with pork.", later: "I was four minutes late this morning. I had no reason whatever. I stood behind a tree until it was time not to be on time." },
        { say: "What was the story about?", back: "A man who marries a carp. He does not know that she is one. *A frown.* I had doubts from the beginning. I asked the ferryman whether nobody had remarked on it at the wedding. He said that people do not like to say. I have thought about that a good deal." },
      ],
    },
    {
      id: "qingxue_v_lie",
      ask: "Have you ever told a lie?",
      line: "One. I was twenty. A woman stopped me on the road and asked me whether her baby was beautiful. One: it was red. Two: it resembled the Abbot. Three: I said, “Yes.” *She still looks rather shaken.* It came out with no trouble at all. I had always supposed that there would be some sort of gate.",
      replies: [
        { say: "Perhaps it was beautiful.", back: "I went back to see. It is two now, it can walk, it gave me a stick. *She has the stick. It’s in the rack, between two swords.* And it is beautiful. I have therefore had to strike out the lie. I had merely said it a little early. I have a clean record again, and I find I was sorry to lose it." },
        { say: "Am I handsome? In three points.", back: "One. *Nothing whatever follows.* That is an ambush. One does not spring a thing like that upon a person who has just told you that she cannot... I shall need notice. You may have it in writing. Stop standing in the light.", later: "I have completed my reply to your question of last time, in three points. They are all “yes”. I was only checking the second." },
      ],
    },
    {
      id: "qingxue_v_wave",
      ask: "Does anyone here still puzzle you?",
      line: "Lu Chen. He waves to me, from across the valley. He uses the whole of the arm. So I raise one hand, to the height of the shoulder, and he waves again. *She’s lowered her voice.* Then it is my turn. I do not know how it is supposed to END. Yesterday we were there for a quarter of an hour.",
      replies: [
        { say: "Turn your back and go in.", back: "On a man who is WAVING? *She’s truly shocked.* I had thought of falling over. It would have been a clean break. But he would have come to help.", later: "Lu Chen and I have come to terms. It is three waves each, and then we both go in. He kept to it most honourably. Then he used a flag." },
        { say: "Go down and say hello to him.", back: "I did. So had he. We passed each other somewhere in the pines, and when I had got to the bottom he was at the top, outside my door. *She shuts her eyes.* He waved." },
      ],
    },
    {
      id: "qingxue_v_before",
      ask: "What do you remember from before the well?",
      line: "Nobody asks that. They ask about the well. *It isn’t a reproach.* It is not in order. There is a blue door. There is somebody who could whistle through a leaf. There are a pair of knees, seen from below, with flour on them. I have tried to arrange it, and there is not enough to arrange. But there is a feeling that goes with the door, and it is not afraid of anything.",
      replies: [
        { say: "Whose were the knees?", back: "I had always put down “Mother”. But they were rather large. *She’s silent so long that you think she has finished.* It may have been my father who made the bread. I had not considered him. I had left him out, all these years, for want of evidence. He would have had to hold me up to see the dough.", later: "I have been baking, Sect Master {surname}. I do not measure it. I stood there with flour on my knees, and I found that I knew how long to wait." },
        { say: "Can you do it? With the leaf?", back: "No. I have spat on a great many leaves. *She picks one off the sill, sets it between her thumbs and blows, and it makes a sound like a duck being told bad news.* That is an improvement. Last year there was no duck." },
      ],
    },
    {
      id: "qingxue_v_noodles",
      ask: "What’s the finest cut you ever saw?",
      line: "It was noodles. *She’s entirely serious.* There is a woman of sixty in Qingyun Market. She was telling her sister about a wedding, she was not looking down, and every stroke fell as if it had been going to fall there since the world was made. I have worked for sixteen years to stop thinking about the blade. She was only thinking about the bridesmaid.",
      replies: [
        { say: "Did you tell her so?", back: "I bowed. I asked who had been her teacher. She said, “Hunger, love. D’you want chilli?” *She folds her hands.* I have it written up over the rack. The students believe that it is very old.", later: "I took eleven students to watch the noodle seller. They all made notes. She has put her prices up, and there is a board outside. It says “Academy”." },
        { say: "Could you do it?", back: "I tried. She lent me the knife. Mine were all of precisely the same length, you could have ruled lines with them. *Her pride’s been hurt, and she’s examining the place.* She ate one. She said there was nothing wrong with it, dear, but it did not have any gossip in it." },
      ],
    },
    {
      id: "qingxue_v_notes",
      ask: "Are you still watching my every move?",
      line: "Yes. The purpose has changed. When I came here I was to find out the evil in you, and write it down. *It’s a small grey notebook, and she’s had it on her all this time.* “Smiles too easily.” “Went out alone at night. Followed him. He was feeding a dog. Motive unclear.” There are forty pages of it. The motive is unclear in all of them.",
      replies: [
        { say: "What’s the last thing you put?", back: "“He was tired, and he held the door for the cook.” *She looks at it, and turns it round, as if it might be evidence the other way up.* That is not a report. I do not know when it stopped being one. I believe I have been keeping a diary, Sect Master {surname}, for about a year. Nobody informed me." },
        { say: "May I read it?", back: "No. *It comes much too quickly, and the notebook is behind her back.* It is confidential. One: it contains opinions. Two: it contains a drawing. It is of your hand. It was for purposes of identification." },
      ],
    },
    {
      id: "qingxue_v_drawing",
      after: "qingxue_v_notes",
      by: 1,
      ask: "Let me see the drawing of my hand.",
      line: "It is not good. I tell you beforehand. *She opens the notebook at arm’s length, with her head turned away, as one would lift a lid off something.* You will see that there are six fingers. I had begun to draw at supper, you were peeling a pear, and at some point I must have stopped looking at the paper.",
      replies: [
        { say: "I’ll sit still. Do it again.", back: "Now? *But she’s found her brush.* Put it on the table. No, as it is when you are not thinking about it. ...This will take some time. You have a scar by the thumb, and I have been wanting to know where it goes. *She draws it. She counts, twice.* Five. I rather miss the other." },
        { say: "I’d like to keep that one.", back: "But it is wrong. *You hold out your hand for it, with all five.* I have never torn a page from a book in my life. *She does it along a ruler, with her tongue between her teeth, and it still comes away with a little ragged edge.* There. It is not to be shown to Ye Wan’er.", later: "There is a gap in my notebook now, at page thirty-one. I open it there more often than I do anywhere else. I had not known that one could like a gap." },
      ],
    },
  ],
  favours: [
    {
      id: "qingxue_vf_robe",
      title: "The robes of her house",
      glyph: "冠",
      ask: "What’s that enormous list on the wall?",
      asked: "“It is a robe,” says Su Qingxue. The list has thirty lines on it, in thirty different hands, and not all of them can spell.\n\n“One: the Conclave of Schools has invited the head of this hall. Two: she is to come in the robes of her house. Three: we have not got a house. We have a well.” So she’d asked the students what they thought it ought to be. She had expected a colour. *SHOULDERS*, it says. *A gold bird. A thing that jingels. So long they have to wait for the end of it.* “I have always worn what was issued,” says Qingxue. She’s got a brush behind one ear. “I was going to explain to them why it was impossible. I have stood here for two evenings now. I cannot find the one that I would cross out.”",
      answers: [
        { label: "“It has to jingle. Definitely.”", tone: "neutral", reply: "“SEE?” says the table. There’s somebody very small underneath it, and by the sound of things there has been all along. “That is Nian,” says Qingxue, closing her eyes. “People would hear me coming, Sect Master {surname}. I have worked for sixteen years at not being heard.” She opens one of them again. “...How loudly?” Nian comes out, on her hands and knees, to discuss it. She’s brought two spoons, a bell, and a chain that you last saw on the yard gate." },
        { label: "“Let each of them sew a stitch.”", tone: "righteous", reply: "“They cannot sew. There would be blood on it.” You say, thirty stitches, then, round the hem, and none of them straight; she’d feel them go along the floor behind her. Qingxue doesn’t answer at once. “On Azure Peak a crooked seam was unpicked,” she says. “In front of the class. By whoever had done it.” She takes the brush from behind her ear, and writes at the very bottom of the list, underlined with a ruler, in her beautiful cold hand: *There is to be no unpicking.*" },
        { label: "“Make it impossible to bow in.”", tone: "demon", reply: "“But one is obliged to bow. There are nine Elders. It is nine times each.” “In that?” you say. You put your finger on *SHOULDERS*, and move it down to the gold bird, and to a collar that somebody has drawn for her in the margin, up to the ears. You can see her working it out, with a slow and dawning sense of scandal. “One would be physically unable,” says Su Qingxue. “And it would be nobody’s fault. It would be *tailoring*.”" },
      ],
      needs: [
        { kind: "resource", key: "bellflower_root", qty: 14, use: "Blue. There are to be four of them" },
        { kind: "resource", key: "galena", qty: 6, use: "Silver, for whatever is to jingle" },
        { kind: "resource", key: "heaven_jade", qty: 2, use: "The bird’s heart. It must have one" },
      ],
      bring: "Go with her to the Conclave",
      made: [
        "You’ve come as her attendant. It’s a post she made up on the stairs. The doors of the Conclave are forty feet high, and when they open nine old men look up and stop writing.\n\nShe stands between the pillars in four blues, one over another, worked with silver. The shoulders are like the eaves of a temple. On her white hair there’s a gold bird with its wings up, and the end of the robe’s still coming up the steps. She walks. It’s a very small sound, like a coin going down a well. No Saintess of Azure Peak has ever been known to make a noise. The Elders lean forward to be sure of it. Halfway along the floor Qingxue stops, and it stops; and then she gives, there’s no other word for it, a wriggle. *Ting.* “I was verifying,” she says to you, from the corner of her mouth.",
        "You’ve come as her attendant. It’s a post she made up on the stairs. The doors of the Conclave are forty feet high, and when they open nine old men look up and stop writing.\n\nShe stands between the pillars in four blues, one over another, worked with silver. The shoulders are like the eaves of a temple. On her white hair there’s a gold bird with its wings up, and the end of the robe’s still coming up the steps. She walks, and the hem comes after her over the marble. There are thirty stitches in it, in red wool, because they’d only had red; one’s as big as a caterpillar. An Elder puts up his eyeglass. “The hem, Saintess, is irregular.” “Yes,” says Su Qingxue. “I shall introduce you. This is Deng.” She goes the whole way round. “This is Nian, who lost the needle.” It takes a quarter of an hour, and it doesn’t occur to any of them to sit down.",
        "You’ve come as her attendant. It’s a post she made up on the stairs. The doors of the Conclave are forty feet high, and when they open nine old men look up and stop writing.\n\nShe stands between the pillars in four blues, one over another, worked with silver. The shoulders are like the eaves of a temple. On her white hair there’s a gold bird with its wings up, and the end of the robe’s still coming up the steps. She walks right up to the table. The First Elder waits for his bow. Qingxue looks down at him, as straight as a mast. “I regret it extremely,” she says. “I am unable.” It’s perfectly true; you can hear it creak. Nobody seems to know what comes next. In the end the old man gets to his feet, and it’s he who bends; and then they all go down, like wheat. “Oh,” says Qingxue, under her breath. “From up here one can see that he is bald.”",
      ],
      thanks: [
        { label: "“Your house would be proud.”", tone: "righteous", reply: "“They are at the inn,” says Qingxue. “I left written orders.” Something squeaks, up above. There’s a gallery, and there are thirty noses through the rail of it, in order of height. She gives them the look that has frozen lakes. It doesn’t work; not with the bird. Then you see her chin come up, very slowly. One can’t wave, in those shoulders. She lifts one finger off her clasped hands, no more than an inch. The gallery goes completely mad." },
        { label: "“You’ve still got the brush.”", tone: "neutral", reply: "She feels about, under one gold wing. It’s there behind her ear. “Since when?” says Su Qingxue. You tell her, since the stairs. Since about Tuesday, really. She stands before the assembled swords of the Nine Provinces, thinking it out. Then she puts the brush back in just where it was. “It was on the list,” she says. “Number nineteen. ‘*Somthing to rite with.*’”" },
        { label: "“Take the big chair.”", tone: "demon", reply: "There’s one at the head of the table with a rope across it. It was the Founder’s, and it hasn’t been sat in for two hundred years. “I do not fit into the others,” Qingxue points out to the Conclave. They look at the other chairs, and at the shoulders. Nobody can say that she does. She unhooks the rope and hands it to you, and sits. A good deal of dust comes up. “Is it comfortable?” you ask her, after the third speech. “No,” says Su Qingxue, with the deepest satisfaction.", later: "The Conclave has written. In future there are to be “chairs of a suitable width”. I have read it out to the students. Deng wept. The shoulders were his." },
      ],
      look: "court",
    },
    {
      id: "qingxue_vf_door",
      title: "A blue door",
      glyph: "門",
      ask: "How many blues have you got on that door?",
      asked: "“Nineteen,” says Su Qingxue. They’re on the inside, where nobody would see them; they go down the hall door in neat squares, and each has got a number.\n\n“One: it needs painting. Two: any of these would keep out the rain.” She walks along them with her hands behind her back. “I knew a blue door once. It was at the front of a house. I only ever knew the lower half, I was not very tall. And I cannot describe it to the painter. I told him that it was the blue which one saw when one was nearly home. He gave me number eleven.” She looks at number eleven. “It is a perfectly good blue. It does not do anything. I am being unreasonable, Sect Master {surname}. They have had to climb in at the window for a week.”",
      answers: [
        { label: "“Shut your eyes. What did it smell of?”", tone: "neutral", reply: "She shuts them. For a while there’s only her frown. “Dust,” she says. “Hot dust. There was a crack, with an ant in it.” One of her hands has come up, flat, at about the height of her belt. “It was warm. It had been out in the sun, it had been a great deal darker once, and it was going white just where one pushed.” Her eyes fly open. “I have been looking for a new door,” says Su Qingxue. “It was an OLD one.”" },
        { label: "Kneel down. “Look from here.”", tone: "righteous", reply: "She looks round for students. Then she gathers up her skirts, and gets down next to you on the boards, and you both look up at it from where a person of six would be. It’s surprising how much door there is. The light comes in underneath, and strikes upwards. Neither of you says anything. A long white finger comes out and points. “That is eleven,” says Qingxue. Her voice isn’t quite steady. “It was eleven the whole time. I have been standing UP.”" },
        { label: "“Don’t choose. Use all nineteen.”", tone: "demon", reply: "“That would be disorderly.” “Yes.” “It would look like a quilt.” “It would.” She gets out her ruler, to show you how it can’t be done; and she lays it on the door, and moves it, and tips it a very little to one side. “I have only ever been given the one,” says Su Qingxue. “Of anything. One got used to it. One said that one preferred it.” She regards the ruler. She puts it back in her sleeve, and draws the next line by eye." },
      ],
      needs: [
        { kind: "resource", key: "bellflower_root", qty: 12, use: "Boiled, then left alone, it goes blue" },
        { kind: "resource", key: "pine_resin", qty: 6, use: "So that it will stand up to rain" },
        { kind: "resource", key: "silver_minnow", qty: 10, use: "The scales. For where the sun was on it" },
      ],
      bring: "Help her paint the door",
      made: [
        "You paint it dark. Then you take a wet cloth and sand, and rub, low down, just where a hand would push; and you leave it standing out in the sun for three days, with the students going in and out by the window.\n\nShe asks you to wait inside. She goes right down to the bend in the road and turns round. You can see her through the crack, coming up the hill with her eyes on the ground, getting bigger. She looks up. She doesn’t say “One.” She walks up to it, and bends down, and lays her palm on the worn place, and she stays like that. “It is warm,” says Su Qingxue. She’s talking to the door. Then she lifts the latch, in a rush, as if she were late for supper.",
        "It’s eleven. It takes the two of you a morning, and then the hinges, and then all thirty students have to be brought out into the road to see. They stand in ranks. Qingxue walks up in front of the door, in her clean white robe, and goes down on her knees in the dust.\n\nThey take it for a rite. Deng kneels, and then they all do, row behind row. “Observe,” says Qingxue. They observe. It’s quite some time before anyone speaks. “It’s got BIGGER,” says Nian, from the end. “Yes,” says Su Qingxue. She’s looking up at it with her hands lying open in her lap. “That is how it was. It is very big, and it is blue, and there is somebody in.”",
        "You do it by eye. There isn’t a straight line in it. Close to, it’s a perfect scandal, nineteen of them all elbowing one another; there’s been a fight over who’s to do number four. Then somebody thinks of walking down to the road to look.\n\nIt isn’t a quilt. From there it’s one blue, and it moves, like something with the wind on it. “It is doing it,” says Su Qingxue. She takes hold of your sleeve. “It is DOING it.” A carter’s pulled up his mule to stare. He’d like to know what sort of place this might be. “It’s a school,” says Nian. “Is it?” says the carter. “It looks like somebody’s house.” Qingxue’s got to go round to the back then, at once, to inspect a gutter.",
      ],
      thanks: [
        { label: "“Go on. Knock.”", tone: "righteous", reply: "“It is my own door,” says Su Qingxue. But she knocks: twice, exactly in the centre. There’s some scuffling behind it. “Who IS it?” says Nian’s voice. Qingxue opens her mouth, and you wait for point one, and there doesn’t seem to be a point one. “It is me,” she says. “It’s HER!” yell thirty people. The door flies open so hard that it bounces off the wall.", later: "They knock on it from the inside now, so that I shall ask who it is. I asked it forty times on Tuesday. I do not appear to mind." },
        { label: "“There’s blue on your nose.”", tone: "neutral", reply: "“I am aware of it,” says Su Qingxue. “It has been there since ten o’clock.” She’s looking past your shoulder. “I had thought that you might deal with it. I have stood in front of you on two occasions.” You deal with it. It takes your thumb, and rather a while. “There,” you say. She hasn’t moved back. “I believe that there is still some,” she says, without having looked." },
        { label: "“Now slam it. It’s got to learn.”", tone: "demon", reply: "“I have never slammed a door in my life.” “I know.” She looks at the latch. She looks up the road and down it. Then she takes hold with both hands. It goes off like a cannon; all along the racks the swords jump and sing, and a pigeon falls off the roof. She studies her own two hands with interest. “Might I do it again?” says Qingxue. By evening there’s a queue." },
      ],
    },
  ],
  enough: [
    "I have come to the end of my list, Sect Master {surname}. I do not wish you to go, however. Might we do something? I have a sword, and a broom.",
    "One: I have nothing further to report. Two: I should like to have you here anyway. There is no three.",
    "I have talked more today than in the whole of my eighteenth year. I am quite hoarse. Come and be silent with me somewhere.",
  ],
  bye: ["Go carefully. That was an instruction.", "I shall not see you to the gate. I shall happen to be walking that way.", "Your collar. There. You may go.", "Until next time. I have already written it down."],
};
