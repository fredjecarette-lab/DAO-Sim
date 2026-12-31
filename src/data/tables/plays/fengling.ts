import type { MaidenPlays } from "./types";

/** War-Queen Feng Ling: every game is a battle, reported at the top of her voice. */
export const PLAYS_FENGLING: MaidenPlays = {
  id: "fengling",
  plays: {
    four: {
      three: [`Three! Ambush! Where were my scouts?`, `Oh, you’ve got three. You’ve gone all quiet and you’ve got three, you snake.`],
      threeHers: [`Three abreast, lances down! Stop me, pretty one, go on!`, `See that gap? That’s where I’m coming through.`],
      block: [`Shield wall! Bugger. That was good.`, `You plugged it! I was halfway through the victory song!`],
      blockHers: [`Not past me, villain!`, `Slam! There’s your gate, and I’m leaning on it.`],
      slip: [`You could’ve WON! Just there! I’d have you flogged, if you weren’t on the other side!`, `I bet Bao a flagon that you’d see that. You owe me a flagon.`],
      plan: [`Take the middle, hold the middle, and then hit both flanks. That’s it. That’s all I know.`, `I’ll threaten here, you’ll run over there, and then I’ll thump you there. Oh. I said that out loud.`, `Look down, not across. It’s the stone underneath that kills you.`],
    },
    draughts: {
      take: [`Man down! He had a mum, you know!`, `Got one of mine. Fair hit. I’ll have two of yours for it.`],
      takeHers: [`HA! Over the top and through him!`, `That’s one for the drums!`],
      chain: [`Two at a gallop! Whoever taught you that, I want them hired!`, `Oi, oi, OI! Leave me some army!`],
      chainHers: [`One! Two! Who’s next? Form a queue!`, `That’s a proper charge, that is! Did you hear the hooves? I did!`],
      crown: [`Look at the hat on him. I’ll knock it off with a turnip.`, `So he’s promoted. It’s always the ones at the back.`],
      crownHers: [`I’m QUEEN! I mean, I was already. Now I’m queen here too!`, `Through your lines and into the wine cellar! Crown me!`],
      plan: [`You’ve got to take my bait. So I’m going to dangle old Stumpy here. Bye, Stumpy.`, `Move ’em in pairs. A lad on his own’s just breakfast.`, `Don’t strip your back line. I’m always, always looking at your back line.`],
    },
    shogi: {
      check: [`Guards! GUARDS! There’s a villain in the king’s tent!`, `Check? Oh, that’s cheeky. Leg it, Your Majesty!`],
      checkHers: [`Come out, little king! We only want to talk! With lances!`, `Check! Now you run left, and I’ve got a lad on the left.`],
      take: [`Turncoat! I bought him boots!`, `He’s yours now. He can’t sing. Don’t let him tell you he can sing.`],
      takeHers: [`Sign here, lad. Wine on feast days, and we don’t salute much.`, `That’s how you do it! He was shooting at me a minute ago, and now he’s family.`],
      plan: [`Anyone I catch is reinforcements. They fall out of the sky on your head in this one, it’s brilliant.`, `Don’t chase him, cut the roads. Chasing kings is how I lost a boot in the Karst.`, `I’d swap my best lad for a good shove right now. I shan’t. I’m thinking about it.`],
    },
    tiles: {
      rare: [`That was you and me! You can’t just pocket us! Three? Fine. We’re worth four.`, `You took the good ones. I had my eye on that. I thought it was a duck.`],
      rareHers: [`Ha! Found my own ugly mug, and yours next to it. Three points for the happy couple!`, `Got us! Read it all by myself, too. Well, it’s a picture.`],
      stir: [`Nobody’s got a mate. Right, everyone out of bed and swap tents!`, `Stuck! Give the table a kick. No? A little kick?`],
      plan: [`I take whatever’s on top and see who shouts. That’s my plan. I’m not hiding it.`, `You keep looking underneath first. Is that allowed? That’s clever. Stop it.`],
    },
    crane: {
      past: [`GO ON, BIRD! Past my mark! I’m shouting for the wrong side!`, `That paper’s got more guts than half my cavalry!`],
      near: [`Aaargh! So close! I’ve bent the spoon!`, `One more gate and I’d have saluted it.`],
      low: [`Straight into the dirt. I’ve had horses like that.`, `You’ve killed it. Quick, say something nice. It was a brave bird.`],
    },
    pitch: {
      in: [`IN! Nice arm. No, I mean it, roll that sleeve up again.`, `Two! You’ve been practising with the lads.`],
      inHers: [`GOT IT! Right down the gullet!`, `In! That’s how you deliver a message to a duke!`],
      ear: [`The EAR! Oh, that’s disgusting. That’s beautiful. Drink!`, `Three? I once saw a man do that at Redwater. He never paid for wine again.`],
      earHers: [`Ear! EAR! Wake the lads! Somebody witness this!`, `Three! I closed my eyes! Don’t tell anyone that I closed my eyes!`],
      miss: [`The carpet’s dead, villain. You can stop now.`, `Follow through! You’re throwing a spear, not posting a letter!`],
      missHers: [`Wind.`, `I was aiming for the spider. Got him, too.`],
      plan: [`Ears or nothing! I’ve lost four saddles thinking like that. Ears or nothing!`, `The pot’s shifted. Always does. Never trust crockery.`],
    },
  },
  claims: {
    day: [
      { line: `Winner’s rights! You’re carrying my axe till supper. She’s called Mildred. She’s heavy and she likes to be talked to.`, pay: ["Hello, Mildred", "Talk to me instead"], back: `HA! *She has gone rather pink.* You talk to Mildred, and I’ll walk behind and look at your arms. Everybody wins. Mostly me.` },
      { line: `You lost, so you’re arm-wrestling me for the last bun, and I get to use both hands, and I’m allowed to kiss you to put you off. Camp rules.`, pay: ["One, two, three", "Skip to the kissing"], back: `MINE! *It isn’t clear which part she means. The bun has rolled under the table.* Best of three!` },
      { line: `I’ll take a trophy. Ribbon, off your sleeve. I tie one on my lance for everybody I’ve properly beaten. Yours is going at the top.`, pay: ["How many are up there?", "Tie it tight"], back: `Two. The other one’s from my old captain. *She ties it with great care, tongue between her teeth.* Don’t make a fuss about it.` },
    ],
    night: [
      { line: `I won! You know what a camp does with prisoners? It keeps them warm. *She throws her cloak at the tent pole, misses, and sits herself across your knees.* Look at me, and don’t wriggle.`, pay: ["I surrender", "You’re the one wriggling"], back: `I’m not wriggling, I’m holding ground. *She is wriggling.* Look at your ears! I’ve set fire to siege towers that glowed less!` },
      { line: `Loser’s shirt! Hand it over. I’m cold. I’m not cold, it’s boiling in here. Hand it over. You can have me to look at while I put it on.`, pay: ["You’re swapping?", "It’ll drown you"], back: `Smells like you. I’m keeping it. You can fight me for it, villain, and I warn you, I’m planning to lose.` },
      { line: `Spoils of war, and I’m pillaging properly tonight. First, a look. *One tug, and the cloak’s on the floor.* Then a kiss for every gate, stone or tile you lost by.`, pay: ["I lost by dozens", "Are you counting?"], back: `One. Two. I’ve lost count. I only know up to twelve in tiles anyway. We’ll just keep going till reveille.` },
    ],
  },
};
