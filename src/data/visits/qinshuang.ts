import type { VisitWords } from "./types";

// Qin Shuang when you go to her: you’ve heard her from two courtyards off, and she’s thrilled, and she’d like it known that she wasn’t waiting.
const ARENA = { art: "halls/martial_arena_3", name: "The Martial Arena" };

export const VISIT_QINSHUANG: VisitWords = {
  id: "qinshuang",
  home: ARENA,
  hello: {
    morning: [
      "You came to ME! On your own LEGS! Before BREAKFAST! Sit down! No, not there, that’s wet! That’s where I’ve been winning!",
      "MORNING! I saw you from the wall! I got down off it very fast! It’s not bleeding, it’s only a scrape!",
      "HA! I said you’d come today! I said it to the water butt!",
    ],
    day: [
      "It’s YOU! Drop that, everybody! Go and have your lunch! ...It IS lunchtime! It’s lunchtime because I said so!",
      "Did you want something? Or did you just come? You just CAME? *She sits down on a shield.* Oh, that’s much better.",
      "Look out! ...It’s all right, it’s stuck in the post. HELLO!",
      "I was just talking about you! Not in a stupid way! In a LOUD way!",
    ],
    night: [
      "Who goes THERE? ...I knew it was you. I knew it from the feet. I just like saying it.",
      "Come in, I’m awake! I’m polishing things! I’ve polished the bucket!",
      "It’s late! I like it when it’s late! It’s like the whole mountain’s gone home and left us the KEYS!",
    ],
  },
  back: ["AGAIN? Twice in one day? *She counts it on her fingers, twice, and beams.* That’s a STREAK!", "You came BACK! Did you forget something? Was it me? HA! ...Was it?"],
  scenes: [
    {
      id: "qinshuang_vs_spoons",
      place: ARENA,
      hour: "day",
      find: "“DON’T come any CLOSER!” yells Qin Shuang. She’s in the middle of the arena, with a wide space all round her, and she’s wearing forty spoons. They’re on her back, and down both arms. She’s got a frying pan on one hip and a helmet on each knee; and as you watch, a horseshoe comes bowling across the sand all by itself, hops up, and goes *clink*. “I was doing the Ninth Fold!” she says. “It went IN, and it won’t come OUT! I’ve been through the KITCHENS!” Her hair’s on end, and it’s humming. Outside there are drums. That’s the muster coming by, three hundred men, in plate. You feel a tug at your waist. It’s your belt buckle. It’s pointing at her.",
      answers: [
        {
          label: "Let the buckle have its way.",
          tone: "righteous",
          reply: "It’s like stepping off a stair in the dark. *Clunk.* “Oh,” says Qin Shuang, about an inch from your chin. Don’t push it out, you tell her; let it down. Through the heels. She shuts her eyes. You can tell how it’s going by the spoons: there’s one, and then another, and then they’re coming off her like rain off a roof. The pan goes. At last there’s cutlery all over the sand, and nothing whatever holding the two of you together. Neither of you has moved. “It’s still on a BIT,” says Qin Shuang. “I can FEEL it!”",
          later: "It’s happened AGAIN! Only a bit! Only enough for about one BUCKLE! I don’t know HOW! I’ve been standing here for an hour, practising it by accident!",
        },
        {
          label: "“Where did the smith drop those nails?”",
          tone: "neutral",
          reply: "It was in the spring, all over the lower yard: nine hundred of them, and nobody’s dared go barefoot since. She looks at you. “I’d only have to WALK up and down,” says Qin Shuang. She does it with her arms out, yelling with laughter, and they come hopping up out of the grass at her like frogs. She gets the nails. She gets a ploughshare, and a trowel, and the cellar key, which Cook’s been accusing people of since the New Year. By the time the muster goes past there’s only a sort of hedgehog there, waving. “Carry ON!” it bawls. Three hundred men salute it.",
          later: "Cook’s given me a PIE! For finding the key! And he’s had to say sorry to nine PEOPLE! He cried on one of them!",
        },
        {
          label: "“Let’s go and watch the parade.”",
          tone: "demon",
          reply: "You stand her behind the gatepost. “Present ARMS!” calls Han Feng. Three hundred swords come out, all together, very handsome; and all together they lean to the left. “STEADY there!” They lean a good deal further. A drummer goes by you backwards, on his heels, with an apologetic look. After that it’s the whole of the second rank. She’s got both hands over her mouth. The last to come is Han Feng himself, in his iron hat, bolt upright, at a slow and stately slide, until he fetches up against her with a *tonk*. “Heh,” says Han Feng. “Morning, miss. Nice day for it.”",
          later: "Han Feng’s made it a DRILL! Once a month! I stand behind something, and they’ve got to NOT come! He says there’s nothing like it for the ankles!",
        },
      ],
    },
    {
      id: "qinshuang_vs_baby",
      place: { art: "halls/grand_gate_3", name: "Under the Mountain Gate" },
      find: "Qin Shuang’s standing under the gate with her feet apart and her elbows out, and she doesn’t turn her head. There’s a baby on her sabre arm. It’s fast asleep, with its mouth open. “His mother said ONE MINUTE!” she says out of the corner of her mouth. “It’s been an HOUR! I’ve got an itch on my NOSE!” It’s the quietest that you’ve ever heard her shout. And then somebody coughs. A very large man is waiting on the steps, with a red spear. He’s got a banner, and a boy to hold it. He’s walked eleven days to fight the Thunderblade Maiden, he says; and he’s ready when she is. The baby stirs. She gives you a look of pure terror.",
      answers: [
        {
          label: "Take the baby. Go on, fight him.",
          tone: "righteous",
          reply: "She peels him off her arm an inch at a time, like a bandage, and lays him in the crook of yours. There’s a dent in her sleeve where he was. She draws. And the baby opens its eyes, takes a look at you, and howls. You rock him. You sing. You show him the seal of your office. “GIVE him here!” bellows Qin Shuang, across a clash of steel that shakes the arch, and at the sound of it he stops, and sighs, and puts his thumb in. So she has to keep it up. She calls out every blow. He slept right through to the end. She won it by a whisker.",
          later: "That baby’s mother came back with a pie! She says he won’t go off at night now unless somebody YELLS at him! So I’ve been popping round!",
        },
        {
          label: "“Could you do it in whispers?”",
          tone: "neutral",
          reply: "The big man thinks about it. He leans his banner on the wall. Then he takes off his boots. It’s the finest duel that you ever saw, and you could have heard a leaf fall: the two of them on tiptoe, round and round, with the spear going by like a breath, and Qin Shuang fighting left-handed, with the baby on the other arm and her tongue between her teeth. “Good!” she mouths at him. “Oh, thank you!” he mouths back. At the end she lays the flat of her sabre on his shoulder as lightly as a hand. The boy with the banner claps without letting his palms touch.",
          later: "The spear man wrote! He says that he fights everyone in his SOCKS now! He says he’d never been able to hear himself THINK before! He’s won NINE!",
        },
        {
          label: "Hand the challenger the baby.",
          tone: "demon",
          reply: "He takes him. People do; the arms just come up. The spear rolls away down the steps. “Oh, hullo,” says the terror of the western passes. “Who’s this? Who’s THIS, then?” He’s got four at home, it turns out, and he’s been eleven days on the road. He shows Qin Shuang how you do the head. She’s scratching her nose with both hands, in a kind of ecstasy. “Is that a TOOTH coming?” she says. By the time that the mother’s run up, all apologies, they’re side by side on the bottom step, and the boy has fallen asleep against the banner. “We’ll fight TOMORROW!” Qin Shuang tells him. “It’s nearly his supper!”",
          later: "I saw off the big man with the spear! We never DID fight! I’m going to find him in the spring, and flatten him, and then I’m going to meet all FOUR!",
        },
      ],
    },
    {
      id: "qinshuang_vs_storm",
      place: { art: "spots/thunder_cliff", name: "Thunder Cliff, after supper" },
      hour: "night",
      find: "There’s a sign on the path. *STORM*, it says. *TONIGHT. BRING A HAT*. You come out on the top of Thunder Cliff, and there are thirty people sitting on the rocks in oilskins, in rows. Somebody’s brought a flask. Qin Shuang’s at the front with her back to them. She has one finger up in the wind. There isn’t a wind. There isn’t a cloud from here to the sea, only stars, millions of them, and the sort of hush that you get over a warm field. “It’s LATE,” she says to you, through her teeth. “I SMELT it! I told EVERYBODY! I told them it’d be the best one of the YEAR!” Behind her, an umbrella’s being quietly folded.",
      answers: [
        {
          label: "“Then tell us what it’s like.”",
          tone: "righteous",
          reply: "She turns round. She’s scarlet. “Well, it’s... it comes up the valley,” she says. And she shows you with her arms how it comes. She does the goats going quiet. She does the first drop, a fat one, on somebody’s hat, and he claps his hand to it. She’s forgotten to be ashamed. She runs along the edge there with her hair streaming, and she’s the wind, and the black, and the long, long breath; and she flings up her hands, and thirty people duck. There’s silence. “And THEN,” says Qin Shuang hoarsely, “it all smells GREEN.” They won’t go home. They make her do it again.",
          later: "It came! The storm! THURSDAY! Nobody was there but me! And I stood there, and d’you know what I thought? I thought, I do the goats better!",
        },
        {
          label: "Lie back. Look at the stars.",
          tone: "neutral",
          reply: "You find a flat bit, and lie down. After a while someone behind you does too. You hear it go through the rows, a sort of creaking of oilskins. She’s left standing up all by herself. “Is that IT?” she says. “You’re just going to LOOK at them? They don’t DO anything!” She drops down next to you with her arms folded. It’s a good long time before she says any more, and it’s in a very small voice. “That one’s moving.” It slides down half the sky, and goes out. “OH!” yell thirty people. She’s got hold of your hand. “Do ANOTHER!” she bawls at Heaven.",
        },
        {
          label: "“We’ve got pots. We’ve got you.”",
          tone: "demon",
          reply: "The word goes back along the rows. There are two dozen saucepans in the watch hut, and an old tin bath. “Rain,” you tell the left, and they start to drum with their fingers. “Wind,” you tell the right. It’s rather good. She’s staring at you, with a grin coming up on her like the dawn. “Give me the BATH!” says Qin Shuang. You see to the lightning yourself, off your fingertips, white and violet, out over the drop. She does the rest. They heard it in Qingyun. Three households got their washing in.",
          later: "A man in Qingyun wants compensation! He says he sat under his table all night with a pig! I sent him a ticket for the next one!",
        },
      ],
    },
    {
      id: "qinshuang_vs_sorry",
      place: { art: "halls/jade_pavilion_3", name: "Outside the Jade Pavilion" },
      hour: "day",
      find: "“I’m SORRY!” somebody’s bellowing. “I’m sorry you were STANDING there!” You look round the corner. It’s Qin Shuang, in her good belt, and she’s addressing the stone lion. The lion has a hat on. It’s a tall one, with cherries, and there’s a hole through it. “No,” she says. “She’ll cry again. I’m sorry that you... I’m sorry that it’s SUCH a STUPID...” She sees you, and sags. She’s got to go in there. It’s the envoy of the Salt Guild, and there’s been an arrow. It was only passing. “I’ve been out here since nine,” she says hopelessly. “I don’t know HOW! Whenever I say it, it comes out like I’m hitting her with it. You be her.” And she puts the hat on you.",
      answers: [
        {
          label: "Be her. “I was frightened, my dear.”",
          tone: "righteous",
          reply: "Qin Shuang’s got her mouth open for the next one. She shuts it. You can see her actually look, for the first time, at what’s under the hat. “Were you?” she says. “I didn’t think. It’s just arrows. I’ve had them go past me since I was eight. I forgot it’s... I bet your heart went.” She puts out a finger, and touches one of the cherries. “I’m sorry I scared you,” she says. It’s hardly above a mutter. You both stand there. “That was IT!” she shouts. “Did you HEAR it?” And she runs in through the doors before it can get away.",
          later: "The salt lady writes to me now! She said nobody’s ever asked about her HEART before, they only sent a new hat! We’re going to do archery! She’s bringing a bigger one!",
        },
        {
          label: "“What were you aiming at?”",
          tone: "neutral",
          reply: "She goes pink. She scuffs at a tile. There was a boy, about to come off the wall backwards; so she’d nailed his sleeve to a post, at eighty paces. The hat was just on the way. “Did you tell her that?” you say. “NO! That’s an EXCUSE!” She’s perfectly serious. “You don’t say sorry with a BUT in it!” You take her by the shoulders, turn her round, and go in with her. You do the part about the boy yourself. The envoy hears you out. She puts the hat back on, with the hole to the front, and she’s worn it that way ever since.",
          later: "The salt lady had her portrait done! In the hat! She made him put in the HOLE! There’s a little plaque! I’m on a PLAQUE!",
        },
        {
          label: "“You ought to be FLOGGED!” you shrill.",
          tone: "demon",
          reply: "You do it with the finger, and the chin. You ask if she knows what that hat COST. You say that you’ve never been so insulted since the business with the goat; and you swoon a little, against a pillar. Qin Shuang’s stuffed her sleeve into her mouth. “I’m SORRY!” she howls, with the tears running down. “I’m so sorry about your HAT!” It’s the most heartfelt thing that you’ve ever heard. It’s then that someone behind you clears her throat. The envoy of the Salt Guild looks at her hat, and what’s in it. “The goat,” she says, after some thought, “was worse.”",
          later: "The salt lady asked after you! She said, “How is the gentleman with the VOICE?” She’s got you to the life, too! She does you doing HER!",
        },
      ],
    },
  ],
  topics: [
    {
      id: "qinshuang_v_couldnt",
      ask: "Is there anyone here that you couldn’t beat?",
      line: "Su Tang! I’ve thought about it for HOURS! I come in low, right, with the sabre, and she says, “Oh, Shuang, have you eaten?” And I HAVEN’T! I never HAVE! It’s over! I’m sitting down! I’ve got a bun! *She flings up her hands.* There’s no DEFENCE!",
      replies: [
        { say: "Eat first, and then attack.", back: "I tried that! I had two suppers! I came in like a WALL! And she looked at me, and she said, “You’ve got a button loose,” and she had a NEEDLE! *She shows you the button. It’s on beautifully.* She’s a MONSTER!", later: "I got Su Tang! I WON! I burst in and shouted, “Have YOU eaten?” And she HADN’T! I sat her down, and I got her a bun! That’s a clean win, isn’t it?" },
        { say: "Who’d come second?", back: "Shen Yi! It’s not the swords! He’d just WAIT! I can’t fight somebody who’s waiting! I’d go off my head, and run at him, and he’d move a foot to the left, and he’d say, “Mind the step.” And there’d BE one!" },
      ],
    },
    {
      id: "qinshuang_v_quiet",
      ask: "Have you always been this loud?",
      line: "No. *You wait for the rest of it. There’s a shout coming, you can see it, and then there isn’t.* I was the quiet one. Before the lightning. They used to lose me. And when I woke up I couldn’t hear. Not a thing, for a whole winter. So I turned it up. I thought that if I got it loud enough, I’d find it.",
      replies: [
        { say: "And did you?", back: "In the spring! I was yelling at a horse, and I HEARD it! This great big horrible noise! And I thought, who’s THAT? *She thumps herself on the breastbone.* And it was ME! I liked her! I thought, well, I’m not going to turn her down NOW!", later: "I asked my grandmother what I was like, when I was quiet. She said that I used to hum. All day, like a kettle. She said, “You’ve only come to the boil, dear.”" },
        { say: "Does it still go quiet sometimes?", back: "The left one. When I’m tired. It’s like snow. *She rubs it.* That’s why I walk on your... I just LIKE that side! It’s a good side! *She sticks her chin out. Then she gives up.* It’s so I don’t miss anything. You mumble." },
      ],
    },
    {
      id: "qinshuang_v_pig",
      ask: "What’s the best thing you ever won?",
      line: "A PIG! At Willow Ferry fair! You had to hold on to her for a count of thirty! She’d thrown nine farmers! I got her round the middle, and we went through the cake stall, and the duck pond, and the back half of a WEDDING! And I never let GO! *She’s still out of breath from it.* Thirty-ONE!",
      replies: [
        { say: "And where’s the pig now?", back: "I shook her hand and let her out! You can’t EAT somebody after that! *She pulls at her sleeve.* She followed me. For two days. So she’s got a farm now. I mean, somebody’s got a farm, and she lets them live there. I send turnips on her birthday.", later: "The pig’s won again! It was the count of thirty, and she stayed on top of HIM! Big man, a blacksmith! They gave her a rosette! She’s EATEN it! I’m so PROUD!" },
        { say: "What did the bride say?", back: "She put a BET on! She hitched up her skirts and ran along the bank after us, with all her aunties, yelling, “HOLD HER, GIRL!” I got a bit of the cake! And there’s a picture of it, over their stove, and the groom’s very small, at the back, and it’s mostly PIG!" },
      ],
    },
    {
      id: "qinshuang_v_thump",
      ask: "Why do you keep thumping my arm?",
      line: "It’s not THUMPING! It’s got MEANINGS! I thought you KNEW! *She’s appalled.* I’ve been doing it since the day I got here! That one was “morning”! Flat of the fist, high up! And if it’s knuckles, it’s “well done”! I’ve been having whole CONVERSATIONS with you! Did you just think I was being ROUGH?",
      replies: [
        { say: "Teach me the rest.", back: "Right! Hold still! *Elbow.* “Look at THAT idiot.” *A shove, with the whole shoulder.* “I was worried, and I’m not going to say so.” *Two taps, low down, near the wrist. She does it so lightly that you nearly miss it. Then she puts both her hands behind her back.* I’ve FORGOTTEN what that one is.", later: "Lu Chen thinks I’m cross with him! I gave him “well done” in the corridor, and he APOLOGISED! I’m the only one on this mountain who can talk PROPERLY!" },
        { say: "I’ve got bruises, you know.", back: "Where? SHOW me! *You roll up your sleeve. She bends over it, with her lips moving, and puts her finger on the yellowest.* “Glad you’re back.” That’s from the ninth. *On to the next.* “You were RIGHT, damn you.” *She’s gone rather quiet.* There’s a lot of “glad you’re back”. I could do it softer. D’you want me to do it softer?", later: "I did “morning” softer! Did it work? You didn’t even spill! I felt like I was patting a HORSE! I’m going back to the proper one on feast days!" },
      ],
    },
    {
      id: "qinshuang_v_taps",
      after: "qinshuang_v_thump",
      by: 0,
      ask: "And two taps, here? What’s that one?",
      line: "And ANOTHER thing, that Han Feng’s left the good spears out in the... *You’ve done it lightly. Two taps. She stops as though she’d walked into a door.* ...You did it. You did THAT one. You don’t even know what it MEANS! *She’s holding the wrist in her other hand, as if you’d put something in it.* Do you?",
      replies: [
        { say: "I’ve got a fair idea.", back: "You HAVEN’T! What? Go on! No! DON’T say it! *She walks to the end of the arena. She picks up a spear, and puts it down. She walks all the way back.* It’s not a big one. It only means, “You. Here. Good.” *She’s got her eyes on her boots, and her voice has cracked right down the middle.* That’s all it means! It’s a LOT!", later: "*She goes by you at a run, with six juniors yelling at her heels, and doesn’t stop. But something touches your wrist as she passes. Tap. Tap.*" },
        { say: "No. You’ll have to tell me.", back: "I can’t! That’s why there’s a TAP for it! If I could just SAY it I wouldn’t have had to... ARGH! *She takes hold of your arm, very firmly, and gives you “morning”, and “well done”, and “look at that idiot”, one after another, hard; and then the two small ones; and then she runs for it.*" },
      ],
    },
    {
      id: "qinshuang_v_faults",
      ask: "What do I do wrong when I fight?",
      line: "Can I SAY? Really? I’ve got PAGES! *She’s on her feet.* You drop your guard when you’re pleased! You hum! You don’t hum a TUNE, you go “mm”, just before you hit somebody! I’ve built a whole parry on it! And you look where they’re going to FALL.",
      replies: [
        { say: "What’s wrong with that one?", back: "It’s SLOW! It’s half a blink! You’re moving the furniture out of the way, in your head! *She’s stopped bouncing.* You did it with me. I was going down backwards, and there was a rack of spears there, and then there wasn’t. I never said. I’ve put it down as a fault. I’ve got to be FAIR.", later: "You did it AGAIN! With that big idiot from Ashfall! You kicked a BUCKET out from under him, before he’d even started to drop! Half a BLINK! I’ve run out of room on the page!" },
        { say: "I do NOT hum.", back: "MM! Like THAT! *She does you. She does your stance, and your eyebrows, and a grave, considering, thoroughly smug little noise. Two juniors on the far side of the sand look up and salute.* They KNOW! They do it in the BATHS! You can’t stop now, it’d break their HEARTS!", later: "You didn’t hum! Yesterday! You’ve been trying not to! I walked right into it! Put it BACK! I had a parry for that!" },
      ],
    },
    {
      id: "qinshuang_v_letter",
      when: { chapter: 3 },
      ask: "What did you write home about me, at first?",
      line: "To Grandmother? Oh, no. NO! *It’s far too late; she’s already remembering it.* I wrote, “The food’s good. There’s a proper arena. There’s a man here called {name}, and he’s annoying.” And then I did about two pages on how you’re annoying. I did your HANDS! I said they were annoyingly QUIET!",
      replies: [
        { say: "What did she write back?", back: "One LINE! She’d sent me socks, and it was pinned on. “I see. Does he eat?” *She buries her face in her elbow.* “I SEE!” She’s never even MET you! I’d said that you were a good four inches too calm! How’s that “I SEE”?", later: "I told Grandmother that you eat! She’s sending you SOCKS! She wants your size! Don’t laugh! She doesn’t send socks to just ANYONE! Haoran had to wait until he was nine!" },
        { say: "I’d like to see those pages.", back: "You CAN’T! She’s got them in the tin! With my milk teeth, and the bit of roof the lightning came in by! *Slowly it comes to her what that means.* She’s put you in the TIN. You’ve been in the tin for... She only puts in what she’s KEEPING!" },
      ],
    },
    {
      id: "qinshuang_v_tin",
      after: "qinshuang_v_letter",
      ask: "What else has your grandmother got in that tin?",
      line: "I got it all out, once, when I was little! There’s Grandfather’s ear-ring! There’s a button! There’s my hair, from when I cut it off! She went round after me and picked it UP! And there’s a dead bee! I said, “What’s the BEE for?” And she said, “It was a very nice day.”",
      replies: [
        { say: "What would you put in yours?", back: "I haven’t GOT a... *She stops. She goes through her pockets, and starts to put things on the bench in front of you. There’s a chewed skewer stick. There’s a sand-smoothed bit of green glass. There’s a cork.* That’s from when you... And that’s the day we... *She looks at them.* Oh! I’ve got a TIN! I’ve just not got the TIN!", later: "I’ve got a TIN! It had biscuits in! I had to eat them ALL! And I put the cork in first, and it went “tock”. It’s a good noise. It’s tiny, and I’d know it anywhere." },
        { say: "Your grandmother’s a wise woman.", back: "She bit a tax man! She’s ninety, and she bit him on the THUMB, and he still sends her a card! *She’s laughing, and rubbing her eyes with the back of her wrist.* I hope I get like that! I want to be really old, and AWFUL, and have a bee!" },
      ],
    },
    {
      id: "qinshuang_v_wrist",
      ask: "What if you couldn’t fight any more?",
      line: "Don’t! *It comes out like a slap.* ...I broke my wrist. My first month here. I didn’t tell you, I said it was a sprain. Six weeks! I sat on that bench, and I thought, well, that’s it, there’s nothing here now. There’s just a girl on a bench. Nobody’s going to come and see THAT.",
      replies: [
        { say: "And who came?", back: "ELEVEN! *It bursts out of her.* Eleven people! I kept a list! Lin Yue, and two cooks, and the man who does the drains! Not to fight! They just sat down! The drains man told me about drains! I didn’t know what to DO! I said, “I can’t spar,” and he said, “No, miss. Budge up.”", later: "I went and sat with the drains man! He’s hurt his knee! I said, “Budge up!” He’s got a new kind of PIPE! It was really INTERESTING! I’m not even being nice!" },
        { say: "I’d have sat there every day.", back: "I KNOW you would! That’s why I didn’t TELL you! I’d have got used to it! *She’s gone red right down into her collar. She slides along the bench, not looking at you, until there’s a you-sized piece of it going spare.* It’s fine now. It doesn’t hurt. It’s just a good bench." },
      ],
    },
    {
      id: "qinshuang_v_red",
      ask: "Do you know that you’re blushing?",
      line: "I’m HOT! I’ve been RUNNING! *She’s been sitting on a mounting block, eating a pear.* It’s not FAIR! Ruoxi goes a bit white, and people say how NOBLE! I go like a LANTERN! You haven’t even DONE anything! You’re just standing there with your FACE!",
      replies: [
        { say: "Where does it begin?", back: "The EARS! And then it goes down! I’ve watched it in a shield! *She pulls out her collar, and has a look.* It’s got to about HERE, and... *It comes to her that you’re looking too.* Oh, that’s done it. That’s it, I’m gone. You could cook an EGG on me!", later: "I didn’t blush once yesterday! I sat in the frost cave for an hour, thinking about you, and NOTHING! And then I came out, and Yan Ming said, “Nice walk?” And WHOOSH!" },
        { say: "It’s my favourite colour.", back: "You can’t... That’s not even a... *She opens her mouth three times. She looks at the pear, as if it might help. She takes your hand, and slaps it flat against her cheek, and holds it there, glaring.* THERE! Feel that! That’s YOUR fault! Now you’ve got to wait till it goes DOWN!" },
      ],
    },
    {
      id: "qinshuang_v_stair",
      ask: "Why did you just kick that stair?",
      line: "It started it! The third one, on the arena steps! It’s HIGHER than the others! It gets me every single time! I’ve been going up there for months with my chin in the AIR! I’ve got it in the notebook! It’s thirty-one to me and FORTY to the STAIR!",
      replies: [
        { say: "Let’s measure it.", back: "*You do it with a bootlace, on your hands and knees. The second. The third. They’re the same to a hair.* That’s not... Then why do I... *She goes up slowly, watching her feet. At the third, she looks up. You can see the window of your study from there.* ...Oh, NO. *She sits down on it.* It’s not the STAIR!", later: "I’ve made it up with the stair! I said sorry! And I went up with my eyes SHUT! I fell over the FOURTH!" },
        { say: "I’ll have it taken out.", back: "NO! It’s the best one I’ve GOT! It’s never once gone easy on me! It doesn’t care who I AM! *She pats it, fairly hard.* When I’m old I’m going to come here with a stick, and I’m going to fall up this stair, and I’ll say, “Still got it, you old SWINE!”" },
      ],
    },
    {
      id: "qinshuang_v_undone",
      night: true,
      ask: "What do you like best, when we’re alone?",
      line: "You can’t just ASK that! *She’s up, she’s walked round the bed, she’s come back.* ...The hair. When you do my hair. You take the tie out, and you don’t pull. I’ve got this whole head of... it’s like a YARD broom! And you go through it as if there’s no hurry in the world, and my knees just... they RESIGN.",
      replies: [
        { say: "Sit down. Give me the comb.", back: "*She sits on the floor with her back against your knees. She’s as stiff as a sentry, for about four strokes. After that she’s heavy, and warm, and her head’s tipped back in your lap, and her eyes are shut.* Don’t stop, *she says, and it’s nothing like a shout.* If you stop, I’ll have to turn round and do something about it. *You stop.*", later: "Everyone keeps saying that my hair looks nice! I told Ruoxi I’d bought a new COMB! She said, “Is he expensive?”" },
        { say: "Only the hair?", back: "NO! There’s a LIST! It’s in the notebook! It’s in CODE! *She’s got you by the front of your robe.* It says “footwork”! It says “left shoulder, see page nine”! It says “AGAIN”, with a ring round it! *She’s very close, and she’s scarlet, and she’s started to grin.* D’you want page nine or don’t you?" },
      ],
    },
  ],
  favours: [
    {
      id: "qinshuang_vf_walk",
      title: "Forty silent paces",
      glyph: "冠",
      ask: "Why is there an egg on your head?",
      asked: "It falls off. “That’s NINE!” says Qin Shuang, and wipes her ear. There’s a crown, she tells you, at the Qin hold. It’s got strings of beads all round it, and it comes out of its box once in ten years, for the Silent Walk. Any daughter of the house can try. It’s forty paces up the great hall in the big robes, with the whole clan listening. “And if nobody hears a BEAD, then they’ve got to hear YOU! One thing! Whatever you want! They’ve got to DO it! Nobody’s managed it for SIXTY YEARS!”\n\nShe takes another egg out of the basket. “There’s these girls,” she says, not looking at you. “They hold the towels, while the boys have their lesson. I held them. I’d only need the one thing.” She puts it on her head. It’s extremely quiet, for about two paces.",
      answers: [
        { label: "“You do go quiet. Just before a bout.”", tone: "righteous", reply: "“I do NOT! I’m a...” She stops. You’ve seen it two hundred times. The sand’s raked, and nobody’s said “Begin”. There’s a breath in there when you could balance an egg on her. “Oh,” says Qin Shuang. She gets up. She puts her feet where they go. It comes down over her like snow settling on a roof: hands, and shoulders, and eyes. Then she hears herself being quiet, and whoops. “I had it! I HAD it! Who do I pretend to be FIGHTING?”" },
        { label: "“Pine resin. A dab on every bead.”", tone: "neutral", reply: "“That’s CHEATING!” She’s shocked to the soles of her boots. She walks off. She walks back. “IS it?” You point out that nobody’s ever laid down what a bead may be dipped in. “It’s EQUIPMENT,” says Qin Shuang, trying it out. “It’s like waxing a BOWSTRING!” But you can see it going round inside that terribly honest face, looking for somewhere to sit. Then she’s got it. “I’ll TELL them!” she shouts. “AFTERWARDS! Have you GOT any?”" },
        { label: "“They mustn’t HEAR one. Is that it?”", tone: "demon", reply: "“Not ONE!” Well then, you say. They wouldn’t, would they, if there was something louder? You watch it go in. She sits down, very slowly, on the basket of eggs. “I’d be ROARING,” whispers Qin Shuang. “The whole WAY. And they couldn’t say a... because it’s the RULES...” She’s got hold of your knee. “It says, ‘Let no bead be heard.’ It says it on the BOX!” There’s yolk coming through the wicker. She hasn’t noticed. She’s never been so happy." },
      ],
      needs: [
        { kind: "resource", key: "flame_lily", qty: 6, use: "Red. She won’t do it with no red" },
        { kind: "resource", key: "bellflower_root", qty: 8, use: "The purple. It comes up like a thundercloud" },
        { kind: "resource", key: "river_pearl", qty: 8, use: "Beads. The crown’s lost some, over the years" },
      ],
      bring: "Give her the robes",
      made: [
        "The hall’s as long as a street, and there isn’t a cough in it. She’s in red silk and gold thread, with great winged shoulders, and that purple coming down the middle to the floor; and on top there’s the crown, like a small temple, with strings of beads on either side of her face. She folds her hands. She winks at you.\n\nThen she looks up the hall, as though there were somebody at the end of it with a sword; and it comes down over her. She walks. Two hundred people are leaning forward. You can hear the snow on the shutters. Thirty. Thirty-five. There’s not one bead. In all that hush she opens her mouth, and you brace yourself. “Take the towels off them,” says Qin Shuang. It’s scarcely a breath. “Give them a stick.” Right at the back a towel drops on the floor. Then there’s another. And then it’s like a whole flock of birds coming down.",
        "The hall’s as long as a street, and there isn’t a cough in it. She’s in red silk and gold thread, with great winged shoulders, and that purple coming down the middle to the floor; and on top there’s the crown, like a small temple, with strings of beads on either side of her face. She folds her hands. She winks at you.\n\nIt’s warm, with all those lamps. By the tenth pace every bead’s found a friend. By the thirtieth they’ve found her ear. She gets there in perfect silence, with the lot in one lump on her cheek. “IT’S RESIN!” roars Qin Shuang. “I’M TELLING YOU BECAUSE IT’S FAIR! AND TAKE THE TOWELS OFF THOSE GIRLS!” It’s lost, you think. But at the high table somebody’s getting up. It’s Great-Aunt Pei, who did it sixty years ago. “Honey,” says Great-Aunt Pei. “I used honey.” She looks round at them all. “And I asked for a cushion. I’ve always been sorry. Give the child what she wants.”",
        "The hall’s as long as a street, and there isn’t a cough in it. She’s in red silk and gold thread, with great winged shoulders, and that purple coming down the middle to the floor; and on top there’s the crown, like a small temple, with strings of beads on either side of her face. She folds her hands. She winks at you.\n\n“AAAAAAAH!” says Qin Shuang. She does the forty paces on one breath, chin level, at a stately walk, bellowing like the end of the world. Slates come down. The dogs join in. The beads are going like hail, and there’s nobody alive who could hear one. She stops. It goes round the roof twice more by itself. The elders put their heads together; one of them has a finger in his ear. “We can’t say that we did,” says the eldest. “Then take the TOWELS off them!” And from the back, where the small girls stand, there’s a noise beginning. They’d only wanted showing how it’s done.",
      ],
      thanks: [
        { label: "“What did your grandmother say?”", tone: "righteous", reply: "“She said I’d got egg in my hair.” She’s turning something over and over in her hands. It’s an old bit of linen, gone soft as a leaf. “And then she got THIS out of her sleeve. It’s a TOWEL. It’s HERS. She was SEVEN!” Qin Shuang’s got her lip between her teeth. “She never SAID! I’d been going on about it for YEARS, and she’d just go, ‘Mm, dear,’ and pass me the beans!” She presses it to her face, crown and all. There’s a faint sound of beads." },
        { label: "Help her off with the crown.", tone: "neutral", reply: "It takes both of you. There are nineteen pins, and she counts them out for you at the top of her voice, up to about eleven. After that she’s got her eyes shut. You lift it off, and her hair comes down over your wrists, all warm. “It’s so HEAVY,” she says, not shouting. You’ve got your thumbs at the back of her neck, where it’s left a red line. “Don’t stop,” says Qin Shuang. An uncle comes in for his hat. He goes away again on tiptoe." },
        { label: "“Race you back down the hall.”", tone: "demon", reply: "“In THIS?” But she’s already gone. She goes off down the carpet like a festival dragon, with five yards of purple streaming out behind, one hand clapped to the crown, and her beads going like hail on a roof. She takes the corner on one slipper. She goes over a table. And after her there’s a patter, and a shriek; and here come eleven small girls, flat out, with sticks. “I WON!” she screams at you from the far doors, crimson, with a pearl up her nose. “I won in a HAT!”" },
      ],
      look: "court",
    },
    {
      id: "qinshuang_vf_chest",
      title: "A box for Winner",
      glyph: "犬",
      ask: "Whose is the tail under that bench?",
      asked: "It’s a yellow tail, and it’s shaking. “That’s WINNER!” says Qin Shuang. “He’s the arena dog! He’s lost to EVERYBODY! He lost to a HEN!” She gets down on her stomach in the sand. You get down too. There’s a grizzled muzzle under there, and two white-rimmed eyes, a long way back.\n\nThere’s thunder coming. You can’t hear it yet; but he can. “He used to be all right,” she says, into the dark. “He’s only been like this since the flash that got the flagpole. I told him it’s good! I told him it’s the best thing there IS!” The tail thumps, once, to oblige her. She puts her cheek down on the sand. “He needs a box. A proper chest, with a lid. You can’t get at a person in a chest.” She doesn’t look round. “Don’t ask me how I know.”",
      answers: [
        { label: "“Big enough for two?”", tone: "righteous", reply: "“He’s only little, he doesn’t need...” She turns her head. There’s sand all down one side of her face. “You mean ME,” says Qin Shuang. “But I’d miss it. I’d be in a BOX! It’d be going off up there, all of it, and I’d be...” She looks back at the eyes. Out in the valley there’s a long, low sort of a growl. She doesn’t even lift her chin. “Make it long enough for my legs,” she says." },
        { label: "“Thick wool. So he can’t hear it.”", tone: "neutral", reply: "“ALL round? And under the lid?” She’s measuring him with her eyes, from the nose along. “And it’s got to smell right! It can’t smell of NEW!” She’s pulling off her own scarf as she says it, and she posts it in to him along the sand. There’s a pause, and then there’s a sniff. The scarf’s drawn slowly in under the bench until there’s none of it left. “That’s my GOOD one,” says Qin Shuang, delighted." },
        { label: "“And then we’ll teach him to bark back.”", tone: "demon", reply: "“At THUNDER?” It’s what she does, you point out. She sits up so fast that she cracks her head on the bench. “He’s never barked in his LIFE! He sort of COUGHS!” She rubs her skull, with her eyes shining. “He could start in the box! With the lid shut! Nobody’d know it was him! And then a bit open. And then a bit MORE!” She sticks her head back underneath. “WINNER!” she says. “You’re in TRAINING!”" },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 7, use: "For the chest. It has to smell of safe" },
        { kind: "resource", key: "fog_hare_fur", qty: 5, use: "Lining. He’s got old hips" },
      ],
      bring: "Knock the chest together with her",
      made: [
        "It’s in the corner of the armoury, and it’s as long as a coffin, though nobody’s said so. The storm comes in on the third night. It’s a monster; it’s the kind that she’d ordinarily be on the roof for, howling. You go up there to find her. There’s nobody there but the rain.\n\nSo you go down, and you knock on the lid. “Who is it?” says Qin Shuang’s voice. She’s on her side in there, with her knees up, in the smell of camphor, and he’s flat against her, with his nose pushed into her armpit. She’s got her hand over his ear. “He’s stopped,” she whispers. “Feel. He’s stopped shaking.” The whole sky cracks open overhead. You see her eyes go up to it, just once. “That was a BIG one,” she says to the dog, very low. “You’d have hated it. I’ve got you.”",
        "It’s in the corner of the armoury, with a hole to go in at, and hare fur a hand deep on every side. For two days he lies and looks at it from under his bench. The storm’s on the third night. Somewhere in the first growl of it there’s a yellow streak, and a thud.\n\nShe can’t stand it. By the second crash she’s down off the roof, soaked to the skin, with her ear pressed against the wood. “I can’t hear anything! What if he’s... Is he BREATHING?” You get your head in beside hers, at the hole. It’s warm in there, and it’s quite dark. The thunder’s only a sort of cart going by, a long way off. And there’s another noise. It’s slow, and rasping, and deeply contented. Qin Shuang sits back on her heels, dripping. “He’s SNORING!” she breathes. “In THAT! Oh, you good BOY! You LOSER! You WINNER!”",
        "It’s in the corner of the armoury, and the lid’s on a cord, so that it can be let up by inches. She’s written out the training on the inside, where he can see it. The storm’s on the third night.\n\n“That’s the bell!” says Qin Shuang, on her knees. *CRACK.* The chest jumps. “He’s only saying hello, Win! You say it BACK!” Nothing. *CRACK.* “WOOF!” yells Qin Shuang. She kicks you. “Woof,” you say. And then, from inside, there comes a small, hoarse, rusty sort of cough. All three of you are astonished. The lid goes up a finger. *CRACK*, says Heaven. “Hough!” says the chest. By midnight he’s got his front paws on the rim and his ears flat back, and he’s telling it, he’s TELLING it; and it’s rolling away down the valley, muttering. “It’s RUNNING!” she screams. “Winner, LOOK! He’s WON!”",
      ],
      thanks: [
        { label: "“He’s lucky to have you.”", tone: "righteous", reply: "“He’s NOT lucky! Look at him! He’s got one tooth!” The dog looks up at her as people look at a sunrise. She picks a bit of fur off her sleeve, and sticks it back in the box where it came from. “When I was small,” says Qin Shuang, “I used to think, if somebody would only get IN.” She slaps the lid shut, twice as hard as she needs to. “ANYWAY! It’s a really good box! You could post a HORSE in it!”" },
        { label: "“Is there room for one more?”", tone: "neutral", reply: "There isn’t. That becomes obvious almost at once. You’ve got an elbow in the ribs, and it isn’t yours; and there’s a tail going in your face; and she’s laughing so much that the hinges squeak. “Shut the LID!” says Qin Shuang. It’s black, and it smells of camphor and wet dog. For a little while nobody says anything. “It’s good, isn’t it?” she says, close by your ear, and very quietly for her. “You’d never think that it’d be good.” The dog sighs, and lies down on both of you." },
        { label: "“Same time tomorrow, Winner.”", tone: "demon", reply: "He salutes. That’s to say, he scratches; but she’s told everybody that he salutes. She’s painted WINNER over the hole, and under it there’s a tally. *Hens: lost. Cats: lost. That goose: lost, twice.* And there’s a long blank. And then, in fresh red, an inch high: *THUNDER*. She’s put a tick by it. She stands back to see whether it’s straight, and Winner leans on her leg, and falls over. “He’s got a BELT now,” says Qin Shuang. “Do you think he’d wear a belt?”" },
      ],
    },
  ],
  enough: [
    "I’m EMPTY! I’ve told you EVERYTHING! I’ve told you things that I hadn’t even told ME! Let’s go and hit something!",
    "That’s all the words I’ve got! You’ve had the lot! Come and do something with your HANDS! ...I didn’t mean... I meant ROCKS! Or COOKING!",
    "No more talking! My mouth’s tired! Did you know they could DO that? Sit there! We’ll just be here at each other for a bit!",
  ],
  bye: [
    "GO on, then! Tomorrow! I’ll be HERE! I live here!",
    "Fine! Go! I’ve got plenty to do! *She watches you all the way to the gate.* MIND THE THIRD STEP!",
    "Bye! BYE! ...Can you still hear me? GOOD! BYE!",
    "Go before I think of something else! ...WAIT! No. It’s gone. GO!",
  ],
};
