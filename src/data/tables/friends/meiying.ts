import type { FriendWords } from "./types";

/** Mei Ying: purrs, lies beautifully, and then says one plain thing and looks cross about it. This season she's hunting her mother's scent, a night flower at a time. */
export const FRIEND_MEIYING: FriendWords = {
  id: "meiying",
  game: "tiles",
  pick: `Tiles, darling. A heap of pretty faces, and I’m to find two that match. It’s my youth on a table.`,
  plays: {
    pitch: {
      in: [`In! And with such an innocent expression. Teach me that one.`, `Two, little villain. I shall have to start distracting you properly.`, `Oh, nicely slipped in. Like a hand in a pocket.`],
      inHers: [`Two for the fox. I’d swear I didn’t use a glamour, but then I would, wouldn’t I?`, `In. Did you watch the arrow, or the wrist? You watched the wrist.`, `Plop. There goes another rich man’s jade button.`],
      ear: [`Three! Through that wicked little gap! I’ve robbed treasuries with bigger doors.`, `Darling. The ear. I felt that in MY ears.`, `Now that’s burglary. I’m touched. I’m really very touched.`],
      earHers: [`Three, and my tail didn’t even twitch. It did. Hush.`, `Through the little window and away over the roofs. Nobody saw a thing.`, `The ear, sweet one. I never could resist one of those.`],
      miss: [`Oh, dear. You’ve wounded a cushion. It had such good years ahead of it.`, `Missed. Pout like that again and I’ll give you the point.`, `The floor, darling liar. You can’t charm a floor. I’ve tried.`],
      missHers: [`I meant that. It’s a feint. You’ll see. Eventually.`, `Missed! And I dressed for this!`, `Bother. Nobody look. I’ll be somebody else in a moment.`],
      plan: [`It’s crept round again, the minx. Look for its feet, darling. A vase can’t hide its feet.`, `If I’m ahead, steal three through the ear. If you’re ahead, be dull and rich.`, `Throw while I’m talking. I’m at my least dangerous when I’m talking. That’s a lie, but throw.`],
    },
    tiles: {
      rare: [`You’ve found us! Your face and mine, side by side, and yours looks so pleased with itself.`, `Oh, you took the two of us out together. I’d have waited all night under there for you.`, `Us! Three points, and you didn’t say it with flowers. Well. You didn’t need to.`],
      rareHers: [`Mine. You AND me. I could smell us under that peony.`, `There we are, darling. I’ve been sitting on that pair for ages, feeling warm.`, `Found us! I shan’t give them back. Search me, if you like.`],
      stir: [`Not a pair left? Give it here. I love a good muddle. I’ve hidden in worse.`, `Stir, stir. New faces for everyone. It never did me any harm.`],
      plan: [`Before you lift one, sweet, think who’s been lying underneath it. I’m next, and I’ll have her.`, `It needs one long side open, or it won’t come. No use tugging, darling. Take away its neighbour.`, `Dig where the pile’s tallest. The best secrets are always under three other people.`],
    },
  },
  claims: {
    day: [
      { line: `I win, so I’ll have a secret. A small one. Nothing with armies in it. What did you do the last time you were quite sure that nobody was looking?`, pay: ["I practised my bow", "I ate jam off a knife"], back: `*Her ears come up through her hair. Both of them.* You didn’t. In front of the glass? Oh, I’ll never use it. I’ll only take it out on wet afternoons, and hug it.` },
      { line: `Prize! For the rest of the day you’re to call me by a new name, and I shan’t tell you what it is. You’ll have to go through them until I turn round.`, pay: ["Your Radiance?", "Thief! Come here, thief"], back: `*She’s turned round before she can stop herself.* That doesn’t count. Four hundred years of titles, and I still come to “thief”. Say it again on the stairs, where people can wonder.` },
    ],
    night: [
      { line: `My game. So I choose what you look at. *She walks a card across her knuckles and lets it fall, face up.* No glamour in that one, darling. The scar, the crooked tooth and everything. I’d a prettier one ready.`, pay: ["There isn’t a prettier one", "Come here, let me compare"], back: `*Her tail comes out from under the table and gets round your ankle by itself.* …You looked at the scar first. And then you went on looking. That’s cheating. I’d a whole speech ready, and I can’t find it anywhere.` },
      { line: `I’ve won, so here’s something wicked. *One card, turned up slowly under your nose.* Violet silk, and rather little of it. I’ll tell you where I was looking. Or you can guess, and I’ll come warmer when you’re right.`, pay: ["At the door, for me", "I’ll guess all night"], back: `Warm. Warmer. *There’s no more table between you; she’s seen to that.* Do you know, I sat for that thinking what I’d say while you stared? It was very clever. You’ve gone and stared too well. Shush now.` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "meiying_g_jam",
        about: ["shuyao"],
        when: { arc: "b_lantern_and_foxfire" },
        line: `Shu Yao can hardly taste a thing, darling. So every breakfast I tell her the jam. And I can’t lie about it! She KNOWS. I said “heavenly” once, and she only looked at me over the lamp till I admitted it was mostly pips.`,
        replies: [
          { say: "What was today’s?", back: `Plum. I said it was like being scolded by somebody who’s fond of you. *She pulls at a thread in her sleeve.* She shut her eyes. She said, “Yes, that’s plum.” I’ve never had an audience like it.`, later: `I’d a cold, darling, I couldn’t taste a thing. So Shu Yao smelled the spoon, and told ME the honey. I had to go and look out of a window.` },
          { say: "You could just say it’s nice", back: `Nice! She’s had four centuries of nothing at all, and I’m to hand her NICE? No, no. Yesterday I was a quarter of an hour on the orange peel. It was very bitter, and then it forgave you.` },
        ],
      },
      {
        id: "meiying_g_cushion",
        about: ["yemo"],
        line: `Ye Mo has started leaving her earrings OUT. On a cushion. With a little lamp. And the window open! I’ve never been so insulted. I got all the way in over the roof, there they lay, and I felt like a cat somebody’d put a saucer down for.`,
        replies: [
          { say: "Did you take them?", back: `I did not! I’ve my pride! *She turns her head, a shade too slowly, and there’s a black drop swinging.* …I took them on the way OUT. It’s quite different. She’d left a note underneath. “The clasp is stiff.”`, later: `I’ve got even with Ye Mo. I went in last night and LEFT her a pair. She’s doubled the watch on the jewel room, to keep things from getting in.` },
          { say: "I think she misses you", back: `She doesn’t miss me. She’s... *The purr goes out from under it.* There was a hot brick, on the sill. For my feet. It was snowing. Do you know, I’d decided not to mention that.` },
        ],
      },
      {
        id: "meiying_g_wrong",
        about: ["waner", "chilian"],
        line: `Wan’er took me to the opera, and we’re not allowed at the opera, so I went as Chi Lian. Very good, very loud. Then a woman three rows down turns round. Also Chi Lian! And she’s looking at me, darling, as if I were the one who’d got it wrong.`,
        replies: [
          { say: "Which was the real one?", back: `Neither of us! THAT was a tax inspector’s wife who’d copied the hair. The real one was up on the stage. She’d got bored, and gone and joined in the battle. Nobody noticed until the scenery caught.`, later: `The opera’s written to Wan’er. They want all three of us back for the spring season. We’re forbidden to sit down, but very welcome to die in act two.` },
          { say: "What did Wan’er do?", back: `She was up on her seat with a lute, wasn’t she, putting in the bits she thought were missing. Then she looked along the row and counted. I’ve never seen that girl speechless before. It lasted a whole verse.` },
        ],
      },
      {
        id: "meiying_g_marks",
        about: ["shuyao"],
        when: { flag: ["ye_xuan_released"] },
        line: `Ye Xuan’s still sending poems to my mirror, poor lamb. I don’t answer. Shu Yao does. She marks them. In red. “This one feels the second line is chiefly moon.” He got four out of ten, darling, and he’s been a different man.`,
        replies: [
          { say: "Is he getting any better?", back: `Six and a half! *She blows on her nails, and spoils it by smiling.* The new one isn’t about me at all. It’s about a girl who sells lamp oil and laughs like a duck. I framed it.`, later: `He’s asked the girl with the lamp oil to walk out with him! In PROSE! Shu Yao says that’s how you know he means it. We’ve sent a collar.` },
          { say: "Don’t you mind?", back: `I put him under a spell once, and he took it for the love of his life. *There’s no purr in it at all.* I minded that. So let the old lamp teach him to look at what’s there.` },
        ],
      },
      {
        id: "meiying_g_customer",
        about: ["sutang"],
        line: `Your Su Tang caught me, darling! I went to her stall as an old silk merchant. Beard, cough, bunions, everything. I had the soup, I put my coins down, and she never even looked up. “Good evening, Lady Mei Ying,” she says. “You paid.”`,
        replies: [
          { say: "Merchants don’t pay?", back: `They HAGGLE! I’d done the bunions, and I forgot to be mean! She’s going to teach me, after closing. *Her tail’s sweeping crumbs off the bench.* I’m nine hundred years old. She rapped my knuckles with a ladle.`, later: `I went back as a grandmother, and I haggled like a fiend. Su Tang gave me an extra egg. “For your tail, granny.” It was in the SOUP, darling.` },
          { say: "You’re losing your touch", back: `I am NOT. I was tired, it was raining, and she’d put out a stool with a cushion on it. It’s very hard to be somebody else on a cushion. You try it.` },
        ],
      },
      {
        id: "meiying_g_n_bounty",
        night: true,
        about: ["qingcheng"],
        line: `Qing Cheng’s offered me three hundred stones to tell her what you say in your sleep. Three hundred! I said I’d have to hear a good deal more of it before I could name a price. *She’s got your sleeve, and she’s reeling it in.* So I’m working, darling.`,
        replies: [
          { say: "What have I said so far?", back: `*Her mouth’s against your ear, and it’s barely sound.* “Not the blue ones.” That’s all. I’ve been awake ever since. What blue ones? No, don’t tell me. I’ll have it out of you around dawn, when you’re soft.`, later: `I sold it to her! I said you murmur, “Qing Cheng, how wise your tariffs are.” She went pink, and then she asked for it in writing. I’ve bought you a hat.` },
          { say: "I’ll offer four hundred", back: `To keep quiet, or to keep listening? *Off goes the lamp, though neither of you has touched it.* Oh, keep your stones, little villain. I’ll do the listening from in here. Budge up.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `{realm}! Oh, you greedy, gorgeous thing. I walked through it an hour behind you, as a laundress. Nobody lies to a laundress. They’re frightened, and they’re hopeful, and somebody’s stolen their goose.`, replies: [{ say: "Find out who has the goose", back: `One of ours, naturally. I had a word with him in his mother’s voice. He carried it home, and he’s mending their fence. You’ll like that fence, darling. It’s the start of the whole thing.` }, { say: "Only hopeful?", back: `Give it a week. Hope’s shy. *She’s oddly gentle about it.* I’ve been on the other end of an army, once. Yours wiped its feet. I noticed. I noticed a great deal.` }] }],
      arrival: [{ line: `I’ve had a sniff at {who}. As a maid, as a doorpost, and as a rather good potted fern. Not one single dark secret! It’s very suspicious. I did find a drawer full of string.`, replies: [{ say: "Say hello as yourself", back: `As... darling. That’s how you frighten people. One wants to work UP to that. *She inspects a claw.* I left a pear outside the door. No note. I suppose a fern can’t have done it.` }, { say: "Be kind, fox", back: `I’m the soul of kindness. I watered the real ferns while I was up there. And I tied up a shoelace that somebody was about to come to grief on. From underneath. It took hours.` }] }],
      wedding: [{ line: `So you’ve married {who}. I went as myself. Nobody recognised me! I stood there with my own nose on, holding a glass, and an uncle asked me to top up his wine.`, replies: [{ say: "I knew you at once", back: `I know you did. You were halfway through a vow, you villain, and you looked straight over and scratched your jaw. Just where mine is. *She’s covered it with her hand.* I had to go and carry some trays.` }, { say: "Did you behave?", back: `Like a saint. I only stole a ribbon. I gave it back to {who} in the morning, and she tied it on my tail and said, “There, that’s yours.” What’s one to DO with a woman like that?` }] }],
      office: [{ line: `An office for {who}! I tried on the hat of it, darling, only for a minute. I gave two pardons and an opinion. I don’t think I hurt anything. You might want to look into a man called Pu.`, replies: [{ say: "What did you pardon him for?", back: `He was so SORRY. It might have been the hat. People come in to you with their faces all undone. I couldn’t do it for a whole day. I’d let everybody off and then steal their hankies.` }, { say: "Leave the hats alone", back: `I’ve left them alone. I’ve left them in a different order. *She melts, all at once.* You chose somebody who’ll listen. I checked. I went in as a nuisance, twice, and I was given a chair.` }] }],
      realm: [{ line: `{realm}. I was up on the tiles when it happened, and every hair on my tail stood on end. I looked like a chimney brush. There were two cats up there with me, darling, and they LAUGHED.`, replies: [{ say: "I’d have paid to see it", back: `You’ll have to earn it. *She brings the tail round and smooths it, and it crackles; blue sparks go up her arm.* Oh, there’s still some left in it. Give me your hand. Quick. There. Now you’re ridiculous too.` }, { say: "Does it frighten you?", back: `A little. I’ve known a few people who got that high up. They stopped looking down. *She tips your chin with one knuckle and looks for rather a while.* No. There you are. Still in there, worrying about dinner.` }] }],
      shadow: [{ line: `There was something nasty hanging about one of our villages, and you went in person! With your own face on! Darling, I’d have gone in as his aunt. He’d have handed over the knives and washed his neck.`, replies: [{ say: "Next time, send the aunt", back: `I’ll get her out of the wardrobe. She’s got a stick. She calls everybody “boy”. I warn you, she’s never liked you. She thinks you’re too thin, and up to something.` }, { say: "I wanted them to see me", back: `And they did. The whole street’s at it. How tall you were! It’s gone up a hand since yesterday. I may have been round there as a pedlar, helping it along.` }] }],
      ruling: [{ line: `I sat in on your audience. I was the third old man from the left. I had a feather ready, for when it got dull. I never used it. I forgot I was in a beard. I just listened.`, replies: [{ say: "What held you?", back: `One of them was lying, and you knew, and you didn’t pounce. You left him a little door to come back in by. I’ve been a liar all my life, sweet one. Nobody ever holds that door.` }, { say: "Where’s the feather now?", back: `*She pats her hair, then her sleeves, then yours, with some thoroughness.* It’s a mystery. Don’t sit down too quickly.` }] }],
    },
    tables: {
      lost: [
        { line: `{who} beat you at {game}, I hear. Poor sweet. I could go round there as you and lose again, so you’d have somebody to be annoyed with.`, replies: [{ say: "Go as me and win", back: `Then I’d have to be you AND be good at {game}. I’m an illusionist, darling. I’m not a miracle.` }, { say: "Just sit with me instead", back: `…Oh. *She sits. It’s closer than sitting usually is.* That’s a much harder trick. Give me a minute. I don’t know where to put my hands when they’re not up to anything.` }] },
        { line: `So you lost to {who}. At {game}! The kitchen cat told me. Well, I was the kitchen cat. You sighed on the back stairs, darling. It was a lovely sigh.`, replies: [{ say: "That was YOU?", back: `You gave me the skin off your milk! And you told me your side of it! I’ve never been so honoured. You were quite wrong about the ending, by the way.` }, { say: "I wondered at the purring", back: `I was being consoling. It’s all in the ribs. *She does it, briefly, and it can be felt in the bench.* There. That’s the full service. I don’t do that for merchants.` }] },
      ],
      won: [
        { line: `You won at {game}, and against {who}! I had money on it. Not on you, darling. I bet on you smirking. I’ve made eleven stones and a comb.`, replies: [{ say: "I never smirk", back: `Pay up, somebody! *She has a very small mirror out, and it’s already pointed at you.* Look at that. That’s a twelfth stone.` }, { say: "Then I want half", back: `Half a comb? *She considers you with new respect.* You’d fit in so well at the sort of inn I used to be thrown out of. Take the teeth. I’ll keep the back.` }] },
        { line: `I do like you when you’ve beaten somebody. You walk like a tom with a fish. {who} came to me for tips on {game}, you know. I gave very bad ones.`, replies: [{ say: "That’s foul play, fox", back: `Yes! *She fairly glows.* You say it so nicely. I’ve been called foul by emperors, and there wasn’t a bit of warmth in it.` }, { say: "I’d have won regardless", back: `You would. I watched. *The teasing slips, and she lets it lie where it fell.* You went easy at the end, when it had started to hurt. I saw that too, and I haven’t told a soul.` }] },
      ],
    },
    views: {
      shuyao: `For four hundred years I thought she was a lamp with opinions. Then I’d a bad winter, and there was a light at the end of my corridor every single night, and I never asked. She’d worked out which nights, darling. She’d been keeping COUNT. I can fool anyone alive. That’s where she’s got me.`,
      yemo: `My Empress. She has a voice like a door closing in a palace. She threw me out six times in one century, and always in good weather, I noticed, and with my coat. She’s never once called me clever to my face. She tells other people. I sit in the curtains and collect them.`,
      waner: `She writes songs about me, and she gets it all wrong. I’m taller, I’m crueller, and I’ve a tragic past in a minor key. Then one night she played me one with nothing in it but somebody coming home late and trying not to wake the house. I said, who’s that? She went on playing.`,
      qingcheng: `Oh, she’s expensive. She has a purr too, only hers has got clauses in it. I tried to pick her pocket, and there was a card in there that said “Good evening, Mei Ying.” I’ve never been so happy. We’ve been writing to each other in that pocket ever since.`,
      liuqing: `We’ve worked the same rooms, darling, years apart. She taught her face to give nothing away, and I taught mine to give away the wrong thing. We tried being honest with one another for an evening. We lasted till the second cup. Then we both got the giggles.`,
      xiewuyou: `He tells you he’s a scoundrel, so that you’ll look at his hands. And if you do, you’ll see him slipping the change back into the old flower-seller’s basket. I know that trick. It’s MY trick. We nod when we pass. It’s a professional matter.`,
      huaqian: `I can’t hide from her. I’ve been a screen, a statue and a very convincing bucket, and she walks past, stops, and says, “Your ears.” That’s all. She’ll say it to a bucket! She stood guard over me once, when I’d a fever. I only heard someone, all night, not making a sound.`,
      sutang: `She gave me a bowl of soup and a list. Things to stop stealing, because the kitchen had to answer for them. Nobody’s ever thought to simply tell me, darling. I’d have stopped years ago! I’ve kept to it, too, apart from the sugar tongs. She counts them at me.`,
    },
  },
  pastime: {
    kind: "forage",
    title: "Flowers by Fox-Fire",
    place: "The moon garden, past midnight",
    start: [
      `Hush, darling. They only open when they think they’re alone. I’ll turn my fire down. You watch for the shimmer, and pick there.`,
      `Three beds, and one shy little thing in each. She’ll flicker, and go back to being a weed. I know the feeling.`,
      `Give me your hand. It isn’t romantic, there’s a ditch. *She doesn’t let go on the far side of it.* Now. Eyes open.`,
    ],
    mid: [
      `There! Did you see? No, don’t point, she’ll sulk.`,
      `That’s a dandelion, sweet. A very ambitious one.`,
      `Softly. Pretend you’re stealing from someone you like.`,
      `I saw it too. I’m not telling. I’m being fair. It’s awful.`,
      `A bit more fox-fire? I’ll do blue. You look well in blue.`,
    ],
    splendid: [
      `All three, and you never bruised a petal! *All her false tails have come out, and she hasn’t noticed.* I’m so proud I could bite you, darling.`,
      `Look, still open. They don’t know they’ve been picked. *She breathes them in, and her voice comes out small.* That’s one my mother used to wear.`,
      `You saw every flicker. I’ve walked grown men past those beds, and they told me it was moonlight. Come here. There’s pollen on your nose, and I’m not sharing it.`,
    ],
    fair: [
      `Two beauties, and a bit of parsley. We’ll put the parsley in the middle, darling, and say it’s the fashion.`,
      `Not a bad night’s thieving. The one you missed is laughing at us. I can hear her. We’ll be back, madam.`,
      `That’ll scent a pillow. Not a palace, but who wants to sleep in a palace? They’re all draughts and cousins.`,
    ],
    poor: [
      `Darling. That’s grass. *She turns the bunch round, in search of its best side.* It’s lovely grass. I’ll have it by my bed, and tell everyone who picked it.`,
      `They’ve all shut. It was me, I was giggling. *She holds out her basket, and there’s a burr in it.* I hate burrs. Let’s go in and be warm.`,
    ],
    talks: [
      {
        id: "meiying_p_scent",
        line: `I’m making a scent, darling. My mother’s. There were four things in it. I’ve got the night lily, and the smoke, and I’ve got rain on a warm stone. The fourth one’s gone. I’ve been a hundred women, and I could smell her on none of them. I thought it might be out here.`,
        replies: [
          { say: "What did she do each evening?", back: `She’d come in late, and we’d all pile on her, and... *She stops with the flower halfway to her face.* Bread. It’s BREAD, darling. She used to steal it for us. It was never a flower at all.`, later: `I’ve finished it. Lily, smoke, wet stone, and a crust. It’s a perfectly dreadful perfume. I wore it to bed, and I slept until noon. Smell my wrist. That’s her.` },
          { say: "We’ll try every bed there is", back: `There are four hundred beds in this garden. *She counts on her fingers, and then on yours.* That’s a year of you, out here past midnight. Oh, what a pity. I do hope it’s in the last one.` },
        ],
      },
      {
        id: "meiying_p_kit",
        line: `Did I tell you Hu Lian can do a glamour now? Our girl from the warren. She did ME! She got the hair, and the walk, and the wicked eyebrow. And she’d put the scar in. I said, darling, I leave that out. And she said, “Why? It’s the best bit.”`,
        replies: [
          { say: "She’s right, you know", back: `You would say that. *She touches the place on her jaw as if it had just been given to her.* I leave it in now, on quiet days. I’m working up to a market day.`, later: `Market day, darling, scar and all! A woman selling eggs asked how I’d got it, and I TOLD her. She gave me one. What does one DO with that?` },
          { say: "How was the walk?", back: `Much too good! *She does it, along the edge of the flower bed, and looks back over her shoulder.* She’d even got that, the little glance to see if you’re following. I didn’t know I did it. You are, I see.` },
        ],
      },
      {
        id: "meiying_p_name",
        line: `The gardener wants to know what we call that white one. It isn’t in his book. I’ve been telling him something different every night. Last week it was “Widow’s Alibi”. He’s written them all down, bless him, with little drawings. I’m starting to feel bad.`,
        replies: [
          { say: "Then give him the true one", back: `I don’t know the true one. The foxes who knew it... *She sets the flower down with a good deal of care.* So it’s ours to say, isn’t it? You do it. Make it something a kit could spell.`, later: `He’s painted a sign for it, darling. “Late Home”, just as you called it. I went and stood by it. I was a shrub at the time, but I stood by it.` },
          { say: "“Widow’s Alibi” is superb", back: `It IS, isn’t it? She only opens at night, she smells divine, and in the morning nobody can prove a thing. *She tucks one behind your ear and steps back to judge it.* There. You look guilty of something delicious.` },
        ],
      },
    ],
  },
};
