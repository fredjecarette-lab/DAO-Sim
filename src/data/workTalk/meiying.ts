import type { WorkWords } from "./types";

// Mei Ying at work beside you: dressed for something else entirely, and stepping round the burrs.
export const WORK_TALK_MEIYING: WorkWords = {
  id: "meiying",
  threads: [
    {
      id: "meiying_clerk",
      title: "Miss Po of the third desk",
      parts: [
        {
          line: `I’ve got a job, darling. Hush! It’s at the tax office in Qingyun. I only went in to steal a map. I put on a brown face and a brown dress and called myself Miss Po. And a man handed me a ledger and said, “You’re late.” That was nine days ago.`,
          replies: [
            { say: "Did you get the map?", back: `It’s in the tall press. I’ve the key to it now. They gave me the key! *She walks on a little, frowning.* It rather takes the shine off. I dust that map.` },
            { say: "Nine days? Why stay?", back: `There was a column that didn’t add up. I thought, I’ll just see to that, and then I’ll rob them. *She has ink on her cuff. She’s trying to hide it.* There was another one underneath it.` },
            { say: "Are you any good at it?", back: `I’m a professional liar, sweet one, and they pay me to look at lies all day long! Oh, some of them are so BAD. A man had put down his mother-in-law as a horse. I corrected his feed.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Miss Po’s been promoted. Third desk. It’s by the window. So now I can see the press with the map in it all day, while I work. Mr Teng says that I’ve “a feeling for figures”. I’ve been called a peril to the throne by three emperors, and I never blushed.`,
            `Miss Po’s been promoted. Third desk, by the window. I’d got to the bottom of all their columns, and there was a drain-digger, darling, who’d been taxed as a duke for eleven years. I wrote him a letter. Mr Teng says that I’ve “a feeling for figures”. I went quite pink.`,
            `Miss Po’s been promoted. Third desk, by the window. I found them four hundred taels that the salt people had been sitting on. They’d hidden it under “sundry buckets”. Mr Teng says I’ve “a feeling for figures”. I’ve been called a peril to the throne by three emperors, and I never blushed.`,
          ] },
          replies: [
            { say: "Who’s Mr Teng?", back: `He’s fifty-one, he’s got a cough, and he brings his dinner in a tin. He gave me half his egg on Tuesday. I’ve had cities given to me. *She’s annoyed about it.* I never wondered if the man would be hungry later.` },
            { say: "You like it there.", back: `I like the biscuits. They have a biscuit at three. *A bit later, over her shoulder:* Nobody looks at her, you know. Miss Po. They look at what she’s DONE. It’s like being let out without a coat.` },
          ],
        },
        {
          line: `Something frightful’s happened. There’s an inspector coming, about a fox spirit. She’s wanted for the theft of a map. They’ve put Miss Po on it. I’ve to catch myself by the end of the month, darling, and I’ve been given a small budget.`,
          replies: [
            { say: "How’s it going?", back: `I’m very elusive! I’ve got two leads, and I led both of them into a bog. Mr Teng thinks it might be an inside job. He whispered it to me. He said, “I’d look at the porter.” I was so ashamed.` },
            { say: "Put the map back.", back: `I never TOOK it! It’s in the press! They’ve only looked in the other press. *She sits down on a stump.* If I find it, Miss Po’s a heroine. And if I don’t, she’s got to stay and go on looking. You do see my difficulty.` },
          ],
        },
        {
          line: `I found it. I had to. They were going to dismiss the porter. So Miss Po opened the tall press, and said, “Oh, look.” They’ve given her a lamp, darling, engraved. And I went home by the roof, and I’ve handed in her notice. Her mother’s ill. In the country. She hasn’t got a mother.`,
          replies: [
            { say: "What does the lamp say?", back: `“Miss Po. Reliable.” *She has it with her. It’s an extremely ugly lamp.* I’ve been the Night’s Own Jewel, and I’ve been the Ruin of the South. And I’ve put this one by my bed. If you laugh, I’ll bite you.` },
            { say: "You could visit them.", back: `*She pulls a stalk to bits.* I went by on Thursday at three. I just walked past the window in my own face. And Mr Teng looked up. He was giving my biscuit to the porter. *Rather crossly.* So that’s all right. That’s all just as it should be.` },
          ],
        },
      ],
    },
    {
      id: "meiying_truth",
      title: "No lies till Friday",
      parts: [
        {
          line: `I’ve made a very stupid bet. With Hu Lian. She says that I couldn’t go till Friday without a lie. It’s Monday, it’s ten in the morning, and I’ve already told Elder Fang what I think of his flute.`,
          replies: [
            { say: "What do you get if you win?", back: `She’ll do my hair for a month. If I lose, I’ve to call her “Madam”, before people. *She stops short.* I was going to say that I don’t care which. I CAN’T say it. Look at that! It won’t come out!` },
            { say: "Then ask me something easy.", back: `No, you ask ME. That’s what everyone’s doing. The kitchen’s formed a queue. I’ve had to tell nine people about their soup. *She’s hunted-looking.* I’d no idea how much I’ve been holding up single-handed.` },
            { say: "How do I look today?", back: `Tired. *She claps her hand over her mouth, and takes it away again slowly.* And you’ve put that belt on in the dark. And I’ve been walking behind you on purpose for the last half an hour. Oh, this is going to be a DREADFUL week.` },
          ],
        },
        {
          line: `Wednesday. I’ve found a way round it. I simply don’t speak. I’ve been a woman of mystery since breakfast. Three people have confessed things to me. They only had to be left alone with it. I’ve learned about a goat, darling, that I’d give a year’s rent not to know.`,
          replies: [
            { say: "Which goat?", back: `*She presses her lips together. She shakes her head. Then she has to go and stand behind a tree, and you can see the tree shaking.*` },
            { say: "And with Shu Yao?", back: `She sat down by me, with her lamp. She didn’t confess to anything. She looked at me for a while, and she said, “It must be quite restful.” *She’s cutting the same stalk twice.* It was, too. It was as if somebody’d turned down a noise.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Thursday night. One day left, and Hu Lian’s asked me. She waited until I was half asleep. Not about the hair, or “Madam”. She said, “Elder Aunt, is there anybody else left, besides us two?” I’d a lie for that. I’ve had it ready since the day she came. It’s a beautiful one.`,
            `Thursday night. You told me to ask for something easy, and I got the other sort. Hu Lian waited until I was half asleep. She said, “Elder Aunt, is there anybody else left, besides us two?” I’d a lie for that. I’ve had it ready since the day she came. It’s a beautiful one.`,
            `Thursday night. I thought you’d asked me the worst one, on Monday, with that belt. And then Hu Lian waited until I was half asleep, and said, “Elder Aunt, is there anybody else left, besides us two?” I’d a lie for that. I’ve had it ready since the day she came. It’s a beautiful one.`,
          ] },
          replies: [
            { say: "What did you tell her?", back: `I said I didn’t know. *It’s hardly loud enough to hear.* I said that I’ve looked, and I haven’t found them, and I’m still looking. And she said, “Oh, good. I thought you’d given up and weren’t saying.” She’d thought that the WHOLE time, darling. Because I’d been so cheerful.` },
            { say: "You could have forfeited.", back: `I’d got “Madam” on the tip of my tongue! It’d only have cost me a bit of pride. *She throws a pebble at nothing.* But she’d have known. They always know. I always knew, with my grandmother. She used to hum.` },
          ],
        },
        {
          line: `I won! It’s Friday, it’s noon, I’m free! I’ve told eleven lies since then, and they were all heavenly. I told Elder Fang that I’d dreamt of his flute. *She’s walking backwards in front of you.* It’s only that there’s one left over, sweet one. A true one. I’d been going to say it by Friday, and I lost my nerve.`,
          replies: [
            { say: "Say it anyway.", back: `I like it better out here with you in a wet hat than I ever liked anything at court. *She looks absolutely furious.* There. That’s it. I could have been SO charming about it. Pick your herbs.` },
            { say: "Tell me it as a lie, then.", back: `*She sees what you’ve done, and her ears come up.* I can’t bear you, she says, looking you dead in the eye. I’m never happy here. I count the minutes till I can go. *The true tail’s round your ankle. It’s got a burr in it.* How was that?` },
          ],
        },
      ],
    },
  ],
  own: [
    `That one’s poison, that one’s a cure, and they’re sisters. You tell them apart by asking which one’s trying harder.`,
    `Don’t snatch, darling. You slide two fingers in underneath, look somewhere else, and there it is in your sleeve. I do earrings the same way.`,
    `I know this hollow. I was sick in it once. I’d eaten a wedding.`,
    `Is there a burr on me? No, don’t look all over. Well, look all over. But be quick about it.`,
    `There’s a green persimmon up there. Lift me. It’ll be perfectly horrid, and I shan’t share it.`,
  ],
  crafts: {
    mining: `It’s dark, it’s dirty, and there’s treasure in the walls. I do feel at home. If you hear a scream, it’s my hem.`,
    logging: `You swing, sweet one, and I’ll sit on this log and be grateful. I’ve brought a fan. Roll your sleeves up, it’s for the tree’s sake.`,
    hunting: `I’ll have a word with him first. If he’s got anything to say for himself, we’re going home with mushrooms.`,
    fishing: `*She has been sitting there for an hour with her nose an inch from the water.* I’m not doing anything. I’m admiring it. ...There! In my MOUTH, darling, where else?`,
    farming: `So they simply stand here, and you come back, and they’re still here? Haven’t they any ambition?`,
    alchemy: `Smell that. It’s got a lie in it, about halfway down. Somebody’s sold you chalk.`,
    forging: `Can it do small? Everyone wants a great long sword. Make me something the size of a fingernail, that opens windows.`,
    scribing: `I can do you nine signatures and a duke. Which would you like it to be from?`,
    cooking: `I’ll taste. I’m a very good taster. I got it from a poisoner I was fond of.`,
  },
  find: [
    `Oh, you BEAUTY. No, not you, darling. You too. Turn round, though, I’ve got to put it down my front.`,
    `*Her hand’s in your pocket, and so is the prize.* I was only seeing if it’d fit. It fits. Leave it there, and we’ll discuss ownership.`,
    `I’ve robbed palaces for less than that, and it was lying under a leaf! It does make you feel silly about the ropes.`,
  ],
  level: [
    `That was neat. You didn’t even look at it. That’s how you can tell a thief from a man who steals.`,
    `Somebody’s been practising behind my back. I’m jealous. I like to be there when it happens.`,
    `Do that once more, darling, slowly. It’s for my education. It isn’t. But do it.`,
  ],
  late: [
    `This is my time of day, little villain. Everything’s blue, and nobody’s sure what they saw.`,
    `You’ve yawned twice. Put your head there. It’s the real one, so mind it. I’ll wake you if anything interesting comes.`,
  ],
  early: [
    `Don’t look at me. I haven’t done my face. ...You’re looking. Well, that’s it, that’s what it’s like. Is there any tea?`,
    `I’m not up early, sweet. I’m up LATE. There’s a difference. It’s in the shoes.`,
  ],
};
