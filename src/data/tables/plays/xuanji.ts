import type { MaidenPlays } from "./types";

/** Matron Xuan Ji: lets you have the small ones, and pours tea at the wrong moment. */
export const PLAYS_XUANJI: MaidenPlays = {
  id: "xuanji",
  plays: {
    four: {
      three: [`Mm. Three. I wondered when you’d show me those.`, `Three in a row, and your ears have gone pink. Never play cards for money, young man.`],
      threeHers: [`I’ve three there, dear. I only say so because your tea’s getting cold while you don’t notice.`, `Three. No rush. It’ll still be there when you’ve finished admiring your own.`],
      block: [`There, he found it. The six-year-old found it faster, but he found it.`, `Mm. Good. I’d have been disappointed.`],
      blockHers: [`No, dear. Not through my garden.`, `I’ll just put this one here, where you were looking.`],
      slip: [`You’d won, my dear. Just then. Drink your tea and don’t think about it.`, `I left a gate open and you admired the hinges.`],
      plan: [`Plant in the middle. Everything leans on the middle in the end.`, `Don’t ask where you want your stone. Ask what it lets me stand on.`, `One threat’s a nuisance. Two’s a harvest. I’ve been growing mine since the third move.`],
    },
    draughts: {
      take: [`Take it, dear. I put it out for you.`, `That’s right. Eat up. There’s usually a bill.`],
      takeHers: [`Mm. One weed fewer.`, `You left that on my path. I did look round for the owner.`],
      chain: [`Two! Well. I did say eat up.`, `Greedy. I like an appetite. We’ll see how you sleep on it.`],
      chainHers: [`One, and since I’m up, two. I do hate making two trips.`, `That’s why I let you have the little one, you see.`],
      crown: [`He’s done well for himself. They get restless, mind, once they’ve a hat.`, `A king. I’ll want to know what he left behind to get there.`],
      crownHers: [`There. She walked slowly, and nobody thought to ask her where she was going.`, `Crowned, at my age. I’ll put it with the other one.`],
      plan: [`If I offer you something, you must take it. So when I look generous, my dear, worry.`, `Whoever’s in a hurry loses this one. I once waited forty years for a bamboo to flower.`, `Keep two at home on the back row. Somebody’s got to answer the door.`],
    },
    shogi: {
      check: [`Mm. He’s in my kitchen, is he? Bold.`, `Check. I’ll move him in a moment. He’s got bad knees.`],
      checkHers: [`I’d see to your king, dear. There’s a draught in there.`, `Check. Don’t get up.`],
      take: [`He’ll be no trouble. He’s house-trained.`, `Off he goes with you. They all want to see the world at that age.`],
      takeHers: [`I’ll find him an apron. Nobody stays a prisoner here for long, there’s too much washing up.`, `Come in, love. Wipe your feet. You’re on our side now.`],
      plan: [`Look at what I’ve got put by. It’s never what’s on the table, it’s what’s in the cupboard.`, `A king with nowhere to sit is already beaten. I only take away the chairs.`, `Give a little one, get a big one. I’ve run three famines on that.`],
    },
    tiles: {
      rare: [`Oh, the pair of us. You’ve picked the flowers and left the vegetables. Three for you.`, `That was my favourite. You knew that. Good.`],
      rareHers: [`There we are, my dear, you and I, down at the bottom under everybody’s fuss. Three.`, `I’ve had my thumb on that one since you sat down.`],
      stir: [`All tangled. Turn the bed over and start again.`, `Nothing fits. Shake it, dear. It’s good for the soil.`],
      plan: [`Don’t pull the first thing you see. See what it’s holding up.`, `I’m leaving you the easy ones on the left. You might ask yourself why.`],
    },
    crane: {
      past: [`Right over my mark! I’d stand up, if I were the standing sort.`, `Look at it go. My husband folded forty and never got one past the well.`],
      near: [`Oh, so nearly. I spilled a drop. Look, there.`, `One more breath and you’d have had me, dear.`],
      low: [`Down it goes. Like a hen off a roof.`, `Little and often. That’s the whole secret of flying, and of soup.`],
    },
    pitch: {
      in: [`In. And I’d only just told myself you couldn’t.`, `Two. Your grandmother would be pleased. I’m pleased, and I’m far younger than she’d be. Slightly.`],
      inHers: [`Mm. In. I wasn’t even looking. I’m sorry, that was boastful.`, `Two, and I kept my seat.`],
      ear: [`Through the ear! Well, I never. I may have, once. Not on purpose.`, `Three. Now you’ll try it every time, and that’s how I’ll win.`],
      earHers: [`Oh, look. The little hole. How lucky for me. *She threads needles for a living.*`, `Three. It’s only like getting a word in at a wedding.`],
      miss: [`Never mind. The mice like something to climb.`, `You looked at me as you let go. That’s one each for my side.`],
      missHers: [`My sleeve caught it. It did, you know. Stop smiling.`, `On the floor. I’ll leave it. It looks quite at home.`],
      plan: [`Take the two, dear. The ears are for the young and the vain.`, `It’s moved, the pot. Look first. Nobody ever looks first.`],
    },
  },
  claims: {
    day: [
      { line: `The loser washes the cups, and I sit here and tell him what he’s missed. It’s a very old custom. I started it this morning.`, pay: ["Which one’s chipped?", "Roll up my sleeves?"], back: `Mm. Leave the sleeves up. You’ve missed the blue one, dear, but do go on. I’m in no hurry at all.` },
      { line: `I’ll have a shoulder rub for my prize. Two hundred years of carrying other people’s troubles, and they all sit just there. Lower. There.`, pay: ["Like so?", "You’re made of rope"], back: `Mmmm. *The teapot cools, forgotten, for the first time in living memory.* You may lose to me every day of the week.` },
      { line: `My winnings: you’ll sit there and eat a second bowl, and I’ll watch you do it. You’ve been skipping supper. Don’t argue with the champion.`, pay: ["Who told you?", "Yes, ma’am"], back: `Nobody told me. Your belt did. Eat. *She has her chin in her hand, and looks thoroughly content.*` },
    ],
    night: [
      { line: `Mm. I’ve won. So put that lamp where I can reach it, sit back, and let an old woman take her time. *She turns up a card, looks at it, looks at you.* This one, I think.`, pay: ["Take all night", "What old woman?"], back: `Good answer. You may have a kiss for that, and another for the look on your face. I keep very fair accounts.` },
      { line: `The winner’s allowed to ask for anything, isn’t she? I’d like you to look at this, my dear. Slowly. And then I’d like to hear, in detail, what you’re thinking.`, pay: ["In detail?", "I’ve lost my words"], back: `You’ve gone hoarse. Two sentences, and you’ve gone hoarse. Oh, I shall sleep well tonight. Eventually.` },
      { line: `Loser keeps his hands in his lap. *Three cards; she turns the last, and leans over to straighten it, and stays leaning.* I’m only straightening it.`, pay: ["It’s very crooked", "My hands object"], back: `They’ve been so patient, poor things. Give them here, then. I’ll warm them. I know just the place.` },
    ],
  },
};
