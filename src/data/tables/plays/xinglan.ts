import type { MaidenPlays } from "./types";

/** Xing Lan: once knew every ending; now shuts the stars off and is thrilled not to. */
export const PLAYS_XINGLAN: MaidenPlays = {
  id: "xinglan",
  plays: {
    four: {
      three: ["Three! I didn’t see that! I didn’t see it at all! Isn’t that wonderful? Oh no, I have to stop it.", "That’s three of yours in a line. I’d have named that constellation The Problem."],
      threeHers: ["I’ve got three, look, the Ladle without its handle. Mind the handle, Sect Master.", "One more star and it’s a picture. You’ve got one breath to be brilliant."],
      block: ["You put your thumb right over my star!", "Blocked! I was so sure. I love not being sure. I also hate it."],
      blockHers: ["Eclipse! Sorry. Not very sorry.", "I didn’t foresee that one. I just looked at where you were looking."],
      slip: ["You’d won! It was right there! I had to bite my sleeve!", "I nearly told you. I’m still nearly telling you. It’s gone now, and I’m in agony."],
      plan: ["The middle’s where all the lines cross. It’s true of skies as well.", "If I make two threes with one stone, you can’t cover both. I worked that out just now, with my own head!", "Look at the empty square. No, the one under it. That’s the one that matters."],
    },
    draughts: {
      take: ["There goes a little one. I’d only just given her a name.", "You ate my star! All right. The sky’s got plenty."],
      takeHers: ["Hop! I like the hop. I’d play just for the hop.", "I have to take it, it’s the rule. Heaven used to say that to me, but this is more fun."],
      chain: ["Two hops! You skipped across me like a pond!", "Again?! I never saw the second one coming. I’m going to be saying that all night, and smiling."],
      chainHers: ["One, two, and I didn’t plan it! It was just there! Is this what luck is?", "A shooting star! That’s what that was. Make a wish, you’ll need one."],
      crown: ["Yours can go backwards now. I spent four thousand years wanting to do that.", "A crown! He looks so pleased with himself. Don’t get attached."],
      crownHers: ["She turned round! She’s allowed to turn round! Oh, I’m going to take her everywhere.", "Crowned, and it wasn’t written anywhere. I checked my palms."],
      plan: ["You’ve got to take what’s offered, so I’m offering. I’m trying to keep my face straight. How’s my face?", "Leave somebody at home on the back row. I always forget to. Forget I said that.", "I could count six moves ahead. I’m counting two, and then guessing. It’s delicious."],
    },
    shogi: {
      check: ["My king! He’s got nowhere to... Oh, he has. There. I found it all by myself.", "Check! You came round the dark side of the moon."],
      checkHers: ["Check! Did I say it right? Mo Qing always whispered it.", "Your king’s star is wobbling. I’m not reading it. I’m just pushing it."],
      take: ["Oh, be nice to him. He’s never been away from home.", "He’s changed sides! He looks happier. I know the feeling."],
      takeHers: ["You’re free now. You can go anywhere on the board. It’s a bit frightening at first, and then you find the noodles.", "Come to me, little one. We don’t do destiny here."],
      plan: ["The ones you catch can land anywhere. That’s not a threat, that’s the best thing about the whole game.", "I’m going to take away his squares one by one, like putting out lamps.", "There’s a clever move here. I can smell it. Don’t tell me!"],
    },
    tiles: {
      rare: ["You found us before I did! I’d been saving us! Three points, you thief.", "That was you and me. I hope that you’re putting us somewhere nice."],
      rareHers: ["Us! Look! We were two layers down, under a chrysanthemum, waiting.", "I’ve matched you with me. It took me four thousand years and one peach."],
      stir: ["All the stars out of place at once. I used to have nightmares about this. Now I get to shake the bag.", "No pairs! Quick, scramble the heavens."],
      plan: ["The pretty ones are bait. The cicada’s sitting on something, I know she is. My nose says so, not the stars.", "If you lift that one, I get the one below. I’m only telling you because my face already did."],
    },
    crane: {
      past: ["Past my mark! And I’d no idea! I’d NO idea! Look at my hands, they’re shaking!", "It went where it wanted! Good girl! Oh, whose side am I on?"],
      near: ["One gate! I had both hands over my eyes, and I saw it anyway, through the fingers.", "So close I felt it in my teeth."],
      low: ["Oh! That was more of a comet.", "Down already? Try not thinking. It works for me, now and then, on Thursdays."],
    },
    pitch: {
      in: ["In! What angle was that? Don’t tell me. Tell me later.", "Two! It went in as though it lived there."],
      inHers: ["In! My arm’s read a book!", "Did I do that? I did that! It didn’t do anything I expected, and it went in!"],
      ear: ["The ear! The odds of that are... no. No, I’m not saying it. It’s much prettier without a number.", "Three points through a needle’s eye. Marry somebody else, I’m too jealous."],
      earHers: ["EAR! I was aiming at the lamp!", "Three! Nobody wrote that down for me beforehand. Write it down now, quick."],
      miss: ["It landed somewhere new. I always say that when I drop things.", "You’ve named a spot on the floor. We’ll call it the Fallen Arrow, and people can navigate by it."],
      missHers: ["I calculated that perfectly. I just didn’t throw it perfectly.", "It’s gone behind the clay toad. He’s guarding it now."],
      plan: ["The vase wanders off every time. Like a small planet. I find that I’m rooting for it.", "Two for the mouth, three for an ear. I know what’s sensible. I’ve been sensible for four thousand years."],
    },
  },
  claims: {
    day: [
      { line: "I won, so you have to surprise me. Anything. Now. I’ve shut the stars off and I’ve got my eyes closed. This is the best prize there is, you’ve no idea.", pay: ["Kiss her nose", "Put the toad on her head"], back: "OH! *She has both hands clapped to her face, and is laughing through them.* I didn’t see it! Do it again, and it won’t be the same, will it? It won’t be the same at all!" },
      { line: "The loser lets the winner draw on his arm. I’m going to do a constellation. A new one, that isn’t up there. Hold still, the ink tickles.", pay: ["What’s it called?", "It’s very wobbly"], back: "It’s called The Man Who Lost at Tiles, or whatever it was. *The brush goes on, much more slowly.* It’s for luck. Don’t wash it off till it’s worn off." },
      { line: "My prize is that we go out on the roof, right now, and eat something with our fingers, and you tell me the wrong names for all the stars. I know the right ones. I’m tired of them.", pay: ["That’s the Big Dumpling", "That one’s called Gerald"], back: "Is it? *She leans her whole weight against your side, and looks up.* So it is. How did I never notice? Tell me another." },
    ],
    night: [
      { line: "I’ve won, so I get to not know what happens next. You do it. *She has let her robe slip off one shoulder with her eyes shut, and when she sees your face she goes slowly scarlet.* Which bit was that? Was it the shoulder?", pay: ["It was the shoulder", "I’m not telling you"], back: "Don’t tell me what you’re thinking, either. Show me. I’ve waited four thousand years for somebody I couldn’t read, and you’ve stopped halfway through a sentence." },
      { line: "The winner chooses the constellation, and the loser holds still while she looks for it. Shoulders first. *She has moved the lamp so that it shines on her as well.* That’s so that you’ve something to look at, too.", pay: ["Take your time", "Your hands are cold"], back: "Found it. No, that’s a freckle. *Several moments later.* I’ve lost my place. I’ll have to start again from the top. What a terrible, terrible shame." },
      { line: "I bet myself a ribbon that I’d lose, so I’ve won, and lost the ribbon. It’s in my hair. You’d better take it, {name}. Look at me while you do, and don’t say anything. I want to guess.", pay: ["Say nothing", "Pull the ribbon slowly"], back: "I guess... *Her hair has come down over both your hands.* I’ve stopped guessing. I like this better. Whatever this is about to be." },
    ],
  },
};
