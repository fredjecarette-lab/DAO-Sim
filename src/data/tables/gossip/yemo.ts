import type { TableGossip } from "./types";

// Empress Ye Mo's gossip: short, wicked, delighted. She reads every report on everybody and only repeats the good ones. She is
// always caught out being fond of people. She and Fairy Yun Xi tell the same stories from two ends (yunxi.ts): the stolen
// orchid, the fox's thirty earrings, Granny Wen's cup, the weather letters, the mittens.
export const GOSSIP_YEMO: TableGossip = {
  id: "yemo",
  talks: [
    // ---------------------------------------------------------------- Yun Xi
    {
      id: "yemo_g_orchid",
      about: ["yunxi", "meiying"],
      when: { concord: "couple_yunxi_yemo_1" },
      line: `I’ve been robbed. The night it rained I went down to the Shaft with three red orchids in my hair, and I came up with two. Four centuries of Mei Ying, darling, and in the end it’s a cloud that picks my pocket.`,
      replies: [
        {
          say: "You felt it go?",
          back: `Naturally. It was very bad at it. It tugged twice, and patted the place afterwards. *She touches the side of her head.* I held perfectly still. I’ve never been so well behaved for a thief.`,
          later: `I still do my hair with two orchids. My maids keep offering me a third, poor lambs. I tell them the place is taken.`,
        },
        {
          say: "Shall I get it back?",
          back: `Don’t you dare. Yun Xi thinks I don’t know. Every time she sees me she looks at my hair and goes the colour of a shrimp. You couldn’t buy that, villain. I have asked.`,
        },
      ],
    },
    {
      id: "yemo_g_fee",
      about: ["yunxi", "meiying"],
      when: { concord: "couple_yunxi_yemo_2" },
      line: `Do you want to know what courtship costs? One earring a night. That was Mei Ying’s fee for carrying a flowerpot up Yun Xi’s stairs, and she’d only take the one. ‘So you’ll think of me,’ she said. Thirty odd earrings!`,
      replies: [
        {
          say: "You could have sent a guard.",
          back: `To carry my heart up a mountain in a pot? They’d have been so respectful about it. I needed someone who’d laugh at me and still not drop it. That’s a very small list, and it’s got a tail.`,
          later: `Mei Ying’s offered to sell me back the thirty earrings. In pairs. She’s been round the bazaar and had the others copied. I can’t tell which are mine, and I’ve never been prouder.`,
        },
        {
          say: "What do you do with the odd ones?",
          back: `Wear them. One jade, one pearl, as though I’d thought of it. Half the court’s doing it now. Minister Gao came in yesterday with a single hoop, and I had to pretend to be reading.`,
        },
      ],
    },
    {
      id: "yemo_g_cup",
      about: ["yunxi"],
      when: { concord: "kiss_yunxi_yemo" },
      line: `I stole something, the night I climbed to Yun Xi. A cup. There’s an old woman halfway up who handed me water, and I’d drunk it before I remembered to have it tasted. It’s blue. It’s got a chip. It’s in my vault.`,
      replies: [
        {
          say: "Ye Mo! That’s Granny Wen’s.",
          back: `I know whose it is! I’ve had a case made. *She lowers her voice.* She said, ‘Drink that, girl, you’re puffing.’ I was. Nobody’s mentioned my puffing since the old dynasty.`,
          later: `Granny Wen has put another cup out on her wall. A hideous one. I went past it twice, in a veil, and I’m almost certain that it’s a trap. I want it dreadfully.`,
        },
        {
          say: "Just give it back.",
          back: `And say what? ‘Madam, We have looted you’? I sent her a silver one instead. She keeps radish seed in it. She sent word that it was very nice, and that hers held more.`,
        },
      ],
    },
    {
      id: "yemo_g_weather",
      about: ["yunxi"],
      when: { concord: "kiss_yunxi_yemo" },
      line: `My cipher office has cracked Yun Xi’s letters. ‘Light drizzle, clearing by noon.’ Nine men, darling, two of them brilliant. They’re convinced it’s troop movements. They’ve sent a man out with a gauge.`,
      replies: [
        {
          say: "You haven’t told them?",
          back: `And break their hearts? They’ve a map. There are little flags for mist. Nobody’s been so happy in that cellar since the Duke’s conspiracy. I did hint that they might look at who’s signing them.`,
          later: `The gauge man’s home, and fatter. He put a one-line report on my desk. ‘Majesty: it is about you.’ I’ve given him a pension and a month’s leave.`,
        },
        {
          say: "What does drizzle mean?",
          back: `That she slept badly, and thought of something, and won’t say what. Fog means come. *She takes a folded page out of her sleeve, looks, and puts it away again.* This morning it’s fog. We’ll have to be quick with this game.`,
        },
      ],
    },
    {
      id: "yemo_g_n_mittens",
      night: true,
      about: ["yunxi"],
      when: { concord: "kiss_yunxi_yemo" },
      line: `Yun Xi’s knitted me mittens. For my nails! I put them on, and all ten came out through the ends, like a badger. It’s the ugliest thing I’ve ever owned. I wore them to bed and I wouldn’t let her have them off me.`,
      replies: [
        {
          say: "Only the mittens, I hope.",
          back: `Well, what else goes with grey wool? She laughed till she got hiccups, and then her feet found me. Like two dead fish, villain. She’s the mildest woman alive, and she puts those on one without a word of warning.`,
          later: `She’s mended the mittens. Ten little leather hats, one for each nail. I look like a puppet show. I’ve cancelled two executions because I couldn’t get them off to sign.`,
        },
        {
          say: "Put them on. Come here.",
          back: `Now? *She has them. They were in her sleeve.* You’ll be scratched, and you’ll itch, and I’ll be insufferable. Lift your chin. There. Isn’t that horrible? Isn’t it? You’re not to laugh into my neck, it isn’t fair.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Chi Lian, Leng Shuang
    {
      id: "yemo_g_hats",
      about: ["chilian"],
      line: `Chi Lian wrote that my new hat looks as if it had been shot down. Well. I’ve sent her the hat. There’s no note with it. I give her three days before she’s seen in it, and I’ve got a man behind a rock.`,
      replies: [
        {
          say: "Did she wear it?",
          back: `Within the hour. In the bath! My man says she turned her head this way and that, and told her Captain it was hideous, and asked him to hold the mirror higher. I’ve never felt so understood.`,
          later: `Chi Lian’s returned my hat. There’s a singe on the brim, and it smells of peppermint, and she’s bent the feather the other way. It’s better. I’m so cross.`,
        },
        {
          say: "A man behind a rock?",
          back: `He’s been there for eleven years. She knows. She sends him soup when it’s cold. I believe he’s been asked to a wedding. One plants a spy, darling, and then one turns round and he’s got godchildren.`,
        },
      ],
    },
    {
      id: "yemo_g_toll",
      about: ["chilian", "lengshuang", "qinshuang", "yingxue"],
      when: { concord: "trio_chilian_lengshuang_yemo" },
      line: `You’ll remember Chi Lian’s bed. It never got home. It’s stuck in the gate of the Frozen Citadel, with a stair over it, and I’m charging a toll. One copper up, two down. Leng Shuang’s paid eleven times.`,
      replies: [
        {
          say: "She’s the queen there.",
          back: `She’s scrupulous. She counts it into the dish and asks for a receipt. And she goes over and back again, when there’s no one about but Ying Xue, and she always stops at the top to straighten my pillows.`,
          later: `Chi Lian wants a share of the toll, since it’s her bed. We’ve taken nine coppers and a button. I offered her the button.`,
        },
        {
          say: "Has anyone refused to pay?",
          back: `Qin Shuang vaults it. In armour. She shouts first. I’ve had her sent a bill for forty vaults, and she’s sent me back a very stiff letter, and at the bottom, ‘It’s good fun, though.’`,
        },
      ],
    },
    {
      id: "yemo_g_ice",
      about: ["lengshuang"],
      when: { concord: "duo_lengshuang_yemo" },
      line: `Remember the night I fell asleep on a queen? I’d had my best chaise hauled north for it, and I left it there. Leng Shuang’s report arrived today. ‘The chaise has been sat upon. It was satisfactory. This will continue.’`,
      replies: [
        {
          say: "Every night, I hear.",
          back: `Is it? *Her fan stops.* She never said. She ought to have a rug with it. No, don’t look like that, I’ve a warehouse full of rugs. It’s purely a question of stock.`,
          later: `The rug’s reached Leng Shuang. ‘It has been stood upon with bare feet. We noticed it.’ She noticed it, villain! She can’t feel a hot kettle! I read that line four times.`,
        },
        {
          say: "Did you truly sleep?",
          back: `Two hours. I’ve not slept in a room with a stranger since I was somebody’s present. And she never moved. She’d a cramp, I heard after, from the hip to the heel, and she told no one but the physician.`,
        },
      ],
    },
    {
      id: "yemo_g_joke",
      about: ["lengshuang"],
      line: `Leng Shuang wrote me a joke. It said ‘This is a joke’ at the top, and ‘That was the joke’ underneath. I’ve read it out to my entire court. Two of them laughed at the wrong place, and one of them’s in the dungeon.`,
      replies: [
        {
          say: "What was the joke?",
          back: `A man goes into a snowdrift. That’s it. That’s all of it. I thought there’d been a page lost. And then at two in the morning I sat straight up in bed and howled. I can’t explain it. I’ve tried.`,
          later: `Another joke from Leng Shuang. The man’s come out of the snowdrift. *She presses a knuckle to her lip.* I’m sorry. I’ll be all right in a moment. Just play.`,
        },
        {
          say: "You put a man in the dungeon?",
          back: `The dry one, with the window. He’d said it wanted a talking goat. I won’t have people improving her. She wrote that out in her best hand, darling, with a ruler, and she posted it to a wicked woman and hoped.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Xuan Ji, Hua Qing
    {
      id: "yemo_g_shoes",
      about: ["xuanji"],
      line: `Xuan Ji reads people’s shoes, did you know? She took one look at mine and said, ‘You’ve been walking up and down again.’ In front of the Abyss’s ambassador! I hadn’t slept in a week. I’d told everyone it was scheming.`,
      replies: [
        {
          say: "What did you say to her?",
          back: `Something cutting. She said ‘Mm’, and gave me a peach. I’m a thousand years older than she is. I took it like a child who’s been told to go and play, and I went away and slept till noon.`,
          later: `I sent Xuan Ji an empty pair of shoes, to see what she’d do. She returned them full of dried mint. ‘Walk on that,’ she says. It’s insufferable. It works.`,
        },
        {
          say: "What do mine say?",
          back: `*She leans down to look, with a hand on your knee.* That you came the long way round, and stopped at the last turning to do your hair. Oh, I like this. I’m going to have everybody’s feet brought in.`,
        },
      ],
    },
    {
      id: "yemo_g_butter",
      about: ["xuanji", "huaqing"],
      when: { lovers: true },
      line: `Hua Qing came down to sign a tariff, with a thumbprint of butter on her sleeve. Butter! She’s got nine laundresses. I looked at it, and she looked at me looking, and she put her other hand over it. To keep it, darling.`,
      replies: [
        {
          say: "Xuan Ji’s been baking.",
          back: `So she has. And someone’s been standing too close to the table. Three thousand years she’s let nobody within a spear’s length, and now she’s being buttered. I signed everything. I’d have given her the moon.`,
          later: `Hua Qing sent me a bun, with forty guards. She’d made it herself. I’ve bitten statues with more give. I ate it all, and told her it was poisoned, so she’d be pleased.`,
        },
        {
          say: "Did you tease her?",
          back: `I’d eleven things ready. Wonderful things. And then she smiled at the wall, all by herself, and I thought, oh, bother. I told her that her crown was crooked. It’s what we say instead.`,
        },
      ],
    },
    {
      id: "yemo_g_taste",
      about: ["huaqing"],
      line: `For centuries now Hua Qing and I have written to each other in poisoned ink. Every colour does something different. Last month’s was a lovely green, and I sniffed it, and licked the corner. Do you know what it was? Ink.`,
      replies: [
        {
          say: "She forgot to poison it.",
          back: `She’s never forgotten a thing in her life. No. She’d just stopped, darling, and hoped I wouldn’t bring it up. I was so shaken that I wrote back to say how very ill I’d been.`,
          later: `Hua Qing’s sent her deepest regrets about my illness, and a tonic. I had it tested. It’s a tonic! I don’t know what we’re coming to. We’ll be exchanging recipes.`,
        },
        {
          say: "You licked it?",
          back: `One always does. It’s manners. If somebody’s gone to the trouble of killing you, the least you can do is try it. The pink one, in the spring of the comet, was so good I had it made into a sorbet.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Xing Lan, Chi Yue
    {
      id: "yemo_g_foot",
      about: ["xinglan"],
      line: `Xing Lan keeps looking at my left foot. She’s got a face like a clean window, that girl, and every time I yawn she looks down, and then she has to bite her sleeve. What’s it doing? What is my foot doing?`,
      replies: [
        {
          say: "Nothing at all.",
          back: `You looked too! Just now! *She draws it up under her, with enormous suspicion.* I’ve ruled for twelve centuries with that foot in plain sight. If it’s been talking, I want to know who to.`,
          later: `I’ve worked it out. It taps. It’s been tapping since the old emperor. I’ve put a cushion under it, and Xing Lan looked so disappointed that I had to take the cushion away.`,
        },
        {
          say: "It taps when you’re interested.",
          back: `Since when? *You both look. It is going like a woodpecker.* …Oh, the traitor. And she knew, and she never sold it. Do you know what that’s worth at my court? I’d better give her a province.`,
        },
      ],
    },
    {
      id: "yemo_g_scarf",
      about: ["xinglan", "chiyue", "chilian"],
      when: { lovers: true },
      line: `Chi Yue’s been to me for advice. My old teacher! Thirty thousand years, and she sat there picking at a cushion, and asked me what a young woman like Xing Lan might care to be given. ‘Not a mountain,’ I said.`,
      replies: [
        {
          say: "What did you suggest?",
          back: `Hazelnuts. ‘That’s all?’ she says. ‘No eclipse?’ I said, ‘Crack them for her.’ She wrote it on her hand, villain. The woman who tore open the sky wrote ‘crack them’ on her hand.`,
          later: `The hazelnuts went well, I hear. Chi Yue cracked them with her teeth. Xing Lan’s kept a shell. I’ve been thanked with a goat, and I’ve no idea what one does with it.`,
        },
        {
          say: "She came to you. Not Chi Lian.",
          back: `I noticed that. I said, ‘Why me?’ and she said, ‘You’re the one who’d laugh and still tell me.’ *She takes rather a long time over her sleeve.* So of course I couldn’t laugh. It nearly killed me.`,
        },
      ],
    },
    {
      id: "yemo_g_pup",
      about: ["chiyue"],
      line: `Chi Yue calls me pup. I’m twelve hundred years old. I’ve buried an emperor. She did it at a banquet, across nine tables: ‘Eat your greens, pup.’ And the frightful thing is that I’d done it before I thought.`,
      replies: [
        {
          say: "Did the court see?",
          back: `They all ate theirs. Two hundred of them, in dead silence, like a field of rabbits. It’s an annual feast now. I’ve had to have a hymn written for it. They think it’s about renewal.`,
          later: `I paid Chi Yue back for the greens. I told my generals about the time she took a pillar for a suitor. She’s been telling it herself, with the voices.`,
        },
        {
          say: "She’s fond of you.",
          back: `She once sent back a chair I’d given her, with a wedge under one leg, because it rocked. No letter. I’ve thought about that wedge a good deal. She must have sat in it, you see, to know.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Feng Ling, Feng Zhi
    {
      id: "yemo_g_wink",
      about: ["fengling", "mingyue"],
      line: `Feng Ling winked at me across a treaty table. She does it with both eyes, did you know? Hard, like a man with soap in them. My spymaster took it for a signal, and arrested the musicians.`,
      replies: [
        {
          say: "What was she winking about?",
          back: `The soup! She thought I’d like to know that it was good. That’s all she ever means, that woman. It’s like dealing with weather. I’ve never been so frightened of a neighbour in my life.`,
          later: `I’ve been teaching Feng Ling to wink with one eye. She holds the other one shut with her thumb. She’s so proud. I hadn’t the heart to tell her that it’s the wrong one.`,
        },
        {
          say: "And the musicians?",
          back: `Released, with a ham. Ming Yue had been sitting in on the zither. She didn’t mind the cell at all, she said, but the gaoler’s keys were flat. She’s had him file the big one. It’s a lovely A.`,
        },
      ],
    },
    {
      id: "yemo_g_royalwe",
      about: ["fengzhi", "qingmo"],
      line: `Feng Zhi came to dine, and We said that We were cold, and she said that We were not. We went on like that until the fish. The poor footman thought there were eight of us. He’d laid for eight.`,
      replies: [
        {
          say: "Who gave in first?",
          back: `She did. Over the pudding. ‘I would like some more,’ she said, and then she heard it, and she looked round to see who’d spoken. I gave her mine. I couldn’t taste it, and she’d earned it.`,
          later: `Feng Zhi’s written to me. It’s all ‘We’, four pages, tariffs. And then right at the end, very small: ‘I enjoyed the pudding.’ I’ve filed it under state secrets.`,
        },
        {
          say: "I’d have paid to see it.",
          back: `People did. The bazaar sold seats behind the screen, and Qing Mo took the front one, for the Annals. Feng Zhi found out, of course. She’s fined me for running a theatre without a licence. I’ve never been so charmed.`,
        },
      ],
    },
    {
      id: "yemo_g_moles",
      about: ["fengzhi", "fengling"],
      when: { lovers: true },
      line: `One of my tunnels comes up behind Feng Zhi’s stables. She’s known for years; she charges me rent. Well, last night my man put his head out, and there was Feng Ling, throwing gravel at a princess’s window. She kept missing.`,
      replies: [
        {
          say: "Did she hit it in the end?",
          back: `She hit a gong. The entire guard turned out. And Feng Zhi opened the shutter, in curl papers, and said, ‘There is a door.’ My man says that she’d had her shoes on, ready. He’d tears in his eyes, telling me.`,
          later: `The gravel’s gone from behind Feng Zhi’s stables. She’s had it swept up, and there’s one small basket left under the window, with a label. ‘For the War-Queen. Aim left.’`,
        },
        {
          say: "Your man should look away.",
          back: `He does! He’s very well brought up. He pulled the lid over his head and sat there in the dark till it was all quiet. Then he found that somebody had left him a pie on top of it. She misses nothing, that girl.`,
        },
      ],
    },

    // ---------------------------------------------------------------- the ten together
    {
      id: "yemo_g_stomach",
      about: ["huaqing", "yunxi"],
      when: { concord: "huddle" },
      line: `The day the ten of us were painted, somebody’s stomach talked for two solid hours. It was Hua Qing’s. I was right behind it. Three thousand years of perfect dignity, villain, and it sounded like a man moving a wardrobe.`,
      replies: [
        {
          say: "You must have been thrilled.",
          back: `I was biting Yun Xi’s collar. And then the painter looked up, and I saw Hua Qing’s ears. So I said, ‘Do forgive me, I skipped breakfast.’ She’s never said a word. She sent the Fairy cakes, and me nothing.`,
          later: `Hua Qing did send me something, about the stomach. A breakfast. The entire thing, eleven dishes, still hot, from another world. ‘Since you skipped it,’ she says.`,
        },
        {
          say: "What had she eaten?",
          back: `Nothing. She’d been up since dawn, deciding which sleeve. So had I. So had every woman there but Yun Xi, who’d had two eggs and was as smug as a cat. I sent the Fairy a cake afterwards to keep her quiet.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Mei Ying, Shu Yao, Yan Luo: her own three
    {
      id: "yemo_g_afternoon",
      about: ["meiying"],
      line: `Mei Ying stole my throne once, for an afternoon. My face, my gown, my voice. I came home early and stood behind a pillar to watch. Do you know, she was a great deal nicer to them than I am. I was furious.`,
      replies: [
        {
          say: "What did she decree?",
          back: `A holiday. More pepper. And that nobody was to say ‘Majesty’s looking well’ unless I was. I’ve never repealed any of it. It’s all still there in the book, in my signature. She does it better than I do.`,
          later: `I found another of Mei Ying’s decrees. ‘The Empress is to be given a biscuit at four.’ So that’s where it comes from! I’ve had that biscuit for two hundred years!`,
        },
        {
          say: "Why not stop her?",
          back: `I wanted to see how it came out. *She turns an earring that isn’t there.* And she’d put her feet up on the arm. I’d wanted to do that since the day I took it, and never thought that one could.`,
        },
      ],
    },
    {
      id: "yemo_g_wall",
      about: ["shuyao", "meiying"],
      when: { arc: "b_lantern_and_foxfire" },
      line: `Now that Mei Ying and Shu Yao have finally stopped being idiots, my nights are ruined. They have breakfast. Every morning. They laugh! It comes through the wall at dawn, darling, and it’s the wall by my bed.`,
      replies: [
        {
          say: "Move your bed.",
          back: `I did. *She’s suddenly very interested in her fan.* Nearer. The masonry’s thinner on that side. Four hundred years I listened to a fox walk up to that door every night and lose her nerve. I’m owed a little laughing.`,
          later: `They were quiet this morning, the pair of them. I lay there. I sent a maid to ask if anyone was ill. They’d been at the jam. Next time they’re to be quiet louder.`,
        },
        {
          say: "Join them for breakfast.",
          back: `I’ve been asked. Shu Yao slid a card under my door. ‘If it please Her Majesty, there is a third egg.’ I got as far as the passage. In my good dressing gown. I had to go back and lie down.`,
        },
      ],
    },
    {
      id: "yemo_g_thanks",
      about: ["shuyao"],
      line: `I’ve a confession. Four hundred years ago I gave Shu Yao a hall full of lanterns, and told her it was draughty and nobody else would have it. That’s a lie. I’d had it roofed for her. She’s never been told.`,
      replies: [
        {
          say: "She knows, Ye Mo.",
          back: `She what? *Her cup goes down in the wrong place.* How long? ...Every new year she sweeps that hall, and she stops in the middle and bows to the ceiling. I thought it was religious! I thought it was a ghost thing!`,
          later: `I went and stood under that roof with Shu Yao. ‘It has never leaked, if it please you,’ she said. I said, ‘Good.’ I’ve been unwell ever since.`,
        },
        {
          say: "Why not tell her?",
          back: `She’d thank me. She does it with her whole face, villain. I can manage a dagger. I’ve told the carpenter’s family that if it’s ever let slip I’ll have them ennobled. They’re terrified.`,
        },
      ],
    },
    {
      id: "yemo_g_headsman",
      about: ["yanluo"],
      line: `Yan Luo has refused to behead forty-one people for me. I used to send him the difficult ones on purpose. If he put his axe down, darling, I’d know I’d got it wrong, and nobody need ever hear me say so.`,
      replies: [
        {
          say: "Does he know that?",
          back: `He asked me once, straight out, polishing something. ‘Did Your Majesty wish that one dead?’ I said, ‘What do you think I pay you for?’ and he said, ‘That.’ We’ve got on beautifully ever since.`,
          later: `I heard from the forty-first, the one Yan Luo wouldn’t do. He keeps bees now. He’s sent us each a jar. I gave mine to the lamp boy, and kept the label.`,
        },
        {
          say: "You could simply pardon them.",
          back: `In public? With my reputation? They’d want one every week. No. An empress is cruel, a headsman is stubborn, and some wretched pastry cook gets home to his supper. It’s all in how one casts it.`,
        },
      ],
    },

    // ---------------------------------------------------------------- Cloudpeak
    {
      id: "yemo_g_umbrellas",
      about: ["zhaolinyu", "yunxi"],
      when: { concord: "couple_yunxi_yemo_1" },
      line: `Two years ago Zhao Linyu tried to sell the Abyss four hundred umbrellas. Us! It rains down one hole, once a century. I had her man laughed out of the hall. Then Yun Xi came to visit. Guess what I couldn’t get for love or money.`,
      replies: [
        {
          say: "What did she charge you?",
          back: `Triple. And she’d not sent a bill, darling, she’d sent a card. ‘I had a feeling.’ I hung it up. I’ve been outmanoeuvred by gods and generals, but never before by someone holding stock.`,
          later: `Every soul in my city’s got an umbrella now. They open them under the Shaft and wait. It’s not rained since. They don’t mind. They like the colours, they say.`,
        },
        {
          say: "Did you want one for yourself?",
          back: `I wanted one for the guard! The boy who stands by that stone. He’d been told not to let it be swept, and he stood out in the wet for an hour like a post. I held mine over him. You needn’t repeat it.`,
        },
      ],
    },
    {
      id: "yemo_g_crane",
      about: ["shenyi"],
      line: `Shen Yi told me, in my own hall, that my neckline was ‘contrary to the third precept’. I asked which part of it. She looked. She went red to the wrists. And then, villain, she went and got me a shawl.`,
      replies: [
        {
          say: "Where is the shawl now?",
          back: `On my chair. It’s wool. It’s got a crane on it, with a face like a disappointed aunt. I meant to burn it. My shoulders were cold, that’s all, and I hadn’t known it until some child in white walked across a room.`,
          later: `I wore Shen Yi’s shawl to the council, with nothing much under it. ‘This one sees that the precept has been met,’ she said. Was that a joke? Does she do that?`,
        },
        {
          say: "She’s braver than she looks.",
          back: `She was shaking. I could see the tassels going. They’d brought her up on stories about me, and she thought that I’d have her head for it, and she still didn’t care to see an old woman take a chill.`,
        },
      ],
    },
    {
      id: "yemo_g_villainy",
      about: ["waner", "qingcheng", "hanfeng"],
      line: `Ye Wan’er came to me for lessons in laughing. The wicked sort, from the stomach. Hers is all up in the nose, poor sweet. So I had Gu Qingcheng in to judge, and we stood on a balcony and cackled until the bats left.`,
      replies: [
        {
          say: "Who won?",
          back: `Gu Qingcheng, and she didn’t laugh at all. She let out one breath through her nose and looked at the pair of us, and I felt for my purse. Wan’er’s been practising it on Han Feng. He keeps thumping her on the back.`,
          later: `The bats haven’t come back. I’ve had to hire some. Wan’er’s sent me a bouquet, ‘to the management’. She wants to know if there’s an advanced class.`,
        },
        {
          say: "Show me yours.",
          back: `*It begins somewhere under the table, dark as treacle, and rolls about the ceiling, and a cup falls off a shelf.* There. That took me ninety years. The real one’s much worse. It’s got a squeak in it, and you’ve heard it.`,
        },
      ],
    },
    {
      id: "yemo_g_goodmorning",
      about: ["luchen"],
      line: `Your Lu Chen came to challenge me. Banner, trumpet, everything. ‘Tyrant,’ he said, and then he saw that I’d a cough. He asked if I’d tried ginger. He was here for two hours, and I believe that we’re friends.`,
      replies: [
        {
          say: "Did you tease him?",
          back: `I tried! I said, ‘Come and be corrupted, darling,’ and he thanked me, and said he’d have to be back by nine. I’ve felled archbishops with that line. He wrote down the name of my cough syrup.`,
          later: `Lu Chen’s sent ginger. A sack. There’s a letter with it on the evils of tyranny, eleven pages, very warmly meant, and he asks after the cough at the top of every one.`,
        },
        {
          say: "He’s right about tyrants.",
          back: `Of course he is. I agreed with every word. He was so put out. He’d a whole second half for when I sneered. So I sneered for him, a bit, at the end, and off he went, glowing.`,
        },
      ],
    },
    {
      id: "yemo_g_teeth",
      about: ["guwen", "shenlian"],
      line: `I had a toothache, and I sent for Gu Wen. He took my pulse, he asked me to open, and he fainted. Into my lap. My guards had their swords out! They thought I’d done it. I’d only said ‘ah’.`,
      replies: [
        {
          say: "He’s afraid of teeth.",
          back: `So he told me, when he came round. Lying there, under four swords, he said, ‘Forgive me, madam, it’s the molars.’ I laughed so hard that the tooth stopped. Shen Lian says he does it to everyone, and that she’d have charged me.`,
          later: `Gu Wen’s come back about my tooth. He did the whole thing with his eyes shut, humming opera. It’s out. He asked me if he might be allowed not to keep it.`,
        },
        {
          say: "You let him near your throat?",
          back: `*She thinks about it, with her head on one side.* I did, didn’t I? Two fingers, just there, and I never thought of it. He’d such cold hands, and he was so worried. One can’t be murdered by somebody who’s fussing.`,
        },
      ],
    },
    {
      id: "yemo_g_tea",
      about: ["sutang", "xiewuyou"],
      line: `I tried to buy Su Tang. As a spy, darling, I offered a house. She thanked me so sweetly, and topped up my cup, and told me what I’d offered Xie Wuyou for the same thing. To the copper. Nobody knew that but me and him.`,
      replies: [
        {
          say: "What had Xie Wuyou said?",
          back: `That he was flattered, and that his price was a game of weiqi by post, for as long as we both live. We’re on move nineteen. He’s sent me eleven letters about my left corner, and I’ve not had one secret.`,
          later: `I made Su Tang a second offer. She’s sent me a cuff, with a note on it. ‘Your Majesty is a smoked black tea, and wants company, not spies.’ The cheek of it.`,
        },
        {
          say: "She’s not for sale.",
          back: `None of you are! It’s maddening. In my young days one could buy a whole sect before lunch. I went home with nothing at all but a paper of osmanthus cakes, and she’d charged me for those.`,
        },
      ],
    },

    // ---------------------------------------------------------------- what he chose
    {
      id: "yemo_g_birthday",
      about: ["shuyao"],
      when: { flag: ["ye_xuan_released"] },
      line: `You gave me a boy, villain, and no instructions. Ye Xuan’s had a birthday. He didn’t know when it was, so I asked Shu Yao which day his mother sang loudest, and we’ve used that. He got a kite. We live underground.`,
      replies: [
        {
          say: "What did he do with it?",
          back: `Ran. Up and down the Hall of Audience, with it bumping along behind him on the floor. Nineteen, and he’d never had one. My ministers got out of the way. One of them held the tail.`,
          later: `Ye Xuan’s taken the kite up to the surface. He came home with leaves in his hair and told me about wind for an hour. I’ve met wind. I let him go on.`,
        },
        {
          say: "You’re good at this.",
          back: `I’m not. I told him to wear a scarf and it came out as a death threat. He wore it, though. He said, ‘Yes, Auntie,’ and then we both stood there. Neither of us has mentioned it since.`,
        },
      ],
    },
    {
      id: "yemo_g_prince",
      about: ["yanluo"],
      when: { flag: ["ye_xuan_exploited"] },
      line: `That prince you crowned for me is coming along. Ye Xuan signs whatever’s put before him. So I put in a page that said, ‘I am a teapot.’ Signed, sealed. I’ve had Yan Luo hang it in the schoolroom.`,
      replies: [
        {
          say: "Did he ever notice?",
          back: `It took nine days. Then a page came back to me with everything signed, and one line in very small writing. ‘Teapots do not work after supper.’ I nearly fell off the throne. He reads, villain! He’s started reading!`,
          later: `Ye Xuan’s returned a decree. Unsigned! With a question in the margin! I was so rude to him about it, and I’ve had the thing bound in leather.`,
        },
        {
          say: "He was meant to depose you.",
          back: `He may yet. I’d like it done well, that’s all. The last emperor of the Abyss never read a page in his life, and look what climbed out of the cage. I’m not leaving the place to a boy who can’t spot a teapot.`,
        },
      ],
    },
    {
      id: "yemo_g_bowed",
      about: ["yanluo", "meiying"],
      when: { flag: ["ye_xuan_harvested"] },
      line: `We don’t talk about the night my court bowed to you by mistake. I’ve talked about it with everyone else. Yan Luo says that he only knelt because he’d dropped something. He’s a dreadful liar. It was such a comfort.`,
      replies: [
        {
          say: "It wasn’t meant for me.",
          back: `It was, though. I’d taught them for twelve hundred years to kneel to whatever’s strongest in the room. And there it was, having its boots admired. One can’t complain, darling, when the dog does the trick.`,
          later: `I’ve asked every one of my courtiers why he knelt to you that night. I’ve had two hundred excuses. Eleven of them had cramp. I’ve given a prize for the best.`,
        },
        {
          say: "Who didn’t kneel?",
          back: `*Her fan stops.* You noticed that? Mei Ying. In the whole hall. She was leaning on a pillar, eating a pear, looking at me to see if I minded. Four hundred years of treason, and she’s the only one who stayed standing.`,
        },
      ],
    },

    // ---------------------------------------------------------------- late at night
    {
      id: "yemo_g_n_keyhole",
      night: true,
      about: ["meiying"],
      line: `Don’t look, but there’s a fly on that lampshade, and it’s wearing earrings. Mei Ying’s bet the kitchens that you kiss with your eyes open. She’s been up there since supper. I haven’t said a thing. I want to see how long she can hold it.`,
      replies: [
        {
          say: "Then let’s settle her bet.",
          back: `*She does it slowly, with her hand spread on your cheek, and somewhere in the middle of it the lampshade gives a tiny sigh and falls off.* Shut. They were shut. She’s lost a month’s wages. Again, darling, now that we’re alone.`,
          later: `Mei Ying’s demanding a second trial. She says that the lamp fell at the vital moment. I’ve told her that she may apply in writing, and that she sheds.`,
        },
        {
          say: "Put a glass over her.",
          back: `Oh, she’d adore that. *She has done it, with a wine cup, before the wings can open. There is a very small, very rude noise.* There. She may think about her life. Now. I believe you’d got as far as this clasp.`,
        },
      ],
    },
    {
      id: "yemo_g_n_page",
      night: true,
      about: ["qingcheng"],
      line: `Gu Qingcheng’s got a page on me, in that red silk book of hers. I bribed her to see it, and it was blank. ‘I’m saving it,’ she said, ‘for something I don’t already know.’ I’ve been trying to give her something ever since.`,
      replies: [
        {
          say: "Tell her that you snuggle.",
          back: `I do not. It’s a tactical… *She stops, since she’s got both arms round one of yours, and her cold nose against your sleeve.* You’re not to breathe a word. She’d charge me by the hour for the rest of my life. Move up.`,
        },
        {
          say: "Let’s give her a scandal.",
          back: `Now you’re talking. What’ll it be? The table? The balcony? It’d have to be good; she’s very hard to shock. Come here, and we’ll draft something. *Her teeth close on your ear.* You write. I’ll dictate.`,
          later: `I told Gu Qingcheng all about that night. She wrote for a long time, and then she turned the book round. ‘Happy,’ it said. I’ve never felt so exposed.`,
        },
      ],
    },
  ],

  news: {
    conquest: [
      {
        line: `So {realm} is yours! I had money on it. Not much. I’d have put down more, but it’s vulgar to look as though one’s in love. Tell me, did they make you a speech at the gate? They always make a speech.`,
        replies: [
          {
            say: "Forty minutes, with a poem.",
            back: `You poor darling. And you stood there and looked moved. *She pats your cheek with real sympathy.* That’s the part they never tell one about conquest. It’s nearly all standing up.`,
            later: `I’ve been thinking of your forty minutes at that gate. I’ve passed a law here. Surrenders are to be brief, and there’s to be a chair.`,
          },
          {
            say: "I kissed no babies.",
            back: `Good man. They’re damp. I did it once, in my first year, for the look of the thing, and the child grew up and wrote an opera about it. I’m a contralto. I’ve never forgiven him.`,
          },
        ],
      },
      {
        line: `You’ve taken {realm}, and you’ve still come to supper. I adore that. When I got my throne I didn’t eat for three days. I thought that if I put it down to pick up a spoon, somebody would have it.`,
        replies: [
          {
            say: "And did they try?",
            back: `Twice before breakfast. *She helps you to the largest plum.* Eat, villain. If anyone wants to steal your new province, he can come through that door and do it. I’ll hold your plate.`,
          },
          {
            say: "I had someone to eat with.",
            back: `*She opens her mouth to say something clever, and nothing arrives.* Hm. Well. Yes. That would make a difference. Have another plum. Have the dish.`,
            later: `I’ve started having people in to supper. On account of that thing you said about your conquest. Gao came. He brought his own spoon.`,
          },
        ],
      },
      {
        line: `Now, about {realm}. Have you met the cook? Never mind the treasury. I’ve known rulers lose everything over a cook. I kept mine on from the old emperor, and he wept, and nobody’s poisoned my porridge but him.`,
        replies: [
          {
            say: "He poisons it?",
            back: `On feast days. It’s tradition; he’d be hurt if I stopped him. Go down and see yours, darling. Eat whatever’s in the pot. They’ll know in an hour, from one end of the place to the other, what you’re like.`,
            later: `You did go down to that cook in your new kitchens. I heard. You had thirds, and burned your tongue. They’re already lying about how much you ate.`,
          },
          {
            say: "I’ve kept everyone on.",
            back: `Everyone? Even the archivist? There’s always one who’s horrid. Oh, but that’s clever. They were all lying awake waiting for you to be a brute. Now they’ll have to go to work and be fond of you.`,
          },
        ],
      },
    ],
    arrival: [
      {
        line: `{who} has moved in with you, I’m told. I’ve three spies on your mountain, and I had the news from all three before the kettle boiled. They were so happy to have something to write about besides your turnips.`,
        replies: [
          {
            say: "Call off your spies.",
            back: `Off? They’ve got vegetable plots! One of them’s courting your laundress. *She fans herself.* They’re the only reports I read twice. ‘All well. Soup again.’ I’d miss it.`,
            later: `My three spies have all written to say that {who} said good morning to them. By name. They’re mortified. I’ve told them to say it back.`,
          },
          {
            say: "What do they say?",
            back: `That {who} unpacked slowly. That’s the thing to watch for. When people mean to stay, they put the socks in a drawer. I lived out of a trunk for thirty years, and I had a palace.`,
          },
        ],
      },
      {
        line: `So you’ve collected {who} as well. You do realise what you’re doing? It’s how I built my court: one stray at a time, and always, ‘It’s only till the rain stops.’ And we haven’t any rain.`,
        replies: [
          {
            say: "Yours did turn out well.",
            back: `They’re thieves, ghosts and a man who talks about gutters. I wouldn’t trade one of them. *She hears herself, and picks up her cup.* I’m not well. It’s the plums. You didn’t hear that.`,
          },
          {
            say: "I don’t collect people.",
            back: `Of course not. You leave a door open and a lamp lit, and then you’re astonished. Well, I walked in too, darling, so I’m hardly one to sneer. How’s {who} for a fourth at tiles?`,
            later: `I’ve had {who} over for tiles. My court’s down eleven silver, and the lamp boy wants to know when we can do it again.`,
          },
        ],
      },
      {
        line: `I’ve sent {who} a welcoming present. It’s a dagger. Don’t fuss, it’s got a ribbon on. One feels so much more at home in a strange bed, I always think, with something sharp under the pillow and a friend who knows it’s there.`,
        replies: [
          {
            say: "Most people send flowers.",
            back: `And what’s one to do with a flower at three in the morning, when the floor creaks? When I was new somewhere, nobody sent me a thing I could have used. It’s a good dagger. It’s also excellent for cheese.`,
            later: `I’d a letter of thanks for that dagger. {who} has used it on a cheese. I’m so relieved. That’s how one knows that a person’s sleeping.`,
          },
          {
            say: "Thank you. That’s kind.",
            back: `Take that word away, there are people listening. *She waits a moment.* ...Was it? I wasn’t sure about the ribbon. I took it off and put it on again four times.`,
          },
        ],
      },
    ],
    wedding: [
      {
        line: `You’ve married {who}! I cried. No, I did. I’d brought a handkerchief with a vial in it, for show, and I had to use the actual handkerchief. Mei Ying saw. I’ll be paying her for years.`,
        replies: [
          {
            say: "Were they jealous tears?",
            back: `One was. The left eye. *She dabs at it, remembering.* It’s only polite, darling, I’d hate her to think that nobody minded. The other eye thought you both looked beautiful, and wouldn’t be told.`,
            later: `I’ve had {who} to tea since the wedding. I was going to be very grand with her. She laughed at my spoon, and we were at it till midnight. You weren’t mentioned once.`,
          },
          {
            say: "You could have sat with me.",
            back: `And be looked at? It was her day. I know what it is to be stared at in a red veil by a hall full of strangers. I got behind a pillar and glared at anyone who wasn’t smiling.`,
          },
        ],
      },
      {
        line: `Let me look at you. A bridegroom! I’ve sent {who} my own marriage advice. It’s one line, in gold, on black silk. ‘If he’s ever dull, we’ve a spare room.’ I meant it to be sinister. I’m told that she laughed.`,
        replies: [
          {
            say: "Am I ever dull?",
            back: `You nodded off once at my own table, during a poisoning. *She taps your chin with her fan.* No, villain. You’re the least dull thing in nine provinces. It’s really very inconsiderate. The rest of us can’t get anything done.`,
          },
          {
            say: "She’s thinking of taking it.",
            back: `Is she? I’ll have it aired. There’s a view of the lava. We’d have breakfast in our dressing gowns and abuse you till noon. Do be dull, darling, just for a week. I’ve never had a sister to stay.`,
            later: `{who} did come and look at the spare room. She’s left a hairbrush in it. On purpose, I think. I’ve told the maids that anyone who moves it answers to me.`,
          },
        ],
      },
    ],
    unwritten: [
      {
        line: `I hear {who}’s thread has gone violet. Off the page! *She lifts her cup very high.* I’ve waited twelve hundred years for people to start walking out of that wretched play. I want to be there every time, and throw fruit.`,
        replies: [
          {
            say: "Fruit? At {who}?",
            back: `At Heaven, darling. Soft ones. I’ve had a crate kept back since spring. It’s a poor sort of author who’s only got one part for a person, and then he’s cross when they’ve outgrown it.`,
            later: `I threw the fruit, for {who}. Up the Rain Shaft. Most of it came down again, on me and Gao. We’ve agreed that it was a moral success.`,
          },
          {
            say: "It wasn’t easy to do.",
            back: `No. *The fan folds up.* One wakes the next day and there’s nobody to blame for the breakfast. Be a bit gentle, will you? And if {who} is rude to you, be delighted. It’s the first line they’ve had to themselves.`,
          },
        ],
      },
      {
        line: `I lit a lamp for {who}, down at home, the day the thread turned. It isn’t a mourning lamp. I had to be very firm with the lamp boy about that. ‘It’s for somebody who’s just started,’ I told him. He made it a big one.`,
        replies: [
          {
            say: "That’s a lovely thing.",
            back: `It was his idea to put it in the window. We face a rock. *She shrugs one shoulder.* But it looks well on the rock. I’ve caught two dukes standing in front of it with their hats off.`,
            later: `The lamp for {who} is still going. I went down to see that it was filled, and the boy had beaten me to it. We looked at each other like two burglars.`,
          },
          {
            say: "Did you light one for me?",
            back: `*She looks you up and down as if you had asked if she owned any shoes.* Yours was the first. I burned my thumb. You weren’t to know, and I’ll thank you to forget it before supper.`,
          },
        ],
      },
    ],
    couple: [
      {
        line: `{who}! At last! I’ve been sitting on that for months. I’d seen the way one passed the other the sauce. Nobody takes that sort of care over sauce. I’ve won ninety silver, and a small boat.`,
        replies: [
          {
            say: "Who bet against them?",
            back: `Every romantic in the bazaar. They thought it would take a tragedy. I said no, it’ll be a wet afternoon, and one of them will have a cold. It’s always a cold. You try being proud with a red nose.`,
            later: `I’ve named the boat after the pair of them. We’ve nowhere to float it. It’s in the throne room, and people sit in it and look thoughtful.`,
          },
          {
            say: "You’re an old matchmaker.",
            back: `Old! *She hits you with the fan, quite gently.* I’ve ruined better matches than that before breakfast. I only thought it’d be a pity to waste all that glaring. It lights up a room.`,
          },
        ],
      },
      {
        line: `I saw {who} on your stairs this evening. They heard me coming and sprang apart like two cats. I went by with my nose in the air. Then I dropped my fan at the bottom, and took a very long time to find it.`,
        replies: [
          {
            say: "That was tactful of you.",
            back: `I counted to sixty. When I straightened up they’d gone, and somebody had left me a flower on the bottom step. I’ve had statues put up to me that I liked less.`,
          },
          {
            say: "Were you a little jealous?",
            back: `For about four steps. *She holds up a finger and thumb, very nearly touching.* That much. It passed off. One can’t stay jealous of people who’ve got their hairpins in each other’s hair.`,
            later: `I met them on the stairs again, your two. They didn’t spring apart. They said good evening. One of them had jam on her collar. I felt quite like a respectable aunt.`,
          },
        ],
      },
    ],
    office: [
      {
        line: `You’ve given {who} an office? A real one, with a seal? I’ve sent over my collected excuses. Nine volumes. The one about the comet’s only good for once a century, so do say that it’s to be used sparingly.`,
        replies: [
          {
            say: "{who} doesn’t need excuses.",
            back: `Everyone does, darling. It’ll be glorious till about the second month. Then there’ll be a petition about a pig, and it’ll have a second pig attached. I’ve known strong men go and live in a cave.`,
            later: `Volume six of my excuses has come back from {who}, with notes. There’s an improvement to the one about the bees. It’s brilliant. I’ve used it twice.`,
          },
          {
            say: "Which excuse is your favourite?",
            back: `‘We are in mourning.’ Nobody ever asks who for. I once got out of an entire winter like that, and at the end of it they brought me a wreath, and I had to choose somebody.`,
          },
        ],
      },
      {
        line: `Clever of you, handing that seal to {who}. I give mine to the ones who don’t want it. The man who’s panting for an office has already picked the curtains, and I don’t care to know what he’s sold to pay for them.`,
        replies: [
          {
            say: "Is that why you chose Gao?",
            back: `Gao hid! I had to send a boy into a culvert. ‘Majesty, I only like drains,’ he said. And I thought, there’s my minister. He came out covered in leaves. He’s never asked for anything but a longer rake.`,
          },
          {
            say: "And if I’ve chosen wrongly?",
            back: `Then you say so, out loud, before anyone else can. I never did, in my first century. I had people promoted out of sight instead. There’s a lighthouse, villain, with eleven former treasurers in it. And no sea.`,
            later: `I’ve had word of {who} at work in that office. There was a queue, and nobody in it looked frightened. I’ve sent a man to take notes.`,
          },
        ],
      },
    ],
    realm: [
      {
        line: `{realm}! My chandeliers rang. I was having my nails gilded, and the whole palace hummed like a glass, and everyone looked at me, and I said, ‘That’s mine. He does that.’ I’ve been unbearable ever since.`,
        replies: [
          {
            say: "Yours, am I?",
            back: `*She inspects a nail for some time.* It was a figure of speech. The ceiling was coming down. One says things. ...You’re not going to let me have that back, are you? Look at your face. No.`,
            later: `The chandeliers have been tuned, by the way, since that last leap of yours. I had it done to the same note. If you do it again I’d like it to be a chord.`,
          },
          {
            say: "I hope nothing broke.",
            back: `A vase. The emperor’s. I’d been trying to have an accident with it for a thousand years, and you did it from another country, sitting down. I’ve had your name put on the empty shelf.`,
          },
        ],
      },
      {
        line: `They say that {realm} changes a man. Let’s see. Turn round. No. Same ears. The same way of looking at the plums as though I couldn’t see you do it. I’m so relieved. I’d just got used to that one.`,
        replies: [
          {
            say: "I feel taller.",
            back: `You’re sitting on two cushions, darling. *She reaches down and pulls one out.* I did that to every general I ever had, on the day of his triumph. The ones who laughed got provinces.`,
          },
          {
            say: "Do you worry I’ll change?",
            back: `I’ve seen it happen. They go up, and up, and one day they talk to you as if you were a view. *Her foot finds yours, under the table, and stays there.* If you ever do that, I’ll put something in your soup.`,
            later: `You’ve not changed a bit, up in that new realm. I had a spy check. ‘Subject dropped a bun, looked round, ate it.’ I’ve kept the report under my pillow.`,
          },
        ],
      },
    ],
    shadow: [
      {
        line: `I had a visitor turn up at my lower gate, darling, asking for asylum. From you! He’d tried something under your shadow and it hadn’t gone well. He’d run so far that he’d got only the one boot left.`,
        replies: [
          {
            say: "Did you take him in?",
            back: `I gave him a boot. A left one. He’s already got a left. *She smiles into her cup.* He’s working in the kitchens now, going round in circles. He says you never raised your voice. That’s what he can’t get over.`,
            later: `Your runaway’s made his first soup, the one with the two left boots. It’s vile. I’ve told him that you’ll be hearing about it, and he’s stopped sleeping.`,
          },
          {
            say: "Send him back.",
            back: `Must I? I’ve so few people who scream properly. Oh, very well. But I’ll send him by the slow road, with a brass band. He tried it on with my villain. I’d like him to be looked at.`,
          },
        ],
      },
      {
        line: `Someone was foolish enough to come creeping round your people in the dark, and you dealt with it. I had it from Yan Luo. He uses about nine words a week, and he spent four of them on that. ‘Clean. I would frame it.’`,
        replies: [
          {
            say: "High praise from him.",
            back: `He once told me that my coronation was ‘on time’. I’d get those four words carved over the gate if I were you. In the old days a man would have had to lose at least an arm for them.`,
          },
          {
            say: "Were you worried?",
            back: `I? I was playing cards. *The nail of her forefinger has gone clean through the edge of her fan.* I lost forty silver to a lamp boy. I couldn’t seem to see what suit anything was.`,
            later: `Since that business in the dark I’ve had a man on your roof. He isn’t to help. He’s only to come and tell me, straight away, that you’ve gone in and shut the door.`,
          },
        ],
      },
    ],
    ruling: [
      {
        line: `I’ve had your ruling read to me in the bath, and I sat up. Do you know what it takes to make me sit up in a bath? Both sides hate it, and neither can say why. That’s not justice, villain, that’s cookery.`,
        replies: [
          {
            say: "I salted it a little.",
            back: `I tasted it. That clause about ‘before the harvest’. It sounds like mercy, and it means they’ll have to share a barn. *She shivers with pleasure.* By winter they’ll have married their children to each other out of boredom.`,
            later: `I had a man look in on those two who hate your ruling. They’re in the barn. They’ve started a list of things that are wrong with you. It’s in both their handwritings.`,
          },
          {
            say: "Would you have done the same?",
            back: `I’d have had them both hung up by the heels, and then felt badly, and sent a cushion. No, I’m learning. I’ve got a drawer for your rulings. It used to be for confessions.`,
          },
        ],
      },
      {
        line: `Your herald cried that ruling of yours in the bazaar, and somebody clapped. For a judgement! In my city! I had the man found. He turned out to be my own chief justice, in a false beard.`,
        replies: [
          {
            say: "Is he in trouble?",
            back: `I’ve raised his wages. He’s been so lonely, poor thing, being fair down there all by himself. He asked if he might write to you about easements. I said yes. I’m sorry. You’ve no idea what you’re in for.`,
            later: `My chief justice has had your letter about the easements. He’s read it to his cat. He’s left off the beard, and he says that he’s never felt so seen.`,
          },
          {
            say: "Why the false beard?",
            back: `Because I’ve a reputation, and he has to live in it. If it got about that one can have a fair hearing in the Abyss, they’d come from everywhere. There’d be queues. We’d have to put in benches.`,
          },
        ],
      },
    ],
  },

  tables: {
    lost: [
      {
        line: `{who} beat you! At {game}! I had it from four people before I’d got my shoes on. Come here, my poor ruined darling, and let me see. Where does it hurt? Is it the pride? It’s usually the pride.`,
        replies: [
          {
            say: "Kiss it better.",
            back: `*She kisses the tip of one gilded nail, and presses it to the exact middle of your forehead.* There. Healed. That’s an imperial prerogative, you know. The last man I did that for limped for a month, hoping to have it again.`,
          },
          {
            say: "I was distracted.",
            back: `By what? By whom? *She props her chin on both fists.* You’ve gone and left the door open, villain, and I’m coming straight in. If it wasn’t me, lie, and make it good.`,
            later: `I asked {who} what you were looking at, when you lost that game. I shan’t say what I was told. I’ve been in a lovely mood ever since.`,
          },
        ],
      },
      {
        line: `I’ve sent {who} a present, for beating you at {game}. It’s a small gold crown, for a mouse. I had it by me. I’ve been waiting for someone to do that to you who wasn’t in this room.`,
        replies: [
          {
            say: "Whose side are you on?",
            back: `Mine, darling. Always. But I can’t bear a man that nobody else can beat. I’d have to be careful with you. Now sit up straight, and let me see what it is that {who} found.`,
          },
          {
            say: "Why did you have a mouse’s crown?",
            back: `There was a mouse. *She waves a hand, airily, and doesn’t meet your eye.* In my first winter. He was a very good listener, and I thought that at least one of us ought to be dressed for it.`,
          },
        ],
      },
      {
        line: `Was {who} insufferable about it? I should have been. When I win at {game} I like to go rather quiet, and sigh, and say, ‘You nearly had me.’ People have had to leave the country.`,
        replies: [
          {
            say: "{who} was very gracious.",
            back: `How repulsive. *She pats the seat beside her.* Come and be gloated at properly. If one’s going to be trampled on, one likes to feel that somebody’s enjoying the boots.`,
          },
          {
            say: "Insufferable. Help me win next time.",
            back: `Cheating? You’re asking me to teach you to cheat? *Her eyes have actually filled.* Oh, villain. Nobody’s ever trusted me with anything so important. Shut the door.`,
            later: `Have you used that thing I showed you yet, against {who}? No, don’t tell me. If I’m ever asked, I want to look as innocent as you do. It’ll take me a week.`,
          },
        ],
      },
    ],
    won: [
      {
        line: `So you’ve beaten {who} at {game}, and you’ve come here to be admired. Turn to the light. Hm. Yes, it suits you. You want taking down by about an inch, and then I’ll have you stuffed.`,
        replies: [
          {
            say: "Take me down, then.",
            back: `With pleasure. *She cracks every one of her knuckles, daintily, in order.* I’ve not had a fresh victor since the spring. They’re best eaten the same day. Sit.`,
          },
          {
            say: "I came for the plums.",
            back: `He came for the plums! Beaten a genius, and he’s come for the plums. *She pushes the dish over with one finger.* That’s worse than boasting, darling. That’s style. I’ll have to be very good tonight.`,
          },
        ],
      },
      {
        line: `Do you know what {who} did, after you’d won at {game}? Went over the whole thing again. By lamplight, alone, both sides. I had a report. I do that. I’ve never seen it from the outside before; it’s rather sweet.`,
        replies: [
          {
            say: "You replay our games?",
            back: `Only when I can’t sleep. Or when I can. I do your voice. *She shuts her mouth, too late.* It’s for strategy. There’s a general in the wardrobe. Put that smile away, or I’ll set him on you.`,
            later: `I went through our last game again. I did your voice. The maid thought you were in there with me, and she’d brought two cups.`,
          },
          {
            say: "Then {who} will be harder next time.",
            back: `Oh, much. I hope you’re flayed. That’s the point of being beaten by somebody who bothers to look at you while he does it. One goes home and gets better, just to be looked at again.`,
          },
        ],
      },
      {
        line: `{who} lost to you, and took it well, they say. I don’t believe a word. Nobody takes {game} well. I once lost at it to a bishop, and I bought the building.`,
        replies: [
          {
            say: "Which building?",
            back: `The one we’d been sitting in. I had the room bricked up, with the board in it, and the score. *She sips.* I go and look at the wall sometimes. He was a very good bishop.`,
          },
          {
            say: "And when you lose to me?",
            back: `I’ve thought about it. I’d have to buy the mountain. But then you’d live in my property, and leave your boots about, and I’d never get any work done. No. I’ll simply have to go on sulking in person.`,
            later: `I did ask what your mountain would cost, in case I lose again. Your steward sent me a price. With a discount! He thinks that we’re serious.`,
          },
        ],
      },
    ],
  },

  views: {
    linyue: `She came to look at my cough and asked where it hurt, and I said, ‘Everywhere, darling, it’s an attitude.’ She didn’t laugh. She held my wrist and waited. I’ve outlasted torturers. I told her about my knee. She’d the nerve to say thank you.`,
    waner: `I watched her pretend to be bored for a whole evening, and it was like seeing a child in my shoes. She’s got the walk. She’s got the fan. But she claps when she’s pleased, before she can stop herself. I hope nobody ever cures her of it.`,
    qingxue: `She answered every one of my insults as if it had been a question. ‘Is that hair real?’ ‘Yes.’ ‘Do you ever smile?’ ‘On occasion.’ By the third course I’d run out, and I was simply asking her things. I’ve never been disarmed by somebody who didn’t know we were fighting.`,
    shenlian: `She told me that my venom drop was twice the dose it need be, and that I’d been showing off to nobody for eleven centuries. I halved it. I sleep an hour longer. She’s never mentioned it again, except that now and then she looks at my eyes and gives a little grunt, like a farmer at a fence.`,
    ruoxi: `I offered her wine, silk, and a province with a lake. She said, ‘What for?’ I hadn’t an answer. She’s the only guest I’ve ever had who stood through dinner because the chair was in a bad place for the door. I’ve since had it moved. She was right about the door.`,
    qingcheng: `Oh, she’s bliss. We sit with a bottle between us and lie. She does me an honest woman, and I do her a poor one. She was given away in silk, too, you know, at sixteen. We’ve never spoken of it. We found that we both sit facing the box when somebody brings in a present.`,
    sutang: `She’d got my whole household’s birthdays out of my footman by the time I’d taken off my gloves. I didn’t know them. She told me, very sweetly, that there was one that day. So I went down to the scullery in full court dress, and wished a boy many happy returns, and he dropped a tureen.`,
    luchen: `I keep trying to frighten him, and he keeps offering me his coat. He’s got moths in it. I’ve met a hundred heroes, darling, and every one was looking over my shoulder at the throne. He looked at the footman’s bandage. He’ll never amount to anything in my line of work. Thank heaven.`,
    hanfeng: `He drank me level, which nobody does, and then he told me that my army’s boots were a disgrace. I looked. They were. Paste and paper! Someone had been selling me paper boots for sixty years. He came and showed the quartermaster what a boot is, and he wouldn’t take a coin. He took a bottle.`,
    yunxi: `*She arranges her sleeve, and then arranges it back.* She’s dull. She’s all weather and lotus roots, and she gives half her supper to a goat. I’ve had her watched. For reasons of state. They say she hums. Off the note. I had one of them do it for me, and then I had him do it again.`,
    mingyue: `I had her sing at the winter court. She stopped in the second verse and said there was somebody in the third row breathing in the wrong key. I was charmed. It was an assassin. She thought he only had a cold. She finished the song while they carried him out, and she never dropped a beat.`,
    huaqian: `She told me my window catch was a disgrace, and then I saw that she’d told me from inside. She’s never been paid to kill me. I asked. She said that somebody had offered, and she’d looked in, and I’d been doing a voice for the soup. She said, ‘Couldn’t.’ I’ve never been so insulted, or so well spared.`,
    xiewuyou: `He’s the only man who writes a letter I have to read standing up. He bows, he smiles, he’s nine moves ahead. And he’s got a cricket in his pocket, in a box, with lettuce. I saw him slip it some during a declaration of war. I’ve trusted him ever since, and he’s no idea why.`,
    chilian: `She’s loud. She drips. She’s got the taste of a successful pirate. I once lay awake for an hour thinking of a retort, and when I’d got it, it was perfect, and I threw on a robe and wrote to her by special courier at three in the morning. She’d already sent me hers. They crossed on the road.`,
    zhaolinyu: `She valued my best crown at a glance. ‘It’s a reproduction,’ she said. A reproduction! It turns out the old emperor sold the real one to pay for a fountain. I’ve told nobody. She’s offered to find it for me at cost. I said I’d think about it, and I find I’m fonder of the fake.`,
    liuqing: `She’s got a trick of listening that makes one feel like the only lamp in the street. I use it too. We tried it on each other for a whole evening, and neither of us said a thing. In the end she took off her shoes and told me that her feet hurt. Mine did as well.`,
    baizhan: `He stood in my hall and said, ‘Good roof.’ I waited for the rest. There wasn’t any. Two hundred courtiers have written odes to that ceiling. I’ve had them all taken down, and I’ve got ‘Good roof’ up there in gold leaf. The architect’s descendants wept.`,
    fengzhi: `I look at her, and I want to give her a biscuit. She’d have it tested. She’s got every bolt in that palace counted, and she sits as if somebody might be drawing her. I did that for a century. I’d like to tell her that nobody was, but she’d ask for it in writing.`,
    yaoling: `She thanked my poison garden. She went round with her shoes off, saying ‘Oh, well done, you,’ to things that kill at forty paces. Then she told me that the hemlock was lonely. I’ve had it moved in beside the foxgloves. I go down there of an evening to see how it’s getting on.`,
    xiuyin: `I talked at her for an hour. I was superb. I was on fire. At the end she said, ‘Mm,’ and moved one of my candlesticks a finger’s breadth to the left. The whole room came right, villain. I’d been living in it crooked for four centuries, and I’d thought that it was me.`,
    guwen: `He’s told me three times to go to bed. Me! He comes trotting up in those spectacles, all cold fingers and disapproval, and says that my liver wants a word. I don’t know that anyone’s ever been cross with me for my own good. I’ve started having small ailments.`,
    xuanji: `I’ve a thousand years on her, and I’m not allowed to help with the washing-up until I’ve taken my rings off. She doesn’t ask. She holds out a saucer for them. I stood there with my bare hands in hot water, feeling about nineteen, and she told me I’d missed a bit.`,
    qinshuang: `She challenged me to a duel for lounging. She said that it was disrespectful to the furniture. I told her I’d fight her when I’d finished my drink, and she sat down beside me to wait, bolt upright, and fell asleep on my arm. It’s a very heavy head. I finished the drink left-handed.`,
    yingxue: `She sniffed me. It’s how they do it up there, I’m told. She stood in front of my throne and took one good breath, and said, ‘You’re not as well as you’re making out.’ I had a fever. I’d had four physicians and a mirror, and not one of them had said a word.`,
    yanfeiyan: `He wrapped up the end of my bread and put it in his pocket. At a state banquet. The table went quite silent. So I did mine as well. I’d no pocket, I had to put it down my front. He never looked round, but he moved the butter an inch towards me. I’ve sat him at my right hand ever since.`,
    lengshuang: `She’s thirty-two. I’ve got shoes older than that. She sits there like a sword that somebody’s left out in the snow, and says ‘We are content,’ and I want to throw a blanket over her head and tickle her. I’ve settled for being rude. She likes it. She writes it down.`,
    duguxue: `She shook my hand, and I heard it. She’s got a grip like a mangle, and the sweetest, most worried face afterwards. ‘Did that hurt?’ Darling, I’ve been stabbed by professionals. I said no. I signed things with my left hand for a week. She’s sent me a cat with one eye. It bites Gao.`,
    yanming: `She mended a hinge for me and sang. I’ve heard filth, villain; I’ve commissioned it. I’d never met verse eleven. My guards had to go and stand in the corridor. She’s got burns all up her fingers and she’ll put her hands behind her back if you look, so I don’t look. I had a pot of salve left by the anvil.`,
    tieshan: `He asked me what my walls were for. I said, to keep people out. He knocked on them twice, and said, ‘Thicker on the inside.’ I had it measured. He was right. Some emperor built the place to keep us in. I’ve had a dozen doors put through it since. He came down and hung the first one.`,
    fengling: `She calls me ‘Your Lounginess’. She ate a wax pear off my table and said that it was a bit dry. I’ve dukes who tremble when I turn a page, and she put her feet in my lap and asked if I’d ever ridden a camel. I hadn’t. I have now. I’ve never been so sore, or screamed so much.`,
    meiying: `She’s a thief, a liar and a public nuisance. Four hundred years she’s been taking things from me, and I’ve bought the next lot with her in mind. She likes a drop pearl. If she ever stopped, I’d have to have the lakes dragged. There’s a thing or two she thinks that I don’t know about her. I’ve never said.`,
    shuyao: `I snap my fingers and two hundred people jump. She floats in when she’s ready, and asks me if I’ve been sleeping. Nobody else in the palace knows how I take my tea when I’ve been crying. She’s never told them that there’s a way. She brings it, and she stands so that they can’t see me.`,
    yanluo: `He took a traitor’s gold once, for a night, and brought it back and told me so. I forgave him because he’d folded the receipt. I’ve been lied to so beautifully, all my life, and there he stood with his great feet together, telling me the worst thing he had. I’d let him cut my hair. He’d be dreadful at it.`,
    shenyi: `She’s been told I’m evil incarnate, and she’s so anxious to be fair about it. She asked me, for her records, if I’d any good points. I said that I was very good at eyebrows. She wrote it down! She came back the next day, blushing like a brazier, to ask if I’d do hers.`,
    qingmo: `She’s got me down in the Annals as ‘Ye Mo, usurper’. I sent her a fruit basket and a correction. She kept the fruit. ‘It’s accurate,’ she said, ‘but I could add an adjective.’ I’ve been given till the end of the century to choose. I change my mind weekly. Just now it’s ‘punctual’.`,
    lingxiao: `He defected with a reference. Who does that? He bows as though somebody were measuring it, and he’s worked out four ways from my hall to the street, and I found that he’d left me a list of them. ‘The third sticks,’ it says. I’d the third one oiled. I felt so looked after.`,
    moqing: `He told me that I’d a lovely voice and that I was lying with it. Then he asked what colour my gown was. I said black. ‘No,’ he says, ‘what colour does it feel?’ I thought about that for a week. I had a yellow one made. I’ve worn it once, in the cupboard.`,
    huaqing: `She’s a frozen, pompous, over-starched old nuisance. If anybody else said so I’d have their tongue. We’ve been trying to kill each other for so long that I know how she takes her tea. When her palace burned, in the bad century, I sent her nine insults and four thousand blankets. She’s only ever mentioned the insults.`,
    xinglan: `She gasps! I say something appalling, and she puts both hands to her mouth, every single time. I’d thought that nobody was left who could be shocked. I’ve been saving my best ones up for her. I got out of bed last night to write one down. She’s given me back my whole repertoire.`,
    chiyue: `I went up through the sky to show her my throne, and she never looked at it. She looked at my hands and said, ‘You’re cold, pup.’ I held it against her for eleven hundred years. I’d wanted her to be proud of me. It’s only lately I’ve seen what she was looking at.`,
  },
};
