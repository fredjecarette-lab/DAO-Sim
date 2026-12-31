// Shen Yi, the sword fairy, at her own table: paper cranes, and the breathing she was taught on a cold step.
import type { FriendWords } from "./types";

export const FRIEND_SHENYI: FriendWords = {
  id: "shenyi",
  game: "crane",
  pick: "The paper crane. This one has folded some hundreds, and was never once allowed to see one fly.",
  plays: {
    pitch: {
      in: ["In. This one has checked that nobody jogged the vase. Nobody did.", "Two points, and your heel stayed down. She was watching your heel.", "Well thrown, Sovereign. She will not clap. *She claps, once.*"],
      inHers: ["In. This one is composed. *Her ears are not.*", "Two. She was thinking of nothing, as instructed, and then of lunch.", "It went in! That is, it went in."],
      ear: ["The ear! By the Pavilion’s rites, one bows to that. This one is bowing.", "Three. She did not know that it could be done on purpose.", "Through the handle, as neat as thread. This one would like it entered in evidence."],
      earHers: ["Three. This one must sit on her hands, or they will do something undignified.", "The ear. She has practised at night, with chopsticks. There. She has confessed it.", "This one apologises for the size of her smile. It is quite involuntary."],
      miss: ["It was the draught. This one will testify.", "On the floor. She once missed an entire target, and hit a visiting abbot’s hat.", "Your elbow, Sovereign. This one says so with respect. It has wings."],
      missHers: ["The floor. This one salutes the vase, which has defended itself honourably.", "Oh, bother. *She looks round quickly.* That was a permitted word. She enquired.", "Missed, with perfect posture."],
      plan: ["The vase moves between throws. This one paces it out again each time, and recommends the habit.", "The mouth is wide and pays two. The ear is narrow and pays three. Consider which you can hit when nervous.", "She intends to try for the ear. It is unwise. She has allowed herself one unwise thing before noon."],
    },
    crane: {
      past: ["You have gone past this one’s mark! She folded that crane herself. She will tell it that she is proud.", "Further than hers. She is delighted, and would like to go again at once, for reasons of honour."],
      near: ["One more gap, and you had it. This one forgot to breathe, and has been teaching breathing for years.", "Very near! The crane bowed too early. She has known disciples do the same."],
      low: ["Into the first gate. Tap sooner, before it begins to sink. It is a crane, and cannot hear you urging it.", "It has gone down at the start, with dignity. This one has unfolded its beak."],
    },
  },
  claims: {
    day: [
      {
        line: "This one has won, and has brought her list. There are nineteen forbidden things not yet done. You will do number twenty-six with her. It is a banister. One slides down it.",
        pay: ["After you", "What if we’re seen?"],
        back: "If we are seen, this one will say that it is an inspection. *She gathers her skirts with terrible resolve.* It is very well polished. She has been polishing it since Tuesday. Hold on to her sash.",
      },
      {
        line: "The loser is to be presented to the new crane. It is a serious bird. You will bow first, and tell it your name, and what you do. It may take some time to consider you.",
        pay: ["Has it a name?", "What do I tell it I do?"],
        back: "Tell it the truth. She said ‘retired’, and it stood on her foot. It has been waiting for somebody to name it. This one had rather hoped it would be you, and so she took care to win.",
      },
    ],
    night: [
      {
        line: "By the Pavilion’s rites a victor asks for nothing. This one has looked into it, and those rites stop at the gate. *She has put aside the outer robe of her office, and is addressing the window.* You are to look. Please.",
        pay: ["Look at me, not the window", "I’m looking"],
        back: "*She turns round, scarlet, and holds it like a guard position.* I practised this. I had a sentence. It was going to be about the embroidery. You are not looking at the embroidery at all, are you?",
      },
      {
        line: "This one was told that winners are bold, and she has allowed a quarter of an hour for it. *She folds her uniform on the chair, square to the edge, and turns round.* The mirror asked what she was thinking of. She said, drill.",
        pay: ["Was it drill?", "Only a quarter-hour?"],
        back: "It was you, coming in out of the rain. *Very low.* I should like that struck from nothing. And she has miscounted the time, Sovereign. She finds there is a good deal more of it.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "shenyi_g_words",
        about: ["qinshuang"],
        line: "Qin Shuang and this one duel at dawn for stakes. If she loses, she must teach a new word, with its proper use. This one has ten now. She used the fourth on a stool yesterday. It was most effective, and the stool was not to blame.",
        replies: [
          { say: "What was the fourth?", back: "*She leans across and whispers it, with perfect diction.* It is said to be regional.", later: "This one said the ninth word before the whole class. A pupil raised her hand and corrected the grammar. Qin Shuang has asked to adopt her." },
          { say: "And if you lose?", back: "Then she is taught nothing, and has to say something kind about her opponent aloud. Qin Shuang goes purple. This one has twice considered losing for the pleasure of it." },
        ],
      },
      {
        id: "shenyi_g_society",
        about: ["qingxue"],
        when: { arc: "b_two_brides_unwritten" },
        line: "Su Qingxue and this one have founded a society for women who were once written down as somebody’s reward. There are minutes. Su Qingxue takes them, in numbered points. The first point is that nobody is to bring a flower to the meetings.",
        replies: [
          { say: "How many members?", back: "Seven, and a waiting list. The third meeting was only cake. This one proposed that cake be made permanent, and it was carried without a duel.", later: "The Society has met again. A miller’s wife asked to join. Her hero had only waved from a horse, but at length. Su Qingxue stamped her card." },
          { say: "May I attend?", back: "On visitors’ day, if you carry the chairs. Su Qingxue moved it. This one seconded, and then felt disloyal, and has come to tell you where the good chairs are." },
        ],
      },
      {
        id: "shenyi_g_seventh",
        about: ["lingxiao"],
        when: { flag: ["ch9_wuya_bride"] },
        line: "Ling Xiao wishes to print the eleven strokes against Jiang Wuya in his manual. This one has drawn him ten. She cannot remember the seventh. She believes that she may have sneezed.",
        replies: [
          { say: "Put the sneeze in.", back: "He says the same. He says that a true record is worth more than a tidy one. She has drawn it with her eyes shut and her hair in her mouth. It is very like.", later: "The manual is out. Forty recruits were on the terrace this morning, practising to sneeze. Ling Xiao says that three have the makings of it." },
          { say: "I remember the seventh.", back: "You do? *She has put down her cup.* You were standing behind her. This one had not thought that anybody was looking at the sword." },
        ],
      },
      {
        id: "shenyi_g_backrow",
        about: ["huaqing"],
        line: "A lady in a very plain cloak sat in the back row of this one’s class on Thursday. She asked what a rule is for, when the person who made it is dead. This one had gone some way into her answer before she knew the hands. It was Hua Qing.",
        replies: [
          { say: "What did you answer?", back: "That one should ask it what it still protects. If it protects nobody, let it lie down. There was a silence, and then Her Majesty borrowed a brush from the pupil beside her.", later: "Hua Qing has repealed fourteen statutes. She enclosed the borrowed brush, to be returned to the pupil, with an imperial apology for the bite marks." },
          { say: "Were you frightened?", back: "Afterwards, on the stairs. During it I was only cross, because she had not done the reading. I told her so, Sovereign. I told my liege to do the reading." },
        ],
      },
      {
        id: "shenyi_g_bowls",
        about: ["tieshan"],
        line: "This one dined with Tie Shan. By the rites, a guest finishes what she is given. By Tie Shan’s, an empty bowl is filled. Neither of us thought to mention it. This one had nine bowls, Sovereign.",
        replies: [
          { say: "Who gave in first?", back: "The pot. He turned it over to show her. She thanked him, stood, saluted, and was helped to a bench. He said she was a good eater. She has had medals that meant less.", later: "Tie Shan and this one have reached an accord. She may leave one carrot. It lies in the bowl, and means peace." },
          { say: "You could have said so.", back: "It was very good stew. And he looked so pleased at each one. This one can hold a guard for six hours. She simply regarded it as a guard." },
        ],
      },
      {
        id: "shenyi_g_shoulder",
        night: true,
        about: ["meiying"],
        line: "Mei Ying has given this one a lesson. One lets the collar slip from one shoulder, she says, as though by accident. This one asked how far. She held up two fingers. This one has therefore pinned it at two fingers, so that there may be no accident.",
        replies: [
          { say: "I see no pin.", back: "No. She took it out when you came in, and has been sitting extremely still ever since. *It slips.* Oh. It is a good deal further than two.", later: "Mei Ying asked how the lesson had gone. This one said that the measurement was exceeded. She was given a silk flower, and told that she had graduated." },
          { say: "You don’t need lessons.", back: "She wished to be prepared. She has studied everything else she was afraid of. I am not very afraid now, {name}. It is mostly my knees." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "You have taken {realm}, and this one has read the terms. The gates were asked to open before they were made to. She read that line to her class. They asked for proof. She was so pleased with them, and she had it with her.",
          replies: [
            { say: "What was the proof?", back: "The gate. It is still on its hinges. This one had a rubbing made. It hangs by the door now, and they touch it for luck in examinations." },
            { say: "Will you go there?", back: "In the spring, if you allow it. There will be some who served by the sword since they were small and have not been told that they may put it down. This one knows what the first week is like." },
          ],
        },
      ],
      arrival: [
        {
          line: "{who} has joined us. This one was on the step to receive them, with a speech. She remembered the whole of it. She had only forgotten to open the gate.",
          replies: [
            { say: "How long did it take?", back: "Until the third clause. {who} knocked, very gently, from the other side. This one has thrown the speech away. She has brought dumplings instead, and they went much better." },
            { say: "That was kind of you.", back: "Somebody ought to be on the step. This one has strong feelings on the matter of steps." },
          ],
        },
      ],
      wedding: [
        {
          line: "You have married {who}. This one stood guard at the hall door, with a flower in her sword-knot. She allowed it. She has decided that nothing at a wedding counts as a breach of uniform.",
          replies: [
            { say: "Did you see any of it?", back: "All of it. She had turned round. It is the first time in her life that she has had her back to the danger, and there was none, only an aunt with a cake." },
            { say: "I saw you crying.", back: "This one’s eyes were on duty. *A pause.* {who} chose to walk in, you see. On her own feet, at her own speed. I had never seen it done like that. I did not know that it was allowed." },
          ],
        },
      ],
      office: [
        {
          line: "{who} has been given an office. This one sent her good wishes, and a list of all the rules that apply to it. Then she sent a second list, of the ones that may be ignored. The second was longer. She is improving.",
          replies: [
            { say: "Which one matters most?", back: "To go home when the lamp does. She wrote it at the top, and underlined it, and then stayed up until two copying it out fairly. {who} has pointed this out." },
            { say: "May I see the second list?", back: "Certainly. You are on it. It says that petitioners need not kneel, because it makes you look for something you have dropped." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}! This one was on the cloud-steps, and all the cranes went up at once. She drew her sword, from habit. Then she knew the feel of it, and stood there holding a sword and laughing.",
          replies: [
            { say: "You laughed aloud?", back: "There were witnesses. A pupil asked if it was permitted. This one said that it was compulsory, for that morning only. The noise was dreadful." },
            { say: "Will you test me now?", back: "At dawn, if you please, with wooden swords. She expects to last nine breaths. Last month it was seven. She is not discouraged. She has a chart." },
          ],
        },
      ],
      shadow: [
        {
          line: "They came by night, against people who were asleep, and you were awake. This one has seen the ground. She wished to be angry with you for going alone, and she has written it out, so as to be fair.",
          replies: [
            { say: "Read it to me.", back: "*She unfolds a page.* ‘Sovereign. You did not wake me.’ That is all of it. There were four other pages, but they turned out to be the same sentence." },
            { say: "Next time I’ll knock.", back: "Twice. This one sleeps in her boots, and can be at your shoulder in fourteen breaths. She has timed it. She has timed it on your corridor." },
          ],
        },
      ],
      ruling: [
        {
          line: "This one’s pupils have argued your ruling for two days. One side stood on the desks. She came in to restore order, and found that she had a view. She is afraid that she also stood on a desk.",
          replies: [
            { say: "On whose side?", back: "The poorer man’s, as you were. But a child in the second row found a better reason for it than either of us had. This one has sent it to you, with her name, so that you may use it." },
            { say: "Did the desk survive?", back: "It is oak. It has been sat at for three hundred years by people who agreed. It creaked like a thing waking up." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "This one heard that {who} defeated you at {game}. She has offered to be your second. She understands now that it was not that kind of defeat. She had already packed bandages.",
          replies: [
            { say: "Bring them anyway.", back: "*She binds up your thumb with great care.* There. It is not hurt, but it looked reproachful." },
            { say: "I lost fairly.", back: "Then this one salutes you both. She will do it once for {who}, and once, rather lower, for you." },
          ],
        },
        {
          line: "Is it true, about {who} and the {game}? This one told the refectory that a loss borne well is a lesson. Somebody threw a bun. She caught it, and ate it.",
          replies: [
            { say: "Was it a good bun?", back: "Red bean. This one now defends you at every meal, in the hope of another." },
            { say: "What was the lesson?", back: "She had not got as far as that. She was relying on the bun." },
          ],
        },
      ],
      won: [
        {
          line: "You won at {game}, against {who}! This one told the cranes. They were moved. That is, they moved. She may have been holding rice.",
          replies: [
            { say: "Tell them I was gracious.", back: "She did. She told them that you helped to put the pieces away. It is the part she liked best." },
            { say: "It was close.", back: "The close ones are better. After the other kind one has only won." },
          ],
        },
        {
          line: "{who} was explaining to everybody at breakfast how you managed to win at {game}. This one asked for a diagram. There is now a great deal of it, in porridge.",
          replies: [
            { say: "Was it accurate?", back: "The left flank had slid into the jam. This one believes that the principle was sound." },
            { say: "Did you eat the evidence?", back: "That would be tampering. *She lowers her voice.* A corner of it. A raisin." },
          ],
        },
      ],
    },
    views: {
      qingxue: "She was meant for one hero and this one for another, and we met at the same waterfall, both being cold on purpose. She did not say that she understood. She said, ‘First: your left boot leaks.’ It did. This one had stood in it for three years.",
      huaqing: "This one swore to her at twelve and could not see her face for the crown. It was years before she learnt that Her Majesty could not see hers, either, and had tilted her head to try. That is how the crown came to be crooked that day. It is in the portrait.",
      lingxiao: "He drilled this one before dawn, so that nobody should call it favour. He says ‘Again’ in one voice when it was bad, and in another when it was good, and he believes that there is no difference. She has never told him. He might stop.",
      yanluo: "She was ordered to bring him to justice. She has since asked him what it is, on several evenings, with tea. He takes the question more seriously than anybody she ever served. He also cuts the cake to the grain. The slices are identical. It is unnerving.",
      qinshuang: "She shouts, and slams doors, and once kicked a hole in our fence, and mended it by moonlight, badly, with a note that said it had been like that. This one used to think that honour was quiet. She has had to begin again from the beginning.",
      xinglan: "She was a Saintess, and this one was a Fairy, and we have agreed that neither is a job. She asked how one stops standing as though a hall is watching. This one said that one sits on grass. We tried it. There was an ant. It was a wonderful afternoon.",
      linyue: "She offered this one half a peach, on the day they met, with no occasion for it. This one asked what she owed. Lin Yue laughed until she had to hold the wall, and then she saw that it had been a real question. She gave her the other half as well.",
      mingyue: "She sings before great crowds, and is sick into a basin first. She told this one so, quite cheerfully. This one had always believed that brave people felt better than she did. They do not. They have simply made arrangements about the basin.",
    },
  },
  pastime: {
    kind: "breath",
    title: "First Light Breathing",
    place: "The eastern step, at dawn",
    start: [
      "In as the circle opens, out as it sinks. This one learnt it on a cold step. You have been given a cushion.",
      "The cranes have gone up already. Sit, Sovereign. She has swept the step, and then put back some leaves.",
      "This one would like to breathe with somebody. It is not one of the rites. She has simply wondered what it would be like.",
    ],
    mid: ["Slower. There is no inspection.", "This one can hear the kitchen starting. Ignore the dumplings.", "Let it sink of itself. You are following, not commanding.", "Good. The mist is keeping time with you.", "Her foot has gone to sleep. She is envious of it."],
    splendid: [
      "Every breath, together. This one stopped counting at the fourth. She has never in her life stopped counting. She looked up, and the sun was already on the roofs.",
      "That was perfect form. *She frowns.* No. It was only quiet, and both of us were in it. She prefers that. Shall we stay until somebody needs us?",
      "A crane came down beside you in the middle of it, and went to sleep on one leg. They did not do that for this one until she was nineteen.",
    ],
    fair: [
      "You lost it once, when the gong went. So did this one. We came back in on the same breath, and she thought that rather fine.",
      "A little hurried toward the end. Your mind had gone in to breakfast. This one knows, for she met it there.",
      "Steady enough to stand a watch by. Tomorrow we might try it without your boot tapping.",
    ],
    poor: [
      "You held your breath on the ‘out’, Sovereign, and let it go on the ‘in’. This one has never seen it done entirely backwards. It must be harder. She is impressed.",
      "That was a sigh, two yawns, and a cough. *Her mouth is not quite steady.* The Abbess would have sent you to stand in the stream. This one has tea.",
    ],
    talks: [
      {
        id: "shenyi_p_roof",
        line: "The roof of the Pavilion of Clear Rules leaks over the third bench. This one is saving for tiles. The pupils have asked to keep the leak. They put the bench there on purpose, and whoever is losing an argument has to sit under it.",
        replies: [
          { say: "Keep the leak.", back: "This one had thought so, too. She sat there herself on Friday. She was wrong about inheritance, and got very wet, and it was the best lesson of the term.", later: "The third bench has a brass plate now. ‘Shen Yi sat here, in error.’ The pupils paid for it. She goes to look at it when nobody is about." },
          { say: "I’ll send you tiles.", back: "Thank you. This one will accept four, as evidence of kindness, and keep them on the shelf. The rule about gifts was hers. She is beginning to regret the wording." },
        ],
      },
      {
        id: "shenyi_p_widow",
        line: "Farmer Li’s widow has asked this one for the harvest. Not to stand and be sorry, she says. To carry. She has written what boots to bring. I have read that line a great many times. One would not say boots to a person one hated.",
        replies: [
          { say: "Go. Take good boots.", back: "She will. She has greased them twice. *Her thumb goes over a worn place in the letter.* There is a spare bed, it says here, and it has been aired.", later: "This one is back from the harvest, and cannot lift her arms. The widow said that she stacked like a soldier. Then she gave her plums. They were not for anything." },
          { say: "Are you afraid to go?", back: "Yes. She knows how to stand before somebody’s anger. She was trained for it. Nobody taught her what to do with an aired bed." },
        ],
      },
      {
        id: "shenyi_p_flute",
        line: "This one still cannot whistle. She has tried for a year. Yesterday, on the back stair, something came out. It was one note, and flat, and a dog barked. She sat down upon the stair and was as happy as she has ever been.",
        replies: [
          { say: "Do it now.", back: "*A great deal of air. Then, at the very end, a small cracked peep.* There! Did you hear it? That was forbidden for twenty years. It sounds like a kettle with a cold.", later: "This one has two notes now. She played both to the dog. He left. She is told that this happens to all musicians." },
          { say: "What did the dog think?", back: "He was critical. But he came back the next day at the same hour, and lay down to wait. She believes that is what is called an audience." },
          { say: "Shall I teach you?", back: "Would you have to stand very near? *She considers it with great seriousness.* Then this one is a slow learner, Sovereign. She wishes you to know that in advance." },
        ],
      },
    ],
  },
};
