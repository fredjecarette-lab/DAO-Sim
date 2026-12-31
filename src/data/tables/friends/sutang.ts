import type { FriendWords } from "./types";

// Su Tang: runs on without breathing, prices things in cups, and goes short and flat when she means it. A grown woman who runs half the
// mountain from behind a kettle. Lately: the war of the copper pot, a pair of shoes that fit, a school of ladles for new maids.
export const FRIEND_SUTANG: FriendWords = {
  id: "sutang",
  game: "tiles",
  pick: `Jade Tiles! I’ve cleared ten thousand tables, Sect Master. This one’s only got forty things on it.`,
  plays: {
    pitch: {
      in: [`In! And you didn’t even look smug. I’ll have to add that when I tell it.`, `Two points, and the cook owes me a bun. I bet on you. Don’t get used to it.`, `Ooh, plop! Lovely noise. That’s going to be all over the laundry.`],
      inHers: [`In! That’s how I put sugar in cups from across the room!`, `Two to the lady with the tray arm!`, `Did you see? You were blinking. You’re always blinking when I’m brilliant.`],
      ear: [`The EAR? No. No! I’m telling everyone I saw it, and nobody’s going to believe me!`, `Three! I’ve seen men propose marriage with less nerve than that.`, `Through the handle! You’d make a wonderful thief, you know, if you weren’t so tall.`],
      earHers: [`Ear! EAR! I’d like that written on the wall, please, and somebody hold my shoes!`, `Three points, and I had a spoon in my other hand!`, `That’s for every tray anyone ever told me I’d drop!`],
      miss: [`Mind the cat! Oh, she’s fine. She’s disgusted with you, but she’s fine.`, `That was nearly in. It was nearly in that other vase, over there, that we’re not using.`, `Never happened. I sweep this floor, I decide what was on it.`],
      missHers: [`That arrow’s bent! They’re all bent! Who bought these? Me. Shh.`, `I got distracted. There’s somebody whispering in the passage, and they’re whispering it wrong.`, `Oh, drains. Drains and buckets.`],
      plan: [`It’s shuffled along again, so forget your last throw. That’s how I do rude customers. New cup, new face.`, `Two steady ones beat one that shows off. I’m not saying it to be kind. I’ve money on this.`, `If you’re three behind, go for the handle. If you’re not, for heaven’s sake don’t.`],
    },
    tiles: {
      rare: [`That’s us! You found us! And you just swept us up like a pair of spoons, you didn’t even gasp!`, `Three, for my face and your face. I look nice there. You look like you’ve heard a noise.`, `You sneak! I’d been saving that one for my last go!`],
      rareHers: [`Us! Us, us, us! Three points, and I’d have paid to pick that one up!`, `There’s your face, and here’s mine. I knew exactly where you were. I generally do.`],
      stir: [`Nothing goes with anything! It’s like the seating for the elders’ supper. Mix them up, go on.`, `All stuck. Hands out, I’ll stir. It’s what these arms are for.`],
      plan: [`Watch the ends. If there’s nothing on top and one side’s open, it’s yours. It’s only stacked plates.`, `Don’t grab the first pair you see. Look at what you’d be uncovering for me.`, `The fancy ones are worth more than the weeds. I’m not even looking at them. See me not looking?`],
    },
  },
  claims: {
    day: [
      { line: `Right, loser’s on the round! You take my tray, you do the whole east corridor, and you ask every single person if they’d like a biscuit. And you’ve got to say it in my voice.`, pay: ["Biscuit, Elder?", "I do not sound like you"], back: `*She has to hold on to the door frame.* The Third Elder said, “Yes, thank you, Tang!” To YOU! He never looked up! He’s never once looked up, Sect Master, and now I’ve got proof!` },
      { line: `I want a compliment, and it’s got to be about something I’ve done this week. Not the ribbon, not my eyes. I’ve been busy. I want to know if anybody noticed.`, pay: ["The new hooks by the door", "You fixed the night lamp"], back: `*For a breath she says nothing at all.* Nobody was meant to see that. That was just so the old ones wouldn’t trip. ...Say it again, though. Slower. And louder.` },
    ],
    night: [
      { line: `I won, so you’re the customer and I’m the house. Sit back. No, further. *She unpins one shoulder of her robe, and keeps a finger on the pin.* That’s the special. There’s only one left.`, pay: ["I’ll have the special", "What comes with it?"], back: `Me. I come with it. It’s all one dish, {name}, you can’t send half of it back. *She’s laughing, but she has put the pin down somewhere, and isn’t looking for it.*` },
      { line: `My prize is that you don’t get to say anything clever. I turn round, nice and slow, and you look, and I watch your ears. *She’s got a hand on her hip already.* They go first, your ears.`, pay: ["They do not", "Say nothing, slowly"], back: `There they go! Both of them! I could warm my hands. Don’t cover them, I won those.` },
    ],
  },
  gossip: {
    talks: [
      {
        id: "sutang_g_liar",
        about: ["linyue"],
        line: `I’ve been teaching Lin Yue to lie. Only little ones. She can’t go on telling the truth to that laundry steward. So yesterday he asked her who took the good soap, and she looked him in the eye and said, “I’m sorry, I’m about to lie.”`,
        replies: [
          { say: "How did it end?", back: `He gave her the soap! He gave her two! He said he hadn’t the heart. I’ve been working on that man with proper lies, Sect Master, good ones, and I’ve never had so much as a flannel.`, later: `Lin Yue did a whole lie! By herself! She told the cook she’d loved the turnips. Then she went and lay down. I’m so proud. I had to take her some broth.` },
          { say: "Leave her as she is.", back: `I know. I know! I’d no sooner started than I thought, what am I doing? It’s like teaching a lamp to be dark. *She rubs at a mark on the table.* I told her the lessons were full.` },
        ],
      },
      {
        id: "sutang_g_onions",
        about: ["huaqian"],
        line: `So we were short of hands on dumpling day, and I shouted up at the rafters, “If you’re only sitting there, Elder Sister, you can do the onions!” And Hua Qian came down and did the onions. Sixty. I could’ve read a letter through the slices.`,
        replies: [
          { say: "Did she cry?", back: `Not a drop! She asked what the crying was for. I said it’s just what onions do. She thought about that, and then she took them off the two girls who were sniffling and did theirs as well.`, later: `We’ve an apron on the end hook now. Black. Nobody’s said whose it is. Hua Qian puts it on, does the onions, and hangs it up again dead straight.` },
          { say: "You shouted at an assassin.", back: `Well, she was in my kitchen! *She waves it off, then drops her voice.* D’you know, she’d washed the knife before she started, and she washed it again after. I didn’t ask which wash was for what. I gave her a bun.` },
        ],
      },
      {
        id: "sutang_g_cups",
        about: ["qingcheng"],
        when: { arc: "pa_price_of_a_secret" },
        line: `I’ve done something awful. I sent Lady Gu a bill, right, my first ever, and I put the price up a bit, because she always says to. And Gu Qingcheng PAID it, Sect Master! She paid it, and she smiled! I haven’t slept!`,
        replies: [
          { say: "Then it’s a good price.", back: `It is not! It’s four cups over! I did it to see if she’d catch me, and she did, I saw her, and she just reached for her purse! What does it mean? Do I have to charge that now?`, later: `I gave the four cups back. She’s hung my bill on the wall! With a border! I’ve got to walk past it twice a day with a tray!` },
          { say: "You could apologise.", back: `To her? She’d charge me for the time. *She twists a ribbon round her thumb, and slowly begins to beam.* She paid it, though. She thought it was worth it. Me. On paper.` },
        ],
      },
      {
        id: "sutang_g_washer",
        about: ["luchen"],
        line: `Never let Lu Chen help with the washing-up. He’s broken eleven plates, and he’s apologised to all eleven. By name! He’d given them names, Sect Master, while he was drying them. I had to have a word with him about getting attached.`,
        replies: [
          { say: "Take him off plates.", back: `I’ve put him on pans. You can’t hurt a pan. He came to me this morning, white as a sheet, holding the big ladle in two bits. It’s iron! It’s older than the kitchen! How do you DO that?`, later: `Lu Chen bought me twelve new plates out of his own pocket. Eleven, and one for luck. They’re hideous. They’ve got herons on. I use them every day.` },
          { say: "What were they called?", back: `The last one was Round Tiger. He’d just finished telling Round Tiger what a good plate it had been, and it went. I nearly cried myself, and I’d had it down as chipped.` },
        ],
      },
      {
        id: "sutang_g_hatsong",
        about: ["mingyue"],
        line: `I was singing at the sink, one of Ming Yue’s, the ever-so-sad one, “my heart is a drowned lantern”. Only I’ve always thought it was “my hat’s in the brown cabbage”. For a year! At the top of my voice! And I turned round, and there she was.`,
        replies: [
          { say: "Was she offended?", back: `She slid down the wall! I thought she’d been taken ill. She got hold of my apron and said, “Again. What does the hat do next?” I didn’t know there was a next. I had to make up a whole hat.`, later: `That hat’s got nine verses now. Ming Yue sang it to the scullery, and the old porter laughed till he was sick. She was thrilled. She says nobody’s ever been sick before.` },
          { say: "Yours is better.", back: `It is, though! Who’s ever seen a lantern drown? But everyone’s lost a hat. *She props her elbows among the cups.* I think that’s why folk like the sad ones. You can put whatever you’ve lost in the gap.` },
        ],
      },
      {
        id: "sutang_g_petals",
        about: ["chilian"],
        when: { beat: "ch3_b5" },
        line: `Remember the peach-blossom one, who came to rescue Chi Lian and stood there with his mouth open? Do you know who swept up after? Four baskets of petals! I sold them. Sachets. “From the very sleeve.” I made more off that boy’s fall than he ever made standing up.`,
        replies: [
          { say: "Who bought them?", back: `Chi Lian did! All of them! I thought she’d gone soft. She’s put them in the bath for her horses, or her donkey, or something, she says it’s never smelled so conceited. I’ve got to stop underpricing.`, later: `Chi Lian’s sent for more of those peach petals. I told her there’s only the one boy, and we’ve used him. She said to try shaking him.` },
          { say: "You kept one, surely.", back: `I kept the broom! Nobody ever puts that in the song, Sect Master. There’s a great big scene with a sword, and at the edge of it there’s a maid, wondering how you get petals off a wet floor.` },
        ],
      },
    ],
    news: {
      conquest: [{ line: `We’ve got {realm}! Do you know what that means? Do you? It means their maids can write to our maids! I’ve had nineteen letters already, and Sect Master, what those curtains have seen!`, replies: [{ say: "Tell me one thing.", back: `The old steward there had two sets of keys and only ever admitted to one. The scullery’s known for years. They’d a song about it. It’s now a much shorter song, because I’ve told them to change the locks.` }, { say: "What do they need?", back: `Wool socks and an afternoon off. I asked. Nobody’d ever asked them, so it took them three pages to say so politely. I’ve ordered the socks on your account. You were very generous. You didn’t know.` }] }],
      arrival: [{ line: `{who}’s moved in! I did the room myself. I put the wobbly table in on purpose, because then they’ve got to come and ask somebody for a bit of wood, and that’s a conversation. Works every time.`, replies: [{ say: "Did it work?", back: `{who} mended it. Without a word to anyone! I’ve had to go in and loosen the shelf.` }, { say: "You’re a menace.", back: `I’m a welcome! There’s a difference. A menace doesn’t leave you a hot brick for your feet. I was new somewhere once, Sect Master, and nobody loosened anything for me.` }] }],
      wedding: [{ line: `The wedding! {who} looked like a painting, and you looked like you’d been hit with one. I carried the cups and didn’t spill any, and I cried in the pickle store for as long as it takes to fetch pickles.`, replies: [{ say: "Good crying, or bad?", back: `Both! Is that allowed? I was that happy, and then I thought, oh, and then I was happy again. And {who} came to find me. In the whole dress! In among the pickles! We had one each.` }, { say: "You should have sat down.", back: `I did, at the end. {who} shoved up and patted the bench. *She fusses with her sleeve.* I’ve done forty weddings, and that was the first one where I found out what the food’s like.` }] }],
      office: [{ line: `{who}’s got a seal! An actual seal, off you, with a ribbon on! I’ve already had to move the good inkpot, because people who’ve just got a seal stamp everything. Somebody’s stamped the cat.`, replies: [{ say: "Which paw?", back: `The bottom! She’s officially approved! She’s been walking about with her tail up ever since. I can’t get her off the good chair.` }, { say: "Will {who} manage?", back: `Course. I put a cup of something hot on that desk at the ninth bell and it came back empty with “thank you” on a bit of paper. It’s the ones who send it back cold that you’ve got to watch.` }] }],
      realm: [{ line: `{realm}! I know, because every egg in the pantry went off at once. Not bad, I mean. Hatched! We hadn’t got a hen! I’ve nine chicks in the bread oven, Sect Master, and it’s your doing!`, replies: [{ say: "Is the oven lit?", back: `What d’you take me for? They’re in there because it’s cosy! The baker’s working on the floor. He’s named three of them. I’m not telling you after who.` }, { say: "Name one after me.", back: `I have! He’s the quiet one who stands at the back and then suddenly he’s got everyone’s dinner. *She pats your arm, terribly pleased.* You did it, though. Did it hurt? Eat something.` }] }],
      shadow: [{ line: `So you went off to sort out that nasty business in the dark, all by yourself, with no supper. I know you’d no supper. I’d got it here on the stove. I turned it down twice and called you names.`, replies: [{ say: "Which names?", back: `“Lump.” “Great lump.” Then it got late, and I called you just the one, the real one, quietly, at the pot. Then you walked in, so I went back to lump.` }, { say: "Is there any left?", back: `*She already has the bowl in front of you.* It’s gone a bit thick. So have you, if you think I’m sitting up like that again without being told where you’re off to. Eat.` }] }],
      ruling: [{ line: `You know what they do after one of your rulings? They come out all stiff and dignified, get as far as my counter, and their legs go. I’ve sold more ginger tea this week than all winter.`, replies: [{ say: "Was I too harsh?", back: `Not from what I heard, and I heard it from both sides with their mouths full. One said you’d listened. He kept on saying it. “He just sat there and listened.” Like you’d pulled a fish out of his ear.` }, { say: "You charge them?", back: `Only the ones who won! The other lot get it free, with a biscuit. Between you and me, that’s justice as well. You do your half in there and I do mine out here.` }] }],
    },
    tables: {
      lost: [
        { line: `You lost to {who}! At {game}! I’d had four versions by noon, and in one of them you turned the table over. I’ve kept that one.`, replies: [{ say: "I was very calm.", back: `That’s what the truth said! Nobody’s going to pay for that. I’ll put you down as “icy”. It’s nearly the same, and it sells.` }, { say: "Who told?", back: `Who didn’t? The window cleaner did the voices.` }] },
        { line: `I heard about you and {who} and the {game}. I’ve saved you the crispy rice, and you needn’t talk about it. I just need to know how much by.`, replies: [{ say: "By quite a lot.", back: `Ooh. Then you’re having the honey as well. Sit. That’s a two-spoon losing, that is.` }, { say: "Hardly anything.", back: `Mm-hm. You’re doing the voice. It’s all right, I’ll tell people “hardly anything”. I’ll even keep a straight face.` }] },
      ],
      won: [
        { line: `{who} says you had help! At {game}! I said, “Help? Him? He can’t find his own spoons!” So I’d defended you and insulted you in one go.`, replies: [{ say: "I can find my spoons.", back: `They’re in the drawer under the drawer you look in. They have been for a year. I put a label on it.` }, { say: "I won it honestly.", back: `I know! That’s what’s so annoying. There’s nothing in honest. I’ve had to say you hummed.` }] },
        { line: `I made a bit on you beating {who}. Enough for a bun. *She gives you the larger half.* {game}, wasn’t it? Tell me about the last go.`, replies: [{ say: "It was close.", back: `Close is lovely. Close is worth twice as much. Go on, and do {who}’s face for me, right at the end.` }, { say: "You bet on me?", back: `I always bet on you. I just moan about it, so the odds stay good.` }] },
      ],
    },
    views: {
      linyue: `The first time I ever saw her she’d walked into a tea bush, and she was saying sorry to the bush. I thought, right, somebody’s got to look after that. And it’s been years and years now, and do you know what I worked out? It was never me doing the looking after. I only did the talking.`,
      qingcheng: `She’s got a chair for people she’s frightening, and it’s a bit too low. I noticed on my first day. Second week, she gave me the other chair. She never said anything, she just had it there. I’d go into a burning house for that woman, and she’d tell me I’d gone in by the wrong door.`,
      hanfeng: `He holds his plate out with both hands. Great big man like that, and he’ll say “If there’s any going,” like he’s at somebody’s back step. I’ve fed him every day for ever and he still says it. So I pile it up, and tell him it’d only go to the pig. We haven’t got a pig.`,
      luchen: `You can hear him being quiet. It’s the loudest thing on the mountain. He tried to sneak in and leave me flowers for my birthday, and he knocked over the bucket, the mop and a novice. And then he hid! Behind the MOP! I said, “Thank you, mop.” He thinks he got away with it.`,
      huaqian: `People go stiff when she’s about. I just think of her as a cat. She doesn’t want a fuss, she’ll come in if you leave the window, and if she sits near you, you don’t say anything. She sat near me all through the big thunderstorm. I don’t like thunder. I’d never told her that.`,
      xiewuyou: `Lovely manners, clean cuffs, and he’d sell his own shadow if it wasn’t useful. But he leaves the cup where I can reach it. Turned round, with the handle to me. You’d be amazed how few do that. I’ve got him down as “Bitter, Improves”. I wouldn’t let him near the sugar.`,
      qingxue: `She sent her soup back once because there was too much of it! Too much! So now I bring it in a small bowl, and I come by with another small bowl, and then another. She’s never caught on. She told me she admires how little she’s come to need. She’d had about a bucket.`,
      waner: `She sees through me and I see through her, so we’ve got nothing to do but enjoy ourselves. She once followed me about for a whole day to see how I do it. By supper she’d carried two trays and peeled a turnip. I don’t think she noticed. I certainly didn’t bring it up.`,
    },
  },
  pastime: {
    kind: "cook",
    title: "Supper for the Staff",
    place: "The gate kitchen, after service",
    start: [
      `This is the good bit. Everyone’s been fed but us lot. I’ll call it out, you put it in, and mind your sleeves!`,
      `There’s forty people cooked and carried all day who haven’t had a bite. Sleeves up. It goes in when I say, not when you feel like it.`,
      `Yes, I know I once burned a pot of rice in here. Everyone knows. The koi know. Get over here and hand me things.`,
    ],
    mid: [
      `Not yet, not yet... now! In!`,
      `Next one, quick, before it catches!`,
      `What came after the ginger? You were watching. Tell me you were watching.`,
      `Smell that? That’s the fire telling on us.`,
      `Elbows in. This kitchen’s built for people who say “behind you”.`,
    ],
    splendid: [
      `Listen to that. *From the long table next door there is no talking at all, only spoons.* That’s the best noise there is, and you made it. Everything in its turn!`,
      `The gate boy licked the ladle! He asked who’d made it, and I said “a new lad”. He says you should be kept on. Three coppers a week and your dinner!`,
      `Every single thing in when I called it! D’you know how long it takes me to train someone to do that? And they don’t usually look at me the whole time.`,
    ],
    fair: [
      `It’s nice! It’s a bit surprised at itself, but it’s nice. You put the greens in when I said “greens”, and also, I think, when I said “careful”.`,
      `They’re eating it, and somebody’s gone back for more. All right, it was the dog. But he had a choice.`,
      `Good solid supper. One thing went in early, and it’s sulking at the bottom. I’ll give that end to the porter. He’ll love it.`,
    ],
    poor: [
      `Right. So that’s glue. *She turns the spoon over, and the supper stays on it.* Nobody panic, I’ve got eggs. You crack, I’ll fry. We’ll never speak of this. I’ll speak of it tomorrow.`,
      `It’s gone in back to front! It’s all there, it’s just told you the ending first! Bread and cheese, everybody! The Sect Master’s made bread and cheese!`,
    ],
    talks: [
      {
        id: "sutang_p_pot",
        line: `See that gap on the wall? That’s where the big copper pot goes. The east kitchen “borrowed” it for the harvest feast. Harvest! It’s been months. I went over there and asked, ever so nice, and the east cook looked at me and said, “What pot?”`,
        replies: [
          { say: "Just steal it back.", back: `I did! I got it all the way home! But I’d left the lid behind, so now I’ve a pot that boils over. They’ve sent me a note. “We have the lid. Come alone. Bring dumplings.”`, later: `The lid’s home! I took them the dumplings, and we all got talking, and I stayed till midnight. Turns out they’ve a lovely oven. I might’ve accidentally borrowed a tray.` },
          { say: "I’ll buy you another.", back: `Don’t you DARE. That’s got the dent in it from the night the roof came in, and we cooked straight through. You can’t buy a dent. *She pats the empty hook.* Anyway, I’d have nothing to be cross about till spring.` },
          { say: "Shall I issue a ruling?", back: `From the actual throne? “Bring forth the lid”? *She has to put the dishcloth over her face.* Oh, I’d pay to see it. But then they’d have to be sorry. Now they’re just winning, and it does them good.` },
        ],
      },
      {
        id: "sutang_p_shoes",
        line: `I’ve bought shoes. Look. I’d saved up. Everything I ever had on my feet belonged to somebody else first, so I’ve always walked a bit like the cook, or like the last girl. These are just my size. I don’t know how I walk, Sect Master.`,
        replies: [
          { say: "Go to the door and back.", back: `*She does, very stiffly, holding out her skirt. Coming back, she forgets about it, and swings.* Oh. It’s sort of bossy, isn’t it? There’s a bit of a stamp. That’s ME! I’ve been in there with a stamp the entire time!`, later: `The laundry can tell it’s me coming now! They hide the biscuits! I’ve been silent for years, I could get right up behind anyone. It’s ruined my business. I love them.` },
          { say: "They suit you.", back: `They pinch like anything. I’m not taking them off. *She tilts one foot under the lamp.* The cobbler asked what name, and I got to say the whole thing, both halves. He chalked it on the sole.` },
        ],
      },
      {
        id: "sutang_p_girls",
        line: `There’s three new maids started, straight up off the farms, and they jump whenever a door goes. So I’ve been doing an hour with them after lamps. How to carry four bowls. How to say “I’ll just fetch someone”. Which floorboards tell on you. I’m calling it the School of Ladles.`,
        replies: [
          { say: "What’s the first lesson?", back: `“You’re allowed to sit down.” It took an hour. Not one of them would do it. So I sat on the floor, and then they’d got to, because you can’t stand over your teacher. We had the leftover plums.`, later: `One of my new ones answered back today! To an ELDER! She said, “I’ll just fetch someone,” and she fetched me! I gave him such a look. She’s got the good apron.` },
          { say: "They’re lucky in you.", back: `They’re not lucky, they’re paid. That’s lesson two. *She scrubs the same bit of table twice.* Granny Wu did it for me with a spoon and no wages. I thought somebody ought to do it with wages.` },
        ],
      },
    ],
  },
};
