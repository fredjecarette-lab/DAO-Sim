// Tales of the Reign, part C (see ./types.ts): fourteen small stories of the court. The last seven are told after the
// main story's ending, when no thread says what anyone will be. How it ended is left open: the player chose.
import type { ReignTale } from "./types";

export const REIGN_TALES_C: ReignTale[] = [
  /* ---------------------------------------------------------------- Tie Shan, Yan Feiyan, Ling Xiao: the bridge */
  {
    id: "rt_broken_bridge",
    title: "Three Generals and a Bridge",
    place: { art: "zones/ironback_ravine", name: "Ironback Ravine" },
    cast: ["tieshan", "yanfeiyan", "lingxiao"],
    hook: "Three generals, one ravine, and nobody has ever built anything",
    parts: [
      {
        title: "Three Drawings",
        pages: [
          `The village of Stonecrop has asked Cloudpeak for a bridge. There used to be one over the ravine. It went ten years ago, and since then a sack of millet has taken two days to reach a neighbour close enough to shout at.\n\nYou sent word that you would lend a man who understood such things, and three came. Tie Shan has walked to the edge and is knocking twice on the cliff, listening. Yan Feiyan is counting the villagers under his breath. Ling Xiao has unrolled a drawing with a scale, a compass rose and a small, very correct cow.`,
          `“Stone,” says Tie Shan. “A wall lying down. Forty years, no trouble.” “And they eat what, till it’s done?” Yan Feiyan has already borrowed a rope. “Rope and planks. Millet’s over by supper, My Lord.”\n\nLing Xiao clears his throat. “The manual recommends a trestle.” He turns a page, and then another. “I should report that the chapter is entitled ‘Bridges, Destruction Of’.” Nobody speaks for a while. “How many have you built?” asks Yan Feiyan. It comes out, slowly, that between the three of them they have destroyed thirty-one bridges, and built none.`,
        ],
        ask: "“Noted,” says Yan Feiyan, and rubs his jaw. “So it’s your bridge, My Lord. Whose way do we do it wrong?”",
        answers: [
          {
            label: "“They’re hungry now. Rope, by supper.”",
            tone: "righteous",
            warms: "yanfeiyan",
            reply: `Yan Feiyan is halfway down the cliff before you finish the sentence, with a coil on his shoulder and a bun in his teeth. Tie Shan holds the other end, since he is heavier than anything nearby that could be tied to.\n\nBy dusk forty sacks have crossed, and the marshal has walked over last with his arms out, grinning like a farm boy on a gate. The headman weeps on Ling Xiao, who stands to attention until it is finished. Only one old woman, shelling beans on her step, does not cheer.`,
          },
          {
            label: "“A third each. Meet in the middle.”",
            tone: "neutral",
            warms: "lingxiao",
            reply: `It takes four days and is the most peaceful campaign any of them has ever fought. From the north comes a pier of stone you could hang a gate on. From the south comes a trestle with every peg at the regulation angle.\n\nWhere they fail to meet, by the height of a man, Yan Feiyan has strung a rope ladder. “It’s hideous,” he says fondly. The village children adore it. The goats refuse. An old woman shelling beans on her step looks it up and down, and laughs into her apron.`,
          },
          {
            label: "“Stone. We do this once.”",
            tone: "demon",
            warms: "tieshan",
            reply: `You take off your outer robe, and after that nobody else can very well keep theirs on. You split the blocks out of the cliff with the edge of your hand. Tie Shan sets them, knocks twice on each and sends back three. Ling Xiao calls the time.\n\nYan Feiyan carries, and feeds whoever slows down. In six days there is a pier on either side and a keystone waiting on its rollers. An old woman shelling beans on her step asks what it weighs. When Tie Shan tells her, she nods, as if she were working something out.`,
          },
        ],
      },
      {
        title: "Someone Folded the Rope",
        pages: [
          {
            by: 0,
            say: [
              `In the morning there is no bridge. There are planks, stacked by length at the side of the path, and on top of them the rope.\n\nLing Xiao crouches over it for some time. “An enemy cuts,” he says. “This was untied. Then it was coiled, against the lay, so that it won’t kink.” He lets a loop of it run through his fingers with something like respect. “I’ve had quartermasters for a hundred years, Sect Master, and none of them could fold a rope like this.”`,
              `In the morning the trestle lies on the bank in a tidy bundle, every peg in a bucket. The ladder hangs on a nail. The stone pier still stands, because nobody but Tie Shan could move it, but someone has chalked a small cross on the one block that holds up the rest.\n\nHe looks at it, knocks twice beside the mark, and goes a little pale. “That’s the one,” he says. “I’d not have found that myself in a week.” Ling Xiao counts the pegs. There is one more than he used.`,
              `In the morning the keystone is at the bottom of the ravine, and it has not fallen there. It has been let down on its own rollers, on its own rope, and lies on a bed of cut bracken without a chip in it.\n\nTie Shan leans over the edge for a long time. “Two tons,” he says. “In the dark. And she’s not woken a goat.” He says ‘she’, and then looks as though he wonders why he did. Ling Xiao points along the lip of the stone, where somebody has left a bean pod.`,
            ],
          },
          `So the four of you sit up in the bracken that night, and past the third bell the old woman from the step comes down the path with a lantern and a mallet. She is called Granny Pang.\n\nShe sees you, sighs, and sits on a rock. “My husband built bridges. I pulled the pins for him when one had to come out. I’ve pulled this one four times.”\n\nShe nods at the far side. “Bread never came over that bridge, my lord. Armies did. Two sons, the first lot took. The last lot had my sheep. I kept the paper.” She unfolds it.\n\nYan Feiyan makes a sound as if he has been struck. “Forty-one,” he says, before she can read. “And a gander.” From his pocket, from beneath the bun and the plum, he takes the other half of the receipt.`,
        ],
        ask: "“I came back twice with the silver,” he says. “There wasn’t a bridge.” The old woman looks from him to you. “Well, my lord? Why should I leave one standing?”",
        answers: [
          {
            label: "Pull the last pin and give it to her",
            tone: "demon",
            reply: `You climb down and draw the pin that is holding up whatever still stands, one-handed, while the timber groans and three generals step backwards together.\n\nYou bring it up to her and lay it in her lap, iron and rust and a hand’s length of your own good sense. “It goes up when you say. It comes down when you say. If anyone argues, I live on that mountain.”\n\nGranny Pang weighs the pin in her palm. “You’re not very like the last lord,” she says. She offers you a bean.`,
          },
          {
            label: "“Tell us what’s wrong with ours.”",
            tone: "neutral",
            warms: "lingxiao",
            reply: `She looks at you sharply, to see if you are being kind. Then she looks at the ravine, and cannot help herself. “Everything,” says Granny Pang.\n\nShe takes the lantern and goes along the edge pointing at it with the mallet, and Ling Xiao walks behind her with his manual turned over, writing on the blank side as fast as he can.\n\nShe has views on oak. She has views on men who trust a dry autumn. Tie Shan asks how her husband footed his piers, and she sits down again to tell him properly.`,
          },
          {
            label: "“Let him pay you before anyone decides.”",
            tone: "righteous",
            warms: "yanfeiyan",
            reply: `He has carried the silver for ten years, it turns out, sewn in a bag beneath his belt, and he counts it onto the rock by lantern light: forty-one, and a gander. His hoarse voice gives way at thirty.\n\nShe lets him finish. “You were thin,” she says. “All of you. I’d thought to be angrier.” Then she pushes one coin back across the stone. “The gander bit people. Call him half price.” Yan Feiyan laughs, and has to turn round and look at the dark for a while.`,
          },
        ],
      },
      {
        title: "Granny Pang’s Bridge",
        pages: [
          {
            by: 1,
            say: [
              `She sleeps with the pin under her pillow for three nights. On the fourth morning she walks out to the edge, raps on Tie Shan’s breastplate with it until he looks down, and says that if there is to be a bridge she will not have it done by amateurs.\n\nFrom then on she sits on an upturned bucket with the pin across her knees like a sceptre, and three generals fetch things. When Ling Xiao salutes her the first time it is by accident. After that he means it.`,
              `By noon she has rubbed out the whole of Ling Xiao’s drawing except the cow. By evening there is a new one, scratched on the cliff in chalk, and three generals are standing in front of it with their hands behind their backs like boys before a tutor.\n\n“You,” she tells Tie Shan, “are a pier. Stop trying to be a wall.” He thinks about that for the rest of the day. It is the happiest anyone has seen him with a hammer in his hand.`,
              `She buys nine sheep with the money and keeps the rest in a crock, and every morning Yan Feiyan goes up to look at them, counts nine, and comes down whistling. “If he can come back twice for a gander,” she says to you, not very graciously, “I dare say I can look at a plank.”\n\nShe looks at a plank. She throws it into the ravine. She sends Tie Shan for a better one, and by the end of the week the whole village has stopped pretending not to watch.`,
            ],
          },
          `It goes up in twelve days. Nobody’s way turns out to be wrong: there is a stone foot, and rope to guide it, and a trestle whose pegs are all at the regulation angle, because Granny Pang says that part of the book is quite sensible if you read it backwards.\n\nOn the last evening she stands with you where the deck will go. The planks are cut and waiting. “It only wants the top,” she says. “And that’s the part that settles what comes over it.” The three generals are listening so hard that none of them is blinking.`,
        ],
        ask: "“So what sort of bridge is it, Sect Master?” asks Tie Shan. “Before we nail it down.”",
        answers: [
          {
            label: "Narrow. Two people and a goat",
            tone: "righteous",
            warms: "tieshan",
            reply: `So it is made exactly wide enough for a woman with a basket to pass a man with a goat, provided that both of them say good morning. A column of soldiers would have to cross it in single file, being polite.\n\nLing Xiao works out that it would take an army of three thousand until the day after tomorrow. “It’s the best defensive work I’ve ever seen,” he says, awed. Tie Shan goes over first. It holds him. In the middle he stops, knocks twice on the rail, and says good morning to nobody at all.`,
          },
          {
            label: "Broad, with a pin on her doorstep",
            tone: "neutral",
            warms: "lingxiao",
            reply: `A cart can cross it, and a wedding, and a flock. But under the south end there is one oak pin on a long cord, and the cord runs up the path, over a pulley and in at Granny Pang’s kitchen window, where it ends in a wooden handle beside the salt.\n\nAny army that wants to use her bridge may come in first and ask. Ling Xiao drafts the regulations. They are one line long. She has already trained up a girl of twenty with strong arms and a suspicious nature, to have the handle after her.`,
          },
          {
            label: "Wide as a road, with our names on it",
            tone: "demon",
            warms: "yanfeiyan",
            reply: `You have it built wide enough for eight abreast, since you will not have Stonecrop live small on account of other men’s manners. On the first post you cut your own name with one finger. Under it go three more: a captain’s, a marshal’s, a cloud marshal’s.\n\nAnyone who wants to march over it has your leave to try. “That’s four of us standing on it, then,” says Yan Feiyan, running his thumb over the letters. “For good. Not a bad posting.” Granny Pang makes you add the gander.`,
          },
        ],
      },
    ],
    ends: [
      "Three generals who had destroyed thirty-one bridges built one at Stonecrop, too narrow for any army. The Sovereign ruled that whoever met upon it must say good morning, and it is said that they do.",
      "Three generals who had destroyed thirty-one bridges built one at Stonecrop. By the Sovereign’s leave its only pin was tied to a cord in an old woman’s kitchen, and no army has yet cared to ask her.",
      "Three generals who had destroyed thirty-one bridges built one at Stonecrop, eight abreast. The Sovereign’s name stands on its first post with theirs beneath it, and beneath those, in smaller letters, a gander’s.",
    ],
    later: [
      {
        who: "tieshan",
        talk: {
          id: "tieshan_rt_broken_bridge",
          line: "Went back to Stonecrop. Stood under the bridge. It rained, and a cart went over, and then a girl with a pig. Thirty years I’ve kept people out of places, Sect Master. I stood there an hour, listening to them get in.",
          replies: [
            { say: "Did it hold the pig?", back: "It held the pig. Big pig. I counted the pegs after. All there. *He looks at his hands.* She told me I was a pier. I’ve been thinking about it. You can be leaned on from both sides." },
            { say: "You should build another", back: "Granny Pang says so. She’s made a list. Nine rivers. I told her I’d have to ask you, and she said she hadn’t." },
          ],
        },
      },
      {
        who: "yanfeiyan",
        talk: {
          id: "yanfeiyan_rt_broken_bridge",
          line: "I burned that receipt, My Lord. Both halves, paid in full, put a match to it myself. Then I’d nothing in that pocket. Went about all day like a man with a tooth out. How long d’you suppose that lasts?",
          replies: [
            { say: "What’s in the pocket now?", back: "A bean. She gave me one for the road, in case. *He pats it.* She’s got me worked out, that woman. She’s keeping sheep again. I go up and count them. Noted with great satisfaction." },
            { say: "You carried it long enough", back: "That’s what she said. Then she put me to digging a drain. I’ve been forgiven by priests, My Lord, and I never got so much out of it." },
          ],
        },
      },
      {
        who: "lingxiao",
        talk: {
          id: "lingxiao_rt_broken_bridge",
          line: "I’ve submitted a correction to the manual, Sect Master. A new chapter. ‘Bridges, Putting Up Of.’ It’s in her words, as nearly as I could take them down. I’ve been obliged to leave out what she said about officers.",
          replies: [
            { say: "What did she say of officers?", back: "That we were like geese. Very straight in a line, and none of us had ever looked at what was holding us up. *He considers it.* I found that I had no counter-argument." },
            { say: "Did you keep the cow?", back: "The cow is on the title page. She insisted. She said it was the only thing in my drawing that would have stood." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Yan Luo and Xie Wuyou: the confession */
  {
    id: "rt_honest_thief",
    title: "The Case of the Honest Thief",
    place: { art: "halls/shadow_hall_3", name: "Shadow Intelligence Hall" },
    cast: ["yanluo", "xiewuyou"],
    hook: "A thief confesses to a crime that hasn’t happened yet",
    parts: [
      {
        title: "The Nineteenth",
        pages: [
          `The man has been sitting outside the Shadow Hall since dawn with his wrists held out in front of him, ready for the irons.\n\nHe is sixty or so, neat and mild, and he has brought his own blanket. “Gou Pingan,” he says. “I stole the silver bell from the Temple of the Flood at Willow Ferry. On the night of the nineteenth, about the second watch. I’m very sorry, and I acted alone.” Yan Luo has opened his ledger.\n\nHis brush does not come down. “Today,” he says, “is the twelfth.” “Yes, sir,” says Gou Pingan. “I like to be early.”`,
          `Xie Wuyou is so happy that he has forgotten to hide it. He walks once round the prisoner with his fan against his chin. The hands are soft, he observes, with no calluses from rope or pick.\n\nThe boots have never climbed anything. “My lord, I’ve known nine hundred thieves, and not one of them could describe a bell. This gentleman has given me its weight, its height and its inscription.”\n\nYan Luo does not smile. “I’ve heard a very good confession before,” he says, low. “Every word of it was in order. It was the order that I ought to have noticed.”`,
        ],
        ask: "The headsman turns the ledger round so that you can see the empty line. “I’ve a cell, Sect Master, and a pen, and no crime. What would you have me do with him for seven days?”",
        answers: [
          {
            label: "Steal the bell ourselves, tonight",
            tone: "demon",
            warms: "xiewuyou",
            reply: `Xie Wuyou’s fan snaps open like a wing. “My lord, I had not dared to hope.” It takes the three of you less than an hour: he deals with the lock, you with the roof beam, and Yan Luo stands in the nave with his arms folded and informs you both, at intervals, which article you are breaking.\n\nBy midnight the silver bell of Willow Ferry is on your desk, under a cloth. Gou Pingan, when he is shown it, turns the colour of candle wax. “But that’s a week early,” he says.`,
          },
          {
            label: "A warm cell, supper, and wait",
            tone: "righteous",
            warms: "yanluo",
            reply: `Yan Luo gives him the cell with the window. He brings the supper down himself, since a man in custody ought to know whose custody he is in, and finds that Gou Pingan has swept the floor. They play draughts through the bars.\n\nBy the fifth night the prisoner is winning. By the seventh he has told the headsman about every gaol in four provinces, and which ones have draughts. On the morning of the twentieth a rider comes in from Willow Ferry, grey with dust: the silver bell is gone.`,
          },
          {
            label: "Let him go, and follow him",
            tone: "neutral",
            reply: `He thanks you, looks extremely worried and walks to Willow Ferry in two days, with you and the headsman and the strategist strung out along the road behind him in three different hats.\n\nThere he does nothing whatever that a thief would do. He sits in the temple yard. He looks at the bell.\n\nEvery evening he buys a honey cake for the boy who sweeps the steps, and asks him, not very casually, where he means to be on the nineteenth. Xie Wuyou lowers his hat. “My lord,” he murmurs, “that man is standing guard.”`,
          },
        ],
      },
      {
        title: "What the Bell Weighed",
        place: { art: "cities/willow_ferry", name: "Willow Lantern Ferry" },
        pages: [
          {
            by: 0,
            say: [
              `“I’ve never stolen anything in my life,” says Gou Pingan to the bell on your desk. “I confess for a living.” Thirty years: a lordling breaks a window, a clerk is short in the till, and a mild man comes forward for a small fee and does the month in gaol.\n\nXie Wuyou runs one fingernail down the silver. It comes away grey. Under the paint is iron. “Somebody sold the real one long ago,” he says, “and meant to have this one stolen on the nineteenth, before the prefect’s men came to weigh it.” You go down to Willow Ferry to ask who.`,
              `“You’ve the best alibi in the province,” Yan Luo tells his prisoner, on the road to Willow Ferry. “Who hired you?” “Nobody, sir. That’s the trouble.” He confesses for a living, it seems: thirty years of other men’s windows and other men’s tills, a small fee, a month inside.\n\nThis time he had only heard talk, through a wall. In the river below the temple Xie Wuyou finds the stolen bell in an hour. Its silver has begun to peel. Beneath the paint it is iron, right through.`,
              `On the night of the nineteenth all three of you watch the temple steward carry his own bell down to the river, crying, and drop it in. Xie Wuyou has it out by morning. The wet has lifted the silver at one edge, and there is iron beneath. “I heard them talking, through a wall,” Gou Pingan says at last.\n\nHe confesses for a living, he explains: thirty years of other men’s windows, a small fee, a month in gaol. “Nobody’d hired me for this one. So I thought I had better get in first.”`,
            ],
          },
          `“They’d want a thief for it, you see,” he says. “They always want one, and it’s always whoever was sweeping.” The boy with the broom has no family and holds the only spare key.\n\nThen Steward Fen kneels down on the temple floor, an old man with ink on his cuffs, and tells the rest without being asked. In the flood year he sold the silver bell for rice. Nine hundred bowls a day, for sixty days.\n\nHe hung up an iron one and let the town believe that the bell’s blessing had fed them. Now the weighing was coming, and he had thought: a passing thief. He had not thought who that would be. Yan Luo has gone very still. “No,” he says. “One doesn’t.”`,
        ],
        ask: "Xie Wuyou closes his fan without a sound. “Two honest men, my lord, and between them not one true statement. The town is at the door. What shall we tell it?”",
        answers: [
          {
            label: "“Open the doors. Court sits at noon.”",
            tone: "righteous",
            warms: "yanluo",
            reply: `Yan Luo inclines his head, and for the first time in the affair he looks like a man whose collar fits. He has a table carried into the temple yard, and two chairs, and sets the iron bell between them as the first witness.\n\nSteward Fen asks if he should put on his good robe. “Wear the one you ladled in,” says the headsman. By a quarter to noon there is nobody in Willow Ferry who is not sitting on a wall, and the boy with the broom has been given the job of ringing for silence.`,
          },
          {
            label: "“Nothing yet. First, find who ate.”",
            tone: "neutral",
            warms: "xiewuyou",
            reply: `Xie Wuyou needs no more than that. By evening he has the steward’s old rice book, with a mark in it for every bowl, and three clerks are going from door to door with a jug of wine and orders to listen. He comes back at dusk with his sleeves full of paper.\n\nThe baker ate. The ferrymen ate. The magistrate’s wife ate for sixty days, and brought a bowl home under her cloak. “I’ve ruined governments with less than this, my lord,” he says, quite gently. “I had not thought of using it to prop something up.”`,
          },
          {
            label: "“That I took it. I’ve had worse said.”",
            tone: "demon",
            reply: `You go out onto the steps and tell Willow Ferry that the demon of Cloudpeak fancied a bell. It is received with great satisfaction. Nobody had liked to think it was a neighbour. Someone throws a turnip, not very hard.\n\nBehind you Gou Pingan is staring as a carpenter stares at a better joint than his own. “No fee?” he whispers. “None.” “And you’ve done this before?” “Oh,” you say, “for years.” Yan Luo writes it all down, and then, under it, in smaller characters, what really happened.`,
          },
        ],
      },
      {
        title: "The Sentence",
        place: { art: "cities/willow_ferry", name: "The Temple of the Flood" },
        pages: [
          {
            by: 1,
            say: [
              `The court of Willow Ferry sits at noon in the open air. Steward Fen tells it plainly, looking at his shoes. When he comes to the sixty days, an old ferryman stands up at the back, unsteadily, and says, “I had two bowls.” Then a woman stands. Then the whole of one wall.\n\nNobody has asked them to. Yan Luo lets it go on until there are more people standing than sitting, and only then does he dip his brush.`,
              `At noon Xie Wuyou reads the rice book aloud in the temple yard, in his beautiful quiet voice, as if it were a poem: a name, and a number of bowls. He does not explain it. By the second page people have begun to answer to their names.\n\nBy the fourth they have worked it out, and turn, one after another, to look at the little steward by the door, who has put his sleeve over his face. The magistrate’s wife is the first to kneel.`,
              `Your crime lasts until the next morning. Then Steward Fen walks out into the market, climbs on a barrel, and says in a cracked voice that he cannot have it; that the lord of Cloudpeak never touched the bell, and he will tell them who did.\n\nIt takes him a quarter of an hour. When it is over the turnip-thrower comes and stands in front of you with his hat in his hands. “It was a good throw,” you tell him, and this appears to help.`,
            ],
          },
          `That leaves the law. Yan Luo has never once let a matter rest without it.\n\nHe stands beside the iron bell with his ledger open, and in front of him are a steward who deceived a town for its own good, and a mild man in his sixties who has given false testimony, by his own count, two hundred and eleven times.\n\nThe boy with the broom is holding Gou Pingan’s sleeve. “I executed a man once,” the headsman says, to you and nobody else, “because everything had been put in such good order. I’d like this one to be a little untidy.” He offers you the brush.`,
        ],
        ask: "“They’re guilty, the pair of them,” he says. “I only want to know of what. How shall I write it, Sect Master?”",
        answers: [
          {
            label: "Ask the town which bell it wants",
            tone: "righteous",
            warms: "yanluo",
            reply: `So the iron bell is hung up again, bare, with the last of the silver scrubbed off by the boy, and rung. It has a flat, homely note, like a pan.\n\nWillow Ferry listens to the end of it and votes with its hands: that one. “Sentence,” Yan Luo reads. “The steward shall ring it himself, every morning, and shall not apologise.”\n\nAs for Gou Pingan, he is bound over to say nothing but the truth for a year. He looks appalled. He asks whether there is anyone he could talk to about it.`,
          },
          {
            label: "Give the honest thief honest work",
            tone: "neutral",
            reply: `“Two hundred and eleven false confessions,” you remark. “He must know a true one when he hears it.” Yan Luo turns slowly and looks at the man.\n\nThe sentence, when it is written, is a stool in the corner of the headsman’s own court, a small wage and a duty: to listen to every prisoner, and cough if the story is in too good an order.\n\nHe has coughed four times already, by the new moon. Three were innocent. The boy sweeps the court on market days, and has begun to frown exactly like Yan Luo.`,
          },
          {
            label: "Bring them back a silver bell",
            tone: "demon",
            warms: "xiewuyou",
            reply: `It takes Xie Wuyou nine days to find who bought the first one. He is a duke, he paid a tenth of its price in the hungry season, and he keeps it in his bathhouse. What happens there on the ninth night is not in any record.\n\nBut at dawn there is a silver bell on the steps of the temple, slightly damp, and from the far end of the street comes the crisp snap of a fan. Willow Ferry has two bells now. They ring the silver one on feast days, and the iron one when it matters.`,
          },
        ],
      },
    ],
    ends: [
      "At Willow Ferry the Sovereign’s headsman tried a steward who had sold a silver bell for rice. The town chose to keep the iron one, and it was rung by the man who had deceived them, every morning, without apology.",
      "A man who had confessed to two hundred and eleven crimes and committed none was sentenced by the Sovereign to a stool in the headsman’s court, where he coughs when a story is too tidy. Three innocents have gone home.",
      "The silver bell that Willow Ferry had sold for rice in the flood year came back one dawn, slightly damp. The Sovereign, his headsman and his strategist were all asked about it, and all had been at home.",
    ],
    later: [
      {
        who: "yanluo",
        talk: {
          id: "yanluo_rt_honest_thief",
          line: "Gou Pingan still writes to me. He encloses a confession each time, from habit. This week it was the disappearance of a pie. I’ve looked into it. He did eat the pie, Sect Master. I believe it’s his first.",
          replies: [
            { say: "What’s the sentence for a pie?", back: "I have written back that the court is proud of him. *He aligns the letter with the table’s edge.* It is not a sentence that I have had occasion to hand down before." },
            { say: "You like him", back: "He beat me at draughts, four nights in seven, and hid it badly to spare me. I have entered it in the ledger under mitigating circumstances. His or mine, I didn’t specify." },
          ],
        },
      },
      {
        who: "xiewuyou",
        talk: {
          id: "xiewuyou_rt_honest_thief",
          line: "I think of that steward’s rice book, my lord. I burned an archive once so that nobody could be proud of it. He kept a page for every bowl, and hid it from everyone, out of shame. We are a strange profession, we clerks.",
          replies: [
            { say: "Did you keep a copy?", back: "Naturally. *The fan opens, and hides very little.* It is filed among the state papers. Under ‘Granaries, tariffs, flood relief’. It is by some distance the best thing in the drawer." },
            { say: "You were gentle with him", back: "Was I? How careless. *He turns the closed fan over, once.* I looked at the ink on his cuffs, my lord, and could not think of one clever thing to say. It has quite worried me." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Feng Ling and Qin Shuang: the soldiers' game */
  {
    id: "rt_banner_game",
    title: "The Banner Game",
    place: { art: "halls/martial_arena_3", name: "Celestial Martial Arena" },
    cast: ["fengling", "qinshuang"],
    hook: "The kitchen has declared itself neutral, and is charging for it",
    parts: [
      {
        title: "Two Sides",
        pages: [
          `It is a soldiers’ game, says Feng Ling, for wet afternoons. Each side has a banner and hides it. Everyone wears a rag in the belt, and whoever loses his rag is dead till supper.\n\nWhoever finds the other side’s banner has won. “My lot play it in the ash season. Nobody’s been killed since I made them leave the axes at home.”\n\nShe has already picked her army. She walked along the line of disciples with her thumbs in her belt and took the best, one after another, like a woman buying horses. It took her as long as it takes to say so.`,
          `Qin Shuang is left with what remains: two clerks, a cook’s boy with a cough, the girls who carry towels, and an elder who believed that this was the queue for soup. She looks at them. She goes slowly red, from the collar up. “Good!” she shouts. “GOOD! I’d have picked you first!”\n\nOne of the towel girls looks behind her to see who is meant. Feng Ling laughs from the belly, and slaps the rail. “I like her. Right! One afternoon, two banners. And the villain here had better say where he’s standing, because I’ll not have him wandering about looking innocent.”`,
        ],
        ask: "“Well?” says Qin Shuang, and glares at you as if the answer didn’t matter in the least. “Whose rag are you wearing?”",
        answers: [
          {
            label: "Hers. Stand with the towel girls",
            tone: "righteous",
            warms: "qinshuang",
            reply: `You take a rag from the bucket, tuck it into your belt and go and stand between the elder and the cook’s boy. There is a silence. “You can’t just,” Qin Shuang begins, and her voice goes up, and she has to stop and draw her sabre for no reason and put it away again.\n\nThe clerks stand up straighter. Across the sand Feng Ling is rubbing her hands together. “Oh, that’s much better,” she says. “I was afraid that this’d be quick.” The elder asks you quietly whether there will still be soup.`,
          },
          {
            label: "Nobody’s. You’ll take bribes",
            tone: "neutral",
            reply: `You climb to the judges’ bench and let it be known that the umpire is a man of principle, and that his principles start at a plate of dumplings. Feng Ling sends up a flagon before you have sat down.\n\nQin Shuang is outraged. “That’s CHEATING!” she says. “Is it?” you ask the war-queen. “It’s logistics,” says Feng Ling. Qin Shuang stands there breathing through her nose. Then she turns to the smallest clerk and asks him, out of the side of her mouth, whether he can get into the kitchen.`,
          },
          {
            label: "The Thirteenth Banner’s, obviously",
            tone: "demon",
            warms: "fengling",
            reply: `“Ha!” Feng Ling knots the rag into your belt herself, more slowly than a knot requires. “Look at him. Prettiest soldier I ever had, and I’ll have to put him in the front.”\n\nQin Shuang points her whole arm at you. “You’re DEAD!” she yells. “You’re dead FIRST! I’m going to take that rag off you myself!” She hears what she has said.\n\nSo does everyone else on the sand. She turns as red as a lacquered door, spins on her heel, and marches her army off in the wrong direction.`,
          },
        ],
      },
      {
        title: "The Fifth Day",
        pages: [
          {
            by: 0,
            say: [
              `The one wet afternoon has lasted five days. You have slept in the woodshed for three of them, beside an elder who turned out to be a genius at ambush, since no one ever suspects him of being awake.\n\nQin Shuang draws her plans in flour on a kitchen table. She asks each of the towel girls what she has noticed, and writes it down. They have noticed everything. They have been standing at the edge of other people’s fights for years. Your side holds the whole east wing.`,
              `The one wet afternoon has lasted five days, and the umpire has put on weight. Your bench is stacked with dumplings, two hams, a portrait of yourself by a clerk, and a signed promise from Feng Ling that you have not read closely.\n\nThe Archive is behind a barricade. The accounts office has been taken prisoner, and has asked not to be rescued. Up in the east wing Qin Shuang’s leftovers have beaten off the best swords on the mountain three times, chiefly with mops.`,
              `The one wet afternoon has lasted five days, and you have been killed four times, always by the same person. She comes out of cupboards. She came down a chimney.\n\nEach time she holds up your rag and roars out the score, and each time she forgets to run away after it. “She’s good,” Feng Ling says, chewing, over the map. “She’s bloody good. She’s got towel girls holding my left flank. Who’s been telling that lass that she’s a whetstone? I’d like a word with them.”`,
            ],
          },
          `No one is working. The gate has been guarded since Tuesday by a goose. And now both generals are standing on the arena sand with their noses almost touching, because it seems that neither side can find a banner anywhere.\n\nThat includes its own. “You moved it!” shouts Qin Shuang. “You couldn’t win, so you took ours and hid yours twice!” “I cheat to WIN, girl, I don’t cheat to lose my own flag!” Behind them two armies have taken their hands out of their pockets.\n\nQin Shuang’s voice drops, and that is worse. “Every time,” she says. “Every time I’m ahead, something happens. It slips. It goes missing. Tell me it was luck. Go on.”`,
        ],
        ask: "Feng Ling has stopped laughing. She looks at the girl’s face, and then she looks at you. “Right,” she says quietly. “That’s not about my flag. What do we do, pretty one?”",
        answers: [
          {
            label: "Have them swap armies until dawn",
            tone: "neutral",
            warms: "fengling",
            reply: `Neither of them has an answer to that, so they do it. For one night Feng Ling commands two clerks and an elder, and is seen at the second bell on her hands and knees, while a towel girl shows her how you go about not being noticed.\n\nQin Shuang has the best swords on the mountain drawn up in front of her, waiting for an order. “They just DO it!” she tells you, wild-eyed. “I said left, and they all went left!” By morning each of them is furious on the other’s behalf.`,
          },
          {
            label: "Double the stakes. Loser scrubs pots",
            tone: "demon",
            reply: `“A month of pots,” you say. “The whole losing side, and its general in front with the brush.” It goes over the sand like wind over barley.\n\nWhatever that other thing was, it is gone, and both armies are looking at the kitchen in horror. “With sand or with ash?” asks Feng Ling, who knows about pots. “Ash.” “You’re a hard man.”\n\nQin Shuang wipes her nose on her wrist. “Fine! If it slips this time, I’ll hold it with my TEETH!” She has forgotten to be sad. She is busy.`,
          },
          {
            label: "Walk her round. Show her the notebook",
            tone: "righteous",
            warms: "qinshuang",
            reply: `You ask for an hour’s truce, and take the pair of them along the lines by lantern. You don’t say much. You stop at the places where Qin Shuang’s side has held, and at each of them someone tells the war-queen how. The mop trick.\n\nThe bell rope. The elder. Feng Ling listens as she would to a scout. At the end she holds out her hand for the battered notebook in the girl’s belt, licks a pencil, and prints under the last line, with her tongue between her teeth: ‘NOT LUK. F.L.’`,
          },
        ],
      },
      {
        title: "Washing Day",
        place: { art: "halls/grand_gate_3", name: "The Laundry Court by the Gate" },
        pages: [
          {
            by: 1,
            say: [
              `Dawn, and each general has come to give the other’s army back. They are both rather slow about it. “Your elder’s wasted on you,” says Feng Ling. “Your spearmen are SCARED of you!” says Qin Shuang. “Try asking them things!”\n\nThey are so busy with this that they don’t notice the wind has changed, or that every head behind them has turned towards the lower court. You have to tap both of them on the shoulder.`,
              `By dawn the mountain has been searched as no mountain ever was. The missing seal of the Third Elder has turned up, and four spoons, and a disciple whom everybody thought had graduated. There is no banner.\n\nTwo filthy armies meet at the top of the laundry steps with a month of pots before their eyes. It is Qin Shuang who stops dead, one arm flung out, and says in a very small voice, “Oh, no.”`,
              `They finish the walk together at dawn, shoulder to shoulder, arguing about mops. Qin Shuang has her notebook buttoned inside her coat, and one hand laid flat on it. “If you didn’t take it,” she is saying, “and I didn’t take it...”\n\nThey come round the corner of the lower court, and both of them stop. Feng Ling takes off her helmet, slowly, as one does at the sight of a superior force.`,
            ],
          },
          `Above the laundry court, pegged out between a row of pillowcases and the Fourth Elder’s winter drawers, both banners are flying in the morning sun.\n\nThey are extremely clean. “They were filthy,” says Auntie Bo. “You’d each shoved one down behind my coppers, the very first day, a yard apart. I’ve no idea what you were thinking.” She has a basket on her hip.\n\nBehind her stand sixty washerwomen, their sleeves rolled up, each holding one end of a wet sheet. “Now then. There’s five days of mud come through this court. I believe the rule is, whoever’s got the banners has won?”`,
        ],
        ask: "Feng Ling and Qin Shuang look at the sheets. They look at each other. “You’re the clever one!” hisses Qin Shuang. “What do we DO?”",
        answers: [
          {
            label: "Charge! Both banners, side by side",
            tone: "demon",
            warms: "fengling",
            reply: `“I hoped you’d say that,” breathes Feng Ling. They go down the steps together with everyone behind them, and it lasts about as long as it takes to boil an egg. There are few things in war as final as a wet sheet with a laundress at either end.\n\nYou lose your rag, your hat and one boot. Afterwards three hundred of you lie steaming in the sun, folded, and the war-queen is laughing so hard that she cannot stand. “Best line of foot on the mountain!” she gasps. “And nobody RECRUITED them!”`,
          },
          {
            label: "Surrender, properly, on one knee",
            tone: "righteous",
            warms: "qinshuang",
            reply: `Qin Shuang goes first. She walks down the steps on her own, holds her sabre out flat on both hands, and says in front of everybody that she lost, fairly, to a better general, and that it was brilliant.\n\nThen she stops. “It didn’t slip,” she says, wondering. “I just LOST.” She looks as though someone has given her a present. Feng Ling gets down on one creaking knee beside her. Auntie Bo accepts both swords, looks at the state of them, and drops them into the wash.`,
          },
          {
            label: "Offer yourself as ransom",
            tone: "neutral",
            reply: `You go down with your sleeves rolled, and ask what the Sovereign of the mountain would fetch on the open market. The aunties confer. The price is agreed at one day’s work.\n\nSo it comes about that both armies sit along the wall, eating dumplings, and watch you do three hundred shirts under the eye of a woman who does not think much of your wringing. “Put your back in it, dear,” says Auntie Bo. Feng Ling has brought a cushion. Qin Shuang is keeping score, out loud, in favour of the shirts.`,
          },
        ],
      },
    ],
    ends: [
      "The Banner Game lasted five days and was won by the laundry. War-Queen Feng Ling and Qin Shuang charged the wet sheets together, with the Sovereign between them, and every one of them was folded.",
      "The Banner Game lasted five days and was won by the laundry. Qin Shuang surrendered first, and is remembered for having looked delighted. Both generals’ swords came back clean, starched and smelling of soap.",
      "The Banner Game lasted five days and was won by the laundry, who had held both banners since the first. The Sovereign ransomed two armies with a day at the washtubs. His wringing was described as willing.",
    ],
    later: [
      {
        who: "fengling",
        talk: {
          id: "fengling_rt_banner_game",
          line: "I offered Auntie Bo a banner. My own hand, my own coin, a thousand lances under her. She said was I going to stand there all day dripping on her step. I haven’t been turned down like that since I was sixteen. I’m half in love.",
          replies: [
            { say: "What about Qin Shuang?", back: "That one doesn’t need a banner, she needs a wall to kick and people who’ll stand behind her. She’s got the people now. She picked them. Best eye on the mountain, and don’t you dare tell her I said so." },
            { say: "You lost to laundry", back: "I lost to an ambush laid with SOAP, villain. I’ve put it in the war book. My scribe asked how I wanted it spelled. I said, big." },
          ],
        },
      },
      {
        who: "qinshuang",
        talk: {
          id: "qinshuang_rt_banner_game",
          line: "The towel girls want to know when the next one is. They’ve got PLANS. One of them’s drawn a map of all the chimneys. She used to hide behind the door when I said hello! What do I tell them?",
          replies: [
            { say: "Tell them next wet afternoon", back: "It’s going to RAIN on Thursday! I asked! I mean, I just happened to ask. Everybody! *She’s bouncing on her heels.* You’re on my side or you’re dead. Those are the sides." },
            { say: "Tell them they won’t need you", back: "That’s... huh. *She goes quiet, and then pink.* That’s sort of the point, isn’t it? That’s a horrible point. I’m going to have to get much better at chimneys." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Ye Mo and Qing Mo: the footnote */
  {
    id: "rt_footnote",
    title: "A Footnote About the Empress",
    place: { art: "halls/scripture_tower_3", name: "Scripture Tower" },
    cast: ["yemo", "qingmo"],
    chapter: 9,
    hook: "The Annals hold one embarrassing true line about Ye Mo",
    parts: [
      {
        title: "The Cabbage",
        pages: [
          `Empress Ye Mo does not storm into rooms. She has strolled up nine floors of the Scripture Tower at noon, an hour at which she is not officially awake, and laid one gilded nail on an open volume of the Annals. “Read it to him,” she tells Qing Mo. “I should like to watch his face.”\n\nThe chronicler adjusts her sleeve. “‘Volume Three Hundred and Six, note eleven,’” she reads, in a voice like cool water. “‘In the first winter of her reign the Empress of the Velvet Abyss was seen, past midnight, to stand on a table in the lower kitchen, and sing a song about a cabbage.’”`,
          `There is a pause. “All the verses,” Qing Mo adds. “It is noted that there were nine.”\n\nYe Mo smiles with great sweetness. “I’ve toppled four dynasties. There are nine hundred pages on Us in this tower, all of them flattering or terrified, and every one is false. We never minded. I find I mind this.”\n\n“Because it is true?” “Because somebody saw.” Qing Mo closes her hand over the page. She has written out a great many lines in six hundred years, on orders, and it has cost her more than she has ever told the Empress. “I will not strike it, Majesty,” she says. “I no longer do that. Not for anyone.”`,
        ],
        ask: "Two very old women look at you across one very small footnote. “Do judge, villain,” murmurs Ye Mo. “She’s quite white about the lips, and I’m told that I’m being unreasonable.”",
        answers: [
          {
            label: "“It stays. It’s the only page I believe.”",
            tone: "righteous",
            warms: "qingmo",
            reply: `Qing Mo lets out a very small breath and makes a very small note. Ye Mo has turned her head to look at you, and for once there is no audience in the look. “Nine hundred pages,” she says, “and you’d keep the cabbage.” “I’d burn the rest first.”\n\n“How disagreeable of you.” She takes her nail off the page. She does not leave, however. She draws up a chair, which in the history of that tower no empress has ever done for herself, and says abruptly, “Who was it? Who was in the kitchen?”`,
          },
          {
            label: "Hold it to the lamp yourself",
            tone: "demon",
            warms: "yemo",
            reply: `You lift the page out from under the chronicler’s hand and put its corner in the flame. Qing Mo does not even cry out. She folds her arms.\n\nThe fire runs along the paper, and finds nothing it is allowed to eat; the ink shines a moment, wet as the day it was ground, and there the line is still.\n\n“It’s witnessed,” says Qing Mo, not without pity. “True, and seen, and set down in kindness. I couldn’t get rid of that if I tried.” Ye Mo is gazing at the unburnt words. “In kindness?” she says. “Whose?”`,
          },
          {
            label: "Ask for one true line about each of you",
            tone: "neutral",
            reply: `“Fair is fair,” you say. “A footnote apiece.” Yours is easily found: it concerns a goose. Qing Mo, when it comes to her turn, goes pink to the tips of her ears and writes with extreme rapidity that at the age of nine she forged a letter from her father, and was caught because she had corrected his grammar.\n\nYe Mo laughs until she has to hold on to the lectern. “Oh, leave it in,” she says, wiping one eye with care. “Leave mine in. We’re in good company.” Then, idly: “Who told you, though? Who saw?”`,
          },
        ],
      },
      {
        title: "The Source",
        place: { art: "realmplaces/velvet_abyss_citadel_ledger", name: "The Lower Archive of the Velvet Abyss" },
        pages: [
          {
            by: 0,
            say: [
              `A chronicler never cites without a source, and Qing Mo has the shelf mark by heart. It leads down, past the vaults, to a room of kitchen accounts in the Velvet Abyss where nobody has gone for six centuries.\n\nThe Empress of the whole place has never seen it. She holds the lamp for you herself. “You said that you believed it,” she remarks, as if it had been bothering her. “You weren’t being clever. I kept waiting for the rest of the sentence.”`,
              `The scorched corner has left a smell of lilac on your fingers. Qing Mo says that kindly meant ink does that. She has the shelf mark by heart, and it leads down, past the vaults, to a room of kitchen accounts in the Velvet Abyss where nobody has gone for six centuries.\n\nYe Mo walks ahead with the lamp. “I have had poisoners in this palace,” she observes, “and poets, and a man who was in love with my hat. I don’t believe we’ve ever had one of those.”`,
              `On the way down Ye Mo repeats the bit about the grammar twice, for pleasure, and Qing Mo endures it like weather. The shelf mark leads past the vaults to a room of kitchen accounts in the Velvet Abyss where nobody has gone for six centuries.\n\nBy the third stair the Empress has stopped joking. She holds the lamp up to the spines. “Eggs,” she reads. “Lamp oil. Eggs. How very odd, villain. People have been living down here.”`,
            ],
          },
          `The source is a letter, folded into a book of flour bills, and Qing Mo finds it in the time it takes you to sneeze. She reads the first line silently. Then she holds it out, without a word, to Ye Mo. It was written by an under-cook.\n\nShe wished it set down somewhere, she says, that the new Empress was not made of glass. She had come into the scullery that winter and seen her up on the table, quite alone, with her shoes off, singing the cabbage song from the cart.\n\n“I knew her by it. There were twelve of us used to sing it. She was the smallest. I used to see that she got the long straw.” The lamp is shaking. You take it out of her hand before it can fall.`,
        ],
        ask: "“She had freckles,” Ye Mo says. She has not taken her eyes off the page. “She was here. She was in my kitchen, villain, and never said. Why did she never say?”",
        answers: [
          {
            label: "Read her the rest of the letter",
            tone: "righteous",
            reply: `So you read it, since she cannot. “‘I have not told her. She has enough people wanting things of her. I married the baker here and I am well. But she never eats when she is sad, so I put a bun on the back stair at night, and it is always gone by morning.’”\n\nYe Mo has sat down on the archive floor. “I thought that it was the custom,” she says. “I thought that every palace had a bun.” Qing Mo sits down next to her, sleeve to sleeve, and says nothing with great precision.`,
          },
          {
            label: "“How long did she work here?”",
            tone: "neutral",
            warms: "qingmo",
            reply: `It is a question that a chronicler can do something about. Qing Mo has the wage books down before Ye Mo has found an answer, and her finger flies along the columns. “Twenty. Thirty. Under-cook, cook, mistress of the bakehouse.”\n\nShe turns the last leaf. “Fifty-one years. She had a pension, Majesty. You signed it.” It is the Empress’s own seal, in the corner, a little crooked. “I sign hundreds,” says Ye Mo. “I expect I was yawning.” She lays her palm flat on the crooked seal, and leaves it there.`,
          },
          {
            label: "“She did tell you. Eleven nights running.”",
            tone: "demon",
            warms: "yemo",
            reply: `She makes a sound that isn’t a laugh, though it had set out to be one. “With her thumb,” says Ye Mo. She holds up her own, gilded, and looks at it. “I was so quick. Everybody always said how quick I was. It took me years to see it, and by then I’d nobody to be rude to about it.”\n\nQing Mo has got her brush out, from pure habit, and has nowhere to write. She draws a very small straw on the back of her own hand.`,
          },
        ],
      },
      {
        title: "Note Eleven, Amended",
        pages: [
          {
            by: 1,
            say: [
              `Back in the tower somebody has left a bun on the Empress’s chair. It was you, naturally, and she knows it. She regards it for a time, breaks it in three, and passes the pieces round as if it were a state secret.\n\n“It’s stale,” she says, with her mouth full. “They always were a little stale. I complained of it, once, to the air.” Qing Mo eats her share over a cupped hand, so as to drop no crumbs on the Annals.`,
              `Back in the tower Qing Mo lays the wage book next to the Annals, and measures one against the other. Nine hundred pages for an empress. For fifty-one years of bread, a column as wide as your thumb. “I’ve a professional objection to that,” she says.\n\nYe Mo is sitting on the library steps with her chin on her knee. “I should like to know,” she remarks, “what sort of bread it was. You wouldn’t have that.” Qing Mo turns a leaf. “Rye,” she says. “On feast days, sesame.”`,
              `Back in the tower the three of you find that you are drawing straws for who is to have the good chair. Nobody quite proposed it. Ye Mo holds them, cut from one of Qing Mo’s second-best brushes, in her closed fist.\n\nWhen it comes to the chronicler her thumb moves, by the width of a hair. Qing Mo sees. She is a trained observer. She draws the long one, and sits down in the good chair, and has to look very hard at the ceiling.`,
            ],
          },
          `The volume is still open at note eleven. Snow light comes in at the high window. “It isn’t accurate as it stands,” says Qing Mo at last. She speaks to her inkstone. “It leaves out who was watching. A line can be true, Majesty, and only be half of it. Strictly speaking, I ought to correct that.”\n\nYe Mo has come to stand at your shoulder, close enough that her sleeve lies along yours. She smells of black orchids and faintly of flour. “They’ll all read it,” she says. “In a thousand years, some little clerk.” “Yes.” “Well.” She clears her throat. “What would you put, villain, if it were yours?”`,
        ],
        ask: "The chronicler has dipped her brush and holds it over the margin. They are both waiting for you.",
        answers: [
          {
            label: "“Put them all in. The whole cart.”",
            tone: "righteous",
            warms: "qingmo",
            reply: `It takes all night. Ye Mo stands at the window with her back to the room and brings them out one by one: the tall one, the one who bit, the sisters. Two she has only faces for, and Qing Mo writes the faces.\n\nWhen she gets to the girl with freckles, she finds that the name has been in the wage book all along. Ma Xiaocui. She says it over a few times, to see how it goes. The note runs to four pages now. It begins, “There were twelve of them, and they sang.”`,
          },
          {
            label: "Move the inkstone. Give her the table",
            tone: "demon",
            warms: "yemo",
            reply: `You clear the reading table with one arm and hold out your hand. “Absolutely not,” says the Empress of the Velvet Abyss, and takes it, and steps up. She kicks off her shoes. It is a dreadful song. The cabbage rolls downhill for nine verses and has a different misfortune in each.\n\nHer voice is low and quite untrained, and by the sixth verse Qing Mo is humming the harmony with her eyes shut. Note eleven has one word added to it, now, in fresh ink. After ‘sing a song about a cabbage’ it says ‘twice’.`,
          },
          {
            label: "Leave it. Let some clerk wonder",
            tone: "neutral",
            reply: `Ye Mo thinks it over, and begins to smile. “Oh, that’s good,” she says. “Let them write treatises.” Not a word of the note is altered. But beneath it, where there is always a little room, Qing Mo signs the source at last: ‘From one who saw that she had the long straw’.\n\nShe will not explain it, and neither will either of you. That night there is a bun on the back stair of the Velvet Abyss. There is one every night, after that. The kitchen believes it to be the custom of the house.`,
          },
        ],
      },
    ],
    ends: [
      "Asked to strike out a footnote, the chronicler Qing Mo lengthened it instead. By the Empress Ye Mo’s own word, and before the Sovereign, twelve girls from a tribute cart were entered in the Annals by name.",
      "The Empress Ye Mo objected to a line in the Annals that had her singing about a cabbage. After some research, conducted with the Sovereign, the record was amended by one word, and now reads ‘twice’.",
      "The Empress Ye Mo withdrew her complaint against note eleven. The chronicler added its source, which no scholar has explained, and a bun is left nightly on the back stair of the Velvet Abyss.",
    ],
    later: [
      {
        who: "yemo",
        talk: {
          id: "yemo_rt_footnote",
          line: "I’ve been down in the kitchens, darling. On purpose, by the front way. Forty cooks went flat on the floor. I said that I’d only come to see how the bread was made. Nobody could speak, so in the end a scullery maid showed me. She let me hit it.",
          replies: [
            { say: "Did you sing to them?", back: "Certainly not. I hummed. *She examines a nail, under which there is, unmistakably, dough.* One of the old ones was humming it back. It seems that it’s been a bakehouse song here for eleven centuries. No one knows who brought it." },
            { say: "She’d be proud of you", back: "She’d say that I was holding it wrong. I was holding it wrong, villain, they were all too frightened to mention it. I miss her dreadfully, and I only met her last month." },
          ],
        },
      },
      {
        who: "qingmo",
        talk: {
          id: "qingmo_rt_footnote",
          line: "I have reread the kitchen accounts of the Velvet Abyss, Sect Master. All of them. Six centuries of court history, and I never once thought to ask who made the breakfast. I’m obliged to regard it as the most serious omission of my career.",
          replies: [
            { say: "What did you find?", back: "Strictly speaking? Eggs. *Her composure slips by a hair.* And in the margins, year on year, in different hands: ‘E. not eating. Send something up.’ They were all doing it, Sect Master. For generations." },
            { say: "So write the missing volume", back: "I’ve begun. It’s entitled ‘Provisions’. I have had to requisition a larger inkstone, and the cooks have started sending me corrections. They’re quite merciless about the soup." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Hua Qing, Shen Yi, Mo Qing: the old verdict */
  {
    id: "rt_verdict_stair",
    title: "The Verdict on the Stair",
    place: { art: "realmplaces/immortal_citadel_verdict_stair", name: "The Verdict Stair" },
    cast: ["huaqing", "shenyi", "moqing"],
    chapter: 9,
    hook: "She ruined him by mistake, and he has brought pears",
    parts: [
      {
        title: "A Basket of Pears",
        pages: [
          `For three thousand years nobody has climbed the Verdict Stair on purpose. The old man has done it with a basket on his arm. He is brown and bent and a little out of breath, and when he sees the Empress of the Upper Heavens at the top he smiles all over his face and holds the basket out.\n\nHis name is Wei Sui. He used to light the lamps in the Long Gallery. Two hundred and ten years ago he was condemned on these steps for stealing a star-glass, struck from the rolls and put out of the sky for good. The seal on it was Hua Qing’s.`,
          `“This one found the star-glass, Sovereign,” Shen Yi says to you, very low. She has been reading the old cases since spring, two a night. “It was in its case. It had never left its case. So she wrote to him.” She is standing so straight that it must hurt. “She expected anger. She had prepared for anger.”\n\nWei Sui is telling the Empress about pears. He says he never would have had an orchard if it weren’t for Her Majesty. He says there was a wife, too, and what she was like. He says thank you. Hua Qing receives it without moving a muscle, as people receive a blade.`,
        ],
        ask: "She has you by the sleeve before the old man has finished his bow. “I took his name, his trade and the sky,” she says, barely moving her lips. “What does one do, villain, with thanks one hasn’t earned?”",
        answers: [
          {
            label: "“Eat the pear. In front of him.”",
            tone: "righteous",
            warms: "huaqing",
            reply: `She takes one as if it might go off. There is no plate. There has never been an occasion on which there was no plate. Hua Qing looks at the pear, and at the old man, who is nodding at her in encouragement, and bites.\n\nJuice runs down to her wrist and in under a sleeve that took nine women a year to embroider. “It’s the south slope,” says Wei Sui anxiously. “It is,” says the Empress, when she can, “an extremely good pear.” She doesn’t let go of the core. She asks him about the wife.`,
          },
          {
            label: "Sit him down. She can stand below",
            tone: "neutral",
            reply: `There is one seat at the head of the Verdict Stair, and only a judge has ever sat in it. You dust it off and hand Wei Sui into it, basket and all. Then you go down three steps, where the accused used to stand, and look up.\n\nHua Qing considers you for a moment. She gathers her train and comes down beside you. “It’s a long way up, from here,” she remarks presently. “Yes, Majesty,” says Wei Sui. “I did notice that.” Shen Yi has turned her face aside. Her shoulders are not entirely under control.`,
          },
          {
            label: "“Open the case again. Today.”",
            tone: "demon",
            warms: "shenyi",
            reply: `“On what grounds?” says Hua Qing. “He’s here, I’m here, and somebody lied.” Something in her straightens at that, as it does in an old soldier who hears a drum. She strikes the rail once with her ring, and a clerk who had been dozing since the last dynasty drops his ink.\n\nThe case of the Star-Glass is called. Shen Yi runs for the file. She actually runs; her ribbons stream out behind her. Wei Sui says that he doesn’t wish to be any trouble, and offers the clerk a pear.`,
          },
        ],
      },
      {
        title: "The Only Witness",
        place: { art: "realmplaces/immortal_citadel_oath_vault", name: "The Oath Vault" },
        pages: [
          {
            by: 0,
            say: [
              `The core of the pear lies on a cushion meant for treaties. Nobody has dared to move it. Hua Qing turns over the leaves of the old case with fingers that are still a little sticky, and there is less of it than there ought to be.\n\nThere was no search. Nobody questioned the watch. “I condemned a man on this?” she says. “I have asked for more evidence before changing a tablecloth.” There was a single witness. Shen Yi finds the page, reads the name, and does not read it out.`,
              `Hua Qing has not stopped thinking about the view from the third step down. She has told the clerks that every judge in the Citadel is to spend a morning there. Now she turns over the leaves of the old case, and there is less of it than there ought to be.\n\nNo search. Nobody questioned the watch. “It took me less time than a haircut,” she says. “I remember the day. There were lilies.” There was a single witness. Shen Yi finds the page, reads the name, and does not read it out.`,
              `The case of the Star-Glass has drawn a crowd to the vault door, chiefly clerks, and all of them eating pears. Shen Yi lays the file open on the oath-stone and goes through it leaf by leaf. There is less of it than there ought to be.\n\nNo search was made. The watch was never questioned. “By the Pavilion’s rites this wouldn’t convict a cat,” she says. There was a single witness. She turns to the page, and reads the name, and then she does not read it out.`,
            ],
          },
          `She doesn’t need to. From the bench by the wall comes a quick light drumming, two fingers upon wood. Mo Qing has been there for some time. “That’d be me,” he says. “I swore that I’d seen the lad’s hand in the stars. Good strong voice, I had.”\n\nNobody helps him. “He’d lit those lamps for years, you see, and he’d begun to wonder about a door with a light beneath it, and no room behind. He’d mentioned it. People who mentioned that door had falls.”\n\nThe fingers stop. “I looked for his star. There was a week left in it. And I thought, who troubles to push a man that’s already been thrown?”`,
        ],
        ask: "Hua Qing says nothing for the space of nine breaths. “You used my seal to do it,” she tells him. “You might have asked me.” Then, to you: “He has saved a life and perjured himself in my court. I find I’m furious about both. Well, villain?”",
        answers: [
          {
            label: "Have him light the lamps tonight",
            tone: "neutral",
            warms: "moqing",
            reply: `“All of them?” says Mo Qing. “All three hundred.” He begins to laugh. So at dusk an old man in a blindfold goes down the Long Gallery with a taper, and the lamplighter he ruined walks beside him, saying “left a bit” and “no, that’s an ambassador”.\n\nIt takes until midnight. They can be heard the whole way. When they come to the place where the door used to be, there is only wall now, and they stop there together for a time. Wei Sui lights the last lamp himself, and turns it up.`,
          },
          {
            label: "“Tell it to him, not to us.”",
            tone: "righteous",
            warms: "shenyi",
            reply: `It is the only thing you could have asked that frightens him. He gets as far as the door, and turns the wrong way, and Shen Yi without a word gives him her arm. They find Wei Sui on a balcony, feeding crumbs to a crane. You can’t hear what is said.\n\nYou see Mo Qing talk, with his hands folded, and finish. The lamplighter thinks about it. Then he chooses a pear, rubs it on his sleeve until it shines, and puts it into the old man’s palm, and closes his fingers round it one at a time.`,
          },
          {
            label: "“On the stair, aloud. Like anyone else.”",
            tone: "demon",
            warms: "huaqing",
            reply: `“Good,” says Hua Qing, and means it. And so for the first time in the history of the Citadel an oracle stands on the Verdict Stair, before two hundred clerks and a crane, and says in a clear voice, “I lied to the court.” He says why.\n\nWhen it comes to the door with the light beneath it there is some shuffling at the back, for one or two of them had wondered about that door. Afterwards Mo Qing sits down on the step and fans himself. “Seven hundred years,” he says. “I’d no idea it was so airy.”`,
          },
        ],
      },
      {
        title: "Two Hundred and Ten Years",
        pages: [
          {
            by: 1,
            say: [
              `In the morning the Long Gallery smells of lamp oil and pear. Mo Qing has burnt two fingers and is showing them to everybody. Wei Sui slept in his old room behind the wicks. It was smaller than he remembered, he says, and he thinks that he may have been, too.\n\nThe four of you see him to the head of the stair. The file of the Star-Glass is under the Empress’s arm, tied with a new ribbon, and she has not said yet what she means to do with it.`,
              `They sat out on the balcony until the stars went, the oracle and the lamplighter, and all that anyone heard of it was laughter, and once a long quiet. “He says my lie had a nice orchard in it,” Mo Qing tells you in the morning.\n\nHe has to stop, and tap the rail for a while. The four of you see Wei Sui to the head of the stair. The file of the Star-Glass is under the Empress’s arm, tied with a new ribbon.`,
              `Fourteen people have come to the clerks since yesterday, to say that they would like to correct something. One is a minister. Hua Qing has had a second table brought. She looks as though she had slept badly and it had suited her.\n\nMo Qing is being bowed to on the stairs, and doesn’t know what to make of it. The four of you see Wei Sui to the top step. The file of the Star-Glass is under the Empress’s arm.`,
            ],
          },
          `It is Shen Yi who stops him. She has been working up to it since the pears. “May this one ask how you left off being angry?”\n\n“Oh, I didn’t, miss,” says Wei Sui. “I was angry nineteen years. Then it was picking time, and I’d so much to do.” She nods. She is holding on to her own sword hand. “And the letter? Was it any use? So late?”\n\nThe old man gives this proper thought. “I’d have liked it the first year,” he says. “But I’d have liked it any year, miss. It isn’t the pardon. It’s that somebody was sitting up at night, reading about me.” She bows to him, much lower than any rite requires.`,
        ],
        ask: "Hua Qing holds out the file with her own seal on it, two hundred and ten years old. She holds it out to you. “It’s false, and it is mine,” she says. “What becomes of it?”",
        answers: [
          {
            label: "“Read it out again. Then say the rest.”",
            tone: "righteous",
            warms: "huaqing",
            reply: `So the Empress of the Upper Heavens reads the verdict of Wei Sui from the top of the stair, in the same voice as the first time, down to the date. Then she folds it. “I was wrong,” she says.\n\nIt isn’t a form of words that exists in the Citadel, and the clerks look at one another for the proper character. She says it once more, slowly, so that they can get it down. Wei Sui thanks her. “No,” says Hua Qing. “I believe that this time it’s I who say it.” And she does.`,
          },
          {
            label: "“It’s his. Ask what he wants with it.”",
            tone: "neutral",
            warms: "moqing",
            reply: `Wei Sui wants it very much. He would like it for over the door, he says, where the pickers can see it. His wife always maintained that he had made it up. “You’d keep it?” says Shen Yi. “It’s got my name in, miss, all spelled right, and the Empress’s seal.”\n\nHe tucks it into the empty basket, beneath the cloth. So a false verdict of the Upper Heavens hangs in an orchard on a south slope, in a frame of pearwood, and is said to be excellent for keeping off starlings. Every autumn a basket comes up the stair.`,
          },
          {
            label: "Nail it to the Verdict Hall door",
            tone: "demon",
            warms: "shenyi",
            reply: `You use the hilt of the sword that Shen Yi hands you, and one long nail. Across the seal Hua Qing writes a single character, a hand’s breadth high: WRONG. Beneath it you leave the whole of that great white door bare. By evening someone has climbed the stair with a paper in his sleeve.\n\nHe is terrified. Shen Yi meets him at the top with a lamp and a chair. “Please sit,” she says. “This one has all night.” By the turn of the month there are nineteen nails in the door, and she knows every name.`,
          },
        ],
      },
    ],
    ends: [
      "On the Verdict Stair, before the Sovereign and two hundred clerks, Empress Hua Qing read out a judgement she had given two hundred and ten years before, and said that she had been wrong. She said it twice.",
      "The lamplighter Wei Sui, condemned by mistake two centuries ago, was offered his pardon and asked for the verdict instead. By the Sovereign’s leave it hangs in his orchard, where it keeps off starlings.",
      "The Sovereign nailed a false verdict to the door of the Verdict Hall and left room beside it. Within the month there were nineteen, and Shen Yi had sat up at night with every one of them.",
    ],
    later: [
      {
        who: "huaqing",
        talk: {
          id: "huaqing_rt_verdict_stair",
          line: "Three people this week have told me that they disagree with me. One of them was a gardener. I am informed that it began with the pears. I had no idea, villain, how much quicker a council goes when somebody says ‘no’ in it.",
          replies: [
            { say: "Were they right?", back: "The gardener was. He generally is, I find, and he has been biting his tongue since before the last comet. I asked him what else he had. He has sent up a list." },
            { say: "Do you still think of Wei Sui?", back: "Every evening, at lamp-lighting. *She turns her cup a finger’s breadth.* I used to believe that they came on by themselves. One does not ask. I have begun going down to see it done." },
          ],
        },
      },
      {
        who: "shenyi",
        talk: {
          id: "shenyi_rt_verdict_stair",
          line: "This one has been to see a widow, Sovereign, about a field. She has gone before, with grain. This time she went with nothing, and stayed. The two of them shelled peas. She was asked whether she would come on the next rest day.",
          replies: [
            { say: "Will you go?", back: "She said yes before the question was finished. By the Pavilion’s rites that’s discourteous. *She looks down at her hand, which lies open on the table.* The widow said she’d have done just the same." },
            { say: "What did you talk about?", back: "Him. What he was like. This one knew only how he had ended, and she was told that he couldn’t whistle, and always tried. She laughed. It was permitted. She did ask." },
          ],
        },
      },
      {
        who: "moqing",
        talk: {
          id: "moqing_rt_verdict_stair",
          line: "Wei Sui’s teaching me the lamps, young master. By post. ‘Trim it square, and don’t fuss.’ Two hundred years I’ve told people about lights I couldn’t reach. It’s a fine thing to be handed one that wants filling on Tuesdays.",
          replies: [
            { say: "How many have you set on fire?", back: "One curtain! And an ambassador, slightly. *He’s delighted.* I never foresaw it, either. I smelled it. Do you know how long it is since I’ve been last to find a thing out?" },
            { say: "You’d carried that a long while", back: "Two hundred and ten years. It weighed about as much as a pear, in the end. I’d built it up so. That’s oracles for you, young master, we will look at things from so far off." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Xing Lan and Ming Yue: the stray star */
  {
    id: "rt_stray_star",
    title: "The Star That Isn’t on the Chart",
    place: { art: "realmplaces/starfall_celestial_court_tower", name: "The Observatory Tower" },
    cast: ["xinglan", "mingyue"],
    chapter: 10,
    hook: "A light over the ridge moves, but only when nobody measures it",
    parts: [
      {
        title: "The Egg Is Late",
        pages: [
          `“Look at the Egg,” says Xing Lan. It is an hour past midnight, and she has got you up nine hundred stairs in your slippers. Beside the great bright constellation that generals salute there is one small faint star, low over the eastern ridge.\n\n“It rises on the first bell. I’ve watched it all my life. Tonight it was late.” She sounds scandalised. “I put a glass on it, and it behaved perfectly. I went to get my shawl. When I came back it had jumped, Sect Master. Backwards. Stars don’t jump. I had words with it.”`,
          `Ming Yue is lying along the parapet with her pipa on her stomach, more awake than you have ever seen her. This is her hour. “It squeaks, darling,” she says. “I’m sorry?” “Your star. It squeaks. Very far off, in three-four time, with a little hitch on the second beat. And whenever your people light the lamps to measure, it stops.”\n\nXing Lan opens her mouth, and shuts it. Her eyes have begun to gleam at the edges, silver, as they do when an answer is close enough to be read. She claps both hands over them. “I could know,” she says, muffled. “I could know this second. It’d be so easy.”`,
        ],
        ask: "“Say something, quickly!” says Heaven’s Daughter from behind her fingers. “I’m peeking. What do we do?”",
        answers: [
          {
            label: "“We go and look. On foot, tonight.”",
            tone: "righteous",
            warms: "xinglan",
            reply: `She takes one hand away. “On foot?” “You put one in front of the other.” “I know how it’s done.” But she is already hunting about for boots. It turns out that in five hundred years at the top of a tower she has never owned a pair fit for mud.\n\nShe borrows some from the stable boy, and they’re too large, and she makes a delighted sort of flapping noise all the way down nine hundred stairs. Ming Yue comes after with the pipa on her back, humming in three-four time, with a hitch.`,
          },
          {
            label: "Set a trap: pretend to measure it",
            tone: "neutral",
            reply: `So the whole Court is roused, and forty astrologers light their lamps, call out figures and drop things. They are measuring a chimney. In the dark behind them the three of you lie flat on the leads with a blanket over your heads.\n\nFor an hour the Egg is a model star. Then the astrologers yawn and go off to bed. The Egg waits. It gives a small, unmistakable bob, like somebody putting down a heavy thing to rub his back. “Oh,” breathes Xing Lan, with her chin on your arm. “It’s tired.”`,
          },
          {
            label: "Steal a cloud-boat and chase it",
            tone: "demon",
            warms: "mingyue",
            reply: `The Court’s cloud-boats belong to the Court, which belongs to her, so that strictly it isn’t stealing. You do it as though it were. You have the mooring cut and the sail up before the watchman has found his other shoe.\n\nXing Lan stands in the bow with her hair flying and shouts numbers that mean nothing to anybody. “To the left, darling,” says Ming Yue, with her ear over the side. “It’s in a hurry. It’s heard us.” Out ahead, over the black line of the ridge, the smallest star in the sky is running away from you.`,
          },
        ],
      },
      {
        title: "Page Six Hundred",
        place: { art: "realmplaces/starfall_celestial_court_terraces", name: "The Eastern Ridge" },
        pages: [
          {
            by: 0,
            say: [
              `The ridge is a good deal steeper than it looks on a chart. By the third bell Xing Lan has fallen into a stream, met a badger and been stung by something, and reported each of these to you as a triumph.\n\nThen Ming Yue holds up a hand. In the dark ahead of you, unhurried, a wheel is turning on a dry axle. There are ruts under your feet, worn so deep into the rock that the heather has grown up along both sides like a hedge.`,
              `You climb the ridge the next night with no lamps, while forty astrologers measure a chimney for you with a great deal of noise. Ming Yue goes in front. She walks as though the dark were a room that she had furnished.\n\nWhen she holds up her hand you hear it too, unhurried, close by: a wheel turning on a dry axle. The ground beneath your feet is cut by two ruts, worn so deep into the rock that they must have taken a lifetime.`,
              `You run the cloud-boat aground in a thorn bush, which Xing Lan says she had never pictured herself doing, and climb out onto the ridge with your sleeves in ribbons.\n\nThe light has stopped. It hangs on ahead, at the height of a tall man’s hat, shaking a little. Somebody is breathing hard. As your eyes get used to it you make out two ruts in the rock, a lifetime deep, and standing in them a small cart with one very dry wheel.`,
            ],
          },
          `On the cart there is a pole, and on the pole a lamp behind a lens, and between the shafts an old man in an astrologer’s cap that went out of fashion fifty years ago.\n\nHe sees who has come. He gets down on his knees in the heather. “I was going to have it back on the mark by second bell, Saintess,” he says. “It’s only that I’d put the kettle on.” His name is Fu. He used to have the care of page six hundred.\n\nSixty years ago, on a night in autumn, the Egg went out, as stars do. He was the only one who noticed. “It never had anybody else,” he says. “And the village children like to find it. So I thought, just until somebody says.”`,
        ],
        ask: "Xing Lan has not made a sound. She has known that star since she was six. “Sixty years,” she whispers, and her hand closes on yours. “I’ve been wishing on a man with a cart. What do I say to him?”",
        answers: [
          {
            label: "“Ask him if the kettle’s still on.”",
            tone: "righteous",
            warms: "xinglan",
            reply: `It is. He has a hut the size of a cupboard, with one cup, and the four of you pass it round. He tells her how you work out the speed of a star when you have to be it. He has a rhyme.\n\nThere’s a flat stone where he allows himself a biscuit. “But it was so steady,” she keeps saying. “I set my watch by you.” Old Fu goes slowly crimson with pride. Outside Ming Yue has propped the lamp up on its mark, and is telling it something in a low voice, or perhaps singing.`,
          },
          {
            label: "Take the shafts. It’s behind time",
            tone: "demon",
            reply: `“How far behind is it?” you ask him. He looks at the sky, and is a professional man again. “Twenty breaths, sir.” You pick up the shafts. It is heavier than it looks; he has been doing this at seventy-nine. You run.\n\nXing Lan runs along on one side with her enormous boots flapping, calling out the marks, and old Fu trots on the other side and cries, “Smoother, sir! It’s not a turnip!” By the flat stone the Egg is where it should be. Far below, in the village, someone who could not sleep has just found it.`,
          },
          {
            label: "“Say nothing yet. Oil the wheel.”",
            tone: "neutral",
            warms: "mingyue",
            reply: `You take the flask from your belt and get down beside the axle. It gives everyone something to look at. “Must you?” says Ming Yue. “I’d just got used to it.” The wheel turns without a whisper.\n\nOld Fu listens to that, his mouth a little open. “I never noticed that it was so loud,” he says. “I thought it was my knees.” And Xing Lan, who has frightened emperors, begins to laugh, and has to sit down in the heather and wipe her eyes on her sleeve.`,
          },
        ],
      },
      {
        title: "The Great Count",
        pages: [
          {
            by: 1,
            say: [
              `She goes up to the hut every night that week with a second cup in her sleeve. She comes down with grass on her skirts and facts about badgers.\n\nBut it is the last week of autumn, and the Court is polishing its glasses for the Great Count, when each star in the catalogue is measured by every eye at once from dusk to dawn. There’ll be no going to look for a shawl. “He’ll have to do the whole ridge without his biscuit,” says Xing Lan.`,
              `For six nights running the Egg has kept better time than it has in years, and on each of those mornings you have had blisters. “The hands of a boatman,” remarks Ming Yue, who has asked to look at them, and who takes rather longer over it than she needs to.\n\nBut this is the last week of autumn, and at its end comes the Great Count, when each star is measured by every eye in the Court from dusk to dawn. There will be nowhere to stop and change over.`,
              `Without its squeak the Egg goes over the ridge like a thought. Ming Yue complains that she can’t sleep, now, for the quiet; she has written the old wheel down as a waltz.\n\nBut this is the last week of autumn, and at its end comes the Great Count, when each star in the catalogue is measured by every eye in the Court from dusk to dawn. Old Fu has oiled his knees as well, he says. It has not helped them as much as it did the cart.`,
            ],
          },
          `On the eve of the Count he comes to the tower himself, in his good cap, with the key of the hut on a string.\n\n“It’s time that I stopped, Saintess. I dropped it on Tuesday. It lay in the bracken for a full minute, and I thought, some child’s looking.” He lays the key on the great brass table, on top of the sky.\n\nXing Lan does not pick it up. “If it’s measured, they’ll find it out,” she says to you. “If it’s dark, they’ll strike it off the page. It’s only the Egg. No one steers by it.” Ming Yue plucks one string, very softly. “Someone does, darling,” she says.`,
        ],
        ask: "The lamps of the Great Count are being lit all round the gallery. Xing Lan looks at you with no light in her eyes at all but the ordinary kind. “I don’t know how this ends,” she says. “You choose.”",
        answers: [
          {
            label: "Change the entry in the catalogue",
            tone: "neutral",
            warms: "xinglan",
            reply: `She writes it herself, on page six hundred, in ink that nobody will ever dare to question. ‘Egg. Wanders a little. Tires easily. Not to be measured.’ She blots it. “It’s the first lie I’ve told in the catalogue,” she says, looking pleased, “and it’s the only entry that’s strictly correct.”\n\nSo on the night of the Count every glass in Starfall turns politely aside for an hour, and old Fu goes over the ridge at his own pace, with a biscuit, and stops to look at the view.`,
          },
          {
            label: "Give him forty pairs of legs",
            tone: "righteous",
            reply: `You wake the junior astrologers, and Xing Lan tells them about the Egg. She expects a scandal. She gets a queue. By midnight they have drawn up a rota, with a rhyme to go with it, and they fight for the last hour before dawn, when the biscuit is.\n\nThe best theorist in the Court turns out to be hopeless on corners. On the night of the Count it is measured by every eye in Starfall and found to be perfect. Old Fu rides on the back of the cart in his good cap, giving orders to a star.`,
          },
          {
            label: "Hang him a real one",
            tone: "demon",
            warms: "mingyue",
            reply: `“You can’t just put up a star,” says Xing Lan. “I’ve put some out,” you say. You go up alone, past the last of the air, to where the Egg used to be, and there is still a little warmth in it, like a hearth.\n\nIt takes most of what you have. When you come down there is frost in your hair, and it is burning up there, small and faint and exactly as it was. Old Fu looks up for a long time. Then he blows out his lamp. “She’s a breath fast, sir,” he says.`,
          },
        ],
      },
    ],
    ends: [
      "By order of the Saintess Xing Lan, and with the Sovereign as witness, the star called the Egg was entered in the catalogue as one that wanders a little and tires easily, and is not to be measured.",
      "On the night of the Great Count the star called the Egg was found to keep perfect time. Forty junior astrologers of Starfall share the secret of it with the Sovereign, and a rota, and a tin of biscuits.",
      "The star called the Egg, which had gone out sixty years before, was relit by the Sovereign on the night of the Great Count. An old astrologer who had stood in for it reported it slightly fast.",
    ],
    later: [
      {
        who: "xinglan",
        talk: {
          id: "xinglan_rt_stray_star",
          line: "I’ve been wondering what else is a man with a cart. I looked at the moon last night for an hour, Sect Master, in quite a new spirit. I found myself hoping that somebody had brought her a sandwich.",
          replies: [
            { say: "Do you still wish on the Egg?", back: "More than ever! It used to be only a light, frankly. *She leans in, pleased.* Now when I wish on it I know that somebody once got up out of bed for me. It’s a far better class of star." },
            { say: "You didn’t look ahead once", back: "I didn’t! I had my hands over my eyes the whole way up. If I’d peeked, I’d have known by the first bell, and I would never have met the badger." },
          ],
        },
      },
      {
        who: "mingyue",
        talk: {
          id: "mingyue_rt_stray_star",
          line: "I’ve finished the waltz, darling. The one with the squeak. I played it in the village under the ridge, and an old woman began to laugh, right out loud, with a snort in it. She says it’s exactly like her brother’s cart.",
          replies: [
            { say: "You finally wrote a funny one", back: "I did, didn’t I? *She sounds as if she daren’t move.* By accident, lying down, in the middle of the night. I’ve been trying for years. It was only that something needed oiling." },
            { say: "Play me the squeak", back: "It’s on the second beat. There. You’re smiling, darling, I can hear it, it’s a sort of F. I’ve kept that hitch in. Everybody I’ve ever liked has got one." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Chi Yue and Lin Yue: the headache */
  {
    id: "rt_headache",
    title: "The Matriarch’s Headache",
    place: { art: "realmplaces/crimson_eclipse_abyss_table", name: "The Long Table, Crimson Eclipse Abyss" },
    cast: ["chiyue", "linyue"],
    chapter: 11,
    hook: "Thirty thousand years old, and nobody has ever brought her soup",
    parts: [
      {
        title: "Nobody’s Patient",
        pages: [
          `Nine hundred murderers in stockinged feet are lined up along the rim of the Abyss, and every one of them has a finger to his lips. The Matriarch has had a headache for nine days.\n\nShe receives you lying flat on the Long Table among the wine jars, with a wet cloth over her eyes. “I’m dying, boy,” says Chi Yue. “It’s very dull. I’d hoped that there would be more noise in it.” A jar rolls off the table and breaks.\n\nAll along the rim nine hundred men wince. “If anyone out there says ‘sorry’,” she adds, “I’ll have his boots.”`,
          `You have brought Lin Yue. She has walked down through the wound in the sky with her medicine box held in front of her like a shield, and she hasn’t stopped apologising to people since the gate. “Matriarch? I’m sorry. Who generally looks after you?” “After whom?”\n\n“After you. When you’re ill.” The cloth doesn’t move. “I’ve had the sky fall on me, child. I’ve buried three Monarchs. One gets up.”\n\n“Yes, but...” Lin Yue’s voice has gone very gentle. “Who brings the soup?” It is a while before there is an answer, and it is sulky. “I don’t know what you mean by soup,” says the oldest woman in the world.`,
        ],
        ask: "“I’m not going to be examined,” Chi Yue tells the ceiling of the universe. “I bite. Tell her that I bite, boy.” Lin Yue looks at you. Her chin is trembling, and it is also up.",
        answers: [
          {
            label: "Bet she can’t lie still an hour",
            tone: "neutral",
            reply: `One eye appears from under the cloth. “What’s the stake?” “If you move, she examines you.” “And if I don’t?” “I pour for the Steward. He sits.” The eye goes past you, to where the Steward has been standing for nine thousand years. She lies down again at once.\n\nIt is a magnificent effort. She holds out for nearly a quarter of an hour, and then Lin Yue, kneeling beside the table, says to nobody in particular that she has heard the dice in the Abyss are loaded. “They are NOT!” says Chi Yue, sitting straight up.`,
          },
          {
            label: "Lie down on the table yourself",
            tone: "righteous",
            warms: "linyue",
            reply: `You move a jar and stretch out beside her. “Do me first,” you say to the healer. Lin Yue understands immediately. She takes your pulse, and frowns, and asks how you are sleeping, and says “hm” in a way that costs you some peace of mind.\n\nYou are given a bitter thing on a spoon. You open your mouth for it like a lamb. Beside you the cloth has been pushed up a finger’s breadth. “What’s she giving him?” says Chi Yue. “Why’s he got one? What does it do?” After a moment she puts out her own wrist.`,
          },
          {
            label: "“Lie still. That’s an order.”",
            tone: "demon",
            warms: "chiyue",
            reply: `There isn’t a sound along the whole rim of the Abyss. The Steward shuts his eyes. Chi Yue lifts one corner of the cloth and looks at you, with an eye that has watched mountains wear away. “Say that again,” she says.\n\nYou say it again. “Well,” says the Matriarch slowly. “Nobody’s tried that since the glaciers.” She lies back. She folds her hands on her stomach. She looks so thoroughly pleased that it must hurt her head. “Go on, then, child. Quickly, before I remember who I am.”`,
          },
        ],
      },
      {
        title: "The Quiet Jars",
        place: { art: "realmplaces/crimson_eclipse_abyss_vault", name: "The Vault of Jars" },
        pages: [
          {
            by: 0,
            say: [
              `A bet is a bet, and Chi Yue honours it with groans. Lin Yue asks questions and writes the answers down. Is it worse at night? It is. Is it better in the morning? It is, till she’s been down to the Vault. “And what do you do in the Vault?”\n\n“Mind my own business in it.” “I’m sorry,” says Lin Yue. “I’ll need to see that, please.” She’s so polite about it that they are halfway down the stair before the Matriarch notices she has lost another argument.`,
              `The pair of you make a poor sort of ward. Chi Yue wants to know what your pulse was, so that hers can be better. But Lin Yue has been putting small questions in between the spoons, and now she looks up.\n\nIt’s worst at night, then. And it always comes on after the Vault. “What do you do down there, Matriarch?” There’s no answer. “I’m sorry. I think I’ve got to see it.” “She’s got to,” you say. “You told me it was dull.”`,
              `She lies as still as a queen on a tomb for nearly half a day, on the strength of that order, and informs everyone who passes that she’s been told to.\n\nMeanwhile Lin Yue asks things. It is worse at night. It always comes on after the Vault. “Then I’ll have to look at the Vault,” says the healer, and shuts her box with a click. “Please. I’m sorry. But I will.” Chi Yue takes the cloth right off her face to have a proper look at her.`,
            ],
          },
          `The Vault goes back further than the lamps do. There are jars in it from floor to roof, and on every jar is a label in the same sprawling hand, since the Matriarch loses things, and has taken to keeping them here.\n\nShe walks along the row with her sleeve trailing. She picks up a jar and holds it at arm’s length. She turns it to the light. She puts it back, and says something funny about the wine.\n\nThen she sends Lin Yue for a glass of water, and as soon as the girl is out of sight the smile comes off like a hat. “They’re going quiet, boy,” she says. “The little ones. I pick one up, and there’s nothing on it. It’s only a smudge. It started down at the old end.”`,
        ],
        ask: "Her fingers have closed on your wrist, and they aren’t playing. “I’ve lost a dance already, and a smell. Is it all going? Don’t you be kind to me. Is it?”",
        answers: [
          {
            label: "Uncork the oldest. “What is it?”",
            tone: "demon",
            reply: `She cries out as the seal breaks. Nobody has touched that jar in twenty thousand years. You hold it under her nose. “Without the label,” you say. “What is it?”\n\n“Hay,” snaps Chi Yue, furious. “Wet hay. And smoke, and that’s my aunt’s bread, she burnt it, she always... There was a dog. He’d one ear.” She stops.\n\nShe stands there with her hand over her mouth. “He’d one ear,” she says again, through her fingers. “I hadn’t written that down. That isn’t on the label, boy.” “No,” you say. “It wouldn’t be.”`,
          },
          {
            label: "Call the healer back, and tell her",
            tone: "righteous",
            warms: "linyue",
            reply: `“She’ll look at me,” says Chi Yue. “Yes.” “With that face.” “It’s a good face to be looked at with.” Lin Yue comes back, and gives her the water, and hears it all without once saying that she’s sorry.\n\nThen she asks for the sprig that is pinned inside the Matriarch’s sleeve, and what it is called, and who gave it to her, and what the weather was. Chi Yue tells her. It takes a quarter of an hour, and has three songs in it. “Thank you,” says Lin Yue. “That’s not a person who is forgetting anything.”`,
          },
          {
            label: "Read a label out, and get it wrong",
            tone: "neutral",
            warms: "chiyue",
            reply: `You take one down from the dimmest shelf and squint at it. “‘Tu fell in the well,’” you read. “The soup, boy!” “It says ‘well’.”\n\n“It was SOUP. He’d a yellow coat on.” You try the next. “‘The lilies died.’” “They came UP! That was the whole point of them!” She puts you right on nine jars, one after another, in rising fury.\n\nAt the tenth she hears herself. You hold out the jar. She looks from it to you. “You rotten boy,” says Chi Yue, not very steadily.`,
          },
        ],
      },
      {
        title: "The Diagnosis",
        place: { art: "realmplaces/crimson_eclipse_abyss_vault", name: "The Vault of Jars" },
        pages: [
          {
            by: 1,
            say: [
              `The smell of that jar has got into everything. Up on the rim nine hundred exiles are homesick and can’t think why. Chi Yue has had the cork made into a brooch. “So it’s all there,” she keeps saying. “It’s only the lid that’s stuck.”\n\nAnd Lin Yue, who has been going along the shelf, holding one label after another against the lamp, says in a small voice, “Matriarch? Would you read me this?” She steps back three paces. “And now this?” She comes in close.`,
              `All that evening the healer goes about with a little crease between her eyebrows. She asks the Matriarch to thread a needle. She asks her how many exiles there are on the far rim. “Nine hundred and four, and one of them’s picking his nose.”\n\nChi Yue answers without turning her head. The far rim is nine miles off. “And the needle?” “What needle?” says Chi Yue. Lin Yue puts down her pencil, and picks it up. She has begun, very slightly, to smile.`,
              `The Matriarch will not forgive you for the soup. She has told it to everybody. And Lin Yue has listened to it three times over, with her head on one side. “You remembered every one of them, though,” she says. “It’s only that you couldn’t tell which jar.”\n\nShe takes the jar from you and carries it slowly away down the Vault, five paces, ten, twenty, holding it up. “Now?” she calls. “‘He sang in his bath,’” reads Chi Yue, from twenty paces off. “Oh, no,” says Chi Yue.`,
            ],
          },
          `There is a dreadful hush. “I tore open the sky,” says the Matriarch. “Yes,” says Lin Yue. “It’s a very long way off. You’d have seen that beautifully.”\n\nShe is shaking, and she goes right on. “It happens to everybody. Our old neighbour on the terraces had it at fifty. You’ve done very well. You have been reading nine hundred verses of somebody’s poem, and all these, by one candle, and frowning at them. That’s your headache.”\n\nFrom her box she takes two rounds of polished crystal in a wire frame, which one of the exiles has spent the night grinding. He used to make lenses, before the murders. She holds them out. “I’m not sorry,” says Lin Yue, faintly amazed. “Put them on, please.”`,
        ],
        ask: "Chi Yue looks at the spectacles as she never looked at Heaven. “I’ll be laughed at,” she says to you, out of the corner of her mouth. “By people who’ve been afraid of me since the ice. Think of something, boy.”",
        answers: [
          {
            label: "Put a pair on yourself, and go up",
            tone: "demon",
            warms: "chiyue",
            reply: `There’s a second pair. You hook them over your ears, and the Vault swims, and you offer her your arm. The Steward sees the two of you come up the stair. His face does not alter. He goes away, and returns wearing the bottoms of two wine glasses, in wire.\n\nBy supper Marshal Tu has a pair. By the week’s end nine hundred exiles are walking into the furniture with immense dignity. “I’ve started something,” says Chi Yue, peering round at them over the top of hers. “Look, boy, that one’s got a wart. Has he always had a wart?”`,
          },
          {
            label: "Swear that they’re a weapon",
            tone: "neutral",
            reply: `By nightfall it is known the whole length of the Abyss that the Matriarch has got the Eyes of the Drowned Monarch, through which nothing false can be hidden. Lin Yue is asked to confirm it, and says in her tiny truthful voice that they do make things a great deal clearer.\n\nThe first time Chi Yue puts them on at table, a dozen men confess to stealing spoons. She turns over a label, and reads it, and reads the next. “It’s ‘plums’,” she says to herself. “I’d thought it said ‘plague’. I’ve been walking round that one for years.”`,
          },
          {
            label: "“Then I’ll read them to you. Evenings.”",
            tone: "righteous",
            warms: "linyue",
            reply: `Nothing is said for a time. “All of them?” says Chi Yue. “There’s a few thousand.” “I’m not in a hurry.” The spectacles go into her sleeve, for emergencies.\n\nThat night you sit against the oldest shelf with a lamp, and take the jars as they come, and the Matriarch lies with a cushion under her head and tells you what each of them leaves out.\n\nLin Yue has brought soup. She has not asked anybody. She puts it down where a hand can reach it. “So that’s soup,” says Chi Yue, some time later, to the empty bowl.`,
          },
        ],
      },
    ],
    ends: [
      "The Matriarch Chi Yue was cured of a headache by the healer Lin Yue, and by two rounds of crystal. The Sovereign wore a pair beside her. For a month no one of any standing in the Abyss was seen without.",
      "The Matriarch Chi Yue was cured of a headache, and acquired in the same week the Eyes of the Drowned Monarch, by which nothing false can hide. The Sovereign and the healer Lin Yue have never been drawn on the matter.",
      "The healer Lin Yue found that the Matriarch’s headache came of reading small print by one candle. The Sovereign now reads her jars aloud of an evening, and it is thought that they will be at it for some years.",
    ],
    later: [
      {
        who: "chiyue",
        talk: {
          id: "chiyue_rt_headache",
          line: "The little healer sends me a note at every new moon. ‘Are you eating? Are you sleeping? Do you hold it further away?’ The cheek of it. I’ve had them put in a jar, boy. What’ll I write on the label? It’s got to be large.",
          replies: [
            { say: "‘Somebody asked’", back: "*She says it over, without any sound.* That’ll do. That’ll do very well. You write it, your hand’s bigger. And don’t look at me like that, I’ve something in both my eyes." },
            { say: "‘Do as you’re told’", back: "Ha! She’d like that. Do you know that she said ‘no’ to me? Flat out. I’d asked if I could have the soup without the soup. Nobody’s been so firm with me since my mother." },
          ],
        },
      },
      {
        who: "linyue",
        talk: {
          id: "linyue_rt_headache",
          line: "I keep thinking of it, Senior Brother. She was so frightened, and she’d made it into a joke, and sent me off for water. I’ve started going back when people send me for water. Do you... send me for things?",
          replies: [
            { say: "Sometimes. Yes", back: "I thought so. It was the ginger, wasn’t it? Nobody needs that much ginger. *She slides her fingers onto your wrist.* I won’t ask. I’ll just come back faster." },
            { say: "You weren’t afraid of her", back: "I was terrified! My knees went like this, the whole way down. But she had a sore head, and nobody had even dimmed the lamps. I was too cross to be sorry." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- After the ending. Lin Yue and Lu Chen: the gate */
  {
    id: "rt_first_page",
    title: "The First Page Nobody Wrote",
    place: { art: "halls/grand_gate_3", name: "Grand Mountain Gate" },
    cast: ["linyue", "luchen"],
    after: "ending",
    hook: "Three hundred hopefuls, twenty beds, and not one golden thread",
    parts: [
      {
        title: "Three Hundred Wrists",
        pages: [
          `It’s the first intake since everything changed, and three hundred people are standing on your stair in the rain. You know how this used to go.\n\nYou would have looked down from the gate, and one thread in the crowd would have shone like a lit fuse. You look now. You see a girl with a parrot. You see two brothers sharing a hat.\n\nYour Fate Sight goes along the line from wrist to wrist, and has nothing to say about any of them; it is like putting your ear to a house where everyone is asleep. “Which are the great ones, Big Brother?” whispers Lu Chen. “I haven’t the least idea,” you tell him, and find that you’re smiling.`,
          `The elders are taking it badly. “How are we to choose?” says Elder Qiu, who is holding twenty wooden tallies, one for each bed. Lu Chen has marked out a course with chalk and rope.\n\nLin Yue has been down the line with bandages, and has stopped at the very front, where a man of sixty-one is sitting on a barrel that he made himself. Bian the cooper has stood at the gate of every sect in the province, every spring, for forty years.`,
          `“They’d take my wrist,” he tells you, cheerfully enough, “and say there’s nothing written there. Is there now?” “No,” you say. He nods. “And that lad behind me, in the gold?”\n\n“No. Nor for anyone.” Old Bian considers this. Then he puts his hands over his face, and his shoulders shake, and it’s some time before you can tell that he is laughing. “Then I’m level,” he says.`,
        ],
        ask: "“Twenty beds, Big Brother!” says Lu Chen. He has lost his chalk. It’s behind his ear. “And no signs! No halos! So what do we look for?”",
        answers: [
          {
            label: "“Tests at dawn.” Then watch tonight",
            tone: "neutral",
            warms: "linyue",
            reply: `“Get some sleep,” you call down the stair. “It’ll be hard.” Then you put out the big lamp, borrow a porter’s cloak, and go and sit among them in the wet. Lin Yue is there already with a basket, looking like somebody’s cousin.\n\nNo one is ever as much himself as on the night before the test. You see who keeps his fire to himself. You see who goes from one group to another with a kettle. Lu Chen has disguised himself with a hat, and has saluted everybody.`,
          },
          {
            label: "“Bring that lion up. All of you.”",
            tone: "demon",
            warms: "luchen",
            reply: `At the foot of the stair lies the new stone lion for the gate. It weighs as much as six oxen, and the masons gave it up at the first bend. “That’s the test,” you say. “It’s to be up here by tomorrow.” There’s a roar.\n\nThree hundred would-be immortals fall on it at once, and it does not move by the breadth of a hair. Lu Chen is hopping from foot to foot. “Can I help? Is it cheating if I help?” Lin Yue is setting out her splints in a row, by size.`,
          },
          {
            label: "“We’ll ask them. One at a time.”",
            tone: "righteous",
            reply: `So you have a table carried out under the gate, and three stools, and a pot of tea, and they come up out of the rain one after another and tell you why they’re here. It takes a day and most of a night. Some have learned it by heart.\n\nOne wants to fly. One wants to be somewhere that her uncle isn’t, and Lin Yue gets up without a word and gives her the first tally. Lu Chen cries at nine of them. By midnight Elder Qiu has stopped looking at wrists, and has begun pouring.`,
          },
        ],
      },
      {
        title: "The Boy in Gold",
        pages: [
          {
            by: 0,
            say: [
              `By the third watch you have learned a great deal, and most of it concerns one fire near the bottom, where old Bian is mending the straps of other people’s packs. The queue for him is longer than the one for the gate.\n\nThe boy in gold hasn’t lit a fire. He is standing in the dark a little way off with his arms wrapped round himself. He doesn’t know how you go about joining one. When the old man holds up a strap and says, “Hold this,” he looks behind him.`,
              `By sundown the lion has come up as far as the second landing. No hero did it. Old Bian did it, when they had all worn themselves out, by asking who had a barrel.\n\nHe had them saw his own into staves, for rollers. “Left side, rest. Right side, heave.” The boy in gold had thrown himself against that stone since noon with every noble cry there is. Now he’s on his knees in the mud, setting rollers where he’s told to. He looks dazed. It had moved.`,
              `The last to come up to the table is the boy in gold. He sits down as though he’d been taught how to, and says that his name is Fan Zhao, and that he is destined for greatness.\n\nThen he hears it. He tries again. “I was. There was a sage at my cradle. I can’t...” He looks at his hands. Old Bian has come back for his umbrella, and stops. He pulls out the third stool and sits down on it with a grunt. “Hold this,” he says, and gives the boy a cup.`,
            ],
          },
          `Fan Zhao is nineteen. He tells it to the fire, mostly. He never fell off a cliff without landing beside a treasure. Masters would stop him in the road. Then one morning this spring he woke up, and it was quiet. “I went to the cliff again,” he says. “I only broke my wrist.”\n\nLin Yue has been looking at it. It has set crooked, and she takes it onto her lap. “I don’t know how to do anything,” says the boy who was going to be great. “It always just happened.”\n\n“Sixty-one years,” says old Bian, “and nothing ever just happened to me. I can do pretty near everything. I’m not very good at it.” They look at each other across the fire with great curiosity.`,
        ],
        ask: "Then the boy turns to you, with his wrist in her hands and the gold thread coming off his collar. “They said that you could see it,” says Fan Zhao. “What am I, sir, if nobody wrote it down?”",
        answers: [
          {
            label: "“Nineteen. It’s a good thing to be.”",
            tone: "righteous",
            warms: "luchen",
            reply: `He seems to be waiting for the rest. There isn’t any. “I’m twenty-two!” says Lu Chen, coming to your aid. “I couldn’t do anything at nineteen either! I’d challenged a man to ducks!” He explains about the ducks. It takes him some time, with gestures.\n\nAt the end of it Fan Zhao makes a rusty kind of sound, and claps his good hand to his mouth, horrified. He asks Lin Yue whether it’s serious. “It’s a laugh,” she tells him, tying off the bandage. “They’re often stiff at first.”`,
          },
          {
            label: "“Hold out the other hand. Now make a fist.”",
            tone: "demon",
            reply: `He does. You look it over as a smith would. There’s mud on it, and a new blister the size of a coin. “When did you get that?” “Tonight. I was holding things.” “Did it happen to you, or did you do it?” Fan Zhao looks down at the blister.\n\nYou can see him working it out. He puts his thumb on it, and winces, and does it again. “I did it,” he says slowly. “That one’s mine.” Old Bian says that he’s got eleven of those, and a very fine corn, if anybody’s interested.`,
          },
          {
            label: "“Late. He’s forty years ahead of you.”",
            tone: "neutral",
            warms: "linyue",
            reply: `The boy blinks. He looks at the old cooper, with his bad teeth and his patched knees, as he must once have looked at old men with swords on mountaintops. “Forty years,” he says. “Of what?”\n\n“Hoops, mostly,” says Bian. “How do you do a hoop?” It is well past midnight. Lin Yue meets your eye and presses her lips together. When you look down again from the gate there are two heads bent over one bit of iron, and an impatient voice is saying, “No, lad. You’ve got to listen to it.”`,
          },
        ],
      },
      {
        title: "The Twentieth Bed",
        pages: [
          {
            by: 1,
            say: [
              `In the morning Fan Zhao is heard to laugh twice more, once at a duck. By noon nineteen of the tallies have gone. The girl with the parrot has one, and the parrot has tried to eat it.\n\nThe two brothers have one each, and have thrown away the hat and then gone back for it. Elder Qiu has got quite reckless. He gave the eighteenth, he tells you, to a woman who had argued with him, and he can’t remember when he last enjoyed anything so much.`,
              `In the morning Fan Zhao has four blisters, and is showing them to people. By noon nineteen of the tallies have gone. The girl with the parrot has one, and so has a quarryman who had only come up to deliver the gravel.\n\nThe two brothers have one each. Elder Qiu gave the eighteenth, he tells you, to a woman who had argued with him the whole way up the stair, and he can’t remember when he last enjoyed anything so much.`,
              `In the morning there is a hoop hanging on the gatepost. It isn’t round. Fan Zhao walks past it several times, to see it from different sides.\n\nBy noon nineteen of the tallies have gone: to the girl with the parrot, to both of the brothers, to a woman who argued with Elder Qiu until he gave her one to make her stop. “I’d forgotten,” the elder says to you, pink in the face. “One used to be able to just like people.”`,
            ],
          },
          `So there is one bed left, and Lu Chen and Lin Yue have stopped speaking to each other over it. You wouldn’t have guessed the sides. “Fan Zhao!” says Lu Chen. “He’s got nobody, Big Brother! He’s got a coat! If we send him down there now, he’ll go back to that cliff!”\n\n“Bian,” says Lin Yue. Her voice is soft, and it doesn’t shake at all. “Forty years, Lu Chen. Everyone always had a good reason. I won’t be the next person with a good reason.” They both turn round and look at you.\n\nDown on the stair the cooper and the boy are sitting side by side on what is left of the barrel. They have heard every word, and are pretending to admire the view.`,
        ],
        ask: "Elder Qiu holds the last tally out to you on his open palm. “Your mountain, Sect Master,” he says. “And there’s nothing up there to tell us that we’re wrong.”",
        answers: [
          {
            label: "Snap the tally. “Everyone comes in.”",
            tone: "demon",
            warms: "luchen",
            reply: `“There are twenty beds!” wails Elder Qiu. “There are nine halls,” you say, “and I own a forest.” The noise from the stair can be heard at the border market. That night two hundred and eighty people sleep in rows on the arena sand, and in the morning old Bian goes along them with a stick of chalk, measuring.\n\nHe’s in charge of beds. By the first frost there are three new dormitories, a little crooked. Over the last door there’s a hoop nailed up, for luck, or in its place. Lu Chen salutes it whenever he goes by.`,
          },
          {
            label: "“Bian. And in spring I want the boy.”",
            tone: "righteous",
            warms: "linyue",
            reply: `Old Bian holds the tally in both hands. He reads it, though it only has a number on it. Fan Zhao is the first to thump him on the back. “I’d rather, sir,” he tells you, and he’s telling the truth. “I want to come up here with something that I did.”\n\nHe goes down with the key to a cooper’s shop. On the first warm day there he is again, dripping, with a barrel on his shoulder that he has filled at the ford. It hasn’t leaked. Lu Chen carries them both the last hundred steps.`,
          },
          {
            label: "Let them examine us first",
            tone: "neutral",
            reply: `“You’ve looked at them,” you say. “It’s only manners.” So Lu Chen and Lin Yue are put on the stools, and three hundred people file past and ask them things. Do you shout? What’s for breakfast? Has anyone ever been sent home for crying? “Is it lonely?” asks the cooper. “It was,” says Lin Yue. “It isn’t now.”\n\nBy evening a good many have decided that what they really want is to go to sea. There turn out to be beds enough. Fan Zhao has the one by the window. He asked for it. He had never asked for anything before.`,
          },
        ],
      },
    ],
    ends: [
      "In the first year without golden threads three hundred people came to the gate for twenty beds. The Sovereign broke the last tally and let them all in, and the dormitories are the work of a cooper of sixty-one.",
      "In the first year without golden threads the Sovereign gave the last bed at Cloudpeak to a cooper who had been refused for forty years. A boy once promised greatness kept his shop that winter, and came back with a barrel.",
      "In the first year without golden threads the Sovereign had the applicants examine the sect. Many went home content, having asked what was for breakfast. Those who stayed had chosen it, which had not been done before.",
    ],
    later: [
      {
        who: "linyue",
        talk: {
          id: "linyue_rt_first_page",
          line: "Old Bian came to the infirmary today, Senior Brother. Splinter. He held his wrist out to me, quite calmly, and it’s the first time I ever saw him do it as if a wrist was just a wrist. I took rather a long time over the splinter.",
          replies: [
            { say: "How’s his sword work?", back: "Dreadful. He’s so happy. *Her eyes have gone very bright.* He asked what I thought he’d be in forty years. I said I didn’t know. And we both just sat there and enjoyed it." },
            { say: "You fought Lu Chen for him", back: "I did, didn’t I? I didn’t say sorry until the next morning. Lu Chen says it was a very good fight. He bowed to me. He’s asked for a rematch." },
          ],
        },
      },
      {
        who: "luchen",
        talk: {
          id: "luchen_rt_first_page",
          line: "Fan Zhao asked me how I knew I was meant to be a swordsman, Big Brother! And I said I didn’t! I just kept getting up! He wrote it down! Nobody’s ever written me down before! Was it the right answer?",
          replies: [
            { say: "It’s the only one there is", back: "Master always said so! I thought he said it because he’d run out of advice! *He stops, struck.* Big Brother... do you think that’s where all advice comes from?" },
            { say: "What did he do with it?", back: "He fell over nineteen times and got up nineteen times! He counted! On the twentieth he had a little sit-down, and Bian brought him a plum! I think he’s going to be all right!" },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Su Tang and Han Feng: the children's game */
  {
    id: "rt_what_children_say",
    title: "What the Children Play",
    place: { art: "cities/qingyun_market", name: "Behind the Market, Below Cloudpeak" },
    cast: ["sutang", "hanfeng"],
    after: "ending",
    hook: "The market’s children play at being you, with alarming accuracy",
    parts: [
      {
        title: "Dou’er Is the Sovereign",
        pages: [
          `“You’ve got to see this,” says Su Tang, “and you’ve got to promise not to have feelings about it.” She has you by the sleeve, behind the dumpling steamers at the border market. In the yard beyond them there’s a flight of three crates, and up it comes a girl of nine in a bedsheet.\n\nShe stops with her foot in the air over the third crate. She steps across it. She puts one hand on the gatepost, lightly, the way you’d touch a horse. Then she looks round at everyone, with terrible calm, and says to a hen, “Have you eaten?”`,
          `Su Tang’s nails are in your arm. It’s very good. There is a small boy with a gourd, who says “Heh.” There’s a girl who pours tea for people, whether they want it or not, and tells them what they did on Friday. (“I don’t do that,” says Su Tang.) The Sovereign in the bedsheet sits down to supper.\n\nShe counts the others, with her lips. She waits, and counts them all again. When they have gone to bed she gets up, and stands by herself at the top of the crates in the dark, which another child is making by holding up a mat.\n\nSu Tang’s chatter has stopped dead. “That’s not gossip,” she says. “That last bit. I’ve never told that. I’ve never told anyone that.”`,
        ],
        ask: "She turns round. Her eyes are quite hard. “Somebody’s been talking about you, Sect Master, and it isn’t me. What do you want done?”",
        answers: [
          {
            label: "“Find me who’s talking.”",
            tone: "demon",
            warms: "sutang",
            reply: `It takes her as long as it takes to buy a dumpling. She comes back pushing Han Feng in front of her by the belt.\n\n“It was a sick kid,” he says. “She wanted a story. I’d run out of bears.” He’s gone red under the stubble. “And then there was a queue. I never gave ’em anything that matters, kid. I said you step over the third stair. I said you count heads.”\n\nHe scratches his neck. “I didn’t tell ’em about the nights, though. I don’t know who told ’em about the nights.”`,
          },
          {
            label: "Go in and ask for a part",
            tone: "neutral",
            reply: `The game stops. Dou’er looks you up and down. “What can you do?” You say that you could be the Sovereign, if she wants a rest. There’s some whispering, and they have you walk up the crates. “You’re not very like,” she says kindly. “He’s sadder. And he’s taller.”\n\nYou’re given the part of a gate. From behind the steamers comes a dreadful wheezing. It’s Han Feng, who has been there all along with a bag of chestnuts. “Hold still, gate,” says the boy with the gourd. “Heh.”`,
          },
          {
            label: "Sit on the wall, and see the end",
            tone: "righteous",
            warms: "hanfeng",
            reply: `You sit down on the wall. It creaks, and Han Feng is beside you with a bag of chestnuts, not meeting your eye. The Sovereign stands on her crate in the dark. Then one by one the others get up again in their blankets, and climb the crates, and each of them says to her, very sternly, “Good night.”\n\nThe hen is made to say it. And at the end the girl in the bedsheet lies down, folds her hands and shuts her eyes. “That’s how it stops,” Han Feng says gruffly. “They won’t have it any other way.”`,
          },
        ],
      },
      {
        title: "Always the Torches",
        pages: [
          {
            by: 0,
            say: [
              `The riddle of the nights is solved by a six-year-old with her finger in her ear. “You go past our house,” she tells you. “When it’s late. You go down as far as the well, and up again.” They’ve all seen you.\n\nThere’s a lane of little windows along there, and it seems that you’ve been watched from every one of them. “We leave the lamp on for you,” she says. Han Feng looks into his gourd for some time. “Well,” says Su Tang, rather high. “There’s your leak.”`,
              `As a gate you are allowed to stay all week. You’re a success. From where you stand you hear a good deal, gates being furniture, as Su Tang points out, and furniture hears everything.\n\nThat is how you find out about the nights. “He goes by our house,” says a very small girl who is leaning on you. “Down to the well, and up again. We leave the lamp on.” Han Feng looks into his gourd. Su Tang turns away and does something to her sleeve.`,
              `You come back the next day, and there’s a cushion on the wall. A very small girl explains to you how they know about the nights. “You go past our house. Down to the well, and up again. We leave the lamp on for you.”\n\nThey all do, she says, the whole length of the lane. It is just manners. You had thought those people were bad sleepers. “Saying good night was my idea,” she adds. Han Feng looks into his gourd for some time, and finds it empty.`,
            ],
          },
          `But it’s the end of the lane that Su Tang is watching. In every game there’s a part nobody wants: someone has to be the men with the torches, who come up the stair to burn the mountain.\n\nEvery day it’s the same boy, and he isn’t made to. He asks. He’s called Shitou, he’s eight, and he does it with no pleasure at all, trudging up the crates with a stick while the others boo.\n\nShe makes one round of the well with a bucket and comes back speaking in short, flat words. “His father’s Sang the roofer. Two winters ago he was with that lot who came up our stair with fire. He was paid in rice. He ran. They live here now. He hasn’t slept either.”`,
        ],
        ask: "Han Feng taps his gourd twice, and nobody speaks. “The lad thinks you don’t know,” says Su Tang. “I can go on not knowing. I’m good at it. What do you want me to know, Sect Master?”",
        answers: [
          {
            label: "Go and ask the roofer about a roof",
            tone: "righteous",
            warms: "sutang",
            reply: `He opens the door, and sees who it is, and holds on to the frame. You say that the east dormitory lets in the rain. It’s true. You’re told that he is good.\n\nHe looks at your hands, and behind you, and at the maid with her basket. “Do you know who I am, my lord?” he says. “A roofer,” says Su Tang. “I’ve brought cakes. Is that kettle on?”\n\nHe turns round to see to it, and has to stand with his back to you a while. It’s a very small kettle, and takes him a long time to fill.`,
          },
          {
            label: "Tell the boy he’s doing it wrong",
            tone: "demon",
            reply: `You get down on your heels in front of him. “They weren’t like that,” you say. “I was there.” Shitou goes the colour of paper. “They didn’t stamp. They were cold, and most of them wanted to go home. One dropped his torch on the second landing and ran.”\n\nThe boy’s mouth has come open. “He was the bravest man on that stair,” you tell him. “It’s hard to run when everyone’s going the other way.” Nobody boos. Han Feng clears his throat, twice. “That’s so, son,” he says. “I’ve done both. Stamping’s easier.”`,
          },
          {
            label: "Have Han Feng tell a new story",
            tone: "neutral",
            warms: "hanfeng",
            reply: `“Heh,” says Han Feng. “I might have one.” He sits down on an upturned tub, and they come at him from all over the yard like sparrows. It’s about a soldier on the wrong side of a wall. It has a sergeant’s backside in it, and a goose, and it’s some way in before you see where he’s going.\n\nThe soldier looks at the torch in his hand, and thinks, what am I doing with this? And he puts it down. “And then what?” asks Shitou. It’s the first thing he has said all day. “Then he went home,” says Han Feng, “and mended his roof.”`,
          },
        ],
      },
      {
        title: "Market Night",
        pages: [
          {
            by: 1,
            say: [
              `Sang the roofer has been up on your east dormitory for nine days. He whistles. On the last of them he came down the ladder, stood in front of you, and got as far as “My lord, two winters ago,” and you said that you remembered it had been cold.\n\nSo he went back up and did the ridge again. Now it is market night, and he is at the edge of the crowd with his cap in his hands. All the crates in the yard have been put together to make a stage.`,
              `Everybody wants to be the torches now. There’s a waiting list. Shitou goes about it like a master, and shows them where to drop the stick, and how you look over your shoulder first. Yesterday a roofer came and stood by the wall and watched his son do it. He watched it three times.\n\nNow it is market night, and he’s at the edge of the crowd again, with his cap in his hands, and all the crates in the yard have been put together to make a stage.`,
              `Han Feng’s soldier has got into the game, and won’t leave. He puts his torch down so often that they’ve had to give him one that is only a carrot. Shitou plays him, and has a wife now, and a ladder. And he must have told it at home.\n\nFor it’s market night, and all the crates in the yard have been put together to make a stage; and there at the edge of the crowd stands Sang the roofer, with his cap in his hands, looking for a place where he will not be in anybody’s way.`,
            ],
          },
          `Half the valley has come. There are lanterns on strings, and a smell of frying. Dou’er comes to fetch you herself, in a new bedsheet with a cloud on it. Su Tang’s been sewing. “It’s the whole thing tonight,” she says. “With the fire, and coming back, and supper. Everybody’s got to be in it. You as well. You can be anything you want.”\n\nShe thinks this over, and is honest. “Except you. I’m you.” Behind her the boy with the gourd is being sick with nerves into a bucket, and Han Feng is holding his collar for him. “Breathe, son,” he’s saying. “I’m the same. I’m the same every time.”`,
        ],
        ask: "“Go on, Sect Master,” says Su Tang under her breath. She has a tray of paper hats, and her eyes are very bright. “They’ve been saving you a part. They just don’t know which. What’ll you be?”",
        answers: [
          {
            label: "The torches. And Shitou can be me",
            tone: "demon",
            reply: `Dou’er gives up the bedsheet only after serious talks. So on market night the Sovereign of Cloudpeak is an eight-year-old, standing at the top of nine crates with his chin up, and what comes up to him out of the dark with a stick is you. You do it properly.\n\nSomebody’s grandmother screams. On the top step you stop. The boy looks at you for a long time from under his crown. Then he puts out his hand, palm up, just as you do. “Have you eaten?” says Shitou. At the back a man has covered his face with his cap.`,
          },
          {
            label: "The gate. Somebody has to open it",
            tone: "righteous",
            warms: "sutang",
            reply: `You’re an excellent gate. You stand between two crates with your arms out, and when the torches come you shut, and when they’ve gone you open again, creaking, to great applause. Then Su Tang goes down through the crowd with her tray, and holds out a hat to Sang the roofer. “You’re a villager,” she says. “They’re short.”\n\nYou see him look up at the gate. You creak. You open as wide as you’re able to, and he comes up the crates and through, and his son shoves along on the bench to make room for him at supper.`,
          },
          {
            label: "The hen. It’s a speaking part",
            tone: "neutral",
            warms: "hanfeng",
            reply: `There’s a paper beak. You wear it with such gravity that the front row is lost at once. The torches fall over you, all nine; a fishwife has to be helped outside. At supper you’re counted, twice. “Have you eaten?” asks Dou’er, in your own voice, and you say what a hen says.\n\nIn the uproar no one sees who gave up his place on the bench to a roofer. Han Feng is laughing so hard that he’s crying, or it may be the other way about. “Good night, hen,” they tell you at the end, each one, very sternly.`,
          },
        ],
      },
    ],
    ends: [
      "On market night the children below Cloudpeak played the burning of the mountain. A roofer’s son was the Sovereign, and the Sovereign carried the torch, and at the top of the stair was asked whether he had eaten.",
      "On market night the children below Cloudpeak played the burning of the mountain. The Sovereign was the gate, and was much praised for his creak. When a roofer came to him in a paper hat he was seen to open.",
      "On market night the children below Cloudpeak played the burning of the mountain. The Sovereign appeared as a hen, to an ovation. A roofer was found a place at the supper, and was told good night with the others.",
    ],
    later: [
      {
        who: "sutang",
        talk: {
          id: "sutang_rt_what_children_say",
          line: "I followed you last night. I know, I know, but I did. Down to the well and up again. Every lamp in that lane was on, Sect Master. And I thought, I’ve lived on secrets since I could walk, and here’s a whole street keeping one, for nothing.",
          replies: [
            { say: "You could walk with me", back: "What, beside you? Not four steps back with a tray? *She smooths her apron, which was smooth already.* I’d talk, mind. All the way down. You’d have to go to the well twice to fit it in." },
            { say: "Do you pour for everyone?", back: "I do NOT tell people what they did on Friday. *A pause.* I told the baker. And your porter. And that elder. Oh, no. She’s got my hands on her hips and everything, that child." },
          ],
        },
      },
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_rt_what_children_say",
          line: "That roofer, Sang. He’s joined us of an evening. Doesn’t say much. Last night he asks me what you do with it, after. Having carried the thing. I told him, same as with anything else, friend. You put it down, and you find you’ve got a hand free.",
          replies: [
            { say: "Who told you that?", back: "Nobody. I got it off a carrot. *He wheezes.* Heh. You had to be there. You were there, kid. You were bloody awful." },
            { say: "Stick to bears, Han Feng", back: "Can’t. They’ve gone off bears. It’s all you, now, and what the hen said. I’ve been asked for the hen three nights running, and I’ve not got the voice for it." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Ye Wan'er and Qing Mo: the bad book */
  {
    id: "rt_bad_book",
    title: "A Very Bad Book",
    place: { art: "cities/inkstone_academy", name: "Ash Lane, Inkstone Academy" },
    cast: ["waner", "qingmo"],
    after: "ending",
    hook: "Somebody has published your life, and it’s wrong about everything",
    parts: [
      {
        title: "In Nine Volumes",
        pages: [
          `It is in nine volumes. There’s a queue for it all the way down Ash Lane. On the cover a man seven feet tall is laughing at some lightning, with a beard to his belt and a parrot. “That’s you, my saint,” says Ye Wan’er.\n\nShe has read it all in one night, and hasn’t been so happy since the last banquet that went wrong. “You’ve got a twin. You’ve got a tragic limp. In volume four you wrestle a whale.” ‘THE DREAD LORD OF CLOUD MOUNTAIN’, it says beneath, ‘BY A PERSON OF QUALITY WHO WAS THERE’.\n\nThe bookseller asks if you’d like to have it signed by the parrot.`,
          `Qing Mo has bought a copy too, so as to be thorough. It has four hundred and twelve slips of paper sticking out of it. She’s speaking more and more quietly. “He has you born in a desert. He has the Upper Tribunal upside down. On page ninety, Sect Master, he spells ‘Cloudpeak’ two ways in one sentence.”\n\nWan’er leans across you to turn the page. “And I’m in it for a paragraph~” she says. The purr has an edge like paper. “I have yellow hair, and I die of a chill. A chill, darling. I’ve been waiting all my life for a death scene, and he gave me the sniffles.”`,
        ],
        ask: "They look at each other over your shoulder. It is the first time that you’ve seen the two of them in perfect agreement, and it’s unnerving. “We are going to find him,” says Wan’er. “How would you like it staged?”",
        answers: [
          {
            label: "Buy the lot, and read it in public",
            tone: "righteous",
            reply: `You sit down on the edge of the fountain in Ash Lane, open volume one and begin to read aloud. You do the parrot. By the second chapter there’s a crowd; by the whale there are people on the roofs. A fat man in tears tells you that you have a real feeling for the part.\n\nQing Mo sits beside you, correcting under her breath, and Wan’er acts out her own chill on the paving stones with such abandon that an apothecary is sent for. Above the shop a curtain moves. Somebody is watching, with ink on his nose.`,
          },
          {
            label: "Join the queue as the parrot’s lawyer",
            tone: "neutral",
            warms: "waner",
            reply: `You find a long grey coat for the purpose. Your client, you inform the bookseller, is distressed. He has been represented as green. There is the matter of his remarks in volume six, which were made in confidence. Wan’er, in a veil, is the bird’s widow, and is sobbing beautifully.\n\nQing Mo has been told to look like a clerk, and does it with such cold perfection that the poor man begins to sweat. “I only print them!” he says. “The Person of Quality lives over the shop! He owes me rent!”`,
          },
          {
            label: "Walk in and ask for the author",
            tone: "demon",
            warms: "qingmo",
            reply: `You go to the head of the queue, and put volume one down on the counter. “I’m the Dread Lord of Cloud Mountain,” you say. The bookseller looks you over, from the hair to the shoes. “You’re the ninth this week, sir,” he tells you, not unkindly. “The last one had a parrot.” Behind you someone titters.\n\nThen Qing Mo lays her seal upon the counter, the one that has closed the histories of eleven dynasties, and the man stops smiling. He points at the ceiling. He goes on pointing at it for some time after you’ve gone up.`,
          },
        ],
      },
      {
        title: "Chapter Nineteen",
        pages: [
          {
            by: 0,
            say: [
              `He comes down to you by himself, in the end. He has been hanging out of the window since the whale. He’s a thin young man with inky cuffs called Ding, and he’s crying, and wants to know where you learned to read like that. “You did the pauses,” he says.\n\nThen he sees who is standing behind you. He has bound books in the Annals office for six years. He makes a noise like a kettle, and gets under the fountain steps. “Good morning, Ding,” says Qing Mo.`,
              `Over the shop there’s one room, one candle and one thin young man with inky cuffs, who tries to hide behind a cupboard that he has already sold. “I can explain the parrot,” he says.\n\nThen the clerk in grey puts back her hood. He has bound books for her in the Annals office for six years, and for a moment you think that he will go out by the window. “Good morning, Ding,” says Qing Mo. The widow of the parrot has started to laugh behind her veil.`,
              `Over the shop there’s a room as big as a cupboard, and a thin young man with ink to his elbows. He takes in your face, and the hair, and the shoes. “Oh, no,” he says. “You’re not tall at all.” Then he looks past you and turns quite grey.\n\nFor six years he has bound books in the Annals office, and he knows that sleeve. “Good morning, Ding,” says Qing Mo. He gets behind his chair. Wan’er sits down on the bed with volume five, and makes herself comfortable.`,
            ],
          },
          `“You were never there,” Qing Mo tells him. “No, madam.” “You have made all of it up.” “Yes, madam. My mother’s ill.” “Except for chapter nineteen,” says Wan’er. She has stopped smiling. She is turning the pages back. “I meant to ask about that. It’s good.” She reads it out to you, quite simply.\n\nThere’s a roof, in the rain. There’s a woman who is a notary by day, with a sword-cane, and a man who’s wanted in six provinces, and she’s there to serve him with a document.\n\nAll down the queue, it seems, people have been crying over chapter nineteen. Ding has shut his eyes. “I found it,” he whispers. “In a box marked ‘Drainage’.” You have never before seen Qing Mo go that colour.`,
        ],
        ask: "“Darling,” says Wan’er. She has let go of the book. Her voice has sunk to nearly nothing. “It’s yours.” The chronicler of the Upper Court looks at you as people look at an open window. “There are four hundred pages,” she says faintly. “I should like to die, Sect Master. Of a chill.”",
        answers: [
          {
            label: "“What does he say on the roof, after?”",
            tone: "neutral",
            warms: "waner",
            reply: `Qing Mo opens her mouth to say that it isn’t known. “He says, ‘Madam, you’ve dropped your seal,’” she says. “And she says that she knows. She dropped it on the way up. She has been climbing after it for eleven chapters, hoping that he’d...” She stops. No one is breathing.\n\nDing has got his pencil out, and Wan’er without looking takes it away from him. “Go on,” says Wan’er. She has slid down to the floor with her arms round her knees like a girl at her first play. “Don’t you dare stop there. What’s in the document?”`,
          },
          {
            label: "“He stole it. What’s the penalty?”",
            tone: "demon",
            reply: `“For theft from the Archive?” It steadies her at once. “A hand,” says Qing Mo. “Traditionally.” Ding puts both of his behind him. “But I should have to state in the charge what was taken,” she goes on, more slowly. “And by whom it was written.”\n\nIt is a pretty trap, and Wan’er watches her walk all round it. “How many people have read that chapter?” Qing Mo asks at last. “Twelve thousand, madam,” says Ding. She sits down on the bed. “I had thought of it as being for the silverfish,” she says.`,
          },
          {
            label: "“It’s the only true thing in the book.”",
            tone: "righteous",
            warms: "qingmo",
            reply: `“It has no sources,” says Qing Mo. “There isn’t a single date.” “No.” “It never happened, Sect Master.” “I know. I’d know her anywhere.” She takes this in. A little ink has run down her brush, onto her wrist, and she hasn’t noticed.\n\nOutside, somebody at the head of the queue is telling somebody else about the bit with the hat, and her voice cracks. The chronicler of six hundred years of facts gets up and goes to the window, to hear better. “She’s got the wind direction wrong,” she says after a time. She doesn’t sound as though she minds.`,
          },
        ],
      },
      {
        title: "Volume Ten",
        place: { art: "halls/scripture_tower_3", name: "Scripture Tower" },
        pages: [
          {
            by: 1,
            say: [
              `It took the whole night to get to the end of the document. It turned out to be blank; she had only wanted a reason to knock. Wan’er cried at that, and said that it was the candle.\n\nNow it’s a week later, and there’s a box upon the table in the Scripture Tower, marked ‘Drainage’, with the lid off. Ye Wan’er has read all four hundred pages. She has read them twice. She is lying on her back on a reading bench with the last of them on her chest.`,
              `No charge was ever drawn up. Instead Ding has been set to dust the east archive for a month, and to repay his mother’s doctor by way of an advance that he does not know the source of. A week has gone by.\n\nOn the table in the Scripture Tower stands a box marked ‘Drainage’, with the lid off, and Ye Wan’er has read all four hundred pages. She’s lying on her back on a reading bench with the last of them on her chest.`,
              `Qing Mo listened at that window until the queue went home. She walked back to the mountain without a word, and got the box out from under her floor, and put it down in front of Ye Wan’er. “Be unkind,” she said.\n\nThat was a week ago. It stands on the table in the Scripture Tower with the lid off, and Wan’er has read all four hundred pages. She is lying on her back on a reading bench with the last of them on her chest.`,
            ],
          },
          `“It’s dreadful,” she says to the ceiling. “It’s shameless. There’s a chandelier. I’ve been reading people for a living since I was four, and I never once guessed that you were in there~” She rolls over. “She’s got no one to talk to, your notary. She needs a friend. Somebody wicked, with a basket.”\n\nQing Mo has begun to write that down before she can prevent herself. At the door Ding coughs. He’s come with a letter from the printer. Ash Lane is on its knees: they’re begging the Person of Quality for a tenth volume.\n\nEveryone wants to know how it ends. “Which?” you ask him. “The Dread Lord, or the roof?” Ding looks at the three of you, and swallows. “They think it’s all the same story, sir,” he says.`,
        ],
        ask: "“Well, it’s your life,” says Wan’er, and puts her chin on her hands. Her eyes are dancing. “Somebody will write the end of it, my saint. Who’s it to be?”",
        answers: [
          {
            label: "Qing Mo. With her name on the front",
            tone: "righteous",
            warms: "qingmo",
            reply: `“My own name?” She says it as though it were a cliff. Volume ten comes out at the new year, and there’s no parrot in it. On the title page, in very small type, stands ‘Qing Mo, Chronicler’, and beneath that a note: ‘Nothing in this book took place.’ It sells out by noon.\n\nAn old gentleman writes that he has read her Annals for forty years without suspecting her of anything. She has it framed. In the last chapter there’s a woman with a basket, who comes on and says that it’s lovely weather. She does not die.`,
          },
          {
            label: "Wan’er. And she gets her death scene",
            tone: "demon",
            warms: "waner",
            reply: `“Forty pages,” says Wan’er at once. “In moonlight.” She dictates it lying on your desk, and Qing Mo consults on the medicine. In volume ten the witch with yellow hair, who only seemed to have died of a chill, comes back. She is stabbed; she is poisoned; she makes a speech.\n\nStrong men are carried out of Ash Lane. And then, on the last page, when it’s all over, everyone who has been killed in the ten volumes gets up and takes hands and bows. “There,” says Wan’er, rather thickly. “It’s only the lamp smoke.”`,
          },
          {
            label: "You. It’s time someone got it right",
            tone: "neutral",
            reply: `You write it yourself, over nine evenings, and you are scrupulous. The Dread Lord gets up. He settles a dispute about a drain. He has soup. Qing Mo checks every line, and there isn’t one mistake in it from end to end.\n\nIt sells six copies. “Tedious,” writes the Ash Lane Review. “Far-fetched,” writes another. “No one who was really there would have had soup.” Wan’er keeps it beside her bed, and won’t be teased about it. She likes the ending, she says. He counts them all at supper, and counts them again, and then he goes to sleep.`,
          },
        ],
      },
    ],
    ends: [
      "The last volume of ‘The Dread Lord of Cloud Mountain’ was written by the chronicler Qing Mo, under her own name, and contains no facts of any kind. The Sovereign is said to have wept at the chandelier.",
      "In the last volume of ‘The Dread Lord of Cloud Mountain’ Ye Wan’er was given a death scene of forty pages. Everybody rose again and bowed at the end, and the Sovereign had to be lent a sleeve.",
      "The last volume of ‘The Dread Lord of Cloud Mountain’ was written by the Sovereign in person, and was accurate throughout. It sold six copies. The critics called it far-fetched, on account of the soup.",
    ],
    later: [
      {
        who: "waner",
        talk: {
          id: "waner_rt_bad_book",
          line: "I’ve been thinking about our chronicler, my saint. Six centuries of drains and dates, and all that time there was a chandelier under the floor. It’s made me nervous of everybody. I looked at the porter for an hour this morning~",
          replies: [
            { say: "What’s under your floor?", back: "Knives, darling, you know that. *Her fan slows.* And a rather good basket. I bought it last week. It hasn’t got a use. It just sits there, looking neighbourly~" },
            { say: "You’ve made a friend", back: "I’ve made a collaborator. *A beat too late.* She leaves me chapters under my door. She numbers the pages. I’ve been told that I’m allowed to be cruel about the commas, {name}, and I find I can’t~" },
          ],
        },
      },
      {
        who: "qingmo",
        talk: {
          id: "qingmo_rt_bad_book",
          line: "I was stopped in Ash Lane today by a woman with a fish. She had read chapter nineteen, and wished to know if they were happy. I began to say that the record doesn’t show it. And then I said yes, Sect Master. I simply said yes. On no authority whatever.",
          replies: [
            { say: "On yours", back: "On... *She takes her brush out, regards it, and puts it back.* Strictly speaking, that’s correct. How very alarming. I’ve had it all this while, and only ever used it for drains." },
            { say: "And the parrot?", back: "We don’t discuss the parrot. *With dignity:* The parrot has had letters. He’s had a proposal of marriage. I’ve been obliged to give him a file of his own." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Yun Xi and Xuan Ji: nothing whatever is wrong */
  {
    id: "rt_quiet_year",
    title: "A Quiet Year",
    place: { art: "seasons/autumn", name: "Your Abode, in a Fine Autumn" },
    cast: ["yunxi", "xuanji"],
    after: "ending",
    hook: "Nothing has gone wrong for a month, and nobody can bear it",
    parts: [
      {
        title: "Thirty-One Days",
        pages: [
          `Nothing has gone wrong for thirty-one days. The harvest is in. The river is where it should be. On the twentieth day the guards doubled the watch; on the twenty-fifth they arrested a duck. Your steward has begun to read the petitions through twice, holding them up to the light.\n\nThis morning there was only one, and it was from a man who wished to say that he was very well. “It’s a trap,” said the steward. And now, within a quarter of an hour of each other, two ladies have come up your stair, and each says that she happened to be passing.`,
          `It’s nine days’ road from the Bamboo Sanctuary. “Mm,” says Xuan Ji, giving her cup a quarter turn. “I was passing slowly.”\n\nYun Xi has sat down beside the window, where she can see the road. She is as calm as a lake, and has creased her sleeve to ruin. “My mist has had nothing to report since the equinox, Sect Master. It goes round all the sills, and it comes back and simply lies there.”\n\n“When the stream goes quiet,” says Xuan Ji, “I always look for a dead sheep.” It comes to light that both of them have brought lists. Yun Xi’s has forty possible disasters on it. Xuan Ji’s goes over the page.`,
        ],
        ask: "“You will think us two foolish women,” says Yun Xi. A door bangs somewhere, and all three of you are on your feet. It was the wind. She sits down again. “What ought one to do, when there’s nothing to be done?”",
        answers: [
          {
            label: "“Stay to supper. That’s all.”",
            tone: "righteous",
            warms: "yunxi",
            reply: `They look at you as if you’d suggested that they fly. But they stay. It’s a perfectly pleasant supper, and it’s agony. Xuan Ji gets up twice to see whether the soup is burning. Yun Xi asks after the health of everybody you’ve ever met.\n\nBy the time the plates are cleared the talk has died, and the two of them are listening, heads tilted at the same angle, to the enormous quiet outside. “They’re very loud, crickets,” says Xuan Ji. “Were they always?” You have the two best rooms made up.`,
          },
          {
            label: "Ride out and look for trouble",
            tone: "demon",
            reply: `You saddle three horses and go looking for it. By noon you’ve been through six villages, and in each of them somebody has come out with a plate of something. You ask after bandits. There was one; he’s courting the miller’s sister.\n\nA headman, pressed hard, remembers a quarrel about a fence, but it turns out that they’d made it up and are digging a pond. “This is terrible,” murmurs Yun Xi, with her mouth full of plum cake. Xuan Ji has found a man with a limp, and is asking him hopefully who did it.`,
          },
          {
            label: "Deal out the disasters, like cards",
            tone: "neutral",
            warms: "xuanji",
            reply: `You cut up both lists with a paper knife, and shuffle. Then each of you draws a catastrophe and has to say what she’d do. Yun Xi gets ‘Plague of frogs’ and disposes of it in nine words.\n\nXuan Ji gets ‘All the wells turn to vinegar’. She thinks for a moment, and says, “Pickles.” It’s the most either of them has laughed for a month. By midnight you have saved the Nine Provinces forty-six times, and Xuan Ji is cheating, for she has kept back ‘Locusts’, which is a card she had wanted.`,
          },
        ],
      },
      {
        title: "Small Calamities",
        pages: [
          {
            by: 0,
            say: [
              `In the night something finally goes wrong. The sluice on the carp pond has come open, and there’s water in the herb beds. An hour later a fog as thick as wool has settled on the stair, so that the night porter walks into a tree.\n\nNobody is hurt. All the same, by dawn the whole household is up with buckets, and rosy, and calling out to one another. And your two guests, on coming down to breakfast, are both looking ten years younger. One of them has mud on her slippers.`,
              `You get home at dusk with nothing to show for it but cake. In the night, though, something finally goes wrong. The sluice on the carp pond has come open, and there’s water in the herb beds; and an hour after that a fog like wool comes down on the stair, and the night porter walks into a tree.\n\nBy dawn the whole household is out with buckets, calling to one another, as merry as a fair. One of your guests has come down to breakfast with mud on her slippers.`,
              `You had all gone to bed on ‘Locusts’. In the night something really does go wrong. It might have come out of the pack: ‘Sluice left open’. There’s water in the herb beds.\n\nAnd after it comes ‘Fog on the stair’, as thick as wool, and the night porter walks into a tree. By dawn the whole household is out with buckets, calling to one another, as merry as a fair. “How dreadful,” says Xuan Ji with great contentment. She has mud on her slippers.`,
            ],
          },
          `The second night you sit up beside the pond. A little after the third bell there comes a scraping, and it’s the Matron of the Bamboo Sanctuary in her nightgown, with a spade. She is putting her whole back into it.\n\nThen a small, guilty fog rolls down the path to cover her, and behind the fog, barefoot, comes the guardian of the Azure Mist. They see each other. They see you. “Ah,” says Yun Xi. Xuan Ji leans upon her spade.\n\nIt’s some while before she says anything, and it isn’t a joke. “Two hundred years they’ve been coming up my path, young man,” she says. “With a drain, or a daughter, or a dead sheep. Nobody ever came up without one. I lay there and I thought: well, if nothing’s the matter...” She doesn’t finish it.`,
        ],
        ask: "Yun Xi does. She is standing up to her ankles in your herb bed, with her hair down. “If there were never another petition, Sect Master,” she says lightly, “who would climb a hundred and eight terraces?”",
        answers: [
          {
            label: "“I would. For the bad jokes and the tea.”",
            tone: "righteous",
            reply: `“You are obliged to say that,” says Yun Xi. “I’m not obliged to do anything. There’s nothing the matter.” The fog goes slowly pink at the edges. Xuan Ji has sat down on the rim of the pond with her bare feet in the overflow.\n\n“He’s right, you know,” she says. “It’s the first visit that I ever had where I couldn’t work out what was wanted.” She holds out the flask from her sleeve. The three of you sit there in the ruined parsley until it’s light. It is about nothing at all.`,
          },
          {
            label: "Open the sluice the rest of the way",
            tone: "demon",
            warms: "xuanji",
            reply: `You take the spade from her, and put your shoulder to the gate, and the whole pond goes down the hill in the moonlight with a noise like applause. The lower meadow fills up to the fence. “Oh, you wicked boy,” breathes Xuan Ji.\n\nBy morning it’s knee deep and as clear as glass, and there are forty children in it, and the cook. Someone has fetched a drum. Yun Xi stands on the edge holding up her hem. “They have not come about the flood,” she says, wondering. “They have only come.” Then somebody splashes her.`,
          },
          {
            label: "Put up a sign: ‘Nothing is wrong’",
            tone: "neutral",
            warms: "yunxi",
            reply: `“You could ask them,” you say. So the next day a board goes up at the foot of the hundred and eight terraces, and one like it at the Spring Gate, in your own plain hand: ‘Nothing is wrong. Tea at four.’ Yun Xi means to be out.\n\nBy half past three she has been to the window a dozen times. “There are two people at the bottom,” she reports. “They’re reading it. They’re going away.” There’s a pause. “No,” she says, in a different voice. “They have gone back for the others.”`,
          },
        ],
      },
      {
        title: "A Hundred and Eight Terraces",
        place: { art: "realmplaces/azure_mist_valley_terraces", name: "The Hundred and Eight Terraces" },
        pages: [
          {
            by: 1,
            say: [
              `You keep your word. You go up on a day with nothing on it, and tell no one, and find that you’re not the first. Xuan Ji is there with her shoes off, and she’s brought a goose.\n\nOn the stair below sits a man with his foot on a cushion, who had a broken toe, last spring; it’s quite better. He only liked the view. Yun Xi keeps going round with the teapot. “I have not been asked one question all day,” she tells you. She sounds as if she might be running a fever.`,
              `There’s a pond in your lower meadow now, and it has a goose on it. But it was the splashing that did it. Yun Xi went home and left her gate open, and when you ride over you find the terraces dotted with people as far up as you can see, sitting about.\n\nThey aren’t waiting. They’ve brought cushions. Xuan Ji is among them with her shoes off, being taught to spit plum stones by a boy of seven. “I have not been asked one question all day,” Yun Xi tells you, dazed.`,
              `They come to tea at four. They come the next day as well, up all hundred and eight, with cushions, and somebody’s aunt, and a cake; when you ride over the sign has a wreath on it.\n\nXuan Ji has shut her own gate for a week, and has come to see how it’s done. She’s got her shoes off. “Fifty at mine,” she says. “They sat on the wall and swung their legs. I kept waiting for one of them to cry.” Yun Xi goes by with the teapot, looking dazed.`,
            ],
          },
          `Towards evening a grey-haired man comes up the last flight, blowing hard. He’s famous for his singing; people make room for him. He goes straight up to Xuan Ji. He has nothing the matter either, he says. Only it’s sixty years today since somebody gave him the cups to dry, and he was passing. He was passing from the coast.\n\nShe looks up into his face. “You were left-handed yourself,” she says. “That’s what it was. I’ve only just worked it out.” She has to give her cup to Yun Xi to hold.\n\nOver the valley the mist has lain down on the roofs like a cat, and doesn’t report anything. “It’s nearly dark,” says Yun Xi to you by and by, “and not one thing has gone wrong. I believe that I could grow used to it. I should need practice.”`,
        ],
        ask: "“So should I,” says Xuan Ji. She blows her nose. “Two old alarm bells, young man. What’s to be done with us in the quiet?”",
        answers: [
          {
            label: "A calamity a month, by appointment",
            tone: "neutral",
            warms: "xuanji",
            reply: `It’s drawn by lot, on the first of the month, out of a jar. In the tenth month it was ‘Frogs’. The three households turn out with buckets and a bugle, there’s a great deal of shouting, everyone is saved, and afterwards there’s cake.\n\nYour steward has written a manual. “It’s nonsense, of course,” says Xuan Ji. She’s drawing up the rota with her tongue between her teeth, and has given herself the vinegar. Between one and the next the ladies sleep like stones. If there’s a noise in the night, they tell each other that it’s not until the first.`,
          },
          {
            label: "Steal them both for three days",
            tone: "demon",
            reply: `You have them in the boat before either can think of a reason. For three days nobody in two realms knows where their guardians are. Xuan Ji sleeps for fourteen hours, and wakes up furious at how much better she feels. Yun Xi learns to skip a stone.\n\nOn the way home they sit up in the bow, side by side, bracing themselves. The valleys are still there. Somebody mended the sluice. Somebody’s baby came, and was managed. “Mm,” says Xuan Ji, a little put out. Then Yun Xi begins to laugh, helplessly, and says, “When may we go again?”`,
          },
          {
            label: "Come every month, about nothing",
            tone: "righteous",
            warms: "yunxi",
            reply: `So it goes in the diary, on the fifteenth: ‘Nothing’. You take turns at whose house. There’s only the one rule, that whoever mentions a drain has to wash up. The first month Xuan Ji washes up. By the third, whole hours go past. You have learned what each of them hums.\n\nYun Xi can sit through a banging door with no more than a flicker. One night you look up, and both of them have gone to sleep in their chairs, with their mouths a little open, like people who aren’t listening for anything. You bank the fire. It’s the fifteenth, and nothing happened.`,
          },
        ],
      },
    ],
    ends: [
      "In the first quiet autumn anyone could recall, the Sovereign appointed one calamity a month, to be drawn from a jar. Matron Xuan Ji and Fairy Yun Xi have since saved three households from frogs, vinegar and locusts.",
      "In the first quiet autumn anyone could recall, the Sovereign carried off Fairy Yun Xi and Matron Xuan Ji for three days in a boat. Their valleys managed. The ladies were offended for as long as it took to unpack.",
      "In the first quiet autumn anyone could recall, the Sovereign, Fairy Yun Xi and Matron Xuan Ji agreed to meet on the fifteenth of every month about nothing. The record of these councils is blank, and is kept with care.",
    ],
    later: [
      {
        who: "yunxi",
        talk: {
          id: "yunxi_rt_quiet_year",
          line: "A young woman climbed all hundred and eight terraces this morning. I asked her what was the matter. She said, nothing, she had some beans to shell, and it was a nice height to do it at. Sect Master, I shelled beans until noon.",
          replies: [
            { say: "Did she call you Fairy?", back: "She called me Yun Xi. She had asked somebody what my name was. *The mist about her sleeves has gone rather warm.* I thought that I ought to report it. It is not a trouble. I have no other heading to put it under." },
            { say: "And after the beans?", back: "We looked at the beans. One does, I gather. Then she went home. I have been so contented ever since that I went twice to make sure of the river." },
          ],
        },
      },
      {
        who: "xuanji",
        talk: {
          id: "xuanji_rt_quiet_year",
          line: "I still wake at the third bell, young man, and lie there going through the drains. Then I remember that you once caught me in your parsley with a spade, in my nightgown. I laugh so much that I go straight off again. It’s better than valerian.",
          replies: [
            { say: "It never grew back, you know", back: "Mm. I know. I sent you some seed, and you thanked me beautifully, so I suppose you can’t abide parsley. *She pours, looking extremely comfortable.* I’m sending more." },
            { say: "Come and dig any time", back: "Now that’s a proper invitation. No drain, no sheep, only a hole. *She pats your hand, and leaves hers there.* I’ll bring the spade. You bring that fog of hers. It’s good for the knees." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Su Qingxue and Hua Qian: the last lucky man */
  {
    id: "rt_gold_thread",
    title: "One Gold Thread",
    place: { art: "cities/qingyun_market", name: "Qingyun Border Market" },
    cast: ["qingxue", "huaqian"],
    after: "ending",
    hook: "The luckiest man in the market always eats alone",
    parts: [
      {
        title: "Ten Paces",
        pages: [
          `You had thought that they were all gone. It’s only a hair of it, finer than any you ever saw, and it goes in and out among the baskets like a bit of tinsel somebody forgot to take down. A gold thread. At the end of it there’s a porter called Niu Da, with a sack of onions on his shoulder.\n\nAs you watch he stoops, and finds a coin. Behind him the fishmonger’s awning falls on the fishmonger. He catches an apple that somebody has dropped. A wheel comes off a cart. “Again,” says Su Qingxue at your side. She has been counting. “That is seven since the bridge.”`,
          `Hua Qian drops off a roof and lands without a sound. She has been up there since noon. “Luck,” she says. “His. Someone else pays. Ten paces round, always.” You go on looking, and see the rest of it.\n\nThe porter keeps to the exact middle of the street. When he comes to the dumpling stall, people finish quickly, and find that they have to be somewhere. He nods to them. He eats standing up, by the wall.\n\n“He is not at fault,” says Qingxue. Her hand has gone to her hilt, as if there were someone to draw on. “I was meant to be tied to one like that. I know what it is to be one of the things within ten paces.”`,
        ],
        ask: "“Could cut it,” says Hua Qian. A thin blade lies along her wrist. “Now. From here. He’d think it was a draught.” Qingxue’s chin lifts. “Point one: he ought to be asked,” she says. Both of them wait for you.",
        answers: [
          {
            label: "Take the other end of his sack",
            tone: "righteous",
            warms: "qingxue",
            reply: `“You’ll want to stand further off, sir,” the porter says when he sees you. “Things happen.” “What things?” A flowerpot comes down where your foot had been. “That,” he says miserably. You shift your grip, and go on walking.\n\nBy the end of the street it’s been a flowerpot, a goat and a small landslide of turnips, and Qingxue, who has fallen in on the left with a sack of her own, has cut three of them out of the air. He keeps looking from her to you. He isn’t used to having to slow down for people.`,
          },
          {
            label: "Sit at dice with him, and lose",
            tone: "neutral",
            warms: "huaqian",
            reply: `There’s a game behind the farrier’s, which nobody will let him join. You make room for him. He throws a six.\n\nHe goes on throwing sixes, turning redder and redder, till he’s won your purse, your hat and a half share in a mule, and all of it he tries to push back across the board. “I don’t mean to,” says Niu Da.\n\nYou see the hair of gold tighten every time. Across from you Hua Qian, who has never lost at dice in her life, puts down five knives one after another. “Interesting,” she says.`,
          },
          {
            label: "“Let it send the bill to me.”",
            tone: "demon",
            reply: `You go and stand right next to him. The thread notices. You can feel it turn round, as a dog does when you have come between it and its dinner. The signboard over your head comes away.\n\nYou look at it, and it stays where it is, in the air, and thinks better of it. “Go on,” you tell the thing at his wrist, quite pleasantly. “I’m within ten paces.” Nothing else falls the whole length of the street, and Niu Da, his mouth full, gazes at you as if you’d brought the sun out.`,
          },
        ],
      },
      {
        title: "What He Does at Night",
        pages: [
          {
            by: 0,
            say: [
              `He carries for you all that day, and talks. It comes out in lumps, as with people who’ve been saving it up. He lodges by himself, in a shed. He had a dog; it moved next door.\n\nBy sunset Qingxue has a graze on her cheek from a roof tile, and won’t have it mentioned. When he says goodnight, he looks at the graze for longer than he need. Hua Qian doesn’t say anything. When you look round for her she has gone up a drainpipe.`,
              `He wouldn’t keep the mule. He wouldn’t keep the hat, and when you had said goodnight he ran after you with your purse.\n\n“Never met one who gave it back,” says Hua Qian. She has a sour look, as though a sum has not come out. “Had a contract with that colour on it, once. Same gold. It paid for things.”\n\nShe looks after the porter, who’s going home by himself down the middle of the road. When you turn to answer she has gone up a drainpipe.`,
              `You stay beside him all that day, and it sulks. Two people come and sit at his table at supper, because you’re there. He doesn’t know what to do with his elbows. “It’s stopped,” he keeps saying. “I don’t know what you did, sir. It’s never stopped before.”\n\nQingxue tells him, rather stiffly, that it will start again when you go. He nods. He had thought as much. When you look round for Hua Qian she has gone up a drainpipe.`,
            ],
          },
          `At the fourth bell she’s back, on your windowsill, with cobwebs in her hair. “He goes round,” says Hua Qian. “At night. All the ones who got hurt. Puts money on the sill. Everything he found.” She holds up a copper that he had dropped. “He’s bad at it. Fell in a trough. Woke two dogs. I had to open a window for him.” She frowns.\n\nIt appears to have upset her. “Every night, eleven years. He finds it in the morning. He gives it back at night. He thinks he’s cursed.”\n\nSo you go down to him, all three, and find him sitting on the edge of the trough, wringing out his socks, and tell him what it is. He listens to the end. His face works. “Then it isn’t that they don’t like me?” says Niu Da.`,
        ],
        ask: "He looks at his own wrist, where he can’t see anything. “All this time,” he says. “And it was theirs. Did I steal it, sir? Is that what I am?”",
        answers: [
          {
            label: "“It stole from you too. Move over.”",
            tone: "demon",
            warms: "huaqian",
            reply: `You sit down on the edge of the trough. It creaks. After a moment Hua Qian sits on his other side, so close that he looks at her knives in alarm. “When did anyone last sit next to you?” you ask him.\n\nHe starts to count, and gives up. “So that’s eleven years it owes you,” you say. Something overhead slips. Without looking up Hua Qian puts out one hand and catches a bucket, and hangs it on its hook again. “Missed,” she tells the thread. None of you gets up till sunrise.`,
          },
          {
            label: "“If you could choose, what’s it for?”",
            tone: "neutral",
            reply: `Nobody has ever put it to him like that. He wrings the sock out again, though it’s dry. “Auntie Tan’s ring,” he says. “She lost it down the well, the day that I found the silver spoon. And the old fellow at the farrier’s, his cat. And...”\n\nIt isn’t a list he has to think about. He has it by heart, street by street. Qingxue has taken out her notebook. “Slowly, please,” she says. “From the bridge. How is Tan written?” Her hand isn’t quite steady. She fills four pages, and numbers every line.`,
          },
          {
            label: "“No. Someone put it in your pocket.”",
            tone: "righteous",
            warms: "qingxue",
            reply: `“And you have been trying to hand it in ever since,” says Qingxue. She has got down on one knee, in the wet, to be at the level of his eyes.\n\n“Point one: I was taught to admire men with that thread. Point two: I have met several. Point three: not one of them ever looked behind him to see what had fallen.” Her voice has become somewhat hoarse. “You looked every time.”\n\nThe porter doesn’t know what to answer. He offers her a dry sock. She takes it with great ceremony, and puts it in her sleeve.`,
          },
        ],
      },
      {
        title: "The Reckoning",
        pages: [
          {
            by: 1,
            say: [
              `It’s market day, and they are walking down the middle of the street in a row: a porter, an assassin, a saintess and you. Word has gone round. People have come to their doors, though not off their steps.\n\nA slate slides; Hua Qian flicks it into a water butt. “Attempt nine,” she says to it. She has been in a very good humour since the trough. Niu Da is wearing a clean shirt, and has the look of a man on the way to give himself up.`,
              `It’s market day. Qingxue’s list has come to a hundred and sixteen lines, and she has ruled it. ‘One: Auntie Tan, a ring. Two: Lao Ji, a cat (ginger).’ People have come out to their doors, for word has gone round, though not yet off their steps.\n\nNiu Da stands in the middle of the street in a clean shirt. Now and again he whispers another one to her. “The little girl with the kite,” he says. “Noted,” says Qingxue. “A hundred and seventeen.”`,
              `It’s market day. Niu Da is standing in the middle of the street in a clean shirt and only one sock. He has asked if he might say something first.\n\nHe takes off his cap. “It was me, with the awning,” he tells the fishmonger. “And your oven. I didn’t know it. I’m sorry.” People have come to their doors, though not yet off their steps. An old woman says loudly that so it was him who’d been leaving money, then. She’d thought it was her husband.`,
            ],
          },
          `You can take hold of it now. It lies across your palm no heavier than a spider’s, and as warm as a hand: the last little bit of somebody’s finished plan, going on doing as it was told because nobody had remembered to tell it to stop.\n\nIn there is every wheel and awning and dropped apple for eleven years. Niu Da has shut his eyes tight, and holds out his wrist to you. “Will I be unlucky, after?” he asks. “Just like everybody,” says Hua Qian.\n\nShe’s wearing an odd expression. If you didn’t know her you’d have called it envy. “Mine came off,” she says to him, gruffly. “You get cold for a bit. Then it’s good.”`,
        ],
        ask: "“Point one,” Su Qingxue says to you, very low, “it is a great deal of luck. Point two: it was taken from this street.” She looks along the row of doors. “I have no point three, {name}. I trust you to have it.”",
        answers: [
          {
            label: "Let him work it off, door by door",
            tone: "righteous",
            warms: "qingxue",
            reply: `“May I?” says Niu Da. You tie the loose end round his finger, and he goes to the first door. He re-hangs the awning. You see a turn of gold slip off his wrist and go in under the canvas, and by evening the fishmonger has sold out. He does the oven next.\n\nIt lasts until the first snow, a turn at a time, and people begin to keep a stool for him. The last inch goes to the dog. On the day that he has none left he hits his thumb with a hammer, and the whole street comes out to look. He’s beaming.`,
          },
          {
            label: "Spend it all today, on the lost things",
            tone: "neutral",
            reply: `“Everything that anybody here has lost,” you say. “Can you wish that?” He screws up his face. The thread goes up like a match. There’s a clink, and Auntie Tan says, “Oh!” The well has given up a ring. A ginger cat walks out of the farrier’s, very fat.\n\nSpoons turn up, and a wooden leg, and a kite comes down out of the clear sky with its string neatly wound. In all that noise someone has shoved Niu Da onto a bench between two aunts. Hua Qian has found a thing in her sleeve, and closes her hand on it. She doesn’t say what.`,
          },
          {
            label: "One cut. Then walk him to supper",
            tone: "demon",
            warms: "huaqian",
            reply: `Hua Qian puts the thin blade in your hand. It parts with a noise like a fiddle string in the next house. Niu Da opens one eye. “Is that it?”\n\nHe takes a step. He trips on the kerb and comes down flat on his face in the onions, and there’s an awful hush. “I fell over,” he says. He sits up.\n\nThere is a lump on his forehead. “I fell over! Nobody else did!” The fishmonger starts it. Then the whole street is roaring, and he’s roaring too, and a dozen people have come down from their steps to pick him up.`,
          },
        ],
      },
    ],
    ends: [
      "The last golden thread was found on a porter of the border market, who had thought himself cursed. By leave of the Sovereign he paid it back, door by door, until the snow, and there is a stool kept for him in every house.",
      "The last golden thread was found on a porter of the border market, and by the Sovereign’s advice was spent in one afternoon. All that was lost in that street came home, a wooden leg among it.",
      "The last golden thread was found on a porter of the border market, and the Sovereign cut it. The porter fell over directly afterwards, to general rejoicing, and has not eaten alone since.",
    ],
    later: [
      {
        who: "qingxue",
        talk: {
          id: "qingxue_rt_gold_thread",
          line: "I went to see Niu Da. One: he has a bruise. Two: he showed it to me as another man would show a medal. Three: he had to shout, because there were nine people at his table. I stayed for the dumplings. That is not a point. I merely liked them.",
          replies: [
            { say: "Did you sit within ten paces?", back: "I sat within one. *Her ears have reddened a little.* An aunt put me there. She was most insistent. I was asked if I was married, and whether I liked fish." },
            { say: "You’ve changed your mind on luck", back: "I have. I had thought that it was a thing one was given. He believes that it’s a thing one owes. I have been going about all week looking behind me, {name}, to see what I have knocked over." },
          ],
        },
      },
      {
        who: "huaqian",
        talk: {
          id: "huaqian_rt_gold_thread",
          line: "The porter knocked. On my door. Eleven at night. I nearly killed him. He’d brought dumplings. Said thanks for the window. *She studies the table.* Eleven years he went round in the dark, doing good. I went round in the dark too. Same roofs. Different work.",
          replies: [
            { say: "Same work, lately", back: "Mm. *It takes her a while.* Left a coin on a sill, last night. To see. Nobody hurt there. Just a sill. Felt stupid. Did four more." },
            { say: "Were they good dumplings?", back: "Burnt. He’s no luck at all, now. *The corner of her mouth moves.* Ate every one. Told him attempt number one. He’s going to try again on Friday." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Gu Qingcheng and Feng Zhi: the day off */
  {
    id: "rt_empty_throne",
    title: "The Day of the Empty Throne",
    place: { art: "seasons/spring", name: "Your Abode, Against Your Will" },
    cast: ["qingcheng", "fengzhi"],
    after: "ending",
    hook: "You have been ordered to take a day off, with penalties",
    parts: [
      {
        title: "Clause Four",
        pages: [
          `“It is decreed,” says Princess Feng Zhi, and does not appear to be joking. She has laid a document across your breakfast.\n\nGu Qingcheng, on your other side, is uncapping the ink. “We have been through the record, my lord,” she says. “In this life you’ve taken no day of rest whatever. We looked in the previous one. There was half an afternoon.” There are fourteen clauses.\n\nFrom dawn until lamp-lighting tomorrow the Sovereign shall not rule, advise, settle, approve or lift anything. The court will run itself. “Clause four,” says Feng Zhi, tapping it with her seal. “‘Nor shall he convey opinions with his eyebrows.’”`,
          `“And who’ll sit in the chair?” you ask. “I shall,” they say. There’s a short, exquisite silence. “As agreed,” says Qingcheng warmly, “the Princess will take petitions from the left-hand door.” “And Our dear friend those from the right,” says Feng Zhi. They smile at one another like two cats on a wall.\n\nThey’ve walked out of two palaces between them, and each has waited years for a chance to show how the thing ought to be done. “It will be a model of its kind,” says Qingcheng. “You’ll be astonished at how little you were needed, my lord.” She hears it, a moment late, and moves the inkstone, which was straight.`,
        ],
        ask: "“Sign,” says Feng Zhi. She’s holding out the brush, and there is something a little anxious behind the regal look. “You do know how one has a day off, Sovereign? One simply stops.”",
        answers: [
          {
            label: "Sign, honestly, and go fishing",
            tone: "righteous",
            warms: "fengzhi",
            reply: `You sign it in full. They watch your hand all the way to the last stroke, in case of tricks. “Thank you,” says Feng Zhi, in quite an ordinary voice. In the morning there’s a rod against your door, and a basket, and a hat that someone has gone to some trouble over.\n\nYou walk down to the river. A heron looks at you, and you find that you were about to ask it if everything was in order. Upstream, on the hill, the bell rings for the opening of the court, and you stay where you are.`,
          },
          {
            label: "Sign left-handed, and come back in a hat",
            tone: "neutral",
            warms: "qingcheng",
            reply: `Qingcheng looks at the signature for rather a long time. “How very legible, my lord,” she says, and lets it dry. The next morning there is a stout man with a cough in the queue for the right-hand door. He’s come about a pig. He has given thought to the pig.\n\nWhen he gets to the front, the spymaster of Cloudpeak raises her eyes from the ledger and rests them on him, and on his moustache, and on his boots. “Next Thursday,” she says pleasantly. “Do sit down, and wait. You’ll be so interested.”`,
          },
          {
            label: "Sign it, and take the chair with you",
            tone: "demon",
            reply: `“It doesn’t say anything about the chair,” you point out. Feng Zhi reads through it again from the top. It’s the first time that she has ever been caught out on wording, and her eyes begin to shine.\n\nSo at dawn the Sovereign of Cloudpeak goes up the hill behind his house with a throne on his back, and sets it under a pear tree facing the wrong way, and goes to sleep in it with his boots off.\n\nIn the great hall there’s a square of clean floor. They have each brought a cushion for it. The cushions are not the same height.`,
          },
        ],
      },
      {
        title: "The Other Queue",
        place: { art: "halls/jade_pavilion_3", name: "The Court, Without You" },
        pages: [
          {
            by: 0,
            say: [
              `You’ve caught nothing, and have let it go. In the middle of the afternoon there’s a rustling in the reeds. It’s the Princess and the spymaster, holding up their hems, with a ledger.\n\nFeng Zhi has got a burr on her sleeve. “This isn’t advice,” she says at once. “We’re within the clause. We only happened to be passing.” Qingcheng sits down upon the basket. She has the look of a woman who has added up a column nine times. “My lord,” she says, “we’ve a discrepancy.”`,
              `By the middle of the afternoon you’re the last petitioner left with a pig. The moustache has begun to go at one side. Qingcheng draws the curtain round your bench, sits down, and peels off the rest of it with one neat motion. “I have enjoyed that all morning,” she says.\n\nBut she isn’t smiling as she generally does. Feng Zhi has come in behind her with a ledger, and doesn’t even mention clause six. “Since you’re here,” she says. “We’ve a discrepancy, Sovereign.”`,
              `Something is casting a shadow over your nap. You open an eye. The Princess and the spymaster are standing under the pear tree, both a little out of breath, with a ledger between them and petals in their hair. “Don’t get up,” says Feng Zhi. “You’re not permitted to.”\n\nQingcheng walks once round the throne, and sits down on the arm of it, which she has never done in her life. “We have a discrepancy, my lord,” she says.`,
            ],
          },
          `The petitions were finished by noon. It was the finest morning’s work that court has ever seen: forty-four cases, no appeals.\n\nThe right-hand door even forgave a debt. “And then nobody left,” says Feng Zhi. “There were sixty of them still sitting there. They had no papers. We asked what they had come for, and they said, oh, nothing, and was he ill?”\n\nQingcheng opens the ledger. She has tried to enter them, and it has got the better of her.\n\n“There’s an old man at the gate who says you ask him about his knee. There’s a dog. The third cook wished me to know that it hadn’t boiled over. A child has shown me a tooth.” She lays down the pencil. “I keep this court’s books, my lord. None of that is in them.”`,
        ],
        ask: "“We ruled perfectly,” says Feng Zhi. She sounds bewildered, and not at all regal. “And they went on looking past me, at the door. What is it that you do here, Sovereign? When you’re not doing anything?”",
        answers: [
          {
            label: "Start with the knee. Tell them his name",
            tone: "righteous",
            warms: "fengzhi",
            reply: `“He’s called Old Tang,” you say. “It’s the left one. It got wet at a ford when he was nineteen, looking for a girl’s shoe. If you ask about the knee, you get the shoe.” Feng Zhi has sat down. “And the tooth?” “Which tooth?” “At the front.”\n\n“Oh, that’s come out? She’s been working on it since the new moon.” You’re so pleased that you’ve half got up. They look at each other. Qingcheng is writing very small, as she does with things of the highest value. “Go on, my lord,” she says. “The dog.”`,
          },
          {
            label: "“Nothing that’s the treasury’s business.”",
            tone: "demon",
            warms: "qingcheng",
            reply: `You say it amiably enough, and shut the ledger with one finger. Gu Qingcheng looks at the finger. Nothing in nine provinces makes her happier than a closed door. “I see,” she says. “Then I shall have to find it out.” “You could just ask.”\n\n“Where I was trained, my lord, that was considered cheating.” She rises, and shakes the petals or whatever they are from her skirts. By nightfall she has forty informants on it, including the dog, and it’s Feng Zhi who catches her, at the back gate, asking an old man with great cunning about his knee.`,
          },
          {
            label: "“Follow me tomorrow. Bring a pencil.”",
            tone: "neutral",
            reply: `They follow you the whole of the next day, at six paces, with a pencil each. By breakfast Feng Zhi has filled a page. “You touched that gatepost,” she says. “Did I?” “And you stepped over the third stair. It was mended in the spring, Sovereign. We paid for it.”\n\nBy noon they’ve stopped comparing notes, and an hour after that they have stopped talking. A small girl comes up to show you a gap where a tooth has been, and you get down to look at it properly. When you turn round, neither of them is writing.`,
          },
        ],
      },
      {
        title: "Forty-One Items",
        place: { art: "seasons/spring", name: "Your Abode, at Lamp-Lighting" },
        pages: [
          {
            by: 1,
            say: [
              `You’d thought that there might be five or six. You talked until the lamps were lit, one thing leading to another, and they never once interrupted, though it cost Feng Zhi something not to straighten the order.\n\nNow a fair copy has been made. It’s in the Princess’s clearest hand, with Qingcheng’s small red figures down the margin, and it’s lying upon the table where you have your supper. It is headed ‘Duties of the Sovereign, Not Listed’.`,
              `It took Gu Qingcheng six days, and she says that it was the most difficult case of her career, since everyone she asked simply told her. She couldn’t get used to it. She has it all now, sealed and cross-referenced, with sources.\n\nFeng Zhi has made the fair copy. They’ve brought it to you at supper, together, like two girls who have done something that they may be scolded for. It is headed ‘Duties of the Sovereign, Not Listed’.`,
              `They needed one more evening to put it together, for there was a good deal that each had seen and the other hadn’t. You could hear them through the wall, not quarrelling. Now it’s finished.\n\nThere’s a fair copy in the Princess’s clearest hand, with small red figures down the margin in Qingcheng’s, and they have put it on the table where you have your supper, and sat down opposite. It is headed ‘Duties of the Sovereign, Not Listed’.`,
            ],
          },
          `There are forty-one. ‘Item three: Old Tang, knee. Item nine: tells the third cook that it smells good. Item seventeen: the dog.\n\nItem twenty-two: waits at the top of the stair until the last lamp is out in the east dormitory.’ Qingcheng’s finger has stopped at that one. “I went to see what time that was,” she says. “It’s very late, my lord.”\n\n“I looked for something We could take over,” says Feng Zhi. “That was the object. A good minister leaves her sovereign nothing to do.”\n\nShe isn’t looking at you. “My father had a day off every day for thirty years. There was nobody who came to ask if he was ill.” The rain has started. In the kitchen yard somebody is calling in the dog.`,
        ],
        ask: "Qingcheng squares the pages and holds them out to you on both palms, as she once carried a ledger out of a palace. “The full account,” she says. “It’s never been audited. What would you have us do with it, my lord?”",
        answers: [
          {
            label: "Share it out. Forty-one people, one each",
            tone: "righteous",
            warms: "fengzhi",
            reply: `It’s pinned up in the kitchen, with a pencil on a string, and by next morning all the lines have a name to them. The new porter has the gatepost. Item nine is taken by a clerk who has been in love with the third cook since the autumn.\n\nFeng Zhi has signed for the knee, and is late to a council because of a shoe. So the next month you really do have a day off. You sleep until noon. When you come out they’re all at it, all over the mountain, asking each other things; and somebody stops you, and looks at you, and says, “Did you sleep?”`,
          },
          {
            label: "“They’re mine. Strike it from the books.”",
            tone: "demon",
            warms: "qingcheng",
            reply: `You put it into the lamp, and they let you. “I enjoy it,” you say. “It’s the only part of this that I’d do for nothing.” The Princess watches it burn, suffering over the penmanship. “I’ve the draft,” murmurs Qingcheng. “I know you have.”\n\n“I’ve added a line.” It’s in the margin, in red. ‘Item forty-two: somebody asks him.’ There’s no more about it. But every morning after that one of them happens to be passing when you come out, with her hands in her sleeves and nothing to report. “And how is your knee, my lord?” she says.`,
          },
          {
            label: "Lend out the throne, one day a month",
            tone: "neutral",
            reply: `“If you’re not going to be in it,” says Feng Zhi slowly, “somebody ought to.” So on the first of the month the chair goes to whoever is next in the queue. Old Tang has it to begin with. He rules that people ought to sit down more.\n\nA goose-girl of twenty settles a boundary that had defeated three ministers, by asking who’d miss the hedge. On those days you’re a stout man on the back bench with a cough. Qingcheng saves you a place. “Pay attention, my lord,” she says behind her fan. “You may learn how it’s done.”`,
          },
        ],
      },
    ],
    ends: [
      "The court of Cloudpeak was found to run perfectly without the Sovereign, apart from forty-one things not on any list. These were shared out among forty-one people, and he was afterwards able to sleep until noon.",
      "The Sovereign burned an audit of the forty-one things that he does every day and which nobody had asked him to. Gu Qingcheng kept the draft. A forty-second has been added to it, and is carried out each morning.",
      "By the Sovereign’s leave, and in the hand of Princess Feng Zhi, the throne of Cloudpeak is lent on the first of each month to the next in the queue. The best ruling so far was given by a goose-girl.",
    ],
    later: [
      {
        who: "qingcheng",
        talk: {
          id: "qingcheng_rt_empty_throne",
          line: "I have been wondering who’d come and sit in my hall, my lord, if I were a day away. I ran the exercise. I stayed in bed with a novel. By noon there were two agents, a gardener and the man from the noodle stall. He had brought noodles.",
          replies: [
            { say: "I’d have come", back: "You were the first, my lord. You stood outside for a quarter of an hour and decided that I was sleeping. *She examines the clasp of her fan.* I have the report. I’ve read it rather often." },
            { say: "What did you do with them?", back: "I billed him for the interruption. *Drily:* He charged me for the bowl. I’ve kept both receipts, my lord. They seem to me to balance, though I couldn’t say by what method." },
          ],
        },
      },
      {
        who: "fengzhi",
        talk: {
          id: "fengzhi_rt_empty_throne",
          line: "We have introduced a new item in Our own court, between the harbour dues and the lunch. It has no title. I go down, and stand about. Ling was beside herself. On the third day someone came up and told me about his roof. I had not even said anything, Sovereign!",
          replies: [
            { say: "How is the roof?", back: "It leaks on the side towards the sea. He has tried pitch. *She stops short.* You really do want to know. That is the whole trick of it, is it not? How perfectly infuriating." },
            { say: "It gets easier", back: "Does it? I stood there with my hands behind me like my father’s portrait. A child asked me if I was lost. I said that I believed I had been, for a little." },
          ],
        },
      },
    ],
  },

  /* ---------------------------------------------------------------- Ming Yue, Shen Lian, Han Feng: the anniversary */
  {
    id: "rt_ash_day",
    title: "The Day the Mountain Burned",
    place: { art: "halls/grand_gate_3", name: "Above the Old Stair, Cloudpeak" },
    cast: ["mingyue", "shenlian", "hanfeng"],
    after: "ending",
    hook: "You always go up alone, and somebody’s left a lamp",
    parts: [
      {
        title: "Somebody’s Lamp",
        pages: [
          `There’s a flat place above the old stair where nothing has been built. You’ve never given a reason. The stone there is black under the moss, and it doesn’t wash off. On one evening in the autumn you finish work early, and say that you’re going to look at a wall.\n\nYou go up with a cup in your sleeve. You stay until morning, and then you come down again and ask what’s for breakfast. No one has ever remarked on it. This year you’re halfway up in the dusk when you see that somebody has put a lamp there already.`,
          `There are three of them, and they’re all annoyed, since each of them had expected to be the only one. “A man with a date to keep has got a walk,” says Han Feng. He doesn’t get up. “I’ve one of my own. I know it when I see it.”\n\nShen Lian is holding a covered pot as though it might be taken away from her. “Your pulse, child. One day in the year it goes down to forty before supper, and you tell me that it’s the weather.” The last one is sitting on a stone, rather apart.\n\nMing Yue hasn’t got her pipa with her, and looks undressed without it. “You hum,” she says. She isn’t lazy about it at all. “It’s only tonight that you do it. It hasn’t got an end.”`,
        ],
        ask: "Nobody knows what one does next. Han Feng taps his gourd twice, very quietly. “We can be gone in a minute, Commander, and we were never here,” he says. “Or there’s room on the rock.”",
        answers: [
          {
            label: "Sit down between them",
            tone: "righteous",
            warms: "hanfeng",
            reply: `You had been going to say something. You sit down instead. The rock is warm; they’ve been here for some time. Nobody speaks. After a while Shen Lian takes the lid off the pot, and it’s soup, and there are four spoons. “I wasn’t expecting anybody,” she says crossly. “I just brought four.”\n\nThe stars come out above the black stone, as they do every year. You’ve sat here to see them so many times. You hadn’t known that somebody breathing on your left, somebody with a bad chest, would make them look so different.`,
          },
          {
            label: "“You’ve brought the wrong drink.”",
            tone: "demon",
            warms: "shenlian",
            reply: `“Sorghum,” says Han Feng. “What’s wrong with it?” “It was plum.” You walk nine paces in from the edge, and four to the left. You put your hand flat on the ground and push, and a slab that hasn’t moved for ten thousand years goes down into the dark with a boom.\n\nIt still smells of fruit. Most of the jars are dust. You find one that isn’t. Shen Lian takes it out of your hands, breaks the seal, sniffs it, and has to turn her head away. “That’s a good cellar, child,” she says, when she’s able to. “Somebody had labelled everything.”`,
          },
          {
            label: "“And who’s minding my mountain?”",
            tone: "neutral",
            warms: "mingyue",
            reply: `“Nobody,” says Ming Yue. “It’s asleep. I sang to it.” You say that you’ve only come up to look at a wall. “Then we’ll look at it, darling.” So the four of you look at a wall. There isn’t one. Han Feng gives his opinion of the pointing.\n\nShen Lian considers that it wants a tonic. Your face is doing something that it has never yet done in this place. When you take the cup out of your sleeve they all look at something else, with such tact that it’s nearly deafening.`,
          },
        ],
      },
      {
        title: "What They Were Like",
        pages: [
          {
            by: 0,
            say: [
              `The soup’s finished. It is full night now. You tell them about it, since they’ve come: that they climbed the stair with torches, all your own, that you’d heard them from a long way off and known each one by his step. You were awake.\n\nYou put your sword down. You’ve never told it from end to end before, and it’s quite short. Han Feng listens to it with his head bowed, like a man at a roll call. “Aye,” he says at the end, and that’s all. It’s a good deal.`,
              `The jar goes round. The wine is ten thousand years old, and tastes of a hot day. You tell them about it, since they’ve drunk it: how they climbed the stair with torches, all your own, and you’d heard them from a long way off and known each one by his step.\n\nYou were awake. You put your sword down. You have never told it from end to end before, and it’s quite short. “Aye,” says Han Feng at the end. He holds the jar a moment longer than he needs to before he passes it on.`,
              `They’ve run out of things to say about the wall. In the quiet you find that you’re telling them: how they came up the stair with torches, all your own, and you’d heard them from a long way off and known each one by his step.\n\nYou were awake. You put your sword down. You’ve never told it from end to end before, and it is quite short. “I had supposed it’d take all night,” you say. “It does, Commander,” says Han Feng. “That’s only the first bit.”`,
            ],
          },
          `Ming Yue has drawn her feet up under her. “And what were they like?” she asks. You begin to tell her: who was in front, who had the third torch, whose hand it was that shook.\n\n“No, darling,” she says. She puts her fingers on your sleeve. “Before.” You open your mouth. It’s the oddest thing. You’ve kept that night for ten thousand years; you’ve gone over it like beads, until there isn’t a rough place left on it.\n\nAnd behind it there’s a door, and you have not been through it since. Nobody ever asked you to. It has all been in there the whole time: summers of it, noise, wet boots, somebody shouting that the rice was burning. “I don’t know that I remember how,” you say.`,
        ],
        ask: "Shen Lian has got hold of your wrist. She’s counting, and for once says nothing about it. “One of them, then,” she says. “Only one, child. Whoever’s nearest the door.”",
        answers: [
          {
            label: "The girl who hummed as she swept",
            tone: "righteous",
            warms: "mingyue",
            reply: `“Shu Ning,” you say. Nobody has said it for ten thousand years. “She had the east walk. It was always the one tune, and she never knew the end, so when she got there she’d go back to the beginning. I used to lie and wait for it.”\n\nMing Yue has gone perfectly still. “How did it go?” she says. You hum it. You’ve been humming it for years, it seems, on this one night. You get as far as the place where it stops. “Oh,” says Ming Yue. “She isn’t lost. She’s only turning round.”`,
          },
          {
            label: "The big one, who was afraid of thunder",
            tone: "demon",
            warms: "hanfeng",
            reply: `“Wen,” you say. “He was the size of a door. He could lift an ox. And when it thundered he’d come and stand outside my room, and cough, and say that he’d thought he heard a thief.”\n\nHan Feng makes a sound in his chest. “So I’d say that we had better sit up, then, and we did. We never caught him.”\n\nYou’re smiling. It hurts, like blood coming back into a foot. “He had the third torch,” you tell them. “It was raining, do you know? There was thunder. He came anyhow. I’ve always thought about how frightened he must have been.”`,
          },
          {
            label: "The one who stole the peaches",
            tone: "neutral",
            warms: "shenlian",
            reply: `“Pei,” you say. “Every summer. He’d leave a note. ‘Owed: nine peaches.’ He signed them.” Shen Lian snorts. “One year I moved the ladder, and there was a note to say that he was disappointed in me.”\n\nAnd then there’s another one, about a visiting abbot’s hat, and you have to stop in the middle, since it’s occurred to you how it ended and you can’t get the words out. You’re laughing. You are sitting on the black stone on that night of all nights, holding your ribs. “He owed me four hundred and six,” you say.`,
          },
        ],
      },
      {
        title: "The Sky Over the Ridge",
        pages: [
          {
            by: 1,
            say: [
              `After Shu Ning came her brother; and after him it’s like a thaw, they come down in such numbers. You’ve talked the whole night. You’ve been funny. Your voice has nearly gone. Ming Yue has the tune by now, and somewhere in the small hours she found out what it wanted.\n\nShe sings it through to the end for you, once, very low, and then goes back to the beginning, so that it needn’t stop. The sky over the ridge is turning the colour of a peach.`,
              `After Wen they come thick and fast: the twins, the one who couldn’t swim, the girl who kept a crow. You’ve talked the whole night. You have been funny. Your voice has nearly gone.\n\nTowards the fourth bell it did thunder, a long way off, and nobody said anything, but Han Feng got to his feet, and went and stood at the head of the stair with his thumbs in his belt, for all the world as though he’d heard a thief. The sky’s getting light behind him.`,
              `After Pei you couldn’t have stopped if you’d tried. There were the twins; there was the affair of the goat. You’ve talked the whole night. You’ve been funny. Your voice has nearly gone.\n\nShen Lian has laughed so much that she’s had to loosen something, and is lying on her back on the black stone, wiping her eyes. “Four hundred and six,” she keeps saying. The sky over the ridge has gone the colour of the very thing, and nobody can look at it without starting again.`,
            ],
          },
          `By sunrise you’ve been through all of them. There’s one left, and you’ve known all night that you would come to him. He was the first.\n\nYou used to hold his hand on the brush, the summer that he was too small to reach the desk. “He’d lean on me,” you say. “He’d no idea that he was doing it. He was thinking about the stroke.” You find that this is all there is to say of him this morning.\n\nNobody hurries you. Below on the mountain the kitchen chimney has begun to smoke, and a boy has gone out with a broom.\n\n“I’ve thirty-one of my own,” says Han Feng after a time. “I drank to how they died for twenty years. Then somebody asked me what they were like.” He clears his throat. “It was you, that, kid. I’m only handing it back.”`,
        ],
        ask: "“So,” says Shen Lian. She’s putting the spoons back into the pot, one by one, and doesn’t look round. “There’ll be another of these next autumn, child. A day wants a use. What’s it to be for?”",
        answers: [
          {
            label: "“Peaches. For anyone who can steal one.”",
            tone: "neutral",
            warms: "shenlian",
            reply: `So the next autumn, on that day, the orchard is guarded by the Sovereign in person, with a lantern, very loudly. By midnight there’s not a peach left on the trees. The notes come in for a week. ‘Owed: two. They were quite good.’ The youngest disciples believe that it’s an ancient custom, and they are right.\n\nUp on the black stone sit four people with juice to the elbows, and a great many more. Somebody asks who began it. “A boy called Pei,” you say, and tell them; and there’s a shout of laughter, on that spot, that you can feel come up through the soles of your feet.`,
          },
          {
            label: "“Their names. Low down, on the stair.”",
            tone: "righteous",
            warms: "hanfeng",
            reply: `Han Feng cuts them. He won’t have anybody help. They’re on the risers, low down, where you’d see them if you were sitting on a step, or were four years old.\n\nThere isn’t a word about how it ended: only a name, and beside each one some small thing that you’ve told him, a broom, a cloud with a line through it, a peach.\n\nThe children run their fingers along them on the way to lessons. “Who’s this?” you hear one of them say, and another one, who can read, says, “That’s Wen. He didn’t like thunder.” “Nor do I,” says the first, and pats him, and goes on up.`,
          },
          {
            label: "“Light the stair. The whole of it.”",
            tone: "demon",
            warms: "mingyue",
            reply: `The next year, when it gets dark, you go down to the bottom yourself with a torch in your hand. You had wondered if you could.\n\nBehind you they’re handing the flame back from one to another, the cooks, the clerks, the pups, all the way to the ford; and then you turn round and lead them up. It’s the same stair, and the same light on the walls.\n\nYou had only ever seen it from the top. Ming Yue has begun to sing, something with no end to it, and it’s taken up below. At the top there’s a table laid. You stand by the door and count them in, one by one, and every one of them has come home.`,
          },
        ],
      },
    ],
    ends: [
      "On the day that the old mountain burned, the Sovereign now guards the orchard, and fails to. It is called Peach Day. It was begun by a disciple named Pei, ten thousand years ago, who still owes four hundred and six.",
      "On the day that the old mountain burned, Han Feng cut the names of the first disciples into the stair of Cloudpeak, low down, with a small thing beside each that they had liked, or feared. The Sovereign had told him.",
      "On the day that the old mountain burned, the people of Cloudpeak climb the stair with torches, the Sovereign at their head. There is supper at the top. He counts them in at the door, and none has yet been missing.",
    ],
    later: [
      {
        who: "mingyue",
        talk: {
          id: "mingyue_rt_ash_day",
          line: "Somebody was humming on the east walk this morning, darling. With a broom. I was up; don’t make a face, it happens. It was her tune. I never taught it him. He got to the end, and he turned round and went back to the beginning.",
          replies: [
            { say: "Did you tell him whose it was?", back: "No. I took my shoes off and walked behind him, very softly, till he’d swept as far as the gate. *Her voice has dropped to almost nothing.* I think that’s how you’d know a song was finished. When it’s forgotten all about us." },
            { say: "You sang it well that night", back: "I didn’t sing it for anyone to hear, for once. I sang it as you’d hold a door. *She leans her shoulder against yours.* You’re humming, {name}. It isn’t autumn. It’s a different one. I like it." },
          ],
        },
      },
      {
        who: "shenlian",
        talk: {
          id: "shenlian_rt_ash_day",
          line: "Give me that wrist. Hm. Do you know, I used to think there was something the matter with your heart, child. It’d stop on the stair and listen. I’ve looked it up in all my books. It isn’t in the books. You’d only been keeping their places.",
          replies: [
            { say: "What do you prescribe?", back: "Company. Soup. One scandalous remark, to be taken nightly. *She hasn’t let go of the wrist.* I’m told that I’ve no bedside manner. But I’ve four spoons in my box now, wherever I go." },
            { say: "You still call me ‘child’", back: "I’ve done the sum. You’ve ten thousand years on me, and you don’t wear a scarf. *Two warm fingers move up under your collar, to be certain.* You’ll be ‘child’ till you can dress for the weather." },
          ],
        },
      },
      {
        who: "hanfeng",
        talk: {
          id: "hanfeng_rt_ash_day",
          line: "Went up to my own stone last month, kid. The thirty-one. I’d always just say the names, and drink. This time I sat down and told ’em about your lot. That Wen, with the thunder. Little Bao’d have liked him. I reckon they’re all getting along.",
          replies: [
            { say: "I’d like to think so", back: "Aye. Somebody’s pinching peaches, and somebody’s covering for him. *He looks into the gourd, and doesn’t drink.* You did all right with ’em, Commander. I’d have been glad to serve in that house." },
            { say: "Next time I’ll come with you", back: "Will you? *He taps the gourd twice, and then can’t seem to find the serious sentence.* Heh. Bring a story. They’ve heard all of mine. They heard ’em the first time round, poor sods." },
          ],
        },
      },
    ],
  },
];
