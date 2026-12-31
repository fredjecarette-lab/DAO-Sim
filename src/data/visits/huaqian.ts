import type { VisitWords } from "./types";

// Hua Qian when you go to her: she heard you on the second stair. She is learning small talk, holding gates open for strangers,
// and finding out that most of her attempts on you were visits.
const EAVES = { art: "halls/shadow_hall_3", name: "Under the Shadow Hall eaves" };
const MARKET = { art: "cities/qingyun_market", name: "The melon stall, Qingyun" };
const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };
const NORTH_ROOM = { art: "halls/jade_pavilion_3", name: "The painter’s corner" };

export const VISIT_HUAQIAN: VisitWords = {
  id: "huaqian",
  home: EAVES,
  hello: {
    morning: [
      "You’re up. I’ve had your chair. It’s warm now. You’re welcome.",
      "Slept. Six hours. Lying down, in a row. Go on, ask me how it was.",
      "Morning. That’s all of it. I’ve been told you can just say that and stop.",
    ],
    day: [
      "Heard you from the second stair. There’s a stone in your left boot.",
      "You came by the path. In the open. People will think you’re visiting.",
      "Wasn’t doing anything. I’m getting good at it. Watch.",
      "Sit there. The light’s on your face. I like to know what it’s doing.",
    ],
    night: [
      "I’m here. Put your hand out. Left. There.",
      "You couldn’t sleep. You turned over eleven times. I thought I’d leave the lamp where you’d see it.",
      "Quiet night. I’ve been round it twice. We can have it.",
    ],
  },
  back: ["You’d only got as far as the bridge. Forty steps. You turned round at thirty.", "Again. Good. I’d kept your place warm. Sat in it."],
  scenes: [
    {
      id: "huaqian_vs_melon",
      place: MARKET,
      hour: "day",
      find: "There’s a crowd at the melon stall, and none of it is buying melons. In front of the counter stands Hua Qian, holding a small green one up against her ear. “Eleven coppers,” says the stallholder. She doesn’t answer. She knocks on the melon, once, and listens, and looks straight through him at something a long way off. “Nine,” says the stallholder. There’s sweat on his lip. “Seven! Lady, I’ve a mother.” It comes to you that she hasn’t heard one word of this. She is trying to find out if it’s ripe.",
      answers: [
        {
          label: "Put eleven coppers on the counter.",
          tone: "righteous",
          reply: "He looks at the money as a drowning man looks at a plank. Hua Qian comes back from wherever she has been. “What did he want?” she asks you, when you’ve gone a little way along the street. “He was haggling.” “Who with?” She thinks about it for the whole length of the fish row. Then she turns round and goes back. You see her say something to him over the counter; you see him sit down on a crate. “Told him it’s ripe,” says Hua Qian. “He ought to know. It’s his.”",
          later: "The melon man’s named one after me. A small one. Very hard, he says, and nobody knows what it’s thinking. I’ve decided that’s an honour.",
        },
        {
          label: "Stand next to her and say nothing either.",
          tone: "neutral",
          reply: "You fold your arms. It’s quite restful. “Four,” says the stallholder, to the pair of you. “Three, and a basket. Two, and I’ll carry it.” The whole crowd is breathing together. Hua Qian lowers the melon. “Not ripe,” she says, and puts it back exactly where it came from. You’re four stalls along when there’s a patter of feet, and he is beside you with the best melon in the shop in both arms. He won’t hear of money. He runs. “People are nice here,” says Hua Qian.",
        },
        {
          label: "“She usually takes the head.”",
          tone: "demon",
          reply: "“Heads are extra,” the man says, before it has gone in. Then it goes in, and there’s a thud behind the counter. Hua Qian leans over to look. She reports that he’s breathing. She puts his apron under his neck, and straightens up, and turns to you. “That was a joke,” she says. “You did one. About work.” You wait to hear if you’re in trouble. She holds the melon out at arm’s length and looks it in the face, and a very small rusty noise comes out of her. She minds the stall until he’s better. She sells nine.",
        },
      ],
    },
    {
      id: "huaqian_vs_sneeze",
      place: { art: "halls/shadow_hall_3", name: "The Shadow Hall, after hours" },
      hour: "night",
      find: "The Shadow Hall’s dark, and there’s nobody in it. You have got as far as the map table when the ceiling sneezes. You hold up the lamp. There’s nothing there but beams. “Wasn’t me,” says one of them, thickly, through what must be the worst cold on the mountain. After that comes a silence, of a strained and swelling kind, such as you get from someone who’s holding her nose with both hands. You stand underneath it and count. You are at eight when some of the dust begins to come down.",
      answers: [
        {
          label: "“Bless you,” you tell the ceiling.",
          tone: "righteous",
          reply: "“What’s that for?” says the beam. You explain. It’s what people say. It’s so that you won’t be carried off. “Who by?” She’s down on the map table with a red nose and a knife out, looking into the corners. You tell her that it’s only a manner of speaking. She thinks it through. “So one of you sneezes,” says Hua Qian. “And whoever’s nearest has to see to it that they’re not taken.” She puts the knife away. Then she sneezes, and looks at you, and waits for it.",
          later: "A man sneezed in the yard. I said it. ‘Bless you.’ From the roof. He ran. But he’d been told, that’s the main thing.",
        },
        {
          label: "Hold a handkerchief up at arm’s length.",
          tone: "neutral",
          reply: "A hand comes out of the dark, takes it, and goes back. There’s a noise like a cart on a wooden bridge. “In the guild you held it in,” she says. “Nine breaths, and it goes down again. I think I’ve had this one since I was eleven.” You say she might as well let it out, then. The next one blows out your lamp. The one after that sets off the kennels. By midnight she’s had thirty, and has moved along to the middle of the hall, for the echo.",
        },
        {
          label: "“That ceiling is to go to bed.”",
          tone: "demon",
          reply: "“Can’t. It’s on watch.” You say that you’ll do the watch. There’s a pause overhead. “You don’t know the noises,” says the beam. So she tells you. A tap on the left shutter is the ivy. The scrape’s a cat. If it’s three and then one, wake her. She has come down in order to tell you, and then she’s sitting down to tell you, and somewhere among the drains she stops. You do the watch with your boots on the map table. Towards morning there’s a tap on the left shutter. “Ivy,” says Hua Qian, fast asleep.",
          later: "You did my watch. I went over it after. You’d written down ‘Owl, two. Ivy, nine. Hua Qian, one, very small.’ I don’t snore.",
        },
      ],
    },
    {
      id: "huaqian_vs_gate",
      place: GATE,
      hour: "day",
      find: "The great gate stands open every morning. What’s odd is that Hua Qian’s holding it. She has her shoulder to the left-hand leaf, which weighs as much as a barn, and she’s as red as you have ever seen her. “Held it for the cook,” she says, hardly moving her lips. “She said thank you. But there was a porter behind her, and he hurried. You can’t drop it on a man who’s hurrying.” It’s past noon. She looks down the road. On the third bend a family with a handcart have seen her; they’ve waved; and they’ve started to run.",
      answers: [
        {
          label: "Put your own shoulder to it.",
          tone: "righteous",
          reply: "There’s room for two. You hold it for the handcart, and for four nuns, and for a man who turns out only to have been standing in the road. They all say thank you. She gives each of them a short nod, like somebody signing for a parcel. “I’d oil people’s windows, after,” she says to you between customers. “So they’d open better than when I came. Never got a word.” Her arms are shaking. There’s an old woman now, with a stick, on the fourth bend. The two of you look at her, and get a better grip.",
        },
        {
          label: "Go through it. “Thank you.” Go round again.",
          tone: "neutral",
          reply: "“You don’t count,” says Hua Qian. “You live here.” But her ears have gone pink. You go round by the wall and come through in the porter’s hat, and thank her in a deep voice; and then as a widow. “I know your walk,” she says. By now the handcart has got there, and they take it for the custom. They all go round. The smallest does it five times, and every time he’s somebody else, and she gives each of him the same grave nod. “You were best as the widow,” she tells you.",
          later: "That widow never came back. The one with your walk. I’ve kept an eye out. She owed me a curtsey.",
        },
        {
          label: "“It has a pin, you know.”",
          tone: "demon",
          reply: "“A what?” You show her: an iron pin, as thick as a thumb, and the hole in the flags that it drops into, where it has held that gate for the whole life of the sect. She looks at it for some time. She kicks it home. She takes her shoulder away an inch at a time, and nothing falls on anybody. “Ninety people,” says Hua Qian. “They all saw that pin. Nobody liked to say.” The handcart is on the last bend, coming at a gallop. She looks at them. She looks at the pin. She has it out again and her shoulder back before they’re round.",
          later: "Yes, there’s a pin. I know there’s a pin. I do the gate on market days, all the same. It’s nice.",
        },
      ],
    },
    {
      id: "huaqian_vs_likeness",
      place: NORTH_ROOM,
      find: "Painter Mi is doing everybody, for the sect’s roll: one small likeness each, with the name below. He has been at Hua Qian’s since breakfast. She’s in the chair with her hands in her lap. He looks at her; he looks down, and makes a stroke; he looks up, and the chair is empty, and she’s in the doorway, or by the stove, or behind him. “I don’t mean to,” she says. “He looks. It’s the looking.” There’s an excellent painting of a chair on the easel. “I’ve done horses,” says Painter Mi to you in a low voice. “I have done bees.”",
      answers: [
        {
          label: "Squeeze in beside her. Be done together.",
          tone: "righteous",
          reply: "There isn’t room for two, which helps. “It’s how they find you,” says Hua Qian to the opposite wall. “They’d a drawer. One of everybody they wanted.” You can feel her getting ready to be by the stove. So you ask what she would find you by. She turns to see. She takes a long professional time over it, the hairline, the left ear, the mouth, and by the time she has got to your chin she’s been still for a quarter of an hour, and Painter Mi is washing his brush. Nobody who was hunting her would ever know her from it. She’s smiling.",
        },
        {
          label: "“It’s a very good chair.”",
          tone: "neutral",
          reply: "“It IS a good chair,” says Painter Mi, with feeling. She comes round from the stove to see for herself. “There,” says Hua Qian, and she points at the cushion. There’s a dent in it. He’s painted the dent, he hadn’t noticed; it has the light in it, and it’s just the shape of somebody who has this moment got up. “Leave it at that.” So that’s how she is in the roll, between a treasurer and the under-cook: one chair, and her name. People ask, says Painter Mi. He tells them to wait a bit, she’ll be back.",
        },
        {
          label: "“Do her wrong. Give her a beard.”",
          tone: "demon",
          reply: "“I have a name to think of,” says Painter Mi. You point out that nobody could ever find her by it. Something moves beside the stove. “Could it be ginger?” says Hua Qian. She comes and stands at his elbow to see that it’s done properly. More chin. The eyes want to be stupider. She’s so interested that she forgets about being looked at, and that’s when he does it, the old fox, on a second sheet, in eleven strokes, without once turning his head. The beard goes in the roll. He gives you the other one. Face down, in case.",
          later: "New boy at the gate saluted me. Called me Brother Hua. He’d been reading the roll. I let him. It was a good beard.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "huaqian_v_still",
      ask: "What’s the longest you’ve ever kept still?",
      line: "Nineteen hours. Inside a goddess. *She waits to see if that will do. It won’t.* Temple. Big wooden one, hollow, door in the back. The abbot was meant to come and pray. He didn’t. Everyone else did. Four villages. At me. Out loud.",
      replies: [
        { say: "What did they ask you for?", back: "Rain. Sons. An old man wanted to win at draughts. One woman wanted her pot back off her sister, and she’d a lot to say about the sister. I could have drawn you that pot." },
        { say: "And nobody noticed?", back: "My nose itched. Hour eleven. Somebody saw the goddess twitch. *She’s looking at the wall with great dignity.* There’s a feast day now. It’s called the Twitch.", later: "Went to the Twitch. They have a cake in the shape of a nose. I had the left side. Nobody knew. It was a bit dry." },
      ],
    },
    {
      id: "huaqian_v_granted",
      after: "huaqian_v_still",
      ask: "Did you grant any of it?",
      line: "Rain’s not my department. But I’d had nineteen hours of it, and nobody else was listening. So I went round, after. Evenings. A pot got put back. A dog got found. A man who hit people walked into something. *She examines the ceiling.* The temple took the credit.",
      replies: [
        { say: "What did the abbot make of that?", back: "He gives a sermon on it. I went. He says she moves in silence and wants nothing for herself. I’d a bun in my mouth at the time. I’d had it off the altar.", later: "The next valley’s bought a goddess too. She’s not hollow. I wrote and told them they’d be disappointed." },
        { say: "Do you miss being a goddess?", back: "Hours were bad. You can’t scratch. *She gives it proper thought.* And they tell you everything, and then they go home. Not one of them asked how my day was. You do. I’d have found you two dogs." },
      ],
    },
    {
      id: "huaqian_v_weather",
      ask: "How’s the small talk coming along?",
      line: "Badly. Su Tang says, start with the weather. So I do. ‘Wind’s from the west. Rain in two hours. Good cover after dusk.’ And they go quiet. They look at the sky, and then they look at me, and then they go indoors.",
      replies: [
        { say: "Try “Lovely day,” and stop there.", back: "‘Lovely day.’ *She waits. Her hand has gone to her belt.* And then what? They come closer? ...They say it back. They just say it back to you? And you’re both let go?", later: "Did ‘Lovely day’. To the porter. He said, ‘Isn’t it?’ I said nothing. He said nothing. It was over. I’ve never felt so clean." },
        { say: "Ask them something about themselves.", back: "Did that. Asked the gate guard where he’d be at dusk. If he’d be alone. Whether he sleeps on his left. *She frowns.* I was being INTERESTED. He’s wearing his helmet at supper.", later: "The gate guard’s stopped wearing the helmet. I left him a pie. It said ‘Not poison’ on it. In pastry. I thought that was a nice touch." },
      ],
    },
    {
      id: "huaqian_v_quilt",
      ask: "What are you proud of? Nothing with a knife in it.",
      line: "*It takes her a while, and then she looks round for eavesdroppers.* I can fold a winter quilt. By myself. Big Yun in the laundry says that it takes two, always has. I do it off a beam. It never touches the ground. She brings people in to watch.",
      replies: [
        { say: "What does Big Yun pay you?", back: "Starch. She does my wraps for me. She did the mask as well, once, as a surprise. I couldn’t frown for a day. Han Feng asked if I’d had good news.", later: "Big Yun’s cousin came. From the coast. To see the quilt. They’d put chairs out. I did it with a pillowcase as well. I’m not made of stone." },
        { say: "Show me.", back: "Need a quilt. *Her eyes go to the door, and along the passage, and arrive, you’d swear, at the foot of your bed.* There’s yours. It’d have to be aired. It’s work, {name}. Stop smiling. I’ll need you to hold one corner." },
      ],
    },
    {
      id: "huaqian_v_knock",
      ask: "Did you have a friend, at the Pavilion?",
      line: "They hadn’t a word for it. *She’s picking wax off the table with a thumbnail.* Girl next door. Twenty-Six. There was a wall. One knock was ‘awake’. Two was ‘me too’. That’s all it could say. Three years. Never saw her. Then one night I did one, and nobody did two.",
      replies: [
        { say: "Knock on the table. Once.", back: "*She looks at your hand. It’s some time before hers comes down next to it, and then so lightly that you feel it in the wood before you hear it. Twice.* ...Hm. Still works.", later: "Did you knock last night? On your wall? One? I did two. I wasn’t sure you’d heard. So I’m telling you. Two." },
        { say: "What became of her?", back: "Sent to the coast. That’s what was said. Sometimes ‘the coast’ was the coast. *She has got the bits of wax into a line.* I didn’t ask. It cost you your supper, asking. I’ve missed supper for worse." },
      ],
    },
    {
      id: "huaqian_v_coast",
      after: "huaqian_v_knock",
      by: 1,
      ask: "Nobody would dock your supper now.",
      line: "Thought of that. So I asked. Took nine days, four taverns and a man I once hung out of a window. He was very helpful. *She’s talking to her own hands.* There’s a woman. She has a button shop, by the harbour. Right age. She sleeps with her bed against the wall.",
      replies: [
        { say: "Then go in and buy a button.", back: "Don’t need a button. *You wait.* I could need one. *She looks at her cuff; she takes hold, and there’s a small snap.* Look at that. It’s come off in my hand. I can’t go about like this.", later: "Bought my button. Put it down on the counter. Knocked, once. She went on counting change. Then she knocked twice. She didn’t look up. She’d lost count, though." },
        { say: "What if it isn’t her?", back: "Then I’ve frightened a shopkeeper. I’ve done that before breakfast. *But it’s bothering her.* What if it is? We never got past the knock. I don’t know what comes after the knock.", later: "It’s her. We did the knock. Then we just stood there. She said, ‘You’re tall.’ I said, ‘You’re not.’ So we went and had noodles." },
      ],
    },
    {
      id: "huaqian_v_hardest",
      ask: "Which of us would be the hardest to kill?",
      line: "You’re third. *She lets that go in.* Did it one wet afternoon, for something to do. Han Feng’s second. He’s never where he says. First is Lin Yue. You’d get in. She’d say you look tired. You’d sit down. Next thing you know it’s morning, and you’ve been bandaged.",
      replies: [
        { say: "Third?", back: "You sit with your back to a window and you’re polite to burglars. It’s charming. It’s cost you two places. *She moves her stool so that she’s between you and the glass.* I’m not in the ranking. I’m on the wall.", later: "You’re second. Han Feng’s knee’s gone. I haven’t told him. He’d only try to win it back." },
        { say: "And where does Lu Chen come?", back: "Last. A child could do it. You’d say, ‘Look, a poor old man in that well.’ *She turns her knife over, and back.* I’ve put a grating on the well. And I’d mind. I didn’t have a column for that. I’ve had to draw one in." },
      ],
    },
    {
      id: "huaqian_v_notes",
      ask: "What did your notes on me say?",
      line: "Four pages. Left boot first. Never finishes a loaf. Reads with his lips shut. ‘No known weakness.’ *A pause.* I put one in later. ‘Hums.’ You do it when you think that you’re alone. Four notes. Couldn’t get it out of my head for a week. Kept climbing walls to it.",
      replies: [
        { say: "I hum?", back: "*She does it, low, looking elsewhere. Four notes, going down. Something in your chest knows them before you do.* I asked a blind singer in the Gorge whose it was. He went very quiet. And he gave me my money back." },
        { say: "Four whole pages. How long did you watch?", back: "Nine nights. You’re dull before midnight. You’re quite dull after. By page three I’d a cushion with me. *She considers a loose thread on your sleeve.* Page four isn’t work. I found that out when I read it back.", later: "Found page four. The one from the roof. It says, ‘He laughed at the cat.’ That’s the entry. That’s the whole of that night." },
      ],
    },
    {
      id: "huaqian_v_fifth",
      after: "huaqian_v_notes",
      by: 0,
      ask: "Hum it again. The four notes.",
      line: "*She does. Then she holds up a finger.* There. You always stop there. It isn’t finished. It’s like going downstairs in the dark, and there’s one stair more than you thought. I’ve had my foot out for that stair for a year.",
      replies: [
        { say: "I’ve forgotten how it ends.", back: "All right. *She doesn’t ask when you knew it. She looks at you for a bit longer than she needs to, and puts her hand flat on the bench, in the space between you.* Then it ends there. I’ve got used to the gap. I’ve been sitting in it.", later: "Miao’s got your tune now. All twelve have. I never taught them. And they all stop on the fourth. I nearly fell off the roof." },
        { say: "What would you put?", back: "Me? *She thinks, and then she hums one, low, a bit flat.* That’s the hinge on your window. It’s the only other note I know. *She tries the five of them through.* Huh. It fits. That’s annoying.", later: "You did five this morning. Shaving. I was on the wall. You put my hinge on the end." },
      ],
    },
    {
      id: "huaqian_v_curtains",
      ask: "Tell me an opinion you’ve never told anyone.",
      line: "Curtains. *It bursts out of her, for a given value of bursting.* I used to care if they touched the floor. For feet. That was all. Now I look at them and I’ve got VIEWS. Tassels are wrong. Brown’s giving up. I want yellow ones. I’ve never said that to a living soul.",
      replies: [
        { say: "Then have yellow ones.", back: "You’d see the light through them. From outside. You’d see somebody was in. *She stops. She’s heard what she’s said.* That’s what they’re for, isn’t it? The people who have them. They want you to see somebody’s in.", later: "They’re up. They’re yellow. You can see right in. I was sitting there, and somebody in the yard waved. So I’ve got a room that people wave at." },
        { say: "What’s wrong with tassels?", back: "You could hang from one. For about a second. *Very dark.* I’ve been let down by a tassel. Third floor. Hedge. I was fourteen, and I’ve never forgiven the look of them." },
      ],
    },
    {
      id: "huaqian_v_attempts",
      ask: "How many attempts is it by now?",
      when: { chapter: 4 },
      line: "Hundred and six. *She’s less happy about it than she should be.* I was telling Wan’er. She said most of those were visits. I said, I’d a knife with me. She said, did you take it out? So I went through the list.",
      replies: [
        { say: "And how often did you take it out?", back: "Eleven times. *There’s a pause.* Two of those were for a pear. So that’s nine attempts. And ninety-seven... *She looks like a woman who’s put her hand in her purse and found it gone.* {name}. I’ve been calling on you.", later: "Visit ninety-eight. I said it out loud, on the way up. It sounds a lot worse than ‘attempt’. It sounds like I’m fond of you." },
        { say: "I’d hate to lose count now.", back: "Then we’ll keep it. Quietly. Between us. *She gets up, walks round you once, and rests one cold finger on the back of your neck.* Hundred and seven. See? No visit does that. ...Move over. I’m stopping for supper." },
      ],
    },
    {
      id: "huaqian_v_sleeptalk",
      night: true,
      ask: "Did you know that you talk in your sleep?",
      line: "*She goes quite white.* No. I don’t. Not a sound, not in twenty-two years. They’d have... *She’s got hold of the edge of the table.* When? How loud? What did I say? All of it, {name}. Exactly.",
      replies: [
        { say: "You said “Bread.” Very firmly.", back: "Bread. *She waits for the rest. There isn’t any.* That’s it? No names? I just lay there, next to somebody, with the door shut, and I said... *The colour’s coming back; it goes on coming, right up to her ears.* What sort of bread?", later: "I stayed awake, to hear if I’d do it again. *She hears that.* ...Yes. I worked it out. About dawn." },
        { say: "You said my name. Twice.", back: "Twice. *She lets go of the table.* Once is a warning. I don’t know what twice is. *She thinks, and leans over, and says it into your collar, once, and then again, slower, to see.* Oh. It’s that. Well. I’m not sorry. What did you do?" },
      ],
    },
  ],
  favours: [
    {
      id: "huaqian_vf_summer",
      title: "Something to be hot in",
      glyph: "扇",
      ask: "Why are you sitting in the ice-house?",
      asked: "“Case of poisoning,” says Hua Qian. There isn’t one. She’s on a block of ice, in black, buttoned to the chin, with a cabbage in her lap for company. There’s steam coming off her.\n\n“It’s the clothes,” she admits, after a time. “They’re all lined. There’s a place for everything. Take the places out and there’s no coat.” She peels a leaf off the cabbage and lays it on her forehead. “I went by the lake. They’re all down there, the kitchen, Big Yun, people’s aunts. Sitting. In thin things. With their feet in.” The leaf slides down over one eye. She lets it. “I stood behind a tree. In this. I thought, what would you even wear. If you’d nothing to do.”",
      answers: [
        { label: "“Something with nowhere to put a knife.”", tone: "neutral", reply: "“Nowhere?” She looks down at herself, sleeve, belt, boot, as you’d look round a house you were thinking of selling. “What do you do with your hands?” You say that people have a fan. She turns this over. “A fan’s only a thing to hold,” says Hua Qian. “That doesn’t do anything.” She sounds as if you’d offered her a small country. “With flowers on? It’d have to be flowers.”" },
        { label: "“Whatever you like, with bare feet.”", tone: "righteous", reply: "“You can’t run, barefoot.” She has got the end of one boot in her hand already. She hasn’t noticed. “Not on gravel. You’d be stuck wherever you were. You’d just have to stay till somebody...” She stops there, and she looks at the boot. “My feet haven’t seen the sun,” says Hua Qian, “since the time of the last emperor.” She wants to know if it hurts them." },
        { label: "“Thin. You leave the worrying to me.”", tone: "demon", reply: "“How thin?” You hold your hand up in front of the lamp and spread the fingers. She looks at the light coming through. A drop runs down her neck; it might be the cabbage. “People would see,” says Hua Qian. “They’d see me coming for a mile.” She thinks. “You would.” The ice is going quite fast now. She says that she’ll have it lined to the knee, for decency, and she’ll not be answerable for the sleeves." },
      ],
      needs: [
        { kind: "resource", key: "mangrove_wood", qty: 8, use: "Boiled a day, it’s her red" },
        { kind: "resource", key: "bellflower_root", qty: 6, use: "Starch, so it stands off the skin" },
        { kind: "resource", key: "purple_bamboo", qty: 3, use: "To frame a fan that does nothing" },
      ],
      bring: "Get her out of the ice",
      made: [
        "It’s Big Yun who tells you: she’s come out from behind the tree.\n\nShe’s on the very end of the lake deck with her back against a post. It’s red below and black above, all of it thin as smoke, and there’s a round fan in her hand with peonies on it. Everybody’s aunt is staring straight in front of her, being tactful. “I’ve looked,” says Hua Qian. “There’s nowhere. You couldn’t hide a pin.” She moves the fan. A very little air goes by. She looks at it with suspicion, and does it again. “It’s got no edge. I tried it on a peach.” She keeps on fanning. “I’ve been here an hour. Nothing’s happened. I keep on NOT being ready for it.”",
        "It’s Big Yun who tells you: she’s come out from behind the tree.\n\nShe’s on the very end of the lake deck with her back against a post. It’s red below and black above, all of it thin as smoke, and there’s a round fan in her hand; and sticking out at the bottom, side by side, are two feet as white as radishes. “Don’t look at them,” says Hua Qian. “They’re shy.” She puts one down on the warm planks. She takes it up; she puts it back. “It’s rough. There’s a nail. That’s sun, that bit, and that bit isn’t.” She’s reading the deck with her sole, like a letter. “They’ve been holding me up all this time,” she says, “and I never once asked how they were.”",
        "It’s Big Yun who tells you: she’s come out from behind the tree.\n\nShe’s on the very end of the lake deck with her back against a post, and the sun’s behind her. It’s red below and black above. The sleeves are as thin as smoke. You can see her arms through them, and the lake through that. There’s a round fan with peonies on it, held up over the lower half of her face, and it isn’t for the heat. “Well,” says the fan. “There. Worry.” You’re a grown man with a sect to run. You walk into a bucket. Above the peonies her eyes go narrow and green and delighted. “A hundred nights with a knife,” says Hua Qian. “I could have just worn this.”",
      ],
      thanks: [
        { label: "Take your boots off and sit down.", tone: "righteous", reply: "The planks are hot, and then they aren’t. The four feet hang in a row over the lilies. She studies yours. “You’ve a crooked one,” says Hua Qian. “That’s the stone. I told you about that stone.” After a time a fish comes up and looks at all of them. She has stopped fanning herself. She’s fanning you, slowly, without seeming to know about it. “Is this it, then?” she says. “What they all come down for?” You say that it is. “Hm,” says Hua Qian, and puts her toes in." },
        { label: "“And if somebody attacks?”", tone: "neutral", reply: "“I’ll fan him,” says Hua Qian. Nobody attacks. A boy goes by with a crayfish. One of the aunts leans across, greatly daring, and offers her a slice of melon, and says it’s a lovely day. You see her shoulders go up. You see her reach, inside, for the right thing. “Isn’t it,” says Hua Qian. She holds on to the melon with both hands. The aunt leans back, perfectly satisfied. “Did you hear that?” she whispers to you, dripping. “I did it unarmed.”" },
        { label: "Reach out and tilt the fan down.", tone: "demon", reply: "She lets you. There’s no mask behind it, only her mouth, not quite steady, and a bit of melon seed. “You were meant to ask,” says Hua Qian. “It’s got a whole language. Wan’er told me. If I shut it, that means no.” You both look at it. It’s a round one; it doesn’t shut. “I noticed that in the shop,” she says. All along the deck people’s aunts have found something to look at on the opposite bank." },
      ],
      look: "summer",
    },
    {
      id: "huaqian_vf_bell",
      title: "A bell that doesn’t ring",
      glyph: "鈴",
      ask: "Who’s been letting the late ones in?",
      asked: "“Porter,” says Hua Qian. You wait. “It’s his job,” she says. You go on waiting.\n\nIt’s Old Sheng, on nights. Thirty-four years at the gate, and he’s gone deaf. It came on slowly; he thought that everyone had got quieter. There’s a bell, and people ring it. He doesn’t hear. He sits there with his lamp, facing it, so as to be sure. “So I’ve been going down,” she says. “It rings, I open, I’m gone. He turns round, and there’s someone in the yard with a pack on. He thinks that he did it.” She’s wiping a blade that’s quite clean. “He told his wife that he’s never missed one. I can’t be on that wall for ever. He needs a bell. One that doesn’t ring. I’m good at those. I’ve only ever done half the job.”",
      answers: [
        { label: "“What does he feel, if he can’t hear?”", tone: "neutral", reply: "Hua Qian shuts her eyes. You can see her going to sit where he sits: the stool, the lamp, the wall behind. “Draughts,” she says. “He’s a martyr to draughts. And he’s ticklish. His wife does it with a straw, when his soup’s ready.” Her eyes have come open. “Pull the rope at the gate, and something comes down off the beam. Slow. Just here.” She touches you under the ear. It’s so light that you slap at it." },
        { label: "“Tell him you know. Ask him how.”", tone: "righteous", reply: "“He’ll be ashamed.” “He’s sitting there every night, being frightened,” you say. She doesn’t like that. She goes away, and it’s an hour before she’s back. “Told him,” says Hua Qian. “I wrote it down. He read it. He cried a bit. Then he took me to see his stool.” She looks quite shaken. “He’s had it worked out for a YEAR. He’d drawn it. There’s a string to his big toe. He hadn’t known who he could ask for the string.”" },
        { label: "“Drop a cold fish on him.”", tone: "demon", reply: "She doesn’t laugh. She gets that far-off look. “How far?” says Hua Qian. “From the beam. How big a fish?” You say that you were joking. “He’d wake up, though,” she says. “He’d know it wasn’t the wind.” She is working something out on her fingers. In the end she allows that it’s wasteful, and the cats would never leave. “Not a fish,” she says. “A sponge.”" },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 14, use: "To run the line through the wall" },
        { kind: "resource", key: "yak_wool", qty: 4, use: "A cord that won’t twang" },
        { kind: "resource", key: "heron_plume", qty: 2, use: "The part that doesn’t ring" },
      ],
      bring: "Go and see Old Sheng",
      made: [
        "The two of you do it on his night off, by feel, and she won’t have so much as a nail knocked in.\n\nThen you go out, and shut the gate, and stand there in the road like pedlars. Hua Qian takes hold of the rope. She has muffled a great many bells; you’ve never seen her go so gently at one. She pulls. There isn’t a sound. On the other side of the wall, off a beam, a heron’s feather comes floating down on its cord, and stops at the side of an old man’s neck. There’s a yelp. There’s a stool going over. The bolts come back with a crash. “I HEARD you!” bawls Old Sheng, scarlet with joy. “No need to go on ringing it!”",
        "The two of you do it on his night off, by feel; only he’s come, with his drawing, to hold the lamp.\n\nThe cord runs from the gate rope through forty feet of bamboo to a loop with a heron’s feather sewn in it, so that it won’t rub. He puts his big toe through. Then he gives you both a nod, like a captain. You go out and stand in the road. Hua Qian takes the rope and pulls it. Nothing. Not a whisper. And you hear the bolts begin to come back, one, two, three, quite unhurried, just as he must have done them for thirty-four years. “Good evening,” says Old Sheng. He’s got one boot on. “Dreadful late to be out, miss. I’d nearly given you up.”",
        "The two of you do it on his night off, by feel. There’s some trouble over the sponge.\n\nThen you go out, and shut the gate, and stand there in the road like pedlars. Hua Qian takes hold of the rope and pulls. There’s no bell. There’s a small wet noise, and a pause, and then the most tremendous roar. The bolts crash back. Old Sheng’s there with his hair flat and his lamp out. “It’s RAINING,” he tells you, “on ME!” She’s ready for that. She has a towel for him, and she has a feather on a cord, two of them, to put up instead. He says you’ll do nothing of the kind. He’s not been so wide awake since he was thirty. He only wants it warmed.",
      ],
      thanks: [
        { label: "“You’ll be off the wall, then.”", tone: "righteous", reply: "“Yes,” says Hua Qian. “Good.” She stays there. Behind you he’s telling the whole of it to his wife, very loudly, through the kitchen window. “It was only about four a night,” she says. “I knew them all. The late baker. That boy with the girl in Willow Bank. They used to say, ‘Evening, Sheng,’ to nobody.” She fits her shoulder in next to yours. “I said it back, once. In his voice.” She does it for you, going down the path. It’s extremely good." },
        { label: "Ring it again, and run.", tone: "demon", reply: "You’re a sovereign. She’s been a terror to three counties. You get as far as the ditch, and lie in it, with your hands over each other’s mouths. The bolts go back. There’s a silence. “I KNOW IT’S YOU,” says Old Sheng to the night in general, delighted. She can’t breathe. She has got her face in your sleeve, and she’s making a noise like a kettle. “Again,” says Hua Qian, when she can. “Wait till he’s sat down.”" },
        { label: "“That makes forty-four bells.”", tone: "neutral", reply: "She works it out. “The others I stopped,” says Hua Qian. She’s rubbing the end of the rope between finger and thumb. “I used to lie there and think of it. All of them. Every bell in the world, stuffed with rags.” There’s a light in the lodge; you can see his shadow set the stool straight, and sit, and put its hand up to the side of its neck, and wait. “This one goes,” she says. “It just doesn’t shout.”" },
      ],
    },
  ],
  enough: [
    "That’s all my words. I get a few a day, and you’ve had tomorrow’s. Come and do something with me instead.",
    "Nothing left to tell. You could stay and not hear it.",
    "I’ve told you more than I ever told the guild. Give me a day. Something will happen. I’ll see to it.",
  ],
  bye: ["Go on. I’ll hear you as far as the bridge.", "Third stair creaks. I know you know.", "Leave the door. I like hearing that it’s open.", "Don’t say goodbye. We said that to customers. Say ‘later’."],
};
