import type { VisitWords } from "./types";

// Yan Ming when you go to her: the door’s open, the kettle’s on, and you will be handed something heavy before you have said good morning.
const FORGE = { art: "halls/artifact_forge_3", name: "Her forge" };
const MARKET = { art: "cities/qingyun_market", name: "The forge’s stall, market day" };

export const VISIT_YANMING: VisitWords = {
  id: "yanming",
  home: FORGE,
  hello: {
    morning: [
      "There he is! Hold this. No, both hands. Good morning! How did you sleep?",
      "You’re up with the sparrows! Come in, there’s porridge. It’s in the crucible. It’s a CLEAN crucible.",
      "Morning, love! Don’t sit on that! ...Ah. Well, it wasn’t very hot.",
    ],
    day: [
      "Sovereign! I was just talking about you! It was all lies, you’d have loved it!",
      "Shove that cat off and sit down. That’s not a cat. That’s somebody’s hat. Sit down anyway!",
      "I’ve got five minutes! I’ve had the same five minutes since breakfast, it’s a very good one.",
      "Oh, that’s cheered me up, that has. And I was cheerful to begin with!",
    ],
    night: [
      "Come in out of the dark, love. It’s only me and the coals, and they’ve heard all of mine.",
      "I should have shut up shop hours ago. I kept on thinking, he might walk by.",
      "Shh! The lads are asleep in the loft. *From overhead, several voices say that they aren’t.*",
    ],
  },
  back: ["Couldn’t keep away! It’s the smell, isn’t it? It’s hot iron and onions. Drives them wild.", "Back again? Did I put something in your pocket? I do that. Have a look."],
  scenes: [
    {
      id: "yanming_vs_voice",
      place: FORGE,
      hour: "day",
      find: "Something’s wrong. You’ve got as far as the forge door before you know what it is: you can hear the birds. The lads are standing in a row with their caps in their hands. At the big anvil Yan Ming opens her mouth as wide as a gate, and points at it, and what comes out is a tiny, dry squeak, like a mouse on a slate. She has shouted it clean away. She’s been told by the healer that she’s not to speak for three days. She’s got a lump of chalk, and she has already filled up one wall. In letters a foot high, it says, *I AM PERFECTLY ALL RIGHT.* She sees you, and flings out her arms.",
      answers: [
        {
          label: "Do her shouting for her.",
          tone: "righteous",
          reply: "She chalks, and you bellow. You’ve a decent voice; it has turned armies. “YOU CALL THAT A RIVET?” you roar, off the wall. “MY GRANNY’S GOT STRAIGHTER, and it’s just got a flower drawn here, I don’t know how you’d...” She does it for you, with both hands. “AND I’M VERY PROUD OF YOU,” you finish. The lads stand there blinking. By the end of the morning they’re hammering in time. She’s sitting on the slack tub with her chin on her fists, and tears of joy running down through the soot, listening to herself.",
          later: "It’s BACK! LISTEN TO THAT! I had to share it out between the lads, I’d so much saved up. They want to know when you’re coming to shout at them again.",
        },
        {
          label: "Pick up a hammer. Tap a question.",
          tone: "neutral",
          reply: "Tap, tap-tap? you say, on the edge of the anvil. Her eyebrows go right up. She looks round for the small hammer. *Tang,* says Yan Ming, *tang-a-tang-TANG*; and it’s so exactly how she’d have said it that one of the lads answers. You say something short about the weather. She disagrees, at length. Then for some reason it’s dinner time, and you’ve been told a long story about an abbot’s kettle without a single word in it, and you’d swear that you got the end. She lays the hammer down. She taps you on the chest, twice, quite softly, with one knuckle. You got that as well.",
          later: "Tang-a-tang-TANG! *She’s got her voice, she’s had it for days. She just likes to see you work it out.*",
        },
        {
          label: "“Then I’ll have the last word, for once.”",
          tone: "demon",
          reply: "She draws herself up. You take a stool, and you cross your legs, and for a quarter of an hour, without being interrupted, you tell Yan Ming what you think of the porridge. You move on to her singing. She’s scarlet. She’s swelling like a loaf. She turns to the wall, and writes, and breaks the chalk, and gets another, and she isn’t rubbing anything out. She’s numbering them. When you go she’s up to forty-one, and she’s on a ladder. The smallest of the lads sees you to the door. “It’s all the things she’s going to say to you on Thursday, sir,” he tells you. “I’d be out.”",
          later: "Number ONE! My porridge has never hurt ANYBODY! Number TWO! *She has brought the wall. She’s had the bricks taken out and put on a cart.*",
        },
      ],
    },
    {
      id: "yanming_vs_sword",
      place: FORGE,
      hour: "night",
      find: "The fire’s been let go down. Yan Ming is sitting on the floor against the anvil. There’s a bundle across her knees, long and narrow, done up in a bit of blanket, with a letter tied to the string. “That’s one of mine,” she says. She doesn’t laugh. “I’d know it through a door. I made it two winters back for a lad called Xiao Shi. He’d great big ears.” She smooths the blanket. “It’s come by the carrier. It’s come on its own, love. And they only send them back on their own if...” She has got her thumb on the knot. By the look of the coals it’s been there since supper.",
      answers: [
        {
          label: "Sit down by her. Read the letter.",
          tone: "righteous",
          reply: "She puts her hands over her ears, and then takes them off again. You hold the page to the coals. *Dear Mistress,* you read. *I am very sorry to send this. I have married a girl with a bakery.* There’s a sort of cough beside you. *It is no good for loaves, it goes right through the table. If it is not a bother, could it be made short, with teeth?* You turn over. *P.S. She likes the ears.* There’s no sound at all. Then Yan Ming’s forehead comes down on your shoulder like a dropped anvil, and it’s a while before you can tell which it is that she’s doing. It’s both.",
          later: "I’ve done Xiao Shi’s bread knife! It’s got teeth like a bad dog! He’s sent me a loaf by the carrier, with two great ears on it, in crust.",
        },
        {
          label: "Unwrap the sword first.",
          tone: "neutral",
          reply: "The blanket falls open. It’s all there: her mark, her fold, that blue along the edge. She holds it up, with her lips pressed together, looking for what’s got to be on it. She stops. She brings it up close to her nose. “That’s jam,” says Yan Ming. It’s plum. It’s right up to the hilt. There are crumbs under the guard, and somebody has wedged a bit of cork on the point. “He’s been spreading it with... it’s a WAR sword, that!” Her voice has cracked right across. She snatches up the letter then. He’s got a bakery. He’s got a wife. He wants to know if she could do him one with teeth.",
          later: "I left a bit of the jam on. On Xiao Shi’s sword. Up by the guard, where it doesn’t show. I just didn’t like to clean it all off.",
        },
        {
          label: "“You taught him to come home. Open it.”",
          tone: "demon",
          reply: "It’s the voice you use for generals. She has the string off before she’s had time to be frightened of it. She reads it by the coals, with her mouth moving. She goes right down to the end, and comes back up to the top. “A BAKERY!” It wakes the cow. “He’s married a BAKERY! And there’s me, sat here in the dark, burying him! He’s ALIVE, he’s got FLOUR on him, the great long-eared lump, I’ll knock his BLOCK off!” And she’s up and stamping round the anvil with a sword in one hand, and your sleeve in the other, and her face streaming. She tells the cow twice.",
        },
      ],
    },
    {
      id: "yanming_vs_stall",
      place: MARKET,
      hour: "day",
      find: "The forge has a stall on market days. There’s a board nailed up over it, in several different hands: *PLEASE DO NOT TALK TO THE MISTRESS ABOUT PRICES. SHE GIVES IT AWAY. THE LADS.* The lads have gone to find a pie. Yan Ming’s all alone behind the axes, and she’s sitting on her hands. On the other side of the counter a very old man in a very old hat is stroking a hatchet with one finger. “It’s lovely, is that,” he says wistfully. She makes a sound like a kettle. Then she sees you. “YOU!” she gasps. “Quick! Get round here! Be the shop! I promised them, love! I SWORE!”",
      answers: [
        {
          label: "“One copper. The hat’s a discount.”",
          tone: "righteous",
          reply: "“What does the hat take off?” says the old man cautiously. You look it over. You tell him that a hat like that would bring it down to a copper from any price you cared to name. He counts one out. It takes him some time to find it. Beneath the counter somebody’s boot is drumming on your ankle, and you gather that you’re doing well. By the time the lads get back there’s a queue as far as the pump, and everyone in it has borrowed a dreadful hat. “She never said a WORD,” you tell them truthfully. She’s lying behind the anvil-block with her apron stuffed in her mouth.",
          later: "They’ve put a new board up, love! ‘OR TO THE SOVEREIGN.’ It’s got your picture on, with a line through!",
        },
        {
          label: "Haggle with him properly.",
          tone: "neutral",
          reply: "“Forty,” you say. “Forty!” says the old man. He’s standing up straighter. “For THAT? I’ve shaved with better.” You tell him the elm in the handle was planted by a princess. He tells you that he knew the princess. It draws a crowd. He’s magnificent; he walks off twice; he brings in his dead wife and a flood. Finally you spit in your palms, and shake on six coppers and a jar of onions, and you’re both out of breath. “I’ve not had a morning like that since I was SEVENTY,” he says. Yan Ming hasn’t moved. She’s looking from one of you to the other. “So THAT’S what it’s for,” she says.",
        },
        {
          label: "Name a truly wicked price.",
          tone: "demon",
          reply: "“Three hundred,” you say coldly. The old man takes his finger off the hatchet. You hear Yan Ming suck in all the breath in the market. She can’t say it’s a copper. She swore. You watch it go round and round in her. Then she whips out her own purse, reaches over, and bangs it down in front of the old man. “You DROPPED that, Grandad!” roars Yan Ming. So he buys the hatchet. He buys it for three hundred, from you, with her money, and he leaves with it under his arm, walking on air. “There!” she says, trembling with triumph. “I never talked about PRICES!”",
          later: "I’ve got my own purse back out of the cash box! It was full of my own money! It’s the best day’s trade we’ve ever had, love. The lads can’t make head or tail of it.",
        },
      ],
    },
    {
      id: "yanming_vs_client",
      place: FORGE,
      find: "There’s a young man standing on a clean handkerchief in the middle of her floor. He’s in lilac. “It must be on FIRE,” he’s saying. “All along the blade. And it should howl. And I’d like it to have my name.” “On it?” says Yan Ming. “No, it should SAY it,” says Young Lord Qiu. She’s holding her pencil in both hands. She doesn’t dare to look at the lads. She has gone the most extraordinary colour from keeping her face straight; and just when she’s nearly got it back again she catches sight of you, over his shoulder, in the doorway. “Mmf,” says Yan Ming. She holds the order book up in front of her. It’s shaking.",
      answers: [
        {
          label: "“What do you need it for, my lord?”",
          tone: "righteous",
          reply: "He says that it’s for general wear. You wait. He looks down at his handkerchief. It comes out in a rush, then: there’s a girl, and the girl’s got a father, and the father’s a general, with a jaw. He’s to dine there on the ninth. “He’ll ask what I carry,” says Young Lord Qiu. “I write POEMS.” The order book has come down. Yan Ming isn’t laughing now. She’s got hold of his hand; she’s turning it to the light, and thumbing the ink-stain on the finger. “I’ll do you a pen, my duck,” she says. “In steel. And you put that down by your plate, and you look him right in the jaw.”",
          later: "Lord Qiu’s asked us to the wedding, love! The general picked that pen up, and he went quiet, and then he fetched out HIS poems! Forty years’ worth! They’re all about horses!",
        },
        {
          label: "“Would sir care to try the poker?”",
          tone: "neutral",
          reply: "You bring it from the fire on a cushion. It’s glowing to the handle. “It’s an heirloom,” you tell him. “It’s called Hot End.” Lord Qiu breathes in. He lifts it, and sweeps it round, and it hums, and there’s a line of light left hanging in the smoke. “Oh, I SAY,” he whispers. Behind you somebody has slid slowly down behind the bellows. He won’t have any other. He pays in gold. He’s halfway across the yard, holding it out in front of him with a look of bliss, when he turns. “When does it howl?” “When you sit on it,” says a strangled voice from the floor.",
          later: "Lord Qiu’s been in fourteen duels with that poker! He’s won the lot! Nobody will come NEAR him!",
        },
        {
          label: "Draw your own sword. Say nothing.",
          tone: "demon",
          reply: "It isn’t on fire. It doesn’t howl. It’s only that the hammers stop, one by one, and the coals draw in, and there’s a thin cold line across the middle of the room, and everybody is on one side of it. Young Lord Qiu looks at it for a time. “It’s very PLAIN,” he says at last, in a small voice. You put it away. He folds up his handkerchief. “I think,” he says, “that I’d just like a nice walking stick.” “Good lad,” says Yan Ming; and then, when he’s gone, she lets her breath out, and fans herself with the order book. “Well!” she says. “THAT’S not going back to work this morning.”",
        },
      ],
    },
  ],
  topics: [
    {
      id: "yanming_v_daft",
      ask: "What’s the daftest thing you’ve been asked to make?",
      line: "Oh, sit DOWN! There was a farmer, he’d been round every smith in the Wastes. He wanted the key to a lady’s heart. He’d drawn it! He’d put little teeth on it! And I looked at him, love, with his hat in his hands, and I thought, well. It’s only a key.",
      replies: [
        { say: "You made it?", back: "Brass, with a bow on! And he gave it to her, and she looked at it, and she went and tried it in the henhouse. *She can hardly speak.* It FITTED! I don’t know how! They’ve been wed nine years! They’ve got the key up over the bed, and the hens have never had a lock since!", later: "I had a letter from the henhouse lady! There’s a baby! They’ve called it Latch!" },
        { say: "Would you know mine if you drew it?", back: "Your heart? *She squints at you, one eye shut, with her thumb up, the way she’d size a door.* Oh, that’s not a key job. That’s one of them with a trick panel. You lean on the wrong bit, talking about something else, and you fall in. I’ve still got the bruise." },
      ],
    },
    {
      id: "yanming_v_small",
      ask: "What’s the smallest thing you ever made?",
      line: "A hinge! For a locket. It’s THIS big. *She shows you, and there’s nothing there.* I held my breath for two days. The lads walked about in their socks. I got the pin in, and I held it up to the light, and it was perfect. It moved! And then I sneezed.",
      replies: [
        { say: "Oh, Ming. You didn’t find it?", back: "We had the floor up! We’d a magnet on a string! There were nine of us on our hands and knees with candles, and I kept saying, “Nobody BREATHE.” *She wipes her eyes.* I made another. It’s a good one. But it’s not her. She’s out there, love, somewhere. Opening and shutting." },
        { say: "With those hands?", back: "I know! Look at them! They’re like two hams! *She turns them over, a bit shy of them.* But they go quiet, for little things. It’s big stuff that makes them shout. I think that they like it. I think all this time they’ve been wanting to be somebody’s who did embroidery.", later: "I tried embroidery. For the hands. I did a daisy! It weighs two pounds." },
      ],
    },
    {
      id: "yanming_v_small2",
      after: "yanming_v_small",
      ask: "Did that hinge ever turn up?",
      line: "I’ve got it HERE! *It’s in a pillbox, on a bit of velvet, and she’s made a tiny label.* It was in my eyebrow! And I check those every pour! Dugu Xue saw it. She said, “You’ve got a door on your face.” Two years, love! I’ve been to a FUNERAL in it!",
      replies: [
        { say: "Does it still work?", back: "Sweet as a nut! It’s been out in all weathers, that hinge. It’s had steam, it’s had soot, I’ve laughed on it. *She works it, with the point of a pin. You both hold your breath.* There. Open. Shut. Everybody else’s hinges ought to be broken in on somebody.", later: "I’ve put my hinge in the wall! By the bellows. I’ve made a door for it! It’s as big as your thumb. The lads leave crumbs." },
        { say: "Let me check the other eyebrow.", back: "Get away! *But she’s put her face up, with her eyes screwed shut, grinning.* Go on, then. What’s in there? Is it a gimlet? I lost a gimlet in the spring. *You take your time about it. She has opened one eye.* You’re not even looking at the eyebrow, you devil." },
      ],
    },
    {
      id: "yanming_v_bow",
      ask: "Is there anything those hands can’t do?",
      line: "Bows! I can’t tie a bow. I can do you a knot that’ll hold a ship. But you do the one loop, and then you’ve to do the other loop, and I look down and I’ve made a hoof. *She turns round to show you. The apron strings are in something nautical.* I’m cut out of that every night with the shears.",
      replies: [
        { say: "Stand still. I’ll do it.", back: "Ooh. *She stands like a horse being shod, looking at the wall.* Is that it? Is it done? Has it got two sides? *She’s trying to see it, she’s going round and round after it like a dog.* I’ve got a BOW on! Lads! LADS! Come and look at my behind!", later: "I haven’t taken it off. The bow. I’ve been going in and out of the apron sideways. It’s only gone a bit flat." },
        { say: "Who used to tie them for you?", back: "Da. Right up till he went! *She laughs, and it isn’t all laugh.* I’d come down of a morning and turn round. He never said anything. Two tugs, and a pat, that meant, “You’ll do.” I went a week, after, and I’d come down, and turn round. The lads must have thought that I was admiring the wall." },
      ],
    },
    {
      id: "yanming_v_gold",
      ask: "Gold or iron, if you had to pick?",
      line: "Iron! Gold’s a guest. It’ll sit there looking lovely, and it’ll never once get up and wash a cup. *She smacks the anvil like the neck of a horse.* But iron MINDS. You go off and leave it, and you come back, and it’s all red round the edges. It’s been crying! Gold’s never missed anybody in its life.",
      replies: [
        { say: "I’ll never look at rust the same way.", back: "Nobody should! You just want a rag and a drop of oil, and say you’re sorry. *She gives you a sideways look, and rubs a thumb along her own cheekbone, under the soot.* I went a bit red round the edges myself, last week. When you were off with those envoys. You needn’t bother with the oil.", later: "You’ve been gone three days! Look at me! I’m all orange! *She’s put it on with brick dust. She’s ever so pleased with it.*" },
        { say: "And silver?", back: "Silver’s a gossip. It goes black the minute anybody leaves an egg about. *She leans in.* And copper’s your best friend, she’s warm, she’ll do anything for you, and she goes green if you put her next to somebody prettier. I could do you LEAD. I’m not going to. I’ve got a cousin." },
      ],
    },
    {
      id: "yanming_v_sword",
      ask: "Whose sword would you most like to get hold of?",
      line: "Yours. *It’s very quick, and rather quiet, for her.* Everybody brings me theirs. I’ve had them all on that bench. You never have. You do it yourself, at night, with the door shut. I’m not prying, love! Only you can hear a stone, right across the yard. And I think, he’s got nobody to hold the lamp.",
      replies: [
        { say: "I’ll bring it to you.", back: "You will? *She wipes her hands. She looks at them, and goes and washes them, with soap, up to the elbow, and comes back pink.* Not now. Not when I’m all of a clatter. Come when I’ve got the bench clear. I’ll put a cloth down." },
        { say: "It’s an old habit. I’d not know how to stop.", back: "Then don’t you stop! *She pats you, hard, twice, on the arm.* I’ll come and sit on the step. Outside. I’ll not look round. You’ll do your bit, and I’ll do a bit of mending, and there’ll be the lamp. You needn’t even know I’m there. I’ll try and breathe in.", later: "I was on your step last night. You got to the end, and you stopped, and I nearly clapped. I had to sit on my hands." },
      ],
    },
    {
      id: "yanming_v_sword2",
      after: "yanming_v_sword",
      by: 0,
      ask: "I’ve brought you my sword.",
      line: "*There’s a white cloth on the bench. The lads have been sent out. She lays it down, and she doesn’t ring it; she only looks, for a long time.* Oh, love. She’s older than this mountain’s got any business with. And look here. She’s been broken. Somebody’s mended her. He was left-handed, and he was crying.",
      replies: [
        { say: "How can you tell that?", back: "There’s one weld that’s been done twice. He couldn’t see it. *She puts her finger near the place, and doesn’t touch.* You don’t do that for a sword. He’ll have done that for whoever was going to have to carry it. *She folds the cloth over it like somebody tucking in a child.* I’m not going to ask you, {name}. I’ll just hold the lamp.", later: "I keep on thinking about him. That left-handed fellow. I put a cup out for him last night, with ours. I hope that you don’t mind." },
        { say: "Could you mend her better?", back: "I could. I could take that out so you’d never know it had happened. *She stands with both hands flat on the wood, on either side of it.* I’d cut my arm off first. That’s the best work on her. I’ll do the grip, she wants a new grip, you’ve worn it to a string. And then I’m going to go in the coal hole for a bit." },
      ],
    },
    {
      id: "yanming_v_loud",
      ask: "Did anybody ever ask you to be quieter?",
      line: "A tax man. He’d lovely ears, and he’d walk out with me on rest days. I was twenty-four. He said, “Only at mealtimes, Ming.” So I thought, fair’s fair, I can do that. I sat there with his mother. I’d so much to SAY, love. I got as far as the soup.",
      replies: [
        { say: "What happened at the soup?", back: "It was TERRIBLE soup! And nobody said! They all just went on, sip, sip, and I could feel it coming up from my boots. *She puts both arms out.* “IT’S GOT A SHOE IN IT!” It had, too! It was the cat’s! I don’t mean the cat had... Well. I walked home. I sang all the way. You could hear me from the bridge.", later: "I told the lads about the soup with the shoe in. Now they say it if one of them’s gone quiet. “Is there a shoe in it?” And he’ll tell them." },
        { say: "I like to hear where you are.", back: "*She has opened her mouth, and there’s nothing in it. It’s the second time that you’ve ever seen that.* Do you? What, from up there? With all your papers? *She turns a pair of tongs over.* You’d tell me, though. If it was a day when you’d a head. ...You wouldn’t, would you? You’d just sit there and like it. Oh, you daft lovely man." },
      ],
    },
    {
      id: "yanming_v_love",
      ask: "Why do you call everybody “love”?",
      line: "I can’t remember NAMES! There’s forty of them out there! I got a duke’s wrong to his face. I called him Jasmine. *She claps a hand to her heart.* So everybody’s love. And if I do say your name, you’re in trouble, or I am. You want to watch out for that.",
      replies: [
        { say: "You’ve called me mine.", back: "Have I? When? *She knows when. It’s coming up from her collar like a sunrise over a slag heap.* That’ll have been a hot day. I’d have been... Hand me that. No, the other one. Stop looking so pleased! It just fell out!", later: "Morning, lo... {name}. There! I’ve said it! On purpose! In broad daylight, and nobody’s hurt!" },
        { say: "What did the duke say?", back: "He said, “It’s Zhenghai.” Only he said it ever so sadly, as if he’d rather have been... *She can’t finish.* I had a letter from him at New Year. There wasn’t a name on it. There was just a little flower. I’ll never know, will I? I’ll never KNOW!" },
      ],
    },
    {
      id: "yanming_v_fire",
      ask: "Does the forge ever feel empty to you?",
      line: "Rest days. *She rakes at something that’s quite tidy.* You’d think that I’d be glad. They’ve all got somebody to go to, they get their hair wet, and off they troop. And it goes tick, tick, tick, cooling. I’ve been known to drop things. Just for the company.",
      replies: [
        { say: "Come up to me, rest days.", back: "What, up THERE? With the carpets? I’d leave feet! *She has already looked to see where her good shoes are.* I could bring a pie. I could bring a bit of work, and sit on the hearth. I’d be ever so... No, I wouldn’t. I’d be just the same. Would you mind it?", later: "It’s rest day tomorrow! I’ve got my shoes by the door! I’m only mentioning it. I’ve mentioned it to everybody. The cow knows." },
        { say: "What do you drop?", back: "The big pan’s best. It goes on for AGES. It goes round and round and round, and there’s that lovely bit at the end where it can’t decide. *She looks at you, and then up at the shelf, and it dawns on both of you together.* Shall we? Go on. You take the lids." },
      ],
    },
  ],
  favours: [
    {
      id: "yanming_vf_armour",
      title: "The smith’s own armour",
      glyph: "鎧",
      ask: "What are you doing inside that breastplate?",
      asked: "“I’m STUCK,” says the breastplate. You get her out by the arms. It’s one of the legion’s, and she’s bigger than the legion in most directions.\n\nShe sits on the floor and glares at it. “Nine hundred of these! I’ve sent out nine hundred, and I’ve never had one on! There was a girl in here this morning, she’d a sore on her shoulder like a red plum. She said, ‘It’s all right, mistress, it’s only where it rubs.’ Where it RUBS!” She punches herself on the arm. “I never knew it rubbed! I just make them, and I say, off you go! I could tell you what it’ll stop, love, to the hair. I couldn’t tell you what it’s LIKE.” She looks at the size of the hole for the head. “They don’t come in Ming,” she says.",
      answers: [
        { label: "“Make it in Ming. Then climb a mountain.”", tone: "righteous", reply: "“With a pack on?” says Yan Ming. With a pack, you tell her. In the wet. And then stand about for two hours at the top, waiting for somebody to come and inspect you. “I’d want to run in it as well,” she says. “And what do they do when they need to... Oh, my stars. What DO they do?” She’s gone quite pale. She turns over the order book and writes at the top of a new page, in capitals, *THINGS I NEVER ASKED.*" },
        { label: "“In red. You’d look like a festival.”", tone: "neutral", reply: "“Red!” She’s on her feet. “Oh, I couldn’t. Could I? I always do them black, it doesn’t show the...” She stops there. She thinks about black, and about what it doesn’t show. Then she gets out the good paint from behind the bellows, the cinnabar one, that she’s been saving for a palace gate. “They could all have a bit of red,” says Yan Ming. “Inside. By the heart. Where you’d see it when you’re doing up the buckles.”" },
        { label: "“Then I’ll hit you in it.”", tone: "demon", reply: "“Would you?” She’s so delighted that she’s got you by both ears. “Hard? None of the lads will! They go ‘pock’, and they say sorry. I want to KNOW, love! I want it to go right down to my teeth!” You tell her that you’ve quite a good arm. “I know you have,” says Yan Ming. She’s looking at it. She’s already working out how thick; and then you see her change her mind, and rub out the figure, and make it exactly what the soldiers get." },
      ],
      needs: [
        { kind: "resource", key: "cold_iron", qty: 14, use: "Plates. There’s a lot of Ming" },
        { kind: "resource", key: "boar_tusk", qty: 6, use: "Toggles you can do up with cold thumbs" },
        { kind: "resource", key: "fog_hare_fur", qty: 5, use: "For the place where it rubs" },
      ],
      bring: "Do up her buckles",
      made: [
        "It’s red lacquer, laced and studded, with a great plated guard on her left shoulder, and she’s strapped into it from neck to knee. She has a pair of swords, since that’s what they carry. She sets off up the mountain at dawn, singing.\n\nBy the second mile she isn’t singing. You go up behind her. It rains. At the top there’s a wind, and a long view of nothing, and she stands at her post for two hours with her hair coming down, as straight as a pike. You’re the inspecting officer. You ask if there’s any complaint. “It’s the STRAP,” says Yan Ming, through her teeth. “It’s that strap, there. It’s been that strap since the bridge.” There’s water running off her nose. “Nine hundred of them,” she says. “And they said thank you.”",
        "It’s red. It’s red all over, laced and studded, with a great plated guard on her left shoulder, and with her hair up on top like a new-lit fire. She has a pair of swords, as that’s what they carry; she holds them out from her sides, as if they might drip.\n\nShe steps out into the yard, and the legion’s coming in from drill. Nobody gives an order. The first rank just slows down, and then the second walks into it. They’ve only ever seen her behind the bench. There’s the girl with the bad shoulder, in the middle, with her mouth open. “Well?” shouts Yan Ming. She’s as red as the breastplate. “Say something! Does it...” And the girl starts to cheer, and it goes back through eight hundred like a dropped tray. “It RUBS!” Yan Ming’s roaring happily over the top of it. “You were quite right! It rubs just THERE!”",
        "It’s red lacquer, laced and studded, with a great plated guard on her left shoulder. She has a pair of swords, as that’s what they carry. She plants her boots in the yard. “Come on, then!” says Yan Ming.\n\nYou hit her. You do it properly; she’d never forgive you. It’s like ringing a gate. She goes back four yards, on her heels, ploughing up the sand, and she fetches up against the pump. Nothing moves. The lads have got their hands over their eyes. “OH!” says Yan Ming. It’s wonder. She’s looking down at the plate, where there’s a dent, and she’s putting her fingers into it. “It goes all the way ROUND,” she says. “It hits you in the back! Nobody SAID! It stops it, love, it does stop it, and then it’s just you in there, on your own, with the noise!” She wipes her nose on her gauntlet. “Again,” she says. “On the other side.”",
      ],
      thanks: [
        { label: "Undo that strap for her.", tone: "righteous", reply: "It’s a mean little buckle and it’s swollen shut. When it lets go she sags against you, plates and all, and says a word that you’d only heard from sailors. There’s a mark on her shoulder as red as a plum. She cranes round to see it. She’s oddly proud of it. “That’s coming off,” says Yan Ming. “I’ll put it lower, with the fur under. I’m calling them all in again, love, all nine hundred.” She leans there a bit longer. “Two hours,” she says. “I made up a song about soup.”" },
        { label: "“Permission to salute the smith?”", tone: "neutral", reply: "“Get off!” says Yan Ming. But you’ve done it: heels, hand, eyes front. She doesn’t know what to do with the swords. She tries one under each arm. Finally she sticks both of them in the sand, and pulls herself up, and she salutes you back; it’s all wrong, it’s with the hammer hand, and she’s got her tongue between her teeth. She holds it. She goes on holding it. “How do you know when to stop?” she says, out of the corner of her mouth. “I’ve got something in my eye.”" },
        { label: "“You’re not to take that off yet.”", tone: "demon", reply: "“Why? Have I missed a...” Then she sees how you’re looking, and it goes over her like heat off an oven door. “In THIS?” says Yan Ming. “I’m done up like a stove!” You walk round her. You say that you’re inspecting the rivets. She tries to look over the shoulder-guard, and can’t. “There’s one round the back that I wasn’t sure of,” she offers, after a moment, in a voice that has got a good deal of laugh in it, and something under the laugh. “You’d have to get quite close.”" },
      ],
      look: "battle",
    },
    {
      id: "yanming_vf_chime",
      title: "A use for broken swords",
      glyph: "鳴",
      ask: "What’s in the box marked “Scrap”?",
      asked: "“Scrap,” says Yan Ming. She’s got her foot on the lid. It’s a good box. It’s cedar, and it has a lock.\n\nYou look at the lock. She sighs like a bellows, and takes her foot off. They’re all in there, in rows, in straw: bits of blade, forty or fifty of them, snapped and notched and bent. Every one has a tag. *Tie Shan’s shield. Tie Shan’s shield. A tree. ‘It was like that.’* “They’re Xue’s,” she says. “All that she’s ever broken. I tell her I melt them down.” She picks out the smallest, the end of a practice sword. “Fifteen, she was. I can’t, love. I’ve had it in the tongs. And they’re no use to anybody. They’ll not cut and they’ll not mend.” She flicks it with her nail. It gives a very small, clear, surprised sort of note. You look at each other.",
      answers: [
        { label: "“Hang them where she’ll hear.”", tone: "righteous", reply: "“By her yard,” says Yan Ming slowly. “She doesn’t sleep. She’d never tell you. She lies there and listens for something to be wrong.” She picks out another, and tries that, and lays the two of them side by side on the straw. “It’d be all the ones she got up from,” she says. “Wouldn’t it? Every one of them, she came in here the next day.” She has to look for a rag. “She’ll go for my throat,” Yan Ming says into it." },
        { label: "“Can you tune them?”", tone: "neutral", reply: "“Can I TUNE them!” She’s got her good ear down on the bench before you’ve finished. *Ting. Tung.* She lines them up by size, and that’s wrong; she lines them up by year; and that’s when it happens. She runs a nail along. Fifteen to thirty: it starts out thin and very high and all over the place, and it comes down, step by step, and gets broader. “That’s her,” whispers Yan Ming. “That’s only her growing up!”" },
        { label: "“Over the road. Let armies hear it.”", tone: "demon", reply: "“Over the...” It takes hold. “They’d come up that hill in the dark,” she says, “with their lovely new spears, and there’d be a bit of wind. And they’d look up.” Fifty broken swords, turning, on the gate of the woman who broke them; and she’s asleep inside. “They’d go HOME,” says Yan Ming, in awe. “I’d go home! Oh, love, that’s horrible! That’s the nicest thing I’ve ever heard! She’ll want to put their names on!”" },
      ],
      needs: [
        { kind: "resource", key: "ghost_willow", qty: 5, use: "A bough that gives. Oak would argue" },
        { kind: "resource", key: "copper_ore", qty: 8, use: "Rings. Steel on steel only sulks" },
      ],
      bring: "Hold the ladder",
      made: [
        "You hang it at dusk, from the wall by the school yard. It’s a grey willow bough, and there are fifty-one bits of sword on it, on copper rings, as bright as fish. It looks like nothing so much as a very badly behaved tree.\n\nThere’s no wind. You sit under the wall in the dark, the two of you, with a pie. Near midnight something breathes across the hill, and they stir. It’s hardly a sound. It’s like somebody going through a drawer for a spoon, a long way off, trying not to wake the house. A shutter bangs open overhead. “WHO’S THERE?” says Dugu Xue. *Ting,* they say. You hear her listen. You hear bare feet, and then nothing; it’s a good long while. “...That’s my first one,” says the voice, quite differently. “MING! You said you’d MELTED that!”",
        "You hang it at dusk, from the beam of the forge’s wide door. It’s a grey willow bough with fifty-one bits of sword on it, on copper rings, going down in a long curve from a sliver to a slab. The lads have been told that it’s a machine.\n\nShe doesn’t wait for the wind. She has made a little felt hammer, and she stands on a bucket and runs it along from one end to the other: it’s fifteen, it’s all elbows, and it comes tumbling down through every year of her, louder and rounder, and it lands. “Do it again,” says somebody. Dugu Xue’s in the doorway with half a sword in her hand. She’s been standing there since about nineteen. No one says anything. She looks up at it. She looks at what she’s holding. “Where does THIS one go?” she says.",
        "You hang it at dusk, under the great arch, where the road comes in. It’s a grey willow bough as long as a cart, with fifty-one bits of sword on it, on copper rings, turning.\n\nThere’s a wind that night. In the small hours an ambassador arrives with eighty horsemen, to be firm about a border. You and Yan Ming are up on the gatehouse with a pie. You see the torches come round the bend, and slow down, and stop. *Ting,* says the dark over their heads. *Ting, tang.* Somebody lifts a torch. There’s a murmur; it goes back along the column. “What broke THOSE?” says a voice; and out of the guardroom window comes the porter’s, thick with sleep. “She’s in bed, sir. Do you want her fetched?” Next to you Yan Ming has put her whole apron into her mouth. They wait very politely until morning.",
      ],
      thanks: [
        { label: "“Leave a ring or two spare.”", tone: "righteous", reply: "“I’ve left TWENTY,” says Yan Ming. She’s at the bottom of the ladder, with her head back and her good ear up to it. “I counted them out, and I thought, that’ll see her to forty. Then I thought, no. Give her room.” The copper rings go round with nothing in them, catching the light. She has found your hand and she’s squeezing it, in time, without noticing. It’s like being fond of a vice." },
        { label: "Blow on it. Gently.", tone: "neutral", reply: "You get one note, a high one, a bit shy. She blows too. She’s got lungs like the bellows of doom, and the whole tree goes up with a crash, and the pair of you leap back with your arms over your heads. It takes a long time to settle. It goes ting, and ting, and then, when you’re quite sure that it’s over, *ting*. “It’s having the last word!” says Yan Ming in delight. “That’s HER all over!”" },
        { label: "“What’ll you keep in the box?”", tone: "demon", reply: "She hasn’t thought of that. She looks at it, standing open, with the shapes still in the straw. Then she goes to the shelf over her bed, and comes back with something in her fist. It’s one of your buttons. There’s an old seal of yours, chipped, and half a teacup you broke in the spring. “I don’t want to hear a WORD,” says Yan Ming. She lays them in the straw. She gets the pencil from behind her ear, crosses out *Scrap*, and can’t for the life of her think what to put." },
      ],
    },
  ],
  enough: [
    "I’ve talked you flat, haven’t I? Come and hit something! It’s the only way to get your ears back.",
    "That’s everything in my head, love! It’s all out on the floor! Let’s go for a walk and I’ll find some more.",
    "Do you know, I’m that happy just having you stood there. Hold this. No, it’s nothing. It’s just so you’ll stay.",
  ],
  bye: ["Mind how you go! Mind the bucket! That wasn’t my fault!", "Ta-ra, love! Shut the door! No, leave it, I like to watch you go down the hill!", "You’ve got soot on your nose. I’ll not say where I got it from.", "Go on, off you go. *She says it as she says it to the good ones.*"],
};
