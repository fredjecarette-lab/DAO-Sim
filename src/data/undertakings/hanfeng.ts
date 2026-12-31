// Han Feng's undertaking: a New Year lion, and the back end of it. Kept from his own files: “kid”, “heh”, the bad left knee,
// the pups he drills, a mother's still-house, and a face that he has kept shut since he was a captain.
import type { Undertaking } from "./types";

const SHED = { art: "halls/martial_arena_3", name: "The Shed behind the Arena" };
const YARD = { art: "halls/martial_arena_4", name: "The Martial Arena, New Year’s Eve" };

export const UNDERTAKING_HANFENG: Undertaking = {
  id: "hanfeng",
  title: "The Back End of the Lion",
  hook: "Something in the shed has eyelashes, and Han Feng says it’s turnips",
  place: SHED,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Turnips",
      open: {
        pages: [
          `Han Feng is standing in front of a tarpaulin, in the shed behind the arena, the way he used to stand in front of an emperor’s door.\n\n“What’s under there?” you say.\n\n“Turnips.”\n\nThe tarpaulin has slipped at one corner. One of the turnips has eyelashes. Han Feng looks at it, and at you, and lets out a long breath through his nose. “Shut the door, kid,” he says.`,
          `It’s a basket on a bent hoop, with a jaw that flaps. It looks like a cooking pot that’s had a fright. It’s going to be a lion.\n\n“New Year,” says Han Feng. “This lot do their drill, eat a dumpling and go to bed. ’S not right. We’d a lion in the barracks. Made it out of blankets. Went round the streets with it for coppers.” It takes two men, he explains, warming up. The front lad’s got the head. He does the jumping and the blinking, and he’s the one that the girls remember. The back man’s bent double under the cloth with his nose in the other fella’s belt. Can’t see a thing. When the lion rears up, it’s him who does the lifting.\n\n“So you were the head,” you say.\n\nHe mutters something to the wall.`,
          `“What?”\n\n“Backside,” says Han Feng. “Eight years. I was the backside.” He’s gone a dull red all the way up into the stubble. “And don’t you tell the pups. They’ll be good about it. They’ll say, oh, you go up front, Captain. Or they’ll put me in a chair, with a rug.” He straightens one of the eyelashes with a thumb like a tent peg. “I don’t want the front. Best nights I ever had, kid, I saw nothing but a pair of boots.”`,
        ],
        ask: "He folds his arms. “Well, go on,” he says. “Say it.”",
        answers: [
          { label: "“Whose boots were they?”", tone: "neutral", reply: `It’s not what he was braced for. “Button’s,” he says, after a bit. “Lad the size of a loaf. Could land on a teacup. He’d come down off my legs and not know he’d been up.” He scratches his jaw. “Got posted to some river fort, the spring before the... the spring before. Good job, too. Never wrote. Well. Nor did I.”\n\nHe pulls the tarpaulin straight. “Feet like a cat’s,” he says to it.` },
          { label: "“The finest backside in the Guard, I’m sure.”", tone: "demon", reply: `There’s a dreadful silence. Then his whole front begins to shake. “Third Company had a bigger one,” he says. “But it’d no *expression*.” He has to hold on to a rake.\n\nWhen he’s wiped his eyes he hits you between the shoulders, and you go forward two paces and meet the lion face to face. “You’ll do,” says Han Feng. “Hold his jaw. He bites when the glue’s wet.”` },
          { label: "“What does the back end need?”", tone: "righteous", reply: `He tells you. He counts it off on his fingers, quite seriously, the way he’d do a kit inspection. A good belt to hold on to. Bent knees. A bit of dinner, but not too much.\n\n“And somebody up front who’s not scared of being dropped,” he says, and stops with one finger still up. He looks down at his left leg as though it had coughed. “Knee’s fine,” says Han Feng, though you hadn’t asked.` },
        ],
      },
      needs: [
        { kind: "resource", key: "flame_lily", effort: 2, use: "a red that won’t run in snow" },
        { kind: "resource", key: "boar_tusk", effort: 1, use: "teeth. Friendly ones" },
        { kind: "resource", key: "spirit_crystal", effort: 1, use: "eyes, for somebody to wake" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "hanfeng_u1a",
          line: `He’s got to be asleep first, see. Lies there like a dropped rug. Drum’s stopped. Then one ear goes. *He moves an ear. His own. He can really do it.* And they scream, kid. Every year. Grown men.`,
          replies: [
            { say: "Do the ear again.", back: `*He does the other one.* Took me a whole winter’s watches, that. Nothing else to do on a wall. The Emperor saw it once, on parade. Had to pretend he’d a cough.` },
            { say: "Then what happens?", back: `Then he has a scratch. Always give ’em a scratch. They’ve come out scared of the whole coming year, and here’s this great thing with teeth, and it’s got a flea. Heh. You feel ’em all let go.` },
          ],
        },
        {
          id: "hanfeng_u1b",
          line: `Pup came sniffing round the shed. Wanted to know what I do in there of an evening. I said accounts. He says, “What’s the glue for?” Sharp lad. I’ve put him on latrines.`,
          replies: [
            { say: "You could just tell them.", back: `Tell ’em what? That the old man wants to dress up? *He hits the seam harder than it’s earned.* I shout at that lot from dawn till supper. It only works if they don’t picture me in a tail.` },
            { say: "What does a lion do, really?", back: `Frightens off the bad luck. *He grunts.* Can’t say if it works. All I know is we never had a scrap of trouble on the nights that we were half cut and dressed as a lion.` },
            { say: "You’re humming.", back: `I am not. *Dum, dum, dukka-dum, goes the hammer.* ...It’s the walk. That’s his walk. Get it wrong and he looks like two fellas shifting a wardrobe.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "A Face for It",
        start: `Right. Not too fierce, not too soft. He wants to look like a big fella who’s come to the wrong house and is hoping it’s the right one.`,
        mid: [`Eyebrows up. That’s it. Now he’s heard something.`, `You’ve given him my nose. Take it off.`, `Hold that. No, that’s my hand. Hold the other thing.`, `Mind the lashes. Those cost me a month of being bitten.`],
        splendid: `*He steps back, and doesn’t say anything, and clears his throat.* Well. There he is. Evening, son. *He’s actually saluted it.*`,
        fair: `One eye’s a bit higher than the other. So was Sergeant Wei’s. Never lost a man on the high side.`,
        poor: `He looks like he’s sat on something. ’S all right. He’ll be moving. Nobody looks close at a thing that’s coming at ’em.`,
      },
      close: {
        pages: [
          `You try him out at midnight behind the arena, where there’s nobody about. You’re in the head, since somebody has to be. It’s black in there, and it stinks of glue. Behind you, bent in half, Han Feng has hold of your belt. “Left,” he grunts. “Left. Shake him! You’re not carrying a tray!”\n\nHe hums the drum. Dum, dum, dukka-dum. And you begin to notice something odd. There’s a man built like a gatehouse on the end of your belt, and you can’t hear his feet. They’re coming down like a boy’s. He’s dancing.`,
          `“Now the lift,” says the back of the lion. “On three, you go up. Knees on my legs. Don’t look down, there’s nothing down here.”\n\nYou go up. You’d had no idea that it was so high. Through the lion’s jaws you can see over the wall, over the pines, right down the valley with all its little lamps.\n\n“Can you see it?” says Han Feng, muffled. He’s hardly breathing hard. “What’s it look like, kid? What’s it *look* like?”\n\nYou’ve started to tell him. Then there’s a noise like somebody stepping on a green stick, and the ground comes up.`,
          `He laughs, flat on his back in the blanket. Then he tries his left leg, and stops laughing.\n\nHe won’t have a hand. He gets up by the wall, a brick at a time. “Nothing,” he says. “Slipped.” And then you both see them, round the corner of the arena, a row of white faces with one candle between them. It’s twelve of his recruits, in their nightshirts. They’ve been there all along.\n\nNobody says a word. The biggest of them has taken a step forward, and doesn’t know what to do with it. “Bed,” says Han Feng. He picks his way across the yard with one hand on the stones, not hurrying, and he leaves the lion where it fell.`,
        ],
        ask: "He’s got as far as the gate lamp. He doesn’t turn round. “Put it back under the sheet for me, would you, kid?”",
        answers: [
          { label: "Give him your shoulder", tone: "righteous", reply: `“I can walk.”\n\n“I know. I can’t see a thing in this.”\n\nHe thinks about that. Then the weight comes down on you, all at once, like a wall making up its mind. It’s a long way to his room. He spends every step of it telling you what was the matter with your feet.\n\nAt his door he keeps hold of your shoulder a moment longer. “You had him, though,” he says. “On the turn. Just for a second. That was a lion.”` },
          { label: "Put the head on and trot after him", tone: "demon", reply: `One man can’t be a lion. The front goes well enough, but the rest of it comes along behind on the ground like a dropped dressing gown. You catch up with him by the well and butt him in the elbow.\n\nHe goes on walking. You do it again. “Gerroff,” says Han Feng. You have a scratch. You get a hind leg caught in the bucket. His shoulders have started to go.\n\nHe allows himself to be seen home by a lion. At his door he feels in his pocket, and gives it a biscuit.` },
          { label: "“It was lamps. All down the valley.”", tone: "neutral", reply: `He stops.\n\n“Lamps,” he says. “How many?”\n\nYou tell him. You tell him about the mill, with its one window lit, and the frost on the river road, and somebody’s washing left out. He listens with his head down. “Eight years I put that lad up,” says Han Feng. “Every year he’d yell down what he could see. There’s a bridge, he’d say. There’s a gran on a roof. I’ve got all of it, in here.” He taps his forehead. “Never did know if he was making it up.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Who’d Be the Back?",
      open: {
        pages: [
          { by: "1c", say: [
            `“No jumping,” says Han Feng. “No lifting. Not this year, not any.” That’s from the infirmary, and he says it as if he were reading out somebody else’s sentence. He has his leg up on a sack by the stove. He’s been whittling the same peg for two days. It was a good peg on the first.\n\n“Daft idea anyway,” he says. “You’d got the feet of a man with two left boots. ’S back under the sheet. Leave it there.”`,
            `“No jumping,” says Han Feng. “No lifting. Not this year, not any.” That’s from the infirmary, and he says it as if he were reading out somebody else’s sentence. He has his leg up on a sack by the stove. He’s been whittling the same peg for two days. It was a good peg on the first.\n\n“Daft idea anyway,” he says. “Though I’ll say this for him, he’d nice manners, for a lion. Leave him under the sheet.”`,
            `“No jumping,” says Han Feng. “No lifting. Not this year, not any.” That’s from the infirmary, and he says it as if he were reading out somebody else’s sentence. He has his leg up on a sack by the stove. He’s been whittling the same peg for two days. It was a good peg on the first.\n\n“Daft idea anyway,” he says. “I’ve had the lamps. You told me the lamps. That’ll do me. Leave it under the sheet.”`,
          ] },
          `Then there’s a crash from the shed, and a good deal of whispering.\n\nBy the time you’ve got him across the yard the sheet’s off. All twelve of them are in there, arguing. A small one called Sparrow, who’s sixteen and has never been heard to speak, has his arms round the head as if it might be taken from him. A very large one called Ox has just walked into the doorpost, and is telling it he’s sorry. Every one of them wants to be the front.\n\n“Well, who’s going to be the back?” says somebody.\n\n“Who’d want to be the *backside*?” says somebody else, and laughs. And then he remembers the other night. They all do. It goes horribly quiet, and they turn round.`,
          `Han Feng is in the doorway with a stick. You wait for the roof to come off.\n\nHe lowers himself on to a barrel. “Which bit’s the lion?” he says.\n\nThey look at one another. Twelve fingers point to the head.\n\n“No,” says Han Feng. “That’s just where he keeps his face.” He rubs his jaw. “Anybody can wave a hat about. It’s what’s under him. Front lad jumps, all right? And he can’t see what he’s going to land on. So how’s he dare?” Nobody knows. He starts to get up, to show them, and the leg says no. You see him hear it. He sits there with both hands on the stick. “Kid,” he says to you, without looking up. “You’ve two good knees.”`,
        ],
        ask: "Twelve pairs of eyes come round to you, and grow large. “I need to borrow ’em,” says Han Feng.",
        answers: [
          { label: "Take off your robe and get under", tone: "neutral", reply: `You hand the robe of the Sovereign of Cloudpeak to Ox, who holds it out in front of him like a full bowl, and you bend over and take hold of Sparrow’s belt.\n\n“Lower,” says Han Feng. “Lower. You’re a lion, not a table!” He pokes you behind the knee with the stick. “There. See that? See where the weight goes? That’s a *back*.”\n\nUnder the blanket it’s hot, and dark, and you can see one small pair of boots. They’re shaking. After a while, you notice, they aren’t.` },
          { label: "“Tell them who you learned it from.”", tone: "righteous", reply: `He gives you a look that you’ll pay for at drill. Then he tells them. The Third Guards’ lion. Eight winters. “And I wasn’t the hat,” says Han Feng.\n\nThe boy who’d laughed has gone the colour of brick. Nobody knows where to look. It’s Ox, in the end, who puts up his hand. It nearly reaches the rafters.\n\n“Please, Senior,” he says. “Could I be the backside?”\n\nHan Feng looks at him for some time. “Come here, son,” he says gruffly. “Let’s see your legs.”` },
          { label: "“Twelve pups, two ends. That’s six lions.”", tone: "demon", reply: `“SIX,” says Han Feng. He starts to say no. You can see him start. Then you see him count.\n\nFor three days there isn’t a blanket left on a bed in the outer court. There are lions in the well-house and lions on the stairs. One gets into the kitchen, and it’s ladled. By the third night everyone in the place has been a front and everyone’s been a back, and nobody’s asking which is better. They only want to know who was under Sparrow, when he touched the lamp.\n\nIt was Ox. He’s sitting on his hands so as not to look pleased.` },
        ],
      },
      needs: [
        { kind: "resource", key: "bat_leather", effort: 2, use: "a belt that a back man can trust" },
        { kind: "pill", key: "bastionPill", qty: 2, use: "for the knees. Not mine" },
        { kind: "dish", key: "frostplum_stew", qty: 3, use: "for twelve who’ve been bent double" },
      ],
      beside: { skill: "alchemy", minutes: 20 },
      asides: [
        {
          id: "hanfeng_u2a",
          line: `Ox walked into a door and said sorry to it. Size of him. Goes about all folded up, like he’s been told off for the room he takes. I was that lad. Know what fixed it? Somebody stood on me.`,
          replies: [
            { say: "Stood on you?", back: `Button. Both feet, smack on my legs, and he yells, “Don’t you MOVE!” I was sixteen. Been moving out of folk’s way since I was ten. First time in my life that anyone was glad there was so much of me. Heh.` },
            { say: "Ox has stopped stooping.", back: `Noticed that, did you? *He stirs, and looks into the pot as though it had asked him something.* Walked through the mess door this morning. Didn’t duck. Took the lintel off. Never been prouder. I’ve sent for a carpenter.` },
          ],
        },
        {
          id: "hanfeng_u2b",
          line: `That little one, Sparrow. Never heard a peep out of him. Had to ask the lad next to him if he could talk. Then he sticks that head on, kid, and he ROARED. Had a slate off.`,
          replies: [
            { say: "What did he do then?", back: `Took it off again, went white, and whispers, “Sorry, Senior.” I told him, put it back on. He’s been sleeping in it. I’ve not said anything. Woke up the whole hut with a dream, mind.` },
            { say: "It’s because nobody can see him.", back: `Ay. You can be any size you want, in there. *His hand’s gone still on the spoon.* Works at both ends, that does. Pass us that. No, the green one.` },
            { say: "You’ve got a good front, then.", back: `Got a good front. Got a good back. Got a drummer who’s a bucket and an old fool with a stick. *He tries not to look at how well it’s going.* I’ve gone to war with less.` },
          ],
        },
      ],
      make: {
        kind: "spar",
        title: "Drilling the Lion",
        start: `You’re the street, kid. Get in his way. Be a drunk, be a dog, be somebody’s auntie. He’s got to dance round whatever’s there. Bucket’s ready. From the ear!`,
        mid: [`Ox! He’s UP there! Don’t think about your dinner!`, `Scratch! Give ’em the scratch!`, `Sparrow, quit helping him land. That’s his job. Let him.`, `Who trod on the tail? Never tread on the tail!`],
        splendid: `*He’s forgotten to hit the bucket.* Did you see that? He never even felt the ground. Nobody say anything. Nobody spoil it. Again.`,
        fair: `Bit of a wobble by the well. Good. He’s a lion, he’s not a clock. If he never wobbles, they’ll not hold their breath.`,
        poor: `He’s fallen over a hen. ’S all right. Up you get. We fell over a magistrate, my first year. Brought the house down.`,
      },
      close: {
        pages: [
          `They do it by daylight, in the arena, right through for the first time. Han Feng’s in his chair with the bucket between his boots. The kitchen has come out to look, and most of the outer court.\n\nThe lion lies on the sand like a dropped rug. Dum, says the bucket. One ear goes. You hear forty people take a breath. It has a scratch. It looks round, it sees a cabbage, it falls in love with the cabbage. And then dum, dum, dukka-dum, and it rises, up and up, on two legs like the trunks of trees, until there’s a roaring, flapping, blazing thing high above the wall with the whole sky in its mouth, and Ox under there somewhere, not moving an inch.`,
          `The bucket has stopped.\n\nThe lion goes on for two beats by itself, and then comes down, and its head turns to see what’s wrong.\n\nHan Feng is sitting there with the stick in his hand. He’s crying. He isn’t doing anything about it. It’s running down into his stubble, and his mouth’s wide open in a great foolish grin like a split melon, and there are forty people looking straight at him. You see him find out. His hand comes up too late. He turns his face to the wall, and there isn’t a wall. He’s in the middle of a yard.\n\n“Dust,” says Han Feng. The stick rolls away from him. He gets up on the bad leg, and goes.`,
          `You find him in the shed. That is, you find a tarpaulin, with boots.\n\n“Bugger off, kid,” it says.\n\nYou sit down on the turnips. It’s some time before it says anything else.\n\n“That’s why I liked it back there,” says the tarpaulin. “Every time that lad went up, and the street yelled. Every year. I’d be bawling like a calf. Grinning like an idiot. Didn’t matter, did it? Nobody ever looked in a lion’s backside.” It breathes in and out. “Next morning I’d be on parade, face like a boot. They used to say I’d been carved. I can’t do it out front. They all *saw*.”`,
        ],
        ask: "The tarpaulin seems to be listening. “What’d they look like?” it says.",
        answers: [
          { label: "“Ox was crying too. So was Cook.”", tone: "righteous", reply: `“Never,” says the tarpaulin. “Cook?”\n\n“Into the cabbage.”\n\nIt considers this. “It’s a good cabbage scene,” it admits. A corner lifts, and there’s one red eye. “Nobody laughed?”\n\nYou tell him the truth. Nobody did anything at all. They stood there, and then the little one went and picked up his stick, and wiped it on his sleeve, and he’s been standing outside the shed door with it ever since. You can both see his feet under it.` },
          { label: "Get in under the tarpaulin", tone: "neutral", reply: `It’s dark, and it smells of canvas and turnip. He moves over. Neither of you says anything. He passes you a flask, and it’s tea.\n\nThen the far corner lifts, and there’s a small cold draught. “Is there room?” whispers somebody.\n\nIt’s Sparrow. After him it’s Ox, a bit at a time, saying sorry. By lamp-lighting there are fourteen of you under there with your knees in one another’s backs, and somebody’s got a bag of nuts. “It’s nice in here,” says Ox. “Ay,” says Han Feng hoarsely, in the dark. “That’s what I’m telling you.”` },
          { label: "“Like people who’d seen a wet dog smile.”", tone: "demon", reply: `Silence. Then a sort of bark. “Cheeky beggar,” says the tarpaulin. It shakes for a bit. It’s hard to say with what.\n\nHe comes out from under it with straw on his head. You give him your sleeve, because he hasn’t got anything else, and he uses all of it. “Wet dog,” he says. “My mother used to say that. Same words. ‘You’ve a smile like a wet dog, boy, come here.’” He gives you the sleeve back. “Forgot that. Forgot I’d ever had one.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Somebody’s Gran on a Roof",
      open: {
        pages: [
          `There are four days to go, and he won’t drum.\n\nThey’ve tried Lu Chen. He was so happy to be asked that he went through the bucket. They have tried a man from the lower village with a real drum and a real drummer’s hat, who played it perfectly from one end to the other, and the lion lay there like a rug and never twitched.\n\n“He doesn’t know when we’re going up,” Sparrow explained to you. He explained it in a whisper, with his eyes on the floor, and it’s the longest speech that anyone’s had from him. “Senior knows. He hits it just when Ox’s knees go. It’s like he’s in there.”`,
          { by: "2c", say: [
            `So you go and tell him that. He’s in the shed, with a flour sack.\n\n“I know what the lad said. He’s said it through that door twice.” He turns the sack round, and you see that he’s cut two holes in it. “I’ve had a think. I’ll do it in this.”\n\nHe’s perfectly serious. He puts it on. You’re looking at a very large man with a sack on his head that says BEST MILLET.`,
            `So you go and tell him that. He’s in the shed. The tarpaulin has been folded up, and there’s a row of fourteen nutshells on it that nobody’s swept away.\n\n“I know. He told me. He’s a right chatterbox, once he’s under a sheet.” He holds up a flour sack, and you see that he’s cut two holes in it. “I’ve had a think. I’ll do it in this.” He puts it on. You’re looking at a very large man with a sack on his head that says BEST MILLET.`,
            `So you go and tell him that. He’s in the shed, in front of the horse trough, making a face at the water. When he sees you he stops.\n\n“Wet dog,” he says. “You’re right. I’m not having that out in front of four villages.” And he holds up a flour sack, and you see that he’s cut two holes in it. “I’ll do it in this.” He puts it on. You’re looking at a very large man with a sack on his head that says BEST MILLET.`,
          ] },
          `“It’s the trade, kid,” says the sack. “Lad looks at his captain’s face to see how bad it is. If he sees it go, he goes. So you nail it up. You get so you can’t find the nails.” The eyeholes have slipped, and he puts them right. “Only ever got out in two places. In a lion, and in a jar. Well, I can’t get in the lion. And I’m not getting back in the jar.”\n\nHe sits there on his turnips with his big hands on his knees. From out in the yard comes the sound of twelve boys pretending that they aren’t waiting.`,
        ],
        ask: "“So?” says BEST MILLET. “Sack, or no sack?”",
        answers: [
          { label: "“No sack. They’ve seen it. They’re still here.”", tone: "righteous", reply: `He doesn’t answer. He doesn’t take it off, either. But when he stands, he walks to the door, and opens it, and stands looking out through his two holes at the yard. Twelve boys look back at him. One of them has brought the bucket.\n\n“What’re you lot gawping at?” says Han Feng.\n\n“Nothing, Senior,” says Ox, beaming.\n\nHe pulls the sack off, wipes his neck with it and chucks it on the turnips. “From the ear,” he says.` },
          { label: "“Sack. But let me paint a face on it.”", tone: "demon", reply: `It takes you an hour. You give it eyebrows, and a scar, and a truly horrible scowl. He goes to have a look in the horse trough, and stays there so long that you wonder if you’ve gone too far.\n\n“That’s me,” says Han Feng. “That’s me on parade. All those years of that. No wonder they saluted.” He takes it off and holds it out in front of him, and the two of them scowl at each other. “Miserable sod,” he says. He keeps it. He says he’ll have it by him on the night, in case.` },
          { label: "“Look at me. I’ll be in the front row.”", tone: "neutral", reply: `He turns that over. “Front row,” he says. “Where I can see you.”\n\n“In the middle. They’ve put a chair out for me. It’s got a rug.”\n\nHe takes the sack off slowly. His hair’s standing up, with millet in it. “I could do that,” says Han Feng. “If it was only one fella. I could do it at you.” He holds out his hand, and you shake on it, and he very nearly breaks it. “You’d best be there, kid,” he says. “I mean it. In the chair.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_leopard_pelt", effort: 2, use: "a drumhead they’ll hear in the valley" },
        { kind: "resource", key: "ember_thistle", effort: 1, use: "sparks for the crackers" },
        { kind: "dish", key: "sturgeon_hotpot", qty: 3, use: "for after. There’s always an after" },
      ],
      beside: { skill: "hunting", minutes: 25 },
      asides: [
        {
          id: "hanfeng_u3a",
          line: `They’re coming up from four villages. Four. Somebody told ’em there’s a lion. *He looks at you hard.* Ox’s mother’s bringing her sisters. There’s nine of ’em. Lad’s gone the colour of candle wax.`,
          replies: [
            { say: "It wasn’t me.", back: `It was Lu Chen. He stood on the wall and yelled it. *He grunts.* Can’t be cross. He yelled it right, too. “There’s going to be a LION!” That’s how you want it said. I’d come.` },
            { say: "And how are you?", back: `Me? Fine. Slept. *He’s sharpened that knife four times.* I’ve stood in front of nine thousand horse, kid, and I knew just what to do with my face.` },
          ],
        },
        {
          id: "hanfeng_u3b",
          line: `You want to know what a drum’s for? It’s not for the crowd. It’s so the lad at the back knows that he’s not on his own in there. I never thought about who was hitting it. Eight years, and I never once asked him his name.`,
          replies: [
            { say: "Do you remember him at all?", back: `Bald fella. *He stops, and squints, like somebody trying to read a sign a long way off.* Used to nod at me, after. I thought he was being civil. Heh. He’d seen, hadn’t he? He was the only one who could. He was sat right behind.` },
            { say: "They’ll know who’s hitting this one.", back: `That’s what I’m afraid of. *But he’s stretched the hide over his knee, and he taps it twice with one finger, to hear.* ...Not bad, that. That’s got a chest on it.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Firecrackers",
        start: `Slow. No sparks, no sneezing, and if I say run, you don’t ask which way. Right. I learned this off a man called Lefty. That’s all you need to know.`,
        mid: [`Not so much. You want a bang, not a hole.`, `Don’t tap it! What did I say about Lefty?`, `Twist it tight. Like you’re wrapping sweets for somebody you don’t trust.`, `Put your pipe out. I know you’ve no pipe. I’m just saying.`],
        splendid: `That’ll be heard in the next province. That’ll be heard by bad luck’s *grandmother*. Lovely. Carry it like a baby.`,
        fair: `Some’ll bang, and some’ll just fizz and look sorry. That’s a good mix. It’s like any squad.`,
        poor: `Most of this is going to go “pff”. *He holds one up to his ear.* Never mind. We’ll put the pups behind a wall with some pans.`,
      },
      close: {
        place: YARD,
        pages: [
          `On New Year’s Eve they’re on the walls, they’re on the kitchen roof, they’re up the flagpole. In the middle of the front row is a chair for the Sect Master, with a rug.\n\nWith a quarter of an hour to go, Ox eats nineteen dumplings for luck. They find him behind the shed with his head in a barrel. Han Feng looks at him. He looks down the line of boys, and there’s not a pair of legs in it that could hold Sparrow over a wall. He looks at his own knee, for a good long while.\n\nThen he looks at you.\n\n“No,” you say.\n\n“You’ve done it before.”\n\n“In a *shed*.”\n\n“Get in, kid,” says Han Feng. “Nobody’ll ever know.”`,
          { by: "3o", say: [
            `It’s black, and hot, and it smells of glue. You’ve got hold of a belt, and you can see one pair of small boots and a strip of snow. Outside, the whole sect is asking where you are. “Affairs of state,” says somebody. “Tonight! It’s a shame.”\n\nThe lion lies down like a dropped rug. There’s a hush. Through the gap under the cloth you can see the drummer’s boots, one stiff, one bent. He isn’t wearing the sack. He’s given it to Ox, to be sick in.\n\n*Dum.* It goes right through the ground and up into your teeth.`,
            `It’s black, and hot, and it smells of glue. You’ve got hold of a belt, and you can see one pair of small boots and a strip of snow. Outside, the whole sect is asking where you are. “Affairs of state,” says somebody. “Tonight! It’s a shame.”\n\nThe lion lies down like a dropped rug. There’s a hush. Through the gap under the cloth you can see the drummer’s boots, and next to them, sitting on a post, a flour sack with a horrible scowl. It’s doing the parade face. So he doesn’t have to.\n\n*Dum.* It goes right through the ground and up into your teeth.`,
            `It’s black, and hot, and it smells of glue. You’ve got hold of a belt, and you can see one pair of small boots and a strip of snow. Outside, the whole sect is asking where you are. There’s nobody in the chair. You’d shaken hands on it. Through the gap under the cloth you can see the drummer’s boots, and they turn, very slowly, away from the empty chair, until they’re pointing at the lion.\n\nThere’s a hush.\n\n*Dum.* It goes right through the ground and up into your teeth.`,
          ] },
          `You have a scratch. You fall in love with a cabbage. You couldn’t say how; there’s a drum, and it knows where your feet are. Then dum, dum, dukka-dum, and your knees go, and you lift. The boots leave the ground. The roar goes up, and after it the whole mountain’s, and there you are, bent double in the dark, and your face is doing something, and nobody will ever see it.\n\n“What’s it look like?” you shout.\n\nAnd Sparrow, who doesn’t talk, yells it all down to you. “Lanterns! There’s lanterns right to the river! There’s a gran on the ROOF! And there’s Senior!” The boots shift on your knees. “He’s crying! He’s crying, and he’s LAUGHING! He’s not even STOPPING!”`,
          `It’s three in the morning. The lion’s on trestles in the shed. Nine different people have told you what a pity it was that you missed it.\n\nHan Feng has his leg up on the turnips. He pulls the lamp over, and turns the back end inside out, up near the tail. “We’d a place in the old one,” he says. “In the lining. Every back man put his name there. Went right back to somebody’s grandad. You’d be bent over, you’d nothing else to look at, and you’d think, oh, hello.” There’s only one name in this one. It’s in charcoal, quite small. HAN FENG.\n\nHe holds out the stub to you. “Go on. Nobody’ll see it but the next fella.”`,
        ],
        ask: "The lamp hisses. He’s still got tear tracks down through the soot, and he hasn’t bothered with them.",
        answers: [
          { label: "Write your name under his", tone: "righteous", reply: `You write it small, like his. No title. It looks odd. You can’t think when you last wrote it by itself.\n\nHe holds the lamp close and reads it out under his breath, the way that he does with names. Then he licks a thumb and rubs out a smudge. “There,” says Han Feng. “That’s good company, that is.” He turns the lining back, and gives the lion a pat on the rump.\n\nYou finish the hotpot out of the pan, with one spoon. You can neither of you straighten up.` },
          { label: "Write “A Friend, with Two Good Knees”", tone: "demon", reply: `He reads it, and slaps the trestle so hard that the lion’s jaw drops open. “They’ll go mad,” he wheezes. “Fifty years on. Some poor lad with his head down there, going, *who*?”\n\nThen he takes the stub from you, and leans in with his tongue between his teeth. It takes him a while. He’s added a word to his own. It says HAN FENG, DRUM.\n\n“That bald fella never got to put his,” he says. “Budge up. Is there any more of that fish?”` },
          { label: "“Ox first. I was only holding his place.”", tone: "neutral", reply: `He goes quiet. Then he puts his head out of the door and bellows, and in a minute there’s Ox, green, in a blanket, saying sorry to the doorframe.\n\nThey have to show him where. He bends down and looks up inside the lion’s backside, and sees the name that’s there already, and he stays bent over for some time. He writes OX. It’s very neat. Then he gives the stub to you.\n\n“I’d never have thought,” says Ox, in awe, “that anyone would let me be next to anybody.”\n\n“Blow your nose, son,” says Han Feng, who’s using the tarpaulin.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Cloudpeak Lion",
    glyph: "獅",
    look: [
      `He sleeps on trestles by the wall of the Abode from spring to winter, a great red fellow with friendly teeth, the look of having come to the wrong house, and somebody’s names inside him, up near the tail. The cat has moved in.`,
      { by: "1o", say: [
        `In his mouth there’s a letter from a river fort, much read. It begins, *You fat old fool, I thought you were dead.*`,
        `Someone has painted a small neat plaque for the rear: *Finest in the Guard, Eight Years Running*. Han Feng says he’ll find out who.`,
        `The belt’s on its own hook, oiled, with the knee straps next to it. There are two sizes.`,
      ] },
      { by: "2c", say: [
        `The cabbage is kept with him. It’s a new cabbage every year.`,
        `The old tarpaulin’s folded next to him. Now and then it isn’t folded. Nobody asks.`,
        `Under the chin, where only the man who mends him would look, he’s got a smile like a wet dog’s.`,
      ] },
    ],
    lifts: ["mining"],
    art: "A handmade Chinese festival lion costume resting on wooden trestles in a lamplit shed at night after a celebration: a large friendly red lion’s head with long feathered eyelashes, round crystal eyes and blunt boar-tusk teeth, slightly lopsided, its long patchwork blanket body turned back at the tail to show a small charcoal scrawl in the lining; a big leather drum, spent firecrackers, a flour sack with a scowling face, a cabbage, a pan with one spoon, snow and lanterns through the open door. Warm painterly xianxia illustration, no people, 16:9.",
  },
  ends: [
    `Han Feng made a lion for New Year, and when his knee gave out he had to drum it in front of four villages with his own face on. The Sovereign was the back end, and signed the lining. The official account is that the Sovereign missed it.`,
    `Han Feng made a lion for New Year, and when his knee gave out he had to drum it in front of four villages with his own face on. Nobody has worked out who the back end was. The lining says it was a friend, with two good knees.`,
    `Han Feng made a lion for New Year, and when his knee gave out he had to drum it in front of four villages with his own face on. Ox had eaten nineteen dumplings. Somebody held his place, and made him sign first.`,
  ],
  later: [
    {
      who: "hanfeng",
      talk: {
        id: "hanfeng_ul_button",
        line: `Wrote to that river fort. Button. Did it on a bet with myself. Got one back this morning. He’s forty-three, kid. Got a chandler’s shop, four daughters. Says he can’t get through his own door. Heh. BUTTON.`,
        replies: [
          { say: "Was he making it up? The view?", back: `I asked him that. First thing. *He gets the letter out, though he plainly has it by heart.* “All of it, you great lump. It was generally foggy. But you sounded so happy down there.” *He folds it up again, very small.* Best lie I ever carried.` },
          { say: "Ask him up for New Year.", back: `Have done. He says he’ll need two lads for the lift. I said we’ve got one who can do it by himself. *He jerks his head at the yard. Something large is apologising to a gate.* Let him come and stand on THAT.` },
        ],
      },
    },
    {
      who: "luchen",
      talk: {
        id: "luchen_ul_lion",
        line: `You missed the LION, Big Brother! I looked and looked for you! It was the best back end I’ve ever seen! It was so NOBLE! I’ve asked everyone who it was, and Senior Han Feng says it was a man he met on the road!`,
        replies: [
          { say: "What a pity. I was busy.", back: `I know! You always are! So I remembered all of it for you! I’ll do it! *He does it, both ends, by himself, and it takes him some time.* And then there’s this bit, where it goes up, and you feel as if nothing bad could EVER get you!` },
          { say: "What was so good about it?", back: `The knees! They were so KIND! *He thinks hard.* You know how you can tell if somebody’s going to drop you? Well, that lion was never going to drop anybody! I’d know those knees anywhere! ...Why have you got a stiff back, Big Brother?` },
        ],
      },
    },
    {
      who: "hanfeng",
      talk: {
        id: "hanfeng_ul_sparrow",
        line: `Sparrow gave the orders at drill today. Without the head on. Stood up there about so high, and it came out of him like a cannon. Then he looks round to see who’d said it. I had to go and inspect a wall.`,
        replies: [
          { say: "You’re allowed to do it here, you know.", back: `I know I am. I did. Got halfway to the wall and thought, what for? Turned round. *He rubs his cheek with the back of his wrist.* Whole front rank got it. Not one of ’em fell over. Heh. Thirty years I’ve been told they would.` },
          { say: "Is he sleeping in it still?", back: `Nah. Hung it up. The cat has it. *A grunt.* He came and asked if somebody else might want a go, one who’s quiet. There’s a new lad, he says, who doesn’t talk. I didn’t say a word, kid. I just gave him the key to the shed.` },
        ],
      },
    },
  ],
};
