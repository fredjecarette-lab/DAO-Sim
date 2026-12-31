import type { VisitWords } from "./types";

// Gu Wen when you go to him: he has your wrist before you’ve sat down, he’s eaten nothing, and he’d deny the kindness under oath.
const ROOM = { art: "halls/alchemy_hall_3", name: "His consulting room" };

export const VISIT_GUWEN: VisitWords = {
  id: "guwen",
  home: ROOM,
  hello: {
    morning: [
      "Hm. You’re upright. Before breakfast, too. I’ll need a moment to adjust my notes.",
      "Morning, Brother. Sit on that one. The other one’s got a leech on it, and he’s had a hard night.",
      "In you come. I’ve half an hour, and half a bun. I’m prepared to be generous with one of them.",
    ],
    day: [
      "Is it an ailment, or is it company? Take your time. Most people get them mixed up.",
      "Shut the door, would you? If they can’t see me sitting down, they’ll think that I’m busy.",
      "Ah, a visitor with nothing wrong with him. I’ll have you stuffed, and put in the window.",
      "You’ve come up those stairs too fast. I heard you. I was going to say that I’m glad, as well.",
    ],
    night: [
      "Hm. Late. Either somebody’s dying or you want a chat. There’s wine if it’s the chat.",
      "Keep your voice down. I’ve got nine of them asleep, and the tenth’s only pretending.",
      "Come in and be quiet with me, Brother. I’m doing the accounts. I’m not doing the accounts.",
    ],
  },
  back: ["Again? Hm. I did say to come back if there was any change. What’s changed?", "Twice in one day. In my trade we call that a complication."],
  scenes: [
    {
      id: "guwen_vs_wrapped",
      place: ROOM,
      hour: "day",
      find: "There’s a man on the bench, and he has been bandaged. He’s been bandaged from the top of his head to the soles of his feet, by somebody who was enjoying it; there’s a bow. Nobody else is in the room. A tray’s been left with nine half-used rolls on it, and through the window you can hear nine juniors arriving at lunch. “Hello?” you say. One eye looks at you out of a slit. It’s a tired, intelligent, long-suffering sort of eye. “Hm,” says the bandage. And then there’s a rap at the door, and a clerk with a scroll. “I’ve come to fetch the physician,” says the clerk. “It’s the three-hour council.”",
      answers: [
        {
          label: "Unwrap him. Gently.",
          tone: "righteous",
          reply: "You begin at the bow. “Slowly,” says Gu Wen, once you’ve got down to a mouth. “That’s young Fan’s layer. Too tight. He’s frightened of the blood. Now this one’s asleep on her feet, d’you see? It wanders.” He reads them to you as they come away, one inside the other. The last’s right against the skin, flat and even as a good road. He looks at it for some time. “That’s Little Deng,” he says. “Leave that one on.” He goes to the council in it. It’s his left foot.",
          later: "I’ve still got that bandage on, Brother. Little Deng’s. It’s in no way necessary. I walk rather well on it.",
        },
        {
          label: "Sign him, and add a moustache.",
          tone: "neutral",
          reply: "He makes a noise like a kettle being sat on. You do the moustache first. It curls. Then you write *Get well soon* across the chest, with your name and title in full, and hand on the brush to the clerk, who’s been well brought up and can’t think how to refuse. By the time the juniors come back there are thirty names on him, and an ode. “Hold still, Master,” says Little Deng severely, looking for a space. The council sends to say that it has adjourned until the patient’s out of danger. The slit gives you a very slow blink.",
        },
        {
          label: "“You’re too late,” you tell the clerk.",
          tone: "demon",
          reply: "You take off your hat. The clerk looks at the bench, and goes the colour of his scroll. “It was very sudden,” you say. “He asked after the minutes.” The bandage folds its hands on its chest. You had no idea that it could be done with such feeling; but he’s had an aunt on the stage. The clerk backs out, bowing, with his sleeve at his eyes. There’s a long, delicious quiet. “Three hours,” says the late Gu Wen, muffled. “Brother, I could kiss you. Is there any of that bun?” You feed it in at the slit.",
          later: "They’ve sent lilies. The council. I’ve had to write and thank them. I was obliged to say that it was a false alarm, and one of them’s asked for his lily back.",
        },
      ],
    },
    {
      id: "guwen_vs_boots",
      place: { art: "halls/alchemy_hall_3", name: "The ward, second bell" },
      hour: "night",
      find: "There’s a light at the end of the ward, and a small, regular, incompetent tapping. Gu Wen has a boot between his knees. He’s got the nails in his mouth. “Yan the carter,” he says round them, tipping his head at the last bed, where somebody’s lying with his face to the wall. “Clean break. Mended like a table leg. And he’s told me that he won’t walk again. He’s decided.” He hits his thumb, and studies it with interest. “I can’t do anything with a man who’s decided. But I thought, if he were to wake up, and there were his boots. New soles.” He holds it to the lamp. The sole’s on back to front. The other boot’s on the floor by your foot.",
      answers: [
        {
          label: "Sit down. Pick up the other one.",
          tone: "righteous",
          reply: "It turns out that you were shown how, once, by somebody, a long time ago. He watches your hands. He takes his own sole off, without comment, and turns it round. You do them side by side under the one lamp, with the ward snoring on both sides of you. When they’re finished he puts them by the carter’s bed, toes out, a little apart, as a man leaves them who’s only gone in for a minute. “He’ll shout at me,” says Gu Wen contentedly. At dawn you hear it from the stairs. “Who’s put NAILS in my good boots?” And two bare feet hit the floor.",
        },
        {
          label: "“Put them across the room.”",
          tone: "demon",
          reply: "“Across the...” says Gu Wen, and then you see it reach him. “Oh, that’s very low.” He carries them the length of the ward. He puts them on the sill under the far window. He thinks, and moves them behind the stove, where only the toes stick out. Nothing happens all morning. The carter doesn’t say a word. He looks at the wall, and he looks at those toes, and he goes purple. “They’ll DRY OUT!” he roars, at noon, and he’s halfway there, hopping, before anybody remembers to be amazed. Gu Wen doesn’t so much as lift his head from his soup. “Hm,” he says. “Mind the step.”",
          later: "You remember those boots behind the stove? I’ve now got spectacles on top of a wardrobe, and somebody’s pipe out on the roof. My beds have never been so empty.",
        },
        {
          label: "“Who’s waiting at home for him?”",
          tone: "neutral",
          reply: "“Nobody. He’s got a mule.” Gu Wen takes the last nail out of his mouth. You both look at it. “Hm,” he says. It’s raining, and it’s an hour each way, and neither of you is dressed for it. The mule’s called Honourable. She doesn’t care for stairs. When the carter turns over in the morning there’s a long grey face on his pillow, breathing on him, and she’s wearing the boots, on her front feet, well laced. He doesn’t make a sound. He puts both arms round her neck. Then he says, into the mane, “She wants walking,” and he starts to feel about for his stick.",
          later: "The carter went home on Thursday, on his own two feet. I’ve been left with hoof marks on a clean floor. I’ve asked them not to scrub it just yet.",
        },
      ],
    },
    {
      id: "guwen_vs_quack",
      place: { art: "cities/qingyun_market", name: "By the drum, Qingyun Market" },
      hour: "day",
      find: "There’s a man on a box in the market, in a gold hat. He’s got a drum and a stuffed crocodile. “THUNDER PILLS!” he’s roaring. “For the back! For the bile! For a wife’s bad temper!” The crowd’s ten deep. And in the ninth row, with his collar turned up and a small notebook, is Gu Wen. “Chalk and ginger,” he says out of the side of his mouth. “Three coppers. I’ve been following him since spring.” An old woman goes by, clutching a box of them, walking like a girl. Gu Wen watches her all the way to the corner. “She’s been to see me four times about that hip,” he says. “Four TIMES, Brother.”",
      answers: [
        {
          label: "“Go and tell him how it’s done.”",
          tone: "righteous",
          reply: "He waits till the crowd’s gone, and goes up, very stiff. You prepare to hold somebody’s coat. But the man on the box has turned grey under his gold hat. “Doctor,” he says. “I send you the real ones. The lumps, and the yellow ones. I always say, you go up the hill to HIM.” There’s a silence. Gu Wen opens his notebook. He’s had eleven this month who couldn’t say who’d sent them, and all eleven were just in time. He puts the book away. He asks to see how the man does it with the drum. You can hear them at it until dark.",
          later: "The gentleman with the crocodile sent me up a goitre and a bad heart this week. I’ve sent him back a stomach that only wanted shouting at.",
        },
        {
          label: "Buy a box, and try one.",
          tone: "neutral",
          reply: "It’s chalk and ginger. You report that your back feels remarkable. “It does not,” says Gu Wen. You walk about. You tell him that there’s a sort of warmth, and that you’d been thinking lately that nobody ever takes you seriously about your back. “You’ve never MENTIONED your...” He stops. He takes the box off you. He turns it over, and puts one of them, with extreme distaste, on his own tongue. The drum bangs. The crocodile glares at the pair of you. “Hm,” says Gu Wen presently. He rolls one shoulder, and then the other. “Don’t you dare,” he says, “look at me.”",
        },
        {
          label: "Hobble to the front. “I can WALK!”",
          tone: "demon",
          reply: "You’ve borrowed somebody’s stick. You let the entire market see what it’s costing you. You take the pill. You totter; you clutch the crocodile; and then you hurl the stick over the awnings, and dance. There’s pandemonium. He sells every box, and the hat. “Bless you, sir,” says the quack behind his hand, “who ARE you?” Gu Wen has you by the ear before you can tell him. He doesn’t speak until the bridge. “The limp was on the wrong side when you came down,” he says bitterly. “I have never been so ashamed.” He walks on for a bit. “My aunt would have wept,” says Gu Wen.",
          later: "There’s a man on the market with a crocodile who’s asking everyone for the dancing invalid. I told him that you’d died of it.",
        },
      ],
    },
    {
      id: "guwen_vs_cold",
      place: ROOM,
      find: "“I’b perfectly well,” says Gu Wen. He’s behind his desk in two blankets and a tea cosy, and his nose is like a lamp. In front of him stands Little Deng, who’s fourteen, with her sleeves rolled up. She’s got a drawer open. It’s the one where he keeps the slips on which he’s written down that very sentence every time that a patient’s said it; and she’s adding one more, with the date. “Tell her, Brudder,” he says. “It’s a chill. I’ve got forty people out there.” He tries to get up. The desk appears to come as a surprise to him. Little Deng folds her arms, and they both look at you.",
      answers: [
        {
          label: "Take his wrist, and count.",
          tone: "righteous",
          reply: "You do it as he does, two fingers, with your eyes on nothing in particular. He starts to object, and stops. You feel it run along under your fingertips, hot and light, and in much too much of a hurry. “Hm,” you say. You put his hand back on the blanket. “When did you last lie down?” Nobody has ever asked him that in just that voice. You can see him recognise it. “Thursday,” says Gu Wen, quite meekly. “Which?” says Little Deng. He goes. You see the forty yourself, with her telling you what to do. You’re civil to thirty-eight of them.",
          later: "I’ve read your notes on those forty. “Says he’s dying. Isn’t. Gave him a chair.” Hm. I’ve been doing this for thirty years, Brother, and I could never get it down to three lines.",
        },
        {
          label: "Read him his own book.",
          tone: "neutral",
          reply: "“‘Chapter nine,’” you read. “‘The Obstinate Patient. He will tell you that he’s needed.’” “That’s about Han Feng,” says Gu Wen. “‘He will tell you that this is about somebody else.’” Little Deng makes a small sound, and turns it into a cough. You go on. It’s good; it’s a very good chapter; it’s firm, and rather funny, and between the lines somebody’s terribly afraid for a lot of fools. By ‘he should be put to bed, and his boots hidden’ he’s got his chin on his chest. “Who wrote that?” he murmurs. “He sounds like an ass.”",
        },
        {
          label: "“Deng. Fetch the winter tonic.”",
          tone: "demon",
          reply: "Every scrap of colour that isn’t in his nose goes out of his face. “There’s no call for THAT,” says Gu Wen. It comes in the big spoon. It’s black, and it moves. He looks at the thing that he’s given to four hundred children, telling every one of them that it wasn’t so bad. He looks at Little Deng, whom he’s dosed since she was nine. She’s waiting. “Hm,” says Gu Wen. He takes it like a man. It’s some time before he’s able to speak. “It’s ATROCIOUS,” he whispers. “Why did nobody ever SAY?” From the forty on the stairs outside, there’s something very like a cheer.",
          later: "I’ve put honey in the winter tonic. Let’s have no remarks. It’s purely to help with the consistency.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "guwen_v_fees",
      ask: "What do people pay you with?",
      line: "Eggs, for the most part. I’ve been paid in turnips. I’ve been paid in three hours of somebody’s uncle on the flute. You’re leaning on one of them. *You look round.* That door. He’d nothing else in the house that would come off. It’s a very good door, Brother. I’ve never dared to ask what they’re doing without it.",
      replies: [
        { say: "What was the best you ever had?", back: "A name. *He goes on grinding.* An old girl, eleven days on the ward, and we’d all been calling her Bed Four. She hadn’t a copper. She took me by the collar, going out, and she said, “It’s Peony. I haven’t told that to a soul since I was married.” I never had anything to beat it.", later: "Today’s takings, Brother: one turnip. It’s been carved. It’s me. They’ve been cruel about the nose, and I’ve put it on the desk." },
        { say: "And who paid in uncles?", back: "A family of coopers. I’d set the grandfather’s hip. It was that or a barrel, and I’d thought, how bad can it be? *He stops grinding, to give it its due.* He knew four tunes. He’d a very strong pair of lungs. I’ve kept an eye on those lungs ever since, and I’m sorry to say that they’re perfect." },
      ],
    },
    {
      id: "guwen_v_drum",
      ask: "What’s the finest seam you ever sewed?",
      line: "You’ve heard it. You’ve marched to it. The big drum split, the night before the Founders’ parade, right across the belly, fourteen inches. They’d sent for the saddler, and he took one look and sat down. So I washed my hands. *He’s quite unable to keep the satisfaction out of his voice.* Eighty stitches. She’s never lost a note.",
      replies: [
        { say: "Did you give it something for the pain?", back: "I talked to it, if that’s what you’re asking. One does. I said, “This’ll be a bit cold.” And the drummer was holding her steady for me, a great ox of a man, and he said to her, “You’re doing ever so well.” *He looks at you.* That doesn’t leave this room.", later: "They’ve had her out for the parade. The drum. I stood at the back with my hand behind my ear. Not a wheeze. I went and thanked the drummer for keeping her dry." },
        { say: "I’d thought you’d say a man.", back: "Hm. I’ve sewn better ones on men. But they get up, and go home, and put a shirt over it. *He shrugs.* She stands there in the hall in front of everybody, and says it out loud. I’m only human, Brother. I’d like to be told that I’m good at it, once a year, at that sort of volume." },
      ],
    },
    {
      id: "guwen_v_joke",
      ask: "Is there anything that you’re really bad at?",
      line: "Jokes. I tell them backwards. It’s professional. One gives the family the outcome first, you see, and then one goes into how it came about. *He clears his throat.* “It was the wrong duck.” *He waits, with his eyebrows up.* Hm. No. I’d better take you through the history.",
      replies: [
        { say: "Whose duck was it?", back: "The abbot’s. But he hadn’t missed it, because he was the one in the basket. *He sees your face.* There’s a nun, earlier on. I ought to have mentioned the nun. She’s material. *There’s a pause.* The ward laughs a good deal, when I do this one. I’ve been taking it for the duck.", later: "I told them the duck joke in the right order, for once, with the nun at the front. A man burst his stitches. I shan’t ever do it again. It’s a weapon." },
        { say: "That’s the best joke I’ve ever heard.", back: "You’re very kind, and you’ve got no taste. My aunt could empty her lungs across four hundred people with one eyebrow. *He tries the eyebrow. It goes up, and gets stuck, and he has to put it back with a finger.* You see? It’s not hereditary." },
      ],
    },
    {
      id: "guwen_v_aunt",
      ask: "Tell me about this aunt of yours.",
      line: "Aunt Mei. She was five foot nothing, and she played tyrants. She’d come to us between seasons with the paint still in her ears, and frighten the hens. *He’s smiling at the wall.* My father mended people because it was his duty. She mended them by shouting “TREMBLE!” at the back of the gallery. I used to hold her beard.",
      replies: [
        { say: "Did you ever go on the stage?", back: "Once. I was a tree. I was nine. I’d been told to sway. And in the third row an old man got a fishbone in his throat; and there was nobody else going to him, so I did. In leaves. *He passes a hand over his face.* It stopped the show. They thought that the forest had come for him.", later: "I dreamt that I was a tree again. I was doing it very well. And you were in the third row, Brother, eating fish." },
        { say: "What became of her?", back: "She died in her own bed at eighty-one. She did it beautifully. She’d got the whole family round her, and she’d been fading for about ten minutes, and nobody could breathe for crying. And then she opened one eye at me. “Is it running long?” she said." },
      ],
    },
    {
      id: "guwen_v_tree",
      after: "guwen_v_aunt",
      by: 0,
      ask: "Would you be a tree again?",
      line: "Hm. It’s odd that you should ask. The kitchen’s getting up a play. *The Nine Generals of the Ford.* It’s got only four generals, on account of the washing-up. And they’ve no forest. I was approached. *He’s straightening a pile of papers that’s straight.* I said that I’d a professional position to consider.",
      replies: [
        { say: "I’ll be the tree next to you.", back: "You? In LEAVES? You’d pull focus. You’d sway like a man with a grievance. *A long pause.* There’d have to be one rule, though. If somebody chokes, we finish the scene. *Another.* No. No, we’d go, wouldn’t we? We’d both go.", later: "About that forest. We’re wanted at rehearsal. I’ve told them that you’re deciduous, and they’ve been very understanding." },
        { say: "They’d be lucky to have you.", back: "That’s what the pot-boy said. He’s the horse. He said, “You’d be ever so reassuring in the background, Doctor.” *He gets the pin out of his hair, and puts it back.* I’ve had testimonials from two governors that didn’t come within a mile of that." },
      ],
    },
    {
      id: "guwen_v_disaster",
      ask: "Who’d you want beside you in a disaster?",
      line: "What size? I’ve got a list. For a small one, Lin Yue. She’ll cry, and she won’t stop working. For a fire, Han Feng, because he’s bored by it. *He counts them on his fingers.* For a flood, Yao Ling. She’d enjoy it, and it’s catching. And if it’s truly the end of the world, Su Tang. She’ll have brought something to eat.",
      replies: [
        { say: "And where do I come in?", back: "You? Hm. You don’t come under company, Brother. You’re under weather. *He looks at you with great affection.* One doesn’t pick you for a disaster. One hears that you’ve gone out, and one packs a bag.", later: "I’ve been through the bag that I keep by the door. Nine dressings, a saw, a lemon, and socks in your size. I took the saw out. Then I thought about it." },
        { say: "Has Su Tang been told?", back: "I told her at supper. She took it extremely seriously. She wanted to know how many people would be left, and if any of them couldn’t have nuts. *He pinches the bridge of his nose.* I’ve stood in front of generals who never thought to ask about the nuts." },
      ],
    },
    {
      id: "guwen_v_brave",
      ask: "What sort of patient can’t you stand?",
      line: "The brave ones. I’ve had them up to HERE. A man comes in as white as a plate, and says it’s a twinge. And then I’ve got to go looking, haven’t I, with my hands, in the dark, against the clock? *He slams a drawer.* You give me one that screams. I could hug a man who screams.",
      replies: [
        { say: "I’ll scream next time, I promise.", back: "You’d never manage it. You’ve got no training. We’ll start you on “ow”. *He puts one finger to your bad shoulder, and presses. You don’t say a thing.* There. That was a seven. I watched it go right across the back of your face, with its hat on, hoping that it wouldn’t be noticed.", later: "Shoulder. *He holds up one finger, an inch away.* I’m not going to do it. I only want to see if you’ve been practising." },
        { say: "Were you never brave yourself?", back: "I walked about on a broken toe for a month, once, sooner than have to explain how I’d done it. I’d kicked a cabinet. I’d lost an argument with it. *He sits down.* So I know what it’s made of, you see. It’s mostly not wanting to be a nuisance. It kills more of you than arrows." },
      ],
    },
    {
      id: "guwen_v_hand",
      after: "guwen_v_brave",
      ask: "So where does it hurt, Gu Wen?",
      line: "Me? *He’s about to say it. You see him hear himself, and give up.* Hm. That’s fair. It’s the left hand. Two fingers go to sleep on me, about four in the afternoon. They have done since the winter. I’ve been doing my small stitches before lunch.",
      replies: [
        { say: "Give me the hand.", back: "*He lets you have it, as though he were lending you a book. You find the knot under the thumb, and lean on it.* That’s... ow. OW. Where did you learn that? *From him, you say. He did it to you.* Hm. He knew his business. A bit to the left.", later: "Four o’clock yesterday, and both of them wide awake. *He waggles two fingers at you.* They send their regards. The rest of the hand’s jealous." },
        { say: "Who else knows about it?", back: "Nobody. *He turns his cup a little.* Only, my needles have been turning up ready threaded, these last few weeks. In the afternoons. I looked at Little Deng, and she looked out of the window. She’s got a dreadful poker face, that child. I’m going to have to be extremely rude to her, or I’ll disgrace us both." },
      ],
    },
    {
      id: "guwen_v_die",
      ask: "What do you think I’ll die of?",
      line: "Politeness. *He doesn’t even look up.* Somebody’ll hand you a cup, and you’ll smell what’s in it perfectly well. And you’ll think, she’s gone to such trouble. Down it’ll go. I’ve got it written on your folder, in red. I’d been wondering when you’d ask.",
      replies: [
        { say: "I’d pour it into a plant.", back: "Not the fern by my door, you won’t! You’ve been giving her my winter tonic since the spring, whenever I turn round to get the spoon. *He points. You’d taken it for part of the building.* She’s nine feet high. She’s had two visitors faint. I haven’t the heart to ask her to put her tongue out.", later: "The fern’s come through the ceiling. I’ve told the people upstairs that she’s a patient. They’ve started to water her, and I daren’t say with what." },
        { say: "And what about you?", back: "Stairs. I’ve known it for years. I read on them. *He turns a page, as if to demonstrate.* It’ll be somewhere about the ninth one down, and I’ll be thinking, now, that’s very interesting. I can’t say that I mind. I should just like it to be a good book.", later: "I’ve had a rail put up on the clinic stairs. You’re not to say a word about it. I only find it a handy place to keep my thumb, while I turn over." },
      ],
    },
    {
      id: "guwen_v_bedside",
      ask: "Teach me something that you wish everyone knew.",
      line: "How to sit down. I’m quite serious. You go in to a sick man, and you stand there for ten minutes, and he’ll tell you that you put your head round the door. You take off your hat, and SIT, and it needn’t be more than two. He’ll say that you stayed the afternoon. It’s the best medicine I’ve got. It’s a stool.",
      replies: [
        { say: "And then what do I say?", back: "Not “how are you?”, for pity’s sake. They’ve been asked. You look about. There’s always something. There’s a hat, or a view, or a drawing by a grandchild. You say, “Is that your dog?” *He’s polishing a jar that’s perfectly clean.* I’ve had men come back from the very edge to tell me about the dog.", later: "You sat with old Yu, I hear. Six minutes, says the boy. Old Yu’s been telling the ward that you were there from lunch till the lamps. What did you find to ask about?" },
        { say: "You’ve never once sat down with me.", back: "I have not. I’ve always... Hm. *He stops where he is, with a jar in each hand. He puts them down. He looks round for the stool, and brings it over, and sits on it, and folds his hands on his knees.* Is that your dog? *You haven’t got a dog, you tell him.* We’ll start there, then." },
      ],
    },
    {
      id: "guwen_v_pray",
      ask: "Do you ever pray?",
      line: "On stairs. On the way up to a bad one. *He’s rolling a bandage, and he doesn’t stop.* It isn’t addressed to anybody. I’ve only ever had the one, and it’s “Let me be wrong.” I say it from the bottom step. One gets quite a lot of use out of it, in a house with three floors.",
      replies: [
        { say: "And are you ever wrong?", back: "One time in five. I’ve kept the figures. *He’s got to the end of the roll, and tucks it in.* I had a woman with a shadow on the lung. I’d told the husband. I’d been as gentle about it as I know how. It was a melon seed. He hit me, Brother, and then he kissed me. I’d like to be wrong every day of the week.", later: "I was wrong on Tuesday. Wholly, hopelessly wrong, in front of six juniors. She’s sitting up and asking for noodles. I’ve been in a filthy good temper ever since." },
        { say: "I’ll say it with you, next time.", back: "Hm. *He thinks it over as he’d think over a second opinion.* You’d have to come up the stairs. You wouldn’t need to come in. If I heard somebody else’s feet behind me, on the way... *He throws you the bandage.* Yes. All right. You take the bit about the wrong." },
      ],
    },
  ],
  favours: [
    {
      id: "guwen_vf_coat",
      title: "A coat he can’t give away",
      glyph: "裘",
      ask: "Where’s your winter coat?",
      asked: "“I was too warm in it,” says Gu Wen. He’s blue. He’s off on the high rounds, where there’s snow lying the whole year, and he’s wearing two waistcoats, and a scarf that’s been a curtain.\n\n“That’s four,” says Little Deng, going by with a basin. “It’s three.” “It’s four, Master. There was the ferryman, and the twins’ mother, and that man with the goat. And the goat.” “The goat,” says Gu Wen, “was SHIVERING.” He blows on his fingers. “I’ve every intention of keeping them. I get as far as the second bend. And there’s always somebody standing there. It’s not generosity, Brother, don’t go telling people that. It’s a sort of tic. I see a cold man, and my arms come out of the sleeves.”",
      answers: [
        { label: "“I’ll have your name put in it.”", tone: "righteous", reply: "“I’ve tried that. They can’t read.” Then put what’s to be done about it, you say; the next man might. He takes that up. He finds a pencil. It gets longer. *THE PROPERTY OF GU WEN, PHYSICIAN. IF THIS IS FOUND ON ANYBODY ELSE, KINDLY BRING BOTH OF THEM BACK.* He reads it over, and adds, in small letters, *and don’t let him walk*. “It’ll want a big collar,” says Gu Wen." },
        { label: "“We’ll make two. One for the hook.”", tone: "neutral", reply: "“What hook?” The one that there’s going to be, you tell him, at the second bend. With a coat on it. For whoever’s standing there. He opens his mouth to say what’s wrong with that. You can see him going round it, looking for the hole. “They’d steal it,” he says. “Then somebody would be warm,” you say. “Hm,” says Gu Wen. A good while afterwards he adds, to the stove, “It ought to have pockets.”" },
        { label: "“It’ll be mine. I’m only lending it.”", tone: "demon", reply: "“Then I couldn’t...” He stops. “No,” you say. “It wouldn’t be yours to give.” You see him try the walls of it. He’s a man who’s never in his life left a bill unpaid, or a book unreturned. “That’s DIABOLICAL,” says Gu Wen slowly. He walks up and down. “And if there’s a goat?” You tell him that the goat may apply in writing. Behind the door, Little Deng has put down her basin so as to clap." },
      ],
      needs: [
        { kind: "resource", key: "frost_wolf_pelt", qty: 5, use: "The collar. He’ll say it’s too much" },
        { kind: "resource", key: "yak_wool", qty: 8, use: "Lining, thick enough for a stubborn man" },
      ],
      bring: "Hand him the coat",
      made: [
        "You go up to meet him, in the snow. The pines are black with it, and there’s a waterfall somewhere, talking to itself. And here he comes round the shoulder of the hill, walking well, in a great grey coat down to his boots, with the wolf standing up round his ears, and the green showing at his chest. He looks like somebody’s portrait.\n\nHe isn’t alone. There’s a boy, and the boy’s mother, and an old party on a hurdle. “I put it on the lad for a minute,” says Gu Wen. “He read the collar. He brought us both back. And SHE’S got a chest like a wet bellows, and they’d never have come down, Brother, they’d have said that it was nothing.” He turns up the wolf, and frowns at the lettering with deep respect. “It’s the best instrument I’ve got,” he says. “It goes out, and it fetches them in.”",
        "You go up to meet him, in the snow. The pines are black with it, and there’s a waterfall somewhere, talking to itself. And here he comes round the shoulder of the hill, walking well, in a great grey coat down to his boots, with the wolf standing up round his ears, and the green showing at his chest. He looks like somebody’s portrait.\n\n“Come and see the hook,” says Gu Wen. It’s at the second bend, under a bit of roof. The other coat’s on it. “Out on Monday. Back on Wednesday. Out again that night, and I thought, well, that’s that.” He puts his hand into the pocket, and shows you. There’s an egg. There’s a mitten. There’s a scrap of birch bark, on which somebody who can’t write has drawn a house, with smoke coming out of the chimney. “They all put something IN,” says Gu Wen. He sets them back one at a time. “I’ve got to order more hooks.”",
        "You go up to meet him, in the snow. The pines are black with it, and there’s a waterfall somewhere, talking to itself. And here he comes round the shoulder of the hill, walking well, in a great grey coat down to his boots, with the wolf standing up round his ears, and the green showing at his chest. He looks like somebody’s portrait. He looks furious.\n\n“There was a pedlar,” says Gu Wen. “At the second bend. With his teeth going. I said, ‘I can’t, it isn’t mine,’ and he said, ‘No, no, Doctor, I quite understand.’ He UNDERSTOOD, Brother! It was unbearable!” So what did he do? “Well, I couldn’t take off the coat. So I had to bring him home.” You look past him, down at the clinic. All the lamps are lit. “There are eleven of them now,” says Gu Wen. “They’re having soup. You’ve made it a very great deal worse.”",
      ],
      thanks: [
        { label: "“It suits you, Brother.”", tone: "righteous", reply: "“It’s a coat,” says Gu Wen. “It isn’t meant to suit. It’s meant to stand between a man and pneumonia.” But he’s caught sight of himself in the black ice at the side of the road. He turns up the collar. He turns it down by a finger’s breadth. Very slowly one eyebrow goes up; and it stays up, all by itself, magnificently, as though it had been waiting for the costume. “TREMBLE,” says Gu Wen, under his breath. Then he sees that you’re still there, and walks off rather fast." },
        { label: "“What’s that in the lining?”", tone: "neutral", reply: "“Nothing,” he says. You feel along the hem. There’s a roll of lint in there, and a bone needle, and a paper of ginger drops. There’s a small flask that you know. “Little Deng sewed them in,” says Gu Wen. “I found the last one on Friday. There’s a slip with it.” He gets it out to show you, and then doesn’t quite like to let go of it. It’s in a round, careful hand. *For Master*, it says. *Not for goats.*" },
        { label: "“Four coats. You still owe me.”", tone: "demon", reply: "“Send me the bill,” says Gu Wen. You hold out your hand. He looks at it. He sighs, and gives you his, supposing that you mean to shake it; and you turn it over, and put two fingers on his wrist. It’s warm. It’s going along as steadily as a mule. “Hm,” you say. “Paid.” He stands there with the snow coming down on his wolf, and for once he can’t find one thing to be sarcastic about. “That’s my line,” he says finally." },
      ],
      look: "winter",
    },
    {
      id: "guwen_vf_spoon",
      title: "Old Pao’s spoon",
      glyph: "匙",
      ask: "Why have you tied a stone to that spoon?",
      asked: "“It’s only to try the weight,” says Gu Wen. He lifts it, with his hand shaking on purpose, and watches the water in it. It’s a trembling sort of water. He makes a note.\n\n“You know old Pao. Forty years on the gate. He used to have the seat at the end of the long table, and tell that story about the viceroy. He’s stopped coming down. He says that he’s gone off soup.” He lets go of the spoon. “His hands have gone, Brother. It’s not a thing I can mend. He got most of a bowl down his front at the New Year, and nobody said a word, and he saw them all not saying it.” He picks the spoon up again. “A light one shakes more, you see. It’s only mechanics. I’m merely interested in the mechanics.”",
      answers: [
        { label: "“Give everybody one the same.”", tone: "righteous", reply: "“All eighty?” says Gu Wen. Then no one would have the odd one, you say. He puts down his pencil. “The rest of them would complain. They’d say it was like eating with a door knocker.” He thinks of the long table; you can see him going down it, seat by seat, listening to them complain. It begins to do something to his mouth. “And they’d go ON about it,” he says. “For weeks. They wouldn’t have time to look at him at all.”" },
        { label: "“Make it a spoon fit for a general.”", tone: "neutral", reply: "“A what?” You draw it for him. It’s as thick as a sword-hilt, and there’s a tiger on the end. “It has a grip,” says Gu Wen, beginning to see. “It’d HAVE to be heavy, for the tiger.” He takes the pencil out of your fingers and gives it eyebrows. “He’d carry it in his belt. He’d let the children hold it.” He holds the drawing off. “I was going to give the poor man an appliance,” he says. “Hm. Shows what I know.”" },
        { label: "“Then tonight we all shake.”", tone: "demon", reply: "He puts the spoon down altogether. “You’d have eighty people pour soup on themselves,” says Gu Wen. By order, you tell him. For as long as it takes. He considers it from the point of view of scalds. “It’d have to be served lukewarm,” he says. “And no beetroot.” He’s writing it down. “I’ll tell you what it is, Brother. You’ve got no bedside manner whatever.” His pencil’s stopped. He says it to the paper. “I don’t know why I bother with mine.”" },
      ],
      needs: [
        { kind: "resource", key: "cold_iron", qty: 4, use: "For the weight. It’s a steadying metal" },
        { kind: "resource", key: "ravine_oak", qty: 5, use: "A grip as stout as a gate bolt" },
        { kind: "resource", key: "pine_resin", qty: 3, use: "To seal it. Old Pao likes his soup hot" },
      ],
      bring: "Make the thing with him",
      made: [
        "The kitchen lays them out at supper without a word of warning. There are eighty of them, black, and each weighs about the same as a hammer.\n\nThe din’s tremendous. “What’s THIS, a crowbar?” “I’ve sprained my chin!” Lu Chen’s using both his hands. Han Feng wants to know if it’s loaded. In the middle of it the door at the end opens, and it’s old Pao. He’s been told that there’s a scandal. He takes his old seat, and he picks his up. He looks at the soup in it. It’s lying there as flat as a pond. He takes a mouthful, and another. “I don’t know what’s the matter with you all,” says old Pao. “It’s a perfectly good spoon.” Down at your end, Gu Wen has something in his eye. “I was up on that gate,” says the old voice, getting into its stride, “the day that the viceroy...”",
        "It’s black iron and old oak. The tiger has one paw on the end of the handle and an expression of extreme contempt. Gu Wen takes it down to the lodge himself, wrapped in a sheet of the *Gazette*, and says he’s been asked to give it to somebody responsible.\n\nOld Pao turns it over. He hefts it. He holds it out at arm’s length and squints down it, as if there might be an enemy at the other end. You both see the tiger stay exactly where he is.\n\nAt supper it’s in his belt. He draws it. There’s a hush right the way down the table. “Can I hold it, Grandpa Pao?” says somebody very small. “When I’m done,” says old Pao. He dips it, and lifts it, with his whole fist round the oak, and not one drop goes over the side. “I had this,” he remarks to the table at large, “from a grateful viceroy.” Gu Wen chokes on a noodle.",
        "The soup’s lukewarm. There’s no beetroot. Nobody’s been told the reason, only the hour. Old Pao’s been fetched down by two guards, and he’s sitting at the end with his hands under the table and the new spoon lying in front of him, like a man waiting for sentence.\n\nThen you pick up your own spoon, and shake it all down your robe. There’s a silence. Han Feng gives a grunt, and pours his into his beard. After that it’s like a dam going: Lu Chen, the clerks, the whole of the west bench, eighty people jerking and slopping, and howling with laughter. “It’s catching!” yells the pot-boy. Old Pao looks from one of them to another. He brings up his hands. He takes hold of the iron spoon, and dips it, and lifts it to his mouth. It doesn’t so much as ripple. “Well, I don’t know,” says old Pao, looking down the length of that dripping, disgraceful table. “I’ve seen better manners in a TROUGH.”",
      ],
      thanks: [
        { label: "“And the end of the viceroy story?”", tone: "neutral", reply: "“There isn’t one,” says Gu Wen. “I’ve heard it four hundred times. He gets to the ladder, and somebody asks for the salt.” So you go and sit at that end of the table. You take the salt with you, and hold on to it. It’s nearly midnight when old Pao gets past the ladder. There are thirty people round him by then, and the lamps are smoking. You won’t ever be able to repeat it. Gu Wen has to be thumped on the back. “A VICEROY!” he keeps on saying, wiping his eyes. “With a COLANDER!”" },
        { label: "“You mended him, you know.”", tone: "righteous", reply: "“I did not. His hands are precisely as bad as they were this morning.” He’s stacking bowls, because somebody ought to. “It’s an odd trade, Brother. You spend thirty years learning to put things right, and then you find out that a good half of it’s spoons.” He wipes one, and holds it up, and sees himself in it upside down. From the far end there’s a shout of laughter. He doesn’t turn round. He only listens, with his head a little on one side, as you’ve seen him listen to a chest." },
        { label: "“Now do one for your tonic.”", tone: "demon", reply: "“What would be the good of that?” says Gu Wen. “The spoon isn’t what’s wrong with it.” It’s the first time that you’ve ever heard him admit it. He hears it too. He looks hard at you, over the bowls. “I was drinking,” he says. “I was moved. That’s not evidence.” But the next time he comes at you with the bottle there’s a new spoon with it, black, and beautifully balanced, and very, very small. “That’s as far as I’ll go,” says Gu Wen. “Open.”" },
      ],
    },
  ],
  enough: [
    "Hm. I’ve no more history to give you. You’ve had it all, back to the goat. Shall we go and do something, before one of us is called away?",
    "That’s talking. Now I’d recommend exercise, fresh air, and somebody else’s soup. I’m free for an hour.",
    "I’ve run dry, Brother. It happens. Sit with me anyhow, or give me something to do with my hands.",
  ],
  bye: [
    "Off with you. Slowly on the stairs. I’ll be listening.",
    "Hm. Same time tomorrow. That’s not a prescription. I’d merely like it.",
    "Eat something. I’ll know.",
    "Go on. Leave the door, it’s an excellent door. It likes to be used.",
  ],
};
