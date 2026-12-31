import type { VisitWords } from "./types";

// Saintess Xing Lan when you go to her: she has read every book there is, and is only now finding out about eggs, burglars and
// being interrupted. She could know how each visit ends, and has promised herself not to look.
const TOWER = { art: "realmplaces/starfall_celestial_court_tower", name: "The top of the Lamp Tower" };
const STAIR = { art: "realmplaces/starfall_celestial_court_stair", name: "The Last Stair" };
const GALLERY = { art: "realmplaces/starfall_celestial_court_gallery", name: "The Astrolabe Gallery" };
const TERRACES = { art: "realmplaces/starfall_celestial_court_terraces", name: "The Meteor Terraces" };
const VILLAGE = { art: "realmplaces/starfall_celestial_court_village", name: "The crater pond" };

export const VISIT_XINGLAN: VisitWords = {
  id: "xinglan",
  home: TOWER,
  hello: {
    morning: [
      "It’s you! I was going to say that to whoever it was, but it IS you!",
      "Good morning! I’ve been up since it was yesterday. Is that breakfast in your sleeve, or are you pleased about something?",
      "Shh. There’s a pigeon on the sill, and he’s nearly decided.",
    ],
    day: [
      "Come in, come in! Not there, that’s the southern sky. Not there either. Do you mind standing on the Weaver?",
      "I’d just thought, I wonder what I’ll do now. And look!",
      "You’ve got a leaf on you. Don’t take it off. I want to guess where you’ve been.",
      "I’ve got ink on my nose, haven’t I? You did a thing with your mouth.",
    ],
    night: [
      "You came up in the dark! I heard you say a word on the landing. I’ve written it down, and I’m going to look it up.",
      "I’ve put the lamp out, so that we can see something. I hadn’t thought about you seeing the step. Are you hurt?",
      "Everybody’s asleep but the moths and me. Now it’s the moths, and me, and you. That’s my favourite so far.",
    ],
  },
  back: ["You’ve only just GONE! I was still thinking of things that I ought to have said. Sit down, I’ve got four.", "Did you forget something? Say that you did, and that you can’t think what, and we’ll look for it for hours."],
  scenes: [
    {
      id: "xinglan_vs_tray",
      place: STAIR,
      hour: "day",
      find: "Xing Lan is sitting at the very top of the Last Stair on the silver tray that the Court uses for carrying mandates. She’s got a cushion under her, and a strap in each hand. “They ring!” she tells you. “Haven’t you noticed? Every step’s got its own note, and there are nine hundred and ninety-nine, and nobody’s EVER heard the tune, because by the time you’ve climbed on to the next one you’ve forgotten the last. It wants doing quickly.” Star-Maiden Rou is standing by with the betting book. She takes the carrot out of her mouth. “Two to one on the hawthorn stall,” says Rou.",
      answers: [
        {
          label: "“Shove up. I’ll steer.”",
          tone: "righteous",
          reply: "There isn’t any steering. There’s her hair in your mouth, and a strap, and then it goes off underneath you like someone running a stick along every railing in Heaven, high to low, faster and faster. She’s screaming. About the five-hundredth step you make out that she’s screaming the NOTES. You take the hawthorn stall at a slant. When it’s all stopped you’re lying in a cloud with an awning over you, and there’s one long last hum dying away under your back. “It’s the worst tune I ever heard,” says Xing Lan, in rapture. “There’s a wrong one, near the middle. Did you hear it? I LOVE it.”",
          later: "The hawthorn man’s put up benches. He’s charging a copper to watch, and he wants to know if you do Thursdays.",
        },
        {
          label: "“What do you think it’ll play?”",
          tone: "neutral",
          reply: "She has three theories. It’s a hymn, by the founders. It’s the true name of Heaven, and we’ll all be struck by lightning. Or it’s only stairs. “If it’s a hymn I’ll be so cross,” she says, and she shuts her eyes, and leans. The whole Court comes to its windows. It goes down and down, bright as a dropped tray of glasses, for such a time that you find you’re holding Rou’s carrot. Then it’s quiet. Then a very small voice comes up to you, from miles below, out of the cloud. “IT’S ONLY STAIRS!” it shouts. You have never heard anybody so happy.",
        },
        {
          label: "Push her.",
          tone: "demon",
          reply: "“Wait,” says Xing Lan, “I haven’t done the angles, I’ve got two more pages of...” Rou looks at the place where she was. She looks at you, with respect. What comes up out of the clouds is one enormous glittering crash of music, and somewhere inside it, held the whole way down on a single breath, a word that Heaven’s Daughter isn’t meant to know. Elder Gan has taken his hat off. He thinks it’s an omen. It’s an hour before she gets back up, with hawthorn in her hair. “I’d never have gone,” she says. She thinks about that. Then she holds out the tray to you, and points.",
          later: "I’ve looked up what I shouted. It’s about a mule! I must have got it from the boatmen. I’m going to use it on Elder Gan.",
        },
      ],
    },
    {
      id: "xinglan_vs_hiding",
      place: GALLERY,
      find: "Elder Gan goes by along the gallery with six star-maidens and a cushion, calling. When he’s out of sight the black silk over the fourth chart says, “Psst.” There’s a pair of white shoes sticking out from under it. “I’m not here,” says the silk. “It’s the Blessing of the Compasses. It’s four hours, and I’ve done it five hundred times, and this morning I thought, what if I just DIDN’T? And I got behind this. I’ve never hidden from anybody before. Am I doing it well?” The footsteps have turned round. They’re coming back. “As I was saying,” they’re saying.",
      answers: [
        {
          label: "Get in behind it with her.",
          tone: "neutral",
          reply: "It’s pitch dark, and about as deep as a cupboard, and it smells of ink. There are now four shoes. The footsteps stop. “Elder,” says a star-maiden, “that chart’s got...” “I can see what it has got,” says Elder Gan. There’s a very long pause. “As I was saying,” he goes on, “we have already looked here.” And off they all go. You can feel her shaking right down your arm. “He SAW,” she whispers. “He saw us! He wants his lunch!” You tell her that it’s safe to come out now. “I don’t want to,” says Xing Lan, in the dark. “I’ve only just got in.”",
        },
        {
          label: "Ask Elder Gan what the blessing’s for.",
          tone: "righteous",
          reply: "“For? It is for the compasses.” “What would they do without it?” Elder Gan opens his mouth. He looks at the star-maidens. In sixty years, it comes out, nobody has not blessed one. He picks a compass off the cushion and turns it round, and it points north. He turns it round again. He sits down, rather suddenly, on one of the wooden chairs. “I have a knee,” he says to nobody. “Four hours, on marble. I have always supposed that it was *holding something up*.” A hand comes out of the black silk, with a hazelnut on it. After a moment, he takes it.",
          later: "Elder Gan’s gone FISHING. He had a hat for it already, Sect Master! He’s had it for thirty years, in a box!",
        },
        {
          label: "“She went that way. With luggage.”",
          tone: "demon",
          reply: "“Luggage?” says Elder Gan. It’s wonderful how fast it goes. By noon she has eloped. By the second bell it’s with a ferryman. At four there’s a deputation on the south shore to look him over, and by supper the Court has sent him a soup tureen. Xing Lan gets it all from behind the curtain, in instalments, with her fist in her mouth. “He’s called Dun,” she reports to you. “He’s got a beard, and he’s good to his mother. The cooks have cried.” She wipes her eyes on the southern sky. “I do hope that we’ll be happy.”",
          later: "I’ve had a letter from my ferryman. He says that there’s been a misunderstanding, but might he keep the tureen?",
        },
      ],
    },
    {
      id: "xinglan_vs_supper",
      place: TERRACES,
      hour: "night",
      find: "The smell gets to you first. It’s onions. Down in the last crater there’s a new-fallen star, still glowing like a stove, and round it nine extractors of the Starfall Court are standing to attention. Each has got something behind his back. One of the somethings is dripping. Xing Lan is up on the rim in her nightgown and a cloak, with one finger out. “FIVE HUNDRED YEARS!” she’s saying. “I’ve been up in that tower for five hundred years, and every night at second bell I’ve thought, how odd, I could almost swear that that was SAUSAGES!” The foreman looks at you, as a drowning man looks at a plank.",
      answers: [
        {
          label: "“They thought you’d mind about the star.”",
          tone: "righteous",
          reply: "“I do mind!” She looks at the star. It’s sitting there, perfectly comfortable, with a pan on it. “No, I don’t,” she says, a good deal smaller. “You could have knocked.” The foreman twists his cap. “There was a list, Saintess,” he says. “On the kitchen wall. What you ate. White rice. Pears, peeled. We thought that it made you ill.” “There was a LIST?” It’s still up there, it turns out, under four hundred years of steam. One of the lads is sent for it. It burns very well, and by the light of it she eats six, standing up, with her fingers.",
        },
        {
          label: "“Is there a spare skewer?”",
          tone: "neutral",
          reply: "There is. There’s an art in it, too. You hold it just above the star’s shoulder, and you keep on turning, and if it spits violet you’re too near. Every star’s different, they tell her, shyly, all talking at once. Tonight’s is peppery. Last Tuesday’s was more of an aniseed. The big one in the spring did a whole goose, and tasted of rain. Xing Lan is getting it all down with her free hand. Then you see that the notebook’s on fire. You point this out to her. “Put it over there,” she says, not looking up from her sausage. “I’m BUSY.”",
          later: "Smell my sleeve! No, that’s Tuesday’s. This one. The lads say it’s cloves. I say it’s cloves and a bit of thunder.",
        },
        {
          label: "“Seize the evidence. All of it.”",
          tone: "demon",
          reply: "Nine faces fall. Nine skewers come slowly out from behind nine backs. Xing Lan takes the first of them, looks at it on every side, and bites the end off, very severely. She chews. You wait for the verdict. “I’ll need to see some more of that,” says Heaven’s Daughter. By third bell the evidence is all gone, and the foreman’s singing. There’s a step on the path, and it’s Archivist Lian, in curl-papers, with her ledger under her arm. She looks at the star, and the pan. “Lost to breakage,” she writes. Then she holds out a plate.",
        },
      ],
    },
    {
      id: "xinglan_vs_newborn",
      place: VILLAGE,
      find: "“Don’t MOVE,” says Xing Lan. She’s on a bench by the pond with her elbows stuck out, and there’s something in a blue blanket lying along her arms, like a loaf she’s been told not to drop. “The midwife put it on me, and she’s gone for the salt. It came last night, with the meteors. So it’s called Orchid, just for today. That’s what they do here.” The loaf yawns. So, helplessly, does she. All along the bank there are people with their hats off. “They want to know what she’ll be,” she whispers. “I could look. I’m looking at her NOSE. I’m holding on to it with both eyes.”",
      answers: [
        {
          label: "“Tell her what you’d have liked to hear.”",
          tone: "righteous",
          reply: "She thinks for so long that the baby goes to sleep. Then she bends right down, so that nobody else will get any of it, and starts to talk. You only catch the end. “...and you needn’t be any good at it,” Xing Lan is saying. “You can just do it. And there are frogs.” When the midwife comes back with the salt she holds out her arms for the bundle, and then has a look at the pair of them. “I’ve forgotten the string, now,” she says, and goes away again.",
          later: "They’ve given her a proper name. It’s Dou! It means Bean! I’m so relieved, Sect Master. I was afraid that they’d go for something with a star in it.",
        },
        {
          label: "“And what does the nose say?”",
          tone: "neutral",
          reply: "“It says, ‘What’s all this?’ It’s got a bend in it. One side’s bigger.” She has forgotten to whisper. “There’s NOTHING on her, {name}. I’m only using my ordinary eyes, and there’s some milk, and there’s fluff.” The father’s come up, turning his hat round and round. “Well, Saintess?” he says. Xing Lan looks him in the face. “She’s ticklish,” she says. “Just here, behind the knee.” His mouth falls open. He goes back along the bank to tell them, and you hear it travelling, one after another, like news of a victory. *Ticklish!*",
        },
        {
          label: "“Tell them that she’ll be a terror.”",
          tone: "demon",
          reply: "Something wicked comes up in Xing Lan’s face, like a bubble. She rises to her feet. The hats go down on the grass. She does the voice, the real one, that comes back off the mountains. “BEHOLD,” she says. “SHE WILL BITE.” There’s an awful silence. “She’ll have that from her gran, then,” says somebody. “What d’you mean, from her gran?” says the gran, who has three teeth, and it’s an hour before they’ve finished with that. “It’s a fib,” Xing Lan breathes in your ear. Her eyes are enormous. “I made it up. Oh, it felt LOVELY.”",
          later: "She’s bitten the headman, {name}. She hasn’t got any TEETH yet! I keep on telling myself that it’s a coincidence.",
        },
      ],
    },
    {
      id: "xinglan_vs_burglar",
      place: TOWER,
      hour: "night",
      find: "“Come in, come in, shut the... no, it doesn’t shut,” says Xing Lan. “I’ve been BURGLED! I hadn’t the least idea! This is Ning.” On the edge of a cushion, with a cup of tea held in both hands and a sack between his feet, there’s a long thin young man with a scarf tied over his nose. What you can see of him is scarlet. “I ought to be getting along,” says Ning. “He came up the entire stair on TIPTOE,” she tells you, with great tenderness. “With a sack! And I sat up in bed, and I said, ‘Hello!’ And he screamed.”",
      answers: [
        {
          label: "“What were you after, Ning?”",
          tone: "righteous",
          reply: "It takes a second cup. It’s his gran’s eyes. Somebody had told him that there was a book up here with everything in it, and he can’t read, so he’d thought that he had better take them all. Xing Lan’s along the shelves before he’s finished, in her bare feet. She reads him the page, and she reads it to him again, and he says it back to her until he’s got it by heart, down to the honey. He goes off with her lamp to light him. He’s left the sack. She looks inside. It’s got somebody else’s clock in it. “He’s GOOD,” says Xing Lan, impressed.",
        },
        {
          label: "“Those candlesticks are only plate.”",
          tone: "neutral",
          reply: "“Are they?” say both of them. So you go round the room with him. The big astrolabe would never get past the landing. The circlet’s got a number on it. Ning is getting lower and lower. “What about this?” Xing Lan keeps saying, running up with a teapot, and a stone, and half of a bun. In the end he takes the rug, since his feet are cold, and she holds the door for him. “It was the UGLIEST rug,” she tells you, when he’s tiptoed out of hearing. She’s hanging on to your arm. “Elder Gan gave it to me. I’ve been trying to lose that rug for ninety years.”",
        },
        {
          label: "“Let him do it properly. We’ll go out.”",
          tone: "demon",
          reply: "So the two of you stand on the landing with your eyes shut, and count to a hundred. She’s listening with her whole face. “That’s the chest,” she breathes. “He’s got to the chest. Oh, not the bottom drawer! It sticks. LIFT it.” There’s a crash. “He’s all right,” says Xing Lan. When you go back in, the window’s open, and he’s gone, and so has one spoon. He’s made the bed. “I’ve been ROBBED,” she says. She stands there with her hands clasped, looking at the place where the spoon was, as other women look at a bunch of roses.",
          later: "My spoon’s come back! He’s POLISHED it! There was a note that said, ‘Sorry, miss.’ I’ve put out a fork for him.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "xinglan_v_turnip",
      ask: "What’s the worst book you ever read?",
      line: "‘The Virtuous Turnip’. *There’s no hesitation whatever.* It’s in nine volumes. He’s a turnip, Sect Master, and he’s virtuous, and things get put on top of him. There’s a flood. There’s a whole chapter where he forgives a spade! It was on the approved shelf, and one winter I’d run out of everything else, and I read it four times.",
      replies: [
        { say: "How does it end?", back: "They make him into soup for a dying king! And the king sits up, and he says, ‘What was IN that?’, and nobody knows. Nobody can tell him! *She’s had to get out a handkerchief.* It’s rubbish. It’s absolute rubbish. I can’t talk about the spoon.", later: "I told Rou how the turnip ends, and we both had to sit down on the stairs. Elder Gan came by, and asked us who’d died." },
        { say: "May I borrow it?", back: "You WOULDN’T. *She has gone already; you hear things falling. She comes back with nine volumes up to her chin.* You mustn’t skip. You’ll want to, in the fourth, when he’s in the cart. Don’t! The cart matters!" },
      ],
    },
    {
      id: "xinglan_v_radish",
      after: "xinglan_v_turnip",
      by: 1,
      ask: "I’ve finished your turnip book.",
      line: "All NINE? *She’s got hold of both your sleeves.* But there isn’t anybody else! Do you realise? Every other person who ever read that book’s been dead for ages. There’s only you and me in the entire world. What did you think of Aunt Radish? Be careful. I’ve got strong views on Aunt Radish.",
      replies: [
        { say: "She was right about the spade.", back: "She WAS! She was right from the very first page, and nobody would listen, because she was hot-tempered! I’ve been saying so for three hundred years, to a wall! *She sits down, quite weak.* Put the kettle on. We’re having tea, and then we’re doing the flood.", later: "I’ve thought of something else about the spade. Have you got an hour? I’ve made us each a copy." },
        { say: "I cried at the spoon.", back: "*She doesn’t say anything. She puts her forehead down on your shoulder, and she leaves it there.* I thought that it was me. I thought that it was only because of where I was. But it’s just SAD, isn’t it? Anybody would. Oh, I’m so glad." },
      ],
    },
    {
      id: "xinglan_v_egg",
      ask: "What did you have for breakfast?",
      line: "An egg. I did it MYSELF! It was my ninth. I’ve given the fall of dynasties to the quarter-hour, and I can’t catch an egg. It’s water, and it’s water, and it’s still only water, and then it’s a doorknob. *She shows you a small burn on her thumb, turning it so that you’ll get the light.*",
      replies: [
        { say: "How do you like them?", back: "I like them... *Her mouth’s open, and nothing is coming out of it.* They used to arrive. They were white, with the top off. Nobody’s ever ASKED me. How do I like my eggs, {name}? How do people find out? Do you just keep on eating them, until one of them’s you?", later: "SOFT! I like them soft! With salt, and a crust to put in. It took me sixteen. I wanted you to be the first to know." },
        { say: "Take it off when you’re bored.", back: "When I’m BORED? That isn’t a measurement! *But she’s writing it on her wrist.* Nobody could be bored by a... oh. I see. You go away and do something else, and then you think, ‘Goodness, the egg.’ Is that how it all works? Is that how people do EVERYTHING?" },
      ],
    },
    {
      id: "xinglan_v_row",
      ask: "What have you done lately that you’re proud of?",
      line: "I had a ROW! With Cook Wan, about a ladle! *She’s bouncing on her toes.* People don’t have rows with me. They say, ‘As the Saintess wishes,’ and then they go away and pray. But I’d hung it on the wrong hook, and he said so, and I said that a hook was a hook. And he went PURPLE! He told me I’d been raised in a cupboard. I said it was a TOWER!",
      replies: [
        { say: "Who won?", back: "He did! He said, ‘Out of my kitchen,’ and I was OUT, Sect Master. I was in the passage, with my mouth open. I’ve been carried into places all my life, and nobody’s ever once put me out of one. I walked up and down there for an hour, thinking of what I should have said.", later: "Cook Wan’s sent me up a pie. It’s got a ladle on it, in pastry. Is that peace, or is he being rude? I’ve eaten the ladle." },
        { say: "Have one with me.", back: "With you? All right! *She puts up her chin.* You’ve got a very stupid... *She looks you over for it. She goes all the way down to your boots and back up again, and she’s getting pinker.* Coat. No, it isn’t. I like the coat. Oh, I’m no good at this! You’ll have to start." },
      ],
    },
    {
      id: "xinglan_v_bite",
      ask: "What do you remember from before the Court?",
      line: "I bit somebody! *She’s thrilled to be asked.* He was called Da-niu, and he said that frogs can’t understand what you say to them. And I said that they could, and he laughed, so I bit him on the arm. I was five. My mother made me take him a pickle. He ate it in front of me, really slowly.",
      replies: [
        { say: "Did you say sorry?", back: "I said, ‘I’m sorry that it was you.’ I’d practised it all the way there. He told me it was all right, because now he’d got something to show people. I thought that was decent of him. And then it was the next year, and I’d gone, so I never heard who he showed." },
        { say: "And do they? The frogs?", back: "They do NOT. I’ve looked into it. They were only being polite. *She’s struck by something.* So he was right, and he had to walk home with my teeth in him. I owe that boy an apology. It’s about five hundred years late.", later: "I went and explained to the frogs about Da-niu. They took it very well. I mean that they didn’t understand a word." },
      ],
    },
    {
      id: "xinglan_v_mark",
      after: "xinglan_v_bite",
      ask: "What became of the boy you bit?",
      line: "I looked him up! He’s on the headman’s old roll, down in the village. ‘Da-niu, well-digger. Eleven children. Lived to be eighty-one.’ *She’s gone rather quiet, for her.* And underneath, in different ink, ‘Would show you the mark for a copper.’ He DID, Sect Master. He showed it to people for seventy-six years. ‘That’s her,’ he used to say. ‘She’d a temper on her.’",
      replies: [
        { say: "Somebody remembered you, then.", back: "Me! Not a star in it! Not one comet, only teeth! *She’s laughing, and she’s had to put her wrist to her nose.* All that time I was up there being radiant, there was a man at the inn with his sleeve rolled up, telling them the TRUTH.", later: "I’ve met Da-niu’s great-great-great-something. She keeps bees. She said, ‘Are you the one who bites?’, and I’ve never been so proud of a title." },
        { say: "He owes you half those coppers.", back: "He does! I went up and told him so. He’s on the hill, next to the bees. I’d got a proper speech. I put a pickle on the stone, and I sat down opposite, and all that came out was, ‘You were quite right about the frogs.’" },
      ],
    },
    {
      id: "xinglan_v_meant",
      ask: "D’you think that we were meant to meet?",
      line: "No! *She says it with the greatest good cheer.* I’ve READ what was meant. It was nothing like this. People go all quiet when I tell them that, as if somebody had died. But don’t you see? Nobody put us here! There wasn’t a plan! We just went into each other, like a cart and a pond.",
      replies: [
        { say: "Which of us is the pond?", back: "I am. I was lying there being extremely smooth, and minding my own business. *She gives you a shove with her shoulder.* And now I’ve got a wheel in me, and there are ducks everywhere, and somebody’s going to have to go for a rope. I hope that they’re ages.", later: "There’s no sign of the rope yet. I went and looked down the road for it, and then I came in again quickly." },
        { say: "I’d rather like to have been meant.", back: "But then you’d have HAD to. *She turns right round to say it.* It would’ve been somebody else’s idea. You could have gone home any day since. There’s a perfectly good door, it doesn’t even shut, and you keep on not going out of it. I count them. All the times that you don’t.", later: "That’s another one. You came in by the door and you’re still here. I’ve put it down with the rest." },
      ],
    },
    {
      id: "xinglan_v_jar",
      ask: "Why’s there a jar with my name on it?",
      line: "Don’t open... oh, go on. *It’s full of folded slips.* I write down one thing that you’re going to do. It’s every morning, before I’ve had my tea. It isn’t looking! It’s GUESSING, like anybody else. This one says, ‘He’ll wear the blue.’ This one says, ‘He will bring me a fish.’ I’ve done two hundred. Do you know how many I’ve got right?",
      replies: [
        { say: "Half?", back: "FOUR! And one of those was ‘He’ll sneeze’! I could do emperors before breakfast. I could do the weather for a hundred years. And you walk in here with a perfectly ordinary face, and I haven’t the faintest idea. *She hugs the jar.* I waited in all day for that fish.", later: "I’ve got one right! I put, ‘He’ll come in and say hello.’ You did, you did it just now. That’s FIVE." },
        { say: "What did you put for today?", back: "*She fishes it out from the top, and reads it, and folds it up again extremely small.* It’s nothing. It was a very silly one. I’d had no breakfast. *She puts it back in the jar. Then she looks at you, sideways, and then at the lid.* You’ve still got until bedtime, though. I’m only telling you the rules." },
      ],
    },
    {
      id: "xinglan_v_tall",
      ask: "What did you expect me to be like?",
      line: "TALL. In Heaven’s draft you’re about nine feet, and you’ve got a laugh, a really dreadful one, and you do this with your fingers. *She does it.* So I’d got my speech ready for up there. And you came up over the last step, and I had to do the whole thing again, lower down, while you were getting your breath. You’d hawthorn on your chin.",
      replies: [
        { say: "Were you disappointed?", back: "I was FURIOUS. I’d three hundred years invested in that laugh! I had a face that went with it. *She lets you see the face. It’s a very good one.* And there you stood, looking pleased about the view. You can’t be magnificent at a man like that. It just goes straight through and out at the back." },
        { say: "I can do the laugh.", back: "You can’t. *You do. It starts low, and it climbs up round the ceiling, and on the floor below somebody drops something.* Oh, that’s HORRIBLE! Where have you been keeping it? Do it again, and do the fingers. Rou! ROU! Come up here and be frightened!", later: "Will you do the laugh? Rou’s got a cousin staying. I’ve told her that you don’t do it for just anyone." },
      ],
    },
    {
      id: "xinglan_v_que",
      ask: "Have you ever slipped, and looked ahead?",
      line: "Once. *She has stopped fidgeting, which is how you know.* There’s a boy who works on the terraces, called Que. He was right up on the big scaffold, showing off. And my stomach turned over, and I’d looked before I’d thought. And I saw him on the ground. So I screamed at him, and he got down. I’d promised, {name}. I don’t know which column to put it in.",
      replies: [
        { say: "You’d do the same tomorrow, I hope.", back: "In a heartbeat! *It’s out before she’s breathed in.* Oh. Then it isn’t really a promise, is it? It’s more of a wall, with a door in it. *She thinks that over, and you see her get comfortable in it.* I’m all right with doors. It’s only when there isn’t one.", later: "Que’s brought me a pear. It had come off the very top of something. I didn’t look, and I didn’t ask WHAT, and I’ve been good about it all day." },
        { say: "What did Que say?", back: "That I’d made him look stupid! He’d had a bet on it! He didn’t speak to me for a week. *And there it is, coming up slowly, the grin.* Nobody’s ever been CROSS with me for that. They bring me odes. He’s fourteen, and he went off kicking a stone. He’s going to be fifteen." },
      ],
    },
    {
      id: "xinglan_v_list",
      ask: "What’s that list you’re crossing off?",
      line: "Things that have never happened to me. I’ve done ‘splinter’. I’ve done ‘lose a glove’. But I’ve been stuck on ‘be interrupted’ since the spring! Nobody WILL. They wait until I’ve stopped, and then they wait a bit longer, in case there’s more of it. So I feel that I’ve got to go on, and then I have to think of something else to say, and I...",
      replies: [
        { say: "Is there any cake?", back: "*Her mouth stays open. It stays open for quite some time.* You went straight ACROSS me! Like a cow through a hedge! I hadn’t finished! I’d no idea HOW I was going to finish! *She’s scrabbling about for the brush.* You’ve got no manners at all, it’s marvellous. Yes, there’s cake. It’s behind you.", later: "Rou interrupted me on Tuesday. She said, ‘Fire.’ It was only a little one. I still think that yours was better." },
        { say: "Sorry, what? I was miles away.", back: "You weren’t LISTENING? *She looks down the list. She looks up at you with her eyes like lamps.* But that’s number thirty! That’s ‘be ignored’! I only put that one in for a joke, I never thought I’d GET it! What were you thinking about? Was it lunch? Oh, I do hope it was something really dull." },
      ],
    },
    {
      id: "xinglan_v_anyway",
      ask: "Have you got a favourite word?",
      line: "‘Anyway’! It isn’t in one single prophecy, I’ve checked. ‘And the comet shall fall, and the king shall perish,’ and that’s where they always stop. They think it’s so grand. And somewhere there’s a woman who’s got to stand there after all that’s happened, and wipe her hands, and say, ‘Well. Anyway.’ And go and see to the cabbages.",
      replies: [
        { say: "Mine’s “supper”.", back: "‘Supper’. *She tries it in several different voices.* It’s warm, isn’t it? It’s got its feet up. I’d have guessed that yours was ‘sword’, and I’d have been so WRONG about you. ‘Anyway, supper.’ Look at that! They fit!", later: "Anyway! Supper! I’ve been saving it for you since you left." },
        { say: "Put it in a prophecy.", back: "‘And the heavens shall crack, and the seas be as ash.’ *She’s doing the voice. The lamp has gone down, and the hair’s standing up on your arms.* ‘Anyway, how’s your mother?’ *There’s a silence, and then from the floor below comes the sound of somebody falling off a stool.* I’m never doing it the other way again.", later: "I did a whole forecast with ‘anyway’ in it. It’s gone out to nine provinces. We’ve had forty letters, and they’re all about people’s mothers." },
      ],
    },
    {
      id: "xinglan_v_falling",
      ask: "What’s the best thing Mo Qing taught you?",
      line: "How to fall over! It was the very first lesson. He said, ‘You’ll be looking up for the rest of your life, child, so you are going to walk into things.’ And he laid out cushions, and we practised. ‘Loose,’ he’d say. ‘Like SOUP.’ He was so good at it, Sect Master. He used to go down like a curtain at the end of a play.",
      replies: [
        { say: "Show me.", back: "In here? Stand back. *She turns up her face to the ceiling, walks into a stool, and goes over in one long easy fold, sleeves last.* You see? Soup! *The voice is coming from the floor.* Come down here. It’s nice. You can see underneath everything. I’ve found a whole biscuit.", later: "I’ve been teaching the lamp-boy how to fall over. Elder Gan tripped on him, and he went down like a WARDROBE. We’ve offered to take him as a beginner." },
        { say: "Has it been any use?", back: "Every single day! It’s the only thing I ever learned that has. I knew when nine thrones were going to fall, and in all that time it never crossed anybody’s mind to teach those poor kings HOW. *She rubs an elbow, thoughtfully.* You’ve got to go down as if you’d been meaning to sit." },
      ],
    },
    {
      id: "xinglan_v_elbow",
      night: true,
      ask: "What surprised you, our first night?",
      line: "That it was FUNNY! *She has pulled a cushion over most of her face.* I’ve read nineteen hundred love stories, {name}, and it’s all sighing. Nobody gets an elbow in the ear. Nobody ever says, ‘Hang on, you’re on my hair.’ I laughed, do you remember? And I thought, oh no, I’ve spoilt it. And you were laughing as well. And it just went on being lovely.",
      replies: [
        { say: "It was your elbow.", back: "It was MY ear! *One eye comes out from behind the cushion, with a good deal of pink round it.* I’ve put a note in the margin of the famous one, where he sweeps her up and carries her over the sill. ‘Mind the door frame.’ I felt that somebody ought to say so." },
        { say: "What else did the books leave out?", back: "Afterwards! They all stop. There’s a row of little stars, and then it’s the war. Nobody tells you that you go and find a biscuit, at third bell, and have it in bed, and argue about the crumbs. *She lowers the cushion.* I think that’s the part I like best. I’ve GOT biscuits. I only mention it.", later: "I’ve bought better biscuits. I’m trying to be subtle, {name}. I looked up how it’s done, and I don’t think that I’ve got the build for it." },
      ],
    },
  ],
  favours: [
    {
      id: "xinglan_vf_general",
      title: "Armour for the Third General",
      glyph: "甲",
      ask: "Who are you shouting at?",
      asked: "“My lord, the enemy is at the gate!” says Xing Lan to the window. She says it again, lower. Then she sees you, and goes scarlet.\n\n“I’m the Third General,” she says. “In the village PLAY! It’s ‘The Siege of Duck Bridge’. They do it every winter, behind the tannery, and the cobbler’s broken his leg. And widow Fang came the whole way up here, and she said, ‘There’s nobody else, so it’ll have to be you.’” You can tell that she’s had that by heart ever since. “I’ve got a LINE, Sect Master! I’ve only ever been the one who gets rescued!” She plucks at her long white sleeve. “The cobbler used to wear two saucepan lids. They’d go round me like a barrel. But you can’t hold a bridge dressed as a moonbeam.”",
      answers: [
        {
          label: "“Say it to me. I’ll be your lord.”",
          tone: "righteous",
          reply: "She plants her feet. “My lord, the enemy is at...” She’s seen your face, and it’s all up with her; she has to go and hold on to the bedpost. The second time she gets to the gate. By the ninth she’s forgotten that it’s a line at all, and you’ve gone for your sword, and turned round. There’s nothing there but the bookshelf. “You LOOKED,” whispers Xing Lan. She’s got both hands over her mouth. “You really looked!”",
        },
        {
          label: "“Does it have to be the gate?”",
          tone: "neutral",
          reply: "“You mean CHANGE it? It’s been the gate for two hundred years!” She walks to the end of the room. “What else could he be at, though?” she says from down there. You suggest the soup. She suggests his wits’ end. She gets a clean sheet to put them down on, and wets the brush, and stops. “I won’t decide,” says Heaven’s Daughter. “I’ll open my mouth, and we’ll see.” She has to sit down after that, and put her head between her knees.",
        },
        {
          label: "“Never mind the line. Win the battle.”",
          tone: "demon",
          reply: "“But he LOSES. He’s dead by the second drum. It’s in the...” She doesn’t finish it. She looks round at you slowly. “Who kills me?” she says. “The cooper.” “And is he any good?” “He’s a cooper,” you say. She takes the fire-tongs down off their hook, and tries a cut with them, and then a thrust. It takes the head off a dried chrysanthemum. “They do say that the bridge could have been held,” says the Third General.",
        },
      ],
      needs: [
        { kind: "resource", key: "cold_iron", qty: 8, use: "Plates that fit. Lids don’t bend" },
        { kind: "resource", key: "galena", qty: 3, use: "So she’ll glitter from the back row" },
        { kind: "resource", key: "beast_hide", qty: 5, use: "Straps, quick ones, for the interval" },
      ],
      bring: "Buckle her into it",
      made: [
        "The storm’s done on nine bedsheets, and there are two boys behind it, shaking. In front, under a banner with a star on it, stands the Third General. Her hair’s tied up high like a horse’s tail. The plates are as blue as midnight, and they wink when she breathes. She’s got her sword the right way up. She looks as though she could hold a bridge against the sea.\n\nThe drum goes. She looks out over all those heads, and you see every word that she ever knew walk quietly out of her. Somebody coughs. Rou has shut her eyes. Then Xing Lan finds you, in the front row. “My lord,” she says, in a perfectly ordinary frightened voice, “the enemy is at the gate.” And two hundred people, and the cooper, turn round to look.",
        "The storm’s done on nine bedsheets, and there are two boys behind it, shaking. In front, under a banner with a star on it, stands the Third General, with her hair tied up high and her sword on her arm, all in plates as blue as midnight. “What news?” roars the cooper.\n\nShe opens her mouth. You can see that there’s nobody at home. “My lord,” says Xing Lan, “the enemy is...” Everyone leans forward. “He’s really quite nice,” she says. “I’ve been talking to him. He’s cold.” There’s dead silence. The enemy is the headman, in a wolfskin, and for two hundred years he and his fathers have stood out there by the ditch, waiting to be beaten. “I am a bit,” he says. They have to make up the rest. It goes on until midnight, and there’s a supper in it.",
        "The storm’s done on nine bedsheets, and there are two boys behind it, shaking. In front, under a banner with a star on it, stands the Third General, with her hair tied up high, all in plates as blue as midnight. The second drum goes. The cooper gives her a friendly nod, and lifts up his barrel stave to kill her.\n\n“NO,” says the Third General.\n\nIt’s a pity that you can’t see the cooper’s face, but he’s going backwards. She has him along both planks. She has him round the tannery steps. The benches are all on their feet, howling, and there’s a clang, and a long splash. Duck Bridge has fallen every winter for two hundred years. “What do we do NOW?” hisses the cooper, out of the horse trough. “I don’t KNOW!” cries Xing Lan, to everybody, with her arms flung wide.",
      ],
      thanks: [
        {
          label: "“You were very good.”",
          tone: "righteous",
          reply: "“I wasn’t! I trod on the storm! Did you see?” She’s clanking up and down behind the tannery with somebody’s soup in her hand, shining like a wet slate. “Widow Fang said that I spoke up nicely. She said, ‘You’ll do.’ I’ve been called the Light of the Ten Thousand Stars, and nobody ever told me that I’d DO.” She drinks some soup, and it goes in her collar. “They want me for next winter,” she says. “They haven’t said who as. It might be the DUCK.”",
          later: "They’ve given out the parts for next year. I’m a tree. I’ve got no lines at ALL, and I have to fall over. It’s as if they’d looked into my heart.",
        },
        {
          label: "“What’s it like in there?”",
          tone: "neutral",
          reply: "“HEAVY! You can hear yourself arrive.” She raps on her own chest, and listens. “It’s like being a cupboard. Everybody can see that you’re shut, so they’ve got to ask. Knock on it. Go on.” You knock. The Third General’s face lights up from ear to ear. “Who is it?” she says. You tell her. She takes her time over it, with her head on one side. “Were we expecting you?” says Xing Lan. And then, very quickly, in case you should go away, “Come in, come in, it’s that buckle there.”",
        },
        {
          label: "“General, I surrender.”",
          tone: "demon",
          reply: "“To ME?” The sword comes up under your chin. It’s the flat of it, and it’s wobbling. She has read eleven hundred surrenders, and you can see her running along the shelves for one. “You’ve got to... there’s generally a horse,” says Xing Lan. “I haven’t got a horse. You’ll have to be the horse!” So you carry the Third General home up the Last Stair, in full armour. It’s nine hundred and ninety-nine steps, and she kicks each of them with her heel as it goes by, and conducts with the sword.",
          later: "You’re still my prisoner, you know. I looked it up. There’s a form. You’re supposed to have been fed twice a day!",
        },
      ],
      look: "battle",
    },
    {
      id: "xinglan_vf_chair",
      title: "A chair with a dip",
      glyph: "椅",
      ask: "Why are you reading upside down?",
      asked: "“I’ve used up all the other ways,” says Xing Lan. She’s got her feet up the wall and her head on the floor, and she’s holding the book over her like a roof. “I’ve done my front. I’ve done the stairs. I’ve done the throne, and it’s got POINTS, Sect Master. It’s only meant to be looked at.”\n\nShe comes down in a heap. “There’s one in the kitchens. It’s Cook Wan’s. It’s brown, and it’s lost an arm, and it’s got a DIP. It’s exactly the shape of Cook Wan! I sat in it once while he was out, and it was like being told not to worry.” She picks at the binding of her book. “I’ve had such beautiful chairs. They were made for Heaven’s Daughter, all of them. And I get up, and you’d never know that anybody had been there.”",
      answers: [
        {
          label: "“Wide enough for a visitor.”",
          tone: "righteous",
          reply: "“How wide’s a visitor?” says Xing Lan. She fetches the string. She measures you across the shoulders, and then sitting down, and then once more, because you’d breathed. She writes the figure on her cuff and puts a ring round it. “It’s only so that nobody has to stand,” she explains. “It’s ordinary politeness.” She thinks, and she crosses out the figure, and puts down a slightly smaller one.",
        },
        {
          label: "“With somewhere to lose hazelnuts.”",
          tone: "neutral",
          reply: "“DOWN THE SIDE!” She claps. “Cook Wan’s has got one! I put my hand in, and there was a button, and a wishbone, and a letter from his sister!” She draws it for you on the flyleaf, the chair in a few lines, and then the crack at the side of the cushion in loving detail, with arrows. “It can’t be a pocket,” she says anxiously. “You mustn’t put things there on purpose. They’ve got to go by themselves.”",
        },
        {
          label: "“Facing away from the window.”",
          tone: "demon",
          reply: "“Away from the SKY?” She actually looks over her shoulder. Every seat that she’s ever had in this Court was bolted to the floor with its face to Heaven. You take her by both elbows and turn her round. There’s the bookshelf, and the kettle, and your coat on its nail. It takes her a little while. “I’d have my BACK to it,” says Xing Lan. She’s whispering. “It would have to look at the back of my head.”",
        },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 8, use: "The frame. Moths can’t stand it" },
        { kind: "resource", key: "yak_wool", qty: 6, use: "The inside. It should swallow a person" },
        { kind: "resource", key: "frost_wolf_pelt", qty: 3, use: "The outside. It won’t show the jam" },
      ],
      bring: "Carry it up all those stairs",
      made: [
        "It’s big and grey and low, and it’s the only thing in the Lamp Tower that isn’t pointing at anything. She walks round it. Then she sits down, at the very end, quite straight, with her hands in her lap. “It’s wide,” she says.\n\n“It’s as you ordered.”\n\n“You could try the other end. For the balance.”\n\nSo you do. It gives a sort of sigh. The yak-wool sinks in the middle, slowly, like a boat with a hole in it, and it takes the pair of you with it, one from each side, until there’s no more end left to sit at. “It’s got a flaw,” says Xing Lan, into your shoulder. “It rolls everything together.” She doesn’t sound as if she were going to write to the maker. “We’d better not move,” she says. “We might make it worse.”",
        "It’s big and grey and low, and it’s the only thing in the Lamp Tower that isn’t pointing at anything. She falls into it backwards, with her arms out. It closes over her. For some time there’s only a pair of feet.\n\nYou come by at noon, and there’s a page turning. You come by at dusk. The hazelnuts have gone, every one of them. So has her brush, and one slipper, and Rou’s left earring, and Rou’s flat on the floor beside it with her arm down the side as far as the armpit. “It goes ON,” Rou says, awed. “I can feel a spoon.” “We never had a spoon,” says Xing Lan’s voice, from deep inside. A hand comes out and turns the page. She’s been in there for nine hours. She’s only on the second chapter. She keeps having to go back, she says, and be comfortable again.",
        "It’s big and grey and low, and you’ve set it down with its back square to the window. Xing Lan gets in. She looks at the kettle. She looks at your coat, on its nail. Behind her the whole night sky of Starfall is blazing away through the glass, and she can’t see one bit of it.\n\nIt’s about second bell when there are feet on the stairs. “Saintess!” It’s a very young astronomer, out of breath, with his hat gone. “There’s a comet! It’s the long one! It’s got two TAILS!” You see her hands take hold of the arms. You see her knees get ready. Then she lets out a long breath, and wriggles down, and draws up her feet. “Has it?” says Xing Lan. “How lovely for it. You go and look, and come and tell me what you thought.”",
      ],
      thanks: [
        {
          label: "“It hasn’t got a dip yet.”",
          tone: "righteous",
          reply: "“They don’t come with one. You’ve got to put it in yourself.” She’s been to see Cook Wan about it. His took thirty years, he says, and you can’t hurry it, and it’s mostly soup. She gets up, and turns round, and you both have a look. There’s the very faintest dent in the wolfskin. It’s about as deep as a saucer. “That’s ME,” says Xing Lan. She doesn’t touch it. She walks round to look at it from the other side; and then she sits back down, extremely carefully, in the same place.",
          later: "Don’t sit there! I mean, do sit there. I’ve been measuring the dip. It’s gone down by the thickness of a biscuit, and I think that we ought to keep at it.",
        },
        {
          label: "“Read me something.”",
          tone: "neutral",
          reply: "She reads you a treatise on the breeding of carp. She does all of the carp in different voices. You’ve sat down on the floor with your back against the front of it, and after a while there’s a foot on your shoulder, in a sock, keeping its place. She gets to the end of the chapter. You don’t say anything. “Are you asleep?” says Xing Lan softly. You aren’t, quite. You feel her lean over to see. “I don’t know what he’s thinking,” she tells the carp, delighted, in a whisper; and she goes on to chapter nine.",
        },
        {
          label: "“My turn.” Take the chair.",
          tone: "demon",
          reply: "“But I was... I only got up for the KETTLE!” It’s too late. You’re in. It’s everything that she said. You shut your eyes, and stretch out both of your legs. There’s a short pause, with some breathing in it. She has read of nine hundred usurpations, and she knows what is generally done. She does something else. She climbs in on top of you with her book, and her cold feet, and the plate, and turns herself round twice, like a cat. “It’s got a MUCH better dip now,” says Xing Lan.",
        },
      ],
    },
    {
      id: "xinglan_vf_umbrella",
      title: "An umbrella, honestly lost",
      glyph: "傘",
      ask: "Whose is the umbrella with the duck?",
      asked: "“Rou’s,” says Xing Lan wretchedly. It’s a very good umbrella. The handle’s a duck’s head. “I won it. And I won her gloves. I don’t LOOK, Sect Master, I swear, I just keep being right! And she has to go home over the terraces in the wet with a carrot-sack on her head.”\n\n“Give it back to her.”\n\n“I TRIED! She said, ‘A bet’s a bet, Saintess.’ I’ve got to lose it, properly. She can smell charity through a wall.” She and the duck look at each other. “I bet her that Elder Gan would finish a sentence, and he FINISHED one! But I’m so bad at paper cranes. Mine go down like bricks. So it’s Thursday, off the western terrace, and the furthest wins. Only mine’s got to be as good a crane as hers, or it isn’t fair.”",
      answers: [
        {
          label: "“Then fly it as well as you can.”",
          tone: "righteous",
          reply: "“As well as I can,” says Xing Lan. She squares up to it. “I’m to try with all my might, and hope with all my might that it doesn’t work.” She’s never had to do both at once, and it makes her go cross-eyed. She practises with a bit of folded blotter. It leaves her hand like an arrow, turns right over, and goes into the teapot. “Oh, thank goodness,” she says, and fishes it out, and does it again with better wrist.",
        },
        {
          label: "“I’ll measure. Nobody argues with me.”",
          tone: "neutral",
          reply: "“You’d have to be FAIR,” she says. She’s looking at you hard. “If it’s hers by an inch, you’ve got to say so. And if it’s mine by an inch, you’ve got to say THAT.” You tell her that you’re known for it. She hands you the end of the string, and shows you how to keep it tight. She’s let go of it before it seems to strike her that you never actually promised.",
        },
        {
          label: "“Ten stones on you to win.”",
          tone: "demon",
          reply: "“On ME? But you mustn’t! I’m going to be DREADFUL!” You say that you’ve got a feeling. She begs you not to have it. It’s up on Rou’s slate within the hour, *S. Master, 10, on the Saintess*, and by nightfall the cooks have followed you in, and the lads from the terraces, and Elder Gan. “They all BELIEVE in me,” says Xing Lan. She sits down on the bed. “It’s the most horrible thing that you’ve ever done.”",
        },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 6, use: "Ribs for two cranes, split fine" },
        { kind: "resource", key: "heron_plume", qty: 4, use: "Tails. Two each, or it isn’t fair" },
        { kind: "resource", key: "pine_resin", qty: 3, use: "To wax the paper. It’ll be damp" },
      ],
      bring: "Fold two of them, exactly alike",
      made: [
        "All of the Court is on the western terrace. Rou throws first. She’s got an arm like a bargeman, and hers goes out over the cloud, white and level, until it’s a speck.\n\nXing Lan licks her finger and holds it up. You’ve never seen anyone try so hard. She throws with her whole body, right up on to her toes, and it’s a lovely throw; and the crane climbs, and looks about, and changes its mind. It comes back. It goes past her, and past you, and hits Elder Gan. Nobody likes to speak. “I LOST!” screams Heaven’s Daughter. “Rou! I lost! I did my BEST!” She’s run the length of the terrace with the umbrella held out in both arms. Rou takes it. She looks at the duck, and puts it up. There’s not a cloud in the sky. She walks the whole way home under it.",
        "They go off the western terrace one after the other, Rou’s crane and then hers, and into the cloud, and neither one comes out. “Well, go on,” Rou says to you. So you go down with the string.\n\nIt takes you until evening. They’re three hundred and forty paces out, both of them, up the same larch. Rou’s is on a low branch. Xing Lan’s is caught just above it, further out, by the width of your hand. You stand and look up at that for quite a time. Then you climb back to where they’re waiting for you, under the lamps, side by side, not looking at one another. “Rou’s,” you say. “By a hand.” Xing Lan’s whole face goes up like a rocket. Rou considers you, chewing. “Is that right, Sect Master,” says Rou. That night you find a carrot on your saddle.",
        "Rou’s goes a good long way. Then Xing Lan takes a breath, shuts both of her eyes, and lets go. It leaves her hand like something that’s been waiting for this all its life. Two gulls get out of its way. “No,” she’s saying, “no, no, come BACK!” It’s last seen going south.\n\nThe cooks are carrying each other. Rou has begun, without a word, to take off her boots. “I don’t WANT your boots!” cries Xing Lan. She’s nearly in tears. Then she snatches up a hazelnut, and she puts her hands behind her, and brings out two fists. “All of it,” she says. “Everything I ever won. Which hand?” Rou looks at her for some time. She taps the left. And there it is. “Open the other one as well, Saintess,” says Rou. It’s empty. “All right, then,” Rou says, and holds her arms out for the duck.",
      ],
      thanks: [
        {
          label: "“You lose beautifully.”",
          tone: "righteous",
          reply: "“I DO, don’t I?” She’s still out of breath. “It’s so restful! It’s like putting down a bucket. You’re just standing there, and it’s all somebody else’s, and there’s nothing that anyone wants you to do about it.” She throws out her arms to show you how much nothing there is. A large drop of rain hits her on the nose. Then there’s another, and it begins to come down like gravel all along the terrace. Far off a duck’s head goes bobbing round the corner, quite dry. “Look at her GO,” says Xing Lan, drenched, and glowing with pride.",
          later: "I lost AGAIN, Sect Master! Rou bet me a bun that I’d hiccup. I’m getting the hang of it!",
        },
        {
          label: "“What’s Rou taking bets on now?”",
          tone: "neutral",
          reply: "“Us,” says Xing Lan. She’s looking at the horizon. “It’s whether I’ll take your hand, on the way back. I’m not allowed to bet on it. I’d have an unfair advantage.” You ask her what the odds are. “Evens,” she says. “It was longer, but the cooks heard about it.” You walk on a little way. There’s nobody about. There are an unusual number of curtains. “I’ve no idea what she’ll do,” Xing Lan tells you, in a low voice, and then your hand’s full of cold small fingers, and somewhere above a cheer is quickly shut behind a window.",
        },
        {
          label: "“It’s raining. Get under my cloak.”",
          tone: "demon",
          reply: "She’s under it before you’ve got to the end. There’s a good deal of rain, and only one cloak, and she walks with her feet between yours, which slows things down. Rou comes past. She’s bone dry. She looks at the lump in your cloak, with its wet white hem, and tilts the big umbrella over. “There’s room for a third,” says Rou. The duck looks quite civil about it. “No, thank you,” says the lump. “It’s DREADFUL in here.” It has got both of its arms round you, and doesn’t come out until the stair.",
        },
      ],
    },
  ],
  enough: [
    "I’ve run OUT! I’ve told you everything that’s happened to me. We’ll have to go and make some more. Where shall we start?",
    "I could go on talking, Sect Master, but I’d only be reading to you. Let’s do something that isn’t in a book.",
    "No more questions, my head’s ringing! Take me somewhere. Don’t tell me where. Don’t even make a face.",
  ],
  bye: [
    "Mind the ninth turn! That’s when I start waving.",
    "Go on, then. I’m going to stand here not knowing when you’re coming back. It’s awful. I love it.",
    "Take a hazelnut for the stairs. Take two, you might meet somebody.",
    "Anyway. That’s what people say, isn’t it? Anyway!",
  ],
};
