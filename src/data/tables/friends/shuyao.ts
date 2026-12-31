// Shu Yao, the ghost bride, at her own table: jade tiles, and an evening duet of soul bells and guqin.
import type { FriendWords } from "./types";

export const FRIEND_SHUYAO: FriendWords = {
  id: "shuyao",
  game: "tiles",
  pick: "The tiles, if it please you. Your face is on one of them. This one has been keeping it dusted.",
  plays: {
    pitch: {
      in: ["In. That arrow was very well brought up.", "Two for the Sovereign. This one will ring the small bell.", "Straight down the throat of it. The vase bore it with dignity."],
      inHers: ["Left hand. Her mother would have tied it to the chair.", "In. Kindly note that this one’s sleeve stayed out of it.", "There. Paper or arrows, it is all in the letting go."],
      ear: ["The ear! *Every lantern in the room brightens.* They had meant to be discreet.", "Three. My father threaded lantern wire through wider eyes than that, and swore.", "It was the smaller hole, and you saw it first. This one is taking up gambling."],
      earHers: ["Three, if it please you. This one will now be unbearable for a short while.", "The ear. Somewhere a magistrate wishes he had offered gold.", "Oh. It went in. This one had been aiming politely to one side."],
      miss: ["It has gone under the cabinet. This one can reach through, if you will look away.", "That was very near. This one blew on it. She does apologise.", "The floor has it. The floor was ready."],
      missHers: ["This one forgot to be solid at the important moment.", "Wide. A goose could have done it, and this one says so with loathing.", "On the rug. The left hand is blaming the right."],
      plan: ["The vase has moved since your last throw. Look at it again before you trust your arm.", "If you are ahead, be content with the mouth. The ears are for the desperate, and for this one.", "This one means to try an ear next. She tells you so that you may worry."],
    },
    tiles: {
      rare: ["You have taken the two of us. Three points. This one is trying not to glow.", "Your face and this one’s, out of that whole heap. We were not even far apart.", "There goes the pair she was saving. You may keep it, on condition that you do keep it."],
      rareHers: ["Here you are. This one knew the tile at once. It is the one that looks tired.", "You and this one. Three, if it please you. She has put us in her sleeve, beside the bell."],
      stir: ["No pair is free. This one will stir them. Pay no heed to anything that moves by itself.", "Round they go. It sounds like hail on oiled paper."],
      plan: ["A tile is free with nothing lying on it and one long side open. The dead have similar difficulties.", "Lift from the top while you can. What lies underneath helps nobody, and this one speaks from experience.", "Look at what you uncover before you uncover it. The next hand at the stack is mine."],
    },
  },
  claims: {
    day: [
      {
        line: "This one wins, if it please you. Her forfeit is one name, painted on one lantern, by you, left-handed as she does it. The dead do not mind a wobble. They do mind blots.",
        pay: ["I’ll need a bib", "Give me the brush"],
        back: "*She steadies the lantern with one finger.* It leans like a man going home late. He was a wheelwright called Shan, and by all accounts he leaned, too. He will be delighted.",
      },
      {
        line: "She has won, and she knows what she wants. Walk with her to the gatehouse and back. There are geese. You need only keep to the goose side.",
        pay: ["I’ll bring a stick", "Must I greet them?"],
        back: "No stick. They would remember it. *She takes your arm, very firmly for a ghost.* If they hiss, we shall not run, Sovereign. This one will float, rather fast, and you may keep up.",
      },
    ],
    night: [
      {
        line: "This one has won, and nobody is awake but the lamps. She has thought about her prize, and it is to be looked at. *Her pale sleeves drift a little from her shoulders.* Like this, if it please you.",
        pay: ["I am looking", "Come nearer the lamp"],
        back: "When she was laid out they told her to keep still, and she has kept still ever since. She has had no practice at all in being seen. Do not look away yet. The lamps can see to themselves.",
      },
      {
        line: "The stakes changed at dusk, Sovereign. You did not ask. *She has let the lamp shine on her, and for once not through her.* You must say one true thing about what you see. She will know if it is not.",
        pay: ["You’re beautiful", "May I say two?"],
        back: "*The whole room has gone rose-coloured.* That was true. This one had a modest answer prepared, and it seems to have left through the wall. Say it once more, closer. The hall is draughty.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "shuyao_g_oil",
        about: ["meiying"],
        when: { arc: "b_lantern_and_foxfire" },
        line: "Mei Ying went to the oil merchants’ guild wearing this one’s face, and haggled. This one has never haggled in her life. We now pay half, and four grown men take their hats off when she floats by.",
        replies: [
          { say: "How did she manage it?", back: "She told them that she remembered their grandfathers, and what each had owed. It was quite true. She does. She was only wearing the wrong person when she said it.", later: "The guild has sent this one a ham, with their deep respect. Mei Ying ate it. She said that it had been frightened out of them in her honour." },
          { say: "Did you apologise to them?", back: "Yes, the same evening. They went white and took off another tenth. This one has stopped apologising to merchants." },
        ],
      },
      {
        id: "shuyao_g_sleeve",
        about: ["luchen", "linyue"],
        line: "Lu Chen gives his rest days to trimming our wicks. He greets every light. Good morning, Auntie. Good morning, sir. He has set fire to the same sleeve three times, and each time he begged the lantern’s pardon.",
        replies: [
          { say: "Do the lanterns mind him?", back: "They burn up when he comes in. One was a grandmother of nine. This one believes she is trying to see how thin he is.", later: "Lu Chen has been told about the grandmother. He eats his noon bun in front of her now, very thoroughly, and holds up the empty hand." },
          { say: "Somebody shorten his sleeves.", back: "Lin Yue did. Then he leaned further in, and it was the collar. She is considering a wet coat." },
        ],
      },
      {
        id: "shuyao_g_moss",
        about: ["yaoling"],
        line: "Yao Ling sent moss for the damp wall. It has flowered. This one wrote to thank her, and she wrote to thank this one for the thanks. We are at the eleventh letter. Neither of us knows how one stops.",
        replies: [
          { say: "Simply don’t answer.", back: "One could not. She would think the moss had failed. The last letter had a pressed fern in it, Sovereign. It was an escalation.", later: "It is over. Yao Ling came in person, and we stood and nodded for some time. Then she asked for the paste recipe. We are now obliged to be friends." },
          { say: "Is the moss as bad as that?", back: "It is charming moss. It hums at noon. This one had a perfectly good dead wall, and now she catches herself wishing it good morning." },
        ],
      },
      {
        id: "shuyao_g_aunt",
        about: ["qingmo"],
        when: { flag: ["ch8_lantern_names_restored"] },
        line: "Since the names were put back, their families write to us. Qing Mo sorts the letters. One household is deeply honoured, and asks whether Great-Aunt Po could be moved from the window. She always said a draught would kill her.",
        replies: [
          { say: "Was it a draught?", back: "It was a hero’s horse. Qing Mo looked it up. We have not told the family so. We have told them that she is beside the stove now, and that is also true.", later: "Great-Aunt Po’s people came, nine of them. They sat round one lantern and complained about the price of onions. This one has never seen her burn so high." },
          { say: "Did Qing Mo approve?", back: "She said that the placing of aunts lies outside the Annals. Then she carried the stool across herself, and asked the lantern whether that was better." },
        ],
      },
      {
        id: "shuyao_g_stare",
        about: ["qinshuang", "sutang"],
        line: "Qin Shuang challenged this one to a staring match, for honour. We began at noon. This one does not need to blink, Sovereign. It was nearly supper before anybody told her.",
        replies: [
          { say: "Who told her?", back: "Su Tang, out of pity, when the crowd had finished the dumplings. This one would have mentioned it herself, but one is not supposed to speak first.", later: "Qin Shuang wants a rematch, at something the dead are bad at. We settled on sneezing. This one has bought pepper, and is not hopeful." },
          { say: "Did you enjoy it?", back: "Very much. She has gold flecks in the left eye. Nobody living looks at this one for five hours together, and she had to shout to do it." },
        ],
      },
      {
        id: "shuyao_g_parcel",
        night: true,
        about: ["yemo"],
        line: "Ye Mo passed this one in the corridor, and remarked to the wall that a ghost with a sovereign of her own ought to have a better nightgown. An hour later there was a parcel. This one had not thought to dress for bed. She is dead.",
        replies: [
          { say: "Are you wearing it now?", back: "Under four layers. *Quite steadily.* This one mentions the number in case it should be of use to you.", later: "Her Majesty enquired whether the nightgown had given satisfaction. This one replied that it had been noticed. ‘I should hope so,’ said Her Majesty, and went off humming." },
          { say: "What colour is it?", back: "Black. This one has only ever been red, or white. The glass does not always trouble to keep her, so she cannot say how it looks. Somebody will have to tell her." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "They say that {realm} is yours. There will be burying grounds there that this one has never visited. She has packed a bag. It is mostly string and paste.",
          replies: [
            { say: "I’ll send an escort.", back: "Two will do, if they can whistle. The dead of a new country are shy of armour. This one will ask them who they were before anybody asks them whose they are." },
            { say: "How many lanterns?", back: "Four hundred to begin with. The mothers always come forward last, so one must keep some paper back." },
          ],
        },
      ],
      arrival: [
        {
          line: "This one has met {who}. She had meant to use the door, and forgot. There was a small scream, and then a very handsome apology, from both sides at once.",
          replies: [
            { say: "Use the door, Shu Yao.", back: "She went back out and knocked. It was too late to help, but {who} was kind enough to say ‘come in’." },
            { say: "And your opinion?", back: "Somebody who apologises to a ghost has been well raised. There is a lantern by the bed now, for the stairs. Nobody need be told who left it." },
          ],
        },
      ],
      wedding: [
        {
          line: "You have married {who}. This one lit the road herself, a hundred and eight lanterns, and not one of them went out. She stood at the very end, where one can see the whole street arrive.",
          replies: [
            { say: "It was the loveliest part.", back: "Every seam held. She came down it slowly, with her veil up, looking about her. Nobody had told her to hurry. This one was so glad of that." },
            { say: "Was it hard to watch?", back: "For the first ten lanterns. Then {who} stopped and asked this one to walk beside her for a little, because the red was a great deal to be in alone. So it was." },
          ],
        },
      ],
      office: [
        {
          line: "{who} has an office now, and a seal. This one made a lantern for the desk. It dims a little after midnight, whatever the work. She thought it kinder than a note.",
          replies: [
            { say: "Did you make me one?", back: "Yours has dimmed every night since you had it, Sovereign. You trim the wick and go on. This one has begun to make it a stubborn wick." },
            { say: "Will it be obeyed?", back: "The first week, no. In the second week {who} fell asleep on the ink stone. People do come round to a lantern." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}. This one was hanging paper when it reached the hall. Every flame leaned toward you, like people in a street when the drums go by. She found that she was leaning, too.",
          replies: [
            { say: "Did any go out?", back: "None. Two old gentlemen in the back row cheered. They have not agreed about anything in ninety years, and now they agree about you." },
            { say: "Am I still warm?", back: "Give this one your hand. *A cool thumb, across the knuckles.* Yes. She was a little afraid that you would be too bright to hold." },
          ],
        },
      ],
      shadow: [
        {
          line: "Somebody came in the night to do harm here, and met you. This one has his name already. He gave it at the door of the hall, quite civilly, and asked whether there was a queue.",
          replies: [
            { say: "Will you light him one?", back: "A plain one. This one does not ask what they did with their hands. She has put him next to a schoolmistress, who will." },
            { say: "Did he complain of me?", back: "He said that it was quick, and that you looked sorry about the carpet. This one told him that it was an old carpet." },
          ],
        },
      ],
      ruling: [
        {
          line: "Your ruling was read out in the lantern hall, for those who cannot come upstairs. There was a murmur. This one has learnt to tell a good murmur from the other kind.",
          replies: [
            { say: "Which kind was it?", back: "Good, with one cough. The cough was a tax clerk. He believes that you have missed a subclause, and he has been dead since the reign of Emperor Jing." },
            { say: "Do the dead care?", back: "They have grandchildren. And they were none of them ever read a judgement while it could still be mended. They like to be told in time." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "{who} beat you at {game}, one hears. The lanterns had it before supper. This one said that you must have been thinking of something else. She said it several times.",
          replies: [
            { say: "I was outplayed.", back: "Then this one will have to correct forty lanterns. They were so taken with the other story." },
            { say: "I was thinking of supper.", back: "It is a weakness she envies you. Sit. There is some, and she has not salted it herself." },
          ],
        },
        {
          line: "This one passed {who} in the gallery, looking extremely pleased. She did not ask. She was told anyway, all of it, throw by throw or tile by tile. You lost at {game}.",
          replies: [
            { say: "Was it told fairly?", back: "You came out of it with grace, and rather shorter than you are. This one put back the inches." },
            { say: "Haunt them for me.", back: "This one can manage a cold draught, about the ankles, on Tuesdays. Would that answer?" },
          ],
        },
      ],
      won: [
        {
          line: "You won at {game}, against {who}. This one has hung a small lantern in the window. It is a very small one. She did not wish it to be thought a remark.",
          replies: [
            { say: "It’s visible from the gate.", back: "Is it? How unfortunate. This one must have misjudged the oil." },
            { say: "{who} played well.", back: "She has hung one for that also, a little lower down. My father would have called it good for trade." },
          ],
        },
        {
          line: "{who} says that you cheated at {game}. Then that you were lucky. Then that you may, after all, have been good. This one only waited, and it came round by itself.",
          replies: [
            { say: "Do people always tell you?", back: "One stays quiet and pale, and looks at them. It worked on a magistrate. It has not failed since." },
            { say: "I was a bit lucky.", back: "This one will keep it. She has room for a great many secrets, and that one weighs hardly anything." },
          ],
        },
      ],
    },
    views: {
      meiying: "She steals from everyone but this one. What she took here she always brought back mended, and then she would complain about the workmanship. One hears her bells before one sees her, and this one has noticed that she only wears them on the way to our hall.",
      qingmo: "We began by trading. A forgotten name for a page of history, with receipts. Then one week she came with nothing to trade, and stayed until the oil ran out. She said that it was an audit. This one does not know anybody so shy with such a straight back.",
      yemo: "She found this one weeping in a stairwell, and said, ‘Not on the marble.’ Then she gave her a hall with a door that locks from the inside. This one has watched her be cruel to a great many people. It is always the ones who were not expecting kindness who get it.",
      yanluo: "He knocks. For two centuries he has been the only man in the Abyss to knock at a dead woman’s door. When somebody comes to us from his block, he walks behind them as far as the step, with his hat off, and gives this one the name, so that it will be spelt properly.",
      xiewuyou: "He sent wine on the anniversary of her death, every year, and never signed it. This one knew the paper. He would have you think that he forgets nothing because it is useful. Some of the things he remembers are of no use whatever, and he is ashamed of those.",
      sutang: "She asked this one, straight out, whether it had hurt. Nobody asks. Then she cried on a plate of plum cakes, and made her promise to say if the salt was too much. This one could not taste them in those days. She said that it was exactly right.",
      huaqian: "She thinks that dead people are owed something, and she looks about for the person who has not paid. This one finds it restful. She brought a knife to the hall as a gift. This one has no use for it, and has hung it where she can see it.",
      shenyi: "She bows to every lantern on the way in, and again on the way out, from the left, so that nobody is missed. It takes her an hour. This one once put out an extra chair, and she asked what offence it was for. We are teaching each other to sit.",
    },
  },
  pastime: {
    kind: "music",
    title: "Bells and Strings",
    place: "The lantern hall, at dusk",
    start: [
      "This one will ring a few notes. Give them back on the strings, if it please you. The hall is listening.",
      "The bells are for souls, mostly. They have been asking for something with a tune in it.",
      "Sit by the third lamp. She was a singing teacher, and she will not mind telling us.",
    ],
    mid: ["It grows a little longer now. So do evenings.", "Softly. The string will come to you.", "The third lamp is nodding. Pray do not look round.", "This one has added a note. She could not help it.", "Listen for the low one. It is easily missed, and it minds."],
    splendid: [
      "Every phrase, and then that last one of your own. *The lanterns are swaying, all together.* This one had a harmony ready, and for once nobody had to be sorry for it.",
      "This one’s bells have led the dead home for four centuries. No one ever answered them before. You had better come tomorrow, or they will ask.",
      "Not a slip. The singing teacher has gone quite blue. It is the highest mark she gives, and she wishes to know who taught you.",
    ],
    fair: [
      "One phrase went astray, and you went after it and fetched it back. This one liked that part best.",
      "A stumble in the middle. The bells covered for you. They are loyal, and one of them was a pickpocket.",
      "Very nearly. Your last note was not the one she would have chosen. She has been thinking about it ever since you played it.",
    ],
    poor: [
      "That was a tune for geese, Sovereign. *Her shoulders are shaking, without a sound.* Do play it once more. This one has not enjoyed anything so much since she died.",
      "Several lanterns have turned to face the wall. It is only tact. We shall begin again with two notes, and be very brave about the third.",
    ],
    talks: [
      {
        id: "shuyao_p_bell",
        line: "The bell in my sleeve does not take part, you will have noticed. It rang for a carp lantern when this one was sixteen, before the whole street. She lets it out once a year. The other bells are a little in awe of it.",
        replies: [
          { say: "May I hear it?", back: "*One clear note, small and bright as a spoon on glass.* There. That was not the day for it. She will have to call this a day as well.", later: "The silver bell has rung twice this week, by itself, in the sleeve. This one was only walking past your study at the time." },
          { say: "What became of the carp?", back: "A boy went through it with a kite. He was so stricken that she let him keep the tail. She was sixteen, Sovereign. She thought that there would be a great many carp." },
        ],
      },
      {
        id: "shuyao_p_letters",
        line: "This one is saving for a cart. The Lantern Post has houses in four cities now, and the letters travel by whoever is going. Last month a widow’s letter to her husband went round by way of a cheese fair.",
        replies: [
          { say: "I’ll buy you the cart.", back: "If it please you, no. The dead have been putting in a coin each. This one could not tell you where they get them. There is one from a dynasty that denies it issued any.", later: "We have the cart. It is painted red, and it squeaks. A gentleman in the second row asks that nobody oil it. It sounds like his mule." },
          { say: "Did the letter arrive?", back: "It did, and smelt of it. This one read it aloud at dusk, all the same. She could swear that his lantern laughed. He had been a cheesemonger." },
        ],
      },
      {
        id: "shuyao_p_song",
        line: "There is a harvest song that this one has only half of. The girl who sang it next door was married away before she reached the end. This one has asked nine hundred of the dead. They all know the same half.",
        replies: [
          { say: "Let’s finish it ourselves.", back: "Make up the end? *The nearest lamp jumps.* It would not be the right one. It would be ours, and nobody could tell us that we had it wrong. Yes. Give her the low string.", later: "This one has hummed our ending to the hall. Forty of the dead now say that that was how it always went, and would you kindly stop altering it." },
          { say: "What is it about?", back: "Radishes, and a man called Second Brother who will not get out of bed. It is a very stirring half." },
          { say: "Somebody living may know.", back: "This one had not thought to ask them. One does get into the habit of one’s own street. She will send a note to the kitchens." },
        ],
      },
    ],
  },
};
