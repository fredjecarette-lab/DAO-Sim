import type { WorkWords } from "./types";

// Qin Shuang at work beside you: everything's a contest, including the resting.
export const WORK_TALK_QINSHUANG: WorkWords = {
  id: "qinshuang",
  threads: [
    {
      id: "qinshuang_secret",
      title: "The secret",
      parts: [
        {
          line: `Somebody’s told me a SECRET! I’ve SWORN! On my sabre! I’ve had it since breakfast, and I think it’s pushing my ears out from the inside! Ask me about something else! QUICK!`,
          replies: [
            { say: "How’s the weather?", back: `CRACKED! No! WHO SAID CRACKED? It’s fine! The weather’s in one piece! *She claps both hands over her mouth and goes on talking through them.* Nothing’s been cracked at all!` },
            { say: "Is it about me?", back: `NO! You’d never guess! You’d have to know about teapots! *A dreadful silence.* I mean, everybody KNOWS about teapots! Generally! Forget I said it! It’s a very common object!` },
            { say: "Hit something.", back: `YES! *She does. A good deal of the wall comes down.* That’s better! That’s... no. It’s still there. It was behind the wall as well. How do people LIVE like this?` },
          ],
        },
        {
          line: { by: 0, say: [
            `You know the thing that isn’t cracked? They’ve gone and blamed somebody! The WRONG somebody! He’s scrubbing the arena steps for it, and he’s only ten! And I know who it WAS, and I can’t say, because I SWORE!`,
            `You know those very common objects? One of them’s got broken, and they’ve blamed the WRONG person! He’s ten! He’s scrubbing the arena steps for it! And I know who it WAS, and I can’t say, because I SWORE!`,
            `It’s got WORSE! Something got broken, right, the Arena Master’s good teapot, and they’ve blamed the wrong person! He’s ten! He’s scrubbing the steps! And I know who it WAS, and I can’t say, because I SWORE!`,
          ] },
          replies: [
            { say: "Tell them. It’s only fair.", back: `She’s NINE! She holds the towels! She came and found me, out of everyone, and she said, “You won’t shout, will you?” ME! Nobody’s EVER picked me because I wouldn’t shout!` },
            { say: "Talk to whoever did it.", back: `I did! I was so quiet! She heard me right out, and she nodded, and then she was sick on my boots. She’s frightened of him. I’m frightened of him! He’s got a VOICE!` },
          ],
        },
        {
          line: `I’ve FIXED it! I went to the Arena Master, and I told him I did it! With my elbow! So the boy’s let off, and I haven’t broken my oath, and I’ve got forty steps to scrub. I’ve never been so CLEVER!`,
          replies: [
            { say: "But you didn’t do it.", back: `I MIGHT have! I’ve broken nearly everything else he’s got! He didn’t even look surprised! He just moved the vase! *She flexes her hands, very pleased with them.* I’m on step nineteen!` },
            { say: "Does she know?", back: `The towel girl? She came past with a bucket. She stood there for ages. She went purple. I know that purple! I’ve BEEN that purple! I scrubbed, and I whistled, and I didn’t say a WORD!` },
          ],
        },
        {
          line: `She OWNED UP! By herself! She marched in and said it to his FACE, and he turned round, and d’you know what he said? “Thank Heaven. I hated that pot.” His sister gave it to him! He’s been DUSTING it for thirty years!`,
          replies: [
            { say: "So nobody’s in trouble?", back: `Everybody is! She’s got steps for the pot, and I’ve got steps for LYING! And the boy came to help, for nothing! There’s three of us! We had a RACE! It was the best afternoon I’ve had since the ROOF fell in!` },
            { say: "You kept your word.", back: `I DID! Four days! *And then, not so loudly.* She’s told me another one. She waited until the others had gone. It’s a really good one. I’m not even going to go pink. You can look. LOOK at me not going pink.` },
          ],
        },
      ],
    },
    {
      id: "qinshuang_spoon",
      title: "The boy with the spoon",
      parts: [
        {
          line: `I’ve been CHALLENGED! In front of everyone! He’s SIX! He’s the cook’s boy, he’s called Little Fu, and he came up to about HERE, and he pointed a spoon at me and said, “Tomorrow. Dawn.”`,
          replies: [
            { say: "You’ll let him win, of course.", back: `I will NOT! He’d KNOW! *She’s honestly shocked.* You can always tell! It’s worse than losing! I’m going to beat him so HARD! I’ve been up since three, sharpening my spoon!` },
            { say: "What’s the quarrel?", back: `I laughed when he fell off a barrel! He’s got a point, actually! I’ve apologised! He said, “It’s gone too far for that.” SIX! Where do they get these from?` },
            { say: "I’ll be your second.", back: `You’ll hold my COAT? *She stands there beaming for a while.* Wear something serious! He’s bringing his sister, and she’s got a FACE on her!` },
          ],
        },
        {
          line: { by: 0, say: [
            `I beat him! I didn’t let him have ANYTHING! He got up, and shook my hand, and got out a little book, and he wrote down, “Lost. She’s tall.” He’s got a BOOK! And he said, “Tomorrow. Dawn.” It’s been nine days!`,
            `Little Fu’s had nine duels off me now! I’ve won them all! I thought the barrel was settled after the first one, but he says that it’s “not about the barrel any more”. He writes it all down! He’s got a BOOK!`,
            `Nine duels now! You ought to have come to all of them! His sister said that your bow was “adequate”! I’ve won every one, and he goes and writes it down. He’s got a BOOK! “Lost. She’s tall.”`,
          ] },
          replies: [
            { say: "What does he write?", back: `Everything! “Lost. Slipped.” “Lost. Sun.” And yesterday it said, “Lost. My fault.” *She’s stopped digging.* It took me TWENTY-SIX to write that one! He’s done it in NINE!` },
            { say: "Are you enjoying it?", back: `It’s spoons! At dawn! With a CHILD! *It lasts about as long as a match.* I went to bed early. I dreamt about his footwork. He’s got this little hop. I’ve been trying to do it.` },
          ],
        },
        {
          line: `He didn’t come. I stood there until the sun was right UP. I thought, he’s had enough, that’s good, that’s SENSIBLE. And I felt ill! So I went round to the kitchens, and he’s got a COLD! He’s in a drawer! With an onion round his neck!`,
          replies: [
            { say: "Did you visit him?", back: `I brought my spoon! He couldn’t lift his! So we did it lying down! I got under the table to be level with him! His mother came in and stepped over me and never said a WORD!` },
            { say: "You missed him.", back: `I did NOT! I missed the EXERCISE! *Shovel. Shovel.* I took him a bun. I told him it was from the enemy. He wrote it down.` },
          ],
        },
        {
          line: `He WON! He got me! On the KNEE! He said, “You always look left before you go right,” and I DO! Nobody’s ever told me! I looked left, and he wasn’t there, he was under my ELBOW! Clean! With a SPOON!`,
          replies: [
            { say: "Were you pleased?", back: `I yelled so loud that he dropped it! I ran round the whole arena with him on my shoulders! And he leaned down, and said in my ear, “You’re not to be sad. Tomorrow. Dawn.” I had to go and look at a WALL!` },
            { say: "He’s spotted your habit.", back: `Fourteen years I’ve been doing that! There are MASTERS who never noticed! *She tries it on the seam: right, without looking left. Half of the tunnel lights up.* I’m going to make him my TEACHER! Does he need a cushion?` },
            { say: "What did he write down?", back: `He let me see! It says, “Won.” And then he’d crossed it out, and he’d put, “Won. She was proud.” How did he KNOW? I was upside DOWN at the time!` },
          ],
        },
      ],
    },
  ],
  own: [
    `Hit it where it’s ALREADY cracked! That’s not cheating! That’s LISTENING!`,
    `I’m on forty-four! What are you on? No, don’t tell me! ...What are you ON?`,
    `You hold a pick like you’re sorry for the rock! I’m not sorry! ...That bit was pretty. I’m sorry about that bit.`,
    `Hear that? *Clang.* That’s a good one! *Clunk.* That’s my foot. DON’T ask!`,
    `I named this pick. I’m not telling you what. It’s NOT after you! It’s just got the same sort of shoulders!`,
  ],
  crafts: {
    hunting: `It LOOKED at me! It knows we’re here! That was you breathing! I was only humming!`,
    logging: `TIMBER! ...Not yet? When do I say it? NOW? It’s already DOWN! I wanted to say it!`,
    forging: `Give me the big hammer! No, the BIG one! No, the one that needs two people! You take the other end!`,
    cooking: `More chilli! It says “a pinch”! Whose pinch? I’ve got a pinch like a CRAB!`,
    foraging: `That’s nine nettles and I haven’t yelled ONCE! I’ve bitten through my glove, though!`,
    fishing: `Nothing’s HAPPENING! How long have we... that was one BREATH? You do this for FUN?`,
    alchemy: `Can I put that in? Can I put that in? What if I put it in from over THERE?`,
    scribing: `I go through the paper! I don’t press! It’s the paper! It’s got no FIGHT in it!`,
    farming: `I’ve done my row! Is it meant to be deep? You could LIE in mine!`,
  },
  find: [
    `WHAT is THAT? Hold it up! HIGHER! Everybody come and LOOK! There’s nobody here! COME ANYWAY!`,
    `I was standing RIGHT THERE! That’s got half my name on it! The first half!`,
    `HA! That’s going in the book! In the back! With the good things!`,
  ],
  level: [
    `You got BETTER! I saw it! It was in the wrist! Do it again, slower! I need to STEAL it!`,
    `That’s it, now I’ve got to get better too! I was going to have a SIT DOWN!`,
    `Up you go! I’m not jealous! I’m LOUD! They sound the same!`,
  ],
  late: [
    `*Hoarsely, which she believes to be a whisper.* It’s the middle of the NIGHT! We’ll wake people! Shall we do another ten?`,
    `I’m not tired. I just put my head on your arm to see how high it was. It’s a good height.`,
  ],
  early: [
    `You’re UP! I’ve been up for HOURS! I’ve been standing outside your door being QUIET at it!`,
    `First swing of the day! It counts double! I’ve just decided! THERE!`,
  ],
};
