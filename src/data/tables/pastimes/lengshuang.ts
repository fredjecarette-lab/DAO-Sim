import type { PastimeWords } from "../friends/types";

// Queen Leng Shuang: two buckets, one hole in the lake, and an old fish who has been refusing her audience for twenty years.
export const PASTIME_LENGSHUANG: PastimeWords = {
  kind: "fish",
  title: "Two Buckets",
  place: "The Lake of the Ninth Snowfall, after court",
  start: [
    "This bucket is yours. It has a dent, on the left. I sat on it for a winter, to see whether it was comfortable. It is not. Sit.",
    "There is a pike under here called the Chancellor. He is older than I am. He has had nine of my hooks, and he keeps them. We are going to speak to him about it.",
    "I have told the court that I am inspecting the ice. That was exact. I am looking at it now. It is very good ice. Bait the hook, please.",
    "Old Lin has cut the hole. I could have opened it with a look. But he is eighty, and he brings his own auger, and he likes to tell me how thick it is.",
  ],
  mid: [
    "He is there. I felt him disagree with something.",
    "Do not jerk. One does not jerk a Chancellor.",
    "Your nose is running. So is mine. No one need know.",
    "Wait. Wait. It is the best part. Now.",
    "That is weed. We have caught this weed before.",
    "Lower. He dines at the bottom, with the lamps out.",
    "If you hum, it does not frighten them. I have tested it.",
  ],
  splendid: [
    "Look at that! LOOK at it! *She has stood up, and her bucket has rolled half across the lake.* ...We are pleased with the inspection. Did you see how I leaned? I leaned!",
    "Six, and all of them longer than my hand. Lay them out by size. No, let me. I have been wanting to lay something out by size since the noon bell.",
    "He came up. He looked at us both, with that face, and he took the bait off as one takes a hat from a servant. I have never seen so much of him. He has whiskers! Again tomorrow.",
  ],
  fair: [
    "Three, and a boot-lace. It is supper for two people who are not very hungry, and I am extremely hungry. You may have the lace.",
    "It is adequate. *She hears it, and tries again.* It is nice. It is a nice fish. I should have liked it to be bigger. Is that how one says it?",
    "They are small, but they are here. I have had whole years of which I could not say that.",
  ],
  poor: [
    "Nothing. For two hours, nothing whatsoever. *She sits on her bucket with her chin on her fists and snow on her head, perfectly happy.* No one has asked me for one single thing. Do you think that we could catch nothing tomorrow?",
    "He has taken the hook, the line, the bait, and the lid of the tin. He left the tin. *She looks down into the hole with something near to love.* I ought to give him a ministry.",
  ],
  talks: [
    {
      id: "lengshuang_p_chancellor",
      line: "I met him when I was twelve. My uncles were in council, and I had been told that it did not concern me. So I came down here with a bent pin. He came up, and looked at me, and went away again. I thought, that one at least has made up his own mind.",
      replies: [
        {
          say: "And you’ve been after him ever since.",
          back: "Every winter. I have tried him with liver, with cheese, and with a treaty. *She peers down past the toes of her boots.* I do not know what I would do if I caught him. I think that I should be very much embarrassed. I would have to ask him in.",
          later: "The Chancellor has returned one of the hooks. It was on the ice this morning, by my bucket. Old Lin says that a heron dropped it. I heard no lie. All the same, I have written to thank him.",
        },
        { say: "Does he know you’re the Queen?", back: "I told him. The night that it happened. There was no one else awake. *Her line turns slowly in the black water.* He did not kneel. I have always held it in his favour." },
      ],
    },
    {
      id: "lengshuang_p_bucket",
      line: "When I walk into a room, forty people stand up. When I sit, they wait to see if I have finished sitting. Here there are two buckets. If I get up, you have your feet on mine. It happened just now. I did not know what I ought to feel. I should like it to happen again.",
      replies: [
        {
          say: "*Put your feet back on her bucket.*",
          back: "That is where I sit. *You don’t move them. She looks at your boots, and at you. Then she turns about, with great composure, and sits down on your ankles.* It is warmer. I should have thought of this years ago. You will lose the feeling in them quite soon.",
          later: "I tried it in council. I put my feet up on the Minister of Rites’ stool. He looked at them. I looked at him. Then he sat down on the floor. It is not the same.",
        },
        { say: "Shall I stand when you come in?", back: "No! *It cracks off the far shore, and comes back.* That is... no. You are to look round, as you did today. With your mouth full. And say, “Shut the door.” There was no door. I went back, and looked for one." },
      ],
    },
    {
      id: "lengshuang_p_quiet",
      line: "The ministers think that I am silent in order to frighten them. I was only listening. If you sit still out here, the ice talks. It is very deep, and it goes on for a long way, like someone moving furniture in a house where they are happy. There. That was a wardrobe.",
      replies: [
        {
          say: "What’s it saying?",
          back: "That it is cold, I think, and that it is not in any hurry. *The whole lake gives a long, low twang under your boots, and you both sit up.* That one was a zither. They have dropped it. *Her shoulder’s come to rest against yours, and she has not remarked on it.*",
          later: "I told the ministers. I said, “When We are silent, We are only listening.” They were very silent. Then I heard one of them listening. It was the Minister of Salt. He has a whistle in his nose. We are getting on much better.",
        },
        { say: "*Say nothing. Listen.*", back: "*It goes on for a good half of the evening. The stars come out in the hole before they come out anywhere else. When she speaks it’s in the voice of somebody waking up.* That was the longest conversation that I have had this week. You were very witty." },
      ],
    },
    {
      id: "lengshuang_p_small",
      line: "This is the smallest fish that has ever been caught. *It lies across two of her fingers, outraged.* The law says that I must return anything under a hand’s length. I wrote the law. I was thirteen, and they would not give me anything important. It is still in force. I am extremely proud of it.",
      replies: [
        {
          say: "What’s the penalty?",
          back: "One must apologise to it. *She lowers her hand into the water, up to the wrist, and opens it.* We regret the inconvenience. *There’s a flick, and it’s gone.* It has been the law of Frostveil for nineteen years. I have seen a sergeant do it, with his helmet off, when he thought that nobody was there.",
          later: "A magistrate in the south has written to ask if it applies to crabs. I sat up half the night. I said that it did. They are to be apologised to from the side.",
        },
        { say: "Any other laws from when you were thirteen?", back: "No whistling in a library. A cat may not be billed. On one’s name day, one may be carried. *A pause; she is watching her float with quite unnecessary care.* I have never made use of the last. There was nobody of a suitable height." },
      ],
    },
    {
      id: "lengshuang_p_supper",
      line: "We are to cook them here, on the ice. Old Dou gave me a pan. She said, “Butter first, and then don’t LOOK at it.” I have understood the butter. *She stands over the little fire with her back turned to it, rigid, holding the pan out behind her.* Is it happening?",
      replies: [
        {
          say: "Turn round. You’re allowed.",
          back: "She said not to look. *She looks. A skin of frost runs straight across the pan, and the fish stops sizzling, and you both consider it.* That is what she meant. I had thought that it was manners. ...Would you hold it? I will stand over there, and be told.",
          later: "I have fried a fish. I wore a blindfold. Old Dou turned me round three times first, and I think now that that was not part of the method. It was brown on both sides. I have had it entered in the annals.",
        },
        { say: "*Eat yours with your fingers.*", back: "There are forks. I packed two. *She watches you. She takes off a gauntlet, and lays it on the bucket, and picks up a whole fish by the tail.* It is hot. It is running down my sleeve. *Her mouth’s full. It’s the first time you’ve ever heard her say it that way.* Shut the door." },
      ],
    },
  ],
};
