import type { TableWords } from "./types";

/** Princess Feng Zhi at the game table: a master who plays to win, and sulks magnificently when she does not. “We” until she forgets. */
export const TABLE_FENGZHI: TableWords = {
  id: "fengzhi",
  love: ["shogi", "four"],
  poor: "pitch",
  pick: {
    tiles: `A game with luck in it. We disapprove of luck. We have therefore counted everything. Do sit down.`,
    four: `Linyu and I were banned from this at the governor’s lessons. There were tears, Sovereign. They were the governor’s.`,
    draughts: `A merchant’s game. Everyone starts equal, everything can be traded, and the patient are crowned. We approve.`,
    shogi: `At last. *The jade seal stops tapping.* Captured generals who change sides at once. It is just like home.`,
    crane: `Paper, wind and no tariffs. We shall govern this creature, Sovereign, if it takes Us all day.`,
    pitch: `At court a eunuch caught the arrow and placed it in the vase. For years We believed We were gifted.`,
  },
  greet: {
    first: `You may sit, Sovereign. A few points of order. Nothing is taken back, mercy is not accepted, and should We lose, which is theoretical, nobody is to speak to Us for a quarter of an hour.`,
    day: [
      `You are on time. We had drafted something cutting in case you were late, and now We shall have to save it.`,
      `Sit. Ling has cleared Us an hour, and has entered it in the schedule as harbour dredging.`,
      `There you are. I was about to begin without you, which is difficult, because I kept taking your side.`,
      `Four audiences, two ambassadors and a man with a grievance about ducks. You are the first person today We have wanted to look at.`,
      `We have had the comfortable chair brought for you. It is a little lower than Ours. That is a coincidence.`,
    ],
    night: [
      `The seal is in its box, the guards have been sent to bed, and I have had an excellent idea. Come and sit down.`,
      `There is no We at this hour. There is only me, in rather thin silk, intending to win. Is that understood, {name}?`,
      `You may loosen that collar. It is decreed. I play so much better when we are equally distracted.`,
    ],
    soon: [
      `You have only just left. We had not finished composing Our regret.`,
      `Back so soon. The guilds will say that you have influence over Us. Let them. It rattles them.`,
      `I had this moment sat down to be busy. Thank you. That was a near thing.`,
    ],
    missed: [
      `You have been absent. We entered it in the ledger, under losses. Sit down and begin repaying.`,
      `We were not counting the days. Ling was counting. Ling has a chart. I looked at it more often than was dignified.`,
      `I had your chair dusted every evening, and then I moved it, so that it would look sat in. Do not laugh. Come here.`,
    ],
    afterWin: [
      `We have reviewed Our last game eleven times. You made one error. It is the only reason We are still speaking to you.`,
      `Ah. The victor. We did not sulk, Sovereign. We closed the harbour for an hour for quite unrelated reasons.`,
      `I demand a rematch. I have been demanding it of the mirror, and she keeps giving in.`,
    ],
    afterLoss: [
      `Welcome back to the scene. We have left everything as it was, for educational purposes.`,
      `You lost so instructively last time that We have sent it to the lantern school, with diagrams.`,
      `Have you come to recover your honour? It is in the second drawer. You will have to win it.`,
    ],
  },
  checkIn: {
    ask: [
      `First, a report. How was your day, Sovereign? Leave out the figures. We have figures.`,
      `How are you? I do mean you. The sect I can read about at breakfast.`,
      `You came in more slowly than usual. We notice such things; it is most of Our work. What sort of day was it?`,
    ],
    moods: {
      good: {
        say: "A good day, for once.",
        back: `Then it shall be entered. *She actually writes it down.* Now the particulars. Who smiled, who grovelled, and was there cake? I collect your good ones, you know. I have fewer than I should like.`,
        later: `Your good day is on file, Sovereign. I took it out and read it during a very long audience. Have you brought me another?`,
      },
      tired: {
        say: "Worn through.",
        back: `Then the game is suspended by decree. Shoes off. Lie there, under that blanket; nobody else knows We own one so ugly. Eyes closed. I shall read you the tariff on root vegetables. No one has ever reached the radishes.`,
        later: `You got as far as parsnips last time, Sovereign, which is a record. Did you sleep properly afterwards, or must I begin again at turnips?`,
      },
      rough: {
        say: "Bad. Leave it at that.",
        back: `Then it is left. *She turns her cup upside down, as clerks do when a court is closed.* We are not in session. No one may ask you for anything. I shall sit here and be furious on your behalf.`,
        later: `That bad day of yours. I have kept my cup turned over until you came back. May I set it upright, or does it need a little longer?`,
      },
      missed: {
        say: "I missed you.",
        back: `We... *The jade seal slips and rolls off the table.* I had an answer ready for almost anything else. I missed you too. There. No plural. Kindly pick that up, and do not look at my face while you do.`,
        later: `You told me something last time, unasked, at no charge. I have been over it for conditions. There were none. I checked twice.`,
      },
    },
  },
  quips: {
    yours: [
      `We were about to do that.`,
      `Impertinent. And well seen.`,
      `Who authorised that?`,
      `Hm. We shall be taxing that.`,
      `I did not see it. I always see it. How did you do that?`,
      `You smiled just before you did it. That is noted.`,
    ],
    hers: [
      `It is decreed.`,
      `You may applaud. Quietly.`,
      `We regret nothing, and you may quote Us.`,
      `Did you think that was an accident? How sweet.`,
      `Note the hour, Sovereign. This is where it turned.`,
      `We have been leading you there since you sat down.`,
    ],
    think: [
      `*Her jade seal taps her lips. Once. Twice.*`,
      `Do not help. We can hear you wanting to help.`,
      `We are nine steps ahead. We are checking the tenth.`,
      `You breathe differently when you are planning something.`,
      `Sit still. You are rustling strategically.`,
      `If We offered you a small island, would you look away?`,
    ],
    ahead: [
      `You may surrender. We have a form for it.`,
      `Shall I slow down? No. I shall not.`,
      `This is Our favourite part. Do stay for it.`,
      `You are losing with excellent posture.`,
    ],
    behind: [
      `This is a feint.`,
      `We are not frowning. This is Our face.`,
      `Somebody has moved something. We shall find out who.`,
      `Speak to no one of this. Least of all Linyu.`,
    ],
    night: [
      `I am only leaning forward to see better. What can you see?`,
      `One strap is not a distraction. Two is. Concentrate.`,
      `I have stopped calculating. Do hurry up and notice.`,
      `My hairpin is loose. We await your policy.`,
      `You may stare, {name}. I am charging you by the breath.`,
      `I believe I am losing on purpose. This has never happened before.`,
    ],
  },
  lost: [
    `We do not wish to discuss it. *She turns her chair to face the wall. It is a superb, upright sulk.*`,
    `Nobody is to speak to Us. ...You may speak to Us. What did you see that I did not?`,
    `It is decreed that this did not happen. Ling, strike it from the record. Ling! She is pretending not to hear.`,
    `A quarter of an hour, Sovereign, and then I shall be charming again. Sugared plums have been known to shorten it.`,
  ],
  won: [
    `We win. We should like to say that it was close, but We do not lie to Our allies.`,
    `There. That is what the palace threw out. I hope they think of it at breakfast.`,
    `Do not look so tragic. You lasted longer than any ambassador, and you are much nicer to look at.`,
    `Victory. The loser now answers one question, and truthfully. We do check.`,
  ],
  draw: [
    `Neither. It is a treaty, then. We loathe treaties We did not write.`,
    `Equal. *She considers it for a long moment.* I have never been anybody’s equal before. How irritating. How nice.`,
  ],
  talks: [
    {
      id: "fengzhi_egg",
      line: `A duck crossed a property line this morning and laid an egg. Both neighbours have petitioned Us. Whose is it, Sovereign? Think carefully. We have written a ruling, and We mean to judge you by yours.`,
      replies: [
        {
          say: "The duck’s.",
          back: `The duck’s. *She sets down her cup.* We wrote eleven pages, and the duck never once came up. Either that is wisdom, or you were not listening. We are amending the ruling.`,
          later: `Thanks to you, the duck was heard in the First Court. It sat through the whole session. It was the best behaved party in the room.`,
        },
        {
          say: "Whoever feeds the duck.",
          back: `That is precisely what We ruled. Feeding confers title. *A small, satisfied silence.* By that principle, incidentally, you have eaten at Our table a great many times. We only mention it.`,
        },
        {
          say: "Yours. Tax the egg.",
          back: `We were tempted. *She sounds wistful.* Ling pointed out that an egg tax brought down the old dynasty’s last chancellor. People will forgive a ruler nearly anything, Sovereign, but they are very particular about eggs.`,
        },
      ],
    },
    {
      id: "fengzhi_lingsgift",
      line: `It is Ling’s birthday soon, and she has forbidden Us to mark it. In writing, with a penalty clause. What does one give a woman who audits her own presents?`,
      replies: [
        {
          say: "A day off.",
          back: `We tried that. She came in to supervise it. She sat in the corner with a novel upside down and watched the junior clerks breathe.`,
        },
        {
          say: "A mistake to find.",
          back: `Oh. Oh, that is devilish. One copper, misplaced, somewhere in eight years of accounts, with a ribbon round it. *Her eyes are shining.* She will be so happy. She will not sleep for a week.`,
          later: `Ling found the copper in nine hours, Sovereign, and has had it framed. She asked, very stiffly, whose idea it was. I gave you up at once.`,
        },
        {
          say: "Thank her. Out loud.",
          back: `Aloud? In words? With her in the room? *The seal goes up to her lips and stays there.* I have faced down four guilds and a blockade. ...How would one even begin?`,
          later: `I thanked Ling. I managed a sentence and a half. She said, Highness, the tea is getting cold, and dropped the pot. I believe it went well.`,
        },
      ],
    },
    {
      id: "fengzhi_sandalwood",
      line: `An envoy brought Us sandalwood again. The palace burned it at every audience, and at one breath of it I am a girl with my hands behind my back, about to be corrected. What does trouble smell of to you?`,
      replies: [
        {
          say: "Smoke.",
          back: `*She does not ask. She leans across and pinches out the candle nearest to you with her bare fingers.* There. We prefer the lamp in any case.`,
          later: `You will see there are no candles today. Only lamps. Ling believes it is the new fashion, and I have let her.`,
        },
        {
          say: "Official ink.",
          back: `That is very unkind, Sovereign. I practically bathe in it. *She sniffs her own cuff and frowns.* ...It is rather official. I shall have the recipe changed. Something with plums in it.`,
          later: `New ink. Plums, as promised. Two ministers have tried to lick their warrants. Come, smell this. Is it better?`,
        },
        {
          say: "Your perfume, lately.",
          back: `*The seal stops a finger’s width short of her lips.* That was neatly done. I set down something sad, and you made it blush. The sandalwood goes to my brothers. They deserve each other.`,
        },
      ],
    },
    {
      id: "fengzhi_bucket",
      line: `The children of the Lower Ward play at being Us. One stands on a bucket and says ‘It is decreed’, and all the others must fall over. I watched for some time. Am I like that?`,
      replies: [
        {
          say: "Exactly like that.",
          back: `*She considers having you removed, and visibly decides against it.* The girl on the bucket had my wrist. She did this. ...I am doing it now, am I not? How dreadful. She was really very good.`,
        },
        {
          say: "You need a bigger bucket.",
          back: `What do you suppose the spire is? *She lets that stand, straight-faced, for as long as she can.* Do not repeat it to the guilds. They paid for the last repairs to the bucket.`,
        },
        {
          say: "Did you fall over?",
          back: `I was in my grey cloak. A boy of five pointed at me and said, you too, Auntie. So, yes. In the lane, in a puddle, by my own decree. *She looks thoroughly proud of it.*`,
          later: `I was decreed at again, Sovereign. I fell over much better this time. They have made me Minister of Buckets.`,
        },
      ],
    },
    {
      id: "fengzhi_custard",
      line: `We do not cook. We mention it because We have cooked something, and it is in that dish. Ling has already asked whether she should keep it as evidence.`,
      replies: [
        {
          say: "Give me a spoon.",
          back: `You are chewing. You are still chewing. *She watches with both palms flat on the table.* Do not be polite. ...You have gone back for more. Why would anyone do that? I shall be thinking about it for days.`,
          later: `My second attempt is in the dish, Sovereign. It is softer than the first. You may put away the knife.`,
        },
        {
          say: "What was it meant to be?",
          back: `Egg custard. My mother made it in a teacup over the brazier, on the nights the kitchens forgot us. It took her no time at all. I have used forty eggs and consulted an architect.`,
          later: `I nearly have it. The custard. It wanted a smaller cup and more patience, and I kept sending for bigger bowls. There is a lesson there. I decline it.`,
        },
        {
          say: "You cooked? For me?",
          back: `It was an exercise in provisioning. *The royal tone will not hold.* Yes. For you. I got up early. There was egg on the ceiling, and I was singing. Eat it or do not, but say nothing to the guilds.`,
        },
      ],
    },
    {
      id: "fengzhi_interrupt",
      line: `Nobody interrupts Us. Not in eight years. It is like holding a conversation in a room full of curtains. You do it all the time, Sovereign, and We have been meaning to ask how you...`,
      replies: [
        {
          say: "How I dare?",
          back: `*She closes her mouth. She opens it. She loses the struggle with a smile.* That. Exactly that. The other day in council I stopped halfway through a sentence, out of habit, to leave you room. Nobody came in.`,
          later: `I have ordered the junior clerks to interrupt me once a day. They draw lots, and the loser has to lie down. It is not the same, Sovereign.`,
        },
        {
          say: "Do go on.",
          back: `...how you dare. *She waits, suspicious.* You let me finish. You sat there and did it on purpose. Do you know, that was a great deal more unnerving? Never do it again.`,
        },
        {
          say: "Someone ought to.",
          back: `My mother used to. She would wait until I was at the very height of a speech and put a sweet in my mouth. I have debated ministers, Sovereign. I have never yet found the answer to that one.`,
          later: `You brought sweets. I saw you put them in your sleeve. If you do it in the middle of a sentence, I will not be responsible for mmf.`,
        },
      ],
    },
    {
      id: "fengzhi_useless",
      line: `Tell Us something useless. Everyone who comes to see Us brings something useful, from the moment We open Our eyes, and We are so very tired of it.`,
      replies: [
        {
          say: "Snails have thousands of teeth.",
          back: `How many thousands? Who counted? *She is already reaching for a brush.* Whom do they bite? This is wonderful, Sovereign. It cannot be taxed, sold or used against anyone. Another.`,
          later: `We told a guild-master about the teeth of snails. He spent two days looking for the threat in it, and then he paid his arrears.`,
        },
        {
          say: "My left boot squeaks.",
          back: `It does. I listen for it. *She says it lightly and begins to straighten the cups.* Everyone else’s step sounds like business. Do not, on any account, have that boot mended.`,
          later: `I heard the boot, Sovereign, from some way off. I was signing something at the time. I have no idea what I signed.`,
        },
        {
          say: "Your writing slants when you’re happy.",
          back: `It does not. *The page beside her is leaning like a ship in a gale.* ...How long have you known? How long has Ling known? Every treaty I have signed since I met you must look drunk.`,
        },
      ],
    },
    {
      id: "fengzhi_packedbag",
      line: `I will tell you something foolish. I keep a bag packed. I have done since the day I came to this city. It stands behind the wardrobe, where I can reach it in the dark. Do you think it silly?`,
      replies: [
        {
          say: "What’s in it?",
          back: `A clean shift, a knife, sixty gold in the lining and a pear. The pear was poor planning; it goes off. *She looks into her cup.* Only it never does. There is always a fresh one. Ling says nothing.`,
        },
        {
          say: "No. I have one too.",
          back: `Do you? *She looks at you as one looks over a garden wall and finds a neighbour.* Then we are two sensible people with very bad nerves. What is in yours? No, let me work it out.`,
          later: `I have worked out your bag, Sovereign. Dry socks, a whetstone and something sentimental that you would deny. I shall take your silence as a confession.`,
        },
        {
          say: "Unpack it.",
          back: `Just like that? *Her fingers close round the seal.* I would have to put the things somewhere. In a drawer. As if they lived there. ...Let me think about it. Do not watch me think about it.`,
          later: `I took one thing out of the bag. The shift. It is in a drawer now, with the others. Nothing terrible has happened. I am keeping an eye on it.`,
        },
      ],
    },
    {
      id: "fengzhi_n_terms",
      night: true,
      line: `I have drafted terms for tonight. Article one: the loser removes whatever the winner names. Article two is mostly adjectives. Will you sign?`,
      replies: [
        {
          say: "Where do I sign?",
          back: `Here. *She turns over her wrist and offers you the inside of it.* Put the brush away, {name}. Something warmer. I am sure the best treaties were always sealed like that, and the clerks were too embarrassed to say so.`,
        },
        {
          say: "I want article one amended.",
          back: `Amended! You are in your shirtsleeves, bargaining with a professional. *She leans across, delighted, and her robe comes with her only part of the way.* Go on, then. Make your offer. I respond very well to a bold opening.`,
        },
        {
          say: "Read me the adjectives.",
          back: `Slowly. Thoroughly. Repeatedly. *She reads them in her audience voice, without a flicker, while one bare foot climbs your shin.* There is a fourth, but I blushed, and the ink ran.`,
          later: `Concerning article two. I have thought of several more adjectives, Sovereign. They are written down, and I am wearing them. You may look for them later.`,
        },
      ],
    },
    {
      id: "fengzhi_n_redink",
      night: true,
      line: `Ling has moved my first audience tomorrow to noon. I did not ask her to. She merely looked at you, and looked at me, and reached for the red ink.`,
      replies: [
        {
          say: "Raise her wages.",
          back: `She would protest in triplicate. *She plucks at the tie of your robe until it gives.* I shall thank her by not wasting the morning. Anything else would be discourteous to a good stewardess.`,
        },
        {
          say: "Noon’s too early.",
          back: `I used to be up before the gulls. *Her hair slides over your hand as she leans in.* Ask me again near dawn. I may be open to bribery, and I shall tell you now what kind I take.`,
        },
        {
          say: "Does everyone know?",
          back: `Everyone. The harbour pilots know. The gulls know. *She does not look in the least sorry.* All my life I have let nobody guess what I wanted. Look at me, {name}. I might as well have flown a flag.`,
          later: `The harbour pilots asked Ling to send you their regards. She put it in the minutes. I have gone about all day like a woman flying a flag.`,
        },
      ],
    },
    {
      id: "fengzhi_n_unpin",
      night: true,
      line: `You may take my hair down. No, do it as you did the last time, the slow way, with the talking. I thought about it today through an entire ambassador.`,
      replies: [
        {
          say: "What did he want?",
          back: `I have not the least idea. I said yes to something. *Her head tips back into your hands, and her eyes close.* It may have been a bridge. If it was a war, wake me.`,
          later: `It was a bridge, Sovereign. The thing I agreed to while thinking about your hands. Ling asked what We should name it, and I had to leave the room.`,
        },
        {
          say: "Come here, then.",
          back: `*She comes round the table, sits down on the floor against your knees and lets out a long breath.* My neck aches from being looked at. Lower. Yes, there. If you stop, I shall have you tried.`,
        },
        {
          say: "Say please.",
          back: `Please. *It comes out at once, quite bare, and startles her more than you.* Well. That cost me nothing. I have been holding that word back for years, for leverage. Please, {name}. Please. Oh, I like that.`,
        },
      ],
    },
    {
      id: "fengzhi_n_middle",
      night: true,
      line: `When you sleep, you take the exact middle of the bed. I hold a city and its harbour, {name}, and I lie on a strip the width of a ruler, and I would not move you for the world.`,
      replies: [
        {
          say: "Push me over.",
          back: `I did. You said no, very politely, fast asleep, and put your arm across me. So I lay there, annexed, and listened to you breathe, and was quite insufferably happy.`,
        },
        {
          say: "Sleep on top of me, then.",
          back: `On top. *She thinks it over as she would a change of capital.* It is the higher ground. It is warm. The pillow has a heartbeat. I see no objection, and I should like to inspect the site at once.`,
          later: `I slept badly without my high ground. You should never have let me establish a precedent, Sovereign. I am very attached to precedent.`,
        },
        {
          say: "You steal the blankets.",
          back: `I do not steal. I levy. *She takes hold of your sash and draws it towards her, hand over hand, like a mooring rope.* And I repay with interest. Come to bed, and I shall take you through the accounts.`,
        },
      ],
    },
  ],
  asks: [
    {
      id: "fengzhi_arithmetic",
      title: "Your first great lie",
      text: `I was five, and I disliked my tutor. So one morning I told him that the Emperor had abolished arithmetic. I said it very sadly. He bowed, packed his counting rods and went home, and it was three days before he was sent for. Do you know why it took three days? Because everyone he asked said they had heard nothing of it, and not one of them dared to ask the Emperor. *She taps her seal against her lips, smiling.* I was sent to bed without supper. I did not mind. I had just learned how the whole palace worked, Sovereign, and I have lived on it ever since.`,
    },
    {
      id: "fengzhi_brooms",
      title: "What you miss about the palace",
      text: `The brooms. Every morning before light, three hundred sweepers did the great courts all together, in step, a long hush and then a long hush. My mother and I used to lie and listen to it. She would say, there goes the night, they are putting it out with the rubbish. I tried to have it done here. It was no use. My sweepers talk. They argue about dumplings, and one of them sings. *She looks, for a moment, very young.* I lay there the first morning, quite indignant, listening to them laugh. I have never corrected it. I would not have the other back. I only miss it.`,
    },
    {
      id: "fengzhi_threewrong",
      title: "Linyu, honestly",
      text: `The year of the governor’s lessons, I had a fever and missed two weeks. When I came back, there were all my sums, handed in every morning, in my own handwriting. Linyu had done them under the table after she had finished hers. *Her chin comes up.* And she had got three of them wrong. On purpose, Sovereign, so that nobody would be suspicious. I did not thank her. I did not speak to her for a month. I was beside myself. I have never in my life got three wrong. ...She still had ink on her sleeve. I have thought about that sleeve for years.`,
    },
    {
      id: "fengzhi_schoolroom",
      title: "A dream you’ve never costed",
      text: `You will laugh. I should like to teach. Small ones, numbers, in a room that smells of chalk and wet coats. I would be far too strict. I would have favourites, and I would think I was hiding it. Someone would have to be told every single day to take the abacus out of his mouth. And there would be one at the back, sulking, much too clever, and after a week I should put a really difficult sum on her desk and walk away. *She squares a stack of papers.* I have never worked out what it would cost. I was afraid it might be possible.`,
    },
    {
      id: "fengzhi_lookup",
      title: "What frightens you",
      text: `Something quite small. In my second year here I was checking a column of figures, and a clerk came in, and I did not look up. He stood there. After a while he said it would keep, and went. He had come to tell me that his son was born. *The jade seal lies still in her palm.* My father does not look up. I know exactly what it is to stand on that carpet. And I had done it, Sovereign, as if it were in the blood. So now I look up. Every time, for everyone, for the man who brings the coal. Ling thinks I am growing short-sighted.`,
    },
    {
      id: "fengzhi_clerkdou",
      title: "A secret of the Metropolis",
      text: `The most senior man in Our customs house is Clerk Dou. He has been dead for forty years. When he died, nobody could find the proper form, so they went on paying him, and by the time somebody found the form, they had grown used to the money. It pays for the clerks’ dinner at midwinter. They set him a place. He has a very good record: never late, never rude, never once taken a bribe. *Her voice is perfectly grave.* I discovered it in my first audit. I was furious. I promoted him. He is a deputy inspector now, and takes it, We are told, with great modesty.`,
    },
    {
      id: "fengzhi_gulls",
      title: "Your worst decree",
      text: `I banned gulls. I was twenty, and one of them had taken a bun out of my hand in front of two ambassadors. I had it proclaimed on every quay. Everyone was very careful about not laughing. On the third morning there was an appeal on my desk, on behalf of the gulls, in perfect legal form, forty pages, and every page was signed at the bottom with a small inky footprint. *She presses her lips together, and it does no good at all.* Somebody had caught a gull, Sovereign, and inked it. Forty times. I repealed the thing at once. That was the day I knew I would stay.`,
    },
    {
      id: "fengzhi_lordpu",
      title: "What you do when you’re alone",
      text: `I do the voices. Before any great negotiation I play it through beforehand, both sides, aloud, walking up and down. I have an opponent for it. He is called Lord Pu. He is sixty, he has a bad hip and a disappointing son-in-law, and he is much better at it than I am. He sees through everything. Sometimes I have to stop and apologise to him. *She examines her nails.* I supposed nobody knew. Then one evening Ling brought up the tea, and there were two cups on the tray, and beside the second she had put a cushion. For his lordship’s hip, she said.`,
    },
    {
      id: "fengzhi_sulking",
      title: "Who taught you to sulk",
      text: `My mother, and thank you for noticing the quality. A third daughter may not shout, or weep, or throw things. So she taught me to sulk. We had lessons. The back quite straight; the chin up by three fingers; one breath through the nose, no louder than a page turning; and never, never look round to see whether it is working. She once sulked at the Empress Dowager for eleven days, and we were given a room with a window. *She lifts her chin the three fingers, to show you.* So when I turn my chair to the wall, Sovereign, know that you are in the presence of a master.`,
    },
    {
      id: "fengzhi_n_salt",
      title: "What undoes you",
      night: true,
      text: `Your hand, flat on the small of my back. That is all it takes. You did it once in full audience, quite absently, passing behind my chair, while I was reading out the salt quotas. My voice went up, {name}. It went up like a flute. The Salt Guild thought I was enraged and withdrew their complaint on the spot. *She takes your hand now and sets it exactly where she means, and her eyes half close.* It has been state policy ever since that you may not do that in public. This is not in public. A little lower. Yes. You see? I cannot even finish my...`,
    },
    {
      id: "fengzhi_n_inch",
      title: "The first time you lay awake",
      night: true,
      text: `We were quarrelling over a map. I forget what about; I was right. And while you were telling me why I was not, you reached out and moved the lamp. Only an inch, because it stood too near the paper and would have scorched it. You did not even look. You went on arguing. *She draws one finger slowly down the inside of your wrist.* Powerful men are always telling me what they have conquered. I lay staring at the canopy, thinking about that inch. What else do those hands notice? I had to get up and open a window, {name}. I had to open two.`,
    },
    {
      id: "fengzhi_n_neverdecree",
      title: "What you’d never decree",
      night: true,
      text: `To be told what to do. *She says it to the lamp, not to you.* From dawn until dark every mouth in the city waits for me to decide. And sometimes I think about a locked door, and someone who takes the brush out of my hand, and says, sit, and I sit. Someone who says, no, slowly, and does not ask me for a ruling. I would argue, naturally. For the first few breaths I would be quite impossible. *The colour has reached her collarbones.* Kindly ignore that part. You may begin whenever you like, {name}. I shall not tell you when. That is rather the point.`,
    },
  ],
  hers: [
    {
      id: "fengzhi_h_price",
      line: `We have won, so you will answer. What is your price, Sovereign? Everyone has one. We are not buying. We are merely curious.`,
      replies: [
        {
          say: "Good dumplings.",
          back: `*Her brush is already moving.* Pork or chive? Never mind, both. Do you know what it costs me to bribe a harbour master? And the most dangerous man in nine provinces can be had for a basket.`,
          later: `There is a basket at your elbow, Sovereign. Pork and chive. We make no demands at this time. We merely wish you to know that We can.`,
        },
        {
          say: "You couldn’t afford it.",
          back: `Could We not? *Something predatory and delighted sits up behind her eyes.* No one has said that to me since I was nineteen. You have made an extremely tactical error. Now I shall have to save up.`,
        },
        {
          say: "For you? No charge.",
          back: `No charge? *She turns it over for the trap, and finds only the kindness.* That is a ruinous way to do business, Sovereign. Somebody should be looking after you. I shall look into it. Personally.`,
        },
      ],
    },
    {
      id: "fengzhi_h_takeusfor",
      line: `If you had met Us in the street, with no crown and no name, what would you have taken Us for? Be honest. We shall fine you for flattery.`,
      replies: [
        {
          say: "A schoolmistress.",
          back: `A... why would you say that? *The jade seal has stopped in mid-air.* Has Ling been talking? No, Ling does not know. Would the children have minded me, do you think? Never mind. Do not answer. Would they?`,
          later: `I have been thinking about your schoolmistress. She would need a long pointer, I believe. And a bell. I have always wanted to be allowed to ring a bell.`,
        },
        {
          say: "A very good thief.",
          back: `An excellent one. You would have reached for your purse, found it gone, and thought, how nicely she smiled. *She holds out her hand and opens it. It is your sash pin.* We were bored during your third blunder.`,
        },
        {
          say: "Trouble. I’d have followed you.",
          back: `Into which street? *She has leaned forward without noticing it.* Properly, now. I had a basket, say. I turned left at the fish market. How far would you have gone? ...That far. Well. I should have walked more slowly.`,
        },
      ],
    },
    {
      id: "fengzhi_h_opinion",
      line: `Whose good opinion do you want and have not got? We all have one. Ours is a retired gatekeeper who once called Us bossy.`,
      replies: [
        {
          say: "Stewardess Ling’s.",
          back: `Oh, Sovereign. So does everyone. *She pats your sleeve with real sympathy.* I will tell you a state secret. Last month she wrote ‘acceptable’ beside your name. She has been here eight years, and I am still on ‘satisfactory’.`,
          later: `Ling has revised her entry on you. I am not permitted to say in which direction. I am permitted to say that I am jealous.`,
        },
        {
          say: "Yours.",
          back: `Mine? But you have... *She catches herself, and sits very upright.* It is under review. Our council is sitting. Our council is, frankly, in no fit state to sit. Ask Us something else at once.`,
        },
        {
          say: "What did you do to him?",
          back: `I corrected his gate. He had kept it for forty years, and I was twenty, and right about the hinges, and said so before his men. *She turns her cup round.* I send him tobacco. He sends it back.`,
        },
      ],
    },
    {
      id: "fengzhi_h_badly",
      line: `What do you do badly? We have made enquiries and come up with nothing at all, which is extremely suspicious.`,
      replies: [
        {
          say: "Dance.",
          back: `Badly how? Badly like a bear, or badly like an official? *She is on her feet.* Stand up. No, there is no music. I shall count. Tread on me at least once, or I shall know you were lying.`,
          later: `My foot has quite recovered, Sovereign, thank you for asking. We have booked the floor again. We have also bought stouter shoes.`,
        },
        {
          say: "Rest.",
          back: `*She does not make a joke of it.* No. I had that in my notes, but it seemed unfair to use. I am no better. We should form a society, and meet very late, and disapprove of one another.`,
        },
        {
          say: "Admit things like this.",
          back: `Ah. That is a full confession disguised as a refusal, and a rather elegant one. *She inclines her head.* We shall mark it as answered. I do it myself. It is why I recognised the stitching.`,
        },
      ],
    },
    {
      id: "fengzhi_h_obeyed",
      line: `Would you sooner be obeyed or understood? You may not say both. We tried that as a child, and were sent to Our room.`,
      replies: [
        {
          say: "Understood.",
          back: `It takes so much longer. *She refills your cup herself, which she never does.* And one cannot decree it. One simply has to sit there and be seen, and hope that the other person is kind. Horrible. Have a plum.`,
        },
        {
          say: "Obeyed. It’s quicker.",
          back: `That is what I always said. *She turns the seal over and over.* The roads are mended, the courts sit on time. And then you make a joke, and forty people laugh, and not one of them heard it.`,
          later: `I made a joke in council, Sovereign. Forty people laughed. So I asked one of them to explain it to me. He has resigned. I thought of you.`,
        },
        {
          say: "By you? Neither.",
          back: `Neither. *She is delighted, and tries to look severe.* No, I shall certainly never obey you, and I cannot make you out at all. What do you want of Us, then? ...Company. Oh. Well, that We can do.`,
        },
      ],
    },
    {
      id: "fengzhi_h_worthless",
      line: `Tell Us one thing you have kept that is worth nothing whatever. We will show you Ours if you go first. It is a cherry stone.`,
      replies: [
        {
          say: "A button. I forget whose.",
          back: `You do not forget. *But she lets it lie.* Here is mine. My first summer here, when I could not pay, a captain gave me cherries and looked the other way. I would not take a province for it.`,
        },
        {
          say: "Your first letter to me.",
          back: `That was a tariff notice. *She stares at you.* A tariff notice, with a clerk’s error in the second line. You kept it? Folded or flat? ...Do not tell me where. I shall only want to come and look.`,
          later: `I have written you another tariff notice, since you are keeping them. It has an error in the second line. I put it there myself.`,
        },
        {
          say: "A very bad drawing.",
          back: `By whom? Of what? *She has pulled her chair round to your side.* A horse? Are you certain it was a horse? Whoever drew it must have loved you a good deal, to have gone on after the legs.`,
        },
      ],
    },
  ],
  wishes: [
    {
      id: "fengzhi_w_kite",
      title: "A paper kite",
      text: `Do you know that I was never allowed a kite? My brothers had them. But anything flown above the wall by a daughter of the palace counts as signalling, and there is a penalty for signalling. *She studies her nails.* A man on the quay has a green carp, with quite the stupidest face I ever saw. If the Princess bought it, by nightfall there would be a fashion and a shortage. So. It is of no importance.`,
      gift: "Buy the stupid carp",
      granted: `*You find her on the roof in her stockinged feet, holding the green carp at arm’s length, studying the string as if it were a clause.* “We have read about this,” *she says.* “One runs.” *She runs. The carp bounces along behind her on its face. She tries it again, with a correction; then with a different correction; then she forgets that anyone is watching and simply pelts across the tiles, hair coming down, shouting at it.* *The wind takes it out of her hands so hard that she shrieks.* *Up it goes, over the wall, over the masts, stupid and enormous and free.* “Look at it!” *cries Princess Feng Zhi.* “Look! I’m signalling!” *Along the whole quay, people take off their hats and wave.*`,
    },
    {
      id: "fengzhi_w_slates",
      title: "A classroom",
      text: `The lantern school in the Lower Ward has a spare room. It has no desks, the window is broken, and they have nobody for numbers. The Treasury could see to it, with a plaque and a ribbon to cut. *She shuts her ledger.* I do not want the ribbon. If a private gentleman were to buy the slates, there would be no plaque. They would only need someone to come in on odd afternoons. In a grey cloak, say.`,
      gift: "Buy forty slates",
      granted: `*Forty slates, a stove, new glass in the window, and one small brass bell that was not on the list.* *She stands outside the door in her grey cloak with chalk already on her nose, and does not go in.* “I have faced a blockade,” *she says faintly.* “What if they do not like me?” *You ring the bell for her.* *Through the new window you watch her write a sum on the wall, turn round, and tell a boy to take that out of his mouth.* *At the back a girl sits scowling. The Grey Aunt puts a slate on her desk without a word and walks on.* *A silence. Then, furiously, a squeak of chalk.* *Feng Zhi looks up through the glass, straight at you, shining.*`,
    },
    {
      id: "fengzhi_w_hen",
      title: "The hen teapot",
      text: `There is a pawnshop on Madder Alley with a teapot in the window. It is a hen. The tea comes out of the beak. It is the ugliest object We have ever seen, and We were raised in a palace. *A pause.* It has been there three years. I go the long way round every month to see whether somebody has bought her. It. I own nine imperial teapots, Sovereign. I do not know what is the matter with me.`,
      gift: "Buy the hen",
      granted: `*She unwraps the last of the straw, and there it sits on the table of state, between a treaty and a jade inkstone: brown, fat, chipped on the wing, and outraged.* *Feng Zhi says nothing. She puts out one finger and strokes its head.* “Hello,” *she says, very low.* “You waited.” *Then she sees you listening, and becomes extremely royal.* *At the next audience the Salt Guild’s envoy, sweating, is offered tea. The Princess lifts the hen in both hands and pours; it gurgles, and dribbles on his cuff.* “Is something amusing, my lord?” *she asks.* *He assures her that nothing is.* *When he has gone, she puts her head down on the treaty and laughs until Ling has to come and move the ink.*`,
    },
  ],
  dress: [
    `You may choose Our robes. It is an office of state, Sovereign. The last holder was dismissed over a sash.`,
    `Very well. I shall wear what you pick, and behave throughout as though it had been my idea.`,
    `Not the brocade. That takes three maids and a prayer. Choose something simple, that one person could manage.`,
  ],
  peek: {
    offer: [
      `A debt is a debt. *She has risen, and one hand is already on the dressing-room door.* I shall change. You will say into what, {name}, and you will never repeat it, not even to me.`,
      `We reward competence. There are things in my wardrobe that are in no inventory, and if Linyu ever heard of them she would open the bidding. Choose.`,
      `I have ranked them. I shall not tell you the order. I shall only wear whichever you ask for, and draw conclusions.`,
      `Consider it as you would a treaty, {name}. Slowly, and with an eye to what may be left out. Then tell me what I am to put on.`,
    ],
    after: [
      `Observe the line of the shoulder. ...You have stopped listening. Good. That is what it is for.`,
      `You may approach, Sovereign. This is the only throne in the empire that is presently cold.`,
      `I dismissed four maids so that nobody should help me with it. It took some time. I thought about harbour dues at first. Then I thought about you.`,
      `You have not blinked. I shall have that entered in the record. *A pause.* No. I believe that I shall keep that one to myself.`,
    ],
    hints: [`Nothing with a train`, `What the maids never see`, `The one I would deny owning`, `Whatever is under the robes of state`, `Something not in the inventory`, `As I am when the doors are shut`],
  },
};
