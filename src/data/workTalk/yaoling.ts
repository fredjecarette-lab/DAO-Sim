import type { WorkWords } from "./types";

// Yao Ling at work beside you: barefoot, on first-name terms with everything you are about to pick.
export const WORK_TALK_YAOLING: WorkWords = {
  id: "yaoling",
  threads: [
    {
      id: "yaoling_lodger",
      title: "The lodger",
      parts: [
        {
          line: `Don’t jump, Sunlight. And don’t look at my left ear. There’s a dormouse in my hair. She came on Tuesday, she’s brought a nut with her, and I think she means to stay until spring.`,
          replies: [
            { say: "Does she pay rent?", back: `Half the nut! She pushed it over with her nose. I couldn’t eat it, of course, I knew the tree. I’ve put it on a shelf. I’ve GOT a shelf now, it’s behind the big lotus.` },
            { say: "Put her in a box of hay.", back: `I did ask. I showed her the box. She got in, and turned round once, and looked at me. You know how Gu Wen looks at soup? So she’s back. The box is very nice. I sat in it myself.` },
            { say: "Which ear did you say?", back: `LEFT! Shh! There, by the curl. If you put your finger ever so close you can feel her breathing. *Neither of you moves for a while.* That’s about once a minute. Isn’t it lovely, having somebody be so slow?` },
          ],
        },
        {
          line: { by: 0, say: [
            `My lodger’s paid up until the thaw, so I can’t say anything, but I’ve had to give up spinning round. And running. And I laughed at breakfast and a small voice said “tk”. Sunlight, I’ve been told off by something that’s ASLEEP.`,
            `I’ve moved the box of hay on to my pillow, in case she changes her mind. She hasn’t. And I can’t spin round any more, or run, and I laughed at breakfast and a small voice said “tk”. I’ve been told off by something that’s ASLEEP.`,
            `She does breathe slower when you’re about. I counted. But I can’t spin round any more, or run, and I laughed at breakfast and a small voice said “tk”. Sunlight, I’ve been told off by something that’s ASLEEP.`,
          ] },
          replies: [
            { say: "Teach me to laugh quietly.", back: `You do it down your nose. Watch Xiu Yin. *She tries it, goes purple, and has to sit down in the grass with both hands over her mouth.* No. I haven’t got the nose for it.` },
            { say: "You look very stately.", back: `Do I? Shen Lian said so too. She asked if I was sickening for something. I went down the big stairs like THIS. *She glides three paces, chin up, and walks into a post.* She didn’t wake, though!` },
          ],
        },
        {
          line: `There are three of them now. Word must have got about. The new ones are both called Uncle, I don’t know why, they just looked it. One of them talks in his sleep. It’s mostly about a wall.`,
          replies: [
            { say: "What about the wall?", back: `There’s something behind it, and he’s nearly there! He’s been nearly there for four nights. I lie awake. I’m so worried for him, Sunlight. I think it might be cheese.` },
            { say: "You’ll run out of hair.", back: `*She holds out a long green handful and looks at it with new interest.* I never thought what it was for. Everybody says it’s pretty. Nobody’s ever said, “That’d sleep six.”` },
          ],
        },
        {
          line: `They’ve gone. It was warm this morning, and I woke up, and my head was so light. They’d tidied. All the bits of nut were in one heap on the shelf. I’ve been spinning round since breakfast, and it isn’t as good as I remembered.`,
          replies: [
            { say: "They’ll be back with the frost.", back: `Those ones? They only have about four winters. *She stops, and doesn’t say how she knows.* Well. Then I’ll keep the shelf up. Somebody will want it. It’s got a very good view of your ear.` },
            { say: "Come here. Sleep on my arm.", back: `*She looks at the arm, and all round it, like somebody taking a room.* Is it warm in the mornings? Does it talk in its sleep? *A great contented sigh.* I’ve brought half a nut.` },
            { say: "Did Uncle get past the wall?", back: `He did! Last night! He said, “Oh, it’s YOU,” in such a pleased voice. And then he just breathed. *She wipes her eyes with a dock leaf.* So it wasn’t cheese.` },
          ],
        },
      ],
    },
    {
      id: "yaoling_form",
      title: "The gate steward’s form",
      parts: [
        {
          line: `I’ve got a FORM! The gate steward’s counting everybody. It’s ever so nice, there are boxes. I’ve done my name. But it wants my age, and there’s only room for two numbers, and I’ve got three.`,
          replies: [
            { say: "Write the last one very small.", back: `Outside? On the edge? *She does it with her tongue between her teeth.* Now it looks as if I’m thirty, and something’s hatching. I like that. He’ll think that I’ve got plans.` },
            { say: "Put “ripe”.", back: `Ripe! *She writes it at once.* That’s the best thing anybody’s ever called me. It isn’t even too old. It’s the day before you’d make jam.` },
            { say: "Ask him for another box.", back: `I did. I went all the way down. He said that nobody’s ever needed one. He looked so sad about it! So we drew it together, with a ruler. He let me do the corner.` },
          ],
        },
        {
          line: `The next one’s “Kind”. There’s human, and there’s beast, and there’s spirit, and it says tick ONE. Which would you do? I’ve got a thumb. But I’ve also got a stalk, if you know where to look.`,
          replies: [
            { say: "Tick all three.", back: `Then he’ll count me three times! There’ll be too much rice! *A pause, and then very innocently.* Would there be too much rice, Sunlight? Would there be, say, two extra buns?` },
            { say: "Spirit. Obviously.", back: `Mm. That’s what I put, first. But spirits have a different table at the feast, with candles. I don’t want the candles. I want to sit by whoever’s got the dumplings. I rubbed it out.` },
            { say: "Write “mushroom”.", back: `Mushroom! There’s no box for it. There never is! I went round all the forms on his desk. No moss either, and there’s a great deal of moss up here. It must feel dreadful.` },
          ],
        },
        {
          line: `I’m stuck on “Family”. It’s a long line. It must be for people who’ve got a lot. I had a cliff. I put “cliff” and it looked so silly that I turned the paper over and did some weeding.`,
          replies: [
            { say: "Put Shen Lian.", back: `Can I? She only pulled me out of the ground. Oh, well, I suppose somebody has to, with everyone. *She writes it, and draws a leaf round it. It goes over into the next line.*` },
            { say: "Put me.", back: `As what? *Her pencil’s in the air. She’s gone very pink, and there’s a small white flower doing its best to open behind her ear.* No, don’t tell me. I’ll just put you. I’ll put you in big.` },
            { say: "Put all of us. Write small.", back: `All of you? *She counts on her fingers, and then on yours.* It’ll go right off the edge. I’ll have to do it on the back. Do you suppose they ever look on the back?` },
          ],
        },
        {
          line: { by: 2, say: [
            `I handed my form in! And Shen Lian saw it. She read the line that said “Family”, and she said I’d spelt her wrong, and she had to go and look at a jar. And it’s come back, with a stamp. Look what he’s put for “Kind”!`,
            `I handed my form in! The steward got as far as the line where I’d put you, in big, and he coughed, and he fetched the good ink. And now it’s come back, with a stamp. Look what he’s put for “Kind”!`,
            `I handed my form in! I’d done all of you, down the back and up one side, and he read out every name to see if they were spelt right. And it’s come back, with a stamp. Look what he’s put for “Kind”!`,
          ] },
          replies: [
            { say: "“Neighbour.” Well, well.", back: `He made a box for it! He ruled it himself! *She’s holding the paper by the corners, as if it were wet.* He says there were nineteen other people who hadn’t fitted, and they’ve all gone in there with me. Nineteen, Sunlight!` },
            { say: "And your occupation?", back: `I’d forgotten that one! So he’s filled it in. “Goes about.” *She reads it over again, terribly proud.* It’s true, I do. I didn’t know you could get paid.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Not that row, Sunlight, they’re talking. We’ll do the turnips. The turnips never mind being interrupted.`,
    `Press the soil down with your heel. As if you were shutting a door on somebody asleep.`,
    `That one isn’t a weed. He’s only come to the wrong party. Put him by the wall, and give him a drink.`,
    `Oh, you’ve got it all under your nails! Good. That’s where it likes to be. Don’t you dare scrub.`,
    `This one asked if you’d do the watering. She says I chatter. I’m not hurt! I’m a bit hurt.`,
  ],
  crafts: {
    foraging: `Ask first, then count to three. If nobody says no, you may have two leaves and not the middle. I was a middle once.`,
    logging: `I’ve had a word with this one, and he’s ready. He says to mind the squirrel, and he’d like to be a table.`,
    hunting: `I’ll wait here and look the other way, Sunlight. I’m not cross. I only knew his mother.`,
    fishing: `Put your feet in as well! How are they to know that you’re friendly, if all they ever see is a hook?`,
    alchemy: `Mm-hm, that’s my third cousin going in. No, stir, stir! She’s been looking forward to it. She always wanted to be somebody’s good night’s sleep.`,
    cooking: `I taste of almonds, did I ever tell you? Somebody licked the spoon after I’d been in the bath. We don’t discuss it.`,
    mining: `It’s so quiet in here. Stones only say one word a year. I’ve been waiting to hear the end of this one’s sentence since spring.`,
    forging: `I’ll just stand over by the door. I’m quite dry this time of year, and that was a spark, Sunlight. That was a SPARK!`,
  },
  find: [
    `Ooh! How long have YOU been sitting there not saying anything? Sunlight, look, look, somebody was hiding!`,
    `That’s a rare one! She says she only came out to see what the noise was. It was us!`,
    `Hold it up to the light. Mm-hm. I haven’t seen one of those since there was a forest here.`,
  ],
  level: [
    `You’ve put on a ring! Inside, I mean, like a tree. I heard it go. Did it tickle?`,
    `You did that without thinking, Sunlight! That’s when it’s got down to the roots. You can stop watering it now.`,
    `Better than last week! And last week I told the beans about you, so now I’ve got to go and tell them again.`,
  ],
  late: [
    `Everything’s shut its petals but us. Shh. If you breathe slowly, you can hear the cabbages.`,
    `You’re drooping, Sunlight. When I droop, Shen Lian puts me in a bucket. I could find you a bucket.`,
  ],
  early: [
    `Good morning, good morning! No, that was to the moss. Good morning, YOU. You’ve still got the pillow on your cheek.`,
    `Put your hand on the grass, quick, before the sun gets it. That’s what I had for breakfast for two hundred years.`,
  ],
};
