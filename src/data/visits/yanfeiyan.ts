import type { VisitWords } from "./types";

// Marshal Yan Feiyan when you go to him: he has a duty for every hour of the day, and is caught off guard by being visited for no reason.
const YARD = { art: "halls/martial_arena_3", name: "The barracks yard" };
const WALL = { art: "halls/grand_gate_3", name: "The wall by the gate" };

export const VISIT_YANFEIYAN: VisitWords = {
  id: "yanfeiyan",
  home: YARD,
  hello: {
    morning: [
      "Morning, My Lord. Nothing to report. I’ve been trying to make it sound longer.",
      "You’re in time for boots. Sit on the step. You can tell me which pair’s lying.",
      "Up already? I’ll have the bugler told. He likes to think that he does it.",
    ],
    day: [
      "Is it an inspection? No? *He looks behind you for the reason.* Just you, then. Well. Good.",
      "Come round out of the wind, My Lord. That’s the warm bit of wall. I had it surveyed.",
      "Stand easy. That was to me. I’ve got to say it out loud or it doesn’t take.",
      "Ah. I’ve a bench, I’ve a quarter of an hour, and nobody’s fallen off anything. Sit down quick.",
    ],
    night: [
      "Mind the third stair, it’s asleep. So’s everybody. Keep your voice down to about here.",
      "All in, all covered, one of them talking to a sheep. Quiet night, My Lord. Pull up a barrel.",
      "Who goes... oh. I was going to be very good at that.",
    ],
  },
  back: ["Forgotten your hat? No. Then I’ll not ask. I’ll move along the bench.", "Twice in a day. There’ll be talk. *He looks delighted.* There’ll be a sweepstake."],
  scenes: [
    {
      id: "yanfeiyan_vs_tooth",
      place: YARD,
      hour: "day",
      find: "You put your hand to the barracks door, and forty voices on the other side of it shout “DON’T.” You stand quite still. “Is that My Lord?” says a forty-first voice, thickly. “Don’t open it, My Lord. Don’t lean on it. I’m attached.” Through the crack you can make out a barrel, and the Marshal sitting on it bolt upright, with his mouth open. A length of bowstring runs from one of his back teeth to the other side of this door handle. The legion is pretending to sweep. “It’s been a fortnight,” says Yan Feiyan. “I’m only waiting till I’m ready.”",
      answers: [
        {
          label: "Go in by the window. Take his hand.",
          tone: "righteous",
          reply: "Two pikemen help you over the sill. He won’t have his hand held, not in front of the lads, so you hold his sleeve. “I’ve had arrows,” he tells you. “It’s nothing. It’s the thinking about it.” You ask how many brooms there are. He can’t not look. He has got to twenty-six when the cook comes in from the yard with a tray, in a hurry. There’s a small, crisp sound. “Twenty-six,” says Yan Feiyan, astonished, with blood on his chin. “And that one’s a rake.”",
          later: "I’ve been going round that gap with my tongue, My Lord. Forty times a day. It’s like having a spare room.",
        },
        {
          label: "“I’ll do it on three.”",
          tone: "neutral",
          reply: "“On three,” he agrees. You hear forty brooms stop. “One,” you say, and pull. There’s a yell, and then a silence, and then a dreadful sound, like a gate being sick, that turns out to be laughing. “I’d have done it on one,” says the Marshal through the crack. “I’ve ALWAYS done it on one. I taught them that.” The door opens. He’s holding the tooth up to the light by its bit of string. “Look at the size of him. He’s been in there since I was seven. He’s never done a day’s work.”",
        },
        {
          label: "Kick the door open.",
          tone: "demon",
          reply: "It’s over before he has finished flinching. The tooth goes by your ear, hits the pump and rings it. The legion breaks into cheers, and somebody begins to sing. Yan Feiyan sits on his barrel feeling his jaw with one finger, like a man who’s come home and found that they’ve moved the furniture. “That was an assault on a fortified position,” he says at last. “No scouts. No warning.” He spits, and thinks about it. “Textbook, My Lord. I’d been going to give it another week.”",
          later: "They’ve hung my tooth over the mess-hall door. There’s a little plaque. ‘Fell to My Lord, in one.’ I’ve asked them to take it down before supper.",
        },
      ],
    },
    {
      id: "yanfeiyan_vs_deserter",
      place: WALL,
      hour: "night",
      find: "There’s somebody sitting on the ground by the postern, in the dark, with his boots on and a bundle in his lap. He’s about nineteen, and he has been crying. The Marshal of the legion is sitting next to him. He has a stub of charcoal, and he’s drawing on the flagstones. “Then left at the bridge,” he’s saying, “not right, right’s a bog. And you don’t want the inn, it’s got fleas you could saddle.” He looks up and sees you, and moves over to hide the drawing with his knee. “This is young Tong, My Lord,” he says. “He’s deserting. I was just seeing that he’d got enough bread.”",
      answers: [
        {
          label: "Write the boy a proper pass.",
          tone: "righteous",
          reply: "It’s his sister. She’s getting married on the ninth, four valleys over, and there’s nobody else to walk her in. He’d thought that one couldn’t ask. “Couldn’t ask,” repeats Yan Feiyan. He holds the lamp while you write it. He reads it through, takes the brush, and puts in *Eight days. Not to hurry back.* Then he unpicks the crimson cord from his own spear, and ties it round the lad’s sleeve. “There,” he says roughly. “Now you’re not a deserter. You’re a delegation.”",
          later: "Tong’s back. Seven days, he was so frightened of being late. He’s brought us cake, My Lord. It’s been slept on. I’ve had it cut into eight hundred.",
        },
        {
          label: "“Where are you going, Tong?”",
          tone: "neutral",
          reply: "Tong looks at the bundle. “I don’t know, sir,” he says. “I just wanted to see if it was locked.” The Marshal gets up. He goes over to the postern, lifts the bar out and leans it on the wall. The three of you look at the road. It’s got moonlight on it, and a hedgehog. After a bit Tong says that his feet are cold. “It’ll be like that all night,” says Yan Feiyan, “if you’d like to come back and look at it again.” He gives him the half of a bun to be going on with.",
          later: "I leave the bar off that postern now, eleven till two. There’s four or five of them come down and look at the road. Then they go to bed. Best thing I ever did for morale.",
        },
        {
          label: "“Not on foot. Take my horse.”",
          tone: "demon",
          reply: "“YOUR horse?” says Tong. “If you’re going to disgrace me,” you say, “do it properly.” He’s put up on it before he can think of an objection, eleven hands above the only life he has ever known. He holds the reins as if they might be hot. They can hear him going down the road, apologising to it. “He’ll have to bring that back,” Yan Feiyan observes. “He couldn’t live with himself.” He scuffs out the map with his boot. “You’re a wicked man, My Lord. I’d only given him bread.”",
          later: "Tong rode in at sunrise with your horse. He’s had it shod. He’s plaited its tail. He says that he went to his sister’s wedding and nobody looked at the bride.",
        },
      ],
    },
    {
      id: "yanfeiyan_vs_box",
      place: YARD,
      find: "It’s a box with a slot in the lid. It’s sitting in the exact middle of an empty table, and the Marshal is standing as far away from it as the wall will let him. “It’s for complaints,” he says. “I put it up in spring. I said, any man, any matter, no names. Four months, My Lord. Not one.” He wipes his palms down his coat. “I’d got used to that. I’d got quite fond of it.” He points, with his chin. A corner of folded paper is sticking out. “That came in the night,” says Yan Feiyan. “I’ve had my breakfast looking at it.”",
      answers: [
        {
          label: "Open it, and read it to him.",
          tone: "righteous",
          reply: "*To the Marshal,* you read. *Somebody comes round Hut Four in the night and puts more blankets on us. There are now nine each. Old Fu cannot turn over. We do not like to say, as he seems to mean well. Could he be asked to stop?* You lower the paper. The tips of his ears have gone dark red. “Nine,” says Yan Feiyan faintly. “I thought I’d done three and four on different nights.” He folds it small and puts it away in his breast pocket, with some care. “It’s a very well-put complaint, that,” he says.",
          later: "I took the blankets off Hut Four, My Lord, and there’s been another note. ‘Now it is cold.’ So we’ve settled on five. Me and Hut Four. By correspondence.",
        },
        {
          label: "“Shall we guess what it is first?”",
          tone: "neutral",
          reply: "He guesses the porridge. You guess the bugler. He guesses his voice, his face, the drains; he’s got a list, and he has plainly been carrying it for some time. When you do unfold it, it says, *The Marshal’s chair at supper wobbles. We can all see him pretending that it does not. It is putting us off our food.* There’s a long silence. “It does wobble,” says Yan Feiyan. “I thought that if I said so, somebody’d feel they had to give me theirs.” He goes and sits down on it, heavily. It wobbles.",
        },
        {
          label: "Post a complaint of your own in it.",
          tone: "demon",
          reply: "You write it leaning on his back. He tries to see over his shoulder. *The Marshal,* you put, *has a face like a wet boot whenever anybody thanks him, and it’s bad for discipline. M.* You post it. He gets it out with a hairpin, and he reads it, and his whole face goes like a wet boot. “That’s... it’s unsigned, that is, near enough. I can’t act on it.” It gives him the nerve for the other. That turns out to be about mice. “I can do mice,” says Yan Feiyan, and his shoulders come down about a foot.",
          later: "I’ve looked at that complaint of yours, My Lord. I tried it in a mirror. The lads thanked me for the raisins and I did this. *He shows you his teeth.* Two of them went to the surgeon.",
        },
      ],
    },
    {
      id: "yanfeiyan_vs_portrait",
      place: YARD,
      hour: "day",
      find: "“If he’d only stop LOOKING at me,” says the painter. She’s a Miss Ouyang, from the river towns, with green on her nose, and she’s been sent to do a Marshal for the long gallery. He’s been standing on a crate since breakfast with one foot on a drum. You come round behind her and look. It’s very like. It’s so like that a passing drummer sees the canvas and salutes it. “I asked him to think of something pleasant,” she says in despair. “He said, ‘Such as what?’” The Marshal’s eyes have slid round to you. Nothing else moves. “Help,” he says, without his lips.",
      answers: [
        {
          label: "Sit down and ask about millet.",
          tone: "righteous",
          reply: "“Red or white?” says the Marshal, still to the front. White, you say, on a north slope. “You’d not put white on a north slope,” he says. One hand has come off his sword to show you why. By the second furrow he’s off the crate, he’s down on one knee, he’s got a pinch of the barracks yard and he’s smelling it. Miss Ouyang has torn off the old sheet and is going like a mill. It isn’t a Marshal that they hang in the gallery. It’s a man in armour, crumbling earth between his fingers, with an expression as though someone had just come up the path.",
        },
        {
          label: "Stand behind her and pull faces.",
          tone: "neutral",
          reply: "You give him the Law Elder first, and then the Law Elder finding a hair in his soup. The drum creaks. You do Tie Shan being told about stairs. A tear runs down the Marshal’s cheek and into his collar; his jaw is like granite; he’s stood under arrow storms, and he’ll stand under this. “HOLD that,” says Miss Ouyang. She’s got it. People have come from other sects to see that picture. They say you can’t tell whether he has just lost an empire or found one.",
          later: "They’ve had a scholar in to look at my picture, My Lord. He says it’s grief. He’s written eleven pages. Don’t ever tell him about the soup.",
        },
        {
          label: "Get up on the crate beside him.",
          tone: "demon",
          reply: "“It’s a single portrait,” says Miss Ouyang. You tell her it isn’t. There’s not a great deal of room, and he has to hang on to your belt. “You’re on my drum,” mutters the Marshal. “It’s my drum,” you say. “I’ve got the receipt.” Somebody laughs; and before you know it there’s Deng from the cookhouse up there as well, and two pikemen, and a boy with a pail. The crate goes on the stroke of noon. She paints that. It’s eleven feet wide, and it’s mostly legs. He goes round by the gallery every day, to see if they’re all still in it.",
          later: "I counted us again, in the picture. There’s one more boot than there ought to be. I’ve been through the whole legion, My Lord, and nobody’ll own to it.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "yanfeiyan_v_horse",
      ask: "You always walk. Don’t you like horses?",
      line: "I like them very well. *He studies the lacing on his glove.* We ate them, My Lord. At the Gate. Mine went on the sixth day, she was called Button. And I came out of there, and somebody led up a nice bay mare for me, and she looked at me. I thought, she knows. They tell each other.",
      replies: [
        { say: "What was Button like?", back: "A pig. *It’s out at once, and warm.* She’d one ear. She bit a minister, in a parade, right through the brocade, and she wouldn’t let go, and I couldn’t get down to help for laughing. Nobody’s asked me that. They always want to know how I could. I could because she’d have let me.", later: "I dreamt about Button, My Lord. She’d still got hold of that minister. She looked very well on it." },
        { say: "Come and meet mine. He forgives anybody.", back: "Now? *He’s got both hands behind his back, like a boy outside a schoolroom.* No, not now. I’d want to bring him something. You can’t go calling on somebody after ten years with your hands empty. What does he like?" },
      ],
    },
    {
      id: "yanfeiyan_v_stable",
      after: "yanfeiyan_v_horse",
      by: 1,
      ask: "My horse is asking when you’ll call.",
      line: "I’ve been. *He goes pink.* Tuesday, about four in the morning. I took him a turnip. I said who I was, and what I’d done, I thought it was only fair. And he ate the turnip, and he put his great daft head down my coat to see if there was another one. That was the whole of the trial.",
      replies: [
        { say: "Was there another one?", back: "There were six. I’d not known what the fine would be. *He holds out a sleeve. It’s been thoroughly chewed.* I’m not washing that. I’ve told the laundry it’s evidence.", later: "I’ve been up on your horse, My Lord. Twice round the paddock. Tie Shan walked beside, in case. He said I sit like a sack. I’ve never been so happy with a remark." },
        { say: "Then he’s yours to ride.", back: "He’d not want me on Tuesdays only. He’d want to know where he stood. *He thinks it out with real anxiety.* I could do the evenings. If it’s dry. I’d get off at hills. I’d tell him where we were going, so that he could say if he’d rather not." },
      ],
    },
    {
      id: "yanfeiyan_v_order",
      ask: "What’s the best order you ever gave?",
      line: "“Boots off.” *He doesn’t have to think.* First warm day of the year, three thousand men, and there was a stream. The enemy was half a day behind us. I could hear myself saying it. There’s generals in the histories for less. But you never heard anything like it, My Lord, three thousand lads going “Ahh.”",
      replies: [
        { say: "Did the enemy catch you up?", back: "They came over the hill about two o’clock, and saw us, and stopped. We looked at them, and they looked at the water. *He rubs his jaw.* They took the bend below. I sent a man down to say that the bottom was sandy. We all went back to it on the Wednesday.", later: "I gave that order again, My Lord. “Boots off.” There’s a stream behind the armoury. I’d forgotten the noise. The kitchens thought it was a landslide." },
        { say: "And the worst one?", back: "“Wait for orders.” I’ve not used it since. *He breathes on a buckle and rubs it.* If I’m not there, and it’s on fire, they’re to do what they think. I had it painted up in the guardroom. It’s cost me two sheds. I’d say that’s cheap." },
      ],
    },
    {
      id: "yanfeiyan_v_mother",
      after: "yanfeiyan_v_order",
      ask: "Who taught you to give orders?",
      line: "You’ll be expecting some old general. It was my mother. Six of us, one room, one good pair of shoes. She never raised her voice in her life. She’d say your name. Then she’d wait, and she’d go on peeling. And you’d hear yourself saying that yes, it was you, and it was in the well.",
      replies: [
        { say: "What was in the well?", back: "My brother’s trousers. *He looks round at the parade ground, eight hundred spears racked in lines.* He was in them. Oh, he was all right, it was August. I do that wait yet, at court-martials. I’ve had men confess to things we’d not even missed.", later: "My mother’s wait. I tried it on you just now, did you notice? You’re the first who’s ever just waited back." },
        { say: "Which of the six got the shoes?", back: "Whoever had furthest to go. *He turns his foot over and looks at the sole.* I had them the day I joined up. I said that I’d send them home when the army gave me some. I did, too. I put a sweet in each of the toes. I dare say that’s why they came to be fought over." },
      ],
    },
    {
      id: "yanfeiyan_v_presents",
      ask: "Is there anything you’re really bad at?",
      line: "Presents. *He says it like a man reporting a breach.* Tie Shan’s birthday. I gave him a sack of flour. And the next year I thought, well, he liked that. It’s been flour for nineteen years. He’s got one wall of his room that’s just flour. He says it keeps the draught out.",
      replies: [
        { say: "What does he give you?", back: "Nails. *Quite seriously.* Good ones. A bag of nails every year, and he shakes my hand, and we’ve neither of us ever known where to look. Then there was a shelf wanted putting up, and I’d the nails, and he’d the arm. I sometimes think we’ve been giving each other that shelf since Grey Ford.", later: "I got Tie Shan something different, My Lord. Rice flour. He opened it, and he had to sit down. He said, “You didn’t have to go mad.”" },
        { say: "And what would you get me?", back: "Oh, now. *There’s sweat on his lip.* You’ve got a mountain. I can’t wrap... Don’t help me. I’ll need the names of everybody who knows you, some paper, and until the end of the month." },
      ],
    },
    {
      id: "yanfeiyan_v_yours",
      after: "yanfeiyan_v_presents",
      by: 1,
      ask: "How’s my present coming along?",
      line: "I asked nineteen people what you’d like. I’ve got nineteen answers, and one was “a wife”. So I sat down and thought about what you’ve not got. *He stands up, and straightens his collar.* It’s an hour. I’ll stand outside your door with a pike, and there’s nobody comes in. That’s it. It’s not wrapped.",
      replies: [
        { say: "I’ll take it today.", back: "Then get along in, and shut that. *He turns his back and grounds the pike.* Nobody came, My Lord, will be the report. There’ll be a treasurer in the flower bed, and two envoys up a tree, and nobody came. Take your boots off. I can hear if you don’t.", later: "How was the hour? *He’s been bursting to ask.* I gave you seventy minutes. I’m never sure of the sand." },
        { say: "Come in and share it.", back: "Who’ll mind the door? *He looks at the pike, and at the door, and at the pike. You watch a lifetime of regulations go by.* I could stand it up against the handle. With my helmet on. From the corridor you’d... Yes. All right. Have you got any cards?", later: "They’re still saluting that pike, My Lord. In the passage. I’ve not the heart to go and get my helmet back." },
      ],
    },
    {
      id: "yanfeiyan_v_lazy",
      ask: "A brave man or a clever one, beside you?",
      line: "Lazy. *He enjoys your face.* I had a Private Hu. Brave lads’ll hold a wall till they’re dead on it. I sent Hu to climb a cliff at night, and take a fort, and he walked round looking for somewhere to sit down. And he sat down on their back doorstep. It wasn’t locked.",
      replies: [
        { say: "Did he get a medal?", back: "He’d have had to walk up and fetch it. *A crack of laughter.* I sent it round. He’d got it propping up a table. He’s a miller now, he’s got a river to do the work, and three fat children. I never had to write a letter for one man in Hu’s section, My Lord. Not one. There’s your clever.", later: "I wrote to Hu that I’d told you about the doorstep. He’s sent a reply. It says ‘Yes.’ That’s the longest I’ve had from him." },
        { say: "Which am I, then?", back: "You? You’re worse than any of them. You go up the cliff, AND you’ve sent somebody round to try the door. *He shakes his head over it.* It’s very hard on the fellow holding your coat. You might just sit down, My Lord, once. See what you’re sitting on." },
      ],
    },
    {
      id: "yanfeiyan_v_report",
      ask: "Have you ever written a report on me?",
      line: "*He stands to attention, which is as good as a yes.* The first week. It’s only habit. I do everybody who’s going to be holding my lads’ lives. “Lord. One. Thin. Reads while he eats. Sleeps badly, and gets up and walks about, and thinks that nobody’s noticed. Recommend: watch him.”",
      replies: [
        { say: "And what would you put now?", back: "I did put. It’s dated. *He’d sooner you’d asked for his other teeth.* “Lord. One. Still reads while he eats. Knows the names of the pot-boys. Recommend:” ...And then I couldn’t think what I’d do without, so I’ve left that. It’s just got a colon.", later: "I’ve finished that report. ‘Recommend: keep.’ I’d the ink there. Noted, carry on." },
        { say: "Who’s been noticing me walk about?", back: "Everybody. There’s a rota. *He sees that he shouldn’t have said it.* No one follows, My Lord! They only just happen to be up. There’s a lamp here, and there’s somebody mending a strap. We thought you’d like there to be a light in a window or two.", later: "You walked by the forge last night, about three. Little Ma says you stopped, and looked in at his lamp. He’s been unbearable all morning." },
      ],
    },
    {
      id: "yanfeiyan_v_laugh",
      ask: "What made you laugh last?",
      line: "Sergeant Pei sneezed. *It’s started already, at one corner.* On parade, and he sneezes on a rising note, does Pei. Hup-HAA. And four hundred men turned smartly to the left, and marched into the duck pond.",
      replies: [
        { say: "Didn’t anybody say halt?", back: "I couldn’t speak! I’d my fist in my mouth. And the front rank’s up to the waist, eyes front, not a man looking down, and I thought, they’d go right across the bottom for me, the idiots, and I’d better pull myself together. *He wipes his eyes.* So I sneezed. Other way. They came out again.", later: "Pei’s got a cold. I’ve confined everybody to barracks. We’ve got them roped." },
        { say: "And what did the ducks do?", back: "Fell in. *He can hardly get it out.* On the end! Nine of them. Out of the pond, up the bank, and round by the armoury, in step. I’ve had it put in the day-book: “Reinforcements.” There’s a duck that still turns up Mondays." },
      ],
    },
    {
      id: "yanfeiyan_v_ropemaker",
      ask: "Was there ever anybody, Marshal?",
      line: "*He goes on folding a blanket until it won’t fold.* There was a rope-maker’s girl, in Shuangqiao. I was twenty-two. I was posted, and I sent her a note. “Expect to be delayed.” I thought that was a love letter, My Lord. I’d left out all the bits I’d put in the first one.",
      replies: [
        { say: "What was in the first one?", back: "That she’d a smell of tar. That I’d walked four miles round by her yard, every day for a month, for a sixpenny rope. I’d thirty-one ropes. *He coughs.* I burnt that and sent the other. She waited six years. She married a cooper. I’m told that he’s home by five.", later: "I found one of those ropes, My Lord. Bottom of my chest. It’s as good as new. She always did make a good rope." },
        { say: "Were you a coward, for once?", back: "*He thinks that over fairly, from both ends.* Yes. That’s the word. I’ve wondered what it was. I’d go up a ladder with people pouring things on me, and I couldn’t send a girl a page with ‘tar’ in it. *He puts down the blanket.* If one of my lads ever asks me to look over a letter, I make him put it all back in." },
      ],
    },
  ],
  favours: [
    {
      id: "yanfeiyan_vf_coat",
      title: "A coat he can’t give away",
      glyph: "襖",
      ask: "Marshal, where’s your winter coat?",
      asked: "“It’s about,” says Yan Feiyan. There’s snow on his shoulders. He has on two shirts and a grain sack.\n\nYou wait, as you’ve heard it’s done. “The lad on the north stair had it,” he says. “He was blue. And the one before that’s with old Fu, and there was one went to a pedlar.” He slaps his arms about himself for a bit, as if that were a drill. “It’s four since the first snow. The quartermaster’s stopped speaking to me. I don’t mean to do it. I get to the top of the stair, My Lord, and there’s somebody up there with their teeth going, and next thing I know I’m walking down again and I’m cold.” He looks at the sack. “I had thought there might be a sort that you couldn’t take off.”",
      answers: [
        { label: "“We’ll sew your name in it.”", tone: "righteous", reply: "“They’d only be too polite to say it was mine.” But he’s thinking. “Where’d you put it? In the collar?” All through the collar, you tell him, and down both of the arms, and across the lining: *This is the Marshal’s. If he offers it to you, say no.* He gives it a very long look, as if you’d hit him somewhere soft. “They’d obey that,” he says. “If it was written down.”" },
        { label: "“Too grand for any sentry to dare.”", tone: "neutral", reply: "“With a buckle,” says Yan Feiyan slowly. You say, a buckle like a saucer. And a collar out to here. And brocade. “They’d think that they had to salute it,” he says. “They’d not put it on, they’d be frightened of getting egg on it.” It’s dawning on him who’ll have to wear the thing. “I’d look like a Minister,” he says in horror; and then the wind gets into the sack, and he asks if the collar could come up over the ears." },
        { label: "“It’ll be mine. You’re only lent it.”", tone: "demon", reply: "He opens his mouth, and there isn’t anything to put in it. “Sect property,” you go on. “Signed for. One coat, on the inventory. I’d be very displeased to see it on somebody else.” You’ve got him, and he knows it: he has never lost a thing he’d signed for in his life. “That’s a dirty trick, My Lord,” says the Marshal, with the deepest respect. He puts out his hand for the form." },
      ],
      needs: [
        { kind: "resource", key: "frost_wolf_pelt", qty: 8, use: "The collar. Up to the ears" },
        { kind: "resource", key: "bat_leather", qty: 6, use: "Black hide the wind can’t find" },
        { kind: "resource", key: "copper_ore", qty: 10, use: "One buckle, for a wide man’s belt" },
      ],
      bring: "Hold it out for him",
      made: [
        "It’s black, and it comes down to his heels. The wolf stands up round his neck as thick as a hedge. Under it they’ve put him into his good red, with the gold edge, since the quartermaster said that he wasn’t having that collar over a sack.\n\nHe goes straight up the north stair in it. You hear the teeth; you hear him stop. It’s young Tong’s hut-mate, on second watch, the colour of skimmed milk. The Marshal’s hands go to the buckle. “Sir,” says the boy. He’s reading the cuff. “It says here, sir, I’m to say no.” He says it very bravely. There’s a pause, and then the great black coat opens like a door, and shuts again, and there are two heads coming out of the top of it. They stand the rest of the watch like that.",
        "It’s black, and it comes down to his heels. The wolf stands up round his neck as thick as a hedge. Under it there’s crimson, and a gold brocade edge a hand wide, and in the middle of him, where a buckle might go, there’s a moon.\n\nHe stands out in the snow in front of the whole legion with his arms held a little away from his sides. No one breathes. “Well?” says Yan Feiyan. From somewhere in the rear rank, a voice says reverently, “It’s the EMPEROR.” They do salute it. They salute it at every corner, all day; a sentry he tries to put it round backs away from him right along the wall, saying “Oh, no, sir. I’d only sit on it.” He comes down with it still on. He’s very warm, and quite put out.",
        "It’s black, and it comes down to his heels. The wolf stands up round his neck as thick as a hedge. Under it they’ve put him into his good red, with the gold edge, since it’s to be inspected with the coat. He’s signed for it in three places.\n\nYou watch him go along the wall, through the snow, like a man carrying a full bowl. At the north stair there’s a boy with his teeth going. The Marshal stops. You see his hand start for the buckle, and stick. He looks back at you down forty yards of wall. You shake your head. So he takes the boy by the scruff, marches him in to the guardroom fire, puts him in the good chair, and goes out and does the watch himself. “I’m only exercising it,” he calls. “For the owner.”",
      ],
      thanks: [
        { label: "Turn up the collar for him.", tone: "righteous", reply: "He lets you. He stands with his chin up, as one does for a tailor or a medal, and looks over your head. “I’d forgotten my ears,” says Yan Feiyan, from inside. “They’ve gone all hot. Is that what they do?” The snow’s coming down on the wolf and staying there. It’s some time before he adds anything. “Our mam used to do that,” he remarks. “With the collar. Just before you went.”" },
        { label: "“Let’s see you do the stairs.”", tone: "neutral", reply: "He does them. He does them again; it’s the swing of it, he says, there’s a sort of push you get at the turn. By the fourth time there are faces at every window, and he’s sweeping round the corner by the armoury with his arm flung out. He sees them. The Marshal of the legion comes slowly to attention, with snow on his nose. “Testing the hem,” he says. “Carry on.” Nobody does." },
        { label: "“Lose this one, and I’ll knit the next.”", tone: "demon", reply: "“You can’t knit, My Lord.” “No,” you say. He considers it. You can see him wearing it: on parade, with one arm longer than the other, in some terrible yellow, for the rest of his life, because you’d made it. “I’ll take very good care of this,” says Yan Feiyan. He does the buckle up another hole. And then, when you’re halfway down the stair, “What sort of a yellow?”" },
      ],
      look: "winter",
    },
    {
      id: "yanfeiyan_vf_map",
      title: "A map with no forts",
      glyph: "圖",
      ask: "Why have you drawn a pear on that map?",
      asked: "“Where? Oh.” He puts his elbow over it. It’s the big campaign map, the one with the red pins, and next to Hill 40 somebody has drawn a small, careful pear.\n\n“There was a tree there,” says Yan Feiyan. “On Hill 40. It took us three days and I lost some good men. It’s in all the books. And the whole time there was this pear tree, My Lord, with pears on it.” He takes his elbow away. “I’ve walked over every foot of the north. I can tell you where you’d put a catapult. I was asked last week by a lad from there if it was pretty, his village. I didn’t know. I’d only got it down as ‘Poor cover’.” He licks his thumb and has a go at rubbing out the pear. It doesn’t come off. “There ought to be another map,” he says. “Somebody ought to do it. With the other things on.”",
      answers: [
        { label: "“Start with where you were happy.”", tone: "righteous", reply: "“That’d be a very small map,” he begins. Then he stops, and screws up his eyes. “There was a barn at Lower Fen. It rained and rained, and we couldn’t march. Somebody taught the whole company to do handstands.” He gropes for the charcoal. “And there’s that stream. And the widow with the dumplings, but that’s three places, she moved.” He’s got to find another sheet to put on the end." },
        { label: "“Only what’s good to eat.”", tone: "neutral", reply: "He gives you a look of pure joy. “By season,” he says. “You’d want a colour for each. There’s a bank of wild garlic at Crow Pass you could smell from the enemy’s side. They had plums. We used to do swaps, at night, I never knew a thing about it, officially.” He has already put the plums in, on the far side of the line; and then he takes some thought, and leaves out the line." },
        { label: "“Leave the capital off it altogether.”", tone: "demon", reply: "There’s a frightened sort of silence. Then the gate-hinge laugh. “You can’t do that. It’s the CAPITAL. All the roads...” He looks at the place where it is. He puts his hand flat down on top of it. Three ministries, a palace, and eight hundred thousand people; and you can see him lift up the edge of his hand and peep. “There’d be a hole,” says Yan Feiyan. “What’d we put in it?” He’s got a few ideas. He’s been having them for ten years." },
      ],
      needs: [
        { kind: "resource", key: "beast_hide", qty: 8, use: "One great sheet, that’ll fold" },
        { kind: "resource", key: "spirit_ink", qty: 12, use: "Black, for paths and pears" },
        { kind: "resource", key: "bellflower_root", qty: 5, use: "Blue. He’s never drawn water in blue" },
      ],
      bring: "Unroll the clean hide",
      made: [
        "It takes nine nights, and every night there are more people. It was going to be only where HE’D been happy. But Deng looked over his shoulder and said that he’d once been kissed at Three Wells; so that went in; and then there was a queue.\n\nIt’s on the mess-hall wall. It’s got one barn, very large, with little men upside down. It’s got forty-one swimming places, in blue. Somebody’s dog is on it. There’s a hill where nothing at all took place except that it was morning, and the whole second company swears to it. He’s written the title himself in his flour-sack hand: *The North. Good Cover.* You see him bring in the lad from the village. The Marshal’s finger goes along a river, and stops. “Here,” he tells him. “I went back and asked. It’s got a bridge with geese.”",
        "It takes nine nights, and everyone in the barracks gets fat. He won’t put in anything he can’t vouch for, and so there are runners sent out: they come back with a cheese, or a crock of something, and he sits there with his eyes shut and his brush in the air. “Yes,” he’ll say. “That’s Upper Fen. That’s the red pot.”\n\nIt’s on the mess-hall wall. There’s no scale to it: it’s measured in hungry, very hungry, and worth it. There’s garlic, and plums, and a widow, three times, with arrows. Hill 40’s a pear. When Fatty Gou’s cousin comes down from the border and sees it he takes off his hat, and stands there reading for an hour, and says that the Marshal has missed out the eels. The Marshal’s already got his boots on.",
        "It takes nine nights. All of the roads still go there, he couldn’t bring himself to change the roads. So they come in from the eight corners of the north, ruled dead straight, with their milestones, and they arrive all together at the edge of a pond.\n\nIt’s a nice pond. It’s in blue. It’s got reeds, and nine ducks, and a bench with somebody asleep on it. There’s not one ministry. “I tried a turnip field,” Yan Feiyan tells you, “but I was enjoying it too much.” The legion files by on its way to supper. It’s eight hundred men who were left to starve by the people who used to live just there. Nobody says anything. But one by one, as they go past, each of them puts out a finger and touches a duck.",
      ],
      thanks: [
        { label: "Add a place of your own.", tone: "righteous", reply: "He gives you the brush, and doesn’t look. It’s a long time ago, and you’re not sure that the river still runs there; but there was a ford, and an evening. You put down a very small tree. When you’ve done he comes and bends over it with his hands behind him. “I don’t know that one,” says the Marshal. “It isn’t there now,” you say. He nods. He gets the blue, and goes over your river again, so that it’ll last." },
        { label: "“What’s this smudge here?”", tone: "neutral", reply: "“That’s not a smudge, that’s a sheep.” You turn your head. “It was asleep,” he says. “All right, that’s where I put my elbow. But there WAS a sheep, just about there. I’ve thought of it often.” He leans in with his smallest brush and his tongue between his teeth. He gives the smudge four feet and an ear. It’s the best thing on the entire map, and he’s so proud of it that he goes and fetches people." },
        { label: "“We’ll march on it in the spring.”", tone: "demon", reply: "“March on...” He’s got as far as reaching for the pins. Then he sees how you’re looking at it. “All of us?” says Yan Feiyan. “Eight hundred men, on a campaign, to a pear tree?” You tell him that you’ll want an order of battle. He walks up and down. “We’d need baskets,” he says. “We’d need to be at the garlic by the third. Oh, My Lord. What’ll we tell people that we’re DOING?” Pears, you say. He’s writing it at the top of a clean sheet." },
      ],
    },
  ],
  enough: [
    "That’s the lot, My Lord. You’ve had the whole store out on the floor. Shall we go and do something with our hands?",
    "I’ve nothing left to report. *He looks surprised at how little he minds.* We could just sit here. I’m told people do.",
    "You’ve asked me more than my own mother did, and she had a method. Come on. There’s work, or there’s supper.",
  ],
  bye: ["Dismissed. No. What do you say to a lord? Mind how you go.", "Go on. I’ll watch you to the corner. It’s only habit.", "Take this. It’s only a bit squashed. Eat it on the way.", "Good visit, My Lord. No casualties."],
};
