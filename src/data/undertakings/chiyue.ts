// Matriarch Chi Yue's undertaking: one plain cup, thrown by herself, that she can drink out of. Kept from her own files: the
// goblets she smashes for the noise, the scar and the four fingers worn into the rim, the eleven days on the sky, the crags in
// her window above a village under the sea, General the goat, the one law of her court, and Chi Hua.
import type { Undertaking } from "./types";

const KILN = { art: "cities/cinnabar_valley", name: "Shardfoot, Below the Sky" };
const RIM = { art: "realmplaces/crimson_eclipse_abyss_rim", name: "The Rim" };
const HALL = { art: "realmhall/crimson_eclipse_abyss_hall", name: "The Hall Above Nothing" };
const WINDOW = { art: "realmplaces/crimson_eclipse_abyss_rim", name: "Her Window, After Dark" };

export const UNDERTAKING_CHIYUE: Undertaking = {
  id: "chiyue",
  title: "The Cup She Couldn’t Break",
  hook: "The terror of three heavens is eleven coppers in debt to a potter",
  place: KILN,
  nick: { by: "1c", say: ["General", "Excellency", "Nephew"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Eleven Coppers",
      open: {
        place: RIM,
        pages: [
          `For five weeks the Matriarch of the Crimson Eclipse has been away at war. She’s gone before the wine is poured, and she comes home after dark in a filthy temper. She won’t say who the enemy is. The exiles have drawn up a list.\n\nThe Scarlet Vault Steward, who has served her for nine thousand years without sitting down, takes you aside on the rim. He has something for you to see. He carries it on a small red cushion: a smear of grey, scraped from her sleeve. “We believe that it is blood,” he says, very low, “from something that we have not met.”\n\nYou rub it between your fingers. It’s clay.`,
          `“Well, now you’ve ruined it,” says Chi Yue, behind you. She waits until the Steward has bowed himself out of earshot. “They were so happy. They’d got it down to two demon gods and a sea.” She looks over the edge with her hands behind her back. “I’m losing, boy. Five weeks. I’m losing to a man called Ban.”\n\nThen she takes you by the collar and steps off the sky.\n\nIt’s a long way down. At the end of it there’s a grey sea with pine crags above it, and a village called Shardfoot, squeezed in at the bottom of a steep green hill. A long brick kiln goes up the slope on its belly, smoking. When you put your foot on the hill, it crunches. It’s broken pots, all of it, six hundred years of them, with grass on top.`,
          `“I felt at home at once,” says Chi Yue. “Now listen. I want a cup.”\n\nYou mention that she owns nine thousand.\n\n“I own nine thousand *goblets*. You’ve seen me with a goblet.” You have. She drinks it off and flings it into the void, and the exiles cheer. She likes the noise; she’s always said so. She isn’t looking at you now. “I want one, plain, that I’ve made. To drink out of. I was a potter’s girl for two winters, when the snow shut the goats in. Shockingly paid. It’s not a thing you lose, boy, it’s like swimming.”\n\n“You can’t swim,” you say.\n\n“You’re late, Rings,” says somebody.`,
          `He’s thin and he’s sixty, with singed eyebrows and enormous ears, and he’s eating sunflower seeds. A little hammer hangs off his belt on a string. This is Ban. He looks you over. “Does that one carry?”\n\nIt’s two coppers for every cup that passes, he explains, since you’re standing there. And it’s a copper a day for the clay. “How many of hers have passed?” you ask. Ban cracks a seed.\n\n“She’s eleven down,” he says.\n\nThe Matriarch of the Crimson Eclipse lifts her chin. She has robbed emperors. You’ve never seen her so flustered. “It’s been a *damp* month,” she says.`,
        ],
        ask: "“Rings off,” says Ban. He seems to say it every morning. She has one on each finger, and somebody’s downfall in every one. She works them loose and holds out both hands to you, full.",
        answers: [
          { label: "“I’ll keep them in order.”", tone: "righteous", reply: `“There isn’t an order,” she says. But she waits while you string them on your belt-cord, one by one: the black pearl, the thing that was a general’s, the little green copper one. When you’ve got them right she grunts.\n\nHer hands look different without them. They’re brown and square, and there’s a thin white line across the left palm. She puts them under her arms. “They get cold,” she says. “Don’t gawp. Come and see me make a fool of a bucket of mud.”` },
          { label: "“What if you need to hit somebody?”", tone: "demon", reply: `“With *these*?” She holds them up in front of you, bare, brown, square across the knuckles, a goatherd’s hands. “I tore the sky with these. The rings came after. They’re so that people look at the rings.”\n\n“Is she going to talk all day?” Ban asks you, not lowering his voice. She shuts her mouth with a snap. You’ve known her to exile a man for clearing his throat. “I’m *coming*,” she says.` },
          { label: "Take them, and hold out her apron", tone: "neutral", reply: `It’s brown sacking, stiff as a door, and it has BAN’S on the front in tar. She turns her back so you can do up the strings.\n\n“Tighter,” she says. “It’s armour.” Over her shoulder, so that he won’t hear: “He’s never asked me what I am. I told him. I gave him all of it, all the titles, it takes a good while. And he said, ‘Is that with a Y?’”` },
        ],
      },
      needs: [
        { kind: "resource", key: "pearl_mussel", effort: 2, use: "shells, burnt for the glaze" },
        { kind: "resource", key: "boar_tusk", effort: 1, use: "a rib, for smoothing pots" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "chiyue_u1a",
          line: `Don’t take the grey, that’s only for looking at. Go under it. There. The blue. *She has a lump of it up to her nose with her eyes shut.* Smell that. No, boy. Properly. Get it in your moustache.`,
          replies: [
            { say: "I haven’t got a moustache.", back: `You have now. *She’s drawn it on with her thumb.* Very distinguished. You look like a man who sells mules.` },
            { say: "It smells of low tide.", back: `It smells of a cold morning and somebody else’s breakfast. *She puts it in the basket, not very hard.* It’s only mud. I don’t know why I said that. Dig.` },
            { say: "How do you know which to take?", back: `You just... It’s the one that doesn’t mind you. *She frowns at her own thumb.* Now, where did I get that? I had that off someone. It’s gone. It’ll come back when I’m thinking of soup.` },
          ],
        },
        {
          id: "chiyue_u1b",
          line: `Three Immortal Monarchs came to finish me, with trumpets. And that man picks up what I’ve made, and he looks at it, and he says “No.” That’s all! “No.” He doesn’t even take the seed out of his mouth.`,
          replies: [
            { say: "You could just take the kiln.", back: `I could take the coast. *She slaps a slab of clay into the basket.* And then I’d have a kiln, and I still wouldn’t have a cup. I thought of it, mind. I thought of it all through Tuesday.` },
            { say: "You like him.", back: `I can’t stand him! *She digs for a bit.* Nobody’s told me no in nine thousand years, and stood there afterwards wanting his dinner. It’s like getting rained on. You’d forgotten there was weather.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Splitting for the kiln",
        start: `Three stacks before he’ll let me near the wheel. Stand back a bit. No, further. The last one went through a duck-house.`,
        mid: [`Ha! That’s not a log now, that’s a toothpick.`, `He wants them as thick as your wrist. Come here. Give me your wrist.`, `I’m being gentle! That’s what gentle looks like!`, `The old lady likes it dry. The KILN, boy. He calls the kiln the old lady. We’ve had words.`],
        splendid: `Look at that! You could play tunes on it! If he says “No” to a *woodpile* I’ll eat his hammer.`,
        fair: `It’s wood, and it’s in a pile. I’ve seen palaces with less to be said for them.`,
        poor: `So it’s mostly splinters. It’ll catch quick. That’s a virtue. I’ve always been told it was a virtue.`,
      },
      close: {
        pages: [
          `Once a month they open the little kiln, and Ban goes along the shelves with his hammer. You flick a pot with it, he says, and you listen. A sound one sings. A cracked one says *tock*. If it sings it goes on the cart. If it doesn’t it goes on the hill.\n\nHe’s quick, and he isn’t unkind about it. There’s an apprentice, a tall girl of sixteen called Miao, slumped on a stool with a book, and her shelf goes *ting, ting, ting* like a string of mule bells, and she doesn’t so much as look up.\n\nThen he gets to Chi Yue’s. There are forty-three. She’s standing very straight with her chin up, as if for a portrait.`,
          `*Tock*, and a swing, and it’s in the barrow. *Tock.* *Tock.* Some of them don’t wait for the hammer; they see him coming and lie down. It’s soon over. You keep your eyes on the ducks.\n\n“Forty-two,” says Ban, and stops.\n\nThe last one is about as big as a boot. It might have been a cup when it set out. It’s squat, and brown, and lopsided, and the rim starts off in one direction and thinks better of it. Ban flicks it. It says *donk*.\n\n“No,” says Ban, and swings, and the hammer bounces.`,
          `He looks at the hammer. He does it again, harder, and the head comes off and goes into the duck pond. There’s a rustle: Miao has put down her book. She has never done that before. Ban fetches the sledge from behind the coal. He sets the thing on the anvil, spits on his hands, and swings from the heels.\n\nWhen the ringing stops there’s a dent in the anvil. The pot’s sitting in it.\n\n“What did you *do* to this?” says Ban.\n\n“I was cross,” says Chi Yue.\n\nHe turns it over a few times. He can’t put it on the cart, and it won’t go on the hill. “I’m not paying for it,” he says at last, and gives it back to her, and goes to look for his hammer in the pond.`,
        ],
        ask: "She holds it at arm’s length. It’s the ugliest pot you’ve ever seen, and it seems to be sneering. “It wants a name,” she says bitterly. “It’s clearly going to outlive us all.”",
        answers: [
          { label: "“General.”", tone: "neutral", reply: `Her head comes round. General was her goat. He bit a tax collector and two of her cousins, he’s been dead for thirty thousand years, and she’s never forgiven him for it.\n\nShe holds the pot up, and turns it, and looks it in the rim. “It’s the lip,” she says slowly. “He had that lip.” And then she begins to laugh, so that the ducks get out of the water. She carries it home in the crook of her arm. The exiles are told that it’s a prisoner of war.` },
          { label: "“Excellency.”", tone: "demon", reply: `“HA! Look at him. He’s been sat on by three governments and he’s still got his hand out.” She sets it on the wall and gives it a deep court bow, with a flourish at the wrist. “Excellency. We’d no idea that you’d be *staying*.”\n\nHis Excellency goes home on the Steward’s best cushion, the red one. The exiles see him carried past and very properly get to their feet.` },
          { label: "“Nephew. You’re stuck with him.”", tone: "righteous", reply: `“I haven’t got a nephew,” says Chi Yue. “I never had a sister.” She thinks. “If I *had* had a sister, that’s what she’d have gone and had.”\n\nShe licks her thumb and wipes a bit of ash off its face, quite roughly, the way one does. “He’s big for his age,” she tells Miao, who’s staring. All the way home you can hear her muttering to it. It’s not to touch anything. It’s not to talk to the poets.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "How to Kill a Witch",
      open: {
        pages: [
          `Miao is the best thrower on that coast, and it bores her to tears. She does it with a book propped open on her knee. Her hands get on by themselves, and the cups come up between them one after another like bread rising, and she never looks.\n\nShe’s not going to be a potter. She told you so before she’d told you her name. She’s going to be a hero. She has a cloak, which was a curtain, and a wooden sword, and the book is called *The Final Hero and the Crone at the Top of the Stair*, and she’s on her ninth time through.\n\n“It’s about the Witch,” she says. “The one who tore the sky. I’m going to climb up there and kill her.”\n\nAt the next wheel along, Chi Yue’s cup falls over.`,
          `“Read us a bit,” says Chi Yue.\n\n“‘The Crone stood upon the topmost stair, her talons dripping...’”\n\n“She’d never stand there. There’s a shocking draught.”\n\n“What would *you* know?” says Miao.\n\nIt’s been like that for a fortnight. Chi Yue can’t leave it alone. The Crone wouldn’t cackle; it’s hard on the throat. She wouldn’t have a cat. And this afternoon she looked round the back of the kiln, and found Miao with the wooden sword, attacking the woodpile, and stood there with her eyes shut, in real pain. “You’ll be dead on the second step,” she burst out. “She’ll go for the *knee*, girl. Mind your knee!”`,
          `Now she’s got you by the sleeve, behind the duck-house. She looks extremely pleased with herself. “We’ve struck a bargain, that child and me. I teach her how to kill the old witch. One lesson. And one lesson, she looks at my cups.”\n\nShe hears how that sounds.\n\n“Not that I need it! I’m brushing up. It’s this modern clay. We did it standing, in my day, and the wheel went the other way round, and nobody made us use *these*,” and she waves a hand at her own hands. She’s said all this to Ban as well, several times, a little differently each time. Ban just eats his seeds.`,
        ],
        ask: "“Two winters I did this,” she says. “You don’t forget a thing like that.” It’s nearly a question. There’s clay in her eyebrows.",
        answers: [
          { label: "“Of course you don’t.”", tone: "neutral", reply: `“No,” she says. She looks at you narrowly. You’ve got your most truthful face on.\n\n“You used to be a dreadful liar,” says Chi Yue. “Ten thousand years ago. It stood out on you like a rash.” She picks a bit of clay off her eyebrow and rolls it into a ball between finger and thumb, round and round, and it’s perfectly round, and she doesn’t notice. “You’ve come on,” she says. “I’m obliged to you. Don’t do it again.”` },
          { label: "“You’ve forgotten, haven’t you?”", tone: "righteous", reply: `“Say it louder, boy. I don’t think they got it in the tombs.”\n\nShe’s gone quite red. She turns her back and glares at a duck until it goes away.\n\n“It was in there,” she says to the wall of the duck-house. “I never looked, because I knew where it was. You don’t go checking on a thing like that.” She sniffs. “It’s blowing up for rain,” says the Matriarch of the Crimson Eclipse, loudly. There isn’t a cloud from here to the horizon. You agree with her that it looks like rain.` },
          { label: "“And if she learns to kill you?”", tone: "demon", reply: `“Then she’ll have been well taught!” She’s delighted with the idea. “They always send me such *finished* ones. All jaw. I’ve never had one from the beginning before.”\n\nShe looks round the corner of the duck-house. Miao has gone back to the woodpile; you can hear her telling it to repent. “That back foot,” says Chi Yue softly. It’s the voice other women use over cradles. “Oh, that’s a horrible back foot.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "galena", effort: 2, use: "lead, to make the glaze run" },
        { kind: "resource", key: "heron_plume", effort: 1, use: "a brush for the slip" },
        { kind: "dish", key: "flameberry_ribs", qty: 4, use: "Miao is nicer when fed" },
      ],
      beside: { skill: "foraging", minutes: 15 },
      asides: [
        {
          id: "chiyue_u2a",
          line: `She’s lent me the book. I’m on part four. It says here that I eat children. *She turns the page with a muddy thumb.* I’ve never had the patience to cook one.`,
          replies: [
            { say: "Is any of it true?", back: `The hair’s good. And there’s a bit where I laugh, and the hero’s horse sits down. That happened! I’d forgotten that horse. *She’s stopped picking.* Somebody must have been there, and gone home, and told it to his wife.` },
            { say: "How does it end?", back: `The same way they all do. He climbs, she says something, and he runs her through. *She shuts it on her finger to keep the place.* I always read the last page first. It’s so I needn’t get fond of anyone.` },
            { say: "Who’s the hero?", back: `Some boy with a jaw. She’s scratched his name out, all the way through, in ink, and put in “Miao”. *She sounds rather thoughtful.* Four hundred pages. That’ll have taken her a winter.` },
          ],
        },
        {
          id: "chiyue_u2b",
          line: `{nick} has been in the wars again. I left him on the wall, and the coal cart went over him. *She’s having some trouble with her face.* The cart’s in two halves, boy. He was sat there in the road. There was a wheel going round.`,
          replies: [
            { say: "Has Ban charged you?", back: `One cart, four coppers, and a hat. The driver’s hat. He threw it down, and then *he* trod on it. I’m at twenty-six. I’ve owed people wars and I’ve slept better.` },
            { say: "You could sell him as a doorstop.", back: `I tried! Nobody’ll have him! A fisherman took him for an anchor, and in the morning he was back on the step. The man had walked all the way up with him. He said the fish were frightened.` },
          ],
        },
      ],
      make: {
        kind: "spar",
        title: "The second step",
        start: `You be me, boy. Stand up there and look unpleasant. I’ll be the hero, and you, girl, watch what I do with my feet.`,
        mid: [`Repent, you old bat! Is that how it goes? Repent!`, `Not the knee! Everyone goes for... well done, that WAS the knee.`, `You’re much too polite. I’d have bitten you by now.`, `See that, Miao? She’s left her side open. She does it on purpose. Don’t fall for it.`],
        splendid: `And THAT’S how you kill me! Lovely! Did you get that, girl? I didn’t even see it coming, and I was the one doing it!`,
        fair: `Killed on the fourth step. That’s further than most. There’s a Monarch in a very big tomb who’d have given his ears for the fourth step.`,
        poor: `We both fell off the woodpile. It has happened, you know. It’s happened to better men than you, and they weren’t laughing.`,
      },
      close: {
        pages: [
          `After supper it’s Miao’s turn. There’s one lamp, and the wheel. She has put on her cloak for it. She stands behind Chi Yue with her chin practically on her shoulder, reaches round, and lays her own two hands over the top of hers.\n\n“You’re holding it like it’s trying to get away,” says Miao.\n\n“It *is* trying to get away.”\n\n“It’s mud. It’s got nowhere to be. Don’t push. You’re pushing. Just be there, and let it come round to you.” She gives the wheel a kick. “My gran used to say, you hold it like you’d hold somebody’s head when they’re being sick.”`,
          `The clay lurches round, and round, bumping. You see Chi Yue’s shoulders come down a finger’s width. The bumping gets less. And then it’s gone: the lump’s spinning so true that it seems to be standing still, wet and blue and shining, with four hands about it, and nobody’s pushing at all.\n\nChi Yue makes a little sound. Her lips have moved. She’s got a look you don’t know, listening, with her head on one side, like someone who hears her name called from another room.\n\n“There, see?” says Miao, sixteen, meaning no harm whatever. “You *had* it. Where’d you been keeping it?”`,
          `It isn’t temper. You’re looking straight at it when it happens. Her left hand simply shuts.\n\nIt shuts on the clay, and the wheel-head, and the shaft, which is seasoned oak and as thick as your leg. There’s a crack that sends every duck in Shardfoot up into the dark. Then there are bits rolling about on the floor.\n\nShe opens her hand and looks at it.\n\n“Shoddy,” says Chi Yue very loudly. “Shoddy wheel!” She stands up. She steps over the bits, and walks out of the door in her apron, and you hear her going up the hill, *crunch, crunch, crunch*, over six hundred years of other people’s mistakes. Away out to sea there’s thunder.`,
        ],
        ask: "Ban has come in with the lamp. He looks at the wheel, and he looks at Miao, who’s crying and trying to do it heroically. “Nine silver,” he says. He cracks a seed, and jerks his head at the hill. “Go on, then. You’re the one who carries.”",
        answers: [
          { label: "Sit down by her. Mention the weather", tone: "neutral", reply: `“It’s holding off,” you tell her.\n\n“It is,” says Chi Yue. She’s got her left hand pushed in under her right arm, as if it had been hit. Behind you the thunder walks about on the water. You discuss whether it’s warm for the time of year. You both think that it is.\n\nAfter a while she’s leaning on you, quite heavily. “That was a good wheel,” she says.` },
          { label: "“That wasn’t the wheel.”", tone: "righteous", reply: `“I *know* it wasn’t the wheel!”\n\nA flash lights up the whole hill, all the edges, white and green. You see her face, and she sees you see it. The law of her court is that nobody pities the Matriarch, so you go on looking at her exactly as before.\n\n“It does that,” she says when it’s dark again. She’s holding her left wrist with her right hand. “It’s why I throw them, boy. The goblets. One goes, by itself. So I throw the next dozen, and I laugh, and then it’s only my little way.”` },
          { label: "Pass her a pot, and throw one yourself", tone: "demon", reply: `Yours goes a long way down before it hits. You hear it say *tock*. She sits looking at the one in her hand. It’s an old jug, green, with no handle. Then up comes her arm, and it goes right out past the kiln and into the sea.\n\nYou get through about thirty. Lamps are being lit in the village. “They’re already *broken*,” she says suddenly. She’s out of breath. “Boy. I’ve been up here half an hour smashing things that were smashed already.” It strikes her as the funniest thing in the world, and you both have to lie down.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Nine Silver",
      open: {
        place: HALL,
        pages: [
          `She hasn’t been down in eight days. She’s been ruling. She has ruled the exiles off their feet; she’s had the tombs moved twice.\n\nAnd this morning a letter came. It’s addressed to RINGS, WHEREVER SHE LIVES (UP). It got here by way of a fisherman, a gull, two wardens and a duel, and the Scarlet Vault Steward has brought it in on a gold dish, holding it as far away from himself as he can.\n\n“It is from the enemy,” he says. “They have named a figure.”`,
          `She reads it out to you when he’s gone. “‘One wheel, nine silver. One hammer. One anvil (dented). One cart. Ducks, distress of.’ And then he’s put, ‘Miao says sorry.’ *Miao* says sorry!” She slaps the page down on the arm of the throne. A piece comes off the throne.\n\n“I sent him a mountain. A good one. It had a view. He sent it *back*, boy. He wrote ‘No room’ on it. So I sent him an emerald as big as your head, and he wants to know what it’s for.” {nick} is on the floor by her foot, holding the door. “He doesn’t want paying. He wants a *wheel*. I’ve sacked cities, and I’ve never in my life left owing.”`,
          { by: "2c", say: [
            `She has her left hand in her lap, turned over. She sees you look, and says that it’s close for the time of year. You say that it is.\n\n“So I’ll make him one,” says Chi Yue. “A wheel. Not have it made. Me, with these. Well, with that one, and you can be the other.” She flexes the right hand, and leaves the left where it is. “You hold, I’ll hit. If I’m only hitting things I don’t see how I can go wrong.”`,
            `She has her left hand in her lap, turned over, with the white line showing. She doesn’t hide it from you. She hasn’t since the hill.\n\n“So I’ll make him one,” says Chi Yue. “A wheel. Not have it made. Me. And you’ll keep an eye on *that*,” and she nods at her hand as if it was a dog that had bitten somebody. “If it starts to close, sing out. You hold, I’ll hit. If I’m only hitting things I don’t see how I can go wrong.”`,
            `There’s a heap of broken crockery beside the throne. She’s had it sent up from the hill, by the barrow, for the evenings. The exiles are quite puzzled by it. “It’s very soothing,” she says. “Have a jug.”\n\nThen she pushes the heap away with her foot. “I’ll make him one. A wheel. Not have it made. Me, with these,” and she looks at the right hand, and then at the left one, a bit longer. “You hold, I’ll hit. If I’m only hitting things I don’t see how I can go wrong.”`,
          ] },
        ],
        ask: "She’s got as far as the door with her sleeves rolled up, and there she stops. “And if I go and break that one as well?”",
        answers: [
          { label: "“Then he’ll charge you nine silver.”", tone: "demon", reply: `She stares at you. You can see it going in.\n\n“That’s all, isn’t it?” she says slowly. “That’s all it was. He was *cross* about it. And he wrote it down, and he had his supper.” She looks back at the letter on the throne, with its bad ink and its list. “Nobody’s ever sent me a bill before. They always sent an army.”` },
          { label: "“Then we’ll make another.”", tone: "righteous", reply: `“And another after that, I suppose. You’d go on, too. You’d stand there with your sleeves rolled up, handing me spokes till the stars went out.” She scowls at you for some time. “Ten thousand years ago you’d have told me that it was about *patience*. There’d have been a parable. It would have had a heron in it.”\n\nYou admit that there would have been a heron. “Good,” she says. “I’m glad we’ve got that behind us.”` },
          { label: "“We’ll build it stronger than you are.”", tone: "neutral", reply: `“There’s nothing that’s stronger than...” And she looks down at {nick}, who’s holding the door open against the wind off the void with a face like a boot.\n\n“Hm,” says Chi Yue. She squats down and raps on him with a knuckle. *Donk.* “I made *you*,” she says to him. “I never thought of it like that. One thing I’ve made in all my life that I couldn’t break, and I didn’t even look at it. I was too busy being cross.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "immortal_wood", effort: 2, use: "a wheel-head she can’t crush" },
        { kind: "resource", key: "frost_opal", effort: 1, use: "the point it turns on" },
        { kind: "resource", key: "qilin_horn", effort: 1, use: "pegs; iron would hum" },
      ],
      beside: { skill: "forging", minutes: 20 },
      asides: [
        {
          id: "chiyue_u3a",
          line: `They’re good hands for *some* things. Gates. Kings. You’d be surprised, boy, how seldom anyone comes up to a Matriarch and says, “Here, hold this egg.”`,
          replies: [
            { say: "Here. Hold this egg.", back: `*You really have one, left over from lunch. She takes it. She stands there not breathing.* It’s warm, boy. *Crunch.* ...It’s warm, and it’s down my sleeve. That was four breaths! I counted! Have you got another?` },
            { say: "You hold my hand all right.", back: `Yours complains if I squeeze. *She hits the horn a fair crack.* That’s the great thing about you. You say “ow”. Cups only do it once.` },
          ],
        },
        {
          id: "chiyue_u3b",
          line: `The Steward has asked me, with respect, whether the war’s going well. I said it was a siege. He said, “Ah,” and he looked so *relieved*. He’s gone off to count the ladders.`,
          replies: [
            { say: "You’ll have to tell them.", back: `Tell nine hundred of the worst people under heaven that I’m learning pots? They got themselves thrown out of the sky for me. They’ve got songs. *She blows on the horn peg.* I’ll tell them when I’ve got something to show. That’s reasonable. That’s what anybody’d do.` },
            { say: "How many ladders have you got?", back: `Four hundred. I’ve never used one. I don’t know who keeps ordering them. *She stops.* You don’t think he’d go and do anything, do you? No. No, he’d ask first. It’d be in triplicate.` },
            { say: "He’s fond of you.", back: `He’s been standing up for nine thousand years. You don’t do that for the wages. *She hits it again.* I ought to know what he does it for. There was a bet. I’ve been trying to think of it since the last ice.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Hanging the wheel",
        start: `It’s got to sit dead level on one little point of opal. I’m told that’s the whole trick. Isn’t it always? You breathe, I’ll swear.`,
        mid: [`Left a hair. A HAIR. That’s not a hair, boy, that’s a plait.`, `Give it a push. Look at it go! Don’t touch it! I’m not touching it!`, `I’ve moved the moon with less fuss than this.`, `It ticks. Why does it tick? Oh. That’s my bracelet.`],
        splendid: `I gave it one shove before lunch, and it’s STILL GOING. I don’t want to hand it over. I want to keep it and watch it.`,
        fair: `It leans to the sea a bit, and so does the village. It’ll think it was born there.`,
        poor: `It goes round, and it goes up and down as well, and I’m going to tell him that’s how we had them in my day.`,
      },
      close: {
        place: KILN,
        pages: [
          `You set it down in Ban’s yard. He walks round it. He takes a seed out of his pocket, and puts one finger on the rim, and pushes. The wheel goes round without a sound. It goes on going round. The seed doesn’t get as far as his mouth.\n\n“It’ll do,” says Ban.\n\nChi Yue has been crowned four times. She’s been worshipped by a continent. She sits down on the edge of the horse trough, in her sacking apron, bright red, and says to nobody in particular, “He said it’ll *do*.” Miao flings both arms round her neck from behind.\n\nThen you all notice that the ducks have stopped.`,
          `They’re down on the shore, nine hundred of them, in full armour, with four hundred ladders. The banners of the Crimson Eclipse are flying. Blood-Banner Marshal Tu has brought his soup. They’ve been as quiet as they possibly could, some of them have hooves, they’ve wrapped them in flannel; and they’ve drawn themselves up in perfect order on the nice flat ground below the village.\n\n“Matriarch!” calls the Steward, and his old voice cracks. “We found their demand! We had not known that it had come to *ransom*!”\n\nOn the nice flat ground below the village is where Shardfoot sets its cups to dry.`,
          `It was the whole autumn’s work: a thousand cups, for the Thousand-Bell Monastery, on boards, in rows. You can see where some of the exiles noticed, and tried to stand on one leg. There’s nothing left there but blue mud and footprints.\n\nThe doors are opening. People come out with pokers and frying pans, and then see what’s on the beach, and hold on to the pokers. A thousand cups is their rice till spring. Ban stands at the wall and looks down, and he’s stopped chewing.\n\nAnd nine hundred exiles go down on one knee, with a crash. “MATRIARCH!”\n\nMiao’s arms come slowly off Chi Yue’s neck. She looks at the black sun on the banners. She looks at the cover of her book.`,
        ],
        ask: "Chi Yue’s on her feet. She’s got clay to the elbows, and BAN’S across her front, and nobody has ever seen her at a loss before, so they don’t know that’s what it is. She turns to you.",
        answers: [
          { label: "“Tell them that you work here.”", tone: "neutral", reply: `“I *work* here,” says Chi Yue.\n\nIt goes along the ranks in a sort of whisper. You see lips move. *Works. She works there.*\n\n“She’s not very good,” Ban puts in.\n\nNine hundred swords come out. “PUT THOSE AWAY!” roars the Matriarch. “He’s *right*!” The silence after that is one that Dou the poet will try to describe for the rest of his life. Then the Steward unbuckles his sword. He lays it on the mud and pushes back his cuffs. “In that case, Matriarch,” he says, “what are we to do?”` },
          { label: "“Say sorry to the man.”", tone: "righteous", reply: `You can see that she hasn’t the least idea how it’s done. She goes up to Ban. She clears her throat, and a banner falls over.\n\n“I’m told that I’ve...” she says. “It’s been brought to my notice. They’re *mine*, you see. They only came because...” She stops. She wipes her nose on her wrist and leaves a blue stripe. “I’m sorry about your cups,” says Chi Yue.\n\nBan chews it over. “It’s going to take more than nine silver,” he says. Behind her there’s a clatter of iron. It’s the front rank, sitting down where they are. Their knees have gone.` },
          { label: "Go down and hand Marshal Tu a broom", tone: "demon", reply: `He looks at it. He has carried her banner through eleven wars, and he’s got a moustache you could hang washing on. He looks past you at the Matriarch, who’s in an apron, and the penny goes down a very long way before you hear it land.\n\n“Noted,” says Marshal Tu.\n\nHe sweeps like a man clearing a breach. By the time that the first rank has worked out what he’s doing, he’s done the length of the wall, and a fishwife with a frying pan has told him that he’s missed a bit.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ IV */
    {
      title: "Eighteen Hundred Hands",
      open: {
        pages: [
          { by: "3c", say: [
            `“She works here” has gone all round the Abyss and come back. It’s the greatest puzzle they’ve had since the wound opened. The Steward has concluded that it’s a discipline. If the Matriarch has a master, then he must be the highest being under heaven, so whenever Ban crosses the yard, nine hundred outcasts of the upper sky get up off the ground. Ban thinks they’re stretching.`,
            `She said that she was sorry. The exiles can’t get over it. They’ve been trying it on each other, stiffly, in corners: “I’m sorry about your ear, Brother Mok.” “It’s been four hundred years.” “All the same.” One of the wardens burst into tears. Two feuds have ended, and nobody knows where to look at mealtimes.`,
            `Marshal Tu hasn’t put the broom down since. He sleeps with it. The beach at Shardfoot has never been so clean; he’s got the sand in lines. The fishwife with the frying pan is called Mrs Hu, and she inspects him at noon, and yesterday she said “Hm.” He was seen to walk into a post.`,
          ] },
          `“A thousand,” says Ban. He’s got his beads out. “The monks’ll send carts in forty days. She takes nine to fire,” he nods at the long kiln, “and three to cool. Two weeks for drying. I can throw a hundred in a day and so can the girl, if she’d *put that down*. It doesn’t go.” He clicks the beads back again. “It’s hands. I haven’t the hands.”\n\n“I’ve got eighteen hundred,” says Chi Yue.\n\nEverybody looks down at the beach. One of the exiles waves. He has claws like bill-hooks.\n\n“Some of them have got more than two,” she says.`,
          `So the shore’s covered with them now, warlords and heretics and things from behind the moon, cross-legged at bits of plank, being shouted at by a girl in a curtain. “ELBOWS!” yells Miao. The Steward throws standing up. Marshal Tu has made sixty that are all exactly alike, and all exactly wrong. The one with the claws is weeping with rage, and he won’t stop for lunch.\n\nBut Miao hasn’t said a word to Chi Yue since the banners. She does her rounds, and she goes past that wheel with her eyes front. This evening she sits down by you, on the wall, and picks at the cover of her book.\n\n“She corrected my *footwork*,” she says at last. “I told her to her face that I was going to kill her, and she said to mind my knee.”`,
        ],
        ask: "She’s got her jaw stuck out so that it won’t wobble. “Why’d she do that? If I’m so rubbish that it doesn’t matter, she might’ve said.”",
        answers: [
          { label: "“She thought you had a point.”", tone: "righteous", reply: `“What point?”\n\n“About the Witch. She’s not that fond of her either.”\n\nMiao thinks it out, scowling at the water. Down on the sand Chi Yue is showing a demon how to hold a sponge. He’s eleven feet tall and he’s frightened of it. “She said the Crone’d have cold feet,” Miao says presently. “At the top. She said that they never put that in.” She opens the book at the place, and gets a bit of charcoal out from behind her ear, and writes something in the margin.` },
          { label: "“You’re the first one who asked her how.”", tone: "neutral", reply: `“I *didn’t* ask her. She stuck her nose in.” But she’s turning it over. “Don’t the others ask?”\n\nThe others come with a horse and a speech, you tell her. Nobody’s ever stopped by beforehand.\n\n“That’s stupid,” says Miao. “You’d want to *know*.” And she looks along the beach, at a square brown woman up to her elbows in a bucket, who isn’t looking this way so hard that you can feel it from here.` },
          { label: "“Bored. The last ones were hopeless.”", tone: "demon", reply: `“They were *Immortal Monarchs*,” says Miao, shocked.\n\n“One of them hid in an orchard,” you say. “She built him a tomb so that he’d be embarrassed.”\n\nThere’s a snort. She claps her hand over it, but it’s out. “That’s not in the *book*,” she says. She fights with herself, and loses. “What else isn’t in it?” You tell her to go and ask. She says she’d sooner die. A bit later you see her go by Chi Yue’s wheel, eyes front; and as she passes she puts out one finger and pushes down her elbow.` },
        ],
      },
      needs: [
        { kind: "resource", key: "dragon_bone", effort: 2, use: "bone ash, to stiffen bad clay" },
        { kind: "resource", key: "ember_thistle", effort: 1, use: "thistle ash for the glaze" },
        { kind: "dish", key: "ashpepper_jerky", qty: 9, use: "one strip per hundred exiles" },
      ],
      beside: { skill: "alchemy", minutes: 25 },
      asides: [
        {
          id: "chiyue_u4a",
          line: `Dou has put a verse on every one of his cups. All round the inside, so that you’ve got to finish your tea to find out what happened. Ban read one. He went very quiet. He’s asked if there’s a second verse.`,
          replies: [
            { say: "Did he get your nose right?", back: `He’s left it out! He says it’s “implied by the tea”. *She stirs, breathing through it.* Six hundred years I’ve been telling that man about my nose.` },
            { say: "Will the monks like them?", back: `They’ve taken a vow of silence, boy. They’ll be in there at breakfast, a thousand of them, all tipping their cups up at once, dying to know if she marries him. It’ll be the noisiest morning since the founding.` },
            { say: "What’s on yours?", back: `Nothing. I haven’t got one. *It’s out before she can stop it.* I’ve been busy with the glaze. Somebody’s got to do the glaze. Pass me that sieve, and don’t look at me with your eyebrows.` },
          ],
        },
        {
          id: "chiyue_u4b",
          line: `Do you know what he said, when it all came out? Ban. With my banners up, and my whole army on his beach. I went over there, and I said, “I suppose you know who I am now.” And he said, “You’re the one who owes me for an anvil.”`,
          replies: [
            { say: "What did you say?", back: `I said yes, that was me. *She taps the spoon on the edge of the pot, and it doesn’t break. She doesn’t remark on it.* I went and sat in the coal for a bit after that. It was nice and dark.` },
            { say: "Who does he think you are?", back: `Somebody with her own bucket. *She hangs over the glaze, so you can’t see her.* I’ve been a great many things to a great many people. You’d think that one would be the least of them, wouldn’t you?` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Mixing the glaze",
        start: `Shell, lead, bone and thistle. It looks like dishwater now, and it’ll come out like the inside of a wave. I don’t know how I know that. Stir!`,
        mid: [`As thick as cream. No, thicker. As thick as Tu.`, `Don’t lick it! ...Well, now we’ll see.`, `It wants a pinch more thistle. It TOLD me so. Hush.`, `I used to do this in the dark, with a cold. It’s all coming back up.`],
        splendid: `Look at the way that runs off the spoon! In one sheet! There was an old man who’d have hit me for that. It was how he said well done.`,
        fair: `There’s a lump in it. Every glaze has got one lump in it. You get to know it. You give it a name.`,
        poor: `It’ll be brown. Brown’s all right. The first cup in the world was brown, and people must’ve been *delighted*.`,
      },
      close: {
        pages: [
          `They try out the first two hundred in the little kiln. Chi Yue does the loading. She does it herself, all night, one cup at a time, with her tongue between her teeth, and she doesn’t drop a single one. You’ve never seen her so careful of anything.\n\nAt dawn the whole beach has come up to watch, tiptoe, in flannel. Ban takes the bricks out of the door. He reaches in for the nearest cup. He flicks it.\n\n*Tock.*\n\nHe takes out another. *Tock.* He goes on for some time. By the end he isn’t using the hammer, since you can see it; there’s a line down every one. Two hundred.`,
          `Nobody moves. Nine hundred exiles are examining the sky.\n\n“That’s me,” says Chi Yue. She’s put both hands behind her back, quickly, like a child. “I had hold of those. Every one of them, I handled every one. I thought if I was...” She’s speaking quite reasonably. “It’s what happens. Thrones, doors. Whatever I pick up. I’d a daughter, and I was only trying to...”\n\nShe stops there. You’ve never heard her start that sentence before in front of anybody.\n\n“You’d better do the rest without me,” she tells Ban. “Whatever I haven’t touched, keep it over there.”`,
          `Ban’s squatting on his heels with a bit of broken cup. He’s licking it.\n\n“Damp,” he says.\n\n“What?”\n\n“They’re damp. It rained on Tuesday. They wanted two more days, and I was in a hurry.” He licks it again, to be sure. “My fault.”\n\n“It was *me*!” says Chi Yue. “I tore the *sky*!”\n\n“Did you make it rain?”\n\nShe opens her mouth, and shuts it. “Not on Tuesday,” she says.\n\n“Then it was damp.” He throws the bit over his shoulder on to the hill and gets up, one knee at a time. “Everybody thinks it’s them,” says Ban. “I’d a wife who thought the chimney came down because she sang.”`,
        ],
        ask: "He goes in to his breakfast. Chi Yue stands there. It takes her several tries to turn round. “Did you hear that man?” she says to you. “Thirty thousand years, boy. *Damp.*”",
        answers: [
          { label: "“It might have been you a *bit*.”", tone: "demon", reply: `“It might!” she says eagerly. “I breathed on the end row!”\n\nThen she hears herself. She sits down on the kiln step with a bump and puts her apron over her head, and it shakes. You sit next to it. It’s some time before a hand comes out, and feels about, and finds your knee.\n\n“I was going to be so *noble* about it,” says the apron. “I’d got it all worked out. I was going to walk into the sea.” It hiccups. “It’s not even deep.”` },
          { label: "Get a cloth. Start wiping down the shelves", tone: "neutral", reply: `Presently she comes and gets the other cloth. You do the top shelves, and she does the bottom. The exiles, seeing that there’s wiping going on, form a chain with buckets.\n\n“Two more days,” she says, a good while later, to a brick. “That’s all they wanted. They just wanted leaving alone for two days.” She wrings the cloth out. It comes in half. You both look at it. “That,” says Chi Yue carefully, “was an old cloth.”\n\n“It was,” you say. She nods several times.` },
          { label: "“He’d know. He’s seen a lot of them.”", tone: "righteous", reply: `She looks up at the hill. Six hundred years. There’s grass on it, and a goat, and some children sliding down on a tray.\n\n“That’s all of them, isn’t it?” she says. “That’s everyone who ever thought it was going to be all right. And then it was damp, or the cat got in.” She’s frowning, as you’d frown at a sum. “And they went and had their breakfast, and they made another one. *All* of them, boy.” She takes hold of your sleeve, as if it was steep there. “How do they *stand* it?” says Chi Yue.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ V */
    {
      title: "Two Winters’ Wages",
      open: {
        pages: [
          `They’ve done it. There are a thousand and forty of them, bone dry this time, and all of yesterday they went up the hill from hand to hand and into the long kiln. Tomorrow it gets bricked up, and Ban lights the old lady.\n\nThere’s one gap. It’s near the top, where the heat’s kindest, and it’s about the size of a fist. “I do that for mine,” says Ban. “Everyone that’s worked a firing gets one of their own put in. It’s in the wages.” Miao’s is there already. So is the Steward’s, and Tu’s, and the one with the claws has done a very small one with a handle.\n\nHe sucks a seed and looks at nobody. “There’s one not come in yet,” he says.`,
          `“I’ve been doing the *glaze*,” says Chi Yue. She says it all the way down to the beach.\n\nThe tide’s a long way out, with a moon on it. She has brought a bucket. She walks straight across the wet sand to a certain place under the cliff, without looking about, and there she stops, with her back to you.\n\n“There’s a village down there,” she says, and points with her chin at the sea. “Twenty thousand years under. Mud and millet. And that’s the third ledge from the left. It’s got shorter.” She scrapes at the bank with her heel. “I came by here in the spring, to buy a jug. I picked it up, and I smelled it. And I stood there in that man’s shop with my nose in his jug till he asked if I was ill.”`,
          `“It’s the same clay, boy. It’s this *bank*. I dug here, with chilblains.” She crouches down. “Old... I don’t know. Old somebody. He had a bad leg, and he paid me in turnips. And when the second winter was up, I was to have a cup. That was the bargain. One, that I’d made. I’d done it, too. I’d scratched a goat on the bottom where he wouldn’t see. It was up on the shelf to dry.”\n\nShe’s working the blue clay loose with her fingers.\n\n“Then it thawed,” says Chi Yue. “So up I went with the goats. And I’d a book with me, one I’d pinched off somebody, and I sat down on that ledge and read the first page. And after that I was busy.” The sea makes a small noise, far out. “I never went back for it.”`,
        ],
        ask: "She sits back on her heels with a great blue lump in her lap. “Thirty thousand years, and I still want my wages. Go on. You’re allowed to laugh.”",
        answers: [
          { label: "“What sort of goat?”", tone: "demon", reply: `“A *good* goat! You could tell who it was!” She draws him for you in the sand with one finger. He has five legs. She counts them, and rubs one out, and it’s the wrong one.\n\n“He was moving about,” says Chi Yue with dignity. The first long ripple of the tide comes up and fills him with moonlight, and takes him away, and she watches it do it. “I’ll do him again,” she says. “I know where he goes now.”` },
          { label: "“One cup. It’s owed. Come and get it.”", tone: "righteous", reply: `You hold out a hand to pull her up. She looks at it.\n\n“He’ll have waited, I suppose,” she says. “A day or so. He’ll have thought, where’s that girl got to? And then he’d have given it to somebody else. Or it got knocked off.” She has never said this aloud; you can hear her finding it out. “He was a mean old devil,” she says. “But he’d have *kept* it a bit.”\n\nShe takes your hand. The one she gives you is the left.` },
          { label: "Get your own hands in, and dig", tone: "neutral", reply: `You take the grey off, and go in under it for the blue. She watches you do it. “Who showed you that?” she says; and then, “Oh.”\n\nYou fill the bucket between you. It doesn’t need nearly so much, for one cup. She keeps putting in another handful. “You’d have hated it here,” she tells you. “It was so *cold*. There was one blanket, and it was the dog’s.” She sounds happier than you’ve heard her in weeks.` },
        ],
      },
      needs: [
        { kind: "resource", key: "nether_cypress", effort: 2, use: "slow fuel for nine nights" },
        { kind: "resource", key: "dragonblood_resin", effort: 1, use: "to light the old lady" },
        { kind: "resource", key: "fire_agate", effort: 1, use: "to rub the clay smooth" },
      ],
      beside: { skill: "logging", minutes: 25 },
      asides: [
        {
          id: "chiyue_u5a",
          line: `Miao’s talking to me. She came up with her arms folded, and she said, “Is it true you’ve got a man in an orchard?” I told her the whole thing. She laughed so much that she had to hold on to a tree. *She clears her throat.* She’s got a nice laugh. It’s like a gate.`,
          replies: [
            { say: "Is she still going to kill you?", back: `Oh, yes! When she’s thirty. She’s got it down as “before I settle”. *She sounds deeply gratified.* I’ve told her I’ll keep the date free.` },
            { say: "Did you say sorry to her?", back: `What for? For being me? *Chop.* I said she could have a go on the real stair, if she liked. To get the feel of it. And she said, “Is there really a draught?” And I said, bring a scarf.` },
            { say: "You’ve missed her.", back: `I have *not*. I’ve had nine hundred people to talk to. *Chop. Chop.* None of them ever tells me my elbows are up.` },
          ],
        },
        {
          id: "chiyue_u5b",
          line: `The clay’s in a wet cloth, under my bed. I got up three times in the night to see if it was still there. I didn’t *do* anything. I looked at it, and I went back to bed. Is that usual?`,
          replies: [
            { say: "People do it with babies.", back: `*She doesn’t answer at once.* I know they do. *She puts two logs on the pile and squares them up.* I used to send somebody. She’d a very good nurse. ...That’s a nice straight one, that. Put that to one side.` },
            { say: "You’re nervous.", back: `I’ve never been nervous in my life! I’ve been *early*. I’ve been awake. I’ve been sick in a helmet, once, before the sky, but there was something wrong with the fish.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Letting it come round",
        start: `Sit behind me. Closer, it’s not a parade. Put your hands over mine, and *don’t push*. We’re only going to breathe at it, you and I, till it stops minding us.`,
        mid: [`In. ...I can hear you thinking, boy. Out.`, `It’s bumping. Let it. It’ll get tired before I do.`, `Is that my heart or the wheel?`, `*There.* Oh, there it is. Don’t say anything.`],
        splendid: `*She hasn’t moved. Neither has it, though it’s spinning.* I didn’t do that. I was just here. Is that all that it ever was? You just had to be *here*?`,
        fair: `It’s got a wobble in it. I know that wobble. I had it when I was eleven. I thought I’d never see it again.`,
        poor: `Well, it went on the floor, twice, and once it went on you. And that’s the one we’re keeping. *She has it in both hands.* Look. It’s got your thumb in it.`,
      },
      close: {
        pages: [
          `It’s a cup. It’s small and plain, and a little thick in the lip, with a handle that’ll take two fingers. She has cut it off the wheel with a bit of wire, and turned it over, and scratched something on the bottom with a pin.\n\nBut it’s wet, and it has to go in the kiln tomorrow. It ought to have a fortnight. “Can’t you dry it?” Miao asks her. “You’re *you*.” And Ban says, round his seed, “She can dry it. But she can’t hurry it.”\n\nSo that’s how she’s spending the night. She’s sitting on the ground, with her back against the little kiln, where it’s warm, and the cup in her two hands, just breathing on it. She daren’t scratch her nose. You’ve scratched it for her twice.`,
          `The lamps are out in the village. Up on the hill an exile’s snoring in three voices.\n\n“Hua wanted one,” says Chi Yue.\n\nShe says it to the cup. “She’d have been about four. I’d told her about the old man, and the turnips. She liked the goat on the bottom, nobody knowing that he was there. So she comes in, there’s generals all over the room, and she says, ‘Make me one with a goat on.’” She breathes on it, and turns it a finger’s width. “And I said, ‘I can’t, little one. I’ve forgotten how.’”\n\nYou wait.\n\n“I hadn’t, you know. Not then. I could’ve done it with my eyes shut. I’d a war on. It was *quicker*.”`,
          `She tilts the cup a little to look inside.\n\n“And I don’t know when it was,” she says. “It must have been a good long time after. I went to look for it, one night, for something to do. And it was true.”\n\nThe wall ticks behind you, still warm from yesterday. After that she doesn’t say anything, and nor do you. You scratch her nose.\n\nWhen it’s getting light Ban comes out with his hair on end. He takes the cup out of her hands with two fingers and looks it over. He tips it up. “What’s that?”\n\n“It’s a goat.”\n\n“It’s a chair.”\n\n“It’s a *goat*!” says Chi Yue. He takes it up the slope to the long kiln, and leans in, up to the shoulder, and puts it in the gap. Then he starts to lay the bricks.`,
        ],
        ask: "She watches until the last chink’s filled. Her hands are still held out in front of her, round nothing. “Say something, boy,” she says, not quite steadily. “Say something about the weather.”",
        answers: [
          { label: "“Rain by Tuesday, I should think.”", tone: "demon", reply: `It gets her under the ribs. She lets out a shout of laughter that has the whole beach reaching for its swords, and has to turn round and hang on to you, and it goes on, and at some stage it isn’t laughing. You keep looking out over the top of her head. You tell her that there’s some cloud coming up in the west, but it mightn’t amount to much.\n\n“No,” she says into your collar. “I dare say it’ll blow over.”` },
          { label: "“Looks like a thaw.”", tone: "neutral", reply: `It’s autumn. There hasn’t been any frost. She turns her head and looks at you.\n\n“It does, a bit,” says Chi Yue.\n\nShe wipes her hands down the front of the apron, one, and then the other, slowly, as though she might need them for something. Then she goes and picks up the second hod. “Is it always this *dull*?” she asks Ban, passing him a brick. “It gets worse,” says Ban.` },
          { label: "“It’s going to be fine.”", tone: "righteous", reply: `“You don’t know that,” she says.\n\n“No.”\n\n“Nobody could. You’d have to be a fool. There’s nine nights to go; it might rain, it might fall down, the old lady’s two hundred if she’s a day.” She stops. The sun’s coming in under the pines, and it’s got as far as her feet.\n\nShe looks up at the sky, all of it, right round, as though it was somebody she’d had words with once. “It is, though, isn’t it?” she says crossly. “It’s going to be *lovely*.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ VI */
    {
      title: "The Old Lady",
      open: {
        pages: [
          `The fire’s been in for three nights. It has to be fed at every hour, a little more than the hour before, and never a lot, and you mustn’t open anything to see how it’s getting on. Ban sleeps on a plank with one ear against the bricks.\n\nChi Yue doesn’t sleep. She has walked round the kiln until there’s a path. “I don’t *wait*,” she tells you. “I’ve never had to. If I wanted a thing I went and got it. What’s she doing in there? Is it red? Is it yellow yet? I only want to take one brick out.” Miao has hidden the crowbar. She’s given {nick} to Chi Yue to hold instead, and told her to sit on something.`,
          { by: "4o", say: [
            `Miao sits up with her at nights. She’s writing in the book; there’s more charcoal in it now than print. “What did it *smell* of?” you hear her asking. “Up there? When it tore?” And Chi Yue stops walking. “Do you know, nobody’s ever asked,” she says. “Coppers. Coppers, and hot stones, and a bit like a wet dog.” The charcoal scratches. “How d’you spell ‘wet dog’?” says Miao.`,
            `Miao sits up with her at nights. She’s got a great many questions, now that she’s asking. Which foot, on the last stair? Do you sleep in the crown? If a person did come up, and wasn’t with anybody, and didn’t have a horse, what would you actually do? “Put the kettle on,” says Chi Yue. “I’d want to know how your gran was.” She’s still walking up and down, but she’s going slower.`,
            `Miao sits up with her at nights, and wants to know what else isn’t in the book. She’s had the orchard. She’s had the Monarch who fainted, and the one with the trumpet, and what became of the trumpet. She has laughed so much that she’s got hiccups, and they’ve lasted since Wednesday. “They ought to’ve *put that in*,” she keeps saying, quite angry about it. “I’d have liked you *ages* ago.”`,
          ] },
          `But this evening Ban lifts his head up off the plank. He takes the seed out of his mouth. He goes along the wall with his palm flat, slowly, and stops two-thirds of the way up, where the chimney begins, and there he stays.\n\nYou go and look. You have to get the lamp right up close before you see it. It’s a line. It goes up between the bricks, thinner than a hair.\n\n“She’s old,” says Ban. He’s got his other hand on the kiln as well, as you’d gentle a horse. “If she opens, the cold gets in, and that’s the lot gone. If I let the fire out, it’s the same. I want a band on her. And I want everybody fed, and quiet, and *no running*.” He looks at Chi Yue. “She’ll go or she won’t. Six more nights.”`,
        ],
        ask: "Chi Yue has sat down at last, on an upturned pot, with {nick} in her lap. She’s staring at the line. “Six,” she says to you. “What do people *do*, boy? When they can’t do anything?”",
        answers: [
          { label: "“They get the supper on.”", tone: "righteous", reply: `“Supper,” says Chi Yue. “With *that* going on?”\n\n“They’ll all want some.”\n\nShe gives this some thought. You suppose that in thirty thousand years someone else has always been seeing to it. “My aunt used to do that,” she says. “Whatever it was. Flood, wolves. She’d go and burn some bread.” She puts {nick} down and turns back her sleeves. “We’ll do her one better, then. Where does he keep his onions?”` },
          { label: "“They talk about something else.”", tone: "neutral", reply: `“Right,” she says. “What?”\n\nNeither of you can think of anything. The kiln breathes. “I saw a newt,” you offer.\n\n“What sort of newt?” says Chi Yue at once, turning all the way round, with her back to the line.\n\nYou make it last the best part of an hour. It becomes a very remarkable newt. Miao puts in a bit about its mother, and by midnight there’s an exile on every side of you, listening with his mouth open, and Ban, over by the wall, says “Shh,” only because he can’t hear.` },
          { label: "“They make bets.”", tone: "demon", reply: `Her eyes slide round to you. “Three coppers says she stands,” says Chi Yue.\n\n“I was going to say that.”\n\n“Well, you can’t. You’ll have to have the other one.” She thinks. “No, you can’t have that either.” She turns round to the exiles. It goes right down the beach and back. There are nine hundred gamblers there, the worst in three heavens, they’d bet on a funeral; and nobody’ll take it. Not one of them will put a copper on the old lady falling down. “Well, that’s no *good*!” she says. She’s blinking rather hard.` },
        ],
      },
      needs: [
        { kind: "resource", key: "storm_iron", effort: 1, use: "a band for the old lady’s waist" },
        { kind: "resource", key: "nether_hide", effort: 2, use: "gloves for the stokers" },
        { kind: "dish", key: "abyss_hotpot", qty: 4, use: "everybody fed, and quiet" },
      ],
      beside: { skill: "cooking", minutes: 25 },
      asides: [
        {
          id: "chiyue_u6a",
          line: `I’ve not looked. I want you to know that. I’ve been past her eleven times today, and I’ve got a finger that fits that brick, and I have not looked. *She’s chopping very small.* Nobody’s going to put it in a song.`,
          replies: [
            { say: "I noticed.", back: `Did you? *The knife stops.* Good. I’d started to think it was a stupid thing to be proud of. Hand me the garlic. I’ll be all right as long as I’ve got something to murder.` },
            { say: "What do you think you’d see?", back: `Fire, he says. Just white. You can’t see a cup in it even if you’re looking right at it. *Chop.* She’d still be in there, though. I’d only want to say I hadn’t gone off anywhere.` },
          ],
        },
        {
          id: "chiyue_u6b",
          line: `Eighty bowls, and I did the washing-up, boy. With my own two. I got to the end and I looked round for the pieces. There weren’t any. *She holds both hands up. They’re like prunes.* I think it’s the soap.`,
          replies: [
            { say: "Must be the soap.", back: `That’s what I thought. *She tucks them in her sleeves.* I’ll not mention it to them. You know what they’re like. They’d start to try.` },
            { say: "It’s because nobody told them to break.", back: `*She looks at them, front and back.* I used to talk to the goats all day. You had to, they went over the edge if you stopped. I never once thought of saying a kind word to my own *thumbs*.` },
            { say: "Do mine next. I’ve a whole mountain.", back: `HA! Two coppers a dozen. *Then she sees that you’d let her.* ...You’ve got that blue one. With the bird on. You’d give me the *blue* one?` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "A band for the old lady",
        start: `Storm iron. It has to go round her hot and shrink on to her cold, and it’s only to hug her, mind. It’s not to squeeze. I’m the last person who should be making this.`,
        mid: [`Softly! She’s asleep! It’s an anvil, I know it’s an anvil!`, `It’s singing. Is it supposed to sing?`, `Hold it there. I’ve got it. I’ve got it. I haven’t squashed it.`, `She’s bigger round than she looks. Aren’t we all?`],
        splendid: `It’s gone on her like a ring on a finger. He put his hand on it and nodded, and he *gave me a seed*. I’m keeping it.`,
        fair: `It’s snug on three sides, and he’s put a wedge in at the fourth. He says that’s better than his own marriage.`,
        poor: `So it rattles. If it rattles we’ll know it’s there. *She hasn’t taken her eyes off that line.* It’ll have to do, boy. Won’t it?`,
      },
      close: {
        pages: [
          `It’s the seventh night when it goes. The iron holds. It’s the old lady who moves. There’s a groan from high up, and the line’s as wide as a finger, with white light standing in it like a blade, and there’s a shrill noise, and that’s the air going in.\n\nChi Yue gets there before you’ve turned round. {nick} goes into the gap, rim first, with a *donk*. It’s nearly wide enough. “How hard?” she yells.\n\n“You can’t,” Ban’s saying, “no one can, it’d take your...” He looks at her. He’s known who she is for a month, and this seems to be the first time he’s found it useful. “Not *hard*,” he says. “Hard’ll crack her the other way. Just hold her. And don’t let go.”\n\n“Oh,” says Chi Yue. “*That.*”`,
          `She puts her arms around the kiln and lays her cheek on the bricks, and she holds on.\n\nIt’s two nights and two days. The heat would kill anybody else at a yard. You feed the fire. You feed her, with a long spoon. Miao lies on the roof of the coal shed, passing down wet rags on her wooden sword, and she reads aloud, because Chi Yue’s asked for the end. “‘And the Hero came up the last of the stairs,’” reads Miao. She’s hoarse. You can hear her turn the page, and stop, and then go on in a different sort of voice, without turning any more. “‘And the Crone said, You’ll have had a long climb. And there was a draught. So they shut the door.’”\n\n“That’s not what it says,” Chi Yue gets out, with her eyes closed.\n\n“It does now,” says Miao.`,
          `On the tenth morning the last of the fire goes grey. The bricks go from white to red, and from red to brown. Birds start up. Nine hundred exiles are standing on the hill of shards, not crunching.\n\nBan comes along the wall with his palm flat. He goes over the place twice. “She’s set,” he says. “She’ll do. You can let go now.”\n\nChi Yue doesn’t move.\n\n“She’s all right,” says Ban. “Let go.”\n\n“I can’t,” says Chi Yue. She says it in quite a conversational way, with her cheek against the bricks. It’s the left hand. The right’s come down already. “It does this, boy. It got hold of the edge of the sky, once, and it was eleven days. And then I fell, you see. I don’t think anybody ever told it.”`,
        ],
        ask: "You look at it. It’s black to the wrist, and the knuckles are standing up like stones. It’s holding on with all its might. “You’d better do it,” she says. “It knows your voice.”",
        answers: [
          { label: "Loosen the fingers, one by one", tone: "neutral", reply: `You start with the little one. It’s like iron. You put your own finger under it, and wait, and don’t push; you’ve been taught that. After a time it lets you. Then the next.\n\nNobody says anything. When you come to the last it opens all at once, and there’s her palm, with the white line across it, and all the breath goes out of her. She slides down the wall until she’s sitting. The hand lies in her lap, curled up, like something that has just hatched. She doesn’t take her eyes off it. “Well,” she says to it hoarsely. “There you are.”` },
          { label: "“You did it. It’s over. We’re down.”", tone: "righteous", reply: `You say it to the hand. You tell it what day it is. You say that the sky’s up there, with a hole in it, and she came down alive, a long time ago; that there’s grass here, and ducks, and everybody has had their supper. You feel a fool for about a minute.\n\nThen a finger moves.\n\n“Go on,” says Chi Yue. Her eyes are shut, and there’s a clean stripe down each side of her nose. “Tell it about the ducks again.” You tell it about the ducks. It lets go a little at a time, like somebody going to sleep.` },
          { label: "Slide your own hand in under it", tone: "demon", reply: `It’s hot, and there isn’t any room, and you get it in there anyway, flat between her palm and the bricks. You feel it notice. There’s a moment when you remember very clearly what it did to four inches of oak.\n\nIt shuts on you. And you say, “Ow.”\n\nIt stops. You can feel it think. Then very slowly it closes again, the way you’d close your hand round an egg; and it comes away from the wall, still holding yours, as easily as if it had only been waiting for something else to hold. “It’s never done that,” says Chi Yue. She’s staring. “Boy? It’s never *stopped*.”` },
        ],
      },
    },
  ],
  evening: {
    title: "One, Plain",
    place: WINDOW,
    pages: [
      `They opened the old lady on the thirteenth day. The monks’ carts were already in the lane. Ban went along the shelves with his little hammer, and for once the whole of Shardfoot came to listen: a thousand cups, by nine hundred sinners, *ting, ting, ting*. There were bent ones and squat ones, and sixty just alike. The one with the claws had made his handle on the inside. Every one of them sang.\n\nThen he put in his arm for the last. It was white, or very nearly, with a bit of blue in it, the inside of a wave. He tipped it up and looked at the goat. He flicked it with his fingernail.\n\nIt was a small, clear, ordinary sort of note. Nobody breathed till it was finished.\n\n“Yes,” said Ban.`,
      `He got his beads out then. Two coppers for the cup. Less clay; less a hammer, a cart, an anvil, a hat; ducks. He clicked them up and down. He looked at the kiln a while. Then he swept them all back to nothing with the side of his hand, and counted two coppers into her palm, and folded her fingers down on them. “Wages,” he said. “You’re still no good at handles.”\n\n{nick} couldn’t be got out. He’s part of the chimney now. He looks down on the whole village with his lip stuck out, and Ban says that he’s bearing weight.\n\nAnd she carried it home in both hands, up through the hole in the sky, and wouldn’t let anybody help.`,
      `Now it’s late. The arched window’s full of dark, with some pine crags very small at the bottom of it. She has sent them all away. On the table there’s the cup, and there’s a jug.\n\nIt’s been there an hour. She has told you the whole firing over again, and you were at it. She’s moved the lamp. “I got the good wine up,” she says. “The seven-thousand. And then I thought, no.” So it’s water. She’s poured it. It’s got the lamp in it, shaking slightly, because she’s leaning on the table.\n\n“It’s the first one, that’s all,” says Chi Yue. “They were always all right until I picked them up.” She holds her left hand out, and turns it over, and has a look at it. Then she sniffs, and reaches out, and picks up the cup.`,
      `You can hear her swallow. She drinks it as a child does, all in one go, with her eyes looking at you over the edge.\n\nThen she’s got it empty in her hand, and she doesn’t seem to know what comes next. For a moment her arm goes back. It’s nine thousand years’ habit; you see the exiles’ cheer go across her face. She stops, and looks at the cup.\n\nShe puts it down on the table.\n\nIt makes a noise. It’s hardly anything: a small round *tk*, clay on wood. You’ll hear it in any kitchen. Chi Yue has gone quite still.\n\n“Do that again,” she whispers, to herself, and does it again. *Tk.* “I’d forgotten that one. Oh, boy. I never got as far as putting one *down*.”`,
    ],
    ask: "She makes you drink out of it as well, and then she has some more. It’s nearly morning when she pulls the lamp nearer, and says, “So what do you do with it? The next day? I’ve never had a next day, with a cup.”",
    answers: [
      { label: "“You wash it up, and use it again.”", tone: "neutral", reply: `“That’s all?” She’s suspicious. “No cushion? The Steward’s got a cushion all ready for it. There’s to be a guard.”\n\n“You put it on a hook.”\n\nShe takes it over to the basin. You hear the water, and her talking under her breath, to the cup or possibly her thumbs. She dries it on the edge of a robe that was once an emperor’s. Then she hangs it on the nail by the window, among nothing in particular, and stands back.\n\n“It looks like a cup,” says Chi Yue. She sounds quite awed. She gets into bed with her cold feet and her wet hands, and she’s asleep almost at once, like someone with work in the morning.` },
      { label: "“You make another. For whoever comes.”", tone: "righteous", reply: `She’s silent for so long that you think it was the wrong thing. She’s looking at the two crags, down there in the glass; or past them.\n\n“I couldn’t send it with a letter,” she says finally. “She’d want to know what I meant by it.” She turns the cup, and there’s the goat, or chair. “I could just put it in a box. With some straw round it. It’s only a cup. A person can always use a cup.”\n\nYou say that a person can. She rubs the thick place on the lip with her thumb. “She was left-handed, when she was small,” says Chi Yue. “I wonder if she still is. I’d have to ask somebody.” And then, “I’d have to do the handle on the other side.”` },
      { label: "“You drop it, one day. And then you’re cross.”", tone: "demon", reply: `Her hands close round it. “You’re a horrible boy.”\n\n“It’ll be a Tuesday,” you say.\n\nShe glowers at you across the rim. Then you see her think of it: it goes down on the flags some wet morning, and she says something frightful, and somebody gets a brush. And nobody has died. She has it all the way through to the end, and looks round for the terrible part, and she can’t find it.\n\n“I’d want it on the hill,” she says after a while. “With the others. He’d give it a good shy.” She puts it down, *tk*, just to hear. “But not *this* Tuesday,” says Chi Yue. She falls asleep in the chair, in the end, with two fingers through the handle.` },
    ],
  },
  thing: {
    name: "The Plain Cup",
    glyph: "杯",
    look: [
      "A small white cup with some blue in it, a little thick in the lip. It holds as much as you’d want. There’s a goat scratched on the bottom, where the old man wouldn’t see.",
      { by: "5o", say: ["The goat has five legs. He was moving about.", "It was owed for two winters’ work, and it was paid late.", "Blue clay, from under the grey. You dug some of it."] },
      { by: "4c", say: ["There’s a mark near the foot. That may have been her, a bit.", "It was dried for one whole night, and nobody hurried it.", "Behind it are six hundred years of cups that were damp, or that the cat got at."] },
      "It sings if you flick it. It was fired in the old lady at Shardfoot, whose chimney is held up by {nick}.",
      { by: "6c", say: ["She picks it up with the left hand.", "She tells it about the ducks.", "If you say “ow”, she stops."] },
    ],
    lifts: ["alchemy", "forging"],
    art: "A small plain off-white cup with a little crooked handle and a hint of sea-blue in the glaze, slightly thick at the lip, half full of water, alone on a dark wooden table by an arched window; through the window, far below, tiny pine crags above a moonlit sea and a crimson eclipse glow at the edge of the sky; one oil lamp, two copper coins, a brown sacking apron over the chair. Chi Yue beside it in a loose dark red robe, black and grey hair down, no rings, bare square brown hands, chin on her arms on the table, looking at the cup.",
  },
  ends: [
    "In that year the Matriarch of the Crimson Eclipse served as a potter’s hand at Shardfoot, where the Sovereign carried for her, and was paid two coppers. She has a cup. It hangs on a nail, and is washed up like any other.",
    "In that year the Matriarch of the Crimson Eclipse served as a potter’s hand at Shardfoot, where the Sovereign carried for her, and was paid two coppers. She has a cup. A second was seen to leave the Abyss in a box of straw, with no letter.",
    "In that year the Matriarch of the Crimson Eclipse served as a potter’s hand at Shardfoot, where the Sovereign carried for her, and was paid two coppers. She has a cup. It is understood that it’ll be dropped one day, though not this Tuesday.",
  ],
  later: [
    {
      who: "chiyue",
      talk: {
        id: "chiyue_ul_coppers",
        line: `I’ve still got my two coppers. The exiles want to know what I’m going to do with them. I’ve got a vault the size of a county, and they come in on tiptoe and ask if I’ve *decided*.`,
        replies: [
          { say: "What are you going to do with them?", back: `I had a look in Shardfoot. You can get a bun. You can get a bun and a half, if it’s late in the day. *She jingles them.* I don’t want to rush into it.` },
          { say: "Buy me something.", back: `*She looks appalled, and then sly, and then rather shy.* With my *wages*? ...What do you like? Don’t say something dear, boy. I’ve only got the two.` },
        ],
      },
    },
    {
      who: "chiyue",
      talk: {
        id: "chiyue_ul_miao",
        line: `Miao came up to do the stair. I gave her a scarf. She got to the seventh step before I had her, and she went off that thing like a sack of turnips. She got up, and she wrote it *down*.`,
        replies: [
          { say: "Is she getting better?", back: `She went for the knee, boy! My knee! *She rolls up her hem to show you a bruise, with enormous pride.* I’ve had Monarchs who didn’t leave a mark. She was so upset that I had to warm her some milk.` },
          { say: "Has she given up pots?", back: `She does them on the way home. She says it helps her to think. *She sniffs.* She’s started looking at them. While she does it. I didn’t say a word, I only happened to notice. They’ve got rather good.` },
        ],
      },
    },
    {
      who: "chiyue",
      talk: {
        id: "chiyue_ul_goblet",
        line: `I broke a goblet at dinner. By accident. And there was that hush, and they all looked at me, waiting for me to throw the rest. And I said, “Oops.” That’s all I said, boy. I had a cloth fetched.`,
        replies: [
          { say: "What did they do?", back: `Tu said, “Damp.” *She has to stop for a moment.* Out of nowhere, that great lump, with his spoon in the air. “It’ll have been damp, Matriarch.” I nearly went under the table.` },
          { say: "Do you miss throwing them?", back: `I threw one on my birthday. For the noise. I do really like the noise, I wasn’t making that up. *She thinks about it.* It’s nicer when it’s only the one.` },
        ],
      },
    },
    {
      who: "chilian",
      talk: {
        id: "chilian_ul_cup",
        line: `A box came. Straw, no letter, no name. There’s a CUP in it. It’s wonky, boy. The lip’s too thick, and the handle’s on for a left hand, and there’s some sort of chair scratched underneath. Who’d send me a thing like that?`,
        replies: [
          { say: "Are you left-handed?", back: `Not since I was six. They tied it behind me. Nobody knows that. My mother knew it, and I suppose she might have... *She’s put her left hand through the handle. She’s looking at it.* It fits. That’s all. I’m only saying that it fits.` },
          { say: "It’s a goat.", back: `It’s never a goat. *She turns it to the lamp, and tilts it, and tilts it the other way.* ...Mother used to draw them like that. With too many legs. She said that was how you did goats. *She pours herself some tea, very carefully indeed.* Don’t talk to me for a minute.` },
        ],
      },
    },
    {
      who: "tieshan",
      talk: {
        id: "tieshan_ul_peg",
        line: `The Matriarch wanted a peg put up. I said, what’s it got to hold? She said, a cup. I brought the big drill, Sect Master, from habit. She said, “No. A small one. It’s just an ordinary cup.” She said that twice.`,
        replies: [
          { say: "Did it go in straight?", back: `She held the level. Didn’t bend it. *He nods slowly.* Then she hung it up, took it down, and hung it up again. We did that for about an hour. I didn’t mind. It’s a good noise, a cup on a peg.` },
          { say: "What did she pay you?", back: `Offered me half a mountain. I said I’d take a drink of water. So she got it down, and rinsed it, and she gave me it in that. *He looks at his hands, which are the size of spades.* I’ve never held on to anything so careful in my life.` },
        ],
      },
    },
    {
      who: "yemo",
      talk: {
        id: "yemo_ul_cup",
        line: `I dined at the Abyss, darling. She gave everybody gold, and drank from something that I’d have taken for a tooth-mug. I admired it. One does. And she said, “I made it,” in a voice that I’ve only ever heard from governesses.`,
        replies: [
          { say: "Did you laugh?", back: `I drew breath to. She was watching me across the rim, thirty thousand years old, and she’d gone *pink*. *Her nail runs once around her cup.* I asked her how one does a handle. She talked for two hours. I’ve cancelled wars for duller evenings.` },
          { say: "She let you hold it?", back: `She did not. She put it down in front of me, and she told me to *listen*. Then she picked it up, and she did it again. I looked about for the joke, villain. I’m still looking. I’ve been putting my own cups down ever since, to see.` },
        ],
      },
    },
  ],
};
