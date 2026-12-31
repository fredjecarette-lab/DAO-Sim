import type { VisitWords } from "./types";

// Demoness Chi Lian when you go to her: three hundred years of making everybody come to her, and she’s generally up to something
// when they do.
const HALL = { art: "realmhall/crimson_lotus_gorge_hall", name: "The Hall of Rooted Lanterns" };

export const VISIT_CHILIAN: VisitWords = {
  id: "chilian",
  home: HALL,
  hello: {
    morning: [
      "Is it morning? Don’t say it so loudly. Come here and stand between me and the day.",
      "You’re up, you’re washed, and you’ve walked here. I don’t know whether to kiss you or have you looked at.",
      "I’ve got a duke at nine. Be my excuse, boy. Be a long one.",
    ],
    day: [
      "Well, look what’s wandered into my steam. Boots off. And don’t wring them out over the ambassador.",
      "There he is! I had a copper on you coming before noon, so either I’m out of pocket or my clock’s a liar.",
      "Sit down, sit down, that cushion’s been empty for days and it’s got ideas above its station.",
      "Go on, then, entertain me. I’ve heard nothing since breakfast but ‘cinnabar’.",
    ],
    night: [
      "They’ve all gone to bed, and I’ve got my feet up on a peace treaty. Pull up a clause.",
      "You came all the way down here in the dark. For the wine, I suppose. Say it’s for the wine, boy, I dare you.",
      "Shh. Listen. Not one person wants anything from me. Get in here and spoil it.",
    ],
  },
  back: [
    "I’d only just finished watching you go! I’d a good view, too. Turn round and do it again.",
    "What did you forget? It was me, wasn’t it. You left me lying about on a rock.",
  ],
  scenes: [
    {
      id: "chilian_vs_spring",
      place: { art: "realmplaces/crimson_lotus_gorge_truth_spring", name: "The Truth Spring, out of order" },
      hour: "day",
      find: "Captain Hong is standing in the Truth Spring up to his belt, in full lacquer, staring straight ahead of him. Chi Lian’s flat on her stomach on the rim, glaring at the water. “It’s broken,” she tells you. “It’s boiled liars for a thousand years, and now look. Again, Hong! Say another!” The captain clears his throat. “Her Magnificence,” he says, “is a patient and gentle lady.” There’s not a ripple. “You SEE?” cries Chi Lian. “I told him, tell it the biggest lies you can think of. He’s done nine! ‘Everybody’s fond of her.’ ‘She has a kind heart.’ And it just LIES there, boy, like soup!”",
      answers: [
        {
          label: "“It isn’t broken.”",
          tone: "righteous",
          reply: "“Of course it’s broken! He’s just told it that I...” She stops. You can see her go back along all nine of them, one after another, like a woman checking the locks. Captain Hong has found something to look at on the far wall. His ears are scarlet. The water’s so still that there’s a moth asleep on it. “Hong,” says Chi Lian in a queer voice, “get out of there. You’ll rust.” He wades out. She lets him get as far as the arch before she throws a towel at his head, extremely hard.",
          later: "Hong’s stopped looking me in the eye, ever since that business at the spring. He’s given me the best cushion twice. I don’t know how to fight it, boy.",
        },
        {
          label: "Wade in and try one of your own.",
          tone: "neutral",
          reply: "You get in next to him. “I only came about the cinnabar,” you say. It goes up like a dropped kettle. You get your legs out with nothing worse than a pair of merchant’s stockings, as far as the calf, and the captain lifts you on to the rim by your collar. It’s in perfect order. Nobody says so. Chi Lian has sat up. She’s looking at the water, and at Hong, and at the water, with her mouth a little open. “ALL nine?” she says at last. The captain says, “Hem.”",
          later: "How are your legs, boy? You’ve got my merchant’s stockings! I’ve told everybody you lied about cinnabar. I haven’t told them what it was you’d really come for.",
        },
        {
          label: "“Keep it quiet. Sell tickets.”",
          tone: "demon",
          reply: "By noon there’s a queue. Every merchant on the south bank wants to swear to something while the going’s good, and they’re paying in gold. The first of them gets in, beaming, and puts his hand on his heart. “My scales,” he begins, “have never once...” He clears the rim without touching it. When the steam has blown off there’s only a hat, going round. “It’s mended!” says Chi Lian, delighted. “When did it get mended?” Nobody answers her. She turns round slowly and looks at Captain Hong.",
          later: "I’ve still got that merchant’s hat. And I’ve worked it out, about the spring. It took me three days, boy. I went and hid in a cupboard.",
        },
      ],
    },
    {
      id: "chilian_vs_stone",
      place: { art: "realmplaces/crimson_lotus_gorge_rim_road", name: "The Waiting Stone" },
      find: "Every cart that comes to the Gorge must halt at the Waiting Stone until a cup of wine is sent up from the palace. There’s nothing on it today but the Demoness of the Crimson Lotus, with her chin on her fists. “Don’t ask,” says Chi Lian. “I wanted to know what it was LIKE. I’ve made people sit on this thing for centuries. So I told that new lieutenant at the gate, Fang, treat me the same as anyone.” She kicks the rock with her heel. “Five HOURS, boy! I can see her from here! She’s got the cup. She’s looking it up in the book, to see where I stand this year.”",
      answers: [
        {
          label: "Sit down and wait with her.",
          tone: "righteous",
          reply: "It’s a hard sort of rock, and it slopes. A carter who’s stuck behind her has some cold rice, and he divides it into three. He’s been coming here for thirty years. He shows her where the good hollow is, and how you put your hat on your knee to keep the glare off. “You get to thinking,” he says. “That’s the worst of it.” She doesn’t tell him who she is. When the cup comes, at sunset, she holds it for a minute; then she gives it to him, and shoves over to wait for the next one.",
          later: "I’ve had an awning put up over the Waiting Stone. And a bench. I told them that it’s so I can see who’s fidgeting. The carter says it’s a very good bench.",
        },
        {
          label: "Go down and have a word at the gate.",
          tone: "neutral",
          reply: "Lieutenant Fang is twenty-two, and has a pen behind each ear. “Name,” she says. You tell her that you’re the lord of Cloudpeak. She turns up the page. “It says here that you never wait, my lord. There isn’t a reason given. It’s just underlined.” She turns the book round to show you, and it’s been underlined four times, in red. You look at that for a bit. You ask what it’s got under Chi Lian. “Nobody’s ever filled it in,” says the lieutenant. She thinks, and dips her pen. “Shall I put ‘same as him’?”",
        },
        {
          label: "“There’s a way in over the kitchens.”",
          tone: "demon",
          reply: "“Break into my OWN...” She’s off the rock before she’s finished saying it. It’s forty feet down on somebody’s bean trellis. She goes first, and tells you afterwards that you’ve a lovely view from there; you’d noticed. You come in through the pantry window, on top of a cheese, and she’s got one leg still over the sill when a lamp’s uncovered. “Five hours and ten minutes,” says Lieutenant Fang. She’s holding a cup of wine. “It was on its way up, Your Magnificence. You’ll have to go back and start again.”",
          later: "I’ve doubled that lieutenant’s pay. Fang. She thanked me, and asked if I’d got it in writing. I think I’m frightened of her, boy. It’s marvellous.",
        },
      ],
    },
    {
      id: "chilian_vs_sorry",
      place: { art: "realmhall/crimson_lotus_gorge_hall", name: "The hall, long after hours" },
      hour: "night",
      find: "There’s one lantern lit in the great cavern, and the Demoness of the Gorge is under it, up to her knees in the water, talking to a bolster. She’s propped it on the petitioners’ step, with a tea towel round its head. “I’m s...” she tells it. She shakes out her shoulders and tries again. “Widow Gan, I’m s... I’m SURROUNDED BY IDIOTS!” It echoes. She sees you, and shuts her eyes. “I called my head laundress a blind old bat,” she says. “In front of everybody. Over a sash. She hadn’t lost it. I was SITTING on it, boy. And I’ve never said the other thing. I don’t think it goes through my mouth.”",
      answers: [
        {
          label: "Take the towel. Be Widow Gan.",
          tone: "righteous",
          reply: "You move the bolster over, and tie the towel under your chin, and fold your arms. Chi Lian looks at you. It ought to be funny; you’d both been counting on that. “Forty-four years,” you say. “I’ve got up at three in the morning for you for forty-four years.” Her face changes. “I know,” she says. “I hear the pump.” And then it’s out, quite quietly, all one word, like something that’s been dropped down a well; she claps a hand to her mouth to see if she’s still got her teeth. “Do it again, quick,” says Chi Lian, “before it heals up.”",
          later: "I did it. Widow Gan. I said the word. She said, “Lift your arm, dear, you’ve a thread hanging,” and bit it off. Was that a yes? I’ve had it embroidered, the arm.",
        },
        {
          label: "“Why not say it to the sash?”",
          tone: "neutral",
          reply: "“To the...” But she’s got it round her waist, and she looks down. She gathers up the end of it. “I’m sorry,” she tells it, straight off, as easy as spitting out a pip. She stares at you. “I’m sorry I sat on you! I’m sorry I shouted!” She’s wading up and down with it now, getting louder. “I’m sorry she cried! I didn’t know that she’d...” There’s a sniff from over by the arch. It’s a small old woman in clogs, with an armful of towels. “I only came for the lamp-cloths,” says Widow Gan. “Don’t mind me, ducky. You go on.”",
          later: "Widow Gan’s told the whole wash-house. They’ve all been in, one by one, with things that I might like to say sorry to. There was a kettle, boy. I’d no idea what I’d done to the kettle.",
        },
        {
          label: "“You’re a queen. Give her a hill.”",
          tone: "demon",
          reply: "“I DID! I gave her one this afternoon! She sent it back!” She drops down on the step beside the bolster and puts her arm round its neck. “She said, ‘What’d I want with a hill, at my knees?’” You ask what a laundress does want, at her knees. Chi Lian starts to say something clever. Then she gets up and goes out, with her skirts dripping. When you find her she’s in the wash-house at three in the morning, alone in the steam, and she’s been at that pump for some time. All forty tubs are full. She’s warming the last one with her feet.",
        },
      ],
    },
    {
      id: "chilian_vs_salt",
      place: { art: "realmplaces/crimson_lotus_gorge_rim_road", name: "The Willow Knife gate" },
      hour: "day",
      find: "“It’s in the treaty,” says Chi Lian, out of the corner of her mouth. “I’d forgotten. If they’re late with the tribute, they’ve got to send me a son.” They’ve sent her one. He’s standing in the road by himself, next to a trunk. He’d be about seven, and somebody has wetted his hair down. He makes her a perfect bow. “I’m the hostage, Your Dreadfulness,” he says. “I’m called Liu Bao. Father says I’m to be brave, and not to struggle.” He holds something out in both hands. It’s a twist of paper. “I’ve brought my own salt,” says the boy. Chi Lian turns round and looks at you in absolute horror.",
      answers: [
        {
          label: "Ask him what he likes for supper.",
          tone: "righteous",
          reply: "You get down on your heels to do it. Liu Bao considers. “Do you mean before?” he says. “INSTEAD,” says Chi Lian hoarsely. It turns out to be noodles, the flat ones, and no green bits. He has three bowls; she sits across the table and watches each one go down. Towards the end he slides over the twist of salt. “You can still have it,” he tells her. “For your egg.” She puts it on her egg. She writes his father a letter that takes the varnish off the desk, and reads him out the best bits, with the voices, until he’s asleep on the trunk.",
          later: "Liu Bao’s gone home. He bowed to me at the gate, boy, and then he ran back and bit me on the arm. He said, “There. Now we’re even.” I’ve been showing people the mark.",
        },
        {
          label: "“Which end does one start with?”",
          tone: "neutral",
          reply: "“The feet,” says Chi Lian at once, and walks round him. “You leave the head, for manners.” Liu Bao’s eyes are enormous. Then they narrow. “You’d have to take my boots off,” he says. “They’ve got nails in.” “I like the nails.” “You’ll get indigestion.” “I’ve HAD indigestion. I had a bishop.” There’s a very small snort. He gets the better of it, but he has seen her mouth twitch, and she’s seen his; and he picks up one end of the trunk, and waits for you to take the other. “She doesn’t really, does she?” he asks you, on the way down.",
          later: "I’ve had a letter from Liu Bao. He’s asked if he can be the hostage again next year. He says he’s been practising being late.",
        },
        {
          label: "“A hostage writes his own ransom.”",
          tone: "demon",
          reply: "She gives him her throne to write it on, and the good red ink. “What do you want?” says Chi Lian. “It’s your ransom, boy. Make it HURT.” He has his tongue between his teeth for an hour. “‘Dear Father,’” he reads out. “‘I am in the cluches of the Demones. She wants a pony. It is to live at our house. She says no more sums. She says you have to come up at bed time your self and not send Nurse.’” Nobody speaks for a moment. Chi Lian takes the brush from him, and underlines that last bit until the paper tears.",
          later: "The Willow Knife paid up. The pony, the sums, the lot. Their master goes up every night, his wife says. He does the voices, boy. He’s dreadful at them.",
        },
      ],
    },
    {
      id: "chilian_vs_shaft",
      place: { art: "realmplaces/crimson_lotus_gorge_shafts", name: "Number nine, the empty one" },
      find: "There’s a queue at number nine shaft, which has had nothing in it for eighty years. An old man at the front takes off his cap, leans over the hole, and bellows, “IT WAS ME THAT SAT ON THE CAKE!” He listens to it go all the way down. Then he puts on his cap again and walks off, ten years younger. “It’s for things you can’t say,” murmurs a voice in your ear. Chi Lian’s in the line, with a shawl on, behind a woman with a baby. “First day of the month. Nobody listens. That’s the rule. You look at the sky and think about soup.” There are three in front of her. She’s chewing her thumbnail.",
      answers: [
        {
          label: "Look at the sky. Think about soup.",
          tone: "righteous",
          reply: "You’re good at it. You think about leeks. She’s a long while over the hole, and it takes her two tries to get the breath in; and what goes down it isn’t a bellow at all, it’s hardly more than you’d say across a pillow. You think about barley. When she comes back her eyes are wet, and she has a spring in her step. “Well?” says Chi Lian. “What did you hear?” “Barley,” you tell her. She takes your arm. She holds on to it a good deal tighter than the path calls for.",
          later: "You didn’t ask me. About number nine. It’s been a week, boy, and you’ve never asked, and it’s driving me out of my MIND. Good. Don’t.",
        },
        {
          label: "Go first. Shout something true.",
          tone: "neutral",
          reply: "You hadn’t known that you’d got one. It comes up from somewhere about the knees, and it’s short, and you hear it knocking from side to side on its way down. Nobody has turned a hair. The woman with the baby is studying a cloud. When you step back from the edge you feel as if somebody’s taken a pack off you. Chi Lian has got her fingers in her ears, as far as they’ll go. She’s also gone as red as the rock. “Leeks,” she tells you firmly. “I was thinking about leeks. What a PERSONAL sort of leek.”",
          later: "I keep thinking about that thing I didn’t hear you shout. Down number nine. I was thinking about it in council, boy, and I agreed to a bridge.",
        },
        {
          label: "Get below, and answer her.",
          tone: "demon",
          reply: "There’s a ladder, and a ledge. You’ve hardly got your feet on it when her voice comes down past you like a dropped piano of brass. “I ATE HONG’S BIRTHDAY FISH AND I BLAMED THE SWANS!” You let it die away. Then you put your hands round your mouth. “WE KNOW,” you say, in the voice of the deep earth. There’s a shriek overhead. There’s a silence. “...Do the swans know?” calls the Demoness, rather small. By nightfall there’s a queue right back to the rope-way. They’ve all heard that number nine’s started giving advice.",
          later: "I know that it was you down number nine. I’ve known since Tuesday. I went back and asked it whether I’m beautiful, and all I got was a BAT.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "chilian_v_insult",
      ask: "What’s the best insult you ever had?",
      line: "‘A kettle in a crown.’ *She lays it out like a jewel on a cloth.* Old Abbot Du, of the Bronze Bell, across eleven yards of negotiating table. The whole room went for its swords. And I thought, well, that’s ME, that is. I laughed till I came out in steam, which didn’t help my case. He got a village out of it.",
      replies: [
        {
          say: "You’re more of a soup.",
          back: "A SOUP? *She’s sat bolt upright.* What sort? Think very carefully, boy, there’s a river just there. ...Hot and sour? *She lies back again by degrees, trying it on.* With a kick at the end. Well, you’d know. Go away, I want to be alone with it.",
          later: "I’ve told the kitchen about ‘soup’. I sent for hot and sour, and I looked it in the eye. I’ve had worse portraits.",
        },
        {
          say: "Did you ever get him back?",
          back: "I sent him a kettle. Solid gold, with a little crown on the lid. He had it by his bed until the day he died, and he had them send it back to me with the tea still in it. *She jerks her thumb at the shelf, not looking.* It’s got a dent. That’s not from me. He THREW it at people. What a man.",
        },
      ],
    },
    {
      id: "chilian_v_bandit",
      ask: "What did you want to be, when you were small?",
      line: "A bandit. I ran off to be one. I was eight, I’d a cushion, a fork and a ham. I got up on a rock on the rim road, and I yelled ‘YOUR MONEY OR YOUR LIFE!’ at the first cart that came by. *She spreads her hands.* And he stopped, boy! Some great lump of a carter! He put his hands up!",
      replies: [
        {
          say: "What did you take off him?",
          back: "His hat. I didn’t know what you were supposed to ask for! He said, ‘That’s my best hat, miss, have mercy,’ and I said, ‘NO!’ I’ve never been so happy. It came down to my chin. I robbed four more before it got dark. They’d all got the same moustache.",
          later: "That hat’s still about somewhere, you know. I had a look, after you’d gone. It was in the box with my second-best crown. I don’t recall putting it there.",
        },
        {
          say: "And who came to fetch you home?",
          back: "Nobody! I came home by MYSELF. I’d run out of ham. *She sniffs.* I walked in with a hat on and five coppers, and I told them all that I’d retired. My bath was hot. It was a funny thing, that. It was just hot, as if they’d known when.",
        },
      ],
    },
    {
      id: "chilian_v_carter",
      after: "chilian_v_bandit",
      by: 0,
      ask: "Five carts, and all the same moustache?",
      line: "*She opens her mouth to laugh at you, and it stays open.* ...There was only the one road. There’s never five carts in a day, not up there. He’d gone round. He’d gone round by the quarry, and come back AGAIN, he’d taken his coat off, he’d put on a squint. *She’s got both hands in her hair.* Three hundred years! I’ve been dining out on that for three hundred years!",
      replies: [
        {
          say: "Someone sent him to find you.",
          back: "And he’d found me. He could’ve had me under his arm and home by lunch. He said, ‘Have mercy, miss.’ He said it five TIMES. *She rubs her nose with the back of her wrist, hard.* He never even asked me for the hat.",
          later: "I found him, boy, the carter. He’s in the old wage books. ‘To Wen, for one day, robbed.’ My mother paid him double. She’d written that. In her own hand.",
        },
        {
          say: "You were a very good bandit.",
          back: "I was the best-guarded bandit in the south! *It’s gone right through her; she’s laughing, and she has to wipe under both eyes with a knuckle.* He did an ACCENT, the fourth time. I thought, what a lot of foreigners there are about. Oh, I hope that his feet were killing him. I hope someone rubbed them.",
        },
      ],
    },
    {
      id: "chilian_v_secret",
      ask: "Can you keep a secret?",
      line: "Like a tomb. Kings have wept on this shoulder. I’ve got things in here, boy, that would sink a fleet. *She folds her hands. She looks at the ceiling. She lasts about as long as it takes you to sit down.* HONG’S WIFE IS PAINTING HIS STUDY YELLOW FOR HIS BIRTHDAY! Blast! BLAST! You got that out of me!",
      replies: [
        {
          say: "I didn’t say a word.",
          back: "You LOOKED receptive! It’s an interrogator’s face, that, you should be licensed. *She sinks down in the water until only her eyes are left. They’re miserable.* It’s primrose,” she says, or bubbles do. “With a border.",
          later: "He knows. About the yellow. I never told him! I only said, ‘How do you feel about primrose, Hong?’ I said it lightly!",
        },
        {
          say: "Tell me one of yours, then.",
          back: "Mine? Mine are all right. It’s only other people’s that burn. *She looks round, leans over, and puts her mouth to your ear.* I can’t tell left from right. I never could. When I send the guard to the left flank, I point. *She sits back.* There. That’s cost me nothing, and it’d cost me the south.",
          later: "You’re standing on my left. Don’t nod! I worked it out. It’s the side that you always come in on.",
        },
      ],
    },
    {
      id: "chilian_v_rules",
      ask: "Do the righteous ever get anything right?",
      line: "Rules! I love a rule. You didn’t expect that. Listen: anybody can be loud in a field. But you put up a nice little notice that says ‘Kindly Do Not Splash’, and you’ve got something to WORK with. I couldn’t be wicked in a place with no rules. I’d only be tall.",
      replies: [
        {
          say: "Which is your favourite?",
          back: "‘No running by the water.’ I made it myself. I had it carved, over there, see? In marble. *She has already kicked off a slipper.* Now, you count to three, and you look the other way, like a responsible person, and if Hong comes in, I’m being chased.",
        },
        {
          say: "I forbid you to miss me, then.",
          back: "You WHAT? *A long, slow, terrible delight comes up over her like a sunrise.* Oh, that’s good. You wicked man. Is there a fine? Say it again, in the voice. No, wait, put it in writing, I want to break it properly.",
          later: "I broke your rule. I broke it on the stairs, and at supper, and twice in front of a bishop. What’s the fine up to? I’d like to run it up a bit more before I pay.",
        },
      ],
    },
    {
      id: "chilian_v_wife",
      ask: "What do you and Hong’s wife find to talk about?",
      line: "You. *She’s not in the least ashamed.* She comes up on the first of the month with her mending, and we have a little cup of something, and we go through the pair of you, like two women with a horse each. She’s got one down as sound, but slow to start in the mornings. I’m not telling you which.",
      replies: [
        {
          say: "What have you got me down as?",
          back: "‘Good in the shoulder. Doesn’t bite enough. Pretends not to be tired.’ She reads me hers, and I read her mine, and then we sit there and look like cats. *She picks a bit of fluff off your sleeve and doesn’t give the sleeve back.* You’ve gone up two places since the spring.",
          later: "Hong’s wife had another look at you as you went by. She says you’re carrying your head better. She says it’s the feeding. I took the credit, boy, I’m only human.",
        },
        {
          say: "Does the captain know?",
          back: "He thinks that we do embroidery! We’ve had to DO some, to show him. It’s a cushion. It’s been the same cushion for six years. *She pulls it out from behind her. It has one leg of a crane on it, and a wine stain.* He asks after it. He says, ‘How’s the bird, madam?’ I’ve grown quite fond of the leg.",
        },
      ],
    },
    {
      id: "chilian_v_egg",
      ask: "What do you do when I’ve gone home?",
      line: "I’ve got a game. I see how long I can go before I turn round to tell you something. *She holds up a finger and thumb with hardly any light between them.* That’s my best. I could’ve boiled an egg. And I was asleep for some of it.",
      replies: [
        {
          say: "What do you turn round to tell me?",
          back: "Rubbish! A man came in with a wig on back to front. There was a cloud like the Iron Whisk’s mother. And I say, ‘LOOK at that,’ and it’s a pillar. *She prods you in the chest, several times.* I’ve told that pillar some of my best things. It’s got no sense of humour. It just stands there being the wrong shape.",
          later: "Two eggs! I got all the way to two eggs. And then Hong walked into the door, with a tray, and I turned round, and there you weren’t. It was such a good tray, boy.",
        },
        {
          say: "I do it too. On the stairs.",
          back: "You do NOT. *She’s got hold of your collar.* Out loud? In front of people? What was the last one? No, tell me, what was it, I want to KNOW. I’ve been going round thinking that I was the only fool in the Nine Provinces, and there’s one on the stairs!",
          later: "Well? What did you turn round and tell me this week? I’ve been saving mine. I’ve got nine. One of them’s about a ferret.",
        },
      ],
    },
    {
      id: "chilian_v_waited",
      after: "chilian_v_egg",
      ask: "Did you ever nearly marry anyone?",
      line: "*She takes a drink first.* There was a man who mended clocks. I was seventy. He was dull, boy! He was lovely and dull, he’d sit there with a little screw in his mouth. He asked me on a Monday. And I sent him up to the Waiting Stone, for a joke. I said I’d think. I’d send the cup when I’d thought.",
      replies: [
        {
          say: "How long did he wait?",
          back: "Till the Thursday. He’d left a note under a pebble. ‘Gone to see to the clock at Willow Ford, it is losing. No hard feelings.’ *She turns the cup upside down on the stone, very neatly.* I’d poured it, you know. It was the good red. I was only waiting until it’d look as if I hadn’t hurried.",
          later: "It still keeps time, that clock at Willow Ford. I sent to ask. I don’t mind, boy. I only wanted to be told that something did.",
        },
        {
          say: "You’ve never made me wait there.",
          back: "No. *She’s so quick about it that she looks cross.* You’ve noticed, have you? Hong noticed. He asked if he should send you up, that first day, and I heard myself say, ‘Not that one.’ I’d not even seen your face. You were just a pair of wet boots, coming down the steps as if you’d somewhere to be.",
        },
      ],
    },
    {
      id: "chilian_v_cherry",
      ask: "What are you best at? Honestly.",
      line: "Honestly? Cherry stones. I can spit one through a finger-ring at thirty paces. *She glances over at the arch and drops her voice.* Nobody KNOWS, it isn’t queenly. I’ve had hymns about my eyes and my wrath, and there’s this whole great gift of mine that’s never had so much as a limerick.",
      replies: [
        {
          say: "Show me.",
          back: "Stand over there. Hold that up. HIGHER, I’m fond of that ear. *There’s a noise like a very small bee, and the ring spins on your finger, and somewhere behind you a gong says “ting”.* HA! Did you see it? Off the gong and into the POT! Don’t clap, they’ll hear. Clap quietly!",
          later: "I did the gong again. Hong looked everywhere for who’d rung it. He’s had the bell-boy up twice. I’ll own up, boy. When I’m out of cherries.",
        },
        {
          say: "How did you find that out?",
          back: "The Plum Rain treaty. Six hours, in August, over a bowl of cherries, and right across from me an envoy who slept with his mouth open. *Her eyes go soft with it.* It was four yards, with a crosswind. He woke up and swallowed, and said, ‘We accept.’ That’s how I got the ferry.",
        },
      ],
    },
    {
      id: "chilian_v_crown",
      ask: "What went wrong on your first day as queen?",
      line: "The crown didn’t fit. I was a scrap of a thing, and it was my mother’s, and it went straight down round my neck. So my nurse stuffed a stocking up inside. And halfway through the oath, in front of all six sects, the toe came down over my eye. *She shuts the one eye to show you.* What would you have done?",
      replies: [
        {
          say: "Pushed it back up.",
          back: "With what? I’d a sword in one hand and a sacred LOTUS in the other! So I blew at it. Out of the side of my mouth, like that. *Pff.* They thought I was winking. All six of them. They went home as white as cheese and doubled the guard. A whole reign, boy, out of a stocking!",
          later: "I had a look up inside the crown. After you’d asked. It’s still there! It’s been there all this time! It’s green. It’s got a hole in the toe.",
        },
        {
          say: "Gone on as if I’d meant it.",
          back: "That’s IT. That’s the entire job! Nobody ever told me, I got it off a stocking. *She looks you over, with her head on one side.* You’ve got one too, haven’t you? Up there under all that calm. What’s yours? No, don’t say. I’ll find it. I’ll enjoy that.",
        },
      ],
    },
    {
      id: "chilian_v_letters",
      ask: "What do you do with all your love letters?",
      line: "I mark them. *She fishes a red brush out of her hair.* ‘Your eyes are twin suns.’ No, they’re not, I’d be blind. ‘I would die for you.’ HOW? WHEN? Give dates. And then I send them back, boy, with a note on what to work on. The Willow Knife’s nephew has come on a treat.",
      replies: [
        {
          say: "What did you give mine?",
          back: "You’ve never WRITTEN me one! *A pause; she looks for something in the bottom of her cup.* You sent a line about the big storm. ‘I hope that it hasn’t had your roof off.’ I gave it nine. I took one off, because I haven’t got a roof, I’ve got a cave. Then I put it back on.",
          later: "I had your letter out again. The one about my roof. I’ve given it eleven. It isn’t out of anything any more.",
        },
        {
          say: "Has anyone had full marks?",
          back: "One. And it wasn’t to me! He’d mixed up the covers. It was all about how she hums when she’s looking for her spectacles, and they’re on her head. *She turns the brush round in her fingers.* I had that man FOUND. I had him driven to her door. They’ve got four children, and they all hum.",
          later: "The nephew’s stopped writing to me. He’s met a girl who keeps ducks. I read her the drafts, boy, I’d kept them all. She cried. My best pupil!",
        },
      ],
    },
    {
      id: "chilian_v_buns",
      ask: "Who do you like best, on my mountain?",
      line: "The bun woman, by your gate. Aunt Pan. I went up in the full crimson with the six pins, and she charged me DOUBLE. I said, ‘Do you know who I am?’ And she said, ‘Yes, dear, that’s why.’ *She’s got a hand pressed to her heart.* I had four.",
      replies: [
        {
          say: "She charges me double too.",
          back: "She does NOT! You’re her Sovereign! *And she’s off; she has to hold on to the edge of the pool.* What does she DO with it all? She’s got the two most dangerous people in the south paying off her roof! Oh, I love her. I’m going to tell her that you complained.",
          later: "I’ve found out what Aunt Pan does with the double. The little ones from your lower school get theirs for nothing. She told me not to tell you, in case you got NOBLE about it.",
        },
        {
          say: "I’ll tell her to stop.",
          back: "You leave that woman alone! I’ve had tribute, I’ve had bribes, I’ve been given eighty of the same bird. Nobody had ever looked at me and thought, ‘She can afford it.’ *She’s smiling at nothing.* I felt like a customer. She put it in a bag, boy. She said, ‘Mind, it’s hot.’ To ME.",
        },
      ],
    },
    {
      id: "chilian_v_shirt",
      night: true,
      ask: "Is that my shirt you’ve got on?",
      line: "No. *She looks down at it. It’s got your darn in the elbow.* Yes. I’ve had it since the spring. It’s been to three councils and a hanging, boy, underneath. There I am, six pins, forty pounds of gold thread, being the wrath of the south, and all the time I’m thinking, ‘If you only KNEW.’",
      replies: [
        {
          say: "I turned out two chests for that.",
          back: "I know. I helped you look! *She’s not a bit sorry. She draws her knees up inside it, and there’s nothing left of her but hair and toes and an extremely wicked grin.* You can have it back whenever you like, {name}. You’ll have to come in after it. It’s warm. It’s only got the one button that works.",
          later: "It’s stopped smelling of you, that shirt. It just smells of me being pleased. You’ll have to wear it for a day or two, boy, and then I’ll steal it again.",
        },
        {
          say: "It looks better on you.",
          back: "It does, doesn’t it? *She gets up on the bed to let you see: once round, slowly, with one hand holding up her hair.* It’s the shoulders. Yours stick out and mine don’t, so it’s always just about to fall off. I’ve been holding it up all evening. *She lets go of it.* My arm’s tired.",
        },
      ],
    },
    {
      id: "chilian_v_husband",
      when: { wed: "chilian" },
      ask: "What do you call me, when I’m not here?",
      line: "‘My husband.’ *She says it far too casually.* I do it to people who haven’t asked. There was a man selling eels. I said, ‘My HUSBAND likes them smoked.’ He said, ‘Does he, madam?’ And I said, ‘My husband DOES.’ I bought sixty, boy. I’d have bought the boat.",
      replies: [
        {
          say: "I don’t like eels.",
          back: "I know you don’t! What’s that got to do with it? *She flings out both arms.* I’d run out of things that you like! I’d done tea, I’d done the good ink, I’d told a perfect stranger which side you sleep on. I had to go on to eels. ...They’re in the east wing. Don’t open the door.",
          later: "I met the eel man’s wife. I said, ‘My husband,’ and she said, ‘Mine too, dear,’ and we stood there for an HOUR. I’ve never had such a nice time.",
        },
        {
          say: "Say it again.",
          back: "What, now? To your FACE? *The steam’s coming up round her in a perfect cloud.* That’s different, you’re looking at me. My hus... Turn round. No, all the way round. *And something hot and heavy leans itself against your back, and there’s a mouth just by your ear, not drawling at all.* My husband. There. He likes them smoked.",
        },
      ],
    },
  ],
  favours: [
    {
      id: "chilian_vf_muster",
      title: "One afternoon on parade",
      glyph: "甲",
      ask: "Why are you standing to attention?",
      asked: "“I’m seeing how long I can do it.” She has got her heels together and her chin up, and she’s going slightly purple. She lets go of it all at once and drops on to the cushions. “As long as it takes to sing the first verse of something,” says Chi Lian. “They do it from noon to DUSK, boy. Every Muster Day. The whole Crimson Guard, in the sun, in forty pounds of lacquer, and I lie on a sofa with a fan.”\n\nShe pulls a thread out of the sofa. “Last year one of them went over. Clang! I laughed. And I saw the lad next to him put out his foot, just an inch or so, and stop the helmet from rolling.” She winds the thread round her thumb. “He didn’t look at me. None of them looked at me. I’ve never had any armour, you know. They measured me for everything else.”",
      answers: [
        {
          label: "“Stand it with them. End of the line.”",
          tone: "righteous",
          reply: "“In the RANKS?” “Front row, left-hand end. That’s where they put the new one.” She’s about to laugh; and she sees how it would look from there, with the sofa up at the far end, and nobody on it. “I’d be dreadful,” she says. “I’d itch.” “They all itch.” She sits there and thinks about that for longer than you’d expect. “Nobody’s to be told,” says Chi Lian. “If they know that it’s me they’ll hold their breath, and then they’ll ALL go over.”",
        },
        {
          label: "“You’d never last till dusk.”",
          tone: "neutral",
          reply: "“How much?” says Chi Lian. She hasn’t even turned her head. You name a sum. She doubles it. By the time that you’ve shaken hands there’s a guard at the arch who’d like two coppers on the lady, if it’s all the same; and a second, very pink, who wouldn’t. “Against ME?” she says to him, thrilled. “What’s your name? Speak up! I’m going to stand there till I grow MOSS, and I’m going to look at you the whole time.”",
        },
        {
          label: "“They need someone to fight.”",
          tone: "demon",
          reply: "“There isn’t anyone! I’ve frightened them all off!” “There’s you.” You wait. It goes in at one ear, and you can watch it catch, like a spark in a hayloft. “They’ve guarded me for a hundred and sixty years,” she says slowly, “and they’ve never once found out what they’re guarding against.” She’s up on the sofa with her fists on her hips. “I’d come in by the river. No, I’d come in by the ROOF. Oh, the poor darlings. Oh, they’ll be so HAPPY.”",
        },
      ],
      needs: [
        { kind: "resource", key: "dragon_scale", qty: 12, use: "Dark, and light enough to cheat in" },
        { kind: "resource", key: "bat_leather", qty: 6, use: "Straps. She can’t tell left from right" },
        { kind: "resource", key: "cold_iron", qty: 8, use: "Plates that stay cool, for a while" },
      ],
      bring: "Buckle her into it",
      made: [
        "Dark scale over red, with a sword at her side, and her hair scraped up behind in a tail with red ribbons. Nobody gives the new one at the end a second look, except for Lieutenant Fang, who’s inspecting. She comes down the line. She stops. “Chin,” she says. The chin goes up. “Better,” says the lieutenant, and walks on.\n\nIt’s a hot, white, endless sort of noon. By the third hour there’s steam coming out at both of the new one’s elbows. By the fourth, the lad on her right has started to sway. You’re watching from the wall. She doesn’t turn her head; but her hand goes out behind him, gets a good hold of his belt, and stays there. It’s there for two hours. The sofa stands up at the far end in its own shade with a fan on it. Once, just before dusk, you see the whole front rank look at that sofa, and grin.",
        "She takes the field in dark scale over red, with her hair up in a tail and the ribbons snapping, and a sword that she’s been told to leave alone. Then she stops moving. One hour. Two. A wasp comes and goes. The pink guard who bet against her has gone from pink to white. Three hours, and she hasn’t so much as twitched; she’s got her eyes fixed on him like the wrath to come. “I’ve never seen discipline like it,” whispers somebody.\n\nYou go up close, at dusk, to give her the money. She doesn’t take it. You bend down and listen. Very low, from behind that magnificent stare, there’s a sound like a cat in a drawer. “It’s all in the knees, my lord,” says an old sergeant out of the side of his mouth. “You lock ’em. We’ve been teaching her Tuesdays. We none of us have been awake for a Muster since my father’s time.”",
        "At three in the afternoon there’s a scream from the palace roof. She’s up on the ridge against the sun, in dark scale over red, her hair whipping out behind her in its ribbons, with a sword in one hand and a great red lotus of fire opening in the other. “I’VE COME FOR THE SILVER!” roars the Demoness of the Crimson Gorge.\n\nForty guards look at her with tears in their eyes. It’s the best hour of their lives. They hold the stair. They lose the stair; they hold the pantry. She’s got as far as the wine cellar when a net comes down, and eleven of them sit on it. “Yield,” says Lieutenant Fang, breathing hard. “NEVER! ...All right. What’s my ransom?” They go into a huddle. The one who’s pushed out in front has lost his helmet. “If it’s all the same, ma’am,” he says, “could we have a bit of shade?”",
      ],
      thanks: [
        {
          label: "“What was it like, out there?”",
          tone: "righteous",
          reply: "“Boring,” says Chi Lian. She’s flat on her back in the shallows while you see to the buckles. “I thought that it’d be all brave. It’s just BORING, and your nose itches, and you can hear the next one breathing.” She holds up a foot, for the other boot. “He’s called Ma. The next one. He does his sister’s children, all their names, in order, to stay upright. I’ve got them by heart.” She does them for you, looking up at the roots. There are seven. The last one’s Dot.",
        },
        {
          label: "Undo the buckles. Slowly.",
          tone: "neutral",
          reply: "“There’s fourteen of those,” she tells you. “I counted. I’d nothing else to do.” You take them in order, from the top. Under the first strap there’s a red mark across her shoulder, and she won’t have it rubbed. She twists round to see. “Look at that,” says Chi Lian. “That’s from standing THERE. They’ve all got one, just there. They showed me.” She’s prouder of it than she is of the rubies. By the ninth buckle she’s stopped talking; and at the eleventh she puts her hand over yours, and moves it back up to the third.",
        },
        {
          label: "“Hang it by the sofa.”",
          tone: "demon",
          reply: "She won’t. There’s a row of pegs in the guardroom, she says, forty of them, and somebody has hammered in one more. It’s a bit lower than the rest. It’s got a bit of paper stuck over it, with *New One* written on in pencil. “They’ve given me latrines on Friday,” says Chi Lian, and tries to look like a woman who’s been insulted. “I said, ‘Do you know who I AM?’ And that Fang looked in her book.” She hangs up the sword as well; and then stands back a little, and straightens it.",
        },
      ],
      look: "battle",
    },
    {
      id: "chilian_vf_door",
      title: "Something to slam",
      glyph: "扉",
      ask: "What did that curtain do to you?",
      asked: "“Nothing! That’s what’s WRONG with it!” The red curtain at the back of the hall is still swinging, quite gently. She has just stormed out through it. She’s stormed back in, to look at it. “I’d had enough of the Jade Needle,” says Chi Lian, “and I said so, and I swept out, and it went...” She lets a corner of it fall. It says *fff*.\n\n“There’s not a door in the whole cavern. The steam rots them. My great-great-aunt had the last one, and it fell on a priest.” She takes hold of the curtain in both hands and tries to slam it. It wraps itself round her, like a shy child. “Three hundred years,” comes her voice from inside, muffled and full of grief. “I’ve got the best temper in the south, boy, and I’ve never been able to FINISH.”",
      answers: [
        {
          label: "“Make it heavy. You’ll have to mean it.”",
          tone: "righteous",
          reply: "“I always mean it!” says the curtain. “Then it won’t trouble you.” Her head comes out at the side, with the hair all on end. She’s thinking of a door as thick as her arm: how you’d have to get your shoulder to it, and lean, and keep on being furious the whole way round. “What if I’ve gone off the boil by the time it’s shut?” she says. You don’t say anything. She looks at you with deep suspicion. “That’s a TRICK door,” says Chi Lian. “Go on. I want it.”",
        },
        {
          label: "“And a hatch in it, at head height.”",
          tone: "neutral",
          reply: "“What would I want with a...” She fights her way out of the curtain. “So I go out. BANG. And there they all are, wiping their foreheads. And then...” She puts up one finger, and slides something small and invisible across. She looks through it. She has the expression of a woman who’s been shown the sea. “You think of the really good one when you’re halfway up the stairs,” says Chi Lian. “Everybody does. I’ve been halfway up those stairs for three CENTURIES.”",
        },
        {
          label: "“How far off should they hear it?”",
          tone: "demon",
          reply: "“The arch,” she says. Then she says, “The gate.” You wait. Her eyes have started to glow round the edges. “Could they hear it on the RIM?” It’s a cavern, you point out; it’s one great bell with water in the bottom, and it only wants somebody to hit it. “I wouldn’t even need to go up there,” breathes Chi Lian. “I’d just be a bit cross, after lunch, and they’d all sit up in their beds.” She kisses you, hard, on the bridge of the nose. “Hang it low,” she says. “I want the echo.”",
        },
      ],
      needs: [
        { kind: "resource", key: "ghost_willow", qty: 8, use: "It grows in fog. Steam won’t rot it" },
        { kind: "resource", key: "copper_ore", qty: 10, use: "Hinges, and she’ll be hard on them" },
      ],
      bring: "Hang the door",
      made: [
        "It takes six miners to hang it, and it goes to with a groan, like a whale turning over. The Bronze Bell oblige her that same afternoon. “OUT of my sight!” cries the Demoness. “No, stay there! I’LL go!” She gets her shoulder to it. “Forty years,” she says, shoving, “of your... damned... TOLLS...” It moves about a foot. The two envoys watch. One of them, who’s been nicely brought up, comes round and leans on it with her.\n\n“It’s the third bridge that does it,” he pants. “We’d sooner do without the third bridge ourselves.” “Then why d’you KEEP it?” “It was my grandfather’s.” By the time that the door has gone home, with a click that you could hardly hear, there are three of them on the wrong side of it, sitting on the stairs. She sends out for a jug. “It’s useless,” she tells you that evening, patting it. “I’ve had four rages today, and I haven’t finished ONE.”",
        "They’re all invited to see it: the elders, the guard, a man from the Iron Whisk. She picks a quarrel with him over his hat. “And THAT,” says Chi Lian, “is my last WORD!” *BANG.* It’s glorious. The lanterns swing. There’s a long, ringing hush; and shoulders start to come down, all over the hall.\n\nThe hatch slides open. “AND ANOTHER THING!” *Clack.* The man from the Iron Whisk has dropped the hat. They wait. Somebody breathes out. *Clack.* “It makes your EARS stick out!” *Clack.* There’s an elder crying quietly into his beard. It’s silent for so long, this time, that people start to feel for their boots. Then it opens again, only by an inch, and there’s one bright eye at it. It goes along the rows until it gets to you. “Are you coming?” says the hatch. “I’ve finished.”",
        "She waits three days for a good one. Then a guild-master calls her ‘dear lady’. *BOOM.* It goes through the soles of your feet. The water jumps clean out of the throne-spring and comes down again. You hear it go up the shaft, and round the Gorge, and along the rim from gate to gate, BOOM, Boom, boom; and a good while later, from ever so far off, a dog.\n\nThen the couriers start. The Jade Needle would like to say that it wasn’t them. The Plum Rain have sent a cake. The Willow Knife have surrendered. “To WHAT?” says Chi Lian, reading it, with cake on her chin. “They haven’t DONE anything!” By dusk there are eleven treaties on the step, all signed, and one very small note from the Seven Lantern House, asking if everything’s all right at home. She reads that one twice. She folds it up and puts it down her front.",
      ],
      thanks: [
        {
          label: "“And when you’re not angry?”",
          tone: "righteous",
          reply: "“Then it’s just a door,” says Chi Lian. She’s sitting on the bottom stair with her back against it. It’s warm; it’s been taking the steam all day, and it smells of the river. “I’ve never had something I could shut. I didn’t think of that. I only thought about the noise.” She reaches up behind her head, without looking, and pushes the bolt across. There’s the whole of the Gorge out there, wanting things. You can’t hear any of it. “Well,” she says presently, in a small, surprised voice, “budge up.”",
        },
        {
          label: "“My turn.” Slam it yourself.",
          tone: "neutral",
          reply: "You’ve carried a good deal down that road with you, one way and another, and you’ve never raised your voice about it. You take hold. You think about the grain returns, and Heaven, and the man who always coughs in council. It shuts like the end of the world. There’s dust coming out of the roots. When you turn round Chi Lian has both hands clasped under her chin. “Who was THAT?” she says. “I’ve never met him! Bring him again!” And she opens it for you, and gets out of the way.",
          later: "I heard a door go, up your way. It came down on the wind. Was that you, boy? It was a bit polite. Come here and practise on mine.",
        },
        {
          label: "“Who gets the curtain?”",
          tone: "demon",
          reply: "She’d been going to burn it. She has got as far as rolling it up; and she stops with her arms full, and puts her face in it, for some reason, and it smells of three hundred years of good exits. “I cried in that, once or twice,” says Chi Lian. “You can, with a curtain. You just stand there and look like drapes.” She’s quiet. Then you’re inside it. It’s dark, and very red, and there’s hardly any room. “You see?” she says, up against your collar. “From out there we’re only a bit of a lump.”",
        },
      ],
    },
    {
      id: "chilian_vf_swan",
      title: "A post for Madam Justice",
      glyph: "鵝",
      ask: "Why has that swan got a blanket on?",
      asked: "“Don’t call her a swan. She’s RETIRED.” She’s as big as a dog, and yellow at the edges, and she’s sitting at the foot of the palace steps with one of Chi Lian’s shawls round her. A page goes by. She puts out her neck, misses him by a yard, and bites the railing.\n\n“That’s Madam Justice,” says Chi Lian. “She ran my night watch. Nobody got past her, not a spy, not a moth. And now her eyes have gone. I gave her a pond. I gave her a PENSION, boy, she’s on more than Hong!” She lowers her voice. “And every night at the third bell I hear her feet. Slap, slap, all the way round the wall. She can’t see a thing. She walks into the gate, and she bites it, and she goes on.” She tucks in the shawl. It costs her some skin.",
      answers: [
        {
          label: "“Then give her back her gate.”",
          tone: "righteous",
          reply: "“She can’t SEE it!” “She can hear it.” Chi Lian looks down at the old bird. The old bird has turned her head towards a guard forty yards away, who’s trying to sit down quietly. “The river gate,” she says after a time. “It’s all shingle. You couldn’t get a cat over that without a crunch.” She rubs her bitten thumb. “A proper box, up on legs, out of the wet. So that she’s ON something. You can’t be on guard on a cushion.” Madam Justice says something that sounds like a drain. “She says yes,” says Chi Lian.",
        },
        {
          label: "“She wants a clerk. To read out who’s there.”",
          tone: "neutral",
          reply: "“A CLERK! For a...” She stops with her mouth open. She’s got a kitchen boy, it seems, called Chun. He’s nine; he’s frightened of everything, and he never stops talking. “He tells you who’s coming,” says Chi Lian slowly. “He can’t help it. ‘It’s the milk, ma’am, it’s only the milk.’” She squats down on her heels, nose to beak. “Would you take a boy on? He’s got no backbone. You’d have to lend him yours.” The swan bites her on the chin. “Trial basis,” says Chi Lian.",
        },
        {
          label: "“Put her in uniform. A sash, at least.”",
          tone: "demon",
          reply: "“With a rank on it.” She sees it all in a flash; she’s holding her hands out, to get the width. “CAPTAIN. No! Hong’s a captain, she’d never stand for it, she trained him. COLONEL!” Forty guards will have to salute that bird on their way in to supper. She’s biting her knuckle with joy. “And a box to stand in, with her name up. And if she misses, boy, if she goes for one of them and misses, they’re to FALL DOWN.” She looks at you fiercely. “With a proper yell. I’ll have it put in the drill.”",
        },
      ],
      needs: [
        { kind: "resource", key: "mangrove_wood", qty: 8, use: "A box on legs, out of the wet" },
        { kind: "resource", key: "pheasant_plume", qty: 12, use: "Bedding. Don’t tell her whose" },
        { kind: "resource", key: "silver_minnow", qty: 15, use: "Her wages. She won’t take coin" },
      ],
      bring: "Build the sentry box",
      made: [
        "It stands on four legs in the shingle by the river gate, with a ramp, and a roof, and feathers up to the hock. Madam Justice goes all round it with her beak, plank by plank. Then she climbs up, turns about, and settles her shoulders. She looks straight out over the water with two eyes like milk.\n\nAt the third bell there’s a crunch. It’s a small one. You hadn’t even heard a boat. There’s a rush like a sheet being torn in half; and then a man’s voice, very high, explaining that he’s only from the Jade Needle, and he’d come about the pipes. When the lanterns get there he’s up the gatepost. He has a map of the palace in his teeth. “Forty guards,” says Chi Lian, looking up at him. “Forty, with eyes.” She gets down on her knees on the stones. “Well DONE, old girl,” she says, and holds out the bucket.",
        "The first night, you can hear Chun from the terrace. “It’s a man, ma’am! He’s got a hat on! It’s all right, it’s the cook! He’s stopped! He’s... I think he’s being SICK, ma’am!” There’s a sort of a grunt. It’s from up in the box, where there’s a good deep bed of feathers, and room, as it turns out, for two.\n\nBy the end of the week he’s stopped saying ‘only’. “There’s somebody by the reeds,” says a voice out of the dark, on the tenth night, quite steady. “He’s got no lantern. He’s trying not to breathe. Left a bit, ma’am. Left. NOW.” Chi Lian’s beside you on the steps, in her nightgown, with her fist in her mouth. When they go down there at sunrise he’s asleep sitting up, with a cutlass that he’s borrowed from somewhere. There’s a long white neck laid across his knees.",
        "The sash is crimson, with a gold star, and it goes round her twice. There’s a box, with her name over it. *COL. JUSTICE. She Knows.* At sunset the Crimson Guard come in to supper by the river gate, one by one, and salute; and the Colonel puts out her neck, and strikes.\n\nShe gets the air by the first man’s knee. “AAARGH!” he says, and goes down like a tree. The second makes a full turn. By the sixth there’s a heap. They’re groaning beautifully. Captain Hong comes last. He halts in front of her. He has a wife, and a hundred and sixty years of dignity behind him. The beak goes by him with a foot to spare. The captain clutches his thigh; he looks up to Heaven; he says, “Tell Mimi...” and falls full length on the shingle, in lacquer. You’ve never heard Chi Lian laugh without making a sound before. She’s got her face in your sleeve.",
      ],
      thanks: [
        {
          label: "“She’ll do ten more years.”",
          tone: "righteous",
          reply: "“She’ll do twenty,” says Chi Lian. “She’ll see us ALL out. She’ll bite the priest.” You’ve sat down together on the bottom step, in the damp, where you can just make out the shape of the box. After a time there’s a slap, slap on the ramp. She’s coming down. She walks over the shingle in a dead straight line, and up to Chi Lian, and feels along her arm with that dreadful beak, as far as the hand. She doesn’t bite it. She only holds on to it for a moment. “Go back to your POST,” says Chi Lian thickly.",
        },
        {
          label: "Hold out your hand to be sniffed.",
          tone: "neutral",
          reply: "“She won’t,” says Chi Lian, “she’s never let a...” The beak goes over your palm. It goes up your wrist and in at your sleeve, and it comes out again with a button. Madam Justice turns the button over a few times. Then she tucks it away underneath her, somewhere in the feathers. Chi Lian’s staring at you with something like awe. “She’s got Hong’s medal under there,” she whispers. “She’s got my mother’s ring. She only does it to people that she means to COUNT.”",
          later: "Madam Justice still has your button. She gets it out at night and checks on it. I’ve offered her a ruby for it, boy. She looked at me as if I’d been SICK.",
        },
        {
          label: "“And who guards you from her?”",
          tone: "demon",
          reply: "“Nobody!” says Chi Lian proudly. “I’ve got scars that you haven’t even FOUND.” She’d show you one now, she says, only it’s in a place that you couldn’t see on a public step. You say that you could stand in front. She thinks about it; she has got as far as the second hook, and she’s laughing, when something like a wet carpet-beater catches you across the back of the knees. You both sit down in the river. “She’s on DUTY,” gasps Chi Lian, when she comes up. “It’s ‘No Running by the Water’. I expect that it’s the same clause.”",
        },
      ],
    },
  ],
  enough: [
    "That’s your lot! I’m wrung out like a dishcloth. Take me off somewhere, boy, and let’s get me into fresh trouble.",
    "No more questions. You’ve had everything out of me but my teeth. Now do something with me, or at least do it near me.",
    "I’m empty. I’ve got one story left, and there’s a bishop in it, and he’s asked me not to. Come on. Up.",
  ],
  bye: [
    "Go on, then. I’m not going to watch. I’m going to watch in that mirror.",
    "Leave something behind, boy. A boot. I like a reason to shout after people.",
    "Off you go, before I think of a law against it.",
    "Mind the third step. It’s wet. That’s where I drowned the last one. Kiss?",
  ],
};
