import type { VisitWords } from "./types";

// Tie Shan when you go to him: he’ll have moved over before you got there, and there’s a bowl. He says very little. It’s worth hanging about for.
const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };

export const VISIT_TIESHAN: VisitWords = {
  id: "tieshan",
  home: GATE,
  hello: {
    morning: [
      "Morning, Sect Master. *He looks you over from the boots up.* You’ve not eaten. It’s in the walk.",
      "Heard you on the stair. *A bowl’s already steaming beside him.* You’re favouring the left. New boots?",
      "Quiet night. One owl. *He considers whether that’s all.* Two owls.",
    ],
    day: [
      "Hm. Good. *He shifts along, and there’s a dry place where he’s been standing.*",
      "Sect Master. Mind the goat. *You can’t see a goat.* That’s why I said.",
      "You came down on foot. *He’s pleased. You can tell by the ladle.*",
      "Nobody’s come today. Now you have. That’s the book up to date.",
    ],
    night: [
      "Who goes there? *He has known since the second landing.* I like to ask. Come up.",
      "Can’t sleep? *He holds out one side of his cloak like a barn door.* Get in out of that.",
      "It’s late, Sect Master. *Knock, knock, on your shoulder.* Still. There’s soup.",
    ],
  },
  back: ["Back. *He hasn’t moved. Neither has the bowl.* I’d not put it away.", "Forget something? *He gives it some thought.* I’ll say it was me."],
  scenes: [
    {
      id: "tieshan_vs_burglar",
      place: GATE,
      hour: "day",
      find: "Tie Shan is lying on his stomach on top of the gate, with one arm over the edge. He’s holding something up. When you look over, it’s an old man in black, very small, very neat, hanging by the belt sixty feet above the road. He has a rope, a hook and a little sack. “Third course,” the old man’s saying, rather tartly. “You’ve let your third course go. A child could get a toe in that.” “Which end?” says Tie Shan. “East.” “Hm,” says Tie Shan. He sees you. “Sect Master,” he says. “This is Mr Kuai. He’s robbing us. He’s got some good points.”",
      answers: [
        {
          label: "“Come up and have some soup, Mr Kuai.”",
          tone: "righteous",
          reply: "He comes up like a kitten, by the scruff. He won’t give his age. His knees click. He tells you over the second bowl that he has done eleven palaces, and he’s never been asked to sit down in one. “You go in, and it’s all dark,” says Mr Kuai. “You never really see them.” So Tie Shan takes him round. They’re gone for the whole afternoon, two backs, one as wide as a cart, going along the wall and stopping. You can hear them both knocking. He leaves by the gate. He stands in it for some time first, looking up at it from underneath.",
          later: "Mr Kuai sent a card. It’s got a drawing of our gate. There’s an arrow. It says, “And here.” So I’ve done that one too.",
        },
        {
          label: "“How would you have got in?”",
          tone: "neutral",
          reply: "“Ah,” says Mr Kuai. You lie down on the other side of him, to hear. There’s the drain; he wouldn’t stoop to the drain. There’s the washing-line on the west side. And there’s the old way, he says, that’s got the class: you go up to the front, at suppertime, and you tell the big fellow that you’re hungry. It’s very quiet up there. Tie Shan has put his chin down on the stone. “That’d work,” he says at last. “It works every time, sir,” Mr Kuai says kindly. “It’s why nobody does it. You couldn’t look yourself in the face.”",
          later: "I’ve thought about it. What Mr Kuai said, suppertimes. I’m leaving that one in.",
        },
        {
          label: "“Drop him. I’ll see if he bounces.”",
          tone: "demon",
          reply: "Two faces look at you. “Joke,” Tie Shan explains to Mr Kuai. He looks at you again. “I think it’s a joke.” You ask the old man what’s in the sack. It’s a spoon. It’s one of the kitchen’s, tin, with a bent neck. He’d got all the way in and out past forty guards, and he had been on his way home. “You go for the thing they’d miss,” says Mr Kuai with dignity. You take it from him, and look at it, and put it back in his sack; and you tell him that nobody robs you and gets off with one. He’s to come back for the fork.",
          later: "He came for the fork, Sect Master. Mr Kuai. Nobody saw. He’d washed up.",
        },
      ],
    },
    {
      id: "tieshan_vs_fog",
      place: { art: "halls/grand_gate_4", name: "The gate, in fog" },
      hour: "night",
      find: "You can’t see the stair you’re on. The fog’s come up out of the valley like milk, and there’s a noise in it: low, enormous, a good way off the note. It’s singing. You follow it up. The whole of the night watch is lying about on the wall in heaps, fast asleep, with their mouths open. Tie Shan’s on the parapet with his hands cupped round his beard. “*Hush, little river,*” he’s bellowing. He sees you. He gets to the end of the line. “Bell’s cracked,” he says hoarsely. “There’s a salt cart on the cliff road. Nine people. They’ve got to have something to walk to.” He looks at the heaps. “I’ve only the one song.”",
      answers: [
        {
          label: "Climb up and sing it with him.",
          tone: "righteous",
          reply: "You don’t know the words. There are only four of them, it turns out, and one’s “hush”. He takes the bottom and you take what’s left. It’s dreadful. It goes out over the edge and rolls down the valley. Somewhere in the second hour there’s a third voice, very thin, a woman’s, coming from below and to the left; and then a child’s; and a mule. They come up out of the white all in a string, holding on to each other’s coats, singing, with their eyes streaming. The carter’s asleep on his feet. “Good tune,” says the woman. Tie Shan has already gone for the bowls.",
          later: "Salt woman was through again. She’s got a new one. Baby. She says it won’t go off to anything else. *He looks at his boots.* It’s supposed to be sung quieter.",
        },
        {
          label: "Teach him a rude one, quickly.",
          tone: "neutral",
          reply: "It’s about a magistrate and a goose. You give him the first verse in his ear. He goes slowly red, from the neck. “All of it?” says Tie Shan. “Loud?” Then he sets his feet, and fills his chest, and he lets them have it, with no expression whatever. The heaps sit up. By the third verse all forty of them are on the parapet roaring out the honk, and from far down in the fog there comes back, faint and joyful, the honk. They bring in the salt cart on verse nine. There’s a nun on it. She knows a tenth.",
          later: "I’ve got two songs now. I did the goose one for the goats. They stayed awake.",
        },
        {
          label: "Take a rope, and go down for them.",
          tone: "demon",
          reply: "He ties it round you himself. He tests the knot twice, and once more. “I’ll keep on,” he says. So you go down through the white with that voice coming after you, and the rope paying out; and when a mule walks into your chest you put your hand on its nose, and say, in the tone you keep for kings, “This way.” Nobody argues. You bring in nine people and a cart along two feet of ledge. At the top he’s sitting with the end of the rope wound four times round his fist. He’s down to a croak. He’s still going. He doesn’t stop till he’s counted you.",
        },
      ],
    },
    {
      id: "tieshan_vs_beam",
      place: { art: "halls/herb_terrace_3", name: "The new wash house" },
      hour: "day",
      find: "They’re building a wash house on the lower terrace, and there’s nobody there. There’s a bucket and a plumb line. In the middle of it all Tie Shan’s standing up very straight with one end of a roof beam on his shoulder. There’s a wren on him. You say good afternoon. “Is it?” says Tie Shan. He sounds interested. “Lad asked me to hold this. He’d only gone for a peg.” You ask him when that was. He works it out by the shadow of the bucket. “There was dew,” he says. The far end of the beam’s resting on the wall. You can’t, offhand, see what it’s holding up.",
      answers: [
        {
          label: "Bring him his dinner, and feed him.",
          tone: "righteous",
          reply: "“I can’t use my hands,” he says. You tell him that you’d noticed. You sit on the bucket with the bowl, and he bends his knees. It’s noodles. It’s no way for anybody to see a shield-captain. Around the third mouthful he says, “Nobody’s done this since I was two,” and there’s a noodle on his beard, and he can’t get at it, and you both look at it. The lad comes running back toward sunset. He’s called Ping. He’d met a girl by the peg box. He’s got a dazed look, and no peg. “That’s all right,” says Tie Shan. “Did you get her name?”",
          later: "Ping’s courting. The peg girl. He’s asked me to hold things four times this week. It’s getting serious.",
        },
        {
          label: "“What’s it actually holding up?”",
          tone: "neutral",
          reply: "You both look. He can’t turn his head, so you do it for him; you walk along underneath, reporting. The roof’s sitting on the other beam. The other beam’s on the posts. This one isn’t touching anything. It’s a spare. There’s a long silence from Tie Shan. “Not anything?” he says. You tell him, the wren. He thinks about it, standing there, with nine hours’ worth of spare timber on his neck. “How many eggs?” says Tie Shan. You get up on the bucket and look. “Three,” you say. “Hm,” he says, and he settles his feet. “Could you ask them to bring my soup down?”",
          later: "They flew. The wrens. All three. I put the beam down on Tuesday. *He rolls the shoulder.* It feels a bit light, that side.",
        },
        {
          label: "“Put it down. That’s an order.”",
          tone: "demon",
          reply: "“I told him I’d hold it,” says Tie Shan. You say that you’re the Sovereign of Cloudpeak, and he’s to put it down. He looks at you. He really does his best with it. You can see him take the two of them, the Sovereign and the lad, and set them side by side. “It’s his first week,” he explains. So you go and get the lad. You carry him back up the hill under one arm, with his peg, from halfway through somebody’s birthday; and the lad says in a very small voice, “You can put it down now, please, sir.” “Right,” says Tie Shan. He puts it down.",
          later: "That lad came by. He said he was sorry about the beam. I said, what for? I’d a nice day. There was a wren.",
        },
      ],
    },
    {
      id: "tieshan_vs_soup",
      place: { art: "cities/willow_ferry", name: "Willow Ferry, the soup fair" },
      find: "Somebody has made Tie Shan the judge. He’s got a sash on. In front of him there’s a trestle with eleven pots on it, and behind every pot there’s a grandmother with her arms folded. He has been down the whole row twice. He gets to the end, puts down his spoon, and opens his mouth. Eleven chins come up. He shuts it again. “I’d better just make certain,” says Tie Shan, and he goes back to the beginning. He sees you in the crowd. You’ve been with this man on walls, with things coming over them. You’ve never seen him look like that. “They’re all *good*,” he tells you, out of the side of his beard.",
      answers: [
        {
          label: "“Then tell each of them why.”",
          tone: "righteous",
          reply: "He hasn’t the words, he says. He’ll need about eight. He goes to the first pot. “That’s for when you’ve been out in the rain,” says Tie Shan. The arms come unfolded. He goes on to the next. “That one’s for when somebody’s died.” “This is for a boy who won’t eat.” “That’s a wedding.” It goes very quiet. There’s an old, old woman down at the far end with a thin grey sort of soup, and she’s not looking at him. He holds it in his mouth for a long time. “This was when there wasn’t anything,” he says. “You did it with nettles. My mother did that.” He gives her the sash.",
          later: "The nettle lady’s sent the sash back. It’s been washed. She’s sewn a pocket on it, for the spoon.",
        },
        {
          label: "Pick up a spoon. Have opinions.",
          tone: "neutral",
          reply: "“Too much pepper,” you say loudly, over the first pot. There’s a gasp. You tell the second that you’ve had better in prison. You ask the third if it’s meant to be that colour. By the seventh you’ve got eleven grandmothers coming round the trestle at you with their ladles, shoulder to shoulder, and they’ve completely forgotten that they weren’t speaking. “He’s *ill*,” one’s saying. “Look at the colour of him!” They sit you down. They feed you out of every pot, in turns, holding your nose. When you get your breath back Tie Shan’s on the other side of the square, with his sash off, eating a pie.",
          later: "They’ve asked us back. Eleven votes. They’ve put you down as a warning, Sect Master.",
        },
        {
          label: "Tip all eleven into one pot.",
          tone: "demon",
          reply: "Nobody has ever screamed at you quite like that, and you’ve been screamed at by armies. It takes you some time; they’re heavy. Fish goes in with plum. Then you hand Tie Shan the ladle, in a dead hush, with eleven sworn enemies at your back, and he stirs the bottom, and looks at it, and he tastes. He doesn’t say anything. He gets another spoon, and he gives it to the nearest grandmother. She tastes. Her face goes through a number of things. “It wants salt,” she says, slowly. “It does *not*,” says the next one, elbowing in. By dark they’ve scraped it dry. They’ve been trying all winter to do it again.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "tieshan_v_lie",
      ask: "Can you tell a lie? Go on. Try one.",
      line: "A lie. *He puts the ladle down, to give it both hands. He looks at the wall, and the sky, and for a time at his boots. You can hear the pot.* I’m a short man. *He watches you closely.* How was that?",
      replies: [
        { say: "I believed every word.", back: "You shouldn’t. *He’s worried now.* I’m not. I’m tall. *He stands up, so you can see.* It was only for practice, Sect Master. I’d not want you going about with that.", later: "I’ve got another one. I’ve been working on it. *He takes a breath.* It’s Thursday. *It is Thursday. He sees it a moment after you do.*" },
        { say: "Start smaller. What did you have for breakfast?", back: "Egg. *Very slowly the sweat comes out along his hair.* ...It wasn’t egg. It was porridge. I had an egg after. *He sits down.* I don’t know how people do it. There’s a man at Willow Ferry who does it all day. He must be worn out." },
      ],
    },
    {
      id: "tieshan_v_cups",
      ask: "Has anything ever really frightened you?",
      line: "Cup shop. In Qingyun. I’d gone in out of the rain. It’s all shelves, Sect Master. I got to the middle, and then I saw where I was. *He holds his elbows in, just remembering.* I’d a shield on my back. I couldn’t turn round. I thought, well, I live here now.",
      replies: [
        { say: "How did you get out?", back: "There was a girl. Eight, about. She stood up on the counter, and did it like you’d bring in a boat. “Left a bit, mister. Breathe out.” It took till closing. *He’s quiet.* I got to the door, and everybody clapped. And I turned round to say thank you.", later: "I send that girl a card, New Year. The cup shop girl. She’s in the harbour now, at Jade Harbour. She’s a pilot. She does the big ones." },
        { say: "You’ve held a pass for three days.", back: "Pass was stone. *Patiently.* You can lean on a pass. Nobody ever stood in a pass and thought, that one’s got little birds on. *He looks at his hands.* I bought one. I’d breathed on it. I felt that I should." },
      ],
    },
    {
      id: "tieshan_v_door",
      ask: "What’s the best thing anybody ever invented?",
      line: "Door. *There’s no hesitation at all.* You’d think I’d say wall. Anybody can do a wall. It says no, and that’s all it’s got. A door’s got to think about it. *He pats the great bar.* Somebody was stood behind the first wall, all safe. And he thought, but what if it’s my sister?",
      replies: [
        { say: "And the worst thing?", back: "Gravy boat. *He’s plainly given it years.* It’s not a boat. It’s not a jug. It’s got a hat on. You pour it, and it goes down your arm. I’ve looked at it from every side. Some fellow got paid for that.", later: "You’ve one in your hall. A gravy boat. I found it at the feast. I’ve put it out for the wrens. They like it." },
        { say: "I’ve known men who prefer walls.", back: "So’ve I. Guarded some. *He goes on oiling the hinge.* They’ve a look. You go in with the dinner, and they jump. You did it. The first year. You don’t now. You say, “What is it?” *He nods to himself.* Same as if it might be something nice." },
      ],
    },
    {
      id: "tieshan_v_rose",
      ask: "What are you proudest of?",
      line: "*He looks behind him. He shuts the kitchen door, and he comes back, and he stoops.* The roses. On the plates, feast days. Carrot. You’ll have seen them. Forty petals. Everybody thinks it’s Little Gu. *He holds up a knife no longer than his thumbnail.* It’s me.",
      replies: [
        { say: "I’m going to tell the whole hall.", back: "No. *Then, after a while, to the carrot:* You’d say it was the gate captain? You’d say it like that? Out loud? *He’s pared off a petal without looking. You could read through it.* Feiyan’d choke. He’s had three hundred of them. He says they’re the only thing with any manners on the table.", later: "You told them. About the roses. Feiyan’s not said a word. But he didn’t eat it. He’d got it in his handkerchief, Sect Master. I saw him going up the stairs." },
        { say: "Show me how you do one.", back: "Sit there. Don’t breathe on it. *It’s nothing for a long time, only that great head bent, and a sort of whisper from the knife. Then he opens his fingers.* You start in the middle. You go round. When you think it’s finished it wants one more. *He’s put it in your hand.* It’ll last till supper. That’s about right." },
      ],
    },
    {
      id: "tieshan_v_rose2",
      after: "tieshan_v_rose",
      by: 1,
      ask: "I’ve carved you something. It’s a carrot.",
      line: "*He takes it on his palm. He looks at it right way up. He looks at it the other way up. You see him begin to say something, and take it back, and go round by another road.* That’s got a face on it. That’s... I’d know that anywhere. *He’s lost.* Is it Granny Pei?",
      replies: [
        { say: "It’s a rose.", back: "It’s a rose. *He’s nodding hard.* It is. I had it by the wrong end. There’s the, that’s the petal. *It falls off.* That happens. *He has very gently put the petal back, and it’s falling off again.* First one I ever did, my mother thanked me for the pig.", later: "I’ve still got your rose. It’s dried a bit. It looks more like Granny Pei than ever. I’ve not told her." },
        { say: "It’s you.", back: "Me? *He holds it up beside his ear, and turns to the bucket of water, and the two of them look out.* It’s got the nose. *There’s that one short laugh, like a door banging.* It’s a good likeness. It’s the best I’ve had done. Somebody’s even had a bite out of it." },
      ],
    },
    {
      id: "tieshan_v_back",
      ask: "You’re looking at me as if I’m a wall.",
      line: "It’s where you stand. I’ve watched. You come in, and you look for the other door, and you put yourself where you can see the both. Every room. Kitchen, even. *He goes on stirring.* You did it just now. That’s a long time that somebody’s been coming up behind you, Sect Master.",
      replies: [
        { say: "Longer than you’d credit.", back: "I’d credit it. *He doesn’t ask. He gets up, and he goes round behind you, and stands there; it’s like having a hill move in. It gives off a certain amount of heat.* There. Now have your soup. Look at the soup. I’ve got the doors.", later: "You had your back to the hall last night. The whole of supper. I don’t think that you noticed. I noticed. I had seconds." },
        { say: "And where do you stand?", back: "In it. The door. *It has clearly never struck him that there’s anywhere else.* Then you needn’t watch it. *He taps the spoon on the rim.* You’ve been doing two men’s work, looking at doors. You could give one of them to me. Start with the kitchen." },
      ],
    },
    {
      id: "tieshan_v_pears",
      ask: "Did you ever keep the wrong man out?",
      line: "Once. *He takes a while over it.* Iron Gate. Second winter. Orders were, nobody after dark. There’s a knock. I said, “Morning.” He said, “All right.” And he sat down. I could hear him, Sect Master. He’d a cold. It was four inches of oak. He told me about his pears.",
      replies: [
        { say: "Did he live?", back: "He did. *He breathes out.* I had my hand on the bar all night. I kept him talking. Four sorts, he had, and how you wrap them. Sun came up, I’d that gate open before it was round, and he’s sat there, blue. He says, “Well, that passed the time.” *He looks at the bar.* I’ve never shut one since without I looked." },
        { say: "Those were your orders.", back: "They were. *Knock, on the oak.* They’d no cold, orders. They’d not been out in it. *Slowly.* I’ve thought about who wrote that. He’ll have been a decent fellow. He’d a fire. He thought about spies. He never thought, what if it’s a man with pears?", later: "I’ve got it written up in the gatehouse. New lads have to read it out. “What if it’s a man with pears?” They think it’s a password." },
      ],
    },
    {
      id: "tieshan_v_pears2",
      after: "tieshan_v_pears",
      ask: "What happened to the pear man?",
      line: "Comes every autumn. *He says it as you’d say that the sun does.* Old Lai. He’s eighty. He’ll walk past two good inns. He gets here, and it’s dusk, and the gate’s standing wide open; and he looks at it, and he sits down outside. So I go and shut it. And I sit down on my side.",
      replies: [
        { say: "And he tells you about pears?", back: "New sort, last year. It’s got a red cheek. *He’s smiling at the oak.* We go on till about the second bell. Then his granddaughter says, “Grandad, your *chest*,” and I open it. He’s always very surprised to see me.", later: "Old Lai’s sent up a little tree. It’s got a label. “For outside.” I’ve put it where he sits." },
        { say: "Might I sit in, this year?", back: "Which side? *It’s a serious question.* You’d want to do both. Out there it’s stars, and you’ve something to lean on. In here you can’t see him at all, and you’d know him anywhere. *He thinks.* Bring a cushion. He’ll ask what you grow. Have something ready." },
      ],
    },
    {
      id: "tieshan_v_shins",
      ask: "What does Feiyan never notice?",
      line: "His limp. When it rains. He’ll come along the wall and it’s the left leg, and he says, “Red Pine Hill.” Very stern. *He leans in.* It was the left till the spring, Sect Master. It’s been the right since the thaw. I’ve been watching it. I’ve not known what to do.",
      replies: [
        { say: "Which one was actually hurt?", back: "I carried him. *He shuts his eyes, and feels about in the air, for which arm had what.* ...It was his hand. *He has opened his eyes. You look at each other for some time.* We’ll not say anything.", later: "Rained yesterday. He did both. Both legs, Sect Master. Feiyan. I gave him my arm. He said, “Red Pine Hill.” I said, “I know.”" },
        { say: "You could tell him.", back: "He’d stop. *He shakes his head.* When he limps he goes slow. When he goes slow he talks. That’s the only time he’ll walk the whole wall with me and not count it. *He looks up, at the clouds, like a man with a field of beans.* Might rain by four." },
      ],
    },
    {
      id: "tieshan_v_barber",
      ask: "What if you’d never been a soldier?",
      line: "Barber. *He’s got it all worked out.* One room. Hot cloths. They sit down, and you’ve your thumb on their chin, and they tell you everything. And you only have to say, “Hm.” *He tries it over, with real longing.* “Hm.” I’d have been good. I do the recruits.",
      replies: [
        { say: "Go on, then. Do me.", back: "Head back. *The cloth’s hot, and smells of bread. His hand’s the size of your face, and you’ve been handled less gently by the wind.* Hm. *A while goes by. To your surprise you hear yourself telling him about it, the whole business, right from the start.* Hm. *He wipes the blade.* Other side.", later: "They’ve heard. That I did you. There’s a queue, Thursdays. I had a general in. He cried. I said, “Hm.”" },
        { say: "Has anybody ever regretted it?", back: "One lad. He sneezed. *He draws it on his own chin, with a fingertip: down, along, and up in a bit of a curl.* It healed like that. It’s very striking. He’s an actor now. He writes and says that he owes me everything. I didn’t know where to look." },
      ],
    },
    {
      id: "tieshan_v_game",
      ask: "What are the children playing down there?",
      line: "You. *He leans on the wall beside you.* That’s you, on the barrel, with the tablecloth. You don’t do anything. You put one hand up, and everyone falls over. Then you say, “Hm. How tiresome.” It’s the best part. They fight for it. That’s Xue, with the pan on.",
      replies: [
        { say: "Which of them is you?", back: "Nuo. *He finds her for you. She’s the smallest. She’s at the far end, by herself, with her arms out, in between two buckets.* Nobody made her. They said, “You can be the Sovereign, Nuo.” She says no. She says somebody’s got to be the gate. *He clears his throat. It takes two goes.*", later: "Nuo fell asleep. In the game. She was being the gate. They all went round by the wall, so as not to wake her." },
        { say: "I’ve never said “how tiresome”.", back: "*He doesn’t say anything. He looks out at the view. After a while he’s joined in this by the goat.* No, Sect Master. *Down in the yard a tablecloth sweeps by, and a high, cold little voice remarks that it’s all been most predictable.* I don’t know where they get it." },
      ],
    },
  ],
  favours: [
    {
      id: "tieshan_vf_leave",
      title: "A day of leave",
      glyph: "閒",
      ask: "Why has Feiyan given you that paper?",
      asked: "Tie Shan’s holding it by the corners. It’s in the marshal’s best hand, with columns.\n\n“It’s what I’m owed,” he says. “Leave. A day a month. You’re supposed to take it. I never knew.” He turns it round for you. There’s thirty years of it. At the bottom it’s been added up, and underlined twice, and somebody has pressed so hard that he’s gone through the paper: *THREE HUNDRED AND SIXTY-ONE DAYS. TAKE ONE, YOU OX.* “So it’s tomorrow,” says Tie Shan. “They’ve drawn lots for the gate. They’ve done me a pie.” He’s been out to look at tomorrow from the wall. It’s just a lot of river. “What do you *do*?” he asks you. “In it? Do you walk about?”",
      answers: [
        { label: "“What did you want to do as a boy?”", tone: "righteous", reply: "It takes him as far as the end of the pie. “There was an old man,” he says. “At home. He’d a rod. I was in the river, catching the supper, up to my neck. And he’d be stood on the bank under a tree. He never got one. He never minded.” He looks at his hand as if it might have something in it. “I asked him once what he’d got on the end. He said, ‘Nothing, son. Don’t tell the wife.’”" },
        { label: "“We’ll go fishing. Badly.”", tone: "neutral", reply: "“I know fish,” says Tie Shan. “You lie down, and you put your arm in.” That’s for supper, you tell him; that’s work. You’re talking about a rod. You stand there with it, and you’ve got a hat over your eyes, and nothing happens. “What if one bites?” You say that you’ll leave off the hook. You see it go in, and go down, a long way, like a stone in a well. “No hook,” he says. “So it’s only a stick.” He’s started to smile." },
        { label: "“You’re banished till sundown.”", tone: "demon", reply: "“Banished,” says Tie Shan. His shoulders have come down about a hand. That, he can do. That’s got an edge to it. He wants to know the terms. No walls, you tell him. He’s not to knock on anything. He’s not to carry, mend, or ladle. He’ll be taken to a river, and there he’ll stand with a rod in his hand, and if he catches so much as a cold you’ll double it. “No hook, then,” he says, working it out. “To be safe.”" },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 9, use: "One rod. He’ll snap the first eight" },
        { kind: "resource", key: "flame_lily", qty: 4, use: "Dye. The children want him seen from the wall" },
        { kind: "resource", key: "mist_mint", qty: 5, use: "Midges. There’s a great deal of him" },
      ],
      bring: "Walk him to the river",
      made: [
        "It’s a good place, on the slow bend, with a willow hanging over it. He’s in the red shirt, belted with an old green sash, and it’s open down the front because the day’s so warm. He’s got the rod over his shoulder. He has no boots on, and no shield, and he keeps turning to see who’s behind him.\n\nHe lets the line down into the water. It lies there. A bit of the morning goes by. There’s a heron. On the far bank a small boy comes out of the reeds, wet to the neck, with a trout under each arm, and stares over. “What’ve you got on the end, mister?” Tie Shan looks at the line, and the river, and the light coming down through the leaves. It’s a long time before he can manage it. “Nothing, son,” he calls back. “Don’t tell my wife.” “You’ve *got* no wife,” you say. “No,” says Tie Shan. “I just wanted to say it.”",
        "There’s a slow bend with a willow, and you’re both under it by breakfast. The red shirt’s a success. You can see him from the moon. He’s got his sleeves rolled, and his front open to the sun, and a rod as long as a boat; he’s holding it exactly as you’d hold a sleeping child.\n\nNothing happens for four hours. He’s extraordinarily good at it. Along towards noon the line gives a twitch, and he goes white. There’s a trout on it. There isn’t a hook; it’s only got hold of the string, and it’s hanging on, and looking up at him. “He *wants* to,” whispers Tie Shan. He kneels, and has a word. It lets go. It’s back in ten minutes. By the end of the day there are three of them, taking turns. He comes home over the hill with the rod across his shoulder, and burnt on the nose, and he tells the gate that they weren’t biting.",
        "You march him down there. You’ve a slow bend for him, with a willow over it, and you’ve been along it first, and there isn’t a wall for two miles. He serves it standing up. He’s got the red shirt on, all open at the neck, and the rod over his shoulder like a pike.\n\nBy mid-morning he’s stopped looking up the road. By noon he has undone the sash a bit. A lad comes along the bank and says that the ferry steps have gone, and could the big fellow just... You see his hand start. “He’s banished,” you say. The lad looks at the big fellow. The big fellow draws himself up, there in the shade, with the river going by, and a dragonfly on the end of his rod. “I’m banished,” says Tie Shan. He’s never been so proud of anything. “It’s till *sundown*,” he calls after him.",
      ],
      thanks: [
        { label: "“Three hundred and sixty to go.”", tone: "righteous", reply: "“Hm,” says Tie Shan. He’s been carrying the paper inside his shirt, and it’s got a bit damp. He spreads it on his knee. He asks if you’ve a pencil. He finds the bottom, where it’s been underlined, and crosses it out, and writes in the new sum, with his tongue between his teeth; and then under *TAKE ONE, YOU OX* he puts, in his careful square letters, *Did.* “I’ll put that under Feiyan’s door,” he says. “He’ll want it for the file.”" },
        { label: "“What did you think about, all day?”", tone: "neutral", reply: "He looks for it. He goes back over the morning, and turns out the afternoon. You watch him get all the way down to the pie. “There was a leaf,” says Tie Shan slowly. “It came down by the reeds, and I thought, it’ll catch on that root. And it didn’t.” He waits, in case there’s any more. There isn’t. It dawns on him by degrees, the size of it: a whole day, with one leaf in it. “Well,” he says. “I’ll be dead of that by Friday, if I’m not careful.” He’s beaming." },
        { label: "“You knocked. On the willow. I heard.”", tone: "demon", reply: "He goes as red as the shirt. “Only the once,” he says. You raise an eyebrow. “It looked at me,” says Tie Shan. It’s no use; it was in the terms. You double it. You tell him that he’ll be on that riverbank again before the month’s out, and you’ll stand over him yourself. He takes it like a soldier. He’s halfway up the stair before he turns round with the rod on his shoulder. “It’s sound, that willow,” he says. “I’d do it again.”" },
      ],
      look: "summer",
    },
    {
      id: "tieshan_vf_knocker",
      title: "Something to knock with",
      glyph: "叩",
      ask: "What are you looking at in the snow?",
      asked: "He’s down on one knee outside the gate, with the lantern. He doesn’t get up. He moves his hand, so that you’ll keep to the side.\n\nThere’s a line of prints coming up the road. They’re small, and one boot has a hole in it. They come right to the oak. They’ve stood there; the snow’s all trodden. Then they go away again. “There’s two or three a month,” says Tie Shan. “I find them mornings. They’ve come all this way, and got to there.” He puts his palm on the gate where a hand might. It’s twenty feet high and it’s studded with iron. “I had a go, Sect Master. I stood here and I thought, now, knock. And I thought, on *that*?” He rubs his knuckles. “It’s a good gate. It’s got nothing on it that says you could.”",
      answers: [
        { label: "“Make it a hand. They’ll only have to take it.”", tone: "righteous", reply: "He puts his own out, in the lantern light, and turns it over. You both look at it. “It’d frighten them,” he says. You tell him that it’s never frightened anybody yet who’d got hold of it. He goes on looking. “I’d have it a bit open,” says Tie Shan. “Like that. As if you’d just been going to ask them in.” And he tries it on the air, at about the height of a person with a hole in one boot." },
        { label: "“Make it Captain. Nobody’s shy of a goat.”", tone: "neutral", reply: "“With a ring in her mouth,” says Tie Shan at once. He’s never in his life said anything so quickly. He’s got a bit of charcoal out, and he’s drawing her on the oak: it’s her ears, and it’s the eye. She has come out to see. She stands there in the snow with her head on one side and looks from the drawing to him. “She’ll want it to be chewing something,” he says. “It’s how you’d know it’s her.”" },
        { label: "“My seal. Whoever knocks is mine.”", tone: "demon", reply: "He sits back on his heel. “From the knock?” says Tie Shan. From the knock, you tell him. They needn’t be let in yet. They needn’t have a name. Whatever’s coming up the road behind them can stop where it is, and read. He turns that over with great care, like something hot. “They’d only have to touch it,” he says. “They could be *that* tired.” He has got up. He’s measuring the oak with his forearm. “We’ll put it low,” says Tie Shan." },
      ],
      needs: [
        { kind: "resource", key: "copper_ore", qty: 9, use: "Iron bites your hand in a frost" },
        { kind: "resource", key: "beast_hide", qty: 3, use: "To soften it. It should only ask" },
        { kind: "resource", key: "glowcap", qty: 4, use: "They mostly come after dark" },
      ],
      bring: "Hold the lantern for him",
      made: [
        "It’s a hand. It’s copper, as big as his, and it’s got the scar on it. It hangs a little open on the great dark gate at about the height of your chest, and there’s a faint green light round it like moss. You take hold, and lift, and let it fall. It says *tock*. It’s the sound that you’d make with your tongue to a horse.\n\nNobody comes for nine days. On the tenth there’s snow. You’re both in the gatehouse, over the draughtboard, and you’re both pretending to look at it. *Crunch,* goes the road. It stops. You can hear somebody breathing. It’s so long that Tie Shan has shut his eyes. *Tock.* He’s got there before it’s finished. There’s a girl outside with a hen in her coat, and she hasn’t let go; she’s holding on to it with both her hands. “It’s *warm*,” she says to him, accusingly. “I know,” says Tie Shan. “I’ve been in and out all night, seeing to it.”",
        "It’s Captain. She’s copper, and as big as life, and there’s a faint green glow about the ears; and out of the side of her mouth, where the ring hangs, comes the corner of somebody’s hat. You lift it. *Tock,* she says. It’s quite soft. It sounds like somebody who doesn’t want to be any trouble.\n\nFirst light, and it goes. Tie Shan’s down the steps in his nightshirt. There’s nobody there. *Tock.* He looks lower. It’s a boy of about four with a nose like a tap. “Goat,” he says. He’s only come to see the goat. He’s come up from the bottom farm, a mile and a half. So he’s given an egg, and he goes home. He’s back the next day, and he’s brought his sister; and on the third there’s a woman behind them, some way off, with a hole in her boot. She’s stopped at the bend. The boy waves. “It’s all right!” he shouts down the hill. “You just do the *goat*!”",
        "It’s a plain ring of copper, with your seal on the plate behind it, and a faint green light that you can see from the bend. He’s hung it low. You’d have to stoop. If you’d been crawling, you wouldn’t.\n\nIt’s the dead of night when it comes. *Tock.* Tie Shan has the bar up. There’s a young man on his knees in the snow with his hand through the ring, and forty yards behind him there are five riders, with a warrant and dogs. The captain of them reins in. He’s seen the seal. You can see him reading it, and then looking for a way that it might say something else. “He’s a debtor, sir,” he calls. “He hasn’t gone in. He’s *outside*.” “He’s knocked,” says Tie Shan. He’s in his socks. He’s got a ladle. It’s very quiet; one of the dogs lies down. “You lads look cold,” he says. “It works for anybody.”",
      ],
      thanks: [
        { label: "Knock, and wait to be let in.", tone: "righteous", reply: "You go outside to do it. You hear his boots; you hear the bar. The gate of Cloudpeak opens about two feet, and there’s Tie Shan in it, with the lantern up, and the firelight behind him. He looks at you. You’ve lived here for years; it’s your name on the deeds. “Come in,” he says. “You’ll be frozen. There’s soup.” And he stands back and holds it for you, and it’s absurd, but you have to look at the hinge for a moment before you can." },
        { label: "“How many have you had tonight?”", tone: "neutral", reply: "“Six,” says Tie Shan. “Four of them were Feiyan.” The marshal has been testing it. He’s been testing it from different angles. He says that it’s a matter of the arc. “Then there was a hedgehog. I don’t know how he did it.” He’s looking down the road, with his hands tucked up in his armpits and his breath smoking. There’s one line of prints in the new snow. It comes up to the oak. You look for where it goes back. It doesn’t." },
        { label: "“Now find me who had that boot.”", tone: "demon", reply: "He’s got it on the shelf. He’d cut out the print, snow and all, and it’s been in the ice house since that night, on a tray. He sends it down to the cobbler, and the cobbler knows the patch. By the end of the week there’s a widow from over Reed Fork standing in your yard, furious, in the best boots that money can buy, wanting to know who’s been *measuring* her. “Us,” says Tie Shan. He’s holding the gate. “You were nearly in,” he tells her. “We thought you’d want to finish.”" },
      ],
    },
  ],
  enough: [
    "That’s me empty, Sect Master. *He turns the ladle upside down, to show you.* There’s still soup.",
    "I’ve run out. I had about nine things. *He moves the shield over, so there’s room.* We could just stand here.",
    "Hm. *He thinks. He thinks for some time.* No. *He’s already picking up the axe. There’s a second one, and he’s holding it out to you.*",
  ],
  bye: ["Mind the fourth step. *Knock, knock, on your shoulder.*", "Take the bowl with you. I know where you live.", "Go steady. *He’ll watch until you’re round the bend. He always does.*", "Right. *It’s as good as most men’s speeches.*"],
};
