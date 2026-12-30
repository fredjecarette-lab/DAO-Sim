import type { TableGossip } from "./types";

export const GOSSIP_CHIYUE: TableGossip = {
  id: "chiyue",
  talks: [
    // ---------------------------------------------------------------- Xing Lan
    {
      id: "chiyue_g_cuckoo",
      about: ["xinglan"],
      line: "That Xing Lan’s written me nine letters about one cuckoo. It turned up on my mountain, she says, in her courtyard. Turned up! I put it there, boy. I had that bird up my sleeve for a week.",
      replies: [
        { say: "Why a cuckoo?", back: "I’d run out of mountains. And that girl can’t leave a thing unanswered, so I sent her something that shouts and doesn’t finish. Eat your nuts. Don’t look at me like that." },
        { say: "What do the letters say?", back: "‘Madam, your bird.’ Every one starts like that. Then it’s two pages on how she’s slept. I read them out to the exiles at supper. I skip the part where she’s funny. That part’s mine.", later: "She’s been feeding it! It’s as round as a bun. I hung out over the rim to have a look, and two wardens had to hold on to my ankles." },
      ],
    },
    {
      id: "chiyue_g_knee",
      about: ["xinglan"],
      when: { concord: "couple_xinglan_chiyue_1" },
      line: "You were there on that stair, so I’ll tell you, and you’ll take it to your grave. I didn’t sit down on the four hundred and twelfth step to be clever. My knee went. I was waiting for it to come back.",
      replies: [
        { say: "The whole Court thinks it was strategy.", back: "So does Xing Lan! She walked down five hundred and eighty-seven steps to me, counting out loud like a child with a purse. You think I’m going to tell her that it was a knee?" },
        { say: "And how’s the knee now?", back: "Goes every month, on that step, regular as rent. Funny thing. It’s sound as a bell on the four hundred and eleventh.", later: "The knee went again. Xing Lan had brought a cushion this time, with the number of the step sewn on it. I’m going to have to keep the knee, boy." },
      ],
    },
    {
      id: "chiyue_g_lily",
      about: ["xinglan"],
      when: { concord: "couple_xinglan_chiyue_2" },
      line: "One’s come up at the cairn! Sideways, but up. Xing Lan checked every bulb I planted that night, and she missed one because she was gawping at my hands. I saw her gawp. So I gave her something to gawp at and stuck it in wrong.",
      replies: [
        { say: "You did it on purpose?", back: "I’ve pulled down palaces, boy, and I never made one thing come up out of the ground before. It’s got a bud on it. I’ve threatened a crow over that bud." },
        { say: "Whose lily is it?", back: "We’ve a treaty. I water it on odd days, she has the even. There are more odd ones in a year. She signed before she’d counted. Her! I nearly kissed the paper.", later: "I put another one in upside down. I looked Xing Lan dead in the eye and patted the earth on top. That’s courting. Take notes." },
      ],
    },
    {
      id: "chiyue_g_purr",
      night: true,
      about: ["xinglan"],
      when: { lovers: true },
      line: "Xing Lan says I purr in my sleep. Purr! I’ve had a jade carver in my bed, and a dragon, and neither of them ever mentioned it. I’ve told my whole court. They went a bit quiet.",
      replies: [
        { say: "It’s more of a snore.", back: "You take that back. A snore’s what Marshal Tu does. This has been studied, boy, by a scholar. She lay awake for it." },
        { say: "It’s a lovely sound.", back: "You’re a liar, {name}, and so is she. I know what I sound like, I’ve started avalanches. But nobody ever lost a night’s sleep before to tell me something nice.", later: "‘Mountainous’, she calls it now. I woke up last night, and I lay there with my eyes shut. She was holding her breath till I’d taken mine." },
      ],
    },
    {
      id: "chiyue_g_slippers",
      about: ["chilian", "xinglan"],
      when: { concord: "kiss_xinglan_chiyue" },
      line: "Chi Lian had Xing Lan in for questioning. About me! She’d a list, and a hard chair. I only happened to be passing the door at the time, boy. I happened to pass it for the best part of an hour.",
      replies: [
        { say: "What did you hear?", back: "‘Will you stay.’ That was on my ember’s list. A person doesn’t get a question like that out of a book. I went off and shouted at a wall for a bit." },
        { say: "They saw your slippers.", back: "They did not. I was perfectly hidden. Which slippers? The gold ones? Oh, damn and blast. The gold ones have got bells on.", later: "I’ve bought quiet slippers. Felt. I wore them past Chi Lian’s door, and she said, ‘Come in, Grandmother,’ before I’d got halfway." },
      ],
    },
    {
      id: "chiyue_g_lineforty",
      about: ["xinglan"],
      when: { wed: "xinglan", concord: "couple_xinglan_chiyue_1" },
      line: "Line forty-three, boy. ‘Heaven’s Daughter is given in marriage.’ Only nobody gave her, did they? She walked up to you on her own two feet, and there was I at the front with a bag of walnuts.",
      replies: [
        { say: "Did you cry?", back: "A nut went down the wrong way. And Xing Lan looked round, right in the middle of it all, to see if I was laughing. So I laughed. I’d have laughed if it killed me." },
        { say: "Your line used to come first.", back: "Forty. Me dead, then her wed, three lines on. I sat there and counted them off on my fingers, and I was still eating. Best walnuts I ever had.", later: "Xing Lan sent me a slab of the cake with ‘forty-four’ iced on it. I asked her what’s on line forty-four. ‘You, washing up,’ she says." },
      ],
    },
    // ---------------------------------------------------------------- Chi Lian
    {
      id: "chiyue_g_bedtime",
      about: ["chilian"],
      when: { beat: "ch11_b6" },
      line: "All the time you were shut away turning immortal, I told Chi Lian bedtime stories. Three hundred years old, lying there with her arms folded. She said she was only guarding the door. She’d brought a pillow to guard it with.",
      replies: [
        { say: "Which one did she like best?", back: "The one with the ram and the wedding dress. She asked for it again in the voice she uses for ordering floggings. I pretended I’d forgotten the middle, so she had to do it with me.", later: "My ember’s been telling it herself, the ram and the wedding dress. I heard her at it with the pearl divers’ brats. She’s given the ram my voice!" },
        { say: "I heard one through the door.", back: "Did you? *She takes a long time over choosing a nut.* Then you’ll know the young man in it never came back down. That’s all right. I’ve changed the end since." },
      ],
    },
    {
      id: "chiyue_g_shoulder",
      about: ["chilian", "fengling"],
      when: { concord: "trio_chilian_fengling_chiyue" },
      line: "That night on the tiger skin, somebody slept on my shoulder. Chi Lian says it was Feng Ling. Well, Feng Ling was across my knees, snoring. And Feng Ling doesn’t dribble. I’ve a robe with a patch on it, boy, and it’s not been washed.",
      replies: [
        { say: "You ought to tell her.", back: "And have her never do it again? You’ve never kept a cat, have you? You sit still, and you look very hard at something else. I looked at a brazier until dawn." },
        { say: "I saw it too.", back: "Then you’re a witness! *She fills his cup to the brim.* What did it look like? From the front, I mean. I only had the top of her head.", later: "Chi Lian’s spotted that robe on its peg. ‘You haven’t had it washed,’ she says. I told her that the laundress was afraid of it. She let that go. She went a bit red." },
      ],
    },
    // ---------------------------------------------------------------- Leng Shuang
    {
      id: "chiyue_g_crab",
      about: ["chilian", "lengshuang"],
      when: { concord: "kiss_chilian_lengshuang" },
      line: "Nobody’s told me about Chi Lian and Leng Shuang. I got it from the bathwater! Three hundred years that spring’s been hot enough to peel a crab, and last week I put a foot in, and it was pleasant.",
      replies: [
        { say: "Do you approve of her?", back: "Leng Shuang wished me a good morning, looked me in the eye and had a scorch on her collar that nobody had mentioned to her. I’m delighted. I’ll be rude about it for a year or two, it’s expected." },
        { say: "Will you say something?", back: "I sent them a crab. On ice. My ember’s not speaking to me. The other one thanked me on behalf of Frostveil and asked if it was a metaphor.", later: "They’ve told me! They stood there in a row like two boys who’ve put a ball through a window. ‘What, HER?’ I said. Then I’d to go outside and blow my nose." },
      ],
    },
    {
      id: "chiyue_g_uncles",
      about: ["lengshuang"],
      line: "Leng Shuang stopped by my chair and asked me how long it takes. Just that, as if she wanted the time. Three uncles, that girl. I knew what she meant. I’ve more years at it than anyone alive, so I told her the truth.",
      replies: [
        { say: "What is the truth?", back: "They don’t go. You get used to laying them a place, that’s all. She stood there a while. Then she sat down and ate half a duck, so I think I said it right." },
        { say: "It can’t have been easy to ask.", back: "She’d been walking past me all week, working up to it. I’d had a stool put out since the second day. You don’t call a deer, boy. You just leave the gate.", later: "Leng Shuang came by again. She didn’t ask for anything this time. She’d brought her own stool, folding, with a crest on it, and we watched the rain." },
      ],
    },
    // ---------------------------------------------------------------- Ye Mo
    {
      id: "chiyue_g_cake",
      about: ["yemo"],
      line: "Ye Mo sends me a poisoned cake every New Year. Twelve hundred of them, I’ve had, and I’ve eaten the lot. One year she left out the poison. I was so worried about the pup that I sent down a doctor.",
      replies: [
        { say: "Was she ill?", back: "Worse. She was happy! Some lute player. It lasted her a month, and the next year’s cake took the glaze clean off the plate." },
        { say: "And what do you send her?", back: "The plate back, licked. That’s manners. Twelve hundred years we never said a civil word to one another, boy, and neither of us ever missed the post.", later: "This year’s cake had cherries in it. Cherries and nightshade. She’d cut them into little hearts and blamed the cook. She’s going soft, the pup. It was delicious." },
      ],
    },
    {
      id: "chiyue_g_hypothetical",
      about: ["yemo", "yunxi"],
      when: { concord: "couple_yunxi_yemo_1" },
      line: "The pup’s been up to see me for advice. Ye Mo! About courting! She wouldn’t say who. ‘A hypothetical person,’ she says, ‘with damp sleeves.’ And there she stood with a snail on her train.",
      replies: [
        { say: "What did you tell her?", back: "To shut up and carry something heavy for the woman. It’s all the advice I’ve got. It worked on a jade carver and it worked on a dragon. She went straight off and picked up a temple.", later: "She’s put the temple back. ‘The hypothetical person laughed at me,’ she says, and sat down on my floor, pleased as a dog with two tails." },
        { say: "It’s Yun Xi, of course.", back: "I know it’s Yun Xi! There’s nowhere else a person picks up a snail like that. I took it off for her, and she asked me quite sharply to be careful with it." },
      ],
    },
    // ---------------------------------------------------------------- Hua Qing, Feng Zhi, Xuan Ji
    {
      id: "chiyue_g_dumpling",
      about: ["huaqing", "fengzhi"],
      when: { concord: "trio_fengzhi_huaqing_chiyue" },
      line: "Hua Qing had never cheated in three thousand years, and then she slipped Feng Zhi that one white stone, and now there’s no holding her. I saw her lift a dumpling off an ambassador’s plate. With that face! He apologised to her for the gap.",
      replies: [
        { say: "That’s your influence.", back: "I should hope so! Poor little Hua, she used to look at a rule as if it were her mother. Now she looks at it like lunch.", later: "She gave the ambassador his dumpling back. There was a bite out of it. I couldn’t have done that better myself, and I told her so, and she filed it." },
        { say: "And has Feng Zhi reformed?", back: "Feng Zhi’s taught my game to the whole harbour, red stones and all. There’s a rule in it that I made up with my mouth full, and some old boy on the quay gives lectures on what I meant." },
      ],
    },
    {
      id: "chiyue_g_dark",
      about: ["huaqing", "xuanji"],
      when: { concord: "kiss_xuanji_huaqing" },
      line: "I put the sun out over the Citadel for a joke, and nobody came out to shout at me. So I went in. Hua Qing had Xuan Ji asleep in her lap, and she looks up at me and whispers, ‘Leave it off. It was in her eyes.’",
      replies: [
        { say: "And you left quietly?", back: "Backwards, down the stair, like a footman. I kept it dark for another hour. It seemed only polite.", later: "Lü’s put my hour of dark into the almanac, as a holiday, every year. He never asked me why. I’d no idea that man could blush." },
        { say: "Not a little jealous?", back: "Of that? I’m a nosy old woman, boy, and I’ve wanted somebody to get those shoes off little Hua since she was twenty. All it needed was a widow with a teapot." },
      ],
    },
    {
      id: "chiyue_g_bill",
      about: ["fengzhi"],
      line: "I sent Feng Zhi a goblet to say hello. You know, a flying one, with wine in it. It came back with a bill. ‘Import duty, one vessel, airborne.’ She’s twenty-seven! I laughed till I had to hold on to a pillar, and then I paid it.",
      replies: [
        { say: "How much was it?", back: "Four coppers. I sent her five to be awkward. She’s returned the fifth, and I’ve sent it down again. That copper’s seen more sky than I have." },
        { say: "Nobody else would dare.", back: "The last man who sent me a bill was an Immortal Monarch, and he’s a hill now. But she’d signed hers with her own name, no seal, no ‘We’. I’ve stuck it up over my bed.", later: "That copper’s come back again. Feng Zhi had wrapped it in a receipt, and in the receipt there was a boiled sweet. I’m not made of stone, boy." },
      ],
    },
    {
      id: "chiyue_g_dear",
      about: ["xuanji"],
      line: "Xuan Ji pushed a chair out with her foot and said, ‘Mm. Sit, dear, you’ll be tired.’ Dear! She’s two hundred and thirty! I was so furious that I stayed to supper.",
      replies: [
        { say: "Were you tired?", back: "I’d been tired for about nine hundred years, as it goes. Nobody had liked to bring it up." },
        { say: "What did you talk about?", back: "Husbands. She’s buried the one, and I’ve lost a couple of people that were near enough. You’d think it’d be the voice you’d miss. We both said boots, boy. Boots in the hall.", later: "I went back to Xuan Ji’s. She’d a chair out already, facing the door, the way I like it. And there was a pair of old boots by the step." },
      ],
    },
    // ---------------------------------------------------------------- Yun Xi, Feng Ling
    {
      id: "chiyue_g_mistfoot",
      about: ["yunxi"],
      line: "Yun Xi’s mist has taken against me. It’s been through my sleeves, it’s had two hairpins. So I told it what I did to the last fog that crossed me. I gave it the full voice. It sat down on my foot.",
      replies: [
        { say: "Is it still there?", back: "Look under the table. I’ve gone about all day with one cold foot, and I’ve not said a word to her. She’d only apologise, and then it’d have to get off.", later: "It’s brought a friend. One on each foot. I’m a hill, that’s what I am. I’m scenery." },
        { say: "What does Yun Xi say?", back: "‘It does not usually take to people.’ Stiff as a candle! Then I told her about General and the tax inspector’s trousers, and she laughed down her nose and said a word I’d only ever heard from drovers." },
      ],
    },
    {
      id: "chiyue_g_somewoman",
      about: ["fengling"],
      when: { concord: "duo_fengling_chiyue" },
      line: "Feng Ling’s telling her Ma’s story round the campfires again, about the goatherd who climbed the sky. I put her right on a few things. That was my mistake. I told her about General, and now it’s all about the goat.",
      replies: [
        { say: "And where are you in it?", back: "‘Some woman was with him.’ That’s me! Eleven days up a cliff with my bare hands, and it’s General they stand up and cheer for. He’d have liked that. He’d have eaten the banner." },
        { say: "Does it bother you?", back: "There were three people alive who knew that goat’s name. Now there are twelve banners of hard men who take their hats off to him. No, boy. It’s only that there’s a lot of smoke round a campfire.", later: "One of Feng Ling’s lancers has called his horse General. I went down to look it over. Nothing like him. It had manners." },
      ],
    },
    // ---------------------------------------------------------------- Cloudpeak
    {
      id: "chiyue_g_forty",
      about: ["qingxue"],
      line: "I told Su Qingxue again that her holy founder was a skinny boy who sold me dumplings and cried when it rained. She’s gone off to prove me wrong. Three days she’s been in that library. I’ve been sending in soup.",
      replies: [
        { say: "Will she find anything?", back: "She will. He wrote everything down, the little miser. ‘Tall woman, forty dumplings, paid with a tooth.’ It was a dragon’s! I was short of coin.", later: "Qingxue found the page. Forty dumplings. She put it down in front of me, and bowed, and she asked me what he was like when it rained." },
        { say: "Go easy on her.", back: "I do! I told her she stands like a flagpole, that’s all, and I told her why. Somebody hung something on that girl too young. Then I gave her a plum and went away." },
      ],
    },
    {
      id: "chiyue_g_gentian",
      about: ["yaoling"],
      line: "That little lingzhi, Yao Ling, can’t abide goats. One of them ate a gentian she was fond of. So I sat next to her for four days, boy, and never let on what I used to do for a living.",
      replies: [
        { say: "What happened on the fifth?", back: "I told her. She thought about it with her whole face. Then she said, ‘Did you ever say sorry to the grass?’ And I’ve not slept properly since.", later: "I said sorry to the grass. Don’t look at me like that. It was dark, there was nobody about, and it was a good thick patch." },
        { say: "It was only a gentian.", back: "You tell her that! There’s a little stone for it, with a ribbon. She took me to see. I took my hat off, and I hoped to Heaven I didn’t smell of anything." },
      ],
    },
    {
      id: "chiyue_g_radish",
      about: ["hanfeng", "yanfeiyan"],
      line: "Han Feng kept up with me till the fourth bell. Cup for cup! Nobody’s done that since I was on my second Monarch. Then he started to cry about a horse, and that set me off, and I never even met the horse.",
      replies: [
        { say: "So who won?", back: "The horse, I’d say. Radish, his name was. Nineteen years dead. We poured him the last two cups, and we both sat there and looked at them." },
        { say: "Who got you two home?", back: "Yan Feiyan. One under each arm, like a man bringing in the washing. He never said a word till he’d put us down, and then he said, ‘Eat this,’ and he had two buns in his armour.", later: "Yan Feiyan’s asked me when the next one is. He doesn’t want to drink. He wants to know how many buns." },
      ],
    },
    {
      id: "chiyue_g_earring",
      about: ["meiying"],
      line: "Mei Ying stole one of my earrings a month ago. She wears it. I wear the other one. Every time we pass each other we both touch an ear and say, ‘Mild for the time of year.’ I haven’t had this much fun since the dragon.",
      replies: [
        { say: "Why not ask for it back?", back: "And spoil it? She’s nine hundred, she’s nearly run out of people who’ll chase her. I chased her round the bathhouse the other night. In a towel! I’ve a stitch still." },
        { say: "Give her the pair.", back: "You can’t give that fox a thing. I left the other out on a sill with the window open, and she walked past it three times and told me that my latch was broken.", later: "She’s put the earring back. In my shoe. I was so insulted that I threw the other shoe at her, and she’s kept the shoe." },
      ],
    },
    {
      id: "chiyue_g_planks",
      about: ["tieshan"],
      line: "Tie Shan had a long look at my hole in the sky. Hands on his hips. I waited for it. They all say something, about doom, or glory. ‘You’ll want some planks for that,’ he says.",
      replies: [
        { say: "What did you say to that?", back: "I said it’s bigger than it looks. He said that they always are. Then he paced it out along the rim, and he’s got it down to four thousand planks and a tall ladder." },
        { say: "Would you let him mend it?", back: "No. It’s my hole. But they’ve prayed at it and cursed it and sent armies, and he’s the first one who ever thought I might be sitting in a draught.", later: "Tie Shan’s put me up a shelf instead, on the rim, by my chair. He says it’s a start. I’ve got a cup on it. I keep going to look at the cup." },
      ],
    },
    {
      id: "chiyue_g_howmany",
      about: ["yanluo"],
      line: "Yan Luo asked me how many I’ve killed. Very politely, with his pen out. I said I stopped counting at the second Monarch. He looked at me the way a cook looks at somebody salting the tea.",
      replies: [
        { say: "He keeps count, does he?", back: "Every head. What they were called, and what they’d had for breakfast. I went home, boy, and sat up till I’d got back thirty names. It’s a start.", later: "I’m on my second book for Yan Luo. There was a drummer called Little Ox, who whistled. I’d clean forgotten. ‘They do come back whistling,’ he says." },
        { say: "And how many is it?", back: "Fewer than the songs say, and more than I’d talk about over nuts. He didn’t push. He gave me an empty book, with the lines already ruled." },
      ],
    },
    {
      id: "chiyue_g_pulse",
      about: ["guwen"],
      line: "Gu Wen took my pulse. Everybody told him not to! He held on to my wrist for a good long while, and he went the colour of a candle, and he said, ‘Madam, it’s going backwards.’",
      replies: [
        { say: "Is that serious?", back: "It only does it in cold weather. He was back at dawn with a chair, a notebook and a flask of soup. He said he’d cleared his morning. I’ve never been so flattered." },
        { say: "Did he prescribe anything?", back: "Greens! Thirty thousand years, and I’m told greens. I ate one. I looked him in the eye the whole time I was chewing it.", later: "He still comes round for the wrist, does Gu Wen. He says it’s slowed down since I started eating at your table. I told him it’s the greens." },
      ],
    },
    {
      id: "chiyue_g_laugh",
      about: ["waner"],
      line: "Ye Wan’er wanted to learn my laugh. The big one, off the top of the stair. So I took her out on the cliff and we practised. She got it on the sixth try, boy, and a village moved.",
      replies: [
        { say: "Which village?", back: "Lower Reeds. They’d been meaning to go for years, there was a damp problem. She’s sent them a ham." },
        { say: "She’s got a laugh already.", back: "That’s what I told her! Mine’s for scaring armies. Hers is what comes out when you’ve got away with it. I wouldn’t know how. I never got away with a thing in my life.", later: "Wan’er let my own laugh off behind me in the pantry. I ducked! I did. You try meeting yourself round a corner with a jar of plums in your hand." },
      ],
    },
    {
      id: "chiyue_g_flag",
      about: ["luchen"],
      line: "Lu Chen asked me if it’s wrong to hit a lady. We were about to spar. I told him to let me know if he saw one. He looked behind me, boy. He really looked.",
      replies: [
        { say: "Did he ever hit you?", back: "He apologised first. By the time he’d got to the end of it I’d had his sword, his belt and his lunch off him. And he thanked me! I gave him back the lunch." },
        { say: "He’s a good lad.", back: "He’s just the sort they used to send up my stair with a flag. Clean ears and all. I’ve told him, if anybody ever hands him a flag, he’s to come and see me before he does a thing.", later: "Lu Chen came to see me. Somebody had handed him a flag. It was for the egg race. I held it for him, and I shouted, and he came fourth." },
      ],
    },
    {
      id: "chiyue_g_pickles",
      about: ["moqing"],
      when: { chapter: 11 },
      line: "Mo Qing had your star, boy, and no name to go with it. I had your name, and I’d not seen a sky with you in it for ten thousand years. So we sat down with a jar of pickles and put the two together.",
      replies: [
        { say: "What did he say?", back: "He asked me to say it again. So I said it, four or five times. {name}. And he pulled that rag off, and pointed straight up through my hole, and he didn’t even have to look for it." },
        { say: "It took you both long enough.", back: "Ha! I’d been shouting it at the wrong bit of sky. And there he was, looking right at you every night and wondering who you were. Eat something. You’ve gone quiet.", later: "We’ve made a habit of it, me and the star-man. Pickles, and then a look up. Mo Qing swears you’re brighter on days when you’ve had breakfast." },
      ],
    },
    {
      id: "chiyue_g_left",
      about: ["baizhan"],
      when: { beat: "ch11_b4" },
      line: "That day we fought Heaven’s golden puppets at the mouth of the wound, I’d Bai Zhan beside me. Six hours, boy, shoulder to shoulder, and he said one thing to me. ‘Left.’",
      replies: [
        { say: "And was it left?", back: "It was! A great shining fool with a lance. I’ve fought next to men who talked the whole way through. I buried most of them in the middle of a sentence." },
        { say: "From him, that’s a speech.", back: "So they tell me. I went to thank him, and we got it up to six words between us, and two of those were ‘soup’. I came away feeling I’d known him for years.", later: "I had Bai Zhan next to me at supper. ‘Right,’ he says. There was a wasp." },
      ],
    },
    {
      id: "chiyue_g_duster",
      about: ["sutang"],
      when: { beat: "ch12_b1" },
      line: "Su Tang found my book before I did, in that library up there. It’s eight shelves long. She’d got hold of a ladder from somewhere, and she called down to ask if I’d like a page read out while she was up.",
      replies: [
        { say: "Which page did you get?", back: "A wet afternoon. Nothing in it. General ate my hat, and my mother laughed. The Scribe had put ‘of no importance’ at the bottom, and Su Tang licked her thumb and rubbed that out." },
        { say: "Eight shelves! All of it you?", back: "And Heaven only ever used four pages! The rest had never been opened. That tea-girl took one look at it, boy, and went off to find a duster.", later: "Su Tang’s got that page by heart, the goat and the hat and my mother. She tells it to me sometimes while she pours. I’ve never asked her to." },
      ],
    },
    {
      id: "chiyue_g_wince",
      about: ["mingyue"],
      line: "I can’t tell a story with Ming Yue in the room. She winces! I’d got to the part where I ate that Monarch’s palace, and up goes her hand to her ear. ‘All right,’ I said. ‘Half of it.’",
      replies: [
        { say: "How much did you really eat?", back: "The east wing and a pantry. She nodded. In front of my own exiles! I’ve been struck down by the sky with more dignity." },
        { say: "Does she spoil them all?", back: "There’s one I tell about a funeral. It’s short, and there aren’t any jokes in it. She sat right through that with her eyes shut, and she never flinched, and afterwards she played me something.", later: "I tried Ming Yue with a story that had no lies in it anywhere. It took a whole pot of tea. You’ve got to go slowly, it’s like new boots." },
      ],
    },
    {
      id: "chiyue_g_hole",
      about: ["qinshuang"],
      line: "Qin Shuang told me she’d lost forty-one duels. She roared it at me like a girl owning up to a murder. So I said I’d lost one to the sky, with everybody watching. ‘BUT YOU MADE A HOLE IN IT,’ she says.",
      replies: [
        { say: "She’s right, you know.", back: "She is! Thirty thousand years they’ve called it the Fall. And along comes a brat with thunder in her hair and gets it the right way up in one go." },
        { say: "How are your ears?", back: "Ringing. I took her up on the rim, and we shouted into the void, turn about. I’ve been yelling down there for an age. It’s the first time it sounded as if we were winning.", later: "Qin Shuang’s written me a list. ‘THINGS WITH HOLES IN BECAUSE OF ME.’ There’s two gates on it, and a barn, and your kitchen ceiling." },
      ],
    },
    {
      id: "chiyue_g_notebook",
      night: true,
      about: ["shenlian"],
      line: "Shen Lian sat down by me with a notebook and asked what I’d picked up in thirty thousand years of beds. For medicine, she said. She wrote for an hour, {name}. Then she fanned herself with it.",
      replies: [
        { say: "What did you tell her?", back: "Get your socks off first, and laugh when it goes wrong. She’d worked out the rest by herself. Come here. You’re a slow learner, and I’ve got all night." },
        { say: "Am I in it?", back: "Page nine. No names. ‘A younger man, willing, improves with wine.’ She’s underlined ‘willing’. I think there’s a drawing, but she had her hand over it.", later: "That notebook of Shen Lian’s is going round. I’ve had a note from somebody with a query about page four. I’ve written back that it’s the left leg." },
      ],
    },
    {
      id: "chiyue_g_blanket",
      night: true,
      about: ["yemo", "chilian", "lengshuang"],
      when: { concord: "huddle" },
      line: "Ye Mo let slip at breakfast that you sleep with one hand open. I said, ‘The left.’ And it went quiet, {name}, and ten women looked very hard at their eggs, and it turned out we all knew.",
      replies: [
        { say: "Who spoke first?", back: "My ember. ‘He takes the pillow, too,’ says Chi Lian, and after that there was no stopping it. We let the eggs go cold. You don’t want to know. You came out of it well." },
        { say: "Was anything decided?", back: "You need feeding up, and a longer blanket. Leng Shuang took it all down. She put it to a vote.", later: "Your blanket’s finished. Look along the hem. Everybody’s done a piece of it, and you can tell which corner’s Chi Lian’s, because it’s singed." },
      ],
    },
  ],
  news: {
    conquest: [
      {
        line: "So you’ve got {realm} now! I watched it from the rim with my feet up. Lovely work. You hardly broke anything. In my day you couldn’t find your way home afterwards for the smoke.",
        replies: [
          { say: "I’d like people to live there.", back: "Hark at him! That’s what I should’ve said, about twenty thousand years ago, and to several people. Have a bun. You’ve earned it." },
          { say: "Any advice for a conqueror?", back: "Pay the cooks first and learn the midwife’s name. Never mind the generals. A general never let anybody in at the back door." },
        ],
      },
      {
        line: "I had an exile who came from {realm}. Four hundred years he’s been up here. I told him whose it is now, boy, and he didn’t say a thing. He went and got his good boots out.",
        replies: [
          { say: "Tell him he can go home.", back: "You tell him. He’s outside the door. He’s been out there since noon, holding the boots, trying to think how to ask you." },
          { say: "What was he exiled for?", back: "Whistling in front of a prince. He’s been practising it since. It’s filthy, that tune. When you hear it go past the window, you’ll know he’s off." },
        ],
      },
    ],
    arrival: [
      {
        line: "There’s a new face at your table! {who}, is it? I gave my usual welcome. I dropped a goblet of wine on the table from a great height and shouted ‘Drink!’ and there was hardly any screaming.",
        replies: [
          { say: "Did {who} drink it?", back: "Every drop, and held it out for more. That’s all I need to know about a person. The rest is just names and which side they part their hair." },
          { say: "You might try ‘hello’.", back: "I did try it, once. It was taken for a threat. A goblet’s clearer. Nobody ever asked me what I meant by a goblet." },
        ],
      },
      {
        line: "I’ve been having a look at {who}, now you’ve found another one. You do collect them, boy. I hid a coin under the new pillow for luck. Goatherds do that. It’s so you’ll dream of getting up.",
        replies: [
          { say: "Does it work?", back: "I had a copper under mine the night before I went up the cliff. So yes, in a way. You want to be careful with luck like that." },
          { say: "You old softie.", back: "Say that again, and I’ll have the coin back! It was a bad coin, anyway. It’s got a chip in it. I’d only been carrying it since the spring." },
        ],
      },
    ],
    wedding: [
      {
        line: "You’ve wed {who}! I danced till the floor gave out. No, it did, there’s a hole, ask the steward. And I kissed the bride, both cheeks, and told her that if you ever sulk, she’s to send for me.",
        replies: [
          { say: "I never sulk.", back: "You’re doing it now! It’s in the lip. She’ll have the pair of us laughing at you by midwinter. That’s what a wedding’s for, boy. It’s reinforcements." },
          { say: "Did you save me a dance?", back: "I looked for you. You were in the corner, gazing at her like a calf at a gate. I wasn’t going to get between that. You owe me one. I’ll collect." },
        ],
      },
      {
        line: "I gave {who} a present for the wedding. A key. She asked me what it opens. I said it’s a door at my end of the sky, with a bed in it and no questions, for any night you’re unbearable.",
        replies: [
          { say: "Has she needed it?", back: "She came up on the third night! She wasn’t cross at all. She wanted to know what you were like before you learned manners. We finished two jars." },
          { say: "Not a bit jealous, then?", back: "I had a pang while they did her hair. About so big. I looked at it, and I thought, well, there you are, you’re not dead yet. I was quite pleased with it." },
        ],
      },
    ],
    unwritten: [
      {
        line: "Did you see {who} tear loose of Heaven’s page? I heard it from up here! It’s like a sheet going, a good old sheet. I banged two pans together till the wardens begged me to stop.",
        replies: [
          { say: "I thought that was thunder.", back: "That was me! Thunder’s got no rhythm. I’d have you know I did the whole of ‘The Bandit’s Wedding’, with the twiddly part." },
          { say: "It’s braver than it looks.", back: "I know what it looks like, boy. I went off that same page with a rope round my waist, and I shook so hard that I dropped the rope. Go and be nice to {who}." },
        ],
      },
      {
        line: "I’ve had a plate put on my wall for {who}. I do it for everybody who tells Heaven where to put its pen. They’re only kitchen plates. They’ve a crack in every one, I see to that.",
        replies: [
          { say: "Why the crack?", back: "Because one with no crack in it hasn’t been used. *She raps the edge of the board.* And it’s easier to tell them apart in the dark, when you want to go along and say goodnight." },
          { say: "Is there one for me?", back: "Yours was the first one up. It’s in four pieces and I’ve stuck it back together so often it’s mostly glue. You’ve never been an easy plate." },
        ],
      },
    ],
    couple: [
      {
        line: "{who}! Well, it’s about time. I’d a jar of the good stuff riding on that. I said before the leaves came down, and Marshal Tu said they’d never, and he’s had to serve me breakfast in his dress uniform.",
        replies: [
          { say: "You bet on them?", back: "Somebody had to believe in it! They were tiptoeing round each other like two cats in a wet yard. I nearly went and knocked their heads together." },
          { say: "What gave them away?", back: "Bad manners. They’d stopped saying ‘after you’. When two people start pushing through a door together, boy, you want to go and air a blanket." },
        ],
      },
      {
        line: "I hear it’s {who} now. I walked in on the pair of them and said I was looking for a spoon. I’ve not lost my touch. I’d only been standing outside waiting for a good moment since supper.",
        replies: [
          { say: "That was a bad moment, surely.", back: "It was a wonderful moment. They sprang apart so fast that somebody’s sash came with somebody else. I got my spoon, and I’ve still got it. I’ll never give it back." },
          { say: "Does it make you miss someone?", back: "Three or four of them. It’s a good ache, that. It’s like a tooth that’s been a friend to you. Now pour. We’ll drink to the ones who are at it." },
        ],
      },
    ],
    office: [
      {
        line: "You’ve given {who} a seal to stamp things with. Good. I had ministers once. I gave them each a hat, and they were so busy with the hats that I got three hundred years of peace.",
        replies: [
          { say: "I expect some work, too.", back: "Then see that there’s supper on the desk by the second bell. Nobody ever turned traitor with a mouth full of noodles. {who} looks like a noodle person to me." },
          { say: "Was it a good choice?", back: "I’d have picked the same. Then I’d have lost at dice and picked again. You did it sober, so I should think it’ll last." },
        ],
      },
      {
        line: "I asked {who} for a favour today, what with the new office. Just to see. I wanted a law against pears. I got a straight look and ‘Put it in writing.’ Oh, you’ve chosen well there, boy.",
        replies: [
          { say: "Did you put it in writing?", back: "Nine words and a drawing. It’s gone in a tray. I’ve never been put in a tray before. I went back twice to visit it." },
          { say: "Leave the pears alone.", back: "They started it! You weren’t there. Soup, wine, and a custard. If you’d seen that custard, you’d have signed on the spot." },
        ],
      },
    ],
    realm: [
      {
        line: "{realm}! Stand up and let me look at you. Turn round. Ha! You’ve got the look, like a boy who’s grown out of his trousers in the night. Now sit down before you break something.",
        replies: [
          { say: "I broke a teapot already.", back: "I broke a river. I only wanted to wash my face! Keep your elbows in for a month, and don’t sneeze towards anything you’re fond of." },
          { say: "Is it the same as you recall?", back: "I did that one in a cave with a goat asleep on my feet. Nobody clapped. So I’m clapping now. *She does, slowly, with all her rings on.* There. That’s for the both of us." },
        ],
      },
      {
        line: "You’ve reached {realm}, and you’ve come here to play games with me. Not to your elders, not up a mountain to look noble at the sunset. I want you to know that I noticed that, boy.",
        replies: [
          { say: "The mountain had no nuts.", back: "And there it is! That’s wisdom. I’ve known Monarchs sit on a peak for a hundred years and never work that out. Hold out your hand." },
          { say: "I wanted to tell you first.", back: "Well. *She looks round for something to throw at him, and doesn’t.* That’s a dirty move in the middle of a game. I’ve forgotten whose go it is, and I had a plan." },
        ],
      },
    ],
    shadow: [
      {
        line: "I heard somebody came creeping round your walls with a knife, and that you’ve seen to it. Without me! I’d my sleeves rolled up. I’d a rolling pin. What am I supposed to do with it now, bake?",
        replies: [
          { say: "I’d enjoy a pie.", back: "You’ll get a pie, then. It’ll be a savage one. I’ll be thinking of his face the whole time I’m at the pastry." },
          { say: "I didn’t want you hurt.", back: "Me? I’ve had a sky fall on me! *She punches his arm, not at all lightly.* Nobody’s said that to me since my mother. Don’t do it without a warning." },
        ],
      },
      {
        line: "One less snake under the step, they tell me. I used to have dozens of the creatures after me, boy. I miss some of them. There was one who’d come every spring, and he always wiped his feet.",
        replies: [
          { say: "What became of him?", back: "I offered him soup. He does my accounts. He says that he’s only waiting for his chance, and he’s been saying it for six hundred years, bless him." },
          { say: "This one had no manners.", back: "They don’t teach them any more. All that black silk, and they’ll walk straight across a clean floor. You did right. I’d have done it for the floor." },
        ],
      },
    ],
    ruling: [
      {
        line: "They were talking about your ruling in my kitchen. My kitchen, boy, on the far side of a hole in the sky! Two exiles came to blows over it, and one of them’s only got the one arm.",
        replies: [
          { say: "Who came off better?", back: "The one with the arm. He was on your side. He says he’s waited two hundred years for somebody in a big chair to ask a stupid question and listen to the answer." },
          { say: "What would you have ruled?", back: "Oh, I’d have shouted, and eaten something, and sent everybody home with a goat. You’d be surprised how often that’s fair. There’s hardly anything a goat won’t settle." },
        ],
      },
      {
        line: "I’d a stool at the back of your hall today, with a scarf on my head. I wanted to see what you look like when you’re being a judge. You rub your ear. Did you know? Just before you’re kind.",
        replies: [
          { say: "I’ll have to stop that.", back: "Don’t you dare! There was a widow in the second row who’d spotted it as well. You put your hand up to that ear, and I saw her sit down." },
          { say: "Nobody recognised you?", back: "A little lad did. He looked at me very hard, and he said, ‘Are you a queen?’ I said no, I was his turn next. I gave him my nuts." },
        ],
      },
    ],
  },
  tables: {
    lost: [
      {
        line: "{who} thrashed you at {game}! It’s all over the rim. I’ve had it told to me four times, and I made them all do the voices. Come here. Sit. Did you at least bite somebody?",
        replies: [
          { say: "I lost with dignity.", back: "Oh, that’s dreadful. You poor boy. Next time turn the table over. You’ll still have lost, but they’ll have to look for the pieces." },
          { say: "Teach me something filthy.", back: "There’s my lad! Drop something. When they bend down, you’ve got a whole breath. Emperors have fallen to that. You’ve fallen to that, twice, tonight." },
        ],
      },
      {
        line: "I lost a fur hat because of you. I’d backed you over {who}, at {game}, against the Steward, and he’s wearing it now. It comes down over his nose. He looks like a mushroom with a grudge.",
        replies: [
          { say: "I’ll win it back for you.", back: "You’ll do no such thing. He’s so happy in it. What you’ll do is beat {who} next time, and I’ll put up something of his." },
          { say: "Never bet on me sober.", back: "I wasn’t! I’d had a jar. It’s the only way to bet on somebody you’re fond of, boy, or you start doing sums." },
        ],
      },
      {
        line: "So you lost to {who} and came straight on to me? With your {game} still bleeding? I don’t know if that’s brave or if you’ve been hit on the head. Either way, I’ve put more honey in your cup.",
        replies: [
          { say: "I heard you were easier.", back: "Easier! *She cracks every knuckle she has, one after another.* Drink your honey. Drink it slowly. It’s the last nice thing that’ll happen to you till moonrise." },
          { say: "I like the company here.", back: "Flattery. It’s good, though. Bring it a bit closer. I lost a war once, and I went round to see a friend after. Never regretted that. I regretted the war." },
        ],
      },
    ],
    won: [
      {
        line: "You beat {who} at {game}! Ha! That’s my boy! I stood up in the middle of supper and told the whole table, and then I had to explain to them what {game} was. I got it wrong. It sounded marvellous.",
        replies: [
          { say: "How did I win, in your version?", back: "There was a bear in it. You strangled it with your sash, and then you made your move. {who} wept. If anybody asks you, there was a bear." },
          { say: "It was close, honestly.", back: "Never say that! Not at home. Out there, yes, be modest, it’s good for trade. In here you flattened the poor dear and you walked off whistling." },
        ],
      },
      {
        line: "{who} lost to you at {game}, and I was told that you helped tidy the pieces away after. You great soft lump. That’s how you end up getting asked back, you know.",
        replies: [
          { say: "That was the plan.", back: "Was it? *She eyes him with new respect.* Thirty thousand years I’ve been kicking the board across the room. I wondered why I’m always the one who has to do the asking." },
          { say: "I’ll tidy yours up, too.", back: "You’ll not touch it. Half of those aren’t from this set. If you go picking up my pieces, you’ll find out things you’d rather not." },
        ],
      },
      {
        line: "I passed {who} just now, looking like a wet hen. ‘The boy win at {game}, did he?’ I said, and I got such a look! I gave a pat on the back and a sausage. It’s the best I can do on a staircase.",
        replies: [
          { say: "Did the sausage help?", back: "It always helps. I’ve ended two feuds and a siege with a sausage. You’ve got to have it on you, that’s all. People will go out without one." },
          { say: "I ought to have let {who} win.", back: "Don’t you insult people! If I ever find you’ve let me win, I’ll throw you off the rim, and I’ll go down after you so that I can say it again." },
        ],
      },
    ],
  },
  views: {
    linyue:
      "She put a jar of radishes in my lap and told me it was for my temper. My temper! I’ve flattened cities. I ate the radishes. I’d to go and find her after and ask if there were any more. She never even smiled, she’d just got a second jar ready behind her back. Watch that one.",
    waner:
      "That’s a girl who’s read about wickedness and wants to have a go. Bless her. She swept in to impress me and caught her sleeve on the door. I’ve had real villains to dinner, boy, and they were dull as ditches. Give me Wan’er and her burnt pot any night. She cries at the sad parts.",
    qingxue:
      "Such posture! I want to balance things on her. I pinched her cheek once, and the whole room iced over, and then she thanked me, because that’s how she was raised. I’ve been trying ever since to get her to be rude to me. She managed ‘Really, Senior’ last month. I nearly hugged her.",
    shenlian:
      "They threw her out for saying that a bed’s a good place to be well in. I could have told them that. She walks into a room as if she’s brought the fire with her. We compared lists of people who’ve called us shameless, and hers has got more elders on it. I was sick with envy.",
    ruoxi:
      "She doesn’t talk, she just turns up. I looked round on the rim one evening, and there was Bai Ruoxi, sitting on my wall, knitting something grey. ‘You looked cold,’ she said. That was all I got. It’s the ugliest stocking in the world, and it doesn’t match a thing, and you’ll have to kill me to get it off me.",
    qingcheng:
      "I don’t play cards with Qingcheng. She sits there counting what I’ve not said. I told her a great roaring lie about a dragon’s wedding, and she said, ‘That was a kind thing you did for him,’ and boy, I’d left that out! I’d buried it! Eats her noodles like a docker, mind. I trust her for that.",
    sutang:
      "Little thing, big ears. I was the girl who carried the milk in, once, so I know that trick. You stand by the wall with something in your hands, and great men tell you where the bodies are. I winked at her over the tray the first time we met. She winked back, and nobody else in that room noticed a thing.",
    luchen:
      "He bowed to me so low that he fell over. Then he bowed again from the floor, to be on the safe side. I’ve had whole armies salute me with less heart in it. He’s loud and he’s clean and he’d share his last bun with you. If anything happens to Lu Chen, I’m having the sky off its hinges.",
    hanfeng:
      "He’s the only man on this mountain who knows how to sit. You put him down on a step with a gourd, and it’s a place, you understand? You want to go and be there. He called me ‘old girl’ one night by mistake. He went white as a sheet. I’ve asked him to keep it up.",
    yunxi:
      "They’ve told her she’s a saint for a hundred years, and she’s been far too polite to argue. I had her up to my table and gave her a drumstick. She looked left and she looked right, and then she ate it with her hands. She’d a lovely greasy grin. That’s who lives in there. I set a place for that one.",
    mingyue:
      "She won’t get up before noon, and I say good for her. I’ve seen ten million mornings, and they’re mostly the same. She played for my exiles once, and big Hooves had to go and see to a gate. There wasn’t any gate. I’d put her songs in with my wine, if they’d keep.",
    huaqian:
      "I heard her come in, and nobody ever does, so we were both a bit put out. She’d been counting how many of us were asleep. I said, ‘Ninety-four. I’m always the odd one.’ She thought about it, and then she sat down by the door and said that I could shut my eyes for a bit. I did, too.",
    xiewuyou:
      "Clever as a cartload of foxes. He proved with a brush what I had to go and find out with my face. He asked me very politely what I’d have done differently, and I said, ‘Brought a cushion.’ He wrote it down! He can’t say no to supper, poor man. He looks at a second helping like a man being robbed.",
    chilian:
      "She’s got my nose and my temper, and she stands with her weight on her left foot, same as I do. Nobody taught her that. I wasn’t there. She’ll pick a fight with me over how long to boil an egg, and I go home and sit on my bed and I’m so happy, boy, that I could tear something.",
    zhaolinyu:
      "She tried to buy the hole. In the sky! For the view. She’d a drawing of it with tables. I said it’s not for sale, and she said that everything is. Then she looked up at it for a good long time. ‘No,’ she says. ‘I’d be robbing you.’ I like a girl who knows when to shut the purse.",
    liuqing:
      "I’ve known a lot of women who made a living out of being looked at. Liu Qing’s the only one I ever saw look back. She sized me up in one breath and poured me the cheap stuff, on purpose, and waited. I roared. She’s bought a cage bird again, did you hear? Opened the door and pretended to lose it.",
    baizhan:
      "He’s a wall, that one. I mean it kindly. I’ve been talked at by philosophers, and I’d swap the lot for an evening with Bai Zhan and a dog. He sewed a button back on for me. I’d not said that it was loose. He’s a tin of the things, and he found one that matched, off a coat older than your sect.",
    fengzhi:
      "A crown at nineteen and the whole harbour in her fist. She talks to me in the royal ‘We’, so I looked round for the others. She didn’t laugh, but her ear moved. She’s wound too tight. I’d like to get her up my mountain for a summer and have her chase something stupid through a stream.",
    yaoling:
      "She’s three hundred, and she’s got no shoes, and she tried to pay me for a melon with a violet. I took it. Best price I’ve had for a melon. She asks things that’d get anybody else thrown out of a window. ‘Are you old like a stone or old like a story?’ I’ve been turning that over for weeks.",
    xiuyin:
      "She hid behind a post when I came in. So I hid behind the other one. We were there until the tea went cold! Then she put her head round and asked me, in a voice like a mouse in a drawer, if I knew that my floor was crooked. She was right. I’d been rolling out of bed for an age.",
    guwen:
      "He sews people up and scolds them while he does it. That’s the right way. I’ve had holy men do it with chanting, and it takes twice as long and it itches. He’ll never say he’s fond of you. He’ll only tell you that you’re an idiot and that he’s coming back tomorrow. I had a grandmother like that.",
    xuanji:
      "She’s a slow one. I throw everything I’ve got at her, thunder, filthy stories, all of it, and she says ‘Mm’, and I hear myself, and I start again quieter. How does she do that? She’s buried what I’ve buried and she still puts out the good cups. I kick things. I’d sooner have learned her way.",
    qinshuang:
      "There’s a girl I don’t have to turn my good ear to. She came up to my throne and shouted ‘ARE YOU HER?’ and I shouted back ‘WHO’S ASKING?’ and it went on from there. The bats left. She’s got a good heart, and no idea where she’s put her feet. I was just the same. I’ve still no idea where I’ve put mine.",
    yingxue:
      "She’s an animal, and I say that as one who prefers them. She smelled my hand before she’d shake it. ‘Goat,’ she says. After thirty thousand years and I don’t know how many baths! I had to go and look out of a window. She’s welcome to every cushion that I own. She’s taken six, so I think she knows.",
    yanfeiyan:
      "I’ve no use for generals as a rule, I’ve eaten better things off a boot. But Yan Feiyan counted the spoons at my table, to be sure that there was one each. And he stood till the last of my exiles had sat down. I had him put next to me. He’d put half his dinner in his sleeve.",
    lengshuang:
      "She holds herself like a full jug. One bump, and it’ll all come out. So I don’t bump her. I tell her very bad jokes, and she tells me gravely that she’s understood them. Three days later I get a note: ‘We have now laughed.’ I’ve kept it in the Vault, boy, next to the dragon’s ring.",
    duguxue:
      "She came all the way up my stair to challenge me, and I had my tea in my hand, so I used the cup. She hit the wall, and she got up beaming, with blood in her teeth. ‘AGAIN!’ I could have wept. Nobody’s wanted to fight me just for fun since I was young. I’ve drunk left-handed ever since, to be ready.",
    yanming:
      "Arms like a ship, and a mouth on her that’d take the skin off paint. She mended my big ladle, and she had a word with it first about pulling itself together. We know all the same songs, only she’s got a verse about a miller that I’d never heard. I made her sing it till I had it. I’ll teach you, when you’re older.",
    tieshan:
      "There’s a man who should have been born a barn. You feel drier just standing next to him. My exiles are a skittish lot, and he sat down on the floor among them, very slowly, so nobody would mind, and he let the old ones plait his beard. He’d ribbons in it. He wore them home.",
    fengling:
      "She walked in as if she’d come to rob the place, looked at my feast, and robbed it. I thought, oh, there I am, there I am at thirty-five! She sleeps with her back to the wall. I had the wardens move her a bed where there’s wall on three sides, and I told her that it was the only one left.",
    meiying:
      "One tail, and she struts as if she’d the full nine behind her, and boy, it’s the strut that counts. I could see what she was from across the room. I said so, and she bared her teeth at me, and then she was in my kitchen till dawn learning how I do the livers. She ate them off the pan. She’s family, that sort.",
    shuyao:
      "She came to bow to me, all in white, and said, ‘This one is honoured.’ I said, ‘This one what?’ I had to have it explained. I don’t like it. She’s got a name. So I use it, loud, every time I see her across a yard. SHU YAO! She jumps. And then she comes over so quickly that she nearly touches the ground.",
    yanluo:
      "He takes his hat off when he talks about them. The dead, I mean. I noticed that. He’s got a smile like a trapdoor, and he can’t help it. The children run off, and he picks up whatever they’ve dropped and leaves it on the wall for them. I told him he can practise the smile on me. He’s getting it. It’s slow work.",
    yemo:
      "My pup. Don’t you tell her I call her that in front of people. She came up through the sky to me with no shoes and a face like a drawn knife, and I gave her a clever remark, and I’ve been sorry for twelve hundred years. She sits so prettily now. I look at her sometimes, and all I can see is the feet.",
    shenyi:
      "They sent that girl to judge people, and she’s ended up judging the judges. Ha! She turned up at the very stroke of the hour, and I said nobody’s ever come to my table on time before, and she said, ‘Then it has always started late.’ She’d wet boots on. Red ones. I didn’t say a word. I moved her nearer the fire.",
    qingmo:
      "She’s got me down in the Annals as ‘a disturbance’. I went to complain. I wanted ‘catastrophe’, at least! We had it out over a whole night, and she offered me ‘prolonged’. She’s hiding a novel in that archive, you know, in a box marked with something about drains. I sat on it. It creaked like a love scene.",
    lingxiao:
      "Marched for the other side for a hundred and fifty years, and he came to tell me so before I could hear it from anybody else. Standing up straight, waiting to be hit. So I gave him an apron. He peeled two hundredweight of radishes without a word and lined them up by height. I’ve let worse men off for less.",
    moqing:
      "I like a man who knows how to be sorry. Most of them make a speech. He brings a chair over, and sits a bit further off than he needs to, and waits to be told. He’s dreadful at weather, did you know? He promised me sun, and we sat there, him in his blindfold and me in my best red, getting soaked. Very peaceful.",
    huaqing:
      "Little Hua! She was twenty when I first saw her, holding up a hat that would have killed a mule. Everybody else saw an Empress. She’s frightfully dry. You think she hasn’t noticed your joke, and then a week later there’s a form to fill in, and the form’s the funniest thing you ever read. I’ve got them all.",
    xinglan:
      "That child lives in a tower full of books about me and she still writes to ask me what I meant. Nobody asks! They tell me. She’s cheeky, she can’t finish a sentence, and she sent me a drawing of my own mountain with corrections on it. I sharpen a pen for her. I haven’t sharpened a pen in four hundred years.",
  },
};
