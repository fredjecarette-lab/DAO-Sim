// Ming Yue's undertaking: a bench that a deaf man can hear music through, for old Pan, who had the drum on the pleasure boat.
// Kept from her own files: sold at nine, the ear that never misses, lies that sound sour, the A she plucks before she opens
// her eyes, and the one tune of her own whose end she has never let anyone hear.
import type { Undertaking } from "./types";

const ROOF = { art: "halls/jade_pavilion_3", name: "The Roof of the Inner Pavilion" };
const FERRY = { art: "cities/willow_ferry", name: "Willow Ferry" };

export const UNDERTAKING_MINGYUE: Undertaking = {
  id: "mingyue",
  title: "A Bench for Old Pan",
  hook: "Ming Yue is awake before noon, and she wants you to bite a plank",
  place: ROOF,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Put Your Teeth on It",
      open: {
        pages: [
          `It’s nine in the morning and Ming Yue’s awake. A maid has come running to tell you.\n\nShe’s up on the roof with her robe buttoned one wrong, lying flat on her face on a plank. She raises a wooden spoon, hits the plank with it, listens, and sighs. “Darling, good. Come and lie down. Put your ear there. No. Not your ear.” She considers you. “Your teeth.”`,
          `You bite the end of the plank. It tastes of pine. She props the foot of her pipa on the wood beside you, and puts both hands over your ears, so that the whole morning goes out like a lamp.\n\n“Hold on,” say her lips. She puts out one bare foot and plucks a string with her toe.\n\nAnd there’s a note. It isn’t outside you at all. It’s in your jaw, and the roof of your mouth, and all down your neck, as round and gold as an egg yolk. When she takes her hands away she’s watching you like a cook.\n\n“Yes?” says Ming Yue. “*Yes?*”`,
          `What she wants is a bench. One long board, so that you’d sit at the end of it, and somebody would play, and it would come up through your bones. It’s for a deaf man.\n\n“He had the drum,” she says. “On the boat. Pan. He went deaf at forty, and Madam Rong put him off at the next landing with a copper.” She says it lightly, as one might mention some weather. “I’ve found him. He’s at Willow Ferry, I’m told. I thought I’d like him to have it back. That’s all, darling. It’s a present. One’s allowed to give presents.”\n\nShe’s strumming while she talks. The third string is flat, by a hair, and she hasn’t noticed.`,
        ],
        ask: "She points the spoon at you. “Don’t ask me why. Ask me how. Well? Are you coming to be useful?”",
        answers: [
          { label: "“Why now?”", tone: "neutral", reply: `“I *said* don’t.” She looks at the spoon. “He’ll be fifty-six. I did a sum. I don’t, as a rule.”\n\nA pigeon lands, thinks better of it, and goes. “And I dreamed that the drum stopped,” says Ming Yue. “In the middle of a number. And everybody on the deck turned round, very slowly, and looked at me.” She yawns, a beautiful one, with nothing behind it. “It’ll be the cheese. Bring a saw, would you, darling?”` },
          { label: "“Your third string’s flat.”", tone: "righteous", reply: `Her hand stops. She plucks it by itself, and you both hear it.\n\n“So it is,” says Ming Yue. She turns the peg a hair’s breadth, and tries it, and goes on sitting there with her ear bent down to it long after it’s right. “Nobody’s told me that since I was ten,” she says. “I tell *them*.” She gives you a sidelong look, not altogether comfortable. “You’ve been listening, darling. You want to be careful. You’ll start hearing things.”` },
          { label: "Bite the plank again. “Louder.”", tone: "demon", reply: `She laughs, her real one, which has a crack in it. She plays you something that’s sung in harbours, with her heel for a drum, and you lie on your stomach on the roof of the Inner Pavilion with your teeth in a plank and your eyes shut.\n\nWhen you open them there are three maids, a gardener and a visiting abbot standing at the top of the stairs.\n\n“He’s *hungry*,” Ming Yue tells them, kindly.` },
        ],
      },
      needs: [
        { kind: "resource", key: "thunder_wood", effort: 2, use: "wood that remembers a noise" },
        { kind: "resource", key: "frostfin", effort: 1, use: "glue that hums when it’s dry" },
        { kind: "resource", key: "bellflower_root", effort: 1, use: "polish. It rings when you scrub" },
      ],
      beside: { skill: "logging", minutes: 15 },
      asides: [
        {
          id: "mingyue_u1a",
          line: `Knock on that one for me. No, darling, *politely*. ...Mm. That’s somebody clearing his throat. Try his brother.`,
          replies: [
            { say: "What are you listening for?", back: `One that goes on after you’ve stopped. Most of them say “tock”, and that’s all they’ve got. You want one that says “tock... and another thing.”` },
            { say: "This one hums.", back: `*She lays her cheek on the bark, and her lips part.* Oh, he does. He was struck twice, look, there and there, and he’s never got over it. What a dear. We’ll have him. I shan’t need to teach him a thing.` },
          ],
        },
        {
          id: "mingyue_u1b",
          line: `For the last set, Pan would fold up his sleeve on the drumhead, so that the little ones could sleep. We were under the stage. You couldn’t hear it. You’d just feel somebody walking up and down in the boards, being careful.`,
          replies: [
            { say: "You slept under the stage?", back: `Four of us, like spoons in a drawer. I’ve had silk since, and I’ve had goose down, and it’s never been so good. *She yawns, and forgets to finish it.* I think it was the being careful.` },
            { say: "What was he like?", back: `Long. Brown. He’d count us in with two fingers. *She does it: one, two.* And he never smiled when he played. Not once, not at the jolly ones. I thought it was *art*, darling.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "The Long Board",
        start: `Long, slow strokes, all the way to the end, as if you were stroking a cat that you respect. I’ll count. I’m awfully good at counting. It’s the only work that I can do lying down.`,
        mid: [`There. Do you hear? He’s stopped being a tree.`, `You’re on the off-beat, darling. Stay there. I like it.`, `*She’s got her ear to the other end.* Go on. I’m having a lovely time.`, `That’s a knot. Say sorry to it, and go round.`],
        splendid: `*She breathes on it, just breathes, and at the far end the dust dances.* Oh, my darling. That’s not a bench. That’s a throat.`,
        fair: `There’s one place in the middle that buzzes, like a bee in a jar. I’ll be kind, and write it a part.`,
        poor: `It sounds like a cart going over a bridge. *She tries it again, with her head on one side.* A nice cart. Somebody’s coming home in it. It’ll do.`,
      },
      close: {
        place: FERRY,
        pages: [
          `You know him by the pole. He’s a long brown man, as bald as an egg, bringing in the last ferry of the day with hardly a ripple, and there’s a duck on the prow. He looks at the two of you, and the bench, and shakes his head, smiling, and touches his ear. *Can’t hear you.*\n\nMing Yue doesn’t say anything. She holds up two fingers, and counts him in: one, two.\n\nHis whole face comes open. “THE LITTLE FLAT ONE!” roars old Pan. A deaf man doesn’t know how loud he is. All along the marsh, birds get up.\n\n“I was *never*...” says Ming Yue faintly.`,
          `He has a wife called Suo, small and quick, who talks to him with her hands and her elbows and tells other people what he said, though all of Willow Ferry has just heard it. The bench goes down on the landing. He sits on one end, very upright, with his palms on his knees, as people sit for a barber they don’t know.\n\nMing Yue sets the foot of the pipa on the wood and shuts her eyes. It’s the closing set from the boat, slow, with the drum left out. There are gaps in it, and she waits in every one. You’re on the bench, too. It comes up through your legs and opens somewhere behind your breastbone. People have stopped on the landing with their baskets. When it’s finished nobody moves.`,
          `Pan has been nodding, with his eyebrows up. He pats the board. He looks at his wife. Her hands say something, and his say something back, and hers say *no*, and his say *I can’t help it*.\n\n“He says it’s beautiful work,” says Suo.\n\nBut he’s an honest man, and he can’t leave it there. “ONLY I NEVER LIKED IT, LOVE,” bellows old Pan, so kindly that it goes right across the river and comes back. “THE DRUM. IT WAS MY DAD’S. I NEVER LIKED IT.” He beams at her. “BEST DAY OF MY LIFE, WHEN IT STOPPED.”`,
        ],
        ask: "Ming Yue’s hand is flat on the strings. She’s still smiling. It’s been left on, like a lamp in an empty house.",
        answers: [
          { label: "“She was never flat, sir.”", tone: "demon", reply: `Suo’s hands pass it on. Pan throws back his head. “SHE WAS! TUESDAYS!”\n\n“*Tuesdays*?” says Ming Yue.\n\n“IT WAS THE FISH! SHE DIDN’T LIKE THE FISH!”\n\nSomething comes back into her face, and it’s outrage. It’s a great improvement. She argues with him about it for a quarter of an hour, through Suo’s elbows, and by the end half of the landing has taken sides. Nobody mentions the bench again until you’re leaving. He won’t hear of your carrying it home. He’s been wanting something to stand the eel tub on.` },
          { label: "Ask Pan to show you the ferry", tone: "neutral", reply: `He lights up like a house. He puts the pole into your hands and closes his own over them. The river’s in it. You can feel the drag of it, and the gravel, and something slow that Suo says is only old Granddad, the carp. “ALL DAY!” says Pan. “ALL DAY LONG! AND NOT A SOUL ASKS FOR ‘MOON ON THE RIVER’!”\n\nWhen you look round, Ming Yue’s sitting by herself at the end of the bench. She’s taken the pipa off the wood. The duck’s next to her. Neither of them is saying anything.` },
          { label: "Take her hand off the strings", tone: "righteous", reply: `It’s cold. She lets you have it, and looks at it in yours as though somebody had found it on the landing and was asking whose it was.\n\n“How lovely,” she’s saying. “How lovely for you. I’m so glad.” Every word is perfectly in tune. You’ve never heard her do that before with a lie. Pan smiles and nods, and Suo, who has two good ears, doesn’t.\n\n“You’ll stop to supper,” says Suo. “No, we must get back,” says Ming Yue. You do stop. It’s eel. She eats all of it, and praises the salt.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "The Drum Was Late",
      open: {
        pages: [
          { by: "1c", say: [
            `She’s been up before seven, three days running. The maids are frightened. She hasn’t touched the pipa. She walks round and round the roof in one slipper.\n\n“*Tuesdays*,” says Ming Yue. “The fish! I was eleven, and I was a *marvel*.” She gets as far as the corner and comes back. “That isn’t it. You know perfectly well that isn’t it. Sixteen years, darling! He LIKES it!”`,
            `She’s been up before seven, three days running. The maids are frightened. She hasn’t touched the pipa. She walks round and round the roof in one slipper.\n\n“He was so *pleased*,” says Ming Yue. “Did you see him, with that pole? And his great wet hands on yours?” She gets as far as the corner and comes back. “I’ve never seen anybody so pleased. Sixteen years, darling! He LIKES it!”`,
            `She’s been up before seven, three days running. The maids are frightened. She hasn’t touched the pipa. She walks round and round the roof in one slipper.\n\n“I told that man I was glad,” says Ming Yue, “and it came out as sweet as a nut. I didn’t know that I could do that.” She gets as far as the corner and comes back. “I’m not glad! I’m *livid*! Sixteen years, darling! He LIKES it!”`,
          ] },
          `She sits down, all at once, on the plank that was left over.\n\n“Madam Rong had an ear like a boot,” she says. “She could only tell that something was the matter. So she stood us all in a row on the deck one night, and she put her hand on my head. She’d never touched me before. ‘You’ve the ear,’ she said. ‘Who’s late?’”\n\nDown in the yard somebody’s sweeping. She waits for them to get to the end.\n\n“And I was so pleased to be asked,” says Ming Yue. “I looked right at him, darling. ‘The drum,’ I said.”`,
          `“They put him off in the morning, with his copper. He went down the plank with his hands in his sleeves. He didn’t look round. I’ve heard that plank every night for sixteen years. It’s an F.” Her voice isn’t lazy, or musical, or anything. “So I’d find him. He’d be poor. He’d put his hand on the bench, and he would weep, and I’d tell him it was me, and he’d forgive me, and then there’d be a cadence. I’d got it all written. And he’s been out on that river with a wife and a duck the whole time, having a LOVELY LIFE.”\n\nShe’s begun to laugh, and it isn’t going well. “What does one do with it, darling? I’ve built a *bench*.”`,
        ],
        ask: "She wipes her eyes on the wrong sleeve. “I’ll have to go and tell him, shan’t I? And he’ll only shout something nice.”",
        answers: [
          { label: "“Tell him. Then be as cross as you like.”", tone: "demon", reply: `“May I?” It hadn’t struck her. She tries it out. “How DARE you be happy, you dreadful old man. I have been *sad* about you. I’ve been sad about you in four *keys*.” A sweeper looks up from below.\n\nShe feels better at once. She finds the other slipper. She works on it all the way down the stairs, adding things, and by the bottom it has a refrain.` },
          { label: "“He might like to know that you minded.”", tone: "righteous", reply: `She says nothing for so long that you think she’s asleep. It has happened.\n\n“Nobody came after me,” she says then, not opening her eyes. “When I was sold. I used to listen for it. I’d have liked to hear just once that somebody had been put out.” She holds up her hand, and you pull her to her feet. She weighs very little. “All right, darling,” says Ming Yue. “Let’s go and tell that man that he was missed. He’ll hate it.”` },
          { label: "“Go and be useful first. Gut something.”", tone: "neutral", reply: `“I don’t gut,” says Ming Yue. “I’m gutted *for*.” But you’ve already picked up your boots.\n\nBo puts an apron on her without asking and sits her down at the tub. She’s so bad at it that Pan comes over to watch. He laughs until he has to go and lean on the duck’s house. Then he squats down, takes her two hands in his, knife and eel and all, and shows her: like that, love, like that. You see her look down at those hands. She’s forgotten what it was that she’d come to say.` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_lotus", effort: 2, use: "salve for Suo’s hands. They ache" },
        { kind: "resource", key: "blind_cavefish", effort: 1, use: "bait that never saw it coming" },
        { kind: "dish", key: "peach_dumplings", qty: 3, use: "one doesn’t visit empty-handed" },
      ],
      beside: { skill: "fishing", minutes: 20 },
      asides: [
        {
          id: "mingyue_u2a",
          line: `I’ve been composing that apology since I was eleven, darling. It’s in three movements. There’s a storm in the second. And he’s been perfectly happy. I’ve nowhere to PUT the storm.`,
          replies: [
            { say: "Play it anyway.", back: `To whom? *She lets the line go slack.* It’s the best thing I ever wrote, and it turns out it’s about an eel-man having a nap. ...I might give it to Chi Lian. She can always use a storm.` },
            { say: "What’s in the third?", back: `Oh, he forgives me. Eight bars, very simple, all on the low string. *She makes a face at the water.* It’s only now that I notice. I’d written his part, too. I’d never left any room for him to say, “What, love?”` },
          ],
        },
        {
          id: "mingyue_u2b",
          line: `He’s named the duck Madam Rong. She stands at the front and shouts, and she’s no idea where they’re going. Suo says she nips the rich ones. I’ve never been so reconciled to a person’s memory in my life.`,
          replies: [
            { say: "Did she nip you?", back: `She looked me up and down, darling. She walked all round me. And then she sat on my foot. *With deep satisfaction.* I’ve waited years for that woman to sit on my foot.` },
            { say: "He does seem content.", back: `It’s disgusting. He hums! He’s got no idea! He stands there with that pole, humming one note, all day long, and it’s a perfect A. I nearly fell in. *Her voice has gone odd.* It’s dead true. He can’t hear it.` },
            { say: "What does Suo think of you?", back: `She says I listen too hard. “You’ve a face like a cat at a door.” Nobody’s ever noticed it before. They always say that I look half asleep.` },
          ],
        },
      ],
      make: {
        kind: "fish",
        title: "Lines Held in the Hand",
        start: `He says there’s no float and no bell. One just holds it, like somebody’s pulse. “AND DON’T LISTEN!” he says. I’ve never had a lesson like it.`,
        mid: [`Mine’s talking to me. No. That’s weed. It’s very friendly weed.`, `Shh, darling. Oh, it doesn’t matter, does it? How strange.`, `There! Three little taps, and a long one! He’s *knocking*!`, `Shut your eyes. It’s louder.`],
        splendid: `*She’s got both hands full of eel, and her hair’s come down.* I FELT him make up his mind! Before he did it! Darling, it’s all in the *rests*!`,
        fair: `Two eels, one boot, and I missed the big one because I was listening for him. He says I’ve got to give it up. “IT’S A HABIT, LOVE,” he says.`,
        poor: `Nothing at all. I sat holding a string in the dark for an hour, and nothing whatever happened to me. *She seems to be thinking it over.* I didn’t mind it, darling.`,
      },
      close: {
        place: FERRY,
        pages: [
          `He takes you over with the last boat of the night. There’s one other passenger, a washerwoman, who goes straight to the stern, sits down at Pan’s feet, and tells him about her son. She tells him all the way across. He looks at her face, and nods now and then, and leans on his pole. On the far side she wrings his hand and goes off up the bank a good deal straighter than she came.\n\n“NOT A CLUE,” says old Pan, watching her go, with great contentment. “THEY ALL DO IT. I THINK IT’S THAT IT DOESN’T GO ANYWHERE.”`,
          `He pushes off. In the middle of the river, where there’s nothing but the lamp and the dark, Ming Yue gets up and goes and stands in front of him.\n\nBo’s at home. There’s nobody to do the hands. She has to say it to his face, slowly, with her mouth.\n\n*It was me. I told her. I said, the drum.*\n\nHe frowns, and bends closer. She says it again. You’ve heard her sing for kings, and her voice never shook. There’s hardly any voice in it at all now, and it makes no difference to him. He’s reading her lips. You see him get to the end of it.\n\nHe lifts the pole out of the water, and lets the boat drift.`,
          `“I KNOW,” says Pan. Then he sees her flinch, and he tries to say it smaller, feeling for the size of it, like a man lowering something on a rope. “I know, love. I was stood there. I’d been late a month. On *purpose*. I was trying to get put off! I came in late on the ‘Willows’. I came in late on the ‘Moon’. I dropped a stick in the captain’s soup! Nobody noticed! I thought, I’ll be here till I die. And then there’s this scrap with her hair in a knot, and she pipes up...” He hits the rail for joy. “THE DRUM! I could’ve KISSED you! I’d a copper in my hand, and I was on dry land, and I never had to hear that tune again. D’YOU KNOW WHAT I DID? I BOUGHT A BUN!”`,
          `The boat turns slowly round. The duck’s asleep.\n\n“A bun,” says Ming Yue.\n\nShe sits down on an eel tub. She looks like someone who’s been leaning on a door for sixteen years, and it’s been opened from the other side. Pan watches her with his head tilted. He may have no ears, but for years now people have been telling him things, and he’s had to get it all off their faces.\n\n“That bench,” he says. He’s got it almost down to a whisper. “I don’t need it, love. You knew I wouldn’t. Who’s it *for*?”`,
        ],
        ask: "She doesn’t answer. One hand has gone up to her ear, the way you’d check on a sleeping child. She doesn’t know that she’s done it.",
        answers: [
          { label: "“It’s for her.”", tone: "righteous", reply: `You say it to Pan, with your mouth, so that he’ll see. He nods. He isn’t surprised.\n\n“One day I’ll wake up,” says Ming Yue to the lamp, “and I’ll pluck it, and there’ll only be a string, moving.” She’s still holding on to her ear. “I know it’s silly, darling. It isn’t happening. I listen for it. I listen for it not being there.”\n\n“IT’S ALL RIGHT, YOU KNOW,” says old Pan, forgetting. It comes back off both banks. *You know. You know.* “IT’S ONLY QUIET.”` },
          { label: "“What sort of bun was it?”", tone: "demon", reply: `It was sesame. It was still hot. He’d had nothing for breakfast, and he sat down on a bollard, and there was a woman there mending a net who told him he had seeds on his chin. He didn’t hear her. She showed him. He’s been married to her for fifteen years.\n\nIt’s a long story, and he does all of it, with the bollard. By the end Ming Yue’s laughing. She’s taken her hand down from her ear and is looking at it.\n\n“Mine,” she tells you, a good while later, on the road. “The bench. It’s for me, of course. Thank you for asking about the bun.”` },
          { label: "Lay your hand over hers, on her ear", tone: "neutral", reply: `So she finds out where it is.\n\nShe holds quite still under your palm. You can’t think what she hears in there: your blood, probably, going round. It seems to be enough to be going on with. “You’re in E,” she says at last, and leans.\n\nPan looks at the two of you by the lamp. He doesn’t say anything, at any size. He puts the pole back in, so softly that the duck doesn’t wake, and he takes the long way over to the landing.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Only Quiet",
      open: {
        pages: [
          `The bench has come back to the mountain on an eel cart. It’s been stood on, and it’s been chopped on, and one of its legs is a different length. Tied to it is a small parcel. There are two lumps of wax in it, and a card, in letters an inch high.\n\nONE DAY. NOON TO LAMPS. THEN YOU’LL KNOW WHERE THE WALLS ARE. PAN. P.S. DON’T LET HER TALK.\n\nMing Yue has set the wax out in front of her on a saucer. She’s walking round it.`,
          { by: "2c", say: [
            `“You told him it was for me,” she says. “I was so cross, darling, and I went to bed cross, and I slept until four in the afternoon. Not a plank. Nothing.” She prods one of the lumps with a fingertip. “So he may be right about the rest of it.”`,
            `“I’ve been thinking about that bun,” she says. “He was on that bollard, and he couldn’t hear a thing, and it was all over. And that was when somebody told him he’d seeds on his chin.” She prods one of the lumps with a fingertip. “I’d never have thought of it as a thing that has a *next day*.”`,
            `“I’ve been trying it with your hand,” she says. “You didn’t know. When you’re reading, and I lie on that side.” She prods one of the lumps with a fingertip. “It’s very nice in there. But you do go away, darling. You’re always getting up to rule things.”`,
          ] },
          `She sits down on the bench, and it rocks.\n\n“I know who’s on the stairs by their knees,” says Ming Yue. “I know when Cook’s been crying. I know if you’re coming to see me, or only coming up here to think. I’ve been like that since before I could walk. If it stopped...” She makes a small tidy gesture, like someone closing a lid. “There’d only be a lazy woman on a roof.”\n\nThe wax sits on its saucer. “I’d like to do it here,” she says. “And I should like you to be on the other end.”`,
        ],
        ask: "She picks up the lumps and weighs them, one in each palm. “What do I do, darling, if I don’t like it?”",
        answers: [
          { label: "“Pull my sleeve. I’ll have them out.”", tone: "righteous", reply: `She looks at your sleeve. She takes a pinch of it, to see, and lets go, and takes it again. “It’s a good sleeve,” she says. “It’s got a nice low rustle. I shan’t be able to hear that.”\n\nThen she goes and finds a needle, and yawning, not very straight, she stitches a bit of red thread to the cuff, so she’ll know where to pull. It’s still there. You’ve had it pointed out to you by ambassadors.` },
          { label: "“Then I’ll put some in as well.”", tone: "neutral", reply: `“Both of us?” Slowly, she starts to smile. “We’d walk into things. Nobody would be in charge. Somebody might declare war, darling, and we’d *wave* at them.”\n\nShe breaks each lump carefully in half, and rolls them on her knee, warm, four small balls in a row. She holds one up against the side of your head and squints. “You’ve very well-made ears,” she says. “I’ve never looked. I’ve only ever thought about what goes in.”` },
          { label: "“Shout. You’ll have no idea how loud.”", tone: "demon", reply: `“I *shan’t*, shall I?” It’s plainly the first nice thing she’s heard about it. “I’ve been in tune since I was four. I’ve never bellowed. I might be *dreadful*.”\n\nShe goes to the edge of the roof to try it first with her ears open, and draws a huge breath. What comes out is a perfect ringing G. Down in the yard two people stop to applaud.\n\n“You see what I have to live with?” says Ming Yue bitterly.` },
        ],
      },
      needs: [
        { kind: "resource", key: "wutong_wood", effort: 1, use: "a new leg. He chopped eels on it" },
        { kind: "resource", key: "bloodvine", effort: 2, use: "wax, from under the bark" },
        { kind: "dish", key: "still_heart_tea", qty: 2, use: "for nerves. Hers and yours" },
      ],
      beside: { skill: "foraging", minutes: 25 },
      asides: [
        {
          id: "mingyue_u3a",
          line: `I’ve been practising with one ear. The left. You come out rather flat on that side, darling. I don’t say it to wound you. It’s like finding out that somebody’s got a profile.`,
          replies: [
            { say: "And how’s my profile?", back: `Stubborn. *She puts a finger in the ear, takes it out, and puts it in.* On. Off. On. ...I’ve just made you say “profile” as if you were at the bottom of a well. I could do this all day.` },
            { say: "Are you frightened?", back: `Of course I am. I’ve picked the same leaf four times. *She does it a fifth.* Suo says one always thinks it’ll be like the dark. She says it’s more like snow. I’m holding on to that. I’m quite fond of snow.` },
          ],
        },
        {
          id: "mingyue_u3b",
          line: `Pan’s taught me six words, with the hands. Look. That’s “eel”. That’s “shut up”. That’s “thank you”, and that’s “thank you, but shut up”. He says you can run a marriage on those.`,
          replies: [
            { say: "What’s the fifth?", back: `“Mind the duck.” *She does it. It’s extremely clear.* I’ve used it twice since breakfast. Everyone minds, darling. They’ve no idea what, but they mind it.` },
            { say: "And the sixth?", back: `Ah. *Her hands have gone back in her lap.* That one he does to Suo, when he ties up at night. Only little. I wasn’t supposed to be looking. I made him show me. I’ll tell you what it is when I’ve earned it.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "The Wax Goes In",
        start: `Breathe with me, darling. In, and out. I’ll do it on the fourth. Don’t let me talk. I’ll talk. I always... *And in it goes.*`,
        mid: [`Oh. *Oh.*`, `AM I SHOUTING?`, `I can hear my own blood. It’s in three-four time. How *vulgar*.`, `Don’t go anywhere. No, you may blink. I can see you blinking. It’s lovely.`],
        splendid: `*Her shoulders have come down, as if somebody had cut a string.* IT IS LIKE SNOW. DARLING. WHY ARE YOU LAUGHING? WHAT DID I SAY?`,
        fair: `I’M ALL RIGHT. *She isn’t, quite. She has hold of the bench on both sides.* I’M JUST GOING TO SIT HERE AND LOOK AT YOU UNTIL IT’S ORDINARY.`,
        poor: `I DON’T CARE FOR IT. *She’s got hold of you by the front of your robe. She doesn’t take the wax out.* DON’T ANSWER. I CAN’T HEAR YOU. STAY THERE.`,
      },
      close: {
        pages: [
          { by: "3o", say: [
            `She pulls your sleeve once, at the top of the stairs. She can’t tell if there’s anyone coming up. You show her with your fingers: *nobody*. She thinks about that, and goes down them by herself, one hand on the wall.\n\nAfter that there’s no holding her. She stops dead in the yard to watch a maid singing at the well. She’s heard that girl every day for a year. “SHE GOES UP ON HER TOES!” Ming Yue tells you, and everybody. “FOR THE HIGH ONES! LOOK!” She walks into a cart. She spends an hour looking at rain.`,
            `So there are two of you. You meet at the top of the stairs, neither able to tell if there’s anybody coming up, and bow each other down them like two dowagers. You’re both nearly run over by a cart. Somebody seems to be asking you something about a treaty, and you mind the duck at him.\n\nIn the yard she catches your arm. A maid’s singing at the well. She’s heard that girl every day for a year. “SHE GOES UP ON HER TOES!” Ming Yue bellows into your face. You can’t hear her either. You look, and you see it. She does. For the high ones.`,
            `She shouts all afternoon. She shouts “GOOD MORNING” at a goat. She shouts, “I THINK HE’S IN LOVE WITH HER,” in the middle of the outer court, about two people who had been keeping it very quiet. It’s a splendid, rough, untidy voice, all elbows, and nobody’s ever paid for it.\n\nBy the well she stops. A maid is singing there. She’s heard that girl every day for a year. “SHE GOES UP ON HER TOES!” roars Ming Yue. “FOR THE HIGH ONES! I NEVER KNEW! DARLING, LOOK!” The maid has stopped, naturally. Ming Yue begs her, with both hands, to go on.`,
          ] },
          `At dusk old Pan climbs up to the roof, to inspect her. He’s brought the duck. He sits down on one end of the bench, out of politeness, and puts a palm on it.\n\nMing Yue sits down at the other with the pipa’s foot on the wood, and her ears stopped, and plays the closing set from the boat. She can’t hear a note. You see her find out that it’s coming up to her through the board. She goes pink. She leaves the gaps where the drum was, from habit.\n\nAnd in the first of them there are two taps.\n\nPan’s looking at the view. He’s thinking about eels. His fingers are doing it by themselves. In the second verse he scowls. “YOU’RE RUSHING,” says old Pan, and then he looks down and sees his hand.\n\n“TELL NOBODY,” he says.`,
          `The lamps are lit. He’s gone home, with the duck under his arm. She might take the wax out now, and she hasn’t.\n\nThen she does, one and then the other, and winces, because somebody’s dropped a pan four courtyards off. She listens to the whole mountain for a bit, with her head tilted, like a woman counting her children. And then she holds the wax out to you. “Your turn, darling,” says Ming Yue.\n\nShe puts it in with her thumbs. The world goes out. She sits down on the bench behind you, so that you’re back to back.`,
          `You feel her take a breath. Then it begins, low, in the wood and in your spine. It’s slow, and a bit crooked, like water under a hull at dawn, and you know what it is. It’s hers. It’s the only one that nobody ever asked her for, and she always breaks off in the middle. She’s never let anyone hear the end.\n\nShe sings you the end. You can’t hear it. It goes up you like warmth up a wall.\n\nWhen it’s over she doesn’t move. She says something. You feel that, too: it’s short, and the last word’s longer than the rest. You turn round. She isn’t looking at you. But her hands are doing something in her lap, only little, about the height of her ribs. It’s none of the five that you know.`,
        ],
        ask: "You take out the wax. The night comes back in, frogs and all. “Did you get that, darling?” asks Ming Yue, of the pond.",
        answers: [
          { label: "“Every word.”", tone: "demon", reply: `It’s a barefaced lie, and it must be as sour as a quince. You watch it reach her. She turns round.\n\n“Oh, that’s *horrible*,” says Ming Yue. She’s lit up from end to end. “That’s the worst note I ever heard. Do it again.”\n\n“Every single word,” you say, and she puts both hands over her face, and shakes, and leans over until her forehead’s against your chest. “Liar,” she says into your collar. “Liar, liar. I’m not telling you. You’ll have to go to your grave.” She sounds as happy as a duck.` },
          { label: "Make the sixth sign back to her", tone: "righteous", reply: `You aren’t sure of it. You think the left hand was underneath. You do it small, where she’d done it, at about the height of your ribs.\n\nShe hears everything: she always has. She’s got nothing at all to do with this but look. She looks at your hands until they’ve finished.\n\n“You’ve told me that you’ve lost an eel,” says Ming Yue. Her voice has gone. She takes hold of your fingers, moves one of them over, and turns the left hand up. “*There*,” she says. “Now say it again.”` },
          { label: "“No. Say it again. I’ll put them back in.”", tone: "neutral", reply: `She laughs, with the crack in it. But when you’ve got the wax in she does say it. She says it a good many times. You feel it in your back, now quick and now slow, once with a trill on it, and once so softly that it might only have been her breathing.\n\nYou lose count. The frogs go on without you. At some point the short one and the long one stop, and there’s a weight on your shoulder, and it’s only when you turn your head that you find she’s gone to sleep.\n\nIt isn’t even midnight. You’ve never known her do it in the dark before.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Listening Bench",
    glyph: "琴",
    look: [
      `One long board of lightning-struck wood on the roof, with three legs that match and one that doesn’t. Sit at the end of it while somebody plays, and put your fingers in your ears. There are some knife marks. They smell of eel in wet weather.`,
      { by: "2c", say: [
        `Under the seat, burned in with a hot wire: FOR HER. It’s in letters an inch high.`,
        `Under the seat there’s a sesame seed, varnished in. She won’t say how it got there.`,
        `The wood’s worn darker at one end, where two people can fit if they don’t mind being close.`,
      ] },
      { by: "3c", say: [
        `She still plucks the A of a morning. But she’s been known to open her eyes first, and look about, and take her time.`,
        `Half of the kitchen can say “mind the duck” by now. The sixth word she’s kept back. She does it across crowded rooms.`,
        `She keeps the wax in a saucer by the lamp. Some nights the saucer’s empty, and she’s asleep before the frogs.`,
      ] },
    ],
    lifts: ["logging"],
    art: "A long low bench made of one plank of dark lightning-struck wood on a moonlit pavilion rooftop, its fourth leg paler than the others, a pipa resting with its foot on the board, a saucer with two small balls of wax and a lit paper lamp beside it, a pair of slippers left at one end, faint knife marks in the wood, a sleepy white duck on the tiles; a lotus pond and quiet courtyards below, ripples of soft gold light running along the grain as if the wood were singing. Dreamy painterly xianxia illustration, no people, 16:9.",
  },
  ends: [
    `Ming Yue built a bench for a deaf drummer, to make up for a word she had said at eleven, and found that he’d been late on purpose. She sang the end of her own song through it on the roof. The Sovereign claimed to have caught every word.`,
    `Ming Yue built a bench for a deaf drummer, to make up for a word she had said at eleven, and found that he’d been late on purpose. She sang the end of her own song through it on the roof. The Sovereign answered with his hands, and got one finger wrong.`,
    `Ming Yue built a bench for a deaf drummer, to make up for a word she had said at eleven, and found that he’d been late on purpose. She sang the end of her own song through it on the roof, and fell asleep before midnight, in the dark.`,
  ],
  later: [
    {
      who: "mingyue",
      talk: {
        id: "mingyue_ul_pan",
        line: `Pan’s built one. He says he hasn’t. Suo says it’s been across the bow of the ferry since Tuesday, darling, and that he sits on the end of it while she sings, looking at the sky, like a man who’s only waiting for the rain to stop.`,
        replies: [
          { say: "I thought he liked the quiet.", back: `So he does. He says it isn’t music, it’s only Suo. *She’s smiling with her eyes shut.* She sings like a gate. He’s never been told. I shan’t be the one to do it.` },
          { say: "Does he keep time?", back: `Two fingers, on the rail. He’s late on every single beat. Suo says it’s his way of showing that nobody’s making him.` },
        ],
      },
    },
    {
      who: "sutang",
      talk: {
        id: "sutang_ul_duck",
        line: `Ming Yue was asleep at MIDNIGHT! I went up with her tea, like always, and she was lying there with her mouth open, in the dark! I thought she’d died! I stood there holding a mirror, Sect Master! And then she said, “Mind the duck.”`,
        replies: [
          { say: "And did you?", back: `I looked all over for it! *She drops her voice.* And between you and me, they’re all at it now. Cook does the hands. I got told to shut up yesterday from right across the yard, ever so politely, by a man with a ladder.` },
          { say: "Do you know what the sixth one is?", back: `She won’t say! I’ve offered her nine cups! But I’ve seen her do it. She did it at supper, down by her plate, tiny, when you’d got your back turned. I’m not telling you what I think. My face is. I can’t help my face.` },
        ],
      },
    },
    {
      who: "mingyue",
      talk: {
        id: "mingyue_ul_storm",
        line: `I found a home for my storm, darling. The second movement. I played it in the lower village, with no title. And an old man came up to me afterwards and said, “That’s exactly how it was with the roof.”`,
        replies: [
          { say: "What roof?", back: `I haven’t the least idea. He cried like a gutter. Sixteen years I’d been thinking it was about me. *She stretches.* It’s a great relief. One can carry a thing so much more easily when it turns out to be somebody’s roof.` },
          { say: "And the third movement?", back: `I’ve cut it. All that forgiving. I’ve put in eight bars of somebody eating a bun. *She plays it on the edge of whatever’s nearest, with two fingers. It’s very cheerful, and there’s a rest in it for the seeds.*` },
        ],
      },
    },
  ],
};
