import type { MaidenPlays } from "./types";

/** Empress Ye Mo: bored of every ending until yours surprises her. */
export const PLAYS_YEMO: MaidenPlays = {
  id: "yemo",
  plays: {
    four: {
      three: [`Three conspirators at one table. I ought to have you watched. I do have you watched.`, `Oh, a plot! I was beginning to think that you loved me too much to have one.`],
      threeHers: [`I’ve three, darling, and I’m only telling you because poison’s dull if nobody tastes it.`, `One more, and it’s a coup. Don’t fuss. They’re very quick.`],
      block: [`You’ve stepped on my hem.`, `Foiled! Nobody’s foiled me since the Ninth Dynasty. Do it again.`],
      blockHers: [`That door’s been bricked up, darling. Hours ago.`, `No. You looked so hopeful, too.`],
      slip: [`You’d won, villain. I was already arranging my face. How dare you?`, `I left the throne empty and turned my back, and you complimented the upholstery.`],
      plan: [`Own the middle and let them quarrel over the ends. It’s how I ran a court.`, `Show him one knife so that he doesn’t look for the other. This one’s the one I’m showing you.`, `It’s always the square underneath that betrays one. I’ve found the same of ministers.`],
    },
    draughts: {
      take: [`I was going to have him exiled anyway.`, `Gone. I shall wear black. I was already wearing black.`],
      takeHers: [`Oh dear. He knew too much.`, `One simply steps over people. One gets used to it.`],
      chain: [`Two in a breath! That’s not strategy, that’s appetite. I’m rather warm.`, `Goodness. Were you raised in my family?`],
      chainHers: [`One, darling. And his friend, since he’d seen it.`, `A purge should always be done in one afternoon. It’s kinder.`],
      crown: [`Another king. They’re so sweet for the first week.`, `He’s got a crown. Now he’ll never sleep again, poor lamb.`],
      crownHers: [`There. It took five steps, and last time it took three uncles.`, `Crowned again. One does tire of hats. *She doesn’t look tired of it at all.*`],
      plan: [`You’re forced to take what I leave lying about. I’ve left something lying about.`, `I give up one, you rush in, and the curtain drops. You’ll love it. You won’t.`, `Never let anybody walk to your back row unasked. That’s where I keep the letters.`],
    },
    shogi: {
      check: [`In my king’s bedchamber? At this hour? I’m almost proud.`, `Check. He’s hiding behind the curtain. They always hide behind the curtain.`],
      checkHers: [`Your king’s looking pale, darling. Has he eaten anything of mine?`, `Check. I do like to knock first.`],
      take: [`He’ll tell you all my secrets. Three of them are even true.`, `Take him. I was only keeping him for his cheekbones.`],
      takeHers: [`He’s seen reason. It was on the end of something sharp.`, `Mine now. They weep for a day, and then they want to know about the wine.`],
      plan: [`Whatever I take can reappear behind you at any moment. I never have been good at staying where I’m put.`, `One doesn’t kill the king. One dismisses everybody who’d have helped him.`, `I’m going to sacrifice something lovely in a moment. Do gasp.`],
    },
    tiles: {
      rare: [`You’ve stolen my face, villain. People have been buried for that. Three points, and I forgive you.`, `That was the only pair here worth seducing.`],
      rareHers: [`Us, darling. Three points, and I didn’t have to forge a thing.`, `I’ve found you under a peach. I must say that you wear it well.`],
      stir: [`Nothing suits anything. It’s my own wedding all over again. Stir.`, `Deadlock! How refreshing. Turn everybody out.`],
      plan: [`Pick the pair that hides nothing. I shall take the pair that hides everything. We’ll compare diaries.`, `You’re about to uncover something I want. I shan’t say what. Look at my eyebrow. No, the other one.`],
    },
    crane: {
      past: [`It’s still up! I conceded for you five gates ago! How perfectly outrageous!`, `Past me. I didn’t see that ending coming. Do you know how rare that is?`],
      near: [`Oh! Oh, no, I actually minded that.`, `A gate short. I’ve torn a glove, darling. It’s your doing.`],
      low: [`Dead in a breath. Very stylish. No second act.`, `It’s fainted. I do that, at audiences.`],
    },
    pitch: {
      in: [`In. You did that with one hand. I’m only remarking on it.`, `Straight in. I shall have the vase questioned.`],
      inHers: [`It went IN! By itself! I only let go of it!`, `Two. Nobody caught it for me. Did you see that nobody caught it?`],
      ear: [`Through the ear, like a rumour. I’m extremely taken with you.`, `Three! I should like that again, slower.`],
      earHers: [`The ear! I was bored, and I aimed at nothing! There’s a lesson there, and I refuse to learn it.`, `Three, villain. I’m a natural. At last, at something harmless.`],
      miss: [`The floor didn’t deserve that, darling.`, `You were watching my hands. I put them there for that.`],
      missHers: [`It simply wandered off. I’ve had consorts like that.`, `I meant to miss. Mystery’s everything.`],
      plan: [`Two’s respectable. Three’s through a keyhole. You know my views on keyholes.`, `The vase has been moved. It wasn’t me. It’s generally me.`],
    },
  },
  claims: {
    day: [
      { line: `I’ve won, so you belong to me until the candle’s down to there. I want you to sit at my feet and look devoted. The ministers are coming in.`, pay: ["How devoted?", "Do I get a cushion?"], back: `*The ministers have come in, seen, and gone out backwards.* Oh, that’s put years on them. Have two cushions, darling.` },
      { line: `The loser does my gloves. All the little buttons, and there are twenty-two. I could have a maid do it. I’d much rather watch you concentrate.`, pay: ["Twenty-one to go", "Who designed these?"], back: `I designed them. This morning. After I’d thought about it. *She counts your breaths against the buttons.* You’ve missed one. Start again.` },
      { line: `My prize is a rumour. You’ll go out there and let slip that I’m dreadfully in love. Don’t say with whom. I want to see whom they suspect.`, pay: ["They’ll suspect me", "Is it true?"], back: `*For once there’s no answer ready.* What an unpredictable thing to ask. Go and spread it, villain. It spreads best when it’s true.` },
    ],
    night: [
      { line: `I win, villain. I’ve decided that the price is your composure. *One ribbon undone, with one long finger.* There. Now I’m going to sit very close, and do nothing at all, until you lose it.`, pay: ["I’m made of stone", "I’ve lost it"], back: `So soon! I’d brought a book. *She hasn’t brought a book.* Put your head here. I want to hear what I’ve done to your heart.` },
      { line: `A blindfold for the loser. Oh, not yet; you may see this first. *She lets you look at her for exactly three heartbeats.* Now I’d like you to remember it. In detail. Aloud.`, pay: ["There was a ribbon", "I need another look"], back: `There was no ribbon, darling. That’s you, inventing. Do go on inventing. I’ll tell you when you’re getting warm.` },
      { line: `I’m owed a prize, and I’ve had every jewel there is. So I’ll have your next hour, all of it, and you won’t tell me how it ends. *She puts the end of her sash into your hand.* That’s only to start you off.`, pay: ["You won’t guess", "Not even a hint?"], back: `No hints! I can’t bear it. I love it. *She’s blown out the lamp herself.* Surprise me, villain.` },
    ],
  },
};
