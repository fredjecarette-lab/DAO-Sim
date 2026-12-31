import type { TableGossip } from "./types";

export const GOSSIP_XINGLAN: TableGossip = {
  id: "xinglan",
  talks: [
    // ---------------------------------------------------------------- Chi Yue
    {
      id: "xinglan_g_cuckoo",
      about: ["chiyue"],
      line: "The mountain Chi Yue threw at me has a cuckoo in it now. I’ve written to complain. It’s my ninth letter this month, and I notice I put on my good sleeves to write it.",
      replies: [
        { say: "What has the cuckoo done?", back: "It goes off at the fourth watch. One note, and then it forgets the second, and I lie there waiting for the second! I’ve started to think she trained it.", later: "The cuckoo managed both notes last night. I sat up and clapped. Then I told her so in a letter, as evidence, and it came to two pages." },
        { say: "Why the good sleeves?", back: "For the ink. One gets a better line when the... I’m going to look at that wall for a moment, Sect Master. It’s a very nice wall. It’s your move." },
        { say: "Does she ever answer?", back: "Once. An empty goblet came down with a scrap in it that said ‘Feed it.’ That isn’t an apology! I have fed it, obviously. I dig the worms myself.", later: "I’ve had another goblet. ‘It’s fat now,’ it says. She must have looked. She must have leaned right out of the sky and looked." },
      ],
    },
    {
      id: "xinglan_g_counting",
      about: ["chiyue"],
      when: { concord: "couple_xinglan_chiyue_1" },
      line: "Here’s what I left out about that day on the stair. I counted, all the way down to her. Out loud. She heard every number, and now she says ‘five hundred and eighty-seven’ at me across crowded rooms.",
      replies: [
        { say: "Why count at all?", back: "Because if I’d stopped, I’d have had to think about where I was going! Numbers are very good for that. You get all the way there and you haven’t admitted a thing.", later: "I went down the stair last night without counting. It was only to post a letter. I was humming by the first landing, and Rou has asked if I’m unwell." },
        { say: "She’s fond of you, I think.", back: "Noted. I mean, do you? On what evidence? Go through it in order, please, and don’t leave anything out because you think I must already know." },
      ],
    },
    {
      id: "xinglan_g_lily",
      about: ["chiyue"],
      when: { concord: "couple_xinglan_chiyue_2" },
      line: "One of the lilies has come up at the cairn. Sideways, a yard from where we put it, looking furious. Chi Yue says that one’s hers. I corrected every bulb in the row, Sect Master, and I know exactly which one I missed.",
      replies: [
        { say: "You missed it on purpose.", back: "I was looking at her hands. She digs like someone who’s had goats. I lost count of the bulbs, I’ve never lost count of anything, and you’re not to tell her.", later: "She’s worked it out about the bulb. She didn’t say a word. She planted another one upside down, very slowly, looking straight at me." },
        { say: "So whose lily is it?", back: "We share it. She waters it on the odd days of the month and I do the even ones. There are more odd days in a year than even. I noticed that after I’d signed." },
      ],
    },
    {
      id: "xinglan_g_purr",
      night: true,
      about: ["chiyue"],
      when: { lovers: true },
      line: "Chi Yue snores, {name}. I’m reporting it to you because I can’t publish. It goes up, and it stops, and you think that’s thirty thousand years over with, and then it comes down like a cart of gravel.",
      replies: [
        { say: "And what do you do?", back: "I hold my own breath until hers comes back. Nineteen is the longest it’s ever been. I’m never asleep before twenty, just in case. It’s silly. I’d miss it dreadfully." },
        { say: "Have you told her?", back: "I told her that she purrs. She was so pleased! She’s told her whole court, and now when I go up there the old exiles look at me with such sympathy.", later: "She wants to know what kind of purr. I said ‘mountainous’. She’s asked one of the exiles whether that can be embroidered." },
      ],
    },
    // ---------------------------------------------------------------- Hua Qing
    {
      id: "xinglan_g_chin",
      about: ["huaqing"],
      when: { concord: "bath_huaqing_xinglan" },
      line: "I told Hua Qing in that gold pool that I’d copied her chin for five hundred years. Well, she’s started copying it back. She did me at dinner, with the hands and everything, and Grand Chancellor Lü bowed to the wrong one of us.",
      replies: [
        { say: "Which of you does it better?", back: "She does! She’s had three thousand years of being stared at. But I caught her doing my little gasp by accident, over the soup, and she turned quite pink and blamed the pepper.", later: "The Empress has asked for her chin back. In writing, with a seal. I’ve returned it, and I’m keeping the pause before she answers." },
        { say: "What did Lü want?", back: "He asked if I’d any objection to the duck tax. I said, in the voice, ‘We shall consider it,’ and he thanked me and went away. There’s a duck tax now, Sect Master. I think it’s mine." },
      ],
    },
    {
      id: "xinglan_g_drafts",
      about: ["huaqing"],
      line: "Three hundred years ago Hua Qing asked me what I thought. Nobody ever had. I said I’d get back to her. There’s a drawer in my tower with sixty-one drafts of the answer in it, and most of them begin with ‘Well’.",
      replies: [
        { say: "Read me one of them.", back: "Draft nine. ‘Well, Majesty, in my opinion the comet is too fat.’ That’s all of it. I’d been asked for the first time in my life, and that was what I had!", later: "I found draft thirty. It opens with ‘How dare you’. I’d been crying, you can see it on the paper. I liked being asked so much that it made me cross." },
        { say: "What was the question, exactly?", back: "‘Never mind what is written, child. What do you think?’ I looked behind me to see who was standing there. There was only a curtain." },
        { say: "Is she worth sixty-one drafts?", back: "She sends her own cloak up to my tower on cold nights and says that it’s surplus. It has her name sewn in it, Sect Master. Yes. She’s worth the drawer." },
      ],
    },
    // ---------------------------------------------------------------- Xuan Ji
    {
      id: "xinglan_g_mint",
      about: ["xuanji"],
      when: { concord: "duo_xuanji_xinglan" },
      line: "The stills in the old ink-room never went back to normal after Xuan Ji. She only brewed in them for a day! Now all the Court’s ink smells of mint. We posted a mandate for drizzle last week, and a farmer wrote to thank us.",
      replies: [
        { say: "Did you scold her?", back: "I tried. I’d three points and a precedent. She said ‘Mm’, and asked if I’d had breakfast. You can’t be outraged at ‘Mm’, Sect Master, there’s nothing to get hold of." },
        { say: "You slept on her shoulder, I recall.", back: "In the middle of a sentence about comets. I’ve asked her how the sentence ended, and she says I patted her on the nose and told her that I’d written it down.", later: "I finished that sentence about the comets. I went down to the springs specially. She’d kept my place, she said, and she had. She knew the very word." },
      ],
    },
    {
      id: "xinglan_g_pour",
      about: ["xuanji"],
      line: "I counted Xuan Ji at supper. She poured forty-three cups and drank none, and nobody noticed, because she’s so good at it! So I got up and poured her one. She looked at me as if I’d set light to the curtains.",
      replies: [
        { say: "What did she do with it?", back: "She held it in both hands until it had gone cold. Then she drank it and said that it was the best cup she’d had all year. I’d forgotten to put any leaves in.", later: "I’ve poured for Xuan Ji again, with leaves this time. She says she preferred the first one. She’s got it into her head that it was a delicate blend." },
        { say: "I’ll pour for her tonight.", back: "Will you? Fill it to the second ring, and don’t say anything wise. I said something wise, and she very nearly handed it back." },
      ],
    },
    // ---------------------------------------------------------------- Yun Xi
    {
      id: "xinglan_g_mist",
      about: ["yunxi", "xuanji"],
      when: { concord: "trio_yunxi_xuanji_xinglan" },
      line: "Ever since that night on the velvet couch, Yun Xi’s mist turns up at my tower whenever there are meteors. It draws the curtain and puts out the lamp. Yesterday I wasn’t even tired, I was reading! It took the book.",
      replies: [
        { say: "Did you get it back?", back: "This morning, with a lotus petal at my page. But the last chapter was damp, Sect Master. It had read ahead. I’m trying very hard not to ask it how things turn out." },
        { say: "But do you sleep now?", back: "Four meteor nights out of five. I used to lie there listening for whoever was coming up the stair. Now I think, well, the mist will get him, and that’s the last thing I think.", later: "I slept through the biggest shower in forty years. Xuan Ji and Yun Xi both sent to ask if I was ill. I was asleep! I’ve framed the empty chart." },
      ],
    },
    {
      id: "xinglan_g_stockings",
      about: ["yunxi"],
      line: "I’ve worked out why I’m jealous of Yun Xi. I watched her tell a whole ferry off for wearing wet stockings, and they loved it. People only bow to me. In five hundred years I’ve never once sent anybody home to change.",
      replies: [
        { say: "Go on, try it on me.", back: "Your collar’s crooked. Go and put it straight! *She claps both hands over her mouth.* Oh, that was lovely. Do something else wrong.", later: "Your cuff’s come undone, Sect Master. I’m not going to say anything. I’m only sitting here enjoying the fact that I could." },
        { say: "Perhaps she envies your quiet.", back: "She asked me if towers are restful! She’d a child hanging off each hand and somebody’s goose under her arm, and she meant it. I’ve offered to swap for a week. We’d both cry by noon." },
      ],
    },
    // ---------------------------------------------------------------- Chi Lian
    {
      id: "xinglan_g_scorch",
      about: ["chilian"],
      line: "Chi Lian came to supper in my tower and sat on the southern sky. It’s a chart, it’s silk, it’s eight hundred years old. There’s a scorch on it now, next to the Weaver. And do you know, I checked, and there IS a star there.",
      replies: [
        { say: "Did you tell her?", back: "I told her it was a discovery. She was so pleased with herself that she’s offered to come back and sit on the rest.", later: "We’ve done the northern sky, Chi Lian and I. She found a comet and ruined a tablecloth. I had to lie down on the floor, I was laughing so much." },
        { say: "Was she sorry?", back: "She sent rubies, in a bucket, without a note. Then she hung about on the stair until I came out and said it was all right. I think the bucket was the note." },
      ],
    },
    {
      id: "xinglan_g_intentions",
      about: ["chilian", "chiyue"],
      when: { concord: "kiss_xinglan_chiyue" },
      line: "Chi Lian has asked me what my intentions are towards her grandmother. Formally! She’d brought a chair and a list. Chi Yue is thirty thousand years old, Sect Master, and I could see her slippers under the door the whole time.",
      replies: [
        { say: "What did you answer?", back: "That I intended to be surprised. Chi Lian looked at me for a very long time. Then she said that would do, and set fire to the list, and the slippers went away on tiptoe." },
        { say: "What was on the list?", back: "‘Can you cook. Do you gamble. Will you stay.’ She’d underlined the last one so hard that it had gone through the paper.", later: "I went back to Chi Lian with a proper answer to the last one. She said she’d forgotten she ever asked. She had the list in her sleeve." },
      ],
    },
    // ---------------------------------------------------------------- Feng Zhi
    {
      id: "xinglan_g_nonsense",
      about: ["fengzhi"],
      when: { concord: "duo_fengzhi_xinglan" },
      line: "Feng Zhi and I still play every new moon. She opens with nonsense, I answer with worse nonsense. Last time we’d got in so deep that Stewardess Ling put down her ledger, leaned over, moved one stone and won.",
      replies: [
        { say: "What did Ling win?", back: "An afternoon off. She stood in the corridor with it, Sect Master. She’d no idea where to put it. In the end she came back in and asked if she could watch." },
        { say: "And between the two of you?", back: "She’s ahead by three games. She tells the envoys that it’s eight. But there’s a line about me in her own ledger that says ‘not to be priced’, so I let her have the other five.", later: "I’ve won one! She’s proclaimed it a fraud, in the public square, with trumpets. Then she sent me the proclamation in a very pretty frame." },
      ],
    },
    {
      id: "xinglan_g_lighthouse",
      about: ["fengzhi"],
      line: "Feng Zhi wants to know what I charge for a forecast. I said nothing at all. She wrote back, ‘Nothing is not a price.’ We’ve been at it for seven letters, and yesterday she offered me a lighthouse.",
      replies: [
        { say: "Take the lighthouse.", back: "I’m tempted! A tower with a lamp in it, Sect Master, and the lamp is there so that people can go safely past. I’ve only ever had the other kind.", later: "I’ve borrowed the lighthouse for one night. A boat went by, and didn’t stop, and nobody looked up. I can’t tell you how nice it was." },
        { say: "What does she want forecast?", back: "Whether it’ll rain on her review of the fleet. That’s all! I told her to look out of the window. She says that windows aren’t binding." },
      ],
    },
    // ---------------------------------------------------------------- Leng Shuang
    {
      id: "xinglan_g_drafted",
      about: ["lengshuang"],
      line: "I sent Leng Shuang a chart of her winter sky, and she’s sent me a letter marked ‘draft’. With a covering letter. That was marked ‘draft’ as well! I’ve never seen so many good sentences with a line through them.",
      replies: [
        { say: "What was under the lines?", back: "I held it up to a candle. ‘Thank you.’ Then she’d tried ‘adequate’, and ‘correct’, and one word she’d blotted out completely. I think it was ‘pretty’. I’m nearly sure." },
        { say: "Send her a draft back.", back: "I did! I left in all my mistakes to keep her company. It came home with one of them ringed in blue, and beside it, very small, ‘We liked this.’", later: "I’ve been making mistakes for Leng Shuang on purpose, and she’s noticed. The last letter came back with the best one marked ‘insincere’." },
      ],
    },
    {
      id: "xinglan_g_slip",
      about: ["lengshuang", "fengling", "yemo"],
      when: { concord: "banquet" },
      line: "You missed the best thing at the banquet. Leng Shuang had four remarks written on a slip up her sleeve, and she’d used them all by the soup. So she went back to the top and started again. Nobody noticed but me.",
      replies: [
        { say: "What were the four remarks?", back: "‘The fish is fresh. We slept well. That is a strong colour. How are your borders?’ Feng Ling answered that last one twice, and the answers didn’t match at all." },
        { say: "Did you rescue her?", back: "I slid her one of mine, and she read it out without looking. So that’s how the Snow Queen came to ask Ye Mo if she’d ever kept a frog. And Ye Mo said yes!", later: "Leng Shuang wants more of my questions. She’s ordered a dozen. She tried ‘do you like moss’ on her ministers, and she says they talked for an hour." },
      ],
    },
    // ---------------------------------------------------------------- Feng Ling
    {
      id: "xinglan_g_horror",
      about: ["fengling"],
      line: "Feng Ling wrote to me for her fortune. She spells it ‘horror scope’. I had my brush out to correct it, and then I sat there and thought about every one I’ve ever cast, and I believe she’s right.",
      replies: [
        { say: "So what did you send her?", back: "I don’t cast them any more, so I drew her a horse. She wrote back ‘THATS MORE LIKE IT’ and nailed it up in her tent. I’ve had temples treat my work with less respect." },
        { say: "You never cast mine.", back: "There’s nothing to cast! You’re a hole in the chart, in the shape of a man. I went round the edges once. They’re quite good edges.", later: "I went over your edges again, on the chart. For accuracy! There’s a part on the left that’s either a mountain range or your elbow." },
      ],
    },
    // ---------------------------------------------------------------- Ye Mo
    {
      id: "xinglan_g_foot",
      about: ["yemo"],
      line: "Ye Mo asked if I could foresee her being bored. I said no, I’d only ever seen her pretending. The whole room stopped breathing. Then she had my chair picked up, with me on it, and set down next to hers.",
      replies: [
        { say: "How do you know she’s pretending?", back: "Her left foot taps when she’s interested. Don’t tell her! She’d stop it, and it’s the most truthful foot in the Nine Provinces.", later: "The foot tapped right through Minister Gao’s speech on gutters. Ye Mo was yawning beautifully the whole time. I nearly bit through my sleeve." },
        { say: "What did you two talk about?", back: "Buttons. For an hour and a half! She can tell you what one’s made of by the sound it makes on a table. I never said a single clever thing, and I went home as happy as if I’d been to sea." },
      ],
    },
    {
      id: "xinglan_g_fog",
      about: ["yunxi", "yemo"],
      when: { concord: "kiss_yunxi_yemo" },
      line: "There’s been fog outside Ye Mo’s bedroom for three nights. Underground, Sect Master. In a corridor. Weather doesn’t go down stairs! I’m an astronomer, people keep asking me to explain it, and I keep saying ‘hm’.",
      replies: [
        { say: "It’s Yun Xi’s mist.", back: "I know it is! It had combed itself. I’ve written ‘unexplained’ in the log, because if I write what I think, the log goes to six people and one of them is Yun Xi." },
        { say: "Should we say something?", back: "Certainly not. I walked past it and said good evening, that’s all, and it went pink from one end of the corridor to the other. I didn’t know it could.", later: "The fog’s been let in. It isn’t in the corridor any more, anyway, and there’s a line of light under Ye Mo’s door until all hours." },
      ],
    },
    // ---------------------------------------------------------------- Cloudpeak
    {
      id: "xinglan_g_bluff",
      about: ["moqing", "duguxue"],
      when: { arc: "b_under_the_blindfold" },
      line: "Dugu Xue is going to beat Old Mo at blind Go, and it’s my doing. He smiles on the left when he’s bluffing. He wore that blindfold so long, Mo Qing, that it never crossed his mind other people could see.",
      replies: [
        { say: "You sold out your own teacher?", back: "For a plum. I’ve known since I was seven, and I’d been saving it for something really worth having. It was an extremely good plum.", later: "She’s won! Old Mo came to tell me himself. He was smiling on both sides, so I suppose that one was real." },
        { say: "Does he suspect anything?", back: "He thinks it’s her footwork. He told me so, very gravely, sitting down, at a table. I said yes, footwork, and then I had to go and stand in a cupboard." },
      ],
    },
    {
      id: "xinglan_g_whose",
      about: ["qingmo"],
      when: { arc: "b_letter_from_next_spring" },
      line: "The lacquered box on your desk is full again. You’re not to read the top letter. It’s only spelling! Qing Mo corrected a word of mine, and I answered her in the margin, and it stopped being about spelling.",
      replies: [
        { say: "Which word was it?", back: "‘Yours.’ At the end, where you put your name. I’d left the name off, I was in a hurry. She put a ring round it and wrote, ‘Whose?’", later: "I’ve answered Qing Mo’s ‘whose’. It took me four days, and it’s one word long. She’s entered it in the Annals, under weather." },
        { say: "I’ve read it already.", back: "You haven’t! What did you... *She leans across and inspects his face.* No. You’d have gone a different colour. Qing Mo went a different colour." },
      ],
    },
    {
      id: "xinglan_g_lotus",
      night: true,
      about: ["qingmo"],
      when: { joint: "the_unwritten_page" },
      line: "The lotus Qing Mo drew on my collarbone took four days to wash off. I wore a high collar to court, {name}. In the hottest week of the year. Rou asked if I’d a chill, and I said yes, and she fanned me.",
      replies: [
        { say: "Soap would have done it.", back: "I did use soap. I used it on the other side.", later: "Qing Mo’s found out about the soap. She said, ‘Strictly speaking, that is preservation,’ and then she walked into the door frame." },
        { say: "Only four days?", back: "I told Qing Mo it was inferior ink. She’s been grinding a new batch all week with her sleeves tied back, and she can’t look at either of us. I think we’re in trouble." },
      ],
    },
    {
      id: "xinglan_g_ears",
      about: ["luchen"],
      line: "Lu Chen asked me what was written about him, and then he put his hands over his ears before I could speak. So we just stood there. After a while he shouted, ‘IS IT GOOD?’ And I nodded.",
      replies: [
        { say: "Was it good?", back: "No. It was a horrid, mean little page, and he hasn’t lived one word of it. So I nodded. I think it’s the truest forecast I ever gave." },
        { say: "Everyone must have heard that.", back: "The laundry aunties did. They’ve decided that he was asking about a bride, and they measured him for a robe while he was pegging out their sheets.", later: "Lu Chen’s robe is finished. It’s red. He’s wearing it to sword drill, and he told me that he’s never known so many people smile at him." },
      ],
    },
    {
      id: "xinglan_g_window",
      about: ["huaqian"],
      line: "Hua Qian brought back a book I’d lent her. Through the window, at the third watch, at the top of my tower, with a cat inside her coat. I said there were stairs. She said, ‘I know. You need two more guards on them.’",
      replies: [
        { say: "Was she right?", back: "Quite right. So I asked her to be one, and she looked at me as if I’d proposed. She does the sixth and the sixteenth. She’ll never say she’s been. I just find the cat.", later: "Hua Qian’s cat has been in my chair since Hua Qian’s last watch. I’ve been working on the floor. I tell people it’s for security." },
        { say: "What was the book?", back: "A romance, with an assassin in it. She’d corrected it! ‘Wrong knife.’ ‘Nobody stands like this.’ And on the last page, so faint I nearly missed it, ‘good’." },
      ],
    },
    {
      id: "xinglan_g_borrowed",
      about: ["meiying", "shuyao"],
      line: "Mei Ying went about as me for a whole morning. My face, my robe, all of it. She lasted until somebody asked her a question and she waited politely for the end of it.",
      replies: [
        { say: "Who caught her?", back: "Shu Yao did. She put a bowl of salt in front of her and said, ‘This one thinks the Saintess would have knocked that over by now.’ I’d be offended, only I’d just knocked one over." },
        { say: "How was her impression?", back: "Very fast! She told me I’m exhausting to be. She said that by noon she’d begun to care about comets, and it frightened her, so she went back to being a fox.", later: "Mei Ying’s left me a note. ‘Comet on the fourteenth, wear the blue.’ She says it’s left over from being me, and it won’t come out." },
      ],
    },
    {
      id: "xinglan_g_figure",
      about: ["xiewuyou"],
      line: "I need advice. Xie Wuyou showed me his great proof, the one that says Heaven rigs the whole game. It’s magnificent. There’s a figure wrong on page forty. I’ve had it up my sleeve for a week and I can’t sleep.",
      replies: [
        { say: "Tell him. He’d want to know.", back: "I did it on the card with some peonies. He read it, and shut his fan, and didn’t speak for so long that I ate one of the petals.", later: "Xie Wuyou has asked me to check the rest of it. He’s hoping there’s another mistake. I think nobody’s ever read it that closely before." },
        { say: "Does it ruin the proof?", back: "It makes it worse! For Heaven, I mean. It cheated more than he’d worked out. All these years they called him mad, Sect Master, and he’d been too generous." },
      ],
    },
    {
      id: "xinglan_g_bench",
      about: ["qinshuang", "ruoxi"],
      line: "Qin Shuang came to ask who wins, her or Bai Ruoxi. I said that I don’t read ahead now. She said, ‘GOOD.’ Then she leaned in, to be discreet, and said, ‘BUT IF YOU DID?’ One of my windows has cracked.",
      replies: [
        { say: "And if you did?", back: "I’d see the two of them on a bench at eighty, still arguing over the count. But I don’t look, so I haven’t seen it. I’ve only hoped it. You’re allowed to hope quite loudly." },
        { say: "What did Ruoxi say?", back: "She’d been behind the door the whole time with her knitting. She said, ‘Not you,’ and turned the heel. Qin Shuang was so happy that they heard her at the south gate.", later: "Bai Ruoxi’s knitted me a stocking. Only one. She says I’ll get the other when they’ve settled it, and I don’t think she means to hurry." },
      ],
    },
    {
      id: "xinglan_g_overdue",
      about: ["yanluo"],
      line: "Yan Luo smiled at me on the stairs, and before I could stop myself I’d confessed to a library book. It’s four hundred years overdue. He took out his ledger and asked me how it was spelled.",
      replies: [
        { say: "What was the book?", back: "‘Household Drains of the Upper Citadel.’ I’d been told it had a love scene in it. It hasn’t. I read it twice, to be fair to it." },
        { say: "What’s the sentence?", back: "I’m to take it back and apologise to the librarian. I said she’d been dead for three hundred and eighty years. He thought about that, and then he fetched his hat and came with me to carry the flowers.", later: "We go every month now, Yan Luo and I, to see the old librarian. He does the weeding. He says it’s restful to visit someone he never met professionally." },
      ],
    },
    {
      id: "xinglan_g_cuffs",
      about: ["sutang"],
      line: "The laundry gave me Su Tang’s sleeve by mistake. We both write on our cuffs, you see. So all day I’ve been wearing a note that says ‘he smiled twice at the soup’, and I honestly couldn’t swear it wasn’t mine.",
      replies: [
        { say: "Whose was it, then?", back: "Hers. But I’d noticed too! It was the leek soup. We’ve compared, and I had you down for three. She says one of mine was only steam." },
        { say: "What was on yours?", back: "A sum, a comet, and ‘ASK HIM’, underlined. She brought it back folded up very small and said, ‘Did you, miss?’ I haven’t. It’s your move.", later: "Su Tang wants to know if I’ve asked you yet. I’ve written it on the other cuff as well, so I can’t say I lost it. Not tonight. Soon, though." },
      ],
    },
    {
      id: "xinglan_g_ladle",
      about: ["linyue"],
      when: { flag: ["spared_lin_feng", "lin_feng_broken_in_ring", "framed_lin_feng"] },
      line: "I’d read that tournament in Heaven’s draft, Sect Master. You spat on Lin Feng and laughed for half a page. Then Lin Yue acted the real one out for me, with a ladle. There wasn’t any spitting. I made her do it twice.",
      replies: [
        { say: "Who played me?", back: "I did. Lin Yue said I was enjoying it too much, and that you’d looked tired. Her own brother was in that ring, and that’s what she saw. I’d only ever had you out of books.", later: "I’ve been thinking about Lin Yue and the ladle. Five hundred years of reading, and she knew more about you from one bench in the third row." },
        { say: "Did the draft have good lines?", back: "You said, ‘Grovel, worm.’ Heaven’s so lazy! I counted once, and there are nine hundred and four villains who say it. I’ve wondered if any of them had ever met a worm." },
      ],
    },
    {
      id: "xinglan_g_eaten",
      about: ["waner"],
      when: { beat: "ch12_b1" },
      line: "In that library beyond the sky I was standing next to Ye Wan’er when she tore a page out of her own book and ate it. I asked her how it was. She chewed for a while, and she said, ‘Overwritten.’",
      replies: [
        { say: "What was on the page?", back: "I’d read it, so I didn’t have to ask, and she could see that I had. *She straightens a stone that was already straight.* It was a very good page to eat.", later: "Ye Wan’er’s told me what she ate. I acted surprised, and she says I’m the worst liar in either realm. Then she put her arm through mine." },
        { say: "Did you look for yours?", back: "There was a gap on the shelf, just my width. I put my hand in it. There wasn’t even any dust! All those books, Sect Master, and the best thing I saw in there was a hole." },
      ],
    },
    {
      id: "xinglan_g_moonlight",
      about: ["shenyi"],
      line: "Shen Yi and I have found out that one of the old drafts promised us to the same hero, a chapter apart. We compared his speeches over noodles. He’d have used the one about moonlight on both of us!",
      replies: [
        { say: "How did Shen Yi take it?", back: "She put down her chopsticks and said, ‘Inefficient.’ And then she laughed. One breath, down her nose. I’ve got it in the log, with the hour.", later: "Shen Yi’s found a third woman with the moonlight speech. She was a laundress. We’d both like to know what she said to him, and Shen Yi hopes it was ‘mind the sheets’." },
        { say: "How did the speech go?", back: "‘You are the moon above my solitary blade.’ Shen Yi wants to know in what sense it was solitary, if there were two of us and a horse." },
      ],
    },
    {
      id: "xinglan_g_radishes",
      about: ["linyue"],
      when: { unwritten: "linyue" },
      line: "I’ve something on my conscience. When I first read Lin Yue’s thread there was a black knot in it, and I said good morning to her and walked on. That’s all I did. Now it’s violet, and she keeps bringing me radishes.",
      replies: [
        { say: "You should tell her.", back: "I got as far as ‘There’s something I...’, and she said, ‘I know. You looked so sadly at my collar.’ Then she gave me the jar with the good ones in it.", later: "I did say it properly to Lin Yue in the end. She took my pulse all the way through. She says there’s nothing wrong with it." },
        { say: "You couldn’t have changed it.", back: "That’s what I told myself! I had three graves to prove it. And then she went and changed it, with her sleeves rolled up. I’m going to eat every single one of those radishes." },
      ],
    },
    {
      id: "xinglan_g_maps",
      night: true,
      about: ["shenlian"],
      line: "Shen Lian has sent me a parcel labelled ‘star-maps’. It wasn’t star-maps, {name}. Although I will say that when you hold it up to the lamp, there’s a great deal of sky in it.",
      replies: [
        { say: "Are you wearing it now?", back: "I couldn’t find the one for the head! There are five openings, and I’ve ruled out two. I’ve drawn a diagram. Win this, and you may check my work." },
        { say: "Did you thank her?", back: "I wrote, ‘Thank you for the maps. The scale seems rather small.’ She wrote back, ‘I should hope so.’ I’ve hidden the letter in an atlas.", later: "Shen Lian’s sent another map. It’s red, and the label says ‘Southern Approaches’. I’ve had to sit down with a cold cloth." },
      ],
    },
  ],
  news: {
    conquest: [
      {
        line: "I saw the lamps change over {realm} from my tower. One window, then a whole street. Rou asked me what was happening, and I said I hadn’t the least idea, and I was so proud of you, Sect Master.",
        replies: [
          { say: "You didn’t peek ahead?", back: "I sat on my hands! Really, both of them, until they went numb. Then somebody rang a bell down there, and I’d jumped up before I knew." },
          { say: "What was it like from above?", back: "Quiet. That’s what I noticed. I’ve watched a lot of heroes take a lot of cities, and there’s nearly always smoke." },
        ],
      },
      {
        line: "They’re saying that {realm} is yours now. I’ve got the old chart of it here with a hero’s name written across it in gold. Would you like to cross it out, or may I? I’ve brought my good brush.",
        replies: [
          { say: "Together, then.", back: "Oh, yes. You hold the... no, not like that, you’ll blot it. There. I’ve been wanting to do that to somebody’s handwriting for five hundred years." },
          { say: "Leave the name blank.", back: "Blank? But then anyone who lives there could write their own name on it, and it would be a perfect mess, and... Yes. I see. Blank." },
        ],
      },
    ],
    arrival: [
      {
        line: "{who} has moved in, I hear! I haven’t read the page. I swear I haven’t. I went and stood outside the new room with a pot plant for a quarter of an hour, wondering how one knocks.",
        replies: [
          { say: "With the knuckles, usually.", back: "I tried that! I knocked with the pot. Now there’s earth on the threshold and the whole corridor thinks it’s a custom from Starfall." },
          { say: "Did you make friends?", back: "I said my name, and then I said it again. We both laughed. I think that’s how it’s done? I’ve only ever read the second meeting." },
        ],
      },
      {
        line: "There was a new pair of shoes at your gate this morning, and it turns out they belong to {who}. I love new people, Sect Master. I ask them what they like for breakfast, and I truly don’t know what they’ll say.",
        replies: [
          { say: "And what was the answer?", back: "I shan’t tell you, you’ll have to ask for yourself! It’s much better that way. I’ll only say that I’d guessed porridge, and I was thrillingly wrong." },
          { say: "Be gentle with the questions.", back: "I kept it to a dozen. I had them on my cuff. All right, fifteen, but three of those were about shoes." },
        ],
      },
    ],
    wedding: [
      {
        line: "So you’ve married {who}! I cried at the vows. I had it down as dust in the eye until Rou handed me a second handkerchief, and then I had to amend the record.",
        replies: [
          { say: "Happy tears, I hope?", back: "Nine parts in ten. The tenth one was looking at her sleeves and wondering who’d made them. It’s a very small part. I gave it some cake." },
          { say: "You threw the rice too hard.", back: "I’d never thrown any before! I’ve foreseen a thousand weddings, and in every one I was the person being thrown at. It’s so much better from the side." },
        ],
      },
      {
        line: "I’ve been to call on {who}, now that she’s your wife. I’d prepared some remarks. She opened the door with her hair half up and a biscuit in her mouth, and I forgot all of them and helped with the pins.",
        replies: [
          { say: "What were the remarks?", back: "‘May your days be long.’ They were awful, they were off a banner. What I actually said was ‘Is there another biscuit?’, and there was." },
          { say: "Were you jealous at all?", back: "For about as long as it takes to climb a flight of stairs. Then she asked me how you like your tea, and I knew, and I told her. I felt very tall." },
        ],
      },
    ],
    unwritten: [
      {
        line: "{who} has gone violet! The thread, I mean. I was looking the other way and it lit up the whole desk. I’ve no entry for that colour, Sect Master. I’ve had to make a new column and I keep drawing little stars in it.",
        replies: [
          { say: "What does the column say?", back: "‘Nobody’s business.’ I’ve ruled it in gold, too, out of spite. There’s room under it for a great many names, if you’d care to go on as you are." },
          { say: "Did you see it coming?", back: "Not even a flicker! I dropped a cup. It was a good cup. I’ve kept the pieces, and I’ve labelled them with the date." },
        ],
      },
      {
        line: "I went to say something solemn to {who} about stepping off Heaven’s page. I know a little about that. We ended up sharing a melon on the wall and spitting the pips at Heaven, roughly.",
        replies: [
          { say: "Did you hit anything?", back: "A weathercock, and an elder’s hat. I’m told that one spits from the chest. I’ve got so much left to learn, and I’m so pleased about it." },
          { say: "What did it feel like for you?", back: "Like the bottom stair that isn’t there. You put your foot down, and your stomach goes, and then you find you’re standing in the garden." },
        ],
      },
    ],
    couple: [
      {
        line: "{who} think nobody knows. I was at the window with a telescope, Sect Master, I was looking for a comet, and I swung it away at once. Very nearly at once. I walked into the astrolabe.",
        replies: [
          { say: "How long is nearly at once?", back: "I’d put it at two breaths. Three. I was checking that they were happy! They were. I’ve entered it as ‘clear skies’ and nothing else." },
          { say: "You could just knock.", back: "And say what? ‘Congratulations, I’ve excellent lenses’? No. I’ve sent a plate of plum cakes with no name on it, and I’m going to be extremely casual." },
        ],
      },
      {
        line: "Have you heard about {who}? Of course you have, you were very likely holding a lantern. I’m so glad. I went home and read a love poem aloud to the stairwell, and the stairwell did rather well.",
        replies: [
          { say: "Was it a good poem?", back: "It was dreadful, there was a swan in it. But I’d never read one before without knowing who would leave whom. It turns out that makes even swans bearable." },
          { say: "Not even slightly envious?", back: "Only of the first week. All that walking into doors! *She counts something on her fingers and goes pink.* I may be thinking of myself." },
        ],
      },
    ],
    office: [
      {
        line: "So {who} holds one of your great seals now. I watched it being carried in on a cushion. I was so nervous for the cushion! It’s a very heavy seal, and the boy was only about so high.",
        replies: [
          { say: "Was it a good choice?", back: "You want my opinion? Just like that, without a prophecy? Then yes. I’d been hoping. I’d put it on a slip of paper and sat on it." },
          { say: "Would you have liked it?", back: "Heavens, no. I’d answer everybody’s petition before they’d sat down, and then they’d have to sit there being right. I’d sooner send {who} cake." },
        ],
      },
      {
        line: "I bowed to {who} in the corridor, on account of the new seal, and {who} bowed to me. Then I did it again to be sure. We were there for some time. There’s a queue behind us in some versions.",
        replies: [
          { say: "Who gave in first?", back: "A kitchen boy with a tray of eggs. He said, ‘Ladies, gentlemen, please.’ I thought that was very fair of him, and we both stood against the wall." },
          { say: "You outrank everyone, surely.", back: "Do I? Nobody has ever drawn me a chart of it. I’ve charts of everything else. I should think I come somewhere after the cook." },
        ],
      },
    ],
    realm: [
      {
        line: "You’ve reached {realm}! I felt it in the soles of my feet. Every astrolabe in the tower turned round to face Cloudpeak and stopped, like dogs when someone comes home.",
        replies: [
          { say: "Did it hurt your instruments?", back: "One of them purrs now. I’ve had it to pieces and I can’t find anything wrong. I think it’s only pleased with you. I’ve put it by my bed." },
          { say: "Were you worried?", back: "I read five books that night, and I couldn’t tell you a word of them. One of them was upside down. Rou turned it round and didn’t say anything." },
        ],
      },
      {
        line: "I’ve looked up {realm} in the archive. A hundred and twelve descriptions, and not one of them says whether you still feel cold, or like dumplings. What’s it like, Sect Master? Properly. I’ll write it on my sleeve.",
        replies: [
          { say: "I still like dumplings.", back: "There! That’s worth all hundred and twelve. *She writes it on her cuff and blows on the ink.* I shall cite you by name." },
          { say: "Quieter than I expected.", back: "Oh. Yes. Like a tower, when they’ve all gone down to supper. If it’s ever too quiet up there, come over here. I’m really very seldom quiet." },
        ],
      },
    ],
    shadow: [
      {
        line: "Somebody meant you harm, and it’s been dealt with, and I only heard about it afterwards, at breakfast! I used to know these things a month before. I had to put my egg down.",
        replies: [
          { say: "It was nothing much.", back: "Then you’ll tell me the nothing, from the beginning, with all the distances. I’m not cross. I’d like to be frightened in the right order, that’s all." },
          { say: "Do you wish you’d foreseen it?", back: "For one egg’s length, yes. Then I thought of all the people I’ve foreseen things about. No. I’d rather have you come in and tell me." },
        ],
      },
      {
        line: "They say that the shadows round Cloudpeak are one fewer this week. I’ve a chart for that sort of thing, very old, with skulls. I rubbed out a skull, Sect Master. It left a smudge like a rabbit.",
        replies: [
          { say: "Keep the rabbit.", back: "I’ve given it a name and some grass. If you go on like this, I’ll have the first map of the underworld that children ask to see." },
          { say: "How many skulls are left?", back: "Four, and one that might be a turnip. I don’t like the one in the corner. Take a coat, if you go. I know that isn’t strategy." },
        ],
      },
    ],
    ruling: [
      {
        line: "I sat at the back of your audience today, with a hood on. I had a guess ready for how you’d rule, and I folded it up in my shoe. Do you want to know if I was right?",
        replies: [
          { say: "Were you?", back: "Not even close! I’d gone by precedent. You’d gone by the old man’s hands. I saw you look at them. I’m going to keep that paper in the shoe." },
          { say: "Why the shoe?", back: "Because I’d have waved it about, otherwise! I’m very bad at sitting on an answer. I limped home on it, and it was worth it." },
        ],
      },
      {
        line: "Everybody on the stair is talking about the ruling you gave. Half of them think you were too soft and half think you were too hard. I counted. It’s exactly half. I didn’t know that could be done on purpose.",
        replies: [
          { say: "It can’t. It was luck.", back: "I’m writing down that you said so. I’ve known a great many wise rulers, Sect Master, out of books, and not one of them ever owned up to that." },
          { say: "Which half are you?", back: "I’m the woman on the landing who said, ‘But did anybody ask the goat?’ There was a goat, wasn’t there? I may have come in at the wrong petition." },
        ],
      },
    ],
  },
  tables: {
    lost: [
      {
        line: "{who} beat you at {game}! I heard it on the stairs from two different people, and I said, ‘Poor Sect Master,’ in a very dignified way, and then I ran up a whole flight to be alone with it.",
        replies: [
          { say: "You were laughing at me.", back: "I was sympathising, rapidly! What did your face do? I only want to know if it was the eyebrow, or the other thing, with the jaw." },
          { say: "I let it happen.", back: "Did you? *She takes his wrist and counts under her breath.* No, you didn’t. Old Mo taught me that one. You’ve a very honest thumb." },
        ],
      },
      {
        line: "I’ve been trying to work out how {who} did it. I set the whole thing out, {game} and all, and made Rou be you. She lost as well, but she lost much faster, if that’s any comfort.",
        replies: [
          { say: "Did you find my mistake?", back: "Yes! It’s lovely. It’s about halfway through. I won’t tell you where, because then you’d stop doing it, and I might need it this evening." },
          { say: "Rou makes a poor villain.", back: "She did her best. She said, ‘Hm, interesting,’ in a low voice, and stroked her chin. I hadn’t known that you did that. Now I can’t not see it." },
        ],
      },
      {
        line: "They tell me you lost at {game} over at {who}’s table, and that you were gracious about it. Gracious! I lost to a child at marbles once and I had to be walked round the garden.",
        replies: [
          { say: "I sulked on the way home.", back: "Oh, I’m so glad. I’d begun to think you were better than me. Did you kick a stone? I find that a stone helps, if it isn’t a mountain." },
          { say: "Losing to friends is easy.", back: "Is it? I must practise, then. I’ve been treating every one of these like a comet hitting the kitchen. Go on. Beat me kindly, and we’ll see." },
        ],
      },
    ],
    won: [
      {
        line: "You won at {game}, and against {who}! I’d money on you. Well, I’d a hairpin on you. The kitchens run a book, and I put it down when nobody was looking, and now I’ve got two hairpins and an egg.",
        replies: [
          { say: "What if I’d lost?", back: "Then I’d have had hair in my eyes, and I’d have told you it was the fashion. I did think about it. I thought about it for as long as it takes to pull out a pin." },
          { say: "Halves on the egg?", back: "It’s boiled! I’ve got it here. I’ll do the... oh. It isn’t boiled. Don’t move, Sect Master, it’s only on the one sleeve." },
        ],
      },
      {
        line: "{who} wants another go at {game} with you, I expect. I passed the door, and somebody inside was moving the pieces about and muttering your name. I thought it was a prayer, and then I heard the rest of it.",
        replies: [
          { say: "What was the rest of it?", back: "I couldn’t repeat it. I wrote it down phonetically, and Archivist Lian has asked me what language it is. I said it was very old." },
          { say: "Should I go easy next time?", back: "Never! I know what it is to win because everyone’s being kind. It’s like eating painted fruit. Go and win properly, or lose properly, and come and tell me." },
        ],
      },
      {
        line: "I met {who} just after you’d won at {game}. We had a very good talk about how smug you are. I said ‘insufferable’, and then we thought of some more, and I’ve got them all on my cuff.",
        replies: [
          { say: "Read me the best one.", back: "‘Purring.’ That one’s mine. I said that you go very still and polite, and one can hear it if one stands close. There was a silence after that, so I read out the next one very fast." },
          { say: "I was perfectly modest.", back: "You said ‘good game’ and moved your chair back by an inch. We both know about the inch, Sect Master. It’s number four on the list." },
        ],
      },
    ],
  },
  views: {
    linyue:
      "She asks how I am and then she waits for the answer. Do you know how unusual that is? I’d got ‘well, thank you’ out before I saw she really meant it, and I ended up telling her about my feet. She gave me a radish. I’d walk into a fire for her, holding it.",
    waner:
      "Ye Wan’er calls me her saint, and I’ve asked her to stop, and I’d be so sad if she did. She burnt congee for me once because I’d said I had never had burnt congee. She stood over me until I’d finished it. It tasted of roof. It’s the kindest meal I’ve been bullied into.",
    qingxue:
      "She stands so straight! I used to stand like that. I want to tell her that it doesn’t keep anything out, it only makes your back hurt, but she’d thank me and stand straighter. So I slouch at her. It’s a campaign. Last week she leaned on a door frame, and I didn’t dare say a word.",
    shenlian:
      "I was told she was a scandal, so I took a notebook. She talked to me for an hour about whether I’d ever been comfortable. In a chair, she meant, to begin with. I learned a great deal about chairs. She’s the only elder I know who laughs before the end of her own sentence, same as me.",
    ruoxi:
      "I say twenty things to Bai Ruoxi, and she says one, and mine turn out to have been in it. I timed it. We sat on a wall and I explained the whole southern sky, and she said, ‘It’s big.’ I’ve thought about that more than about anything in the archive. She was right! Nobody had said so.",
    qingcheng:
      "She knows everything that has happened, and I used to know everything that would, so we’re like two people who’ve been round the same house in opposite directions. I like her very much. I do hide my laundry lists, though. She told me once that I’d gone off plums, before I’d noticed it myself.",
    sutang:
      "Nobody ever sees Su Tang come in. I do! It’s my favourite game: I look up at the tray, and there’s a girl on the other end of it, and she knows that I looked. She brings me the cup with the chipped star now. There isn’t a chipped star in the set. I believe she chipped it.",
    luchen:
      "He’s the loudest honest person I’ve ever met. I read four hundred young swordsmen just like him, on paper, and not one of them would have carried an old woman’s goat up the hill and then apologised to the goat. I got to the end of him in the draft and thought, no, that isn’t him at all.",
    hanfeng:
      "He told me his age and I told him mine, and he laughed so hard that he had to sit down on the well. Then he said, ‘Lass, you’ve had a long watch.’ That’s what he calls it. A watch. I’d been calling it all sorts of things. He gave me half his chestnuts, and he only does that for soldiers.",
    yunxi:
      "She’s so restful to sit beside, and I’ve found out that it’s a trick. She’s holding still so that you’ll feel better. I know, because I bumped into her in a corridor when she thought she was alone, and she was running. In her stockings, for no reason! I love that one. I’d like to meet her again.",
    mingyue:
      "She can hear a lie. The first time we met I said that I’d slept beautifully, and she winced as if I’d trodden on her toe. So I’m very careful with Ming Yue. I have to say what I really mean, straight off, and it’s been terrible for my manners and quite wonderful for me.",
    huaqian:
      "I’m supposed to be frightened of her, and I keep forgetting. Hua Qian stands in a doorway and works out how to get everybody in the room out alive. She thinks that she’s counting exits because she’s wicked. I’ve tried to explain what it looks like from outside. She said, ‘Hm,’ and moved me away from a window.",
    xiewuyou:
      "Xie Wuyou was right about Heaven, all by himself, with nothing but ledgers. I had it in front of me in gold ink! I’ve never felt so lazy. I think he’s the cleverest man I know, and he’s also the only one who has ever got into an argument with me about a peony and won.",
    chilian:
      "Everything about her says ‘keep off’, and then she moves up to make room. I didn’t know what to do with that at first. She once held my hands until they’d warmed up, and she glared at the ceiling the whole time as if the ceiling had asked. She’s a bonfire that thinks it’s a wall.",
    zhaolinyu:
      "She asked me what the stars were worth. I said they were beyond price, and she said that’s only what people say when they haven’t looked it up. So we looked it up! It took all night. We got as far as the Weaver, and she wouldn’t let me sell. I think Zhao Linyu is a romantic with a very good disguise.",
    liuqing:
      "Liu Qing told me three stories about how she came by her earrings, all different, all marvellous. I’ve spent my life with a book that only ever had one version. I didn’t ask which was true. I asked for a fourth. She looked at me as if I’d given her something, and then she told me the plain one.",
    baizhan:
      "I asked Bai Zhan what he thought of the observatory. He looked at it for a long time, and he said, ‘Good roof. Dry.’ That’s the best review it has had in ten thousand years! He mended the hinge before he left, too. He never said so. I only knew because it had stopped squeaking my name.",
    fengzhi:
      "Feng Zhi haggled with me over how sorry she was for being late. She opened at ‘slightly’. I got her up to ‘very’, and she signed it! I do admire her. She’s twenty-seven and she’s built a whole city out of never being caught waiting. I’d like to give her a day when nothing’s owed.",
    yaoling:
      "Yao Ling and I are both hundreds of years old, and people pat us on the head. We’ve talked about it. She doesn’t mind it, and she says it’s how you find out who has kind hands. I’d never once thought of that. She was sitting on my chart of the rain at the time, eating violets.",
    xiuyin:
      "She draws the way I read! I found one of her diagrams on a step and I understood her before we’d ever spoken, and when I told her that, she hid behind a pillar for a while. So now I leave her a note on the step and she answers with a drawing. We’ve had some very lively evenings.",
    guwen:
      "Gu Wen took hold of my wrist the first time we met, and I thought it was going to be another man wanting his future read. He said, ‘You don’t eat lunch.’ That was all he wanted to know! He’s sent up a covered bowl every noon since. The lid is always tied down, because he says he knows about star-maidens.",
    xuanji:
      "I’m a good deal older than she is, and I sit up straight when she comes in. I don’t know how she does it. She never tells me what to do. She only puts a plate down, and I find that I’ve eaten. When I was locked up I used to imagine a voice saying ‘Mm’. I hadn’t got the tune quite right.",
    qinshuang:
      "People warn me about the noise, but I had five centuries of whispering, and I think that it’s glorious. She shouted ‘GOOD MORNING’ at me across the whole parade ground, and I shouted it back, and it was the first time I’d ever heard how loud I am. I’m quite loud! We were both very moved.",
    yingxue:
      "She sniffed me when we were introduced. She said, ‘Clay.’ I haven’t touched clay since I was six years old. I had to go and look at a hedge for a while. So I can’t be sensible about Ying Xue. She’s curled up on my good couch again with somebody else’s pillow, and I’m walking about on tiptoe.",
    yanfeiyan:
      "He came to ask me the weather for a march, and he had it down to the hour, and all he really wanted to know was if the cooks would get wet. In all my reading I never met a general who asked about them. I gave him a dry week. I had nothing to do with it, but I felt I’d given it.",
    lengshuang:
      "We sat in a room together for an hour and neither of us spoke, and when she left she said, ‘That was very pleasant.’ It was! I hadn’t known I could. I usually fill a silence up as if it had sprung a leak. With Leng Shuang it’s more like snow. You just don’t want to be the first to walk on it.",
    duguxue:
      "She walks round me in a circle when we talk, and I thought that it was rudeness, so I started walking too. We went round and round the pond, and she told me her favourite soup. I think it’s only how she sits down. I’m very fond of it now, and I come home quite dizzy.",
    yanming:
      "I took her a broken astrolabe, and Yan Ming listened to it. She held it against her ear like a shell! Then she hit it once, and swore, and it’s kept perfect time ever since. She says it had been sulking. I’ve worked beside that thing for three hundred years, and I never thought to ask.",
    tieshan:
      "He’s a very large man, and he sits down as if every chair had a sleeping cat on it. I gave Tie Shan a marble bench. He was so happy, he just sat there, all of him, for the whole afternoon. He plaited my hair as well while he had the time. It’s the best plait I’ve ever had. It’s load-bearing.",
    fengling:
      "I’ve read about conquerors all my life, and I expected more frowning. She came in, took an apple, asked what the big brass thing was for, and laughed at the answer until I was laughing as well. It IS a silly shape. I’d never have climbed out of a tower window. Feng Ling has asked me, quite seriously, why not.",
    meiying:
      "She took one of my earrings. I told her that she’d better have the other, because it’d be lonely, and she was so disgusted with me that she brought the first one back. I think Mei Ying would like to be caught more often than people manage. I’ve started looking under the table, just to be friendly.",
    shuyao:
      "I used to think I knew all about waiting. Then I met Shu Yao, and we compared, and she’d done it so much more politely. She keeps a lantern lit for people she’s never met. She asked me what a wedding is like from the back row, and I said I’d no idea, either. We’re going to find out.",
    yanluo:
      "He’s so careful! He asked my permission to be in the room with the scissors. I believe Yan Luo expects everyone to flinch, and he steps back a little first, to save them the trouble. So I stepped forward. We both ended up in the coal scuttle, more or less, but I think he took it as it was meant.",
    yemo:
      "Ye Mo says dreadful things in a lovely voice, and then she watches to see what you’ll do. I gasped. I always gasp! She’s been trying them on me ever since, one or two a day, like somebody feeding a duck. I look forward to it. Nobody bothers to shock you if they don’t care whether you’re listening.",
    shenyi:
      "We were both brought up to be given to somebody. She got a sword out of it, and I got a view. I used to think she’d had the better half. Then I saw her outside in the rain in her red boots, looking round to make sure that nobody was there, and jumping. So I went and jumped too. We don’t discuss it.",
    qingmo:
      "She corrects me. In three hundred years nobody else has dared to, and she does it in the loveliest hand. I once spelled ‘comet’ wrong on purpose, to see if she’d catch it, and there it was, ringed. I’ve got every letter. I know which ones have tea on them. Qing Mo thinks that nobody notices her. Honestly!",
    lingxiao:
      "He used to stand guard over the sort of people who locked me in, and he knows it, and he’s never tried to be charming about it. He just turned up one day and took my tower door off its hinges. He carried it down all those stairs on his back. Then he asked me where I’d like it burned.",
    moqing:
      "I’m still cross with Old Mo, about one evening in seven. The rest of the time he’s my favourite person to be quiet with. He taught me the name of every star, and when I was small and couldn’t sleep, he made up a few more. I’ve found out which ones since. I’ve left them all on the chart.",
    huaqing:
      "She can say ‘Noted’ in eleven ways, and one of them means that she’s about to laugh. I collect them. Hua Qing never hurries me. I trip over my own tongue in front of her, and she looks at me as if there were a treaty in it somewhere worth waiting for. I sit up all night after she’s been. I’m never tired.",
    chiyue:
      "Insolent. Impossible! She sent me a mountain by way of a hello, and it took the corner off my garden wall. I’ve read every page about Chi Yue there is, and not one of them mentions her laugh properly. They just put ‘she laughed’. It’s a disgrace to scholarship. I’ve written, um. I’ve written several pages.",
  },
};
