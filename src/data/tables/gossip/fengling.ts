import type { TableGossip } from "./types";

// War-Queen Feng Ling, gossiping: she can’t keep a secret, a bet or her voice down, and she notices who hasn’t eaten.
export const GOSSIP_FENGLING: TableGossip = {
  id: "fengling",
  talks: [
    {
      id: "fengling_g_sacks",
      about: ["fengzhi", "yanming"],
      when: { concord: "couple_fengzhi_fengling_2" },
      line: `Found Highness fast asleep on my grain, that time she stayed. Ledger on her chest, ink on her nose. So I carried her in. She never stirred. Sleeps like a dropped anvil, that woman.`,
      replies: [
        { say: `You’re sure she was asleep?`, back: `Out cold! I’ve hauled a thousand sleeping lads off picket. *She stops, cup halfway.* Why? What have you heard? Yan Ming went purple when I told her, and said she had something in her eye.`, later: `Yan Ming’s getting sugared plums from the Spire every month now. A crate! I asked what for. ‘Services to grain,’ she says. What does that mean?` },
        { say: `That was kind of you.`, back: `She weighs about what my saddle does. I went slow because of the guy ropes. That’s all. And if that sentry says I was humming, he’s a liar, and he can dig latrines till spring.` },
        { say: `What was she doing there?`, back: `Counting! She found three hundred sacks I didn’t know I had. Every cook I’ve got was hiding some, in case of a bad winter. I gave them hell. Then I went round the back and had to blow my nose.` },
      ],
    },
    {
      id: "fengling_g_quay",
      about: ["fengzhi"],
      when: { concord: "kiss_fengzhi_fengling" },
      line: `Keep this to yourself. When I’m in port I put my hood up, and go and read our contract on that wall. I stand in the queue and everything. Highness has no idea. She thinks I’m at the farrier’s.`,
      replies: [
        { say: `Every time?`, back: `Every time. It’s the only thing I ever signed that I want to read twice. There’s an old fishwife who saves my place. Offered to read it for me once. I said no, ma, I’ve got it.`, later: `My horse has been to the farrier eleven times this year, if you ask Highness. ‘How well shod he must be,’ she says. Never blinked. Ha! Fooled her.` },
        { say: `You could just tell her.`, back: `And have her be all gracious about it? No. *She picks at a splinter.* She’d come and stand next to me. In the queue. In the nice hat. ...Gods. I’d never get through the second line.` },
        { say: `She has a telescope, you know.`, back: `For stars! She told me it’s for stars. *A long silence. The red comes up slowly, from the neck.* I stuck my tongue out at a gull last week. I did a little dance.` },
      ],
    },
    {
      id: "fengling_g_receipt",
      about: ["fengzhi", "baizhan"],
      line: `Sold the Princess forty horses. She sent me a paper to say she’d had the horses. Then a paper to say I’d had the paper. I sent one back saying I’d eaten it. She’s asked for proof!`,
      replies: [
        { say: `What proof?`, back: `Bit the corner off and posted her the rest. Bai Zhan’s wagon took it. He carried it flat in both hands, like a dead bird. She’s had it framed, her stewardess says. Teeth marks and all.`, later: `New paper from the Spire. It’s got a dotted line round one corner, and it says, ‘Bite here.’ That’s Highness being funny. It took me a day to be sure.` },
        { say: `You like dealing with her.`, back: `She pays on the nail and she doesn’t talk to me like I’m a bear in a dress. *A shrug, too big.* It’s good business. Shut up. Look at your pieces.` },
        { say: `You could learn to file.`, back: `I do file! There’s a barrel. When it’s full, we have a fire and roast something on it. Best-organised boar you’ll ever eat. Highness went quite white when I told her.` },
      ],
    },
    {
      id: "fengling_g_marks",
      about: ["lengshuang"],
      line: `Ice-face has been correcting my letters for eleven years. Red ink. Sends them back with a mark out of ten. My first got a nought. Last week, seven! I ran round the camp with it.`,
      replies: [
        { say: `Seven! What was it about?`, back: `Her mother’s old sledge dog. She’d said he died. So I just wrote down what I remembered of him, from that time at the stone. Didn’t even try to spell it. And she gives me a seven.`, later: `Got an eight off the fish. There was a splodge in the middle, where the marks go. She says a snowflake fell on it. Indoors.` },
        { say: `What would earn a ten?`, back: `I asked. She says nobody has ever been given one. ‘It would leave us nothing further to discuss.’ I’ve read that bit a fair few times. I think it might be the nicest thing in the whole barrel.` },
        { say: `Mark hers back.`, back: `I do! ‘Too short. No jokes. Four.’ And d’you know what she did, the great icicle? The next one was a page longer, and it had a joke in it. A bad one. I gave her a five.` },
      ],
    },
    {
      id: "fengling_g_password",
      about: ["lengshuang"],
      when: { arc: "b_frost_and_smoke" },
      line: `My lads and Ice-face’s share a watch now, on the border. They couldn’t agree on a password. Hers wanted a line of verse. Mine wanted ‘arse’. So it’s changed every night, turn about. Hell for the smugglers.`,
      replies: [
        { say: `What’s tonight’s?`, back: `Tonight’s hers. ‘The late plum blossoms unobserved.’ I’ve got a man called Stump out there, two teeth and a cold. The Frost captain made him say it four times. Said she’d never heard it done better.` },
        { say: `Any trouble between them?`, back: `A pie. One pie, sixty men, two nations. I rode up there ready to crack skulls. They’d cut it with a bit of string, and saved me a slice. On HER good plate.`, later: `That plate went back to Ice-face with a pie on. It came back with candied somethings. Nine times it’s been up that mountain. Nobody dares be first to stop.` },
        { say: `Does she know that word now?`, back: `*She slaps the table with delight.* She SAID it. Walked up to the gate in the snow, all in white, chin up. ‘Arse,’ says the Queen of the Frostveil. My lads presented arms. One of them cried.`, later: `They’re still telling the ‘arse’ story up at the border. It’s got thunder in it now. Ice-face sent me a correction. ‘There was no thunder.’` },
      ],
    },
    {
      id: "fengling_g_horses",
      about: ["chilian"],
      line: `Horses can’t stand Chi Lian. It’s the fire. She came to look at my lines, four hundred animals, and every one of them turned round and showed her its arse. All together. Like it was drilled.`,
      replies: [
        { say: `How did she take it?`, back: `Laughed. Too quick. Then I caught her at dusk, stood by the rail, holding out half an apple to nothing. *She rubs her nose.* So I went and got Bramble. He’s blind, he’s thirty, and he likes warm things.`, later: `Demoness turned up again. ‘On business.’ With apples up both sleeves. Bramble heard her coming, and he TROTTED. He hasn’t trotted since the last war.` },
        { say: `Did you put them up to it?`, back: `I wish! Bao thinks I did. He says I had the look. I’d have paid good silver for a drill like that. She offered to buy the lot of them, just so she could turn her back on THEM.` },
        { say: `You two are friends, then?`, back: `She called my crown a coal scuttle. I called hers a bird’s nest with the bird still in it. Then we both got the bottles out from under our cloaks, and it was the same wine. So. Probably.` },
      ],
    },
    {
      id: "fengling_g_salve",
      about: ["xuanji", "hanfeng"],
      when: { concord: "duo_xuanji_fengling" },
      line: `Xuan Ji sends salve down for my lads. Every pot’s got a name on. Not ‘Third Company’. ‘Stump, for the knee, and he is not to pretend.’ I never told her about Stump’s knee.`,
      replies: [
        { say: `Then who did?`, back: `She writes to them! Behind my back! I’ve got pikemen queueing for the post like girls. One of them had a letter four pages long about his mother. He wouldn’t show me. He said it was private. PRIVATE.`, later: `I got one of Xuan Ji’s letters. Me! ‘For the left shoulder, and you are not to pretend either.’ I looked behind me to see who she meant.` },
        { say: `She sent novels too, I hear.`, back: `Terrible ones. ‘The Bandit’s Reluctant Governess.’ Han Feng does the governess, in the sick tent. I went in at noon to shout about the noise. I came out at supper. Did he have to die on the BRIDGE?` },
        { say: `Write and thank her.`, back: `I did. I put ‘Dear Madam, you’re a menace’. She sent it back with the comma moved, and a jar of peaches. You can’t get a clean hit on that woman. It’s like fighting a bolster.` },
      ],
    },
    {
      id: "fengling_g_arms",
      about: ["xuanji", "tieshan"],
      when: { concord: "duo_xuanji_fengling" },
      line: `I’ve been trying that arm-wrestling trick of Xuan Ji’s on everybody. The one where you don’t push. You just hold on and look patient. I lost to a drummer boy. Eleven years old. He looked patienter.`,
      replies: [
        { say: `It takes practice.`, back: `That’s what she wrote! ‘Practise on somebody you would like to see win.’ So I had another go at the lad. *She looks at her own hand.* He got me down. His ears went pink. I see what she’s up to.`, later: `Tried Xuan Ji’s trick on Tie Shan. A whole candle, and neither of us pushed. The stew burned. He said it was the best match he’d ever had.` },
        { say: `You were robbed.`, back: `I went back for a rematch. Left arm, to be fair to her. And I won! And I’m riding home, all puffed up, and I think, hang on. She was buttering a bun with the other hand.` },
        { say: `She likes you, you know.`, back: `She pulled my collar up when I left. I’m thirty-five. I’ve got nine thousand spears. I rode three miles with my collar up in the blazing sun, and I’d have hit anybody who mentioned it.`, later: `It’s got cold out. *She turns her own collar up, sees you watching, and scowls.* Xuan Ji’s orders. I’m not soft. It’s medical.` },
      ],
    },
    {
      id: "fengling_g_shout",
      about: ["yunxi"],
      when: { concord: "banquet" },
      line: `Took Fairy Yun Xi up on a hill and taught her to shout. She’d asked me! Whispered it. She’s never done it, not once in her life. So we filled our lungs, and I went, and then she went. ‘Excuse me!’`,
      replies: [
        { say: `How loud?`, back: `A sheep looked up. ONE sheep. By sundown she’d got as far as ‘Oi’. Mist coming off her like steam off a horse, sleeves rolled up. I told her it was grand. It WAS grand.`, later: `Yun Xi’s been practising. One of her disciples came to me, dead worried. He says the Fairy goes behind the waterfall every morning, and somebody in there keeps shouting ‘OI’.` },
        { say: `What did she want it for?`, back: `She wouldn’t say. Then going down she tells me, ‘There was a day I should have.’ And that’s all. I didn’t ask. I walked on that side of her the rest of the way.` },
        { say: `You’d have made a good teacher.`, back: `Ha! I teach three things. Shout, duck, and eat when there’s food. *A pause.* She’s the best of them at the last one, mind. I had two buns in my saddlebag, and then I had mist.` },
      ],
    },
    {
      id: "fengling_g_bet",
      about: ["yunxi", "chilian", "yemo"],
      when: { concord: "banquet" },
      line: `Me, Chi Lian and Ye Mo have got a pot going. Whoever gets a swear word out of the Fairy first. Nine months. It’s up to two horses, a silver mine and something in a box that hums.`,
      replies: [
        { say: `Any near misses?`, back: `Ye Mo dropped a wardrobe on her foot. ‘Goodness,’ she says. Goodness! With a WARDROBE on her! Chi Lian called for a count. We decided ‘goodness’ isn’t one, but it was very close how she said it.` },
        { say: `Has anyone asked her?`, back: `That’s cheating. *She says it with real shock, for her.* Mind you, she did ask me last week how the pot was standing. Quite casual. And then she went off smiling at a tree. D’you think she’s got a cut?`, later: `Yun Xi’s IN on it! She takes a tenth from Ye Mo every month to keep her mouth clean. I’ve never respected anybody so much in my life.` },
        { say: `I know what would do it.`, back: `Tell me! No. Don’t. I’d have to split it with you. *She lasts about two breaths.* Is it tea? It’s tea, isn’t it? It’s that yellow tea. I KNEW nobody could like it that much.` },
      ],
    },
    {
      id: "fengling_g_button",
      about: ["yemo"],
      when: { concord: "banquet" },
      line: `I’d a button hanging off my coat, the night of the banquet. Hanging by a thread. I fell asleep. Woke up, and it’s on. Eight tiny stitches, and a little shank. I’ve asked everybody. Nobody’ll own to it.`,
      replies: [
        { say: `Who was sitting nearest?`, back: `Ye Mo. But that’s daft. She’s the terror of the abyss. Mothers use her to get kids to bed. *She turns her cuff over and squints.* ...It’s black silk, this thread. It’s got a sort of shine.`, later: `I tore a pocket and sat next to Ye Mo on purpose. Then I snored. I’m a good snorer. The pocket’s mended. There’s a button IN it.` },
        { say: `Someone who cares about coats.`, back: `I’ve had this coat nine years. It’s had arrows in it. Nobody’s ever sewn anything on it but me, and I use fishing line. I’d like to shake their hand. I’d be careful with it. The hand.` },
        { say: `A ghost, obviously.`, back: `That’s what SHE said! Straight off, before I’d got the question out. ‘It was a ghost.’ Looked me dead in the eye. I’ve had raw recruits lie to me better than that with the hen under their shirt.` },
      ],
    },
    {
      id: "fengling_g_rations",
      about: ["yemo"],
      line: `The lads all know the Empress of the Velvet Abyss eats prisoners. So we had three of hers in the cage, and I asked. ‘Oh, no,’ says the big one. ‘She does do soup.’ And he got all homesick.`,
      replies: [
        { say: `She feeds them well, then.`, back: `Better than me! He gave Auntie Rong the recipe. She’s furious. It’s GOOD. I sent him home with a note for Ye Mo. ‘Nice soup.’ She wrote back that if I told a soul, she’d have my tongue.`, later: `Second note from Ye Mo, about the soup. ‘More pepper.’ No name on it. But I know a cook when I hear one.` },
        { say: `What did you do with them?`, back: `Taught them dice and gave them back. The big one cried. Says he’ll be captured again in the spring, if it’s all the same to me. I’ve pencilled him in.` },
      ],
    },
    {
      id: "fengling_g_fish",
      about: ["huaqing"],
      line: `Years back the Upper Court sent me a decree. Nine foot long, gold edges, telling me to disband. Auntie Rong wrapped a carp in it. Baked it. The ink came off on the skin, so I’ve eaten most of Hua Qing’s handwriting.`,
      replies: [
        { say: `How did it taste?`, back: `Bit formal. *She’s plainly been saving that one.* But you could still read the tail end, under the seal, all small. ‘If this cannot be done, kindly feed them through the winter.’ I kept that piece.`, later: `I showed Bao that fishy bit of Hua Qing’s. He says some grain carts turned up that winter with no crest on. He hadn’t liked to say.` },
        { say: `She’d have had your head.`, back: `For a carp? I’d like to see her try. She’d have to come down here and stand in the mud. *Grudging.* Though she’d likely be good at it. You can tell by how a woman writes ‘forthwith’.` },
        { say: `Did you disband?`, back: `I sent back the bones! With a bow on! The envoy who took them told my lads the Empress looked in the box, shut it, and had a coughing fit for a quarter of an hour.` },
      ],
    },
    {
      id: "fengling_g_curse",
      about: ["huaqing", "xinglan"],
      when: { concord: "huddle" },
      line: `Three thousand years on a throne, and nobody ever taught Hua Qing to swear. So I did. After the painting, round the back, with Xing Lan holding the lantern. She took notes. NOTES!`,
      replies: [
        { say: `How did she get on?`, back: `She’d got the words, but she said them like she was opening a bridge. Then she sat on a hot kettle. Gods! It came out of her like a cavalry charge. Xing Lan dropped the lantern and clapped.`, later: `Report from the Upper Court. Some minister told Hua Qing it couldn’t be done, and she said a word. One word. He’s retired. She sent me a side of beef.` },
        { say: `Which word?`, back: `I’m not saying it in front of you, you’d only blush. It’s Auntie Rong’s. She got it off a mule driver in the year of the flood. It’s hardly ever been let out. Hua Qing said it had ‘excellent bones’.` },
        { say: `And Xing Lan?`, back: `Knows more than I do! Turns out if you listen to Heaven all day, you hear what the gods say when they stub their toes. All in white, with a hazelnut in her cheek. I had to sit down.` },
      ],
    },
    {
      id: "fengling_g_gallop",
      about: ["xinglan"],
      when: { concord: "banquet" },
      line: `I put Xing Lan on a horse. She’s forever being told what happens next. So I said, you hold on, and I’ll slap his rump, and then you tell me. She yelled ‘I DON’T KNOW’ the whole length of the valley.`,
      replies: [
        { say: `Did she stay on?`, back: `Till the ditch! I got there blowing like a bellows, and there’s only her boots showing. And she’s laughing. Mud in her teeth. ‘Nobody told me there was a ditch,’ she says. Like I’d given her a present.`, later: `Xing Lan’s got her own horse. I asked what she’d call him. She said she’d wait and see. So he’s ‘Wait and See’. He answers to it.` },
        { say: `You might have warned her.`, back: `And spoil the only surprise she’s had since the moon was new? She grabbed my hand coming out, and forgot to give it back. We walked home like that. I didn’t like to mention it.` },
        { say: `Can I have a go?`, back: `You? On him? *She looks you up and down with a horse dealer’s eye.* He’d need to be paid extra. Come at dawn. Bring dry trousers. There’s a ditch, and I’ll not tell you where.` },
      ],
    },
    {
      id: "fengling_g_goat",
      about: ["chiyue"],
      when: { concord: "duo_fengling_chiyue" },
      line: `The Matriarch of the Crimson Eclipse was outside my tent this morning, before the drums. With a goat. ‘You told me a story about a goatherd,’ says Chi Yue, ‘and you’ve never milked one. It shows.’`,
      replies: [
        { say: `Did you learn?`, back: `It kicked me in the shin. It kicked her in the shin! She looked it in the eye, and it looked back. She’s outlasted mountains. She blinked first. ‘Well,’ she says, ‘that’s a good goat.’`, later: `Chi Yue left that goat ‘for a day’. Nine days ago! She’s eaten a map, and she sleeps on my feet. I’ve called her Auntie. Don’t tell anyone.` },
        { say: `She came all that way?`, back: `She’d got milk on her sleeve and her hair in a plait, and she never once said what it was for. Ma used to talk about goats. I’d told her that. One time, in the dark. *She drinks, quickly.*`, later: `Chi Yue came to see how the goat was. She’d brought her a turnip. She’d brought me one as well, and stood there till I ate it.` },
        { say: `Who won?`, back: `We got half a cup. We sat on upturned buckets and passed it back and forth. It was warm, and it had a hair in it. Don’t laugh. I’ve had wine from kings that wasn’t as good.` },
      ],
    },
    {
      id: "fengling_g_auntie",
      about: ["chiyue"],
      line: `Every army has a story about Chi Yue. Ours is, some fool of a general shook his spear at her once and said, ‘Kneel, crone.’ She said, ‘You first, dear, my knees are bad.’ And he DID.`,
      replies: [
        { say: `Is it true?`, back: `My first captain had it off his gran. He’d only tell it drunk, and he’d always get up after and check the tent flap. She’d made the general hold her wool. For three hours. While the battle went on.` },
        { say: `You admire her.`, back: `She’s what I want to be. Old and rude, with nobody left alive who’d dare tell me to sit up straight. *She scratches her chin.* I’ve got the rude. I’m working on the other.` },
        { say: `Remind me never to say crone.`, back: `Say it! I’ll sell tickets. I’ll put you down as a brave lad, badly advised, and I’ll hold your wool for you after. What’s your favourite flower? No reason.`, later: `I heard you were polite to Chi Yue. Good lad. I’ve sent the flowers back.` },
      ],
    },
    {
      id: "fengling_g_turnips",
      about: ["tieshan"],
      when: { flag: ["duan_lie_released"] },
      line: `Duan Lie’s turnips have come up wrong. He used to lead ten thousand men, and he’s written me a full page about leaf curl. You let him go, so this is your doing. I hadn’t a clue. I gave it to Tie Shan.`,
      replies: [
        { say: `What did Tie Shan say?`, back: `Read it twice. Came back with a bag of ash and a drawing of a turnip. A lovely drawing! With arrows! ‘Not your fault. Soil.’ I put the war seal on it and sent a rider.`, later: `Duan Lie’s turnips are saved. He stood in his field and cried, he says, and his neighbour came and stood with him. He’d never had a neighbour before.` },
        { say: `Should I have let him go?`, back: `I’d have taken his head. I had the block out! And then you’ve got a head, and what do you do with THAT? This way there’s a man who worries about turnips. I’d not have thought of it.` },
        { say: `Send him a recipe as well.`, back: `Gods, somebody should! You’ve not had his soup. Bao was sent a jar. He used it on the axles. They’ve never run so quiet.` },
      ],
    },
    {
      id: "fengling_g_fan",
      about: ["xiewuyou"],
      when: { beat: "ch7_b5" },
      line: `That week when your Xie Wuyou talked all those armies into going home. D’you know he did me first? Sat on my camp stool with that fan. ‘Whose war is it, my lady?’ I threw a boot at him.`,
      replies: [
        { say: `Did it work?`, back: `I threw the other one the next day. It was a good question, though. It got in like a splinter. By the third night I’m lying there thinking, whose bloody war IS it? And I’d no boots.`, later: `Xie Wuyou’s given me back my boots. From that week. He’d had them resoled. There was a note in the left one. ‘Whose boots are they?’ I’ll kill him.` },
        { say: `He never told me that.`, back: `He wouldn’t. Last day, he folds up his fan and says, ‘You were the only one who asked me to stay for supper.’ Well, it was raining! What was I meant to do?` },
        { say: `Did you miss the fight?`, back: `I sat on my horse on a hill with nobody to hit, and there were ten thousand lads going home over the ridge, singing. I was that angry. I’ve dreamed about it since. It’s a good dream.` },
      ],
    },
    {
      id: "fengling_g_forge",
      about: ["yanming", "duguxue"],
      when: { arc: "b_temper_and_edge" },
      line: `Dugu Xue’s been up to Yan Ming’s forge again. Every evening, ‘for maintenance’. It’s one sword! I’ve asked the smiths. It was sharp in spring. The whole camp’s got money on it.`,
      replies: [
        { say: `What are the odds?`, back: `Two to one they kiss by the snow. Evens they already have. Nine to one Xue says so in words. Bao’s holding the pot, and he’s stopped sleeping. I’ve got six silver on Yan Ming dropping a hammer.`, later: `She dropped the hammer! Yan Ming! Xue had said ‘nice apron’. Six silver! I bought the lads a round, and we all drank to the hammer.` },
        { say: `Leave them be.`, back: `I AM leaving them be. From behind the coal shed, with a very decent view. *She has the grace to look at her cup.* They were only sitting there. Not talking. I went home after a bit.` },
        { say: `What do you think?`, back: `Xue used to eat stood up, facing the door. Eighteen years I’ve known of her, and I never once saw that woman sit with her back to a room. She does it there. So. I think it’s very good maintenance.` },
      ],
    },
    {
      id: "fengling_g_mule",
      about: ["yanfeiyan"],
      line: `Yan Feiyan’s got a mule he calls Minister. It’s in love with my horse. My Breakfast, who bites! It stood by his stall two days with a mouthful of hay, holding it out. He took it, too. Gently.`,
      replies: [
        { say: `That’s rather sweet.`, back: `It’s ruining him! He let a groom pat him. Feiyan came to apologise, dead formal, hat under his arm. We leaned on the rail for an hour and watched them. He’d got buns. We never said ten words.`, later: `Feiyan came by about the mule again. He slept till noon in my hay, on his back, boots off. I put a guard on him and told everyone to shut up.` },
        { say: `What does Feiyan make of it?`, back: `‘I have known worse matches at court.’ With his face like a shut door! It was a joke. Yan Feiyan made a JOKE. I hit him on the back, and three buns fell out of him.` },
      ],
    },
    {
      id: "fengling_g_vanguard",
      about: ["luchen"],
      line: `Your Lu Chen called out my whole vanguard. Forty of them! One at a time. And he’d stop before each and ask the man’s name, and where he was from. The fighting took an hour. It went on till dark.`,
      replies: [
        { say: `Did he win?`, back: `Lost nineteen. He was so pleased about the ones who beat him! He’d run after them to ask how they did it. My lads were showing him. Trade secrets! I’d to send somebody to fetch them in for supper.`, later: `Lu Chen’s written to the vanguard. All forty, by name. They’ve pinned it up over the beer. They’d follow that boy off a cliff.` },
        { say: `That’s Lu Chen for you.`, back: `There’s a big sour bugger in the third rank, hasn’t talked since Grey Ford. Told that lad about his village. The pond and everything. Nobody’d ever thought to ask. Me neither. I went and asked him about the pond.`, later: `That sour bugger with the pond’s started telling jokes. They’re awful. This is Lu Chen’s fault. I laughed at one, so there’ll be more.` },
      ],
    },
    {
      id: "fengling_g_stockings",
      about: ["ruoxi", "qinshuang"],
      line: `You know Bai Ruoxi knits? She sent my scouts forty pair of stockings. No two match. I don’t mean colours. One of them’s got a thumb. The lads won’t wear anything else.`,
      replies: [
        { say: `Why, if they’re so bad?`, back: `Because somebody MADE them! She’s all straight back and duty, and she sat up nights over that thumb. They toss for that one. Whoever wins salutes with it. Qin Shuang offered a week’s pay for it. They said no.`, later: `Ruoxi came to the scouts’ dinner. Forty lads put their odd feet up on the bench, all together. She went brick red. Then she asked who’d got the thumb.` },
        { say: `Don’t tell her that.`, back: `D’you think I’m soft? I wrote her a very stern letter. ‘Recieved, stockings, 40. Quality, military.’ She’s sent another forty. I’d say she’s getting better, but I’d be sorry if she did.` },
      ],
    },
    {
      id: "fengling_g_needle",
      about: ["linyue", "guwen"],
      line: `If you tell anyone this, I’ll break your thumbs. Lin Yue came to put eleven stitches in my arm. I’ve had arrows out with a spoon. She shows me this tiny little needle, all kind, and over I go.`,
      replies: [
        { say: `You fainted?`, back: `I RESTED. Suddenly. On the floor. I woke up with the arm all done, and she’s singing something about a duck. She told the lads I’d been called away. But Gu Wen was there. He wrote ‘thud’ on his card.`, later: `Lin Yue was in the yard with a needle, sewing on some lad’s patch. She saw me, and put it behind her back. I’d die for that woman.` },
        { say: `Your thumbs are safe with me.`, back: `MY thumbs? It’s YOUR... *She stops, counts it through, and starts to grin.* Ha! All right. Give us your hand on it. She stitched it neat, see? Eleven. She put a little curl on the end. That’s not medical.` },
      ],
    },
    {
      id: "fengling_g_tears",
      about: ["waner"],
      line: `Ye Wan’er taught me to cry. On purpose! You think of something sad, and don’t blink. I tried it on a grain merchant. Two fat ones, straight down. He dropped his price by half, and gave me his handkerchief.`,
      replies: [
        { say: `What did you think of?`, back: `A pudding I dropped when I was six. Wan’er says most of them use a dead mother. *She turns a button over and over.* I said I’m not putting mine to work. She said, ‘No. Good.’`, later: `I tried the crying on Auntie Rong, to get out of my greens. She handed me an onion. ‘Do it properly, brat.’ Wan’er says there’s no fooling the old school.` },
        { say: `Do it now.`, back: `Watch. *She stares at you, unblinking, huge and tragic. A long time passes. One eye twitches.* ...It’s no good. You’ve got a nice face on. I can’t think about the pudding with you sat there.` },
        { say: `That’s extortion.`, back: `It’s THEATRE. Wan’er says the difference is whether they clap. He did, you know. I told him after, because I felt bad. He wants his wife to come and see it.`, later: `The grain merchant brought his wife, to watch me cry. She’d packed a lunch. I got a standing clap, Wan’er says you have to bow, and I hit my head.` },
      ],
    },
    {
      id: "fengling_g_names",
      about: ["shuyao"],
      line: `You know my book. The widows’ one. Shu Yao asked if she could see it. I thought, here we go, a grand lady who’ll tut at the spelling. She read the whole thing out loud. Every name. It took her till morning.`,
      replies: [
        { say: `Did you stay?`, back: `I made the tea. She’d stop, and ask how a name was said, if she wasn’t sure. I’d have to think. What did his mates call him? And I’d say it, and she’d say it. Like handing over a cup.`, later: `Shu Yao’s been back about the book. The lad on page nine’s really Wei, not Way, and he doesn’t mind. I’ve not asked how she knows.` },
        { say: `How was the spelling?`, back: `There’s one where I’d put ‘Wensday’, because I never knew his name, only the day. She read it out just like the rest. ‘Wensday.’ Bowed to it and everything. She’s all right, that one.` },
      ],
    },
    {
      id: "fengling_g_ladles",
      about: ["lingxiao"],
      line: `Marshal Ling Xiao came to inspect my camp, and got as far as the kitchen. Four days! He’s hung the ladles by size. He’s got the pot boys numbering off. Auntie Rong called him ‘my angel’. She’s never called me anything but brat.`,
      replies: [
        { say: `Are you jealous?`, back: `Of a LADLE rack? *She cracks a walnut in her fist.* She gave him the crispy bit. Off the bottom of the pan. That’s MY bit! And she looked me in the eye while she did it.`, later: `Ling Xiao sent me the crispy bit. In a dispatch case. He’d been ‘unaware of the prior claim’. He’s all right. I sent him a ladle.` },
        { say: `He needs to be useful.`, back: `I know. I’ve had men like that. You take away the war, and they stand about like a door with no house. So I let him. And you can find the big ladle now.`, later: `Somebody hung the big ladle on the small ladle’s hook. Ling Xiao wasn’t even here! The pot boys held an inquiry.` },
      ],
    },
    {
      id: "fengling_g_butcher",
      about: ["tieshan", "yanluo"],
      when: { arc: "b_shield_and_axe" },
      line: `There’s a lad in my camp who calls his girl ‘butcher’. Down on one knee. ‘Marry me, butcher.’ That’s Yan Luo and Tie Shan’s doing. It’s got out. It’s a term of ENDEARMENT now.`,
      replies: [
        { say: `What did she say?`, back: `Said yes, and hit him with a ham. They’re saying it all down the valley. Old couples! There’s a baker’s wife who hasn’t been called anything sweet for thirty years. ‘Morning, butcher.’ She dropped the loaves.`, later: `I called Bao ‘butcher’, to try it. He went and lay down. I’d not meant anything by it. He’s been very nice to me since.` },
        { say: `Do those two know?`, back: `Yan Luo does. He’d got a list. Forty-one cases, by district. He read it to Tie Shan, all solemn, and Tie Shan thought about it. ‘Good word,’ he says. ‘Used to be a bad one.’ Then they had their soup.`, later: `Number forty-two for Yan Luo’s list. My farrier and the egg woman. ‘Butcher,’ he says, and gave her a horseshoe. I’ve written it up for him.` },
      ],
    },
    {
      id: "fengling_g_barrels",
      about: ["fengzhi", "lengshuang", "yanming"],
      when: { wed: "fengling" },
      line: `I got a bill for our wedding. From Highness! Three hundred barrels, ‘consumed or otherwise’. So I wrote underneath, ‘What’s otherwise?’ And it came back with a list.`,
      replies: [
        { say: `What was on the list?`, back: `Item, one barrel, ridden. Item, one barrel, proposed to. That was Bao. Item, one barrel, last seen heading north under Queen Leng Shuang. She was only borrowing it! She was sat on it when I found her. She was conducting.`, later: `Leng Shuang’s returned the barrel. Washed. With a receipt, and a note saying she has no memory of any song. There were four verses, villain. She did the hand movements.` },
        { say: `Did you pay it?`, back: `Went to pay it. Turned it over, and on the back it says, ‘Settled, with love, by the claimant.’ I’ve read it eight times. The claimant’s HER. She sent me a bill so she could tell me she’d paid it.` },
        { say: `I remember very little.`, back: `You carried me over the doorstep! And I carried you. So we went in sideways and took the door frame with us. Yan Ming’s hung it on her wall. Best thing we ever broke, she says.` },
      ],
    },
    {
      id: "fengling_g_loose",
      about: ["duguxue", "yanfeiyan"],
      when: { unwritten: "fengling" },
      line: `Now I’ve got this violet thread, I keep looking for what’s different. I asked Yan Feiyan how it feels, not being told where to stand. He thought for a bit. ‘Draughty,’ he says. ‘You’ll like it.’`,
      replies: [
        { say: `And do you?`, back: `I got up yesterday and turned left. That’s all. I always turn right out of the tent, to the horse lines. There’s a hill on the left! With a tree! Eighteen years I’ve camped by that bloody tree.`, later: `I took Dugu Xue up to see my tree. ‘That’s a tree,’ she says. We stopped till dark. She’s hung her second-best sword on it, so it’s ours.` },
        { say: `What did Dugu Xue say?`, back: `Didn’t say anything. She came and stood next to me. Then she kicked me in the ankle, hard, and when I yelled she says, ‘Still you.’ And off she went. I felt better all day. I limped.` },
      ],
    },
    {
      id: "fengling_g_star",
      about: ["moqing", "tieshan"],
      line: `Mo Qing looked up my star for me. He says it isn’t one. It’s a hole. Somebody’s put a boot through the sky and the light’s getting in. I said, that’s the best thing anybody’s ever told me.`,
      replies: [
        { say: `Was he sure?`, back: `With HIM? He’d told Tie Shan it would stay dry, and we were all sat there with water running out of our hats. But he didn’t charge me. He charges when he’s making it up. So I’m having it.`, later: `I found my star last night. The boot hole. Mo Qing said, ‘Left of the plough.’ It was right of the plough. But it’s there. I waved.` },
        { say: `Which boot?`, back: `That’s what I said! And he goes quiet, and he says, ‘Small.’ *She looks at the lamp.* I ran off when I was ten. In the winter. I’d only got the one. He couldn’t have known that, could he?` },
      ],
    },
    {
      id: "fengling_g_n_pillow",
      about: ["fengzhi"],
      when: { concord: "kiss_fengzhi_fengling" },
      night: true,
      line: `Highness tells me I talk in my sleep. She won’t say what! She gets this soft look, and changes the subject to tariffs. *Her foot shoves in under yours.* You’ve slept next to me, villain. Out with it. What do I say?`,
      replies: [
        { say: `You ask if anyone’s hungry.`, back: `...Oh. That was Ma’s. She’d say it going round the fires, last thing. I didn’t know I’d got that. And Highness answers me? Every time? *She pulls your arm round her, hard.* What does she say?`, later: `I asked Highness about the hungry thing. She said, ‘I always tell you they have eaten.’ I kissed her so hard she lost an earring. We’ve still not found it.` },
        { say: `State secrets. Troop numbers.`, back: `Ha! Then you’re both spies, and I’ll have to keep you where I can see you. One each side. She steals the blankets, and you’ve got cold feet. It’ll be hell. *She’s grinning like a wolf.* When can you start?` },
      ],
    },
    {
      id: "fengling_g_n_pelt",
      about: ["yanming"],
      when: { joint: "tribute_on_the_tiger_pelt" },
      night: true,
      line: `Yan Ming’s been asking after that tiger pelt. ‘How’s the rug?’ In front of the smiths, with a straight face! I said it wants beating. She dropped a bucket. I had to go and stand behind a horse.`,
      replies: [
        { say: `It could do with airing.`, back: `*Her bare toes work slowly up your shin.* That’s what I told her. She says she’s free on the ninth, she’s bringing the wine, and she’s been practising with her left arm. She says you’ll know what that means.`, later: `The ninth’s fixed. I’ve had the rug out over a fence all day. Three people asked what it was in aid of. I said, ‘Morale.’` },
        { say: `Who won, in the end?`, back: `She says her. I say me. *She leans over till her breath’s in your ear.* There’s only the one witness, and he was flat on his back, looking pleased with himself. So come on. Who won?` },
      ],
    },
    {
      id: "fengling_g_n_brazier",
      about: ["chilian", "lengshuang"],
      when: { concord: "huddle" },
      night: true,
      line: `You should’ve heard us after that painter went home. Me, Chi Lian and Ice-face, in our shifts, with one blanket. We were on about you. Chi Lian does your walk. She’s got the shoulders. It’s filthy.`,
      replies: [
        { say: `What did you say about me?`, back: `The thing you do with your thumb. I said it, and there’s this silence. And they both go, ‘Oh, he does that with YOU as well?’ *She throws back her head and howls.* Ice-face went pink to the collarbones!`, later: `I told Chi Lian you’d asked what we said. She says to tell you it was all very respectful. Then she fell off the bench.` },
        { say: `What did Leng Shuang say?`, back: `Nothing. She’d had two cups. Then ever so quiet, into the blanket. ‘His hands are always warm.’ We both went to pieces. *She takes one of yours and holds it to her neck.* They are, too. Leave it there.` },
      ],
    },
  ],
  news: {
    conquest: [
      {
        line: `{realm}! In the BAG! I heard, and I kissed Bao. He’s applied for a transfer. Sit down, sit down, tell me the bit where it nearly all went wrong.`,
        replies: [
          { say: `The gate wouldn’t open.`, back: `There’s always a bloody gate! And I bet it opened inwards. *She’s beating the table.* I lost two teeth and a good ram on one like that. We’d been pushing all morning, and there was a sign.` },
          { say: `Nothing went wrong.`, back: `Liar. Something always does. Somebody forgot the ladders. Somebody’s horse sat down. Come on! I’ll tell you mine. I once charged the wrong castle.`, later: `You never told me what went wrong at that last one. I’ve put it round the camp that you got stuck in a window. You’re very popular.` },
        ],
      },
      {
        line: `So you’ve taken {realm}. Have they eaten? Never mind the flags. Day one, you get a pot on in the square, a big one, and you stand there and eat out of it first.`,
        replies: [
          { say: `It’s already on.`, back: `*She looks at you for a moment, and her face does something complicated.* Course it is. Look at you. I’d have followed you when I was seventeen. I’d have carried your spoon.` },
          { say: `Why first?`, back: `Shows them it isn’t poisoned. I’ve had a whole town stood round me, watching me chew. Then this nipper comes up and puts his hand in my pocket. That was it. That was them won.` },
        ],
      },
      {
        line: `The lads are singing about {realm} already. There’s eleven verses, and you’re nine foot tall. In verse six you do something with a bull.`,
        replies: [
          { say: `I never touched a bull.`, back: `Don’t tell THEM that! They’ve got a chorus to it. It goes ‘Moo’. Three hundred men, villain. In harmony. I was moved.`, later: `They’ve put another verse in. The bull’s forgiven you. There wasn’t a dry eye.` },
          { say: `Sing me the good bit.`, back: `I’ll not. It’s rude about your nose. *She hums it anyway, hopelessly flat, and gives up at the top note.* But at the end they all come home. That’s the good bit. It’s hardly ever in there.` },
        ],
      },
    ],
    arrival: [
      {
        line: `{who}’s come in with us, then! Good. Have they got a bowl? Nobody’s anybody till they’ve got their own bowl.`,
        replies: [
          { say: `I’ll see to it.`, back: `A proper one. Wood. With a mark on, so nobody can pinch it. *She holds up her own, and it’s more nick than bowl.* That’s twenty-five years, that. I’d save it before I’d save the tent.`, later: `I’ve sent up a bowl for the new one. I did the mark myself. It’s meant to be a star. If they ask, it’s a star.` },
          { say: `They got the good spoon too.`, back: `You gave them the good SPOON? Gods, you’re gone. That’s how it starts. First it’s the spoon, and then you’re lying awake wondering if their boots leak.` },
        ],
      },
      {
        line: `Heard about {who} joining. I had a wager on it with Bao. I said spring. He said, ‘As soon as the Sect Master smiles at them.’ I owe him a hat.`,
        replies: [
          { say: `I barely smiled.`, back: `That’s worse! It’s the little one that does it. The big one, a person can fight. *She squints at you with deep suspicion.* You did it at me. I had an army, and I came down off my horse.` },
          { say: `What kind of hat?`, back: `Fur. With flaps. In this heat! He’s wearing it now. He’s gone the colour of a beetroot, and he won’t take it off, because he won it.`, later: `Bao fainted in the hat. We’ve got him in the shade. He says it was worth every minute.` },
        ],
      },
      {
        line: `So there’s {who} up at yours now. Listen. They’ll say they’re fine, the first week. They’re not. Leave a door open, and don’t stand in it.`,
        replies: [
          { say: `That’s good advice.`, back: `I got it off a cook. I slept with my boots on for a year, my first camp. Nobody said a word. There was just always a bit of bread left on the end of the bench.` },
          { say: `You could come and say hello.`, back: `Me? I’d frighten them. I say hello, and people check for exits. *But she’s thinking about it.* I’ll bring a pie. Nobody ever ran from a pie.`, later: `I took your new one that pie. I said, ‘Hello.’ I did it quiet. They only jumped a bit!` },
        ],
      },
    ],
    wedding: [
      {
        line: `You married {who}! I cried like a drain. I’d got a clean shirt on and everything. Then I caught the flowers, and I’ll be honest, there were three women in my way and I used my elbows.`,
        replies: [
          { say: `I saw. You flattened a duchess.`, back: `She was in my line! I said sorry. I gave her a petal. *She picks a real one, brown and squashed, out of her belt.* I’ve still got mine. I don’t know what for. Shut up.`, later: `I’ve put those flowers from the wedding in water. A bucket. The horse ate half, but he left me the ribbon.` },
          { say: `Were you jealous?`, back: `For about as long as it takes to eat a chicken leg. Then she smiled at you, and I thought, oh, all right. *She socks you in the arm, and not gently.* Look after her. Have you got enough blankets?` },
        ],
      },
      {
        line: `Everybody’s sending {who} silver for the wedding. What’s she to do with silver? I sent a mule. A mule’s a proper present. A mule says, ‘I thought about you carrying things.’`,
        replies: [
          { say: `She loves the mule.`, back: `Course she does! What did she call it? No, don’t tell me, I’ll cry again. I tied a bow on him, and he looked that daft. I had a word with him before he went. About kicking.`, later: `That mule I gave for the wedding’s got his own cushion, I hear. By the FIRE. I’ve half a mind to get married myself and send him an invite.` },
          { say: `He’s eaten the garden.`, back: `He’ll have been nervous. New house, all those strangers. You’d eat a garden. *She pats your knee.* Give it a month. They’ll be thick as thieves, and you’ll be the one sleeping in the stable.` },
        ],
      },
    ],
    unwritten: [
      {
        line: `{who}’s got one of those violet threads. That’s a deserter, that is. Walked clean out of Heaven’s army. I’d stand that person a drink in any town there is.`,
        replies: [
          { say: `You hang deserters.`, back: `From MINE. I feed people. Heaven never fed a soul, it just shouts orders. *She raises her cup at the roof.* Here’s to going over the wall in the dark, with your boots round your neck.` },
          { say: `They were scared, I think.`, back: `So was I. You keep waiting for the dogs. You get a mile, two mile, and there’s no dogs. And you sit down in a field and don’t know what to do with your hands.`, later: `I sent up a flask, for that violet thread. I put, ‘No dogs.’ I got a note back that just said, ‘No dogs!’ I’ve stuck it in my crown.` },
        ],
      },
      {
        line: `I’m told {who} got clear. Off the page, out of the story, violet thread and all. How did they look, after? I always want to know how they look.`,
        replies: [
          { say: `Taller, somehow.`, back: `Yes! That’s it! I’ve seen it, when we’d break open a slave train. They come out all bent, and they stand there. And then the shoulders go. *She does it, slowly, with her own.* Best sight there is.` },
          { say: `Hungry.`, back: `Ha! That’ll be it! You can’t do that sort of thing on an empty stomach. I hope you’d got something in. If you tell me it was that dry cake again, I’ll have to come up there.`, later: `I’ve sent a ham, after what you said. ‘Hungry.’ It’s a big ham. It’s from all of us.` },
        ],
      },
    ],
    couple: [
      {
        line: `{who}! I KNEW it! I’ve been saying so since I first saw them stood that far apart. Nobody stands that far apart by accident!`,
        replies: [
          { say: `You owe someone money.`, back: `I had it the wrong month. *She’s emptying her pockets onto the board.* Two silver, a button and half a biscuit. I don’t care! I’d lose it again. Did they go all shy? Tell me they went shy.`, later: `I saw those two again. They’re standing THIS far apart now. *Finger and thumb, nearly shut.* I had to go and yell at somebody till I felt normal.` },
          { say: `What gave them away?`, back: `One of them had a cold, and the other one turned up with soup and said she was passing. PASSING! With a lid on! Nobody passes with a lid on. That’s a siege.` },
        ],
      },
      {
        line: `Heard about {who}. Good. GOOD. Two hard women finding out they can put the swords down. I had something in my eye for about an hour.`,
        replies: [
          { say: `You old romantic.`, back: `Say that outside, and I’ll drop you in the trough. *She sniffs, enormously.* I just think it’s good tactics. You’ve got one to sleep and one to keep the fire in. That’s all it is. Shut up.` },
          { say: `Heaven wanted them enemies.`, back: `Heaven wants its head examined. It had all of us lined up to scrap over one pretty man. As if there wasn’t enough of you to go round! As if we hadn’t got EYES!` },
        ],
      },
    ],
    office: [
      {
        line: `You’ve made {who} an official! With a seal! I had a seal once. I used it to crack walnuts. Worked a treat, till I had to sign a treaty and it said ‘walnut’.`,
        replies: [
          { say: `Did the treaty hold?`, back: `Still does! ‘The Peace of the Walnut.’ I’ll swear on it. Nobody’s dared break it, because nobody knows what it means.`, later: `I got the walnut seal out to show the lads. It still works. I’ve just made peace with a tavern.` },
          { say: `Any wisdom for {who}?`, back: `Shout early in the day, and get it done with. Always know what your people had for breakfast. And if somebody brings you good news with their hat on, check behind them.` },
        ],
      },
      {
        line: `So {who}’s got a desk now. Poor sod. I was given a desk. I’ve still got it. It’s holding up the end of the bridge at Mutton Ford.`,
        replies: [
          { say: `Desks have other uses.`, back: `You’d know! *The eyebrows go up and down.* Sorry. It was right there. Go on, then, what’s the job? Is there shouting? Do they get to hit anything? Do they at least get a hat?` },
          { say: `It’s an honour, Ling.`, back: `I know it is. I’m only talking. Somebody’s looked at a person and said, ‘You, I’d trust you with it.’ You don’t forget that. I can tell you the day, and what we’d had for dinner.` },
        ],
      },
    ],
    realm: [
      {
        line: `{realm}! What’s that in soldiers? I never know with cultivators. Can you lift a horse? Can you lift a horse with me on it?`,
        replies: [
          { say: `Let’s find out.`, back: `*She has got one boot in the doorway already.* BAO! FETCH THE HORSE! No, the fat one! And get everybody up, they’ll want to see this. You mind your back. Bend your KNEES!`, later: `The fat horse has been unbearable since you picked him up. He won’t go over jumps now. He just stands there and waits to be lifted.` },
          { say: `Probably both of you.`, back: `Ha! Then what are we sat here for? *She looks you over, slower.* You don’t look any different. Same silly ears. Good. I was a bit worried you’d go all see-through on me.` },
        ],
      },
      {
        line: `They tell me you’ve gone up to {realm}. All my horses faced your mountain and stamped. My lads thought it was an attack. I thought, no, that’s my villain, showing off.`,
        replies: [
          { say: `I sneezed at the last moment.`, back: `You SNEEZED your way into {realm}? *She has to hold on to the table.* I’m having that written up! Hermits sit on a rock for a thousand years, and this one’s got a bit of dust up his nose!`, later: `I told the lads about the sneeze. Now every time somebody sneezes, they all salute. We’ve had a cold going round. Nobody’s got anything done.` },
          { say: `Were you impressed?`, back: `I was in my drawers, stood on a wagon with an axe. *She flicks a crumb at you.* Yes. A bit. I said ‘that’s mine’ out loud, and a sergeant heard. You’re not to let it go to your head.` },
        ],
      },
      {
        line: `{realm}, is it? Then you’ll need a new scar. You can’t go about being that strong with skin like a peach. People will think you got it out of a book.`,
        replies: [
          { say: `I’ve scars. You’ve counted them.`, back: `Not properly. I get distracted about the fourth. *Her eyes go down, and take their time coming back.* I could do a recount tonight. For the records. Bring a lamp.` },
          { say: `Lend me one of yours.`, back: `You can have the one on my shin. I tell everybody that’s from a siege. *She looks both ways, and leans in.* It was a rake. I was twenty-nine. I’d stepped on it to win a bet about rakes.` },
        ],
      },
    ],
    shadow: [
      {
        line: `You went after that threat yourself, I hear! On your own two feet! I was that proud, I hit a tree. And then I thought about it, and I was that angry, I hit it again.`,
        replies: [
          { say: `Poor tree.`, back: `Never mind the tree! Who had your back? Nobody, that’s who. *She jabs you in the chest, twice.* I’m a day’s ride off. I’m bored. I’ve an axe with a name. You SEND for me.`, later: `I’ve put a horse at the halfway post. Saddled, day and night. For when you next go off after some bastard alone. Don’t argue. The horse agrees with me.` },
          { say: `It was over in moments.`, back: `They’re the best sort. In, wallop, home, supper still hot. I had one take nine days once, because the fool kept apologising. Did yours cry? They cry more than you’d think.` },
        ],
      },
      {
        line: `That bit of nastiness under your shadow’s been sorted, they say. By you. In person. What did you hit it with? Be exact.`,
        replies: [
          { say: `My sword.`, back: `Your SWORD. That’s like saying you had food for dinner! Which side? Flat? Edge? Did you do the little twirl? You did the twirl. I taught that twirl to a man who lost an ear by it.` },
          { say: `A stern look, mostly.`, back: `Ha! I’ve had that look! Over a card game! I gave back a ring I’d won fair and square. *She shakes her head in admiration.* You don’t want to go wasting that. People will build up a tolerance.`, later: `I’ve been practising your stern look. I did it to the goat. She did it back. We were there an hour.` },
        ],
      },
    ],
    ruling: [
      {
        line: `You gave a ruling, and my lads are using it! Two of them had a row over a blanket, and up jumps some corporal. ‘What would Cloudpeak say?’ They’d a boy sat on a barrel, being you.`,
        replies: [
          { say: `Was I any good?`, back: `You were nine! With a moustache in soot. You let them both talk, right to the end, and then you said, ‘Has anybody asked whose turn it is to be cold?’ And they SHARED it. I’m promoting him.`, later: `The nine-year-old’s holding court every Thursday now, on his barrel, being you. There’s a queue. I’ve lost two cases.` },
          { say: `That’s flattering.`, back: `It’s a menace. I used to settle everything with one good shout! Now they want REASONS. *She prods the board.* I gave somebody a reason yesterday. It wasn’t even hard. Don’t tell them that.` },
        ],
      },
      {
        line: `Heard about your last ruling. There’s folk in my camp who’d have had it the other way, and shouted about it all night. I threw a bucket over them. But I listened first!`,
        replies: [
          { say: `Which way would you have gone?`, back: `Both down a hole till they were friends. It works, you know! I’ve had two weddings out of that hole. But you can’t do that in a hall with a nice carpet. I see that.` },
          { say: `Justice is thirsty work.`, back: `It’s bloody horrible. I’d sooner take a wall. You’ve got two people looking at you like dogs at a door, and one of them’s going home sad. *She fills your cup to the brim.* Get that down you.` },
        ],
      },
    ],
  },
  tables: {
    lost: [
      {
        line: `{who} beat you! At {game}! HA! Oh, I’d have sold a horse to see that. Do the face. What was the face? Go on, do it.`,
        replies: [
          { say: `This face.`, back: `*She has to put her head down on her arms.* That’s the one! That’s a man who’s sat on an egg! Oh, I love you. Right. Let’s have a game. I want to see it from close up.` },
          { say: `I let them have it.`, back: `You did NOT. I’ve let people have it. You go all noble round the mouth. You were robbed, stripped and left in a ditch, and I’ll hear every bit of it.`, later: `I asked {who} if you’d let that game go. I got laughed at. Good. I’d got a boot riding on it.` },
        ],
      },
      {
        line: `So you lost to {who} at {game}. Good! It’s no use playing with somebody who can’t lose. It’s like sleeping next to a statue. What did it cost you?`,
        replies: [
          { say: `My dignity.`, back: `You weren’t using it. *She rummages, and drops something in your palm.* Here’s a button. That’s your new stake. Nobody leaves my table skint. You can pay me back when you’ve won it off me.`, later: `Have you still got that button I gave you? Show me. ...You’ve got it on a STRING? Oh, you soppy sod. Sit down before I kiss you.` },
          { say: `Will you teach me to win?`, back: `Me? I’ve lost my own tent. Twice. I only know how to lose loud. *She leans in as if it’s a great secret.* You bang the table and shout for wine. Then they can’t tell which of you it was.` },
        ],
      },
      {
        line: `Runner says {who} wiped the floor with you at {game}. I told him to run back and get the details. He’s nineteen. He’s been sick in a hedge. It was worth it.`,
        replies: [
          { say: `And what did you learn?`, back: `That you said ‘well played’, and then you went and kicked a bucket. A BUCKET! I’ve never felt so close to you. How’s the toe?`, later: `I’ve sent you a bucket. A dented one. It’s for kicking. I keep one by my own door. It’s very good for the temper, and it never kicks back.` },
          { say: `I’ll have my revenge.`, back: `That’s my villain! Slowly, or tonight? I’d do tonight. I’ve got no patience for slowly. I had a feud once that needed ten years, and I kept forgetting who it was with.` },
        ],
      },
    ],
    won: [
      {
        line: `You beat {who} at {game}! Did you gloat? You’ve got to gloat. It’s rude not to. They’ll think you didn’t enjoy it.`,
        replies: [
          { say: `I took a small bow.`, back: `One BOW? No, no, no. Up. Get up. *She is on her own bench, both fists in the air, roaring at the ceiling.* LIKE THAT! And then you kiss somebody! I’m just here, if you’re stuck.` },
          { say: `I was gracious.`, back: `Gods. Gracious. I was gracious once, and they thought I’d had a stroke. Give {who} another game soon, then. It’s no good being top of an empty hill.`, later: `Did you gloat this time? You’ve got the look of a man who’s gloated. Good. I can teach you nothing more.` },
        ],
      },
      {
        line: `I had a goose on you beating {who} at {game}, and in you come, a winner! I’m that pleased. I didn’t have a goose, mind. I’d have been in terrible trouble.`,
        replies: [
          { say: `You bet a goose you hadn’t got?`, back: `It’s called confidence! It’s how I got my first fort! *She counts it out on her fingers.* So now I’m owed a goose, and I never owned one, so that’s two geese up. Highness would frame me for that.`, later: `The goose came. From your winning. She’s mean as a tax. She’s got the whole Third Company up on the wagons. I love her.` },
          { say: `You should back yourself.`, back: `Against you? I do. Every time. I’ve not had a whole pair of gloves since I met you. *She cracks her knuckles, happily.* But the odds are lovely.` },
        ],
      },
      {
        line: `Hear you took {who} apart at {game}. Now come and try somebody who’ll sit on the board when she’s losing.`,
        replies: [
          { say: `You’d sit on it?`, back: `I HAVE sat on it. The siege of Red Kettle, second night. It was that or lose my horse. They called it a draw. I had a little tower stuck to me till morning.` },
          { say: `I’m feeling lucky.`, back: `Don’t say that out loud! *She has grabbed your wrist and rapped your knuckles on the wood before you can blink.* There. It never heard. You great baby. D’you WANT the roof to come in?`, later: `You’re not feeling lucky again, are you? Don’t answer. Just knock on the table. Good boy.` },
        ],
      },
    ],
  },
  views: {
    linyue: `Lin Yue walked through my camp with her sleeves rolled up, and every lad in it found he’d got a cough. All of them! She saw the lot. She knew. She told each one he’d been very brave. I’ve never seen so many big men stand up so straight.`,
    waner: `Ye Wan’er can get slapped by a man who’s six foot away from her. I’ve seen it. Down she goes, and there’s a scream, and he’s stood there with his hands in his pockets! I laughed till I was ill. Then she showed me how to fall. It’s good falling. I’ve used it.`,
    qingxue: `She gave my scouts a lesson and used eleven words. I counted. They’ve not stopped talking about it. ‘You there. Heel down. Better.’ That lad’s had ‘better’ inked on his arm. I shout myself hoarse from dawn to dusk, and nobody’s ever had me done on an arm.`,
    shenlian: `I gave Shen Lian some lip once, and she took hold of my ear. MY ear! She walked me to a chair with it, and made me drink something green. I’m the War-Queen of the Wastes. I said, ‘Thank you, Auntie.’ It just came out.`,
    ruoxi: `Ruoxi’s a shield. You put her somewhere, and that place stays put. She stood in for one of my gate guards who’d got the flux, all night in the rain, and never said who she was. He thought she was the new girl. He’d told her to polish the hinges. She’d DONE them.`,
    qingcheng: `I tried to buy her a drink, to find out what she knew about me. She’d already paid for mine. Then she told me one thing. Just one. The name of my first horse. I’d not said that name to a soul since I was eighteen. She didn’t charge for it.`,
    sutang: `That little minx had my captains telling her their troop numbers over dumplings. I came in roaring. She gave me a dumpling. I told her where the reserves were. I don’t even know how it happened! They were REALLY good dumplings.`,
    luchen: `He tells you everything. It just falls out of him! I asked Lu Chen which way he’d attack my camp, for a joke, and he drew me a map, and said sorry, and showed me the hole in my fence. We’ve mended the hole. I wouldn’t swap him for a siege tower.`,
    hanfeng: `He sits down like an old soldier. In stages. You can tell a lot by that. He saw one of my lads shaking after a fight, and he never said anything. He went and shook next to him. Said it was the wine. That lad’s my best sergeant now.`,
    yunxi: `I called on Yun Xi once, and sat on her good mat in my spurs. She didn’t say a word. She looked at the spur. Then at the mat. Then she smiled at me ever so kindly. I’ve been in burning buildings I got out of slower.`,
    mingyue: `Ming Yue sang for the Third Company, and it was that quiet, I heard a man blink. She’d got them all bawling by the second verse. Then she winked and did ‘The Sergeant’s Trousers’. All of it. With the actions! I thought I knew that song. I didn’t know there was a verse with a swan.`,
    huaqian: `She broke into my camp. Past the pickets, past the dogs, and right into my tent. I woke up with this Hua Qian sat on my trunk, eating my sausage. ‘Your left flank’s asleep,’ she says. I offered her a job. She’d have taken it, but we’ve got no roofs.`,
    xiewuyou: `I can’t work him out, and I like him, and it drives me mad. I ask Xie Wuyou if it’s raining, and he says, ‘What would you do if it were?’ I’d get WET, man! I gave him a straight answer, and he looked like I’d handed him a baby.`,
    chilian: `Finally, somebody LOUD. We met on a road once, too narrow for both our carriages, and neither of us would back up. Two hours. In the end we got the food out. Half my army danced with half of hers. Then she backed up. She says I did.`,
    zhaolinyu: `I tried to haggle with Zhao Linyu for a load of salt. I went in with a horse, and I came out with a smaller horse. And I said THANK YOU. Bao did the sum after, on his fingers, and had to go and sit in the salt.`,
    liuqing: `I took my boots off at her tea house, and she poured for me like I was a duchess. Never looked at my hands. Everybody looks at my hands. I told Liu Qing about a boy who died at Thorn Gap. I’ve never told anybody that. She just moved the lamp a bit, so it wasn’t on my face.`,
    baizhan: `Best man with a wagon I’ve ever seen. I tried to poach him off that merchant for triple pay, and Bai Zhan says, ‘No, ma’am. Said I would.’ That’s it. That’s the whole man. I had a wheel off, and he’d fixed it while he was turning me down.`,
    fengzhi: `All that silk, and she’s got ink on her thumb. I noticed that. She writes to me on her own seal, and she’s never once put ‘kindly’ unless she meant it. I don’t know what you’d call it. She’s straight. In a very bendy hat. What are you smirking at?`,
    yaoling: `Yao Ling came to look at my wastes, and sat down in the ash, and asked it what it wanted to be. I thought, that girl’s touched. There’s a weed there now. Yellow. In ASH. I’ve put two guards on it, and one of them’s started reading to it.`,
    xiuyin: `She came to look at my trenches, and never said a word, and went. Next morning they were straight. All of them! Half a mile! I’ve fought the best sappers there are, and I never met one like little Xiu Yin. She’d left a tiny flag. I think it meant sorry.`,
    guwen: `He told me I’d got the liver of a woman of sixty. I asked if she wanted it back. Not a flicker! Then, after I’d got my shirt on, Gu Wen says, ‘Hm. That was funny.’ He’d just been checking it over.`,
    xuanji: `Half the Wastes has got a pot of that Sanctuary green stuff in the saddlebag, and nobody’s ever been sent a bill. I looked for the catch for years! I had Bao turn the jars upside down. Nothing. It just WORKS. What sort of a person does that? I can’t sleep, owing somebody.`,
    qinshuang: `YES. Her. Qin Shuang walked into my camp and shouted, ‘WHO WANTS TO GO?’ and I’ve never been so happy. We broke a wagon, a well and a cook tent. She’s strong as an ox, and she helped put it all back up after. Even the well.`,
    yingxue: `She sat on a rock outside my camp for two days, looking. The lads got jumpy. I took Ying Xue some meat and sat down as well. After an hour she says, ‘You smell of horse. Good horse.’ I’ve had medals that meant less.`,
    yanfeiyan: `I fought across from Yan Feiyan once. He held a hill against me for a week, with nothing, and then he sent my dead back, washed. All of them, with their boots on. Nobody ever sends the boots. I took my lads off that hill. I’ll never fight him again.`,
    lengshuang: `She’s a stuck-up, freezing, long-nosed fish, and nobody else is allowed to say so. A lord in my own hall called her cold once. I put him through the hatch. I don’t know why! She IS cold! Eleven years I’ve been trying to make Leng Shuang lose her temper. I’d miss it.`,
    duguxue: `First time we crossed blades, she knocked my crown off. Second time, Dugu Xue knocked it off and caught it. She said, ‘That’s loose,’ and gave it me back. I’ve begged that woman to join my banners till I was blue. If she ever said yes, I think I’d be a bit let down.`,
    yanming: `That’s my friend. That’s all. We met over a broken axle, and Yan Ming told me my wagon was built by a drunk, and I said I’d built it, and she said, ‘Well, then.’ She made me a crown, and she’s never once called me by it. It’s ‘Oi, Ling, hold this.’`,
    tieshan: `I drove a cart into Tie Shan by mistake. He was stood in the road, thinking. The cart broke. He was very worried about the cart! He carried it back to camp for me with the oxen still tied on, and they looked so embarrassed. The oxen, I mean.`,
    meiying: `Mei Ying did me once. My face, my voice, my walk, sat there in my chair giving orders. Bao caught her in no time. She’d left him a note, and everything in it was spelled right. She was livid. She’s asked me for lessons.`,
    shuyao: `My lads take their hats off when that one goes past, and they don’t know why. There was an old soldier of mine, dying, and he was scared. Shu Yao sat with him and asked what he’d like to eat. Not what he was sorry for. Dumplings, he said. She MADE them.`,
    yanluo: `He smiled at my prison tent, and four of them started confessing to things we hadn’t charged them with. One of them was a guard. I like Yan Luo. He eats a peach like it’s evidence. And he always asks if they’ve had a blanket before he asks if they did it.`,
    yemo: `When I was a nipper they told us the Empress of the Velvet Abyss would come for us if we didn’t sleep. I used to stay up on PURPOSE. I’d got a stick. I’ve seen her at a parley since, all smoke and pearls. She looked cold. I nearly went and gave her my cloak.`,
    shenyi: `Shen Yi salutes the cook. She salutes the cook’s cat. I told her to stand easy, and she went away and came back and asked me what it involved. We started with elbows. It’s going to take all winter, that. She’s got one of them nearly loose.`,
    qingmo: `She wanted to write down one of my battles. I told it her good, with the voices. Qing Mo listens to it all, ever so polite, and she says, ‘And where were you, strictly speaking?’ I was in a DITCH. Nobody’d ever asked. She’s kept the ditch in.`,
    lingxiao: `He makes his bed so tight, I bounced a coin off it. It hit me in the eye. I said, ‘Marshal, there’s nobody coming to look.’ And Ling Xiao says, ‘I know. It’s very restful.’ I thought about that all day. I’ve started folding a blanket. Just the one.`,
    moqing: `He told me I’d be drowned by a tall cow. I’ve been careful round cows for years because of him! Then I asked Mo Qing about it again, and he’d got the page upside down. It’s ‘crowned’. I’m still not sure about the cow. But I think it’s a good one now.`,
    huaqing: `I used to do her voice for the lads. ‘We are displeased.’ With a bucket on my head. Then Hua Qing sent word down through some envoy that the bucket was ‘a fair likeness’, and did I know that hers was heavier? I’ve not done it since. It stopped being funny. I sort of liked her.`,
    xinglan: `The way I heard it, Heaven tells that girl everything. Every battle, before it’s fought. And there’s one of mine where nobody could work out who’d rung the village bell the night before and got the kids out. A girl in white, they said. She’d dropped a hazelnut. I’ve still got it.`,
    chiyue: `I thought they’d made Chi Yue up, to keep recruits in at night. No! She’s REAL. She’s got dice, and a laugh like a gate coming off, and a whole mountain of rogues who’d walk into the void for her. I’d give my good axe for a night at that table. I’d wash first.`,
  },
};
