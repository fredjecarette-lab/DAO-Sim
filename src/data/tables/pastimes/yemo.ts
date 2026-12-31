import type { PastimeWords } from "../friends/types";

// Empress Ye Mo: a guqin in the broom cupboard, where no one can applaud. She taught herself a hundred years ago and has
// told nobody. She plays a phrase, you hand it back.
export const PASTIME_YEMO: PastimeWords = {
  kind: "music",
  title: "No Audience",
  place: "The broom cupboard, door shut",
  start: [
    `In, quick, and pull the door to. Mind the bucket. If anybody hears me play, they’ll applaud, and then I’ll have to stop. I’ll do a bit, and you do it back.`,
    `It’s got five strings and a crack in it. I found it behind the mops. I’ve got nine good ones upstairs, with pearls on, and I can’t hit a note on any of them.`,
    `I’ve had musicians in all evening being excellent at me. I want something with a mistake in it. Budge up, darling. Your knee’s in the soap.`,
    `Short to begin with. Then longer. And when it gets to the last note I’ll leave it to you. You know how I am about endings.`,
  ],
  mid: [
    `That again, and one more on top. You’ve got it. How annoying.`,
    `Don’t look at my hands. The left one’s guessing.`,
    `Shh. Footsteps. ...Only a duke. Go on.`,
    `Oh, you leaned on that one! I’d never thought of leaning.`,
    `The fourth string’s a gossip. Don’t encourage it.`,
    `Nearly there. I’m not going to look. You finish it.`,
    `Was that you, or was it the bucket? I liked it.`,
  ],
  splendid: [
    `*She doesn’t move until the string has quite stopped.* You gave me every one of them back, and then you put an end on it. Just like that. I’d been ready to run. My hand’s on the door, look.`,
    `Do you hear? Nobody’s clapping. *She lets out her breath and leans her head on the mops.* I’ve been given operas, villain. I’ve been given an orchestra, once, with the players still in it. I’d like to keep that one, please.`,
    `All of it! Not a hair wrong! I wanted to be clever about it, and I can’t think of a thing. How dreadful. Play me the last note again. No. Don’t. I’ve got it.`,
  ],
  fair: [
    `There was a bit in the middle where we were both lost, and I could hear you being lost in the same place as me. It was the nicest part.`,
    `That’ll do. It’s got a limp, and it knows where it’s going. I’ve signed peace treaties that couldn’t say as much.`,
    `You dropped two. I dropped one, and I coughed so that you shouldn’t notice. You noticed. You played louder. What nice manners you have in a cupboard.`,
  ],
  poor: [
    `*It’s some time before she can get her face out of your shoulder.* That was the sound the old emperor made when he sat on the hedgehog! Oh, do it again. Can you do it again? I want to know how it’s MADE.`,
    `Well, we’ve killed it. It was quick. *She lays a duster over the guqin, with respect.* I shall say that it was the drains. Minister Gao will be so interested. Stay here a bit, darling. Nobody’s looking for us.`,
  ],
  talks: [
    {
      id: "yemo_p_teacher",
      line: `I taught myself. Out of a book, for children. “The Little Cat Goes Up the Stair.” I’d sit in here with it, on that bucket, after the late council. I’ve got as far as the little cat’s coming down again, and it’s taken me a century.`,
      replies: [
        {
          say: "Why not have lessons?",
          back: `They’d have said that I was brilliant. On the first day. They’d have wept. *She plucks the cat’s first step, and frowns, and does it again.* One can’t get any better, you see, once one’s been told that one’s perfect. It’s how the last man ended up.`,
          later: `I’ve got the little cat down off the stair. The whole of it! I looked round to tell someone, and there was a mop. So I’ve come all the way here to tell you.`,
        },
        { say: "Play me the little cat.", back: `*She does. It goes up one step at a time, very carefully, and gets a paw stuck.* She always does that. It’s bar nine. I used to think it was me, and then I thought, no, it’s the cat. She doesn’t like that stair.` },
      ],
    },
    {
      id: "yemo_p_stool",
      line: `There used to be only the one stool in here. I had the second put in the week after you first sat in the soap. The carpenter asked what it was for, and I said, “Storage.” He’s made it with a very comfortable seat, for storage.`,
      replies: [
        { say: "I’d have sat in the soap.", back: `I know you would. That’s why there had to be a stool. *She’s tuning a string that was in tune.* I’ve a throne, a daybed, and a hall that seats two thousand. I’ve never before gone and got a thing because someone in particular would need somewhere to put himself.` },
        { say: "What if someone finds it?", back: `Two stools, in a cupboard, facing each other? *It hasn’t struck her before. She goes slowly pink.* They’ll think that I’m having somebody interrogated in here. ...Darling, let them. It’s so much less embarrassing.` },
      ],
    },
    {
      id: "yemo_p_maid",
      line: `One of the maids knows. She came for the broom last week, and she opened the door, and there I was with my tongue out, doing scales. We looked at each other. She said, “Sorry, Majesty, wrong cupboard,” and she shut it again, ever so gently.`,
      replies: [
        {
          say: "What happened to her?",
          back: `Nothing! That’s what’s so extraordinary. She hasn’t told a soul. There’s only been a cushion. It’s appeared. On the bucket. *She pats it.* It’s been stuffed with an old stocking. It’s the first thing I ever sat on that wasn’t an opinion.`,
          later: `She’s left a candle end in there as well, my maid. And a biscuit. I put a pair of gloves on the hook for her. Neither of us has said a word. I’ve had alliances that were a good deal less solid.`,
        },
        { say: "Are you sure it was wrong?", back: `It’s the only broom cupboard on that floor. *Slowly.* She’d have had to sweep the whole of the east stair without... She did it with her APRON. I saw her. I thought that it was a new method. Oh, that good girl.` },
      ],
    },
    {
      id: "yemo_p_requests",
      line: `Do you know what musicians do when they think I’m bored? They get FASTER. All of them. I’ve sat through funerals that finished in a gallop. I’ve never had the heart to say that it’s only my face. It’s how it hangs.`,
      replies: [
        { say: "What do you do when you’re not?", back: `When I’m not bored? I don’t know, darling, I’m generally too busy. *She catches you looking at her, and puts up a hand to feel her own mouth.* Is it doing something? What’s it doing? Don’t tell me. I’ll only start managing it.` },
        { say: "I like how it hangs.", back: `*Two wrong notes, one after the other, on two different strings.* You can’t say that to a person who’s holding something. *She starts the phrase again from the beginning. It’s a good deal slower.*` },
      ],
    },
    {
      id: "yemo_p_close",
      night: true,
      line: `The candle’s gone out. Don’t light it. I know where everything is in here: mops, bucket, soap, you. *There’s the creak of a stool, and a rustle, and then a good deal less room than there was.* Give me your hand, and I’ll put it on the strings.`,
      replies: [
        { say: "Those aren’t the strings.", back: `Aren’t they? How careless of me. *She’s laughing without any sound, you can feel it all down your arm.* That’s a rib, I believe. It’s got a very nice tone. Do be quiet, villain, there’s a sentry. He’ll think it’s mice.` },
        { say: "Play it with one hand each.", back: `*It takes three tries to find the first note, and she’s breathing in your collar the whole way along.* The little cat goes up the stair. There. She’s never got to the top so nicely. *Her other hand hasn’t let go of you.* I don’t believe that I want her to come down.` },
      ],
    },
  ],
};
