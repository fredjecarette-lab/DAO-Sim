import type { VisitWords } from "./types";

// Princess Feng Zhi when you go to her: “We” to the room, “I” to you, and never quite as busy as the desk makes out.
const OBSERVATORY = { art: "realmplaces/jade_merchant_city_observatory", name: "The Star Observatory" };

export const VISIT_FENGZHI: VisitWords = {
  id: "fengzhi",
  home: OBSERVATORY,
  hello: {
    morning: [
      "You’re before the post. Nobody’s ever before the post. Sit down, before somebody seals you.",
      "Good morning. I’ve signed forty things, and I couldn’t tell you what one of them was. I was listening for the stairs.",
      "I’ve only one eye open, Sovereign. The other’s being kept for the Timber Guild.",
    ],
    day: [
      "The Rope Guild has been told that We are indisposed. We are. We’re thoroughly indisposed to rope.",
      "Come in, and shut the door on whoever that is behind you. ...Is he bowing? Shut it gently.",
      "You took the last nine stairs in three. I do so hate it when people have energy.",
      "We were in the middle of something. *She moves it off the chair.* There. It was a province.",
    ],
    night: [
      "I sent everyone to bed an hour ago, and then I stayed up to enjoy it. You may enjoy it as well.",
      "Mind the third board, it tells Ling. Did you step on it? Then we’ve until she finds her slippers.",
      "The seal’s away and my shoes are off. You’re speaking to a private person, Sovereign, with cold feet.",
    ],
  },
  back: ["You’ve only been as far as the lion! I watched you turn round. What did you forget?", "Twice in one day. The harbour will think that there’s a war on. Quick, look worried, and come in."],
  scenes: [
    {
      id: "fengzhi_vs_squid",
      place: { art: "realmplaces/jade_merchant_city_harbour_courts", name: "The Third Harbour Court" },
      hour: "day",
      find: "The Third Harbour Court hears everything that smells of fish, and this morning it’s full to the doors. In the dock, with her chin up and her hands folded on the rail, stands Princess Feng Zhi. “We are being sued,” she tells you, out of the side of her mouth. “Our spire keeps the sun off her stall from second bell until fourth. Her squid won’t dry.” The plaintiff is small and square, and has brought the squid. The judge is extremely young. He’s trying to get behind his own inkwell. “No advocate in the city will take my side,” says Feng Zhi. “They’re all so afraid that they’d win.”",
      answers: [
        {
          label: "“I’ll speak for the spire.”",
          tone: "righteous",
          reply: "You’re really rather good. You’ve got as far as the antiquity of shade when you see the prisoner shaking her head at you, a very little, with her eyes on the boy behind the inkwell. So you stop, and invite the court to step outside and stand in it. They all troop out. It’s second bell. “It’s c-cold,” says the judge, in wonder, and he finds against her, there on the steps, in a squeak. “Guilty!” says Feng Zhi, hanging on to your arm. “In my own court! Did you see him do it? He went quite green, and he DID it.”",
          later: "That little judge has found against me twice more. He’s stopped going green. I’ve had to sit on my hands, so as not to clap.",
        },
        {
          label: "“Call the squid.”",
          tone: "neutral",
          reply: "The squid is sworn. It’s passed along the bench. It is damp, there’s no getting round it, and an old clerk who has laid his spectacles down beside it gives a yelp, because a spot of sun has come off the glass and singed his sleeve. Everyone looks at the sleeve. By noon there are nine brass tea-trays hung in the spire’s west windows, and a maid to tilt them. The fishwife gets her two hours back, and it follows her about. “She’s written to complain,” Feng Zhi tells you. “She’s had to buy a hat.”",
        },
        {
          label: "“Then move the spire.”",
          tone: "demon",
          reply: "There’s an awful silence. The judge writes it down. A surveyor’s sent for, and thinks that it might be done, with four thousand men, in nine years. “I don’t want to be any trouble,” says the plaintiff, who has begun to sweat. “No, no,” says the Princess. “Which way would you like it?” In the end you move the stall. It goes eleven paces to the left. You’ve got one end of the counter and Her Highness has the other, walking backwards, very red. “Don’t stop,” she says through her teeth. “There’s a squid in my sleeve, and I believe it’s looking for the way out.”",
        },
      ],
    },
    {
      id: "fengzhi_vs_hiccups",
      place: { art: "realmplaces/jade_merchant_city_golden_ledger", name: "The fourth row" },
      find: "At the Golden Ledger one bids by opening a fan. Princess Feng Zhi is bolt upright in the fourth row, with hers shut tight between her hands. “Hic,” says the Princess. The fan jumps open. “Sold,” breathes the auctioneer, “to Her Highness. AGAIN.” Two porters go by with a stuffed bear. Round her feet there are already a ship’s bell, a harp, and a crate of gauntlets, all of them for the left hand. She’s seen you. She doesn’t turn her head. “Eight years,” she says, barely moving her lips, “I’ve sat in this room, and I’ve never once been, hic.” The fan flies open. It’s a bathtub.",
      answers: [
        {
          label: "Put your hand over hers, and hold on.",
          tone: "righteous",
          reply: "You sit down and close your hand round hers, with the fan in the middle. “Hic.” You feel it kick, like something small in a bag. It holds. A pair of lacquered stools goes safely by, and then a cannon. She looks straight ahead. Little by little her shoulder arrives against yours. Somewhere about lot thirty you notice that there hasn’t been a hiccup for quite a time, and that she must have noticed too, and neither of you says anything. They’re sweeping up between the seats when Feng Zhi remarks, to the empty dais, that one can’t be too careful.",
          later: "I’ve put the bear in the anteroom. Ambassadors bow to it. One of them has asked me what it thinks about silk.",
        },
        {
          label: "Ask the house if anyone knows a cure.",
          tone: "neutral",
          reply: "Nobody has spoken to her in that room for eight years without wanting something. There’s a hush. Then a rope merchant says, vinegar. “Stand on her head,” says a dowager. “My gran did it with a key.” After that there’s no stopping them. When Ling comes in with the noon papers, the Princess of the Metropolis is bent double, drinking out of the wrong side of a flower vase, with three guild-masters holding up her hair ornaments and the auctioneer counting. It doesn’t work. None of it works. She’s laughing so hard that it takes everyone a while to notice when they stop.",
        },
        {
          label: "Open a fan, and bid against her.",
          tone: "demon",
          reply: "Her head comes round very slowly. “You wouldn’t,” says Feng Zhi. You would. You raise her fifty. “That’s MY bathtub,” says the Princess, and she raises you a hundred, and at four hundred gold she’s standing on her chair. “SOLD!” screams the auctioneer. There’s a storm of applause. She comes down off the chair, and it dawns on her. “I’ve just paid a year of lighthouses for a bath,” she says. “You’ve stopped hiccuping.” She puts a hand to her chest. She waits. “So I have,” she says faintly. “It has rather pretty feet. Did you see its feet?”",
          later: "The bath’s been put in. It’s been measured, for the inventory, and it takes two. I merely report the dimensions, Sovereign.",
        },
      ],
    },
    {
      id: "fengzhi_vs_lamp",
      place: OBSERVATORY,
      hour: "night",
      find: "She’s at the great lens in her stockinged feet, with a blanket round her, and she doesn’t hear you. It isn’t pointing at the stars. It’s pointing at the harbour, and low. “They’re late,” says Feng Zhi, when the board creaks. “The house with the blue door. It’s a pilot and his wife, two boys, and a grandmother who cheats at dice. They sit down when the lamps are lit. I generally have my soup with them.” She hears what she has said. The colour comes up out of the blanket. “It’s been lit every night for six years,” she says. “It isn’t lit. And I’m quite aware of how this looks.”",
      answers: [
        {
          label: "“Then let’s go down and knock.”",
          tone: "righteous",
          reply: "She rehearses all the way, under the grey cloak: she’s from the harbour office, it’s about lamps. The blue door opens. They’ve run out of oil, that’s all, and they’re telling ghost stories in the dark, and it was just getting to where somebody knocks. When the boys have been got down from the shelf, you’re each given a stool. Feng Zhi sits at that table as people sit in church. She puts out her hand in the pitch black and passes the salt. “How’d you know where that was?” says the pilot. “It’s where it goes,” says the Princess, without thinking; and then, very quickly, “Whose dice are those?”",
        },
        {
          label: "“Move over. Let me look.”",
          tone: "neutral",
          reply: "It’s dark. Then somebody holds a lamp up, close against the glass, and there they all are, five of them, squashed into one window. The pilot’s got a telescope. It is pointing at you. The grandmother’s holding a slate, and you read it out. “‘Your soup’s getting cold.’” There’s no sound at all from the blanket. You move aside. Feng Zhi looks for a long time, with one hand creeping up to her hair. “How long have they...” she says. “Sovereign, what does one PUT?” She’s hunting for paper, and a very large brush, when you look again. They’ve wiped the slate. Now it says, *Who’s he?*",
          later: "The blue door wants to know if you’ve a good appetite. They’ve asked twice. I’ve had to send out for a bigger slate.",
        },
        {
          label: "Order it lit, through the speaking-trumpet.",
          tone: "demon",
          reply: "“You can’t possibly,” says Feng Zhi, handing it to you. “BLUE DOOR,” you tell the harbour. “LIGHT YOUR LAMP.” Every window on the water lights up, four hundred of them, and most of the ships. The blue door’s the last. You can see right in. There are paper streamers, and a cake, and a number of people crouching behind a table, and in the middle of the street outside stands the pilot with his boots in his hand. “It was a SURPRISE,” whispers the Princess, with her eye glued to the glass. “We’ve ruined it! Oh, they’re laughing. Oh, she’s hitting him with a cushion.”",
        },
      ],
    },
    {
      id: "fengzhi_vs_toll",
      place: { art: "realmplaces/jade_merchant_city_lower_ward", name: "The dyers’ footbridge" },
      find: "There’s a queue for the footbridge, and it isn’t moving. At the head of it a woman in a grey cloak is being refused. “Two coppers,” says the lad on the gate. He’s got a new cap and an upriver voice, and he can’t have been in the city a week. “For every pair of feet that goes over. It’s up there, missus. It’s the law.” It is up there. It has her seal on it. “I’m familiar with the wording,” says Feng Zhi. She’s been through one sleeve, and now she’s going through the other. She holds the harbour in the hollow of her hand, and she hasn’t got two coppers. Behind her, forty dyers are studying the sky.",
      answers: [
        {
          label: "Pay for her, and ask for a receipt.",
          tone: "righteous",
          reply: "He makes it out with his tongue between his teeth. *One lady, over.* She carries it across in both hands. “Nobody’s ever paid for me,” she says, at the far end. “They’ve tendered. I’ve been offered an island. But I’ve never been short, and had somebody just...” She stops in the middle of the lane. “Sovereign, I’m in DEBT.” You tell her to forget about it. “I’ll do nothing of the sort! What does one do? Does one lie awake?” She has looked at the receipt four times before you reach the corner, and she seems, if anything, to be walking rather better.",
          later: "About those two coppers. *She puts them in your palm, quite warm, and then closes her fingers round them again.* No. On reflection, I’d like to go on owing it.",
        },
        {
          label: "“What else would you take, lad?”",
          tone: "neutral",
          reply: "He looks at the board. It does say *or goods to that value*. She offers a hard-boiled egg. He holds it up to the light, and allows her one copper on it. Then he goes red to the cap. “Can you read, missus?” It’s a letter, and he’s been carrying it about for days. So she reads it to him, there on the bridge. It’s mainly about a pig. He’s to wear his scarf. By the end the whole queue’s listening. “That’s worth more than a copper,” says the lad gruffly. She comes over to you with her palm out. “He gave me CHANGE,” says Feng Zhi.",
        },
        {
          label: "Pick her up. Pay for one pair of feet.",
          tone: "demon",
          reply: "The lad looks at your boots. He looks at hers, which aren’t touching anything. He reads the whole of the board over again, moving his lips. “...That’s right, that is,” he says slowly, and lifts the gate. She doesn’t speak until you’re halfway. “I drafted that,” says Feng Zhi. “It went before a committee. Put me down.” “That’ll be another two coppers.” She considers the water, and the forty dyers, who’ve given up on the sky altogether. An arm goes round your neck. “Go slowly, then,” she says into your collar. “I’m working on the amendment.”",
          later: "There’s been an amendment. Carrying’s allowed, on rest days, and in the rain. It’s been taken up with such enthusiasm that nobody can get across.",
        },
      ],
    },
    {
      id: "fengzhi_vs_voice",
      place: OBSERVATORY,
      find: "There’s a notice on the door, in Ling’s hand. *Her Highness has lost her voice, and is forbidden to look for it until the new moon.* Inside, the Princess of the Jade Metropolis sits behind a stack of cards, with a scarf up to her ears and a face like thunder. She holds up a card. *WE ARE PERFECTLY WELL.* She goes through the pack, and holds up another. *SIT.* You sit. She pulls a clean one towards her and starts to write, and she goes on writing, and runs out of card, and crosses it all out. Then she simply looks at you over the scarf, like a harbour with the chain up.",
      answers: [
        {
          label: "Take up a brush, and don’t speak either.",
          tone: "righteous",
          reply: "You write on the other side of the same sheet. She pulls it round to see, and writes underneath. It’s wonderfully quiet. There’s the scratch of two brushes, and once a sort of wheeze, which is Feng Zhi laughing. By the time the lamps are brought you’ve filled eleven sheets. You’ve noticed something, and you turn back to be sure. The great ‘We’ has a good many strokes to it, and somewhere on the third page she must have got tired of writing it. There isn’t one after that. She sees you see. She takes the page away from you and folds it up small, and it goes inside the scarf.",
        },
        {
          label: "Guess what she wants. Guess badly.",
          tone: "neutral",
          reply: "She mimes a cup. “A bell,” you say. She mimes it steaming. “A bell on fire.” She shuts her eyes. She pours, she sips, she puts out her little finger. “You’d like me to marry a teapot.” There’s nothing on any card for this. She gets up on the chair. She’s a leaf, she’s a hot day, she’s a whole ship coming in from the southern hills, with sails, and Ling’s at the door with the tray in her hands, crying quietly. “TEA!” croaks the Princess of the Jade Metropolis. “You impossible man!” Ling puts down the tray. “From the beginning, Highness,” she says, and turns the notice over to a later moon.",
        },
        {
          label: "“At last. It’s my turn to talk.”",
          tone: "demon",
          reply: "You put your feet up. You tell her that she’s wrong about carp. You tell her how that story really ended, the one that she always finishes for you. She goes for her brush, and you move the ink. Then you mention, since nobody’s going to interrupt, how often you’ve thought of her this week, and at what, and what she had been wearing. There’s no card for that. She goes through the whole pack, twice. In the end she takes the one that says *SIT*, and turns it over, and writes on the back, for some reason taking great pains with it. She holds it up over the scarf. *AGAIN.*",
          later: "I’ve my voice back, all of it, and I find I’ve nothing prepared. *She holds up a card instead. It’s got rather worn at the corners. AGAIN.*",
        },
      ],
    },
  ],
  topics: [
    {
      id: "fengzhi_v_sleeves",
      ask: "What do you keep up those sleeves?",
      line: "The instruments of state. *She turns them out on the table, one by one.* A seal. A hard-boiled egg, for long audiences. Some string. A whistle that I’m not able to blow. A button, off somebody. And that’s only a bit of paper, and you can put it down, Sovereign.",
      replies: [
        { say: "Why can’t you blow the whistle?", back: "It’s for the harbour guard. One blast, and four hundred men come up my stairs with pikes. I’ve had it for eight years. *She gives it a look of real longing.* I took it into the bath once, and put my head under.", later: "I blew it! The whistle! *She looks about nineteen.* They came. All of them, in their socks. I’d no idea what to say, so I told them that they were very good." },
        { say: "What’s on the paper?", back: "Nothing. A list. *It’s back up her sleeve, and you never saw it go.* You’ve much too quick an eye. Have the egg. No, do, it’s a perfectly sound egg. I’ve only had it since Monday." },
      ],
    },
    {
      id: "fengzhi_v_paper",
      after: "fengzhi_v_sleeves",
      by: 1,
      ask: "I ate the egg. What’s on the paper?",
      line: "A bargain’s a bargain. *She unfolds it. There’s one line, gone soft in the creases.* ‘That’s a sensible hat.’ It was a woman on the ferry steps, my second winter here. I’d my grey cloak on. She’d no idea who I was, and she didn’t want anything. She got on her ferry.",
      replies: [
        { say: "It must have been some hat.", back: "It was hideous. It had FLAPS. *She smooths the paper out with one finger.* I’ve had odes, Sovereign. I had a fountain, once, that played my name. I always read to the last verse to find out what it’s going to cost. And she only liked it that my ears were warm." },
        { say: "Here’s another. No conditions.", back: "Wait. Wait! *She’s found a pen, and has flattened the paper on her knee, just below the hat.* Say it slowly. And don’t improve it on the way. I’d like it exactly as it comes.", later: "There are two lines on my paper now. I read the second one all through the Timber Guild. They’re under the impression that I’m passionate about larch." },
      ],
    },
    {
      id: "fengzhi_v_queue",
      ask: "What did you get wrong, your first year?",
      line: "I had everybody pay their dues on the same morning. It was so TIDY. The queue went out at the south gate and twice round the walls. It lasted five days, and it rained. I lay up here and heard them shouting, and thought, there, that’s the riot. They were SINGING, Sovereign. There were eleven betrothals.",
      replies: [
        { say: "Singing what?", back: "A round. You can do that, you see, if there are enough of you in a ring. By the third night they’d a kitchen. A baby was born under the west tower. *She’s still faintly shocked.* I looked into it. It turns out that hardly any of them had ever stood beside anybody for so long.", later: "There’s been a petition, with two thousand names. They want the queue back. They’d like it in spring, when it’s warmer, and they don’t mind paying twice." },
        { say: "What did you do?", back: "I wrote chapter nine. ‘On the Staggering of Dues.’ It’s very severe. It doesn’t say anywhere that the author was twenty, and sat on the stairs with a pillow over her head until Ling came and took away the pillow. *She sniffs.* I’ve given you a footnote, Sovereign. Don’t lose it." },
      ],
    },
    {
      id: "fengzhi_v_desk",
      after: "fengzhi_v_queue",
      ask: "Do those eleven couples ever write to you?",
      line: "They invite me to their anniversaries. Well, not me. ‘The Office of Dues is cordially requested.’ So I send it. *She waits until you look up.* The desk! Two porters carry it over, and they stand it next to the cake. I’m told that it’s marvellous with children.",
      replies: [
        { say: "Go along with it, next time.", back: "As what? *But you can hear the abacus going.* As the clerk. With a pen behind my ear, and a cough... Sovereign, I could ask them ANYTHING. Nobody ever minds what they’re asked across a desk.", later: "I went with the desk. They put me beside an uncle. He told me everything that’s wrong with the Office of Dues, with a diagram, and he’s RIGHT. I’ve got his fish recipe as well." },
        { say: "How does it come back?", back: "Sticky. There’s a ring of plum wine on it from the Hus’ tenth, and forty small handprints. The man who does the polishing wept. *She folds her hands, very upright.* I’ve told him to leave it as it is. It’s a public record." },
      ],
    },
    {
      id: "fengzhi_v_mule",
      ask: "Did you have me followed, when we met?",
      line: "For a month, by my best man. *She isn’t even slightly ashamed.* He reported every night. ‘The subject bought a pear. The subject gave half of it to a mule.’ I sent it back. I wrote in the margin, what does he WANT with the mule? I lay awake over that mule, Sovereign.",
      replies: [
        { say: "He looked hungry.", back: "That’s all it was? *She has put down her cup.* I had three theories! One of them involved cavalry. Ling said at the time, ‘Perhaps it looked hungry, Highness,’ and I told her that nobody’s as simple as that. I owe her four silver.", later: "My best man’s retiring. I asked what he’d like, for his long service. He’d like a mule. He says that he got curious." },
        { say: "What else was in the report?", back: "Thirty pages. You talk to shopkeepers, and you can’t pass a dog. *Her eyes go to a drawer, and come smartly back again.* It’s quite complete, except for page nineteen. I’m afraid the mice had that." },
      ],
    },
    {
      id: "fengzhi_v_page",
      after: "fengzhi_v_mule",
      by: 1,
      ask: "Which mice had page nineteen?",
      line: "Only the one mouse. *She’s talking to the inkwell.* ‘The subject stopped on the quay at dusk and looked up at the spire for some time. He appeared to be smiling.’ I read that, and I shut the drawer. Then I opened it again and got the scissors.",
      replies: [
        { say: "I was wondering whose light it was.", back: "Mine! I was AT it. I was eating a dumpling, and I looked down, and I thought, who’s that man, standing in the way of the fish? *She puts her hand flat on the table, to steady it.* Then it all began four days sooner than I’ve been telling people.", later: "I went and stood on the quay, to see what you’d seen. At my own window. It’s so small, and so far up! I can’t think what possessed you to climb." },
        { say: "Where is it now?", back: "On file. *You wait.* In the bowl. Under the black stones, right at the bottom, where nobody ever gets to, because I’ve always won by then. *She pushes the bowl an inch further away from you with one finger.* There’s a procedure, Sovereign. Sit down and beat me." },
      ],
    },
    {
      id: "fengzhi_v_flattery",
      ask: "Do you like being flattered?",
      line: "Only badly. When it’s done well, it’s an invoice. But there’s a Master Kuo, of the Rope Guild. Once a month he looks up and tells me that I seem well rested. I look like a drowned owl! He goes scarlet. He can’t do it at ALL. I look forward to him for weeks.",
      replies: [
        { say: "You seem very well rested.", back: "*She opens her mouth and shuts it again, enchanted.* That was dreadful. You didn’t even look at me first. Do another. Do my handwriting.", later: "Master Kuo has surpassed himself. He said I was ‘as upright as a bollard’. *She sits up straighter still, to show you.* I’ve been thinking of having it carved." },
        { say: "I’ve always liked owls.", back: "No, no, that’s much too good. One can hardly see the join. You must let it fall out of you, as though you’d dropped a tray. *She picks up a paper, and puts it down.* ...Owls in general? Or was there one in particular?" },
      ],
    },
    {
      id: "fengzhi_v_candles",
      ask: "Have you ever been wrong about somebody?",
      line: "I dismissed a clerk called Pang, for stealing candles. Two a week, for a year. He didn’t argue. He only asked if he might keep the last one. *She trims a lamp that doesn’t need it.* He’d been teaching the night watch to read, Sovereign. In the coal cellar. They’d got as far as ‘harbour’.",
      replies: [
        { say: "Did you ask him back?", back: "I went myself. He’d taken a place with a chandler. He was very nice about it, and he said no. So the watch have a proper room now, and all the oil they like. He comes on the tenth of the month to hear them read. He doesn’t speak to me. He nods.", later: "Clerk Pang said, ‘Good evening, Highness.’ Out loud. It was pouring, so that it wasn’t even true. I’ve been carrying it about with me ever since, like a hot brick." },
        { say: "Why didn’t he tell you?", back: "I asked him that. He said, ‘You didn’t ask me why, Highness. You asked me how many.’ *She looks down at her own beautiful columns.* There’s a line on every one of our forms now. ‘Why.’ It takes twice as long, and people will cry on the ink." },
      ],
    },
    {
      id: "fengzhi_v_list",
      ask: "What do I do that annoys you?",
      line: "*She’s had the drawer open since ‘annoys’.* You put cups on the maps. You’ve sunk the eastern isles twice. You say ‘I’ll manage.’ And you go down my stairs two at a time and never look round, and I’m left at the window with my hand halfway up, like a signpost.",
      replies: [
        { say: "I’ll look round.", back: "You’re not to do it because it’s on a list. *She has crossed it out, though, in one stroke.* And I don’t want a performance. Only at the turn, where the stone lion is. One can see that from here. I just mention it, as a feature of the building.", later: "You looked. At the lion! *She’s straightening some perfectly straight papers.* So I waved, and there was a treaty in that hand. They got most of it out with a net." },
        { say: "Which one’s the worst?", back: "‘I’ll manage.’ *She isn’t smiling now.* It’s what I say. So I know just what’s behind it, I’ve swept it there myself. Put a cup on every map I own, {name}. Put them on wet. But don’t tell me that one." },
      ],
    },
    {
      id: "fengzhi_v_ticklish",
      ask: "Is the Princess ticklish?",
      line: "That’s a secret of state. There were only ever three who knew. One’s dead, one’s Ling, and one lives across the canal, and has never used it, which I consider the single decent thing about her. *She has moved her chair back by a foot.* Why? Stay over there.",
      replies: [
        { say: "Whereabouts?", back: "We shall say nothing. You may put Us to the question. No! You may NOT, that was a figure of... *She’s got both elbows clamped to her sides, which rather answers it.* It is decreed that you’re looking out of the window.", later: "I’ve had this gown lined. Twice over, along the ribs. *She glances at your hands, and lifts her chin.* We’ve nothing whatever to fear from you." },
        { say: "I’ll save it for an emergency.", back: "What sort of emergency? *She works it out for herself.* In council, you mean. When I’ve got my chin up, and I’m about to say a thing that I can’t unsay. *It takes her some time to decide.* The left. Third rib down. You’re not to abuse it." },
      ],
    },
    {
      id: "fengzhi_v_supper",
      ask: "Who do you eat supper with?",
      line: "Whoever has written to me. I prop them against the salt. I had the Governor of Wuyuan all last week, he goes very well with duck. *She lines her spoon up with the edge of the table.* One gets used to it. It’s only if there’s something funny in it. Then I look up.",
      replies: [
        { say: "I’ll come and be written to.", back: "You’d be... opposite? *She inspects the chair there. There’s a hat-stand on it.* You needn’t be amusing. You could just sit, and want the salt. I’d have to pass it. I don’t believe that I’ve passed anybody the salt since I was nineteen.", later: "Supper’s at the lighting of the lamps. There are two bowls. I’ve found somewhere else for the hat-stand, and the Governor’s gone back in his envelope." },
        { say: "What was the last funny thing?", back: "A village has asked for leave to marry two hills. They’ve known each other for ages. There’s a dowry, it’s a stream. *She’s laughing already.* And I looked up, and I said, ‘Oh, LISTEN to this.’ I said it quite loudly. The duck was very civil." },
      ],
    },
    {
      id: "fengzhi_v_present",
      ask: "What’s the worst present you ever gave?",
      line: "A bridge. *She shuts her eyes.* Old Nan the shipwright told me that his brother lived just over the creek, and that they hadn’t met in thirty years. He sighed, Sovereign! So I built it. There was a band. And nobody had thought to tell me how very fond they were of that creek.",
      replies: [
        { say: "What happened when it opened?", back: "They met in the middle, with everyone cheering. And one of them said, ‘You’ve still got my saw.’ *Her hand has gone over her eyes.* He had, too. They fish off it now. One on each side, with their backs turned. Ling says that it’s the most that can be hoped for." },
        { say: "What would you give me?", back: "Something practical. A fort. *She pulls herself up with an effort.* No. I’m to find out first, Ling says. What do you like? Don’t TELL me! I’m to observe. *And she does, with her chin on her fist, until you’ve forgotten what one does with one’s hands.*", later: "I’ve been observing you, about that present. So far I have pears, peace and quiet, and being interrupted. *She frowns at her notes.* I don’t see how one would wrap it." },
      ],
    },
    {
      id: "fengzhi_v_poach",
      ask: "Which of my people would you steal?",
      line: "I’ve tried! I offered your cook a street. I offered your Lin Yue a hospital with a dome on it. She sent me a bottle of cough syrup, and asked if I was sleeping. *She throws up her hands.* It’s like trying to buy a hillside, Sovereign, with all the sheep asleep on it.",
      replies: [
        { say: "You could have asked me.", back: "One doesn’t ASK. It takes away all the... *She sees your face.* Very well. May I have your cook? There, you see? Now I’ve got to sit here and be told no by somebody I like looking at. I much prefer burglary." },
        { say: "Who’d you lend me, in return?", back: "Lend? Of mine? *She sits up. You watch her go along the whole row of them, the pilots, and the bellman, and the girl who does the stamps.* You may have the Salt Guild. ...No. Nobody. Not even the boy who loses things. How horrid, I’m exactly as bad as you are.", later: "I’ve decided that I could spare you one clerk, for a week. I told him so this morning. He turned quite white, and asked me what he’d done." },
      ],
    },
  ],
  favours: [
    {
      id: "fengzhi_vf_cloak",
      title: "A cloak for standing still",
      glyph: "梅",
      ask: "Who’s sent you a tree?",
      asked: "It’s lying along the landing at the top of her stairs, with its roots done up in a sail. The guards have been climbing over it since breakfast.\n\n“It’s off the palace grounds,” says Feng Zhi. “I used to let out the shade of it, in the hot weather, to an old eunuch called Lu. He never paid on time.” There’s a label. *Arrears.* “They’re putting up a stable where our courtyard was, so he dug it up. It never once flowered. It couldn’t, we had the Hall of Ancestors on top of us. Lu writes that it wants snow, and midnight, and somebody to stand by it. It’s shy.” She picks off a straw. “I’ve fourteen furs. One can’t stand about in any of them. They’re only made for arriving.”",
      answers: [
        { label: "“Cut it wide enough for two.”", tone: "righteous", reply: "“There’d be a draught,” says Feng Zhi. “Down the middle.” She thinks it over as she would a drain. “Unless they stood quite close.” She has a piece of string out of her sleeve. She measures you across the shoulders, and then she measures round the pair of you, and keeps her thumb on the place for rather longer than the string needs. “It’d be a saving in fur,” she says." },
        { label: "“Give it a collar you can hide in.”", tone: "neutral", reply: "“Who from? There’ll only be a wall.” But she’s turning up a collar that isn’t there, right to her eyes. “I never know what to do about my face,” she admits, from behind it, “if I’m really looking at something. It goes off without me.” She tries it out on you, over the top. You can see precisely what her face is doing. You tell her that a collar’s the very thing." },
        { label: "“No gold. No crest. Nothing on it.”", tone: "demon", reply: "“Nothing?” There’s been a phoenix on every stitch she has worn since she was born. “But they wouldn’t know who I was.” “The tree will.” She draws the tailor’s sheet across, and dips her pen. Out goes the phoenix. Out go the border and the forty pearls. The motto goes, after a struggle. It takes her some time. When she’s finished there’s just one word left on the page, and she reads it out as if it were in a foreign tongue. “‘Warm.’”" },
      ],
      needs: [
        { kind: "resource", key: "frost_wolf_pelt", qty: 5, use: "Lining. They know about waiting in snow" },
        { kind: "resource", key: "fog_hare_fur", qty: 12, use: "The white edge, all the way round" },
        { kind: "resource", key: "copper_ore", qty: 6, use: "Copper goes green, if you’re patient with it" },
      ],
      bring: "Put it round her shoulders",
      made: [
        "The tree has been planted in the little yard behind the spire, against a white wall with one lattice window. On the fifth night it snows.\n\nShe’s there before you. The cloak’s the green of the harbour in winter, with a deep white edge to it, and she has left one side hanging open. “It’s draughty,” remarks Feng Zhi, looking straight in front of her. You get in. It was measured. It’s so quiet that you can hear the flakes land on the fur. A good while after midnight something comes out on the black branch, red, no bigger than a button; and then, as if they’d all been waiting for somebody to go first, the rest. “RED,” she whispers. “I always drew it white.” She slips out from beside you to go close, and ties the ribbon with cold fingers, and looks round to see that you’re seeing it.",
        "The tree has been planted in the little yard behind the spire, against a white wall with one lattice window. On the fifth night it snows.\n\nAll that you can find of her at first is a pair of eyes. The rest’s a green cloak and a great deal of white fur. “It works beautifully,” says the collar. “I could be thinking anything.” You wait. The snow comes down as though it had all night. Then there’s a red speck on the black branch, and another, and then you can’t count them. She takes a step. The collar has slid down round her shoulders, and there’s snow on her hair, and she hasn’t noticed at all. Her face has gone off without her. It’s a long way away, and it’s about eight years old, and it’s so happy that you look at the tree instead.",
        "The tree has been planted in the little yard behind the spire, against a white wall with one lattice window. On the fifth night it snows.\n\nShe stands beside it in a plain green cloak, edged with white, and she might be anyone. A lantern stops outside. An old man with a shovel is looking in through the lattice. “Evening, miss. You waiting for somebody?” “Yes,” says Feng Zhi. “For this.” He has a look at it. He knows about plums, it turns out; he gives it another quarter of an hour. So you all three wait, and it’s he who sees the first of them, red as a lacquer bead. “There she goes,” says the old man, and he takes his cap off. He takes it off to the tree. You’ve never seen anybody so pleased not to be bowed to.",
      ],
      thanks: [
        { label: "“Write and tell Lu that it’s red.”", tone: "righteous", reply: "“He’ll say that he always knew.” She’s got snow on her lashes. “He used to lie there with his hat on his face. I’d come along with my little book, and he’d say, ‘It’s been cloudy, Princess, I’ll not pay for cloud.’” She breaks off one twig, a small one with two flowers, and thinks about how you’d send it four hundred li without spoiling it. She does it in the end between the pages of the rent-book.", later: "Lu’s written back. He says the first petal got to him whole. He says that he considers the account closed, and may he open another?" },
        { label: "Stay until her feet go numb.", tone: "neutral", reply: "It isn’t doing anything. It’s only a tree, with the snow coming down through it. Neither of you can think of a reason to go in. “What are we waiting for now?” says Feng Zhi, after a time, very low. You don’t know. “Good,” she says. She has got hold of a corner of your sleeve, under the fur, and she’s swinging it a little to and fro. In the morning there are two pairs of footprints by the wall that go nowhere." },
        { label: "“What’s the rate for the shade?”", tone: "demon", reply: "“It’s midnight,” she says. “It’s snowing. There isn’t any shade.” “I’ll pay in advance. For the summer.” The Princess of the Jade Metropolis draws herself up under the plum blossom and holds out a bare, cold palm. “A copper an hour,” she says. “How many hours would you want?” You turn your purse upside down over her hand. It goes on for some time. They roll away in the snow, and she’s down on her knees after them, laughing, counting out loud." },
      ],
      look: "winter",
    },
    {
      id: "fengzhi_vf_chair",
      title: "The Dreadful Chair",
      glyph: "椅",
      ask: "What are you hiding under that treaty?",
      asked: "You’ve lifted the corner, so she has to show you. It’s a drawing of a chair. It’s been scratched out several times, with violence.\n\n“There’s a net-mender called Grandfather Tuo,” says Feng Zhi. “He’s eighty-one. He climbs all my stairs, on the last day of the month, to complain about his neighbour’s cockerel, and then he stands. Nobody sits in that hall. If I put in a chair, it’s a kindness, and the Salt Guild will want cushions. By spring I’d be governing a tea-house.” She sets her pen exactly along the edge of the paper. “Last time, his knee went. He was in the middle of a sentence. He pretended that it was a bow, so I pretended too. I said, ‘Rise.’” You wait. “It took him rather a long time,” says Feng Zhi.",
      answers: [
        { label: "“Make it look like a punishment.”", tone: "neutral", reply: "“With teeth,” she says slowly. “Nobody would suspect a chair with TEETH.” She’s snatched the pen up. It gets tusks for arms. It gets a face on the back of it, with its tongue out. “And underneath,” says the Princess, “where it doesn’t show...” She draws, extremely small, a cushion. Then she does you the face that Grandfather Tuo will make when he finds it. You had no idea she could look so much like a very old man." },
        { label: "“Sentence people to it.”", tone: "demon", reply: "“On what charge?” “Contempt. Loitering. Cockerels.” She stands up to try it, in the big voice. “‘Let him be SEATED!’” It goes round and round in the rafters, and two floors down somebody drops a tray. You both listen to it with respect. “Until when?” says Feng Zhi, sitting down to write out the statute. “Until he’s sorry.” “He’s never sorry,” she says. Her pen’s going like the wind. “Oh, the poor man. He’ll be there the whole afternoon.”" },
        { label: "“I’ll go and measure his knees.”", tone: "righteous", reply: "It takes you all morning, and you have to buy a net. You come back with four knots in a length of twine: knee to floor, hip to knee, and how far he can lean before it hurts. Feng Zhi lets it hang down from her finger until the end just touches the jade. She looks at it for some time. “He’s so SHORT,” she says. “One can’t tell, from up there.” Then she sends for the carpenter, and gives him the twine herself." },
      ],
      needs: [
        { kind: "resource", key: "ironwood", qty: 10, use: "Black, heavy and thoroughly unwelcoming" },
        { kind: "resource", key: "boar_tusk", qty: 6, use: "Arms. It ought to look as if it bites" },
        { kind: "resource", key: "pheasant_plume", qty: 15, use: "The stuffing. No one’s ever to know" },
      ],
      bring: "Unveil the dreadful thing",
      made: [
        "On the last of the month two guards bring it in under a black cloth. The cloth comes off, and the whole hall takes a step back. It has tusks. It has its tongue out. The Salt Guild’s envoy asks in a small voice whether it’s legal.\n\n“Grandfather Tuo,” says the Princess, in tones of doom. “You’ve come up Our stairs again about that cockerel. SIT.” He’s a brave man. He gives his hat to a friend to keep for him. He lets himself down, an inch at a time, with his eyes screwed shut. There’s a sort of long sigh, and it’s pheasant down. One of his eyes opens. He looks up the whole length of the hall at her, and she glares back like a thunderstorm. “It’s terrible, Highness,” says Grandfather Tuo, stretching out his legs. “It’s cruel, is what it is. How long have I got?”",
        "On the last of the month two guards bring it in under a black cloth, and a clerk reads out the statute. *Contempt, by cockerel: one hour, seated.* The cloth comes off. It has tusks. A lady faints on to the Salt Guild.\n\nGrandfather Tuo goes to his fate like a hero. He sits. There’s a silence, and you see it reach him, from the bottom upwards. When his hour’s over, he asks for last month’s cockerel to be taken into account. Then he owns up to some eggs. By noon he has got back as far as a pear, when he was six. A woman near the door shifts the baby on to her other hip, and slowly puts her hand up. She thinks that she may have done something too. “We’re going to need,” says Feng Zhi, without moving her lips, “a great many more of these.”",
        "On the last of the month two guards bring it in under a black cloth. It’s a grim enough thing. It has tusks, and the whole hall draws in its breath.\n\nGrandfather Tuo is told to sit in it, and does. He looks down. Both of his feet are flat on the floor. He moves them, and puts them back. He feels along the seat to where it stops, just where it should, behind the bad knee. He doesn’t start on the cockerel. He looks up the hall for some time. “That bird’s dead, Highness,” he says. “It’s been dead since the winter. I didn’t like to say.” You can hear the abacuses not clicking. “Then We shall expect you next month,” says Feng Zhi, “to complain about the chair.”",
      ],
      thanks: [
        { label: "“That was kindly done.”", tone: "righteous", reply: "“It was no such thing! It has TUSKS!” She looks round to see who might have heard. The hall’s empty; there’s only the sun going down along the floor, and that awful object in the middle with its tongue out. Someone’s left a small twist of paper on the seat. There are two peppermints in it. She gives you one. She sits down on the top step of the throne with the other in her cheek, and doesn’t say anything until it’s gone.", later: "There’s a peppermint on that chair every month. I’ve had it looked into. It isn’t a bribe, it seems. He just thinks that I look thin." },
        { label: "“Nobody’s here. Try it yourself.”", tone: "neutral", reply: "“Certainly not. I know what’s in it.” She walks round it once. She lets herself down with great dignity, and the dignity goes on for a moment without her. “Oh,” says Feng Zhi, from a good deal lower. “Oh, that’s WICKED.” You go to see about some tea. When you come back she’s asleep, with her shoes off, and the face leering over the top of her head. Ling has already been by. There’s a card on one of the tusks. *Serving her sentence. Do not disturb.*" },
        { label: "“I confess as well. What do I get?”", tone: "demon", reply: "“To what?” says Feng Zhi. You tell her. It’s a long charge-sheet, and you’re sorry for hardly any of it, and she’s concerned in several. She hears you out from the throne with her seal against her lips. “An hour,” she says. Then she comes down all the steps, and round you, and sits in the chair herself, and leaves perhaps four inches. “It’s only got the one seat,” you point out. “That,” says the Princess, “is the punishment.”" },
      ],
    },
    {
      id: "fengzhi_vf_tub",
      title: "The Saffron Turn tub",
      glyph: "盆",
      ask: "Is that pitch on your nose?",
      asked: "“It’s official pitch,” says Feng Zhi, and makes it worse with her cuff.\n\nOnce a year the Lower Ward races washtubs, from the locks to Eel Steps, two to a tub, with ladles. The prize is a ham. It’s been the same ham for thirty years, and nobody would dream of opening it. She signs the licence, *Disturbance, aquatic*, and watches through the big lens. “I’ve never been down. It’d look as though We approved.” There’s pitch under her nails as well. “Saffron Turn are short this year. The Miao sisters stopped me on the steps, in my grey cloak. They looked me up and down, and one of them said, ‘You’ll do. Are you busy?’” She turns her hands over. “I’ve been asked to lead armies, Sovereign. Nobody’s ever wanted me to make up the numbers.”",
      answers: [
        { label: "“I’ll bail. You steer.”", tone: "righteous", reply: "“You’d go in the wet end?” “Somebody has to.” She looks at you as though you’d offered her a flank. “I ought to say that I’ve never steered anything,” she says. “I’ve always had it done.” She sends to the kitchens for two ladles, and tries one, sitting on the floor behind you, with her knees on either side. “Forward,” says Feng Zhi. You go forward about a foot, on your seat, across the floorboards. “Oh, that’s EASY,” she says." },
        { label: "“What’s she called, your tub?”", tone: "neutral", reply: "“She’s number seven.” That won’t do, and you both know it. The others all have names. You try the *Phoenix*, and she says that people would talk. You try the *Unsinkable*. “I’ve seen the bottom of her,” says Feng Zhi. She chews the end of the brush. Then she gets down on her stomach on the boards, and paints it round the rim, in her finest court hand, with a flourish on the tail: *Petty Cash*." },
        { label: "“Is there a rule about ramming?”", tone: "demon", reply: "She sends for the rules. There are two. *No oars. No crying.* “But I SIGN this,” says Feng Zhi. “I’ve signed it for eight years! There’s nothing here at all about...” She stops. She pulls the harbour chart from under the teapot, and weighs down the corners with four guild petitions. “They’ll bunch at the lock,” she says dreamily. “They always bunch at the lock.” You’ve seen generals with less light in their eyes." },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 10, use: "New staves. Something’s eaten the old" },
        { kind: "resource", key: "pine_resin", qty: 8, use: "She leaks like a guild-master" },
        { kind: "resource", key: "spirit_bamboo", qty: 6, use: "Two ladles, with a long reach" },
      ],
      bring: "Launch number seven",
      made: [
        "The drum goes. Eight washtubs leave for Eel Steps, and the ninth goes round and round. “Left!” orders the Grey Aunt. “It is decreed! LEFT!” The canal takes no notice.\n\nYou bail. A baby’s bath goes by with two grandfathers in it. It’s nearly dusk before she stops giving it orders. She sits back, cross and soaked, with the ladle trailing, and starts to hum something about a frog, and very gently number seven swings her nose round and goes straight down the middle, as good as gold. Neither of you dares to say a word. They’re all still there at Eel Steps, the entire ward, with lanterns. “Last in!” they roar. It’s the custom: last in gets the first of the soup. Feng Zhi takes the bowl in both hands. You’ve seen her given cities with less expression.",
        "The drum goes, and nine tubs leave for Eel Steps in a cloud of spray and bad language. “Who’s that in the seventh?” somebody shouts from a roof, and somebody else reads it off the rim.\n\nBy the second bridge they’ve all got it. They’re leaning out over the washing with saucepans. “PET-TY CASH! PET-TY CASH!” She paddles as she does accounts, fast and without mercy, and there’s duckweed over one ear, and she’s forgotten to keep her hood up. You come in fourth. The Miao sisters fall into the canal, embracing. “Fourth!” Feng Zhi tells you, and a lamp-post, and a man who’s only come about a goat. “We were FOURTH! I’ve never been fourth in my life!”",
        "They bunch at the lock. “Now,” says the Grey Aunt softly, and number seven comes out of the shadow of the coal wharf like the wrath of Heaven, and hits the fishwives amidships.\n\nIt’s a great deal shallower than it looks. Nine crews are standing in the canal up to their waists. Someone gets the Princess a good one with a ladle, and she’s so astonished that it’s a moment before she gives it back. It lasts for half an hour. Then there’s a cry of “The HAM!” It has come off its hook, and it’s sailing away by itself for the open sea. You’ve never seen her swim before. You wouldn’t say that you had now. But it’s Feng Zhi who comes up under it, with weed in her hair, holding it over her head in both hands and howling.",
      ],
      thanks: [
        { label: "“Same time next year?”", tone: "righteous", reply: "“They’ve asked me already.” She can’t keep it off her face. “They didn’t even ask. The elder Miao just said, ‘You want to work on your left arm.’” Her teeth are chattering. She gets in under your cloak, wet through, as if it were the most ordinary thing in the world, and goes along beside you up the Indigo Steps with her left arm sticking out, working on it.", later: "Feel that. *She offers you her left arm, bent.* I’ve been stirring the ink with a ladle. The Miaos say that it’s coming on." },
        { label: "Pick the duckweed out of her hair.", tone: "neutral", reply: "She sits on a bollard and lets you. There’s duckweed, and a feather, and a very small crab, who’s shown to her and put back. “I could see the whole race from up there,” she says. “Every year. I’d a much better view.” She’s dripping steadily on to the stones. “I’d no idea it was so LOUD.” Somebody’s started on a fiddle. When you’ve finished, she feels her hair all over, and says she thinks you’ve missed a bit." },
        { label: "“You’ll have to ban it, of course.”", tone: "demon", reply: "“On what grounds?” “Somebody was enjoying herself in a public waterway, without a permit.” “I saw her,” says Feng Zhi. “Shocking.” She calls for the licence there and then, and spreads it out on an upturned tub. She writes on it with her wet hair dripping all over the seal. *To be held every year for ever.* And then, after thinking about it, underneath: *No watching from windows.*" },
      ],
    },
  ],
  enough: [
    "That’s all of it, Sovereign. You’ve had my secrets, and the ones I was keeping for somebody else. Shall we go and do something I’m bad at?",
    "I’m out of conversation. It’s never happened before, Ling will want the date. Stay, though. Move that chair nearer, and let’s have a game.",
    "Let’s not talk. I’ve talked since dawn. Give me something to do with my hands, and sit where I can see you.",
  ],
  bye: [
    "Mind the ninety-first stair. It’s been plotting.",
    "Go on, then. I’ll be here, being feared.",
    "You’re dismissed. *She has got hold of your cuff.* In a moment.",
    "Take the umbrella. No, the ugly one. I’d want the good one back.",
  ],
};
