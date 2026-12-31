// Demoness Chi Lian's gossip at the game table (types.ts): loud, unfair and fonder of everyone than she admits.
import type { TableGossip } from "./types";

export const GOSSIP_CHILIAN: TableGossip = {
  id: "chilian",
  talks: [
    // ── Leng Shuang ─────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_bills",
      about: ["lengshuang"],
      line: `Frostveil’s bought my cinnabar for years. Long before I’d clapped eyes on Leng Shuang, the bills came back with my sums corrected. In MY favour, twice. What sort of woman finds a mistake that helps her, and sends the money?`,
      replies: [
        {
          say: "An honest one.",
          back: `That’s what Hong said. He said it with a LOOK. I had him counting spoons until dusk.`,
          later: `Hong’s finished the spoons. One short, he says, and he’s corrected my inventory in red. It’s catching, boy. It’s come down from the north like a cough.`,
        },
        {
          say: "Did you ever thank her?",
          back: `I wrote, ‘Are you ill?’ Three years later she wrote back, ‘No.’ That was the whole of it! I keep it in my jewel box, so I can show people how rude she is.`,
          later: `I’ve shown six people that ‘No’ now. Not one of them thought it was rude. They all kept looking at the jewel box.`,
        },
      ],
    },
    {
      id: "chilian_g_skates",
      about: ["lengshuang"],
      when: { concord: "kiss_chilian_lengshuang" },
      line: `Shuang’s teaching me to skate. Three hundred years old, with a guard at each elbow and a third one behind holding a mattress. ‘Bend the knee,’ she says. To ME! In front of a mattress!`,
      replies: [
        {
          say: "And did you bend it?",
          back: `I did not! I went round that lake like a gatepost, on principle, and then I was through the ice to my waist, because I’d lost my temper and it had noticed.`,
          later: `I bent the knee. ONE knee. Shuang wrote it in the ledger with the hour beside it, and the man with the mattress wept. Nobody south of the pass is to hear of it.`,
        },
        {
          say: "Is she a patient teacher?",
          back: `She skates backwards in front of me with both hands out and never looks where she’s going. She only looks at my feet. I’ve had whole hymns written to me that paid less attention.`,
        },
      ],
    },
    {
      id: "chilian_g_ribs",
      about: ["lengshuang"],
      night: true,
      when: { lovers: true },
      line: `You want to know something about Shuang? She sleeps like a carving on a lid. Then around the third watch a hand like a fresh trout goes up under my ribs, and stays there until morning. She thinks I don’t wake.`,
      replies: [
        {
          say: "You could always move over.",
          back: `Move? I lie there holding my BREATH, boy. Do you know what it costs me not to shriek? I’ve bitten through a pillow. I’d bite through ten.`,
          later: `She knows. Shuang. She’s known all along. She said, very stiffly, that the pillows were being entered under ‘wear’. Then she put the hand back.`,
        },
        {
          say: "I get the other hand.",
          back: `Is THAT where it goes! I’d wondered. I thought she kept it folded away with the crown. Well. One each, then. *She’s smiling into her cup.* Fair’s fair. She’d want it even.`,
        },
      ],
    },
    // ── Yun Xi ──────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_knees",
      about: ["yunxi"],
      line: `I went through a hundred years of Yun Xi’s letters, looking for something rude to read out at dinner. There’s nothing! The very worst is, ‘We trust the steam is not troubling your knees.’ My KNEES, boy.`,
      replies: [
        {
          say: "And how are the knees?",
          back: `Exquisite. Come round this side and inspect them. You’ll write her a full report in that nice small hand of yours, and I’ll seal it myself.`,
          later: `Yun Xi’s answered your report on my knees. ‘We are relieved.’ RELIEVED. She’s framed it as a medical matter and I’ve nowhere to stand.`,
        },
        {
          say: "You kept a hundred years of letters?",
          back: `In a dry cupboard. It’s the only dry cupboard in the Gorge, and I had it built on purpose. For cheese. *Steam creeps out of her collar.* It was GOING to be for cheese.`,
        },
      ],
    },
    {
      id: "chilian_g_swearing",
      about: ["yunxi"],
      when: { concord: "duo_yunxi_chilian" },
      line: `Yun Xi wants to know how one spells a certain word. She’s left a blank for it, in that lovely hand. A tax assessor’s been up her terraces, poor man. I’ve sent four, with a note on which one to shout.`,
      replies: [
        {
          say: "You’re corrupting a guardian.",
          back: `I’m finishing her education! Nobody ever told that woman you can slam a door, open it, and slam it again. She thought you only got the one.`,
          later: `Yun Xi slammed a door! Then she went back and apologised to the hinges. I had it from her own pen. We’ll get there, boy. It’s a long road and she’s wearing slippers.`,
        },
        {
          say: "Which did you recommend?",
          back: `The one with the donkey. It’s got a good hard end on it, it carries over water. She’ll never use it. She’ll practise it on the kettle and blush.`,
        },
      ],
    },
    {
      id: "chilian_g_pear",
      about: ["yunxi"],
      when: { wed: "yunxi" },
      line: `You’ve RUINED Yun Xi’s letters by marrying her. ‘He ate a pear today.’ That isn’t news! It isn’t even weather! A year ago she’d have given me two pages about my plumbing, with that smile you could shave with.`,
      replies: [
        {
          say: "It was a very good pear.",
          back: `I KNOW it was! It ran down your wrist! You were standing by the west window! I know more about that pear than I know about my own taxes!`,
          later: `Today’s letter is that you had a second pear. I’ve told Yun Xi I expect a drawing. I wasn’t serious, boy. She’s sent a drawing.`,
        },
        {
          say: "She writes to you about me?",
          back: `Who else would she tell? Her elders would write it up as a blessing. She wants somebody who’ll say, ‘Ugh, how revolting,’ and then ask what sort of pear it was. So I ask.`,
        },
      ],
    },
    // ── Feng Zhi ────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_offer",
      about: ["fengzhi"],
      line: `Feng Zhi’s written to buy my hot spring. Cream paper, a ribbon, everything listed: the water, the rocks, ‘the view, if included’. I’ve had love letters that were half as thorough.`,
      replies: [
        {
          say: "What did she offer?",
          back: `Enough that Hong went quiet. So I sent her one cupful, stoppered, with a bill. She PAID it. The same day! Now I can’t tell whether I’ve won or opened a shop.`,
          later: `Feng Zhi’s ordered a second cup. The first was ‘promising’. I’ve got a man on corks now, and a boy who does the labels. How did this happen to me?`,
        },
        {
          say: "You’d never sell it.",
          back: `I would NOT. My feet have been in that water for three hundred years. It’s practically an aunt.`,
        },
      ],
    },
    {
      id: "chilian_g_lean",
      about: ["fengzhi"],
      when: { concord: "banquet" },
      line: `If you repeat this I’ll drown you. I envy Feng Zhi. She drops her voice, and the whole table leans in to catch it. I tried it on Hong when I got home. He sent for a physician.`,
      replies: [
        {
          say: "Try it on me.",
          back: `*She leans over, and it comes out as a murmur.* Boy. You’ve left your whole left side as bare as a plucked hen. …You LEANED! Oh, I felt that! Do it again!`,
          later: `I’ve been murmuring at people all week. The cook thinks I’m plotting. Two elders have confessed to things. Feng Zhi’s got a weapon there, and she uses it to ask for the salt.`,
        },
        {
          say: "What would you have to whisper?",
          back: `That’s just it! Nothing in my head’s the right size. I’d have to think of something small and then mean it. No wonder the woman always looks tired.`,
        },
      ],
    },
    // ── Xuan Ji ─────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_packet",
      about: ["xuanji"],
      line: `Xuan Ji’s sent me a tea for my temper. No letter, only the packet, and on it in ink, ‘When it comes.’ When it COMES! I shouted at that packet for a quarter of an hour before I saw she’d won.`,
      replies: [
        {
          say: "Did you drink it?",
          back: `Two pots, out of spite. I went so calm that I agreed with a tax assessor. I’ve locked the rest in the armoury, with the other things that mustn’t fall into the wrong hands.`,
          later: `The Bronze Bell came to scream about water rights, so I put Xuan Ji’s kettle on. Don’t look at me like that. It lives in the armoury. It’s a weapon. I used it.`,
        },
        {
          say: "She means it kindly.",
          back: `I know she does, that’s what’s so insulting! Send me a dead fish, and I know exactly where to put a dead fish. Where does a person put kindness, boy? It hasn’t got a shelf.`,
        },
      ],
    },
    {
      id: "chilian_g_pears",
      about: ["xuanji"],
      when: { concord: "throne" },
      line: `The night of the vows, when half of them were asleep on that floor, I sat down by Xuan Ji and she said, “Mm.” That’s all. And I told her the lot: my mother, the cup, everything. It’s not conversation. It’s robbery.`,
      replies: [
        {
          say: "Do you want it back?",
          back: `No. That’s the odd part. I went looking for it the next morning, the heavy bit that sits just here, and she’d still got it. She was feeding rice to somebody’s guard.`,
        },
        {
          say: "What did she say to all that?",
          back: `She said, “And did you eat today?” I’d poured out three centuries, boy! …I hadn’t, as it happens. She had a bun in her sleeve.`,
          later: `I tried Xuan Ji’s trick on Hong. I said, “Mm,” and waited. He told me about a ferry he’d missed when he was twenty. I’d no idea. I sent out for buns.`,
        },
      ],
    },
    // ── Feng Ling ───────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_horse",
      about: ["fengling"],
      when: { concord: "bath_chilian_fengling" },
      line: `Feng Ling writes to me now. Well, she says it’s writing. Last month’s went, ‘Is the pool stil hot. I am asking for a horse.’ A HORSE, boy. It’s Breakfast who wants to come and stay, you understand.`,
      replies: [
        {
          say: "What did you tell the horse?",
          back: `That there’s a towel on the rail, and he’s to use the small gate, at night, and nobody’ll say one word about it in the morning. He’s allowed to bring his rider.`,
          later: `Breakfast came. He stood outside eating my azaleas while Feng Ling slept for eleven hours. I’ve had more azaleas put in. Nearer the door.`,
        },
        {
          say: "She misses you.",
          back: `She misses the WATER. *A curl of steam gets out at her collar.* Everybody does. People get very attached to hot water. I’ve seen it happen to goats.`,
        },
      ],
    },
    {
      id: "chilian_g_robe",
      about: ["fengling"],
      when: { concord: "banquet" },
      line: `I asked Feng Ling what she thought of my gold robe, the one with the flames. You could watch her climbing about inside her own head for something nice. It took ages. “Good for visibility,” she said.`,
      replies: [
        {
          say: "It is very visible.",
          back: `Get out! …Not OUT, sit down, it’s your move. You can see me from the second ridge in that robe. That’s the entire point of it!`,
          later: `I wore the gold one to inspect the rim, and the whole Iron Whisk came out to meet me from two li off. Feng Ling’s right, curse her. I’ve ordered it in red.`,
        },
        {
          say: "From her, that’s poetry.",
          back: `I know it is! I’ve been called a flame, a lotus and the dawn, by men who wanted dinner. She wanted nothing, and she WORKED for it. I’ve never been so fond of anybody.`,
        },
      ],
    },
    // ── Ye Mo ───────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_wicked",
      about: ["yemo"],
      line: `Whenever some righteous fool writes that I’m the wickedest woman in the Nine Provinces, I turn the page over and there it is, in small letters: ‘after Ye Mo.’ AFTER! I’ve been at it for three hundred years!`,
      replies: [
        {
          say: "She started nine centuries before you.",
          back: `Don’t you bring arithmetic into it! I’ve a better laugh and I’ve got better weather. She could at least come second on feast days.`,
        },
        {
          say: "I could put in a word.",
          back: `Would you? Something tasteful. ‘Children hide when she sneezes.’ No, wait. They don’t. They wave, the little beasts. I’ve been soft on the children. That’s where I lost it.`,
          later: `A pedlar saw me this morning and turned his cart right round! Then it came out that he’d forgotten his hat. I bought the hat. Ye Mo’s safe for another year.`,
        },
      ],
    },
    {
      id: "chilian_g_thimble",
      about: ["yemo"],
      when: { concord: "duo_chilian_yemo" },
      line: `That little black cup of Ye Mo’s is still on my rim. I tell everybody it’s ugly. Yesterday a girl went to tidy it away, and I was across that pool before she’d put a finger on it. On my FEET, boy.`,
      replies: [
        {
          say: "That’s twice you’ve stood up.",
          back: `Hong’s keeping a tally! I heard him chalk it! Three hundred years I sat there, and it took one badly made thimble to turn me into a woman who gets up for crockery.`,
          later: `Ye Mo’s sent a saucer for it. No note, only a saucer, black, with a chip out of it. She knows exactly what she’s doing. I’ve told everyone that’s ugly as well.`,
        },
        {
          say: "What did you two talk about?",
          back: `Cages, first. Whose had the better gilding. Then which hero bored us worst. She does their voices, with nothing at all happening on her face. I went under twice.`,
        },
      ],
    },
    {
      id: "chilian_g_bed",
      about: ["lengshuang", "yemo"],
      night: true,
      when: { concord: "trio_chilian_lengshuang_yemo" },
      line: `I never told you about the bed. We tried to get it back down the mountain, after. Twelve men! It’s stuck in the citadel gate. Shuang wrote, ‘The bed is regrettably here.’ Ye Mo’s already sent pillows.`,
      replies: [
        {
          say: "Regrettably?",
          back: `She underlined it. A woman who underlines “regrettably” has measured the gate, boy. It went IN, didn’t it? I think she had them move a hinge.`,
          later: `I asked Shuang straight out about the hinge. The torches went blue. “The door required air,” she said. Ye Mo laughed until she had to put her cup down.`,
        },
        {
          say: "Nobody minds climbing over it?",
          back: `They’ve built a little stair. With a rail! There’s a sentry who salutes it. Ye Mo wants a toll. I only want it known that I chose the crimson.`,
        },
      ],
    },
    // ── Hua Qing ────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_form",
      about: ["huaqing"],
      when: { concord: "huddle" },
      line: `You remember the petals going up, at that painter’s. An accident. Well, Hua Qing’s sent me a form about it! ‘Cause of fire.’ There’s a box. I put ‘Boredom’, and it’s come back stamped. Approved!`,
      replies: [
        {
          say: "So it wasn’t an accident.",
          back: `It was an accident that it was THAT petal. I was aiming for the one by the painter’s hat. He’d told me to look “gentler”.`,
        },
        {
          say: "Who stamped it?",
          back: `She did! With the big seal, the one for wars! She’s got the whole sky to run, and she sat up there and laughed, on her own, with nobody to see it. I’d stake the Gorge on that.`,
          later: `I’ve sent Hua Qing a form of my own. ‘Reason for not visiting.’ One box. It came back with ‘Boredom, insufficient’, and a date. She’s COMING, boy! What does one feed an empress?`,
        },
      ],
    },
    {
      id: "chilian_g_carried",
      about: ["huaqing"],
      when: { concord: "throne" },
      line: `Nine to one we voted down that vault of Hua Qing’s. An Empress, in front of everybody! I’d have boiled the room. She said, “Carried,” and asked somebody to pass the salt.`,
      replies: [
        {
          say: "You admire her.",
          back: `I’ve been PRACTISING it. “Carried.” “Carried.” It won’t come out! It turns into “HOW DARE YOU” somewhere around the teeth.`,
          later: `I did it! The Willow Knife asked for lower rents, and I said, “Carried,” as cool as Hua Qing. It was a whole hour before I saw I’d agreed to it.`,
        },
        {
          say: "You’d have boiled the salt too.",
          back: `Salt, table, motion and all. That’s why she got the heavens and I got a ditch with hot water in it. …It’s a very GOOD ditch.`,
        },
      ],
    },
    // ── Xing Lan ────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_novel",
      about: ["xinglan"],
      when: { concord: "banquet" },
      line: `I’m two volumes into a novel about a drowned bride, so I asked Xing Lan at dinner how it comes out. She went pink and passed me the pickles. So he dies. He DIES, doesn’t he?`,
      replies: [
        {
          say: "Maybe she hasn’t read it.",
          back: `She’s read everything there is, that’s the poor girl’s whole trouble! I threw it in the spring. Then I fished it out. The ink’s run, and there are two bridegrooms now. It’s much improved.`,
          later: `I told Xing Lan about the two bridegrooms, and she hadn’t seen it coming! Her FACE! She’s borrowed the wet copy. She wants to know what else I’ve dropped in there.`,
        },
        {
          say: "Would you want to know your own?",
          back: `*She moves a piece without looking at it.* She offered, once. Ever so gently. I said no. I’ve only just started to enjoy the middle.`,
        },
      ],
    },
    {
      id: "chilian_g_tree",
      about: ["xinglan", "chiyue"],
      when: { concord: "kiss_xinglan_chiyue" },
      line: `My grandmother’s courting Heaven’s Daughter! So what’s Xing Lan to ME? I sat up half the night with a brush, doing the family tree, and whichever way I draw it I’ve got another grandmother, and this one blushes.`,
      replies: [
        {
          say: "Call her Granny. See what happens.",
          back: `I DID! In front of all her star-maidens. She said, “Yes, dear?” and straightened my collar. I’ve never been beaten so badly, and there’s nobody to complain to!`,
          later: `Xing Lan’s sent me mittens. Grandmothers do that, she says; she’s looked it up. They’re enormous. I’m wearing them because my hands are COLD, boy, and for no other reason.`,
        },
        {
          say: "Are you glad for them?",
          back: `Thirty thousand years the old woman climbed that stair on her own. Now she HUMS. My grandmother! I came round the door, and she tried to tell me it was the wind.`,
        },
      ],
    },
    // ── Chi Yue ─────────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_divers",
      about: ["chiyue"],
      when: { arc: "b_ember_and_wound" },
      line: `I’ve had divers in. Forty of Grandmother’s birthday presents I threw into that spring, and now I want them back! Hong’s lads have brought up a slipper, a coral sword and somebody’s teeth. The teeth aren’t hers. I ASKED.`,
      replies: [
        {
          say: "Does Chi Yue know you’re looking?",
          back: `She came and sat on the rim to watch. Never said a word. Then up came the jade comb, and she held out her hand for it, and did my hair. Badly. I sat like a stone.`,
          later: `Thirty-eight out of forty. Grandmother says to leave the last two for the fish. I’ve told the divers to go down again. The fish can get their own grandmother.`,
        },
        {
          say: "Forty is a great deal of temper.",
          back: `I’d been angry for a very long time, and it’s a very good spring for throwing things in. You get a sort of PLOSH. I’d show you, only I’d never stop.`,
        },
      ],
    },
    // ── Cloudpeak ───────────────────────────────────────────────────────────────────────────────────────────────
    {
      id: "chilian_g_clap",
      about: ["mingyue"],
      line: `Ming Yue’s asked me, ever so sweetly, whether I could clap when the song’s FINISHED. Am I to sit there for three verses with it all piling up behind my teeth?`,
      replies: [
        {
          say: "When do you usually start?",
          back: `When it gets good! Which is at the beginning! I’ve had a cushion made, to clap on. She says the cushion’s worse. She says it’s like being applauded by a pudding.`,
        },
        {
          say: "She must have minded, all those years.",
          back: `She says that in six years at my Pavilion it’s the only clapping she could tell was meant. The rest was half a tone flat. *She glares at the board.* So I’ll clap when I LIKE.`,
          later: `She’s written a rest into the new song. Ming Yue. Right after the first line, four beats, nothing there at all. “That’s for you, darling,” she says. I nearly took the roof off.`,
        },
      ],
    },
    {
      id: "chilian_g_coughs",
      about: ["mingyue"],
      when: { beat: "ch3_b5" },
      line: `I never told you. When Chu Tianming came in with his speech, Ming Yue and I had a signal: one cough and she’d break a string, to put him off. He’d barely got to “captive heart”, and I’d coughed nine times.`,
      replies: [
        {
          say: "The string never broke.",
          back: `She COULDN’T! She’d got her lip in her teeth and she was shaking so hard the pipa was playing on its own. Then he looked round for whoever was crying, and he went to comfort her.`,
          later: `Ming Yue’s put the nine coughs in a song. On a drum. The whole Pavilion coughs along, boy, and nobody there knows why. I had to leave the room.`,
        },
        {
          say: "I thought you’d caught a chill.",
          back: `In a HOT SPRING? You sent over a shawl! In the middle of all that, with a hero waving a sword about. I’ve still got it. It doesn’t suit me at all.`,
        },
      ],
    },
    {
      id: "chilian_g_opera",
      about: ["waner", "meiying"],
      line: `Ye Wan’er and Mei Ying took me to the opera, and we’re not allowed back. The hero had been nine minutes dying. Ye Wan’er threw melon seeds, Mei Ying made the corpse sneeze, and I only shouted ONE thing.`,
      replies: [
        {
          say: "What did you shout?",
          back: `“You can do BETTER!” At the widow. She stopped weeping and had a proper look at him, boy, and she nodded. It’s the best night that theatre’s had all year.`,
          later: `They’ve put it in! The widow says it herself now, every night, and the whole house shouts along. Ye Wan’er wants a share of the takings. Mei Ying’s been going back as an usher.`,
        },
        {
          say: "They’ve sent me a bill for a curtain.",
          back: `Only the lower half! It was silk, and I was laughing, and it was standing very close. Mei Ying went home in what was left of it. I’ll say this, she carried it off.`,
        },
      ],
    },
    {
      id: "chilian_g_widow",
      about: ["xiewuyou"],
      line: `Xie Wuyou thinks I never noticed him, when he was hiding in my Gorge. New clerk at the Lantern House, lovely manners, and all of a sudden every complaint about my taxes was a work of ART.`,
      replies: [
        {
          say: "You never told him you knew?",
          back: `And spoil it? He was as thin as a rake and so proud of fooling me. I had the kitchen send the new clerk a double supper every night for a year. By mistake.`,
          later: `Xie Wuyou asked me, very offhand, whether that kitchen always gave double. I said it was the only honest mistake in the Gorge. He bowed for rather a long time.`,
        },
        {
          say: "What did he complain about?",
          back: `My drains! My tolls! ‘Nocturnal bellowing from the upper pools.’ In a shaky little hand, signed by a widow of eighty with a bad chest. I sent her FLOWERS!`,
          later: `I asked Xie Wuyou how the widow was. Not a flicker. He said that she’d enjoyed the flowers very much, and passed away contented, and had left me a fan.`,
        },
      ],
    },
    {
      id: "chilian_g_stance",
      about: ["qingxue"],
      line: `Su Qingxue’s given me a list. Fourteen things wrong with how my guards stand. Numbered! I read it out to them in her voice, all fourteen, to make them laugh. They went and DID it. They’re better. I’ll never forgive her.`,
      replies: [
        {
          say: "What was number fourteen?",
          back: `“The commander shouts too early.” That’s ME! That isn’t even about the guards! She’d folded that bit under, so I’d find it on my own. The cheek of the woman.`,
          later: `I waited. I counted three, and THEN I shouted. They jumped like fleas. I’m not telling Su Qingxue. If she asks you, I’m as early as ever.`,
        },
        {
          say: "You could send her a list.",
          back: `I tried. I sat there with the brush. One: she stands like a candle nobody’s allowed to light. Two… I couldn’t think of a two, boy. I ate a peach.`,
        },
      ],
    },
    {
      id: "chilian_g_wager",
      about: ["huaqian"],
      when: { flag: ["hua_qian_spared", "hua_qian_bound", "hua_qian_turned"] },
      line: `I’d money on Hua Qian, you know. The night of the lantern festival. She’s a child of my Gorge, she’d never missed, and you were only a bad reputation in the hills. Hong took the other side. Forty stones, boy!`,
      replies: [
        {
          say: "You bet on my murder?",
          back: `We hadn’t MET! If I’d seen your face I’d have put on fifty. And then the news comes that you’d poured her a cup of something, and had a chat. I threw a stool.`,
          later: `Hua Qian’s found out about the forty stones. She came in by the window and put them on my pillow. ‘Refund,’ it said. How does one take that? Hong’s stopped sleeping.`,
        },
        {
          say: "What made Hong back me?",
          back: `He said, “He keeps a lamp lit, that one.” That was all he’d heard, that Cloudpeak had a window that was always lit. Forty stones on a LAMP. I hate it when he’s right.`,
        },
      ],
    },
    {
      id: "chilian_g_milk",
      about: ["liuqing"],
      line: `Liu Qing can tell what people will drink before they’ve sat down. At your last feast I bet against her, and she called eleven in a row. Then I sat, and she looked me over, and she fetched me hot MILK.`,
      replies: [
        {
          say: "Did you want hot milk?",
          back: `That’s not the POINT! I’ve a name to keep up. I’d a skull goblet with me. …She’d put honey in it, boy. And that brown stuff on top. I’ve no idea how she knew.`,
          later: `Liu Qing pours it into the skull goblet for me now, so that nobody can tell. She’s never said a word about it. I’d go to war for that woman.`,
        },
        {
          say: "What would she bring me?",
          back: `I asked her that. She said, “A chair he isn’t expected to get up from.” Then she went all brisk, and wanted to know where I buy my lamp oil.`,
        },
      ],
    },
    {
      id: "chilian_g_rain",
      about: ["hanfeng", "baizhan"],
      line: `Your Han Feng and my Hong have found each other. Two old soldiers on a bench. I hid behind a screen for an hour, listening for secrets, and one of them said, “Looks like rain,” and the other one thought about it.`,
      replies: [
        {
          say: "That’s how they say it.",
          back: `Say WHAT? …Oh. Oh, no. *She puts her piece down in the wrong place.* All the years he’s stood behind me, boy, that man’s been telling me it looks like rain.`,
          later: `Hong said it looked like rain this morning. So I said, “I’m very fond of you too, you great post.” He dropped the teapot. Han Feng’s been laughing since noon.`,
        },
        {
          say: "Did it rain?",
          back: `It did NOT! A week of sun, you could have fried an egg on the bench! And there they sat, the pair of them, with their hats on, looking so pleased.`,
          later: `There’s three of them on that bench now. Bai Zhan came by with a mule and sat down, and after an hour he said, “Might clear.” They’ve talked of NOTHING else for two days.`,
        },
      ],
    },
    {
      id: "chilian_g_boots",
      about: ["luchen"],
      line: `Lu Chen brought me your letter with his eyes shut. Somebody’d told him that we bathe down here. He walked the whole of the lower terrace like that, wished a pillar good morning, and stepped off into my spring in his boots.`,
      replies: [
        {
          say: "Did the letter survive?",
          back: `He’d got it over his HEAD! He went right under, and there was one dry arm sticking up in the middle of my bath, holding out the post. I’ve had generals with less in them.`,
          later: `Lu Chen’s boots are finally dry. He’s written to thank me for the loan of a towel, and he’s apologised to the pillar. By name! He’d asked Hong what it was called.`,
        },
        {
          say: "You might have warned him.",
          back: `I was going to! And then he said to the pillar, “You’ve a lovely voice, madam.” I’m three hundred years old. One gets so few treats.`,
        },
      ],
    },
    {
      id: "chilian_g_plough",
      about: ["yanming"],
      line: `Yan Ming’s been tempering ploughshares in my spring. She says it’s the perfect heat for it. I was IN it, boy! She came down with one glowing in the tongs and said, “Budge up, love.”`,
      replies: [
        {
          say: "And did you budge up?",
          back: `I… yes! I was over by the rocks before I knew I’d moved. Six sects have tried to get me off that seat with armies. Nobody’d ever thought of “budge up”.`,
          later: `She’s made me a poker, Yan Ming has, for the trouble. It’s got a lotus on the end. I haven’t got a FIRE, boy, I’ve got a hot spring. I carry it about.`,
        },
        {
          say: "You’ll be charging her, I expect.",
          back: `I was going to. Then one of them went in, and the whole pool sang. A big low note, right through my back teeth. She grinned at me across the steam. We did eleven more.`,
        },
      ],
    },
    {
      id: "chilian_g_hot",
      about: ["shuyao"],
      line: `Shu Yao came and sat in my spring, and it didn’t so much as ripple. She asked me, ever so politely, whether I’d mind telling her what it was like. She said, “This one remembers ‘hot’. She’s mislaid the rest.”`,
      replies: [
        {
          say: "What did you tell her?",
          back: `I said it’s like being forgiven by a cook. *She scowls.* It’s the best I could DO! She thought about it for a bit, and she laughed. Hardly any noise. It was mostly the lantern.`,
          later: `Shu Yao’s been back, and she wanted ‘salt’. I talked for an hour. I got quite worked up about a pickle. Ghosts are very good company, nobody tells you that.`,
        },
        {
          say: "That was kind of you.",
          back: `It was NOT, I was showing off my spring. …I went back in when she’d left and tried to feel it properly. I’ve sat in that water for centuries, boy, and I’d stopped noticing.`,
        },
      ],
    },
    {
      id: "chilian_g_cow",
      about: ["sutang"],
      line: `Su Tang says there’s a jar in your kitchens. Whenever you tell somebody, “It’s nothing,” a copper goes in. They’ve been at it for a year. They’ve bought a COW, boy.`,
      replies: [
        {
          say: "It’s nothing.",
          back: `HA! That’s a copper! Hand it over, I’ll see it gets there. They’re saving up for a second cow, so that the first one won’t be lonely.`,
          later: `The second cow’s come. They’ve named her Nothing. “It’s Nothing,” they say, whenever she gets into the beans, and somebody has to pay up. Su Tang’s beside herself.`,
        },
        {
          say: "What did I last say it about?",
          back: `Your shoulder! There was a bandage on it as long as my leg, and you told Su Tang you’d slept oddly. She’s known for years how you sleep. She put in two coppers herself.`,
        },
      ],
    },
    {
      id: "chilian_g_gate",
      about: ["duguxue"],
      night: true,
      line: `Dugu Xue kicked my gate in at midnight. It was OPEN, boy. She wanted a fight, no reason given. We broke two benches and the good screen, and then she sat down in the wreckage and asked me how one flirts.`,
      replies: [
        {
          say: "What did you tell her?",
          back: `I said, lean in, lower your voice, let him wonder. She said, “Wonder what?” I said, “Whether you’re going to kiss him.” She said, “I’d just tell him.” I’d no answer to that. I’ve been lounging for centuries!`,
          later: `Did Dugu Xue try the lean on you? She practised on my screen, before we broke it. If she’s knocked a tooth out, I want it understood that I only taught her the THEORY.`,
        },
        {
          say: "I think I know who she meant.",
          back: `Of course you know, you smug article! She went the colour of my robe. A woman who picks her teeth with a dagger! Be nice about it. And wear something padded.`,
        },
      ],
    },
    {
      id: "chilian_g_child",
      about: ["shenlian", "guwen"],
      line: `Shen Lian called me “child”. She’s a hundred and forty! I was drinking that valley dry before her master was weaned! She put two fingers on my wrist and she said, “Sit up straight, child.”`,
      replies: [
        {
          say: "And you sat up straight.",
          back: `Like a RULER. It’s the voice, boy. My spine had done it before I’d been consulted. Then she looked at my tongue. In front of Hong!`,
          later: `Shen Lian’s sent a tonic, “not with wine, child”. I’ve poured it into the wine. She’s sent another bottle, and it says, ‘For after you do that.’`,
        },
        {
          say: "What did your pulse say?",
          back: `She held on for a long while, and then she said, “Who looks after you?” As if it were a thing that shows! I told her I’ve forty guards. She said, “That isn’t what I asked.”`,
          later: `Shen Lian’s sent Gu Wen down to see whether I’m “looked after”. He took my pulse, he stayed for the prawns, and he hummed. I suppose that’s one, boy. That’s me and one.`,
        },
      ],
    },
  ],
  news: {
    conquest: [
      {
        line: `So {realm} is yours! I heard it from three couriers, all out of breath, and I made the last one tell it again with gestures. I hope they had decent wine. A conquest with bad wine is only a long walk.`,
        replies: [
          { say: "The wine was dreadful.", back: `I KNEW it! You’ve got that look. Hong, the good jar! No, the one behind the good jar! Nobody comes back to me from a victory with vinegar in his mouth.` },
          { say: "Would you like it as a present?", back: `Don’t you tempt me, boy. I’d take it. I’d have the whole place painted red by supper and be bored of it by morning. Just bring me something from the market.`, later: `Did you bring me something? It needn’t be big. It needn’t be a province. I’d have been quite happy with a spoon.` },
        ],
      },
      {
        line: `The rim sects have sent me flowers, all six, because you took {realm}. ME! As if I’d been holding your coat. The cards say, ‘Please remember us kindly.’ They’re terrified. It’s the nicest week I’ve had in years.`,
        replies: [
          { say: "Did you write back?", back: `One word each: ‘Perhaps.’ They’ve been in meetings ever since! I might do it monthly.`, later: `Another round of flowers from the rim. I’m running short of vases. Take somewhere smaller next time, boy, or somewhere with a pottery.` },
          { say: "You could have held my coat.", back: `I’d have been magnificent at it. I’d have worn it. You’d never have got it back, and the whole field would have been looking at me.` },
        ],
      },
    ],
    arrival: [
      {
        line: `So {who}’s come to your court. I’ve been asking everybody, and nobody will tell me the one thing that matters. Laughs? Yes or no? I can’t be doing with people who breathe out through the nose and call it a laugh.`,
        replies: [
          { say: "Tell a joke and find out.", back: `I’ll tell the one about the abbot and the eel. It’s got nobody through dinner yet. If {who} is still in the chair at the end of it, we’ll be friends for life.`, later: `I told the eel one to {who}. I’ll say no more. But there’s a cup with that name on it at my end of the table now.` },
          { say: "Be gentle, will you?", back: `I’m always gentle! I hardly ever throw people in. And the ones I throw are so much looser in the shoulders afterwards.` },
        ],
      },
      {
        line: `Another one through your gate, I hear. {who}! You’ll need a longer table, boy. I had a bet with Hong on how long it would be, and I said spring, and I’ve lost a very good pair of earrings.`,
        replies: [
          { say: "Hong wears earrings?", back: `He does NOW. A bet’s a bet. They suit him, that’s what’s so annoying. The whole guardroom’s been to look.` },
          { say: "I don’t plan these things.", back: `I know that, darling. Nobody plans a stray. You leave the door open, there’s a smell of soup, and in they come with their ears back. I came in by the front, mind.` },
        ],
      },
    ],
    wedding: [
      {
        line: `You’ve married {who}! I cried. I’ll say it once and I’ll deny it after. I had steam in my eyes, there was an onion, and somebody’d been playing a flute on PURPOSE.`,
        replies: [
          { say: "An onion? At a wedding?", back: `I’d brought it with me! In my sleeve! One has to plan ahead, boy. I wasn’t going to be caught out by a pair of cups and a bit of ribbon.`, later: `{who} found the onion. She’s asked me whether it’s a custom of the Gorge. I said yes. So now that’s a custom of the Gorge.` },
          { say: "Were you happy, or the other thing?", back: `Both! At once! It’s like having hot soup and an itch. She looked so pleased with herself, and I thought, good. And then I thought, he’d better remember who taught him to sit down.` },
        ],
      },
      {
        line: `I’ve sent {who} a wedding present, one sufferer to another. It’s a bell. Any time you’re being noble and tiresome, she’s to ring it, and I’ll come and laugh at you. I expect to be over there most evenings.`,
        replies: [
          { say: "I’ll have the clapper out by tomorrow.", back: `I thought of that! I’ve given her two! And the second’s hidden, and I’m not telling you where, and I’m a TERRIBLE liar, so don’t look at me.`, later: `I heard the bell last night. Twice! I had my shoes on and everything. Then somebody sent to say that it was only the cat. Was it the cat, boy?` },
          { say: "You’re not jealous, then.", back: `Of course I am! I’m green to the elbows! It’ll be gone by supper. I like her too much to keep it up, it’s so TIRING being cross with someone who’s that happy.` },
        ],
      },
    ],
    unwritten: [
      {
        line: `They’re saying {who}’s thread’s gone violet. Heaven had a part all written out, with the entrances marked, and it’s been handed back. HA! I’d give a month’s cinnabar to have seen the old scribbler’s face.`,
        replies: [
          { say: "It hasn’t got a face.", back: `Then I’ll draw it one! With a moustache! I’ve got a whole wall going spare in the lower baths.`, later: `I’ve done that wall. Everybody who’s handed Heaven back its page gets a name on it, and {who}’s up there now, in red. You can’t get near the towels for people reading.` },
          { say: "It took courage.", back: `It takes more than that. It takes getting up the next morning with nobody telling you your line. I’m sending wine. I’d send a parade, but some people don’t like a parade.` },
        ],
      },
      {
        line: `I drank to {who} last night. No line in the Script any more, only a person! Do you know what I’d have done, on my first morning off the page? I’d have had breakfast TWICE, boy.`,
        replies: [
          { say: "What would you have had?", back: `Dumplings, then the other dumplings. Then I’d have stood in the road and gone left, because nobody’d written left. I don’t even like what’s on the left.` },
          { say: "I’ll pass on the breakfast idea.", back: `Do! Say it’s from me. Say there’s a table at the Gorge, any hour, and nobody there will ask what {who} was MEANT to be.`, later: `The table’s still laid for {who}, and I check it every morning. Not that I’m fussed. I just don’t like a cold dumpling.` },
        ],
      },
    ],
    couple: [
      {
        line: `Well! {who}! I’d been watching those two across the dinner table for weeks, and I had to sit on my own hands. Do you know what it costs me to keep a secret? I told a goldfish.`,
        replies: [
          { say: "What did the goldfish say?", back: `It went off to tell the others. I’ve a very indiscreet pond. By the end of the week the herons were giving me looks.` },
          { say: "You might have told me.", back: `And have you go all careful round them, holding doors? They needed to bump into things on their own! Best show in the Nine Provinces, and I’d got it to myself.`, later: `I sent {who} a basket of peaches with one spoon in it. ONE. They’ve sent back half the peaches and kept the spoon. I’m so proud I could burst.` },
        ],
      },
      {
        line: `So it’s {who}, is it? Finally! I’m delighted. I’m also a little bit livid, since I’d put money on the summer after next and somebody in your kitchens has cleaned me out.`,
        replies: [
          { say: "They kept you waiting.", back: `They kept EVERYBODY waiting! I’ve seen glaciers get on with it faster. I nearly shut the two of them in a cupboard myself. I’d picked out the cupboard.` },
          { say: "A pinch jealous?", back: `A pinch. Of the beginning, you know, that bit where you can’t find your own feet. Ugh, look at me. Deal, before I say something with a violin in it.`, later: `I saw {who} walking about in the rain, sharing one umbrella, holding it over neither of them. Idiots. I stood at the window until my tea went cold.` },
        ],
      },
    ],
    office: [
      {
        line: `You’ve given {who} a seal! An actual office, with a desk! I’d have been splendid with an office. I’d have been in it a whole morning before there was a fire.`,
        replies: [
          { say: "Which one would you want?", back: `Minister of Interruptions. I’d sit at the back, and whenever somebody said “furthermore”, I’d throw a bun. You’d be done by noon every day, and you’d weep with gratitude.`, later: `I’ve started the Ministry without waiting for you. I’ve got buns and a chair. {who} said “furthermore” yesterday, and I only missed by a whisker.` },
          { say: "Will the choice hold up?", back: `Better than mine did! I once made a man Keeper of Towels, and he had a uniform by supper. {who} won’t want a uniform. That’s how you can tell.` },
        ],
      },
      {
        line: `I hear {who}’s an official now. So I’ve written an official complaint, just to break that lovely seal in. Four pages. It’s about the moon. It’s far too high, and I want to know what’s being done.`,
        replies: [
          { say: "You’ll get an answer, you know.", back: `That’s what I’m hoping for! If it comes back stamped, I’m having it carved over the door.`, later: `{who} answered about the moon! ‘Noted.’ That’s all! I’ve had it framed, and I’ve started on a letter about the tides.` },
          { say: "Leave the poor desk alone.", back: `Oh, let me have this. Everyone’ll be sending in real troubles by tomorrow, floods and widows. Somebody ought to send one that’s only silly.` },
        ],
      },
    ],
    realm: [
      {
        line: `{realm}! I felt it from here, boy. Every pool in the Gorge went over the side at once. I’d just got my hair dry! You might send a note first. ‘Dear Chi Lian, stand back.’`,
        replies: [
          { say: "Dear Chi Lian, sorry about the hair.", back: `You’re not a bit sorry. You’re sitting there glowing like a stove with a secret. Come here and be useful. You can dry it.`, later: `My hair still isn’t right. It curls to the left now, on account of your breakthrough. I’ve decided it’s fashion. Half the rim’s copying it.` },
          { say: "Did it frighten anyone?", back: `Two guards and a duck. I stood up and told everybody that it was only you, showing off. Then I sat down again rather quickly. It was a LOT, you know.` },
        ],
      },
      {
        line: `So now it’s {realm}. Let me look at you. Hm. Same ears. I’m always a little afraid you’ll come back from one of these with a beard and a calm voice, and I’ll have to start all over again.`,
        replies: [
          { say: "I could grow the beard.", back: `You could try. You’d wake up without it, and there’d be a great deal of steam about, and nobody would have seen a thing.` },
          { say: "Still the same man, I promise.", back: `Prove it. Lose at something. *She pushes the pieces across to you.* …There he is. There’s my boy. That was a truly shocking move.`, later: `I looked in on you while you were meditating. All that terrible power, and you’d a crumb on your chin. I felt SO much better.` },
        ],
      },
    ],
    shadow: [
      {
        line: `You went out there yourself! With all the people you’ve got to send! I heard about it from a carter. A CARTER, boy, who’d had it from his sister, and by then you’d lost an arm in it.`,
        replies: [
          { say: "Both arms, as you can see.", back: `I can see that NOW! I’d been picking you out a hook! I’d got as far as brass!`, later: `I kept that brass hook. Just so you know that I’m ready. It’s quite handsome. Hong’s hanging his hat on it.` },
          { say: "It was mine to answer.", back: `I know it was. I’d have thought less of you if you’d sent a boy with a stick. I’d also have slept, though. So you can sit there and be shouted at for a bit.` },
        ],
      },
      {
        line: `So somebody thought they’d come and frighten your people, and they met you coming down the road. *She’s grinning like a cat.* Go on. What did their faces do? Leave nothing out. Do the faces.`,
        replies: [
          { say: "They apologised to me.", back: `HA! Oh, that’s perfect! Did they bow? Backwards? I had one bow himself off a bridge once. I’ve told that story for eighty years, and it’s still got legs.` },
          { say: "I’d sooner nobody had to be afraid.", back: `Yes, well. That’s why they’re all so fond of you, up there. *She pokes you in the ribs, hard.* And that’s why I ask about the faces. Somebody has to enjoy it.`, later: `There’s a song about it down here already. It’s got nine verses and a duck. There wasn’t a duck, was there? I’ve told them to leave him in.` },
        ],
      },
    ],
    ruling: [
      {
        line: `I hear you’ve been sitting in judgement again. I do mine up to the waist in hot water. Nobody ever brings me a second document. It’s the greatest reform in the history of law, and not one of you will copy it.`,
        replies: [
          { say: "The paper goes soft.", back: `It DOES! It dissolves! You get right down to what they’re cross about, and it’s nearly always their brother.`, later: `I had two brothers and a mule in this morning. They came to shout, and stayed for the water. The mule won’t leave.` },
          { say: "I may have got this one wrong.", back: `Good! Then you’ll be careful with the next. I got one so wrong that there’s a village named after it. They’re very happy there. You never can tell, boy.` },
        ],
      },
      {
        line: `They tell me that you listened to the whole petition. ALL of it. Without looking at the ceiling once! I’ve counted every crack in mine. There’s one that’s the image of my third tutor.`,
        replies: [
          { say: "I counted sleeves, as it happens.", back: `Sleeves! Oh, that’s cunning. They’d think you were looking at their hearts. I’m having that.`, later: `I tried it with the sleeves. One of them had three. It turned out that there was a child in there. She’d a better case than he did, so I found for her.` },
          { say: "Somebody has to listen.", back: `Yes. …My mother used to. She’d get down off the seat and sit on the wet step next to them. I always thought it was for show. I’ve been trying that step. It’s cold!` },
        ],
      },
    ],
  },
  tables: {
    lost: [
      {
        line: `You LOST! To {who}! At {game}! It was all round the baths before your chair was cold. I laughed so hard that I put a lamp out. Sit down, darling. Sit down and tell me everything, slowly.`,
        replies: [
          { say: "I was distracted.", back: `By WHAT? By losing? Oh, look at you, you’re doing the eyebrow. Don’t mind me. I’m going to be happy about this until the new moon.`, later: `Still thinking about {who} and that {game} of yours. I’ll be brushing my hair, and off I go again.` },
          { say: "You’ve lost to worse.", back: `I’ve NEVER lost! I’ve been robbed, I’ve been misled, and once there was a wasp. Now show me how it went, and I’ll show you what you should have done with your elbows.` },
        ],
      },
      {
        line: `{who} beat you at {game}, I hear. That’s MY job! I’ve put years into beating you, boy, I’ve got a whole method. And somebody just strolls in and does it!`,
        replies: [
          { say: "There’s a queue forming.", back: `Then I’m at the FRONT of it! I’ve brought cushions! Set them up, quick, before you get your nerve back.` },
          { say: "Your method is cheating.", back: `It’s a METHOD. It’s got steps. The first is that I say, “What’s that behind you?” …You looked! You looked, and you KNEW!`, later: `I’ve asked {who} for some advice on beating you. A fair exchange of methods. Mine’s got more sleeves in it.` },
        ],
      },
      {
        line: `I ought to be sorry for you. {game}, was it? And {who} looked so MODEST about it afterwards, everybody says. I’d have had a parade. I’d have had a coin struck, with your face on it, crying.`,
        replies: [
          { say: "I didn’t cry.", back: `On the coin you do. It’s art, boy, don’t meddle. There’s one big tear, and you can use it to tell which way up it goes.`, later: `That coin’s come from the mint. It’s only wax, it’s only the one. {who}’s been sent it with my compliments. The tear’s come out beautifully.` },
          { say: "Would you have let me win?", back: `Never in your LIFE. …I might have been a little slow about it. I might have let you think so for a move or two. You’ve got such a nice face when you’re hoping.` },
        ],
      },
    ],
    won: [
      {
        line: `So you beat {who} at {game}, and now you’ve come in here with your chest out. I can smell it on you. It’s like a cockerel’s come in. Well, that’s one feather, boy. I’ll have it off you by supper.`,
        replies: [
          { say: "You’re welcome to try.", back: `Oh, I LIKE that. Say it again, and lean back in the chair while you do it. No, further! There. Now you’ll be so much more fun to knock over.` },
          { say: "It was a close thing.", back: `Don’t be gracious! It’s dreadful! I sit here ready to take you down a peg, and you’ve gone and hung yourself on the lower one!`, later: `I asked {who} whether it really was close. I got a look. You’re a kind liar, aren’t you? I’ve got my eye on you.` },
        ],
      },
      {
        line: `I had wine riding on {who}, I’ll have you know. A whole jar, on that {game} of yours. And you went and WON. Have you no feeling at all for the people who believed in you losing?`,
        replies: [
          { say: "You bet against me?", back: `Always! That’s how it works. When you lose, I get wine, and when you win, I get to be proud, and I don’t have to say so. …I’ve said so. Curse it.`, later: `I’ve put a jar on your next one. Never mind on whom. Just play badly, darling, and I’ll share.` },
          { say: "I’ll buy you another jar.", back: `The plum one. From behind the counter, not the front. And you’ll have to drink half of it with me, that’s in the terms. I’ve just this moment written the terms.` },
        ],
      },
      {
        line: `Word is that {who} wants another go at you over {game}. Quite right! I’ve said I’ll hold the towels. I’ve also said a few things about your left eyebrow, and what it does when you’re bluffing.`,
        replies: [
          { say: "What does it do?", back: `As if I’d tell YOU! It’s the best secret I’ve got! It’s doing it NOW, look at it go!`, later: `You’ve been practising in a mirror. Hong saw you! It’s no use. Now the other one does it too.` },
          { say: "Whose side are you on?", back: `The side that’s losing, boy. It’s got better songs and more room to sit down. Lose to me tonight, and I’ll be on yours by bedtime.` },
        ],
      },
    ],
  },
  views: {
    linyue: `She came down to the Gorge with a jar of pickled radish and asked if I’d eaten. ME! I was in the middle of a tantrum, boy. I sat on the step and ate the whole jar and couldn’t remember who I’d been going to boil. She’s the most dangerous person you’ve got.`,
    waner: `Oh, she’s my favourite of your lot. We sit together at anything solemn, and it’s a disaster. She does a little cough when somebody’s lying nobly, and that’s me gone. She hides her good heart as if it were stolen goods. I found it out over a bowl of burnt congee, and I’ve promised not to tell.`,
    qingxue: `She looks at me as if I were a stain that had learned to talk. She’s so CLEAN, that girl. I once blew steam at her just to see if she’d crease. She took out a cloth, wiped her sword, wiped her nose, and went on with her sentence. I was furious. I’d have clapped, if I’d liked her.`,
    shenlian: `She put my wrist down and told me my temper was “mostly lunch”. I’d skipped lunch! I hate a woman who’s right in that quiet voice. But she was thrown out of her own Sanctuary, and she never shouts about it. I shout about mine every day. I do wonder which of us gets the better sleep.`,
    ruoxi: `She asked me, “Do you ever get up?” Just like that, with her sword over her shoulder. I said no. She said, “Hm. Bad for the hips.” Three hundred years of mystery, gone! I laughed until the pool slopped over. You always know where you are with that one. It’s usually flat on your back.`,
    qingcheng: `We get on like two cats on one wall. She knows the price of everybody at my table, and I know she knows, so I’ve taken to telling her enormous lies in a careless voice. Last month I was secretly married to a sturgeon. She never blinked. She’s got a file on that sturgeon, I’d swear to it.`,
    sutang: `That little maid tops up my cup before it’s empty and hears every word anyone says over it. I tried to hire her away from you. Double pay! She thanked me beautifully, and then told me that my cook was unhappy and why. He WAS, too. I gave him a day off. She’s wasted on trays.`,
    luchen: `You could light a street with him. He asked me once, all shining, what I STAND for. I was lying down at the time, boy! I’ve never stood for anything. But I thought about it for a week, and I sent him an answer on a card. He keeps it in his boot. The left one, I gather.`,
    hanfeng: `He drinks with my captain, he sings flat, and I heard him through a wall telling a sick hound that it was a good lad. I like him enormously. I sing worse, and he’s heard me, and he only tapped his gourd in time. He never said a word to anyone. That’s a gentleman. Don’t tell him, he’d be hurt.`,
    yunxi: `A hundred years she’s been polite to me. Do you know how LONG that is? She’s got a chin that was made for thrones and a temper like a kettle with a cloth over it, and she thinks nobody can hear it rattle. I can hear it. I’ve waited a century for that lid. I’d hate for anybody else to be there first.`,
    mingyue: `She sang in my Pavilion for six years, and I paid her a pearl a song, and it wasn’t enough. I used to have them open the doors, so I could hear her from the water. My mother sang in that room. I never told Ming Yue so. She’ll have heard it anyway, in how I didn’t.`,
    huaqian: `One of mine, that one. She learned to kill in my back rooms and I signed for the lamp oil. I don’t love that, when I think about it. So there’s a window I leave off the latch, on the east side, and red bean buns under a cloth. They go. We’ve never discussed it. I hope we never do.`,
    xiewuyou: `He opens that fan as though he were letting out a bat, and I know I’m in for a good evening. Everyone says don’t trust him. I don’t! I just enjoy him, like a card trick. He’ll sit up with me over that horrible bitter tea and be witty until dawn, and he always leaves when I start to yawn, and not before.`,
    zhaolinyu: `She smelled my cellar from the stairs and named three vintages. Then she valued ME! “Unique, some wear, not for sale.” I’ve never been so pleased with an insult. She does click those beads when she’s frightened, though. It’s very quick and very quiet. I talk louder when I hear it, to give her the cover.`,
    liuqing: `There’s only room for one woman to run a party, and it’s me, and I’ve watched her run mine from a stool in the corner with one eyebrow. The wine came at the right moment. Two enemies got moved apart. I thought I’d done it! She let me go on thinking so. I can’t decide if that’s manners or murder.`,
    baizhan: `He stood in my hall for an hour once, and I forgot he was there. Then a lamp fell, and he’d caught it. No fuss, he just put it back and went on being a wall. I asked him what he’d been thinking about all that time, and he said, “Mules.” I believed him. It’s so RESTFUL, a man like that.`,
    fengzhi: `She’s got a whole city hanging off one little seal, and she never raises her voice, and I bet her neck aches. I want to get her drunk. I want to throw her in a pool with her good shoes on. I think that she’d come up spitting, and then, boy, I think she’d ask to be thrown in again.`,
    yaoling: `She walked barefoot along my hot rocks and stopped to tell one that it was doing well. I’ve lived with that rock for three centuries. I’d never thought to ask! We’re of an age, she and I, and she still gets amazed by soup. I’ve been catching myself looking at soup. It’s all right, isn’t it? Soup.`,
    xiuyin: `She can’t bear me. I breathe too loudly for her, I expect. She walked out of my baths because the drips weren’t in time, and the next day a man came with a little brass tap she’d drawn up herself. Drip. Drip. Drip. Perfect. It’s the most insulting present I’ve ever had, and I sleep like a baby.`,
    guwen: `He says, “Patient,” instead of my name, and he hums opera while he does it. He told me that I’ve the liver of a girl of twenty and the habits of a dockside. I’ve had it embroidered. He’s frightened of my tooth-puller, though. A grown man, all that beard, and he hid behind Hong. I’ve never let him pay for wine since.`,
    xuanji: `She says “Mm,” and it goes through me like hot soup. I want to shock her, that’s my trouble. I’ve told her stories that would curl a priest, and she just nods and cuts me another slice of something. She’s had thirty girls crying in that kitchen. I’m only a loud one. I didn’t know you could be so comfortable, being nothing special.`,
    qinshuang: `At LAST, somebody who talks at the right volume! We had a conversation across the whole of the lower Gorge, she on one cliff and me in the water, and neither of us had to repeat a thing. It was about skewers. Then a moth landed on her, and I’ve never seen anyone leave a cliff so fast.`,
    yingxue: `She sniffed me! First thing she did. “Wine, cinnabar, sad,” she said. I told her she’d got the last one wrong. She just shrugged and stole a cushion. She doesn’t trust me and she doesn’t pretend to, and she’s got her knife between me and the door every time. I do like a dog that knows whose house it is.`,
    yanfeiyan: `I sent him the best cut at supper, and he passed it down the line until it reached the boy with the drum. I sent another. Same thing! I sent NINE, boy. The whole table had eaten, and then he picked up his chopsticks and nodded at me. I don’t know when I’ve been so thoroughly beaten by anybody’s manners.`,
    lengshuang: `She’s all lids, that woman, and none of them rattle. Everybody goes on about how cold it is near her. I’ve sat close, and I’ll tell you what I noticed. She’d moved the brazier over to my side. She hadn’t said a thing. She looked straight in front of her, like a sentry who’s hoping nobody’s seen him feed the cat.`,
    duguxue: `Now SHE’S fun. No small talk, straight through the furniture. She told me I’m the only woman on the mountain who doesn’t talk to her as if she might go off. Well, she might! That’s the good bit! She goes quiet around doors, though. Shut ones. I’ve told Hong to leave mine standing wide when she’s here.`,
    yanming: `She slapped me on the back and I went into the pickles. Nobody’d slapped me on the back in three hundred years! I’d thought I’d mind it. She laughs right from the boots, that woman, and it sets the cups ringing. We’ve been asked to sit at different tables. We shout across. It’s worse for everyone.`,
    tieshan: `I told him to sit down, and he looked at my chairs, and looked at me, and sat on the floor to spare them. He’s the size of a gatehouse! There was a kitten in his sleeve all through dinner. He thought I hadn’t seen. I had fish sent, very small pieces, and I said they were for him.`,
    fengling: `They all told me she was a savage. She came into my hall with half the desert on her boots, looked at the big red throne and at me in it, and she said, “Is that comfy?” In three hundred years nobody had ASKED. It isn’t, boy. It’s stone. I love her. I’ve had to have the carpets done twice.`,
    meiying: `We’re a menace together. She turned up at my last party as me, and she did it BETTER. I had to stand by the punch and watch myself being charming. Then she lost one of my earrings, the thief. I’ll tell you when I worry, though. It’s when she’s herself, and she’s quiet, and she’s counting the exits with her tail.`,
    shuyao: `She comes through my wall without knocking and then apologises to the wall. I screamed the first time, I’ll be honest with you. Now I leave out a bowl of salt and a chair facing the window. She likes to see people arrive. I asked her why, and she said, “They so often do.” I thought about that all night.`,
    yanluo: `My guards went white when he came in. He asked where he could leave his boots. He has the nicest manners of any man who’s ever frightened my horses, and I tell him jokes, because nobody else dares. He got one the other day. It took him until the soup. He said, “Ah. The eel.” I nearly wept.`,
    yemo: `She’s what I’d have been if I’d ever got up. I sit in a warm bath being wicked at people, and she climbed out of a cage and took the whole house. So naturally I’m rude about her hats. If I told her what I really thought, she’d look at me with that eyebrow, and I’d have to go and live in a cave.`,
    shenyi: `So stiff, the first time! She stood in my steam with her back like a plumb line and said that she was told this place was sinful, and where should she put her shoes? I’d never met anyone so brave about a bath. She stayed for three hours. She came out pink as a prawn and asked if there was a SECOND sin.`,
    qingmo: `She wrote down everything I said for a whole evening. Six hundred years of history in that girl’s head, and she wanted to know how you make a face when you’re bluffing. So I showed her. She did it back at me. Boy, it was HORRIFYING. She looked like a door with a cold. We practise now on feast days.`,
    lingxiao: `He bowed to me at the right angle for a hostile power of the second rank. He’d looked it up! I told him to sit down and have a prawn, and he asked me whether it was a parley. The poor man’s been standing to attention for two centuries. I gave him the wobbly chair on purpose. He’s started to lean.`,
    moqing: `He told me my fortune from the sound of my bracelets. “You’ll be loud, and then you’ll be sorry, and then there’ll be cake.” It’s the best prophecy I’ve ever had, and it’s come true four times. Never play him for money. He’s blindfolded, he’s seven steps behind, and he sighs at you, and you’re done for.`,
    huaqing: `I expected a statue. And then I passed her the mustard, and she looked at it as if nobody’d ever passed her anything, only presented it. That’s got under my skin. Three thousand years on a chair! I thought I’d sat a long time. I want to teach her to put her elbows on a table. Just the one, to begin with.`,
    xinglan: `She looks at you as though she’s already missed you. It gives me the shivers. I say outrageous things to her, to see if I can get off the path, and now and then I do, and that little face lights up like a lantern boat. I made her snort soup once. Heaven’s own Daughter! I count it with my great victories.`,
    chiyue: `I’d a grandmother in a scar in the sky, and I hated her every single night, and it was very steady company. Then she turned out to be a person’s HEIGHT. She takes the best cushion, she says my wine’s thin, and she calls me ‘little ember’. I’ve nobody left to shout at over my roof. I do miss it. A bit.`,
  },
};
