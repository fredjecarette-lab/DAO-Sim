import type { FriendWords } from "./types";

// Su Qingxue: she runs the Frozen Well Sword Hall, and is finding that people do not come in numbered points.
export const FRIEND_QINGXUE: FriendWords = {
  id: "qingxue",
  game: "crane",
  pick: "The paper crane. I have folded this one along true lines. Whatever happens to it now is a question of character.",
  plays: {
    pitch: {
      in: [
        "Cleanly done. Two points. Your elbow stayed where an elbow belongs.",
        "It is in. I would award you the two points even if the rules did not.",
        "Correct. Do not look at me for approval, look at the vase. ...Very well. You may look briefly.",
      ],
      inHers: [
        "Two. I released on the out-breath. I tell you so that the contest may remain fair.",
        "In the mouth. It made a pleasant sound. I had not allowed for the sound.",
        "That was sufficient. *She straightens the remaining arrows until they lie parallel.*",
      ],
      ear: [
        "The ear. I have seen elders of Azure Peak miss a barn. I withdraw nothing I have said about your grip, but I am quieter about it.",
        "Three points, through a gap of two fingers. I should like to see that again, more slowly.",
        "That was not luck. I watched your eyes. They had arrived before the arrow did.",
      ],
      earHers: [
        "Three. I intended it. I find that it is still possible to be surprised by something one intended.",
        "Through the ear, without touching the rim. You may say something. I shall not mind.",
        "I aimed at the shadow inside the ring, not at the ring. That is the whole secret, and now you have it.",
      ],
      miss: [
        "You threw with your shoulder. Your shoulder was thinking of something else.",
        "It fell a hand short. That is a small error, and small errors are the ones worth having.",
        "Pick it up, please. An arrow should not be left to think about it.",
      ],
      missHers: [
        "I missed. *She regards the arrow on the floor as one regards a dishonest witness.*",
        "The vase had moved. I had seen that it had moved. I threw at my opinion of where it was.",
        "That is on the floor. I would ask you not to be gracious about it.",
      ],
      plan: [
        "The vase does not stay. Measure it afresh each round, as you would a man who has changed his stance.",
        "You need three. The mouth will not give you three. Therefore you must be brave, and I must watch.",
        "You are ahead. Take the wide mouth, and let me be the one who has to try something foolish.",
      ],
    },
    crane: {
      past: [
        "Past my mark. The left wing was a hair low, and it went on regardless. I respect that in a crane.",
        "Further than mine. I shall walk down and look at where it landed. I am not disputing it. I wish to see.",
        "You flew it as though the gaps were wide. They are not wide. Kindly tell me how that is done.",
      ],
      near: [
        "Three roofs short of mine. I held my breath for the last two, which was of no use to anyone.",
        "So close. You tapped once out of worry, not out of need. It is a common fault. I had to have it trained out of me.",
        "It very nearly did it. I found that I was leaning. A crane is not assisted by leaning.",
      ],
      low: [
        "It has gone into the first pagoda. *She waits for a decent interval.* The pagoda is unharmed.",
        "That was brief. In its defence, it is paper, and it had only just been told that it could fly.",
        "Again. Lift earlier, and less. You are not throwing it at the sky, you are asking the sky a question.",
      ],
    },
  },
  claims: {
    day: [
      {
        line: "I have won, and I am told that there is a forfeit. I have considered several. I should like you to come to the sword hall on Thursday and make a mistake in front of my beginners. They believe that you do not.",
        pay: ["A large one, or small?", "Which mistake?"],
        back: "Drop the sword. It is the one they fear most. *She gives it further thought.* Then pick it up without any expression whatever. That is the lesson. I have never managed to teach it, because they do not believe me when I drop mine.",
      },
      {
        line: "The loser is to be of use. There is a kite in the pine behind my hall. It belongs to a student who has not mentioned it to me, and who has looked at that tree nine times since breakfast. You are taller than I am.",
        pay: ["You could simply fly up", "Hold my coat"],
        back: "I could. Then he would know that I had seen. *She holds your coat over her arm, sharply folded, and watches the path for you.* If anybody asks, the Sovereign was inspecting a pine.",
      },
    ],
    night: [
      {
        line: "I won. I had prepared a sentence for this, {name}, and I have now forgotten it. There is a card. It is of me. *She sets it down, squares its edge to the table, and then, with one finger, turns it face up.* That was the sentence.",
        pay: ["It was a good sentence", "Is there a second one?"],
        back: "There is. It has no words in it either. *She has gone pink to the ears, and for once she does not turn her head to hide them.* You may look for as long as you like. I have decided to find out how long that is.",
      },
      {
        line: "It is the custom that the winner chooses. I choose to be looked at. *She hears herself, and lifts her chin a further inch.* I have spent my life in front of people who saw a sword. Turn the lamp up, {name}. I shall turn the card.",
        pay: ["I see no sword at all", "Take your time"],
        back: "No. I left it in the rack, and I have not thought about it for an hour. *The card is over, and her hand comes to rest on yours, cool, and quite sure of itself.* Say what you do see. I shall not number it.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "qingxue_g_pin",
        about: ["waner"],
        when: { arc: "pa_marquis_red_letter" },
        line: "One: Ye Wan’er has returned the hairpin that she stole from me. Two: it is not my hairpin. It is a copy. Three: the copy is better. She has been watching me from doorways for three days, waiting for me to complain.",
        replies: [
          { say: "Then don’t complain", back: "I wore it to breakfast and said nothing. She dropped a spoon. *Something at the corner of her mouth is not under full control.* I had not known that one could win by wearing a thing. I may do it again on Friday.", later: "Ye Wan’er has confessed about the hairpin. She has the old one in a box, with a label. I told her that she may keep it. She asked for that in writing, and then she would not let go of the paper." },
          { say: "How is it better?", back: "The weight is truer, and there is a plum blossom on the underside, where only I should ever find it. I found it. I have not decided what to say, and so I have told you." },
        ],
      },
      {
        id: "qingxue_g_wall",
        about: ["ruoxi", "qinshuang"],
        when: { arc: "pa_fifteenth_duel" },
        line: "It is written down in ink that Qin Shuang is Ruoxi’s best opponent. I am entirely content. I merely asked Ruoxi, in passing, on the stairs, what that makes me. She thought about it for one whole flight.",
        replies: [
          { say: "And what did she say?", back: "‘You are the one I do not have to look for.’ *She turns her cup until its crack is facing her.* It is not a rank. I have been through every system of ranking known to me, and it is not in them. I believe that I prefer it.", later: "Ruoxi and I crossed the lower yard in the fog this morning. I could not see her at all. I did not look round. I thought that I would mention it to you." },
          { say: "Were you a little jealous?", back: "No. *The tea is examined.* I walked up and down the stairs twice more, to give her the opportunity of adding something. I would call that exercise." },
        ],
      },
      {
        id: "qingxue_g_comfort",
        about: ["linyue"],
        line: "A student wept in my hall. I had foreseen that it would occur, and had consulted Lin Yue beforehand. She said, ‘Sit down next to them.’ I asked what came after that. She said that nothing came after that. So I sat.",
        replies: [
          { say: "Did it work?", back: "For some time we both looked at a wall. Then I said, ‘The weather is adequate,’ and he laughed so hard that he had to be given water. I have reported it to Lin Yue as a success. She asked if she might tell people.", later: "Three students have now come to sit with me at the wall. Two of them were not even weeping. I have had a bench put there." },
          { say: "She is wise about such things", back: "She is. I used to think that there was a technique, and that Lin Yue was too kind to tell me that I lacked it. There is no technique. I found that far more alarming." },
        ],
      },
      {
        id: "qingxue_g_lecture",
        about: ["hanfeng"],
        line: "I invited Han Feng to lecture at the Frozen Well on the subject of courage. He was given an hour. He came in, looked at them all, and said, ‘Don’t stand where I stood.’ Then he asked if there was anything to eat.",
        replies: [
          { say: "The shortest lecture there is", back: "They wrote it down. Nobody spoke. Then one of the smaller ones put up her hand and asked him where he had stood. *She is silent a while.* He told her. It took the rest of the hour, and I have cancelled the next three speakers.", later: "My students have painted Han Feng’s lecture above the armoury door. He has asked me to have it removed. I said that I would look into it. I am still looking into it." },
          { say: "Was there anything to eat?", back: "There was soup. He pronounced it an act of war, and has since been twice to instruct the cook. He has not lectured the cook, either. He simply stands there and winces." },
        ],
      },
      {
        id: "qingxue_g_goose",
        about: ["yunxi"],
        line: "You know that Yun Xi tells people about the goose. I was eight, the pond was frozen, and the goose was of ordinary size. At last night’s supper it had a wingspan. An envoy asked whether it had been a demon.",
        replies: [
          { say: "Did you correct her?", back: "In writing. She thanked me most kindly for the note. This morning I learn that the goose has also ‘a cold, disdainful eye, not unlike Elder Pei’. *A pause.* That detail is accurate. I had forgotten it. I laughed on a public staircase.", later: "Yun Xi has sent me a painting of the goose. It fills the paper. I am in the corner, with a very small sword, and I am not retreating. I have hung it where visitors cannot see it, and I can." },
          { say: "Who won, in truth?", back: "The goose. I have never disputed that. I retired in good order and lost one shoe. I believe that it is why Yun Xi likes the story, and I have begun to suspect that it is why I do." },
        ],
      },
      {
        id: "qingxue_g_plates",
        about: ["shenlian"],
        night: true,
        line: "Shen Lian has lent me an illustrated volume. She said that it would broaden me. I have studied it with care, {name}, and I returned it with corrections. The woman in the third plate has her weight on entirely the wrong foot.",
        replies: [
          { say: "What did Shen Lian say?", back: "She laughed until one eyebrow ran, and she asked how I could be so certain. I said that one had only to try the stance. *She stops. The colour climbs slowly past her collar.* I had meant alone. With a chair. It was for the sake of accuracy.", later: "Shen Lian is printing a new edition, {name}. There is a line in the front of it. ‘Footwork revised by a lady of Azure Peak.’ I have written to three booksellers. It is already sold out." },
          { say: "Show me the correct foot", back: "*She looks at you for exactly as long as it takes to be sure that you mean it. Then she rises, and holds out her hand.* The left. It is a question of balance. You will have to stand rather closer than the artist did." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "I have read the reports from {realm} twice over. The first time I read for the tactics. The second time I read for how many went home. It was the second reading that I wished to congratulate you upon.",
          replies: [
            { say: "You trained half of them", back: "I did. They held their line, and then they held their tempers. *She lays one finger on the edge of your sleeve, as lightly as snow.* The second of those I did not teach them. They had been watching you." },
            { say: "And the tactics?", back: "Sound. The left was thin for a quarter of an hour. I have drawn a diagram. I shall give it to you tomorrow, because I am told that one does not do so on the day." },
          ],
        },
      ],
      arrival: [
        {
          line: "I have made the acquaintance of {who}. I offered my hand, my name, and a written summary of the bell times. The third was received with a very odd expression. Then it was folded and kept. I regard that as promising.",
          replies: [
            { say: "It was a kind thing to write", back: "It was only a list. When I came here nobody told me which bell meant food, and I went hungry until the fourth day rather than ask. I should not like that to happen twice." },
            { say: "Did you smile?", back: "I had planned to. I practised beforehand, at a window. It may have arrived somewhat early, and gone by the time that it was wanted." },
          ],
        },
      ],
      wedding: [
        {
          line: "I stood guard at the door during your wedding. I had not been asked to. I found that I wished to be the reason nothing went wrong. When {who} passed me, she stopped and set my collar straight. I had thought that nobody but me noticed collars.",
          replies: [
            { say: "She was glad you were there", back: "She told me so. I replied, ‘The hinges are sound.’ *She closes her eyes for a moment.* I am going to write her a letter. It will contain a number of better sentences." },
            { say: "You might have sat with us", back: "I did, after the gong. There was a chair with my name on it, and somebody had put candied hawthorn on the plate. I sat down so quickly that I forgot about the door." },
          ],
        },
      ],
      office: [
        {
          line: "You have put a seal into the hand of {who}. I went to pay my respects, and found three petitioners being given tea before they had been asked their business. I had been about to offer advice. I drank the tea instead.",
          replies: [
            { say: "What advice was it?", back: "To give them tea. It was my first point. My second was about the draught from the window, and by then somebody had already seen to that as well." },
            { say: "Would you want such an office?", back: "No. I have thirty students and a well. *She thinks it over with her usual honesty.* I should like to be asked, now and then. So that I may go on saying no." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}. I was in the middle of a form when it happened, and every blade in my rack turned to point at your mountain. So did mine, and I was holding it. I stood there like a weathercock in front of the whole hall.",
          replies: [
            { say: "What did you tell your students?", back: "‘Observe.’ They observed. One of them asked whether swords could be proud of a person. I said that it was a most unscientific question, and then I found that I had to go and see to the lamp." },
            { say: "Will you test me, then?", back: "Tomorrow, at first light. I shall not go easily with you. *She pauses at the threshold of it.* I have not been so eager to be beaten since I was nineteen. Do not repeat that." },
          ],
        },
      ],
      shadow: [
        {
          line: "You dealt with that threat in person. I heard of it from the kitchen, after it was over. I would have come. I was ready at the gate for some time, in fact, facing the wrong road.",
          replies: [
            { say: "Next time, we go together", back: "Yes. *It comes out before you have quite finished.* I shall keep a cloak by the door. I shall keep two. You are never dressed for the weather when you are angry." },
            { say: "It was quick", back: "So I was told. I walked out this morning and read the ground. One foot of yours slipped, by the second stone. I have been thinking about that stone all day. I had it moved." },
          ],
        },
      ],
      ruling: [
        {
          line: "I attended your last ruling. I had written my own verdict beforehand, sealed, to compare the two. They did not agree. I walked round the Frozen Well for an hour, and then I burned mine.",
          replies: [
            { say: "What had you written?", back: "What the law says. It was quite correct. You had seen that the man’s coat was buttoned by somebody who loved him, and you asked who was waiting at home. There is no column for that. I am going to add one." },
            { say: "You should have shown me", back: "I may, next time. We could disagree across a table, with tea. I have discovered that I like it, with you. At Azure Peak one was not permitted to enjoy being wrong." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "I am informed that {who} defeated you at {game}. I have asked for an account of the play. For my own interest. I have no plans to visit anybody with a list of questions.",
          replies: [
            { say: "Please don’t visit anyone", back: "Then I shall merely nod to them, in the corridor, at length." },
            { say: "It was a fair defeat", back: "Those are the useful ones. Sit down. We shall find the move, and then we shall have something to eat." },
          ],
        },
        {
          line: "{who} has beaten you at {game}. I note that you do not look sorry. I spent my youth learning to lose like that, and you seem to do it out of good temper.",
          replies: [
            { say: "The company was good", back: "I see. *She makes a small mark on the paper in front of her.* I had left ‘the company’ out of the reckoning. That explains a great many results." },
            { say: "I’m weeping inwardly", back: "Then you do it very tidily. I approve." },
          ],
        },
      ],
      won: [
        {
          line: "You were victorious over {who} at {game}. I have been told so by four people, one of whom acted it out with cutlery. The cutlery was persuasive.",
          replies: [
            { say: "Which one was I?", back: "The ladle. I raised no objection. It had a certain bearing." },
            { say: "It was a hard match", back: "I am glad. An easy victory teaches nothing, and I have to teach on Thursday." },
          ],
        },
        {
          line: "So, {who} fell to you at {game}. I should warn you that I have been studying, in the evenings. It is not for any purpose. I simply mention that I have been studying.",
          replies: [
            { say: "I’m trembling already", back: "You are eating a biscuit. *She moves the plate an inch nearer to you.* Tremble afterwards." },
            { say: "Studying me?", back: "Your openings. Your hands were in the way, and so I have had to study those as well." },
          ],
        },
      ],
    },
    views: {
      waner: "Ye Wan’er never says a true thing in a straight line. I used to stop listening at the first bend. Now I walk the whole way, and at the end there is generally something small, sitting there, that she did not think anyone would come for. I bring it back. She calls me a dreadful bore, and holds on to my arm.",
      ruoxi: "We have spoken, I estimate, for two hours in all our acquaintance. I know the sound of her left boot. I know that she sleeps badly before a thaw. If I were told that Ruoxi had fallen, I should ask what she had been standing in front of, because she would not have moved for less.",
      linyue: "I admired somebody once who did not deserve it, and she was the one who paid. I have never known how to put that to her. Lin Yue put it to me instead, over the bandages. She said, ‘You were being hopeful. I’d like you to stay like that.’ I have been trying to obey.",
      yunxi: "Yun Xi says that my mind is a well-swept courtyard. I took it for praise, and was pleased for a month. Then she asked me where the leaves went. *A pause.* I have left one corner of the hall unswept since then. A wren has moved in. I have not told her. I expect that she knows.",
      chilian: "Chi Lian blew steam at me the first time that we met, and I wrote her down as an insult. She does it to people whom she thinks look cold. It took me two winters to understand that I was being offered something. I sit beside her now, at council. It is the warm side of the table.",
      luchen: "Lu Chen believes whatever he is told, once, and then he goes out and makes it true. I said to him that a guard should be able to stand for a night without shifting his feet. It was only a figure of speech. At dawn he was still there, with a bird on him. He asked whether he had passed.",
      sutang: "I asked Su Tang how she comes to know everybody. She said, ‘I ask what they had for dinner.’ I have tried it. The Master of Rites talked for an hour, and wept over an eel. I have bowed to that man every morning for years, and I had never been told that he had a brother.",
      mingyue: "I have no ear for music. I said so to Ming Yue, in order to spare her. She took my hand and laid it flat on the belly of the pipa, and she played. I had thought that songs were for people who were good at feelings. I stood in that room until the lamps were changed. My palm hummed all evening.",
    },
  },
  pastime: {
    kind: "spar",
    title: "Edge and Answer",
    place: "Frozen Well yard, at dawn",
    start: [
      "I shall attack four times. You will do nothing but meet me. Most people find it harder than it sounds, because they would so like to be doing something.",
      "Take up your guard, Sect Master {surname}. I shall not tell you which side. I shall not apologise either, until after breakfast.",
      "The snow has been raked, and the students have been sent to wash. *She salutes, exactly.* There is nobody here to be a legend for. Simply stop my sword.",
    ],
    mid: [
      "Wait for it. You are early when you are afraid.",
      "Better. I felt that one in my wrist.",
      "Do not watch the blade. The blade is only the news.",
      "Good. Now stop being pleased about it.",
      "That one was meant to land. You were quite right to be rude.",
    ],
    splendid: [
      "I threw my best at you, and it rang like a temple. *She lowers the sword. Her breath is smoking, and she looks as if somebody had opened a window in her.* There is nothing for me to correct. I hardly know what to do with my morning.",
      "You met me at the exact moment, every time. I have practised those cuts since I was nine, against posts, against ice, against elders. I did not know until today that they were half of something.",
      "I should like it recorded that I was not holding back. I should also like it recorded that I was happy. I believe that the two may be connected. I shall look into it.",
    ],
    fair: [
      "Three of my cuts I would have to call answered. The other one would have cost you a sleeve. It is a good sleeve, so let us do it again tomorrow, and keep it.",
      "Sound. A little late on the low line, and you smiled before the last one, which told me that you had seen it. Do not smile. ...At other times you may.",
      "That will do very well for a man who has slept five hours. I can tell by your heels. I have tea in the porch, and I shall say nothing about bedtimes until it is poured.",
    ],
    poor: [
      "I have struck you on the arm more often than is polite. *She has already fetched the snow and a clean cloth, and she is not looking at your face.* I kept hoping that you would stop me. Tomorrow I shall count aloud for you.",
      "You were thinking, and I could hear it from here. Put the sword down. There are mornings when one is simply somewhere else, and I would sooner sit with you there than hit you here.",
    ],
    talks: [
      {
        id: "qingxue_p_sweeper",
        line: "I send tea each winter to the man who sweeps the gate at Azure Peak. I have never signed it. This year the tin came back. It was empty, and very clean, and there was a slip of paper inside. ‘More of the smoky, small one, if you have it.’",
        replies: [
          { say: "He knew all along", back: "For nine winters. *She wipes down a blade that is already dry.* I had thought that I was being discreet. I have bought the smoky. I bought a great deal of it. And I have been standing in front of the label since Tuesday, with a brush.", later: "I signed the tin. It took three attempts, and in the end I only wrote my name. He has replied. ‘Good hand. Eat more.’ I have it here. You may hold it, by the edges." },
          { say: "Go and drink it with him", back: "I cannot simply arrive. I laid down my token on that very step. *The cloth goes still.* ...He would have to sweep round me. I believe that he would do it, and say nothing, and hand me a bun. I shall need to think about this for some days." },
        ],
      },
      {
        id: "qingxue_p_beam",
        line: "The hall needs a new roof beam. I have chosen an oak. It costs more than we have, and so I have been giving lessons to a merchant’s son who wishes to look dangerous. One: he is lazy. Two: he is vain. Three: he brought me a cake, and it was shaped like a sword.",
        replies: [
          { say: "Was it a good cake?", back: "It was structurally unsound. I ate the hilt. *She racks the swords one by one, each the same distance from the next.* He asked yesterday whether he might stay behind and sweep. I believe that he has caught it. I am trying not to let him see that I am pleased.", later: "The beam is up. The merchant’s son carried one end of it. He has a blister, and he has shown it to everybody in the valley. I have told him that he looks dangerous." },
          { say: "I would gladly buy the beam", back: "I know that you would. That is why I told you the price only as ‘more than we have’. When it is up, I wish to be able to lie on my back beneath it and know what each foot of it cost me. You may come and lie there, too." },
        ],
      },
      {
        id: "qingxue_p_dark",
        line: "One of the new girls asked me about the well lid on the wall. They all do, and I have a reply for it, in three points. This one did not wait for the points. She said, ‘Were you scared?’ And I said, ‘Yes.’ It is the shortest answer that I have ever given anybody.",
        replies: [
          { say: "What did she say to that?", back: "‘Me too, when it’s dark.’ Then she went back to her stance, as though we had agreed upon something. *She stands with her hand on the sheath and does not do anything with it.* I have carried that word for sixteen years. It weighed much less, being passed across.", later: "The girl who asked about the lid has a lamp by her bed now. I made it. I told her that it was regulation issue. Consequently I have had to make twenty-nine more." },
          { say: "I’m glad you told her", back: "So am I. I was not certain that I would be. I went out to the yard afterwards and did the whole of the First Form, badly, with my eyes shut. It was rather wonderful. Please do not ask for a demonstration." },
          { say: "And are you still?", back: "At times. In the last hour before light. *She looks round at the yard, the raked snow, and you with your sleeves rolled.* It is about now, in fact. I notice that I had not noticed." },
        ],
      },
    ],
  },
};
