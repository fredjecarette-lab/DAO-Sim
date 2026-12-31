import type { MaidenPlays } from "./types";

/** Demoness Chi Lian: bets on everything, crows over everything, and howls when robbed. */
export const PLAYS_CHILIAN: MaidenPlays = {
  id: "chilian",
  plays: {
    four: {
      three: [`Three! You sneaky little... I looked away for one drink!`, `I see your three, boy. I’m deciding whether to block it or flip the table.`],
      threeHers: [`Look at that. Three lovely ladies in a row and a seat saved for the fourth. Sweating?`, `Three of mine. Go on, find it. I’ll wait. I won’t wait quietly.`],
      block: [`Oi! I was sitting there!`, `You blocked me. Rude. Attractive, but rude.`],
      blockHers: [`Ha! Toll gate. Turn around.`, `Nope. That was your lucky column, and now it’s mine.`],
      slip: [`You had me! You HAD me, boy, and you put it over THERE! Hong! He put it over there!`, `Three hundred years, and I’ve never seen a man walk round a win like it was a puddle.`],
      plan: [`Take the middle. Always take the middle. Works in brawls as well.`, `I’m setting up two at once, and you can only stop one. I’m telling you because it won’t help.`, `Don’t give me a stone to climb on. Oh, too late. Too late, too late.`],
    },
    draughts: {
      take: [`That was my favourite! They’re all my favourite. Give it back!`, `Eat, then. I hope it’s spicy.`],
      takeHers: [`Gulp! Next!`, `Hop, and he’s soup. I do love this game.`],
      chain: [`Two? TWO? In one go? That’s not a move, that’s a mugging!`, `Stop hopping! Somebody stop him hopping!`],
      chainHers: [`One! Two! Keep up, boy, I’m having dinner here!`, `Ohhh, that was filthy. Tell me you saw all of it.`],
      crown: [`So he’s a king now. I’ve eaten kings, boy. They’re all gristle.`, `Fine, wear your little hat. I’ve the bigger one, and mine’s on fire.`],
      crownHers: [`CROWNED! Kneel. No? I’ll make you kneel by the end.`, `That’s me, that is. Right across your lawn and into the good chair.`],
      plan: [`You’ve got to take what I dangle. That’s the rule. Now, what shall I dangle?`, `Leave your back row empty, go on. I’ll be up there in a crown before your tea’s cold.`, `I don’t defend. I just make sure you’re the one who runs out first.`],
    },
    shogi: {
      check: [`Get out of my king’s bath!`, `Check, is it? My king’s got one foot out of the window already.`],
      checkHers: [`Knock, knock, little king. It’s the landlady.`, `Check! Run him round the board a bit. I like the exercise.`],
      take: [`Traitor! I saw him wave! He went happily!`, `You’ve nicked my lad. He snores, by the way. Enjoy.`],
      takeHers: [`He’s mine now. Bigger wages, hotter baths. Everybody comes over in the end.`, `Welcome aboard, sweetheart. Now go and bite your old boss.`],
      plan: [`Whatever I catch, I can drop anywhere. Anywhere, boy. Think about where you’re ticklish.`, `Don’t run at the king, boy. Corner him. Like I did to you.`, `Swap a big one for the right little one, and you’re not losing. You’re shopping.`],
    },
    tiles: {
      rare: [`That was us! You sold us for three points! I’d have held out for five.`, `You took the pretty pair. Good taste. I’ll bite you for it later.`],
      rareHers: [`Three, for my face and yours. It’s mostly my face doing the work.`, `Found us! We were under a turnip or something. Pay the lady.`],
      stir: [`Stuck! Shake them! This is my favourite part, it’s like robbing somebody’s kitchen.`, `Nothing fits. I know a few marriages like that. Round we go.`],
      plan: [`Never mind the pretty one on top. What’s UNDER it, boy? That’s where the money is.`, `Take the treasures and leave me the weeds. Go on, try it. I dare you.`],
    },
    crane: {
      past: [`You beat my mark with a bit of PAPER? I want that bird searched.`, `Up it goes! All right, that was gorgeous. I hate it.`],
      near: [`Ohh, one more flap! I’ve bitten my own cup!`, `So close, and so wet. Story of the Gorge.`],
      low: [`Splash! Lasted about as long as my second husband’s courage.`, `You hit it like it owed you money. TAP it, boy.`],
    },
    pitch: {
      in: [`In! With that wobble? You’ve got the luck of a drunk.`, `Two for you. I’ll allow it. You did the thing with your tongue sticking out.`],
      inHers: [`IN! Did you see the wrist? Look at the wrist!`, `Two! I’ve put bottles through smaller windows than that.`],
      ear: [`THE EAR? Get up. Turn out your sleeves. Nobody does that sober.`, `Three! Oh, I could kiss you. I could also strangle you. Hold still while I pick.`],
      earHers: [`EAR! Did that on purpose. You can’t prove I didn’t.`, `Three points, sweetheart. I’m having that throw painted.`],
      miss: [`You’ve killed the rug.`, `You throw like you’re apologising to it.`],
      missHers: [`The pot ducked! You saw it duck!`, `That slipped. My hands are oily. Don’t ask why.`],
      plan: [`Go for the ear. Go on. Coward’s points are for cowards.`, `The pot’s crept off again. I like a target with some life in it.`],
    },
  },
  claims: {
    day: [
      { line: `Pay up! No coin, I’ve got coin. You’ll carry me to the door and back, and Hong’s going to hold it open. That’s the price of losing to me.`, pay: ["Hop on, then", "Hong is watching"], back: `Whee! Faster! *Somewhere behind you, Hong holds a door and looks at the ceiling.* Best purse I’ve won all year.` },
      { line: `Loser feeds the winner. Those are the rules, I just made them. The fat plum, there. And don’t you dare let go of it before I’ve bitten it.`, pay: ["Open wide", "Mind my fingers"], back: `Mm. *She has not minded your fingers.* Sweet. The plum wasn’t bad either.` },
      { line: `I’ll have your belt. Don’t look at me like that, boy, I want it for the wall. I’ve got a whole wall. You’re going next to a duke.`, pay: ["Above the duke", "My trousers, Chi Lian"], back: `Hold them up with your dignity. Oh, that’s right. I won that as well.` },
    ],
    night: [
      { line: `My win, my prize, and I want your face. So. *The red robe comes off one shoulder, quick as a knife.* You look at this, and I look at you. Nobody blinks.`, pay: ["I blinked", "Move the lamp closer"], back: `There it is! That’s the look! I’d have thrown the whole game for it, and I didn’t even have to.` },
      { line: `You lost, so I collect. That’s your collar, for a start. *She has it undone before the sentence ends, and then she undoes her own.* Now read that.`, pay: ["It’s very well written", "I need more light"], back: `You’ve read that line twice, sweetheart. Never mind. Neither of us is going to finish the page.` },
      { line: `House rules after midnight. If I win, you sit back, you shut up, and you get spoiled rotten till I’m bored. *She licks her thumb and starts on her hairpins.* I don’t get bored.`, pay: ["Yes, boss", "Harsh rules"], back: `Harsh! Listen to him, purring. Drink your wine. I’m not nearly done collecting.` },
    ],
  },
};
