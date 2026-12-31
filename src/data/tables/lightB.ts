// The lighter tables, second half: a round of pitch-pot and a few words with Han Feng, Ming Yue, Hua Qian, Xie Wuyou,
// Zhao Linyu, Liu Qing, Bai Zhan and Yao Ling (format and lengths: types.ts).
import type { TableWords } from "./types";

export const LIGHT_B: TableWords[] = [
  {
    id: "hanfeng",
    pick: { pitch: "Pitch-pot! Guardroom version’s with a boot, kid. Loser has to wear the boot. We’ll use your fancy vase." },
    greet: {
      first: "Sit, kid. House rules: no weeping, no weapons, no touching the gourd without asking. *He drops onto the bench, and the bench complains.* I once lost a horse at a table like this. Wasn’t even my horse.",
      day: [
        "There’s the man. Pull up a stool. I’ve got peanuts, a bad knee and all evening.",
        "Pups are running laps till I get back. Take your time, kid. Do ’em good.",
        "Sit, sit. I saved you the seat out of the draught. Heh. No, I didn’t. I’m in it.",
      ],
      soon: ["You again! Gourd’s not even cold. Not that it’s ever cold. Sit down."],
      missed: ["Days, kid. Kept a plate warm the first night. Then I ate it. Then I kept another. You owe me about four suppers and an explanation."],
      afterWin: ["You cleaned me out last time. Told the pups I’d let you. They all said ‘yes, Senior’ in that voice."],
      afterLoss: ["Come to win it back, eh? That’s what I said about the horse."],
    },
    checkIn: {
      ask: ["So. How are you holding up, kid? And don’t say ‘fine’. I’ve heard ‘fine’ from men with an arrow in ’em."],
      moods: {
        good: {
          say: "Never better, old man",
          back: "Heh! Look at that. *He knocks his gourd against your cup so hard that it slops.* Hold on to that one. Good days want a witness, or you wake up reckoning you made ’em up. I’m your witness.",
          later: "Still got your good day filed up here, kid. *He taps his skull.* Between a wedding in Red Millet and a very fine ham.",
        },
        tired: {
          say: "Tired. Long watch today",
          back: "Then you’re relieved. That’s an order, and I outrank you by twenty-odd years and a beard. Boots off. I’ll do the talking, you do the grunting. Peanuts are on the left.",
          later: "You look less like a wrung rag. Good. I had two pups carrying a cot round after you all week, in case. Don’t turn round.",
        },
        rough: {
          say: "Bad one. Don’t ask",
          back: "Wasn’t going to. *He slides the gourd across, all the way, to your side of the table.* Don’t have to drink it, kid. Just hold it a bit. It’s got a good weight. That’s mostly what I use it for.",
          later: "That bad day. Still about, or has it shoved off? If it’s still about, tell me where it drinks.",
        },
      },
    },
    quips: {
      yours: ["Ha! Who’s been teaching you behind my back?", "Do that to a sergeant and he’ll cry.", "All right, all right. No need to be handsome about it."],
      hers: ["Still got it. Don’t ask where I’ve been keeping it.", "Read it and weep, kid. Heh.", "That’s for the horse."],
      think: ["No rush. I’m only getting older.", "Never play a man who hums, Sergeant Wei used to say. Hm, hm, hm.", "My knee says rain. My knee also says you’re bluffing."],
      ahead: ["I’m winning. Quick, somebody fetch the pups."],
      behind: ["Got you right where I want you, kid. Somewhere up ahead."],
    },
    lost: ["Well, I’ll be a pickled egg. You got me. *He scratches his stubble, grinning.* Tell the pups it was my knee. Tell ’em it was both knees.", "Beaten fair. Pour one for the loser, kid, and pour it like you’re sorry."],
    won: ["Ha! Old dog, old tricks, still bites! *He thumps the table, then steadies your cup before it tips.* Don’t sulk. You lose better than a prince does.", "And that’s how we did it in the guardroom. There’s usually a song. I’ll spare you. No, I won’t."],
    draw: ["Even. Heh. In the legion that meant both sides carried each other home. Up you get, kid. You’ve got the heavy end."],
    talks: [
      {
        id: "hanfeng_chestnuts",
        line: "Don’t tell a soul. I’ve been sending out for candied chestnuts. The little pink bags with the bow. Told the shop they’re for my niece. I haven’t got a niece, kid. She’s got very fond of chestnuts.",
        replies: [
          { say: "How old is this niece?", back: "Seven, first off. Shopkeeper asked again, and I panicked and said nineteen. Now he wants to know is she spoken for. He’s got a son. *He puts a hand over his eyes.* He’s put a poem in the last bag.", later: "The chestnut lad’s written my niece another poem, kid. It’s not bad, either. I’ve been thinking of letting her down gently." },
          { say: "Share them, or I talk", back: "That’s blackmail. *A small pink bag comes out of that enormous coat, bow and all.* You’ve been sitting about with that fan fellow. Take two. Two, I said! That’s a fistful!" },
        ],
      },
      {
        id: "hanfeng_doctor",
        line: "Shen Lian says I’ve the liver of a man of ninety. I said, he can’t have it back. She didn’t laugh. She’s put me on boiled greens till the new moon, kid. Greens. I’ve eaten horses.",
        replies: [
          { say: "Eat the greens, old man", back: "You and all? *He grumbles, but he’s stopped reaching for the gourd.* It’s a funny thing, being nagged. Went twenty years without. You forget it means somebody’s counting on you to be about. ...Fine. Greens. With a rib on.", later: "Fourteen days of greens, kid. I can hear grass. She looked at my tongue and said ‘acceptable’, and I had to go and sit down." },
          { say: "I’ll smuggle you a rib", back: "There’s my commander! Behind the woodpile, second bell. *He stops, scratches his jaw, sighs.* No. Hell. The pups are eating greens too, to keep me company. Can’t have ’em catch me at it. You see what they do to a man?" },
        ],
      },
      {
        id: "hanfeng_boots",
        line: "First thing I look at’s a man’s boots. Coats lie. Boots can’t. That new porter’s got soldier’s boots and says he’s a baker. Yours, now, they’ve been in a kitchen lately. Midnight, was it?",
        replies: [
          { say: "Caught. There was pie", back: "Knew it. Flour on the toe. *He looks thoroughly pleased.* Good. A commander that raids his own larder’s a man who’s sleeping at home. You save me a bit next time, or I’ll put it in a report.", later: "No flour on the boots tonight, kid. Off your food? Or did you learn to wipe ’em? I trained you too well." },
          { say: "What about the porter?", back: "Oh, he’s run from something. Most of us have. I put him near the kitchen, gave him a loaf to knead. Terrible bread. Slept eleven hours after. He’ll tell us when he’s ready, or he’ll learn to bake." },
          { say: "And your own boots?", back: "These? *He gives one a long look.* Resoled nine times. Not one bit left of the pair I started in. Still say they’re the same boots. Heh. Don’t go getting deep on me, kid." },
        ],
      },
      {
        id: "hanfeng_still",
        line: "There’s a bit of flat ground behind the gate. South wall, good well. I walk past it a lot. Man could put a still there, if he was the settling kind. Just saying. It’s flat, is all.",
        replies: [
          { say: "Then settle, you old goat", back: "Heh. *He looks into his cup as if someone had written on the bottom of it.* Been packed for twenty years, you know. Bag’s under the bed, tied. Might be I’ll untie it. Just to air the socks.", later: "I aired the socks, kid. They’ve gone in a drawer. An actual drawer. Didn’t sleep a wink. Then I slept like a stone." },
          { say: "What would you call the brew?", back: "‘Thirty-Two’. *It comes straight out, and seems to surprise him.* Don’t ask me now. Ask when there’s a jar of it. I’ll tell you about it properly, and you’ll drink it properly." },
        ],
      },
    ],
    asks: [
      {
        id: "hanfeng_horse",
        title: "Whose horse was it?",
        text: "Heh. Knew that’d come back. General Dou’s. White stallion, silver bridle, worth more than my village. I’d three kings in me by midnight, by which I mean three jars of King’s Reserve, and I staked it. Lost it to a cook. Cook hadn’t got a stable, so he kept it in the kitchen. Three days, kid. The whole palace out hunting, and that great brute’s behind the flour bins, eating the Emperor’s carrots. *He’s wheezing already.* The General came down in person to complain about the soup. The horse put its head over his shoulder. He looked at it. He said, ‘Carry on.’ Never mentioned it again. That’s command.",
      },
      {
        id: "hanfeng_whistle_wall",
        title: "A ghost story from the wall",
        text: "North wall, winter posting. There’s a stretch between the ninth tower and the tenth where, on a still night, you hear boots keeping step with you on the far side. Outside. Forty feet up, mind, and nothing there but air. New lads go white. The old hands just say, ‘Evening, brother.’ They say when the wall was built, a sentry got posted to the wrong side and nobody ever came to relieve him. I did that stretch a whole winter. By the end I’d save up the day’s jokes for him. Last night of it, I said, ‘You’re relieved, soldier.’ The boots stopped. Never heard ’em again. I missed him.",
      },
      {
        id: "hanfeng_lullaby",
        title: "Something the pups can’t know",
        text: "I sing to ’em. When they’re crook. Not awake, I’d never hear the end of it. That little one from the east dormitory had a fever, and I didn’t know what to do with my hands. So I sang her the only thing I’ve got. It’s a marching song. *He clears his throat, going red under the stubble.* It’s got a verse about a sergeant’s backside. I hummed that bit. She went right off. Next morning she tells everyone she dreamed of a bear in a temple. Now there’s a queue of ’em, kid. Every sniffle. ‘Senior, will the bear come?’ How do you say no to that?",
      },
      {
        id: "hanfeng_young",
        title: "What you’d tell young Han",
        text: "Him? That great lump? *He leans back and gives it some thought.* I’d say, stop sucking your belly in, nobody’s looking. I’d say, write to your mother yourself, never mind the spelling. A girl in the harness shop used to go quiet when I came in. I thought she didn’t care for me. Twenty-odd years on I’m halfway up a mountain with a rib in my hand, and it hits me. *He smacks himself on the forehead.* I’d tell him that. And I’d say, there’s a bad stretch coming, son, a long one. You keep walking. There’s a fire at the end, and some fool’s saved you a seat.",
      },
    ],
    hers: [
      {
        id: "hanfeng_h_home",
        line: "I won, so cough up. When you were a lad, kid, what did home smell of? First thing in your head. Mine’s wet grain and my mother swearing.",
        replies: [
          { say: "Woodsmoke. And something burning", back: "Heh! Somebody couldn’t cook. That’s how you tell a real home. Folk who can’t cook, doing it anyway, ’cause you’re hungry. *He lifts his cup to it.* Here’s to whoever burnt it.", later: "Burnt some rice for you, kid. On purpose. Go on, smell it. Pups thought I’d gone soft in the head. ...Close?" },
          { say: "This place, more and more", back: "*He grunts. He looks out at nothing in particular and rubs his nose with a knuckle.* Socks and incense, then. Heh. You could’ve done better. ...So could I. Didn’t, though. Drink up." },
        ],
      },
      {
        id: "hanfeng_h_trust",
        line: "Old soldier’s question, and I’ll know if you’re dodging. If it all goes to hell and I’m not there. Who do you want at your back? I’ve a reason for asking.",
        replies: [
          { say: "Lu Chen, eyebrows and all", back: "Good. *It comes out thick, and he coughs to cover it.* That’s the reason. I’m training him for it. Doesn’t know. He thinks I just like shouting. Don’t you tell him, or he’ll salute till his arm comes off.", later: "I moved the lad up to live steel. Because of what you said. He dropped it on his foot. He’ll be fine, kid. He’ll be more than fine." },
          { say: "You. So be there", back: "That’s not how it... *He stops. He puts the gourd down, with care, further off than usual.* All right. All right, kid. That’s an order, then. I was always good at orders. It was the officers I couldn’t stick." },
        ],
      },
    ],
  },

  {
    id: "mingyue",
    pick: { pitch: "Oh, listen when it goes in, darling. A nice round G. I’ll only miss when I’d like another note." },
    greet: {
      first: "Mm, so this is you at rest, darling. You hum, did you know? Very low. The floor likes it. *She props her chin in her hand.* I warn you, I play the way I wake up. Slowly.",
      day: [
        "You’re a little sharp today, darling. Sit, and we’ll loosen you by half a tone.",
        "Is it morning? It feels like morning. The cook says it’s nearly supper. We disagree about so much, he and I.",
        "I’ve had one tune stuck in my head since breakfast, and it belongs to the man who mends the buckets. Help me lose it.",
      ],
      night: ["Hush, listen, {name}. *The whole house is still.* That’s my favourite bar of the day. Everyone else’s song has finished. Now come here and start mine."],
      soon: ["Again, darling? That’s not a visit. That’s a refrain. I’m extremely fond of refrains."],
      missed: ["You were gone so long that I began to play in the wrong key and nobody told me. The cicadas were embarrassed. Come, sit, bring me my note back."],
      afterWin: ["I’ve put my defeat to music, darling. It’s short, it’s sad, and there’s a very silly bit in the middle where you grin."],
      afterLoss: ["There he is, my gallant loser. You sigh in thirds when you’re beaten, darling. I came back hoping to hear it again."],
    },
    checkIn: {
      ask: ["Don’t tell me in words yet, darling. Just breathe out... mm. There’s something in it. Now the words. How was today?"],
      moods: {
        good: {
          say: "Bright. It was a good one",
          back: "Yes, I hear it, all major thirds and a bit of a skip. *She taps it out on your hand.* I’ll keep that. Some evening when I can’t find a tune, darling, I’ll simply play your day.",
          later: "I played your good day on the roof, darling. Two disciples began to dance and denied it afterwards. You’re very catchy.",
        },
        tired: {
          say: "Tired. Everything’s been loud",
          back: "Poor thing. *She lays a finger to her lips, and for a long while there is nothing at all.* ...There. That’s a rest, darling. It’s part of the music. You take as many bars as you like.",
          later: "You sound rested. I bribed the gong-boy to strike softly for three mornings. He was heartbroken. It’s the only thing he likes.",
        },
        rough: {
          say: "Sour. All of it went wrong",
          back: "Mm. Then we shan’t tune it up into something pretty. *The laziness has gone out of her voice.* People always asked me for a cheerful one, on their worst nights. Tell me it flat, darling. I’ll keep you company down there.",
          later: "I thought of your sour day, darling. I found the chord for it. It’s ugly, and it’s honest, and if you wait long enough it does turn into something.",
        },
      },
    },
    quips: {
      yours: ["Oh, that landed right on the beat.", "Pretty. Do it again, but slower.", "You played that like a man with a secret, darling."],
      hers: ["Mm. Did that sting? It was only a grace note.", "I closed my eyes for that one. Truly.", "And... rest. That’s how one leaves a phrase."],
      think: ["No hurry, darling. I’m listening to you think. It’s in six.", "Someone downstairs is whistling flat. I’m being so brave about it.", "Your fingers drum when you’re worried. Little, little, long."],
      ahead: ["I seem to be winning. How energetic of me."],
      behind: ["I’m only letting the tune sink before it rises, darling."],
      night: ["Your voice has dropped a fourth, {name}. I know what that means.", "Closer. I can’t hear your heart from over there."],
    },
    lost: ["Beautifully done. I lost my place around the middle, darling. You bit your lip and I missed two whole bars.", "Yours. *She applauds with two fingers against her palm, terribly lazy.* Take a bow. No, a deeper one. I’m enjoying the angle."],
    won: ["I won? How? I was lying down for most of it. *She laughs, low and delighted.* Oh, don’t look so wounded, darling, it’s in such a lovely key.", "Mine, I think. The loser peels me a pear. It’s not a rule. I’ve just made it one."],
    draw: ["An unresolved ending. Mm. They’re terribly fashionable, darling, and they keep one awake all night. We’ll have to play on."],
    talks: [
      {
        id: "mingyue_bucketman",
        line: "I steal hums, darling. People do it when they think that they’re alone. The bucket-mender has four bars of something so lovely that I followed him about for a week. He thinks I’m after his buckets.",
        replies: [
          { say: "Did you ask him about it?", back: "I did, in the end. His wife used to hum it, doing the washing. He’d forgotten the rest. So I made him up an ending. He listened, and said, ‘No, that’s not it.’ Then he asked me to play it again.", later: "The bucket man brought me a bucket, darling. A tiny one, for my hairpins. He hums my ending now. Badly. I’m so proud that I could burst." },
          { say: "Have you stolen any of mine?", back: "Eleven. *She does not even pretend to be ashamed.* There’s one you do over letters, one for soup, and a dreadful little march for going to see elders. I’ve got them written down. I’ve called it ‘The Sovereign Suite’." },
        ],
      },
      {
        id: "mingyue_mornings",
        line: "I’ve been told there’s such a thing as the hour of the Dragon. The herb girls speak of it. They say the light’s charming. I’ve always supposed it was like the sea serpent, darling: seen only by sailors, and only when drunk.",
        replies: [
          { say: "Come and see it with me", back: "Before breakfast? On purpose? *She gazes at you as though you’d proposed a voyage.* For you, darling, I’ll stay up until it arrives. That’s the only honest way to meet a morning. From behind.", later: "I saw it, darling. The morning. A rooster was involved. He holds one note much too long and believes himself a genius. I felt that I knew him." },
          { say: "You’re missing nothing", back: "I knew it. *She sinks back into the cushions, vindicated.* It’s a rumour put about by people who own chickens. Come a little nearer. You’ve a very sensible pulse." },
        ],
      },
      {
        id: "mingyue_empty_house",
        line: "I’d like to play a great theatre once with nobody in it. All those seats, and only the dust listening. No one coughing. No one looking at my shoulders. Just to find out what I’d play, darling.",
        replies: [
          { say: "Could I sit at the back?", back: "In the very last row? With your eyes shut? *She thinks about it, turning a curl round her finger.* You don’t count as somebody, darling. No, that came out wrong. You’re the only one who doesn’t make me perform.", later: "I practised for my empty theatre, darling. I pretended the last row was taken. I played much worse, and I liked it a great deal more." },
          { say: "What do you think you’d play?", back: "Something with mistakes in. *It’s out before she can dress it up.* I’ve never been allowed a wrong note on a stage. I’d play it, and leave it hanging there, and look at it. I might wave." },
          { say: "Their loss, not hearing it", back: "Oh, they’ve heard plenty. Eleven hundred nights of moonlight and partings. *She stretches like a cat in sun.* Let the dust have a turn. Dust never once asked me for ‘something jolly’." },
        ],
      },
      {
        id: "mingyue_tuning",
        night: true,
        line: "I’ve been finding out what notes you make, {name}. *One fingertip rests at your collar and begins, without any haste, to go down.* That’s a breath in... and that’s a lovely one. I’ve not reached the end of the scale. Hold still.",
        replies: [
          { say: "And when you reach the end?", back: "Then I go back to the beginning, darling. One always practises a scale in both directions. *Her smile is against your throat now, and the humming goes right through you.* Oh. There’s a note I hadn’t got.", later: "I wrote your scale down, {name}. I daren’t play it with the window open. The first five notes made a passing nun drop her basket." },
          { say: "Two can tune, you know", back: "Can they? *You find the place beneath her ear, and the lazy voice breaks clean in half.* ...That was not in any key at all. Do it again. I’d like to be quite sure what I am." },
        ],
      },
    ],
    asks: [
      {
        id: "mingyue_river_rule",
        title: "Why boatmen never whistle",
        text: "On the Crimson river, after dark? Never, darling. They’ll row, they’ll sing, they’ll swear beautifully, but if a new boy whistles, they’ll put a hand over his mouth. The river whistles back. It’s perfectly true, I’ve heard it: you’d think that it was only an echo off the cliffs, except it comes a third higher, and it goes on for a bar after you’ve stopped. The old ones say it’s a girl who’s learning the tune. She’s only ever got as far as the second line. I always wanted to teach her the rest. I used to lie there and whistle it under the blanket, very small.",
      },
      {
        id: "mingyue_worst_song",
        title: "The worst song you ever sang",
        text: "‘Ode to the Honourable Magistrate’s New Roof.’ Commissioned. Forty-one verses, darling. He’d written it himself. He rhymed ‘gutter’ with ‘utter’, and ‘utter’ with ‘gutter’. By verse twelve the drummer was crying. By verse twenty I’d found that if I sang very, very tenderly, no one could hear the words, and the ladies began to weep. I sang the tiles like a dying lover. I sang the drainpipe as if it had left me. *She hides her face in her sleeve, shaking.* He wept. He said that nobody had ever understood the roof before. He sent me a tile. I’ve still got it. I keep my tea on it.",
      },
      {
        id: "mingyue_laugh",
        title: "Something you’d like to hear",
        text: "Mm. You’ll laugh. That’s it, actually, that’s the answer. I know a hundred songs that’ll make a room weep, darling. It’s easy. You go down a third and look out of a window. But I’ve never once written anything that made a person laugh out loud. A proper one, with a snort in it. I tried. I wrote a comic song about a goose, and people sighed. They said how true. *She sounds honestly aggrieved.* I want a fat, silly, happy tune that someone’s auntie sings while she’s plucking a duck, and gets wrong, and nobody remembers that it was ever mine. Imagine it. Being that useful.",
      },
      {
        id: "mingyue_listen",
        title: "What you hear in the dark",
        night: true,
        text: "You, mostly. *She has her cheek on her arm, looking up at you.* The rain on the tiles, the beam that ticks, then you. You make a sound when I put my hand flat on your back, just there, {name}. It’s hardly a sound. It’s what a door does when it’s been leaned on for years and somebody lifts the latch. I’ve a trained ear and a hundred lovers’ songs by heart, and not one of those poets ever got it down. They all wrote about sighs. *Her voice goes slower still.* So I do it again, to check. I’ve checked a great many times. I’d like to check now.",
      },
    ],
    hers: [
      {
        id: "mingyue_h_song",
        line: "I won, darling, so hum for me. The first tune you remember, from before you were anybody. Don’t tell me what it’s called. I’d like to guess who sang it.",
        replies: [
          { say: "*You hum it, badly*", back: "Someone with cold hands and a lot to do. *She has shut her eyes.* It’s a working tune. There’s a gap, where they lifted something heavy. They were tired, and they sang it to you anyway. Again. I want it right.", later: "I’ve learned your tune, darling, with the gap in it. I tried filling the gap. It was worse. I’ve put it back." },
          { say: "I’ve forgotten how it went", back: "No one forgets. It only sinks. One night you’ll be half asleep or doing up your boots, and it’ll walk in. Then come and wake me, whatever the hour. And you know what sleep is to me." },
        ],
      },
      {
        id: "mingyue_h_quiet",
        line: "My forfeit, then. You’ve a silence you go into, darling. You’re smiling, someone’s talking, and you’re simply not in the room. It’s very old, that silence. Is it a bad place, or only a far one?",
        replies: [
          { say: "Far. But I can hear you", back: "Can you? *She plucks your sleeve as though it were a string.* Then I’ll do that, when you’ve been gone for more than sixteen bars. You needn’t come back at once. I’d just like you to know somebody’s kept the time.", later: "You went off again earlier, darling, with that elder droning. I counted to twelve and you came back by yourself. I was so pleased that I missed my own entrance." },
          { say: "Some nights it’s bad", back: "Mm. *She doesn’t ask, and she doesn’t sigh.* I had one like that. The trick is to leave a small sound in it, so it knows it’s being watched. I’ll leave my window open. I’m always up." },
        ],
      },
    ],
    peek: {
      offer: [
        "An encore, for the winner. I’ve three things to change into, {name}, and each of them’s in a different key. Listen. *Behind the screen something slides, and something chimes.* Which would you like to see?",
        "I’ve sung for a hundred rooms that wanted this, darling, and they got a ballad about the moon. *She trails her fingers along the top of the screen.* You get to say what I come out in. Take your time. I like the suspense.",
      ],
      after: [
        "Oh, {name}. That breath you just lost, I’d have paid a whole orchestra for it. *She holds quite still, to hear if there’s another.* There. The others are in a lower key.",
        "You’re listening to it as well as looking. I knew you would. There’s a sound that it makes when I walk. *She walks.* That’s only the prelude, darling.",
      ],
      hints: ["Something in a lower key", "What I wear for the last song", "The quiet one", "The one that rustles", "What I hum in the bath in", "Close your eyes and listen first"],
    },
  },

  {
    id: "huaqian",
    pick: { pitch: "Throwing sharp things. At a target. That holds still. *A pause.* Cute." },
    greet: {
      first: "You. Me. A table. No blades. *She sits. Puts four knives on the floor. Then a fifth.* Guild never taught this. Sitting. For nothing.",
      day: [
        "Late. By nine breaths. Thought you were dead. Was going to be annoyed.",
        "Brought buns. Red bean. Paid for them, even. Felt strange.",
        "Practised something. *She breathes in.* Good day. There. Said it to a door first. You did better.",
      ],
      night: ["Bolted the window. Sat down before you came. *She is not wearing the mask, or very much.* Tired of being hard to find, {name}. Find me."],
      soon: ["You again. Good. Hadn’t moved. Knew you’d be back. Hoped."],
      missed: ["Days. Slept on your roof. Not worried. It’s a good roof. *A beat.* Three tiles loose. Fixed them."],
      afterWin: ["You won last time. Didn’t sleep. Not angry. Kept replaying your hands."],
      afterLoss: ["Beat you last time. Told the crow. It wasn’t impressed. I was."],
    },
    checkIn: {
      ask: ["How was it. Today. All of it. Can wait. Am very good at waiting."],
      moods: {
        good: {
          say: "Good. A quiet, good day",
          back: "Hm. *She studies your face from the hairline down, as for a contract, and nods once.* No lie. Shoulders low. Didn’t know I was checking your shoulders. Now I do. Keep it up.",
          later: "You had a good day. Before. Been thinking what’s in one. Made a list. Buns. You. Short list.",
        },
        tired: {
          say: "Tired. Can’t think straight",
          back: "Then don’t. *She shifts her stool round until she’s between you and the door.* Eyes shut. I’ll play both sides. If anyone comes in, they’ll wish they’d knocked. Sleep.",
          later: "You snore. Last time. Left side only. Didn’t mind it. Guild would have made me report that.",
        },
        rough: {
          say: "Badly. It got to me",
          back: "Name? No name. Fine. Not that kind. *She puts the knife away. Two fingers come to rest on your wrist.* Don’t know what to say. So. This.",
          later: "Your bad day. Asked the healer what people do. She said soup. Made soup. Tastes like a wall. Drink it.",
        },
      },
    },
    quips: {
      yours: ["Clean.", "Didn’t see that. I see everything.", "Hm. Do that slower. For study."],
      hers: ["Done.", "You blinked.", "Quiet, wasn’t it."],
      think: ["Heart’s fast. Yours. Not mine. Fine, mine.", "Two guards outside. One’s got a cold.", "Take longer. I like the view."],
      ahead: ["Winning. Don’t look at the score. Look at me."],
      behind: ["Losing. New. Don’t hate it."],
      night: ["You could reach me from there. Noted.", "Lamp’s too bright. Or I’m blushing. Kill the lamp."],
    },
    lost: ["You won. *She turns that over.* Lost before. Someone always died of it. This is better.", "Beaten. Didn’t let you. Want that known. Tell no one."],
    won: ["Won. *The corner of her mouth moves, about the width of a blade.* That was a smile. Don’t make a thing of it.", "Target down. *A pause.* Want a bun?"],
    draw: ["Neither. Strange. Contracts don’t do that. *She thinks.* Like it. Again."],
    talks: [
      {
        id: "huaqian_goose",
        line: "Took a contract on a goose once. Real one. Rich widow. It bit her. Full fee. *She looks at her hands.* Three days. Rooftops. Rain. Never got near it. Best guard I ever met.",
        replies: [
          { say: "What happened to the goose?", back: "Retired. Took it to a lake. Two li from here. *A pause that costs her something.* Told the widow it was done. Gave her a feather. Only contract I ever failed on purpose. Before you.", later: "Saw the goose. Has a wife. Looked at me like I owed it money. Gave it bread." },
          { say: "You lost to a goose", back: "Once. *Her eyes narrow by a hair.* Ask Su Qingxue about geese. Go on. Then come back and laugh. We’ve got a pact, her and me. First one we ever had." },
        ],
      },
      {
        id: "huaqian_cats",
        line: "Problem. Cats. They follow me. Six now. Can’t shake them. Can lose a tribunal hunter in four streets. Can’t lose the fat one. It sits outside my door. Tells everyone where I am.",
        replies: [
          { say: "They think you’re one of them", back: "Quiet feet. Sleeps on roofs. Doesn’t come when called. *She works it through.* ...Hm. That’s fair. That’s insulting. The fat one brought me a mouse yesterday. Thought I was bad at hunting.", later: "Fat cat’s got a name now. Don’t ask. *A long pause.* Dumpling. I said don’t ask." },
          { say: "Do you feed them?", back: "No. *Silence.* Fish. Twice a day. Off the bone, the old one’s got bad teeth. That isn’t feeding. That’s bribing witnesses." },
        ],
      },
      {
        id: "huaqian_bell_door",
        line: "Want to try something. Walk up to a door. Knock. Someone says ‘who is it’. Say my name. They open. *She frowns.* Never done it. Thirty cities. Always came in by the window.",
        replies: [
          { say: "Try mine. I’ll be in", back: "Now? *She’s gone. It takes a very long time. Then two small knocks, as if the wood might bite, and a whisper: ‘It’s Hua Qian.’ She steps over the sill like a cliff.* Hm. Warmer, this way in.", later: "Knocked at the kitchen. Said my name. The cook screamed. Then gave me a dumpling. Mixed results." },
          { say: "What would you bring them?", back: "Bring? *It had not occurred to her.* People bring things. Right. A plant. Wouldn’t say what it’s for. Then I’d sit. On a chair. Facing in. Till someone says stay for supper." },
          { say: "I’d miss the window", back: "Hm. *Something very wicked goes by, far back in her eyes.* Didn’t say I’d stop. Door for days. Window for when you’ve kicked the blanket off." },
        ],
      },
      {
        id: "huaqian_distance",
        night: true,
        line: "Trained to know distance. Arm. Knife. Throw. *She moves her stool in. Then again. Her knee touches yours.* No word for this one. Guild didn’t have a word. Closer than a blade.",
        replies: [
          { say: "We could call it ours", back: "Ours. Good word. Short. *Then there’s no stool between you at all, and her mouth is at your jaw.* Attempt... lost count. Hold still.", later: "Told myself one night off a week. From you. For discipline. *A beat.* Lasted until the stairs." },
          { say: "Still too far", back: "Greedy. *It’s nearly a laugh. She’s in your lap before the breath of it has gone.* This is zero. There’s nothing past zero. Prove me wrong. All night, if you like." },
        ],
      },
    ],
    asks: [
      {
        id: "huaqian_snores",
        title: "What a night guard hears",
        text: "Everything. I know how you all sleep. Didn’t ask to. Han Feng snores in marches. Left, right. Lu Chen salutes. Asleep. Hits the wall with it. The Saintess mutters numbers. Gets to three. Stops. Starts again. Wan’er rehearses. She dies most nights, very well, then asks for wine. *She breaks a bun in two and pushes half across.* Someone on the third floor laughs in her sleep. Won’t say who. She doesn’t laugh much, days. So. I know that about her. First winter I counted breaths to see who’d be easy. Now I count to see that they’re all there. Same roof. Same counting. Strange.",
      },
      {
        id: "huaqian_disguise",
        title: "Your worst disguise",
        text: "Wedding singer. *She closes her eyes, as at an old wound.* Target was the groom’s uncle. Plan was: arrive, sing one song, poison the soup. Didn’t know a song. Nobody asked me that, before. So I stood there. Two hundred guests. I said the words to a contract. Slowly. Sadly. ‘Half in silver. Half on delivery.’ They wept. The bride’s mother asked for it again. They paid me. Put flowers on me. Someone’s grandfather danced. *A pause.* Uncle lived. Couldn’t get to the soup for all the people hugging me. Never told the guild why. Still know the tune I made up.",
      },
      {
        id: "huaqian_smell",
        title: "A smell you can’t stand",
        text: "Lilies. Guild burned them, before a job. So you’d carry something sweet out over the other smell. *She’s silent long enough for the lamp to spit.* There was a vase of them in the hall, here. My first week. I stood outside it. Couldn’t go in. Didn’t say. Next day they were gone. Radishes in the vase. Actual radishes. With the leaves on. Someone had seen me stop. I never found out who. Checked the kitchens. The guards. You. *Her eyes slide to you and stay.* You smell of ink. A little of soup. Good. Don’t change it.",
      },
      {
        id: "huaqian_first_stay",
        title: "The first night you stayed",
        night: true,
        text: "Never slept beside anyone. Rule one. You’re soft, asleep. I meant to go when you did. Had the window picked out. *She takes your hand, turns it palm up, and talks to that.* You rolled over. Put your arm on me. Heavy. Pinned my knife hand. Asleep! Best grapple I’ve ever been in. Could have broken it in four places. Lay there working out the four places. Then I worked out how your chest goes up. Then it was light. Birds. My hair was in your mouth. *Very quietly:* Never seen a morning from inside one, {name}. Do it again. Pin the other hand too.",
      },
    ],
    hers: [
      {
        id: "huaqian_h_why",
        line: "Won. One question. First time I came for you. You heard me. I know you did. You poured a second cup. *She looks at the cup in front of her.* Why.",
        replies: [
          { say: "You’d been out in the cold", back: "Nobody. In twenty-two years. Asked if I was cold. *She drinks what’s in the cup, to the bottom, and holds it out.* Was, though. Another.", later: "Brought my own cup. Same one. Took it, that first night. Thought you’d noticed. You had, didn’t you." },
          { say: "I wanted to see your face", back: "Got the mask. *One finger taps her bare cheek.* Took you a long time to get the rest. You never asked. You just kept pouring. Dangerous. Best trap I ever walked into." },
        ],
      },
      {
        id: "huaqian_h_normal",
        line: "Question. Seriously. What do people do. When they like someone. Not kill for them. Before that. The small part. Never learned the small part.",
        replies: [
          { say: "They save each other the last bun", back: "*She looks at the plate. One bun. She looks at you. With one finger, as if disarming it, she slides the plate across.* ...That’s it? That’s all it is? Been doing that for weeks. Thought I was ill.", later: "Here. Last bun. *She has clearly guarded it with her life.* Lu Chen asked for it. Told him no. Know what it means now." },
          { say: "They say each other’s names", back: "Names. Hm. Guild said never. *She faces you squarely and grips the edge of the table.* {name}. ...Oh. Yes. That does something. Careful with that." },
        ],
      },
    ],
    peek: {
      offer: [
        "You won. Prize. *She’s gone from the chair. Her voice comes from behind the screen; you didn’t see her get there.* Going to put something on. No mask. Say what, {name}.",
        "Kept some things hidden. Under your own floor. *She’s got a board up already, and her back to you.* Choose one. I’ll wear it. I’ll be watching you look. That’s the part I want.",
      ],
      after: [
        "Pulse jumped. Saw it. In your neck. *She leans in to the spot.* Attempt nine. Finally got you.",
        "Tailor kept talking. Pretty this, lovely that. *She turns round once, without a sound.* You said nothing. Better. Said it with your whole face.",
      ],
      hints: ["Nowhere to hide a knife", "What’s under the black", "From under your floor", "Not for work", "Something you won’t hear coming", "Look behind you"],
    },
  },

  {
    id: "xiewuyou",
    pick: { pitch: "Pitch-pot, my lord: a gentlemen’s game, invented for banquets where nobody was trusted with a bow. How homely." },
    greet: {
      first: "You honour me, my lord. *He bows, sits with his back to the wall, and lays down his closed fan.* I must confess that I mean to let you win. I must also confess that I may not manage to hide it.",
      day: [
        "My lord. I have swept, I have poured, and I have dismissed the gentleman who was listening behind the screen. He sends his regards.",
        "The oolong is at its bitterest. Do sit. Nothing improves a conversation like a drink that both parties regret.",
        "I had eleven matters to raise with you today, my lord. Ten will solve themselves by supper. The eleventh is that I was looking forward to this.",
      ],
      soon: ["My lord returns within the day. The clerks have a wager on it. I took the other side, for appearances, and I have never been so pleased to lose money."],
      missed: ["Several days, my lord. I played both sides in your absence. One of us was insufferable about it."],
      afterWin: ["I have annotated my last defeat, my lord. Where the margin was too narrow for my admiration, I have attached a sheet."],
      afterLoss: ["I won, last time. I have slept poorly since. Kindly restore the natural order, my lord; I have even brought cakes."],
    },
    checkIn: {
      ask: ["A question without a scheme in it, my lord, so forgive me if I ask it clumsily. Are you well? I have a report that says so. I did not believe the handwriting."],
      moods: {
        good: {
          say: "Quite well. Truly",
          back: "Ah. *He opens the fan, and you glimpse behind it, briefly, an expression with no design in it whatever.* Then I have nothing to arrange this evening. How extraordinary. I believe that I shall simply have another cake.",
          later: "You were well when we last sat, my lord. I entered it in the Ledger, among the crimes and the coincidences. It rather lowers the tone. I’ve left it in.",
        },
        tired: {
          say: "Tired of being clever",
          back: "Then be dull, my lord. I implore you. I shall say something about the weather, you will agree with it, and we shall go on so for an hour, like two retired magistrates. I have always envied them.",
          later: "I have secured you a free afternoon, my lord. It took nine letters, two rumours and a borrowed ox. Do nothing with it. I shall be offended by anything less than nothing.",
        },
        rough: {
          say: "Badly. No quotations, please",
          back: "None. *The fan is laid down. What he pours is not the bitter oolong but something plain and hot.* I sat alone with such a day once, my lord. I would not recommend it. I am here.",
          later: "That bad day, my lord. I did not enquire into its causes. I did find them out, naturally. That is different. They will not trouble you again before the harvest.",
        },
      },
    },
    quips: {
      yours: ["Exquisite. I had only prepared for the merely brilliant.", "Ah. So that is what you were smiling at.", "My lord, I should like that one framed."],
      hers: ["How careless of me. I appear to have succeeded.", "That was not in the plan. I had better thank it.", "Forgive me. The hand was quicker than the courtesy."],
      think: ["Pray do not hurry. I am composing your excuses for you.", "The clerk at the door has shifted his feet. He has bet on you.", "I know nine things you could do, my lord. You will do a tenth."],
      ahead: ["I am winning. Would you be so kind as to stop it, my lord?"],
      behind: ["I am losing precisely according to schedule. A little ahead of it, in fact."],
    },
    lost: ["My congratulations. *He beams as though you had handed him a province.* I resisted for nearly all of it, my lord. You may tell people that you were pressed.", "Defeated. I shall go home and be insufferably happy. The Annals of Ash say nothing on the subject; I must write it in."],
    won: ["Oh dear. *He regards his own victory with distaste, like something the cat has left.* I had three ways to lose, my lord, and you blocked them all. I hope you’re ashamed.", "I seem to have won. Would you care to accuse me of cheating? It would be a great relief to us both."],
    draw: ["Even. Two men who each hoped to be generous, my lord, and nobody the richer. I have known treaties like it. They lasted longest."],
    talks: [
      {
        id: "xiewuyou_dinner",
        line: "I was invited to dine by the Third Elder, my lord. His cook boils things. To be spared it, I arranged a border incident, a visiting inspector and a small flood. He has moved it to next week.",
        replies: [
          { say: "You could just say no", back: "*He regards you with real wonder.* Simply... decline? With the word itself? My lord, I have toppled a cabinet. I have never once said ‘No, thank you, I dislike cabbage.’", later: "I said it, my lord. ‘No, thank you.’ To his face. He said, ‘Oh thank heaven, my cook is dreadful.’ We ate noodles. I believe we are friends. I feel quite unwell." },
          { say: "I’ll come with you", back: "Into the cabbage, my lord? Unarmed? *He lays a hand upon his breast.* Then I shall go gladly. We will need a signal. If I praise the soup, set fire to something." },
          { say: "I’d have flooded it too", back: "I knew that you would understand. Modestly, of course. Ankle depth. *He lowers his voice.* The fish in his pond have been having a delightful time. I may keep it on a retainer." },
        ],
      },
      {
        id: "xiewuyou_hand",
        line: "I can write in sixty-one men’s hands, my lord. Generals, poets, a rather fine abbot. Yesterday I sat down to write to an old friend and could not, for a moment, recall which was mine.",
        replies: [
          { say: "Yours slants, like a raised eyebrow", back: "Does it? Yes... yes, it does. An eyebrow. *He takes up a brush, writes one line with his sleeve held back, and considers it.* There he is. Good evening, sir. I had thought you’d left town.", later: "I wrote my letter, my lord. In my own hand, eyebrow and all. My friend replies that it’s illegible, and that he wept to see it." },
          { say: "Whose do you like best?", back: "A pastry-cook’s, in the southern capital. *There is no irony in it at all.* Round, floury letters, all pleased to be there. I use it only for good news. I had little practice with it. Lately, a little more." },
        ],
      },
      {
        id: "xiewuyou_cricket",
        line: "I have acquired a cricket. It got into the archive a month ago, and I meant to put it out. It has a view on everything I read aloud, my lord. It has been silent on only one document. I had that man followed.",
        replies: [
          { say: "And? Was he guilty?", back: "Of embezzling four hundred barrels of salted fish! *The fan snaps open in triumph.* I’ve told the clerks that it was deduction. I could hardly put ‘Informant: a cricket’. He has a small desk now. He sits on it.", later: "The cricket has been promoted, my lord. Under-Secretary for Silences. Two of my clerks have asked how one applies." },
          { say: "What’s its name?", back: "The Honourable Opposition. *He says it warmly.* It has been a very long time since anyone in my office disagreed with me out loud after dark, my lord. I find that I read better for it." },
        ],
      },
      {
        id: "xiewuyou_peonies",
        line: "A delicate matter, my lord. The gardeners have planted peonies beneath my window. The flower of prosperity, elegance and high office. I cannot abide them. They look like ministers.",
        replies: [
          { say: "Now I can’t unsee it", back: "The large pink one is the Minister of Rites, to the life. It droops when anyone else is being praised. *He sips, serene in his malice.* I water that one myself, my lord. One should never neglect an enemy.", later: "The Minister of Rites has blown over in the wind, my lord. I wore black. Two of the gardeners were moved to tears." },
          { say: "What would you plant instead?", back: "Beans. *It takes him a moment to go on.* My wife grew them up the study window. I said it was beneath the dignity of my office. She said the dignity of my office could help shell them." },
        ],
      },
    ],
    asks: [
      {
        id: "xiewuyou_exam",
        title: "The question you failed",
        text: "I placed first, my lord, so nobody ever asks. But there was one. ‘What does the state owe a farmer?’ I wrote eleven pages. Granaries, tariffs, flood relief, with precedents. The examiner returned it with top marks and one line at the foot. ‘Did you ask any?’ *The fan has stopped.* I had walked past nine hundred farmers on the road to that hall, with a donkey, composing. I had not. I have carried that slip in my sleeve ever since. When I draft a policy for you now, I send a clerk down first with a jug of wine and orders to listen. They come back quite altered.",
      },
      {
        id: "xiewuyou_haunted",
        title: "The secret of the Grand Archive",
        text: "The old Imperial Archive has a ghost, my lord, for I invented him. Clerk Mu. I needed an evening’s peace. I let it be known that a clerk had died of overwork among the tax rolls and still walked, sighing, wherever a man was idle. The results were astonishing. The filing was finished two years early. *His eyes gleam above the fan.* Then one night I was there alone, very late, reading what I ought not to have read. I heard a sigh. I put it down to nerves. I turned round, my lord, and every roll I needed had been laid out upon the table. In order.",
      },
      {
        id: "xiewuyou_school",
        title: "If you ever retired",
        text: "Retire? I have forty enemies living, my lord; it would be discourteous. *But he doesn’t close the subject, or the fan.* A village school, I suppose. Eighteen children, a stove that smokes. I’d tell them every sum was a conspiracy. There is always one at the back, you know, who has seen that the lesson’s wrong and is deciding whether it is safe to say so. My father caned that boy, and then he sat up half the night checking whether the boy was right. I would like to find that one early. I would like to say, ‘Go on.’ Only that. ‘Go on. What have you noticed?’",
      },
      {
        id: "xiewuyou_laugh",
        title: "Who gets the better of you",
        text: "Among the living? You, my lord, daily. Lady Ye, whenever she troubles to. But if you want my true conqueror, it is Auntie Bo, of the laundry. I sent my robes down with a coded note in the hem. A matter of some delicacy. They came back starched, with a second note. ‘Your agent in the west is lying to you, dear, he’s got a wife there. Also, you’re too thin.’ I offered her a post at three times my salary. She said that she’d think about it once the sheets were dry. That was in the spring, my lord. The sheets, I am told, are still damp.",
      },
    ],
    hers: [
      {
        id: "xiewuyou_h_trust",
        line: "It seems that I must ask you something, my lord, and I find my wit has left the room. You know precisely what I am. You sit across from me and eat my cakes. Why have you never had them tested?",
        replies: [
          { say: "They’re very good cakes", back: "They are. I make them myself. The clerks are told they come from the south. *He straightens the plate by a hair, not quite looking at you.* Nobody has taken the first bite before me in twelve years, my lord.", later: "Cakes, my lord. Walnut. I have not touched them. I thought that you might like to go first, as usual. It’s become the best part of my week." },
          { say: "I know who you’d never harm", back: "The Annals of Ash... no. No, I haven’t one for that. *He bows, very simply, as a village schoolmaster’s son might.* It is a great nuisance, my lord, being believed." },
        ],
      },
      {
        id: "xiewuyou_h_lose",
        line: "Then satisfy a strategist’s curiosity, my lord. When you let a rival think he has won, and he struts, and all the hall applauds him: what do you think about, standing there with that gentle face?",
        replies: [
          { say: "What’s for supper", back: "Supper. I wrote six pages upon that expression, my lord. I called it ‘the stillness of the abyss’. *His shoulders have begun to shake.* It was dumplings, wasn’t it? At the Alliance banquet. It was dumplings.", later: "I have amended my lecture, my lord. ‘The stillness of the abyss, or possibly dumplings.’ The students took it down without a flicker. I despair of them." },
          { say: "Whether he has anyone at home", back: "Ah. *He is quiet for the space of a move.* And then you leave him enough to go home with. I had noticed that, my lord. I took it for strategy. I’m rather glad to have been wrong." },
        ],
      },
    ],
  },

  {
    id: "zhaolinyu",
    pick: { pitch: "Noted: one vase, forgery, handsome. Twelve arrows, overpriced. *Click.* Even odds. I never give anyone even odds." },
    greet: {
      first: "Let’s be clear about terms, Sect Master. No stake, no commission, no witness. *Click. She frowns at the bead as if it had misfired.* Then what is it for? ...Oh. Fun. I’ve seen it listed. I’ve never handled any.",
      day: [
        "You’re punctual. That’s worth four per cent. Sit down, I’ve ordered tea at trade price.",
        "I sold a man his own umbrella this morning. He thanked me. I feel marvellous. Let’s play.",
        "One hour. I’ve told my clerks I’m in a valuation. It isn’t even a lie, depending where I look.",
      ],
      night: ["Books closed. *She locks the abacus in a drawer.* There. I can’t count a thing until morning, {name}. You’ll have to say when it’s too much."],
      soon: ["Twice in a day. That’s either a habit or a bargain. *Click.* I’ll take both."],
      missed: ["Noted: absent, several days. I didn’t miss you. I ran up a loss. It’s different. *A bead slides back and forth.* It isn’t very different."],
      afterWin: ["You owe me a rematch, with interest compounding by the hour. I’ve been up to see how large it’s got. It’s adorable."],
      afterLoss: ["My favourite investor returns to the market that ruined him. I do admire a man who doesn’t read the small print."],
    },
    checkIn: {
      ask: ["Status report. No. That’s how I ask warehouses. *She clears her throat.* How are you? You. The man, not the holdings."],
      moods: {
        good: {
          say: "Up. Well up on yesterday",
          back: "Then for heaven’s sake don’t sell. Hold. *She is smiling at the abacus instead of at you.* I can always tell a rising market. It’s got better posture. I’m rather glad that I bought early.",
          later: "You were up, last time. I checked this morning, and you still are. I’m not watching the price, Sect Master. I just happened to be at the window. Three times.",
        },
        tired: {
          say: "Tired. Nothing left in stock",
          back: "Then we shut the shop. *She turns an imaginary sign round in the air with one finger.* Sit. I’ll do the frightful thing where I don’t talk about money. I can manage nearly a quarter of an hour.",
          later: "Restocked? You look it. I sent up a mattress. Goose down, slept on by two emperors and a very lazy poet. It’s a loan. It isn’t a loan.",
        },
        rough: {
          say: "I took a loss today",
          back: "How bad? *Then her hand comes down flat on the beads, and stops them.* No. Wrong question. I’ve had the kind of day that people came round to add up. Here. Sit by me. No charge.",
          later: "Your bad day. I wrote it off. I actually did, I’ve a column. It says ‘not his fault, carry nothing forward’. That’s binding, Sect Master. I stamped it.",
        },
      },
    },
    quips: {
      yours: ["Noted. With irritation.", "That move was undervalued. Mostly by me.", "Fine. Going once. Going twice. Yours."],
      hers: ["Sold!", "I’d like that one engraved.", "*Click.* That’s the sound of you getting poorer."],
      think: ["Time is money. You’re costing me a fortune. Carry on.", "I’m not staring. I’m appraising.", "Father used to say a slow buyer is a serious buyer."],
      ahead: ["I’m ahead. Would you like to talk terms, or shall I just gloat?"],
      behind: ["A dip. Everyone panics at a dip. Do I look panicked? Don’t answer."],
      night: ["You’re in breach of my personal space, {name}. Renew it.", "I’ve lost count. I never lose count."],
    },
    lost: ["You win. Let’s call it a gift. *Click.* Let’s not. I tried to stop you with everything I had, and it was wonderful.", "Noted: beaten, fairly, by a man who doesn’t even gloat. I must be going blind."],
    won: ["Mine! *The honk is out before she can catch it, and she claps both hands over her mouth.* You didn’t hear that. I’ll pay you not to have heard that.", "Closed, in my favour. That’s the best deal I’ve done all week, and I bought a harbour."],
    draw: ["Zero. Nothing gained, nothing lost, an hour gone. *She stares at the total.* Why do I feel like I’ve robbed somebody?"],
    talks: [
      {
        id: "zhaolinyu_umbrellas",
        line: "Noted, in confidence: I once bought four hundred umbrellas. In a drought. They were so cheap, Sect Master. It didn’t rain for two years. I still can’t look at a cloud without feeling personally insulted.",
        replies: [
          { say: "What did you do with them?", back: "Sold them as sunshades to a visiting embassy. Then it poured, for the first time in two years, on the day of their parade. *Click, click, her eyes shining.* They think that I arranged it. They’ve never bought from anyone else.", later: "I’ve kept one of the four hundred. It’s got a hole. It’s by the door to remind me to stay humble. It isn’t working, but it’s a nice handle." },
          { say: "Even you make bad buys", back: "One. Two. There was a singing fish. It didn’t. *She slumps, chin on her fist, thoroughly un-gilded.* Everybody thinks I was born with an eye. I was born with a father who let me buy the fish." },
        ],
      },
      {
        id: "zhaolinyu_worthless",
        line: "If I had an afternoon with no use to it, I’d open a stall. Just one table. Everything on it worth absolutely nothing. A nice stone. A button. And people could only have it if they told me why they wanted it.",
        replies: [
          { say: "I’d want the button", back: "Why? *She’s leaning forward, no beads, no edge.* That’s the rule. What’s wrong with your own buttons? Is one missing? Who sewed it on? ...You see? I’d never close. I’d be there until midnight, over a button.", later: "I’ve started a box, Sect Master. For the stall. A stone, a cork, half a comb. I’ve insured it. I couldn’t help myself. They asked for the value. I went quite red." },
          { say: "You’d go mad by noon", back: "By eleven. Somebody would offer me a copper for the stone, and I’d hear myself say, ‘Two.’ *She rubs her forehead.* I’d need someone beside me to tread on my foot. It’s an unpaid position. The view’s good." },
          { say: "Keep a place for my things", back: "What have you got that’s worth nothing? *She has already swept your side of the table with a glance, and then come back to you, more slowly.* No. Sorry. Everything I can see from here’s far out of range." },
        ],
      },
      {
        id: "zhaolinyu_haggle",
        line: "Bai Zhan informs me I haggle in my sleep. In the wagon, last trip, I got somebody down from ninety to sixty, then I said ‘and you’ll throw in the donkey’. He says I sounded so happy.",
        replies: [
          { say: "Did you get the donkey?", back: "I woke before we’d signed! *She is honestly bitter about it.* I lay there with my eyes screwed shut, thinking ‘donkey, donkey’. Nothing. It was a very good donkey, Sect Master. It had a hat.", later: "I dreamt about the donkey again. I got him, and the hat, for fifty-five. I’ve been smiling at clients all day and they’re terrified." },
          { say: "What would you haggle me to?", back: "You? I’d open low, to be insulting. You’d smile. I’d go up. You’d go on smiling. *She puts the abacus face down.* And I’d pay whatever you said, and tell everybody I’d robbed you." },
        ],
      },
      {
        id: "zhaolinyu_audit",
        night: true,
        line: "I’ve found an irregularity, {name}. *Her finger travels down the front of your robe, fastening by fastening, like a column of figures.* Six buttons. I’ve budgeted for none. I’m afraid I’ll have to go through everything.",
        replies: [
          { say: "I’ve nothing to declare", back: "They all say that. *One button. Two. Her voice stays perfectly professional, though her hands don’t.* ...That’s undeclared. That’s very much undeclared. Lie back, {name}. This is going to take the whole of the night shift.", later: "I’ve closed the file on your audit, {name}. Then I found that I’d mislaid a page. I shall simply have to start again from the top button." },
          { say: "Shouldn’t the auditor be audited?", back: "That’s... a fair clause. *Your hand is at the gold clasp on her shoulder, and she’s forgotten to breathe.* Go on. Every line. I’ve nothing to hide, and I went to a great deal of trouble over it." },
        ],
      },
    ],
    asks: [
      {
        id: "zhaolinyu_chair",
        title: "The strangest lot you’ve sold",
        text: "A chair. Plain elm, one arm loose. We’ve sold it nine times. Whoever buys it brings it back within the year and pays us to take it. It isn’t cursed, exactly. *Click.* When you sit in it, you tell the truth. Small truths. ‘I’ve never liked that vase.’ ‘I miss my brother.’ The last man was a banker. He sat down to do his accounts and stood up and closed the bank. It’s in the strongroom, under a sheet. I sat in it once, when I was sure nobody was there. *She looks at her tea.* I said, ‘I want to go home now, please.’ I was already home.",
      },
      {
        id: "zhaolinyu_nose",
        title: "How you spot a fake",
        text: "Everyone thinks it’s the glaze. It’s the seller. An honest man looks at the pot. He can’t help it, he’s sorry to see it go. A liar looks at you. *Click.* Father taught me that. After that, you hold it and shut your eyes and think of someone using it. If it’s real, there’s always someone. A thumb’s worn the handle. She was left-handed. She was cross. With a fake, there’s nobody there. I tried it on you, the first day. I shook your hand and shut my eyes. You thought it was grit. *Shorter, now:* There was somebody there. There were rather a lot of him.",
      },
      {
        id: "zhaolinyu_skewer",
        title: "Your secret extravagance",
        text: "I bid against myself. Don’t tell the guild. There’s a small house sale, the last day of every month, back rooms, bits and pieces. I send two clerks with two paddles, and neither knows about the other. They hate each other now. Last month they fought over a cracked duck. Pottery, green, quite hideous. I paid eleven times what it’s worth. *Click, click, and then the honk gets away from her entirely.* I was behind the curtain with my sleeve in my mouth! I could have stopped it at any time! I’ve named the duck. He’s on my desk. He’s listed under ‘office expenses’, and so, I suppose, am I.",
      },
      {
        id: "zhaolinyu_silk",
        title: "What it costs to undress you",
        night: true,
        text: "To the copper? I know, as it happens. *She counts on your fingers, since hers are busy.* Outer robe, eighty. Sash, forty. Pins, a small farm. I used to put it on like armour and think: nobody could ever afford to get to the end of this. Then you’d such patience with that wretched clasp, {name}. You didn’t tear it. You didn’t even hurry. You found the little hook that everyone misses. *Her sentences are getting short.* And I was sitting there with nothing on that was worth anything. Just me. Unpriced. You looked at that the longest. I’ve bought quicker clasps since. That’s your answer.",
      },
    ],
    hers: [
      {
        id: "zhaolinyu_h_best",
        line: "I’ve won, so I’m calling in a small debt. Best money you ever spent, Sect Master. Not the largest. The best. I ask all my clients. It tells me more than their books do.",
        replies: [
          { say: "Soup, for a stranger", back: "Soup. *She’s silent for so long that the tea goes cold.* I’ve asked for ten years. Generals say swords. Husbands say rings, if the wife’s in earshot. I’ve never had soup. I’m going to need a new column.", later: "I bought a man soup yesterday. A porter. I didn’t log it. I’ve been twitching about it ever since, Sect Master, and I believe I’d do it again." },
          { say: "Shelter, for somebody hunted", back: "What did that run to? A bed, some tea? *She looks up at the beams, along the walls, adding.* And they’re still here. That’s what you mean. Noted. That’s the best return I’ve ever seen on a pot of tea." },
        ],
      },
      {
        id: "zhaolinyu_h_poor",
        line: "Forfeit. If I lost all of it tomorrow, the Vault, the harbour, this sash, and turned up at your gate with one copper and a duck. *She’s lining up beads that don’t need it.* What would I be worth? Roughly. To you.",
        replies: [
          { say: "The same. Is the duck staying?", back: "The duck stays. *It’s half a laugh and half something else.* You were supposed to need a moment. Everyone needs a moment. I’d left you room for one. Thank you. Move over. I’m sitting on that side.", later: "I told the duck what you said, Sect Master. He’s taken it well. I had to lie on the office floor for a while." },
          { say: "Bring the copper. I’ll frame it", back: "That one’s not for sale. *Her hand has gone to her sleeve, where the oldest copper in the house of Zhao lives.* But I’d let you hold it. Nobody’s held it. Forget I said that. Don’t forget it." },
        ],
      },
    ],
    peek: {
      offer: [
        "Private viewing. One bidder. *She taps the dressing-room door with one gold nail.* There are three lots, {name}, they’re all to be shown on me, and they’re all as seen. Which first? I’ve never been so nervous at an auction.",
        "A dividend, for a loyal investor. I’m going to go and put something on. *It’s pure auction house, and she spoils it by going pink.* Say what. No reserve. Oh, heavens, no reserve at all.",
      ],
      after: [
        "Well? I’m told I’m a sound long-term holding. *She peers at your face, and the honk escapes.* Oh! You’ve gone quite blank! I’ve bankrupted you!",
        "They charge by weight for this sort of thing, did you know? It was shockingly good value. *She turns, to show you the rest of the saving.* I do like a bargain, {name}. So do you, by the look of you.",
      ],
      hints: ["Lot one. Handle with care", "The one I outbid a duchess for", "Very little, very well made", "Withdrawn from public sale", "What I wear to count money", "A sealed bid, dear. Trust me"],
    },
  },

  {
    id: "liuqing",
    pick: { pitch: "A slender thing, a narrow place, a man concentrating. Shall we say I’ve seen this one before, patron?" },
    greet: {
      first: "A table for two, and nobody’s paying. How shall I behave, patron? *She pours, and leaves it an honest finger below the rim.* That’s the first true measure I’ve poured a man in years. Shall we say I’m making an effort?",
      day: [
        "Good. You’ve come without your public face, patron. It was beginning to crease at the corners.",
        "Sit where I can’t see the door. I’d like to find out whether I can stand it.",
        "Three things I like in a visitor: he’s warm, he’s quiet, and he’s you. Shall we say the list was padded?",
      ],
      night: ["I’ve put out the red lantern, my dear. *She shakes her hair loose.* On the boat it meant ‘engaged’. Here it means I’m in to one man only. Sit closer."],
      soon: ["Back so soon, patron? A cleverer woman would make you wait. Mm. I’ve given up being quite so clever."],
      missed: ["Four men described your absence to me. One said a journey, one said a war, one said a woman. I paid them all and believed none. Which was it?"],
      afterWin: ["I’ve been let win by a great many men, patron. You simply beat me. Shall we say I’ve been humming ever since?"],
      afterLoss: ["You came back to the scene of the crime. *She hums, content.* They always do, but they don’t often bring their own tea."],
    },
    checkIn: {
      ask: ["I read men for a living, patron, and I’ve covered your page with my hand. I’d rather that you read it to me. How was your day?"],
      moods: {
        good: {
          say: "Sweet, for once. Truly sweet",
          back: "Is that what that is? *She looks at you the way one looks at the first plum on a tree.* I took it for a new perfume. Don’t explain it. The nice ones bruise. Just sit there and smell of it.",
          later: "You left some of that good day on my cushion last time, patron. I’ve told the maid not to beat it.",
        },
        tired: {
          say: "I’ve smiled all day. It aches",
          back: "Ah. *Her thumb finds the exact spot beneath your cheekbone.* There. I had it for eighteen years. You press, you let the jaw drop, you look like a carp. Go on, patron, be a carp. No one here’s buying.",
          later: "Did you do your carp, patron? I did mine, this morning, at an ambassador. It slipped out. He thinks that it’s fashionable. By next week it will be.",
        },
        rough: {
          say: "Bitter. I’d rather drink than talk",
          back: "Then drink. Slowly, and something hot. *She moves the wine out of reach and the tea into it.* I’ve sat with men who drank to forget, my dear. They forgot the wrong things. I’ll hum. You needn’t listen.",
          later: "I kept your bitter day to myself, patron. A broker, with something like that in her hand, and not even a price on it. Shall we say I surprised us both?",
        },
      },
    },
    quips: {
      yours: ["Mm. And with such an innocent face.", "Who taught you that, patron? I’d like to thank her.", "That was rude, handsome and very well timed."],
      hers: ["Did you think I was looking at you? I was.", "One should always watch the other hand, patron.", "Shall we say that was an accident?"],
      think: ["Everyone tells me things when they’re thinking. You’re telling me plenty.", "Don’t hurry. I’m paid by nobody, for once.", "Mm, mm. That’s not a hint. It’s a tune."],
      ahead: ["I’m winning. Would you like to be consoled now, or in instalments?"],
      behind: ["I’m losing, patron. How novel. I keep checking if I’m doing it on purpose."],
      night: ["Your knee’s been telling me secrets for some time, my dear.", "I had a clever remark. You’ve unlaced it."],
    },
    lost: ["Yours. I didn’t give it to you, patron. I should like you to know that. I’ve given away so many that I’d forgotten the taste of losing one.", "Beaten by a man who kept his eyes on my hands. Most of them lose just there. *A soft hum.* I taught you too well."],
    won: ["Mine, I think. *She turns her empty cup over with one finger.* Don’t pout, my dear. Men have paid in deeds and silver to lose to me, and you got it free.", "I win, patron, I win, I win. Shall we say I’m being dignified about it?"],
    draw: ["Neither. How very tender of us. In the pavilion, an even game meant both players wanted the evening to last."],
    talks: [
      {
        id: "liuqing_rice",
        line: "I’m supposed to be accomplished, patron. Lute, verse, eleven ways to fold a napkin. Shall I tell you all that I can cook? Burnt rice. The crust off the bottom of the pan, with sugar. I do it superbly.",
        replies: [
          { say: "Make me some", back: "In these sleeves? *She’s already turning them back.* On the boat we scraped for it after the guests had gone. One spoon, six of us, giggling like thieves. Nothing’s ever tasted so stolen. ...You’ll have to scrape, too.", later: "I burnt you some rice, my dear. On purpose, with art. The cook’s gone to lie down. Bring your own spoon." },
          { say: "Eleven ways to fold a napkin?", back: "Swan, lotus, crane, ‘he’s lying’, ‘he’s rich’, ‘he’s armed’, ‘water this one’s wine’... *She folds yours as she talks, and sets it by your cup.* That? It’s a new one. I’m not telling you what it says." },
        ],
      },
      {
        id: "liuqing_birds",
        line: "I buy caged birds, patron. Every market day. I bring them home, I open the little door, and they look at me as if I’m simple. One’s been walking about my balcony for a fortnight. He’s decided that he lives there.",
        replies: [
          { say: "Perhaps he likes the landlady", back: "He insults the landlady. At dawn. In somebody else’s dialect. *Her smile isn’t the pavilion one.* The door’s open, the sky’s open, and there he is on my slipper, shouting. I never knew that staying could be so noisy, my dear.", later: "The lark’s brought a friend, patron. I’ve now two birds who won’t leave and nineteen empty cages. Shall we say I’ve lost control of the balcony?" },
          { say: "And the ones that go?", back: "Straight up, and never a look back. *She hums a few notes.* Good. I’d be ashamed of them otherwise. I watch until I can’t tell which dot it is. Then I go in and drink their health." },
          { say: "What do you do with the cages?", back: "I had a clever idea about lamps. Then one about flowers. *She turns her cup round.* They’re in a cupboard, with the doors off. It turns out that’s all I wanted. Just a cupboard full of cages with no doors." },
        ],
      },
      {
        id: "liuqing_old",
        line: "I mean to be a dreadful old woman, patron. A stick. Enormous earrings. I shall say precisely what I think to magistrates and pinch their cheeks. I’ve begun practising on Lu Chen. He thanks me.",
        replies: [
          { say: "I’ll carry your parasol", back: "Will you? In thirty years, when it’s only for the shade and nobody’s turning to look? *She doesn’t quite look at you until you’ve nodded.* Then you’ll be frightful too. We’ll share a bench. We’ll review everybody’s hats.", later: "I’ve found our bench, my dear. South-facing, near a noodle stall, magistrates passing at all hours. I sat on it for a while. I put my bag on your half." },
          { say: "Start now. What do you think?", back: "Now? Of you? *She takes your cheek between finger and thumb, and pinches, quite hard.* Too thin, sleeps badly, terribly kind, and thinks no one’s noticed. There. Oh, I shall be magnificent at sixty." },
        ],
      },
      {
        id: "liuqing_unrehearsed",
        night: true,
        line: "There were forty lessons, dear. How to look back over a shoulder. How to let a sleeve slip. *Hers slips, and she glances down in honest surprise.* That one just fell. Do you know, I can’t remember a single one of the others?",
        replies: [
          { say: "Then don’t. Come as you are", back: "As I am. *She comes round the table, and nothing about it is graceful; she knocks the cup over.* Leave it. Leave it, my dear. Nobody was ever in such a hurry in the entire forty lessons.", later: "You’ve ruined me for artifice, my dear. I tried a glance on the mirror this morning, and all it said was, ‘When’s he coming back?’" },
          { say: "Teach me lesson one", back: "‘Make him wait.’ *She’s very near; there’s orchid oil and warm breath, and then a silence that lasts about as long as a match.* ...I failed that one just now. Did you see? Shall we go straight on to forty?" },
        ],
      },
    ],
    asks: [
      {
        id: "liuqing_lanterns",
        title: "What the river lanterns mean",
        text: "You thought they were for prettiness? Oh, patron. Every pleasure boat on the Crimson river talks, over the guests’ heads. Two yellows: ‘cheap wine tonight, send your drunks to us.’ A green at the stern: ‘kind captain, he’ll take a girl to the bank and forget to count.’ Blue: ‘inspector aboard, hide the silver.’ One boat hung a blue one every night for a year. The inspector was in love with the cook. I still can’t look at a festival without reading it. Last year some child had hung blue, green, yellow, yellow over a dumpling stall. ‘Inspector, kind, drunk, drunk.’ I went over. It was perfectly correct.",
      },
      {
        id: "liuqing_worst_guest",
        title: "Your favourite guest ever",
        text: "You’d expect a prince. He was a cartwright. He’d saved for three years, and when I sat down to pour he said, ‘If it’s all the same to you, miss, would you mind if I just slept?’ He’d nine children. *She holds up nine fingers and laughs.* He took off his boots, lined them up, and slept like the dead for one entire stick of incense. I sat there and watched a man want nothing whatever from me. I nodded off myself. When I woke, he’d mended my stool. One leg had been short for years. Shall we say I think of him whenever I sit down?",
      },
      {
        id: "liuqing_bad_at",
        title: "A lie you couldn’t tell",
        text: "To a dog. *She says it as one admits to a murder.* I’d lied to governors, patron. Then there was an old hound tied up at the harbour office, and his man wasn’t coming back; I’d heard it that morning, and he hadn’t. All I had to say was, ‘He’ll be along soon.’ Four little words! I opened my mouth, and nothing came. I sat down on the wet stones in a silk worth a boat, and I told him the truth. He put his chin on my knee. He lived with me for years. He was the only one who ever knew when I was working.",
      },
      {
        id: "liuqing_ask_want",
        title: "What nobody ever asked you",
        night: true,
        text: "‘What do you like?’ *She laughs without a sound.* You asked it with your mouth against my shoulder, my dear, as if it were ‘pass the salt’. I’ve had verses written to my wrists. I’d eighteen years of knowing what everyone liked before they’d sat down. And I lay there, and I looked, and the drawer was empty. *Her fingers are walking up the inside of your arm.* So we’ve been finding out, haven’t we? Slowly. With a certain amount of trial. I’ve a list now. I don’t write things down, as a rule, but that one I’ve written down. Shall we say I’d like to add to it?",
      },
    ],
    hers: [
      {
        id: "liuqing_h_hands",
        line: "A forfeit, patron, a small one. Everyone’s got a face for when they’re found out. I’ve seen all of yours but that. What are you hiding that’s so silly you’d be ashamed to have me know it?",
        replies: [
          { say: "I practise my smiles too", back: "You don’t. In a glass? With the chin? *She lifts the corner of your mouth a hair, as one craftsman helps another.* You’re over-using the left. There. Now it’ll fool everybody but me.", later: "Let me see today’s, patron. Mm, better, much better on the left. But that one there, just now, when you came in? You never practised that." },
          { say: "I keep every note you send", back: "Those are burnt after reading. It’s a rule. I invented the rule. *For a moment she’s nobody’s courtesan at all.* I used to end them with something clever. Now I’ll have to go back to thinking about them for hours." },
        ],
      },
      {
        id: "liuqing_h_free",
        line: "I win, so tell me. You’ve a mountain, a throne, a hundred people wanting your ear. When was the last time you did something just because it was pleasant? I ask three things at once, patron. I only mean one.",
        replies: [
          { say: "Now. This is that", back: "*She looks at the table, the tea, the two of you, as though someone had held up a lamp.* Is it? Mm. I’d been sitting here working out what you came for, my dear. What an old, silly habit.", later: "I’m not going to wonder what you came for, patron. I’ve decided. *She pours, right up to the brim, and spills some.* There. That’s my new way of doing it." },
          { say: "I honestly can’t remember", back: "No. I thought not. *She takes the cup away from you, and then the frown.* Then I’m prescribing it. A bath, a pear, a silly song, and nothing to be learned from it. I’ll stand guard. I’m told I look harmless." },
        ],
      },
    ],
    peek: {
      offer: [
        "I’ve sold a great many glimpses, my dear. This was never on the list. *She’s undone one earring, and is considering the other.* I’m going to change for you, because I feel like it. Into what? Shall we say it’s a gift?",
        "A good winner deserves something he can’t bid for. *She looks at you over the edge of the folding screen, so that only her eyes show.* Tell me what I’m wearing, patron, and don’t hurry. I’d like to be looked forward to.",
      ],
      after: [
        "Mm. You looked at the face first. *She comes no nearer, holding your eye.* They never look at the face first. Come here, my dear, and I’ll let you see to the rest.",
        "Three things to notice, {name}: the lamp, the way I’m standing, and who it’s for. *A low hum.* I’ve practised the first two for years. I had to make up the third.",
      ],
      hints: ["What the house never sold", "The one I bought with my own money", "Something for after closing", "What I look like off duty", "Slow to put on. Slower to take off", "Never mind what. Watch"],
    },
  },

  {
    id: "baizhan",
    pick: { pitch: "Drovers play this with horseshoe nails and a helmet. *Nod.* Quieter with arrows. Helmet’s owner prefers it too." },
    greet: {
      first: "Captain. *Nod. He leans the spear in the corner, moves it a hand closer, and sits.* Not much for games. Ke was. Said I played like a man loading a cart. You’ve been warned.",
      day: [
        "Captain. Boots off, if you like. Floor’s swept. I swept it.",
        "Good road today. No holes. Thought I’d stop in while my luck held.",
        "Brought dried persimmons. Eat. You go first. That’s manners, not poison.",
      ],
      soon: ["Back already. *Nod.* Good. Hadn’t put the cups away yet."],
      missed: ["Long stretch, Captain. Checked the gate each night. Lamp was lit. Kept it lit. That’s all. Sit."],
      afterWin: ["You won last time. Told the mule. Mule says it was my wrist. Mule’s never been wrong yet."],
      afterLoss: ["Won, last time. Linyu asked why I was whistling. Didn’t know I was."],
    },
    checkIn: {
      ask: ["How’s the load, Captain. *Nod at your shoulders.* You’re carrying it high on the left. Means it’s been a day."],
      moods: {
        good: {
          say: "Light. It was a fine day",
          back: "*Nod. A second one, slower.* Good. Don’t say why, if you don’t want. A good stretch of road doesn’t need a reason. You just walk a bit slower on it. Make it last.",
          later: "You’d had a fine day, last time. Told Linyu. She said ‘noted’. She was smiling, though. Fine day got round.",
        },
        tired: {
          say: "Worn down, brother",
          back: "Then put it down. *He drops his own cloak on your shoulders. It weighs as much as a small horse.* I’ve got the watch. Nothing comes past me. Slept men behind this spear for ten years. Haven’t lost one yet.",
          later: "Keep the cloak, Captain. Got another. *A pause.* Haven’t. Getting one. You slept better in it. Keep it.",
        },
        rough: {
          say: "Hard road today",
          back: "Ah. *He peels a persimmon, all in one strip, and puts it in front of you.* Won’t tell you it gets better. Tell you what an old drover told me. ‘You’ve done today. Nobody can make you do it twice.’",
          later: "Thought about your hard road, Captain. Walked it myself, in my head. Couldn’t find a shorter way either. You went the right way round.",
        },
      },
    },
    quips: {
      yours: ["*Nod.*", "Good, that. Didn’t see it coming. I see most things coming.", "Ke would’ve sworn at that. He’d have meant it kindly."],
      hers: ["Hm. That worked.", "Like loading a cart, Captain. Heavy end first.", "Lucky. *A pause.* Three times lucky."],
      think: ["Take the time. Road’s not going anywhere.", "Wind’s dropped. ...Sorry. Habit.", "You’ve got a tell. Won’t say which. Wouldn’t be fair."],
      ahead: ["In front. Don’t like it. Can’t see who’s behind me."],
      behind: ["Losing. Done it before. You keep walking."],
    },
    lost: ["You win. *Nod.* Good clean game. Wouldn’t have minded losing that one twice.", "Beaten. *He holds out a big hand, and shakes yours once, properly.* That’s how we end it on the road. Win or lose. Then someone puts the kettle on."],
    won: ["Won. *He checks it, twice, as he’d check a girth.* Hm. Holds up. Don’t tell anyone I’m pleased, Captain.", "That’s mine. Sorry, Captain. *A pause.* Not very."],
    draw: ["Level. *Nod.* Best way to travel, side by side. Nobody eats the other man’s dust."],
    talks: [
      {
        id: "baizhan_buttons",
        line: "Got a tin. Buttons. Every man I ever rode with loses one, sooner or later. I pick it up. Mean to give it back. *He rubs his jaw.* Got a hundred and six now, Captain. Never gave back one.",
        replies: [
          { say: "Is one of them mine?", back: "*The silence is that of a man caught on a wall with a ladder.* Blue. Four holes. Came off your cuff at the gate, your second week here. Can have it back. If you want.", later: "Offered you that button. You didn’t take it. *Nod.* Good. Put it on top, in the tin. Where I can see it." },
          { say: "Do you know whose is whose?", back: "All. Bone one’s Fat Gao. Brass, that’s Old Zhao, last button on his good coat. There’s one from a bandit. Decent man, wrong job. *A nod, mostly to himself.* Some nights I tip ’em out. Roll call. They’re all present." },
        ],
      },
      {
        id: "baizhan_horse_song",
        line: "Sing to the packhorses. Nights, on the road. Keeps ’em settled. *He looks as if he’d sooner discuss a wound.* One of the drovers heard. Now they all want it. There’s requests, Captain.",
        replies: [
          { say: "What do you sing them?", back: "Inventory. *He holds your eye, dead level.* ‘Twelve bolts of silk. Nine sacks of rice.’ Doesn’t matter what. Slow, going down at the end. Horses don’t want a story. They want to know it’s all been counted.", later: "Tried a proper song, Captain. For the horses. One with a chorus. The grey one bit me. Back to the rice." },
          { say: "I’ve a request, then", back: "No. *He looks at the door, then at his boots, and it comes out low, gravelly and entirely in tune:* Four jars of oil... two... crates of... pears. That’s it. That’s all there is." },
        ],
      },
      {
        id: "baizhan_letters",
        line: "Bought a brush, Captain. A real one. Been learning. Can write ‘road’. ‘Horse’. ‘Rain’. Wrote Linyu a note yesterday, by myself. She read it. Went out of the room for a bit.",
        replies: [
          { say: "What did the note say?", back: "‘Horse. Rain. Home late.’ *He looks at a big ink-stained thumb.* She’s put it in a frame. Clerk told me. It’s in the Vault, next to a painting worth a town. Got ‘late’ wrong, too.", later: "Got a new word, Captain. ‘Brother’. Fourteen strokes. *He puts a folded scrap by your cup and looks out of the window.* Bit crooked. It’s you I was practising it for." },
          { say: "What word comes next?", back: "‘Persimmon’. *Nod.* It’s got a lot of legs. Lu Chen says do an easier one. Don’t want an easier one. I like persimmons." },
          { say: "I’m proud of you", back: "*He nods. He goes on nodding for a little longer than is needed.* Thirty-three. Fingers like fence posts. Old Zhao used to say, never too late to grease a wheel. ...Right. Good." },
        ],
      },
      {
        id: "baizhan_extra_wagon",
        line: "Rule of the road, Captain. After dark, you never count the wagons out loud. New lad did, last month. Counted eight. We’d set out with seven.",
        replies: [
          { say: "And what did you do?", back: "Nothing. Left room for it at the fire. That’s what you do. *He pours the tea, unhurried.* In the morning there’s seven. And there’s ruts, behind the last one, going off where there’s no road. Nice even ruts. Good driver.", later: "Counted again, last trip. Quiet, in my head. Eight. *Nod.* Set out an extra bowl. In the morning it’d been washed." },
          { say: "You’re pulling my leg", back: "*He looks at you. A whole kettle could boil in it. Then the bark, short and rusty.* ...Eighth one was the cook’s. He’d stopped behind a bush. Lad’s still sleeping under his wagon." },
        ],
      },
    ],
    asks: [
      {
        id: "baizhan_dance",
        title: "The bravest thing you’ve done",
        text: "Danced. *He lets that stand a while.* Wedding, one of the drovers. His sister sat by the wall all evening. Big girl. Bad leg, same as mine. Nobody asked her. I’ve gone into a pass with nine arrows coming down, Captain, and I tell you I sat there with my hands sweating for an hour. Then I got up. Said, ‘I’ve got one good leg.’ She said, ‘So have I.’ *He looks into his cup, and his whole face has eased.* Other sides, see. We added up. Went round that floor like one man on two good legs. Trod on everybody. She’s got four children now. Sends me socks.",
      },
      {
        id: "baizhan_goosepass",
        title: "The inn with no door",
        text: "Fourth Pass. There’s an inn up there that’s got no door. Just the frame, and a curtain. Snow comes in. Ask the old woman why, she says, ‘He might have his hands full.’ Husband. Went out for firewood. *Nod.* I worked it out from the beams, Captain. Sixty years back. Everybody knows he’s not coming. Nobody says it. But there’s not a carter on that road goes by without bringing in an armful of wood. All of us. You come in through the curtain with your hands full, and she looks up. Then she says, ‘Oh, it’s you, dear. Put it there.’ Got the best-stacked woodpile in the west.",
      },
      {
        id: "baizhan_fear",
        title: "Something that scares you",
        text: "Speeches. Linyu made me give one. Opening of the new stables. Forty people. She’d written it out for me, back before I could read much, so I’d learned it by heart. Stood up. Gone. All of it. Just wind in there. *He taps his forehead.* So I looked at the stables. I said, ‘Good roof.’ I waited. I said, ‘Dry.’ Then I sat down. Thought I’d shamed her. The drovers were on their feet, Captain. Throwing hats. One said that it was the only speech he’d ever agreed with all of. They’ve carved it over the door. ‘Good roof. Dry.’ I go in by the back.",
      },
      {
        id: "baizhan_want",
        title: "What you’d like one day",
        text: "Dog. *Nod.* Big one. Not clever. Couldn’t have one, the way I live. It’s not fair on it, always leaving. But I’ve thought about it. I’d have a step to sit on. Dog’d be on my bad side, for the warm. We’d watch the road, and somebody’d come up it, and he’d get up, and look at me, and I’d say, ‘It’s all right. He’s one of ours.’ That’s it. That’s the bit I like. Having someone to say it to. *A pause.* I’ve been saying it to the spear. It’s not the same. Doesn’t wag.",
      },
    ],
    hers: [
      {
        id: "baizhan_h_road",
        line: "Get a question, do I. Hm. *He takes it as seriously as a bridge.* You’ve walked further than most, Captain. It shows in how you sit down. Was there ever a place you wanted to stop?",
        replies: [
          { say: "One. It isn’t there now", back: "Ah. *He fills your cup. He doesn’t say sorry.* Drovers say you never really leave a place like that. You pack it. If you want to set it down here a while, there’s room.", later: "That place you told me of. The one that’s gone. *A flat stone, a house scratched on it.* Don’t know how it looked. Put a door on." },
          { say: "Here. I’m stopping here", back: "Good. *He looks round at the lamp, and the spear in the corner that he’s not checked in some time.* Me too, I think. Hadn’t said it out loud. Doesn’t sound as bad as I thought." },
        ],
      },
      {
        id: "baizhan_h_brother",
        line: "One thing I’ve wanted to know. The elder brother’s meant to go first. Into rooms. Over ice. You go first for everybody, Captain. *He frowns at his hands.* So who goes first for you?",
        replies: [
          { say: "You could, now and then", back: "*He walks to the door, opens it, looks out, left, right, shuts it, comes back and sits down.* Clear. Like that? Not hard. Could do that every day.", later: "Went ahead of you on the stair this morning. Don’t know if you noticed. Third step’s loose. *Nod.* Was loose." },
          { say: "Nobody. I’m used to it", back: "No. You can get used to a stone in your boot, Captain. Doesn’t mean you should walk on it. *Nod.* I’m thirty-three and I’ve one good knee. I’ll go first. You say when it’s ice." },
        ],
      },
    ],
  },

  {
    id: "yaoling",
    pick: { pitch: "The arrows are bamboo, Sunlight! Good family. I’ve asked them nicely, but they won’t take sides." },
    greet: {
      first: "A game! Mm-hm! I’ve watched people play for three hundred years, Sunlight, and no one ever asked me in. *A tendril creeps out of her sleeve towards your cup; she taps it.* That one cheats. I raised it badly. Sit, sit!",
      day: [
        "There you are! You smell of paper. You’ve been indoors too long, Sunlight, you’ve gone all pale at the stem.",
        "I’m four leaves happy today. It was three, and then you came through the door.",
        "I brought rainwater. It’s a very good one, it came down sideways. Drink it slowly, and tell me what you taste.",
      ],
      night: ["Some flowers only open after dark, {name}. *She draws the green silk off one shoulder.* People think they’re shy. They aren’t. They’re just particular about who’s awake."],
      soon: ["Oh, back already! I hadn’t even turned towards the window to look for you. Well, my hair had."],
      missed: ["Days and days! I know that’s nothing. I once waited forty years for a toad. But he wasn’t you, Sunlight, and I minded this more."],
      afterWin: ["You beat me last time! I told the ginseng. She said, ‘Serves you right.’ We’re not speaking until supper."],
      afterLoss: ["I won last time, Sunlight, and I grew two new leaves! Look, just here! You should lose more often. It’s so good for the garden."],
    },
    checkIn: {
      ask: ["Let me see you. *She tilts your chin toward the light, exactly as she would a seedling.* Hm. Are you thriving, Sunlight, or only standing up? There’s a difference. I’ve been both."],
      moods: {
        good: {
          say: "Thriving. New shoots and everything",
          back: "I can tell! You’re leaning! Plants do it, people think they don’t, but they do. *She leans too, until your shoulders touch.* There. Two things growing the same way. In a hundred years we’d be a lovely arch.",
          later: "You were thriving last time, Sunlight. I told the whole terrace and they’ve been competing with you ever since. I’ve never had such beans.",
        },
        tired: {
          say: "Drooping, a little",
          back: "Oh, that’s allowed. I drooped for nine years once. Everyone said ‘poor thing’, and I was only resting. *She moves your cup into the shade, and then you.* Just let the water come up. I’ll keep the bees off.",
          later: "You’ve come up again! I knew you would. I put a jar of dew by your bed that night. You drank it in your sleep and said ‘thank you, General’.",
        },
        rough: {
          say: "Something got at the roots",
          back: "Yes. *All the bounce goes still, and something very old looks out at you.* It hurts under the ground first. You needn’t show me where. I’ll just put my roots down next to yours, Sunlight. That’s how we do it.",
          later: "I’ve thought about your roots, Sunlight. A cedar on my cliff was struck once. It took sixty summers to close. It’s the best tree there. Ask the owls.",
        },
      },
    },
    quips: {
      yours: ["Ooh! That’s the cleverest thing I’ve seen since the heron!", "Do you hear that? The orchids are clapping.", "You did that as if you’d years to spare. I like it."],
      hers: ["Mm-hm! And that’s what three hundred years will get you!", "Wasn’t me. It was the vine. No, it was me!", "That’s a whole new leaf, that one."],
      think: ["I’m thinking. It goes at about the speed of moss.", "You’ve a crease between your eyes. It’d hold a lovely puddle.", "Shen Lian says I hum when I’m plotting. Hm, hm, hm."],
      ahead: ["I’m winning, Sunlight! Is this what tall things feel like?"],
      behind: ["I’m losing. It’s all right. I was a mushroom once. I’ve been lower."],
      night: ["That isn’t the vine at your ankle, {name}. That’s me.", "Your hand’s so warm that something’s flowering. Don’t look yet."],
    },
    lost: ["You win! *Three petals fall out of her hair, one after another.* Those are for you. I didn’t choose to do that. It’s just what happens when I’m beaten by someone I like.", "Oh, well grown! I’d a plan, Sunlight, but it needed about eleven more years."],
    won: ["I won! I won, I won, mm-hm! *Every pot along the wall has quietly come into bud.* Oh dear. They do that. They’ve no manners when they’re proud.", "Mine! Don’t droop, Sunlight. I’ve had two hundred years’ more practice at sitting still."],
    draw: ["Neither of us! Like ivy and a wall. Nobody asks which of them is winning. They just get older and lovelier and hold each other up."],
    talks: [
      {
        id: "yaoling_wrinkle",
        line: "I’ve been looking in Shen Lian’s mirror, Sunlight. I’d like a wrinkle. Just one, here, by the eye. She says I’m mad. But every line she’s got, she knows what it was for. Mine’s like a page nobody’s written on.",
        replies: [
          { say: "What would yours be for?", back: "Laughing at you. *She doesn’t even need to think.* That time you walked into the wisteria and apologised to it. If I’d a line for that, I’d have it always. I’d touch it in the morning. ‘Oh yes. Wisteria.’", later: "Look, look here! Beside the eye! Is it one? *She holds perfectly still. It’s a crease from her pillow.* Don’t tell me, Sunlight. I’ve decided that it is." },
          { say: "Rings, not wrinkles, surely", back: "Oh! *She claps a hand to her middle.* I might have three hundred in here! Thin ones for the dry years. And a great fat one, right on the outside. You can work out for yourself which year that was." },
        ],
      },
      {
        id: "yaoling_money",
        line: "I still don’t understand money. I gave the baker a pressed violet, and he gave me a loaf and started crying. Then I gave one to the tax man. He’s given up being a tax man. What am I doing wrong?",
        replies: [
          { say: "Nothing. Don’t ever stop", back: "That’s what the baker said! It was only a violet. But I did tell him which day it opened, and what the weather was, and that it had been hoping to go somewhere. Do people not usually say?", later: "I asked Zhao Linyu to teach me money, Sunlight. She held my violet for a long time. Then she gave me four gold for it and told me never, ever to learn." },
          { say: "I’ll give you some coins", back: "Oh, I’ve got some! People keep handing them to me. I planted them. *You wait. She sighs.* I know. I know, Sunlight! But the sandals were eighty years ago. I thought it might be different with metal." },
          { say: "What’s the tax man doing now?", back: "Bees! He’s got a hat with a net. He came to tell me that nobody runs away when they see him any more. *She thinks.* Well, they do. But now he runs as well, and they all laugh afterwards." },
        ],
      },
      {
        id: "yaoling_grove",
        line: "The bamboo back home’s planning something. A whole grove flowers all at once, you know, just one time, every hundred and twenty years. They can’t keep it quiet. They’ve been rustling ‘nearly, nearly’ since I had feet.",
        replies: [
          { say: "Have you seen it happen?", back: "Twice! It goes silver, all in a single night, and it sounds like everybody breathing in. *She’s gone quite still.* Everyone who saw it with me is earth now. Good earth. I’d like you next to me for the third.", later: "I asked the bamboo when, Sunlight. It said ‘nearly’. I said I’d need a proper date, since I’m bringing somebody. There was such a lot of rustling." },
          { say: "What happens afterwards?", back: "It dies. All of it, together. *She pats your hand.* No, don’t look like that! It drops its seed first. You walk through the grey, and it’s awful, and then you see that you’re standing on green." },
        ],
      },
      {
        id: "yaoling_night_blossom",
        night: true,
        line: "I learned everything late, {name}. Shoes. Spoons. Doors. *She takes your hand and lays it at the knot of her sash, unhurried, sure of herself.* This, I took to straight away. I think I’d been waiting three hundred years for a good teacher.",
        replies: [
          { say: "You’ve been teaching me", back: "Have I? Mm-hm. *The sash falls. All along the sill, pale flowers are opening that have no business to.* Then pay attention, {name}. A woman my age doesn’t like to be rushed. She likes it to take until the dew’s down.", later: "The flowers on my sill are still open, {name}. Since that night. Shen Lian came in, looked at them, looked at me, and said, ‘Congratulations,’ and went out again." },
          { say: "And spoons? How are spoons?", back: "Still difficult. *Her laugh is low and warm against your neck, and her leg slides over yours.* I’m told that it’s all in how you hold them. Show me. Close. Like that... Oh, I see. I do like spoons after all." },
        ],
      },
    ],
    asks: [
      {
        id: "yaoling_heron",
        title: "The best thing you ever saw",
        text: "The heron and the emperor! There was a pool below my cliff, and an emperor came with four hundred people to compose a poem about stillness. And there was this old heron, on one leg in the middle, being still. The emperor waited for him to go. The heron waited for the emperor to go. *She props her chin on her hands, blissful.* Two days, Sunlight! The four hundred people started to sway. At last the emperor stood up, bowed to the heron, and went home. He never wrote the poem. He gave up a war, though. I’d the best seat in the empire. I was a mushroom.",
      },
      {
        id: "yaoling_grudge",
        title: "Do you hold grudges?",
        text: "Oh, no! Mm. One. *A leaf in her hair curls up at the edge.* There was a goat. A hundred and seventy years ago. It ate my neighbour. A gentian, lovely soul, she’d been telling me a story since the spring, and she’d just got to ‘and then he turned round, and it was’, and the goat came. I’ll never know what it was, Sunlight. I’ve asked other gentians. They don’t know the story. I’ve forgiven people who picked my own sisters. But whenever I see a goat, I bend down, very politely, and I look it right in the eye. And I say, ‘It was WHAT?’",
      },
      {
        id: "yaoling_remember",
        title: "How you remember so many",
        text: "People? They go so quickly. *She says it more slowly than she says other things.* When I’d been walking about for ten years, I noticed I was starting to lose them. Faces, first. So I made a garden for it. The baker’s wife with the loud laugh is foxgloves. Old Sun who couldn’t whistle is a crooked quince. I put in one for each, and I say their names when I water. Shen Lian thinks the back terrace is only a mess. I haven’t planted yours. I started digging, one day, and I put the spade away again. You’re not to need one, Sunlight. I’ve told the soil.",
      },
      {
        id: "yaoling_skin",
        title: "What surprised you about bodies",
        night: true,
        text: "Skin! Nobody warned me, {name}. A plant’s got bark, and the weather happens outside. Then I got this, and everything came straight in. Silk. Cold water. I spent an entire afternoon with a peach. *She’s tracing the line of your forearm, slowly.* I thought I knew all of it. I’d had eighty years. And then you put your mouth just here, on the inside of my elbow, and I forgot my own name, and next door’s wisteria came out in the snow. An elbow! *Her eyes come up to yours, not at all innocent.* I’ve been wondering, ever since, what else I’ve been leaving out in the weather.",
      },
    ],
    hers: [
      {
        id: "yaoling_h_plant",
        line: "I won! So: if you’d sprouted instead of being born, Sunlight, what would you have been? Think properly. I’ve been guessing since the day we met, and I’ve a leaf riding on it with Shen Lian.",
        replies: [
          { say: "A thistle, probably", back: "Ha! That’s what SHE said! I said an old pine. The sort that leans, and everyone thinks it’s frowning. And if you go round to the other side, there are forty birds living in it. ...I’ll give her the leaf.", later: "I went and found a pine like you, Sunlight. On the east ridge. I counted. Forty-one birds. I’ve told Shen Lian I want my leaf back." },
          { say: "Something near your cliff", back: "*A small white flower opens just above her ear, all by itself.* Within reach? Root reach? We’d have been two hundred years saying good morning. You can’t just say things like that to someone with leaves, Sunlight." },
        ],
      },
      {
        id: "yaoling_h_oldroots",
        line: "My question’s a small one. When you sit under really old trees, Sunlight, do they go quiet for you? They do it for me, a bit. They did it for you last week. All of them. Like people standing up.",
        replies: [
          { say: "Perhaps they were listening", back: "Mm-hm. *She doesn’t laugh. There are three hundred quiet years in how she looks at you.* I won’t ask. You don’t pull on a root to see how it’s doing. I just thought I’d say I’d noticed.", later: "I sat with the old cedar, Sunlight. I said, ‘I know him too.’ It dropped a cone in my lap. I think that means we’re friends." },
          { say: "I may have stood on something", back: "Oh, it might’ve been that! They do hate that. There was a philosopher who stood on a beech root for thirty years, and it only wanted to say ‘excuse me’. ...It wasn’t that, though, was it? Never mind. Drink your rain." },
        ],
      },
    ],
    peek: {
      offer: [
        "You’ve earned something that only opens for one person. *She lifts her hair off her neck with both hands, thinking.* I’ll put something on for you, {name}. Something that the garden hasn’t seen. Say which. I want to watch you choose.",
        "In three hundred years I’ve been picked at, pressed and sketched for herbals. *Her smile is slow, and entirely grown.* I have a few things that nobody will find in a herbal. What would you like to see me in, {name}?",
      ],
      after: [
        "There. *She watches the colour climb your neck with great botanical interest.* You’ve gone the exact red of a late camellia, {name}. I did that. I’m going to do it again.",
        "I was told once that I ought to look demure. I don’t know that plant. *She takes your hand, and keeps it.* Did you find where the vine goes? You did. I saw you follow it.",
      ],
      hints: ["What opens after dark", "Something with very shallow roots", "The one for the hothouse", "What I wear when it rains", "Something that wants a little warmth", "A late bloomer. Wait and see"],
    },
  },
];
