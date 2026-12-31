// Matriarch Chi Yue at the game table: she cheats in plain sight, bets anything, and pays up. Canon:
// realmHalls/crimson_eclipse_abyss.ts (the exiles’ table, the Steward who never sits, the Vault, the one law),
// companions/momentsD.ts (her dice), walkTidbits (pears, General the goat).
import type { TableWords } from "./types";

export const TABLE_CHIYUE: TableWords = {
  id: "chiyue",
  love: ["pitch", "draughts"],
  poor: "four",
  pick: {
    tiles: "Pretty little things. I count them by sound, boy. If one turns up in my sleeve, it climbed there.",
    four: "Four things standing nicely in a line? I’ve never seen that without wanting to kick it. This’ll be a disaster.",
    draughts: "The one where you jump on people and eat them. I’ve been training for this all my life.",
    shogi: "You take prisoners and make them fight for you. That’s my dinner table, boy. Set it up.",
    crane: "A small thing flying straight up at the sky and being told no. Oh, I like her. Give her here.",
    pitch: "I once hit an Immortal Monarch’s hat from two mountains off. The pot’s bigger, and it isn’t running.",
  },
  greet: {
    first:
      "House rules, boy. I cheat. You may cheat. Whoever’s caught pours the wine, and whoever’s bored loses. I’ve had this cushion warmed for you by an exile. Say thank you to him, he’s very proud.",
    day: [
      "There’s my boy. Sit down, eat something, and put a stake on the table. Buttons will do.",
      "I’ve already moved two things while you were coming in. See if you can work out which.",
      "You’re just in time. I was about to play the Steward, and he’s so good that it’s no fun.",
      "Sit where I can see your hands. I want to know which one to hold when I win.",
      "The exiles have put money on you, the darlings. I’ve put money on me. Let’s ruin somebody’s evening.",
    ],
    night: [
      "Shut the door, boy. I’ve taken off my rings, so I can’t be blamed for what my hands do.",
      "I’ve nothing up my sleeves tonight. I’ve hardly got sleeves. Come and check. Be thorough.",
      "There’s wine, there’s one lamp, and nobody’ll knock till noon. I told them I’d eat whoever did.",
    ],
    soon: [
      "Back so soon! I haven’t even had time to rig the chairs. Sit down before I start liking you.",
      "Couldn’t stay away? No, don’t answer. I had my ear on the door like a kitchen maid.",
      "Your cushion’s still warm, boy. So am I. Whose go was it? Mine, I’m sure of it.",
    ],
    missed: [
      "Well, look what the void coughed up. I’ve been playing my left hand, boy. She’s a dreadful sore loser.",
      "Days! I’ve slept through whole dynasties and not noticed, and I noticed days. I hope you’re ashamed. Come here.",
      "I didn’t miss you. I just told everyone at dinner that you’d have liked the soup. Every dinner.",
    ],
    afterWin: [
      "It’s the thief. You won last time, and I’ve thought of nothing else but how to rob you. I’ve a plan.",
      "You beat me fairly, and I told the exiles that you cheated. They were so impressed, boy. You’re welcome.",
      "I paid my debt from last time. Whatever you find in your boots, it’s yours now. Don’t send it back.",
    ],
    afterLoss: [
      "Come for your trousers back? I won fair and square, except for the bits where I didn’t.",
      "Poor boy. I trounced you. I’ve been unbearable since, ask anyone. Sit, and let me do it again.",
      "I felt a little bad about last time. It passed. Wine first, or shall I just take your sash now?",
    ],
  },
  checkIn: {
    ask: [
      "Never mind the game a minute. You’ve got a face like a shut door. How are you, boy? I’ve time. I’ve nothing but.",
      "Feet up, here, on my cushion. Tell me what sort of day it’s been, and who I’m cross with.",
      "Have you eaten? That’s the first question. The second’s how you are, and I want a better answer than ‘fine’.",
    ],
    moods: {
      good: {
        say: "It was a good one.",
        back: "Then we’ll drink to it before it gets away. *She pours to the very brim.* I’ve seen people let a good day go by without a word, boy, thousands of them. It’s the only waste I can’t forgive. What did it taste like?",
        later: "You were pleased with yourself last time, boy. I kept the cork. What have you got for me today?",
      },
      tired: {
        say: "Worn out, honestly.",
        back: "Head down. Here, in my lap, never mind the silk. *Her fingers are already in your hair.* I’m going to win this very slowly, and tell you about a goat, and you’re not going to hear the end of it.",
        later: "You snored on my knee last time, boy. I had the exiles go about in their socks. Are you mended, or shall I fetch the cushion?",
      },
      rough: {
        say: "Bad. I’d rather not say.",
        back: "Then don’t. *She sweeps the whole game aside with one arm and puts a cup in your hand.* You can break that when it’s empty. I’ve a cupboard full. We’ll go through the lot, and I won’t look at you kindly once.",
        later: "I bought more cups, boy. After last time. I’m not asking. I’m only saying that the cupboard’s full.",
      },
      missed: {
        say: "Better, now I’m with you.",
        back: "*She looks round, as if you might have said it to somebody behind her.* You can’t just walk in and say that to an old villainess. I’ve my reputation. Say it again, boy, a bit quieter. Then a bit louder.",
        later: "What was it that you said, last time you sat down? I’ve forgotten. I’ve forgotten it eleven times. Say it again.",
      },
    },
  },
  quips: {
    yours: [
      "Oh, you little snake. I’m so proud.",
      "Who taught you that? Me? I take it back.",
      "Ha! Do that to a Monarch, he’d cry.",
      "I’ll allow it. I wasn’t looking. I was, and I’ll still allow it.",
      "Nasty. Have a dumpling.",
      "That hurt, boy. Do it again, harder.",
    ],
    hers: [
      "Did that move by itself? Fancy.",
      "Don’t check my sleeve. Look at the sky.",
      "I’ve buried better men than you with less.",
      "Ooh, I heard your heart sink. Lovely noise.",
      "That was skill. The one before was cheating. Learn the difference.",
      "Somebody stop me. Nobody ever does.",
    ],
    think: [
      "Take all the time you want. I’ll just eat your stake.",
      "*She leans over, shamelessly, to see it from your side.*",
      "You stick your tongue out when you’re about to be clever.",
      "I’ve waited out ice ages, boy. They fidgeted less.",
      "What’s that behind you? Nothing. Carry on.",
      "I’m not touching anything. These are just my hands.",
    ],
    ahead: [
      "Bet me something. Quick, while I’m unbearable.",
      "You could beg. I’d enjoy it, and it wouldn’t help.",
      "I’m robbing you blind, and you’re smiling. What’s wrong with you?",
      "Chin up, boy. I’ve only got the first half of your clothes.",
    ],
    behind: [
      "Who shook the table? Me. I shook the table.",
      "I’m not losing. I’m making it interesting for the poor.",
      "New rule. I’ve just remembered it. It’s ancient.",
      "Beaten by a boy with gravy on his collar. My tombs are laughing.",
    ],
    night: [
      "I’ve run out of stakes, boy. I’m still wearing two.",
      "Your hand’s on my knee. Is that a bluff?",
      "Win quickly or lose quickly. I don’t mind which, but quickly.",
      "I’m distracting you on purpose. This strap doesn’t fall by accident.",
      "You blush all the way down. I’ve been following it.",
      "Come round here and play from my lap. I promise nothing.",
    ],
  },
  lost: [
    "Beaten! *She slaps the table so that the cups jump.* Thirty thousand years old and robbed in my own seat. Oh, I needed that. Again!",
    "I cheated twice, boy, and you still had me. I’m not even angry. I want to feed you.",
    "You win. Name your price, and make it a wicked one. I can’t bear a modest winner.",
    "That’s it, I’m ruined. I’ll have to sell a Monarch. Take your winnings before I hide them.",
  ],
  won: [
    "Mine! Pay up, boy. A button, a kiss or a secret. I take all three, and I give change.",
    "Oh, that was filthy of me. Did you see it? Did you see how filthy? Somebody write it down.",
    "I’d like to say that you were unlucky. You weren’t. You were staring at my mouth.",
    "Poor lamb. Come here and be consoled. I’m very good at it, I’ve had so many losers.",
  ],
  draw: [
    "Nobody? Then we both drink, and we both pay, and the exiles keep the winnings. It’s the law. As of now.",
    "Even! I haven’t been even with anyone since I broke the sky. Shake hands. Now give me back my ring.",
  ],
  talks: [
    {
      id: "chiyue_stakes",
      line: "This is no good without something riding on it. I’ve got a tomb, a hat, and a secret about Ye Mo and a pudding. I’ll put up any of them, boy. What have you got in your pockets?",
      replies: [
        {
          say: "Six coppers and some string.",
          back: "String! I haven’t seen decent string in an age. My tomb against your string, and the string’s the better bargain. Don’t look like that. You can’t tie up a parcel with a tomb.",
          later: "I’ve still got that bit of string, boy. I’ve tied it round a jar. The Steward asked what it signified. I said, ‘Victory.’",
        },
        {
          say: "I want the pudding secret.",
          back: "Everybody does. It was a state visit. She was very young and very grand, and it was red bean, and she thought that it was a cushion. *She wipes her eyes.* That’s half. The other half’ll cost you your boots.",
          later: "Ye Mo’s written to me. One line: ‘You told him about the pudding.’ I’ve never been so frightened, boy. I’ve had it framed.",
        },
        {
          say: "Nothing. I’ll bet my good name.",
          back: "Your good name! You’re a villain, boy, they’ve carved it on things. *She cackles.* All right, I’ll take it. I’ve lost mine often enough to know that they grow back crooked, and better.",
        },
      ],
    },
    {
      id: "chiyue_caught",
      line: "You looked away. Just then, at the lamp. I’m not saying anything happened. I’m saying that a careful boy, a clever boy, might have a look at what’s changed. Go on. Accuse me. I’ve been ever so good.",
      replies: [
        {
          say: "It’s in your left sleeve.",
          back: "*She shakes the sleeve. It falls out, along with two buttons, a spoon and a lit candle end.* Well! How did you get in there? That’s wine for you, boy. The spoon’s mine. I’ve been looking for that spoon.",
          later: "Search me before we start. It’s only fair, and nobody’s searched me properly since breakfast.",
        },
        {
          say: "I didn’t see a thing.",
          back: "Liar. You’re letting an old woman have her fun. *She puts it back herself, sulkily.* There. You’ve taken all the joy out of it. That’s the cruellest thing you could have done. Do it again some time.",
          later: "I played a whole hour yesterday without cheating, boy. Because of you and your nice manners. I came out in a rash.",
        },
        {
          say: "Look at your cup, Matriarch.",
          back: "My cup? What’s wrong with my. *A silence. Then the laugh comes, from the very bottom of her.* You moved three! While I was moving one! Oh, come here and let me kiss your thieving little head.",
          later: "Hands where I can see them, thief. I told the whole table about the cup. They’ve asked if you give lessons.",
        },
      ],
    },
    {
      id: "chiyue_nap",
      line: "Do you know what the exiles do when I have my nap? They go on tiptoe. Nine hundred murderers, in their stockings, shushing each other. I haven’t slept a wink at that hour in centuries. I just lie there and listen to them being good.",
      replies: [
        {
          say: "You old softie.",
          back: "Say that where they can hear it and I’ll have you stuffed. *She’s trying to scowl, and it won’t stay on.* There’s one with hooves. He’s wrapped them in flannel, boy. He made the little bags himself. With drawstrings.",
          later: "Hooves has got new flannel bags. They’re red. I said, ‘What are those for?’, and he said, ‘Fashion, Matriarch.’",
        },
        {
          say: "Snore a bit. They’ll be thrilled.",
          back: "Snore for them! I never thought of it. *She does one, enormous and rattling, and somewhere something is dropped and frantically caught.* Did you hear that? I’m going to do whistles tomorrow. I’m going to talk in my sleep.",
          later: "I did the snoring, boy. Somebody wept. Then I said, ‘Not the soup,’ very clearly, and they haven’t dared to make soup since.",
        },
        {
          say: "Do you ever tell them?",
          back: "And ruin it? They think it’s for me. I think it’s for them. If somebody says so, then it’s for nobody, and we’re just nine hundred fools in socks. You keep your mouth shut and your boots off.",
        },
      ],
    },
    {
      id: "chiyue_epic",
      line: "One of my exiles has written me an epic. Nine hundred verses. There’s a whole canto on my nose, boy, and he’s got the wrong nose. He’s sitting just over there, pretending to be a pillar.",
      replies: [
        {
          say: "Tell him it’s magnificent.",
          back: "It’s magnificent, Dou! *The pillar sobs.* There. You’ve sentenced me to seven hundred more, you wicked boy. I’ll be at my own feet by the end of the century. I hope he does the toes well.",
          later: "We’ve reached my elbows, boy. Forty verses. He compares them to dawn. I looked at them in the glass this morning, and do you know, I’d never noticed.",
        },
        {
          say: "Ask for more fighting, less nose.",
          back: "That’s criticism. He’ll love that. Nobody ever tells him anything; they just say ‘Oh, very long, Dou.’ *She’s hunting for a pen.* ‘More teeth.’ ‘Put in the goat.’ ‘She was never once serene.’ This is wonderful. I’m an editor!",
          later: "Dou’s rewritten it. There’s no nose. I eat a man in verse three. I read it standing up, boy. I shouted.",
        },
        {
          say: "Which nose did he use?",
          back: "The Steward’s! It’s the Steward’s nose! It’s all he can see from where he sits. *Her forehead’s down on the table.* ‘That stern and noble beak.’ I’ve gone about for a week with a hand over my face.",
        },
      ],
    },
    {
      id: "chiyue_auntie",
      line: "A brat in the market called me ‘auntie’. ‘Mind your sleeve, auntie, it’s in the eels.’ Me! They used to put my name on a scroll and burn it, so that the river wouldn’t hear. I’ve been trying it on all day, boy. Auntie.",
      replies: [
        {
          say: "It suits you, auntie.",
          back: "Oh, you didn’t. *A crimson nail comes to rest under your chin.* From him it was sweet. From you, boy, it’s going to cost you. I’ll think of something that’s nothing like an aunt.",
          later: "I went back to see my eel boy. I bought every eel he had. ‘Cheers, auntie,’ he says. I’ve a pond full of eels, and I’m the happiest woman alive.",
        },
        {
          say: "Did you eat him?",
          back: "I bought an eel. I said, ‘Thank you, dear.’ I’ve never said it in my life. He gave me a bit of parsley, for nothing. *She’s quiet for a second.* It’s in a glass by my bed.",
          later: "The parsley’s got roots, boy. From a glass of water! Nobody told me that they do that. I’ve put it in a goblet.",
        },
        {
          say: "Was your sleeve in the eels?",
          back: "Up to the elbow. I’d wondered why it was moving. *She holds up the arm for you to smell, and you’d rather that she hadn’t.* Seven baths. The exiles think it’s a new perfume. Two of them have copied it.",
        },
      ],
    },
    {
      id: "chiyue_soup",
      line: "Marshal Tu’s taken up cooking. He brought me a bowl with both hands. It’s grey, and there’s a lump that follows the spoon. He’s held off armies for me, boy, and I can’t look him in the eye. What do I tell him?",
      replies: [
        {
          say: "The truth. He’s a soldier.",
          back: "‘Tu, it’s vile.’ He’d nod. He’d say, ‘Noted.’ And then he’d go and make it again, exactly the same, only more. You’ve never seen that man retreat. No. I’ve started a war that I can’t win.",
          later: "I told him the truth about the soup. He wrote it down. There’s a second bowl on the way, and it’s two sorts of grey.",
        },
        {
          say: "Say you’re saving it for a feast.",
          back: "*Slowly, a look of real admiration.* That’s good. That’s a proper lie, that’s got manners. I’ll have it sealed up in the Vault, with a ribbon on it. Someone’ll drink it in nine thousand years and found a religion.",
          later: "Tu’s so proud of having soup in the Vault that he brings me a jar a week. That’s your fault. The Steward isn’t speaking to either of us.",
        },
        {
          say: "Give it here. I’ll eat it.",
          back: "You’d do that? For Tu? *She watches the first spoonful go down.* Oh, your poor face. Smile, he’s in the doorway. Smile! Brave boy. I’ll be so good to you when you can feel your tongue.",
        },
      ],
    },
    {
      id: "chiyue_ember",
      line: "I heard one from the Gorge. The little ember tipped a man into his own hotpot, because he’d told her to smile. I’ve no opinion on it. I’ve only had it told to me four times. The man who tells it does the splash.",
      replies: [
        {
          say: "You’re proud of her.",
          back: "Proud’s a soft word. I’m informed. *She turns her cup, and it’s a while before the corner of her mouth settles.* He had the noodles in his hat, boy. She went on eating. You couldn’t teach that. Nobody did.",
          later: "The man from the Gorge came by again. I had him do the splash twice. I tipped him a ruby. I’ve still no opinion.",
        },
        {
          say: "I know where she gets it.",
          back: "Do you. *It ought to be a threat. It isn’t.* I’d have used the fish course. You get a better angle. But it was nice wrist work. You needn’t tell her I said so. You needn’t not, either.",
        },
        {
          say: "Tell it again. Do the splash.",
          back: "*She does the splash, with arms, with the hat, with a noise like a bathtub falling downstairs.* And then she said, ‘I’m smiling now.’ ‘I’m smiling now’, boy! Oh, that girl.",
          later: "I’ve been working on the splash, boy. I’ve added his wife. Sit down, you’ll want both hands free for clapping.",
        },
      ],
    },
    {
      id: "chiyue_hungry",
      line: "You’re thinner. Don’t argue, I’ve had my eye on that sash. In my day you could tell who was loved by who was fat. Goats, husbands, all of it. Here, open. It’s only a dumpling. I didn’t make it.",
      replies: [
        {
          say: "Only if you didn’t make it.",
          back: "I said so, didn’t I? I was asked not to. There was a petition. *She watches you chew, chin on her fist, as if it were a play.* Good. Now the other cheek. You’ve got two.",
          later: "You’re a bit rounder, boy. Turn to the side. Yes! I’ve told the kitchen they can have a holiday, after pudding.",
        },
        {
          say: "Who fed you?",
          back: "Me? *Her hand stops halfway to the plate.* Nobody asks me that. I steal it, mostly, off other people’s plates. It tastes better if somebody was looking forward to it. Give me a bite of that. There. You did.",
          later: "I saved you half my cake, boy. I’ve never done that before. I sat and glared at it for an hour. Eat it, quick.",
        },
        {
          say: "I’ll feed you one back.",
          back: "Will you now. *She takes the tip of your finger along with it, not hard.* Mm. Pork. And a bit of founder. That was a treaty in my village, boy. You’ve no idea what you’ve just agreed to.",
        },
      ],
    },
    {
      id: "chiyue_strip",
      night: true,
      line: "I’m out of buttons, boy, and I don’t play for free. So. I’ve two garters, a corset and an earring. You’ve a sash, a robe and that expression. Shall we see who gets cold first?",
      replies: [
        {
          say: "I’ll open with the sash.",
          back: "The sash! He goes straight in with the sash. *One slow foot goes up on the edge of your cushion, garter and all.* I’ll raise you this. You’ll have to collect it yourself. My hands are full of wine.",
          later: "You left here without your sash last time. Hooves is wearing it as a scarf. I hadn’t the heart to tell him.",
        },
        {
          say: "What’s my expression worth?",
          back: "More than the corset. I’ve seen men look hungry, and I’ve seen them frightened. You’re the only one who’s ever sat there looking at home. *She turns round and gives you her laces.* Go on. That’s a fair price.",
        },
        {
          say: "You’ll cheat.",
          back: "I’ll lose on purpose, as fast as I can. It’s the first time in my life that I’ve cheated downwards. Oh dear, look. There goes the earring. That was a terrible blunder of mine. What a pity. Next.",
          later: "I lost beautifully last time, didn’t I? I’ve been practising. I’m wearing eleven earrings, boy. We’ll be here all night.",
        },
      ],
    },
    {
      id: "chiyue_pillow",
      night: true,
      line: "I’ve worked out what I like best. It isn’t what you think, though I’m fond of that too, boy, don’t stop. It’s after. When you’ve got one arm dead under me, and you won’t say so. I can feel you being noble about it.",
      replies: [
        {
          say: "It goes completely numb.",
          back: "I know! I lie there and count how long. Your best’s two hours. *She’s laughing into her cup.* I’ve had dragons who moved me over after ten minutes. Two hours, boy, with pins and needles. Poems have said less.",
          later: "Which arm did I ruin last time? The right? Give it here, I’ll rub it. We’ll use the left tonight, and keep them even.",
        },
        {
          say: "I’m not noble. I’m asleep.",
          back: "You’re not. Your breathing goes careful. You lie there like a thief on a roof. *Her toes find your ankle.* Next time, I’ll bite you, and we’ll see how asleep you are. Next time’s about an hour off, I’d say.",
        },
      ],
    },
    {
      id: "chiyue_scandal",
      night: true,
      line: "I meant to scandalise you. I’ve thirty thousand years of filth to choose from. And I looked at you just now, picking the raisins out of that bun for me, and it all went clean out of my head.",
      replies: [
        {
          say: "Say the filth anyway.",
          back: "*She crooks a finger, and says it in your ear. It’s four words and a place name.* There. That’s been illegal since before there was a sea. Oh, look at the colour of your neck! Eat your bun.",
          later: "I’ve thought of another one, boy. It’s got a ladder in it. Remind me when you’ve put that hot tea down.",
        },
        {
          say: "You don’t like raisins.",
          back: "I hate them. I’ve eaten them through eleven ages of the world, because who’d ask? You just saw me make a face, once. *She has you by the collar.* Forget the bun. Forget the game. Come here.",
          later: "There’s a plate of buns there. I had them made without. I stood over the cook and said, ‘He knows I don’t like them,’ like a girl with a ring.",
        },
      ],
    },
    {
      id: "chiyue_warm",
      night: true,
      line: "Get in under this fur. You’re all the way over there, being polite, and I’ve a cold patch exactly your size. I didn’t have one before you, mind. I was the same temperature all over, for ages. It’s very annoying.",
      replies: [
        {
          say: "Show me where the patch is.",
          back: "It moves about. *She takes your wrist and starts at the ribs.* It was here. No. Lower, I think. Take your time, boy, it’s a big country, and nobody’s mapped it who lived. There. No, stay there. That’s the capital.",
          later: "The cold patch is back. It’s in a new place. I thought I’d let you find it, since you were so thorough.",
        },
        {
          say: "Bring the wine in too.",
          back: "In bed, with the good fur? *Delighted:* You’re learning. The last man who spilled eclipse-wine on this is still apologising. You may spill it on me. I’m easier to clean, and I’ll tell you where you’ve missed.",
        },
        {
          say: "I was only being polite.",
          back: "I noticed. It’s got charm, like a dog at a wedding. *The fur comes up, and there’s a good deal of her under it, and very little silk.* Be polite in here. Say please. Say it slowly.",
        },
      ],
    },
  ],
  asks: [
    {
      id: "chiyue_steward",
      title: "Why the Steward never sits",
      text: "Oh, you’ve noticed. Nobody ever dares to ask. We had a bet. Nine thousand years ago he said that my dinners went on too long, and I said that he couldn’t stand through one. He said, ‘I could stand through all of them, Matriarch.’ And I said, ‘Go on, then.’ *She pours, shaking with it.* I’ve tried everything! I’ve had chairs built that would make a saint weep. I left a footstool in the Vault last week, just casually. He dusted it. The awful thing is, boy, that I can’t remember what we bet. Neither can he. And we’re both far too proud to say so.",
    },
    {
      id: "chiyue_dice",
      title: "The truth about your dice",
      text: "They aren’t loaded. Everybody thinks they’re loaded! They’re goat. Knucklebones, off the hill, from when I was so high; I won them off my cousin, and he’d won them from somebody’s grandfather. I’ve thrown them every day since. *She tips them into your palm. They’re brown as tea, and nearly round.* Look at that. There aren’t any corners left. They’ve gone soft on me, like old dogs, and they lie down the way that they know I like. It’s not cheating. They’re just fond of me. Well. I do blow on them. Well. There’s one that’s got a six on every side, but he’s only for company.",
    },
    {
      id: "chiyue_peak",
      title: "Who named the mountains",
      text: "I did, a lot of them. There wasn’t anybody else up! I used to sit on the edge with a jar, and point. You know the Peak of Ineffable Virtue, where the sword monks go to weep? I called it that because of what a goat did on it, twice, in full view of a wedding. *She’s laughing already.* And there’s the Vale of Seven Regrets. Those were plums. I ate seven. And people have written commentaries, boy! There’s a sect that’s spent two thousand years meditating on the fourth regret. I went once, in a hat, to listen. I nearly told them. It was the wrinkly one.",
    },
    {
      id: "chiyue_dragon",
      title: "The dragon’s worst habit",
      text: "Shoes. She hoarded shoes. You’d think gold, wouldn’t you? No. Left ones. She had eleven thousand left shoes in a cave, all sorted by the smell. She’d take me round them by lantern. ‘This one was a magistrate.’ *Her face has gone soft and wicked at once.* She snored smoke. She’d no small talk, she wanted to eat the moon, and she held my hand as if it was an egg. We quarrelled, in the end, over something stupid. It was a boot. I said that it was a right. It was a right, boy! I still say so. When she’d gone, I found that she’d left it to me.",
    },
    {
      id: "chiyue_hat",
      title: "Your first crime",
      text: "My cousin’s hat. He’d been to the town, he had a feather, and he wouldn’t shut up about it. So I offered it to the goats. I thought that they’d just chew the feather. *She holds up both hands, helpless.* They ate the lot, boy. They ate the brim. One of them looked at me with the ribbon hanging out of his mouth. And I ought to have been sorry, and I lay down in the grass and laughed till I was sick. That was me done for. I’d found out what I was like. Everything since, the sky and all of it, that’s just been bigger hats.",
    },
    {
      id: "chiyue_labels",
      title: "What’s on the wine labels",
      text: "You’ve been in my Vault. Nosy boy. They don’t all say what’s in the jar. *She’s looking at her cup, not at you.* I lose things. Little ones. I had a smell once, bread and something, and I went back for it, and it had gone. So now I write them down. I haven’t the patience for a diary, so I put them on a jar. ‘Tu fell in the soup.’ ‘The lilies came up.’ ‘Somebody sang.’ The Steward never lets anything get damp. There’s a new row. It’s about you, mostly. The last one just says, ‘He laughed with his mouth full.’ Don’t you dare be nice about it.",
    },
    {
      id: "chiyue_dance",
      title: "What you miss",
      text: "There was a dance. You did it at weddings, in a ring, you changed hands on the stamp. Tum, tum, ta. *Her heel does it under the table.* And one day I was at some feast, I heard a drum and I got up, and I put my hand out, and they all just looked at me. They were very polite. I’d gone and outlived a dance! I do it in the Vault sometimes. I’ve taught a broom. But the broom doesn’t change hands on the stamp, so it all goes to pieces. *She looks at your feet, and away.* It isn’t hard. You’ve got two of everything you’d need.",
    },
    {
      id: "chiyue_joke",
      title: "The oldest joke you know",
      text: "It’s older than the Nine Provinces. I had it from a ferryman. A man goes to the river god, and he says, ‘Great one, my wife says that I never listen.’ And the river god says, ‘What did she say then?’ And the man says, ‘When?’ *She’s wheezing.* ‘When!’ That’s it! That’s all of it! Four languages have died under that joke, boy. I’ve told it to demons and emperors, and a thing in a well. And I’ll tell you what I’ve learned from all of history. There’s always a woman at the back who doesn’t laugh. She just turns, very slowly, and looks at him.",
    },
    {
      id: "chiyue_small",
      title: "Something that still scares you",
      text: "Not up there. *She rubs her thumb along the rim of the table, back and forth.* Being thanked. Somebody comes, and they’ve got their hat in their hands, and I can see it on its way, and I want to go out of the window. I’ve set fire to a curtain to get out of it. I’m good at being hated, boy. I know where to stand. But there was a woman, one of the new exiles, with a baby in a shawl. ‘It’s warm here,’ she said, and she looked at me. I gave her a ruby and an island. I said, ‘Have that,’ and ran.",
    },
    {
      id: "chiyue_firstlook",
      night: true,
      title: "What you noticed first",
      text: "Your back. You bowed, I didn’t care about that. Then you turned round to look at my view. Nobody turns their back on me, boy. It’s the first thing they’re told. And there it was. *Her palm goes flat between your shoulder blades, warm through the cloth, and starts slowly down.* Lovely wide thing, not a flinch in it. And I thought, oh, I’d like to put my cold nose just there. I sat on that throne for the rest of the hour, terrible and ancient, talking about Heaven, with my mind on your shirt. You’ve still got it on, I see. That’s a shame. I’ve been very patient.",
    },
    {
      id: "chiyue_blush",
      night: true,
      title: "What makes you blush",
      text: "Nothing. I burned it all out before there were calendars. *She waits for you to stop looking at her. You don’t.* Fine! It’s when you fold my things. I’m throwing silk about, I’m being magnificent, I’m the terror of the age. And you pick my stockings up off the floor, and put the toes together, and hang them on the chair. I go hot right up to the hair, boy. I’ve had a man recite my body in couplets, and I yawned. If you ever warm them by the fire first, I’ll go off like a firework. They’re over there, as it happens. I’ll just be here. I won’t look.",
    },
    {
      id: "chiyue_bestnight",
      night: true,
      title: "Your best night ever",
      text: "You want me to say yours. I could tell you about the demon god. There were musicians. *She climbs into your lap as if it were a chair she’d paid for, and settles there.* But it was the one when the bed broke. Don’t make that face, I told the carpenter that it was termites. We were on the floor in all that dust, and you said, ‘Are you hurt?’, and I couldn’t answer, I was laughing so much. I had a feather up my nose. Nobody’d ever been with me when something was just funny. I’ve had the new one made badly, on purpose. Test it with me.",
    },
  ],
  hers: [
    {
      id: "chiyue_worst",
      line: "I’ve won, so cough it up. What’s the worst thing you’ve done this week? And I don’t want villainy, boy, I get that at home. I want something small and shabby.",
      replies: [
        {
          say: "I ate the last bun. Blamed a cat.",
          back: "*She clutches at her heart.* The cat! An innocent cat! Did it look at you? They do look at you. Oh, that’s a lovely one, that’s properly low. I’m going to be happy about that for days.",
          later: "How’s that cat, boy? The one you framed? I’ve sent it a fish. I put your name on the card.",
        },
        {
          say: "I hid from the paperwork.",
          back: "Where? Behind a door? In a cupboard? *She leans in, breathless.* Under the desk! With your knees up! I hid from the end of an age once, in a barrel. It’s just the same feeling. Did you take a snack?",
          later: "I’ve had a cupboard cleared for you, boy, for when the paper comes. There’s a cushion in it, and a bun.",
        },
        {
          say: "I let someone think I wasn’t hurt.",
          back: "Ah. *She doesn’t go soft. She knocks her cup against yours, hard.* That’s a shabby one. I’m the world champion of it. We ought to give it up. You go first, and I’ll laugh at you, and then I’ll go.",
          later: "I’m told that I’m to go second, about the not being hurt. So. I stubbed my toe, and it was agony. There. Now you.",
        },
      ],
    },
    {
      id: "chiyue_pet",
      line: "Winner asks. What did you want most when you were a little scrap of a thing? I wanted a drum. I’d have sold the goats for it. I’d have sold my cousin.",
      replies: [
        {
          say: "A dog. A big, stupid one.",
          back: "With ears! And it would’ve slept on your feet, and eaten your boots, and been called something grand. *She looks at the floor beside you, where it ought to be.* It’s not too late, you know. For a dog.",
          later: "I’ve been thinking about your dog, boy. I’d call him Heaven. ‘Heaven, get down.’ ‘Heaven’s been sick.’ I’d never tire of it.",
        },
        {
          say: "To stay up late.",
          back: "Well, look at you! You’ve done it! Nobody can send him to bed, and he’s playing for money with a wicked woman. That little scrap would burst. *She presses a sweet into your palm.* From me to him.",
        },
        {
          say: "Did you ever get the drum?",
          back: "Did I. *It goes on longer than she’d meant.* D’you know, no. I’ve got a dead Monarch’s war drums, dozens of them. I never once hit one. Isn’t that funny? I’d completely forgotten I wanted to.",
          later: "I hit one, boy. One of the big ones. Boom! The whole Abyss fell out of bed. You’d have been so proud.",
        },
      ],
    },
    {
      id: "chiyue_yearning",
      line: "Pay up. I want to know what you think about when it’s quiet, and you’ve got that look, the far-off one. I’ve been watching it all game. If it’s another woman, say so. I love gossip.",
      replies: [
        {
          say: "Whether they’re all asleep.",
          back: "The whole mountain? You lie there, counting beds? *She rests her cheek on her fist.* That’s herding, boy. Eyes shut, you just feel along the wall for the gap. I still do. Mine are all in.",
          later: "They’re all in, boy. Mine and yours. I had a look down before you came. One of your little ones was up reading.",
        },
        {
          say: "How you cheated just now.",
          back: "I didn’t! Which time? *She’s radiant.* You sit there like a moon on a pond, and it’s that? Nine moves back? And you never said a word! That’s the most sinister thing I’ve ever heard. I love it.",
        },
        {
          say: "Supper, mostly.",
          back: "*A shout of laughter.* I’d got you down for destiny! I’d have bet a tomb on destiny. What kind of supper? No, be serious, this matters. With the crispy bits? You see, you’re deep after all.",
          later: "I ordered it. The supper, with the crispy bits. I told the cook that it was for your destiny.",
        },
      ],
    },
    {
      id: "chiyue_stopme",
      line: "I’ve won an answer, and I want it straight, no manners on it. When I’m being too much, boy, do you know how to tell me? Nobody here will. They just get under the table.",
      replies: [
        {
          say: "I’ll say “General, down.”",
          back: "*There’s a dreadful silence. Then she’s howling, and banging the table.* To me? In front of the exiles? I’ll stop dead, and they’ll make you a god. Oh, do it. Do it at the feast.",
          later: "I’ve been good all day, boy, so that you’d not have to say it. I nearly bit somebody, just to hear you.",
        },
        {
          say: "I’ll just take your hand.",
          back: "That’d do it. *She looks at the hand as though it had been talking behind her back.* That’s not fair play. You’d only do it once, and I’d sit down like a lamb. Don’t tell the others it’s so easy.",
          later: "I shouted at a mountain yesterday, and my own hand came up and held the other one. That’s your doing. I felt a complete fool.",
        },
        {
          say: "You’ve never been too much.",
          back: "Boy, there’s a hole in the sky. *But she’s stopped fiddling with her cup.* I’ve been told less, quieter, not at the table, since I could walk. I’ll pretend I didn’t hear. I’ll go over it later, alone.",
        },
      ],
    },
    {
      id: "chiyue_soft",
      line: "Right, boy, forfeit. Tell me something nice about one of my exiles. Any of them. They’ve been polishing things for a week because you were coming, and they’ll never ask. I’ll see that it gets round.",
      replies: [
        {
          say: "The one with hooves hums.",
          back: "He does, doesn’t he? Only when he’s by himself. *She mutters something to a shadow by the door, and it goes off at a run.* There. By supper he’ll have heard it nine ways. He’ll be no use for a month.",
          later: "Hooves has started a choir, boy. There are thirty of them. You did that. I’ve moved my bedroom.",
        },
        {
          say: "Marshal Tu saved me a seat.",
          back: "Tu? He doesn’t shift for anybody. *She lets out a long breath.* He’d hate me to tell you this. So I’ll just say that he’s had it covered again. In your colours. Himself, with a thimble.",
        },
        {
          say: "They look at you like home.",
          back: "I asked for one of them. One. With a silly hat, or something. *She gets up and does something to the lamp that it didn’t need.* I’m not passing that round. I’m keeping that.",
          later: "One of them asked what nice thing you’d said. I told them that it was about the curtains. I’m not ready, boy.",
        },
      ],
    },
    {
      id: "chiyue_dare",
      line: "Loser takes a dare. I dare you to brag. I want you up on that cushion, with one hand on your hip, telling me why you’re the best thing that’s ever come through my door. I’ll heckle.",
      replies: [
        {
          say: "I once out-stared a goose.",
          back: "Boo! What size of goose? *You show her, and she sits up.* Ooh. No, that’s good. I’ve seen Monarchs go home over a goose like that. Did it blink, or did it just leave? Boo! Carry on!",
          later: "It’s the Goose-Starer. That’s what they call you up here now, boy. I may have added a second goose.",
        },
        {
          say: "I beat you at your own table.",
          back: "Boo! Twice! And I was drunk! *She throws a bun, and it’s a good shot.* You did, though. You stood there and looked so surprised. I went to bed grinning like a pumpkin. Get down, you’re magnificent.",
        },
        {
          say: "I keep coming back.",
          back: "*The heckle’s all ready. You can see it. It doesn’t come out.* Well, that’s cheating. You were meant to be funny. Get down off there before I clap. Yes. All right. You do.",
          later: "‘I keep coming back,’ he said. And here you are. I had a heckle ready for that, and I’ve lost it again.",
        },
      ],
    },
  ],
  wishes: [
    {
      id: "chiyue_receipt",
      title: "Something with a receipt",
      text: "I was going through my things. It’s all won, boy, or stolen, or it was somebody’s who died. The bed’s a dynasty’s. The spoons are eleven different dynasties. And I thought, I’ve never in my life walked into a shop and bought a thing, and been given the little bit of paper. *She sniffs.* Slippers, say. I’d like to own a pair of slippers that nobody’s ever going to come back for.",
      gift: "Buy the slippers",
      granted:
        "*They’re felt, red, and there’s a small bobble on each toe. You put them on the table between you, and beside them you put the receipt.* *She ignores the slippers completely. She picks up the scrap of paper by its corners.* “One pair, felt,” reads the Matriarch of the Crimson Eclipse. “Paid. With thanks. Paid, boy! It’s got a stamp!” *She has it passed right down the table, ninety-nine places, and every exile holds it up to the light and says something respectful.* *Then she puts the slippers on, and receives an ambassador.* “Mine,” she tells him, wagging a bobble. “Legally.” *The Steward tells you later that the receipt lives under her pillow. It’s been unfolded so often already that it’s going soft.*",
    },
    {
      id: "chiyue_puppets",
      title: "To see her own puppet show",
      text: "There’s a puppet man who goes round the villages. He does ‘The Witch Who Tore the Sky’. That’s me! I’ve got horns, I’m told, and a tail, and I come up through a trapdoor with a bang, and the little ones scream themselves sick. They’ve been doing it for two thousand years, and nobody’s ever thought to ask me. *She’s picking at the wax on a jar.* I don’t mind. I’d only like to know if I’m any good.",
      gift: "Hire the puppet man",
      granted:
        "*He comes up through the sky in a basket with his eyes shut, and sets out his stage with shaking hands. Ninety-nine exiles sit on the ground.* *Bang goes the trapdoor. The Witch is two feet tall, purple, and cross-eyed.* “That’s me!” Chi Yue shrieks, and grabs your arm. “Look at my horns!” *She boos the hero. She throws a bun at Heaven. When the Witch is chased off with a broom, there’s a terrible silence.* “No,” says the Matriarch, on her feet. “She comes back. She always comes back. Do it again, properly.” *So he does, and the roar shakes the rubble.* *He goes home with a sack of rubies. The Witch stays, on the arm of the throne, cross-eyed, with a tiny cup of her own.*",
    },
    {
      id: "chiyue_bell",
      title: "An old goat bell",
      text: "You’ll laugh. There was a junk shop in a village, and in the window there was a goat bell. A tin one, with a dent. And I stood there like a post, because I knew that we’d had those, and I couldn’t for the life of me think how they went. Was it a clonk or a ting? *She shrugs, much too hard.* I could’ve gone in and tried it. I went home, and shouted at a cook.",
      gift: "Fetch the bell",
      granted:
        "*It’s wrapped in a rag. She knows from the shape, and stops talking.* *She holds it by the clapper, tight, so that it can’t make a sound.* “What if it isn’t right?” she says. *You tell her you’ll buy another.* *She lets go. It’s a flat, foolish, cheerful noise, and it goes out across the void like a dropped spoon.* “Clonk,” says Chi Yue. “It was a clonk.” *She does it again. Her face has come all undone, and she doesn’t seem to have noticed.* “They’d be going up in front of me, boy, in the mornings. Clonk, clonk. You couldn’t see them for the mist, but you knew.” *She ties it to the arm of her throne. It goes whenever she laughs, and the exiles have learned to listen for it.*",
    },
  ],
  dress: [
    "You’re dressing me? Oh, you poor boy, the choice alone will kill you. Pick something with a bit that comes off.",
    "I’ve silks from eleven dynasties and one sack. I look wonderful in the sack. Go on, choose, I’ll strut.",
    "A debt’s a debt. Whatever you like, boy, and I’ll wear it to dinner and dare them all to say a word.",
  ],
  peek: {
    offer: [
      "I always pay my debts, boy. *She’s on her feet, unfastening something at her wrist with her teeth.* I’m going in there, and I’m coming out in something else. Less, or worse? You say.",
      "A demon god offered me a moon to see me in one of these. You only had to beat me at a game. Say which, and lick your lips first.",
      "You may look, you may whistle, and you may not faint. The last one fainted. What shall I put on, before I change my mind and put on nothing?",
      "I’ve a chest under the bed, boy, with a curse on the lock. The good ones are in there. What are you brave enough for?",
    ],
    after: [
      "Ha! Look at him. Breathe, boy, in and then out. I nearly wore it to dinner, you know. I’d have got soup on it.",
      "That’s my good side. They’re all my good side. I’ll go round again, shall I? Slower? You’ve only got to nod.",
      "You’re looking at me as if I was worth something. *She hadn’t expected that; it comes out gruff.* Well. Stop it. No, don’t. Shift over, I’m cold.",
      "Seen enough? Neither have I. I like your face like that, boy. Win again. I’ll do one with the horns on.",
    ],
    hints: ["The one with the curse on", "What the demon god offered a moon for", "Something I stole", "What’s left when the armour’s off", "The worst idea I ever paid for", "You pick, boy? No. I pick"],
  },
};
