import type { VisitWords } from "./types";

// Queen Leng Shuang when you go to her: exact, unhurried, never a contraction and never a lie, and quite unaware of how funny it
// is. “We” until she forgets. New here: little Shi’s aim, the prison novels, old Huo’s step, the copper from Mistress Bo of the
// Mint, Third Uncle’s wolfhound and the pup called Clause, the yellow lining, Madam Qiao the dressmaker.
const TOWER = { art: "realmplaces/frostveil_domain_tower", name: "The room under the Horn" };
const LAKE = { art: "realmplaces/frostveil_domain_lake", name: "The children’s end of the lake" };

export const VISIT_LENGSHUANG: VisitWords = {
  id: "lengshuang",
  home: TOWER,
  hello: {
    morning: [
      "You are up. So is the sun, but We had expected the sun.",
      "Good morning. That is a greeting. We are told that it is not usually followed by an agenda.",
      "There is porridge. It has a skin on it. I have saved you the skin.",
    ],
    day: [
      "Come in. We were reading about gravel. We are glad to stop.",
      "You have snow on your left shoulder. No. Leave it. It is only visiting.",
      "I heard you upon the stair. You miss out the ninth step. Everybody else misses out the tenth.",
      "Sit there. It is out of the draught. We had the draught moved.",
    ],
    night: [
      "The court is asleep. I listened at the doors. It was most irregular.",
      "You have climbed four hundred steps in the dark. We shall not ask why. We shall only move up.",
      "I had finished for the night. I was sitting here having finished. It is better with two.",
    ],
  },
  back: [
    "You left. We had just got the room quiet again. It was not an improvement.",
    "Already? I am not complaining. That was astonishment. It looks the same.",
  ],
  scenes: [
    {
      id: "lengshuang_vs_snowball",
      place: LAKE,
      hour: "day",
      find: "There are thirty children on the lake, and not one of them is breathing. The Queen of Frostveil is standing with her back to them. There’s snow in her crown, and down her collar, and a good deal of it is still on its way. She doesn’t brush it off. “Sovereign,” she says, perfectly level, to the middle distance. “Something has struck Us. It is cold. It is now inside Our breastplate.” At the end of the row there’s a small boy with one arm stuck straight out in front of him. He’s looking at it as if it were somebody else’s. “We believe,” says Leng Shuang, “that there is a custom.”",
      answers: [
        {
          label: "“There is. You throw one back.”",
          tone: "righteous",
          reply: "“At whom?” Anybody, you tell her. That’s the beauty of it. She takes off a gauntlet, and gathers some snow, and turns it, and pares it with her thumb until it’s as round as a pearl. Nobody stirs. She takes aim. It goes over the children, and the lake, and the lower wall; and a very long way off, on the citadel steps, a hat rises from the head of the Minister of Roads. “Was that correct?” asks the Queen. Then thirty children fall on her. The last that you see is one bare hand, holding up a crown to keep it dry.",
          later: "The Minister of Roads now goes about with a tray over his head. I have not remarked upon it. I have only looked at the tray, from time to time.",
        },
        {
          label: "Hit her with another one.",
          tone: "demon",
          reply: "It gets her behind the ear. There’s a gasp from one shore to the other. She turns round, a degree at a time. “That,” says the Queen, “was you.” You can’t deny it. She regards you with something very like tenderness, and raises one finger, and all of the snow on the lake gets up. It hangs there in the sunshine, in balls, several thousand of them, slowly turning. “Children,” says Leng Shuang. “Stand behind Us.” They find you at about teatime, by the end of your scarf. She digs you out herself. She’s still got the hiccups.",
        },
        {
          label: "“Who threw that? Good arm.”",
          tone: "neutral",
          reply: "The boy opens his mouth, and nothing comes. A girl in plaits does it for him. “He was aiming at HIM,” she says, and thirty mittens point at you. The Queen looks at the boy. She looks at you, and paces out what’s in between. “You let go too late,” she tells him. “It is the thumb. Again.” It goes by your ear. “Better. He ducks to the left. Allow for it.” By the fifth you’ve stopped ducking. “His name is Shi,” she informs you, a good while later, picking ice out of your collar. “He has said that We may call him Shi.”",
          later: "Shi presents his compliments. He asked me at what hour you generally cross the lake. I was obliged to tell him. I do not lie.",
        },
      ],
    },
    {
      id: "lengshuang_vs_gate",
      place: { art: "realmplaces/frostveil_domain_pass", name: "The queue at the north gate" },
      find: "There’s a queue at the north gate: a salt carter, a bride, two monks, a man with a door on his back. At the head of it is somebody in a grey cloak and a crown. The lad at the desk hasn’t looked up since breakfast. “Name,” he says. “Leng Shuang.” “Same as the Queen,” says the lad, writing. “Yes.” “Bet you’re sick of hearing that.” “Daily,” says the Queen of Frostveil. He licks his brush. “Purpose of visit?” She doesn’t lie, so it takes her a moment. “We live here,” she says. “Papers?” And for the first time you see real alarm in her face. She signs them. It has never crossed her mind that she hasn’t any.",
      answers: [
        {
          label: "“I’ll vouch for her.”",
          tone: "righteous",
          reply: "“And you are?” You tell him. He turns back a few pages and runs his finger down. He finds you. He goes on finding you. “You’re in here under *Fools*,” says the lad. “I can’t take a fool’s word for a person. It’s regulations.” “They are good regulations,” says the Queen, with interest. “Who drew them up?” “Search me. Some old stick at the citadel.” In the end the man with the door speaks for you both, as he thinks you’ve got honest faces. “‘Some old stick’,” she says, halfway up the pass, in a tone of wonder. She says it again at supper.",
        },
        {
          label: "Go and stand in the queue too.",
          tone: "neutral",
          reply: "She’s sent to the back, and there you are. “He was nine minutes over the monks,” she says, out of the side of her mouth. “We were informed that it was four.” So that’s what she came to see. But it’s a good queue. The bride’s nervous, and she’s got her cake with her, and she gives everybody some. The man with the door is taking it to his mother, whose own one blew away. By dusk you’ve moved up six places. “There must be a second desk,” says Leng Shuang. She has icing on her chin. She looks along the line, at the lanterns being lit. “In the spring,” she says.",
        },
        {
          label: "“Lock her up. She looks shifty.”",
          tone: "demon",
          reply: "“I THOUGHT so,” says the lad. The Queen gives you a long look with a certain amount of the future in it. Then she holds out her wrists. The cell in the watch-house has a stove, a ginger cat, and dumplings. When Captain Ruan comes on duty she’s sitting on the bunk with her boots off, reading *The Bandit’s Bride*, volume two. His face doesn’t change. “Majesty,” says Captain Ruan. Behind him there’s the sound of a lad sliding slowly down a wall. “We are serving three hours, Captain,” says the Queen, and turns a page. “Shut the door. You are letting the warm out.”",
          later: "The watch-house has written to me. They have found the third volume. I have been trying since breakfast to think of a crime.",
        },
      ],
    },
    {
      id: "lengshuang_vs_falling",
      place: { art: "realmplaces/frostveil_domain_lake", name: "The steps down to the ice" },
      hour: "night",
      find: "It’s past midnight, and there’s somebody falling over on the lake. At least, she’s trying to. She leans back, further, and further, as straight as a dropped spear; and at the last moment one boot moves by itself, and she’s upright again. “It will not,” says the Queen. She’s been out here since ten. “Tomorrow We open the ice. The River Clans send old Huo. He is eighty-one, and every year he falls upon that step, and they laugh. He laughs also, and We hear that he does not mean it.” She looks at the step. “If the Queen were to fall first,” she says. “But We have never done it. We do not know how one begins.”",
      answers: [
        {
          label: "Take her hands. Go down together.",
          tone: "righteous",
          reply: "“Don’t think about the ice,” you tell her. “Look at me.” “That will not help Us to concentrate,” says Leng Shuang, and you let your feet go. It’s a long, silly, sliding sort of fall, with a great deal of elbow. You finish up on your back, and she finishes up on you. All the breath goes out of her. She lies there. She looks at the stars, and then she looks at you, from very near. “So one simply stops arranging it,” she says. She makes no move at all to get up. “I should like to do that one again. I did not catch the beginning.”",
          later: "We fell, before four hundred people. Old Huo came down those steps like a boy, and gave me his hand. He said, “It’s that third one, my dear. It does it on purpose.”",
        },
        {
          label: "Sweep her legs from under her.",
          tone: "demon",
          reply: "She goes down like a wardrobe. It rings from shore to shore, and a light comes on in the citadel. There isn’t a sound from her. You’ve begun, rather late, to consider your position, when a voice says from the ice, quite calmly, “Thank you. That was most instructive.” You help her up. She dusts off her sleeves. “Our weight was on the left foot,” she observes. “And you looked at it beforehand. We had not known that you were so easily read.” You’re about to ask what she means by that. You’re looking at the stars. Your hat hasn’t come down yet.",
        },
        {
          label: "Show her how it’s done.",
          tone: "neutral",
          reply: "You’ve had years of practice. You give her the Plain. You give her the Windmill, with both arms. Then you do the one where you very nearly save it, and that’s the worst, and it takes a bench with it. She’s been making notes. “The third was moving,” she says. “One saw that you still had hopes.” She puts down the brush, and walks out to the step, and stands. And a look of dreadful hope comes over her face; and one arm starts to go round, and then the other. “LIKE THIS?” cries the Queen of Frostveil, going like a mill, and sits down magnificently on her own train.",
        },
      ],
    },
    {
      id: "lengshuang_vs_hearing",
      place: { art: "realmplaces/frostveil_domain_spires", name: "The quarry hearing" },
      hour: "day",
      find: "They’re holding it in the open, under the spires, since there are forty quarrymen and it’s a small tent. They’ve got their caps in their hands. Quartermaster Han has finished speaking. The Queen sits on a block of blue ice, bolt upright, looking straight through him with those pale eyes, and lets the silence go on. It goes on. A man gulps. Another has begun to pray. “It’s only the two coppers, see,” says Han hoarsely. “We’d not ask...” You’ve come up on her other side, and from there you can see her hand. She’s got her thumb tucked inside her fist. She only ever does that when she’s asleep.",
      answers: [
        {
          label: "Put your coat round her. “Wait a bit.”",
          tone: "righteous",
          reply: "Nobody says a word. Forty caps go down on the snow, and forty large men sit on them. “She was up our ladders, Tuesday,” whispers Han. “All of them. Wanted to see were they sound. It took her till dawn.” A flask goes round. Somebody passes along a bit of sacking, for her feet. It comes on to snow, and a man with a beard like a hedge gets up and goes and stands on the weather side of her. When at last she blinks, she looks at the coat. She looks at the sacking, and at all of them. “We have considered it,” says the Queen, after a little. “Yes.”",
        },
        {
          label: "Cough.",
          tone: "neutral",
          reply: "Not an eyelash moves. “Continue,” says Leng Shuang. “I’d finished, Majesty,” says Han. “There was one point that We wished to hear again.” “Which was that?” You count six snowflakes. “All of it,” says the Queen. So he goes back to the beginning. This time she leans forward; she asks about the ladders, and the tea, and who it is that sits with the widows. It’s dark before she’s done. They get their two coppers, and a stove. “She’d heard it the first time,” a quarryman’s telling the others, as they go off down the hill. “She was just making sure that WE had.”",
        },
        {
          label: "“Her Majesty says yes. Double it.”",
          tone: "demon",
          reply: "There’s a moment of pure silence, and then forty caps go up. The Queen of Frostveil wakes in the middle of a storm of cheering. Nobody but you would ever know. She raises one gauntlet, and it stops dead. “What have We done?” she asks you, hardly moving her lips. You tell her. Her eyes go along the row, and there isn’t a man in it whose face hasn’t split in half. “That was put down for the spring,” she murmurs. “There was to have been a speech.” She thinks. “This was better,” says Leng Shuang. “How did We look?”",
          later: "The quarrymen have sent a cake. It says DOUBLE on it, in nuts. The council asked me to explain my reasoning. I told them that it had come to me very suddenly.",
        },
      ],
    },
    {
      id: "lengshuang_vs_copper",
      place: { art: "realmplaces/frostveil_domain_garden", name: "The tea house in the garden" },
      find: "“If Your Majesty could think of something nice,” says Mistress Bo. She’s from the Mint. There’s to be a new copper, and she’s here to draw the Queen’s head for it, and she’s on her eleventh sheet. Leng Shuang sits in the window with the snow-light on her cheek. “We have thought of something nice,” she says. “We thought of drains.” “Something with a FACE, perhaps, Majesty.” There’s a pause, as of somebody going down a list with one finger. Nothing whatever happens to the Queen’s expression. Mistress Bo takes off her spectacles and rubs her eyes. And then they both notice you, in the doorway.",
      answers: [
        {
          label: "Stay exactly where you are.",
          tone: "righteous",
          reply: "“Oh,” says Mistress Bo. Her brush is already going. “Don’t move. Not YOU, sir. Well, yes, you.” So you stand there with the snow blowing in round your knees. It takes about as long as it takes to boil an egg. The Queen’s only looking at you, as she’s looked at you a hundred times. It isn’t until it’s down on the paper, eight lines and a bit of shading, that either of you sees it. “That is not what We look like,” says Leng Shuang at last. “No, Majesty,” says Mistress Bo, blotting it. “It’s just when he comes in.”",
          later: "The new copper has failed. No one will spend it. They put it in a drawer, and take it out, and look at it. The Treasury is beside itself.",
        },
        {
          label: "Pull faces behind Mistress Bo.",
          tone: "demon",
          reply: "You do the Minister of Tariffs. You do him with the beard. The Queen’s eyes go to you and come back, and a small muscle jumps in her jaw. “Lovely,” breathes Mistress Bo, scribbling. You do him finding a hair in his soup. Frost breaks out on the window. “She’s holding something BACK, that’s it, that’s what none of us ever GOT!” cries the Mint. It’s said to be the finest likeness there is. You’ll see it on any copper in the north: that look of terrible, noble, straining self-command. Generals have been known to salute it.",
        },
        {
          label: "“What would YOU put on it?”",
          tone: "neutral",
          reply: "Nobody has asked her that. She looks out at the raked snow. “The price of bread,” says the Queen. Mistress Bo’s brush stops. “People look at it when they are counting. When they are one short. It seems a poor moment to be shown Our nose.” She holds out her hand for the brush, and round the edge of the drawing, in small square writing, she puts: *A LOAF IS TWO OF THESE. DO NOT PAY MORE.* “There’s still the middle, Majesty,” says Mistress Bo faintly. So the nose goes in there. It’s quite a small one, by the time that they’ve got round the bread.",
          later: "The bread copper has been tried, in the lower city. A baker asked for three. An old woman held it up in front of his face until he wept.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "lengshuang_v_wave",
      ask: "What are you really bad at?",
      line: "Waving. *She says it with her hands in her lap.* One is to do it from the balcony. At my first Snowfall I put up my hand, as instructed, and four thousand people stopped dead. It is the signal for ‘halt’. There was a man with a tray of buns. He stood upon one leg until I had gone in.",
      replies: [
        { say: "Bend the wrist. Like this.", back: "It moves about. *She raises a gauntlet, and gives it one severe quarter turn, as if undoing a jar.* That is ‘cavalry to the left’. *She tries it again, frowning, with only the fingers.* That one is not anything. It does not mean a thing. Is that IT?", later: "I waved. It was to the milk cart. He waved back, and drove into a wall. We have both been practising." },
        { say: "Then I’ll wave. You nod.", back: "You would stand upon Our balcony, and do Our waving. *It’s being given serious thought.* They would like it. You do it with your whole arm. When you go away down the pass you look like somebody drying a horse." },
      ],
    },
    {
      id: "lengshuang_v_nothing",
      ask: "What’s the best day you’ve had as Queen?",
      line: "The ninth of last month. We took Our seat at the eighth bell, and nobody came. There were no petitions. We looked under the table. Captain Ruan went out as far as the gate, and came back, and said that he was very sorry, Majesty, but they all seemed to be all right.",
      replies: [
        { say: "What did you do?", back: "I waited until noon, in case it was a trick. Then I ate an apple. On the throne! There was nowhere to put the core. *She’s sitting very straight.* I had it entered in the annals. It says, ‘Nothing.’ I underlined that twice. The second line is not quite steady.", later: "There has been another. No one came at all! Two men did put their heads in at three o’clock, but it was only to ask if I was lonely." },
        { say: "It must have been terribly dull.", back: "It was the dullest day in three hundred years. *She’s glowing with it, in so far as she glows; there’s a sort of light behind the ice.* They have all got roofs. No one had stolen anybody’s goat. I could hear a person sweeping, two streets away. I have never been so bored in my life. I hope that it catches." },
      ],
    },
    {
      id: "lengshuang_v_hound",
      ask: "Did your uncles leave anything behind?",
      line: "A dog. *She has not had to think.* Third Uncle had a wolfhound. The morning after, it was sitting at the gate. It sat there for nine days. No one dared to feed it, they were waiting to see what I would order. So I took it a bone. It looked behind me, to find out if he was coming.",
      replies: [
        { say: "What did you say to it?", back: "I do not lie. I said, “He is not coming. That was I.” And I put down the bone. *She squares a sheet of paper against another.* He ate it. Then he got up, and he came in after me. He slept across my door for nine years. I never did learn which of us he was guarding.", later: "I have been thinking about that hound. In the last winter he slept on the inside of the door. I had put it down to the draught." },
        { say: "Did he ever forgive you?", back: "I used to step round him as though he were a verdict. *She’s quiet, but it’s a dry sort of quiet.* And then one night he was sick in my boot. He looked so very much ashamed. And I thought, he does not know that he is a judgement. He believes that he is a dog." },
      ],
    },
    {
      id: "lengshuang_v_clause",
      after: "lengshuang_v_hound",
      ask: "Would you ever have another dog?",
      line: "An application has been received. *Her voice is extremely official.* The kennel bitch had nine. One was sent up to Us, in a hat, for approval. We declined it, in writing. It was returned to the kennel. It came back. We have now declined it three times. It is underneath the desk.",
      replies: [
        { say: "What have you called it?", back: "One does not name a thing that one has declined. *There’s a small wet noise by her feet. She looks steadily out of the window.* ...Clause. It is only because he comes in between two other things, and makes them longer. He knows it already. I may have said it more than once.", later: "Clause has eaten the hat of the Minister of Tariffs. I expressed Our regret. I then went into the next room, and expressed something else." },
        { say: "May I see him?", back: "There is nothing to see. *She lifts the cloth the width of a hand. There are two enormous paws, an ear that hasn’t made up its mind, and a royal gauntlet, well chewed.* You see. He is quite unsuitable. *The tail’s begun to beat on the floor. She puts her boot out, casually, so that he’ll have something to lie on.*", later: "He has learned ‘stay’. I say it, and then I go away, and he comes with me. The kennel master says that that is not ‘stay’. I have told him that it is." },
      ],
    },
    {
      id: "lengshuang_v_whistler",
      ask: "What’s the strangest petition you’ve had?",
      line: "A man wished his neighbour to be stopped from whistling. Every day, at the sixth bell, as he went to work. We asked if it was loud. He said no. We asked if it was out of tune. He said that it was very pretty. He stood there twisting his cap. He said, “It’s that he MEANS it, Majesty.”",
      replies: [
        { say: "How did you rule?", back: "I went to hear the evidence. I stood behind a rain barrel, at the sixth bell. He came out with his lunch. *She considers it for some time.* He did mean it. So I ruled that the two of them were to have the same breakfast. It seemed to be the only point on which they differed.", later: "They are both whistling now. In two parts. I have had a petition from the remainder of the street." },
        { say: "I’d have banned mornings.", back: "It has been attempted. My great-grandfather abolished Mondays. *You wait. She’s perfectly serious.* People simply came to work upon the Tuesday, and were a day behind. They were not even grateful. It was repealed by his cook." },
      ],
    },
    {
      id: "lengshuang_v_yellow",
      ask: "What’s your favourite colour, really?",
      line: "Yellow. *She looks towards the door, to see if it has got out.* It is not generally known. I have been given two hundred and twelve brooches in the shape of a snowflake. One lord brought Us a snowball, in a gold box. It had been four days upon the road. It was a gold box of water.",
      replies: [
        { say: "Why yellow?", back: "There is a door in the lower city. I passed it, the one night that I got out. Everything here is blue, or it is white, or it is iron. And someone had painted their door YELLOW. It was not for any reason. One could see the brush marks. They had only wanted to.", later: "I went to look at the door. It has been done again, in the same yellow. I stood across the street until somebody came out of it and went off to buy fish." },
        { say: "You should wear it.", back: "Ying Xue has held some up against me. She says that I look like an egg. *It’s said without rancour.* She said, “A noble egg.” I gave the cloth back. *She smooths her cuff, and stops, and looks at the cuff.* It need not be on the outside. Need it?", later: "Give me your hand. There. Put it inside the sleeve. You cannot see it, but that lining is yellow. I have been to two treaties in it." },
      ],
    },
    {
      id: "lengshuang_v_bun",
      ask: "What do they say about me in Frostveil?",
      line: "That you are seven feet tall, and do not feel the cold. There is also a bun. *She folds her hands.* It is sold beside the fish market. It is called the Sovereign. It has your hair, in poppy seed, and two currants. I bought one. I got it home, and I found that I could not bite it. It was looking at me.",
      replies: [
        { say: "Is it a good likeness?", back: "The eyes are too close together. I told the baker so. I said that there should be the width of one currant between them, and that the left eyebrow goes up. *She stops.* She asked me how I came to know. There was a queue. I said that We had made a study of it.", later: "There is now a bun of Us. It is the same bun as yours. It is only that it has not been warmed." },
        { say: "Which end did you start at?", back: "The back of the neck. *It’s out before she’s looked at it. You see her look at it.* I had shut my eyes. I thought that it would be the kindest. *The tips of her ears have gone the colour of a sunset.* It was very good. It was still warm there. You are not to say anything at all." },
      ],
    },
    {
      id: "lengshuang_v_window",
      ask: "Is there something you’ve never asked me?",
      line: "There is one. It is drafted. *She lines up her cup with the edge of the table.* I do not repeat a question, and so I have to be sure that I wish to know. When you go away down the pass... I stand at the narrow window. I always have. I wondered whether you ever looked back.",
      replies: [
        { say: "At the second bend. Every time.", back: "The second bend. *It’s hardly a voice at all.* You stop there. I have seen it. I had supposed that it was a strap. I thought, he ought to have that strap seen to. *She’s turned away to look at the fire.* I sent you a new one. You must have thought it very strange.", later: "You stopped at the second bend. I waved. I did it with the fingers. I do not suppose that it could be seen, but I was standing upon a box." },
        { say: "No. I never knew you were there.", back: "That is honest. Thank you. *She takes a breath and lets it go, and nothing has broken.* It is the narrow one, on the north side. It is only the width of a hand. There will be a lamp in it, after this. You need not do anything about it. It will just be there.", later: "You turned round. I saw a lantern go up at the second bend, and come down. Captain Ruan asked if I had something in my eye. I said, “Yes.”" },
      ],
    },
    {
      id: "lengshuang_v_shrub",
      ask: "Which of my people puzzles you most?",
      line: "Yao Ling introduced Us to a shrub. She did it properly, by name, with its family. So We bowed. It was a perfectly good shrub. She put her ear down to it, and said that it had been so looking forward to this, and it had thought that We would be shorter.",
      replies: [
        { say: "What did you say to that?", back: "That We had thought the same of it. *She has gone back over the whole exchange, and she’s satisfied.* It seemed to go well. She told Us that it does not usually take to people. We stood there for a quarter of an hour, the three of us. Nobody had to make conversation.", later: "I have written to the shrub. It was only a line, to ask how it was. Yao Ling reads them out to it. It has sent me a leaf." },
        { say: "Was she teasing you?", back: "I would have heard it. *She taps her ear.* There was nothing. She says such things, and they are like water, all the way to the bottom. *Slowly:* So either she believes it, or it is so. I have thought about that rather often. I now say good morning to the pine by the gate. It costs nothing." },
      ],
    },
    {
      id: "lengshuang_v_slide",
      ask: "What do you do when nobody’s about?",
      line: "The east corridor is forty paces long. The floor is ice, and it is polished on a Thursday. After the second bell there is no guard. *Her eyes meet yours, quite steadily.* I take off my boots. One runs as far as the third lamp. And then one ceases to run.",
      replies: [
        { say: "How far do you get?", back: "Thirty-one paces. *At once.* It is marked, upon the skirting. Ying Xue has thirty-three. She used candle wax. I have let her keep it, but I have written ‘wax’ beside it. One wants woollen stockings, and a following wind. You leave open the door to the kitchens.", later: "Thirty-six! I met the Minister of Rites. I met him at some speed. He has the next go on Thursday." },
        { say: "It’s Thursday today.", back: "Is it? *She doesn’t look round. But she sits up, very slightly, as a cat does who has heard a tin.* You have thick socks. I noticed them when you came in. I thought nothing of it. I only counted them. *She’s got one hand on the buckle of her boot.* It will be the second bell quite soon." },
      ],
    },
    {
      id: "lengshuang_v_lies",
      ask: "What’s it like, hearing every lie?",
      line: "It is a small bell. One learns to talk through it. They are mostly little ones. “It was no trouble.” “I have already eaten.” *She turns her cup by its handle.* When I was twelve, a guardsman was sent up to tell me about my mother. He said, “She didn’t feel anything, Highness.” It rang. I told him, “Thank you.”",
      replies: [
        { say: "Have I ever rung?", back: "Twice. *She doesn’t need to look it up.* I did not mention it. I have kept them both.", later: "You said ‘good morning’, just now, and it was as quiet as snow. You really do think that they are. I find that remarkable." },
        { say: "Was he trying to be kind?", back: "He was nineteen. He had made it up upon the stairs, so that he should have something to bring me. *Her thumb goes round the rim, once.* It is the first lie that I was ever given as a present. I hear it now and again. It has quite a sweet note." },
      ],
    },
    {
      id: "lengshuang_v_twice",
      after: "lengshuang_v_lies",
      by: 0,
      ask: "What were my two lies?",
      line: "The first was, “It doesn’t hurt.” There was an arrow in you. We let that pass. *She’s looking into the lamp.* The second was the winter that you came over in the storm. You had ice in your eyebrows. I asked what had brought you. You said that you had been in the neighbourhood.",
      replies: [
        { say: "I wanted to see you.", back: "*She listens. She goes on listening for some time after you’ve stopped.* That one does not ring at all. Would you say it again? It is only so that I may be sure of the instrument. *You do.* No. Nothing. How very... Once more, I think.", later: "I had the instrument tested. It is in perfect order. It appears that you simply wanted to see me. I went over it again last night." },
        { say: "I was in the neighbourhood.", back: "There IS no neighbourhood. There are four days of snow, in every direction. *But the corner of her mouth has gone, and she can’t get it back.* It is written in the Book of Crossings. ‘Purpose of visit: neighbourhood.’ I have read that line more often than some treaties. It still rings. I am extremely fond of it." },
      ],
    },
    {
      id: "lengshuang_v_scarf",
      ask: "Isn’t that my scarf?",
      line: "It is A scarf. *Her hand has gone to it.* It was left upon Our chair, some while ago. The law is quite clear. Lost property is held for ninety days, and then it falls to the Crown. It is being held. *She’s winding the end round one finger.* There are eleven days to run. I should be obliged if you did not claim it.",
      replies: [
        { say: "What scarf? I never had a scarf.", back: "*Her eyes close. You’d think that somebody had played her a chord.* That was the loudest one I have ever heard. It went through me like a temple gong. *She pulls the scarf up over her nose, and what comes out is muffled, and not at all official.* Thank you.", later: "It is the ninety-first day. I had a small ceremony. There was a candle. Captain Ruan attended, and looked straight ahead. The scarf is now the property of Frostveil." },
        { say: "I’d like to claim it, please.", back: "There is a form. *She’s gone rather pale, but she’s fetching it.* You must describe the article. *You do: the blue, the dropped stitch, how it smells of her now.* That is not on the form. *A very long pause.* ...You could be made its joint keeper. You would have to come here, to inspect it.", later: "You are here for the inspection. It is all in order. *She holds out one end of the scarf. She has kept on the other.*" },
      ],
    },
    {
      id: "lengshuang_v_sleep",
      night: true,
      ask: "Did you know you talk in your sleep?",
      line: "That is not possible. *She’s put down her cup.* I slept alone for thirty-two years, and it was never reported to me. *You see that reach her, a moment after it reaches you.* ...Was it a decree? If it was a decree, it may be in force. What did I say?",
      replies: [
        { say: "You granted somebody a cow.", back: "A cow. To whom? *She’s feeling for a brush.* That will have to be honoured. Did I say what colour? *You tell her that the cow was brown, and that she’d been very firm about it.* Good. She would not be ruled by a black one. ...I have no notion what that meant. I was so happy, though.", later: "There is a cow in the outer court. She is brown. I have decided to be guided by you in these matters. What did I say last night?" },
        { say: "You said my name.", back: "With the title, or without? *You tell her.* Oh. *She turns that over with great care, like somebody else’s ring.* And did it sound as though I wanted anything? *It had, rather.* Hm. *Her knee has come to rest against yours under the table.* I should think that it still does. I had not known that I left it on all night." },
      ],
    },
  ],
  favours: [
    {
      id: "lengshuang_vf_summer",
      title: "A dress for warm weather",
      glyph: "荷",
      ask: "Why is your dressmaker crying?",
      asked: "“She is not crying. She is thinking, with her face in Our curtains.” There’s a card on the table, in pencil. It’s from the old man who looks after the lotus lake below Cloudpeak. *Come when it’s hot*, it says. *Nothing fancy.*\n\n“We have consulted the wardrobe,” says Leng Shuang. “We own one hundred and forty garments. The lightest has a lining. Madam Qiao has asked Us what a summer dress is FOR, and We were not able to tell her.” She moves a glove one finger’s width to the left. “It is said that people merely sit there. That it is warm until quite late.” The glove goes back again. “We could not very well merely sit in a breastplate,” says the Queen. “It was only curiosity.”",
      answers: [
        { label: "“Something that weighs nothing.”", tone: "righteous", reply: "“Nothing.” She lifts one sleeve and lets it go, and it lands like a book. “I have worn eleven pounds since I was twelve,” she says. “One leans against it. If it were taken away, I might fall over.” You’ve a shoulder, you tell her. She sits there with her hands in her lap; and then, just for a moment, her own two shoulders come up, as if somebody had cut a string. “Nothing whatever, Madam Qiao,” says the Queen. The curtain sobs." },
        { label: "“You’ll want a fan.”", tone: "neutral", reply: "“What does one do with it?” You pick up the grain report and show her. She watches closely. “To make oneself COLDER,” says the Queen of Frostveil. “On purpose. By hand.” She takes the report away from you and has a try. A small blizzard crosses the table, buries the inkwell and puts out the lamp. Nobody speaks. “Perhaps,” says her voice in the dark, “a weak one.”" },
        { label: "“Bare hands. Bare throat. No crown.”", tone: "demon", reply: "Madam Qiao comes out of the curtains. “In the DAYLIGHT?” she says. A slow colour is climbing out of the Queen’s collar. “There will be a gardener present,” says Leng Shuang. “He is seventy.” “Then he’ll have a lovely afternoon.” It’s very quiet. She undoes one button of a gauntlet, and does it up again. “Madam Qiao,” she says, to a place some way above your head. “You might write that down.”" },
      ],
      needs: [
        { kind: "herb", key: "lotus", qty: 12, use: "There is thread in the stems, if one pulls" },
        { kind: "resource", key: "bellflower_root", qty: 8, use: "For the blue. The other blue" },
        { kind: "resource", key: "purple_bamboo", qty: 2, use: "The handle of a fan" },
      ],
      bring: "Take it to Madam Qiao",
      made: [
        "The blinds are up in the lotus pavilion, and the whole lake’s lying there in the sun with its leaves out. You’ve gone straight past her before you know it.\n\nIt’s the hair, partly. It’s down. There’s no crown, and there isn’t a thing on her that would stop a butter knife: only some blue, as pale as the inside of a shell, going away from her in the breeze and coming back when it likes. “It moves,” says Leng Shuang. “I stopped, just now, and it went on without me.” She takes three steps to show you. She holds out her arms, with a round gauze fan in one hand, forgotten. A dragonfly comes down on her wrist. And she stands there like that for the best part of the morning, weighing nothing, so as not to trouble it.",
        "The blinds are up in the lotus pavilion, and the whole lake’s lying there in the sun with its leaves out. She’s in the palest blue you ever saw, with her hair down and great soft sleeves, and there’s a round gauze fan in front of her face, up to the eyes.\n\n“Madam Qiao has taught me the signals,” says a voice behind the blossom. “This is ‘good day’. This is ‘you are late’.” She does something complicated with her wrist. “That is either ‘come and sit by me’, or it is ‘the kitchen is on fire’.” Nothing’s frozen. There’s only a little coolness coming off her, as it does from a well. By noon every duck on the lake has moved round to her side of the pavilion, and so have you.",
        "The blinds are up in the lotus pavilion, and the whole lake’s lying there in the sun with its leaves out. An old man by the steps is holding a rake, and has been, you think, for some time.\n\nThere’s no crown. There’s no collar. There’s a dress as blue and thin as a morning, and a bare throat, and silver hair all down her back; and she’s got nothing to do with her hands. There’s no brush here for them, and no hilt. She’s hanging on to a gauze fan by both ends to keep them quiet. “It is upon my shoulders,” says Leng Shuang in a low voice. “The sun. It has been there ever since I came out.” She has her eyes half shut. “I kept turning round,” she says, “to see who it was.”",
      ],
      thanks: [
        { label: "“Come on, then. We’ll merely sit.”", tone: "righteous", reply: "You merely sit. For the first hour she does it as she’d do it in council. Then a shoe comes off, and stands on the boards beside her, looking surprised. Then there’s the other one. By the time that the shade has got round to the post, she has both feet in the lake and her head on your arm. “There is a fish,” says Leng Shuang. That’s all that anyone says until supper.", later: "I have merely sat again. I did it here, on the stairs, for ten minutes. It is harder without the ducks." },
        { label: "Ask what the old gardener said.", tone: "neutral", reply: "“He said, ‘Mind that board, miss.’” She says it over to herself. “MISS. He gave me half of his bun. He said that I had the look of somebody who works too hard, and were they good to me, where I was.” What did she tell him? She watches a moorhen all the way across. “I thought about it,” says the Queen of Frostveil. “I wished to be accurate. I said that they were. I said that lately they had been very good.”" },
        { label: "“You’ll burn. Come here.”", tone: "demon", reply: "“We do not burn,” says the Queen. An hour later the end of her nose is as pink as a radish. She goes and studies it in the lake. She won’t let you near it with the salve; and then she does, holding on to your wrist, with her eyes shut, and you’re a good deal more thorough than any nose could need. She takes it home with her. The council can’t look at anything else. A minister ventures to ask if it’s an injury. “It is a souvenir,” says Leng Shuang." },
      ],
      look: "summer",
    },
    {
      id: "lengshuang_vf_auger",
      title: "Old Lin’s auger",
      glyph: "冰",
      ask: "Why did you wince at Old Lin?",
      asked: "“We did not wince.” It’s dawn, and the old ice-warden is on his knees on the lake, as he is every day. He bores his hole, and lifts the bronze auger, and puts his face right up against it. “Three spans and a thumb!” he calls. The Queen bows her head to him. And her eyelid jumps, as though somebody had struck a glass by her ear.\n\n“It rings,” she says, when he’s gone by. “It has rung for two winters. He cannot see the marks. He remembers what it used to be, and he says that.” She watches him up the bank, feeling for the edge with his boot. “His family has done it two hundred years. If We say one word, he will hand in the auger, and go home, and sit.” Her breath goes straight up. “We go down afterwards,” says Leng Shuang, “and measure it Ourself.”",
      answers: [
        { label: "“Ask him to teach you. Blindfold.”", tone: "righteous", reply: "“We know how to do it.” “Not with your eyes shut. Not in a whiteout.” She listens to that for cracks, as she does with everything. A man who’d got to teach it by touch would need some marks that one could touch. “It would not be a lie,” she says slowly. “I do not know how to do it with my eyes shut. I should be extremely bad at it.” The idea seems to be growing on her. “He would be able to correct me,” says the Queen." },
        { label: "“Two hundred years? It deserves pearls.”", tone: "neutral", reply: "“An honour,” says Leng Shuang. One pearl to each mark, you tell her, set proud, so that a thumb couldn’t miss it. She has gone quite still. “There would be a cushion. He has never had a cushion.” She tries it for sound, a piece at a time. “‘In recognition of two hundred years.’ That is so. ‘That they may be plainly read.’” She stops there. “He will hear that one,” she says. “No. He will not. He will be looking at the cushion.”" },
        { label: "“Steal it. Have it back by dawn.”", tone: "demon", reply: "“We are the law,” says the Queen. “Not after dark,” you say. She looks out over the lake. “He has a dog,” she remarks. “It is called Wolf. It is partial to cheese rind.” You ask her how she comes to know that. “I looked into the matter last winter,” says Leng Shuang. “I got as far as the gate. I had brought the cheese. I could not think what one would SAY, if one were caught.” She examines her boots. “I shall want softer ones,” she says." },
      ],
      needs: [
        { kind: "resource", key: "river_pearl", qty: 7, use: "One to a mark, where a thumb will find it" },
        { kind: "resource", key: "copper_ore", qty: 5, use: "Melted, to seat them in the bronze" },
      ],
      bring: "Set the pearls in it",
      made: [
        "Old Lin ties the scarf on her himself. “No peeping, Majesty.” The Queen of Frostveil kneels on the lake with her eyes bandaged. He puts the auger into her hands, and his own over them, to guide it.\n\n“Who’s been at this?” says Old Lin. His thumb has stopped. “It is for the pupil,” she tells him. “She cannot see.” It’s perfectly true. The old thumb goes up the bronze, one pearl at a time; it goes down, and then up again. “Two spans and four fingers,” he says, and his voice has gone strange. You look at her. Not a thing jumps. “I’d... I’d been calling it three and a thumb,” says Old Lin. “It is thinner in some winters,” says the Queen, under her scarf. “Show me again. I was holding it upside down.”",
        "There’s a cushion, and there’s a trumpet. The whole of the Snow Guard is drawn up on the ice. “In recognition of two hundred years,” reads the Queen. “That they may be plainly read.”\n\nOld Lin takes the auger off the velvet. He turns it, and you see his thumb come to the first of the pearls. He doesn’t say thank you. He doesn’t say anything. He gets down on his knees, then and there, in his good coat, and he bores a hole, with the trumpeter standing over him; and he doesn’t hold it up to the light. He shuts his eyes. “Two spans and four fingers!” he calls out, so that it comes back off the far shore. She has her head on one side. You’ve seen people listen to a zither with less attention. “Thank you, Warden,” says Leng Shuang. “We heard.”",
        "Wolf does like the rind. He likes it so much that he comes with you, and lies on the Queen’s feet, while you melt copper in a soup ladle on the boathouse stove. She sets the pearls. You’re back over the gate before the fifth bell, on tiptoe, all three of you.\n\nOld Lin’s sitting on his doorstep with a pipe. “Morning,” he says. There’s quite a long silence. “We are out walking,” says the Queen, “with a dog.” “That’s my dog.” “Yes,” she says. He holds out his hand, and she gives it to him. His thumb goes up the bronze, a pearl at a time, and down again. He smokes for a bit. “I’d wondered who it was,” says Old Lin, “making that second hole.” He knocks out the pipe. “I’ll be calling it right, now,” he says. “You can have a lie-in.”",
      ],
      thanks: [
        { label: "Walk out on the ice with her.", tone: "righteous", reply: "It holds you both; it always has. She stops at the place where she used to bore the second hole. “I came down again this morning,” she says. “From habit. I had the rod with me. And I stood here, and I had heard him say it, and I did not do it.” She takes your arm. “That is half an hour every day,” says Leng Shuang. “It is mine. I do not know what one does with it.” You find out together. There’s a chestnut man on the far bank, and he’s only just lit his fire." },
        { label: "“And how’s your eyelid?”", tone: "neutral", reply: "“It was not Our eyelid.” She touches it, though. “I had thought that there would only be one bell the less,” she says. “It is not like that. When he calls it now, it has a sound of its own. It is like somebody setting down a cup.” The next day at dawn you see a window go up, high on the citadel wall, in a cold that would crack a stone. There’s a figure in it, with a shawl over her nightgown, leaning out so as not to miss it." },
        { label: "“You enjoyed all that far too much.”", tone: "demon", reply: "“We did not.” You wait. You’ve never had to do less. Her hand has flown to her ear. “It RANG,” says Leng Shuang. “I have never had it from the inside. It is extremely loud!” She takes a turn up and down. “I enjoyed it,” she says, and listens. “I enjoyed it very much.” There’s silence, evidently; her whole face clears. “How restful that is,” says the Queen. “What else have we got that wants mending behind somebody’s back?”", later: "I have made a list of people who might be helped without their knowledge. There are thirty-four. I have bought a dark lantern." },
      ],
    },
    {
      id: "lengshuang_vf_paper",
      title: "Paper that is not a decree",
      glyph: "箋",
      ask: "Is it true you’ve outlawed cold soup?",
      asked: "“It was a NOTE.” It’s in front of her now, stamped, sealed and countersigned by three ministries. *The soup was cold.* “I left it upon the tray, for the kitchen. The night clerk found it. By breakfast it had been read out at the wells. There are two men in the guardhouse, over a broth.”\n\nIt’s the paper that does it. It’s blue, with the crest on, and anything written on it is law; and there’s no other sort in the citadel. She has looked. “I wished to write something to you, last week,” she says. “It was four words. And I saw it carved over a gate.” She turns the brush round in her fingers. “I have never had a piece of paper that did not matter. I believe that shopkeepers have it. They keep it upon a nail.”",
      answers: [
        { label: "“Grey stuff. Smells of fish.”", tone: "neutral", reply: "“Would there be fish?” There generally has been. You tell her about it: the string, the bits of straw, the sums down one side in some other person’s hand. She listens as people do when they’re told about the sea. “And then one simply throws it away?” Or you don’t, you say, and you find it a year later in a coat. She’s written *coat* on the blotter. She sees that she has. She puts her hand over it, quickly, before anybody can enforce it." },
        { label: "“Press a flower in it.”", tone: "righteous", reply: "“It would be lumpy.” You’d just write round it, you tell her. That seems to strike her. She draws a square, and puts a dot in the middle of it, and brings a line of pretend words up to the dot, and round, and on again. “A decree may not go round a thing,” says Leng Shuang. “It is what is wrong with them.” She does another. “There are gentians, under the south wall. Very small. Nobody has ever passed a law about those. They are too low down.”" },
        { label: "“Make it the kind that burns.”", tone: "demon", reply: "“BURNS?” Once it’s been read, you say, so that you can put whatever you like. She looks at the door. She looks at the brush. “Whatever I like,” says Leng Shuang, and you can see it opening up in front of her for a considerable distance. The blush gets as far as her ears, and goes down, and thinks better of it. “You would have to be standing by a fire,” she says. “And somebody would have to tell me what your face did.”" },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 10, use: "Boiled down to rags, for pulp" },
        { kind: "resource", key: "ravine_lichen", qty: 6, use: "It makes a brown ink. The royal one is blue" },
      ],
      bring: "Make it with her",
      made: [
        "It takes you all day, in the laundry, with her sleeves pinned up and pulp in her eyebrows, and it comes out grey. It’s got bits in. She won’t have them picked out. She hangs it on a nail, by herself, with one blow.\n\nThe first one’s under your cup the next morning. It’s been torn off crooked against the edge of a table, by someone who’d plainly been wanting to do that all her life. There’s a sum in the corner; she has added seven and nine. *Gone to see about the yaks*, it says. *There is cheese. L.* You turn it over. On the back, a good deal smaller: *This does not matter at all, but I thought of you at the sixth bell, and also at the seventh.* And then, because she’s thorough, she’s rubbed it with a fish.",
        "It takes you all day, in the laundry, with her sleeves pinned up and pulp in her eyebrows, and it comes out white and thick, with the gentians caught in it like small blue fish under ice.\n\nThe first one’s under your cup the next morning. The flower’s come down right in the middle, where she wanted to write. She hasn’t moved it. *It is snowing*, it says, *and I have*, and there’s the gentian, and the line goes up over the top of it, bending, and comes down on the other side, *nothing to say about that. I only wished to say it to you.* Underneath, very small, with a certain pride: *I went round. L.* You hear from Old Dou that there were fourteen sheets before this one, and that she’s kept those too.",
        "It takes you all day, in the laundry, with her sleeves pinned up and pulp in her eyebrows, and it comes out as thin as the skin of an onion. She tries a corner in the candle. It’s gone before you can blink.\n\nThe first one comes that night. It’s brought by Captain Ruan, who has orders to wait, and to look at the wall. There are eight lines of it, in brown, in that small square hand. You read them by the grate. You read them again. You hold it to the fire, as instructed, and it’s a near thing whether you let go. “Her Majesty asks, my lord,” says Captain Ruan to the wall, “what your face is doing.” You tell him that he’d better come and look. He turns. He looks. “Noted,” he says; and you can hear him all the way down the corridor, practising it.",
      ],
      thanks: [
        { label: "Write one back, on the same paper.", tone: "righteous", reply: "You tear off a corner. *Got yours*, you put. *Come down when you’ve done. Bring the big blanket. It’s only me.* It has gone from the tray when you next look, and she never mentions it. But a week later she pulls off a gauntlet to warm her hand, and something drops out of the lining. It’s been folded very small. It’s already going soft along the creases. She puts her boot on it. “That is mine,” says Leng Shuang, and she looks you in the eye, and goes on standing there until you’ve turned your back." },
        { label: "“What were the four words?”", tone: "neutral", reply: "“They were for last week,” she says. But she tears off a strip. She writes it with her arm curled round, so that you can’t see, and folds it, and folds it again, and tucks it up your sleeve. You’re not to look until you’re over the pass. You look at the second bend, with the wind trying to have it out of your hand. *Come back. Bring nothing.* There’s a small blot after it, where the brush stayed down.", later: "You came back. I see that you have brought nothing. *She looks at your empty hands with the deepest approval.* It was exactly what I ordered." },
        { label: "Pin one up at the wells.", tone: "demon", reply: "*The soup tonight will be HOT*, you put, *and there’s enough*. You sign it *A Cook*, and stick it up in the dark. By morning there’s a crowd. Three clerks have been sent for, to say whether it’s binding. It’s got no seal, and there’s a thumbprint on it. “It has caused more happiness than Our last nine decrees,” says Leng Shuang over the report. “The two men in the guardhouse have been told that they may go. They have asked if they could stay on until after supper.”" },
      ],
    },
  ],
  enough: [
    "We have answered everything. The file is closed. I find that I do not want you to go away with it. Is there something that we could do?",
    "I have nothing left to say. It is a rare condition, and rather comfortable. Shall we sit in it, or would you prefer a game?",
    "You have used up all my words for the present. More are expected by the next sledge. Do something with me in the meantime.",
  ],
  bye: [
    "Go carefully. That was an order. It was also the other thing.",
    "The ninth step is mended. You may use it now.",
    "You are dismissed. No. That is not how one says it. Come back.",
    "I shall go to the window. It is merely where I am going.",
  ],
};
