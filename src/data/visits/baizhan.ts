import type { VisitWords } from "./types";

// Bai Zhan when you go to him: still holding a ladder nobody’s coming back for, choosing a ribbon as he’d choose a ford, and
// reading a romance to the horses with one thumb under the words. He’s learning, late, what a man does with his hands empty.
const YARD = { art: "halls/grand_gate_3", name: "The yard by the Mountain Gate" };
const LADDER = { art: "halls/spirit_kitchen_3", name: "Behind the bakehouse" };
const RIBBONS = { art: "cities/qingyun_market", name: "The ribbon stall" };
const STABLE = { art: "halls/grand_gate_3", name: "The far end of the stable" };
const WALL = { art: "halls/grand_gate_3", name: "The east wall, second watch" };

export const VISIT_BAIZHAN: VisitWords = {
  id: "baizhan",
  home: YARD,
  hello: {
    morning: [
      "Captain. Mind the bucket. No, the other bucket.",
      "Morning. You’ve got your boots on the right feet. That’s half of it done.",
      "You’re up. Good. There’s an egg in it for you, if the hen’s in a mood to be reasonable.",
    ],
    day: [
      "Captain. Pull up a crate. That one’s got nails in, so sit a bit forward.",
      "Heard you on the gravel. Put a second cup out. It wasn’t for anybody else, before you ask.",
      "Good. You’re here. Hold this end. *Nod.* No, there’s nothing to it, I just wanted a rest.",
      "Dry for the time of year. That’s all the news. The rest’s mostly rope.",
    ],
    night: [
      "Can’t sleep either? Come on, then. There’s a warm end to this bench.",
      "Gate’s shut, dog’s in, fire’s got an hour. You’ve timed that well.",
      "Thought that’d be you. The horses didn’t look up.",
    ],
  },
  back: ["Back already. *Nod.* I’ll leave the cup out, then. Saves washing it.", "Forgot your hat, did you? You didn’t have a hat. Well. Sit down anyhow."],
  scenes: [
    {
      id: "baizhan_vs_ladder",
      place: LADDER,
      hour: "day",
      find: "Bai Zhan’s holding a ladder. It’s leaning on the back wall of the bakehouse; he has got both hands on it, and one boot on the bottom rung. You look up. There’s nobody there. “Captain,” he says. “Dou wanted it steadied. Said he’d be a minute.” You ask when that was. He has a look at the shadows. “Bit after breakfast.” It’s nearly three. There’s a bun going stale on the wall, just out of his reach. As it happens, you’ve seen Dou. He was on the noon wagon to Willow Ferry. He was waving. “He’ll have been held up,” says Bai Zhan, and takes a fresh grip.",
      answers: [
        {
          label: "Take the other side of the ladder.",
          tone: "righteous",
          reply: "*Nod.* He shifts over, to give you the good footing. It’s warm by the wall. You can smell tomorrow’s bread. You break the bun in two, and he has his half out of your hand, so as not to let go. A cat goes up, stops at the top, looks at the view, and comes down again. “That’s somebody, then,” says Bai Zhan, quite satisfied. It’s dark when Dou comes pelting round the corner without his hat. He’s run from the ford. He sees the two of you. He opens his mouth, and nothing comes. “You said a minute,” Bai Zhan tells him kindly. “Up you go. Watch the fourth one.”",
          later: "Dou came and held a ladder for me. I wasn’t using it. He stood there till supper. *Nod.* I didn’t say anything. It’s how you pay for a ladder.",
        },
        {
          label: "“What was he going up for?”",
          tone: "neutral",
          reply: "He thinks. “Never said.” It’s bothered him since about eleven, you can tell. So you go up. There’s a gutter with a nest in it, and a weathercock that’s stuck, pointing east. “Anything?” calls Bai Zhan. You say that you can see the whole road from here, right down to the ferry. You can see a cart on it. It’s coming back up fast, with one lad standing on the box. There’s a silence from the bottom. “Is he all right?” he says. “Is he sat down? He wants to sit down on that bend.” You tell him: he’s sat down. The ladder, which had started to tremble, stops.",
        },
        {
          label: "“Let go, Bai Zhan. That’s an order.”",
          tone: "demon",
          reply: "“Right, Captain.” He looks at his hands. One finger comes up. Then the one next to it. It takes a while; they’ve been there since breakfast. He’s got as far as the left thumb. “What if he’s on it?” he says. You point out that you can both see he isn’t. “Aye. No.” He lets go. He steps back; and the ladder, which has only been waiting for its chance, slides gently along the wall and goes through the bakehouse window. There’s a scream, and a great deal of flour. You both listen to it. “There,” says Bai Zhan. He isn’t gloating. “That’s what it’d have done.”",
          later: "Mended the bakehouse window. The baker says there’s glass in the plaits. I told her you’d given an order. She says she’d like to see it in writing.",
        },
      ],
    },
    {
      id: "baizhan_vs_ribbon",
      place: RIBBONS,
      hour: "day",
      find: "There’s a queue at the ribbon stall, and it isn’t moving. At the front of it there’s a very large man in a leather coat. He’s got a carrot in one hand. “It’s for Miss Zhao,” says Bai Zhan, when he sees that it’s you. He’s sweating. “She said, get me a bit of green. She’s got a big meeting.” He nods at the counter. There are forty-one greens. The girl’s put her head down on her arms. “Went out this morning and had a look at what she’s wearing,” he says. “It’s like that.” He holds up the carrot by its top. “It was this. But it’s gone off a bit, since.”",
      answers: [
        {
          label: "“What does she need it for?”",
          tone: "righteous",
          reply: "“It’s the Salt Guild. There’s nine of them.” He lays the carrot down. “They talk over her. She’s got to look like she’s not noticed.” He’s forgotten the ribbons; he’s frowning at the road. “She pulls at her sleeve,” he says. “When it’s going badly. Just here. Nobody else sees.” So it isn’t a colour he wants after all, it’s something to hold on to. He takes the thick one with the corded edge. It’s dark as a pine. He tries it between his finger and thumb, twice, for grip. “That’ll take a fair pull,” says Bai Zhan. The girl’s lifted up her head. She won’t let him pay.",
          later: "Went well, Miss Zhao’s meeting. Eight of the nine signed. She’d the ribbon round her hand all day, the lad said. She’s sent it back to be ironed.",
        },
        {
          label: "Shut your eyes and point.",
          tone: "neutral",
          reply: "“You can’t do that,” says Bai Zhan. You’ve done it. The girl’s cut it before anybody can change his mind, and there’s a cheer from the queue. He looks at what he’s got. He looks at the carrot. It’s nothing like; it’s bright as a frog. All the way up the hill he carries it out in front of him in both hands. At the counting-house door he squares his shoulders. You hear a shriek. You hear somebody running down the stairs. “It’s REVOLTING!” cries Zhao Linyu, with joy. “They won’t look at anything else! They’ll sign ANYTHING!” He comes out. *Nod.* “She liked it,” he says, in wonder. “You’ve got a gift, Captain.”",
        },
        {
          label: "“We’ll take the forty-one.”",
          tone: "demon",
          reply: "The girl begins to cry. It’s the first money she’s taken since ten. You go up the hill with a crate between the two of you, and he keeps looking down into it like a man who’s been given a river. “She’ll say it’s waste,” says Bai Zhan. She does say so. She says it at some length. Then she’s quiet, and she lifts one out, and then another. For the rest of that week there’s green on the clerks, green on the gatepost, green round the neck of the yellow dog; and all four of the wagon horses go out on the Harbour run with bows on. “Wasn’t waste,” says Bai Zhan.",
          later: "Turnip won’t take her bow off. I tried. She’s let nobody else near it. I’ve a grey mare in green silk pulling cabbages, Captain, and she’s never been so polite.",
        },
      ],
    },
    {
      id: "baizhan_vs_reading",
      place: STABLE,
      find: "There’s a voice at the far end of the stable, very low, going along as a man goes over ice. “‘The... Marquis... seized... her... by the... wrist.’” A long breath. “‘Un. Hand me. She cried.’” Bai Zhan is on an upturned bucket with a small pink book held out at arm’s length. He’s got his thumb under the line. Every horse in the place has its head over the door. When he sees you he doesn’t hide it; there’s nowhere to put it. “Su Tang lent me it,” he says. “For practice. There’s two hundred pages.” *Nod* at the horses. “They want to know if he’s got her out of the tower. What’s that say, Captain? Is that ‘bosom’?”",
      answers: [
        {
          label: "Sit down. Let him find it himself.",
          tone: "righteous",
          reply: "He goes at it from the front, and then he tries it from behind. “Bo,” he says. “Boz.” You don’t help. You can see the word come up out of the page, like a post out of fog; and he turns dark red, right up to the hair. “It’s bosom,” says Bai Zhan. He reads the entire sentence again from the start, quite fast, and shuts the book on his thumb. “I got all of that,” he says. “I got it the first time.” It was the fifth. A nose comes down over his shoulder, and shoves. “All right,” he tells it. “All RIGHT.”",
          later: "Finished it. The book. He was her cousin all along. I’ve started again from the front, Captain. The grey says it’s different when you know.",
        },
        {
          label: "Do the voices. All of them.",
          tone: "neutral",
          reply: "You do the Marquis. You do him with a lisp. You do Lady Peach-Blossom at the top of the tower, with a horse blanket round your head; and Bai Zhan, who’s been told that he’s the narrator, has got the book up in front of his face, and it’s shaking. “‘Never!’” you cry. “‘Then,’” says the book, “‘he drew... his...’” There’s a pause while he makes sure. “‘...sword.’” The horses are enthralled. When the rope ladder breaks one of them screams. You turn round to take your bow, and there are eleven drivers sitting along the hay. Nobody knows how long they’ve been there. “Go on,” says Fat Gao, hoarsely. “What did she SAY?”",
          later: "The lads have asked for a chapter a night. I told them I’m slow. Gao said, ‘Good.’ He says that the other way it’s all over before you’ve got your boots off.",
        },
        {
          label: "“It says ‘bucket’.”",
          tone: "demon",
          reply: "He looks at the word. He looks at you. He’s a trusting sort of man. “‘He pressed her,’” says Bai Zhan, slowly, “‘to his... bucket.’” He turns over a page or two; and you see his lips go, and his finger, tapping along: *bucket, bucket, heaving bucket*. “They’re well off for buckets,” he says. His face is as straight as a plank. It’s a while before you see he’s known since the first one. He holds out for one more line, about the lady’s snowy bucket. Then there’s that bark, and he goes over backwards off his own, and the grey mare looks at the pair of you as if she’d expected better.",
        },
      ],
    },
    {
      id: "baizhan_vs_owl",
      place: WALL,
      hour: "night",
      find: "“Sh,” says Bai Zhan. He’s at the parapet with his hands cupped round his mouth. *Hoo,* he goes. *Hoo-hoo.* You wait. From a long way off, over in the dark by the north tower, something answers: *hoo*. He doesn’t turn round, but his ears have moved. “Three weeks,” he breathes. “Same one. Every night. I say it, and he says it back.” You’ve never seen him so pleased. *Hoo,* says the night. The trouble is that you’ve just come from the north tower. You passed a very big man there, with a shield on his back, who was leaning out with his hands cupped round his mouth. “There’s an owl,” Tie Shan had told you. “He’s lonely.”",
      answers: [
        {
          label: "Say nothing. Listen with him.",
          tone: "righteous",
          reply: "*Hoo-hoo.* The mist’s down in the valley and the stars are out. You find a dry bit of the wall. You’ve known sworn brothers who have said less to one another in thirty years. “He was late on Monday,” Bai Zhan murmurs. “I didn’t like it. I stopped up.” Then the far one says something new, with a wobble on the end, and he has to think about how to answer. He does it with great care. There’s a pause; you’d swear that it’s a contented one. “He’s settling,” says Bai Zhan. He puts half of his cloak on you, not looking. “I don’t know what we’re on about,” he says. “It’s nice, though.”",
          later: "Tie Shan was telling me at supper he’s got an owl. I said, that’s funny, so have I. We’re going to try and get them to meet.",
        },
        {
          label: "Hoot, from round the corner.",
          tone: "neutral",
          reply: "You go along as far as the stair and you give it everything. *Hoo.* There’s dead silence. Then from the east wall, hushed, and trembling: *hoo?* And from the north: *HOO?* You keep it up for a quarter of an hour. You’re a widow, you decide; you’ve come over from the next valley, and you’ve had a hard winter. By the time that you walk back to him, whistling, he’s holding on to the stone. “Two,” says Bai Zhan. “There’s TWO, Captain. She came from over there. He went ever so quiet. I think he likes her.” He wipes his eyes with the heel of his hand. “I told him to go on,” he says.",
          later: "She’s not been back. That other owl. He asks. I’ve told him there’s no hurry, she’ll be along. You look tired, Captain. You’ve got a bit of a throat.",
        },
        {
          label: "“Come on. Let’s go and see him.”",
          tone: "demon",
          reply: "He takes his boots off for it. The two of you go round the wall in your stockings, from shadow to shadow, with him holding you back by the belt every time a stone clicks. There’s the tower. There’s something on it, broad and dark, with its back to you. “He’s BIG,” whispers Bai Zhan. He cups his hands. *Hoo.* And Tie Shan turns round, with his own hands cupped, and his face all lit up. The three of you stand there. Somewhere down in the wood a real owl says something short. “Evening,” says Tie Shan, at last. “Evening,” says Bai Zhan. *Nod.* A long pause. “It was good, that wobble,” he says.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "baizhan_v_joke",
      ask: "How’s that joke of yours coming along?",
      line: "Better. It was too long. It had a priest in it. I’ve had it out on the road and I’ve taken off everything that rattled. *He clears his throat. He puts his hands on his knees.* Horse goes in an inn. Sits down. *You wait.* That’s it. That’s the joke.",
      replies: [
        { say: "What does the innkeeper say?", back: "He’s gone home. I took him out. *He thinks about it from the other side.* I told it to Han Feng. He looked at me for about a mile. Then he had to get down and hold on to the wagon. I don’t know what he saw." },
        { say: "Why does it sit down?", back: "*He looks at you as if you’d asked him why water’s wet.* It’s been stood up all day. ...You didn’t laugh. That’s all right. Dou cried. He said he hopes that it got something to eat.", later: "Been thinking about what you asked. Why he sits down. That’s two men now who’ve been upset. I’ve put a bowl of oats in. It’s not as funny, but I sleep better." },
      ],
    },
    {
      id: "baizhan_v_inn",
      after: "baizhan_v_joke",
      ask: "Have you told anyone else the joke?",
      line: "Told it to the Salt Guild. Miss Zhao had me up there to look large. It went quiet, and they were all looking at me. So I said it. ‘Horse goes in an inn. Sits down.’ *He rubs his jaw.* There’s a man called Qiu, he’s the head of it. He gave her three per cent.",
      replies: [
        { say: "Because he laughed?", back: "He never laughed. He went white. He thought that it was about him. *A slow, baffled shake of the head.* They’ve been trying to work it out ever since. Miss Zhao says I’m not to explain it. I said, there’s nothing to explain. She said, ‘Say it just like that.’" },
        { say: "You ought to tell it to the horses.", back: "I did. First thing. *He looks across at the stable, and lowers his voice.* Never got a sound. Then I’m going out with the lamp, and there’s this great sigh. All of them. I think it’s a bit near home.", later: "Went in this morning, Captain. The grey’s sat down. In the stall. Like a dog. Looking at me. *He’s barely holding on.* She’s had it off by heart. She was only waiting." },
      ],
    },
    {
      id: "baizhan_v_wave",
      ask: "What are you worst at, would you say?",
      line: "Waving. I can start. I don’t know when you stop. There’s a woman who lives out on the Salt Flats, Captain. She waved, so I waved. It’s nine miles, and there’s nothing on it. Not a tree. Neither of us wanted to be the first.",
      replies: [
        { say: "Nine miles?", back: "Changed arms at the halfway stone. *He works the shoulder.* I could still see her. She’d got a chair out. I go that way every month. We’ve neither of us ever said a word. I think she’s called Bo." },
        { say: "Just nod instead.", back: "She can’t see a nod at nine miles. I’ve thought about it. *Nod.* I’ve thought about a flag.", later: "Made a flag. For the Flats. You put it up when you’re done. I put mine up, Captain, and there was one on her roof already. Same red. She’d been sat there wanting to tell me." },
      ],
    },
    {
      id: "baizhan_v_toads",
      ask: "What’s the best thing you’ve ever done on a road?",
      line: "Toads. *He isn’t joking.* They cross at Mill Bend, first warm night of the year. Hundreds. They don’t look. So we stop. I had the Vault’s gold on, once, eleven wagons, and there was a buyer stood waiting in his good hat. I said, ‘There’s toads.’ We were there till morning.",
      replies: [
        { say: "What did Linyu say?", back: "She’d a page of figures. What it cost by the hour. She’d come out in the rain to read it me. Then one sat down on her shoe. *He holds his hand low, to show you how she stood.* She held up the lamp till four. She’s got it in the books. ‘Traffic.’" },
        { say: "Hundreds of them, by hand?", back: "Hats. You get six to a hat. You’ve got to face them the way they were going, or they get upset, and it’s all to do again. *He looks at his own great paw.* You hold them like you’re not. That’s the whole trick to it.", later: "It’s nearly warm enough. For the toads. The lads have started looking at the sky. Gao’s bought a bigger hat. You could come, Captain. Bring a hat." },
      ],
    },
    {
      id: "baizhan_v_crows",
      ask: "What was your first job?",
      line: "Scaring crows. I was six. Three coppers a week and a rattle. I was no good. They’d come down, and I thought, he looks cold, that one. So I gave him some bread. They told each other. *He looks up at the roof ridge, out of habit.* Farmer came out on the Friday. You couldn’t see the field.",
      replies: [
        { say: "Do they still come?", back: "*He tilts his head towards the gatehouse. There’s a crow on it. You’d taken it for part of the roof.* That’s not the same one. That’ll be his grandson. They pass it down. There’s been one on every road I was ever on. I thought at first it was bad luck." },
        { say: "Did you get your three coppers?", back: "I got the sack. An actual one. He said, ‘You can have the sack,’ so I took it home. My mam made trousers. *He gives it a moment, the way you’d let a cart settle.* They said BARLEY on the seat. I was nine before I could get anybody to tell me." },
      ],
    },
    {
      id: "baizhan_v_grandson",
      after: "baizhan_v_crows",
      by: 0,
      ask: "Does that crow have a name?",
      line: "Friday. They’re all Friday. He goes ahead of us. If he comes back quiet, it’s clear. If he comes back shouting, there’s somebody in the rocks. I’ve never told the lads how I know. They think that it’s experience.",
      replies: [
        { say: "Has he ever been wrong?", back: "Once. He shouted the place down. We’d the spears out, we went in both sides. It was a picnic. *He looks at the horizon.* There was an old couple with a pie. They’d been married fifty years. We’d to stand there and sing.", later: "Friday’s brought me a thing. Dropped it on my boot. It’s a button, Captain. It’s the one I lost at Mill Bend in the spring. So I’m not the only one with a tin." },
        { say: "Your secret’s safe with me.", back: "*Nod.* It’s only that they feel better if it’s me. *He breaks off a crust, puts it down by his heel, and goes on looking the other way. There’s a flap, and a hop.* So does he, I think. He doesn’t want it getting about that he works." },
      ],
    },
    {
      id: "baizhan_v_door",
      ask: "Is it true Ye Wan’er put you on the stage?",
      line: "I’m a door. It’s a big part. There’s five people come through me. I’ve to stand like this, and when she says ‘Alas,’ I open. *He shows you: he turns his whole body, slowly, on the good leg. It’s uncanny. You can practically hear the hinge.* I do that with my teeth.",
      replies: [
        { say: "That’s the best door I’ve ever seen.", back: "Is it? *He’s gone red to the ears.* I went round and I looked at a few. You’d think they’re all the same. The one in the library’s been sad a long time. I put a bit of that in, for the last act.", later: "It’s got a good notice. The play. ‘The door was very moving.’ Lady Ye read it out, and she threw a cup. Then she came over and she kissed the hinge." },
        { say: "What if you miss the ‘Alas’?", back: "I did. The first night. I was listening. She’d a good bit there about her mother. So she says it again. ‘ALAS.’ And I’d got something in my eye. She’d to climb in at the window. *Nod.* They clapped that." },
      ],
    },
    {
      id: "baizhan_v_brave",
      ask: "What makes a man brave, do you think?",
      line: "Somebody else being stupid. Usually on a Tuesday. *He sees that you want more than that.* You need a brave man at the ford on Friday because nobody looked at the rope on Tuesday. I’ve met heroes, Captain. Nice lads. I never met one yet who’d brought a spare rope.",
      replies: [
        { say: "I’ve been that sort of hero.", back: "*He looks at you sideways for a bit.* Aye. Well. You’ve got me now. *He hitches up his coat. There are four spare ropes round him, one over the other.* I’m not fat. Folk think I’m fat." },
        { say: "They don’t sing songs about rope.", back: "They ought. *And then, after some time, down in his boots, to the tune he uses for the horses:* It was a Tuesday... he had a look... it was all right... *He stops.* It wants a second verse. There’d not be anything in it.", later: "Got the second verse. For the rope song. ‘They all went home.’ Lads sing it going up the Fourth. It’s only got the two verses. It’s a long hill. They don’t seem to mind." },
      ],
    },
    {
      id: "baizhan_v_horse",
      ask: "Do the horses ever tell you things about me?",
      line: "*He’s caught out. He takes some time over a buckle.* You go in there. Late. You think there’s nobody. You talk to the grey. I don’t listen, Captain. I was up in the hay. I’d have had to walk past you to not listen. You told her you were tired, and then you told her not to tell me.",
      replies: [
        { say: "And did she?", back: "Never a word. She’s been stood on my foot since Wednesday, though. *He nods at a cushion on the ledge by the last stall, an old one, new stuffed.* That was there already. You just never saw it. It’s only been there since Thursday.", later: "The grey’s got two apples by her manger. One’s hers. I don’t know who the other one’s for. It gets eaten. *Nod.* I’m only telling you what’s there." },
        { say: "It was only a long day.", back: "*Nod.* That’s what you say to a man. You’d told her the rest. *He isn’t looking at you; he’s doing up a strap that’s already done up.* I’m not saying you have to. I’m saying I’m about the same size as a horse. And I don’t bite as much." },
      ],
    },
    {
      id: "baizhan_v_paper",
      ask: "Now you can read, what have you read?",
      line: "*It’s some time before he gets it out. It’s a square of army paper, soft as cloth.* My discharge. The sergeant read it out to me when I got it. ‘Unfit,’ he says. I’ve had it in my coat since. Last week I thought, I could look. *His thumb goes along.* It doesn’t say that. It says ‘With thanks’.",
      replies: [
        { say: "Why would he tell you that?", back: "Don’t know. I’ve gone round it a few times. *He folds the thing on its old lines.* I’d have gone back, if he’d said thanks. On that leg. I’d have asked to. He’d know that. I’d have been at the wall with the rest. He was a hard old beggar. He never could look at me." },
        { say: "Read me all of it.", back: "‘Trooper Bai Zhan. Four winters. With thanks.’ *It takes him a while, and he doesn’t skip any.* That’s all there is. It’s stamped. ‘Four winters.’ Somebody’d counted. *He blows his nose. It sets the dog off.* Ten years I’ve been walking about like a man with something on his back, Captain. It was only that." },
      ],
    },
    {
      id: "baizhan_v_sergeant",
      after: "baizhan_v_paper",
      ask: "Did you ever find that sergeant?",
      line: "Wrote to him. First letter I’ve sent to anybody I don’t work for. Took me four nights. I put, ‘I can read now.’ That’s all I put. I thought, he’ll know what that’s about, or he won’t. *He’s got an envelope. It’s much thumbed.* It came back with one line on.",
      replies: [
        { say: "What does it say?", back: "‘About time. How’s the leg?’ *He reads it to you as though it ran to several pages.* He’s in a cottage, up past the Salt Flats. He grows leeks. I’m going to drop off some twine. You’d go that way anyhow.", later: "Saw the sergeant. He’s shrunk. We did his leeks. When I was going, he says, ‘I was sorry about that, Bai.’ I said, ‘About what?’ He said, ‘Good lad.’" },
        { say: "You could tell him he saved you.", back: "He’d throw me out. *But he’s smoothing down the corner of it.* I thought I’d take him a pie. If it’s a big enough pie, he’ll work it out. He’ll say, ‘What’s this for?’ and I’ll say, ‘It’s a pie.’" },
      ],
    },
  ],
  favours: [
    {
      id: "baizhan_vf_robe",
      title: "Grand, for somebody small",
      glyph: "冠",
      ask: "Why are you carrying a sack of flour about?",
      asked: "“It’s seven pounds,” says Bai Zhan. He’s got it in the crook of his arm. He’s got a hand under its head.\n\nIt all comes out in pieces. Old Pei drives the fourth wagon; his girl’s had a girl. There’ll be a feast on the hundredth day. Someone stands up in the hall, in front of everybody, holds the baby, and says out loud what she’s called. “They’ve asked me,” he says. “I said, get a magistrate. They said no.” He shifts the flour on to his other arm. A little runs out. “They’re calling her Zhan.” He can’t look at you. “I’ve only got the coat, Captain. It’s had a mule die on it. She’ll be in red silk. She’ll look up, and it’ll be the first thing she ever sees that’s got my name on.”",
      answers: [
        { label: "“Red. And soft where her head goes.”", tone: "righteous", reply: "“Soft,” says Bai Zhan. He tries his own shoulder with his palm. It’s all strap and buckle, there. He frowns at it. “You’d want no pins,” he says. “Nothing she could get in her mouth.” He’s holding the flour up against his neck to see how it’d go, and swaying a bit, from the good foot to the bad one. He doesn’t know that he’s doing it. “Not too soft, though,” he says presently. “She’ll want to know there’s somebody in there.”" },
        { label: "“Put the road on it. All in gold.”", tone: "neutral", reply: "“What road?” “Yours. All of them.” He’s a long time over that. Then he puts the flour down, on a folded blanket, on its back, and he gets a stick, and starts to draw in the dust: the Seven Passes, the river at Willow Ferry, how the Salt Flats go. You’d take it for a pattern. “And Mill Bend,” he says. “With a toad.” He looks at it. “She could learn it off me,” says Bai Zhan. “When she’s bigger. I’d just have to stand there.”" },
        { label: "“Shoulders out to here. And a crown.”", tone: "demon", reply: "“I’m not a duke.” “She doesn’t know that.” You see it go in. He tries it, very slightly: chin up; elbows out. The crow on the gatehouse takes one look and leaves. “I’d frighten folk,” says Bai Zhan. You say, yes. Anybody who ever thought of being unkind to her would have a good look at what was holding her, and go and think about something else. He’s picked up the flour again. He looks down at it for some time. “How big a crown?” he says." },
      ],
      needs: [
        { kind: "resource", key: "flame_lily", qty: 10, use: "Red. It has to be lucky red" },
        { kind: "resource", key: "copper_ore", qty: 12, use: "Drawn fine, it’ll do for gold thread" },
        { kind: "resource", key: "heaven_jade", qty: 1, use: "For the cap. One bit, and a pin" },
      ],
      bring: "Take the flour off him first",
      made: [
        "He comes up the steps of the hall at noon, and forty drivers stop chewing.\n\nIt’s deep red, and it’s stiff with gold; there’s a jade cap on his head with a pin through it. He looks like something off a temple gate. He looks as if he’s about to have you all executed. That’s fear. Old Pei’s girl puts the baby in his arms, and he takes her as he’d take a full lamp over ice; and she turns her face into the place on his shoulder where you’d had them put the lambswool, under the brocade, where it doesn’t show. She sighs. She shuts her eyes. There’s a good loud speech all written out in his sleeve. He looks at the top of her head. “This is Zhan,” he whispers. “She’s asleep.”",
        "He comes up the steps of the hall at noon, and forty drivers stop chewing.\n\nIt’s deep red, down to the floor, and the gold goes all over it: up one sleeve, round the shoulder and away down the front, in loops and curls. He’s got a jade cap on. He looks like the wrath of heaven. “Very fine,” says somebody’s aunt. “What is it, dragons?” And then you hear Fat Gao. “That’s the FOURTH PASS,” he says. They’ve got up. They’re all round him with their bowls still in their hands, finding the ford, finding the inn. The baby’s wide awake. She has put out a fist and got hold of Mill Bend. “That’s right,” says Bai Zhan to her. “You start there.”",
        "He comes up the steps of the hall at noon, and forty drivers get to their feet without knowing why.\n\nHis shoulders come through the door some time before the rest of him. It’s blood red, it’s crusted with gold, the sleeves would do for sails, and there’s a jade crown on top, and beneath that a scowl which has stopped cavalry. A visiting tax inspector goes out by the window. Old Pei’s girl is five foot nothing. She walks straight up to it, and she puts the baby in its arms. And the baby looks up, and up. The whole hall holds its breath. She sees the crown. She sees the eyebrows. And she laughs, so hard that she gets hiccups. “This,” says Bai Zhan, in a voice they hear in the kitchens, “is ZHAN.”",
      ],
      thanks: [
        { label: "“Your turn to eat. I’ll hold her.”", tone: "righteous", reply: "“You’ve to keep a hand under...” “I know.” “She doesn’t like it if you...” “Bai Zhan.” He gives her up a finger at a time. Then he’s got two empty arms, and all that gold, and no notion where to put it. They sit him at the top of the table. Somebody fills his bowl. He keeps on looking over; you can see him counting her. “She’s got my ears,” he tells Old Pei’s girl, who’s no relation, and who says gravely that they’d noticed. By the third bowl he’s told the horse joke. She laughs at that, too." },
        { label: "“How does it feel?”", tone: "neutral", reply: "“Heavy,” says Bai Zhan. He’s come out on the steps for some air. The cap’s got a bit crooked. There’s milk down the brocade; he’s been told that it’ll sponge, and he says that he’d as soon it didn’t. “I’ve carried a lot of things,” he says. “You carry them, and then you hand them over, and somebody signs.” From inside there’s a small roar. It’s got a good carry to it. Every driver in the yard has looked round. *Nod.* “That’s me,” says Bai Zhan. “I’d better go in.”" },
        { label: "“Go on. Scowl at somebody.”", tone: "demon", reply: "“Who?” There’s the second cousin, who’s been saying it’s a lot of fuss for a girl. Bai Zhan goes and stands behind his chair. He doesn’t do anything. He just goes on being there, all of him, in the red, with the crown. The cousin’s voice gets lower. It stops. He looks round; he looks up. He puts eleven silver in the baby’s basket, and then his good belt, and then his hat. “Lovely little girl,” he says. “Isn’t she?” says Bai Zhan. He’s back beside you before he lets his breath go. “I LIKED that,” he says." },
      ],
      look: "court",
    },
    {
      id: "baizhan_vf_bed",
      title: "A bed that pushes back",
      glyph: "床",
      ask: "Why’s there dust on your pillow?",
      asked: "“It’s clean dust,” says Bai Zhan. It’s the best bed in the bunkhouse. Miss Zhao gave it him: goose down, a carved head, a silk quilt.\n\nIt’s made so tight that you could bounce a coin off it. On the floor beside it there’s a horse blanket. There’s a saddle at one end, with a dent in it the size of a head. He sees you see. “I do try,” he says. “I get in. It’s like lying on nothing. I lie there and wait to hit the bottom.” He’s straightened a corner that was straight. “Twelve years of ground. You get so that you want something to push back.” He rubs his neck. It clicks like a latch. “She asked me if I like it, Captain. I told her it’s the best night’s sleep I ever had. And it is. It’s just next to it.”",
      answers: [
        { label: "“Then we’ll build you a hard one.”", tone: "righteous", reply: "“Is that allowed?” You say that it’s his back. You get down on the floor by the saddle, and he gets down as well, and the two of you lie there and look up at the slats of the good one. “Boards,” says Bai Zhan after a bit. “With a side to it. So you know where you stop.” He feels along the floor with the flat of his hand. “And you’d want to see the door,” he says. “Not to watch it. Just so that it’s there.”" },
        { label: "“What about a wagon? Indoors.”", tone: "neutral", reply: "He opens his mouth, and shuts it. “With the tail up,” says Bai Zhan. “And a bit of canvas over.” You ask if he’d want wheels. “If it had springs,” he says, “and you leaned. It’d go. A bit. Like when they’re pulling, and somebody else has the reins.” He’s moved the quilt to see how much room there is. “I’ve never slept so well as I did in the back, when I was new,” he says. “Old Zhao drove. He sang.”" },
        { label: "“Make it big. The dog’s coming.”", tone: "demon", reply: "“Dog’s not allowed on the bed.” The yellow dog, who’s flat out upon the horse blanket, opens one eye. You say it’s for that reason you’re asking. A bed wants something in it, or it’s only furniture. “He kicks,” says Bai Zhan. He looks at the dog. “He’d have to have his own side.” Then you see that he’s pacing it out: himself, and the dog, and a bit over. “That’s for Friday,” he says gruffly. “If it’s wet.” It’s going to need a door in the wall." },
      ],
      needs: [
        { kind: "resource", key: "ravine_oak", qty: 8, use: "Boards. Hard ones, with a bit of say" },
        { kind: "resource", key: "yak_wool", qty: 6, use: "One layer. Two’d be showing off" },
        { kind: "resource", key: "beast_hide", qty: 4, use: "It has to smell of horse, or it’s no good" },
      ],
      bring: "Move the saddle, and start",
      made: [
        "It’s up by dusk. It’s oak, with a plank down each side and one blanket, and you’d not put a prisoner in it.\n\nBai Zhan walks all the way round. He pushes on it with his fist, and it pushes back. *Nod.* He takes his boots off and sets them side by side, and then he can’t think what comes after that. You say that you’ll just see to the lamp. He lies down as a man gets into a cold river. “It’s hard,” he says up to the rafters. He sounds as though he’d been told that somebody was home. “I’ll give it a minute, and I’ll get up and do the gate.” You turn the lamp down. You’ve got as far as the door. There’s a noise behind you like a saw in wet timber.",
        "It’s up by dusk. It takes up half the room. It’s got a tailboard, a hoop of canvas and four good iron springs, and the lads have painted a number on the side.\n\nHe climbs in over the back. You can hear him settling, in among the wool. “It’s not going anywhere,” says his voice. So you put your boot on the shaft, and lean. It creaks. It rolls, a hand’s breadth, and back again, slow, like something being drawn along by people who know the way. “Oh,” says the canvas. You keep it up. You’ve no voice for it, but you do what you can: twelve bolts of silk; nine sacks of rice. You haven’t got to the pears. An arm’s come down over the side, quite loose, with the hand open.",
        "It’s up by dusk. You could sleep a platoon in it. It’s all oak, it’s got sides like a manger, and there’s a small square hole through the wall, with a perch.\n\n“He’s that side,” says Bai Zhan. “I’m this side.” He draws the line with his finger. He gets in and lies to attention. The dog gets up. He goes round three times, he considers the matter, and falls over like a sack right across Bai Zhan’s chest. “That’s not...” says Bai Zhan. There’s a flap, and something black sidles in out of the rain and puts its head under its wing. Nobody says any more. It’s warm, and it stinks. You see him look up at the roof, and start to count who’s in; he gets to three.",
      ],
      thanks: [
        { label: "Do the gate for him.", tone: "righteous", reply: "It’s a cold night, with stars. You check the bar. You check it again, since he would, and walk along as far as the trough, and have a look at the horses. The grey asks where he is. “Asleep,” you tell her. She thinks about it. She blows down her nose. It goes along the row, from stall to stall. In the morning he comes out with straw in his hair and creases all down one side of his face, at ten o’clock, into full sun. He stands there. “It’s DAY,” says Bai Zhan." },
        { label: "“And what’ll you tell Linyu?”", tone: "neutral", reply: "He tells her. He goes up there in his cap and he says it standing: that he never slept in it, not once; he was next to it. You wait on the stairs. It’s gone very quiet in there. “You LIED to me,” you hear, “all this TIME, to be NICE?” Then nothing. Then a sort of honk. It turns out that she’s never cared for hers either. She sleeps in the armchair. The good bed’s gone to Dou, who can’t believe it; and he’s building a second hard one, narrower, with a shelf for an abacus." },
        { label: "Climb in. “Shove up.”", tone: "demon", reply: "“You’ve got a bed,” says Bai Zhan. “You’ve got a palace.” But he’s shoved up. It’s like lying on a road. It pushes back; he’s right, it’s a very odd sort of comfort. There’s a dog’s foot in your ear. You lie there, two grown men, looking up at the beams, and neither says anything until the lamp’s burned out. “Ke and me had the one bed,” he says in the dark. “He talked.” A bit later: “You can talk. If you want.” So you do. He’s asleep by the second sentence. You finish it anyhow." },
      ],
    },
  ],
  enough: [
    "That’s me out of words. *He turns out a pocket to show you. There’s a nail in it.* We could chuck something at something. I’ve got a bucket.",
    "Said it all, Captain. I’ve said more today than I did last winter. Sit there, if you like. Or we’ll have a game, and you can do the talking.",
    "Nothing else on the wagon. *Nod.* Come by tomorrow. Something’ll have fallen off something.",
  ],
  bye: ["Off you go, then. I’m not going to wave. You know why.", "Mind the gravel. It’s been raked. I don’t know why I bother.", "*Nod.* That’s for the road. Here’s another, for tomorrow.", "Right. I’ll keep your end of the bench."],
};
