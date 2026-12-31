import type { FriendWords } from "./types";

// Gu Qingcheng: “my lord”, terms, wax and paper; the wit is dry and the slips are small. Lately: a clerk who has begun to answer
// her jokes, a letter from an Empress about breakfast, a guqin she could only ever play in other women’s hands.
export const FRIEND_QINGCHENG: FriendWords = {
  id: "qingcheng",
  game: "shogi",
  pick: `Little shogi, my lord. The only war in which a captured man may be asked, politely, to reconsider.`,
  plays: {
    pitch: {
      in: [`Clean. I shall have to tell my people to stop describing your aim as “hopeful”.`, `Two for you. You breathed out first. I’ve made a note of it.`, `Straight down the throat of the thing. How direct of you, my lord.`],
      inHers: [`Two. One learns to throw quietly in a house where doors have ears.`, `In. Do close your mouth, my lord, or I shall aim there next.`, `There. I did that with the sleeve down, so you may imagine it with the sleeve up.`],
      ear: [`Through the ear? I know what that costs in practice. When have you been practising, and with whom?`, `Three. I should like that throw in writing, with a witness.`, `The narrow door, and you walked in as if you’d been invited.`],
      earHers: [`The ear. I have always got further through the smaller opening.`, `Three, and not a hairpin out of place. You may check.`, `I was told at court that it couldn’t be done. By a lady who then lost her pearls.`],
      miss: [`The floor thanks you for your donation.`, `That arrow has defected, my lord. They do, if one doesn’t write.`, `I saw nothing. That will be four compliments, payable tonight.`],
      missHers: [`I meant that. No, I didn’t. Isn’t it refreshing, one of us being honest?`, `On the floor. I shall have the floor transferred.`, `Hm. Somebody has moved that vase since I bribed it.`],
      plan: [`The vase moves every round, my lord. Throw at where it is, not at where you were clever last time.`, `Two safe arrows are worth more than one brilliant one on the rug. Dull advice. I made a fortune by it.`, `When you’re behind, try the ear. When you’re ahead, let me be the one who has to.`],
    },
    shogi: {
      check: [`My king is under observation. He’s used to it. He was brought up in a palace.`, `Check. How rude, my lord, and how very well timed.`, `You’ve found the door I left on the latch. I rather hoped you’d knock.`],
      checkHers: [`Check. Do take your time. I have already read the reply.`, `Your king has a visitor. She has brought no luggage and is not leaving.`, `Check, my lord. It isn’t personal. It is only extremely thorough.`],
      take: [`You’ve turned one of mine. What did you offer him? I only ever offered him work.`, `Then he’s yours. Be kind to him. He can’t bear shouting.`, `Taken. He’ll tell you everything he knows, and I took care that it’s wrong.`],
      takeHers: [`He may keep his rank and his pillow. He changes only the direction he faces.`, `Welcome. You’ll find the hours long and the tea excellent.`, `One of yours, now one of mine. I did it with a single question. I always do.`],
      plan: [`What’s taken may be set down again on any empty square. I look at your hand before your board.`, `Guard the squares round the king, my lord, rather than the king. Nobody is ever arrested in an open field.`, `Don’t give me a piece merely because you can win one back. Mine will arrive somewhere you sleep.`],
    },
  },
  claims: {
    day: [
      { line: `My forfeit is a signature, my lord. A blank sheet, your name at the foot of it, and you are not to ask what I shall write above. I’ll wait while you turn pale.`, pay: ["There. Signed", "May I ask now?"], back: `*She blots it, reads the name twice, and hands the sheet back.* I only wanted to see whether you would. Do burn that. No, give it here. I’ll keep it unwritten.` },
      { line: `I claim one hour of being bored by you. No news, no plots. You’ll tell me about something with no value whatever. Soup, or fences. I am told that people do it for pleasure.`, pay: ["Fences. Let me begin", "You’ll last ten minutes"], back: `*She lasts the hour, chin on her hand.* And the gate at the bottom still sticks? My lord, that was exquisite. I couldn’t have sold a word of it.` },
    ],
    night: [
      { line: `The court is adjourned, {name}, and I have won my costs. You’ll sit there with your hands quite still, and look at what I show you. *One clasp of the court robe opens, slowly, under a single red nail.*`, pay: ["My hands are still", "They’re not very still"], back: `Look at the clasp, please, and not at me. ...No. I find I prefer it when you can’t decide.` },
      { line: `I had this made by a tailor who thought it was for a shrine. *The court robe is over the chair, and she is not in uniform.* You lost, so I name the penalty. You must tell me the first thing you looked at.`, pay: ["Your eyes, naturally", "I’d rather show you"], back: `That is perjury, {name}. I watched where you looked. *She has gone faintly pink, and does not withdraw the evidence.*` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "qingcheng_g_invoice",
        about: ["sutang"],
        when: { arc: "pa_price_of_a_secret" },
        line: `Su Tang sent me a bill this morning, my lord. My own pupil, on my own paper, for a rumour I taught her how to find. I read it through three times. She has overcharged me by four cups.`,
        replies: [
          { say: "Send it back, corrected.", back: `Correct it? I paid it. *She smooths the bill flat, though it is already flat.* When a pupil dares to cheat you to your face, the lessons are over. I had it framed. Don’t tell her. She’d want a fee.`, later: `The framed bill, my lord. Su Tang saw it. She turned white, refunded me four cups, and has begged me never to do that to her again.` },
          { say: "Whose fault is that?", back: `Mine, entirely. I told her, “Ask for a little more than you can say aloud without blushing.” She wasn’t blushing, my lord. She was eating a bun.` },
        ],
      },
      {
        id: "qingcheng_g_sleeve",
        about: ["waner"],
        line: `For years Ye Wan’er has tried to pick my sleeve, and every time I’ve caught her wrist. Last week I felt her fingers go in, and I had my hands full of letters, and I simply let her.`,
        replies: [
          { say: "What did she steal?", back: `A slip of paper. I keep it there for the purpose. It says, “Well done, dear. Now put it back.” I wrote it when we met. I’d begun to fear that I should never get to use it.`, later: `Wan’er put my slip of paper back, my lord. She has added a line. It says, “Liar. You let me.” I’ve had to sit down twice.` },
          { say: "You’re getting soft.", back: `I am getting old enough to enjoy my friends, which looks the same from outside. *She examines her own sleeve.* She screamed, you know. She ran twice round the couch. One can’t buy that.` },
        ],
      },
      {
        id: "qingcheng_g_false",
        about: ["liuqing"],
        line: `Liu Qing and I dine on the first of the month, and each of us brings the other one false secret, beautifully made. The game is to say what’s wrong with it. We’ve grown so good that last month’s came true.`,
        replies: [
          { say: "Hers or yours?", back: `Mine. I invented a salt inspector with a second family in the hills. He has now been found. Both wives are very pleasant. Liu Qing says I’m not to invent anyone else until she has moved her savings.`, later: `I promised Liu Qing I’d invent nothing alarming this month, so I made up a baker who gives away his last loaf. We’re both watching the streets for him.` },
          { say: "Who pays for dinner?", back: `Whoever believed the other. I’ve paid nine times and she has paid nine. We have each privately let the other win at least once, my lord, and neither of us will ever be so vulgar as to say when.` },
        ],
      },
      {
        id: "qingcheng_g_contract",
        about: ["huaqian"],
        when: { flag: ["hua_qian_spared", "hua_qian_bound", "hua_qian_turned"] },
        line: `Hua Qian asked to see the page with her contract on you, the one the Tribunal paid for. I thought that she’d burn it. She studied it for some time and then said, “They spelled his name wrong.” She was furious.`,
        replies: [
          { say: "Was it wrong?", back: `One stroke. I had copied it out myself and never seen it. She says that a professional checks. Then she asked me for a brush and put it right, my lord, on her own order to kill you.`, later: `Hua Qian has been back to look at that page. She says that it’s neat now. I believe she meant that she sleeps better.` },
          { say: "Does she still visit?", back: `By way of the rafters, when I work late. She never speaks. She sits on the big beam, sharpens something, and leaves when my last visitor does. I’ve had a cushion nailed up there.` },
        ],
      },
      {
        id: "qingcheng_g_breakfast",
        about: ["huaqing"],
        when: { arc: "b_the_missing_page" },
        line: `I’ve had a letter from the Empress. Hua Qing doesn’t write letters, my lord, she issues documents. This one has no seal. It asks what I like to eat in the morning. I’ve been looking for the trap ever since.`,
        replies: [
          { say: "Perhaps there isn’t one.", back: `That was my third theory, and the only one that kept me awake. I waited on that woman for two years. She knows that I take my noodles without coriander, and no more. She’s asking for the next line.`, later: `I answered the Empress. “Millet, with a pickled plum.” It took me six drafts. Hua Qing has replied, “So do I.” That’s all. I’ve put it away with the good pins.` },
          { say: "What will you answer?", back: `Something false, by instinct. Pheasant. Then I should have to eat pheasant in front of her for ever. *She laughs, not quite steadily.* I believe that I’m going to have to tell the truth, and before breakfast, too.` },
        ],
      },
      {
        id: "qingcheng_g_onepage",
        about: ["luchen"],
        line: `Everyone on this mountain has a file with me. Some run to volumes. Lu Chen’s is one sheet, and on it I’ve written, “As stated.” Yesterday he knocked at my door, scarlet, and asked whether he might add something.`,
        replies: [
          { say: "What had he done?", back: `Eaten a pear that was meant for the shrine. In spring. I wrote it down, and he thanked me and went off lighter. My lord, I dealt in confessions for nine years and never saw anybody leave lighter.`, later: `The matter of the shrine pear is closed. Lu Chen has brought eleven pears, an apology to the goddess, and one for me, “for the trouble with the paper”.` },
          { say: "I’d like to read mine.", back: `You may not. It’s in no fit state. The early pages are excellent, very cold, quite professional. Then somewhere in the second volume the handwriting goes to pieces.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `{realm} is yours, and I have been up all night with its archives. A government lies to its people, my lord, and to its neighbours, but it is touchingly frank with the man who orders the candles.`, replies: [{ say: "What did the candles say?", back: `That two ministers never went home, and that somebody read late in the nursery every night of the siege. I’ve kept on the candle man. I’ve sent the ministers home.` }, { say: "Go to bed.", back: `In a moment. There’s a whole cupboard marked “Nothing of Interest”. You can’t ask that of me, my lord. You might as well ask a cat to walk past a box.` }] }],
      arrival: [{ line: `So {who} has a room here now. I’m obliged to ask certain questions, my lord, and I’ve asked them of the laundry, the porter and the stove. Shall I tell you what they say, or would you rather be surprised?`, replies: [{ say: "Surprise me.", back: `Very well. I’ll seal the report and we’ll open it in a year. *She presses the wax down with her thumb.* I’m usually right. I have been wrong about four people. You keep all of them in this house.` }, { say: "One word, then.", back: `“Unpacked.” The porter says that the bag went under the bed quite empty. That is the only thing I ever truly need to know about anyone.` }] }],
      wedding: [{ line: `I attended your wedding to {who} in my official capacity, my lord. I had eleven people in that crowd watching for daggers. Every one of the eleven has handed in a report about the vows, and two are blotted.`, replies: [{ say: "And your own report?", back: `“The groom looked as he ought to.” I crossed it out, and wrote it again, and left it. *She adjusts one cuff.* I sent her my best inkstone. I’ve never liked anyone enough to miss it before.` }, { say: "Were you at ease?", back: `I was jealous until the soup, sentimental until the fish, and then her shoe came off under the table and I found that I was simply fond of her. It was a full evening.` }] }],
      office: [{ line: `You’ve given {who} a seal of office. Do you know what I look for in the first week, my lord? Not the decrees. The waste paper. An honest official throws away a great deal and is embarrassed by all of it.`, replies: [{ say: "And in this basket?", back: `Nine drafts of one sentence, and a small drawing of you with an unkind nose. I am entirely satisfied. I put the drawing in your file.` }, { say: "Leave the basket alone.", back: `I only looked at the top. *A dignified pause.* And the middle. The bottom was orange peel, and I respect a person’s orange peel.` }] }],
      realm: [{ line: `{realm}. I had it from the glassware, my lord; every cup in my cabinet sang one note and then stopped. My clerks were under their desks. I finished my sentence first, which I should like you to admire.`, replies: [{ say: "What was the sentence?", back: `“We expect no disturbance this evening.” I’ve sent it out as it stood. It went to forty stations, and I’m told that it has been a great comfort.` }, { say: "Were you frightened?", back: `For you, for about as long as it takes to stand up. Then I heard you swear at a stubbed toe through two walls, and I sat down again and blotted the page.` }] }],
      shadow: [{ line: `You dealt with that business under your shadow in person. I had three people placed to do it for you, my lord. They’ve come back with nothing to report but your footwork, and one of them has asked for lessons.`, replies: [{ say: "I wanted the walk.", back: `The walk. Yes. Next time you want a walk, do tell me, and I’ll have somebody dangerous put at the end of it, at a sensible hour, near a teahouse.` }, { say: "You were worried.", back: `I was inconvenienced. I’d put out two cups, and one of them went cold. *She has not looked up from the board.* It went cold very slowly.` }] }],
      ruling: [{ line: `I’ve been reading the minutes of your last ruling. The clerk writes that both parties bowed. He doesn’t write that they went down the stair together arguing about whose turnip was larger. I thought you ought to have it.`, replies: [{ say: "Whose was larger?", back: `They’re coming back in autumn to have it settled. I looked into the law, my lord, and there isn’t any. You’ll be making history. Do bring a cord to measure with.` }, { say: "Better than bowing.", back: `Far better. I sat behind a screen through two years of an Empress’s judgements, and I heard a great many people bow. I never once heard anybody go away bickering.` }] }],
    },
    tables: {
      lost: [
        { line: `{who} beat you at {game}, I’m told, and you were gracious. My informant found it suspicious. I explained that you do it quite often, and that it isn’t a code.`, replies: [{ say: "It hurt a little.", back: `Good. I’d have doubted the report otherwise. I have added “it hurt a little”, in a much smaller hand.` }, { say: "Who’s the informant?", back: `The teapot, my lord. You really must stop confiding in it.` }] },
        { line: `So {game} went to {who}. I could tell you exactly which move did it. I won’t, naturally. I’ll merely sit here, knowing, and pour.`, replies: [{ say: "Tell me.", back: `The one you were proudest of. It generally is. I have a drawer of ruined men, all filed under that heading.` }, { say: "Pour, then.", back: `There. Drink. I’ve found that defeat wants something hot in its hands.` }] },
      ],
      won: [
        { line: `You beat {who} at {game}, and then you helped to put the pieces away. I’ve read the account twice. It’s the second half that will ruin your reputation.`, replies: [{ say: "Suppress it.", back: `I tried. I got as far as the door with it. Then I put it back where people could find it.` }, { say: "They had all rolled away.", back: `So you were on your knees under a table. This gets better, my lord. Do go on. Slowly, for the clerk.` }] },
        { line: `I hear {who} wants a second match at {game} after losing. I took the liberty of having the date set for a day when you’ll have slept.`, replies: [{ say: "That’s cheating.", back: `It’s stationery. I moved one small card from one box to another. Empires have been run on less.` }, { say: "You’re on my side!", back: `I am on nobody’s side. I merely happen to sit on it, and to have done so for some time.` }] },
      ],
    },
    views: {
      sutang: `I found her listening at my door, and she’d brought a stool. A stool, my lord. One can’t teach that. She thinks I took her on for her ears. It was the stool. She meant to stay until she’d understood, and she wasn’t going to let her feet get in the way of it.`,
      waner: `She comes in without knocking, takes the couch, eats my almonds and tells me I look tired. I have been flattered by three courts, my lord, and no one there ever noticed. If she were to stop being dreadful to me for a whole day, I should send for a physician.`,
      liuqing: `We learned the same trade in different prisons, hers on the water and mine up in the clouds. She asks a question where I should leave a silence. I’ve seen both work on one poor man at the same supper. He told us where the money was, and then he told us about his mother.`,
      zhaolinyu: `I read her books for a month, looking for the lie, since there is always one. I found it at last. Every winter there’s a loss put down to “moths”, and it’s exactly the price of coal for the porters’ families. I closed the book, my lord. I’ve never mentioned moths to her.`,
      huaqing: `At fourteen I could tell her mood by which ring she turned. I still can, and it annoys me. The last time, she held out her cup to me without looking, as she used to. Then she saw what she’d done, and got up and poured for us both. She spilled it. Neither of us said so.`,
      xiewuyou: `He quotes from a book that I’m nearly certain he hasn’t finished writing. He and I sit at opposite ends of the Shadow Hall and disagree by memorandum. When I was ill, the memoranda went on arriving, on the hour, with nothing in them at all. I found that I was listening for the page boy.`,
      hanfeng: `He knew what I was in the first minute. He looked at my feet, and then at the exits, and he moved his bench so that I had a clear line to the door. He’s never spoken of it. I’ve sat in that same place ever since, my lord, and I have never needed the door.`,
      linyue: `She brought me a salve for the ink callus. I told her that it’s been there for eighteen years and pays its way. She said, “I’m sorry,” and put some on regardless, and held my hand until it had soaked in. I’d four people waiting. I let them wait.`,
    },
  },
  pastime: {
    kind: "music",
    title: "In Her Own Hand",
    place: "Her writing room, door locked",
    start: [
      `Sit across from me, my lord. I play a line, you give it back. It’s how the ladies of the Upper Court gossiped under the Patriarch’s nose.`,
      `The guqin was my second-worst subject. I had the notes perfectly, and my teacher said it was like hearing somebody read out a bill. Shall we?`,
      `I’ve told the whole hall that we’re discussing tariffs. If you miss a string, miss it quietly. That’s what the tariffs are for.`,
    ],
    mid: [
      `A little longer this time. I trust your memory more than mine.`,
      `That string means “yes”, by the way. I thought you should know what you’re saying.`,
      `Don’t look at my hand, my lord. Listen to what it’s hiding.`,
      `You hold the last note as if you’d miss it.`,
      `Careful. The third string tells tales.`,
    ],
    splendid: [
      `You had every line of it, my lord, and then you chose an ending I’d not have dared. *She lets the strings ring on.* I’ve lost my place in the evening.`,
      `Not one note mislaid. Do you know, I always played it as I was taught, and just now, on that last note, I didn’t. I should like to hear who that was.`,
      `I set you the long phrase they used to try us with, and you simply gave it back. I had an excuse ready for you. I shan’t need it. I’m rather put out.`,
    ],
    fair: [
      `You dropped two notes and covered one of them beautifully. It’s that one I’d hire you for.`,
      `A respectable conversation, my lord. You said “tax” at one point where I believe that you meant “moon”.`,
      `It held together. And your last note was warmer than the one I had in mind. I’ve gone over to yours.`,
    ],
    poor: [
      `According to what you’ve just played, my lord, the Lady of the East Wing has married a bucket. *She is laughing into her sleeve, quite silently.* Again. I must know what becomes of them.`,
      `Oh, that was dreadful. I haven’t enjoyed a wrong note so much in years. I was caned for mine. Yours are only funny.`,
    ],
    talks: [
      {
        id: "qingcheng_p_hand",
        line: `When I’m alone, I play as other people. The Empress’s flautist, a blind man at Lantern Gorge, a girl who left. I can do nine of them. Last month I sat down to play as myself, my lord, and for some time nothing happened at all.`,
        replies: [
          { say: "And after that?", back: `After that came one low note, rather blunt. Then another, a bit late. It was no tune. But I didn’t recognise it, you see. I have an ear for hands, and it was nobody’s that I’d ever copied.`, later: `I have five notes now, my lord. My own. They don’t go anywhere yet. I play them last thing at night, when I’ve finished being everyone else.` },
          { say: "Play me the one who left.", back: `*It is quick and light, and stops in the middle of a bar.* She taught me the cups. She went home to be married, and was happy, I believe. It’s the only thing I’ve never looked up.` },
        ],
      },
      {
        id: "qingcheng_p_clerk",
        line: `You recall that I put jokes in my shopping lists, for whichever clerk is reading them? One has been answered. Under “trout”, somebody had written in a very small hand, “The cat prefers bream.” I’ve been spied upon for twenty years, my lord. I was never helped.`,
        replies: [
          { say: "Does the cat prefer bream?", back: `The cat has taken the bream, the plate, and a post in my household. I’ve had to concede that I was simply outspent by better information. I sent the clerk a new brush, wrapped inside a list.`, later: `My unknown clerk has written again. Under “lamp oil” it says, “You work too late, madam.” I turned the lamp down, my lord. I felt that I’d been caught.` },
          { say: "Hire that clerk.", back: `And spoil it? No. He has a dull master somewhere, a cold room, and one letter a week that makes him laugh. I know exactly what that’s worth to a copyist. I’m writing him a longer list.` },
        ],
      },
      {
        id: "qingcheng_p_shelf",
        line: `I’m saving for a window. You needn’t look so grave, my lord, I could buy the glass tomorrow. I put by one copper for every day that I leave this room before dark. It’s been since spring. I have twenty-six coppers.`,
        replies: [
          { say: "Twenty-seven. Come out now.", back: `Now? There are still six letters to... *She looks at the letters, and then at the line of gold light under the door.* That’s bribery of an official. Fetch my shoes, before she thinks better of it.`, later: `I’ve got to forty, my lord. The glazier came and measured. He asked me which way I wanted it to face, and I had no answer, so I said, “Towards the noise.”` },
          { say: "I’ll knock you a hole now.", back: `You would, too, with your bare hand, and I’d have plaster in the ciphers for a year. No. I’ll earn it slowly. I was shut in quite suddenly, you know. I’d like to do this part at my own pace.` },
        ],
      },
    ],
  },
};
