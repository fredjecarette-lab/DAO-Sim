import type { PastimeWords } from "../friends/types";

// Saintess Xing Lan: the stars that the old charts marked “of no consequence”, joined up at last, and given to people.
export const PASTIME_XINGLAN: PastimeWords = {
  kind: "study",
  title: "The Spare Stars",
  place: "The tower roof, on a blanket",
  start: [
    "There are nine thousand stars that nobody ever joined up. They’re down on the charts as “of no consequence”. Lie here. I’ll show you one, and you do it after me.",
    "Tonight’s is for Cook Wan. It’s got a ladle in it. Watch my finger, and don’t watch anything else of mine, Sect Master, or we’ll get her elbow wrong.",
    "I’ve brought the blanket, and the hazelnuts, and some very cheap stars. Are you comfortable? That’s my arm. No, leave it, I wasn’t using it.",
    "All the best ones went to men with swords. So we’ll have to make do with the little ones, for people who had something on the stove.",
  ],
  mid: [
    "That one, and now the faint one next to it.",
    "Don’t skip him! He’s been waiting for ages.",
    "Left a bit. No, the sky’s left.",
    "That’s her elbow. You’re doing her elbow!",
    "I’m not helping. I’m only breathing in a certain direction.",
    "Quick, before that cloud sits on the rest.",
    "If you get lost, go back to the kettle.",
  ],
  splendid: [
    "Every star in its turn, and you never looked at the paper! There she is. She’ll be going round up there for ever now, looking for the big spoon.",
    "You did it in one breath. I’ve seen Grand Astrologers have to go and lie down after five. *She’s already inking it in, with the tip of her tongue out.* There. That’s official. That’s Heaven.",
    "Oh, it LOOKS like him! It’s got the ears! Come here, come and look from where I am. No, right here. You’ll have to put your head on mine.",
  ],
  fair: [
    "It’s a little bit fat on the one side. Well, so’s he! I’m putting it in just as it is, and nobody’s to say anything at supper.",
    "You left out a star, and it’s given her a limp. She’s got one, though, in wet weather. Did you know that? I don’t believe you did.",
    "We’ll call that a side view. *She turns the chart round, and round again, with her cheek against your shoulder.* From underneath. In a wind.",
  ],
  poor: [
    "I think that’s a chair, Sect Master. It may be a crab. We’ll file it under Furniture, and have another go when that cloud’s moved.",
    "No, that’s nobody. That’s nobody I’ve ever met. *She’s laughing so much that the blanket’s shaking.* He’s got his foot in his EAR!",
  ],
  talks: [
    {
      id: "xinglan_p_consequence",
      line: "Do you see that tiny one, just off the end of the roof? He’s down as “of no consequence”. I found out who wrote it. It was me. I was about a hundred, and I was in a hurry, and I wanted my supper.",
      replies: [
        {
          say: "You could apologise to it.",
          back: "I have! I did it out loud, and I took my hat off. *She waves to it, just with the fingers.* It’s seven times as big as our sun, did you know? It’s only that it’s never made a fuss.",
          later: "I’ve been back through my “no consequences”, and there are four hundred and twelve. I’m doing three apologies a night. Rou thinks that I’m praying.",
        },
        { say: "What was for supper?", back: "Noodles. I remember them! With an egg. *She rolls over on to her elbows, delighted.* I’ve forgotten the war that I was charting, and I can tell you about the EGG. I wonder which of them was the consequence." },
      ],
    },
    {
      id: "xinglan_p_whose",
      line: "The lamp-boy asked if he could have one. I said, of course, which? And he looked for such a long time, and he said, “Can I share?” He didn’t want a whole star. He thought that it’d be too much to look after.",
      replies: [
        {
          say: "Who did he share with?",
          back: "Little Shu. He didn’t tell her. He’s made me promise. *She crosses her heart, on the wrong side.* So now she’s got half a star, and she’s going about not knowing. I could hardly pass her the bread.",
          later: "Little Shu came to see me, Sect Master. She wants to know if you can get HALF a star. She’s got somebody in mind. I said that I’d look into it. I had to go and stand in a cupboard.",
        },
        { say: "How do you look after a star?", back: "You go out and check that it’s still there. That’s all it is. He does it every night, in his slippers, and then he comes in and says, “It’s fine.” I’ve started to rather depend on it." },
      ],
    },
    {
      id: "xinglan_p_mother",
      line: "I’ve done my mother. She was hard. I kept making her too tall. I was four, you see, and she went right up to the ceiling. In the end I put in just her hands, and the wheel, and a pot that isn’t finished.",
      replies: [
        {
          say: "Show me where.",
          back: "It’s there. It’s low down, you have to wait for the clouds. *She takes your finger and draws with it, round and round.* There isn’t any chart it’s on. I thought I’d just tell you. Then there’d be two of us who know.",
          later: "It was up last night, for about an hour. The wheel, I mean. You were away. I pointed at it, all the same, in case you were looking.",
        },
        { say: "Leave the pot unfinished.", back: "I was going to. She always said that was the nicest part, while it’s still wet, and it hasn’t made its mind up. *She’s lying very still.* I’d forgotten that she said that. I forgot it until just now, Sect Master!" },
        { say: "She’d think that it was a good likeness.", back: "She’d say, “Who’s that, with the enormous thumbs?” *She holds up her own, against the sky, and shuts one eye.* She was rude about everybody. I got it from her. Mo Qing thinks that I got it from books." },
      ],
    },
    {
      id: "xinglan_p_you",
      line: "I tried to do you. I’ve been at it for a week, and I’ve used up three hundred stars, and it keeps on coming out as something else. On Monday you were a door. On Wednesday you were a sort of bear.",
      replies: [
        {
          say: "What sort of door?",
          back: "Open! It was quite a good one. There was light coming out at the bottom. *She rolls up the chart in rather a hurry.* I’m not showing you. The bear’s better. The bear’s got a nice expression.",
          later: "I’ve finished you, Sect Master. I gave up on the face. You’re one star, that’s all, right over the tower. I looked, and there was one there already, so I only had to write it in.",
        },
        { say: "I’ll be the bear.", back: "You can’t just DECIDE! ...Can you? *She gets the ink out.* Heaven spent ten thousand years telling you what shape you were. Bear. There, I’ve written it down. You’ve got one paw in the Silver River. I think you’re after the fish." },
      ],
    },
    {
      id: "xinglan_p_shooting",
      line: "There! Did you see it? *She has your wrist in both hands.* I used to know them all beforehand. I’d write, “Third bell, north, one,” and then I’d look up, and there it would be, just as if I’d sent for it. It was like having your own post read out to you.",
      replies: [
        {
          say: "Did you make a wish?",
          back: "I forgot! I just went “OH!” I’ve told people about it for hundreds of years, “One makes a wish.” There isn’t TIME! Who’s got one ready? *She stares upwards, frowning.* I’m going to get one ready.",
          later: "I had my wish all prepared, Sect Master, and one came over, right on top of me, and I went “OH!” again. That’s eleven that I’ve wasted. I’m not a bit sorry.",
        },
        { say: "I was looking at you.", back: "You missed it? It went right across! *Then she hears the rest.* ...Oh. Well. *She lies there with her ears going pink in the dark.* What was it like, from there?" },
      ],
    },
  ],
};
