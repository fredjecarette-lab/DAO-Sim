// Tales of the Reign, second book (format: ./types.ts). Thirteen small stories of the court, each in three parts: a game
// nobody wants to win, a tree with the wrong name on it, a race lost by everyone, a treaty won three times over, and so
// on. Canon leaned on: the companions’ packs, their game tables (data/tables) and their Unwritten arcs. Nobody outside a
// tale’s cast is named, since they may not have joined yet; the townsfolk are invented.
import type { ReignTale } from "./types";

export const REIGN_TALES_B: ReignTale[] = [
  /* ================================================================ Chi Lian, Xie Wuyou */
  {
    id: "rt_crimson_game",
    title: "The Longest Game at Crimson Spring",
    place: { art: "realmplaces/crimson_lotus_gorge_deep_spring", name: "The Stair to the Deepest Spring" },
    cast: ["chilian", "xiewuyou"],
    hook: "Someone is cheating at weiqi, to the wrong side’s advantage",
    parts: [
      {
        title: "One Stone a Day",
        pages: [
          `The board stands on a landing halfway down the long stair, where the steam is thin enough to read by. One stone a day, for eight years: Chi Lian plays in the morning, before her bath, and Xie Wuyou in the evening, after his correspondence.\n\nWhen he left the Gorge for your mountain the game went on by pigeon, with Captain Hong to set down his stones. This week business has brought the two of you south, and he is playing with his own hand again. He bows to you without taking his eyes off the board. “Good evening, my lord. That white stone was one line to the right when I went to bed.”`,
          `Chi Lian comes down in a red robe and a temper. “He’s cheating.” “She is cheating,” Xie Wuyou agrees, “and I do not understand it, for every stone that walks in the night walks to my advantage.” “Well, mine walked last night too, and it saved my whole left corner, and I’d never have saved it so clumsily.”\n\nThey glare at each other across eight years of black and white. You ask what the stake is. Xie Wuyou becomes interested in his fan. “A trifle, my lord.” “I’ve forgotten,” says Chi Lian, who has never forgotten anything in three hundred years.`,
        ],
        ask: `“One of us is a cheat, boy, and we would both like it to be him,” says Chi Lian. “So. Which?”`,
        answers: [
          {
            label: "“Neither. I’ll sit up tonight and see.”",
            tone: "righteous",
            warms: "xiewuyou",
            reply: `“In this damp?” says Xie Wuyou, and an hour later a brazier, a rug and a dish of walnut cakes have appeared behind the lantern rack, with no note. Chi Lian sends down wine.\n\nEach of them then takes you aside to mention, lightly, that you needn’t stay awake for the whole of it, that nothing ever happens before midnight, and that you look tired. They have never been so considerate. You move the rug further into the shadows.`,
          },
          {
            label: "“It was me. I confess.”",
            tone: "neutral",
            warms: "chilian",
            reply: `You arrived this afternoon. The stones have been wandering for four days. You watch them both do the sum, and you watch them both decide not to have done it. “I knew it,” says Chi Lian. “That guilty face.”\n\n“I am shaken, my lord,” says Xie Wuyou, who looks like a man reprieved. They shake hands on it. She even pours him a cup of wine. In eight years, a passing priestess tells you later, nobody has seen her do that without charging him.`,
          },
          {
            label: "Rub cinnabar into every stone",
            tone: "demon",
            warms: "chilian",
            reply: `You send to the shafts for a pound of the wet red sort, the kind that marks a miner’s cheeks for a week, and work it into three hundred stones with your thumb while they watch.\n\n“Whoever touches the board tonight wears it to breakfast,” you say. “Oh, that’s vulgar,” breathes Chi Lian, enchanted. “That’s what I’d have done.” Xie Wuyou says it is most ingenious, my lord, and folds his hands into his sleeves.`,
          },
        ],
      },
      {
        title: "The Woman With the Bucket",
        pages: [
          {
            by: 0,
            say: [
              `A little before midnight somebody comes down the stair in stockinged feet, without a lamp. Xie Wuyou bends over the board, sighs, moves one stone, and goes. He has just rescued Chi Lian’s left corner from himself.\n\nA quarter of an hour later there is a breath of lotus incense, and the Demoness of the Crimson Gorge tiptoes past your rug with her skirts in her fists. She moves one stone. It saves his centre. Neither has the least idea that the other was there. You eat a walnut cake and try to breathe quietly.`,
              `Before midnight each of them has come to see you, alone. Since my lord is already in the habit of moving stones, says Xie Wuyou, might he see his way to sparing the lady’s left corner? He leaves a walnut cake.\n\nSince you’re a thief in any case, boy, says Chi Lian, you may as well do something about that poor man’s centre before he notices it’s dying. She leaves a ruby. You go down to the board at midnight with a bribe in each hand, wondering which of them you ought to be ashamed of.`,
              `They both come to supper in gloves. Xie Wuyou eats a bowl of noodles in his, serenely, as though it were the fashion in the capital. Chi Lian cannot peel a prawn in hers and dares anyone to say so.\n\nYou have seen what you need: two red-handed cheats, and going by the board, each has been robbing nobody but themselves. He has saved her left corner. She has saved his centre. It ought to be the end of the matter, except that when you go down at midnight to look again, there is a light on the landing.`,
            ],
          },
          `The third one brings a bucket. She is stout, seventy or so, and favours her left knee: Auntie Qiu, who has swept this stair for forty years. She looks at the board and clicks her tongue. Then she wets her thumb and puts two stones back where they belong.\n\n“He shifts hers, she shifts his,” she tells you, not at all surprised to find you there. “Every night. I set it straight after. Only I was laid up this week with my knee, and look at the state of it.” She squints into the corner. “Not that it matters, sir. It’s been over since the chrysanthemums. White has it by half a point. I didn’t like to say.”`,
        ],
        ask: `She wrings out her cloth. “They’ll have to know some time. Do I tell them, do you, or does nobody?”`,
        answers: [
          {
            label: "Play the last stone yourself",
            tone: "demon",
            reply: `“Show me where,” you say. She shows you: a small dull point on the lower edge that neither of them has looked at since the spring. You set a white stone on it with a click that goes all the way down to the water.\n\nAuntie Qiu regards the finished game with her head on one side. “There,” she says. “That’s tidy.” Then she looks up towards the palace, where two lamps are still burning in two windows, and does not seem so sure.`,
          },
          {
            label: "“I’ll tell them. Over breakfast.”",
            tone: "righteous",
            reply: `“Before she’s had her wine, or after?” asks Auntie Qiu. “After.” “You’re a sensible man.” She mops the landing round your boots.\n\nOn the way up she stops, one hand on the rail. “You’ll go gently, sir? Only I’ve seen the two of them of a morning. He writes out his move with a little message, and she reads it to the priestesses in his voice. She does it ever so well.” She thinks. “She’s got them all in a box.”`,
          },
          {
            label: "“Nobody. Shift them back again.”",
            tone: "neutral",
            reply: `Auntie Qiu gives you a look you have not had since you were very small. Then she takes the two stones between finger and thumb and puts them wrong again, with some care, exactly as the cheats had left them.\n\n“I could keep it going another winter,” she says. “Put a bit in here. Take a bit off there. They’d not notice, they never look at the edges.” She picks up the bucket. “He will, though. In the end. That one always counts.”`,
          },
        ],
      },
      {
        title: "Without a Lamp",
        pages: [
          {
            by: 1,
            say: [
              `Chi Lian finds it in the morning, and sends for him by the short method, which is screaming. When you reach the landing they are standing on either side of the board like people at a bedside. “That’s not my hand,” says Xie Wuyou. “Nor mine.”\n\n“It is the right move.” “I know it’s the right move, I can count.” She has not touched her wine. The fan hangs from his wrist, half open. Neither has asked who did it, and it dawns on you that neither of them is angry.`,
              `You tell them after her second cup. Xie Wuyou puts down his chopsticks and is out of the door before you have finished the sentence. When you and Chi Lian reach the landing he is bent over the board, lips moving, counting the points as a clerk counts a dead man’s silver.\n\n“Half a point,” he says. “Since the autumn. I must have known. I have been counting round it.” Chi Lian says that she knew as well. She says it to the steam. Nobody has brought up the cheating at all.`,
              `It lasts one day. In the evening Xie Wuyou stands over the board with his stone in his hand and does not put it down. “My lord,” he says, “somebody has been very kind to us both, and it was not you, for you leave crumbs.”\n\nChi Lian, on the step above, says nothing whatever. “It is finished, is it not?” He sets the stone back in its bowl. “I have known for some weeks that I was taking care not to count.” “So have I,” says Chi Lian crossly. “I thought you were just being stupid.”`,
            ],
          },
          `So you ask what the game was for, and for once nobody is quick. “I came down this stair my first winter in the Gorge,” Xie Wuyou says. “The anniversary of the fire. I had not brought a lamp, my lord. I did not expect to want one coming up.”\n\n“He was in my way,” says Chi Lian. “The lady was seated just here, with a board. There was still flour on it. She said that I might go past when I had beaten her. One stone a day, as she was busy.” “I was fifteen when I let somebody walk by me,” Chi Lian tells her cup. “I’d had three hundred years to think of something better to say than nothing.”`,
        ],
        ask: `She turns her cup upside down on the ledge. “The loser had to say one true thing. There, I’ve paid. So what do two people do, boy, when it’s over?”`,
        answers: [
          {
            label: "Let Auntie Qiu play the winner",
            tone: "neutral",
            reply: `It takes Auntie Qiu thirty-eight moves to destroy the former Grand Secretary of the Empire, and she stops twice to see to the lamps. She does Chi Lian in thirty-one. “You both play as if somebody’s watching,” she explains kindly, and goes to empty her bucket.\n\nThere is a silence. “I want her head,” says Chi Lian. “I want her left corner,” says Xie Wuyou, pulling the board towards him. “If you were to press her here, my lady, while I...” By midnight they have covered the wall in diagrams.`,
            warms: "xiewuyou",
          },
          {
            label: "“Clear the board. Black begins.”",
            tone: "righteous",
            warms: "chilian",
            reply: `Xie Wuyou gathers the white stones and Chi Lian the black, and it takes a while, for they keep stopping. “This was the week of the floods.” “That was when Hong had the mumps.” When the wood is bare it is two shades paler than the frame.\n\nShe takes a black stone, holds it over the middle, and changes her mind. “Tomorrow,” she says. “One a day. I’m busy.” He bows a good deal lower than etiquette asks, and climbs the stair ahead of you, humming, with a lamp.`,
          },
          {
            label: "Tip the board into the spring",
            tone: "demon",
            warms: "chilian",
            reply: `You put your boot to the ledge. The board goes over, turning, and three hundred stones go after it with a noise like applause. “That was my grandmother’s ledge!” cries Chi Lian, and then she begins to laugh, holding on to the rail. “Then there is no result,” says Xie Wuyou slowly. “It cannot be scored until somebody dives for it.”\n\nHe shuts his eyes. “I had the position by heart, naturally. It was my move, I think. Lower edge, my lady. Fourth line.” “Liar,” she says happily. “It was mine.”`,
          },
        ],
      },
    ],
    ends: [
      "The eight-year game at the Deepest Spring was won by the stair-sweeper, Auntie Qiu, who beat the Demoness and the strategist in one evening. The Sovereign sat by as the two of them went into alliance against her.",
      "The eight-year game at the Deepest Spring ended by half a point, with a true word for the stake. The Sovereign had the board cleared, and the next morning Black put down one stone.",
      "The Sovereign kicked an eight-year game into the Deepest Spring so that it could never be scored. The players went on with it from memory, by letter, each accusing the other of remembering it wrong.",
    ],
    later: [
      {
        who: "chilian",
        talk: {
          id: "chilian_rt_crimson_game",
          line: `Eight years, boy, and nobody told me that I’d been playing a sweeper. I’ve given Auntie Qiu a chair for that landing. She’s put her bucket on it. She says that her knee’s better standing.`,
          replies: [
            { say: "You never told him why?", back: `Told him what? That I went to the kitchens in the middle of the night for a board, in one slipper? He knows. He’s always known. We’re both very rude about it.`, later: `That fan man sent me walnut cakes, boy. No message. I read it out to the priestesses anyway. I did the pause.` },
            { say: "Do you even like weiqi?", back: `I loathe it. All that sitting. *She studies her nails.* Nobody but you has ever asked, and if you tell him I’ll have you steamed.` },
          ],
        },
      },
      {
        who: "xiewuyou",
        talk: {
          id: "xiewuyou_rt_crimson_game",
          line: `I still think of that landing, my lord. I went down to the spring one winter without a lamp. The lady Chi has never mentioned it, before or since. She merely sends me oil every new year. A very large jar.`,
          replies: [
            { say: "What do you send her?", back: `Moves, my lord. And cakes. One does not thank the lady Chi; she takes it as a declaration of war. One simply goes on turning up.`, later: `The oil has come early this year, my lord. Two jars. I must have sounded tired in my last letter. I am keeping one lit on the stairs.` },
            { say: "You cheated to help her", back: `Shamefully. She had left her corner open, and if I had taken it, that would have been that. I have never been so frightened of winning anything.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Han Feng, Yao Ling */
  {
    id: "rt_sapling",
    title: "The Old Soldier and the Sapling",
    place: { art: "spots/pine_grove", name: "The South Slope, Behind the Gate" },
    cast: ["hanfeng", "yaoling"],
    hook: "Han Feng has planted an orchard, and one tree is sulking",
    parts: [
      {
        title: "Roll Call",
        pages: [
          `Nobody was supposed to know about the orchard. Han Feng told the pups he was digging latrines, which kept them away for a month. You find it by accident on an evening walk: a slope behind the gate with a good well at the top, and rows of saplings staked as straight as a parade. Each has a wooden tag.\n\nHan Feng is going down the line with a bucket and a ladle, talking. “Morning, Fat Lu. Pear, you are, so you can stop pinching other folk’s.” A ladle of water. “Old Seven. Stand up straight, son.” He sees you, and goes red to the ears, and carries on, because you don’t stop in the middle of a rank.`,
          `Yao Ling is sitting in the grass at the far end with her shoes off, glowering at a stick. It is the last tree in the last row, and it hasn’t a leaf on it. “I’ve tried everything, Sunlight! Dew, bone meal, a bit of a song. It isn’t sick. It isn’t even unhappy.”\n\nShe pokes the soil. “It just won’t start. It’s like someone sitting on the edge of the bed with one sock on.” Han Feng looks at the tree and away from it. “That’s Dao, the drummer,” he says. “Never could get up of a morning.” Yao Ling tilts her head. Behind her, three rows off, a young plum rustles.`,
        ],
        ask: `“That one’s Dao,” Yao Ling whispers in your ear, pointing at the plum. “It just told me so. Why’d he fib about a tree, Sunlight?”`,
        answers: [
          {
            label: "Help him water. Ask about the others",
            tone: "righteous",
            warms: "hanfeng",
            reply: `You take the second ladle. He grunts, moves over, and by the fourth tree he has begun to tell you things. Fat Lu married twice, by mistake, on the same day. Old Seven was the youngest of them; nobody remembers how he came by the name.\n\nThe stories get longer towards the middle, and he does the voices. When you reach the end of the last row he puts down the bucket, says his knee’s gone, and turns for home. The leafless one gets no water and no story.`,
          },
          {
            label: "Count the trees out loud",
            tone: "neutral",
            reply: `You count them from the well down, idly, a man admiring somebody’s turnips. Han Feng’s ladle stops at nineteen. It stays stopped. “Thirty-two,” you say. “That’s a good orchard.” “Aye,” says Han Feng.\n\nYou have heard him drink to those men many times, and you know how many cups he pours. So does he. He empties the bucket over his own boots, says something about supper, and goes off up the hill with a very upright back.`,
          },
          {
            label: "Pull the tag and read it",
            tone: "demon",
            warms: "yaoling",
            reply: `You bend down and turn the tag over. It’s blank. No, not blank: something has been cut there and then planed off again, more than once, so that the wood is worn as thin as a biscuit. “Leave that, kid,” says Han Feng.\n\nHe doesn’t raise his voice. He takes it out of your fingers and pushes it back into the ground with his thumb, name side to the stake. “It’s a tree. Leave it be.” Yao Ling watches him all the way up the slope. She has stopped humming.`,
          },
        ],
      },
      {
        title: "The Last in the Rank",
        pages: [
          {
            by: 0,
            say: [
              `He tells you more the next evening, and the next. You learn who snored and who cheated at boots. Yao Ling lies on her stomach in the grass and laughs until her hair drops petals, and the trees do something she says she has never seen: they come on like beans.\n\nFat Lu puts out a flower, in the wrong month. “It’s the talking,” she tells Han Feng. “They like hearing who they are!” Then she looks along to the end of the rank. “You haven’t told that one anything.” “No,” he says. “It knows.”`,
              `He doesn’t come the next evening. Yao Ling waters for him, and you carry the bucket. “There are thirty-one in his song,” she says. “I’ve heard it through the barracks wall. I’m a good counter, Sunlight, I do it in leaves.” She kneels by the last tree and lays her ear to the ground.\n\nWhen she sits up, all her bounce has gone. “It says it can hear him walking about.” A pause. “It says how can it start, when he keeps walking about?” Then Han Feng’s boots stop on the path behind you. He has heard every word of it.`,
              `He is there before you the next evening, sitting on the wet ground by the last tree with the scraped tag in his hand and a knife across his knee. “Couldn’t get it to take the letters,” he says. “Cut it four times. Looked daft each time.” Yao Ling sits straight down beside him in the mud.\n\nShe puts one palm to the soil. Her eyes go wide, then very old. “Oh,” she says. “It isn’t sulking. It’s confused! You told it a name, and it keeps feeling him go by, up and down with a bucket.”`,
            ],
          },
          `So it comes out, a piece at a time, with a good deal of nose-rubbing. Thirty-one trees for thirty-one men. And then he had one stick left over in the bundle, and he’d thought, well. The captain ought to be there.\n\nThe captain should’ve been there the first time. “I’m not being gloomy, kid,” he says. “I’m alive, I had ribs for dinner. It just didn’t look right, the rank a man short at the end. They’d have been wondering where I’d got to.” The well-rope creaks. Yao Ling has taken hold of one enormous thumb and isn’t letting go of it.`,
        ],
        ask: `“You can’t plant a person who’s still using himself!” she says. “It’s bad for the tree. Tell him, Sunlight.”`,
        answers: [
          {
            label: "“It’s holding your place. That’s all.”",
            tone: "neutral",
            reply: `Han Feng looks at the stick with new respect. “Holding my place. Like a hat on a stool.” “Like a hat on a stool,” you agree. He thinks this through as far as it goes. “And if I’m a long while about it?”\n\n“Then it’s a very patient hat.” He snorts, against his will, and it turns into a cough. Yao Ling wants to know whether trees can wear hats, and if so why nobody has told her in three hundred years.`,
            warms: "hanfeng",
          },
          {
            label: "“Dig it up, Captain. That’s an order.”",
            tone: "demon",
            reply: `He gets half-way to his feet from sheer habit. “On what grounds?” “Desertion. You’ve a barracks full of recruits, and you’ve posted yourself to a hillside.” His mouth opens and shuts. You hand him the spade.\n\nIt’s a long time since anyone gave Han Feng an order that he couldn’t find the hole in, and you can see him looking. “Bloody officers,” he says at last, thickly, and takes hold of the handle.`,
          },
          {
            label: "Ask what they’d say to him",
            tone: "righteous",
            warms: "yaoling",
            reply: `“Say?” He scratches his jaw, and looks along the row as though they might be asked. “Fat Lu’d say, is that all you brought, a stick? Old Seven wouldn’t say a word. He’d just get up and shift over.”\n\nHe is quiet. “Dao would play me the late call. He did that when a man came in after the gate was shut. Dreadful row. Everyone’d wake up and cheer.” Yao Ling cups her ear towards the plum. “It’s cheering,” she reports. She may well be telling the truth.`,
          },
        ],
      },
      {
        title: "Good Drainage",
        pages: [
          {
            by: 1,
            say: [
              `The next morning there is a hat on the stake. It’s the terrible felt one he wears for fishing. Nothing happens for two days. On the third Yao Ling comes for you at a run, barefoot, shouting something about elbows; what she means is buds.\n\nThere are two, no bigger than rice grains. “It didn’t want to be a grave,” she says. “It doesn’t mind being a chair!” Han Feng has got down on his knees to look at them. He puts out one finger, thinks better of it, and only breathes.`,
              `He digs it out himself, going wide so as not to cut the roots, and Yao Ling lifts it in her arms like somebody else’s baby. In daylight it’s a sorry thing, all wrist.\n\nThen she crows aloud: under the black skin of the root, where the spade has nicked it, it is as green as a frog. “It’s been ready for weeks! It’s only been too polite to go first.” Han Feng leans on the spade, and looks at the hole, and it strikes you that he looks lighter by about the weight of a man.`,
              `He tells it to the tree in the end, that same night. You and Yao Ling have the decency to go as far as the well. You catch only bits of it: the pass, the reeds, a joke of Old Seven’s, and then a long part with nothing in it at all.\n\nIn the morning there’s a leaf. It’s small and crumpled, and Yao Ling goes round and round it with her hands behind her back like an elder at an exhibition. “That’s a very good leaf,” she says. “That’s a leaf with something to say for itself.”`,
            ],
          },
          `So now there is a live tree at the end of the rank, and nobody knows what it is for. It ought to have a tag. Han Feng has cut a new one and turns it over and over in his fingers, with nothing on it.\n\nDown at the barracks the supper pan is being beaten, and some forty young voices are arguing over who had the big spoon last. He listens to them the way he listens for rain. “Thirty-one down here,” he says. “And that lot up there, eating like horses. I never know which way to face, kid.”`,
        ],
        ask: `He holds out the blank tag. “Go on, then, Commander. Who’s it for?”`,
        answers: [
          {
            label: "“For whoever comes home.”",
            tone: "righteous",
            warms: "hanfeng",
            reply: `You move it to the head of the slope, where the path comes up from the gate, and he cuts the words himself, large and crooked. WHO’S BACK. The first patrol in that night finds a lamp hung on it and an old man underneath with a ladle of soup.\n\nHe has them each touch the bark on the way by. By the end of the month there is a shiny place. “Good for the tree,” says Yao Ling. “It likes to be told.”`,
          },
          {
            label: "Give the tag to Yao Ling",
            tone: "neutral",
            warms: "yaoling",
            reply: `“You’ll be along in the end, old man,” you say. “She’ll be here.” Yao Ling takes the tag in both hands, quite serious. “I’ll keep it. I’ve a garden for that. I’ll cut your name on it when it’s time, and not before, and I’ll tell them all about you.”\n\nShe counts on her leaves. “Fifty years? I’d like sixty.” Han Feng has to look at the well for a while. “Don’t put that I snored,” he says. “I’ll put that you snored beautifully,” says Yao Ling.`,
          },
          {
            label: "“For firewood, if you slack.”",
            tone: "demon",
            reply: `Han Feng stares at you. Then the laugh gets out, the big one, and birds leave three separate trees. “You heartless beggar,” he says happily. He cuts it on the tag, word for word.\n\nThe pups find the orchard at last because of the noise, and there is no getting rid of them after that: they want to know who Fat Lu was. So he tells them, tree by tree, with a boy on either side of him holding up the lantern, and it’s midnight before they get to Dao.`,
          },
        ],
      },
    ],
    ends: [
      "Han Feng’s orchard of thirty-one trees gained one more at the head of the path, for whoever came home. The Sovereign’s patrols took to touching its bark as they passed.",
      "Han Feng gave up the tree that he had planted for himself. Yao Ling put the blank tag away in her garden at the Sovereign’s word, to be cut in sixty years, if he insisted.",
      "The Sovereign threatened a tree with the axe, and the recruits, drawn by the laughter, found Han Feng’s orchard. They knew all thirty-one names by the end of the week.",
    ],
    later: [
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_rt_sapling",
          line: `Fat Lu’s got a pear on him, kid. One. Hard as a boot. I ate it standing to attention. That leaf-girl says next year they’ll be sweet, and I caught myself thinking, next year, then.`,
          replies: [
            { say: "And the last tree?", back: `Growing. Up to my belt. Leans a bit to the left, same as my knee. *He knocks on the table for luck.* I say good morning to it. Feels a fool’s trick, wishing yourself good morning. Does you good, mind.`, later: `It’s past my belt now, that last tree. I told it to slow down. It’s got no discipline. Can’t think where it gets it.` },
            { say: "Was the pear any good?", back: `Terrible! He’d have been so proud. He once ate a candle for a bet and said it wanted salt.` },
          ],
        },
      },
      {
        who: "yaoling",
        talk: {
          id: "yaoling_rt_sapling",
          line: `I go down to Han Feng’s orchard on wet days, Sunlight. They talk all at once! Fat Lu’s dreadfully rude. They ask me whether he’s eating. I say yes, ribs mostly, and they all rustle.`,
          replies: [
            { say: "Do you tell him what they say?", back: `Only the nice bits! Well, and one rude bit. He laughed so much that he had to hold on to Old Seven. They hold him up very well, those trees. I think they’ve practised.`, later: `Han Feng brought me a stool, for the orchard! He made it himself. It’s got three legs, and they’re all different. I love it, and it hates me.` },
            { say: "You were gentle with him", back: `Was I? I only sat in the mud. *She turns a leaf over in her fingers.* I know about gardens for people. I thought no one else had one.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Bai Zhan, Ying Xue, Qin Shuang */
  {
    id: "rt_north_road",
    title: "The North Road Race",
    place: { art: "realmplaces/frostveil_domain_pass", name: "The Foot of the Nameless Pass" },
    cast: ["baizhan", "yingxue", "qinshuang"],
    hook: "Three ways over the mountain, and three terrible losers",
    parts: [
      {
        title: "The Winner Names It",
        pages: [
          `There are nine chimneys in the village on the far side of the pass, and from the inn at the foot of it, on a clear morning, you can count the smokes. This morning there is one. The snow came down four days ago and shut the road. “Could be nothing,” says the innkeeper, who has packed a sledge with blankets.\n\nBai Zhan has already walked round his wagons twice. “Road,” he says. “Slow. But what goes up it gets there.” Ying Xue sniffs the wind. “Ridge. Half the time. One man’s load.” Qin Shuang is hopping on the spot. “The RIVER! It’s frozen solid! I could be there before you’ve found your gloves!”`,
          `It would have been settled sensibly, but then the innkeeper mentions that the pass has never had a name. “People just say ‘up there’.” You see three pairs of eyes meet over the soup. “First one in names it,” says Qin Shuang. “Childish,” says Ying Xue, tightening a strap. “Aye,” says Bai Zhan, and moves his bowl aside, and spits in his palm, and the three of them shake on it.\n\nThen there is a certain amount of undignified hurry. By the time you’ve pulled on your boots there are blankets on the wagons, a rope over a fur shoulder, and somebody outside shouting at a horse to be braver.`,
        ],
        ask: `They have all stopped in the yard, and all three are looking at you. “Well?” says Qin Shuang. “Who’re you riding with?”`,
        answers: [
          {
            label: "Throw yourself on the river sledge",
            tone: "demon",
            warms: "qinshuang",
            reply: `“HA!” says Qin Shuang, and something hits you in the chest; it’s the reins. The sledge is a barn door on two scythe blades. She runs it down the bank, shoving, and leaps on behind you with both arms round your ribs, purely for balance.\n\n“Lean when I say! I haven’t worked out the corners!” The last thing you hear from the yard is the innkeeper asking whether anyone had wanted that door. After that there’s only wind, and black ice going by underneath you like a night sky.`,
          },
          {
            label: "“The wagons. We’ll need all of it.”",
            tone: "righteous",
            warms: "baizhan",
            reply: `Bai Zhan nods, and makes room on the box, and puts a hot stone wrapped in sacking under your feet without comment. “They’ll beat us by half a day,” he says. He doesn’t sound troubled. From a mile off you can still hear Qin Shuang, telling the river what she thinks of it.\n\nHe clicks his tongue to the grey mare. “Twelve bolts of blanket,” he begins to sing, low, to nobody, “nine sacks of coal...” and the horses put their heads down and walk into the white.`,
          },
          {
            label: "Follow Ying Xue. Walk where she walks",
            tone: "neutral",
            warms: "yingxue",
            reply: `Ying Xue looks at your boots, and then at the ridge, which from here is a line drawn by somebody in a bad mood. “Step where I step. Don’t talk where it’s quiet.” She hands you a strip of jerky from inside her collar, warm.\n\nThat appears to be the whole of the briefing. An hour up she stops, cocks her head, and lets you look: a very small wagon on the road, a very small noise on the river. “Loud,” she says fondly, and climbs on.`,
          },
        ],
      },
      {
        title: "Small Boots",
        pages: [
          {
            by: 0,
            say: [
              `You are winning. The river bends, and there’s the village above you, four hundred paces off, one smoke. Qin Shuang whoops, and then the whoop goes out of her. Someone has crossed the ice here: a line of small boots, going the wrong way, away from the houses, with snow already filling them.\n\nThe heel has a patch on it. She looks at the village. She has never won a race in her life without something slipping. “Argh,” says Qin Shuang, softly for her, and drags the sledge round by its nose. “Hold ON.”`,
              `On the last bend but one, Bai Zhan stops the wagons. He gets down, slow on his bad knee, and holds the lantern to the bank. Small boots. Somebody has slid down from the houses, fallen, got up, and gone on, over the lip, away from the road.\n\nThe village is there above you. You can see a door. “Half a day old,” says Bai Zhan. He looks up at the winning of it for about as long as it takes to breathe in. Then he throws the brake, puts a coil of rope on his shoulder, and steps off the road.`,
              `You are ahead of them both, and the village is under your feet, near enough to hit with a stone, when Ying Xue goes down on one knee. She lays two fingers in a hollow in the snow. “Child. Ten, eleven. Patched heel. Something with him. Goat.”\n\nShe breathes in. “Went out yesterday, to fetch help. Limping since that rock.” She doesn’t so much as glance at the chimneys. When she stands up her face is perfectly blank. “Never lost a race,” she says. “Bother.” And she turns down the wrong side of the mountain.`,
            ],
          },
          `The tracks end at a shepherd’s hut the size of a cupboard, and all three of them reach it at the same moment, from three directions, having each turned back alone. They stand there steaming, and nobody says anything about it. Inside is a boy named Pin, eleven years old, with a bad ankle and a goat across his feet. “You took ages,” he says.\n\nThe village isn’t hungry. The slide took the woodstore. They have burned the fences, then the beds, and pulled in together under one roof, sixty-three people, and when he left them they were starting on the doors. Behind you the wind gets up. It will be dark in an hour.`,
        ],
        ask: `“They’ll be out of doors by midnight,” says Pin. Bai Zhan looks at the sky, Ying Xue at the ridge and Qin Shuang at you. “Say something!” she says.`,
        answers: [
          {
            label: "“Three loads, three ways. Go.”",
            tone: "neutral",
            reply: `You make the shares quickly: coal in the wagons, oil on the ridge, blankets on the ice. If one road closes there are two. “So it’s still a race,” says Qin Shuang slowly. “If that helps.” “It HELPS.” Ying Xue ties the oil jars so that they won’t knock.\n\nBai Zhan sets the boy on the box beside him, and the goat gets in unasked. This time nobody shakes on it. They look at one another, once, and it’s the look of people settling whose turn it is to carry which end.`,
            warms: "yingxue",
          },
          {
            label: "“Together, by the road. Rope up.”",
            tone: "righteous",
            warms: "baizhan",
            reply: `Nobody argues, which tells you what the sky looks like. Ying Xue goes in front with a pole, sounding the drifts. Qin Shuang takes the wheel that’s always sticking, and lifts it, and swears, and lifts it again.\n\nBai Zhan walks at the grey mare’s head with his spear for a staff. You have the last place on the rope and the boy on your back. He weighs nothing. He tells you all about the goat, whose name is Magistrate, on account of the beard.`,
          },
          {
            label: "Burn the wagons. All of them",
            tone: "demon",
            warms: "qinshuang",
            reply: `“They’ve sixty-three people and a sledge can be there in a quarter of an hour,” you say. “How much dry oak is there in a wagon?” Bai Zhan looks at his three wagons. He built the second one.\n\nHe takes the axe from under the box, turns it round, and holds it out to you handle first. “Start with the tailboard,” he says. “It’s never fitted.” Qin Shuang’s sabre goes through an axle with a crack like a feast day, and Ying Xue is already lashing planks.`,
          },
        ],
      },
      {
        title: "Who Won",
        pages: [
          {
            by: 1,
            say: [
              `The ridge comes in first, then the river, and the wagons last by a quarter of an hour, and not one of them stops to say so. Oil, blankets, coal: it goes in through the last door in the village, which has been taken off its hinges twice that day and put back.\n\nSomeone’s grandmother is sitting on the axe, so that nobody can use it. By midnight the big hearth is roaring. Qin Shuang is asleep standing up. Ying Xue has eleven children under one cloak and is pretending that she hasn’t noticed.`,
              `It takes until past midnight. Twice the road isn’t there, and Ying Xue finds it with the pole. Once the mare goes down, and Bai Zhan talks to her until she gets up. Then a dog barks, and a square of yellow light opens in the dark, and it’s the last door in the village: they had their hands on the hinges.\n\nSixty-three people have been singing to stay awake, and they don’t stop when you come in. They only move along the benches, still singing, and make a space exactly five people wide.`,
              `The first sledge-load goes in through the last door in the village while the axe is still raised over it. Good oak, well seasoned, with ZHAO & CO. painted on one side. It takes the river four runs.\n\nThen there are no more wagons, only three sets of harness hanging on a fence that isn’t there. Bai Zhan stands with his back to the fire he used to drive. “Burns well,” he says. A small girl brings him soup, and he thanks her as if she had handed him the reins of something.`,
            ],
          },
          `In the morning there’s sun, and nine sorts of argument. “You were there first,” Qin Shuang tells Ying Xue hotly, “you’d have won if you hadn’t turned round!” “So would you.” “I didn’t win! I had it, and I didn’t win, and nothing SLIPPED!” She seems astounded by it. Bai Zhan says he reckons he lost, fair and square.\n\nThe other two will not hear of it. They have all three lost, on purpose, and each is ready to fight anyone who says otherwise. Pin has been following this from the hearth, with his foot up. “But I came over it on Tuesday,” he says. “The other way. Before any of you.”`,
        ],
        ask: `There is a silence. “He’s right, you know,” says Bai Zhan. All three of them turn to you. “Captain. Who won?”`,
        answers: [
          {
            label: "“Pin did. He names it.”",
            tone: "righteous",
            warms: "baizhan",
            reply: `Pin thinks about it with his whole face. You can see the great names of history going by. Then he puts his arm round the goat. So it is written on every map from the Metropolis to the ice, in the clerks’ best hand: Magistrate’s Pass.\n\nBai Zhan drives in the signpost. Ying Xue scratches a goat on it, for those who can’t read, and Qin Shuang holds the post straight, and tells every traveller who comes by that she came joint second. “Out of FOUR!”`,
          },
          {
            label: "“Whoever owns this road loses.”",
            tone: "demon",
            reply: `It turns out that somebody does. A Lord Mei has taken a toll on that pass for thirty years for the clearing of the snow, and has never bought a shovel. The four of you call on him that same week, with your boots still wet.\n\nYou are perfectly polite. Qin Shuang isn’t. By sunset the toll belongs to the village, and Lord Mei has been lent a shovel by Bai Zhan, who shows him how to hold it. “From the knees,” he says. “Long road. You’ll get the way of it.”`,
            warms: "qinshuang",
          },
          {
            label: "“Nobody. Run it again next year.”",
            tone: "neutral",
            warms: "yingxue",
            reply: `“With loads,” you say. “Dry wood. First frost, before the snow.” Three faces light up like windows. By spring there are rules, most of them Qin Shuang’s, in capitals.\n\nBy autumn forty people have entered, two of them on stilts, and every shed in the village is stacked to the eaves by the losers. Ying Xue goes up the ridge a day early to look at the snow. “Just looking,” she says. “Not practising. Tell the loud one I’m not practising.”`,
          },
        ],
      },
    ],
    ends: [
      "Three of the court turned back from a race to look for a lost boy, and the pass was judged to be his. By the Sovereign’s ruling it was named for a goat.",
      "After a village burned its doors to live through a snowfall, the Sovereign called on the lord who had taken the pass’s toll. The village kept the toll, and the lord kept the shovel.",
      "The race over the nameless pass had three losers and no winner. The Sovereign ordered it run every autumn with firewood, and the village beyond was never cold again.",
    ],
    later: [
      {
        who: "baizhan",
        talk: {
          id: "baizhan_rt_north_road",
          line: `Went over that pass again, Captain. Nine smokes. Counted twice. *Nod.* Went round by the hut. The boy’s walking straight. The goat ate my hat. Good trip.`,
          replies: [
            { say: "You’d have won, you know", back: `No. I’d have been first. *He turns it over, unhurried.* Ke would’ve turned round too. Quicker than me. He’d have been there before I’d got the brake on.`, later: `Pin’s sent me a hat, Captain. Knitted. Goat’s eaten one ear off it. I’m wearing it.` },
            { say: "How’s your knee?", back: `Knows when it’ll snow. Two days ahead. I send word up, and they get the wood in. First time it’s been any use.` },
          ],
        },
      },
      {
        who: "yingxue",
        talk: {
          id: "yingxue_rt_north_road",
          line: `That boy. Sat in a hut a night and a day with a bad foot, and knew someone would come. Didn’t hope it. Knew. *A sniff.* Never met anything like it, Big Cat. Keep thinking about it.`,
          replies: [
            { say: "He was right", back: `He was. I turned round before I’d thought. Once I’d have marked the place and gone on. Wolves do. *She shrugs, stiff.* Don’t tell the loud one. She’ll hug me.`, later: `Loud one found out. She hugged me. In front of a horse.` },
            { say: "You’d have come for me", back: `You? I’d have been there before you’d sat down. I know what your boots do when you’re tired. ...Eat your jerky.` },
          ],
        },
      },
      {
        who: "qinshuang",
        talk: {
          id: "qinshuang_rt_north_road",
          line: `I’ve put that race in the notebook! In the BACK! “Lost. Nothing slipped. Turned round myself.” I’ve read it about forty times! Do you know nobody’s ever let me lose on PURPOSE before?`,
          replies: [
            { say: "How did it feel?", back: `Like hitting something and it’s the right thing! And my hands were freezing, and I’d lost, and I was so HAPPY! Is that normal? Don’t tell me! I’m having it anyway!`, later: `I lost at skewers yesterday. By choice! I gave the last one to a guard! He looked terrified!` },
            { say: "I’ve seen your sledge steering", back: `That bend was FINE! We only went through ONE hedge! It was mostly a hedge already!` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Feng Zhi, Ye Wan’er, Gu Qingcheng */
  {
    id: "rt_treaty",
    title: "Three Women and a Treaty",
    place: { art: "realmplaces/jade_merchant_city_harbour_courts", name: "The Harbour Courts, by Lamplight" },
    cast: ["fengzhi", "waner", "qingcheng"],
    hook: "The clause has been won. Three times. In secret",
    parts: [
      {
        title: "Three Knocks",
        pages: [
          `The Marquis of Reedmouth is fat, sleepy and sixty, and owns the Three Sluices, through which every grain boat to the mountain must pass. Tomorrow he signs a treaty with you. It lacks one clause: free passage. He has refused it for eleven days, between naps.\n\nAt nine there’s a knock at your door, and Princess Feng Zhi lays a paper on your desk. “Clause nine. Signed. We bought his debts at supper.” The jade seal taps her lips. “You will act surprised tomorrow, when he concedes to Us. The other two have worked so hard, and We should not like them to feel it.”`,
          `At ten it is Ye Wan’er, by the window. “Clause nine, my saint~ He writes verse. I wept at it. For an hour! He’d have signed the curtains.” She tucks the paper in your sleeve. “Not a word to the ladies. They’d be crushed.”\n\nAt eleven Gu Qingcheng comes in by a door you hadn’t known was there. “Clause nine, my lord. There is a letter that he would rather his wife did not read. I have been merciful.” She squares the page upon the blotter. “I should let the others believe they contributed.” When she has gone you lay the three side by side. Same clause, same signature, same careful, sleepy hand.`,
        ],
        ask: `By midnight you have three treaties, three secrets and one breakfast to get through. What do you do with them?`,
        answers: [
          {
            label: "Tell each that she was the only one",
            tone: "neutral",
            warms: "waner",
            reply: `You send three notes before you sleep. They’re quite truthful: “Nobody could have done it as you did.” Three lamps go out in three wings of the harbour courts, one after another, with an air of satisfaction.\n\nAt breakfast there has never been such courtesy. Feng Zhi passes the plums. Wan’er admires a hairpin. Qingcheng says that she thought the Marquis looked quite unmovable yesterday, and they all agree, with pity for one another, that he did.`,
          },
          {
            label: "Lay all three out at breakfast",
            tone: "demon",
            warms: "qingcheng",
            reply: `You put them down between the plums and the porridge. Nobody screams. It’s much worse than that. “His debts,” says Qingcheng, reading. “How thorough.” “A letter,” says Feng Zhi. “How economical.”\n\n“You made him cry?” they both say to Wan’er, who has her sleeve stuffed in her mouth and is shaking with joy. “All three of us,” she manages, “in one night, that poor fat man~” And then, one after another, they stop smiling, and pick the papers up again.`,
          },
          {
            label: "Read what it is he signed",
            tone: "righteous",
            warms: "fengzhi",
            reply: `You trim the lamp and read clause nine as if you had never seen it, all the way to the full stop. There’s a second sentence. There is in all three.\n\nIt’s the kind of sentence that the eye steps over, as it steps over a sleeping dog: the party enjoying free passage “shall have the ordinary care of the works”. You look at it for a good while. Then you go to wake three people, each of whom has told you she isn’t to be disturbed.`,
          },
        ],
      },
      {
        title: "The Second Sentence",
        pages: [
          {
            by: 0,
            say: [
              `The courtesy lasts until the tea. “As I was the one to win it,” says Feng Zhi, graciously, to console Wan’er, “you may announce it.” “As you were the one to what~?” There’s a short, bright pause. Three hands go to three sleeves. Three copies of clause nine lie down among the cups.\n\nNobody looks at you, which is how you know that they will later. “He signed Ours at nine.” “I had him at seven.” “I had him,” says Qingcheng, very quietly, “before the soup.” Then she frowns, and reads the thing once more, to the end.`,
              `“I had him before the soup,” says Qingcheng. “We had him after the fish.” “He was mine by the dumplings~” They look at one another.\n\nThree of the finest minds in the Nine Provinces have robbed the same sleeping man in the course of a single dinner, and he held out his wrists for every one of them. “Nobody,” says Feng Zhi slowly, “is that easy to rob.” Wan’er has stopped laughing. She smooths out her copy on the tablecloth and puts one gold nail on the second sentence.`,
              `They come in robes and slippers, each surprised to see the others, and you read the second sentence aloud. Feng Zhi has it first; she builds harbours. “The ordinary care of the works. The sluices.”\n\n“He was in such a hurry to give in,” says Qingcheng. “I put it down to guilt.” Wan’er has sunk onto your footstool. “He let me see him cry. Darling, I thought it was my scene.” Her voice is hollow with respect. “I’ve been upstaged. By a marquis. In his socks.”`,
            ],
          },
          `By noon the four of you are standing in the mud below Reedmouth, looking up. The Three Sluices are two hundred years old. The middle gate has a crack that you could post a cat through, stuffed with sacking and painted over, very neatly, to look like oak. “It’ll go with the spring flood,” says Feng Zhi.\n\nThe “We” has dropped off somewhere on the bank. “There are nine villages under it.” A lock-keeper touches his cap. The Marquis comes down here every night, he tells you, with a bucket of pitch. He does the painting himself. “He asked the capital for the money, my lady. Seventeen times. They sent him a medal.”`,
        ],
        ask: `“So he found three people who would steal it from him,” says Qingcheng. “We sign at sunset, my lord. What do we do with the man?”`,
        answers: [
          {
            label: "“We go and ask him to supper.”",
            tone: "righteous",
            warms: "fengzhi",
            reply: `You ask him yourself, at his own front door. He comes in a coat that’s been turned twice, and eats like a man who has been giving his dinners away. Nobody speaks of sluices. Feng Zhi asks about his verses.\n\nAround the third course he puts down his chopsticks and says, to the fish, “How long have you known?” “Since noon,” you say. He nods. He takes out a very large handkerchief. “It was a good crack,” says the Marquis of Reedmouth, muffled. “I was proud of the crack.”`,
          },
          {
            label: "“We let him win. Magnificently.”",
            tone: "neutral",
            warms: "waner",
            reply: `“Oh, my saint~” Wan’er has you by both sleeves. “We don’t know. We never found out. We’re dazzled by our own cleverness, and he fleeces us, in public, and goes home a legend.” “It is a great deal of money to be made fools of,” Feng Zhi observes.\n\nHer seal taps. “We should want it itemised.” Qingcheng is already sharpening a brush. “I have never in my life lost a negotiation on purpose,” she says. “Somebody will have to show me what to do with my face.”`,
          },
          {
            label: "“We rob him properly.”",
            tone: "demon",
            warms: "qingcheng",
            reply: `“He’s offering us three broken gates,” you say. “I want the lot. The river, the tolls, the harbour, and him.” Qingcheng’s eyes go half shut, like a cat’s before a stove. “A whole marquisate, with liabilities.”\n\n“He’d be ruined~” “He’s been ruined for ten years,” says Feng Zhi. “He has merely been too well brought up to mention it.” She has turned over clause nine and is drawing on the back of it: a sluice, with four gates, in iron. “It is decreed. Pass me that ink.”`,
          },
        ],
      },
      {
        title: "Clause Nine",
        pages: [
          {
            by: 1,
            say: [
              `So nobody is acting when you all sit down to sign, and it’s rather awkward. The clerks have set out the good inkstone. The Marquis has put on his medal.\n\nHe looks round the table, at a princess, an enchantress and a spymistress, each of whom had ruined him by bedtime. “I’m so sorry,” he says. “You were all quite brilliant. The poetry was the only real part.” “I know~” says Wan’er, and blows her nose. “The one about the heron. I’ve learned it.”`,
              `They are superb. Feng Zhi concedes the dredging with a tremor in her voice. Qingcheng is beaten down on timber, on iron, on labour, and at each blow lays one hand to her heart, a beat too late, like someone reading it off a card. Wan’er weeps.\n\nThe clerks stop writing to stare. And the Marquis of Reedmouth, wide awake at last, slowly begins to sit up straight. He asks for stone facings. He gets them. By sunset he has rolled three of the most dangerous women alive, and he’s ten years younger.`,
              `You put it to him in four sentences. The Marquis looks at the paper that takes away his river, his tolls, his harbour and his house. “All of it?” he says. “The gates too? You’d have to mend the gates?” “In iron,” says Feng Zhi. “By the spring.” He reads it again.\n\nHe asks whether there’s a catch. “You would be keeper of the works,” says Qingcheng, “at a salary. You’d have to live by the river and be shouted at by boatmen.” The Marquis has begun, very quietly, to cry, and this time Wan’er doesn’t take the credit.`,
            ],
          },
          `There remains the small matter of clause nine. It has been signed three times, on one evening, at three prices, and all of the copies are in order. The clerk of the harbour courts has gone pale. Only one can be sealed.\n\nHe looks for guidance to the ladies, and wishes at once that he hadn’t. “Ours was first,” says Feng Zhi. “Mine was prettiest~” says Wan’er. “Mine,” says Qingcheng, “is the only one he read.” They have stood in the mud together all day like sisters. It’s over. They’re sitting up as straight as three cats on a wall.`,
        ],
        ask: `The Marquis leans across to you behind his hand. “I’d sooner go back to the sluice,” he whispers. “Whose do you seal?”`,
        answers: [
          {
            label: "Seal all three, one on another",
            tone: "righteous",
            reply: `You stack the pages, warm the wax, and bring the great seal down once, so hard that it goes through to the third sheet. “Free passage,” you say. “Three times over. I’d like to see anyone get out of that.” The clerk says faintly that there’s no precedent. “There is now,” says Feng Zhi.\n\nThe gates are mended by the thaw, one apiece: the Princess’s is the strongest, Qingcheng’s has a hidden door in it, and Wan’er’s is painted all over with herons.`,
            warms: "fengzhi",
          },
          {
            label: "Burn them. “You owe me one treaty.”",
            tone: "demon",
            reply: `The three clauses go up in the lamp flame. “Eleven days,” you remark, “and you spent all of it hiding from each other. Write it again. One page. The three of you.” It takes them until dawn.\n\nThe Marquis falls asleep on the rug; there is shouting, some of it in cipher; somebody throws a plum. What they bring you is nine lines long, and the best thing of its kind in the Nine Provinces. In the archive at Jade Metropolis they still make the students copy it out.`,
            warms: "qingcheng",
          },
          {
            label: "“Let him pick. It’s his river.”",
            tone: "neutral",
            reply: `The Marquis turns white, then pink. No one has asked him for a decision that he wanted to make in ten years. He gets up, takes the three papers to the window, and reads each of them aloud, first sentence, second sentence, like verse.\n\nThen he folds all three into boats. They go down over the middle sluice one after the other, on the evening current, while three great ladies hang over the parapet, screaming at them. Wan’er’s wins. She has never been so happy. Feng Zhi demands an inquiry.`,
            warms: "waner",
          },
        ],
      },
    ],
    ends: [
      "The treaty of the Three Sluices was won three times in one night by three ladies who did not mention it to one another. The Sovereign sealed every copy with one blow, and the gates were mended by the thaw.",
      "The Sovereign burned three clever treaties and had their authors write one honest one between them. It came to nine lines, and the villages under the Three Sluices slept dry that spring.",
      "The Marquis of Reedmouth, having let himself be robbed three times to save his river, was allowed to choose his own clause. With the Sovereign looking on, he raced all three down the sluice as paper boats.",
    ],
    later: [
      {
        who: "fengzhi",
        talk: {
          id: "fengzhi_rt_treaty",
          line: `We have had the Marquis to dinner. He slept through the fish, and woke up owning the pudding. We have watched him do it twice now, Sovereign, and We still cannot see the trick of it.`,
          replies: [
            { say: "He outplayed all three of you", back: `He did. *The jade seal taps once.* I was taught that one must never be pitied. That man was pitied into three iron gates. I have had to rethink a good deal, and I did it in the bath.`, later: `I tried it, Sovereign. I yawned at an ambassador. He offered Us an island. It is quite horrifying, how well it works.` },
            { say: "You told no one you’d won", back: `I wished to spare them. So did they. We were three generous women in one corridor, and not one of us had the sense to knock.` },
          ],
        },
      },
      {
        who: "waner",
        talk: {
          id: "waner_rt_treaty",
          line: `I’ve engaged the Marquis for the winter season, my saint~ He’s to play a fool. He read the part and asked me, ever so sleepily, whether the fool knows. I had to sit down on the stage.`,
          replies: [
            { say: "What did you tell him?", back: `I said that was between the fool and the back row, darling. *Her fan has gone still.* Sixty years old, and he’d been playing to an empty house every night, with a bucket. I’d have died of it.`, later: `He stole the show, my saint. In his socks. I threw flowers. I hit him with one~` },
            { say: "He made you cry first", back: `The heron poem! It was good! That’s what I can’t forgive. I went in there with false tears, and the brute had real verses~` },
          ],
        },
      },
      {
        who: "qingcheng",
        talk: {
          id: "qingcheng_rt_treaty",
          line: `I sent the Marquis back his letter, my lord. The one his wife was not to see. It was a list of what he’d sold to pay for the pitch. Her pearls were at the top. She had given them to him herself.`,
          replies: [
            { say: "You’d never read it?", back: `I had read the first page. I saw “forgive me” and “pearls”, and supposed that I knew the rest. *She turns her cup.* One does get lazy about husbands. I’ve since bought the pearls back. It’s in the books as “tuition”.`, later: `The Marquise wore her pearls to the opening of the sluice, my lord. She winked at me. I’ve been trying to find out what she knows.` },
            { say: "You could have asked the others", back: `Share a source? With friends? *A small, rueful breath.* I did it last week, in fact. I knocked at a door and said what I was working on. I was quite faint.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Gu Wen, Ying Xue */
  {
    id: "rt_snow_patient",
    title: "The Patient in the Snow",
    place: { art: "realmplaces/frostveil_domain_lake", name: "The Shore of the Long Lake, in Frostveil" },
    cast: ["guwen", "yingxue"],
    hook: "Gu Wen’s patient is not ill, and not there",
    parts: [
      {
        title: "Nobody’s Hut",
        pages: [
          `Ying Xue stops so suddenly that Gu Wen walks into her pack. There are footprints in the snow along the lake shore, and she doesn’t like them. “Same man. Same boots. Every day for...” She crouches. “Years. He goes out forty paces, round that post, and home. Never one step off it.” Gu Wen bends down beside her.\n\nThere’s a rope strung from post to post at the height of a hand, worn as smooth as a banister. He looks along it to the hut at one end, and to a tall iron lamp at the other. “Hm,” he says. “He isn’t walking. He’s feeling his way.”`,
          `The door is opened by an old man in a keeper’s coat with the badge cut off. He looks very courteously at a spot beside your ear. “There’s nobody here,” he says. “My name is Gu Wen. I’m a physician.” “Then you’ll want somebody who’s ill, sir. There’s nobody here, and he’s quite well.”\n\nBehind him you can see a bunk, one bowl, a shelf of oil jars in perfect order. Both his hands are burned across the knuckles, new burns on old, the way it takes a man who fills a hot lamp by touch. “Good evening,” says the old man, and shuts the door in the wrong direction, and has to start again.`,
        ],
        ask: `Gu Wen regards the door. “I’ve treated patients who weren’t ill,” he says. “I’ve never had one who was out. How do you propose I examine him?”`,
        answers: [
          {
            label: "Knock. Offer nobody some supper",
            tone: "righteous",
            warms: "yingxue",
            reply: `“We’ve a hare,” you say through the wood. “It’s too big for three. If there should be anyone there.” There is a considerable silence. “There isn’t,” says the door. “But he’d want it done with juniper.” It opens.\n\nYing Xue skins the hare on the step, and Gu Wen goes in under your arm with his chest. By the time the pot boils nobody has laid out four places, and is apologising because there’s only the one bowl.`,
          },
          {
            label: "Leave a formal message for him",
            tone: "neutral",
            warms: "guwen",
            reply: `“Quite so,” you say. “Would you tell him, if he should come in, that three travellers called, and are freezing on his step?” The old man considers it. You can see years of regulations going by. “I could pass that on,” he admits.\n\nHe shuts the door. There’s a pause, some muttering, and it opens again. “He says you’d better come in, then.” “That’s very good of him.” “He was brought up properly,” says the old man, stiffly, and feels behind him for the kettle.`,
          },
          {
            label: "Walk in and mend the fire",
            tone: "demon",
            reply: `“Then he won’t mind,” you say, and step past him. The fire is three twigs and a good intention. You break up a sledge-runner over your knee and build it into something that roars.\n\nThe old man turns his face to the heat like a plant. “That’s against orders,” he says weakly. “Whose?” He opens his mouth, and it’s plain that he has been looking for the answer to that for some time. Ying Xue has already hung her wet boots on nobody’s nail.`,
          },
        ],
      },
      {
        title: "Struck Off",
        pages: [
          {
            by: 0,
            say: [
              `Over the hare it comes out, in the third person. Nobody is called Ou. Nobody kept the lake lamp for twenty-six years, for the sledges that used to cross at night. Then the new road was cut, and the post was struck off the rolls.\n\n“They sent a letter. It said there was to be no keeper here. So there isn’t.” He turns the bone round on his plate. “But no one came to say about the lamp.” At dusk he gets up in the middle of a sentence, finds the rope, and goes out to light it.`,
              `He takes care to report everything to the absent man, and it’s only a matter of asking him the right way round. “Has he been long at this post?” “Twenty-six years, he had. And then they struck it off, sir. When the new road came.”\n\n“And how long is it that he hasn’t been here?” “Nine years in the spring,” says Keeper Ou, and his chin comes up. “He’s not been here every single night.” At dusk he excuses himself, finds the rope by the door, and goes out to light the lamp.`,
              `Warmth does what questions wouldn’t. He gets his hands round a cup, and it all comes out in a lump: the lake lamp, twenty-six years, the sledges that crossed by it at night, and then the new road and the letter. Post abolished.\n\nKeeper to vacate. “Well, I did vacate,” says Keeper Ou hotly. “I’ve not been here for nine years, and nobody can say I have.” Then the window darkens. He puts down the cup, finds the rope, and goes out to light the lamp, like any man going to work.`,
            ],
          },
          `Gu Wen has him by the lantern when he comes in, thumb on one eyelid, before he can object. “Cataract. Both. It’s like frost on a pane; it scrapes off. A quarter of an hour, and a week in the dark. I’ve done two hundred. I lost four eyes.” He always says the four.\n\nKeeper Ou pushes his hand away quite gently. “No, thank you, sir.” “Why not?” The old man listens to the wind for a bit. “I go round by the rope of a night,” he says. “I hang it up there, and I think, that’ll be somebody pleased. I can always think that. You give me my eyes back, and I’d have to look.”`,
        ],
        ask: `Gu Wen puts down the lantern. “That isn’t medicine,” he says to you, low. “I can’t cut that out. He needs a reason to look. Have you got one?”`,
        answers: [
          {
            label: "Cover the lamp. Count to a hundred",
            tone: "demon",
            warms: "yingxue",
            reply: `You go out, find the great iron shade, and shut it. The dark comes down like a lid. “Here!” cries Keeper Ou. “Hush,” says Ying Xue. Her head is up. Forty, you count, fifty.\n\nAnd from far out on the ice, tiny and outraged, comes a voice. “Oi! What’ve you done with the LIGHT?” A dog barks. Something with runners goes over with a crash. You open the shade. The old man has hold of your sleeve in both burned hands. “Who’s that?” he says. “Who is that?”`,
          },
          {
            label: "Write him back onto the rolls",
            tone: "righteous",
            reply: `You ask for paper. Gu Wen gives you the back of a page on foot-rot. “Post of the lake lamp,” you write, and read it out as you go. “Restored. Keeper, Ou. Wages owing, nine years.” You put your seal to it, and lay his finger on the warm wax.\n\nHe keeps it there for a time. “There’d be a report to make, then,” he says. “Every month. Keeper to state the condition of the lake.” He swallows. “I’d have to look at it for that.”`,
            warms: "guwen",
          },
          {
            label: "Ask him to describe the lamp",
            tone: "neutral",
            reply: `“Tall,” he says at once. “Iron. Eight panes, ruby glass in the north one, that’s from the old Queen’s time. There’s a brass fish on the top.” “The fish is green,” says Ying Xue from the corner. “Green?” “It’s gone like moss.” “It has not!” He’s appalled.\n\nHe has polished that fish by touch every day for four years. “And the third pane’s put in upside down.” Keeper Ou turns towards Gu Wen like a man offering to fight. “How long did you say, sir? A quarter of an hour?”`,
          },
        ],
      },
      {
        title: "The Condition of the Lake",
        pages: [
          {
            by: 1,
            say: [
              `The voice belongs to a salt pedlar called Hui, with a sledge, a dog and a bruised behind, and he stays to be useful: he holds the old man’s feet. Gu Wen scrapes the frost off two panes in a quarter of an hour, telling him all the time precisely what he’s doing, which nobody has asked for.\n\nThen there are seven days of bandages. Every dusk Keeper Ou gives you instructions through them, and you go out along the rope and light his lamp, and are told about it afterwards.`,
              `He signs for his wages with a cross that wanders off the page, and lies down on the table with his boots on. Gu Wen works for a quarter of an hour, telling him truthfully throughout which part will hurt. Then come seven days of bandages.\n\nKeeper Ou spends them dictating reports. Wind, north. Ice, sound. Visitors, three; one with cold hands. At dusk he lies still, listening to you go out along the rope, and tells you when you come back that you took it too fast.`,
              `He is on the table with his sleeves rolled up before Gu Wen has washed. It takes a quarter of an hour, and the patient passes it in dictating to Ying Xue what’s to be done about the fish: vinegar, salt, a soft rag.\n\nThen there are seven days of bandages. Every dusk you go out along the rope, light the lamp, and give it a rub, and every dusk he asks whether it’s come up yet, and you’re obliged to tell him that you think it may be a sort of duck.`,
            ],
          },
          `On the eighth morning Gu Wen unwinds the linen on the step. Keeper Ou keeps his eyes shut a good deal longer than he needs to. The snow has lain for ten days, and it’s written on from shore to shore. “Sledge,” says Ying Xue, pointing. “Sledge. Fox. Two men, one drunk. Since the new moon.” There are dozens.\n\nThey come in from every side of the lake, and every one of them bends, like grass in a wind, towards the lamp. “They never knocked,” he whispers. “There’s nobody here,” says Ying Xue. “You put up a sign.” She scuffs the snow. “I came by it. Five winters back, in a white-out. Three years I’d not seen a light somebody meant. I lay down under it till morning.” She glares at the ice. “Didn’t knock either.”`,
        ],
        ask: `Keeper Ou has found a handkerchief. “Hm,” says Gu Wen after a time. “The eyes will do. The rest of him has lived on pickles for nine years. What’s the prescription?”`,
        answers: [
          {
            label: "“A new sign: SOMEBODY HERE. KNOCK.”",
            tone: "neutral",
            reply: `Ying Xue paints it. Gu Wen corrects the spacing. The first knock comes that same night, and it is Hui the salt pedlar, with a cheese, wanting to know if it’s true. After that you would think it was an inn. People bring a log each, or an onion.\n\nA widow from the far shore comes every fourth day to quarrel with him about vinegar. When Gu Wen looks in at the thaw, the patient has put on a stone in weight and complains that he can’t get a moment’s peace.`,
            warms: "guwen",
          },
          {
            label: "“A holiday. We’ll mind the lamp.”",
            tone: "demon",
            warms: "yingxue",
            reply: `“I’ve nowhere to go,” says Keeper Ou. “You’ve nine years’ wages.” He thinks. He had always wondered, he says, what the sledges were in such a hurry to get to.\n\nSo Hui the pedlar takes him across to see it, wrapped up like a parcel, and for a month a Sovereign, a physician and a wolf keep the lake lamp turn about. You’re not very good at it. He comes home by night, in another man’s hat, and stops half-way over the ice for a long time, looking at how it’s done.`,
          },
          {
            label: "“An apprentice. Someone who talks.”",
            tone: "righteous",
            reply: `You send him a lad from the outer court who has been asked to leave three halls on account of the talking. Ying Xue gives it a week. By the end of a month the boy has been taught to trim a wick, and the whole lake knows his views on soup.\n\nTwo sets of boots go round by the rope now, one straight and one all over the place. “He never stops, sir,” says Keeper Ou, glowing. Gu Wen takes his pulse, says “Hm,” and writes down that the medicine is to be continued.`,
          },
        ],
      },
    ],
    ends: [
      "By the Sovereign’s order the sign at the old lake lamp was painted out and a new one hung. It said that there was somebody there, and travellers in Frostveil learned to knock.",
      "Keeper Ou of the lake lamp took his first holiday in thirty-five years, and the Sovereign kept his light for a month with a physician and a ranger. It was twice seen to go out.",
      "The Sovereign restored the post of lamp-keeper on the Long Lake and sent a talkative apprentice to it. Gu Wen’s folio gives the cure as conversation, to be taken daily.",
    ],
    later: [
      {
        who: "guwen",
        talk: {
          id: "guwen_rt_snow_patient",
          line: `I’ve had a report from the lake, Patient. Four pages. Wind, ice, visitors, his opinion of my needlework. He sees well enough to complain of his own handwriting. That’s two hundred and one.`,
          replies: [
            { say: "And still only four lost", back: `Four. I could tell you their names. You’d be surprised how few people ask a physician about the four. *He turns the letter over.* He asked. Before I’d even boiled the knife.`, later: `He’s written again. Six pages. He wants to know if I’ve had my own eyes looked at. Impertinence. I’ve booked it for the spring.` },
            { say: "He wasn’t ill, he told us", back: `They all say that. This one had simply put it better than most. I’ve entered him in the folio under “Nobody”. It’s the longest entry I’ve got.` },
          ],
        },
      },
      {
        who: "yingxue",
        talk: {
          id: "yingxue_rt_snow_patient",
          line: `Went back to that lake. Knocked. *She rubs the side of her nose.* Felt stupid. Knocking on a thing. He opened it and said, you’re the one who didn’t. Then he gave me soup.`,
          replies: [
            { say: "You never told me about it", back: `Nothing to tell. I was cold, and there was a light. Didn’t think of there being a man under it. *A pause.* I thought it was a star that had come down too low. You laugh and I’ll bite you.`, later: `Took him a hare. He did it with juniper. He’d kept some. Said he’d thought I might be by.` },
            { say: "Good soup?", back: `Terrible. Burned. I had three bowls. He watched me eat all of it. Said it was a treat to see it go in.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Yan Feiyan, Su Tang, Lin Yue */
  {
    id: "rt_thousand_bowls",
    title: "A Thousand Bowls",
    place: { art: "halls/spirit_kitchen_3", name: "The Spirit Kitchen, Before Dawn" },
    cast: ["yanfeiyan", "sutang", "linyue"],
    hook: "The granary count is perfect, and that worries the Marshal",
    parts: [
      {
        title: "No Mice",
        pages: [
          `Yan Feiyan is standing at the foot of your bed. It is still dark. “My Lord. I slept,” he says hoarsely. “Six hours.” You wait for the rest of it. “I counted at dusk. Four hundred and twelve sacks. The book said four hundred and twelve. It has been right for forty days. To the cup.”\n\nHe takes a bun from his pocket, looks at it, and puts it back. “I have kept stores for twenty years. There are mice. There is damp. Some fool leaves a lid off. A granary is never right. I went to bed happy for a month, and this morning I woke up and thought: no mice.”`,
          `The kitchen feeds a thousand, and at this hour it’s all steam and elbows. Su Tang has got there first. “So I’ve asked, Sect Master, and nobody’s stealing. Which is the odd part, because somebody’s always stealing! A pinch, a heel of bread, it’s how you know they’re well.”\n\nShe licks her pencil. “And they went ever so quiet. Kitchens don’t.” Lin Yue is by the ovens with her medicine box, binding a scald for a big young porter. She does it slowly. You see her turn his wrist over, and put her finger and thumb round it, and look at how easily they meet.`,
        ],
        ask: `“Senior Brother...” Lin Yue says it so that only you will hear. “I don’t think the granary is what’s wrong. How do we ask them?”`,
        answers: [
          {
            label: "Steal a sack. Watch the count",
            tone: "neutral",
            warms: "yanfeiyan",
            reply: `You carry it off yourself that night, over one shoulder, and hide it under your own bed. In the morning you go down with the Marshal to do the count. Four hundred and eight, says the book. There are four hundred and eight.\n\nHe counts them again. His lips move. Then he looks at you, and at the flour on your collar. “I see,” says Yan Feiyan. You’ve never heard so much weariness in two words. The number has been looking after him, and it has been telling lies.`,
          },
          {
            label: "Eat with the kitchen tonight",
            tone: "righteous",
            warms: "linyue",
            reply: `Eleven people work the night kitchen, and there are eleven bowls on the table when you walk in, and nobody has remembered to be loud. You sit down on the bench between the porter and the girl who does the greens, a freckled woman of thirty with a cough.\n\n“Budge up,” you say. “I’m starving.” They look at one another. Somebody goes to fetch you a bowl. It comes heaped to the brim, a beautiful bowl, and you see at once that it’s the only one in the room that is.`,
          },
          {
            label: "Order a feast. Tonight, no notice",
            tone: "demon",
            warms: "sutang",
            reply: `“Everything,” you say. “Dumplings. The good rice. For the whole mountain, by sunset.” Every ladle in the place stops. It isn’t the work; they’ve done it on less. Su Tang goes round behind you with her pencil, watching faces, and she says afterwards that eleven of them turned the colour of dough.\n\nMistress Bao the head cook puts both her hands flat on the table. She’s been a general in her way for thirty years. “We can’t, Sect Master,” she says. “It isn’t there.”`,
          },
        ],
      },
      {
        title: "Eleven Aprons",
        pages: [
          {
            by: 0,
            say: [
              `Mistress Bao comes to you before you can go to her. She has your sack under her arm. “You’ll have been wanting this,” she says. “We made it up out of ours.” It takes you a moment. “Out of your what?” She doesn’t answer that.\n\nLin Yue does, from the doorway, in a voice with no apology in it anywhere. “Out of their dinners, Senior Brother. I’ve been round all eleven. I could count their ribs through their aprons.”`,
              `You change bowls with the porter without a word. He looks at it. He is six foot tall, and his chin begins to go. “We’re not hungry, sir,” he says. “We taste as we go along.” “A spoonful each,” says Lin Yue.\n\nShe has set down her box on the end of the bench. She’s smiling at him very kindly, and you have known her long enough to be alarmed. “I’ve looked at your gums. How many weeks is it, please? You can tell me. I’m only the healer.”`,
              `Nobody sits. Mistress Bao tells it standing up with her eyes on the wall. The book says four hundred and twelve, and there are four hundred and twelve sacks, and the bottom row is sawdust. “It’s only the one row,” she says. “We’ve been making it up. We’d have been straight by midsummer.”\n\n“Making it up out of what?” asks Su Tang. No one replies. Then she looks, really looks, at the eleven of them, and the pencil goes slowly back behind her ear. “Oh,” she says. “Out of you.”`,
            ],
          },
          `It was weevils. Six sacks, in the autumn. “It’s nothing, six,” says Mistress Bao. “You sweep it up and swear. But the Marshal found it. He sat down on the floor there with the book. He counted till it was light. And his hands were going, sir, like that.” Everyone in the kitchen knows about Iron Gate: nineteen days, three thousand men.\n\n“So we thought, just for the week. Put a bit back each. And the next night it came out right, and he went off across the yard, and he was...” She stops. “He was whistling,” says the porter. “We’d never heard him whistle.” After that nobody could find the day to leave off.`,
        ],
        ask: `Su Tang isn’t talking fast at all now. “He has to be told,” she says. “And it’s the one thing in the world you couldn’t tell him. So who does it?”`,
        answers: [
          {
            label: "“I will. And I’ll stay with him.”",
            tone: "righteous",
            warms: "yanfeiyan",
            reply: `You find him in the granary, on an upturned bucket, with the lamp turned down. You say it in as few words as there are. Six sacks; eleven people; forty days. He doesn’t move.\n\nAfter a time he takes the bun out of his pocket and sets it down on the floor in front of him, very exactly, as if there might be somebody to come and claim it. You sit on the next bucket. Neither of you says anything until the cocks start, and then he gets up and straightens his coat.`,
          },
          {
            label: "Sit them down and serve them first",
            tone: "demon",
            warms: "linyue",
            reply: `“Aprons off,” you say. “That’s an order. Sit.” You take the ladle off Mistress Bao, which nobody has done and lived. Su Tang does the bowls, two at a time. Lin Yue stands at the end of the table and says who may have seconds and who must wait an hour.\n\nAnd that’s how the Marshal finds you when he comes to count: his Sovereign in a greasy apron, and eleven of his cooks eating as men eat who’ve come out of a siege. He stops in the door. He knows that sound.`,
          },
          {
            label: "Take it off the page. Let him see",
            tone: "neutral",
            warms: "sutang",
            reply: `You have Mistress Bao write up the book that night as it truly is, every line, in ink. Six short, and the weevils. Then Su Tang turns to a clean page, thinks, and writes in a column down the side what made up the difference: “Porter Zhu, supper. Greens, supper. Greens, breakfast.” There are four hundred and forty entries.\n\nIt takes her until dawn, and she doesn’t say one word about anybody. She leaves it open on his desk with the pencil in the fold.`,
          },
        ],
      },
      {
        title: "How Many?",
        pages: [
          {
            by: 1,
            say: [
              `He walks into the kitchen at first light with you a pace behind. They’ve lined up. It’s worse than if they had run away. Mistress Bao has put on a clean cap for it. You had expected him to shout, and you think that they had been hoping for it.\n\nHe goes along the line, one to eleven, and looks each of them in the face, and does up the porter’s top button. Then he stands in the middle of the floor and nothing comes out. Lin Yue takes one step nearer to him, in case.`,
              `Nobody gets up. It’s a near thing; you see eleven backs begin to straighten, but the Marshal says “As you were” in a sort of croak, and they stay down. He comes along behind the bench. He looks into every bowl.\n\nAt the porter’s he reaches over with two fingers, and tips up the bottom of it so as to see how much is gone. “Finish that,” he says. Then he has reached the end of the table and there are no more bowls, and he doesn’t appear to know where to go.`,
              `He comes into the kitchen with the book held open on both palms like something hot. He’s read every line; he’s even put a small tick by them. “Greens,” he says. “Which of you is Greens?”\n\nThe freckled woman puts up her hand. “Thirty-eight times,” says Yan Feiyan. “You gave up breakfast as well.” “I’m not much of a one for breakfast, Marshal,” she says. He looks down at the page. He seems to be trying to find the place where one signs.`,
            ],
          },
          `“How many?” he says finally. It’s all he ever says. “Eleven, Marshal.” “How long?” “Forty days.” You can see him do it: four hundred and forty dinners. “At Iron Gate,” he says, “the last week, I went round the wall every night, and they told me they’d eaten. All of them. They smiled at me.”\n\nHis voice is like a rusted hinge. “I put it in the dispatch. Morale, good.” Su Tang has her hand over her mouth. “I thought it was discipline, My Lord. For years. I have been so proud of it.” He turns round to you, and the book is shaking after all. “They smiled at me. And I counted the sacks.”`,
        ],
        ask: `“So tell me how it’s done,” says Yan Feiyan. “How does a man keep the stores, My Lord, if people will starve sooner than worry him?”`,
        answers: [
          {
            label: "“You don’t. Give them the key.”",
            tone: "demon",
            reply: `It takes him some time to get it off the ring. From then on the eleven do the count, aloud, at the end of the shift, and it is a disgrace. Four hundred and three. Four hundred and nine! Who’s sitting on one?\n\nThe Marshal is allowed to stand by the door. He may ask one question a night. For the first week you see him grip the frame. Then Mistress Bao reads out the total, “About four hundred, and there’s a mouse,” and he shuts his eyes, and breathes in.`,
            warms: "yanfeiyan",
          },
          {
            label: "“You serve. They sit. Every tenth night.”",
            tone: "righteous",
            warms: "linyue",
            reply: `Four hundred and forty dinners; he insists on paying back every one. So on each tenth night the kitchen sits down, and the Marshal of the Iron Gate comes round with the ladle and a cloth over his arm. He’s slow, for he wants to see each bowl emptied.\n\nBy the third time they’ve started to send things back. The greens are tough. Is this a dumpling, sir, or a boot? He carries the complaint to the stove with a face of stone, and his eyes are quite wet with happiness.`,
          },
          {
            label: "“You ask her. She’ll know.”",
            tone: "neutral",
            warms: "sutang",
            reply: `Su Tang points to herself with the pencil. So it’s made official: beside the book of sacks there is to be a book of grumbles, one a week from every soul in the kitchen, on pain of washing up.\n\nShe collects them by the oven door. “No complaints isn’t good enough,” she tells the porter severely. “Try harder.” It’s read out to the Marshal at breakfast. The turnips are a crime. The porter’s feet hurt. Mistress Bao snores. He listens to it all with his head bent, the way other men listen to music.`,
          },
        ],
      },
    ],
    ends: [
      "The Sovereign took away Yan Feiyan’s granary key and gave it to eleven cooks. Their count was wrong every night after that, by about one mouse, and the Marshal slept on it.",
      "Yan Feiyan owed his kitchen four hundred and forty dinners, and by the Sovereign’s leave he paid them with his own hand. The cooks sent back the dumplings on principle.",
      "The Sovereign gave the Spirit Kitchen a second ledger, to be kept by Su Tang, in which every cook was bound to complain. The Marshal had the turnips read to him twice.",
    ],
    later: [
      {
        who: "yanfeiyan",
        talk: {
          id: "yanfeiyan_rt_thousand_bowls",
          line: `Porter Zhu told me yesterday that my soup was thin, My Lord. To my face. In front of the others. *He clears his throat; it does not help.* I went out into the yard for a while.`,
          replies: [
            { say: "Was it thin?", back: `Like rainwater. I made it myself. He had two bowls, and he told me so after each. *He puts a bun on the table between you.* That’s for you. I counted what was left. It was enough.`, later: `Mice, My Lord. In the third bay. A whole family. Noted. I’ve carried on.` },
            { say: "Iron Gate wasn’t your fault", back: `No. I’ve had that explained. But they smiled, and I wrote it down as good news. I would like to have known. I would have sat with them.` },
          ],
        },
      },
      {
        who: "sutang",
        talk: {
          id: "sutang_rt_thousand_bowls",
          line: `I’ve got the whole mountain’s gossip, Sect Master, who’s courting, who’s got new teeth! And eleven people went hungry forty yards from my desk, and what I wrote down was “kitchen quiet”.`,
          replies: [
            { say: "You noticed it was wrong", back: `I noticed it was odd. *She’s winding a ribbon tight round one finger.* I went hungry myself once, a winter. I was a terror for smiling. I should’ve known one when I saw it. I do now, though! I look at wrists.`, later: `I looked at yours at breakfast, Sect Master. Eat the other egg. I’m writing it down either way.` },
            { say: "What’s in the ledger now?", back: `It says “Kitchen LOUD”, underlined! Mistress Bao called somebody’s mother a colander. It’s the nicest thing I’ve written all week, and between you and me she’s got a point.` },
          ],
        },
      },
      {
        who: "linyue",
        talk: {
          id: "linyue_rt_thousand_bowls",
          line: `They’re all putting on weight, Senior Brother. I weigh them on the flour scales... Mistress Bao says it’s an indignity. She’s asked me twice what it came to, though.`,
          replies: [
            { say: "You were angry that night", back: `...I was. I was so angry that I bandaged a man who had nothing the matter with him. *She smooths the lid of her box.* I do understand them, you see. I’d have done it too. That’s what I was angry with.`, later: `I had a second helping today, and I didn’t say sorry to anyone. You’re the first person I’ve told. ...Sorry.` },
            { say: "How is the Marshal?", back: `Better. He asked me if there’s a medicine for being happy and frightened at once. I said not yet. I gave him a radish.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Qin Shuang, Han Feng, Lu Chen */
  {
    id: "rt_drinking_bell",
    title: "The Drinking Bell",
    place: { art: "spots/thunder_cliff", name: "The Bell Ledge, Well After Midnight" },
    cast: ["qinshuang", "hanfeng", "luchen"],
    hook: "Three people and a jar go to ring a bell",
    parts: [
      {
        title: "A Very Bad Idea",
        pages: [
          `It is Han Feng who mentions the bell, and he’ll be sorry for that until the day he dies. There’s a ledge high on the mountain’s shoulder with an iron bell on it as big as a cottage. Nobody knows who hung it. It has no clapper and no rope, and nobody has ever got a sound out of it. “I’VE never tried,” says Qin Shuang, and puts down her cup.\n\nSo here you all are, an hour past midnight, in a wind, with one lantern and what remains of a jar of Thirty-Two. Lu Chen salutes the bell. “Good evening, Senior Bell!” he says. He has had two cups. “I’m sorry about this!”`,
          `Qin Shuang goes first. The thunder sabre comes round in a blaze that lights up three counties, and the bell says “dup”, like a ham being put down on a table. “That doesn’t COUNT, I slipped!” She hits it eleven more times. Han Feng throws his gourd at it, on the theory that it will not be expecting that.\n\nLu Chen takes a long run and uses his head. When he can stand up again he salutes a second bell, slightly to the left of it. You have come up to see that nobody falls off. You’ve been keeping your hands in your sleeves. The rust under the lip has a pattern in it, if you know how to look.`,
        ],
        ask: `Qin Shuang rounds on you with her hair on end. “YOU’RE being very quiet! Go on, then! How would YOU ring it?”`,
        answers: [
          {
            label: "“All together. Hit it properly.”",
            tone: "demon",
            warms: "qinshuang",
            reply: `“HA!” You line them up like guns. Sabre high, shoulder low, Lu Chen in the middle, since his head has already found the place. “On three,” you say. “One,” says Han Feng, “is it on three, or after...” “THREE!” yells Qin Shuang, who has never waited for a number in her life.\n\nThe four of you arrive in one heap. You happen to have laid your palm flat on the iron as you came, just there, under the lip, where the pattern is. It was only to steady yourself.`,
          },
          {
            label: "Look inside it first",
            tone: "neutral",
            warms: "hanfeng",
            reply: `“It’s stuffed,” you say. They hold the lantern underneath. It is packed to the crown with owls’ nests, one on top of another, some centuries of them, pressed as hard as brick. It takes an hour, a spade and a good deal of sneezing.\n\nLu Chen apologises to a very old mouse. When it’s all out the three of them step back, grey from head to foot, and you give the inside of the lip a rub with your sleeve, just there, and rap it with one knuckle, to see.`,
          },
          {
            label: "Lean on it, and ask it nicely",
            tone: "righteous",
            warms: "luchen",
            reply: `“Everyone keeps hitting it,” you say. “I’d sulk too.” You put your palm on the iron, low down, under the lip. It’s bitterly cold. They all go quiet, for some reason. “Come on, old thing,” you tell it, under your breath. “It’s only us.” Lu Chen takes his hat off.\n\nHan Feng, who was about to be funny, isn’t. For the space of a breath or two you feel like a fool with his hand on a bell. And then, very deep down in it, something turns over.`,
          },
        ],
      },
      {
        title: "Buckets",
        pages: [
          {
            by: 0,
            say: [
              `It rings. It’s not loud so much as large. It goes through the soles of your boots and away down the mountain, and every one of you is sober before it has crossed the first ridge. “I did that,” whispers Qin Shuang, and then, “Did I do that?” The heap untangles itself.\n\nHan Feng is on one knee with his hand on the hilt of a sword he isn’t wearing. The note rolls out over the valley, and back, and goes on. Your palm is still tingling. You put it away.`,
              `One knuckle, and it rings. The note comes up through the rock before it comes through the air, enormous, soft, and as clear as if it had been cast that morning. The last three hundred years of feathers lift off the ledge and hang there. “Oh,” says Qin Shuang, in a voice you’ve never heard her use.\n\nHan Feng has gone down on one knee without noticing it. It goes out across the valley, touches the far hills, and comes home, and doesn’t stop, and all of you are as sober as stones.`,
              `It rings. There’s no blow; it just begins, low, like someone drawing a breath to speak, and swells until the lantern flame lies flat. Lu Chen is crying and saluting at the same time. “Master always said ask first,” he gets out.\n\nQin Shuang has both hands clapped over her mouth, for once in her life trying to keep a noise in. It rolls down through the dark and out over the valley, and it goes on, and on, and there’s not one of you who still has the least taste of wine.`,
            ],
          },
          `Down in the valley a light comes on. Then a dozen. Then they’re moving, and they run together at the foot of the mountain road into one long shaking string. “They’re coming HERE,” says Qin Shuang. It takes them an hour. Four hundred people climb onto the bell ledge in their nightshirts, and all of them have buckets. There’s a bride.\n\nOld Headman Ma is eighty-three, and he’s carried his the whole way, and not spilled it. “Where’s the fire?” he pants. His granny told him, he says, and hers told her. “When the iron rings, the mountain’s burning. You get up and you go. The last time it rang all night, and we put up the shutters. That’s what they always told us.” He sets his bucket down. “So.”`,
        ],
        ask: `You find that you have to look at the bell for a moment. “There’s four HUNDRED of them,” Qin Shuang hisses, “and there isn’t any FIRE! What do we SAY?”`,
        answers: [
          {
            label: "“The truth. And thank you.”",
            tone: "righteous",
            warms: "luchen",
            reply: `“There’s no fire,” you tell them. “We were drunk, and we rang it. I’m sorry.” You bow, and you hold it. It’s a thing Sovereigns don’t do, and the ledge goes very quiet.\n\nHan Feng goes down beside you, knee and all, then Lu Chen, then Qin Shuang, scarlet to the hair. “Thank you for coming,” you say to your boots. Your voice isn’t quite as it should be. There’s a pause. Then somewhere near the back someone’s aunt begins to laugh.`,
          },
          {
            label: "“Then we’d better light one.”",
            tone: "demon",
            warms: "hanfeng",
            reply: `“Can’t send folk home without what they came for,” says Han Feng, catching on. There’s half a hill’s worth of owls’ nests and dead pine up there. It goes up with a whoop, thirty feet high, nicely out of the wind.\n\nFour hundred people stand about with their buckets, scandalised. Then a small old woman says well, it seems a waste, and sits down and holds her feet to it. Han Feng goes down to the barracks for the rest of the Thirty-Two. All of it. He is a changed man.`,
          },
          {
            label: "“An hour and four minutes. Not bad.”",
            tone: "neutral",
            warms: "qinshuang",
            reply: `“It was a drill,” you announce. Four hundred mouths fall open. “You’re quick. I was told an hour and a half. Who had the ladders?” Two brothers look at each other and shuffle forward. You shake their hands.\n\nQin Shuang, inspired, has her notebook out, and is going along the front row, writing down times in capitals. Old Ma gives you a long, long look under his eyebrows. He has raised nine sons. “A drill,” he says. “Aye. I can smell it on you.” But he stands up a good deal straighter.`,
          },
        ],
      },
      {
        title: "What It’s For",
        pages: [
          {
            by: 1,
            say: [
              `So nobody is angry, and nobody goes home. They’ve been up a mountain in the middle of the night for nothing, and they seem to want to look at each other.\n\nThe bride has married, it emerges, that very evening. “He said, are you coming?” she reports, showing the groom off. “I said, get the big bucket!” Lu Chen has apologised personally to something over two hundred people. Several have given him cake. The sky turns grey, then rose, and they sit in rows along the edge with their feet hanging, like swallows.`,
              `By dawn there’s singing. Someone has roasted chestnuts in a helmet. The bride, who was married only that evening, dances with all three of the ladder brothers, and Qin Shuang has lost an arm-wrestle to the blacksmith’s mother and has demanded that everyone be told.\n\nHan Feng goes round and round with the jar. He fills four hundred cups, and he looks into every face as he does so, as if he were trying to learn them. The fire burns down. The sky turns grey, then rose.`,
              `You inspect them. You can hardly do less. You walk along four hundred people in their nightshirts and ask each where he was when it rang. In bed, sir. In the bath.\n\nThe bride was married that same evening. “In bed,” she says firmly, “and I was first out of it.” Everyone has a story, and by the time you’ve reached the end of the line they’re all telling them at once. Qin Shuang reads out the times like a roll of honour. The sky turns grey, and then rose.`,
            ],
          },
          `When the sun’s up, Old Ma goes over to the bell with his bucket. “I carried it up,” he says. “Blowed if I’m carrying it down.” He tips it out at the foot. The next man does the same, and the next, four hundred buckets, until there’s a stream running off the ledge and shining all the way down the cliff.\n\nHan Feng stands with his empty jar and watches the water go. “There was a day I could’ve done with a bell, kid,” he says to Lu Chen. “I used to wonder who’d have come.” Lu Chen says at once that he’d have come. “You’d have been two,” says Han Feng, gruffly. “...Aye. Reckon you would, though.”`,
        ],
        ask: `Old Ma shakes the drops out of his bucket. He’s looking at you. “They’ll ask me what it’s for,” he says. “My lot. What do I tell them now?”`,
        answers: [
          {
            label: "“That it works in both directions.”",
            tone: "righteous",
            reply: `You have a small bell hung in the village the same month. It rings eight days later, in the rain. Lu Chen is out of the gate before it stops, with one boot on and forty disciples behind him, and they do the road in eleven minutes.\n\nIt’s a cow. She is in a ditch. It takes all forty to lift her out. “False alarm, I’m afraid,” says Old Ma, watching them, with his chin trembling. “No, sir!” says Lu Chen, saluting the cow. “No, sir, it wasn’t!”`,
            warms: "luchen",
          },
          {
            label: "“Tell them it’s been answered.”",
            tone: "neutral",
            warms: "hanfeng",
            reply: `Old Ma turns this over. He looks at the bell, and at the wet black rock, and then, rather narrowly, at you, and you can see him decide not to ask. “Answered,” he says. “That’ll do. They’d have liked that, the old ones.” He pats the iron as he goes by.\n\nThey put up a new sign. It’s Qin Shuang’s, in letters a foot tall: ONLY IF YOU MEAN IT. You stay on the ledge a while after they’ve all gone down. There’s still a little water running.`,
          },
          {
            label: "“For this. Same night, every year.”",
            tone: "demon",
            warms: "qinshuang",
            reply: `So there’s a Bucket Night. It has rules within the week and a song within the month. The iron rings once, whoever is in bed gets out of it, and there’s a prize for the best nightshirt. First bucket up is filled with Han Feng’s worst; last bucket up washes the cups.\n\nQin Shuang trains for it. “I’m going to be FIRST,” she tells you, “and I LIVE up here, so I’ve got to run DOWN and then run UP!” It’s pointed out to her that that’s twice the distance. “I KNOW!”`,
          },
        ],
      },
    ],
    ends: [
      "After four hundred villagers climbed Cloudpeak at midnight to put out a fire that was not there, the Sovereign hung a bell in the valley. Forty swordsmen answered it, and saved a cow.",
      "The iron bell of Cloudpeak rang once in the night, and the whole valley came up with water. The Sovereign told them it had been answered, and no one asked him when it was first rung.",
      "The Sovereign founded Bucket Night, on which the valley climbs the mountain in its nightshirts to put out nothing at all. The first year’s prize went to a bride.",
    ],
    later: [
      {
        who: "qinshuang",
        talk: {
          id: "qinshuang_rt_drinking_bell",
          line: `I keep thinking about the old man! With the BUCKET! Eighty-three! He didn’t know who was up there, he didn’t ask, he just got out of BED! I hit that bell with everything I’ve got, and he’s the strong one!`,
          replies: [
            { say: "You rang it, in the end", back: `Did I? You had a very funny look! *She squints at you for quite three breaths.* I’ve got it in the notebook as “everybody”. There’s a question mark. It’s got your NAME next to it!`, later: `I went and saw Old Ma! I carried his water for him! He let me do ONE bucket and then he said I was spilling!` },
            { say: "How was your head?", back: `TERRIBLE! And there was a moth in the owl stuff! A HUGE one! I didn’t scream! That was the bell!` },
          ],
        },
      },
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_rt_drinking_bell",
          line: `Four hundred cups that night’s cost me, one way and another, kid. Never grudged it less. *He taps the gourd, twice.* You know what they had in those buckets? Drinking water. Their own. Heh. Daft beggars.`,
          replies: [
            { say: "You said you’d wondered", back: `Aye, well. Twenty years I’ve thought, who’d have come? Nobody, I reckoned. It’s easier on you, thinking that. And up comes some bride with a wash-tub. *He blows out his cheeks.* Pour, will you.`, later: `Went by the village, kid. Bride’s got the wash-tub hung up over the door. Wouldn’t sell it to me. I asked twice.` },
            { say: "Whose idea was it again?", back: `Couldn’t say. Somebody handsome. We’ll not go looking into it.` },
          ],
        },
      },
      {
        who: "luchen",
        talk: {
          id: "luchen_rt_drinking_bell",
          line: `Big Brother! I’ve been practising getting up! I put Courage and Also Courage by the bed with the toes facing out, and I can be at the gate in forty-one breaths! It’s in case somebody rings!`,
          replies: [
            { say: "And if nobody rings?", back: `Then I go back to bed, Big Brother! Master always said there’s no wasted waking up. I used to hope I’d be the hero with the sword. Now I’d quite like to be a good bucket!`, later: `Thirty-eight breaths, Big Brother! I forgot my trousers, though. Senior Han Feng says it doesn’t count.` },
            { say: "How’s the forehead?", back: `It rings a bit when I turn round! The healer says that’ll pass. I’ve named it! It’s called Senior Bell!` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Liu Qing, Shen Lian */
  {
    id: "rt_perfume",
    title: "A Bottle of Nothing",
    place: { art: "realmplaces/jade_merchant_city_pearl_bridge", name: "Perfumers’ Row, by the Pearl Bridge" },
    cast: ["liuqing", "shenlian"],
    hook: "Everyone smells something in it, except one man",
    parts: [
      {
        title: "Nothing, Three Taels",
        pages: [
          `Madam Sang sells one perfume, and it’s called Nothing. It’s as clear as water. Liu Qing puts a drop on her wrist, with the little smile of a professional paying a call on a rival, and the smile goes. “Burnt rice,” she says. “The crust off the bottom, with sugar.”\n\nShe turns away and is very interested in the river. “Preposterous,” says Shen Lian, and takes the bottle. “It’s indigo. It’s wet cloth on a line, it’s my father’s...” She stops short. She holds it up to the light, tastes it, and gives it back with great dignity. “It’s water, child,” she murmurs in your ear, “with a pinch of camphor. The woman ought to be hanged. I’ll take two.”`,
          `They look at you. You put it to your nose. Pine smoke; rain on a stone stair. You know which stair. It hasn’t been there for quite some time. “Very pleasant,” you say. Then a customs officer in a brown coat comes in for his bottle. He’s called Tong, he’s about fifty, and he’s bought one every month for four years.\n\nHe pulls the stopper there at the counter, breathes in with his eyes shut, like a man listening at a door, and puts the stopper back. “No,” he says politely. “Not today.” Madam Sang can’t meet his eye. Liu Qing, for some reason, has moved round to the other side of the shop, nearer the window.`,
        ],
        ask: `“My clerk smells the sea,” says Officer Tong. “My daughter smells her mother’s kitchen. I smell a wet bottle. What does a man have to be, sir, to smell nothing at all?”`,
        answers: [
          {
            label: "Ask what he was hoping for",
            tone: "righteous",
            warms: "liuqing",
            reply: `He doesn’t need to think. “My wife,” he says. “Zhen. It’s four years this winter.” He says it as he’d give a ship’s name at the bar. “I can’t get her face any more unless there’s something to start from. I thought, if I could only smell the house.” Liu Qing comes back from the window.\n\nIt seems to cost her a small effort. She takes his arm, the brown sleeve and all, and says that there’s a tea shop on the bridge, and that she is dying to sit down.`,
          },
          {
            label: "Swap bottles. Try his yourself",
            tone: "neutral",
            reply: `You take his, and give him yours. “Perhaps they’ve sent you a dull one.” His smells of pine smoke, just the same. He tries yours, and Shen Lian’s first, and then her second, and a sample, and the vinegar that Madam Sang cleans the counter with.\n\nThat last one would stop a horse. “No,” says Officer Tong, “no,” quite unmoved, breathing it in, while the rest of you weep. Shen Lian lowers her handkerchief. She has begun to look at him with her head on one side.`,
            warms: "shenlian",
          },
          {
            label: "Break a whole crate. Make sure",
            tone: "demon",
            reply: `You pay for it first. Then you tip a crate of forty bottles down the steps of the shop, and Nothing runs along Perfumers’ Row in the sunshine. The street stops dead. A porter bursts into tears. Two old men begin to talk at once about the same dog.\n\nA fishwife stands with her basket on her hip, saying, “Oh, it’s the barn, it’s our barn.” In the middle of it all, wet to the ankles, stands Officer Tong, looking from one face to another. “It must be wonderful,” he says.`,
          },
        ],
      },
      {
        title: "A Medical Opinion",
        pages: [
          {
            by: 0,
            say: [
              `On the bridge he tells you about her. She smoked fish; she had a shed behind the customs house, and there was never a cat within a mile that didn’t know her. She sang flat.\n\nHe caught a fever the week that she died, and when he got up again everything was gone together. “The colour of things. I eat, and it’s paste. I’ve asked a monk. He says my heart’s been buried with her.” “Does he,” says Shen Lian. She has been watching his mouth. “And tell me, dear, do you snore?”`,
              `“That was neat vinegar,” says Shen Lian. “A dead man would have sneezed. Sit.” He sits on a crate. He’s had it explained to him already, he tells her. His wife died. Zhen; she smoked fish, behind the customs house.\n\nHe took a fever that same week, and when he got up again there was no taste in anything. A monk had said that his heart was buried with her. “I dare say,” Shen Lian agrees, tilting up his chin. “Open your mouth, dear. And tell me, do you snore?”`,
              `You sit him on the step while the street recovers. It was four years ago, he says. His wife smoked fish, behind the customs house. Her name was Zhen. He’d taken a fever the week she died, and when he got up from it the whole world had gone like paper.\n\nNo taste; nothing. “I went to a monk. He said that my heart was buried with her.” The skirts of Shen Lian’s green robe come to a stop in front of him, dripping. “Did he look up your nose?” she says.`,
            ],
          },
          `It takes her a mirror and a candle. “Hold still. Well, I never. No, don’t look, little Sovereign, you’ve a weak stomach.” She sits back on her heels. “There’s nothing whatever the matter with your heart, Officer Tong. You’ve a growth the size of a lotus seed up each side. It comes of the fever. You might have stood in a burning fish market and not known it.”\n\nHe puts a hand slowly to his face. “Then I’m not...” “You’re blocked, dear. Like a drain.” But Liu Qing has drawn you aside by the sleeve. Her voice is low. “Shall we say I’ve seen men get what they’ve waited for? He’ll go straight to that bottle, patron. And now he’ll know it’s only water.”`,
        ],
        ask: `She glances back at him; he’s sitting bolt upright, holding the brown coat closed at the neck. “Four years he’s hoped,” says Liu Qing. “What do we do about the bottle?”`,
        answers: [
          {
            label: "“Nothing. Do his nose, now.”",
            tone: "demon",
            warms: "shenlian",
            reply: `“Spoken like a surgeon,” says Shen Lian, and it’s over before he can grip the counter. There’s a yell. A flock of pigeons goes up from the Pearl Bridge. She drops something into a dish and covers it with a saucer.\n\n“There. You may keep them if you like, some do.” Officer Tong is bent double with his eyes streaming. “Don’t sniff,” she tells him. So, of course, he does. He lifts up his head. He has the look of a man who has heard someone call him from another room.`,
          },
          {
            label: "Tell him first what’s in it",
            tone: "righteous",
            warms: "liuqing",
            reply: `You tell him yourself: water, and a pinch of camphor. People bring the rest. Madam Sang is crying into her cuff. Officer Tong is silent. “So what they smelled,” he says, feeling his way, “was theirs already.” “Yes.”\n\n“And I’d have nothing to be let down by. If I hadn’t got it. I’d just not have it.” He nods several times. Then he takes hold of the edge of the counter and turns up his face to Shen Lian. “Go on, then, madam,” he says. “I’d sooner know.”`,
          },
          {
            label: "Send out for smoked fish",
            tone: "neutral",
            reply: `You give a boy a silver piece and he is back in no time with three mackerel in a paper. “If it’s to be a cheat,” you say, “let’s have a good one.” The plan is that Liu Qing will wave them behind the bottle.\n\nShe looks at you, and at the mackerel, and seems about to giggle, as one does in a temple. “Patron,” she says, “I’ve played some low houses.” She takes her place, fish in hand. Shen Lian says “Hold still, dear,” and does something quick.`,
            warms: "liuqing",
          },
        ],
      },
      {
        title: "The Brown Coat",
        pages: [
          {
            by: 1,
            say: [
              `He doesn’t reach for the bottle at all. It’s standing there by his elbow with the stopper out, and he turns his head the other way. He sniffs the counter, and Madam Sang, who shrinks. He sniffs the air by the door.\n\nHe’s frowning. Then he goes quite still, and very slowly brings up his own arm, and lays his face down in the crook of the brown sleeve. He stays there. The shop is so quiet that you can hear the river going under the bridge.`,
              `When it’s done he picks up the bottle first, like a man who keeps his appointments, and draws the stopper, and breathes in. “Water,” he says. “Camphor. You’re quite right.” He isn’t even sad about it. He seems puzzled.\n\nHis nose is still working. He puts down the bottle and turns his head to the left, and to the right, and then he looks down at himself. Very slowly he lifts his own arm and lays his face in the crook of the brown sleeve.`,
              `“Now,” you murmur. Liu Qing wafts for all she’s worth. Officer Tong sniffs. “Mackerel,” he says. “That’s from Peng’s. She’d never have sold that, it’s been smoked over deal.” So much for the plan. But he is frowning now.\n\nHe turns his head away from the fish. He sniffs again, on a different scent, and looks down at himself. Then he lifts his arm, very slowly, and lays his face in the crook of the brown sleeve. Liu Qing lowers her mackerel.`,
            ],
          },
          `“Oh,” he says, muffled. “Oh, there you are.” She had made him that coat. She’d kept it hanging in the shed. He’s worn it every day for four years, and it reeks: oak smoke and salt and fish, enough to knock down a mule. You’d all noticed. The whole harbour had. The clerks take their dinner upwind of him.\n\nThere are captains who’ll pay double sooner than be searched. And not one soul had ever said a word. “I thought that it was kinder, patron,” says Liu Qing unsteadily. “So did everybody, I expect.” Shen Lian has turned her back and is wiping her tongs, for the third time. “It would seem,” she says, “that the gentleman has been to see his wife daily.”`,
        ],
        ask: `Officer Tong looks up. His eyes are red, and he’s smiling all over his face. Then he looks at the cuff. “It’s fainter there,” he says. “It won’t last, will it?”`,
        answers: [
          {
            label: "“The shed’s still there. Light it.”",
            tone: "righteous",
            warms: "shenlian",
            reply: `It takes him eleven spoiled batches and the front of his eyebrows. His daughter comes to laugh, and stays to show him that it’s oak first and then the pear wood. The coat hangs on its old nail in the smoke and gets stronger by the week.\n\nYou are sent a parcel at the new year, three fish in brown paper, and the whole Abode knows about it for days. Shen Lian eats hers standing up at the window. “It wants honey,” she says, and has the bones out of yours too.`,
          },
          {
            label: "Commission it, by the bottle",
            tone: "neutral",
            reply: `Madam Sang has never made a real scent in her life, and she is terrified. It takes her until midsummer. She boils a cuff; she sits in the shed; Liu Qing goes down to be her nose and comes home needing two baths. And it’s perfect.\n\nIt’s so perfect that people cross the street. It stands in the middle of the window, one bottle a month, one customer, and the label is in gold: ZHEN. Next to it there’s a card about the other one. “Nothing,” it says now. “Bring your own.”`,
            warms: "liuqing",
          },
          {
            label: "“Then wear it out. On the ships.”",
            tone: "demon",
            reply: `“You’ve a nose now,” you say, “and four years’ rest behind it.” They’ve still not got over it in the harbour. He goes up the gangway in the brown coat, and shuts his eyes, and says, “Pepper, under the ballast. Somebody’s got a leopard.” He’s never wrong.\n\nSmugglers put in at the next port along. When the elbows go he has them patched, and the patches are hung up in the smoke first, by order. It’s in the customs regulations, with your seal beside it. Nobody has ever dared to ask.`,
            warms: "shenlian",
          },
        ],
      },
    ],
    ends: [
      "Officer Tong of the Jade Metropolis customs was cured of a blocked nose, having thought it was a broken heart. On the Sovereign’s advice he relit his wife’s smokehouse, and lost only his eyebrows.",
      "The Sovereign commissioned a perfume of oak smoke, salt and mackerel, of which one bottle was made each month for one customer. Perfumers’ Row held its breath, and was proud.",
      "The Sovereign had a smoked coat written into the customs regulations of Jade Metropolis Harbour. Its owner could smell pepper through ballast, and was never again told that he had no heart.",
    ],
    later: [
      {
        who: "liuqing",
        talk: {
          id: "liuqing_rt_perfume",
          line: `I still have that bottle, patron. I know quite well it’s water. I take the stopper out when it rains, and it’s burnt rice, every time. Shall we say I’ve been cheated by experts, and never enjoyed it so much?`,
          replies: [
            { say: "What does it smell of tonight?", back: `Tonight? *She holds her wrist under her nose, then, after a moment, under yours.* The same rice. And something new behind it. Pine, I think. I can’t imagine where I picked that up, my dear.`, later: `I tried the bottle again, in the rain. It’s still mostly rice. The pine’s getting stronger, patron. I haven’t complained.` },
            { say: "Nobody told him about the coat", back: `No. We all moved upwind, so tactfully. *She hums a bar of something, and lets it go.* I’m a woman who sells secrets. I gave that one away for four years, and thought myself kind.` },
          ],
        },
      },
      {
        who: "shenlian",
        talk: {
          id: "shenlian_rt_perfume",
          line: `That monk sent me a letter, child, on the seat of the affections. Six pages. I sent him back a drawing of the inside of a nose, with arrows. I believe that we shall not correspond.`,
          replies: [
            { say: "You smelled your father’s vats", back: `I smelled camphor. ...Indigo. Yes. He used to come in to supper blue to the elbows. A hundred and thirty years, and there he was in the doorway. Nosy woman, that Sang. I’ve ordered a third bottle.`, later: `I had the green robe washed in indigo water, little Sovereign. It’s ruined. I look like a pond. I’m extremely pleased with it.` },
            { say: "So hearts can’t be blocked?", back: `Oh, daily. But look up the nose first. It’s cheaper, and one is so seldom asked to sit up with a nose afterwards.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Leng Shuang, Su Tang */
  {
    id: "rt_queens_day",
    title: "The Queen’s Day Off",
    place: { art: "cities/qingyun_market", name: "Qingyun Border Market, on an Ordinary Day" },
    cast: ["lengshuang", "sutang"],
    hook: "The Queen orders one ordinary day, to be delivered Thursday",
    parts: [
      {
        title: "Forty-One Items",
        pages: [
          `“We have observed a washerwoman,” says Leng Shuang. “She was singing. She had nothing to sing about; We made inquiries. We wish to know what she does all day.” She’s in plain blue wool, with a basket, and looks about as ordinary as a drawn sword in a vegetable rack.\n\nThe gauntlets have stayed on. “We shall have one ordinary day. You will accompany Us, Sovereign. This person has it in hand. That is all.” This person is Su Tang. She has got it in both hands: it’s a scroll, and there are forty-one items on it, and she hasn’t slept. “Buy a radish!” she whispers to you. “That’s nine o’clock!”`,
          `It’s a lovely day at the Border Market. The radish man wishes them good morning and gives the right change. A child asks the Queen the way to the well. A grandmother says what a fine strong girl. Leng Shuang takes each of these things in with grave attention, like somebody being shown treasures. “He gave the money back,” she says to you, low. “He had no idea who We were.” It’s about then you notice the radish man’s ears.\n\nYou’ve seen them before. An hour ago they were selling her ribbon. Behind a stack of baskets he’s changing his hat; the grandmother is doing up his false moustache; and further along, the whole street seems to be checking something written on its hand.`,
        ],
        ask: `Su Tang has seen you see. “Forty cups of tea each, Sect Master,” she breathes, “I’ve hired the whole MARKET, and Cobbler Niu’s on his third hat, and she’s LOOKING at him! What do I do?”`,
        answers: [
          {
            label: "Take a part. You’ll be the rude one",
            tone: "neutral",
            warms: "sutang",
            reply: `You borrow a hat. “OY,” you say, coming round the corner with a barrow. “Mind out, Blue! Some of us have got work to do!” The whole market stops breathing. Leng Shuang turns about. You haven’t seen that look since the last time someone declared war on her.\n\nThen something quite different comes up behind it. “We were here first,” she says, trying it out. “Were you, now?” “We were. You may go round.” You go round, grumbling. She watches you all the way to the corner. She’s pink with triumph.`,
          },
          {
            label: "“Send them home. Just walk with her.”",
            tone: "righteous",
            warms: "sutang",
            reply: `“But then anything might happen!” says Su Tang. You go on looking at her. “...Oh,” she says, and makes a sign behind her back. It passes down the street from hand to hand. The grandmother takes off her shawl and is a groom of twenty.\n\nBy the time you’ve gone fifty paces the crowd has thinned out to the few who really live there, and they’re not nearly so well rehearsed. A man goes by carrying a pig. He does not wish anybody good morning. Su Tang walks on tiptoe.`,
          },
          {
            label: "Take the Queen down the wrong street",
            tone: "demon",
            warms: "lengshuang",
            reply: `“What’s down there?” asks the Queen. “I’ve no idea,” you say, and take her elbow. Behind you there’s a small shriek. Nobody has painted or paid for Tanner’s Lane. It stinks. Two women are having a row across it out of upper windows, about a pot.\n\nThey ask the Queen for her opinion. It’s a sound one, and fair, and both of them turn on her at once. She comes out at the far end with her hair coming down. “They told Us to mind Our own business,” she says in wonder.`,
          },
        ],
      },
      {
        title: "Painted Leaves",
        pages: [
          {
            by: 0,
            say: [
              `It’s Cobbler Niu who does for them. He’s in his fourth hat, he’s being a scholar, and his moustache drops off into her basket. Leng Shuang takes it out. She regards it, and then him, and then the street, and one by one the hats come off. “You are the radish man,” she says.\n\nNo one dares to speak. She holds out the small wet moustache to Su Tang, on one steel finger, and waits. Then she turns to you. “And you,” she says. “Were you also forty cups of tea?”`,
              `It’s all going well, and that’s what does for it. The few who are left are too shy to look at her. In the quiet the Queen walks round a corner, and there, on the steps of the well, sit thirty people with their hats off, sharing out a bag of coins.\n\nThe child who’d asked the way to the well is sitting on it. She’s got a pipe, and she is, seen closely, a rather small man of forty. Nobody can think of a thing to say. “We see,” says Leng Shuang.`,
              `It was only a matter of time. “In that lane,” says the Queen slowly, “no one was kind to Us.” She stops in the middle of the square. She looks at the radish man, who’s now selling eels. She looks at the grandmother’s boots.\n\nYou can see the whole morning turn over in her mind, one piece at a time, and show its other side. She holds out a gauntlet, not to you. Su Tang puts the scroll into it. “Item nine,” reads Leng Shuang. “ ‘An old lady admires her.’ ”`,
            ],
          },
          `She isn’t angry. It would be easier. “When We were nine years old,” she says, “We were taken to see Our people. They were all very happy. It was the eleventh month, and there were leaves on the trees.” She rolls up the scroll. “Someone had tied them on with thread. I went back at night to look.”\n\nSu Tang has gone as flat as a plate. “I wanted it to be nice for you,” she says. “That’s all. I didn’t know how it went, so I made it nice.” And at that moment, without having consulted anyone, it rains. You fetch up, all three, in the first open door: a noodle shop, packed to the walls, with one very large woman in it, up to her armpits in dirty bowls.`,
        ],
        ask: `This is Widow Pan. She has never seen any of you before, and doesn’t think much of it. “You three! You’re dry! There’s two hundred bowls there. Who’s washing, who’s drying, and who’s going to stand about being tall?”`,
        answers: [
          {
            label: "Roll up your sleeves. You wash",
            tone: "righteous",
            warms: "lengshuang",
            reply: `You put your arms in. You pass a bowl up behind you without looking, and there’s a pause, and then a steel finger and thumb close on the rim with infinite caution.\n\nYou hear a cloth squeak. “It is dry,” Leng Shuang announces. “Then put it with the others.” “Where are the others?” “That’s the first.” Su Tang begins, weakly, to laugh. She takes the bowl from the Queen of Frostveil and sets it on the shelf, and holds out her hand for the next one.`,
          },
          {
            label: "“She’s my cousin. Never seen a bowl”",
            tone: "neutral",
            reply: `“What, never?” says Widow Pan, staring. “She’s from the north,” you say. “They eat off the ice.” The Queen’s eyebrows go up a very little. She draws herself to her full height. “It is true,” she says to Widow Pan. “We are extremely poor.” Widow Pan’s whole face changes.\n\nShe wipes her hands. She takes Leng Shuang by the wrist, gauntlet and all, and leads her to the tub. “Now, that’s a bowl, love,” she says, loud and slow. “You go round and round. That’s it! Ooh, look at her!”`,
            warms: "sutang",
          },
          {
            label: "“A hundred each. Loser scrubs the pot.”",
            tone: "demon",
            warms: "lengshuang",
            reply: `“We do not race,” says Leng Shuang. She takes her stand at the second tub. “At what signal do We not race?” It turns out that a gauntlet is a remarkable thing in hot water: it doesn’t feel it. She goes through them like a siege.\n\nSu Tang is on drying for both sides, shrieking the score, with a cloth in either hand and bowls stacked up her arm. All the customers have turned their stools round. You lose by nine. You may have dropped one. The pot’s the size of a bath.`,
          },
        ],
      },
      {
        title: "Eleven Coppers",
        pages: [
          {
            by: 1,
            say: [
              `By the time it’s stopped raining there are two hundred clean bowls on the shelf, and the Queen has dried every one. She did them in order of size. She has a smear of soap across the bridge of her nose, and no one has the courage to tell her.\n\nNo one spoke to her at all, except to say “Behind you,” and “Mind,” and once, “Ta, love.” She has said that over to herself several times. You can see her lips going. *Ta, love.* It appears to be giving her a great deal to think about.`,
              `Widow Pan tells the whole shop, and by the time it’s stopped raining, half the Border Market has come in to see the poor soul from the north who’d never seen a bowl. They bring her things. She’s given a bun, and a darned shawl, and somebody’s second-best spoon.\n\nShe accepts each of them with a small stiff bow. “They think that We have nothing,” she says to you. There’s soap on her nose. “They have nothing. And they gave Us a spoon.” She’s holding on to it with both hands.`,
              `You’re still head first in the pot when it stops raining. The Queen has her elbows on the rim, and tells you about places you’ve missed. She has soap on the bridge of her nose. She has been beaten on the back by three carters and called a marvel.\n\nSomeone’s bought her a cup of the bad plum spirit, and she’s drunk it. “We won,” she says. “Nobody let Us. Did you let Us?” “I did not,” says your voice, out of the pot, with real feeling.`,
            ],
          },
          `Widow Pan pays you off at the door, eleven coppers each. Leng Shuang looks at the coins in her steel palm for a good while. “We own a mint,” she says. “I have never been given one of these.” She shuts her hand on it. Then she turns to Su Tang, who is wringing out her sleeve. “When is yours?” “My what, Your Majesty?”\n\n“Your ordinary day. You know everything about them. You wrote forty-one.” Su Tang opens her mouth, and for once nothing comes out of it. “I was trying to work it out,” she says presently. Her voice is quite small and level. “I asked people. I don’t... I’m always the one with the tray, you see.”`,
        ],
        ask: `“That is not acceptable,” says the Queen of Frostveil. She holds out her eleven coppers to you. “We have an hour of daylight left, Sovereign. How is it to be spent?”`,
        answers: [
          {
            label: "Hers, on a pot of tea. Sit down",
            tone: "righteous",
            warms: "sutang",
            reply: `There’s one clean table in the window. Su Tang gets up twice and is told to sit. When the pot comes she reaches for it from sheer habit, and a gauntlet closes round the handle first. The Queen has never poured tea either.\n\nA little goes in the saucer. “There,” says Leng Shuang. Su Tang looks down into the cup. She puts both her hands round it. She doesn’t say one word until it’s empty, which the Queen, later, enters in her blue ledger as the event of the day.`,
          },
          {
            label: "By royal schedule. One item: nothing",
            tone: "neutral",
            warms: "lengshuang",
            reply: `The Queen dictates it. Su Tang takes it down, since nobody else has a pencil. “Item one. Nothing. For an hour. We shall supervise.” So the three of you sit on a wet wall over the river with your feet hanging. Su Tang fidgets for ten minutes.\n\nShe tells you who’s courting the ferryman. She reties her ribbons. Then by degrees she runs down like a top, and leans back on her hands, and a heron comes and stands in the shallows. “Is this it?” she asks at last. “We believe so,” says Leng Shuang.`,
          },
          {
            label: "“Don’t go home. Any of us.”",
            tone: "demon",
            reply: `“There is the council,” says the Queen. “At eight. There are tariffs.” “Yes,” you say. She thinks about that. “How sad for them,” says Leng Shuang. Thirty-three coppers go a long way: three skewers, a ride on a hay cart, a paper lantern that may be a cow.\n\nSu Tang’s list blows off the back of the cart, and she watches it go. At two in the morning, on the hay, the Queen is heard to sing. She has the washerwoman’s tune, note for note. She’s got the words wrong.`,
            warms: "sutang",
          },
        ],
      },
    ],
    ends: [
      "The Queen of Frostveil spent one day as an ordinary woman, and earned eleven coppers by it. With the Sovereign’s leave she laid them out on a pot of tea, and poured it herself for Su Tang.",
      "By royal decree, and in the Sovereign’s company, Leng Shuang and Su Tang sat on a wall for an hour and did nothing. A heron was present. Both ladies asked if it might be repeated.",
      "The Sovereign mislaid the Queen of Frostveil for a night, together with Su Tang and a hay cart. The tariff council waited until dawn, and passed nothing, to the benefit of all.",
    ],
    later: [
      {
        who: "lengshuang",
        talk: {
          id: "lengshuang_rt_queens_day",
          line: `We have been back to the noodle shop, Sovereign. We did not wear the crown. Widow Pan said that We were late, and gave Us a cloth. *She straightens a cuff.* We dried ninety. It was a slow night.`,
          replies: [
            { say: "She still doesn’t know?", back: `She has told Us that We ought to get a proper job. She has a nephew in cabbages. *The corner of her mouth is not quite under control.* I said that I would think about it. I am thinking about it.`, later: `Widow Pan’s nephew has been to call, Sovereign. He brought a cabbage. We received it in state. You need not look like that.` },
            { say: "And the tied-on leaves?", back: `I have forgiven them. *Quietly.* Somebody stood in the cold with thread, that a child should see something green. I had only ever thought about the lie.` },
          ],
        },
      },
      {
        who: "sutang",
        talk: {
          id: "sutang_rt_queens_day",
          line: `I still owe Cobbler Niu for four hats, Sect Master! And do you know, not ONE thing on that list was any good, and everything that went wrong was lovely. I’ve been cross about it for days.`,
          replies: [
            { say: "Have you had another day off?", back: `Half of one! I sat on the kitchen step with my shoes off, and a girl went past with a tray, and I let her. *She tucks a ribbon in, twice.* I did tell her that her spoon was slipping. You can’t stop all at once.`, later: `I had a whole one, Sect Master! I watched somebody ELSE sweep a tea house. It was heaven. I gave her a tip.` },
            { say: "The Queen likes you", back: `She sent me a teapot! In a velvet box, with a guard! And between you and me the lid doesn’t fit, it’s an awful teapot. I keep it on the windowsill where I can see it.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Dugu Xue, Ruoxi */
  {
    id: "rt_losing_to",
    title: "Somebody Worth Losing To",
    place: { art: "halls/martial_arena_3", name: "The Celestial Martial Arena" },
    cast: ["duguxue", "ruoxi"],
    hook: "Ruoxi loses badly. Dugu Xue means to help",
    parts: [
      {
        title: "Lessons in Defeat",
        pages: [
          `“She’s doing it wrong,” says Dugu Xue. You’re watching Ruoxi lose. It’s a good bout, close, and a young spearman from the Steppe has just put her on her back. Ruoxi gets up. She bows. She says, “Point yours. My left foot was late.” Then she goes to the far wall and does the same step a thousand times, and doesn’t eat.\n\n“See that? She loses as if it was a bill. Pays it. Never sits down.” Dugu Xue’s boot is tapping. “Somebody ought to teach her. How to lose something, and have it not matter. I’ve got a list. It’s all rubbish things. She can’t possibly win them.”`,
          `Ruoxi is told that it’s training, and so she comes at a run. The first thing is fishing. She’s never held a rod; she looks at the water with dislike, and a carp the size of a dog jumps out onto the bank beside her. “Is that a win?” she asks. They play cards. She’s dealt four dragons.\n\nThere is a goose-calling contest down in the yard, and she says “Goose” to it, once, severely, and all of them come. Kites; pastry; guessing the weight of the abbot. By sunset she has a crown made of paper, and a ham. Dugu Xue sits on the arena steps with her chin on her fists, like a general looking at the wrong map.`,
        ],
        ask: `Ruoxi marches up to you with the ham under one arm. “I have won nine things,” she says. “She looks worse after each of them. I do not understand the exercise. What am I to do?”`,
        answers: [
          {
            label: "“Challenge her to something hopeless.”",
            tone: "neutral",
            warms: "ruoxi",
            reply: `There’s a large grey tomcat who has the freedom of the arena wall. “First one he comes to,” you say. They sit down ten feet apart. Ruoxi holds out her hand like a sentry asking for a pass. Dugu Xue says, “Cat. Here.” The cat washes a leg.\n\nIt gets dark. Nobody wins; nobody has won anything off that cat in his life. Along towards midnight Dugu Xue says, not very loud, “I don’t mind this one,” and Ruoxi looks round at her, because it hadn’t sounded like a thing about cats.`,
          },
          {
            label: "Ask Dugu Xue why she minds so much",
            tone: "righteous",
            warms: "duguxue",
            reply: `“Mind? I don’t mind.” She picks up a pebble and throws it at the opposite wall, and it goes in. You sit down on the step beside her and don’t say anything, and you make it clear that you have the whole evening.\n\nAnother pebble. “She’ll be off to bed in an hour,” says Dugu Xue. “Lost to that spear lad at noon. Tomorrow she’ll come down and eat her porridge.” She has run out of pebbles. “I watch for it,” she says. “Every time. Don’t tell her that.”`,
          },
          {
            label: "Beat them both. At everything",
            tone: "demon",
            reply: `“Give me the list,” you say. You outfish her. You fold a kite that makes the last one look like washing. You say one word to the geese that you learned a long while ago from a very old goose, and they follow you round the yard in step.\n\nWhen it’s over you are wearing the paper crown, and Ruoxi has gone to the wall to practise calling. But Dugu Xue isn’t looking at you. She’s watching Ruoxi’s back, as narrowly as if there were going to be a test.`,
            warms: "ruoxi",
          },
        ],
      },
      {
        title: "Boots On",
        pages: [
          {
            by: 0,
            say: [
              `The cat goes home at midnight. You find you can’t sleep, and neither, it seems, can other people. There’s a light in the west barracks. The door’s open, and through it you see Dugu Xue sitting on the edge of a made bed with her sword across her knees. She’s dressed for the road.\n\nShe has her boots on, laced. Ruoxi is standing in the passage with a blanket round her, quite still. “I came to ask her about the cat,” she says to you under her breath. “She has been sitting like that for two hours. She lost at cards tonight. She is listening for something.”`,
              `It’s well after midnight when Ruoxi hammers on your door. “I went to return the ham,” she says. “You should come.” In the west barracks there’s a light. Dugu Xue’s sitting on the edge of a made bed, dressed, with her sword across her knees and her boots laced.\n\nShe isn’t doing anything. She’s looking at the door. “I asked the night guard,” says Ruoxi, in what for her is a whisper. “It is every time she loses. Cards. Dice. She sits up until it is light. He thought that it was a discipline.”`,
              `You go round by the west barracks that night to give the crown back. There’s a light. Dugu Xue is sitting on the edge of a made bed, dressed, with her boots on and laced and her sword across her knees. She is watching the door.\n\nRuoxi has got there before you; she’s flat to the wall of the passage with a blanket round her, like someone on night watch. “You beat her at nine things,” she says, barely moving her lips. “She has been like that since the lamps went out. What is she listening for?”`,
            ],
          },
          `Dugu Xue doesn’t turn her head. “Come in or go away.” You come in. “It was dark in the Tomb,” she says after a bit. “When we woke we’d all call out our names, so as to know. A hundred, the first time. If you’d lost, you didn’t call.” She might be talking about the weather. “My brother did his in a silly voice.”\n\nThe lamp hisses. “I know that’s over. I’m not stupid. It’s my feet that don’t know.” She jerks her chin at Ruoxi. “Then I came here. And there’s her. Loses on a Tuesday, flat on her back, and on the Wednesday there she is. Porridge. I’ve been trying to see how you do it.”`,
        ],
        ask: `Ruoxi’s face is working. She turns to you, stiff as a post. “I do not have words for this,” she says. “I have swords. Tell me what to do with my hands.”`,
        answers: [
          {
            label: "“Sit up with her. Other end.”",
            tone: "righteous",
            warms: "duguxue",
            reply: `Ruoxi puts on her boots. She laces them, right up, and sits down at the other end of the bed with her glaive across her knees, facing the door. “I will take the second watch,” she says. You take the floor. Nobody talks.\n\nSome time after three Dugu Xue’s head goes down, by inches, till it’s resting on a steel shoulder-plate, and Ruoxi sits as if she had been cast there until the sun’s on the wall. When Dugu Xue wakes, somebody down the passage is yelling about porridge. “Huh,” she says. “Present.”`,
          },
          {
            label: "“Show her the stockings.”",
            tone: "neutral",
            warms: "ruoxi",
            reply: `Ruoxi goes scarlet. Then she goes away, and comes back with a sack. She tips it out onto the bed: nine pairs of grey stockings, and not one that would fit a human being. “I lose at this every night,” she says. “That is number four. It has two heels. I went on to number five.”\n\nDugu Xue picks it up on one finger. “This is the worst thing I’ve ever seen.” “Yes. Hold the wool.” Towards dawn there’s a tenth. It has a thumb in it. They’re arguing about whose fault that is, and somebody’s boots are off.`,
          },
          {
            label: "“Beat her. Then walk her to breakfast.”",
            tone: "demon",
            reply: `“Now?” says Dugu Xue. “Now,” says Ruoxi, already in the doorway. They fight by moonlight on the raked sand, and it’s a real one, with nothing kept back. It takes an hour. Ruoxi puts her down by a hair with a stroke that she hadn’t had yesterday.\n\nShe stands over her, blowing. Then she sticks out a hand. “You lost,” says Ruoxi. “It is porridge. I will save you the skin.” Dugu Xue lies there looking up at the hand as if it had come down out of the sky.`,
            warms: "duguxue",
          },
        ],
      },
      {
        title: "Third Leg",
        place: { art: "cities/willow_ferry", name: "Willow Lantern Ferry, on Sports Day" },
        pages: [
          {
            by: 1,
            say: [
              `There’s a thing people say to each other now in the west barracks, when the cards have gone badly. “Second watch?” And somebody lifts up the end of a blanket. It’s nothing, says Dugu Xue. She’s been to breakfast nine days running.\n\nShe has views on the porridge. But she wants to lose something out of doors, she says, in daylight, with people looking. A proper one, to see if it holds. So on the feast day you take them both down to Willow Ferry, where they have a sports.`,
              `Dugu Xue has taken up knitting. She does it the way that she does everything, and has bent four needles. She’s losing, she tells you with satisfaction, every single night, and in the morning there it still is, on the chair, looking like a dead rat; and there she is as well.\n\nBut that’s indoors. She wants to try it in the open, she says, with people watching. So on the feast day you take the two of them down to Willow Ferry, where they have a sports.`,
              `She ate the porridge. She ate it with her back to the wall, one eye on the door, and on the second day with no eye on it.\n\nBy the ninth they had a bench. “It was only the once, though,” says Dugu Xue. “And she’s good. Anyone could lose to her. I want to lose to somebody rubbish.” She thinks it over, frowning. “With people looking.” So on the feast day you take the pair of them down to Willow Ferry, where they have a sports.`,
            ],
          },
          `It’s the three-legged race. The two finest blades in the Nine Provinces are tied together at the ankle with a hair ribbon. “What is the strategy?” says Ruoxi. “Go forward,” says Dugu Xue. They go down at the first stride. They’re overtaken by two boys, a pair of newly-weds, and the Fu sisters, who are seventy-one and seventy-four and have been doing this since before the bridge.\n\nWhen at last they arrive at the rope, on their hands and knees, there’s nobody behind them at all. The whole bank is on its feet. It’s cheering. Dugu Xue looks over her shoulder to find out who for. “Last!” bawls the ferryman, beaming, and he puts a wooden spoon in her hand. “Last eats first! That’s the rule!”`,
        ],
        ask: `They eat out of the one spoon, turn about, still tied together. “I have never been last before,” says Ruoxi. Dugu Xue’s turning the thing over. “There’s one of these and two of us,” she says. “Who keeps it?”`,
        answers: [
          {
            label: "“Whoever loses next.”",
            tone: "neutral",
            warms: "ruoxi",
            reply: `You see it stuck through a sword-belt, or standing in a boot. The rules are fierce: it has to be a real loss, and seen, and the holder’s served first at supper. The young spearman from the Steppe had it for a week, and wept when he won.\n\nRuoxi has cut a notch in the handle for each change of hands. Once you came down at daybreak, and Dugu Xue was at the table before anyone. She had the spoon in her fist and her boots off, and was shouting for porridge.`,
          },
          {
            label: "“Hang it up. Over the trophies.”",
            tone: "righteous",
            warms: "duguxue",
            reply: `There are eleven cups on the arena wall, and a jade sword. The spoon goes above them on a nail. Ruoxi puts up the notice, which has four words on it: LAST ONE EATS FIRST. The outer disciples think it’s a joke for a day or two.\n\nThen some lad who’s been knocked flat in front of everyone he knows gets it taken down and put into his hand, by Dugu Xue, who walks him to the kitchen herself. “Sit,” she tells him. “You’re here, aren’t you? That’s how it’s done.”`,
          },
          {
            label: "“Win it back. I want a turn.”",
            tone: "demon",
            reply: `So you ask the Fu sisters for a rematch. You tie yourself in the middle, a hair ribbon at each ankle. “On my word,” you say. “Whose word?” says Ruoxi. “Left!” says Dugu Xue. It’s talked of in Willow Ferry yet.\n\nThe Fu sisters had time to stop for tea. You lie there on the grass with your face in a molehill and a duellist across either leg, and what you hear is Dugu Xue, laughing; not the bark, the other one. You hadn’t known that there was another one.`,
            warms: "duguxue",
          },
        ],
      },
    ],
    ends: [
      "Dugu Xue and Ruoxi came last at the Willow Ferry sports and were given a spoon. On the Sovereign’s ruling it passed to whoever had lost most lately, and it was seldom long in one place.",
      "The Sovereign had a wooden spoon hung above the trophies of the Martial Arena. From that year whoever lost there ate first, and nobody who lost was ever left to sit up alone.",
      "The Sovereign ran a three-legged race with five legs and was beaten by two ladies of over seventy. Dugu Xue was heard to laugh, and Ruoxi recorded it as a win.",
    ],
    later: [
      {
        who: "duguxue",
        talk: {
          id: "duguxue_rt_losing_to",
          line: `Lost at dice last night. Badly. Went to bed. *She says it like a woman reporting a kill.* Took my boots off and everything. Woke up, and it was just morning. By the Tomb. Is it like that for everybody?`,
          replies: [
            { say: "For most people. Every day", back: `And they don’t say! They just walk about! *She shakes her head.* I’d have told people. I’d have gone door to door. My brother would’ve liked it. He was a slug in the mornings.`, later: `Lost again, Sovereign. Skittles. Slept like a dead man. ...Not like a dead man. You know what I mean. Slept.` },
            { say: "Your feet have learned", back: `Left one has. The right’s still got its doubts. Ruoxi says that’s also my trouble in the low guard. Ha!` },
          ],
        },
      },
      {
        who: "ruoxi",
        talk: {
          id: "ruoxi_rt_losing_to",
          line: `I had been doing it wrong. She was right, for the wrong reason. I lose, I practise, I do not eat. She thought that I was showing her how to live. So now I eat. She is watching.`,
          replies: [
            { say: "Do you mind being watched?", back: `No. I stand straighter. *She considers the floor.* I came to porridge every day because it was porridge. I did not know that someone was counting on it. I am never late now.`, later: `She was not at breakfast. I went to her room with a sword. She had overslept. I have never been so pleased with anybody.` },
            { say: "How is the knitting?", back: `Number ten has gone to a good home. The cat has it. He is inside it. It is the first one that has fitted anybody.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Yan Ming, Han Feng */
  {
    id: "rt_cracked_bell",
    title: "The Bell That Cracked",
    place: { art: "moments/ironback_ravine", name: "The Temple at Red Millet, Below Ironback" },
    cast: ["yanming", "hanfeng"],
    hook: "A temple wants its bell mended. Nobody else does",
    parts: [
      {
        title: "Clank",
        pages: [
          `Abbot Jingtan covers his ears just before sunset. “I do beg your pardon,” he says, and a novice swings the beam. The great bell of Red Millet says *clank*. It’s the noise of a cook dropping a pan lid downstairs. “Every evening,” says the abbot faintly. “For ninety years. And the Prefect’s coming on the fifteenth, for the bicentenary.”\n\nYan Ming is already up the ladder with her cheek against the bronze. She raps it with Auntie, low, high, low. “There’s your trouble! Crack up the side as long as my arm. It’s good metal, mind. We’ll drop her, break her up, pour her fresh. Ten days. She’ll sing like a lark!” The abbot could kiss her.`,
          `Next morning the ropes are gone. All of them; and the pulley. The oxen that were to pull the sledge have gone lame, every one in the same foot. The charcoal is wet. “Funny, that,” says Han Feng, who has come along for the sake of the millet wine and has been sitting outside the shop with it since breakfast.\n\n“I’ve been here fifteen minutes, and four people’ve told me that there’s fever in the temple.” Yan Ming plants her fists on her hips and looks down the street. Sixty people have become extremely busy. An old woman is sweeping the same step again and again. She’s sitting on a pulley.`,
        ],
        ask: `“I’ve got a paid job, and a whole village has nicked my ropes,” says Yan Ming. She’s half laughing, and a bit hurt. “Folk like a new bell, Sovereign! What’ve I done?”`,
        answers: [
          {
            label: "Ask the old woman on the pulley",
            tone: "righteous",
            warms: "yanming",
            reply: `She’s Granny Dou, the midwife, and she holds out for quite a while. “There’s bells you can’t tell apart,” she says. “In the fog, on that hill, you can hear five temples. Ding, ding, ding. There’s only the one goes clank.”\n\nShe sniffs. “My man walked home on it for forty years, drunk as a wheel. The goats come in to it. I turn the babies on it. And that poor soul in there wants to go and make it *nice*.” She gets up off the pulley, and holds it out, looking the other way.`,
          },
          {
            label: "Ring it at midnight, by hand",
            tone: "demon",
            reply: `“You’ll wake the whole place, kid,” says Han Feng, taking the other end of the beam. *Clank. No shutter bangs. Nobody swears. You hear a door open down the street, and a man’s voice call out, sleepy and quite contented, “That you, love?” and someone answer him.\n\nA dog turns round and lies down again. Out on the black hillside, bells start to come towards you, dozens of little ones. It’s the goats. Yan Ming stands in the tower with her mouth open. “They think it’s time to come home*,” she says.`,
            warms: "yanming",
          },
          {
            label: "Announce the job is off. Watch",
            tone: "neutral",
            warms: "hanfeng",
            reply: `You say it to Han Feng, in a carrying voice, over the millet wine. The oxen are cured within the hour. By noon you have been given a cheese, two hens and a pair of drawers. They’re all talking now.\n\nIt’s the only bell on the hill that you can tell from the others in a fog. The goats know it. “I came home from the wars to that,” says the old man. “Forty miles off, I thought I heard it. I couldn’t have, but I did.”`,
          },
        ],
      },
      {
        title: "Under the Lip",
        pages: [
          {
            by: 0,
            say: [
              `So Yan Ming goes up again to have another look at it, without the hammer. She lies on her back underneath with a lamp on her chest, whistling the song about the miller. You hear her go through six verses.\n\nIn the seventh she stops. “Sovereign,” she says, in quite a different voice. “Come here a minute, will you? Bring your eyes.” You crawl in beside her. The bronze hangs over the two of you like a night. Granny Dou has come as far as the ladder, and is holding it steady.`,
              `She doesn’t go to bed after that. You find her at sunrise lying flat on her back underneath the thing with a lamp on her chest and one hand spread on the metal. “I never asked it,” she says. “I just knocked on it and told it what it was. Da’d have had my hide.” Then the sun gets in under the rim.\n\nShe has stopped talking. She licks her thumb and rubs at a place on the inside of the lip, and rubs again. “Sovereign,” she says. “Bring your eyes over here.”`,
              `Yan Ming’s the last to come round. She has eaten the cheese, and she’s still sore. “It’s a flaw,” she says. “It’s all very well, but it’s a *flaw*. If I leave that, what am I for?” She takes the lamp and goes up by herself to say goodbye to it.\n\nWhen she’s been gone an hour you go after her. She’s lying on her back underneath, not whistling. “Get down here,” she says. “Bring your eyes. Tell me I’m not seeing things.”`,
            ],
          },
          `There’s a mark punched into the bronze: a little hammer with a notch in its head. “That’s Da’s,” says Yan Ming. Next to it is a date, thirty years back, and some words, scratched small and square. Sent for to mend this. Nothing wrong with it. She laughs, and then has to wipe her nose. “He never told me! He had a listen, and went home!”\n\nHan Feng has squeezed his head in under the rim, and he isn’t laughing. He puts one thick finger at the end of the crack. Her father had scored a neat line there, to show how far it went. The crack is two inches past it. “How long’s it got, lass?” Yan Ming measures it. “A year,” she says. “If we get a hard frost, less.”`,
        ],
        ask: `“If I leave it, it’ll come down on some poor lad’s head,” she says. “If I melt it, it’ll be lovely, and they’ll none of them find their way home. Da got the easy year. What do I do?”`,
        answers: [
          {
            label: "“Bore it. Right at the tip.”",
            tone: "demon",
            warms: "yanming",
            reply: `“Drill a hole in it? In a cracked bell?” She stares at you. You’ve seen it done once, to a temple gate that isn’t there any more. “A crack’s like a rumour,” you say. “It needs a sharp end to go on.”\n\nYou can see it catch in her, like tinder. “Give it a round one, and it’s got nowhere to *go*! Oh, you clever, awful man!” There’s the one chance. Han Feng holds the lamp. She spits on the bit, puts her weight on it, and shuts her eyes so that she can hear.`,
          },
          {
            label: "“Tell them. It’s their bell.”",
            tone: "righteous",
            warms: "hanfeng",
            reply: `So she tells them, that night, in the temple yard, straight out. No one makes a sound. Then Granny Dou goes away and comes back with an iron pan lid. She lays it on the ground at Yan Ming’s feet. “You could put a belt on it,” she says. “Like a barrel.” The next is a ploughshare, and then a helmet from the war.\n\nBy midnight the heap’s as high as your chest. Yan Ming walks round it with her lip trembling. “That’s a hoop,” she says. “That’s a hoop and a *half*.”`,
          },
          {
            label: "“Cast it again. With the crack in.”",
            tone: "neutral",
            reply: `“On *purpose*?” she says, and it’s a cry from the heart. Four generations of Yans have lived and died trying not to. “Could you?” “Could I! I’ve done eleven since Da went, and I never even tried!” It’s out before she knows. She goes red under the soot.\n\nHan Feng looks tactfully at the ceiling. “Eleven,” you say. “Then there’s nobody else alive who’s so well qualified.” Yan Ming opens her mouth, and shuts it. Then slowly, like a banked fire when the door’s opened, she starts to grin.`,
            warms: "yanming",
          },
        ],
      },
      {
        title: "The Fifteenth",
        pages: [
          {
            by: 1,
            say: [
              `The bit went through on the stroke of three in the morning, and the bronze gave a sort of sigh. She has had her ear to it for a week since then. It hasn’t moved by a hair.\n\nThere’s a neat round hole at the end of the crack that you could stop with a pea, and Han Feng claims it whistles in an east wind. On the fifteenth the whole of Red Millet is packed into the yard in its best clothes, and the Prefect has come, with six clerks. She looks as if she’d been starched.`,
              `She forged it in four days, out of everything they had. It goes round the shoulder of the bell like an arm: you can still make out a bit of ploughshare, and the rim of the pan lid, and half a character off somebody’s gate.\n\nPeople keep coming up to find their piece. On the fifteenth the whole of Red Millet is packed into the yard in its best clothes, and the Prefect has come, with six clerks. She looks as if she’d been starched.`,
              `It took three goes. The first came out perfect, and Yan Ming swore at it till the novices were sent indoors. The second one was worse: it sang. “I can’t do it if I’m *trying*,” she wailed. So on the third Han Feng told her the one about the general’s horse, just as she poured.\n\nClank. She wept for joy. The piece with her father’s mark is let into the new lip like a patch. On the fifteenth all of Red Millet is packed into the yard, and the Prefect’s come, with six clerks. She looks as if she’d been starched.`,
            ],
          },
          `The abbot makes a speech. He can’t look at the beam. It swings. *Clank.* The six clerks wince as one. The Prefect’s face doesn’t change at all. In the silence there’s a pattering, and then a jingling, and then a hundred and forty goats come through the temple gate at a trot, because it has rung, and so it must be evening.\n\nThey go by on both sides of the Prefect. One of them eats her speech. She watches it out of sight. “They come when it’s rung?” she says. “They all do, my lady,” says Granny Dou. Something is happening to the starch. The Prefect puts up her fan, too late. It’s a snort, like a carthorse, and it sets off the clerks.`,
        ],
        ask: `Afterwards Yan Ming’s under the bell again, with a punch in her fist. There’s a smooth place beside her father’s mark. “I ought to put something,” she says. “What do I put, Sovereign?”`,
        answers: [
          {
            label: "“Your own mark. Next to his.”",
            tone: "righteous",
            warms: "yanming",
            reply: `She hits it once. There are two little hammers now under the lip where nobody will ever see them, one with a notch and one with a flower that’s gone rather wrong. “He’d have said it wasn’t straight,” says Yan Ming.\n\nShe keeps her hand flat over the pair of them. Then she shuffles round in the dark, and there’s soot on your collar, and she gives you a hug that lifts you off the ground and knocks your head on the bronze. It says, very softly, *clank*.`,
          },
          {
            label: "“‘Looked again. Still nothing wrong.’”",
            tone: "neutral",
            warms: "hanfeng",
            reply: `She laughs so hard that she has to be helped out for air. Then she gets back under and cuts it, square and small, to match, with the date. “There’s room below,” says Han Feng, who has his head in. “For the next one.” “What next one?”\n\n“There’ll be some lass comes in thirty years with a hammer, thinking she knows it all.” Yan Ming thinks about her. You can see that she likes her already. She reaches up again and adds, right at the edge, a very small arrow, pointing to the wine shop.`,
          },
          {
            label: "“Nothing yet. Go and fetch your eleven.”",
            tone: "demon",
            reply: `She goes quite white. They’re under a sheet behind the coal, those eleven; she’d thought that nobody knew. “There are five temples on this hill,” you say, “and you can’t tell one from the next.” It takes three wagons. One goes *bonk*.\n\nOne of them sounds like a duck. They’re hung all down the valley, one to a village, and on a night of fog you can walk home by the noises. “Listen to that,” breathes Yan Ming, on the hill, holding on to your arm. “That’s *horrible*. Da’d have cried.”`,
            warms: "yanming",
          },
        ],
      },
    ],
    ends: [
      "The cracked bell of Red Millet was saved for its goats. Yan Ming, in the Sovereign’s company, set her mark beside the one her father had left there when he found nothing to mend.",
      "The Prefect’s report on the bicentenary of Red Millet runs to one line, that the bell was in order. The Sovereign had read the same under its lip, in two different hands.",
      "The Sovereign had eleven spoiled bells brought out from behind a coal heap and hung down one valley. No two sounded alike, and nobody in those parts was ever lost in fog again.",
    ],
    later: [
      {
        who: "yanming",
        talk: {
          id: "yanming_rt_cracked_bell",
          line: `I keep thinking of Da, on that road home with his tools all clean. He’ll have got no money for it. Mam’ll have gone up like a chimney! And he never said. He only used to laugh sometimes, over his soup.`,
          replies: [
            { say: "He knew what he was for", back: `He did, didn’t he? I always thought that it was the perfect ones. *She turns her big hands over and looks at the backs.* I’ve done some bad work since he went, and I’ve hidden it. I’m giving that up, I think.`, later: `I put one of my bad ones up over the forge door. The lads ring it for dinner. It goes “blap”. I’m ever so fond of it.` },
            { say: "How’s Red Millet?", back: `Clanking! I had a letter. Granny Dou says the abbot’s took his fingers out of his ears. He’s got a goat of his own now. Calls it Prefect.` },
          ],
        },
      },
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_rt_cracked_bell",
          line: `Went back for the wine, kid. Fog came down on me. Couldn’t see my own gourd. Then there’s that ruddy bell. Clank. *He grins into his cup.* I walked straight in at the shop door.`,
          replies: [
            { say: "Straight in? In a fog?", back: `With my eyes shut! Goats all round me. They think I’m one of them. *He taps the gourd.* You know, I like a thing that’s got a crack in it and still turns up for work.`, later: `Granny Dou’s asked me was I a breech. I said I’d have to write to my mother. She says it’d explain the knee.` },
            { say: "You knew it wouldn’t last", back: `I’ve seen a lot of things that looked sound, kid. You learn to put your finger on the end of it, and see if it’s moved. She’d have got there. I’ve just had more practice at being gloomy.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Mei Ying, Su Tang */
  {
    id: "rt_thirty_earrings",
    title: "The Thief and the Housekeeper",
    place: { art: "halls/grand_gate_3", name: "The Grand Mountain Gate" },
    cast: ["meiying", "sutang"],
    hook: "Thirty earrings are missing. Su Tang has a list",
    parts: [
      {
        title: "Thirty-One Items",
        pages: [
          `The list is four feet long, ruled in red. “Thirty-one thefts since the plum blossom, Sect Master!” says Su Tang. “Date, place, owner, what it’s worth in cups of tea, and what she said when she found it gone, some of which I’ve had to put in dots.” She unrolls it across your desk. Earring, jade drop, one.\n\nEarring, silver, one. Earring, one. Never two. “And everyone KNOWS who it is, and everyone’s too fond of her to say, and I can’t write ‘everyone knows’ in the column for EVIDENCE!” A voice says, from the top of your bookcase, that it’s beautifully ruled. A tail hangs down. It’s been there for some time.`,
          `“Thirty,” says Mei Ying. She pours herself down off the bookcase and leans over Su Tang’s shoulder to read, purring faintly. “Oh, I remember her, she had a cold. That was a windy one. You’ve such a neat hand, darling.” Then her finger stops. The purr stops too. “What’s this? Thirty-one. ‘Gold ring, plain. Cook Bo. His wife’s.’ ” She straightens up.\n\nYou’ve seen her accused of murder with less offence. “That isn’t mine. A ring! A *dead woman’s* ring! What does he take me for?” “A thief?” says Su Tang. “A thief of EARRINGS!” cries the nine-tailed terror of the Velvet Abyss. “ONE! I have *standards*!”`,
        ],
        ask: `Su Tang looks at the list, and then at the fox. For the first time, she seems unsure of her sums. “If it wasn’t her,” she says to you, “then who’s been borrowing our thief?”`,
        answers: [
          {
            label: "Send the thief to catch the thief",
            tone: "neutral",
            warms: "meiying",
            reply: `“You want *me* to go creeping about people’s rooms,” says Mei Ying, “with *permission*?” She sounds quite faint. “And me with her, to write it down,” says Su Tang firmly. They go off down the corridor together.\n\nYou can hear them all the way to the stairs. “You walk like a horse, darling.” “You’re meant to KNOCK!” “Why?” There’s a pause. “I don’t know,” says Su Tang’s voice, struck by it. “I’ve got such a lot of doors I’d like to have not knocked on.”`,
          },
          {
            label: "Take Cook Bo a cup of wine",
            tone: "righteous",
            warms: "sutang",
            reply: `He’s peeling a turnip, and goes on until there isn’t any turnip. You pour. You say that you were sorry to hear about the ring. Cook Bo nods. He’s sixty, a slow, decent man. “She had it off her mother,” he says.\n\nThen he looks at Su Tang, who is standing behind you with her pencil ready and her eyes shining with sympathy. His face goes a dull, dreadful red. “You’ve not been troubling to look for it, miss?” he says. “I’d not want anyone to look.”`,
          },
          {
            label: "Post a reward. A shocking one",
            tone: "demon",
            reply: `A thousand spirit stones, on the kitchen door, for the return of one plain ring and no questions. By noon you’ve been brought sixty-four rings, a bracelet, and a curtain hook. Su Tang tries them all against the description.\n\nMei Ying lies along the top of the dresser and says “Brass” to each in turn, in a voice of pain. But what she’s looking at is Cook Bo. He has read the notice nine times, and he looks like a man watching his own house go past him down a river.`,
            warms: "meiying",
          },
        ],
      },
      {
        title: "The Loft Over the Gate",
        pages: [
          {
            by: 0,
            say: [
              `They have it in an hour. It’s in the pawnshop at the bottom of the hill with a ticket on it. Cook Bo’s name, his own thumbprint. His nephew had got into debt. “He couldn’t say so,” says Su Tang. She’s sitting on the pawnshop step, with the ring in her palm.\n\n“So he put it on my list. He thought, who’d notice one more?” She’s a long way from cross. Mei Ying says that she’ll take it back herself tonight, through his window, and nobody need say anything. She adds that she’s never in her life put a thing *back*, and that she feels peculiar.`,
              `“He’s pawned it,” says Su Tang, as soon as the door’s shut. “I know that red. I’ve been that red.” It was for a nephew, and some dice. He couldn’t bear to say it, and there was the list, and everyone knew that there was a thief. By evening it’s been bought back.\n\nIt’s Mei Ying who takes it, in through his window, without being asked; he’ll find it in the flour. “I’ve never in my life put a thing *back*,” she says, coming home over the wall with white hands. “I feel most peculiar. Don’t look at me.”`,
              `He comes to you that night in his good coat. He’d pawned it. There was a nephew, and some dice. He could not bring himself to say so, and everyone knew that there was a thief. “And I’ve let you put up a thousand stones, sir,” says Cook Bo to his boots.\n\nBefore you can answer, something drops off the lintel into his hand. It’s plain, and gold, and warm. “It was only ever down at the pawnshop,” says Mei Ying, upside down, crossly. “Next time you blame me for something, darling, *ask*. I may be busy.”`,
            ],
          },
          `So that’s thirty-one struck off. But a fox has walked across a good deal of flour, and Su Tang’s nothing if not thorough. You follow the prints up a ladder into the loft above the great gate, where the lanterns are kept. Under the window there’s a long beam, and in it a row of nails. On every nail there’s an earring, without a speck of dust on it.\n\nSu Tang holds up the lamp. “That’s the seamstress,” she says. “That’s the girl who takes the letters. That’s Auntie Xu, with the cart.” Her voice slows down. “That one’s mine. I’d thought it went down the sink.” She turns round. “They all go out,” she says. “It’s everyone who goes out of the gate.”`,
        ],
        ask: `Mei Ying is sitting on the sill with her one real tail wrapped tightly round her feet. She isn’t purring. “Well,” she says, not looking at either of you, “now you’ve found it. What are you going to do?”`,
        answers: [
          {
            label: "Sit on the sill. Say nothing",
            tone: "righteous",
            warms: "meiying",
            reply: `There’s just about room. “In the warren,” says Mei Ying after a time, “when you went out, you left something on the root by the door. A bead; a bone. You took it off again when you came in. My mother used to run her nose along it, last thing.”\n\nHer voice is quite plain. “I was late, the night that it burned. There were nineteen things on the root.” “If I’ve got one of a pair,” says the fox, “they’ll always come back for it. Won’t they?”`,
          },
          {
            label: "“Take the pair, and they’d not notice.”",
            tone: "demon",
            reply: `You flick the nearest; it swings. “You don’t want the earring. You want them to come and look for it.” She shows you her teeth.\n\nThen she doesn’t. “In the warren we left something on the root by the door,” says Mei Ying, quite plainly. “Going out. You took it off when you got home, so my mother’d know.” The earring swings slower. “I was late, the night that it burned. There were nineteen things on the root. I waited for anyone to come and take one.”`,
            warms: "meiying",
          },
          {
            label: "Take out Su Tang’s list. Turn it over",
            tone: "neutral",
            warms: "sutang",
            reply: `“That’s PRIVATE!” says Su Tang, and it’s too late. There’s writing on the back, very small. Auntie Xu, out Tues., due Weds. noon. Letters girl, late, watch for. Seamstress, back, wet feet. There are months of it. Mei Ying reads it from top to bottom. “You do it with a *pencil*,” she says.\n\nAfter a while she tells you both about a root by the door of a burrow, where you left a bead when you went out; and about a night when she was late, and there were nineteen things on it that nobody ever came for. Su Tang moves over on the beam.`,
          },
        ],
      },
      {
        title: "Auntie Xu Is Late",
        pages: [
          {
            by: 1,
            say: [
              `Nothing’s settled that night. But Su Tang takes to going up the ladder after supper, with a rug. She says that she’s doing an inventory. So it’s the two of them who are at the window, ten days later, when the rain comes in, and it’s the two of them who come and shake you awake. “There’s one still up,” says Mei Ying.\n\nShe’s got it in her fist. It’s a little tin fish. “It’s Auntie Xu’s. She was due at noon.” “It’s probably nothing,” says Su Tang, who’s already got her boots on.`,
              `Nothing’s settled that night. But next day Su Tang carries up a cushion, and says that it’s for the lanterns. And ten days later, in the small hours, in pouring rain, your door bangs open and there they both are.\n\nMei Ying has something in her fist: a little tin fish. “I’m not being sentimental,” she says. “It’s been on its nail since noon. She’s *never* late.” “Auntie Xu,” says Su Tang, “with the cart,” and throws your boots at you. She’s hit you with one.`,
              `Nothing’s settled that night. But after that the list goes up the ladder of an evening, and they do it together, one with the pencil and the other with the nails. “Letters girl.” “In. Muddy.” “Seamstress.”\n\n“In. In *love*.” And ten days later, in pouring rain, they’re standing by your bed at two in the morning. The fox has a little tin fish in her fist, and the housekeeper has a page with one line on it not crossed out. “Auntie Xu,” they say. “With the cart.”`,
            ],
          },
          `You go down the mountain at a run, a lantern each. Mei Ying’s ahead with her nose up. There is the cart, tipped over by the ford, with its axle gone, and the river’s coming up round the wheel; and there on the top of the load, under an umbrella, with a hen in her lap, sits Auntie Xu, sixty-six, extremely annoyed. “I said to the hen, somebody’ll be along,” she tells you.\n\nAt the gate she puts up a hand to her ear, and clicks her tongue. “And I’ve only the one of my fish on,” she says. “I had to come home. The other one’s here somewhere.” Mei Ying makes a small sound and becomes very busy with the hen.`,
        ],
        ask: `Up in the loft the tin fish comes down from its nail, and leaves a gap. They look at you, a thief and a housekeeper, wet through. “Well?” says Mei Ying. “Do I give them all back?”`,
        answers: [
          {
            label: "“Hooks. By the gate. For anyone.”",
            tone: "righteous",
            warms: "sutang",
            reply: `Su Tang has the board up by noon, two hundred hooks, ruled in red. People just hang something there on their way out: a thimble, a key, a sock. You take it off again when you come in. Nobody says what it is for.\n\nA new recruit asked once, and Cook Bo told him that it was so the fox could count. She does it last thing at night, trailing along the wall with one finger out. She says that it’s in case there’s anything worth taking. She has never touched one.`,
          },
          {
            label: "“No. Let them wonder.”",
            tone: "neutral",
            warms: "meiying",
            reply: `So it goes on. The earrings vanish, one at a time; the whole mountain grumbles about it, and rather enjoys it. The list gets longer. If anybody asks, then the housekeeper’s inquiries are at a delicate stage.\n\nBut some nights there’s a light over the gate, and up the ladder you would find the thief and the investigator with their feet on the sill, sharing egg tarts, and looking down the road. The thirty-first nail’s in use now. It has a pencil stub on it, tied up with ribbon.`,
          },
          {
            label: "Hang your own seal ring there",
            tone: "demon",
            reply: `You pull it off your finger. It’s the great seal; it’s holding up several treaties. You hang it on the bare nail at the end. “I’m out of that gate more than anyone,” you say.\n\nSu Tang’s eyes are like saucers. “You’d have to come back for that,” says Mei Ying slowly. “Every time. You couldn’t so much as order a *lunch*.” “No,” you agree. She looks at it hanging there. Then she turns about and puts her forehead against your shoulder, quite hard, like a cat, and stays. “Villain,” she says into your coat.`,
            warms: "meiying",
          },
        ],
      },
    ],
    ends: [
      "The matter of the thirty earrings was closed for lack of evidence. The Sovereign had a board of hooks put up at the Grand Mountain Gate, where whoever went out might leave a thing to come home to.",
      "The Sovereign’s court never did catch its earring thief. The housekeeper’s inquiry went on for years, by lamplight, in the loft above the gate, with egg tarts.",
      "It was remarked that whenever the Sovereign left the mountain he went without his great seal. It hung on a nail over the gate beside thirty earrings, and he always came back for it.",
    ],
    later: [
      {
        who: "meiying",
        talk: {
          id: "meiying_rt_thirty_earrings",
          line: `That tea-girl of yours has asked me to teach her to go in at a window, darling (I said no). *A pause.* She got stuck. I’ve had to tell people that the curtain was always like that.`,
          replies: [
            { say: "You’ve made a friend", back: `I’ve made an *accomplice*. *Her ear flicks.* She came up the ladder last night with a rug, and didn’t ask me one thing. She counted, and I looked. ...Two hundred years I’ve done that by myself. It’s quicker with two.`, later: `All in by nine last night, little villain. Every single one. I didn’t know what to do with myself. I went to sleep.` },
            { say: "And mine? What did you take?", back: `Yours? Oh, darling, I took a button off you the first week. You’ve never noticed. Third one down. You always do come back in the end, looking for something.` },
          ],
        },
      },
      {
        who: "sutang",
        talk: {
          id: "sutang_rt_thirty_earrings",
          line: `Best list I ever made, Sect Master, and the only one I’ve got to keep in my stocking! And I went and lent Cook Bo’s nephew a mop. He’s working it off. He’s hopeless. I check that he’s in at night.`,
          replies: [
            { say: "You were watching the gate too", back: `Well, somebody has to! *Not fast at all:* At the tea house I’d be out till all hours with deliveries. I’d think, I wonder who’d know. I like it that people have got somebody who’d know.`, later: `She took my OTHER earring, Sect Master! She says now I’ve got to come back twice. I’ve never been so pleased to be robbed.` },
            { say: "Any luck with the thief?", back: `Inquiries are at a DELICATE STAGE. *She’s got pastry on her chin.* I couldn’t possibly say more. We had egg tarts. I mean, I had them. By myself. In the dark.` },
          ],
        },
      },
    ],
  },

  /* ================================================================ Shu Yao, Gu Wen */
  {
    id: "rt_dead_patient",
    title: "The Patient Who Had Already Died",
    place: { art: "halls/alchemy_hall_3", name: "Gu Wen’s Clinic, After Hours" },
    cast: ["shuyao", "guwen"],
    hook: "A polite ghost would like a second opinion",
    parts: [
      {
        title: "A Walk-In",
        pages: [
          `Gu Wen has his sleeves rolled down and the lamp half out when the bell goes. It’s Shu Yao, with a lantern, and somebody’s behind her. “This one is sorry for the hour,” she says. “He would not come by day. He did not like to push in front of the living.” The gentleman bows.\n\nHe’s about fifty, very neat, and you can read the label on a jar of ginseng through his waistcoat. “Ji Heng, schoolmaster,” he says. “I’m so sorry to be a nuisance. I died, you see. It’ll be twenty-one years on the ninth. I wondered if I might have a second opinion.”`,
          `Gu Wen takes his wrist; that is, he takes hold of the place where it would be, and he counts, from habit. “Hm. That’s advanced,” he says. “What did they tell you it was?” “Well, there were two physicians,” says Teacher Ji, “and they didn’t agree. One said that the medicine was boiled too long, and that was what did it. The other thought not long enough. They got quite warm about it. I was only behind a screen.”\n\nHe smiles apologetically. “It was at Cinnabar Pill Valley. A Mistress Ru, and a Master Lou.” The lamp is steady. Gu Wen’s hand, which you have seen take an arrow out of a man’s eye, isn’t. He puts it down on the desk.`,
        ],
        ask: `“They were my teachers,” Gu Wen says to you after a time. “I carried in the cup. I am not a disinterested party, Patient. Hm. Tell me what I ought to do.”`,
        answers: [
          {
            label: "“Take the history. As for anyone.”",
            tone: "righteous",
            warms: "guwen",
            reply: `It steadies him. He turns up the lamp and gets a clean sheet. Age. Trade. Onset. Teacher Ji answers it all beautifully, like someone who’s been hoping for years to be asked. Fever, nine days.\n\nA nice room with a peony. “And the young man who brought the cup had very cold hands,” he says, “and he told me that it would taste vile, but that it’d help. I thought that was so honest.” Gu Wen writes it down. He writes down the young man as well, and does not look up from the page.`,
          },
          {
            label: "“Send for the witnesses.”",
            tone: "demon",
            reply: `“They’re dead,” says Gu Wen. “So’s he,” you point out. The flame in her lantern goes from silver to a sort of thoughtful blue. “This one can ask,” says Shu Yao. “She cannot promise. They have been a long time gone, and it is a wide river.”\n\nShe folds her hands in her sleeves. “If they did leave anything in writing, it would be easier. The dead are drawn to their own hand. It is a vanity.” Gu Wen’s gone very still. “Jar labels,” he says. “They wrote on the jar labels.”`,
            warms: "shuyao",
          },
          {
            label: "Ask Teacher Ji which one he liked",
            tone: "neutral",
            warms: "shuyao",
            reply: `“Oh, dear,” says Teacher Ji. “I couldn’t choose. She was very sharp, and he was very rude, and each of them came back by themselves in the middle of the night to see if my blanket was on. They’d wait until the other had gone.”\n\nHe looks from one of you to the other. “I had the impression that they were fond of each other. I didn’t like to say so.” Shu Yao’s lantern has turned a warm colour. Gu Wen makes a small noise. You think it’s a laugh, and then you’re less sure.`,
          },
        ],
      },
      {
        title: "Nine Hours, Six Hours",
        place: { art: "cities/cinnabar_valley", name: "The Old Storeroom, Cinnabar Pill Valley" },
        pages: [
          {
            by: 0,
            say: [
              `He finishes the history at two in the morning, and reads it over, and it doesn’t say which of them killed him. “I need the jars,” he says. So the four of you are in the valley by the next night, among shelves that go up out of the lamplight, and there they are.\n\nNo one has ever thrown them away. Gu Wen lifts one down. The label has gone brown. Nine hours, as any child knows. Ru. He turns it. There’s another on the back. Six. The child was misinformed. Lou.`,
              `The storeroom’s where he remembered, and so are the jars, for nobody has ever dared to throw them away. Shu Yao walks along the shelves with her lantern held low, listening. “They are not here,” she says. “But it is warm.” Gu Wen lifts down the first.\n\nThe label has gone brown. Nine hours, as any child knows. Ru. He turns it round. Six. The child was misinformed. Lou. There are four hundred jars. Teacher Ji has clasped his hands in front of him, like somebody shown into the wrong room.`,
              `“They wrote,” says Gu Wen. “I carried it.” He says nothing else till you’re all four of you in the storeroom at the valley, by lantern light, and there are the jars. He turns one round. Nine hours, as any child knows. Ru. On the back of it: Six.\n\nThe child was misinformed. Lou. “Six years,” says Gu Wen. “I thought that it was about a root.” Teacher Ji has read them both over his shoulder. He has begun to look extremely uncomfortable, and somewhat more transparent.`,
            ],
          },
          `They get shorter as the years go on. Your light was on till four. Ru.\n\nSo was yours. Lou. And on the last jar on the bottom shelf, in a hand that shook: If it was mine that did it, I should like to have been told. Ru. There’s nothing on the back of that one.\n\nTeacher Ji is hardly there at all now. “Oh, dear,” he says. “Oh, I’m so dreadfully sorry. I’d no idea they’d minded.” He’s twisting his cuffs. “You see, I never drank it. It smelled of boots. And they’d all been so kind, I didn’t like to say. So I waited till the young man had gone, and I gave it to the peony.” He swallows. “It died too, now I think of it.”`,
        ],
        ask: `Gu Wen has sat down on the floor with the jar in his lap. “Six years,” he says. Teacher Ji looks at you in anguish. “Ought I to have mentioned it?” he asks.`,
        answers: [
          {
            label: "“Yes. Say it now. To them.”",
            tone: "demon",
            warms: "guwen",
            reply: `Teacher Ji turns pale, which takes some doing. Then he settles his cuffs and faces the shelves, like a man with a class in front of him. “Mistress Ru. Master Lou. I threw it away. It wasn’t either of you. It was a very bad fever, and you were both most attentive.”\n\nHis voice cracks. “The blanket was *always* on.” There’s no answer. But all down the wall, on four hundred jars, the labels lift a little, and lie flat again, though there’s no draught. Shu Yao’s lantern burns pure gold. “Hm,” says Gu Wen, very hoarsely.`,
          },
          {
            label: "“You were being kind. It’s all right.”",
            tone: "righteous",
            warms: "shuyao",
            reply: `“I was being *polite*,” says Teacher Ji wretchedly. “I’ve often thought that they’re not at all the same thing.” It’s Shu Yao who goes to him. “This one was polite for four hundred years,” she says. “She waited where she had been told to stand. It is a hard habit. It feels so much like goodness.”\n\nShe holds up the lantern so that he has some light to be in. “You came and rang the bell tonight. That was not polite. It was after hours.” He considers this. By degrees his waistcoat grows solid again.`,
          },
          {
            label: "“Boil it again. We’ll all taste it.”",
            tone: "neutral",
            reply: `Gu Wen looks up. Something’s catching light in there. “Both,” he says. “Nine and six.” You have a brazier going before the lamp wants oil. It’s dawn when he sets out the cups. You drink from each; so does he. It’s remarkable.\n\nIt’s like licking a cobbler. “Hm,” says Gu Wen, streaming at the eyes. “Identical.” He drinks again to be sure. “There’s no difference. There’s no difference *whatever*. Either would have cured him.” And he starts to laugh, on the floor, with his back to four hundred jars, and can’t stop.`,
            warms: "guwen",
          },
        ],
      },
      {
        title: "Cause of Death",
        pages: [
          {
            by: 1,
            say: [
              `It’s the ninth, and you’re back in the clinic. Gu Wen has shaved. He’s brought home the last jar, and it’s standing on the desk between the skull and the bad opera. He has been in a strange mood since the valley.\n\nHe told a colonel that he was sorry for the colonel’s loss. “He said it aloud,” he remarks, sharpening a pen. “It took him twenty-one years and a waistcoat. I’ve been thinking of who I might have said things to.” Shu Yao, on the patient’s stool, says nothing, very sympathetically.`,
              `It’s the ninth, and you’re back in the clinic. Teacher Ji has taken to calling. He rings the bell each time, quite hard. He told Gu Wen on Tuesday that the chair was uncomfortable, and then had to go and stand in the garden until he’d got over it. “She’s ruining him,” says Gu Wen.\n\nHe means Shu Yao, who has coached him. “He complained of my *handwriting*.” He’s brought home the last jar, and it’s on the desk between the skull and the bad opera. He keeps on moving it an inch to the left.`,
              `It’s the ninth, and you’re back in the clinic. None of you can taste anything yet. Gu Wen has written to every physician he taught to tell them that he’s been wrong about the root for fifteen years, and that so has everyone, and that they may boil it for as long as they like.\n\nHe seems to have enjoyed it. “Nine hours,” he says. “I’ve made students cry over nine hours.” He’s brought home the last jar, and it’s on the desk between the skull and the bad opera.`,
            ],
          },
          `He has the old case-book open, sent from the valley. Ji Heng, schoolmaster. Cause of death: and then two hands, one over the other, both scratched out so hard that they’ve gone through the paper.\n\nBeneath, in a third, very young and upright: *Disputed.* “That’s mine,” says Gu Wen. “I was twenty. Each of them said that it was the other one’s fault, and I could see that each of them thought it was their own. I hadn’t the courage to write that.” Teacher Ji is waiting beside Shu Yao with his hat in his hands. “This one has paper,” says Shu Yao quietly. She has two sheets of it, white, cut for lanterns.`,
        ],
        ask: `Gu Wen dips the pen. It hangs over the page. “I tell the truth for a living,” he says to you. “It’s never needed so much room. What do I put?”`,
        answers: [
          {
            label: "“The truth. Then light two lamps.”",
            tone: "righteous",
            warms: "shuyao",
            reply: `*Fever, he writes. No fault. Both physicians sat up.* He signs it. Then he does the lanterns, one name on each, and he takes trouble over the strokes. Shu Yao hangs them in the hall beneath the Scripture Tower, a hand’s breadth apart.\n\nThey burn quite steadily, one a bit sharper than the other. In the morning she sends for you. They’ve swung round on their cords in the night, and now they’re side by side and leaning in, as if there was something that one of them hadn’t caught.`,
          },
          {
            label: "“‘Politeness.’ And teach it.”",
            tone: "demon",
            warms: "guwen",
            reply: `He writes it. He looks at it for a bit, and then underlines it. It goes into the lectures the very next week, and there’s not a physician trained on your mountain now who doesn’t know the case of Teacher Ji and the peony.\n\n“First question,” Gu Wen raps out. “Not where does it hurt. What?” “Did you drink it, sir!” chorus the students. Teacher Ji sits in at the back each term, on a chair with a cushion. He’d asked for one. He’s told everybody that he asked.`,
          },
          {
            label: "Leave it. Answer the jar instead",
            tone: "neutral",
            reply: `He sees it at once. He turns over the last jar to the side where there has never been anything, and wets a clean label. He writes it small. It was not yours. It was not his. He gave it to the flower. Gu Wen. P.S. Six hours will do.\n\nHe holds his thumb there until it has dried. “She’ll be furious,” he says. “About the six.” And Shu Yao, who can hear such things, tilts her head to one side. “Yes,” she says presently. “She is. She is so pleased.”`,
            warms: "guwen",
          },
        ],
      },
    ],
    ends: [
      "A case left open for twenty-one years was closed at the Sovereign’s clinic, with no blame to anyone. Two lamps were lit for two old physicians, and by morning they had turned to face each other.",
      "Gu Wen entered politeness in his folio as a cause of death. By the Sovereign’s order it was taught to every student of medicine, and the late Teacher Ji attended the lectures.",
      "Gu Wen answered a letter on a jar label twenty years late. The Sovereign witnessed it, and Shu Yao, who was in a position to know, reported that it had been received.",
    ],
    later: [
      {
        who: "shuyao",
        talk: {
          id: "shuyao_rt_dead_patient",
          line: `Teacher Ji called on this one yesterday, Sovereign. He said that her tea was cold. He was shaking all over. She was so proud of him that she put out three lanterns.`,
          replies: [
            { say: "Was it cold?", back: `It is always cold. *Very dryly.* She is dead. But nobody has ever mentioned it before. They drink it and say how refreshing. You do, Sovereign. She has watched you swallow.`, later: `She has boiled the kettle, Sovereign. If it please you. She has no idea if it is hot. You will have to tell her the truth.` },
            { say: "What would you complain of?", back: `She? ...The draught, on the lower stair. *The light at her wrist goes a shy pink.* She has never said that aloud. It is rather like taking off a shoe.` },
          ],
        },
      },
      {
        who: "guwen",
        talk: {
          id: "guwen_rt_dead_patient",
          line: `I made her tea this morning, Patient. Mistress Ru’s. It’s vile, it always was. I used to think that he drank it as a penance. Hm. I believe now that he just wanted to have breakfast with her.`,
          replies: [
            { say: "Six years on jar labels", back: `And I carried every one, and thought what fools. *He turns the cup a quarter round.* I’ve known you some time, Patient. If I’ve anything to say to you I’ll not put it on a jar. ...You’re tolerable company. There.`, later: `You were quiet at supper, so I’ve come to ask. Out loud. What’s the matter? You see, I can be taught.` },
            { say: "Did I drink your last tonic?", back: `You gave it to the potted pine on the west landing. I’ve known since Tuesday. It’s put on four inches. I’ve half a mind to put you *both* on the course.` },
          ],
        },
      },
    ],
  },
];
