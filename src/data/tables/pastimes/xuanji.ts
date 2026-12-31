import type { PastimeWords } from "../friends/types";

// Matron Xuan Ji: bamboo shoots, before anybody’s up. You can’t see them. You find them through the soles of your feet.
export const PASTIME_XUANJI: PastimeWords = {
  kind: "forage",
  title: "Shoots Before Breakfast",
  place: "The groves, before it’s light",
  start: [
    "Shoes off, young man. A good shoot’s still under the ground, and the only thing that can find it is a foot. By the time you can see one, it’s a tree.",
    "Quietly. Widow Fu’s out here somewhere with a sack. We’ve been after the same shoots for eighty years, and we say good morning as if we were each just taking the air.",
    "Mm. It rained till three, and it’s warm. They’ll have come up half a hand in the night. Lift up the leaves as you’d lift somebody’s hair, and put them back.",
    "Hold my slippers. And my elbow. And that basket. I was going to say something wise about the dawn, and I’ve stood on a snail.",
  ],
  mid: [
    "Warmer. No, that’s a root. That’s MY foot.",
    "Feel that crack in the earth? Somebody’s in there.",
    "Leave the crooked one. It’s going to be interesting.",
    "Under your heel, young man. Don’t move. Oh, she’s a beauty.",
    "Two for the pot, and one for the bamboo. That’s the rule.",
    "Was that a boar, or Widow Fu?",
    "You’ve got lovely feet for this. I’ve said it now.",
  ],
  splendid: [
    "Look at them, fat as babies, and there’s not a bruise on any of them. We’ll go home by Widow Fu’s gate. It isn’t on the way. I’d just like to walk past it slowly.",
    "A whole basket, and the sun isn’t over the wall! *She stands there with mud up to her knees, humming.* I’m going to have three helpings, and then I’m going back to bed, and I’m not going to tell anyone why.",
    "Mm. You went straight to every one of them. Do you know, I’ve taught that to a hundred people, and they all look with their eyes. Give me your arm. No, I’m not tired. I’d just like it.",
  ],
  fair: [
    "That’s a very decent supper. One of them’s a pine cone, but it’s got a nice expression.",
    "We’d have had more, if I hadn’t stopped to talk. I always do stop. It’s most of what I come for.",
    "Some of these are a bit old. So am I, and I’m delicious if you slice me thin and don’t hurry.",
  ],
  poor: [
    "Three. And a boot. *She turns it over.* It’s Song Heng’s. He went home without it in the year of the big frogs. Well! I call that a very good morning.",
    "She’s been here before us. There’s a hairpin. She’s LEFT it, young man, on purpose, in the hole. *She starts to laugh, and has to lean on a bamboo.* Oh, that wicked old woman.",
  ],
  talks: [
    {
      id: "xuanji_p_fu",
      line: `We’ve never mentioned it, Widow Fu and I. We meet out here in the pitch dark with sacks, covered in mud, and she says, “I couldn’t sleep, Matron.” I say, “No more could I.” And we stand there, each of us sitting down very slightly, to hide the basket.`,
      replies: [
        {
          say: "Why not go together?",
          back: `And do what? Share? *She’s honestly shocked.* I’d have nobody to beat. She lost her husband in the winter of the great snow, and that spring I found that somebody had been at my best patch. I was furious. I was so pleased for her that I cried.`,
          later: `Widow Fu had the fever last week. So I went out before light, and I dug up her patch for her, and I left a note in the hole. It said, “HA.” She was out of bed by noon.`,
        },
        { say: "Who’s ahead?", back: `I am. By six baskets, since the old Emperor’s jubilee. She disputes the year of the flood. *She rinses a shoot, and holds it up to the light like a jewel.* I’ve asked for it to be put on my stone.` },
      ],
    },
    {
      id: "xuanji_p_feet",
      line: `When I first came here I’d one pair of shoes, and they were for being seen in. So I went up and down with buckets barefoot for the first two years. I knew every stone on that path in the dark. Then I was somebody, and they gave me slippers. And I couldn’t find my way to the well.`,
      replies: [
        {
          say: "You might take them off more often.",
          back: `In front of Elder Lu? He’d faint, and then he’d measure them. *She stretches out one muddy foot and has a look at it, turning the ankle.* They’re the only part of me that hasn’t got respectable. I’ve grown quite fond of them.`,
          later: `I heard a petition with my slippers off. Under the table. It was about a drain. And, do you know, it seemed much clearer? I’ve asked them to raise the hem of the cloth. No, lower it. Lower it.`,
        },
        { say: "Let me wash that mud off.", back: `There’s a stream there, I can perfectly well... *You’ve already got her heel in your hand. The water’s very cold. She has nothing to say for so long that a bird starts up again.* Mm. The other one’s worse. You’d better do that as well.` },
      ],
    },
    {
      id: "xuanji_p_grow",
      line: `You can hear them, you know. If it’s warm, and it’s rained. Lie down and put your ear to the ground. They creak. Some of them do an arm’s length in a day. Song Heng fell asleep out here once, and one came up through his sleeve and he couldn’t take off his coat.`,
      replies: [
        {
          say: "What did he do?",
          back: `He waited for me to notice that he was late for supper. *She brushes the earth from her cheek.* I brought it out to him in a bowl. He was quite happy. He’d named it. I had to cut the coat, and he always said that it was the coat who was the hero.`,
          later: `I went to look at that one. The one that wore the coat. It’s as thick as a pillar now, and there’s still a button in it, about twenty feet up. I waved.`,
        },
        { say: "*Lie down, and put your ear to it.*", back: `*There’s nothing; then leaf-drip; and then, a long way under you, one slow small creak, like somebody turning over in bed. When you open your eyes she’s lying down too, with her nose a hand’s breadth from yours.* There. Did you hear? Don’t get up. That’s only the first one.` },
      ],
    },
    {
      id: "xuanji_p_soup",
      line: `This is what goes in my one good soup. Everybody’s very polite about it. “Matron’s soup!” they say. Nobody’s ever asked for how it’s made. I think they’ve heard about the rice, and they’d rather believe it was a miracle.`,
      replies: [
        {
          say: "How’s it made?",
          back: `Cut them on the slant. Cold water, not hot. One slice of ham, and take it away again, it’s only come to be introduced. Then you go and do something else until you’ve forgotten it. *She counts it off on muddy fingers.* That’s all. I never can forget the rice, that’s where I go wrong. I hover.`,
          later: `You made it? By yourself? *She puts down everything.* Was it cloudy? Did you hover? Oh, my dear. I’ve never been able to give it to anyone. Bring me some. I’ve always wanted to know what it’s like to have it handed to me.`,
        },
        { say: "I’ll keep it a miracle.", back: `Thank you. One’s allowed one. *She lays the shoots side by side in the wet basket, biggest first.* I burned it the day after the wedding, you know. My first wedding. He ate it all, and asked if it was a dessert.` },
      ],
    },
    {
      id: "xuanji_p_left",
      line: `See that one, on the edge of the path? I’ve left it for four springs. It comes up in just the wrong place every time, bolt upright, straight in front of one’s shins. I ought to dig it out. Everybody trips on it. I tripped on it this morning.`,
      replies: [
        {
          say: "Why don’t you?",
          back: `It’s got such a lot of cheek. *She has put her basket down, and she’s building a small ring of stones round it.* I’ve moved out of people’s way all my life, very gracefully. I like to come and look at somebody who doesn’t.`,
          later: `Elder Lu has asked me to approve a detour. Round that shoot. They’re going to move the path. I said I couldn’t possibly make an exception. And then I thought, why not? I’ve sent for the paving men.`,
        },
        { say: "Move the path.", back: `For one shoot? People would say that I’d gone soft. *She looks at the path, and she looks at the shoot. Then she rolls up her sleeves.* It’s only four flagstones, young man. You take that end. If anybody comes, it was Widow Fu.` },
      ],
    },
  ],
};
