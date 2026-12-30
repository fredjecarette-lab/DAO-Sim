import type { TableGossip } from "./types";

// Fairy Yun Xi's gossip: long, courteous sentences with a needle in them. Her mist sees into every window and she is ashamed of
// how much she enjoys it. She writes everybody letters. She and Ye Mo tell the same stories from two ends (yemo.ts): the stolen
// orchid, the fox's thirty earrings, Granny Wen's cup, the weather letters, the mittens.
export const GOSSIP_YUNXI: TableGossip = {
  id: "yunxi",
  talks: [
    // ---------------------------------------------------------------- Ye Mo
    {
      id: "yunxi_g_orchid",
      about: ["yemo"],
      when: { concord: "couple_yunxi_yemo_1" },
      line: `On the day it rained in the Velvet Abyss, my mist came home with something hidden in it. One red orchid, out of Ye Mo’s hair. I have told nobody, Sect Master, and least of all her.`,
      replies: [
        {
          say: "Then give it back.",
          back: `I should have to explain why I waited. And then why it is pressed between two sheets of good paper, inside a petition about drains. No. I have become a receiver of stolen goods, and I shall die one.`,
          later: `I took out the orchid again this morning, purely to check it for mould. There was none. I went on checking for quite some time.`,
        },
        {
          say: "She’ll have noticed.",
          back: `She notices a wrong button on a minister at forty paces. *Her cup stops halfway.* And she has never said a word about it. Oh. Oh, that is far worse. She knows, and she has let me keep it.`,
        },
      ],
    },
    {
      id: "yunxi_g_earring",
      about: ["yemo", "meiying"],
      when: { concord: "couple_yunxi_yemo_2" },
      line: `Mei Ying carried thirty orchids up my stair in thirty nights, and would never stay for tea. But she wore one earring each time, and never the same one twice. I began to look forward to her left ear.`,
      replies: [
        {
          say: "Did you ask her about them?",
          back: `On the last night. She touched it, and sighed, and said that love is ruinously expensive, but that it was not her love and not her expense. Then she ate my last dumpling and went off down the hill, whistling.`,
        },
        {
          say: "Poor Ye Mo. Thirty earrings!",
          back: `I did not understand it until the pots were all planted. The most feared woman under the earth was being robbed nightly for a flower’s passage, and she never once wrote to tell me what it cost her.`,
          later: `I have sent Ye Mo a pair of earrings. River pearl, nothing much. I hear that she has told her fox they are paste, and sits up at night to guard them.`,
        },
      ],
    },
    {
      id: "yunxi_g_cup",
      about: ["yemo"],
      when: { concord: "kiss_yunxi_yemo" },
      line: `Granny Wen handed Ye Mo a cup of water on the stair, the night she climbed to me. The cup has not been seen since. Granny Wen has counted her shelf twice, and now she is looking at me.`,
      replies: [
        {
          say: "You think Ye Mo took it?",
          back: `I know it. The mist felt it go up her sleeve. Blue glaze, chipped, worth two coppers. She dines off black jade, Sect Master, and she stole the one cup that somebody had simply held out to her.`,
          later: `Granny Wen has set a second cup out on her wall, a much uglier one. She says that it is bait. She says the girl looked as if she needed a set.`,
        },
        {
          say: "What did you tell Granny Wen?",
          back: `That the mist had broken it. She looked at me for a long while. Then she said that the poor girl might have had the saucer too, if she had only asked.`,
        },
      ],
    },
    {
      id: "yunxi_g_gauge",
      about: ["yemo"],
      when: { concord: "kiss_yunxi_yemo" },
      line: `I write to Ye Mo about the weather. Only the weather; she understands. A thin gentleman has now come from the Abyss’s cipher office, and he is out on my forty-first terrace, measuring the rain.`,
      replies: [
        {
          say: "What does he think it means?",
          back: `That ‘light drizzle, clearing by noon’ is an invasion. He has a chart. I gave him soup, and told him that he was getting warm, which was unkind of me. He has hardly slept since.`,
          later: `My thin gentleman from the cipher office has gone home, quite plump. He has worked out what the letters are about, and begged me not to say that it took him a month.`,
        },
        {
          say: "And what does it mean?",
          back: `That I went to the window. *She turns her cup until the handle points exactly south.* On most mornings it means that I went to the window before I had so much as put my hair up.`,
        },
      ],
    },
    {
      id: "yunxi_g_n_mittens",
      night: true,
      about: ["yemo"],
      when: { concord: "kiss_yunxi_yemo" },
      line: `Ye Mo complains that my valley is cold after dark, so I knitted her some mittens. She was moved, {name}. She put them on at once, and all ten nails came straight through the ends.`,
      replies: [
        {
          say: "Did she take them off?",
          back: `She did not. She came to bed in them, and in nothing else, and was tremendously haughty about it. I laughed until I had the hiccups. I have tried since to be haughty in mittens. It cannot be learned.`,
          later: `I have mended the mittens: ten little leather caps, one for each nail. Ye Mo says that they are the most alarming thing anyone has ever made for her.`,
        },
        {
          say: "Knit me a pair as well.",
          back: `They itch. All my knitting itches. And then you would have no excuse for warming your hands inside my robe, as you are doing at this moment, and as you suppose I have not noticed. Think it through, {name}.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Chi Lian, Leng Shuang
    {
      id: "yunxi_g_framed",
      about: ["chilian"],
      when: { concord: "duo_yunxi_chilian" },
      line: `Chi Lian’s last letter had a rude word in it, the first in a hundred years, so I had it framed. It hangs where the petitioners sit. Elder Sister Qing keeps covering it with a tea towel.`,
      replies: [
        {
          say: "Which word was it?",
          back: `I could not possibly say it. I can point to it. Several visitors have asked me what it means, and one abbot, I am sorry to tell you, offered a correction to the spelling.`,
          later: `The towel fell off while two brothers were shouting at me about a field. They read it, and then they shared the field. I may ask Chi Lian for more.`,
        },
        {
          say: "She’ll be unbearable about it.",
          back: `She has asked whether the frame is gilt. I told her that it was plain ash. I have since had three pages on the subject of my taste, and two further words. I am going to need another wall.`,
        },
      ],
    },
    {
      id: "yunxi_g_goats",
      about: ["chilian"],
      line: `There are eleven goats on the ridge between my valley and the Gorge. For forty years Chi Lian and I have each insisted that they belong to the other. This spring, Sect Master, there were fourteen.`,
      replies: [
        {
          say: "Congratulations to the goats.",
          back: `I wrote to felicitate her on the increase to her family. She replied that a mother always knows, and that the smallest one has my expression. I went up there to look. It has.`,
          later: `I have been up to the ridge again. The small goat with my expression has stared down a grown farmer. I have not told Chi Lian how proud I was.`,
        },
        {
          say: "Why not just claim them?",
          back: `Because whoever owns them must pay for what they have eaten, and that includes a shrine roof and most of a border treaty. I am a guardian, Sect Master. I am not a fool.`,
        },
      ],
    },
    {
      id: "yunxi_g_twoletters",
      about: ["chilian", "lengshuang"],
      when: { concord: "kiss_chilian_lengshuang" },
      line: `I had two letters by the same post. Chi Lian asks what one gives to a cold woman. Leng Shuang asks how one thanks a warm one. Each begs me, very sternly, not to tell the other that she wrote.`,
      replies: [
        {
          say: "Swap the letters round.",
          back: `I had the envelopes open. I had them in my hands. Then I remembered being called a glacier for a hundred years, and I decided that it would do them both good to suffer a little first.`,
          later: `I did swap the letters, in the end. I heard nothing for nine days, and then there came a drawing of two cups on one saucer. I cannot tell which of them drew it.`,
        },
        {
          say: "What did you tell them?",
          back: `I told Chi Lian to sit still for one evening and say nothing clever. I told the Queen to say one clever thing. Both report that it was the hardest night of their lives, and may they have another.`,
        },
      ],
    },
    {
      id: "yunxi_g_alive",
      about: ["lengshuang"],
      when: { concord: "bath_yunxi_lengshuang" },
      line: `On the first of every month a hawk comes from Leng Shuang. ‘We are alive. That is all.’ I told her in that pool that I was counting her as a friend, and she has made it a department of state.`,
      replies: [
        {
          say: "Do you send an answer?",
          back: `I send tea, strong enough to stand a spoon in. This month there was one line more. ‘We are alive. The tea is adequate.’ I read it aloud to the mist, twice, and had to sit down.`,
          later: `The hawk has been. ‘We are alive. Send more.’ She has asked me for something, Sect Master! I ran down to the drying sheds in my shawl.`,
        },
        {
          say: "And if the hawk is late?",
          back: `It was, once, by two days. Snow in the pass. I was extremely calm. I had borrowed Elder Sister Qing’s boots, and I was at the sixth terrace with a bag over my shoulder, being extremely calm, when it flew over.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Xuan Ji, Xing Lan
    {
      id: "yunxi_g_snore",
      about: ["xuanji", "xinglan"],
      when: { concord: "trio_yunxi_xuanji_xinglan" },
      line: `I shall tell you a secret about the night we three fell asleep in the Lamp Tower. Xuan Ji snores. It is a small, contented snore, like a cat on a sack. Xing Lan and I have sworn never to speak of it.`,
      replies: [
        {
          say: "I was there. So do you.",
          back: `I? *The air goes down by a whole degree.* You heard the mist. It settles, at night. ...What sort of noise was it? No. Do not do it. Do not do it, Sect Master, there are people on the stair.`,
          later: `I asked Elder Sister Qing whether I snore. She said that for thirty years she had supposed it was the frogs. I have not been so insulted since I took office.`,
        },
        {
          say: "Have the three of you met since?",
          back: `Every meteor night. Xing Lan sends one line: ‘Falling. Bring cushions.’ We lie in a row and complain about our knees, and she names the stars wrongly on purpose. I have not laughed so much since I had brothers.`,
        },
      ],
    },
    {
      id: "yunxi_g_water",
      about: ["xuanji", "guwen"],
      line: `Xuan Ji and I send each other a sealed jar of water every new moon. One must taste it, and write back what has happened upstream. She is insufferably good at it. Last month she described the goat.`,
      replies: [
        {
          say: "Described it how?",
          back: `‘Brown,’ she wrote. ‘Fell in on the Tuesday, and quite enjoyed it.’ I made enquiries. It was a Tuesday, and the boy says that the creature had refused to come out.`,
          later: `Xuan Ji’s jar has come. I tasted lye, and copper, and somebody’s temper. She writes that it was the washing-day quarrel, and that I am coming along nicely for a child.`,
        },
        {
          say: "Do you ever beat her?",
          back: `Once. I told her that somebody had been weeping into her lower spring. It was Gu Wen, who had lost a patient, and had told nobody. She took him soup. I had no jar that month, only a card that said ‘Thank you’.`,
        },
      ],
    },
    {
      id: "yunxi_g_doorway",
      about: ["xinglan"],
      line: `Xing Lan has read everything that Heaven ever wrote about me. I asked her for one line, any line. She thought, and she said, ‘You’re always in the doorway. In every draft. Holding a lamp.’`,
      replies: [
        {
          say: "Did that sting?",
          back: `Until she told me that she used to look for me. All those dreadful pages, and now and then one with a lamp in it. She said it was like going past a house where she knew the people.`,
          later: `Xing Lan came to see me, and there I was in the doorway, with a lamp. We looked at each other. I have never laughed so hard in front of a guest.`,
        },
        {
          say: "What would you rather she read?",
          back: `That I was sitting down, with my feet in something warm, and somebody else had gone to see who was at the door. *She glances at your boots.* She says it is not her department, but she has made a note of it.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Feng Ling, Feng Zhi
    {
      id: "yunxi_g_horse",
      about: ["fengling"],
      line: `Feng Ling came to call on me, and would not climb. She rode up. A hundred and eight terraces, on that terrible horse, which ate as it went, and at the top she told me that my lotuses were ‘a bit bland’.`,
      replies: [
        {
          say: "What did you do?",
          back: `I gave her tea, and I gave the horse a civil look. Then my mist showed them the way down. It took two days, and they passed my front door eleven times. She says that she has never enjoyed a retreat so much.`,
          later: `Feng Ling has paid for the lotuses. It is a sack of turnips, with ‘SORRY FOR HORS’ on it in charcoal. I have eaten the turnips. I have kept the sack.`,
        },
        {
          say: "She likes you, then.",
          back: `I believe that she does. She punched me in the arm as she left. It is so long since anyone laid a hand on a guardian in friendship that Elder Sister Qing sent for the militia.`,
        },
      ],
    },
    {
      id: "yunxi_g_fog",
      about: ["fengzhi"],
      line: `Feng Zhi buys our lotus seed for the Metropolis, and her contract runs to sixty pages. On page forty-four the valley is made liable for fog. I am the fog, Sect Master. I put my initials to it.`,
      replies: [
        {
          say: "Has she ever fined you?",
          back: `Eleven coppers, for a wet afternoon. I sent them in a very small purse. She returned one of them, with a note that the evening had been pleasant. I believe that this is how a princess embraces people.`,
          later: `I have had a rebate from Feng Zhi. ‘For sunshine, as per clause nineteen.’ Three coppers. I cannot bring myself to spend them. I have them in a dish, and I look at them.`,
        },
        {
          say: "Sixty pages, for seeds?",
          back: `I was cross until about page thirty. Then it came to me that somebody must once have taken a great deal from her on a promise. I read the rest more slowly, and I signed it in my very best hand.`,
        },
      ],
    },
    {
      id: "yunxi_g_boots",
      about: ["fengzhi", "fengling"],
      when: { concord: "banquet" },
      line: `At the banquet, when the lamps were low, Feng Ling slept with her boots in Feng Zhi’s lap. I watched the Princess for an hour. She was counting something under her breath, and it was not money.`,
      replies: [
        {
          say: "What was she counting?",
          back: `Breaths. Whenever there was a long gap, she stopped, and her hand went out. Then there would come a snore like a cart going over a bridge, and she would write something on her cuff and begin again at one.`,
          later: `You did not tell Feng Zhi that I saw her counting, did you? She bowed to me this week a full inch lower than the treaty requires. I am rather afraid of her.`,
        },
        {
          say: "You might have teased her.",
          back: `I could not. I know what it is to be caught being fond of someone. I put a cushion behind her back. ‘We are perfectly comfortable,’ she told me, and she leaned on it until morning.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Chi Yue, Hua Qing, the portrait
    {
      id: "yunxi_g_sprout",
      about: ["chiyue"],
      line: `The Matriarch Chi Yue calls me Sprout. I am the conscience of the south, Sect Master; there is a poem about it. ‘Mind your sleeve, Sprout.’ She said it in front of Granny Wen.`,
      replies: [
        {
          say: "What did Granny Wen do?",
          back: `She laughed until she had to hold on to the wall. So the Matriarch called her Sprout as well. She is past eighty, and she went as pink as a peach, and she has worn a flower behind her ear ever since.`,
          later: `They are all calling one another Sprout now, from the ninetieth terrace down. Grandfather Lu says it to his goat. I blame you. You would go and be on good terms with everybody.`,
        },
        {
          say: "It suits you.",
          back: `You will regret that. *But she has sat up straighter, with a hand to her hair.* Nobody has thought of me as young since old Fairy Lan Shu died. It appears that one stands differently, if one is still growing.`,
        },
      ],
    },
    {
      id: "yunxi_g_worms",
      about: ["huaqing"],
      line: `I send Hua Qing a basket of our mulberry leaves for her silkworms. The answer comes down from the Upper Heavens with forty guards and nine seals, and it always says the same thing: ‘They ate.’`,
      replies: [
        {
          say: "From her, that’s an ode.",
          back: `So I think. And this time there were two more words. ‘They ate. One sang.’ I have wondered about it ever since. Do you suppose, Sect Master, that she can have meant the worm?`,
          later: `I wrote to ask Hua Qing which of them it was that sang. She has replied under a single seal. ‘Drainage.’ I do not understand it in the least. Why are you smiling?`,
        },
        {
          say: "Forty guards, for two words?",
          back: `I gave them all soup. The captain told me, behind his hand, that she stands at the window on the day our basket is due. I have sent it a day early ever since, to spare her the standing.`,
        },
      ],
    },
    {
      id: "yunxi_g_portrait",
      about: ["yemo", "huaqing", "chiyue", "fengling"],
      when: { concord: "huddle" },
      line: `The day we were painted, nobody asked me what I could hear from the middle of it all. Somebody’s stomach was speaking. It spoke for most of the afternoon, with great feeling, and it belonged to an empress.`,
      replies: [
        {
          say: "Which empress?",
          back: `There were two present, and I am on good terms with both. I shall say only that Ye Mo’s chin was on my shoulder, and I felt her shaking, and that Hua Qing was looking very hard at a wall.`,
          later: `Cakes have come from the Upper Heavens, and from the Abyss, on one day, and neither with a card. I believe that I am being paid to forget a stomach.`,
        },
        {
          say: "What else did you hear?",
          back: `Chi Yue, once she had stepped in among us, saying ten names over under her breath, to be sure of them. Mine came third. I do not think that we were meant to notice, so I trod on Feng Ling’s foot to cover it.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Lin Yue, and the boy
    {
      id: "yunxi_g_herbal",
      about: ["linyue", "sutang"],
      line: `Little Yue keeps a romance pasted inside her big green herbal. She does not know that I know. And I do not know how to tell her that I am reading the same one, Sect Master, and am two chapters ahead.`,
      replies: [
        {
          say: "Who gave it to her?",
          back: `Su Tang, with a pot of glue. It was Su Tang who sold me mine. She swore a solemn oath never to breathe a word to a soul, and then she charged me the higher price, on account of the oath.`,
          later: `I let slip to Little Yue that the man with the scar may be trusted. She dropped a jar. We have said no more, and we are both so happy.`,
        },
        {
          say: "Don’t spoil the ending for her.",
          back: `There is a stream, and he carries her over it. I had to go and walk round the pavilion. *She sips her tea with enormous calm.* And tonight I must write to that child about winter coughs, in a perfectly steady hand.`,
        },
      ],
    },
    {
      id: "yunxi_g_toe",
      about: ["linyue"],
      when: { arc: "pa_guardian_holiday" },
      line: `The valley has two guardians now, and I have found out which one it prefers. A man sat on my stair yesterday with a broken toe. ‘No hurry, Fairy,’ he told me. ‘I’m waiting for the other one.’`,
      replies: [
        {
          say: "Are you jealous?",
          back: `Bitterly. *She is beaming.* I was the only door in this valley for a hundred years. Now there is a second, and they like it better, and I slept until noon. I intend to be jealous every week.`,
          later: `The man with the toe came to me this time. Little Yue was busy, he explained. He was very kind about it, and said that I had done quite well.`,
        },
        {
          say: "What does she do differently?",
          back: `She says, ‘Oh, that must hurt.’ That is all. I gave them a hundred years of excellent advice, and it seems that what they wanted first was ‘Oh, that must hurt.’ I have been practising it on the kettle.`,
        },
      ],
    },
    {
      id: "yunxi_g_talisman",
      about: ["linyue"],
      when: { flag: ["framed_lin_feng"] },
      line: `I told you that I was very cold toward you, the evening that talisman turned up in Feng’er’s own sleeve. I was. I had also been behind the stand for some time, laughing into my cuff. Little Yue must never know.`,
      replies: [
        {
          say: "I saw you smile.",
          back: `You did not. ...For how long? *She examines the lid of the teapot.* It was a wicked trick to play on my own boy. And then one of my elders wept on your collar and called you a lamb. I am not made of jade.`,
          later: `The elder who wept on you has been up here again to praise your mercy. I had to look at the kettle the whole time he was speaking. I hold you responsible.`,
        },
        {
          say: "You were right to be cold.",
          back: `I was. I had wanted him stopped, and I had wanted it done cleanly, and I learned that evening that I could not have both. It is not your fault that I found it funny as well.`,
        },
      ],
    },
    {
      id: "yunxi_g_rainwater",
      about: ["linyue"],
      when: { flag: ["lin_feng_released"] },
      line: `Do you remember the night it rained warm over Azure Mist, and Feng’er’s luck came down with it? Little Yue and I stood out in it like two ducks. Granny Wen put out every pot she owns, and she has been selling it.`,
      replies: [
        {
          say: "Selling his luck?",
          back: `By the ladle. ‘Lucky rain, a copper a cup.’ I ought to forbid it. But three of her customers have since had twins, Sect Master, and I am not certain on what grounds I should be acting.`,
          later: `Granny Wen’s lucky rain ran out long ago. She has been topping it up from the well. She says the luck was never in the water, and I had no answer.`,
        },
        {
          say: "How is he these days?",
          back: `He mends walls, rather badly. He came up last month with a cut thumb, and he was nine years old for exactly as long as it took me to tie the knot. I told Little Yue that I had something in my eye.`,
        },
      ],
    },
    {
      id: "yunxi_g_ladle",
      about: ["linyue"],
      when: { flag: ["lin_feng_harvested", "lin_feng_exploited"] },
      line: `I was angry with you over Feng’er for a long while, and very polite about it, which is how you will have known. Did Little Yue ever tell you what she said to me at the time?`,
      replies: [
        {
          say: "No. Tell me.",
          back: `She said, ‘He’s alive, Fairy. So am I. Ask what the other story had for us.’ And then she went and stirred the rice. I stood there with a century of wisdom, and I had no reply to a girl with a ladle.`,
        },
        {
          say: "You’d every right.",
          back: `I had, and I have it still. I keep it on the shelf with the good cups. But I do not take it down so often now. And you have never once asked me to put it away, which I have noticed.`,
          later: `I went to dust that old anger of mine, the one about Feng’er, and I found that I had put a plant pot in front of it.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Cloudpeak
    {
      id: "yunxi_g_slippers",
      about: ["waner", "qingxue"],
      line: `Ye Wan’er was ‘only passing’. In velvet slippers, up a hundred and eight terraces. She stayed for two hours, and she asked me nineteen questions, and every one of them was about Su Qingxue.`,
      replies: [
        {
          say: "She’s sweet on her.",
          back: `She says that she is studying an enemy. So I gave her the goose that drove Qingxue off a frozen pond at eight years old. Ye Wan’er held that story like a hot bun, and forgot to be wicked for a quarter of an hour.`,
          later: `Ye Wan’er has been again. This time it was which hand Qingxue eats with. I have begun charging her one secret a question, and I now know far too much about your elders.`,
        },
        {
          say: "What did you tell her?",
          back: `That the child cried once, over a dead crane, and thought that nobody had seen. Ye Wan’er put her fan down. ‘I shan’t use that one,’ she said. And I had not asked her not to.`,
        },
      ],
    },
    {
      id: "yunxi_g_salute",
      about: ["luchen"],
      line: `Lu Chen brought me a letter from you, and saluted every family on the way up. All hundred and seven. They saluted back, and then it seemed to him that it would be rude to leave out the goats.`,
      replies: [
        {
          say: "Did the letter ever arrive?",
          back: `At dusk. By then he had carried two grandmothers and a stove, and had been given nine suppers. I opened it at once, Sect Master. You had written ‘urgent’ on the front.`,
          later: `The families ask me when Lu Chen is coming back. I said that I would enquire. Somebody has a wardrobe.`,
        },
        {
          say: "He means every salute.",
          back: `I know. It is rather alarming. I have been bowed to for a hundred years, and one learns to hear when nobody is in it. His had a small grunt at the bottom, every time, because he was bending all the way.`,
        },
      ],
    },
    {
      id: "yunxi_g_eggs",
      about: ["hanfeng"],
      line: `Granny Wen is sweet on Han Feng. He came down to look at our gate hinges, and he ate eleven of her eggs and called her ‘lass’. She is past eighty, Sect Master. She has had her good shawl washed.`,
      replies: [
        {
          say: "Does he know?",
          back: `He believes that he has found a very reasonable egg shop. She gives him the brown ones. I have known that woman since the hour she was born, and I have always had to make do with white.`,
          later: `Han Feng has mended Granny Wen’s gate. There was nothing wrong with it. She had been at it with a hammer the night before; I heard her.`,
        },
        {
          say: "I’ll send him for more eggs.",
          back: `Do, and do not let him shave. She likes to be scandalised. She tells everyone that he looks like something her mother would have chased off with a broom, and then she looks down the road.`,
        },
      ],
    },
    {
      id: "yunxi_g_hum",
      about: ["yaoling", "xiuyin"],
      line: `Yao Ling has been talking with my lotuses, and she tells me everything they say. I am not sure that I wished to know. It appears that I hum, and that they have been meaning to mention it for sixty years.`,
      replies: [
        {
          say: "Is the humming bad?",
          back: `I come in a beat early, and it puts them off. They would like Xiu Yin’s flute in the evenings instead. They have a great regard for me, I am told, as one has for a bad cook with a generous hand.`,
          later: `I begged the lotuses’ pardon for my humming. Yao Ling says that they conferred, and that I may go on with it, but I am to count to four first.`,
        },
        {
          say: "What else do they say?",
          back: `That I talk to them more on the days when I am sad, and that on those mornings they open early, to be polite. *She is looking at her hands.* I had always thought that it was the light.`,
        },
      ],
    },
    {
      id: "yunxi_g_plait",
      about: ["tieshan"],
      line: `You might have told me that Tie Shan plaits hair. I have braided every head in this valley for a century, and there was a small girl at your gate with a six-strand crown that I could not have managed with two assistants.`,
      replies: [
        {
          say: "Challenge him.",
          back: `I did. Two little girls, a bowl of plums, and half your kitchens watching. He finished first. Then he looked at mine, and undid the last inch of his own, and did it again, worse. He thinks I did not see.`,
          later: `I sent Tie Shan a good horn comb. He has sent me a ribbon, ironed flat, and a note in very large letters. ‘Third twist. Thumb under.’`,
        },
        {
          say: "Four sisters. He’d no choice.",
          back: `So he told me. It was nearly all that he told me. Then he showed me where the thumb goes, with those hands, as though the child’s head were an egg. I have been doing it wrongly for a hundred years.`,
        },
      ],
    },
    {
      id: "yunxi_g_dryday",
      about: ["moqing"],
      line: `Mo Qing promised your washerwomen a dry day, and then came to ask me, very delicately, whether I might see to it. He has foretold the fall of dynasties, and he has never once been right about rain.`,
      replies: [
        {
          say: "Did you help him?",
          back: `I held back three clouds with my own hands. It was the driest day in a decade. And not one of those women had hung out a sheet, Sect Master, because he had promised them that it would be fine.`,
          later: `The washerwomen have found out that I keep the rain off for Mo Qing. They have asked me to stop. They had a system, they say, and I have ruined it.`,
        },
        {
          say: "Isn’t that cheating Heaven?",
          back: `Certainly. He has been right about plagues for seven hundred years, and who thanks a man for that? He wished, one time, to be thanked for dry socks. I would have held back the sea.`,
        },
      ],
    },
    {
      id: "yunxi_g_lampoil",
      about: ["shuyao"],
      line: `I had a parcel from Shu Yao: a little pot of oil, very clear. She had heard that I set a lamp on my spring each night. ‘If it please you,’ the card said, ‘this one burns until morning.’`,
      replies: [
        {
          say: "Does it?",
          back: `It does. Mine always went out at about the third bell. I had known that for ten years, and told nobody, since there was nothing to be done. She did not ask whom it was for. She asked whether I had a warm shawl.`,
          later: `I folded a paper lamp for Shu Yao. It came out crooked. I hear that she has moved a thousand others along a little, so that it may be seen.`,
        },
        {
          say: "She knows about waiting.",
          back: `Four hundred years, in her wedding shoes. I had thought that my ten were long. I wrote her a beautiful letter about it, saw that it was all about me, and sent her some burnt rice crust instead.`,
        },
      ],
    },
    {
      id: "yunxi_g_puddle",
      about: ["shenyi"],
      line: `Shen Yi applied to me, in writing, for leave to step in a puddle. There is no rite for it. She had looked. So I gave her one of ours, a good deep one, on the ninth terrace, and went down with her as a witness.`,
      replies: [
        {
          say: "How did it go?",
          back: `She went in with both feet and her eyes shut, and she said ‘oh’. Then she asked whether there was a limit. There were nine children in it by the end, and a magistrate, who had only come about a wall.`,
          later: `Shen Yi’s report upon the puddle has arrived. It has headings. Under ‘Findings’ she has put, ‘Wet. This one requests a second trial.’`,
        },
        {
          say: "I hope you joined in.",
          back: `I have a position to keep up, Sect Master. I held her shoes. *She drinks her tea, and sets it down, and squares the cup upon its saucer.* I was holding them in the puddle.`,
        },
      ],
    },
    {
      id: "yunxi_g_hiccups",
      about: ["qingmo"],
      line: `Qing Mo has shown me how I stand in the Annals. ‘In the drought the young guardian shed one tear, and the valley was moved.’ One! I howled, Sect Master. I had hiccups. A cow got up and left.`,
      replies: [
        {
          say: "Have her correct it.",
          back: `She has been twice to take my evidence. She wished to know how many hiccups, and in which direction the cow went. She was quite put out that it had died without leaving a statement.`,
          later: `It is in, Sect Master. ‘She howled, and was the better guardian for it.’ Qing Mo has put the cow in a footnote.`,
        },
        {
          say: "One tear reads better.",
          back: `It does. And some girl will read it, on the first day that everything is her fault, and she will think that she is doing it wrongly because her nose is running. No. I want the hiccups in.`,
        },
      ],
    },

    // ---------------------------------------------------------------- late at night
    {
      id: "yunxi_g_n_inkstone",
      night: true,
      about: ["chilian"],
      line: `Chi Lian has written to ask, as one neighbour to another, whether you snore, what you are like before breakfast, and one other thing, which I have had to put under the inkstone.`,
      replies: [
        {
          say: "What was the other thing?",
          back: `*She leans across and tells you. Her breath is warm, and not quite even.* I have replied that I was unable to say, and would look into it. I am a thorough woman, {name}. Put that lamp on the floor.`,
          later: `I wrote to Chi Lian with my findings. Four pages. She has replied with a single word, and I cannot read it to Elder Sister Qing.`,
        },
        {
          say: "Tell her I’m perfect.",
          back: `I told her that you talk in your sleep and take all of the quilt. I am not having that woman come over the ridge to see for herself. One learns to hide the good tea from the neighbours.`,
        },
      ],
    },
    {
      id: "yunxi_g_n_bluebook",
      night: true,
      about: ["shenlian"],
      line: `Every aunt in the valley has pressed the same little blue book on me, ‘The Modest Wife’s Companion’. I have nine copies. The tenth is from Shen Lian, who wrote it. ‘Chapter six, child,’ it says inside. ‘You’re welcome.’`,
      replies: [
        {
          say: "What’s in chapter six?",
          back: `Breathing exercises. They are very sound. After that it recommends a sturdy table. *She lays both palms on the one between you and leans, thoughtfully. It does not so much as creak.* Well. One ought to be sure of one’s sources.`,
          later: `I thanked Shen Lian for chapter six. She has written back to ask which exercise. I have had the letter for days, {name}, and I still go pink when I walk past the table.`,
        },
        {
          say: "Have the aunts read it?",
          back: `Not one. They think that it is about housekeeping. There must be fifteen years of husbands in this valley who have never understood their luck. I have decided that it would be unkind to say anything.`,
        },
      ],
    },
  ],

  news: {
    conquest: [
      {
        line: `They tell me that {realm} is yours. I put out two extra cups at once. After a thing like that, half the people come to one angry and the other half hungry, and in my experience it is the same half.`,
        replies: [
          {
            say: "What should I send first?",
            back: `Rice, ahead of any proclamation. And somebody old, who will sit on a step and be complained to. It is very hard to go on being indignant with one’s mouth full of dumpling.`,
          },
          {
            say: "I hurt no one I needn’t.",
            back: `I know. I asked. I always ask, and I have always been glad of the answer, and I shall go on asking. You would think less of me if I stopped.`,
            later: `I enquired again after that new country of yours, Sect Master. Somebody there has hung out washing. That is when I stop worrying.`,
          },
        ],
      },
      {
        line: `So {realm} has a new master, and he has come to sit on my cushion and look for his piece under the table. Did you sleep at all? I know what it is to be handed a whole people between supper and breakfast.`,
        replies: [
          {
            say: "Not much, no.",
            back: `Then lean back. I was twenty when they gave me mine, and I lay awake for a year, listening for somebody to cough. It does pass. One learns to sleep with one ear up, like a cat on a wall.`,
          },
          {
            say: "Like a stone.",
            back: `*She looks you over, and cannot fault it.* Then one of us was made for this work. I shall take down your method, and try it before the next petition day.`,
          },
        ],
      },
      {
        line: `I have found {realm} on my old map. It is just under a tea stain, and I had always taken it for part of the stain. Tell me what it is like. I do not mean the walls, Sect Master. What do they eat?`,
        replies: [
          {
            say: "Better than we do.",
            back: `Then you were quite right to go. *She has her brush out already.* Which dish? And did anybody’s grandmother give you the recipe, or did you frighten them all too much to be fed properly?`,
            later: `I tried to cook that dish from your new country. Elder Sister Qing has asked me what it was before the accident.`,
          },
          {
            say: "I didn’t stop to ask.",
            back: `Go back and ask. I mean it. A conqueror wants to know where the granary is. You want to be the other thing, whatever we are calling it now, and he wants to know what is in the soup.`,
          },
        ],
      },
    ],
    arrival: [
      {
        line: `I hear that {who} has come to live on your mountain. Is there a proper quilt? I ask because you are a man, Sect Master, and will have thought of the locks, and possibly of a speech.`,
        replies: [
          {
            say: "Of course there’s a quilt.",
            back: `One? *She is already writing a list.* And who sits next to {who} at supper? For the first week everybody is so careful to be kind that nobody will ask one to pass the salt.`,
            later: `Has anybody asked {who} to pass the salt yet? I find that I have been wondering about it.`,
          },
          {
            say: "I did make a speech.",
            back: `I was sure of it. When I took in my first strays I made one too, very noble, about mist. One of them fell asleep, and the other asked me if there was any soup.`,
          },
        ],
      },
      {
        line: `{who}, of Cloudpeak. It sounds well. I have sent a basket of lotus seed, and a card to say that I am always at home. I send one to all of your people. You would be surprised by who comes.`,
        replies: [
          {
            say: "Who does come?",
            back: `I could not possibly tell you. I shall say that the bench with the good view is hardly ever empty, and that some of the fiercest people you have like their eggs soft.`,
          },
          {
            say: "And if {who} is trouble?",
            back: `Then we shall have a great deal to talk about. Most of the people worth feeding are. You ought to have heard what this valley said about you, that first summer. I said some of it myself.`,
          },
        ],
      },
      {
        line: `Somebody new in your gate register, I see: {who}. I have asked my mist to be polite and not go looking in at the window. It went at once. I had no hand in it, and it says that the lamp was on until late.`,
        replies: [
          {
            say: "First nights are long.",
            back: `They are. One lies there learning which board creaks. Leave a light in the passage for a week or so, and do not mention that it was you. They always think it has been left by accident.`,
            later: `Is there still a light in that passage of yours? Good. The mist says that {who} walks past it slowly now, like somebody who lives there.`,
          },
          {
            say: "Keep your mist at home.",
            back: `I have told it so, very firmly. It is sulking behind the kettle. ...The curtains want taking up an inch, it says, and then I promise that we shall both mind our own business.`,
          },
        ],
      },
    ],
    wedding: [
      {
        line: `So you have married {who}. I wept at the proper moment, and it was for joy. The teapot has frozen over once or twice since then. I ask you to draw no conclusions from the teapot.`,
        replies: [
          {
            say: "What does the teapot want?",
            back: `An evening, when the bride can spare you. It is in no hurry. It stood on that shelf for a hundred years quite contentedly, and it is only lately that it has learned to want things.`,
            later: `The teapot is quite itself again. I had a charming letter from {who}, and she and I have settled between us which of us is to nag you about sleep.`,
          },
          {
            say: "You’re a generous woman.",
            back: `I am a greedy woman with beautiful manners. But I went looking for the part of me that wished {who} elsewhere, and I could not find it. I found one that hoped you would both come to supper.`,
          },
        ],
      },
      {
        line: `I am knitting your new bride a shawl. It itches. Everyone I am fond of has had to wear one, Sect Master, so you may tell {who} that she has been accepted.`,
        replies: [
          {
            say: "I’ll warn her about the itch.",
            back: `You will do no such thing. She must put it on in front of me and tell me that it is lovely. That is the real ceremony. The one with the incense was only for the neighbours.`,
            later: `{who} wore the shawl and told me it was lovely, without blinking. I like her very much. I have started on the matching gloves.`,
          },
          {
            say: "And how are you?",
            back: `You do ask it so quietly. I am well. I was rather less well on the night itself, so I counted lamps, and by the two hundredth I was only sleepy. Give me your hand for a moment. There. That will do.`,
          },
        ],
      },
    ],
    unwritten: [
      {
        line: `They say that {who}’s thread has turned the colour which nobody writes. I did not need to be told. The mist was up and dancing before dawn, and there are very few things that it will dance for.`,
        replies: [
          {
            say: "Dancing? Your mist?",
            back: `Round and round the balustrade, like a dog that has heard its name. I told it that it was making an exhibition of itself. Then I looked to see who was watching, and I am afraid that I joined in.`,
          },
          {
            say: "I only held the door.",
            back: `That is all anyone needs, on such a day. Most men would insist on carrying one through it, and then on being thanked, and by that time somebody has trodden on one’s hem.`,
            later: `I have been thinking of you holding that door for {who}, and saying nothing about it to anybody. I put an extra egg in your soup. That is what it was for.`,
          },
        ],
      },
      {
        line: `I sent {who} a tin of my best tea on the day that thread turned violet, and no advice with it. When somebody has just put down a thing so heavy, one ought to say nothing and keep the kettle hot.`,
        replies: [
          {
            say: "Is that what you’d want?",
            back: `On most of the large days of my life, people have climbed up here and brought me wisdom. I had wisdom. I should have liked somebody to sit down and talk to me about drains.`,
          },
          {
            say: "No advice? From you?",
            back: `I had some. I had two pages of it. ‘New thread chafes, just where the old one lay. Sleep late, and be rude to somebody.’ I burned it, and I put in a cake.`,
          },
        ],
      },
    ],
    couple: [
      {
        line: `{who}! I had my suspicions. When one is half mist, one can feel where a room is warm, and those two had begun to keep the same corner. I have told no one. I told Elder Sister Qing, but she had guessed.`,
        replies: [
          {
            say: "You might have told me.",
            back: `And missed your face? You sat between the pair of them for weeks, pouring wine, like a man who had noticed nothing at all. *She pats your hand.* You had noticed. I know. Let me enjoy it.`,
          },
          {
            say: "Does it trouble you?",
            back: `Not in the least. I have sat up here for a hundred years watching people marry for fields. Let two women be foolish about each other for no reason whatever. It is wonderfully good for the crops.`,
            later: `I heard somebody laughing on the stair, and it was the pair of them, going down arm in arm, long past supper. I turned the lamp low so that they need not notice me.`,
          },
        ],
      },
      {
        line: `It is all settled, then, between {who}. I have sent them one pillow. It is a large pillow. I had meant to embroider something on it, and at the last moment my nerve failed me.`,
        replies: [
          {
            say: "What would it have said?",
            back: `‘Say it aloud.’ It is the only thing I know. I have patched up four hundred marriages from this cushion, and nearly all of them only wanted somebody to say the thing aloud, instead of slamming a shutter.`,
          },
          {
            say: "One pillow. How bold.",
            back: `I have been getting bolder ever since you came up my stair, and it is proving very hard to stop. Last week I winked at a ferryman. He rowed into the bank.`,
            later: `The pillow has been acknowledged. Two signatures, one card. ‘It is very comfortable,’ they say, and somebody has blotted the word ‘very’.`,
          },
        ],
      },
    ],
    office: [
      {
        line: `You have put a seal into {who}’s hand, I hear. I looked at mine this morning. The edge has worn quite round, and I could not tell you which of the years did it. Has anyone mentioned the ink?`,
        replies: [
          {
            say: "What about the ink?",
            back: `It does not come out. After ten years a sensible person gives up and buys darker sleeves. I was stubborn, and I stayed in white, and you see before you a martyr to soap.`,
          },
          {
            say: "Any advice for {who}?",
            back: `Keep one drawer with nothing useful in it. Mine has a tin whistle and half a biscuit. On the worst days I open it and have a look, and I remember that I was somebody before I was asked.`,
            later: `I sent {who} a small present for that new desk: one tin whistle. The reply was a single very loud note, and I heard it from here.`,
          },
        ],
      },
      {
        line: `I approve of {who} in that office. I have already had the first letter. It was quite correct from top to bottom, and then in the margin, very small, it asked me how one gets an hour to oneself.`,
        replies: [
          {
            say: "And how does one?",
            back: `One is said to be meditating. I have been deep in contemplation four afternoons a week since my sixtieth year, Sect Master, and I can warmly recommend the spot behind the bean rows.`,
          },
          {
            say: "Was it a good choice?",
            back: `You chose somebody who reads to the foot of the page. I could tell. There was a smudge exactly where a reasonable person would have stopped to swear.`,
          },
        ],
      },
    ],
    realm: [
      {
        line: `{realm}. I felt it from here; every lotus in the valley stood up at once. Granny Wen was very cross, for she was halfway through picking them. Do you feel different, or does everybody only stare as though you should?`,
        replies: [
          {
            say: "They stare.",
            back: `I know that stare. Come here, then, and I shall look at you just as I did last week. There. You have a crumb on your collar. You see? It is still perfectly possible.`,
          },
          {
            say: "Different. Quieter.",
            back: `Yes. It is the quiet one gets at the top of a long stair. Do not stand up there by yourself admiring it. Come down, and let me spoil it with some gossip.`,
            later: `Is it still so quiet, up where you are now? I have been saving things to tell you. There is a man on the twelfth terrace who has fallen out with his own hat.`,
          },
        ],
      },
      {
        line: `I am told that one ought to bow lower to a man who has reached {realm}. I have been practising beside the bed. I can get down as far as this, Sect Master, and then I begin to laugh.`,
        replies: [
          {
            say: "Then don’t bow.",
            back: `Good. I had hoped to be excused. I was fond of you when you had half a roof and a dreadful reputation, and that was much the harder work.`,
          },
          {
            say: "Lower, Fairy.",
            back: `*She goes down, with enormous dignity, until her forehead meets the table, and a voice comes up from under all that white hair.* You have a hole in your left sock.`,
            later: `I have mended that sock. You will have to come and fetch it. One does not send a great cultivator’s sock by crane.`,
          },
        ],
      },
    ],
    shadow: [
      {
        line: `You went and met that threat yourself, I hear, at night, and in your good coat. You have people for that, Sect Master. You have a great many people. Show me your hands.`,
        replies: [
          {
            say: "Not a scratch.",
            back: `*She turns them over twice, and does not give them back.* So I see. Then I was frightened for nothing, and I should like it entered somewhere that I was frightened.`,
            later: `No prowlers since we last sat down, I hope? I slept with the window open, listening for your boots. The mist says that you walk home like a man carrying eggs.`,
          },
          {
            say: "They came for my people.",
            back: `Then I should have done just the same. I once went out to meet forty bandits in my sleeping robe. I only wish that somebody had been there to scold me on the way home, and so here I am.`,
          },
        ],
      },
      {
        line: `Something had been creeping about under your shadow, and now it is not. I did not ask how. I merely noticed that the crickets have started up again on your side of the hill.`,
        replies: [
          {
            say: "You listen for crickets?",
            back: `I listen for where they stop. It is the best watch there is, and one need not pay them. Everybody looks out for a torch or a blade. Hardly anyone asks why the grass has gone quiet.`,
          },
          {
            say: "It won’t be back.",
            back: `No. *She pours, quite steadily.* It is an odd thing to be gentle by profession, and to be so very pleased. I shall go and weed something later on, until I am ashamed of it.`,
          },
        ],
      },
    ],
    ruling: [
      {
        line: `I have read the ruling you gave from your throne. It is good. I looked all through it for the place where you were bored, since I can always find mine by the handwriting, and I could not see one.`,
        replies: [
          {
            say: "Third paragraph. Look closer.",
            back: `*She looks, and there it is, and her hand goes over her mouth.* That is a duck. You have drawn a duck in the margin of a point of law. I shall never respect another ruling that has not got one.`,
            later: `I ruled on a fence today, and I drew a very small duck on it. Nobody has said anything. I feel quite reckless.`,
          },
          {
            say: "How would you have ruled?",
            back: `Just as you did, and then I should have lain awake. That is the part that nobody petitions for. I keep a list of the ones I am still not sure of. Some of them are older than your steward.`,
          },
        ],
      },
      {
        line: `They say that you heard both sides out to the very end before you ruled. Do you know how rare that is? I have seen a king decide a thing on the strength of a man’s hat.`,
        replies: [
          {
            say: "It was a terrible hat.",
            back: `Then you were very strong. I once let a man keep an entire orchard, against all the evidence, because he had brought his mother with him. It was quite wrong, and I have never regretted it.`,
          },
          {
            say: "Did I get it right?",
            back: `Ask me in ten years, when their grandchildren are either sharing the well or poisoning it. For today, both sides went home and ate their supper. That is a great deal, Sect Master. Take it.`,
            later: `I made enquiries about your two parties, the ones from the ruling. They are not speaking. But one of them has lent the other a ladder.`,
          },
        ],
      },
    ],
  },

  tables: {
    lost: [
      {
        line: `You have been at {who}’s table, and you lost at {game}. I am not jealous, Sect Master. I merely wish it to be noted that when I beat you, I do it with dumplings.`,
        replies: [
          {
            say: "{who} had no dumplings.",
            back: `There, you see. Beaten, and sent home hungry. Sit down. I shall be every bit as merciless, but you will be fed all the way through it.`,
          },
          {
            say: "Not jealous at all?",
            back: `Not at all. *A fine white feather of frost runs up the spout of the teapot.* That was a draught. It is your move, I believe.`,
          },
        ],
      },
      {
        line: `Word has come up the stair that {who} beat you at {game}. The terrace children are inconsolable. They had a great deal of candied ginger riding on you, and they demand to know what happened.`,
        replies: [
          {
            say: "Tell them I was robbed.",
            back: `They will want blood. The small one with no front teeth has already asked me where {who} lives, and whether there is a wall, and how high.`,
            later: `The children wrote to {who} about that defeat of yours. It was a stiff letter. They have had a kind reply and some sweets, and now I am afraid that they have changed sides.`,
          },
          {
            say: "Tell them I was outplayed.",
            back: `How honest of you. They will be so sorry. And they will remember it, the next time that one of them loses and would like to say it was the wind. Thank you. Have some of their ginger.`,
          },
        ],
      },
      {
        line: `I ought to write to {who}, one victor to another. When you lost at {game}, did that left eyebrow go up? Or is it only here that you let it?`,
        replies: [
          {
            say: "Only here.",
            back: `Good. You may lose to anybody you please, Sect Master, but I have grown attached to that eyebrow, and I should have been sorry to share it.`,
          },
          {
            say: "I was thinking of you.",
            back: `What a very pretty excuse. I shall pass it on, in the interests of peace, and {who} may be as insulted by it as seems right.`,
          },
        ],
      },
    ],
    won: [
      {
        line: `So you have beaten {who} at {game}, and here you come, looking like a cat who has found the dairy open. I must remember to be very kind to you. For about four moves.`,
        replies: [
          {
            say: "I’m in form today.",
            back: `So was the trout, Grandfather Lu always says, just before the net. Do go on feeling it. It leaves your face so open, and I can see everything you mean to do.`,
          },
          {
            say: "Make it five.",
            back: `Four and a half. I have a reputation, and there is {who} to avenge. We losers ought to stand together, even those of us who have not lost yet.`,
          },
        ],
      },
      {
        line: `You won at {game}, I hear, and {who} was gracious about it. I have had a note. It is gracious in the way that a slammed door is closed.`,
        replies: [
          {
            say: "Let me see that note.",
            back: `Certainly not; it was written to me in confidence. I shall say only that the brush went through the paper at the word ‘deserved’, and that there is a hole.`,
          },
          {
            say: "I’ll offer a rematch.",
            back: `Do, and lose it. Not by a little; that would be seen through at once. Lose by a very great deal, so that {who} is suspicious for a month. It is nearly as good as winning.`,
            later: `Did you offer that rematch, Sect Master? I ask because I have promised to be surprised by the result, whatever it is, and I like to practise.`,
          },
        ],
      },
      {
        line: `The mist tells me that you won at {game}, and that you hummed the whole way back from {who}’s door. It is always the same two bars. I have often wished that I knew how the tune ends.`,
        replies: [
          {
            say: "So have I.",
            back: `Then we shall make up the rest of it ourselves, and it will be dreadful. I come in a beat ahead of everyone, I must warn you. You will just have to hold on.`,
          },
          {
            say: "Was {who} very cross?",
            back: `My mist is not supposed to look in at windows, so I could not tell you. A cushion was thrown. I understand that it was not thrown at anybody in particular.`,
          },
        ],
      },
    ],
  },

  views: {
    linyue: `She was nine, and she carried her brother’s boots because they were better than hers and she was afraid he would lose them. That is still the whole of her. I try to look at her and see a grown physician. I do see one. She has a scraped chin.`,
    waner: `She makes me laugh, and she knows it, and she watches to see how long I can keep the bucket face on. My record is eleven breaths. Under all that velvet there is someone who counts the exits, and I always give her the seat beside the door without remarking on it.`,
    qingxue: `I taught her to stand, and she has never sat down since. When something delights her she announces it in points, as though it were a charge against her. I ought to have praised her when she was eight. I was afraid of making her vain, and I made her lonely instead.`,
    shenlian: `She calls me child. I let her; she has twenty years on me and has used every one of them. She put two fingers under my collar, uninvited, and told me what I had been thinking about. I took my custom elsewhere for a month, and then I went back to ask how she knew.`,
    ruoxi: `She sat with me for a whole evening and said six words, and two of them were ‘good tea’. I have entertained poets for a week and had less from them. When she left she had stacked my firewood by size. I have not liked to burn any of it.`,
    qingcheng: `One tells her nothing, and she thanks one for it so warmly that one goes over the conversation all night, looking for the hole. But I have seen her read a child’s letter that had come to her by mistake. She sealed it up again with her own wax and paid the postage.`,
    sutang: `I have known her since she stood on a box to reach the tea racks. She lied to me then as well, beautifully, and generally to get some other child out of trouble. She fills my cup before it is empty, just as I do yours, and we have had some very silent, very determined afternoons.`,
    luchen: `If I ever have to put the valley in one person’s hands for an hour, and there is no time to explain, it will be his. He would do something quite foolish, and he would do it standing in front of the children. I should come back to a broken gate and everybody alive.`,
    hanfeng: `He drinks as I used to weed. One must do something with the hours, and it looks like a habit to other people. He has never told me what happened to his men, and I have never asked him. But when I fill his cup I also fill the one beside it, and he nods.`,
    mingyue: `She asked for a guest room with no birds near it, and came down past noon, and played one phrase to my spring to thank it. I tried to tell her that it had moved me not at all. She smiled and said, ‘That was a sour one, darling.’ I have been careful since, and it does not help.`,
    huaqian: `My mist did not hear her come in. That has happened twice in a century. She was sitting in my rafters eating a persimmon, and she said, ‘Draughty. Fixed it.’ She had, too. I have left the window on the latch ever since, and now and then there is a persimmon on the sill.`,
    xiewuyou: `He bows to me exactly as low as he should and then looks up to see whether I have noticed that he means it. He was right about everything, once, and they ruined him for it. I find that I agree with him a little more loudly than I need to, so that he may hear somebody do it.`,
    chilian: `Impossible. Vulgar. She has never in her life lowered her voice, or paid for a letter to go by the ordinary road. When there is thunder over the ridge I look to see whether her lights are on. I dare say that she has never noticed, and I should be obliged if you did not mention it.`,
    zhaolinyu: `She priced my teapot while she was drinking from it. I asked how much, and she told me, and then she blushed and said that it would be worth more to somebody who knew who had mended the handle. So I told her about the handle. She put down her abacus for that, and leaned in.`,
    liuqing: `She was the only guest I have ever had who asked me what I did when everybody had gone. I told her far too much. I looked for it afterwards in the gossip of the Metropolis, for a month, and there was nothing there. She sent me a very good hand cream, and no message.`,
    baizhan: `He leaves his spear at the foot of the stair, and he carries up whatever is waiting there. It is usually flour. He came once to deliver a message, and stood looking out at the lamps for some time, and said, ‘All in, then.’ I have never heard my whole life put so shortly.`,
    fengzhi: `She sits as I do, and it frightens me. A girl ought not to have a back like that at twenty-seven. So I put things in her way: a kitten, or a plate of something that cannot be eaten tidily. She told me that We do not care for jam. There was some on her chin.`,
    yaoling: `She is more than twice my age, and she took off her shoes on my first terrace and has not been able to find them since. I envy her more than I should like to say. She has outlived everyone, just as I have, and it has left her more curious, where it only left me tidy.`,
    xiuyin: `We are very happy together. I pour, and she looks at the tiles, and after about an hour she tells me that the ninth is a hair out. Then I tell her that I have always thought so. I believe that it is the most restful friendship I have. I could not swear that she knows we are having it.`,
    guwen: `He took my wrist before I had finished saying good morning, and told me that my pulse was a woman holding her breath. I have had eleven offers of marriage that paid me less attention. He prescribed rest. I asked how much, and he looked at me as if he might cry.`,
    xuanji: `She is what I might have been, if I had married, and buried him, and gone on buying good butter. When I am with her I hear myself being wise, and I stop. She never says anything. She moves the plate of peaches two inches nearer to me, and I tell her what is the matter.`,
    qinshuang: `She shouts at my waterfall. She believes that it started it. I asked her once to sit quietly with me for the length of a stick of incense, and she did, with her fists shut and her eyes watering, like a child holding its nose. I have seldom been paid a greater compliment.`,
    yingxue: `She will not sit with her back to the stair, so I have moved the bench. She has not remarked on it. She simply left me a brace of hares, cleaned, on the step, and the skins folded beside them. In her country, I am told, that is a sonnet.`,
    yanfeiyan: `He ate everything I put before him and then thanked the cook, the farmer and, I think, the bowl. He asked me how many my granaries hold and for how long. When I told him two winters, he shut his eyes for a moment. I have since made it three, and I sent him word of it.`,
    lengshuang: `She frightens my ministers, and I should like to tuck her in. She sat down on my best chair as though it had been made of thin ice, and asked whether it was permitted to have a second cake. I could be her great-grandmother, Sect Master. I gave her the plate.`,
    duguxue: `She asked me which of my terraces was the best for falling off. I thought it a threat, until I understood that she was offering to test them, for the children. She tested all of them. There are railings now on the thirtieth and the seventy-first, and she would not stay to be thanked.`,
    yanming: `She laughed so loudly that my lotuses shut. Then she got down on her knees with her sleeves rolled up and apologised to them, flower by flower, in that enormous whisper. She made me a new hook for the kettle. It has a tiny iron frog on it, and she has not said a word about the frog.`,
    tieshan: `He knocked twice on my pavilion before he would come in under the roof, and then he said, ‘Good beams.’ The carpenter who raised it has been dead for ninety years. I went down to the stone that evening and told him. I thought that he would like to hear it from a professional.`,
    fengling: `She has the worst manners in the Nine Provinces, and she has never once told a lie to make somebody feel small. I cannot say as much for a great many people with good ones. I keep a jug for her that does not match anything, since the others are so easily broken. She calls it ‘my jug’.`,
    meiying: `I know better than to believe a word of it. I also know that I have never seen her go past a hungry animal. She came up here once wearing my own face, to make me laugh, and I did not laugh. I thought, how tired she looks. The fox saw me think it, and took the face off at once.`,
    shuyao: `One wishes to speak softly to her, and one should not. She has had four hundred years of people speaking softly. I asked her what she thought of my curtains, and she said that they were hideous, if it pleased me. We have been great friends ever since. The curtains have gone.`,
    yanluo: `The children were not in the least afraid of him, and it alarmed him very much. One of them asked what the axe was for, and he told her, quite truthfully. She thought it over. Then she brought him her doll, which had been accused of something, and he heard the whole case.`,
    yemo: `*She straightens a spoon that was straight already.* She is vain, idle and extravagant. She has never picked up her own fan. When she laughs without meaning to, she looks round for whoever made that noise. I could go on, Sect Master. I had better not. The mist has already gone to look down the road.`,
    shenyi: `She apologised to me for my own doorstep, because she had been taught to notice dust. I said that I would rather have her company than her opinion, and she went so pink, and asked which one she had been giving me. I think about the people who raised her, and the water in my cup goes hard.`,
    qingmo: `She wishes to know things in order to write them down, and I wish to know them because I am nosy, and we recognised each other at once. She turned all my old almanacs the right way up. When she had gone I found she had written ‘Reliable, except about eggs’ inside the front cover.`,
    lingxiao: `I offered him a chair, and he asked me which one I would be needing. He has the best manners of any man I know, and he uses them as a wall. So I asked him to hold my wool. He held it for two hours, perfectly level, and he told me about his brother.`,
    moqing: `He tells me that my mist is very handsome. He cannot see it, and he will not have it that this makes a difference. He is one of the few people left who can say to me ‘Do you remember the winter that’, and I do. We are both apt to go on rather, when we have the chance.`,
    huaqing: `People call her cold, and they send her to me, as though we should have it in common. She is not cold. She has been stared at for three thousand years, and she is holding still until it stops. I put my back to her, and shelled some beans, and after a while she was telling me about a horse.`,
    xinglan: `She waits, now, before she answers one. There is a small gap, and in it you can see her deciding not to look. I think it is the bravest thing I have ever watched anybody do over a plate of cakes. She has never seen the sea either. We are both pretending not to have a plan.`,
    chiyue: `I had prepared myself for a monster. She sat on my floor, and picked the burrs out of my mist as though it were a dog, and told me a story about a goat. Then she asked me how many I had buried. I told her. She nodded, and said, ‘It’s a lot, for your age.’ Nobody had ever said that.`,
  },
};
