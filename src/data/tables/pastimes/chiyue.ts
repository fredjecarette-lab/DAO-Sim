import type { PastimeWords } from "../friends/types";

// Matriarch Chi Yue's pastime: her aunt's flatbread, baked in the ashes, burnt. She has been trying to get it wrong in exactly
// the right way for a very long time.
export const PASTIME_CHIYUE: PastimeWords = {
  kind: "cook",
  title: "Burnt Bread",
  place: "A fire on the rim",
  start: [
    `Sit down, you’re on the flour. Millet, water, salt, a hot stone. My aunt burnt it every day of her life, and I’ve never been able to do it.`,
    `Everybody I ask makes it too *well*, boy. I had an Emperor’s cook in tears. I want it black on the one side and raw on the other. Come on.`,
    `We’ll do it out here. The kitchens have got wind of it, and they keep coming up to help. Shut that door, and sit against it.`,
    `I’ve got a feeling about tonight. I had one last time as well, and it came out golden. *Golden!* I threw it at a warden.`,
  ],
  mid: [
    `Flatter. She used to do it with her elbow.`,
    `Don’t watch it. She never watched it. That was the whole secret.`,
    `Is that smoke? Is that SMOKE? Leave it!`,
    `More salt. More. She’d have been thinking about something else.`,
    `Now you go off and have an argument with someone. That’s how long.`,
    `Turn it with your fingers. Swear. No, louder than that.`,
    `It’s starting to smell like a mistake. Good boy.`,
  ],
  splendid: [
    `*She bites it, and it goes off like a roof slate. Black dust comes down her chin.* That’s... Boy. That’s it. That’s *her*. It’s perfectly horrible!`,
    `Burnt on top and wet in the middle, with a stone in it! *She holds it up to the eclipse with both hands.* Nobody else alive could’ve done that.`,
  ],
  fair: [
    `Nearly. It’s black, but it’s black all *over*. She’d always miss a bit. Have the corner. No, that’s the good corner. Have that one.`,
    `Hm. It’s got the crunch. It hasn’t got the despair. We were too happy. I’ll think about something awful next time.`,
  ],
  poor: [
    `*She looks at it with loathing. It’s light, it’s golden, and it’s puffed up like a cushion.* It’s delicious. How did we do that? Take it away.`,
    `It’s caught fire. No, it’s properly on fire, boy. *She watches it go over the edge, a long, long way down.* Well, somebody’s going to get a wish.`,
  ],
  talks: [
    {
      id: "chiyue_p_aunt",
      line: `She wasn’t a bad cook, my aunt. She was a *talker*. She’d put it down on the stone, and then someone would go by the door, and she’d say, “Did you hear about Old Crab’s leg?” And that was the bread gone. Every day. I never did find out about the leg.`,
      replies: [
        { say: "Make something up.", back: `He sold it. *She licks her finger and picks up the crumbs.* To a sailor. And then he wanted it back, on account of his boot. ...No. It doesn’t work, I always know that it’s me. *She nudges you.* You do one.` },
        { say: "What was her name?", back: `*She’s got her mouth open to say it. You watch her look for it.* She’d a scarf. Yellow. *She breaks the crust in two and gives you the bigger bit.* It’ll be a warm night, I should think. For the time of year.`, later: `Bao! It was Bao, boy! I was in the bath. I got straight out and ran down the whole length of the hall to tell you, and you weren’t here. I told Marshal Tu. He said, “Noted.” He was looking at the ceiling.` },
      ],
    },
    {
      id: "chiyue_p_stone",
      line: `See this stone? I brought it up with me. There I was, with a hole to tear in the sky, and I had one hand for climbing. And in the other sleeve I’d got a flat rock. Someone asked me what it was for, once, a very holy man, and I told him that it was a weapon.`,
      replies: [
        { say: "What did he say?", back: `He wrote a book about it. *The Stone of Refusal*. It’s in nine volumes. *She flips a bread over on it with one fingernail.* They’ve got a temple. I went. They had a copy of it, on a cushion, made of jade. You couldn’t have fried an egg on it.` },
        { say: "Why did you, though?", back: `I thought I’d be back by supper. *It’s quite matter-of-fact.* I’d said, “I’m just going up to have a word with somebody.” You’d want your stone, wouldn’t you? If you were going to be hungry after.` },
        { say: "It’s a good stone.", back: `It is, isn’t it? *She’s pleased.* It’s got that dip. Feel. That’s not me, that was there already. That’s my aunt, and whoever she had it from. All the bad cooks we ever had, going right back.` },
      ],
    },
    {
      id: "chiyue_p_goat",
      line: `General wouldn’t touch it. That goat ate a saddle. He ate a *funeral*. And my aunt would hold out a bit of her bread to him, and he’d look at it, and then he’d look at her, so sorrowful. She used to say that he was the only gentleman in the family.`,
      replies: [
        { say: "He ate a funeral?", back: `The flowers, and the ribbons, and most of the speech. The widow said that it was the nicest one she’d been to. *She wipes her eyes.* And then he was sick in the priest’s hat, and honestly, boy, that was a blessing as well.` },
        { say: "Try some on Hooves.", back: `I did! He ate four. He was so polite about it, and he asked if he could have the recipe for his mother. And then he went and lay down behind the second tomb.`, later: `Hooves’s mother has written. She tried the bread. She says thank you, and she’s mended the roof with it.` },
      ],
    },
    {
      id: "chiyue_p_cooks",
      line: `I did hire someone, once. The best there was. I said, “Burn it.” He couldn’t! He stood there with his hands shaking. Forty years he’d been learning not to. He got it as far as brown, and then he fainted. I felt terrible, boy. I gave him a county.`,
      replies: [
        { say: "Did he take it?", back: `He sold it, and opened a shop. Noodles. I go in there sometimes, in a hat. *She lowers her voice.* He burns one bowl a day, for himself. At the end. He says that he sleeps better. He’s never been able to tell anybody else.` },
        { say: "You can’t hire a bad cook.", back: `No. They’ve got to happen to you. *She props her chin on her fist, and there’s flour in her eyebrows.* I’ve had nine hundred banquets, and I’ve forgotten every one. And I could draw you a map of that loaf.` },
      ],
    },
    {
      id: "chiyue_p_hua",
      line: `Hua’s was good. That was the trouble. I showed her how when she was so high, and the very first time out she got it *perfect*. Brown. Even. She was so proud. I ate it all up, and I said, “That’s lovely, little one.” And it was. And I’d wanted so much for her to burn it.`,
      replies: [
        { say: "Did she ever?", back: `Once. She was thirty, and she’d fallen in love, and she forgot that it was there. She was so ashamed. *She turns the last crust over and over in her fingers.* I had it out of the ash bucket after she’d gone to bed. I ate it standing up in the dark. I was so *happy*.` },
        { say: "Is there any left in the bag?", back: `Millet? A handful. *She tips it out, and then she looks at you, and her face goes slowly to pieces and puts itself together again as a grin.* You want to do another. At this hour. Right. You talk, boy, and I’ll forget about it.`, later: `I’ve told that girl about the bread. My ember. Well, I said it at her, down a table. And she said, “I burn everything, Grandmother.” Just like that! As if it was nothing to be proud of!` },
      ],
    },
    {
      id: "chiyue_p_you",
      line: `Do you know that you came up to the rim once and I offered you some of this? Ten thousand years ago. You’d come to tell me off. I’d got one on the stone, it was charcoal, and I held it out. And you ate it. You ate the *lot*, boy, with your back straight, and you said, “Thank you. It’s very sustaining.”`,
      replies: [
        { say: "I was well brought up.", back: `You had a black tooth all through the lecture. I didn’t hear a word of it. *She leans over, and rubs at the corner of your mouth with her thumb.* You’ve still got some there. It’s taken you long enough.` },
        { say: "It must have been terrible.", back: `It’s the nearest that I ever got! I’d been so cross that you were coming, I forgot all about it. *She pokes the fire.* I thought about that for a long time, after you were dead. “It’s very sustaining.” I’d say it to the void, now and then, in your voice.` },
      ],
    },
  ],
};
