// Yan Luo, the headsman, at his own table: little shogi, and firewood.
import type { FriendWords } from "./types";

export const FRIEND_YANLUO: FriendWords = {
  id: "yanluo",
  game: "shogi",
  pick: "Shogi. Nobody is executed. The condemned change coats and are given work. I have long recommended it.",
  plays: {
    pitch: {
      in: ["In the mouth. Clean. No second stroke required.", "Two. The court has nothing to add.", "It fell true. You did not look at your hand. Good."],
      inHers: ["Two, to me. The wrist remembers what the eye forgets.", "In. I do not celebrate. I note the hour.", "There. The arrow was guilty of being thrown."],
      ear: ["Through the ear. I have parted a hair at that width. The hair did not thank me either.", "Three. Let nobody call it luck in my hearing.", "A narrow door, and you went in without touching the frame."],
      earHers: ["The ear. I shall mention it to my clerks. Once. In passing. Loudly.", "Three. I was looking at your left cuff. It has a thread loose.", "Three to me. The court is trying to keep its face straight."],
      miss: ["The floor. It had no part in this and has been wounded.", "Short. You flinched before the release. Everyone does, once.", "Overturned on appeal. Throw the next."],
      missHers: ["Wide. I have had one bad stroke in two centuries, and it was also before supper.", "Missed. I decline to blame the draught. There was a draught.", "On the floor. Enter it. The ledger takes my errors too."],
      plan: ["The vase has shifted a hand’s width. Measure before you throw. It costs nothing.", "The mouth is two and nearly certain. The ear is three and a hope. Rule accordingly.", "Breathe out, then throw at the end of the breath. It is how I was taught. The purpose was different."],
    },
    shogi: {
      check: ["My king is summoned. He will attend. He asks for time to put his papers in order.", "Check. Noted, and resented, and noted again.", "You stand in his doorway. It is what I would have done."],
      checkHers: ["Check. The accused may move, or he may explain.", "Your king is called by name, Sect Master. I say it only once.", "Check. Take your time. I have never hurried a man at this point."],
      take: ["Taken. See that he is fed before you send him back at me.", "He was a sound officer. He leaves a widow and two pawns.", "He goes to you. Clemency suits you. It will be the ruin of my left side."],
      takeHers: ["I take him into custody. He will be returned to the board, on the other side of it.", "Yours is mine. No stain on his character. He was badly placed."],
      plan: ["You hold a man in reserve. He may be set down on any empty square. Consider the one beside my king.", "Do not trade for the pleasure of it. Whatever you give me, I shall use.", "Ask of every piece who answers for it. If the answer is nobody, I have already seen him."],
    },
  },
  claims: {
    day: [
      {
        line: "Judgement for me. The sentence is one pot, scoured. Somebody burnt stew in it, and swears that it was like that. I have ruled on the matter twice. Somebody must now do the scrubbing.",
        pay: ["Hand me the sand", "Let the culprit do it"],
        back: "He was offered it. He went and bought another pot. *He rolls up his own sleeves and takes the lid.* I shall do this side. A sentence is easier borne when the court is wet to the elbow.",
      },
      {
        line: "I win. You will sit for one hour at my old stall, by the gate, and write whatever letter you are asked for. The fee is three coppers. The spelling is on your conscience.",
        pay: ["And if it’s a love letter?", "I’ll bring my own ink"],
        back: "It will be. Do not improve it. A cooper once told me to say only that the roof was dry. I argued. She married him for the roof. They have asked for me at three christenings.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "yanluo_g_shield",
        about: ["tieshan"],
        when: { arc: "b_shield_and_axe" },
        line: "Tie Shan has bought a goat. He says it is for milk. It is a billy goat. I pointed this out, in writing. He has not replied. He has called it ‘Clerk’, and it follows me about.",
        replies: [
          { say: "Send it back to him.", back: "I have, on four occasions. It is home before I am. I have begun to leave the gate off the latch. That is not custody. It is only hinges.", later: "The goat has eaten a petition. I read what was left, and find that it was improved. Tie Shan says he told me so. He told me nothing." },
          { say: "He means it kindly.", back: "He means that I sit alone on the east step after supper. It took him a goat to say it. I have known advocates less eloquent." },
        ],
      },
      {
        id: "yanluo_g_table",
        about: ["xiewuyou"],
        line: "Xie Wuyou and I dine on the third. This month he had the wine tested for poison, for my peace of mind. It was his own wine. I asked who he suspected. He thought about it for the whole of the fish.",
        replies: [
          { say: "And whom did he suspect?", back: "Himself. He has a colleague’s respect for his own reputation. I drank from his cup, and then we could both get on with the duck.", later: "Xie Wuyou has given up testing the wine. He now has the duck tasted by a clerk. The clerk has put on weight, and asks to be considered for the fish." },
          { say: "You two are friends, then.", back: "We were the two worst-spoken-of men in the Abyss. It leaves one a good deal of room on the bench. One gets used to who is at the other end." },
        ],
      },
      {
        id: "yanluo_g_hedge",
        about: ["shenyi"],
        when: { arc: "b_warrant_in_her_sleeve" },
        line: "Shen Yi has asked me to set her an examination in evidence. I gave her a broken cup, a cat and a wet floor. She has interviewed the cat for two days. The cat has asked for an adjournment.",
        replies: [
          { say: "Who broke the cup?", back: "I did, to make the question. She looked at my cuff on the first morning, and saw the tea. She is being thorough because she would rather it were the cat.", later: "Shen Yi has delivered her finding on the cup. ‘The examiner, and he should be ashamed of the example it sets the cat.’ Full marks. I have replaced the cup." },
          { say: "She’ll make a fine judge.", back: "She will make an exhausting one. I told her so. She thanked me, and wrote it down under ‘praise’." },
        ],
      },
      {
        id: "yanluo_g_edge",
        about: ["duguxue"],
        line: "Dugu Xue keeps the tally of our spars in chalk on my door. She has me at nineteen to twelve. I have it at nineteen to thirteen. The difference is a Thursday, and it rained, and the chalk is not competent to testify.",
        replies: [
          { say: "Give her the Thursday.", back: "I offered it. She said that she did not want charity. I said it was not charity, it was arithmetic. She struck me with the flat. Nineteen to fourteen, on that showing.", later: "Dugu Xue has moved the tally indoors, out of the weather. It is now on my table. I eat round it." },
          { say: "Does she ever talk?", back: "Seldom. After the eighth bout she sat down and said, ‘Yours is heavy.’ I said that it was. We sat with the two blades across our knees until it got cold. I count that one as a draw." },
        ],
      },
      {
        id: "yanluo_g_teahouse",
        about: ["yemo"],
        when: { flag: ["yanluo_life_dines_with_qiu"] },
        line: "Ye Mo has found out about Madam Qiu’s lotus soup. An Empress came through the kitchen door in a borrowed shawl and asked for a bowl. Madam Qiu told her to wipe her feet. I put my hand on my axe from pure habit.",
        replies: [
          { say: "Did Her Majesty wipe them?", back: "She did, on both sides, with great attention. Then she was put at my table, for want of chairs. We do not discuss it at court. She has asked me what evening I go.", later: "Madam Qiu sets out three bowls now, on my evening. She says the one in the shawl does not eat enough. I have not told her whose palace it is." },
          { say: "Was the soup good?", back: "It wanted ginger. I have waited since the spring to be asked, and then it was Her Majesty who said it aloud. Madam Qiu had been leaving it out to see whether I would complain." },
        ],
      },
      {
        id: "yanluo_g_knives",
        about: ["hanfeng"],
        line: "Han Feng brings his sword to my grindstone. He says that he was passing. The grindstone is at the end of a passage that leads nowhere else. I hold the lamp for him. I have not remarked on the geography.",
        replies: [
          { say: "What does he want?", back: "To be in a room with somebody who will not ask. I have some skill at that. In the second week he told me about a dog he had as a boy. In the third he brought his own oil.", later: "Han Feng passed by again. He has started on my kitchen knives. I said that they were sharp already. ‘I know,’ he said, and went on." },
          { say: "Is it a good sword?", back: "It is a sound sword with a careless back edge. I told him so. He was happier for it than I have ever seen a man made by a compliment." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "I hear that {realm} is yours. I went ahead and asked for the keys of the cells. Every prison has one man in it that nobody can explain. I like to begin with him.",
          replies: [
            { say: "What had he done?", back: "Whistled at a procession, eleven years ago. He has a trade in basket-work now, and no wish to be a grievance. He asked if he might finish the basket first." },
            { say: "Open them all by morning.", back: "By noon. I shall read each file before the door goes back. Four of them ought to stay, and one of the four is the governor’s cousin." },
          ],
        },
      ],
      arrival: [
        {
          line: "{who} has come to us. I was introduced. The usual thing occurred: a look at my face, a look at the axe, and a hand to the collar. I said that supper was at seven. It was all I could think of.",
          replies: [
            { say: "And did they come to supper?", back: "At a quarter to. {who} took the seat across from me, with the whole hall to choose from, and passed the pickles. I have made a note of it on a clean page." },
            { say: "You could leave the axe.", back: "I did try it. People then ask where it is, and that is worse. I turn the edge to the wall. It is a small courtesy, but they have begun to see it." },
          ],
        },
      ],
      wedding: [
        {
          line: "You have married {who}. I stood by the door, in a clean collar. When the priest asked for objections he looked at me, and so did everybody. I looked at the ceiling. It is a good ceiling.",
          replies: [
            { say: "Thank you for the ceiling.", back: "It was nothing. {who} has thanked me also. She said that with me at the door nobody had dared to cough. I had it in mind as a gift, and could not think how to wrap it." },
            { say: "What did you make of it?", back: "I have heard a great many people speak while the room was silent. Hers was the only voice I ever heard shake because it wanted the thing to begin. I shall remember it, brother." },
          ],
        },
      ],
      office: [
        {
          line: "{who} holds an office of the sect. I have called, and left a whetstone. It was meant as good wishes. I see now, looking back at the clerk’s face, that it may have wanted a card.",
          replies: [
            { say: "I’ll explain it.", back: "No need. {who} came back with it an hour later, and asked me to show how it was used. We did the paper-knife. A person who asks will do well in office." },
            { say: "Any advice for the post?", back: "The same I give my own clerks. Never sign in the dark, never sign angry, and if both lamps are out go home." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}. I was at the third hundred on the stone when it came through the floor, and I lost my count. I began again from one. I want you to know what that cost me.",
          replies: [
            { say: "I’m sorry about the count.", back: "Do not be. It is the first time in two centuries that anything I was glad of has interrupted it. I got to eighty, and found that I was smiling at a wall." },
            { say: "Does it alter the ledger?", back: "Your page stays where it is. I have only turned the lamp up. A man who can do more harm than he could yesterday should be read by a better light. You would say so yourself." },
          ],
        },
      ],
      shadow: [
        {
          line: "I have been over the ground where you met them. One stroke each, from the front, and you had asked the name. I could find no fault with it. I did look, as I hope you would wish.",
          replies: [
            { say: "I’d want you to look.", back: "Good. The day you ask me to stop looking, I shall put my hat on. In the meantime there is stew, and I have saved you the end with the bone." },
            { say: "They gave no names.", back: "They never do, to the living. I have three from their boots and their letters. One owed money to a fishmonger. I shall see him paid, and then we may close the file." },
          ],
        },
      ],
      ruling: [
        {
          line: "Your ruling has been brought to my twelve clerks, for practice. They were told to find the hole in it. They have been at it since breakfast, and one has had to lie down.",
          replies: [
            { say: "Is there a hole?", back: "There is a door. You left the losing side a way to come home. The youngest took it for an error. I told her to read it again when she was forty." },
            { say: "Will you appeal it?", back: "I dissent on one point, in the margin. It concerns a gate. It is a small dissent. I have only made it so that the next man will know that dissent is allowed." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "I am informed that {who} defeated you at {game}. I took a statement. It ran to six pages, and the witness acted out the end of it with a spoon.",
          replies: [
            { say: "It’s all true.", back: "Then the matter is closed. I shall keep the pages. You come out of page four rather well." },
            { say: "I want a retrial.", back: "Granted. Same table, tomorrow. I shall hold the coats, and any spoons." },
          ],
        },
        {
          line: "You lost to {who} at {game}. I say it before the others do, and in a level voice. A man should hear such things from his own side.",
          replies: [
            { say: "That’s decent of you.", back: "It is a service I offer. There is usually a cup of something with it. *One slides across.*" },
            { say: "Do I look wounded?", back: "Lightly, about the pride. It will knit. I have seen worse walk home singing." },
          ],
        },
      ],
      won: [
        {
          line: "{who} lost to you at {game}, and has come to me for a second verdict. I heard the case in full. The loss is upheld. The complaint about the lighting has merit.",
          replies: [
            { say: "The lighting was fine.", back: "You sat with your back to it. I make no finding. I have sent up another lamp." },
            { say: "How was it taken?", back: "Bravely, until the biscuit. Then there were remarks. I have struck them from the record." },
          ],
        },
        {
          line: "They say that you took {who} at {game} without once raising your voice. I approve. In my old trade the loud ones were always the ones who needed a second blow.",
          replies: [
            { say: "That’s a grim compliment.", back: "I have a small stock, and they are nearly all of that kind. I am having some others made." },
            { say: "I did hum a little.", back: "Humming is permitted. I hum. Nobody has ever stayed long enough to tell me the tune." },
          ],
        },
      ],
    },
    views: {
      tieshan: "He called me the butcher for two years, and never turned his back. Then one morning he knocked twice, sat down, and turned it. He was only looking for the salt. I have been shown trust by princes, with seals on it. None of them had stew down his front.",
      yemo: "She has never once asked me to do a thing twice. When I set the axe down she sends for the file, and she reads it, all night if need be. In the morning she says something cutting about my boots. I have worn these boots a long time, brother. I know what they are for.",
      shenyi: "They sent her with a warrant, and she brought it to me for correction. She was more ashamed of the wrong date than of the errand. I have tried to teach her that the law is made by tired men in cold rooms. She has begun taking them blankets.",
      xiewuyou: "He believes that everything can be won. I believe that some of it must merely be paid. We have argued it for eighty years. He cheats when he is happy. I have learnt to be uneasy when he plays me fair.",
      shuyao: "I bring her their names. She never asks what they did. The first time, she looked at my hands and gave me a cloth, and said that the basin was behind the door. I had been using that basin for a hundred years before it occurred to me that she had put it there.",
      lingxiao: "He sent men forward, and I received the ones who came back wrong. We have met before, therefore, in a manner of speaking. He sharpens badly and learns quickly. He is the only man I know who apologises to a whetstone.",
      huaqian: "She asked what I would have done with the men who hurt her. I told her exactly. She slept that night, I am told, for nine hours. Since then she brings me mushrooms, and I check each one, and we both pretend that I am admiring it.",
      baizhan: "He carries his dead the way I do, by the handle. We do not speak of it. He once moved up on a bench to let me sit at the end, where one can see the door. One would have to have needed that seat to know that it was being given.",
    },
  },
  pastime: {
    kind: "chop",
    title: "Winter Wood",
    place: "The woodyard, before supper",
    start: [
      "The logs are ash, two years dry. They have done nothing wrong. We shall be quick.",
      "The kitchen wants kindling, and I want company. Take the lighter axe. The other one is retired, and has opinions.",
      "Stand with your weight even. Wait for the notch. I shall say nothing unless you are about to lose a foot.",
    ],
    mid: ["Let it come to you. Then all at once.", "The notch is smaller now. So are most second chances.", "Do not aim at the log. Aim at the block.", "Good shoulders. Loosen the left.", "It has moved. So must you."],
    splendid: [
      "Three strokes, and six halves that would fit together again. I have been bowed to for less. The cook will say that a child could do it. The cook is not here.",
      "Clean, all three. *He runs a thumb down the grain.* You waited for it. I can teach anybody to swing. I have only met four who would wait.",
      "I have no correction to offer. I shall go on standing here a little, in case one occurs to me. No. Take the wood in, brother.",
    ],
    fair: [
      "Two true, and one that went in at a slant. Put the slanted one at the back of the stove. It will burn as warmly as the others, and hold no grudge.",
      "Passable. You were early on the last. You wanted to have done with it. I know the feeling, and it is always the feeling that slips.",
      "The kitchen will be warm, and that was the charge before us. The rest is style.",
    ],
    poor: [
      "The log is alive. *Gravely.* It is shaken, and will need time. We shall let it go, and it may tell the others what it saw.",
      "You have split my chopping block, Sect Master, and left the log. I have used that block since the spring. I am not angry. I am drafting something.",
    ],
    talks: [
      {
        id: "yanluo_p_pickles",
        line: "The widow whose turnips I buy is being courted. A chandler, with a cart. He asked me, man to man, if I had a prior claim. I said only to the turnips. He has offered to put it in writing.",
        replies: [
          { say: "Is he good enough for her?", back: "I looked into him. He gives short weight to nobody, and he sings to the horse. I have told him that he may proceed. He had not asked for my leave. He thanked me anyway, from some way off.", later: "The widow is to marry her chandler. The contract gives me two jars a year, in perpetuity. I did not ask for the clause. She watched me write it." },
          { say: "Sign for the turnips.", back: "I have. Nobody ought to rely on good feeling where a pickle is concerned. I saw a village divided once by a lid." },
        ],
      },
      {
        id: "yanluo_p_grove",
        line: "There is a stump behind the Hall of Second Verdicts, wide enough for two. I had it down as firewood. My clerks petitioned. They eat their dumplings on it. I have found myself putting up a small fence for a piece of dead wood.",
        replies: [
          { say: "Plant something beside it.", back: "I have been considering a plum. They take six years to bear. *The axe goes down on its head, quite gently.* I noticed that I was reckoning it up as though I should be there.", later: "The plum is in. The clerks have drawn up a roster for watering it. I am on it for Wednesdays. Nobody asked me. I have been simply assumed." },
          { say: "A stump has rights, now?", back: "It has precedent. That is how it always starts. By next year it will want a clerk." },
        ],
      },
      {
        id: "yanluo_p_block",
        line: "I am asked what a headsman does with an axe that has no heads to take. The answer is this. Kindling, chiefly. Last week I cut down a boy’s kite from a cedar. He told me that I was very tall, and asked for nothing else.",
        replies: [
          { say: "It’s a good use for it.", back: "My father would not have understood it. He would have come out, I believe, and held the ladder. He was particular about ladders.", later: "The kite is up the cedar again. The same boy, the same branch. I asked if it was the wind. He said, ‘No, I just like watching you do it.’" },
          { say: "Do you miss the work?", back: "I miss being certain that it was done kindly. Another man might not have warmed the cup first. But I have been over the lists, and nobody has needed it since the autumn." },
          { say: "Were you gentle with the kite?", back: "It required one stitch. I keep a needle in my hatband. You may tell nobody, brother, or I shall deny it with great dignity." },
        ],
      },
    ],
  },
};
