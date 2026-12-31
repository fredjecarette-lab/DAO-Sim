// Demoness Chi Lian's undertaking: a racing boat for the night shift. Kept from her own files: Auntie Lian in the hood, Old
// Pock and the lost shoe, two red stripes on a miner's cheeks, Captain Hong, the Plum Rain's clinking uncle, and that nobody
// but her nurse has ever let her lose.
import type { Undertaking } from "./types";

const SHAFTS = { art: "realmplaces/crimson_lotus_gorge_shafts", name: "The Cinnabar Shafts" };
const HALL = { art: "realmhall/crimson_lotus_gorge_hall", name: "The Hall of Rooted Lanterns" };
const RIM = { art: "realmplaces/crimson_lotus_gorge_rim_road", name: "The Rim Road" };
const PAVILION = { art: "realmplaces/crimson_lotus_gorge_pavilion", name: "The Green Landing" };
const CHAMBER = { art: "realmplaces/crimson_lotus_gorge_deep_spring", name: "Her Chambers" };

export const UNDERTAKING_CHILIAN: Undertaking = {
  id: "chilian",
  title: "The Night Shift’s Boat",
  hook: "Auntie Lian has bet her other shoe on a boat that doesn’t exist",
  place: SHAFTS,
  nick: { by: "1c", say: ["Clerk", "Fellow", "Trouble"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Other Shoe",
      open: {
        place: CHAMBER,
        pages: [
          `She has sent everyone out, even Captain Hong, and bolted the door herself. Then she sits down on the edge of the spring with one bare foot and one very expensive slipper, and doesn’t say anything, which from Chi Lian is like hearing a waterfall stop.\n\n“I’ve done something stupid,” she says. “You’re not to laugh until the end.”\n\nYou know about the hood. Some nights the Demoness of the Crimson Gorge puts on a miner’s hood and goes down to the shafts to play dice with the night shift, where she is only a loud woman called Auntie Lian who plays like a goat. Old Pock, who has one eye and no shame, won her left shoe weeks ago. It hangs over the shaft-mouth with a candle in it.`,
          `“Well, they got to talking about the Red Water.” Every autumn the six rim sects race their dragon boats down the river to the Gorge’s own landing, twenty paddles to a boat, while the Demoness lounges on a barge at the finish and hands out the cup. She has handed it out two hundred and ninety times. The rules say any boat may enter that has a dragon’s head, a drum and twenty backs. In all that time nobody from inside the Gorge ever has.\n\n“And that little foreman’s girl, the new one, says, why don’t we? And Pock says, in what, a bathtub? And they all laughed, boy. They laughed the way you laugh at a thing you’ve wanted for years.” She looks at her foot. “So I said I’d build them one.”`,
          `“Auntie Lian did, I mean. I bet the other shoe on it. And Pock held up that dreadful candle and looked at me with his eye and said, ‘Done, Auntie. And who’s going to help you? You can’t hold a hammer. You hold it like a teacup.’”\n\nShe has six hundred shipwrights at her call. She could have a boat by Thursday with cushions in it. She turns the slipper over and over. “If the Demoness gives it to them it’s a present. They’ll bow to it. They’ll keep it in a shed and dust it. It has to be Auntie’s, with bad corners.” The steam is coming off her in little anxious puffs. “I don’t know how to make anything, boy. I’m three hundred years old. I’ve only ever said ‘make it’.”`,
        ],
        ask: "She holds the slipper out to you, as if you might take that as well. “You may laugh now. Quickly.”",
        answers: [
          { label: "Laugh. Then ask where the hammer is", tone: "demon", reply: `You do laugh, and she hits you with the slipper, twice, and by the second she’s laughing too, with a hand over her face. “Under the bed,” she says through her fingers. “I bought it on Tuesday. I’ve been practising on a melon.”\n\nThe melon, when she shows you, has been struck eleven times. Not one of the blows is anywhere near the nail.` },
          { label: "“Then we’ll be bad at it together.”", tone: "neutral", reply: `“You’re not bad at anything. It’s your worst quality.” But the puffs of steam have slowed. She puts the slipper back on, stands up on it, crooked, and offers you her hand to shake, the way miners do, having spat in it first with enormous daintiness.\n\n“Partners,” says Auntie Lian. “Half the shoe’s yours.”` },
          { label: "“Three hundred years. It’s about time.”", tone: "righteous", reply: `Nobody talks to her like that. She turns it over, looking for the insult, and finds something else, and you watch her decide not to mention it. “About time,” she repeats. “Yes, all right.”\n\nShe takes a hammer out from under a silk cushion. It has never been used, and there is a ribbon on it. “Take that off,” she says, not meeting your eye. “It looked lonely in the shop.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "mangrove_wood", effort: 2, use: "planks that like hot water" },
        { kind: "resource", key: "thicket_crayfish", effort: 1, use: "supper for the shift" },
      ],
      beside: { skill: "logging", minutes: 15 },
      asides: [
        {
          id: "chilian_u1a",
          line: `You know why it has to be mangrove? It grows with its feet in hot mud and it doesn’t complain. I’ve known duchesses who couldn’t say as much. Mind your thumb, I need that later.`,
          replies: [
            { say: "How do you know about wood?", back: `I asked a carpenter. I said it was for a friend. He said, “Tell your friend to stop hitting melons.” There are no secrets in this Gorge, boy, I just like to think there are.` },
            { say: "You’ve blood on your sleeve.", back: `Sap! It’s sap. The tree’s called that for a reason. *She looks at it, pleased.* Three hundred years of blood on my sleeves, and this is the first I’ve come by honestly.` },
            { say: "Swing from the hip.", back: `From the hip? Why did nobody say? I’ve been swinging from the temper. Stand back. *The axe goes in and stays in.* Oh. Oh, I like that. Do that again. I mean, I’ll do that again.` },
          ],
        },
        {
          id: "chilian_u1b",
          line: `The shift wants feeding first. Pock says a crew that’s built a boat hungry rows it hungry. Crayfish, he says, a bucket of them, and he looked at me as if I’d never paid for a crayfish in my life.`,
          replies: [
            { say: "Have you?", back: `...No. What do they cost? Don’t tell me. If they’re cheap I’ll feel like a thief and if they’re dear I’ll feel like a fool.` },
            { say: "I’ll catch them. You cook.", back: `Cook. ME. I once boiled an egg by sitting near it. *She’s thinking about it, though.* How hot does the pot want to be? Because I’ve got hot.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Laying the keel",
        start: `Right. Long bit at the bottom, and everything else holds on to it. That’s how I run the Gorge. How hard can it be?`,
        mid: [`Is it meant to bend? It’s bending. I respect it.`, `That one’s MY peg. I hit it and it went in. Look at it. Look!`, `Hold still, boy, I’m measuring with you.`, `If Hong could see me now he’d have to lie down.`],
        splendid: `It’s straight. I’ve had my cheek on it from both ends and it’s STRAIGHT. We did that. I’m going to be unbearable until spring.`,
        fair: `It has a bit of a lean. So have I, after dinner. It’ll hold, and it’s ours, and if anyone says “corners” I’ll drown them.`,
        poor: `Well. It’s got... presence. We’ll put the bad end at the back, where only the people we’re beating can see it.`,
      },
      close: {
        pages: [
          `The keel lies on trestles at the shaft-mouth, long and red, and the night shift comes up out of the ground in ones and twos with their lamps still lit and goes quiet. There are seventeen of them. They walk round it. A big man called Dumpling lays his whole hand on it, the way you’d calm a horse.\n\nThe foreman’s girl, who is twelve and has the two red stripes on her cheeks, gets down and looks along the bottom with one eye shut. “It goes a bit left,” she says. “So do I, Bean,” says Auntie Lian from inside her hood, and the shift roars.`,
          `They eat the crayfish out of the bucket with their fingers. Nobody stands up when she reaches across them. Somebody tells her she’s got shell in her hair. You watch her sit wedged between Dumpling and a drill-man on an upturned ore tub, sucking a claw, with grease to the elbows, and you have seen her on a throne in rubies looking a good deal less like a queen.\n\nThen Old Pock’s one eye comes round to you and stays there. “And who’s this one, Auntie? He’s got clean nails. He’s been at that wood like he was paid by the peg.”`,
          `Seventeen faces turn. Under the hood Chi Lian has stopped chewing. She doesn’t look at you, and you understand that she is asking for something: that whatever you say next, it will be a thing that can sit on an ore tub.`,
        ],
        ask: "“Well?” says Old Pock. “Has it got a name?”",
        answers: [
          { label: "“I’m her clerk. I count the nails.”", tone: "righteous", reply: `“Clerk!” says Pock with deep satisfaction. “I knew it. It’s the neck.” And that’s that; you’re Clerk, to all of them, for good. Dumpling gives you the best claw, because it stands to reason that a clerk never gets enough to eat.\n\nOn the walk back along the red path she takes your arm. “I’ve had generals beg me for a title,” she says. “You took the worst one on offer and sat down in it as if it was warm.” She’s quiet for a few steps. “Clerk. Well. Mind you keep my accounts.”` },
          { label: "“I’m her fellow.”", tone: "neutral", reply: `There’s a great cheer, and somebody bangs a tub. “Auntie’s FELLOW!” Someone wants to know what’s wrong with you. Pock says it’ll be the eyes, poor lad, that he should know. Bean asks if you can row.\n\nChi Lian has gone the colour of the river. She, who has taken lovers the way other people take tea, can’t think of a thing to do with her hands. “He’s all right,” says Auntie Lian gruffly, to the bucket. She says it again on the way home, when she thinks you’ve fallen behind.` },
          { label: "“I’m the bad influence.”", tone: "demon", reply: `“You’re never,” says Pock. “She was like this before.” But they like it. You’re Trouble from then on. “Trouble, pass the vinegar.” “Trouble, hold this end.” Bean studies you hard and asks what the worst thing you ever did was, and seventeen people lean in.\n\n“Agreed to this,” you say, and the whole shift bangs on its tubs. Under the hood, for one moment, there’s the full white blaze of the Demoness’s smile. She puts a crayfish over it quickly.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "What Leaks",
      open: {
        place: PAVILION,
        pages: [
          `“She’s got ribs,” says Chi Lian. “She’s got sides. Dumpling says she’s got better hips than his wife, and his wife hit him, and then she came to look and agreed.” She has walked you down to the quiet green landing, where nobody comes, to tell you this out of the hearing of the palace. There’s a splinter in her thumb. She’s been showing it to people.\n\n“But there’s a gap between every plank you could post a letter through. It’s called caulking. You ram wool in the seams with a sort of blunt chisel and pour hot pitch on it.” She waggles her fingers and a curl of steam rises off each one. “And who’s got hot? Auntie has. Pock says I’m finally some use.”`,
          `She stops at the edge of the water. In the reeds, two of her terrible swans look up and then look away again, respectfully.\n\n“I went down there last night without the dice,” she says. “I just went. I sat on a tub and picked wool. Four hours, boy, for a queen with a treaty on her desk. The drill-man’s wife is having a baby, and they’ve a wager on the day, and I’m in for the ninth. And Pock coughs. He thinks I don’t hear it.” She throws a pebble at nothing. “I could fix that cough with one word to my physicians. And then they’d know, wouldn’t they? And I’d never hear about a baby again.”`,
        ],
        ask: "She glances at you sidelong. “Go on. You’re good. What does a good person do about the cough?”",
        answers: [
          { label: "“Send a healer to the whole shift.”", tone: "righteous", reply: `“All of them. So it isn’t him.” She turns it over. “From the Demoness, who’s heard that her cinnabar’s being coughed on, and is annoyed about the price.” Slowly she begins to grin. “I’ll have it read out. I’ll be VILE in it. They’ll grumble for a month, and nobody’ll thank me at all.”\n\nShe says it with such longing that you take her hand, the one with the splinter in it.` },
          { label: "“Bring him my mountain’s syrup. As Auntie.”", tone: "neutral", reply: `“Auntie’s fellow’s mother’s recipe,” she says at once, building it. “Tastes of feet. You have to hold his nose.” She’s delighted. A lie that size is a sort of present.\n\nA week from now Pock will tell the whole shift that it’s the worst stuff he ever swallowed and that he won’t have another drop, and he’ll hold out his cup.` },
          { label: "“Tell him you heard. That’s all he’d want.”", tone: "demon", reply: `She looks at you for a long time. “That’s harder than physicians,” she says.\n\nShe does it, though. She tells you afterwards that she sat down next to him and said, “That’s a bad chest, Pock,” and he said, “It is, Auntie,” and they picked wool for an hour. “And then he showed me how to roll it properly,” she says, as if it was a thing she’d won.` },
        ],
      },
      needs: [
        { kind: "resource", key: "yak_wool", effort: 2, use: "wool for the seams" },
        { kind: "resource", key: "marsh_snakehead", effort: 1, use: "fish glue" },
        { kind: "resource", key: "pine_resin", effort: 1, use: "pitch" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "chilian_u2a",
          line: `Yaks. I’ve ruled half the south, and I’m up to my shins in slush being looked at by a yak. It’s got eyelashes, boy. It’s got better eyelashes than me.`,
          replies: [
            { say: "It’s jealous of yours.", back: `Flatterer. *She bats them at the yak. The yak sneezes on her.* Right! That one’s going in the boat. Not the wool. The YAK.` },
            { say: "You could wait by the fire.", back: `I AM the fire. Look, there’s a dry patch wherever I stand. That’s why they’re all shuffling over, the big frauds. I’m the most popular girl on the steppe.` },
            { say: "Only take what it sheds.", back: `I know. Bean made me promise. “You mustn’t frighten it, Auntie.” I’ve made warlords cry, and I’m walking round behind a yak saying “excuse me”.` },
          ],
        },
        {
          id: "chilian_u2b",
          line: `Hong knows something’s going on. He found a wood shaving in my crown. He put it on a small gold dish and carried it to me without a word, like a man serving a warrant.`,
          replies: [
            { say: "What did you say?", back: `I said it was the fashion. By evening three ladies of the court had shavings in their hair. *She closes her eyes.* I’ll never know now if they’re loyal or mad.` },
            { say: "Tell him. He’d help.", back: `He’d help. He’d stand over them in full lacquer going “Hem”. I want it to stay mine a bit longer. *She picks at a tuft.* I’ve had a great many things, boy. I haven’t had many that were MINE.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Boiling the pitch",
        start: `You stir, I’ll be the stove. No, don’t light anything. Watch. *She puts both palms on the cauldron and looks unbearably smug.*`,
        mid: [`Smell that! That’s the smell of honest work. It’s disgusting.`, `Thicker. Pock says it should fall off the stick like a drunk off a wall.`, `Don’t look at me while I’m simmering, I lose count.`, `You’ve got it on your nose. Leave it. It suits you.`],
        splendid: `Black as my reputation and twice as smooth. Every seam, boy! I ran my finger down the lot and it came away clean!`,
        fair: `It’s gone a bit lumpy by the stern. I’ve told the lumps they’re on their honour.`,
        poor: `I may have got excited and boiled it dry. Twice. She’s caulked. Let’s not ask with what.`,
      },
      close: {
        pages: [
          `They launch her at midnight, by one lantern, off the green landing. Seventeen miners carry her down on their shoulders with their boots off so as not to be heard, and Bean walks in front, shushing people who aren’t talking. She slides in without a splash. She floats.\n\nNobody can cheer, so they jump up and down in silence, holding on to one another. Dumpling is crying. “In you get, Auntie,” whispers Old Pock. “First seat. It’s your shoe.”`,
          `Auntie Lian gathers her skirts and steps in, and sits, and spreads her hands on the wood like a woman sitting down to a feast. You see her face under the hood. She’s so happy that the river has begun to smoke.\n\nIt starts at her end. First a tick, then a trickle. A black tear runs down the inside of the plank she’s leaning on. She’s warm, you see. She has never been warmer in her life, and the pitch is only pitch; all along the seams it is softening, and letting go. “It’s wet,” says Bean. “Auntie, why’s it wet?”`,
          `She understands before anyone else does. You watch it land: that it isn’t the wool, or the glue, or anybody’s bad corner. It’s her. The boat goes down beneath her quite gently, in four feet of water, with a noise like a sigh, and leaves the Demoness of the Crimson Gorge sitting on the bottom with the river at her chin, and her hood floating.\n\nShe grabs it and jams it on, dripping. Nobody’s laughing. Somehow that is worse. “I’ll go,” she says, in a small, flat voice that isn’t Auntie’s or the Demoness’s. “It’s me. I’m what leaks. You’ll be all right if I go.”`,
        ],
        ask: "The shift looks at you. So does Old Pock, whose eye, you notice, doesn’t look very surprised.",
        answers: [
          { label: "Sit down in the river next to her", tone: "neutral", reply: `The water’s the temperature of a good bath. You lower yourself into it, boots and all, until it reaches your chin too, and say that it seems a fair spot.\n\nThere is a silence. Then Dumpling says, “Is it warm?” and wades in. Then the drill-man. In a minute there are nineteen people sitting in a sunken boat in the dark, passing round a flask, and Old Pock is explaining that all you want is a different sort of pitch. “One that likes it hot,” he says, looking straight ahead. “Like us.”` },
          { label: "“She doesn’t go. We find a better pitch.”", tone: "righteous", reply: `“Course she doesn’t,” says Old Pock, as if you’d said the river was wet. “Who said go? I’ve worked beside worse. I once shared a seam with a man who whistled.” He gives her his hand. It’s a hard brown claw, and he doesn’t snatch it back from the heat, though it must sting.\n\n“Some folk run warm,” he tells the shift. “It wants a pitch that’ll stand it, that’s all. There’s resin comes off a tree in the Wyrm Trench that only sets in fire. My granddad swore by it.” And he looks at her with his one eye, and says nothing else.` },
          { label: "“Leaks? You’ve just invented the hot tub.”", tone: "demon", reply: `It hangs there for one dreadful heartbeat. Then Bean snorts through her nose. Then all of them go, helplessly, stuffing their caps in their mouths so as not to wake the palace, and Auntie Lian, up to her neck in her own shipwreck, stares at them in outrage, and her mouth begins to shake.\n\nShe laughs until she has to be held up. “I SANK it,” she keeps saying. “I sat on it and I SANK it.” She’s told that story everywhere since. She never tells anyone what she said before the joke, and nor will you.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Twenty Backs",
      open: {
        pages: [
          `“Seventeen,” says Old Pock. He has it scratched on the wall. “And Auntie’s eighteen, if she doesn’t get over-excited. And {nick}’s nineteen.” He means you. “Rule says twenty.”\n\nThe boat’s been raised, and drained, and is drying on her trestles, and the shift is standing round being one short. Everybody in the Gorge with a strong back is either on the day shift, who think it’s a joke, or in the Crimson Guard, who’d have to report it. “My gran would,” says Dumpling. “She’s ninety.”`,
          `And that is when there’s a cough behind the ore carts, of the sort that has been drilled for a hundred and sixty years.\n\nA large man steps out into the lamplight. He is dressed as a miner in the way that a cathedral might be dressed as a shed. His clogs are polished. He has rubbed dust into his moustache with a ruler. “Good evening, fellow workers,” says Captain Hong of the Crimson Guard, staring over everyone’s heads. “I am Cousin Hong. I am a cousin.”`,
          `You could hear a pin drop down the shaft. Auntie Lian’s hood has turned very slowly in his direction, and wisps of steam are coming out of it. “Whose?” asks Bean.\n\nSweat runs down the captain’s temple and makes a small clean line. He has followed her, you realise, every night since the first. He has stood in the dark with his sword while she picked wool. He knows about the baby and the crayfish and the river. And he hasn’t come to fetch her home. He’s come because he can count. “I row,” says Captain Hong hoarsely. “I used to. I was quite good.”`,
        ],
        ask: "Auntie Lian’s voice is as smooth as oil. “Well, {name}? You’re the one with sense. Do we know this man?”",
        answers: [
          { label: "“He’s my cousin. We don’t talk about him.”", tone: "neutral", reply: `“Runs in the family, then,” says Old Pock, looking from one of you to the other, “the nails.” Hong’s chest goes down by about a foot. He turns to you and gives you, his lord, whom he has never once addressed without a title, a slap on the shoulder that nearly puts you in the ore cart.\n\n“Cousin,” he says, appalled at himself.\n\nLater, passing behind Chi Lian, he murmurs to the air, “I saw nothing, madam. I have seen nothing for eleven weeks.” “You’re a terrible cousin,” she murmurs back, and her eyes are wet.` },
          { label: "“Never seen him. But look at those arms.”", tone: "demon", reply: `“That’s true,” says Dumpling, and squeezes one. The Captain of the Crimson Guard stands to attention and is squeezed. They give him an oar. They give him a tub to sit on. Bean tells him that his clogs are too shiny and shows him how to scuff them, and he does it, wincing at every stroke.\n\n“He’ll do,” says Auntie Lian. She walks once round him. “He looks to me like a man who never had any fun in his life.” “No, m...” says Hong. “No, Auntie. I’m told it’s not too late.”` },
          { label: "“He’s the best man I know. He’s in.”", tone: "righteous", reply: `Nobody says anything clever. Hong looks at you, and then he takes a great interest in the roof of the shaft.\n\n“Well, that’s good enough,” says Pock, and scratches a twentieth line. Auntie Lian says nothing at all until they’re all busy with the paddles. Then she goes and stands next to him, a head shorter, both of them facing front.\n\n“You’ve dust in your moustache,” she says. “Yes, madam.” “It’s an improvement.” “Thank you, madam.” She punches him in the arm, hard, and walks off quickly into the dark.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ravine_oak", effort: 1, use: "twenty paddles" },
        { kind: "resource", key: "frost_opal", effort: 2, use: "a cold stone for her seat" },
        { kind: "dish", key: "sturgeon_lotus_rolls", qty: 5, use: "a crew’s supper" },
      ],
      beside: { skill: "mining", minutes: 25 },
      asides: [
        {
          id: "chilian_u3a",
          line: `It’s Pock’s idea, the opal. Sit her on something that’s colder than she is, he says. A cushion of ice. I’ve had thrones, boy, and nobody ever thought about what I’d be like to sit NEXT to.`,
          replies: [
            { say: "I like sitting next to you.", back: `You’re a lunatic, and you’re warm-blooded, and you’ve got scorch marks on three good robes. *She bumps her hip against yours.* I’ve had them all kept. The robes.` },
            { say: "He’s fond of you.", back: `He’s fond of AUNTIE. *The pick goes in, harder than it needs to.* He’d kneel to the other one. That’s the trouble with it. I’m jealous of a hood.` },
            { say: "Does he know, do you think?", back: `Pock? He’s got one eye. *She stops with the pick in the air.* ...He’s got one eye. Oh, don’t. Don’t say things like that when I’m holding something.` },
          ],
        },
        {
          id: "chilian_u3b",
          line: `We rowed on dry land last night. Twenty of us on benches in the mud with the paddles, going nowhere. Hong was stroke. He shouts, boy! He’s got a voice like a landslide. A hundred and sixty years, and I thought that family only coughed.`,
          replies: [
            { say: "What does he shout?", back: `“AND I THANK YOU, AND PULL.” He can’t help the manners. Half the shift’s saying it now. Dumpling said it to his soup.` },
            { say: "How are you at rowing?", back: `I catch crabs. That’s what it’s called when the oar hits you in the chest. I’d assumed it would be more romantic. *She rubs her ribs, glowing.* Nobody even said sorry to me, boy. They just said “Again.”` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Supper for twenty",
        start: `Twenty backs, twenty bellies. I’ve never fed anyone who wasn’t going to be executed or married. Tell me what to do and don’t laugh.`,
        mid: [`Is that a pinch? You’ve got enormous hands. What’s a pinch in MY size?`, `Don’t light it, I’m right here!`, `I tasted it. It tasted of something. I’m so proud.`, `Dumpling has thirds. Put in more of whatever that is.`],
        splendid: `They went quiet. All of them. I thought I’d poisoned them, and it was just good! *She’s holding an empty dish against her chest like a baby.*`,
        fair: `Slightly burnt on the bottom, slightly raw on the top. “Like the Gorge,” says Pock. He had two.`,
        poor: `We’ll say it was a test of character. They all passed. Bean’s dog didn’t.`,
      },
      close: {
        pages: [
          `The first night all twenty of them row on real water, they go in a circle. The second night they go in a larger circle. On the third, with her sitting up in the bow on a cushion of frost opal, wrapped in a wet blanket and muttering “cold, cold, I am a cold and boring woman,” the boat stays tight as a drum, and for eleven strokes together everybody pulls at once.\n\nIt’s like a hand closing. The whole river seems to get out of the way. Then Dumpling is so surprised that he drops his paddle, and it’s over, and nobody can speak.`,
          `They drift. Behind them the Gorge steams red under its own sky, and the shoe hangs over the shaft-mouth, very small, with its candle.\n\n“That was it, wasn’t it?” says Bean. “That’s the thing.” “That’s the thing,” says Cousin Hong. He’s still holding his oar straight up and down in front of him, like a sword on parade, and he’s looking at Chi Lian’s back. “If I may. A crew wants a word. Something short. For when it hurts. The Iron Whisk have ‘Honour’, and the Bronze Bell just shout ‘Bronze’.”`,
          `They argue it all the way home. The drill-man wants ‘Supper’. Bean wants ‘Dragons’. In the end they’re all looking down the boat at the steersman, because he’s the only one facing them.`,
        ],
        ask: "“You pick, {nick},” says Old Pock. “You’ve got to look at us while we do it.”",
        answers: [
          { label: "“‘Again.’ It’s what you say to her.”", tone: "righteous", reply: `They try it. “Again!” and twenty paddles go in. “Again!” It’s a good word. It’s got a floor under it. By the landing they’re grunting it like one large animal.\n\nChi Lian hasn’t said it with the rest. When you hand her out of the bow she keeps hold of your sleeve. “They do, don’t they,” she says. “I fall on my face, and they don’t gasp, and nobody’s flogged for the puddle. They just say it.” She tries it over, under her breath. “Again.” The river smokes a little round her ankles.` },
          { label: "“‘Shoe.’ We’re rowing for a shoe.”", tone: "demon", reply: `“SHOE!” roars Dumpling, and they have it, it’s theirs, there was never going to be another. “SHOE!” Twenty paddles. “SHOE!” A window opens in the palace. Hong, tears of joy or shame running into his moustache, is louder than anyone.\n\n“Two hundred and ninety years,” says Chi Lian, limp against your shoulder. “Honour. Glory. Bronze. And when they write up the chronicle of my reign, boy, it’ll say a boat came down the Red Water shouting ‘shoe’.” She wipes her eyes with the wet blanket. “I’ve never wanted anything so much in my life.”` },
          { label: "“‘Quietly.’ Someone’s always asleep.”", tone: "neutral", reply: `They like that more than you expected. It’s the night shift’s own joke: in all their lives they’ve never once been allowed to slam a door. So they row to a whisper. “Quietly,” breathes Hong, and twenty paddles slip in like knives. “Quietly.” You’ve heard war-cries that were less frightening.\n\n“That’s us,” says Pock at last. “Nobody ever does hear us. They just find it’s been done.” In the bow the hood is bent low. She rules these people, and she’s thinking about it. You can tell by the steam.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ IV */
    {
      title: "The Dragon’s Face",
      open: {
        place: HALL,
        pages: [
          `It’s a proper audience, with trumpets. Chi Lian lies along the lotus-stone in rubies, one bare foot in the water, bored to the bone; and in the spring below her, wet to the knee, stands a master of the Jade Needle with a scroll.\n\n“It has come to our notice,” he says, “that certain labourers of Your Magnificence intend to enter the Red Water. In an ore barge, one hears. With pretensions.” He permits himself a smile, and the masters behind him permit themselves one too. “The six sects feel, with the deepest respect, that it would lower the tone.”`,
          `You’re standing at her shoulder, where the lord of the Gorge stands. So you’re close enough to see that she has a bruise the size of a plum under her bracelet, from the oar.\n\n“Labourers,” says the Demoness lazily. “My labourers?” “It would be a kindness to stop them, Magnificence. They’ll only be laughed at.” “Mm,” she says. The water round his knees has begun to tick, very faintly, the way a kettle does. By the door, in perfect lacquer, Captain Hong is looking straight ahead. There’s a blister on his thumb. “They have a dragon’s head, I suppose?” she asks the ceiling. “The rules do say a dragon’s head.” “We understand,” says the master, “that they have a bucket.”`,
          `It’s true. The boat’s finished but for the head, and nobody in the shift can carve. There is a bucket on the prow. Bean has painted eyes on it.\n\nShe can’t say a thing. If the Demoness favours the miners’ boat, every sect on the rim will row backwards to let it win. She turns her head on the lotus-stone and looks up at you, languid and amused, for the whole court to see; and only you can see how hard she’s holding your sleeve.`,
        ],
        ask: "“What do you say, my lord?” she purrs. “Shall I forbid my moles their little bucket?”",
        answers: [
          { label: "“Forbid it? I’ve money on the bucket.”", tone: "demon", reply: `The court laughs, because the lord of the Gorge has made a joke. The Jade Needle laughs too, a beat late. “How much?” calls somebody from the Bronze Bell. You name a figure. The laughing stops.\n\nBy nightfall there isn’t a sect on the rim that hasn’t bet against you, heavily, out of pure greed, which means that not one of them can afford to lose on purpose. “You wicked, wicked man,” she breathes in your ear, with her fan up. “You’ve made it FAIR.”` },
          { label: "“The rules say any boat. Read them out.”", tone: "righteous", reply: `Hong reads them out, in the landslide voice, all forty-one clauses. It takes an hour. Nobody may leave the water. By clause thirty the masters have gone pink to the thigh, and by the end of it no man in the hall could claim he didn’t hear “any boat, of any house or none.”\n\n“Well,” says the Demoness, yawning like a cat. “If it’s the RULES.” She doesn’t let go of your sleeve until the last of them has waded out. “I wrote that clause,” she says. “I was twenty. I’d forgotten. I think I was hoping.”` },
          { label: "“Let them come last. It’ll amuse you.”", tone: "neutral", reply: `“It might,” she allows. She waves a hand; the master bows; the moles may have their bucket and be laughed at. It’s exactly what the Demoness of the Crimson Gorge would say.\n\nWhen the hall is empty she sits up and pulls off her rings one by one. “They believed that,” she says. “They believed I’d sit on my barge and laugh at Bean.” Another ring. “I would have, you know. A few years ago. I’d have had a cushion brought.” You sit down on the wet step beside her, and she leans her whole weight on you, rubies and all.` },
        ],
      },
      needs: [
        { kind: "resource", key: "qilin_horn", effort: 2, use: "its horns" },
        { kind: "resource", key: "ember_thistle", effort: 1, use: "its beard" },
        { kind: "resource", key: "cinnabar_ore", effort: 2, use: "red for its face" },
      ],
      beside: { skill: "foraging", minutes: 25 },
      asides: [
        {
          id: "chilian_u4a",
          line: `Thistles! For a beard! Dumpling’s wife says a dragon’s beard should crackle when it’s cross. She’s eight months gone, she’s been cross since harvest, and I’m not arguing with her.`,
          replies: [
            { say: "Is it still the ninth?", back: `The ninth of the month, a girl, and I’ll clean up. *She sucks a pricked finger.* I had Hong ask the astrologers. That’s not cheating. That’s research.` },
            { say: "What do they call the baby?", back: `They won’t say. The drill-man went red. *She has gone a bit red herself.* Bean told me. If it’s a girl they’re calling it Lian. “After Auntie.” After AUNTIE, boy. I had to go and stand in the river.` },
          ],
        },
        {
          id: "chilian_u4b",
          line: `The sects all have the same dragon, did you know? Teeth. Two hundred and ninety years I’ve sat there being roared at by carpentry. What’s ours going to look like?`,
          replies: [
            { say: "Like it knows something.", back: `Like it’s been dealt a filthy hand and can’t wait to play it! *She tries the face on you, and the thistles nearest her catch fire.* ...Like that. But flame-proof.` },
            { say: "Like Old Pock.", back: `One EYE! Oh, it could WINK at them. As it goes past. *She has to sit down in the thistles, and then has to get up again very quickly.*` },
            { say: "Like it’s having a lovely time.", back: `*She stops picking.* They never are, are they? The dragons. You’d think somebody’d have noticed. All that river and all that sky, and a face like a tax bill.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Giving it a face",
        start: `I’ll do the eyes. I’ve got the steadiest hand in the Gorge when it’s a throat, so an eyelid should be nothing.`,
        mid: [`Hold the horns. No, higher. It isn’t a GOAT.`, `Red! More red! Give it the good red, from the bottom shelf!`, `It’s looking at me. I don’t know who it reminds me of.`, `Careful with the nose. A nose is a whole personality.`],
        splendid: `Oh, look at it. LOOK at it. It’s about to say something dreadful, and I can’t wait.`,
        fair: `One horn’s higher. It looks as if it’s raising an eyebrow at someone. Leave it. LEAVE it, it’s perfect.`,
        poor: `It’s got a squint. Bean cried, because she loves it. We’re keeping the squint.`,
      },
      close: {
        pages: [
          `The bucket comes down with full honours. Bean keeps it. In its place, on the prow, red and wet and grinning in the lamplight, is the only dragon on the Red Water that looks as if it’s been told a joke.\n\nThe shift can’t leave it alone. They pat it on the way down to work, and they pat it on the way up. “Evening, gorgeous,” says Dumpling to it. His wife says that he’s never once said that to her, and he says it to her, and there’s a short uproar.`,
          `Then, two mornings before the race, you come down with Chi Lian by the back path at first light and find the trestles standing in a puddle. There are nineteen holes in the hull. They’re very small and very neat, bored from below with something as thin as a hair, and each has been stopped with wax so that it would have held until about the middle of the river.\n\nJade needles. She picks one out of the mud and turns it to the light.`,
          `She doesn’t shout. You’ve seen her shout; it’s a sort of weather, it passes. This is the other thing. Every lantern along the shaft-mouth goes out, and the river below you draws back from its own bank. “Bean sits there,” she says softly, with a finger on the third hole. “She can’t swim.”\n\nShe pushes back her hood. There isn’t a scrap of Auntie in the face beneath it. “I’m going up to the rim,” says the Demoness of the Crimson Gorge, “and when I’ve finished, there’ll be five sects.”`,
        ],
        ask: "Below, the night shift’s lamps are coming up the ladder, one by one. In a moment they’ll see her. She’s waiting for you to get out of the way, or not.",
        answers: [
          { label: "Pull up her hood. “Plug it. Then beat them.”", tone: "righteous", reply: `You do it with both hands, as you’d do it for a child in the rain. Under the cloth she’s shaking and hot as an iron. You hold on to the edges of the hood and wait. It takes a long time.\n\n“Beat them,” she says at last, through her teeth. “In the BOAT.” “In the boat.” “In front of everyone.” “With a wink.” She lets out one long scalding breath. When Pock’s head comes up over the ladder, there’s nobody there but Auntie Lian with her sleeves rolled up, swearing like a drain over nineteen holes. The swearing, you think, does her good.` },
          { label: "“Go on. I’ll hold your cloak.”", tone: "demon", reply: `She actually starts to hand it to you. Then she sees your face, which isn’t joking, and hers changes. You mean it. If she wants five sects by breakfast, you’ll carry the cloak and the shovel.\n\n“Oh, damn you,” she says. “Now I have to be the sensible one.” She turns the needle over in her fingers. And then, by degrees, that slow honeyed smile comes up like a sunrise over a battlefield. “Hong. Find whose this is. Have it polished. Have it sent back to him, on a cushion, with my compliments, on the morning of the race. And NOTHING else.” She pulls up the hood. “Let him wonder what it means.”` },
          { label: "“Look down. They’re nearly here.”", tone: "neutral", reply: `She looks. A line of little lights is climbing up out of the dark, and somebody at the bottom is singing the filthy song about the abbot. In about a minute she’ll be the Demoness to them, for good.\n\nYou don’t say anything more. You see her weigh it, a sect in one hand and a tub to sit on in the other. When she drags the hood forward it’s with such violence that a stitch goes. “I sewed that hem,” she mutters. “I’ll have to do it again.” Then Dumpling’s head comes up, and she sings him the last line of the song, a bit flat.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ V */
    {
      title: "The Honest Drum",
      open: {
        place: CHAMBER,
        pages: [
          `The holes are plugged. The race is the day after tomorrow, or it was: she’s had it put off ten days “for the Demoness’s headache”, and Auntie Lian complained louder than anyone. Now it’s late, and she’s lying on her stomach on the warm tiles, drawing a drum with a wet finger and watching it dry.\n\n“It’s got to stand the steam,” she says. “An ordinary skin goes slack on the river, and then you’re rowing to somebody slapping a pudding. Salamander, Pock says. Lives in lava and never sags.” She draws another. “They’ve voted. I’m drum. I can’t row for toffee, but Hong says I’ve got ‘an unusually forceful sense of time’.”`,
          `You wait. There’s something else; she’s been working round it since supper like a cat round a bath.\n\n“When I was nine, I beat a grandmaster at Go,” she says to the tiles. “I went to bed so proud I couldn’t lie flat. And I heard him on the stairs, laughing. He’d let me. They all had, all along, everybody, the tutors and the guards’ children and the little boy I raced to the well.” The drum dries. She doesn’t draw another. “I haven’t known since. Not once. I win and I win, and I’ve no idea if I’m any good at anything. It’s like eating and never getting full.”`,
          `“And that lot down there,” she says. “They don’t let me. Pock took my shoe. Bean says I drum like someone falling downstairs. They’re the only people alive who’ll tell me I’m rotten, and in ten days they’ll get in a boat with me and find out.” She rolls over and looks at you upside down, and there’s no honey in it at all. “You could tip it. You’re strong enough to blow every boat on that river into the bank by sneezing. So could I. It’d be so easy. I’d hardly notice I’d done it.”`,
        ],
        ask: "“So I want you to promise me something,” she says. “And I don’t know which thing.”",
        answers: [
          { label: "“I’ll let you lose. I swear it.”", tone: "righteous", reply: `It’s the strangest vow you have ever made to anybody, and you make it properly, with your hand flat on the stone. She listens with her eyes shut.\n\n“Say it again,” she says. You do. She gropes for your hand and puts it on her forehead, where the frown is. “There’s poems to me,” says Chi Lian. “There’s a whole hymn. Do you know, I think that’s the nicest thing anyone’s ever said?”` },
          { label: "“If you cheat, I’ll tell Bean.”", tone: "demon", reply: `Her eyes fly open. “You WOULDN’T.” “In front of everyone.” She stares up at you, truly shocked, and then she starts to shake, and it’s some time before you can be sure that it is laughing.\n\n“That would do it,” she gasps. “That’d hold me. Not Heaven, not chains. A twelve-year-old being disappointed.” She pulls you down on to the tiles next to her. “Blackmailer,” she says into your neck, warmly. “Swine. Do it. Promise.”` },
          { label: "“We both keep our hands to ourselves.”", tone: "neutral", reply: `“You haven’t kept your hands to yourself since the day we met,” she says, but her fingers come up and hook round yours. “Both of us. No qi. No little nudges. Not even if we’re losing.” “Especially then.” “Not even if it’s by a NOSE.”\n\nIt costs her something, that one. You can feel it go through her arm. “Then it’ll be real,” she says after a while. “Whatever it is.” She sounds the way other people sound at the top of a high diving rock. She doesn’t let go of your fingers until she’s asleep.` },
        ],
      },
      needs: [
        { kind: "resource", key: "salamander_skin", effort: 2, use: "a skin that never sags" },
        { kind: "resource", key: "dragonblood_resin", effort: 2, use: "Pock’s granddad’s pitch" },
        { kind: "dish", key: "still_heart_tea", qty: 4, use: "for the drummer’s temper" },
      ],
      beside: { skill: "alchemy", minutes: 25 },
      asides: [
        {
          id: "chilian_u5a",
          line: `I’ve been drinking that tea. Still-Heart. Four cups. I’ve never been so calm in my life, boy, it’s horrible. A guild-master lied to me this morning and I said “Never mind.” He fainted.`,
          replies: [
            { say: "Can you drum on it?", back: `Beautifully. Like a clock. Bean says it’s got no filth in it. We’re trying two cups. *She holds out her hands. Only one of them’s smoking.* There. Half a menace.` },
            { say: "I miss the shouting.", back: `*A great wash of heat, all at once; the leaves on the bench curl.* Don’t say that to me, I’ve only just got it down. ...Do you really? The SHOUTING?` },
            { say: "Is he all right?", back: `I sent him a fruit basket. He fainted again. I can’t win. *She hears what she’s said, and her mouth twitches.* That’s rather the point of all this, isn’t it?` },
          ],
        },
        {
          id: "chilian_u5b",
          line: `The baby came. It’s the ninth. It IS the ninth, boy, I’ve cleaned the lot of them out. Sixty-one coppers. *She opens her hand and shows you, as if they might fly off.* I’ve never been given change before.`,
          replies: [
            { say: "And is it a girl?", back: `It’s a girl. It’s got no hair and it’s furious. They let me hold it, and I was so frightened that I went stone cold all the way through. Pock said, “Steady, Auntie.” I didn’t burn it. I didn’t even warm it.` },
            { say: "What will you do with sixty-one?", back: `Nail them to the drum. All round the rim, for luck. The Bronze Bell’s got gold on theirs. *She counts them again.* Theirs didn’t have to be WON.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Stretching the drum",
        start: `Pull it tight. Tighter. I want it so taut that it hums if you insult it. And then sixty-one coppers, all the way round.`,
        mid: [`Dum. Dum. No, that’s a pudding. Pull!`, `Mind the coppers! That one’s from the drill-man, it’s got teeth marks.`, `Listen. Ssh. It’s got a heartbeat.`, `That’s nearly it. That’s nearly the noise in my head.`],
        splendid: `*One blow. Every pebble on the shore jumps, and across the river a window falls shut.* ...Oh, that’s me. That’s what I sound like. I never knew.`,
        fair: `It’s got a rattle in it. So’s Pock. We’ll call it character and hit it harder.`,
        poor: `It goes “dup” rather than “dum”. Hong’s changed the stroke to suit. He says a gentleman adapts.`,
      },
      close: {
        pages: [
          `The last practice is a bad one. The dragonblood pitch has set like red glass and doesn’t so much as sweat when she sits on it, and the drum’s a thunderclap. But they’re frightened now, all of them, and it’s got into the wood. Dumpling’s late on every stroke. The drill-man hasn’t slept, on account of the baby. Hong says “thank you” at the wrong time.\n\nThey tie up without looking at each other. “We’ll be laughed at,” says somebody in the dark, and nobody asks who.`,
          `Chi Lian is sitting in the bow with the sticks in her lap. You think she’ll make a speech. She’s made speeches that emptied cities. She opens her mouth, and shuts it.\n\nThen Old Pock gets up. It takes him a while, because of his knees. He makes his way down the boat, hand over hand, past all of them, until he’s standing in front of her, and there he does a thing he’s never done before. He takes off his cap.`,
          `“I’ve been on nights for fifty-one years,” he says. “I’ve seen that light go on in the high window at the third bell, and stay on, and I’ve thought, there’s someone else who’s on nights. I’ve had a cough since spring, and I’ve got syrup. The rope on number four was rotten, and one morning it was new. I’m not a clever man, Auntie. But I’ve only the one eye, so I’ve always had to look properly.”\n\nNot a paddle moves. Under the hood there’s no steam at all. He turns his cap round. “I just wanted to say, before we go and make fools of ourselves. We’d sooner lose with you than win with anybody.” And he puts his cap on again, and it’s Pock. “That’s all. You drum like a goat.”`,
        ],
        ask: "He knows. They all know; you can see it going along the benches; they’ve known for weeks. She hasn’t moved. She doesn’t turn round, but her hand has come out behind her, open, feeling for you.",
        answers: [
          { label: "Take it. “Again?”", tone: "neutral", reply: `“...Again,” she says. It comes out as a croak. She wipes her nose on her sleeve, all along the arm, like Bean. Then she picks up the sticks.\n\nThey go out once more in the dark. Nobody’s late. You steer by the candle in the shoe, and twenty backs go down and up in front of you like one creature breathing, and all the way out and all the way home she never stops crying, and she never drops a beat.` },
          { label: "“You heard him. Drum, goat.”", tone: "demon", reply: `There’s one appalled second. Then she makes a sound that begins as a sob and ends up as the filthiest laugh on the river, and flings a drumstick at Pock, and he catches it. “GOAT!” howls Dumpling. “GOAT! GOAT! GOAT!” The Captain of the Crimson Guard is on his feet, beating time on his own head.\n\n“I’ll have you all boiled,” she shrieks. “Every one of you! Hong, you first!” “YES, AUNTIE,” they bellow back at her, and somebody pushes off, and she’s drumming before they’ve all sat down.` },
          { label: "Push back her hood for her", tone: "righteous", reply: `You ask first, with your hand on the edge of it, and she nods. The cloth comes down. There she is, red-eyed, with her hair flat, in a patched smock with sixty-one coppers at her knee: the terror of the south.\n\nNobody bows. You see her brace for it, and it doesn’t come. Bean leans out from the third bench to have a good look. “You’re prettier than the shoe,” she says finally, and that seems to cover it. “Right,” says Pock. “From the top. And I thank you, and PULL.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ VI */
    {
      title: "The Red Water",
      open: {
        pages: [
          `“They’ve got to sleep,” says Chi Lian. “That’s the whole of it. I’ve asked Pock what a crew needs before a race, and he said a dry bed and a night in it, and that they haven’t any of them had a night since they were twelve.”\n\nIt’s the eve. She’s in the hood, sitting on her heels at the top of number four shaft, looking down into the dark and biting her thumb. “The day shift won’t cover for them. The day shift think it’s hilarious. If the veins aren’t worked tonight the furnaces go out, and half the south gets no cinnabar. And if I order it...” She doesn’t finish. She doesn’t have to.`,
          `“So I thought we might,” she says.\n\nIt takes you a moment. She has two picks with her, and a lunch tied up in a cloth. She has already written it on the board at the shaft-mouth, where they chalk who’s down: *Auntie. {nick}.* Under it, in a rigid military hand, somebody has added *Cousin*, and under that there is a large, muddy paw-print.\n\n“Bean’s dog,” says Chi Lian. “He wants to help.” She stands up and settles the two red stripes on her cheeks with her thumb, first one, then the other, and turns round to be looked at. “One night. The four of us and three hundred feet of rock. Well, boy? Have you ever done an honest day’s work?”`,
        ],
        ask: "From up the hill comes an odd sound. It’s snoring, a whole row of it, in the middle of the night.",
        answers: [
          { label: "“Once. I didn’t care for it.” Take a pick", tone: "demon", reply: `“Nor me,” she says happily, and goes backwards down the ladder.\n\nBy the third hour she’s discovered that nobody can see her, and that a pick is an excellent thing to hit rock with when you’re thinking about the Jade Needle. By the fifth she’s singing the one about the abbot. Hong, two levels down, supplies the bass.` },
          { label: "Draw the stripes on your own cheeks", tone: "righteous", reply: `She watches you do it. You’ve no mirror, so you get one of them crooked, and she licks her thumb and puts it right, and her hand stays there against your face for a moment longer than it needs to.\n\n“It’s supposed to be your foreman who does that,” she says. “On your first day.” Then she clears her throat, and shoulders her pick, and goes down first, so that you can’t see her face.` },
          { label: "“What’s in the lunch?”", tone: "neutral", reply: `“Rolls.” She’s defiant about it. “I made them. By myself. I didn’t set fire to anything that mattered.” They are, you find at the bottom of number four, by the light of one lamp, extremely heavy and slightly scorched, and she watches every bite go down.\n\nYou eat three. You’d have eaten them if they were gravel. “They’re good,” you tell her, and she says, “Liar,” and it’s the most contented you’ve ever heard her.` },
        ],
      },
      needs: [
        { kind: "resource", key: "fire_agate", effort: 2, use: "the night’s tally, their share" },
        { kind: "resource", key: "magma_eel", effort: 1, use: "breakfast for a crew" },
        { kind: "pill", key: "ginsengVigorPill", qty: 5, use: "for the drill-man, mostly" },
      ],
      beside: { skill: "mining", minutes: 35 },
      asides: [
        {
          id: "chilian_u6a",
          line: `Every lump they send up, I’ve got the first one. Three hundred years of them, on the walls of my wine cellar. I always thought it was a pretty custom. *She leans on the pick, breathing hard.* Nobody told me they were HEAVY.`,
          replies: [
            { say: "You know now.", back: `I do. *She looks at her palms. There’s a proper row of blisters.* I’m going to have to change some things down here, boy. Quietly. A rope at a time. So they grumble about it.` },
            { say: "Rest. I’ll do yours.", back: `You will not. Dumpling’s number is forty carts and we’re on thirty-one. I’m not having it chalked up that Auntie went home early. *She spits on her hands.* It’s supposed to help. It’s vile.` },
          ],
        },
        {
          id: "chilian_u6b",
          line: `If we lose tomorrow, will you mind? I don’t mean will you be kind about it. You’re always kind about it. I mean, will you MIND?`,
          replies: [
            { say: "I’ll be sick about it.", back: `Oh, good. *It bursts out of her.* Oh, thank goodness. Me too. I thought I was supposed to have learned something and not care. I want to WIN, boy. I want to win so much my teeth hurt.` },
            { say: "Not if you’re laughing.", back: `I’ll be laughing either way. It’s what I do. *A few strokes in silence.* You’ll know which kind, though. You’re the only one who ever does. Look at me when we cross. Then you’ll know.` },
            { say: "Ask me at the finish.", back: `That’s a gambler’s answer. *She gives you a filthy look, full of love.* I taught you that. I’m ruining you. Pass the lamp.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "The last mile",
        start: `There’s the drum. There’s the river. Don’t think about them, don’t look at the banks. Breathe when I hit it, and pull when I hit it, and we’ll see. We’ll just see.`,
        mid: [`Dum. That’s the Willow Knife behind us! Don’t look!`, `Dum. Breathe! Dum. BREATHE, you’re no good to me blue!`, `They’ve stopped laughing. Do you hear that? They’ve stopped!`, `Dum. Dum. Oh, we’re FLYING, boy, we’re flying!`],
        splendid: `Four boats! We’ve gone past FOUR of them! There’s only the Iron Whisk! I can see their paint! PULL!`,
        fair: `Three behind us, two in front, and nobody’s dead! There’s half a mile left in this river! AGAIN!`,
        poor: `We hit the bank. A bit. It’s fine! We bounced! They weren’t expecting us from THERE!`,
      },
      close: {
        place: RIM,
        pages: [
          `This is how they’ll tell it on the rim for years. Six painted dragons came down the Red Water with their teeth bared, and behind them, out of the steam, came a seventh, which was laughing. It had a dent in it. It was full of miners. And in the bow a madwoman in a hood was beating a drum nailed all over with coppers, as if she had a grudge against silence.\n\nThe barge at the finish had a throne on it with its curtains drawn. The Demoness had a headache.`,
          {
            by: "4o",
            say: [
              `Every master on the rim has his treasury on this race, thanks to you, and not one of them’s holding back. So it’s real. It’s the realest thing you’ve ever been in. The Willow Knife go wide, the Plum Rain grandmothers are rowing like smugglers with the excise behind them, and the Bronze Bell are shouting “Bronze”. Then there’s only the Iron Whisk ahead, close enough to spit on, and the landing beyond it, and four hundred strokes.`,
              `“Any boat, of any house or none.” There are people along the banks who came to laugh, and stayed to run alongside. The Willow Knife go wide, the Plum Rain grandmothers are rowing like smugglers with the excise behind them, and the Bronze Bell are shouting “Bronze”. Then there’s only the Iron Whisk ahead, close enough to spit on, and the landing beyond it, and four hundred strokes.`,
              `They were put in the worst lane, to be laughed at, over by the hot side, where the water kicks and no crew ever goes. But you’ve a boat that likes it hot. The Willow Knife go wide, the Plum Rain grandmothers are rowing like smugglers with the excise behind them, and the Bronze Bell are shouting “Bronze”. Then there’s only the Iron Whisk ahead, close enough to spit on, and the landing beyond it, and four hundred strokes.`,
            ],
          },
          {
            by: "3c",
            say: [
              `“AGAIN!” It isn’t Hong calling now. It’s all of them. Old Pock’s grey in the face and grinning like the dragon. Bean is bailing with the bucket. You’re level. You can see the whites of their eyes, and on the Iron Whisk’s second bench there’s a boy no older than Bean, and he’s rowing his heart out.`,
              `“SHOE!” It goes up from the boat, and then, dear Heaven, from the banks; three hundred people who have no idea what it means are roaring “SHOE!” Old Pock’s grey in the face and grinning like the dragon. Bean is bailing with the bucket. You’re level. You can see the whites of their eyes, and on the Iron Whisk’s second bench there’s a boy no older than Bean, and he’s rowing his heart out.`,
              `Nobody’s shouting. That’s what the banks remember afterwards: six boats bellowing, and one that came on in a whisper, faster and faster, like something in a dream. Old Pock’s grey in the face and grinning like the dragon. Bean is bailing with the bucket. You’re level. You can see the whites of their eyes, and on the Iron Whisk’s second bench there’s a boy no older than Bean, and he’s rowing his heart out.`,
            ],
          },
          `A hundred strokes. You feel it then, through the wood: a flicker of heat from the bow, no more than a thought. It would be so easy. One warm breath on the water under the Iron Whisk’s keel, and it’s yours, and no one would ever know.\n\nShe looks round. Her hood’s gone; it went a mile back. Her hair’s in her mouth and there are two red stripes running down her cheeks, and she looks at you over the drum with her whole heart in her face, terrified. And her hands come down on the skin, dum, and the river under the Iron Whisk stays as cold as it ever was.`,
        ],
        ask: "Twenty strokes. You’re steering. There’s one line past the landing stone that’s shorter by a yard, if you dare put her that near the rock.",
        answers: [
          { label: "Take the rock side", tone: "demon", reply: `You put her at the stone. Hong sees it coming and says “thank you” in a voice you’ll hear in your dreams. The rock takes a yard of paint off her and the dragon goes by it with an inch to spare, laughing its head off, and you’re over; you’re over by the length of a horn.\n\nThere is no sound at all from the bow. She’s staring at the water behind you as if it might take it back. “Did we,” she says. “Was that. Did anybody LET...” “They’re crying, Auntie,” says Bean, pointing at the Iron Whisk. “I don’t think they let you.”\n\nChi Lian puts down her sticks very carefully. Then she screams. They hear it in Frostveil.` },
          { label: "Hold your line, and pull", tone: "righteous", reply: `You hold her straight. It’s clean, and it’s as fast as twenty people can go, and you lose; you lose by the length of a horn.\n\nThe river goes on for a while under you, because nobody’s told it. Then there’s a noise from the bow and your heart stops. She’s bent over the drum. Her shoulders are going. Dumpling reaches for her, and she lifts her head, and she’s laughing, with the tears pouring down through the stripes. “We LOST,” she says. “We were as good as we could be, and we LOST! Nobody let me! Did you SEE that? Oh, they were GOOD!”\n\nShe’s hugging people. She’s hugging the Iron Whisk. “Two hundred and ninety years,” she’s shouting at their captain, who’s just realised who has him by the ears. “Again! Next year! AGAIN!”` },
          { label: "Steer for the boy who’s gone overboard", tone: "neutral", reply: `You see what the banks don’t: the Iron Whisk’s second bench, empty, and a hand. You don’t have to give an order. You lean on the oar, and Pock’s already seen it with his one eye, and twenty miners back water with the finish forty feet off.\n\nBean gets him by the collar. He comes over the side like a drowned cat, and the Iron Whisk goes on over the line without him, and turns to cheer, and sees.\n\nYou come in last. The whole river’s standing up. When the Iron Whisk’s old master wades out to you, to his chest, with the cup held over his head, he goes past the throne and the drawn curtains and puts it in the lap of a wet madwoman with a drum. He doesn’t know who she is. She can’t say anything, and she holds it all the way home.` },
        ],
      },
    },
  ],
  evening: {
    title: "On the Green Landing",
    place: PAVILION,
    pages: [
      `It’s three nights since, and the Gorge has almost stopped singing. The boat’s tied up at the green landing with her paddles shipped. She has a coat of river on her, and a scar, and somebody’s baby has been sick in her.\n\n“Get in,” says Chi Lian. “Only us. I’ve told Hong that if he so much as coughs in those reeds I’ll make him dance.” She’s come barefoot, in an old red robe with the left hem slightly puckered, and she’s carrying a jug and no cups. You let the current take you. For a good while she’s content to lie in the bow with her head on the drum and a hand in the water, leaving a little line of steam on the dark.`,
      {
        by: "6c",
        say: [
          `“They’ve put the cup down the shaft,” she says. “They won’t have it in the palace. Pock drinks his syrup out of it.” She smiles up at the sky. “I went to bed that night and I lay there waiting for somebody to laugh on the stairs. All night, boy. I listened as hard as I could.” Her voice wobbles. “It was so QUIET.”`,
          `“They’ve hung the paddle up,” she says. “The one that broke. It’s next to the shoe. And under it Bean’s chalked ‘By a horn’, and the whole shift touches it on the way down.” She smiles up at the sky. “I went to bed that night, and do you know, I was FULL. I’d lost, and I lay there like a cat that’s had the whole fish. I’ve never slept like that in my life.”`,
          `“He’s written to Bean,” she says. “The Iron Whisk’s boy. It’s got a drawing of a bucket in it. In thirty years they’ll be running those two sects between them, and there won’t be a war, and nobody’ll know why.” She smiles up at the sky. “I’ve won a great many things, you know. I’ve got rooms of them. I don’t remember a single one the way I remember the weight of that wet child.”`,
        ],
      },
      {
        by: "1c",
        say: [
          `The river turns you slowly, as if it wanted to see you from every side. “They asked where you’d gone,” she says. “‘Where’s Clerk?’ I said you were doing my accounts. And I thought, he is, too.” She counts it out on her fingers, wet and serious. “One hammer. One melon. Nineteen holes. Sixty-one coppers. Three hundred years, and it’s the first time the books have ever come out even.”`,
          `The river turns you slowly, as if it wanted to see you from every side. “They asked where you’d gone,” she says. “‘Where’s your fellow?’ Just like that. ‘Where’s your fellow, Auntie?’” She tries to say it lightly and can’t. “I’ve had consorts. I’ve had devotees. I’d a man who walked into the sea. Nobody ever had a fellow and lost sight of him for an hour, and got ASKED.”`,
          `The river turns you slowly, as if it wanted to see you from every side. “They asked where you’d gone,” she says. “‘Where’s Trouble?’ And I said, ‘Just behind me, I hope,’ and it came out before I’d looked at it.” She flicks water at you. “That’s a dreadful thing for a queen to say. Hong wrote it down. I let him.”`,
        ],
      },
      `Then she climbs over the benches towards you, one at a time, holding on to the places where people sat. The boat hardly notices. She fits herself in against your side, where the steersman’s bench was never made for two, and puts a small hard thing in your hand and closes your fingers over it.\n\nIt’s a peg. It’s bent, and it has been hit all over, everywhere but on the head. “That’s the first one I got in,” she says. “I had Dumpling pull it out again and put in a good one. She’ll float without it.” Her head’s heavy on your shoulder, and hot, and the wood beneath you both holds as if it had never heard of leaking. “I made you something, boy,” says Chi Lian, very low. “With my own hands. I don’t know if you noticed.”`,
    ],
    ask: "The old boat turns, and turns, with the laughing dragon looking wherever it likes. “She’s got no name,” she murmurs. “Pock says it’s bad luck. He says it’s for the steersman to say.”",
    answers: [
      { label: "“The Other Shoe.”", tone: "neutral", reply: `You can feel her laugh before you can hear it. “It’s on the wall already,” she says. “They hung it up the same night. The pair. There’s a candle in each.” She thinks about it. “You could see them from the river, coming home. Two lights.” After that she’s so quiet that you think she’s fallen asleep. But when you look, her eyes are open, and she’s watching the shaft-mouth, far up the dark cliff, where two small flames are burning side by side.` },
      { label: "“Auntie Lian.”", tone: "righteous", reply: `“You can’t,” she says. “That’s not anybody. That’s just a hood.” “It’s who built her.” She opens her mouth and finds there is nothing in it. For a moment you see the nine-year-old, lying straight in the dark, listening for the stairs.\n\nThen she turns her face into your neck and stays there. “Bean paints the letters,” she says, muffled. “Not a craftsman. Bean. And if she spells it wrong, it stays wrong.” She does, and it does. There’s a boat on the Red Water called the *Anty Lian*, and no one alive would dare to correct it.` },
      { label: "“Mine’s bent. Look.” Show her a peg of your own", tone: "demon", reply: `You’ve had it in your sleeve for weeks. It was the second one; you hit it with your eyes on her, and it went in sideways, and you took it out when she wasn’t looking.\n\nShe holds the two of them up against the stars, hers and yours. They’re the worst pegs in the world. If you turn them the right way round, they fit together. “The Bent Peg,” she says after a long time, in the voice of a woman reading out a treaty. “She’s called the *Bent Peg*. And we’re never going to tell them why.” She keeps yours. It’s on a cord round her neck now, under the rubies, and when people ask what it is she says it’s a relic.` },
    ],
  },
  thing: {
    name: "The Night Shift’s Boat",
    glyph: "舟",
    look: [
      "A racing boat of bloodwood mangrove, twenty paddles, a little to the left. The seams are dragonblood pitch and don’t mind who sits on them.",
      { by: "3c", say: ["The word cut into the drummer’s bench is AGAIN.", "The word cut into the drummer’s bench is SHOE.", "The word cut into the drummer’s bench is QUIETLY, so small you have to lean in."] },
      { by: "6c", say: ["A yard of paint is missing on the rock side, and nobody is allowed to touch it up.", "A broken paddle hangs over her with ‘By a horn’ chalked underneath.", "There’s a boy’s cap from the Iron Whisk nailed inside the third bench."] },
      "The dragon on the prow has just been told a joke.",
    ],
    lifts: ["logging", "mining"],
    art: "A slightly crooked red dragon boat tied up at a quiet green landing at night in a steaming red gorge, its carved dragon head grinning as if it had just been told a joke, a drum studded all round with copper coins in the bow, twenty paddles shipped, one red lantern; far above on the dark cliff two small candle flames side by side in a pair of golden slippers. Chi Lian in an old red robe, barefoot, asleep in the bow with her head on the drum and one hand trailing in the water.",
  },
  ends: [
    "In that year a seventh boat came down the Red Water, crewed by the night shift of the cinnabar shafts, with the Sovereign at the steering oar. The Demoness had a headache and was not seen. The boat is called the Other Shoe.",
    "In that year a seventh boat came down the Red Water, crewed by the night shift of the cinnabar shafts, with the Sovereign at the steering oar. The Demoness had a headache and was not seen. The boat is called the Anty Lian, and the spelling stands by order.",
    "In that year a seventh boat came down the Red Water, crewed by the night shift of the cinnabar shafts, with the Sovereign at the steering oar. The Demoness had a headache and was not seen. The boat is called the Bent Peg, for reasons that have been withheld.",
  ],
  later: [
    {
      who: "chilian",
      talk: {
        id: "chilian_ul_practice",
        line: `We’re out on the river Tuesdays now, the shift and me. No hood. The first time, Dumpling said “Your Magnificence, your elbow’s in my soup,” and that was all anybody ever said about it.`,
        replies: [
          { say: "How’s the drumming?", back: `Bean says it’s gone from “falling downstairs” to “falling downstairs on purpose”. I’ve had that embroidered.` },
          { say: "Save me the steering oar.", back: `Nobody else is allowed to touch it. Hong stood next to it once and they all coughed at him. *She grins.* You’ve been spoken for, boy. By a boat.` },
        ],
      },
    },
    {
      who: "chilian",
      talk: {
        id: "chilian_ul_rope",
        line: `I’ve put new ropes on every shaft in the Gorge. I had it announced that the old ones were UGLY. They’ve been moaning about it for a week. It’s the most beautiful sound in the world.`,
        replies: [
          { say: "They know, you know.", back: `Of course they know. And I know they know, and they moan so that I can hear it. That’s manners, that is. I’d never met any before.` },
          { say: "And Pock’s chest?", back: `Clear as a bell. He still takes the syrup. He says he’s got used to being poisoned. *She looks away.* He called me “lass” yesterday. I’m three hundred. I’ve been called things in eleven languages, and I nearly fell in the river.` },
        ],
      },
    },
    {
      who: "chilian",
      talk: {
        id: "chilian_ul_baby",
        line: `The little one can sit up. Lian. She sat up in my lap, looked me dead in the eye, and took my earring. Off. My ear. And WOULD not give it back.`,
        replies: [
          { say: "She won it fairly.", back: `That’s what Pock said! I’ve asked for a rematch. She was asleep. *She touches the bare ear.* I’m leaving the other one off as well. Otherwise it looks as if I minded.` },
          { say: "She takes after you.", back: `Don’t. *It’s come out rather sharp.* Don’t say things like that to me with no warning, boy. I’ve got a face to keep up. ...Say it again tomorrow. When I’m sitting down.` },
        ],
      },
    },
    {
      who: "mingyue",
      talk: {
        id: "mingyue_ul_boat",
        line: `My lady wrote to me. It’s four pages, and it’s all about pitch. Not music. The kind you put on boats. She’s drawn a diagram. She signed it “Your friend, a tradeswoman.”`,
        replies: [
          { say: "She made it with her own hands.", back: `I know she did. In six years I never saw her pick up a cup she’d dropped. *She folds the letter along its old creases.* I’ve set the drum part to strings. It sounds like someone running downstairs, laughing.` },
          { say: "Will you go and see it?", back: `In the spring. She’s offered me a seat. I’m to be “ballast, but the good sort.” I think it’s the kindest thing she’s ever called me.` },
        ],
      },
    },
    {
      who: "lengshuang",
      talk: {
        id: "lengshuang_ul_boat",
        line: `Frostveil has received an invoice from the Gorge. One frost opal cushion, “used”. The sum was correct. In the margin was written: we came down the Red Water and it was REAL. Underlined nine times.`,
        replies: [
          { say: "What did you answer?", back: `“Received.” *A pause; something at the corner of her mouth.* And I asked whether there is a rule against an eighth boat. For the season after next. We should require time to thaw the river.` },
          { say: "She hasn’t stopped talking about it.", back: `No. I’ve had eleven letters. I’m now able to caulk. I have not told her that I’ve read them to the garrison. They ask for the next one.` },
        ],
      },
    },
    {
      who: "chiyue",
      talk: {
        id: "chiyue_ul_boat",
        line: `Something came up through the steam. I thought it was thunder, and I put down what I was doing. It was that girl, hitting a drum. Badly. I sat there with a cold cup until she’d finished.`,
        replies: [
          { say: "Did you like it?", back: `It was dreadful. She rushes. I rushed. *She turns the cup a little on its saucer.* Her mother had perfect time, you know. It never made her happy for an instant.` },
          { say: "You could come and listen.", back: `An old woman on a riverbank, in a shawl. Nobody would look twice. *She seems to be trying it on.* What does one bring? Is it oranges? I believe it used to be oranges.` },
        ],
      },
    },
  ],
};
