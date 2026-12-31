import type { VisitWords } from "./types";

// Han Feng when you go to him: there's a stool, there's something hot in a tin cup, and he'll tell you that you look terrible.
const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };
const ARENA = { art: "halls/martial_arena_3", name: "The Martial Arena" };
const MARKET = { art: "cities/qingyun_market", name: "The Border Market, Qingyun" };

export const VISIT_HANFENG: VisitWords = {
  id: "hanfeng",
  home: GATE,
  hello: {
    morning: [
      "You’re up. You look terrible. Sit. There’s tea, and there’s a thing I’m calling a pancake.",
      "Morning, kid. I’ve shouted at everybody once. I’m just letting it soak in.",
      "Mind the bucket. That’s not my bucket. I don’t know whose bucket that is. I’m watching it.",
    ],
    day: [
      "Oh, good. Somebody who isn’t going to ask me where his other boot is. Pull up a crate.",
      "Is it trouble? No? Then you’re just here. Heh. Well. Budge up, I’ll clear a bit.",
      "Hold this. No, you’re fine, it’s only heavy. What’s on your mind?",
      "I heard your step. You come down heavy on the left when you’ve been in meetings.",
    ],
    night: [
      "Who goes there? I know it’s you, kid. I just like saying it.",
      "Can’t sleep? Good. I mean, not good. But I’d just put the pot on.",
      "Quiet night. There’s an owl over there who’s a bit full of himself, and that’s the lot.",
    ],
  },
  back: ["Back again? I’ve not even put the cup away. It’s still got your spit in it.", "Forgot something? No. Heh. Nor me. Sit down."],
  scenes: [
    {
      id: "hanfeng_vs_arm",
      place: GATE,
      hour: "night",
      find: "“Don’t,” says Han Feng out of the side of his mouth, “make a sound.” He’s sitting bolt upright on the guard bench, and there’s a recruit of about eighteen asleep on his shoulder, dribbling down his sleeve. The boy’s cap has slid over one eye. “Two hours,” says Han Feng. “He’s supposed to be on watch. I came down here to skin him alive.” His face is slowly screwing itself up. His eyes have started to water. “Kid,” he says, in terrible calm, “I’m going to sneeze.”",
      answers: [
        {
          label: "Pinch his nose shut.",
          tone: "righteous",
          reply: "You’ve faced down Heaven’s own thunder, and you’ve never moved so fast. You’ve got his nose in one hand and the back of his head in the other. His whole body goes off like a barrel of new beer with the bung in. The bench jumps. The boy says “Mum,” quite clearly, and turns over, and gets a better grip on the arm. You all stay just as you are. “You can leave go now,” says Han Feng, after a time, through your fingers. He’s got tears down to his chin. “Thirty years I’ve been a soldier. That’s the closest I’ve ever come.”",
          later: "That lad told the cook that he’d had the best night’s sleep of his life on Tuesday. On watch, kid. He told her he was on watch.",
        },
        {
          label: "“Change places with me.”",
          tone: "neutral",
          reply: "It’s done by inches. You sit; he leans; there’s a moment when the boy’s head isn’t on anyone, and neither of you breathes. Then it comes down on your shoulder like a warm cabbage. Han Feng goes off behind the woodshed, and there’s a noise as if a wall had fallen down. He comes back wiping his face. He looks at the pair of you. He could go to bed now. He fetches a blanket, tucks it round the both of you, a good deal too tight, and lowers himself on to the step at your feet with his spear across his knees. “I’ll just see you two settled,” he says. He’s there at dawn.",
        },
        {
          label: "Bellow “ENEMY AT THE GATE!”",
          tone: "demon",
          reply: "The boy goes straight up. He comes down with the spear the right way round, in front of Han Feng, legs apart, with his eyes still shut. “GET BEHIND ME, SIR!” he screams, at a pine tree. Then he opens them. He sees the tree, and his captain’s wet sleeve, and you. Every drop of blood leaves his face. Han Feng gets it out at last, the sneeze, and it takes his cap off. He’s a long time dusting it. “Which way did he jump?” he asks you, not very steadily. “I’d my eyes shut.” “In front,” you say. “Ay,” says Han Feng. “I thought it was in front.”",
          later: "I was meant to put that lad on a charge, for sleeping. I got as far as writing his name. Then I wrote, ‘Jumped the right way.’ So now it’s got to be a commendation, damn it.",
        },
      ],
    },
    {
      id: "hanfeng_vs_baskets",
      place: MARKET,
      hour: "day",
      find: "Han Feng is in the middle of Qingyun Market with a basket on his head, two on each arm, and one down his front. They’re the ugliest baskets you’ve ever seen. “Six coppers?” he’s saying to the tiny old woman on the mat. “For that? Look at the work in it! I’m not giving you a copper less than nine!” She thinks. “Eight,” she says. “TEN!” says Han Feng, and slaps the money down, breathing hard. Then he turns, with a rattle, and sees you. “I’m haggling,” he says, from under the rim.",
      answers: [
        {
          label: "“Twelve. And I’ll take the lot.”",
          tone: "righteous",
          reply: "“Thirteen!” says Han Feng at once, glaring at you. “I saw ’em first!” “Fifteen,” you say. A crowd’s collecting. People have started to look at those baskets with their heads on one side. “If HE wants them,” somebody mutters. By the time you’ve been knocked out at nineteen there’s a silk merchant bidding, and two monks. The old woman shuts up shop at noon with nothing left but the mat. She sells the mat. Han Feng walks home beside you with seven baskets on, very content. “She’s got a grandson with a cough,” he says. “She’d not take it off me straight. I tried. She hit me with a basket.”",
          later: "That old girl’s taken on two apprentices, kid. You can’t get one of her baskets under a silver. The merchant’s wife wears hers as a hat.",
        },
        {
          label: "“Let me show you how it’s done.”",
          tone: "neutral",
          reply: "You squat down opposite her. You’ve bargained with emperors. You pick up a basket; you sigh; you offer two. She looks into your face for some time with her little black eyes, and then she tells you about her knees. It takes four minutes. You get up with nine baskets, a mousetrap, and a duck, and you’ve paid eleven each. You don’t altogether know what happened. Han Feng has had to go and hold on to a tent pole. “She had my cloak off me,” he says, when he can speak, “the first time. In the SNOW.” He takes the duck, since your arms are full. “I only go back for the lessons.”",
          later: "That duck of yours bit the quartermaster. So she’s staying. I’ve got her down on the books as Light Horse.",
        },
        {
          label: "“What are they for, Captain?”",
          tone: "demon",
          reply: "“For? They’re baskets. They’re for...” He looks down at himself. You wait. “You put things in ’em,” says Han Feng. He’s going red, in stripes, where the light comes through. “How many have you got at home?” you ask. He studies the sky. “Is that rain?” says he. It comes out by bits: there’s a shed. There’s a second shed. The old woman doesn’t look up from her knitting. “He’s been my only customer since the spring,” she remarks. “I can’t STAND basket-making. I’d stop tomorrow. But he looks so pleased, poor man, and I thought he must have somebody ill.” There’s a very long silence in the market.",
          later: "She does eggs now, the old girl. She’s a lot happier. They’re good eggs. ...I had to buy something to carry ’em home in, kid. Don’t look at me.",
        },
      ],
    },
    {
      id: "hanfeng_vs_leaving",
      place: GATE,
      find: "There’s a recruit sitting on the lowest step with his pack on his back and his eyes red. He’s off home. Nobody’s chased him out; he’s just had enough. Han Feng is on one knee in front of him, with everything that was in the pack spread out over the stones. “You’ve got your spare shirt at the bottom,” he’s saying. “What’ll you do when you’re wet, dig for it? And where’s your other socks?” He sees you, over the lad’s head. He gives his own a tiny shake: *leave this one to me*, or else, *help.* “This is Tao Yi,” says Han Feng. “He’s just going. I’m seeing that he goes RIGHT.”",
      answers: [
        {
          label: "Give the boy your own gloves.",
          tone: "righteous",
          reply: "The boy looks at them, and then up at who they came off. “But I’m leaving,” he says. “It’s cold on the road,” you tell him, “either way.” Han Feng has got the pack done up again, tight and square. He does up the strap, and then he can’t seem to find anything else to do up. “Two days to the ford,” he says gruffly. “Don’t sleep in the first barn. The second one’s dry.” They watch each other for a bit. The boy bows till his nose is on his knees. You and Han Feng stand there until he’s past the third bend, and for some time after.",
          later: "Had a parcel from Tao Yi. Gloves, for you, his gran knitted ’em. He’s ploughing. And he’s packed the string so you can get at it first. Good lad.",
        },
        {
          label: "“What’ll you do at home?”",
          tone: "neutral",
          reply: "“Noodles,” says Tao Yi, into his collar. “My dad does noodles.” He wipes his nose. “I thought that I’d be better at this. I cry when we do the shouting.” Han Feng has stopped with a sock in each hand. “What sort of noodles?” Hand-pulled, it turns out. He shows you. His hands are quick, and quite sure of themselves; they don’t look as if they belonged to him. “Kid,” Han Feng says slowly, to you, “there’s forty of ’em up there eating what I cook.” The boy looks from one of you to the other. “I’d still cry,” he warns you. “It’s onions,” says Han Feng. “Who’s to know?”",
          later: "He pulled two hundred bowls last night, Tao Yi. He cried the whole time. I went up for thirds. So did the lads who used to shout at him, and they said please.",
        },
        {
          label: "“The gate’s heavy. You’ll have to shut it.”",
          tone: "demon",
          reply: "Han Feng looks round at you hard; and then his eyes go narrow, and he says nothing. It’s forty feet high. The boy puts his shoulder to it, since he’s been told to. It doesn’t move. He digs in his heels. He’s crying; he’s swearing at it. The great thing gives a groan. It swings an inch, two inches, and then a yard. Tao Yi stands there with his mouth open, looking at his own arms. “Six months ago he couldn’t lift the bar,” Han Feng says, to the air. “Well. That’s shut, then. You’re on the wrong side of it, lad.” He is, too. He starts, very shakily, to laugh.",
        },
      ],
    },
    {
      id: "hanfeng_vs_charge",
      place: ARENA,
      hour: "day",
      find: "Han Feng is on parade, by himself, with his cap under his arm. He’s eyes front, chin up, stiff as a post. Behind a small table there’s a girl of nineteen with a lance corporal’s stripe that’s still got the pins in it. She’s shaking like a leaf. “P-prisoner,” she reads out, “is charged that he did, at breakfast, call the porridge a... a...” She holds the paper out to you, helplessly. You read it. It’s remarkable. “In front of the pups,” says Han Feng, to the horizon. “I made that rule. ’S a disgrace. Carry on, Lance Corporal.” “I can’t sentence HIM!” she whispers to you.",
      answers: [
        {
          label: "Take the stand. Speak for the porridge.",
          tone: "righteous",
          reply: "“I knew the porridge,” you begin. The girl looks at you wildly, and starts to take notes. You say that it was young. It had been left out all night by those who should have stirred it. It never did anybody any harm, except the quartermaster. There are forty people on the rail by now, with their caps off. The prisoner’s jaw is trembling. “Has the prisoner anything to say?” asks the girl. “It was a good porridge,” says Han Feng in a cracked voice. “I’m sorry for what I said. It was a bit thick, that’s all.” “So,” says the lance corporal, “are you.” The roar goes up like birds.",
          later: "Lance Corporal Mei’s charged me again. Hat on crooked. I’ve never been so proud. I’m doing a week of latrines, and she’s been to inspect ’em TWICE.",
        },
        {
          label: "“Lance Corporal. What does the rule say?”",
          tone: "neutral",
          reply: "She looks. “Three days, washing up,” she reads. “Whoever it is.” She reads the last three words again. You can see her find out what they’re for. She stands up, with one hand on the table, and looks Han Feng in the eye, a good two feet above her. “Three days,” she says, “AND you say sorry to the cook.” “That’s not in it,” says Han Feng. “It is NOW,” says the girl. He salutes her so hard that he shakes the pins out of her stripe. “Knew it,” he mutters as he marches himself past you to the kitchen. “Picked her out of ninety. KNEW it.”",
        },
        {
          label: "“What did he call it, exactly? Louder.”",
          tone: "demon",
          reply: "She does it in one breath, at the top of her voice, with her eyes shut, and it rings off all four walls. A crow falls off the roof. There isn’t a sound. Then somebody at the back says, in deep respect, “All THAT? About oats?” Han Feng is still at attention. His ears are the colour of beetroot. “That last word,” says the lance corporal faintly. “I don’t know what that one means.” “It’s a part of a mule,” says Han Feng. “You’ve a fine voice, Lance Corporal.” She looks at the paper. A slow smile’s coming. “Permission to read it again, sir?” she says.",
          later: "They’ve set my porridge remarks to music, kid. The pups. I’m forbidden to sing along. I wrote the damn thing.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "hanfeng_v_grass",
      ask: "What’s the daftest order you ever obeyed?",
      line: "Painting the grass. I’m not joking. The Emperor was coming, it was high summer, and it’d all gone brown. So there’s two hundred guardsmen on their bellies with little brushes, doing a hill. Green. Two days, that took us! And that night some fool left the sheep gate open.",
      replies: [
        { say: "They didn’t eat it?", back: "All of it. *He puts his face in his hand.* So dawn comes up, and there’s a bald hill. Mud. And there on the top of it, looking ever so pleased with themselves, there’s forty bright green sheep. And you can hear the trumpets coming up the road.", later: "I dreamt about that hill, kid. The green one. Woke up reaching for a very small brush." },
        { say: "Who left the gate open?", back: "They never found out. Terrible thing. There was an inquiry. *He takes a good long look at the bottom of his cup.* I ran the inquiry. Very thorough, I was. I had to have myself in twice." },
      ],
    },
    {
      id: "hanfeng_v_sheep",
      after: "hanfeng_v_grass",
      by: 0,
      ask: "So what did you do with the sheep?",
      line: "What would you do? We’d not got time to do anything! I put ’em in line. Four ranks of ten. I put helmets on the front row. And I stood out in front with my sword up, and the Emperor came by in his chair, and he looked. And I shouted, “Light Infantry, sire!”",
      replies: [
        { say: "He never believed that.", back: "He stopped the chair. You could hear a pin drop. And one of ’em says, “Meh.” *He’s wheezing. He has to hold on to the wall.* And the old man says, “They seem very well fed, Captain,” and off he goes! Next week there’s a bill gets passed. For the feeding of light infantry!", later: "I told the pups about the green sheep. They didn’t believe a word. Then one goes, ‘What rank was the front one?’ And I said, ‘Major.’ I’d never thought about it. It just came out." },
        { say: "What became of them after?", back: "Well, you couldn’t eat ’em. Not after they’d been presented. *He’s entirely serious.* They got a paddock and a pension. Last one went about six years back. She was still a bit green round the ears. The whole guard turned out." },
      ],
    },
    {
      id: "hanfeng_v_right",
      ask: "Why do you say “right, then” and never leave?",
      line: "Do I? *He’s halfway up off his seat, with a hand on each knee. He looks down at them.* ...Huh. It’s the guards. You don’t go off till your relief comes. He says, ‘I relieve you.’ Then you can go. I’ve been thrown out, I’ve been marched off, I’ve been carried. Nobody ever did say it.",
      replies: [
        { say: "“I relieve you, Captain.”", back: "*He gets up. He tugs his coat straight. He turns about, quite sharp, and goes three steps down the path; and stands there with his arms hanging.* Where do I go? *He comes back and sits down next to you with a grunt.* That’s better, though. That’s a lot better. Now I’m only HERE.", later: "I went off to bed last night, kid. I just got up and I went. The pups thought that I’d been taken ill. They sent a soup in." },
        { say: "Don’t go, then. I like it.", back: "What, the standing about? *He sinks down again by stages.* My mother did it. She’d say, ‘Well, I must get on,’ and an hour later she’d be telling you about somebody’s leg. *He pokes at the fire.* I’d forgotten where I’d got it. I thought it was the army." },
      ],
    },
    {
      id: "hanfeng_v_egg",
      ask: "What’s the best thing you’ve ever eaten?",
      line: "An egg. We were shut up in a mill at Crow’s Weir, nineteen of us, with one hen. Corporal, we called her. One egg a day, so we drew straws for turns, and I drew last. So I watched eighteen fellas eat an egg, kid. I knew that egg. I’d had it every way in my head.",
      replies: [
        { say: "And then it was your turn.", back: "And then the relief came! That morning! Trumpets, everybody hugging, out you come, lads! And they all went. *He holds up one finger.* And I sat down on the floor of that mill, and I said, ‘I’m not moving. She’s not laid.’ Four hours I waited. There was a general outside!", later: "Had an egg this morning. It was all right. *He sniffs.* It didn’t have a general waiting for it, that’s all." },
        { say: "What happened to Corporal?", back: "She made Sergeant. *He nods at your face.* It’s in the book! I put her up for it. She’d kept nineteen men on their feet for three weeks, and she’d never once complained of the noise. She rode out of there on my shoulder. She did it on my collar, and I never even wiped it off till we got home." },
      ],
    },
    {
      id: "hanfeng_v_brave",
      ask: "How can you tell a good recruit?",
      line: "He asks where the privy is. First thing. That’s a lad who’s thought about it. You can keep your brave ones. They turn up with a sword and a chin, and they’ve never once wondered who does the dishes. Give me somebody who’s frightened and has brought a bun.",
      replies: [
        { say: "Would you have taken me?", back: "You? *He walks all round you, taking his time.* No. Stands like he’s waiting for somebody to have his coat. Can’t march. And he’d argue. *He gets back round to the front.* I’d have put you on stores. You always know who’s gone without. That’s the job, kid, the rest’s only hitting folk.", later: "I put you down for the stores after all. There’s a chit up with your name on it. The pups think that it’s a joke. I’ve counted, and there’s one blanket too few." },
        { say: "Were you frightened, at the start?", back: "Sick as a dog. I’d brought a bun, though. *He rubs his thumb along his jaw.* And there was a lad sat next to me who’d not got one. So I’d to tear it. And you can’t be sick when you’re trying to get it even. I’ve never found anything better, for nerves. Bread. And somebody else." },
      ],
    },
    {
      id: "hanfeng_v_bald",
      ask: "What do you want, for yourself? Honestly.",
      line: "I want to see one of ’em go bald. *He laughs, and then it wears off, and he’s still looking at the yard.* I mean it. All the lads I ever had, they stopped at twenty. Lovely thick hair. I’ve never had one with a bad back. I’d like one of that lot to come and bore me about his roof.",
      replies: [
        { say: "Fang’s thinning a bit at the front.", back: "Is he? FANG? *He’s got up. He’s got his hand over his eyes, against the sun, and he’s hunting along the line.* Where? Get his cap off. ...Oh, look at that. Look at him! He’s twenty-six, he’s got a head like a worn doormat! *He has to turn round and be busy with a strap.* Lovely.", later: "I told Fang that he’d a fine forehead. He’s bought a cream for it. I’ve swapped it for butter. Don’t you say a word." },
        { say: "They’ll all bore you. Give it time.", back: "Will they? All forty? *He’s working it out on his fingers.* I’d be sixty-five. Sat here. And they’d come up with their bellies and their kids, and they’d say, ‘Is he still going?’ and I’d have to hear about every single roof. *He breathes in through his nose.* Yeah. All right. I could do that." },
      ],
    },
    {
      id: "hanfeng_v_stool",
      ask: "Which of those scars has the worst story?",
      line: "This one. *He shoves up a sleeve. It’s a beauty, wrist to elbow.* I tell folk that it’s a tiger. I’ve told it so often that I can smell him. It was a stool, kid. A folding stool. At a concert. I sat down in the slow bit, and it got me, and I couldn’t yell. For half an hour!",
      replies: [
        { say: "Tell me the tiger one.", back: "*He settles himself. His voice drops right down.* It was dusk. There’d been no birds since noon. I knew that he was there, see, by the hair on my neck; and I turned round slow... *He stops, frowning.* D’you know, he’d four legs, he was stripy, and he folded up behind me. I’ve never been lying at all.", later: "I owned up to the pups about the tiger. The stool, and that. There’s not one of ’em will sit down now till I’ve checked it." },
        { say: "Was it a good concert?", back: "It was lovely! That’s what gets me! There was a girl singing, and there’s blood going in my boot, and I’m sat there with my eyes streaming; and she came up to me after. She said that nobody’d ever been so moved. *He pulls down the sleeve and buttons it.* She gave me a flower. I’ve never told her, either." },
      ],
    },
    {
      id: "hanfeng_v_song",
      ask: "Why do the recruits stop after verse six?",
      line: "’Cause I’ve told ’em to! That song’s been round every barracks there is, and there’s things in it that I’m not having on this mountain. Six is where the abbot loses his trousers. Six is fine. You go on to seven in front of me, and you’ll be peeling till spring.",
      replies: [
        { say: "Worse than the trousers?", back: "Worse? *He checks behind him. He’s brought his great head down next to yours, and it’s come out almost too low to hear.* It’s SOPPY, kid. Seven’s the one about going home. There isn’t a rude word in it. I’ve had hard men lie down in the road. So I let ’em think that it’s filth.", later: "There’s a rumour about verse seven. It’s got two abbesses in it now, and a ladder. I didn’t start it. I might’ve put in the ladder." },
        { say: "I’ll ask Su Tang. She’ll know it.", back: "Don’t you DARE! *He’s got you by the sleeve.* She does know it! She had it off me in one go, with a dumpling! And she never laughed, she just went a bit quiet, and turned round, and did something to a pot. *He lets you go, and pats the sleeve flat.* Leave it, kid. It’s not what you think, that’s all." },
      ],
    },
    {
      id: "hanfeng_v_seven",
      after: "hanfeng_v_song",
      by: 0,
      ask: "Go on. Let me hear verse seven.",
      line: "Here? *He looks up the path and down. He takes his cap off, so it must be serious, and it’s not a voice at all, it’s gravel, and it’s dead in tune.* ‘There’s a lamp in the yard, and the dog’s on the wall, and she’s put by the heel of the loaf...’ *He’s stopped.* There’s more. It’s only more bread.",
      replies: [
        { say: "Sing the rest of it.", back: "‘...and she’ll say, Is that you? and I’ll say, That’s all, and I’ll wipe the road off of my boots.’ *He puts the cap back on and drags it down.* That’s it. That’s the filth. *Somewhere up on the wall, where there’s a sentry, somebody blows his nose. Han Feng shuts his eyes.* Damn it.", later: "They did all seven last night, kid. Marching in. Nobody gave the order. I stood in the gate with my face like a boot, and I let ’em." },
        { say: "Teach them it. They’d want it.", back: "They would. That’s the trouble. *He turns the cap round by its brim.* You sing that one on the way out, and you start looking over your shoulder. You want it for the way back. *He’s thinking.* When they’ve been somewhere bad. And it’s all of ’em, and you can see the lamps. I’ll do it then. I’ll start it off." },
      ],
    },
    {
      id: "hanfeng_v_chair",
      ask: "Anything I’m doing wrong, Captain?",
      line: "Your chair. *It’s straight out; he’s been waiting.* Every meal, you sit facing the door. You’ve got your hand by your cup, and you’re counting who comes in. I’ve seen you do it for years. That’s MY chair, kid. It’s what I’m for. You’re supposed to be looking at your dinner.",
      replies: [
        { say: "Then swap with me.", back: "Tonight? *He’s not smiling, but it’s getting into his ears.* You’ll hate it. It’ll itch, right there between the shoulders. Then about the soup you’ll forget. *He holds out his hand, as he would for a sword.* Give it here. I’ve got it. Nobody’s coming through that door unless I like his face.", later: "You’d your back to that door all through supper. You had thirds. You never looked round once. Best thing I’ve seen in twenty years, and I’ve seen a green sheep salute." },
        { say: "I’ve sat that way a very long time.", back: "I know. I can tell. You don’t get that in one lifetime of dinners. *He lets that lie where it is. He gets up, and picks up his stool, and puts it down again, beside yours, facing the same way.* Fine. We’ll both do it, then. You take the left. Pass the salt." },
      ],
    },
  ],
  favours: [
    {
      id: "hanfeng_vf_fishing",
      title: "A day off",
      glyph: "釣",
      ask: "What do you wear on your day off?",
      asked: "“My what?” says Han Feng. You repeat it. He looks at you as if you’d asked him what he does with his wings.\n\nThere’s a chest at the foot of his bed. He opens it, to show you. There are two uniforms, and a third for when it rains. “I’ve got one that hasn’t any buckles on,” he says. “I was going to be buried in it.” He lets the lid fall. “I had a go, last month. A day off. I got as far as the stream. And I’m stood there in full kit with my hands behind me, and a fella comes by, and he says, ‘Is the river closed?’”\n\nHe rubs the back of his neck. “There’s old boys down there with a bit of bamboo. They’re just sat. All day! I watched ’em for an hour, kid. I couldn’t see how you’d START.”",
      answers: [
        { label: "“You start by catching nothing.”", tone: "righteous", reply: "“Nothing?” He’s appalled. “What do you put in the report?” There’s no report. He walks as far as the window with that and comes back. “So I’d go down there, and I’d sit, and there’d be no fish. And I’d come home, and that’d be it done. Done PROPERLY.” You tell him that it’s the hardest thing you know. He’s nodding slowly. It’s the look he gets when somebody has shown him a wall that he can’t get over. “Right,” says Han Feng. “I’ll need a rod with no hook.”" },
        { label: "“Take one of the pups along.”", tone: "neutral", reply: "“I can’t. He’d see I don’t know what I’m doing.” “That’s what he’d remember,” you say. Han Feng opens his mouth. Nothing comes; he’s looking at something a long way behind you. “There was a corporal took me for eels,” he says presently. “I was nineteen. We were so bad at it. We fell in. I couldn’t tell you one thing that he taught me on parade.” He holds up his hand at about the height of his ribs. “I’ll take the one with the squint. He never gets asked.”" },
        { label: "“In red. So nobody dares disturb you.”", tone: "demon", reply: "“Red’s for generals,” says Han Feng. “Red’s for a man who can’t be bothered to hide,” you tell him. “Open down the front. No belt to speak of. If anyone has the nerve to come up and ask you something, you don’t even turn round. You say, ‘Shh.’” He tries it. “Shh,” he says to the wardrobe. A smile’s starting, somewhere in the stubble, a really wicked one. “To anybody? To the quartermaster?” “To me,” you say. “Shh,” says Han Feng, blissfully." },
      ],
      needs: [
        { kind: "resource", key: "purple_bamboo", qty: 6, use: "The rod. He’ll sit on the first two" },
        { kind: "resource", key: "bloodvine", qty: 8, use: "Red that a stream won’t wash out" },
        { kind: "dish", key: "peach_dumplings", qty: 3, use: "You can’t just SIT there, he says" },
      ],
      bring: "“Your orders, Captain.”",
      made: [
        "It’s high summer. The willows are down to the water, and you hear him before you see him. He isn’t doing anything. You hear a big man breathing.\n\nHe’s in red, loose as a sail and open to the belt, with his sleeves shoved up. The rod’s over his shoulder; he’s only just come, or he’s been there since dawn and never got round to it. “Look at that,” says Han Feng. He means the stream. There’s a leaf going by on it. You both look at that until it’s gone. “I’ve not caught a thing!” he tells you, and he’s grinning from one ear right round to the other. “Not one! Four hours! There was a carp came up, kid, and he looked at my line, and he looked at me, and I swear to you, he sat down.”",
        "It’s high summer. The willows are down to the water. From some way off you can hear somebody shouting, “Pull! No, not THAT way!” and a splash, and then another one, a good deal larger.\n\nYou come round the trees. Han Feng is up to his waist. He’s in red, loose as a sail, with the rod on his shoulder and half a willow in his hair, and he’s laughing so much that he can’t get up the bank. A thin boy with a squint is hauling on his arm. “We had one!” yells the boy. He’s holding his hands apart, further and further. “It was like THIS! Captain fell on it!” “I went in to look it in the eye,” says Han Feng. He gets one knee on the grass, and slides, and they both go in again. There’s a boot floating off round the bend, quite unhurried.",
        "It’s high summer. The willows are down to the water. You can see him from the road; you could see him from Jade Harbour.\n\nIt’s the reddest thing in the valley. It’s open to the belt, and it hangs off his great shoulders as though it had never heard of a parade. He’s got the rod propped on one of them, and a grin that you’d usually only see on a cat. All along the bank, at a distance of about fifty paces, there are people waiting: the quartermaster with a ledger, two clerks, a messenger on one leg. None of them has got up the nerve. You walk past the lot, and sit down in the grass at his elbow, and draw breath. “Shh,” says Han Feng, with his eyes shut. He shoves the dumplings over to your side.",
      ],
      thanks: [
        { label: "Take your boots off as well.", tone: "righteous", reply: "The water’s so cold that you both say the same word. After that nobody says any. A dragonfly lands on his float, and has a look round, and stops there. “I keep thinking that I’ve left something on,” says Han Feng, a long time later. “A pot.” You ask whether he has. He goes through it: the gate, the pups, the stove, the wall. His toes come up out of the stream, and spread, and go under. “No,” he says. “It’s off.” He sounds as if he’d looked under the bed for a thing that had been there for years." },
        { label: "“Report, Captain.”", tone: "demon", reply: "He’s on his feet before he knows it. “Sir! One stream, going left. Two ducks, no hostile...” He sees your face. He looks at his arm, which is up at his forehead with a wet sleeve hanging off it. “You swine,” says Han Feng. He picks you up. He does it quite gently, one arm behind your knees, like somebody shifting a bench; and he walks out to where it’s deep. “One Sect Master,” he reports, to the ducks, “also going left.” It’s the last thing that you hear before the water closes over your head." },
        { label: "“Same again next week?”", tone: "neutral", reply: "“Next WEEK?” says Han Feng. “You mean that there’s more of ’em?” It’s never struck him. He’d thought that you had the one. He sits looking at the stream, and you can watch them going past behind his eyes, one after another, all with willows. “I’d have to get a hat,” he says. He draws in his line and sees to the end of it, and he lays the rod down in the long grass, under a root, where the rain won’t get it. He puts a stone there to mark the place. So he isn’t taking it home." },
      ],
      look: "summer",
    },
    {
      id: "hanfeng_vf_pegs",
      title: "A peg for everyone",
      glyph: "牌",
      ask: "What do you mutter, last thing at night?",
      asked: "“Names,” says Han Feng. He’d rather you hadn’t heard. “I go round with the lamp. I count feet. There’s forty of ’em, that’s eighty feet, only they’re never still, and one of ’em sleeps in the rafters. So then I lose count. So then I start over.” He yawns. “Three, four times. ’S nothing. It’s only that I can’t get off till it comes out right.”\n\nHe scratches a mark on the gatepost with his thumbnail. There are hundreds there. “We’d a board in the old barracks. Pegs, with your tag on it. You go out, you take your tag. You come in, you hang it up. So the old sergeant only had to look. He’d come down in his nightshirt and hold up the candle. He’d go, ‘Ah.’” Han Feng looks at the bare wall by the gate. “I liked that,” he says. “When he went ‘Ah.’”",
      answers: [
        { label: "“And nobody’s peg ever comes down.”", tone: "righteous", reply: "“What, if they leave?” says Han Feng. “If they leave. If they marry a baker. If they’re gone forty years.” He doesn’t answer. He’s laid his hand on the wall, about as high up as a tall man could reach, and he’s moving it along, as if he were finding out how much room there was. “It’d want to be a long board,” he says. His voice is a bit thick. “You’d never fill it in one lifetime. You’d have to leave whoever’s next a hammer.”" },
        { label: "“Let them carve their own tags.”", tone: "neutral", reply: "“Half of ’em can’t spell,” Han Feng says. “They needn’t. Let them put what they like, so long as you can tell.” He thinks about that. You see him run down the line in his head. “Little Hu’d do a frog,” he says. “He’s frog mad. And that Ding, he’d put a big sword, and then he’d not have room for the handle.” He starts to chuckle. “I’d know ’em in the dark,” says Han Feng. “I’d know ’em with my THUMB.”" },
        { label: "“Put mine up first. Top left.”", tone: "demon", reply: "“Yours?” “I go out. You’ve never once shouted at me for being late.” A light’s coming up slowly at the back of his face, like somebody carrying a lamp upstairs. “I can’t shout at you, you’re the Sect Master.” “If my tag’s off the peg after midnight,” you say, “you can shout whatever you like.” Han Feng hitches up his belt. “I’d stand here,” he says. “In my nightshirt. ‘And what time do you call THIS?’” He’s been wanting to say that to you for years. You had no idea." },
      ],
      needs: [
        { kind: "resource", key: "ironwood", qty: 12, use: "The board. It’s got to outlast him" },
        { kind: "resource", key: "copper_ore", qty: 8, use: "Tags. They ought to clink" },
      ],
      bring: "Hold the other end",
      made: [
        "It’s up by the evening, and it takes the two of you, a plumb line and some language. It’s ironwood, black as a stove, and it runs the whole length of the gatehouse.\n\nThey come in off the hill at dusk. Each of them stops, and digs in his shirt, and hangs himself up. Clink. Clink. When there’s nobody left to come, Han Feng gets out a paper. He’s got more tags in his pocket. There’s one for a lad who went home to his father’s farm. There’s one for a girl who married the ferryman, and an old cook, and somebody called Stinky. He hangs those as well. “They’ve been in for years,” he says. “I just never wrote it down.” He holds up the lamp. There’s a yard and a half of board, clear at the end, waiting. You see his shoulders come down. “Ah,” says Han Feng.",
        "It’s up by the evening, and it takes the two of you, a plumb line and some language. And then they come in off the hill at dusk, all forty; and nobody can get through the gate for people hanging things on it.\n\nClink. There’s a frog. There’s a sword with no handle. There’s a pie, a rather good horse, a thing that’s either a mountain or somebody’s mother. One of them has only put a thumbprint, very deep. Han Feng goes along it with the lamp. He’s not looking at the names; there aren’t any. He shuts his eyes, and puts out his big blunt hand, and reads them off. “Hu. Ding. Little Bai. That’s Ox, he’s put ‘sorry’ on it.” He gets to the last. It’s a copper gourd, and he didn’t make that one. Nobody owns up. “Ah,” says Han Feng, after a while.",
        "It’s up by the evening, and it takes the two of you, a plumb line and some language. Yours is at the top on the left. It’s the same copper as everyone’s. He wouldn’t have it any bigger.\n\nYou forget about it. You’re back four nights later from the far side of the valley, well past midnight, coming in quietly by the small door. There’s a lamp. There’s a stool; and there’s Han Feng on it in his nightshirt with his arms folded and his bare shins like two gateposts. He lets you get right in. “And WHAT,” he says, with a deep, slow, unspeakable joy, “time do you call THIS?” Forty heads come up out of the dormitory windows. You can’t think of a thing to say. You hang up your tag. Clink. “Ah,” says Han Feng, and he blows out the light. “Soup’s on the hob. Wipe your feet.”",
      ],
      thanks: [
        { label: "Ask him where his own is.", tone: "righteous", reply: "“Mine?” He looks along the board as if somebody might have put him there. “I don’t go out,” says Han Feng. “I’m what you come in to.” You’ve got one in your pocket. It isn’t very well cut. It’s got a dent in it, where the hammer slipped, and he turns it to the lamp and looks at that. Then he can’t find where to put it. He tries it at one end, and at the other. In the end he makes a space right in the middle, and shoves the rest of them up a bit on each side." },
        { label: "“Now go to bed, old man.”", tone: "neutral", reply: "“Going,” says Han Feng. “Right, then.” He’s standing there. He holds up the lamp and has another look. He straightens one of them. “Right,” he says again. You get behind him, and put your shoulder in the small of his back, and push. It’s like launching a boat. He goes up the path at last in the dark, and you can hear him, all the way: boots, and the knee, and a bit of humming. He isn’t counting. There’s the creak of a bed. By the time you’ve shut the gate he’s snoring like a sawmill." },
        { label: "Take one off, when he isn’t looking.", tone: "demon", reply: "It’s only the frog. You’ve got it up your sleeve. He makes it as far as the door; and he stops, with his back to you, and one foot in the air. He couldn’t have seen. “Hu’s out,” says Han Feng. He’s turned right round. His face is dreadful. You hold it up quickly by its string. He breathes. He comes back, and hangs it on its nail. Then he takes down yours, puts it in his pocket, and pats it. “You’re confined to barracks,” he says. “Shut the door. You’re doing the pans.”" },
      ],
    },
  ],
  enough: [
    "That’s me talked dry, kid. I’ve said more today than I did in the whole of my thirties. Grab the other end of this.",
    "I’ve got nothing left but the ones about feet. We could just sit. I’m good at that.",
    "You’ve had the lot. Come on. Let’s go and find something heavy, and put it somewhere else.",
  ],
  bye: ["Right, then. ...Right.", "Go on. Mind that step. I’ve been meaning to see to that step.", "Eat something. Something with a bone in it.", "Off you go, kid. I’ve got the gate."],
};
