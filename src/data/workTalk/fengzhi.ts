import type { WorkWords } from "./types";

// Princess Feng Zhi at work beside you: she has an opinion of the method, and flour on her chin.
export const WORK_TALK_FENGZHI: WorkWords = {
  id: "fengzhi",
  threads: [
    {
      id: "fengzhi_chalk",
      title: "The chalk game",
      parts: [
        {
          line: `Somebody has chalked a weiqi board on the back wall of my customs house. One black stone, in the corner. I was only passing, Sovereign. I put a white one beside it. This morning there was a second black one. I’ve told nobody, and I went to work by that street on purpose.`,
          replies: [
            { say: "A spy, testing you.", back: `That’s what I hoped! I had the wall watched from the fish market, and nobody came near it but a cat. *She frowns at her own hands.* I ought to be alarmed. I bought myself a stick of chalk.` },
            { say: "A child, playing about.", back: `No child leaves the corner alone for as long as that. I’d have had three of them on it by breakfast. *She’s counting something off on her fingers.* This one’s patient. It’s extremely irritating.` },
            { say: "An admirer.", back: `On a *customs* house? *She goes on working for a bit, rather fast.* The wall smells of herring. If it’s an admirer, he has either no nose or a great deal of character.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `If my spy’s a spy, he’s a shocking one. Fifteen moves, and he hasn’t threatened anything. I left him an opening in the north like a barn door. He came along in the night, and he *shut* it.`,
              `It isn’t a child. I left it an opening in the north like a barn door, and any child would have gone charging in with a stick. This one came along in the night, and he *shut* it.`,
              `My admirer has a very odd way of going about things. Fifteen moves. I left him an opening in the north like a barn door. He came along in the night, and he *shut* it. As if I’d left a lamp burning.`,
            ],
          },
          replies: [
            { say: "Perhaps he’s frightened of you.", back: `He isn’t frightened. I’ve played frightened men, they cluster. He goes round the edge last thing at night, seeing that it’s all fast. *She stops with her sleeve half rolled.* Who plays like that? It’s not a strategy. It’s a *round*.` },
            { say: "Leave him a bigger opening.", back: `I did. Tonight. It’s practically an invitation. If he shuts that one as well, I’ll have to conclude that he’s doing it for my own good, and I can’t have that. Not from a wall.` },
          ],
        },
        {
          line: `It rained. The whole board washed off, sixty moves. I stood in front of that wall like a widow, Sovereign. And today it was back! Every stone, his and mine, exactly where they had been. He’d done all of mine for me. He had even done the wobbly one.`,
          replies: [
            { say: "He remembers every move.", back: `He remembers when I *hesitated*. There’s a little double line on the forty-first. I’d started to put it somewhere else. Nobody’s paid me attention like that since my tutor, and he was on a salary.` },
            { say: "You could sign a move.", back: `I nearly did. I’d the chalk against the bricks. And then I thought, he may not know who he’s playing. He may only think that she’s a rather rude woman with time on her hands. I came away. I’d like to be her for a bit longer.` },
            { say: "Any clue, this time?", back: `A smear, on the edge of the corner stone. It isn’t chalk. I sniffed at it, in broad daylight, and a fishwife saw me. It’s hinge oil. *She’s gone rather still.* Who has hinge oil on his thumb, Sovereign? Every single day?` },
          ],
        },
        {
          line: `I know who it is. There’s an old man who used to keep the water gate. When I was twenty I told him that his hinges were a disgrace, and he told me that I was bossy. In front of a barge. I send him tobacco every New Year. He sends it back.`,
          replies: [
            { say: "He’s been shutting your gates.", back: `Every night. All round the board. Sixty-three moves, and I thought he was playing for territory. *Her voice isn’t entirely reliable.* He’s been retired for six years. I don’t suppose anyone’s given him anything to lock.` },
            { say: "Does he know it’s you?", back: `He must have known from the third move. It was an extremely bossy move. *She turns her seal over, and over again.* He’d only to rub it out. He’d every right to. He went and learned my wobble.` },
          ],
        },
        {
          line: `I went to his door. I’d a speech ready, on parchment. He was sitting outside with a real board on a barrel, set up at move sixty-four, and there were two chairs. He didn’t get up. He said, ‘You’re late. It’s your move.’`,
          replies: [
            { say: "What about the speech?", back: `I’m told I sat on it. We played until I couldn’t see the stones. He lost by two and said that I fidget. When I went in to wash the cups, I tried his door. It swings like a feather. He said, ‘I heard you the first time.’` },
            { say: "And the tobacco?", back: `Seven tins of it. He’d kept the tins, and sent back only what was in them. He doesn’t smoke, Sovereign! He never has. He liked having something with my handwriting on it that he could be cross with. I’m to come on Tuesdays.` },
          ],
        },
      ],
    },
    {
      id: "fengzhi_error",
      title: "Ling’s seven",
      parts: [
        {
          line: `Something dreadful has happened. Ling has made a mistake. It’s in the rope account, a seven where there ought to be a nine. In eight years, she’s never once... I showed her. She said, ‘So it is,’ and went home *early*. With a headache. She’s never had a head!`,
          replies: [
            { say: "Follow her.", back: `Follow *Ling*? She’d hear me thinking about it. *A pause, in which she plainly thinks about it.* I own a grey cloak. It would be purely in the interests of the rope account.` },
            { say: "Ask her what’s wrong.", back: `I can’t simply *ask*. We’ve worked side by side for eight years. We don’t ask. She’d put it on the schedule, ‘Her Highness, concerned, a quarter of an hour,’ and we’d both have to sit there.` },
            { say: "Let her have a headache.", back: `You think that I should do nothing? *She does it, visibly, for nearly a minute.* I’m finding it very difficult. I’ve had her soup sent up. Is that nothing? I’d like it to count as nothing.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I followed her. She went to the chandler’s for nine candles, and to the stationer’s for red ink, and then into Printers’ Row, by the back. At the corner she said, ‘Good night, Highness,’ without turning round.`,
              `I asked. I said, ‘Ling, is something the matter?’ She said, ‘Nine candles, Highness.’ I said, ‘What?’ She said that she was thinking aloud. And she’d ink on her thumb! Black! We’ve only ever used red!`,
              `I did nothing. I did it for three whole days. And she’s left early on every one of them, and this morning there were nine candle-ends in her bin, and ink on her thumb. Black. We’ve only ever used *red*.`,
            ],
          },
          replies: [
            { say: "She’s keeping another set of books.", back: `*She’s actually turned pale.* For whom? No. No! I’d sooner believe it of the tide. *She works in silence, and then bursts out,* If another house has offered her more, why didn’t she let me be unreasonable about it?` },
            { say: "She’s writing letters to somebody.", back: `To a *gentleman*? Ling? She once sent back a sonnet with the metre corrected. *But the idea has got in, and you can see it putting its feet up.* Nine candles is a great many letters. I hope that he’s good at sums.` },
          ],
        },
        {
          line: `I found a page in the wastepaper. I was *not* looking. I’ll read you it. ‘He stood on the quay in the rain with his boots in his hand, for he had sold the laces.’ It’s ‘The Widow at the Toll Gate’, Sovereign. It isn’t in either volume. And those are Ling’s sevens.`,
          replies: [
            { say: "Ling wrote it?", back: `Ling, who marks my poetry ‘adequate’. *She has to put down what she’s holding.* I’ve read that book aloud to her. With *voices*. I wept on her sleeve at the boot money, and she gave me a handkerchief and said, ‘I dare say it will all come out right, Highness.’` },
            { say: "Volume three! What happens?", back: `I don’t know! The rest was torn off! He’s sold his laces, and it’s raining, and I’m to go on discussing *rope*! *She has seized hold of your arm.* You’re not to breathe a word. If she finds out that I know, she might stop.` },
            { say: "Will you tell her you know?", back: `And have her sit there and be *looked* at? She signed it ‘A Person of the Harbour’. That’s how much she’d like it known. I shall say nothing. I shall say it for the rest of my life. It’ll very likely kill me.` },
          ],
        },
        {
          line: `I put a question in the schedule, in the margin. ‘Might a customs officer, once transferred, in principle be sent back?’ She’s returned it. In red. ‘In principle, Highness, his application is under review.’ Under *review*! I haven’t slept.`,
          replies: [
            { say: "Write in support of it.", back: `I have. Four pages, with precedents. I pointed out that he’s an exemplary officer and that the widow has a leak in her roof. *She lowers her voice.* It came back initialled. ‘Noted.’ There was a round spot on the paper. I think it was a drop of tea.` },
            { say: "She knows that you know.", back: `Naturally she knows. And I know that she does. And tomorrow at the first bell she’ll put the rope account in front of me, and we’ll neither of us so much as blink. *There’s real happiness in it.* I’ve never been so fond of a rope account.` },
          ],
        },
        {
          line: `It’s out. Volume three. I read it standing up in the street. He comes back, Sovereign! In odd boots! And I turned to the front, afterwards, and there’s a dedication. ‘To the girl who tore the loaf across, and gave me the bigger half.’ I had thought that they were even.`,
          replies: [
            { say: "What did you say to her?", back: `I went in and sat down at my desk. She said, ‘Highness, you have something in your eye.’ I said that it was the rope. *She laughs, and dries her cheek on her shoulder.* Then I told her that it was satisfactory. She dropped the abacus.` },
            { say: "Give the author more pay.", back: `I tried. She’s protested in writing, three pages, under nine headings. It’s the best thing she’s ever done. The seventh paragraph has a *joke* in it. I’m having it bound.` },
          ],
        },
      ],
    },
  ],
  own: [
    `It says ‘a pinch’. Whose? I’ve asked four cooks to pinch, and weighed it, and no two agree. This trade’s in chaos. I’m enjoying it enormously.`,
    `Don’t tell me when it’s done. I wish to look at it, and *know*. ...Is it done? You may nod.`,
    `I have cut this onion into equal cubes. I admit that it took an hour. But look at them, Sovereign. One could hold a parade.`,
    `It’s bubbling at me in a very insolent manner. Do I turn it down, or do we let it have its say?`,
    `I tasted it. Then I tasted it again, to check. *She looks into the empty spoon, and then the bowl.* There may be a shortfall.`,
  ],
  crafts: {
    mining: `So this is where it comes from. I’ve taxed this ore for eight years, and I’d always pictured it as *cleaner*. Give me the lamp. I owe somebody down here an apology.`,
    logging: `I’ve sentenced forests, by the thousand acres, with a pen. It’s quite different when you can hear it creak. Stand well back, Sovereign. No, further. I’ve grown used to you.`,
    foraging: `Is it this one? It’s small and green. They’re *all* small and green. I’m going to pick what you pick, half a moment later, with an air of independence.`,
    fishing: `I set the tariff on carp, you know. I feel that they’ve heard. *She peers over the edge.* We come in peace. It’s one copper in the basket, and I’ll waive it.`,
    farming: `One puts it in the ground, and it gives back forty? With no contract? I’ve been in the wrong business. Pass me that little spade.`,
    alchemy: `I could watch you do that until the lamp gave out. Go on. I’m keeping the time. I’ve kept rather a lot of it, there’s no hurry.`,
    forging: `Don’t give me the hammer. Give me the tongs. I’ve had words with hammers. They bend everything and then they look at you.`,
    scribing: `At last. *She shoots her cuffs, squares the paper and inks the brush, all in one movement.* Sit up, Sovereign. Now you’ll see something.`,
    hunting: `Must I be quiet? For how long? In my own field I can be silent for a week, but there’s usually a chair.`,
  },
  find: [
    `Stop. Don’t move. Don’t *breathe* on it. I know three men who’d sell their mothers for that, and one who has. Oh, well done!`,
    `You simply picked it up? As one picks up a glove? *She’s walked round it twice.* I’m not going to tell you what it’s worth. You’d sit down.`,
    `I’ve only ever seen that behind a rope, with a guard beside it. May I hold it? I’ll give it back. I’ll *try* to give it back.`,
  ],
  level: [
    `You did that without looking. A month ago you did it with your tongue out. I noticed both, for the record.`,
    `It’s going better, isn’t it? It’s got quicker, and you’ve stopped swearing at it. I rather miss the swearing.`,
    `By my count that’s a clear improvement of one-ninth. I’d meant to be sparing with praise. One-ninth! Come here, you’ve soot on you.`,
  ],
  late: [
    `The harbour lamps are down to six. There ought to be two of us asleep. *She makes no move whatever to go.* One more, then.`,
    `Ling has written ‘Bed’ on my schedule, and underlined it. I’ve written ‘In due course’. Move up, Sovereign, and share the lamp.`,
  ],
  early: [
    `Don’t speak to me yet. It’s too early for the plural. *She takes your cup out of your hands, and drinks it.* There. Good morning.`,
    `The gulls are up, the bakers are up, and I. It’s the only hour of the day that nobody’s asked me for. I thought you might have half.`,
  ],
};
