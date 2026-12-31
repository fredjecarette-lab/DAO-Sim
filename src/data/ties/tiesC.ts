import type { Tie } from "./types";

// Ties, part C: an echo that coughs, a stove nobody may light, a portrait with toothache, a soup in three pieces, a door that knocks
// from the inside, a signpost with an arm too many, and a moon that comes up on wet nights.
const TERRACE = { art: "halls/herb_terrace_3", name: "The herb terrace, top step" };
const NORTH_WALL = { art: "halls/grand_gate_3", name: "The north wall" };
const FIVE_WAYS = { art: "zones/misty_thickets", name: "Five Ways" };

export const TIES_C: Tie[] = [
  {
    id: "tie_echo",
    title: "The Late Echo",
    hook: "The echo on the terrace has begun to answer late",
    cast: ["yaoling", "xiuyin", "mingyue"],
    steps: [
      {
        who: "yaoling",
        place: TERRACE,
        wait: "The echo’s poorly, and she wants advice",
        pages: [
          `“Good NIGHT, marrows!” calls Yao Ling, off the top step, with her hands round her mouth. It goes out across the valley. She holds up one finger to you. You wait. You’ve counted four breaths before it comes back, soft, from somewhere over by the pines: *good night, marrows.*\n\n“You see?” she says. “It’s LATE! It used to come straight back, like a ball. It’s been three weeks. And on Tuesday, Sunlight, it coughed.”`,
          `She’s given it a great deal of thought, up to the ankles in the wet. “It’s lonely,” says Yao Ling. “Well, wouldn’t you be? It only ever gets what other people have finished with. Nobody’s called it up just for itself.” She looks at the dark side of the valley as she looks at a seedling that’s sulking. “I don’t know how you sit with an echo. Xiu Yin would. She goes down to the bottom bed at night and plays her flute at it. She thinks I’m asleep.”`,
        ],
        ask: "“I’ve one more shout in me, and then I’ve got to go in, my feet are cold. What’ll I say to it? Something that’s only for it.”",
        answers: [
          {
            label: "“Ask it how it is.”",
            tone: "righteous",
            reply: `“HOW ARE YOU?” shouts Yao Ling, on tiptoe. Four breaths. Five. Six. Nothing comes back at all. Then, very small, and rather as if it had been given a present and didn’t know where to put it down: *how are you?* She’s got hold of your sleeve. “It didn’t know what to SAY!” she whispers. “Oh, go to Xiu Yin, Sunlight. Go first thing. Ask her what one does.”`,
          },
          {
            label: "“Tell it a secret.”",
            tone: "neutral",
            reply: `She looks round at the beds. She lowers her voice to what she believes is a murmur. “THE RHUBARB’S MY FAVOURITE!” Every leaf on the terrace goes stiff. Six breaths go by. *Is it?* says the echo; and then, in a hurry, *the rhubarb’s my favourite.* Yao Ling turns to you with her mouth open. “It’s worse than I thought,” she says. “It’s started to wander. You’ll have to fetch Xiu Yin’s opinion, Sunlight. Quick, before it’s in bed for good.”`,
          },
          {
            label: "“Order it to come to supper.”",
            tone: "demon",
            reply: `“COME TO SUPPER!” cries Yao Ling. “IT’S PIE!” You both listen. There’s a silence with something in it, like somebody looking at a clock. *Pie,* says the dark, with really extraordinary feeling. It has quite forgotten the first half. “It’s STARVING,” says Yao Ling, appalled. “I’ve been shouting at it on an empty stomach! Go and see Xiu Yin, Sunlight. She’ll know what they eat.”`,
          },
        ],
      },
      {
        who: "xiuyin",
        place: { art: "halls/scripture_tower_3", name: "Her corner of the Tower" },
        wait: "She knows how far a sound can go",
        pages: [
          `Xiu Yin doesn’t go red. She goes white, from the forehead down. She opens a drawer, and takes out a plan, and puts her finger on it.\n\n“That’s the new drying loft,” she says. “I moved the end wall. It was only by a yard, for the damp.” The finger goes across the valley and back again. “It used to come off that. I’ve worked it out since. There’s been no echo on the terrace since the fourth month. There can’t be. I’ve… mm. Precise term: I’ve killed it.”`,
          `She went down the same night, to make sure. She played it a phrase, and it didn’t answer. She’s gone down every night since then. “I’ve been apologising,” says Xiu Yin. “One feels such a fool, in words.”\n\nBut Yao Ling hears it, you say. You’ve heard it. It’s late, and it coughs. You see that go in. “Is it flat?” she says slowly. “An echo’s always a little flat, it loses its top.” It isn’t. It’s a good deal more in tune than Yao Ling is. The two of you turn, and look out of the window at the roof of the Inner Pavilion.`,
        ],
        ask: "“Somebody’s doing it by HAND,” says Xiu Yin. And then, with dread, “Do I have to tell Yao Ling about the wall?”",
        answers: [
          {
            label: "“Yes. Take her something when you do.”",
            tone: "righteous",
            reply: `She thinks about what one takes to somebody whose echo one has had knocked down. You can see her discard flowers. “A new one,” says Xiu Yin. She’s already got a ruler. “I’d need to know what they liked about the old one. It isn’t in the figures, I looked.” She puts two dots on the plan, a roof and a step, and joins them up. “Would you ask Ming Yue? She’s been it for three weeks. She’ll have noticed what it’s like.”`,
          },
          {
            label: "“You owe somebody for three weeks’ cover.”",
            tone: "neutral",
            reply: `“Twenty-two nights,” says Xiu Yin. “In the damp. She does eight bars and then lies down, as a rule, I’ve watched her.” Her mouth has begun to go in at the corners. “She must have had to sit UP.” She takes a jar of throat pastilles from behind the dictionaries, counts them, and gives you the lot. “For Ming Yue,” she says. “Don’t say who they’re from. No. Say. I’m practising. And ask her what I’ve got to build, to let her off.”`,
          },
          {
            label: "“I’ll say that I leant on it.”",
            tone: "demon",
            reply: `“On the drying loft?” says Xiu Yin. Heavily, you tell her. You were thinking about a border. She puts her hand up to her mouth. It’s a while before she takes it down. “You’d have had to lean from the inside,” she says. “It’s bulged the other way.” She rules a line, and it wobbles. “I’ll own up. Only it’s nicer now, there are two of us it might have been. Go and see Ming Yue first, would you? One of us ought to find out what we’ve done to HER.”`,
          },
        ],
      },
      {
        who: "mingyue",
        place: { art: "halls/jade_pavilion_3", name: "The Inner Pavilion, her roof" },
        wait: "She has been sitting up, and it shows",
        pages: [
          {
            by: 0,
            say: [
              `She’s lying on the tiles under three shawls with a wet cloth on her head. “Forty-one steps,” croaks Ming Yue, “and you’ve come to tell me that I’ve been found out.” She doesn’t open her eyes. “It was the ‘how are you’, darling. I’d been getting along so nicely with the marrows. And then she stands there in the wet and asks. Do you know how long it’s been since anyone asked me that, and then stopped *talking*? I nearly told her.”`,
              `She’s lying on the tiles under three shawls with a wet cloth on her head. “Forty-one steps,” croaks Ming Yue, “and you’ve come to tell me that I’ve been found out.” She doesn’t open her eyes. “I said ‘Is it?’ I heard myself. But the *rhubarb*, darling! After all that she’s said about him! I’d got quite fond of the marrows by then. I lay here half the night being hurt on their behalf.”`,
              `She’s lying on the tiles under three shawls with a wet cloth on her head. “Forty-one steps,” croaks Ming Yue, “and you’ve come to tell me that I’ve been found out.” She doesn’t open her eyes. “It was the pie. I’d had a pear, darling. I’d had one *pear*, at noon, because she starts at half past eight, and one can’t do it on a full stomach. I’ve never put so much into a word in my life.”`,
            ],
          },
          `It was three weeks back. She was up here doing nothing, and doing it well; and across the valley a voice said good night to the marrows, and waited. “It went on waiting,” says Ming Yue. “I could hear her not go in. So I just... said it. I put my cup down and I said it. That’s why it’s late, darling, it’s the cup.” She coughs. “And now it’s every *night*. Sitting up. From the stomach. I can’t stop. It’d be like not feeding something.”`,
        ],
        ask: "Across the valley a lantern has come out on to the top step. Ming Yue looks at it with one eye, hunted. “It’s nearly time,” she says. “{name}. Get me out of it. *Kindly.*”",
        answers: [
          {
            label: "“Lie down. I’ll do tonight’s.”",
            tone: "righteous",
            reply: `“Good night, MARROWS!” You give it four breaths, and you give it back. There’s a pause over there. “Dear heaven,” says Ming Yue into her shawl. “You’ve brought it a brother.” She conducts the second one with a foot. By the third you’re thought to be merely hoarse. She has shut her eyes, and she’s smiling. “Tell Xiu Yin to build her a proper one,” she says. “And it isn’t to be *correct*, darling. Say that to her twice. It’s to sound as if it’s pleased.”`,
          },
          {
            label: "“Say something of your own, for once.”",
            tone: "neutral",
            reply: `“Good night, MARROWS!” Four breaths. You see Ming Yue open her mouth for it, and shut it. “Good night, darling,” she calls. It’s got no echo on it whatever. The lantern stays perfectly still. Then it goes up and down, twice, and in. “Well, that’s torn it,” says Ming Yue. She’s sitting bolt upright, and she hasn’t noticed. “Go and tell Xiu Yin that there’s a vacancy. And whatever she makes mustn’t be *correct*. It’s to be glad that one called.”`,
          },
          {
            label: "“Don’t answer. See what she does.”",
            tone: "demon",
            reply: `“Good night, MARROWS!” Ming Yue takes the end of her shawl between her teeth. It’s dreadful. “Good night, marrows?” says the valley. Then, after a time, not nearly so loud: “Are you ill?” She holds out for one more breath. “*No,*” says the echo, hoarsely, in spite of itself; and Ming Yue falls back on the tiles with a hand over her eyes. “Never do that to me again,” she says. “Fetch Xiu Yin. Tell her I want a replacement by tomorrow, and it’s to be *warm*, darling. I won’t be followed by something correct.”`,
          },
        ],
      },
      {
        who: "xiuyin",
        place: { art: "halls/herb_terrace_3", name: "The bottom bed, before sunrise" },
        wait: "She has built one, and she hates it",
        rest: 8,
        pages: [
          `It’s standing behind the sage like a great white ear. It’s lath and plaster and pounded river shell, twice as high as you are, and curved. Master Ge the mason is asleep in the barrow. Xiu Yin’s got plaster in both eyebrows. “Say something to it,” she says.\n\nYou say her name. *Xiu Yin,* it says, before you’ve closed your mouth, as loud as you, and perfectly clear. She winces. “It’s accurate,” she says. “It’s like being marked. I was told ‘pleased’. I’ve tried moss. I’ve tried felt. I don’t know the figure for ‘pleased’.”`,
          {
            by: 1,
            say: [
              `There’s a slip of paper tucked in her belt, ruled in four lines. It’s what she’s going to say to Yao Ling. Three of the lines are crossed out. The one that’s left says, *I moved a wall, and it was yours.* “It’s short,” says Xiu Yin. “I thought that if I had the new one behind me I could… mm. Lean.” She looks up at it, all nine feet, glaring white in the dawn. She’s got one bolt left to put in. After that it doesn’t turn.`,
              `“She’s sent back the jar,” says Xiu Yin. “Ming Yue. It was empty. She’d put a note in it. ‘Tell your wall that one breathes in *first*.’” She’s got it in her belt. You can see that she has been reading it all night, as other people would the instructions. “I hadn’t known that anybody was there,” she says. “All those nights I was down here apologising. She’ll have heard every one.” She’s got one bolt left to put in. After that it doesn’t turn.`,
              `“I told Master Ge that you’d leant on the loft,” says Xiu Yin. “To see how it felt. He said that he’d wondered. You’re down for the plaster.” She’s gone pink under the dust. “And then I said that it hadn’t been you, it was me, and he said that he knew that. He’d wondered why nobody ever SAID.” She gives the thing a small, unfriendly push. It moves on its foot. She’s got one bolt left to put in. After that it doesn’t turn.`,
            ],
          },
        ],
        ask: "She’s holding the spanner in both hands. “It’s nearly right,” says Xiu Yin. “What’s it want?”",
        answers: [
          {
            label: "“Face it at Ming Yue’s roof.”",
            tone: "righteous",
            reply: `“But then it won’t come back,” says Xiu Yin. “It’ll go straight over there, and hers will come straight…” She stops. She walks the thing round on its foot, a hair at a time, with her cheek against the plaster. Far off, as close as somebody at your elbow, you both hear a person turn over in bed and say a short word about birds. “Oh,” breathes Xiu Yin. She does up the bolt. “Get Yao Ling,” she says. “Get her at dusk. Tell her that it’s… tell her it’s in.”`,
          },
          {
            label: "“It answers too fast. Crack it.”",
            tone: "neutral",
            reply: `She looks at you, and at a night’s work. Then she puts the chisel into your hand and turns her back. It’s one good knock. There’s a split down the middle of it like a mouth that’s thinking of smiling. “Xiu Yin,” you say. It goes in at the front. You can hear it go wandering round behind, among the sage; and four breaths later out it comes, soft, and a little surprised. *Xiu Yin?* She’s got both hands on her ears, to keep it in. “Fetch Yao Ling,” she says. “At dusk. Don’t let her see my eyebrows.”`,
          },
          {
            label: "“Two people should fit in it.”",
            tone: "demon",
            reply: `You take hold of one end, and you bend it. Master Ge wakes up and screams. When you’ve done it’s nearly half a circle, with a ledge, and Xiu Yin’s sitting at one tip of it and you’re at the other, twelve paces off with your backs to each other. “Can you hear me?” she says, no louder than a moth. It arrives in your ear like warm water. Neither of you says anything useful for some time. “Yao Ling will never go to bed again,” whispers the wall. “You’d better bring her. Bring her at dusk.”`,
          },
        ],
      },
      {
        who: "yaoling",
        place: TERRACE,
        wait: "She’s got something to own up to, too",
        pages: [
          {
            by: 3,
            say: [
              `She’s been all round it, and patted it, and introduced it to the sage. Xiu Yin has said her one line, and been hugged, and gone off walking into things. “She CRIED!” says Yao Ling. “It was only a wall!” She puts her ear to the plaster, and her eyes go round. Somebody’s tuning a string, a valley away, right inside it. Somebody yawns. “It’s got a person in,” she says fondly.`,
              `She’s been all round it, and put her finger in the crack, and introduced it to the sage. Xiu Yin has said her one line, and been hugged, and gone off walking into things. “She CRIED!” says Yao Ling. “It was only a wall!” She leans in. “Hello, you,” she says to it. You both wait. *Hello,* it says, when it’s had a think. *You?* “It’s got lovely manners,” says Yao Ling. “It lets one finish.”`,
              `She’s been all round it, and lain down in it, and introduced it to the sage. Xiu Yin has said her one line, and been hugged, and gone off walking into things. “She CRIED!” says Yao Ling, from the far tip, twelve paces off, with her mouth full of bun. You hear every crumb. “It was only a wall! Can you hear me eating? I can hear you SMILING, Sunlight, it makes a sort of a creak!”`,
            ],
          },
          `Then she’s quiet. She scrapes some mud off one foot with the other. “I’ve got to tell you something as well,” says Yao Ling. “Echoes don’t cough. I’m not SILLY. There was someone up on that roof, every single night, all on her own, and she couldn’t think how one says hello. So she just said what I did.” She rubs her nose. “I thought, oh, you poor thing. The marrows go off at six. I only went on coming out so that she’d have somebody to talk to.”`,
        ],
        ask: "And from over the valley, all by itself, before anybody’s said a word, there comes a voice, cross and lovely. “Good *night*, darlings!” Yao Ling grabs you. “She’s never gone FIRST before! What do we say?”",
        answers: [
          {
            label: "“Give it her back. Just the same.”",
            tone: "righteous",
            reply: `You do it together, with four breaths first, for the cup. “Good night, DARLINGS!” There’s such a silence. You think of her up there on the cold tiles, under her shawls, who’s sent it over this valley for three weeks, and never once had it thrown back. “It’s *flat*,” says the dark, at last, not at all steadily. “It’s horribly flat. Do it again.” You do it until the lamps go out. The marrows complain to Yao Ling in the morning, and she tells them that they’ll have to share.`,
          },
          {
            label: "“Nothing. Count four.”",
            tone: "neutral",
            reply: `One, says Yao Ling on her fingers. Two. She’s shaking with it. Over there a tile creaks, as it might if somebody were sitting up to listen. Three. “Hello?” says the voice, not quite so languid. “Is it *broken*?” FOUR. “GOOD NIGHT!” you both roar, and Xiu Yin, whom you’d thought was in bed, pops up from behind the sage with her flute and gives it the top note. Something falls off the Inner Pavilion and rolls. It’s the cup. “I shall want that brought UP,” says the echo.`,
          },
          {
            label: "“Don’t shout. Take her the pie.”",
            tone: "demon",
            reply: `It’s ninety-four stairs, with a dish. Yao Ling leaves a footprint on every one. When you put your heads up through the hatch Ming Yue’s still facing out over the valley, with one hand behind her ear, and for once in her life she hasn’t heard anybody coming. “It’s late,” she’s saying to nobody, quite anxiously. Yao Ling gives it four breaths. “Good night, darling,” she says, from about a foot away. The shriek’s so good that Xiu Yin wrote it down. She’s got it in the wall.`,
          },
        ],
      },
    ],
    mark: {
      at: "herb_terrace",
      name: "The Good-Night Wall",
      glyph: "應",
      look: [
        `A curve of white plaster and river shell behind the sage, nine feet high. From the gate it looks as if the mountain has put out an ear.`,
        {
          by: 3,
          say: [
            `It points at the roof of the Inner Pavilion. What’s said at one end is heard at the other, including the things one says when one’s stubbed a toe.`,
            `There’s a crack down the middle, and it answers four breaths late. Visitors generally apologise to it for having hurried.`,
            `It’s bent nearly double. Two people can sit twelve paces apart in it with their backs turned, and it carries a whisper round.`,
          ],
        },
        `At half past eight somebody says good night to the marrows. Whoever’s about waits for the answer before going in.`,
      ],
      seen: [
        { who: ["yaoling", "mingyue"], line: `Half past eight. Yao Ling has done the marrows, the beans and the moon, and she’s waiting on one leg. It comes back over the valley with a yawn in it, and an extra verse about the rhubarb.` },
        { who: ["sutang"], line: `Su Tang has found out that it carries. She’s standing in front of it with a tray on her hip, asking the whole valley, in confidence, who’s had her good ladle. Eleven people confess to other things.` },
        { who: ["tieshan"], line: `Tie Shan says “Evening” to the wall on his way up to the gate. He stops until it’s said it back. He nods. He’s told somebody that it’s a very steady sort of wall.` },
        { who: ["xiuyin", "qinshuang"], line: `Qin Shuang’s been let loose on it. “HELLO!” she says. The sage lies down flat. Xiu Yin, on her knees, is marking where the plaster’s sprung, and she’s written beside it, in pencil: *delighted*.`, },
        { who: ["liuqing", "mingyue"], by: [3, 0], line: `Liu Qing has pulled up a stool at the plaster, with a fan and a small glass of something. She isn’t listening in, she says. Ming Yue’s practising, a valley off, and it’s the best seat there is.` },
        { who: ["hanfeng"], by: [3, 1], line: `Han Feng tells the wall what he thinks of the porridge. Four breaths later he hears what he thinks of the porridge. “Heh,” he says, and takes off his iron hat. “Who’s that miserable old sod?”` },
      ],
      art: "A tall freestanding curved wall of white plaster and crushed river shell, shaped like a giant cupped ear, standing among silver-green sage and herb beds on a mountain terrace at dusk; a lantern on a stone step nearby, muddy bare footprints, a forgotten flute on a ledge; far across a misty valley one small lit rooftop. No people.",
    },
    ends: [
      "The echo on the herb terrace having died of an improvement, Ming Yue took its place for three weeks, sitting up. The Sovereign and Yao Ling gave it her back one night, very flat, and she asked for it again.",
      "The echo on the herb terrace was found to be Ming Yue, with a cough. Xiu Yin built it a successor. The first time anybody kept the lady waiting for an answer, she dropped her cup off the roof.",
      "The echo on the herb terrace was asked to supper, and turned out to be Ming Yue. The Sovereign and Yao Ling took the pie up to her by hand. Xiu Yin has preserved the shriek.",
    ],
    later: [
      {
        who: "yaoling",
        talk: {
          id: "yaoling_ti_echo",
          line: `Ming Yue came to see the marrows! In DAYLIGHT! She’d brought a chair, and she lay down in it, and she said good night to every one of them by name. At noon! They didn’t know what to do, Sunlight. Three of them went to sleep.`,
          replies: [
            { say: "Did she hear about the rhubarb?", back: `She asked to meet him. *Yao Ling lowers her voice.* She took the bucket off, and he said the awful one, and she said, “In tune, darling.” He’s been humming it.` },
            { say: "So who was lonely, in the end?", back: `Well, I wasn’t! And she says she wasn’t! *She thinks.* We were both only being kind, for three whole weeks. It’s a good thing we stopped, I’d a frog in my slipper.` },
          ],
        },
      },
      {
        who: "xiuyin",
        talk: {
          id: "xiuyin_ti_wall",
          line: `I’ve been asked to build one for the audience hall. An answer that comes back late, and pleased. I said that it can’t be done to order. I… mm. I said no. That’s five.`,
          replies: [
            { say: "What does yours say to you?", back: `My name. I go down when it’s early. It says it as if I’d just come in. *She squares her cup with the edge of the table.* I know quite well that it’s plaster.` },
            { say: "And the drying loft?", back: `I’ve left the wall where it is. I went and stood in front of it, and I told it that it hadn’t done anything wrong either. It’s very dry in there. The mint’s delighted.` },
          ],
        },
      },
      {
        who: "mingyue",
        talk: {
          id: "mingyue_ti_echo",
          line: `I did eight bars on the roof last night, darling, nothing, a thing for the cat. And I stopped; and four breaths after, somebody over there clapped. *Once.* With mud on her hands. One can hear mud. I had to have a small lie down.`,
          replies: [
            { say: "You were lying down already.", back: `Then I had another one, on top. *She takes your cup, and drinks out of it.* I’ve filled theatres. Nobody ever stood out in a wet marrow bed to make sure I’d finished.` },
            { say: "Do you still sit up at half past eight?", back: `Certainly not. *She looks at the window. It’s twenty past.* I happen to be upright about then. It’s a coincidence. Would you pass me my shawl?` },
          ],
        },
      },
    ],
  },
  {
    id: "tie_wall_stove",
    title: "Three Rules About a Stove",
    hook: "There’s a cold stove on the north wall, under guard",
    cast: ["yanfeiyan", "qinshuang", "yingxue"],
    steps: [
      {
        who: "yanfeiyan",
        place: NORTH_WALL,
        wait: "He’s got a stove he can’t light",
        pages: [
          `It’s a fat little iron stove with three legs and a door like a mouth. It’s standing up on the north wall in the wind, and a sentry called Small Pan is standing next to it with his hands in his armpits. His nose is blue. The stove’s stone cold. There’s frost on it.\n\n“I had it carried up for them,” says Yan Feiyan. “Tuesday. It took six men. It’s perishing up here from now till the plum’s out.” He looks at it, and away. “And then I put it in the orders that it’s not to be lit.”`,
          `He walks you along as far as the corner. “You shouldn’t have a fire on a wall,” he says. “It’s sound practice, that. It spoils a lad’s eyes for the dark.” He stops. He’s a truthful man, and it’s a windy corner. “I’d one at the Iron Gate. Up top, where they’d see the smoke. I lit it every day at noon, My Lord, so that they’d think we were getting our dinners.” He’s rubbing his thumb along the parapet. “We burnt the mess tables. There was never a thing on it. I can’t look at one with nothing on.”`,
        ],
        ask: "Small Pan sneezes. The Marshal shuts his eyes for a moment. “Go on, then,” he says. “You’ll think of something. You’ve got the face for it.”",
        answers: [
          {
            label: "“Then it’s never lit empty. Soup first.”",
            tone: "righteous",
            reply: `“Pot on, then fire,” says the Marshal. “In that order.” He says it over again. He’s got a pencil out, and then he hasn’t. “There’s the other one, though. Qin Shuang’s got second watch, and she says if anybody lights it she’ll throw it off the wall. It’s against her clan.” He lowers his voice. “She stands with her back to it, My Lord. Right up close. I’ve seen men stand like that outside a bakery. See what she’ll tell you.”`,
          },
          {
            label: "“Put a kettle on. It can’t lie and whistle.”",
            tone: "neutral",
            reply: `There’s that noise, like a gate being sat on. “No more it can,” says Yan Feiyan. “You’d know where you were, with a kettle.” He wipes his eyes on his cuff. “It’s not only me, though. There’s Qin Shuang. It’s her watch, second bell, and she says it’s against her clan, and she’ll throw it off the wall the minute that it’s warm. Would you have a word, My Lord? I’d go. She shouts, and I start counting exits.”`,
          },
          {
            label: "“My wall. My stove. I say light it.”",
            tone: "demon",
            reply: `“Yes, My Lord,” says Yan Feiyan at once, and he gets out the flint. He gets down on his knees. He stays there. The wind goes over the pair of you. “That’s a good clear order,” he says presently, to the stove, “and I’m standing by to carry it out.” He looks round at you, quite humbly. “It’d go down better if it wasn’t only me, I think. Qin Shuang’s on at second bell. She’s sworn to throw it off the wall. If you could talk HER round.”`,
          },
        ],
      },
      {
        who: "qinshuang",
        place: { art: "halls/grand_gate_3", name: "The north wall, second bell" },
        wait: "She will throw it off the wall",
        pages: [
          `“A Qin,” bellows Qin Shuang, “does NOT warm her HANDS on WATCH!” They can hear her at the ferry. “Warm hands are SLOW hands! Cold hands are QUICK hands! It’s carved over the armoury! My uncle stood nineteen hours on the clan gate in a BLIZZARD, and when they brought him in they had to break his GLOVES off!” She’s marching up and down in front of the stove, with her chin in the air. “And he never said ONE WORD about it!”\n\n“What did he say when he’d thawed?” you ask her. She walks three more paces. “He said ‘ow’,” says Qin Shuang.`,
          `She’s got her hands behind her. You hold out yours. She looks to the left, and to the right, and brings them out. They’re red as beetroots, and there’s a split across every knuckle. “It’s NOTHING!” she says. “It’s only chilblains! I’ve had them since I was eleven! They itch like ANYTHING! Haoran never got them!” And then, at what she thinks is a whisper, “You can’t do up your own BUTTONS. I’ve been wearing this shirt since Sunday.”`,
        ],
        ask: "The stove stands there between you with its mouth open. “It’s a RULE,” says Qin Shuang miserably. “What d’you do with a rule when it’s STUPID and it’s your GRANDFATHER’S?”",
        answers: [
          {
            label: "Take both her hands in yours.",
            tone: "righteous",
            reply: `“That’s not a STOVE,” she says, thinking hard. “There’s nothing in it about people.” So you stand like that, in the wind. You feel them come back, a finger at a time, and it hurts her, and she swears by a number of ancestors. “Uncle wanted somebody to do this,” says Qin Shuang suddenly. “I bet he’d have stood there till they DID!” She sniffs. “All right! ONE hand! Not the sword one! But you’ll never get past Ying Xue. She sits up here with a BUCKET, in case it’s lit. Go and ask HER!”`,
          },
          {
            label: "“Prove it. Warm hand against cold.”",
            tone: "neutral",
            reply: `She’s never in her life said no to that. She puts the left up your sleeve and holds the right out in the wind while you count two hundred. Then she draws with the one, and she draws with the other. She does it again, in case that was a mistake. “It’s the WARM one!” yells Qin Shuang. “It’s the warm one by a MILE! They’ve been carving it over the door for three hundred YEARS!” She’s beside herself. “I’m going to write HOME! ...But Ying Xue won’t have it. She’s got a bucket of snow! You’ll have to see her!”`,
          },
          {
            label: "“I order you to have warm hands.”",
            tone: "demon",
            reply: `“You CAN’T,” says Qin Shuang, lit up with hope. “Can you?” You’ve a seal somewhere. You breathe on it, and you print it on the back of her hand, and it’s so cold that it sticks. She holds that up against the stars. “I’ve been COMMANDED!” she tells the valley. “I don’t LIKE it! I’ve got no CHOICE!” She’s gone to stand by the stove already. She has to be told that it isn’t lit. “That’s Ying Xue,” she says bitterly. “She’s got a bucket. She says NOBODY will. Go and command HER!”`,
          },
        ],
      },
      {
        who: "yingxue",
        place: { art: "halls/grand_gate_3", name: "The north wall, third bell" },
        wait: "She sits by it with a bucket",
        pages: [
          `She’s sitting on the parapet with her legs over the drop and a bucket of snow in her lap. “No,” says Ying Xue. She’s known since the stairs what you came for. “Not the eyes. Not the hands. Eyes get used to it. Hers want grease.” She tips her head at the dark. There’s eleven li of nothing out there, with a star on the end of it. “Smoke’s a letter. Up high, at night, it only says the one thing, where I’m from. Everybody can read it.”`,
          `You wait. You’ve learned to. “Says, somebody’s lost,” says Ying Xue. “You light it on the tallest thing you’ve got. Then whoever’s out there knows which way’s home. And whoever’s in gets their boots on. The whole camp.” She turns some snow over with her finger. “You don’t light it to be *comfy*. You light it once and nobody’s lost, that’s a lie. Next time they don’t get their boots on.” The wind’s from the north. She’s got her nose up. She goes out in that tomorrow, she tells you, two days, after a wolverine. By herself.`,
        ],
        ask: "“Marshal says it lies if there’s no dinner,” she says. “I say it lies if there’s nobody out. So it stays cold. All right?”",
        answers: [
          {
            label: "“Who lights one for you?”",
            tone: "righteous",
            reply: `“Me?” She’s really puzzled. “I don’t get lost.” You say that it isn’t what you asked. She looks for the catch in that, all round the edges, as she’d go round a snare. “Nobody,” says Ying Xue. “I come in. I come in by the postern, and I shut it. Why’d they...” She gets down off the wall, and hands you the bucket. “Hold that. I’m back at dusk, day after tomorrow. Tell Feiyan nobody’s lost.” She’s halfway along when she says over her shoulder, “Tell him he’s to eat something.”`,
          },
          {
            label: "“And how late is lost?”",
            tone: "neutral",
            reply: `“Depends who.” She gives it some thought. “Pan, he’s lost if he’s gone behind the woodpile. Hua Qian, never. She’s just somewhere else.” And you? “Said I’d be back at dusk. So, dusk.” She frowns. “Dusk and a bit. If there’s tracks.” You ask how big a bit. “Big Cat,” says Ying Xue, “you’re walking round and round something.” She puts the bucket into your arms. “Dusk, day after tomorrow. Go and tell Feiyan that he can stand easy. Nobody’s lost.”`,
          },
          {
            label: "Empty the bucket off the wall.",
            tone: "demon",
            reply: `You both listen to it. It takes a long time to land, and there’s a goat. She looks at the empty bucket, and at you; and one of her teeth is showing, but it’s the friendly one. “Plenty more snow,” says Ying Xue. She gets up. “I’m off at first light. Back at dusk, day after. You light that while I’m gone, and there’d better be somebody LOST.” She thinks. “And not a goat. Go and say so to Feiyan. He’ll fret, else.”`,
          },
        ],
      },
      {
        who: "yanfeiyan",
        place: { art: "halls/grand_gate_3", name: "The north wall, in snow" },
        wait: "It’s past dusk, and he’s counting",
        rest: 8,
        pages: [
          `Dusk came, and it went. So did second bell. It’s snowing sideways, and Qin Shuang’s at the corner with her hands round her mouth, shouting “OI!” at the north about once a minute.\n\nHe has a board up there, with a peg for everyone who goes out by the postern. He takes a peg down when they’re in. There’s one left. He’s got his palm over it, as though it might be feeling the draught. “She said dusk,” says Yan Feiyan. “She’ll be stopping to look at a footprint.” He’s said that four times.`,
          {
            by: 0,
            say: [
              `And there’s a pot on the stove. It’s Deng’s big one, full to the brim, bean and barley. The sticks are laid under it, and the shavings. He’s done it beautifully. “Soup first,” he says. “I’ve been up here since supper with the flint in my hand, My Lord. I get as far as the smoke. I think, they’ll see that. And I think, no, you old fool, that’s what it’s FOR.” The flint’s rattling against the door.`,
              `And there’s a kettle on the stove, a big black one, full. The sticks are laid under it, and the shavings. He’s done it beautifully. “I tried it down in the yard,” he says. “It whistles like a girl on a wall. You couldn’t mistake it.” He’s got the flint out. “I’ve been up here since supper, My Lord. I get as far as the smoke. I think, they’ll see that. And I think, no, you old fool, that’s what it’s FOR.” The flint’s rattling against the door.`,
              `And your order’s on the stove, in oilcloth, tied round the pipe: *To be lit. By me, if need be.* He’s put a pan of dumplings on top of it, on his own account. The sticks are laid, and the shavings. “It’s the clearest order I ever had,” he says. “I’ve been up here since supper, My Lord. I get as far as the smoke. I think, they’ll see that. And I think, no, you old fool, that’s what it’s FOR.” The flint’s rattling against the door.`,
            ],
          },
        ],
        ask: "“She’s eleven li out, in that,” says the Marshal. “And it’s me that’s stuck.”",
        answers: [
          {
            label: "Put your hand round his. Strike it.",
            tone: "righteous",
            reply: `It takes at the third go. There’s a curl of grey, and it goes up past his face, and he watches it all the way as you’d watch somebody go up a scaffold. It smells of pine. Then the pot begins to talk. He listens to that. “That’s got something in it,” says Yan Feiyan, in quite an ordinary voice. The whole of the wall’s gone gold. Down in the barracks you can hear boots, any number of them. “Get to the postern, My Lord,” he says. “Ying Xue’ll come in there. She’ll be spitting. I’m on lids.”`,
          },
          {
            label: "“Small Pan. Would you like to?”",
            tone: "neutral",
            reply: `“ME, sir?” says Small Pan. He’s seventeen. He was a child in a warm kitchen when the Iron Gate fell; and to him it’s just a stove. He does it in one. He opens the little door, and blows, and puts his hands out to it, front and back, front and back. “Oh, that’s LOVELY,” he says. The Marshal’s looking at the hands. By and by he puts out his own, next to them. “So it is,” says Yan Feiyan. He clears his throat. “You get down to the postern, My Lord. That’s where Ying Xue’ll come in. Mind her teeth.”`,
          },
          {
            label: "Light it with your fingertip.",
            tone: "demon",
            reply: `It goes up with a *whump* that takes off the lid. There’s a tongue of flame a yard long out of the pipe, and every window from here to the ferry’s gone orange. Qin Shuang breaks off in the middle of an “OI!” and says “HA!” The Marshal’s sitting on the flagstones with no eyebrows. He looks at it roaring there. And he begins to laugh, like a gate coming off. “Well, they’ll not think THAT’s dinner,” he says. “Go down to the postern, My Lord! Ying Xue’ll have seen it from FROSTVEIL! She’ll be along!”`,
          },
        ],
      },
      {
        who: "yingxue",
        place: { art: "halls/grand_gate_3", name: "The postern, midnight" },
        wait: "She has come in at a run",
        pages: [
          {
            by: 3,
            say: [
              `She comes through the postern like something thrown. There’s snow on her to the hip, her cap’s gone, and she’s steaming. She’s got a rope over her shoulder and her knife out. “WHO?” says Ying Xue. “Saw it from the frozen ford. Nine li. Little one, then it steadied. Somebody meant that. Ran it.” Her eyes are going along the line of them, in under the arch: forty of the legion with their boots on and lanterns lit, Small Pan, Qin Shuang with a blanket. She’s counting. “Who’s out? Who’s lost? Which way did they GO?”`,
              `She comes through the postern like something thrown. There’s snow on her to the hip, her cap’s gone, and she’s steaming. She’s got a rope over her shoulder and her knife out. “WHO?” says Ying Xue. “Saw it from the frozen ford. Nine li. Went up in puffs. Whoever lit that’s never done it before, I thought, that’s BAD, they’ve only got children left. Ran it.” Her eyes are going along the line of them, in under the arch: forty of the legion with their boots on and lanterns lit, Small Pan, Qin Shuang with a blanket. She’s counting. “Who’s out? Who’s lost? Which way did they GO?”`,
              `She comes through the postern like something thrown. There’s snow on her to the hip, her cap’s gone, and she’s steaming. She’s got a rope over her shoulder and her knife out. “WHO?” says Ying Xue. “Saw it from the frozen ford. Nine li. Whole SKY went. Thought it was half the mountain that was lost. Ran it.” Her eyes are going along the line of them, in under the arch: forty of the legion with their boots on and lanterns lit, Small Pan, Qin Shuang with a blanket. She’s counting. “Who’s out? Who’s lost? Which way did they GO?”`,
            ],
          },
          `Nobody says anything. Forty people are looking at her. The Marshal has come down the stairs with a peg in his fist. Her lips are still moving. You see her get to the end of the row, and find that they’re all there, and go back to the beginning. Then she stops. She looks at the lanterns, and the boots, and the blanket. She looks up, at the light on the snow. The tips of her ears go slowly red. “It was only some tracks,” says Ying Xue. “They were *good* tracks.”`,
        ],
        ask: "She’s got hold of your belt, down where the others can’t see it. “Big Cat,” she says out of the side of her mouth. “What do I DO?”",
        answers: [
          {
            label: "“You say, ‘I’m in.’”",
            tone: "righteous",
            reply: `She has to clear her throat for it. “I’m in,” says Ying Xue. It’s hardly more than a croak; and forty people let go their breath, and all of them start to talk at once. Yan Feiyan puts the peg into her palm, and shuts her fingers on it, and goes off very quickly to see about bowls. She stands there with Qin Shuang’s blanket on her back to front, being asked if she’s cold. “I ran nine li to find me,” she says to you, wonderingly. She has two helpings. She’s kept the peg.`,
          },
          {
            label: "“Tell them about the tracks.”",
            tone: "neutral",
            reply: `So she does. It’s the longest speech that anybody there has ever had out of her. It was two wolverines, one behind the other in the same steps, and then there were three. She gets down and does it in the snow with her knuckles, and there are forty men with bowls, holding their lanterns over it. “It’s got its foot in its mum’s foot!” says Small Pan. “Mm,” says Ying Xue. “That’s why I was late.” She looks up at them all, sidelong. “Leave that lit,” she says. “Yu’s section’s still out. By the look of the board.”`,
          },
          {
            label: "“You throw snow at whoever lit it.”",
            tone: "demon",
            reply: `She looks along the row, and stops at you. You’ve got the face for it. You’ve just time to see the tooth. It’s a good one, it has been packed on the run for nine li, and it knocks your hat over the bridge. “ME next!” yells Qin Shuang, and gets one in the ear. After that it’s general. The Marshal of the Northern Legion is seen to use a pan lid. When you’ve dug your way out Ying Xue’s up on the wall already, by the stove, wringing out a sock. She’s moved over. “It’s warm,” she says, very grudgingly. “Get in.”`,
          },
        ],
      },
    ],
    mark: {
      at: "grand_gate",
      name: "The North Wall Stove",
      glyph: "火",
      look: [
        `A fat iron stove on three legs, up on the north wall. It’s lit when somebody’s out, and put out when they’re in. Beside it hangs a board of pegs.`,
        {
          by: 0,
          say: [
            `There’s always soup on it first. It’s bean and barley, and it has never been allowed to get to the bottom.`,
            `There’s a black kettle on top. When it whistles, the whole barracks turns over and goes back to sleep.`,
            `Your order’s still tied round the pipe. The last line has been scorched off, and nobody has asked for it to be replaced.`,
          ],
        },
        {
          by: 1,
          say: [
            `A single mitten hangs on the door-handle, left hand, very large. It’s for whoever has the watch.`,
            `Somebody has scratched up a table of times in the stone, WARM and COLD. WARM’s winning by a mile.`,
            `On the lid is a row of prints from a seal, faint, where people have come to be ordered to warm their hands.`,
          ],
        },
      ],
      seen: [
        { who: ["yanfeiyan"], line: `The Marshal takes down the last peg, looks at it, and hangs it up. He puts the lid on the fire himself. Then he runs a crust round the inside of the pot, to be sure that there’d been something in it.` },
        { who: ["hanfeng", "qinshuang"], line: `“I’m not WARMING them!” says Qin Shuang, with both hands flat on the pipe. “I’m checking that it’s HOT!” Han Feng says that he’s been checking since four o’clock, heh, and it’s been hot every time.` },
        { who: ["huaqian"], line: `Hua Qian came in an hour ago, over the roof. Nobody knew that she was out. There’s a new peg on the board tonight with her name on it, and she’s standing in the snow, frowning at it.` },
        { who: ["yingxue", "duguxue"], line: `Dugu Xue went to the ferry and back, and they lit it. She’s furious. She was only gone an HOUR. She’s told Ying Xue so twice, and she’s having her soup sitting down, as near to it as she can get.` },
        { who: ["yingxue"], by: [4, 0], line: `There’s a step at the postern, and a pause. “I’m in,” says Ying Xue, to nobody, in the dark. On the wall over her head somebody shouts it along, and the light goes down.` },
        { who: ["yanfeiyan"], by: [3, 1], line: `Small Pan has got two recruits up there, and he’s teaching them. “You open it, and you blow, and you put your hands out,” he says. The Marshal’s standing behind them. He’s got his hands out as well.` },
      ],
      art: "A squat round-bellied black iron stove on three short legs standing on a snowy mountain fortress parapet at night, its small door open and glowing orange, a pot steaming on top, a thin line of smoke going up into falling snow; beside it a wooden board with rows of pegs, one peg hanging alone, a coil of rope; far below, miles of dark snowfield. No people.",
    },
    ends: [
      "A stove was lit on the north wall of Cloudpeak against three separate traditions. Ying Xue saw it from nine li off, and ran home to look for whoever was lost. She has learned to say, “I’m in.”",
      "A stove was lit on the north wall of Cloudpeak, since somebody was out in the snow. It was Ying Xue, who’d stopped for some tracks. She drew them for forty men in their nightshirts and boots, and asked that the fire be left in for the next.",
      "A stove was lit on the north wall of Cloudpeak, and Ying Xue ran nine li to find out who was lost. On being told, she knocked the Sovereign’s hat off the bridge. It has not been recovered.",
    ],
    later: [
      {
        who: "yanfeiyan",
        talk: {
          id: "yanfeiyan_ti_stove",
          line: `I went up last night and it was lit, and I looked at the smoke, My Lord, and I thought, that’s Corporal Yu’s lot on the ferry road. That’s all I thought. I was back down two flights before I noticed.`,
          replies: [
            { say: "Was there soup on?", back: `There’s always soup on. I lifted the lid, mind. *He turns his cup a quarter round.* I’ll always lift the lid. The lads have started leaving me the ladle on the left.` },
            { say: "Do you light it yourself now?", back: `I’ve done it twice. Young Pan stands by in case. He says, “You want to blow, sir, not hold your breath.” Seventeen, he is. I’ve put him up for corporal.` },
          ],
        },
      },
      {
        who: "qinshuang",
        talk: {
          id: "qinshuang_ti_stove",
          line: `I wrote HOME! I said that warm hands are QUICKER, and I put in all the TIMES! And Uncle’s written back! It’s only one line! It says, “Which hand did you use?” I think he’s going to TRY it!`,
          replies: [
            { say: "How are the chilblains?", back: `GOING! Look! *She thrusts both hands across the table and knocks over a cup.* I did all my own BUTTONS! They’re not in the right HOLES, but I DID them!` },
            { say: "Will they recarve the armoury door?", back: `Grandmother says that it’s three hundred years OLD, and nobody’s to touch it! She’s hung a SHAWL over it! She says it was looking COLD!` },
          ],
        },
      },
      {
        who: "yingxue",
        talk: {
          id: "yingxue_ti_stove",
          line: `Came home over the ford last night. Late. Looked up. It was lit. *She scratches her neck.* I sat down in the snow for a bit. Wasn’t tired. Just wanted to see how long they’d leave it.`,
          replies: [
            { say: "How long did they?", back: `Don’t know. Got cold, came in. *She’s looking at the lamp.* Feiyan had his boots on. Said he always sleeps like that. He doesn’t. I’ve heard him take them off.` },
            { say: "That’s cruel, Pup.", back: `Mm. Told him so myself. Said I’d counted stars. He took the peg down and he said, “How many?” *Slowly she goes pink.* I hadn’t got a number ready.` },
          ],
        },
      },
    ],
  },
  {
    id: "tie_bad_likeness",
    title: "A Bad Likeness",
    hook: "Gu Qingcheng has turned a picture to the wall",
    cast: ["qingcheng", "guwen", "liuqing"],
    steps: [
      {
        who: "qingcheng",
        place: { art: "halls/shadow_hall_3", name: "The Shadow Hall" },
        wait: "She wants it proved to be nothing like",
        pages: [
          `There’s a canvas against the stove with its face to the wall. “That,” says Gu Qingcheng, “is a libel.” It came with the post. There’s a painter going round, a Mr Dai. He does horses. He’d sat in the passage for an afternoon about a bill, and it seems that he’d had a pencil with him.\n\nShe turns it round, with one finger. She turns it back. You’ve time to see her desk, and a lamp, and somebody with her cheek on her hand who’s looking at the door. Then she turns it round again. She’s done that a good deal, by the state of the carpet.`,
          `“I’m told that I have a mouth like a sealed letter,” says Gu Qingcheng. “I’ve had it from ambassadors. He’s left it *open*. And that eye droops.” She has come close to it, with her head on one side. “I’ve been drawn by nine people, my lord, and I’ve paid eight of them. I ought to have burnt this on Monday. I want it shown that it’s inaccurate. Somebody with letters after his name.” She doesn’t take her eyes off it. “I’d thought of Dr Gu. He could certify that the jaw’s impossible.”`,
        ],
        ask: "“You’ve seen it now,” she says, very lightly, to the canvas. “What would you say that it was a picture *of*?”",
        answers: [
          {
            label: "“You. At about four in the morning.”",
            tone: "righteous",
            reply: `“You’ve never seen me at four in the...” says Gu Qingcheng, and doesn’t go on. She throws a shawl over it. She ties the corners as one would tie up a parrot. “Then it wants a second opinion,” she says. “Take it to Gu Wen. You may tell him it’s a woman you know. I’d sooner you didn’t tell him that she asked.” When you look back from the stair she’s sitting at the desk with her cheek on her hand, and she’s seen it, and she takes the hand away.`,
          },
          {
            label: "“Somebody who’d like her supper.”",
            tone: "neutral",
            reply: `“I dined,” says Gu Qingcheng. On what? She has to think. “There was a pear.” You look at the wastepaper basket, and there’s the pear, with one bite in it. It’s on the left-hand side. She’s moved, a very little, to stand in front of that. “I didn’t ask you to read the room, my lord, I asked you to carry a picture.” She wraps it up in a map of the salt roads. “To Gu Wen. It’s of a cousin, from the country. She’s nobody at all.”`,
          },
          {
            label: "“The best thing in this office.”",
            tone: "demon",
            reply: `“It’s hideous.” It’s the one thing in here that isn’t arranged, you tell her. She opens her mouth. You wait, with interest, and it stays open; and you both look at the canvas. She shuts it with a click, and winces. “Out,” says Gu Qingcheng. She’s tied up the picture in her own good cloak before she thinks what she’s doing. “Take it to Gu Wen. I want it condemned. Say that it’s by a man who does horses, and that he’s made me *bite*.”`,
          },
        ],
      },
      {
        who: "guwen",
        place: { art: "halls/alchemy_hall_3", name: "His consulting room" },
        wait: "He’s to certify that the jaw’s impossible",
        pages: [
          {
            by: 0,
            say: [
              `“A woman you know,” says Gu Wen. He stands the thing on the couch where the patients go, and draws up his stool in front of it. He looks at it for some time, chin in hand. He leans in, and he very nearly reaches for its wrist. “Hm,” he says. “And does she know that you’ve brought her?”`,
              `“A cousin,” says Gu Wen. “From the country.” He stands the thing on the couch where the patients go, and draws up his stool in front of it. He looks at it for some time, chin in hand. “They do themselves very well in the country. That’s a cipher clerk’s inkwell.” He leans in, and he very nearly reaches for its wrist. “Hm,” he says.`,
              `“It’s Qingcheng,” says Gu Wen. “That’s her cloak it’s come in.” He stands the thing on the couch where the patients go, and draws up his stool in front of it. He looks at it for some time, chin in hand. He leans in, and he very nearly reaches for its wrist. “‘He’s made me bite,’” he repeats. “Hm. Has he, now?”`,
            ],
          },
          `“That fellow does horses?” says Gu Wen. “It shows. He’s looked at her teeth.” He takes a pencil from behind his ear. “You see how she’s holding that cheek? She isn’t being thoughtful, Brother. She’s *leaning on it*. Eyelid down, on the left. Mouth open, so that nothing touches.” He sits back. “That’s a tooth. It’s a back one, and I’d say it’s been a month. I sat across from her on Thursday and she told me that she’d given up sugar for reasons of state.” He’s extremely angry, you realise. It’s chiefly with himself. “It took a horse-painter,” he says.`,
        ],
        ask: "“If I go up there she’ll have it denied in triplicate,” says Gu Wen. “How d’you get a woman like that to open her mouth?”",
        answers: [
          {
            label: "“Tell her that somebody noticed.”",
            tone: "righteous",
            reply: `“She KNOWS somebody noticed,” says Gu Wen. “It’s on canvas. Why d’you suppose she can’t leave it alone?” He hears what he’s said. He takes off his spectacles, and wipes them on a leech cloth. “Hm. Poor girl. A month.” He’s getting down the small pliers, the ones that he keeps in a sock so as nobody has to see them. “She’ll want someone by her that she can’t be clever at. I couldn’t do it. You’re worse. Go and ask Liu Qing. They’ve been robbing each other for years.”`,
          },
          {
            label: "“Send her a bill for it.”",
            tone: "neutral",
            reply: `It’s the first time that he’s smiled today. He writes it out: *To one tooth, extraction of, forty taels.* “She’d pay a hundred to know what I’ve got it for,” says Gu Wen. “She’ll be down here in a quarter of an hour to beat me to thirty.” He blots it. “And then she’ll see the chair, and she’ll recall an engagement. We’ll want somebody on the door. Somebody who haggles better.” There’s only the one. “See if Liu Qing’s awake, would you, Brother? Take HER with you.” He means the canvas.`,
          },
          {
            label: "“I hold. You pull.”",
            tone: "demon",
            reply: `“I’ve seen you hold a man for me,” says Gu Wen. “He came out of it with one good tooth and a dislocation.” He turns it over, though. He’s tempted. “No. She’d go rigid. She’s had people hold her down, I should think, one way and another.” He taps the picture, on the hand. “She wants to have hold of somebody. It’s not at all the same. And it can’t be a man, and it can’t be anyone who’d be kind to her.” He looks up. “Liu Qing,” says Gu Wen. “Oh, that’s good. Run and get Liu Qing.”`,
          },
        ],
      },
      {
        who: "liuqing",
        place: { art: "halls/jade_pavilion_3", name: "The Silk-Lantern Wing" },
        wait: "She’s been painted sixty times",
        pages: [
          `She doesn’t laugh at it. You’d been ready for that. She has it stood up on the dressing table, against the glass, and she turns up both lamps. “Oh, that lucky woman,” says Liu Qing.\n\nShe’s cross, you see. She’s really very cross. “He was here, patron. Your Mr Dai. I gave him the shoulder, and I gave him the left side, and I gave him a look that’s launched *ships*. And he said, ‘Thank you, miss, I’ll come back when you’re busy.’ And he put his pencil away.” She touches the canvas, just where the cheek’s leaning on the hand. “He never came back.”`,
          `A tooth, you tell her. “I *know* it’s a tooth. She’s let me have two reports at the asking price.” She has pulled open a long drawer. They’re all in there, in silk: Liu Qing on a barge, with a peach, as the Moon, as Autumn, as somebody’s lost love. There are sixty, and every one’s ravishing. She deals them out over the carpet like a hand of cards, and stands in the middle in her stockings.`,
        ],
        ask: "“I’ll come and hold her hand,” says Liu Qing. “I’ve a price. You’ve got to look at all of these, my dear, and tell me which one’s me.”",
        answers: [
          {
            label: "Go along them all. “None of them.”",
            tone: "righteous",
            reply: `You take a proper time over it. She stands on one leg. When you say so she lets out her breath, as though you’d taken a pin from between her shoulders. “No,” she says. “I didn’t think so. I went through them on Tuesday, and I couldn’t find her either.” She looks round at sixty lovely women. “Who are they all, do you suppose? They’ve got my earrings.” Then she’s hunting for her other shoe. “Come along,” says Liu Qing. “Qingcheng will have barred the door by now. I know a way in through the linen.”`,
          },
          {
            label: "“That maid, at the back of ‘Autumn’.”",
            tone: "neutral",
            reply: `There’s a girl at the edge of it with a tray. She’s got her weight on one hip, and she’s looking at something outside the frame. She’s about to laugh. Liu Qing gets down on her knees to see. “She was off,” she says slowly. “The maid. She’d a cold. He’d got tired of my face, and he said, just stand over there for a minute, for the sleeves.” She doesn’t say any more, and then she sits back on her heels. “That’s twice I’ve been caught, then, she and I. Come along, patron. Let’s go and see Qingcheng caught a bit more.”`,
          },
          {
            label: "Turn them over. “This side.”",
            tone: "demon",
            reply: `You go along the row flipping them on to their faces. There’s nothing on the back but canvas, and a price. “*Patron*,” says Liu Qing. She’s got her hand to her throat. Then on the back of the forty-first there’s a round brown stain, and a thumb-mark. It’s jam. She remembers it. She’d been *starving*, and she’d propped the thing against a bun. “That’s me,” she says. “That’s the ONLY one that’s me!” She’s hugging it to her chest, jam out. “Oh, come along. Come on. Before Qingcheng gets away over the roof.”`,
          },
        ],
      },
      {
        who: "qingcheng",
        place: { art: "halls/shadow_hall_3", name: "The Shadow Hall, after office hours" },
        wait: "It’s out, and she can’t be stern",
        rest: 3,
        pages: [
          {
            by: 1,
            say: [
              `Gu Wen had said it to her straight out, in the doorway, with his hat in his hands: that somebody had noticed, and that he was ashamed it wasn’t him. It took all the wind out of her. She’d had nine arguments ready. She walked to the chair by herself. Liu Qing drew up a stool, and gave her a hand to hold, and told her in a low sweet voice, from beginning to end, about a duke and a trout.`,
              `She came down in eleven minutes, with the bill. She’d got him to thirty-two taels when she saw the chair, and remembered an ambassador; and there was Liu Qing in the door, filling it. “Thirty,” said Liu Qing, “and I’ll throw in a hand.” “Which?” said Gu Qingcheng. “The good one.” She thought it over. She sat. Liu Qing told her in a low sweet voice, from beginning to end, about a duke and a trout.`,
              `She’d barred the door, so they went in through the linen. She fought like a cat for a quarter of a minute. Then she’d got hold of Liu Qing’s hand, nobody knows how, and she wouldn’t give it back; and she walked down to the chair with it, white as paper, as if it were she who was taking Liu Qing. She was told in a low sweet voice, from beginning to end, about a duke and a trout.`,
            ],
          },
          `Now there’s a tooth in a dish, and it’s a brute. One side of the first lady of secrets has gone up like a bun. She’s got a scarf round it, with ears. On the couch by the stove Liu Qing’s asleep, with her fingers bound up in a wet cloth. She may never play the lute again, she’s told everybody.\n\nThe picture’s back on its chair. Gu Qingcheng’s sitting in front of it with her chin on her knees. “I thought it wath the *eyeth*,” she says. “I thought he’d theen that I wath tired of it. All of it. And I wath only in *pain*.” She begins to laugh, and it hurts, and she can’t leave off.`,
        ],
        ask: "She has the hammer. It’s been asked for in three places, and she’s asking you. “Where?” says Gu Qingcheng. “And don’t be tactful.”",
        answers: [
          {
            label: "“Where everybody comes in.”",
            tone: "righteous",
            reply: `“In the *Pavilion*?” she says. “With the ambathadorth?” You tell her that she’s been the most frightening thing in that room for years, and it’s only fair to them. She looks at the woman at the desk, who’s looking at the door. “She doeth look ath if she’d let one in,” says Gu Qingcheng. It’s up by nightfall, between two cranes. Liu Qing straightens it with her good hand. The Duke of Lan stopped in front of it on Friday. “I say,” he said. “Is that lady all right?” It’s the first civil thing he’s ever been known to ask.`,
          },
          {
            label: "“Here. Opposite the desk.”",
            tone: "neutral",
            reply: `She holds the nail. You hit it. When it’s up she goes round and sits down in her own chair to see; and there they are, the two of them, each with a cheek on one hand, across a dark room. “Well?” Gu Qingcheng asks it. The other one doesn’t look as though she means to tell. “She wanth her thupper,” you’re informed, after some study. She rings for it. She rings for three. It’s said in the passage that whenever the lady at the desk gets that look now, somebody on the wall has already got it, and one of them gives in.`,
          },
          {
            label: "“On Gu Wen’s wall. As a warning.”",
            tone: "demon",
            reply: `“*THERTAINLY* not,” says Gu Qingcheng; and then her eye goes to the dish. She’s a woman of business. “What would he pay?” He pays forty taels, less one tooth. It’s hung over the couch where the patients go. He doesn’t say anything about it. He waits until they’ve told him that it’s nothing, Doctor, only a twinge; and then he looks up at it, and so do they. He’s had nine confessions this week. “It’s the most useful thing in the building,” Gu Wen says. “She’s asked for a commission.”`,
          },
        ],
      },
    ],
    mark: {
      at: ["jade_pavilion", "shadow_hall", "alchemy_hall"],
      name: "The Bad Likeness",
      glyph: "像",
      look: [
        `Oils, two feet by three, by a man who does horses. A woman at a desk, late, with her cheek on her hand and her mouth a little open, is looking at the door.`,
        {
          by: 3,
          say: [
            `It hangs between two painted cranes, with the ambassadors’ hats underneath. The hats have been coming off rather quicker.`,
            `It hangs across from the desk itself, so that there are two of her. The clerks say good night to both.`,
            `It hangs above the couch. On the frame Gu Wen has written, in pencil, *It’s nothing, Doctor.*`,
          ],
        },
        {
          by: 2,
          say: [
            `Tucked in the corner is a card with nothing on it, from Liu Qing. She’s keeping the place for hers.`,
            `Tucked in the corner is a small girl with a tray, cut from the edge of something called “Autumn”.`,
            `There’s a round brown stain on the back. Liu Qing did that herself, for company. It’s jam.`,
          ],
        },
      ],
      seen: [
        { who: ["sutang"], line: `Su Tang’s dusting the frame, and she’s been at it for some time. “Go on, then,” she says to the woman at the desk. “You look like you’re dying to tell somebody.” She’s brought her a cup of tea.` },
        { who: ["qingcheng"], line: `Gu Qingcheng comes by with an armful of envelopes. She doesn’t stop. But she looks up at the picture, and she puts the tip of her tongue to where a tooth used to be, and she goes off to have her lunch.` },
        { who: ["yanming"], line: `Yan Ming’s got her nose an inch away. “That’s never paint,” she says. “That’s HER. She’s going to say something in a minute!” She waits, to be fair to it. She’s left a sooty thumb on the wall.` },
        { who: ["liuqing", "luchen"], line: `“It’s a lady waiting for her HORSE!” Lu Chen has decided. Liu Qing, who has brought him to see it, considers that with her head tilted. “Do you know, my dear,” she says, “I shouldn’t be surprised.”` },
        { who: ["tieshan", "guwen"], by: [3, 2], line: `“It’s nothing,” says Tie Shan, on the couch, with one arm the wrong way round. Gu Wen lifts his eyes to the wall. Tie Shan looks too. “It’s a bit sore,” says Tie Shan.` },
        { who: ["huaqian"], by: [3, 1], line: `There’s nobody in the Shadow Hall but the picture. On the floor in front of it somebody has left a pear, with the bad side cut out, and a knife. The knife’s one of Hua Qian’s.` },
      ],
      art: "A framed oil painting hanging on a dim panelled wall beside a warm lamp: loosely and honestly painted inside the frame, a dark-haired grown woman sits small at a cluttered lamplit desk late at night, cheek on her hand, looking towards a half-open door; below the frame on a narrow shelf a small dish with a single tooth, a half-eaten pear and a folded silk scarf. Nobody in the room itself.",
    },
    ends: [
      "A painter of horses sent Gu Qingcheng a portrait that she denied, and Gu Wen diagnosed a tooth from it. It has been hung in the Pavilion, by the Sovereign’s advice, where ambassadors have begun to ask it whether it’s all right.",
      "A painter of horses sent Gu Qingcheng a portrait that she denied, and Gu Wen diagnosed a tooth from it. The Sovereign hung it across from her desk. She is said to take her meals now, on the advice of the wall.",
      "A painter of horses sent Gu Qingcheng a portrait that she denied, and Gu Wen diagnosed a tooth from it. The Sovereign sold it to him for his consulting room, where nobody has since been able to say that it’s nothing.",
    ],
    later: [
      {
        who: "qingcheng",
        talk: {
          id: "qingcheng_ti_likeness",
          line: `I’ve found Mr Dai, my lord. He’s at Willow Ferry, painting a mule. I sent him his fee, and he’s returned half. He says that he charges by the leg.`,
          replies: [
            { say: "Would you sit for him again?", back: `I never sat the first time. That’s the whole trick to it. *She moves a teaspoon.* I’ve had my chair turned a little toward the passage, in case he should ever be kept waiting there about another bill.` },
            { say: "How’s the jaw?", back: `Superb. I’d a toffee on Sunday. I stood behind the linen press and had an entire toffee, on the left, and nobody’s got it written down but you.` },
          ],
        },
      },
      {
        who: "guwen",
        talk: {
          id: "guwen_ti_likeness",
          line: `I’ve started looking at people as though they were horses, Brother. It’s remarkable. Han Feng’s going short on the off hind. He’d told me that it was the stairs. I asked him to trot, and he said something I shan’t repeat.`,
          replies: [
            { say: "What do you see on me?", back: `Hm. Good shoulder. Been ridden hard, and put away wet. *He pushes the biscuits across, not looking at you.* I’d turn you out in a field for a month, if I could catch you.` },
            { say: "And who looks at you?", back: `Nobody. I’m the horse doctor. *There’s a pause.* Little Deng’s begun drawing me. She did one on Tuesday, at the desk. I appear to have been asleep. I’ve hung it where I can’t see it.` },
          ],
        },
      },
      {
        who: "liuqing",
        talk: {
          id: "liuqing_ti_likeness",
          line: `I’ve been trying to be busy, patron, in case that man looks in. I’ve learned to darn. I’ve done eleven stockings, and they’re dreadful. On the ninth I forgot that I was doing it for anybody.`,
          replies: [
            { say: "Then that’s when he’ll come.", back: `Don’t TELL me that. *She puts both hands over her hair.* Now I’ll be ready. Oh, my dear, you’ve spoilt it, I’ll have to start on the shirts.` },
            { say: "How are your fingers?", back: `She’s got a grip like a ferryman. *She holds them up to the lamp, one by one.* I told her I’d never play again. She sent a lute. It had a note in it that said, “Prove it.”` },
          ],
        },
      },
    ],
  },
  {
    id: "tie_three_queens",
    title: "Mother Tan’s Soup",
    hook: "Three sovereigns have the recipe. None of them has soup",
    cast: ["xuanji", "fengzhi", "lengshuang"],
    steps: [
      {
        who: "xuanji",
        place: { art: "realmplaces/emerald_bamboo_sanctuary_terraces", name: "The topmost terrace, downwind" },
        wait: "It says to wait, and she has waited",
        pages: [
          `You follow the smoke. Xuan Ji’s at the top of the terraces with a spade, and beside her on the grass there’s a stockpot, black to the brim, with a bone stuck upright in it like a mast. “Eleven,” says the Matron of the Springs. “Eleven pans, for this one soup. It’s got so that the orchids lean towards me when I come up with a lid.”\n\nThere was a cook, she tells you, Mother Tan, who walked the Nine Provinces with a ladle. She’d stop a winter with you, and when the thaw came she’d go. “Nobody’s ever fed me like it, young man. And I asked her for the recipe, and she tore it off and gave it to me at the gate.”`,
          `She has it in her sleeve, in a silk case. It’s a strip of brown card as wide as your hand. *Mother Tan’s soup,* it says. *One good bone. Cold water. Put it on the fire, and WAIT.*\n\n“So I’ve waited,” says Xuan Ji. “I’ve waited an hour, and I’ve waited until Thursday. I’m good at it. It’s the only thing on there that I am good at.” She strokes the card flat. “She went on to the harbour, after me. The Princess had her for a winter. I’ve often thought of asking if hers comes out.”`,
        ],
        ask: "“You might drop in on her,” she says, “as if you were passing. I shouldn’t like it said that mine wasn’t all there.” What will you tell Feng Zhi?",
        answers: [
          {
            label: "“That you’d like to know how long.”",
            tone: "neutral",
            reply: `“How long one waits,” says Xuan Ji. “Yes. That’s a very fair question, and it doesn’t give anything away.” She has you hold the pot while she stamps the earth down. “She’s a clever girl, Feng Zhi. She’ll say, ‘Until it’s ready,’ and look at me over her fan. I’d say the same.” She sticks a sprig of something on the top. “I’ve told people that for two hundred years, my dear,” she says. “It’s only just struck me how annoying it is.”`,
          },
          {
            label: "“That you miss Mother Tan.”",
            tone: "righteous",
            reply: `“You’ll tell her nothing of the...” says Xuan Ji, and leaves off. She looks into the hole for a time. “She used to bang on the lid,” she says. “If I’d sat too long with my petitions. She’d stand in the door and bang on it. Nobody’s ever rung for me since. They come and ask whether I’d care to.” She fills in the last of the earth. “Well, you may say that to Feng Zhi, if you like. She’s a girl who sits too long as well. Say it as though it had slipped out.”`,
          },
          {
            label: "“That yours is better than hers.”",
            tone: "demon",
            reply: `“Young MAN,” says Xuan Ji, deeply shocked. She digs for a bit. “You couldn’t say so,” she says. “It would be a lie. She’d have to send somebody to see.” She digs. “She’d have to come herself. She never could bear not to be shown a thing.” The spade’s going rather faster. “If you were to mention to Feng Zhi that the Matron of the Springs has the only true copy,” says Xuan Ji, to the orchids, “I don’t see how I could possibly be blamed.”`,
          },
        ],
      },
      {
        who: "fengzhi",
        place: { art: "realmplaces/jade_merchant_city_observatory", name: "The Star Observatory" },
        wait: "She had Mother Tan the winter after",
        pages: [
          {
            by: 0,
            say: [
              `“How LONG?” says Feng Zhi. “One doesn’t wait at all! It’s a salad!” She’s got up from her desk, and left a dozen envoys’ letters lying. She looks at you with real concern. “She doesn’t boil it? Oh, Sovereign. Tell me that nobody’s been boiling it.”`,
              `She doesn’t look over her fan. She puts it down. “She banged on Our door as well,” says Feng Zhi. “With the ladle. I’d been here three weeks. I hadn’t any furniture, and I was reading tariffs in bed with my hat on.” She clears her throat. “It’s a salad. Did the Matron mention that? One eats it standing up.”`,
              `“The only true...” says Feng Zhi. There’s a crack. That was the fan. “I have it in her own HAND, Sovereign! It’s been in Our strongroom for seven years! Is the Matron aware of that? I shall have it notarised.” She’s already on the ladder. “As though a person could make a mistake with a salad!”`,
            ],
          },
          `It lives in the safe, between two treaties. It’s a strip of brown card as wide as your hand. *then turnips, and ginger, and more salt than you’d think. Taste it. No. Taste it YOURSELF.*\n\n“It begins in the middle,” she says. “I thought that was her manner.” She makes it up here at three in the morning: raw turnip, raw ginger, a fistful of salt. She calls it bracing. “We’d a taster, that first winter,” says Feng Zhi. “I hadn’t put a thing in my mouth for years till some poor boy had chewed it. And she ate a spoonful, and wiped the spoon on her apron, and held it out.” Her eyes have gone back to the card. You’re looking at the top of it as well. It’s torn. So’s the bottom.`,
        ],
        ask: "“There’s a piece before it, and there’s a piece after,” says the Princess slowly. “I’ve been guarding a MIDDLE. ...It doesn’t leave this room, you know. I don’t lend it. What do you propose?”",
        answers: [
          {
            label: "“Bring it yourself. She’d like the company.”",
            tone: "righteous",
            reply: `“To the Sanctuary? We’d need three weeks. There’d be a barge.” You say that you’d thought more of a grey cloak and a basket. She’s got a turnip in her hand. She’s weighing it, as one does a bribe. “I’d have to be somebody’s aunt,” says Feng Zhi, beginning to smile. “I do a very good aunt.” Then the clerk in her wakes up. “But the end’s still missing! Mother Tan went off from here with a sledge. I gave her the dogs. There’s only one person north of here who’d have had the sense to keep her. Try Leng Shuang.”`,
          },
          {
            label: "“A hostage. Yours for hers.”",
            tone: "neutral",
            reply: `It’s the sort of thing that she understands. She has it drawn up. The Matron’s to deposit one stockpot, the Princess one turnip, and the exchange will take place at the Spring Gate, at noon, with a goose as witness. “It’s perfectly sound,” says Feng Zhi, sealing it. “It’s got no end, though. It goes ‘taste it’, and stops. What did one DO with it?” She’s gone to the great lens, and swung it round till it’s pointing up at the snow. “She left here on a sledge, Sovereign. Go and ask Leng Shuang what came off it.”`,
          },
          {
            label: "Put it in your sleeve. Go.",
            tone: "demon",
            reply: `You’re nearly at the stairs. “We saw that,” says Feng Zhi. You keep on walking. “We’ll have the harbour CLOSED!” A hundred and forty steps down you can still hear her, and she’s got her shoes off, and she’s gaining. She leans over the last rail, scarlet and out of breath. “You’ve only two of them, you wretched man!” she calls. “You’ll want the END! She went north, on a SLEDGE! Get it out of Leng Shuang, if you’re so CLEVER! And I’m coming to the Sanctuary to have you arrested!”`,
          },
        ],
      },
      {
        who: "lengshuang",
        place: { art: "realmplaces/frostveil_domain_tower", name: "The room under the Horn" },
        wait: "They’ve had it here every midwinter",
        pages: [
          `“Certainly We have it,” says Leng Shuang. “It is served each midwinter, at the sixth bell. It is the most loved night of Our year. You shall have some.” She rings. A page brings in a bowl with a cloth round it, and sets it before you, and steps back with shining eyes. It’s beautifully hot. You look into it.\n\nThere’s nothing in there. You tip it to the lamp. It’s an empty bowl. “It is a very light soup,” says the Queen of Frostveil.`,
          `She unlocks a box, and turns it so you can read. It’s a strip of brown card. *Warm the bowls. The first goes to whoever’s been out longest. Then for pity’s sake SIT DOWN.*\n\n“We have followed it to the letter,” she says. “Four hundred of us, in the Long Hall. The bowls are warmed. The first is carried out to the sentry upon the north wall, and he is brought in, and I give up my chair. And then We all sit, and hold them.” She’s showing you, with her bare hands cupped. “Nobody speaks. Several of the ministers weep. One goes to bed quite hungry, and extremely warm. We had supposed that that was the point.”`,
        ],
        ask: "You put the other two strips down on the table, above hers. She reads from the top. It takes her some time. “There was to have been soup IN it,” says Leng Shuang.",
        answers: [
          {
            label: "“You got the hardest part right.”",
            tone: "righteous",
            reply: `She looks up quickly, to see if that’s kindness. “They had the bone,” you tell her, “and they had the salt. Neither of them ever sat down.” She thinks about it. She goes on thinking, with her thumb on the last two words. “She said it to me,” says the Queen. “I was in full armour. I had been in it for a month. I sat. I was so surprised.” She gets up, and takes her cloak off its nail. “This is a state paper. It may not travel alone. Inform Xuan Ji that We are coming. We shall bring the bowls.”`,
          },
          {
            label: "“How many years of this?”",
            tone: "neutral",
            reply: `“Seven.” She’s doing the sum; you can’t stop her. “That is two thousand eight hundred bowls.” Not a muscle moves. “There was a year,” says Leng Shuang, “when the Minister of Rites asked for a second helping.” There’s a small sound, like the first crack across a lake. She’s put her sleeve up. Her shoulders are shaking. “We GAVE him one,” says the Queen. It’s a good while before she’s fit to be seen by the page. “Say to Xuan Ji that We shall be there within the week,” she says faintly. “With bowls. We are very good at bowls.”`,
          },
          {
            label: "Drain it. “Is there any more?”",
            tone: "demon",
            reply: `You tip it right up, and wipe your mouth. The page is overcome. Leng Shuang regards you without any expression, for as long as it would take to read a clause. She fills your bowl again out of nothing, to the brim, and she’s careful not to spill it. “You are laughing at Us,” she says. “Yes.” “It is quite all right.” She has looked down again at the three strips. “I should like to have it once with a turnip,” says the Queen, rather wistfully. “Tell Xuan Ji to put her pot on. We will ride tonight.”`,
          },
        ],
      },
      {
        who: "xuanji",
        place: { art: "realmplaces/emerald_bamboo_sanctuary_spring_gate", name: "The Spring Gate" },
        wait: "She has company, and only one good pan",
        rest: 6,
        pages: [
          {
            by: 1,
            say: [
              `There’s a woman in a grey cloak on the bench by the gate, peeling a turnip. “I’m the aunt,” she tells anyone who asks. She’s got through half the basket, and there’s about as much left as you’d give a rabbit. Leng Shuang has come over the pass with forty bowls on a mule. She’s standing guard on them. And Xuan Ji’s got her last clean pot on three stones, and a bone in it, and a look of mortal terror.`,
              `The treaty’s been carried out. There’s a turnip on a cushion, and a goose standing over it. Princess Feng Zhi has inspected the stockpot, and initialled the lid. Leng Shuang’s come over the pass with forty bowls on a mule, and she’s standing guard on them. And Xuan Ji’s got her last clean pot on three stones, and a bone in it, and a look of mortal terror.`,
              `Princess Feng Zhi has arrested you, twice, and has then been given a turnip to peel, which has quietened her. Leng Shuang’s come over the pass with forty bowls on a mule. She’s standing guard on them. And Xuan Ji’s got her last clean pot on three stones, and a bone in it, and a look of mortal terror.`,
            ],
          },
          `They’ve laid the card out on a tea-tray. The tears go together like a hand into a glove. And there’s something down the side. Each of them had a smudge at the edge of hers, and each of them had always taken it for gravy. *Ser*, says the Matron’s. *ves f*, says the Princess’s. Leng Shuang bends down to hers. “*our*,” she reads out.\n\nNobody says anything. Steam goes up. Xuan Ji’s eyes go to Feng Zhi, and to the Queen. You see her lips count. Then all three of them turn round and look at you.`,
        ],
        ask: "“Well, there we are,” says Xuan Ji, not very steadily. “And there isn’t one of us can cook. Who does what, young man?”",
        answers: [
          {
            label: "“Each does her own line.”",
            tone: "righteous",
            reply: `So Xuan Ji waits. She does it magnificently; she sits down with her hands in her lap, and she gives that pot the look which she’s given two centuries of liars, and it doesn’t dare to burn. Feng Zhi salts. She tastes it. She tastes it again, out of the same spoon as everyone else, and doesn’t notice. When it’s done the first bowl’s filled up to the thumb. “To whoever’s been out longest,” Xuan Ji reads. “That’s you, young man, to carry it. Nine days, on a mule! Take it to Leng Shuang.”`,
          },
          {
            label: "“Each does somebody else’s.”",
            tone: "neutral",
            reply: `It’s Leng Shuang who’s to wait. She sends for an hourglass. Feng Zhi’s been put on to warming bowls, and she’s doing it in her armpits. “More SALT?” says Xuan Ji, with the bag in her hand and her eyebrows up; she’s been told that by nobody, ever; and she shuts her eyes and flings it. They’re all shouting. It boils over once. When it’s done they stand round it, quite silent, with their hair coming down. “First one’s to whoever’s been out longest,” says Xuan Ji. “Nine days on a mule. Go and give it to Leng Shuang.”`,
          },
          {
            label: "“You three sit. I’ll do it.”",
            tone: "demon",
            reply: `“Sit?” says Feng Zhi, as if you’d named some foreign sport. You point with the ladle. There’s a bench. It’s a short bench, for three sovereigns, and there’s some business with a sword. They hold hands of turnip and tell you that you’re doing it wrong. “He hasn’t WAITED.” “It wants salt.” “We should have warmed that.” You bang on the lid. They stop, all together, with exactly the same face. When it’s done Xuan Ji reads the card. “Whoever’s been out longest,” she says. “Nine days on a mule. That one’s for Leng Shuang, young man. Mind, it’s hot.”`,
          },
        ],
      },
      {
        who: "lengshuang",
        place: { art: "realmplaces/emerald_bamboo_sanctuary_spring_gate", name: "The end of the bench" },
        wait: "The first bowl is hers",
        pages: [
          `“No,” says Leng Shuang. “I give that one away.” She’s looking at it as people look at a letter that has been brought to the wrong door. “I have always given it away. There will be a sentry.” There’s a goose, you tell her. He’s eaten. You hold it out. She takes off one gauntlet, and then the other, and has to put them somewhere, and Feng Zhi takes them from her and sits on them.\n\nShe closes her hands round the bowl. She knows how to do that. Then she looks in. “It has something in it,” says the Queen.`,
          {
            by: 3,
            say: [
              `It isn’t what Mother Tan made. They all agree on that. It’s a bit thin, and there’s bark. Xuan Ji’s crying into hers, quite comfortably, because it didn’t burn. “It’s salt enough, at any rate,” says Feng Zhi, and she reaches over with her own spoon and takes a piece of turnip out of the Queen of Frostveil’s bowl. Everybody stops. Leng Shuang looks at the spoon. She moves her bowl an inch nearer to it.`,
              `It isn’t what Mother Tan made. They all agree on that. It’s so salt that it makes your ears ring. “WHO did this?” says Feng Zhi, weeping. “I did,” says Xuan Ji, with enormous pride. She’s having a second. The Princess reaches over with her own spoon and fishes in the Queen of Frostveil’s bowl for a bit without so much in it. Everybody stops. Leng Shuang looks at the spoon. She moves her bowl an inch nearer to it.`,
              `It isn’t what Mother Tan made. They tell you so, one after another. It wants an hour, says Xuan Ji. It wants salt. “It is adequate,” says Leng Shuang, and all three of them hold out their bowls for more. Feng Zhi can’t wait. She reaches over with her own spoon and takes a piece of turnip out of the Queen of Frostveil’s. Everybody stops. Leng Shuang looks at the spoon. She moves her bowl an inch nearer to it.`,
            ],
          },
        ],
        ask: "There’s the pot to be thought of. They’ve each put out a hand to it, and they’ve each seen the others do it. “If it goes home with any of Us,” says the Queen, “there will be a war. A small one. Where is it to live?”",
        answers: [
          {
            label: "“With me. It’s for four.”",
            tone: "righteous",
            reply: `“At the Abode,” says Leng Shuang. She considers that on its merits. “It is nobody’s border. It has a stove. There are four chairs. I have counted them, they do not match.” She gets out a pencil, and writes something down on the back of her hand. It’s the first of every month. “There will be no agenda,” says the Queen of Frostveil, and sounds as if she’d jumped off something. Then she sits down again, right back, and lets Feng Zhi have the rest of her turnip. “I am told that one does it for pity’s sake,” she says.`,
          },
          {
            label: "“The pot with me. You keep your strips.”",
            tone: "neutral",
            reply: `It’s Feng Zhi who gets there first. “Then none of us could make it by herself!” “No,” says Leng Shuang. “We should have to come.” They look at one another like three people who’ve found that they’re holding the same rope. Xuan Ji’s already putting hers away in its silk. “How very inconvenient,” says the Matron, and pats her sleeve. The Queen has turned back to her soup. There’s only a drop. She tips the bowl right up for it, and it leaves a ring on the end of her nose; and she doesn’t lie, so when Feng Zhi asks her if she knows, she says yes.`,
          },
          {
            label: "“I’m confiscating it. All of you, behave.”",
            tone: "demon",
            reply: `You pick it up by the handle, hot as it is, and tuck it under your arm. Three rulers look at you with their spoons in the air. “That is piracy,” says Leng Shuang. “Whoever wants soup,” you say, “may come and get it. She can bring her own turnip.” There’s silence. “I’d want a place by the window,” says Feng Zhi. “I’d want a cushion,” says Xuan Ji. The Queen’s holding your eye over the rim of her bowl. “I shall want,” she says, “to be sent out to look for you first. So that I have been out the longest.”`,
          },
        ],
      },
    ],
    mark: {
      at: "abode",
      name: "Mother Tan’s Pot",
      glyph: "湯",
      look: [
        `A dented iron pot on the Abode’s back stove, with a princess’s initials scratched on the lid. Beside it stand four bowls. They’re kept warm.`,
        {
          by: 4,
          say: [
            `Over it hangs the whole card, all three strips in the one frame. On the first of the month nobody can find any of three sovereigns.`,
            `Over it hangs an empty frame with three nails in it. The strips come in three sleeves, from three directions, and go home again after.`,
            `Over it hangs a notice in your hand: *Bring your own turnip.* Somebody has corrected the spelling, somebody has sealed it, and somebody has added *please*.`,
          ],
        },
        {
          by: 3,
          say: [
            `It has never burned since. Xuan Ji looks at it, and it thinks better of it.`,
            `There’s a line on the salt jar in red ink, and *NOT PAST HERE, MATRON*.`,
            `The lid’s got a dent on top, where one bangs it. It means *sit down*.`,
          ],
        },
      ],
      seen: [
        { who: ["xuanji", "fengzhi", "lengshuang"], line: `It’s the first of the month. There’s a grey cloak on the hook, a crown on the bread-bin, and a pair of combs in the butter. Nobody’s talking. You can hear three spoons, going at slightly different speeds.` },
        { who: ["sutang"], line: `Su Tang has been told that she’s on no account to touch it. She has touched it. She’s put in an onion while nobody was looking, and she’s standing by with her hands folded, being a wall.` },
        { who: ["fengling", "lengshuang"], line: `Feng Ling came over about the border. She got the first bowl, since she’d ridden all night, and she’s still got it. “HAS SHE EATEN?” she wants to know, pointing at the Queen of Frostveil with the spoon.` },
        { who: ["hanfeng"], line: `Han Feng sat down in one of the four chairs by mistake. He’s got a bowl in front of him, and a cushion at his back, and he’s been told that he mustn’t get up. “Heh,” he says, rather nervously.` },
        { who: ["yingxue", "lengshuang"], by: [4, 2], line: `The Queen of Frostveil’s walking slowly round the outside of the Abode in the rain. “She all right?” says Ying Xue. She’s been told: it’s so as to have been out the longest. She turns up her collar and walks round as well.` },
      ],
      art: "A dented old black iron soup pot with a scratched lid steaming on a small clay stove in a plain, warm mountain-house kitchen corner; beside it four unmatched warmed bowls under a cloth, a dish of coarse salt, a turnip and a knob of ginger; above it on the wall a narrow frame holding torn strips of brown card; four odd chairs drawn close; snow light at the window. No people.",
    },
    ends: [
      "Three sovereigns were found to have a third each of one recipe, and to have been cooking it for years. It serves four. The pot is kept at the Abode of the Sovereign, where on the first of the month there is no agenda.",
      "Three sovereigns were found to have a third each of one recipe, and to have been cooking it for years. They’ve kept their thirds, by the Sovereign’s ruling, and must now meet whenever anyone wants soup.",
      "Three sovereigns were found to have a third each of one recipe, and to have been cooking it for years. The Sovereign seized the pot. All three realms have protested in person, on the first of every month, with turnips.",
    ],
    later: [
      {
        who: "xuanji",
        talk: {
          id: "xuanji_ti_soup",
          line: `I went to bury a pan last night, young man, from habit. I’d got as far as the spade. And I looked in it, and it was quite clean. I stood there like a woman who’s come upstairs and can’t think why.`,
          replies: [
            { say: "What did you do with the hole?", back: `I planted a turnip. It seemed only right. *She smooths her sleeve.* Elder Lu has asked what I’m commemorating.` },
            { say: "Did somebody bang on the lid?", back: `Feng Zhi did. I’d sat on too long after a hearing. There was this frightful noise, and she was in the doorway, in my apron. I got up at once. I couldn’t have told you my own name.` },
          ],
        },
      },
      {
        who: "fengzhi",
        talk: {
          id: "fengzhi_ti_soup",
          line: `I had the salad again, at three this morning. For old times’ sake. It’s DISGUSTING, Sovereign. It’s raw turnip! I’ve been serving it to ambassadors. The Rope Guild asked for the receipt.`,
          replies: [
            { say: "Did you give it to them?", back: `I gave them the first line. I’ve told Timber the second. *She opens her fan, very innocent.* They haven’t spoken for years, those two. We shall see who gets hungry.` },
            { say: "You eat off everybody’s spoon now.", back: `I do NOT. *She has yours in her hand. She looks at it.* It’s a security measure. One can’t be poisoned by somebody else’s pudding.` },
          ],
        },
      },
      {
        who: "lengshuang",
        talk: {
          id: "lengshuang_ti_soup",
          line: `We told the court. I do not lie. I stood up at supper, and I said that for seven years there ought to have been something in the bowls. Nobody spoke. Then Captain Ruan said, “We did wonder, Majesty.”`,
          replies: [
            { say: "And what happens this midwinter?", back: `There will be soup. It has been voted upon. But they have asked if they might have the other first, as usual. *She studies her cup.* Only for a minute. To hold.` },
            { say: "Nobody ever said a word?", back: `They thought that it was all We had. They did not wish Us to be embarrassed. *She is very upright.* There were four hundred people in that hall being polite to me about soup.` },
          ],
        },
      },
    ],
  },
  {
    id: "tie_door_ajar",
    title: "Who Knocks to Get Out",
    hook: "Somebody is knocking on the Twelfth Door from the inside",
    cast: ["yingxue", "meiying", "sutang"],
    from: { made: "yingxue" },
    steps: [
      {
        who: "yingxue",
        place: { art: "spots/pine_grove", name: "The pines behind the Gate" },
        wait: "Something’s in her house, and it knocks",
        pages: [
          `She’s up a tree. The pup’s buttoned in her coat, with his nose out. “Third night,” says Ying Xue. “Get up here. Quiet.” You get up there. Through the branches there’s the lodge, forty paces off, dark, with the Twelfth Door shut. “I left that open,” she says.\n\nYou listen. *Knock, knock, knock.* It isn’t loud. It’s coming from in there. The latch lifts; the door opens as wide as a hand; and then it shuts itself again, very gently. There’s a pause. *Knock, knock, knock.*`,
          `“It opens from both sides,” she says in your ear. “No bar. I MADE it like that. Anyone who’s in can walk out. So what’s it knocking FOR?” Dumpling whines, and she puts a hand round his nose. You can feel that she’s got every hair on end. She went in, the first night, she says. She had to stand on the step for a while. There was nobody. The window was on the latch, and somebody had put the stool straight. “No smell, either. Mint. Rubbed all over the floor.” Her lip lifts. “Only one I know who does that with mint.”`,
        ],
        ask: "*Knock, knock, knock.* She isn’t looking at the door. She’s looking at her own knees. “Who knocks to get OUT, Big Cat?” says Ying Xue.",
        answers: [
          {
            label: "“Somebody who’s not sure they’re allowed.”",
            tone: "righteous",
            reply: `She doesn’t say anything to that. She looks at the lodge, and after some time she does up the top button on the pup. “I’ve got a knife out,” she says, as though she’d just found it in her hand; and she puts it away. The latch clicks, over there. A window creaks round the back. “That’s it gone. It does about an hour.” She slides down the trunk. “You ask Mei Ying about the mint. I’d only bite her. ...Ask her nicely. I want to know if it’s cold.”`,
          },
          {
            label: "“Somebody with very good manners.”",
            tone: "neutral",
            reply: `“Straightened the stool,” she allows. “Wiped the pup’s bowl.” She takes that in, frowning, with her chin on Dumpling’s head. “Nobody’s ever wiped the pup’s bowl. *I* don’t.” Over there the latch clicks, and there’s a creak, round at the back, of someone going out politely by the window. “It could’ve gone out by the DOOR,” says Ying Xue. It’s upset her more than anything. “It was standing right there. Go and see Mei Ying. That’s fox mint. She’ll know who’s been bringing up burglars.”`,
          },
          {
            label: "Drop down, and stroll over.",
            tone: "demon",
            reply: `You’re halfway across the moss when it stops. You’re a man of some presence, and it’s a thin door. You hear somebody breathe in, and not out. Then there’s a scuffle, and a window. By the time that you’re inside there’s only the dark, and a reek of mint, and the stool still rocking. You put it straight. Ying Xue has come as far as the step. “Frightened it,” she says. “You’d frighten a bear.” But she’s sniffing at the sill. “That’s a fox’s trick. That’s taught. You get over to Mei Ying’s, and you ask her who.”`,
          },
        ],
      },
      {
        who: "meiying",
        place: { art: "halls/jade_pavilion_3", name: "Her rooms, window open" },
        wait: "She knows, and she has promised",
        pages: [
          `“Burgle YING XUE?” says Mei Ying. “Darling, there’s nothing in there but hare.” She’s in the window seat, she’s been sewing, and as you came in she sat on it. She fans herself. You mention mint. She fans herself rather faster.\n\n“I may have looked in,” she says. “A fortnight ago. There’s a wolfskin that wants a better home. So I’d one leg over the sill, sweet one, in the pitch dark, and I’m the finest thief in nine provinces; and there was somebody in there already. She was standing at the door in her stockings, and *knocking* on it, like a guest.”`,
          `She’s stopped purring. She’s picking at a thread. “She’d got such *hopeless* feet. She’d have been caught in a week. So I showed her how you do the window, and the mint. And she looked at me with those great eyes, and she said, ‘You won’t tell, miss?’ And I said no.” She looks up at you quite wildly. “I’ve said that to emperors! I’d told the *cook* by breakfast! And I’ve had this one for fourteen days, darling, and it’s still in there. I can’t get it out. It’s perfectly vile. Is that what they’re LIKE?”`,
        ],
        ask: "“So I can’t tell you,” says Mei Ying. She’s never looked so uncomfortable, or so pleased. “You’ll have to be clever at me. Go on.”",
        answers: [
          {
            label: "“Then don’t. Keep it.”",
            tone: "righteous",
            reply: `Her mouth comes open. “You’re not even going to TRY?” You tell her that it’s a good promise, and it seems to be in good hands. She turns round to the window, for quite some time. Then she gets up off her sewing. She folds it, and holds it out to you, looking at the ceiling. “I’m not telling you anything,” says Mei Ying. “It’s only some mending. It’s got to go back to Su Tang’s kitchen. I’ve done the hem. If you were going that way, you wouldn’t be *told*, would you? You’d be an errand boy.”`,
          },
          {
            label: "“What does the mint cover up?”",
            tone: "neutral",
            reply: `“Soap,” she says at once. “She reeks of it, you could follow her to the moon, that yellow stuff they use for the...” She claps both hands over her mouth. Her ears have come up. “You BEAST,” says Mei Ying, through her fingers. “I didn’t say! I never said pots! It just fell out!” She’s beating you with a cushion. She stops, and has a look inside herself. “No, it’s all right. It’s still there. I’ve kept the name.” She’s radiant. “Go and bother Su Tang, you horrible man, and mind that you tell her I was *magnificent*.”`,
          },
          {
            label: "Tip her off the sewing.",
            tone: "demon",
            reply: `It takes a certain amount of doing. She’s got nails. At the end of it you’re flat on your back in the cushions, with a fox on your chest, and you’re holding up a small grey apron. It’s been hemmed, in silk, with tiny stitches. There’s a laundry mark on the band. *Kitchen, 9.* “I never SAID anything,” pants Mei Ying. “You’re a witness! You used FORCE!” She’s delighted. She hasn’t broken it. “Give that back to Su Tang,” she says, and she straightens the bow on it before she lets you go. “And say that the child can’t sew. No. Say she’s coming on.”`,
          },
        ],
      },
      {
        who: "sutang",
        place: { art: "halls/spirit_kitchen_3", name: "The gate kitchen, after the pots" },
        wait: "One of her maids is late every night",
        pages: [
          {
            by: 1,
            say: [
              `“That’s Nuan’s,” says Su Tang. “That’s number nine. Where’d you get...” She’s turned up the hem. “That’s SILK. Nuan can’t sew, she does it like she’s tying up a parcel. Who’s been sewing for my girl?” Then she looks at the peg by the back door. It’s empty. She looks at the clock. She puts down her cloth.`,
              `“Soap and mint,” says Su Tang. She’d been telling you about the butcher, and she’s left him in the middle of the road. “That’s Nuan. She’s number nine. I’ve been saying to her for a fortnight, you smell like a toothpick, love, what’ve you been at?” She looks at the peg by the back door. It’s empty. She looks at the clock. She puts down her cloth.`,
              `“Number nine’s Nuan,” says Su Tang. She’s got the apron up against her front, and she’s seen the hem. “That fox did this. She’d not do it for ME, I asked her once about a curtain.” Then she looks at the peg by the back door. It’s empty. She looks at the clock. She puts down her cloth.`,
            ],
          },
          `“She’s nineteen,” she says. “She came at harvest. Good hands, never a word.” All the run has gone out of her voice. “The house where she was before, they’d put her in the pantry when there was company, on account of her stammer. It shut from the outside. She’d to knock, and somebody’d come. Or they’d be busy.” She wipes a clean table. “First week here she says to me, is there a d-door that you can open from the inside? I said, they all are, love. She said, no. One that’s *meant* to.”`,
        ],
        ask: "“And I told her about the Twelfth Door. I made a good story of it. It’s MY fault,” says Su Tang. “She thinks there’ll be a row. Don’t you let that wolf shout at her! What’ll you do?”",
        answers: [
          {
            label: "“Nothing. She’s to have it as long as she likes.”",
            tone: "righteous",
            reply: `She looks at you. Then she goes into the larder, and you can hear that she’s moving jars about. She comes back with a dish that’s got a cloth over it. “That’s for whoever’s been put out of her own bed,” says Su Tang. “It’s hare. I had to hold my nose. You give that to Ying Xue, and you say it’s from the kitchen, and you say...” She tucks the cloth in, all round. “Say number nine’s never broken a plate. Not one. She’s frightened to. You tell her that.”`,
          },
          {
            label: "“Somebody might knock back.”",
            tone: "neutral",
            reply: `“From the OUTSIDE?” She’s got the cloth up to her chin. “She’d die. She’d go straight up the chimney.” But she’s turning it over, you can tell by the elbows. “I’d have liked it, though. When I was little I’d go and sit in the flour store, so they’d not see me. If somebody’d just gone *tap, tap*. I’d have thought, oh. There’s two of us at it.” She shoves you towards the door. “It wants to be somebody who KNOWS. Not me, I’d talk. You get Ying Xue. She doesn’t say anything, she’d be perfect.”`,
          },
          {
            label: "“I’ll make it an order. Nightly practice.”",
            tone: "demon",
            reply: `“You can’t ORDER a person to...” says Su Tang. She stops. She’s spent her life among maids, and she knows just what it’s worth to be able to say that it’s an order. “You’d write it down?” You write it down. *Kitchen, 9. One hour, on doors. By command.* She reads it over your arm. “Put ‘with pay’,” says Su Tang. You put it. She folds that up, and puts it down the front of her dress, next to the good recipes. “I’ll see that she gets it. You go and square it with Ying Xue. It’s her that’s sleeping in a tree.”`,
          },
        ],
      },
      {
        who: "yingxue",
        place: { art: "halls/grand_gate_3", name: "The lodge by the Gate, late" },
        wait: "It’s begun, and she’s come down",
        rest: 5,
        pages: [
          {
            by: 2,
            say: [
              `She ate the hare in the tree, and you told her about the pantry. She didn’t say anything. She licked the dish. She gave the pup the cloth. Then she climbed down, and walked to the edge of the moss, and stood there. “Never broke a plate,” says Ying Xue.`,
              `She heard you out from the branch, and you told her about the pantry. She didn’t say anything. Then she climbed down, and walked to the edge of the moss, and stood there. “Knock back,” says Ying Xue. She’s looking at her own hand, both sides of it.`,
              `She heard you out from the branch, and you told her about the pantry, and the order. “With pay,” she said; and nothing else for some time. Then she climbed down, and walked to the edge of the moss, and stood there. “Mine took a month,” says Ying Xue. “I’d a Chamberlain.”`,
            ],
          },
          `*Knock, knock, knock.* You see her flinch. “I thought it was Lu,” she says, straight in front of her. “Three nights. I sat up there and I thought, he’s on the inside, now. And I didn’t go.” Then she goes. She crosses to the step, and she turns round, and sits down with her back against the planks, the way she knows. She waits till it comes again. She puts up her knuckles behind her head. *Knock, knock.*\n\nIt’s absolutely quiet in there. “I-is it locked?” says a very small voice. “No,” says Ying Xue. “Is somebody there?” “Mm.” There’s a long breath, and a slither, and the plank gives a creak. Somebody’s sat down on the other side.`,
        ],
        ask: "They stay like that. It must be a quarter of an hour. Then Ying Xue tips up her chin, and looks at you. “She wants a door,” she says, low. “I want my bed. What do we do?”",
        answers: [
          {
            label: "“Your old frame’s still up on the ridge.”",
            tone: "righteous",
            reply: `Her ears go up. By sunrise you’ve got it down on your shoulders between you, posts and lintel, with a girl in a hemmed apron going ahead with the lantern. You stand it up in the gate yard, all on its own. There’s nothing in front of it, and there’s nothing behind. Ying Xue hangs the planks. She steps back. “There,” she says. “Both sides. Go on.” Nuan goes round, and in, and shuts it. You can see her feet. *Knock, knock.* “Come in,” says Ying Xue. She thinks. “Or out. Whichever you’re doing.”`,
          },
          {
            label: "“You know how to build one. Teach her.”",
            tone: "neutral",
            reply: `“Me?” says Ying Xue. The door’s come open by a hand’s breadth, and there’s one great eye in it. They look each other over. “You hold a plane?” says the ranger. The eye shakes itself. “Nor me. It’s mostly swearing.” It took them nine days, in the gate yard, in the evenings, and Mei Ying came by every night to say that it was crooked. It’s the only door on the mountain with no house to it. Nuan hung the latch. She tried it from the one side, and she went round and tried it from the other. She didn’t knock. She kicked it.`,
          },
          {
            label: "“There’ll be one in the yard by morning.”",
            tone: "demon",
            reply: `You’ve got eleven carpenters, and you get them all up. They ask what house it’s for. “None,” you tell them, and they’re too sleepy to mind. It’s standing in the middle of the gate yard at sunrise with the dew on it, red as a wedding chest, and nothing at all on either side. You nail up the notice yourself. *Anybody. Any hour. Knock as much as you like.* Nuan reads it, moving her lips. She looks at Ying Xue, and at the door. “You f-first,” she says. “Mm,” says Ying Xue. She goes in. There’s quite a wait. *Knock, knock.*`,
          },
        ],
      },
    ],
    mark: {
      at: "grand_gate",
      name: "The Thirteenth Door",
      glyph: "門",
      look: [
        `A door in its frame, by itself in the gate yard, with no house on either side of it. It opens both ways. It’s been oiled a good deal.`,
        {
          by: 3,
          say: [
            `The frame has nine dents in it from its days up on the ridge, and a hole at one corner the shape of somebody leaving.`,
            `It’s crooked, and it sticks in the wet. *Y.X. and N.* is burnt into the lintel, with something underneath that might be a swear word.`,
            `It’s red. The notice is still up, and beneath *Knock as much as you like* there’s a row of small pencil strokes, in fives.`,
          ],
        },
        {
          by: 2,
          say: [
            `There’s generally a dish on the step with a cloth over it. It’s for whoever’s on the other side.`,
            `If you knock on it, somebody will knock back. It’s the custom. You’re not to look and see who.`,
            `The kitchen’s number nine has it down in the wages book: *Doors, one hour.* She’s been doing less lately. She says that she forgets.`,
          ],
        },
      ],
      seen: [
        { who: ["tieshan"], line: `Tie Shan has walked round it twice. Then he knocks, from the outside, and waits, with his hat in his hands. “Come in,” says somebody small, behind it. He has to turn sideways. He says thank you, when he’s through.` },
        { who: ["meiying"], line: `Mei Ying’s picking the lock on it. It hasn’t got a lock. “I *know*, darling,” she says, with a hairpin in her teeth. “I’m keeping my hand in. It’s so restful. Nobody’s ever going to shout.”` },
        { who: ["lingxiao"], line: `Four recruits are lined up at it, and Ling Xiao’s holding the sand-glass. They go in, they shut it, they count to ten. The last one’s big, and he’s sweating. “Take your time, lad,” Ling Xiao tells the door. “It’s only a door, and I’m only out here.”` },
        { who: ["yingxue", "sutang"], line: `It’s raining, and there’s a queue. Su Tang’s under a tray, telling them all about it. Ying Xue’s sitting against the frame with her eyes shut, and every so often she puts up a knuckle behind her head.` },
        { who: ["lengshuang", "yingxue"], by: [3, 0], line: `The Queen of Frostveil has asked what it’s for. “Going through,” says Ying Xue. Leng Shuang opens it, passes in, closes it after her, and stands there on the other side, in the open air. “It is very good,” says her voice.` },
        { who: ["qinshuang"], by: [3, 2], line: `“ANYBODY!” Qin Shuang reads out. “ANY HOUR!” She goes in, slams it, and hammers on it with both fists. “LET ME OUT!” Nobody stirs. She opens it. “It WORKS!” she tells the yard.` },
      ],
      art: "A single wooden door standing upright in its own frame in the middle of a wide flagstoned mountain gate courtyard at dawn, with no wall or house on either side of it, slightly ajar, warm lantern light falling through the gap onto wet stones; a covered dish and a lantern on its step, a sprig of mint, mist and pines behind. No people.",
    },
    ends: [
      "Somebody knocked for a fortnight on the inside of Ying Xue’s door, and was found to be a kitchen maid who wished to be sure of it. The Sovereign and Ying Xue carried her down a door of her own from the north ridge.",
      "Somebody knocked for a fortnight on the inside of Ying Xue’s door, and was found to be a kitchen maid who wished to be sure of it. They built her another between them. It’s crooked, and she has been seen to kick it.",
      "Somebody knocked for a fortnight on the inside of Ying Xue’s door, and was found to be a kitchen maid who wished to be sure of it. The Sovereign had a red one put up overnight, for anybody. Ying Xue was the first to use it.",
    ],
    later: [
      {
        who: "yingxue",
        talk: {
          id: "yingxue_ti_door",
          line: `Nuan came by the lodge. By the path, in daylight. No mint. *She’s whittling something, badly.* Knocked on the outside. I said it’s open. She said she knew. She’d just come to see the pup.`,
          replies: [
            { say: "What did you two talk about?", back: `Didn’t. She did her mending. I did the bow. *She holds the thing up. It’s a spoon, or a duck.* She was there till dark. Went out by the door. Left it open.` },
            { say: "You’re out of the tree, then.", back: `Mm. *She scratches an ear.* Told her about Lu. A bit of it. She didn’t say sorry. She said, “Did he knock n-nicely?” He did. I’d never told anyone.` },
          ],
        },
      },
      {
        who: "meiying",
        talk: {
          id: "meiying_ti_promise",
          line: `I’ve still got it, darling. The promise. Everybody *knows* now, she’s told them all herself, and I keep going back to look, and it’s still there, whole. What does one do with them, afterwards?`,
          replies: [
            { say: "You could try another.", back: `Two? *She looks quite faint.* One at a time, little villain. I’ve only just stopped waking up in the night to see that I hadn’t sold it.` },
            { say: "Make me one.", back: `What a thing to say to a fox. *But she’s stopped fanning.* I shan’t tell you what it is. I’ve made it. There. You’ll simply have to wait and see if it falls out.` },
          ],
        },
      },
      {
        who: "sutang",
        talk: {
          id: "sutang_ti_nuan",
          line: `Nuan broke a PLATE! It went right across the floor, it was the good blue! And she looked at it, and she looked at me, and she said, “Oh, b-bother.” That’s all! I had to go and stand in the yard, Sect Master, I was so proud.`,
          replies: [
            { say: "Did you dock her for it?", back: `I gave her another one! I said, go on, see if you can do it twice! *She wipes her eyes on her wrist.* And Cook walked in. I told him it was a drill.` },
            { say: "You tell a good story, you know.", back: `I told her that door was magic. It’s only got two handles! *She goes quiet for her.* She said, “No, miss. It was the b-bit where nobody minds.” I’d put that in to finish on.` },
          ],
        },
      },
    ],
  },
  {
    id: "tie_sixth_arm",
    title: "The Arm That Says Nothing",
    hook: "The Sign at Five Ways has grown another arm",
    cast: ["luchen", "baizhan", "lingxiao"],
    from: { made: "luchen" },
    steps: [
      {
        who: "luchen",
        place: FIVE_WAYS,
        wait: "There’s an extra arm, and it’s blank",
        pages: [
          `“Count them!” says Lu Chen. You count them. There’s MARKET, and FERRY, and HOME, and BULL, and NOT FAR; and there, underneath, sticking out to the east, is a sixth. It’s a good straight plank, new, and planed. There isn’t a word on it. “It wasn’t there last NIGHT!” he says. “I said good night to it! There were FIVE!”\n\nHe’s walked all round the post, looking for the place where it says. He’s looked on the back. “It points, Big Brother! It’s pointing as hard as it can! And it doesn’t say what AT!”`,
          `There’s nothing to the east. There’s a bit of a rise with grass on it, and one thorn tree. He’s been up there four times this morning in case it had arrived. “And people BELIEVE it!” says Lu Chen. “There was a lady with a hen! She stopped, and she read all the others, and she looked at that one, and she WENT! I ran after her! I said, there’s nothing there! And she said, ‘Well, it doesn’t say there is, dear,’ and she sat down and ate her lunch!” His lip’s trembling. “It’s MY sign! I promised that it would only say true things!”`,
        ],
        ask: "“It isn’t a LIE,” he says. “It isn’t true, either! I don’t know what it IS! What do I do with it?”",
        answers: [
          {
            label: "“Leave it be. Somebody couldn’t find the word.”",
            tone: "righteous",
            reply: `That has never crossed his mind. He goes up to the plank, and looks at it closely, and pats it as one pats a horse that’s been sold. “It’s STUCK,” says Lu Chen, in what he has instead of a whisper. “It wants to say it, and it can’t! Oh, you poor old thing!” Then he shows you the bolt. It’s a great square-headed one, as long as your thumb. “That isn’t one of mine! That’s off a WAGON! Bai Zhan’ll know it! Go and ask Bai Zhan who’s lost a bolt!”`,
          },
          {
            label: "“Chalk ‘ASK ME’ on it, and sit under it.”",
            tone: "neutral",
            reply: `“And I’d TELL them!” He’s got the chalk out already. He puts it up in letters a foot high, and sits down underneath with his arms round his knees, blazing with readiness. A carter comes by. “What’s up there, then?” says the carter. “I DON’T KNOW!” cries Lu Chen. “ISN’T IT AWFUL?” They’re still discussing it when you find the bolt: it’s a square-headed thing as long as your thumb. “That’s off a wagon!” he calls. “That’s Bai Zhan’s sort! You go and ask HIM! I’ve got to stay here and not know!”`,
          },
          {
            label: "“Saw it off.”",
            tone: "demon",
            reply: `He fetches the saw. He lays it on the wood, and draws it back; and he stops there, and stands with his whole face screwed up. “It hasn’t done anything!” wails Lu Chen. “It’s only just COME!” So then he has to apologise to it. While he’s about that, you have a look at how it’s fixed on. It’s a square-headed bolt as long as your thumb, put in dead true, and wiped. “That’s off a WAGON!” he says, over your shoulder, with his wet nose. “Ask Bai Zhan! And tell him that I DIDN’T!”`,
          },
        ],
      },
      {
        who: "baizhan",
        place: { art: "halls/grand_gate_3", name: "The yard by the Mountain Gate" },
        wait: "It’s his bolt. He’s thinking",
        pages: [
          `He’s under a wagon. A hand comes out, and you put the bolt in it. The hand goes back. “Mm,” says Bai Zhan. It’s some time before the rest of him follows. “Off the grey wagon, that. Tailboard. I gave it to a man.” He wipes it on his sleeve, though it’s clean. “He came by, night before last. Late. Wanted a hammer, and had I such a thing as a bolt. Said please.” *Nod.* “Hammer was back on its nail by five, Captain. He’d oiled it.”`,
          {
            by: 0,
            say: [
              `Who was it? He looks over your head at the weather. You explain about Lu Chen, who’s down there keeping the thing company so it won’t feel stupid. “Couldn’t find the word,” Bai Zhan says after you. He turns that round. “That’d be right. Stood there where you are. Opened his mouth twice. I thought it was the cold.”`,
              `Who was it? He looks over your head at the weather. You explain about Lu Chen, who’s sitting under it with a chalk, not knowing, at the top of his voice. “He would,” says Bai Zhan. And then, since you’ve waited, “Man stood there, where you are. Opened his mouth twice, like he’d something else to ask for. I said was that all. He said it was.”`,
              `Who was it? He looks over your head at the weather. You explain about Lu Chen and the saw. That gets his whole attention. “He didn’t?” He did not. “Good lad.” He breathes out. “Only the man that put it up stood where you are, Captain, and opened his mouth twice, and shut it. I’d not like that sawn off.”`,
            ],
          },
        ],
        ask: "“He never said to keep quiet about it,” says Bai Zhan. “He never said not to, either. I’ve been under there since breakfast with that.” He’s really asking. “What’s right?”",
        answers: [
          {
            label: "“Tell me nothing. Show me the hammer.”",
            tone: "righteous",
            reply: `He takes it down from its nail, and lays it across your two hands. It’s been oiled, the head and the haft; and the haft’s been bound where it was splitting, in blue thread, with every turn lying flat against the next. There’s only one man on this mountain who darns like that, and he did it for nine legions. “I never said a word,” says Bai Zhan. You agree that he didn’t. *Nod.* “Take him this, then. If you’re seeing Ling Xiao anyhow.” It’s a second bolt. “In case he’s got something else he wants to put up.”`,
          },
          {
            label: "“What would you want, if it were you?”",
            tone: "neutral",
            reply: `You can hear the horses eating. “I’d want somebody to come and ask,” says Bai Zhan. “I’d say it was nothing. I’d hope they didn’t go off.” It’s about the most that he’s said in a week, and he looks round for something to tighten. “There’s that one I had out on the taro. Two hundred years a general, or what is it. He says ‘please’ as if he’d been issued with it.” He hands you up a flask. “That’s for Ling Xiao. It’s only tea. Sit down when you get there, Captain. He’ll not start if you’re stood up.”`,
          },
          {
            label: "“I’ll guess. You twitch.”",
            tone: "demon",
            reply: `“I don’t twitch, Captain,” says Bai Zhan. You try Han Feng. It’s like looking at a wall. You try Qin Shuang, who’d have had to say please. It’s still a wall, but it’s enjoying itself. “Ling Xiao,” you say. Nothing moves in the whole of that face; only, over in the corner, the grey mare lifts up her head and looks at him. “That’s not me,” Bai Zhan says. “That’s the horse.” He gives her a carrot. “She likes Ling Xiao. You’d best go up to him. Say it was her that told you.”`,
          },
        ],
      },
      {
        who: "lingxiao",
        place: { art: "halls/martial_arena_3", name: "His quarters, by the Arena" },
        wait: "He never cancelled an order",
        pages: [
          `“Yes,” says Ling Xiao. “It was I. I’ve put it in the day-book: one arm, wood, no authority.” He’s sitting very straight on the edge of his cot. You sit down too. It’s then that he begins to have trouble with his collar.\n\n“When we marched on you, brother, I gave an order. *If scattered, muster on the rise east of Five Ways. The Marshal will be there.* One always gives that one. You tell them where to come if it goes badly.” He does up the button. “It went badly. I came over to you that same week. I’ve looked through the book since. I never rescinded it.”`,
          `So he goes. He goes on the day, every year, at dawn, and stands by the thorn tree until dark. “In case,” says Ling Xiao. “Nobody’s come. I didn’t suppose they would. They’ve homes. There’ll be some who’d like to spit at me, and I’d thought that they ought to be able to find me for it.” Then he’d seen Lu Chen’s sign, with the five arms on it; and he’d thought that a man might very well walk past that rise, looking, and not know. “I had the board up. I had the brush in my hand. I’d no idea what one *puts*.”`,
        ],
        ask: "“‘MUSTER’ would be a lie, I haven’t an army,” he says. “‘SORRY’ would only confuse the carters. It’s tomorrow, you know. The day. What does one say to them, brother?”",
        answers: [
          {
            label: "“That you’re still there. It’s all they need.”",
            tone: "righteous",
            reply: `“‘Still here,’” says Ling Xiao. He tries it over as you’d try your weight on a mended leg. “It’s hardly a dispatch.” He’s taken out the day-book, and he writes it in there, small, and blots it, and sits looking at it. “I could ask Bai Zhan if he’d give me a lift down,” he says. “I generally walk. I’ve never liked to say what I was going for.” You tell him that you’ll go and see to the wagon. “Say that it’s for one,” says Ling Xiao. He reconsiders. “Say one, with a flask.”`,
          },
          {
            label: "“Ask them if they got home.”",
            tone: "neutral",
            reply: `He puts his hand up to his eyes, as if the lamp had got brighter. “I used to go round,” says Ling Xiao presently. “At night. You’d see them all under their blankets, in rows, and you’d know. I went round for a hundred and fifty years. And then one night there weren’t any rows.” He finds his boots, and begins on the left one with a rag. It’s spotless. “That’s what I’d ask. Yes. If there were anybody.” He breathes on the toecap. “Would Bai Zhan be going down that way tomorrow, do you think? I’d not want him put out.”`,
          },
          {
            label: "“An order’s an order. I’m coming with you.”",
            tone: "demon",
            reply: `“You were the *enemy*,” says Ling Xiao. You point out that you were there, you were scattered a bit yourself, and it’s only manners. He looks at you, and there’s a cough, or it may have been a laugh that’s got lost on its way up. “You’ll want something round your neck,” he says. “It’s bitter up there. It blows straight through the thorn.” He’s going through his chest already. It’s a grey muffler, darned in blue. “Parade’s at dawn,” says Ling Xiao. “If you’d have a word with Bai Zhan? We might be allowed a wagon.”`,
          },
        ],
      },
      {
        who: "baizhan",
        place: { art: "halls/grand_gate_3", name: "The wagon yard, by lantern" },
        wait: "He’s gone the colour of putty",
        rest: 2,
        pages: [
          {
            by: 2,
            say: [
              `“A wagon for one,” you say, “with a flask. Down to the rise, east of Five Ways.” The lantern stops where it is. “The rise,” says Bai Zhan. He sits down on the shaft. He’s got big hands, and he doesn’t seem to know where they ought to go. “There was an old boy flagged me down,” he says. “First year I was here. One arm. Wanted *the rise*. I said, what rise? I said, there’s nothing out there, Dad. It was sleeting. So I took him on to the inn at Not Far.” He swallows. “There’ve been others. Every year about now. Twos and threes. I’d see them stood at the crossroads, looking, and I’d say, hop up.”`,
              `“He’d not want you put out,” you say. “It’s only down to the rise, the one east of Five Ways.” The lantern stops where it is. “The rise,” says Bai Zhan. He sits down on the shaft. He’s got big hands, and he doesn’t seem to know where they ought to go. “There was an old boy flagged me down,” he says. “First year I was here. One arm. Wanted *the rise*. I said, what rise? I said, there’s nothing out there, Dad. It was sleeting. So I took him on to the inn at Not Far.” He swallows. “There’ve been others. Every year about now. Twos and threes. I’d see them stood at the crossroads, looking, and I’d say, hop up.”`,
              `“Dawn,” you say. “Two of us. There’s a parade, on the rise, east of Five Ways.” The lantern stops where it is. “The rise,” says Bai Zhan. He sits down on the shaft. He’s got big hands, and he doesn’t seem to know where they ought to go. “There was an old boy flagged me down,” he says. “First year I was here. One arm. Wanted *the rise*. I said, what rise? I said, there’s nothing out there, Dad. It was sleeting. So I took him on to the inn at Not Far.” He swallows. “There’ve been others. Every year about now. Twos and threes. I’d see them stood at the crossroads, looking, and I’d say, hop up.”`,
            ],
          },
          `“They all said it,” says Bai Zhan. “The rise. I thought it was a pub.” He took every one of them to Mother Geng’s. She gave them the nine beds. Some of them stopped on; there’s one mends clocks. They sit up on the night, he’s heard, and none of them ever says what for. “And he’s been up there by that tree. Two li off. And I’ve been driving them PAST him, Captain.” It’s the only time that you’ve ever heard him raise his voice. The grey mare puts her nose down his neck.`,
        ],
        ask: "It’s four hours to dawn, and it’s thirty li, there and back. He’s got a collar in one hand. “What do I say to them?” says Bai Zhan. “I told them there was nothing there.”",
        answers: [
          {
            label: "“That you were wrong, and hop up.”",
            tone: "righteous",
            reply: `“Wrong, and hop up,” says Bai Zhan. It’s four words. He says them over, with his lips, while he’s backing in the mare, as another man would con a speech for the Emperor. He takes the big wagon. He puts straw in, and all of the blankets that he owns, and then he goes back and gets the one off his own bed. “You see to Ling Xiao,” he tells you, from the box. “Get him there. Go slow, mind. Tell him the wheel’s bad.” *Nod.* And he’s off, down the hill in the dark, at a speed you’d not have believed of him.`,
          },
          {
            label: "“Nothing. Just drive up.”",
            tone: "neutral",
            reply: `He sees it. You can tell by the shoulders. “They’d know me,” Bai Zhan says slowly. “They’d see the wagon. And I’d say, ‘Where to?’ Same as I always say.” He’s putting the mare in. “And they’d say it. For a joke, like. ‘The rise.’ And I’d say, ‘Right you are.’” He has to stop there, and do something to a buckle. He’s got every blanket in the place on the tailboard. “You bring Ling Xiao down,” he says. “Take the long way, Captain. Get him to tell you about his boots.”`,
          },
          {
            label: "Get up beside him. Take the reins.",
            tone: "demon",
            reply: `“She doesn’t like a...” says Bai Zhan, and then he’s holding on to his hat. You take the bend by the mill on two wheels. You hammer on the inn door with the butt of the whip, and a head comes out, in a nightcap, with one arm to it. “IS THIS THE WAGON FOR THE RISE?” you roar. There’s a silence. All down the front of the house, one after another, the shutters open. “I’ll load,” says Bai Zhan. He’s got tears running into his ears, from the wind. “You get back for Ling Xiao. Take the little cart. *Walk* her, Captain.”`,
          },
        ],
      },
      {
        who: "lingxiao",
        place: { art: "zones/misty_thickets", name: "The rise, east of Five Ways" },
        wait: "He’s on parade. Nobody will come",
        pages: [
          `It’s coming light. There’s the thorn tree, and a good deal of wind, and Ling Xiao under it with his heels together. He’s brought a camp stool. He won’t use it. Down at the crossroads Lu Chen’s asleep against the Sign with a brush in his fist.\n\n“They’ll not be coming,” says Ling Xiao, for the second time. “You should go in, brother.” Then he stops talking. You’ve heard it as well. There’s a wheel that wants oil; and there’s somebody singing, down there in the mist, and it’s about a girl in Pear Blossom, and it’s not at all a nice one.`,
          `They get down off the tailboard backwards, holding on to one another. There are fourteen of them. They’ve got sticks. They’ve got blankets round them, and one’s in a nightcap. Nobody gives a command. They come up that slope over the wet grass, and they shuffle about a bit, and grumble; and then it’s a line. It’s got gaps in it. They’ve left the gaps where they go. The old boy on the right puts up his one hand. “Bit late, sir,” he says. “We’d trouble with the transport.”`,
        ],
        ask: "He goes down the line. At the end he takes a corner of the last man’s blanket, and tucks it in. “It ought to say something, that arm,” says Ling Xiao, with his back to you. “And it needn’t point here. It’s perishing. Where shall I have them come, brother?”",
        answers: [
          {
            label: "“To the Gate. There’ll be a bench.”",
            tone: "righteous",
            reply: `“To the gate that they were sent to break down,” says Ling Xiao. He finds that he can bear it. He tells them; and somebody says, is there a back to it, this bench? Lu Chen has come up the hill at a run with his paint-pot, and he wants the word. They all look at the Marshal. “‘LATE’,” says the one-armed man. Ling Xiao gets out his handkerchief. So that’s what it says: LATE, in white, and it points up the mountain. It’s the only one of the six that Lu Chen’s never had to explain. People just seem to turn up.`,
          },
          {
            label: "“To the Arena. My recruits could use them.”",
            tone: "neutral",
            reply: `“What for?” says the one-armed man. “We LOST.” You say that you’ve four hundred lads who’ve never met anyone who did, and who was still about. They think it over, leaning on their sticks. “I could show ’em falling back,” says a nightcap. “I was lovely at it.” Lu Chen’s arrived with the paint. He wants the word, and it’s got to be true. Ling Xiao looks along that line, with the gaps in it. “‘STILL HERE’,” he says. It only just goes on the plank. You’ve to tilt your head for the last E.`,
          },
          {
            label: "“To the kitchen. When did you all eat?”",
            tone: "demon",
            reply: `There’s a stir in the ranks. “That’s him, is it?” says a nightcap. “That’s who we were fighting?” “I’d have come over sooner,” says somebody else. Lu Chen’s panting up through the grass with his paint-pot. What’s it to say? He’s got to know! The Marshal of the Cloud Legions opens his mouth, and thinks better of a number of things. “‘SUPPER’,” says Ling Xiao. “It’s five in the morning, sir.” “Then they’re in good time.” They march. It’s more of a stroll. He goes along beside, as he used to, and counts them all in at the door.`,
          },
        ],
      },
    ],
    mark: {
      at: ["grand_gate", "martial_arena", "spirit_kitchen"],
      name: "The Muster Bench",
      glyph: "集",
      look: [
        `A long plain bench of new wood, with fourteen blankets folded on it. Each one has been darned in blue. It’s where the sixth arm points.`,
        {
          by: 4,
          say: [
            `It stands just inside the Gate, out of the wind. LATE, says the board. There’s always somebody sitting there who came to break the place down.`,
            `It stands along the sand of the Arena. STILL HERE is cut on the back, and the recruits have been told to read it before they pick up anything sharp.`,
            `It stands down the warm side of the kitchen. SUPPER, says the board. They come in at any time, and it always is.`,
          ],
        },
        {
          by: 3,
          say: [
            `Under one end is a wagoner’s own blanket. He’s been asked if he’d like it back. *Nod.* He’s said that it’s all right where it is.`,
            `Under it is chalked, by a slow hand, *WHERE TO?* It’s what the driver says. He’s never made anybody answer.`,
            `Under one end there’s a dent, from when the whole of it was delivered at a gallop. The Sovereign isn’t let near the reins.`,
          ],
        },
      ],
      seen: [
        { who: ["lingxiao"], line: `It’s past midnight. Ling Xiao’s coming along the bench with a lamp, very quietly. Two of them have dropped off sitting up. He gets a blanket round each, and stands for a moment, and he’s counting.` },
        { who: ["yanfeiyan"], line: `Yan Feiyan has brought them a bag of buns, and he’s stayed. He was Northern Legion. They were Cloud. They’ve been at it for an hour about whose boots were worse, and there’s a boot on the table.` },
        { who: ["luchen", "waner"], line: `“She doesn’t know the WORDS!” cries Lu Chen. Ye Wan’er’s sitting between two nightcaps, learning the one about the girl in Pear Blossom. She’s taking notes. “Go back to the ladder, darling,” she tells them~` },
        { who: ["sutang"], line: `Su Tang’s got a tray of soup, and she’s giving them all the news as she goes down the row, louder at the left end, where they’re deaf. She has reached the wedding of someone she’s only heard of.` },
        { who: ["qinshuang", "lingxiao"], by: [4, 1], line: `“How did you LOSE?” Qin Shuang is asking the nightcap, with her chin on her fists. She wants all of it. He’s laying it out for her in biscuits. Ling Xiao, going by, moves one of them an inch, and sighs.` },
        { who: ["hanfeng"], by: [4, 0], line: `Han Feng used to stand here with a pike. He looks along the bench at them. “You came up the left side,” he says. “We did,” they say. “Heh. I dropped a cauldron on you.” Somebody shifts up.` },
      ],
      art: "A long plain new wooden bench under a covered mountain eave at first light, fourteen folded grey woollen blankets set along it, each darned with neat blue thread; at one end a signpost arm, a planed white-lettered plank, leans pointing out into mist; walking sticks propped in a row, a camp stool, a flask, an oiled hammer; frost on the grass beyond and a lone thorn tree on a rise. No people.",
    },
    ends: [
      "Ling Xiao, once Marshal, kept a muster by himself for years on a rise near Five Ways, while Bai Zhan drove his men past it to an inn. Fourteen of them came in the end, with the Sovereign’s blessing, and sit now at the Mountain Gate. The arm says LATE.",
      "Ling Xiao, once Marshal, kept a muster by himself for years on a rise near Five Ways, while Bai Zhan drove his men past it to an inn. The Sovereign has set fourteen of them to teach at the Arena, where falling back is now a popular class.",
      "Ling Xiao, once Marshal, kept a muster by himself for years on a rise near Five Ways, while Bai Zhan drove his men past it to an inn. They marched on Cloudpeak a second time, for breakfast, and the Sovereign surrendered the porridge.",
    ],
    later: [
      {
        who: "luchen",
        talk: {
          id: "luchen_ti_arm",
          line: `There’s no more room on the POST, Big Brother! I had to promise it! And a man came by, and he read all six, and he looked at the last one ever so long, and he said, “That’ll be me.” And I hadn’t said ANYTHING!`,
          replies: [
            { say: "What was he late for?", back: `I didn’t ASK! *He’s holding on to his own knees, he’s so proud.* Master always said, ask a person! But I looked at him, and I thought, no, just walk up with him!` },
            { say: "And the lady with the hen?", back: `She comes on Thursdays! She has her lunch up on the rise! She says it’s the only place round here with nothing written on it!` },
          ],
        },
      },
      {
        who: "baizhan",
        talk: {
          id: "baizhan_ti_rise",
          line: `Old boy at the crossroads yesterday, Captain. Bag on a stick. I pulled up. Said, “Where to?” He said he wasn’t sure there was anything there. *Nod.* I got down, and I said, “Tell me about it.”`,
          replies: [
            { say: "What was he looking for?", back: `A tree. He’d proposed under it. Took us four hours. *He turns his cup round.* It’s a stump. We had our dinner on it. He said that it was the right one.` },
            { say: "You used to just say “hop up”.", back: `I did. It’s quicker. *He thinks for some time.* Load was late. First time in thirty-one years. Nobody died of it.` },
          ],
        },
      },
      {
        who: "lingxiao",
        talk: {
          id: "lingxiao_ti_muster",
          line: `I have rescinded the order, brother. Formally. I read it out to them. Corporal Shao, he’s the one-armed gentleman, said, “What do we do on the day, then, sir?” I had to un-rescind it. It’s made a dreadful mess of the book.`,
          replies: [
            { say: "Did any of them want to spit?", back: `One. He’d been saving it for years. *He straightens a chopstick.* He looked at me, and then at the porridge, and he said that he’d leave it until after. I believe it’s slipped his mind.` },
            { say: "How many now?", back: `Nineteen. *He’s got it ready.* Bai Zhan found two under a bridge. I’ve had to ask your steward for wool. I told her that it was for a purpose, and she said, “Blankets, is it?”` },
          ],
        },
      },
    ],
  },
  {
    id: "tie_spare_moon",
    title: "The Spare Moon",
    hook: "Somebody wants the moon explained, in writing",
    cast: ["waner", "moqing", "xinglan"],
    from: { favour: "waner_vf_moon" },
    steps: [
      {
        who: "waner",
        place: { art: "cities/willow_ferry", name: "Her opera house, by the river" },
        wait: "She’s had a letter about the moon",
        pages: [
          `“I’m to be PROSECUTED,” says Ye Wan’er. She’s never been so happy. She’s lying along row six with her boots over the arm and a letter held up to the hole in the roof. “Listen, my saint. ‘*Madam. I keep the calendar at Reed Hollow. I require you to account for the moon.*’ Isn’t she heaven? It goes on overleaf, I haven’t dared.”\n\nReed Hollow’s that handful of lights over the water. And from Reed Hollow, it seems, if you look across at her roof on a night when the paper moon’s up, you see a moon. It’s there for an hour, and it’s full. They’ve had eleven full moons since the spring.`,
          `“She’s been putting them in the calendar,” says Wan’er. “They’ve planted the beans three times. There was a wedding brought forward!” She’s wiping her eyes. It’s very funny. But the play came off at midsummer, you remark. There hasn’t been a moon in this house since midsummer. You look up. There it hangs, in the dark over the stage; and there are fresh marks on the rope. Wan’er’s suddenly interested in her boot. “It has to be *aired*, darling,” she says. “Paper does. Anyone will tell you~”`,
        ],
        ask: "She folds up the letter, small. “Somebody had better find out what they’ve all been told, before I’m hanged,” says Wan’er. “They go to your old Mo Qing with that sort of thing. ...You’re giving me that look. What?”",
        answers: [
          {
            label: "“Who’s it for, on the nights when you’re shut?”",
            tone: "righteous",
            reply: `“Me,” says Wan’er promptly. “I’m vain.” You wait. She’s got a bit of melon seed on her lip, and she picks it off, and looks at it. “They bring their tables out,” she says. “Over there. When it’s full. The whole street puts its supper together, and you can hear them right across the water, they’ve got a man who sings.” Then she’s up, with her hands on your chest, and she’s walking you backwards up the aisle. “I never said that. I’m a villain. Go and see Mo Qing, and find out if I’m an *omen*~”`,
          },
          {
            label: "“Write back. Sign it ‘the Moon’.”",
            tone: "neutral",
            reply: `“Oh, you wicked man.” She’s got a pen out of her hair. “‘*Madam. I come up when I like.*’ No. She’d want it civil. ‘*Madam. I had understood that you were pleased with me.*’” She stops there. It’s a good while before the pen goes on. It writes, *I could see your lamps*, and she looks at that as if it had been put there by some other person, and she scratches it out until the paper tears. “I’ll need to know what I’m supposed to have DONE,” says Wan’er. “Go and see Mo Qing. They’ll all have been up there asking him~”`,
          },
          {
            label: "Haul it up. Now. “Twelve.”",
            tone: "demon",
            reply: `The rope’s warm from somebody’s hands already. Up it goes, through the hole, and the light comes flooding down over nine rows of empty seats. For a moment there’s only the river. Then, a long way over, a dog barks; and a door goes; and there are voices, and what might be a trestle being dragged across cobbles. You look round at Wan’er. She’s mouthing something. She’s counting the lanterns. “It’s for the SCANDAL,” she says, when she catches you. “I live for it. Get along to Mo Qing, darling, and see if I’ve ended the world~”`,
          },
        ],
      },
      {
        who: "moqing",
        place: { art: "halls/spirit_vein_3", name: "The star-platform, on the ridge" },
        wait: "He has prophesied, and it’s come true",
        pages: [
          `“Is that you, young master? Sit down. Something terrible’s happened. I was RIGHT.” Mo Qing’s cushion is on the floor, and he’s beside it. “A Miss Pei came, in the fourth month. She’d a cold. She asked me what the heavens had in store. I’d nothing on! I’d a pan of milk on the stove! I said the first thing that came. I said, ‘*There will be a second moon, madam, and it will smell of fish.*’” He grips your arm. “She’s written to say thank you.”`,
          {
            by: 0,
            say: [
              `You tell him all of it: the hole in the roof, and the fish glue, and the tables in the street. He’d stopped rocking at the glue. By the tables he’s got both hands over his mouth. “A lady hauls it up,” he says, muffled, “so that they’ll have their supper? And she says that it’s for *vanity*? Oh, brother. I’ve foretold comets that weren’t half so good.” He takes his hands away. “I can’t see it, of course,” says Mo Qing. “What’s it like?”`,
              `You tell him about the hole in the roof, and the fish glue, and a letter that got scratched out. He’d stopped rocking at the glue. “What did it say, before she scratched it?” You tell him that, as well. He sits and holds on to his beard. “‘I could see your lamps,’” says Mo Qing. “I’ve waited for seven hundred years for something up there to say that to somebody. I can’t see it, of course,” he adds. “What’s it like?”`,
              `You tell him about the hole in the roof, and the fish glue, and how you put it up yourself, last night, for a twelfth. He’d stopped rocking at the glue. “I HEARD it!” cries Mo Qing. “I heard a table! I said to the owl, that’s a table, there’s company somewhere! And that was you, with a rope?” He’s thumping you on the back. “I can’t see it, of course,” he says, when he’s got his breath. “What’s it like?”`,
            ],
          },
        ],
        ask: "He’s got his face turned up to you, with the blindfold crooked. “The other one’s been described to me so often,” says Mo Qing. “Nobody ever tells you anything new about it. Go on. Tell me about this one.”",
        answers: [
          {
            label: "“It wobbles when it comes up.”",
            tone: "righteous",
            reply: `“It WOBBLES,” breathes Mo Qing. As if somebody were carrying it up a ladder, you say, and minding the paint. He holds out his arms, and you put your own under them, and the two of you raise a moon between you, very slowly, off the floor of the platform. He’s got his tongue between his teeth. “There,” he says. He keeps it there. “Oh, that’s heavy.” Presently he lets it down. “We’ll have to tell Xing Lan. I had her for a pupil. She’ll have noticed, they do the real one from up there. Be gentle with her, brother. She’ll want TWO.”`,
          },
          {
            label: "“From behind it’s all sticks and string.”",
            tone: "neutral",
            reply: `He’s delighted. He wants to know what knots. “I’ve always thought so,” says Mo Qing. “About the other. One hears it go over, you know, on a still night, and there’s a sort of a creak.” He tilts his head. You both listen. It isn’t up till ten. “I never liked to say so, in the profession.” He’s feeling round for his cushion, and he sits down, by and large, on it. “There’s the Court to think of. They keep the books on it. You ask young Xing Lan what they make of an extra eleven. She used to be my pupil. She’ll scream, brother. It’s nice.”`,
          },
          {
            label: "“Round. White. Bit like a cheese.”",
            tone: "demon",
            reply: `“That’s what they say about the OTHER one!” cries Mo Qing, bitterly let down. You let him have it for a while. Then you put his thumb against your sleeve, where some of it has come off, and he rubs it, and sniffs. “Fish,” he says. He does it again. His whole face goes up like a blind. “It *does* smell of fish! I was right about the FISH!” He won’t have the sleeve washed. “Go up to the Court, young master,” he says, when he’s fit to. “Tell Xing Lan. She’s my old pupil, and she’s got the other one to mind. Let her smell that.”`,
          },
        ],
      },
      {
        who: "xinglan",
        place: { art: "realmplaces/starfall_celestial_court_tower", name: "The tower where the moon is booked in" },
        wait: "The moon’s been in twice, by the book",
        pages: [
          `“THERE you are!” Xing Lan pulls you in by both hands. There’s a ledger open on the floor, as long as a boat, and in the middle of it a little old clerk is sitting with his head on his arms. “That’s Mr Hou. He writes down the moon. He’s written it down for sixty years, and it’s *never* been wrong, and somebody down there keeps putting in returns that say it was FULL. On the third! On the twenty-SIXTH! He thinks he’s been asleep.” She drops to her knees. “I thought that perhaps it had had a little one. Has it? Say that it has.”`,
          `You tell her. You have to stop twice, for the noise. Mr Hou has raised his head. “*Paper?*” he says, with a wild hope. And then she’s quiet, with her chin on the ledger; she’s run her finger down the column, to a place where there’s nothing. “Look,” says Xing Lan. “It’s got three nights off. Every month. I never knew that. I’ve got the whole sky, and I never once looked to see what it’s like *underneath* when it’s dark.” There’s a word there in the margin, very small, in sixty years of Mr Hou’s good hand. It says, *Absent.* It says it every time.`,
        ],
        ask: "“They’ve asked me to forbid it,” she says. “I’ve got a seal, and it’s ENORMOUS.” She looks up at you, through her hair. “I don’t want to. What can I do that isn’t that?”",
        answers: [
          {
            label: "“There’s a gap in your book. Fill it.”",
            tone: "righteous",
            reply: `She gives the pen to Mr Hou. It’s only right. He wipes it for some time, and finds the first of the empty places, and over *Absent* he puts, in his good small hand, *Spare on duty.* He looks at that. He goes and does the next one. “It’s got a FRIEND,” says Xing Lan, with both fists against her mouth. “It’s been going off every month, and thinking, oh dear, they’ll all be in the dark; and now it can just GO.” She’s hunting for the seal. “Take this to Wan’er! She’s got to sign for it! Tell her that it’s a proper POST!”`,
          },
          {
            label: "“Come and see it. Then decide.”",
            tone: "neutral",
            reply: `She’s never been off the Stair on a working night. She puts a cloak on, over the stars, and it goes on shining through at the seams. You lie on your fronts at the edge of a cloud, the three of you, for Mr Hou has come. Down there it’s all black; and there’s a creak; and up it comes, over the roof, askew, about as big as a plum. It stops. Somebody straightens it. “*Oh*,” says Xing Lan. Mr Hou’s feeling for his handkerchief. “It’s doing its BEST,” he says. She has the ledger sent for. “Go and tell Wan’er it’s hired,” she tells you, not looking round.`,
          },
          {
            label: "“Seal the paper one. It’s a moon now.”",
            tone: "demon",
            reply: `“Can I DO that?” She looks round for Elder Gan. He’s at lunch. She has it out of the box in both arms; it’s the seal they use for comets; and she breathes on it, and brings it down in the margin with a noise that puts out the candles. *MOON (2),* it says, in light, all over the ceiling as well. “I’ve made a MOON,” says Xing Lan. She’s gone quite pale. She begins to laugh. Mr Hou has got under the table. “I’ve never made anything! Go and tell Wan’er! She’s got to polish it! Tell her that it’s got *Thursdays*!”`,
          },
        ],
      },
      {
        who: "waner",
        place: { art: "cities/willow_ferry", name: "Row six, after dark" },
        wait: "She’s turned the letter over at last",
        rest: 4,
        pages: [
          {
            by: 2,
            say: [
              `You’ve got it in your sleeve, with a comet on it: *Spare on duty, three nights in the month.* She doesn’t take it. She doesn’t even say anything about her saint. She’s sitting in row six, with her feet on the ground, and there’s a stranger next to her: a thin old woman in a good hat, with a calendar on her lap. “This is Miss Pei,” says Wan’er. “She’s come about the moon.” And she holds out the letter to you. She’s holding it with the other side up.`,
              `You tell her that it’s hired, that Heaven’s Daughter lay on her stomach to see it, and a clerk cried. She doesn’t laugh. She doesn’t even say anything about her saint. She’s sitting in row six, with her feet on the ground, and there’s a stranger next to her: a thin old woman in a good hat, with a calendar on her lap. “This is Miss Pei,” says Wan’er. “She’s come about the moon.” And she holds out the letter to you. She’s holding it with the other side up.`,
              `You tell her that it’s official. It’s Moon, brackets, two. It’s got Thursdays. She ought to be on the floor. She doesn’t even say anything about her saint. She’s sitting in row six, with her feet on the ground, and there’s a stranger next to her: a thin old woman in a good hat, with a calendar on her lap. “This is Miss Pei,” says Wan’er. “She’s come about the moon.” And she holds out the letter to you. She’s holding it with the other side up.`,
            ],
          },
          `*I knew it for paper on the second night,* it says. *I have an excellent glass. I put it in regardless. I am seventy-four, and live alone, and I am not a person whom people think to ask. But when it is full it is the custom that nobody eats indoors. I have been asked eleven times. Madam, on the ninth of this month I put on my hat, and it did not come up. I require to know if it is ill.*\n\n“I’d a cold,” says Wan’er. It’s hardly any voice at all. “I stopped in bed, darling. I thought, who’d ever notice?”`,
        ],
        ask: "There’s a man at the door with a ladder, come at last to mend the roof. “He’ll shut it in,” says Wan’er. She’s got hold of Miss Pei’s sleeve. “It’ll want a mast. Somewhere that they can see it from the Hollow. {name}, where?”",
        answers: [
          {
            label: "“Over my Gate. It’ll light the road, too.”",
            tone: "righteous",
            reply: `You carry it up on a hay cart, under a sheet, with Miss Pei on the box. Everybody that you pass takes his hat off, and couldn’t tell you why. It goes up at the first dark of the month, from a ship’s mast by the Mountain Gate. It wobbles. You’re all holding your breath; and a very long way down, over the water, there’s a bark, and a door, and then lights, one at a time, all along a street. Wan’er’s counting. “They’re out,” she says. “They’re OUT, look, that’s the singer!” She rounds on Miss Pei. “What are you doing HERE? You’ll miss the soup!”`,
          },
          {
            label: "“On the herb terrace. The beans can get used to it.”",
            tone: "neutral",
            reply: `It takes nine of you to get it up there, and Miss Pei to tell you all where north is. The beans are given notice. On the first dark night in the month you put your back into it, and up it goes over the marrows, not quite straight; and there’s nothing, and nothing; and then, tiny, on the far side of the river, somebody’s carrying out a lamp. “Seventh door,” says Miss Pei, who’s brought her glass. “That’s the Dungs. They’re laying a place.” She counts along. The glass begins to shake. “That’s mine,” says Miss Pei. “They’ve put out my CHAIR.”`,
          },
          {
            label: "“On your own balcony. You’ll never dare miss it.”",
            tone: "demon",
            reply: `“At the *Pavilion*? Where people can see me being...” She can’t say the word. Miss Pei says it for her. It’s “reliable”. Wan’er shuts her eyes. It’s up by the next dark of the month, on a pole, over the best-kept roof on the mountain, and she’s hauling on the rope in full paint with a shawl over her head. There’s a bark, across the river. There are lamps. “I’ll be RUINED,” says Ye Wan’er. “I’ll be known for it.” She leans out as far as she can go. “Is he singing yet? Shh. Be quiet, all of you. I can’t hear if he’s singing~”`,
          },
        ],
      },
    ],
    mark: {
      at: ["grand_gate", "herb_terrace", "jade_pavilion"],
      name: "The Spare Moon",
      glyph: "月",
      look: [
        `A paper moon, bigger than a cartwheel, on a mast with a rope. It goes up on the three dark nights of the month, and when it’s overcast.`,
        {
          by: 3,
          say: [
            `It’s run up over the Mountain Gate. Carters on the river road tell the date by it, and are invariably wrong.`,
            `It’s run up over the herb terrace. The beans have come round to it, and lean both ways.`,
            `It’s run up from a balcony of the Jade Pavilion. The lady who does it would like it known that it’s for the look of the thing.`,
          ],
        },
        {
          by: 2,
          say: [
            `There’s a slip pinned to the mast from the Celestial Court. *Spare. On duty when the other’s off.*`,
            `Heaven’s Daughter has a hole in the clouds that she keeps swept, just over it.`,
            `On the back, in light, is a seal as big as a door: *MOON (2)*. It keeps people awake.`,
          ],
        },
      ],
      seen: [
        { who: ["waner"], line: `Ye Wan’er’s on the rope in somebody else’s hat, with a scarf over her face. She’s only passing, she says. She’s been only passing for three quarters of an hour, and she’s got blisters.` },
        { who: ["moqing", "xiuyin"], line: `Mo Qing has asked to be told when it’s up. Xiu Yin tells him. “How’s it looking?” he says. She takes some time over that. “Precise term,” says Xiu Yin, “pleased.” He lifts his face to where it is.` },
        { who: ["yingxue"], line: `Ying Xue doesn’t hold with it. There’s a moon, and there’s that. But the pup sat down in front of it tonight, and put his head back, and she’s crouching beside him. “Go on, then,” she says. “It won’t mind.”` },
        { who: ["qingcheng"], line: `There’s been a report that Cloudpeak has a second moon, and is massing. Gu Qingcheng’s standing under it with the paper in her hand. “Let them think so,” she says. She stays for a bit, since she’s there.` },
        { who: ["xinglan"], by: [2, 1], line: `Overhead there’s one hole in the cloud, perfectly round, with somebody’s hair hanging down out of it. “A bit to the LEFT!” calls a voice, from a very great height. Whoever’s on the rope moves it a bit to the left.` },
        { who: ["yaoling", "waner"], by: [3, 1], line: `“They think it’s Tuesday!” says Yao Ling. She’s going along the beans with her hands cupped round each one. Wan’er’s sitting on the wall, looking out over the river. “So it is, darling,” she says. “Somewhere~”` },
      ],
      art: "A huge round paper-and-bamboo moon, larger than a cartwheel, faced with ground shell that glows softly, hung a little crooked from a ship's mast with a coiled rope at its foot, above a dark mountainside on a moonless starry night; far below across a black river a tiny hamlet street with trestle tables set out and lanterns being lit one by one. No people.",
    },
    ends: [
      "The people of Reed Hollow had eleven full moons in a season, and entered every one. They were Ye Wan’er’s. The Sovereign had it hung over the Mountain Gate, for nights when the other can’t come, and no one in the Hollow has eaten indoors by the dark of the moon since.",
      "The people of Reed Hollow had eleven full moons in a season, and entered every one. They were Ye Wan’er’s. The Sovereign gave it a mast among the beans, and Miss Pei, who keeps the calendar, has been given a chair at the Dungs’.",
      "The people of Reed Hollow had eleven full moons in a season, and entered every one. They were Ye Wan’er’s. She puts it up now from her own balcony, and has been publicly described as reliable. She means to sue.",
    ],
    later: [
      {
        who: "waner",
        talk: {
          id: "waner_ti_moon",
          line: `I was at Reed Hollow last night. On business. I’d a moustache. *She sips.* They sat me down next to Miss Pei, and gave me the fish, and she never looked at me once, my saint. She said, “You’ve got it a little low this month, sir.”`,
          replies: [
            { say: "Did you hear the singer?", back: `He’s DREADFUL. *She’s hugging her knees.* I’ve got him opening in the spring. He doesn’t know yet. He thinks that I’m in timber~` },
            { say: "You’re reliable, my dear.", back: `You take that back. *She’s gone red right down to the collar.* I’ve a REPUTATION. I missed one, I’ll have you know, on the ninth. I’ve got that to look back on.` },
          ],
        },
      },
      {
        who: "moqing",
        talk: {
          id: "moqing_ti_moon",
          line: `They’re all coming for one now, brother. It’s the fish that did it. There was a man on Tuesday who wanted to know about his turnips. I said that they’d be visited by a duchess. I’d only a kettle on. *He clutches the table.* What if they ARE?`,
          replies: [
            { say: "Then he’ll want to sweep the path.", back: `That’s what I told him! He went off home, and he’s done the gate as well. *He’s nodding.* I think that it’s the best one I’ve given. Whether she comes or not, he’s got a gate.` },
            { say: "How was the last dark night?", back: `We went out on the platform, the owl and I. I had it told to me. It got stuck, half-way, and somebody swore. *He turns up his face, remembering.* You don’t get that with the other one.` },
          ],
        },
      },
      {
        who: "xinglan",
        talk: {
          id: "xinglan_ti_moon",
          line: `Mr Hou’s taken a HOLIDAY! He’s never had one! He said, if the moon could, he didn’t see why not. He’s gone to Reed Hollow. He’s sent me a drawing of a FISH, {name}, with an arrow, and it says, “Lunch”.`,
          replies: [
            { say: "Who’s writing down the moon?", back: `ME! *There’s ink on her nose.* I put “lovely” every night. It’s meant to be a number. Elder Gan came to look, and he read back over a whole month of it, and he said that it was hard to fault.` },
            { say: "He’ll be meeting Miss Pei.", back: `He HAS! They’re going over her figures. He says that she’s got the finest hand he’s ever seen, and she’s wrong about the third month. *She’s bouncing in the chair.* They’ve been arguing for four DAYS!` },
          ],
        },
      },
    ],
  },
];
