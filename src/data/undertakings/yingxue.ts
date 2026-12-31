// Ying Xue's undertaking: a door that opens from both sides. Kept from her own files: the tomb door she held shut with her
// brother Lu knocking on the far side of it, that she can't sit behind a closed one since, the eleven she took off their hinges
// at the Citadel in her feud with the Queen's chamberlain, the lodge by the Gate, Dumpling the pup and Cricket the stable boy.
import type { Undertaking } from "./types";

const RIDGE = { art: "zones/frostveil_steppe", name: "The North Ridge" };
const LODGE = { art: "seasons/winter", name: "The Lodge by the Gate" };

export const UNDERTAKING_YINGXUE: Undertaking = {
  id: "yingxue",
  title: "The Twelfth Door",
  hook: "There’s a door standing on the north ridge, and no house",
  place: RIDGE,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Nine Breaths",
      open: {
        pages: [
          `There’s a doorframe on the north ridge. Two posts, a lintel, nothing round it but sky. A good deal of splintered plank is lying about in the snow.\n\nYing Xue’s sitting on a rock with her back to it, picking bits of wood out of her sleeve. She doesn’t turn her head. “You had fish,” she says. “Sit down.”\n\nYou sit. The wind goes through the frame, and out at the other side.`,
          `“Pup’s got a cough,” she says after a while.\n\nShe took the door off her lodge the week that she moved in. Everybody knows it. Snow blows in over the sill, and she sleeps in her furs beside the brazier and says she likes the air. But Dumpling’s the size of a loaf. Yesterday there was ice in his bowl, and he was standing in it. “He ought to be shut in,” says Ying Xue. “Nights. So I hung a door. Got in with him. Shut it.” She pulls out a splinter as long as a finger, and looks at it. “Nine breaths. Then I left.”\n\n“That’s what this is?”\n\n“Didn’t stop to open it.”`,
          `She’s told you about the tomb once. She held the stone shut, with a star-beast coming, and her brother Lu was on the wrong side of it. He was knocking. She’s never told you more than that, and she doesn’t now.\n\n“Tomb doors only work from one side,” she says to the splinter. “That’s what’s the matter with them. I want one that works from both. Anyone who’s in can get out. Anyone who’s out can get in. No bar. And I’ll practise. Up here first.” The tip of her nose is red. “If you tell Hua Qian, I’ll put a trout in your bed.”`,
        ],
        ask: "She gets up, and walks round the frame, and looks at you through it. “Never built anything that shuts,” says Ying Xue. “Where do you start?”",
        answers: [
          { label: "“With it open.”", tone: "righteous", reply: `She thinks about that. She steps through, from her side to yours, and back.\n\n“Open,” she says. “Then a bit less open. Then a bit less.” It’s how you get a wild thing to take meat, and she knows it, and she gives you a look to say that she knows it. But she’s picked up the measuring cord. “Hold that end, Big Cat. If you say ‘good girl’, I’ll bite.”` },
          { label: "“Which way did you leave?”", tone: "demon", reply: `“Through.” She points out the line of it. There’s a hole in the drift some way off that’s very much her shape, with a smaller one beside it, the shape of a loaf. “He came too,” she says. “Thought it was a game.”\n\nYou go and look at the hole. It’s a good four paces. You tell her that you’ve seen siege engines do worse. “Rotten wood,” says Ying Xue; but something has let go in her shoulders, and she kicks a bit of plank across to you. “Get better wood.”` },
          { label: "Stand on the other side", tone: "neutral", reply: `You go round, and stand where the wind’s coming from. So there you are, one on each side of a door that isn’t there.\n\nShe looks at your boots. She looks at your hands, and your face, as she’d look over a slope before she crossed it. “That’d do,” she says at last. “If it was you.” Then she clears her throat, and spits, and asks you what you know about hinges, and it turns out that neither of you knows a thing.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ironwood", effort: 2, use: "planks she can’t leave through" },
        { kind: "resource", key: "lodestone", effort: 1, use: "a latch that lifts from either side" },
        { kind: "resource", key: "frostfin", effort: 1, use: "for Dumpling, who’s overseeing it" },
      ],
      beside: { skill: "fishing", minutes: 15 },
      asides: [
        {
          id: "yingxue_u1a",
          line: `Sleep in the open, you hear it all. Fox. Snow coming off a branch. Someone’s boots, a li off. Get behind a door and there’s nothing. Just you, breathing. People LIKE that?`,
          replies: [
            { say: "They call it peace and quiet.", back: `Quiet’s when something’s about to jump on you. *She watches her line.* Ask any hare.` },
            { say: "You’d hear Dumpling.", back: `Snores, that one. Like a small saw. *A sniff.* Hm. That’s true. Hadn’t counted him.` },
          ],
        },
        {
          id: "yingxue_u1b",
          line: `Had eleven doors at the Citadel. One after another. Queen’s chamberlain kept shutting them on me, so I kept taking them off. Put the last one in his bath. He’d gone and folded a towel on it.`,
          replies: [
            { say: "Why did he keep shutting them?", back: `Because he’s a chamberlain. They shut things. *She pulls in the line, frowning.* Never saw him do it, though. Not once. I’d go to sleep and it was open. Some mornings I’d wake up and it wasn’t.` },
            { say: "Who won?", back: `Eleven to none. *She lands it and knocks it on the head, not unkindly.* He sent me a bill. I ate it. He sent the next one on tougher paper.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "A plank at a time",
        start: `Thick. Then no thicker than that. I want to be able to hear through it. You cut, I’ll smell it. Bad wood’s got a smell.`,
        mid: [`Not that one. That one’s sulking.`, `Pup’s on the plank. Cut round him.`, `Wind’s turned. Cut faster.`, `That’s straight. Didn’t know you could do straight.`],
        splendid: `Put my shoulder to it. Didn’t give. Put it harder. *She rubs the shoulder.* Good. Hate it. That’s a door, Big Cat.`,
        fair: `Gap at the bottom. You can see boots. Leave it. I’d like to be able to see boots.`,
        poor: `It’s got a twist in it. Like a hound listening. It shuts, if you lean on it, and you swear. I can do both of those.`,
      },
      close: {
        pages: [
          `She practises at dawn, when there’s nobody about. Open. A bit less open. By the end of the week there’s a queue.\n\nIt was a wood-cutter who began it. He’d come over the ridge, and there was a door, and so he wiped his feet and went through. He had a good day after that. He told people. Now there’s a line of them every morning, all down the slope, stamping in the cold: maids, carters, two junior alchemists, a bride. They could walk round it. There’s the whole of the sky to walk round it in. Nobody does.`,
          `“’Morning,” they say to her, and go through, and shut it after them, nicely, because they’ve been brought up. *Click*, says the lodestone. Cricket from the stables is on his fortieth time. An old woman stops halfway, and asks if this is the way in or the way out.\n\nYing Xue looks at you. She looks at the door for some time. “Both,” she says.\n\n“Ah,” says the old woman, as if that explained a good deal, and pulls it to behind her.`,
          `When the last of them has gone down to breakfast, she gets up off her rock. She goes through it. And she takes hold of the edge, and shuts it. *Click.* She’s on the north side of it, and you’re on the south. All that you can see is her boots, underneath.\n\nThere’s wind, and sky, and a crow. You count. Nine breaths. Ten. The boots have turned round. She’s put her back against it.\n\n“Fourteen,” says her voice. It isn’t quite steady. “There isn’t an inside. That’s why. It’s only a plank with a lot of weather.”`,
        ],
        ask: "The crow goes over. “Big Cat,” says the door. “Which side am I on?”",
        answers: [
          { label: "“The same one as me.”", tone: "righteous", reply: `Nothing, for a breath or two. The boots don’t move.\n\n“You’re on the other one,” says the voice. You tell her that it’s a ridge. You sit down in the snow, and lean back on the planks. After a time there’s a small jolt as she slides down hers. You can feel it through the wood when she breathes. She gets to thirty. Then Dumpling comes round the edge of it, from her side to yours, and looks at the two of you in open contempt.` },
          { label: "Knock on it", tone: "neutral", reply: `You rap on it with a knuckle, twice, not thinking.\n\nThe boots go absolutely still. You could kick yourself. You start to say so. “No,” says Ying Xue, through the wood. “Don’t stop.” You knock again. You go on doing it. “It was never the knocking,” she says. It’s flat, and quick, and you can only just hear it. “It was when it left off.” So you sit there with the snow soaking through your robe, and knock, until she’s got to thirty, and opens it herself.` },
          { label: "“The wrong one. Breakfast’s over here.”", tone: "demon", reply: `“What is it?” Fish, you say. “What sort?” The sort that you caught. You describe it. You go into some detail about the skin.\n\nTwenty-two, she gets to. Twenty-six. “You’re doing that on purpose,” says the door. Thirty; and the latch clicks, and she comes through it at a walk, very upright. She takes the whole of the fish out of your hand. “Thirty,” she says with her mouth full. “Could’ve done forty. You said crispy.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "The Chamberlain’s Bill",
      open: {
        place: LODGE,
        pages: [
          `A sledge comes up from the north, at a walk. The man who’s driving it is seventy, and thin, and perfectly clean. He has icicles in his moustache, and he’s wearing white gloves. He gets down. He looks for something to knock on, and there isn’t anything, so he knocks upon the post.\n\n“Miss Ying,” he says.\n\nThere’s a sound out of the back of the lodge that you’ve only ever heard from the pup.\n\n“Chamberlain Kong,” says Ying Xue.`,
          `There are eleven doors on the sledge. Every one has been mended, planed, waxed, and given a number. There’s a bill. It’s seven pages long, with an entry on the third for *one towel*. “I had thought,” says Chamberlain Kong, “that since you’re now settled, you might care to choose one.”\n\n“Got my own.”\n\n“So I see.” She’s brought it down from the ridge. It’s leaning on the wall, waiting to be hung, and he goes over it, up and down, with one gloved finger. He looks at the finger. “And who’s responsible for these hinges?” says Chamberlain Kong. “A blacksmith? Or a grudge?”`,
          `He’s to be here for a week, for the Queen’s letters. The gatehouse has got a feather bed. But it’s guest-right in the north that you sleep at the hearth of whoever you’ve wronged, or been wronged by; and they stand there with the brazier between them, both of them too stiff-necked to be the one who forgets it.\n\n“Bed’s there,” says Ying Xue. “No door.”\n\n“I had observed it,” says Chamberlain Kong. He folds up his coat, exactly in four.`,
        ],
        ask: "She gets you outside by the belt. “Seven nights,” she says, between her teeth. “With HIM. What do I do?”",
        answers: [
          { label: "“Feed him. He’s come a long way.”", tone: "righteous", reply: `She feeds him as you’d feed a trap. He gets the good end of the hare, all the same. He takes his gloves off to eat it, and lays them side by side, and you see her notice that all the knuckles are swollen, and that it takes him two goes to pick up the cup.\n\n“It wants salt,” says Chamberlain Kong. “You want salt,” says Ying Xue. She shoves it across the hearth with her foot. As far as you can tell, both of them are enjoying themselves more than they have in months.` },
          { label: "“Let him mend the hinges.”", tone: "neutral", reply: `“He’d only do it properly,” she says with loathing.\n\nHe does it on his knees on a folded cloth, with a very small hammer. She stands over him, and tells him it’s crooked. He says that it’s she who is crooked. By suppertime they’ve got one of the pins in, and haven’t agreed on a single thing; and Dumpling has gone to sleep inside the chamberlain’s hat. Neither of them has remarked on it. You see each of them see that the other has seen.` },
          { label: "“Steal his gloves.”", tone: "demon", reply: `Her face goes blank and holy with joy.\n\nThey’re gone by morning. Chamberlain Kong puts on another pair. Those are gone by the evening, and he puts on another. He’s brought nine. “One learns,” he says, buttoning. On the fourth day she finds all eleven of her left boots in a neat row on the roof, polished. She stands there looking up at them, with the snow falling on her face. “Two winters I missed that old goat,” says Ying Xue, “and I never knew what it was.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "starsteel", effort: 1, use: "hinges that swing both ways" },
        { kind: "resource", key: "immortal_wood", effort: 2, use: "a sill that won’t lift with frost" },
        { kind: "dish", key: "millet_cakes", qty: 4, use: "guest-right. Even for him" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "yingxue_u2a",
          line: `He irons his socks. Watched him. Hot stone, in a cloth. Did mine while he was at it. Didn’t ask me. *She holds out a foot, outraged.* Feel that. It’s got a CREASE.`,
          replies: [
            { say: "Is it comfortable?", back: `That’s not the point. *A pause, and another chip of rock.* Yes. It’s like standing on bread. If you tell him that, I’ll have to leave the mountain.` },
            { say: "Do something for him.", back: `Did. Greased his boots. With the bad grease. *Sniff.* Started with the bad grease. Used the good. His feet are cold. You can hear it, he puts them down like an old horse.` },
          ],
        },
        {
          id: "yingxue_u2b",
          line: `Something’s wrong in the lodge. Six nights. It’s warmer than it should be. I go off, and the wind’s in the north, coming straight in. I wake up, there’s no snow on the floor. Wind doesn’t miss.`,
          replies: [
            { say: "Any tracks?", back: `None. That’s what’s wrong. Somebody’s swept. *Her eyes have gone narrow and yellow.* Who sweeps?` },
            { say: "Perhaps you’re dreaming.", back: `I don’t dream about floors. *She sniffs her own cuff.* There’s candle. Tallow, with a bit of clove in it. I know that. I knew it at the Citadel. Can’t place it.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Hinges, with two opinions",
        start: `Kong’s drawn it. It’s got measurements. Says they’ve to swing in AND out, and not squeal. I want them to squeal a bit. You hit it. We’ll argue.`,
        mid: [`“A hair thinner, Miss Ying.” “Your FACE is a hair thinner.”`, `Don’t look at him. Look at me. Hit it there.`, `He’s right. Hate that. Do what he said.`, `Swings. Do it again. ...Do it again.`],
        splendid: `One finger. Look. In. Out. You could open that with your nose. Pup just did. Kong’s got something in his eye. Won’t say what.`,
        fair: `Bit stiff, coming in. Kong says that they’ll ease. Kong says that everything does. Told him to speak for himself.`,
        poor: `It groans like an old dog getting up. Kong’s gone outside to be alone. I like it. You’d know somebody was there.`,
      },
      close: {
        place: LODGE,
        pages: [
          `You wake because the wind’s stopped. It’s the dead of the night. You’d sat up late with the two of them, bickering over hinges, and dropped off by the brazier in your cloak.\n\nIt hasn’t stopped. You can hear it, howling down off the pass. It isn’t coming in. Chamberlain Kong’s standing in the empty doorway in his nightshirt. He’s got a candle. He’s lifted number eleven off the pile, and set it up across the gap, and since there’s nothing yet to hang it from, he’s holding it there. He has his back against it. The snow’s hissing on the other side.`,
          `He sees that you’re awake. He lays one finger on his moustache.\n\n“It comes round to the north about the third hour,” he says, just above his breath. “It comes straight down that passage. She throws her furs off, you know. She always has, she sleeps like a child of four. One shuts it when she’s gone off. And one opens it again at five, before she wakes, because she can’t bear it shut. It’s a simple enough matter.” His bare feet are blue. “I did it at the Citadel for two winters. But I’m not as young as I was. There were mornings when I overslept.”\n\n“How many?” you ask him; although you know.\n\n“Eleven,” says Chamberlain Kong.`,
          `“You might have told her,” you say.\n\n“It would have been impertinent,” says the chamberlain. “She’d lost her brother.” He shifts his shoulders. The gusts are knocking him forward, an inch at a time, and he keeps on putting himself back. “Besides, I rather think it did her good to have somebody to be angry with. She used to come down to breakfast.”\n\nOn the far side of the brazier the heap of furs hasn’t stirred. There’s one eye open in it. It’s amber, and very bright, and it has been open for some time.`,
        ],
        ask: "She’s looking at you over the coals. She doesn’t make a sound. Her lips shape it: *What do I DO?*",
        answers: [
          { label: "Shake your head: let him finish", tone: "righteous", reply: `So she lies there, and you sit there, and nobody says anything. At five the old man looks at his candle. He takes down the door, an inch at a time, without a scrape, and leans it back where it was. He sweeps the snow off the sill with his sleeve. He gets into bed.\n\nShe waits until he’s breathing. Then she goes over the floor on her hands and knees, soundless as snow, and draws off her best wolfskin, and puts it on him, up to the moustache. In the morning she tells him that he snores.` },
          { label: "Mouth back: *Say thank you*", tone: "demon", reply: `*Don’t be DISGUSTING*, says her face.\n\nBut the furs heave. She gets up. She stalks over to the door in her shirt, with her hair on end, and she sets her back to it, beside his, and shoves. The two of them stand there, looking straight in front of them, like a pair of fire-irons.\n\n“You’re letting a draught in at the bottom, Miss Ying,” says Chamberlain Kong after about a quarter of an hour. “Your nightshirt’s stupid,” says Ying Xue. It’s the warmest that you’ve ever heard two people be.` },
          { label: "Get up, and take the old man’s place", tone: "neutral", reply: `You lift it off his shoulders. He’s too cold to argue. You put your own back to the planks; the wind leans on them like a horse, and you don’t know how he’s stood it.\n\nHe totters to the brazier. He gropes for his blanket, and there’s a hand there already, holding it up. Neither says a word. She pulls it round him, and yanks it tight, and goes back to her furs, and turns to the wall.\n\n“Five o’clock, Sovereign,” murmurs Chamberlain Kong. “Not a minute past. It’s eleven doors, otherwise.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "What Knocks",
      open: {
        place: LODGE,
        pages: [
          { by: "2c", say: [
            `He’d said that it was the altitude. She’d heard it in his chest since the morning after the wolfskin, and told him so, and he had said that one didn’t discuss one’s chest. On the seventh day he folded his nightshirt in four, and stood up to go, and went straight down on the hearth like a dropped tray.`,
            `They did it every night after that, the two of them, back to back with the wind. He said that it was the altitude. She said that it was his chest. He said one didn’t discuss one’s chest with a person in a shirt. On the seventh day he stood up to go, and went straight down on the hearth like a dropped tray.`,
            `You did the door after that. He told you your posture was poor. But he’d had six nights of it before yours, and he was seventy, and every time he coughed Ying Xue’s head came round. He said that it was the altitude. On the seventh day he stood up to go, and went straight down on the hearth like a dropped tray.`,
          ] },
          `Gu Wen comes with his box. He listens, front and back. “He’s not to be moved,” he says. “He’s to be kept warm, and still, and out of the wind until the fever turns. It’ll be tonight. I mean out of ANY wind, Miss Ying.” He looks at the doorway. There’s a drift on the sill, and the sky behind it has gone the colour of a bruise. “Hm. You did have a door somewhere, I believe.”\n\nIt’s on the wall. It’s on its hinges, even; you hung it yesterday. It’s been standing wide open ever since, with a stone against it.`,
          `When he’s gone she stands with her toe on the stone. There’s a very little snow coming in, dancing.\n\n“Somebody’s got to sit with him,” she says. “With it shut. All night.” You say that you’ll do it. She shakes her head. “He shut it for me. Two winters.” She gets the stone to move about an inch. “I’ve done sixty breaths,” says Ying Xue. “On a hill.” You’ve seen her go down a wolf’s hole head first with a knife in her teeth. All the blood’s gone out of her lips.`,
        ],
        ask: "“Where’ll you be?” she says. She’s looking at the stone.",
        answers: [
          { label: "“On the other side of it. All night.”", tone: "righteous", reply: `“It’s going to blow,” says Ying Xue. You can see that it is. “You’ll freeze to the step.” You’ve a cloak, you say. She takes hers off, the white one, the big one, and puts it on over yours, and does up all the hooks, down to the last. It takes her longer than hooks do.\n\n“If you stop...” she says. You won’t stop. She nods, about four times. Then she kicks away the stone.` },
          { label: "“Wherever I’ll be most in the way.”", tone: "neutral", reply: `“In the doorway, then,” she says. It’s automatic. Then she hears it. She looks at the door, and the step beyond it, and the bruise in the sky.\n\n“Both sides,” says Ying Xue slowly. “That’s what I made it for.” She goes and gets the bearskin off her own bed, and puts it out on the step, and the second-best lantern, and half a hare. She thinks; and she puts out the other half. “Don’t get eaten,” she says. She kicks away the stone.` },
          { label: "“Counting. I don’t trust your numbers.”", tone: "demon", reply: `“Nothing wrong with my numbers.” “You said sixty. I made it fifty-two.” “It was a WINDY hill,” says Ying Xue hotly, and there’s some colour in her face at last.\n\nSo it’s settled. You’ll sit on the step, and count, and you’ll knock on every ninth, so that she’ll know that you haven’t cheated. “And if I get to a thousand, you owe me a sledge,” she says. It’s to be a red one. With bells? “I’m a HUNTER,” says Ying Xue. She kicks away the stone. “...Small bells.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_leopard_pelt", effort: 2, use: "to stop the crack along the floor" },
        { kind: "pill", key: "frostMarrowPill", qty: 1, use: "to turn a fever, says Gu Wen" },
        { kind: "dish", key: "sturgeon_hotpot", qty: 2, use: "for when he wakes and complains" },
      ],
      beside: { skill: "hunting", minutes: 25 },
      asides: [
        {
          id: "yingxue_u3a",
          line: `Lu could sleep anywhere. In a tree. On a horse. I’d be sat up, both ears going, and he’d say, “I’m here, Pup, go off.” So I went off. *She checks the string.* Haven’t, since. Not all the way down.`,
          replies: [
            { say: "He called you Pup?", back: `Everyone’s got to be somebody’s. *She’s very busy with the arrow.* Don’t you try it. ...You could try it once. See if I hit you.` },
            { say: "And now?", back: `Now I go about halfway. There’s a sort of ledge. *A sidelong look.* It’s been lower down, lately. When you’re snoring.` },
          ],
        },
        {
          id: "yingxue_u3b",
          line: `Kong’s got a bell. For calling servants. Told him if he rang that at me I’d feed it to the pup. He rang it. *A breath through the nose.* It was so I’d know that he was still awake.`,
          replies: [
            { say: "What did you do?", back: `Went and stood by the bed. Said, “What?” He said, “Nothing at all, Miss Ying.” So we did that for a bit. He’s got a good grip, for a dying man.` },
            { say: "He isn’t dying.", back: `Smells like he might. *Flat. Then she’s walking faster.* That cat’s gone up by the rocks. Come on. He’ll want the soft bit off the belly.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Every ninth",
        start: `*Through the planks.* It’s shut. I’m sat against it. You there? Breathe loud. No. Louder. All right. I’ll go in with yours.`,
        mid: [`He’s hot. He’s asking for a tray.`, `That was the wind. Was that the wind?`, `Four hundred. Knock.`, `Pup’s on my feet. Can’t get up now. Good.`],
        splendid: `Seven hundred. It’s gone slow in here. Like snow, when it settles. I can hear you on the other side, Big Cat. All the way down.`,
        fair: `Lost count. Did you lose count? Start it again. I don’t mind. Start at one.`,
        poor: `Got up twice. Had my hand on it. *A long breath, against the wood.* You knocked. So I sat down. That’s how it’s going. Keep going.`,
      },
      close: {
        place: LODGE,
        pages: [
          `It’s a bad night. The snow comes sideways. There’s nothing in the world but a lantern, and a plank at your back, and your own knuckles. Nine breaths. Knock.\n\nSome time after the third hour her voice comes through the wood, quite close, down by your shoulder. “He was knocking,” says Ying Xue. “Lu. I’d got my back to it, like this. I thought, so long as he’s knocking. And I thought, please leave off.” Nine breaths. You knock. “And he did.”\n\nYou haven’t got anything to say that’s any good. You knock again. You don’t wait for the ninth.`,
          `“Tell me what’s out there,” she says after that.\n\nSo you tell her. There’s snow. There’s more snow. There’s a hare under the woodpile who thinks that you haven’t seen it. In a while she tells you what’s in there. There’s Kong, and he’s sweating, which is good. There’s Dumpling. There’s a spider. She talks more slowly. She says that the wind’s dropped. She says something about a sledge. You go on knocking, although your hand has stopped belonging to you.`,
          `And then you must have slept, because you’re waking up. It’s dead still. The sky’s green in the east, and your fist is lying in your lap like something you found. You haven’t knocked for you don’t know how long.\n\nYou listen, with your heart going. On the other side of the door somebody’s snoring, like a small saw. That’s the pup. Somebody else has a thin old whistling breath, quite cool and even. And low down, by your shoulder, with only a plank between you, there’s a third one. It’s very slow. It’s gone all the way down.\n\nIt’s nearly five. There’s a finger of light on the latch.`,
        ],
        ask: "He always opened it before she woke. It would lift from this side with one finger.",
        answers: [
          { label: "Leave it shut. She’ll see that it was", tone: "righteous", reply: `You take your hand away. You sit, and watch it get light.\n\nThe breathing changes. It catches, and stops. You can feel her, through the wood, with her eyes open: the dark, and the planks, and no sound. You don’t knock. It’s the hardest thing you’ve done all night.\n\n“It’s shut,” says Ying Xue’s voice, thick with sleep. Then, for a long way, nothing. “Huh,” she says. And the latch clicks, and the door swings *in*, and you go over backwards with it, and lie looking up at her. There’s a print of the plank all down her cheek. “You’re letting the draught in,” she says.` },
          { label: "Open it a hand’s breadth, as Kong did", tone: "neutral", reply: `One finger. It doesn’t squeal. The cold goes in along the floor, a little, with the light on top of it.\n\nShe’s curled up against the jamb with her mouth open and the pup across her feet. She doesn’t wake. You’ve never in your life seen her not wake. From the bed Chamberlain Kong is watching you, over the edge of the wolfskin. He looks at the gap. He looks at the sky. “Four minutes to,” he whispers. “Very creditable.” And he shuts his eyes again, like a man who’s been relieved.` },
          { label: "Knock. Say, “I’m here, Pup.”", tone: "demon", reply: `There’s a snort, and a thud. That’d be an elbow. “’M awake,” says Ying Xue. There’s a silence, while she finds out where she is, and that it’s shut, and that it’s morning.\n\n“Say it again,” says the door.\n\nYou say it again. The latch goes. You’ve got just time to be glad, and then she’s come through it like something out of a sling, and you’re both in the drift, and she’s hit you, once, in the ribs, not hard. She doesn’t get up. “A thousand,” she says into your neck. “Must’ve been. You owe me a sledge.”` },
        ],
      },
    },
  ],
  thing: {
    name: "The Twelfth Door",
    glyph: "門",
    look: [
      `Ironwood, two fingers thick, on hinges that swing both ways. The latch lifts from either side for anyone with a finger, and lower down for anyone with a nose.`,
      `It hangs in the lodge by the Gate. By day it stands open. By night it’s shut, about as often as not.`,
      { by: "1c", say: [
        `The planks are worn smooth on both sides at the same height, where two backs have been.`,
        `On the outside, at the height of a man sitting down, there’s a small dent made by a knuckle.`,
        `Dumpling has added a hook at his own height, for fish.`,
      ] },
      `On the lintel somebody has fixed a number in brass, TWELVE, very straight. There was a bill for it. She framed that.`,
    ],
    lifts: ["hunting"],
    art: "16:9. A small ranger’s lodge of dark timber half buried in blue snow at first light, just after a blizzard. Its heavy plank door stands a hand’s breadth open and a bar of warm amber brazier-light falls out across the step, over a bearskin, a burnt-down lantern and a pup’s small tracks. Beside the wall leans a neat stack of eleven other doors. No people. Still, clear, green dawn over a mountain ridge; cold blues and one line of gold.",
  },
  ends: [
    `Ying Xue slept a whole night behind a shut door. The Sovereign, who had sat outside it, left it for her to open, and fell in. The Queen’s chamberlain lived to complain about the draught.`,
    `The feud between Ying Xue and the Queen’s chamberlain ended at eleven doors to none. The twelfth is opened a hand’s breadth every morning at five, by whoever’s up. The Sovereign has been late only once.`,
    `The Sovereign knocked on a door all night so that Ying Xue might stay behind it, and in the morning she came through it at him. She has since been given a red sledge. The bells on it are small.`,
  ],
  later: [
    {
      who: "yingxue",
      talk: {
        id: "yingxue_ul_kong",
        line: `Letter from Kong. Four pages about a carpet. At the end it says he’s sleeping badly. Citadel’s too quiet, nobody’s taking anything off its hinges. So I’m going up there Thursday. Bringing a crowbar.`,
        replies: [
          { say: "To cheer him up?", back: `One door. A small one. *She’s greasing the crowbar. It’s the good grease.* He’ll be furious. He’ll have to get out of bed and write a bill. Do him good.` },
          { say: "You could write back.", back: `Did. Put, “Your socks are stupid.” *A sniff, and she looks at the ridge.* He’ll know. He’ll have it in a drawer by now, with the date on.` },
        ],
      },
    },
    {
      who: "yingxue",
      talk: {
        id: "yingxue_ul_ledge",
        line: `Slept through the dawn bell. ME. Woke up, and the pup had eaten my belt, and there was a deer standing in the yard, laughing at me. *She’s scowling, and it won’t stay on.* You’ve ruined me, Big Cat.`,
        replies: [
          { say: "Door open or shut?", back: `Didn’t look. *She stops with her cup halfway.* Didn’t LOOK. I got up and I went out through it, and I couldn’t tell you. Hah.` },
          { say: "I’ll knock, next time.", back: `Do. Not to wake me. Just when you go by. *Gruff.* I like knowing that it’s you. Two’s enough. You needn’t do nine.` },
        ],
      },
    },
    {
      who: "lengshuang",
      talk: {
        id: "lengshuang_ul_oversleep",
        line: `Our chamberlain has returned, thinner, in a wolfskin that smells of fish. He asks leave to come on duty an hour later on winter mornings. In thirty years he has never asked Us for anything. We inquired why. He said that somebody else now had the five o’clock.`,
        replies: [
          { say: "Did you grant it?", back: `At once. *A very small pause.* We did not know, Sovereign. She slept on Our own corridor for two winters. We used to hear a step, at the third hour, and think, that is only the chamberlain. One should ask what people are only doing.` },
          { say: "And the wolfskin?", back: `He wears it to council. It has a tail. Nobody has dared to speak of it. *Her mouth is entirely straight.* We believe that the minister of rites is close to tears.` },
        ],
      },
    },
  ],
};
