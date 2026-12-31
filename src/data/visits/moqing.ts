import type { VisitWords } from "./types";

// Mo Qing when you go to him: he heard you at the bottom of the hill, and has been pretending for ten minutes that he didn’t.
const RIDGE = { art: "halls/spirit_vein_3", name: "The star-platform, on the ridge" };

export const VISIT_MOQING: VisitWords = {
  id: "moqing",
  home: RIDGE,
  hello: {
    morning: [
      "Good morning, young master. You’ve had plums for breakfast. I say nothing. I only observe that there are none on you for me.",
      "Come up, come up. I’ve been listening to the bread. It’s nearly ready to be stolen.",
      "Ah, it’s you. I had been hoping for you or the milk.",
    ],
    day: [
      "Don’t speak! *He holds up a finger.* The farrier. No? Oh, how delightful. I’m getting worse.",
      "Is it sunny? It feels sunny. It might be the stove. Sit down, and we’ll leave it open.",
      "I heard you at the culvert, and I put out the good cups, and then I hid them and put out the ordinary ones, so that you’d feel at home.",
      "You’ve a stone in your left boot. You’ve had it since the bridge. I admire that in a man.",
    ],
    night: [
      "They’re all up, brother. I’ve told them that you were coming, and one or two have moved over.",
      "Mind the step. There isn’t one. I like to say it, and hear people look.",
      "Come in out of the dark. *He considers.* It’s dark in here as well. Come in out of that one.",
    ],
  },
  back: [
    "Back again! I’d only just finished thinking of what I should have said to you.",
    "Did you forget your hat? No, you’re wearing it. Did you forget mine?",
  ],
  scenes: [
    {
      id: "moqing_vs_crossing",
      place: { art: "cities/qingyun_market", name: "The wide road, Qingyun" },
      hour: "day",
      find: "A stout woman with a goose has hold of the greatest oracle in two realms by the elbow. She’s taking him across the road. “There we are, Grandad,” she says. “Mind the cart.” She props him up against the fountain, pats him, and goes. Mo Qing stands there, tapping his stick, with a face of saintly patience. “Is that you, young master?” he murmurs. “Don’t give me away. That’s the ninth.” He came down for ginger, at ten o’clock. He’d paused at the edge to blow his nose. “I didn’t want to cross. I’ve not wanted to cross all day. But they’re so *pleased.*” A small boy has just stopped, and is wiping his palm on his shirt. “Oh, dear,” says Mo Qing.",
      answers: [
        {
          label: "Let the boy. Go along behind.",
          tone: "righteous",
          reply: "He’s about seven, and nobody has ever leaned on him before. He holds up his other hand; a brewer’s dray pulls in; and it goes over like an emperor’s funeral, boy and oracle, a step at a time. Mo Qing asks what the road’s like, and he’s told: there’s a puddle that looks like a pig, and a yellow door. He hadn’t known about the door. “You did that extremely well,” he says on the other side. The boy looks round for somebody else who’s old. “That was the ginger shop, back there,” Mo Qing remarks to you when he’s gone. “I’ll wait. There’s bound to be a tenth.”",
          later: "I’ve had a letter from the boy at the crossing. He has helped forty-one people. He says that some of them put up a fight.",
        },
        {
          label: "“Which side do you want to be on?”",
          tone: "neutral",
          reply: "It seems that no one has thought to ask. He leans on the stick. “Well, the ginger’s over there. But there’s a man on this side frying something in batter.” “And there’s a girl who sings, but she’s in the middle. She’s on a wagon.” You take him to the middle. You stand there, back to back, in the very centre of the wide road at noon, with the carts going by on either hand; and the girl on the wagon sings the one about the miller. He’s never been so happy. Six people come out to rescue you. You buy them all something in batter.",
        },
        {
          label: "Tell the whole street who he is.",
          tone: "demon",
          reply: "You’ve a carrying voice. Every head turns. *Mo Qing. The* Mo Qing? The woman with the goose has gone the colour of whey. She called him Grandad! She patted him! They’re on their knees, all the way back to the bakery. “Now look what you’ve done,” he says under his breath. He clears his throat. He lifts one long finger, and the road holds its breath. “I foresee,” cries the oracle, in a terrible hollow voice, “that somebody is going to take me back across!” There’s a silence. And then the goose-woman gets up off her knees, and she’s laughing, and she offers him her arm.",
        },
      ],
    },
    {
      id: "moqing_vs_other",
      place: { art: "cities/willow_ferry", name: "The queue at Willow Ferry" },
      hour: "day",
      find: "There’s a sign on the landing: THE GREAT MO QING. TWO COPPERS. Under it sits a big man in a blindfold, with a splendid white beard. He’s got a glass ball. There’s a queue. It goes back as far as the smokehouse, and fourth from the front, on his toes with excitement, with his two coppers ready in his fist, is Mo Qing. “Sh!” he says to you. “He’s *marvellous.* He does a sort of a moan first. I never thought of a moan.” The great oracle takes a farmer’s hand, and tells him that he’ll be happy. “Just like that!” breathes Mo Qing. “Five hundred years, brother. I used to give them the date.” The queue moves up. “What shall I ask him?”",
      answers: [
        {
          label: "“Ask him what you’d most like to know.”",
          tone: "righteous",
          reply: "He sits down on the crate. He holds out his palm, and the other man bends over it, and moans. And Mo Qing asks, so low that you hardly hear it, whether the ones he taught have forgiven him. The big man’s thumb stops moving. He’s a barge-hand called Gan. He looks at the hand; it’s old, there’s ink in it, and it isn’t quite still. “I reckon that they have, Dad,” says Gan, in his own voice. “I reckon that they’re only wondering why you don’t come to dinner.” Mo Qing pays him. He gives him both the coppers, and his hat.",
          later: "I went to dinner, brother. Two of my old pupils, and their children. There was a place laid. I said that a man at a ferry had sent me.",
        },
        {
          label: "“Ask for his name.”",
          tone: "neutral",
          reply: "“I am Mo Qing,” says the big man hollowly. “How do you do,” says Mo Qing; “so am I.” There’s a splash, as the sign-boy falls off the landing. The beard has slipped. He’s called Gan, he whispers; he’s got four girls, and a bad back; he’ll go quietly. “But you can’t *go!*” cries Mo Qing. “There’s a queue!” And he draws up a second crate. They do it together. Gan does the moan. When Mo Qing starts on somebody’s exact date Gan treads on his foot, and tells them that they’ll be happy. By sundown they’ve a pint of coppers. The sign says THE TWO GREAT MO QINGS. FOUR COPPERS.",
        },
        {
          label: "Push in. Hold out your own hand.",
          tone: "demon",
          reply: "The great oracle takes your hand, and moans. He looks. He stops moaning. He turns your palm to the light, and pushes up his blindfold with a thumb. “There’s nothing in here,” he says. His voice has gone thin. “It’s... sir, it goes on for ever, and then there’s nothing *written.*” Mo Qing has come up beside you. “You can see that?” he asks softly. The big man nods. “He’s real,” says Mo Qing. “Oh, brother, he’s *real,* he’s no idea!” And he takes that enormous, frightened hand, and shakes it, and asks if he might come on Thursdays for lessons. It’s some time before you make out who’d be giving them.",
        },
      ],
    },
    {
      id: "moqing_vs_eyes",
      place: RIDGE,
      find: "He’s fallen asleep on the steps in the sun, and somebody has been at him with a brush. There are two eyes painted on his blindfold. They’re as big as saucers, with lashes, and the left one’s looking at its nose. He wakes as you come up. “Young master!” he says, and the eyes gaze past you in wild surprise. “I’ve had such an interesting afternoon. Everybody’s so attentive. The abbot from Reed Hollow came about a dream. He began it three times. Then he said that he would sooner not trouble me, and he *ran.*” He leans nearer. You bite the inside of your cheek. “Brother,” says Mo Qing, “is there something on my face?” From behind the water-butt comes a snort, and then a smack.",
      answers: [
        {
          label: "Tell him. Gently, all of it.",
          tone: "righteous",
          reply: "He puts up his fingertips. He goes round one, and then along the lashes. He finds the squint. For a moment he doesn’t say a thing, and behind the water-butt there’s perfect silence. “It’s brown,” says Mo Qing. You ask how he knows. “Mine are brown. Someone has asked somebody.” His mouth has gone a bit crooked. Then he turns that appalling face full on the water-butt. “I can see you, Pip,” he says. There’s a shriek, and four of them break for the trees. He’ll not have it washed. He wears it down to supper; and the cook, who’s afraid of nothing, serves the entire meal with his back turned.",
          later: "I’ve asked for a new pair, for best. The children wanted to know what sort of expression. I said, ‘As if somebody had just come in.’",
        },
        {
          label: "“Not a thing. You look wide awake.”",
          tone: "neutral",
          reply: "“Do I? I feel it.” So he does the round of the evening with you, on your arm, just as he is. The sentry salutes, and walks into the gate. Two elders break off in the middle of a quarrel. At the fishpond an old nun meets his gaze, or half of it, and makes the sign against ghosts. “How *are* you all?” cries Mo Qing, with his eyes rolling benevolently on every side. It’s at the foot of the stairs that he stops. “It’s the left one, isn’t it?” he says out of the corner of his mouth. “I could tell by the nun. Don’t spoil it, brother. We haven’t done the kitchens yet.”",
        },
        {
          label: "Borrow the brush. Add eyebrows.",
          tone: "demon",
          reply: "A small inky hand passes it round the water-butt. “Hold still,” you say, “there’s a fly.” He holds still. He has gone very quiet, with his chin up, like someone being shaved. You give him the left. You take the right one up in the middle; now he’s just seen the bill. “That’s an odd sort of fly,” Mo Qing observes. It’s got a cousin, you tell him. There’s stifled agony from the water-butt. “And I dare say that it will want a moustache,” says Mo Qing. “I’d leave it room.” Four children come out and lie down on the grass, and cry. He’s been awake since the first lash.",
        },
      ],
    },
    {
      id: "moqing_vs_cat",
      place: { art: "spots/moon_peak", name: "Below the ridge, late" },
      hour: "night",
      find: "“Don’t startle him,” says Mo Qing. He’s on his cushion in the dark, with a saucer beside him, and there’s something across his knees. It’s purring. You feel it in the soles of your feet. “A cat has adopted me,” he says. “He comes for the cream. He’s rather a big fellow, and somebody’s been unkind to him; he’s only got the one ear.” The moon comes out. It’s a snow leopard. It’s nine feet long, and it has a paw round his waist. It opens one green eye, and looks at you over his shoulder. It looks as people do who’ve told a small lie, a good while ago, to someone nice. “He’s shy,” says Mo Qing. He’s scratching it beneath the chin. “Isn’t he a fine cat?”",
      answers: [
        {
          label: "“He’s a very fine cat.”",
          tone: "neutral",
          reply: "The leopard lets out its breath. “There,” Mo Qing tells it, “he likes you.” You sit down at a respectful distance. The purr starts up again. “He worries, you know,” says Mo Qing presently, in a low voice, with his mouth turned away from the one ear. “He thinks that if I knew what he was I’d want him to go. So he makes himself small. He’s been trying to *mew,* brother.” You ask him how long he’s known. “My dear boy. He sat on my foot.” He moves the saucer closer. “One doesn’t like to say,” says Mo Qing. “I’ve been a perfectly ordinary old man for *him* since the autumn.”",
          later: "My cat came to call by daylight. The whole refectory stood on the tables. I said, ‘Oh, do you know, I believe he’s put on weight.’",
        },
        {
          label: "Hold out your hand to it.",
          tone: "righteous",
          reply: "You go down on one knee, and wait. It’s a long wait. There’s a whisker, and a breath that smells of cream and murder. Then the great flat head comes down into your palm like a boulder. The fur’s so deep that you lose your fingers. There’s an old scar under it, all the way round, where something was once much too tight. “You’ve found that, have you?” says Mo Qing. “Yes. So did I.” He takes hold of your wrist, and moves it an inch. “Just there. He’s never been able to reach it.” The hind leg starts to go. It knocks over the teapot, the lamp, and you.",
        },
        {
          label: "Growl at it. See what it does.",
          tone: "demon",
          reply: "You do it from the chest. The ear goes flat. Something begins to come up out of that leopard that’s got nothing to do with cream; the cups are humming on the tray. You lean in. You’re nose to nose. “*Boys,*” says Mo Qing. He hasn’t raised his voice. He’s licked his handkerchief, and he’s cleaning somebody’s chin with it, and it isn’t yours. The growl turns into a cough. The leopard looks away first, at a tree, as though it’d always meant to. “He doesn’t mean anything by it,” Mo Qing tells you both. You’re not sure which of you he’s speaking about. He gives you each a biscuit. You both eat it.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "moqing_v_fingers",
      ask: "How many fingers am I holding up?",
      line: "Three. *He hasn’t moved.* It’s always three! I’ve been asked it by eleven emperors, and an abbess, and every child I ever met; and they all hold up three. Nobody can tell me why. I’ve no gift at all in the matter, brother. I just say ‘three’, and people go away and change their lives.",
      replies: [
        { say: "Now how many?", back: "Four. No? *Two spots of colour have come up over his beard.* None! None at all? You had it behind your BACK? Oh, you wicked man. Seven hundred years! Do it again. Don’t tell anybody. Do it again.", later: "I had an ambassador in, and I said, ‘Three,’ and he had a glove on. It’s all your doing, young master. I’ve lost my nerve completely." },
        { say: "And if someone holds up two?", back: "Then I say, ‘Look again.’ They look at their hand for a long time. I have known them put up another one, out of politeness. *He nods several times.* I built a career on that. I’d think about it, if I were you, the next time that somebody tells you what the stars want." },
      ],
    },
    {
      id: "moqing_v_spoon",
      ask: "What’s the worst prophecy you ever gave?",
      line: "The spoon. I told the Emperor Wen that he’d be undone by a spoon. It’s what I saw! One gets a flash, young master, and it isn’t labelled. He had every spoon in the empire melted down. There were nine years of soup being drunk out of the bowl. People went blue. An ambassador was arrested for a ladle.",
      replies: [
        { say: "And did a spoon undo him?", back: "Entirely! He found one that they had missed, at the back of a drawer. It was wooden. He thought, ‘I could make that.’ He handed in his crown and went to live by a lake. *He folds his hands over his stomach.* I’ve got one of his. The bowl’s on the wrong way up. He was the happiest man I ever ruined.", later: "I’ve looked out the Emperor’s spoon for you. *It’s worn as thin as a leaf.* It only holds a drop. One has to sit there a long time. I think he’d thought of that." },
        { say: "Couldn’t you have kept quiet?", back: "I’ve asked myself. He had asked me, you see, what would become of him. I might have said, ‘You’ll be very happy.’ It was the same prophecy! It was only the other end of it! *He pulls at his beard with both hands.* And nobody would have had to eat pudding with a fork." },
      ],
    },
    {
      id: "moqing_v_knit",
      ask: "What’s that you’re sitting on?",
      line: "Nothing. *It’s wool. There’s a great deal of it, and he’s sitting on it like a hen.* Very well. I have taken up knitting. One doesn’t have to see it. I had thought it would be a sock, and then it seemed to want to go on. It’s for you, brother. Hold up your arms. *He counts.* You’ve only got the two?",
      replies: [
        { say: "It has three sleeves.", back: "I was afraid of that. I lost my place; the owl spoke to me. *He feels his way along the third as far as the cuff. It’s much the best one.* I could take it off. It’s a pity, though. I’d just got the hang of it by then. It’s got a pattern, look. That’s the Great Bear, having a scratch." },
        { say: "I’ll wear it now.", back: "Now? It’s got needles in it! *But he’s pulling it on over your head, and it’s warm, and smells of tea, and he goes round you with his palms, tugging and patting, until he comes to the bit that’s left over. He stops.* ...Do you know, I think that I may have been counting myself in.", later: "I’m told that you wore the jersey to the elders’ meeting. The third sleeve got a vote. I was never so proud of anything in the stars." },
      ],
    },
    {
      id: "moqing_v_sleeve",
      after: "moqing_v_knit",
      ask: "I’ve found out what the third sleeve’s for.",
      line: "Have you? Don’t tell me. Is it for soup? I lay awake over it. I thought it might be a place to keep the other arm, on days when one’s tired. Hu Lin says that it’s for when you’re in two minds. The cook says that it’s for the oven. *He is sitting right on the edge of the cushion.* Well, go on!",
      replies: [
        { say: "Put your arm in it.", back: "*He gropes, and finds the cuff, and pushes his hand through it, and there’s yours. You’re standing side by side now, wearing the same jersey.* Oh. Oh, that’s good. We shall have to do everything in step. *He tries a step.* The privy’s going to be a problem. But I wouldn’t change a stitch, brother.", later: "I’ve cast on another. This one’s got five. I thought that we might go down to supper." },
        { say: "It’s for nothing. I like it.", back: "Nothing! *He says it with a sort of reverence.* I never once made a thing that was for nothing. A chart’s for something. A prophecy is for something dreadful, as a rule. *He finds the sleeve, where it hangs down behind you, and gives it a little shake, as one shakes hands.* How do you do?" },
      ],
    },
    {
      id: "moqing_v_whisper",
      ask: "Can I tell you a secret?",
      line: "Of course. I’m a tomb. Shall I tell you one first, for company? *He bends close, puts a hand to his mouth, and speaks in a voice that lifts the birds off the pine.* THE COOK DYES HIS BEARD. *Far down the hill a pan falls.* ...What was that? People will drop things, just as one’s being confidential.",
      replies: [
        { say: "Do you know that you can’t whisper?", back: "I’m whispering now. *Someone on the next ridge turns round.* Am I not? But I’ve been whispering for seven hundred years! I whispered all through the peace talks! *It’s dawning on him, by stages, like a man remembering that he left a pot on.* ...Oh. So THAT’S why they signed.", later: "I’ve practised whispering. Listen. *His lips move. There’s no sound at all.* There! Hu Lin says that it’s perfect. I told her the most dreadful thing about you." },
        { say: "I’ve forgotten mine.", back: "Have you? What a pity. It comes over so many people. *He pats your knee.* I’ve been told that I’m so easy to talk to; and yet, brother, in all my life I don’t believe that anyone has ever got as far as the secret. They say, ‘Mo Qing, may I confide in you?’ And then I say, YES, and off they go." },
      ],
    },
    {
      id: "moqing_v_knees",
      ask: "What do you and Gu Wen talk about?",
      line: "Our knees. We have a council. He’s only forty-one, but he’s got a left one that does the weather. I consulted the Weaver, and the Ox, and the outer mansions, and I told him, ‘Fair until Friday.’ He put a hand on that knee, and he said, ‘Wet by four.’ *He brings his fist down softly on the cushion.* It was, young master. At ten to.",
      replies: [
        { say: "You’re jealous of a knee.", back: "Bitterly. I’ve the finest astrolabe under Heaven. It took nine years to grind. He got his by kneeling in a ditch! *He subsides.* I’ve asked if I may borrow it. He’s letting me sit beside it on Thursday. I’ve said that I’d bring a cushion for it.", later: "Gu Wen’s knee has been wrong! It said snow! *He’s nearly dancing.* I sent him a card. He says that it was sleet, and that sleet counts, and we’re going to arbitration." },
        { say: "And what do your knees say?", back: "Mine only say, ‘Not again.’ They’ve no gift. *He rubs them, quite kindly.* But I’ll tell you something. When we’ve finished with the knees we go on to the elbows; and by the time we get to the feet it’s nearly midnight, and we have neither of us mentioned one single person who’s dead. We’re very careful about it. It’s what the knees are for." },
      ],
    },
    {
      id: "moqing_v_chimes",
      ask: "Is there anything you can’t bear?",
      line: "Shut the door. Is it shut? *He takes hold of your sleeve.* Wind chimes. I can’t abide them. And everybody GIVES them to me! ‘He’s blind, poor old soul, he’ll like a chime.’ I’ve got thirty-one. They’re in the big chest, rolled up in a quilt, and on a rough night I can hear them in there, brother. Thinking about it.",
      replies: [
        { say: "Give them to an enemy.", back: "I’m short of enemies. It’s a great drawback to getting on with people. *His fingers have begun to go on the table, quick and light.* There’s that Court of mine, though. They sleep so badly. A present. A set for each window, from an old colleague. ‘To be hung where the breeze is freshest.’ Oh, that’s beneath me. Have you any ribbon?" },
        { say: "Why not say that you hate them?", back: "To whom? The last was from the farrier’s girl. She’s five. She made it from nails and a fork. She held it up, and she blew on it for me. *He sighs, from the very bottom.* So I’ve got one up. It’s out there now. It goes ‘clank’. It’s the only one that I could ever stand, and I’d kill anyone who touched it.", later: "The fork’s fallen off my chime. It only goes ‘cla’. I lay there all night, waiting for the ‘nk’. The farrier’s girl is coming at noon, with a hammer." },
      ],
    },
    {
      id: "moqing_v_revenge",
      after: "moqing_v_chimes",
      by: 0,
      ask: "Has the Court written about the wind chimes?",
      line: "Listen to this. Hu Lin read it to me twice. ‘The Conclave is touched beyond words.’ They’ve hung them ALL. They have one over the Regent’s bed. There was a gale on Tuesday. *He’s holding his sides.* And they think that it’s an oracle! They’ve got a man sitting up with a pen, brother, writing down what the chimes say!",
      replies: [
        { say: "And what do they say?", back: "‘Ting.’ They sent me a page of it. Forty tings, and a tong, and would I kindly interpret the tong? *He has to wipe his face upon his sleeve.* I’ve been thinking it over. I could tell them the truth. Or I could tell them that it means, ‘Give the kitchen staff a holiday.’", later: "The Court’s scullions have had their first holiday in four hundred years. They went to the sea. They’ve sent me a present, brother. It’s got shells on it. It tinkles." },
        { say: "You’ll have to confess.", back: "I did. I wrote, ‘I sent them out of spite, because I can’t stand the things.’ *He rocks to and fro.* And they’ve replied that this is a deep saying. They’ve had it carved. One simply can’t be rude to those people. I had thought it was only me that they never listened to; they don’t do it to anybody." },
      ],
    },
    {
      id: "moqing_v_plums",
      ask: "Was there ever a Mrs Mo?",
      line: "There was a Miss Yu. She had the pickled-plum stall by the Court’s back gate. *For once there’s nothing tapping.* I’d looked myself up, you see. One isn’t meant to. It said, ‘Unwed.’ So I thought that it’d be unkind to raise her hopes. I bought plums from her every day for eleven years, and talked about vinegar, and I never said one word.",
      replies: [
        { say: "Did she ever know?", back: "I went back, when I was old. She was older. She’d nine grandchildren. She said, ‘I used to put in an extra one, and you never counted.’ *He turns his cup about.* Then she asked me what the stars had really said, and I told her, and she hit me with a dishcloth. She said, ‘Of course it did, you fool. You hadn’t ASKED me yet.’" },
        { say: "The stars were wrong.", back: "No, that’s the joke of it. They were perfectly right. I read that I didn’t, and so I didn’t. *He lets that lie there a while.* I’ve told a good many people their fortunes, brother. I’ve tried since then not to think how many Miss Yus there were in it. If you should ever hear me say, ‘It’s written,’ throw a plum at me.", later: "You’ll find a jar on the step. Plums. I made them up myself, from what I could remember of all that talk about vinegar. *He clears his throat.* There’s an extra one. I thought I’d mention it." },
      ],
    },
    {
      id: "moqing_v_sound",
      ask: "What do I sound like, coming up the path?",
      line: "You put the foot down flat. All of it at once, and very quiet. Not like a thief. A thief goes on his toes. *He’s choosing his words, and that’s rare.* I noticed it on the first night. You walk about this mountain as a man goes through a house where there are people asleep downstairs. I never heard you put a heel down, not that whole year.",
      replies: [
        { say: "Perhaps there are people asleep.", back: "Yes. I thought that it’d be something of the sort. *He leans over, and raps on the boards, twice, politely, with one knuckle, and sits back.* They’re not light sleepers, though, I fancy. I come of people who knew them. The story is that they were a dreadfully noisy lot. You might stamp, young master. I think they’d take it as a kindness." },
        { say: "And nowadays?", back: "On Tuesday you came up here two steps at a time, and you kicked a bucket, and swore. *His whole face has gone up like a blind.* I hadn’t got any tea on. I just sat here, with my hands in my lap. I’d waited such a while to hear that bucket.", later: "I’ve put the bucket back in the same place, brother. It’s a bit to the left. I wouldn’t like you to miss it." },
      ],
    },
  ],
  favours: [
    {
      id: "moqing_vf_sledge",
      title: "Down the north slope",
      glyph: "雪",
      ask: "You go very quiet when the juniors shout.",
      asked: "“Do I?” says Mo Qing. They’re up on the north slope, where the snow lies until June. One can hear them from his step. There’s a scrape, and then a scream going away downhill, thinner and thinner; and a thump. Then there’s nothing at all. And then a small voice, a long way off, says, “*Again!*”\n\n“They’re doing it on tea-trays,” he says. His head has gone round after the last one like a sunflower’s. “I went up there. I thought that I’d just stand near it. They all stopped, and bowed, and someone asked if there was going to be an avalanche.” He straightens his cuffs. “I was at the top of a hill for five hundred years, young master. Everyone was most respectful. Nobody ever mentioned that one could go *down.*”",
      answers: [
        { label: "“We’ll go down together. One sledge.”", tone: "righteous", reply: "“Both of us?” He’s got hold of your arm already. “Who’d steer?” You would, you tell him. “And what would I do?” He could scream. He’s not sure that he knows how; it hasn’t come up. He tries a small one, there on the step, behind his hand. It’s about the size of a mouse. “It’ll want a run at it,” Mo Qing says. All that evening, from the ridge, you can hear him at practice, and the dogs of three farms joining in." },
        { label: "“You steer. By ear.”", tone: "neutral", reply: "“Trees do have a sort of hush,” he says, considering. “A rock’s more of a *no.*” He goes on considering it, and his fingers begin to walk down the table. There’s a dip there that swallows the sound, and he’d keep to the right of that. You ask what the far wall at the bottom sounds like. The fingers stop. “I hadn’t heard about a wall,” says Mo Qing. He’s delighted. He asks if you’d be so good as to stand in front of it." },
        { label: "“We’ll race the juniors. For pudding.”", tone: "demon", reply: "“A race!” It’d be beneath him. They’re children. “What sort of pudding?” Sponge, you say, with syrup. A look comes over what you can see of him that must have been last seen by the man who ground his astrolabe. “They’ll be going round by the birches,” says Mo Qing, low and fast. “I’ve heard them. There’s a quicker way. It goes over the pig-house.” Over it? “It’s got quite a gentle roof,” says the oracle, “and I’m seven hundred years old. What would they do to me?”" },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 6, use: "Bent, for runners. It likes to be bent" },
        { kind: "resource", key: "fog_hare_fur", qty: 12, use: "A coat with a big collar. That’s to land on" },
        { kind: "resource", key: "pine_resin", qty: 6, use: "Rubbed on underneath, till it squeaks" },
      ],
      bring: "Button him into the coat",
      made: [
        "The coat comes down to his boots, dark blue, and there’s so much fur round the neck that he looks like an owl in a hedge. The snow’s coming down softly. All of the juniors have stopped to watch.\n\nYou get on in front. Two long arms come round you and lock. “I’d just like to say,” he begins; and you push off. It’s nothing at first. Then the hill drops out from under you like a trap. There’s a howl, and it’s the wind; and then it’s him. It comes out of the very bottom of seven centuries, and it goes up like a rocket and it doesn’t stop, over the dip, by the birches, through somebody’s snowman; and you’re both of you lying on your backs in a drift, with your ears ringing. Snow falls on his blindfold. “Again,” says Mo Qing.",
        "The coat comes down to his boots, dark blue, and there’s so much fur round the neck that he looks like an owl in a hedge. The snow’s coming down softly. The juniors have all stopped to watch, and one’s praying.\n\nHe sits in front. You’re behind, with nothing whatever to hold but him. He puts his head on one side. “It’s a very talkative hill,” says Mo Qing, and he lets go. You go left at a hush. You lean. A birch goes by, so close that it takes your hat. He’s laughing; he’s calling them out like old friends, *rock! ditch! good evening, madam!* and he threads the pair of you down through the lot of it in the half-dark like a needle. You stop a foot from the wall. He reaches out and gives it a pat. “I knew that it was shy,” he says.",
        "The coat comes down to his boots, dark blue, and there’s so much fur round the neck that he looks like an owl in a hedge. The snow’s coming down softly. There are nine tea-trays drawn up along the top, and a boy with a flag.\n\nThey do go round by the birches. You don’t. You take the bank, and the woodstack, and there’s a long black slope with a chimney in it, coming up fast. “*Now!*” shrieks the oracle. There’s a rattle of tiles. There’s a silence, with stars in it. You’ve time to see the whole valley laid out beneath your boots, and a pig, looking up. Then the drift takes you, sledge and all, eleven yards past the flag. He comes up out of it with a tile in his collar. “Syrup,” says Mo Qing to the juniors, in a hollow voice. “I *foresaw* it.”",
      ],
      thanks: [
        { label: "Carry the sledge back up the hill.", tone: "righteous", reply: "It’s a stiff climb, and he won’t be helped. The juniors go up all round him now; they’ve quite forgotten to bow, and they’re telling him about the bump. There’s a very little one who’s tired. You look back, and he’s on the sledge, and Mo Qing has the rope over his shoulder. “They always told me,” he says to you, puffing, “that it was the view, up there, that was the point.” He’s pink to the ears. He sits down on the top, and feels to see if there’s room. “Come along, come along. Who’s next?”" },
        { label: "“You screamed like a kettle.”", tone: "neutral", reply: "“Did I? What sort? A big one?” One of the copper ones, you tell him, from the main kitchen. He’s so proud. They heard it at the gatehouse, it turns out. They stood to arms. Ling Xiao himself came up the back of the hill at a run, with forty men and a rope; and he’s looking down now at the greatest oracle of the age, who’s sitting in a drift with one boot off. “Report,” says Ling Xiao at last. “It’s *slippery,*” says Mo Qing. “Get on, get on, there’s room for three!”" },
        { label: "Put snow down his neck.", tone: "demon", reply: "He makes a noise like a stepped-on bagpipe. It goes round that hill that you’ve killed him. “That was very well done,” says Mo Qing. “I never heard you stoop.” He bends down and feels about, in an absent sort of way, for his stick. He’s patting something. “Now, the difficulty,” he says, “with throwing at a man that one can’t see,” and it gets you under the left ear; “is that one’s obliged to go by the giggling.” The next eight do as well. He’s got Hu Lin passing them up to him." },
      ],
      look: "winter",
    },
    {
      id: "moqing_vf_present",
      title: "A thing he can’t guess",
      glyph: "匣",
      ask: "Don’t you want to open your parcel?",
      asked: "It’s from an old client: gold paper, and a bow. He gives it back to you to unwrap. “It’s a jade frog,” says Mo Qing. It is. “One hears it sit. And there’s a card in it, and he’s sorry about his mother-in-law.” He’s very nice about the frog. He puts it with the other frogs.\n\n“I was watching the little ones at New Year,” he says, after a bit. “Listening to them. There’s a noise that the paper makes. Then there’s a noise that *they* make, just before. A kind of a hold.” He draws in his breath, to show you, with his hands open in the air in front of him. Nothing’s in them. He puts them in his lap again. “I’ve been given a good many things,” says Mo Qing. “I’ve always known, by the time that I had got hold of the string.”",
      answers: [
        { label: "“It’ll be something that I use every day.”", tone: "righteous", reply: "“Don’t *tell* me!” He’s got his hands over his ears. He takes one off. “Every day?” You say no more. You see him go all round your life, as one might go round a room in the dark, touching things; and it’s odd to watch, for he goes so carefully. “It isn’t your teacup,” he says. “You’d miss that.” You ask how he’d know. “It’s got a chip,” says Mo Qing. “You turn it away from people, when you pour. I wouldn’t take that, brother.”" },
        { label: "“You’ll never guess. I’d stake the sect on it.”", tone: "neutral", reply: "“The whole sect? With the laundry?” He rubs his hands. That evening he sends you questions. Would it go in a hat? Is it older than he is? You send back *Yes,* and *Yes.* At midnight there’s a tap on your shutter. “Is it a *badger?*” says a hopeful voice in the dark. You tell him to go to bed. He goes off down the path, trying things over under his breath: a hinge, a cloud, a duke. He hasn’t had such a good time in years." },
        { label: "“I’ll take it from under your nose.”", tone: "demon", reply: "“You won’t,” says Mo Qing. “I can hear a moth change its mind.” You tell him that you’ll do it before he’s finished his tea. You can see him counting off the room, the frogs, the kettle, the spoons. “The spoon’s still there,” he announces. “And so’s the other one. You’ve gone round behind me. You’re breathing through your mouth, brother, it’s shocking.” He drinks up. He taps the cup down in triumph. “There! And there’s nothing gone!” And you say good night to him, and go." },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 3, use: "A box that smells louder than what’s in it" },
        { kind: "resource", key: "fog_hare_fur", qty: 6, use: "Packed round it. It mustn’t say a word" },
        { kind: "resource", key: "lodestone", qty: 1, use: "In one corner, to weigh it down wrong" },
      ],
      bring: "Put the box on his knees",
      made: [
        "He tilts it. It doesn’t speak. He sniffs, and gets camphor, and sneezes. He weighs it in his hands, and it leans over to the left for no reason at all. “Oh,” says Mo Qing. The lid’s got a string on it. You see his hands stop.\n\nThere it is. He’s holding his breath. He’s got his mouth a bit open, like any child in the world, and he keeps it so for as long as he can. Then he puts his fingers down through the fur. He finds the ring, and the shank, and the four teeth. He goes over them again. It’s the key of your kitchen door. “You wake at four,” you say. “The stove’s generally in. There’s no need to knock.” He doesn’t tap anything. He has shut both his hands on it. “I thought it might be a badger,” he says at last.",
        "He tilts it. It doesn’t speak. He sniffs, and gets camphor, and sneezes. He weighs it in his hands, and it leans over to the left for no reason at all. “Oh,” says Mo Qing. The lid’s got a string on it. You see his hands stop.\n\nThere it is. He’s holding his breath. He’s got his mouth a bit open, like any child in the world, and he keeps it so for as long as he can. Then he puts his fingers down through the fur. He goes to the bottom. He goes round all the corners. He turns the thing over and shakes it, and a bit of fluff comes out. “There’s nothing in it,” he says. You wait. “There’s NOTHING IN IT!” roars Mo Qing. He’s got it clasped to his chest, and tears are running down into his beard. “I never even *thought* of nothing! Oh, brother! It’s just what I wanted!”",
        "He tilts it. It doesn’t speak. He sniffs, and gets camphor, and sneezes. He weighs it in his hands, and it leans over to the left for no reason at all. “Oh,” says Mo Qing. The lid’s got a string on it. You see his hands stop.\n\nThere it is. He’s holding his breath. He’s got his mouth a bit open, like any child in the world, and he keeps it so for as long as he can. Then he puts his fingers down through the fur. “It’s soft,” he reports. “It’s wool. It’s got a hole in one end, and at the other...” He breaks off. He puts out his left foot, and feels it. It’s bare. “That’s my SOCK!” cries Mo Qing. “I had that ON! I’ve been wondering for two days why it was draughty! How did you... I was *in* it!”",
      ],
      thanks: [
        { label: "“That noise. You made it.”", tone: "righteous", reply: "“Did I? Just before?” You tell him that he did. It was about so long. He would like to know what it was like, so you do it for him, as well as you’re able, with your hands out. “Yes,” says Mo Qing. “That’s the one.” He puts the lid on again. He ties the string himself, in a bow, and sets it on the shelf in front of all the frogs. “I’m going to leave it for a week,” he says, “and then I’ll have forgotten, with any luck, and I can do it again.”" },
        { label: "“And what did you get me?”", tone: "neutral", reply: "His jaw drops. He pats his pockets. He finds a walnut, a peg, and half a letter from an archduke, and it’s clear that they won’t do. Then he turns his back. There’s a deal of rustling, and some humming. What he puts into your hands is the box again, with the bow on it. It’s light. It’s silent. It leans to the left. “I’m not going to say a word,” says Mo Qing. He has sat down right in front of you with his chin on his fists. “Slowly, now,” he says. “I want to hear all of it.”" },
        { label: "“Badgers bite. Next year.”", tone: "demon", reply: "“Next year?” It comes out rather small. He says it again, in a different way. You can see what has happened; you’ve given him a thing to look forward to, and he doesn’t know what it is. He’s seven hundred years old, and he has gone and sat on his hands. “I shan’t look,” he says. “I could, you know. I’d only have to step outside.” He gets up and bolts the door to the platform. “There. I haven’t looked. Brother, you’d better go home, before I ask you if it’s bigger than a loaf.”" },
      ],
    },
  ],
  enough: [
    "I’m empty, young master. Turn me upside down, if you like. Shall we go and do something foolish, and have it to talk about tomorrow?",
    "That’s all the news there is, and I made up some of that. Let’s play at something. I’ll cheat, if it’d make you more comfortable.",
    "Listen. *You both listen.* There. I’ve nothing to add to that. Would you like a game, or shall we just go on having it?",
  ],
  bye: [
    "Off you go. Kick the bucket on your way, there’s a good fellow.",
    "Good night, brother. If it isn’t night, keep it for later.",
    "Mind how you go. I shall know if you don’t.",
    "Come back soon. I’d say when, but I’m trying to give it up.",
  ],
};
