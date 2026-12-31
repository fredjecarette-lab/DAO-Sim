// Mo Qing, the blindfolded oracle, at his own table: draughts by ear, and a quiet hour on the ridge.
import type { FriendWords } from "./types";

export const FRIEND_MOQING: FriendWords = {
  id: "moqing",
  game: "draughts",
  pick: "Draughts, young master. It clicks. I can follow every man on the board, and you need only be honest twice.",
  plays: {
    pitch: {
      in: ["In. Oh, what a lovely round sound. It is like a frog who has been proved right.", "Two. Your sleeve gave it away before it left your hand.", "That went down like tea. Another, young master."],
      inHers: ["In? *He holds up a hand and listens.* In. I do like to be told by the vase.", "Two to the blind fellow. Somebody may put a coin in his hat.", "I threw it at the place where the echo was standing."],
      ear: ["That was the ear! It rings a half-tone higher. I have waited all evening for that note.", "Three. The vase said ‘oh’. I heard it distinctly.", "Through the handle. I should have worn my good blindfold."],
      earHers: ["The ear? Truly? You would not tease an old man? *He is beaming.* Tell me again, slowly.", "Three. I aimed at your breathing, and went a little to the left.", "I have no idea how that was done, and I shall charge for the lesson."],
      miss: ["Rug. It is a good rug. I know it well.", "Past it. It sounded so confident, too.", "It has rolled under something. Listen. There it goes. It has found a friend."],
      missHers: ["I hit the floor in the very centre. I hope that was observed.", "Wide. Somebody ought to have told me. Somebody was grinning. I could hear it.", "Missed. It was written, of course. I wrote it just now."],
      plan: ["They have carried the vase to a new place. I count footsteps. You might use your eyes. They are included.", "Two for the mouth. Three for the ear, and a story to tell. I am seven hundred. I always take the story.", "Take your time over it. Nobody ever hurried an arrow into anything, and the tea is still warm."],
    },
    draughts: {
      take: ["One of mine has gone. I heard him leave. He did not say goodbye.", "A jump! And you had to, you know. The rule is very strict about gifts.", "Click, clack, gone. He was my third from the left. I had names for them."],
      takeHers: ["Hop. I do beg your pardon. It was compulsory.", "There was a man of yours standing in the road. I have gone over him, quite gently."],
      chain: ["Two at a stride! It sounded like a boy on a staircase.", "And on, and on. Do leave me somebody to talk to.", "Oh, that was a dance. I would applaud, if I had not been the floor."],
      chainHers: ["One. And there appears to be another. How careless of us both.", "Hop, hop. I set that up when you were pouring the tea."],
      crown: ["He is across. Give him his hat, and mind him. He can walk backwards now, and I cannot see him do it.", "Crowned! A small click upon a click. It is the most expensive sound on this board."],
      crownHers: ["I have a king. I know, because you have stopped breathing.", "The far row, at last. *He sets one stone upon another, by touch.* There. He was only ever looking for a chair."],
      plan: ["If you can jump, you must. So before you move, young master, ask what I am about to be made to do.", "Men go forward only. It is a very young person’s game, until somebody is crowned.", "Keep a few at home on your back row. While the door is shut, I cannot get in to be made a king."],
    },
  },
  claims: {
    day: [
      {
        line: "I believe that I have won. Nobody has contradicted me. Now, my prize is a description. There is a sunset on just now, and I have the cloth on. Tell it to me. You may not use the word ‘red’.",
        pay: ["It’s like a cut peach", "It looks sorry to go"],
        back: "*He turns his face up to it until the light has gone off his chin.* I took the cloth off for one last week. It was very good. It did not have you in it, though, making a mess of the adjectives.",
      },
      {
        line: "The winner is to be read to. I have a page from the kitchen here. The cook’s boy writes down what was burnt, and who was to blame. I have followed it for a year. I must know what became of the ladle.",
        pay: ["The ladle is still missing", "Who’s Big Fan?"],
        back: "The villain of the thing. He was seen near the stock on Monday. *He settles back with both hands round his cup.* Go on. Do the voices. The boy cannot spell ‘cinnamon’. It has five endings, and I love them all.",
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "moqing_g_stairs",
        about: ["duguxue"],
        when: { arc: "b_under_the_blindfold" },
        line: "Dugu Xue has begun going up and down the ridge with her eyes shut. She will not say why. I sit at the top and hear her coming, and when she is about to meet the bent pine I cough.",
        replies: [
          { say: "Has she met the pine?", back: "Once. I was late with the cough. There was a thud, and then a silence, and then she apologised to it. I have never told her that I heard.", later: "Dugu Xue came all the way up without a cough from me. ‘It’s loud,’ she said. ‘You never said that it was loud.’ I poured her tea, and spilt some." },
          { say: "What is she looking for?", back: "The thing I have when I wear it, I think. I could tell her that it is only quiet, with better manners. But she will like it more for having bruised a shin." },
        ],
      },
      {
        id: "moqing_g_errors",
        about: ["xinglan"],
        line: "Xing Lan sends me her star tables to be checked. There is one mistake in every bundle. I was worried about her, for a while. She has not made a mistake in arithmetic since she was nine. She wants to know if I read them.",
        replies: [
          { say: "Do you mark them?", back: "In violet, with a small rude remark, as I did when she was a pupil. There was one with no mistake last month. I sent it back covered in violet, and she came round the same night to shout at me.", later: "This month’s tables had two mistakes. The second was mine, from forty years ago. Xing Lan has marked it in violet. The remark was quite unrepeatable. I taught her too well." },
          { say: "Why not just visit?", back: "We do. But one cannot go from a hundred years of nothing directly to breakfast. One needs a little stationery in between." },
        ],
      },
      {
        id: "moqing_g_beard",
        about: ["xiewuyou"],
        line: "A bearded merchant has been coming to my Go house and losing coppers to the students, very artistically. On the third night I asked him to pass the salt. The beard was on the plate, young master. Good evening, Xie Wuyou.",
        replies: [
          { say: "What was he after?", back: "A game with somebody who did not know that he was frightening. A baker’s apprentice had called him ‘Grandad’, and told him to buck up. He has asked me not to let it get about.", later: "The merchant is back, beard and all. The students have known for weeks. They have taken a vote, and they are going to go on calling him Grandad." },
          { say: "He lost on purpose?", back: "All but one. That one he lost entirely by accident, to a girl who sells combs. He laid it all out again for me afterwards, until dawn. He was so happy, it was hard to sit near him." },
        ],
      },
      {
        id: "moqing_g_reports",
        about: ["lingxiao"],
        line: "On nights when I keep the cloth on, Ling Xiao describes the sky to me. He does it as he would a front. ‘Star, upper left, holding position. Second star, in support. Cloud advancing, no hostile intent.’",
        replies: [
          { say: "Do you ask for more?", back: "I asked once if any of it was pretty. There was a long silence. ‘Several,’ he said. I have been warm on the strength of that for about a month.", later: "Ling Xiao gave me a new one last night. ‘Moon, late, looks as if it had been running.’ Then he cleared his throat, and asked me to disregard it." },
          { say: "You could take the cloth off.", back: "And miss the reports? Young master, I have been looking at that sky for seven centuries. I had never known until now that the Weaver was guarding anyone’s flank." },
        ],
      },
      {
        id: "moqing_g_elm",
        about: ["yaoling"],
        line: "I was boasting to Yao Ling that I know every tree on the ridge by the sound of the rain in it. She went and asked them. It seems that I have been calling the elm an ash for sixty years. It has been very hurt.",
        replies: [
          { say: "Did you apologise?", back: "At length. I took it a cup of tea, and poured it on the roots. Yao Ling said that it was the wrong sort of tea. It was a difficult afternoon. I have known duels with fewer rules.", later: "The elm has forgiven me. Yao Ling told me so. She says it dropped a branch as a mark of esteem. I was, at the time, underneath." },
          { say: "Trees take offence?", back: "The ash did not. It was flattered. It had been getting an elm’s share of the compliments, and it had kept that to itself." },
        ],
      },
      {
        id: "moqing_g_stone",
        about: ["tieshan"],
        line: "Tie Shan has taken up Go. He puts down one stone, in the exact middle, and then he protects it. I have surrounded it. I have starved it. I have cheated. Young master, I cannot move that stone.",
        replies: [
          { say: "Is he winning?", back: "By no rule known to me. He finishes with one point, and I have all the rest, and he stands up looking so satisfied. I walk home feeling that I must have missed something.", later: "I tried it on Tie Shan. One stone, in the middle. He put his own down beside it, touching. ‘There,’ he said. ‘Company.’ I do not know who won." },
          { say: "What does he say to it?", back: "To the stone? ‘You’re all right.’ He says it under his breath. He does not know how well I hear. I have started saying it to my teapot." },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: "{realm} is yours, and I had nothing to do with it. I had it down as a drawn-out affair, in the autumn, with a great deal of mud. I have crossed out the mud. I have never enjoyed crossing out a thing so much.",
          replies: [
            { say: "What else did you have down?", back: "That you would lose a glove there. Did you? *He sits up.* You did! Oh, now that is a comfort. One does not like to be out of work entirely." },
            { say: "How does it sound from here?", back: "Like a street where the shutters are going up one at a time. Nobody is quite sure. Then somebody puts a chair outside. It was the chair that I liked." },
          ],
        },
      ],
      arrival: [
        {
          line: "{who} has come to us. I knew the tread before the name. Quick on the flat, slow at the door. Everybody is slow at that door. I left it open for some time, and made a noise with the cups.",
          replies: [
            { say: "Was it written?", back: "It was not. I have looked. There is only an ink blot, about there, and it may be a moth. I told {who} so. I have seldom seen a person so pleased to be a moth." },
            { say: "And then what?", back: "I asked for help with the kettle. I can manage the kettle perfectly well. But people settle so much faster if they think that they were needed." },
          ],
        },
      ],
      wedding: [
        {
          line: "You have married {who}, and I sat where I could hear the drums. I kept the cloth on. I have seen a great many weddings, in the stars and out of them. I had never listened to one. She was humming, brother, behind the veil.",
          replies: [
            { say: "What was she humming?", back: "Nothing. It had no tune whatever. It is what a kettle does before it boils. I had to pretend to have lost my cup, so that I could look for it on the floor for a while." },
            { say: "Did you foresee it?", back: "The date was in none of my books. I had to be told, like anybody else. A boy came running up the ridge with a card, and I made him read it to me three times." },
          ],
        },
      ],
      office: [
        {
          line: "I hear that {who} is to have an office. I was asked if the stars were in favour. I said that they were delighted. I had not in fact been outside. But it was raining, and somebody ought to say it.",
          replies: [
            { say: "That’s fraud, brother.", back: "It is called tact when one is over five hundred. I did go and ask them afterwards. They twinkled. They always do, that is the beauty of them as witnesses." },
            { say: "Any true advice?", back: "I told {who} to learn the names of whoever brings the hot water. Kings have been saved by less. Also, there is a draught from the left. That is not a metaphor. I felt it on my neck." },
          ],
        },
      ],
      realm: [
        {
          line: "{realm}. I was pouring. The tea went up instead of down, young master, for about the space of a breath, and then it remembered itself. I drank it. It tasted of the top of a mountain, and slightly of sleeve.",
          replies: [
            { say: "Sorry about the sleeve.", back: "I shall never wash it. My star charts have all shifted a finger’s width to make room for you, and I have been up all night with a damp rag and a small lamp, humming." },
            { say: "How far can I go?", back: "I used to be asked that by emperors, and I would close my eyes and say a number. For you I looked, and the page was clean. *He laughs under his breath.* I have been wanting to tell somebody all day." },
          ],
        },
      ],
      shadow: [
        {
          line: "I heard them go past below the ridge. Six men, walking as men do when they have been told that it will be easy. I was reaching for my stick. And then I heard you, going down to meet them, and I put the kettle on.",
          replies: [
            { say: "You trusted me with six?", back: "I trusted you with five. I threw a teacup at the sixth. You did not notice? He tripped, very suddenly, by the culvert. It was one of the good cups." },
            { say: "You might have shouted.", back: "I might. But you walked so softly past the dormitory, so as not to wake anybody, and I thought that it would be a pity." },
          ],
        },
      ],
      ruling: [
        {
          line: "I sat at the back of the hall for your ruling. One can hear a verdict land. The winner breathes in. If it was a good one, so does the loser, a little after. I counted to four. Then I heard it.",
          replies: [
            { say: "You can hear that?", back: "It is like a second boot coming off upstairs. The whole house goes to sleep after it. I have waited under a good many judges for the other boot." },
            { say: "Come and advise me.", back: "Certainly not. I should know what they were going to say, and I should nod. It is death to a witness, being nodded at. I shall bring the buns, and rustle." },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: "So {who} beat you at {game}. I had foreseen it. I had also foreseen that you would win. I find that it is safest to have one of each.",
          replies: [
            { say: "Which did you back?", back: "You, with a bag of walnuts. I am now without walnuts. I do not hold it against you, audibly." },
            { say: "You might have warned me.", back: "And spoil that sound you make? It is a sort of ‘hm’, going down at the end. I am very attached to it." },
          ],
        },
        {
          line: "I could hear {who} laughing from the ridge. I said to my pupil, ‘Somebody has lost at {game}, and been a good sport.’ She asked how I knew. You were laughing, too.",
          replies: [
            { say: "It was a silly mistake.", back: "Those are the ones worth having. Nobody has ever told a wise mistake at supper." },
            { say: "It carries that far?", back: "On a still night. I leave the shutter open for it, if you must know." },
          ],
        },
      ],
      won: [
        {
          line: "You won at {game}, I gather. {who} has been up here to ask if it was fated. I said yes, dreadfully, since the dawn of time. It seemed to help.",
          replies: [
            { say: "Was it fated?", back: "Not in the least. It was the third move. But I do not go about saying that to people with their lip out." },
            { say: "You’re a kind old fraud.", back: "I have had it put less gracefully by emperors. Sit down, and tell me about the third move." },
          ],
        },
        {
          line: "Two sets of feet came along the gallery. Yours were pretending not to skip. {who} was dragging a heel. I said, ‘{game}.’ The scullery girl owes me a pear.",
          replies: [
            { say: "I do not skip.", back: "There was a definite lightness upon the left. I would swear to it. I did swear to it. There is a pear at stake." },
            { say: "You bet on footsteps?", back: "It is the only honest form left to me. I cannot be accused of having seen anything." },
          ],
        },
      ],
    },
    views: {
      xinglan: "She was the best pupil I ever had, and I let her walk into a cage because I had read that she would. She forgives in instalments. Last year it was a nod. This year she has eaten the last bun on my plate, looking me in the eye. We are nearly there.",
      lingxiao: "When I told him his future he stood quite still, like a horse that smells smoke. He was the only general who ever thanked me for bad news. He coughs when he cheats. I have not mentioned it, or he might stop, and then I should have nothing to beat him by.",
      duguxue: "Other people asked what I could see. She came at me with a wooden sword and asked what was under it. Nobody had been so rude to me in five hundred years. I went to bed that night and lay there grinning like a fool with his first tooth out.",
      xiewuyou: "He plans for everything except being liked. It takes him in the flank each time. I gave him a cushion for his chair, and he examined the stitching. Then he sat on it. He has it taken with him now, to councils. It has been mistaken for policy.",
      yunxi: "She has a very good silence. Most people’s are only waiting to be over. We sat by her lotuses for an evening, and I doubt that there were ten words. On the way home I noticed that I had not once wondered what was going to happen.",
      qingmo: "She is afraid that one day she will get a thing wrong, and that it will be believed. I have got a great many things wrong, and they were all believed. I tell her that one survives. She writes it down, and asks me for the date.",
      huaqing: "She was a very small princess with a very loud question, and I was the only person at court who laughed. I thought that I should lose my head over it. She sent me a plum. It was a bribe, I found out later. She wanted me to go on doing it.",
      shenyi: "There is a click when she lets go of a rule. It is somewhere about the jaw. I heard one yesterday, on the stairs, and turned round in time to hear a second. She was carrying a pie, young master. She was eating it out of the dish.",
    },
  },
  pastime: {
    kind: "breath",
    title: "The Hour Before",
    place: "The ridge, two cushions",
    start: [
      "Sit, young master. In while it swells, out while it sinks. It is all I know, really. The rest was hats.",
      "This is the hour when I used to wake and dread things. I have got it a cushion. It is quite good company now.",
      "Nothing is going to happen for a little while. I looked. I am looking forward to it enormously.",
    ],
    mid: ["Out. Further. There is always a bit left at the bottom.", "That was an owl. Do not breathe with the owl.", "We are together now. Hear it? One sound, two noses.", "You are thinking. It creaks.", "Let the big one come. There. Like a boat."],
    splendid: [
      "I lost you. *He sounds delighted.* I was listening for your breath and mine, and there was only the one. I have never before had to count us, to be sure.",
      "The birds began, and neither of us jumped. That was a proper one, young master. Do not get up yet. If we stay as we are, it may think that we are part of the hill.",
      "Not a ripple in it. I had a remark ready for the end, a rather good one. It has gone clean out of my head. I shall have to say good morning.",
    ],
    fair: [
      "We drifted apart about the middle, and you came back and found me. That is really the whole of the art. The rest is only sitting.",
      "Quite good. You were chasing the last few. They cannot be caught, but if you put out a saucer they do come.",
      "A little ragged, and very pleasant. I had an emperor up here once. He did it perfectly, and he was planning a war.",
    ],
    poor: [
      "You sounded like a man looking for something in a cupboard. *He wipes his eyes under the cloth.* I would not have missed it. Once more, and leave the cupboard shut.",
      "I am told that hiccups are a sign of a rising soul. I told it to people myself, at a silver piece a time. Here. Drink from the wrong side of the cup.",
    ],
    talks: [
      {
        id: "moqing_p_teapot",
        line: "My teapot has a crack. I heard it start on Sunday, a small tick, like a beetle. It is older than most kingdoms. Everybody tells me to have it mended. I find that I would sooner have the last forty pots of tea out of it, and know which they were.",
        replies: [
          { say: "Then I’ll come to all forty.", back: "*He finds your wrist, and pats it twice, and then does not seem to know where his hand should go.* Thirty-nine, then. You have just had one. I ought to have used the better leaf.", later: "We are at pot thirty, young master, and the crack has stopped. I had made my peace with it, and everything. I have been made a fool of by a teapot." },
          { say: "Have it mended with gold.", back: "It would become a treasure, and they would put it on a shelf, and dust it. I know a little about that. No, let it leak. It is among friends." },
        ],
      },
      {
        id: "moqing_p_pupil",
        line: "Hu Lin drew her first good chart last night. Nineteen years old. She did not know that it was good. I ran my fingers along the ink, and there it was, every star at home. I was so jealous, brother, and then so proud, that I had to go and stand behind a tree.",
        replies: [
          { say: "Did you tell her?", back: "I said, ‘Hm.’ My own master said ‘Hm’ to me, once. I lived on it for a decade. I came back round the tree and told her properly. It seemed a stupid thing to make somebody wait for.", later: "Hu Lin has hung her chart over the kitchen sink. She says that is where people stand about. I had mine under glass for six hundred years." },
          { say: "Which tree?", back: "The ash. *A pause.* The elm. Do not tell anybody that I hesitated." },
        ],
      },
      {
        id: "moqing_p_bath",
        line: "I am saving up. There is a man in the lower city who sells feather beds. Seven hundred years on a reed mat, because it was dignified. Whom was I being dignified at? I was wearing a blindfold. I went and lay down on one, in the shop. I had to be asked to leave.",
        replies: [
          { say: "I’ll buy it for you.", back: "You will not. I am getting it in coppers, from the Go house, half a stone at a time. I want to lie there and think, ‘That is the farrier’s boy, who should have connected on the left.’", later: "The bed has come. I slept until noon. Nobody had told me about noon, young master. I lay there and listened to it all going on without me, and it was glorious." },
          { say: "How long were you there?", back: "I am told, two hours. A lady had put a price on me. I was rather reasonable." },
          { say: "Oracles need reed mats.", back: "So the Court always said. The Court slept on swansdown. I know, because I used to foretell for the woman who plucked the swans." },
        ],
      },
    ],
  },
};
