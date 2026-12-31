import type { VisitWords } from "./types";

// Ying Xue when you go to her: she knew at the bridge, and which foot you led with, and she’s already moved over.
const WOOD = { art: "spots/pine_grove", name: "The pines behind the Gate" };

export const VISIT_YINGXUE: VisitWords = {
  id: "yingxue",
  home: WOOD,
  hello: {
    morning: [
      "Heard you at the bridge. You stopped to look at the water. Good. Sit. Porridge is mostly hare.",
      "Up early, Big Cat. There’s still pillow on your face. *She licks her thumb, and doesn’t quite.*",
      "Mm. You. Thought it was the deer. Better than the deer.",
    ],
    day: [
      "You came the long way. Past the kitchens. *Sniff.* You had one. You’ve brought me one. Left pocket.",
      "Shove the bow over. That’s your bit of the log. Nobody else sits on it. I’ve told them.",
      "Nothing’s moving today. Too hot, too bright. Only you. You’ll do.",
      "Got mud on you. Two sorts. That’s a story. Go on, I’ve got a boot to grease.",
    ],
    night: [
      "Mind the string. It’s at your shins. Lift. Other foot. There. Now nobody can get at us.",
      "Can’t sleep, or don’t want to? Doesn’t matter. Same log for both.",
      "Fox went by before you. Then you. Fox was quieter. You smell nicer.",
    ],
  },
  back: ["Your last tracks aren’t cold yet. You’ve walked in the same ones. *She’s pleased. It’s in the ears.*", "You forgot nothing. I looked. So you’ve just come back. Hm. Good."],
  scenes: [
    {
      id: "yingxue_vs_thirtieth",
      place: WOOD,
      hour: "day",
      find: "It’s hide and seek. She’s got thirty juniors to learn it, and the wood’s full of the twenty-nine she’s found, sitting on logs with their chins in their hands. “One short,” says Ying Xue. She’s got her nose down to the moss. “Since breakfast. Small. Left foot turns in. Goes up to that birch, and stops. No tracks out.” There’s a crease between her eyes that you’ve seen when there’s weather coming. “I can’t find her, Big Cat. I find things.” And you see why. She’s standing just behind Ying Xue, a very little girl in a big hat, with both feet in the ranger’s own last footprint; and she’s got her finger to her lips. She’s looking at you. All twenty-nine of them are looking at you.",
      answers: [
        {
          label: "“She’s won. Tell her so.”",
          tone: "righteous",
          reply: "“She can’t hear me. She’s...” You see her stop, and think about what you’d said, and how you’d said it. She doesn’t turn round. “You’ve won,” she says gruffly, to the birch tree. “Whoever you are. Best I ever saw. Come home now.” Two arms go round her from the back, at about the height of the knee. She stands completely still. “All day?” says Ying Xue. “All DAY,” says the hat. “I had to go when you went.” It’s a moment before she can get her face straight. “First rule,” she tells the other twenty-nine. “Look behind you. ...I’m putting it in today.”",
          later: "That little one, with the hat. Every day this week I’ve turned round. Nobody there. Then I sat down on her.",
        },
        {
          label: "Say nothing. Point north.",
          tone: "neutral",
          reply: "She goes north. The hat goes with her, step for step, like a duckling behind a wolf. She checks the ditch, the hollow oak, the badger. When she kneels, it kneels. Somebody on a log has got his whole fist in his mouth. It’s getting on for noon when they come round again, and Ying Xue stops in front of you, and there’s a very long silence. She’s looking at the ground. The sun’s behind her. There’s her shadow on the moss, tall and thin; and it’s wearing a hat. “Hm,” says Ying Xue. “Must’ve gone home.” She walks on, slowly, with little steps, so that the hat can keep up.",
          later: "Took the hat girl round the whole north side. Slow. Told her out loud what I was looking at. ‘Talking to myself.’ She’s learned nine tracks. She thinks I’m soft in the head.",
        },
        {
          label: "“Terrible. We’d better have lunch without her.”",
          tone: "demon",
          reply: "“Lunch,” says Ying Xue. She’s shocked. “With one out?” It’s pie, you tell her. You get it out. You describe it, to the wood in general: it’s got a leaf on it, done in pastry. You say that it’s sad, but you suppose there’ll be a slice over. A small voice behind the ranger says, “It’s MINE.” You’ve never seen anybody go straight up in the air from a kneeling position. She comes down with a knife in each hand and her hair on end, face to face with a hat. They look at each other. “I’m having the leaf,” says the hat.",
        },
      ],
    },
    {
      id: "yingxue_vs_howl",
      place: { art: "spots/moon_peak", name: "Under Moon Peak, past midnight" },
      hour: "night",
      find: "You’re not to breathe. That’s been made clear. There’s a hand flat on your chest, and she’s down in the bracken next to you with an arrow on the string. “Three nights,” she says into your ear. “Hear it? There.” It comes across the valley under the moon, long and low, and it wobbles, and goes sharp, and breaks. The hair’s standing up on her arms. “Not wolf. Not stag. Big chest on it. And it’s hurt. Keeps on trying to say something, and can’t.” She’s never heard anything like it. You have. You heard it yesterday through a wall. It’s Porter Mo, behind the wash-house, with his grandfather’s horn; his daughter’s getting married on the ninth, and he’s promised her a tune.",
      answers: [
        {
          label: "Take the arrow off the string. Show her.",
          tone: "righteous",
          reply: "You go on your stomachs, right up to the wash-house wall. He’s sitting on a bucket in his nightshirt. He puts the thing to his lips, and shuts his eyes; and he’s off, and you can just tell what it’s meant to be, as you can tell a face in a bad mirror. She watches him go wrong, and go back. He goes wrong at the same place. You find that she’s got hold of your sleeve. “I was right, though,” says Ying Xue, very low. “It’s trying to say something.” He was dreadful on the ninth. There was one good note, near the end, and she let out her breath.",
          later: "That porter’s still at it. The horn. Wedding’s over. I asked him. He said, well, now he misses it. So some nights I go and sit behind the wall.",
        },
        {
          label: "Answer it. Howl.",
          tone: "neutral",
          reply: "You do it properly, with your head back. There’s a dumbfounded silence, on both sides of the valley. Then the horn replies, rather shyly, going up at the end. “It TALKS to you,” breathes Ying Xue. She’s staring at you as people stare at saints. So you do it again. It’s a good quarter of an hour before you’re weak enough to tell her; and she takes it with no expression at all, and unstrings her bow, and puts the arrow away. She stands up. She cups her hands, and gives it a wolf’s good night, the real thing, that makes your spine crawl. From the wash-house there’s a crash, and running feet.",
        },
        {
          label: "“Good heavens. It’s a Greater Mo.”",
          tone: "demon",
          reply: "“A what?” Very rare, you tell her. They only come down when there’s a wedding. She takes it in with narrowed eyes, every word: the grey muzzle, the bald patch, how it carries its young about on its shoulders. “What does it eat?” Dumplings, you say. By the bucket. She’s off, and not a stem stirs. In a while the horn leaves off, with a squawk. She’s back before you’ve finished wiping your eyes. “Tracked it,” says Ying Xue, sitting down. “Shook hands with it. It’s asked us both on the ninth.” She fits her shoulder in under your arm. “You’re the one who’s dancing with its wife.”",
          later: "Went for a look at the Greater Mo. Its young’s having young. In the spring. It cried on my coat. Good beast.",
        },
      ],
    },
    {
      id: "yingxue_vs_cake",
      place: { art: "halls/spirit_kitchen_3", name: "The cold larder, first thing" },
      hour: "day",
      find: "Somebody’s had the Founders’ cake. There’s a hole in the side of it as big as a head. They’ve sent for the best tracker on the mountain. “Came in by the hatch,” says Ying Xue, on one knee. “Knew about the third rung. Light. Good boots, new grease. Bear.” The cooks nudge each other. She moves along the flagstones. “Right-handed. No spoon. Stopped here, wiped the knife. Stopped here.” She’s slowing. “Gave a bit to a dog. Small one. Then up on the flour sacks, and curled round. Slept.” She puts out a hand to the dent. It fits her to an inch. There’s a white hair on it. Very slowly she looks up at you. She’s got icing in her ear.",
      answers: [
        {
          label: "“How deep must one be, to walk asleep?”",
          tone: "righteous",
          reply: "You say it low, going down next to her, as if there were something on the floor. She hasn’t got a tracker’s face on. She’s got one that you’ve seen on people who’ve been handed a letter. “Never did that,” she says. “Can’t have. I’d wake up if a mouse sat down.” Her fingers are still in the dent. “I’d have had to be right at the bottom.” There’s a long pause. “I went down there, and I had CAKE.” She stands up. She turns round to the whole kitchen. “It was me,” says Ying Xue. You’ve never heard anybody sound so proud of a theft.",
          later: "Cook’s put a plate out. In the larder, at night. With a lid on, and a chalk mark. It’s my mark. I’ve not been back down there yet. But I like knowing.",
        },
        {
          label: "“And did the thief leave any?”",
          tone: "neutral",
          reply: "She has a look. “About half.” Then the scent’s still fresh, you say; you’d better both go over it again, from the beginning. She understands you at once. It’s a thing that you’ve always admired. “Everybody out,” she tells them. “You’re standing on the tracks.” She shuts the larder door as far as she ever shuts one. There’s a quarter of an hour of close investigation. When you come out there’s nothing on the plate, and she gives them her findings with her mouth not quite empty. “Two of them,” says Ying Xue. “One big. One good-looking. Long gone by now.”",
        },
        {
          label: "“Then we’d better have an arrest.”",
          tone: "demon",
          reply: "“Who?” says the head cook. You clap your hand on her shoulder, and the room gasps. She comes quietly. You march her up the yard in front of the whole of the breakfast queue with her wrists held out, and she’s looking to neither side; and halfway across she says out of the corner of her mouth, “What’s the sentence?” You tell her that she’s to bake another. The noble head goes down. It takes her two days. It’s got hare in it. The Founders’ portraits have all been hung a little crooked since; and people say that it’s from leaning away.",
          later: "Served my time. The cake. Cook gave me a certificate. Then he asked me never to come in again. Then he asked if I’d do the hare one at the New Year.",
        },
      ],
    },
    {
      id: "yingxue_vs_spring",
      place: { art: "spots/azure_spring", name: "The Azure Spring" },
      find: "She’s standing at the edge of the spring in all her furs, with her arms folded, and she’s glaring at it as if it owed her money. “Dumpling fell in,” says Ying Xue. “Yesterday. I couldn’t.” It takes you a moment. She’s run down wolves. “Where I’m from, it’s ice,” she says. “You go through, you’re dead. Nobody learns. What’d be the use?” The pup’s sitting beside her, rather pleased with himself. “He just did it with his legs,” she says bitterly. She gives you one hard yellow look. Then she drops her cloak on the moss, and her belt, and her boots, and stands there in her shirt, with her jaw out. “Go on,” says Ying Xue.",
      answers: [
        {
          label: "“Lie back. I’ve got you.”",
          tone: "righteous",
          reply: "It’s a good while before she’s able to do the lying. She’s in up to her ribs, with her claws in your shoulder. Then she lets her head go back on your hand, and all her hair comes out round it like smoke. She’s looking straight up. You can feel her heart, going like a hare’s. “It’s holding me,” she says. You tell her that that’s you. “No. You took your hand away. Three breaths since.” She’s known the whole time. Her ears are under the water, and she’s talking much too loudly. “I CAN’T HEAR ANYTHING,” says Ying Xue. “IT’S NICE.”",
          later: "Been floating. Every day. Don’t swim, just lie there. A frog got on. *She holds her hand flat, palm up, to show you the size.* Neither of us said anything.",
        },
        {
          label: "“Ask Dumpling. He’s the expert.”",
          tone: "neutral",
          reply: "She looks at the pup. She gets down on her hands and knees at the edge, and has a long, serious talk with him, nose to nose. Then she throws in a stick. He’s after it with a splash, all ears and elbows; and she goes in behind him, up to the chin, with her eyes screwed shut, doing just what he does. It isn’t swimming as they’d teach it. There’s a great deal of paw. But they come round by the rocks, the two of them, puffing, side by side, with their noses up. She’s got the stick. She climbs out and shakes herself, all over you, from the head down.",
        },
        {
          label: "Fall in, and shout for help.",
          tone: "demon",
          reply: "You do it very well. You go under twice. There’s not a thought in her head: there’s a yell, and something hits the water like a felled tree, and you’re got by the hair and hauled ten yards through the spray and flung up on the stones. She’s kneeling on you. “BREATHE!” You are breathing. You’re also smiling. You see her notice that; and then you see her look behind her at the spring, all the way across, and at herself, streaming. “I did that,” says Ying Xue. She thinks it through. She gets off your chest. She takes you by one ankle, without any hurry, and puts you back.",
          later: "Shallow end. *It’s to you, over somebody’s shoulder, and apparently about nothing.* You stood up, in the middle. When you were drowning. It came to your waist. I’ve been thinking about that.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "yingxue_v_lost",
      ask: "Is there anywhere that you get lost?",
      line: "Indoors. *She says it to the fire.* Out there, it’s all different. In your halls it’s all the same. Same lamp. Same door. Same man with a tray. No wind, no sun, and somebody’s gone and POLISHED it. Went for a needle, my first month. Came out on a roof. Tuesday.",
      replies: [
        { say: "How do you manage now?", back: "Scratched the corners. Low down. Knife point, bit of a nick. Steward thinks it’s mice. *A sniff, with some satisfaction in it.* Big mice. He’s put traps out, with good cheese. So that’s worked out for everybody.", later: "The steward’s painted over some of my mice. Ended up in a cupboard. There was a boy in there already, crying. Showed him how to find north off a mop." },
        { say: "You could always ask someone.", back: "Did. He said, “Left at the vase.” Got to the vase. There were two vases. *She’s still angry.* Who DOES that? So I sat down and waited, like you’re meant to. Found me by supper. It’s the first thing they teach you. Pup knows it.", later: "Somebody’s moved one of the vases. *She waits.* It’s in your study now. With a hat on. Hm. You’re a good cat." },
      ],
    },
    {
      id: "yingxue_v_nicks",
      after: "yingxue_v_lost",
      by: 0,
      ask: "I followed your scratches last night.",
      line: "*Her hands stop.* Which? *All of them, you tell her. From the kitchens. From the gate, and the baths, and the bottom of the Tower.* ...There’s a lot of mice. *She pulls the thread very tight.* They might go anywhere. Mice.",
      replies: [
        { say: "They all go to my door.", back: "It’s a good landmark. *It’s flat as a plank. But she’s gone dark along the cheekbones.* You mark the way back to where there’s water. Or a fire. You don’t bother marking the rest. That’s not me, that’s just tracking. *She bites off the thread.* You weren’t meant to look that low.", later: "There’s a new scratch. By my lodge. Pointing the other way. Terrible job. Whoever it was held the knife like a spoon. Went over it with my finger. Twice." },
        { say: "I made the last one deeper.", back: "*She gets up, and goes. You hear her on the stair. She’s away for as long as it takes to get to your door and crouch down in front of it. When she comes back she sits rather nearer than she was.* You did it with the grain, *she says.* It’ll last. *And a good while after.* That one’s not going to come out." },
      ],
    },
    {
      id: "yingxue_v_shrine",
      ask: "What’s the best shot you ever made?",
      line: "Won’t have heard of it. Nobody has. Eleven of a caravan, lost, in a white blow, over the far side of Crow Gorge. Couldn’t get across. One dry arrow. So I lit it, and I put it in a dead pine. Two hundred and forty paces. Sideways wind. Whole tree went up. They walked to it.",
      replies: [
        { say: "And they never knew it was you?", back: "They think it was lightning. There’s a shrine now. Little roof on it. *You could take her expression for boredom, if you’d never met her.* They come every winter, and say thank you to the sky. Bring buns. I go by, after. Somebody’s got to eat them.", later: "Went past the shrine. They’ve done a painting. There’s a dragon in it, with a torch. Nice eyes. *A pause.* Nobody up there’s ever looked so much like Dumpling." },
        { say: "You ought to tell them.", back: "What for? *She honestly wants to know.* They got home. One of them’s got nine grandchildren. They think the sky did it, and they’re not scared of the sky now. I’d only spoil that. *She blows on her fingers.* I’ve told you. That’s one. One’s enough." },
      ],
    },
    {
      id: "yingxue_v_snare",
      ask: "Has anything ever caught you?",
      line: "Me. I did. My own snare. Set it, sneezed, stepped back. Up I went. *She draws it with one finger: up.* Two hours by the foot. There was a hare. It came out, and it sat there, and it looked. Then it went away and got its FRIENDS.",
      replies: [
        { say: "How did you get down?", back: "Auntie Ke came by. She walked all round me. She said, “Good knot.” And went home for her dinner. *Sniff.* She’d brought me a bit back, to be fair. Had to eat it upside down. Soup.", later: "Dreamt about those hares again. They’d brought chairs." },
        { say: "And after that, you were careful?", back: "After that I couldn’t eat hare for a month. Didn’t feel right. We’d been introduced. *She scrapes the pot, and thinks about it.* I let one go every winter. First one. I hold it up, and I say, “Upside down,” and I put it back. It doesn’t know what I mean. I do." },
      ],
    },
    {
      id: "yingxue_v_eagle",
      ask: "Is there an animal you can’t stand?",
      line: "Eagles. *It’s immediate.* Everyone puts them on flags. You ever watch one? It sits. It waits till some little hawk’s done all the work, and then it comes down and shoves. Eats dead fish. Falls over when it’s full. Voice like a hinge. Frauds. The lot of them.",
      replies: [
        { say: "What would you put on a flag?", back: "Hen. *You laugh. She doesn’t.* Seen a hen go for a wolf. Had her chicks under a cart. She was so big, and she went up in its FACE. Lost an eye. Wolf left. You show me the eagle that’d do that. *She pokes the fire.* I’d follow a hen anywhere.", later: "There’s a flag on my lodge. Came in the night. Got a hen on it. One eye. Whoever sewed that can’t sew. *She’s been looking at it all day.* It’s staying up." },
        { say: "There’s one on Frostveil’s gate.", back: "Told the Queen. She said, “We are aware. It was a present.” Then she said that she’d always thought it looked as if it had just remembered something. *Something goes on at one corner of her mouth.* Can’t walk under it now. Neither can she. We go round by the stables." },
      ],
    },
    {
      id: "yingxue_v_liar",
      ask: "Who’s the best liar on this mountain?",
      line: "Su Tang. *She lets you have a moment with that.* The clever ones, it’s easy. Goes sour on them, like old milk. Lu Chen gets hot ears before he’s even started. But you ask Su Tang if she’s eaten. “Oh, yes!” Not a whiff on her. Smells of nothing but bread. And her stomach’s going like a cart.",
      replies: [
        { say: "How long has she been doing it?", back: "Long as I’ve been here. When there’s a crowd in, and the pot runs short, she’s “had hers”. *She’s picking a burr off your sleeve, and she’s careful with it.* So I sit by her. I say I can’t finish. I’m not as good a liar. She looks at me, and I look at her. We share a spoon.", later: "Su Tang put a bowl in front of me and said, “I’ve HAD mine.” I put my ear on her stomach. In front of everyone. She’s not going to try that again for a bit." },
        { say: "And what about me?", back: "You’re good. You keep your breath even. *She leans over and puts her nose to the side of your neck, businesslike, for about twice as long as she’d need.* You go like rain, though. Just before. Like it’s thinking of raining. I’ve never said, because then you’d stop." },
      ],
    },
    {
      id: "yingxue_v_badger",
      ask: "Did you ever have a sweetheart, up north?",
      line: "Once. Nearly. Boy called Tolu, from the next band. He left a badger outside my tent. Dead one. I thought, that’s a poor sort of badger. So I got a better one, and left it outside his. *A long breath, down her nose.* Nobody’d told me. That’s a yes.",
      replies: [
        { say: "You were ENGAGED?", back: "For nine days. They’d started on the tent. His mother measured my feet. *She’s looking into the middle distance, like somebody reliving a siege.* There’s only one way out of it. You race him for it. He was fast. I’ve never run like that. There was a bear behind me once, and I didn’t run like that.", later: "Heard from Tolu. By a trader. He’s got five children, and a wife who can cook badger. He says thank you for running. I said thank you for falling over. He says, what do you mean, falling?" },
        { say: "What should I leave outside yours?", back: "*She turns right round to look at you. There’s a good deal of amber in it.* You’ve been leaving things for months. Socks. That pie. You came yourself, in the rain, and stood there dripping. *She turns back to the fire.* I’d have had to run for my life by now. If I’d wanted to get out of it." },
      ],
    },
    {
      id: "yingxue_v_clay",
      ask: "Did you talk to anybody, down there?",
      line: "In the tomb. *You nod. She takes her time. She puts two more sticks on, and lays them straight.* There was a clay one. Soldier. End of the row. He had a chip out of his nose. Called him Sergeant. Three years. You’ve got to say it to somebody, or you forget how your mouth goes.",
      replies: [
        { say: "What sort of thing did you tell him?", back: "What I’d eat. Mostly. He’d heard all about honey cakes. *Her voice doesn’t change at all; only, she’s got hold of the end of your belt.* And at night I’d say, “You’ve got the watch, Sergeant.” And I’d try to sleep, as if somebody had it. He never let me down. He’d a good face for it." },
        { say: "What did you say when you left?", back: "“Stand easy.” *She stops there. You think that’s all you’ll get.* He couldn’t, though. He’s clay. I got right up into the light, and I thought, he’s still got the watch. Nobody’s ever relieved him. *She rubs her eye with the back of her wrist.* Stupid. It’s a jug with a hat on.", later: "Keep thinking about the Sergeant. Told you, and now he’s in my head. Told Dumpling he’s only a jug. Dumpling didn’t believe me either." },
      ],
    },
    {
      id: "yingxue_v_sergeant",
      after: "yingxue_v_clay",
      ask: "Shall we send somebody to relieve the Sergeant?",
      line: "*She doesn’t say anything. She gets up, and goes to the edge of the trees, and stands there with her back to you, looking at the north. A long way off there’s an owl.* He’s heavy, *says Ying Xue.* You’d want a sledge. And straw. And four to lift. *She’s thought about it before. She’s thought about it down to the straw.*",
      replies: [
        { say: "Four, and me. That’s five.", back: "You’d go down there. For a pot. *She’s come back, and stopped right in front of you, and she’s got you by both ears; it’s not gentle.* You’re not to laugh at him. He’s got a chip out of his nose. *You’re not laughing, you tell her.* No, *she says, looking.* You’re not, are you?", later: "He’s here. The Sergeant. By the steps, facing in, so he can see the fire. Cricket’s hung a scarf on him. I said, “I’ve got the watch.” He looks different, Big Cat. I know he doesn’t." },
        { say: "What would you say to him?", back: "“Your relief’s here.” That’s how you do it. You don’t just go. You stand where he’s standing, and look where he’s looking, and you say it. And then he can go in. *She’s put her forehead down on your shoulder, hard, like a horse.* Get the sledge out. Before I think of a reason." },
      ],
    },
    {
      id: "yingxue_v_laugh",
      ask: "When did you last laugh? Properly, I mean.",
      line: "Thursday. Elder Qiu’s hat blew off. He ran after it. Every time that he got there, it went on. He started saying “please”. *There’s nothing on her face at all.* Went behind the stables for it. Had to hold on to a horse. I don’t do it in front of people. It’s not a good noise.",
      replies: [
        { say: "What sort of noise?", back: "Goose. *She thinks, to be fair to it.* Goose going down a well. Lu used to say things on purpose, on a stalk, when we’d a deer not ten paces off. *She’s shaking her head.* We nearly starved, one winter, on account of a joke about a yak.", later: "*There’s a honk from behind the stables. There’s another. A groom takes his hat off. When you go round there she’s wiping her eyes on a horse, and she points at you, and can’t speak.*" },
        { say: "Tell me the one about the yak.", back: "No. *You wait.* ...There’s a man, and he’s got a yak. And it won’t go through the door. So he... *Her mouth’s started to go.* He goes round the back, and he... *She’s got her arm across her face.* It’s got its HAT on, Big Cat... *And out it comes. It IS a goose. It IS going down a well. Every bird in the wood gets up.*" },
      ],
    },
    {
      id: "yingxue_v_first",
      when: { chapter: 3 },
      ask: "What did you make of me, at first?",
      line: "Before you saw me? Or after? *This is news to you.* I’d been in the rocks half a day. You’d got a stone in your boot. You didn’t stop, because there were people with you. You just walked on it. I thought, that’s a fool. And then I thought, he’s doing it so the old one won’t be the slowest.",
      replies: [
        { say: "I’d forgotten the stone.", back: "I hadn’t. *She goes into her coat, right in, where she keeps the things that aren’t for eating. It’s grey, and about as big as a pea.* You shook it out by the ford. I went down after. *She lets you look. She doesn’t let you hold it.* You can tell a lot from a stone. That’s all it was." },
        { say: "You could have come down and said.", back: "Said what? “You’re limping”? To a stranger? *She’s scornful. She’s also moved up against you, so that the fur’s round both of you.* I moved the branches, though. Off your path. Nine li. You said to somebody, “We’re having good luck with the road.” Nearly fell out of the tree.", later: "Walked the old road today. Moved a branch. Nobody coming. Just habit." },
      ],
    },
    {
      id: "yingxue_v_side",
      night: true,
      ask: "Why do you always sleep on that side?",
      line: "Door’s on it. *Then she stretches, right down to her toes, and thinks better of that.* Used to be. That was why. Then I found out the other thing. You’re not the same all over. Left’s warmer. Under the ribs, there, about a hand wide. *She puts the hand there.* Best place on this mountain. I’ve looked.",
      replies: [
        { say: "Have you looked everywhere?", back: "Thorough. It’s how I was taught. *She’s come up on one elbow, with her hair falling down over you, and her eyes have caught the light from the coals.* Might have missed a bit. You go over the ground twice. Slowly. Upwind. *Her cold nose arrives in the hollow of your throat.* Stay still. You’re the ground.", later: "Finished that search. *It’s in front of the whole council, under her breath, looking straight ahead.* Nothing to report. I’ll have to do it again." },
        { say: "Come here, then. Both arms.", back: "*She fits herself in as a key goes into a lock: knee, hip, shoulder, and last of all the ear, flat down on your heart. She lets out a breath that seems to have been in there since the autumn.* If there’s a noise, *says Ying Xue, blurred,* you get it. *And that’s the last that you hear of her until the sun’s on the floor.*" },
      ],
    },
  ],
  favours: [
    {
      id: "yingxue_vf_hide",
      title: "Something to hide in",
      glyph: "燈",
      ask: "What are you doing up there with a lantern?",
      asked: "“Counting,” says Ying Xue. She’s flat on the ridge tiles over the market street. She’s been lying there every lantern night since she came. Down below it’s all gold: noodle steam, and drums, and somebody dancing with a goose. “Go by better from up here. I can see all of it.” She can’t smell it, though, you say. There’s quite a pause. “Chestnuts,” she says. “Bit of the edge. When the wind’s right.”\n\nShe rolls over on her back. “Went down once. In my furs. They all moved aside. Everyone stopped talking, and there I was, in a big gap.” She scowls up at the stars. “Hunt birch, you wear white. Hunt reeds, you wear reeds. I’ve been trying to work it out, Big Cat. What do you wear, so that a street doesn’t look up?”",
      answers: [
        { label: "“Don’t hide. Let them see you.”", tone: "righteous", reply: "She’s quiet for so long that you think she’s gone to sleep. “If they see you,” she says, “then you’re what they’re hunting.” Or what they’ve been looking for, you tell her. She turns her head on the tiles. It’s hardly possible to make out her eyes. “That’s a lot of people looking,” says Ying Xue. She finds your sleeve in the dark. “You’d be on the left?” You’d be on the left. “Red, then,” she says. “A bit of red. If they’re going to look.”" },
        { label: "“Wear what the street’s wearing. Silk.”", tone: "neutral", reply: "“Mm. Colour of the sky, behind the lamps.” She’s up on her elbows; it’s a matter of craft now. “Dark blue. Red bits, where the lanterns hit it. Break up the outline.” She’s watching how they walk down there, and you can see her feet going, very slightly, against the tiles. “They carry one. All of them. So I’d want one. And they do this, with their faces.” She tries it: it’s a small, stiff, experimental smile. “Is that it?” You tell her that it needs work." },
        { label: "“So we’re stalking chestnuts, are we?”", tone: "demon", reply: "Two ears come up. “Upwind,” says Ying Xue slowly. “He’s got his back to the wall, and a clear view both ways. He’s wary.” You suggest that the two of you go in as a couple out for the evening. “Get right up. Lull him. And then what?” Then you pay him, you say. There’s a silence, while she looks for the catch. “Nobody’s ever done THAT to him,” says the finest hunter in the north. “He won’t know what’s hit him.”" },
      ],
      needs: [
        { kind: "resource", key: "bellflower_root", qty: 8, use: "Blue. As dark as it’ll go" },
        { kind: "resource", key: "flame_lily", qty: 5, use: "Red thread, and one red sash" },
        { kind: "resource", key: "river_pearl", qty: 3, use: "For the pins. So her hair stays up" },
      ],
      bring: "Take the silk up the ladder",
      made: [
        "The lanterns are lit from end to end of the street. She comes down the ladder backwards. It’s deep blue silk, worked in white, with red at the shoulders, and a sash the red of plum blossom; and her hair’s up, that grey that’s nearly silver, with flowers in it. She’s holding a lantern out in front of her on its stick, like someone going into a cave.\n\nIt happens as she’d said. People turn, and there’s a gap. You feel her stop breathing. And then a woman with a baby says, “Oh, my love, don’t you look NICE,” and goes on past, to see about the noodles. The gap shuts. There’s a man’s elbow in her ribs, and he begs her pardon. She stands there in the thick of it, with the light on her face, being bumped into. It comes up slowly, that smile. You’ve never seen it out of doors. “They just went round me,” says Ying Xue. “Like I was a tree.”",
        "The lanterns are lit from end to end of the street. You’ve lost her. She said that you would. She went off down the ladder in deep blue silk, worked in white, with red at the shoulders and a red sash; and her hair up, and flowers in it. She’d told you to count to a hundred.\n\nYou look for the furs first, from habit. You look at the roofs. There’s a lady by the lantern stall with silver hair and a lamp on a stick, listening to the woman there tell her about a bad knee, and nodding; and you’ve gone right by her. You go back. She’s watching you come, over the lamp, with a small, sleepy, thoroughly satisfied smile. It doesn’t need any more work at all. “Twice,” says Ying Xue. “You walked past me twice. I could’ve had your purse.” She holds it up. “She’s called Dan,” she adds. “It’s when it rains.”",
        "The lanterns are lit from end to end of the street. “He’s seen us,” says Ying Xue without moving her lips. She’s in deep blue silk, worked in white, with red at the shoulders, and a sash the colour of plum blossom; her hair’s up, and there are flowers in it. She has a lantern on a stick. She’s got it between her and the chestnut man. “Don’t look at him. Look at me. We’re in love.” It’s no great hardship.\n\nYou drift. You admire a kite. She’s got a smile on that she’s been practising, and somewhere by the kite stall it stops being practice. “Now,” she breathes. She puts down two coppers. He gives her a paper cone. “Mind, miss, they’re hot,” he says. She waits. Nothing else happens. “He just GAVE me them,” she says, ten paces off, looking back. She’s burnt her tongue. “Big Cat. He’s got no idea. Let’s do the noodles.”",
      ],
      thanks: [
        { label: "“You’ve got plum blossom coming loose.”", tone: "righteous", reply: "She holds still for you. It’s only one pin. You take rather longer over it than a pin deserves, with the whole street going by, and she’s got her chin down, and she’s breathing in. “Chestnuts,” she says. “Lamp oil. Wet dog. That woman’s baby.” She shuts her eyes. “Never had it all at once before. You only get the top, on a roof.” You’ve got the flower in. You haven’t taken your hand away. “And you,” says Ying Xue. “You’re all the way through it. Like the string.”" },
        { label: "“Shall we go back up to the roof?”", tone: "neutral", reply: "“In a bit.” She says that four times, between one end of the street and the other. It’s nearly dawn when you’re up there after all, with your backs against the chimney and her feet in your lap. She has a paper windmill, and two sorts of dumpling, and a goldfish that she’s going to have to think about. The last lamps are going out. “Best hide I ever had,” says Ying Xue. She’s looking down at the empty street, the squashed noodles, and a lost shoe. “I was right in the middle, and I wasn’t hunting anything.”" },
        { label: "“They’re all looking at you, you know.”", tone: "demon", reply: "“I know. Eleven. Two by the well.” She doesn’t so much as turn her head. She slides her arm through yours, and she’s nothing but silk all the way down that side; and she sniffs. “They’re wondering who you are.” You ask her what she’d like them to be told. She thinks it over. In front of the whole of the lantern street she goes up on her toes, and takes hold of the rim of your ear, very neatly, in her teeth. “There,” says Ying Xue. “That’s how you say it where I’m from.”" },
      ],
      look: "festival",
    },
    {
      id: "yingxue_vf_hooves",
      title: "The cows are in",
      glyph: "牛",
      ask: "Who do you go out to meet, every night?",
      asked: "“Grandfather Peng.” She’s putting on her boots. He lives with his daughter, down by the mill, and he kept cows, for sixty years. They’ve been gone for a long time now. “But it gets dusk, and he thinks, they’re not in. So he goes up the hill to fetch them. No coat.” She stamps her heel down. “I go along behind. When he’s cold, I come round a rock. I say, ‘Evening. Going down?’ Every night. He’s always pleased to meet me.”\n\nShe’s got something on her knee: it’s a boot sole, with a drawing on it. “Won’t follow me. Doesn’t know me. But he’d follow THEM.” It’s two half moons, side by side. It’s a hoof. “If there were tracks,” says Ying Xue. “Fresh ones. Going home. I’d lay them first, up from the ridge to his door. I just need the feet for it.”",
      answers: [
        { label: "“Make two pairs. I’ll take a turn.”", tone: "righteous", reply: "“You walk like a wardrobe,” says Ying Xue. Cows aren’t so very light on their feet, you point out. She looks at your boots, and you can see her seeing it: a big old one, going a bit wide behind. “You’d have to stop,” she says. “They stop. They look at things. There’s a bit of clover by the stile.” She’s begun to draw the second pair already, a size larger. “You’d be Marigold,” says Ying Xue. “He says that she was slow.”" },
        { label: "“And a bell, for when there’s fog.”", tone: "neutral", reply: "Her pencil stops. “He does say that. ‘I can’t hear the bell.’” She’s never told anybody. She gets up, goes to the back of the lodge, and comes back with her fist shut; it’s an old dented thing, with a bit of rope. “Found it in his hedge. Months ago. Didn’t know what it was for.” She tips it. *Tonk.* It’s no kind of a sound; it’s like somebody setting down a cup. The two of you listen to it, all the same, right to the end." },
        { label: "“Boots are all very well. Get a cow.”", tone: "demon", reply: "“They cost,” says Ying Xue. You’re the Sovereign of Cloudpeak; you’ve been known to buy a ferry. “It’d have to be a brown one. White on the nose.” She’s looking at you very hard. “It’d have to go where the tracks go. It’d have to be IN, when he got there. Standing there. Like she’d been in all the time.” She’s thought of something, and she puts her hand over her mouth. “Big Cat,” she says through it. “He’d have to MILK her.”" },
      ],
      needs: [
        { kind: "resource", key: "boar_tusk", qty: 4, use: "For the hooves. It cuts clean" },
        { kind: "resource", key: "beast_hide", qty: 10, use: "Boots to nail them to" },
      ],
      bring: "Cut the hooves with her",
      made: [
        "It’s dusk, and there’s new snow on the hill. You’re Marigold. You’ve stopped at the stile for the clover; you’ve been told to. Forty paces ahead of you Ying Xue’s being two others, with a stick for the hind legs.\n\nThen you’re both down behind the wall, and he comes over the ridge. He’s in his slippers. He’s calling, not loudly, with his hand to his mouth. He stops. You see him go along the line of it with his finger in the air. “There you ARE,” says Grandfather Peng. He follows them down, talking the whole way; he tells Marigold what he thinks of her. At the bottom there’s a light, and his daughter’s in the doorway with a coat. “They’re in, Da,” she says. He looks back up the hill once, as anybody would who’s finished for the day. “They’re in,” he says. The door shuts. Ying Xue hasn’t let go of your hand.",
        "It’s dusk, and there’s fog on the hill as thick as wool. You can’t see the tracks. You can’t see your feet. You’re sitting by the mill with the bell in your lap, and somewhere up in all that there’s an old man in his slippers, and she’s forty paces in front of him, in the cows’ boots, laying it down for him as she goes.\n\n*Tonk*, you go. You wait. *Tonk.* Then there’s a voice, quite near, and perfectly cheerful. “I hear you! I hear you, you old besom! Get along in!” He comes up out of the white with his hand held out flat, as if it were on somebody’s back. He’s smiling. His daughter puts the coat round him. There’s frost on Ying Xue’s eyelashes when she gets in. She takes the bell from you, and holds the clapper still in her fingers, and looks at the lit window. “Heard it from the top,” she says.",
        "It’s dusk, and there’s new snow on the hill. He follows the tracks the whole way down, telling them off. You’re behind the wall by the mill, with Ying Xue’s nails in your arm. He gets to the byre. It’s stood empty for eleven years. There’s a lamp in it.\n\nShe’s brown, with a white nose. She turns her head, and looks at him, and breathes out. Grandfather Peng doesn’t say a word. He puts his palm on her side. You can hear the snow falling. And then he reaches up, without looking, to a nail in the beam where nothing’s hung for years; his daughter gets the bucket into his hand just in time. He sits down. He leans his forehead in under her ribs, and there’s that sound: *hiss, hiss*, on the tin. “Late tonight,” he tells her. He was never out on the hill after that. He’d the cow to see to. Ying Xue has bitten right through her glove.",
      ],
      thanks: [
        { label: "“You’ve done this all winter, alone?”", tone: "righteous", reply: "“Wasn’t alone. He was there.” She’s knocking the snow out of a hoof. “There was one in our band. Old Tuo. He walked out one night, and we all saw him go, and everybody lay there. Being polite.” *Knock, knock.* She looks into the boot, and turns it up, and nothing else falls out of it. “I’m not polite,” says Ying Xue. She hangs them both on the nail by the door, where they’ll dry. She hangs yours next to them. It takes her a while to get them level." },
        { label: "“And what were the others called?”", tone: "neutral", reply: "She knows all nine. “Marigold. Bun. Old Bun. The Widow. Thunder, who was scared of geese.” She tells you them walking home, one for each gatepost. He’s told her the lot, night after night; for him it’s always been the first time. “Pudding kicked. Star was the pretty one. He sold Star. He’s still sorry.” There’s one that he can’t ever remember. He stops there every time, and counts on his fingers. “So I’ve been giving him one,” says Ying Xue. “Last week it was Dumpling. He said, ‘THAT’S it.’”" },
        { label: "Moo at her. Softly.", tone: "demon", reply: "She keeps walking. You see her shoulders go up a very little. You do it again, with feeling. “Don’t,” says Ying Xue. She’s got her lips folded in. “There’s people asleep.” You stop at the stile, and look at the clover. That does it. It’s a goose, it’s a goose going down a well, and it rings from one side of that frozen valley to the other; she’s holding on to the gate, and there are tears running down into her collar. Lamps come on by the mill. “It’s only the COWS, Da!” you hear somebody call." },
      ],
    },
  ],
  enough: [
    "That’s me skinned. Nothing left but the feet. Come on. Let’s walk, or eat, or lie down.",
    "Talked more than I did all last winter. Jaw’s sore. Sit there. We’ll do the quiet bit.",
    "No more. It’s all gone to ground. Give it a night, and it’ll come out again. You can’t dig.",
  ],
  bye: [
    "Go on. Wind’s behind you. I’ll know when you’re in.",
    "Mm. Leave the glove. It’ll bring you back for it.",
    "Mind the string. Lift. Other foot. ...Good cat.",
    "I’ll walk behind you as far as the bridge. You won’t hear. Just saying.",
  ],
};
