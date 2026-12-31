// Shu Yao's undertaking: a pair of clogs, so that a ghost can be heard on the stairs. Kept from her own files: the lantern
// hall under the Scripture Tower, her left hand, Great-Aunt Po by the stove, Generals Pang and Suo, the geese at the gatehouse,
// and that a bride is carried.
import type { Undertaking } from "./types";

const HALL = { art: "halls/scripture_tower_3", name: "The Lantern Hall" };
const KITCHEN = { art: "halls/spirit_kitchen_3", name: "The Spirit Kitchen, after hours" };
const ROAD = { art: "cities/willow_ferry", name: "The road to Willow Ferry" };

export const UNDERTAKING_SHUYAO: Undertaking = {
  id: "shuyao",
  title: "A Ghost on the Stairs",
  hook: "She has cost you three tureens, a ladder and now a treaty",
  place: HALL,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Noisy Ones",
      open: {
        pages: [
          `Shu Yao has a rule about arriving. She stops outside, counts to twenty and rings her little bell, and then she comes in by the door, if she remembers doors. Tonight she has forgotten the bell. You look up from your desk, she’s at your elbow, and your brush goes across the treaty like a cart across ice.\n\n“Oh,” says Shu Yao. “You as well, then.” She regards the black stripe that runs through the Marquis of Wen. “This one has been keeping count. Since the new moon it is three tureens, and one ladder. There was a man on the ladder.”`,
          `“They are all so good about it. ‘Only you, miss,’ they say, with a hand on the heart, and they laugh and pick up the pieces. This one has been only you, miss, for some time now.” She tries to blot the Marquis with her sleeve. The sleeve goes through him.\n\n“In our street everyone wore clogs. My mother sat below in the workshop, and she knew us all on the stairs. She never lifted her head. ‘That’s Yao, she’s been in the gutter. That’s the apprentice, he has broken something.’ And she was right, and one hadn’t even come in yet.”`,
          `She looks down. The hem of the red dress ends a hand’s breadth above your floor, and there’s nothing in the gap but floor. “For the wedding this one had silk slippers. The soles were paper, painted to look like soles. A bride is carried, you see. Nobody expected her to go anywhere in them.” A pause. “They are as good as new.”\n\nThen she folds her hands, and asks for it in the voice in which another woman might ask you for poison. “If it please you, Sovereign, this one would like some clogs. Noisy ones.”`,
        ],
        ask: "“A ghost who wishes to be heard on the stairs,” she says. “It’s quite all right to laugh. The lanterns did.”",
        answers: [
          { label: "“How noisy?”", tone: "neutral", reply: `She has thought about this, it’s plain, and at length. “There was a knife-grinder in our street,” she says. “One heard him at the bridge, and still had time to find the knives.” She holds up her hands a little way apart, as if noise were sold by the yard. She looks at your face. She moves them somewhat further apart.` },
          { label: "“You’ve cost me a treaty. Make it thunder.”", tone: "demon", reply: `“The Marquis writes very long sentences,” says Shu Yao, studying the stripe. “It’s possible that this one has improved him.” It’s so grave, and so quickly gone, that you nearly miss it. She has made a joke at your desk, at the expense of a peer of the realm, and she goes out through the wall at some speed before anyone can find out.` },
          { label: "“I’d like to know you on the stairs.”", tone: "righteous", reply: `The lamp on your desk turns the colour of the inside of a shell. She bows, rather low, and says that it’s late, and that there is a wick, somewhere, and leaves by the door without opening it.\n\nA moment later one white hand comes back through the panel, feels about along the shelf, and takes the bell that she has left there.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ghost_willow", effort: 2, use: "the one wood that stays on her" },
        { kind: "resource", key: "boar_tusk", effort: 1, use: "heel plates, for the noise" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "shuyao_u1a",
          line: `That boar has charged this one four times now. He goes through, and he turns round, and one can see him going over it in his mind. Do let him have one more, Sovereign. He is so nearly at a conclusion.`,
          replies: [
            { say: "What does it feel like?", back: `Like a draught with opinions. He has been eating acorns, and he has a bad tooth on the left. One learns these things. It’s more than most people tell one at a dinner.` },
            { say: "Poor beast. Tell him.", back: `This one stood at a door for four hundred years on much the same reasoning, and people did tell her. *She steps politely out of his way, for the fifth time.* One has to finish the run-up.` },
            { say: "Stay just there.", back: `She is a ghost, Sovereign. Staying just there was the whole of her training. *The boar goes by. She ducks, all the same, and is mortified.* That was the left hand’s idea.` },
          ],
        },
        {
          id: "shuyao_u1b",
          line: `It is called ghost willow because it is planted over graves. People think it must be a sad tree. But in the Abyss the babies are put to sleep under it, since the dead will rock the branches. It’s something to do.`,
          replies: [
            { say: "Did you rock them?", back: `Eleven years, for a magistrate’s daughter with wind. She is a great-grandmother now. This one sees her at the ferry sometimes, asleep on her feet, whenever there’s a breeze.` },
            { say: "Will it bear your weight?", back: `That’s what this one is so anxious to find out. *She holds the branch against the sole of her foot, and looks at it, and does not let go.* She would like to have some.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Splitting the soles",
        start: `This one’s father split his lantern ribs on a block like this one. She’ll hold the wood steady. Please don’t mind her fingers, they are not always there.`,
        mid: [`With the grain, if it please you. It would rather be asked.`, `That was my thumb. It’s of no consequence.`, `Oh, it rings! Do the other end.`, `The left one wants to be broader. She walks on the outside of it. She did.`],
        splendid: `She only set it down on the table, and Great-Aunt Po’s lamp jumped a foot. Two of them, Sovereign. One after the other. Down a STAIR.`,
        fair: `One has come out a little larger than its fellow. So did this one’s feet, as she remembers them. How very kind of the wood to know.`,
        poor: `They are not precisely a pair. They’ve... met. But they are loud, and she can lean to one side. She has nothing but time to practise.`,
      },
      close: {
        place: KITCHEN,
        pages: [
          `She puts them on at the bottom of the lantern hall stair with one hand on your shoulder. The hand has a weight tonight, about that of a cat. For a moment nothing at all happens, and she looks at the floor as though it had been promised to somebody else. Then she takes a step.\n\n*Clack.* Every flame in the hall leans round to see. Shu Yao has both hands over her mouth. “Was that this one?” she says through them. *Clack.* “It was. Oh, how dreadful. It was this one again.”`,
          `She goes up the stair and along the lower gallery, and you go behind her, because she has asked you to stay back where it’s loudest. The Spirit Kitchen is dark but for one lamp. Widow Ma, who does the night bread, stands with her back to the door and her arms in the dough. “Mind the step, Miss Shu,” she calls. “It’s just been washed.”\n\nShe has not turned round. She hasn’t dropped anything. Shu Yao minds the step. She accepts a bun that she can hardly taste, thanks her for it, comes out to you in the passage, and stands there looking stricken. “She knew,” she whispers. “I hadn’t come in yet.” And she turns about, and goes back in.`,
          `She does it five times. The fifth time Widow Ma says, “Forgotten something, dear?” with just the least edge to it; and Shu Yao, who has frightened people and been forgiven by them since before this kitchen had a roof, and has never till now been a nuisance, says, “Yes,” very happily, and cannot think what.\n\nAfterwards she sits beside you on the back step with her feet stuck out before her in the moonlight. She turns them this way and that, like somebody minding two animals for a neighbour.`,
        ],
        ask: "“My mother had a word for each of us, from the noise,” she says. “This one has never been told hers. You were behind. What is she?”",
        answers: [
          { label: "“Rain getting into a bucket.”", tone: "neutral", reply: `“A steady rain?” You think about it. One drop, you tell her, and then the bucket waits, and just when you’ve stopped listening there’s the other one. She nods slowly. It’s the left foot. It always was behind the right.\n\n“Rain,” she says, trying it. “In a bucket. One would have to get up and see to it.” She clacks her heels together on the step. In the kitchen, without any surprise, Widow Ma asks if that’s the wet coming in.` },
          { label: "“A small horse with a grievance.”", tone: "demon", reply: `She takes it in complete silence. Then she draws in her skirts and stands up, and walks to the end of the yard and back, listening hard, with her chin raised. Clack, clack, clack.\n\n“It’s the turn,” she concludes. “One does stamp, at the turn.” She sits down again, a good deal closer. “This one has held her tongue for four hundred years, Sovereign,” she says. “It would seem that it has all run down into her feet.”` },
          { label: "“Someone coming home late.”", tone: "righteous", reply: `She doesn’t answer. The two clogs, side by side on the stone, have gone rather still. “On tiptoe?” she asks at last. Not quite, you say. She meant to be on tiptoe. She thought of it too late, halfway up.\n\n“And somebody’s awake,” says Shu Yao. It isn’t a question, but she waits, and you tell her yes. In the window behind you the lamp has a rim of rose round it. Widow Ma puts her head out to ask who’s been at the wick.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "The Third Bell",
      open: {
        pages: [
          `“On Tuesday this one danced on the roof of the Martial Arena,” says Shu Yao, with her hands folded. “Captain Geng of the night watch heard her. He was extremely delicate about it. On Wednesday she ran up and down the Long Stair forty times. She didn’t actually shout, he says, but there was a manner in the heels.”\n\nOn Tuesday, as you happen to know, she was asleep by the second bell with a half-pasted lantern in her lap. “And Widow Ma has thanked her for her company,” she adds, in a smaller voice. “It seems that this one stands outside the kitchen door every night until the bread is done. She never goes in. Widow Ma has put out a stool.”`,
          `She turns the clogs over on your desk. “She treads on the outside of the left. Look.” You look. The left heel is worn down on the inside, the right one at the toe, and a strap has been broken and mended with a cavalry knot.\n\n“So somebody is going about as this one,” says Shu Yao. She doesn’t seem angry. She is embarrassed, to the point where you can read the treaty through her. “And they always bring them back. They set them straight by the bed. They wipe the mud off first, Sovereign. She has a reputation now for high spirits, and has had none of the fun, and one feels that it’s for her to apologise.”`,
        ],
        ask: "She lines the clogs up with the edge of the desk. “What does one do about a thief who wipes his feet?”",
        answers: [
          { label: "“We powder the floor, and we wait.”", tone: "demon", reply: `“Glowcap,” she says at once; she has plainly got as far as this by herself, and not liked to say so. “Ground fine. It would show a foot. Even one of the... of the lighter sort.” She looks round at the wall of quiet lamps behind her, and lowers her voice. “We must be careful how we speak, Sovereign. Somebody in here takes an interest.”` },
          { label: "“Mend the strap for him properly.”", tone: "righteous", reply: `“For him?” Shu Yao looks down at the poor bald knot. “It’s true that it must rub.” So it’s settled that there’ll be a new strap, a soft one. Only then, almost by the way, does she wonder aloud whether a little ground glowcap on the floor would be a great discourtesy. “Just to see the size of foot,” she says. “For the fit.”` },
          { label: "“I’ll sit up with you.”", tone: "neutral", reply: `“There’s a draught,” she says. “And nothing to sit on. And you have the Marquis at nine.” She goes on with this list for some time, and by the end of it she has moved a brazier behind the big folding screen, with two cushions, and a rug, and a dish of glowcap for powdering the floor. The cushions, you notice, were already there.` },
        ],
      },
      needs: [
        { kind: "resource", key: "glowcap", effort: 2, use: "powder, to show a footprint" },
        { kind: "resource", key: "bat_leather", effort: 1, use: "a strap that won’t rub" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "shuyao_u2a",
          line: `This one passed Captain Geng on her way here. He saluted, and then he said, “You’ve a good pair of lungs on you, miss.” She has been wondering ever since what she was singing.`,
          replies: [
            { say: "Something with a chorus.", back: `He did go rather red. *She picks for a while.* She used to know one about a boatman. She knew it all the way to the end. ...She’d be glad to think that was what it was.` },
            { say: "Did you deny it?", back: `She opened her mouth to. But he looked so pleased with her, Sovereign. In four hundred years nobody has ever told this one to keep the noise down.` },
          ],
        },
        {
          id: "shuyao_u2b",
          line: `Do you know what this one minds? It is not the clogs. They are only wood. It’s that they brought them back with the toes pointing at the bed. My father did that for us at night, so that we could step straight in.`,
          replies: [
            { say: "Then he’s somebody’s father.", back: `Yes. Or was well brought up by one. *A glowcap goes into the basket, and then another, very neatly.* It makes it so hard to lie in wait for a person.` },
            { say: "Perhaps he’s sorry.", back: `She hopes not. He should have it all, the roof as well. *She stops.* That is a lie. She minds about the roof. Isn’t it extraordinary? She has never even been up there.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "New heels and a strap",
        start: `If you will hold the heel, this one will thread the strap. It’s quite like courtship. One is so careful not to say what one is doing it for.`,
        mid: [`Not so tight. Whoever it is has a high instep.`, `That lamp is watching us. The third. No, don’t look.`, `There’s mud from the kitchen garden in this seam. And a duck feather?`, `She hums when she sews. Kindly don’t mention it.`],
        splendid: `There. You could ride to war in that. By the look of the last knot, somebody has been trying to.`,
        fair: `One heel is a hair higher. It will make him sway a little. This one thinks that he’ll put it down to charm.`,
        poor: `It will hold for a night. A quiet one. If he means to go up on that roof again, then he’ll go up on it as the heavens made him.`,
      },
      close: {
        pages: [
          `The third bell. You are behind the screen under one rug, and Shu Yao is no longer pretending that it’s for your sake. The clogs stand by her empty bed on a floor as dark as a pond. Up on the wall a lantern goes out.\n\nIts light hasn’t gone, though. It comes down off the hook, a glow no bigger than a plum, and slips into the left clog, and then the right. They stand up. *Clack.* Where they step the powder wakes, green, foot after foot; and up and down the middle aisle, hard, with relish, nine times, directly above the vault where the Treasurer has his bed, walks Great-Aunt Po. His grandfather sold her a bad goose.`,
          `She steps out of them. Another glow comes down at once and steps in, and you lean forward and see that there is a queue. It goes the whole length of the wall. Forty lamps have come off their hooks and are standing in line in the dark with never a sound among them, as people do who’ve already waited a good while and don’t mind a little more.\n\nGenerals Pang and Suo have only the one turn between them, so they take a shoe each. That explains the roof. Then comes a slow, heavy step, down at the toe, that goes straight out along the gallery to the kitchen door, and stops. “That’s Ma Shi,” breathes Shu Yao. “He used to come and stand there while she kneaded. This one made his lantern herself. He only asked to be hung on that side.”`,
          `It is almost the fourth bell when the last one comes. This light is so low that it nearly lies on the floor, and there are two others with it, one at either side, holding it up. The clogs are as long as it is. *Clack.* You find that you’re holding your breath. A good while after, *clack.*\n\n“That’s Fourth,” Shu Yao whispers. “From Reed Street. He was only eight months old, Sovereign, he hadn’t yet...” Three steps. Four. Then he goes over, and no one laughs. The whole line, that has stood there all night for its turn, draws back without a word to give him more room.`,
        ],
        ask: "There are still nineteen waiting, and it’s an hour to daylight. Shu Yao, in her stockinged feet on the stone, has got hold of your sleeve.",
        answers: [
          { label: "Put your own boots at the end of the line", tone: "neutral", reply: `You take them off and carry them round the screen, and set them down with the toes pointing outward. Every light goes stiff with fright. Then a small, stout one breaks from the queue and walks all round your boots, once, like a man buying a mule.\n\nThey’re beside your bed in the morning, wiped, with a duck feather in the left. In the afternoon Captain Geng takes you aside. He would not mention it, he says. He knows you’ve a great deal on your mind. But the ducks have asked for a sentry.` },
          { label: "Step out and wish them good evening", tone: "righteous", reply: `Forty lamps go out at once, like children when the stair creaks. “Good evening,” you say to the dark. Nothing. “Please don’t get up,” says Shu Yao, beside you, with her voice not quite level. “This one only wished to say that there’s a new strap.”\n\nThey come back one at a time. She bows to each. She does ask, if it is no trouble, for a list, so that nobody need stand; and Great-Aunt Po puts herself down first, and seventh, and also under the name of Suo.` },
          { label: "Go back to bed. Leave the door unlocked", tone: "demon", reply: `You go out on your stomachs, the lord of the mountain and the mistress of the dead, dragging the rug. It takes a quarter of an hour. When a board creaks, Shu Yao, who weighs what a cat does, looks at you with real reproach.\n\nIn the morning the clogs stand by her bed with the toes pointing at it. In the left one there’s a peppermint. It must be sixty years old. She eats it, all of it, sitting on the edge of the bed with her eyes shut. She says it’s very strong. Neither of you knows how she can tell.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Reed Street",
      open: {
        pages: [
          {
            by: "2c",
            say: [
              `It got about. Captain Geng left his second-best boots on the hall step, and then the porters did, and there are eleven pair now in the line at night, and the roof of the Martial Arena has had to be looked at. Everyone has agreed not to know why.\n\nShe brings you the clogs in both arms, as one carries something that’s been run over.`,
              `The list hangs by the door in Shu Yao’s left-handed script, and by the second week it had gone round onto the back. Great-Aunt Po is on it eleven times. There’s been a complaint about somebody called Suo.\n\nShe brings you the clogs in both arms, as one carries something that’s been run over.`,
              `Nobody has said a word about it. The door is left unlocked, the lamps have a rested look, and there is something in the left shoe each morning: a button, a dried plum, a coin of the last dynasty but one.\n\nThen one morning there’s nothing in it. She brings you the clogs in both arms, as one carries something that’s been run over.`,
            ],
          },
          `The left has gone through at the ball of the foot; you can see her hand on the other side. The right is in two pieces. “They have had upwards of two hundred turns,” says Shu Yao. “And this one is so very glad that they were of use.” It’s beautifully said. She bows. Behind her every lantern in the hall has sunk to a low, mean orange that you have never seen before.\n\n“She isn’t glad,” says Shu Yao. “She would like that struck out. She’s FURIOUS. She had them for nine days, Sovereign! In four hundred years she’s never worn out a shoe, not one, and she had been so looking forward to it, a little every day, just by going about. And it has been done for her by a GENERAL.”`,
          `The word rings off the vault. She has never shouted before. She looks as if she’d broken a window.\n\n“And they’re dead,” she says, much more quietly, “and he was eight months old. And this one lay awake, and counted, and Great-Aunt Po has had more steps than she has.” She sits down on the bed and puts the two halves together in her lap, and they come apart. “It’s not a nice thing to find in oneself, after all this time. She had thought that it was only manners in there.”`,
        ],
        ask: "The lamps wait to see what you’ll say about it. They look, if anything, rather impressed.",
        answers: [
          { label: "“Good. Do the shouting again.”", tone: "demon", reply: `“Again?” She glances at the lamps. She clears her throat. “A GENERAL,” says Shu Yao, and somewhere up on the second row a light ducks behind its neighbour. She’s breathing hard, who doesn’t breathe. “They were MINE,” she tells the whole hall. “She had asked for them.”\n\nA silence. And then, from beside the stove, slowly, Great-Aunt Po’s lamp burns up as high as it will go. She has been waiting for years, it says, as plain as day, for somebody down here to show some spirit.` },
          { label: "“A new pair. Nobody borrows them.”", tone: "righteous", reply: `“Nobody,” she repeats, and looks hunted. “One would have to say it to them.” She practises on you. “No, thank you, General.” She is terribly bad at it; she apologises in the middle. “No, General.” Better. “No,” says Shu Yao, and opens her eyes very wide, like somebody who has sat down on an unfamiliar chair and found that it holds.` },
          { label: "“And Fourth?”", tone: "neutral", reply: `“That’s different,” she says instantly. She reaches under the pillow. There’s a paper pattern there, already cut, of a sole about as long as your thumb. “He is to have his own. She cut it out last night, while she was still in a rage. It was a great help.” She smooths it flat on her knee. “He keeps rising, poor lamb, that’s why he falls. One would need to put something heavy in it.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "wutong_wood", effort: 2, use: "a pair for her, a pair for Fourth" },
        { kind: "resource", key: "galena", effort: 1, use: "lead, so he won’t float off" },
        { kind: "resource", key: "dragon_koi", effort: 1, use: "red koi skin, for her straps" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "shuyao_u3a",
          line: `This one looked him up. There were three sisters, and the house was one room, over a cooper’s. He’d have lain on the floor in a basket and heard them all go by, in and out, in and out. In clogs. He must have thought it was what people were.`,
          replies: [
            { say: "He’ll be good at it.", back: `He’ll be AWFUL at it. *She says it with shining eyes.* He will fall over everything. He’s to have a bruise, if this one can find out how it is managed.` },
            { say: "Are the sisters...?", back: `Grandmothers, all buried at home, and at peace. It’s only that nobody came back for the basket. *She hands you up a lump of ore, with both hands.* Is that enough? He was never a heavy child.` },
          ],
        },
        {
          id: "shuyao_u3b",
          line: `She told the General no this morning. He asked for one last turn, very humbly, with his plume off, and this one said no. She has been waiting all day for something to fall on her.`,
          replies: [
            { say: "And what did he say?", back: `He said “Quite right, ma’am,” and went to tell General Suo. Then they both came and stood about. It seems to have done them good. They’ve asked if there’s anything else she would like to forbid.` },
            { say: "Say it to me.", back: `To you? *She draws herself up. She gets as far as the N.* ...It won’t come out. It is still quite new. You had better ask her for something dreadful, later, and we shall see.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Leading the small soles",
        start: `The lead goes in the heel, not the toe. This one has practised with a weight on her own hem, going up and down. She was seen. She doesn’t care.`,
        mid: [`Little by little. He need only be as heavy as a loaf.`, `Hers can be plain. No. She would like a red strap, if it please you.`, `Listen to it! It’s wutong, they make lutes of it.`, `That lamp in the second row has been told to sit down.`],
        splendid: `Drop it. Drop it on the table. *Tick.* Oh, hear how sure of itself it is! That is somebody who has been sent out for vinegar.`,
        fair: `They are rather heavy for him. He’ll have to stamp. But everyone does stamp, at that age, so she’s told, and nobody holds it against them.`,
        poor: `He is going to walk in circles in those. Well, they’re very good circles. General Pang has gone round in larger ones for his whole career.`,
      },
      close: {
        place: ROAD,
        pages: [
          `General Pang kneels at one end of the aisle and General Suo at the other, and somebody lets go. *Tick.* It’s like a clock being started. *Tick, tick.* He sits down hard. He gets up. Then Fourth of Reed Street walks the whole length of the lantern hall, past General Suo’s open arms, and out through the door, and forty of the illustrious dead go pelting after him.\n\nHe has gone where the smell is. Outside the kitchen a heavy pair of clogs, patched, stands on the mat as it does every night, and the little ones bump into them and stop. “I know whose feet those are,” says Widow Ma from inside. She doesn’t turn round. “Thirty-one years he stood on that mat, waiting to be asked twice.” She wipes her hands, and opens the door. “Well, come in, you daft man. And bring the child.”`,
          `Shu Yao had prepared a speech about it. It isn’t wanted. She stands a moment longer in the passage, in the new pair with the red straps, and then says, not looking at you, that she has an errand at Willow Ferry. It’s four li. It’s nearly dark. You ask what the errand is, and she says, “String.”\n\nThe geese at the gatehouse hear her coming from the top of the steps, and for the first time in their lives are able to hiss in good order. She inclines her head to them. *Clack*, on the bridge. *Clack*, past the last wall. You drop back a little without being asked, to where it’s loudest.`,
          {
            by: "1c",
            say: [
              `It rains into its bucket all down the valley. There’s the one drop, and the wait, and the other. A man in a dark field lifts his head as she comes by, and says to his wife, “That’ll be somebody.” You’ve gone three li before the sound changes. It misses, and then drags. She has stopped by the milestone with one foot off the ground.\n\n“Sovereign,” she says. “Something is the matter with this one.”`,
              `The small horse goes down the valley at a fine pace, with its grievance. It stamps at the bridge, and at both turns. Someone puts his head out of a window, and she wishes him good evening. You’ve gone three li before the sound changes. It misses, and then drags. She has stopped by the milestone with one foot off the ground.\n\n“Sovereign,” she says. “Something is the matter with this one.”`,
              `All down the valley, as you pass, there are people sitting up for someone. A door opens at the noise of her, and an old woman peers out, and says, “Oh, I thought you were ours,” and leaves it open. You’ve gone three li before the sound changes. It misses, and then drags. She has stopped by the milestone with one foot off the ground.\n\n“Sovereign,” she says. “Something is the matter with this one.”`,
            ],
          },
          `You kneel in the road and take off the clog. The foot in your hand is cool, and as pale as ever, and on the back of the heel, quite round, there is a small, pink, shining place. You both look at it for some time.\n\n“It hurts,” says Shu Yao. She touches it with one finger and draws in her breath. “It hurts a great deal. Oh, look at it. It’s a BLISTER.” Far up the hill behind her, every window of the Scripture Tower has begun to blaze.`,
        ],
        ask: "She seizes your wrist as you reach for the heel. “Don’t you dare make it better,” she says.",
        answers: [
          { label: "Offer to carry her the rest of the way", tone: "neutral", reply: `She looks at your back, and thinks it over honestly, with her bad foot tucked up behind her like a crane’s. Of all the ways to travel, this is the one she knows most about.\n\n“That is a very kind thought,” she says. “No.” It comes out as clear as a bell. She’s so startled by it that she laughs, a thing with a catch in it, like a drawer that hasn’t been opened for years. Then she gives you her hand, and puts her foot down, and limps the last li to Willow Ferry. She buys a ball of string.` },
          { label: "Take off your boot and show her yours", tone: "demon", reply: `Yours is bigger. It’s on the little toe, and you have had it since the bridge. She has you hold your foot next to hers, on the milestone, by the light of the first star, and compares them with close attention. She concedes the size. For colour, she thinks, there’s no comparison.\n\nA carter comes by, and slows, and looks down at the two of you, and the four bare feet. “Long way to go?” he asks. “We hope so,” says Shu Yao.` },
          { label: "Sit down on the milestone beside her", tone: "righteous", reply: `There’s room for two if nobody breathes out. She sets the clog beside its fellow, with the toes to the road. The frogs have started. Down in Willow Ferry they’re lighting the lamps, badly, she says, from the wrong end.\n\n“It’s throbbing,” she tells you after a time, with great contentment, and leans on you. She weighs far more than a cat now. When you do go on it’s quite dark, and nobody can see who you are; but a dog hears you coming from the bridge onward, and tells the next dog, and it goes ahead of you all the way into town.` },
        ],
      },
    },
  ],
  thing: {
    name: "The First Pair",
    glyph: "屐",
    look: [
      `A pair of ghost-willow clogs with tusk heels, worn clean through. The right has been pegged together again. They stand by her bed with the toes pointing at it.`,
      {
        by: "2c",
        say: [
          `Beside them, some nights, stand your old boots. They come back wiped. No one has yet accounted for the feathers.`,
          `The list is folded up in the left one. The last line says “Fourth”, and after it, in Shu Yao’s hand, “walked”.`,
          `There’s generally something in the left one. This morning it was half of a peppermint.`,
        ],
      },
    ],
    lifts: ["fishing"],
    art: "Night in a vaulted hall of hundreds of small hanging paper lanterns with warm lights. In the foreground, on a dark flagstone floor beside the edge of a low bed, a pair of old, worn-out wooden clogs with pale tusk heels and a mended strap, one with a hole through the sole, toes pointing towards the bed; faint glowing green footprints lead away from them down the aisle, and beside them stands a tiny pair of brand-new wooden clogs no longer than a thumb. No people. 16:9.",
  },
  ends: [
    "The Sovereign walked to Willow Ferry with Shu Yao, and offered at the third li to carry her. She declined. It is the first refusal of hers that the Annals record, and she limped for a week, by choice.",
    "The Sovereign and Shu Yao were seen by a carter at the third milestone with their shoes off, comparing blisters. Hers was awarded the prize for colour. They were asked if they had far to go, and hoped so.",
    "The Sovereign sat with Shu Yao on the third milestone until the lamps were lit at Willow Ferry. Every dog on the road announced them. The people of that valley still say that they knew her by the step.",
  ],
  later: [
    {
      who: "shuyao",
      talk: {
        id: "shuyao_ul_blister",
        line: "It has healed. This one woke, and put her finger there, and it was only heel again. She was quite low about it until noon. Then she put the clogs back on and went twice round the mountain.",
        replies: [
          { say: "Any luck?", back: "The other foot. *She draws up her hem by one inch, looks to see that nobody is about, and shows you.* It’s only small. This one has hopes of it by Thursday." },
          { say: "You could rest them.", back: "She rested them for four hundred years. *Clack, goes one heel under the table, all by itself.* You must excuse it. It has heard that there’s a path to the lake." },
        ],
      },
    },
    {
      who: "meiying",
      talk: {
        id: "meiying_ul_clogs",
        line: "Do you know what you’ve done, little villain? Two hundred years I’ve worked on moving without a sound, and I have a ghost who comes to call on me like a load of firewood going downstairs. I can hear her from the BATH.",
        replies: [
          { say: "Shall I take them away?", back: "You touch those shoes and I’ll have your eyes. *She inspects a claw.* I put the kettle on at the second landing, darling, if you must know. It’s ready just as she knocks. I’ve never been able to do that for anybody." },
          { say: "She likes to be heard.", back: "I know what she likes. Who do you think has been listening out for her? *Her tail goes still.* You’d lie there, some nights, and you couldn’t tell if she was in the room or gone. Well. Now I can. It’s a dreadful racket. Leave it alone." },
        ],
      },
    },
  ],
};
