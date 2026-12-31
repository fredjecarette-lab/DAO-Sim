// Matron Xuan Ji's gossip: a tea-house keeper's, two hundred and thirty years deep. Unhurried and a little wicked; she
// hears everything because everyone sits down at her table. What she tells of Empress Hua Qing agrees with huaqing.ts.
import type { TableGossip } from "./types";

export const GOSSIP_XUANJI: TableGossip = {
  id: "xuanji",
  talks: [
    // ---- The other maidens ----
    {
      id: "xuanji_g_nineteen_jars",
      about: ["yunxi"],
      line: "Yun Xi owns nineteen jars of chrysanthemum tea, young man, and she can’t abide the stuff. I know because four of them are from me. She thanked me so beautifully the first time that I kept sending it.",
      replies: [
        {
          say: "Did nobody ever tell you?",
          back: "Her mist did. A visitor of mine watched it lift a full cup off her table and pour it on a fern. The fern died, I understand. Yun Xi held a small service.",
          later: "I sent Yun Xi oolong this month, with no note. Her reply ran to three pages, and it was the first one that sounded like her.",
        },
        {
          say: "So send her something else.",
          back: "And admit I knew? She’d never recover. No, I shall simply grow forgetful with age and post the wrong jar. It’s the one privilege of my years I use freely.",
        },
        {
          say: "Four jars is cruelty.",
          back: "Two were. By the third I was curious, and the fourth was a test of character, which she passed. That woman would drown politely if the river had been kind to her.",
        },
      ],
    },
    {
      id: "xuanji_g_slept",
      about: ["xinglan", "yunxi"],
      when: { concord: "trio_yunxi_xuanji_xinglan" },
      line: "After our night on the Lamp Tower, Xing Lan told eleven people she’d slept. The gate guard. A carp seller. She told my Elder Lu twice. Yun Xi and I heard about it by letter from people we’ve never met.",
      replies: [
        {
          say: "She was proud of herself.",
          back: "As a cat with a mouse. Five centuries at that lamp, and her first real triumph is lying down. I wrote back asking how long. “Until noon,” she put, and underlined it.",
          later: "Xing Lan asks when the three of us will do it again. She has requested a duller sky, so as not to miss any of it.",
        },
        {
          say: "And who snored?",
          back: "Yun Xi, like a very small saw. We’ve agreed never to mention it. I’m mentioning it to you because you have an honest face and I want to see how long that lasts.",
        },
        {
          say: "What did you three talk about?",
          back: "Being girls. You’d have been bored for an hour and then quite moved. I’ll say only that the wall-climber, the astronomer and the brat with the mint tin would have got on dreadfully well.",
        },
      ],
    },
    {
      id: "xuanji_g_invoice",
      about: ["fengzhi"],
      when: { concord: "bath_fengzhi_xuanji" },
      line: "I taught Feng Zhi to float, you’ll recall. Yesterday I received payment. “One lesson, buoyancy.” She’d put a line beneath it for the use of my hand, by the quarter-hour, and rounded up.",
      replies: [
        {
          say: "You’re not keeping it.",
          back: "I sent it straight back marked “family rate”. She’s written to ask what the family rate is. I’m told she cleared a morning to await the answer. Mm. I haven’t the heart to say nothing.",
          later: "I finally told Feng Zhi the family rate. One visit, no clerks, bring a towel. She has approved it as reasonable.",
        },
        {
          say: "Is she still practising?",
          back: "In her marble tub, in Jade Metropolis, with Stewardess Ling posted outside the screen to call the time. She holds the rim with one finger. It used to be both hands and her teeth.",
        },
        {
          say: "Would you teach me?",
          back: "You float already, young man. You walked in here on nothing but nerve and a clean collar. But come down on a warm evening, and I’ll pretend you’re sinking.",
        },
      ],
    },
    {
      id: "xuanji_g_let_go",
      about: ["fengling"],
      when: { concord: "duo_xuanji_fengling" },
      line: "Feng Ling has begun to suspect, about the arm-wrestling. She stopped halfway through a leg of mutton, looked at her own hand and said, “Granny, did you let me?” I asked if she wanted more gravy.",
      replies: [
        {
          say: "Did you let her?",
          back: "I’ve hauled kettles since before her grandmother’s grandmother was a bad idea. But she won in front of nine captains, and she’d had a long war. Pour, and forget I spoke.",
          later: "Feng Ling challenged me again, with her left arm, to be fair to me. I lost that one as well. It took real effort.",
        },
        {
          say: "She’ll demand a rematch.",
          back: "She already has. I’ve pleaded my knee. She pointed out one doesn’t wrestle with a knee, and I said, “That’s youth talking,” and she went away to think about it.",
        },
        {
          say: "I’d pay to see that properly.",
          back: "So would her bugler, who offered me six coppers and a button. I’ve ruined better reputations for more, young man. Hers I’m fond of. She may keep it.",
        },
      ],
    },
    {
      id: "xuanji_g_hand_balm",
      about: ["lengshuang"],
      line: "Frostveil orders hand balm from us every winter. “For the garrison,” the Queen writes. One jar, mind. Leng Shuang has eleven thousand soldiers and she thinks I can’t divide.",
      replies: [
        {
          say: "It’s for her own hands.",
          back: "Of course it is. So I make that jar myself, and I scent it with pine so it passes for something military. I’ve never charged for it. She has never asked why, which is how she thanks people.",
          later: "Leng Shuang’s order came again. One jar, “for the garrison”. This year there was a second line: “The garrison is grateful.”",
        },
        {
          say: "Does it work?",
          back: "Not the way she hopes. What the cold took from that girl is past my jars. But it stops the skin splitting, and someone has to sit still a moment to rub it in. That’s half the medicine.",
        },
        {
          say: "Perhaps they share it.",
          back: "Eleven thousand men and one spoon? Mm. I’d like to see the queue. No, my dear, I’ve run a dispensary for two centuries. When they say it’s for a friend, look at the friend’s knuckles.",
        },
      ],
    },
    {
      id: "xuanji_g_warm_water",
      about: ["chilian"],
      line: "Chi Lian has told half the province that a cold spring is only a puddle with ambitions. Sixty springs I keep, and she has one, and hers smells of eggs. I sent her a bottle of my best.",
      replies: [
        {
          say: "What did she send back?",
          back: "The same bottle, boiling. It had crossed two rivers and a toll-gate and it was still at the boil. I’ve no idea how. I made a pot with it out of spite, and it was superb, curse her.",
          later: "Chi Lian wrote to ask, very casually, whether her water had been any good. I said it was adequate. She’ll have set fire to something.",
        },
        {
          say: "I like the hot one, frankly.",
          back: "All men do. You sit down in it a hero and get up a dumpling. When you’re done being poached, come to me, and I’ll put some bones back in you.",
        },
        {
          say: "Do you actually dislike her?",
          back: "That one? She rises at noon, insults my water and sends flame-lotus honey for the orphans with no name on it. I’d know that lazy handwriting anywhere. I’m devoted to her.",
        },
      ],
    },
    {
      id: "xuanji_g_worst_cook",
      about: ["chiyue"],
      line: "I burn rice, young man. Two hundred years, and I’ve never boiled a pot I didn’t have to bury. Last week, by the kitchens here, I met Chi Yue coming the other way with a pot and a shovel.",
      replies: [
        {
          say: "What was in hers?",
          back: "She said soup. It had a skin on it like a drum. I showed her mine, she showed me hers, and we stood there as two generals might, over the same map. Then we shared the shovel.",
          later: "Chi Yue and I have marked the spot behind the kitchens with a small stone. Nothing grows on it yet. We visit.",
        },
        {
          say: "You should cook together.",
          back: "The kitchen maids heard that idea and one of them sat down. No. The world has suffered enough from that woman’s temper without adding her dumplings and my rice to the account.",
        },
        {
          say: "She called you “girl”, didn’t she?",
          back: "“Dig deeper, girl.” I’m two hundred and thirty. I have aunties on sticks who call me Grandmother. I dug deeper, I promise you, and I was in a good mood until supper.",
        },
      ],
    },
    {
      id: "xuanji_g_antidotes",
      about: ["yemo"],
      line: "Would you like to know who buys the most antidotes in the Nine Provinces? The woman who brews the most poison. Ye Mo has had a standing order with us for sixty years. She sends a sample with each one and asks what I think.",
      replies: [
        {
          say: "She’s testing your cures?",
          back: "She’s testing her poisons, dear boy. If my antidote works, she goes back to the bench in a sulk. I’ve had some wonderful rude letters. The last began, “Madam, you have spoiled a year’s work.”",
          later: "Ye Mo’s newest sample arrived. It took me nine days. I sent the cure with a ribbon round it, and she hasn’t written since. I do hope she’s furious.",
        },
        {
          say: "And you just tell her?",
          back: "I do. It keeps everything that woman makes one step from harmless. There are dukes walking about today with all their hair because an empress likes to have her marks checked.",
        },
        {
          say: "Should I worry about dinner?",
          back: "With Ye Mo? Only if she serves you first. When she’s fond of someone she eats from the dish before them, and complains of the seasoning. It’s as good as a kiss, down there.",
        },
      ],
    },
    {
      id: "xuanji_g_star_story",
      about: ["xinglan"],
      when: { concord: "duo_xuanji_xinglan" },
      line: "Xing Lan sends me pages now. She goes through that library of hers, and wherever my husband’s name turns up she copies out the line. Last month’s said, “Song Heng, late, having taken the wrong bridge.”",
      replies: [
        {
          say: "How many has she found?",
          back: "Nineteen. He was of no consequence to Heaven at all, so they never thought to strike him out. He’s all through that great solemn book like a dropped stitch. I read one a night.",
          later: "Another page from Xing Lan. “Song Heng, detained, by ducks.” She has added in her own hand that she looked for the reason and couldn’t find one.",
        },
        {
          say: "Does it hurt to read them?",
          back: "The first did. By the wrong bridge I was laughing so hard that one of the orphans came to see. Grief’s a poor housekeeper, my dear. You keep finding his things in odd drawers.",
          later: "I’ve put Xing Lan’s pages in the box with his letter. It’s the fullest that box has ever been.",
        },
        {
          say: "That’s kind of her.",
          back: "She calls it “correcting an omission”. I sent peaches, and she wrote to say the parcel was unforeseen. From Xing Lan, my dear, that’s a hug with both arms.",
        },
      ],
    },
    // ---- Empress Hua Qing: hints first, the rest behind the Concord ----
    {
      id: "xuanji_g_receipts",
      about: ["huaqing"],
      line: "For years now my receipts have come back from the Cloud Throne corrected. Commas, mostly. It isn’t the Chancellor, I know his hand. Someone up there reads a bill for cough lozenges to the very end. In violet ink.",
      replies: [
        {
          say: "The Empress herself?",
          back: "I couldn’t say. But Hua Qing is the only soul above the clouds allowed that ink. So I began leaving in a mistake here and there. Small ones, somewhere near the bottom.",
          later: "I spelled “lozenge” with two z’s for the Cloud Throne. It took four days to come back, and the correction had been underlined.",
        },
        {
          say: "How annoying for you.",
          back: "You’d think so, wouldn’t you. Yet I’ve kept them all. I run sixty springs and an orphanage, and nobody else has read a word I wrote with that much attention since I was widowed.",
        },
        {
          say: "You’re baiting her.",
          back: "I’m keeping an account, young man. If a lonely woman with a palace enjoys a stray comma, it costs me nothing. Mm. Nearly nothing. I did buy a better brush.",
        },
      ],
    },
    {
      id: "xuanji_g_fourth_picking",
      about: ["huaqing"],
      when: { concord: "couple_xuanji_huaqing_1" },
      line: "Hua Qing wrote to forbid me serving her the fourth picking of that mulberry leaf. Bitter, she said. So naturally I brewed a pot the moment it was dry. My dear, it was like licking a gate.",
      replies: [
        {
          say: "So she was right.",
          back: "Horribly. I wrote and told her it was charming. One can’t hand an empress a victory in writing, she’d have it framed. I drank the entire pot so that it wouldn’t strictly be a lie.",
          later: "The Empress has replied about the fourth picking. One line. “You are a poor liar and I hope you had peaches after.” I had, as it happens.",
        },
        {
          say: "You were told not to.",
          back: "I was told not to serve it to her. She was very exact, she always is, and she left herself out of it and me wide open. I think she did it on purpose. Mm. I wonder.",
        },
        {
          say: "You kept the letter.",
          back: "Which letter? The one in my sleeve, or the four under the tea caddy? You’ve grown very sharp, young man. Eat something.",
        },
      ],
    },
    {
      id: "xuanji_g_leaf_count",
      about: ["huaqing"],
      when: { concord: "couple_xuanji_huaqing_2" },
      line: "That mulberry sapling on your terrace has five new leaves. I’ve told Hua Qing four. I report every week, and I always leave one out, and every week I get half a page on the importance of counting.",
      replies: [
        {
          say: "How does she know?",
          back: "She has bribed one of your gardeners for the true figure. With plums. So there’s a man out there with purple fingers who thinks he’s a spy, and he’s never been happier in his life.",
          later: "Six leaves now. I reported five. The Empress’s correction came in the same hour, so either she’s bought a faster gardener or she’d written it beforehand.",
        },
        {
          say: "Just tell her five.",
          back: "And have her write “Noted”? She’s been obeyed for so long, poor soul, that she’d forgotten what it is to win an argument. I lose one a week for her. It’s cheaper than flowers.",
        },
        {
          say: "You’re both ridiculous.",
          back: "At our ages it’s that or knitting. You gave her leave to court me over that tree, as I recall, and stood there with your peaches, looking like a match-making aunt. Don’t you play innocent.",
        },
      ],
    },
    {
      id: "xuanji_g_perfect_cup",
      about: ["huaqing"],
      when: { lovers: true },
      line: "Last week Hua Qing poured me a cup without spilling a drop. The first ever. She set down the pot and looked at it the way you’d look at a horse that had died. So I knocked the table with my knee.",
      replies: [
        {
          say: "Why on earth?",
          back: "Because if she can do it, she’ll stop practising on me, and I’ve grown used to wet sleeves. She mopped it up with such relief. I said how clumsy of me. She said yes, it was.",
          later: "The Empress has had my tea table inspected for a fault. The carpenter found nothing. He looked at my knee, young man, and I looked at him, and he wrote down “damp”.",
        },
        {
          say: "Does she know it was you?",
          back: "She’s ruled for three thousand years. She knows which clerk sneezed. But she said nothing and I said nothing, and that’s the nicest conversation we had all day.",
        },
        {
          say: "That’s the best thing I’ve heard.",
          back: "Is it? Mm. I had a hundred and forty years with a man who fell in ponds. I didn’t think I’d get another person to be foolish for. Drink up. You’re looking at me kindly, and it’s putting me off my move.",
        },
      ],
    },
    {
      id: "xuanji_g_chancellor_stomach",
      about: ["huaqing"],
      when: { concord: "kiss_xuanji_huaqing" },
      line: "Hua Qing’s old Chancellor has started sending his formal objections straight to me. The last ran to six pages. I noticed the writing sloped, so I sent peppermint for his stomach. He objected to the peppermint.",
      replies: [
        {
          say: "Did he drink it, though?",
          back: "He objected that the packet was too small. I’ve won over goats that way. By the solstice he’ll be sending me his feet to look at, and the Empress will have to find someone new to mind about us.",
          later: "The Chancellor’s newest objection came with a pressed flower in it. He notes for the record that it fell in by accident. Three times.",
        },
        {
          say: "What does Hua Qing say?",
          back: "That in six hundred years he has never once asked her for anything. She was a little put out. I told her he’s frightened of losing her, that’s all, and that peppermint’s very good for that too.",
        },
        {
          say: "Do you ever answer them?",
          back: "On every point. His ninth asked what I bring to the realm. I wrote, “Soup.” He’s taken advice on it, I hear, and they can’t find a precedent against.",
        },
      ],
    },
    // ---- After the great table ----
    {
      id: "xuanji_g_stolen_cup",
      about: ["yemo", "yunxi"],
      when: { concord: "banquet" },
      line: "I washed up after that supper of ours. Ten women at the table, and I counted nine cups. The missing one was Yun Xi’s. And I’d seen Ye Mo go down the stair holding one sleeve very, very level.",
      replies: [
        {
          say: "An empress stole a cup?",
          back: "With tea still in it. I’m told there’s a shelf now in the Velvet Abyss with one plain cup on it, and that the maids may not dust there. I’ve entered it in my books as broken.",
          later: "Ye Mo sent me ten new cups, gold-rimmed, with no explanation. I sent nine back. One does like to be understood.",
        },
        {
          say: "Did you tell Yun Xi?",
          back: "I told her a cup had gone missing. She went pink and offered to pay for it. She offered before I’d said whose, mind you. They’re a pair of terrible burglars.",
        },
        {
          say: "I’d have taken the wine.",
          back: "Some clerk had that counted before you’d stood up. No, my dear, you’re a man of simple appetites. It’s the ones who take a cup you have to watch.",
        },
      ],
    },
    {
      id: "xuanji_g_ten_asleep",
      about: ["chiyue", "lengshuang"],
      when: { concord: "throne" },
      line: "I woke first, that morning after we ten made our vows. I always do. Chi Yue was talking in her sleep, some old tongue with no edges left on it. Leng Shuang was awake too. She had her hand on the Matriarch’s hair.",
      replies: [
        {
          say: "What was Chi Yue saying?",
          back: "A list, by the rhythm. Names, I should think. Leng Shuang couldn’t follow it either. She just kept saying “Present,” very quietly, after each one, like a girl answering the roll.",
          later: "Leng Shuang asked me whether the Matriarch ever knew. I said no. She looked relieved, and then asked what they might have been like.",
        },
        {
          say: "Did they see you watching?",
          back: "Leng Shuang did. She raised one finger to her lips. I’ve been given orders by emperors with whole armies behind them, and I never obeyed one half so fast.",
        },
        {
          say: "You should have woken me.",
          back: "You were under four of us and a cushion. I thought of it. But you had your mouth open, and there are sights a woman of my years prefers to keep to herself.",
        },
      ],
    },
    // ---- Cloudpeak and the Sanctuary ----
    {
      id: "xuanji_g_smile_bet",
      about: ["shenlian", "guwen"],
      line: "Shen Lian owes me a jar of twenty-year wine. She bet me Gu Wen hadn’t smiled since the tribunal. I said watch, and I had my smallest orphan hand him a boiled sweet she’d already sucked.",
      replies: [
        {
          say: "And he smiled?",
          back: "He took it, inspected it, wrapped it in his handkerchief and said, “Hm. Partially administered.” And then, my dear, up went one corner. Shen Lian says a corner doesn’t count. It’s gone to arbitration.",
          later: "Shen Lian has paid up. It was a very good jar. She’d written on the label, “For winning unfairly, by means of a child.”",
        },
        {
          say: "Does she still hate him?",
          back: "She crossed a courtyard in the rain to see if he’d smile. I’ve hated a few people, young man, and I never once got my shoes wet for it.",
        },
        {
          say: "Who’s the arbitrator?",
          back: "I am. She agreed to it before she’d thought. That’s how she lost her best cauldron tongs as well, but we don’t bring that up while she’s holding anything hot.",
        },
      ],
    },
    {
      id: "xuanji_g_paving",
      about: ["xiuyin"],
      line: "Somebody has been moving the paving stones outside my pavilion at night, half an inch at a time. I’ve praised the masons for it loudly, at breakfast, in front of Xiu Yin, who studies her porridge.",
      replies: [
        {
          say: "How do you know it’s her?",
          back: "I raised her. I know the print of her left heel, and there’s only one soul in the south who’d lose sleep over a crooked line. It’s cured the draught under my door, too. She’d noticed I had one.",
          later: "I told Xiu Yin I’d miss the draught. This morning there’s the thinnest breath of air by my chair, just enough to cool a cup.",
        },
        {
          say: "Why not just thank her?",
          back: "She’d stop. If you look straight at that child she vanishes like a deer. So we do it sideways. I thank the masons and the masons have the sense to look modest.",
        },
        {
          say: "She does it here too.",
          back: "Then Cloudpeak’s hers. She never straightens a floor she means to leave. I waited nine years for her to do it at home, young man. You had her for less, and I’ve only just forgiven you.",
        },
      ],
    },
    {
      id: "xuanji_g_soup_lesson",
      about: ["xiuyin", "yaoling"],
      when: { lovers: true },
      line: "Xiu Yin asked me for the soup. My one soup, that I made her every evening when she was small and wouldn’t speak. She wants to cook it for Yao Ling. I hadn’t the courage to mention that Yao Ling drinks through her feet.",
      replies: [
        {
          say: "What happened?",
          back: "Xiu Yin carried it all the way across the terraces without a ripple. Yao Ling looked into the bowl, hitched up her hem and stepped in. She said it was the best she’d ever had. She was crying a little.",
          later: "Yao Ling has asked for the soup again. Xiu Yin now makes it in a washtub. She came to ask me about quantities, and it was the longest talk we’ve had in a year.",
        },
        {
          say: "She came to you for it.",
          back: "Yes. She stood at my elbow and wrote down everything, even where I scratch my nose. I made her take that out. It’s in there still, I saw it: “pause, nose.”",
        },
        {
          say: "They suit each other.",
          back: "One hardly speaks and the other never stops. It’s an old recipe, and the best kind. I was the quiet one in mine, if you can credit it. Song Heng could talk through a landslide.",
        },
      ],
    },
    {
      id: "xuanji_g_violets",
      about: ["yaoling"],
      line: "When Yao Ling lived with us she paid for everything in pressed violets, and she still does. There’s a baker in the mint row who’s been taking them for thirty years. He gives change. In daisies.",
      replies: [
        {
          say: "And the baker’s not ruined?",
          back: "I settle his account at the new year. He tried to refuse, once, and showed me the drawer. Thirty springs of violets, laid flat in flour paper, and every one of them had kept its colour.",
          later: "The baker’s daughter married last week. She wore Yao Ling’s violets, all thirty years of them, and there was a bee at the ceremony that wouldn’t be put off.",
        },
        {
          say: "She paid me in a daisy.",
          back: "Then you’d overcharged her and she was giving you change. Keep it somewhere dry. I’ve seen men killed over worse currency, and I’ve seen kings with none of that kind at all.",
        },
        {
          say: "Someone should explain money.",
          back: "I tried. I put a silver piece in her palm and she asked what it grew into. I said, “Trouble, mostly,” and she handed it back to me with such pity.",
        },
      ],
    },
    {
      id: "xuanji_g_coughs",
      about: ["guwen", "linyue"],
      line: "There’s a cough going round my mint row that attacks widows over sixty, only on the days Gu Wen comes to call. Lin Yue took it for a plague, bless her. She’d boiled forty masks before anyone could bear to explain.",
      replies: [
        {
          say: "Does Gu Wen know?",
          back: "He took Widow Fu’s pulse, looked at her best earrings, and prescribed a walk before breakfast. She’s never been fitter. She’s in a rage about it, she had to invent a hip.",
          later: "The hip has spread. Four of them now. Gu Wen has prescribed dancing, and I’m told he stayed to demonstrate one step.",
        },
        {
          say: "Poor Lin Yue.",
          back: "She blushed to the collar, and then she gave out the masks anyway, since they were clean, and every one of those old frauds wore hers for a week. You’d have to be made of wood to disappoint that girl.",
        },
        {
          say: "Had you a cough yourself?",
          back: "Young man. I’ve had that good physician’s fingers on my wrist, and I’ve had yours. I know perfectly well which one makes the count go wrong.",
        },
      ],
    },
    {
      id: "xuanji_g_tenth_day",
      about: ["liuqing", "sutang"],
      line: "Every tenth day your Inner Pavilion comes to me for tea and quarrels. Last time it was Liu Qing and Su Tang, over which of them had sold you the green sash. Both had. The same sash, to the same man.",
      replies: [
        {
          say: "I wondered about that.",
          back: "And you said nothing and paid twice. I told them so. There was a silence, and then Liu Qing took out half the money and Su Tang took out a third, and nobody would discuss the rest.",
          later: "The green sash is up for sale again. I thought you’d like to know. Su Tang’s calling it “formerly the property of a gentleman”.",
        },
        {
          say: "How did you settle it?",
          back: "I poured, and let them shout until the pot was empty. By the second cup they were planning to sell you the hat that goes with it. My advice is to look surprised.",
        },
        {
          say: "It’s a handsome sash.",
          back: "It’s a curtain tie, my dear. From my guest room. I’ve been hunting for it since the frost. It does suit you, though, and I’ve told the curtain so.",
        },
      ],
    },
    {
      id: "xuanji_g_under_table",
      about: ["waner", "qingxue"],
      when: { lovers: true },
      line: "Ye Wan’er and Su Qingxue sat at my table for two hours insulting each other’s poetry. Beautiful stuff. I dropped my spoon in the middle of it. Under the cloth, my dear, they’d hooked their ankles together like a pair of scissors.",
      replies: [
        {
          say: "Did they know you’d seen?",
          back: "Wan’er did. She didn’t miss a word, she only winked and called Qingxue’s third stanza a crime against geese. Qingxue went on arguing with her ears bright red.",
          later: "They came again, Wan’er and Qingxue, and I’d laid a longer cloth. Neither of them remarked on it. Wan’er left my girl a scandalous tip.",
        },
        {
          say: "Was the poetry that bad?",
          back: "Wan’er’s was wicked and Qingxue’s was sincere, so each of them thought the other’s was indecent. I’d have paid at the door. In a manner of speaking I did, they ate eleven cakes.",
        },
        {
          say: "They fight the same in council.",
          back: "Then have a look under your council table one day. Go carefully, though. At your age you’d be shocked, and at mine I’d want a chair.",
        },
      ],
    },
    {
      id: "xuanji_g_ladle",
      about: ["tieshan"],
      line: "Tie Shan is frightened of my cups. He holds one the way you’d hold a baby bird somebody else had lent you. So I keep a soup ladle behind the kettle, and he takes his tea out of that, and we don’t refer to it.",
      replies: [
        {
          say: "How many had he broken?",
          back: "None. That’s what’s so sad about it. He’s never broken one in his life, he only lay awake expecting to. A big gentle man is told “careful” so often he starts to believe he’s a landslide.",
          later: "Tie Shan asked for a cup today. A real one. He drank it down to the leaves, set it on the saucer, and the whole tea house pretended to be very busy.",
        },
        {
          say: "I’d like a ladle too.",
          back: "You have small elegant hands and no excuse. But I’ll own the tea does taste better from it. Come round the back when he’s here and I’ll find you a gravy boat.",
        },
        {
          say: "Do the orphans like him?",
          back: "They climb him. I found him last month sitting in the court with seven of them asleep on him and a leg gone dead, whispering to ask whether I knew what time their supper was.",
        },
      ],
    },
    {
      id: "xuanji_g_rain_bet",
      about: ["moqing", "lingxiao"],
      line: "Mo Qing told me it would stay dry for the market. The great oracle. My knee disagreed, and Ling Xiao held the stakes. By noon he was standing under my awning, wet to the waist, handing me eleven silver.",
      replies: [
        {
          say: "What did Mo Qing say?",
          back: "“Ah.” He turned his face up into it and said, “Ah,” and then he asked very courteously whether the knee ever does weddings or sieges. I’ve known seers for two centuries, and he’s the first to be a good sport.",
          later: "Mo Qing came by to consult the knee. In person, with cake. I said snow by the tenth. He has issued it under his own name, the wretch.",
        },
        {
          say: "Why was Ling Xiao wet?",
          back: "He’d gone out with the canvas to cover Granny Hou’s basket stall, and then the next, and the next. Forty years a marshal, and he can’t see a line of anything without defending it.",
        },
        {
          say: "Put me down for ten silver.",
          back: "On the knee, or against it? Mm. A cautious man asks first. A wise one looks at which leg I’m rubbing and says nothing at all, and you were very nearly wise.",
        },
      ],
    },
    {
      id: "xuanji_g_soup_line",
      about: ["yanfeiyan", "baizhan"],
      line: "I sent Marshal Yan Feiyan a pot of soup, since the man won’t eat until his soldiers have. It came back scraped clean with a thank-you from the cook’s boy. So I sent another. That one was thanked for by a mule driver.",
      replies: [
        {
          say: "He gave it all away.",
          back: "Every drop. In the end I sent it by Bai Zhan with orders to stand there. He did. He stood in front of the Marshal holding a spoon at attention, he says, until the bowl was empty. It took an hour.",
          later: "Bai Zhan sent me a report on the soup in his own writing. “He ate. I watched. Good soup.” I’ve had royal charters I valued less.",
        },
        {
          say: "Send me the soup instead.",
          back: "You’ve a whole court fussing after your dinner, you spoiled creature. That man has a bent spoon and a conscience. Wait your turn, and bring your own bowl.",
        },
        {
          say: "Stubborn man.",
          back: "He starved with an army once, and he’s been paying it back a bowl at a time. You don’t argue with that sort of debt. You just make more soup than he has soldiers.",
        },
      ],
    },
    {
      id: "xuanji_g_mud",
      about: ["zhaolinyu", "fengzhi"],
      line: "Zhao Linyu has been selling my mud. Forty silver a jar, “Matron’s Secret”. I use it to stop up drains. And when she shipped the first cart, Feng Zhi taxed it as a cosmetic, so now there’s a certificate.",
      replies: [
        {
          say: "Did you demand a share?",
          back: "I asked for the orphans’ roof. Linyu cried real tears, beat me down to half a roof, and then sent the whole roof with a note saying the tiles had been miscounted. She’d die if you knew.",
          later: "There’s a second mud now. “Matron’s Secret, Reserve.” It’s from the other end of the same drain. I’ve been asked to be mysterious if anyone calls.",
        },
        {
          say: "Does the mud do anything?",
          back: "It’s mud. But the ladies must lie down quietly for an hour with nobody speaking to them, and they get up looking ten years younger. I could have told them that for nothing.",
        },
        {
          say: "I bought six jars.",
          back: "Oh, my dear boy. For whom? No, don’t tell me. Take them home, and if your roof ever leaks you’ll be very glad of your vanity.",
        },
      ],
    },
    {
      id: "xuanji_g_still",
      about: ["hanfeng", "luchen"],
      line: "Han Feng has a still. He thinks it’s a secret. It’s behind the old kiln, and I found it by the water: somebody was borrowing from my fourth runnel at two in the morning, and he’d posted Lu Chen as the lookout.",
      replies: [
        {
          say: "Lu Chen can’t lie, though.",
          back: "He can’t even stand casually. I came round the corner in my slippers and he saluted and announced, “There’s nothing here, Matron!” Behind him the nothing was going glug, glug, glug.",
          later: "I called on the kiln again. Lu Chen had been given a sentence to learn: “We are admiring the bricks.” He said it to me before I’d reached the gate.",
        },
        {
          say: "Is the wine any good?",
          back: "It took the glaze off my cup. I told Han Feng his water was too hard and his patience too short, and now I look in on Thursdays. As a consultant, you understand.",
        },
        {
          say: "Leave the man his hobby.",
          back: "I mean to. A soldier who’s making something that takes a year to be ready is planning to be alive in a year. I’ve been waiting for that one to start.",
        },
      ],
    },
    // ---- What you did ----
    {
      id: "xuanji_g_buried_cauldron",
      about: ["guwen"],
      when: { flag: ["mu_qingyang_released"] },
      line: "I went to see where Mu Qingyang buried that cauldron. There’s balsam growing on it already. He comes to Gu Wen at dawn with a notebook, and he’s spent a month learning to boil water. I’d have eaten him alive once, that boy.",
      replies: [
        {
          say: "You wanted him punished?",
          back: "For an afternoon. That thing would have drunk my springs dry and killed me into the bargain. Then he asked Elder Lu, very quietly, if he might help carry the buckets. You were right to leave him his hands.",
          later: "Gu Wen let the boy treat his first patient. A goose, with a sprain. It bit him twice, and he told me about it as if he’d been knighted.",
        },
        {
          say: "Is he any good at it?",
          back: "Gu Wen says, “Hm. Slow.” I’ve heard Gu Wen use that word of three people in his life, and all of them ended up teaching.",
        },
        {
          say: "I wasn’t sure at the time.",
          back: "I know. I was watching your face over my cup. You had a year of our harvests in your fist and you opened it. I decided about you then, young man, and I’ve not revised it much.",
        },
      ],
    },
    {
      id: "xuanji_g_leashed_cauldron",
      about: ["shenlian"],
      when: { flag: ["mu_qingyang_exploited"] },
      line: "Shen Lian visits that tamed cauldron of yours. She says it’s to inspect the work. I followed her. She was sitting beside it with a cup of wine, telling it off for its attitude, and it was humming.",
      replies: [
        {
          say: "Does Mu Qingyang mind?",
          back: "He thinks the whole arrangement was his own idea. It was neatly done, young man, and a little wicked. I’ve run a household that way for years. But pay him well, or I’ll tell him.",
          later: "Shen Lian has begun leaving the cauldron her burnt batches to finish up. She says it’s waste disposal. She’s named it, but she won’t tell me what.",
        },
        {
          say: "Should I have destroyed it?",
          back: "Mm. It tried to swallow my springs. I’d have had it for a flower-pot. But I’ve seen what you carved on its lip, and I’d rather have a bad dog on your chain than a clever one loose.",
        },
        {
          say: "What does it hum?",
          back: "One note. Shen Lian insists it’s flat. She hummed the right one at it for a quarter of an hour, and I went home before either of them could ask me to judge.",
        },
      ],
    },
    {
      id: "xuanji_g_stood_in_front",
      about: ["linyue"],
      when: { flag: ["correction_shielded"] },
      line: "The day you let the sky strike you in our place, Lin Yue packed for it. She had bandages, two splints and a flask in her apron before the first word fell. I asked who’d told her. She said, “Nobody. I just know him.”",
      replies: [
        {
          say: "She never said a word to me.",
          back: "She wouldn’t. She patched you, she told you you’d been very brave, and then she came round to my rooms and was sick in a bucket. I held her plait. Don’t let on you know, just be nice to her on wet days.",
          later: "You were nice to Lin Yue, I hear. She’s been singing in the drying shed. She’s very flat, and I’ve forbidden anyone to notice.",
        },
        {
          say: "I’d do it again.",
          back: "That’s what I told her. She sighed and asked if I had a bigger flask. You ought to marry some of these women, young man, if only so they can be cross with you officially.",
        },
        {
          say: "Were you frightened?",
          back: "I had a tray in my hands, and I set down each cup without a sound. It’s how I do frightened. If you ever hear me clatter, my dear, it’s only a mouse.",
        },
      ],
    },
    {
      id: "xuanji_g_aunties_ring",
      about: ["qingcheng"],
      when: { office: { id: "spymaster" } },
      line: "Your Spymaster’s office knew about the bridge at Three Willows on the ninth. My washerwomen knew on the seventh. Gu Qingcheng heard about it and came down to the runnel herself, very elegant, to offer them wages.",
      replies: [
        {
          say: "Did they take them?",
          back: "They felt the silk of her sleeve, asked who was feeding her, and told her that what she was offering for a month was less fun than an ordinary Tuesday. She stayed four hours. She wrung out two sheets.",
          later: "Qingcheng was back at the runnel. She’d brought her own washboard. She says it’s a cover, and it has her initials on it.",
        },
        {
          say: "Why didn’t you tell me on the seventh?",
          back: "I did. I said your bridge had a cough, and you said, “Lovely, thank you,” and ate a peach. You must learn to listen to an old woman when she’s passing the fruit.",
        },
        {
          say: "They should run the empire.",
          back: "They do, darling. They only let the rest of us sign for it. If ever they stop talking when I walk past, I’ll pack a bag.",
        },
      ],
    },
    {
      id: "xuanji_g_blank_line",
      about: ["xinglan"],
      when: { unwritten: "xuanji" },
      line: "When my thread turned I asked Xing Lan to look up what the great book says of me now. She was gone an hour. She came back with dust on her nose and said, “It stops halfway through a sentence.”",
      replies: [
        {
          say: "Which sentence?",
          back: "“The Matron pours tea for the hero, and”. That’s all of it. Xing Lan had checked the binding. I’ve been wondering how to finish it, and this morning I put, “sits down.”",
          later: "I finished another sentence for Heaven. “The Matron was asked to help with the drains, and went for a walk.” Xing Lan has filed it.",
        },
        {
          say: "Were you frightened?",
          back: "I thought I would be. Then I thought of all the women I know who’d give their teeth to have nobody expecting them anywhere. I had a second breakfast, my dear. I may take it up.",
        },
        {
          say: "And Xing Lan?",
          back: "She read me that unfinished line three times, and the third time her voice wasn’t quite steady. She’d read my ending before, you see. She was glad to have lost the place.",
        },
      ],
    },
    {
      id: "xuanji_g_since_the_wedding",
      about: ["chilian"],
      when: { wed: "xuanji" },
      line: "Since you married me, Chi Lian sends me advice. On wives. “Never get up first.” “Let him think he found the tea himself.” The woman has slept alone in silk till noon for as long as I’ve been alive.",
      replies: [
        {
          say: "Is any of it good?",
          back: "The one about letting you warm the sheets first was sound. The one with the honey I read twice and hid from the orphans. She means it as a present, you know. It’s how she gives them.",
          later: "A new page from Chi Lian. “Quarrel on a full stomach.” That one’s worth a dowry. I’ve copied it out for the girls in the mint row.",
        },
        {
          say: "What did you tell her?",
          back: "That I’d done a hundred and forty years of it already and might know a thing or two. She answered, “Then why aren’t you writing to me?” Mm. So now I do.",
        },
        {
          say: "I did find the tea myself.",
          back: "Of course you did, my dear. On the third shelf at eye level, with the lid off. You were so clever about it. Your move, I think.",
        },
      ],
    },
    // ---- Late at night ----
    {
      id: "xuanji_g_province",
      night: true,
      about: ["huaqing"],
      when: { lovers: true },
      line: "Hua Qing governs in her sleep, did you know? She lies there straight as a brush and hands down rulings. Last week she gave me a province. The one with the good plums. I got it witnessed by the teapot.",
      replies: [
        {
          say: "Did you wake her?",
          back: "And lose my plums? I said, “Thank you, Majesty,” and she said, “Do not thank me, it floods,” and rolled over onto my hair. I lay there pinned until dawn, a very rich woman.",
          later: "She ruled again last night. Two years’ hard labour for whoever moves her pillow. My dear, I’m already serving it.",
        },
        {
          say: "What did she say of me?",
          back: "You’re an ongoing matter. She was quite distinct. She said, “The villain may approach,” and held up the edge of the blanket. To nobody. I thought you ought to know you’d been granted.",
        },
        {
          say: "Three’s warmer. In that cold hall.",
          back: "Mm. Is it a hint, young man, or a petition? She likes them in writing. I’m far less strict. Finish the game, bring the wine, and wipe your feet before you get in.",
        },
      ],
    },
    {
      id: "xuanji_g_what_he_does",
      night: true,
      about: ["shenlian"],
      when: { joint: "peaches_and_old_wine" },
      line: "Shen Lian and I compared notes on you, after that evening with the peaches. She takes hers in a ledger. I’ll tell you one thing out of it: under “habits” she’s put a line about your ears, and then a drawing.",
      replies: [
        {
          say: "What about my ears?",
          back: "That they go warm a full minute before the rest of you has made up its mind. She’s timed it. I said a lady wouldn’t. She said a lady had held the candle, and that’s true, I did.",
          later: "Your ears, my dear. Just then. I’m only saying it because Shen Lian made me promise to keep up the record.",
        },
        {
          say: "What did you write?",
          back: "I don’t write such things down. I told her you laugh in the dark like somebody who’s been let off school, and she stopped scribbling and said, “Yes. That.” So there. You’ve been discussed.",
        },
        {
          say: "Burn that ledger.",
          back: "She has a second copy with the wine. Your only hope is to bribe us both, and we’re neither of us cheap. Peaches would open the negotiation. You know how it goes after that.",
        },
      ],
    },
    {
      id: "xuanji_g_feng_ling_asks",
      night: true,
      about: ["fengling"],
      line: "Feng Ling asked me how one is supposed to be gentle, in bed. Straight out, over dumplings, in the voice she uses for cavalry. Three tables went quiet. I had to put my chopsticks down.",
      replies: [
        {
          say: "What did you tell her?",
          back: "To go slowly enough that she could stop and laugh. She wrote it on her wrist. Then she asked if it was the same for the man, and I said, “Oh, you try it and see what he does.” Well? Has she?",
          later: "Feng Ling told me it worked. Also at the top of her voice, also over dumplings. I’ve had to buy that eating house a new door curtain, for our privacy.",
        },
        {
          say: "She’s gentler than she thinks.",
          back: "I know it, and you know it, and that horse of hers knows it. But she’d sooner be told she’s doing it wrong than be caught doing it by accident. Don’t tell her. Just be very gentle back.",
        },
        {
          say: "You could give lessons.",
          back: "I do, my dear. I’ve one pupil at the moment. He’s quick, he’s willing, and he will talk about other women when it’s past midnight and I’ve taken my pins out.",
        },
      ],
    },
    {
      id: "xuanji_g_moth",
      night: true,
      about: ["linyue", "chilian"],
      line: "The first time I crossed Cloudpeak’s courtyard after a night with you, I met Chi Lian. She took one look, plucked a leaf out of my hair and said, “At last.” Then little Lin Yue came by, blushed for all three of us, and gave me a pear.",
      replies: [
        {
          say: "Everybody knew?",
          back: "My dear, I was humming, and I’d buttoned my robe to the wrong side. The goose knew. Two hundred and thirty years of dignity, and I came by looking like a well-shaken quilt.",
          later: "I had another leaf in my hair this morning. Your fault. I walked twice round the pond with it in, to see who’d mention it.",
        },
        {
          say: "What did you say to them?",
          back: "To Lin Yue, thank you. To Chi Lian I said I’d been gardening. She asked what I’d planted, and I’m afraid I told her, and she had to sit down on a wall.",
        },
        {
          say: "How was the pear?",
          back: "Perfect. I ate it in the sun with my shoes off. I’d been so afraid I should feel I’d mislaid Song Heng, and there he was, as usual, pleased for me and facing the wrong way.",
        },
      ],
    },
  ],
  news: {
    conquest: [
      {
        line: "So you’ve taken the {realm}. My washerwomen had it before your herald did. They’d like to know whether the wells there are decent, and whether you’ve eaten anything since Tuesday.",
        replies: [
          { say: "The wells are fine.", back: "And the second question you’ve stepped round, like a man avoiding a puddle. There’s a dish beside the board. Eat while you lose, young man, it saves time." },
          { say: "Ask me how I won.", back: "I’ve heard four versions already, and you’re taller in each. I’ll ask you something duller. Who’s seeing to their widows this week? Good. If you know that, you did win." },
        ],
      },
      {
        line: "The {realm}, now. When a new place falls to you I send tea to the oldest woman living there. She’ll know where the roads flood and who’s robbing whom. You send garrisons, I send oolong.",
        replies: [
          { say: "What did she say?", back: "That you’re better looking than the last one and not to touch the lower bridge. I’d see to the bridge first. The other thing will keep, and you’ll only get vain." },
          { say: "Oolong beats a garrison?", back: "It’s cheaper to feed, and nobody has ever hidden a goat from it. By spring I’ll have the price of every egg out there. You’ll have a flag." },
        ],
      },
    ],
    arrival: [
      {
        line: "{who} has joined us, I hear. I’ve sent down a cup already. You can learn a good deal from what a person does with a cup they weren’t expecting.",
        replies: [
          { say: "And what have you learned?", back: "It came back washed, and by hand. Mm. Somebody taught that one manners, or somebody never washed up after them. Either way, I’ll pour again tomorrow and find out." },
          { say: "Be kind.", back: "I’m always kind. I’m kind until they forget to sit up straight, and then I hear everything. I’ll have the whole life story by the new moon, and nobody will remember telling me." },
        ],
      },
      {
        line: "I met {who} on the stair, looking for the bath house and too proud to ask. Everyone’s lost here the first week. You really might put up a sign.",
        replies: [
          { say: "Did you show the way?", back: "I said I was going there myself, and we walked. I wasn’t, of course. I’d been twice that day already. My dear, I’m the cleanest woman on this mountain." },
          { say: "Being lost builds character.", back: "Song Heng used to say that, generally from inside a hedge. No, a lamp and a friendly word do it quicker. I’ve asked the kitchen to leave a plate out late this week." },
        ],
      },
    ],
    wedding: [
      {
        line: "So you’ve married {who}. I cried at the bows, had three helpings and danced with somebody’s uncle. As a wedding it had everything. How are the feet?",
        replies: [
          { say: "Sore. Worth it.", back: "That’s the right answer, and the right order. Tell her about the feet, too. A wife likes to know she was danced with by a man in pain." },
          { say: "Not jealous, Matron?", back: "For about as long as it takes to boil an egg. Then she caught my eye over the cup, so happy she looked ill, and I thought, well. There’s plenty of him, he’s a tall man." },
          { say: "Whose uncle was it?", back: "Nobody’s, it turns out. He’d come in for the noodles. Beautiful dancer. I’ve asked {who} to have him at the next one." },
        ],
      },
      {
        line: "I sent {who} a wedding present. A good heavy kettle. Marriage is mostly a question of who gets up to put it on, and I thought she’d better have the weapon.",
        replies: [
          { say: "I’ll be the one getting up.", back: "I know, my dear. That’s why I told her to keep hold of the lid. If you want it back you’ll have to talk to her, and there’s half your troubles settled before breakfast." },
          { say: "Any advice for me?", back: "When she says it’s nothing, sit down. When she says you needn’t stay, stay. And don’t ever praise my cooking to her, for she’ll know you for a liar, and you’ll need your credit." },
        ],
      },
    ],
    unwritten: [
      {
        line: "The kettle boiled over the hour {who}’s thread turned violet. I’d like to tell you it was an omen. I was at the window with my hand over my mouth, and forgot it.",
        replies: [
          { say: "You felt it from here?", back: "Everyone old did. It’s like a stitch let out of a tight coat. I found my own shoulders had come down an inch. I hadn’t known that they were up." },
          { say: "It was their own doing.", back: "It was, and so it should be. You held the lamp, that’s all, and kept your mouth shut. I do know what that second part costs you, young man." },
        ],
      },
      {
        line: "They tell me {who} got up this morning with nothing written down for the rest of time, and spent an hour choosing between two pairs of shoes. I was so happy, my dear, I had to go and count jars.",
        replies: [
          { say: "Which shoes?", back: "The impractical ones. As I’d hoped. When you’ve all the days in the world to fill, you want at least one pair that squeaks." },
          { say: "An hour, over shoes?", back: "Ah, but whose hour was it? Yesterday that belonged to Heaven, and today it was wasted, freely, by its owner. I can’t think of a better way to spend a first one." },
        ],
      },
    ],
    couple: [
      {
        line: "So {who} have found each other out at last. I’ve had two cushions side by side at my table for a month, and they would keep apologising for sitting so close.",
        replies: [
          { say: "You knew, of course.", back: "They’d both stopped finishing their cake. When one woman leaves her cake, she’s dieting. When two do it at the same table, I put out the good candles." },
          { say: "You might have told me.", back: "And have you help? My dear, you’d have written them a speech. Some things want nothing doing to them but the lid left off." },
        ],
      },
      {
        line: "I hear it’s {who} now, hand in hand, and the whole tea house demanding details. I said I’d seen nothing. I’d seen a great deal. There’s a bench of mine that will never be the same.",
        replies: [
          { say: "Tell me everything.", back: "They argued over whose sleeve had caught on whose. For a very long time, and neither of them was tugging. There. That’s all you get until you’ve lost this game." },
          { say: "I’m happy for them.", back: "I can see you are, and it suits you. Plenty of men would be counting what they’d lost. You’ve sat there and counted one more person smiling. Have a peach." },
        ],
      },
    ],
    office: [
      {
        line: "You’ve put {who} in office, seal and all. I sent round a cushion. People always think of the robes, and nobody ever mentions how hard those chairs are.",
        replies: [
          { say: "Was it a good choice?", back: "Ask me when the first bribe’s been offered. It’s usually a ham. If it comes back whole, you chose well. If it comes back with a slice gone, you chose somebody human, and that’s better." },
          { say: "You could have had it.", back: "I had one of those chairs for two hundred years, and I’ve only now got the feeling back. No, let {who} be sensible at people. I’ll do the listening, for nothing, with biscuits." },
        ],
      },
      {
        line: "There was a queue outside {who}’s new door before the seal was dry. I took the line some tea. You’d be surprised what people will tell a woman with a tray when they’re rehearsing for someone else.",
        replies: [
          { say: "Anything I should know?", back: "Two honest quarrels, a boundary ditch, and a man who only wanted to see the ceiling. The ditch is the one with teeth. I’ve passed a note in." },
          { say: "You’re spying on petitioners.", back: "I’m warming them. If they’re calmer when they get inside, and I’m a little better informed, I’d call that a kindness with a handle at both ends." },
        ],
      },
    ],
    realm: [
      {
        line: "{realm}, is it? Come here and let me look at you. Mm. You’ve the same ears. I always worry, with a man who goes up in the world like that, that he’ll leave some part behind.",
        replies: [
          { say: "I feel no different.", back: "No, but you’ve cracked my cup. You picked it up to be polite and it gave a little sigh. Hold the next one as if it had feelings. We’ll have you house-trained by supper." },
          { say: "I nearly did leave some.", back: "I thought so. You’ve a look round the eyes. Sit, then, and don’t talk. The game’s only here to give your hands something to do, and I’m not going anywhere." },
        ],
      },
      {
        line: "Every spring I own rose three inches the night you reached {realm}. I had carp in the herb beds. Next time you improve yourself, young man, a day’s warning, and I’ll move the seedlings.",
        replies: [
          { say: "I’ll pay for the seedlings.", back: "They’ve doubled in size, and one’s flowering out of season. I ought to be paying you. I shan’t, but I ought to. Send the bill to the carp." },
          { say: "Were you proud, at least?", back: "I stood in the wet in my nightgown telling a fish about you. I’ll leave you to decide what that is. The fish was very attentive." },
        ],
      },
    ],
    shadow: [
      {
        line: "You went out and dealt with it yourself. I heard. There’s a tear in that sleeve and you’ve sat down with it turned away from me, like a boy with a broken window behind him.",
        replies: [
          { say: "It’s nothing, really.", back: "Then it won’t mind being looked at. Give me the arm. You can play with the other one, and I’ll take that into account when I’m deciding how badly to beat you." },
          { say: "Better me than them.", back: "I’m sure that’s what you told yourself. Somebody I loved used to walk out of doors with that same face on. Next time, come and tell me you’re going. I’ll only pack you a bun." },
        ],
      },
      {
        line: "The villages say a shadow came over the ridge and you were there before the dogs had finished barking. Three children in my court are playing it now. The smallest is you. She’s very stern.",
        replies: [
          { say: "Does she win?", back: "Each time. She’s added a part where you give everyone cake. I’d think about that, if I were you. She’s set a standard, and people will be looking at your pockets." },
          { say: "Who’s playing the shadow?", back: "My bolster. It’s been killed eleven times since noon and there are feathers in the soup. You’ve a good deal to answer for, young man." },
        ],
      },
    ],
    ruling: [
      {
        line: "They’re chewing over your ruling at the runnel. I heard it argued both ways between two wet shirts. You’ve satisfied about half of them, and in my experience that means it was fair.",
        replies: [
          { say: "Which half are you?", back: "I’m the one with the tray. But I’ll say this: you let both of them finish talking. I’ve known judges with beards to their knees who never learned it." },
          { say: "I lost sleep over it.", back: "Good. When it stops costing you any, come and tell me, and I’ll take the seat away from you myself. Now drink that, it’s chamomile, and don’t argue." },
        ],
      },
      {
        line: "I had your last petitioner in for tea on the way home. They always stop, it’s a long stair. I shan’t repeat what I was told. You’ll be pleased with it, or you ought to be.",
        replies: [
          { say: "Give me a hint.", back: "The word was “listened”. I’ve heard folk come down from thrones saying “mercy” and “justice” and a few things I’d wash a child’s mouth for. That one’s a good deal rarer." },
          { say: "You’re interfering again.", back: "I’m two hundred steps below your gate with a kettle. If that’s interfering, so is a bench. Sit up, you’re slouching on your king." },
        ],
      },
    ],
  },
  tables: {
    lost: [
      {
        line: "You were at {game} with {who}, and you lost. Don’t look so startled, it’s in how you put down your hat. A winner throws it.",
        replies: [
          { say: "It was very close.", back: "I’m sure. I’ve heard it was close from men carried home on doors. Here, sit. I’ll beat you gently for the first half, so you can get your breath back." },
          { say: "I was distracted.", back: "By {who}, or by thinking up what to say if you lost? Mm. You’ve a nice honest wince. I should hang on to it, it makes people want to feed you." },
        ],
      },
      {
        line: "{who} came past here from your table with a very straight face and something of a skip. I didn’t ask about the {game}. I just poured two cups and waited, and out it came.",
        replies: [
          { say: "I’ll never hear the end.", back: "It’ll last you a week. I’d bring it up yourself, tonight, in company, with admiration. Nothing spoils a triumph quicker than a loser who’s enjoying it." },
          { say: "What did I do wrong?", back: "You played to be liked, I expect. You do that. It’s very winning everywhere except at {game}. I’d never cure you of it, it’s half of how I get my own way." },
        ],
      },
      {
        line: "Lost at {game}, did you, my dear? Then you’ll want something sweet, and to be told {who} was lucky. I can do the first. I’m too old to start fibbing for free.",
        replies: [
          { say: "What would a fib cost?", back: "Your next turn. No? Then you’ll have it plain. {who} saw further than you did, and went on being pleasant about it. That’s twice you were beaten in one sitting." },
          { say: "I’ll take the sweet.", back: "Sensible. That’s lotus paste, and that one’s a mistake of mine, don’t touch it. There. Defeat’s just hunger with an audience, I’ve always found." },
        ],
      },
    ],
    won: [
      {
        line: "I hear you beat {who} at {game}. Then you’ll be strutting, and careless, and leaving your left side open. Do sit down, young man. I’ve been hoping for this all day.",
        replies: [
          { say: "I never strut.", back: "You came through that door sideways to let your shoulders in. I’ve had peacocks with better control. Make your move, and mind the furniture." },
          { say: "I’m taking you on next.", back: "Brave boy. I’ll even give you the opening. There’s nothing I like so well as a man who’s won once today and thinks that it was a habit." },
        ],
      },
      {
        line: "So {who} lost to you at {game}. You were gracious about it, I trust? A bad winner sleeps badly. I put it down to all the kicking.",
        replies: [
          { say: "I gave them a rematch.", back: "And you’ll lose it on purpose by one point, if you’ve been listening to me at all. Nobody ever forgot a friend who could do that without being caught." },
          { say: "I may have gloated slightly.", back: "How slightly? Mm. As much as that. Send round a plum cake with no message. {who} will think you’re either sorry or plotting, and both are flattering." },
        ],
      },
      {
        line: "Word is you took the {game} off {who} today. My cook had money on it. She won’t say which way, but I’ve been given yesterday’s soup.",
        replies: [
          { say: "I owe her an apology.", back: "You owe me a fresh soup. She’ll come round, she backs whoever I’m playing, against me, every time. She says somebody has to be on the side of hope." },
          { say: "She’ll know better next time.", back: "She said just the same of you. Now play me, and lose nicely, and by supper we may all be forgiven and there’ll be dumplings in it." },
        ],
      },
    ],
  },
  views: {
    yunxi: "She keeps a mountain of mist and lets it do her blushing for her. We’ve written for years, one woman with too much water to another. She asks after every orphan by name. If you want the truth of her, never watch the face, my dear. Watch what’s creeping round her ankles.",
    chilian: "All that lounging is hard work, you know. She hears every footstep on her bridges and she’s never once been caught caring. She sends honey to my orphans and signs it with a smudge. I’d trust her with my life. My peaches I’d count.",
    fengzhi: "They taught that girl the price of everything before she could tie a ribbon, and she’s spent her life checking whether it was so. She sits on my cushions as if they’d charge her rent. Give her time. She laughed here once, and looked round to see who’d done it.",
    lengshuang: "You could set a level by her. She drinks her tea stone cold because it’s only ever been handed to her that way, so I bring hers last, straight off the boil, and stand there. The first time she looked at that steam as though I’d given her a letter.",
    fengling: "Somebody fed that child too late and she’s been making up for it ever since. She shouts at my door, she breaks a stool, she calls me Granny, and when she’s gone the woodpile’s been stacked. I’ve known courtiers with better manners and nobody with better manners.",
    yemo: "She made a parlour out of a cage, and you want to remember that when she’s being dreadful. She sat in my garden for a whole hour once and named every poisonous thing in it, fondly, like a woman at a school gate. I’ve since moved the foxglove so she can see it.",
    huaqing: "Three thousand years of people standing up when she comes in. And I’ll wager not one of them ever fetched her a footstool. She’s exact, and she’s lonely, and she’s a good deal funnier than anyone up there has the nerve to tell her. Mm. I’ve the nerve.",
    xinglan: "They made her learn everybody’s ending by heart before she’d had one birthday party. Mine too, I dare say. She looks at my hands sometimes, and then very quickly at the view. I don’t blame a girl for what was put in her hands. I give her cake. She takes notes.",
    chiyue: "She calls me “girl”, and I could kiss her for it. Everyone’s in such awe of what she tore, and nobody asks who used to do her hair. I did ask. She was quiet for so long that the tea went cold, and then she told me, and it was the best afternoon I’d had in years.",
    linyue: "My aunties fight over who’s to have her for a daughter-in-law, and I’ve told them they’re too late. She can’t say no, that girl, and I know where that road goes, for I walked it. I make her practise on me. Last week she refused a biscuit. We were both so proud.",
    waner: "She called me auntie before she’d taken her hat off, and left me lotus seeds for the joints. There’s a girl who learned early that if she played the wicked one, nobody would ask if she’d been hurt. I let her play. I just keep a chair near the fire, and don’t mention it.",
    qingxue: "She bows to my kettle. I’ve told her that she needn’t. She’s so afraid of being rude that she once finished a cup with a bee in it. Underneath there’s a hungry, funny girl, and I’ve seen her eye the fried bread. I leave the plate and go to look at the orchids.",
    shenlian: "My oldest friend that isn’t buried. She’s vain about her pulse-taking, she cheats at dice, and she cried on my kitchen floor once for a teacher who’d burned her future, and then asked if there was any pickle. If you ever hurt her I’d have to choose something slow. I know hundreds.",
    ruoxi: "Sturdy as a gatepost, and about as chatty. She brought me stockings she’d knitted, one for a woman and one, I think, for a horse. I wear them both. She told me my elbow was a disgrace when I poured, and I gather that among her people we’re now engaged.",
    qingcheng: "She takes the chair that faces the door, and drinks when I’ve drunk. Sixteen, she was, when they gave her to that man, and she’s been reading rooms ever since. I don’t ask her anything. I tell her a silly thing about myself each visit, and last month she gave me one back.",
    sutang: "Ha. She’d named every one of my teapots before she sat down. The fat one’s Drips. I’ve owned that pot since the old Emperor, and I can’t call it anything else now. She does all the pouring, that child. So when she’s here I take the pot off her, and she goes very quiet.",
    luchen: "He carried water for me for two days because he’d stepped on a marigold. He’s got two boots with names and one honest thought at a time, and he gives it his whole attention. I had a Little Tadpole just like him, who sank eleven times. They turn out the best of anybody.",
    hanfeng: "Boils his greens grey and thinks he’s fooling people with that growl. He sits where the draught is so nobody else will have to. Soldiers like him come to my springs for the knee, and stay for the quiet. I like him very much. I’ve told him so. He looked at his boots for ten minutes.",
    mingyue: "“Darling,” she says, to me, to the goose, to the bucket. She’ll lift a tune out of your mouth and have it sold by nightfall. She heard me hum something of Song Heng’s once and stopped dead. She played it back to me, with all his wrong turnings left in. I had to see to the kettle.",
    huaqian: "She came in through my window the first time, and I said the door was open, and she looked quite put out. Now she knocks. On everything. She knocked on a melon last week. My cats walk her home. An animal’s a better judge of a past than most magistrates, I find.",
    xiewuyou: "A polite young man who’d copied so many hands he’d mislaid his own. He wrote me out a tea list in the style of a dead empress, and I asked him for it plain. It took him all afternoon. It’s hanging in the shop. A bit crooked, and I wouldn’t part with it.",
    zhaolinyu: "She’d sell you your own hat and send you home grateful. I adore her. But I’ve noticed she always asks what a thing costs me, never what it’s worth, and she asks it softly. Nobody taught that girl she could be given something. I’m working on it. She keeps trying to pay.",
    liuqing: "Best liar I’ve ever poured for, and she’s never told a cruel one. She runs a houseful of girls the way I run my orphans, all scolding and second helpings. We sit on the back step sometimes with our shoes off, two old madams, and nobody’s allowed to be charming.",
    baizhan: "He doesn’t say much, and he says it to the horse. I asked if he liked the tea. He thought about it, honestly thought, and said, “Good roof.” I knew what he meant. It’s the nicest thing anyone’s said about my house since the man who built it.",
    yaoling: "Three hundred years old and still delighted by worms. She spent whole summers in my beds, my garden beds, thank you, and the lettuces have never been so conceited. She’ll make my granddaughter very happy or very muddy. I’ve bought more soap, and I’ve kept my mouth shut.",
    xiuyin: "She came to me two months old, in the flood year, and furious about it. She’s mine. When she was small she didn’t speak for three years, and I’ll tell you what I tell everybody: she was never silent. You had to listen lower down. She’d say I’m making a fuss. With one eyebrow.",
    guwen: "I’m supposed to choose between him and Shen Lian, and I never have. He told the truth at that tribunal and it cost the pair of them twenty years. He knows. He brings me ginger every winter and never says what for. I put it in the soup. She’s eaten it, and I’ve never said a word.",
    qinshuang: "She came for the snow-tea and ended up dancing with my broom. She let the broom lead, I’m told that’s a concession. I like a girl who loses a race and grins. She asked me what happens when you run out of rivals. I said you get friends, dear, and they’re much more tiring.",
    yingxue: "Three winters in a tower by herself, and she still leaves a place for somebody at the table. She praised my roof beams, then she fell asleep in the wood-store with two dogs that aren’t mine. I put a quilt over the lot. In the morning it had been folded, in eight, with a feather on it.",
    yanfeiyan: "The saddest shoulders in the army. He thanks the girl who sweeps. He carries bread in his pockets still, for whoever turns up hungry, and it’s ruined the hang of that coat. I’ve buried a husband the empire was wrong about. So we don’t discuss empires. We discuss mules.",
    duguxue: "She sat by my pond sharpening that sword at the wrong angle, and I couldn’t stand it, so I told her. Nobody had ever corrected her before without bleeding for it. She did it again, right, and said, “Hm.” Next day there was a fish on my doorstep. With one bite gone.",
    yanming: "Ha, that one! She laughed so loudly at my smallest teaspoon that she cracked it, and then she sat up all night and made me another. It’s got a dragon on the handle the size of a grain of rice. She hid her hands under the table at supper. I told her where I got my scalds.",
    tieshan: "If I’d a daughter to marry I’d have had him kidnapped. He plaits hair better than I do. There’s always a child asleep on him, or a goat. He told me a joke about a ladder, and laughed before the end, and I’ve never found out how it finishes. I hope I never do.",
    meiying: "She came as me, once. My own face, my own robe, sitting in my chair. I said, “Sit up, Xuan Ji, you’re a disgrace,” and took her order. She laughed until the ears popped out. You can’t catch a fox by unmasking her. You offer the mask some cake, and wait.",
    shuyao: "She salts every bowl for people who aren’t coming, and I understand that better than I’d like to. I lay Song Heng’s cup out on festival days. She noticed, and the next time she’d brought him a little lamp. She’s been waiting for so long. I always make sure I’m early for her.",
    yanluo: "Everybody goes stiff when he comes in. I’ve met the men who killed my husband, dear, they had lovely manners and clean cuffs. That one stands in the rain because his boots are muddy. I give him the seat by the stove. He judged our marrows last autumn and was scrupulous.",
    shenyi: "She asked if she might be permitted to enjoy the tea. Permitted! They took a child up into those clouds, and taught her to stand still. I told her there’s a puddle behind the bath house nobody uses. I didn’t say what for. She was gone some time, and came back with wet hems.",
    qingmo: "She wrote down the hour, the leaf and the weather, and forgot to drink it. Six hundred years of other people’s history, and nobody’s ever asked how her week was. I asked. She said, “Which week?” So we picked one, long ago, with a boat in it, and she told me.",
    lingxiao: "He’s so handsome it’s practically a public service. The mint row closes when he goes by. And he’s no idea what to do with an afternoon, poor man, he inspects it. I asked him to hold some wool for me. He held it like a parley flag for two hours. He’s asked if there’s more.",
    moqing: "Ah, he’s a rascal with a beautiful voice. He tells my aunties terrible fortunes with great tenderness, and they queue for it. He once told me I’d be happy again, and I asked when, and he said, “What time do you open?” I don’t think that it was the stars talking.",
  },
};
