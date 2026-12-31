import type { VisitWords } from "./types";

// Shen Lian when you go to her: a hundred and forty, sleeves up, not in the least proper, and kinder than she'd care to have minuted.
const FURNACE = { art: "halls/alchemy_hall_3", name: "Her furnace hall" };

export const VISIT_SHENLIAN: VisitWords = {
  id: "shenlian",
  home: FURNACE,
  hello: {
    morning: [
      "Morning, child. Don’t talk to me yet. Talk to that kettle, and I’ll listen in.",
      "You’ve slept on your left side. Your ear’s flat. Come in, there’s a bun.",
      "I’ve been up since four, setting fire to things. It’s the best part of the day, nobody’s about to be careful.",
    ],
    day: [
      "Mind that puddle. It’s only water. No, it isn’t. Go round.",
      "Little Sovereign! Hold this. Don’t ask what it is, it’s shy.",
      "I’ve five students, two burns and a headache. You’re the first thing through that door that I’ve wanted to look at.",
      "Sit, sit. Not there, that’s curing. Nor there. Oh, sit on me and have done with it.",
    ],
    night: [
      "They’re all in bed, and I’ve got my shoes off. You’re seeing the scandalous part, child. It’s mostly bunions.",
      "Come in and shut the door, you’re letting the dark in. There’s wine in the beaker marked “Poison”.",
      "I was hoping that’d be you. I’d said to myself that if it was a student, I’d scream.",
    ],
  },
  back: ["What, already? I told you twice a day with food. I didn’t mean me.", "Forgotten something, or are you having a relapse?"],
  scenes: [
    {
      id: "shenlian_vs_deathbed",
      place: { art: "cities/qingyun_market", name: "Over the silk shop, Qingyun" },
      hour: "day",
      find: "Old Fan the silk merchant is dying. He’s been at it for three weeks. He’s lying in the middle of an enormous bed, with nineteen relations round it in order of expectation, and he’s just raised one hand to forgive somebody. At the foot of it stands Shen Lian, with a tape. “Five foot four,” she calls. “He’ll want a snug one. Have you got that down?” She means you. “My carpenter,” she tells the family. Then she’s got her mouth to your ear, smelling of peppermint. “There’s nothing WRONG with him,” she breathes. “He’s got a heart like an ox. But not a soul had been to see him since the spring, child, and he coughed, and they all came.”",
      answers: [
        {
          label: "Look at his feet, and suck your teeth.",
          tone: "demon",
          reply: "“We could have those off,” you say. “It’d save on the pine.” The hand that was forgiving people stops in the air. “He’d never feel it,” says Shen Lian. You knock on him here and there, for rot. You price the handles. There’s brass, or there’s tin. The nephews think that tin would be more in keeping. “TIN?” says the deceased; and he’s out of bed in his nightshirt, on both feet, roaring. It carries him down two flights of stairs and into the shop, where he sells a lady eleven yards of damask. “That’s the fastest I’ve ever raised one,” says Shen Lian, winding up her tape.",
        },
        {
          label: "Ask him what he’d like for supper.",
          tone: "righteous",
          reply: "“Dumplings,” says the dying man, after some thought. “As my aunt used to do them. It took all of us. You’d the whole table folding, and you couldn’t hear yourself think.” Shen Lian’s writing it out in her best prescription hand. *Dumplings. Three hundred. To be made by the family at the bedside, every rest day, until further notice.* “Is he to have them hot, Doctor?” asks a niece. “He’s to have them LOUD,” says Shen Lian. When you leave there’s flour up the bed curtains, and he’s telling a great-nephew that his pleats are a disgrace.",
          later: "Old Fan’s sinking again, child. There were thirty-one at the bedside on the last rest day. He’s had to send out for a longer table.",
        },
        {
          label: "“Which of them would you miss?”",
          tone: "neutral",
          reply: "You only ask it quietly, but the whole room leans in. Old Fan takes his time. He looks along the row, all nineteen of them, one after the other; and then he looks past them, at the girl who’s come in with the coal. “Her,” he says. “She says good morning. She stops to say it.” The girl’s turned scarlet. Shen Lian says nothing. She lets the tape run back into its case with a snap. By the time you’ve found your hat eighteen people have asked him how he slept, and the nineteenth is on his knees at the grate, trying to work out how one does the coal.",
        },
      ],
    },
    {
      id: "shenlian_vs_cupboard",
      place: { art: "halls/alchemy_hall_3", name: "The broom cupboard, Alchemy Hall" },
      hour: "night",
      find: "The Alchemy Hall’s dark, but for a line of light under the still-room door. As you go past the broom cupboard a hand comes out, takes hold of your belt, and pulls you in. “Breathe through your nose,” says Shen Lian’s voice, somewhere about your collar. There’s room in here for two-thirds of you both. “It’s the ninth. My five have got a secret society. It’s got a PASSWORD.” Through the crack you can see five heads round a saucepan. “It’s hair restorer. It’s for the bald porter. They think I’m in bed. I’ve stood in this cupboard on the ninth of every month since autumn, child. Well, SOMEBODY’S got to be here if it goes up.”",
      answers: [
        {
          label: "Stay until they’ve washed the pan.",
          tone: "righteous",
          reply: "It’s two hours. There’s a mop in your ear. You get it all in whispers: too much bark; oh, clever girl; don’t SNIFF it, boy. Twice her hand goes out to the door, and twice she fetches it back with the other one and holds on to it. It doesn’t go up. It goes a deep, respectable gold, and they stand round looking at it. “She’d have said that we stirred it too fast,” says the skinny one. They all laugh, so fondly that you don’t know where to look. Shen Lian’s got her face in your sleeve. “I WOULD have,” she says into it.",
          later: "The porter’s got hair, child! A whole head of it! It’s green. He’s thrilled. He says that it goes with the gate.",
        },
        {
          label: "“What’s the password?”",
          tone: "neutral",
          reply: "“‘Teacher’s asleep,’” she whispers. “And the other one says, ‘Teacher never sleeps.’ The cheek of it!” She’s shaking; you can feel it all down one side. A bucket goes over. In the still-room five heads come up together. “Who’s there?” Nobody breathes, in the room or the cupboard. “...Teacher’s asleep?” quavers a very small voice. You look at one another, so far as that’s possible. “Teacher never sleeps,” says Shen Lian hollowly, from among the mops. There’s a dreadful silence. Then somebody slides a plate of biscuits along the floor, up to the crack in the door, and runs.",
        },
        {
          label: "Rattle the door handle, and groan.",
          tone: "demon",
          reply: "You’ve got a gift for it. What happens in the still-room is over in four breaths. The lamp’s out, the pan’s off, there’s a lid on it; sand, shutter, window, and somebody’s counting them over the sill in a hoarse little voice, “Pearl, Quail, mind the step, five!” Then there’s only the curtain blowing. Shen Lian comes out of the cupboard with a candle, and goes round it all. “Lid on,” she says. “Sand down. They COUNTED.” She lays her palm on the pan, and she has to feel behind her for a stool. “I’ve been shouting that at them for a year,” she says. “I never thought one of them was listening.”",
        },
      ],
    },
    {
      id: "shenlian_vs_lians",
      place: { art: "cities/willow_ferry", name: "The ferry stairs, Willow Ferry" },
      hour: "day",
      find: "“Lian!” shouts Shen Lian from the top of the ferry stairs, and eleven people turn round. There’s a little girl with a goose. There are twins. There’s a soldier six and a half feet high. “They’re my feet-first ones,” she tells you, from the side of her mouth. “I had a rule, my first years on the road. If I’d got to go in after it, then I got to name it. I never thought they’d all want to MEET.” They’ve brought a petition. The eldest reads it out; he’s nineteen, and he has a moustache coming. The town feels that this can’t go on. Last month somebody shouted, “Lian, your house is on fire!”, and it emptied four streets.",
      answers: [
        {
          label: "“Number them.”",
          tone: "neutral",
          reply: "She knows the order. She goes along the line with one finger, prodding each of them in the chest. “Barn. Boat. You, in a thunderstorm. And YOU came out with one hand up, like somebody with a question.” “I have got a question,” says the soldier, from a long way above her. “I’d always wondered whether I was much trouble.” “Thirty hours,” says Shen Lian. “You were a horror. I wouldn’t have missed it.” He’s pink to the helmet. Just then there’s a shout from the landing. There’s a man there with no hat on, waving both arms. Is the doctor here? It’s his wife, it’s coming, it’s FEET FIRST. “Twelve,” say all the Lians.",
        },
        {
          label: "“Let them choose another name.”",
          tone: "righteous",
          reply: "It’s only fair, she says, and you can see her mind it. They go off into corners. One of the twins wants to be Willow. The soldier has always rather liked Rose. They try them on, up and down the stairs. Then the one with the moustache comes up, twisting his cap. “If it’s all the same, missus, I’ll keep mine,” he says. “I’ve had it since you gave it me. It’s been a very good one.” That starts it. In the end they’ve all gone back to Lian except for the girl with the goose, who’s going to be Thunder. “It suits her,” says Shen Lian, and blows her nose like a barge.",
          later: "I’d a note from Thunder. The goose has had goslings. There are seven, and I’ll give you one guess at what they’re called.",
        },
        {
          label: "“Then rename the town.”",
          tone: "demon",
          reply: "You’ve got the brush in your hand already. There’s a board at the head of the stairs that says WILLOW FERRY, and you cross that out, and put LIAN. If it’s all Lian, you explain, then nobody will need to look round. There’s a long silence, as of a river thinking. The mayor says cautiously that it’d save on signs. By sunset they’ve voted it in, and voted it out, and made the soldier mayor. Shen Lian has to be put on a bollard with her head between her knees. “I’ll be asking somebody where he was born,” she sobs, “and he’ll say it, and I’ll say, ‘What, YOU as well?’”",
        },
      ],
    },
    {
      id: "shenlian_vs_burnt",
      place: FURNACE,
      find: "You can smell it from the gate. Something in the Alchemy Hall has been burnt, thoroughly, and by an expert. Shen Lian’s on a stool before the open furnace, with a black pot on her knees, looking at it with satisfaction. “There,” she says. “That’s ruined. That was nine sorts of flower, and I put it on, and went for a walk.” It’s her old teacher’s day, it seems. Ling Su’s. “Other people burn incense. I burn the supper.” She has folded her hands, and tucked in her feet, and there’s something quite young about the back of her neck. “Well, come on, child,” says Shen Lian. “Somebody’s got to tell me off. She used to do it down her nose.”",
      answers: [
        {
          label: "“Too much heat again, Lian.”",
          tone: "righteous",
          reply: "“Flatter than that,” says Shen Lian. She’s got her eyes shut. “As though you’d nine more to see before noon.” You do it flatter. “Too much heat AGAIN, Lian.” She doesn’t move. Then you see it get to both the corners of her mouth. She’s wearing the face of a girl of fourteen who’s been caught, and can’t wait to do it again tomorrow. “Yes, Teacher,” says the terror of the Nine Provinces meekly. She gets a spoon, and she eats what’s in the pot, right down to the black. “It’s vile,” she tells you. She couldn’t look happier.",
        },
        {
          label: "“What would she have said of me?”",
          tone: "neutral",
          reply: "“Of you?” She thinks. “She’d have walked round you. She’d not have said a word until the second time round, and then she’d have hit you with a ladle. There. For the posture.” She’s picked up a brush, and she’s chewing the end of it. What she writes isn’t in her own hand. It’s sharp, and leans back, like thorns in a wind. *Not enough heat. See that he’s fed.* You both look at it. “I didn’t know I’d still GOT that,” says Shen Lian slowly. “That’s her. That’s how she did her sevens.” She blows on it until it’s dry, and she pins it to your collar, and you’re made to have soup.",
        },
        {
          label: "“But it smells wonderful.”",
          tone: "demon",
          reply: "“Don’t be kind,” says Shen Lian. Then her nose twitches. In a moment both of you have your heads in the pot. Under the black there’s something else, like oranges, or a warm roof. “That isn’t burnt,” she says. “Give me that spoon. That’s DONE.” The ninth flower, it turns out, won’t open until the other eight have given up. No one’s ever left it on for long enough. She’s got her head up the chimney now, with soot to the shoulders. “A hundred and twenty years!” she bawls. “You old baggage, YOU were wrong! It wanted MORE!” She listens, as if there might be an answer. You’ve never seen anyone so pleased.",
          later: "I’ve put the burnt one in the book, child. “Light it, and go for a walk.” That’s the whole of the method. The students are looking for the other page.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "shenlian_v_swallowed",
      ask: "What’s the oddest thing a patient ever swallowed?",
      line: "The deed to a house. *It’s clearly an old friend.* He’d eaten it in front of his brother, out of spite, four seals and a ribbon. And then on the Monday he came to me, child, the colour of putty, because he’d just been told that it was HIS house, and he had to have it back by Thursday.",
      replies: [
        { say: "Did he get it?", back: "He got the ribbon. The judge took it in evidence, with a pair of tongs, and found in his favour. *She’s wheezing gently.* It’s still there, a nice place, on the river. They were going to call it “Fairview”. The whole street calls it “The Passage”.", later: "I went by that house on the river, little Sovereign. They’ve given in. There’s a brass plate up. “The Passage. No Hawkers.”" },
        { say: "What did the brother do?", back: "Ate the map. *She lets you get your breath.* They were in there side by side for two days, on pots, not speaking. And I went in on the third morning, and they’d got the giggles. I’ve been to law with people, child. I’ve often thought it’d have been quicker to give everyone prunes." },
      ],
    },
    {
      id: "shenlian_v_age",
      ask: "What’s the best age to be?",
      line: "Sixty-one. Oh, you can keep twenty. Twenty’s a rash. At forty you’re still explaining yourself. And then I was sixty-one, child, and I was standing there one morning being talked at, and I noticed I was outside. In the sun. My legs had just got up and gone! They hadn’t even asked me!",
      replies: [
        { say: "And a hundred and forty?", back: "I’d put it down to be a quiet year. *She pokes at the fire for a while, though there’s nothing the matter with it.* I’d got my slippers bought. And then some great calm lump of a boy walked in and asked me what I was working on. It’s been one thing after another. I’ve hardly had the slippers on." },
        { say: "What age would you say I was?", back: "The teeth say one thing. *She’s tipped your face to the window by the chin.* But I’ve seen you come round a corner that you’d never been round in your life, child, and step over the loose tile. So I don’t say. I’ve got it written down with a question mark. I’m very fond of that question mark.", later: "You did it again just now, on my step. You moved your foot. I only took that board up this MORNING, little Sovereign." },
      ],
    },
    {
      id: "shenlian_v_ever",
      after: "shenlian_v_age",
      ask: "Who was talking, when your legs left?",
      line: "A Professor Ou. He’d got as far as, “And that, madam, is why no woman will ever.” And I was gone. *She has stopped with the ladle halfway.* It’s been eighty years, and it’s annoyed me the whole time. Will ever WHAT? I should have hung on. It might have been something I’d wanted to do.",
      replies: [
        { say: "Couldn’t you write and ask him?", back: "He’d died. But his daughter wrote back, such a nice girl, she’s ninety. She says he never finished it for anybody. He’d always just get to there, and look at the door. *The ladle comes down, not very hard.* So I expect they’d all gone out. His wife first." },
        { say: "Whatever it was, you’ve done it.", back: "I’ve made sure of it, child! I’ve been doing one a year. I’ve swum the Narrows. I’ve judged a bull. I’ve shaved an abbot. *She counts up on her fingers, runs out, and borrows yours.* I’ve only got whistling and the priesthood left.", later: "I’ve had a go at the whistling. The goat next door’s moved out. So that only leaves the priesthood, little Sovereign, and I’ve written to them." },
      ],
    },
    {
      id: "shenlian_v_scarf",
      ask: "What’s that you’ve just sat on?",
      line: "Knitting. *She pulls it out from under her, with every sign of loathing.* It’s two sticks and a string! I’ve sewn a man’s ear on in a gale. I’ve been at this for a hundred years, and it’s always a triangle. I don’t DO anything. It begins as a scarf, I look up, and it’s got ideas.",
      replies: [
        { say: "What do you do with them all?", back: "I give them to people I can’t stand. Gu Wen has had nine. And he WEARS them! He came in last winter in three at once, like a pie stall, and he said, “They’re very warm, Shen Lian.” *She stabs a needle through the ball of wool.* How’s one supposed to go on, with a man like that?", later: "Gu Wen’s asked for a tenth. He says that there’s a draught at the back that the other nine don’t meet. I’m doing him a NICE one, child. It’s out of temper." },
        { say: "Make me one.", back: "You’ll get a triangle. *She holds it up against your chest, all the same, with her head on one side.* You’d want it longer there. It’ll be shorter there. I can’t help it, child, that’s what it does. ...What colour do you like? It’ll be green.", later: "Here, take it. It’s a triangle. That’s a hole, that’s where I lost my temper. Put it on quickly, child, before I think better of it." },
      ],
    },
    {
      id: "shenlian_v_heel",
      ask: "What do you look at first, in a person?",
      line: "The shoes. Anyone can do something with a face. *She nods down at yours.* Your left heel’s gone, on the outer edge. It goes like that on a man who’s always just about to turn round and see who’s behind him. I saw it on the first day, child. I thought, well, somebody’s been creeping up on that one for a good long while.",
      replies: [
        { say: "What would you prescribe?", back: "Somebody to walk behind you. *It’s said to the mortar, with a good deal of grinding.* I’ve been doing it myself, on the lower path, when I’m going that way. You’ve not looked round since the thaw. I wasn’t going to tell you that. It’s supposed to work better if the patient doesn’t know.", later: "Foot. Give it here. *She’s got it in her lap already.* Hm. It’s wearing straight, child. Both sides. Well, I shan’t say anything." },
        { say: "And what do yours say?", back: "Look for yourself. *Up goes one foot on to the bench.* Flat as a plate. That’s me, I’ve never tiptoed in my life. And that burn on the toe’s where I wasn’t minding my fire. I’d someone standing in the doorway at the time. He’d got a very distracting way of leaning." },
      ],
    },
    {
      id: "shenlian_v_cradle",
      ask: "Is that a cradle you keep the onions in?",
      line: "So it is. *She gives it a nudge with her foot, and it rocks, and the onions roll over.* I was thirty. I’d ordered it, and then it wasn’t wanted. It happens, child, it’s happened to half the women you’ve ever bowed to. The carpenter wouldn’t take it back. He’d carved a duck on it.",
      replies: [
        { say: "Who was the man?", back: "A cooper. Beautiful forearms. He cried more than I did, and I was glad of it, it gave me something to do. *She smiles at the duck.* We’d have driven each other mad. He married a nice girl from the ferry, and I delivered all six of them. They’ve all got the arms." },
        { say: "Do you mind my asking?", back: "No. Nobody has, you know. They see the onions. *Her foot’s still going.* I’ve had eleven hundred through these two hands since then. I was the first thing that any one of them ever screamed at. That’s not nothing, child, to be somebody’s first face. I always put my eyebrows on for it.", later: "I found that I was rocking the onions this morning. I was only standing there. They’ve never kept so well." },
      ],
    },
    {
      id: "shenlian_v_hat",
      after: "shenlian_v_cradle",
      by: 1,
      ask: "Who was the first of the eleven hundred?",
      line: "A girl, on a ferry, in a flood. I was nineteen, and I’d never seen one done. I’d a BOOK. The ferryman held the lamp, and I read it out, “Grasp firmly.” *She shows you with a turnip.* And she came out and looked me up and down, child, as if I’d kept her waiting. There wasn’t a dry rag on that boat. So I put her in my hat.",
      replies: [
        { say: "What became of her?", back: "She ran that ferry for sixty years, she’d a voice like a goose, and she never let me pay. *The turnip’s been put down very gently, on its side.* It’s her great-granddaughter now. And they’ve still got the hat. Every one of that family’s been put in it, first thing. It’s a terrible hat, child. It was never even in fashion.", later: "There’s a new one down at the ferry. They sent word, so I went. She fitted! And she gave me that LOOK, little Sovereign. It’s come down four generations." },
        { say: "Were you frightened?", back: "I was so frightened that I read out the page number. *She laughs till she has to hold on to the bench.* “A hundred and twelve! Grasp firmly!” And the mother gets me by the collar, and she says, “Turn OVER, girl!” She’d done four already. It was she who delivered it, really. I was there with the hat." },
      ],
    },
    {
      id: "shenlian_v_well",
      ask: "Who’s the healthiest person on this mountain?",
      line: "Lu Chen, and it’s disgusting. I’ve been all over that boy with a lamp. There’s nothing to get hold of! I asked him for a cough, only a cough, so I’d have something to write. *She does it for you, with her chest out: one enormous, obliging bark.* It blew my candle out. And he asked if he’d done it properly.",
      replies: [
        { say: "Give him a day in bed.", back: "I did! I thought it’d do him good. I looked in at noon, and he was lying at attention. He’d got his boots on, under the blanket. *She’s shaking her head.* He said, “How long do I hold it for, ma’am?”", later: "Lu Chen’s sent me flowers, for the cough. He says that it’s the nicest present he’s ever given anybody, and he’s got plenty more if I run out." },
        { say: "And who’s the least?", back: "That thin clerk, who does your ledgers. He’d not laughed since the harvest. I’ve got him on two jokes a day, after food. *She taps the side of her nose.* He brought the first one back. He said that it wasn’t working. I told it him again, and I did the voice, and it went down like a pill with butter on." },
      ],
    },
    {
      id: "shenlian_v_statue",
      ask: "What’s the worst thing you’ve done before breakfast?",
      line: "In which century? *She settles in.* There was a wager. So I went to dawn prayers at White Cloud as the new statue. All over gold paint, child, one foot in the air, and this face. The whole service! Two hundred monks, and not one of them blinked. And after it was over the Abbot came round and dusted me.",
      replies: [
        { say: "How well did he dust you?", back: "Conscientiously. *She’s as serene as any goddess.* And he got as far as the door, and he stopped, and came back, and he did one part over again. Then he went away and gave everything he had to the poor. So I’ve always counted that one as charity." },
        { say: "Who was the wager with?", back: "Xuan Ji. She paid up on the spot, she’d brought the exact money. She said that she’d seen me win it a week ago, but it had been worth the walk to see it with the sneeze. *A long finger goes up.* I hadn’t sneezed! And then I did.", later: "White Cloud’s written to me. They’d like their statue back. They say that they’ve had the new one for ninety years, and it’s never really taken to them." },
      ],
    },
    {
      id: "shenlian_v_ribs",
      night: true,
      ask: "What were you counting, last night, in bed?",
      line: "Your ribs. There are twenty-four. It’s the same as everybody, I’ve known it since I was twelve. *She’s drying a flask that’s dry.* Only I don’t always sleep, {name}, and I do like to be sure of a thing. So I start from the bottom. And I’ve never yet got past nine without losing my place.",
      replies: [
        { say: "What happens at nine?", back: "You breathe out. *The flask goes back on its shelf, and she stays there with her hand on it.* And I think, well, there he is. And it goes clean out of my head what I was doing it for. I’m a hundred and forty, {name}. I’d thought that I’d had all the good nights there were, and here’s one with nothing in it at all." },
        { say: "You’d better check them now.", back: "It’s the middle of the... *She looks at the door. She looks at the bolt on the door.* It wouldn’t be thorough, through a robe. I’d never let a student get away with that. Come over by the fire, where it’s warm, and take a deep breath. I’m going to go very slowly, in case I’ve missed one.", later: "Twenty-four, {name}. I got right to the top, that time. I went back down again afterwards, in case I’d been lucky." },
      ],
    },
  ],
  favours: [
    {
      id: "shenlian_vf_green",
      title: "One good green length",
      glyph: "染",
      ask: "Why are you blue up to the elbows?",
      asked: "“Circulation,” says Shen Lian. It’s dripping off her fingers. Behind her there’s something dark steaming in the biggest tripod, and it isn’t medicine. It smells like a stable, and a wedding.\n\nShe tries looking at you sternly, and gives it up. “My father was a dyer. You know that. Once a year he’d make one length of green, for the river festival. He’d do it by himself. I did the blues, I did them when I couldn’t see over the edge. But I wasn’t to touch the green. ‘When you’re bigger,’ he said. And then they sent for me from the Sanctuary, and I was twelve.” She plucks at her sleeve. “A hundred and twenty years I’ve worn it, child, and every inch of it was bought. It runs in the rain.” She looks into the pot. “I’m bigger now,” says Shen Lian. “I’ve been bigger for some time.”",
      answers: [
        { label: "“Put fish on it. Where they won’t expect them.”", tone: "neutral", reply: "“Where won’t they?” says Shen Lian at once. You show her, more or less, in the air. “Across the FRONT of me?” She’s got it chalked on the slate before you’ve put your hand down: two of them, fat and golden, going at it nose to tail over the bodice. “They’ll have to look for them,” she says, standing back. “They’ll think, are those carp? And they’ll lean in. And I’ll say, ‘Good evening, Elder.’” She rubs her blue hands. “Oh, I’m going to have such a nice time.”" },
        { label: "“Two cranes. Going home.”", tone: "righteous", reply: "She doesn’t say anything clever. “There used to be cranes on that river,” says Shen Lian presently. “In the autumn. He’d stop the whole yard to look at them. They’d be standing there, a dozen men, with their arms in the air and the dye running down.” She draws one on the slate, quickly, and badly; and then another one, a bit lower down, behind. She gives that one shorter legs. “She’s got to keep up,” she explains, and wipes her nose, and leaves a blue streak right across." },
        { label: "“Low at the neck. You’ve earned it.”", tone: "demon", reply: "“It’s a FAMILY festival, child.” “They’ve got families because of necks.” She gives a yelp of laughter, and claps a hand to her chest, and there’s a perfect blue palm print there for the rest of the week. “He’d have gone purple,” says Shen Lian. “My old dad. He did everything up to the chin.” She thinks. “No, he wouldn’t. He’d have said, ‘Well, Lian, if you’ve got the goods.’ He was in trade.” She rubs a line off the slate, and draws it again about an inch further down." },
      ],
      needs: [
        { kind: "herb", key: "goldmillet", qty: 4, use: "The vat’s alive, and it wants its porridge" },
        { kind: "resource", key: "ravine_oak", qty: 8, use: "Burnt to ash. It likes a bitter drop" },
        { kind: "resource", key: "glowcap", qty: 10, use: "The yellow, to go over the blue" },
      ],
      bring: "Feed the vat",
      made: [
        "Once for the blue, once for the yellow. She does it all by hand, up to the shoulder, talking to it. It comes up out of the second bath no colour whatever; and the air gets to it, and it turns, from the top down, like a hill when the sun comes out. Neither of you says a word. She hangs it at the front, on the street side.\n\nOn festival night she comes down through the lanterns with her hair up, and a jade flower swinging at her waist, in a green that makes everybody else look as if they’d been washed too often. It’s lined with red like wine. “Are those CARP, Physician Shen?” says the Law Elder. He bends down to see. “Good evening, Elder,” says Shen Lian. She’s been counting. “That’s nine,” she tells you out of the corner of her mouth. “And two of them have gone back for their spectacles.”",
        "Once for the blue, once for the yellow. She does it all by hand, up to the shoulder, talking to it. It comes up out of the second bath no colour whatever; and the air gets to it, and it turns, from the top down, like a hill when the sun comes out. Neither of you says a word.\n\nOn festival night she comes down through the lanterns with her hair up, and a jade flower at her waist, in a green that makes everybody else look as if they’d been washed too often. Low on the sleeve there are two white cranes flying, a long one and a short one. There’s an old man going by with a tray of cakes. He stops. He takes the edge of it between his finger and thumb, as they do in the trade, and turns it over. “Who did you that?” he says. “That’s proper.” “I did,” says Shen Lian. She has to say it twice.",
        "Once for the blue, once for the yellow. She does it all by hand, up to the shoulder, talking to it. It comes up out of the second bath no colour whatever; and the air gets to it, and it turns, from the top down, like a hill when the sun comes out. Neither of you says a word.\n\nOn festival night she comes down through the lanterns with her hair up, and a jade flower at her waist, in a green that makes everybody else look as if they’d been washed too often. It’s lined with red like wine, and it’s square at the neck, and a good inch lower than anything the town has been used to. Three men walk into the fountain. Shen Lian holds up her lantern to see that they’re all right. It isn’t necessarily why she’s holding it just there. “Well, Dad,” she says, to nobody that you can see. “What do they say? Is it straight?”",
      ],
      thanks: [
        { label: "“It’s raining. Come and stand in it.”", tone: "righteous", reply: "It’s been spitting since the drums. She goes out from under the awning, into the middle of the square, and holds her arms away from her sides. Everybody else is running for the doorways. You both stand there, getting wet. After a bit she turns up one wrist and shows it to you, under the lantern. It’s clean. It’s only her wrist, with the rain on it. “Not a drop,” says Shen Lian. There’s water running down her face. “Not a DROP, child. Look at that. It’s fast.”" },
        { label: "Look round at the crowd. “They’re jealous.”", tone: "neutral", reply: "“Are they?” She can’t help it, she looks. There’s a whole street of them, all along the stalls, in their reds and their good blues; and they do, they turn, one after another, like people who’ve smelled bread. “He used to stand across the road,” says Shen Lian. “When it was hung out. He’d pretend to be buying a radish.” She takes you by the elbow. She walks you over to the vegetable man, on the far side, where one can see the shop front from, and she buys a radish.", later: "I wore the green to breakfast. Then I thought that it might get egg on it, so I took it off. And then I thought, what for? There’s egg on it, child." },
        { label: "“Turn round. I’m not done looking.”", tone: "demon", reply: "“At my age,” says Shen Lian. But she’s turning. She does it without any hurry, one hand on her hip, with the lantern out to the side, and the red comes up from under the green and goes round after her. Somebody drops a tray. She gets back to the front and finds that you’re where she left you. “Well?” she says. “What’s the diagnosis?” You tell her that you’d like to keep her in for observation. It’s the only time you’ve ever seen her lose hold of a lantern." },
      ],
      look: "festival",
    },
    {
      id: "shenlian_vf_stool",
      title: "A stool with a short leg",
      glyph: "凳",
      ask: "What are you doing to that stool?",
      asked: "“Mending it,” says Shen Lian, sawing. It’s a lovely new stool. Your own carpenters made it, it’s as level as a pond; and she’s got it upside down between her knees, and she’s taking an inch off one leg.\n\n“The old one gave out on Tuesday, under a butcher,” she says. “It had a short leg. It’d had it for years. You sat down, and it went *tock*. And you’d be so busy with not going over, child, that when I asked you what the matter was you’d TELL me.” She blows the dust off the saw. “This one’s perfect. I’ve had it for a week. I’ve had eleven sore throats, a wrist, and a ‘nothing really’. Nobody’s cried since Tuesday.” She sits back and glares at it. It’s split, right up to the seat. “I can’t get the wood to forgive me,” she says.",
      answers: [
        { label: "“How short was it?”", tone: "neutral", reply: "She shuts one eye, and thinks, and puts out a finger and thumb. Then she looks at your hand instead. She goes through the fingers one by one. “That,” says Shen Lian. “That one. The width of that, just by the knuckle.” She’s inked a line round it. “Less than that, and they’d only think it was the floor. More, and it’s an accident, I’d have to bandage them.” She doesn’t give the finger back immediately. “Keep it by,” she says. “I’ll want to measure.”" },
        { label: "“Make two. One rocks, one doesn’t.”", tone: "righteous", reply: "“What’d the other one be for?” For afterwards, you say. When they’ve said it. They can’t very well go on rocking. Shen Lian puts down the saw. “I always just gave them a rag, and sent them home,” she says. “They’d get up, all pink, and say, ‘I don’t know what came over me.’ And out they’d go, in the wind, with nothing on it.” She pulls the perfect stool over by its perfect leg, and pats it on the seat. “You’re not sacked,” she tells it." },
        { label: "“Finish it. I’ll sit on it first.”", tone: "demon", reply: "“You? You’d sit on a volcano and tell me that it was a pleasant evening.” “Then it’ll be a proper test.” She looks at you over the saw. She’s not laughing, for once. “It works, you know,” says Shen Lian. “I’ve had generals on it. I had a tax inspector who hadn’t been spoken to since his wedding. I’d not be able to stop listening, child, just because it was you.” You say that you know that. “Hm,” she says. She marks the leg very carefully, twice." },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 6, use: "It smells of somewhere you’d been happy" },
        { kind: "resource", key: "ravine_lichen", qty: 8, use: "Stuffing. It mustn’t be TOO hard on them" },
      ],
      bring: "Try it for wobble",
      made: [
        "She measures it off against your finger, and you do the sawing. *Tock*, it says, on the flags; and it’s a friendly sort of a noise, like someone clearing his throat.\n\nThe first one in is the big constable from the market. “It’s only a cough,” he says, and sits. *Tock.* His eyes go wide. “It’s when I lie down,” he says, holding on. *Tock.* “It isn’t so bad if I leave the lamp in. I do leave it in.” *Tock.* “It’s only that I don’t like the dark, missus, I never have, and I’m on NIGHTS.” He’s stopped dead. He looks like a man who’s seen a purse fall out of his own pocket. Shen Lian writes it down without so much as an eyebrow. She gives him a bottle for the cough. She gives him a very small brass lamp. “Three times a day,” she says, “and all night.”",
        "You make the pair of them, and she stands them side by side. *Tock*, says the one. The other one says nothing.\n\nThere’s a queue by noon. It goes just as she’d said: they sit, they rock, and out it comes, and there they are, all pink, with their hands over their mouths. “Now over here,” says Shen Lian. And they get up and move across, and sit down on the one that’s level; and you see it go right through them, down to the boots. Nobody hurries them. Last of all there’s a tiny old widow with a basket. She rocks for an hour, *tock*, *tock*, looking straight in front of her. Then she picks up her basket, and she moves herself to the other. “I never told you anything,” she says after a while. “No, dear,” says Shen Lian. “You told the stool.”",
        "She shuts the hall door, and turns the lamp down. You sit. *Tock*, it says.\n\n“And what seems to be the trouble?” says Shen Lian. Nothing much, you tell her. *Tock.* You don’t sleep a great deal. *Tock.* You put a hand out to steady yourself, and hear somebody remark, in your own voice, that whenever you go into a room you count the doors. You’ve done it in here. There are three. You count who’s in it, and then you work out which of them you’d be able to get to. *Tock.* You always know that it won’t be everyone. She isn’t writing. “How long for?” she says. Since before she knew you. Since before anybody did. She stretches out one flat old shoe, and puts it under the short leg; and the stool stops. “There,” says Shen Lian. “I’ve got it. You can let go.”",
      ],
      thanks: [
        { label: "“Now you sit on it.”", tone: "righteous", reply: "“I know how it works,” she says, sitting. “You can’t fool a...” *Tock.* “I’m a hundred and forty,” says Shen Lian. *Tock.* “And I’ve got to go in there tomorrow, and teach that skinny boy, and he’s going to be right again.” *Tock.* “And I LIKE it, child, I like it so much that I wake up early.” Her eyes have grown quite round. “Oh, that’s GOOD,” she says. “That’s a beauty. Get me off it, quick, before I tell you about your ears.”" },
        { label: "Pick up the bit you sawed off.", tone: "neutral", reply: "It’s a neat little cheese of camphor, about an inch across. You’d been going to throw it on the fire. “You give me that,” says Shen Lian. She turns it over, and rubs the saw-marks smooth with her thumb. Then she drops it in your pocket and does up the button. “That’s the other half of the prescription,” she tells you. “It’s for when you’ve got to be level. You just put your hand on it. Nobody’ll know.” It makes everything you own smell of a cupboard in somebody’s house." },
        { label: "“Send one to the Council of Elders.”", tone: "demon", reply: "You send six, with your compliments. They’re very handsome; everybody says so. *Tock*, goes the first morning’s business. By the noon bell the Law Elder has owned up about the pears. The Treasurer would like it known that he’s in love. Two of them who’ve been feuding since the old roof came down are holding hands across the minutes, and there’s a motion before the house that nobody really likes the anthem. “I ought to be struck off,” says Shen Lian, up in the gallery, behind a pillar, stuffing her sleeve in her mouth.", later: "They want to keep the stools! They’ve put a carpet under them, so that they’ll be quieter. The minutes are up to four volumes, child. I’m having them bound." },
      ],
    },
  ],
  enough: [
    "That’s the lot, child. I’m out. A hundred and forty years, and you’ve scraped the pot. Come and make something with me instead.",
    "I’ve talked my throat dry. Let’s go somewhere, and look at people, and guess what’s wrong with them.",
    "No more questions. Doctor’s orders. You may stay, though, I haven’t given any orders about that.",
  ],
  bye: ["Off you go. Eat something green.", "Mind that puddle. It’s grown.", "Go on, little Sovereign. I’ll be walking behind.", "Come back soon, child. That’s a prescription."],
};
