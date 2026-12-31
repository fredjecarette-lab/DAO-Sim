import type { FriendWords } from "./types";

/** Xiu Yin's table, and the roof where her flute asks and your guqin answers. She counts, corrects herself, and says the true thing third. */
export const FRIEND_XIUYIN: FriendWords = {
  id: "xiuyin",
  game: "four",
  pick: `Seven columns, six rows. Forty-two places. I like a small world with edges. Mm. You may go first.`,
  plays: {
    pitch: {
      in: [`In. The angle was wrong and it went in. I’ll need a minute.`, `Two points. You didn’t even look at the floor tiles.`, `Mm. That arc was rather… it was adequate. It was lovely.`],
      inHers: [`In. As drawn. I did draw it, on my cuff.`, `Two. I breathed out on the fourth beat. It’s only music.`, `It landed. I’d like that noted. Please note it.`],
      ear: [`The ear! That opening is two fingers wide. I’ve measured.`, `Three. Mm. I dropped my pencil. That wasn’t applause.`, `Through the ear. Now I shall have to redraw you.`],
      earHers: [`Oh. The ear. I drew the line on paper once. I didn’t think that the air would follow it.`, `Three. I’m not smiling. This is how my face rests.`, `It went through like a thread. Say something, or I’ll start explaining it.`],
      miss: [`A miss. Seven inches left. You were thinking of supper.`, `The floor. It’s a perfectly good floor.`, `Mm. That one was a grace note. It doesn’t count towards the tune.`],
      missHers: [`I corrected for a draught, and there wasn’t one.`, `Missed. I looked up. You were in the way of my looking.`, `That was a rehearsal. I’ve decided it retrospectively.`],
      plan: [`The vase moves every round, so your last throw is out of date. Don’t repeat it. Redraw it.`, `The mouth pays two and forgives you. An ear pays three and doesn’t. Ahead, I’d take the mouth.`, `I’ve been watching which foot you lean on. It’s the left before a miss. I wasn’t going to say.`],
    },
    four: {
      three: [`Three, and the fourth place is open. I saw it forming. I was admiring it.`, `Mm. That’s three of yours. I should be more alarmed than this.`],
      threeHers: [`I have three. I’m telling you because my ears will, if I don’t.`, `Three, and one empty place. It’s like a held breath, isn’t it?`],
      block: [`You’ve closed it. Oh. That was the whole of page two.`, `Blocked. Politely, too. You put it down so quietly.`],
      blockHers: [`No. I’m sorry. That column’s occupied. I’m not very sorry.`, `I’ve stopped it. One stone. It’s the smallest ward there is.`],
      slip: [`You could have finished. Third column. I… mm. Would you like me not to have said that?`, `That wasn’t the winning place. You looked straight at it. Were you being kind?`],
      plan: [
        `There are sixty-nine ways to make four here. The middle column has a hand in most of them. I didn’t sleep that night.`,
        `Look at what sits above your stone before you drop it. You may be building my step for me.`,
        `One threat gets blocked. Two at once can’t be. So I never look at the line. I look at where two would cross.`,
      ],
    },
  },
  claims: {
    day: [
      {
        line: `I won. There’s a forfeit. Mm. I wrote down three and crossed out two. Please read this aloud. It’s only the kitchen’s order for turnips. I’d like to hear it in your voice.`,
        pay: ["Forty turnips, medium", "With feeling?"],
        back: `*Her eyes are shut from the first turnip to the last.* You go down at the end of a line. Like a heavy door in a quiet house. Someone’s closing it with both hands, so as not to wake anybody.`,
      },
      {
        line: `My prize is your left sleeve. Hold it out. There’s been a thread loose on the cuff since the spring, and I’ve sat across from it for eleven games. I’ve brought scissors.`,
        pay: ["You’ve brought scissors?", "Eleven games? Poor you"],
        back: `*Snip.* Oh. Oh, that’s so much better. I’m going to keep it, I think. In the notebook. It’s evidence of… mm. Self-restraint.`,
      },
    ],
    night: [
      {
        line: `I’ve won, and I’ve decided not to be sensible. *She undoes one hook at her collar, considers the line of it, and deliberately leaves it crooked.* There. You may look for as long as it takes to straighten it.`,
        pay: ["Then it stays crooked", "I’ve forgotten how"],
        back: `*Her breath catches on a laugh.* I hoped you’d say that. It’s dreadful, how crooked it is. Look at it. No. Look at me now, please, {name}.`,
      },
      {
        line: `The winner may be quiet, and the loser has to guess. *She takes off her drafting robe and hangs it over the lamp, and stands there in the gold of it, in rather less.* Guess what I’m not saying.`,
        pay: ["Closer", "Stay where you are?"],
        back: `Nearly. It had fewer words. *She moves the lamp to the floor, where it’s lower and kinder, and comes round to your side of the table.* It didn’t have any.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "xiuyin_g_wicker",
        about: ["yaoling"],
        when: { lovers: true },
        line: `Yao Ling moved in a chair. To my tower room. She didn’t ask. She said the room looked as if it was waiting for someone. It’s wicker. It’s green. It matches nothing. I’ve calculated where it should go, and it should go… exactly where she put it.`,
        replies: [
          {
            say: "What else has she moved in?",
            back: `A fern. A second fern, for the first. Six stones, each with a name. My desk now has a view of a watering can. I haven’t had a straight corner in a month, and I find that I come home early.`,
            later: `There’s a third fern. I put it in the plan before she’d said anything. She found the drawing. She sat down in the green chair and was quite quiet, for her.`,
          },
          {
            say: "Do you ever sit in it?",
            back: `When she’s out on the terraces. It creaks in the key she hums in. That isn’t why I sit there. Mm. I counted three before I said that, so you may as well know that it is.`,
          },
        ],
      },
      {
        id: "xiuyin_g_lessons",
        about: ["xuanji"],
        line: `Grandmother has asked me for flute lessons. She’s two hundred and thirty. She has no interest in the flute. I think she wants to hear me explain things. So I’ve explained breathing to her for six weeks, and she says that she still doesn’t quite follow.`,
        replies: [
          {
            say: "She follows perfectly well.",
            back: `Yes. I found her behind the bathhouse, playing the third exercise without a fault. She stopped when she saw me, and got it wrong. Beautifully wrong. I corrected her thumb. We’ve neither of us mentioned it.`,
            later: `Lesson nine. Grandmother asked me to explain the breathing again, from the start. I made it last until the lamps came on.`,
          },
          {
            say: "Is she any good?",
            back: `She plays the way she pours. It takes as long as it takes. I had a lullaby planned for the end of the course, and I’ve moved it back. If she learns it, the lessons are finished.`,
          },
        ],
      },
      {
        id: "xiuyin_g_opera",
        about: ["guwen"],
        line: `Gu Wen hums when he sews people up. It’s always the same tune, and it’s always wrong in the same bar. I bore it for a year. Then I… mm. I wrote a part that goes underneath. If I play it at the window, his wrong note is right.`,
        replies: [
          {
            say: "Has he noticed?",
            back: `He stopped, the first time. With the needle in the air. Then he said “Hm,” and began the verse again, a little louder. The patient had a broken nose, and he wanted to know how it ended.`,
            later: `The clinic queue has been longer on the days I practise. Gu Wen inspected them. He says that there’s nothing whatever the matter with nine of them, and they’ve brought cushions.`,
          },
          {
            say: "You could tell him the note.",
            back: `No. He learned it from a painted general in a tent when he was happy. I can hear that much. One doesn’t mend a thing like that. One builds the rest of the room so that it’s straight.`,
          },
        ],
      },
      {
        id: "xiuyin_g_lateness",
        about: ["mingyue"],
        line: `I played a duet with Ming Yue. She comes in late. On purpose, every phrase, by the width of a hair. I said, “You’re late.” She said, “No, darling, I’m making them want it.” I went out on the balcony and counted tiles.`,
        replies: [
          {
            say: "Did it work, being late?",
            back: `The old porter dropped his tray. I’d played that melody for ten years, and nobody ever dropped anything. I’ve been practising. I can be late by one hair now, but I apologise with my eyebrows.`,
            later: `I was late on purpose at supper. By four breaths. Somebody had put the lid back over my bowl, so I suppose… mm. So I suppose it does work.`,
          },
          {
            say: "Stay exactly on the beat.",
            back: `Ming Yue said that as well. She said somebody has to be the wall, or there’s nothing to lean on. I’ve been called worse. Then she leaned. I missed two bars.`,
          },
        ],
      },
      {
        id: "xiuyin_g_points",
        about: ["qingxue"],
        line: `Su Qingxue and I had a conversation. It went: “One. The light is good. Two. I have read your treatise. Three. I have finished.” Then I said mine. I had three as well. It’s the most restful afternoon I’ve spent with a stranger.`,
        replies: [
          {
            say: "What were your three?",
            back: `Thank you. Which page. Would you like to stay. She thought it over, and said, “Four. Yes.” She hadn’t planned a four. I could tell, because she looked down at her own hand.`,
            later: `Su Qingxue has written to me. It’s one sheet, numbered. Point five is a drawing of a cat. There’s no point six. I think that five surprised her.`,
          },
          {
            say: "That sounds like a duel.",
            back: `A little. We both sat very straight. But nobody has to bleed at the end of a list, and one always knows how much is left. I wish that people were numbered. Mm. Parties, especially.`,
          },
        ],
      },
      {
        id: "xiuyin_g_bench",
        about: ["hanfeng"],
        when: { office: { id: "works", by: "xiuyin" } },
        line: `I’ve had my first complaint as Master of Works. It’s from Han Feng. I levelled the bench by the gate. It had been bothering me. He says that for years, when he put his gourd down at one end, it rolled to him at the other.`,
        replies: [
          {
            say: "Put it back crooked.",
            back: `I did. It took me all night. Crooked is easy, but it has to roll slowly, and stop at his knee. I’ve never worked so hard on a wrong thing. He tried it, and he said, “That’s the one, miss.”`,
            later: `Two of the guards have asked whether I could do their bench. I’ve opened a file. It’s called Useful Faults. Mm. It’s already the longest one in the office.`,
          },
          {
            say: "Level is level.",
            back: `So I told him. He nodded. He put the gourd down, and we both watched it stay where it was. It was the saddest thing I’ve ever built. I went back for my wedges.`,
          },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `I’ve drawn {realm} into the great plan. The ink’s still wet. It changes the balance of the whole sheet, and I had to begin the eastern half again. That wasn’t a complaint. I’d been wanting a reason.`,
          replies: [
            {
              say: "How does it look now?",
              back: `Larger. And there’s a road on it that goes nowhere. There always is. If you’ll let me have one bridge, about here, five villages would be able to visit each other. Mm. I may have brought the drawing.`,
              later: `The masons wrote about that bridge. They want to know why it hums. I said that it’s the wind in the railings. It is. I chose the railings.`,
            },
            { say: "Leave the ink. Come and eat.", back: `It’ll dry with a ridge. *She looks at the plan, and at you, and puts down her brush.* It can have a ridge. There are ridges there anyway. I’ll say it’s accurate.` },
          ],
        },
      ],
      arrival: [
        {
          line: `{who} is on the third floor now, in the east corridor. I can tell by the footsteps. There were nineteen patterns in this building, and since the arrival there are twenty. I lay awake, learning it. It’s quite a nice rhythm.`,
          replies: [
            {
              say: "Have you said hello?",
              back: `I nodded. From the far end of the corridor. I believe it was seen. Tomorrow I’ll try it from halfway, and if that goes well there might be a word in it by the new moon.`,
              later: `I said good morning to {who}. Out loud. I’d meant to say it on the stairs, but there was a draught, and I ended up saying it to a door. It opened, though.`,
            },
            { say: "You could sleep instead.", back: `I do, once I know who everybody is. In the Pavilion there was only one set of steps, and they were mine. I like twenty. I hadn’t realised that I was counting up.` },
          ],
        },
      ],
      office: [
        {
          line: `I looked over the seal you gave {who}. It’s cut a hair off centre. I haven’t told anybody. I thought of offering to fix it, and then I thought, mm, perhaps the first gift ought to stay the way it was given.`,
          replies: [
            { say: "That was well judged.", back: `Was it? I wrote out both arguments. The one for leaving it alone was a line and a half, and it still won. That doesn’t happen to me often.` },
            {
              say: "Off centre? Which way?",
              back: `To the right. You’ll see it now. I’m sorry. Every edict, for as long as we live, you’ll think, “to the right”. I’ve been alone with it for two days, and it’s so much nicer with company.`,
              later: `I saw the new edict go up. To the right. I looked for you across the hall, and you were already looking at me. I had to pretend to cough.`,
            },
          ],
        },
      ],
      realm: [
        {
          line: `The windows rang when you reached {realm}. All of them, one after another, down the whole of the tower. I wrote out the notes as they came. It’s a melody. You broke through in a minor key, and then you changed your mind.`,
          replies: [
            {
              say: "Play it to me.",
              back: `It’s short. *She hums it, eleven notes, and on the last her voice goes up where you expected it to come down.* There. That’s where I dropped my teacup. I’ve left it in as percussion.`,
              later: `I’ve been playing your eleven notes at the window. A thrush has picked them up. It gets the end wrong, and I like the thrush’s end better.`,
            },
            { say: "Did it frighten you?", back: `For the first four windows. Then I recognised the player. Mm. I sat on the floor and listened to you getting larger, and all I thought was that he’ll want soup.` },
          ],
        },
      ],
      shadow: [
        {
          line: `You went out after that trouble without a word to anyone. I knew. I’d drawn a ward along the outer wall that chimes when you cross it. Not to stop you. It’s only so that somebody is awake when you come in.`,
          replies: [
            {
              say: "You sat up all night?",
              back: `I had work. I did one line of it, over and over. Then it chimed, and your step was even on both feet, so I put out the lamp. You weren’t meant to find out that there was a lamp.`,
              later: `You wiped your boots before you crossed the ward last night. As though it were a mat. I heard you do it. I lay there being… mm. Happy, about boots.`,
            },
            { say: "Next time I’ll tell you.", back: `Three words would do. “Out. Back late.” I’d put them in a drawer. I’ve a drawer. You needn’t sign it. I’d know your hand by how hard you press on the last stroke.` },
          ],
        },
      ],
      ruling: [
        {
          line: `The clerk let me see his notes on your ruling. He has written “the Sovereign was silent for some time”. How long? He doesn’t say. It’s the most important line in the case, and he’s left out the number.`,
          replies: [
            { say: "Long enough to be sure.", back: `That isn’t a number. But I know what it looks like, because I’ve sat opposite it. You go still, and your thumb moves. I’ll have them write that down in future. “The thumb moved.”` },
            { say: "I was thinking about lunch.", back: `*She takes out her pencil, and stops.* No. I’ll leave it as it was. There’s a farmer who believes you spent all of that time on his fence. Mm. And I think that you did.` },
          ],
        },
      ],
      wedding: [
        {
          line: `I played at your wedding. You couldn’t see me, I was behind the third pillar. I held the last chord until {who} had reached you, and she was slower than we’d rehearsed. She was enjoying the walk. I nearly ran out of air.`,
          replies: [
            {
              say: "It was perfect. Thank you.",
              back: `It was nine breaths too long. It was perfect. I’ve decided to keep both. She found me afterwards and kissed my cheek, and I said “You’re welcome” before she’d thanked me.`,
              later: `I’ve written out that last chord properly, with a mark on it. “Hold until she arrives.” I think it’s the best instruction I’ve ever put in a score.`,
            },
            { say: "And your own heart?", back: `It did a thing at the vows. I counted, and it stopped doing it. Then you looked at the third pillar. You looked right at it. So it did the thing again, and I let it.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `I heard that {who} beat you at {game}. I asked for the order of moves, and nobody had kept them. How do people live like that?`,
          replies: [
            { say: "I can remember most of it.", back: `Then tell me slowly. I’ll find where it turned. It’s usually earlier than one thinks, and quite innocent.` },
            { say: "Let it stay lost.", back: `Mm. An unrecorded defeat. All right. I’ll simply always wonder, and occasionally look at you.` },
          ],
        },
        {
          line: `So it was {game}, and you lost. {who} told it in the corridor with gestures. I stood there holding a scroll and felt… partisan. It’s a new word for me.`,
          replies: [
            { say: "You were on my side?", back: `I dropped the scroll. Quite hard. It was the loudest thing I’ve done this month, and nobody understood it.` },
            { say: "It was a fair win.", back: `Fair. Yes. I’ve written “fair” next to it. I pressed rather heavily.` },
          ],
        },
      ],
      won: [
        {
          line: `They say you won at {game}. Against {who}! I’d worked out the chances beforehand, in case someone asked me. No one asked me. You were the favourite. By a little.`,
          replies: [
            { say: "Only by a little?", back: `I took off some for vanity. Mine, not yours. I didn’t trust how much I wanted the figure to be higher.` },
            { say: "I’m asking now.", back: `*She has the page ready so quickly that it must have been in her sleeve.* Oh, good. It’s got two footnotes.` },
          ],
        },
        {
          line: `{who} walked past my door tonight with a losing sort of step. Heavy on the heel. I thought, that’s {game}, and that’s you. Was I right?`,
          replies: [
            { say: "Right on both counts.", back: `*A small tick goes in the notebook.* I’m going to be pleased about that for longer than is reasonable.` },
            { say: "You can hear all that?", back: `I can hear who’s had pudding. It’s not a gift one can bring up at supper.` },
          ],
        },
      ],
    },
    views: {
      yaoling: `She asks a thing the moment she thinks it. I didn’t know that was allowed. I’d been carrying some of my questions since I was nine, and she answered four of them before breakfast with her mouth full of violets. I’m still very careful with her. She isn’t careful with me at all. It’s… mm. It’s wonderful.`,
      xuanji: `Grandmother never told me to speak up. Not once. When guests said, “What a quiet child,” she used to answer, “She’s listening to you. I’d be nervous.” I thought every house had someone in it who’d say that. I was quite old when I found out how lucky I’d been.`,
      guwen: `He never fills a pause. When I stop in the middle he doesn’t help, and doesn’t look sorry, he just goes on rolling his bandage until I’ve found the rest. Most people hand you the wrong word to be kind. Gu Wen lets you be late.`,
      shenlian: `She frightens me. She knows it, and she’s nice about it, and that frightens me more. She looked at me over the top of a book and asked if I had any questions, and I’d a page of them. I said that the binding was sturdy. She gave it to me. Mm. It was a very thorough book.`,
      qingxue: `We share a table at the library, and nothing’s ever been said about it. I have the north side and she has the south. There’s a hand’s breadth in the middle where we put things we think the other might like. A pressed gentian. A bad translation. This week it was half a biscuit, cut exactly.`,
      linyue: `She knocks, and then she says sorry for the knock. So I leave my door open an inch at the hour when she comes round with the medicine, and she needn’t. I think she knows. She’s begun to put her head in, and say one thing, and go. It’s just the right length for both of us.`,
      luchen: `He’s noisy, but it’s all one note, so I don’t mind it. He asked me how to read. Not letters. Arrays. He sat for two hours with his tongue between his teeth, and found one line, and shouted. I’d forgotten that one shouts. I shouted when I was five, and there was lotus root.`,
      waner: `Ye Wan’er talks to people as if they were instruments, to see what they do. With me she got silence. So she tried silence back, for a whole tea, and she couldn’t do it. She laughed at herself. A real one, lower than the others. I haven’t told anybody what it sounded like.`,
    },
  },
  pastime: {
    kind: "music",
    title: "Question and Answer",
    place: "The Tower roof, at dusk",
    start: [
      `I’ll play a little, and you play it back. The guqin’s tuned. I tuned it at noon, and again at three.`,
      `Sit here. The sound comes off the slates and arrives twice. It’s flattering. We could both do with that.`,
      `It begins short, and it grows. You needn’t be quick. Mm. Just listen the way you do when you think I’ve finished speaking.`,
    ],
    mid: [
      `Again, and one note more. There. You’ve got it.`,
      `Five strings. You’re only ever wrong by one of them.`,
      `Don’t watch my fingers. They’ll hurry you.`,
      `Keep the last one ready. That one’s yours to choose.`,
      `Someone’s opened a window. Don’t look. Play.`,
    ],
    splendid: [
      `That was whole. Every phrase came back to me, and then your last note went somewhere I hadn’t thought of. I’d like to stay up here until I understand it.`,
      `Nobody dropped anything. There were people in the yard, with trays, and nobody moved. Mm. I think that we did that.`,
      `You answered me. All of it. I’ve asked that question on this roof for years, and it’s never once come back with an ending on.`,
    ],
    fair: [
      `Mostly true. There was one bar where we were in two different songs, and I liked yours. And the ending held.`,
      `Good. You lost the long phrase in the middle, and you didn’t stop. That’s the part I can’t teach people. Not stopping.`,
      `That was a real tune. It had a dent in it. I’ve sat on chairs like that, and one gets fond of them.`,
    ],
    poor: [
      `Well. It had… courage. An owl left. I don’t think it was connected. Shall we say that we were tuning?`,
      `You played a string that I didn’t ask for, and then you apologised to it, out loud. Mm. I missed my own note. I was laughing into the flute.`,
    ],
    talks: [
      {
        id: "xiuyin_p_bell",
        line: `The dawn bell in the lower village is flat. By less than a quarter tone. I’ve been lying there every morning for a year, waiting for it to be wrong. I’ve saved up. I’m going to buy them a new one. Mm. Is that mad?`,
        replies: [
          {
            say: "It’s very slightly mad.",
            back: `I thought so. I went down to tell them. An old woman said that her husband cast it, and he’d a cold that week, and couldn’t hear. She says good morning to it. So I’ve bought them a new rope.`,
            later: `I heard the bell this morning. Flat. And I thought, he’d a cold, and I turned over and went back to sleep. A year, I’ve lain awake over that.`,
          },
          {
            say: "I’ll put in for half.",
            back: `Half a bell. *She works it out against the flute.* You’d be the lower half. I’d… no. Let me ask them first whether they want it right. It hadn’t struck me until just now that they might like it as it is.`,
          },
        ],
      },
      {
        id: "xiuyin_p_librarian",
        line: `Old Pei shelves the Tower by colour. By colour! He says that nobody ever remembers a title, but they always say “it was a blue one”. I’ve moved two hundred books back in secret. He’s moving them again at night. We’ve never met on the stairs.`,
        replies: [
          {
            say: "Talk to him, Xiu Yin.",
            back: `I wrote him a note. I put it in a grey book, under grey. He answered in a red one. We’re on the ninth letter. He’s very funny about bookworms. I don’t believe either of us wants to win it now.`,
            later: `Old Pei and I have divided the Tower. He has colours up to the fourth floor. I found a card on the landing, with a line ruled on it. He’d ruled it perfectly straight. That was for me.`,
          },
          {
            say: "Which way works better?",
            back: `I timed it. Thirty people. His. *She says it like someone pulling out a splinter.* They walk straight to the blue. I’ve told no one but you, and I’m going to need a while before I tell him.`,
          },
        ],
      },
      {
        id: "xiuyin_p_storm",
        line: `I’m afraid of thunder. There. It isn’t the noise, it’s that there’s no bar line. One can’t tell when it’s coming in. Everybody says to count from the flash. But it’s the waiting that’s dreadful.`,
        replies: [
          {
            say: "Play through the next one.",
            back: `Over the top of it? *She thinks, and you can see her hunting for the key.* It would have to be something with holes in. So that it could come in where it liked, and I’d have left it room. That’s not hiding. That’s an arrangement.`,
            later: `There was a storm in the night. I played, with the gaps left in. It came in on the third one, exactly. I laughed so much that I woke the pigeons.`,
          },
          {
            say: "Come and wait it out with me.",
            back: `I’d be no company. I don’t say anything, and I hold on to the furniture. *A pause of three.* You’d be the furniture. I’d want you to understand that before you offered again.`,
          },
          { say: "I never liked it either.", back: `You? *Her shoulder comes to rest against yours, very lightly, as if she were putting down a full cup.* Then we’ll both be brave, and neither of us will mention it. That’s much the best sort.` },
        ],
      },
    ],
  },
};
