import type { VisitWords } from "./types";

// Shu Yao when you go to her: extremely sorry to be found, and rather hoping that you will stay until the oil runs out.
const HALL = { art: "halls/scripture_tower_3", name: "The lantern hall" };
const PANTRY = { art: "halls/spirit_kitchen_3", name: "The pantry passage" };
const PAVILION = { art: "halls/jade_pavilion_3", name: "The north-light room" };

export const VISIT_SHUYAO: VisitWords = {
  id: "shuyao",
  home: HALL,
  hello: {
    morning: [
      "Good morning, Sovereign. This one stayed up for it. It came from the usual side.",
      "You are early. Half of them are still burning low. Pray step over the draught, it’s asleep.",
      "Oh! *She takes her arm out of a pillar.* Good morning. This one was dusting.",
    ],
    day: [
      "Is it day still? It does go on. Do come in out of it.",
      "This one knew the step. She has had time to become visible.",
      "If it please you, the chair on the left. The other has a colonel in it.",
      "You find this one at her paste. She’d offer you some, but it’s only paste.",
    ],
    night: [
      "They said that you were on the stairs. The top row can see that far.",
      "Good evening. This one was about to be lonely. You have saved her the trouble.",
      "It is late for the living. *She has already moved the lamp to your side.*",
    ],
  },
  back: [
    "You have left something behind? ...No. This one has looked, too. How very nice.",
    "Again, so soon. The third row would like it known that they never doubted it.",
  ],
  scenes: [
    {
      id: "shuyao_vs_ticket",
      place: { art: "halls/scripture_tower_3", name: "Outside the lantern hall" },
      hour: "day",
      find: "There’s a rope across the passage, and a boy at a table with a tin on it. SEE THE GHOST, says the board. TWO COPPERS. BABIES FREE. Nine people are waiting along the wall, two of them holding hands. The tenth, at the back, in dark gossamer, with her sleeves folded and a ticket between finger and thumb, is Shu Yao. “This one has been here since first bell,” she tells you, very low. “He says that she’s extremely punctual.” The boy has seen who you are. He’s trying to put the tin inside his shirt.",
      answers: [
        {
          label: "Buy a ticket, and wait with her.",
          tone: "righteous",
          reply: "It says number eleven. The man in front turns round, and tells you both that his cousin saw her on Tuesday, and that she was nine feet tall and had no face. “How uncomfortable,” says Shu Yao. “What did she do about soup?” He hasn’t thought about that. They go into it together. By the time the rope’s taken down he has given her half of his bun, and she is holding it with great care, so that it won’t fall through. The ghost never comes. Everyone agrees that it was well worth the money.",
          later: "This one still has her ticket. Number ten. She has been thinking that she might go again, now that she knows what to look for.",
        },
        {
          label: "“Go on. Give them two coppers’ worth.”",
          tone: "demon",
          reply: "She looks at you. She gives you her ticket to hold. Then all along the passage the lamps go down, one, and one, and one, and out of the wall behind the table comes a long white hand. It feels about. It finds the tin. The tin goes slowly back into the stone. Somebody’s hat is still spinning on the flags when the passage is empty. “This one didn’t like to say BOO,” says Shu Yao, coming out after it, pink to the ears, with eighteen coppers in her lap. “It seemed forward.”",
        },
        {
          label: "Ask the boy what the money’s for.",
          tone: "neutral",
          reply: "His name’s Kang, and it’s for a drum. He is the drummer of the junior yard, and he hasn’t got one. He uses a cook-pot. Shu Yao hears this with her head on one side. “And what’s your ghost like?” she asks. “She’s nice,” says Kang, wretchedly. “She’s got a bell, and she says sorry to you. But nobody’d pay for THAT.” She puts two more coppers in the tin, and a third. A week later there’s a drum. It’s terrible. You can hear it right through the hall, and the lamps have learned to keep time.",
        },
      ],
    },
    {
      id: "shuyao_vs_stuck",
      place: PANTRY,
      find: "You come round the corner by the pantry, and there’s a foot in the wall. It’s at about the height of your chest. It has a silk stocking on it. Someone has hung an apron there. “Good day,” says the wall, somewhat muffled. “Is anybody there? If it please you, this one is quite comfortable. She was going to the pantry, and halfway in she became solid. It’s never happened before in a WALL.” The foot turns, as if to see who it is. “It’s flour, on this side,” says Shu Yao’s voice. “There’s a cat. It is looking at her.”",
      answers: [
        {
          label: "“What were you thinking of?”",
          tone: "neutral",
          reply: "A silence. “It has nothing to do with it,” says the wall. You wait. You take the apron down. “This one was thinking about yesterday,” she says. “You laughed at something that she said. It wasn’t even one of her good ones. And she was going along, and thinking of that, and then she was very much THERE.” You suggest that she think about tax. The foot goes thin at the toes, and then there isn’t one. She comes back through the door, with flour on her nose, and thanks you, and does not meet your eye.",
          later: "This one has a list, now, of things that must not be thought of near masonry. You have the whole of the first page.",
        },
        {
          label: "Tickle the foot.",
          tone: "demon",
          reply: "The scream is the first she’s given in four hundred years, and it’s magnificent. The cat comes out through the window. So does a cook. The foot goes like the tail of a fish, and vanishes, and there’s a soft, heavy sound on the far side, as of a lady sitting down in flour. You go round and look. She’s white from her hair to her hem, and she looks more like a ghost than you have ever seen her. “That was not in the etiquette,” says Shu Yao. A little puff of flour comes out as she speaks. “...What else does it do?”",
        },
        {
          label: "Take hold of the foot, and wait.",
          tone: "righteous",
          reply: "It’s cool, and it jumps, and then it rests in your hand. “Ah,” says the wall. You stand there. Two porters come by with a ham, and wish you a good afternoon, and look at nothing. “They’re making plum cakes in here,” she says presently. “There’s a girl who has put in the sugar twice. She’s seen this one, and nodded, and gone on.” You can feel the foot getting lighter; it’s like holding a bird that’s made up its mind. “A moment more,” says Shu Yao. “If it please you. This one could go now. She is only finding out what it’s like.”",
        },
      ],
    },
    {
      id: "shuyao_vs_portrait",
      place: PAVILION,
      hour: "day",
      find: "Master Ou has come up from Inkstone to paint the ladies of the court, and he’s on his fourth sheet. He throws down the brush. There’s Shu Yao, in the good chair, by the good window, as straight as a candle; she hasn’t moved since breakfast. And there on the easel is the chair. He has done it beautifully. You can see the nap of the velvet. “I look, and she’s there,” says Master Ou, with charcoal in his beard. “I look at the paper, and I have done the CHAIR.” The other three chairs are drying along the wall. “This one is so sorry,” says Shu Yao, without moving her lips.",
      answers: [
        {
          label: "Sit down in the chair with her.",
          tone: "demon",
          reply: "There isn’t room. That’s the merit of it. “Is this usual?” she asks, from more or less inside your collar. “No,” says Master Ou, and he has begun to draw like a man possessed. He draws what he can: he does your arm, and how it’s going round something. He does the crease in your robe, where a head is. He does your face, looking down. When it’s done there’s one person in that chair, and no one alive could look at it and think so. She’s hung it where she can see it from the bed.",
          later: "Lady Mei Ying has looked at the portrait. She was quiet for a time. Then she said that this one had come out better than you had.",
        },
        {
          label: "“I’ll tell you what I see. You paint.”",
          tone: "righteous",
          reply: "So he turns his back on her, and you tell him. You say that the left eyebrow’s higher. It gives her the air of having heard you the first time. You say her hair won’t lie down over that ear. You go on until the light’s nearly gone, and she sits there with her hands in her lap; and it is just as well that she needn’t breathe. Master Ou puts in the last stroke. It’s Shu Yao, and she’s on the point of saying something. She gets up and looks at it for a long time. “Does she do that with her mouth?” she asks. “...Well. Nobody told this one.”",
        },
        {
          label: "“Leave the chair. Paint what it knows.”",
          tone: "neutral",
          reply: "“What it KNOWS,” mutters Master Ou. But he goes up close, and he squints, and you can see him notice. There’s a dent in the velvet. There’s frost on one arm of the chair, as fine as breath, and it’s in the shape of four fingers. The dust in the sunbeam goes round somebody. He paints all of that. He forgets that there’s a fee. “It’s how my mother would have known me,” says Shu Yao, when it’s finished. “She used to come into a room and say, ‘Who’s been in here being sorry?’”",
        },
      ],
    },
    {
      id: "shuyao_vs_tong",
      place: HALL,
      hour: "night",
      find: "One lantern in the fifth row is burning a furious yellow, and Shu Yao’s standing in front of it, bowing. “Yes,” she’s saying. “Yes, one quite sees that. On Thursday.” She sees you, and shuts her eyes for a moment in pure thankfulness. “Mr Tong came to us this afternoon,” she says. “He’s in salt. He has a meeting on Thursday, and he isn’t at all satisfied with the rooms. This one has mentioned to him that he’s dead. She has mentioned it twice.” The lantern spits. “He says that he’ll take that up with whoever’s in charge,” says Shu Yao, and steps to one side.",
      answers: [
        {
          label: "Hear his complaint, all of it.",
          tone: "righteous",
          reply: "It takes most of an hour, and Shu Yao gives it to you a line at a time, in a flat little voice like a clerk’s. The bed. The company. A fellow up there is whistling. You write it down. You ask what the meeting was about. It takes him some time to say. “It’s his son,” says Shu Yao. “They haven’t spoken for six years. He was going to say that he’d been a fool about the girl.” The light’s gone down to a small, clear flame. You turn the page over, and ask him for the address. He has you read it back to him three times.",
          later: "Mr Tong’s son came on Thursday. They held the meeting. It ran late, and there was shouting. This one has not had to bow to him since.",
        },
        {
          label: "“You’re dead, Mr Tong. Sit down.”",
          tone: "demon",
          reply: "The flame stops dead. Up and down the hall not a wick moves. “He asks who you think you’re speaking to,” Shu Yao says faintly. You say that you’re speaking to a man who’s had a long day, and that Thursday’s been seen to by somebody else, and it always would have been. There’s a silence. Then the yellow sinks a little, and sinks, and comes down to an ordinary, tired gold. “He says thank you,” says Shu Yao. “He says that nobody has told him to sit down since he was thirty-one.” She turns him gently to face away from the draught.",
        },
        {
          label: "Offer him a position.",
          tone: "neutral",
          reply: "“In what capacity?” says Shu Yao, for him, at once. You look about you. You say that there are six hundred lamps in here, and that not one of them has ever had its oil properly accounted for. The light goes from yellow to white. By midnight he’s had the seventh row moved up. He’s found eleven jars that nobody had counted, and a leak. “He asks who has been running this place,” says Shu Yao. She’s holding the ledger for him, with a finger in it. “This one said, an amateur.” You haven’t seen her look so happy in a month.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "shuyao_v_walls",
      ask: "What’s it like, inside a wall?",
      line: "You think that a wall is flat, all of you. There’s a middle. *She settles her sleeves; she’s been waiting for somebody to ask.* It is mostly straw, and one mouse, who no longer troubles to get up. And in the old north wall, down at the bottom, there’s a hand of cards. Four hands. They’ve been dealt, and nobody has played.",
      replies: [
        { say: "Who’d wall up a card game?", back: "Masons, one supposes. The dinner bell went, and somebody else came along with the mortar. *A small, dry pause.* This one walked all the way round and looked at everyone’s cards. It is very bad manners. She has told nobody who was going to win.", later: "She went to see the cards again. Nobody has moved. This one doesn’t know what she had expected of them." },
        { say: "What does the mouse make of you?", back: "He used to faint. Now he moves over. *She holds her hands a hazelnut’s width apart.* He’s laid in some wool on this one’s side, Sovereign. She only ever passes through at about the height of the knee, so she’s had to go back and be grateful to it lying down." },
      ],
    },
    {
      id: "shuyao_v_cards",
      after: "shuyao_v_walls",
      by: 0,
      ask: "The man by the window cheats, you know.",
      line: "The man by... *She has stopped with the paste brush in the air.* This one never said that there had been a window. It’s been bricked up on that side since long before the roof was put on. And he has the same tile-seller’s mark on two cards, Sovereign. She thought that he’d been dealt it.",
      replies: [
        { say: "He kept them in his boot.", back: "*She doesn’t ask you. She looks at you for as long as it takes for one lamp to gutter and catch.* Then it’s the little one with the bad corner who ought to have won. How glad this one is. She’ll go and turn his cards face up. It’s time that somebody saw them.", later: "It’s done. This one turned them over, all four. She thinks that there was a sort of sigh. It may have been the plaster." },
        { say: "Call it a guess.", back: "It’s a very good guess. *She goes on pasting, extremely gently, as one works beside someone asleep.* This one has a great many guesses about you. She keeps them with the oil, where it’s dark, and she doesn’t bring them out in front of company." },
      ],
    },
    {
      id: "shuyao_v_seating",
      ask: "What are you proudest of, down here?",
      line: "The seating. *It comes without any hesitation at all.* There are six hundred and twelve persons in this hall, and not one of them is hung beside anybody who killed him. It took eleven years. This one did it with buttons, on the floor. You’ll think that it’s nothing. There were three clans from the Salt War.",
      replies: [
        { say: "Is anyone impossible to place?", back: "One gentleman is on the stairs. *Very softly.* He’s perfectly charming. But wherever this one put him, there would be a cough from somewhere, and a lady would ask to be moved. He was a doctor. He says that he can’t think why.", later: "There’s been a development on the stairs. A widow has asked to be hung NEXT to the doctor. This one is reading up on her as fast as she can." },
        { say: "You should do my banquets.", back: "This one has. *She looks at the floor.* At the New Year, the cards by the plates had been put out so dangerously, and nobody was about. She only moved nine. You had such a pleasant evening. The Marquis of Wen never learned how near he came to the soup." },
      ],
    },
    {
      id: "shuyao_v_directions",
      ask: "Is there anything you’re really bad at?",
      line: "Directions. *She folds her hands, like somebody making a clean breast of it.* A gentleman asked this one the way to the refectory. ‘Straight on,’ she said. It IS straight on. One goes through the library, and a chimney, and Elder Fan. He was three hours. He had wasps.",
      replies: [
        { say: "Did he ever get his supper?", back: "He did, and he was so polite about it that he asked her the way back. *She shuts her eyes.* This one tried so hard, Sovereign. She thought about doors. She said, ‘Left at the well.’ There’s no left at the well. There’s the well.", later: "This one gave a person directions this morning, and he ARRIVED. She followed him, inside the wall, to be sure. She may have clapped." },
        { say: "Draw me a map, some time.", back: "She has done one. It’s in the drawer. *It’s a single sheet, exquisitely lettered, with a dot for the hall and a dot for your study, and one straight line.* The living say that there’s a courtyard in between. This one has never found that there was anything in between." },
      ],
    },
    {
      id: "shuyao_v_cui",
      ask: "Did you have a friend, when you were alive?",
      line: "This one had an enemy. *There’s a good deal of relish in it.* Miss Cui, the candle-maker’s daughter, over the way. Our lanterns took their trade. We were at war from the age of seven. She let a goat into our paper. This one put a frog down her chimney, and it came out as a customer was coming in.",
      replies: [
        { say: "And who won?", back: "Neither. This one got married. *She turns the paste pot round, once.* On that day a box came from over the road, with no note in it. One pair of candles, red, as thick as my arm. They were the best she’d ever made. They were still alight in the morning, Sovereign, when nothing else was.", later: "You asked about Miss Cui. This one has been back to the hall register, and she’s found something. She’d rather that you asked than that she said." },
        { say: "That’s a goat and a frog. Go on.", back: "She told the whole street that this one had been seen talking to a moon-moth. It was true. She changed our sign from ‘Lanterns’ to ‘Lateness’, and it took a month to notice, since both applied. *Her shoulders have started to shake.* Oh, she was VILE. This one used to jump out of bed in the mornings." },
      ],
    },
    {
      id: "shuyao_v_cuinow",
      after: "shuyao_v_cui",
      ask: "What became of Miss Cui?",
      line: "She buried three husbands and she lived to be eighty-one. She had the entire street, at the end: candles, lanterns, everything. *Shu Yao doesn’t point. She only leans a little to the left.* Fourth row, second from the pillar. She smokes, Sovereign. This one has changed her wick five times. She does it on PURPOSE.",
      replies: [
        { say: "Does she know that it’s you?", back: "She came in on a Tuesday, and burned quite straight, like anybody. And then this one leaned over to trim her, and the flame went up a foot and took off one eyebrow. *She touches the place, as another woman might a ring.* So this one believes that she does.", later: "Miss Cui put out both her neighbours on Friday, and then looked innocent. This one has moved her. She has put her beside the bed." },
        { say: "I’ll have a word with her.", back: "You will not. *It’s the quickest that you’ve ever heard her speak.* This one has a frog. That is, she knows where one might be had. She has only been waiting until Miss Cui should be properly settled in." },
      ],
    },
    {
      id: "shuyao_v_weddings",
      ask: "Where do you go on your rest days?",
      line: "Must you know? *A lamp behind her goes pink, and she moves in front of it.* To weddings. Other people’s. This one doesn’t know them. She hears of one, and she stands at the back, by the coats. She likes it when the doors open and one looks along to the end, and there he is. He is ALWAYS there. She can’t tell you how good it is.",
      replies: [
        { say: "Has nobody ever asked who you are?", back: "The bride’s side believe that this one is from the groom’s. The groom’s side think that she’s from the bride’s. There was an aunt, once, who looked at her feet. *She lowers her voice.* She gave this one a sugared almond, and said, ‘You stay as long as you like, my love.’" },
        { say: "I’d like to come to the next one.", back: "It’s the cooper’s daughter, on the ninth, at Willow Ferry. You will have to be somebody. *She looks you up and down, with real doubt.* You might pass as a cousin who has done well, and is sorry for it. Bring an umbrella. One stands near the coats.", later: "This one has told the cooper’s family that you’re her cousin Bao, in turnips. If they should ask, it has been a very hard year." },
      ],
    },
    {
      id: "shuyao_v_watch",
      ask: "When you watch me at work, what do you see?",
      line: "Oh. You knew. *She considers going through the floor, and stays.* You stop. It’s just after the second bell, always. You lift up the brush, and you look at the door as though it were going to open. And then it doesn’t, and you go on. This one has counted a hundred and forty nights.",
      replies: [
        { say: "Somebody used to come in, about then.", back: "With something to show you? *She has said it before she can think better of it.* This one doesn’t ask. She only wants to say that she’s generally in that passage. She could open it. She wouldn’t have anything to show, but she could open it.", later: "It has gone second bell. This one was going by, and... there. *She has opened the door, all the way, and is holding on to the handle.* That’s all. Good evening." },
        { say: "You might have come in.", back: "This one did, on the ninety-first night. She got as far as the hinge. You had such a look, Sovereign, all ready to be glad. And she thought, it’ll be the wrong person. *Very low.* She hadn’t the courage to be the wrong person." },
        { say: "A hundred and forty? In the wall?", back: "There’s a good place to the right of the bookcase, between two studs. One can sit. *She hears herself. Every lantern in the first three rows has turned towards her with interest.* It has been explained to this one that that’s ‘not usual’." },
      ],
    },
    {
      id: "shuyao_v_shop",
      ask: "What would you have done, if you’d never married?",
      line: "The shop. *It’s out so fast that she looks round to see who said it.* This one wanted the shop. She was better than the apprentice. Everyone knew it, he knew it, he used to bring her his seams. But it goes to a son. So when they found this one a husband she thought, very well, then I shan’t have to MIND. She has never told that to a soul. She has six hundred of them here.",
      replies: [
        { say: "Would you have been good at it?", back: "She’d have been a tyrant. *Her chin has gone up.* Nobody would have pasted against the grain. She’d have shouted, and gone deaf, and never given credit. She’d have died at seventy with paste in her hair, in a very bad temper. ...This one has been so homesick for that old woman.", later: "The old woman with paste in her hair sends you her regards. This one tried her on this morning. She told the wind to shut that door, and it did." },
        { say: "What did the apprentice do with it?", back: "He made nice square lanterns for thirty years. And he left her stool where it was. *She smooths a sheet of paper that’s quite smooth.* He never let a customer sit on it. This one had it from a neighbour, a good while after. They say he used to say good night to it. This one had always thought that he was only slow." },
      ],
    },
    {
      id: "shuyao_v_bathwall",
      ask: "Were you in my wall last night?",
      line: "*It’s a long silence, even for her. Behind her the whole of the second row goes out, purely from tact.* Which wall?",
      replies: [
        { say: "The one by the bath.", back: "It lies directly between the linen room and the, the other linen room. *She’s nearly transparent.* This one was passing through. It’s possible that she passed rather slowly. There was a great deal of steam, and she would like it noted that she could see hardly anything after the shoulder.", later: "This one went round by the door yesterday. It takes eleven minutes longer, and there’s nothing whatever to look at." },
        { say: "Next time, you might knock.", back: "Knock. And then one would be asked in. *She looks at her own knuckles as if they’d suggested it.* Forgive this one, she’s only thinking it through. She would have to be carrying something. A towel. Two towels. How many does it take, Sovereign, for a thing to be quite respectable?" },
      ],
    },
  ],
  favours: [
    {
      id: "shuyao_vf_coat",
      title: "A coat she doesn’t need",
      glyph: "裘",
      ask: "Why were you standing out there in the snow?",
      asked: "“This one was seeing if anybody would say it,” says Shu Yao. There’s snow in her hair, and it hasn’t melted. She sits down with her hands round a cup that she isn’t going to drink. “They stamp, you see, at the gate. They say ‘Brr.’ And then one of them says to another, ‘Where’s your COAT? You will catch your death.’ They’re quite angry about it.” She turns the cup.\n\n“And they look at this one, and they say, ‘Good evening, miss.’” She says it without any reproach. “It’s perfectly reasonable. She caught hers. She wouldn’t feel a coat, it’d be a waste of a good animal. It’s only that nobody’s been cross with her about the weather since her mother.”",
      answers: [
        { label: "“You’re not going out like THAT.”", tone: "righteous", reply: "She puts down the cup. “Like what?” she says, not quite steadily. In that sleeve, you tell her. In this wind, with nothing round your neck. Have you no sense? The lamps have come up all along the wall. “It’s only to the gate,” says Shu Yao. She has the most extraordinary look on her face. “It’s only for a moment, this one was going to run.” She was NOT going to run, you say. You are having fur right up to the ears." },
        { label: "“One that’s far too heavy.”", tone: "neutral", reply: "“Heavy,” she repeats. You explain it. It ought to drag at you. It ought to be so thick that you have to turn round all in one piece, like a cupboard, and take it off indoors with a groan. “With a GROAN,” says Shu Yao. She practises it under her breath. It comes out like a hinge, and very refined. “And one hangs it up,” she says, “and the peg comes off the wall. My uncle had one like that. We all hated him to sit down.”" },
        { label: "“Lined with something of mine.”", tone: "demon", reply: "“Of yours.” The cup has gone through her fingers and is rolling about on the floor. You’ve an old black winter robe, you say, that’s been through two wars and a flood, and it won’t come clean. It’ll do for the inside. No one would know. “This one would know,” says Shu Yao. She picks the cup up, on the third try. “It would be like...” She stops, and thinks better of it. “She’d have to do it up all the way,” she says. “For decency.”" },
      ],
      needs: [
        { kind: "resource", key: "fog_hare_fur", qty: 16, use: "White, and nobody ever saw one coming" },
        { kind: "resource", key: "bloodvine", qty: 5, use: "Dyes it plum, and stays on the dead" },
        { kind: "resource", key: "river_pearl", qty: 4, use: "For the clasp. Her fingers forget buttons" },
      ],
      bring: "Hold it out for her",
      made: [
        "It snows on the first evening that the coat’s done, as if it had been told. She puts it on in front of six hundred people. It’s plum-dark, worked with gold at the shoulder, and the white fur comes right up to her ears.\n\nShe goes as far as the wall where the red plum’s in flower, and stands there with her hands folded, very correct, waiting. Old Bo of the gate comes stamping by with his lantern. He glances at her. “That’s more like it, miss,” says Old Bo. “I’d been meaning to say something.” And he goes on. Shu Yao opens her mouth to thank him, and a little cloud comes out. She looks at it. It’s white, and it hangs there. “Sovereign,” she says. “This one is SMOKING.”",
        "It snows on the first evening that the coat’s done, as if it had been told. It is plum-dark, with gold at the shoulders and a hand’s depth of white fur all the way round, and it takes both you and a colonel’s ghost to lift it.\n\nShe crosses the court to the red plum tree. She leaves a furrow. For four hundred years she’s gone over snow like a thought, and she turns round, in one piece, like a cupboard, and sees behind her a great wide trench with a ghost at the end of it. “Look at that,” says Shu Yao. A cloud comes out with it. She puts up a hand and tries to catch it. She’s out of breath. “It’s so HEAVY,” she says, and she beams at you.",
        "It snows on the first evening that the coat’s done, as if it had been told. It’s plum-dark on the outside, with gold at the shoulder and white fur up to the ears, and it’s done up all the way.\n\nShe stands under the red plum tree, by the wall, with her hands folded over the clasp. Anyone going by would see a lady admiring the blossom. Now and again she turns her face down into the collar, just for a moment, as though the wind had changed. “It smells of smoke,” she says. “And of a horse. And there’s a letter in the seam, from somebody about drains.” Then she sees that her breath’s come out white in front of her, twice, and she holds quite still, so as not to frighten it.",
      ],
      thanks: [
        { label: "Turn her collar up. “You’ll catch your death.”", tone: "righteous", reply: "You do it crossly, with both hands, and you pull it straight. She holds up her chin for it, like somebody who has thought for a long time about how this would go. “Yes,” says Shu Yao. “Yes, this one was so foolish. She didn’t think.” There’s snow on her eyelashes, and it’s begun to melt. She says it to Old Bo when he comes round again, and to the plum tree. “She had only gone out for a MOMENT,” she tells them." },
        { label: "Breathe out beside her. Make two clouds.", tone: "neutral", reply: "Yours is bigger. She watches it go off over the wall. She pulls herself up, and shuts her eyes, and tries again, and hers goes up like a small, determined ghost, and catches yours just above the tiles. “Oh, well done,” says Shu Yao, to it. You stay out there until you can’t feel your feet, making a fog. She says that she can’t feel hers either. She’s never been so pleased about it." },
        { label: "“Now come in, and take it off.”", tone: "demon", reply: "“Off?” says Shu Yao. “This one has only just got it ON.” But she lets you turn her about by the fur. All along the gallery there’s a trail of snow, and people bow to the coat. At your door she stops, and undoes the clasp herself, one pearl at a time, looking you full in the face. Then she takes a breath, and gives a groan, long, heartfelt, like a door in a gale. “There,” she says. “She has been practising that.” The peg comes off the wall." },
      ],
      look: "winter",
    },
    {
      id: "shuyao_vf_knocker",
      title: "Something to knock with",
      glyph: "叩",
      ask: "Who keeps coughing outside your door?",
      asked: "“You hear them as well?” Shu Yao puts down her brush. You both listen. There’s a shuffle, out in the passage, and somebody clears his throat; there’s a long pause, and then the feet go away again. “That one has been four times,” she says. “They come to see someone. And they get as far as the door, and it’s so plain a door, and there are all of the dead behind it. One can’t very well shout ‘Hello.’ So they cough.”\n\nShe looks at the place where the feet were. “This one did go out to one of them. She went by the quickest way.” Through the door, she means. “He’s much better now,” says Shu Yao. “If there were only something to take hold of, that made a noise. They could knock, like people. And one could say ‘Come in.’”",
      answers: [
        { label: "“A goose. Holding a ring.”", tone: "neutral", reply: "“A GOOSE,” says Shu Yao. All the lamps go down by an inch. She has views about geese, and the gatehouse has heard them. You say that no one could possibly be shy of the dead with a goose looking at him. She fights with it. You can see her being fair. “They’d be too indignant to be afraid,” she says slowly. “They would want to get past it.” She draws one, with her left hand, and gives it a horrid little eye." },
        { label: "“Plain. Worn, as if by many hands.”", tone: "righteous", reply: "“But it’ll be new,” she says. Then you see her begin to understand it. She has six hundred here who’d be glad to be asked. They could each have a turn with it, she says, at night, before it’s put up; one can polish a thing a good deal in a week, if one’s dead, and patient, and there’s a queue. “So that whoever comes will put his hand to it,” says Shu Yao, “and it’ll be somebody’s.” The fifth row has already formed up." },
        { label: "“My face. With the ring in my teeth.”", tone: "demon", reply: "She looks at you for quite some time, first from the front and then from the side. “Scowling?” she asks. Naturally, you say. “It would keep out the insincere,” says Shu Yao. The paste brush is trembling. “And this one would hear you being struck in the mouth, several times in a day.” She writes it down, and sands it. “She only wishes to be sure,” she says, “that you’ve thought of everything that a person might do to it who has had a bad morning.”" },
      ],
      needs: [
        { kind: "resource", key: "copper_ore", qty: 14, use: "Not iron. A third of them were stabbed" },
        { kind: "resource", key: "ravine_oak", qty: 5, use: "The board behind it, so that it booms" },
      ],
      bring: "Hang it on the door",
      made: [
        "It’s up by dusk. It has its neck out, and the ring in its beak, and the eye’s even worse in copper. Shu Yao shuts the door on it, and sits down with her back very straight.\n\nFeet, in the passage. A shuffle. A cough, and then, quite distinctly, a man’s voice says, “Well, YOU’RE an ugly devil.” *Bong.* She’s halfway out of her chair. “Come in,” says Shu Yao, four hundred years after she first learned how to say it. It’s a miller’s lad, with his cap in his hands, grinning over his shoulder at the goose. He wants his grandad. It’s about the rice chest, miss, he says. Nobody can find the key. She takes him along to the third row, and the light there is already laughing.",
        "It’s up by dusk: one copper ring, no pattern, and all down the inner side of it it’s as smooth as a spoon. Every one of them has had a turn. Miss Lu of the seventh row had two. Shu Yao shuts the door on it, and sits down with her back very straight.\n\nFeet, in the passage. A shuffle. A cough. Nothing. Then you hear the ring lift, and stop, as if whoever has hold of it had found it warm. *Bong.* “Come in,” says Shu Yao. It’s a miller’s lad with his cap in his hands. He wants his grandad; it’s about the rice chest, miss, they can’t find the key. He looks down at his palm. “Is somebody holding that from the other side?” he says.",
        "It’s up by dusk. It’s a very good likeness. It has the ring in its teeth, and a look of having been interrupted. Shu Yao shuts the door on it, and sits down with her back very straight.\n\nFeet, in the passage. A shuffle. A cough, which turns halfway through into something more like a yelp. A long silence. “...Begging your pardon, Sovereign,” says somebody to the door, and there’s the most respectful knock that you’ve ever heard. *Bong.* “Come in,” says Shu Yao. She has her sleeve against her mouth. It’s a miller’s lad with his cap in his hands. He’s after his grandad, about the key of the rice chest. He bows to the knocker on the way in. He sees you. He looks at the door, and at you, and he bows again.",
      ],
      thanks: [
        { label: "Go outside. Knock.", tone: "righteous", reply: "You’ve never done it, you find; you have always just walked in. *Bong.* It goes right through the floor. “Who’s there?” says her voice, and it’s not quite under control. You give your name. There’s a rustle, and a pause. She’s putting her hair straight. She’s asking somebody in the front row how she looks. Then the door opens, properly, on its hinges, with her hand on the latch. “Why, it’s you,” says Shu Yao. “How good of you to call.”" },
        { label: "“So where was the key?”", tone: "neutral", reply: "“In the clock. He put it there to be clever, and then he forgot, and he has let them blame a cousin for three years.” She’s been trimming the old man’s wick; he is burning rather low. “This one told the boy that he’d been keeping it safe. So he had.” Out in the passage there’s a shuffle, and a cough. You both hold your breath. *Bong.* “COME IN,” say Shu Yao and you, and about six hundred lamps, all at once." },
        { label: "Tell them visiting hours. She needs some.", tone: "demon", reply: "“Hours?” says Shu Yao. She’s had eleven callers and a dog. Her hair’s coming down. You take the slate from behind the door and you write on it, in a hand that has closed borders: *Dusk to second bell. After that she is engaged.* She floats up behind you to read it. “Engaged at what?” she asks. You hang up the slate. *Bong*, goes the door, for the twelfth time. She looks at it, and at you. She reaches past you, and turns the key." },
      ],
    },
  ],
  enough: [
    "This one has nothing left to say that is not about oil. Would you care to do something? She’d hold the lamp.",
    "You have had all of her news, and some of Miss Cui’s. Sit, and let us be quiet. She’s very good at it.",
    "That’s everything, Sovereign. Come back when somebody has died, or married. Something generally turns up.",
  ],
  bye: [
    "Go by the door. This one likes to hear it.",
    "Good night. Mind the seventh stair. He’s sensitive.",
    "This one will leave the lamp up. It’s no trouble. It’s a little trouble.",
    "You go first. She’ll only stand here for a while and look at the chair.",
  ],
};
