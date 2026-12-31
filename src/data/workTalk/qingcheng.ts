import type { WorkWords } from "./types";

// Gu Qingcheng at work beside you: she brings a stool, a parasol and nine years of accounts, and ends with her sleeves wet.
export const WORK_TALK_QINGCHENG: WorkWords = {
  id: "qingcheng",
  threads: [
    {
      id: "qingcheng_spy",
      title: "The bad spy",
      parts: [
        {
          line: `We’re being watched. Don’t look round. The third pine, behind a fan. He’s from the Lantern House, it’s his first posting, and it’s a very large fan. I’m mortified for him.`,
          replies: [
            { say: "Shall I see him off?", back: `I’ll do it. It’s kinder from another professional. *She folds back her cuffs, and then doesn’t go.* He’s dropped his pencil. Let him find his pencil first.` },
            { say: "Send him over some tea.", back: `Tea. *She’s torn.* If he has been taught anything at all, he’ll pour it into the bushes. I should like to know. With honey, do you think? He looks like honey.` },
            { say: "Give him something to report.", back: `A morsel. Yes. Something about grain. *She raises her voice by exactly the right amount.* “As I was saying, my lord, the BARLEY.” ...He’s written it on his hand. Oh, dear heaven.` },
          ],
        },
        {
          line: { by: 0, say: [
            `I went to see that young man off, and he’d fainted. They dock his supper if the report is late. I had him carried into the shade. Then I read the report. “Subject walked about. Subject very elegant.” It’s two lines, my lord, and one of them is a compliment.`,
            `He drank the tea! All of it! I stood there and watched him do it. And then he brought me back the cup, washed, and thanked me, and went and hid again. I’ve seen his report. “Subject kind.” I’ll never work again.`,
            `He washed his hands before dinner, and lost the barley. So he came and asked me. He came out from behind the fan and said, “Excuse me, was it barley or rye?” I told him barley, my lord. I spelled it.`,
          ] },
          replies: [
            { say: "They’ll dismiss him.", back: `At the month’s end, unless he has a success. He’s a mother in Willow Ferry, and a cough. I didn’t enquire. He told me. He tells everyone. He’s the only spy in the Metropolis that people confide in by accident.` },
            { say: "You’re fond of him.", back: `He’s an affront to the profession. *She has moved her parasol, so that it shades the third pine.* It’s a matter of sightlines.` },
          ],
        },
        {
          line: `I’ve begun correcting his reports. I can’t help it. I took out “sort of” in eleven places. The Lantern House has written to say that he’s made remarkable progress, and could he say how it was done?`,
          replies: [
            { say: "You’re spying on yourself.", back: `And at a very high standard. I learned two things about my movements that I hadn’t noticed. I’ve changed my route home. He’s been told the new one, so that he isn’t late.` },
            { say: "Do you leave anything in?", back: `One line. I meant to strike it out. “At six o’clock subject looks at the road until the Sect Master comes up it. Then subject picks up a book.” *She’s busy with a knot.* It’s well observed. I couldn’t improve on it. It’s the only thing he’s got right.` },
            { say: "They’ll promote him.", back: `They have. He’s to train the new ones. He came to me quite white. “What do I SAY to them, madam?” So now there are six fans in the third pine, and I’m teaching on Wednesdays.` },
          ],
        },
        {
          line: `My spy has resigned. He came to the front door, by daylight, and gave me the fan as a keepsake. I’d never seen the right side of it. He paints them, my lord. He’s been painting it the whole time that he was supposed to be watching me.`,
          replies: [
            { say: "What’s on it?", back: `A road, and a pine. A woman under it, laughing with her mouth open. I said I’d no recollection of any such thing, and he said, “Tuesday, madam. When his lordship sat in the stream.” *She has it in her sleeve. She doesn’t offer to show you.*` },
            { say: "Then he was watching.", back: `Better than anybody I ever trained. They’d taught him to look for what people hide. He kept seeing the rest. *A pause.* I’ve bought him a shop. A very small one. It faces mine. I’ll know if he skips his supper.` },
          ],
        },
      ],
    },
    {
      id: "qingcheng_stall",
      title: "Minding the stall",
      parts: [
        {
          line: `The old man at the noodle stall has a daughter lying in, two valleys off. It’s her first. He’s asked me to mind the stall. Me, my lord. “You’ve a face like a shut cupboard, Skinny. Nobody’ll try it on.”`,
          replies: [
            { say: "Can you make noodles?", back: `I’ve watched him do it for nine years, from the end stool. I know his left hand by heart. *She holds up her own, doubtfully.* It was only when he’d gone round the corner that I saw that I’d never once looked at the right.` },
            { say: "What did you charge him?", back: `Nothing. I’d opened my mouth to say it. A consideration, a term, a small lien on the kettle. And he patted my face, my lord, with flour on his hand, and got on the cart.` },
          ],
        },
        {
          line: `The first day. I sold nine bowls and received two confessions. I didn’t ask! They sit down, they look at me, and they put down the spoon. A porter has told me that he’s married in both valleys.`,
          replies: [
            { say: "What did you do?", back: `I gave him his change, and the address of a very good clerk. And an egg. I don’t know why the egg. He looked like a man who needed something to hold.` },
            { say: "It’s the cupboard face.", back: `So I’ve concluded. The old man just says “Eh?” and they tell him about the weather. I’ve been practising it. “Eh?” *It comes out like a cross-examination.* You see? You were about to own up to something.` },
            { say: "How were the noodles?", back: `Correct. A child said so. “They’re very correct.” She left half. I’ve thought about it more than I thought about the fall of the last Chancellor.` },
          ],
        },
        {
          line: `I’ve audited the stall. I couldn’t stop myself. He gives away one bowl in five, there’s a row of pegs with no names on them, and he has never lost a copper. I was up half the night. Then I found out who’s been paying for it.`,
          replies: [
            { say: "Who?", back: `I am. I’ve been charged DOUBLE. For nine years, my lord! I! I taught the salt guild to pad a bill! He looked at my shoes, the first night, and he’s been feeding every beggar on the lower bridge out of my change. *She’s glowing.* It’s magnificent work.` },
            { say: "You’ll have it out with him.", back: `I’ll do no such thing. I’ll go on sitting there and looking stupid. Do you know what it’s worth, to have been robbed so well, by somebody who tucked a napkin in your collar while he did it?` },
          ],
        },
        {
          line: `He’s back. It’s a girl, and she’s furious about it. He looked in the till, and then he looked at me, and his face fell. “Skinny,” he said. “What’s this?” I’d made a profit. He was dreadfully upset.`,
          replies: [
            { say: "Give it away, then.", back: `So we did. We stood at the end of the bridge until dark, the two of us, stopping people. Do you know how hard it is to give a man noodles? They want to know what’s wrong with them. He says that I’ve got to work on my “Eh?”` },
            { say: "What have they called her?", back: `They haven’t. He says there’s no hurry, she’ll let them know. In the meantime she’s “Podge”. *She re-pins something that was straight.* He told her about me, he says. He said, “There’s a Skinny, too. She’s got the end stool.” As though it were hereditary.` },
            { say: "Will he pay you?", back: `He has. A bowl, with everything, on the house. I ate it. Then he charged me for the egg. *With deep content.* Double.` },
          ],
        },
      ],
    },
  ],
  own: [
    `You press too hard on the third stroke, my lord. So do I. I’m told that it’s from being in earnest.`,
    `Listen to that nib. A dry pen sounds just like somebody trying a lock. I’ve been startled by my own shopping list.`,
    `I once knew a man who could forge anything but a full stop. They always caught him at the end of the sentence.`,
    `Leave the blot. A page with no mistakes in it is the first thing that any examiner looks at twice.`,
    `I’ve ruled this margin wider than is usual. I may wish to be rude in it later.`,
  ],
  crafts: {
    mining: `I’ve handled a great deal of buried wealth, but it was generally in somebody’s cellar, and one bribed the butler.`,
    logging: `I’ll hold the coat, and keep the tally, and shout. I’ve always wanted to shout. *She clears her throat.* “Timber.” ...I’ll work up to it.`,
    foraging: `That one’s edible, that one’s poisonous, and that one is very nearly the other. I’d trust it least. I know the type.`,
    hunting: `Eleven years of being followed have taught me this much: it’s behind the second tree, and it’s bored.`,
    fishing: `One sits still, says nothing, and lets the other party grow curious. I had no idea that this was a sport.`,
    cooking: `The book says “a pinch”. Whose? How is a kitchen run on such language? I’ve written to the author.`,
    alchemy: `I know eighteen poisons by the smell, my lord, so I’ll stand here, if I may, and simply enjoy the others.`,
    forging: `So that’s how a lock is made. I’ve only met them afterwards. I feel as though I were being introduced to the parents.`,
    farming: `Forty days for a cabbage. There’s no way of hurrying it, bribing it or reading its letters. I find that extraordinarily restful.`,
  },
  find: [
    `Put your hand over that. Now walk on, and talk about the weather. My lord, that’s worth a small bridge.`,
    `I’d have valued that at ninety. *She turns it to the light, and her breath catches.* I beg its pardon.`,
    `How very improper. A thing like that, lying about without a guard. Give it to me, I’ll be its companion.`,
  ],
  level: [
    `Your hand has changed. It’s surer on the turn. I’d have to forge you all over again. I’m delighted.`,
    `I’ve moved you to another column, my lord. No, I won’t say which. It’s further to the right, and the ink’s better.`,
    `You used to look at your fingers. You’ve stopped. I noticed because I haven’t.`,
  ],
  late: [
    `Nobody else is awake but the watch, and he’s one of mine. You may yawn, my lord. It won’t be written down.`,
    `This is the hour when I used to finish the day’s copying. I like it better with somebody else’s elbow in it.`,
  ],
  early: [
    `I’ve been up since four. It’s habit. The sky was a very expensive colour, and there wasn’t anyone to tell.`,
    `Tea first, then speech. *She pours yours before her own, and pretends that it was nearer.*`,
  ],
};
