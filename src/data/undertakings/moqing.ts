// Mo Qing's undertaking: somewhere to be lost in, for a man who has always known exactly where he is. Kept from his own files:
// the blindfold, the ridge, the teapot, Hu Lin his pupil, that the Court kept him to be consulted. He is a sworn brother.
import type { Undertaking } from "./types";

const RIDGE = { art: "spots/pine_grove", name: "The ridge, by the drying green" };
const FOG = { art: "zones/misty_thickets", name: "The ridge, in fog" };
const POND = { art: "spots/moon_peak", name: "The ridge, second cushion" };

export const UNDERTAKING_MOQING: Undertaking = {
  id: "moqing",
  title: "Nine Hundred Sheets",
  hook: "The oracle has never once been lost, and he feels it keenly",
  place: RIDGE,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "North-North-East",
      open: {
        place: POND,
        pages: [
          `“Young master,” says Mo Qing, “have you ever been lost?” He has given you the good cushion, and that’s always suspicious.\n\nOnce, you tell him; in a wood. He leans in. He wants to know what sort of wood. He wants to know at which point you knew, and what you did with your hands. “And did you go round in a circle?” You did. “Oh, *did* you?” breathes the oldest seer in two realms, like a boy being told about pirates.`,
          `“There was a small girl by the fish stalls on Tuesday. She’d lost her mother. Such a howl! I could have told her, she was twenty-two paces off, looking at eels. I’d actually got my mouth open. And round the corner the mother came, and picked her up, and the child made a *noise.*” He stops, with the teapot in the air. “It was about so long. I know every sound on this mountain, brother, and I hadn’t got that one. I went home and tried to do it. I upset the cat.”`,
          `He pours, without looking, to within a hair of the brim. “I always know where I am. It’s very dull. The stove ticks; the ridge has a sort of hum. The stars lean on one, even through the cloth, like people in a crowd. At four hundred I had myself nailed into a barrel, and rolled down a hill.” You wait. “‘North-north-east,’ I said, when they’d got the lid off.”\n\nHe turns his cup about in its saucer. “I should like to be lost. Properly, just for an afternoon. Somewhere handy. I shouldn’t want to put anybody out.”`,
        ],
        ask: "“Caves are no use,” he says. “They echo. One might as well be handed a map. What’s soft, and has no corners, and is never twice in the same place?”",
        answers: [
          { label: "“Fog.”", tone: "righteous", reply: `“One can’t rely on it. I’ve tried. It hears that I’m coming, and lifts.” But he’s smiling, with his face up. “White, though, and soft. I like that. Something in that line.”\n\nNeither of you says anything for a bit. Down on the drying green it’s wash day, and the wind has got into it; and across the whole slope there’s a clap, and a long, slow, idle flapping. Mo Qing’s head comes round. “Oh, my dear fellow,” he says.` },
          { label: "“A crowd.”", tone: "demon", reply: `“They all smell of something. I’d be steering by the onions inside a minute.” He drums upon the table with his fingers. “A crowd with nobody in it, now...”\n\nHe breaks off. It’s wash day down on the drying green, and the wind has got up. Several hundred people with nobody in them are waving their arms and bowing to one another all along the slope. You describe it to him. He makes you do so twice. Then he finishes his tea in one gulp, and it was hot.` },
          { label: "“Washing.”", tone: "neutral", reply: `He sets down the cup. He doesn’t speak. From below you comes the clap and slither of the sect’s bed linen on a breezy morning, four hundred beds of it. You can see it going in behind the blindfold like a coin into a well, and you wait for the splash.\n\n“How many sheets are there?” says Mo Qing. He’s whispering. “I mean, all told. If one were to ask nicely.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "ghost_willow", effort: 1, use: "poles that sway, and don’t creak" },
        { kind: "resource", key: "lotus_seedpod", effort: 2, use: "soap. They must all smell alike" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "moqing_u1a",
          line: `Mistress Pu has the laundry. I called on her, with a cake. She says that I may have nine hundred sheets, for as long as they take to dry, and that if I get jam on them she’ll end me. I didn’t foresee it. I was too frightened.`,
          replies: [
            { say: "She frightens everybody.", back: `She has forearms like a siege, by the sound of her sleeves. And she cut me the first slice, brother, before she’d said yes. I’ve known a good many empresses. They always did it the other way about.` },
            { say: "What if it rains?", back: `Then nine hundred sheets come in at a run, and I’m to carry the pegs. It’s in the terms. *He hands you up a pod, delighted.* I have never been trusted with the pegs of anything.` },
          ],
        },
        {
          id: "moqing_u1b",
          line: `I should be obliged if you’d not tell Hu Lin. She thinks that I know what I’m doing. It’s a phase, one shouldn’t hurry them out of it.`,
          replies: [
            { say: "She’ll find out.", back: `She has. She came to me this morning, and asked me why there’s a plan of the laundry pinned over the Great Bear. I said that it was theory. *He sighs.* She’s improved it. There’s a dead end now that’s simply wicked.` },
            { say: "Do you know what you’re doing?", back: `Not in the least! *He says it with his whole chest.* Isn’t it lovely? I woke up at four with no idea if it’d work, and I lay there and wriggled my toes.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Stringing the lines",
        start: `You hang, and I’ll peg. Don’t tell me which way we’re facing. I know which way we’re facing. Don’t confirm it.`,
        mid: [`That one’s been darned. I can hear the darn. Put it in the middle.`, `Is that a dead end? Don’t tell me! Is it?`, `Pegs! I’ve got pegs in my mouth, I can’t...`, `Somebody has slept very badly in this one, poor soul.`],
        splendid: `Listen to that! It’s like a harbour. *He turns round on the spot, twice, with his arms out.* I know just where I am. But I had to THINK for a moment, brother. I had to think!`,
        fair: `There’s a corner on the left side that says “corner” every time the wind blows. Never mind. I’ll try not to hear it. I shall hum.`,
        poor: `A third of it has fallen on Hu Lin. She’s laughing, so she isn’t hurt. We’ll leave that piece as she’s arranged it. It’s the only bit I couldn’t have predicted.`,
      },
      close: {
        pages: [
          `They’ve all come to see. Mistress Pu is there with her arms folded, and eleven laundresses, and Hu Lin with a sand-glass. Mo Qing bows to the company. He pulls his blindfold straight, takes a breath like a boy at the end of a jetty, and walks in among the sheets.\n\nHu Lin turns over the glass. The linen lifts and settles. She has barely set it down when he comes out at the other side.`,
          `“Forty seconds,” says Hu Lin. He stands there on the grass. “The farrier’s sheet snores,” says Mo Qing. “Then there’s that darn. And one goes left at the lady who eats toast in bed.” He is being very good about it. “It’s a beautiful maze. I’m so sorry. It’s entirely me.”\n\nThen the children get at it. There are twenty-three of them, and in about a minute and a half there isn’t one who could tell you his own name. The entire hillside squeals. “I’m LOST!” somebody yells, in raptures. “I’m lostest!” yells someone else. Mo Qing lets himself down on an upturned basket at the way in, and turns up his face as if to the sun.`,
          `After a while the smallest of the laundry children backs out from under a pillowcase. She’s four, and she’s called Pea. She stumps across and stands in front of him, breathing through her mouth. “You’re no good at it,” says Pea.\n\n“No,” Mo Qing agrees. “You were *listening,*” says Pea. “I heard you doing it.” She regards him for a moment longer. Then she does something that nobody has done, you believe, since before the present dynasty. She leans forward and pats the oracle on the knee.`,
        ],
        ask: "He looks round for you, exactly where you are. “It would take a cleverer maze than this,” he says, “or a stupider man. I’m open to either.”",
        answers: [
          { label: "“The walls ought to move.”", tone: "demon", reply: `“While I’m in it?” says Mo Qing. A slow, unholy delight is spreading out from under the blindfold. “You’d have to be quick.” You look at the laundresses. Mistress Pu unfolds her arms. She has wrung out this sect’s sheets for thirty years, and has not been asked till now to be a labyrinth. “We could be quick,” says Mistress Pu.` },
          { label: "“We stop your ears.”", tone: "neutral", reply: `“With what? I’ve had wax. I could hear the wax.” He pulls at one lobe. “It would have to be fur. No. Leather, and then fur, and then something that hums by itself.” He turns to Pea, as one goes to an authority. She examines both of his ears, for some time, and rather roughly. “They’re just very big,” says Pea.` },
          { label: "“Pea could show you how.”", tone: "righteous", reply: `“Would you?” he asks her. She takes him by one finger, and leads him in under the pillowcase. You can follow it from the outside, by the bulge. “Now you go like this,” you hear her say, “and you go like this, and then you say, oh no.” “Oh, no,” says Mo Qing. “You’ve got to MEAN it,” says Pea.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Oh, No",
      open: {
        pages: [
          `“We’ve a scheme,” says Mo Qing. He has got the plan of the laundry spread out over the Great Bear, with a teacup on each corner. When he’s inside the laundresses will shift the lines. There are to be flaps for his ears. And he’ll brew the fog himself, in the big cauldron, for he was an alchemist before he was a nuisance. “Four in the afternoon, in the thick of it, with the walls walking about. I should think that it’d confuse a homing pigeon.”\n\nHe rubs his hands together. Then he sits listening to them rub, and goes on doing it a little too long.`,
          `“They kept me on a terrace, you know, at the Court,” he says. “It was a very nice terrace. An oracle has got to be where people can find him, or how will they ask? There was a brass plate let into the floor. Two feet.” He shows you, side by side. “If one stood on it one was in. I was called for at every hour of the day and night, for five hundred years. ‘Where’s Mo Qing?’ ‘On his plate.’” He laughs. “I’ve been consulted by nineteen emperors, brother. I was never mislaid by one of them.”`,
        ],
        ask: "“It’s a silly thing to want,” says Mo Qing. “At seven hundred. Isn’t it?”",
        answers: [
          { label: "“Very. Where’s the cauldron?”", tone: "demon", reply: `“Under the washing,” he says, brightening. “It has been a disgraceful week for the instruments.” He gets up, and walks straight into the corner of the table, and stops, and feels it all over with his palm. “You moved that,” says Mo Qing. You did, by the breadth of a hand, while he was talking. He is so pleased that he can’t speak.` },
          { label: "“No. It isn’t.”", tone: "righteous", reply: `He’s silent. He puts out a hand and adjusts a teacup, that was perfectly well where it was. “You’ve a way of saying a thing like that,” Mo Qing remarks, “as if one had dropped it, and you were handing it back.” Then he slaps the table, and all four cups jump. “Fog! Fetch me the big ladle!”` },
          { label: "“Who’ll come in to get you?”", tone: "neutral", reply: `“Oh, somebody,” he says. “All of them, I expect. Hu Lin has got a whistle.” He waves it off. “I’ll only have to call.” He has talked for an hour about the going in, the walls and the fog and how thick; and now he stops, with his mouth a little open, like a man on the stairs who’s trying to think if he put out the lamp. “Somebody’s bound to,” says Mo Qing again, and reaches for his ladle.` },
        ],
      },
      needs: [
        { kind: "scroll", key: "mountainWard", qty: 2, use: "to keep the stars from leaning on me" },
        { kind: "resource", key: "bat_leather", effort: 1, use: "flaps, for the ears" },
        { kind: "dish", key: "flameberry_ribs", qty: 4, use: "twelve laundresses, who’ll be running" },
      ],
      beside: { skill: "alchemy", minutes: 20 },
      asides: [
        {
          id: "moqing_u2a",
          line: `The secret of a good fog is to stop before it’s soup. I once did one for a duchess who wished to elope. It was so thick that she eloped with the wrong man. They’ve been extremely happy. I sent a card.`,
          replies: [
            { say: "Did you foresee that?", back: `I foresaw the hat. *He sniffs the ladle.* It’s nearly always something like that. One gets the hat, and the time of day, and a feeling of jam. People think that it’s like reading a letter. It’s like finding a glove.` },
            { say: "And the first man?", back: `He married the coachman’s sister. He came to thank me for it. He walked in backwards, he was so embarrassed. No, the only one who minded was the horse.` },
          ],
        },
        {
          id: "moqing_u2b",
          line: `I tried on the flaps last night. I put them on, and I sat, and it was quiet. I’d no notion of what quiet was. I kept thinking that somebody had gone out of the room. I took them off again, and there you all were.`,
          replies: [
            { say: "We’ll be there on the day.", back: `I know you will. *He stirs, twice one way and once the other.* That’s just it, I always do know. I’m rather looking forward to not being certain. It gives you people a chance to shine.` },
            { say: "You needn’t wear them.", back: `Oh, I must. Pea came to inspect them. She shouted something rude into each of them, and I didn’t hear a word. It was only that Hu Lin fell off the wall.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "A cauldron of fog",
        start: `Low heat, brother, and don’t let it boil, or it’ll be a cloud, and we shall never get it off the ceiling. Stir as if you’d forgotten what you came in for.`,
        mid: [`Thicker. I can still smell the west.`, `Is that my hand? No? Whose is it?`, `There goes the door. I heard it go.`, `Lovely. It tastes of nothing whatever.`],
        splendid: `I can’t hear the ridge. *He has gone quite still, with the ladle dripping.* I can’t hear the pines, or the stove. Brother, say something. Ha! I thought you were on the other side!`,
        fair: `It’s a shade thin toward the south. I’ll face the other way. It’s a matter of good manners, really. One has to meet a fog halfway.`,
        poor: `It’s got lumps in it. I’ve never met a fog with lumps. Do you know, I believe that’s an improvement? I’ll be walking into them.`,
      },
      close: {
        place: FOG,
        pages: [
          `He goes in at four, with his flaps on, waving. The fog rolls down after him. For ten minutes there’s nothing but the pad of twelve laundresses running in their stockings, and the squeak of the lines. Then from somewhere in the middle there’s a shout.\n\n“I haven’t the LEAST idea where I am!” It’s the happiest voice that you ever heard. “I thought that it was east! It’s a PILLOWCASE!” Everybody cheers. Pea cheers the loudest. They can hear him blundering up and down in there for a good half-hour, saying, “Oh, no. Oh, no,” and meaning it.`,
          `Then the gong goes for supper, and there’s a messenger for you from the south gate. By the time you’re done with him it’s past ten, and you go round by the ridge to see if there’s any tea. The stove’s out. Both of the cushions are cold.\n\nYou ask at the kitchen. They thought that he’d gone to bed. You ask the porter. He supposed that he was with Hu Lin. You find Hu Lin on the stairs in her nightgown, and she looks at you with her mouth slowly opening. “But he always knows where he is,” says Hu Lin. “He’s an *oracle.* I thought he’d come out when he was ready. I said so. The farrier wanted to go in, and I *laughed.*”`,
          `The wind has dropped. The sheets hang straight down in the fog like a great many shut doors. You go in with a lantern held up over your head, and you fall over a basket, and then a prop, and at last, a long way in, over a pair of feet.\n\nHe is sitting on the grass with his back to a pole and his knees drawn up. The dew’s all over him. He has still got the flaps on. He puts up a hand, and feels your sleeve, and then your face. “Ah,” says Mo Qing. “I did call, for a bit. At about nine.” He isn’t in the least reproachful. “I expect that they were having pudding. It’s a very good maze, brother. I shouldn’t like you to think that it wasn’t.”`,
        ],
        ask: "He’s cold right through. He pats about on the grass beside him, for his dignity or his cup. It’s plain that he would like you to say that it’s nothing.",
        answers: [
          { label: "“I’ve been looking for you everywhere.”", tone: "righteous", reply: `You see it go in. You have to lift the flap, and say it over again, and he keeps quite still for it, with his head on one side, like a man who’s trying to be certain of a note.\n\n“Everywhere?” says Mo Qing. The kitchen, you say. The porter; the stairs. “Did you go up to the roof?” You were going to try there next. “Well,” he says, not very clearly. “Well. Fancy that.” He lets you give him your coat. He’d like to hear about the kitchen again.` },
          { label: "“So am I. I’ve no idea where we are.”", tone: "neutral", reply: `“Haven’t you?” He takes off one of the flaps to hear it better. You haven’t; you’ve turned round four times, and the lantern shows you a yard of wet linen in every direction. “You’re *lost,*” says Mo Qing. Seven centuries roll off his shoulders. He gets up, by way of your arm. “Don’t you worry,” he says, tucking it firmly under his own. “I’ve got you. It’s this way.”\n\nIt isn’t. It takes you until the fourth bell. You have never seen him enjoy anything half so much.` },
          { label: "Bellow for the whole mountain to get up", tone: "demon", reply: `You’ve got good lungs. It starts the dogs, and the dogs start the geese. Lamps go on all the way up the hill. “What do I tell them?” says Mo Qing in alarm. You tell him that he needn’t tell them a thing.\n\nThey come up in blankets, forty or fifty of them, and stand about on the wet grass in the lantern light. Nobody can look at him. The cook has brought what was left of the pudding. In the end Mistress Pu steps forward, and wraps him up from the neck to the ankles in one of her own dry sheets, hard, as one would do a child. “Never again,” says Mistress Pu. It isn’t clear to whom.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Pudding",
      open: {
        pages: [
          {
            by: "2c",
            say: [
              `He’s been in bed for three days with a cold, and has had callers. He says that he hasn’t told anybody. All the same, he’s got you to go through it for each of them, the kitchen, and the porter, and the stairs, and he lies there with his eyes shut and moves his lips.`,
              `He’s been in bed for three days with a cold. So have you. He sends across to ask how you’re feeling, after your dreadful experience. He has told everyone how he found you.`,
              `He’s been in bed for three days with a cold, and he hasn’t been let out of anybody’s sight. The cook brings pudding at each meal. There’s been a rota. He’s had to ask Hu Lin, very delicately, if he might be allowed to go behind a screen by himself.`,
            ],
          },
          `Nine hundred sheets have gone back upon their beds. “It’s quite right,” says Mo Qing. “The farrier had been sleeping in a tablecloth.” He sits up against his pillows, with a shawl on. He has his tapping hand on the quilt, and it’s going, very lightly, *one* two three, *one* two three.\n\n“It’s only the children,” he says. “They come and stand at the window. Pea has asked me when it’ll be back. She said it as one would about a circus.” He blows his nose. “So I had thought, a hedge. One that stays. It wouldn’t be for me. I’ve been lost, thank you, I’ve done it, and it was most interesting.”`,
          `“It ought to have a middle,” Mo Qing goes on. He says it to the quilt. “We hadn’t one. I noticed the lack. When one stops walking about, you see, one would like there to be a place that one has got to. With a bench. If there’s a bench then you’re not lost, you are only sitting down.” *One* two three. “And a bell, on a string, low down. It needn’t be large. So that if somebody were in there, and it had got late, and they didn’t care to shout.”`,
        ],
        ask: "He cocks his head at you. “It’s for the little ones,” says Mo Qing. “You do see that?”",
        answers: [
          { label: "“Of course. How big a bench?”", tone: "neutral", reply: `He gives this serious thought. “Oh, about so,” he says, and holds out his hands. It’s a fair-sized bench. It would take two men of ordinary build, or a good many children. It’d want a back to it, he believes, for the older type of child. Perhaps there might be somewhere to put down a teapot.` },
          { label: "“I see it perfectly, brother.”", tone: "righteous", reply: `“You’re very annoying,” says Mo Qing, after a time. He has turned rather pink above the shawl. He finds his handkerchief. “I’ve had five centuries of practice in saying things so that nobody could tell what I meant. Emperors used to go home and think about it for years. You’ve quite spoiled it for me.”` },
          { label: "“Hu Lin gets to do the dead ends.”", tone: "demon", reply: `There’s a crash outside the door, like somebody who has been leaning on it. “It’s only theory!” calls Hu Lin’s voice, choked. She’s in before he can answer. She has a roll of drawings under her arm, and has plainly not slept. She hasn’t looked straight at him for three days, and she doesn’t now. “I put the bench here, Master,” she says. “You can hear the kitchen from it. I went and stood there. At supper time.”` },
        ],
      },
      needs: [
        { kind: "herb", key: "frostplum", qty: 6, use: "saplings, for the corners" },
        { kind: "resource", key: "bloodvine", effort: 2, use: "a hedge that grows a foot a night" },
        { kind: "resource", key: "frost_opal", effort: 1, use: "a small bell with a long voice" },
      ],
      beside: { skill: "logging", minutes: 15 },
      asides: [
        {
          id: "moqing_u3a",
          line: `Hu Lin has asked me to teach her how one listens for a person. Not the future. Just whether they’re in. She’s been going about the mountain with her eyes shut, knocking into things. She got the porter this morning. He was asleep in the coal.`,
          replies: [
            { say: "She’s sorry, brother.", back: `I know she is. I can hear her being it, from two floors down. *He saws for a while.* I had thought of saying that it’s all right. But then I remembered being her age. I’ve asked her to carry the heavy end.` },
            { say: "How does one listen for a person?", back: `You think, “Who isn’t here?” That’s the whole of it. I’ve always done it for the stars. *The saw stops.* Four thousand of them, every night, by name. I don’t know why it’d never occurred to me to do it over dinner.` },
          ],
        },
        {
          id: "moqing_u3b",
          line: `Mistress Pu came up to look at the hedge. She walked round it. She said, “It’ll want clipping.” I said I supposed that it would. She said, “I’ve got shears.” And she went home. I’ve been turning that over for two days. Did it sound to you like anything?`,
          replies: [
            { say: "It sounded like shears.", back: `Yes. That’s what I’d thought. *He seems a little cast down. Then he perks up.* She looked back, though, at the gate. I heard the gravel turn. Nobody looks back about shears.` },
            { say: "What do the stars say?", back: `I haven’t asked them! I’ve got my hands over my ears! *He has, too, and has dropped the saw on his foot.* Don’t you dare go looking either. I’d like to walk into this one, brother, and bang my shins.` },
          ],
        },
      ],
      make: {
        kind: "garden",
        title: "Planting the walls",
        start: `A foot apart, and firm them in with your heel. Talk to them if you like. I’ve told them that they’re allowed to wander off a bit. It’s that kind of a hedge.`,
        mid: [`Not so straight! Who ever got lost in a straight line?`, `Hu Lin, that’s a horrible corner. I’m so proud.`, `This one’s on my foot. No, leave it.`, `The bench goes there. A bit left. Where one can hear them washing up.`],
        splendid: `It’s taken. All of it. I can hear it drinking. *He walks a little way in, and stops, and comes back out rather quickly.* Very good. That is VERY good. I’ll just hold your sleeve.`,
        fair: `There’s a thin place, by the second turn, where a person could cheat. We’ll leave it. Someone’s bound to be needing it one day, and he’ll think that he found it himself.`,
        poor: `It’s more of a thicket. One goes in, and then one is in it. Well, I’ve known marriages like that, and they lasted. It’ll look like something by the spring.`,
      },
      close: {
        place: FOG,
        pages: [
          `It opens on the first warm evening, and there’s squealing until dusk. Then Mistress Pu counts heads, and gets twenty-two. She counts again. It’s then you notice that you can’t see the pines. A fog has come up over the ridge, a real one, quite silently, while everybody was looking the other way. “PEA!” calls Mistress Pu, in a voice you’ve never heard from her.\n\nThey all look round at Mo Qing. He has got up off his basket with his head on one side. You watch him listen, and you see him not find it. “I can’t hear a thing,” he says. “It’s like the inside of a loaf. I haven’t any idea where she is.” And with no more fuss than that he puts down his cup and walks into it.`,
          `A quarter of an hour goes past. There’s no Pea, and no Mo Qing. “It’s all right,” somebody says. “He’ll know what he’s...” “No,” says Hu Lin. She has gone as white as the air. “He won’t. He said so. He SAID so.” And she snatches up a lantern, and fills her lungs, and screams, “MASTER!”\n\nThen they go. There’s the cook, with a ladle; there are twelve laundresses, and the farrier, and the porter with coal on his face. They go straight into the fog in every direction with their arms held out in front of them, and they’re shouting. No one has ever had to shout it before, and no two of them do it alike. “Mo Qing!” “Your Honour!” “Old man!” “MO QING!”`,
          `It’s a long time before you walk into the bench. He’s on it. Pea is in his lap, inside his coat, with only her eyes showing, and one of his fingers is in her fist. The bell hangs by his hand. He hasn’t rung it. “*Hush,*” says Mo Qing.\n\n“We’re not to answer yet,” Pea explains to you in a hoarse whisper.\n\nSo you listen. It’s coming from all round you in the white, and some of it’s a good way down the wrong side of the hill. “That’s the farrier,” he says under his breath. “He’s got it wrong, he has always thought that it was ‘Old Ming’. There’s Hu Lin. Oh, she’s lost her voice. That’s Pu.” He holds up a finger. “I don’t know who that is. Brother, I don’t *know* that man. I’ve never met him.” The cloth across his eyes is quite wet through.`,
        ],
        ask: "“One more minute,” whispers the oracle. He has hold of your sleeve. “Would it be very wicked?”",
        answers: [
          { label: "Go ten paces off, and shout for him too", tone: "demon", reply: `You feel your way back into the fog, until you’ve lost the bench. You cup your hands. “MO QING!” you roar, for all you’re worth, and hear it go off down the hill with the others.\n\nFor the space of a breath there is nothing. Then somebody makes a noise. It’s about so long. It starts out as a word, and it doesn’t manage to be one. “HERE!” it goes on, cracked right across, with the bell jangling like a runaway cart. “HERE! I’m HERE! I’m over HERE!” It’s the noise from the fish stalls. You’d know it anywhere. You run at it with your arms out, and miss, and go into the hedge.` },
          { label: "Sit down by him, and keep quiet", tone: "neutral", reply: `There’s room for you; he’d seen to that. The three of you sit in a row. “Mo Qing!” goes someone on the left, and falls over something, and swears, and gets up, and goes on. Pea has her free hand pressed over her own mouth.\n\n“I used to wonder what they’d do,” he says after some time. “It isn’t written down anywhere, you see. It’s only something that people do.” A lantern goes by, quite close, a brown smudge with a sob in it, and it doesn’t see you. He sits forward. “That’s enough,” says Mo Qing. “She’s crying.” And he takes hold of the string, and rings it as if the house were on fire.` },
          { label: "“Pea. Tell them.”", tone: "righteous", reply: `She takes her hand out of his. She climbs up on the bench, and holds on by his ear, and opens her mouth. “HE’S HERE!” bawls Pea. “I’VE GOT HIM! I FOUNDED HIM!”\n\nThere’s a second of dead silence. Then they come. They come crashing in through the hedge from every side, for no one troubles with the paths, and somebody’s lantern goes out, and there’s a ladle; and the farrier, who hasn’t yet learned to say his name, takes the oracle of nineteen emperors under the arms and picks him straight up off the ground. And Mo Qing makes a noise. It’s about so long. Pea nods. “That’s it,” she says to you. “That’s how you do it.”` },
        ],
      },
    },
  ],
  thing: {
    name: "The Maze on the Ridge",
    glyph: "迷",
    look: [
      `A hedge of bloodvine and frostplum, never quite where it was yesterday. In the middle there’s a bench with a back to it, and a small blue bell on a string that a child of four could reach.`,
      {
        by: "1c",
        say: [
          `Mistress Pu clips it on wash days. She clips a different way through each time, and doesn’t mention it.`,
          `A pair of leather ear-flaps hangs from a nail at the entrance. Nobody else’s ears are big enough.`,
          `There’s a board at the way in, with the rules, at Pea’s dictation. *You go like this. You go like this. You say oh no.*`,
        ],
      },
      `There are nine holes in the south side, in the shape of people in a hurry. He won’t have them mended.`,
    ],
    lifts: ["alchemy"],
    art: "A high mountain ridge at dusk with old pines, a thick bank of white fog drifting through a rambling living maze of dark red-leaved hedges dotted with pale blossom. Several ragged person-shaped gaps have been burst through the hedge. At the centre a broad wooden bench with a back, a teapot on its arm, and a small blue-white crystal bell hanging low on a string beside it; dropped lanterns glow in the fog on every side. No people. 16:9.",
  },
  ends: [
    "Mo Qing, oracle to nineteen emperors, was lost upon the ridge in a fog for the better part of an hour. The Sovereign shouted for him, and he answered. Those present say that they had never heard the like.",
    "Mo Qing, oracle to nineteen emperors, was lost upon the ridge in a fog for the better part of an hour. The Sovereign was found sitting with him. They had been heard to be very quiet, and have not explained it.",
    "Mo Qing, oracle to nineteen emperors, was lost upon the ridge in a fog, and was found by Pea, aged four. The farrier picked him up. The Sovereign records that the hedge will be a long time growing back.",
  ],
  later: [
    {
      who: "moqing",
      talk: {
        id: "moqing_ul_maze",
        line: "I set off for the kitchen this morning, young master, and I was four minutes late. Four! There was a search party at the end of the passage. It was the cook, with a lamp. He said that he’d only come out to look at the weather. In the passage.",
        replies: [
          { say: "You’ll never be alone again.", back: "I know, it’s dreadful. *He is beaming all over his face.* I went to the end of the garden, and somebody coughed. I may have gone round by the long way, after that. I wanted to see who’d crack first." },
          { say: "Any news of the shears?", back: "She came on Tuesday, and clipped. I held the basket. *He feels for the teapot, and misses it, and doesn’t appear to notice.* Neither of us spoke for an hour and a half. Then she said, ‘Same time next week,’ and I walked into a tree." },
        ],
      },
    },
    {
      who: "lingxiao",
      talk: {
        id: "lingxiao_ul_maze",
        line: "I’ve reviewed the matter of the oracle. Thirty-seven persons advanced into thick fog, without a line, a plan or a rendezvous. Nine went through a hedge. It breaks every rule of search. I have put it in the manual, as the example.",
        replies: [
          { say: "The example of what not to do?", back: "No. *He squares his cup.* I found my man in every search that I ever ordered. I looked it up. They were pleased to be found. None of them ever told me that he’d waited, to hear a bit more of it." },
          { say: "Did you go in, too?", back: "By the left. I called out his name and rank. Then it occurred to me that he hasn’t got a rank. So I just called the name. *A pause.* I was some way down the wrong side of the hill. He says that he heard me." },
        ],
      },
    },
  ],
};
