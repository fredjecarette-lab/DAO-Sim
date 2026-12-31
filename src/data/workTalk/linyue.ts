import type { WorkWords } from "./types";

// Lin Yue at work beside you: on her own ground out of doors, and full of news from the infirmary.
export const WORK_TALK_LINYUE: WorkWords = {
  id: "linyue",
  threads: [
    {
      id: "linyue_mule",
      title: "The carter’s mule",
      parts: [
        {
          line: `I’ve been given a cart, Senior Brother! For the far villages. And a mule. He’s called Abbot, and he won’t go. The carter says that you have to insult him. He’s used to it. I stood there for an hour yesterday. I told him that he was... a bit slow.`,
          replies: [
            { say: "Say something about his mother.", back: `His *mother*? I don’t know her! She might be perfectly nice! *She strips a stalk in silence, going slowly pink.* ...What about her? What would one say? You needn’t tell me. No. Tell me. I’ll write it down.` },
            { say: "Insult his ears. They’re large.", back: `They are. But they’re the best thing about him, they’re like velvet. I’d have to not look at them while I said it. *She practises, under her breath, on a thistle.* “Big... big ears.” Oh, that’s awful. Sorry. Sorry, thistle.` },
            { say: "Compliment him. Surprise him.", back: `Do you think so? No one ever has, I don’t expect. The carter calls him things I had to look up. *She has stopped picking, to think.* I’d mean it, too. He’s got a very honest sort of back.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I said it, Senior Brother. About his mother. I looked over both shoulders first. And he turned round, and he looked at me as if I’d finally come to the point, and he *went*. All the way to the ford. I’ve never been so ashamed and so quick.`,
              `I did the ears. I shut my eyes and said it very fast. He went to the ford and stopped, and so I had to do it again, and I’d run out of ears. I told him that his knees were common. He positively trotted.`,
              `I told him he’d an honest back. Nothing. I said his ears were lovely. He sat down, Senior Brother. In the shafts. Then he put his head in my lap and went to sleep. Four villages didn’t get their cough drops.`,
            ],
          },
          replies: [
            { say: "What did the villages say?", back: `They could hear me coming from the bridge! An old lady asked me, was I the new carter, and wasn’t I small for it. And then I got down with the bandages, and she said, “Oh dear, love. You carry on.”` },
            { say: "Did you apologise to him?", back: `...In the stable. With a carrot. He was disgusted with me. *She’s smiling into the basket.* I think I’ve got to choose which of us is going to be embarrassed. I’ve decided I’ll do it, because he wouldn’t know how.` },
            { say: "You could walk.", back: `I did, once. He followed. With the cart. He keeps ten paces behind, and if I look round he’s studying a hedge. *She glances back down the path as she says it.* Is that... no. That’s only a bush.` },
          ],
        },
        {
          line: `The students have heard about the mule. They’ve made me a list. It’s in order of strength. Right at the bottom someone’s put “you upholstered disappointment,” and I’d like to know who, because I think they’re wasted on bones.`,
          replies: [
            { say: "Which one works best?", back: `“Pudding.” Isn’t it funny? You can call him a disgrace to the four corners, and he’ll amble. But you say “Get up, you PUDDING,” and he’s off like a pheasant. I think that somebody must have said it to him once and meant it.` },
            { say: "Do you ever use it on people?", back: `No! *A pause.* Nearly. The grain steward said our blankets could wait for spring. I didn’t say it. But I looked at him, Senior Brother, and I *thought* it, quite loudly. We’ve got the blankets.` },
            { say: "I’d add one to the list.", back: `Go on? *She listens to it, with her hand creeping up over her mouth.* Oh, that’s... can you say that to a mule? Would he understand it? I’m not sure that *I* do. I’ll put it at the very bottom, under a flap.` },
          ],
        },
        {
          line: `There was a baby coming at Reed End last night, the wrong way round. And a rich man’s carriage was stuck across the bridge, with him in it, eating a pear. I’d the mule, and the rain, and I stood up on the box. I didn’t apologise to anyone, Senior Brother.`,
          replies: [
            { say: "What did you say to him?", back: `I said the whole list. Even what’s at the bottom. *She’s staring at her own hands.* He got out and pushed. He’d still got the pear. And then I said, “Get up, you pudding,” and he and the mule both jumped. She’s called Little Bridge. She’s got such a lot of hair.` },
            { say: "How’s your voice?", back: `Gone. *It is. It’s a croak, and she’s delighted with it.* The mother’s well. They both are. I lay down in the cart after, and he took me home by himself in the dark, and I hadn’t said one word to him. Not even a rude one.` },
          ],
        },
      ],
    },
    {
      id: "linyue_shrine",
      title: "The statue with a moustache",
      parts: [
        {
          line: `Something dreadful’s happened at Reed End. They’ve put up a statue of me. In a shrine. It used to be the harvest god, so it’s got a belly, and they’ve painted my hairpin on. But no one could get the moustache off.`,
          replies: [
            { say: "I have to see this.", back: `You mustn’t! You’d laugh, and they’d hear. They’re so proud of it. *She has started laughing herself, helplessly.* It’s got a *fish*, Senior Brother. In its hand. They’ve told everyone that it’s a bandage.` },
            { say: "Do people pray to it?", back: `They leave slips. Little folded ones. I picked one up, because I thought it was litter, and it said, “Healer Lin, please make my husband stop snoring.” I put it back. And I’ve thought about nothing else since. It’ll be his nose.` },
            { say: "Do you want it taken down?", back: `I ought to. It’s not... I’m not anything like that. But a little girl had given it her scarf. It’s cold in there. *She pulls at a root, which doesn’t come.* If they take it down, who’d get the scarf?` },
          ],
        },
        {
          line: `I’ve read all the slips. I know I shouldn’t have. It was raining and I was sheltering, and there I was with a moustache, looking down at me. There are thirty-one. I could do nineteen of them by tomorrow, if nobody saw.`,
          replies: [
            { say: "Then do them. I’ll keep watch.", back: `Would you? We’d have to go at night. There’s a sprained wrist, and some warts, and one that only says, “Please, the gutter.” *She looks up hopefully.* I can’t do gutters. I thought that you might know about gutters.` },
            { say: "What can’t you do?", back: `Oh... there’s one asking for rain. There’s one who’d like his brother to write. *She sorts the good leaves from the bad without looking.* And one that’s just a drawing of a dog. I keep it in my sleeve. I don’t know what it’s asking for. Perhaps he’s only telling me.` },
          ],
        },
        {
          line: `It’s got worse. The snoring’s stopped, and the warts have gone, and the gutter’s mended. So now they think that it *works*. There was a queue. There was a man selling incense. I’d gone to do the wrist, and an old woman told me to wait my turn.`,
          replies: [
            { say: "And did you?", back: `I waited an hour and a half. It would have been rude not to. And when I got to the front I couldn’t think of anything to ask me for, so I straightened the scarf. *She sounds quite put out.* I was terribly solemn. I’ve got my own eyebrows on it.` },
            { say: "Tell them who does it.", back: `I did tell one. A boy. I said, “You know, she’s only a person, she’s rather busy, she’s frightened of thunder.” He said, “So’s my gran, and she can do anything.” And I’d no answer ready. I had to go and look at a wart.` },
            { say: "At least you’re well fed.", back: `They leave me onions! I found the priest eating one. He says I appeared to him, and said that I didn’t mind. *She thinks about it.* Well, I don’t. I’d just have liked to be asked.` },
          ],
        },
        {
          line: `There was only one slip left at the shrine today. It was in chalk, on a tile. It said, “Healer Lin, you can stop now. We’ve done the rest between us.” And they had, Senior Brother! There was a list. Somebody’s brother’s been *written* to.`,
          replies: [
            { say: "So you’re out of work.", back: `I am! Everyone’s doing one another’s. The baker’s doing gutters. *She sits back on her heels with a face like the first warm day.* I didn’t know what to do with myself. I sat on the step and ate an onion.` },
            { say: "What did you do with the statue?", back: `I left her a slip. I put it right underneath, where the damp won’t get it. *She won’t say what it said for quite a while.* ...“Thank you for having me. The fish suits you.” And I took the moustache off. It was only gum. No one had pulled.` },
            { say: "And the dog?", back: `I found him! He’s at the mill. He’s a very good dog, there’s nothing wrong with him at all. *She has the drawing out, soft as cloth by now.* The boy just wanted somebody to know. I told him he was quite right to bring it to me.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Leave the biggest one, Senior Brother. She’s everybody’s mother, that one. If you look down, you’ll see that they’ve all got her nose.`,
    `This is woundwort, and this looks like it and gives you hiccups for a week. I know because I’ve had the week.`,
    `Shh. Something’s eating the other side of this bush. We’ll just pick on our side, and be polite about it.`,
    `I like it out here. Nobody’s waiting. *She stops to listen, all the same, from habit, and then laughs at herself.*`,
    `Cut it slanting, so the rain runs off. And say thank you. No, you don’t have to. I do it for both of us.`,
  ],
  crafts: {
    mining: `If the roof creaks, I’m going to hold your sleeve. I’m only saying so now, so that it won’t be a surprise.`,
    logging: `Could you do that one instead? This one’s got a nest in it. It’s empty. But she might only have stepped out.`,
    fishing: `I threw it back. I’m sorry. It looked at me. I’ll catch the next one with my eyes shut.`,
    forging: `Hands, please. Both sides. ...That’s four new burns, and you didn’t say a word. I’ve got the salve here, I bought the big pot when I heard it was the forge.`,
    alchemy: `Shen Lian says I stir like someone rocking a cradle. She says it as if it’s a bad thing, and then she gives me all the pills that mustn’t be frightened.`,
    cooking: `Su Tang’s let me do the carrots. Only the carrots. She’s counted them.`,
    farming: `I’ve tied every one of the beans to a stick with a bandage. They looked so tired. Do you think it’s too much?`,
    hunting: `I’ll wait here with the splints. For you. And for whatever it is, too, if it’s only a leg.`,
    scribing: `My writing’s clearer than any physician’s in the province. Shen Lian says it’s unprofessional. She says that people will be able to *read* it.`,
  },
  find: [
    `Oh! Oh, don’t move, don’t tread, stay *exactly* there. *She goes down on both knees in the mud.* I’ve only ever seen it in a book, and the book had it upside down.`,
    `Senior Brother, look at your hand. No, what’s *in* it. You were going to put that on the heap!`,
    `I’ve got to sit down. You found that? By leaning on it? I’m going to write the date on my arm.`,
  ],
  level: [
    `You didn’t look at your hands at all, just then. I saw. That’s how Yun Xi does it.`,
    `Do you know you’ve stopped holding your breath? You used to turn quite blue. I never liked to mention it.`,
    `Oh, well *done*. I’d put you in charge of a shelf. A whole one, with the good jars on.`,
  ],
  late: [
    `The night bell’s gone, so I’m not on duty. I keep telling my feet that. Shall we just finish this row?`,
    `It’s so quiet. This is when I’d usually be listening for someone. I can only hear you. You sound very well.`,
  ],
  early: [
    `Good morning! I brought tea, and then I tripped, so I brought half a tea. You have it. I had some of it on the way, through my sleeve.`,
    `The dew’s still on. Everything’s stronger before the sun’s had it. Except me. I’m going to be useless until the second basket.`,
  ],
};
