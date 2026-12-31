import type { WorkWords } from "./types";

// Saintess Xing Lan at work beside you: she knows the Latin for everything, so to speak, and has never touched any of it.
export const WORK_TALK_XINGLAN: WorkWords = {
  id: "xinglan",
  threads: [
    {
      id: "xinglan_fraud",
      title: "Madam Zhu, Seer",
      parts: [
        {
          line: `There’s a fortune-teller in the Citadel, behind the fish market. Madam Zhu. She’s a complete fraud, Sect Master! She told me that I’d marry a man with a boat! I’ve been back four times. I go in a shawl.`,
          replies: [
            { say: "You go for fun?", back: `She was WRONG! She looked me straight in the eye, and she was wrong, and it cost four coppers! I’ve been right for five hundred years, and nobody ever once came back for more.` },
            { say: "I could get a boat.", back: `You mustn’t! You’d ruin her! *She thinks about it, and goes slightly pink.* What kind of a boat?` },
            { say: "Somebody ought to stop her.", back: `Stop her? She told the eel man that his mother’s proud of him. He went out of there about a foot taller. *She lowers her voice.* His mother’s an absolute horror. I looked her up.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I went to be told something wrong again, and it was shut. There’s a board across. The eel man says that Madam Zhu’s given up. One of her fortunes has come TRUE, Sect Master, and she’s hiding under the bed.`,
              `I told Madam Zhu that you’d offered to get a boat. She went as white as milk! Then she put the board up. It seems that one of hers came true last week as well, and she’s under the bed, and won’t come out.`,
              `Well, somebody’s stopped her. It wasn’t me! One of Madam Zhu’s fortunes has come TRUE. She’s put the board up, and she’s hiding under the bed. The eel man’s been pushing eels through the letter flap.`,
            ],
          },
          replies: [
            { say: "What came true?", back: `She told a carter to beware of a white horse. She tells everyone that. And a sack of flour burst over his old brown one, and it backed on to his foot. *She’s trying very hard to be sorry.* It’s only a toe.` },
            { say: "That would frighten anybody.", back: `It would, wouldn’t it? I was four. I said that it was going to rain on the wedding, and it did, and nobody would sit next to me. *She’s stopped working.* I know just what’s under that bed. I’d better go back.` },
          ],
        },
        {
          line: `I got under the bed with her. There’s quite a lot of room. I said that I’d had some experience in that line, and that it passes off. She said, “What if it’s a GIFT?” She was shaking, poor thing. I held her slipper.`,
          replies: [
            { say: "What did you tell her?", back: `That it was a coincidence. I said that I’d know. She said, “How would you know, dear?” and I had to say that I’d read a good deal. She patted my hand. She told me that I should get out more.` },
            { say: "Did she come out?", back: `Only as far as the knees. But her customers can’t wait, there are nine of them, and one’s got a wedding on Friday. *She clears her throat.* So I’ve said that I’ll sit in for her. Just for the week. How hard can it be to be WRONG?` },
          ],
        },
        {
          line: `It’s awful! I can’t do it! A girl sat down and said, “Will he write?” and I KNEW if I so much as blinked I’d have it. So I kept my eyes open. For twenty minutes. She thought that I was having a fit.`,
          replies: [
            { say: "What did you say to her?", back: `“Write to him yourself.” It just fell out! She looked at me as if I’d hit her with a fish. Then she asked to borrow a pen. *Slowly.* I don’t think that was a fortune. I took the four coppers, though.` },
            { say: "You could just guess.", back: `I tried it! I told a man that he’d meet a tall stranger, and he said, “When?” and I said I hadn’t the FAINTEST idea, and I laughed, and I couldn’t stop. He gave me a tip. He said it was a tonic.` },
            { say: "Shall I sit in with you?", back: `You’d loom. *She thinks it over.* You could be the crow. She’s got a stuffed crow, and people like to have something to look at while they’re deciding what to ask. You’ve got very good eyebrows for it.` },
          ],
        },
        {
          line: `Madam Zhu’s back in business. I went in my shawl, and I put down my four coppers, and she took hold of my hand, and she looked at it for ages. And she said, “I’ve no idea, dear. You look well, though.” And she gave me the money BACK.`,
          replies: [
            { say: "She knows who you are.", back: `She’s known since the first day! I had my good shoes on. She’d told Heaven’s Daughter that she’d marry a man with a boat, and she’d thought, well, somebody ought to tell that girl something silly. *She has to put down what she’s holding.* I’m going again on Tuesday.` },
            { say: "That’s a real fortune.", back: `It’s the best one I ever had, and I’ve had them off comets. *She has got the four coppers in her glove; you can hear them.* I do look well, don’t I? I went and checked, in a spoon.` },
            { say: "And the boat?", back: `She’s standing by it. She says, give it time. *She doesn’t look round, and she’s working rather fast.* There’s a man down on the south shore who’s got one for sale. It’s green. I only mention it.` },
          ],
        },
      ],
    },
    {
      id: "xinglan_hats",
      title: "The Day of the Two Hats",
      parts: [
        {
          line: `Archivist Lian’s been clearing out a cupboard, and she’s found a prophecy of mine that never came true. I was nine. “On the day of the two hats, a man will sit in the wrong chair, and it will be all right.” I don’t remember it at ALL.`,
          replies: [
            { say: "What will be all right?", back: `It doesn’t say! That’s what’s so good about it! There’s “it”, and it’s going to be all right, and I’ve no more notion than you have. *She hugs her basket.* I’ve read it about forty times.` },
            { say: "Which man? Which chair?", back: `I’ve started on the chairs. There are six hundred and twelve. I’ve been going round looking at them, and they’ve all begun to seem a bit guilty.` },
            { say: "So nobody look at any hats.", back: `Too late. I saw one on the way here. It was only the one. My heart nearly stopped! It was on a scarecrow, Sect Master. I stood there waiting for it to do something.` },
          ],
        },
        {
          line: `It’s got out. The whole Court’s looking for two hats. Star-Maiden Rou’s taking bets, and Cook Wan won’t let anyone sit down. And this morning Elder Gan came in to breakfast wearing his hat, and he was CARRYING another one.`,
          replies: [
            { say: "And did he sit down?", back: `He couldn’t! There wasn’t a chair free, everyone had got hold of one. A hundred and forty people, not breathing, watching that man eat an egg standing up. He said it was the first time that anybody’d listened to him.` },
            { say: "Whose was the other hat?", back: `Heng’s! He’d left it in the rain. Elder Gan was taking it back to him. He hasn’t spoken to Heng since the window, and he’d gone out of his way in the wet with the man’s hat. *She frowns.* That isn’t what I was looking at, at the time.` },
            { say: "You’re enjoying this.", back: `I haven’t slept! I lie there, thinking, what if it’s a small hat? What if it’s a very small hat, and it’s already been? *She’s radiant.* It’s dreadful. I hope that it never comes true.` },
          ],
        },
        {
          line: `I asked Mo Qing about it. He taught me when I was nine, so he’d know. He said, “Ah,” and then he polished his cane for a bit. He’s hiding something. He’s got a special face for it, and he thinks that I can’t tell, because he can’t see it.`,
          replies: [
            { say: "What do you think he knows?", back: `Something about that week. I looked it up. There’s a gap in the lesson book, three days, and it only says “Saintess indisposed”. I wasn’t indisposed! I was never let be indisposed.` },
            { say: "Tickle it out of him.", back: `He’s seven hundred years old! *A pause.* He IS, though. Just under the arm. I found out by accident, when I was seven, and he made me swear on the Pole Star. Forget that I said so.` },
          ],
        },
        {
          line: `I made it up! He’s told me! I was nine, and I’d seen something for the elders, a real one, a bad one, and I wouldn’t say it. So I shut my eyes, and I put on the voice, and I did them the hats instead. And Mo Qing filed it, and he never said a word.`,
          replies: [
            { say: "What was the real one?", back: `He asked if I wanted to know. I thought about it the whole way down the stairs. *She shakes her head.* She didn’t want to tell anybody, and she had her reasons. She was nine, but she wasn’t stupid.` },
            { say: "You lied to the elders? At nine?", back: `With a straight face! TWO HATS! I’m so proud of her that I could burst. I thought that I’d never done one single naughty thing until I met you. I’m going to have to tell the lamp-boy.` },
            { say: "“It will be all right.”", back: `Yes. *She’s busy with a knot.* I expect that she wanted somebody to say it. There wasn’t anybody, so she did it herself, in the big voice. I rather wish that I could go back and give her a bun.` },
          ],
        },
        {
          line: {
            by: 3,
            say: [
              `It’s HAPPENED, though! I’d made it up, and it’s happened anyway! It snowed, so I’d had Heng fetched over to supper, and he came with one hat on top of the other. He can’t see much without his spectacles. And he sat down in the wrong chair. It was next to mine.`,
              `I told the lamp-boy that it was all a fib. And that same night it HAPPENED! It snowed, so I’d had Heng fetched over to supper, and he came with one hat on top of the other. He can’t see much without his spectacles. And he sat down in the wrong chair. It was next to mine.`,
              `I had them put a bun by the prophecy, in the glass case. And that night it HAPPENED! It snowed, so I’d had Heng fetched over to supper, and he came with one hat on top of the other. He can’t see much without his spectacles. And he sat down in the wrong chair. It was next to mine.`,
            ],
          },
          replies: [
            { say: "What did you do?", back: `Nobody’s ever seen a dining hall so quiet. He found out where he was, and he began to get up again. And I said, “You’ll want the salt,” and I pushed it over. *She looks at her hand, the one that did it.* So he stayed there, and had his soup.` },
            { say: "Was it all right?", back: `It was turnip. *She’s quiet for a bit.* It was a man eating turnip soup with two hats on, and nobody told him about the hats. I kept waiting for the “all right” to come. And then it was pudding, and I’d stopped waiting.` },
          ],
        },
      ],
    },
  ],
  own: [
    `I know the name of this one, and its cousins, and what it did in the war. Nobody told me that it had a SMELL. Come here, put your face in it.`,
    `It says to gather it by moonlight, in silence, barefoot. I’ve done it by daylight, talking, in boots, and it doesn’t seem to mind.`,
    `Is this a weed? How do they decide? Is there a meeting?`,
    `Something’s eaten half of this leaf. Look, right round the edge, like a person with a biscuit. I’m leaving it the other half.`,
    `I pulled, and it pulled BACK. *She’s sitting down rather suddenly, with a root in each hand and moss on her nose.* I’d like to do that again.`,
  ],
  crafts: {
    mining: `I’ve spent my whole life under the stars, and it turns out that they’ve some down here as well. Hold the lamp still. That one just winked.`,
    logging: `It’s two hundred and eleven. I counted the rings. It had a very bad year when I was three hundred and six. So did I, now that I think of it.`,
    hunting: `I stepped on a twig. I stepped on it on purpose. He had such a nice face, Sect Master, and he was only having his lunch.`,
    fishing: `So you put the string in, and then you don’t know what’s down there, and then you just SIT? And it’s allowed? Why did nobody tell me about this?`,
    farming: `I’ve planted eleven, and I’ve given them all names, so now I can’t thin them out. Whoever invented thinning never had to look one in the face.`,
    alchemy: `The book says “a pinch”. Whose? I’ve got small hands. You’ve got hands like shovels. Somebody ought to have been exact about this.`,
    forging: `I like the part where it goes hiss. Could we do that again? Could we do one that’s ONLY hiss?`,
    cooking: `I’ve chopped it into perfect cubes, and Cook Wan says that the soup won’t notice. I’ve told her that I will.`,
    scribing: `You’ve got ink on your chin. No, leave it. I’ve been looking at it for an hour, and I’m not even slightly tired of it.`,
  },
  find: [
    `STOP! Don’t breathe! Don’t move your boot! ...Do you know what that is? Neither do I! Isn’t it LOVELY?`,
    `I didn’t see it coming! I want that written down. I was standing right here, I was looking the other way, and I’d no idea at all.`,
    `There’ve been nine of those in the whole of history, Sect Master, and people wept. And you’ve got yours in with the sandwiches.`,
  ],
  level: [
    `You didn’t even look, just then. Your hands went and did it by themselves! Do it again. I wasn’t ready.`,
    `You’re better at this than you were on Tuesday. I can prove it, I’ve got a chart. The dip in the middle is where I was talking.`,
    `Oh, WELL done! *She has kissed her own fingers and clapped them on your forehead before she’s thought about it.* That’s for the wrist.`,
  ],
  late: [
    `It’s so late that it’s nearly early. I used to read through this part of the night. I’d no idea that it had owls.`,
    `Lean on me for a bit. Go on. I’m only little, but I’ve been propping up the sky for ages.`,
  ],
  early: [
    `I walked here with my eyes shut, holding on to your sleeve. Have we started? Was I good?`,
    `Look, there’s one left. *She points with her whole arm at the last pale star.* It’s stayed up to see who else would. Good morning!`,
  ],
};
