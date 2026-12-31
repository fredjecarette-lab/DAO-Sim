import type { WorkWords } from "./types";

// Tie Shan at work beside you: a great deal gets done, and somewhere in the third hour he says a thing.
export const WORK_TALK_TIESHAN: WorkWords = {
  id: "tieshan",
  threads: [
    {
      id: "tieshan_egg",
      title: "The helmet",
      parts: [
        {
          line: `You’ll have noticed. No helmet. *He does look odd without it, like a hill with the top off.* There’s a duck in it. I put it down to do my boots. I came back, and she’d got in, and she looked at me.`,
          replies: [
            { say: "Lift her out.", back: `*He holds up a thumb. There’s a plaster on it.* I explained it to her. It’s army issue, I said. She’s got a point of view.` },
            { say: "Has she laid?", back: `One. *He shows you the size of it, between two fingers, and takes the fingers away again quickly, as if they might break it.* I’ve never been good with eggs. You go to pick it up, and then it’s breakfast.` },
            { say: "Let her have it.", back: `That’s what I thought. It’s only a hat. *He goes along a few paces.* I had that hat at Grey Ford. It’s been hit with everything. I don’t think it’s ever been sat in.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Nine now. Eggs. I’ve stopped explaining it to her. I went on parade in a saucepan, Sect Master. It had a handle. Feiyan looked at it for some time. He said, “Noted.” Now all the gate guard’s come in saucepans.`,
            `Nine now. I don’t go near them. I walk round by the wall, and I hold my breath. I went on parade in a saucepan. Feiyan looked at it for some time. He said, “Noted.” Now all the gate guard’s come in saucepans.`,
            `Nine now. She’s put grass in it, and some of her own front. It never looked so good. I went on parade in a saucepan. Feiyan looked at it for some time. He said, “Noted.” Now all the gate guard’s come in saucepans.`,
          ] },
          replies: [
            { say: "I’d like to see that.", back: `Forty of them. In the sun. *It’s starting, somewhere under the breastplate.* A bird came down to look at itself. Then the order came to salute. It was like a kitchen falling down a well.` },
            { say: "Get yourself a new helmet.", back: `Yan Ming’s made me one. She’s made it with a nest in. She says I may as well start as I’m going to go on.` },
          ],
        },
        {
          line: `Duck’s gone. Two nights. There was a fox about. *He isn’t working. He’s standing there, with his arms wrapped round something inside his coat.* They were getting cold, little brother. I couldn’t think what to do. I’m warm. It’s the one thing I am. So I’ve got them down my shirt.`,
          replies: [
            { say: "All nine?", back: `All nine. I’ve not breathed out since Tuesday. I slept stood up. *Very, very carefully he turns to show you.* I can’t swing anything, and I can’t shout. I can’t sneeze. I’ve never been so frightened in my life.` },
            { say: "Give me half of them.", back: `*He looks at you as though you’d offered to carry the mountain.* You’d have to sit very still. *One at a time, breathing through his nose, he puts four eggs into your hands. It takes a quarter of an hour.* That one’s called Four.` },
          ],
        },
        {
          line: `Eight of them came out. Last night. On me. *There’s something yellow asleep in his beard.* And there’s one that hadn’t. I’d nearly given it up. I didn’t know what you do. So I knocked. The way you would. Twice, with my nail. *He stops. He has to have a couple of goes at it.* Little brother, it knocked *back*.`,
          replies: [
            { say: "How many times?", back: `Twice. *He holds up two fingers, and looks at them himself.* My father’d be... He did it on stone for forty years. He used to say, you never know. *He wipes his eyes with a duckling, by mistake, and begs its pardon.*` },
            { say: "And the mother?", back: `Walked in at breakfast. She’d been to see her sister. She looked at me, and she looked in my shirt. *Slowly he’s going red.* She’s back in the helmet, with them. She lets me sit with her. If I’m good.` },
          ],
        },
      ],
    },
    {
      id: "tieshan_sisters",
      title: "Four sisters",
      parts: [
        {
          line: `They’re coming. My sisters. All four. There’s a letter. It says, “We are coming to see if you’re eating.” *He’s broken the handle of his pick. He looks at the bits.* They’ve not been up here. I’ve told them I’m a sort of a doorman.`,
          replies: [
            { say: "You command the gate!", back: `If I say that, they’ll laugh. Then Second Sister’ll tell everybody about the time with the bucket. *He puts the bits in his pocket.* It’s best they think it’s a small gate.` },
            { say: "What are they like?", back: `Small. *He thinks.* Loud. First one’s bossy. Second’s got a memory. Third cries. Fourth one bites. *He looks out over the valley at the road.* I miss them like a tooth.` },
            { say: "What was in the letter besides?", back: `A comb. *He takes it out, and shows it to you, and puts it back.* She’s written, “You’ll have let it go.” I have. I’ve let it go.` },
          ],
        },
        {
          line: `They’re here. They came up to about my belt. They still do. First Sister looked at the gate, and she looked at the forty men saluting, and she said, “Little Shan. Is this your *porch*?” And they’ve cleaned it. All of it. With *brushes*.`,
          replies: [
            { say: "How are the men taking it?", back: `Standing in a row with their necks out. She’s doing ears. *He’s keeping his voice down, though they’re a mile away.* Feiyan came over to complain. He’s had his done. He said, “Yes, ma’am.” I never heard him say that to a general.` },
            { say: "Little Shan?", back: `*He looks at his boots.* I’m the youngest. I was a small baby. They’d carry me about in a hod, with the sand. *Rather stiffly.* I’d be obliged if you didn’t tell Xue.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Second Sister’s told them about the bucket. It took her all supper. Everybody heard it. The butcher had to go outside. And then she told them how I’d held Grey Ford. I didn’t know they knew, little brother. They’d walked to the pass, that winter. All four. They’d been turned back at the snow.`,
            `Third one cried at supper. I said, what’s that for? She said, “We came to fetch you.” I didn’t follow. It was Grey Ford. That winter. They’d walked to the pass, all four, with a handcart. They’d been turned back at the snow. Nobody ever told me. The other three were kicking her.`,
            `First Sister got the comb out, and sat me on the step, and she’s pulling at it, and she says, “It was longer than this when we came for you.” I said, came where? It was Grey Ford. That winter. They’d walked to the pass, all four, with a handcart. They’d been turned back at the snow.`,
          ] },
          replies: [
            { say: "What was the handcart for?", back: `*He’s a long time putting the stone down.* Me. *He measures it on the air: so long, and so wide.* They’d put a blanket in. First Sister says it was a good cart. She says I’d have had to bend my knees.` },
            { say: "Why didn’t they say?", back: `I asked them. She said, “You’d have only been sorry.” *Knock.* I thought I’d nobody at my back, that time. Ninety days. I used to knock on it, and I’d think, there’s nobody there. *Knock.* There was, though. They were just stuck in the snow.` },
          ],
        },
        {
          line: `They’ve gone home. *His hair has been done in a crown of six strands, tight as a rope, with a ribbon at each end.* They all four did it, a quarter each. I can’t shut my eyes. They’ve left me a brick. It’s off our house. My father’s. You can see where he’d knocked.`,
          replies: [
            { say: "Where will you put it?", back: `In the porch. *He hears himself, and it starts in his boots.* In the *gate*. By the bar, about so high. Then he’s behind us, when it’s shut. And they’ll have something to clean.` },
            { say: "It suits you, the ribbon.", back: `*He puts up one finger and touches the bow.* The men have all asked where they can get one. *He thinks for a time.* I’m to write every month. First Sister said, “And not just *I’m well*, Shan.” So I’ve to find out what else I am.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Knock first. Once for the stone. Then once for whoever’s stood behind it. There mostly isn’t anybody. It’s manners.`,
    `Don’t fight it. Find where it wants to come apart. Everything’s got a place. *He lays his palm on the rock.* There.`,
    `That one’s holding the roof up. Say thank you. We’ll have the one next to it.`,
    `Stand in here, under my arm. If it comes down, it’s got to get through me. That takes it a while.`,
    `I like it down here. It’s quiet, and it’s all wall.`,
  ],
  crafts: {
    logging: `You go home and sit down. I’ll carry it. *He’s already got the tree, and he’s looking round to see if you want that one too.*`,
    hunting: `I’ll be the bush. *He is not very like a bush.* They come and sit on me if I stop long enough. Then I can’t bring myself.`,
    foraging: `My fingers aren’t made for it. You pick. I’ll keep the wind off you. *And it does stop.*`,
    fishing: `I had one once. It looked so surprised. I put it back, and I said sorry to its friends.`,
    farming: `Down on one knee. Little hole. You put it in like you’re putting somebody to bed. Then you go away on your toes.`,
    alchemy: `That’s a thin sort of bottle. I’ll stand over here. I’ll stand outside. Shout if it wants lifting.`,
    forging: `Yan Ming lets me be the anvil. Not every day. When hers is busy.`,
    cooking: `Bottom of the pot first, always. That’s where it’s going wrong. The top’ll look after itself. *He gives you the spoon with the good handle.*`,
    scribing: `I’ve got seven words that I’m sure of. I’ve made a list. It’s got “list” on it, so that’s eight.`,
  },
  find: [
    `Hm. *He holds it out on the flat of his palm, well away from his fingers.* You’d better take that, Sect Master. It’s got corners.`,
    `That’s a good one. Put it somewhere soft. *He’s offering you his hat.*`,
    `Well. *That’s all he says for some time. But he has sat down.*`,
  ],
  level: [
    `*Two knocks, on your shoulder. You’ll feel them tomorrow.* That’s sound, that is. That’ll hold.`,
    `You didn’t think about it, that time. That’s when it’s yours.`,
    `Better. *He has gone back to work, and he’s smiling at a wall.* Much better.`,
  ],
  late: [
    `You lie down there. That side’s out of the wind. I was only going to be standing here anyway.`,
    `There’s a pot on. *There’s always a pot on.* I’ll knock when it’s ready. You’ll know it’s me.`,
  ],
  early: [
    `Morning. *He’s been there an hour, and he has moved so that the sun will get to you first.* There’s porridge.`,
    `Frost on the step. I’ve put sand down. You go like a man with a letter, mornings.`,
  ],
};
