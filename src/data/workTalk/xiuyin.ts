import type { WorkWords } from "./types";

// Xiu Yin at work beside you: exact, soft, correcting herself, and much funnier than she believes.
export const WORK_TALK_XIUYIN: WorkWords = {
  id: "xiuyin",
  threads: [
    {
      id: "xiuyin_cards",
      title: "Four at cards",
      parts: [
        {
          line: `The laundry has a card game on Thursdays. One of them had a cold, and they asked me. Me. I went. I… mm. I won everything. I came home with nine coppers, a comb and somebody’s apron.`,
          replies: [
            { say: "You counted the cards.", back: `There are only forty. One can’t not. *A small, unhappy stroke of the axe.* They stopped laughing at about the third hand. I could hear it stop. It was like a clock.` },
            { say: "Give the apron back.", back: `I did. I washed it first. And then I remembered that she’s a laundress. I’ve insulted her professionally, and I’ve robbed her.` },
            { say: "Did they ask you again?", back: `They said, “You must come again, miss.” I’ve been examining that sentence since Thursday. “Must” could be two things.` },
          ],
        },
        {
          line: { by: 0, say: [
            `They did ask me again. So I’ve tried not to count. I looked at the ceiling. There were forty-one laths. I won the comb back. Would you teach me how to lose? You must have had to do it at some time.`,
            `The one with the apron says that nobody’s ever washed it so well, and I’m to come back. So I need to learn to lose, and quickly. I’ve no gift for it. Would you teach me? You must have had to do it at some time.`,
            `It was the good kind of “must”. They sent a small boy up with a bun. So I’ve got until Thursday to learn how to lose. I’ve no gift for it. Would you teach me? You must have had to do it at some time.`,
          ] },
          replies: [
            { say: "Throw away your best card.", back: `Away? The best one? *It visibly hurts her.* But then what’s it FOR? …Say it again, more slowly. I’ll shut my eyes.` },
            { say: "Talk while you play.", back: `At the same time? *She tries it on the next three strokes: a stroke, a remark about the weather, a stroke.* The axe has gone into my shoe. It’s only the shoe. I believe it works.` },
            { say: "Play what you like the look of.", back: `By how it LOOKS. *Silence, for a dozen strokes.* I do like the nine of coins. It’s got a friendly arrangement. I’ve never told that to anyone.` },
          ],
        },
        {
          line: `I lost. I lost six hands, and a hairpin. Fat Rong slapped the table and said “Got you, Tower!” They call me Tower. And somebody told a story about a duke’s undergarments. I laughed. Out loud. I had to pretend it was a sneeze.`,
          replies: [
            { say: "What had the duke got on?", back: `It’s more a matter of what was embroidered on them. I can’t… No. *She leans over and puts it into your ear, in eight words, and goes back to work with her neck on fire.*` },
            { say: "How did it feel, losing?", back: `Loud. *She considers it further.* Warm. When you win, everybody looks at the cards. When you lose they look at you. I’d never have expected that to be the better one.` },
          ],
        },
        {
          line: `I’ve found something out. I looked at the backs of the cards. There’s a little nick on each of the generals, and a bent corner on the ladies. They’ve been cheating, all of them, since before I came. Every week, for nineteen years, all four at once.`,
          replies: [
            { say: "Then nobody’s cheating.", back: `That’s it exactly! It balances! It’s the most beautiful system I’ve ever… *She has put down the axe so as to use both hands.* And I walked into the middle of it and was HONEST. They must have been so confused.` },
            { say: "What will you do?", back: `I’ve bent one. The nine of coins, at the top left. I did it under the table, and Fat Rong saw me. *She’s glowing.* She didn’t say a word. She pushed the buns over to my side.` },
          ],
        },
      ],
    },
    {
      id: "xiuyin_answer",
      title: "Somebody answers",
      parts: [
        {
          line: `I play four bars at my window before I sleep. Only four. And for the last week, somebody down the mountain has played me the fourth one back. Mm. Not well. I’ve been lying awake over it.`,
          replies: [
            { say: "An admirer.", back: `With that sense of pitch? *But she’s gone slightly pink.* It isn’t a flute. It isn’t anything I know. There’s a good deal of air in it, and a sort of flap.` },
            { say: "An echo.", back: `I thought so. I tried an echo’s arithmetic on it. It would have to be an echo that had stopped to think. And it goes wrong in a different place every night.` },
            { say: "Play something harder.", back: `As a test? *She looks at you sideways.* That’s not kind. I had a five-bar thing with a skip in it. I’d almost talked myself out of it. Thank you.` },
          ],
        },
        {
          line: { by: 0, say: [
            `My admirer’s learned a second bar. If that’s what he is. He takes a run at it. There’s a breath, and a flap, and then he throws himself at the high note like a man jumping a ditch. I’ve started leaving him longer to get ready.`,
            `The echo has learned a second bar. Echoes don’t. There’s a breath, and a flap, and then it throws itself at the high note like a man jumping a ditch. I’ve started leaving it longer to get ready.`,
            `I played him the one with the skip in it. There was a silence. Then a breath, and a flap, and he threw himself at it like a man jumping a ditch. He fell in. He tried it fourteen times. I’ve never been so ashamed.`,
          ] },
          replies: [
            { say: "Go and find him.", back: `Down there? In the dark, and say what? *She counts to three.* I’ve written an opening. “Good evening. I believe that you’re flat.” I don’t think I’ll use it.` },
            { say: "Leave the mystery alone.", back: `I’d like to. I’m not made for it. I’ve taken bearings. From two windows. *She produces the drawing. Where the lines cross she has put, very lightly, a question mark with a little hat on.*` },
          ],
        },
        {
          line: `I’ve found him. It’s Uncle Gou, who takes the night carts down. He hasn’t any front teeth. He whistles through the place. I stood behind a hedge. He got the skip, {name}. He got it, and he did a little dance, with the bucket.`,
          replies: [
            { say: "Did you say hello?", back: `I was going to. Then he spoke to the mule. He said, “She’s coming on, that lass at the window. Took her long enough.” *Her voice gives way.* He thinks that he’s teaching ME.` },
            { say: "The night-soil man!", back: `Yes. I’ve had letters from three academies about my phrasing. *She’s smiling at the ground.* None of them ever got up a hill at two in the morning to hear the end of it.` },
          ],
        },
        {
          line: `I went down to the gate last night, and I said good evening. I’d thought of nothing after that. He took off his hat and he said, “You rush your third bar, miss.” And he’s right. I do. I’ve rushed it for ten years.`,
          replies: [
            { say: "What did you say?", back: `“Thank you, Uncle.” And he said, “You’ll get there.” *She wipes her eyes on her cuff and leaves sawdust on them.* I’ve got a lesson on Friday. I’m to bring my own bucket to sit on.` },
            { say: "Why does he do it?", back: `I asked. He says it’s a long dark road, and nobody talks to the cart. *For a few strokes there’s only the axe.* I’ve moved my four bars. I play them later now. When he gets to the bad corner.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Lay your palm there. That’s its slow side. It’ll want to fall this way, and be… mm. Dignified about it.`,
    `Eighty-one rings, and a narrow one at forty. That was a dry year. It got over it. I find that very encouraging.`,
    `You strike slightly late. Please don’t correct it. I’ve got used to it. I’ve put it in the timing.`,
    `Knots are only where it once had an arm out. People will cut round them. I like to see what it was reaching for.`,
    `Stand on this side. No, nearer. For safety. …Mm. That’s safer than it needs to be. Stay there, though.`,
  ],
  crafts: {
    mining: `It’s hollow, about two feet in. Hear it? It goes up at the end, like somebody asking a question. Do let’s answer.`,
    scribing: `You’ve left out a stroke. It’s a better character without it. I’m going to pretend I haven’t seen.`,
    foraging: `I know the name of this in four languages, and I’d never touched one. It’s furry. Nobody put that in the books.`,
    alchemy: `Your bubbles have fallen into threes. Don’t stir yet. Let them finish the phrase.`,
    cooking: `I follow the recipe exactly, and it comes out as a recipe. Grandmother says you’ve got to insult it a little.`,
    forging: `You’re a quarter-tone above the anvil. I’m saying it only because it’s lovely. It’s lovely. Keep going.`,
    fishing: `Nobody expects one to talk. I can’t think why I ever wasted my time on parties.`,
    hunting: `There’s a hare behind that stone. I’m not going to say which stone. Mm. I’ve looked at it, haven’t I?`,
    farming: `I’ve ruled a line for the beans. Yao Ling came and spoke to them, and now they’re going round it on purpose.`,
  },
  find: [
    `Oh. That’s… mm. Would you hold it up? I’d like to look at your face and at it. In that order.`,
    `One in nine hundred. I’ve just worked it out. Don’t move, I’m going to work it out again.`,
    `I dropped my pen. I never drop my pen. Look what you’ve got in your hand!`,
  ],
  level: [
    `That was cleaner. By about a hair. I don’t suppose that anybody else would hear it. I heard it.`,
    `Precise term: improvement. Imprecise term: I clapped. It was a small one. You were looking the other way.`,
    `I’ve been keeping a graph of you. It’s just gone off the top. I’ll have to glue on another sheet.`,
  ],
  late: [
    `It’s the third bell. I ought to say that we should sleep. I’ve said it now. Would you pass the lamp?`,
    `You’ve hummed the same bar for an hour. It isn’t a complaint. I’ve been putting a part underneath.`,
  ],
  early: [
    `Good morning. I’ve been practising that since I got up. It came out higher than I’d planned.`,
    `Nobody else is awake. It’s my favourite number of people. Mm. With you, I mean. It’s still that number.`,
  ],
};
