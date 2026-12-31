import type { TableWords } from "./types";

// Queen Leng Shuang across a table: she never cheats, never concedes and never chats when she is in trouble; every result
// goes into a small blue ledger, a rematch is a decree, and a children's game in a row of four undoes her completely.
export const TABLE_LENGSHUANG: TableWords = {
  id: "lengshuang",
  love: ["shogi", "pitch"],
  poor: "four",
  pick: {
    tiles: `Pairs, hidden under other pairs. It is the seating plan of Our winter banquet. Begin.`,
    four: `The nursery game. We have never lost at it. *A pause.* We have never won at it, either.`,
    draughts: `If you can take, you must take. A law with no exceptions. We approve of this game.`,
    shogi: `Good. Captain Ruan taught Us this one in the guardroom, on an upturned bucket. We still miss the bucket.`,
    crane: `Paper birds. We are to keep one aloft by tapping. Very well. No one is to describe Our face.`,
    pitch: `An arrow, a vase, and silence. Our hand does not shake. Stand further back, Sovereign.`,
  },
  greet: {
    first: `Sit. We are told that people do this for pleasure. *She sets a small blue ledger beside her.* We shall record the results. We do not cheat, We do not concede, and We would like it known that We are not nervous.`,
    day: [
      `You are on time. We were early. It means nothing. Sit.`,
      `We have cleared an hour. The tariff minister was in it. No one will miss him.`,
      `The chair is warm, Sovereign. We had someone sit in it. He is recovering.`,
      `Ying Xue has wagered on you again. We are considering the outer passes.`,
      `Good. We have thought of nothing else since the morning audience. The game, naturally.`,
    ],
    night: [
      `The guard is dismissed. The gauntlets are off. I am only a woman with a very good memory for rules. Sit.`,
      `You are late. I had begun to play your side for you. You were losing, and you were very handsome about it.`,
      `No ledger tonight. *She pushes it off the table with one finger.* Whatever happens here goes unrecorded.`,
    ],
    soon: [
      `Again. So soon. *She has not put the ledger away.* We had not expected you. We had hoped. That is different.`,
      `You have come back for your glove. You are wearing both gloves. We see. Sit.`,
      `Twice in one day. The court will talk. Let it. It has had nothing good since the goose.`,
    ],
    missed: [
      `We did not count the days. Captain Ruan counted them, aloud, at Our door, unasked. There were too many. Sit closer.`,
      `Your chair was here. We had it dusted. We do not know why We are telling you this.`,
      `You were gone. The game was poor. Ying Xue talks, and lets Us win. Neither is what I wanted.`,
    ],
    afterWin: [
      `We have studied your last victory. Four times. At night. There will not be a second of that kind.`,
      `You are in the ledger in red ink. We found the page very difficult to turn.`,
      `The winner returns. You are smiling, Sovereign. Do that less. Or nearer. We have not decided.`,
    ],
    afterLoss: [
      `You lost, and you came back. In Frostveil that is the whole examination. Sit.`,
      `We were merciless last time. We have been told this is not how one keeps a guest. Have a chestnut.`,
      `Our last game is entered in blue. I looked at it twice today. It improved a tedious council.`,
    ],
  },
  checkIn: {
    ask: [
      `Before We begin. Your health. Your day. In that order, and without diplomacy.`,
      `You are sitting differently, Sovereign. Report.`,
      `How are you? *She hears herself, and lifts her chin.* It is a question people ask. We are asking it.`,
    ],
    moods: {
      good: {
        say: `Well. It was a good day.`,
        back: `Good. We are… *She looks for the word, and is surprised by it.* Pleased. It is like hearing that the passes are clear. Tell me the best of it. Slowly. I should like to have it as well.`,
        later: `You told me about a good day. I wrote it in the ledger, under neither colour. I had to buy green ink.`,
      },
      tired: {
        say: `Worn through, if I’m honest.`,
        back: `Then you will not be clever tonight. That is an order. *She pushes her fur across the table, chestnuts wrapped in one corner.* Eat. Lean. I can lose track of time as well as anyone, if I practise.`,
        later: `You were worn thin when you sat here last. I have had the bell outside this room stopped. For repairs. It is not broken.`,
      },
      rough: {
        say: `Bad. I’d rather not say more.`,
        back: `Then do not. I know that kind. People come at it with questions, like crows. *Her hand settles by yours, not quite touching.* I am very good at saying nothing. Take as much of it as you need.`,
        later: `Last time you had a bad day and did not name it. I still do not ask. I only want you to know I remember.`,
      },
      missed: {
        say: `I missed that frown.`,
        back: `This is not a frown. It is Our face. *It does something quite unqueenly.* I see. That was a trap. I missed… The chair looked wrong. That is what I missed. The chair, with you in it.`,
        later: `You said you had missed my frown. I looked for it in the glass. I could not get it to stay on.`,
      },
    },
  },
  quips: {
    yours: [
      `Hm. *Nothing further.*`,
      `That was adequate. Do not do it again.`,
      `We saw it. We saw it slightly late.`,
      `You have practised. With whom?`,
      `I had plans for that corner, Sovereign.`,
      `Ying Xue would cheer. She is not permitted to.`,
    ],
    hers: [
      `It is so decreed.`,
      `You may sigh. It is allowed.`,
      `That was the polite version.`,
      `We have waited four turns to do that. Four.`,
      `Do not look at Us like that. Look at your mistake.`,
      `Colder than you expected? People say so.`,
    ],
    think: [
      `Silence is not hesitation. It is only silence.`,
      `You hum. I do not mind it.`,
      `We are not staring. We are waiting in your direction.`,
      `A chestnut? They are too hot. That is correct.`,
      `Take your time. We cancelled a province.`,
      `Your hands are warm. One can see it from here.`,
    ],
    ahead: [
      `We do not gloat. We are merely sitting up very straight.`,
      `Mercy is available on request. In writing.`,
      `This is going well. I may take off a glove.`,
      `You are losing beautifully, Sovereign. Continue.`,
    ],
    behind: [
      `No. We decline this.`,
      `We are not in difficulty. We are being quiet.`,
      `A queen does not concede. Bring more candles.`,
      `If the room is colder, that is a coincidence.`,
    ],
    night: [
      `You are looking at my throat. It is not in play.`,
      `The fire is hot. I shall undo one clasp. For the fire.`,
      `I forgot the rule. I never forget rules. Stop smiling.`,
      `Say something improper. I find it helps my game.`,
      `My feet are cold. Yours are there. It follows.`,
      `Hurry, or do not. I am no longer counting.`,
    ],
  },
  lost: [
    `We have lost. *She writes it down, blots it, and looks at it for some time.* You will come back tomorrow. That is a decree.`,
    `So. You are better than We were, for one evening. Ask what you came to ask. We shall answer it honestly. That is the forfeit.`,
    `Hm. I would like the record to show that I was looking at your mouth.`,
    `Red ink. That is the third bottle this year. You are becoming expensive, Sovereign.`,
  ],
  won: [
    `We have won. *The corner of her mouth moves, and is brought back under command.* You may have a chestnut. For valour.`,
    `Blue ink. We shall use the good brush.`,
    `You fought to the end and made no excuses. Frostveil has ennobled men for less. Again?`,
    `That is all. No. It is not all. That was the best hour I have had in weeks.`,
  ],
  draw: [
    `Level. We have no ink for that. *She considers it.* I rather like having no ink for that.`,
    `Neither. The highland clans would settle it by wrestling in the snow. We mention it only as history.`,
  ],
  talks: [
    {
      id: "lengshuang_joke",
      line: `We have prepared a joke. Ying Xue says We must not announce it first. We are announcing it. A yak walks into Our council chamber. *A long pause.* No one notices.`,
      replies: [
        {
          say: `Laugh. Properly.`,
          back: `*She stares at you as if you had handed her a crown.* You laughed. It was not politeness; your eyes went. I have told it to nine ministers, and they all took notes. I shall write another.`,
          later: `We have a second joke. It concerns two glaciers. It is rather long, and nothing happens until the end.`,
        },
        {
          say: `Which minister is the yak?`,
          back: `That is exactly it. That is why it is funny. *She is sitting forward.* Tariffs. He has the beard, and he stands in doorways. You are the first person to ask a sensible question about it.`,
        },
        {
          say: `Leave out the pause.`,
          back: `The pause is the best part. The pause is Frostveil. *She reconsiders, gravely.* We shall try it with a shorter pause. If it fails, the fault will be entered under your name.`,
        },
      ],
    },
    {
      id: "lengshuang_hens",
      line: `Our agricultural minister wished Us to inspect his hens today. We declined. We gave no reason. You may have it, since you will not repeat it. We do not care for how they look at one.`,
      replies: [
        {
          say: `Were you pecked, as a child?`,
          back: `Once. We were seven. It drew blood. The hen was called Blossom, which was a lie. *She adjusts one gauntlet.* I have faced star-beasts with a quieter pulse. That is all. It is not funny.`,
        },
        {
          say: `I’ll stand between you.`,
          back: `You would face the hens. *She examines you for mockery, and finds very little.* There are forty of them. They move as one. Very well. If the visit cannot be avoided, you will walk on the hen side.`,
          later: `The hens are inspected. I went alone. I thought of you on the hen side, and walked quite quickly.`,
        },
      ],
    },
    {
      id: "lengshuang_ballad",
      line: `There is a new ballad about Us in the lower city. Sixty-one verses. In the fortieth We freeze a waterfall out of heartbreak. We froze it because it was loud.`,
      replies: [
        {
          say: `Whose heartbreak, according to them?`,
          back: `A stable boy’s. He has ‘eyes like wet slate’ and dies in verse twelve. *She looks at your eyes, briefly.* We have made enquiries. There was never any stable boy. The horses would have mentioned it.`,
        },
        {
          say: `Sing me a verse.`,
          back: `We do not sing. *She looks at the door, then recites, low and level as a tax roll.* ‘Oh cold her hand, and cold her bed.’ It goes on in that way. It is quite inaccurate, lately.`,
          later: `They have added a verse to the ballad. You are in it. You have been given a better cloak than you own.`,
        },
        {
          say: `Commission a truer one.`,
          back: `‘The Queen Reads Forty Petitions, and Has Soup.’ I would like that song. *She is not joking. Then she is, a little.* It could have a chorus about the soup.`,
        },
      ],
    },
    {
      id: "lengshuang_boots",
      line: `Old Dou has knitted Us socks. They are orange. She waited to see them on Us, so We are wearing them. Under the court boots. I have ruled all day in orange socks, and no one knew.`,
      replies: [
        {
          say: `May I see them?`,
          back: `*She checks the door, and draws the hem up one inch.* There. You have seen a state secret. They have small ducks on them. She says they are swans. I did not argue.`,
          later: `There is a second pair. In your size. Old Dou says you have been looking cold about the ankles. Ducks again.`,
        },
        {
          say: `Did you rule any differently?`,
          back: `I pardoned a man for shouting. *She turns that over, frowning.* I thought it was wisdom. It may have been the socks. One’s feet are warm and suddenly everyone seems to have had a difficult childhood.`,
        },
      ],
    },
    {
      id: "lengshuang_silent",
      line: `A clerk dropped a tray of ink in council today, all down the steps. No one breathed. They looked at Us. I had been about to say ‘are you hurt’. I saw their faces, and I could not find how to say it.`,
      replies: [
        {
          say: `Say it to him tomorrow.`,
          back: `Tomorrow. That is allowed? One may simply be late with it? *She takes it in as she would news of a road she had thought closed.* His name is Tao. I shall say: Tao, were you hurt. I shall practise.`,
          later: `I asked Tao if he had been hurt. He cried. Then I did not know what to do, so I gave him the afternoon. It went well, I think.`,
        },
        {
          say: `What did you say instead?`,
          back: `‘Continue.’ *She looks down at her hands.* It is a good word. It has got me through ten years. I am beginning to think that it is not the word I would like to be remembered by.`,
        },
        {
          say: `I’d have dropped a second tray.`,
          back: `You would. You would have said ‘ah, clumsy’, and stood there ruining your boots so that he was not alone in it. *Quietly.* I find that extremely irritating. I wish I had thought of it.`,
        },
      ],
    },
    {
      id: "lengshuang_porridge",
      line: `You breakfast with your people. Ying Xue reported it. You carry your own bowl, and you sit wherever there is a space. How does one do that? How does one know which space?`,
      replies: [
        {
          say: `Look for whoever is alone.`,
          back: `Whoever is alone. *She is silent for the length of a snowfall.* In my hall that would be me. I see. So someone would only have to… Yes. I see how it is done.`,
          later: `I took my bowl down to the guardroom. There was a space beside Ruan. He went on chewing. It was the finest breakfast of my reign.`,
        },
        {
          say: `Sit down. They’ll shuffle up.`,
          back: `They will not shuffle. They will leap to their feet and someone will be scalded. *A pause.* But perhaps on the fourth day they would only half rise. By the tenth, they might pass the salt. I am patient.`,
        },
      ],
    },
    {
      id: "lengshuang_statue",
      line: `You are trying to make Us laugh. We know the signs. You will not succeed. My mother could not manage it, and she had a hat with a stuffed grouse on it.`,
      replies: [
        {
          say: `Tell me about the hat.`,
          back: `She wore it only for me. She would discuss grain, gravely, and the grouse nodded. The game was who smiled first. *Her voice has gone soft as thaw.* She always lost. I thought I was very good at it.`,
          later: `I have found the hat. In a chest, under winter curtains. The moths have had the grouse. It still nods.`,
        },
        {
          say: `Stare back, and cross your eyes.`,
          back: `*She holds for eight breaths. At the ninth she makes a sound like a teapot.* That was a cough. The air is dusty. Do not write that in the ledger. It is my ledger.`,
        },
      ],
    },
    {
      id: "lengshuang_rules",
      line: `Ying Xue says I am no fun to play, because I read out the rule when someone breaks it. I had thought that was the fun.`,
      replies: [
        {
          say: `It is. Read me one now.`,
          back: `*She does not need the book.* ‘A move once made is made, and may not be wept over.’ That is the seventh. I added it when I was ten. No one has ever noticed.`,
          later: `I have added an eighth rule, since we last played. ‘He who arrives with cold hands may warm them.’ It is in ink. It is binding.`,
        },
        {
          say: `She only wants to get away with it.`,
          back: `Naturally. She hides things up her sleeve and then looks out of the window and whistles. I let her do it once in three. She is so pleased with herself. Do not tell her that I can count.`,
        },
        {
          say: `Break one. Just once. See.`,
          back: `Break… *She looks at the game for a long moment, then moves something one place to the left while holding your eyes.* I feel unwell. I feel wonderful. Put it back. No. Leave it.`,
        },
      ],
    },
    {
      id: "lengshuang_edge",
      night: true,
      line: `Ruan asked why I look rested. I said the mattress had been turned. It has not been turned. I used to sleep on the outermost edge, straight, like a sword on a rack. I woke this morning in the middle.`,
      replies: [
        {
          say: `On top of me, in fact.`,
          back: `I am aware of where I was. *A slow, deep flush.* You made a noise when I moved, and put your arm back over me, asleep. I lay there an hour, and was late to council. I regret nothing.`,
          later: `I have had the bed measured. If we both sleep in the middle, there is a great deal of it we are paying for and not using.`,
        },
        {
          say: `The middle suits you.`,
          back: `It is warmer there. One is touched on both sides, by a blanket and by you. *She lowers her eyes.* I was thirty-two before I learned that a bed has a middle. Move, before I say something worse.`,
        },
      ],
    },
    {
      id: "lengshuang_clasp",
      night: true,
      line: `This robe has nine clasps. I counted them while you were thinking. If you lose, I shall undo none, as a punishment. If you win, I have not decided who will be punished.`,
      replies: [
        {
          say: `Then I’d better win.`,
          back: `You had better. *She undoes the first one, looking directly at you, as though signing something.* That was not a reward. That was to weaken your resolve. It is an old northern tactic. Is it working?`,
        },
        {
          say: `I’ll lose, and beg.`,
          back: `You do not know how to beg. *She leans in, close enough that you feel her breath.* I do not either. We might be very bad at it together. I am willing to be taught.`,
          later: `Ten clasps, tonight. I had one added by the seamstress. She asked what for. I said, for morale.`,
        },
        {
          say: `Nine? I count eight.`,
          back: `Eight. *She looks down. One is already undone.* I did not… Your hand has been on the table the entire time. How long ago did you do that? I am appalled. Show me how.`,
        },
      ],
    },
    {
      id: "lengshuang_words",
      night: true,
      line: `In the dark you say things to me, against my hair. In the morning I hear them again, in the middle of a report on salt. I went scarlet today in front of the whole Ministry of Roads.`,
      replies: [
        {
          say: `Which one did you hear?`,
          back: `The one about… *She looks at the fire, the ceiling, the fire.* I shall not repeat it. I shall say only that a man was speaking about gravel, and that I will never again hear the word ‘thorough’ with composure.`,
          later: `The Ministry of Roads has asked if I am unwell. I have forbidden the word ‘thorough’ in all reports. They are very confused.`,
        },
        {
          say: `I’ll whisper duller things.`,
          back: `You will not. *Quick as a drawn blade.* I mean that the arrangement is satisfactory. I mean that I would take worse, if you had any. Come round to this side. Whisper something about gravel.`,
        },
      ],
    },
    {
      id: "lengshuang_hair",
      night: true,
      line: `Take the pins out for me. There are eleven. I could do it by feel; I always have. But I have been looking forward to it since the noon bell, and I believe one is allowed to say so.`,
      replies: [
        {
          say: `Take them out, one by one.`,
          back: `*At the fourth she stops answering you; at the seventh her eyes close.* My maids think me strict, because I let no one near it. I was only waiting. Do not hurry the last one. I like the last one.`,
          later: `Eleven pins again. I put in two more than the style requires. The style may complain to me in person.`,
        },
        {
          say: `Say it again. ‘Looking forward.’`,
          back: `I have been looking forward to it. To you. *She tests each word as one tests ice, and it holds.* All day. Through grain, and roads, and salt. There. It did not crack. I had thought that it might.`,
        },
      ],
    },
  ],
  asks: [
    {
      id: "lengshuang_ask_whistle",
      title: `Something you practise in secret`,
      text: `Whistling. *She says it as one confesses a border violation.* Ying Xue does it with two fingers, and a hawk comes down out of the sky. I have tried for four years, on the tower, at night. I produce air. Once I produced a sort of wet note, and the sentry below reported a draught in the north stair. They searched for the gap for nine days. I signed the order for the plaster. That is all. If you say you can whistle, Sovereign, I do not wish to know it.`,
    },
    {
      id: "lengshuang_ask_ghost",
      title: `A Frostveil ghost story`,
      text: `The Polite Avalanche. It is quite true; it is in the archive. Two hundred years ago the hamlet of Upper Sill heard a knock at every door, at midnight, all down the street. They came out in their nightclothes to see who it was. There was no one. While they stood there arguing about it, the mountain came down behind them and took every house. Not one soul was lost. *She looks at you, perfectly grave.* In Upper Sill they still leave a bowl of soup out for it. The soup is always frozen by morning, which they say is manners.`,
    },
    {
      id: "lengshuang_ask_wedding",
      title: `The best wedding on the lake`,
      text: `The year I was ten. The bridegroom was a quarryman the size of a door. He walked out onto the ice, took off his glove, saw his bride, and fainted, flat on his back. The ice held. She sat down on his chest, quite calmly, and said the vow for both of them, and then hit him with her bouquet until he said ‘yes’. My mother laughed so much that she had to be held up. I remember thinking: so that is what it looks like. I have wondered since how one would go about being that certain. She keeps a tavern now. He still faints.`,
    },
    {
      id: "lengshuang_ask_forget",
      title: `What frightens you most lately`,
      text: `*She does not hide in the ‘We’.* I am forgetting her voice. My mother’s. I have her words. I have the way she held a cup. But I went to hear her say my name, some weeks ago, and it was my own voice that said it. I sat on the tower stair until I was cold, which takes some doing. Old Dou knew her. I have not dared to ask what it was like. What if Old Dou has forgotten also? Then it would be only the two of us, not hearing it. That is what I am afraid of.`,
    },
    {
      id: "lengshuang_ask_uncrown",
      title: `One day without a crown`,
      text: `I have it planned. By the hour. I would wake late. I would go down to the fish market in a coat with a torn pocket, and somebody would push in front of me, and I would say ‘excuse me’, and they would not even look round. *She sounds almost dreamy.* Then I would eat something fried, standing up. In the afternoon I would be bored. I have never once been bored on purpose. I would sit upon a wall and swing my feet. You could come. You would have to be nobody as well. I think you would be good at it.`,
    },
    {
      id: "lengshuang_ask_minister",
      title: `Your most foolish decree`,
      text: `The Third Winter Decree concerning Shovels. I was twenty-four. I had not slept. I meant to order that every household clear the snow from its own door. What I signed ordered every household to clear the snow from its neighbour’s. No one dared to tell me. They simply went out and did it. *A very small movement at the corner of her mouth.* The feuds stopped. An old man who had not spoken to his brother for thirty years was found digging him out. I learned of the error in spring. I have never corrected it. It is the best law I have made, and I made it by accident.`,
    },
    {
      id: "lengshuang_ask_ledger",
      title: `What’s in the blue ledger`,
      text: `Results. Dates. *She puts her hand flat on the cover, a moment too late.* There is also a column on the right. It is not about the games. It has things like ‘he moved the lamp so that it was not in my eyes’, and ‘he let Ying Xue win, and thought that I did not see’, and ‘laughed, eleven times’. I began it to study your weaknesses. I have forty pages. I have found one weakness, Sovereign. You always let the other person have the last chestnut. I do not intend to use it against you. I only like to read it.`,
    },
    {
      id: "lengshuang_ask_fengling",
      title: `Would you play the War-Queen?`,
      text: `We have. By hawk. It is the only game in the Nine Provinces that has been going on for six years. One move to a letter, underneath the insults. She does not read the rules. In our fourth winter she informed me that her horse had eaten one of my men, and that I should remove him. *She draws herself up.* I removed him. She had sworn it on the horse. I believe that I am winning. I believe that she thinks so too. When it ends, one of us will have to write something else, and so we both take a very long time over it.`,
    },
    {
      id: "lengshuang_ask_sweet",
      title: `A weakness no one knows`,
      text: `*She takes off one gauntlet, turns it over, and taps it on the table. A honey drop falls out. Then another. Then four.* The left one has a lining. I had it made when I was twenty-three. Every solemn occasion that you have seen me endure, I have had something in my cheek. The treaty with the eastern clans was aniseed. When I pause before a judgement and the whole hall holds its breath, Sovereign, I am very often finishing a sweet. They call it the Queen’s terrible silence. It is butterscotch. You may have one. One.`,
    },
    {
      id: "lengshuang_ask_n_when",
      title: `When you first knew`,
      night: true,
      text: `Before you did. *She looks at the fire, but her knee has moved against yours.* You were reading something of Han’s, and you pushed your sleeve up and scratched your arm. That was all of it. I had been wanting things in the abstract, as one wants spring. And then I wanted that arm. Specifically. I wanted to know what it weighed, across me. I went out and stood on the balcony until I was fit to be seen. I had to go out twice. It weighs exactly what I had thought it would.`,
    },
    {
      id: "lengshuang_ask_n_like",
      title: `Tell me what you want`,
      night: true,
      text: `I am asked that in court a hundred times a day, and it is always grain. *She lays her bare hand on your chest and seems to consult it.* I want you to go slowly until I am no longer dignified. I want you to notice when that is, and not to stop. I want to be spoken to, low, and I want not to have to answer in sentences. And afterwards I want the blanket pulled up over my shoulder by someone who thinks that I am asleep. *Her eyes come up to yours.* That is all of it. I have never said such a list aloud.`,
    },
    {
      id: "lengshuang_ask_n_mark",
      title: `What you hide under the collar`,
      night: true,
      text: `You know very well what is under the collar. You put it there. *She hooks one finger into the silk and draws it down an inch, and the small bruise shows against the white.* The robing maid went pale and offered me a higher neckline. I said that it was the cold. She said, ‘Yes, Majesty, the cold has teeth.’ I have doubled her wages. I touched it eleven times during the salt hearing. Through the silk, as if in thought. The minister believed that he was being very persuasive. You may put another on the other side. I like things to be level.`,
    },
  ],
  hers: [
    {
      id: "lengshuang_hers_first",
      line: `We have won. We ask. When you walk into a room, Sovereign, what do you look for first? I look for who has stopped talking.`,
      replies: [
        {
          say: `The doors. Old habit.`,
          back: `So do I, second. *She nods slowly, one soldier to another.* Here, put your back to them, if you like. I will watch your side, and you can watch mine.`,
          later: `You sat with your back to the door just now. You did not look round once. I noticed. That is all.`,
        },
        {
          say: `You, lately.`,
          back: `Me. *She sets her cup down on nothing, and catches it.* That is not a tactical answer. We had expected doors. I shall need a moment. Look somewhere else. No. Do not look somewhere else.`,
        },
        {
          say: `Whoever seems most frightened.`,
          back: `And then you go and stand near them, and talk about the soup. *Quietly.* I have watched you do it. I did not know that it was on purpose. I had put it in the ledger as a coincidence.`,
        },
      ],
    },
    {
      id: "lengshuang_hers_lonely",
      line: `This one you need not answer. Is it quiet, where you are, when everyone has gone? Is it the good quiet, or the other kind?`,
      replies: [
        {
          say: `The other kind, some nights.`,
          back: `Yes. *She does not say that she is sorry; she moves her chair until the arms touch.* On those nights, send a hawk. It need not say anything. I shall send it back. We could wear out the hawk.`,
          later: `There is a hawk on your windowsill who answers only to you. His name is Quiet. It is not a present. It is a system.`,
        },
        {
          say: `Better, since you.`,
          back: `*She looks down, and her lashes hide it badly.* Mine also. It has a different sound now. As though somebody were just about to come in. I had not known that one could leave a silence lit.`,
        },
      ],
    },
    {
      id: "lengshuang_hers_honest",
      line: `A true answer. Do you ever let me win? Consider carefully. I hear a lie the way others hear a bell.`,
      replies: [
        {
          say: `Never. You’d know.`,
          back: `I would. *She lets out a long breath.* Good. As a girl I was let win, by men who let me do nothing else. Beat me honestly. It is the nicest thing you do.`,
        },
        {
          say: `Once. You’d had a long day.`,
          back: `Which day? *She is already turning back through the ledger. She finds the page, and strikes the blue line through, and stops with the brush lifted.* I was happy, that evening. Hm. I shall leave it. In pencil.`,
          later: `I have beaten you honestly eleven times since the one that you gave me. I am telling you so that we may both forget it.`,
        },
      ],
    },
    {
      id: "lengshuang_hers_small",
      line: `Tell me a thing you like that is of no importance whatsoever. I am making a collection. So far it is all mine.`,
      replies: [
        {
          say: `The first bite of hot bread.`,
          back: `The crust. Too hot, and one eats it all the same. *She writes it down with a decree’s care.* Yes. Exactly the sort of thing. I had ‘the sound of a skate turning’. Yours can go beside it.`,
          later: `There is hot bread under that cloth. Do not look at me. The kitchens made too much. They were ordered to.`,
        },
        {
          say: `Boots coming off at night.`,
          back: `The second boot. The first is only relief. *She seems quite moved.* I had thought only I sat there for a while, holding it. Two monarchs, each staring at a boot. Go on. Tell me another.`,
        },
        {
          say: `Your voice, reading rules aloud.`,
          back: `That is not of no importance. *Very stiffly, very pink.* It is disallowed. Choose another. The third rule, since you like them, is that players shall sit upright. You are not. Do not correct it.`,
        },
      ],
    },
    {
      id: "lengshuang_hers_teach",
      line: `You have a mountain full of disciples who walk taller when you pass. How do you tell people that they have done well? I say ‘adequate’. I am informed that it does not land.`,
      replies: [
        {
          say: `Say what they did. Exactly.`,
          back: `Exactly what they did. ‘You held the ladder for six hours, and you did not complain.’ *She tries it under her breath.* That is only a report. I can do reports. No one told me it was the same thing.`,
          later: `I told a quarryman exactly what he had done well. He asked me to say it to his wife. I walked to his house. It took all evening.`,
        },
        {
          say: `‘Adequate’ lands with me.`,
          back: `Because you know what it costs. *She leans back, and looks at you for a good while.* You are adequate, Sovereign. You are the most adequate man I have ever met. There. I do hope nobody heard that.`,
        },
      ],
    },
    {
      id: "lengshuang_hers_n_ask",
      night: true,
      line: `I won. So you will answer, and you will not be gallant. When you wake before I do, and you think I am asleep, what do you do?`,
      replies: [
        {
          say: `Count your eyelashes.`,
          back: `That is not… how many? *She waits. You tell her you always lose count, and begin again.* I have been awake for some of that. I held very still. It was the hardest thing I have done since the coronation.`,
          later: `I pretended to be asleep again this morning. You reached ninety. I thought that you should have the credit.`,
        },
        {
          say: `Nothing. I’m just glad.`,
          back: `Glad. No one was ever only glad, in a room with me in it. *She comes round the table, and sits where there is no chair, which is on you.* Go on being it. I want to watch.`,
        },
        {
          say: `Think about waking you.`,
          back: `And you do not? *Her eyebrows rise.* All those mornings. Lying there being considerate, while I lay there being asleep, very loudly. Sovereign. We are two fools. From tomorrow you will wake me. That is a decree.`,
        },
      ],
    },
  ],
  wishes: [
    {
      id: "lengshuang_wish_hat",
      title: `A hat with ear flaps`,
      text: `The quarrymen have a hat. It is made of goat. It has flaps, for the ears, that tie beneath the chin. It is the ugliest object in Frostveil. *She looks past your shoulder.* I put one on once, in Han’s store. I could hear nothing. My ears were warm. I stood there like a person in a very small house. Then he came back, and I pretended to be inspecting it. A queen could not possibly own one.`,
      gift: `Order the hat`,
      granted: `*It is every bit as ugly as she promised: grey goat, lopsided, with strings.* *Leng Shuang looks at it as she might look at an armistice.* “We could not be seen,” *she says.* *You point out that there is nobody here but you.* *Off comes the crown. On goes the hat. She ties the strings under her chin in a careful bow, and the flaps come down, and her whole face changes, like a window with a lamp brought into it.* “WHAT?” *she says, though you have not spoken.* *She is wearing it still when Captain Ruan comes in with the evening report. He looks at the wall. He reads the entire report to the wall.* “Thank you, Captain,” *she says, rather too loudly. Outside, one hears him run.*`,
    },
    {
      id: "lengshuang_wish_sledge",
      title: `A red sledge`,
      text: `Behind the citadel there is a hill. It is called Fat Widow. All the children of the lower city go down it, on trays, on doors, on one another. I could see it from the schoolroom. My uncles had the window moved. *A pause.* I am thirty-two, and I have had a glacier named after me. I have never been down that hill. One would need a sledge. They are generally red. I do not know why I noticed that.`,
      gift: `Have it built`,
      granted: `*You haul it up Fat Widow after dark, a rope each.* *It is red as a berry, with iron runners and a small crooked crown painted on the front.* *At the top she sits down on it in her court cloak, very straight, as though to hear a petition.* “The correct procedure?” *There isn’t one, you tell her, and get on behind her, and push.* *The Queen of Frostveil screams the whole way down.* *You go through one hedge and somebody’s washing and end upside down in a drift with her braid in your mouth.* *Silence. A gauntlet comes up out of the snow and points at the summit.* “Again,” *she says.* *You go down eleven times. By the fourth, the children have started giving her advice.*`,
    },
    {
      id: "lengshuang_wish_cart",
      title: `The sugar man’s wheel`,
      text: `An old man makes sugar animals in the lower city. He gave me a crane once, when I was a copper short. He said I frowned too prettily to be poor. His cart has a broken wheel. He sells from a doorstep now, where nobody passes. If I send guards, he will think it an arrest. If I go, he will kneel, on bad knees. It should come from a person. I am not always sure how to be one.`,
      gift: `Mend the cart`,
      granted: `*You find him a new one, yellow, with a striped roof and a bell, and leave it on his doorstep with a card: ‘With interest.’* *She makes you take her to see it, in a maid’s cloak, at the far end of the street.* *The old man has a queue. He is making a dragon for a boy with no front teeth, and talking the whole time.* *He looks up, over all those heads, straight at her hood. Then he bends, and pulls and pinches and blows, and the crowd passes something back from hand to hand until it reaches her.* *It is a sugar crane.* “He said I still frown too prettily,” *she says, a good while later. She has not eaten it. Her hands are quite warm.*`,
    },
  ],
  dress: [
    `That one. It has no back, Sovereign. It was made by mistake. Very well. We keep Our word. We shall sit facing the door.`,
    `You would have Us in blue. My mother wore blue. I had thought it might hurt. Fetch it down. I think I would like it.`,
    `So. The Queen of Frostveil is dressed by the winner. Ruan is to be told that it was a diplomatic necessity.`,
  ],
  peek: {
    offer: [
      `You played well. I have a chest that my maids believe to be full of winter curtains. It is not. *She is looking slightly over your head.* Say what you would like, and I shall put it on. Once.`,
      `I had some things made. They are not for the court. I could not think whom they were for, and then I could. Choose, quickly, before I am a queen again.`,
      `I should like to show you something. I am in it. I am not cold in it. You may decide which, Sovereign, and I shall be behind the screen with my heart behaving absurdly.`,
      `This is your prize for the last game. I have rehearsed coming round that screen. I fell over the lamp. Nevertheless. What would you have me wear?`,
    ],
    after: [
      `You have stopped blinking. I shall take that as a verdict. *She does not know what to do with her hands, and lets you see it.* I was thinking of you while I dressed. It did not make it quicker.`,
      `Well? No. Do not say anything. Your ears have said it. I am going to be impossible about this for days.`,
      `I looked in the glass for a long time. I did not know that I had a back like that. I thought that someone ought to be told.`,
      `That is all. *It is not; she has not gone back behind the screen.* It is improved by being looked at, I think. The frost on the window has melted. That was not the lamp.`,
    ],
    hints: [`Something from the winter chest`, `What I had made in secret`, `The one I have never dared`, `Something that is not at all warm`, `What a queen may not wear`, `I shall surprise you. I have practised`],
  },
};
