import type { MaidenPlays } from "./types";

/** Queen Leng Shuang: verdicts, not chatter; the ice creaks when she is pleased. */
export const PLAYS_LENGSHUANG: MaidenPlays = {
  id: "lengshuang",
  plays: {
    four: {
      three: [`Three. We had seen it. *She had not seen it.*`, `You have three. That is one too many, and one too few. We shall see to it.`],
      threeHers: [`Three of Ours stand in line. We give formal notice.`, `Observe. Three. We would not have it said that We won by silence.`],
      block: [`Refused. Correctly.`, `You closed the pass. Captain Ruan would have given you a chestnut.`],
      blockHers: [`No.`, `The gate is shut, Sovereign. It was always going to be shut.`],
      slip: [`You had won. You did not take it. Is this mercy? We do not accept mercy.`, `There was a winning stone. We have marked where. In ink.`],
      plan: [`The middle column holds four roads out of every five. We garrison it first.`, `Two threats. One guard. That is the whole of siegecraft.`, `Beware the square above your own stone. You are building Our staircase.`],
    },
    draughts: {
      take: [`A soldier of Ours. He will be entered in the ledger.`, `Taken lawfully. We have no complaint. *The table is noticeably colder.*`],
      takeHers: [`The law required it. We enjoyed the law.`, `One. Removed from the field with honours.`],
      chain: [`Two in one stroke. That was well struck. We are furious.`, `You continue? You may continue. Apparently you may continue twice.`],
      chainHers: [`One. The path went on. Two. We do not leave a road half walked.`, `That was Our plan. We should like it known that there was a plan.`],
      crown: [`Another crown. They are heavier than they look. He will learn.`, `He crossed the whole of Our country alone. We respect that. We shall hunt him.`],
      crownHers: [`Crowned. This time nobody died for it. It is quite pleasant.`, `She may now walk backwards. We have never had the use of that.`],
      plan: [`You must take what is offered. So We offer. Consider that a warning.`, `Hold the back rank. We have never lost a wall that had somebody on it.`, `Move the ones at the side last. Snow gathers at the edges.`],
    },
    shogi: {
      check: [`Our king has been addressed without appointment.`, `Check. He does not flee. He relocates.`],
      checkHers: [`Check. Stand, or kneel. There is no third move. There may be a third move.`, `Your king is cold, Sovereign. It is Us at the door.`],
      take: [`He is yours. See that he is given boots.`, `You take Our man, and he serves you at once. We shall not look at him.`],
      takeHers: [`He may keep his sword. It now points the other way.`, `Captured, fed, enlisted. Frostveil has always done it so.`],
      plan: [`Count what We take. It returns without a sound. So does snow.`, `Do not pursue the king. Occupy the ground he needs.`, `A piece defended twice is a wall. A piece defended once is a wish.`],
    },
    tiles: {
      rare: [`That pair was Us. We had not realised that We could be won for three points.`, `You took the two faces. We were keeping them for last. No reason.`],
      rareHers: [`You, and Us. Three points. *She sets the tiles down side by side, exactly parallel.*`, `Found. They were under the frost lotus. They have been moved somewhere warm.`],
      stir: [`Disorder. Very well. Stir. We shall look away.`, `Nothing answers to anything. We know councils like this.`],
      plan: [`Remember what you uncover. We remember all of it. It is a curse, and it is worth points.`, `Take first the pair that opens nothing for Us. Few ever do. We are grateful to them.`],
    },
    crane: {
      past: [`Beyond Our mark. We... *The window behind her has frosted over in feathers.* That was well flown.`, `It passed. We shall need a new mark. And a new crane.`],
      near: [`One gate short. We did not lean forward. Our chair moved.`, `Near. That is a word We use about avalanches.`],
      low: [`It fell. We have seen falls with more ambition.`, `Again. Lightly. You are not breaking a door.`],
    },
    pitch: {
      in: [`In. Adequate.`, `It stands in the mouth. So it was not luck the last time. Hm.`],
      inHers: [`In. As We said.`, `Two. Our hand does not shake.`],
      ear: [`The ear. *She rises, inspects it, and sits down again.* It is the ear.`, `Three. We forbid you to look like that about it.`],
      earHers: [`Through the ear. We intended the ear. That is the official account.`, `Three. You may applaud. Once.`],
      miss: [`Your arrow has surrendered to the carpet.`, `You breathed. One does not breathe.`],
      missHers: [`The vase flinched.`, `We missed. Write nothing down. *She is reaching for the ledger to stop you.*`],
      plan: [`Two, five times, is ten. We do not gamble on ears. We have now thought about it for some time.`, `The vase has been moved. Measure. Then measure your arm.`],
    },
  },
  claims: {
    day: [
      { line: `The victor names a forfeit. You will wear Our second-best cloak until sunset. You looked cold. That is not the reason. It is a forfeit.`, pay: ["A cruel sentence", "It smells of you"], back: `*The lake outside gives one long, delighted crack.* It is a cloak. It smells of cloak. Keep it a day longer.` },
      { line: `We won. We claim one smile, of the kind you made on the eleventh of last month, at the bridge. We have it written down. It was not finished.`, pay: ["Like this?", "You wrote it down?"], back: `Yes. That. *She writes nothing, and looks for rather a long time.* It has been entered elsewhere.` },
      { line: `Your forfeit is to warm Our hands. The gauntlets are off. It is a practical matter. Winter is long, and We have won.`, pay: ["Both of them", "They’re ice"], back: `They were. *Several breaths pass.* They are no longer. You have not been dismissed.` },
    ],
    night: [
      { line: `I have won, and the prize is mine to name. I have practised saying it. *She puts off the white fur, and folds it very straight.* Look at me as if I were not a queen. That is the prize.`, pay: ["I already do", "Come here and see"], back: `Oh. *The frost on the window has quite gone.* I had a second sentence. I do not appear to need it.` },
      { line: `The defeated will remove one item of armour. You are not wearing armour? How careless. Then something else must serve. I shall look at the ceiling. I shall remove one, too, for courage.`, pay: ["You’re not looking up", "Whose courage?"], back: `I looked at the ceiling once. It was dull. I have a very good memory, and I intend to use all of it.` },
      { line: `By law, the loser may be held until morning. I wrote the law just now, on the inside of my sleeve. *She turns back the sleeve so that you may see, and does not stop at the wrist.* Read as far as you please.`, pay: ["I plead guilty", "Held how?"], back: `Tightly. That is the legal term. You may appeal at dawn. I do not expect that you will.` },
    ],
  },
};
