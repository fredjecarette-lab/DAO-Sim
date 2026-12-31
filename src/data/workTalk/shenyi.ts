import type { WorkWords } from "./types";

// Shen Yi at work beside you: she reports, she enquires, and now and then she forgets to.
export const WORK_TALK_SHENYI: WorkWords = {
  id: "shenyi",
  threads: [
    {
      id: "shenyi_papers",
      title: "Two wrong papers",
      parts: [
        {
          line: `This one set her class a test of twenty questions. Two of the pupils have handed in the same paper. It’s the same to a word. And all twenty of the answers are wrong, Sovereign. This one has never come across it. Who would copy from somebody who’s always wrong?`,
          replies: [
            { say: "Sit them far apart.", back: `This one had thought of that. One by the door, then, and one by the stove, and two tall boys in between. *She plans it, moving pebbles about.* If they still match then it will have to be sorcery. She rather hopes for sorcery.` },
            { say: "Ask them.", back: `Directly? *She considers it as others might consider jumping off a roof.* They’ll be frightened of her. This one was asked things directly, at that age. She will do it sitting down, and with something in her mouth. A bun.` },
            { say: "Read what they wrote.", back: `She’s only marked it. Read it? *A pause.* “What is the first duty of a judge?” They’ve put, “To have had breakfast.” ...This one gave it no marks. She’ll go back and look at that.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `They sat at opposite ends of the hall. The papers match. There was not a glance; this one watched them so hard that she got a headache. One of them, Little Quince, had ink on her chin. The other, Oat, had no ink on her anywhere. This one ought to have seen it then.`,
              `This one asked, with a bun. Little Quince went red, and said that she did it. Then Oat went white, and said that SHE did it. They both cried, and this one had her mouth full. She has learned nothing except that each would hang for the other.`,
              `This one has read all twenty, twice. They’re wrong, and they’re good. “What is owed to a thief?” “His side of it.” And then she noticed that it was all in one hand, Sovereign. Both papers. Little Quince wrote them. Oat didn’t so much as pick up her brush.`,
            ],
          },
          replies: [
            { say: "Oat can’t write.", back: `*The work stops altogether.* She’s been in this one’s class since the spring. She says the rules by heart, all forty-one of them. This one gave her a ribbon for it. She thought that the child was being modest about the blackboard.` },
            { say: "Then whose answers are they?", back: `That’s what this one should like to know. Quince can write, but she has no opinions; she collects beetles. And somebody in the third row thinks that the first duty of a judge is breakfast.` },
          ],
        },
        {
          line: `It’s Oat. She is a carter’s girl, and she can’t read a word. Little Quince writes down what she says, on both papers, so that nobody will notice. They’ve been doing it since the spring. Oat had asked that this one shouldn’t be told. She said, “She’d be disappointed. She irons her SLEEVES.”`,
          replies: [
            { say: "Oh dear.", back: `This one went home and looked at her sleeves. *She has rolled them to the elbow today. One’s higher than the other, and it’s plainly costing her something.* She has always believed that they were a kindness to people.` },
            { say: "What will you do?", back: `Oat’s to come to this one’s door after lamps-out, twice in the week, and we shall do letters, and nobody will know. She arrived last night in a hat, with the brim pulled down. We got as far as “ox”.` },
            { say: "She’s your best pupil.", back: `She is. She’s far better than this one was. *She says it with something like alarm.* This one had every answer right, for thirteen years, and never once had breakfast in any of them.` },
          ],
        },
        {
          line: `It’s all come out. Last night this one opened the door to Oat, and behind Oat was Quince, with a beetle. Behind Quince were nine more in hats. It seems that a third of the class can’t read. Each of them had thought that it was only her. They’d been passing one another on the stairs in the dark for a month.`,
          replies: [
            { say: "Did you have enough chairs?", back: `They sat on the bed. All eleven. This one stood at her own wall, with the lamp, and pointed. *She’s glowing.* At the end Oat read out a whole line. It was off a biscuit tin. She was cheered. Somebody from downstairs came to complain, and he stayed for “horse”.` },
            { say: "What about the test?", back: `This one has set another. There’s one question. “What did your teacher get wrong?” They may answer aloud. She has allowed an hour. *Under her breath.* She has been told that it may run over.` },
          ],
        },
      ],
    },
    {
      id: "shenyi_mitten",
      title: "The red mitten",
      parts: [
        {
          line: `This one has found a mitten. It’s red, and small, and it was on the rail of the cloud-steps this morning. Somebody has one cold hand, Sovereign. She has been thinking about it all through drill. How does one trace an owner?`,
          replies: [
            { say: "Put up a notice.", back: `“Found: one mitten. The owner will be asked to describe it.” *She stops.* That’s suspicious of them. “The owner needn’t describe it.” But then anyone could come. *She’ll be at this until supper.*` },
            { say: "Ask at every door.", back: `All of them? There are nine hundred. *You see her straighten.* She’ll begin at the bottom, where it’s coldest. This one will say good morning first. She’s been told that it helps, and that she tends to leave it until the end.` },
            { say: "Leave it on the rail.", back: `And if it should snow? This one will leave it there, then, and stand near to it. *A silence.* Would that alarm them? She could stand near to it behind something.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `The notice has been a success, in a way. Nobody has come for the mitten. But fourteen people came to say that they’d also got one, and could this one take it in? She now has fifteen. They’re all lefts.`,
              `This one has asked at three hundred doors. Nobody owns it. But everybody has one of their own, Sovereign. They fetch it out of a drawer, and they say, “I’ve only the one, I don’t know why I keep it.” She was given most of them. She has fourteen. They’re all lefts.`,
              `This one watched the rail all night from behind the water butt. No one came for it. But at dawn there was a second one next to it, a green one, and then a brown. People had supposed that that was what the rail was for. There are fifteen. They’re all lefts.`,
            ],
          },
          replies: [
            { say: "Where do the rights go?", back: `The night porter believes that there’s a place. *She lowers her voice.* This one told him that that was superstition. Then she went back to her room, and counted her stockings. She’d like to withdraw the remark.` },
            { say: "Pair them up as they are.", back: `A red with a green? *She goes on for a bit in silence.* It would be warm. There’s nothing whatever against it. This one has just looked, inside her head, for the rule, and there was only a sort of draught where it should have been.` },
          ],
        },
        {
          line: `This one sat down on the cloud-steps with the box, and gave them out in twos. There’s a queue every morning. You can see people all over the mountain with one hand of each colour. Two of the kitchen boys got halves of the same pair, and have had to become friends. But nobody has come for the red one.`,
          replies: [
            { say: "Keep it for yourself.", back: `It goes on as far as this one’s second knuckle. *She has plainly tried it.* She’s hung it by the window. When somebody comes past with one hand in a pocket she gets up to look.` },
            { say: "Somebody will miss it soon.", back: `That’s what worries her. If they’d missed it they would have come. So either they’re too shy, or else they have been told off for it, and are saying nothing. This one knows that type of child. This one would have been sick over it.` },
            { say: "It might be yours.", back: `This one never had a red one. They were white. *She works on, and then she says, much too lightly:* It’s about the size, though. It’s about the size that it would have been.` },
          ],
        },
        {
          line: `She has found him! He’s four, and he belongs to the stables. He stopped in front of this one’s window, and pointed, and roared. He said, “You TOOK it!” This one said that she’d found it lying on the rail. And he said, “I PUT it there. The post was cold.”`,
          replies: [
            { say: "The post was cold.", back: `It was. This one went and felt it. *Her voice isn’t at all steady.* All that asking, and she never thought to enquire of the post. We put it back together. He did the thumb. Then he showed her which of the others were cold.` },
            { say: "And his own hand?", back: `He keeps that one in his mouth. He had it all worked out. *She holds her two hands up to you: one brown mitten, one green.* This one has been round with him since lunch. There are forty posts, Sovereign. We’re going to need more lefts.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Rod at the angle of a salute, wrist loose. This one’s wrist was not loose until last summer. She remembers the day.`,
    `There’s a bite. She’s not going to stand up. She’s not going to announce it. *Very quietly:* There’s a BITE.`,
    `He has bent the hook and gone. This one bows to him. It was his river.`,
    `A crane is standing behind you, Sovereign. He has been there for some time. He would like it known that he’s only looking.`,
    `This one used to count the casts. She’s stopped. She found that she had been counting the times that you laughed as well.`,
    `That one is under the measure, so back he goes. This one tells each of them to be more careful, and it has never once been the same fish. She thinks.`,
  ],
  crafts: {
    mining: `This one strikes on the breath out. There’s a good deal of rock in her hair. Is there meant to be?`,
    logging: `She bowed to the tree, and it fell the other way. This one takes that as a courtesy.`,
    forging: `Yan Ming told this one to stop being polite to it. She has hit it quite rudely now, and it’s much better.`,
    alchemy: `The recipe says “a little”. A little what? A little to whom? This one has written to the author.`,
    cooking: `She’s peeled these as she would wish to be peeled. No. That came out wrong. They’re very even, though.`,
    farming: `Farmer Li’s widow said, “Don’t dig as though it had done something to you.” So this one is trying to dig as though they’d been introduced.`,
    hunting: `This one gives them to the count of three. It’s not in any manual. The hares have begun to rely on it.`,
    foraging: `This is sorrel. One may simply eat it, here, standing up, without a plate. *She does. She looks round for the consequences.*`,
    scribing: `It’s the last stroke that wobbles, each time. This one used to tear them up. Now she lets it have its say.`,
  },
  find: [
    `Sovereign! Look! *She has seized your arm.* This one begs its pardon. The arm’s. But LOOK.`,
    `This is rare, and it’s beautiful, and nobody had assigned it to us. She will never get used to that part.`,
  ],
  level: [
    `You’ve improved. This one saw the very stroke at which it happened. She’d like to have it framed.`,
    `That was excellent, and this one said so at once. She used to keep such things for the quarterly report.`,
  ],
  late: [
    `It’s past lamps-out. Being up was number fourteen. This one finds that it’s even better with somebody.`,
    `This one isn’t tired. *She has leaned the tool against the wall, and herself against the tool.* She’s merely upright in a different way.`,
  ],
  early: [
    `Good morning. This one has been up since the fourth bell, but she stayed in bed on purpose for a quarter of an hour. She just lay there!`,
    `The sun isn’t over the cloud yet. We’ve got here before it. This one feels that we ought to look busy.`,
  ],
};
