import type { FriendWords } from "./types";

/** Gu Wen's table, and the round he makes before the clinic opens: dry as bandage, short of sleep, and still buying a donkey. */
export const FRIEND_GUWEN: FriendWords = {
  id: "guwen",
  game: "shogi",
  pick: `Little shogi. Hm. The only war I approve of. Everyone who’s carried off turns up again in good health.`,
  plays: {
    pitch: {
      in: [`In. Good wrist. Who’s been resting it? Not you, surely.`, `Two points. Hm. I’ll withdraw the word “hopeless” from your notes.`, `In the mouth. If only you took medicine that way.`],
      inHers: [`In. Same motion as lancing a boil. Don’t picture it.`, `Two. I’ve put needles into fidgeting cavalry. That pot’s a gentleman.`, `Hm. In. My aunt would’ve bowed. I’ll merely sit up straighter.`],
      ear: [`The ear! Three. Hold out your hand. No tremor whatever. Disgusting.`, `Through the ear. I’ve colleagues who couldn’t find one with a lamp.`, `Three points, Patient. I’d like a second physician to confirm that.`],
      earHers: [`The ear. Half my life threading needles by candle. It had to come in useful.`, `Three! Hm. Somebody fetch a witness. A sober one, if there is one.`, `Clean through. I’ll be unbearable at breakfast, and I shan’t apologise.`],
      miss: [`Floor. You held your breath. I’ve warned you about breath.`, `Hm. Time of death, just now.`, `Missed. The elbow wandered. Elbows do, at your age, whatever that is.`],
      missHers: [`Floor. I felt my shoulder advise against it.`, `Hm. I blame the lunch I didn’t have.`, `Missed. Strike that from the record. I keep the record. It’s struck.`],
      plan: [`The pot changes its bed every round. Examine it afresh. I’ve seen men treated for last week’s fever.`, `Behind by three? Then try the ear. Ahead? Take the mouth and go home alive.`, `Breathe out, and let go at the bottom of the breath. That’s not strategy. That’s just lungs.`],
    },
    shogi: {
      check: [`Check. Hm. He’ll have to be moved. Kings are bad at being moved.`, `You’ve got a hand on his collar. Very well. I’ll see what can be done.`],
      checkHers: [`Check. Nothing personal. Your king’s looking peaky, and I’m only calling in.`, `Check, Patient. I’d get him out of that draught.`],
      take: [`You’ve got my man there. Feed him properly. He won’t ask.`, `Hm. Taken. And in a moment he’ll be working for you. I’ve had apprentices like that.`],
      takeHers: [`I’ll have him. A day’s rest, some broth, and he’s back on the ward for my side.`, `Captured. He came quietly. They do, if you use the right voice.`],
      plan: [
        `A captured piece can be dropped on any empty square. So don’t count what’s on the board. Count what’s in my hand.`,
        `Your king has more doors in the middle and fewer in a corner. That’s a comfort until they’re all shut.`,
        `Don’t swap pieces just because you can. Ask who gets to put his back first. It’s all in the timing, like stitches.`,
      ],
    },
  },
  claims: {
    day: [
      {
        line: `I win. The fee is twenty minutes. You’ll lie on that bench with a hot cloth across your eyes, and you’ll do nothing. If you think about grain, I’ll know. *He’s already wringing out the cloth.*`,
        pay: ["Nineteen, and we’re done", "What if I snore?"],
        back: `Hm. Eleven breaths, and gone. *It’s dark when you wake, and there’s a coat over you.* I let it run a little past the twenty. The bench wasn’t needed.`,
      },
      {
        line: `Loser puts his tongue out. Yes, now. You’ve dodged it since the autumn, Patient. Two feasts and a flood, and every time I reach for the lamp you’ve got a meeting.`,
        pay: ["Aaah", "I do have a meeting"],
        back: `*He looks, and goes on looking, and puts down the lamp.* Pink as a baby’s. I had a paragraph prepared. Do you know how long I’ve been polishing that paragraph?`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "guwen_g_twice",
        about: ["shenlian"],
        when: { arc: "pa_two_breaths_one_furnace" },
        line: `It was our day at the furnace, Shen Lian and I. Twice a year, six hours, palms on the bronze. In the fourth hour she told me my breathing had improved. I nearly lost the batch. Twenty-odd years I’ve known that woman, Patient, and I’d nothing in my bag for it.`,
        replies: [
          {
            say: "What did you say back?",
            back: `I said that hers had always been good. Then neither of us could look up, and there were two hours still to go. We talked about valves. I’ve never been so grateful for a valve.`,
            later: `Shen Lian’s sent back my good ladle, polished. No insult with it. I turned the parcel inside out. Hm. I’ve written to ask whether she’s ill.`,
          },
          {
            say: "And the pills?",
            back: `Flawless, naturally. She split them down the middle and accused me of counting. I had counted. She’d given me one over. When I pointed it out she threw it at my head, so I’d say that we’re on firm ground again.`,
          },
        ],
      },
      {
        id: "guwen_g_stool",
        about: ["yaoling"],
        when: { flag: ["mu_qingyang_released"] },
        line: `Qingyang’s asked for his old stool back. The low one, from when he was seven. He’s taller than I am, so his knees are up by his ears, and he won’t have another. He’s rolling pills with the first-years, Patient. Yao Ling came and sat by him an hour, and never said a word about the knees.`,
        replies: [
          {
            say: "Did he beg her pardon?",
            back: `He’d been practising all morning. He got as far as “I,” and she took him by the sleeve to go and look at a bean. I don’t know what was said over the bean. He came back with red eyes and filthy knees, and he ate his dinner.`,
            later: `Qingyang’s finished a batch. Forty pills, all lopsided. I’ve put one in the case, next to the first that I ever made. You couldn’t say which of us was worse.`,
          },
          {
            say: "And how are you, with him back?",
            back: `Hm. I put out the cups at night, and there’s one more than I’m used to, so I count them over. It comes out the same. *He looks into his own tea.* I’ve been counting them rather often, if you want to know.`,
          },
        ],
      },
      {
        id: "guwen_g_margins",
        about: ["linyue"],
        line: `Lin Yue borrowed my folio and returned it with a slip of paper in it. “I’m sorry, I may be wrong, but page sixty?” I looked at page sixty. I’ve been wrong on page sixty since I wrote it. She’d apologised to me for it. Twice, Patient.`,
        replies: [
          {
            say: "What did you do about it?",
            back: `I corrected it in ink, and put her name by it. She went the colour of a boiled beet, and said I needn’t. I told her that a book which can’t be corrected is only a paperweight. She’s got seven more slips. She’s been hiding them.`,
            later: `Lin Yue’s given up the other seven slips. Five were right. I argued the sixth for an evening, and enjoyed it more than I have any dinner this year.`,
          },
          {
            say: "Are you jealous?",
            back: `*He takes the question seriously, and turns it over.* I looked for it. I do look. No. I slept like a stone, and I woke up with an idea for page sixty-one. I think this is what it was supposed to feel like, the first time.`,
          },
        ],
      },
      {
        id: "guwen_g_needle",
        about: ["luchen"],
        line: `Lu Chen came in with a sword cut, eight inches long. He wouldn’t have the poppy. “Master always said a swordsman does not flinch.” He didn’t flinch. I threaded the needle, and he looked at it, and slid down the wall like a wet coat.`,
        replies: [
          {
            say: "Poor Lu Chen!",
            back: `I sewed him up on the floor. When he came round I told him that he’d borne it magnificently. It’s true. He bore it unconscious. He’s asked me to tell nobody, so I’m telling you, because you’re a patient, and it’s practically the same thing.`,
          },
          {
            say: "How is the cut?",
            back: `Healing beautifully, no thanks to him. He came back to have the stitches out, and brought a friend for courage. The friend saw the scissors. I’ve now got two of them, side by side on the rug, like trout.`,
            later: `I’ve put down a thicker rug. It’s for the swordsmen. Lu Chen was in this morning with a splinter, and I heard him stroke it with his boot, to see how soft it was.`,
          },
        ],
      },
      {
        id: "guwen_g_friend",
        about: ["xiewuyou"],
        line: `Xie Wuyou came to see me about “a friend” who can’t sleep. The friend lies awake composing traps for people. The friend is thirty-eight, and has trouble with his neck. I looked at him, Patient. I dislike that man. I said, “Ask your friend to sit down.”`,
        replies: [
          {
            say: "And could you help the friend?",
            back: `Warm milk, a flat pillow, and one good deed before bed, to be done where nobody can see. He was revolted by the milk. The other thing went into his sleeve without a word, and that’s when I knew it was a bad case.`,
            later: `Somebody’s been paying the widow Tan’s coal bill. She thinks it’s spirits. Hm. Xie Wuyou was in, about his friend. The friend’s had four hours, right through. I said I was glad for him.`,
          },
          {
            say: "I thought you couldn’t stand him.",
            back: `I can’t. I had a general once who made orphans for a living, and I sat up three nights with his kidneys. You don’t have to like the house to put the fire out. It does make the stairs feel longer.`,
          },
        ],
      },
      {
        id: "guwen_g_dare",
        about: ["sutang"],
        line: `Su Tang’s selling my winter tonic at her tea stall. As a dare! Two coppers, and you get your name on a board if you keep it down. There’s a queue, Patient. Twenty years I’ve begged people to drink that, and all it wanted was somebody keeping score.`,
        replies: [
          {
            say: "Whose name is at the top?",
            back: `A goose-girl from the lower farms. Five cups. She asked for a biscuit after. Meanwhile there hasn’t been one cough in the whole village since the first frost, and I sit in an empty clinic like a man who’s been robbed.`,
            later: `Su Tang’s offered me a tenth. I said that a physician doesn’t profit from a wager. She said, “It’s for the donkey, Brother Gu.” I don’t know who told her about the donkey. I’ve taken the tenth.`,
          },
          {
            say: "Have you tried a cup there?",
            back: `I went in a hat. I said it wasn’t bad at all, and the whole bench turned round and knew me. Only one man in five provinces would say that. They’ve put me on the board under “Cheats”.`,
          },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `So {realm} is ours. Congratulations. I’ve got four carts of linen on the road there already, so don’t look for them in the store. I don’t ask who won, any more. I ask how many, and whether they’ve got a clean well.`,
          replies: [
            {
              say: "Take whatever you need.",
              back: `I did, on Tuesday. *He passes you the list, a little late.* You’ll see I’ve borrowed your second-best tent. A woman in it had twins. She wanted to name them after you, and I said for pity’s sake, wait until you’ve met him.`,
              later: `The linen’s come back from that new realm of ours, washed and folded, with a cheese in it. That’s how a place says it’s stopped being afraid. I had some of the cheese.`,
            },
            { say: "Few were hurt. I made sure.", back: `I know. I counted before I sat down with you. It’s the only reason that I sat down. Your move, Brother, and keep that elbow in.` },
          ],
        },
      ],
      arrival: [
        {
          line: `I’ve examined {who}. The usual business. Sound lungs, a scar with a story, and “I’m perfectly well, thank you,” before I’d opened my mouth. I’ve a drawer for that sentence. You’re in it more than anyone.`,
          replies: [
            { say: "What did you prescribe?", back: `Supper at the long table, sitting between two people who talk. It works on nearly everything. The ones it doesn’t work on want a window, and to be let alone until Thursday.` },
            {
              say: "Go gently. It’s a new place.",
              back: `Hm. I’m always gentle. I warmed the spoon. Nobody ever warms the spoon, Patient, and then they wonder why the new ones won’t come back.`,
              later: `{who} came in on some excuse about a sore thumb. There’s nothing wrong with the thumb. We had tea. I’ve written it down as “thumb, much improved”.`,
            },
          ],
        },
      ],
      office: [
        {
          line: `A seal for {who}. I went to pay my respects, and I took a cushion with me. In my experience, high office goes first to the head, and settles in the lower back, and it’s the back that ruins kingdoms.`,
          replies: [
            { say: "You never gave me a cushion.", back: `I gave you two. You put one under a wounded dog, and you’re sitting on the other. It’s doing no good at all, the way you sit on it.` },
            { say: "Is {who} up to it, do you think?", back: `Hands steady, eyes tired, asked me about somebody else’s cough before mentioning any of it. Yes. I’d let that one hold the lamp for me.` },
          ],
        },
      ],
      realm: [
        {
          line: `{realm}. Hm. Give me the wrist. *He counts, stops, and starts again.* I had a chart for you. I made it when you came to this mountain, and I left room at the top. You’ve gone off the paper, Brother. I’ll have to glue on another sheet.`,
          replies: [
            { say: "Is it bad to be off the paper?", back: `It’s bad for the paper. You’re well. You’re so well that it’s faintly insulting to the profession. Eat something with iron in it, and don’t lift anything heavier than a province.` },
            {
              say: "I feel much the same.",
              back: `Good. Keep hold of that. I’ve known men go up one step, and forget how to say thank you for soup. *He lets go of your wrist.* You said it to the girl just now. I was listening for it.`,
              later: `The new sheet’s glued on to your chart. It hangs down behind the desk. I’ve told the juniors it’s a map of a river.`,
            },
          ],
        },
      ],
      shadow: [
        {
          line: `You went out after that threat yourself. I know, because there was mud on your hem and none on your report. Any holes? Don’t say no. Show me. I’ve brought the small lamp, and I’ve nowhere to be.`,
          replies: [
            { say: "A scratch. Left arm.", back: `*He looks at it, and there’s a silence with a good deal in it.* I’ve sewn “scratches” like that on men who had to be carried in. Bite on your sleeve. No? Then talk. Tell me what you had for lunch.` },
            {
              say: "Truly not a mark on me.",
              back: `Hm. *He turns you round by the shoulders, once, like a tailor.* So there isn’t. I’ll put the lamp out, then, and go to bed. I don’t mind being wrong at this hour. It’s my favourite way to be wrong.`,
              later: `I’ve hung the small lamp by your side door. You needn’t light it when you go out. Only when you’re back. I can see it from my window. That’s all it’s for.`,
            },
          ],
        },
      ],
      ruling: [
        {
          line: `I heard your judgement on that petition. You let them both finish. I’ve timed physicians at it. Eighteen seconds, on average, before we interrupt. The patient’s still on “it began when”.`,
          replies: [
            { say: "I nearly interrupted twice.", back: `I saw. You drank your tea instead. I’m going to teach that to the juniors. Whenever you’re sure you know what’s wrong with somebody, take a sip. They’ll be full to the ears by noon.` },
            {
              say: "Did I get the cure right?",
              back: `Ask me in a year. It’s what I say to all of them. But the older one had his hand on his stomach when he came in, and when he left it was on his son’s shoulder. I’d call that a good early sign.`,
              later: `Those petitioners of yours were at the clinic. A bee sting. One was holding the other’s hat. I’ve closed the file.`,
            },
          ],
        },
      ],
      wedding: [
        {
          line: `I wept at your wedding. I want that recorded correctly: it was before the vows, it was the tenor. But I looked at {who} when she took your arm, and I took your pulse from across the hall. You can, you know, if the collar’s tight.`,
          replies: [
            {
              say: "And what was my pulse?",
              back: `Galloping. I haven’t seen it do that since I’ve known you. Not for armies. I sat down and had a second cup, and announced to my neighbour that it was the best thing I’d ever diagnosed. He sold carpets.`,
              later: `That carpet seller from your wedding has sent me a rug, for the diagnosis. {who} chose the colour, I’m told. It’s green. Tell her that I’ve moved the desk so as not to stand on it.`,
            },
            { say: "Any advice for a husband?", back: `I’m a bachelor with a donkey fund. Hm. My father had one rule. If she says that it’s nothing, sit down, because it’s going to take some time. He was married for forty years. He did a lot of sitting.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `Word is that {who} beat you at {game}. Any lasting damage? Pride grows back, Patient. It’s like the liver. You can lose two thirds.`,
          replies: [
            { say: "I’ve lost about half.", back: `Then you’ve plenty in reserve. Rest, fluids, and no boasting for a fortnight.` },
            { say: "I let it happen.", back: `Hm. I’ll write “patient claims”. I use it for the men who say that they fell on the arrow.` },
          ],
        },
        {
          line: `I treated {who} this morning for a strained cheek. From grinning. It took me a while to get the cause out. It was {game}, and you.`,
          replies: [
            { say: "You’re making that up.", back: `The cheek, yes. The grin came in on its own two legs and sat in my waiting room for an hour.` },
            { say: "I’ll do worse next time.", back: `Do better sleep first. I’ve seen your moves after midnight. I’d take a sword off you.` },
          ],
        },
      ],
      won: [
        {
          line: `So you had {who} at {game}. I was told it by three people before I’d washed my hands. Hm. I’ve had plagues that got about more slowly.`,
          replies: [
            { say: "Was {who} telling it well?", back: `With real generosity. There was a dragon in it by the time it got to me, and you were on the dragon.` },
            { say: "I was only lucky.", back: `I’ve felt your pulse when you’re lucky, and I’ve felt it when you’re cunning. They’re quite different. That one was cunning.` },
          ],
        },
        {
          line: `You won at {game}, I hear, and then you stayed and helped {who} put the pieces away. It’s the second half they’re talking about in my waiting room.`,
          replies: [
            { say: "There were a lot of pieces.", back: `There always are. I’ve been putting them away for thirty years. It’s company I notice, not tidiness.` },
            { say: "They noticed that?", back: `The sick notice everything. They’ve nothing else to do. You’ve cured two of them of a grudge, and I’m sending you no fee.` },
          ],
        },
      ],
    },
    views: {
      shenlian: `She’s the best alchemist I’ll ever know, and I helped to have her thrown out. Both of those are in my first paragraph, Patient, whoever’s asking. She says that I’ve the soul of a stamped receipt. Then she sends down a hot pie, because she’s heard I’m working late. I’ve never understood one thing about her but her handwriting.`,
      yaoling: `Three hundred years old, and she stands in puddles. I asked her once why she doesn’t mind being told off by somebody my age. Yao Ling said, “It’s nice. You’ll only do it for another fifty years or so.” She said it so kindly. I went back to the clinic and rolled bandages until it got dark.`,
      xiuyin: `She thanked me once, for something years old, and it took her a cup of cold tea and most of a corridor. I’ve had gold from governors that weighed less. She thinks she’s slow. I tell the juniors to watch Xiu Yin before she speaks. That’s what it looks like when somebody won’t give you a wrong dose.`,
      hanfeng: `Han Feng’s back is held together by temper. He walks in and says, “Heh, it’s nothing,” and it’s always for some recruit he’s dragging by the ear. Never him. So I treat the recruit, and I talk loudly to the recruit about what a man of his years ought to be doing for his spine.`,
      xuanji: `When I came to the Sanctuary I thought I was there to look after the springs. It took me five years to see that Matron Xuan Ji had been looking after me. She never says a word. You simply find that the hard chair’s gone from your room. I still don’t know what she did with that chair.`,
      huaqian: `She comes in by the window to have her knuckles seen to. She’s the only patient I’ve got who does precisely as she’s told. I say ten days, Hua Qian rests it ten days. I asked her why. “You knew about bodies,” she said, “and you did this with it.” I’ve thought about that a good deal.`,
      qingxue: `Su Qingxue arrived with her symptoms already numbered, and the hours beside them. I very nearly wept with gratitude. Then she added, “Fourth. I have not mentioned that I am frightened.” So I put down my brush, and we dealt with the fourth one first.`,
      baizhan: `Bad knee, left side. I’ve told Bai Zhan it needs a season off the road, and he nods. He nods beautifully. Then he’s off again on Monday with somebody else’s boxes. I’ve given up on the season. I had a brace made, and I told him that it was cargo and I wanted it carried to the coast and back.`,
    },
  },
  pastime: {
    kind: "forage",
    title: "Before the Clinic Opens",
    place: "The east ridge, before sunrise",
    start: [
      `Bring the basket. Three patches, and we’re back before the first cough. Mind the wet grass, Patient, I’m not carrying you.`,
      `The good ones only show for a moment, when the light’s low. So watch the clump, not the view. I know. It’s a nice view.`,
      `You take the lead. I need somebody with young eyes. Or whatever yours are. Hm. Yours don’t match the rest of the chart.`,
    ],
    mid: [
      `There. Did it shimmer? Don’t ask me. I blinked.`,
      `Look at the whole patch, Patient. Not one leaf at a time.`,
      `Wait for it. It gives itself away once, and briefly.`,
      `I taste mine. You’re not to. You’ve got a country.`,
      `Quiet. That one’s got a wren in it.`,
    ],
    splendid: [
      `All three. First look, each time. Do you know what these fetch at Cinnabar? A child’s whole winter, that’s what. Two children’s. Hm. Well done, Brother.`,
      `Not one wrong leaf in the basket! I’ve had apprentices bring me hemlock with a ribbon round it. I’m going to walk home a little behind you, and enjoy this.`,
      `You saw every one of them before I did. I ought to be offended. I’m thinking about lending you the good trowel.`,
    ],
    fair: [
      `A decent basket. One of those is grass. It’s very nice grass. I’ll find it a bed on the ward.`,
      `Good enough to work with, and that’s all I’ve ever asked of a morning. You missed one. So did I, and I was practically kneeling on it.`,
      `Two parts medicine, one part salad. I’ve started clinics with less than that. Come on. You can carry it, since you’re so pleased with yourself.`,
    ],
    poor: [
      `Hm. Dandelion, dock, and something with a caterpillar on it. We’ll cure nobody today. But the caterpillar’s in excellent health, so I’ll say we broke even.`,
      `Nothing in here I’d give to an enemy. *He shuts the lid gently, as he would on a bad letter.* Same time tomorrow. I was worse. I picked a hornet.`,
    ],
    talks: [
      {
        id: "guwen_p_donkey",
        line: `I’m saving for a donkey. For the far rounds. There’s one at the lower farm, grey, with a face like a landlady. She bit me. I looked at the teeth marks, Patient. Perfect alignment. I’ve put a deposit on her.`,
        replies: [
          {
            say: "What will you call her?",
            back: `I thought of Prognosis. “Prognosis is improving.” “Prognosis is stubborn.” “I’m afraid the Prognosis has eaten your hat.” I’ve been smiling about it for a week. Don’t tell anyone I’ve been smiling.`,
            later: `I took Prognosis an apple. She ate it, and then my cuff. The farmer says that she’s never eaten a cuff before. I believe that we’ve got an understanding.`,
          },
          {
            say: "I’ll buy you the donkey.",
            back: `You will not. I want to walk down there with my own coins in my own sock, and be cheated by that farmer in person. *He straightens the basket.* You may buy her a blanket. Something plain. She’s got enough opinions already.`,
          },
        ],
      },
      {
        id: "guwen_p_pot",
        line: `The cook’s got my big decoction pot. He says he borrowed it. There’s been beef in it, Patient! For a month, my fever draughts have been coming out faintly of gravy. And the worst of it is that everybody’s been finishing them.`,
        replies: [
          {
            say: "Then leave the gravy in.",
            back: `*He opens his mouth, and shuts it, and you see him lose an argument with thirty years of training.* A small amount. As a carrier. I’d have to call it something in the folio. Hm. “Extract of ox.”`,
            later: `The second edition says “extract of ox, one ladle”. Four other physicians have written to me for the method. The cook wants to be named in the preface.`,
          },
          {
            say: "Demand it back.",
            back: `I did. I stood in that kitchen and spoke for some time about hygiene. He listened. Then he gave me a bowl of the stew. I came home without the pot, Patient. I had two helpings.`,
          },
        ],
      },
      {
        id: "guwen_p_shoulder",
        line: `Little Deng set a shoulder yesterday. Fourteen, wrists like chopsticks. I was called for, and I had my hand up to the door, and I could hear she was doing it properly. So I stood in the corridor, Patient. I’ve never in my life found it so hard to stand in a corridor.`,
        replies: [
          {
            say: "Did you tell her you were there?",
            back: `I went in after, and said the strapping was a finger too loose. It was. She beamed. I’d meant to say something else as well, and what came out was “bandages are on the second shelf”. She knows where the bandages are.`,
            later: `I’ve told Little Deng, about the shoulder. I wrote it down first, and read it to her off the paper. She’s asked if she can keep the paper.`,
          },
          {
            say: "Afraid you won’t be needed?",
            back: `*It takes him a moment.* You don’t miss, do you? A little. One day somebody else will have the small stitches. I’ve started letting the juniors tie off. I stand behind them, and I hold my own hands still, and I think about donkeys.`,
          },
          { say: "Who stood outside your door?", back: `Nobody. I’d have said so, at any rate. *He stops with the lid half on the basket.* Hm. Master Lou had a dreadful cough. And I remember thinking that night how quiet it was. He must’ve been holding his breath out there.` },
        ],
      },
    ],
  },
};
