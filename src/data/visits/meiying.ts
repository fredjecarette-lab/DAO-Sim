import type { VisitWords } from "./types";

// Mei Ying when you go to her: she’s arranged herself, she’s heard you on the stairs, and something of yours is already up her sleeve.
const ROOMS = { art: "halls/jade_pavilion_3", name: "Her rooms, window open" };

export const VISIT_MEIYING: VisitWords = {
  id: "meiying",
  home: ROOMS,
  hello: {
    morning: [
      "Is it morning? How disgusting. Come in, darling, and shut it out.",
      "Don’t look, I’ve only got one eyebrow on! ...You looked. Well, which do you prefer?",
      "I’ve been up for hours, little villain. *There’s a pillow crease all down one side of her face.*",
    ],
    day: [
      "There you are! I’d arranged myself on this couch at noon, and my leg’s gone to sleep.",
      "Darling liar. You came up the stairs two at a time. I counted. I’m insufferable about it.",
      "Sit anywhere. Not there, that’s stolen. Nor there. *She moves her skirts.* Here’s honest.",
      "What a lovely surprise! *There are two cups out, and yours is poured.*",
    ],
    night: [
      "Come in, come in, you’re letting the dark out.",
      "I was just going to burgle you. And here you are, delivered! It takes all the skill out of it.",
      "Mind the third board, sweet one. It tells on people.",
    ],
  },
  back: ["Did you forget something? *She has it behind her back.* I can’t think what.", "Twice! I shall be talked about. I’ll see to it personally."],
  scenes: [
    {
      id: "meiying_vs_you",
      place: { art: "halls/scripture_tower_3", name: "Your own study" },
      hour: "day",
      find: "You’re already there. You’re behind the desk with your chin on your hand, listening to Elder Fang on the subject of drains, and you’re doing it a good deal better than you do. You’re nodding. You’ve taken notes. “And *how* did that make you feel?” you’re asking him, in your own voice, and Elder Fang says, brokenly, that nobody has ever asked. Then he turns round, and there you are in the doorway as well. He looks from the one to the other. Behind the desk, you see yourself go slightly pink. A very small tuft of russet is sticking out from under your robe. You watch yourself sit on it.",
      answers: [
        {
          label: "“Please don’t stop. I’m learning a lot.”",
          tone: "righteous",
          reply: "You draw up a stool. You sit through forty minutes about drains, and you’re wonderful. You remember his wife’s name. You ask about her hip. When he’s gone, walking like a man of thirty, she comes undone at the desk, all at once, like a bow: ears, hair, a guilty fox in a coat that’s much too long for her. “I only came in to steal the paperweight,” says Mei Ying. “And he knocked! And he’d got a little drawing!” She’s smoothing it out on the blotter. “You’re quite nice, you know,” she says to the drawing, “from in here. I’d always wondered.”",
          later: "Elder Fang’s bowing to you differently, have you noticed? I’m so sorry, darling. I’ve made you kind. You’ll simply have to keep it up.",
        },
        {
          label: "“Darling! You’re in my chair, sweet one.”",
          tone: "neutral",
          reply: "You purr it. You put one hand on your hip. There’s an awful silence. Behind the desk your own eyebrows have gone up into your own hair. “*Mei Ying*,” you hear yourself say, coldly, “I’m working.” So you go and sit on the edge of the desk, and cross your legs, and you steal the paperweight, slowly, in front of everybody. Elder Fang thinks he’d better come back. The door’s hardly shut when she’s got both hands over her face. It’s still your face. “Is that what I DO?” she wails through it. “With the *hip*?” You do the hip again. She falls off your chair.",
          later: "I’ve been practising not doing the hip. I can’t walk, darling. It turns out that it’s holding me up.",
        },
        {
          label: "Back out, and shut the door quietly.",
          tone: "demon",
          reply: "You take the afternoon. You have a bath. You eat a peach on a wall. Along towards six you stroll back by way of the garden, and look in at the window; and you’re still there. The elders have found out that you’re listening. There’s a queue down the stairs. There’s a man with a map. You see yourself look up over the heads of them all, haggard, ink to the elbow, and meet your own eye through the glass. *Help,* you mouth. You finish the peach. You raise a hand to her, exactly as you do it when you’re leaving other people to get on with things.",
          later: "Nine hours! There was a man about HEDGES! I’ll never be you again, not for diamonds. *She’s brought you something on a tray, and she’s cut it up.*",
        },
      ],
    },
    {
      id: "meiying_vs_cats",
      place: { art: "halls/jade_pavilion_4", name: "The pavilion roof" },
      hour: "night",
      find: "There’s a noise on the roof like a hinge with a grievance. You go up by the drainpipe. The moon’s out, and there are fourteen cats sitting in a ring on the tiles. In the middle of the ring, very upright, with her skirts tucked round her ankles, sits Mei Ying. “Thank heaven,” she says, without moving her lips. “I’m on trial.” It’s about a herring. A large ginger tom with one eye appears to be the bench. He says something long, and all the heads turn to look at her. “I can’t get round them,” she hisses. “They don’t listen to a word I say, darling. They only look at what I *did*. Be a lamb. Defend me.”",
      answers: [
        {
          label: "Plead guilty. Offer to pay it back.",
          tone: "righteous",
          reply: "“GUILTY?” says Mei Ying. You address the bench. You say that it was a herring, that it was somebody’s, and that the prisoner is sorry; and you look at her until she is. It’s hushed. The ginger tom confers with a tabby. The sentence, she translates for you, in a small voice, is one herring, fresh, on this roof, each new moon, delivered in person, *and she’s to stay and eat with them.* “All night?” she says to the tom. He shuts his eye. They’re already moving up. A thin grey one has walked into the ring and sat down against her hip, as if it had been waiting for the formalities to be over.",
          later: "I took my herring up, sweet one. I’m on first terms with all of them. The ginger’s called something that means “Wednesday”. Nobody there wants me to be charming. I fell asleep.",
        },
        {
          label: "Call the herring’s character into question.",
          tone: "neutral",
          reply: "Who left it there, you’d like to know? On a sill? With the moon on it? You ask the court whether it has ever, itself, been spoken to by a herring. There’s a stir at the back. A black kitten’s made to leave. You sum up for a quarter of an hour, and you don’t speak cat; it doesn’t seem to have mattered. The tom looks at you for a long, long time with his one eye. Then he puts out a foot, and slowly pushes a tile off the roof. *Crash.* “Not proven,” breathes Mei Ying. She’s got you by the sleeve. “Oh, that was *filthy*. Do some more.”",
          later: "They’re asking for you, darling. The cats. There’s a tabby with a chicken, and it looks very black against her. She can pay in mice.",
        },
        {
          label: "Sit down by the judge. Produce a herring.",
          tone: "demon",
          reply: "You’d picked it up in the kitchen on the way by; you’d thought that you might be peckish. You set it on the tiles, between the judge and yourself, and admire the view. Fourteen noses move. The prisoner’s moves too. The ginger tom gazes out over the valley like a cat who’s never been bought in his life. He yawns. In the course of the yawn his paw comes down on the fish. “*Case dismissed*,” whispers Mei Ying. She’s looking at you as other women look at sunsets. “You had that on you. You came up a drainpipe, in the dark, with a bribe on you, and you didn’t even know what for.”",
          later: "That ginger’s got a cousin on the magistrates’ wall in Qingyun. I’m only saying. He’s also fond of herring.",
        },
      ],
    },
    {
      id: "meiying_vs_tears",
      place: { art: "cities/moonwell_ghost_market", name: "Moonwell, the cheap end" },
      find: "Someone plucks at you from a doorway. It’s a fat little widow in a brown shawl, and she’s shaking with rage. “Look,” says the widow, in Mei Ying’s voice. “Look at THAT.” There’s a stall under a lamp, with a thin young man behind it, and rows and rows of tiny bottles. GENUINE TEARS, it says on the card, OF THE FOX MEI YING, RUIN OF THE SOUTH. *Shed for love. Good for warts.* You say it’s monstrous. You say that you’ll have him shut down. “Shut DOWN?” says the widow. She’s got nails in your arm. “I don’t mind him selling them! Read the *price*, darling! It’s two coppers! It’s three for FIVE!”",
      answers: [
        {
          label: "Ask the boy who makes them.",
          tone: "righteous",
          reply: "He does. It’s salt and water. He’s got a sister to keep, and he cries into the first one of every batch, he tells you, so as it shouldn’t be a lie. He’s nineteen, with a neck like a heron’s. “What do you cry about?” asks the widow, gruffly. He thinks. He says that mostly he imagines what it must be like for the fox. The widow’s got something in her throat. She wants to know if he’s got a bottle about him that’s empty. She turns her back. “There,” says the widow, and slaps it on the counter. “That’s a good one. Don’t you *dare* let that go for two.”",
          later: "That boy never sold it. My bottle. He’s got it up on the shelf, with a card. “Not For Sale.” I went as a duchess, and offered him forty taels, and he told me to hop it.",
        },
        {
          label: "Climb on a box, and sell them yourself.",
          tone: "neutral",
          reply: "“Warts?” you cry. “WARTS? Madam, an emperor drowned himself for one of these!” You’ve a crowd in no time. You tell them about the seven dukes. You tell them about the bridge at Silk Water, that just gave way with longing as she crossed. The widow has pushed through to the front. “I heard she’d a crooked tooth!” she bawls up at you. “She has,” you tell the crowd. “There’s a man in the north who went blind trying to describe it.” It comes out rather more quietly than you’d meant. They’re up to nine taels a bottle. The widow has stopped heckling. She’s gone and bought one.",
          later: "I’ve still got my bottle of me. It’s by the bed. It did nothing for warts, darling, but I took it out last night and read the label in your voice.",
        },
        {
          label: "“Make her cry fresh. Charge a tael.”",
          tone: "demon",
          reply: "“What, HERE?” says the widow; but she’s already patting her bun. The shawl slides down. There’s a gasp along the whole row, then, as if somebody had opened a furnace. She stands under that greasy lamp in violet silk with her nine tails out, and lets her lip tremble. One tear gathers. It hangs. A pie-man’s sobbing into his hat. The boy catches it in a bottle with both hands, and they nearly have the stall over. “Two taels,” you say. “Three.” She does eleven, and never smudges. “What were you thinking of?” you ask her, on the way home. She counts her half. “The *price*, darling,” says Mei Ying. “Three for five.”",
        },
      ],
    },
    {
      id: "meiying_vs_cold",
      place: ROOMS,
      hour: "day",
      find: "“Go away,” says a thick voice from inside the quilts. “I’b *hideous*.” There’s a red nose in there, and two ears lying flat. Mei Ying has a cold. She raises a hand for silence. Her eyes water. She fights it. “Ah,” says Mei Ying, “ah, ah...” and there’s a puff of violet smoke, and an elderly abbot’s sitting up in her bed, with a handkerchief, looking appalled. “It keeps HAPPEDIG,” says the abbot. He sneezes, and he’s a flower girl. She sneezes, and she’s a very old admiral. “I’ve been forty people sidce breakfast! I was a *goose*, darling! I cad’t get BACK!” The admiral’s chin is wobbling.",
      answers: [
        {
          label: "Wrap up the admiral. Fetch soup.",
          tone: "righteous",
          reply: "You tuck him in to the whiskers. You feed soup to an admiral, and to two sisters from the opera, and to a tax farmer; you hold a basin of steam for a girl with a squint and beautiful eyes, and you say to her, as you’ve said to all of them, “Blow.” By dusk they’re coming further apart. Someone hot and heavy goes to sleep on your arm. You don’t look to see who. When the lamp’s lit it’s a fox, no more and no less, with a scar and a dreadful nose. She opens one eye. “You were so dice to the tax farmer,” says Mei Ying.",
          later: "I’m well, I’m well, I’m beautiful! Did you know you say “there we are” when you do up a blanket? You said it to every single one of me.",
        },
        {
          label: "Bet her on who’s coming next.",
          tone: "neutral",
          reply: "“Another abbot,” you say. “Or somebody with a hat.” “It isd’t FUDDY,” says the admiral; and then, sulkily, “What stakes?” You play for sugared plums. She’s a hangman; you’d said a cook, and she lets you have it, on the hands. She’s a bride. She is, for one glorious moment, half of a horse. You’re weeping. She’s got her fists in your collar, and she’s whooping, and it’s a stout old judge who’s doing it. Then there’s an enormous one that puts the lamp out. You relight it. It’s you. You look at each other, nose to nose. “Oh, darling,” says your own face, hoarse with pity. “You look *awful*.”",
          later: "You owe me nineteen sugared plums. I’ve kept the list. “Half a horse” was double.",
        },
        {
          label: "Uncork the pepper.",
          tone: "demon",
          reply: "“Dod’t you dare,” says the admiral. You shake it out along the quilt as a man might sow a field. It’s magnificent. They go by like a town running for a ferry: beards, bosoms, a set of twins, a nun, some kind of heron; and at the far end of it she shoots bolt upright, one ear inside out, in nobody’s nightshirt but her own. She feels her face. She breathes in, through her nose. It works. “I’m BACK!” cries Mei Ying. She looks at the pepper, and she looks at you. Then you’re down on your back among the bolsters with a fox on your chest. “Now *you* do it,” she says.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "meiying_v_cradle",
      ask: "What’s the worst thing you ever stole?",
      line: "A duke. By MISTAKE! It was a gold cradle, darling, all over seahorses, and I’d got it on my back and gone three roofs before it gurgled. I looked in. He looked out. He’d got hold of my nose. I’d never been so thoroughly caught in my life.",
      replies: [
        { say: "What did you do with him?", back: "I changed him! He was WET. And he wanted his bottle, so I’d to steal a goat, and he liked the goat. We were back by dawn. I’d tucked him in. And I got right out to the gatehouse, and thought, his bear! *She spreads her hands.* I went back over a wall with sixty archers on it, with a bear.", later: "I went and looked in on my duke. He’s seventy-eight. He’s enormous. He’s got a little gold goat on his belt, darling, and he told me that he’s no idea why." },
        { say: "And the cradle?", back: "I left it! I couldn’t, not once I’d seen it used. *She’s very much annoyed about this, still.* It’s ruined cradles for me altogether. I did one in the south, a hundred years after, pure pearl. I tiptoed up to it, and I looked in first. It was full of onions." },
      ],
    },
    {
      id: "meiying_v_present",
      ask: "You said that you’d a present for me.",
      line: "I’ve GIVEN it to you! I’ve given it to you four times. I put it right into your hand on Monday. *She goes red. She feels up her left sleeve, and it’s there; it’s in blue paper, a bit worn at the corners.* It’s my fingers. I let go of a thing and they simply go back for it.",
      replies: [
        { say: "Try it again. I’ll hold on.", back: "Ready? *She puts it on your palm. You close your hand on it. The two of you look down at your fist with great satisfaction.* There! That’s all there is to it! I’m generous! *You open your hand. There’s a walnut.* ...Oh, for heaven’s SAKE." },
        { say: "What’s in it?", back: "I’m not telling you. It took me a month. I had to buy it, darling, from a shop. I stood in a QUEUE. *She turns it over, and tightens the string.* He asked if it was for somebody special, and I said it was for my aunt. And I’ve been cross with myself ever since. You’re nothing like my aunt.", later: "I went back to that shop, about your present. I told him I’d fibbed. I said, “It wasn’t for my aunt.” He said, “No, madam. We’d a bet on.”" },
      ],
    },
    {
      id: "meiying_v_present2",
      after: "meiying_v_present",
      ask: "I’ve had an idea about that present.",
      line: "*It’s in blue paper, on the table between you. She’s sitting on both her hands.* I’ve tried everything. I tried posting it. I robbed the POST, darling. I tied it to a dog. I was halfway back over the fields with it before I’d noticed. What’s your idea? Be quick, my wrist’s itching.",
      replies: [
        { say: "Turn round. I’ll steal it from you.", back: "Steal it. From ME? *But she’s turned round. Her ears are flat back, following you. You take your time. The paper crackles once.* I heard nothing. *It’s a whisper.* Oh, that was beautifully done. I never felt a thing. *When she looks, you’ve got it open: it’s a comb, plain horn, with a fox’s tail for a handle.* It’s for the back. Where you can’t reach.", later: "You’ve been using the comb. I can tell. It’s lying quite straight, at the back. *She checks it with her fingers. It takes some time.*" },
        { say: "Give it to me every day, then.", back: "Every... *She works it out. It dawns on her like a jewel shop with its door open.* I’d get to see your face, and have it BACK. And then see it again tomorrow. *It’s in your hand; it isn’t; it’s in your hand.* Happy birthday, darling liar! Oh, I’m so good at this. I’m the most generous woman alive." },
      ],
    },
    {
      id: "meiying_v_face",
      ask: "What’s the finest face you ever saw?",
      line: "Granny Ru. She sold turnips at Reed Fork. Seventy-three! She’d a face like a dropped pie, sweet one, and I’ve been trying to do it for sixty years. Beauties are nothing. It’s all the one nose. But RU! There’s a thing she did with her chin when she gave short change.",
      replies: [
        { say: "Go on. Do Granny Ru.", back: "*She shuts her eyes. It comes up slowly, out of the smoke: the great brown slab of it, the hairs, an eye like a wet stone. You feel you ought to buy something.* Is it there? *It’s a voice like a gate.* It isn’t. It’s the nostrils. She’d look at you out of them. *It folds up, and Mei Ying’s sitting there, sighing.* Nobody could do her but Ru.", later: "I GOT it! The nostrils! It isn’t the nose at all, darling, it’s in the knees! She was standing on a box! I did her at breakfast, and the cook gave me her purse." },
        { say: "And whose is the dullest?", back: "Mine, at a party. *She pulls it on to show you, perfect, like a plate.* There isn’t anything to hang on to. I had a sculptor walk straight past it to do the lamp. *It slips a bit round the jaw, where the scar is. She lets it.* He’d have liked that. I ought to have let him see that." },
      ],
    },
    {
      id: "meiying_v_smell",
      ask: "What do I smell of? To a fox?",
      line: "Stand still. *She does it at your collar, with her eyes shut, not touching; you can feel it all down your neck.* Ink. Cold iron. That soap, which you tell everyone is a gift. Somebody’s dog. And right down underneath... it’s like a cellar, where they’ve had a very great wine, and it’s been drunk. A long time ago.",
      replies: [
        { say: "Is it a sad smell?", back: "It was. *She has another try, a bit lower.* When I came it was only the cellar. I used to go round you by the other wall. Now there’s bread down there. And someone’s left a lamp on, and there’s cat. *She’s still got her nose in your collar, and she shows no sign of being done.* I’d say that it’s been let.", later: "You’ve changed the soap! I came round the corner, and I nearly bit you. Change it back. I’d got you by heart." },
        { say: "And what does it do to you?", back: "To ME? Nothing whatever. *There’s a pause. Something soft has gone twice round your knee.* I’ve a very refined nose, it’s purely a question of... I can find you in the dark. Through two doors. I could find you at the bottom of the sea. It’s a great nuisance, darling, I’ve got things to do." },
      ],
    },
    {
      id: "meiying_v_liar",
      ask: "Who’s the best liar on this mountain?",
      line: "Besides us? Shu Yao. *She says it at once.* Oh, she’s a great artist. She’s got only the one, and she’s been polishing it for four hundred years. “I’m quite warm, thank you.” You’d swear to it in court. She’ll say it with frost on her eyelashes.",
      replies: [
        { say: "What do you do about it?", back: "I say, “Of course you are.” And I leave my shawl on her chair, and I make a great fuss, all over the house, about who’s stolen my shawl. *She examines her nails.* It’s forty-one shawls now. She’s never said. She’s taken to leaving out a cup, with the saucer on top, to keep it hot for the thief.", later: "I went by Shu Yao’s last night, and she’d got a shawl on. She saw me look. “I’m quite warm,” she says. And it was TRUE, darling. She’s ruined it. She’ll never tell it properly again." },
        { say: "And the worst?", back: "Tie Shan. *She has to put her cup down.* I asked him, had he seen who’d eaten my candied ginger? And he went the colour of a brick, and stood there, and in the end he said, “It was a bird.” I said, what sort? He said, “Big.” And then he offered to take its punishment." },
      ],
    },
    {
      id: "meiying_v_shoo",
      ask: "What was the first word you ever learned?",
      line: "“Shoo!” *She’s dignified about it.* I was very young. I’d go down to the houses, and all the doors would fly open, and they’d wave their arms, and they’d all call out, “Shoo! Shoo!” I thought, what charming people. I thought it meant good evening.",
      replies: [
        { say: "You didn’t say it back.", back: "To EVERYONE! For a year! I got my first face on, and my first shoes, and I went to a wedding; I swept up to the bride, and took both her hands, and I said, with my whole heart... *She’s got her sleeve against her mouth.* They were very nice about it. They thought that I was from the coast.", later: "Shoo, darling! *She drops you a curtsey, right down to the floor.* I’ve brought it back. I’ve got half the pavilion doing it." },
        { say: "When did you find out?", back: "There was a little boy. He said, “It means go away.” He was so sorry to tell me. He’d a bun, and he pulled it in two. *She’s picking at the braid on the cushion.* I said, “What’s the word for the other thing, then? For stop here?” And he couldn’t think of one. He just moved up." },
      ],
    },
    {
      id: "meiying_v_wife",
      ask: "Which face did you wear the longest?",
      line: "*She doesn’t purr.* Mistress Lan. Brown hair, big feet. She was a schoolmaster’s wife, at a place called Sedge Hill. I’d gone there for his inkstone. It was a very good inkstone. It was to be a week, darling. I was eleven years.",
      replies: [
        { say: "Did he ever know?", back: "There was an egg. Every night, out on the back step, in the blue saucer. He said it was for the cat. *She’s moving a ring round and round on her finger.* We hadn’t got a cat. I never said, “What cat?” And he never said. I’d go down in the dark, in my own fur, and eat it; and then I’d go up, and he’d move his feet over." },
        { say: "What became of Mistress Lan?", back: "She saw him buried. She’d black gloves. She gave the boys their books back. And I folded her up. I’ve never worn her since, not even to try the hair. *It’s a moment before she looks at you.* Nobody’s ever asked after her. She’d have liked you. She’d have said you wanted feeding.", later: "I got Mistress Lan out. Only to air. She’s kept beautifully. She still walks as if she’s got a bucket. I sat in the back of your school, and heard them do their tables." },
      ],
    },
    {
      id: "meiying_v_desk",
      ask: "Must you sit on my papers?",
      line: "Yes. *She’s on the grain returns. She crosses her ankles.* I’ve made a study of it, darling. You came in last night, and bowed to three duchesses, and then you sat down and gave a letter about gravel your WHOLE attention. Your eyes went dark. You turned it over. I thought, well. I know where I’m going to be tomorrow.",
      replies: [
        { say: "Turn over, then. I’ll read the back.", back: "*There’s a silence. She had a remark ready, and you’ve walked straight through it.* You’re not to say that sort of thing in the daytime, with the window open. *She’s fanning herself with the harvest.* It’s a very long document. It’s got clauses. You’d want to clear your afternoon.", later: "I’ve put myself in your tray. Under “Urgent”. *She has, too; there’s a violet garter in there, with a tag on it, and a space for you to sign.*" },
        { say: "That gravel was important.", back: "I’m sure that it was. I’ve read it. *She has got it from somewhere; she’s holding it out at arm’s length.* “Further to ours of the ninth.” Oh, it’s hot stuff, I’m blushing. *Then she’s peering at it.* He’s charging you for the same cart twice, sweet one. There. And there. *She’s moved over, so you can see. She hasn’t moved far.*" },
      ],
    },
    {
      id: "meiying_v_window",
      ask: "Why do you never use the door?",
      line: "Doors are for people who are expected. *She waves it off. Then she’s left with her hand in the air, and nothing in it.* You have to stand there, on a mat. You’ve knocked, and there’s that bit, before anybody comes. And they can look at you, and say no. A window’s never once said no to me.",
      replies: [
        { say: "I’d come to the door, if you knocked.", back: "You would, I suppose. You’d have ink on you. *She’s looking at the door, across the room, as you’d look at a horse that somebody’s told you is perfectly quiet.* What does one do with one’s face? While one’s waiting? Do you smile at the wood? I’d have to think about shoes." },
        { say: "I’ll leave the window on the latch.", back: "You always have. *It’s out before she’s looked at it.* You think that I don’t know? There’s a cushion on that sill. It wasn’t there in the spring. It’s the exact size of... It’s a very common size. *She arranges her skirts.* I’ll thank you not to be considerate at me when I’m trying to break in.", later: "There’s a saucer on your sill now as well. *She’s holding it. She’s eaten what was in it.* I’m not a robin, darling. But the walnuts were good." },
      ],
    },
    {
      id: "meiying_v_window2",
      after: "meiying_v_window",
      by: 0,
      ask: "Was that you who knocked last night?",
      line: "It might have been the wind. *She inspects the ceiling.* The wind might have put on its good shoes, and gone all the way round by the stairs. And knocked. And then it might have heard you get up, and heard you coming, and gone straight out through the landing window into a rhododendron.",
      replies: [
        { say: "I thought I heard a rhododendron.", back: "I was in it for an HOUR! You stood there, in the light, with your hair on end, looking both ways. You said, “Hello?” *She has got hold of your cuff.* You looked so ready to be pleased. It could have been anybody, darling, it could have been about drains. I’ll do it on Thursday. I’ll do it properly. Don’t come quickly.", later: "I did it! I knocked, and I STAYED! You opened it, and you said, “Oh, good.” I’ve been told that I’m a comet, and nobody ever said “Oh, good.”" },
        { say: "Come outside. I’ll knock for you.", back: "*You shut the door on her. You count to four, and you knock. You hear her on the other side, breathing; you hear her do something to her hair.* Who is it? *It’s a very small voice.* I’m not sure that I’m... Wait. Don’t go! *The door flies open.* Oh, that’s horrible! That’s WONDERFUL! Is it always like that? Do me again." },
      ],
    },
    {
      id: "meiying_v_parrot",
      ask: "What’s the best trick you ever did?",
      line: "It’s Tuesdays. *She looks round, to see who’s listening.* There’s an old lady in the Citadel, Lady Wei. She’s nearly blind. She’d a parrot for fifty years, and it died in the spring, and her maid came to me in tears. So on Tuesdays, darling, from two until four... I’m a parrot.",
      replies: [
        { say: "What do you say to her?", back: "“Who’s a wicked girl?” *It’s a screech, and it lifts you off your chair.* “Show us your ankles!” He’d been brought up on a barge. She laughs till she has to hold on to the table. I’ve played to six courts, and I never had notices like it. *She tosses her head.* And I get a grape.", later: "It was her birthday, my Lady Wei. I learned a hymn for it. She said, “Hush, you silly bird, you don’t know any hymns.” So I did her the barge one. All nine verses." },
        { say: "How long can you keep it up?", back: "They live to eighty, parrots. I went and looked. So there’s thirty years yet, if anyone asks. *She’s stroking the arm of the couch, the wrong way, and then smoothing it.* She tells me things. She puts the cloth over, at four, and she says, “Good night, my old love.” I just sit there, in the dark, for a bit. I’m always late home, Tuesdays." },
      ],
    },
  ],
  favours: [
    {
      id: "meiying_vf_goddess",
      title: "Wanted: one fox goddess",
      glyph: "狐",
      ask: "Why are you laughing at that notice?",
      asked: "She holds it out. She can’t speak. It’s come off a tree, and it’s been done by hand. *WANTED, for the Feast of the Fox at Heron Bend: a LADY to be the GODDESS. Must stand still. Must have own shoes. Girl who does it has mumps.*\n\n“That’s ME,” says Mei Ying at last. “Darling, that’s my village! Seventy years they left me eggs. I sulked for ten when they moved. I thought they’d simply...” She takes the notice back. She reads it over, with her thumb along the edge. “They took me with them,” she says. “They’ve been *doing* me. All this time, with somebody’s niece.” You can see her thinking it through. “I’d need a robe. I’d need one of those silly great crowns. What if I’m not what they want?”",
      answers: [
        { label: "“Tell them who you are.”", tone: "righteous", reply: "“Walk in and say it?” says Mei Ying. “With my own mouth?” She goes to the glass. “Good evening. I’m the goddess.” She tries it lower down. She tries it with a hand out. She does it one last time with no hands at all, quite fast, as you’d tell somebody that they’d dropped a glove; and that’s the one that turns her pink. “I couldn’t make it rain, you know,” she says to the glass. “I ought to tell them that as well.”" },
        { label: "“Then audition, like anybody else.”", tone: "neutral", reply: "Her mouth falls open. “AUDITION?” says Mei Ying. “For ME?” She’s up and pacing. She’s played empresses. She’s played a pagoda, once, in fog. It’s outrageous; it’s an insult; do you suppose there’ll be many others? By the time she has come round again she’s got her shoulders back and her chin at an angle. “How does one *stand*?” she says suddenly. “As a goddess? I never thought about it, at the time. I think I was mostly on a roof.”" },
        { label: "“Go. And give them a miracle.”", tone: "demon", reply: "“I only ever did the one,” says Mei Ying. “With the goats.” You tell her that it’s had time to grow. She taps the notice against her teeth, and slowly the smile comes, all the way out to the crooked one. “They’ll have the niece’s uncle behind a curtain,” she says, “with a tin tray, for thunder. Oh, the poor loves. They’ll have been making do with a TRAY.” She’s got your hand. “We’ll have a proper crown,” she tells you. “I want to be seen from the hen-house.”" },
      ],
      needs: [
        { kind: "resource", key: "copper_ore", qty: 9, use: "To gild. If it’s real gold I’ll steal it" },
        { kind: "resource", key: "river_pearl", qty: 6, use: "Tassels. They’ve got to sway when I’m humble" },
        { kind: "resource", key: "bellflower_root", qty: 8, use: "Lilac. The niece does it in mustard" },
      ],
      bring: "Lift on the crown",
      made: [
        "She tells the priest at the door. She says it plainly, in her lilac with the gold down it, with that enormous crown swaying on her head and nine tails packed in behind her. “I am she,” says Mei Ying. “I couldn’t do rain. I’m sorry about that.” “That’s it, dear,” says the priest. “That’s lovely. Keep that in.”\n\nNobody believes a word. They stand her up between the red pillars, and tell her not to scratch. They all come by with their eggs: brown ones, blue ones, one with a face on. Near the end there’s an old, old woman being carried in a chair. She doesn’t look at the crown. She leans forward and she sniffs. Then she puts an egg into Mei Ying’s hand, and shuts the fingers on it. “Gran’s gran said you’d bite,” says the old woman. “You took your *time*.”",
        "There are five others. There’s a baker’s girl called Dai. They’re made to walk up and down the hall and do “merciful”. Mei Ying does merciful so well that two of the judges confess to something. She comes second.\n\n“She’s very *good*,” the priest’s telling you kindly. “Only she’s a bit... It isn’t how we think of Her.” Dai’s got the ears, you see. You’ve never seen a goddess so angry. But then they try the crown on Dai, and it goes straight down over her nose, tassels and all. So on the night it’s Mei Ying between the red pillars, in the lilac and gold, with one hand on her breast and all nine tails up. She’s having to be prompted by a child under the altar. “*And I loved you*,” hisses Dai. “*And I loved you*,” says Mei Ying, “*all.*” It isn’t acting. She’s forgotten that there’s any more.",
        "They’ve got her standing between the red pillars, in the lilac, with gold up to her ears; and that crown’s so tall that they’ve had to take down a lamp. All nine tails are out. “How’s it done?” people are whispering. “Is it wires?” The uncle comes in with his tray. He gives it a bang.\n\nShe lets it die away. She lifts one finger. Outside in the dark there’s a cough, and somebody’s goat, in a light, true tenor, starts the evening hymn. Another takes the third above. They’re coming in from all over the hill. By the second verse there are sixty of them, and the whole of Heron Bend’s on its knees in the straw; all but the uncle, who’s wandered out to the yard with his tray. His grandad told him about the goats. He’d said it was the drink. “*You*,” he says, when he comes back in. He’s quite white. “Shh,” says the goddess.",
      ],
      thanks: [
        { label: "Peel her an egg.", tone: "righteous", reply: "They’ve given her two hundred and six. She has got them all round her on the steps of the shrine, with the crown on top of the basket, and her shoes off. You do it carefully, so that it comes away in one. She eats it with her eyes shut. “I used to think it was for the rain,” says Mei Ying, with her mouth full. “That they wanted something.” She has some yolk on her chin. “They told me that it’s only so I’d have had my supper.” She holds out her hand for the next." },
        { label: "“Did they pay you, goddess?”", tone: "neutral", reply: "“Four coppers and a bun!” She’s got it all tied up in her handkerchief. She’s earned it, she tells you; it’s the only money she has ever had that she didn’t have to run with. She has been offered next year. She’s been offered the *pageant*, darling, and there’s a part in it for a tall man with a gloomy face. “He’s the Drought,” says Mei Ying. “He’s vanquished. I get to put my foot on him.” The foot’s already in your lap. She’s thought about where." },
        { label: "Kneel. “I’ve a prayer, goddess.”", tone: "demon", reply: "You go down on one knee among the straw and eggshells, in front of that preposterous crown. But nobody’s ever been so quiet. The tassels have stopped. “What do you want?” says Mei Ying, and it’s hardly a voice at all. You tell her, low, so that it won’t get as far as the priest. The pearls start to shiver. “I can’t do rain,” she whispers. She’s taken you by both ears. “I can do *that*.” And she bends down to see to it, and she loses the crown, and it rolls all the way to the door." },
      ],
      look: "court",
    },
    {
      id: "meiying_vf_pocket",
      title: "A pocket in your coat",
      glyph: "袋",
      ask: "What are you doing to my coat?",
      asked: "She jumps. She’s got it across her knees with a needle in it, and she can’t sew; there’s blood on two of her fingers and a sort of knot.\n\n“I was going to surprise you,” says Mei Ying. She pushes the hair out of her eyes. “You lose things, darling. I put things in your sleeve. There was an acorn. There was a very good button, and half a joke. And you go and wave at some general, and out they fall.” She’s smoothing down the lining with the flat of her hand. “I’ve been in everybody’s pockets. All my life. I know what’s in a man by the time he’s said good evening. And it came to me the other night, I’ve never had one that I was *supposed* to be in.” She holds the coat out. She’s not looking at you. “It needn’t be big,” she says.",
      answers: [
        { label: "“Inside. On the left.”", tone: "righteous", reply: "She knows perfectly well what’s on the left. She puts her palm there to find the place. It stays rather longer than you’d need for a measurement. “It’s very *loud*,” says Mei Ying, frowning at it. “Does it always go on like that? One would never get to sleep.” She’s marked the spot with a bit of chalk. She has got the chalk on the wrong side of the cloth, and on your shirt, and there’s a small white cross over your heart for the remainder of the day." },
        { label: "“Where do you usually rob me?”", tone: "neutral", reply: "“Right side, low, on the stairs,” she answers instantly. “You always lead with the left foot, and it swings.” Then she hears herself. You’re both looking at the coat. There’s a worn place there, just the breadth of two fingers; you’d thought it was the scabbard. “How long?” you ask her. “Since the first *week*,” says Mei Ying. “I never took anything! I only put my hand in. It was snowing.” She’s gone to see to something at the window. “You run very warm,” she tells the curtain." },
        { label: "“Whatever goes in is mine. Forever.”", tone: "demon", reply: "“No returns?” says Mei Ying. None, you tell her. No swapping, no sleight of hand; if it goes in that pocket you’ll keep it till the stars drop off. She’s begun to purr, and she’s stopped. It’s a much bigger thing than an acorn. You can see her going through her drawers in her mind, all those lovely stolen things, and holding them up, and putting them down. “I’ll have to be careful what I put my hand on,” she says slowly. She’s looking at her hand." },
      ],
      needs: [
        { kind: "resource", key: "fog_hare_fur", qty: 4, use: "Lining. My hands are always cold, didn’t you know?" },
        { kind: "resource", key: "jade_shell", qty: 3, use: "One button. I like to have to undo something" },
        { kind: "resource", key: "bat_leather", qty: 2, use: "So it won’t jingle, or squeak on you" },
      ],
      bring: "Put on the coat",
      made: [
        "It’s inside, on the left. It’s grey fur, as soft as breath, with one green button. She’s sewn it herself, in the end, eleven times, and it’s as crooked as a dog’s leg, and you could hang a horse from it.\n\nThe first morning you undo it on the stairs, to see. There’s nothing there. There’s nothing on the second, either. On the third you’re out on the steps in a hard frost, with an embassy, and you feel someone come up close beside you. The button goes. A small, icy hand slides in and lies down flat. It doesn’t take anything. It hasn’t brought anything. She’s gazing straight in front of her, at the ambassador, with a face like carved jade. “*Do* go on,” she says to him. It’s there for the whole of the treaty. By the third clause it’s as warm as you are.",
        "It’s on the right, low, where the cloth was worn. It’s lined with grey fur and it’s shut with one green button. You’ve never known such a pocket. You find a chestnut in it, hot, on the way in to council. You put back a sugared almond. At noon there’s a note: *Too few.*\n\nBy the end of the week it’s a correspondence. You’ve had a snowdrop, a tooth (whose?), a rude drawing of the envoy, a live and very composed frog. You’ve sent a riddle, a blue glass bead, the frog. You’ve not once felt her do it. Then you come off the stairs one night, late, and go to undo it, and the button’s undone. There’s a hand in there, fast asleep. The remainder of her’s sitting on the bottom step, against the wall, in her best shoes, with her arm stretched up and her mouth open. She’d only meant to leave you the answer. It’s in her fist. It’s “an egg”.",
        "It’s under your arm, where nobody’d look, with grey fur inside, and one green button. She does it up. She undoes it. Then she can’t decide. She’s brought a ruby and taken it home. She’s brought an emperor’s signet, and a star map, and the second-best earrings. “It’s for EVER, darling,” she says. “I’m not made of evers.”\n\nIt goes on for nine days. On the tenth you wake at your desk with your cheek on a map, and the window’s swinging. The pocket’s buttoned. You can feel that there’s something in it, not very heavy. You take it to the lamp. It’s a blue saucer, a common one, with a chip out of the rim. It’s no use to anybody. It’s been wrapped in a clean handkerchief, about four times round, as you’d wrap a thing you had been carrying over roofs for a hundred years. There’s a card. It’s got one word on it. *Careful.*",
      ],
      thanks: [
        { label: "Button it up again. Keep the hand.", tone: "righteous", reply: "“That’s mine!” says Mei Ying. You point out where it is. She pulls, not very hard. You walk down to supper like that, and you’re obliged to take the stairs in step. She tells everybody you meet that she’s been arrested. She tells them it’s an outrage. At table you’ve one arm between the two of you for the soup; and when Elder Fang asks if you wouldn’t both be more comfortable, she looks at him as if he’d suggested a cold bath. “We’re perfectly miserable,” she says happily. “Pass the bread.”" },
        { label: "Slip something into her sleeve.", tone: "neutral", reply: "You’ve been practising on a coat on a hook. It’s two fingers, and look somewhere else. You ask her about the weather; you’re brushing off a thread. She goes on talking. She’s out of the door and a long way down the passage before you hear the heels stop. There’s quiet. Then there’s a shriek, and they’re coming back at a run. “I never FELT it!” cries Mei Ying. She’s got your acorn, the first one, held up in her fingers; she’s radiant. “Darling! I’ve been *robbed*! Backwards! Who taught you? Do it again, I’ll look at the ceiling!”" },
        { label: "“There’s room in here for you.”", tone: "demon", reply: "She measures the pocket with her eye. She measures you. “I could,” says Mei Ying. “If I breathed in.” There’s a puff of violet. The coat gives a sort of lurch, and all at once you’re wearing a good deal of fox, hot and solid, going round inside the lining like a cat in a bed. A nose comes out at your collar. It’s cold. “It’s heavenly in here,” it says beside your ear. “I’m never coming out. You’ll have to go to council like this.” You’ve council in ten minutes. You find that you’re doing up the buttons." },
      ],
    },
  ],
  enough: [
    "You’ve had everything I’ve got, darling liar, and two things I hadn’t. Let’s go and do something we’ll be sorry for.",
    "I’ve run out of stories. I could start on the true ones, but I’d need a drink. Come out for a walk.",
    "Hush now. Just sit there and be looked at. I’m stealing you a bit at a time. You won’t miss it.",
  ],
  bye: ["Go on, then. Check your pockets at the gate.", "Leave slowly. I like the back view.", "Shoo, darling. *It’s what she says to people she’s fond of.*", "You’ll be back. You’ve left your glove. *She’s wearing it.*"],
};
