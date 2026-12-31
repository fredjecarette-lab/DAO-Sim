// Ling Xiao, once marshal of the Cloud Legions, at his own table: little shogi, and four blows in the drill yard.
import type { FriendWords } from "./types";

export const FRIEND_LINGXIAO: FriendWords = {
  id: "lingxiao",
  game: "shogi",
  pick: "Shogi. A small field, few troops, and everyone walks home afterwards. I have no objections.",
  plays: {
    pitch: {
      in: ["Hit. Two points.", "In. Range correct, elevation correct. No notes.", "Good arrow. I would have had you on the second wall."],
      inHers: ["Two. I shall not salute the vase. I considered it.", "In. The wind was with me.", "Hit. Permission to be pleased."],
      ear: ["Through the ear. *He sits up straighter.* Report that to somebody.", "Three. I have seen that done once, by an archer who was aiming at something else.", "The ear. The men would have sung about it. Badly."],
      earHers: ["Three. I would like it known that I meant to.", "Through the ear. Say nothing. I want to hear how quiet it is.", "That is three. I once took a bridge with less satisfaction."],
      miss: ["Short. Add a hand’s width.", "Wide right. The vase holds its ground.", "Lost one. We go on with the rest."],
      missHers: ["Missed. Cause: the thrower.", "On the floor. I have written longer reports about less.", "Over. I was thinking of the last throw. That is always fatal."],
      plan: ["The target shifts after each throw. Range it fresh. Never fire on yesterday’s position.", "Behind on points: try the ear. Ahead: take the mouth, and let me take the risks.", "Same stance every time. Then when you miss, you know that it was only the arm."],
    },
    shogi: {
      check: ["Check acknowledged. Falling back in order.", "My king is under threat. I had nine plans, and this was in the tenth.", "You are at the tent flap. Well marched."],
      checkHers: ["Check. You may wish to look left.", "Check. I dislike sending it without a warning, so this is the warning.", "Your king, Sect Master. Move him first, and think afterwards."],
      take: ["One man lost. I had him too far forward.", "Taken. He will serve you well. Tell him the food is better.", "Yours. I note the hour, and carry on."],
      takeHers: ["Prisoner secured. He keeps his boots.", "I have one of yours. He is having tea. He will be fighting for me shortly."],
      plan: ["The men in your hand are your reserve. An empty square anywhere is a road for them. Most commanders forget that they have it.", "Walk the king out only when you must. He is the one piece you cannot be sent again.", "Before you attack, count who can take back. Do it twice. I learnt that late."],
    },
  },
  claims: {
    day: [
      {
        line: "My win. Forfeit: letters. I owe forty-one of my old men an answer, and my replies run to a line and a half. You talk. I shall write down what you say, and sign it.",
        pay: ["Ask after their knees", "What have you got so far?"],
        back: "‘Yours received. Weather fair.’ *He looks at it for some time.* You see the difficulty. The one from Sergeant Bao has a drawing of his new roof. Tell me what a man says about a roof.",
      },
      {
        line: "I win. You carry the lunch. We are walking to the top of the ridge and back, for no reason. I want it understood that there is no reason. I have not even brought a map.",
        pay: ["You have a map", "What’s for lunch?"],
        back: "It is a small map. *He takes it out of his boot and leaves it on the table.* There. Rice, pickled plum, and an egg each. If we are lost by sunset, I shall count the exercise a success.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "lingxiao_g_foresight",
        about: ["moqing"],
        when: { arc: "b_star_and_banner" },
        line: "Mo Qing has given me a present. For one month he will foretell nothing that concerns me. I have since been late for supper twice, walked into a clothes line, and been surprised by a goose. I had no idea how much he was leaving on my desk.",
        replies: [
          { say: "Do you want it back?", back: "No. The clothes line was educational. I stood there with a sheet on my head, and it came to me that nobody in the world had known that would happen. I laughed. It alarmed the laundry.", later: "The month is over. Mo Qing sent a note. ‘Wear a hat.’ It was a clear morning. I wore the hat. A flowerpot, from the second floor." },
          { say: "You never told him to stop?", back: "I had taken it for my own good judgement. Forty years of excellent instincts, brother. I found the notes. They are all in his hand, and he has done my hand rather well." },
        ],
      },
      {
        id: "lingxiao_g_fifthday",
        about: ["yanfeiyan"],
        line: "Yan Feiyan and I share a bench on fifth days. We agreed not to speak of war. The first week, neither of us said anything for two hours. Then he said, ‘That’s a big cow.’ I agreed. We were both relieved.",
        replies: [
          { say: "And the second week?", back: "We had each prepared a topic. His was fences. Mine was also fences. It went on until dark, and there was a sketch.", later: "Yan Feiyan has bought the cow. He says that it was the start of something. I am to have the first calf. We talk a good deal now." },
          { say: "Two marshals and a cow.", back: "The cow outranks us. She has never lost anyone. We stand up when she comes to the rail." },
        ],
      },
      {
        id: "lingxiao_g_hat",
        about: ["huaqing"],
        line: "Hua Qing inspected Riverbend in disguise. She wore a plain straw hat. The hat had a bearer, who walked behind her with a second hat. The whole village agreed not to notice. A small boy sold her a turnip for nine times its price.",
        replies: [
          { say: "Did she know?", back: "She paid, and asked for a receipt. He could not write. She sat down on the wall and taught him the word ‘turnip’. It took an hour, and four ministers were waiting in a hedge.", later: "The boy at Riverbend has a sign up. ‘TURNIP. By Appointment.’ Hua Qing has seen it. She has asked me, as a serving officer, never to say how pleased she was." },
          { say: "What did she think of it?", back: "She stood at the stone for a while, and read all of the names. She said, ‘They have put the bakery in the right place.’ I have had decorations from her that said less." },
        ],
      },
      {
        id: "lingxiao_g_why",
        about: ["shenyi"],
        line: "I lent Shen Yi the new manual, for errors. She has returned it with two hundred and twelve questions. The first is ‘Why?’ It is written against the title.",
        replies: [
          { say: "How did you answer?", back: "I am on question thirty. She was right about the river crossing. I have been teaching it wrong since before she was born. I told her, and she apologised to me for it.", later: "Question two hundred and twelve was ‘Are you eating properly?’ Shen Yi says that it was relevant to the chapter on supply. I have looked. It is not." },
          { say: "She takes after you.", back: "No. At her age I wrote ‘Understood’ in every margin. I still have the book. It is very neat, and I had understood nothing." },
        ],
      },
      {
        id: "lingxiao_g_wall",
        about: ["huaqing"],
        when: { flag: ["ch9_cang_confessed"] },
        line: "An old man came to Riverbend, on foot, and asked if there was work. It was Cang. The baker knew him. She went inside. Then she came out, with a barrow, and pointed at the bricks.",
        replies: [
          { say: "What did you do?", back: "I did not salute. I did not send him off. I showed him how to mix mortar, for he had it too wet. It was the longest conversation we have ever had that contained no orders.", later: "Cang’s wall is finished. It leans. The children walk along it with their arms out. He asked if I meant to have it pulled down. I told him that walls settle." },
          { say: "Does Hua Qing know?", back: "I reported it. Her answer was a single line. ‘See that he is given gloves.’ I have carried a good many dispatches from her, brother. I folded that one more carefully than most." },
        ],
      },
      {
        id: "lingxiao_g_cinder",
        about: ["fengling"],
        line: "Feng Ling wants my horse for her herds. He is called Second Cinder. The first one bit people. She offered forty mares, a saddle with bells on, and her second-best tent. I put it to him. He walked over and stood on the hem of her cloak, and went to sleep.",
        replies: [
          { say: "Was that a yes?", back: "She took it for one. She could not leave. She stayed there two hours, telling him about the steppe, and by the end I think that she was offering herself as groom.", later: "Second Cinder has had a visitor from Feng Ling’s herds. A grey mare. He has let me plait his mane without biting, and I am not to draw conclusions." },
          { say: "Would you ever part with him?", back: "He carried me out of the Upper Realm, and he is thirty-one. He goes where he likes. It happens that he likes the south fence, and that I can see it from my window." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "{realm} is yours. I have read the casualty roll. It is one page. I turned it over to see if there was more on the back. I should like to keep it, if it is not needed. I have never owned a short one.",
          replies: [
            { say: "Keep it.", back: "Thank you. *He folds it into his breast pocket.* I know all the names already. I can visit every one of them, and be home for the evening meal. That has not been possible before." },
            { say: "Any errors, Marshal?", back: "One. You were at the front for the river. The front is where I used to be, so that others need not. We shall discuss it. I shall lose, and then I shall be at the river next time as well." },
          ],
        },
      ],
      arrival: [
        {
          line: "{who} reported in this morning. I had a speech about the gate drill. I looked at the size of the pack, and at the boots, and I said where the baths were.",
          replies: [
            { say: "The right call.", back: "I learnt it from a cook. Nobody has ever taken in a word that was said to him before he had washed. {who} asked about the gate at supper, unprompted." },
            { say: "How do the boots look?", back: "Walked in from a long way off, and resoled twice by somebody careful. Whoever takes care of their boots will take care of a wall." },
          ],
        },
      ],
      wedding: [
        {
          line: "You are married to {who}. I commanded the honour guard. Twelve men, all steady. Then she stopped to straighten the collar of the youngest, and we lost the entire left file.",
          replies: [
            { say: "Lost them how?", back: "Weeping. I have seen that file stand under arrows. I gave the order to look at the sky, brother, and led by example." },
            { say: "You looked splendid.", back: "The coat is thirty years old. {who} told me that she was glad to have somebody there who looked as frightened as she was. I had supposed that it did not show." },
          ],
        },
      ],
      office: [
        {
          line: "{who} takes up an office today. I went by, to offer support. I moved the desk to face the door, checked the window catch, and left. I realise now that I did not say anything.",
          replies: [
            { say: "It was understood.", back: "There was a bun on my gatepost this evening, with a note from {who}. ‘Desk much better.’ I believe I am getting the knack of this." },
            { say: "Will the post suit?", back: "Yes. {who} asked what the last holder had got wrong, and not what the holder was paid. I would have followed that up a hill." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}. The sentries felt it first and presented arms, all along the wall, with nobody there to give the word. I let it stand. I was doing the same thing in my kitchen, with a ladle.",
          replies: [
            { say: "At ease, brother.", back: "I tried. The soup had boiled over. I ate it regardless. It was a good evening. I should like to remember it as it was, with the smell of burnt onion." },
            { say: "Can you still spar with me?", back: "For a time. Then I shall hold your coat, and tell the recruits that I used to win. I look forward to that. Old marshals rarely get to be boring." },
          ],
        },
      ],
      shadow: [
        {
          line: "I have walked the ground from the other night. They came by the north gully. I had marked it as unlikely. It is not marked so now. You ought to have had to wake nobody, and that is mine to answer for.",
          replies: [
            { say: "Nobody was hurt.", back: "No. I have written that at the top. Under it is a new watch, with me on the first night of it. The gully has good stars. I am told I should mention such things." },
            { say: "You can’t watch it all.", back: "Correct. So I went round and asked for help. Fifteen hands went up. In the Legions I should have issued an order, and got sixteen, and never known which was the unwilling one." },
          ],
        },
      ],
      ruling: [
        {
          line: "Your judgement has reached the barracks. They re-enacted it, with a mop for the plaintiff. You were played by the farrier. He has your walk. I had to leave.",
          replies: [
            { say: "My walk?", back: "You lead with the left shoulder when you have made up your mind. The whole sect knows it. It has saved a great many people from interrupting." },
            { say: "Was justice done?", back: "The mop won. There was cheering. Then two of them went off, very quietly, and settled a matter about a borrowed blanket. I thought you should have that part of the report." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "Report: you were beaten at {game}. Opponent: {who}. Morale in the opponent’s quarter: high. There is a paper crown.",
          replies: [
            { say: "And in my quarter?", back: "One man, with a flask. I thought I would make it two." },
            { say: "Your advice, Marshal?", back: "Lose forty more. By then you will know them so well that winning is an embarrassment to both of you." },
          ],
        },
        {
          line: "I passed {who} on the wall, singing. I asked the cause. It was the {game}, and you had lost. I did not correct the tune, though it needed it.",
          replies: [
            { say: "I’ll have my revenge.", back: "Good. Eat first. I have never seen a counter-attack succeed on an empty stomach." },
            { say: "It was a pleasant defeat.", back: "Then write it down. I have a book of those, now. It is getting thicker than the other one." },
          ],
        },
      ],
      won: [
        {
          line: "Confirmed: a victory at {game}. {who} has surrendered, on terms. I am told that the terms were a second helping of pudding.",
          replies: [
            { say: "Generous terms.", back: "The best kind. Nobody comes back with an army over pudding." },
            { say: "You could join us.", back: "I would only suggest a flank. It has been mentioned to me. I shall keep the score, and say nothing, visibly." },
          ],
        },
        {
          line: "You beat {who} at {game}. The recruits have asked for a lecture on it. I told them that you had been patient. They were hoping for something with a diagram.",
          replies: [
            { say: "Draw them one, then.", back: "I did. It is you, sitting still, eight times. They have stopped asking." },
            { say: "I was bold, surely.", back: "Once. On the last move. That is the correct quantity." },
          ],
        },
      ],
    },
    views: {
      moqing: "He told me the day that I would change sides. I had him escorted out. He thanked the escort by name, all four of them, and on that day, forty years on, one of the four opened the gate for me. I have wondered since if he was telling me, or them.",
      shenyi: "I taught her to hold a line. Then she walked out of her own coronation, and held one alone, with no line behind her. I had never covered that. I went back to my quarters and had a drink. I am not her commander, and I am as proud as if I had been.",
      huaqing: "I asked her leave to desert. Consider that, brother. She looked at me until I thought I should have to sit down, and then she said that my collar was crooked. I straightened it, and went. She had buttoned it herself, on the day I took my oath.",
      tieshan: "He stands in front of people. That is his whole doctrine. I have written three hundred pages on defence, and I showed him the last chapter. He read it. ‘Yes,’ he said. ‘Stand in front.’ I have put it on the title page, with his name.",
      yanfeiyan: "He kept his gate for a court that forgot to send bread. I emptied villages for one that sent me medals. He is the better soldier. I told him that, and he said, ‘You came down, though.’ And passed the flask. That was all he had to say on the subject.",
      baizhan: "He sleeps with his back against something. So did I. We compared walls. His is the granary, and it is warm from the grain. He has shown me the place, and moved his blanket over. It is the most serious courtesy one veteran can do another.",
      yanluo: "Nobody listens as he does. I told him about Riverbend, all of it, by the clock. He did not say that it was orders. Everybody says that. He took his pen out, and said, ‘Now the names.’ We were there until morning, and he wanted each spelling.",
      fengling: "Her cavalry has no order of march that I can discover. They arrive, and it is over, and somebody is roasting a sheep. I asked for her method. She clapped me on the back, and I was coughing until the sheep was done. I believe that was the method.",
    },
  },
  pastime: {
    kind: "spar",
    title: "Four Blows",
    place: "The drill yard, at dawn",
    start: [
      "Four blows. I send them, and you turn them. Do not strike back. It is harder than it sounds.",
      "Wooden halberd. Watch my hands, not my face. My face will tell you nothing. It is out of practice at the rest.",
      "I shall come at you honestly. When the ring meets the mark, be there. Not before.",
    ],
    mid: ["Again.", "Early. You were parrying the man you remember.", "Good. Feet closer.", "This one is slower. That is not kindness.", "You blinked. So did I."],
    splendid: [
      "Four sent, four turned. *He grounds the halberd, and there is sweat on his lip.* I held nothing back on the last. I want you to know that. I did think about it.",
      "Nothing came through. I have had shield walls that I could not say it of. The recruits saw. I had sent them in to breakfast, and I am glad they did not listen.",
      "Clean. You met each one where it was, and not where you feared it might be. I have been trying to put that in the manual for a year.",
    ],
    fair: [
      "Three good. The other was my elbow. I threw it in to see whether you would trust me. You did. We shall work on that.",
      "Sound work. You wait well on the slow ones. On the quick ones you hope. Tomorrow, wait on those as well.",
      "One got through, and I pulled it. That is what mornings are for. The bruise will be small and educational.",
    ],
    poor: [
      "You parried the post. *He examines it.* It was a good parry. The post had been standing there for some years, and I think that it was surprised.",
      "I count four hits, all mine. I take no pleasure in that. *A pause.* Some. Take my arm. There is liniment, and an egg.",
    ],
    talks: [
      {
        id: "lingxiao_p_girl",
        line: "The girl at Riverbend has beaten me at Go again. She is eight now. She says that I play as if somebody were going to shout at me. I have been turning it over ever since. She had her mouth full when she said it.",
        replies: [
          { say: "Is she right?", back: "I have checked every game I kept. In each I guard a corner that nobody is attacking. It is the same corner. I could tell you which campaign it comes from.", later: "I left the corner open against the girl. She did not even look at it. She took the middle, and won by six. I have rarely been so happy to be ignored." },
          { say: "Ask her for lessons.", back: "I have. She charges one honey cake a game, in advance. She has a waiting list. I am behind a carter and the priest." },
        ],
      },
      {
        id: "lingxiao_p_nephew",
        line: "My nephew Ling Ruo has written. He is fourteen, and wishes to be a soldier, like his uncle. He has asked for my advice. I have drafted it six times. It is either one word long, or it is the whole of my life.",
        replies: [
          { say: "Send him the long one.", back: "It has Riverbend in it. He has a wooden sword with my name on it. *He turns the halberd over, and looks at the worn place.* You are right. He ought to have that before the sword.", later: "Ling Ruo has read it all. He is coming in the autumn, to help with a barn. He has left the wooden sword at home. He says that he would like to see the stone." },
          { say: "What’s the one word?", back: "‘Ask.’ I have looked at it a good deal. It would have been enough for me, at fourteen. I doubt that I should have understood it." },
        ],
      },
      {
        id: "lingxiao_p_stew",
        line: "I am saving for a cooking pot. The kitchen has lent me one for a month, and the cook visits it. He lifts the lid. He says nothing. Yesterday he brought his own spoon, and moved mine to a lower shelf.",
        replies: [
          { say: "Give him the pot back.", back: "He will not have it. He says that I am ‘not ready to be without it’. I have held a pass for nine days with less supervision.", later: "I have my own pot. Copper, second-hand, one dent. The cook carried it to the window, and looked at the dent, and nodded. I feel that I have been promoted." },
          { say: "What have you cooked?", back: "Rice. Rice with an egg in it. On the ninth day, something that I had intended as rice. I ate it at attention." },
          { say: "Supper at yours, then.", back: "*He goes quite still.* You would be the first. I have two bowls. I bought the second in the spring, and did not know what I was planning. Seven o’clock. Bring the salt." },
        ],
      },
    ],
  },
};
