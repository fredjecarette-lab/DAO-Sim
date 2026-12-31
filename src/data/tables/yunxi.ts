import type { TableWords } from "./types";

/** Fairy Yun Xi at the game table: gentle, unhurried, and quietly wicked as soon as she is winning. */
export const TABLE_YUNXI: TableWords = {
  id: "yunxi",
  love: ["crane", "draughts"],
  poor: "tiles",
  pick: {
    tiles: `Must we? Granny Wen has beaten me at this since she was nine. I owe her forty baskets of eggs.`,
    four: `Four in a row. It looks so innocent. The terrace children have made grown fishermen weep with it.`,
    draughts: `Ah. My brothers taught me this one with pebbles and beans. They ate the beans when they were losing.`,
    shogi: `I like that the captured are given new work. It is the only sensible war I have ever heard of.`,
    crane: `My mist will not help it fly, Sect Master. I have spoken to it. It has made no promises.`,
    pitch: `For ten years I caught whatever two children threw. How difficult can it be to do the throwing?`,
  },
  greet: {
    first: `Sit, Sect Master. I must warn you that I have played nobody but Granny Wen for thirty years, and she cheats. I have picked up her habits without meaning to. Will you have tea first, or the humiliation?`,
    day: [
      `There you are. The kettle and I had a small wager on when you would come, and the kettle has won.`,
      `Come in, Sect Master. I have hidden the petitions under that cushion. Sit on them firmly, please.`,
      `I have been sensible for hours. Be so kind as to put a stop to it.`,
      `Sit, sit. Elder Sister Qing believes I am reconciling the egg accounts, and you are going to be the reason I am not.`,
      `You have ink on your chin. I noticed it at once, and I had meant to say nothing until I was winning.`,
    ],
    night: [
      `Everyone sensible is asleep, my hair is down and the kettle is off. You will find me a less patient opponent at this hour, {name}.`,
      `You are coming to bed by way of the games table. I approve. Sit close; my feet are cold, and I have plans for your lap.`,
      `I have sent the mist to lie down, and it is sulking by the door. That leaves only us, and no witnesses to how I play.`,
    ],
    soon: [
      `I had not yet washed your cup. I confess I was in no hurry to.`,
      `You were gone so briefly that the cushion is still warm. I know, because I was sitting on your side.`,
      `Did you forget something, Sect Master? Or am I the something?`,
    ],
    missed: [
      `There you are. I made tea for two every evening, and drank both, and have slept very badly as a result.`,
      `I did not count the days. The mist counted them for me, in pebbles, along the sill. It is a terrible gossip.`,
      `Let me look at you. Thinner, or only tired? Sit down before you answer. I shall know in either case.`,
    ],
    afterWin: [
      `You beat me last time. I have thought of it with perfect serenity on nine separate occasions.`,
      `I told Granny Wen that you won. She has sent you eggs, and me her sympathy.`,
      `I have been practising since you won, Sect Master. The children were merciless teachers, and one of them bites.`,
    ],
    afterLoss: [
      `I was unkind to you last time. I have searched my conscience for regret and found only a rather pleasant memory.`,
      `You lost so gracefully last time that I felt a pang. It has passed. Shall we?`,
      `Come for your revenge, Sect Master? I have warmed the very cup you sulked into.`,
    ],
  },
  checkIn: {
    ask: [
      `Before we begin, how was your day? The true version, please. I have petitioners for the polite one.`,
      `How are you, Sect Master? I ask everyone that. I am asking you because I should like to know.`,
      `You sat down like a man setting down two full buckets. Tell me about your day.`,
    ],
    moods: {
      good: {
        say: "Good. Better now.",
        back: `Then I shall pour the better tea, the one I tell guests we have run out of. Now, the best part, and slowly. I like to watch it arrive on your face.`,
        later: `You were happy when you last sat here. I have been using it as a lamp ever since. Is there any oil left in it?`,
      },
      tired: {
        say: "Tired. Bone tired.",
        back: `Then feet on this cushion, and give me your hands. No, leave the game; it will not wander off. Shut your eyes for one pot of tea. I have watched over a whole valley. I can manage one man.`,
        later: `Did you sleep, after last time? Show me your eyes. Hm. Better. I had the good pillow aired, in case you had been lying to me.`,
      },
      rough: {
        say: "Rough. I’d rather not say.",
        back: `Then do not say. I shall talk, and you may nod. Grandfather Lu’s goat has eaten a marriage contract, and both families are secretly relieved. There. Your shoulders have come down a finger’s width.`,
        later: `You came in heavy last time, and I pretended not to worry. I was very good at it. How is that day sitting on you now?`,
      },
      missed: {
        say: "I missed you.",
        back: `Oh. *She pours the tea neatly beside the cup.* You might warn a person. I missed you too, in the mornings mostly, when I turn round to tell you something and find I have told a crane.`,
        later: `You said you missed me, last time. I have told no one. The crane knows, but it is discreet.`,
      },
    },
  },
  quips: {
    yours: [
      `Oh, that was rude. Do it again, slowly.`,
      `I saw that coming. I was admiring it on the way.`,
      `Hm. I shall remember that you did that.`,
      `Very pretty. Granny Wen would have pinched you for it.`,
      `You might at least look sorry, Sect Master.`,
      `My tea has gone cold out of sheer respect.`,
    ],
    hers: [
      `Did that hurt? I did it as gently as I could.`,
      `There. I have been saving that since you sat down.`,
      `Forgive me. No, on reflection, do not.`,
      `A hundred years of patience, and this is what it was for.`,
      `More tea? You look as though you need some.`,
      `That was the mist’s idea. I merely agreed with it.`,
    ],
    think: [
      `Take your time. I have outlived quicker men.`,
      `You frown with only the left eyebrow. Did you know?`,
      `I am thinking. The humming is part of it.`,
      `Eat something while I decide. The dumplings are for you.`,
      `Do not watch my hands. Watch my face. It lies better.`,
      `My mist is reading over your shoulder. I have asked it to stop.`,
    ],
    ahead: [
      `I would let you win, but I respect you far too much.`,
      `You are being very brave about this.`,
      `Breathe, Sect Master. It is only a thorough defeat.`,
      `I ought to feel worse about this than I do.`,
    ],
    behind: [
      `I am not losing. I am being hospitable.`,
      `If I sighed, it was at the tea.`,
      `Please do not be kind. I could not bear it.`,
      `Someone has been practising behind my back.`,
    ],
    night: [
      `You are looking at my collar, {name}, and not at the game.`,
      `My foot is in your lap by accident. It is staying on purpose.`,
      `I can wait all night. I would rather not.`,
      `Put out that lamp. I know where everything is.`,
      `Lose a little faster, would you? The bed is getting cold.`,
      `When you frown like that, I forget what I was plotting.`,
    ],
  },
  lost: [
    `Well played. I shall be gracious about it until you have left the room.`,
    `You have beaten the guardian of the valley. There used to be a penalty for that. It was mostly weeding.`,
    `Ask me what you like, then. I have promised myself not to hide behind the teapot.`,
    `Oh, I do not mind losing. *There is a neat rim of frost round the teapot.* I do not mind at all.`,
  ],
  won: [
    `I won. How dreadful for you. Have a dumpling, and tell me which part hurt the most.`,
    `In my valley there is a lotus crown for this. I shall wear an imaginary one, and you will have to look at it.`,
    `Mine, I think. Do not bow, Sect Master. It only makes me worse.`,
    `I must send word to Granny Wen at once. One word. She will know which.`,
  ],
  draw: [
    `Neither of us. How peaceful. I find I hate it.`,
    `Even. Elder Sister Qing would have us split the last dumpling. I would sooner fight you for it.`,
  ],
  talks: [
    {
      id: "yunxi_chimes",
      line: `A man climbed all hundred and eight terraces today to complain that his neighbour’s wind chimes are smug. I heard both sides, and then I went down and heard the chimes. They are smug.`,
      replies: [
        {
          say: "What did you rule?",
          back: `That he must hang up his own and let them argue it out. The whole row has been jangling since, and both men are blissfully happy. I have made it worse, and been thanked for it.`,
          later: `About those chimes, Sect Master. There are now nineteen, and the row calls itself an orchestra. I am not to be told that I caused it.`,
        },
        {
          say: "Smug how?",
          back: `They ring half a breath after everyone else’s, as if to correct them. I know that tone very well. I have used it on visiting elders.`,
        },
        {
          say: "Maybe he’s just lonely.",
          back: `He is seventy-four, and there was one bowl on his shelf. Yes. I gave him two cups of tea and asked him to come up next week and complain again. He said he would have to think of something.`,
          later: `My old man of the chimes came back to complain, as arranged. This time it was the moon. He brought cake.`,
        },
      ],
    },
    {
      id: "yunxi_chrysanthemum",
      line: `I have a confession, since you are drinking it. I cannot bear chrysanthemum tea. I said I liked it once, sixty years ago, to be polite, and now I own nineteen jars.`,
      replies: [
        {
          say: "I’ll drink it for you.",
          back: `All nineteen? That is the most gallant thing anyone has offered me in decades. Begin with the blue jar. It is the least like wet hay.`,
          later: `I have opened the second jar of chrysanthemum, Sect Master. You did promise. I had not expected you to look so brave about it.`,
        },
        {
          say: "Tell them the truth.",
          back: `Auntie Shu picks it herself, on her bad knee, and watches my face while I sip. Yes, I know what I say about kind lies. This is the one I tell. You may think less of me.`,
        },
        {
          say: "Send it to Chi Lian.",
          back: `*A truly unsaintly light comes into her eyes.* With a card. In neighbourly affection. Oh, you are a terrible influence, Sect Master, and I am going to need a great deal of ribbon.`,
          later: `The chrysanthemum went to the Gorge, all nineteen jars, in ribbon. Chi Lian writes that it is perfect for soaking her feet. We are both delighted.`,
        },
      ],
    },
    {
      id: "yunxi_bucketface",
      line: `At twenty-one I practised a face in a bucket of water, so that farmers three times my age would stop patting my head. The valley calls it serenity. Would you like to see the others?`,
      replies: [
        {
          say: "All of them, please.",
          back: `This one is for boundary quarrels. This is for poetry read at me. And this... *Her nose wrinkles, and a laugh gets out first.* No, that one is new. It seems to work only when you are here.`,
        },
        {
          say: "I’ve seen the best one.",
          back: `Have you? When? No, do not say, or I shall start doing it on purpose and ruin it. ...Was it the time I dropped the ladle?`,
          later: `I caught sight of myself in the kettle while I was thinking of you. So that is the face. It is quite undignified. I have decided to keep it.`,
        },
        {
          say: "Show me the bucket face.",
          back: `*She goes perfectly tranquil. It is rather terrible.* Now look at my ears. They turn pink; they always have. All these years of being gazed at, and nobody has ever once looked at the ears.`,
          later: `You looked at my ears the moment you sat down. I knew it was a mistake to tell you.`,
        },
      ],
    },
    {
      id: "yunxi_nocough",
      line: `Little Yue writes that she is eating properly, sleeping early and has no cough. She has underlined no cough. You live on the same mountain, Sect Master. Does she cough?`,
      replies: [
        {
          say: "She’s well. I promise.",
          back: `Thank you. *She folds the letter along its old creases.* I shall go on worrying, you understand. It was never a matter of evidence. But I shall do it with more tea and less pacing.`,
        },
        {
          say: "Ask her something else.",
          back: `You are quite right, and I dislike it. When she was twelve she told me I watched her like a soup. Very well. I shall write and ask her something that is not about her lungs.`,
          later: `I asked Little Yue what last made her laugh. Four pages, Sect Master. All those years, and I had been asking that child the wrong question.`,
        },
        {
          say: "I’ll make her wear a scarf.",
          back: `She will say it itches. It does itch; I knitted it. Tell her the Fairy says an itch is a small price. Then tell her Yun Xi says to put a silk one underneath.`,
          later: `Little Yue has written to complain about a scarf. She used the word tyranny. I am so very pleased with you.`,
        },
      ],
    },
    {
      id: "yunxi_kettletalk",
      line: `Elder Sister Qing says I talk to the kettle. I do. It is the only thing in the pavilion that raises its voice, and I like to encourage it. Whom do you talk to, when nobody is listening?`,
      replies: [
        {
          say: "You, lately.",
          back: `Me? What do I say? I hope I am wise. I hope I am not telling you to eat something. *She busies herself with the lid.* You may go on, you know. I shall try to hear.`,
          later: `I answered you the other day, aloud, in an empty room. I thought you should know that I have started doing it too.`,
        },
        {
          say: "My sword. It never argues.",
          back: `How restful for you, and how dull for the sword. Bring it next time and set it by the kettle. The kettle has strong opinions about ironwork.`,
        },
        {
          say: "Nobody. I just think.",
          back: `Then think one thing aloud, here, however small. I shall not pick it up and turn it over. I only want to know that it was there.`,
        },
      ],
    },
    {
      id: "yunxi_shoes",
      line: `I own eleven pairs of shoes, Sect Master, and can wear none of them. All these years on wet moss have given me the feet of a heron.`,
      replies: [
        {
          say: "Show me the heron feet.",
          back: `Certainly not. I have a position to keep up. *One bare foot appears from under the hem, spreads its toes and vanishes.* There. Speak of it to no one.`,
        },
        {
          say: "Then why keep eleven pairs?",
          back: `Every cobbler in the valley makes the guardian one pair, to show what he can do, and then watches my hem for a month. I wear them to the door and take them off behind the screen, like a thief.`,
          later: `I wore the red shoes in public, Sect Master, down to the hundred and second terrace. The cobbler wept. I have a blister the size of a lotus seed.`,
        },
        {
          say: "I’ll carry you, then.",
          back: `Down a hundred and eight terraces, past every family I have? Granny Wen would need to lie down. *A pause, in which she fails to dislike it.* From which terrace, did you have in mind?`,
        },
      ],
    },
    {
      id: "yunxi_handkerchiefs",
      line: `I had a cold last month, and told the valley I was in contemplation. I contemplated eleven handkerchiefs. What are you like when you are ill, Sect Master?`,
      replies: [
        {
          say: "Unbearable.",
          back: `Good. So am I, I believe, though nobody has been let near enough to confirm it. We shall take it in shifts. I warn you that I make broth, and that it must be finished.`,
        },
        {
          say: "I’m never ill.",
          back: `*She regards you over the rim of her cup for some time.* I said that for years. Then one morning I bowed to a door. Tell me when you meet yours, and I shall bring a cold cloth.`,
        },
        {
          say: "I hide it too.",
          back: `Then let us be sensible for once. You will send me word when you sneeze, and I shall send you word when I do, and neither of us will be wise about it alone.`,
          later: `You have not reported a single sneeze. Either you are well, or you are in breach of our treaty. Come here and let me feel your forehead.`,
        },
      ],
    },
    {
      id: "yunxi_frogs",
      line: `The terrace children have sent me with questions for you. Do you sleep beside your sword, do you like frogs, and are you ever frightened? They will not accept a wise answer. They have had enough of those from me.`,
      replies: [
        {
          say: "Yes, yes and yes.",
          back: `All three, and so quickly. *She writes it down with great care.* The small one with no front teeth will be so relieved. She thought she was the only person who was ever frightened of anything.`,
          later: `Your answers were well received. The small one sleeps beside a stick now, and has named a frog after you. It is a very handsome frog.`,
        },
        {
          say: "I like frogs very much.",
          back: `I thought so. You have a look, near ponds. They will bring you some, you understand. In a bucket. You will be expected to know them all by name.`,
          later: `There is a bucket by the door for you, Sect Master. Do not lift the lid quickly. The children were told you like frogs, and they have been thorough.`,
        },
        {
          say: "Tell them: only of you.",
          back: `Of me? I am restful. The whole valley says so. *The air drops half a degree, by way of demonstration.* Very well. I shall tell them you are a man of sound judgement.`,
        },
      ],
    },
    {
      id: "yunxi_n_pins",
      night: true,
      line: `You have taken out a hairpin each time you thought I was not looking. That is four, {name}. Soon my hair will come down, and then I shall be of no use to anyone.`,
      replies: [
        {
          say: "That was the plan.",
          back: `It is a good plan, with one fault. *She draws out the fifth herself and lays it in your palm, still warm.* You supposed I would be slow to notice, and slower to help.`,
        },
        {
          say: "Shall I put them back?",
          back: `With those hands? You would be at it until dawn. ...Oh. I see. Come round to this side of the table, then, and be as clumsy as you like.`,
        },
        {
          say: "I’ve been counting them down.",
          back: `Have you. *The colour climbs slowly out of her collar.* Everyone in the valley admires that knot. You are the first to look at it as something in the way.`,
          later: `I have put my hair up with only three pins, you will notice. I thought I might save you some time.`,
        },
      ],
    },
    {
      id: "yunxi_n_ribbon",
      night: true,
      line: `The pedlar’s new book has a chapter I can read only through my fingers. The ferryman does something with a ribbon. I do not believe it can be done sitting in a boat.`,
      replies: [
        {
          say: "We should find out.",
          back: `As scholars. *The book falls open at the page by itself, which is damning.* He begins at the wrist, it says. After that there are only three dots, which I have always thought cowardly of the author.`,
          later: `I have written to the author of the ferryman book, under another name, with a correction concerning the ribbon. I signed it as a scholar in the field.`,
        },
        {
          say: "Read it to me.",
          back: `In my petitions voice? Very well. *She reads four lines, perfectly level, and closes the book.* The rest I know by heart. It is better without paper in the way. Come here.`,
        },
        {
          say: "What colour was the ribbon?",
          back: `Green. *She looks down at her own sash, which is green, as though it had just arrived.* How curious. I dressed without a thought in my head. My ears are pink, are they not?`,
        },
      ],
    },
    {
      id: "yunxi_n_walls",
      night: true,
      line: `I was a quiet woman for a hundred years, {name}. I am now told that my chamber walls are thin. Elder Sister Qing told me, over breakfast, without looking up from the eggs.`,
      replies: [
        {
          say: "What did you say?",
          back: `That the valley breathes loudly some nights. She said, so I heard. *She hides her face in both hands, and her shoulders shake.* I am a hundred and twenty. I have never been so proud of anything.`,
        },
        {
          say: "Thicker walls, then.",
          back: `I have asked the carpenter. He wished to know what for, and I said the wind. He is bringing felt, {name}, a whole cartload of it, and he winked at me.`,
          later: `The felt is up. Elder Sister Qing says she sleeps beautifully now, and that she rather misses it. I had to leave the room.`,
        },
        {
          say: "I liked it.",
          back: `Did you? *Her bare foot finds yours under the table and stays there.* Then I shall not apologise for it. Nor, I think, shall I make the least effort to behave tonight.`,
        },
      ],
    },
    {
      id: "yunxi_n_slowly",
      night: true,
      line: `Will you be here when I wake? I do not ask it to hold you. I only want to know whether I may wake slowly.`,
      replies: [
        {
          say: "I’ll be here. Wake slowly.",
          back: `Then I shall sleep like a terrace girl, with my mouth open and one arm hanging out of the bed. You have been warned. It is not how the songs describe me.`,
          later: `I woke slowly, as instructed. It took most of a morning. I recommend it, and I should like to do it again soon.`,
        },
        {
          say: "I’ll wake you myself.",
          back: `How? No, do not tell me; let me lie there and guess. *Her thumb moves across your knuckles.* I have always been the one who wakes the valley. I should very much like to be the valley.`,
        },
        {
          say: "If I must go, I’ll tell you.",
          back: `That is the best answer, and the least pretty. Wake me, say it, and let me be cross about it with my eyes shut. Then leave me your robe. It is warm, and I am not proud.`,
          later: `I have taken your grey robe hostage, in case you should ever have to leave early. I am only being prepared.`,
        },
      ],
    },
  ],
  asks: [
    {
      id: "yunxi_goose",
      title: "The first thing you stole",
      text: `A goose. I was eight, and it was meant for my cousin’s wedding supper, and it had looked at me. I put it under my bed and told it to be quiet. It was not quiet. When my father asked what was honking, I said I had a cough. My elder brother coughed like a goose for two days to cover for me; he was really very good. They found it, of course. By then it had a name, so nobody could eat it. *She turns her cup, smiling into it.* It lived nine years, Sect Master, and it bit me on every single day of them.`,
    },
    {
      id: "yunxi_advice",
      title: "Your worst advice",
      text: `A young man came up the stair and asked me how to win a girl. I had just finished a novel. I told him to write her a poem. He wrote one of eleven pages, and stood on her terrace wall and read it, and the next morning she climbed up here and asked me, as her guardian, to make it stop. They have been married for forty years. On every anniversary he gets out all eleven pages. She sits through it with her hands folded, and looks up the hill, straight at me, from the first line to the last.`,
    },
    {
      id: "yunxi_whatmistknows",
      title: "What your mist tells you",
      text: `Everything, and most of it dull. It touches every sill in the valley, so I know who has wet feet, whose bread is burning and who is kissing whom behind the net sheds. People think me wise, Sect Master. I am merely well informed. Once a widow asked me whether it was too soon to be happy, and I told her that the man two doors down had been standing at his window with a clean collar on every evening for a month. *She lifts one shoulder.* They thought I had seen it in a vision. I had felt him pacing.`,
    },
    {
      id: "yunxi_burntsupper",
      title: "A dream you keep having",
      text: `It is very small. There is a house with a bad roof, somewhere flat, with no stair to it at all. I am cooking, and I have burnt it. Someone in the next room calls out to ask whether that is burning, and I say no. That is the entire dream. I wake up quite absurdly happy. I have had it for years. *She lines up two dumplings that did not need it.* The voice in the next room used to be nobody’s in particular. I mention, purely as a matter of record, that lately it is yours, and that you eat it anyway.`,
    },
    {
      id: "yunxi_voices",
      title: "What you’re afraid of losing",
      text: `Voices. Faces stay, I find; I could draw you everyone I ever knew. But the voices go. I had my mother’s laugh until I was seventy or so, and then one morning I reached for it, as one reaches for a cup, and there was only the shelf. So I listen now. I listen very hard. You will have noticed that I sometimes ask you to repeat a thing, Sect Master, when I am sitting no further from you than this. *A small, guilty smile.* My hearing is perfect. I was putting it away.`,
    },
    {
      id: "yunxi_charcoal",
      title: "Chi Lian, honestly",
      text: `When I was forty I had a fever, and the valley went cold. One morning there was a cart standing at the valley mouth with no driver: forty sacks of charcoal, the slow-burning kind, each tied at the neck with red cord. No note. There is one place in the south that ties its sacks with red cord. When I was well I wrote and remarked that we had been having unusually warm weather. She replied that she could not imagine what I meant, and that my handwriting looked poorly. We have never mentioned it since. I keep the cord. If you tell her so, I shall have to move.`,
    },
    {
      id: "yunxi_lanshu",
      title: "Who taught you",
      text: `Old Fairy Lan Shu, who was guardian when I was small. In the paintings she is all sleeves and moonlight. The real one kept boiled sweets in her scabbard, because, she said, she was far more often asked for a sweet than for a sword. She had bad knees and swore at every step. She once bit a magistrate. I asked her how I would know when I was a proper guardian, and she said, when they stop bringing you their triumphs and start bringing you their stupid mistakes. *She looks down at her hands.* It took eleven years. A boy came up with his head stuck in a pot.`,
    },
    {
      id: "yunxi_inn",
      title: "If you weren’t the guardian",
      text: `I should keep an inn, and not a good one. Four rooms on a busy road, with names instead of numbers, and soup that is always too salty. And I should be rude, Sect Master. I have thought about this a great deal. A man would complain of the pillow, and I would tell him it had not complained of him. I would know everybody’s business and be allowed to say so. At the end of the night I would sit on the step with my feet in a basin and count the takings wrong. *She sighs, entirely happy.* I have even chosen the cat.`,
    },
    {
      id: "yunxi_lastone",
      title: "Your worst habit",
      text: `I eat the last one. Of anything: dumplings, candied plums, a cake that was plainly being saved. And then, I am ashamed to say, I look round the room with mild concern and ask who can have eaten it. I have blamed the mist for decades. Once I let a visiting abbot apologise for a sesame bun he had never touched. *Her eyes go to the dish between you, and yours follow. It is empty.* There was one there a moment ago, was there not? How strange. How very strange. You really ought to watch that mist, Sect Master.`,
    },
    {
      id: "yunxi_n_thumb",
      title: "When you first wanted me",
      night: true,
      text: `It was not romantic. You were reading through a petition of mine, a long one about drains, and you licked your thumb to turn the page. That is all you did. I had been speaking, I believe, and I stopped. I went on looking at that thumb for the whole of the second page and did not hear a word about drains. Then I went out and stood in the spring up to my waist until I could remember my own name. *She reaches over and takes your hand, and turns it palm up, unhurried.* This one. I have been meaning to have a word with it ever since.`,
    },
    {
      id: "yunxi_n_halfasentence",
      title: "What you like best",
      night: true,
      text: `The moment before. You will be telling me something quite sensible, about gates or granaries, and halfway through a sentence you look at me, and the sentence simply stops. You do not even notice that you have dropped it. I have a collection of those. There is one about roof tiles I am especially fond of; I never did learn what was wrong with the roof tiles. *Her voice has gone low, and she has moved the lamp to the far side of the table.* Tell me something sensible now, {name}. Go on. I should like to see how far you get.`,
    },
    {
      id: "yunxi_n_tray",
      title: "What you’d like to try",
      night: true,
      text: `To be kissed with my hands full. I have given it some thought. I should be carrying a tray, the large one, with the good cups on it, so that I could not put it down and could do nothing about you whatever. You might take your time. You might begin at the back of my neck, where I cannot see you coming, and I should have to stand there, perfectly balanced, being a guardian. *Her breath is not quite even.* I do not expect the cups would survive. I have therefore bought cheap ones. They are on the shelf, {name}, and so is the tray.`,
    },
  ],
  hers: [
    {
      id: "yunxi_h_smallest",
      line: `I have won, so I may ask. What is the smallest thing that has ever made you happy? I do not want the best one, Sect Master. I want the smallest.`,
      replies: [
        {
          say: "Dry socks.",
          back: `*She laughs aloud, a terrace girl’s laugh, and claps a hand over it.* Dry socks. The terror of the Nine Provinces. Oh, I shall never be frightened of you again, and I shall always keep a pair by the stove.`,
          later: `They are by the stove, where I said they would be. Go on. Put them on. I warmed them.`,
        },
        {
          say: "Someone saving me a seat.",
          back: `Ah. *She moves the cushion beside you a finger’s width straighter, and does not look up.* Then you ought to know this one is not kept for guests. Elder Sister Qing sat there once. I was very nearly rude.`,
        },
        {
          say: "This tea, just now.",
          back: `This is the everyday tea. It is mostly stalks. *She looks into her own cup, a little bewildered.* How odd. It has improved.`,
        },
      ],
    },
    {
      id: "yunxi_h_tiresome",
      line: `Which of my habits do you find the most tiresome? I shall know if you are being kind, and I shall be colder about that than about the truth.`,
      replies: [
        {
          say: "You refill my cup too soon.",
          back: `Do I? *Her hand has already gone to the pot, and she looks at it as if it were somebody else’s.* It is because an empty cup would mean that you were going. There. I did ask.`,
          later: `Your cup is empty, Sect Master, and I have not touched it. I want you to appreciate what this is costing me.`,
        },
        {
          say: "You win smugly.",
          back: `I win serenely. *Even the mist by the door seems to be smirking.* ...It may be that from the outside there is very little difference.`,
        },
        {
          say: "You never say you’re tired.",
          back: `No one ever wrote down what happens next, if a guardian says so. *She sets her cup aside.* I am a little tired. There. Nothing has fallen down. How very interesting.`,
          later: `I am rather tired today. You see? I am getting quite good at it. Come and be tired with me.`,
        },
      ],
    },
    {
      id: "yunxi_h_emptyday",
      line: `Suppose I gave you one whole day with nothing in it, and took away your sword, your seal and your boots. What would you do, Sect Master?`,
      replies: [
        {
          say: "Sleep till noon.",
          back: `I hoped you would say so. I would hang a sign on the gate, and stand in front of it, and be extremely polite to people until they went away.`,
        },
        {
          say: "Fish, badly.",
          back: `Barefoot, with no luck at all, and no one waiting for you to be right about anything. Yes. I can see it perfectly. I seem to be sitting beside you, scaring off the fish.`,
          later: `I have found the exact spot for your empty day. A flat rock, some shade and hardly any fish. I sat there a while, to try it.`,
        },
        {
          say: "Ask for my boots back.",
          back: `You would last until breakfast. *She shakes her head slowly.* I know, because I once gave myself such a day, and by the second hour I had weeded a stranger’s garden. We are not well, you and I.`,
        },
      ],
    },
    {
      id: "yunxi_h_lookedafter",
      line: `Do you let people look after you? It is a plain question, Sect Master, yes or no. I have already guessed, and written it on this napkin.`,
      replies: [
        {
          say: "When it’s you, yes.",
          back: `*She turns the napkin over. It says no. She folds it very small and puts it in her sleeve.* I am seldom so pleased to be wrong. Give me that cuff. The button is hanging by a thread.`,
          later: `Your cuff has held, I see. I used the strong thread. Is there anything else hanging? I have the basket with me.`,
        },
        {
          say: "No. I’m learning.",
          back: `That is what it says, almost word for word. *She shows you.* We shall begin with something small. I am going to put this shawl round you, and you are going to say nothing brave about it.`,
        },
        {
          say: "Do you?",
          back: `That is a very neat step sideways. *But she has gone faintly pink.* No. I bite. Metaphorically. Granny Wen used to leave soup outside the door and run. You might try it without the running.`,
        },
      ],
    },
    {
      id: "yunxi_h_cannotsleep",
      line: `What do you do when you cannot sleep? I ask as a colleague. I have weeded by moonlight, counted lamps and once alphabetised a spice rack.`,
      replies: [
        {
          say: "Walk the walls.",
          back: `In all weathers, telling the guards you are inspecting something. *She nods, as one craftsman to another.* Next time, look towards Azure Mist. If there is one lamp too many, that is me, keeping you company.`,
          later: `I put out the extra lamp again, very late. I do not know whether you were walking. I liked to think of someone knowing what it was for.`,
        },
        {
          say: "Lie there and pretend.",
          back: `Ah, the performance. Breathing evenly, for the benefit of the ceiling. I did it for years. The ceiling was never convinced.`,
        },
        {
          say: "Alphabetised by what?",
          back: `*She blinks.* By smell. It made perfect sense at the time. Elder Sister Qing put cloves in the rice for a month and was too well bred to ask.`,
        },
      ],
    },
    {
      id: "yunxi_h_callme",
      line: `I should like to know what you call me when I am not in the room. The valley says the Fairy. Chi Lian has several, none suitable. And you?`,
      replies: [
        {
          say: "Yun Xi. What else?",
          back: `What else indeed. *She tries to drink from a cup she has already finished.* So somewhere my name is simply lying about, in use. I do not know why that should make my eyes sting. It is the steam.`,
        },
        {
          say: "Trouble, in very good sleeves.",
          back: `*She examines one sleeve, then the other, and cannot fault them.* I have been called many things by many poets, and not one of them ever thought to mention the tailoring. I accept the title.`,
          later: `Trouble has arrived, Sect Master. New sleeves. You are meant to notice.`,
        },
        {
          say: "The woman who always wins.",
          back: `Flattery, from the defeated. *She slides the plate of cakes an inch nearer to you.* It works, you know. It works disgracefully well. Say it once more, to the kettle this time.`,
        },
      ],
    },
  ],
  wishes: [
    {
      id: "yunxi_w_rod",
      title: "A fishing rod",
      text: `I have never caught a fish. I have been handed them, and lifted them out with a finger of mist, which is not fishing, it is shopping. The old men sit for hours and catch nothing, and look so contented. There is a rod in the chandler’s window, split bamboo, with a cork handle. I have walked past it four times. *She straightens her sleeve.* A guardian cannot be seen buying one. They would think the mist was broken.`,
      gift: "Buy the rod",
      granted: `*She unwraps it on her knees, very slowly, and runs a thumb down the cork.* “It is only bamboo,” *she informs you, in a voice that wobbles.* *Within the hour she is on the bank between two old spring-fishers, skirts tucked up, a straw hat on the back of her head, forbidding her mist to so much as look at the water.* *Nothing bites. The shadows go all the way round the rock.* *At dusk the float dips, she shrieks, Grandfather Lu shouts instructions, and out of the pool, streaming, comes a single waterlogged sandal.* *Yun Xi holds it up in both hands, radiant.* “I caught that,” *she says.* “Sect Master. I caught that myself.”`,
    },
    {
      id: "yunxi_w_umbrella",
      title: "A red umbrella",
      text: `You must not laugh. The pedlar had an umbrella in his pack, and it was red. It was the red of a shout. I have worn white and blue since I was twenty, and I stood there wanting that umbrella as a child wants a drum. *She glances about and drops her voice.* But red is her colour, you see. If word of it reached the Gorge, there would be a letter. There would be several.`,
      gift: "Buy the umbrella",
      granted: `*She opens it indoors, which is terribly bad luck, and stands beneath it with her face lit pink, turning the handle so that the whole ceiling spins.* “It is far too loud,” *she says.* “It is monstrous. I look like a festival.” *She walks to the mirror, and back, and to the mirror again.* *Next morning a hundred and seven families look up from their pools and see a scarlet dot proceeding along the top terrace in perfect dignity, under a clear sky.* *The letter from the Gorge arrives within three days. It is one line long, and she reads it to you twice, helpless with laughter:* “‘Finally. Lower it a little to the left, it’s hiding your face.’”`,
    },
    {
      id: "yunxi_w_puppets",
      title: "The puppet play’s ending",
      text: `When I was seven, a puppet troupe came up from the plains and played on the lowest terrace: a fox, a judge and a stolen moon. I fell asleep before the end. My brothers carried me home and told me how it ended, and admitted, years later, that they had both been asleep as well. *She smiles at her hands.* I have been wondering for over a century, Sect Master, what became of that moon.`,
      gift: "Hire the puppeteers",
      granted: `*It takes some finding, but there is an old couple in the plains who still have the fox, the judge and the moon, packed in straw.* *They play it by lantern light on the lowest terrace, with every child in the valley on the wall, and Yun Xi in the very front, on the ground, her arms round her knees.* *She does not blink. The judge blusters, the fox bows, and the moon, it turns out, was never stolen: it had gone to sleep in a well, and nobody had thought to look.* “Asleep,” *she whispers.* “It was only asleep.” *She is laughing, and her face is wet.* “Oh, they would have been so cross.” *She holds your hand until the last lantern is packed away.*`,
    },
  ],
  dress: [
    `You would like to choose? Very well. Nothing with bells on it. Elder Sister Qing would hear me coming, and I would never live it down.`,
    `My wardrobe is in your hands, Sect Master. It is mostly white. You will see why I welcome the help.`,
    `Choose, then. I reserve the right to blush, and to blame you if the valley asks.`,
  ],
  peek: {
    offer: [
      `You have earned a prize, {name}, and I have been wondering which. There are three things folded behind that screen. *She does not look at the screen.* Say which, and I shall go and be very quick.`,
      `I own a few things that the valley has never seen. I should put one on for you, I think. You choose. I shall look at the teapot while you do.`,
      `In the valley a good win is rewarded with lotus seeds. *She moves the dish of them out of reach.* I thought that you might rather see what I bought in the city. Which shall it be?`,
      `Take your time. I know how I look in every one of them, and I am enjoying your face very much.`,
    ],
    after: [
      `Well? Say something. No, do not; I can see your ears, {name}, and they have said it all.`,
      `There is a draught just here, and I have not moved out of it. I should like that to be noticed. *It is noticed.* Good.`,
      `You may tell me to go and change back. *She waits, hands folded, with the greatest politeness.* No? I did not think that I heard you.`,
      `The mist was supposed to cover rather more of me. We had words about it behind the screen. I let it win.`,
    ],
    hints: [`What the mist was hiding`, `Something I sent away for`, `The one I blushed to buy`, `What I wear when nobody calls`, `A little less than usual`, `Whichever makes you put down your tea`],
  },
};
