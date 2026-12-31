import type { VisitWords } from "./types";

// Zhao Linyu when you go to her: losing a war over who pays for lunch, taking a condition report on a baby, and riding a
// sack trolley down her own warehouse at midnight. She can price anything, and is undone by whatever’s free.
const SALE_ROOM = { art: "realmplaces/jade_merchant_city_golden_ledger", name: "The Golden Vault, after hours" };
const TEAHOUSE = { art: "cities/willow_ferry", name: "The Leaning Teahouse" };
const COUNTER = { art: "realmplaces/jade_merchant_city_golden_ledger", name: "The valuations counter" };
const WAREHOUSE = { art: "cities/jade_harbor", name: "Warehouse Nineteen, by night" };
const BRIDGE = { art: "realmplaces/jade_merchant_city_pearl_bridge", name: "Under Pearl Bridge" };

export const VISIT_ZHAOLINYU: VisitWords = {
  id: "zhaolinyu",
  home: SALE_ROOM,
  hello: {
    morning: [
      "You’re early. I’ve only one shoe on and I’ve already made a profit. Come in!",
      "Good morning, Sovereign. Tin’s up, wheat’s down, and I dreamt about soup. In that order.",
      "Sit there. No, there. The sun gets round to that one in a minute, and I’ve been saving it.",
    ],
    day: [
      "I’ve a queue out to the street, and I’ve told them all I’m with a specialist. Look special.",
      "Sect Master! Quick, hold this, and look as if you might buy it.",
      "Don’t touch the blue vase. It isn’t valuable. It’s wet.",
      "You’ve come without an appointment. *Click.* I’ve just looked, and I’d put you in for one anyway.",
    ],
    night: [
      "The doors are bolted and the clerks are gone. You’ve got the whole Vault, and me in it.",
      "I ought to be asleep. So should you. Let’s neither of us mention it.",
      "I heard the stair creak, and I thought, that’s either a thief or a treat.",
    ],
  },
  back: ["Again? Have you left something? If it’s been here an hour I’m entitled to sell it.", "You were only just here. The chair’s still warm. I know because I’d gone and sat in it."],
  scenes: [
    {
      id: "zhaolinyu_vs_bill",
      place: TEAHOUSE,
      hour: "day",
      find: "You can hear it from the landing. “I wouldn’t DREAM of it!” cries Zhao Linyu. “Sit DOWN, dear!” cries somebody else. She’s got one end of a slip of paper. On the other end there’s a very small old woman in a knitted hat, and between them are the ruins of a lunch. “Auntie Pang sells buttons,” Linyu tells you through her teeth, smiling. “I’ve been trying to pay for her dumplings since the spring. The first time she bribed the waiter. The second time she’d paid the day before. Last week I got here at dawn, and she had bought the TEAHOUSE’S TABLE.” The paper’s beginning to give.",
      answers: [
        {
          label: "“Linyu. Let her.”",
          tone: "righteous",
          reply: "“Let her? She’s got one good pair of shoes!” It’s come out rather loud. The old woman puts down her end of the bill, and takes the hand that was on the other. “You were four,” says Auntie Pang. “You stamped all my buttons PAID. I hadn’t sold one in a week, dear. I went home and I laughed until I had to hold on to the sink.” She counts out eleven coppers. It takes a while. Zhao Linyu sits on both her hands. “Thank you for lunch,” she says at the end of it, as if each word were being taken out with pliers. “There,” says Auntie Pang. “That didn’t hurt.”",
          later: "I had lunch with Auntie Pang again. She paid. I said thank you, and I only went and hid in the cloakroom for a minute or two, afterwards.",
        },
        {
          label: "Pay it yourself while they’re fighting.",
          tone: "neutral",
          reply: "It’s eleven coppers. You add one for the waiter, who has seen things. When you get back they are still at it, nose to nose, over the scrap that’s left. “It’s been settled,” the waiter says. You watch the two of them go quiet. You watch them both turn round. “Him?” says Auntie Pang. “That’s HIM, dear? The one you were telling me about?” “I wasn’t telling you anything,” says Zhao Linyu. “With the nice shoulders?” “AUNTIE!” They have joined forces, and it’s against you. By the time you are allowed to go you owe two lunches, and you’ve been measured for a cardigan.",
          later: "Auntie Pang has finished your cardigan. It has eleven different buttons. She says one’s for each copper. You’re going to have to wear it, Sect Master, I’ve been told to look.",
        },
        {
          label: "“Arm-wrestle for it.”",
          tone: "demon",
          reply: "“She’s seventy-nine,” says Zhao Linyu. “I’m ready when you are, dear,” says Auntie Pang, and moves the teapot. She’s sewn on buttons for sixty years. Her thumb’s like a tree root. The kitchen comes out to see. It goes to the edge, twice; there’s a terrible creak, and it turns out to be the table; and then the heiress of the Golden Vault goes over sideways into the pickles, with her hat on the lamp. Auntie Pang pays, slowly, one coin at a time, so that everyone can enjoy it. “Best of three,” says a voice from down in the cabbage. “Next week. I shall TRAIN.”",
        },
      ],
    },
    {
      id: "zhaolinyu_vs_lot",
      place: COUNTER,
      hour: "day",
      find: "There’s nobody ahead of you but a boy of six in a paper hat, and he has got a baby on the counter. It’s sitting on a velvet cushion with a ticket tied to its foot. Zhao Linyu has on her white gloves and her glass. “Condition,” she says to the clerk, “good. Some dribble. All fingers present.” She looks up at you, grave as a judge, and her mouth’s not quite under control. “This gentleman wishes to dispose of a brother, Sovereign. He would like enough for a kite. I’ve explained to him that there’ll be questions about the provenance.” “He came on Tuesday,” says the boy darkly. “He YELLS.”",
      answers: [
        {
          label: "“What does he do when you come in?”",
          tone: "righteous",
          reply: "The boy thinks. He’s fair-minded. “He looks,” he says. “All the time?” “He goes like this.” He does it: his whole face opens. It’s remarkable. The baby, on its cushion, sees him do it, and does it back. No one speaks. Zhao Linyu has pushed the glass up on her forehead. “Ah,” she says. “I’m so sorry, sir, I hadn’t been told. He’s one of a pair. We’d never split a pair, it would ruin them both.” The boy looks at his brother. You can see it going in. He takes off the ticket himself. “Do you want the cushion back?” he says. She doesn’t; she’s busy with a button.",
          later: "The boy in the paper hat’s been in again. He wanted the baby insured. I asked him for how much. He said, ‘All of it.’ I’ve drawn up the policy.",
        },
        {
          label: "Bid a copper. See what happens.",
          tone: "neutral",
          reply: "“One copper,” says Zhao Linyu at once, “from the gentleman by the door. Do I hear two?” The clerk, a father of five, would give two to have it taken away. It’s at nine when the baby sneezes. It’s at fourteen when it smiles. “FIFTEEN!” cries a small, desperate voice at about the height of your knee, and she’s brought the hammer down before you can draw breath. “Sold, to the boy in the hat!” He hasn’t got fifteen coppers. He has a string, and half a biscuit. She accepts them. He goes off up the hill with his arms full, saying over the top of its head, “You were nearly HIS.”",
          later: "I’ve framed the string, Sect Master. And the half a biscuit was perfectly good. I bit it before I’d thought, and I had to give that boy a receipt.",
        },
        {
          label: "“I’ll take him. Wrap him up.”",
          tone: "demon",
          reply: "You reach for the cushion. The boy looks up at you; it’s a long way. Then he gets between you and the counter in his paper hat, and he puts up his fists. “You’d make him sleep in a CAVE!” he says. “I might,” you say. “He doesn’t like the dark! He likes the lamp left! You don’t even know his NAME!” “I had better withdraw the lot,” murmurs Zhao Linyu. When they have gone, she takes off one glove, then the other. “You wicked man,” she says. “I’d have needed an hour.” And she gets hold of your lapel, and kisses you on the cheek, and enters it in the book under Fees.",
        },
      ],
    },
    {
      id: "zhaolinyu_vs_trolley",
      place: WAREHOUSE,
      hour: "night",
      find: "Warehouse Nineteen has been under repair for three years. It’s midnight, the watchman says he’s seen nothing, and from inside there’s a noise like thunder with a girl in it. You slide back the door. It’s empty: a great dark shining floor, and a ramp, going down from the loft, as long as a street. At the top there’s a lantern. “OUT OF THE WAY!” shouts Zhao Linyu. She’s sitting on a sack trolley in her stockings, with her skirts tied up and a soup tureen on her head. She goes past you at about the speed of a horse. There’s a long, long pause, and a crash of straw. “It’s an INSPECTION,” says the straw.",
      answers: [
        {
          label: "Get on behind her.",
          tone: "neutral",
          reply: "There’s one trolley. You sit at the back, and she sits in front, and there’s nothing at all for you to hold but her. “Lean when I lean,” she says over her shoulder. “And whatever you do, don’t...” You push off. It’s black and it’s howling and the lantern goes out. You lean. She’s leaning the other way. When you’ve both finished rolling, there’s straw down your neck, and the tureen has gone off by itself into the dark, ringing, and she’s flat on her back across your legs making that awful, glorious noise. “Two abreast!” gasps Zhao Linyu. “The yield’s TWICE what I...” She has hiccups. You go eleven times.",
        },
        {
          label: "“So that’s why it’s never let.”",
          tone: "righteous",
          reply: "“Nine hundred a year.” She is sitting up in the straw with the lid on. “That’s what I lose on it. I tell the partners that it’s the roof.” She pulls a stalk out of her hair. “It’s all full, Sect Master. All of it. Every shelf I own has got something on it, and I know what, and what it owes me. And I thought, if I could have just one with nothing in.” She looks up into the dark. “Say something,” she says. “It answers.” So you say her name, and all down the empty floor it says it back; and she listens until the very last one.",
          later: "I’ve had an offer for Nineteen. A very good one, for turnips. I said the roof was no better. It’s a wonderful roof. I lay under it on Tuesday and I heard it rain.",
        },
        {
          label: "“Race you.” Take the other trolley.",
          tone: "demon",
          reply: "She hands you a colander for your head. She’s been doing this for three years, and she knows which wheel sticks; she tells you so at the bottom, not at the top. You go into the straw backwards. You accuse her of sharp practice. She says that it was in the small print; you say, what small print? and she shows you, by lantern, a line in chalk along the bottom of the trolley. ‘Pulls left.’ So it’s the best of five. It’s the best of nine. At three in the morning the watchman puts his head round the door. “Anything to report, miss?” he says. “DAMP,” cry the two of you.",
        },
      ],
    },
    {
      id: "zhaolinyu_vs_dance",
      place: BRIDGE,
      hour: "night",
      find: "There’s a ball on at the Guildhall. You can hear the fiddles right across the water. She’s down on the towpath under the bridge, in the dark, in about a year’s income of gold silk, and she is dancing with a boathook. “One, two, three, turn,” says Zhao Linyu savagely. “One, two, three. ONE, two...” It’s correct. It’s absolutely correct, and it’s like watching somebody put up shelves. She sees you. The boathook goes in the river. “I open it,” she says. “With the Minister of Salt. In a quarter of an hour! I’ve paid for nine lessons. I know where all the feet go, I’ve got a CHART, and it still isn’t dancing. What’s wrong with it?”",
      answers: [
        {
          label: "“You’re counting. Come here.”",
          tone: "righteous",
          reply: "“If I don’t count, how will I know when to stop?” But she comes. You don’t do any steps. You only stand there with your arms round her, and lean a little one way, when the fiddles do, and then the other. She’s as stiff as a gate. Her lips are moving against your collar. They’ve got as far as three. You can feel the very moment when they don’t go on to four. Light goes up and down on the stone. “Oh,” says Zhao Linyu, a good while later. “It’s just walking about with someone.” She was forty minutes late, and the Minister had to start with a chair.",
        },
        {
          label: "“Tread on his feet. Hard.”",
          tone: "demon",
          reply: "“On purpose?” “He’s put up the salt tax twice.” She thinks about that. You can see her chin come up. You go in on her arm, and you get yourself a good place by the punch. It is a triumph. She dances like a cavalry charge. He’s got a buckle off by the second turn; by the fourth he’s hopping, she is sweeping him round in front of the whole guild with a smile like a chandelier, and people are beginning to applaud. She comes off with her hair down. “I didn’t count ONCE,” she says to you, scarlet. “I was AIMING!” The tax came down on Thursday. He sent the letter from bed.",
          later: "They’ve asked me to open the spring ball, too, Sect Master. The Minister of Salt sends his regrets. He sent them six months early.",
        },
        {
          label: "Fish out the boathook. Bow to it.",
          tone: "neutral",
          reply: "You ask whether it’s free for the next. It’s dripping, and it’s seven feet tall. You take it twice round the arch, cheek to cheek, you dip it, and it hits its head. By then she’s holding on to the wall. “Excuse me,” says Zhao Linyu, wiping her eyes, “but I saw him first,” and she cuts in. You hand her over, with regret. She’s still laughing, that’s the thing. She’s got hold of that wet pole by the waist and she’s going round and round with it to the fiddles, and telling it that it’s a brute; and she’s gone right past the end of the chart, and hasn’t seen.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "zhaolinyu_v_purse",
      ask: "Have you dropped something?",
      line: "Shh! Leave it there! It’s a test. I do it to everybody who comes to the sect. Eleven silver in a little brown purse, on a path, with my initials in it. Then I get in a bush. *Click, very quietly.* You can read the whole of a person from behind, Sect Master. It’s how they bend.",
      replies: [
        { say: "And how have we done?", back: "All of it, back! Every time! Su Tang had mended the strap. Han Feng drank it, and brought me the empty purse and a note saying ‘eleven’. Xie Wuyou’s had twelve in it when it came home. And a card. ‘Your move.’ I had to go and lie down.", later: "Han Feng’s paid me the eleven silver, Sect Master. In turnips. He dug them himself. I’m not even sure he had to. I think he just likes that bush." },
        { say: "You’ve never tried me.", back: "*There’s a pause.* It has been on your stairs since Tuesday. You’ve stepped over it nine times. You were reading. Once you moved it, so that somebody wouldn’t slip! What am I supposed to make of that? I haven’t got a column for that!" },
      ],
    },
    {
      id: "zhaolinyu_v_marks",
      after: "zhaolinyu_v_purse",
      by: 1,
      ask: "So what did you put me down as?",
      line: "I left it blank for a week. Then I looked at the stairs. Do you know that you go up on the outside? It’s the side where they creak. There’s a maid who sleeps underneath, and she’s got the early shift. No. You go up on the CREAKY side, because the inside’s where the cat is. So I put ‘Cat’.",
      replies: [
        { say: "That’s all? ‘Cat’?", back: "It’s the best mark I’ve ever given! *She opens the book to prove it, and there it is, by itself, on a good clean page, underlined.* Lu Chen only got ‘Honest’. He was thrilled. I hadn’t the heart to tell him about you.", later: "I went up your stairs on the creaky side myself last night. In heels. The cat looked at me as if to say, ‘What, you as well?’" },
        { say: "You watched me for a week?", back: "From a cupboard. It was research. *She’s looking hard at the inkwell.* You hum. On the third step from the top. Always the same bit, and then you stop, as if there’d been more of it once. I’d have paid for the rest." },
      ],
    },
    {
      id: "zhaolinyu_v_crier",
      ask: "What did you want to be, when you were little?",
      line: "The tide crier! She stood at the end of the mole in a red coat, and she’d a voice like a door. ‘HIGH WATER AT SIX!’ And everything moved. Ships! For a woman on a box! I asked Father what she earned. He told me. I said, ‘But who gets the coat?’",
      replies: [
        { say: "Go on, then. Shout it.", back: "In here? I’ve clients. *She goes to the window. She takes hold of the sill, and her heels come up off the floor.* HIGH WATER AT SIX! *Below, eleven boats let go their ropes.* Oh. Oh, no. It’s only three. Is there a way to take back a tide?", later: "I did the four o’clock tide on Thursday, Sect Master. The crier had a cold. I didn’t get the coat. I got the BOX. I could see everything." },
        { say: "You could buy the job.", back: "I looked into it. You can’t! It goes to whoever’s loudest. They hold it at New Year, out on the mole, in the wind. I’ve owned nineteen ships, and I’ve stood at the back every year with my scarf up, listening. I think I could beat the man with the beard." },
      ],
    },
    {
      id: "zhaolinyu_v_burglar",
      ask: "Has anybody ever robbed the Vault?",
      line: "Once. He got stuck. I came in at five in the morning, and there was a pair of legs hanging from my ceiling, and they said, ‘Good morning, miss.’ Very well-spoken legs. Through four locks and a skylight, and he’d been let down by a pudding.",
      replies: [
        { say: "What did you do with him?", back: "I got him a ladder and I asked him how. He drew me the lot. The skylight, the drain, what the dog likes. It’s the best survey I’ve ever had, and I’d paid forty silver for a worse one. So I paid him forty. He cried on the plans." },
        { say: "Did you call the guard?", back: "I called for tea. He couldn’t drink it, he was the wrong way up. *Click.* The guard had slept through all of it, on the stairs, with his mouth open. If anyone had been robbing me, Sovereign, it was him.", later: "My burglar’s sent a card for the anniversary. It was on my pillow. I’ve gone over every lock in the house. I’m furious, and I’ve put it on the mantelpiece." },
      ],
    },
    {
      id: "zhaolinyu_v_legs",
      after: "zhaolinyu_v_burglar",
      ask: "What became of your burglar?",
      line: "He married the locksmith. It was that or prison, she said. They do all my doors. She puts them in and he tries to get through them, and they don’t speak at supper until one of them’s won. *She’s dreamy about it.* There’s a hinge on the east strongroom that took them the whole of their honeymoon.",
      replies: [
        { say: "Who wins?", back: "She does, up to the winter. Then he has a new idea. I had the bill for the last one. It said, ‘To one lock, unpickable.’ And below it, in another hand, ‘Ha.’ *The honk gets halfway out.* I’ve paid them for both.", later: "The locksmith’s had twins, Sect Master. They got out of the cot on the first night. She says she’s never been so proud, and he’s gone to buy a bolt." },
        { say: "Is that what you’d like?", back: "To be broken into by somebody who’d studied it? *She’s said it before she has looked at it. She looks at it. A bead goes across, and slowly back.* I’d want him to use the door. But I’d like to know that he could have managed the skylight." },
      ],
    },
    {
      id: "zhaolinyu_v_cheated",
      ask: "Tell me something you believe that nobody else does.",
      line: "That everybody ought to be cheated once. Early on, and not for much. The ones who never have been are dreadful. They think it’s because they’re clever. *Click.* I won’t take on a clerk until I’ve heard what he was sold, and whether he’s still cross.",
      replies: [
        { say: "What were you sold?", back: "A bag of sea wind. I was six. Two coppers. A boy on the steps, with no front teeth. He’d tied the neck three times so it wouldn’t get out. I took it to bed with me and I undid it under the blanket. *She breathes in.* It was a bag, Sect Master. But I SMELLED it.", later: "I found the boy who sold me the sea wind. He’s a harbour master. I said, ‘You owe me two coppers.’ He looked at me, and he went and he got a bag." },
        { say: "I was sold a destiny.", back: "By whom? *Then she takes in what you’ve said, and lays her pen down, and it’s some time before she picks it up.* Did you get anything for it when you handed it in? ...Us. That’s not bad. No. As returns go, I’d have advised you to take that." },
      ],
    },
    {
      id: "zhaolinyu_v_presents",
      ask: "What are you worst at?",
      line: "Presents. I can’t do it! I panic. I gave my cousin a brick kiln for her wedding. A working one! I gave Bai Zhan a horse, and he said, ‘Got a horse.’ So I gave him another, for the horse. And I always leave the receipt in, because what if they’d rather have the money?",
      replies: [
        { say: "Give them something small.", back: "How small? A cow? *She sees that you’re serious.* It’s that they’d know I’d thought about it. If you give a person a kiln, they say, ‘Heavens, a kiln.’ If you give them a thimble, they look up at you. I don’t know what to do with my face.", later: "I gave my clerk a thimble. She sews. I’d noticed. I put it on her desk and then I ran, Sect Master. Down the stairs. I pulled a muscle." },
        { say: "What did you want to give me?", back: "*She opens a drawer, looks in it, and shuts it.* Nothing. A lake. It’s a small lake! Forget it. I got as far as the ribbon. You can’t get a bow to stay on a lake." },
      ],
    },
    {
      id: "zhaolinyu_v_lake",
      after: "zhaolinyu_v_presents",
      by: 1,
      ask: "What’s really in the drawer?",
      line: "It’s a pencil. All right? It’s just a pencil. You were doing the grain returns with that horrible stub, the one that’s got your teeth in it. And I went past a stall, and I thought, he’d like that. It was half a copper. I’ve had it for five weeks.",
      replies: [
        { say: "Hold out your hand for it.", back: "I haven’t wrapped it. There’s no receipt. *She puts it down on your palm and doesn’t let go of the other end.* It’s cedar. It’s got a good point. You needn’t say anything. Say something. No, don’t. *You’ve put it behind your ear. She has to go and look out of the window.*", later: "You’re still using it! I saw you, in the hall. You’ve bitten the end. I’ve never been so happy about damage to an item in all my life." },
        { say: "I’d still take the lake.", back: "You’d...! *It’s the full honk, the one that frightens pigeons. She thumps you with a ledger.* You can have both! You can draw on the lake! *She has slid the pencil up your sleeve while you were protecting your head, and she’s hoping very much that you didn’t notice.*" },
      ],
    },
    {
      id: "zhaolinyu_v_bench",
      ask: "Out of everything you own, what are you proudest of?",
      line: "A bench. On the fish quay, facing out. I had it put there to paint an advertisement on, ‘ZHAO: IF IT’S WORTH HAVING’, and I went by after a year to see how it was wearing. It was gone. People had sat it off! There’s only the Z. It’s a lovely smooth bench.",
      replies: [
        { say: "Have you had it repainted?", back: "It’s in the budget every year, and every year I cross it out. There’s an old couple there at five o’clock. They never say anything. They’ve got a bun. *She blows on her ink.* I’d thought of putting up another. I’d thought about forty.", later: "They’re in, Sect Master! All forty benches. I didn’t put my name on them. I went out at dusk to see, and there wasn’t anywhere to SIT." },
        { say: "Let’s go and sit on it.", back: "Now? I’ve a silk merchant at two. *Click. Click. She’s putting on her hat.* He can sit on something of his own. You have to have the left end. The right’s got a splinter, and I’ve got better padding." },
      ],
    },
    {
      id: "zhaolinyu_v_agenda",
      ask: "Why do your notes to me always have an agenda?",
      line: "Because it’s good practice! ‘One: harbour dues. Two: any other business.’ *Click.* You came all the way down here last week, and I did you nine minutes on harbour dues. I haven’t got any harbour dues, Sect Master. I paid them in the spring. I made up the figures.",
      replies: [
        { say: "Then what was it about?", back: "Item two. *It’s barely audible.* It’s always about item two. I put it at the bottom so there’d be something on top of it. ‘Come and see me’ looks so bare by itself. It looks like a person in a doorway with no coat on.", later: "I sent you a note this morning with nothing on it but the time. I had it back from the messenger twice to look at. You came. You were EARLY." },
        { say: "They were very good figures.", back: "They were, weren’t they? I did you a graph. *She’s laughing, but her eyes have gone to your face and are staying there, checking.* You knew. You sat through all nine minutes, and you asked a QUESTION. Oh, you’re dreadful. Ask me another one." },
      ],
    },
    {
      id: "zhaolinyu_v_blanket",
      night: true,
      ask: "Do you know you took the whole blanket?",
      line: "I did not. I acquired it. In stages. You left a corner unattended at about two o’clock, and I’d have been a fool not to. *She has pulled it up to her nose.* I’d a controlling interest by three. By four you were a very small shareholder with cold feet.",
      replies: [
        { say: "I’m launching a counter-bid.", back: "On what security? *You show her. There’s a shriek; your feet are like fish.* That’s a hostile approach! That’s... no, leave them there. They’re warming up. Come under. All of you. I’ll agree to a merger, {name}, but I’m keeping the chair.", later: "I’ve bought a second blanket. It’s on the shelf. I don’t think we’ll need it, do you? I only like to know that I could have been fair." },
        { say: "You said ‘sold’ in your sleep.", back: "To whom? *She’s up on one elbow, all hair.* What was I selling? Did I get the reserve? *You tell her. It was yourself, apparently; it went to the gentleman on the left, and there was no other bidder.* ...I should hope there wasn’t. I’d closed the doors." },
      ],
    },
  ],
  favours: [
    {
      id: "zhaolinyu_vf_dress",
      title: "A dress that isn’t for sale",
      glyph: "荷",
      ask: "Why are you wearing a tablecloth?",
      asked: "“It’s a very good tablecloth,” says Zhao Linyu. It has a gravy stain on it, and a ‘Property of the Guildhall’.\n\nShe went out to dinner tonight in bronze silk with gold birds. By the soup, somebody had asked who made it. By the fish there were three of them bidding. “And I thought, well, why not? It’s what I wear them for. I’m a shop window, I’ve got the maker’s card sewn in at the hem.” She got four times what she had paid. She’d taken it off behind a screen and shaken hands on it before it came to her that she was in the Guildhall, in her petticoat, with the carriage gone home. “Everyone clapped,” she says. “I took a bow!” She pulls the cloth up round her shoulders. “I looked in the wardrobe just now, Sovereign. There are sixty in there. And there isn’t one that’s MINE.”",
      answers: [
        { label: "“Something you can get wet in.”", tone: "neutral", reply: "“Wet?” says Zhao Linyu. She looks quite shaken. “On purpose?” You tell her, grass. Boats. Sitting on a wall with a peach. She’s got a pencil from somewhere, and she’s writing it on the gravy. “It would have to wash,” she says. “I’ve never had one that washed. I’ve had one that had to be read to.” She underlines *peach*. “What would I do in it?” You say that she’d find out. She goes on staring at the word as if it might be a trick." },
        { label: "“What do you like? Not what sells.”", tone: "righteous", reply: "She opens her mouth. You wait. You’ve seen her price a ship from the smell of the rope, and she sits in her tablecloth and can’t tell you what colour she likes. “Not gold,” she says at last. She looks at the door, to see if anyone heard. “It’s so HEAVY,” she whispers through her fingers. “I like that green you get at the bottom of a wave. I like it when you can see the light through a thing.” She’s got tears in her eyes. “Is that allowed?”" },
        { label: "“One only I get to look at.”", tone: "demon", reply: "“Exclusive rights,” says Zhao Linyu. It’s come out by itself; but her neck’s going pink all the way down into the tablecloth. “For what term?” You say that you hadn’t thought of a term. “And what would sir be wanting to see?” Your eye goes to a bare shoulder, with a crumb on it, and it stays there rather long. “Noted,” she says, not very steadily. “So something that... that lets the light in. A bit.” She writes it down. She writes it down again underneath, with a different figure." },
      ],
      needs: [
        { kind: "resource", key: "heron_plume", qty: 6, use: "Barbs, spun into thread. It weighs nothing" },
        { kind: "resource", key: "jade_shell", qty: 5, use: "Ground, it dyes the green under a wave" },
        { kind: "resource", key: "mist_mint", qty: 10, use: "Laid in the folds, so it isn’t camphor" },
      ],
      bring: "Trade her for the tablecloth",
      made: [
        "She sends you a note with no agenda. It just says *the lotus lake*, and then, crossed out, *bring a towel*.\n\nIt’s the colour of cream, with a sash of sea-green, and sleeves you can see the sun through. It hasn’t a gold thread on it anywhere. She’s standing at the water’s edge holding a round fan, like the girls on teapots, and she’s looking at a green pear that somebody has left on the wall. “It’s not a peach,” says Zhao Linyu, “but it’s what there was.” She bites it. It runs down her wrist and right into the sleeve. She watches it go; you can see that she’s adding it up. And then you see her stop, about halfway, and take a second bite.",
        "She sends you a note with no agenda. It just says *the lotus lake, if you’re not busy, I know you’re busy*.\n\nIt’s the colour of cream, and the sash is that green. When she lifts an arm, the light comes straight through the sleeve and lies on the ground beside her. She’s holding a round fan in front of her face, and she doesn’t take it down. “There’s no maker’s card,” she says from behind it. “She asked me where I’d like it. I said, ‘Leave it out.’ There’s a place inside where it would have gone. I keep feeling for it.” The fan comes down an inch. “I chose it,” say her eyes, huge. “All of it. By MYSELF.”",
        "She sends you a note with no agenda. It says *the lotus lake*. It says *come alone*, and she has initialled that.\n\nShe’s had the shore closed. You go down between the willows, and there she is by the water, in cream and sea-green, and at first you’d say that it was perfectly proper. Then she turns to the sun. The sleeves aren’t there at all; they’re just a sort of brightness, with her arms in it, right up to the shoulder. “It’s only the sleeves,” says Zhao Linyu, very fast, behind her fan. “I lost my nerve about the rest. I’ve had it costed, I could get my nerve back by the autumn.” The fan’s going at a tremendous rate.",
      ],
      thanks: [
        { label: "“What’s it worth?”", tone: "neutral", reply: "She goes for the beads. It’s habit; her hand goes to her hip and there’s only green ribbon. She stands there feeling for them. A dragonfly comes and has a look at the sash. “I couldn’t tell you,” says Zhao Linyu slowly. Then, louder, “I couldn’t TELL you! I’ve no idea!” She’s spinning. It flies out all round her like milk in tea. Across the lake there’s a lady in a boat who stands up and calls, who’s your dressmaker? “NOBODY!” shouts Linyu, joyfully. “GO AWAY!”" },
        { label: "“That’s you, that is.”", tone: "righteous", reply: "“Is it?” She looks down. She’s quiet for so long that a frog starts up again. “I thought she’d be taller,” she says. You sit down together on the wall with your feet above the water. She has kicked off her shoes. By and by she leans on you, and it’s an ordinary sort of weight, with none of the usual corners in it, no pins, no clasps. “I’m going to be sat on, and rained on, and washed,” she tells the lake. “I’m going to go at the elbows. I can’t wait.”" },
        { label: "“And when do your rights expire?”", tone: "demon", reply: "“YOUR rights,” says Zhao Linyu. “I’m the lessor.” But you’ve taken the fan away from her. She has nothing to do with her hands. You turn over one bright sleeve and put your mouth to the inside of her wrist, through the silk, where it still tastes of mint, and you hear her lose her place. “It’s, um,” she says. “It’s a rolling term.” The other wrist. “Renewable. By the, by the...” “Hour?” “I’ve shut the shore till Thursday,” says Zhao Linyu." },
      ],
      look: "summer",
    },
    {
      id: "zhaolinyu_vf_closed",
      title: "A sign that says shut",
      glyph: "牌",
      ask: "Why’s there a man with a goose in your office?",
      asked: "“He wants it valued,” says Zhao Linyu. It’s nearly eleven at night. The goose has the good chair.\n\nHe goes at last. She rests her forehead on the blotter, and there’s a knock: a widow with a clock. Behind the widow you can see a lantern, and somebody’s hat. “It’s always like this,” she says into the ink. “They see a light, so they come up.” You ask why she doesn’t put out the sign. “Which sign?” The one that says you’re closed. She lifts her head. “We haven’t got one,” says Zhao Linyu. “Father never had one made. He said if you couldn’t open the door to a man at midnight you’d no business having a door.” She listens to the feet on the stairs. “I’ve never known what to do about that,” she says, much more quietly. “I believe he was only being nice.”",
      answers: [
        { label: "“It should just say ‘Closed’.”", tone: "righteous", reply: "“Only that? No reason?” She tries it over. “‘Closed, owing to illness.’ ‘Closed for stocktaking.’” You shake your head. “They’ll think that I’ve died,” says Zhao Linyu. You say that they’ll think it’s eleven at night. She writes it out, very small, in the corner of the blotter: *Closed.* She puts a full stop. Then she just looks at the full stop, for a bit, with her chin on her fist. “It’s a very rude little word,” she says. “Isn’t it? I love it.”" },
        { label: "“‘Back when I’m back.’”", tone: "neutral", reply: "“They’ll want a time!” “Then they’ll be disappointed.” She has turned over the bill for the goose, and she’s sketching. “‘Back when I’m back,’” she reads out. “‘Out.’ ‘Gone to look at a tree.’ Oh, Sovereign! There could be hooks! There could be a whole ROW of them, and I’d hang up whichever it was!” She’s got to ‘In, but in the bath’ when the widow puts her head in with the clock. She’s asked very kindly for her opinion. She thinks that there should be one with a duck." },
        { label: "“Paint a dragon on it. Eating a man.”", tone: "demon", reply: "“What’s the man done?” “Knocked.” The honk brings down plaster. She wants him to have a goose under one arm. She wants just the feet, going in. “And no words at all?” she says. “Oh, that’s good. You can’t argue with it. You can’t say you’ve come a long way.” Then she looks at the door, and chews her lip. “Give the dragon a nice face,” says Zhao Linyu. “Some of them do have a long walk home. I shouldn’t like it to be the last thing that they see.”" },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 3, use: "The board. It’s got to have some weight" },
        { kind: "resource", key: "cinnabar_ore", qty: 4, use: "Red, so nobody can say they missed it" },
        { kind: "resource", key: "lodestone", qty: 1, use: "At the back. It goes up with a clunk" },
      ],
      bring: "Clear the goose off, and begin",
      made: [
        "It’s a quarter to seven. There are nine people on the stairs, and Zhao Linyu is standing at the top of them with the thing held flat against her chest.\n\nIt’s a plain board. There’s one word on it, in red. “I’m going to turn it round now,” she tells them. “I’m sorry. I’m not sorry. It isn’t because of anything.” She’s practised. She puts it up on the door: *clunk*. You could hear a pin fall. An old man at the front with a teapot reads it, moving his lips. “Quite right, miss,” he says. “We did wonder.” And he puts on his hat, and they all go down again, and somebody says goodnight. She stands there looking at the empty stairs as you’d look at the sea.",
        "There’s a brass rail on the door now, with eleven hooks. It’s a quarter to seven, and she’s been dithering in front of it since six.\n\nThey’re very handsome, red on camphor, and she’s painted them herself. *Out. Asleep. Sulking. Gone to look at a tree. In, but you’d better have cake.* The duck has nothing on it but a duck. Nobody knows what it means, and she won’t say. “I can’t choose,” says Zhao Linyu. “What am I?” You tell her to try one. She shuts her eyes, gropes, and hangs it up: *clunk*. ‘Back when I’m back’. There’s a foot on the stair. It stops. You hear someone reading. Then, incredibly, you hear it going down.",
        "It’s a quarter to seven. *Clunk*, it goes, and the pair of you get down behind the desk to see if it works.\n\nIt’s a wonderful dragon. It’s red from end to end. It’s got its napkin on, and it’s smiling, quite sincerely, around a pair of boots. The goose has got away and is in the top corner, flying. There are steps. There’s a silence outside the door. “Hm,” says somebody. Something’s pushed underneath, and the steps go away again, not fast. She crawls over to it. It’s a boiled sweet, in a twist of paper. “‘For the dragon,’” Zhao Linyu reads. She sits back upon her heels. “Oh, they’re going to be so NICE about it,” she says.",
      ],
      thanks: [
        { label: "“Your father would have hung it.”", tone: "righteous", reply: "“He’d have sat inside with the light off, feeling awful.” But she’s smiling. She goes round the room and does the lamps, one after another, and it gets bluer and bluer, until there’s only the window, and the harbour in it. “He’d have liked somebody to do it for him,” she says. “I think he was tired, you know. I never thought of that. I thought that he was just late.” She finds your hand in the dark. Down in the street someone’s whistling. It isn’t for her. It isn’t about anything." },
        { label: "“What shall we do now?”", tone: "neutral", reply: "She looks at you. She looks at the clock. It’s ten to seven. “I don’t know,” says Zhao Linyu, with a sort of horror. “What do people DO?” You go out by the back way. It turns out that they lean on things. They eat noodles standing up. There’s a man on the corner with a dancing dog, and she watches it three times through, and claps, and it’s only half past eight. “There’s MORE of it!” she says, hanging on your arm. “It just goes on! Has it been here every night?”" },
        { label: "Bolt the door as well.", tone: "demon", reply: "She hears it go across. “That’s a very final noise,” says Zhao Linyu. You ask if there’s anything on it that’s urgent. “The goose man left a deposit,” she says. “There’s a contract for...” You move the contract. You move the inkwell. She’s begun to laugh, up under her breath. “It says CLOSED,” she says to you severely, as your hands arrive at her waist. “Can’t you read?” You tell her that you know the owner. “You’ve an arrangement?” “A standing one.” She pulls your collar straight, and then doesn’t let go of it." },
      ],
    },
  ],
  enough: [
    "That’s the lot, Sect Master. I’m sold out. You could take me down to the quay and look at boats with me until there’s fresh stock.",
    "I’ve told you everything but the price of tin, and you’d only go to sleep. Beat me at something, or buy me a bun.",
    "Nothing left on the shelves! It’s a lovely feeling. Come and lie on the floor of the sale room. The ceiling’s worth it, and it’s free today.",
  ],
  bye: ["Mind the wet vase. And mind how you go. They’re not the same sort of ‘mind’.", "Off you go. I’m not going to watch from the window. I’ve got to dust it, that’s all.", "Noted: left too early. They all do, but I only write it down for you.", "Come back soon. There’s no agenda."],
};
