import type { TableWords } from "./types";

// War-Queen Feng Ling across a table: everything is a wager, she cheats openly and badly, pays in misspelt IOUs, plays as
// she charges, and is happiest of all when somebody beats her fair. Tiles, with all their little characters, are her Ashfall.
export const TABLE_FENGLING: TableWords = {
  id: "fengling",
  love: ["pitch", "four"],
  poor: "tiles",
  pick: {
    tiles: `Tiles. All those bloody little characters. Fine! I know eleven of them now. Twelve. That one’s a duck.`,
    four: `Ha! Four in a line. That’s not a game, that’s a cavalry charge. What are we betting?`,
    draughts: `You jump on them and they’re gone. Finally, a game somebody sensible invented.`,
    shogi: `You catch his men and they fight for you. That’s how I got half my banners, pretty one.`,
    crane: `You want me to hit a paper bird, gently. Gently. Gods. Stand behind something.`,
    pitch: `Throwing things in a pot! I paid for my first saddle this way. Roll your sleeves up.`,
  },
  greet: {
    first: `Sit, villain. House rules: I cheat, you’re allowed to catch me, and nobody plays for nothing. What have you got on you? Buttons? Buttons’ll do. Ha! You look worried. Good.`,
    day: [
      `There he is! Sit. I’ve bet Bao two flagons on this, so don’t embarrass me by winning quick.`,
      `Budge up. I’ve been in the saddle since before dawn and my arse has filed a complaint.`,
      `Pretty one! Bring that lamp nearer. I want to see your face when I rob you.`,
      `You’re late. I’ve eaten your half. It was good, too.`,
      `Sit, sit. My captains are arguing about latrines, and I told them I’d been captured.`,
    ],
    night: [
      `The wine’s warm and I’ve sent the lads off. Boots off, villain. I play better with my feet in somebody’s lap.`,
      `No coin tonight. I’ve thought of something better to bet, and you’re wearing it.`,
      `Hush, everybody’s asleep. Come here. If we’re quiet, we’ll get one whole game in before I stop wanting to.`,
    ],
    soon: [
      `Ha! Couldn’t stay away! That’s a button Bao owes me.`,
      `Again? You’ve not even had time to get hungry. Sit. I’m not asking. I’m grinning.`,
      `Back for your buttons, are you? Too late. I’ve sewn one on.`,
    ],
    missed: [
      `Where in the nine hells have you been? I beat everyone here. Twice. They cry, villain. It’s no fun when they cry.`,
      `So you’re alive. Good. I’d packed a saddlebag to come and check. It’s still packed. Shut up.`,
      `Days, that was. I know how many because the bugler’s started asking me if I’m all right. Me! Sit down.`,
    ],
    afterWin: [
      `There’s the bastard who beat me. *She shoves the good cushion at you.* Fair, too. I told the whole camp. I was that proud.`,
      `I’ve worked out how you did it last time. You were better. Rotten trick. Do it again.`,
      `You’ve got my belt buckle, my flask and Tuesday’s dinner. I’m here to win back the dinner.`,
    ],
    afterLoss: [
      `Come to lose some more? That’s the spirit! That’s what I like about you. No sense of danger.`,
      `Don’t sulk, pretty one. I had something up both sleeves. You caught the one. Points for that.`,
      `I wore your button all day. A captain asked if it was a medal. I said yes.`,
    ],
  },
  checkIn: {
    ask: [
      `Right. Before I fleece you. You all right? Properly. I count everybody in at the gate, and you’re everybody.`,
      `Report, villain. Fed? Slept? Bleeding anywhere you haven’t mentioned?`,
      `Hang on. Look at me. What sort of day’s that face had?`,
    ],
    moods: {
      good: {
        say: `Good. It was a good one.`,
        back: `Ha! *She thumps the table and both cups jump.* Then we’re drinking to it. No, I don’t need the reason. A good day’s like a found chicken. You don’t ask, you put the pot on.`,
        later: `You had a good day, last time you sat there. I’ve been telling people about it like it was mine.`,
      },
      tired: {
        say: `Dead on my feet.`,
        back: `Right. Boots. Give. *She has your heel in her lap already.* I’ve carried men in off the glass in better shape than you. Eat that, lean on me, and play badly. I’ll wake you if you win.`,
        later: `You nodded off on my shoulder last time. I sat there till my arm went dead. Didn’t move it. Don’t make a thing of it.`,
      },
      rough: {
        say: `Bad. Let’s just play.`,
        back: `Then we’ll play. *She pushes the good wine over, and doesn’t crack a joke.* My lot have a rule for days like that. You sit next to somebody. That’s it. That’s the whole rule. Budge up.`,
        later: `That bad day of yours. I’ve been carrying it round. If it’s got a name and a neck, villain, you’ve only to point.`,
      },
      missed: {
        say: `I missed you, you brute.`,
        back: `You… *She goes red from the collar up.* You can’t just say that! There’s supposed to be a bit of an ambush first! Gods. Me too. All right? Me too. Play something, quick.`,
        later: `You said you’d missed me, straight out, sitting there. I walked into a tent pole after. Bao saw.`,
      },
    },
  },
  quips: {
    yours: [
      `Oh, you filthy, beautiful cheat.`,
      `Ha! Right in the ribs!`,
      `Who let you do that? I want names.`,
      `Good. Hurts. Again.`,
      `I’d promote you if you weren’t the enemy.`,
      `That’s going in the letters home.`,
    ],
    hers: [
      `And over the wall she comes!`,
      `Count your buttons, pretty one.`,
      `Did you blink? You blinked.`,
      `Drums, please. No? I’ll do them myself.`,
      `That’s called finesse. Yan Ming taught me the word.`,
      `Eat ash! Sorry. Force of habit.`,
    ],
    think: [
      `Come on, come on. Grass grows. Empires fall.`,
      `What? Nothing up my sleeve. Different sleeve.`,
      `You go very still when you think. Like a cat. I like it.`,
      `You want that last dumpling? No? Gone.`,
      `I’m planning. This is my planning face.`,
      `Ma always said, if in doubt, shout.`,
    ],
    ahead: [
      `Surrender! I treat my prisoners very well.`,
      `I should’ve bet the horse.`,
      `Look at you, going down with your flag up. Lovely.`,
      `Want a hint? It’ll cost you a boot.`,
    ],
    behind: [
      `This is a feigned retreat. It’s a very long one.`,
      `Look! Over there! A yak! …Worth a try.`,
      `Right. Now I’m awake.`,
      `I’ve been worse off than this with fewer teeth.`,
    ],
    night: [
      `Keep looking down my shirt. It’s tactical.`,
      `My foot’s not cheating. My foot’s just friendly.`,
      `Loser strips. I’ve just made that a rule.`,
      `You’re warm. Stay there. Play with your left.`,
      `I had a plan. Then you rolled your sleeves up.`,
      `Lose quicker, villain. I’m getting ideas.`,
    ],
  },
  lost: [
    `HA! Beaten! Fair and square! *She grabs your face and shakes it.* Nobody ever does that! Ask me something. Go on, I’ll even tell the truth.`,
    `You got me. I cheated twice, and you still got me. I’m not even angry. I’m a bit in awe.`,
    `Down goes the War-Queen. Don’t help her up. She likes the view.`,
    `Fine. I owe you… hang on, how do you spell ‘one night’s wine’? Never mind. I’ll draw it.`,
  ],
  won: [
    `VICTORY! *Somewhere, a sentry cheers out of habit.* Turn out your pockets, pretty one.`,
    `Mine! And I only cheated the once. Honest. All right, twice, but the second one was just for fun.`,
    `You lost like a proper soldier. Swearing, and to the last man. Come here, I’ll buy you a drink.`,
    `I win, so I get your cloak. You get to come and fetch it back. See? Everyone’s happy.`,
  ],
  draw: [
    `Draw? There’s no draw! Arm-wrestle me for it. Elbow down, villain.`,
    `Neither of us. Huh. Like two goats on a bridge. I suppose we’ll have to be polite.`,
  ],
  talks: [
    {
      id: "fengling_wink",
      line: `Watch this. *Both her eyes screw shut, and open.* That was a wink. How was it? Yan Ming says I look like I’ve got sand in them, but she’s jealous.`,
      replies: [
        {
          say: `Devastating. My knees went.`,
          back: `Did they? Ha! I knew it! Forty captains I’ve terrified in my time, and not one of them ever got the wink. That’s for you. *She does it again.* How’s the knees now?`,
          later: `Been practising. *One eye shuts, the other twitches like a landed fish.* That’s nearly it. I’ve frightened two sentries.`,
        },
        {
          say: `You closed both of them.`,
          back: `I did not. *She tries again, with a finger holding the left one open.* …Did I? All this time? I winked at an ambassador, villain. He asked if I needed to sit down.`,
        },
        {
          say: `Try it on one side only.`,
          back: `I am! That side! *Her whole cheek joins in, and then an ear.* Gods, it’s like getting one ox out of a team of two. Stop laughing. You’re the drill sergeant here. Drill me.`,
        },
      ],
    },
    {
      id: "fengling_horse",
      line: `My horse has bitten another envoy. I call him Breakfast. The men think it’s because he starts my day. It’s so he remembers what he’ll be if he throws me.`,
      replies: [
        {
          say: `Does it work?`,
          back: `Does it hell. He threw me into a duck pond in front of the Iron Mothers. I got up, looked him in the eye, and said ‘with onions’. He was sweet as honey for a week.`,
        },
        {
          say: `He likes me.`,
          back: `He likes your sleeves. You keep apples in them. I’ve seen you, going round the back when you think I’m in council, whispering to him like a pair of thieves. *She is trying not to beam.* Don’t stop.`,
          later: `Breakfast’s been watching the road for you. He pretends he’s looking at the grass. Don’t know where he gets it from.`,
        },
      ],
    },
    {
      id: "fengling_marriage",
      line: `One of my lancers came to me for marriage advice today. Me! Nineteen, ears like jug handles. Wants to know how you tell a girl you like her. I told him to steal something of hers and then lose a fight about it.`,
      replies: [
        {
          say: `That’s dreadful advice.`,
          back: `It worked on you! *She stops, and hears it.* I mean, you… I took your war tribute, didn’t I? And then we had that fight, and… Huh. Gods. I’ve only got the one trick.`,
        },
        {
          say: `He could just say it.`,
          back: `Just say it. With his mouth. To her face. *She shudders all the way down.* I’ve gone up ladders under boiling oil, villain, and that’s worse. You do it like it’s nothing. I’ve never told you how that floors me.`,
          later: `Jug-Ears told her. Straight out, like you said. She hit him with a bucket, and they’re walking out. I’m calling it your victory.`,
        },
        {
          say: `What did he steal?`,
          back: `Her bucket! Her only bucket! She had to queue for water with a hat! *She is wiping her eyes.* She’ll marry him or she’ll drown him. Either way, that lad’s going to have a life.`,
        },
      ],
    },
    {
      id: "fengling_iou",
      line: `Here. What I owe you from last time. *It is a scrap of hide, written with a fist.* ‘I OW YOU WUN GOOT’. I did it myself. No scribe.`,
      replies: [
        {
          say: `I’ll never cash it in.`,
          back: `You what? It’s good for a goat! It’s a real goat! *She watches you fold it, small, and put it inside your robe, and she runs out of noise.* …Oh. All right. Keep it, then. Idiot.`,
          later: `Wrote you a new one. Practised it. *The scrap says ‘I OWE YOU ONE GOAT’.* Every stroke. Check it. Go on. Check it.`,
        },
        {
          say: `The goat is spelled wrong.`,
          back: `The goat can’t read either. *She snatches it back and squints.* Where? Show me. No, don’t write it for me. Draw it on my hand. I remember it better off a hand.`,
        },
        {
          say: `What did I win a goat for?`,
          back: `Third round, night of the bad plum wine. You bet your boots, I bet a goat, and Bao was judge until he fell off the barrel. You don’t remember? Ha! Then it was two boots and I won. Pay up.`,
        },
      ],
    },
    {
      id: "fengling_bugler",
      line: `New bugler. Twelve years old. Only knows the retreat. Every dawn, there it goes, and three hundred hard men sit bolt upright and start packing. I haven’t the heart to tell him.`,
      replies: [
        {
          say: `Teach him another tune.`,
          back: `I tried! I sang it to him. Now he plays it exactly how I sang it. The horse ran away. *She shakes her head, fondly.* He practises behind the kitchens. I’ll die before I stop him.`,
          later: `The brat’s got the reveille! Nearly. It ends on a sort of duck. The whole camp’s started doing the duck.`,
        },
        {
          say: `Make retreat mean ‘good morning’.`,
          back: `Change what it means. *A slow, wicked grin.* And the first poor sod who attacks at dawn hears us sound the retreat, and three thousand of us get up and put the kettle on. That’s an order now.`,
        },
      ],
    },
    {
      id: "fengling_quiet",
      line: `Rode through a village today. Nobody ran. There was an old girl shelling peas, and she looked up, and said ‘afternoon’, and went back to her peas. I’ve been a bit strange ever since.`,
      replies: [
        {
          say: `That’s what winning looks like.`,
          back: `Peas. *She turns her cup round and round.* I always thought it’d be louder. Eighteen years of drums, and it’s some old girl who can’t be bothered to be scared of me. I want to go back and shell some.`,
          later: `I went back. Shelled a whole basket. She says I’m slow and I’ve hands like shovels. I’m invited again.`,
        },
        {
          say: `Did you say it back?`,
          back: `I panicked and saluted her. *She groans into her hands.* She saluted back! With a pea pod! I rode a whole li before I dared look round, and she was still doing it.`,
        },
      ],
    },
    {
      id: "fengling_hawkgame",
      line: `Hawk came. Ice-face has made her move. One move a letter, six years we’ve been at it. She thinks she’s winning. I’ve not told her I lost track of the whole thing in the second winter.`,
      replies: [
        {
          say: `Then how do you answer?`,
          back: `I put the first thing that comes into my head. Last month I moved something I don’t think I’ve got. She wrote back ‘a bold and disturbing line’. *She is wheezing.* She was up all night! Ruan told Bao!`,
        },
        {
          say: `I’ll keep that secret.`,
          back: `You’d better. If she finds out, she’ll stop, and then what’ll I do at new moon? *It is out before she can catch it.* I mean, good riddance. How else will I know she’s miserable? Play.`,
          later: `She’s moved again. Wrote ‘your rival’ at the bottom, same as ever. I’ve sent my horse left. I don’t think I’ve got a horse. She’ll be up for days.`,
        },
      ],
    },
    {
      id: "fengling_soap",
      line: `You smell nice. What is that? Mine’s horse, smoke, and whatever’s in the green pot. The green pot’s for saddles. I found that out last week.`,
      replies: [
        {
          say: `I like the way you smell.`,
          back: `You like horse and saddle grease. You’re not right in the head, pretty one. *But she shifts her chair a good bit closer, as if by accident, and stays there.*`,
          later: `I put the green pot on again. Special. Don’t say I never dress up for you.`,
        },
        {
          say: `I’ll send you some soap.`,
          back: `Not the lily one! Officers’ women wore lily, and they’d hold their noses when the baggage train went by. *She waves it off like a fly.* Something with a bit of bite. Ginger. You could eat it in a siege.`,
        },
      ],
    },
    {
      id: "fengling_n_quiet",
      night: true,
      line: `Bao asked me this morning, very polite, if the War-Queen was in pain last night. He’d heard shouting. I said it was leg cramp. He said, ‘Both legs, my lady?’`,
      replies: [
        {
          say: `We could try being quiet.`,
          back: `We could. *She thinks about it, really thinks, with her heel sliding up your calf.* No. No, I don’t think we could. I’m not built for it. I’ll move Bao. Bao’s portable.`,
        },
        {
          say: `Both legs, as I recall.`,
          back: `Ha! Stop it. They’ll hear. *She laughs into your shoulder until it shakes you both.* Both legs. For a good long while. I had to walk it off.`,
          later: `Bao’s pitched his tent forty paces further out. He’s left us a note. It says ‘for morale’.`,
        },
      ],
    },
    {
      id: "fengling_n_stay",
      night: true,
      line: `I used to throw them out before the drums, you know. Didn’t like anybody seeing me asleep. You, I tripped over my own boots this morning going out quiet so you’d not wake. In my own tent!`,
      replies: [
        {
          say: `I was awake. I watched.`,
          back: `You… I had one boot on! I was hopping! *She hides her whole face against your neck, and it is burning.* And you just lay there. What was I like? No. Don’t. …What was I like?`,
          later: `Left by the front this morning. Stamped, even. You can’t say I don’t learn.`,
        },
        {
          say: `Next time, don’t go.`,
          back: `There’s a camp. There’s drills. *Your hand is on her neck, and she loses the third thing.* They know which end’s the spear. Say it again at dawn, when I’ve got my trousers on. See what happens.`,
        },
      ],
    },
    {
      id: "fengling_n_strip",
      night: true,
      line: `New stakes. You take something off me, I lose something. *She is down to a red shirt and one sock, and looks delighted.* I’ll be honest with you, pretty one. I’ve not been trying since the belt.`,
      replies: [
        {
          say: `I noticed at the bracers.`,
          back: `And you said nothing! You just kept winning, with that face on! *She drapes the sock on your ear.* There. That leaves one shirt, and I’ve never been so badly outmanned in my life.`,
        },
        {
          say: `Then I’ll start losing.`,
          back: `Oh, that’s dirty. You’ll sit there and make me fight for every stitch. *She leans across on both fists, shirt falling open, eyes like coals.* All right, villain. Start with that collar. Slow. I’m going to enjoy this siege.`,
          later: `I’ve put on nine layers tonight. Under this there’s another shirt. Under that there’s a nice surprise. Good luck.`,
        },
      ],
    },
    {
      id: "fengling_n_soft",
      night: true,
      line: `When you do that thing with my hair. After. When you just run your hand through it and don’t want anything. Nobody told me about that part. I’d have started years ago.`,
      replies: [
        {
          say: `Come here. Head down.`,
          back: `Now? We’re in the middle of… *She is already across your knees, cheek on your thigh, eyes closing.* This isn’t giving in. I’m only resting the troops. …Bit to the left. There. Gods, villain. There.`,
          later: `I washed it. My hair. Twice, with the ginger stuff. No reason. You just carry on as if you’d not noticed.`,
        },
        {
          say: `I always want something.`,
          back: `Ha! What? *You tell her: this, exactly this, for about a hundred years. Her mouth opens, and nothing comes.* That’s not fair fighting, villain. I’d no guard up at all.`,
        },
      ],
    },
  ],
  asks: [
    {
      id: "fengling_ask_beetles",
      title: `What you did for fun`,
      text: `Beetle racing! Every brat in the train had one. You’d keep him in your cap and feed him turnip. Mine was called General Stink. Big black bugger, one feeler. He was slow as sin, but if you hummed at him he’d charge, straight on, through anything. Won me a spoon and half a blanket. Then the night before the big race he got out, and I cried so hard that Ma walked the whole line of wagons with a candle, asking grown soldiers if they’d seen the General. Forty of them got up to look! In their shirts! They never found him. I still hum at beetles.`,
    },
    {
      id: "fengling_ask_tooth",
      title: `What scares the War-Queen`,
      text: `Tooth-pullers. *She checks over both shoulders.* I’ve had an arrow dug out of my hip and whistled through it. But three years ago I’d a back tooth go bad, and the camp puller came in with his little pliers, clicking them, and I was over the table and out of the tent and halfway up the cone before anyone could stand. They found me at sunset. Up a rock. Me! It was Auntie Rong who got me down. She had a toffee on a string. I bit, she pulled. I’ve never trusted a toffee since, and neither should you.`,
    },
    {
      id: "fengling_ask_soup",
      title: `The strangest siege you fought`,
      text: `Red Kettle Fort. Nine weeks we sat outside it. No food in there, not much out here. Then one night the wind turns, and my cooks have got onions going, and somebody up on the wall yells down, dead serious, ‘Is that thyme?’ And my cook yells back, ‘Marjoram!’ And there’s this long quiet. *She is grinning at the cup.* They argued about it till dawn. Then the gate opened, and out comes their captain with a white flag and a jar of thyme, and says we’re doing it wrong. No one died, pretty one. Best battle I ever won. He was right about the thyme, too.`,
    },
    {
      id: "fengling_ask_inn",
      title: `If Heaven had let you be`,
      text: `I’d have an inn. Don’t laugh. On a crossroads. Bad wine, good soup, no lords. I’ve got it all worked out. Eight beds, and a rule that anyone who starts a fight has to finish the washing-up. I’d be fat. I’d have a big stupid dog. And of an evening I’d sit by the fire and lie to people about how I used to be a soldier. *She rubs the back of her neck.* I’ve told the wyrm that one, and nobody else. She snored. You’d be good behind a bar. You’ve got a face people tell things to. I’m only saying.`,
    },
    {
      id: "fengling_ask_first",
      title: `What you thought when we met`,
      text: `I thought, he’s going to die, what a waste of shoulders. *She laughs from the belly.* You walked in past thirty drawn blades like it was raining and you’d forgotten your hat. And while you were talking you reached over my map, and moved one flag about this much, like you were straightening a picture. I’d been staring at that map for a week. I wanted to kiss you and I wanted to break your nose, and I couldn’t work out what order. So I poured you a drink, and spat in the other one. I did. I’m not telling you which one you got.`,
    },
    {
      id: "fengling_ask_ghostcart",
      title: `A ghost story from the pass`,
      text: `The Late Wagon. Everybody at Ashfall’s heard it. You’re on watch, dead of night, and here comes one cart up the road, creak, creak, no lamp. Old driver, hat down. He says, ‘Is this the Ninth’s supper?’ The Ninth’s been bones two hundred years. If you tell him he’s too late, your boots are full of ash by morning. But if you say, ‘Aye, they’re hungry, go on through,’ he goes off happy. And there’s bread on the wall at dawn. *She shrugs, not quite looking at you.* It’s still warm, that bread. I’ve had some. I always tell him to go on through.`,
    },
    {
      id: "fengling_ask_cheat",
      title: `Why do you always cheat?`,
      text: `Because I found out young that everybody does, and the ones who say they don’t have just got nicer sleeves. *She shakes hers, and something falls out. She doesn’t even look at it.* But I’ll tell you a thing. I’m good at it, villain. I could take the shirt off you and you’d thank me. With you I do it badly. On purpose. So you’ll catch me. It’s the bit where you grab my wrist and say ‘Ling’, in that voice, like you’re not even cross. Best part of my day, that is. I’d lose every button I own for it.`,
    },
    {
      id: "fengling_ask_proud",
      title: `What you’re proudest of`,
      text: `Not the banners. Everybody thinks it’s the banners. *She wipes her nose on her wrist.* There’s a lad in the Black Sand, came to us when he was seven, off the salt road. Never talked, stole everything. Ate with his arm round the bowl, like this. Years. Last month I’m walking through the kitchens, and there he is, big as a door. And a new brat sits down by him, all eyes. And he puts his own bread on that kid’s plate and carries on talking. Didn’t even notice he’d done it. I had to go and shout at some horses.`,
    },
    {
      id: "fengling_ask_song",
      title: `The song you always hum`,
      text: `It’s filthy. *She is delighted to be asked.* It’s about a miller, a goose, and a very short ladder. Nineteen verses. I learned it off the drovers when I was six, and I sang it to a general’s wife because she’d asked the nice little camp girl for a hymn. She fainted into a trifle. Ma was so angry that she had to go behind a wagon, and I crept round to say sorry, and she was on the ground, villain, crying with laughing, holding on to the wheel. So that’s what I hum. When it’s bad. It’s not the goose I’m thinking of.`,
    },
    {
      id: "fengling_ask_n_turn",
      title: `What does it for you?`,
      night: true,
      text: `Your forearms. There, I’ve said it. *She takes hold of one like a woman choosing a sword.* And when you’re being clever at someone, all quiet, and they don’t know yet that they’ve lost. I have to cross my legs. And, all right. This one’s daft. When I’m going on about supply lines, and you listen. You really do, you ask about axles. Nobody’s ever wanted me and the axles both. I looked at you over a wagon wheel last week, and thought, I’m going to have that man on this map table. And then I did. You’ve still got a pin in your back.`,
    },
    {
      id: "fengling_ask_n_shy",
      title: `When were you ever shy?`,
      night: true,
      text: `With you. First night. *She picks at a thread on your sleeve.* I’d all that talk, hadn’t I? Terms, and that. I’d flung my bracers gods know where. And you stopped, and picked them up, and did the buckles so they’d not get lost, and put them side by side. Like they mattered. I’d had my clothes torn off by better-looking men than you. Well. Louder ones. Nobody ever put my things side by side. I went and stood behind the tent pole, pretending to look for the wine. I was holding the wine. You could see me, couldn’t you? You never said.`,
    },
    {
      id: "fengling_ask_n_dream",
      title: `Tell me a dream you’ve had`,
      night: true,
      text: `You’re in it. You’ve no shirt on. That’s just how you turn up. *She rolls over and settles her chin on your chest.* We’re on that lake, up the cone, only it’s soup. Don’t laugh, I can feel you. It’s warm, and we’re floating about in it, and nobody’s hungry. That’s the whole dream. I keep looking round for who we took it off. And you say, ‘It’s just ours, Ling. Have a dumpling.’ *She is quiet for a bit, drawing on you with one finger.* I woke up and you’d got your hand on my belly. I lay there and I thought, well. That’s that, then.`,
    },
  ],
  hers: [
    {
      id: "fengling_hers_worst",
      line: `I win, you talk! What’s the stupidest thing you’ve ever done for a dare? And don’t say ‘marched on Heaven’. That’s work.`,
      replies: [
        {
          say: `Ate Auntie Rong’s black chilli.`,
          back: `You NEVER. The one in the jar with the skull on? *She is on her feet.* Bao ate one and saw his grandfather! And you sat there, going purple, saying ‘flavoursome’? Oh, I love… that. I love that.`,
          later: `Rong’s put your name on the jar. Under the skull. Nobody’s ever had their name on the jar, villain. I’m sick with envy.`,
        },
        {
          say: `Sat down across from you.`,
          back: `Ha! And you’re still doing it! Every time! *She slaps the table, enormously pleased.* That’s not a dare, pretty one. That’s a condition. You want to get that looked at. Not by anyone good.`,
        },
        {
          say: `I never refuse one. Try me.`,
          back: `Oh, don’t tell me that. Don’t tell ME that. *Her eyes go round the place like a thief’s.* Right. There’s a sergeant of mine with a very big moustache. Go and ask him if it’s real. I’ll be hiding.`,
        },
      ],
    },
    {
      id: "fengling_hers_feed",
      line: `Loser answers. Who looked after you? When you were small and stupid. Everybody had somebody. Or they had nobody, and then you say that.`,
      replies: [
        {
          say: `Nobody, for a good while.`,
          back: `*She nods, and does not say sorry.* Thought so. You eat like I do. Quick, and an eye on the door. Well, there’s me now. I’m loud and I can’t cook. You’re stuck with it.`,
          later: `I told Rong what you said about having had nobody. I know, I know. But there’s a bowl with your mark on it now. Third hook.`,
        },
        {
          say: `Someone kind. Too briefly.`,
          back: `It’s always the kind ones who’ve got no time. *She fills your cup to the brim and clinks hers on it, gently.* To them, then. Tell me one small thing. I’ve a good memory for people I never met.`,
        },
      ],
    },
    {
      id: "fengling_hers_stay",
      line: `Easy one. If there weren’t any wars left. Not one. What in hell would you and me talk about?`,
      replies: [
        {
          say: `Soup. Goats. Whose turn it is.`,
          back: `Whose turn it is. *She says it like a menu she can’t afford.* I’d say it was yours. Always yours. We’d fight about it till we were ninety. Gods. I’d be good at that.`,
          later: `It’s your turn, by the way. The goat. I don’t have a goat. I just wanted to see what it felt like to say.`,
        },
        {
          say: `We’d start one over breakfast.`,
          back: `Ha! Two armies, one egg! *She has you by the collar, grinning like a wolf.* That’s it, that’s the one. I’d get up early for that. You bring the bread, and I’ll hold the high ground.`,
        },
        {
          say: `I’d learn what you like.`,
          back: `What I… *You watch her look for an answer.* I like plums. I like it when it rains and I’m not in it. Huh. That’s two. You might have to help me find the rest.`,
        },
      ],
    },
    {
      id: "fengling_hers_hurt",
      line: `Serious one. *She puts the cup down.* When you’re hurt and you don’t tell anyone. How do I spot it? I’ve got the men’s signs all learned. I haven’t got yours.`,
      replies: [
        {
          say: `I get very polite.`,
          back: `Polite! *She smacks her own forehead.* You said ‘would you be so kind’ that time, and I thought you’d gone posh! That’s going in the book. If you ever say ‘if it’s no trouble’, villain, I’m sending for a stretcher.`,
          later: `You said ‘please’ twice when you came in. Shirt up. Let’s have a look. …Oh. You were only being nice. Well, leave it up.`,
        },
        {
          say: `I’ll tell you. From now on.`,
          back: `Swear it. On something good. *You swear it on Breakfast, and she spits in her palm and shakes on it, hard.* Done. That’s law. And I’ll tell you mine. Mine’s easy. I stop singing.`,
        },
      ],
    },
    {
      id: "fengling_hers_brag",
      line: `Brag. Go on. You never do it. Everyone else tells me how terrible you are. I want to hear one thing from you that you did right.`,
      replies: [
        {
          say: `I remember people’s names.`,
          back: `You do. That latrine lad, Pip, you asked about his sister’s baby. *She has gone quiet and rough.* He’s told me four times. I’d follow a man for that. I’d follow him off a cliff.`,
          later: `I’ve been doing the names. Yours is a good trick. Got thirty-one right this morning, and one lad cried. I’m doing it again tomorrow.`,
        },
        {
          say: `I got you to sit down.`,
          back: `Ha! *She looks at the chair under her as if somebody had just put it there.* I had things to do. Good things. Can’t remember a one of them. All right. That’s a proper brag. I’ll allow it.`,
        },
        {
          say: `It’s not my way.`,
          back: `Then I’ll do it. ‘This is my villain! He’s got lovely manners and a horrible reputation, and he mended my tent!’ *It is loud enough to carry. A long way off, somebody cheers.* See? Not so hard.`,
        },
      ],
    },
    {
      id: "fengling_hers_n_favour",
      night: true,
      line: `I won. So, one true thing, and I’ll know if you’re lying, because I’m sat on you. Is there something you’ve wanted to ask me for, and thought, no, she’ll laugh?`,
      replies: [
        {
          say: `Let me hold you. Just that.`,
          back: `I’m not laughing. Come on, then. Which way round? Like this? *Her weight comes down against you, warm and heavy, by slow degrees.* You could’ve asked ages ago, you great fool. I’d have cancelled a battle.`,
          later: `Same as last time? *She has already got rid of her armour.* I’m not saying I’ve been thinking of it. I’m saying the lamp’s low, and here I am.`,
        },
        {
          say: `Wear the crown. Only that.`,
          back: `Ha! *It starts as a laugh, and goes low halfway.* Only the crown. Those horns are sharp, pretty one, I’ve gutted a pillow with them. Pass it here, then. And say please. Not the polite one. The other one.`,
        },
        {
          say: `Go slowly, for once.`,
          back: `Slowly. Me. *She pushes your hair back, with a hand as rough and careful as a farrier’s.* All right. I’ll pretend you’re something I don’t want to break. That’s not much of a pretend.`,
        },
      ],
    },
  ],
  wishes: [
    {
      id: "fengling_wish_play",
      title: `The end of the play`,
      text: `There’s this play. ‘The Fox at the Ferry.’ Us brats used to get in under the stage and look up through the boards. I must’ve seen it ten times. Feet, mostly. And every time, right before the last act, somebody’d kick us out. *She flicks a crumb.* So I don’t know if she gets on the boat. Thirty-five, and I’ve never asked, because then I’d have to say why I don’t know.`,
      gift: `Hire the players`,
      granted: `*You put her in the front row, on a proper chair, with a bag of hot chestnuts.* *She sits as though it might be taken away.* “I can see their faces,” *she whispers, horribly loudly.* “Villain! The ferryman’s got a face!” *She laughs in the wrong places and shouts advice to the fox. Then comes the last act, and she stops eating.* *The fox stands on the bank. The boat waits. The fox looks back once, and steps aboard, and the lantern goes away over blue silk.* *Feng Ling doesn’t clap. Her fist is over her mouth.* “She gets on,” *she says at last.* “She gets on the bloody boat.” *Afterwards she crouches, and rolls the whole bag of chestnuts in under the stage. Something small says thank you.*`,
    },
    {
      id: "fengling_wish_spectacles",
      title: `Spectacles for Bao`,
      text: `It’s Bao. My standard-bearer. He’s going blind, and he’ll not say so. Yesterday he saluted a tent pole. Then he told a goat its kit was a disgrace. *She laughs, and it doesn’t hold.* He’s stood by me since I was seventeen. If I give him glass for his eyes, he’ll think I’m putting him out to grass. He’d hand the banner over without a word. I can’t work out how to do it without breaking his heart.`,
      gift: `Get him the glasses`,
      granted: `*The lens-grinder makes them round, in a frame of wyrm-scale. The trick is yours.* *You tell Bao, in front of everybody, that this is a new device for reading enemy banners at three li, and that you need a veteran to test it.* *Bao puts them on, gruffly. He looks at the horizon. He looks at the banner in his own fist. Then he looks at Feng Ling, and goes on looking.* “You’ve got old, my lady,” *he says, very hoarse.* “You’ve got a grey one. There.” “I’ll have you flogged,” *says Feng Ling, and bursts into tears, and hugs him so hard that they have to straighten the frame.* *By supper he has inspected the whole camp, twice, and written up eleven men for buttons.*`,
    },
    {
      id: "fengling_wish_bath",
      title: `A copper bathtub`,
      text: `A bath. A real one, copper, with the curly feet. I took one off a duke once, and it went for arrowheads. Fair enough. Hard winter. *She scratches her neck.* But I got in it first. In a field. Hot water up to here, and my whole self under. I’ve got twelve banners and a mountain, and I still wash out of a bucket, standing up. Seems greedy, asking. It’s a lot of copper for one arse.`,
      gift: `Buy the bathtub`,
      granted: `*It takes six men to carry it in, and not one of them dares to say a word.* *Copper, polished like a sunset, on four curly feet. Somebody has stamped a phoenix on the plug.* *She kicks it, lightly. She looks in, as if there might be a catch at the bottom.* “It’s got feet,” *she says.* *It takes forty buckets. Then everyone is thrown out, and there is an enormous splash, and a very long silence. You look round the screen.* *Only her nose is showing, and ten scarred toes on the rim.* “I’m never getting out,” *says the nose.* “Tell the banners. They can wheel me into battle.” *A wet hand comes up and hooks you by the belt.* “Room for one more arse, though. I measured.”`,
    },
  ],
  dress: [
    `That? With the laces? It takes two of my captains and a boot to get me into that. Ha! Fine. You can be the boot.`,
    `A deal’s a deal. I’ll wear it, and the first man who whistles gets the latrines till spring.`,
    `The red one? You sure? I spilled gravy down that. …You like the gravy. Gods, you’re a strange, lovely man.`,
  ],
  peek: {
    offer: [
      `Winner’s loot! *She’s up so fast that the stool goes over.* I’ve got some things that aren’t armour. Bought them for a dare, then I liked them. Tell me which, before I lose my nerve.`,
      `Right, that was a proper beating you gave me. So. I’m going to go in there and come out in something, and you’re going to say what. Choose, pretty one.`,
      `Here’s a wager you can’t lose. I’ll put something on. If you go red, I win. If you don’t, I’ll go back in and take something off.`,
      `Camp law: whoever wins gets to say what the captain wears to the fire. I made it up just now. It’s binding. What’ll it be?`,
    ],
    after: [
      `HA! Look at your face! *She is crimson herself, all the way down.* Good, though, isn’t it? That’s me, that is. I nearly kept my boots on.`,
      `Was that a mysterious walk? I was trying to be mysterious. I was mostly trying to remember if I’d fed the horse.`,
      `You’ve gone all quiet. I’ve taken cities that went less quiet than that. Well, don’t just sit there, villain. Come and parley.`,
      `All right, I’ll go and change. I’ll go... You’ve got hold of my hand. You’ve got a GRIP on you! Fine. I’m stopping like this. I’ve been colder on sentry duty.`,
    ],
    hints: [`Anything but the armour`, `What I lost a bet over`, `The one I hid from my own troops`, `What’s under the breastplate`, `Something that wouldn’t stop an arrow`, `Shut your eyes. You’ll find out`],
  },
};
