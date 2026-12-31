import type { PastimeWords } from "../friends/types";

// War-Queen Feng Ling: she throws the blows, you turn them, and whoever loses carries the tray. Before the drums, so that
// nobody sees who she lets off lightly.
export const PASTIME_FENGLING: PastimeWords = {
  kind: "spar",
  title: "Loser Buys Breakfast",
  place: "The black sand, before the drums",
  start: [
    `I come at you, you knock it away, and you wait till it’s nearly THERE. Loser queues for breakfast. I’ll have the river fish, and don’t let Rong give you a small one.`,
    `Boots off! It’s warm, the sand, it’s been on the mountain all night. Right. Stick up. I’m going to be horrible to you, pretty one.`,
    `Shh! The bugler’s not up yet. It’s the only quiet there is. We’ll hit each other nicely till he starts.`,
    `I dreamed I beat you at this. I got a bun for it. So I’m in a very good mood, and I’m coming in from the left. That’s a lie. Stick up.`,
  ],
  mid: [
    `Wait. Wait! You flinched. That was only my ELBOW.`,
    `Now! Ha! Hear that crack? That’s right on the bone of it.`,
    `Watch my hips, not the stick. No, for the FIGHTING.`,
    `Too soon! You swatted a ghost! There, that’s the real one.`,
    `I’m not even puffed. I’m not. That’s the horse.`,
    `Lovely! Who taught you that? Me? I’m marvellous.`,
    `Last one’s the big one. I’m only telling you because I like your teeth.`,
  ],
  splendid: [
    `Every one! You turned every bloody one, and you were YAWNING! *She’s dropped her stick and got you round the neck, all sweat and sand.* I’ll get breakfast. I’ll get you two. I’ll carry it in on my HEAD!`,
    `My arm’s dead! Look, it’s just hanging there! That’s the last one you met, you met it so square that it went all the way up. HA! There’s lads who’ve served me ten years and never rung me like that!`,
    `Nothing got through. I threw you the one that killed the captain at Red Kettle, and you put it to one side like a curtain. *She scratches her neck.* I’d stopped holding back. I ought to’ve said.`,
  ],
  fair: [
    `Two in, two out. That’s honest work. Halves, then. You carry the bowls, I’ll carry the bread, and I’ll shove people out of your way.`,
    `Good. You’re late on the low one. You were looking at my face, weren’t you? I’ve told you, there’s nothing on it but a scar and what I had last night.`,
    `I got your knee, you got my thumb, and we both said the same word. I call that a draw. Whoever’s least limping can queue.`,
  ],
  poor: [
    `*She’s hauling you up by your belt, wheezing.* You ducked INTO it! Nobody ducks INTO it! Is that your nose? That’s all right, it was always a bit straight. Come on. I’ll get the fish.`,
    `You’re asleep! I’ve been hitting a sleeping man! *She knocks the sand off your back with a good deal of vigour, and then rather less.* Bad night? Sit down here. We’ll watch it get light. I’ll say you won.`,
  ],
  talks: [
    {
      id: "fengling_p_bugle",
      line: `Here he comes. Listen. *From the wall there’s a noise like a cow in a cupboard.* He’s twelve. He’s been at it a year. He plays that every morning, and four thousand men get up and pretend they don’t mind.`,
      replies: [
        {
          say: "Why not get another bugler?",
          back: `He asked me for it. He’d walked from the salt pans. I said, can you play? He said, “I can learn, if you’re not in a hurry.” *She listens to him miss the high one.* I’m not in a hurry.`,
          later: `He got the high note! This morning! Four thousand men were lying there, and he got it, and there was this ROAR. He was so frightened that he fell off the wall. He’s all right. He landed on Bao.`,
        },
        { say: "He’s getting better.", back: `Is he? You’re a rotten liar. *She’s very pleased, though.* He’s down to only two wrong ones. I’ve got used to where they go. If he got it right I’d sleep straight through it.` },
      ],
    },
    {
      id: "fengling_p_stick",
      line: `This stick’s a broom. Was. I learned with a broom, round the back of the wagons, because you could always say you were sweeping. I’ve had swords given me by kings. I never got the hang of any of them till I’d thought, it’s only a broom.`,
      replies: [
        { say: "Who taught you?", back: `Nobody. I watched the lads drill, from underneath a cart, so I only ever saw the feet. *She draws it in the sand with her toe: step, step, turn.* It’s why I’m good at feet. I was a grown woman before I found out what they did with their arms.` },
        {
          say: "Teach me the broom way.",
          back: `Give me your hands. Lower. You’re not killing anybody, you’re just getting the dirt out of the door. *She does it with you, from behind, with her chin on your shoulder.* And round. And OUT you go. There. You’ve just killed a baron.`,
          later: `I caught Bao doing it. The broom one, that I showed you. At the back of the stores, with an actual broom. He said, “I’m sweeping, ma’am.” He’d got a whole imaginary baron down.`,
        },
      ],
    },
    {
      id: "fengling_p_scar",
      line: `Ask me about this one. Go on. The little one, on my chin. Everybody asks about the big ones. I’ve got songs for the big ones. Nobody ever asks about that, and it’s my favourite.`,
      replies: [
        { say: "How did you get it?", back: `A pie. I was seven. It was cooling on a tailboard, and I went up for it like a squirrel, and I came down on my face. *She sticks her chin out so you can see.* I’d still got the pie. I ate it with blood all down me. It was RABBIT.` },
        { say: "Let me guess. Pudding.", back: `PIE! You’re good! *She’s delighted, and then she looks at you with her eyes narrowed.* You could’ve said a sword. You were being nice to me, and you still went for pudding. I don’t half like you.` },
      ],
    },
    {
      id: "fengling_p_breakfast",
      line: `I’ve been thinking about it, and I’ve worked it out. I’ve bought you more breakfasts than anybody alive. And I don’t lose THAT much. I just thought I’d say so before you did the sum yourself.`,
      replies: [
        {
          say: "You’ve been letting me win.",
          back: `I have NOT! I’d never! That’s an insult to the stick! *She walks off about ten paces, and comes back.* Twice. All right, five times. You’d been up all night with that treaty, and you’d got a face like a wet boot. You liked the fish.`,
          later: `I asked Rong to give you the big fish. I said it was because you’d won. She said, “Did he?” I said, “Shut up, Auntie.” She gave you two.`,
        },
        { say: "I’ve been letting you lose.", back: `You’ve been... *It goes in slowly.* No. Hang on. If you’re letting me lose, and I’m letting you win, then who’s been FIGHTING? *She starts to laugh, and has to sit down in the sand.* We’re both cheats! It’s the same way round!` },
      ],
    },
    {
      id: "fengling_p_dark",
      night: true,
      line: `Can’t sleep either? Come on, then. No sticks. We’ll do it with our hands, in the dark, slow, and you’ve got to guess where I’m coming from. *You can hear her circling, barefoot, not very quietly.* First one to touch the other’s neck.`,
      replies: [
        { say: "You’re behind me.", back: `*A breath, warm, just under your ear.* You could hear me smiling, couldn’t you? Everybody says that. *Two rough fingers come to rest on the side of your neck and forget to go away.* I win. I don’t know what I win. Stand still, I’m thinking.` },
        { say: "Stand still, and let her.", back: `That’s not FAIR! You’re supposed to dodge! *Her hand’s there all the same, flat on your throat, where the pulse is.* Gods. You’d let me do anything, wouldn’t you? Right. Bed. Go on, before I carry you there and frighten the sentries.` },
      ],
    },
  ],
};
