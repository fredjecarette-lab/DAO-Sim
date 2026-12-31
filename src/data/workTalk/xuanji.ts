import type { WorkWords } from "./types";

// Matron Xuan Ji at work beside you: she has brought a flask, and a difficulty, and will get to the difficulty by and by.
export const WORK_TALK_XUANJI: WorkWords = {
  id: "xuanji",
  threads: [
    {
      id: "xuanji_letters",
      title: "Both sides of it",
      parts: [
        {
          line: `I’ve fallen out with myself, young man. By post. In the spring a miller asked me to write a letter for him, to the woman who keeps the dye-works. He can’t write. And a week later she came, very quietly, and asked me to answer it. SHE can’t, either.`,
          replies: [
            { say: "And you’ve been doing both.", back: `Since the plum blossom. I promised each of them that I’d never tell. I’m up to a dozen a side. *She tips the earth off her hands.* It was going beautifully. I’d quite lost my head over myself.` },
            { say: "What have you fallen out about?", back: `She was a little short with him over some blue cloth. So he was hurt, and he said something dignified about millstones. And I thought, well, I’M not writing first. That was nine days ago.` },
            { say: "You must tell them.", back: `I must, mustn’t I? *She does nothing at all about it for some minutes.* Only they each paid me. She brought plums. One can’t give back plums, once one’s eaten them.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `A dozen a side, and it’s got worse. In the ninth I’d put a sentence about the mill-race by moonlight. I was rather proud of it. She’s had it read to her so often that she’s got it by heart. She’s in love with a sentence. And it’s mine.`,
              `I wrote first. I was very gracious about the millstones. But the trouble’s worse than that. In the ninth letter I’d put a sentence about the mill-race by moonlight, and she’s had it read to her so often that she’s got it by heart. She’s in love with a sentence. And it’s mine.`,
              `I went to tell them, and I got as far as her gate. She was saying one of his letters over to the dye-vats. By heart. It’s a sentence of mine about the mill-race by moonlight, I was rather proud of it. She’s in love with a sentence, young man. I went home.`,
            ],
          },
          replies: [
            { say: "What does the miller really say?", back: `I ask him what he’d like to put. He turns his hat round four times, and says, “Tell her the flour’s good this week.” And I go home and turn that into the moon. I thought I was helping.` },
            { say: "Has he ever seen it by moonlight?", back: `He’s in bed by eight. They both are. *Her hands slow down in the soil.* I don’t know who it is that’s out by that river. Somebody is. She’s got a shawl on.` },
            { say: "Write a worse one.", back: `I tried. I put, “I am well.” She walked four miles to ask me if he was ill. *She sighs through her nose.* I’m too good at this. It’s a dreadful thing to be, at two in the morning, with only oneself to appreciate it.` },
          ],
        },
        {
          line: `I’ve done it. I wrote down exactly what he said, not a word more. “The flour’s good this week. I have mended the step. Mind it when you come.” I felt as if I’d sent her out in her petticoat. Three lines, after twelve pages of moon.`,
          replies: [
            { say: "What did she answer?", back: `She sat there with it on her knee, and I thought, that’s done it. Then she said, “He’s mended the step.” She’d caught her foot on it last autumn. In front of him. She’s never told a soul. *Quietly.* I’d written twelve letters for that man, and I’d never thought to ask him about a step.` },
            { say: "It’s better than the moon.", back: `It is. It’s galling. *She pulls up a weed with more force than it needs.* Two hundred years of being good with words, and I’ve been beaten hollow by a man with a hammer.` },
          ],
        },
        {
          line: `They’ve met. On the bridge, on market day. I just happened to be there, behind a cabbage stall. Forty minutes, young man, and neither of them opened their mouth. And then he said, “You write a lovely letter.” And she said, “So do you.”`,
          replies: [
            { say: "Oh, no.", back: `“I don’t,” said he. “I can’t.” “Nor can I,” she said. And they looked at each other. And then the two of them turned round, both together, like cows, and looked straight at the cabbages.` },
            { say: "What did you do?", back: `I bought one. I didn’t know what else to do with my hands. I’ve got it at home. It’s enormous. I can’t bring myself to cook it, it knows too much.` },
          ],
        },
        {
          line: `They brought them all back to me this morning, the whole bundle, both sides, tied up in blue. They’d had the schoolmaster read them out in order. And the miller turned his hat round, and he said, “We think that these are yours, Matron. We don’t know who she is. But she wants somebody to walk by the river with, of an evening.”`,
          replies: [
            { say: "And does she?", back: `*She takes a long time over a very small seedling.* I told them that it was only a manner of speaking. And the dyer patted my hand, and said, “Yes, dear.” I’ve been saying that to people for two hundred years. It’s awful.` },
            { say: "I’m free this evening.", back: `It’ll be damp. It’s all mud down there, there’s nothing whatever to look at, and I should have to find the shawl. *She has already looked at the sun, to see how long that is.* I’ve told you what it’s like by moonlight. I’d better find out if it’s true.` },
            { say: "What will the miller do now?", back: `Learn to write. They’ve both asked me. I’ve got them at the kitchen table on Thursdays, with their tongues out. Yesterday he did “step”, and she did “mind the”. *She sits back on her heels, and there’s earth on her nose.* I had to go and see to the onions.` },
          ],
        },
      ],
    },
    {
      id: "xuanji_cup",
      title: "The cup with no name",
      parts: [
        {
          line: `There’s a cup on my wall that isn’t mine, young man. On the end peg, by the draught. Every house has got its name on its own, and this one’s got nothing on it. I don’t know who hung it there. And in the mornings it’s warm.`,
          replies: [
            { say: "Fill it, and see.", back: `Mm. That’s what I’d do for a cat. *She thinks it over, and seems to like it.* Something plain. Not the good leaf, they’d know that they’d been noticed.` },
            { say: "Sit up and catch them.", back: `Behind my own screen, in the dark, at my age? *There’s a gleam.* I’d have to tell Elder Lu that I’d a headache. He’d want to measure it.` },
            { say: "Someone with no house to put.", back: `That’s what I thought. A foundling. But I know my foundlings, they can’t hang up a thing in the right place to save their lives. This one’s been hung very straight. *She frowns at her trowel.* It’s somebody who has stood in a line.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I left the pot out for our friend with the cup. In the morning it was empty, and washed, and turned over on a cloth to dry. And the yard had been swept. Every leaf! Elder Lu thought it was one of his clerks, and he’s given the poor boy a rise.`,
              `I sat up for our friend with the cup. I saw a lamp, very low, and a man’s back. He made tea from the old leaves, that had been thrown out. He drank it standing. And then he swept my yard, young man, end to end, and I sat behind that screen and didn’t say a word.`,
              `You were right that he’d stood in a line. I looked at the mud by the end peg. They’re army boots. They’ve been resoled four times, with string. He makes himself tea from the old leaves, that have been thrown out. And then he sweeps my yard, end to end, and goes.`,
            ],
          },
          replies: [
            { say: "What do his shoes say?", back: `I’ve told you, I don’t read leaves. I read shoes. *She has stopped smiling.* There’s a nail that the Alliance’s cobblers use. With a square head. He’s taken them all out, but it’s left the holes.` },
            { say: "He might be on the run.", back: `He might. People do run here, it’s the bamboo, they think that it won’t tell. *She presses down the soil round a stalk.* But one doesn’t sweep, on the run. One sweeps when one’s sorry.` },
          ],
        },
        {
          line: `I spoke to him. The man with the cup. I said, “You’ve missed a bit.” He dropped the broom. He’s called Ke Sheng, he’s twenty-one, and he looks like a plucked chicken. He was at my gate that night, young man. When they came for Song Heng. He held the lantern.`,
          replies: [
            { say: "What did you say to him?", back: `Nothing. I went indoors. I did the flowers. I’d done all the flowers in the house before I saw that I’d put them in without any water. *She goes on digging.* I didn’t tell him to go. I didn’t tell him that he could stay.` },
            { say: "Shall I send him away?", back: `No. *It’s very quick.* Thank you, my dear. If there’s any sending done, I’ll do it. I’ve only lately learned how. *After a while:* I don’t know yet. I’d like you to notice that. I’m always supposed to know.` },
            { say: "He was a boy.", back: `He was eighteen. I’ve told myself that. It’s perfectly true, and it doesn’t help in the least. *A clod breaks in her fist.* I keep on thinking what good care he took of the lantern.` },
          ],
        },
        {
          line: `I asked him why he’d come here, of all places. And he said that when they took my husband out, he was last through the arch, with that lantern, shaking, and I was standing there. And I said to him, “Mind the step, dear.” I don’t remember it. I don’t remember it at all.`,
          replies: [
            { say: "It sounds like you.", back: `Doesn’t it? *She laughs, and it isn’t altogether a laugh.* They were killing my husband, and I was worried that somebody might trip. He said he’s heard it every night for three years. He’d rather that I’d spat.` },
            { say: "You don’t owe him anything.", back: `No. I don’t. I’ve been turning that over like a coin. I’m not going to forgive him, just because I happen to be good at it. *She wipes her forehead and leaves a stripe of mud.* It might come. It might not. He’s to do the gutters, in the meantime.` },
          ],
        },
        {
          line: `He asked for a name on his cup. He didn’t want his own there, he said. He’d no right. He wanted to know if I’d put “Nobody”. So I got out the brush, and I looked at it for an hour. Go on. Guess what I put.`,
          replies: [
            { say: "“Mind the step.”", back: `*She puts down the trowel.* How did you... Well, yes. All round the rim. He turned it about and about, till he’d read it, and then he had to go and sweep something. *She finds her handkerchief, and offers it to you, and keeps it.* It’s staying on the end peg. In the draught. I’m not a saint.` },
            { say: "“Somebody.”", back: `I thought of that. It’s kinder. I put, “Mind the step,” all round the rim. He can make up his mind what I mean by it, and so can I. *She digs for a bit.* He’s moved the broom to the third flagstone, you know. He does that one twice. I never told him about it.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Not so deep. You’re planting it, young man, you aren’t hiding it from the tax collector.`,
    `I talk to the mint. It never listens. It’s the only thing here that doesn’t say “Yes, Matron”, and I’m devoted to it.`,
    `That one’s sulking. We’ll take no notice. If you fuss over a sulking plant, it does it again.`,
    `My father sold these by the pinch. He could tell you a root’s age by the smell of it, and he forgot my birthday every single year.`,
    `Mm. Listen. No, down there. That’s the sound of a slug who’s heard about my lettuces.`,
  ],
  crafts: {
    mining: `I’ve never seen why one should shout at a rock. Tap it, and wait, and have a cup of tea. It’s been there for a million years, it won’t be rushed by YOU.`,
    logging: `Ask it first. I know, I know. But Song Heng always did, and only one of them ever fell on him.`,
    fishing: `Oh, this is lovely. One sits by the water, and does nothing, and calls it work. I’ve been doing it for two hundred years without a rod.`,
    hunting: `I’ll stay behind this tree and disapprove. If it’s got young ones, young man, I’m going to cough.`,
    foraging: `You’ve walked past four. I’m not going to say which. I’m simply going to stand here, and look at that log.`,
    alchemy: `Shen Lian says I treat a cauldron like a teapot. Well, it’s got a lid and it’s got a temper. I don’t see where I’ve gone wrong.`,
    forging: `It’s very loud, isn’t it? Hand me the tongs. I once hit a bandit with a kettle, and I’ve always thought that there was more in it.`,
    scribing: `A little slower. You’re writing as if it’s a complaint. Let the brush get there first, and then go and see what it’s found.`,
    cooking: `I’m to stay on this side of the line. Xiu Yin drew it, in chalk. I may pass things, and I may be amusing.`,
  },
  find: [
    `Goodness. Put it in my basket, under the parsley, and don’t look pleased. We’ll have the whole village up here.`,
    `Well, well. Two hundred years I’ve walked past that spot with my nose in the air. Let me hold it for a moment. Mm. Hello, you.`,
    `Young man, do you know what that would fetch? No? Good. Don’t find out. It’ll look nice on the window sill.`,
  ],
  level: [
    `There. You’ve stopped thinking about your hands. I saw them notice it before you did.`,
    `Mm. We’ll see, I said, when you started. Well. I’ve seen. Don’t let it go to your head, there’s all this lot still to do.`,
    `That was properly done. I’d call it a gift, but I’ve watched you, and it was work.`,
  ],
  late: [
    `Everyone’s gone up. Listen to it. I like the hour when nobody needs anything, and one can find out if one’s tired.`,
    `You ought to be in bed. So ought I. We might each tell the other, and then neither of us need go.`,
  ],
  early: [
    `I’ve been up since the fifth bell. I’ve had two breakfasts. I made you one as well, and then I ate it, so that it shouldn’t get cold.`,
    `Mind the wet grass. No, never mind it, take your shoes off. There. Now you’re awake.`,
  ],
};
