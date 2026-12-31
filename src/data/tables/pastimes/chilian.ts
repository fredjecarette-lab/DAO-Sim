import type { PastimeWords } from "../friends/types";

// Demoness Chi Lian: banned from her own kitchen since the incident with a goose. The goose stayed. She goes back in with you.
export const PASTIME_CHILIAN: PastimeWords = {
  kind: "cook",
  title: "Supper Without Permission",
  place: "The palace kitchen, with the door wedged",
  start: [
    "Shh. Cook’s having his lie-down. We’ve got as long as it takes him to turn over twice. You put things in, I’ll be the fire, and nobody looks at the goose.",
    "I’m not allowed in here, boy. In my own kitchen! There’s a notice up, in Hong’s best hand. I signed it myself, I thought it was a treaty. Take your boots off.",
    "I found this on the back of a wine bill. It’s how my nurse did it. It says “some” of everything. Some! How much is some? Come here and be sensible at me.",
    "Tie this on me. No, tighter, it’s an apron, it isn’t a bandage. *She lifts her hair out of your way.* There. Do I look as if I can be trusted with a pot?",
  ],
  mid: [
    "Now that one. Quick, before it thinks about it.",
    "Is it meant to hiss? I like it. I’ll hiss back.",
    "I’m barely touching it! That’s my LOW heat!",
    "Don’t look at the goose. She can smell doubt.",
    "Was that the ladle or the door? It’s the ladle. Go on.",
    "You’ve got a bit on your chin. Leave it. I’ll see to it later.",
    "Stir it like you mean to marry it.",
  ],
  splendid: [
    "*She takes one mouthful, standing up, and doesn’t say a thing. She takes another.* That’s it. That’s hers. I was six, I’d bitten a tutor, and she sat me on that very table and gave me a bowl of that. Where’s it BEEN?",
    "Every bit of it in its turn, and nothing’s on fire! Get a clean bowl. Get the gold one. We’ll leave it out for Cook with no note, and he’ll go out of his mind.",
    "Oh, that’s wicked. Come here. No, closer, there’s only the one spoon. *She feeds you the first of it and watches your face as though she’d money on it.* HA! I knew it!",
  ],
  fair: [
    "It’s a bit brown at the edges. So’s everything I’ve ever loved. Pass me the salt, boy, and shove up, there’s room on this step for two.",
    "It’s supper. It’s hot, it’s in a bowl, and it hasn’t bitten anyone. You don’t know how far I’ve come.",
    "The middle’s lovely! You’ll have the middle. I like the crust, it fights back.",
  ],
  poor: [
    "*The two of you look into the pot for some time. Something in there says “blup”.* Well, I’m not telling it. You tell it. Is there any cheese?",
    "Even the goose has walked off. THE GOOSE, boy. She ate a doormat in the spring. *She’s laughing so hard that she has to hold on to your belt.* Again! Light me again!",
  ],
  talks: [
    {
      id: "chilian_p_goose",
      line: "You’ll have heard there was an incident. It was going to be roast goose, for Hong’s name day. I had her by the feet. And she looked at me, boy. I’ve been looked at by archdukes. I put her down and said I was sorry, and she had the curtains, the salt cellar and half an ambassador.",
      replies: [
        {
          say: "And she stayed.",
          back: "She sleeps in the copper stockpot. She’s got a pension. *The goose hisses from under the table, and Chi Lian hisses back, quite tenderly.* I can’t have her thinking she won. She did win.",
          later: "The goose laid an egg, boy. In Cook’s hat. He’s been told he’s to wear another hat until further notice, and I go in every morning and ask her how she slept.",
        },
        { say: "What did Hong have, in the end?", back: "A radish. I carved it into a rose. It looked like a wound. *She rubs her nose with a floury wrist.* He ate the whole thing standing to attention, and said “Hem”. Then he said it again. That’s practically a speech, for him." },
      ],
    },
    {
      id: "chilian_p_nurse",
      line: "She was called Nan Dou. She came up to my elbow. I burned everything, when I was small. Beds. Aunts. They’d push my dinner at me on a long paddle, like bread into an oven. And she just used to walk up and hand it to me.",
      replies: [
        {
          say: "Didn’t it hurt her?",
          back: "Oh, yes. She’d no eyebrows from the year I was four. *She draws two in the flour on the table with one finger, very thin and surprised.* I asked her why she didn’t use the paddle. She said, “You’d be ever so far away.”",
          later: "I had them burn the paddle. It was still in the cellar, can you believe it, eight feet of good ash. I made toast on it. It was the best toast I’ve ever had in my life.",
        },
        { say: "Hand me your bowl.", back: "What for? It’s only... *You fill it, and walk round the table, and put it in her hands, with your fingers under hers. The rim is very hot. She looks down at it for a good long while.* You great idiot. Now I can’t see what I’m eating." },
      ],
    },
    {
      id: "chilian_p_banquet",
      line: "Do you know how many people ate at my table last night? Four hundred. Six courses. There was a swan made of sugar. And I got into bed, and I was hungry, and I lay there thinking, I haven’t had any supper. I’d hosted it, that’s all.",
      replies: [
        {
          say: "Nobody passed you anything.",
          back: "They taste it first, and then they bow to it, and it’s stone cold by the time it’s safe. *She drags the pot over between you by one ear, and it screeches on the boards.* THIS is supper. You’ve got your elbow in my rice.",
          later: "I tried it at a proper banquet, boy. I reached over and took a dumpling off the Lord of the Third Rim’s plate. Dead silence. Then he took one off mine. We’ve had a border dispute for sixty years, and he sent me his mother’s recipe this morning.",
        },
        { say: "Send for me next time.", back: "At one in the morning? In your nightshirt? *The idea spreads across her face like a sunrise.* I’ll send the goose. If you hear something bite the door, that’s me, asking nicely." },
      ],
    },
    {
      id: "chilian_p_caught",
      line: "Don’t move. He’s in the doorway. Cook. *The old man stands there with his lamp, and looks at the pot, and the ceiling, and the Demoness of the Crimson Lotus in an apron with ducks on it.* ...He’s not saying anything. Why isn’t he saying anything? Do something!",
      replies: [
        {
          say: "Offer him a bowl.",
          back: "*She holds it out at arm’s length. He tastes it. He thinks. He goes to the shelf, takes down one small brown jar, puts in a pinch, gives her back the bowl, and goes to bed.* What WAS it? What did he PUT in? Smell that! Forty years, and he’s been keeping that jar from me!",
          later: "I got a look at Cook’s brown jar. It’s got a label on it. It says NOT FOR HER LADYSHIP. *She couldn’t be prouder.* He’s had it since he was a boy of nineteen. He must have been terrified. He wrote it anyway.",
        },
        { say: "Hide behind me.", back: "I’m as tall as you are, and I GLOW! *She gets behind you all the same, with both fists in the back of your robe, and you can feel her shaking with laughter between your shoulder blades.* Has he gone? Don’t tell me yet. Stay there a bit." },
      ],
    },
    {
      id: "chilian_p_plain",
      line: "Tell me something. You’ve eaten at Hua Qing’s, where it’s all petals, and you’ve got your own people, who can actually do this. And you come down here to eat burnt rice off my floor with a goose looking at you. Why? I’m not fishing. All right, I’m fishing.",
      replies: [
        {
          say: "You save me the crust.",
          back: "I do not! *There’s a piece of it on the edge of her bowl, the best bit, all gold, that she’s been eating her way around.* ...That’s a coincidence. That’s where it fell. Oh, take it, take it, before I say something I can’t get out of.",
          later: "Bean asked me what it’s like, being fond of somebody. I said, “You know the crust?” And she said, “Oh. That bad?” That’s a very wise child. I’ve put her wages up.",
        },
        { say: "The company bites.", back: "She does. She’s had two of your buttons. *Then she catches up with you, and shows all her teeth.* Oh, you meant ME. Come over here and say it again, and we’ll see about the rest of the buttons." },
        { say: "Nobody here wants anything.", back: "I want that dumpling. *But she’s stopped, with the chopsticks halfway.* No. You’re right. I didn’t dress for you. I haven’t got my rings on. *She turns her hands over, pink from the pot, as if somebody’d left them there.* I forgot I’d taken them off." },
      ],
    },
  ],
};
