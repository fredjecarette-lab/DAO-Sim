import type { WorkWords } from "./types";

// Ling Xiao at work beside you: reports, mostly. The weather is given first.
export const WORK_TALK_LINGXIAO: WorkWords = {
  id: "lingxiao",
  threads: [
    {
      id: "lingxiao_speech",
      title: "A few words",
      parts: [
        {
          line: `Sergeant Ning is getting married. On the twelfth. She has asked me to say a few words. I’ve addressed forty thousand men in a gale, brother. I have been sitting up with this since the new moon, and I’ve got “Good evening”.`,
          replies: [
            { say: "Keep it short.", back: `How short? *You hold up a finger and thumb.* That’s the length of an order. I’ll need to be careful. I might send them somewhere.` },
            { say: "Make them laugh.", back: `Deliberately? *He strikes twice, and stops.* I know of one joke. It’s about a mule and a quartermaster. It takes eleven minutes, and it isn’t certain that the mule survives.` },
            { say: "Say what you know of her.", back: `Twenty-two years. I know how she takes her tea, and what she says in her sleep on a march, and which knee. *A pause.* I’m not sure that there’s any of it her husband ought to hear from me.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I kept it short. I tried it on the recruits. “Sergeant Ning is to be married. She will do it well.” They stood up, and saluted, and marched off. It took me twenty minutes to find them all. So it’s short, but it isn’t a speech.`,
              `I tried the mule upon the recruits. Nobody laughed. One of them put up his hand, and asked if the family had been informed. I’ve had to add a line to say that the mule is well, and now it isn’t about anything.`,
              `I wrote down what I know of her. It comes to forty pages. I read it through last night by the stove. It’s an excellent report. I’d promote her on it. I couldn’t find the place where one would raise a glass.`,
            ],
          },
          replies: [
            { say: "Who’s she marrying?", back: `A cooper. Name of Fen. He comes up to her shoulder. *He works for a bit.* He asked me for her hand. I said that I had never had the disposal of it. He’d brought me a bucket. It’s a good bucket. I’ve been wondering whether to mention it.` },
            { say: "What are you afraid of?", back: `That I’ll give a funeral speech. I have given some four hundred of those. They’re very good. I noticed yesterday that I’d put “she was”.` },
          ],
        },
        {
          line: `Ning caught me at it. I’d got the forty pages out behind the forge. She read the first one over my shoulder. She said, “Sir, that’s the pass at Greywater.” I said it was relevant. She said, “You gave me your gloves.” I hadn’t put that in. I’d forgotten it. She hadn’t.`,
          replies: [
            { say: "Then say that.", back: `It’s only gloves. *The hammer has gone quiet.* It was cold. She was new. I told her that I’d a spare pair. There wasn’t any spare pair. I’ve never told anyone. I believe that I’ve just made a report.` },
            { say: "What did she say about the rest?", back: `She said it was very thorough, sir. Then she tore the thing in half, and put one of the halves in the fire, and said, “Now you’ve only twenty.” She has always known how to brief me.` },
            { say: "She’ll cry, whatever you do.", back: `Ning? She’s had an arrow out with a spoon. *He considers it with rising concern.* ...If she does, what’s the drill? Do I go on? Nobody has ever covered this.` },
          ],
        },
        {
          line: `It’s done. I stood up. I’d one page left. I looked at her, and it had all gone. So I said, “Fen. She’ll tell you that she isn’t cold. Give her the gloves.” And I sat down. There was no sound whatever. I took it for a rout.`,
          replies: [
            { say: "And was it?", back: `She came round the table. In front of everyone. She’s got a grip like a farrier. *He’s looking very hard at what he’s doing.* I’ve two ribs that I should like seen to. I’d be obliged if it needn’t be today.` },
            { say: "What did Fen do?", back: `He got up, all five feet of him, and he took his gloves out of his pocket and laid them next to her plate. Then every man in the room had his out. We counted up at the end of it. She’s got a hundred and six.` },
          ],
        },
      ],
    },
    {
      id: "lingxiao_leave",
      title: "One day’s leave",
      parts: [
        {
          line: `I’ve found a clerk’s error. I am owed leave. One day, from the spring of my first year. It was never taken. It has been carried forward on the books for a hundred and eighty years, and they’d like it cleared. What does one do with it?`,
          replies: [
            { say: "Sleep in.", back: `Until when? *You say, until you wake.* I wake at the fourth bell. *You say, then go back to sleep.* He looks at you as he’d look at a man who had proposed to take a hill twice. *“I could attempt it.”*` },
            { say: "Go fishing. No plan.", back: `No plan. *He puts it away somewhere, with care.* I’ll need a list of what not to bring. I expect that I would bring a list.` },
            { say: "Nothing. That’s the point.", back: `Nothing. For the entire day. *He looks at the sky, and measures it.* I once held a position for nine days in which nothing happened. But I was hoping that it would. I suppose that this is a different exercise.` },
          ],
        },
        {
          line: {
            by: 0,
            say: [
              `I took the leave. I woke at the fourth bell, and stayed where I was. I lay there by numbers. At the sixth bell the recruits had formed a line outside, with their hats off, and one of them was crying. I had to get up and be alive at them. That’s the day gone.`,
              `I took the leave. I went to the river without a plan. I met eleven men there who’d been told off to see that I was all right. They were behind bushes. I’d taught them that. I ended by inspecting it. So that’s the day gone.`,
              `I took the leave. I sat on a hill, and did nothing. I did it well. By noon there was a search party. It was very well conducted; I had trained them. I was so pleased with the left flank that I got up and corrected the right. That’s the day gone.`,
            ],
          },
          replies: [
            { say: "They worried about you.", back: `So I gather. *He files an edge that has no need of it.* I’d always understood that they were looking at me to see what to do next. It seems that some of it was only looking.` },
            { say: "Put in for another.", back: `On what grounds? I’ve had it. *He stops.* It could be argued that it was interrupted by enemy action. I’ll draft something. I’d have to describe the enemy.` },
          ],
        },
        {
          line: `I appealed. The clerk has ruled that a day on which a man is saluted isn’t leave. I’ve got it back. I’ve taken advice on it this time. The cook said to go somewhere where nobody knew me, and take a bun. I asked how many. He just gave me the bag.`,
          replies: [
            { say: "Where will you go?", back: `There’s a village two valleys over. I looked for it on the war maps, and it isn’t marked. In all that time nobody ever wanted it for anything. *He says it as other men speak of the sea.*` },
            { say: "Leave the boots behind.", back: `My boots? *He looks down at them. You can see your face in them.* ...Yes. They’d give me away inside a minute. I’ve a pair of old clogs that I garden in. I’ll be under cover.` },
          ],
        },
        {
          line: `I went. An old man on a bench said, “Fine day.” I said that it was. He moved up. We sat there until it got dark. I don’t know his name. I don’t know who he took me for. At the end he said, “Same tomorrow?” and I’d said yes before I remembered that I had a job.`,
          replies: [
            { say: "What did you talk about?", back: `A wall. If it’d last the winter. He thought that it would. I saw nine things wrong with it, brother, and I ate my bun. *He’s silent for a stroke or two.* It was the best conversation I’ve had since the Go house.` },
            { say: "So go back.", back: `I’ve arranged it with the clerk. He’s entering me as sick, on the first of every month. *Perfectly level.* I asked what with. He said that he’d put “better”.` },
          ],
        },
      ],
    },
  ],
  own: [
    `You’re striking too soon. It’ll tell you when. It goes from red to the colour of a good apricot.`,
    `I came late to this. I spent a century and a half with things that others had made. I never once asked what they’d been before.`,
    `A ploughshare’s harder than a sword. The sword only has to be right for a moment.`,
    `Quench it now. Good. That’s the noise I like. It sounds like somebody sitting down.`,
    `Hold it to the light. There’s a flaw, there. I’m not going to grind it out. It’ll be how you know that it’s yours.`,
    `The apprentice asked me what I used to do. I said, “Management.” He was sorry for me. He let me have the good tongs.`,
  ],
  crafts: {
    mining: `Prop that before you go in another yard. I’ll wait. I’ve never been in a hurry since I stopped being right.`,
    logging: `Sound, straight, and nobody has told it that it’s a siege tower. I’d like to keep it so.`,
    fishing: `No enemy contact. No movement on the far bank. *A long pause.* I could do with a war of this kind.`,
    cooking: `The onions are in ranks. I know. I’ve seen them. I am going to let them fall out.`,
    farming: `I used to look at a field and think what could be hidden in it. This is turnips. I’ve checked.`,
    hunting: `I had the wind wrong. So did he. We’ve looked at each other and agreed to say nothing in our reports.`,
    foraging: `The manual gave eleven plants to be eaten in retreat. It didn’t say that this one’s delicious. Somebody ought to have been told.`,
    alchemy: `Four measures. I’ve counted them twice. Mo Qing does it by the smell, with his eyes covered, and is never out. It’s bad for discipline.`,
    scribing: `I can write an order in nine words. I’ve been on this letter to my brother since the spring. I’ve reached the horse.`,
  },
  find: [
    `Halt. Look down. Slowly. ...That’s worth more than my first command. It was better looked after, too.`,
    `Report: one rare object, in good order, no casualties. Permission to be pleased.`,
  ],
  level: [
    `You’ve improved. I noticed it on the third stroke. I waited until the tenth, to be fair to the first two.`,
    `Better than I could have done it. I looked for a way to put that in fewer words, and there isn’t one.`,
  ],
  late: [
    `Second watch. I used to walk the lines at this hour, to see who was awake. It was generally me.`,
    `It’s late, brother. Nothing’s burning. I check, you know, and then I tell myself so. Good night, if you’re going.`,
  ],
  early: [
    `Clear. Light wind, from the south. No enemy. There’s porridge. I’ve put it in order of importance.`,
    `You’re early. I had been about to come and not wake you.`,
  ],
};
