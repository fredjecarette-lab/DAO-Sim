import type { FriendWords } from "./types";

// Liu Qing in full: languid, warm, answering one question with another. She has lanterns in every port, a rival over the barber,
// a swimming lesson at dawn that nobody may mention, and an old singer on her terrace who will not sing.
export const FRIEND_LIUQING: FriendWords = {
  id: "liuqing",
  game: "tiles",
  pick: `Little painted faces, all in a heap, each one hiding another. It’s just like an opening night, patron. Shall we?`,
  plays: {
    pitch: {
      in: [`In, and he hardly moved his shoulders. Shall we say I noticed the shoulders?`, `Two. You do that so quietly, patron. It’s most unsettling to be near.`, `Straight down the throat. I’ve known surgeons less accurate.`],
      inHers: [`Mm. In. I only meant to show you the sleeve.`, `Two for me. The trick is to look as if you’d dropped it.`, `There. My old teacher charged extra for that one.`],
      ear: [`The little ear! You’ve been keeping that from me. What else have you been keeping?`, `Three. Turn round, patron. I want to see if you’re blushing.`, `Oh, that was naughty. That was very nearly a proposal.`],
      earHers: [`Three. I whispered to it first. Ears are all alike.`, `The ear. Were you watching the arrow? Everyone watches the arrow.`, `Through the needle’s eye. I must be in a good mood. Am I?`],
      miss: [`Down it goes. Shall we say that it swooned?`, `A miss. Do it again just the same, my dear, the reach was lovely.`, `Poor thing. It only wanted to lie down.`],
      missHers: [`I missed. How refreshing. Nobody’s going to pretend I didn’t?`, `On the floor. I blame the sleeve, the lamp and the company. Chiefly the company.`, `Oh, look at that. I’m quite ordinary.`],
      plan: [`It’s strolled off again, that vase. Follow it with your feet, patron, and not with your arm.`, `The mouth’s for a woman in the lead. The ear’s for one who’s behind and doesn’t mind being looked at.`, `Breathe out, then let go. It works on arrows, and it works on dukes.`],
    },
    tiles: {
      rare: [`That was my portrait, patron. And yours beside it. Three points, and not a blush out of you.`, `You found the two of us. Were we up to anything?`],
      rareHers: [`You and I, under everybody’s noses. Mm, three. I do like a rendezvous that pays.`, `There we are. I’d know that forehead anywhere.`],
      stir: [`Nobody here wants to dance with anybody. Change the music. Stir.`, `It’s gone flat, my dear. Turn them all about and let’s have some new faces.`],
      plan: [
        `A tile’s no use to you while something’s lying on it. Rather like a husband. Clear the top first.`,
        `Cranes and mirrors before herbs, patron. The herbs will still be sitting there at midnight, poor dears, hoping.`,
        `Before you lift that pair, ask what it’s been covering up. Then ask who moves next. I do.`,
      ],
    },
  },
  claims: {
    day: [
      {
        line: `I’ve won, so I’ll have a story. A true one, and useless. *She folds her hands over her ear for a moment, to warm it.* Nothing I could sell, patron. If I catch a fact worth more than a copper, we start again.`,
        pay: ["A goat once ate my hat", "I’m afraid of one hen"],
        back: `Which one? No, don’t say, I’d only find a buyer. *She’s laughing down into her collar.* I shall carry that about with me for days, and nobody will ever be able to get it out of me.`,
      },
      {
        line: `My forfeit’s a simple one. Walk to the door and back as if you’d nothing on your mind. I’ve watched you cross a hundred rooms, patron, and you’ve never once done it without counting them.`,
        pay: ["*Stroll.*", "It’s harder than it looks"],
        back: `Shoulders. Mm. And don’t look at the window. Better, better... and now you’re thinking about not thinking. *She pats the cushion.* Come back. We’ll practise. It took me three years.`,
      },
    ],
    night: [
      {
        line: `The winner undresses something, my dear. That’s the rule on the river. *She takes her time about it: one card, by one corner, turned over with a fingertip.* There. Did you think I meant you? I’m getting to you.`,
        pay: ["I can wait. Badly", "Take your time with me too"],
        back: `*A hum, very close, that doesn’t have a tune in it.* You looked at that as if somebody might take it away. Nobody will. It’s yours, she’s yours, and the lamp’s got an hour left.`,
      },
      {
        line: `Shall I tell you what I was thinking, when I sat for this? *She turns the card up and lays it over your heart, and keeps her palm on top.* Read it with your eyes shut, {name}. I’ll give you a hint. It was your name.`,
        pay: ["Say it as you thought it", "Let me look, then"],
        back: `*She says it. Then, against the corner of your mouth, says it again, more slowly.* I had to hold still for two hours like that. The painter complained that I kept breathing.`,
      },
    ],
  },
  gossip: {
    talks: [
      {
        id: "liuqing_g_soup",
        about: ["mingyue"],
        when: { arc: "pa_no_sour_notes" },
        line: `Do you know what it is to live with a woman who can hear you fib? Ming Yue made soup. She asked me how it was. I said ‘Delicious, my heart.’ And her pipa, on its hook, in the next room, went ‘twang’.`,
        replies: [
          { say: "What did you do?", back: `I put down the spoon and said, ‘It tastes of socks.’ And the sweetest chord you ever heard came through that wall. She had to hold on to the stove, laughing. I’ve never been so happy to be caught.`, later: `Ming Yue’s made the soup again. ‘Better than last time,’ I said. We both waited. Nothing. Not a twang. She’s had it written into a song.` },
          { say: "Hang it further away", back: `We tried the cupboard. It’s worse. Now I say that I adore her new hat, and there’s this little muffled groan from among the blankets. Shall we say the hat’s been given away?` },
        ],
      },
      {
        id: "liuqing_g_barber",
        about: ["sutang"],
        line: `Su Tang and I have divided the valley, like two generals. She has the kitchens, the porters and the wells. I’ve the bathhouse, the tailors and anyone with a mistress. That leaves the barber, patron. We’re not speaking about the barber.`,
        replies: [
          { say: "Who needs him most?", back: `Everyone tells him everything! He’s got them by the chin! She takes him ginger buns. I’ve had my fringe cut twice this month, and I haven’t got a fringe. *She lifts a hand to her brow with great dignity.* I have now.`, later: `The barber’s been playing us off, patron. He’s sold Su Tang my gossip and me hers, and he’s bought a second chair. We went round there together. We’re taking him on as a partner.` },
          { say: "Share him", back: `That’s what Su Tang said. Mornings and afternoons. I asked which she’d like, and she said that I might choose, ever so sweetly. So something happens at that barber’s in the mornings. Or in the afternoons. I haven’t slept.` },
        ],
      },
      {
        id: "liuqing_g_hairpins",
        about: ["qingcheng"],
        line: `Qingcheng and I pass notes by hairpin. Two on the left means ‘listen’, a jade one means ‘he’s lying’, and so on. This morning a new maid did my hair. She has lovely taste. I came down to breakfast and I’d declared war on a tea merchant.`,
        replies: [
          { say: "Did Qingcheng act on it?", back: `She’d bought up all his sugar before the toast was cold. *A soft, unsteady hum.* I’d to take my hair down in front of the entire hall to call it off. Three clerks walked into a pillar. She’s charged me for the sugar.`, later: `I’ve given that maid a rise, patron. Yesterday Qingcheng read my hair from across the room and went quite pink. It said, ‘You look well today.’ The girl had no idea. I’m nearly sure.` },
          { say: "You could write letters", back: `And have them read? *She takes out one pin and slides it back a finger’s breadth lower.* That one’s for you, my dear. No, I shan’t translate. Ask Qingcheng, and watch her not tell you.` },
        ],
      },
      {
        id: "liuqing_g_entrance",
        about: ["waner"],
        line: `Wan’er and I had a wager on who could come into a room better. She had the doors flung open, a drum, and I believe a dove. Everybody gasped. Then they looked round for me, patron. I’d been sitting there since the soup.`,
        replies: [
          { say: "So who won?", back: `We asked a neutral party. An old gardener, in for the lamp oil. He said that the loud lady was very fine, but the quiet one had made him check his buttons. Wan’er kissed him on the head and demanded a rematch.`, later: `The rematch. Wan’er crept in and hid behind a curtain, to be there first. I came in with the drum. And the dove, my dear, which has gone to live with her.` },
          { say: "Whose dove was it?", back: `Nobody’s sure. She’d hired it. It’s taken a liking to the chandelier, and it’s been cooing through the council’s sittings. Wan’er says that it’s the only member who listens.` },
        ],
      },
      {
        id: "liuqing_g_debt",
        about: ["zhaolinyu"],
        when: { beat: "ch4_b5" },
        line: `I’ve been turning out my old accounts. Do you remember that I sold you to Fang Yi, patron, your first night in the city? He never paid me. Eight taels. I mentioned it to Linyu, and she bought the debt from me on the spot.`,
        replies: [
          { say: "Whatever for?", back: `She’s hung it in her office. ‘One Sovereign, unpaid.’ It cheers her up on slow days. *She looks at you over her knuckles.* Eight taels! And I’d such a good eye.`, later: `Zhao Linyu’s had an offer for that old note of mine, patron. Eight hundred, from a collector. She showed him out. She didn’t even click.` },
          { say: "Do you regret selling me?", back: `Every pretty word of it, for about an hour. Then I watched him follow my excellent advice into a ditch. *She hums, and stops.* You’re the only man I ever betrayed to such advantage, my dear.` },
        ],
      },
      {
        id: "liuqing_g_blanket",
        night: true,
        about: ["mingyue"],
        when: { lovers: true },
        line: `Ming Yue steals the blankets, my dear. For eighteen years I called her my sister and lay there politely freezing. Last night I took hold of my end and I pulled. She opened one eye and said, ‘At last.’`,
        replies: [
          { say: "And then what?", back: `Then we discovered that if nobody’s pretending to be asleep, one blanket’s ample. *She draws yours up over her own shoulder, watching you do nothing about it.* You see? I’m quite shameless now. I had a good teacher, and she snores in thirds.` },
          { say: "I’ll buy you a bigger one", back: `Don’t you dare. *Her cold feet have found you beneath the table.* I was cold for a very long time, {name}, and always beautifully dressed for it. I like having to come and get warm.`, later: `It’s arrived, my dear. An enormous blanket, no card. Ming Yue’s got all of it. You’re a very sweet man, and you’ve no idea about blankets.` },
        ],
      },
    ],
    news: {
      conquest: [
        {
          line: `So {realm} has said yes to you. I had it from a ferryman, an abbot’s cook and a very indiscreet tailor. The tailor’s the one to believe: the whole garrison’s having its trousers let out. They’ve stopped expecting to be starved, patron.`,
          replies: [
            { say: "What else does the tailor say?", back: `That the ladies are ordering blue, for they’ve heard you like it. Do you like it? You’d better. There’ll be nothing else at any window until autumn.`, later: `They’ve run out of blue, my dear, in that realm of yours. I may have let it slip that you’re also fond of green. The dyers have sent me a hamper.` },
            { say: "Did you help it along?", back: `I? I lit a lantern or two. *She turns her cup by the rim.* A frightened captain asked me if you were kind to horses. I said that I’d seen you apologise to one.` },
          ],
        },
      ],
      arrival: [
        {
          line: `I’ve had my first look at {who}, from the gallery, with my fan up. Shall we say, promising? Good hands, tired eyes, and a way of standing near the wall. I know that way of standing. I sent someone over with a chair.`,
          replies: [
            { say: "What do the hands say?", back: `That they’ve carried their own luggage for years. When the porter took the bags, they didn’t know where to go. *She shows you, letting her own hang.* They’ll learn. Mine took to idleness like ducks.` },
            { say: "Go down and say hello", back: `Tomorrow. Tonight {who} will have met thirty people, and won’t have liked being looked at by one of them. I’ve sent up supper on a tray and told the corridor to be somewhere else.`, later: `{who} and I have had our hello. We talked about soap for an hour, patron, and I learned more than I’d have got in a month of listening. I’ve filed it under ‘soap’.` },
          ],
        },
      ],
      wedding: [
        {
          line: `I dressed {who}’s hair for the wedding, did you know? She’d asked me what I tell brides. I’ve no idea, I’ve only ever seen husbands. So I told her that you warm the cup before you pour for someone, and she stopped trembling.`,
          replies: [
            { say: "Thank you for that", back: `It was selfish of me. I wanted to stand in the room where a woman was happy about the evening. *She smooths something that isn’t there on her sleeve.* I’d done the hair for a good many of the other kind.` },
            { say: "Were you all right, after?", back: `I went and ate four slices of cake in the pantry, in full silk, with my shoes off. The cook and I drank to you both. Mm. I’d recommend it to anybody.`, later: `{who} brought me what was left of the cake, my dear. She says that you do warm the cup. I said, ‘I know.’ We were both rather pleased with ourselves.` },
          ],
        },
      ],
      office: [
        {
          line: `{who} has a seal of office, I’m told. Three things will happen now: flatterers, baskets of fruit, and cousins. I’ve let it be known in the right baths that the cousins ought not to trouble themselves.`,
          replies: [
            { say: "And the fruit?", back: `Let the fruit come. One can read a man wonderfully by his melons. An honest one sends what’s in season. A crook sends something from far away, and wants to be asked how he got it.` },
            { say: "How do you stop a cousin?", back: `I ask after his wife by her first name, and then after the other lady by hers. *A small, contented hum.* He generally recalls that he left something on the stove.`, later: `One cousin got through to {who} after all, patron. He was a real one. He’d brought a jar of plums from their grandmother. I’ve apologised to him, and to the plums.` },
          ],
        },
      ],
      realm: [
        {
          line: `Every lantern along my gallery leaned over last night, patron, like grass, and pointed at your rooms. Then a guest from the coast asked me what the local custom was. ‘{realm},’ I said. ‘It’s his evening for it.’`,
          replies: [
            { say: "What did the guest do?", back: `Paid his bill, tipped the boy, and asked whether you were married. For his sister. I said that there was a waiting list. He’s put her down.` },
            { say: "I hope nothing broke", back: `One vase, two hearts and a wine merchant’s nerve. *Then two fingers settle on your pulse, lightly, as a physician’s might.* It’s still going a little fast, my dear. Sit here until it’s only yours again.`, later: `I’ve left the lanterns leaning. Everyone thinks that it’s a new fashion. In the city they’re all hanging them crooked, and I’m asked for the angle.` },
          ],
        },
      ],
      shadow: [
        {
          line: `I knew about that trouble under your shadow before you’d got your boots on. I knew the inn, the price and the name. I’d written it all down beautifully. And you’d gone! What’s the use of a spy, patron, to a man who’s simply out?`,
          replies: [
            { say: "Give me the note anyway", back: `It’s a very good note. *She lays it in your palm and closes your fingers on it.* It says ‘Take a scarf’ on the back. I am extremely well informed, and always a quarter of an hour late with it.` },
            { say: "Next time I’ll ask you", back: `Will you? You’d stop at my door, with your sword on, and say, ‘Who is it, Qing, and where does he drink?’ Oh, my dear. I’d have to sit down.`, later: `I’ve been practising for the next one, patron. ‘He drinks at the Three Carp and he limps.’ All I need now is a villain with a limp.` },
          ],
        },
      ],
      ruling: [
        {
          line: `They’re all talking about your ruling, down in the baths. The women say it was just, the men say that it was clever, and the boy who does the towels says you waited till the old lady had sat down before you began. I liked the towels best.`,
          replies: [
            { say: "She’d walked a long way", back: `I know she had. From Reed Bank, in her daughter’s shoes. *She tops up your cup, only as far as you like it.* In all my years behind screens, patron, I heard a great deal of justice done. I never heard anyone fetch the chair.` },
            { say: "What does the losing side say?", back: `That he was robbed, that it was fixed, and that he’ll have the fence down by the full moon, as he was told. He grumbled it all the way through a very long soak. He’s sleeping better, his wife says.`, later: `The fence came down, my dear, and he made a bench out of it. He put it on the boundary. They both sit there and complain about you.` },
          ],
        },
      ],
    },
    tables: {
      lost: [
        {
          line: `You lost to {who}, and at {game}. Mm. I’ve had it from three people, and in every version you were smiling. Now, was that good manners, good acting, or good company?`,
          replies: [
            { say: "Good company", back: `Then you didn’t lose anything at all, did you? How annoying. I’d got my consoling face ready.` },
            { say: "Good acting", back: `Not very. The third witness said that your ears went back, like a cat’s. I’ve told her that she mustn’t tell anyone. I’ve told her what to charge.` },
          ],
        },
        {
          line: `A man came to sell me the news that {who} had beaten you. I bought it. Then I paid him to forget it. Then I bought a peach. A costly morning, and only the peach was worth it.`,
          replies: [
            { say: "It’s no secret, you know", back: `It isn’t now. You’ve just given it away for nothing. *She closes her eyes for a moment, like someone watching a purse go over a bridge.* Patron. We must talk about your margins.` },
            { say: "Was it a good peach?", back: `A perfect one. I ate it over the sink with juice to the elbow. You ought to lose more often, in peach season.` },
          ],
        },
      ],
      won: [
        {
          line: `So {who} went down to you at {game}. I had it from the way you came along the passage: heel, toe, heel, toe, and a tiny skip by the linen cupboard. You thought that there was nobody in the linen cupboard.`,
          replies: [
            { say: "Why were you in there?", back: `Pillowcases, patron. Not everything’s a plot. *She lets that lie for a breath.* I was also listening to a butler. But chiefly pillowcases.` },
            { say: "I did not skip", back: `Shall we call it a lilt? You’ve a very good lilt. Do it for me on your way out.` },
          ],
        },
        {
          line: `I poured for {who} last evening, after that match with you. One cup to forget, one cup to be fair to you, and one cup to plan. By the third, my dear, I felt quite sorry for your left flank.`,
          replies: [
            { say: "Tell me the plan", back: `Break the seal of the third cup? *Her palm goes to her heart, slightly to one side of it.* I’d never. What would it be worth to you, as a matter of interest?` },
            { say: "What was the second cup like?", back: `Generous. ‘You can’t even dislike him for it.’ I put that one aside to give you. I don’t give many. Put it somewhere safe.` },
          ],
        },
      ],
    },
    views: {
      mingyue: `I taught her where to put her fingers on the strings, and she’s been telling me the truth with them ever since. *It’s a while before she goes on.* I’d bought and sold in every coin there is, patron. Then Ming Yue looked up from a pipa at fifteen different kinds of danger and asked me if I’d eaten.`,
      sutang: `That girl can carry nine cups and a grudge up four flights, and never spill either. I tried to hire Su Tang once. She thanked me, went away, and hired my doorman. Shall we say I sat down and laughed? If I’d had one friend like her on the boat, we’d have owned the river by spring.`,
      qingcheng: `She was meant for an emperor, and I was meant for whoever had the fee. We found out one night that we’d been given the same lessons. The same eleven smiles! Gu Qingcheng did the fourth and I did the reply. It was dreadful. We’ve been thick as thieves from that hour.`,
      waner: `People take us for rivals. We’ve the same shelf of the wardrobe, after all. But Wan’er plays to the back row and I play to one chair. She wept on me after her last great triumph, a proper cry, all her paint on my shoulder. The applause had stopped too soon, she said. I still haven’t washed that gown.`,
      zhaolinyu: `Half my customers want to be told they’re charming. Linyu wants to be told she’s wrong, with figures. It’s so restful. She pays on the first, she never asks who said it, and once a month she takes me to look at boats. She thinks I like boats, patron. I can’t bear them. I wouldn’t miss it for the world.`,
      fengzhi: `A princess ought not to know how to mend her own stockings, and Feng Zhi’s darning is exquisite. I noticed it at a banquet, and looked at the ceiling. The next morning, six pairs of silk ones came for me with no name on them. She pays for silences better than anyone alive. I’d have done that one for love.`,
      lengshuang: `The Snow Queen and I have settled our differences. She thinks that flattery’s a lie, and I think rudeness is one too, only colder. So now I tell her exactly what I see. Last time I said that she looked lonely in blue. Leng Shuang dismissed the entire court and asked me what colour, then.`,
      hanfeng: `He brings his own drink to my long table, sits at the far end, and buys nothing. When a guest turns ugly, he gets up to stretch. That’s all, he stretches. I offered Han Feng a wage for it. He said that he’d only been stiff. My dear, he’s been stiff every Thursday since I opened.`,
    },
  },
  pastime: {
    kind: "music",
    title: "Two Guqins",
    place: "The Silk-Lantern Wing, lamps low",
    start: [
      `Sit beside me, patron, not across. I’ll say something with the strings, and you’ll say it back. No words. I’ve been talking since breakfast.`,
      `Shall we play? I’ve an instrument with a crack in it and an hour nobody’s paid for. The crack’s the best part. You’ll hear.`,
      `Give me your hands. Warm, good. I play for people all week long. I’d like to play with one.`,
    ],
    mid: [
      `Say that back to me, my dear. Exactly as I said it.`,
      `It’s grown a little longer. So do all the good stories.`,
      `Lightly. She’s an old string and she’s heard everything.`,
      `Don’t look at your fingers. Look at mine.`,
      `And now the last note’s yours. I shan’t help. I’ll only come and meet you there.`,
    ],
    splendid: [
      `*She keeps her hand flat on the strings until they’ve quite stopped.* I left that ending open, patron, and you walked in and put the lamp on. I’ll never be able to end it anywhere else.`,
      `Every phrase, my dear, down to the small sigh in the third. That sigh was a mistake of mine. You gave it back as if I’d meant it.`,
      `Listen. The whole gallery’s gone quiet. There are four maids and an ambassador out there holding their breath. Shall we say that we didn’t notice?`,
    ],
    fair: [
      `You wandered off in the middle, but you did it charmingly, and you came home by yourself. I’ve known virtuosi who had to be fetched.`,
      `One wrong note. I liked him. He had a bit of a swagger. We’ll ask him back another evening and find him some friends.`,
      `Pretty. Not polished. I had polish for eighteen years, patron, and one can’t get a grip on it. I’d rather have that.`,
    ],
    poor: [
      `Well, that was a cat on a dresser. *She has turned away, and her shoulders are shaking.* Oh, I’m sorry. Come here. Once more, from the cat.`,
      `Shall we say it was modern? The lark walked out along the rail to look at us, and then he walked back. He’s a hard critic. He sat through my entire youth in one week.`,
    ],
    talks: [
      {
        id: "liuqing_p_hong",
        line: `You’ve seen the old lady on my terrace? That’s Sister Hong. She had the best voice on the river, until she was thirty-two and they gave her the washing instead. I looked for her for two years. She won’t sing for me, patron. She’s re-ironed all my sleeves.`,
        replies: [
          { say: "Let her iron, then", back: `*She plucks one string so softly that it’s mostly a thought.* I used to be afraid of turning into her. Yesterday she tutted at my collar, and I thought, oh, I should be so lucky.`, later: `Sister Hong sang last night. Folding sheets. She’d forgotten we were there. Eight bars, my dear. Then she said, ‘Well? Hold your end up,’ and I held it.` },
          { say: "What would she like?", back: `I never thought to... *She stops, and laughs at herself without much sound.* All those years of guessing what people want, and I decided for her. I’ll ask. She’ll say an iron with a better handle.` },
        ],
      },
      {
        id: "liuqing_p_swim",
        line: `If I tell you something, will you keep your face still? I’m learning to swim. At dawn, in the bathhouse, before anyone’s up. I’ve a bathing dress like a tent. I got as far as letting go of the side, patron, and then I sold the attendant a secret so he’d give it back to me.`,
        replies: [
          { say: "I’ll come and hold you up", back: `In the water? With my hair like a wet cat’s? *She looks at you through her lashes, then properly.* Every man I ever met wanted to see me float. You’d better come. Bring a towel, and don’t you dare be graceful.`, later: `Four strokes, my dear! Four! I swallowed half the bath, and the attendant applauded. And that river was only waist deep by the landing. I went back and measured.` },
          { say: "Why now, after so long?", back: `There’s a stretch of the Crimson river I’ve never seen except from a deck. *Her hand makes a small, level movement over the strings.* I’d like to get in it. On purpose. And then climb out on the other side, and be hungry.` },
        ],
      },
      {
        id: "liuqing_p_pupil",
        line: `I’ve taken a pupil. The baker’s eldest. He has ears like jug handles, and they’re quite ornamental. He wants one song, for one girl, by the harvest. He pays me in rolls. After six lessons he can very nearly find the lute.`,
        replies: [
          { say: "Is there any hope?", back: `None. *It’s said with deep satisfaction.* So I’ve changed the lesson. I’m teaching him to stop halfway, look up, and say, ‘I’ve forgotten the rest, I was looking at you.’ He won’t even have to act it.`, later: `The baker’s boy played his song, patron. He got through five notes. She’d learned the other half. I’ve cried all over a tray of rolls.` },
          { say: "Tell him to just bake for her", back: `I did! He says that anyone can bake. *She shakes her head slowly.* I’ve known a great many men with lutes, patron, and not one who got up in the dark to make breakfast for a town. I’ll send her in for a roll.` },
        ],
      },
    ],
  },
};
