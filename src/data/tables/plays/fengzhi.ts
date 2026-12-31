import type { MaidenPlays } from "./types";

/** Princess Feng Zhi: the royal We by day, tariffs on everything, and a commentary like a state report. */
export const PLAYS_FENGZHI: MaidenPlays = {
  id: "fengzhi",
  plays: {
    four: {
      three: [`Three assembled without a permit. We shall be writing to somebody.`, `We observe your three. We observed it two moves ago, and rather hoped it would go away.`],
      threeHers: [`Three. The fourth is a formality, like most of Our signatures.`, `Kindly direct your attention to Our three. We dislike surprising people. It is vulgar.`],
      block: [`You have closed Our port. This will be remembered at the next treaty.`, `Blocked. And you did not even offer terms.`],
      blockHers: [`That route is now under embargo.`, `Denied. You may appeal in writing.`],
      slip: [`You had won, Sovereign. It was there, on the open market, and you walked past the stall.`, `We are going to say nothing about that move. We are going to say it for several days.`],
      plan: [`Hold the centre column. Whoever holds the harbour taxes everyone.`, `Threaten in two places. One envoy cannot be at both.`, `We never fill the square beneath the one We want. Consider why, and then forget that We said it.`],
    },
    draughts: {
      take: [`A seizure of assets. Noted, with interest. The interest is considerable.`, `That was one of Our better clerks.`],
      takeHers: [`Confiscated. You will receive a receipt.`, `It was compulsory. That is what We like about this game.`],
      chain: [`Two in one motion? That is not trade, Sovereign. That is piracy.`, `We should like that investigated.`],
      chainHers: [`One. Two. We believe the word is ‘consolidation’.`, `We do so enjoy it when the paperwork carries over.`],
      crown: [`Another crown at the table. How crowded. We shall see how long you can afford it.`, `Congratulations on your accession. We give it four moves.`],
      crownHers: [`Crowned. It took one march and no relatives. If only it had been so the first time.`, `A queen, by her own effort. You may bow. It need not be deep.`],
      plan: [`You are obliged to accept whatever We offer. Examine Our generosity with care.`, `Guard your far row. An unwatched border is an invitation, and We are always invited.`, `Three for two is a bad bargain only if one cannot count what it buys.`],
    },
    shogi: {
      check: [`Our king is under pressure. We have sent him a fan.`, `Check? In Our own palace? The nerve of it. Well done.`],
      checkHers: [`Check. Your king may begin composing his abdication.`, `We are at your gate, Sovereign, and We have brought luggage.`],
      take: [`He has defected. We never liked his handwriting.`, `Keep him. He will ask for a pension by the third day.`],
      takeHers: [`He has reconsidered his loyalties. Everyone does, once they have seen Our rates.`, `A transfer of staff. Welcome. Your desk faces your old master.`],
      plan: [`The pieces on the board are the army. The pieces in the hand are the treasury. We always know which wins.`, `We are not attacking your king. We are buying the houses round him.`, `Never spend your best piece early. The best is for the end of an argument.`],
    },
    tiles: {
      rare: [`That was Our portrait, and yours. You have removed both from the national collection.`, `Three points. We are aware of Our market value, and that was an insult.`],
      rareHers: [`You and Ourself, acquired together. An excellent merger.`, `Three, for the pair of us. We shall not be reselling.`],
      stir: [`A dead market. Shuffle it. It always works, and nobody ever asks how.`, `No matches. We have sat through dinners like this.`],
      plan: [`Every pair that you lift uncovers stock for your competitor. We are your competitor.`, `Buy treasures, leave herbs. We have just given you a commercial education.`],
    },
    crane: {
      past: [`Above Our mark! We shall have the sky re-surveyed.`, `It cleared the lot. We feel that a tariff was evaded.`],
      near: [`Within a gate of Our record. We gripped the table. Strike that from the minutes.`, `So near. We were already drafting the denial.`],
      low: [`That was not a flight. That was a delivery.`, `Short, steep and expensive. We have had ministers like that.`],
    },
    pitch: {
      in: [`In. We concede that it had a certain line.`, `Two. Do not look at Us for applause. Very well. A little.`],
      inHers: [`In, and nobody carried it there. We should like that written down.`, `Two! We mean: two.`],
      ear: [`The ear? That is a hole for a string, Sovereign, not for an arrow!`, `Three. We are going to need to see your permit for that wrist.`],
      earHers: [`Through the ear. We shall allow you a moment to look at Us.`, `Three points. Naturally. *Her fan is moving extremely fast.*`],
      miss: [`You have invested heavily in the floor.`, `Overdrawn. In every sense.`],
      missHers: [`The vase was not informed that it was Our turn.`, `That arrow has been dismissed from Our service.`],
      plan: [`Two is income. Three is speculation. We were a very careful princess, once.`, `The vase has relocated. So does all capital, when it is frightened.`],
    },
  },
  claims: {
    day: [
      { line: `The defeated party owes reparations. We shall take them in silk: that sleeve, here, for Us to lean on while We read. For one hour. Longer, if the document is dull.`, pay: ["Is it dull?", "Both sleeves are yours"], back: `It is the dullest treaty in the archive. *She has settled in entirely.* We chose it with great care.` },
      { line: `We require a formal concession, in your own words, and with a kiss of the hand. The hand is here. We have been holding it out for some time.`, pay: ["I concede", "Which finger won?"], back: `Hm. Acceptable. *It takes her a while to remember to take the hand back.* The other may also have grievances.` },
      { line: `Our prize is information. What did you think of Us, at the very first audience? The uncensored text, please. We have been very patient.`, pay: ["Terrifying", "Overdressed and lonely"], back: `...We see. *The seal has stopped tapping.* That is annoyingly accurate. We shall require another win before We admit to it.` },
    ],
    night: [
      { line: `I have won, and I have decided on tribute. You will be appraised. *She lets fall the outermost robe of state, and does not look to see where it lands.* Now look at me. I shall watch which part of it you value first.`, pay: ["Everything, at once", "I’ll need a second look"], back: `Your pulse went up before your eyes did. I have never read a report I liked so much.` },
      { line: `By the terms of your surrender, you may not touch anything for the next hundred breaths. I may touch whatever I like. It is a very unequal treaty. *She unfastens one pearl button, and makes a small note of your expression.*`, pay: ["Where do I sign?", "I want to renegotiate"], back: `Fifty-one. Fifty-two. You are being so brave, {name}. I could be bribed, you know. Ask me how.` },
      { line: `The loser unpins my hair. All eleven pins, slowly, and in the right order. You may look at me in the glass while you work. I dressed for it to come down.`, pay: ["Ten to go", "What’s the hurry?"], back: `You have dropped two, and lost count of the rest. *She does not turn round.* Do go on. I am in no hurry to be a princess again.` },
    ],
  },
};
