import type { MaidenPlays } from "./types";

/** Fairy Yun Xi: apologises for every blow, and lands it anyway. */
export const PLAYS_YUNXI: MaidenPlays = {
  id: "yunxi",
  plays: {
    four: {
      three: [`Three in a row. I did see it. I was hoping that you had not.`, `Oh, three. And you sat there looking so innocent about the weather.`],
      threeHers: [`Three of mine, Sect Master, and room for a fourth. I mention it only out of guilt.`, `Do look at my three before you move. I should hate to win by your politeness.`],
      block: [`You have put your stone precisely where my happiness was going to go.`, `Blocked. I had already composed my modest face.`],
      blockHers: [`No, no. That column is closed for the season.`, `Forgive me. You were one stone from being unbearable.`],
      slip: [`You had it, just then. One stone. I held my breath, and you put it over there.`, `Shall I tell you what you missed, or would you like to sleep tonight?`],
      plan: [`The middle column touches everything. Granny Wen would slap my hand for telling you.`, `Build two threats at once and I can only stop one. I say this as the person who is doing it.`, `Look at what your stone lets me stand on. Every one you drop is a step for somebody.`],
    },
    draughts: {
      take: [`That one had a name, you know. I had just given it one.`, `Taken. My brothers would have eaten the bean.`],
      takeHers: [`I am sorry, it is the rule. I must jump. I am hardly enjoying it.`, `Off you come, little one. Mind the edge.`],
      chain: [`Two at once! That was a flood, not a move.`, `And again? Leave me something to be patient with, Sect Master.`],
      chainHers: [`One. And, oh dear, another. It simply went on being my turn.`, `I followed the path. It went through rather a lot of you.`],
      crown: [`A crown for you. You look well in it. I shall be taking it off you shortly.`, `So it walked all that way and became a king. I am moved. I am also worried.`],
      crownHers: [`I have a queen now. She walks backwards, and she has a very long memory.`, `Crowned. She began as a pebble, you know. We are all so proud.`],
      plan: [`Since you must take whatever I offer, I may offer you something dreadful. Do watch what I give away.`, `Keep your back row at home a while. An empty doorstep is how kings get in.`, `The edges are safe, and they are lonely. I think I shall lead you there.`],
    },
    shogi: {
      check: [`My king is asking me what you are doing there. I have no answer for him.`, `Check. You came up through the reeds. That was lovely, and I resent it.`],
      checkHers: [`Your king, Sect Master. I would stand up, if I were he.`, `Check. I said it as softly as I could.`],
      take: [`Go with him, then, and be useful. And write to me.`, `You have adopted one of mine. Feed it well. It is about to be thrown at me.`],
      takeHers: [`This one works for me now. The hours are better, and there is soup.`, `Come here, little general. Nobody is cross with you.`],
      plan: [`What I catch, I may set down again anywhere. Keep count. I am keeping count of yours.`, `Do not chase my king. Take away the places he can sit down.`, `A pawn dropped at the right door is worth more than a general out walking.`],
    },
    tiles: {
      rare: [`You took the pair with our faces on. I was going to be sentimental about those, and rich.`, `Three points, and it was us. I cannot even be cross.`],
      rareHers: [`Look, it is you and me. I am keeping them, and the three points with them.`, `I found us both under a peach. How fitting. Three to me.`],
      stir: [`Nothing matches. A good stir, then. It works on soup and on councils.`, `The tiles have given up on us. Round they go.`],
      plan: [`Before you lift a pair, look at what lies beneath it. I shall be there, waiting, with my sleeves tied back.`, `The cicada, the crane and the mirror are worth more than the herbs. I tell you because you will not remember.`],
    },
    crane: {
      past: [`Past my mark! It flew as if it knew somebody was watching.`, `Higher than mine. I shall have to have a word with the wind.`],
      near: [`So close to my mark. I stopped breathing. I think the crane did too.`, `Another gate or two, and I should have been humble. How narrow that was.`],
      low: [`Straight into the pond. It happens to real ones as well, on cold mornings.`, `Smaller taps, Sect Master. You are waking it, not scolding it.`],
    },
    pitch: {
      in: [`In. And with your sleeve in the tea. Very stylish.`, `Straight down its throat. The vase looks quite surprised.`],
      inHers: [`In! Ten years of catching rattles was training after all.`, `Two for me. I shut one eye. I shall not say which.`],
      ear: [`Through the ear! Nobody means to do that. Tell me you did not mean to do that.`, `Three points through a hole the size of a plum. Show-off.`],
      earHers: [`Oh! I was aiming for the middle. Please forget that I said so.`, `The ear. I shall be insufferable for the length of one pot of tea.`],
      miss: [`The floor is well defended now.`, `All that care, and then the floor. Let go of it as you would let go of a bird.`],
      missHers: [`I have hit the kettle. It was asking for it.`, `That one was for the mist. It likes to be included.`],
      plan: [`The mouth is honest work, and the ears are greed. Guess which I am thinking about.`, `The vase has moved. It does that. Look at it again before you draw.`],
    },
  },
  claims: {
    day: [
      { line: `I believe the loser owes me something. Let me see. You will wear this flower behind your ear until supper, and tell anyone who asks that it was your idea.`, pay: ["It was my idea", "Do I look pretty?"], back: `*She tucks it in, and takes much longer than it needs.* There. Elder Sister Qing will have to lie down.` },
      { line: `My prize is your hand. Only to hold, while I pour. It makes the pouring much harder, and I win nothing by it. I want it anyway.`, pay: ["Take both", "You’ll spill it"], back: `I have spilled it. I do not care in the least. Stay like that, please.` },
      { line: `You lost, so you must pay me one compliment. A true one. I shall know. The mist hums when people flatter.`, pay: ["You cheat beautifully", "I lost watching you"], back: `Oh. *The mist does not hum at all.* I had something clever ready, and it has quite gone.` },
    ],
    night: [
      { line: `I win, so I choose the prize, and I choose to be looked at. *She lets the outer mist of her sleeves fall to the elbow, and folds her hands.* Yours on the table, Sect Master. Eyes here.`, pay: ["Eyes there", "And my hands?"], back: `Your hands have been very good. They may stop being good in a moment. I want to enjoy this a little longer.` },
      { line: `The loser puts out the second lamp and then holds perfectly still. That is the whole forfeit. I shall do the rest. *She draws the pin from her hair without looking away from you.*`, pay: ["Perfectly still", "I can’t promise that"], back: `You moved. I saw you. I shall have to win again, and be a great deal stricter.` },
      { line: `I have worn this under my robes for three evenings, waiting to beat you properly. You are to look at it for ten breaths, and I am to sit on your knee and count them.`, pay: ["Count slowly", "Only ten?"], back: `Seven, eight... I have lost my place. How careless. We shall have to begin again from one.` },
    ],
  },
};
