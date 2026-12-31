import type { FriendWords } from "./types";

/** Ying Xue's table and the path behind the lodge: few words, most of them nouns, and what she means left on the step for you to find. */
export const FRIEND_YINGXUE: FriendWords = {
  id: "yingxue",
  game: "crane",
  pick: `Paper bird. Can’t smell it, can’t eat it. Still want to see where it lands.`,
  plays: {
    pitch: {
      in: [`In. Didn’t blink. Good.`, `Two. You throw like you’ve got all winter.`, `Clean. Pot never heard it coming.`],
      inHers: [`In. Pots don’t run. Hardly fair.`, `Two. Same as a rabbit hole, only it stays put.`, `Mm. Down. Didn’t even wake the dust.`],
      ear: [`Ear. Hah. Do that at the harvest fair and they’d ban you.`, `Three. That’s a gap I’d lose a mouse in.`, `Through the ear. Your pulse didn’t change. Checked.`],
      earHers: [`Ear. Been watching that ear since the soup.`, `Three. Go on, Big Cat. Look annoyed. I’ll enjoy it.`, `Through. No, not lucky. Hungry.`],
      miss: [`Floor. You looked at me. Look at the pot.`, `Low. Elbow’s asleep. Kick it.`, `Missed. Something under that cupboard’s very frightened now.`],
      missHers: [`Missed. Somebody’s frying onions. Unfair.`, `Floor. Arrow’s bent. All right. It isn’t bent.`, `Hm. Too much arm. Wouldn’t have eaten tonight.`],
      plan: [`Pot’s moved. Always moves, every round. Look again. Every time. Things get up and walk.`, `Mouth’s two. Ear’s three. Behind, hunt the ear. In front, take the fat one and go home.`, `Going to wait till you’re pleased with yourself. Then throw. That’s the whole scheme.`],
    },
    crane: {
      past: [`Past mine. It’s got the wind under it. So have you.`, `Further than me. Hm. Won’t sulk. Might bite the table.`, `Gone by. Didn’t look back at my mark. Right way to do it.`],
      near: [`Short by a whisker. I’ve got whiskers. I know how short that is.`, `Close. Could smell it getting nervous.`, `Nearly. One tap more. You held your breath, not the bird’s.`],
      low: [`Down. That’s a grouse, that is. Not a crane.`, `Straight into the snow. Seen owlets do better. Seen them do worse, too.`, `Tap sooner. Light. Like testing ice.`],
    },
  },
  claims: {
    day: [
      {
        line: `Won. So you mend the lodge latch. It’s been off since I took the door off, and I took the door off because of the latch. Tools are in the boot. Other boot.`,
        pay: ["Which boot?", "You took it off again?"],
        back: `*She hands you nails without being asked, right to the end.* Shuts. Quiet, too. Hm. Won’t be able to hear you come in now. Put the squeak back.`,
      },
      {
        line: `Prize is your boots. One night. Not stealing them, I’m telling you, that’s the difference. They squeak on the left. Drives me up the wall from two roofs away.`,
        pay: ["And what do I wear?", "Two roofs? Really?"],
        back: `Fur ones. By the door. They’re your size. *She’s already sniffing your heel, critically.* Have them back by dawn. Greased. Don’t thank me. It’s for my ears.`,
      },
    ],
    night: [
      {
        line: `Won. Not in a hurry about it. *She comes round the table and stops just short of your hand, and puts the end of her belt in it.* You undo it. No. Slower. I want to watch you do it.`,
        pay: ["Like this?", "You’re enjoying this"],
        back: `Mm. *She looks at your face, not at your hands, the whole time it takes.* That. That’s my prize. The rest is just what I baited it with.`,
      },
      {
        line: `Cold out. Fire’s low. I won. *She takes off her own fur, and drops it round your shoulders before you can say a word, and she isn’t wearing much else.* Look as long as you like. Got you surrounded.`,
        pay: ["I surrender, then", "Room for two in here"],
        back: `Good. Don’t wriggle. *She’s under the edge of the fur, with her chin on your shoulder and one ear against your cheek.* Ear’s cold. The rest’s not. Tell me which bit you like.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "yingxue_g_rematch",
        about: ["qinshuang"],
        when: { joint: "the_rematch" },
        line: `Qin Shuang’s learning to creep. After that rematch. Said I only had her because I’m quiet. So she practises. Followed me all morning, forty paces back, tiptoe, whispering “sneak, sneak, sneak”. Out loud. Didn’t know she was doing it.`,
        replies: [
          {
            say: "Did you tell her?",
            back: `No. Took the long way round, so she’d get a good walk out of it. She jumped on me at the gate. I was very surprised. Practised the face in a puddle first.`,
            later: `She’s stopped saying “sneak”. Hums now, instead. Qin Shuang’s got within ten paces. Told her nine. Wrote it in her notebook myself.`,
          },
          {
            say: "She’ll never be quiet.",
            back: `Doesn’t need to be. Take her on a hunt, and everything for a mile runs from her. Straight at me. Got four hares and a very confused boar. Best dog I ever had. Don’t say I said dog.`,
          },
        ],
      },
      {
        id: "yingxue_g_whistle",
        about: ["lengshuang"],
        when: { beat: "ch6_b4" },
        line: `The Queen wants a hawk. Won’t say so. Asked me how one is called, “in general”. So I showed Leng Shuang the whistle. Two fingers. She did it. It went “fff”. We both looked at the mountain for a bit.`,
        replies: [
          {
            say: "Did she try again?",
            back: `Seventeen times. “Fff.” Hands blue. Wouldn’t stop, wouldn’t swear either, so I swore for her. Eighteenth one, a crow answered. Only a crow. You should’ve seen her stand up straight.`,
            later: `Crow’s moved into the Queen’s balcony. Sits on the rail and shouts. She’s told the court that it’s a hawk. Nobody’s said otherwise. I’d like to see them try.`,
          },
          {
            say: "A queen with no whistle.",
            back: `Told her there’s a bone one. She said, “We would know that it was not us.” Hm. That’s the most sensible thing I’ve heard come out from under a crown. Went and practised with her. Till the stars were out.`,
          },
        ],
      },
      {
        id: "yingxue_g_supper",
        about: ["huaqian"],
        line: `Hua Qian came to supper. Through the roof hatch. Put a knife on the table. I put a trout on the table. She did her half with four cuts. Not one bone in it. We didn’t say anything, and then she washed up. Best guest I’ve ever had.`,
        replies: [
          {
            say: "Not one word all evening?",
            back: `One. She went up the ladder, and stopped, and said, “Trout.” The way other people say thank you. I said, “Tuesday.” So now it’s Tuesdays.`,
            later: `Hua Qian brought a lemon. Tuesday. Put it next to the trout and looked at the wall. That’s a feast, that is. Nearly made a speech.`,
          },
          {
            say: "You don’t mind the roof hatch?",
            back: `Mind it? Put a rung in. The third one creaks, and she’d hate to creak, so I took that out again and made it higher. Didn’t mention it. Neither did she. Her foot found it first time.`,
          },
        ],
      },
      {
        id: "yingxue_g_recipe",
        about: ["zhaolinyu"],
        line: `Rich one wants to buy my fish recipe. Zhao Linyu. Named a price. I said no. Named it again with another nought. I said it’s off a dead cook’s wall, it isn’t mine to sell. She stopped the abacus. Asked what he’d been called.`,
        replies: [
          {
            say: "Do you know his name?",
            back: `Scratched under the fish. “Fan.” So she’s opened a stall by the ferry, with FAN over the door in gold. Sells one dish. Won’t take a copper off anyone who comes in wet. Says that it’s good for trade. Smelled proud.`,
            later: `Ate at Fan’s. Queue out to the jetty. A child asked who Fan was, and the girl told him, the whole thing, with the ladle. Bit late for him. Still. Good queue.`,
          },
          {
            say: "Would you have sold it at all?",
            back: `Sold her a bear once. The place, I mean. Not the bear. That was business. A dead man’s dinner’s different. She knew it before I’d finished. People think that she can’t tell. She just likes to be told no by someone who means it.`,
          },
        ],
      },
      {
        id: "yingxue_g_glove",
        about: ["ruoxi"],
        line: `Bai Ruoxi asked me to test her camp. Sentries. Trip lines. All very straight. I went in at dusk, took her left glove off her own tent pole, and went home. She was here at dawn. With the glove’s twin. Said, “You will require the pair.”`,
        replies: [
          {
            say: "Was she angry?",
            back: `Wrote it down. Asked nine questions, all good ones. Then she moved one sentry four paces to the left. That was it. That was the hole. Took me an hour to find, and she’d shut it before her tea was cold.`,
            later: `Tried Ruoxi’s camp again. Got a glove. Was pleased. Got home, there was a note in the thumb. “Third tent. We saw you. Well done.” Going to need better knees.`,
          },
          {
            say: "You could have said no.",
            back: `She said please. Took her a run-up. Besides. There’s forty boys asleep behind those trip lines. I’d want to know where the hole was. Better I find it. I only take gloves.`,
          },
        ],
      },
      {
        id: "yingxue_g_hut",
        about: ["baizhan"],
        line: `Bai Zhan stopped by the north hut. Lu’s Road. Wrote in the book there. Everybody writes a page. “Dry. Good roof. Thank you.” His hand’s shocking. He’d split all the wood before he went. All of it. Stacked for a winter he won’t be there for.`,
        replies: [
          {
            say: "That sounds like Bai Zhan.",
            back: `Left a candle, too. Said to me once that he’s only really slept in four places in his life. Told him the hut’s got a bed by the wall. Said that he’d noticed. That’s five, then.`,
            later: `There’s a hook in the north hut now. Low down, by the wall bed. Right height for a coat, if you’ve got a stiff shoulder. Didn’t put it there. Know who didn’t say so.`,
          },
          {
            say: "What do others write in it?",
            back: `Names. Weather. One man drew his dog. A woman wrote, “I turned back here and I am glad.” Read that one a lot. Lu would’ve filled the whole book in a week, with lies about fish.`,
          },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `So. {realm}. Yours now. Can smell it on your cloak. Different smoke. Different mud. Sat on the wall and tried to work out what they eat. Beans, I think. Some kind of goat. Am I close?`,
          replies: [
            {
              say: "Beans and goat. Remarkable.",
              back: `Hah. Knew it. Take me next time you go. Not for the palace. Want to see what’s on their hills at night. You can’t say you’ve got a place till you know what’s looking at you from the bushes.`,
              later: `Walked a bit of that new realm, from your scouts’ maps. Owls the size of dogs. Polite, though. One of them moved over.`,
            },
            { say: "Come here and stop sniffing.", back: `Can do both. *She does both.* Under the smoke you’re just the same. Good. Thought I’d better check.` },
          ],
        },
      ],
      arrival: [
        {
          line: `New one. {who}. Heard about it from the dogs first. Went and had a sniff round the bags. Not stealing. Just reading. There’s a letter in there that’s been cried on. Old. So I left a hare on the step. Fat one.`,
          replies: [
            {
              say: "That was kind of you.",
              back: `Not kind. Practical. Hungry people don’t sleep, and then they walk about, and then I don’t sleep. *Her nose wrinkles.* All right. A bit. Don’t spread it about.`,
              later: `The hare step’s been swept. {who} left me a bowl out. Clean. With a spoon. Haven’t had a spoon left out for me before. Kept it.`,
            },
            { say: "You went through the bags?", back: `Nose only. Hands behind my back. There’s manners. You want to know if somebody’s stopping? Look if they’ve packed a hammer. There was a hammer.` },
          ],
        },
      ],
      office: [
        {
          line: `{who}’s wearing a seal. Clinks. Could track it across three courtyards with a cold. Said so. Offered a bit of felt for the ring. Might want to be heard coming, though. Some jobs, that’s the point.`,
          replies: [
            { say: "Which would you want?", back: `Felt. But I’m not the one people come to with their troubles. They ought to hear that coming, and think, oh good. Not, oh no, how long’s she been there.` },
            {
              say: "Did {who} take the felt?",
              back: `Took it. Put it in a pocket. For days when it’s bad news, I reckon. That’s clever. Hadn’t thought of that one. You picked all right, Big Cat.`,
              later: `Heard the seal go by this morning. Then didn’t hear it. Felt was on. So I sat on the wall by that office a while. In case somebody wanted a hare.`,
            },
          ],
        },
      ],
      realm: [
        {
          line: `{realm}. Felt it. Every hair I’ve got stood up, and I’ve got plenty. Wolves went quiet right across the valley. Then one howled, and it wasn’t a scared one. It was more like, “There. That’s ours.”`,
          replies: [
            { say: "What did you do?", back: `Howled back. *She looks hard at the fire.* It was dark. Nobody saw. If the gate guard says he saw, he’s lying, and I’ll have his hinges.` },
            {
              say: "Do I smell different?",
              back: `Like after lightning. Bit like snow. *She leans in, thorough about it, down to the collar.* And ink, and that awful soap. So no. It’s still you. It’s just that there’s more weather.`,
              later: `That new smell of yours has settled in. It’s in the furs now. Pup sleeps on that side of the bed. So do I. Warm, that’s all.`,
            },
          ],
        },
      ],
      shadow: [
        {
          line: `You went out in the night after that thing. Alone. Found your tracks at first light. Read the lot. You stopped by the well, you turned, you waited. It never knew. Good work. Next time, there’ll be two sets of tracks.`,
          replies: [
            {
              say: "I didn’t want to wake you.",
              back: `I was awake. Bed went cold on the mountain side. *She shoves your shoulder with hers, not lightly.* You were letting me sleep. Know that. Don’t. I’d sooner be tired and there.`,
              later: `Greased the hatch and hung your coat by it. And mine. Same hook. So you can’t take the one without hearing the other fall.`,
            },
            { say: "You read all that in mud?", back: `More. You scratched your nose. You fed a cat. And you stood at my door on the way back, long enough for the frost to go under your heels. Should’ve knocked.` },
          ],
        },
      ],
      ruling: [
        {
          line: `Watched your ruling. Rafters. One of those petitioners was lying, and he’d a cold, so I couldn’t smell it properly. Then you asked him what the goat was called. And he hadn’t got a name for it. Hah.`,
          replies: [
            { say: "Everybody names their goat.", back: `Everybody. The other one said, “Button,” and started crying. That’s evidence, that is. Better than a stamp. Went and saw Button after. Bit my sleeve. Good goat.` },
            {
              say: "What are you doing up there?",
              back: `It’s warm. Heat goes up, so does the shouting. And I can see everybody’s hands. You see to the faces, Big Cat. I’ve got the hands.`,
              later: `Someone’s put a cushion in the rafters over your throne. Blue one. Too heavy for a bird. *She waits for you to own up to it.* It’s all right. It’s a good cushion.`,
            },
          ],
        },
      ],
      wedding: [
        {
          line: `Sat through your whole wedding. Indoors. In shoes. Brought {who} a pelt, white, winter fox. Didn’t know what you’re meant to say. Said, “It’s warm.” She put it on over all that silk and didn’t take it off till morning. So. She’ll do.`,
          replies: [
            {
              say: "You liked the wedding, then?",
              back: `Liked the duck. Liked the bit where you couldn’t find your sleeve. There was a lot of rice about, and I wasn’t allowed to mind. *A breath through her nose.* Danced. Once. With the pup.`,
              later: `{who} came by the lodge. In the fox. Sat on the floor without looking for a chair. We ate honey cakes and didn’t talk about you. Much.`,
            },
            { say: "Is it hard, Ying Xue?", back: `Bit. Went out on the ridge and had a look at it. Still my hook by your door. Still my side of the fire. So it’s the pack that’s got bigger, not my share that’s got small. Counted twice. Came home.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `Lost to {who}, did you? At {game}. Could tell from the stairs. You walk on your heels when you’ve been had.`,
          replies: [
            { say: "I was thinking of supper.", back: `Always eat first. Then hunt. Told you that. Told you with my mouth full, but I told you.` },
            { say: "I’ll have the next one.", back: `Course you will. Even wolves miss. Nine in ten. Nobody sings about that part.` },
          ],
        },
        {
          line: `{who} is crowing. {game}. Heard it through two walls and a hat. Want me to take a door off?`,
          replies: [
            { say: "No doors, please.", back: `One hinge. *She thinks.* Half a hinge. It’d only lean.` },
            { say: "Which door?", back: `Hah. The pantry. Everybody blames the cook for that one. Never you, never me.` },
          ],
        },
      ],
      won: [
        {
          line: `Won at {game}. Off {who}. Good. You’ve got it all over you. Smells like a cat in a dairy.`,
          replies: [
            { say: "I was very gracious.", back: `You hummed in the corridor. Two corridors. The pup came out to see what had died.` },
            { say: "Want to hear about it?", back: `Go on. Leave out the numbers. Tell me when you knew. That’s the only good bit in any hunt.` },
          ],
        },
        {
          line: `Passed {who} on the steps, kicking a stone. Said, “{game}?” Got a nod. Said, “Big Cat?” Got a longer nod. Shared my walnuts. Seemed fair.`,
          replies: [
            { say: "You comforted my victim?", back: `You did the biting. Somebody’s got to do the after. Works better with two of us.` },
            { say: "You never share walnuts.", back: `Gave the ones I couldn’t crack. Let’s not get carried away.` },
          ],
        },
      ],
    },
    views: {
      qinshuang: `Hear her from the next valley. Used to think that’d kill her. Then it struck me. Nobody’s ever had to wonder where Qin Shuang is. Nobody’s ever had to go looking. She’s never once left a person standing in the snow, listening. That’s worth a bit of noise.`,
      lengshuang: `Swore half of me to her, on a tomb step. She never asks which half she’s got. Gave me the thicker cloak and said it was “a surplus”. It had her crest picked out of the collar. You could see the holes. Did that herself, the Queen. Badly. Needles aren’t her thing.`,
      huaqian: `Two of us can sit on a wall all night and not be alone on it. Doesn’t happen much. Hua Qian smells of nothing. Works at it. Except lately there’s soup. Just a trace, round the cuffs. Somebody’s been feeding her. Won’t say who. I’m glad. It wasn’t only me.`,
      zhaolinyu: `Counts everything. I count everything. She does coins, I do exits. Got snowed in together once, and she worked out what the snow was worth. Then she worked out how long the food would last, for two, and gave me the bigger number and thought that I couldn’t add. Zhao Linyu. Can’t dislike her. Tried.`,
      yanfeiyan: `Yan Feiyan and me once let the same grain cart go by, on the same road, from opposite ditches. Both thought it was too easy. It was just a grain cart. We’d been lying there six hours. He’s bought me a drink every year since, on the day. Loud man. Quiet feet.`,
      linyue: `Walks into the lodge and starts mending things. Never asks. Elbow of my coat, handle on the pan. Last time she did the pup’s ear, and said sorry to it, and it went to sleep on her foot. She sat two hours, not to move the foot. Lin Yue’d make a good tracker. All that patience, and nothing she wants to kill.`,
      xinglan: `Xing Lan smelled of clay when I met her. Clay and cold. Like something nobody had opened. Told you so. Now there’s ink, and burnt toast. Still looks at the ceiling as if there’s someone up there talking. But she burns toast. You’ve got to be stood in a kitchen to do that. Good sign, toast.`,
      liuqing: `Liu Qing sang me a verse about snow. Wrong sort of snow. Told him so. He took his hat off and asked how many sorts there were, and wrote all nine down. Came back in a month with a new verse, all nine in it. Said it wasn’t bad. He’s had that embroidered on something.`,
    },
  },
  pastime: {
    kind: "bow",
    title: "Three Tracks",
    place: "The north wood, new snow",
    start: [
      `Get your gloves. Something’s been round the lodge. Three prints, and then it’s yours. Walk where I walk.`,
      `Bow’s strung. Wind’s kind. You find the tracks, I’ll keep quiet. We’re both good at one of those.`,
      `Feet first, Big Cat. Look for the feet. Then it’ll run, and you get one shot. Same as anything.`,
    ],
    mid: [
      `There. Fresh. Edges haven’t dropped yet.`,
      `Don’t look for the beast. Look for where it’s been.`,
      `Slow. Snow tells on you.`,
      `When it runs, wait. It’ll cross the ring by itself.`,
      `Heard that? No? Good. Neither did it.`,
    ],
    splendid: [
      `Three tracks, one arrow. No noise. Old Tuo would’ve grunted at that. Only heard him grunt twice, and one of those was a fish bone.`,
      `Clean. Never knew a thing about it. That’s the only kind worth doing. You carry it. I want to walk behind and look smug.`,
      `Saw all of it before I pointed. Hm. Going to have to start teaching you the hard things. There’s three. One of them’s sitting still.`,
    ],
    fair: [
      `Good. Bit late off the string, but it’s stew either way. Pup won’t complain. Pup’s never complained about anything but baths.`,
      `Not bad at all. Trod on a twig. So did it. You were both so polite, I nearly laughed.`,
      `That’ll do. Found the trail, kept the trail. Rest’s just arms. We can do arms any day.`,
    ],
    poor: [
      `Gone. Over the ridge, telling its friends. Never mind. There’s cheese. *She finds two bits, and gives you the one she’d been saving.*`,
      `Shot a tree. Right in the heart. Dead, that is. We’ll have to eat it now. Wind was wrong, anyhow. Wind’s broad. It can take the blame.`,
    ],
    talks: [
      {
        id: "yingxue_p_pot",
        line: `Kitchen’s after my pot. The black one. Head cook says it’s his. It was, once. Twelve winters’ stew in that iron. He scrubbed it. SCRUBBED it. Found it on the rack, shining like a plate. Sat down on the floor, Big Cat. Had to.`,
        replies: [
          {
            say: "What did you do to him?",
            back: `Nothing. Couldn’t. He’d done it for a present. There was a bow on the handle. *She scowls at the snow.* So we’re starting again. First stew’s tonight. He’s got to come and put in the onion. Only right.`,
            later: `Pot’s coming along. Nine stews. Cook looks in every day and sniffs, and shakes his head. “Not yet,” he says. Getting to like him. Hate that.`,
          },
          {
            say: "It’s only a pot, Ying Xue.",
            back: `*Her stare would strip bark.* It’s my kitchen, and my hearth, and most of my furniture. Ate out of that the first night anybody let me stop here. Say sorry to it. When we get in. It holds a grudge.`,
          },
        ],
      },
      {
        id: "yingxue_p_wolf",
        line: `There’s a wolf. She-wolf, grey, old, one bad foot. Comes to the edge of the light and stands there. Won’t come in, won’t go. Leave her a bone and she looks at it as if it’s a trick. Every night for a month. Don’t know why I’m telling you.`,
        replies: [
          {
            say: "I think you do know.",
            back: `Yes, well. *She pulls the string off the bow, and coils it up small.* What did you do? With me. You just left the door open and went on eating. Didn’t look round. Longest supper of my life. Right. That’s it, then. I’ll try that.`,
            later: `Old grey came in. As far as the mat. I didn’t look round. Ate my stew. Burned my mouth, I was that careful. She slept there, Big Cat. With her bad foot to the fire.`,
          },
          {
            say: "Give it another month.",
            back: `She hasn’t got a lot of months. Nor much hurry, though. Funny, that. *She scuffs out the last print with her toe.* I’ll move the bone in by a hand a night. By midwinter it’ll be indoors, and she can say that it was her idea.`,
          },
        ],
      },
      {
        id: "yingxue_p_scout",
        line: `Cricket wants to be a scout. The stable boy. Asked me to teach him. Said he’s not scared. I said, then no. He went away and thought. Came back, said he’s scared all the time. So I said yes.`,
        replies: [
          {
            say: "That’s how you pick them?",
            back: `Scared ones look twice. The other sort, you go and fetch. Done enough fetching. He’s got to bring me three things nobody else has noticed. Yesterday it was a nail, a feather, and that the gate sergeant’s in love.`,
            later: `Cricket’s third thing this week was me. “You hum when he’s due back,” he said. I don’t. Told him I don’t. He wrote it down. He’s going to be good, curse him.`,
          },
          {
            say: "Will you worry about him?",
            back: `Already do. *It comes out quick, and she looks as if she’d like it back.* He’s about as tall as… never mind how tall. I’ve told him first rule’s come home. Second rule’s come home. He asked about the third. Said I’d think of one.`,
          },
        ],
      },
    ],
  },
};
