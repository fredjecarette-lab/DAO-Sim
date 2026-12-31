import type { FriendWords } from "./types";

// Bai Zhan in full: short sentences with a nod in front of them. The convoys come home; now there is a dog he says is not his,
// a crock of radish that went off like a siege engine, a homesick lad on the third wagon, and barley that needs guarding from the deer.
export const FRIEND_BAIZHAN: FriendWords = {
  id: "baizhan",
  game: "draughts",
  pick: `Draughts. *Nod.* Drivers play it on a tailboard with walnuts. Loser cracks them. Sit where it’s flat.`,
  plays: {
    pitch: {
      in: [`In. Good hands. You’d do on a loading dock.`, `Two. Straight in, like a horse that knows its stall.`, `That’s got a good sound to it.`],
      inHers: [`Two. Threw it like a tent peg.`, `In. Hm. Thought I’d overdone it.`, `There. Didn’t spill any.`],
      ear: [`Through the ear. *He takes his cap off.* Never seen that done sober.`, `Three. Small gap. You didn’t slow down for it.`, `Well. I’ll be telling that one at the next halt.`],
      earHers: [`Ear. Three. *He looks behind him, in case somebody else threw it.*`, `Got the ear. Was aiming for the pot. Won’t lie to you.`, `Three. Knee went at the right moment. Has to be good for something.`],
      miss: [`Short. Ground’s had worse.`, `Off to the side. Wind. *There is no wind.* Could’ve been.`, `Missed. Pick it up, have another. That’s all there is to it.`],
      missHers: [`Mine’s in the ditch.`, `Too much shoulder. I load sacks.`, `Floor. The mule would’ve liked that one.`],
      plan: [`Pot’s shifted. Always does. Walk your eye out to it first, then come back and throw.`, `Mouth’s two, ear’s three. Don’t go for the ear because you’re cross. Go because you’re behind.`, `Feet first. If your feet are right the rest just follows on.`],
    },
    draughts: {
      take: [`Took him clean. He’d a good spot there, too.`, `One down. I’ll move the others up. Never leave a gap in the line.`],
      takeHers: [`Sorry. Had to. Rules say so.`, `Over the top. That’s one. I’ll put him by, he won’t get lost.`],
      chain: [`Two in a go. You were three moves up the road, waiting for me.`, `Hop, hop. *He scratches his jaw.* That was half my rearguard.`],
      chainHers: [`One. Then there’s another right behind him. Bad place to stop, that.`, `Two. Didn’t plan it. The road just went on.`],
      crown: [`Crowned. Goes both ways now, that one. Have to watch my back wheels.`, `You got one all the way through. Fair play to him. Long walk.`],
      crownHers: [`Made it to the far side. *He puts the crown on it with one careful thumb.* Good lad.`, `That one’s crowned. He can come home now, if he likes.`],
      plan: [
        `If there’s a jump, you have to take it. So look at where it leaves you standing. That’s how I lost a wheel once.`,
        `Keep a couple at home on the back row. Nobody gets a crown while the gate’s shut.`,
        `Travel in pairs. One behind the other, close up. Can’t be jumped if there’s no room to land.`,
      ],
    },
  },
  claims: {
    day: [
      {
        line: `Won, so I get to ask. There’s an awning wants stitching, and I can’t get the needle threaded. Big thumbs. *He holds out a needle that looks like a splinter in his palm.* You do it. Won’t say who did.`,
        pay: ["Hold it to the light", "Got it. First go"],
        back: `Look at that. Straight through. *He shuts one eye at it.* Been at that since Tuesday, Captain. Asked the farrier. He tried it with the tongs.`,
      },
      {
        line: `Loser grooms Turnip. That’s the rule in the yard. She’s the grey. Don’t stand behind her, don’t stand in front of her, and don’t tell her she’s fat. She knows.`,
        pay: ["Where do I stand?", "She’s not that fat"],
        back: `*He watches with his arms on the gate.* She’s leaning on you. That’s... she doesn’t do that. She bit a general. Keep brushing, Captain. Don’t make a fuss, or she’ll remember who she is.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "baizhan_g_roof",
        about: ["yanfeiyan"],
        when: { arc: "pa_bai_ke_letter" },
        line: `Been putting a roof on the barracks with Yan Feiyan. Four days. Don’t talk, him and me. He counts the nails out and I knock them in. Yesterday he handed me one and said, ‘He’d have been thirty.’ Then he went down for more nails.`,
        replies: [
          { say: "What did you say?", back: `Said, ‘Thirty-one.’ *He turns the piece round in his fingers.* He’d got it written down somewhere, Captain. All of them, I reckon. Just been out by a year on Ke. He went a bit white. He’s mended the list. I saw him do it.`, later: `Roof’s done. Rained last night. The Marshal and me went and stood under it, didn’t arrange to. Not a drop. He said, ‘Noted.’ I said, ‘Aye.’` },
          { say: "Is it any easier?", back: `It’s a roof. You get up in the morning and it’s where you left it. *Nod.* That’s easier than most of what him and me have got.` },
        ],
      },
      {
        id: "baizhan_g_limp",
        about: ["luchen"],
        line: `Lu Chen’s got a limp. Left leg. Watched it for three days. Asked him, did you hurt yourself. No, he says. He’d noticed I look steady when I walk. He thought it was the limp.`,
        replies: [
          { say: "Did you laugh?", back: `Not in front of him. Went round behind the feed store. *A short rusty bark gets loose.* Horse looked at me. Then I went back and I told him that the steady’s in the other leg. So now he’s stamping.`, later: `Lad’s stopped limping. I’ve been thinking about it, though, Captain. Nobody ever wanted to walk like me before.` },
          { say: "It’s a fine compliment", back: `Is it? *He considers the leg in question, stretched out in front of him.* Always thought of it as the bit that didn’t work. Hm. He’s a good lad. I gave him my other stick.` },
        ],
      },
      {
        id: "baizhan_g_gatepost",
        about: ["zhaolinyu"],
        line: `Linyu wanted to drive the wagon herself. Four horses. I said, start with the one. She said that’s inefficient. She got as far as the yard gate. She’s bought the gate. She’s had it moved, so it was never in the way.`,
        replies: [
          { say: "Is she any good?", back: `Terrible. *It’s the proudest word he has said all day.* She shouts numbers at them. ‘Four! Four! That’s a six!’ They don’t know what she wants. They’d go through a wall for her, though. They have.`, later: `Linyu took all four horses out to the bridge and back. Didn’t touch a thing. I walked behind. She never looked round for me, Captain. That’s how you know they can do it.` },
          { say: "Was anyone hurt?", back: `One turnip cart. One hat. *He counts them off, solemn as a roll.* Hat was mine. She’s paid me for the hat. I told her I wanted the hat. She’s got two men looking in the river.` },
        ],
      },
      {
        id: "baizhan_g_gourd",
        about: ["hanfeng"],
        line: `Han Feng bet me he could go a week without the gourd. I said I’d go a week without checking the gate. Third night I’m walking past the gate, by accident. He’s sat there. With the gourd. By accident.`,
        replies: [
          { say: "So who lost?", back: `Neither saw the other. *Nod.* He said, ‘Nice night to be somewhere else.’ I said it was. He passed me the gourd that wasn’t there, and I told him the gate that I hadn’t looked at was shut.`, later: `Still on with that bet, me and Han Feng. Seven weeks. Both winning.` },
          { say: "You two need new habits", back: `He’s tried. Took up whittling. Made a duck. Everyone said, ‘Nice boot.’ He’s got it on the shelf. I look at it when he’s out of the room. It is a nice boot.` },
        ],
      },
      {
        id: "baizhan_g_shield",
        about: ["tieshan"],
        line: `Tie Shan came into the yard when I’d bread going. On my old shield. He stood there, big as a barn, looking at it. Didn’t say a word. Went off. I thought, that’s done it. He’s a man who’s fond of shields.`,
        replies: [
          { say: "Was he offended?", back: `Came back the next day with his own. Scrubbed. He’d got flour in a sack. ‘Mine’s bigger,’ he says. *He spreads his hands to show you, and runs out of arms.* We fed the whole bunkhouse off one round, Captain. He cried when it rose.`, later: `Tie Shan’s put currants in it. I said, that’s not frontier bread. He said, ‘Frontier’s moved.’ Had three slices.` },
          { say: "A shield’s for whatever’s coming", back: `That’s it. And mostly what’s coming is supper. *Nod.* Took me years in the cavalry to work out it was the same job.` },
        ],
      },
      {
        id: "baizhan_g_potato",
        about: ["lingxiao"],
        when: { beat: "ch9_b1" },
        line: `Took Ling Xiao out on a short run. Two hundred years a marshal, up there. First halt, I give him a knife and a taro root to peel. He looks at it. He says, ‘What are its weaknesses?’`,
        replies: [
          { say: "What did you tell him?", back: `‘The brown bit.’ He peeled that one root for an hour. You could’ve read a letter through it. Then he stood up and saluted the cook. *His eyes have gone to creases.* Cook’s asked for him again.`, later: `Ling Xiao came out with us again. Brought his own knife. He’d had it engraved. ‘First Taro.’ The lads carried him round the fire.` },
          { say: "Go easy on him", back: `I do. He puts his tent up like he’s expecting the Emperor. Then the peg comes out and he lies there in it, wrapped up, and says, ‘Is this usual?’ I tell him it is. I give it a minute before I dig him out.` },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `So we hold {realm} now. Went up and looked at the roads, Captain. That’s what I do. They’d good milestones, and somebody’d chipped the numbers off. Whoever had it before didn’t want folk knowing how far they were from anywhere.`,
          replies: [
            { say: "Put the numbers back", back: `Started on it. Got a chisel. *Nod.* A lad came out of a house and asked what I was doing. I said, it’s four miles to the well. He’d been told it was ten. He’d never gone.`, later: `Milestones are done in that new realm of yours. All the numbers. Folk have started visiting their aunties.` },
            { say: "How’s the going underfoot?", back: `Mud. Holes. One bridge that’s mostly prayer. Give me thirty men and a dry month. *He’s got the look of someone given a present.* It’s a lovely bit of road, underneath.` },
          ],
        },
      ],
      arrival: [
        {
          line: `{who}’s come to stay. I did the bags. You can tell a lot by bags. Packed light, and there was one thing wrapped in a shirt that I was asked not to drop. Didn’t ask. Carried that one in front.`,
          replies: [
            { say: "You didn’t look?", back: `No. *Nod.* Told {who} there’s a shelf by the bed that gets the morning sun. Everybody’s got something wrapped in a shirt, Captain. Mine was a letter.` },
            { say: "Did {who} settle in?", back: `Saw the lamp go out about the second watch. Then on again. Then out. That’s all right. That’s just finding where the walls are.`, later: `{who}’s lamp went out once last night and it stayed out. Thought you’d like to know.` },
          ],
        },
      ],
      wedding: [
        {
          line: `Good wedding, Captain. You and {who}. I had the horses. Plaited them. Somebody’d asked for white ribbon, and I’d never done a ribbon, so I did it like you’d splice a rope. They’re still in. Can’t get them out.`,
          replies: [
            { say: "The horses looked splendid", back: `Didn’t they? *He ducks his head.* Turnip saw herself in the trough. Stood there till dark. She’s been late for everything since.` },
            { say: "Did you dance?", back: `One. With the old lady from the dairy. Then I stood by the gate and I listened to it. Best way to have a wedding. You get all the noise and none of the shoes.`, later: `{who} came down to the yard to thank the horses. In her good dress. Went along the whole row, by name. She’s all right, Captain. She’ll do.` },
          ],
        },
      ],
      office: [
        {
          line: `Heard {who}’s got one of the offices. Big job. Took a cushion up. The chair in there’s hard, whoever had it made wanted folk to stand up again. Good for meetings. Bad if it’s you that’s sat in it.`,
          replies: [
            { say: "You think of everything", back: `Think of backs. *Nod.* Ten years on a wagon box. You learn that most bad tempers start about here. *He reaches round and thumps the place.*` },
            { say: "Give {who} some advice", back: `Did. Said, eat before you read anything with a red seal. {who} wrote it down. First time anybody’s ever written down a thing I said. I had to go and look at the horses.`, later: `Been past that office. {who}’s got a loaf on the desk, right next to the red seals. One bite out of it. That’s how it’s done.` },
          ],
        },
      ],
      realm: [
        {
          line: `{realm}, is it? Horses knew first. They all lay down. Every one, at the same time, like you’d told them to. Went along and checked their feet. Nothing wrong. They were just easy in their minds.`,
          replies: [
            { say: "I felt it too", back: `Like the first night after a pass, when you hear them all chewing, and you know that you can take your boots off. *Nod.* Didn’t know a man could do that to a stable. Do it again some time.` },
            { say: "Did I wake you?", back: `Was up. *He lets a bit of time go by.* Was stood outside your door, if you want to know. In case it went bad. Not that I’d have been any use. You stand there anyhow.`, later: `Found a stool outside your door, Captain. For next time you’re breaking through. Didn’t put it there. Somebody’s noticed me standing.` },
          ],
        },
      ],
      shadow: [
        {
          line: `You went out after that trouble yourself. On your own two feet. Saw your tracks in the yard after, coming in. Even. Not dragging. So I didn’t say anything. I put the kettle on and went to bed.`,
          replies: [
            { say: "I found it still warm", back: `*Nod.* Wrapped it in a horse blanket. That’s how you do it. You came in at the third watch, or a bit after. I wasn’t listening.` },
            { say: "You could have come along", back: `Could’ve. You’d have slowed down for the knee and not said so. Next time go by the lower track. I’ll be sat on the wall there with a lamp. That’s not coming along. That’s just sitting on a wall.`, later: `Tried out that wall on the lower track. Good wall. Flat top. You can see a man coming from half a mile off, and he can see you.` },
          ],
        },
      ],
      ruling: [
        {
          line: `The drovers have been arguing over your last ruling. Good argument. Went on from here to the ford. Half of them said you were too soft. Then somebody said, ‘What if it’d been your brother?’ and it went quiet for about a mile.`,
          replies: [
            { say: "And what did you say?", back: `Nothing. I was driving. *He sets both hands flat on his knees.* I thought it, though. I thought, I’d have liked somebody like that sat there, when it was mine.` },
            { say: "Was I too soft?", back: `You weren’t soft. You were slow. There’s a difference. Soft’s when you don’t look. You looked at the whole load before you moved any of it.`, later: `That argument’s got as far as the Metropolis, Captain. It’s a song now. There’s a verse about your eyebrows. I don’t know how they got onto that.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `Heard {who} beat you at {game}. *He puts a hand on your shoulder, leaves it there, takes it off.* There’s stew.`,
          replies: [
            { say: "Is it that bad?", back: `No. There’d be stew anyhow. Only I’ve kept you the end with the meat.` },
            { say: "I’ll have the stew", back: `Good man. Can’t think about a thing properly on an empty belly. You can’t think about it properly on a full one either. But then you don’t mind.` },
          ],
        },
        {
          line: `Lads in the yard say {who} had the better of you. I told them, he’s seen that bit of ground now. Won’t trip there twice.`,
          replies: [
            { say: "I may well trip twice", back: `Then I’ll put a stone there, painted white. *Nod.* Works on oxen.` },
            { say: "They were betting, weren’t they?", back: `Buttons, mostly. One of them had his good belt on you. He’s walking about very careful.` },
          ],
        },
      ],
      won: [
        {
          line: `You beat {who} at {game}, they’re saying. Good. Did you shake hands on it? Matters more than the winning, that. I knew two men who didn’t, over a game of dice, and they’ve got a wall down the middle of the shop.`,
          replies: [
            { say: "We shook on it", back: `Right. Then it’s just a game, and it’s over, and somebody can wash up. *He looks round for the somebody. It’s him.*` },
            { say: "How do they serve anyone?", back: `Two doors. One sells you the left shoe. *He sucks his teeth.* It’s done them no harm, trade-wise.` },
          ],
        },
        {
          line: `{who} was in the yard after that game with you. Walked up and down a bit. Fed Turnip an apple. Told her all about it. Turnip took your side, I’m afraid. She was sick of the subject.`,
          replies: [
            { say: "Wise animal", back: `She’s got her moments. They’re mostly about apples.` },
            { say: "I’ll go easier next time", back: `Don’t. They’d know. You ever been let through a gate by somebody who’s sorry for you? I’d sooner climb it.` },
          ],
        },
      ],
    },
    views: {
      zhaolinyu: `She was nineteen, and there were men in the hall counting the spoons. She’d got her father’s coat on. It came down to here. Linyu said to me, ‘Do I pay you by the week or by the month?’ I’d have done it for the coat. I said month. I’ve never told her that I’d nowhere to go, either.`,
      hanfeng: `Han Feng’s good to sit next to. There’s men who can’t leave a quiet alone, they’ve got to go and poke it. He just shifts up and lets it have some of the bench. He knows about my knee, and which stair I don’t like. He’s always a bit slow on that stair himself. Nothing wrong with his legs.`,
      luchen: `Ask Lu Chen for a hand and you get both, and his shoulder, and then he drops it on your foot. He gets up at dawn to hit a post. I asked the post how it felt. *Nod.* That was a joke. I’ve been working on one. I’d have him on my left any day.`,
      tieshan: `I was a lad on an escort once. There was hail coming down like eggs, and this shield comes over me from behind, and a voice says, ‘Budge up.’ Never forgot that shield. When I saw it leaning on your wall, I put my hand on the dent. Tie Shan said, ‘Your side’s still dry, then.’`,
      yanfeiyan: `I hated him ten years, and I’d never seen his face. That’s easy hating. Then you see a man cut up his own bread for forty others. Yan Feiyan and me won’t ever be easy. But I watch his plate now. Somebody’s got to. If he goes to the wall hungry, then Ke went hungry for nothing.`,
      linyue: `She does my knee, cold mornings. Doesn’t tut. Lin Yue asked me what the weather’s going to be, like it’s the knee that’s the clever one. Then she writes it down! She’s got a whole book. She says I’m right four days in five. Your astrologers want to come and look at my leg. I said no.`,
      liuqing: `Always thought that she’d be laughing at me. Lady like that. I’m a man who has to think about where to put his cup. Then I couldn’t read a sign at her door, and Liu Qing came and stood there. ‘Dreadful writing,’ she says. ‘Shall we guess?’ It was my name on it. It was my supper.`,
      fengzhi: `The Princess walks her walls at night. On her own, no crown, big coat. I’ve met her up there, bringing the late wagons in. She says, ‘What have you got?’ and I say, ‘Onions.’ She has one off the top and walks along with me, eating it. Like an apple. I’ve only told you. I think Feng Zhi’s happy when it’s onions.`,
    },
  },
  pastime: {
    kind: "bow",
    title: "Supper for the Yard",
    place: "The barley, first light",
    start: [
      `Something’s been in the barley. Big feet. There’s eleven to feed in the yard, and one pot. Get your boots on, Captain.`,
      `You’ve the better legs, I’ve the better eye for ground. Between us that’s about one good hunter.`,
      `Brought you the short bow. It was mine in the cavalry. Pulls a touch left. So did I.`,
    ],
    mid: [
      `There. Toe’s deep. He’s pushing off.`,
      `Next print’ll be by the water. They always want the water.`,
      `Dew’s off that one. He’s just gone through.`,
      `Let him come into the ring. You don’t load a cart that’s still rolling.`,
      `Breathe. Then loose. Then breathe again. Folk forget the last one.`,
    ],
    splendid: [
      `One arrow. *He doesn’t say any more until you’re halfway home, and then it’s:* Ke used to shoot like that. I’d forgotten what it looked like from behind.`,
      `Clean as you like. That’s stew tonight, pie tomorrow, and boots for the little lad. I’ll tell them that it was you. They’ll say it was me. We’ll have it out over the pie.`,
      `You saw the prints before I’d got my knee down to them. I’m done here, Captain. I’ll just come along to carry.`,
    ],
    fair: [
      `Got him. Took the scenic road, but we got him. The pot’s not fussy, and neither’s anybody holding a bowl.`,
      `You lost the trail by the willows. I did, too, I just stood there looking wise. Works more often than you’d think.`,
      `That’ll feed them. Bit of barley, bit of onion. We’ll say it was all on purpose.`,
    ],
    poor: [
      `He’s away. *He watches the far hedge, not at all put out.* Good runner, that. I’d have been sorry. There’s beans. There’s always beans. I count on us missing, about one in three.`,
      `Arrow’s in the scarecrow. Right through the hat. *Nod.* He’s had that coming. Stands there all year, never done a day’s work.`,
    ],
    talks: [
      {
        id: "baizhan_p_dog",
        line: `There’s a dog. Follows the third wagon. Not mine. Yellow, one ear, no sense. I don’t feed it. I just drop things. Dropped a whole chop on Thursday. Told it to go home. It sat down on my foot.`,
        replies: [
          { say: "I think it is home", back: `*He looks down the row to a yellow shape, waiting for you both.* It’s only while the weather’s bad. *There isn’t a cloud.* Come on, then, you. Mind the Captain’s boots.`, later: `Dog’s got a name. I said, ‘Oi, Late,’ when he fell behind, and he came. So that’s that. He barked at a stranger last night. I told the man, ‘Don’t mind him. He’s ours.’` },
          { say: "What about the long roads?", back: `That’s what I said to it. I said, I’m never there. And then I looked round, and it was there. *He rubs the back of his neck.* It’d walked nineteen miles. On little short legs. Didn’t seem to think there was a problem.` },
        ],
      },
      {
        id: "baizhan_p_radish",
        line: `I’ve been pickling. Radish. There’s an innkeeper at the Border Market does it right, and I wanted to take her some that I’d made. Put the crock behind the bunkhouse stove. It went off in the night. The lads thought we were under attack.`,
        replies: [
          { say: "Was anything left?", back: `One radish. In the rafters. *He holds up a finger to show how far it was in.* Sentry had drawn his sword on it. I climbed up. Tasted it. Captain, it was the best radish that I ever had. I don’t know what I did.`, later: `Took her the one radish. She ate it stood up at the counter. Looked at me for a bit. She says, ‘You’ll have to come here and make it, then. I’ve a stone floor.’` },
          { say: "Just tell her how you feel", back: `*He walks for a good while with that.* I can do ‘mind the step’. I can do ‘I’ve fixed your shutter’. *Nod.* The other’s a steep bit of road, for a man like me. I thought I’d send the radish on ahead.` },
        ],
      },
      {
        id: "baizhan_p_lad",
        line: `New lad on the third wagon. Dou. Eighteen, never been further than his own well. He cries at night, quiet. The others have been good, they all snore louder. I don’t know what you say to a lad. I showed him how to splice a trace.`,
        replies: [
          { say: "That’s as good as talking", back: `Think so? He did it eleven times. Kept bringing them me. *He has one in his coat still, a short end with a clean splice.* I said, ‘That’d hold a bull.’ You’d have thought that I’d given him a horse.`, later: `Dou’s had a letter from his mother. He read it to the whole fire. She’d put, ‘Is the big quiet one still looking after you?’ Everybody looked at me. I checked a wheel.` },
          { say: "Tell him about your first trip", back: `My first? I got the wagon stuck in a duck pond and sat there till morning, because I was ashamed to shout. *He stops walking.* Never told anyone that. Hm. That’d do it, wouldn’t it? He’d like the ducks.` },
        ],
      },
    ],
  },
};
