import type { VisitWords } from "./types";

// Lu Chen when you go to him: delighted, out of breath, and in the middle of doing something kind to an object.
const ARENA = { art: "halls/martial_arena_3", name: "The arena sand" };
const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };
const TOWER = { art: "halls/scripture_tower_3", name: "The Scripture Tower" };
const DORMITORY = { art: "halls/martial_arena_3", name: "The dormitory stair" };

export const VISIT_LUCHEN: VisitWords = {
  id: "luchen",
  home: ARENA,
  hello: {
    morning: [
      "BIG BROTHER! You’re up! It’s the best bit! Look, the sand’s got no footprints in it yet!",
      "Good morning! I’ve done four hundred cuts and I’ve had two breakfasts! Is it still early?",
      "I saluted you from the top wall! You were asleep! I did it anyway!",
    ],
    day: [
      "You came! I said that you’d come! I say it every day, and I’m right quite a LOT!",
      "Mind the rake, Big Brother! ...That’s all right! It gets me as well! Every time!",
      "I was just telling the post about you! It’s a very good listener! It’s oak!",
      "Sit down, sit down! That’s the good bench! It’s only got the one leg that thinks about it!",
    ],
    night: [
      "I’m being QUIET, Big Brother! They’re all asleep! Am I doing it?",
      "You can’t sleep either? I can! I only got up to see who it was! It’s you!",
      "I’ve got half a pie, and there are two of us! It’s as if the pie KNEW!",
    ],
  },
  back: ["You came BACK! Did you miss me? I’d only just started!", "Is it an ambush? It isn’t? Then it’s just nice! Come in!"],
  scenes: [
    {
      id: "luchen_vs_falling",
      place: ARENA,
      hour: "day",
      find: "“Today,” roars Lu Chen, “is FALLING OVER!” Thirty juniors are standing on the sand in rows. He throws his arms wide, shuts his eyes, and goes down flat on his face like a felled tree. There’s a pause. “Did you see that?” says the sand. “Did you see how I didn’t FIGHT it?” He bounces up with a beard of grit, and sees you, and his whole face opens. “Big Brother! We’ve done forwards! We’ve done off a wall! We were just about to do ‘hit very hard by somebody important’!” And thirty heads turn slowly round, with a dreadful hope in them.",
      answers: [
        {
          label: "Get in the row. Fall down with them.",
          tone: "righteous",
          reply: "You take the end of the back row, next to a boy with large ears, who stops breathing. “On THREE!” bawls Lu Chen. You haven’t been knocked down for some time. You’d forgotten that there’s a bit in the middle where nothing’s any use, and it’s rather peaceful. You land on your back. The sky’s very blue. All along the row there’s a sort of wondering silence, and then the boy with the ears says, to nobody, “He goes ‘oof’. Just the same as us.” “EVERYBODY goes ‘oof’!” cries Lu Chen, weeping with pride. “That’s the whole LESSON!”",
          later: "They’ve all been going ‘oof’ like you, Big Brother! All week! There’s a low one, and then a sort of dignified one after! I can do it! OOF!",
        },
        {
          label: "“And how do you get up again?”",
          tone: "neutral",
          reply: "He opens his mouth, and nothing’s in it. “You just... get up,” says Lu Chen. He lies down again to find out. They all come round to look. He gets as far as one elbow and stays there, thinking. “It’s the elbow!” he says. “And then you get cross, or you think about lunch, and there’s your knee! But first you’ve got to look about and see who else is down!” He’s forgotten that it’s a class. He has seized the nearest wrist, and that one takes the next, and the whole heap of them comes up off the sand hand over hand, like a rope. “I never knew I did that,” he says.",
        },
        {
          label: "Oblige them. All thirty.",
          tone: "demon",
          reply: "You take off your coat, fold it, and give it to the post. “Which of you is first?” It takes about four minutes. You never hurt one of them, and not one stays on his feet. They go down in rows, in heaps, over the rail and into the water butt, shouting their own names. Lu Chen comes at you twice, because he’s so happy. When it’s over there’s nothing to be heard but groaning, and it’s the groaning of people who have had the best morning of their lives. “I flew,” says a small voice from the butt. “I actually FLEW.” “Thank Big Brother nicely!” calls Lu Chen, from underneath the bench.",
          later: "There’s a waiting list, Big Brother! To be knocked down by you! It’s got sixty on it! The cook’s on it! I’m on it four times!",
        },
      ],
    },
    {
      id: "luchen_vs_horse",
      place: TOWER,
      find: "Somebody’s crying in the Scripture Tower, in great gulps, like a bucket going down a well. You find him behind the histories, on the floor, with his back against a shelf. There’s a fat red book shut on his knees. *The Hero of White Willow Pass*, it says. “It’s the HORSE, Big Brother!” says Lu Chen. His nose is scarlet. “She’s called Biscuit! She’s carried him all the way from the sea! And she’s got a bad leg, and it’s snowing, and there’s a page with a black line round it!” He clutches the book. “I haven’t turned it. I stopped. If I don’t turn it over, she’s still ALIVE.”",
      answers: [
        {
          label: "Sit down. Turn it over together.",
          tone: "righteous",
          reply: "He gives you half the book to hold. It takes some time. “Now,” says Lu Chen. “No. Now.” The page goes over. Neither of you says anything for the whole of it. She doesn’t get up again. The hero takes his coat off, in the snow, and puts it on her, and he walks the rest of the way in his shirt; and that’s why, it says, they’ve never put him on a horse in any of the statues. Lu Chen has got you round the neck. “He gave her his COAT,” he says at last, thickly. “I’d have done that.” Then he wipes his face on you, and turns back to the beginning.",
          later: "I finished it, Big Brother! He gets there! He’s so cold! And he opens a shop! And in the last line there’s a foal looking over the wall, and it doesn’t say WHOSE!",
        },
        {
          label: "“What if she wins the war?”",
          tone: "neutral",
          reply: "“Biscuit?” You take the book out of his arms, open it at some other place, and read him out what isn’t there. In the snow, says the page, the mare got up. She’d been resting. She bit the enemy general in the seat of his trousers. “She WOULD!” breathes Lu Chen. You read for an hour. Biscuit takes White Willow Pass. Biscuit is offered the hand of a princess, and asks for turnips. When you look up there are two librarians and an Elder standing at the end of the shelf. “I don’t recall that edition,” says the Elder. He’s sat down, though. “What did she do about the bridge?”",
          later: "They want the next bit, Big Brother! The Elder does! He’s been all through the catalogue! He says there’s a gap in the literature exactly the size of Biscuit!",
        },
        {
          label: "Take a brush to that page.",
          tone: "demon",
          reply: "He gasps. You turn the black-edged page over without letting him see it, and you read it, and your face doesn’t change. Then you strike out one line, dip the brush, and write another over it, large, in the hand which they use for treaties. You blow on it, and pass it back. *The horse was fine,* it says. Lu Chen looks at that, and at your seal underneath. “Can you DO that?” he whispers. “It’s done.” He sits there stroking the page with one finger. “It’s OFFICIAL,” he says, and he leans his head on the shelf and laughs with the tears still running into his ears.",
        },
      ],
    },
    {
      id: "luchen_vs_challenger",
      place: GATE,
      hour: "day",
      find: "There’s a boy on your stair with a rusty sword. He’s about sixteen, and he’s trembling so much that his hat’s moving. “Demon of Cloudpeak!” he cries. “Long have the... long have the nine...” He’s lost it. “Provinces,” somebody whispers. “Provinces! Groaned beneath your...” “HEEL,” whispers somebody. You look round the gatepost. It’s Lu Chen, and he’s got both fists under his chin and his eyes are swimming. “He walked from the COAST, Big Brother!” he says, in what he imagines to be an undertone. “He’s got a pause coming! It’s a really good pause! Don’t spoil it!”",
      answers: [
        {
          label: "Hear him out, to the last word.",
          tone: "righteous",
          reply: "You come out and stand there, and you give him your whole attention. There’s a part with a widow in it. When he comes to the pause, he does it well: you can hear a crow somewhere. “...and so I have COME,” the boy finishes, hoarsely. He looks at the sword, as if he’d hoped not to get this far. “That was very fine,” you tell him. “Have you eaten?” He bursts into tears. Lu Chen has already got an arm round him. “Mine had a lion in it!” he’s saying, as they go in. “Do you like soup? Everyone cries! I cried on the FLAGSTONES!”",
          later: "The boy off the stair’s called Peng Bo, and he’s got the room across from mine! He’s started work on a new speech! It’s about the soup!",
        },
        {
          label: "“From the top. With your chin up.”",
          tone: "neutral",
          reply: "“W-what?” says the boy. “I couldn’t hear you at the back,” you say; and you go and stand at the back. He does it again. “Slower,” calls Lu Chen. “Tell it to the lions!” By the fifth time he’s using his sword arm, and the watch has come out to listen. “GROANED!” he thunders. “Beneath your HEEL!” There’s a burst of clapping. He looks at the sword in his hand, and at all of you beaming at him, and he goes slowly crimson. “I don’t think I want to kill anyone,” the boy says. “I think that I just wanted to say it.”",
        },
        {
          label: "Give him a demon worth the walk.",
          tone: "demon",
          reply: "You let your cloak go, and your shadow runs down all the steps at once. The lamps burn blue. “WHO,” you ask, from everywhere, “has come so far to DIE?” The boy’s hair stands up on end. He doesn’t run. He makes a noise like a mouse, and finishes the speech, every word, with the wind tearing at it. Then you put the lamps back. “Good,” you tell him. “Most of them leave at the shadow.” He sits down all at once. “That was the best one you’ve EVER done!” Lu Chen is yelling. He’s holding the gatepost up; or it’s him. “Did you hear him? He never dropped a LINE!”",
          later: "He’s written home about you, Big Brother! The boy off the stair! I helped with the spelling! It says, ‘He is every bit as bad as they say, and there is a bath.’",
        },
      ],
    },
    {
      id: "luchen_vs_cupboard",
      place: DORMITORY,
      hour: "night",
      find: "It’s past midnight. Lu Chen’s sitting on a stool at the foot of the juniors’ stair with his sword drawn, in front of a broom cupboard. He sees you, and puts a finger to his lips so hard that he hurts himself. “I’m WHISPERING!” he says. A dog barks, two valleys off. He leans closer. “Little Cao says there’s something in there! He heard it! It goes ‘hhhuh’! So I said, go to sleep, I’ll watch it. I’ll watch it all night.” He’s looking at the cupboard with deep respect. You wait. It’s very quiet. Behind the thin wooden door, something goes: *hhhuh.*",
      answers: [
        {
          label: "Fetch a second stool.",
          tone: "righteous",
          reply: "So there are two of you. He takes the hinges and you take the latch. He tells you, in a roar that he’s sat on, about every barn he ever kept watch in. Neither of you suggests looking. About four there’s a scuffling on the stairs, and little Cao comes down in a blanket to see whether you’re still there; and behind him, in a string, there are six more. They look at the two swords, and the two stools, and go back up. “I know it’s only the drain,” Lu Chen says softly. It’s the first time you’ve ever heard him do it. “But it’s nice if somebody SITS here.”",
          later: "They all want a drain now, Big Brother! For the stool! I’ve had to tell them we take turns being scared! Little Cao’s doing Thursday, and he’s going to watch it for ME!",
        },
        {
          label: "Open the door.",
          tone: "neutral",
          reply: "Among the brooms, sitting on a bucket, there’s a big boy of seventeen with his knuckles in his mouth. He’s the one who lifts the gate bar by himself. *Hhhuh,* he goes. He’d thought that nobody could hear him in there. No one moves. Then Lu Chen puts down his sword, and gets into the cupboard. It’s a very small one. There’s some business with a mop. “I had a barrel,” you hear him say. “At Willow Ford! It was a good one, it didn’t leak! Is it your mum?” The big boy nods. “Shut the door, Big Brother,” says Lu Chen. “We’ll be out for breakfast! Could you tell Cao it’s a DRAIN?”",
        },
        {
          label: "Have a word with it, man to man.",
          tone: "demon",
          reply: "You crouch in front of the keyhole. “You know who I am,” you tell the cupboard, quite pleasantly. “This is my mountain, those are my boys, and that’s my broom. I’ve buried things that were older than you.” *Hh,* goes the cupboard; and stops. It doesn’t finish it. There’s a slow drip, and nothing else at all. “You scared a DRAIN,” breathes Lu Chen. There are bare feet all up the stairs behind you, in the dark, with nine or ten whispers. “He did it through the KEYHOLE.” “Did it say sorry?” By morning the place is so quiet that somebody has gone back to being worried.",
          later: "Little Cao talked to the drain himself last night! He did your voice! He said, ‘This is my BROOM,’ and it gurgled, and he only ran half of the way!",
        },
      ],
    },
  ],
  topics: [
    {
      id: "luchen_v_door",
      ask: "What did you spend your first wages on?",
      line: "A DOOR! *He’s so glad that you asked.* I’d never had one! We were always on the road, me and Master! And it was just standing there in a yard in Qingyun, with nothing behind it, and it was BLUE! I had to carry it about for a fortnight! I hadn’t got a room yet!",
      replies: [
        { say: "Where did you sleep, that fortnight?", back: "Behind it! I’d prop it up against a hedge, and get in the back, and shut it! It was so SNUG! And one night a farmer came past, and he knocked! On my door! He said good evening! Big Brother, I nearly cried! I said, ‘Come IN!’", later: "Somebody knocked on my door last night, Big Brother! It was only the wind! I got up and said good evening to it anyway!" },
        { say: "And where’s the door now?", back: "It’s on my room! Only it was a stable door before, so it opens in two halves! I shut the bottom and I leave the top! *He shows you how he leans on it.* Then you’re in, but you’re also OUT! I don’t know why they don’t make all of them like that!" },
      ],
    },
    {
      id: "luchen_v_shut",
      after: "luchen_v_door",
      by: 1,
      ask: "Do you ever shut the top half?",
      line: "Once. *He looks at his boots, and there’s hardly any shout in it.* The day of the year when Master... I shut the top, and I got in bed with my hat on. And then I could hear somebody breathing. For ages! And I opened it, and it was ALL of them, Big Brother! Down the whole passage! They’d brought a bun!",
      replies: [
        { say: "Just one bun?", back: "One! Between twenty-six of them! They’d been standing out there wondering how to divide it! *He wipes his nose on his wrist and starts to laugh.* So I said, right, line up! And we did it with a sword! Everybody got a crumb and a bit of the paper! Best bun I’ve ever had!", later: "I’ve bought a bun for Thursday, Big Brother! It’s for if anybody’s door’s shut! I’m carrying it round! It’s got a bit of fluff on it!" },
        { say: "What would he say, about that door?", back: "He’d say, ‘What do you want with that, lad? You’ll only have to paint it!’ *He’s got the voice exactly. He listens to it go.* And then he’d have gone out for a walk. And he’d have come back with some paint. *He nods, hard, several times.* Blue. He’d have said that it was all they had." },
      ],
    },
    {
      id: "luchen_v_sayings",
      ask: "Did your master ever get one wrong?",
      line: "Never! *A struggle takes place. It’s painful to watch.* ...‘You can eat any mushroom ONCE.’ I was ill for nine days, Big Brother! And ‘A bull’s only a big dog.’ And there was one about always paying for the window BEFORE the fight, and that’s good, but we never had any money, so we just had to stand there explaining!",
      replies: [
        { say: "Which was the best?", back: "‘If you’re the only one laughing, stop. If you’re the only one crying, don’t.’ *He says it straight off.* He said that one at a wedding! He was crying! He was the only one! He didn’t even know them, we’d come in to get out of the rain!", later: "I was the only one crying at the turnip show, Big Brother! And I thought, don’t stop! And then the judge went! And then EVERYBODY!" },
        { say: "Give me one of your own.", back: "Me? I haven’t got any! I’ve only got... *He looks round for help. His eye falls on the rake.* ‘If it hits you in the face every day, it’s your rake.’ *It’s quite silent. He turns to you, and his mouth has come open.* Big Brother. That’s GOOD. That’s about LIFE!", later: "I’ve got another one! I wrote it down! ‘Don’t salute with the hand that’s holding the soup!’ I’ve got a burn, but it’s TRUE!" },
      ],
    },
    {
      id: "luchen_v_ghost",
      ask: "Who darns the juniors’ robes at night?",
      line: "It’s a GHOST! *He looks over both shoulders.* It’s ever so neat! It leaves the thread tucked in! And it likes ribs, because I put some out for it, and in the morning there’s just the bone. And it swears, Big Brother! When it pricks its thumb! It’s got a very deep voice!",
      replies: [
        { say: "Lu Chen. You do know who it is.", back: "It’s a ghost. *He says it extremely firmly. Then he shuts one eye. Then, because he can’t do it, he shuts the other one as well.* He’d stop, Big Brother! If he thought that we knew! So we all know that we don’t! There’s thirty of us! We’ve had PRACTICES!", later: "I tore my sleeve on purpose, Big Brother! And in the morning it was done, and there was a note! From the GHOST! It said, ‘I saw you do that.’" },
        { say: "Leave it some thread as well.", back: "Oh! He’s been using his OWN? *He’s smitten to the heart. He’s already patting his pockets.* I’ll get the red! He’ll say that it’s too good for... I mean, it would, it’d go, ‘Whooo, that’s too good!’ I’ll put it by the ribs! And a thimble! What size d’you think a ghost’s thumb is? I’d say it’s ENORMOUS!" },
      ],
    },
    {
      id: "luchen_v_ears",
      ask: "What do the juniors ask you about me?",
      line: "Everything! If you sleep in a coffin! If you’ve got a tail! I say that I’ve not looked! *He scratches his ear.* And there’s one who only ever asks the one thing. Every rest day. He doesn’t ask if you’re strong. He says, ‘Does he know what I’m called?’ And I say, ‘He’s very busy!’",
      replies: [
        { say: "What’s he called?", back: "Cao! Little Cao, with the ears! He does the lamps on the north wall! He’s never missed one! He says them over to himself so as not to forget, he’s given them all... *He stops.* You’re going to say it to him. Aren’t you? In front of people! Oh, Big Brother! He’s going to walk into something!", later: "You said, ‘Good morning, Cao!’ He walked into the gate! And then he told the gate! He’s been telling people for DAYS, Big Brother, and he’s still got the mark!" },
        { say: "How many of their names do you know?", back: "All of them! It’s ninety-four! And their mums’! *He isn’t boasting, he’s surprised.* You’ve got to! Suppose something happened, and you had to shout, and you’d only got ‘You there!’ They’d all look round! And it’d only be the one of them that needed to!" },
      ],
    },
    {
      id: "luchen_v_lid",
      ask: "What became of that teacup lid?",
      line: "The one you BEAT me with? *He goes bright red, and puts a hand down the front of his robe.* I’ve got it here! I asked the cook for it! It’s on a string! It stopped an arrow, last spring! *He turns it round to show you a chip.* So that’s twice it’s saved me!",
      replies: [
        { say: "It only disarmed you, the first time.", back: "I know! And I’d climbed all that way to kill you! And I’d have DIED, Big Brother, you’d have been in every right! And you were having your TEA! *He tucks it back, and gives it a pat.* I think about that. If you’d been any less good I’d be in the valley.", later: "I’ve been teaching the lid, Big Brother! To the juniors! We’ve only got four cups left! But Cao took a broom off me with a SAUCER!" },
        { say: "Then the cup’s been without a lid.", back: "*You see this arrive. His hand flies to his chest.* All this TIME? It’s been going COLD? I never thought about the CUP! It must’ve thought... I’ve got to give it back! No, but it’s... could they VISIT? On rest days? I could just hold it over the top for a bit!", later: "They’ve met, Big Brother! The lid and the cup! I sat with them for an hour! It still fits! I didn’t like to listen!" },
      ],
    },
    {
      id: "luchen_v_wicked",
      ask: "What would you do if I went bad?",
      line: "*He doesn’t laugh. He stands up straight, and his voice comes out quite level.* I’ve thought about that. I’d go and stand in your doorway. I couldn’t beat you. I’d just stand in it. So that you’d have to look at me, before you went out. And I’d say, ‘Big Brother, have you had anything to eat?’",
      replies: [
        { say: "And if I walked through you?", back: "Then I’d know that it wasn’t you. *He swallows.* And I’d get up, and I’d go and find where you’d gone. You wouldn’t leave ME there! *It cracks right down the middle, and there he is again, wiping his eyes with his sleeve.* I don’t like this one! Can we do a different one? Ask me about DUCKS!", later: "I walked past your door last night, Big Brother! I wasn’t standing in it! I was only seeing if I’d FIT! I do! I fit really well!" },
        { say: "What would there be to eat?", back: "*It takes him a moment.* Noodles! I’d have brought noodles! I’d have to have them with me or it wouldn’t WORK! *He’s begun to grin, all wet.* You’d stand there being evil, and they’d be getting cold, and you can’t BEAR that! You’d say, ‘Give them here, then!’ And we’d sit down! And that’d be IT!" },
      ],
    },
    {
      id: "luchen_v_pie",
      ask: "Has anybody ever caught your eye?",
      line: "My EYE? *He’s gone the colour of a brick, from the neck up.* There’s a lady at the pie cart! At Lower Bell! She’s got flour on her, just here! And I went up to her, and I saluted, and she saluted BACK, Big Brother! With the pie slice! And I turned round and walked straight down the well!",
      replies: [
        { say: "Did she pull you out?", back: "She did! She just put one arm down! She’s so STRONG! She said, ‘You’ve dropped your pie,’ and it was in there with me! And I’d eaten it! Because I was nervous! *He hides his face in his elbow.* I can’t ever go back! I go every Thursday!", later: "I went back to the pie cart, Big Brother! And there’s a RAIL round that well now! She’s painted it! She’s painted it BLUE!" },
        { say: "What’s her name?", back: "I don’t KNOW! I know all the pies! I’ve asked about every single pie! And each time I get to the end I think, now! And I say, ‘And what’s that one?’ And it’s a pie I’ve had! *He sinks down on the bench.* I’ve had nineteen pies, Big Brother. I’m quite ill." },
      ],
    },
    {
      id: "luchen_v_pietwo",
      after: "luchen_v_pie",
      ask: "How are things with the pie lady?",
      line: "She’s called SONG NUAN! I asked! It just came OUT! I said, ‘What’s that?’ and she said ‘Leek,’ and I said, ‘No, YOU!’ *He’s walking up and down.* And she wants to know what I’m like when I’m not buying anything! And I don’t know, Big Brother! I’ve only ever met me at the CART!",
      replies: [
        { say: "Ask her to come and watch a drill.", back: "She CAME! That’s what I’m... it was yesterday! She stood by the rail! And I did the Azure Cloud, the big one, with the leap, and I landed it, and I looked round! And she was showing Cao how to hold the POT! She said, ‘Very nice. Do your boots always come off?’ *He’s blissful.* She NOTICED!", later: "Song Nuan’s been teaching me pastry, Big Brother! She says that I’ve got the shoulders for it, but I’ve got to stop apologising to the dough!" },
        { say: "What do YOU think you’re like?", back: "Loud! *He gives it honest thought.* Late! I’m good at gates! I never know when it’s my turn! *He slows down; he looks at his big hands.* I don’t leave. I think that’s the main one. Would you say that? To a lady? With the noise?" },
      ],
    },
    {
      id: "luchen_v_cross",
      ask: "I’ve never once seen you angry. Why?",
      line: "I’m no good at it! I get as far as my eyebrows, and then I think, he’s probably had a horrible morning! *He demonstrates. It looks like a man with a crumb in his eye.* I’ve only done it properly once. They had to send for Lin Yue. I’d gone quiet, and they thought that I’d had a stroke.",
      replies: [
        { say: "Who was it?", back: "A captain. A visiting one. He’d made a junior stand in the rain and say that he was nothing. Forty times. He was counting. *There isn’t an exclamation mark anywhere.* I went and stood next to the boy. And when he said it, I said, ‘He’s Ding Lei, and he’s got a cold.’ I said that forty times, too." },
        { say: "Show me the eyebrows again.", back: "Is it that bad? *He tries it harder. One goes up.* That’s my best one! I do it at bandits! And they say, ‘Are you all right, friend?’ And I say, ‘No! You’re doing BANDITRY!’ And then we sort of get talking! There are two of them on the gate now! They’re LOVELY!", later: "I’ve been practising being cross in a bucket of water! And Han Feng came by, and he looked in the bucket as well, and he said, ‘What’s it done?’" },
      ],
    },
  ],
  favours: [
    {
      id: "luchen_vf_armour",
      title: "Armour that fits",
      glyph: "甲",
      ask: "What happened to your breastplate?",
      asked: "“I haven’t got one!” says Lu Chen. “I’ve never had one! Master always said, ‘Armour’s what you wear instead of ducking!’” He’s rather proud of it. Then something else comes into his face, and he sits down on the edge of the ring. “Only it’s Cao. He was on patrol on Monday, and he got hit by a branch, and he’d not got his on. He’d left it on his bed. And I said, ‘WHY?’ And he said, ‘You don’t wear one.’”\n\nHe pulls at a thread. “They all do it. They’ve all left them on their beds, Big Brother. Because of me. I’ve been to the stores. There’s one that nearly goes round.” He holds up his hands a good foot apart. “I don’t mind being hit! I’m used to it! But if I’ve got to be the thing they’re copying, I’d like it to be a good one.”",
      answers: [
        { label: "“Make it wide. For whoever’s behind you.”", tone: "righteous", reply: "“Behind me?” He looks round. There’s nobody there just now, but you can see him count them in. He spreads out his arms; he puts his feet apart, and hunches, and tries how much of the arena he can hide. “With big shoulders!” says Lu Chen. “And a cloak! Then I could get two of the small ones under it!” He paces out how far. “It isn’t for ME at all, then,” he says, and lets out a huge breath, like someone who’s been told he can keep the dog." },
        { label: "“Shine it, so they all want one.”", tone: "neutral", reply: "“You mean, show OFF?” He whispers it. “Master said that a peacock’s only a chicken with...” “It’s a trick,” you tell him. “You’d be tricking them into not dying.” He thinks about that with his whole face. “So the shinier it is,” he says slowly, “the SAFER they are. So I’d have to be really, really...” He can’t finish. He has to get up and run once round the arena. “I’d be doing it for THEM!” you hear him shout, from the other side. “I’d HATE it!”" },
        { label: "“Something that says ‘go home’.”", tone: "demon", reply: "“Frightening?” His eyes are like plates. “ME?” He tries a scowl on the post. The post bears up. “If they took one look,” you say, “and thought better of it, you’d never have to draw.” It goes in; you see it reach the bottom. “Nobody’d get hurt,” says Lu Chen. “Not them EITHER! They’d all just go back to their mums!” He has another go at the post, with his jaw out. “Is this it? Is this scary? I’m thinking of somebody who’s mean to a DUCK!”" },
      ],
      needs: [
        { kind: "resource", key: "starsteel", qty: 12, use: "The plates. He dents everything else" },
        { kind: "resource", key: "beast_hide", qty: 10, use: "Straps, all of them double" },
        { kind: "resource", key: "galena", qty: 4, use: "To silver it, right up to the ears" },
      ],
      bring: "“Hold your arms out.”",
      made: [
        "He keeps his eyes shut while you buckle him in. Twenty-six juniors are sitting on the rail. Not one of them has ever been so quiet.\n\nIt’s silver. It goes from his throat to his knees, with great curled plates on the shoulders and a blue stone at the belt, and a cloak behind it that’s as blue as his door. “Can I look?” says Lu Chen. He looks down. He doesn’t say a word. He lifts one arm, and it doesn’t catch; and then he feels something at the back of his knees. Little Cao has slid down off the rail, and gone round, and got in underneath the cloak. After him comes another. “How many?” says Lu Chen hoarsely. “Five,” says the cloak. “There’s room.” He’s got the sword out in front of him, and it has lit up blue from end to end, as if somebody had told it a secret.",
        "He keeps his eyes shut while you buckle him in. Twenty-six juniors are sitting on the rail. Not one of them has ever been so quiet.\n\nThe sun gets over the wall just as he steps out. There’s a noise like people seeing fireworks. It’s silver from his throat to his knees, with curls and clouds beaten into it, and a blue cloak blowing off his shoulders; and his sword’s taken fire, all blue, out of pure high spirits. Lu Chen opens one eye. “Is it SHOWING OFF?” he says. “Dreadfully,” you tell him. He turns round slowly, so that they can see the back. The rail’s empty. There’s a stampede going up the dormitory stairs. You can hear them all the way from here: straps, and clanking, and twenty-six voices shouting, “That’s MINE! Where’s MINE?”",
        "He keeps his eyes shut while you buckle him in. Twenty-six juniors are sitting on the rail. Not one of them has ever been so quiet.\n\nIt’s silver, and there’s a great deal of it. The shoulders curl up like waves. The cloak goes off behind him like bad weather. He draws, and his sword burns blue all along the edge, and he looks at them from under his brows. It’s simply Lu Chen, wondering whether it fits. But four crows leave the wall; and a pedlar who had been coming up the stair with some rather doubtful medicines turns round and starts going down it. “I didn’t DO anything!” says Lu Chen. He watches the pedlar out of sight. Then his voice goes very small. “Big Brother. He’s gone HOME.”",
      ],
      thanks: [
        { label: "Knock on it. “Anyone in?”", tone: "neutral", reply: "It rings like a good pot. “ME!” says Lu Chen. “I’m in! It’s so ROOMY!” He has the juniors do it, one by one, and answers to all of them. It’s nearly dark by the time he lets you undo it; and then he sits with it in his lap, breathing on it and rubbing it with his cuff. “I’m going to put it on my bed,” he says. He sees your face. “To SHOW it! Just to show it! And then I’m putting it straight back on!”" },
        { label: "“Your master would’ve ducked.”", tone: "demon", reply: "He laughs so suddenly that something comes undone. “He WOULD! He’d have gone, ‘What’s that, lad, a stove?’” He looks at himself, all the way down, and the laugh goes on, but slower. “He never had anybody to be copied by, though,” says Lu Chen. “It was only me. And I was already doing everything he did.” He’s fastening the strap again. It takes him two goes. “I’d have liked him to have had one of these,” he says. “Just for the one morning.” Then he puts back his shoulders, and it shines." },
        { label: "Salute him.", tone: "righteous", reply: "You do it properly, with your heels together. Nobody has ever done that to him first. His arm starts to come up, and gets lost on the way. His chin’s going. “I’ve got to... I can’t get at my nose,” says Lu Chen in a strangled voice. “It’s the ELBOWS.” He can’t bend them far enough. A very small junior climbs up on the rail with a handkerchief, and does it for him. “Thank you, Cao,” he says. And then he finds his forehead at last, with a clang you could hear at Lower Bell." },
      ],
      look: "battle",
    },
    {
      id: "luchen_vf_lions",
      title: "A scarf for the left-hand lion",
      glyph: "獅",
      ask: "Is that knitting?",
      asked: "“It’s NOT!” Lu Chen has thrown himself on top of it. There’s a needle sticking up through his hair. He looks at you; he can’t keep it up. “It’s for the lions,” he says. “The gate ones! They’re out there all night, Big Brother! It’s been SNOWING on them! And I know they’re stone, everybody keeps telling me that they’re stone, but nobody’s ever ASKED!”\n\nHe unrolls it. It starts out quite straight. After a foot or so it gets wider, for no reason, and there’s a leaf in it. “That one’s for the right-hand lion. It’s taken me since the autumn. A gho... a friend showed me how.” He strokes it. “And I’ve run out. And I’ve been past them every morning, and I say good morning, and I can’t look at the LEFT one. He’s seen me measuring.”",
      answers: [
        { label: "“One scarf, then. For the pair of them.”", tone: "righteous", reply: "“One? But there’s a whole GATE in between!” You see him pace it in his mind, all eleven strides, and what it’d look like, going from the one neck to the other. “Over the top,” says Lu Chen. “It’d have to go over the top! And everyone who came in would come in UNDER it!” He’s sat straight down, and found the end, and joined on. “So they’d be holding hands,” he says to the needles. “Sort of. They’ve been looking at each other for ten thousand YEARS.”" },
        { label: "“What does he like? The left one.”", tone: "neutral", reply: "It’s the right question. He’s so grateful to be asked it. “He’s the serious one!” says Lu Chen. “He’s got his mouth shut! The other one’s got his open, he’s the one who does all the talking. That’s why I did him first. He’d SAID.” He’s chewing the end of a needle. “I think he’d say that he didn’t want anything. He’d say, ‘Oh, don’t trouble about me.’” He’s silent for a bit. “I bet he’d like tassels,” he says." },
        { label: "“Something with fangs on.”", tone: "demon", reply: "“On a SCARF?” “He’s got a gate to hold. You can’t send him out in stripes.” Lu Chen looks at his stripes. He thinks about bandits, coming up in the dark, and what they’d see. “FLAMES,” he says. “Red ones! And teeth all along the edge!” He’s drawing it with a finger in the snow. It has eyes as well. It’s got a sort of tail. “And it could still be soft,” he says, with sudden anxiety. “On the inside? Where it’s only him?”" },
      ],
      needs: [
        { kind: "resource", key: "yak_wool", qty: 10, use: "A lion’s neck is as thick as a barrel" },
        { kind: "resource", key: "bamboo_core", qty: 4, use: "Needles. He’s snapped nine pairs" },
      ],
      bring: "Take him the wool",
      made: [
        "He’s up a ladder at midnight, in the snow, with a lamp in his teeth. You’ve got the other end.\n\nIt goes twice round the right-hand lion, up the post, along under the eaves, and down the other side; and it’s forty feet long, and nowhere the same width. “Pull!” says Lu Chen, round the lamp. “Not too hard! He’s got a NECK!” In the morning there’s a yellow line of sun on the snow, and the whole gate’s wearing it. The first carter of the day stops his mules. He looks up; he takes off his own hat, going under. By noon somebody’s hung a pair of mittens on it. “Look at his FACE,” says Lu Chen. You look at it. It’s a stone lion. But you’d have to say that it does look as if it had just been told something nice.",
        "He’s up a ladder at midnight, in the snow, with a lamp in his teeth. You’re holding the bottom.\n\nIt’s dark blue, and quite plain. He has unpicked it four times. There are eleven tassels, and each one’s been combed. He winds it round, and tucks the end in, and does something to the front of it; and then he stops where he is, up there, with his hand flat on the big cold cheek. He says something. You can’t hear what. He comes down very slowly. “I told him sorry that he was second,” says Lu Chen. In the morning there’s new snow on everything. It’s on the wall, it’s on the ladder and all over the right-hand lion’s stripes. There isn’t a flake on the left one’s. “He’s SHAKEN it off,” whispers Lu Chen. “He’s keeping it NICE.”",
        "He’s up a ladder at midnight, in the snow, with a lamp in his teeth. You’re holding the bottom.\n\nIt’s red. It’s got flames, and it’s got teeth, and it’s got eleven eyes, no two of which are looking at the same thing. Round the left-hand lion’s neck, by lamplight, it’s truly horrible. “GRRR!” says Lu Chen, delighted, and falls off the ladder. In the morning there’s a line of tracks in the snow. Three men came up the stair in the small hours, in soft boots, close together. You can see where they stopped. And you can see where they turned round, and that they weren’t close together at all by then, and that one of them had left a boot. “He did it by HIMSELF!” says Lu Chen. He turns up the edge of the scarf to look. It’s fleece, on the inside, and somebody’s embroidered it: *Well done.*",
      ],
      thanks: [
        { label: "Wish them both good morning.", tone: "righteous", reply: "You do the right one, and then the left, by the depth of a bow, as one does with ambassadors. Lu Chen’s standing beside you with his hands behind him, trying to look as if it were nothing. “He LIKED that,” he says, out of the side of his mouth. “He’s not used to being spoken to first!” You go on in under the gate. When you look back he’s still there. He’s listening, with his head on one side. He nods. “He says it doesn’t itch!” Lu Chen shouts after you." },
        { label: "“Where’s mine?”", tone: "demon", reply: "It’s meant as a joke. He turns pale. “Don’t look in the box,” says Lu Chen. “What box?” “There ISN’T a box!” He’s got his back against a box. You wait. You’ve seen men stand up to torture for longer. “It isn’t FINISHED,” he bursts out. “It was going to be for your birthday, and I don’t know when your birthday is, so I’ve just been going as fast as I CAN!” It’s black. It’s about nine feet long already. There’s a leaf in it, and in one corner, in white, a very small teacup." },
        { label: "Knit him a row. Badly.", tone: "neutral", reply: "“Under, and round, and THROUGH!” He has your elbows in his hands. It’s harder than it looks. You drop one, and it runs all the way back to the beginning, and the two of you have to chase it across the guardroom floor. “That’s all right!” says Lu Chen. “That happens! You just make friends with the hole!” The watch come in and give advice. At the end of an hour you’ve done one row. He looks at it for a long time. Then he casts off, very tenderly, and puts it on the cat." },
      ],
    },
  ],
  enough: [
    "I’ve told you ALL of it, Big Brother! There’s none left! We’ll have to go and do something, so that there’s more!",
    "I’ve gone hoarse! Listen! ...That’s me shouting! Come on, let’s just hit things, side by side!",
    "Master always said that when the talk runs out, you go for a walk and find some! I’ll get my hat!",
  ],
  bye: ["Goodbye, Big Brother! I’ll wave until you’re out of sight! It’s quite a long way!", "Mind the rake!", "Come back tomorrow! Or later! Or you could just NOT GO!", "I’m saluting! You can’t see it, I’m behind you! But I AM!"],
};
