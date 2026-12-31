import type { Undertaking } from "./types";

// Hua Qian's undertaking: a box for letters, on a roof. All her life the post brought her a name and a price; she would like,
// once, to be sent something else. The post comes. It is all roosters, and one old man who has written down his own name.
const ROOF = { art: "halls/shadow_hall_3", name: "The Roof of the Shadow Hall" };
const REED_LANE = { art: "cities/willow_ferry", name: "Reed Lane, Willow Ferry" };
const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };

export const UNDERTAKING_HUAQIAN: Undertaking = {
  id: "huaqian",
  title: "Something for the Roof",
  hook: "She says it’s a box for birds, and the hole is a slot",
  place: ROOF,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "A Box for Birds",
      open: {
        pages: [
          `She’s asked you to come up by the ladder. That’s how you know something is wrong; Hua Qian doesn’t hold with ladders. She is astride the ridge of the Shadow Hall roof with a saw, a mouthful of pegs, and half a wooden box, and when your head comes over the gutter she puts her sleeve across it.\n\n“Birds,” she says round the pegs.\n\nYou look at the box. It has a lid and a little sloping roof of its own. In the front, where a bird would go in, there is a slot, a hand wide and as high as your thumb.\n\n“Flat birds,” says Hua Qian. Then she takes out the pegs, one at a time, and lines them up on the tile. “It’s for letters.”`,
          `The post comes up the mountain twice a month on the back of a man called Old Fu, who has a bad spine and a carrying voice. He stands inside the gate and shouts names, and people run. You’ve seen it from a window. She’s seen it from much nearer. She can tell you who gets what: Su Tang, a parcel; Miao, a page from her gran, always about a pig. The fat cat had one once. Chen Hua wrote it.\n\n“Had plenty myself,” she says. “Two hundred. More. Slip of paper under a door. Name. Price. You read it and you eat it.” She blows sawdust out of the slot. “Never kept one. Never had one you’d keep.”`,
          `So she went and asked Old Fu, in the open, how you go about it. He said it was no trouble, miss, where should he put them? She said the roof. He said no.\n\n“You need a place,” says Hua Qian. “To be sent things. Didn’t know that. Everyone else has got one.” She is looking at the half-made box the way she’d look at a rope somebody else had tied. “One would do. One that’s not a name and a price. I’d stop after one.” Down in the yard someone laughs, and she waits until they’ve gone in. “Finish it with me. Only, look at it. Everything I make looks like it’s going to go off.”`,
        ],
        ask: "She turns the box round for you to see. It does, a little.",
        answers: [
          { label: "“Is there a spring in it?”", tone: "neutral", reply: `There’s a silence.\n\n“Small one,” says Hua Qian.\n\nIt’s out in a moment, a wicked little curl of steel that would have had the end off Old Fu’s finger. She weighs it in her palm. “Habit,” she says, and then, since it’s a good spring and she was brought up not to waste them, she bends it straight and holds it against the lid. “Could lift a flag. When something’s in. You’d see from the yard.”\n\nShe is nearly smiling. “There. It does go off.”` },
          { label: "“Paint it red. Let it be seen.”", tone: "demon", reply: `“Red,” she says. “You’d see it from the road.”\n\n“Yes.”\n\nTwenty-two years of black cloth and dark lanterns look out of her face at the idea. She climbs down, and is gone long enough for you to find the buns she keeps in the gutter, and eat one. When she’s back she has a pot of the paint they use for the festival drums. Her thumb is red already. So’s her ear.\n\n“If I’m shot,” says Hua Qian, “it’s your fault.” She does two coats.` },
          { label: "“Put your name on it.”", tone: "righteous", reply: `She’s quite still. Names are what goes on the paper. A name on a thing means someone can find it.\n\n“What, all of it?” says Hua Qian.\n\nShe does it with the point of a knife, lying on her stomach on the tiles, and it takes her the best part of an hour because she keeps rubbing out the second character with her thumb and starting it smaller. In the end it’s the size of a beetle. You have to put your nose to the wood. But it’s there: Hua Qian, and an arrow.` },
        ],
      },
      needs: [
        { kind: "resource", key: "camphor_wood", effort: 1, use: "boards that moths won’t read" },
        { kind: "resource", key: "roc_feather", effort: 2, use: "a flag, for when there’s post" },
        { kind: "dish", key: "ginseng_broth", qty: 3, use: "Old Fu’s back, before the stairs" },
      ],
      beside: { skill: "hunting", minutes: 15 },
      asides: [
        {
          id: "huaqian_u1a",
          line: `Read up on it. Letters. You have to write some to get some. So I did one. To Miao’s gran. About the pig. Took me four nights.`,
          replies: [
            { say: "What did you say about the pig?", back: `‘Heard about the pig.’ *She counts on her fingers.* Then I’d run out. Put my name. Took my name off again. It’s a good short letter.` },
            { say: "How do you begin one?", back: `That’s the thing. ‘Dear.’ To a woman I’ve never met. I’ve killed men I knew better than that. Put ‘Dear’. Felt very forward.` },
            { say: "Has she answered?", back: `Fourteenth, at the soonest. I’ve worked it out. Fu’s knees, the ferry, the mud at Two Bridges. *A pause.* I may have moved some of the mud.` },
          ],
        },
        {
          id: "huaqian_u1b",
          line: `Get down. Big one, on the crag. She drops the long feathers when she’s cross. We only have to annoy her. You’re good at that. Go and stand in the open.`,
          replies: [
            { say: "You want me for bait?", back: `Want you for company. Bait’s extra. *She has already put herself between you and the crag.* Wave your arms. More. You look like an abbot.` },
            { say: "Why not just shoot her?", back: `She’s got two eggs. *She says it as if it were a matter of poor equipment.* It’s for letters. Doesn’t need to start like that.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Hanging the box",
        start: `Ridge is dry. Wind’s from the east. You hold it level. I’ll do the pegs. Don’t look down. Nobody’s down there.`,
        mid: [`Left. Your other left.`, `That’s a peg. That’s my thumb. Learn which.`, `Never put anything up before. Only got in through them.`, `Hold still. A pigeon’s looking. Look like a chimney.`],
        splendid: `Doesn’t shake. Doesn’t tick. A gale could post something in that. *She opens the lid and shuts it. Five times.* Works every time.`,
        fair: `Bit crooked. From here it looks right, if you lean. I’ll tell Fu to lean.`,
        poor: `It’s up. Don’t touch it. Don’t breathe near it. Put that peg back. It’s holding up the others.`,
      },
      close: {
        pages: [
          `Old Fu comes on the fourth. He has three bowls of broth in him and he does the whole roof, wheezing, and puts nothing in the box, because there isn’t anything. He comes on the fourteenth and there isn’t anything. In between, Hua Qian goes by to see that the hinges aren’t squeaking. You’ve counted eleven inspections in one day. The cats have begun going up there to find out what it is that everyone’s looking at.\n\nThen one morning there’s a tap at your shutter, and she is hanging outside it by one hand. The flag’s up, she says. She hasn’t looked. She’d like you there.`,
          `There are nineteen. She takes them out and lays them along the ridge with a tile on each, because of the wind, and opens the first with a thumbnail, very neatly, the way you’d peel an egg.\n\nShe reads it. She opens the next.\n\nSomebody has been talking in a teahouse. It’s all over three counties by now, how the Blood Lotus has given up doors and put out a box. A miller wants a word with his neighbour’s rooster. A lady in Cinnabar Valley writes, on scented paper, about another lady’s dahlias. Seven of them are cousins, all from one family, each paying for the next. Name. Price. Name. Price. Her face does nothing. She squares the edges.`,
          `The last is a seed packet, turned inside out. When she tips it, coppers roll into her lap. You count them: eleven, one of them bent.\n\n“‘Tan,’” she reads. “‘Reed Lane, Willow Ferry. Green door. Any evening, I don’t go out. I am a poor sleeper so please don’t mind waking me. The second step is loose.’” She turns the packet over, looking for the other half, and there isn’t one. She sets her finger under the name at the top, then under the name at the bottom. It’s the same hand. It is the same name.\n\nThe flag creaks up and down. “He’s put himself,” says Hua Qian.`,
        ],
        ask: "She’s holding the bent copper. “It’s paid,” she says. “A paid job, you have to go. What do I do about a paid job?”",
        answers: [
          { label: "“Go. Knock on the door.”", tone: "neutral", reply: `“Knock,” she says. She does knock on doors these days. It’s been a great effort. But never on one where they were expecting her.\n\nShe folds the seed packet along its own creases and puts it where the knife goes, and moves the knife. “Daylight, then,” says Hua Qian. “Can’t be a person’s first sight of me, the dark.” Halfway down the ladder she stops. “Second step,” she says. “He put that in so I wouldn’t trip.”` },
          { label: "“Take him his coppers back.”", tone: "righteous", reply: `“Then he’ll post them to someone who keeps them.” She knows which someone. She could tell you his street. All the same she counts the coppers into a twist of cloth, one by one, and rubs the bent one with her thumb as if she could get it flat.\n\n“Eleven,” she says. “Do you know what I cost? I bought a town once. By accident.” She ties the knot. “He’ll have looked down the back of things for these.”` },
          { label: "“Tell him you’re busy. For years.”", tone: "demon", reply: `She looks up.\n\n“Booked,” says Hua Qian.\n\n“Till when?”\n\nIt’s coming to her slowly, from a long way down, like a bucket up a well. “There’s a list,” she says. “He’d have to go on the list. Can’t jump it. Wouldn’t be fair on the rooster.” She gets out a stub of charcoal, and on the back of the scented letter about the dahlias she writes a 1, and next to it the word Rooster, with great care. “You’re a bad man,” she says. “Come on.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Garlic",
      open: {
        place: REED_LANE,
        pages: [
          { by: "1c", say: [
            `“Knocked,” she tells you. “In daylight. He opened it. He’d a tea towel on his shoulder. He said, ‘You’re early, miss, I’ve not done the dishes.’”\n\nShe has walked you to the end of Reed Lane, where the houses run out into willows and mud, and now that you can see the green door she’s slowed down.`,
            `“Gave him the coppers,” she tells you. “Put them on the table. He pushed them over to me. I pushed them over to him. There’s a groove. In the end he said, ‘Miss, a bargain’s a bargain,’ and gave me a biscuit.”\n\nShe has walked you to the end of Reed Lane, where the houses run out into willows and mud, and now that you can see the green door she’s slowed down.`,
            `“Told him there’s a list,” she says. “He asked who was in front. I said a rooster. He thought about it. He said, ‘Well, that’s only right, if it was there first.’”\n\nShe has walked you to the end of Reed Lane, where the houses run out into willows and mud, and now that you can see the green door she’s slowed down.`,
          ] },
          `He is seventy-nine. He mended nets until his fingers wouldn’t. In the spring he buried a wife called Ah Lu, who’d talked from the minute she got up, and he hasn’t found out yet what to do with a room that lets you finish a sentence. He isn’t ill. He isn’t even very sad, he told her; it’s more that he’s been ready to go out for months, with his hat on, and nobody’s come. Every evening he lays two cups on the table. He’d thought, that first night, that she might as well use the other.\n\n“So I looked round,” says Hua Qian. “For a reason. And it dripped on me.”`,
          `The roof leaks. She was able to tell him, as a professional woman, that she’d never in twenty-two years done a man with a hole in his roof. It would be noticed. It would look as if she didn’t care.\n\n“He saw that,” she says. “So I did the roof. Then there was the step. Then the hens hadn’t a door. And he’s behind a rooster, on the list. I’ve been four times. He gets the biscuits in.” She’s stopped altogether, under the last willow. “I’ve run out. He’s got a very tidy house. Garlic’s next. You put it in when it’s cold and it doesn’t come up to eat till summer. That’s eight months. But he’ll see through garlic. I need one more. And it has to be true. I don’t lie on a job.”`,
        ],
        ask: "The green door has opened. A small man in a tea towel is waving to you both. “Quick,” says Hua Qian.",
        answers: [
          { label: "“He needs boots. Look at his feet.”", tone: "neutral", reply: `You both look. He’s come out on the step to wave, in straw sandals, with the mud coming up between his toes.\n\n“How far have you been lately, Uncle Tan?” you ask him, over the first cup. He considers. The hens, he says. It’s wet, past the hens.\n\n“Can’t have that,” says Hua Qian. She’s down on the floor in a moment with a bit of string, measuring his foot, and he lets her, holding on to her shoulder. “You’d never get up the... You’d leave prints,” she tells him severely. He sees that. He’d not like to leave prints.` },
          { label: "“Ask him about Ah Lu.”", tone: "righteous", reply: `“That isn’t a repair.”\n\nBut she puts the question, over the first cup, in the voice she’d use to ask where a man kept his guards. “What did she talk about?”\n\nTan sets the pot down. Everything, he says. What the ferryman’s wife had on. Whether fish mind. She’d had a theory about the moon. He gets as far as the theory, and stops, and says that he never did hear how it came out, since he’d been doing a net. “Well, think,” says Hua Qian. “I’ve got to have it complete.” It’s dark before he’s finished thinking.` },
          { label: "“Everybody owes somebody an apology.”", tone: "demon", reply: `“Do I?” says Tan, when it’s put to him, and then he goes pink to the ears.\n\nIt’s next door. It’s Fishwife Gan, and it was nineteen years ago, and it was about a ladder. He’d said he never had it. He did have it. He’s got it now, it’s behind the hen-house, he goes round the long way so as not to see it.\n\nHua Qian breathes in through her nose like a woman who’s smelled supper. “Can’t possibly,” she says. “Not with a ladder outstanding.” She makes a note of it, and lets him see her make it.` },
        ],
      },
      needs: [
        { kind: "resource", key: "yak_wool", effort: 2, use: "a blanket, for a man who’s staying" },
        { kind: "resource", key: "snow_lotus", effort: 1, use: "his chest. She heard it through the wall" },
        { kind: "dish", key: "peach_dumplings", qty: 5, use: "Ah Lu’s. He’s forgotten how they went" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "huaqian_u2a",
          line: `Saw the rooster. Went to look, since it’s ahead of Tan. It crows at midnight. And at one. It’s a very bad rooster. I sat with it a bit.`,
          replies: [
            { say: "And the miller?", back: `Told him it was done. Told the neighbour to keep it in the cellar. It’s dark. It thinks it’s one long night. *She considers that.* Peaceful, for a rooster.` },
            { say: "You can’t do every letter.", back: `Did most. Moved the dahlias. She’ll think they walked. The cousins I put in one room and read them each other’s. Out loud. That took care of the cousins.` },
          ],
        },
        {
          id: "huaqian_u2b",
          line: `He cheats at cards. Tan. Badly. He looks at the ceiling first. I’ve let him win nine times. Today I didn’t. He was so pleased. He said, ‘There you are, miss. I thought you were being polite.’`,
          replies: [
            { say: "You like him.", back: `Hm. *She digs for some time.* He warms the cup. Before he pours. With hot water, and tips it out. I’d thought it was a poison thing. It isn’t. It’s only so it’s warm.` },
            { say: "What does he call you?", back: `‘Miss.’ I told him the name. The one people cross the road for. He said, ‘That’s pretty,’ and asked if I’d hold the hen.` },
            { say: "What if he tires of waiting?", back: `Then it’s the gutters. Then the fence. I’ve priced a pond. *She isn’t looking at you.* You can put a man off a very long time. I put you off a hundred nights.` },
          ],
        },
      ],
      make: {
        kind: "garden",
        title: "Garlic, in rows",
        start: `Flat end down. Thumb deep. He’s told me three times. He’s watching from the step, with a blanket on. Don’t wave. He’ll come and help.`,
        mid: [`I’ve buried things before. Never to see them again. It’s odd.`, `That hen’s following you. She’s called Second Aunt.`, `Straight line. He’s got a stick for it. With notches.`, `Eight months. You could get a lot of fence done in eight months.`],
        splendid: `Forty. All the right way up. He came along with the stick and couldn’t find a thing to say. So he patted the wall.`,
        fair: `Some went in sideways. He says they sort themselves out, down there. Says he’s known people do it.`,
        poor: `Hens had a third of them. While I was looking at you. He says it’s all garlic in the end, one way or another. Second Aunt smells terrible.`,
      },
      close: {
        pages: [
          `There’s a lamp in the kitchen, and rain on the roof, and none of it comes in. Uncle Tan has a blanket round him and has eaten four dumplings, slowly, shutting his eyes for the first. There are three cups on the table. He had to borrow the third.\n\n“Now then, miss,” he says. He has turned his hand over on the table, palm up, like a man showing he’s nothing in it. “I’ve been thinking about that rooster.”`,
          `Hua Qian doesn’t say anything.\n\n“I met the miller at the ferry. He says that bird’s been gone since the full moon. So that’d make it my go.” He isn’t angry. He’s got a net-mender’s eyes, that go along a thing knot by knot until they come to the hole. “You’ve done the roof. You’ve done the hens. You’ve mended everything in the place but me. I’m not complaining, it’s been lovely. Only I paid, and I’d like to know. When were you thinking of?”`,
          `You’ve seen her with a spear at her throat, and she wasn’t like this. No one has ever asked her that, plainly, over dumplings. She looks at the lamp. She looks at the door. She opens her mouth, and you wait with some interest to hear what will be next. The gutters. The pond.\n\n“You have to cancel in writing,” says Hua Qian.\n\nThe rain comes down. “Pardon?” says Uncle Tan.\n\n“If you didn’t want it. After all. You’d have to write. By post. Can’t take it by mouth, people say all sorts.” It’s the longest speech you’ve ever heard from her, and she’s still going. “Fourth and the fourteenth. There’s a box.”`,
        ],
        ask: "Tan turns those careful eyes on you. “Is that right, sir?” he says. “Is that how it’s done?”",
        answers: [
          { label: "“Rule nineteen. They’re strict about it.”", tone: "demon", reply: `“Nineteen,” says Tan. He looks at Hua Qian, who’s gone as red as a drum. “Well, I never got as far as nineteen. I’m only a net man.”\n\nHe gets up to see to the kettle. With his back to you he says that it’s a business, writing, at his age; he’d need to find his glasses. It might be a good while. He supposes that she’d have to keep coming round, in the meantime, in case he had any questions about the rules.\n\n“Every third day,” says Hua Qian. “It’s procedure.”` },
          { label: "“No. She’d just like to get a letter.”", tone: "righteous", reply: `Under the table a boot comes down on your foot, and stays there.\n\n“Ah,” says Tan. He takes a while over it. “Doesn’t anybody write to you, miss?”\n\n“They do,” says Hua Qian. “It’s names.”\n\nHe thinks of what he put on his seed packet. You see it reach him. He gets up, rather quickly for him, and does something to the stove that it doesn’t need. “I should think that’s poor sort of post,” he says to the stove. Her boot is still on your foot. It isn’t pressing now. She’s just left it there.` },
          { label: "“The box is real. I held it level.”", tone: "neutral", reply: `“On a roof,” you add, since she doesn’t lie on a job. “With a little roof of its own. She goes up to it eleven times a day.”\n\n“Nine,” says Hua Qian.\n\n“That’s a long way to go for nothing,” Tan says.\n\nHe pours. He fills hers last and rather full, so that she’ll have to stay to finish it. He asks who does the carrying, and you tell him Old Fu, and he says he was at school with a Fu; terrible liar, lovely handwriting. Nobody mentions the date again. When you leave he comes out as far as the second step to hold the lamp.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Post Is Late",
      open: {
        place: ROOF,
        pages: [
          `It’s snowed for five days. The fourth has been and gone without Old Fu, and the road’s a white guess. The box has a hat of snow on it with a cat’s footprints going up one side and down the other. She’s taken to sending the contracts back by the same post, with NO written on them, and after a while they stopped. There’s been nothing in the box at all.\n\nHua Qian is sitting next to it with her knees drawn up. She’s been there a while; it has settled on her shoulders. She doesn’t seem to have noticed that you came by the ladder.`,
          `“Went to Reed Lane,” she says. “Third day. My day. It’s shut.”\n\nThe lamp was out and the stove was cold. The hen-house was swept, and there was no one in it. She’d stood in the kitchen. He’d washed up. “There’s the two cups,” she says. “Always. On the shelf. There’s one.”\n\nYou sit down by her. It’s bitterly cold, and very clear, and all the chimneys of the sect are going.\n\n“I can find anyone,” says Hua Qian. “You know that. Give me a door, I’ll tell you where they went and which leg hurt. There’s marks in the lane.” She brushes snow off the slot, and more falls on it. “Came back here instead. If I look, I’ll know.”`,
        ],
        ask: "She’s holding out the bent copper on her glove. She didn’t give that one back, or spend it. “Say something,” she says.",
        answers: [
          { label: "“Who takes his hens?”", tone: "neutral", reply: `She turns her head.\n\n“A man who’s finished,” you say. “Would he take the hens?”\n\nYou can hear her thinking. It’s like listening to someone go rapidly through a bunch of keys. No feathers, she’s saying under her breath, no door off. Swept. He swept it. You’d not sweep it if... “Second Aunt hates the cold,” says Hua Qian. She’s standing up. “He’ll have her in his coat.”\n\nShe has gone off the edge of the roof before you’ve found the ladder with your foot.` },
          { label: "“Then I’ll look, and tell you.”", tone: "righteous", reply: `“You can’t track,” she says. “You’d follow a cow.”\n\n“Then you’d better come and tell me when it’s a cow.”\n\nShe shuts her hand on the copper. It’s a while before she gets up, and when she does she knocks the snow off your shoulders first, one and then the other, hard, as though you’d been the one sitting there all day. “You walk in front,” says Hua Qian. “I’ll say left and right. If you see it before I do, don’t shout. Just stop.”` },
          { label: "“You never lost a mark yet.”", tone: "demon", reply: `“That’s for the other thing.”\n\n“It’s the same feet.”\n\nIt’s not a kind thing to say, and it’s the right one. You see her take hold of it. All her life she’s followed people in order to get there last. Nobody had told her that you could use it to get there in time.\n\n“Left leg,” says Hua Qian. “It drags, when he’s tired. I saw it in the lane. I pretended I hadn’t.” She’s checking her straps, quick and hard, one, two, three. “Bring the broth. And something for a hen.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_leopard_pelt", effort: 2, use: "to wrap an old man in" },
        { kind: "dish", key: "ashpepper_jerky", qty: 4, use: "a night on the road" },
        { kind: "resource", key: "vulture_quill", effort: 1, use: "a good pen, in case" },
      ],
      beside: { skill: "hunting", minutes: 25 },
      asides: [
        {
          id: "huaqian_u3a",
          line: `Used to like snow. Everybody writes in it. Who they are, how heavy, what they’re carrying. Now I’m looking at a sparrow’s and I’m thinking, was it cold. *She steps over the marks.* I’ve gone off.`,
          replies: [
            { say: "Gone off what?", back: `Off, like milk. *She thinks.* Or on, like a lamp. I don’t know which it is. It’s a nuisance in the field.` },
            { say: "Was it cold?", back: `It hopped twice and went in under the eaves of a barn. *She has checked, plainly, some time ago.* So no. It’s got a barn.` },
          ],
        },
        {
          id: "huaqian_u3b",
          line: `If he’s... If it’s bad. I’ll want to do the garlic. When it comes up. Would you hold the stick with the notches. I can’t do the line and the stick.`,
          replies: [
            { say: "I’ll hold the stick.", back: `Good. *She walks on some way.* You didn’t say it won’t be bad. People say that. I’d have had to stop listening to you.` },
            { say: "He’ll hold it himself.", back: `You don’t know that. *But she’s walking faster.* He says I plant like a grave-robber. He’d better come and say it again.` },
          ],
        },
      ],
      make: {
        kind: "bow",
        title: "An old man’s footprints",
        start: `Here. One man, small. And a wheel. He’s pushing something. Marks are half full, so it’s since noon. Eyes down. Read it with me.`,
        mid: [`He’s stopped. Sat on the wall. Got up again. Good.`, `That’s a hen. Why’s there a hen walking? He put her down. She complained.`, `Left leg. Come on, you old fool. Pick it up.`, `Wait. That’s the fork. South’s the river. *She doesn’t breathe.* North. He’s gone north!`, `North’s here. North’s only us.`],
        splendid: `Never once lost it. You called two turns before me. We’ve come right along behind him, like thread behind a needle. Look. Lantern!`,
        fair: `We had that cow for half a li. I said it was a cow. Doesn’t matter. Lantern, look, by the fourth bend.`,
        poor: `Lost it. Lost it at the ford and again at the pines, and I’ve been swearing. And there he is. You can hear the hens. We could have just listened.`,
      },
      close: {
        place: GATE,
        pages: [
          { by: "2o", say: [
            `He’s sitting on a handcart at the last bend below the gate, in the boots she made him, with a lantern between his feet and a hen looking out of his collar. “They’re grand boots,” he calls out. “I only meant to go as far as the ferry in them.”`,
            `He’s sitting on a handcart at the last bend below the gate, with a lantern between his feet and a hen looking out of his collar, and he’s talking. He doesn’t stop for you. It’s Ah Lu’s theory of the moon. He had remembered the end of it, he says, and there wasn’t a soul in Reed Lane to tell.`,
            `He’s sitting on a handcart at the last bend below the gate, with a lantern between his feet and a hen looking out of his collar. There’s an enormous woman in a fish apron next to him, getting her breath. “Gan,” she says, and nods to you. “He brought my ladder back, and then he went off without his scarf. I came up by the river path. I’ve not stopped crying since Tuesday.”`,
          ] },
          `“The post’s not running, miss,” says Uncle Tan. “I went down on the fourth to give it to Fu, and Fu’s in bed with his back. Well, you’d said by post. So I thought I’d better be it.” He has got something flat inside his mitten. Hua Qian puts out her hand. He won’t give it to her. “It’s to go in the box,” he says. “I want it done right.”\n\nHe’s seventy-nine, and it’s on a roof. So it’s she who goes up in the dark; and there’s some hammering, and the twelve pupils pass it down the wall from hand to hand, Miao hiccuping, until the box is standing on the gatepost, at the height of an old man’s chest. He blows on his fingers. He posts it. The flag goes up.`,
          `Now he’s asleep in the porter’s lodge with his feet in a basin and three hens along the bed rail. He’d brought the other cup; it was in the cart, in a sock, for her. It’s nearly midnight. You’re on the gate steps, the two of you, under the leopard skin, and the letter’s open on her knee. She has read it so many times that her lips have started to move.\n\n‘Dear Miss. In the matter we spoke of. The garlic is up two inches and I should like to see what it does. Please cancel. Keep the coppers for your trouble. The brown hen sends regards, she is a liar. Yours, Tan.’\n\n“‘Yours,’” says Hua Qian.`,
        ],
        ask: "She holds the paper nearer the lantern, then further off. “I’ve had it, then. That was the one,” she says. “What do people do? After?”",
        answers: [
          { label: "“They write back.”", tone: "righteous", reply: `“He’s in there. I can hear him snoring.”\n\n“Even so.”\n\nShe fetches the new pen. She gets the paper flat on the step, and holds her sleeve out of the ink, and writes ‘Dear’, straight off, without stopping. Then she sits looking at the snow come down through the light. You don’t help. After a time she leans over and writes for quite a while, with her arm curled round it so that you shan’t see, and only once asks you how to spell ‘hen’.\n\nShe’s got up and crossed the yard and posted it before it’s dry. It’s ten paces from his bed. “Fourteenth, at the soonest,” says Hua Qian, sitting down again close against you.` },
          { label: "“They keep it somewhere safe.”", tone: "neutral", reply: `“You read it and you eat it,” she says, as you’d say your prayers, and doesn’t.\n\nShe tries her sleeve. Too near the knives. She tries her belt, her boot, the hollow place in the gatepost that nobody but she and forty mice know of. She’s been hiding things all her life, and there is nowhere good enough. At last she undoes her collar and puts it in flat, next to the skin, and does the collar up, and sits with her hand on it.\n\n“Crackles,” says Hua Qian. “Someone’ll hear me coming.” She breathes in to make it do it again.` },
          { label: "“They look in the box again.”", tone: "demon", reply: `“Why? There’s only the...” But she’s up. She’s got her arm in to the elbow. She’d built it with a false back, of course; she’d forgotten; it’s habit. Something has slid down behind it. It’s been there a good while. There’s a spider living on it.\n\nIt’s your writing. It’s dated the night the two of you hung the box, and you had put it in then, after she’d gone to bed, so that it wouldn’t be empty in the morning. She reads it standing in the snow with her back to you. It isn’t long. When she’s done she reads the front again: just her name.\n\n“It was in there,” says Hua Qian. “All those times.” She holds on to your sleeve and doesn’t let go of it.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Box at the Gate",
    glyph: "信",
    look: [
      `A small camphor-wood box on the post of the Mountain Gate, with a lid, a slot and a little sloping roof. The feather on the lid stands up when there’s post. It was built for a rooftop and has been moved to where people can reach.`,
      { by: "1o", say: [
        `The flag works by a spring, which was first put in for something else.`,
        `It’s as red as a drum. You can see it from the road, which was the idea, and which still makes her uneasy.`,
        `If you put your nose to the wood you can find her name, about as big as a beetle, and an arrow.`,
      ] },
      { by: "3c", say: [
        `Someone writes to her from Reed Lane on the fourth and the fourteenth. She answers the same day. She’s got as far as two pages.`,
        `She goes by eleven times a day still. She crackles.`,
        `It has a false back, with a spider. She’s asked you to go on posting things down it. She says she’ll find them when she finds them.`,
      ] },
    ],
    lifts: ["hunting"],
    art: "A small camphor-wood letterbox with a sloping shingled lid and a long narrow slot, standing on a stone gatepost of a mountain sect gate in deep snow at night, a single long roc feather raised upright on its lid as a flag, one lantern below it throwing gold light on falling snow, a brown hen asleep on the step, footprints of an old man and a cart wheel leading up to it, distant lit rooftops, painterly xianxia style, 16:9, no people",
  },
  ends: [
    `Hua Qian, whom three counties used to pay to arrive, set a box at the Mountain Gate, and an old man of Willow Ferry climbed up through the snow to put a letter in it. The Sovereign heard her ask how “hen” was spelled.`,
    `An old man walked to Cloudpeak in the snow to cancel a contract upon himself, in writing, as the rules required. Hua Qian kept the letter. The Sovereign remarked that from then on one could hear her coming.`,
    `Hua Qian built a box for one letter and got two: an old man’s, brought up through the snow by hand, and the Sovereign’s own, which had been lying behind the false back since the first night.`,
  ],
  later: [
    {
      who: "huaqian",
      talk: {
        id: "huaqian_ul_gran",
        line: `Miao’s gran wrote back. About the pig. Four sides. He’s off his food, she says, and what do I think. *She has it folded in her glove.* Nobody’s ever asked what I think. About a pig.`,
        replies: [
          { say: "What do you think?", back: `Thought about it two nights. Then I went and saw the pig. He’s in love. There’s a sow over the wall. I took out three bricks. I’ve written to say it’ll pass.` },
          { say: "Four sides is an honour.", back: `Counted the words. More than anyone’s said to me in one go, except Wan’er. And with Wan’er you can’t keep them.` },
        ],
      },
    },
    {
      who: "huaqian",
      talk: {
        id: "huaqian_ul_garlic",
        line: `Garlic’s up to my shin. He’s out there every morning with the stick. He looked along the rows, and he said, ‘Well, I can’t go NOW, miss. It’ll want lifting.’ So.`,
        replies: [
          { say: "What’s he planting next?", back: `Asparagus. *She’s got the word right, and is letting you see it.* Three years before you can cut it. I looked it up. I looked up walnuts as well. Walnuts is fifteen.` },
          { say: "How’s Second Aunt?", back: `Sitting on eggs. She bit Old Fu. Tan wrote me about it before I’d even got home. I’d been THERE. I’d held the bandage. Read it anyway.` },
        ],
      },
    },
    {
      who: "shenlian",
      talk: {
        id: "shenlian_ul_box",
        line: `That girl of yours has written to me. “Dear Shen Lian. I am well. Are you.” She brought it round herself, child, and stood there while I read it, looking like someone waiting on a verdict.`,
        replies: [
          { say: "What did you answer?", back: `That I was well. She nodded and went away. Ten minutes later there was a second letter under the door. “Good.” I’ve had three marriages proposed to me with less feeling in them.` },
          { say: "She’s learning.", back: `So am I. I sat down to write four lines and it was midnight. I told her about my knees. I haven’t told anyone about my knees. Don’t you go asking about them.` },
        ],
      },
    },
  ],
};
