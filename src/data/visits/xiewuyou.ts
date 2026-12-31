import type { VisitWords } from "./types";

// Xie Wuyou when you go to him: shut in his own strongroom, burgling a pie that was meant for him, telling fortunes because
// the fortune-teller has gone to lunch. He could move a frontier by post, and is brought down daily by something small.
const PAPER_ROOM = { art: "halls/shadow_hall_3", name: "The paper room, Shadow Hall" };
const STRONGROOM = { art: "halls/shadow_hall_3", name: "Outside the strongroom" };
const KITCHEN = { art: "halls/spirit_kitchen_3", name: "The kitchen, past midnight" };
const PUMP = { art: "cities/qingyun_market", name: "The fortune-teller’s stall" };
const PINES = { art: "spots/pine_grove", name: "Two chairs in the pines" };

export const VISIT_XIEWUYOU: VisitWords = {
  id: "xiewuyou",
  home: PAPER_ROOM,
  hello: {
    morning: [
      "My lord. You are up before the bad news. I’ve kept it for you, under a saucer.",
      "Good morning. The bread is fresh, and the treaty is not. I should begin with the bread.",
      "You find me in my shirtsleeves, my lord. If anyone asks, it was somebody else’s shirt.",
    ],
    day: [
      "Do come in, my lord. I was pretending to be interrupted, and it goes so much better with two.",
      "Mind the string, my lord. It isn’t attached to anything. I am curious to see who steps over it.",
      "I have cleared the good chair for you. The other has a petition on it that bites.",
      "I had four men posted to warn me that you were coming. I saw them from the window. They were waving.",
    ],
    night: [
      "A late lamp, my lord, and only two of us fool enough to sit by it. Do have the cushion.",
      "You have come for the quiet. There’s a little left. The clerks get through most of it by day.",
      "I heard a step, and I ran through everybody who wishes me ill. Then it was you. I was rather ashamed of the list.",
    ],
  },
  back: ["So soon, my lord? I had only got as far as admiring your exit.", "You’ve left something behind you. I can’t think what. You had better sit down until it comes to one of us."],
  scenes: [
    {
      id: "xiewuyou_vs_door",
      place: STRONGROOM,
      hour: "day",
      find: "The paper room is empty, but the wall is knocking. It’s a civil sort of knock. You trace it to the new strongroom: a door of black iron with nineteen wheels in it and no keyhole, which has been the wonder of the Shadow Hall since Monday. “Ah,” says the door. “My lord. I am in conference.” There’s a pause. “It opens to a spoken word,” the door goes on, rather faintly. “One that nobody living would expect of me. I set it this morning. I have been trying to think, for the last two hours, what I should be least likely to say.”",
      answers: [
        {
          label: "“Is it ‘please’?”",
          tone: "neutral",
          reply: "Something in the iron says *tock*. All nineteen wheels go round, one after another, with a noise like a drawer full of spoons, and the door swings out upon Xie Wuyou, who’s sitting on a deed-box with a stump of candle and somebody else’s cheese. He gets up. He brushes off the crumbs. “I considered it burglar-proof,” he says. “They come with drills, my lord. They come with acid. There has never been one who said ‘please’.” He looks round at the door. “Nor I. I was in there for two hours, and I shouted ‘Treason’ at it.”",
          later: "I have changed the word upon the strongroom, my lord. I won’t say what to. Simply be polite to it, and keep going.",
        },
        {
          label: "“Is it ‘help’?”",
          tone: "righteous",
          reply: "Nothing stirs. “No, my lord,” says the door. Then, after a time, “It might have been, though. I see that.” You hear him clear his throat. “Help,” he says, as one might try a coin from abroad on one’s teeth. You’ve gone down on your knees meanwhile to look at the hinges. They are on your side, two of them, each with a brass pin, and you draw them out with a butter knife. The great door leans, and lies down. Xie Wuyou looks at it over his candle. “Nineteen wheels,” he says, “and I hung it on a couple of nails.”",
        },
        {
          label: "Pull up a chair. Ask him things.",
          tone: "demon",
          reply: "You have never before had him where he couldn’t leave. “My lord,” says the door, “this is beneath us both.” You ask who put the radish in the Third Elder’s hat. There’s a silence. “I did,” says the door. You ask what he truly thinks of the new anthem, and he tells you, with examples. About four o’clock a clerk comes by, and says the word, and it opens; he has to say it twice. By then you’ve moved on to hair. “A walnut rinse,” the prisoner’s saying, with his eyes shut, “once a month, and if it ever gets about, my lord, I shall know that it was you.”",
          later: "I had a walnut in my soup this morning, my lord. A single one. In the middle. I looked round the entire room, and nobody was looking at me.",
        },
      ],
    },
    {
      id: "xiewuyou_vs_pie",
      place: KITCHEN,
      hour: "night",
      find: "There is a man on the kitchen floor with a dark lantern. He’s in black to the eyes, and he has a plan of the building. “Get down, my lord!” breathes Xie Wuyou. He’s been a week on it, he tells you, behind the flour bin: the cook’s hours, the third floorboard, a diversion in the henhouse at the stroke of one. There’s to be cold pie. He rises, crosses the room like smoke, lifts the cover from the dish, and stops. There’s one large slice in there, with a card against it. *Secretary Xie*, it says. *Fork’s in the left-hand drawer.* He turns to you a face of utter ruin.",
      answers: [
        {
          label: "“She thought you’d be hungry.”",
          tone: "righteous",
          reply: "“How long has she known?” It’s all he can say. You look in the drawer. There’s the fork; and with it, tied up in a bit of tape, eleven more cards, one for every raid since spring, and she’s been putting on them what she thinks he’d want to know. *Gravy’s under the cloth. Mind the cat. Eat the crust, it’s good for you.* He reads them standing, by the dark lantern. He’d like his theft back, you can see that. But he sits down on the flour bin, at last, and takes the fork. He eats the crust.",
          later: "I left the cook a note of my own, my lord. ‘Delicious. X.’ I signed it! I’ve been sitting here since breakfast waiting to be arrested.",
        },
        {
          label: "“Put it back. Let’s steal it properly.”",
          tone: "neutral",
          reply: "He looks at you as men look at a sail. Back goes the pie, and the cover. Out you go, both of you, by the window, and it’s raining. At the stroke of one the henhouse goes off. You take the third floorboard on your stomach. You hold the lantern, he has the slice, somebody’s boots go by with a poker, and the pair of you lie under the table with your cheeks on the tiles and eat it out of his hat. It’s mostly rain by now. “THAT,” says Xie Wuyou with his mouth full, “is how it should taste.” Upstairs a window opens. “Did you find the fork?” calls the cook.",
        },
        {
          label: "“It’s obviously a trap.”",
          tone: "demon",
          reply: "Slowly, the light comes back. “A trap,” says Xie Wuyou. “Naturally. She wishes me to THINK that I’m welcome.” He goes round the dish on his knees. He sniffs the crust. He holds the card to the lantern, looking for a second message, and finds a thumbprint in lard. “The fork,” he says. “Why the fork? What does she gain?” You put it to him that she’d know which drawer he had opened. He’s so moved that he has to sit down. It’s three before you’ve searched the place. He has two helpings; he says that he owes it to the inquiry.",
        },
      ],
    },
    {
      id: "xiewuyou_vs_fortunes",
      place: PUMP,
      hour: "day",
      find: "Granny Wei tells fortunes by the pump, at a copper a palm. Today the card on her stall says BACK SOON, and beneath a good deal of shawl there’s somebody taller. “She had a pressing matter of noodles,” murmurs Xie Wuyou, as you stoop to look. “I said that I would mind the cloth.” There are fourteen people behind you. In front of him is a young cooper with his hand held out and his ears bright red. “Only, does she like me?” says the cooper. And you see the trouble at once. Xie reads the village post. He knows. He’s got forty lines on the subject of those ears by heart.",
      answers: [
        {
          label: "“Tell the boy what you see.”",
          tone: "righteous",
          reply: "He bends over the hand for a long time. “I see a cousin,” says Granny Wei’s shawl, slowly, “who gets a great many letters. I see that this week’s was four sides, and it was all about a barrel.” The cooper stares at him. “I made her a barrel,” he says. “It had a bird on the lid.” “Did it?” says Xie Wuyou. “I couldn’t make out what sort.” The boy’s gone, over the pump, with his apron still on. He’s forgotten his copper. Xie turns it over upon the cloth. “That is the first secret I ever gave away,” he says, “and I didn’t get so much as a receipt.”",
          later: "The cooper’s barrel is spoken for, my lord. The whole street’s been asked. They want Granny Wei to give the toast. She has no idea why, and has bought a hat.",
        },
        {
          label: "Sit down after him. Hold out your palm.",
          tone: "neutral",
          reply: "“A tall stranger will be rude to you before supper,” he says, enjoying himself, and he tips your hand to the light. He has a scholar’s eye; it can’t help reading what’s put in front of it. You feel the fan stop along the longest line, and go back, and follow it again to where it ought to have ended. He says nothing for so long that the woman behind you coughs. Then he folds up your fingers, one at a time, and gives you back your own fist to keep. “It says that you’re to go to bed earlier,” says Xie Wuyou. “That will be one copper, my lord.” He pays it himself.",
        },
        {
          label: "“Tell him the price has doubled.”",
          tone: "demon",
          reply: "“For love?” says Xie. “Treble.” The cooper turns out his pockets. He’d give his boots; he starts to. You watch the most ruthless mind in five provinces do its best to let him. It gets as far as the first boot. “Put it ON,” hisses Xie Wuyou, through the shawl, “and go to the dye-works, you ridiculous young man, she comes off at noon, she thinks about nothing but your EARS!” The street’s gone very quiet. All fourteen of them have their coppers ready. “I’m told I have a gift,” he says to you bitterly. Granny Wei comes back at two. She’s had to have a second stall put up.",
        },
      ],
    },
    {
      id: "xiewuyou_vs_enemy",
      place: PINES,
      hour: "day",
      find: "Two chairs have been put out among the pines, a yard further apart than is friendly. In the one sits Xie Wuyou. In the other’s a tiny old gentleman in a great deal of brocade, with an ear trumpet. “My lord, may I present Minister Kuang,” says Xie. “He has tried to poison me three times. He comes each year to see whether it’s worked.” “You look dreadful,” shouts the Minister, with satisfaction. “So do you,” Xie shouts back. They both sit for a bit and enjoy it. Between them there’s a tray with one teapot, and four cups, each with its lid on. Neither has touched them. They look at you.",
      answers: [
        {
          label: "Take a cup. Any cup. Drink it.",
          tone: "righteous",
          reply: "It’s only tea. You see that it has honestly not occurred to them. “Well, I’m damned,” says Minister Kuang into the silence. He takes the lid off his own and looks inside it as you’d look down a well. “How long have we been bringing our own water?” “Nine years,” says Xie. They drink. It’s not very good tea. The old man holds out his cup for more, and says to you behind his hand, in what he believes to be a whisper, that there aren’t many of them left now who can remember how clever Xie used to be. Xie Wuyou becomes extremely interested in a pine cone.",
          later: "Kuang has written, my lord. ‘Next year, if spared, I shall bring a cake. It will be a perfectly good cake. You’ll never dare.’ I haven’t been so touched in years.",
        },
        {
          label: "“Who’s winning?”",
          tone: "neutral",
          reply: "“I am,” say both. It appears there’s a system. A province is worth ten. A son-in-law, four. Xie lost six points over a canal, and the Minister once had to resign on account of a duck, and here the pair of them become quite helpless and can’t explain to you why. “I had you dismissed for it!” wheezes Kuang. “I know! I DRAFTED it!” It’s dusk by the time a servant comes for the old man with a shawl. He looks very small going down the path. “Thirty-one to twenty-nine,” says Xie Wuyou, watching him. “I’ve never told him that he has been ahead since the duck.”",
        },
        {
          label: "“Shall I have him thrown down the hill?”",
          tone: "demon",
          reply: "They turn on you together. You’ve seldom been so thoroughly looked at. “Young man,” says Minister Kuang, “I’ve been trying to ruin this fellow since before you could shave. I’ll thank you to wait your turn.” “We’re BUSY, my lord,” says Xie, with a real edge on it. So you hold the sunshade. You’re told, twice, to hold it straighter. Upon leaving, the old man gives you a sweet out of his sleeve; and when he has gone the other one, very delicately, with two fingers, takes it out of your hand and throws it in the bushes. They hear a crow regret it. “Peppermint,” says Xie. “He’s slipping.”",
        },
      ],
    },
  ],
  topics: [
    {
      id: "xiewuyou_v_peg",
      ask: "What’s the smallest thing you ever schemed for?",
      line: "A peg, my lord. In the cloakroom of the Ministry of Rites. The third from the left: it was by the stove, and at five o’clock one’s coat was warm. It belonged to a Vice-Minister Tao. *The fan opens, modestly.* I had him made an ambassador.",
      replies: [
        { say: "You sent a man abroad for a peg?", back: "To the salt coast. It took me from the autumn to the thaw. There were nine letters, a rumour about his chest, and a very moving speech, which I wrote, on his gift for languages. He had none. He has since had to acquire several." },
        { say: "And was it warm?", back: "Heavenly. For a week. Then a junior came in, soaked through, with a cough, and he looked at that peg. *He clicks his tongue.* I took the fourth from the left. The fourth is in a draught, my lord. I never told anybody.", later: "I have had pegs put up by the stove in the clerks’ room, my lord. Eleven. All the same distance from it; I used a string. There has been no bloodshed." },
      ],
    },
    {
      id: "xiewuyou_v_tao",
      after: "xiewuyou_v_peg",
      ask: "What became of your ambassador?",
      line: "He ended the salt war, my lord. In a tent, in a language that he’d learned out of spite. Nine years of peace; there’s a statue. And every New Year he writes to me. ‘You saw something in me, Xie, when nobody else did.’ *He puts the fan up in front of his face altogether.* I saw a peg.",
      replies: [
        { say: "You’ll have to tell him.", back: "I’ve drafted it fourteen times. It always begins, ‘About the peg.’ He’s seventy-seven. He has grandchildren called after virtues. How does one... Very well. I’ll send the ninth draft. It’s the least well written, and I suspect that’s a good sign.", later: "Tao has answered, my lord! HE KNEW. He had wanted that posting for years. He only hung his coat on my peg in order to annoy me into it." },
        { say: "Perhaps you did see something.", back: "Do you think so? *He considers it with real suspicion, as he’d consider a gift.* He did fold his coat, you know. The others threw theirs. I remember thinking, there’s a man who’d fold a coat in a burning house. I thought it was contempt." },
      ],
    },
    {
      id: "xiewuyou_v_bridge",
      ask: "What are you proudest of? Not the Ledger.",
      line: "A footbridge. Eleven paces, at Reed Crossing. It took one forged signature, two bribes and the accidental burning of a survey. *He’s quite pink.* The money had been voted for something else, you see, my lord. It was to have been a statue. Of me.",
      replies: [
        { say: "You embezzled your own statue?", back: "It was going to hold a scroll and look farsighted! At a crossroads! I’d seen the drawings. *He shudders.* And every spring that ford took somebody. So I lost the paper. It’s the only crime of mine that has a handrail.", later: "They have painted my footbridge, my lord. I am told that it’s green. I’ve been trying to be indifferent about it since Tuesday." },
        { say: "Who uses it?", back: "Goats, in the main. I went to see it once, in a false moustache, and stood there in the middle with my hand on the rail. A woman with a basket told me that I was in the way. *He lays his palm over his heart.* I was, my lord. There was a queue." },
      ],
    },
    {
      id: "xiewuyou_v_whistle",
      ask: "Is there anything you simply can’t do?",
      line: "*He goes to the door, looks both ways along the passage, and closes it.* I can’t whistle. All my agents’ signals are whistled, my lord. I devised them. There are thirty, and I’ve never been able to give one. I used to keep a man for it. He’s retired. To an island.",
      replies: [
        { say: "Show me.", back: "Must I? *He purses his lips. There’s a sound like a draught beneath a very sad door. Somewhere below a dog gets up, and lies down again.* That was ‘Fly, all is discovered.’ You will have noticed that nobody flew." },
        { say: "I could teach you.", back: "With the shutters closed? *You show him where the tongue goes. He attends as he’d attend to an oath.* ...It’s undignified. It’s like trying to post a letter to one’s own chin. Again, my lord. If you please.", later: "I whistled, my lord! On Thursday, at dusk! A single note! Four agents reported for duty, and a man in the next valley has surrendered." },
      ],
    },
    {
      id: "xiewuyou_v_gossip",
      ask: "Tell me something that everybody has wrong.",
      line: "Gossip, my lord. It is thought to be a vice. I lived on it for years, and I’ll tell you what it’s made of. ‘Have you heard about old Fan? He hasn’t been out.’ That’s nine parts in ten. And within the hour somebody has gone round there with soup. Nobody ever remarks upon the soup.",
      replies: [
        { say: "And the tenth part?", back: "That was my career. *He says it lightly enough, and straightens a paper that was straight.* I’ve left orders with the clerks. If they hear that someone hasn’t been out, it doesn’t come to my desk. It goes to the kitchens. We’ve lost a good deal of intelligence that way." },
        { say: "What do they say about me?", back: "That you do not sleep, my lord. They have it from the lamp. *He is watching you with his head tilted.* It is all over the market. I have heard four separate remedies. There’s a school of thought that favours onions.", later: "A hamper was left at your gate, my lord. No name. Honey, lavender, a pillow full of hops, and one onion. I’ve declined to investigate." },
      ],
    },
    {
      id: "xiewuyou_v_wrong",
      ask: "Would you tell me if I were wrong?",
      line: "I should arrange for you to find it out, my lord. An overheard conversation; a timely proverb; a child with a kite. You’d suppose that you had thought of it yourself. *A pause.* I observe that you haven’t laughed. No. It wasn’t a very good answer, was it?",
      replies: [
        { say: "Then tell me one now. Plainly.", back: "The north granary. *It comes out all at once.* You put it where it looks well from the road. It floods. I’ve been having the barley moved by night, every spring, so as not to mention it. There! Good heavens. Is that all that happens?", later: "The north granary’s to be moved uphill, my lord, and in broad daylight. I’ve put it in the diary: ‘Tell him things.’ Tuesdays, I thought." },
        { say: "What stops you?", back: "Experience. *He doesn’t reach for the fan.* I once told a throne something, plainly, to its face. I had evidence. I’d ironed my robe. You have a far kinder face, my lord. But I’ve noticed that it does sit in much the same sort of chair." },
      ],
    },
    {
      id: "xiewuyou_v_chair",
      after: "xiewuyou_v_wrong",
      by: 1,
      ask: "Then I’ll stand up. Tell me now.",
      line: "*You do. He looks at the empty chair, and at you, and it takes him two attempts to begin.* You go last through every door, my lord. You tell them that it’s courtesy. You are counting us. You have the face of a man who once came through a door and turned round. I don’t ask. I’d only like you to know that somebody counts you.",
      replies: [
        { say: "How long have you been doing that?", back: "Since the first week. I put it in the Ledger as ‘security’. *He sits down, rather abruptly, in the good chair; and then notices whose it is, and stays there.* It’s a restful sort of sum. It comes to one.", later: "You went in ahead of me at supper last night, my lord. I had to stop in the doorway and pretend that I’d a stone in my shoe." },
        { say: "Walk through beside me, then.", back: "Abreast? They aren’t built for it. We should stick. *His mouth has started to go up at one corner.* I’ve done it once, you know, with an armed lady, going backwards. I dare say that it could be managed with a friend, going forwards. I shall have the doors widened." },
      ],
    },
    {
      id: "xiewuyou_v_nineteen",
      ask: "What were you like at nineteen?",
      line: "Unbearable, my lord. I corrected a hymn. During. I owned one robe, and I told people it was a principle. I used to attend public lectures so as to put up my hand at the end and say, ‘This is less a question than an observation.’",
      replies: [
        { say: "How did you live that long?", back: "I bowed beautifully. One can’t strike a man who is at that angle. *He demonstrates, seated; it is indeed a masterpiece.* They’d wait for me to come up. And I’d begin another sentence on the way.", later: "I met a lad of nineteen at the gate, my lord. He told me that my title was misspelled. It is not! I’ve never wished so much to strike anyone. I’ve engaged him." },
        { say: "Did nobody ever stop you?", back: "One person. *The fan has come to rest.* At a lecture upon drains. She was in the next seat. I had drawn breath, I’d got my elbow off the desk, and she took hold of my cuff, and wrote on it. In ink, my lord. It was my only robe." },
      ],
    },
    {
      id: "xiewuyou_v_cuff",
      after: "xiewuyou_v_nineteen",
      by: 1,
      ask: "What did she write on your cuff?",
      line: "‘Don’t.’ *He lets you laugh; he’s been hoping for it.* So I leaned over and wrote on hers, ‘But he has the gradient wrong.’ And she wrote, ‘I know. It’s my father’s drain. He’ll cry.’ We filled the pair of them, my lord, up to the elbow. I have no idea what the lecture said.",
      replies: [
        { say: "And that was Lan.", back: "That was Lan. She was four years older, and she’d brought a sandwich. *He turns back his sleeve, quite unnecessarily, and looks at the plain black hem.* The laundress got it out. I dismissed her. I apologised the next day, and gave her a rise. She thought that I was simple.", later: "I wrote ‘Don’t’ on my cuff this morning, my lord, before the Elders’ meeting. In chalk. I was a model of restraint. The Third Elder asked if I was ill." },
        { say: "Were you right about the gradient?", back: "No! *It’s wonderful how much it still pleases him.* I had confused the inlet and the outlet. She let me find that out for myself, on our second anniversary, on a hill, in the rain, with the thing running over my shoes. She’d packed a lunch." },
      ],
    },
    {
      id: "xiewuyou_v_cabinet",
      ask: "If you had to make a cabinet of us?",
      line: "I’ve done it, my lord; one does, in the bath. Lady Hua for the Treasury. She would ask for a sum once. Lu Chen to foreign affairs: he’d tell them all the truth, and they’d run mad looking for what he meant. And Miss Su Tang ought to be emperor. We must on no account let her find out.",
      replies: [
        { say: "Where would you put Han Feng?", back: "By the door, with his back to it, asleep. *There’s no malice in it.* It would be the only cabinet in history where nobody ever stormed out. They’d have to climb over his legs, my lord, and he would open one eye, and they’d think better of it.", later: "Miss Su Tang has asked me, my lord, what an emperor is paid. I said, ‘Why?’ She said, ‘No reason.’ We are lost." },
        { say: "And what’s left for me?", back: "You have the hardest office of all. You must come in at the end, when we are all shouting, and say, ‘Has anybody eaten?’ *He bows over his cup.* I have served under four governments, and it was never once put to the vote." },
      ],
    },
  ],
  favours: [
    {
      id: "xiewuyou_vf_coat",
      title: "A coat, without conditions",
      glyph: "裘",
      ask: "Why do you always sit so far from the stove?",
      asked: "“For the view, my lord.” He’s by the window. It’s dark, and the shutters are closed.\n\nYou go on looking at him. There’s a fire at the other end of the paper room, and eleven clerks’ stools in a ring round it, and between that and his desk there’s all the floor there is. He has got both hands up his sleeves. The ink has a skin of ice on it. “The clerks feel the cold,” says Xie Wuyou. “I do not. I’ve let it be known that I don’t. There’s a school of thought which holds that I have no blood.” He goes to turn a page, and can’t separate it from the next. “I dislike a stove, that’s all. It’s perfectly irrational. One can’t see round the back of it.” He smiles at you with great charm; and his teeth knock together in the middle of it.",
      answers: [
        { label: "“A warm one. Nothing clever about it.”", tone: "righteous", reply: "“Nothing?” says Xie Wuyou. “No false hem?” You tell him that it’s a coat. It’s to keep him warm, so that he needn’t go near the thing. You aren’t going to ask him any more about it. He gets up, and squares off a stack of paper, and it takes him rather a long time, with his back to you. “I had better warn you, my lord,” he says. “I shall look for the catch.”" },
        { label: "“With pockets. For the whole archive.”", tone: "neutral", reply: "“How many?” It’s out before he can stop it. He has got a sheet of paper; he’s ruled a coat on it. One for the seals. One for the sealing wax. One for reports I believe, he says, and one, further down, for reports I don’t. A long thin one for the fan. You suggest one on the inside left for something to eat. He looks up. “In a coat of state, my lord?” he says; and he draws it in, and labels it ‘Sundries’." },
        { label: "“Huge. Let them feel you coming.”", tone: "demon", reply: "“How huge?” You open your arms. He walks once round the desk to look at it from the back, this coat that isn’t there yet, and you see him start to walk differently. “It would arrive before I did,” says Xie Wuyou. “One would come round the door, and it would go on coming.” He tries a turn. He sweeps up something from the floor behind him that he hasn’t got. The clerks have stopped writing. “Fur,” he says to the ceiling, “to the ears.”" },
      ],
      needs: [
        { kind: "resource", key: "frost_wolf_pelt", qty: 8, use: "The collar. It ought to bristle a little" },
        { kind: "resource", key: "yak_wool", qty: 10, use: "To line it, where nobody will see" },
        { kind: "resource", key: "camphor_wood", qty: 3, use: "Against moths, who have no loyalty" },
      ],
      bring: "Put it round his shoulders",
      made: [
        "It snows on the day that it’s done, and you make him come out in it.\n\nIt’s the blue-black of a winter night, with a grey fur collar as deep as a hedge. He stands on the hill path among the white pines with his hands folded and the flakes coming down on his hair. He’s been through the seams, he confesses. He had a lamp behind the lining. He’s weighed it. “I have found nothing, my lord,” says Xie Wuyou. “It is merely a coat.” He seems at a loss. A lump of snow slides off a branch and goes to pieces on his shoulder, and he doesn’t feel it. You see him notice that he doesn’t. “I’ve been standing here for a quarter of an hour,” he says. “I’m not COLD.”",
        "It snows on the day that it’s done, and you make him come out in it.\n\nIt’s the blue-black of a winter night, with a grey fur collar as deep as a hedge, and it hangs as straight as if it had nothing in it at all. He stands on the hill path among the white pines. “Ask me for something, my lord,” he says. You ask for the grain returns. He has them. A candle; string; the treaty with the hill clans. A small folding stool. He’s glowing. “And in here,” says Xie Wuyou, and feels inside on the left. He draws out a warm bun, in a cloth, that he didn’t put there. He looks at it. He looks at you. “Sundries,” he says.",
        "It snows on the day that it’s done, and you go up to the pines to be impressed.\n\nHe comes round the bend in the path, slowly, out of the white. There’s fur to his ears. It’s blue-black and it’s enormous, and it pours off his shoulders, and behind him it goes on coming, just as he’d said. There’s snow on his hair, and that thin smile. It’s the most sinister thing you’ve seen in a year. Two woodcutters, who’d been going the other way, take off their hats to it and get into the ditch. “Well?” says Xie Wuyou, stopping in front of you. He waits till they’re out of sight. Then he puts his whole face down inside the collar, and shuts his eyes. “Oh, it’s so WARM,” says the collar.",
      ],
      thanks: [
        { label: "Turn up his collar. “There.”", tone: "righteous", reply: "He stands and lets you do it. It’s so quiet up there that you can hear the snow arriving. “Someone used to do that,” he says. “I was always late. I’d be out of the gate with one arm in.” You do the clasp. He looks down at your hands, then over your shoulder, at the sect, and all its chimneys, going straight up into the grey. “I shall sit where I sat before, my lord,” says Xie Wuyou. “But I dare say I might have my desk moved. A yard. One could see a little more of the clerks.”" },
        { label: "“Now, what does it need?”", tone: "neutral", reply: "“Need?” He considers. He sticks out his elbows and turns round, and all the snow flies off him in a ring. “A scandal,” says Xie Wuyou. “One cannot just own a coat like this. There must be a story. I won it from a prince. It belonged to a bear.” You tell him it was made in the laundry by Big Yun. “Then that’s what we’ll say,” he says, “and nobody will believe a word. ‘Big Yun’! They’ll be afraid to ask who that is.”" },
        { label: "Open one side of it. “Move over.”", tone: "demon", reply: "“My lord, there are woodcutters.” But it’s snowing hard, and it was cut for a giant. So the terror of five provinces and the villain of Cloudpeak go down the hill together inside the one coat, out of step, with four boots showing. You meet the Third Elder. He looks at you for some while. “Good afternoon,” says Xie Wuyou coldly. “It is a matter of state.” Nobody speaks until you are round the corner. Then something inside the collar begins to squeak." },
      ],
      look: "winter",
    },
    {
      id: "xiewuyou_vf_stick",
      title: "A stick with nothing in it",
      glyph: "杖",
      ask: "Why are the clerks all hiding from you?",
      asked: "“I tried to give one of them a present, my lord.” He’s sitting among eleven empty stools. There’s an inkwell still rocking.\n\nOld Clerk Dai retires at the full moon. He has sharpened the brushes of the Shadow Hall since before it had a roof, and he’s going to live with his daughter by the river, where there’s a hill. “He has a knee,” says Xie Wuyou. “I thought, a walking stick. I mentioned it. He went the colour of that wall. He asked me what he’d done.” He lifts the fan and puts it down again unopened. “Every gift I ever gave a man had something in it. A blade; a summons; the wrong map. They’ve all heard the stories. I told them most of the stories. I only want him to get up the HILL, my lord. How does one make a stick that’s just a stick?”",
      answers: [
        { label: "“Tell him so, in front of everybody.”", tone: "righteous", reply: "“Aloud?” He has addressed three emperors; you watch his throat go up and down. “With no quotation?” You say that he might just mention what the man has done. He takes up a brush. ‘Clerk Dai,’ he writes, and stops, and it’s a full minute by the water-clock before he writes the rest, and it isn’t long. He won’t let you see it. “It’s only the truth,” he says. “I’m not at all sure that it’s strong enough to hold him up.”" },
        { label: "“Then put something nice in it.”", tone: "neutral", reply: "He looks at you sharply. “He’ll search it. He’ll have it to pieces the same night, my lord, he was trained by me.” “Yes,” you say. “So let him find it.” It’s a pleasure, always, to watch an idea go into Xie Wuyou. It goes in like a coin into a very deep well, and you wait, and there’s the splash. “Plum brandy,” he says. “A flask, in the handle. No. The SECOND place he looks. In the first place I’ll put a note which says ‘Colder.’”" },
        { label: "“Tell him it’s full of deadly secrets.”", tone: "demon", reply: "“And that he must never open it?” breathes Xie Wuyou. “That it’s to be guarded with his life?” He has risen. “He would be somebody, my lord! He’d sit in the inn with it across his knees. They’d say, ‘What’s in the stick, Dai?’ And he’d say, ‘I’m not at liberty.’ For YEARS!” He stops at the window. “There’d be nothing in it at all,” he says, delighted. “It’s the honest stick, and I shall simply have lied about it. I knew that there must be some way I could do this.”" },
      ],
      needs: [
        { kind: "resource", key: "ravine_oak", qty: 6, use: "Straight, and with nothing to hide" },
        { kind: "resource", key: "boar_tusk", qty: 2, use: "The handle, for a cold hand" },
        { kind: "resource", key: "pine_resin", qty: 4, use: "So that it won’t slip on the hill" },
      ],
      bring: "Lay the oak on his desk",
      made: [
        "He gives it at noon, in the paper room, with the door open so that anyone may run.\n\n“Clerk Dai,” says Xie Wuyou. He’s holding the stick in both hands. He hasn’t brought the fan. “You came in every morning before me and lit the lamp on the left. You never spoke of it. There were two years, at the start, when it was the only thing I was sure of in a day.” It’s stopped there; it seems that it’s the end. “This is for the hill,” he says. Nobody moves. Old Dai takes it from him, and looks at him, and leans on it; first a little, then with his whole weight. It holds. “It’s a good stick, sir,” he says, not very clearly.",
        "He gives it at noon, and Old Dai receives it as you’d take a live eel. Then everybody waits.\n\nIt’s nine that night when there comes a tap at the door of the paper room. Dai’s there in his nightcap. He has the stick in three pieces, and a scrap of paper that says *Colder*. His eyes are like lamps. “Is it in the ferrule?” he says. “Warm,” says Xie Wuyou, and moves up on the bench. It takes the old man until ten. When the ivory comes away in his hand, and he sees the cork, he doesn’t say anything at all; he sits there and laughs without a sound, with his shoulders going, and holds the thing out to be smelled. There were three small cups on the desk already.",
        "He gives it at midnight, behind a locked door, with one candle, and you’re the witness.\n\n“You will never open it,” says Xie Wuyou, softly. “You’ll never speak of it. If a man with one glove should ask you the time, you’ll say it’s raining.” Old Dai has stood up out of his stoop. You had no idea that he was so tall. He takes hold of that stick as if it might go off. “How long must I keep it, sir?” he says. “As long as you’ve a hill to climb.” There’s a silence. The old man looks down, and he feels along the plain, straight, innocent grain of it with his thumb; and he looks up, and he winks. “I’ll guard it with my life, sir,” says Clerk Dai.",
      ],
      thanks: [
        { label: "“You’ll miss him.”", tone: "neutral", reply: "“I shall have to learn to sharpen a brush.” He has one in his hand. He turns the point to the light; it’s perfect; it must be the last. “I told him he might write, if he saw anything suspicious down there,” says Xie Wuyou. “He asked what sort of thing. I said, oh, anything. Herons.” The first letter comes in four days. It’s a report in the old form, properly headed, upon the movements of a heron. He has it filed under Urgent." },
        { label: "“That was well done.”", tone: "righteous", reply: "He bows, and has nothing to say. It lasts for quite a while. One at a time the clerks have been coming back to their stools, sideways, and there’s a good deal of dipping of pens. The youngest puts up his hand. “Sir?” he says. “It’s my birthday, on the ninth.” Ten people stop breathing. Xie Wuyou turns round, very slowly. “Is it?” he says. You can see that it’s the finest thing anybody has said to him all year. “What would you LIKE?”" },
        { label: "Rap on your chair leg. “Hollow?”", tone: "demon", reply: "“That was a gift from the Elders, my lord. I shouldn’t think...” He’s down on one knee. He raps it, too. He puts his ear there. The two of you look at each other. It’s well past supper time before you have finished with the furniture. The chair’s innocent. The desk has a false drawer that he’d forgotten, with a biscuit in it from another reign; and in the back of the clock there’s a slip, in Old Dai’s hand, that has been waiting for him for years. ‘Good evening, sir,’ it says. ‘Colder.’" },
      ],
    },
  ],
  enough: [
    "I am empty, my lord. You have had it all, down to one or two things that I told the Emperor were lost in a flood. Shall we go and be beaten at something?",
    "That’s the bottom of the drawer. There is a button here, and half a ticket for a play. Give the world a day or so to disgrace itself.",
    "I could invent something, but you’d know, and I should be so proud of you. Let us simply sit. Or go out and be kind to a fish.",
  ],
  bye: ["Take the left-hand stair, my lord. The right one has been telling people where you go.", "I shall swear that you were never here. It will deceive nobody.", "Until the next time. I’ve begun looking forward to it already. One likes to be early.", "Do shut the door gently, my lord. It believes that it’s soundproof."],
};
