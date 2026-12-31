import type { WorkWords } from "./types";

// Shen Lian at work beside you: a hundred and forty, bun in hand, with an opinion on your posture and everybody's bowels.
export const WORK_TALK_SHENLIAN: WorkWords = {
  id: "shenlian",
  threads: [
    {
      id: "shenlian_cordial",
      title: "Shen Lian’s Own",
      parts: [
        {
          line: `There’s a man at the ferry selling “Shen Lian’s Own Cordial”. It isn’t mine, child. I’ve never seen the stuff. It’s brown, it’s a copper a cup, and here’s what’s got me out of bed: it *works*. It’s cured two gouts and a stammer. Mine doesn’t do that.`,
          replies: [
            { say: "What’s in it?", back: `Turnip. Rainwater. Something else. *She smacks her lips at the memory, and shudders.* I’ve had it over the flame, and I’ve had it under the glass. I’ve sat up two nights with it. There’s a taste at the back like a drowned dog, and that’s the bit that does the good.` },
            { say: "Have him shut down.", back: `What for? Curing people without a permit? That’s what they threw *me* out for. *She stabs the ladle at you.* No. I’m going to find out how he does it, and then I’m going to be very gracious about it, and steal it.` },
            { say: "Perhaps they only think it works.", back: `The stammer belonged to a parrot, little Sovereign. *She lets you have that for a moment.* You can’t talk a parrot into feeling better. I’ve tried. I had one with a cough.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I got it. The drowned dog! It’s his *ladle*. I went and stood in his queue with a scarf on. He’s got one ladle, he’s had it for thirty years, and he’s never washed it. There’s something living in the crack. I’ve been to look at it. It’s blue, child. It’s *thriving*.`,
              `I’ve been to steal it. I put a scarf on and stood in his queue. It isn’t the turnips, it’s his *ladle*. He’s had it for thirty years, and he’s never once washed it. There’s something living in the crack. It’s blue, child. I’ve taught hygiene for a century.`,
              `I went back about the parrot. It’s reciting now. So I put a scarf on and stood in the man’s queue, and it’s his *ladle*, child. He’s had it for thirty years, and he’s never washed it. There’s something in the crack, and it’s blue, and it cures gout.`,
            ],
          },
          replies: [
            { say: "So the secret’s dirt.", back: `The secret’s *that* dirt. *She’s in ecstasies.* I’ve been boiling things for a hundred and twenty years! I’ve been killing it! Every time I scrubbed a pot I was scrubbing off the best physician in the province.` },
            { say: "Did you tell him?", back: `I said, “That’s a fine old ladle.” He said, “It was my mum’s.” He’s ashamed of it, poor lad. He hides it when he sees a clean apron coming. *She stirs more slowly.* I took my apron off.` },
          ],
        },
        {
          line: `They call him Dregs, and I’ve given him a post. Visiting Lecturer in Filth. He stood up before my five, bright red, and told them, “You don’t want to be too quick with the soap.” I made them write it down. And the ladle’s got its own shelf, and its own blanket.`,
          replies: [
            { say: "A blanket?", back: `It likes to be warm. It *breathes*, child. I’ve been up twice in the night to it. *She sees your face.* I had a goat in the bedchamber for a month and you never said a thing. This is quieter, and it’s better read.` },
            { say: "What do your students make of him?", back: `Pearl thinks he’s a genius. The skinny boy wants to know if he need ever bath again. And little Quail’s so tidy, poor lamb, she sat there on her hands. She can’t see a smear without breathing on it. *A tiny crease has come between the painted eyebrows.*` },
            { say: "And the name on the bottle?", back: `“Shen Lian’s Own” still. I told him he could put his up. He said, “Who’d drink a thing called Dregs?” *She snorts.* I put him on the back. In small letters. He’s been showing it to the ferrymen.` },
          ],
        },
        {
          line: `Quail washed the ladle. She’d wanted to do something nice for me. I came in, and it was on my bench, shining like a bride, with a ribbon on it. And there was that child beside it, all lit up, waiting for me to say something.`,
          replies: [
            { say: "What did you say?", back: `I said, “Well, now. I can see my face in that.” *She looks down at her hands.* I took the roof off the east wing at her age, and my master stood in the hole and looked up, and said, “We’ve been wanting a window.” You’ve got to hand these things on.` },
            { say: "And the blue?", back: `Gone. Thirty years! I went and sat in the pantry with a cloth over my head. And Dregs puts his head in, and he says, “It’ll be on the spoon, missus. It’ll be on the bowls. It’ll be all *over* the place.” *She begins to wheeze.* It’s in the curtains, child. It’s on the goat.` },
          ],
        },
      ],
    },
    {
      id: "shenlian_eyes",
      title: "Smaller print",
      parts: [
        {
          line: `The printers are making the letters smaller. It’s to save on ink. I had a recipe here from Mei’s own hand, and it’s gone and shrunk as well, in the drawer. Read me that line, would you? I’ve got something in my eye.`,
          replies: [
            { say: "You need spectacles.", back: `I need better *printers*. I’m a hundred and forty with the eyes of a hawk. *She thrusts the page out as far as her arm will go, and then leans back from it.* A hawk’s a long way off, isn’t it, when he does it? Well, then.` },
            { say: "“Three pinches of saltpetre.”", back: `*Salt*. It’ll be salt. *She takes it back and turns it to the light, and there’s a silence.* ...What’ll happen if you were to put saltpetre in a custard, child? I’m only asking. In a general way. How long would you have?` },
            { say: "“The bearer is a wicked woman.”", back: `It never says that. *She snatches it, squints, tries it at arm’s length, and gives you a look over the top.* You little beast. It says “butter”. I can tell by the shape. It’s got a round behind.` },
          ],
        },
        {
          line: `I bowed to a coat this morning. It was on a peg. I’d asked it how its wife was. And *you* needn’t look like that, half the elders on this mountain have got less to say than that coat. But the skinny boy saw, and he’s been reading things out to me ever since. Doors. Labels.`,
          replies: [
            { say: "He’s being kind.", back: `I know he is! It’s unbearable! “That’s the step, Teacher.” I’ve been going up that step since before his grandmother was weaned. *She misses the bowl by a finger’s width, and moves the bowl.* I threw a radish at him. I hit a different boy.` },
            { say: "Shall I read things out?", back: `You? In that voice? *She seems to see possibilities in it.* You can do me the plague registers. Slowly. ...No. Don’t humour me, {name}. If I let you be nice about it, then it’s true.` },
            { say: "What did the coat say?", back: `It said that she was much better, thank you. *She holds out for a moment, and then the laugh gets out.* It’d got lovely manners. I’m thinking of asking it to supper.` },
          ],
        },
        {
          line: `I’ve got a pair. They’re in this pocket. Nobody knows, and I haven’t put them on. The man in the market told me, “They’ll take years off you, madam.” I said, which way does he think I’m facing?`,
          replies: [
            { say: "Put them on now. I’ll look away.", back: `*You hear a click, and a rustle, and nothing at all for a good while.* ...There’s *leaves* on that tree. Separate ones. Has it always had those? Stop there. Don’t you turn round yet. I want to do the hill.` },
            { say: "What are you afraid of seeing?", back: `My own hands. *It’s come out quite flat, like a diagnosis.* I’ve been going by feel, child. By feel I’m about sixty, and a scandal. *She weighs the pocket in her palm.* I dare say that it’ll keep until after lunch.` },
          ],
        },
        {
          line: `My eyebrows are *crooked*! I put the damned glasses on, and I went to the mirror, and there’s one up here and one down there! How long, child? A year? I’ve sat on a tribunal like this! I’ve looked *surprised* at funerals! Why did nobody say?`,
          replies: [
            { say: "I liked them.", back: `You liked... *She stops, with her mouth open. She takes off the glasses and polishes them, puts them back on, and looks at you, from a hand’s breadth off, for as long as she wants.* You’ve got a line there. By your mouth. I put that one there. I’d wondered where they went.` },
            { say: "We drew lots, and nobody won.", back: `*You!* All of you! And the coat, I suppose! *She’s crying with laughter, and it’s getting in behind the lenses.* I’ve got an eyebrow in my *hairline*! ...You draw it, then. Go on. You’ve got the hands, and I can see what you’re up to now.` },
            { say: "And your hands? Did you look?", back: `I did. *She lays them both on the edge of the bench where the light is, and examines them through the glass, back and front, quite tenderly.* That’s a burn from the year of the comet. That’s the boy with the croup. I’d forgotten him. It’s all there, child. It’s only small print.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Turn it down. No, further. It’s not a bonfire, it’s a conversation. You don’t have to shout to be hot.`,
    `If it goes purple, that’s lunch. If it goes purple and *hums*, get under the table. I’ll already be there.`,
    `Taste that. Now wait. There, did you feel it in your ears? It isn’t supposed to be ears.`,
    `My master used to hold her palm over the lid and say “Too much heat again”, before I’d even lit it. I’ve been lighting it to spite her for a century.`,
    `A cauldron’s like a husband, little Sovereign. Scrape it, warm it, and don’t leave it standing with something sour inside.`,
  ],
  crafts: {
    mining: `I’ll hold the lamp and criticise. It’s a two-person job, mining. Somebody’s got to enjoy it.`,
    logging: `Lift with your thighs, child, not with your back. You’ve got such good ones. It’s a medical observation.`,
    foraging: `That one’s for the bowels, that’s for the nerves, and that one there’s for getting rid of guests. I plant it by the door.`,
    fishing: `I put a drop of something in the water. They’re not dead. They’re only very relaxed. That big one’s singing.`,
    forging: `Now that’s a proper fire! They never let me have one like it. There was a feeling that I’d *do* something.`,
    cooking: `It’s only alchemy with lower standards. *She’s already got her thumb in it.* More salt. There’s nothing in life that couldn’t have done with more salt.`,
    farming: `Muck, warmth, and leave it alone. I’ve said the same thing to every nervous bride for a hundred years.`,
    hunting: `You go after it, and I’ll sit here and rustle. I’m told I’ve got a very appetising rustle.`,
    scribing: `Nobody can read my hand. It’s deliberate. I’ve got three recipes in there that would bring down a government, and one for steamed buns.`,
  },
  find: [
    `Oh, you *beauty*. Give it to me. I’ll wash it. No, I won’t, I’ll never wash anything again. Give it here.`,
    `Now, what’s a thing like you doing in a hole like this? *She’s stroking it with her knuckle.* That’s what they used to ask me.`,
    `I’ve read about one of these. I’d put it down as a misprint. Child, hold my bun. *Hold my bun.*`,
  ],
  level: [
    `That was nicely done. Do you know what gave you away? You’d stopped sticking out your tongue.`,
    `Look at that wrist! I’ve waited forty years for a student with a wrist like that, and it turns out he runs a mountain.`,
    `You’ve got it. It’s gone in. I can always tell, they get a silly look on their faces. That’s the one.`,
  ],
  late: [
    `Go to bed, I’d tell a patient. Good thing you’re not a patient. Shove up, I’ve brought the plum wine and only the one cup.`,
    `At my age you don’t sleep, you only lie there and compose replies. I’ve just thought of a wonderful one. He’s been dead since the flood.`,
  ],
  early: [
    `Don’t shout. That’s not you, it’s the sun. Tell it I’m only here because I haven’t been to bed.`,
    `Morning, child. Tongue out. Hm. You’ll live. Now put it away and pass me something with butter on it.`,
  ],
};
