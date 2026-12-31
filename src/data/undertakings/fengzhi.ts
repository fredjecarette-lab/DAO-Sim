import type { Undertaking } from "./types";

/**
 * Feng Zhi’s undertaking: a barrow, one wheel and two seats, made by the worst carpenter in the Jade Metropolis, who costs every
 * nail. It is a copy, from memory, of the one she pushed her mother here on, and sold on the first day at a price she has been
 * proud of for eight years. Told slantwise until the fifth chapter; Old Gan has known all along.
 */
export const UNDERTAKING_FENGZHI: Undertaking = {
  id: "fengzhi",
  title: "The Thing Without a Price",
  hook: `The Princess of the Jade Metropolis has bought a hammer. Nobody is safe.`,
  place: { art: "realmplaces/jade_merchant_city_lower_ward", name: "A shed behind Saffron Turn" },
  nick: { by: "2c", say: ["Lord Pu", "Plaintiff", "Duck"] },
  chapters: [
    {
      title: "Item One",
      open: {
        place: { art: "realmplaces/jade_merchant_city_lower_ward", name: "Old Gan’s stall, the first of the month" },
        pages: [
          `There is a game the children of the Lower Ward play with the Grey Aunt, and it has been going on for eight years. They bring her a thing. She prices it. If ever she can’t, she buys the noodles.\n\nShe has never bought the noodles.\n\n“Fish-hook, bent,” says Feng Zhi, not looking up from her bowl. “A quarter-copper, for the metal. Next.”\n\nA girl called Shui puts a tooth on the counter.\n\n“Milk or second?”\n\n“Milk.”\n\n“Whose?”\n\n“Bean’s. He’s only just finished with it.”\n\n“Then there is provenance. Three coppers. Tell Bean to hold out for four.”`,
          `Old Gan wipes the counter round her elbow. “What’ve you got at home, then,” he says, “that’d stick you?”\n\n“A cherry stone. It was given to Us.”\n\n“What’s it worth?”\n\n“Nothing.”\n\n“That’s a price, that is. I mean a thing you’ve made.”\n\n“We made this city.”\n\n“Aye, and I’ll bet you know to the copper what it cost.” She opens her mouth, and he can see the figure in there, and so can you. “Never mind,” says Gan kindly. “Eat up. That’ll be double.”\n\nShe eats. She does not argue about the lamp oil. The whole lane notices, and is worried.`,
          `She sends for you before dawn. The place is a shed that smells of dye and mice, and the Princess of the Jade Metropolis is standing in it with her sleeves tied back, holding a saw by the wrong part.\n\n“It is decreed,” she says, “that We shall make a barrow.”\n\nShe has drawn one on the wall in chalk. A great wheel in the middle, a seat to either side of it, two long handles. There is a peg on the left handle, low down, for hanging a bundle on. She has drawn the peg with particular care.\n\n“Why a barrow?”\n\n“They are useful,” says Feng Zhi, a little too quickly, and opens a new ledger.`,
        ],
        ask: `“‘Account of a Barrow. Item one: Sovereign, one, on loan.’” *The pen waits.* “We must put something under ‘cost per day’. What do you come to?”`,
        answers: [
          {
            label: "“A bowl of noodles.”",
            tone: "neutral",
            reply: `“With egg, or without?”\n\n“With.”\n\n*She writes it down, blots it, and sits considering the figure.*\n\n“You are absurdly cheap,” *she says.* “I have paid more than that for a man to stand behind me and agree. I hope you never let the other nine cities find out.” *She rules a line under you.* “Hold the end of this plank, Sovereign. No. The end that moves.”`,
          },
          {
            label: "“There’s a penalty for late return.”",
            tone: "demon",
            reply: `“How steep?”\n\n“Ruinous.”\n\n*The pen stops. She looks at you across the ledger with the lamp under her chin, and there is a very small crease at one corner of her mouth.*\n\n“Then We had better read the terms,” *she says, and writes something you can’t see, and turns the book face down on it.* “You may saw. I shall hold the lamp and find fault.”`,
          },
          {
            label: "“Leave it empty, for now.”",
            tone: "righteous",
            reply: `“One cannot leave it empty. There is a column.”\n\n“Leave it empty anyway.”\n\n*She looks at the little white square as if it had a draught coming out of it. She moves on to item two, which is nails, and prices them with relief. Three times in the next hour you see her go back, and look at the square, and not write in it.*`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "ghost_willow", effort: 2, use: "A frame that bends and forgives" },
        { kind: "resource", key: "lodestone", effort: 1, use: "Finds the nails she drops" },
        { kind: "resource", key: "heron_plume", effort: 1, use: "A pen for the account" },
      ],
      beside: { skill: "logging", minutes: 20 },
      asides: [
        {
          id: "fengzhi_u1a",
          line: `I went to buy nails. I have taxed nails since I was nineteen, Sovereign, and I asked for ‘the usual sort’. He laid out thirty-one sorts on the counter. He was so gentle about it. I bought one of each, and ran.`,
          replies: [
            { say: "Which sort do we need?", back: `I have no idea. *She empties the bag on the bench, and it goes on emptying for some time.* That one looks trustworthy. That one looks like Our second brother. We’ll start with the trustworthy one, and see what it does.` },
            { say: "You ran?", back: `At a dignified pace. He called after me that I had forgotten my change. A copper and a half! I left it. I have not left a copper and a half anywhere in my life, and I thought about it the whole way home.` },
          ],
        },
        {
          id: "fengzhi_u1b",
          line: `Ling has protested, in writing. She says that the palace owns two hundred and six barrows, all of them good, and may she please send one round. I replied that they were the wrong ones. She came to look at my drawing. Then she went away again and has said nothing since.`,
          replies: [
            { say: "What did she see in it?", back: `I didn’t ask. *She’s looking at the chalk wall, at the peg on the left handle.* She only touched it, there, with one finger. And then she remembered that she had left some soup on. Ling does not cook, Sovereign.` },
            { say: "Wrong in what way?", back: `They have two wheels. Or the seat is at the back. Or they are green. *The saw is being held properly now, and with great suspicion.* I shall know it when it’s right. That is a perfectly good specification. I’d never accept it from anyone else.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Cutting the Frame",
        start: `I have marked it all in chalk. You cut, and I shall stand here and suffer. Along the line, Sovereign. That is what the line is for.`,
        mid: [
          `A hair to the left. Your other left.`,
          `Is it meant to groan like that? I’d groan.`,
          `We were on the line a moment ago. I saw us.`,
          `Mind the lamp. Mind my foot. Mind the lamp!`,
        ],
        splendid: `They’re the same length. I have measured them four times, hoping to catch you out, and they are the same length. How very annoying. Do the other two.`,
        fair: `One is a finger longer than the other. We’ll call that one the front. Barrows have fronts. It is practically a feature.`,
        poor: `*She stands the two pieces side by side, and then slightly further apart.* Well. We shall simply have to park it on a slope.`,
      },
      close: {
        pages: [
          `By the end of the week there is a frame. It stands up. It does this in the way of a man who has been told that the doctor is coming, but it stands up, and Feng Zhi walks round it with the ledger open on her arm.\n\n“Four taels, six hundred and eleven coppers,” she says. “A sound barrow is ten coppers in Eel Market. We once got nineteen for a poor one.” For some reason that seems to annoy her.\n\n“You’ve counted the lamp.”\n\n“We burned the lamp.”\n\nShe has saved the last nail for herself. She sets it, holds it between finger and thumb as you showed her, lifts the hammer in both hands like somebody about to open a bridge, and brings it down.`,
          `She makes no sound at all. She puts down the hammer. She walks to the far wall and looks at it for a count of ten, with her thumb in her fist and her chin up three fingers, and when she turns round her voice is perfectly level.\n\n“Ling. Enter one thumb.”\n\n“‘Item thirty-one,’” says Ling, writing. “‘Thumb, one, Her Highness’s.’ At what figure, Highness?”\n\nFeng Zhi takes the thumb out and examines it. It’s going a remarkable colour.\n\n“We shall come back to that one,” she says.`,
          `The nail has gone in sideways. Then, evidently, it had second thoughts, and doubled back, and lay down. It looks like an old man bending to see whether that is a coin.\n\nShe crouches beside it. You crouch beside her. She smells of sawdust and lamp smoke, and there is a curl of willow shaving in the hair over her ear that she doesn’t know about.\n\n“I have a hundred and forty carpenters,” she says. “Any one of them could take that out, and nobody would ever know that it had been there.”`,
        ],
        ask: `*She has the claw end of the hammer ready.* “Well, Sovereign? What does one do with it?”`,
        answers: [
          {
            label: "“Leave it. That one’s yours.”",
            tone: "righteous",
            reply: `“It is hideous.”\n\n“It’s holding.”\n\n*She gives the crosspiece a push, and then a harder one, with her good hand. The frame groans. The nail lies on its side and does not budge.*\n\n“So it is,” *she says slowly.* “It’s holding.” *She calls Ling back from the door to come and see it hold. Then she pushes it again, by herself, when she thinks that you are sweeping up.*`,
          },
          {
            label: "“Pull it out and have another go.”",
            tone: "neutral",
            reply: `*It takes the pair of you, and a foot against the frame. She sets a new one in a new hole, breathes in, and hits it, and it goes over just the same way, only further.*\n\n*There is a silence.*\n\n“It bowed,” *says Feng Zhi.* “Did you see? It got halfway in, and it bowed to me.” *And then she’s laughing, with her sore thumb held up out of the way, and has to sit down on the nails.*`,
          },
          {
            label: "Hammer one in beside it, just as badly.",
            tone: "demon",
            reply: `*You take the hammer. You are really very careful about it. Yours goes over to the right where hers went to the left, so that the two of them lean their heads together like a pair of drunks on the way home.*\n\n“You did that on purpose.”\n\n“You can’t prove it.”\n\n*She bends close to look. She looks for some time.* “‘Item thirty-two,’” *she tells Ling.* “‘One nail, the Sovereign’s. Company for thirty-one.’”`,
          },
        ],
      },
    },
    {
      title: "Round",
      open: {
        pages: [
          `“It has no last figure,” says Feng Zhi.\n\nShe hasn’t been to bed. There is paper from one end of the shed to the other. To cut a rim one must know how far it is round a wheel, for so much across. It’s three and a bit, any cooper’s boy will tell you that. But she asked what the bit was, exactly, so as to enter it.\n\n“I had four clerks on it until midnight. I sent them home, and went on by myself. It doesn’t stop, Sovereign! It does not even repeat. I sent to the Academy, and they said yes, they knew, and that the last man who tried for the end of it had to be led away by his sister.”`,
          `Five wheels have been made without the end of it. The first was an egg. The second got away, crossed the quay, and drowned. Ling has kept the third to put her tea on.\n\n“That’s not a wheel,” says somebody at the door, about the fifth. “That’s a grievance.”\n\nShe is about eighty, with a stick, and two fingers short on the left hand. Mother Shao made every barrow wheel in the Lower Ward for forty years, until the city took to carts. She looks at the wheel. She looks at the bent nail. She looks at the Princess’s thumb, and her face softens slightly.\n\n“Apprentice,” she says to Feng Zhi, “is this your shed?”`,
          `“What do you charge?” says Feng Zhi.\n\n“Charge?” says Mother Shao. “You’ll sweep.”\n\nSo Her Highness sweeps. The old woman has moved in on a crate, and calls everybody apprentice, you and Ling and a gull that comes for crusts, and she won’t let anyone near the spokes. It is the third day. The broom goes over the boards with a long hush, and then a long hush, with a small rest between.\n\n“Who taught you to do that?” says Mother Shao, without turning round.\n\n“Three hundred people,” says Feng Zhi. “Through a wall. I used to lie in bed and listen.”\n\n“Hm,” says Mother Shao. “Do the corner again.”`,
        ],
        ask: `*Feng Zhi sweeps as far as you, and stops, and speaks without moving her lips.* “Three days, Sovereign. I’ve not touched one spoke. Am I being taught, or am I being had?”`,
        answers: [
          {
            label: "Take the other broom.",
            tone: "righteous",
            reply: `*You start from the far wall. It is harder than it looks. Yours goes scritch, and hers goes hush, and she listens to it for a while with real pain.*\n\n“From the hip,” *she says at last.* “As though you were moving a sleeping cat.”\n\n*You meet in the middle, about noon, over quite a respectable heap. Mother Shao opens one eye. She points her stick at the pile of spokes.*\n\n“Now,” *she says.* “Bring me one. Bring me a straight one. If you can sweep a floor, you can see straight.”`,
          },
          {
            label: "“Had. Beautifully. I’d go on sweeping.”",
            tone: "demon",
            reply: `“I have been had by experts,” *says Feng Zhi.* “They send a contract.” *But she’s looking at the old woman on her crate with something like professional regard.* “Three days’ labour, no wages, and a clean shed. I ought to put her in charge of the customs.”\n\n“I heard that, apprentice,” *says Mother Shao.* “Go on then. Fetch me a spoke. I only wanted to see if you’d stop when your feelings were hurt.”`,
          },
          {
            label: "“Ask her what’s wrong with your wheels.”",
            tone: "neutral",
            reply: `*She asks. It costs her something; she does it to the broom handle.*\n\n“You wanted them perfect,” *says Mother Shao.* “All at once, off a bit of paper. A wheel’s eighteen quarrels. You go round and round and give each one a tap, and by and by they’re all leaning on each other and nobody can get out.” *She holds up the hand with the gaps in it.* “And you keep your fingers behind the mallet. Fetch me that spoke.”`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "ironwood", effort: 1, use: "Eighteen spokes, and spares" },
        { kind: "resource", key: "galena", effort: 2, use: "To load one seat against the other" },
        { kind: "resource", key: "bat_leather", effort: 2, use: "A strap for her shoulders" },
      ],
      beside: { skill: "forging", minutes: 25 },
      asides: [
        {
          id: "fengzhi_u2a",
          line: `Mother Shao asked what I do for a living. I said that I was in harbour administration. She said that it must be nice to have something to fall back on. *She’s sorting spokes, straight from not quite.* I believe I’ve been encouraged, Sovereign. It was hard to be certain.`,
          replies: [
            { say: "She doesn’t know who you are?", back: `The whole ward knows, and she has lived here for eighty years. She made one remark about it. ‘I don’t care whose daughter you are, that’s my good chisel.’ I gave it back at once. I’d been opening letters with it.` },
            { say: "Would you live on it, as a wheelwright?", back: `I’ve costed that. By my present rate of work, I could afford to eat every ninth day. *She squints along a spoke, and puts it, after a struggle with herself, on the bad pile.* It would be so quiet, though. Eight days out of nine.` },
          ],
        },
        {
          id: "fengzhi_u2b",
          line: `I have stopped at the twelfth figure. I wrote it down, and then I wrote ‘and so on’. Do you know that I’ve never written ‘and so on’ in a ledger in my life? I looked round to see whether anybody had come in.`,
          replies: [
            { say: "How did it feel?", back: `Like leaving a door on the latch. I went to bed, and I lay there and thought, it’s still going. It’s out there in the dark, going on without me. *She blows the dust off the page.* And then I slept until eight.` },
            { say: "Ling will be shocked.", back: `Ling found it. She looked at it for so long that I began to explain myself. Then she took the red pen and put a tick, extremely small, beside ‘so on’. I shall leave the book to her in my will.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "The Iron Tyre",
        start: `Mother Shao says that it goes on red and is shrunk on wet, and that we get one try. She said it to you. She told me to hold the bucket.`,
        mid: [
          `Hotter! She says hotter. She says it twice.`,
          `It’s smoking. Is it supposed to be the wheel that smokes?`,
          `Now? ...Now?`,
          `I have the bucket. I have been ready for some time.`,
        ],
        splendid: `*The iron sings as it bites, all the way round, and every joint in the wheel shuts with one click.* Oh, that is a beautiful noise. Do it again! No? One can’t? What a waste.`,
        fair: `It’s on. It has gone a little proud on one side, she says, and will tell us so at every turn. I know people like that. I’ve given them ministries.`,
        poor: `Mother Shao has looked at it and asked whether you are any good at noodles. *She pours the last of the bucket over your smoking sleeve.* It’s on, though. It isn’t coming off, I can promise you that.`,
      },
      close: {
        place: { art: "realmplaces/jade_merchant_city_lower_ward", name: "Madder Alley, at dusk" },
        pages: [
          `They take it out at dusk, when nobody will be looking. Ling has the left seat, with her bundle on her knees and her eyes shut. A sack of lead ore has the right. Feng Zhi ducks under the strap, takes hold of the handles, lifts, and walks.\n\nIt screams.\n\nIt’s a long, rising, heartbroken noise, like a pig at the gates of a wedding. Every shutter in Madder Alley flies open. Feng Zhi stops dead. The noise stops. She takes one step, and it begins again exactly where it left off.\n\n“Grease,” she says, over her shoulder, between her teeth. “Ling! Is there grease?”`,
          `“Don’t you dare,” says Mother Shao, from her doorway. “That’s the axle in the wood. That’s its voice. There’s no two the same. My husband’s sang flat, and I’d hear him in the fog from the other side of the ward and put the rice on.”\n\nSo down it goes, screaming. It limps as well. Once in every turn it drops a shoulder to the left, and the Princess goes left with it, and rights it, and goes left. By the Indigo Steps there are nine children behind. Bean is doing the limp. Shui is doing the scream. Feng Zhi has a dyer’s awning over one ear and a face like the dawn.`,
          `It comes to rest against a vat of blue. Ling opens her eyes, and says, “Satisfactory,” and has to be helped down.\n\nAcross the lane there’s a gentleman whom nobody knows, in very good boots, with a lens on a ribbon. He is on one knee beside the wheel. He looks at the bent nail for a long time through the lens, and writes something down, and goes away walking quickly.\n\n“What’s it called?” says Shui. “It’s got to be called something. It’s got a voice.”\n\n“Limpy!” says Bean.\n\n“We do not name it after an infirmity,” says Feng Zhi. She is patting the frame, just behind the seat, and hasn’t noticed.`,
        ],
        ask: `*Ten faces turn to you, and one of them belongs to a princess trying to look as if it didn’t matter.* “It’s only for the inventory, Sovereign. What would you call it?”`,
        answers: [
          {
            label: "“It’s got a bad hip. Lord Pu.”",
            tone: "neutral",
            reply: `*She turns crimson. Lord Pu is the gentleman she argues with aloud when the council has gone home. He is sixty. He has a bad hip and a disappointing son-in-law, and he does not exist.*\n\n“You are never to say where you got that,” *she says, very low.*\n\n“Lord Pu!” *Bean is yelling already.* “Mind out for Lord Pu!”\n\n*She looks at the barrow, down on its left side, complaining under its breath as the wheel settles.* “He has the hip exactly,” *says Feng Zhi.* “Oh, dear. He’ll be unbearable.”`,
          },
          {
            label: "“It hasn’t stopped complaining. Plaintiff.”",
            tone: "demon",
            reply: `“‘Plaintiff,’” *says Feng Zhi, trying it.* “Versus whom?”\n\n“Everyone, by the sound of it.”\n\n*She laughs so suddenly that Ling looks round.* “I know that voice! I’ve sat under that voice for eight years. It wants its wall back, and damages, and it wants them before noon.” *She lays her hand on the frame.* “Very well. Plaintiff may approach.” *She gives it a push. It approaches, at the top of its lungs, and hits the vat again.*`,
          },
          {
            label: "“It waddles and it screams. Duck.”",
            tone: "righteous",
            reply: `*There’s a pause while the committee considers. Bean does the waddle. Shui does the noise. It’s unanswerable.*\n\n“We had hoped,” *says Feng Zhi,* “for something with a little more consequence.”\n\n“Duck,” *says Shui firmly, and kisses it on the handle.*\n\n*Feng Zhi takes the ledger from Ling and writes the name in herself. She takes trouble over it. You look over her shoulder. She has given it the character for ‘duck’, and then, after a comma, a title.*`,
          },
        ],
      },
    },
    {
      title: "The Fashion",
      open: {
        place: { art: "cities/jade_harbor", name: "The Emerald Spire, above the harbour" },
        pages: [
          `“‘The maker,’” reads Feng Zhi, “‘has renounced symmetry.’ I did not renounce it, Sovereign! I couldn’t find it!”\n\nThe gentleman with the lens is Master Appraiser Qiu, and he has published. There’s a pamphlet. It is called ‘On a Vehicle of the Lower Ward’, and it has been through three printings since Monday. The limp is a meditation. The squeal is a protest against the smoothness of the age.\n\n“‘Before the nail,’” she reads, in a dreadful voice, “‘one can only be silent.’” She puts it down. “Well, I wasn’t silent. I bit through my sleeve.”`,
          `Within the week there are forty of them. Ladies of the Upper Terraces ride out in crooked barrows, pushed by unhappy footmen. A shop by the Pearl Bridge sells nails ready bent, nine for a tael. The guilds have petitioned about the noise. Every noon a can of soup is left at the shed, addressed to ‘The Hermit’. That’s Qiu too.\n\nAnd there is a letter, on paper like cream, from the Duke of Wenling, who collects. He understands that the original is in private hands. He offers forty thousand taels.\n\nShe has been at the window with it since breakfast. The seal goes tap, tap against her lip, and then it stops.\n\n“That is coal,” she says. “For every hearth in the Lower Ward. For nine winters. I’ve worked it out twice.”`,
          `“You don’t want to sell it.”\n\n“That isn’t a reason. That’s merely a fact about me.” She turns round. The ‘We’ has gone off somewhere without her. “I’ve sold everything I ever had that anybody wanted. I sold my hair once, for a lawyer. And every time, somebody ate. I was proud of that. I still think it’s right.”\n\nDown in the street a barrow goes by, brand new and expensively lame. It squeaks like a mouse. She listens until it has gone.\n\n“Ours is louder,” she says, and looks furious with herself.`,
        ],
        ask: `“On the first of the month I shall be on my stool, with all of them round me. How do I sit there, Sovereign, having kept a barrow instead of nine winters?”`,
        answers: [
          {
            label: "“Ask them. It’s their coal.”",
            tone: "righteous",
            reply: `*She does. She puts it to Old Gan’s stall as a motion, in a grey cloak, on behalf of a friend. There’s a silence. Bean’s grandmother wants to know whether this friend has gone soft in the head.*\n\n“We’ve had coal,” *she says.* “We had coal last winter. We’ve never had anything that people came to look at.”\n\n*It is carried by thirty-one to one. The one is Gan, who votes against everything.* “They were quite rude to me,” *Feng Zhi tells you, going home, with shining eyes.*`,
          },
          {
            label: "“Tax the other forty.”",
            tone: "demon",
            reply: `*The seal stops in mid-air.*\n\n“A licence,” *says Feng Zhi.* “For any barrow not used to carry anything.”\n\n“Annually.”\n\n“By the squeak.” *She has the pen. She has already missed the paper with it once.* “With a surcharge for ready-bent nails, as an import from the realm of bad taste. Forty barrows. It’ll be a hundred and forty by the next pamphlet. I shall write to Qiu and ask him to bring out a fourth edition.” *She looks up at you.* “Oh, you are a wicked man. That’s the coal.”`,
          },
          {
            label: "“Would you have sold it a month ago?”",
            tone: "neutral",
            reply: `“Before he’d finished the sentence.”\n\n“What’s changed?”\n\n*She thinks about it honestly. It involves her thumb.*\n\n“I don’t know what I’d put on the receipt,” *she says.* “‘Received, forty thousand taels, for...’ For what? He’d have the wood.” *She turns the Duke’s letter over, and begins to do sums on the back of it.* “I’ll find him his coal some other way. Give me until supper. I’m not a carpenter, Sovereign, but I *can* do that.”`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "bloodvine", effort: 2, use: "A red that never runs" },
        { kind: "resource", key: "saltpetre", effort: 1, use: "To make the colour bite" },
        { kind: "dish", key: "peach_dumplings", qty: 2, use: "Wages for nine small dyers" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "fengzhi_u3a",
          line: `It wants a cover over the seats. An awning. The dyers have offered me the end of a vat. *She holds a rag of cloth up to the light, and then up to the sky behind it.* It rained, you see. On the left side.`,
          replies: [
            { say: "When did it rain?", back: `Oh... in general, Sovereign. It is a thing that rain does. *She folds the rag up very small.* One would want the left side to come down lower than the right. Put that in the book, please. The wind was from the river.` },
            { say: "What colour do you want?", back: `All three. Madder, indigo and saffron. Mother Shao says that it will look like an accident in a tailor’s. I said good, then nobody will mistake it for his. You’d see it coming from the far end of the quay. You could wave.` },
          ],
        },
        {
          id: "fengzhi_u3b",
          line: `Master Qiu came to see me. He’d no idea that I was the maker, and I did not tell him. He touches things with his little finger, as though they might be asleep. He told me about the nail for an hour. I’ve never been so well thought of in my life, and I had to say, ‘Fancy.’`,
          replies: [
            { say: "Is he a fool?", back: `No. That’s what is so awkward. He could tell that the frame had been cut by two people who were enjoying themselves. He said that it was in the saw marks. *She won’t quite meet your eye.* I told him it sounded most unlikely.` },
            { say: "You should have told him.", back: `He’d have been so disappointed. He thinks that it’s an old man, living alone, who has given up on the world. *She measures out the salt for the dye, and thinks, and adds a bit.* He sends the old man soup, Sovereign. It comes here. It’s quite good.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Three Colours of Dye",
        start: `Madder first, and indigo last, and if anybody drops anything in the saffron I’m to scream. Read me what comes next, Sovereign. My hands are already yellow.`,
        mid: [
          `Stir. They all say stir. One of them’s only six.`,
          `It has gone brown. Bean says that it’s meant to go brown.`,
          `Not that ladle! That’s the blue ladle!`,
          `I’ve had this sleeve since the capital. Never mind. In it goes.`,
        ],
        splendid: `*It comes out of the vat like a flag for some much more cheerful country.* Look at that red! Two streets of dyers have come out to see it, and not one of them has said, ‘for a beginner’.`,
        fair: `The red has crept into the yellow a little, along here. I rather like it. It looks as though they’d been talking.`,
        poor: `We appear to have invented a colour. The dyers are standing round it with their hats off. *She wrings out a corner.* Nobody will steal it, at any rate.`,
      },
      close: {
        place: { art: "realmplaces/jade_merchant_city_lower_ward", name: "The shed, early" },
        pages: [
          `She’s in the doorway of the shed with the awning over her arm when you come. She has been there for a while. There’s dew on her cloak.\n\n“Somebody’s been in,” she says.\n\nThe lock isn’t broken. Nothing’s gone. {nick} stands in the middle of the floor where it was left last night, with its handles on the trestle. The sun comes in on it. It has never looked so well.\n\n“Push it,” says Feng Zhi.\n\nLing puts one finger to a handle. It rolls the length of the shed, perfectly straight, without a sound, and stops against the far wall as softly as a cat.`,
          `“They’ve mended it,” says Feng Zhi.\n\nIt’s beautifully done. You go over it together on your knees. The willow’s right, and the iron’s right, and there’s a peg on the left handle, and a bent nail in the crosspiece, bent very gracefully indeed. It does not limp. It has never heard of limping. It’s a copy, by somebody a hundred times too good.\n\nThe children have come for the morning outing. Shui takes hold of the handles, and pushes, and waits. She pushes again. Then she lets go as if it had bitten her, and says in a small voice, “It’s dead.”`,
          {
            by: "3o",
            say: [
              `“He offered forty thousand,” says Ling, “and he was told no. By thirty-one to one.”\n\n“It’ll be on a barge by now,” says Bean’s grandmother, who has come out in her slippers with a poker. Half the lane is behind her. They voted on that barrow. There’s a mutter going round, and the word in it is ‘ours’.\n\nFeng Zhi hears it. She looks round at them, all those people up before breakfast with pokers, on account of a barrow that can’t go straight.`,
              `“He paid his licence,” says Ling, looking it up. “For one barrow. Yesterday evening, in advance.” She turns the page round so that they can see. “He has declared it as ‘crooked, original’.”\n\n“He paid the *tax* on it?” says Feng Zhi.\n\n“To the copper, Highness.”\n\nFeng Zhi breathes in through her nose. You have seen harbours closed over less. Behind her there’s half a lane of people in their slippers, holding pokers.`,
              `“He didn’t take no for an answer, then,” says Bean’s grandmother. She has come out in her slippers with a poker, and half the lane’s behind her.\n\n“I sent him such a civil letter,” says Feng Zhi. “I told him that I didn’t know what he’d be buying.” She’s holding the awning against her chest with both arms. “Well, he hasn’t got it, has he? He’s got the wood. Oh, but Sovereign, I want the *wood*.”`,
            ],
          },
        ],
        ask: `*She lays her palm on the perfect barrow, almost with pity.* “And what am I to do with this? It’s worth ten of mine. There’s nobody at home in it.”`,
        answers: [
          {
            label: "“Give it to somebody with eggs to carry.”",
            tone: "righteous",
            reply: `*Widow Ma has eggs to carry. She has carried them on her back up from the ferry for twenty years. She pushes the perfect barrow twice round the pump, and it goes like a thought, and she puts her apron over her face.*\n\n“Oh,” *says Feng Zhi, watching.* “It’s a very good barrow, isn’t it? I was being rude about it.” *She ties the awning up in a bundle, and tucks it beneath her arm.* “Now. Find me mine.”`,
          },
          {
            label: "“Push it round town till somebody blushes.”",
            tone: "demon",
            reply: `*It takes until noon. Ling pushes, the Princess walks behind, and you look at faces. Outside a restorer’s shop on Tallow Street there’s a young man up a ladder. He sees the barrow. He sees who’s behind it. He goes slowly the colour of a boiled crab, and says to nobody:*\n\n“I *said* the limp was wrong.”\n\n*His name is Cao. He made it in nine nights from memory, for a gentleman in a hood, and he has been sick about it since.*`,
          },
          {
            label: "“Sit on it with me and think.”",
            tone: "neutral",
            reply: `*You take a seat each. It balances you without a murmur. She swings her feet.*\n\n“It’s so comfortable,” *she says, with loathing.* “I keep waiting for it to have an opinion.”\n\n*You sit there. The ward goes to and fro, asking questions of everybody. It’s Bean who comes pelting back at last, with one shoe.* “There’s a barge! In the fog! It’s got something in it that’s *yelling*!”`,
          },
        ],
      },
    },
    {
      title: "Value, in Figures",
      open: {
        place: { art: "realmplaces/jade_merchant_city_harbour_courts", name: "The Harbour Courts, before noon" },
        pages: [
          `They found it by ear. The Duke’s barge was creeping out in the fog, and somebody on board tried whether the wheel would turn. Half the Lower Ward stood up in its bath and said, “That’s {nick}.”\n\nSo now it’s Exhibit One, at the Harbour Courts, on a velvet cloth, and there are two claims to it. The Duke’s has a certificate, signed Qiu. ‘The Wenling Barrow. Lower Ward School. By an unknown master.’\n\n“An unknown master!” says Feng Zhi, reading it over the clerk’s arm. She is torn. You can see it. She’s never had a notice like that before.`,
          `An old man is sweeping the steps. When she comes by he stands to one side with his head bent, holding the broom upright, and she goes past him as one goes past a pillar.\n\n“Who’s that?”\n\n“Nobody. He was a physician.” It is the voice she uses for closing a harbour. Then she’s at the counter, and has gone soft again with alarm. “Sovereign, I have never been on this side of it. It’s so high. Is it always so high?”\n\nClerk Wu slides the form across to her. He’s sweating. It’s her own form. She drafted it at nineteen.`,
          `“Clause four, Highness,” Clerk Wu whispers. “‘Value of the goods, in figures.’ We’re not allowed to take it blank.”\n\n“Who says so?”\n\n“You did.”\n\n“...It was so that nobody could go to law about a heap of nothing,” Feng Zhi tells you. “It’s a good clause.” She looks at the box. She holds the pen above it, and nothing comes down.\n\nAnd there’s worse. The Duke’s advocate has stood up. He says, with great respect, that this nail was struck by a genius, and that Her Highness is well known to be competent. If she can’t show otherwise before the noon bell, then the case goes by default. That’s her rule too.`,
        ],
        ask: `*She draws you behind a pillar.* “I’ve half an hour in which to prove before the whole city that I’m no good at something. Nobody’s ever *asked* me to. How is it done?”`,
        answers: [
          {
            label: "“I’ll swear to your carpentry on oath.”",
            tone: "demon",
            reply: `*They swear you in. You are asked whether you have seen the Princess use a hammer. You say that you have. You’re asked to describe it, and you do, and you don’t leave out the bucket, or the lamp, or what she said to the plank.*\n\n*The gallery is crying with laughter. She sits bolt upright through it all, scarlet to the ears.*\n\n“He’s partial,” *says the advocate, wiping his eyes.* “Let her show us.”\n\n*And Feng Zhi stands up, and holds out her hand for a hammer.*`,
          },
          {
            label: "“Show them the thumb.”",
            tone: "righteous",
            reply: `*She goes up to the bench and holds it out. The nail has come off and is growing back in ridges. Judge Peng, who has a cold, bends over it. He takes hold of the hand, and turns it to the light, and he forgets for a moment whose it is.*\n\n“You poor girl,” *he says.*\n\n“It’s suggestive,” *says the advocate.* “It isn’t proof.”\n\n“No,” *says Feng Zhi. She has taken off her outer robe and she’s rolling her sleeves.* “Bring me a plank.”`,
          },
          {
            label: "“Do it again, in front of them.”",
            tone: "neutral",
            reply: `“On purpose?”\n\n“No. Try to get it right.”\n\n*She stares at you. Then she begins to smile, and it goes on spreading until she has to put her sleeve up.*\n\n“Oh, that’s horrible,” *she says.* “That can’t fail.” *She walks out from behind the pillar with her chin up three fingers, and addresses the bench.* “We ask leave of the court to put up a shelf.”`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "vulture_quill", effort: 2, use: "For a very solemn deposition" },
        { kind: "resource", key: "cold_iron", effort: 1, use: "Sixteen nails, all alike" },
        { kind: "dish", key: "ashpepper_jerky", qty: 3, use: "The public gallery gets hungry" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "fengzhi_u4a",
          line: `I had to stand in the queue. The other queue, Sovereign, with the numbers. I was behind a man with a goose. He asked what I’d come about, and I said that somebody had taken my barrow, and he said, ‘Oh, love.’ I nearly didn’t get through it.`,
          replies: [
            { say: "What was he there about?", back: `The goose. It’s the goose that is suing. *She has kept her paper number, and it’s going soft in her fingers.* He told me not to be frightened, because it’s a fair court. He said that it’s run by a hard woman, but you’ll get your turn.` },
            { say: "You’ve never queued before?", back: `I designed the queue. I’ve got a drawing of it. There ought to be a bench on the left-hand side. I sat in that spire for eight years, thinking how well it moved, and there are old women down there leaning on the wall.` },
          ],
        },
        {
          id: "fengzhi_u4b",
          line: `The young man who made the copy came to see me. Cao. He can carve you a dead emperor’s vase out of a turnip. He says that he tried for my nail twenty times, and it always came out well. He’d been crying. He wants to know what I was thinking of when I hit it.`,
          replies: [
            { say: "What were you thinking of?", back: `You were standing in my light. I remember thinking that I ought to ask you to move. *She sets a nail upright on the bench, and it falls over.* And that I wasn’t going to. I left that part out. I told him it was largely wrist.` },
            { say: "Are you pressing charges?", back: `I’ve sent him to Mother Shao. She looked at his hands, and at that lovely dead barrow, and she said, ‘You’ll sweep.’ *You can hear how pleased she is.* He sweeps like a man writing a letter. She has made him start again twice.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Exhibit Two",
        start: `Same willow, same hammer, same fool. You pass me the pieces, Sovereign, and I’ll put them together as well as I possibly can. That ought to finish it.`,
        mid: [
          `Steady. Judge Peng, would you mind not breathing on it?`,
          `I’m being careful! Look how careful I’m being!`,
          `That’s straight. Oh no. That’s nearly straight.`,
          `The gallery will kindly stop calling out advice.`,
        ],
        splendid: `It’s standing up? All of it? Sovereign, you’ve ruined me. *She takes the hammer to the last nail herself, in despair, with the whole court leaning forward.*`,
        fair: `It leans. The first one leaned. I’d know that lean anywhere. *She spits on her palms, to a gasp from the advocates.* And now the nail.`,
        poor: `Half of it’s on the floor. The advocate has gone rather quiet. *She picks up the hammer, serenely.* I should like the court to note that I haven’t started yet.`,
      },
      close: {
        pages: [
          `She sets the nail. She holds it between finger and thumb, and lifts the hammer in both hands. There’s not a sound in the Harbour Courts except for Judge Peng’s nose.\n\nIt goes in sideways. It has second thoughts. It doubles back, and lies down.\n\nNobody speaks. Then Master Appraiser Qiu gets up from the Duke’s bench, with his lens, and goes to look at the one nail, and then the other. He’s there for some time.\n\n“It was *you*,” he says to Feng Zhi. He looks like a man who has met the author. “Madam, I sent you soup.”`,
          {
            by: "1c",
            say: [
              `“It’s the same hand,” Qiu tells the bench. “The same fall, and the same hesitation. She left it as it was, you see. Anybody else would have had it out.” He puts the lens away in his waistcoat, and withdraws his certificate, and tears it carefully across.\n\nThe Duke of Wenling says that this is all very well.\n\nHe looks up at the great water clock over the bench, and smiles. It stands at noon. Everybody looks at it. It is past noon. It’s quite a good deal past noon.`,
              `“There are two holes in the old one,” Qiu tells the bench. “She pulled it out, and tried again, and did *worse*.” His voice shakes a little. “You can’t forge that. Nobody would think of it.” He takes his certificate, and tears it carefully across.\n\nThe Duke of Wenling says that this is all very well.\n\nHe looks up at the great water clock over the bench, and smiles. It stands at noon. Everybody looks at it. It is past noon. It’s quite a good deal past noon.`,
              `“That’s hers,” Qiu tells the bench. “And this one beside it, leaning the other way, is by somebody who can use a hammer perfectly well, and was keeping her company.” He looks at you over the lens until you find something of interest on the ceiling. He tears his certificate carefully across.\n\nThe Duke of Wenling says that this is all very well.\n\nHe looks up at the great water clock over the bench, and smiles. It stands at noon. Everybody looks at it. It is past noon. It’s quite a good deal past noon.`,
            ],
          },
          `The bell hasn’t rung.\n\nUp in the belfry you can see the bellman, with one foot against the wall, hauling with all his might on a rope that doesn’t move.\n\n“It sticks,” says Clerk Wu, to the ledger in front of him. “In the damp, Highness. It’s stuck now and then for years.”\n\nIt has stuck four hundred and twelve times. She’s read every verdict. It sticks for widows, and it sticks for orphans, when they’re in the middle of a sentence. She stands there with the hammer hanging from her hand.\n\n“I have a father living,” she says under her breath. “Strictly speaking.”\n\n“They’ll have talked it over,” you say.\n\nJudge Peng blows his nose, and finds for the Princess. Then the bell goes, and everybody jumps.`,
        ],
        ask: `*It’s hers. There is only the form, and Clerk Wu, who still can’t take it with an empty box.* “Value of the goods, in figures,” *she says.* “Sovereign, quickly. He’s waited so nicely.”`,
        answers: [
          {
            label: "“None whatever. Put a nought.”",
            tone: "righteous",
            reply: `*She draws it slowly, one big round one, and she’s careful to make the ends meet.*\n\n“That’s the best circle I’ve ever done,” *she says.* “Mother Shao will want to see it.”\n\n*The clerk copies it out onto an exhibit tag, and that is the tag on the barrow when you wheel it down the ramp and out into the noise of the harbour, screaming fit to wake the dead.* Value: 0. *On a bench at the back Zhao Linyu has her abacus in her lap. She hasn’t clicked it once.*`,
          },
          {
            label: "“Put ‘see thumb’.”",
            tone: "demon",
            reply: `“In *figures*,” *moans Clerk Wu.*\n\n*Feng Zhi looks at the clerk, and at the form. She licks the thumb, presses it down on the red ink pad, and rolls it neatly into the box.*\n\n“There. It’s a digit.”\n\n*It is stamped, filed and copied onto the tag, thumbprint and all. All the way down the ramp the barrow screams for joy. On a bench at the back Zhao Linyu has let go of her abacus and is lying face down along the seat, and her shoulders are shaking.*`,
          },
          {
            label: "“Seal the box and leave it empty.”",
            tone: "neutral",
            reply: `*The jade seal comes down so hard that the inkwell hops. It’s the great seal of the Metropolis, all nine dragons of it, and it is attesting an empty square.*\n\n“It is decreed blank,” *says Feng Zhi.*\n\n*Clerk Wu looks at it as at a sunrise.* “I can take that,” *he says.* “That’s in order.” *He ties the tag to the handle himself. On a bench at the back Zhao Linyu sits with her abacus in her lap. For once in her life she isn’t adding anything up.*`,
          },
        ],
      },
    },
    {
      title: "Nineteen Coppers",
      open: {
        place: { art: "cities/jade_harbor", name: "The harbour wall, by the ferry steps" },
        pages: [
          `She’s taken you to look at a bit of wall. It’s an ordinary bit, by the ferry steps, with a mooring ring in it. She has the ledger with her and doesn’t open it.\n\n“You’ve never asked me why I drew it before I had measured anything,” she says.\n\n“I noticed.”\n\n“I know that you noticed. You looked at the peg.” She sits down on the wall, and tucks her cloak in under her, as if there might not be room. “The barge put us off at the boundary stone. It had orders. That’s eleven li from here. My mother had been coughing since the capital. Ling had an abacus and I had a weiqi board in a laundry basket. We got a barrow from a bean farmer for a hairpin.”`,
          `“She sat on the left. We hung the bundle on the peg. It screamed the whole way, and she said that at least they’d know we were coming.” Her hands are describing it, the width of the seats, the drop. “She sat just here. I’d never sold a thing in the street. There was an old man on the quay with a sack over his head for the rain. I walked straight up to him, and he said six coppers, and I laughed in his face. I was magnificent. I did the joints, I did the iron. I told him it had carried *nobility*. I got him up to nineteen.”\n\nYou’ve heard about the nineteen coppers. Everybody has. They teach it to the junior clerks.`,
          `“I ran back and I showed her the money. She said, ‘Clever girl.’” Feng Zhi looks at the mooring ring. “And then we had to get to the lodging, and she had to walk.”\n\nThe water slaps at the steps.\n\n“It’s two li. It’s all uphill. I hadn’t costed that. I’ve never been up it since; one can go round by Tallow Street. She stopped three times. Once she stopped to admire a gatepost, and she went on admiring it for quite a while. I was so pleased about the money, Sovereign, that I told her to come along.”`,
        ],
        ask: `*She doesn’t look at you. She’s pushing at a crumb of mortar with the bad thumb.* “I tell that story at dinners. I always stop at ‘nineteen’.”`,
        answers: [
          {
            label: "Sit down on the wall, on her left.",
            tone: "righteous",
            reply: `*She feels you there, on that side, and she goes quite stiff. Then she lets her breath go.*\n\n*Neither of you says anything clever. A ferry comes in. The people get off it with their hens and their mattresses, and stand about blinking at the size of the place, and one of them, a girl with her arm round an old man, asks you whether there’s anywhere cheap.*\n\n*Feng Zhi tells her. She tells her which street, and what to pay. Then she gets down from the wall and takes the old man’s other arm.*`,
          },
          {
            label: "“You got them a roof with it.”",
            tone: "neutral",
            reply: `“For twelve nights. With soup.” *She nods. She’d given herself that much already; it’s in the book.* “I’ve never said it was the wrong price.”\n\n*A bit of mortar goes into the water.*\n\n“It’s only that she must have known,” *she says.* “When I came running. She’d have looked at my face, and at that hill. She could do sums as well as I could.” *She wipes her nose on the back of her glove, like a girl of nineteen.* “‘Clever girl.’ She said it straight off. She didn’t even stop to breathe.”`,
          },
          {
            label: "“Which gatepost?”",
            tone: "demon",
            reply: `*It surprises a sound out of her that’s nearly a laugh.*\n\n“A brown one. With a sort of pineapple on top. It’s an *awful* gatepost.” *She presses the back of her wrist to one eye and then the other.* “I’ve never been back to look. I told Ling that Tallow Street was for the exercise.”\n\n“Eight years?”\n\n“I’m extremely fit,” *says Feng Zhi, and then she does have to borrow your sleeve.*`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "nether_hide", effort: 2, use: "A strap that won’t give out" },
        { kind: "resource", key: "chaos_ore", effort: 2, use: "Ballast, one mother’s weight" },
        { kind: "dish", key: "ember_heart_roast", qty: 2, use: "Hill food, says Mother Shao" },
      ],
      beside: { skill: "hunting", minutes: 25 },
      asides: [
        {
          id: "fengzhi_u5a",
          line: `Ling told me today that she had blisters. From the eleven li. She’d never mentioned it. I asked her why not, and she said that it had been outside the scope of my question, eight years ago, when I’d said, ‘Are we all right?’`,
          replies: [
            { say: "What did you do?", back: `I sent down for a basin of hot water and told her to put her feet in it. She said they’d healed, Highness. I said that I dared say they had. *She’s looking hard at the strap she is stitching.* She put them in, in the end. We didn’t talk.` },
            { say: "Were you all right?", back: `No. We’d one coat between the three of us, and I was reciting the tariff on salt fish so that nobody would hear my teeth. *She bites the thread off.* And Ling said, ‘Quite all right, Highness.’ It’s the only false entry she ever made.` },
          ],
        },
        {
          id: "fengzhi_u5b",
          line: `Mother Shao says that I push with my temper. She says that the hill doesn’t care. You’re supposed to breathe when the wheel breathes, and look at your feet, and think about supper. I’ve never been able to think about supper to order. I kept thinking about the drains.`,
          replies: [
            { say: "I’ll walk in front and talk nonsense.", back: `Would you? *She settles the strap across her shoulders.* Nothing about the drains. Tell me about something with no bearing on anything. You’ve a gift for it, Sovereign. I say it with the deepest respect.` },
            { say: "Why the hill? It’s flat here.", back: `Because the lodging was at the top. *She says it to the handles.* And because of the spring tide. It’s in nine days, and it comes up through the floors, and there are old people. Both of those are true. I put the second one in the book.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Learning the Hill",
        start: `As far as the pump, today, and no further. You count for me, Sovereign, in and out, and I’ll push on the ‘out’. If I start to give orders, take no notice.`,
        mid: [
          `In... and out. It’s heavier than the city.`,
          `Don’t talk to me. No, do. Do talk to me.`,
          `I’m thinking about supper! It’s working!`,
          `Who put this hill here? I never signed for it.`,
        ],
        splendid: `*She goes straight by the pump and doesn’t see it, with her eyes on her feet and her lips moving.* Was that it? Was it back there? I was up to the dumplings, Sovereign. I could have gone on for ever.`,
        fair: `The pump. *She hangs on to it with both arms.* I stopped once. I admired a drainpipe. It’s a remarkably good drainpipe, now that one looks at it.`,
        poor: `We’ve gone backwards. *She’s sitting in the road with her heels braced and the whole weight in her lap.* We’re three doors below where we began. Ling! Is that a record?`,
      },
      close: {
        place: { art: "realmplaces/jade_merchant_city_lower_ward", name: "Old Gan’s stall, before the tide" },
        pages: [
          `Every year before the spring tide the ward goes upstairs. Bedding, hens, grandmothers. Old Gan’s stall has never been moved. He lets the water come and stands in it. But he’s had a chest since the New Year, and Shui has organised everybody.\n\n“Leave it be,” says Gan. “It’s sound.” He coughs. “It’s been there eight years.”\n\nYou take one end of the counter and Bean’s uncles take the other. The boards underneath are black with old broth. You lift.\n\nThere’s a wheel under it. It’s boxed in behind the shelves, holding the whole thing up. There are eighteen spokes, and a long handle on the left side with a peg in it.`,
          `Nobody else sees anything odd. It’s a wheel. The uncles want to know where to put the counter down.\n\nFeng Zhi has got hold of the peg.\n\n“That’s eight coppers’ worth, that barrow,” she says presently. You wouldn’t know the voice. “I’ve learned to look at them now. The axle’s cracked through. It’s bad willow. It’s eight. If it was raining it’d be six.”\n\n“It *was* raining,” says Gan. He’s sat down on the stool, the one that no one else is allowed. “I’d only the eleven on me. I’d to go next door for the rest.”\n\n“You gave me nineteen!” And then, “It was *you*. You never said.”\n\n“You never looked at me,” says Gan. “You were looking at the coppers.”`,
          `“Why?”\n\nHe rubs his chest with the flat of his hand. He looks as though he’d hoped to get out of this one.\n\n“There was a lady on the wall,” he says. “Coughing. She’d a hand up to her face, watching you go at me, and I thought that she was crying, and then I saw she was laughing.” He gets his breath. “I’d no use for a barrow. I thought, well, I could put a board on it.”\n\n“You charge me double. You’ve charged me double for *eight years*.”\n\n“If I’d let you off, you’d have known. You’d have thanked me, and gone home, and never come back. Look at you. You’d sooner be robbed.”\n\nFeng Zhi opens her mouth. She hasn’t a figure for it. All down the lane, one after another, people find that they’ve something to do indoors.`,
        ],
        ask: `*She has not let go of the peg.* “It’s his,” *she says to you, not quite steadily.* “I sold it. It’s holding up his soup. What does one do with it, now that one knows?”`,
        answers: [
          {
            label: "“Leave it under the noodles.”",
            tone: "righteous",
            reply: `*She thinks. Then she takes her cloth, the good one, and gets down on her knees in the lane and washes it. She does the spokes, the rim, eight years of broth off the cracked axle. You hold the bucket.*\n\n*When it’s dry the uncles put the counter back on top. She tries it with her hand. It’s sound.*\n\n“It’s got a job,” *she says.* “I’m not going to be the one to turn it out.” *She puts down the money for her bowl. Gan counts it, and hands her back half. She pushes it across to him again so hard that it rolls off the other side.*`,
          },
          {
            label: "“Ask him for one spoke.”",
            tone: "neutral",
            reply: `“I’ll *buy* one spoke,” *she says, and Gan says,* “You won’t,” *and there’s a dangerous moment.*\n\n*He knocks it out himself, with the handle of the ladle. Mother Shao is sent for. She takes a pale spoke out of the new wheel and taps the old one home. It’s black with broth and as hard as horn, and it stands out like a tooth.*\n\n“It’ll outlast the rest of them,” *she says.* “It’s had a good long sit-down.”\n\n*The pale one goes under the counter. Feng Zhi carries it there herself.*`,
          },
          {
            label: "“Swap them. Put yours under the soup.”",
            tone: "demon",
            reply: `*Gan looks at the new wheel, at the lump in its rim and the proud place in the iron.*\n\n“That’s a shocking wheel,” *he says.*\n\n“It’s mine.”\n\n“Is it?” *He runs his thumb round it. He goes all the way.* “Well, it’s not got to go anywhere.”\n\n*By lamplight Mother Shao pegs the cracked axle, and hangs the old wheel in the new frame. Feng Zhi gives it one push along the lane. It has a different voice. It’s lower, and there’s a catch in it. Ling, up on a balcony with her arms full of quilts, puts them down.*`,
          },
        ],
      },
    },
    {
      title: "Spring Tide",
      open: {
        place: { art: "realmplaces/jade_merchant_city_lower_ward", name: "The Lower Ward, at high water" },
        pages: [
          `The water comes up through the floors at dusk, brown and quite polite, and by full dark the ward is living on its roofs. It’s a sort of holiday. There are stoves among the chimney-pots. Somebody’s fiddle has got wet and sounds better for it. Children who ought to be asleep are fishing off the Indigo Steps with their feet in the lane.\n\nOn the roof above the noodle stall there’s no lamp.\n\nYou and Feng Zhi go up the outside stair together. Gan’s lying on a heap of quilts with his good hat on. You can hear him breathing from the door. It’s a sound like a saw going through wet wood, and she stops with her hand on the frame.\n\n“I know that noise,” she says. “We wrote to the palace for a physician, the winter that we came. He sent a note.”`,
          `He knows you both. He wants to talk about the pot. It’s on a brazier at the end of the bed, an iron thing the size of a drum, and it’s been on the simmer since the year of the great frost, thirty-eight winters, and never once let out.\n\n“You could carry him up,” she says to you. “In your arms. You could fly.”\n\n“He could not,” says Gan. “I’ve seen them come down.” The saw goes to and fro. “I’m a noodle man. I’m not a parcel. I never was carried in my life, and I’ll not go anywhere without that pot.”\n\nShe has sent for the chair of state, with eight bearers. It’s wedged in Indigo Steps by the elbows. You can hear Ling being civil to it.`,
          `So it’s {nick}. You can see it from the window, tied to the foot of the stair with the water round its knees. It’s the only thing on wheels in the whole of the city that was made too narrow to be any use, and it fits the lane like a foot in a shoe.\n\nFeng Zhi has the strap over her shoulder already. She’s looking down at the two seats, doing the sum; you can see her lips move. Gan goes on the left, with the pot. Something has to go on the right that weighs exactly the same, or the whole lot will be in the canal.\n\nShe looks round at the sacks in the corner. Then she looks at you.`,
        ],
        ask: `“You could pick up this whole ward, and I’m asking you to sit down and weigh,” *she says.* “You mustn’t help. If you help, it’ll tip. Can you do that, Sovereign?”`,
        answers: [
          {
            label: "Sit down and weigh.",
            tone: "righteous",
            reply: `*You go down and sit in it, to try. She puts Bean and his two sisters on the other side. You put your hands on your knees. It’s remarkable how many times, in the first minute, you very nearly do something.*\n\n“Stop it,” *says Feng Zhi from behind you.*\n\n“I didn’t do anything.”\n\n“You were about to. I felt it in the handles.” *She lifts. The barrow comes up off its legs, level as a table, with three wet children on one side of the wheel and you on the other.* “There,” *she says, to herself.* “There. I knew what you came to.”`,
          },
          {
            label: "“So what do I weigh?”",
            tone: "demon",
            reply: `“One noodle man, and a stockpot three-quarters full,” *says Feng Zhi.* “I’ve been looking at you for a long while. One gets an eye.”\n\n*Gan starts to laugh, and it turns into the other thing, and you both hold still until it’s done.*\n\n“She’s a cheek,” *he says, when he’s able.* “Three-quarters! It wants topping up.” *And he won’t be got down the stairs until it has been.* “You’re heavier than that, lad,” *he tells you kindly.* “She’s flattering you.”`,
          },
          {
            label: "“I’ll sit. You breathe out on the push.”",
            tone: "neutral",
            reply: `“In, and out,” *she says.* “Think about supper.”\n\n“And if you start giving orders...”\n\n“You’re to take no notice.” *She’s laughing, very slightly, with her eyes too bright. She gives the strap a tug. Then she bends down and does up the top button of Gan’s coat for him, as if she’d done it every winter of her life.*\n\n“You’ll want paying,” *says Gan.*\n\n“Double,” *says Feng Zhi.*`,
          },
        ],
      },
      needs: [
        { kind: "resource", key: "kui_hide", effort: 2, use: "Keeps the wet off an old man" },
        { kind: "resource", key: "ghost_lantern", effort: 2, use: "Light, all down the flooded lane" },
        { kind: "dish", key: "lantern_congee", qty: 3, use: "Supper for forty roofs" },
      ],
      beside: { skill: "cooking", minutes: 25 },
      asides: [
        {
          id: "fengzhi_u6a",
          line: `Shui’s put a rope on the front. It’s the custom, Mother Shao says. When a barrow has a bad hill to go up, anybody who’s passing takes hold and pulls, as far as they’re going, and lets go. You don’t ask who they are. I had never heard of it. I’d have been charging for the rope.`,
          replies: [
            { say: "Who’s on it so far?", back: `Bean. Both his uncles. A man who came about the chair. *She counts along it, and her voice does something odd.* That’s Clerk Wu, in his nightshirt. And I don’t know who that is at all. She’s only got a fish.` },
            { say: "Did nobody pull for you, that day?", back: `I never thought of it, until this minute. Somebody did. There was a man with a load of baskets who took hold as far as the bridge. I thought that he was after our bundle, and I gave him such a look. He touched his hat to my mother.` },
          ],
        },
        {
          id: "fengzhi_u6b",
          line: `I’ve sent to the Upper Terraces for Doctor Fei, and he’s on the wrong side of the water. Until morning, they say. *She’s wringing out a cloth that has been dry for some time.* There is somebody nearer. He’s at the Courts. He’ll be there now, he always does the steps at night.`,
          replies: [
            { say: "The man with the broom?", back: `He’s the one who wrote the note. He’d been told which consorts mattered. It was very well expressed. *She folds the cloth in half, and again.* I got him a place where I could walk past him every day. I’ve been so pleased with that, Sovereign.` },
            { say: "Then that’s where we’ll go.", back: `Yes. *She doesn’t ask how you know which man she means.* It’s two li. I’ve never said one word to him, you know, in all these years. I thought that that was the clever part.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Thirty-Eight Winters’ Broth",
        start: `He won’t stir until it’s been topped up, and he’s going to tell us how from the bed. Quickly, Sovereign, and just as he says it. Don’t improve it. He’ll know.`,
        mid: [
          `He says bones, then ginger. He says, ‘Not like that.’`,
          `Skim it! That’s the point of the flat spoon.`,
          `He’s stopped shouting. Gan? ...No, he’s only smelling it.`,
          `Don’t let it go off the simmer. Thirty-eight years, Sovereign.`,
        ],
        splendid: `*The old man puts out a finger, and tastes, and shuts his eyes.* He says it’ll do. He’s never told *me* that it’d do. Get the lid on, and let’s have him down those stairs.`,
        fair: `He says that it’s got a bit of a foreign accent, but it’s still the same soup. The lid, quickly. Mind how you go on the stairs.`,
        poor: `He says he’s been wanting to die for a minute or two, and now he can’t, because somebody’s got to put that right. *She slaps the lid on.* Well done. Bring him before he cheers up.`,
      },
      close: {
        place: { art: "realmplaces/jade_merchant_city_harbour_courts", name: "The Harbour Courts, late" },
        pages: [
          {
            by: "5c",
            say: [
              `She doesn’t go round by Tallow Street. The water’s to her thighs, and then her knees, and then it’s a wet road going up in the dark, with a rope out in front and more hands on it at every corner. {nick} screams the whole way. Doors open. Behind you the stall is standing in four feet of flood, on an old wheel, and it hasn’t moved an inch.\n\nHalfway there’s a gatepost with a pineapple on it. You hear her breath catch, and then you hear her push.`,
              `She doesn’t go round by Tallow Street. The water’s to her thighs, and then her knees, and then it’s a wet road going up in the dark, with a rope out in front and more hands on it at every corner. {nick} screams the whole way. The wheel goes round beside your ear, pale, pale, pale, and then one black one. That spoke came eleven li once with a sick woman, and stopped at the bottom of this hill.\n\nHalfway there’s a gatepost with a pineapple on it. You hear her breath catch, and then you hear her push.`,
              `She doesn’t go round by Tallow Street. The water’s to her thighs, and then her knees, and then it’s a wet road going up in the dark, with a rope out in front and more hands on it at every corner. {nick} has its old voice, the low one with the catch in it. That wheel came eleven li once with a sick woman, and stopped at the bottom of this hill. It’s going up now.\n\nHalfway there’s a gatepost with a pineapple on it. You hear her breath catch, and then you hear her push.`,
            ],
          },
          `There’s a lamp on the steps of the Harbour Courts, and an old man sweeping by it. He hears the barrow. He stands to one side with his head bent.\n\nFeng Zhi sets down the legs. She has no breath left, and mud to the waist, and one shoe. She stands in front of him.\n\n“Can you?” she says.\n\nIt’s the first thing that she’s ever said to him. The old man lifts his head. He listens to the saw, going to and fro in the left-hand seat, and you see him begin to shake.\n\n“I could have then, Highness,” he says. He has put down the broom. “On his side. The left. Get his collar undone. I want steam, I want a great deal of steam, is there anything hot?”\n\n“There’s a pot,” says Feng Zhi.`,
          `They put him in the witnesses’ room, on the benches, under a tent of robes, with the lid off the pot. By the second watch the saw has gone, and it’s only an old man snoring, and the whole of the Harbour Courts smells of ginger. Clerk Wu has gone to sleep on the evidence.\n\nThe sweeper sits by him all night with two fingers on his wrist. At first light he gets up, and pulls down his sleeves, and looks about for his broom. He finds it. Then he stands there at the door, holding it, and waits to be told.`,
        ],
        ask: `*Feng Zhi’s on the floor beside you with her back to the wall. She hasn’t taken her eyes off him.* “I’d planned it for so long, what I would do with him,” *she says.* “Now I can’t remember. What do I do?”`,
        answers: [
          {
            label: "“There’s a wet ward full of coughs.”",
            tone: "righteous",
            reply: `*She gets up. She takes the broom out of his hands, and leans it in the corner.*\n\n“There are forty roofs,” *she tells him.* “They’ve been wet for two days. You’ll be shown where.” *He bows. He’s nearly at the ramp when she says,* “Physician.” *He turns round.* “You’re to go to the ones who don’t matter first.”\n\n*He goes to the ones who don’t matter. A month later he is still going. He does the steps too, though nobody has asked him to, very early, before his rounds.*`,
          },
          {
            label: "“Ask him what he’d have given her.”",
            tone: "neutral",
            reply: `*She asks. It’s hardly loud enough to hear. He tells her at once, as though he’d had it ready for eight years: loquat, and steam, and somebody to sit her up at night.*\n\n“It wouldn’t have been another ten years,” *he says.* “It might have been the spring.”\n\n*She nods. She goes on nodding.* “She’d have liked the spring here,” *she says.* “I sat her up. I did do that.” *And then,* “Go home and go to bed, Tan. There are people for you to see tomorrow.” *It’s the first time she’s used his name.*`,
          },
          {
            label: "“Pay the man for his night.”",
            tone: "demon",
            reply: `“*Pay* him.”\n\n“What does a night’s doctoring come to?”\n\n*She stares at you. Then slowly she reaches for her purse, and gets up, and walks across to him. You’ve never seen her count money without looking at it.*\n\n“Nineteen,” *she says, and puts it in his palm.* “It’s the going rate for an old man on a wet night.” *He can’t close his hand on it.* “You’ll want a room with a door on the street,” *says Feng Zhi.* “They won’t come all the way up here. Ling will see to it.”`,
          },
        ],
      },
    },
  ],
  evening: {
    title: "Two Li",
    place: { art: "cities/jade_harbor", name: "The road up from the quay, at sundown" },
    pages: [
      {
        by: "5o",
        say: [
          `It’s the first of the month. The lanes have been scrubbed, and Gan’s back behind his counter, charging. When the bowls are empty she doesn’t go home. She takes you down to the bit of wall by the ferry steps, and {nick} is there already, with the three-coloured awning up and a tag fluttering on the handle.\n\nShe sits, and leaves room on her left. You know where to go. There’s a lodging-house keeper who says that a girl and an old man came to her on Princess’s orders, a while ago, and that he’s mending. You watch the last ferry in.\n\n“I should like to walk up,” says Feng Zhi. “Slowly. I should like to stop.”`,
          `It’s the first of the month. The lanes have been scrubbed, and Gan’s back behind his counter, charging. When the bowls are empty she doesn’t go home. She takes you down to the bit of wall by the ferry steps, and {nick} is there already, with the three-coloured awning up and a tag fluttering on the handle.\n\n“I told it at dinner on Tuesday,” she says. “To the Salt Guild. I didn’t stop at ‘nineteen’. I went on to the end.”\n\n“What did they say?”\n\n“Nothing. Then old Master Yu told us about his mother. We never got to the salt.” She takes hold of the handles. “I should like to walk up, Sovereign. Slowly. I should like to stop.”`,
          `It’s the first of the month. The lanes have been scrubbed, and Gan’s back behind his counter, charging. When the bowls are empty she doesn’t go home. She takes you down to the bit of wall by the ferry steps, and {nick} is there already, with the three-coloured awning up and a tag fluttering on the handle.\n\n“You’ve only seen the gatepost in the dark,” she says. “It’s so much worse by day. I’ve had an offer to replace it. I’ve had it *listed*.” She ducks beneath the strap. “I should like to walk up, {name}. Slowly. I should like to stop and admire things.”`,
        ],
      },
      {
        by: "4c",
        say: [
          `You go up by the old road. The barrow’s empty and it screams like a wedding. She pushes for the first li, with her sleeves tied back, and people lean out over their flowerpots to say good evening to the Grey Aunt. *Value: 0*, says the tag, turning in the wind.\n\nThey stopped here, she tells you, by a pump, and her mother asked the pump’s opinion of the weather. She stopped again on the bridge. The third was the gatepost.\n\nIt’s everything you’ve been told. Feng Zhi puts down the legs. She looks at the pineapple, and then at the seat on the left.\n\n“I’ve never sat in it,” she says.`,
          `You go up by the old road. The barrow’s empty and it screams like a wedding. She pushes for the first li, with her sleeves tied back, and people lean out over their flowerpots to say good evening to the Grey Aunt. The thumbprint on the tag has faded to a nice brick pink.\n\nThey stopped here, she tells you, by a pump, and her mother asked the pump’s opinion of the weather. She stopped again on the bridge. The third was the gatepost.\n\nIt’s everything you’ve been told. Feng Zhi puts down the legs. She looks at the pineapple, and then at the seat on the left.\n\n“I’ve never sat in it,” she says.`,
          `You go up by the old road. The barrow’s empty and it screams like a wedding. She pushes for the first li, with her sleeves tied back, and people lean out over their flowerpots to say good evening to the Grey Aunt. Nine dragons go flapping along on the tag, guarding their empty square.\n\nThey stopped here, she tells you, by a pump, and her mother asked the pump’s opinion of the weather. She stopped again on the bridge. The third was the gatepost.\n\nIt’s everything you’ve been told. Feng Zhi puts down the legs. She looks at the pineapple, and then at the seat on the left.\n\n“I’ve never sat in it,” she says.`,
        ],
      },
      `She gets in. She arranges her skirts, and takes hold of the edge with both hands. You load the other side with paving stones until it hangs level, and take up the strap, and push.\n\n“Oh!” says Feng Zhi. “It’s right in one’s ear!” And a little further on, “One goes backwards up the hill, almost. One can see everything.” The harbour’s coming out behind you, lamp by lamp. “She’d have seen all this. If she had ridden.” She is quiet, for the length of the wall with the creepers. “She’d have seen it over my head. I was in front, with the money in my hand. I kept turning round to tell her to hurry.” She has put up her palm to her own cheek. “She’d have been looking at *that*.”\n\nYou keep the wheel going. You’ve learned when to breathe.`,
      `At the top there’s a shop that sells buttons. It used to be a lodging. You both sit down on the step, shoulder to shoulder, and she takes off her shoes. {nick} starts to roll, and stops short, because there’s something under the wheel.\n\nIt’s the ledger. *Account of a Barrow.* It has been a chock for weeks, by the look of it. She works it free and turns over the pages, all those neat, furious columns. They stop at item four hundred and six. ‘Rain,’ it says, in her hand, and nothing after it.\n\n“That’s before the *court*,” says Feng Zhi. “That’s ages ago. When did I stop?” She turns the page to look, and turns it back. “{name}, I never noticed.”`,
    ],
    ask: `*She leans down and puts the ledger back under the wheel, and gives it a kick to make sure of it. Then she tucks her cold feet in against yours.* “It can’t stay in a shed. Where ought it to live?”`,
    answers: [
      {
        label: "“Under Gan’s awning, for anyone who needs it.”",
        tone: "righteous",
        reply: `“With the strap on the peg.” *She sees it at once.* “And no form.”\n\n“No form?”\n\n“They’ll bring it back. And if they don’t we’ll hear where it is.” *She’s laughing, and she leans her whole weight against your side to do it. Below you the city has got all its lamps lit, and she doesn’t count them.*\n\n“Somebody will come off a ferry,” *she says after a time.* “With their mother. And there it’ll be.”\n\n*The buttons shine in the window behind you. She’s in no hurry to get up. When at last she does, she gives you her shoes to carry and gets into the left-hand seat, as if there had never been any question about it.*`,
      },
      {
        label: "“With us. I’ll push, every first of the month.”",
        tone: "demon",
        reply: `“Every one?”\n\n“Up this hill. You can admire things.”\n\n“There are a hundred and four gateposts on this road,” *says Feng Zhi.* “That’s eight years and eight months.” *She hears herself. She puts her hand over her mouth, and looks at you across the top of it.*\n\n“That’s not a price,” *you say.*\n\n“No. It’s a *plan*.” *She takes the hand away. She’s pink from the hill, and there’s a leaf in her hair, and she tucks her arm through yours as far as it’ll go.* “We’ve only done one. Push me as far as the next, {name}. It’s got an owl.”`,
      },
      {
        label: "“Beside your throne. Let the envoys ask.”",
        tone: "neutral",
        reply: `*She thinks about the throne room. The jade, the nine dragons, the pillars; and to the left of it, a little down on one side, this.*\n\n“They will ask what it’s worth,” *she says.*\n\n“What’ll you tell them?”\n\n“That I’m not able to say.” *She tries it over again, under her breath, in the voice for ambassadors.* “‘We are not able to say.’ Oh, that’s delicious. Do you know, I’ve never told an envoy that in my life?” *Her head comes down on your shoulder. It’s heavy. She’s pushed a barrow a li uphill, and she means to be tired about it.* “It’ll squeak whenever they lie to me,” *says Feng Zhi, half asleep.* “I’ll see to it that it does.”`,
      },
    ],
  },
  thing: {
    name: "The Grey Aunt’s Barrow",
    glyph: "輪",
    look: [
      `A one-wheeled barrow with a seat on either side and a three-coloured awning, lower on the left. It limps, and can be heard from the far side of the harbour.`,
      {
        by: "1c",
        say: [
          `The bent nail in the crosspiece, left just as it fell.`,
          `A bent nail in the crosspiece, and next to it the hole where she tried to do better.`,
          `Two bent nails in the crosspiece, leaning their heads together. One of them is yours.`,
        ],
      },
      {
        by: "4c",
        say: [
          `A court’s exhibit tag on the handle: ‘Value of the goods: 0.’`,
          `A court’s exhibit tag on the handle. Under ‘value’, a thumbprint.`,
          `A court’s exhibit tag on the handle. Under ‘value’, an empty box and the great seal of a city.`,
        ],
      },
      {
        by: "5c",
        say: [
          `A scrubbed place on the hub, where she once spent an evening washing another wheel just like it.`,
          `Seventeen pale spokes, and one that is black with eight years of broth.`,
          `The wheel is older than the rest of it. It has come eleven li, and stood still for eight years, and gone on.`,
        ],
      },
      {
        by: "eve",
        say: [
          `The strap hangs on the peg. Whoever needs it takes it down.`,
          `The left-hand cushion has been sat in. The right-hand one is a paving stone.`,
          `There’s a polished spot on the frame, just behind the seat, where a hand goes on its way to the throne.`,
        ],
      },
    ],
    lifts: ["forging", "cooking"],
    art: `A single object, cut out on a plain ground: an old-fashioned Chinese one-wheeled barrow (duliunche), one large wooden wheel with eighteen spokes standing up through the middle of the frame, a narrow slatted seat on either side of it, two long pale willow handles, an iron tyre slightly uneven. A home-made, crooked frame that leans a little to the left. A small patched awning over the seats dyed in madder red, indigo blue and saffron yellow, hanging lower on the left. A wooden peg on the left handle with a wide leather shoulder strap looped over it, a small paper tag tied to the other handle. One bent nail plainly visible in the crosspiece. Painterly xianxia ink and wash, warm lantern light, no people, no text.`,
  },
  ends: [
    `Princess Feng Zhi of the Jade Metropolis built a barrow with her own hands, badly, and went to law to keep it. The Sovereign advised that it stand under Old Gan’s awning for whoever needed it. No record was kept of the fares.`,
    `Princess Feng Zhi of the Jade Metropolis built a barrow with her own hands, badly, and went to law to keep it. On the first of each month the Sovereign was seen pushing her up the harbour hill. They stopped at every gatepost.`,
    `Princess Feng Zhi of the Jade Metropolis built a barrow with her own hands, badly, and went to law to keep it. By the Sovereign’s advice it stood beside her throne. Envoys who asked its value were told that she was not able to say.`,
  ],
  later: [
    {
      who: "fengzhi",
      talk: {
        id: "fengzhi_ul_loan",
        line: `{nick} was out all day on Tuesday, and nobody could tell me who’d had it. It came back with a clean axle and a bag of beans on the seat. No note. I made enquiries, Sovereign, and then I made myself stop making them.`,
        replies: [
          { say: "What did you do with the beans?", back: `I ate them. They were good beans. *She sets a stone down, thinking of something else.* A bean farmer. It couldn’t have been the same one. He’d be ninety. I have decided that I’m not going to look into it.` },
          { say: "How far did you get?", back: `As far as Saffron Turn. An old man had been moving house. He’d one bed and six birdcages. *She turns the seal over.* Then I thought, he didn’t have to tell anybody. And he hadn’t. So I came home, and had my tea.` },
        ],
      },
    },
    {
      who: "fengzhi",
      talk: {
        id: "fengzhi_ul_noodles",
        line: `Shui has finally beaten me. She came to the stall, and put it down on the counter, and folded her arms. It was a drawing of me pushing the barrow. My nose is enormous. I looked for a long time, Sovereign, and then I bought the noodles.`,
        replies: [
          { say: "How many noodles?", back: `The entire lane. Forty-three bowls. Gan charged me double, and I said, ‘Quite right.’ *She’s trying to be rueful about it.* Eight years unbeaten! I’ve never enjoyed losing anything so much. I may let her do it again. I may have no choice.` },
          { say: "Where’s the drawing?", back: `In the treasury, between the Crown of Nine Rivers and a rather good emerald. Ling asked how it should be entered. I told her, ‘Nose.’ *She looks at you sidelong.* You’re in it as well. You’re very small, and you are holding a bucket.` },
        ],
      },
    },
    {
      who: "fengzhi",
      talk: {
        id: "fengzhi_ul_shelf",
        line: `I’ve put up a shelf. By myself, with nobody looking. It’s in the observatory, and it has one book on it, and it’s been up since Thursday. *She holds out both thumbs for inspection.* Ling won’t walk underneath. She goes round by the stairs.`,
        replies: [
          { say: "Which book is on it?", back: `The ledger. It was the only one that I didn’t mind losing. *She thinks about what she’s just said, and takes a stone back that she had already played.* That isn’t so, is it? I put it there because it’s the first place I look.` },
          { say: "I’ll come and lean on it.", back: `You will not! You may look at it from the door. *And a moment later, quite casually,* I had thought of a stool next. There’s nothing to a stool. It’s three legs and a good conscience. Are you busy on the ninth?` },
        ],
      },
    },
    {
      who: "zhaolinyu",
      talk: {
        id: "zhaolinyu_ul_barrow",
        line: `I had a man value that barrow for me, Sect Master. In secret. I just wanted to know! He walked round it twice and went and sat in my carriage. He said, ‘Madam, I’d like to go home.’ I’ve paid him in full. What did she put in that thing?`,
        replies: [
          { say: "You were in court. You saw", back: `I was passing. For three hours. *Click, very small.* I had a bid ready, in case the Duke won. I’d have bankrupted myself. And I’d have wheeled it over that bridge, and left it on her step, and never owned up. Don’t you dare.` },
          { say: "A thumb, mostly", back: `She showed me the thumb! Over the soup! She was so *proud*. *She pulls her own gloves off, and looks at her ten lovely fingers.* I’ve never made anything but money. D’you suppose I could do a stool? I’d want the good wood.` },
        ],
      },
    },
    {
      who: "baizhan",
      talk: {
        id: "baizhan_ul_barrow",
        line: `Heard the Princess’s barrow go by in the night. You can tell it from the wall. It was going up the hill, slow. Somebody’s sister, having a baby. Whole watch went down and took hold of the rope. Nobody gave an order.`,
        replies: [
          { say: "Did she get there?", back: `Girl. *He holds his hands apart, about the length of a loaf.* They’re calling it something with a wheel in it. Lads were pleased. Marched back in step. Hadn’t told them to do that either, Captain.` },
          { say: "Good barrow, is it?", back: `Terrible barrow. *He goes on whittling. There’s a small wheel coming out of the wood.* Pulls left. Weighs like a horse. I’d not change a stick of it. Offered to look at the axle for her, once. Got such a look.` },
        ],
      },
    },
    {
      who: "qingcheng",
      talk: {
        id: "qingcheng_ul_barrow",
        line: `My lord, I have known Feng Zhi since we were both girls that nobody had sent for. She has told me nearly everything. She never told me that her mother had to walk. She told me on Sunday, in the barrow, and I was in the other seat.`,
        replies: [
          { say: "What did you say to her?", back: `Nothing. I’ve a gift for the right word, my lord, and it deserted me. I got out and I pushed. *She turns her hand over. There’s a blister across the palm, and she seems rather to like it.* In these shoes. She laughed until we hit a wall.` },
          { say: "You must have guessed.", back: `I guessed that there was something after ‘nineteen’. She always reached for her glass just there. One doesn’t ask. *She aligns the edge of a card with the edge of the table.* I ought to have asked. I was so proud of having noticed the glass.` },
        ],
      },
    },
  ],
};
