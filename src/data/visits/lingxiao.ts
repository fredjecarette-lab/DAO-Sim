import type { VisitWords } from "./types";

// Ling Xiao when you go to him: he has prepared a short report, and it turns out to be about a chair.
const QUARTERS = { art: "halls/martial_arena_3", name: "His quarters, by the Arena" };

export const VISIT_LINGXIAO: VisitWords = {
  id: "lingxiao",
  home: QUARTERS,
  hello: {
    morning: [
      "Good morning, brother. Clear, wind from the west. I’ve been up since four, and I regret about half of it.",
      "You’re in time for tea. It’s the colour of a saddle. I’m told that’s wrong.",
      "Come in. The recruits are running round the hill. I said that they might stop when they’d thought of a reason for it.",
    ],
    day: [
      "Sect Master. *He starts to get up, thinks better of it, and is plainly proud of himself.*",
      "All quiet. I’ve just written that down, and then I crossed out ‘suspiciously’.",
      "Good. You’ve no papers with you. That makes it a visit. I’ve been learning to tell.",
      "Mind the bucket. It isn’t for anything. I’ve grown fond of it.",
    ],
    night: [
      "I knew your step. The sentry didn’t. I’ve told him what to listen for, and that he’s to pretend he can’t.",
      "Come in, brother. The lamp’s good for another hour, and so am I.",
      "Second watch, and nothing to report. I had it down as a dull evening. I’ll amend that.",
    ],
  },
  back: [
    "Twice in one day. Is there a flood? No? Then I’ll put the kettle on again.",
    "You left your gloves. *He thinks.* You didn’t. But I had got that far in case you needed a reason.",
  ],
  scenes: [
    {
      id: "lingxiao_vs_drum",
      place: { art: "halls/martial_arena_3", name: "The drill yard, on tiptoe" },
      hour: "day",
      find: "Sixty recruits are at spear drill, and there isn’t a sound. They go forward on tiptoe. They thrust, and sixty mouths open and say *ha* without any breath in it. Ling Xiao’s on the platform in his socks. He lifts one finger, and the entire line wheels to the left like a cloud. He sees you, and lays the finger on his lips, and points. On its stand behind him is the great war drum of the Cloud Legions. It has called nine armies to their feet. There’s a wisp of hay hanging out at the side. “Wrens,” he breathes into your ear. “Five. They hatched on Monday.” He looks straight before him. “I can’t give an order above a whisper until the fifteenth.”",
      answers: [
        {
          label: "Take off your boots. Fall in.",
          tone: "righteous",
          reply: "You find a gap in the second rank, and somebody passes you a spear as if it were a sleeping child. You have never heard sixty people breathing together before. The big lad on your right is holding out his tongue with the effort. Up on the drum the hen wren arrives with a caterpillar, and looks you all over, and goes in at her door; and it breaks out inside there, five of them, at the top of their voices. The whole line’s grinning. Ling Xiao wipes his eye with a knuckle. “That,” he says, just loud enough, “is the only charge that drum has ever sounded that I’d care to hear again.”",
          later: "They flew on the fifteenth. All five. I gave the first order in a proper voice, and forty recruits said ‘Shh.’",
        },
        {
          label: "Whisper: “What if there’s an attack?”",
          tone: "neutral",
          reply: "He’s thought about that. He takes you round behind the water-butt, where he can speak up to a murmur, and shows you the arrangement. There’s a string. It goes from the gatehouse, along the wall, through nine staples, to a bell on the cook. “He rings the men by hand,” says Ling Xiao, “by going round and shaking them.” And if it’s a large attack? He’s silent. You can see that he has looked at this from all sides, by candlelight, and more than once. “I’d go out and explain,” he says. “I would ask them for a week. You’d be surprised, brother. Most men have had a wren.”",
        },
        {
          label: "Lean over and look in the drum.",
          tone: "demon",
          reply: "“Sect Master,” says Ling Xiao in a strangled voice; it’s the nearest that he has ever come to giving you an order. You put your eye to the crack. It’s dark. And then there’s an eye. It’s as big as a peppercorn, and there’s nothing in it whatever except outrage. You’re told what you are. You’re told it in the voice of a rusty nail, by something that weighs less than your thumb, until you’ve backed the whole way across the platform and down the steps. Sixty recruits have seen it. Not one of them makes a sound. “She did that to me as well,” murmurs Ling Xiao. “I’ve put her down for sergeant.”",
        },
      ],
    },
    {
      id: "lingxiao_vs_turnip",
      place: { art: "cities/willow_ferry", name: "Willow Ferry, the autumn show" },
      hour: "day",
      find: "In a tent by the river, behind a table with a cloth on it, stands the former Marshal of the Cloud Legions with a rosette in his hand. On the table there are two turnips. You’ve seen smaller sheep. On one side of him there’s a Mrs Pan, with her arms folded. On the other there’s her brother-in-law. The whole village is at the tent flap. “They wanted somebody from outside,” he tells you, hardly moving his lips. “They’ve not spoken for eleven years. It’s about this.” He has measured them. He has weighed them. He has put them in a bucket, and measured the bucket. “They’re the same, brother,” says Ling Xiao. “To the grain. I’ve taken the surrender of four kings. I don’t know what to do.”",
      answers: [
        {
          label: "Ask them who gave them the seed.",
          tone: "righteous",
          reply: "Nobody speaks. Then Mrs Pan says to the tent-pole that it was Dad’s. The brother-in-law tells his boots that it was, too; they’d gone halves. Ling Xiao looks from one of them to the other. He picks up the rosette, and turns it over, and he goes round the table and pins it on the cloth, exactly in the middle. “First prize,” he says, in the voice that carried over forty thousand men, “to the late Mr Pan.” It’s so quiet that you can hear the river. Mrs Pan blows her nose. “He’d have said they wanted more dung,” says the brother-in-law. She hits him. It’s going to be all right.",
          later: "Mrs Pan has sent half a turnip, and her brother-in-law has sent the other half. They came in the same cart. I’ve had to borrow a room to put it in.",
        },
        {
          label: "Cut them both up. Soup for everybody.",
          tone: "demon",
          reply: "There’s a gasp. You’ve already got your sword out. It goes through Mrs Pan’s with a sound like a ship coming alongside, and through the brother-in-law’s with another, and you call for a cauldron. “You can’t *eat* it!” cries Mrs Pan. What had she been doing with them, these eleven years? It seems that they’d put them on the shelf, and looked at them, and then at each other’s. Ling Xiao has taken off his coat, and is peeling. The soup does for the whole village, twice. It’s terrible. “Needs salt,” says the brother-in-law. “I *said* it needs salt,” says Mrs Pan; and they both of them stop, and look into the pot.",
        },
        {
          label: "“Which one would you sooner be hit with?”",
          tone: "neutral",
          reply: "He takes it as a serious proposal. He lifts Mrs Pan’s, and swings it. He lifts the other. It’s a matter of balance, he explains to the tent; the left one’s all weight and no edge, but the right has a sort of a keel to it. By now they’re standing on the benches. Somebody has started a book. In the end he’s obliged to declare for the brother-in-law, by a splinter, as a siege weapon; and for Mrs Pan, *in the open field*. They both go scarlet with pleasure. “I’d no idea that it was in her,” says the brother-in-law. “Wants a run-up,” says Mrs Pan modestly.",
        },
      ],
    },
    {
      id: "lingxiao_vs_chair",
      place: QUARTERS,
      find: "“Come in,” says Ling Xiao. You can’t see him. There’s a new armchair in front of the stove, a huge thing, in brown velvet, with wings, and a pair of very clean boots sticks out from the front. The recruits have clubbed together. He’s in there, a long way down, with his back perfectly straight, his hands on his knees, and his chin about level with the seat. “I sat on the edge at first,” he reports. “That was at noon. I believed that I was holding my position.” Something in the chair gives a sigh, and he goes down by another inch. “It takes one in by degrees, brother. I can’t find the bottom. I’ve looked for a way to get out of it that wouldn’t hurt its feelings.”",
      answers: [
        {
          label: "“Then stay in. Lean back, man.”",
          tone: "righteous",
          reply: "“Back?” He looks over his shoulder. There’s a good deal of it. He lets himself go as one lets down a drawbridge, a notch at a time, and at each notch he stops and listens. His shoulder-blades touch. You see the news travel down him. His hands come off his knees, and lie about on the arms of it like somebody else’s. “Good heavens,” says Ling Xiao to the ceiling. You put a log on, and tell him about the drains. At some point he doesn’t answer. He’s asleep with his mouth open. The recruit on the door looks in, and turns white, and tiptoes off to tell the others that it *worked.*",
          later: "I woke in the chair at noon. Nobody had fetched me. There was a blanket. *He clears his throat.* I’ve looked up who was on duty, and promoted him.",
        },
        {
          label: "Haul him out by both hands.",
          tone: "neutral",
          reply: "You take a wrist in each hand, set your foot against the frame, and heave. He comes up as far as the belt. The chair wants him. Then something goes off underneath like a crossbow, and you’re both on the hearthrug, and there’s a spring rolling about on the boards. “It fought well,” says Ling Xiao. He turns the great thing over, and has a look at its insides. “It’s only that nobody has ever tied it down,” he says. “I’ll do that. I wouldn’t want to frighten it.” He leaves it soft on the one side. That side’s for you.",
        },
        {
          label: "Sit down on the arm. Tip him in.",
          tone: "demon",
          reply: "It only needed that. He goes in with a *whump*, right up to the knees, and all you can see is boots. There’s a long silence from inside the wings. Has he been hurt? “No,” says the chair. “There’s a biscuit down here.” You ask what sort. “Ginger. It’s not mine. It must have come with it.” You hear him eat it. And then there’s a sound that you don’t place at first, since you’ve only heard it four or five times. It’s low, and it goes on, and it shakes the whole chair on its feet. The Marshal of the Cloud Legions is laughing, upside down, with crumbs in his collar.",
        },
      ],
    },
    {
      id: "lingxiao_vs_lullaby",
      place: { art: "spots/pine_grove", name: "The wall behind Barracks Two" },
      hour: "night",
      find: "It’s long past lamps-out. He’s sitting on an upturned bucket in the dark, beneath the open window of Barracks Two, and he’s humming. It’s slow, and it’s so low that it’s more in the wall than in the air. He breaks off when he sees you, but he doesn’t get up. “New lad,” says Ling Xiao under his breath. “Sixteen. It’s his third night. He has got his head under the blanket, so that they shan’t hear.” He listens. “My mother’s maid used to sing, when it was me. I’ve only the one tune, brother.” He begins again; and after a bar or two you know it. You’ve heard it on a field with ten thousand horses under it. It’s the cavalry charge, as slowly as it’ll go.",
      answers: [
        {
          label: "Sit down. Hum the lower part.",
          tone: "righteous",
          reply: "There’s room on the woodpile. You don’t know how you come to have the lower part; it’s simply there. You go along underneath him, very softly. Taken so slow it’s hardly a charge at all. It’s a man walking home behind a horse. After some time the thing in the window that wasn’t quite a sound has stopped. You hear a sniff, and somebody turning over; and then, from another bed, sleepy, not sixteen at all, a voice says, “Do the bit with the trumpets, sir.” Ling Xiao is petrified. “How many of them are awake?” he mouths at you. All of them, by the sound of it. He does the bit with the trumpets.",
          later: "The lad sleeps now. It’s the others who won’t go off without it. I have put myself on the roster, at half past nine, as ‘drains’.",
        },
        {
          label: "“Go in and sit on his bed.”",
          tone: "neutral",
          reply: "“A marshal can’t do that,” he says. “They’d think that somebody had died.” So don’t go in as a marshal, you tell him. Go in as someone who’s looking for his bucket. He takes the bucket. Through the window you hear the boards creak, and a gulp, and Ling Xiao’s voice saying stiffly that he believes he left this here. There’s a silence. “It’s in your hand, sir,” says a very wet voice. “So it is,” says Ling Xiao. The bed creaks as he sits on it. “I was nine,” you hear him say. “I cried for a fortnight. I told them it was hay.” You go home by the other path.",
        },
        {
          label: "Roar it out, at the gallop.",
          tone: "demon",
          reply: "You fill your chest and let them have it. TAN-ta-ra! There’s a crash; there are forty bare feet hitting the floor. Ling Xiao looks at you in pure horror, and then he shuts his eyes, and comes in on the second line like a landslide. They all know it. They come out over the sills in their shirts with saucepans. It goes twice round the yard, and through the duck pond. At the very front there’s a boy with red eyes and enormous ears, riding on someone’s back, whirling a pillow, yelling his head off. “That isn’t in the manual,” pants Ling Xiao. He’s got a duck under one arm. “I’ll put it in.”",
        },
      ],
    },
  ],
  topics: [
    {
      id: "lingxiao_v_auntie",
      ask: "What did your men call you, behind your back?",
      line: "I’ve only just found out. Sergeant Ning let it slip. I’d supposed it was the Hammer. There was a Hammer. It was somebody else. *He squares the papers in front of him, twice.* It was Auntie. Nine legions, brother, for a hundred and fifty years. Because I went round at night, and saw that they had their blankets on.",
      replies: [
        { say: "It suits you, Auntie.", back: "*He looks at you steadily for some time.* I’ve faced a cavalry charge with the sun in my eyes. I kept my countenance. *It’s going, at one corner.* You’ve got no scarf on, I notice. In this wind. I’d say something, but it seems that I’m known for it.", later: "Somebody has knitted me a scarf. The label says ‘For Auntie’. I’ve counted those who know how to knit, and it comes to eleven hundred suspects." },
        { say: "Did you mind it?", back: "I went out and stood in the yard for a while. I thought of the drills, and the maps, and nine plans for each river. I’d taken it that I was feared. *He looks at his hands.* And what they’d noticed was the blankets. I’d have done it more often, if I’d known that it was the part that counted." },
      ],
    },
    {
      id: "lingxiao_v_ding",
      ask: "You look pleased. What’s happened?",
      line: "A recruit said no to me. Ding. He’s nineteen. I told him to take the left path up the ridge, and he said, ‘No, sir, that’s daft, it’s a bog.’ *He repeats it as another man might recite a poem.* It was. I had to go and look. I went in up to the thigh. I’ve been waiting a hundred and fifty years for someone to say that.",
      replies: [
        { say: "Did you punish him?", back: "I gave him my hat. I couldn’t think of anything else that I had on me. He seemed to be worried by it. *He frowns.* I ought to have explained. I was in a bog at the time, and I was rather moved." },
        { say: "Make him teach the others.", back: "Teach them to refuse? *You see him walk round the idea, and test the ground on the far side.* ‘Lesson one: is it a bog?’ They’d never march anywhere stupid again. Do you know, I’ve met four emperors whom that would have finished.", later: "Ding’s first class was this morning, on refusing orders. I ordered them to attend. Nobody came. He says it’s the best result that he could have hoped for." },
      ],
    },
    {
      id: "lingxiao_v_no",
      after: "lingxiao_v_ding",
      by: 1,
      ask: "How is Ding’s class getting on?",
      line: "Too well. I said, ‘Fall in,’ and a voice at the back said, ‘What for?’ I hadn’t got an answer. I looked at the sky. I looked at the wall. I said that I liked to see them all together. *He clears his throat.* They fell in like lightning. I have never seen a straighter line in my life. Somebody had brushed his hair.",
      replies: [
        { say: "Try it on me. Say no.", back: "To you? *He comes to attention, from pure nerves.* Give me an order, then. ...No. *It’s hardly audible. He listens to it die away.* No. I see. It’s quite roomy, once one’s inside. I don’t believe I’d ever got further than the porch.", later: "I’ve said no four times this week. One was to a second helping. That one, I think, was a mistake." },
        { say: "That’s the best order you’ve given.", back: "It wasn’t one. That’s what I can’t get over. I went through it afterwards, looking for the verb. *He turns his cup round by the handle.* I had always wondered how you do it. You just say a true thing out loud, and then everybody’s standing next to you." },
      ],
    },
    {
      id: "lingxiao_v_colour",
      ask: "What’s your favourite colour?",
      line: "The tailor asked me the same thing. I said, ‘Whichever is issued.’ He put down his chalk. He’s a kind man. He sent me home with nine squares of cloth, and told me to live with them. *They’re pinned up along the wall, in order of size.* I’ve had blue since the seventh. It’s given satisfaction. I couldn’t say that I had feelings about it.",
      replies: [
        { say: "Which one do you look at first?", back: "When I come in? *He goes out. He shuts the door. He comes in again, briskly, and stops, and his eyes go straight to it.* That one. *He seems quite taken aback.* I wasn’t trying to. I was thinking about boots. Is that all it is? One only has to come in when one’s not looking?" },
        { say: "Not the red, I take it.", back: "No. *He considers it calmly enough.* I’ve seen a good deal of red. The tailor cut it in the shape of a heart; I think he had it left over. I’ve turned it the other way up, and it’s a beetroot. I find that I’ve no objection to it at all, as a beetroot." },
      ],
    },
    {
      id: "lingxiao_v_window",
      after: "lingxiao_v_colour",
      ask: "Have you settled on a colour yet?",
      line: "Yes. Yellow. *He’s as shy about it as if it were a girl.* Not gold. Gold was issued. It’s the yellow of a window, when it’s dark, and one’s outside. We would march by them. All of those villages. There’d be somebody in there, cutting up a loaf. I used to look at each one until it was behind me, and I thought that I was counting houses.",
      replies: [
        { say: "Yours is that colour, from the road.", back: "Mine? *He turns round and looks at his own window, with the lamp on the sill. He gets up. He goes outside, in his shirt-sleeves, and right down as far as the road. He’s gone for quite some time.* ...You can see the teapot. From the bend, brother. You can see the teapot.", later: "I leave the shutter open now until I sleep. There’s a night carter who goes by at ten. Yesterday he lifted his hat to the window." },
        { say: "Did you tell the tailor?", back: "I went to him, and I said, ‘Yellow,’ and he shook my hand. We both of us became rather formal. *He takes a little square of cloth out of his breast pocket, sees you looking, and leaves it on his knee.* He says that some men never get past grey." },
      ],
    },
    {
      id: "lingxiao_v_lost",
      ask: "What was your very first night in command?",
      line: "I was fifty. I’d nine thousand men, a new cloak, and a tent like a temple. I went out to look at the stars, and I couldn’t find it again. *He’s quite expressionless.* I walked round my own camp until three. Each time that I passed the sentries I said, ‘Carry on.’ They thought it was the most thorough inspection that there’d ever been.",
      replies: [
        { say: "Where did you sleep?", back: "With the mules. There was one lying down, and she moved over. *He stops, to give her the credit.* In the morning it was all through the ranks that the new marshal scorned a bed. They’d have followed me anywhere. I’ve often thought about that. I had hay in my ear, and I was only lost." },
        { say: "You might have asked somebody.", back: "‘Which tent is mine?’ Yes. *He tries it over in his mouth, a hundred and fifty years late.* It’s five words, isn’t it? It wouldn’t have cost anything. I dare say that the lad would have laughed, and walked me there. I’ve been wondering lately how many wars there are in those five words.", later: "I lost my way behind the kitchens yesterday. I asked a scullion. He laughed, and walked me there. It took less than a minute, brother, and he gave me a plum." },
      ],
    },
    {
      id: "lingxiao_v_coward",
      ask: "Who was the best soldier you ever had?",
      line: "Private Lo. He ran away from eleven battles. He was never wrong. It wasn’t fear, you understand; he had judgement. He would lift his head, and sniff, and be gone over the hill, and ten minutes later the entire flank would come down on the place where he’d been standing. *With deep respect.* After the fourth I had a man detailed to watch him.",
      replies: [
        { say: "You retreated when Lo did?", back: "I called it ‘re-forming on Lo’. It’s in the dispatches. They took it for a village. *He pours you some more tea.* I reckon he saved six thousand men. He never got a medal. He was never there when we gave them out.", later: "I’ve had a letter from Lo. He’s ninety, and keeps a shop. He says that he felt a bit funny on Tuesday, and moved it across the street." },
        { say: "What became of him?", back: "He ran off. He met a girl on the far side of the hill. *He lays a teaspoon perfectly straight.* I was sent his boots, with an apology. They’d been cleaned. I was asked to have him brought back, and I wrote that he was the only man under my command who had grasped the object of the whole thing." },
      ],
    },
    {
      id: "lingxiao_v_sutang",
      ask: "Is there anyone here who frightens you?",
      line: "Su Tang. *There’s no hesitation.* She said, ‘How are you?’ I said, ‘Well, thank you.’ And she went on looking at me, brother. With her head on one side. She had a tray of buns. She simply waited. I’ve been questioned by professionals, and I could feel the wall going. I’d told her about my knee before I knew that I was speaking.",
      replies: [
        { say: "What did she do about the knee?", back: "She sat down on the step next to me, and told me about hers. *He seems not to have got over it.* It was nothing much. She had banged it on a stool. We compared them. She said, ‘There,’ and gave me a bun, and went off. I’ve been examined by three ministers of war. Nobody ever said ‘There.’" },
        { say: "Next time, ask her the same.", back: "‘How are you?’ And then I’d wait? *He looks at it as he might at an unlit fuse.* She would answer. It’s what I would do with it after that. ...I suppose that I needn’t do anything with it. I suppose that’s the drill.", later: "I asked Su Tang how she was, and I waited. She cried for about a minute. It was the leek harvest. I said, ‘There.’ It works, brother. I don’t know how." },
      ],
    },
    {
      id: "lingxiao_v_chens",
      ask: "Who sends you a parcel every autumn?",
      line: "Mrs Chen. *He puts down what he’s holding.* I’d two Chens in the Fourth. Same age. When one fell, I wrote to the mother. I wrote to the wrong one. She had nine days of it, and then her boy walked in at the gate. That was the happy house. The other one had had a letter from me by the same post, saying that he was well.",
      replies: [
        { say: "What did you do?", back: "I rode there. I told her myself, in her own kitchen. She had a cake made, for him. *It’s very level.* She heard me to the end. Then she said, ‘You’ve come a long way,’ and cut it. That’s who the parcel’s from. It’s always the same cake. I’ve never yet missed writing to say that it came." },
        { say: "And the other mother?", back: "She sends one too. They’ve got to know each other. They live four miles apart, and they share the postage. *He looks out of the window until he’s ready.* I write every name out twice, now, and I say it aloud before I seal it. You’ll have heard me through the wall. I expect you thought that it was a habit.", later: "The parcel’s come. There’s a note from the two of them this year. ‘Our Chens would have liked your Sect Master. Cut him a big piece.’ Sit down. I’ve got a knife." },
      ],
    },
    {
      id: "lingxiao_v_door",
      ask: "What do you see when I come in?",
      line: "You’d like the report? Left shoulder low: you’ve been at the desk. Mud on one boot. You came across the grass. *He hesitates.* There’s another thing. When I first knew you, you always took that chair, with the wall behind it. You could see the door from there, and both the windows. So could I. We used to race for it. You’ve had your back to the door since the spring.",
      replies: [
        { say: "I hadn’t noticed.", back: "No. I thought it best not to mention it. One doesn’t, with a deer. *He refills your cup and pushes it over.* I’ve taken the wall, so there’s somebody looking. But I’ll tell you something, brother. On Thursday I got interested in what you were saying, and I didn’t look once." },
        { say: "Because you’re watching it.", back: "*He takes a moment to see to the stove, which doesn’t need it.* I’ve been given batons, and a sword with a name, and an estate that I never saw. All of them were handed to me by someone who’d made sure that there was a guard in the room. *He sits down again, facing the door.* Thank you. Go on. You’d got as far as the goat.", later: "Take the chair with its back to the door. I’ve put a cushion on it. *He looks elsewhere.* I shouldn’t like it to become uncomfortable." },
      ],
    },
    {
      id: "lingxiao_v_pillow",
      ask: "I heard a terrible noise from Barracks Two.",
      line: "There was a pillow fight. I went in to put a stop to it. I’d got as far as ‘What is the meaning’, when I was struck from the left, with a bolster. *He pauses.* I must be honest. The left was wide open. They’d put no reserve behind the stove. Nobody was holding the high bunks. I couldn’t stand there and watch it being done as badly as that.",
      replies: [
        { say: "Which side did you take?", back: "The smaller. They had been driven back as far as the boot-rack. *A light has come into his eye.* We gave ground in the centre. We let them have the stove. And then I sent four men along the rafters with an eiderdown. I’ve been decorated for less than that, and it wasn’t nearly so quiet afterwards.", later: "Barracks One have sent me a formal challenge, on a pillowcase. For Friday. I’m told that I may bring one ally. *He hands you a cushion. He’s weighed it.*" },
        { say: "Did you ever stop it?", back: "At third bell. We had run out of pillows. *He picks a feather off his cuff, looks at it, and doesn’t throw it away.* I had them sweep up. I told them that I was very disappointed. One of the lads said, ‘You were laughing, sir.’ I’ve asked him not to put it in writing." },
      ],
    },
  ],
  favours: [
    {
      id: "lingxiao_vf_informal",
      title: "Dress: informal",
      glyph: "闲",
      ask: "What’s the matter with that invitation?",
      asked: "He’s got it propped against the inkwell, and he’s sitting across from it. The ferry-master’s wife is giving a lunch, under the willows, for nobody in particular. She’s asked him. *Do come,* it says. *Dress: informal.*\n\n“I’ve a parade armour,” says Ling Xiao. “I’ve a field armour. I’ve got the coat.” He opens the clothes-press, so that you can see; the three of them hang in there like a guard of honour. “I had always understood that informal meant without the helmet.” He turns the card over, in case there’s any more of it. “I was never told what I look like,” he says, “when there’s nothing about to happen. I thought that I might find out before Saturday.” And he shuts the press again, quietly, as though there were someone asleep in it.",
      answers: [
        { label: "“Yellow linen. Nothing with a buckle.”", tone: "righteous", reply: "“No buckles,” he says. Then what holds it on? A bit of ribbon, you tell him, tied at the side. He’s silent. “And if it should come undone?” Then it’s a warm day, and he’ll do it up again. But when the tailor holds the stuff against his shoulder, pale as butter, he looks down at it, and his hand comes up by itself, and he feels the edge between finger and thumb. “It doesn’t weigh anything,” says Ling Xiao. “Is it finished?”" },
        { label: "“You’ll want a fan. With notes on.”", tone: "neutral", reply: "“Notes,” says Ling Xiao, with an intense relief. “For the conversation?” You write them out for him, small, along the ribs, where only he’ll see. *1. Weather. 2. The food is very good. 3. Ask about the children.* “And at four?” At four, you say, he may say something of his own. “I should like a fifth,” he says after a while, “in case it doesn’t go well.” You think it over, and you write, *5. Eat a bun, and look at the river.* “Sound,” he says." },
        { label: "“Leave the sword here. That’s all.”", tone: "demon", reply: "His hand’s on it before you’ve finished. It’s not in anger. It’s how you’d put a hand on a dog. He’s never been to a lunch without it. “What do I do with this side?” asks Ling Xiao, and he shows you: the left arm, held a little out, to clear a hilt. You put a fan into it. The arm doesn’t know what to think. “It’s very light,” he says. “It’s no use at all. What does it do?” It makes a small wind, you tell him." },
      ],
      needs: [
        { kind: "herb", key: "goldmillet", qty: 12, use: "The husks. They dye a kinder yellow than gold" },
        { kind: "resource", key: "spirit_bamboo", qty: 4, use: "Ribs for a fan. He’s asked for sixteen" },
        { kind: "resource", key: "bamboo_core", qty: 3, use: "Pulped, for its paper. It folds without a sound" },
      ],
      bring: "Hand him the yellow robe",
      made: [
        "He’s early. He’s standing by the water, under the willows, in a loose yellow robe tied at the side with a ribbon, and a white collar, and his hair’s half down. He holds the fan in front of him like a breastplate. You go straight past him. You really do. You’re looking for Ling Xiao.\n\n“Brother,” says the man in yellow. You turn round. There’s a silence. “Well?” he says. “I can’t tell. The tailor cried.” A breeze comes up off the river, and all that linen lifts and fills and falls again, and you see him feel it, down both arms. He looks about twenty-five. “It moves,” says Ling Xiao, “when I’m not doing anything.” The ferry-master’s wife has come running down with a dish in her hands. “You must be the brother-in-law,” she says. “Come and hold this.” And he goes and holds it.",
        "He’s early. He’s standing by the water, under the willows, in a loose yellow robe, with his hair half down; and he’s got the fan spread open before him, and he’s reading it.\n\n“The weather,” says Ling Xiao to the ferry-master’s wife, “is fine.” She agrees that it is. His eyes drop. “The food is very good.” There isn’t any yet; she’s delighted. “And how are the children?” That does it. She has got six. By the time that she comes to the fourth he has forgotten to look down, and he’s saying, “But didn’t he *know* it was a goose?” The fan’s hanging at his side. A very small girl has got hold of the end, and is spelling it out. “Eat, a, bun,” she reads. She looks up at him with new respect, and holds out hers.",
        "He’s early. He’s standing by the water, under the willows, in a loose yellow robe, with his hair half down, and nothing at his hip. The left arm’s still held out a bit. He’s put the fan in it, to give it something to do.\n\nYou see him look over the ground: the bank, the bridge, two boys in a tree. You see his hand go down for the hilt, and find a ribbon. It stops there. Nothing comes over the bridge but the ferry-master’s uncle, with a melon. “Catch!” shouts the uncle; and the Marshal of the Cloud Legions has got both his hands free, and he does. He stands and holds it against that yellow front. “I’d have had to drop something,” he says to you, slowly. “Every other time in my life, brother, I would have had to drop something.”",
      ],
      thanks: [
        { label: "“You look like somebody’s uncle.”", tone: "neutral", reply: "“Do I?” says Ling Xiao. He couldn’t be more gratified if you’d pinned a star on him. He goes over to look in the river. A tall man in yellow looks out at him, and there’s a child on either side of it, making faces, and a duck goes through the middle. “I don’t know him,” he says. He watches till the water’s gone flat again. “I’d sit next to him, though.” That evening you see that he’s made a change in the clothes-press. The three armours have been moved along. The yellow has the peg by the door." },
        { label: "Put a plate in his hands. Walk off.", tone: "demon", reply: "He sends you one look, over the heads, like a man on a sandbank watching the boat go. You eat your lunch behind a tree. When you’ve finished he’s on the grass. He’s cross-legged, in a ring of old men, and they’re all talking at once about eels, and he has his sleeves rolled up, and somebody’s baby has gone to sleep in the slack of that yellow robe as if it’d been made for the purpose. He sees you. He only points down, very carefully, at the baby; and shows you, on his fingers, that it’s been twenty minutes." },
        { label: "Sit in the shade with him.", tone: "righteous", reply: "There’s a bit of wall. You have a bun each. Across the water they’ve got up a three-legged race, and are cheating. “There was a report to be made,” he says, after a long time. “I’ve been composing it, from habit.” What’s in it? He thinks. He works the fan, a little stiffly, first at himself, and then, as it seems a waste, at you. “Nothing took place,” says Ling Xiao. “I was there the whole time.” A leaf has come down on his shoulder. He leaves it where it is, like something that he’s been awarded." },
      ],
      look: "summer",
    },
    {
      id: "lingxiao_vf_cupboard",
      title: "More than one can carry",
      glyph: "柜",
      ask: "Why are there socks in your helmet?",
      asked: "There are socks in the helmet, and a jar of plums in each of the boots. A bucket hangs from the halberd. On the window-sill, in order of height, stand nine wooden ducks. “They’re from the men,” says Ling Xiao. “Some of them have taken up carving.” He’s got one foot-locker, regulation size. It’s been shut by somebody sitting on it.\n\n“There’s a rule,” he says. “My father’s, and his father’s. Never own more than you could leave behind in the time it takes to boil an egg.” He’s holding a duck. It’s a bad duck; it has three legs. “I went through it all on Sunday, to see what could go.” He sets it back in line. “I looked in at the joiner’s, after that,” says Ling Xiao. “I didn’t ask him for anything. I only wondered what a cupboard cost.”",
      answers: [
        { label: "“With a good many empty shelves.”", tone: "righteous", reply: "“Empty? What would they be for?” You tell him that it’s for what hasn’t come yet. He’s got everything that he needs, he says; he only wants somewhere to put the ducks. How many are there? Nine. And how many men took up carving? He opens his mouth, and does the sum. “Good heavens,” says Ling Xiao. He draws two shelves; he rubs them out, and draws four. You wait. He adds a fifth one on top, quickly, as somebody might take a second biscuit, and doesn’t explain it." },
        { label: "“It must have a secret drawer.”", tone: "neutral", reply: "“I haven’t any secrets,” he says. “I’ve handed them all in.” Everybody ought to have one, you tell him. It needn’t be important. “There’s a thing that I do with the crust,” he says at last, and you hold up your hand. That’s for the drawer. He goes red. He draws it very low, behind the plinth, with a catch that one works by means of a duck. “Would you know where it was?” he asks. You’ve just seen him draw it. “Good,” says Ling Xiao." },
        { label: "“Too big to go out of the door.”", tone: "demon", reply: "“Then how would one get it out?” One wouldn’t, you say. One would build it in here, and that would be the end of it. He looks at the wall, that’s been bare since he came. “If the alarm went,” he says, “I’d have to stay.” Yes. He goes and holds out his arms along it, as wide as they’ll go, with his cheek against the plaster. One more pace to the left, you say. “It’d be like having a tree,” says Ling Xiao into the wall." },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 10, use: "Moths hate it. He has forty-one pairs of socks" },
        { kind: "resource", key: "copper_ore", qty: 4, use: "Hinges. They’re to sound like somebody coming home" },
        { kind: "resource", key: "jade_shell", qty: 2, use: "For the knobs. The girl at Riverbend chose them" },
      ],
      bring: "Help him carry the planks",
      made: [
        "It takes you the whole of a wet Saturday. It smells of camphor in there, and shavings, and the soup that you’d forgotten. When the last hinge is on you fill it together. The ducks have the second shelf. The socks have the third, rolled, in ranks, and then he looks at them, and gives them a stir.\n\nThat leaves three with nothing on. He shuts the doors. He opens them again. You’ve seen men look like that at a coast. “It’s a great deal of room,” says Ling Xiao. There’s a knock. It’s the recruit Ding, and he’s got one hand behind his back. “It’s only small, sir,” he says. “It’s meant to be a horse.” Ling Xiao takes it. He carries it across, and puts it on an empty shelf, right in the middle, and he stands to one side, so that Ding can see.",
        "It takes you the whole of a wet Saturday. It smells of camphor in there, and shavings, and the soup that you’d forgotten. The ducks have the second shelf, and the socks have the third. It’s a plain, square, honest piece of work, and nobody would think a thing of it.\n\n“Turn your back,” says Ling Xiao. You turn. You hear a duck being pressed, and a click. There’s a rustle. It goes on; he’s having second thoughts about the order. Then it clicks again. “You may look.” There’s nothing to see at all. He’s standing before it with his hands behind him, two hundred years old, and he’s so full of it that he’s almost humming. “There’s something in there,” he says. You ask him what. “I couldn’t possibly say,” says Ling Xiao, with the most profound satisfaction.",
        "It takes you two wet Saturdays, and the joiner, and the joiner’s cousin. It smells of camphor in there, and shavings, and soup. It goes from wall to wall, and up into the rafters. You’ve had to take the last plank in by the window, with nine recruits pushing.\n\nHe walks from one end to the other with his palm along the front. There’s a place for everything: the ducks, the plums, the bucket. There’s a long one for the halberd, and it goes in at the back, behind the socks. He tries to lift a corner. He sets his shoulder to it, and his whole weight; and he’s broken gates like that. It doesn’t so much as creak. “No,” says Ling Xiao. He’s out of breath. He leans on it, with his forehead, and shuts his eyes. “No. That’s not going anywhere.”",
      ],
      thanks: [
        { label: "Boil an egg.", tone: "neutral", reply: "He sees the pan, and he understands you. He takes out his sand-glass and turns it over, and the two of you sit there on the floor among the shavings, with your backs against the cupboard. The water ticks. It comes to the boil. The sand goes down. He looks at the door, once. It’s raining out there. When it has run right through neither of you has moved. “Four minutes,” says Ling Xiao. He takes the top off the egg, and hands you the first spoonful. “My father liked his hard,” he says." },
        { label: "Add a duck. You carved it.", tone: "righteous", reply: "You’re no carver. It took you a week, and one thumb. He turns it round, and round again. “Which end...” he says. You show him. He goes to the second shelf, and he moves the whole line along to the right by the width of one bird, each of them, with a fingertip. He puts yours at the front. “It hasn’t got a beak,” you point out. It broke off. He looks it over with the eye of a man who has inspected nine legions. “He’s got his mouth shut,” says Ling Xiao. “He’ll go far.”" },
        { label: "Shut him in, and lean on the door.", tone: "demon", reply: "You hear him walk about in there. “It’s dry,” says a voice, by and by. “I’d post two men by the socks.” You ask if he surrenders. He asks what the terms are. Supper, you say, at yours, and he’s to bring the plums. There’s some delay. A jar’s being opened. “I’ve got provisions for nine days,” says the cupboard with its mouth full, “and the high ground, and a duck. I suggest that *you* surrender, brother.” So you get in. When Sergeant Ning comes round with the roster, she knocks upon the door, and hands it in." },
      ],
    },
  ],
  enough: [
    "That’s the end of my report, brother. I looked on the back. Shall we do something? I’d like something to put in the next one.",
    "I’ve told you all I have. It’s a curious feeling. It’s like coming to the end of a bridge. Would you care for a game?",
    "Nothing further. *He considers.* We could sit. Or there’s the board, or four blows in the yard. I leave the order to you.",
  ],
  bye: [
    "Go safely. It isn’t an order. I just say it.",
    "Until next time. I’ve stopped putting a date to that.",
    "Take the scarf by the door. Humour me.",
    "Good. *He walks you out as far as the road, as though he’d been going there.*",
  ],
};
