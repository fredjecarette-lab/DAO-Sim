import type { MaidenPlays } from "./types";

/** Empress Hua Qing: has just found out that nobody ever let her lose, and is learning to win honestly. */
export const PLAYS_HUAQING: MaidenPlays = {
  id: "huaqing",
  plays: {
    four: {
      three: ["You have three. Nobody at court would ever have let me see that. How bracing.", "Three. I notice you did not cough politely first."],
      threeHers: ["I have three, villain. I made them myself. You are permitted to be alarmed.", "Three in good order. The fourth has been sent for."],
      block: ["You stopped me. You actually stopped me. *She looks positively radiant.* Do it again and I shall have you banished.", "Blocked. In three thousand years, not one minister has dared."],
      blockHers: ["Petition denied.", "That column is the Empress’s. It has just become the Empress’s."],
      slip: ["You could have won. Tell me that you did not let that pass on purpose. I shall know.", "There was a winning stone, and you did not place it. I am checking your face for courtesy."],
      plan: ["The centre must hold. I have said so in eleven edicts, and it is true here as well.", "Two threats at once. The generals call it a fork. I call it Tuesday.", "Before you place it, consider who will stand upon it. I never did, and I got ministers."],
    },
    draughts: {
      take: ["He served well. No, truly, he did. You have beaten somebody.", "Taken, and without so much as a bow. Good."],
      takeHers: ["Forgive me, the statute compels it. I drafted a great many statutes.", "Retired from service. Without a pension."],
      chain: ["Two! Is that legal? I shall look it up. I hope that it is legal.", "You did not even pause for breath. Lü would have fainted."],
      chainHers: ["One, and the road continued, so I continued. Two. Oh, I liked that.", "I should apologise. I find that I am not going to."],
      crown: ["He walked it alone, and he earned it. That is more than most of my line can say.", "Your man is crowned. I shall send a gift, and then an army."],
      crownHers: ["Crowned at the far end, by walking. No incense, no regent. I should have liked that.", "There. I know exactly how her neck feels."],
      plan: ["You are obliged to capture. So the question is never what I lose. It is where you land.", "Mind your back row, I said. You are not minding it.", "I have eight thousand maps of how to retreat with dignity. I am looking for the other one."],
    },
    shogi: {
      check: ["My king is in danger, and nobody is running in to tell me it is a rehearsal. Marvellous.", "Check. He will move. He will not hurry."],
      checkHers: ["Check, villain. I have waited three thousand years to say it to somebody who minded.", "Your king is requested to account for himself."],
      take: ["He was a good officer. He will write you very long reports.", "Then he is yours. I shall want him back. I always want them back."],
      takeHers: ["Clause nine. He keeps his rank, changes his coat, and starts at once.", "Welcome to the service. Breakfast is at five. I am sorry about that."],
      plan: ["Reserves win wars. What I hold in my hand frightens me more than what I have on the board, and it is mine.", "I shall not strike yet. I shall simply arrange matters so that you cannot.", "A pawn that reaches my far rank turns to gold. I have never seen it happen in a ministry."],
    },
    tiles: {
      rare: ["You have won my portrait, and yours. The Long Gallery has been after that pair for years.", "Three points. I should have hidden us better."],
      rareHers: ["There we are, villain, side by side. Nobody arranged it. I looked for it myself.", "Three. I knew that profile at once. Yours, I mean."],
      stir: ["Nothing corresponds to anything. It is the Ministry of Rites in a box. Stir it.", "Dissolve the assembly and seat them again."],
      plan: ["Sort first, and then lift. I should like to be reckless, but the tiles are so very sortable.", "You are taking herbs while the treasures lie open. I have said nothing. I am saying nothing."],
    },
    crane: {
      past: ["Past my mark, and nobody held the wind back for you! I should have noticed. I notice everything now.", "Well flown. *She is on her feet, and sits down again as if she had not been.*"],
      near: ["One gate. One! I was not gripping the armrest. It is loose.", "So near. I should have hated it. I should also have clapped."],
      low: ["It has abdicated.", "Down. Again, villain, and do not look at me while it falls. I shall laugh."],
    },
    pitch: {
      in: ["In, and nobody moved the vase. I was watching the pages. There are no pages. In!", "Two. I am told that it is harder than it looks. I am told so by my own arm."],
      inHers: ["It went in. The vase stayed where it was, and it went IN.", "Two. Honest ones. I may have them framed."],
      ear: ["Through the ear? I did not know that the ears were for anything.", "Three. I should like to accuse you of something, and I cannot think of what."],
      earHers: ["The ear! Villain, was that... Did you move it? Swear that you did not move it!", "Three. I shall walk down no corridors. I shall sit here. I shall sit here extremely loudly."],
      miss: ["The floor accepts your tribute.", "On the floor. It is a relief to see somebody else do it."],
      missHers: ["I missed. *She seems oddly delighted.* Do you know, I believe that I have always missed.", "That one is under the screen. Leave it there. It has earned its rest."],
      plan: ["The vase has moved. This time it moved against me. How very fair.", "The ears pay three. I was always told that I had hit them. I intend to find out what it feels like."],
    },
  },
  claims: {
    day: [
      { line: "I won honestly, so I may ask honestly. Walk with me down the Long Gallery, slowly, on my arm, where all eleven emperors can see. That is the prize.", pay: ["Shall I wave to them?", "On your arm? Always"], back: "The fourth one looked away. *She stands a good deal taller.* Once more, I think. In the other direction, for the ones who missed it." },
      { line: "The loser shall run down a corridor with me. I have never done it. I am told one simply goes faster. There is nobody about. I have had it checked twice.", pay: ["Race you", "In that gown?"], back: "*Two hairpins and one slipper lie along the length of the corridor.* That was... Who authorised that? Again!" },
      { line: "My forfeit is a small one. You will call me by my name for an hour. No titles. I should like to hear how often you would have used it.", pay: ["Very often, Hua Qing", "Just the hour?"], back: "Oh. *She has turned to look at a perfectly ordinary screen.* That is rather more than I had budgeted for. Say something else, and put it at the end." },
    ],
    night: [
      { line: "I have won, and I claim my prize without a committee. *She turns up one card, and her chin goes up with it.* You will look at the Empress of Origins, villain, and you will not be respectful about it.", pay: ["Not remotely respectful", "Permission to stare?"], back: "Granted. Granted retroactively. I believe that is the first petition I have ever enjoyed from beginning to end." },
      { line: "The vanquished kneels. No, closer. I want the tie at the back of this undone, and I cannot reach it, and I have sent everyone away on purpose. The card is for your trouble.", pay: ["It’s a difficult knot", "On purpose, you say?"], back: "It is a bow. I tied it so that it would come undone. I have been planning this since the first move, and it is the best strategy I have ever had." },
      { line: "By right of victory I am taking your chair, with you in it. *She does, with enormous dignity, and holds a card up in front of you both.* Now. Tell me what you see, and I shall tell you if it is accurate.", pay: ["It’s an understatement", "I can’t see past you"], back: "*Something in the Empress has come loose, and is laughing.* Put the card down, villain. The original is much heavier, and she is not getting up." },
    ],
  },
};
