import type { WorkWords } from "./types";

// Empress Hua Qing at work beside you: exact, unhurried, and kneeling in the soil in a robe that nobody dares to mention.
export const WORK_TALK_HUAQING: WorkWords = {
  id: "huaqing",
  threads: [
    {
      id: "huaqing_door",
      title: "The left-hand door",
      parts: [
        {
          line: `I have found an office that I did not know I had. It is behind the map room. There are three clerks and a door. Every hour one of them gets up, opens the door by an inch, counts to sixty and shuts it again. They have a brass plate. They have *pensions*.`,
          replies: [
            { say: "What does the door lead to?", back: `Another corridor. I went through it. The clerks gasped. I do not think that it had ever been opened as far as that. I came out beside the linen, and I walked back round so as not to disturb them again.` },
            { say: "How long have they been there?", back: `Not these three. But their ledger goes back for two thousand nine hundred years. It is the same entry throughout. ‘Opened. Shut.’ On the day of the great siege it says, ‘Opened. Noisy. Shut.’` },
            { say: "Did you ask them why?", back: `I did. They looked at one another. The eldest, whose name is Bi, said that it was not for the office to say. He then asked me, very delicately, whether there had been a complaint.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I have been back to look at the corridor. There is nothing in it. So I sent down for the founding order. It is from my first summer, one line, in a chamberlain’s hand. ‘Her Majesty has remarked that the room is stuffy.’`,
              `I had the first ledger brought up, from two thousand nine hundred years ago. There is a slip pinned in the front of it. It is from my first summer. ‘Her Majesty has remarked that the room is stuffy.’`,
              `If Bi will not say, the archive will. I have found the founding order. It is from my first summer, and it is one line long. ‘Her Majesty has remarked that the room is stuffy.’`,
            ],
          },
          replies: [
            { say: "And was it?", back: `I dare say. I was twenty, and I was wearing forty pounds of brocade. I expect that I fanned myself. *She takes hold of a weed, and does not pull it.* And somebody ran for a man to see to the door, and he has not stopped yet.` },
            { say: "You never told them to stop.", back: `It did not occur to me that they had begun. I went on to the next room, villain. One does. I have been lying awake, going back through everything I ever remarked on. I once said that I was fond of herons.` },
          ],
        },
        {
          line: `I took my tea in the Office of the Left-Hand Door. I had myself announced as an inspection. They have not missed an hour since it was founded. Bi’s father did it, and his. When Bi was born they had put a stool ready. He showed me the stool. He is so *proud*, villain.`,
          replies: [
            { say: "Give them a rest. Thank them, and pension them.", back: `I had the paper drawn up. I had it with me, in my sleeve. Bi was just showing me how one eases the latch, so that it does not click. I drank my tea. I brought the paper home again.` },
            { say: "Give them something that matters.", back: `I had thought of the grain office. And then the hour struck, and the youngest got up, and that little air came in. It is a *very* good inch, villain. I could smell the garden. I had begun to think that perhaps it did.` },
            { say: "Leave it be. It harms nobody.", back: `Three lives in every generation, spent upon a sigh of mine? I do not know that it is harmless. *She sits back on her heels.* And yet I watched him shut it. I have signed peace treaties with less care.` },
          ],
        },
        {
          line: `I told them. I thought that they had a right to know. I said that it had only been a remark, made by a girl in too many clothes, and that I was sorry. Nobody spoke. Then Bi said, ‘And is it still stuffy, Majesty?’`,
          replies: [
            { say: "What did you answer?", back: `I thought about it. I gave it my full attention. There are nine hundred ministers in that wing, and none of them opens his mouth except to breathe out. I said, ‘Yes, Bi. A little.’ And he got up, and he saw to it.` },
            { say: "He’d known all along?", back: `They all had. It is the first thing that they are taught. ‘She was hot, poor lass.’ *She is having some trouble with a perfectly ordinary radish.* It had been handed down, villain, along with the stool.` },
          ],
        },
        {
          line: {
            by: 2,
            say: [
              `You will want to know about the Office of the Left-Hand Door. They have their pensions, all three. They turned up next morning just the same. Bi says that it is a hobby now, and that he can feel the difference in his wrist.`,
              `You will want to know about the Office of the Left-Hand Door. I found them something that matters. They are to go round the whole of the east wing, wherever people have been sitting too long, and let the air in. Bi has bought a hat.`,
              `You will want to know about the Office of the Left-Hand Door. I left it as it was. But I go in at the fourth hour now, with my papers, and sit in the draught. Yesterday Bi’s youngest dozed off, and I did the door myself.`,
            ],
          },
          replies: [
            { say: "And the herons?", back: `I looked into it. There is an Under-Secretary for Herons. He has a boat. He is out on the marsh, villain, at this moment, seeing that they are all right. I have not the heart, and besides, I *am* fond of them.` },
            { say: "You’ll have to watch what you say.", back: `For three thousand years I have watched what I decreed. It never struck me to watch what I said by the way. *A considering look, sideways.* I remarked last week that you had good hands. I trust that nobody has founded anything.` },
          ],
        },
      ],
    },
    {
      id: "huaqing_leave",
      title: "Lü at the seaside",
      parts: [
        {
          line: `I have sent Grand Chancellor Lü on leave. He has not had any for six hundred years. I found it in the accounts, listed as a debt. He is at the seaside. That was two days ago, and nobody has objected to anything since. It is delightful. I have passed four decrees.`,
          replies: [
            { say: "Were they good decrees?", back: `Two were. I read the third one over this morning, and I appear to have abolished Wednesday. *She turns over a clod with great composure.* Nobody said a word. They all simply crossed it out in their diaries.` },
            { say: "Did he want to go?", back: `He objected. He objected to the principle, the coach and the month. I said, ‘Do you object to the sea?’ And he had to admit that he had never seen it. So he took his umbrella and nineteen boxes of files.` },
            { say: "You’ll miss him by Friday.", back: `I shall do no such thing. I have waited six centuries to finish a sentence. *A short silence.* I finished one at breakfast. It went on for some time. I had no notion how it was supposed to end.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I have restored Wednesday. And I have had a letter from Lü. He wishes to place on record that he objects to the sea. ‘It comes in,’ he writes, ‘and then it goes out, and at no point is anything decided.’`,
              `There is a letter from Lü. The files got wet. He wishes to place on record that he objects to the sea. ‘It comes in,’ he writes, ‘and then it goes out, and at no point is anything decided.’`,
              `It is not yet Friday. I merely happened to be standing at the gate when the post came. Lü wishes to place on record that he objects to the sea. ‘It comes in, and then it goes out, and at no point is anything decided.’`,
            ],
          },
          replies: [
            { say: "He’s describing the Council.", back: `*It gets out of her before she can stop it, a short clear laugh that startles a wren.* So he is. I shall have it read into the minutes. They will all think that it is about something else.` },
            { say: "Write and tell him to paddle.", back: `Lü’s ankles have never been seen. There is a school of thought that he has none. *But she has got out her tablets.* ‘You will go in to the depth of one hand. That is an order. Report.’` },
          ],
        },
        {
          line: `He has a landlady. A Mother Tao. He mentions her in every letter. She objects to his hat at table. She objects to files in the bath. She told him that he was not to sit there with a face like a wet Tuesday, and that he would shell those peas. He has shelled them, villain. He gives the *number*.`,
          replies: [
            { say: "How many peas?", back: `Two thousand one hundred and six. He adds, ‘She found this satisfactory, but thought that I might have smiled.’ *She reads it again, though she plainly has it by heart.* He has underlined nothing. He always underlines.` },
            { say: "He’s met his match.", back: `He has been the only person in any room to say ‘no’ since before he went grey. I ought to know how that is. *She pats the earth down round a seedling.* I wonder what it can be like for him to be *told*. I should think that it was like sitting down.` },
            { say: "Is she single?", back: `Villain! *And then, after two rows,* A widow. She has a cat and four rooms. I had the ward register looked up. It was purely in order to make certain that the drains were good.` },
          ],
        },
        {
          line: `This morning I proposed to the Council that we tax the wind. I only wanted to see. They all said, ‘How far-sighted.’ And so I got up, and I went and stood in Lü’s place, and I objected to it myself. I was extremely cutting. I felt so much better.`,
          replies: [
            { say: "Did you win?", back: `I overruled myself at the second reading. It was close. *She’s not laughing, quite.* And there was a letter waiting. Six words. ‘Shrimps today. Weather fair. No objections.’ I have read it as one reads a doctor’s bulletin. *No objections*, villain. Is he ill?` },
            { say: "Come and be objected to here.", back: `You object to my hoeing. You do it with one eyebrow. *She hoes straight over the line, on purpose, and looks up.* There. Thank you. But his are numbered. One gets used to the numbers.` },
          ],
        },
        {
          line: `Lü is back. He came in by the front gate in a straw hat. He is *brown*. I gave him tea. He put down the cup, and he looked at me, and he said, ‘I object to this, Majesty. It is stewed.’ And I could have embraced him. I moved the sugar.`,
          replies: [
            { say: "How was the sea, in the end?", back: `He says that he has come round to it. It does not decide anything, but it is always *in session*. He has asked for the same fortnight next year. He put it in writing, in triplicate, and there was sand in all three copies.` },
            { say: "And Mother Tao?", back: `She has sent me a jar of pickles, by his hand. ‘For Her that works him too hard.’ I ate one in front of him. He watched me as he would the signing of a truce. *Very evenly:* He has a cat’s hair on his collar. I have not remarked on it. I am learning.` },
          ],
        },
      ],
    },
  ],
  own: [
    `One does not command a seed. I have tried it. I stood over a radish for an hour, and I believe that it went back down.`,
    `This soil is too wet, and that is too proud. We shall mix them. I have settled two provinces in the same way.`,
    `You are planting them too deep, villain. They are to be put to bed. They are not to be buried with honours.`,
    `There is earth beneath my nails. I had a lady of the bedchamber faint. Leave it where it is, I am rather attached to it.`,
    `The worm goes back. He was here before us, and he has done more for the realm this morning than the Ministry of Works.`,
  ],
  crafts: {
    mining: `So this is what holds the Citadel up. I have stood on it all my life. Put the lamp there. I should like to be introduced.`,
    logging: `That oak was a sapling in my second century. I remember thinking that it lacked ambition. Give it a moment, villain, before you swing.`,
    foraging: `Not that one. Turn the leaf over. You see the down? A silkworm would have told you, and it has a brain the size of a comma.`,
    fishing: `We sit, and nothing happens, and it is called a sport. I have been training for this for three thousand years. Do not splash.`,
    hunting: `I will hold the cord. I am very good at staying in one place until somebody makes a mistake. It is most of what ruling is.`,
    alchemy: `It is to be stirred to the left forty times, exactly. I will count. You may talk. I find that I count better when you do.`,
    cooking: `I have been told by an honest man that I oversalt. Therefore you shall salt, and I shall watch, and mind.`,
    forging: `How loud it is! How perfectly dreadful! *She has moved closer to the anvil.* Do that again. I want to see where the sparks go.`,
    scribing: `Your seven is leaning. Let it lean. I spent an age straightening other people’s sevens, and I cannot now recall why.`,
  },
  find: [
    `Put that down very slowly. I have one in the vault, on velvet, with a guard. It is a good deal smaller than yours.`,
    `Eleven emperors sent out expeditions for that. You found it with your foot. I should have liked to see their faces.`,
    `Oh! *It’s quite a young sound, and she looks round to see who made it.* I mean to say, that is a creditable specimen.`,
  ],
  level: [
    `You have improved. I do not say it to be kind. I have had it from two gardeners and a beetle.`,
    `That was properly done. I once gave a man a province for less. You may have the last of the tea.`,
    `I had a remark prepared about your technique, villain, and you have made it out of date. It was rather a good remark.`,
  ],
  late: [
    `It is past the second watch. The clouds have gone to bed, and I did not even tell them to. We might finish the row.`,
    `At this hour no one bows. They are all lying down. *She rubs one cold foot against the other.* I have always thought it the best of the day.`,
  ],
  early: [
    `Good morning. I have been up since four. It is a habit one gets into with silkworms, and never altogether gets out of.`,
    `I let the sun come up by itself today. It managed. There is tea, villain. I made it, so you had better be brave.`,
  ],
};
