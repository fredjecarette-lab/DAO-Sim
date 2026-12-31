import type { WorkWords } from "./types";

// Fairy Yun Xi at work beside you: she says that she is only here to rest her eyes, and she brings the valley's news with her.
export const WORK_TALK_YUNXI: WorkWords = {
  id: "yunxi",
  threads: [
    {
      id: "yunxi_hum",
      title: "The unsigned petition",
      parts: [
        {
          line: `I have had a petition with no name on it. It was under the teapot. “Somebody hums on the top terrace at night. It is the wrong tune. Kindly see to it.” Sect Master, there is only one person on the top terrace at night.`,
          replies: [
            { say: "You do hum.", back: `I do *not*. *Silence. The spade goes in. A small, wandering, tuneless sound begins, and stops dead.* ...How long have I been doing that?` },
            { say: "Blame the mist.", back: `I tried. I said, “It is the damp getting into the chimes,” and Elder Sister Qing looked at me for some time, and said, “Is that what we’re calling it?” So she knows. Everybody knows.` },
            { say: "What is the right tune?", back: `That is what I cannot get over. They do not say, “Stop.” They say that it is *wrong*. *She leans upon her spade, stung.* I had thought that it was rather nice.` },
          ],
        },
        {
          line: { by: 0, say: [
            `I have stopped, as you see. I went three nights without a note. I lay there with my lips pressed together like a woman with a mouthful of pins. And this morning there was another one under the teapot. “It has gone quiet. Cannot sleep. Kindly resume.”`,
            `I confessed. I put up a notice that the damp had been spoken to. And I went three nights without a note, with a pillow on my face. This morning there was another one under the teapot. “It has gone quiet. Cannot sleep. Kindly resume.”`,
            `I asked three grandmothers for the right tune, and they hummed me four. So I gave up, and I have not made a sound for three nights. And this morning there was another one under the teapot. “It has gone quiet. Cannot sleep. Kindly resume.”`,
          ] },
          replies: [
            { say: "Then they like it.", back: `They *do* not. There is a second line. “It is still wrong in the middle.” *She is smiling at a turnip.* I have been a guardian for a hundred years, and I have never been so thoroughly put in my place by something the size of a biscuit.` },
            { say: "Who sleeps nearest?", back: `The wind-chime man; but he is deaf on that side. The widow with the ducks. A family with seven children, who have not slept since the first of them. *She counts on earthy fingers.* It is somebody who lies awake, and listens. There are more of those than one would think.` },
            { say: "Hum it now. I’ll tell you.", back: `Here? *She looks round; there’s only a beetle.* It goes... *It goes up, and gets lost, and comes down by another way.* There. That is where I always go wrong. It ought to turn, and I never can think which way.` },
          ],
        },
        {
          line: `I have learned something. I hummed it as far as the wrong part last night, and I stopped there, on purpose. And somebody out in the dark did the next bit. Four notes, on a reed pipe. It *does* turn. It turns left.`,
          replies: [
            { say: "Did you go and look?", back: `I had one foot off the step. And then I thought, no. If the Guardian comes down the hill with a lamp, whoever it is will kneel, and that will be the end of the pipe. *She pushes her hair back with her wrist.* So I did my part again, a little better, and went to bed.` },
            { say: "Where do you know it from?", back: `My mother, over the washing. She only ever sang the one half; I dare say she only knew the half. I have been going round and round in it for a hundred years, looking for the door.` },
          ],
        },
        {
          line: `It was the smallest of the seven. He is five. I found him asleep in the rushes with the pipe in his fist, and he had a cold. His grandfather used to play it to him all the way through, and in the spring his grandfather died. He had been coming up to listen for the rest.`,
          replies: [
            { say: "What did you do?", back: `I picked him up. He said, “It’s wrong in the *middle*,” without waking. I carried him down to his mother, and I did not say what I was there for, and nor did she. She gave me an egg.` },
            { say: "He wrote you a petition.", back: `His sister wrote it. She charged him a frog. *She has stopped working altogether.* He thought that there was an office for it, you see. That if a tune had gone wrong, there would be somebody whose work it was.` },
            { say: "Teach each other.", back: `He is a very strict master. I am not to slide up to the high one, it is “cheating”. *She tries it, and catches herself sliding, and goes back.* I have had the sutras from a living saint, and I was never so afraid of being rapped on the knuckles.` },
          ],
        },
        {
          line: `We have it now, he and I, from one end to the other. I did it all through last night with the windows open. There was a card under the teapot in the morning. It says, “Received with thanks.” *She clears her throat.* There are eleven signatures.`,
          replies: [
            { say: "Eleven!", back: `The duck widow. Both the penitents on the night buckets. *Qing*. All of them had been lying there in the dark every night, waiting for me to get it wrong. *She bends over the row, scarlet.* I may put in a mistake now and then. I should not like them to feel that it was over.` },
            { say: "Will you hum it for me?", back: `*She does. She does it quite quietly, to the thing in her hands, and it goes up, and turns, and comes home.* My mother would have been so cross that it was as simple as that. She used to stop, and say, “How does it go?” And we none of us could tell her.` },
          ],
        },
      ],
    },
    {
      id: "yunxi_heron",
      title: "The other guardian",
      parts: [
        {
          line: `I have been replaced, Sect Master. There is a heron. It stands on my stone in the spring, on one leg, looking at nothing. And this morning, as I came down with my towel, I found two families bowing to it.`,
          replies: [
            { say: "Is it good at the work?", back: `It is *excellent*. It has a very fine profile. It says nothing, and leaves people to conclude what they like. *She hacks at a root.* It took me thirty years to learn to do that.` },
            { say: "Shoo it off.", back: `I went as far as “Shoo.” It turned its head, and it looked at my feet. And then it looked at its own. Sect Master, they are the *same feet*.` },
            { say: "Perhaps it needs a stone.", back: `There are nine hundred stones in that spring. It wants *mine*. Mine has the sun until ten, and it is out of the way of the drips. *A pause.* I suppose that it noticed that. Nobody else ever has.` },
          ],
        },
        {
          line: { by: 0, say: [
            `They have begun to bring it things. I looked on from behind a rock. A man put down a petition concerning a fence. The heron considered it. It considered it for an hour. And he *thanked* it, and went away satisfied, and I had that very same fence before me twice in the spring.`,
            `We have come to an understanding, the heron and I. It has the stone until ten, and I have it after. We do not speak. But they are bringing it things now. A man laid down a petition about a fence, and it looked over his head for an hour, and he *thanked* it.`,
            `I have moved to the next stone along. It is damp, and there is a snail. So now we stand there side by side, the pair of us; and yesterday a man came with a petition concerning a fence, looked from one to the other, and gave it to the *heron*.`,
          ] },
          replies: [
            { say: "What was its ruling?", back: `It ate a frog. The frog had been sitting upon the boundary. *With great reluctance:* It is the soundest judgement on that fence that there has ever been. Neither side has a frog now. They are mending it together.` },
            { say: "Take the day off, then.", back: `I beg your pardon? *She has stopped, with her basket in the air.* One cannot simply... It could not possibly... What would one *do*? *Then, in a much lower voice:* Would one have to change one’s shoes?` },
          ],
        },
        {
          line: `I have done something dreadful. I told Qing that I should be in seclusion, and I left the heron on the stone and went out by the kitchen. I was gone from breakfast until dusk. I ate a pear on a wall. Nobody asked for me, not once. They had the heron.`,
          replies: [
            { say: "How was the pear?", back: `It was *extraordinary*. It ran down my arm. I had forgotten that they did that; they are always brought to me cut up. *She is rather quiet for a while.* I threw the core at a post. I hit it, too.` },
            { say: "Did it hurt? That nobody asked?", back: `*She takes her time over the next leaf.* I had thought it would. I walked down through the thirties waiting for it to hurt, like someone waiting to be sick. And the lotus were out, and a child told me that my hem was undone. I forgot to go on waiting.` },
            { say: "Anything go wrong?", back: `One wedding, two boundary stones, and a quarrel over a duck; all resolved. Qing says that I was in very good form. She looked me in the eye when she said it. *She fans herself with a dock leaf.* I have mud on my collar. She put a cloth over it, and went on speaking.` },
          ],
        },
        {
          line: `We share it now. The heron has Tuesdays and Fridays, and I have been over every wall that I ever fell off. But it was standing oddly this morning, Sect Master. It has its neck out. It keeps looking to the south.`,
          replies: [
            { say: "The season’s turning.", back: `I know that. I have watched them go over for a hundred autumns, and I have never once taken it personally. *She puts something in the basket that isn’t a herb.* That is a fish. For the journey. One would do the same for any colleague.` },
            { say: "Ask it to stay.", back: `I could. The mist would close the valley mouth in a minute, if I so much as wished it. *She is looking at her own two feet, in the wet.* No. I know what it is to be kept because one is restful. I shall go down and tell it that the stone will be aired.` },
          ],
        },
        {
          line: `It went on Thursday, at first light. I was there. It bowed; I know that they do that before they jump, it is only the knees. And I bowed too. We were both quite correct. And then I had the whole stone, with the sun on it, until ten.`,
          replies: [
            { say: "You miss it.", back: `It took no interest in me whatever. It was a great comfort. *She works on for a bit.* I have told the families that it is on leave, and I am standing in. They were very kind about it. One man said that I was “coming along.”` },
            { say: "And your Tuesdays?", back: `Ah. *A sideways look, and quite a wicked one.* There’s a scarecrow on the fortieth terrace of about my height. Qing has put my second-best robe on it, and turned it to face the water. She says that at sixty paces it is slightly better than me at listening.` },
            { say: "It’ll be back in spring.", back: `Do you think so? I had not liked to say that aloud. *She straightens, and shades her eyes at the south, which is empty.* I have left the snail where it was. I thought that it would like to find things as it left them.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Do not pull it, ask it. A little to the left, and then up. There. My mother could do a row of these while she told somebody off.`,
    `If you lie down flat, Sect Master, you can hear the roots drinking. No, I am not teasing. Well, I am; but lie down.`,
    `This one grows only where someone has once been happy, the old books say. I believe it is in fact the drainage.`,
    `I came out in shoes. They are behind that rock. If anybody should ask, they are in there meditating.`,
    `You have picked round the small ones and left them. Nobody told you to do that. I saw.`,
  ],
  crafts: {
    mining: `I do not care to be under things. I shall stand just here, where I can see the sky, and pass you compliments on a string.`,
    logging: `One says sorry to the tree. The tree says nothing. It is much the same as writing to Azure Peak.`,
    fishing: `I am told that one must be still, and think of nothing. At last, a craft for which I have been in training for a century.`,
    forging: `It is very loud, and very hot, and it smells like the Demoness. I am having a lovely time. Do not write and tell her.`,
    alchemy: `The mist wishes to help with the condensing. It has been told that it may do one jar. It is so proud that it is raining.`,
    cooking: `I am to stir and not to season. You need not stand quite so close to the salt, {name}. I can see that you are guarding it.`,
    farming: `Heel in, toe in, tread it down. There was a time when I could do forty in a morning, and then race my brothers home. I always won.`,
    hunting: `We might let that one go. It has a family look about it. ...They all do, I know. I am no help to you whatever, am I?`,
    scribing: `Your line leans to the left when you are happy. It has been nearly lying down since I got here.`,
  },
  find: [
    `Oh, look at that. No, do not wrap it up yet. Let us both be quite undignified about it first.`,
    `I have walked over this very spot for a hundred years. I am trying to be pleased for you, Sect Master. Do give me a moment.`,
    `The mist found it before you did. It says so. It is following you about and it would like to be told that it is clever.`,
  ],
  level: [
    `There. You did that without thinking. I shall say nothing, because you will only start to think.`,
    `I have seen men bow for thirty years and never learn as much as your hands did just now. I am a little in love with that wrist.`,
    `Better. That was a good deal better. My old mistress would have given you a boiled sweet, and I have only got a radish.`,
  ],
  late: [
    `It is so late that the frogs have given up. If you were to yawn first, {name}, I should not be the one who was tired.`,
    `I ought to go in. I have been saying so for an hour. Move the lamp over here, I want to see what you are doing with your sleeves.`,
  ],
  early: [
    `Good morning. I have been up since four, and I have talked to nobody but a kettle. You are a great improvement.`,
    `The mist is not awake yet. Look at it, all in a heap at the bottom of the valley. We shall have to do without the atmosphere.`,
  ],
};
