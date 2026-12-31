import type { WorkWords } from "./types";

// Bai Zhan at work beside you: a toll-keeper he’s been at war with for nine years over one copper, and a mule who has been
// told that she’s retired.
export const WORK_TALK_BAIZHAN: WorkWords = {
  id: "baizhan",
  threads: [
    {
      id: "baizhan_toll",
      title: "One copper",
      parts: [
        {
          line: `Toll-keeper at Crow Bridge. Name of Tong. Nine years back he charged me five coppers for a four-copper wagon. I said four. He said five. *Nod.* I’ve gone round by the ford ever since. It’s eleven miles.`,
          replies: [
            { say: "Over one copper?", back: `It was a four-copper wagon. *He does another length of the work before he adds to it.* I’ve got wet a good deal. I’ll give you that. I lost a boot in there in the third year.` },
            { say: "Was he wrong?", back: `He counted the spare wheel. As a wheel. *He puts down his tools, to be fair about it.* It is a wheel. I can see how a man would get there. It’s not ON the wagon, though, is it. It’s in it.` },
            { say: "He’ll have forgotten.", back: `He’s not. I send my drivers over the bridge. Every time, he says to them, ‘Tell him it’s five.’ *Something near to satisfaction.* Every time. Nine years. You’ve got to respect that.` },
          ],
        },
        {
          line: { by: 0, say: [
            `Thought about what you said. One copper. So I went and stood at the end of Crow Bridge. He came out. Old, he’s got. He looked at me, I looked at him. He held up a hand, like that. Five fingers. So I went by the ford.`,
            `Thought about what you asked me. About the wheel. So I went and stood at the end of Crow Bridge, to tell him I could see how he got there. He came out. Old, he’s got. He held up five fingers. So I went by the ford.`,
            `He’s not forgotten. I went and stood at the end of Crow Bridge, to see. He came out. Old, he’s got. He looked at me a good while, and then he held up a hand, like that. Five fingers. So I went by the ford.`,
          ] },
          replies: [
            { say: "You might have waved.", back: `I did hold up four. *He shows you: a hand like a spade, with the thumb tucked in.* From the other bank. He saw. He went in and shut the door. But not hard.` },
            { say: "How old is he?", back: `Seventy, about. He’d a stick. There was nobody with him. *He frowns at the grain of the thing.* There was one cup on the sill. I don’t look for that sort of thing, Captain. You just see it.` },
          ],
        },
        {
          line: `Dou came back over the bridge yesterday. He says to old Tong, ‘Captain says it’s four.’ And there’s nothing. No answer. There’s a lad there, a new one, in a clean collar. He says, ‘Four, is it? All right,’ and he took it. FOUR.`,
          replies: [
            { say: "So you’ve won.", back: `*He looks at it as he’d look at a bridge with no other side.* Aye. That’s what Dou said. He’d brought me a bun. I couldn’t eat it. Four, he said. Just like that. He never even counted the wheels.` },
            { say: "Where’s Tong?", back: `In bed. Chest. The lad says he’s been told not to talk. *He’s taking his apron off.* You’d not mind if I went a bit early, Captain? I’ve got to see a man. It’s only eleven miles.` },
            { say: "Pay the lad five.", back: `*It’s very quiet.* I’d sooner lose the other boot. ...But then he’d hear about it, wouldn’t he. He’d hear them say it, through the wall. ‘Bai Zhan’s paid five.’ It’d kill him, or he’d be up by Monday.` },
          ],
        },
        {
          line: `Went to see Tong. He was sat up in bed the colour of cheese. I said, ‘It was four.’ He got up on his elbow. He said, ‘FIVE.’ You could’ve heard it on the far bank. Lad dropped the soup. *Nod.* He’d some colour after that.`,
          replies: [
            { say: "You should visit again.", back: `Thursdays. We don’t talk about it straight off. He says how’s the road, I say wet. Then he’ll say, ‘It’s still a wheel,’ and we’re away. He had two bowls of broth last time. Out of temper.` },
            { say: "Did you use the bridge?", back: `I did. First time in nine years. I’d the spare wheel under my arm. I walked it over. I said, ‘That’s one man, on foot, with a hat.’ He laughed till they’d to thump him. There’s no toll on hats.` },
            { say: "Who’s right, though?", back: `He is. *He says it to the ground.* I’ve been over it. It’s five. It’s written on the board, spare wheels and all; I couldn’t read, back then. *A long look, sidelong.* You’re not to tell him, Captain. It’d finish him.` },
          ],
        },
      ],
    },
    {
      id: "baizhan_mule",
      title: "Mrs Gao is retired",
      parts: [
        {
          line: `Retired a mule. Twenty-six years old, she’s called Mrs Gao, no relation. Nice field. Grass, shade, a bit of a stream. I made a speech. ‘You’ve earned it,’ I said. This morning she was stood between the shafts of the second wagon. Asleep.`,
          replies: [
            { say: "How did she get out?", back: `Gate was shut. Latch was down. I can’t find a hole. *He turns it over for a time.* I led her back, and she let me. She’d got a look on her like my old mam, when you tell her to sit down.` },
            { say: "Perhaps she’s not ready.", back: `Horse doctor says her knees are gone. *He shifts his weight, off the left.* She’s to rest, he says. It’d be a kindness. I’d thought it was. It’s a good field, that. I’d have it myself.` },
            { say: "What did the lads do?", back: `Harnessed round her. They didn’t like to wake her up. *Nod.* The second wagon went out an hour late with three mules on it. She never pulled. She just walked along in the middle, with her eyes shut.` },
          ],
        },
        {
          line: `Fourth time. Mrs Gao. I sat up to watch how she does it. She lifts the latch with her lip. She goes through. Then she turns round, Captain, and shuts it after her. I’ve lads who can’t do that. She’s got better manners than Gao.`,
          replies: [
            { say: "Leave the gate open.", back: `Tried. She stood there and looked at it. She wouldn’t go through till I’d shut it. *He’s baffled, and rather moved.* Then she let herself out. I think it’s got to be her that does it.` },
            { say: "Give her some company.", back: `Put the goat in with her. Next morning the goat’s in the shafts as well. *He pinches the top of his nose.* We took it. It didn’t seem right not to. It pulled left.` },
            { say: "She likes the work, that’s all.", back: `It’s sacks. It’s uphill, it’s wet, folk shout. *He looks down at his own two hands, and what they’re in the middle of doing on a day he’d been given off.* Aye. All right. You needn’t say it.` },
          ],
        },
        {
          line: { by: 1, say: [
            `I’ve given up on the field. She lets herself in at night and she lets herself out in the morning. So I made her a collar with nothing on it. It’s not fastened to anything. She walks in the shafts all day, pulling nothing, and she’s sweating.`,
            `I’ve given up on the field. The goat’s got its own bowl now. And I’ve made Mrs Gao a collar with nothing on it. It’s not fastened to anything. She walks in the shafts all day, pulling nothing, and she’s sweating.`,
            `I’ve given up on the field. Thought about what you didn’t let me say. I made her a collar with nothing on it. It’s not fastened to anything. She walks in the shafts all day, pulling nothing, and she’s sweating.`,
          ] },
          replies: [
            { say: "Does she know?", back: `I thought not. Then on the Long Hill the trace went on the near side. And she’d leaned into it before I’d got down off the box. With no trace on her. She was just leaning. She looked round at me. She knows.` },
            { say: "That’s kind of you.", back: `Is it? It felt like lying to her. *He works a while with his jaw set.* Old Zhao did it to me, my first year. I’d only the one leg that worked. ‘Count those barrels for me, would you?’ They’d been counted. I knew. I was glad of the barrels.` },
          ],
        },
        {
          line: `We’d a new mule go bad on the Fourth Pass. Young one. Snow, noise, he’d his eyes rolling, he’d have had the lot of us over. And Mrs Gao walked up beside him in her empty collar, and stood. That’s all. She put her chin on his neck and went to sleep.`,
          replies: [
            { say: "So she’s got a job.", back: `She goes out with the young ones. She’s not to pull. She’s just to be there and not think much of it. *Nod.* Miss Zhao’s put her on the books. ‘Mule, supervisory.’ She gets an apple more than me.` },
            { say: "She taught him to stand.", back: `She did. *He’s stopped, and he’s looking across the yard at where Dou is showing some new lad how to splice a trace.* You don’t have to pull, then. If you’ve pulled. There’s that to be done as well. Huh.` },
            { say: "And the field?", back: `Sundays. She has the goat over. *He gets up, by way of the good knee.* I went and sat in it myself, last week. For about an hour. It’s all right, you know. I shut the gate after me.` },
          ],
        },
      ],
    },
  ],
  own: [
    `Wind’s behind us. Go round. It’s longer. *Nod.* Most right ways are.`,
    `See there, where the grass is lying over? He slept in that. Put your hand down, it’s warm. Feels like going in somebody’s bedroom.`,
    `Ke would’ve had him by now. Then he’d have told us about it all the way home. I’d have carried it.`,
    `Don’t set it on the path. Set it where the path’s a nuisance, and he cuts the corner. Everyone cuts the corner.`,
    `That’s a doe with a young one. We’ll have a look at the view for a bit, till they’ve gone over.`,
    `Sit. Knee wants a minute. ...You always say yours does as well. I’ve noticed that.`,
  ],
  crafts: {
    mining: `Prop first, then dig. I’ve no other views on mining. I’ve one view and it’s that.`,
    foraging: `That one stops a wagon sore, and that one’s good in soup. I had them the wrong way round for a year. The horses never complained.`,
    logging: `That’d make an axle. That’d make a coffin. *He looks up at it.* Let’s say axle.`,
    cooking: `You put everything in, and then you leave it be. Folk can’t. They’ve got to lift the lid. You’ve just lifted the lid, Captain.`,
    alchemy: `Smells like the horse doctor’s. I’ll stir. You say when. I can do ‘stir’ and I can do ‘when’.`,
    scribing: `*He’s got his tongue between his teeth.* That’s ‘mountain’. I know that one, it looks like it. Why can’t they all do that?`,
    farming: `Straight furrow’s like a straight road. You don’t look at your feet. You find a tree, and walk at it.`,
    forging: `You can tell a good nail by the sound it makes going in. You can tell a good smith by how few words he’s got. You’re doing all right.`,
    fishing: `Nobody’s late, nobody’s lost, nobody’s got a wheel off. I keep looking round for what I’ve forgotten.`,
  },
  find: [
    `Hold up. That’s not a stone. *He gets down on the good knee.* Well, look at you. How long have you been sat there?`,
    `That’s worth more than the wagon. I’ll put it in my sock. Nobody’s ever wanted to look in my sock.`,
    `Hm! *From him it’s a shout.* Wait till I tell the mule.`,
  ],
  level: [
    `Didn’t have to say anything to you, that time. I’d a word ready. I’ll keep it for the lad.`,
    `That’s better than I do it. *Nod.* I’m not being nice. I’d have to go and sit down first.`,
    `You’ve stopped fighting it. Now you’re just leaning. That’s how you go all day.`,
  ],
  late: [
    `Get your head down, Captain. I’ll finish this. I’ve never minded the last hour. Somebody’s got to see where the day’s gone.`,
    `Lamp’s nearly done. So are you. I’ve put a bun in your coat, for the stairs.`,
    `Quiet, isn’t it. I’ve checked everybody. They’re all in. You were the last.`,
  ],
  early: [
    `Morning. Frost’s off, kettle’s on. That’s your cup, it’s the one without the chip. I moved the chip round to me.`,
    `Best part of the day, this. Nobody’s had time to break anything.`,
  ],
};
