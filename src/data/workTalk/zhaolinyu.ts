import type { WorkWords } from "./types";

// Zhao Linyu at work beside you: a clerk who has never been wrong, and a parrot in lot forty who speaks in a voice she knows.
export const WORK_TALK_ZHAOLINYU: WorkWords = {
  id: "zhaolinyu",
  threads: [
    {
      id: "zhaolinyu_clerk",
      title: "Clerk Ning’s mistake",
      parts: [
        {
          line: `Clerk Ning has kept our books for thirty-one years and he’s never made a mistake, Sect Master. The others set their watches by him. Last night I found one. Nine coppers. Under ‘String’. I haven’t slept.`,
          replies: [
            { say: "Tell him, kindly.", back: `Kindly! How does one say it kindly? ‘Dear Ning, I’ve been in your string.’ *Click.* He irons his sleeves. He irons them while he’s wearing them. It’ll go through him like a sword.` },
            { say: "Put it right yourself.", back: `Forge a figure in Ning’s own hand? To spare his feelings? *She thinks about it with rising admiration.* That’s the most dishonest honest thing I ever heard. I’ll need his ink.` },
            { say: "It’s nine coppers. Leave it.", back: `LEAVE it? It’s sitting there! I can hear it! *A few more strokes.* All right. All right, I’m leaving it. I’m leaving it very hard.` },
          ],
        },
        {
          line: { by: 0, say: [
            `I told him, kindly. I’d a cushion ready. He turned the page round, and he found it, and he said, ‘So it is.’ That’s all. This morning there was a letter of resignation on my desk, with nine coppers pinned to it.`,
            `I mended it. It was beautiful. You’d have needed a lens. Ning opened the book, and he stopped, and said, ‘Someone’s been kind to me, madam.’ He’s resigned! There were nine coppers pinned to the letter!`,
            `I left it. I left it so hard that he asked if I was ill, and followed my eyes, and there it was. He’s resigned, Sect Master. There was a letter on my desk with nine coppers pinned to it.`,
          ] },
          replies: [
            { say: "Refuse the letter.", back: `I did. He’d numbered the grounds for refusal and answered each of them overleaf. *She’s hitting things much too hard.* Twelve people have cried in my office since noon, and I only employ seven in that room.` },
            { say: "What’s it like without him?", back: `The post’s come in upside down. Nobody knows where the good stamp lives. I found a warehouse this morning that I’d forgotten I had. He’d kept it all in his head, tidily, and never said a word.` },
          ],
        },
        {
          line: `I went round to his house. He was up a ladder in an apron, putting up a shelf. It’s the worst shelf I have ever seen. A cup slid off while we were talking. And he watched it go, and he laughed, Sect Master. NING did.`,
          replies: [
            { say: "He’s happy, then.", back: `He’s taken up the flute. He’s dreadful. The neighbours have written to him. *She shows you with her fingers where the letter was pinned up.* Framed. ‘My first complaint,’ he says. He is sixty-four.` },
            { say: "Did you ask him back?", back: `I’d a whole speech. More money, a better window. And I looked at that shelf and it died in my mouth. I held the other end of it for him instead. It’s now crooked in two directions.` },
            { say: "Tell him about your umbrellas.", back: `I told him about all of them. The umbrellas, the fish. My first year, when I dropped a nought and nearly sold us the river. He said, ‘I know, madam. I put it back.’ *Very quiet.* Ten years. He’s never mentioned it. He thought I knew.` },
          ],
        },
        {
          line: `Clerk Ning’s back. He dictated terms. The same salary, the same stool, and one mistake a month. A real one. He won’t tell us where it is. The whole office has got its nose in the books. We’ve found four of MINE.`,
          replies: [
            { say: "Have you found his?", back: `Page sixty, under ‘Glue’. It’s a duck. He’s drawn a small duck where the total goes. *The honk gets out, and frightens something in the hedge.* It took him all week, he says, to get the courage.` },
            { say: "And the shelf?", back: `He’s made me one. It’s over my desk. I put my best jade on it in the morning, and by lunchtime it’s in my lap. Visitors think it’s a sort of clock.` },
            { say: "You’ve learned something.", back: `Noted. *Then, rather stiffly:* I made a mistake on Monday and I said so, aloud, in front of the junior. He dropped his pen. I felt about nine feet tall. Don’t tell anyone it’s that easy.` },
          ],
        },
      ],
    },
    {
      id: "zhaolinyu_parrot",
      title: "Lot forty",
      parts: [
        {
          line: `I’ve a parrot in for the spring sale. Lot forty. Green, elderly, foul-mouthed. It called the Minister of Salt a soggy biscuit during the viewing. I’ve doubled the reserve. *Click.* Where do you suppose it learned that?`,
          replies: [
            { say: "At sea, I’d think.", back: `That’s what the catalogue says. ‘Naval.’ It’s got no papers. It came in with the effects of an old dealer on Pearl Bridge. It does him coughing. It does his gate.` },
            { say: "Buy it yourself.", back: `What for? I’ve clerks, if I want to be insulted. *She polishes the end of the pick with her cuff.* It put its head on one side at me. It never does that for the buyers.` },
          ],
        },
        {
          line: `Sovereign. I was locking up last night. I’d put the cloth on the cage. And it said, ‘Linyu, have you eaten?’ It said it in Father’s voice. *There are no beads. There’s no sound from her at all.* They used to play cards. He and that dealer. On Fridays. With me asleep under the table.`,
          replies: [
            { say: "What did you do?", back: `I said, ‘Yes, Father.’ Before I’d thought. Then I sat on the floor. It got its foot through the bars, and took hold of my hair.` },
            { say: "Had you eaten?", back: `*It’s so far from what she was ready for that she laughs, and has to put the back of her glove to her face.* No. No, I hadn’t. I’d forgotten to. So I went and had an egg.` },
            { say: "Has it said anything else?", back: `I’ve been up all night with it. ‘Whose deal is it?’ ‘Mind the step.’ And it does a laugh. It’s mine, Sect Master, that awful honk. Only it’s lower. I never knew that I’d got it from anybody.` },
          ],
        },
        {
          line: { by: 1, say: [
            `Lot forty’s been withdrawn. I said it was moulting. I’ve been answering it, that’s the silly part. Every night at closing. ‘Yes, Father.’ And I noticed yesterday that it doesn’t say it so well. It’s forgetting him. It’s started to say ‘Noted.’`,
            `Lot forty’s been withdrawn. I said it was moulting. I have my supper with it, so I needn’t lie to it. And I noticed yesterday that it doesn’t say it so well. It’s forgetting him. It’s started to say ‘Noted.’`,
            `Lot forty’s been withdrawn. I said it was moulting. I’ve filled nine pages with what it says, and who’d have been holding the cards. And I noticed yesterday that it doesn’t say it so well. It’s forgetting him. It’s started to say ‘Noted.’`,
          ] },
          replies: [
            { say: "It lives with you now.", back: `Yes. I know. That’s what they do. They take up with whoever’s in the room. *Click, but only the one bead, there and back.* I thought about keeping quiet. So as not to rub him out. I lasted an hour. It looked so lonely.` },
            { say: "Then say it back to it.", back: `Say what, ‘Have you eaten’? In his... I can’t do his voice. *She tries, with her chin down, gruff, to the rock in front of her. It’s nothing like. It’s good enough that she stops working.* Oh. He said it going up at the end. I’d forgotten that he went up.` },
          ],
        },
        {
          line: `There’s a boy who sweeps for us, all elbows, he never goes home when he’s told. I was at the ledgers last night and I heard it say, ‘Have you eaten?’ He said no. It wasn’t Father’s voice. I looked up. It was mine, Sect Master. It’s been getting it from ME.`,
          replies: [
            { say: "Do you say it that often?", back: `Apparently! To clerks. To the Meng twins. I said it to a bailiff. *She’s gone pink.* I’ve been running a hard, cold house for ten years, and I’m told I was at it the entire time.` },
            { say: "Does it go up at the end?", back: `*She has to think. She says it under her breath, twice.* It does. It goes up. *And then she’s very busy for a while with a rock that doesn’t need it.*` },
            { say: "And had the boy eaten?", back: `He has now. He’s got a corner. He and the bird play cards on Fridays. It cheats. It says ‘Whose deal is it?’ when it knows perfectly well. *She holds something out to you, wrapped in a cloth.* Have you? Go on, it’s only a bun.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Look at that streak. That’s eleven generations of somebody’s school fees, and it’s been sitting under a goat.`,
    `Tap it. Now tap that one. Hear the difference? The second one’s lying about its age.`,
    `I love it down here. Nobody’s marked anything up yet.`,
    `Father brought me down one of these at six. He said that everything I’d ever sell began with a man in the dark with a sore back. Pass the water.`,
    `Forty swings, one chip. *Click.* If a client worked out what this comes to by the hour they’d either laugh or cry. I do both. I alternate.`,
    `That’s fool’s gold. I’ve a soft spot for it. It’s doing its best.`,
  ],
  crafts: {
    foraging: `Free! It’s just growing here, free! I keep looking round for the owner. I’m going to leave a coin under that leaf, I can’t help it.`,
    hunting: `He’s seen us. No, I’m not whispering, I’m negotiating. He looks to me like a reasonable stag. Oh. He’s walked out.`,
    cooking: `It says ‘season to taste’. Whose? By when? I’ve signed treaties with fewer holes in them. ...Give me that spoon. That’s worth sixty at least.`,
    alchemy: `One pinch, eleven silver. Don’t breathe on it. I’ve seen a man sneeze away a dowry.`,
    scribing: `Lovely. Leave a wider margin, though. That’s where the lawyers go.`,
    fishing: `Father’s rod. He never caught a thing with it. He said it wasn’t that sort of rod. I used to think that was a joke about the rod.`,
    farming: `You put in one, and you get back forty, in four months, from MUD. Why does anybody do anything else? What’s that? Weather? What’s it charge?`,
    forging: `You could get two hundred for that. I’ll give you... no. Finish it first. I got as far as opening my mouth, Sect Master. I’m improving.`,
    logging: `That’s a two-hundred-year-old tree and you’ve asked it for a chair. Look it in the eye while you’re doing it, at least.`,
  },
  find: [
    `Don’t move. Don’t smile. If anyone comes past, it’s a turnip. *She’s breathing through her nose.* Oh, it’s GORGEOUS.`,
    `I’ve sold one of those. ONE. I had to lie down after. Let me hold it. I’ll give it back. I’ll probably give it back.`,
    `*The beads are going like hail.* I can’t... there aren’t enough beads. You’ve done it on the floor of a ditch, in those trousers.`,
  ],
  level: [
    `Noted: quality up, waste down. And you’ve stopped sticking your tongue out. I’ll miss that.`,
    `I’d have to charge more for you now. I’m not charging for you. It’s an expression. Isn’t it?`,
    `You’ve appreciated. *She hears it, and goes on doggedly.* I mean in value. I mean both. Carry on.`,
  ],
  late: [
    `It’s past eleven. The office has shut, the lamps are on my own account. Another hour, {name}? I’m not counting. I’ve sat on the abacus.`,
    `Your hands are cold. Swap gloves. Mine are lined with something extinct.`,
    `I do my best sums at this hour, and none of them come out. It’s your fault. You’ve got soot on your ear.`,
  ],
  early: [
    `Morning! I’ve sold two warehouses and had a bun. This one’s yours. It’s still warm, I had it in my sleeve.`,
    `The market opens in an hour. I’ve told it to wait. It’s never been told that before. I think it liked it.`,
  ],
};
