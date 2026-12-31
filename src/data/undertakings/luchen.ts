// Lu Chen's undertaking: a signpost for a crossroads that everybody gets wrong, himself included. Kept from his own files: he
// names what he makes and salutes what he meets, “Master always said”, seven years on the road with his master (from seven to
// fourteen), and the shy small Pei, who writes everything down.
import type { Undertaking } from "./types";

const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };
const FIVE_WAYS = { art: "zones/misty_thickets", name: "Five Ways" };
const NOT_FAR = { art: "zones/bamboo_hollows", name: "Eleven Roofs in the Woods" };

export const UNDERTAKING_LUCHEN: Undertaking = {
  id: "luchen",
  title: "The Sign at Five Ways",
  hook: "The dawn patrol has come home, a day late, past the same cow",
  place: GATE,
  nick: { by: "1o", say: ["Uncle Stand-Up", "Sergeant Thataway", "Honest Wen"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Same Cow",
      open: {
        pages: [
          `The dawn patrol marches in through the gate at suppertime. It’s yesterday’s dawn patrol. There are fourteen of them, stuck all over with burrs, and at the back, under a flag with a branch in it, comes Lu Chen, scarlet.\n\n“Report, Big Brother!” He salutes. “All present! One blister! Nobody lost!” He holds it for as long as he can. “*Everybody* lost! But all in the same place!”`,
          `He tells you the rest behind the left-hand gate lion, where the juniors can’t hear. An hour below the mountain five roads meet under a dead pear tree. People call it Five Ways. He’s walked from the desert to the sea, he has slept in every ditch in between, and he’s never once got Five Ways right.\n\n“We saluted the same cow three times! I KNEW it was the same cow! By the end she was nodding!” He puts his face in his hands. “And they think I did it on purpose, Big Brother. They think it was a lesson. Pei wrote it down. He’s put, ‘Perseverance.’”`,
          `What he’d like to do is put up a signpost. Five arms, good red letters. He’s worked it all out. Then he goes quiet, for him, and picks a burr off the lion.\n\n“Only Master always said, ‘Never trust a sign. It can’t look you in the face. Ask a person!’ And I always do. But there’s nobody there! There’s just a pear tree!” He looks at you with great anxiety. “I don’t want to go against him. I’d just like it if there was somebody standing there.”`,
        ],
        ask: "“Would it be wrong, Big Brother?” he says. “If it was a really friendly one?”",
        answers: [
          { label: "“It’s just a person who can’t sit down.”", tone: "neutral", reply: `His mouth opens. Slowly he holds both arms out sideways, and stands there in the gateway, pointing at Azure Mist and at the kitchens. “With his ARMS out!” breathes Lu Chen. “All night! In the rain! Oh, he’s a HERO!”\n\nThe sentry thinks it’s a drill, and does it too. By lights-out the whole gate watch is at it. The sign hasn’t even been cut yet, and it’s got a name: Uncle Stand-Up.` },
          { label: "“Can it salute?”", tone: "demon", reply: `He stares at you as if you’d handed him a star. “ONE of the arms,” he says. “The top one. Bent.” He tries it on himself, and then has to work out which road that would send people down, and it turns out to be the one with the bull.\n\n“Not the top one,” says Lu Chen. But by supper the thing that isn’t built yet has a rank, and a name: Sergeant Thataway. He’s already saved him a place at drill.` },
          { label: "“Not if it always tells the truth.”", tone: "righteous", reply: `He straightens up. It’s the most serious that you’ve ever seen anyone look with a burr on his nose. “Every arm,” he says. “I’ll pace them all out myself. I’ll swear it in!”\n\nAnd he does. That evening you come on him in the timber yard with his hand flat on an uncut log, reading it the oath for new disciples, and at the end he gives it a name, since you can’t swear in a log without one. Honest Wen. “He’s a bit wooden,” says Lu Chen, and is overcome.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ravine_oak", effort: 1, use: "a post that won’t lean" },
        { kind: "resource", key: "cinnabar_ore", effort: 2, use: "red you can read in a fog" },
        { kind: "resource", key: "dragon_scale", effort: 1, use: "studs that shine at a lantern" },
      ],
      beside: { skill: "logging", minutes: 15 },
      asides: [
        {
          id: "luchen_u1a",
          line: `I’ve paced out all five roads, Big Brother! One goes to the market, and one’s the ferry! One goes home! One goes to a field with a bull in it! And the last one only goes into some woods, so I’ve put “Woods”!`,
          replies: [
            { say: "What’s in the woods?", back: `Nothing! I walked for ages! It’s just a very small path and a smell of soup. *He swings.* I expect that was me. I’d missed lunch!` },
            { say: "How did you find out about the bull?", back: `He TOLD me! He told me all the way back to the gate! He’s called Lord Thunder, I asked the farmer after, when I came down from the tree!` },
          ],
        },
        {
          id: "luchen_u1b",
          line: `Master never got lost. Not once! He’d stand where the road split, and lick his finger, and hold it up, and say, “Hm! East!” And by dark there’d ALWAYS be an inn! He always said the world’s full of inns, if you’re not too proud to knock.`,
          replies: [
            { say: "What were they like?", back: `All sorts! There was one in the mountains, and one near the sea, and one with a ginger cat! There’d generally be a granny. And there’d be a blue fish at the bottom of the soup bowl! I used to eat as fast as I could to get to him!` },
            { say: "And when there wasn’t an inn?", back: `We’d have a barn! Or a hedge! But every spring, when the blossom was coming out, he’d say, “Hm! East!” And there’d be one with a fire! *He leans on his axe, beaming.* I still knock everywhere I go. People are so NICE!` },
            { say: "He licked his finger?", back: `For the wind! I’ve tried it! I’ve tried it at Five Ways six times, Big Brother. I don’t think I’ve got his finger.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Putting Up the Post",
        start: `One end in the ground, and one end in the sky! That’s all there is to it! Ready? I’ve told him that we’ll be gentle!`,
        mid: [`Left! No, HIS left!`, `Is he straight? He looks straight. I can’t look, tell me!`, `Sorry! Sorry, that’s your shoulder! Sorry!`, `He’s standing up, Big Brother! By himself! LOOK at him!`],
        splendid: `He’s PERFECT! You could hang the moon off him! I’m going to salute, and I’m going to need a minute, so please don’t anybody talk to me!`,
        fair: `He leans a little bit. Like he’s listening! That’s good! You’d want him to be a good listener!`,
        poor: `He’s a bit... he’s like me before breakfast! But his arms are right! Every one! That’s the main thing about arms!`,
      },
      close: {
        place: FIVE_WAYS,
        pages: [
          `MARKET, say the arms, in letters you could read from a cloud. FERRY. HOME. BULL. WOODS. Lu Chen salutes {nick}, and thanks him in advance, and then the two of you go and lie down in the ditch to watch.\n\nThe first is a tinker with a mule. He slows down as people must have always slowed down there, with his shoulders going up. He sees the sign. He reads it. He turns left, which is correct, and goes away whistling. Lu Chen has his fist in his mouth. “He didn’t even STOP,” he whispers. “Did you see his shoulders? Did you see them?”`,
          `By dusk there have been fourteen, and not one of them went wrong. You’re stiff, and there’s a snail on your sleeve that he has asked you not to move. “One more,” he says. “Just one.”\n\nThe one more comes the other way. It’s a boy of about ten, and he walks out of the woods, down the fifth road, with a lantern in one hand. He sits down on the flat stone beneath the pear tree as if he’d done it every night of his life. Then he sees the sign.\n\nHe goes all round it. He reads each arm, with his lips moving, and stands for a while under WOODS. He sits down again and waits, for quite a long time. In the end he pulls out a bit of painted board from behind the stone, tucks it under his arm, blows out his lantern, and goes home.`,
          `“He was PLEASED,” whispers Lu Chen. “He won’t have to sit out in the cold any more!”\n\nThe pear tree creaks. An owl says something. Lu Chen is still looking at the place where the light went in among the trees, and his whisper, when it comes again, has got hardly any breath in it.\n\n“Big Brother,” he says. “What do you think was on the board?”`,
        ],
        ask: "He really wants to know. He’s rather hoping that you’ll say it was a picture of a duck.",
        answers: [
          { label: "Go and look at the flat stone", tone: "neutral", reply: `It’s been sat on until it’s dished like a spoon. There’s a saucer in the grass with two coppers in it. And all down one side, neat as knitting, somebody has cut small marks in bundles of twelve, and the lowest are so old that there’s moss in them. You count up to sixty bundles and stop.\n\nLu Chen puts his finger in the oldest one. “That’s a lot of sitting,” he says.\n\nHe salutes the stone. He does it slowly, as though he weren’t certain what for.` },
          { label: "“I think he waits for lost people.”", tone: "righteous", reply: `“But that’s GOOD!” says Lu Chen. “That’s wonderful! And now there aren’t any, so he can...”\n\nYou can watch the thought go in at the front and take its time getting to the back. He climbs out of the ditch, holds out a hand, and pulls you up after him so hard that you both nearly go in on the other side.\n\n“Big Brother,” he says, halfway home. “What does he *do* with them?”` },
          { label: "“Well, you’ve put a boy out of work.”", tone: "demon", reply: `He laughs. It’s a joke, and he’s always been a good laugher. A few steps later he laughs again, just to see if it would still go. It does, but not so well.\n\nHe’s silent all the way up the mountain. It’s so unusual that the sentries turn out the guard. “It WAS a joke,” Lu Chen says to you, at the gate. “Wasn’t it?”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Nine Beds, Turned Down",
      open: {
        pages: [
          { by: "1c", say: [
            `For nine days Five Ways runs like a temple clock. Somebody sends the sect a ham. Then Lu Chen comes to find you, and there isn’t an exclamation mark on him anywhere.\n\n“I went back about that stone,” he says. “I couldn’t stop thinking about the moss. So I went down the fifth road, Big Brother, and I kept on going after the bit where I stopped before.”`,
            `For nine days Five Ways runs like a temple clock. Somebody sends the sect a ham. Then Lu Chen comes to find you, and there isn’t an exclamation mark on him anywhere.\n\n“I went to ask the boy what he does with them,” he says. “The lost people. So I went down the fifth road, Big Brother, and I kept on going after the bit where I stopped before.”`,
            `For nine days Five Ways runs like a temple clock. Somebody sends the sect a ham. Then Lu Chen comes to find you, and there isn’t an exclamation mark on him anywhere.\n\n“It wasn’t a joke,” he says. “It was in my boots every morning, like a stone. So I went down the fifth road, Big Brother, and I kept on going after the bit where I stopped before.”`,
          ] },
          `There are eleven roofs in there. There’s an inn with nine beds, and a cobbler who mends what the road’s done to people, and a woman who sells pies to anybody who’s missed his supper. The boy’s name is Wick. He’s a guide. It’s two coppers back to the crossroads, or a story, if you haven’t got two coppers. The whole place has lived for sixty years off people who took the wrong turning at Five Ways.\n\nNobody’s taken it for nine days.\n\n“They weren’t even angry,” says Lu Chen. “I said, I’m sorry, it’s my sign. And they’d all been to see it! They said how clear it was! The cobbler said the lettering was a credit to somebody!”`,
          `He’s twisting his sash. “There’s a granny. Mother Geng. She gave me a chair, and I sat there, and it got dark, and she went round and turned down all the beds. All nine. And she put the candle in the window. I said, ‘Is somebody coming?’ And she said, ‘You never know, dear.’”\n\nHe has to walk to the lion and back.\n\n“It IS a good sign. I’ve cried in that ditch! Nobody ought to have to cry in a ditch! Master told me what to do about bad things. He never said what you do when it’s a good thing, and it lands on somebody.” Then he comes a step nearer, and lowers his voice. “So I’ve got a plan. I’ve got forty juniors, Big Brother. They’re all going to be lost. In pairs.”`,
        ],
        ask: "Hope has come up in his face like a lamp being trimmed. “It isn’t lying, is it? If they’re lost on orders?”",
        answers: [
          { label: "“Spin them round first. Then it’s true.”", tone: "demon", reply: `He’s so happy that he hugs you, and then apologises to your robe. That afternoon he takes them out by twos, turns each pair round eleven times beneath the pear tree, and lets go.\n\nIt works far too well. Six pairs find the inn. Two are fetched back from the ferry, and one very quiet pair comes down out of a tree in Lord Thunder’s field towards midnight. “They were REALLY lost!” says Lu Chen. “They were so good at it!”` },
          { label: "“It is. Pay for the beds instead.”", tone: "righteous", reply: `He nods, swallows, and goes off with three months’ wages in a sock. He’s back by dark, still holding it. There’s a pie in his other hand.\n\n“She wouldn’t take it. She said, ‘Nobody’s slept in them, dear.’” He turns the sock over. The hole in the heel has been darned, in a very fine tight stitch. “I said it was for the trouble. She said, ‘What trouble?’”\n\nHe thinks. “They’ll have to be slept in, then,” says Lu Chen.` },
          { label: "“Then I’m lost too. I want to see this.”", tone: "neutral", reply: `“You’ll have to LOOK it, Big Brother! You always look as if you know where you are!” So he teaches you. It’s all in the jaw, it seems. “No, that’s hungry. That’s cross. Think about Five Ways! Think about the COW!”\n\nPei, who’s been watching with his notebook, raises his hand and says when he’s lost he mostly thinks about his mum. Everyone tries it. It’s much the best. For some time nobody can speak.` },
        ],
      },
      needs: [
        { kind: "resource", key: "yak_wool", effort: 2, use: "nine new blankets" },
        { kind: "pill", key: "ginsengVigorPill", qty: 3, use: "for whoever finds the bull" },
        { kind: "dish", key: "millet_cakes", qty: 4, use: "something to be lost on" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "luchen_u2a",
          line: `Pei’s the best at being lost, Big Brother! He puts the back of his hand on his forehead, and he goes, “Oh, dear! Where can I BE?” I’ve seen real actors! I clapped! Then I remembered, and I looked worried for him!`,
          replies: [
            { say: "Perhaps a little less forehead.", back: `Less? *He tries it himself, with less. It’s a good deal more.* I see what you mean! It’s got to come from the feet!` },
            { say: "What do YOU say, when you’re lost?", back: `I say, “It’s only round this bend!” *The axe slows down.* I said that for nine hours. With a flag.` },
          ],
        },
        {
          id: "luchen_u2b",
          line: `Wick’s ten. He’s taken two hundred and six people back to the road, and he’s never dropped one! He counts them like ducks! He asked me if we’d got any openings, up here. For a guide.`,
          replies: [
            { say: "He can have a place tomorrow.", back: `I TOLD him! And he said thank you very much, only who’d carry the lantern? I said, there’s nobody to carry it for now! And he said, “But what if there is?” *He hits the next one so hard that it goes straight through.*` },
            { say: "What does he do with the stories?", back: `He knows them all by heart! There’s a man who walked backwards from the sea! There’s a lady with a clock in a barrow! He says the ones with money never tell you anything. *He’s smiling, and then not.* He told me nine. I hadn’t any coppers on me.` },
          ],
        },
        {
          id: "luchen_u2c",
          line: `I worked it out, Big Brother! If nobody’s ever lost again, that’s sixty pies a month! That’s eleven chimneys! I did the sum on the back of the ham! I’ve never done a kind thing before that came out MINUS!`,
          replies: [
            { say: "You didn’t know they were there.", back: `I smelled the SOUP! I stood there and smelled it, and I wrote down “Woods”! *He bows to the tree in front of him, for no reason except that it’s there.* I’m so sorry. Not you. Well, you as well.` },
            { say: "We’re not at the end of it yet.", back: `No! That’s right! It’s only round this bend! *A pause.* ...Oh, no.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Mother Geng’s Soup",
        start: `She says we may do the turnips! The pot hasn’t been let go out for sixty years, Big Brother! Don’t breathe on it! Do I salute it? I’m going to salute it!`,
        mid: [`I’ve cut that one in the shape of a duck! By accident!`, `She says stir it as if it was somebody’s back!`, `More are coming! Look lost, Big Brother, look LOST!`, `It’s that smell! I’d know that smell anywhere! Isn’t that funny?`],
        splendid: `She tasted it, and she put another stick on the fire, and she said, “You’ve done this before, dear.” I HAVEN’T! I’ve never been so proud of a turnip!`,
        fair: `It’s soup! It’s definitely soup! She says anything’s soup if you’ve walked far enough!`,
        poor: `I dropped the salt. All of it. She just put in more of everything else, and now there’s enough for sixty! She says that’s how the pot got so big!`,
      },
      close: {
        place: NOT_FAR,
        pages: [
          `They come in out of the rain by twos. “Oh, dear!” says Pei on the doorstep, with the back of his hand to his brow. “Where can I be?”\n\n“You’re not far, dear,” says Mother Geng. She’s as round as a loaf, with flour in her eyebrows, and that’s what she’s always said, to everybody. It’s what they call the place. Not Far.\n\nBy seven there are three disciples in every bed. They all have the same boots. They all jump up and salute when she puts down the soup. She works her way over to your corner in the end, and bends down to Lu Chen. “They’re very nice boys,” she says in his ear. “Is it a family thing, the forehead?”`,
          `He goes red, and hides in his bowl. He eats as he always does, as though somebody were timing him. Then he stops.\n\nHe’s looking into the bottom. He tips it to the light. There’s a fish down there, blue, with a chip in its tail and a silly smile.\n\n“That’s him,” says Lu Chen. “That’s the... no. That was in the mountains. That was the one with the cat.” He looks round at the long bench, and the crooked chimney. “It was never the same place. It was a different one every spring.” His hand’s gone down to the edge of the bench beside him. There’s a burnt spot there, about the size of a boy’s mistake, and his thumb has found it without his looking. “I did that,” he says.`,
          `Mother Geng is staring at him. Slowly she licks her finger, and holds it up. “Hm,” she says. “East.”\n\nThe whole room’s gone quiet.\n\n“First week of the blossom,” says Mother Geng. “With a scrap of a lad who ate like a house on fire. He’d stand there in that door with the rain running off him, and he’d say, ‘Madam, we are hopelessly lost,’ and wink at me. He never could wink. They both went.” She wipes the finger on her apron. “Fourteen springs he got lost here, dear. Seven before there was ever a lad. Then he stopped.”\n\n“I told everybody,” says Lu Chen. “I’ve told people all over, the world’s full of them. I thought that was just what inns were LIKE.”`,
        ],
        ask: "Nobody’s pretending to be lost any more. He’s holding the bowl in both hands, and he looks about seven years old.",
        answers: [
          { label: "“He always knew the way, Lu Chen.”", tone: "righteous", reply: `“He licked his FINGER,” says Lu Chen. “Every time! He’d go, ‘Hm!’ He’d go, ‘Let me think!’” He begins to laugh, and halfway through it goes over into the other thing, and he can’t get back. Pei gets out of bed and stands next to him in his socks.\n\nMother Geng takes the bowl out of his hands, fills it, and gives it back. It’s what she does with people. After a while he eats it. He slows down, this time, when he gets near the fish.` },
          { label: "“Which bed was yours?”", tone: "neutral", reply: `The third from the stove. He walks to it without thinking. There are three juniors in it, and they climb out and stand in a row with the blanket round them.\n\nOn the bedpost there are seven notches, one above another, each with a tiny date in a big untidy hand. Lu Chen puts his back against the post and stands up straight. The top one comes to the middle of his chest.\n\nHe turns round and salutes it. Behind him, one after another, forty-odd people get to their feet. The cobbler hasn’t the least idea why he’s doing it. He takes his cap off as well.` },
          { label: "“So you’ve been recommending one inn.”", tone: "demon", reply: `“I sent PEOPLE!” says Lu Chen in horror. “There was a tinker, down in the south! I said, just knock, there’s always a granny! I told him, ANYWHERE!”\n\n“What did he do?” asks Mother Geng, much interested.\n\n“He knocked. He wrote to me. He said...” Lu Chen stops. You can see him reading it again in his head. “He said there was one,” he says. “He said she gave him soup.”\n\nNobody speaks. “Well, I should hope so,” says Mother Geng, and goes to see to the fire, and it takes her some time.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Fifth Arm",
      open: {
        place: FIVE_WAYS,
        pages: [
          `You find him at Five Ways at first light, soaked through, with an axe. He’s talking to the sign.\n\n“I’ve explained it to {nick},” he says when he sees you. “He’s been so good about it, Big Brother. He says he understands.” The axe is shaking. “If there’d been a sign, Master would’ve gone to the MARKET! He’d have been on time for things! Seven years, and I’d never have had one of them!” He lifts it, puts it down, and wipes his nose on his arm. “I just can’t find where to hit him.”`,
          `Then you both hear feet. All of Not Far is coming up the fifth road in its best clothes, eleven households, and on their shoulders is a long black beam. They set it down in the wet grass. Yesterday it was the lintel of the inn. Near one end there are five sawn stumps.\n\n“We’ve come to own up,” says Mother Geng. “There was a sign here. It was a good one. My Geng had it down with a bread-saw, the second winter. We’d five little ones in the place and no road.” The rain’s dripping off her nose. “He cried the whole time. The first man to our door had been going round for two days, poor soul. I gave him the last egg. He said it was the best night of his life.” She looks at the beam. “We always were as nice as we could be, after.”`,
          `Eleven households wait to be arrested. The cobbler has brought a bag.\n\nLu Chen can’t bear a lie. He’s never been able to; it brings him out in a rash. He looks at the stumps, and the old woman, and the axe in his own hand. “It’s a very good beam,” he says at last, helplessly.\n\n“You’ve got it wrong, though,” says a voice. It’s Wick. He’s standing under {nick} with his head back, looking at the fifth arm. “It says ‘Woods’. It isn’t woods. It’s us.”\n\n“But what are you *called*?” says Lu Chen.\n\n“Not Far.”\n\nIt goes in at the front. You watch it travel. “NOT FAR!” roars Lu Chen, and the last three leaves fall off the pear tree. “It can say NOT FAR!”`,
        ],
        ask: "He’s got you by both arms. “Is it a lie, Big Brother? It’s their NAME! But somebody tired is going to read that, and he’ll think... Is it a lie?”",
        answers: [
          { label: "“It isn’t far. And there’s soup.”", tone: "righteous", reply: `He goes over it with great care, as you’d hold an egg up to a candle. “It isn’t far,” he says. “There IS soup.” He looks from you to Mother Geng, and back. “It’s true TWICE!”\n\nAnd he puts the axe into the cobbler’s hands and takes the front end of the beam on his own shoulder. He carries it so fast that the four men at the back have to run.` },
          { label: "“It’s the finest swindle I ever heard of.”", tone: "demon", reply: `“It’s a swindle!” cries Lu Chen, stricken.\n\n“It’s a swindle where they get a bed,” says Mother Geng thoughtfully. “And you’ve told them the name of it beforehand. In red.” She’s looking at you with a good deal of respect. “My Geng would have liked you, dear.”\n\nLu Chen looks from one to the other of you. A great slow grin starts, and he claps his hand over it. “I’m going to tell the TRUTH,” he says through his fingers, “and I’m going to get away with it!”` },
          { label: "“Ask him. He’s the one who has to say it.”", tone: "neutral", reply: `So he does. He stands in front of {nick}, straightens his collar, and puts the case to him: both sides, very fairly, with the bread-saw in. The whole hamlet waits in the rain with its hats off. A drop runs along the fifth arm to the very end, and hangs there, and falls on Lu Chen’s nose.\n\n“He says yes!” says Lu Chen.\n\nNobody asks how he knows. The cobbler says it was perfectly clear from where he was standing.` },
        ],
      },
      needs: [
        { kind: "resource", key: "vulture_quill", effort: 1, use: "a brush big enough for two words" },
        { kind: "resource", key: "frost_opal", effort: 1, use: "a lamp that snow won’t put out" },
        { kind: "dish", key: "ashpepper_jerky", qty: 4, use: "for eleven households digging" },
      ],
      beside: { skill: "scribing", minutes: 25 },
      asides: [
        {
          id: "luchen_u3a",
          line: `I’ve practised it four hundred times! “Not Far!” I can do it with my eyes shut, Big Brother! It’s when they’re open that it goes uphill!`,
          replies: [
            { say: "Then shut them.", back: `*He does. It goes across the page as straight as a stream, and over the edge, and up your sleeve.* Was that good? It FELT good! Why’s everyone gone quiet?` },
            { say: "Uphill’s all right. It’s uphill.", back: `It IS! It’s uphill at the end! That’s even MORE true! *He looks at the page with new respect.* My hand knew! I only thought it was tired!` },
          ],
        },
        {
          id: "luchen_u3b",
          line: `Mother Geng asked me if I was going to arrest her! I said, what for? She said, “Sixty years.” I’d have to arrest the soup, Big Brother! I’d have to arrest Master! He KNEW! She told him about the beam the very first spring!`,
          replies: [
            { say: "What did he say?", back: `He looked up at it over the door, and he took his hat off, and he said, “Madam, I never saw a sign put to better use.” *He has to stop and blow his nose on his sash.* That’s not in my notebook! I haven’t had a new one for eight YEARS!` },
            { say: "And the people who cried in the ditch?", back: `I asked one! I found that tinker! He was lost there nine years back, in the fog. He said it was the worst afternoon of his life and the best supper, and he couldn’t say how you’d split them.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Two Words in Red",
        start: `Everybody’s watching! Hold the board, Big Brother, and don’t let me look at Mother Geng, or I’ll go wrong! Right! Deep breath! It’s only two words!`,
        mid: [`Not too fast! It’s got to look like somebody saying it kindly!`, `That’s “Not”! We’ve done “Not”! I’m sweating!`, `Is my tongue out? Wick says it helps!`, `Leave the drip! It looks like it’s pointing!`],
        splendid: `*He walks backwards, and backwards, all the way to the pear tree, and falls over the stone.* I can read it from HERE! I want to GO there! I want to go there right now, and I’ve only just come!`,
        fair: `The second word’s a bit fatter than the first! Mother Geng says that’s how you know it’s an inn!`,
        poor: `It’s wobbly. It looks like I was laughing. *He puts his head on one side.* I WAS laughing. Leave it, Big Brother! I’d follow that!`,
      },
      close: {
        place: FIVE_WAYS,
        pages: [
          `The old beam’s back in its old hole, after sixty years over a door, and it’s wearing {nick}’s arms: MARKET, FERRY, HOME, BULL. On the fifth, in red, with a lamp on a hook above it: NOT FAR.\n\nIt starts to snow at dusk. You’re in the ditch again, all three of you, for Wick has brought his lantern and his painted board. A salt pedlar comes along the ferry road with his collar up and one sole flapping. He reads by the lamp. The market’s nine li. The ferry’s fourteen. You see him ease the strap on his shoulder and get ready to be a man who’s walking another nine li.\n\nThen he comes to the last one. He reads it twice. He doesn’t say anything. He takes his hat off to it, in the snow, and turns down the fifth road.`,
          `Wick’s out of the ditch like a rabbit. “Evening! Are you lost, sir?”\n\n“D’you know,” says the pedlar, “I don’t believe I am.”\n\n“It’s two coppers. Or a story.”\n\n“Ah, now,” says the pedlar, “did I ever tell you about the goose that...” and the lantern goes bobbing away between the trees. Lu Chen has been saluting for so long that there’s snow along his arm.\n\nHe sits down on the flat stone. After a bit he says, “I used to ask him, ‘Are we lost?’ And he’d say, ‘Completely!’ And he’d be so HAPPY, Big Brother. He’d walk faster. I thought that was what it was. Being lost. I thought it was the good part.”`,
          `You can just hear singing from the inn. All nine beds are taken, he tells you; the pie woman’s cousin is coming to help. In his pack, in a clean sock, there’s a bowl with a blue fish in it that Mother Geng wouldn’t let him pay for.\n\nIt’s late, and it’s coming down thick, and the way home is an hour, straight up. Lu Chen stands. He puts on his pack. He licks his finger, and holds it up in the snow, and turns it this way and that, frowning.\n\n“Big Brother,” he says, extremely solemnly, “I think we may be hopelessly lost.”\n\nAnd he winks at you. They both go.`,
        ],
        ask: "The arm that says HOME is directly above his head.",
        answers: [
          { label: "“Completely!”", tone: "neutral", reply: `He’s off before you’ve finished the word. You don’t take any of the five. You go straight through the hedge, over a wall and along a frozen stream, and he tells you every inn, all seven, with what they’d had for supper, and he walks faster and faster.\n\nIt’s broad day when you come home, down the mountain, from above, which isn’t possible. You have both lost your gloves. “Dawn patrol?” says the sentry. Lu Chen salutes him. “All present!” he says. “Nobody has ANY idea where we’ve been!”` },
          { label: "Lick your own finger. “Hm. East.”", tone: "demon", reply: `It’s the road with the bull.\n\nLord Thunder is standing up to his knees in snow in the middle of his field, and he looks at the two of you for some time. Lu Chen salutes. You salute. There’s a snort, and a large dark patch of the night begins to move, slowly, and then not slowly.\n\n“HE’S PLEASED TO SEE US!” shouts Lu Chen, going over the wall. You hear him laughing on the other side, flat on his back in a drift. He laughs just like somebody who’s seven.` },
          { label: "“It’s not far, I’m told.”", tone: "righteous", reply: `Mother Geng opens the door with a candle. She looks at the snow on you, and at his face, and she waits, with one hand on the frame, the way you’d wait for someone to remember his line.\n\n“Madam,” says Lu Chen, and his voice cracks right across the middle. He gets hold of it. “Madam, we are hopelessly lost.”\n\n“Then you’d better come in, dears,” says Mother Geng.\n\nThere are two pedlars and a monk in the third bed from the stove. They shove up. In the morning there’s a new notch in the post, nearly at the top, and the one next to it is yours.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Sign at Five Ways",
    glyph: "路",
    look: [
      `An old black beam with five arms, an hour below the mountain, that once spent sixty years over a door. There’s a small copy by the gate of the Abode, painted by Lu Chen, and all its arms point the right way except one, which points at the kitchen.`,
      { by: "1o", say: [
        `{nick} has been given a hat for the winter. Travellers put it straight as they go by.`,
        `{nick} is on the rolls of the dawn drill. He’s excused marching.`,
        `{nick} took his oath again when he went up on the old post. The cobbler stood witness.`,
      ] },
      { by: "3c", say: [
        `Somebody’s glove is on the end of the arm that says HOME. Its owner has asked for it to be left there, to show where he wasn’t.`,
        `Under BULL, in smaller letters: *He’s Friendly*. And under that, in another hand: *He Is Not*.`,
        `On the back of the fifth arm, where you’d only see it if you were leaving, it says: *Come Again*.`,
      ] },
    ],
    lifts: ["logging"],
    art: "An old weathered black wooden signpost with five painted arms at a lonely snowy crossroads under a bare pear tree at dusk, a glowing lantern on a hook above the lowest arm, which points down a small path into dark woods where the warm windows of a tiny inn shine between the trees; red hand-painted characters on the arms, snow falling, a flat worn stone and a child’s painted board beside the post, footprints leading off the main road toward the light. Warm painterly xianxia illustration, no people, 16:9.",
  },
  ends: [
    `Lu Chen put up a signpost at Five Ways, and it nearly finished a hamlet that had lived for sixty years off lost people. Its name was Not Far, so he painted that on the fifth arm. He and the Sovereign got lost all the same, completely, until breakfast.`,
    `Lu Chen put up a signpost at Five Ways, and it nearly finished a hamlet that had lived for sixty years off lost people. Its name was Not Far, so he painted that on the fifth arm. He and the Sovereign went the other way, and met the bull.`,
    `Lu Chen put up a signpost at Five Ways, and it nearly finished a hamlet that had lived for sixty years off lost people. Its name was Not Far, so he painted that on the fifth arm. He and the Sovereign had the third bed from the stove.`,
  ],
  later: [
    {
      who: "luchen",
      talk: {
        id: "luchen_ul_wick",
        line: `Wick’s up to three hundred and nine, Big Brother! He had to turn somebody away! A lady had come from the coast on PURPOSE! He told her you can’t be guided if you’re not lost, and she said, “Then I’ll go back and start again!”`,
        replies: [
          { say: "Did she?", back: `She went round the pear tree three times with her eyes shut! And he counted her! He says it’s about the attitude! He’s going to be a great man, Big Brother, I want to be there!` },
          { say: "What did she want?", back: `Soup! Her brother had told her about it. He’s that tinker! *He goes quite still, with his hands full.* I told HIM. So it’s gone all the way down to the sea and come back again. I only said it to be polite.` },
        ],
      },
    },
    {
      who: "hanfeng",
      talk: {
        id: "hanfeng_ul_inn",
        line: `Pup took me down to that inn of his. Stood me in the door. “Say you’re lost, Senior.” I said I’m forty-five years old, I know damn well where I am. He looked at me. So I said it. Heh.`,
        replies: [
          { say: "And what did you get?", back: `Soup. Bed by the stove. Slept till eight, kid. EIGHT. Haven’t done that since my mother’s. Old girl had darned my socks. *He wiggles a boot.* Didn’t even know I’d taken ’em off.` },
          { say: "I hear that you winked.", back: `Had dust in it. *Scratches his jaw.* Kid’s got a bedpost down there with his height on it. Showed me three times. There’s room on the other side, he says. I’m not doing it. ...Bit under the lintel, I came to.` },
        ],
      },
    },
    {
      who: "luchen",
      talk: {
        id: "luchen_ul_book",
        line: `I’ve started a new page in the notebook, Big Brother! It’s for things that Master DIDN’T say! Mother Geng’s got fourteen springs of them! “He never told you he couldn’t cook, dear?” He SAID it was the desert’s fault!`,
        replies: [
          { say: "What’s the best one?", back: `He used to tell her about me! Before I came down in the morning! She won’t say what! She says I’m to come back every spring and get them one at a time! *He’s shining.* She’s got seven! She’s RATIONING them!` },
          { say: "Does it change the others?", back: `*He thinks about it properly.* They used to be all orders! “Never trust a sign.” And I’d stand up straight. But now I can hear him say it, and I think he’s just had his lunch. *A very small grin.* I think he was being FUNNY, Big Brother.` },
        ],
      },
    },
  ],
};
