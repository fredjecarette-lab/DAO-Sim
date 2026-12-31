import type { WorkWords } from "./types";

// Su Tang at work beside you: she's only come to bring the tea, and she hasn't put it down yet.
export const WORK_TALK_SUTANG: WorkWords = {
  id: "sutang",
  threads: [
    {
      id: "sutang_letters",
      title: "Both ends of a letter",
      parts: [
        {
          line: `The gate guard’s run dry. He’s asked me to write to his laundry girl for him, just the once, he can do the signature. So I’ve put, “Your arms are like good bread.” Between you and me, I’m quite pleased with it.`,
          replies: [
            { say: "Will she like that?", back: `Who wouldn’t? Warm, useful, everybody’s glad when it turns up. I’d go weak at the knees. I’ve told him he’s to look at her arms first, mind, in case.` },
            { say: "Shouldn’t he write it himself?", back: `He TRIED! It said “Dear Miss, I saw you Tuesday,” and then there was a hole where he’d rubbed it out. He’s been on that one sentence since the thaw. I’m only giving him a push.` },
            { say: "“Good bread”?", back: `What’s wrong with bread? You’d put “moonlit jade”, I suppose. Nobody ever got up early for moonlit jade. *She mutters it over again.* It’s staying in.` },
          ],
        },
        {
          line: { by: 0, say: [
            `She DID like it! She liked it so much she brought it round the back to ask me what to say to it. So I’ve answered it. I’m on both ends, Sect Master! I’m having the loveliest romance, and I’m not even in it!`,
            `I told him what you said, that it ought to be him, and he looked at me like a cow at a gate. And then SHE turned up! With my own letter in her apron, wanting to know how you answer one! I’m on both ends, Sect Master!`,
            `The bread WORKED. She’s had it read to her four times. By me! She brought it round the back in her apron, and would I help her put something in return? I’m on both ends, Sect Master! I’m writing to myself!`,
          ] },
          replies: [
            { say: "What did you answer?", back: `“Dear Sir, so is your letter. I’ve kept it in the airing cupboard.” I thought about it all through the washing-up. And then I went and sat down as him, and opened it, and I got butterflies! I’d only just WRITTEN it!` },
            { say: "This will end badly.", back: `That’s what they say about everything good. They said it about noodles. *A pause in which she plainly tries to think of how it could end.* ...I’ll just do the one more.` },
          ],
        },
        {
          line: `We’ve had a quarrel. Me and me. He wrote that he’d wait for ever, and she wrote back that “for ever” comes easy to a man who’s late with his sheets. And now neither of me will say sorry.`,
          replies: [
            { say: "Which of you is right?", back: `She is! No, he is, he was only trying to be nice. No, but she’s had a long day. *She flings up her hands.* I had a row in the pantry last night. All by myself. Cook came in with a rolling pin to see who it was.` },
            { say: "Make one of you give in.", back: `I can’t MAKE him! He’s got his pride! *She stops, and hears it.* Oh, no. I’ve gone peculiar, haven’t I? I’ve gone and taken sides in my own handwriting.` },
            { say: "They’ve never quarrelled at all.", back: `No. They still nod at each other over the sheets. They’re perfectly happy. They’ve no idea that they’re not speaking. *She sinks down on the nearest thing.* I’ve got to tell them, haven’t I?` },
          ],
        },
        {
          line: `I told them. I sat the pair of them down at the counter with a pot between them, and I said, it was all me, both of you were me, I’m very sorry, now talk. And they sat there for an HOUR. Not one word!`,
          replies: [
            { say: "And then?", back: `Then he says, “Your arms aren’t like bread.” I could’ve crawled in the oven. And he says, “They’re just arms. I like them.” And she went like a beetroot, and moved her cup up next to his. ALL that work, Sect Master! I’d done them SIMILES!` },
            { say: "Will you miss it?", back: `A bit. I’d got fond of him, the one I made up. He noticed things. He’d put, “I see that you’ve moved the lamp.” *She’s suddenly terribly busy.* I don’t know where I got him from. Don’t look at me. Look at what you’re doing.` },
          ],
        },
      ],
    },
    {
      id: "sutang_radish",
      title: "The Golden Radish",
      parts: [
        {
          line: `I’m to judge the Golden Radish! It’s the pickle prize, down at Lower Bell. The same old widow’s won it nineteen years running, and this time they want somebody from outside, who can be trusted with something delicate. ME!`,
          replies: [
            { say: "What’s the delicate thing?", back: `Her pickles are horrible! Everybody knows it! Only the first year she’d just lost her husband, right, and she looked so small. So they gave it to her. And then how do you STOP? It’s been nineteen years, and she’s got a shelf.` },
            { say: "You’ll be bribed.", back: `D’you think so? *Her whole face lights up.* I’ve never been worth bribing. I’ve always been who you gave it to, to give to somebody else. I’m going to be so incorruptible. I’m going to make them really work at it.` },
          ],
        },
        {
          line: `I’ve had four jars, a ham and a hat. They’re not bribes, they say, they’re “samples”. I said, what’s the hat a sample of? And he said, “My wife.” She came and got it back. We had tea. She does a lovely ginger root.`,
          replies: [
            { say: "And the widow? What did she send?", back: `Nothing! Not so much as a note! That’s a woman who’s sure of herself. Or else... *She taps her teeth.* It’s funny, that. Nineteen years. You’d send a card.` },
            { say: "Who’s going to win?", back: `The ginger root! Easily! I nearly saw my own future. But if I give it to the ginger, somebody’s got to look at Widow Meng’s face. And that’s why they sent for a stranger, isn’t it? They’ve hired me to be the rat.` },
            { say: "I hope you gave back the ham.", back: `Course I did! I gave it to Ah Mi to give back. *She considers.* I didn’t see it go. I’ll ask. I won’t ask at dinner-time.` },
          ],
        },
        {
          line: `She came to see me. Widow Meng. At midnight, with a shawl over her head. And she got hold of my arm and said, “Girl. For pity’s sake. Don’t give it to me again.” She KNOWS, Sect Master! She’s always known!`,
          replies: [
            { say: "Then why does she enter?", back: `They come and carry her jar for her! With a band! She’s been trying to lose for nineteen years. She’s put in soap. One year she put in a CANDLE. “What’s a woman got to DO?” she said to me. They told her it was very bold.` },
            { say: "She could tell them.", back: `So could they! That’s what gets me! There’s a whole village down there being kind at an old woman, and she’s being kind back, and nobody’s had a nice pickle since I was in plaits. *She wipes her eyes.* It’s the soap. I keep thinking about the soap.` },
          ],
        },
        {
          line: `I did it! I stood up on the cart, with everybody looking, and I tasted hers, and I said, “That is the worst thing I’ve ever had in my mouth.” You could’ve heard a pea drop. And Widow Meng stood up, and she took a BOW.`,
          replies: [
            { say: "What did the village do?", back: `They all breathed out. All of them, at once, it blew the bunting about. And then somebody started to laugh, and it was her. She’d got her head on the ginger lady’s shoulder. “The CANDLE!” she kept on saying. “You ATE it!”` },
            { say: "So who’s judging next year?", back: `She is! For life! She’s the only one in the valley who’s sure to be honest. She’s failed eight of them already, and it’s only spring. *She pulls something out of her apron.* I got a prize as well. It’s a very small radish. It says “RAT”.` },
            { say: "Were you frightened?", back: `I was so frightened that I shut my eyes. *Flat, for a second.* I’ve said nice things to people’s faces all my life, and the other thing round the back. I’d never once done it the right way round.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Taste that. No, taste it, don’t look at it. If you look at it, it knows.`,
    `They say you shouldn’t cook when you’re cross. They’re wrong. It’s the only way to get the lumps out.`,
    `The secret’s a pinch of sugar. Don’t tell anyone. I’ve told four people today, and I’m running out of people not to tell.`,
    `I always do one spoonful over. Somebody always comes. If nobody comes, it’s me.`,
    `Mind your sleeve! I like that sleeve. I’ve been washing round the same stain on it since we met.`,
  ],
  crafts: {
    foraging: `That’s mint, that’s nearly mint, and that’s a caterpillar. I’ve sold all three. Only one of them complained.`,
    mining: `It’s ever so quiet down here. *She lasts about four breaths.* I don’t like it. I’m going to tell you about the cook’s sister.`,
    logging: `I’ll hold this end, and you do the hitting, and if it falls on me, everything I know dies with me, and you’ll be SORRY.`,
    hunting: `Shh! There! No, that’s a bush. Shh! ...It’s the same bush. I think I might be better at people.`,
    fishing: `You’re not allowed to talk? For how long? Who says? Have the fish said?`,
    farming: `I’ve been telling the cabbages who’s courting. They’ve come on a treat. Look at that one, she’s all ears.`,
    alchemy: `So it’s soup, only if you get it wrong you go blue. I can do that. Hand me the big spoon and stand back a bit.`,
    forging: `It’s HOT in here! I love it! It’s like the kitchen, only nobody wants anything on toast.`,
    scribing: `You’ve got lovely writing, Sect Master. Mine looks like something ran across it. But I’ve been paid for mine.`,
  },
  find: [
    `Where did THAT come from? No, really, where? Because they’ll ask me, and I’m going to need a better story than “the ground”.`,
    `Ooh! That’s worth thirty cups! That’s worth forty! Put it in my apron, quick, and look bored.`,
    `They say that if you find one of those you’ve got to kiss somebody. They do! I’ve just heard them say it.`,
  ],
  level: [
    `You’ve got better at that! I saw it! I’m telling everyone. I’m telling Cook first, because she had money on it.`,
    `Look at you go! I dropped a biscuit watching. That’s the highest praise I’ve got.`,
    `There, that’s it, that’s how the good ones do it. I’ve watched a lot of good ones. I had to hold their coats.`,
  ],
  late: [
    `There’s only us up. And the bread. It’s the best bit of the night, this, when everyone’s been fed and nobody’s hungry yet.`,
    `If I nod off, don’t move me. Just put something under my head. Not the dough. I’ve done that.`,
  ],
  early: [
    `I’ve been up since the stoves. I’ve got three bits of news, two buns and a stitch. Which do you want first?`,
    `Don’t talk yet. Drink that. All of it. There, now you’ve got a face again. Good morning!`,
  ],
};
