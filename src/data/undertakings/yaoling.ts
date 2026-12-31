// Yao Ling's undertaking: a bridge grown of living willow roots, for the goatherd girl who gave her a pair of sandals. Kept
// from her own files: the sandals she planted and watered for a month, the one grudge against goats (“It was WHAT?”), counting
// in leaves, the garden with a plant for everyone she has lost, the man who tried to buy her for a pill, Gu Wen and shoes.
import type { Undertaking } from "./types";

const BECK = { art: "spots/azure_spring", name: "The Cold Beck" };
const COTE = { art: "zones/bamboo_hollows", name: "Stony Cote" };

export const UNDERTAKING_YAOLING: Undertaking = {
  id: "yaoling",
  title: "Only Thirty Years",
  hook: "She owes somebody for a pair of shoes, and she’s eighty years late",
  place: BECK,
  nick: { by: "1o", say: ["Grumbler", "Sir", "Himself"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "What Did She Wear",
      open: {
        pages: [
          `“Don’t tell Gu Wen,” says Yao Ling, for the fourth time since the gate. She’s walking ahead of you up the bank of a stream, barefoot, with a spade over her shoulder and burrs in her long green hair, and she won’t say why you’re here until you are here.\n\nHere is a beck in the hills below the Sanctuary, nine paces wide, loud and in a hurry. There’s a steep pasture on the far side. A row of stepping stones goes over to it, with the water running across their tops. On the near bank leans one enormous willow.\n\n“So,” she says. “You remember about my shoes.”`,
          `Everybody remembers. On her first day with feet a goatherd girl gave her a pair of straw sandals, and Yao Ling, who didn’t know what they were for, planted them. She watered them every morning for a month, and then she gave up.\n\n“It’s a funny story,” she says. “I’ve been telling it for eighty years! I told it to a little boy at the market last week, and he didn’t laugh. He said, ‘What did SHE wear?’ And I said, who? And he said, the girl.”\n\nA leaf comes out of her hair and goes off down the water. “I never thought of it, Sunlight. Eighty years. I can tell you what the moss was thinking.”`,
          `So she went round the hill villages, knocking at doors, which she never does. The girl’s still alive. She’s got a chimney. “I was going to go in and say sorry. But there was a goat on the wall, and it looked at me.”\n\nShe has had a better idea. That girl took her goats over these stones twice a day with ice on them; and a willow’s roots will go anywhere, if you show them. “I’ll grow her a bridge! A live one, right across! I only need him to say yes.” She peers up into the branches and drops her voice. “He won’t speak to me. They ALL speak to me. He’s in a mood, and I don’t know what I’ve done.”`,
        ],
        ask: "“You try,” she whispers. “What’ll we call him, if he won’t even say?”",
        answers: [
          { label: "“Grumbler. He’s earned it.”", tone: "neutral", reply: `“Grumbler,” she tells the bark, very politely, “this is Sunlight. He’s named you.”\n\nYou both wait. High up, one long yellow leaf lets go. It comes down through all that air with nothing to hurry it, and settles on your head.\n\n“Ooh,” says Yao Ling. “He’s never even done that for ME. That was rude! That’s a start!” She has the spade in the bank before he can take it back.` },
          { label: "“Sir. Let’s ask him nicely.”", tone: "righteous", reply: `You bow to the tree. Yao Ling’s thrilled, she’d never thought of that, and she bows as well, so low that her hair goes in the beck. “Sir,” she says from down there, “we’d like to borrow your feet.”\n\nA beetle comes round the trunk to see who’s asking. Otherwise, nothing. “He heard,” she decides, wringing herself out over your boots. “He’s gone stiff. Shen Lian goes like that when I’ve been right.”` },
          { label: "“Himself. He clearly thinks so.”", tone: "demon", reply: `“You can’t say that to a WILLOW!” She has both hands over her mouth. You fold your arms and go on looking at him.\n\nNot a breath of wind; and all down one side of the tree, and nowhere else, the leaves turn over and show you their backs.\n\n“He’s furious!” says Yao Ling, enchanted. “Oh, he’s been lying there listening the entire time. A whole week he’s let me think he was asleep!”` },
        ],
      },
      needs: [
        { kind: "resource", key: "flame_lily", effort: 2, use: "to keep his toes warm in there" },
        { kind: "resource", key: "bamboo_core", effort: 1, use: "hollow pipes to lead the roots" },
        { kind: "dish", key: "dewflower_cakes", qty: 4, use: "for saying sorry with" },
      ],
      beside: { skill: "foraging", minutes: 15 },
      asides: [
        {
          id: "yaoling_u1a",
          line: `You can’t pull a root, you know. You show it somewhere nice, and then you go off and be busy until it’s had a think. That’s how Shen Lian brought me up. I’ve only this minute noticed.`,
          replies: [
            { say: "And where did you go?", back: `Over your wall! Head first. Oh. *She turns that round and has a look at the back of it.* She can’t have shown me your wall. Can she? She did leave the ladder out.` },
            { say: "Does he like the lilies?", back: `He’s had two, and he hasn’t said thank you. I’m just going to go on being lovely to him. It’s a dreadful thing to do to somebody, Sunlight. They can’t bear it.` },
          ],
        },
        {
          id: "yaoling_u1b",
          line: `What’s a goat FOR, do you suppose? I’ve thought and thought. Bees are for flowers, and worms are for everybody. But she sat up there with them all day in the cold, so there must be a good part.`,
          replies: [
            { say: "Milk.", back: `Milk. *She considers it, unwillingly.* All right. That’s one. But when you think what they make it out of, Sunlight, it’s mostly people I know.` },
            { say: "They’re funny.", back: `The gentian didn’t think so. *A pause.* One did go up a chimney, in that village. And looked out of the top. I wasn’t laughing. I’d got pollen.` },
            { say: "They’re company.", back: `...Oh. *The basket stops.* I never thought of her being lonely. I thought, what a lot of sky she’s got. I’d only had a face for one day, you see. I didn’t know what they looked like when they were sad.` },
          ],
        },
      ],
      make: {
        kind: "garden",
        title: "Showing the roots",
        start: `Now! He puts one toe in the pipe, and we tuck it up warm, and tell him it’s lovely on the other side. You do that one. Be encouraging!`,
        mid: [`That’s it. Don’t stare. He goes shy.`, `Mind the crayfish. She lives there, and she’s expecting.`, `Say something nice about the far bank. Say it’s got a view.`, `Cold? I’m not cold. Your lips have gone a lovely blue, Sunlight.`],
        splendid: `Twelve toes in twelve pipes, and he’s PUSHING! I can feel him! Oh, he’s only cross on top. Underneath he’s all for it.`,
        fair: `Ten are in. Two have gone off to look at a rock. That’s all right, it’s a good rock. I’d have gone.`,
        poor: `They’re mostly going up. Up’s the wrong way. So at the moment it’s a bridge for somebody very tall. He’ll think it over.`,
      },
      close: {
        pages: [
          `You’re both in the beck to the thighs when somebody says, “What are you doing to my tree?”\n\nThere’s an old woman on the other side. She’s about as big as a coat. She has a stick, eleven goats, and a face that has been left out on a hill for eighty-eight winters and come to an arrangement with it. The goats line up along the edge to look at Yao Ling’s hair.\n\nYao Ling had a speech. She practised it on you the whole way up. “You had red string on your plait,” she says.`,
          `The old woman comes down on to the first stone. The water goes over her boot, and she doesn’t notice. She’s looking at the lotuses, and the leaves, and the two bare feet shining away down there among the pebbles.\n\n“I gave you my sandals,” she says.\n\n“You did! Thank you! They were LOVELY. I planted them.”\n\nThe beck goes on by itself for a bit.\n\n“You did WHAT?” says the old woman.`,
          `In Stony Cote they call her Fib. They’ve called her that since she was eight, and walked home barefoot across the ice, and told her mother that she’d given her shoes to a lady who came out of the cliff with leaves on. She got one hiding for the shoes and another for the lady. That winter she lost two toes.\n\n“And I’d think, well, SHE’S dry,” says Fib. “Wherever she’s got to. She’s walking about warm, that green girl, in my good sandals.” The stick is shaking. “Planted them! What did you think would come UP?”\n\n“More sandals,” says Yao Ling, in a very small voice.`,
        ],
        ask: "The old woman looks round for anyone present without leaves, and finds you. “Is she always like this?”",
        answers: [
          { label: "“Always. It’s no use being cross.”", tone: "neutral", reply: `“I’ve been cross since I was eight,” says Fib. “I’m not stopping now I’ve found out who with.” And she sits down on the bank to do it properly.\n\nBut when you wade over with the basket she takes a cake, and so do the goats. After the third she wants to know what all the pipes are for. After the fifth she says they’re crooked.` },
          { label: "“She’s come to pay you back.”", tone: "righteous", reply: `“I don’t want paying.” Then, because she’s a hill woman and it’s stronger than she is: “What with?”\n\nYao Ling lifts both arms streaming out of the beck, with a root in each fist. “A BRIDGE!”\n\nFib looks at the pipes, and at nine paces of water that she’s been getting across since before anybody else here had teeth. “I’ve got stones,” she says. She’s back the next morning, though. She’s brought a stool.` },
          { label: "“You should see her with money.”", tone: "demon", reply: `“I was told that it GROWS!” says Yao Ling.\n\n“She never,” says Fib. “In rows,” you say. And a noise comes out of the old woman like a gate that nobody has used for years. Going by the goats, they’ve never heard it either. She has to hold on to one of them.\n\n“In ROWS,” she says, wiping her eyes with his ear. Then she remembers herself, and hits the water with her stick. “Two toes!” she says. “TWO!”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "By the New Moon",
      open: {
        pages: [
          `Fib comes down every day. It’s for the grass, she says. She sits on her stool, and the eleven goats stand behind her, and each morning Yao Ling goes along the row and looks every one of them in the eye. Nobody has been eaten so far.\n\nThe roots are doing beautifully. The longest one’s come the length of your hand.\n\n“When’s it done, then?” says Fib. “This bridge.”\n\n“Oh, soon! {nick}’s ever so keen, he only won’t admit it. Thirty years!” She pops up beaming, with duckweed on her nose. “ONLY thirty! I’d thought it would be fifty!”`,
          `Fib looks at the water with a good deal of interest. Yao Ling’s still waiting for somebody to say how quick that is. Then you see her begin to count.\n\nShe does it on the leaves in her hair, as she always does. She gets as far as ten, and goes slower. At twelve she lets go of the leaf as if it were hot.\n\n“Well,” says Fib kindly, “I’ll not keep you.” She picks up her stool, and takes her goats home up the hill.`,
          `You find Yao Ling there after dark. She’s standing in the beck with both palms flat on the willow, and light is running down her arms and into the bark. Her hair has gone as dull as straw.\n\n“I’ve got such a lot, {name},” she says, without turning round. “Hundreds of years! I’m not even using them! If I push, he can be grown up by the new moon, and she can walk over. She can do it in SHOES.” You can hear her teeth going. She sits in snow for pleasure. You’ve never once seen her shiver.`,
        ],
        ask: "“Don’t say that I mustn’t,” says Yao Ling. “Help me, or go home.”",
        answers: [
          { label: "Put your hands by hers, and push", tone: "demon", reply: `It’s like leaning on a hill. {nick} takes what you give him, and what she gives him, and down in the pipes something creaks and starts to run. You keep it up until the moon’s over the pasture. By the end you’re holding her up with one arm.\n\n“It’s working,” she says, into your sleeve. “Is it working?” You’re no gardener. You tell her that it’s a very unusual colour.` },
          { label: "“I’ll help. After you’ve slept.”", tone: "righteous", reply: `“I don’t need...” says Yao Ling, and her knees fold up. You carry her out. She weighs what a basket of leaves would weigh. “One hour,” she tells your collar. “You’re to wake me. Promise!”\n\nYou don’t wake her. In the morning she’s furious for nearly four minutes, and then she eats six eggs, still frowning at you, and hands you the other end of the job.` },
          { label: "“What does he say about it?”", tone: "neutral", reply: `“He isn’t SPEAKING to me!” But she lays her ear on the bark. You can hear the beck, and her breath going in and out.\n\n“He says it hurts,” she says at last. It’s the first thing he has ever told her. She takes one hand away, and looks at it, and puts it back, a little to the left. “I’ll be gentle,” she says. “I’ll be quick AND gentle. Hold my belt.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_lotus", effort: 2, use: "so the hurrying doesn’t burn him" },
        { kind: "resource", key: "yak_wool", effort: 2, use: "a wrap, now she can feel the cold" },
        { kind: "dish", key: "millet_congee", qty: 4, use: "for somebody who forgets to eat" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "yaoling_u2a",
          line: `Did you see? She LET me! I said please might I have what’s come off on the thorn bush, and she leaned on me. Do you know what a yak is, Sunlight? It’s a goat that’s been nicely brought up.`,
          replies: [
            { say: "You’re coming round to goats.", back: `I’m NOT. I’m coming round to yaks. *She has wool up to the eyes.* The littlest one of Fib’s ate my sash yesterday. I only said, “Was it nice?” I thought that was very cutting.` },
            { say: "Put the wrap on. Now.", back: `In a minute. *A look.* Oh, all right. *She vanishes into it, and only the lotuses stick out.* It’s so heavy! Is this what it’s like, being all of you? You go about under this the whole time?` },
          ],
        },
        {
          id: "yaoling_u2b",
          line: `How do they do it? Fib told me about her chest, and that the winters get in there now. And then, in the very same breath, she told me where she’s having the beans next year. Next YEAR, Sunlight! As if it was round the corner.`,
          replies: [
            { say: "Somebody’s got to have beans.", back: `That’s what SHE said! *She picks at the wool.* I’ve got three hundred years behind me, and I don’t think I’ve ever wanted anything as much as that old woman wants those beans.` },
            { say: "Have you asked her?", back: `I asked if she was frightened. She said, “Of what, the beans?” And then she let me carry the stool. Nobody carries the stool.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Thirty years by Thursday",
        start: `Hands here. You breathe when he breathes. It’s a very slow one, so don’t be frightened in the middle. Then we lean on him until he’s grown up.`,
        mid: [`In. That was a spring. Did you feel it go by?`, `He’s missed a winter! It’s all right. Nobody will notice.`, `That’s only my nose. It does that. Keep breathing.`, `Another one! That’s six! Goodbye, six!`],
        splendid: `It’s over! It’s gone the whole way over, with leaves on! Look how it shines. ...Is it meant to be so shiny? Never mind. It’s ACROSS!`,
        fair: `It’s touching the other side! It’s gone a bit see-through in the middle. But so do I, when I’m tired. It’s across!`,
        poor: `Only one’s gone over, and the rest are hanging on to it with their eyes shut. That’s still a bridge! Somebody thin could use it.`,
      },
      close: {
        pages: [
          `In the morning there’s a bridge. It’s pale green, and glossy, and all along it the leaves have come out, as if there were going to be a wedding. Fib comes down with her goats, and stops. You have never seen anybody like a present less, or try so hard to hide it.\n\nThe smallest goat doesn’t wait to be asked. He trots out to the middle. He stamps. He goes through it as far as his armpits.`,
          `It’s all water inside, like a stalk of celery. He hangs there and screams, with four legs running in the air above the beck. And Yao Ling, who has kept one grudge in three hundred years, is out on that rotten thing on her stomach before you’ve dropped the spade. She gets both arms round the goat. Then the bridge goes.\n\nYou fish them out by whatever comes to hand. She sits on the bank with him in her lap. He’s eating the lotuses out of her hair, and she’s letting him.`,
          `“I’m no good at quick,” says Yao Ling. “I thought that if I was only quick, for once...” She doesn’t finish it. The goat has got to the leaves.\n\n“I never wanted a bridge,” says Fib. “I’ve been over them stones sixty thousand times. I could do it dead.” She prods the grass. “You want to know what I’d like? It’s market day tomorrow. I’d like you to walk through Stony Cote with me, one end to the other, with your leaves on.”\n\nYao Ling goes white. The first night that she had feet, she ran down to where the people were, and a man tried to buy her for a pill.`,
        ],
        ask: "“Not if you don’t want to,” says Fib. “It’s only that they’ve all got me wrong.” Yao Ling looks at you.",
        answers: [
          { label: "“I’ll walk on your other side.”", tone: "righteous", reply: `“The whole way?” says Yao Ling. “If somebody asks how much I am?” Then he’ll have to ask it past you, you tell her. She works that out, looking at your shoulders, one and then the other. “Mm-hm,” she says. It’s a very small one.\n\n“And put something on that cut,” says Fib roughly. “You’re dripping sap on my goat.” She has undone her own scarf already, and she does the knot herself, much too tight.` },
          { label: "“Let them try to buy you.”", tone: "demon", reply: `“What would you do?” says Yao Ling. You tell her. It takes some time, and there’s a part with a well in it. By the end, the pink has come back into her face, and Fib’s looking at you with quite new respect.\n\n“Could he do that to the baker?” says Fib. “Not for this. Only in general.” “No!” says Yao Ling, shocked. Then she begins to laugh, hiccuping, with her face in the goat.` },
          { label: "“Take the goat. They’ll look at him.”", tone: "neutral", reply: `She looks down. He looks up. There’s a petal on his chin. “What’s he called?” she says. “Dinner,” says Fib.\n\n“He is NOT!” All her wet leaves stand straight up. She’s on her feet, with him clutched to her chest, kicking. “You’re to have a proper name, and you’re to walk next to me, and nobody’s going to buy EITHER of us!” She hears what she’s said. “Oh,” says Yao Ling.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "What Came Up",
      open: {
        place: COTE,
        pages: [
          { by: "2c", say: [
            `So on market day you go up the one street of Stony Cote four abreast: Fib with her stick, Yao Ling with every leaf combed, you, and the smallest goat, who as of this morning is called Lovely, and has come for the lotuses. She has hold of your sleeve. By the pump you’ve no feeling left in that arm.`,
            `So on market day you go up the one street of Stony Cote: Fib with her stick, Yao Ling with every leaf combed, the smallest goat, who as of this morning is called Lovely, and you, a step behind, looking as much like a well as you can. A man with a tray of buns takes one look at you and goes indoors.`,
            `So on market day you go up the one street of Stony Cote: Fib with her stick, you, and Yao Ling with every leaf combed, holding on to the smallest goat by a piece of red string. He’s called Lovely now. He’s wearing her other sash. It’s true, they do look at him first.`,
          ] },
          `Then they look at her. It goes quiet from the bottom of the street to the top. A woman with a cabbage takes in the green hair, and the flowers, and the bare feet on the frosty stones, and turns very slowly round to Fib. On the bench by the pump an old man takes the pipe out of his mouth.\n\n“She said there were leaves,” he says. “When we were little. I put her in the trough for it.”\n\n“This is her,” says Fib. Her voice cracks straight up the middle. “This is the lady! I gave her my SHOES!”`,
          `Nobody tries to buy anything. The old man gets up, which takes a while, and he makes Fib a bow. A very small girl called Dou squats down to feel Yao Ling’s toes. “What did you do with them?” she says. “The shoes?”\n\nYou see Yao Ling look at Fib, who has waited eighty years for these people to believe her. It would be so easy to say that they’d been warm. “I planted them,” she says bravely. And the whole street howls, and Fib’s the loudest of anyone, holding on to the pump.`,
          `She’s still wiping her eyes when you get back to the beck. She looks at the empty pipes. “Go on, then,” says Fib. “Show me how you tie them. If it takes thirty years, somebody had better start.”`,
        ],
        ask: "“I’ll not see it, mind,” she says, as you’d say that it looked like rain. Yao Ling can’t answer her. The old woman turns to you.",
        answers: [
          { label: "“Then you’d better tie the first knot.”", tone: "righteous", reply: `“I had,” says Fib, and spits on her hands. It’s a dreadful knot. It’s a goat knot; you could hang a pig by it. Yao Ling reaches out to loosen it a little, for the root’s sake. Then she puts her hand back in her lap.\n\n“That’s perfect,” she says. “He says so. {nick} says so.” “He never,” says Fib, very pleased.` },
          { label: "“Bring Dou. She’ll see it.”", tone: "neutral", reply: `Dou turns out to be behind the goat, where she’s been the entire time. Fib does the reckoning on her fingers. “She’ll be thirty-five,” she says, and looks at the child as if somebody had shown her a new kind of cow.\n\n“That’s OLD,” says Dou. “It isn’t,” says all three of you. She’s let have a go. She does it right first time, with her tongue out.` },
          { label: "“You’re stubborn enough to be wrong.”", tone: "demon", reply: `“A hundred and eighteen!” says Fib. She gives it some thought. “I’d have to have them new teeth,” she says.\n\n“You could!” says Yao Ling. “You COULD, there was a man under my cliff who...” “Child,” says Fib. She pats the wet green head twice, hard, the way she’d pat something with horns. “Pass us that bit of vine.” And Yao Ling passes it.` },
        ],
      },
      needs: [
        { kind: "resource", key: "bloodvine", effort: 3, use: "to tie with, till roots can hold" },
        { kind: "resource", key: "ember_thistle", effort: 1, use: "to mend what the hurrying did" },
        { kind: "resource", key: "purple_bamboo", effort: 2, use: "canes to stand on meanwhile" },
      ],
      beside: { skill: "logging", minutes: 25 },
      asides: [
        {
          id: "yaoling_u3a",
          line: `You know my garden, where I put one in for everybody who’s gone? I know where Fib’s going to be. By the south wall. I’ve known since Tuesday, and I’ve been walking round the other way.`,
          replies: [
            { say: "What will she be?", back: `Something that goats can’t eat. *She wipes her nose on her wrist, and thinks again.* No. Something they CAN. She’d like it so much better.` },
            { say: "She’s alive today.", back: `She is! She shouted at me from the top of the hill! She said I’d got my knots like a townswoman’s! *A long, wobbly breath, and then all the leaves come up together.* What are we standing here for?` },
          ],
        },
        {
          id: "yaoling_u3b",
          line: `I told Dou that this would take thirty years, and do you know what she said? “Can I bring my friend?” That’s all. She thinks it’s a thing to go to. Like a fair.`,
          replies: [
            { say: "She’s not wrong.", back: `No! And I’ve been coming to things for three hundred years and always looking at the end of them. *She swings at the cane, and misses, and laughs.* What a waste of buns.` },
            { say: "Will you teach her?", back: `She’s teaching me. She can do it with one hand and hold a biscuit in the other. When she’s thirty-five she’ll be unbearable.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "A hundred knots",
        start: `Canes first, so there’s something to stand on, and then his roots along the inside. Not tight, Sunlight! You’re only holding his hand.`,
        mid: [`Fib, that’s my hair. That’s my hair, Fib.`, `One for next spring. One for the spring after that.`, `Lovely! Put that down! We need it! ...He’s swallowed it.`, `You’re humming. No, don’t stop. The roots are leaning over.`],
        splendid: `A hundred, and he hasn’t dropped one! They’re as thin as bootlaces. They don’t know what they are yet. Oh, Sunlight, I do.`,
        fair: `Ninety-one, and nine that Lovely had. I’ll do nine more tomorrow. We’re not in a hurry! I like saying that. We’re not in a hurry!`,
        poor: `They’ve come undone at that end. That’s only this week, though. There are such a lot of weeks. Somebody will be along to do it again.`,
      },
      close: {
        pages: [
          `Evening, and only the two of you left. There’s a bridge of canes over the beck, roped with red vine; and along the inside of it run the roots, no thicker than string, tied up in rows. You can tell the knots apart. The neat ones are Dou’s. The ones you could hang a pig by are Fib’s.\n\nYao Ling’s lying on her front, tucking the bank in round {nick}’s feet, with one arm down the hole to the shoulder. She stops.\n\n“There’s straw in here,” she says.`,
          `It’s only a scrap of black plait, and it goes to nothing as soon as the air gets at it. But it has a twist of withy through the heel, to make it last. They still do them so in Stony Cote: a bit of green willow, cut the same morning.\n\nShe lays her forehead on the trunk. This time you feel it as well, up through the ground, like somebody big getting out of a chair.\n\n“He says that a girl used to come,” says Yao Ling. “Every day, with water. He’d only just woken up. He was trying as hard as he COULD.” She’s crying, and wherever it lands there’s clover. “She went away the day before he got his first leaf.”`,
          `“More sandals,” somebody says. Fib never went home. She’s standing at the far end in her good boots, and she’s been listening. She looks up, and up, into eighty years of tree. Then she walks straight out on to the canes. They sag, and they hold. In the middle she gives a little jump.\n\n“It’s the sticks that’s got me,” she says severely. “It isn’t him.”\n\n“No,” says Yao Ling, with both arms round the willow. “But he’s watching how it’s done.”`,
          `When the stick has gone tapping away up the pasture, you go and sit out there in the middle, over the noise of the water. She’s put her cold feet in your lap. Every so often a leaf comes down, and she says good evening to it.`,
        ],
        ask: "“Will you come and look at it with me?” says Yao Ling. “Not at the end. I mean in all the bits.”",
        answers: [
          { label: "“Every autumn. I’ll bring the cakes.”", tone: "righteous", reply: `“Every autumn,” she says. She takes hold of a leaf to count it, from habit, and looks at it, and lets it go without counting. It’s got a long way to float.\n\n“With ginger in them?” she says. With ginger in them. She puts her head down on your shoulder, lotuses and all. By and by there’s a rustle overhead, and the whole of {nick} leans over a hand’s breadth, and keeps off the wind.` },
          { label: "“I’ll come tomorrow. We’ll start there.”", tone: "neutral", reply: `“Tomorrow!” says Yao Ling, as if you’d offered her the moon and a spoon. “What’ll be different?” Nothing at all, you tell her. “Nothing at all,” she says, delighted. “We’ll have to look ever so closely.”\n\nShe’s asleep before the stars are properly out, holding your thumb. Something brushes your hair. {nick} has let down one long branch between the two of you and the wind.` },
          { label: "“I’ll be first over it. On the goat.”", tone: "demon", reply: `“You WON’T! I’m going first, and then Dou, and then Lovely, and you’re to be fourth, and you’ll have to pay!” Pay what? She thinks. “Shoes,” says Yao Ling.\n\nShe laughs so much that the canes swing. A yellow leaf lands on your head, and then another, and then about a hundred, all at once and only on you. “He likes you,” she says, picking them out one at a time. She takes until dark over it.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Bridge That Is Learning",
    glyph: "橋",
    look: [
      `Two rows of purple canes over nine paces of cold water, roped with vine; and inside them, no thicker than string this year, the living roots of a willow.`,
      { by: "1o", say: [`His name’s cut on the post: GRUMBLER, HIS BRIDGE, and somebody has given the G a pair of horns.`, `On the post Dou has cut, very straight: PLEASE WIPE YOUR FEET. SIR IS WORKING.`, `There’s a notice on the post, in Dou’s best hand: HIMSELF DOES NOT CARE FOR JUMPING.`] },
      `The canes will be rotten in nine years, and will have to be cut again, twice. After that nobody will need them.`,
      `On the near post hangs a pair of straw sandals with green willow in the heels, for anyone who comes without.`,
    ],
    lifts: ["farming"],
    art: "16:9. A cold clear beck tumbling through green hill pasture at evening. From an enormous old leaning willow on the near bank, dozens of thin living roots are led across the water through a light scaffold of purple bamboo canes roped with dark red vine: a half-grown living root bridge. Small yellow willow leaves falling, a pair of new straw sandals hanging on the near post, a tiny old woman with eleven goats far off on the slope. Warm low sun, gold-green, tender.",
  },
  ends: [
    `Yao Ling grew a bridge for the girl who once gave her a pair of sandals, and it will be finished in thirty years. The Sovereign goes up with ginger cakes every autumn, and reports that it is coming along.`,
    `A willow in the hills above Stony Cote was found to have been a sandal. It is now becoming a bridge, at its own pace, and the Sovereign and Yao Ling have been seen up there, looking very closely at nothing at all.`,
    `The living bridge at Stony Cote will bear its first traveller in thirty years’ time. The order has been settled: a herb spirit, a child named Dou, a goat, and in fourth place, on payment of one pair of shoes, the Sovereign.`,
  ],
  later: [
    {
      who: "yaoling",
      talk: {
        id: "yaoling_ul_finger",
        line: `I measured {nick}’s longest root this morning, and it’s grown by a whole fingernail! Fib said, “Whose fingernail?” So we did it with hers as well. Hers is thicker. It’s a very exact business, Sunlight, bridges.`,
        replies: [
          { say: "How’s her chest?", back: `She’s got it wrapped in yak. She coughs, and then she looks round at us all as if one of us had done it. *She’s smiling, and she’s picked up a leaf, and she hasn’t counted it.* The beans are up.` },
          { say: "Is he speaking to you now?", back: `He never STOPS! Eighty years he’d been saving it! He’s told me about every duck. I said sorry for going away, and he said, “Mm, well.” That’s the longest cuddle I’ve ever had from anybody that size.` },
        ],
      },
    },
    {
      who: "guwen",
      talk: {
        id: "guwen_ul_shoes",
        line: `Hm. The herb spirit walked into my clinic yesterday and asked me for shoes. I had to sit down, Brother. I’ve prescribed them for years. I got out four pairs. I may have run.`,
        replies: [
          { say: "They weren’t for her, were they?", back: `“They’re for the post,” she said. *He turns his cup round.* For whoever turns up at some bridge without any. She took all four, and patted my cheek. I’ve never lost an argument so completely and minded so little.` },
          { say: "What size did she take?", back: `One of each. “You never know who’s coming.” Hm. That’s the soundest reasoning I’ve had out of her. I’ve written it down, under my own name.` },
        ],
      },
    },
    {
      who: "yaoling",
      talk: {
        id: "yaoling_ul_goat",
        line: `I’ve something dreadful to tell you. I was cross with Lovely yesterday, because he’d eaten a whole bed of my mint, and I bent down and looked him in the eye. And I said, “Was it nice?” And, Sunlight, I wanted to KNOW.`,
        replies: [
          { say: "And was it?", back: `He burped. It was very informative! *She drops her voice.* I went and told the gentians. I said, I haven’t forgotten her, I’ve only met somebody. They were quite good about it.` },
          { say: "You’ve gone over to the goats.", back: `ONE goat! One! *All her leaves are up.* If he brings his cousins I shall be just as I was before. He’s got ten. ...They’ve all got such silly eyebrows.` },
        ],
      },
    },
  ],
};
