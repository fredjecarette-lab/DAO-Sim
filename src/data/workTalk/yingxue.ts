import type { WorkWords } from "./types";

// Ying Xue at work beside you: few words, a good nose, and she never says thank you.
export const WORK_TALK_YINGXUE: WorkWords = {
  id: "yingxue",
  threads: [
    {
      id: "yingxue_step",
      title: "Something on the step",
      parts: [
        {
          line: `Somebody’s leaving things on my step. Mine. Acorn, first. Then a button. This morning, half a pie. *Her nostrils are wide.* I leave things. Nobody leaves ME things. What do they want?`,
          replies: [
            { say: "To be friendly.", back: `*She turns that over with a stick, so to speak.* No. There’s always something. You leave meat out, there’s a noose behind it. I went round the pie twice. No noose.` },
            { say: "Did you eat the pie?", back: `Watched it for an hour. Then the pup ate it. Then I watched the pup. He’s fine. *With deep suspicion.* It was a good pie.` },
            { say: "Follow the tracks.", back: `There’s none. Swept. With a twig. *A sniff.* Badly. Whoever it is has seen it done once and wasn’t listening. I could find them in ten breaths. Not going to. Yet.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Friendly’s been back. Left me a feather, and a stone with a hole in it. No noose. I looked behind the stone. So I sat up on the roof last night to see who. Fell asleep. Someone had put a horse blanket on me.`,
            `The pup’s stopped eating his own dinner. He’s waiting for more pie. We got a feather instead, and a stone with a hole in it. So I sat up on the roof last night to see who. Fell asleep. Someone had put a horse blanket on me.`,
            `Didn’t follow them. Got a feather for it, and a stone with a hole in it. So I just sat up on the roof last night, to look. That’s not following. Fell asleep. Someone had put a horse blanket on me.`,
          ] },
          replies: [
            { say: "A horse blanket. Hm.", back: `Don’t. *She’s got a hand up.* I know what you’re going to say. I smelled it. Hay, and saddle soap, and he’d been at the apples. I’m not ready to know it. Let me have it till Sunday.` },
            { say: "He got on the roof? Past you?", back: `Past ME. Up the ice. And back. *It’s partly fury. It’s mostly something else, and it’s warming her ears.* Six weeks ago that boy couldn’t cross a yard without a bucket.` },
          ],
        },
        {
          line: `It’s Cricket. Course it is. I’m teaching him tracks, and he’s got to practise on somebody. I said, why the button? He said, “You leave people things when you like them. I thought that was the lesson.”`,
          replies: [
            { say: "He’s right.", back: `He is NOT right. The lesson was about wind. *Three hard strokes at whatever’s in front of her.* I never said that. When did I say that? He’s been watching my HANDS.` },
            { say: "What did you say to him?", back: `Said his sweeping’s a disgrace. Showed him how to do it. With the branch backwards. *A pause.* Then I went round behind the stable for a bit. Had a cold.` },
          ],
        },
        {
          line: `Left something on Cricket’s step. Hare. Good one. Swept up after, properly. Went back at noon to see if he’d found it. He’d put a sign out. In chalk. “I KNOW IT WAS YOU. IT SMELLS OF WOLF.”`,
          replies: [
            { say: "He’s learning.", back: `Nose on him. Never told him to use that, either. *She looks extremely severe.* He’d got the “wolf” the wrong way round. I left it. It looked more like one.` },
            { say: "So he’s your pup now.", back: `Got a pup. Pup’s enough. *Quite a long time goes by.* Made him a hood. Out of the ends. There was fur left over. It’s got ears on it. That was the fur, that wasn’t me.` },
          ],
        },
      ],
    },
    {
      id: "yingxue_novel",
      title: "A very stupid book",
      parts: [
        {
          line: `Su Tang lent me a book. *The Snow Bride of Heron Pass.* There’s a duke. He follows her for nine days through a blizzard by a dropped ribbon. A RIBBON. In a blizzard. It’d be in the next province.`,
          replies: [
            { say: "It’s a romance.", back: `It’s a lie. He doesn’t once look at the snow. He looks at the MOON. He goes over a cornice, looking at the moon, and he ought to be dead, and I’ve got four hundred pages left.` },
            { say: "So stop reading.", back: `Can’t. He’s in a cave. *She’s cross about it.* I want to see if he lights a fire at the back like a fool. He’ll smoke himself. He will. I know him.` },
            { say: "Whose ribbon was it?", back: `Hers. Blue. She’s dropped five so far. *She sniffs.* Woman’s shedding like a spaniel. I’ve started to think that she’s doing it on purpose.` },
          ],
        },
        {
          line: { by: 0, say: [
            `That duke. The romance. He lit the fire at the back. TOLD you. And she comes in out of the snow in a silk dress. Silk. And he says, “You’re cold.” She’d have been dead since Tuesday. I read it twice.`,
            `I didn’t stop. That duke lit the fire at the back. TOLD you. And she comes in out of the snow in a silk dress. Silk. And he says, “You’re cold.” She’d have been dead since Tuesday. I read it twice.`,
            `She IS doing it on purpose. The ribbons. She came into his cave out of the snow in a silk dress. Silk. And he says, “You’re cold.” She’d have been dead since Tuesday. I read it twice.`,
          ] },
          replies: [
            { say: "Why twice?", back: `To see if he’d get her feet warm. You do feet FIRST. He did her hands. *A long, dark pause.* He did them quite nicely.` },
            { say: "It’s got to you.", back: `Hasn’t. I’m reading it for the mistakes. I’ve got a list. *She has. It’s on birch bark, and it’s long, and the last entry is only “his voice”.*` },
          ],
        },
        {
          line: `He’s let her GO. The duke. She’s got on a horse. He’s standing there in the pass, and he says that he won’t follow, because she never asked him to. And I threw it at the wall. Had to go out in the snow and find my page.`,
          replies: [
            { say: "It’s good manners.", back: `It’s bad TRACKING. She’s been dropping ribbons since page nine! What does he think they’re FOR? *Something near her goes down with a crash.* Men. Not you. Well.` },
            { say: "Perhaps she’ll come back.", back: `*Her head comes up.* Don’t tell me. Have you read it? Don’t tell me. *She works on, rigid, for about a minute.* Does she? No. Don’t.` },
          ],
        },
        {
          line: `Finished it. Middle of the night. She turns the horse round. There’s snow, and he’s still stood there, he hasn’t moved. Hasn’t even got gloves on. Nine days. She says, “You’ll freeze, you fool.” That’s the end. *Sniff.* Smoke in the lodge.`,
          replies: [
            { say: "Was it good?", back: `Rubbish. *She has it inside her coat. You can see the corner.* No such pass. No such weather. Nobody stands still that long for anybody. *She gives you a look, and then she looks away.* Not outside a book.` },
            { say: "You’ll have to give it back.", back: `Did. Told Su Tang it was all wrong, and why. She wrote it down. Then she gave me the next one. There’s NINE of them. *She sounds hunted.* There’s a bear in the second.` },
            { say: "What colour ribbon would you drop?", back: `Wouldn’t. Waste of ribbon. *That evening there’s a bit of blue wool caught on the latch of your door, at about the height of a shoulder. There’s no wind. It’s been tied.*` },
          ],
        },
      ],
    },
  ],
  own: [
    `Down. *Her hand’s flat on your back.* Three of them, past the birch. One’s lame. We take that one. Quick.`,
    `Tracks don’t lie. They leave bits out. Look where it stopped. That’s where it was thinking.`,
    `You breathe like someone with a roof. Lower. Into your boots. There. Now you’re a rock.`,
    `Missed. Good. The one that you miss teaches you the hill. Go and get the arrow.`,
    `Take what’ll be eaten. Then look back, and leave it something. Doesn’t matter what. It’s so you’ll have looked back.`,
  ],
  crafts: {
    fishing: `Same as hunting, only your supper can’t hear you coming. Feels like cheating. I’ll get used to it.`,
    foraging: `That one’s been bitten and left. Never eat what a deer’s spat out. That’s all the botany I know.`,
    mining: `Like the tombs in here. *Her shoulder’s touching yours, and staying there.* Better company. Keep on making that noise.`,
    logging: `There’s an owl in that one. Do the next. He was up all night. So was I.`,
    cooking: `You’ve washed it. What for? That was the good part, going down the drain.`,
    forging: `Warm. *She’s got as near as a person can without catching fire.* You carry on. I’m not helping. I’m drying.`,
    alchemy: `Smells of feet, then plums, then feet. Take it off at the plums.`,
    farming: `They just stand there? All in a row? Till you come? *She looks along the cabbages, a bit troubled.* Somebody ought to warn them.`,
    scribing: `Can’t sit. I’ll lie under the desk. Drop something if you want me.`,
  },
  find: [
    `Stop. *Her hand’s closed on your wrist.* Don’t say anything. You’ll frighten it. ...It’s a stone. Still. Don’t.`,
    `Smelled that from the path. Thought I was wrong. Wasn’t. Put it in the inside pocket, Big Cat.`,
    `Huh. Seven winters, I looked for one of those. You sat on it.`,
  ],
  level: [
    `Quieter than you were. Took me longer than it did you. Not going to go on about it.`,
    `You’ve stopped looking at your hands. That’s it. That’s when it gets in. Have some jerky.`,
    `Better. *That’s all. But she’s moved over, and there’s room on the warm side of the rock.*`,
  ],
  late: [
    `Owl’s changed over. That’s the late one. Go to bed. I’ll watch. ...Then stay. I’ll watch both.`,
    `Stars are out. Good hunting. Good sitting, too. Shove up.`,
  ],
  early: [
    `Nothing’s walked on it yet. Look. All that snow. Go on, you first. I want to see what you do.`,
    `Frost’s down. You’ve odd socks on. No, I didn’t look. You’re walking like it.`,
  ],
};
