// Shen Yi's undertaking: a burglary, with written notice, of the one thing in the Sword Pavilion's stores that was ever hers.
// Kept from her own files: the steps she was found on, the list of forbidden things, the cranes, dumplings, and that nobody
// living can say who left her there (it is not said here either).
import type { Undertaking } from "./types";

const ROOM = { art: "zones/cloud_sea", name: "Her room, above the cloud-sea" };
const STORES = { art: "realmplaces/immortal_citadel_long_gallery", name: "The Sword Pavilion, by night" };
const STEPS = { art: "realmplaces/immortal_citadel_verdict_stair", name: "The steps of the Sword Pavilion" };

export const UNDERTAKING_SHENYI: Undertaking = {
  id: "shenyi",
  title: "Item 4,411",
  hook: "She means to commit a burglary, and has come to hand in the form",
  place: ROOM,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Like for Like",
      open: {
        pages: [
          `Shen Yi has an appointment. She made it on Monday, through the proper channels, and it says *crime*. She comes in at the first stroke of the hour, bows, and lays a sheet of paper in front of you with both hands.\n\n“This one wishes to report a burglary,” she says. “It is on the ninth.” You ask her who has been burgled. “Nobody, yet. She has not done it.” The form has been filled in beautifully. There is the place, the hour, the wall that she means to come in by. Only one box has been left empty. It’s the one for motive.`,
          `“When a foundling is taken in at the Sword Pavilion, the Keeper of Stores writes down what it came in. This one has seen the register. She has two lines there. One is for porridge.” She recites the other with her eyes on the wall behind you. “‘Item four thousand, four hundred and eleven. Basket, foundling’s, one. Property of the Pavilion.’”\n\n“She wrote, and asked for it. Sister Zhen, the Keeper, was very civil. Stores are not released. Stores may be exchanged, like for like.” Her hands are flat on her knees. “This one has no like. So it will have to be theft.”`,
          `She’s thought of everything. One can’t leave a gap upon a shelf, or the Keeper will be blamed at the count; and so there must be another basket, a sound one, to put there instead. And one can’t frighten an old woman in the night. “This one has therefore written to Sister Zhen, and told her the date.”\n\nYou look at the empty box. She looks at it, too, as if someone else had left it blank, and it reflected upon them. “This one would only like to see how big it is,” says Shen Yi.`,
        ],
        ask: "She holds the brush out to you, handle first. “There is a line for accomplices,” she says.",
        answers: [
          { label: "Sign it", tone: "righteous", reply: `You sign. She turns the paper round to blot it, and then doesn’t blot it. “The Sovereign has signed under ‘Ringleader’,” she says. You had wondered why there was so much room. “It carries nine years.” You tell her that you’ll go halves.\n\nShe bows, and goes out, very correct, and closes the door behind her. Then you hear, from the passage, one short skip, such as a person might make who has checked both ways.` },
          { label: "“Burglars don’t send notice.”", tone: "demon", reply: `“Do they not?” She is troubled by this. She gets out her own notes. “Then how do they arrange about the dogs?” You explain it. She writes it down under your eye, *in general, no one is told*, and you can see that she considers it to be a very slovenly profession, and that she has already made up her mind to raise it.` },
          { label: "“What shall we put for motive?”", tone: "neutral", reply: `“This one tried ‘curiosity’. It is the ninth of the forbidden things. Then she tried ‘sentiment’, and that is the tenth.” She takes the brush back, holds it over the box, and lets it dry there. “She was going to ask you to put ‘other’.”\n\nYou put *other*. She studies it for a while. She says that it’s an extremely good word, and that at the Pavilion there wasn’t a box for it.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ravine_oak", effort: 1, use: "splints, for the other basket" },
        { kind: "resource", key: "frostfin", effort: 1, use: "for the Keeper. One brings something" },
      ],
      beside: { skill: "logging", minutes: 20 },
      asides: [
        {
          id: "shenyi_u1a",
          line: `This one has been practising. Last night she burgled your kitchen. She took one pear, and left a receipt. Your cook has replied to it. He asks whether the pear was satisfactory, and if she would mind the step in future.`,
          replies: [
            { say: "And was it satisfactory?", back: `It was delicious. It was much better than the pears that one is given. *She frowns at the axe.* This one sees now how people are led into it.` },
            { say: "You’re a menace.", back: `Am I? *She’s quite pink with it.* This one has been called a blade, and a Fairy, and an instrument. Nobody ever thought of “menace”. Would you put it in writing?` },
          ],
        },
        {
          id: "shenyi_u1b",
          line: `We had one pair of socks each winter. They were grey, from the stores. But in some years there was one pair that was blue, and thick, and nobody would say where it had come from. It went to whoever’s feet it fitted. This one had it three times.`,
          replies: [
            { say: "Did you ask about it?", back: `Asking was the first of the forbidden things. It came before stealing. *She splits a length of oak, dead straight.* She put them on under her blankets. They came up over the knee. She used to think that they must have been made by somebody with cold feet.` },
            { say: "You must have been envied.", back: `One was allowed to be envied, so long as one did not notice. This one noticed. She walked the long way round to the dormitory, Sovereign. On the stone floor. It made no sound at all.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Riving the oak",
        start: `A basket is mostly ribs, this one has read. They should be split and never sawn. Please go first. She will correct her stance from yours.`,
        mid: [`Thinner. A finger’s breadth. This one’s finger, not yours.`, `It wants to go left. This one knows how it feels.`, `That is a rib. Oh, that’s really a rib!`, `She has begun a pile for the mistakes. It’s very straight.`],
        splendid: `Forty ribs, and each could pass inspection. This one has laid them out in order of size. She keeps going back to look at them. It’s wood, Sovereign. It was a tree at breakfast.`,
        fair: `Some of them have a lean. This one is told that a basket forgives it. She had not known that there were things that did.`,
        poor: `They’re more in the way of kindling. This one has read of a basket that was held together entirely by its weaving. We shall make that one.`,
      },
      close: {
        pages: [
          `The first basket comes out as a tray. The second one has no way in. By evening she’s on her fifth, cross-legged on the floor with her sleeves tied back, and there’s willow in her hair; and then she puts it down and looks at it. It’s sound, and it’s round. “But what size is it to be?” says Shen Yi. “It must be of a size with an infant. This one has never seen one close to.”\n\nIt’s a reasonable point. You send down to the laundry. In a quarter of an hour Ah Ju comes up the stairs with her sleeves still wet, and puts her youngest into the arms of the purest blade of the Nine Heavens, and says that she’ll be back when she’s done the sheets.`,
          `Shen Yi stands exactly as she was left. She is holding him the way one would carry a full basin across somebody else’s carpet. He’s called Gourd, and he looks up at her. He takes hold of one of her ribbons and puts it into his mouth.\n\n“He is not very big,” she says. You say no. “No. This one means... he is not big at all.” She’s speaking with hardly any breath. “She knew the date, Sovereign, and the hour, and the weather. She has always thought of herself as having been left there, sitting up. In a proper manner. She thought that she had been about the size of a cat.”`,
          `She kneels down, a little at a time, and puts him in the basket. He fits. He lies there and waves his feet at the pair of you, and then, in the middle of a wave, he goes to sleep. A note has come up on the tray with the lamp. It’s from Sister Zhen. *The ninth is the stocktaking,* it says. *Could you do the tenth? Mind the third step, it’s loose. Is it true about the dumplings?*\n\nShe reads it out in a whisper. She can’t get up to answer it, because he has still got her ribbon in his fist.`,
        ],
        ask: "“How does one know,” Shen Yi whispers, “when one may let go?”",
        answers: [
          { label: "“You don’t. You wait.”", tone: "neutral", reply: `So she waits. She has held a guard for six hours in the snow, and it’s nothing to this. The lamp burns down. You put a cushion behind her at some point, and later on a cup into the hand that she can spare.\n\nAh Ju comes back at the second bell to a dark room and three people asleep in it, all of them sitting on the floor. She unhooks the small fist from the ribbon with one finger, as easily as taking a peg off a line. Shen Yi’s eyes come open. “Thank you,” she says to him.` },
          { label: "Cut the ribbon, and let him keep it", tone: "righteous", reply: `She has worn that ribbon since her oath. You hold it out to her, tight, over the edge of the basket, and she looks at your knife, and at him. “It’s Pavilion issue,” she says. “It would have to be accounted for.” Then she takes the knife out of your hand and does it herself, one stroke, very clean.\n\nHe goes home with a yard of white silk in his fist. She enters it upon the form, below the basket. *One ribbon. Given.* She has to rule in the line.` },
          { label: "“Tickle his foot.”", tone: "demon", reply: `“That’s an ambush,” says Shen Yi. But she puts out one finger. The foot is about as long as the finger is. She does it once, gravely, as one would try the edge of a sword, and all five of the toes open out like a fan.\n\nShe does it eleven times. He has long since let go. Then he wakes up and laughs at her, a great wet hiccup of a laugh; and she turns round to you with her whole face undone, and says, “I did that. I did that! He was asleep, and I MADE him!”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "The Tenth",
      open: {
        place: STORES,
        pages: [
          `She has dressed for it. She asked Mei Ying what burglars wear, and was told black, and she doesn’t own any black; and so she’s come in her whites with soot rubbed into them, evenly, all over, and pressed. There’s a mask. The holes are a little too close together, and she has to turn her head to see you.\n\nBelow the cloud-road the walls of the Sword Pavilion stand up in the moonlight, as white as salt. “Two dogs,” says Shen Yi. “Precept, and Exception. Precept is asleep by ten. This one used to give Exception her crusts.” She has brought them something better than crusts. She’s brought a line, and a bow to send it over the wall with, and oil for the hinge.`,
          `“This one has drawn up a list of the rules that she’ll be breaking.” You hold it to the moon. There are fourteen. Number fourteen is *being out of bed*. She takes it back, and folds it in half, and in half again, and goes on until it won’t fold.\n\n“She has been thinking,” says Shen Yi. The mask has slipped round, and is looking at the wall for her. “One can tell a great deal from the way a thing is made. This one can now. If it was pulled together out of sticks, in a hurry, by a person who wished to be rid of something, then she’ll see it. She’ll pick it up and she will know.” A dog coughs, a long way off. “She didn’t think of that until she’d learned to do it.”`,
        ],
        ask: "“One is allowed to turn back,” she says. “This one looked it up. It’s only a crime once one’s feet are on the other side.”",
        answers: [
          { label: "“Then let’s get our feet over.”", tone: "demon", reply: `She takes a breath, right down, as she does ahead of the third form. She straightens the mask. “If we’re taken,” she says, “this one will say that she led you into it.” You tell her that you’ve signed as ringleader. “Yes,” says Shen Yi, and there’s a gleam in one of the eyeholes. “She was hoping that you’d forgotten.”` },
          { label: "“If it’s a bad one, I’ll carry it.”", tone: "righteous", reply: `“It’s quite light. It’s four pounds, by the register.” Then she hears what it was that you’d said, and for a while there is only the wind going along the top of the wall. She holds out her little finger to you in the dark, crooked, as she must have seen the pupils do it. She isn’t sure what comes next. You show her. She nods, and picks up the bow.` },
          { label: "“We could just have the soup, and go home.”", tone: "neutral", reply: `“What soup?” You point. Down in the dark, in a low window by the gate, somebody has got a lamp lit; and there’s a smell coming over the wall that has never in a thousand years been known at the Sword Pavilion of Nine Heavens. It has ginger in it.\n\nShen Yi pushes up the mask. She breathes in, twice. “This one asked her not to wait up,” she says. She doesn’t sound as though she’d like to turn back.` },
        ],
      },
      needs: [
        { kind: "dish", key: "sturgeon_lotus_rolls", qty: 4, use: "for the dogs, two each" },
        { kind: "resource", key: "blind_cavefish", effort: 2, use: "oil for the hinges" },
        { kind: "scroll", key: "ironBellWard", qty: 1, use: "to keep the great bell asleep" },
      ],
      beside: { skill: "fishing", minutes: 20 },
      asides: [
        {
          id: "shenyi_u2a",
          line: `This fish has no eyes, Sovereign. It has lived its whole life in the dark, and it’s perfectly well mannered. This one was about to say something about that, and then she thought that it would be a lesson. So it’s only a fish.`,
          replies: [
            { say: "You could have said it.", back: `It was going to be about the Pavilion. *She lands another, and apologises to it.* She’s trying to have one whole day with no lesson in it. It’s now a quarter past nine.` },
            { say: "Will it make good oil?", back: `The very best. It has no smell, and it gives no light. Qin Shuang says that is precisely the kind of friend she wouldn’t want. This one said that it depended on the evening.` },
          ],
        },
        {
          id: "shenyi_u2b",
          line: `She told the class that she would be away on the tenth, on a matter of private business. One of them asked if it was a tryst. This one said no, it was a burglary. They have not believed a thing that she’s said since.`,
          replies: [
            { say: "You should have said tryst.", back: `But it would have been untrue. *She winds in several yards of line, all of it with great attention.* Would it? We’re to go over a wall together by moonlight, and there will be soup. This one doesn’t know the definition.` },
            { say: "What did they do?", back: `They gave her a lock to practise on. It was off the biscuit cupboard. It wasn’t until she’d got it open that this one understood which of us was being taught.` },
          ],
        },
      ],
      make: {
        kind: "bow",
        title: "A line over the wall",
        start: `If you will shoot, this one will hold the end of the line. Aim for the pine. Kindly don’t aim for the third window. That is the Abbess, and she’s a light sleeper.`,
        mid: [`Breathe out. This one is saying it to herself.`, `That was a gutter. It’s an old gutter.`, `Exception has seen us. She’s wagging.`, `Somebody has moved a lamp into the window. To help.`],
        splendid: `Over the bough, and down to the grass. There isn’t a scratch on the wall. This one could almost regret that nobody will ever be able to admire it.`,
        fair: `It’s caught upon the weathercock. It will hold. The wind will blow due east here for some time, this one thinks, and she’ll write to them about it.`,
        poor: `There are nine arrows in the vegetable garden. This one has counted them, for the letter. The gate wasn’t locked, Sovereign. She has just tried it.`,
      },
      close: {
        place: STORES,
        pages: [
          `The hinge doesn’t make a sound. The lamp is lit all the same, and beside it sits Sister Zhen, Keeper of Stores, eighty years old and as broad as a linen chest, in her best habit, with three bowls set out. “You’re late,” she says. “It’s the tenth,” says Shen Yi through the mask. “It’s gone midnight. It’s the eleventh.” And the burglar goes down upon both knees and begs her pardon.\n\nThey eat the soup. It’s the first that Sister Zhen has ever made, and she watches the spoons. Then she gets up, with a hand on the table, and unhooks a key.`,
          `You know what Shen Yi has been picturing, because she’s told you: one shelf, and on it one basket. Sister Zhen lifts the lamp, and the light goes in at the door, and goes on going. There are shelves up to the roof. Each is full, and what they’re full of is baskets.\n\n“Two hundred and eleven,” says Sister Zhen. “I oil them every winter. They crack, else.” Shen Yi hasn’t moved. “Which,” she says, and starts again. “Which of these is this one’s?” The old woman looks down at her keys. “It was the wet year,” she says. “The mice had the labels. I’d have told you, child, but there’s no place for it on the form.”`,
          `“This one had thought,” says Shen Yi, “that there was only one.” She takes off the mask. Then she kneels down at the left-hand end of the lowest shelf, as she was trained to with evidence, and begins. You take the shelf above.\n\nHere’s one with blue thread wound about the handle, where it would have cut into a hand. Here is a fish creel that somebody has scrubbed until the wicker’s white. That one isn’t a basket at all. It’s a drawer, pulled out of a chest. In each of them there’s a bit of the straw left, and it is the soft kind, that comes from the top of the rick. It’s growing light when she puts down the last. “Nothing,” says Shen Yi. Her voice cracks clean across. “Two hundred and eleven. I looked at all of them. There’s no sign, in any one, of haste.”`,
        ],
        ask: "She sits back on her heels with cobwebs on her eyelashes. “Like for like,” says Sister Zhen, very gruff, with your new basket under her arm. “Well, child? You’re owed one. Which will you have?”",
        answers: [
          { label: "“The drawer. Someone’s still missing it.”", tone: "demon", reply: `It’s pine, with a bone knob. Shen Yi looks into it for some time. “They had a chest of drawers,” she says. “They’d a whole chest, and they took this out of it, and all that was in it must have gone on the floor.” And she laughs, and wipes her nose with a sooty cuff, and it leaves a moustache.\n\nShe carries it home over the cloud-road in her arms. She says that it may not have been hers. She says that it’s the one which she’d have been proudest of.` },
          { label: "“Leave them. They belong together.”", tone: "righteous", reply: `She thinks about it, and then she takes the basket that the two of you made from under Sister Zhen’s arm, walks down the row, and moves two of the others up a little. She sets it in the space. It’s very new. You’ll be able to tell it from the rest for perhaps fifty years.\n\n“Two hundred and twelve,” she says. Sister Zhen gets out the register, and licks her pencil. “What’ll I put?” “‘Basket,’” says Shen Yi. “‘One. On a visit.’”` },
          { label: "“Whichever fits your hand.”", tone: "neutral", reply: `So she goes down the row again, and picks each of them up by the handle, as somebody would have had to who was going up nine hundred steps with it in the dark. She shifts her grip, and puts it down again. At the hundred and fortieth she stops. It’s nothing to look at. It has got that blue thread on it.\n\n“This isn’t evidence,” she says to you severely. No, you say. She doesn’t let go of it again until you’re home; and she has you carry the lamp, and the bow, and all the soup.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Eleventh Step",
      open: {
        pages: [
          {
            by: "2c",
            say: [
              `The drawer stands on her windowsill, with the knob to the front. She keeps nothing in it. She pulls it out every morning, and looks, and pushes it in again, although there isn’t anything for it to go into.`,
              `She has brought nothing home, and it suits her. She’s been going about for a week with a light step, like a person who has left her umbrella in a house where she means to call again.`,
              `The basket with the blue thread hangs beside her sword. She’s used it to fetch the bread, twice. She said that it seemed to her a pity that it had only ever been carried the once.`,
            ],
          },
          `Then there’s a letter. Sister Zhen writes as she speaks. *We’d another on Monday. Girl. Came in a hatbox. It blew a gale, and she’d have been out there an hour before the gate, but Exception got in with her and lay on top. All well. It was near enough about the toes. She bites.*\n\nShen Yi reads it to you. She puts it down, squares it with the table, and walks as far as the window. “They have to find their own basket,” she says. “This one had not seen it before. They’ve come all that way in the dark, and they’re doing the most dreadful thing that they’ll ever do. And they have got to stop and think, beforehand, about a BOX.”`,
          `“This one would like to put one there. On the step. A good one, that is always there, and is warm.” She’s started to walk up and down. “It ought to have a hood on it, for the snow. And there’ll be something hot in the bottom which can’t burn. It should be so good, Sovereign, that nobody could think, afterwards, that they’d put her down in the...” She has to stop there. “This one has tried to write a notice,” she says. “She’s done nineteen. They all begin with ‘It is permitted’.”`,
        ],
        ask: "She lays the nineteenth in front of you. “What ought it to say?”",
        answers: [
          { label: "“Nothing. They’ll see what it’s for.”", tone: "neutral", reply: `She takes up the nineteenth, and reads it once more, down to the seal. It’s a good page. It has a subclause concerning weather. “Nothing,” she repeats, slowly, like somebody who has been asked to go out without her sword. She turns it over. She finds that the back of it is quite blank, and very white, and holds it up to you. “Like this?” says Shen Yi.` },
          { label: "“‘Knock. We’ll count to a hundred first.’”", tone: "righteous", reply: `“To a hundred,” says Shen Yi. You can see her walking it out: the knock, and then a person going down nine hundred steps in the dark, with nothing in her hands. “It’s not enough to get to the turn,” she says. “It should be three hundred.” She writes it out. Then she adds a line below, smaller, and shows it to you, rather defiantly. *We shall count slowly.*` },
          { label: "“‘Soup inside, if you want it.’”", tone: "demon", reply: `“But then they might come in,” says Shen Yi. “They would sit there with it. And one would ask them how it was. And perhaps then they’d...” It breaks over her slowly, like the sun getting on to a roof. “Oh,” she says.\n\nShe writes it large. She asks you if soup has one dot or two. Then she sits, and thinks, and says that Sister Zhen will need a much bigger pot.` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_leopard_pelt", effort: 1, use: "lining, against the wind up there" },
        { kind: "resource", key: "ember_thistle", effort: 2, use: "warm until morning, and won’t burn" },
        { kind: "dish", key: "frostplum_stew", qty: 2, use: "for whoever has climbed all that way" },
      ],
      beside: { skill: "foraging", minutes: 15 },
      asides: [
        {
          id: "shenyi_u3a",
          line: `Ah Ju has lent us Gourd again, for the measurements. This one said that it was to test the hood. Ah Ju said, “You just want to hold him, miss.” She has been thinking about it. It’s a very serious allegation.`,
          replies: [
            { say: "Do you deny it?", back: `This one reserves her defence. *She tucks a thistle in, tries it on the inside of her wrist, and shifts it over.* He has two teeth now. She was shown them. She’s the fourth to know.` },
            { say: "Does the hood work?", back: `Perfectly. He went in under it, and there was silence, and then he put his face out and shouted. He did it nineteen times. This one had to be surprised at every one of them. It’s more tiring than drill.` },
          ],
        },
        {
          id: "shenyi_u3b",
          line: `The Abbess has seen the drawing. She held it for some while. She asked what it would cost. This one told her, and she said, “Is that all it would have been?” And then she went to see about the chickens. We don’t have any chickens.`,
          replies: [
            { say: "Give her time.", back: `This one will. She went and stood nearby with her back turned, in case. *A thistle, and then another.* When the Abbess came out again she’d a cushion under her arm. It was off her own chair. She said that it was surplus.` },
            { say: "She might have thought of it.", back: `Nobody did. There are two hundred and eleven of us, and we’ve all gone up and down those steps every day of our lives. This one used to SWEEP them, Sovereign.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "The good basket",
        start: `Over two, under one, and don’t pull. This one knows how to do it by now. She’d like you to do the handle. It’s what they’ll be holding on to.`,
        mid: [`Smooth it there. No, more. Think of a tired hand.`, `This one is putting in a place for a name. It needn’t be used.`, `Sovereign, you’re holding your breath as well.`, `Straw from the top of the rick. She climbed up for it.`],
        splendid: `She has put her whole arm in up to the shoulder. It’s warm to the very end. This one would like to get into it herself. She has checked, and she doesn’t fit.`,
        fair: `The hood sits somewhat over one eye. Sister Zhen says that so does hers, and nobody ever left on account of it. It’s sound, it’s warm, and it doesn’t scratch.`,
        poor: `It’s lumpy, and it leans. This one was on the point of doing it over. Then she thought of the two hundred and eleven, and there wasn’t a straight one in the lot.`,
      },
      close: {
        place: STEPS,
        pages: [
          `You climb up with it before it’s light. It’s the first frost, and the whole of that white stair glitters like sugar. Shen Yi counts under her breath from the top, and stops at the eleventh. “It was here,” she says. She used to come and look at it when she was small. It’s a step.\n\nShe sets the basket down there. She looks at it from above, and then from below. Then she moves it up by one, to where the arch keeps the wind off. It takes her no time at all, and she stands gazing at that one yard of stone as if somebody might have done it at any time.`,
          `Then you see that there’s something on the eleventh step already. It’s a pair of socks. They’re blue, and thick, and rolled into one another, with the frost just beginning on them. Nobody is there. A line of footprints goes away from them down the stair, small and close together, and round the turn.\n\n“Oh, that’ll be the socks,” says Sister Zhen, who has come out with the lamp to look at the basket. “It’s every first frost, that is. It’s been twenty-odd years. They were tiny to begin with. I give them out to whoever they’ll go on.” She holds them up to the light. “They get bigger. I don’t know who I’m to give these to. There’s nobody in there with a foot like that.”`,
          `There’s a long silence. Shen Yi is standing on the white stair in her boots.\n\n“There were two hundred and eleven of us,” she says presently. “And everybody’s feet are the same size at six.” “Near enough,” says Sister Zhen. “It isn’t evidence.” “No, child.” She has taken the socks. She turns down the top of one of them, and looks at the inside, where the ends have been darned in, every end, so that there would be nothing to rub. “I know it isn’t evidence,” says Shen Yi.`,
        ],
        ask: "The edges of the footprints are still sharp. “She can’t have got much further than the turn,” she says. She has gone quite white. She doesn’t move.",
        answers: [
          { label: "“Go. I’ll mind the basket.”", tone: "righteous", reply: `She goes down that stair like something falling. You and Sister Zhen sit under the arch and have the stew. The sun is well up by the time she climbs back into sight, slowly, with her ribbons in her mouth.\n\n“She has a son,” says Shen Yi. “He would be twenty-six. It isn’t...” She sits down. “She doesn’t know what became of him, and so she knits for the size that he might be, and she thinks that somebody will have cold feet. I carried her bag to the bottom. She says I’ve good ankles.” She’s laughing, and her face is wet. She has got them on. “She’s coming in for soup,” she says, “next year.”` },
          { label: "Kneel down, and unlace her boots", tone: "neutral", reply: `She lets you. She holds on to your shoulder, first with one hand and then with both. They’re warm still, from inside somebody’s coat. They go on over her heels as if they’d been measured, and they come up to just under the knee.\n\nShe walks up and down on the frosty step for a while in her blue feet. It makes no sound at all. “They would fit anyone,” says Shen Yi. She comes and sits by you, with her knees drawn up, and the good basket beside her giving off its small heat; and the sun gets up, and she wiggles her toes at it. “This one will need a larger size next year,” she tells Sister Zhen. “Kindly don’t give them to anybody else.”` },
          { label: "Shout down the stairs: “THEY FIT!”", tone: "demon", reply: `It goes off the white walls like a gong. Every crane on the roof gets up. Shen Yi seizes your arm in both hands, horrified, and neither of you breathes.\n\nA long way down, below the turn, where the stair goes into the cloud, the small steps have stopped. There’s nothing for a time but the frost ticking. Then a voice comes up to you, old, and out of breath, and extremely cross. “WELL, THEN, WEAR THEM!” it says. And the steps go on. Shen Yi sits down on the eleventh step of the Sword Pavilion of Nine Heavens, laughing so hard that she can’t undo her boots.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Basket Under the Arch",
    glyph: "籃",
    look: [
      `An oak-ribbed basket with a hood, lined in white fur, always warm at the bottom. The handle is very smooth. It stands one step up from where she was found.`,
      {
        by: "3o",
        say: [
          `There’s no notice on it. Nobody has yet needed to ask what it’s for.`,
          `*Knock,* it says on the lid. *We shall count to three hundred. We shall count slowly.*`,
          `*Soup inside,* says the notice, *if you want it.* The word soup has been given three dots, to be sure.`,
        ],
      },
      `There is a place in the lid for a name. It needn’t be used.`,
    ],
    lifts: ["fishing"],
    art: "First light on an endless stair of white jade climbing out of a sea of cloud, every step glittering with frost. Under a carved white arch at the top stands a hooded oak basket lined in white fur, with a faint warm glow from inside it; on the step below lies a rolled pair of thick blue knitted socks, and a line of small footprints leads away down through the frost into the cloud. A white crane on the roof ridge. No people. 16:9.",
  },
  ends: [
    "The Sovereign and Shen Yi set a warm basket on the steps of the Sword Pavilion. She ran after an old woman there, and was away until sunrise. It is not known who anybody’s mother was. There was soup.",
    "The Sovereign and Shen Yi set a warm basket on the steps of the Sword Pavilion. A pair of blue socks was found there, and fitted her. She has ruled that this is not evidence, and wears them to bed.",
    "The Sovereign and Shen Yi set a warm basket on the steps of the Sword Pavilion. The Sovereign shouted, which is forbidden there, and was answered, which had never occurred. Shen Yi has declined to enter a complaint.",
  ],
  later: [
    {
      who: "shenyi",
      talk: {
        id: "shenyi_ul_basket",
        line: "Sister Zhen writes that the basket has been used. It was a boy, on Thursday. He was so comfortable that he didn’t cry, and nobody knew. They found him when they went to change the thistles. This one has read the letter to all of the cranes.",
        replies: [
          { say: "Was there a name?", back: "There was. They had put it in the lid, in pencil, and then underneath, “He likes to be held up to see.” *She has to turn her cup round, and then round again.* So they do. All day, in turns. There’s a list." },
          { say: "And the old basket?", back: "It’s on the shelf, with a label. It’s tin. Sister Zhen has gone round and put a tin label on every one of them. She says, let the mice try it." },
        ],
      },
    },
    {
      who: "lingxiao",
      talk: {
        id: "lingxiao_ul_basket",
        line: "Shen Yi applied to me in writing for leave to commit a burglary. Correct form. Correct seal. I drilled her for six years, Sect Master, and I never had a prouder morning. I countersigned.",
        replies: [
          { say: "You didn’t think to stop her?", back: "I asked why. It’s my rule now. She said, “I’d like to see how big it is.” I had no further questions. I lent her the bow." },
          { say: "She sooted her uniform.", back: "Evenly. I inspected it. *A pause.* She’d missed a spot behind the collar. I did that. She stood very still. It came to me, some way into it, that nobody was on parade." },
        ],
      },
    },
  ],
};
