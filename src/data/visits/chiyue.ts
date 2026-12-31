import type { VisitWords } from "./types";

// Matriarch Chi Yue when you go to her: never on the throne, always up to something, and never yet asked a plain question by
// anybody who wanted the answer. New here: the goose cut in the rim, Small Ming the mouse, the Kengs and their ladder, the
// shrine against snoring on the salt road, Ah Rong and her baby.
const TABLE = { art: "realmplaces/crimson_eclipse_abyss_table", name: "The soup end of the table" };
const RIM = { art: "realmplaces/crimson_eclipse_abyss_rim", name: "The rim of the sky" };
const VAULT = { art: "realmplaces/crimson_eclipse_abyss_vault", name: "The cellar door" };

export const VISIT_CHIYUE: VisitWords = {
  id: "chiyue",
  home: TABLE,
  hello: {
    morning: [
      "Is it morning? Nobody told me. Sit down, boy, I’m having last night’s supper. It’s better cold.",
      "You’ve combed your hair. Who for? Come here, I’ll soon see to that.",
      "Don’t shout. I’m not hungover, the soup is. Budge that warlord along and sit down.",
    ],
    day: [
      "There he is! I was just telling them a lie about you. Come and look modest.",
      "Come round this side. That side’s got a draught, a poet and a wet dog.",
      "Oh, good. Somebody who’ll argue. They’ve been agreeing with me since breakfast.",
      "You walked all the way up here? With those legs? Give them a rest. Give them to me.",
    ],
    night: [
      "They’ve all gone to bed, the babies. There’s you, there’s me, and there’s a third of a pie.",
      "Mind where you tread. The dice are loose, and so’s that floor. Come in under this shawl.",
      "I was going to bed, and then I thought, what if he comes? So I had another cup. And look.",
    ],
  },
  back: [
    "Again! I’ve still got my mouth full from the last time. Go on, sit, I’ll catch up.",
    "What did you forget? It’s in my pocket, whatever it was. You’ll have to look for it.",
  ],
  scenes: [
    {
      id: "chiyue_vs_hiding",
      place: { art: "realmplaces/crimson_eclipse_abyss_tombs", name: "Behind the third tomb" },
      find: "There isn’t a sound. The dice are lying where they fell. On every rock in the Abyss there are exiles with their hands over their eyes, counting under their breath in about forty languages, and they seem to be somewhere past eleven thousand. Nobody looks round. You go on by the tombs. From behind the plain one, low down, a voice says, “PSST.” It’s the Matriarch of the Crimson Eclipse, folded up between a jade dragon and the wall with her knees round her ears. “Get DOWN, boy,” she hisses. “I’ve been here since Tuesday. They’ll never find me.”",
      answers: [
        {
          label: "Squeeze in beside her.",
          tone: "righteous",
          reply: "There’s room for about half of you. She shifts a hip, you get a dragon’s elbow in the ribs, and she offers you a walnut from down her front. The counting has stopped. You hear boots. “Not behind HERE,” says the voice of Marshal Tu, quite loudly, and he’s so near that you could undo his laces. The boots go off again on tiptoe. “Did you hear that?” breathes Chi Yue, with her whole face alight. “He LOOKED! He was THAT close!” You hold out until dinner. By then you’ve both got cramp, and have to shout to be found.",
          later: "They want another game. I’m to do the counting. I can’t, boy, I get to six and start thinking about who’s under what.",
        },
        {
          label: "Stand up. “She’s over HERE!”",
          tone: "demon",
          reply: "“TRAITOR!” roars the Matriarch. Nobody comes. You can see them all thinking it out behind their hands. If they look, they’ll have found her, and nobody’s ever quite liked to. “Well, go ON!” she bellows, and she hitches up ten yards of silk, and RUNS. There’s a moment more of nothing at all. Then one warden, a young one with a wooden leg, goes after her with a whoop, and after that it’s everybody. He gets her by the soup tureen. He has to sit down for the rest of the day, with his friends round him, going over it.",
          later: "That lad who caught me has had it carved on his leg. ‘It was here,’ and the date. He charges a walnut to look.",
        },
        {
          label: "“Has anyone ever found you?”",
          tone: "neutral",
          reply: "“Not once!” she says proudly. “I’m that good.” She picks a bit of moss off the dragon. “I was in the soup tureen, last time. I could see out from under the lid. And somebody came, and he put the ladle in, ever so carefully, all round the edge of me.” She rolls the moss into a ball. “I did think, that time, that he might have...” So you put out a finger and touch her on the end of the nose. “Found you,” you say. “Oh, you little BEAST,” says Chi Yue. She’s gone pink from the collar up. She makes you do the counting.",
        },
      ],
    },
    {
      id: "chiyue_vs_lock",
      place: VAULT,
      hour: "night",
      find: "There’s one lamp lit in the Scarlet Vault, and it’s on the floor. The Matriarch’s on the floor as well. She’s in her nightgown and a fur hat, flat on her stomach in front of the cellar door, with a hairpin in the lock and her tongue between her teeth. “It’s my own wine,” she says, not turning round. “I’ve been put on one jar a week. By my own Steward! He says that it’s for my knee, boy. He’s got a chart.” Something goes *click*, and then *clunk*. She says a word that nobody’s used since the last ice.",
      answers: [
        {
          label: "“You could just kick it in.”",
          tone: "neutral",
          reply: "“I could kick the MOON in. Where’s the fun in that?” She shuffles over and gives you the other hairpin. It’s a lovely lock. It’s a good deal too lovely. It has been oiled tonight, and the third pin’s been filed, only a shade, so that somebody with large hands might just get under it. You look at that for some time. On the other side of the door, very faintly, a floorboard takes a person’s weight and regrets it. “It’s going!” she whispers. “Boy! I’ve GOT it!” You tell her that she’s a marvel.",
          later: "I had two jars away last night, by myself, in the dark. That Steward’s losing his touch. He’d left a cheese right in the way.",
        },
        {
          label: "Do the Steward’s voice. “Matriarch.”",
          tone: "demon",
          reply: "She’s on her feet with the hat behind her back before you’ve got to the end of it. “I was checking the HINGES,” she tells the dark. Then she sees who it is, and it’s as well that there’s a wall there to hold on to. “Do ‘with respect’,” she begs, mopping her eyes. You do it. You do “as the Matriarch pleases”, through the nose. And from the shadows behind you, in the same voice, only more so, somebody says, “The second vowel is a little longer, my lord.” He’s got a tray with him. There are three cups on it.",
          later: "The Steward’s been doing YOU. He did ‘No, no, after you, I insist,’ with the eyebrows, and I had to leave the room.",
        },
        {
          label: "Have a look at the knee.",
          tone: "righteous",
          reply: "“I didn’t ask you to...” But you’ve got hold of it. It’s about the size of a cabbage. She lies back on her elbows and studies the ceiling while you wrap a wet scarf round it. “I kicked a mountain,” she says. “It was an old quarrel. I’d forgotten that I’d no shoes on.” You tuck the end in. “He went all the way down there to get that chart,” says Chi Yue presently. “He can’t stand it below. There’s wasps.” She takes the hairpin out of the lock, and wipes it, and sticks it back in her hair. “Till the new moon,” she says. “And then I’m going to ROB him.”",
        },
      ],
    },
    {
      id: "chiyue_vs_washing",
      place: RIM,
      hour: "day",
      find: "It’s washday at the end of the sky. There’s a line strung from crag to crag, half a mile of it, with nine hundred people’s washing standing straight out in the wind of the void and cracking like whips. Chi Yue has the end of it wound round her fist, since nothing else will hold it, and a row of pegs in her mouth. “’Old ’at,” she says, and you’re given a wet murderer’s nightshirt. She counts along the line. She counts again. Then she looks up, to where the tear goes through into Heaven’s side, and something small and white is still flapping. She spits out the pegs. “Boy,” says the Matriarch. “Those are Marshal Tu’s drawers.”",
      answers: [
        {
          label: "Send another pair up after them.",
          tone: "demon",
          reply: "“It’d be an act of WAR,” says Chi Yue, with shining eyes, and she’s already choosing. They’re red flannel, they belong to a heretic called Big Nuo, and you could put to sea in them. She knots a stone into one leg. She winds up, with her tongue out, and lets fly; and up they go through the wound in the sky, waving both legs. There’s a long wait. Then, from a very great way off, comes a small, distinct crash, as it might be an inkstone. She has to sit down on the basket. “I climbed for eleven DAYS,” she says, when she can speak. “With a SPEECH!”",
          later: "They haven’t sent them back, you know. The drawers. I’d thought there’d be lightning, at the very least. I believe that somebody’s wearing them.",
        },
        {
          label: "Offer to break it to Tu.",
          tone: "righteous",
          reply: "Marshal Tu takes it standing to attention. “Which side of the sky?” he asks. The far one, you tell him. He thinks about that. “They were darned,” he says at last. You say that you’d noticed the darning, even from underneath, and it was beautifully done. A slow flush comes up from behind the moustache. When you get back to the rim, she’s wrapping something in paper. It’s a pair of her own, black silk, with a gold moon on the seat, and she’s written *On loan* on the label. He wears them to dinner. He sits very carefully all evening, like a man who’s been lent a horse.",
        },
        {
          label: "“You do everybody’s washing?”",
          tone: "neutral",
          reply: "“HUSH!” She looks both ways. “They think that it’s the wardens. I only said that I’d hold the rope, once, and that’s five thousand years ago.” She pegs up a small grey sock and pulls the toe straight. “You get to know them. That one’s stopped wiping his eyes on his cuffs. This one’s eating again. He hasn’t gone through the elbows of that since he made it up with his brother.” She shakes out a shirt with a crack like a sail. “If I asked them they’d only tell me they were FINE,” says Chi Yue, round the pegs.",
          later: "There was a shirt of yours in my basket, boy, I can’t think how. You’re leaning on that left elbow. Who’s been keeping you up with a book?",
        },
      ],
    },
    {
      id: "chiyue_vs_baby",
      place: TABLE,
      find: "Supper has stopped. The exiles are all on their feet, and not one of them is breathing. A warden who has dropped a spoon has caught it on his boot, and he’s standing there on the other leg. At the head of the table sits the terror of the age, bolt upright, with a goblet halfway to her lips; and on her shoulder, with his nose in her neck and his fist wound into her pearls, there’s a baby. “It’s Ah Rong’s,” says Chi Yue. Her mouth hardly moves. “She said, would I hold him while she found a pin. That was at NOON, boy. I’ve lost all feeling on this side. What do I DO?”",
      answers: [
        {
          label: "Hold the goblet so she can drink.",
          tone: "righteous",
          reply: "You tip it for her. She drinks with her eyes shut. “I’ve passed four sentences like this,” she whispers. “I had to do them in mime. One of them thinks he’s a duke.” The light goes from red to a deeper red. At last there’s a girl in the doorway with a pin in her hand and a crease all down her cheek. She’s been asleep; you’d say that it was the first time since the spring. She opens her mouth to say what people say, and Chi Yue sees it coming, and pales. “Not a WORD,” says the Matriarch. “Same time tomorrow. Bring a bib.”",
        },
        {
          label: "“Order him to wake up.”",
          tone: "demon",
          reply: "“I TRIED that. I gave him till I’d counted ten.” The baby blows a bubble. It’s a big one, and it goes on getting bigger, and the whole of the table leans in to see. When it pops, nine hundred outcasts of Heaven go “Ahh,” all together, and that does it. He opens one eye, and then the other. He looks up from underneath at the woman who tore the sky. You see her brace herself. He takes hold of her nose. “Well,” says Chi Yue thickly, “that’s me conquered. Somebody write down the date.”",
        },
        {
          label: "Take him from her, very slowly.",
          tone: "neutral",
          reply: "It needs the two of you, and Marshal Tu with a cushion. The fist won’t give up the pearls, so they come too; she ducks out of them an inch at a time, like a horse getting out of its collar. And then there he is, on you, as warm as a loaf. He’s never so much as sniffed. She works her arm up and down. She can have her drink at last. She stands there with it and doesn’t drink. “It’s gone cold,” she says. She means the shoulder. “Is he all right there? You’re a bit bony. ...You’d better give him back.”",
          later: "He’s got a TOOTH, boy! He tried it out on my thumb. I’ve been bitten by dragons who put less into it.",
        },
      ],
    },
    {
      id: "chiyue_vs_kengs",
      place: RIM,
      hour: "night",
      find: "She’s lying on her front at the lip of the sky, with her chin over the edge and her bare feet in the air. “Shh,” says Chi Yue, and pats the stone beside her. On a still night it all comes up, if you know where to put your ear: a dog, a mill, an inn turning out. She’s got hers on one roof. “The Kengs. He lent their ladder to his brother the week they were wed, and never got it back. Forty-one years she’s been on about it, boy, every night, when they’ve blown out the lamp. I drop off to it.” She frowns down into the dark. “They’ve been quiet since Thursday,” she says. “I don’t like it.”",
      answers: [
        {
          label: "Do it for them. You’ll be Keng.",
          tone: "neutral",
          reply: "“It’s only a ladder, woman,” you say gruffly. She’s on it like a cat. “ONLY a ladder! And who had to go up the plum tree on a BARREL?” She has it all by heart: the barrel, the brother, what the brother’s wife said about the barrel. You give as good as you get. You’re growing quite heated about rungs when she grabs your wrist. Far down, as thin as a thread, there’s another voice, an old woman’s, all croak. “...and he never even OILED it...” Chi Yue puts her face down on her arms. “She’d a COLD!” she says into them. “She’d only lost her voice!”",
        },
        {
          label: "Drop something on the roof.",
          tone: "demon",
          reply: "She takes off a slipper, squints along her thumb, and lets go. It’s a very long way. There’s a tiny crash of tiles, and a dog, and then, beautifully clear, an old man. “That’ll be the ROOF!” And an old woman: “And what are you going to go up there ON?” “Now then, Peony...” “Don’t you now-then ME! You go and ask your BROTHER!” “There,” breathes the Matriarch. She rolls over and folds her hands on her stomach. “You can’t let a thing like that go out,” she says. “It’d be the devil to light again.” She’s asleep before they’ve got to the barrel.",
          later: "The Kengs found my slipper. She says that whoever it belongs to owes them a ladder. So I sent one. She says it’s the wrong ladder.",
        },
        {
          label: "Lie down, and listen with her.",
          tone: "righteous",
          reply: "The stone’s still warm. The dog gives up. The inn puts its shutters over. For a long while there’s only the mill, and then a gate, and two pairs of old feet on a path. Something wooden knocks against a wall. “Is it straight?” says a man’s voice. “It’s straight,” says a woman’s. “...He might have WIPED it.” And that’s all. “The brother’s brought it back,” whispers Chi Yue. Her hand has come down on yours. “Forty-one years. Whatever are they going to do with their evenings?” You lie there and worry about it together until it’s light.",
          later: "It’s all right, boy, you can stop fretting about the Kengs. He’s lent his brother the wheelbarrow.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "chiyue_v_shrine",
      ask: "Does anybody ever pray to you?",
      line: "There’s a shrine! On the salt road, between a well and a man who sells hats. I took it for an insult, I went down there to burn it. And do you know what they come to me for? Snoring. *She spreads both hands.* Husbands, mostly. “Dread Lady of the Wound, make him STOP.”",
      replies: [
        { say: "And do you make him stop?", back: "Well, I’d gone all that way. So I climbed in at the window, and I held his nose till he turned over. And in the morning there were forty of them out in the road with candles. *She tops up your cup.* I do Thursdays, now. In a hat.", later: "There was one on Thursday who snored in two parts, boy, like a choir. I hadn’t the heart. I left his wife some wax for her ears." },
        { say: "What do they leave you?", back: "Pears. *You watch it go right through her.* Great polished heaps of them, with ribbons on. Some fool told them that I was partial. There’s a painting of me up there, boy, SMILING, and holding ONE. I’ve cursed armies for less, and all I can do is say thank you and take the ribbons." },
        { say: "Why ever snoring?", back: "The night that they put it up, there was a great storm, and somebody’s uncle slept through it and drowned it out. So they thought, whoever’s making that row up there, she’ll understand. It’s perfectly sound. I’ve known whole religions stood up on less." },
      ],
    },
    {
      id: "chiyue_v_widow",
      after: "chiyue_v_shrine",
      by: 0,
      ask: "Was there ever one you couldn’t answer?",
      line: "There was a woman. Little thing, red hands. She’d been to me about him one winter, with a good fat candle, and I’d seen to it. And the winter after that she came back. She’d only a stub this time. And she says, “Please, could you make it start again?” *She’s picking at the edge of the table.* He’d died at harvest.",
      replies: [
        { say: "What did you do?", back: "I’m the terror of three heavens, boy. What do you think I did? I sat in her yard with my back to the wall, under the window, and I SNORED. Every night till the plums came out. I’d heard him often enough. He’d a sort of a whistle at the end.", later: "I went by that widow’s house. I only stopped a minute. She’s taken up with the hat man, boy, and he’s LOUD. You can hear him from the well." },
        { say: "Nobody could have answered that one.", back: "No. I told her so, through the wall, in the big voice. “THIS IS NOT IN MY GIFT.” And she says, “No, dear, I didn’t think so,” and she lit it for me anyway. *She holds a finger and thumb a little way apart.* I’ve got it still. It’s about so long. What do you DO with a thing like that?" },
      ],
    },
    {
      id: "chiyue_v_goose",
      ask: "What are you really bad at?",
      line: "Spelling. *She looks round for exiles.* You’ve seen what’s cut in the rim? In characters forty feet high? I did that the night before I went up. “I WILL NOT BOW.” Only I was in a state, and I put too many strokes in the first one. It doesn’t say “I”, boy. It says “goose”.",
      replies: [
        { say: "And nobody’s ever told you?", back: "Last month! One of them had had a few, and he says, “Matriarch, what IS the goose?” It turns out that they’ve been arguing about it since before there were calendars. It’s on the wardens’ buttons. I’d always thought that was a swan. *Faintly:* There’s some of them won’t eat it.", later: "I went out there with a chisel, to take the bird off. There were forty wardens lying on top of it. They said they’d all come over tired." },
        { say: "The goose has a point.", back: "It’s got a better one than I had! I was only a girl in a temper. But you think of a goose, boy. You think of one that’s really made up its mind. *Out comes her neck. She looks at you down the length of her nose, sideways, out of one eye, and you do step back.* There! YOU’D not ask it twice." },
      ],
    },
    {
      id: "chiyue_v_hitch",
      ask: "What are you proudest of?",
      line: "You’ve got it on. *She hooks a finger into your sash.* That. Over, and under, and back through its own gap. I was eight, I’d a kid that could slip anything, and I sat in a wet ditch until I’d thought of it. It’s on every boat in the world now. They call it the Saint’s Hitch. I’d like to have met HIM.",
      replies: [
        { say: "Show me how it ought to go.", back: "Well, you’ve got it upside down, for a start. Stand still. *She has it undone before you’ve agreed to anything.* Over. Under. And here’s the bit that your saint left out: you draw it in until he squeaks. *You don’t squeak. It’s close.* There. You’ll not get out of that without me.", later: "Still got it on! Couldn’t you shift it, or didn’t you try? No, don’t tell me. Turn round and let me look." },
        { say: "I’ll have the books put right.", back: "You would, too. *She considers it, and shakes her head.* I saw a sailor do one, boy, in the dark, in a gale, while he was shouting at somebody else. He never looked at it. That’s MINE, and it’s in his fingers, and he doesn’t know that anybody ever made it up. What would I want with a book?", later: "There was a little boy down on the quay, doing his first one. It took him nine goes. I was behind a barrel. I thought I’d die." },
      ],
    },
    {
      id: "chiyue_v_umbrella",
      ask: "What’s the best thing anyone ever invented?",
      line: "Umbrellas. *There isn’t a moment’s doubt.* I’d seen writing come in, and I’d thought, well, that’ll be trouble. And then I came round a corner one wet afternoon, and there’s a fat man with a little ROOF. On a stick! And he was just carrying it about, boy, as if it was nothing! I followed him for two miles.",
      replies: [
        { say: "What did he do?", back: "He thought I was robbing him. He held it out to me with his eyes screwed up, and the wet ran down his neck. So I got in underneath. And we went all the way to his sister’s like that, the pair of us, and nobody said a word. *She sighs with pleasure.* He smelled of onions.", later: "It never rains up here. Have you noticed? I’d never thought about it till we were talking. I’ve got a hundred and six umbrellas, boy." },
        { say: "Better than philosophy?", back: "I’ve read philosophy. It’s eight hundred different ways to say that it’s raining. There was a sage in the south who sat out in it for forty years, to find out what water was. And a woman goes by with one of these, and she says, “You’ll catch your death.” *She taps your chest.* Which of those two would you want in the house?" },
      ],
    },
    {
      id: "chiyue_v_spoon",
      ask: "Which day would you never want to lose?",
      line: "You’d think I’d say the sky. No, I’ve lost the best part of that. I’ve lost all four of my crownings, I’ve only got the shoes. It’s an afternoon. It’s wet out. There’s somebody asleep in a chair with his mouth open, and Hua’s under the table, hitting it with a spoon. That’s all. Nothing happens.",
      replies: [
        { say: "Go round it again. I’ll listen.", back: "There’s a smell of wool. I’ve got a sock on my hand, and I’m thinking that if she doesn’t leave off with that spoon I’ll go out of my mind. *She has her head on one side.* I know it like a house, boy. I can go into any corner of it. But there’s a pot on, and I can’t ever get the lid up.", later: "BEANS! It was beans in the pot! I’d been sound asleep. I sat up and I bawled it out, and a warden fell off a rock." },
        { say: "Have you and I had one like that?", back: "We might be IN one. You can’t tell, that’s the devil of it. Nobody rings a bell. *She looks carefully round at it all: a heel of bread, a bad drawing of a horse, your sleeve in the butter.* What’s that, is that onion? I’d better get hold of the soup.", later: "Onion. Your sleeve was in the butter, and there was a horse with five legs. Go on, boy, ask me anything. I’ve still got every bit of it." },
      ],
    },
    {
      id: "chiyue_v_healer",
      ask: "Which of my people frightens you?",
      line: "The little healer. Lin Yue. I’ve had Monarchs at my throat, boy, and that girl came up to about HERE on me, and she says, “And how long has it been sore?” *She’s lowered her voice.* I said, how long has what been sore? And the next thing I knew I was on a stool with my stocking down.",
      replies: [
        { say: "How long HAS it been sore?", back: "Nine hundred years. I told her! I’ve never told a soul! She does it with her face, she looks as though she’s got all afternoon. She says, “And what do you do for it?” I said that I kicked things. She wrote it DOWN, boy. She said, “And does that help?”", later: "I’m to have my leg up on a cushion for an hour after dinner. I said, and who’s going to make me? I’ve done it every night. I don’t understand it at all." },
        { say: "She does that to everybody.", back: "That’s what’s so frightening! You can shut the door on an army. She’d only stand outside it and wonder if you were warm enough. *She shivers, and tugs up her shawl.* I gave her a ruby to make her go away. She says, “Oh, how pretty! Do I put it on the swelling?”" },
      ],
    },
    {
      id: "chiyue_v_inch",
      ask: "What do I do that annoys you?",
      line: "You leave the last inch. In the cup. EVERY time! You did it ten thousand years ago, you sat there in your white, and got nearly to the bottom, and put it down. I had the wine tested. I had the cup tested. I’ve lain awake over it, boy. What’s it FOR?",
      replies: [
        { say: "It’s in case someone else wants it.", back: "Someone who? *She looks at the cup, and you see it land.* A whole mountain full of disciples, and every one of them would’ve died before he’d ask. So you just used to leave a bit, and go out of the room. *She reaches over and drinks it to the last drop, glaring at you over the brim.* It’s stone cold. It’s horrible. Don’t you ever stop.", later: "I’ve left you an inch, boy. In that one, there. It very nearly killed me." },
        { say: "Do I? I’d never noticed.", back: "You don’t KNOW? *She’s appalled. Then her shoulders start to go.* I had a scholar on it! He said that it stood for humility. There was a school in the east that took it as a threat. Fill that up. You’re going to do it again, and I’ll shout when it happens." },
        { say: "Watch me finish one, then.", back: "*She follows it all the way down, holding on to the table.* He’s done it. Look at that. Ten thousand years! *She turns the cup over on her palm. One drop runs out. She lets go a crow of joy that they must have heard in the tombs.* You LEFT some!" },
      ],
    },
    {
      id: "chiyue_v_enemy",
      ask: "What makes a good enemy?",
      line: "Manners. *She settles back to it.* Any fool can hate you. I had one who wrote to say that he’d be late for the battle, he’d got a cold. I sent him a ham. We’d go at it until they lit the lamps, and then he’d say, “Same time in the spring?” And then he died. Of a PLUM! I was so angry.",
      replies: [
        { say: "Do you miss him?", back: "Him? He burned down my house. Twice. *She’s smiling into her cup.* The second time, he got the cat out first. I went to the funeral, and he’d left orders for a dog at the gate, just to bite me. I stood there with it hanging off my skirt, and I thought, oh, you’ve remembered." },
        { say: "Who have you got these days?", back: "Nobody! That’s what comes of winning. There’s one on my left who’ll agree with whatever I say, and one on my right who agrees with HIM. *She prods a dumpling, very low about it.* I told them last night that the moon was a cheese. They’ve written it a hymn.", later: "They’ve got to the third verse of that cheese hymn, boy. It’s a good tune, that’s what’s so annoying." },
      ],
    },
    {
      id: "chiyue_v_onions",
      after: "chiyue_v_enemy",
      by: 1,
      ask: "What if I were your enemy?",
      line: "You? You’d be shocking at it. You’d stop halfway to ask if I’d got a coat. *But she’s put down the dumpling.* We’d want something worth having a row about. And none of your Heaven. Something that really MATTERS. ...Spring onions. You put them on everything. I’ve been biting my tongue for months.",
      replies: [
        { say: "Spring onions belong on everything.", back: "They do NOT! They repeat! They’re a GRASS, boy! You might as well get down and chew the lawn! *She’s up, with both fists on the table and her hair coming down, and you’ve seldom seen anyone so happy.* Well, go on! Say something back! Say something really unforgivable about soup!", later: "I’ve thought of what I ought to have said. About the onions. I was in the bath. Sit down, it’s in three parts." },
        { say: "Same time in the spring, then?", back: "*She doesn’t laugh. She looks at you, and then she holds out her hand across the table, very stiff and correct, and you shake on it.* You’re to write, if you’ve got a cold. *She’s forgotten to let go of the hand.* And no plums.", later: "Did you get my ham, enemy? It had a ribbon on. That was so as to put you off your guard." },
      ],
    },
    {
      id: "chiyue_v_dinner",
      ask: "How did people use to court you?",
      line: "Noisily. I’ve had a fleet. I’ve had a volcano, lit. There was a prince who brought me his brother’s head in a hatbox, and I’d to find somewhere to PUT it. *She tells them off on her rings.* Poems, boy, you couldn’t get in at the door for poems. And not one of them ever asked me what time I have my dinner.",
      replies: [
        { say: "What time do you have your dinner?", back: "*She’s got her mouth open to go on, and nothing comes out of it.* ...Six. *It’s a very small voice, for her.* It was always six, when I was... I’ve never... Six, boy. Or a bit after. If I’m let.", later: "It’s only just gone four. I’m not WAITING. I often sit here facing the door with my napkin on." },
        { say: "What did you do about the head?", back: "I wrote to his mother. She came for it herself, on a mule, and we got talking. Oh, she was a lovely woman. She stopped a month. *She cracks a nut in her fingers.* I’d have married HER. I told her so. She said that she’d think about it, and she took the hatbox." },
        { say: "I’m afraid I haven’t got a volcano.", back: "I should hope not! They smoke, and they want feeding. *She leans over and has a sniff at your sleeve.* You’ve got half a bun in there, though. You have! You got halfway through it, and you thought, she’d like that. Give it here. I’d like to see a volcano do THAT." },
      ],
    },
    {
      id: "chiyue_v_mouse",
      ask: "What’s that moving in your sleeve?",
      line: "WHO’s that. That’s Small Ming. *A grey nose comes out of her cuff, has a look at you, and goes in again.* He’s a mouse, boy, and he’s wanted in two kingdoms. He ate the Treaty of the Nine Rivers. It was the only copy! There was a price on his head. It was cheese, but still.",
      replies: [
        { say: "So you gave him asylum.", back: "He ASKED. He came up in a flour sack, and sat down in front of the throne, and washed his face. I’ve seen dukes do it worse. *She passes a crumb down behind her hand.* He’s in seat ninety-one. He won it fair, off Tu. Tu went up on a chair and he couldn’t be got down.", later: "Small Ming’s got a wife! Nobody knows where he met her. There’s nine of them now, boy, and they’ve eaten my speech for the eclipse." },
        { say: "And the two kingdoms?", back: "Well, neither of them could PROVE whose river it was! So they’d to share it. It’s been a hundred and fifty years, there’s been a bridge, there’s been weddings. *The cuff squeaks, and she bends down to it.* He says don’t mention it. He says it was rather dry." },
      ],
    },
    {
      id: "chiyue_v_ceiling",
      night: true,
      ask: "What were you staring at, last night?",
      line: "My ceiling. *She isn’t the least ashamed.* I’ve GOT one! Nobody ever told me! All those years I’d slept sitting up on that throne, boy, you don’t think to look. There’s clouds carved all over it. And just above your side there’s one that’s a duck.",
      replies: [
        { say: "It’s a cloud.", back: "It’s a DUCK. You’ll see it tonight. You’ve to get your head down just here, and shut one eye. *She pats the place on her arm where your head goes, quite absently, as though it was there.* It took me a good hour. You’d gone off by then. I told you all about it anyway.", later: "I’ve dug out the carver’s plans for that ceiling. It’s down as ‘Auspicious cloud, with beak.’ So you owe me something, boy. Tonight will do." },
        { say: "I’d thought you were staring at me.", back: "I’d DONE you. I did you first. I’d been all the way down, and I was halfway up again, and I had to stop and get my breath. *One crimson nail walks up your sleeve, in no hurry at all, and prods you in the chest.* It was the duck, or wake you. You’ve no idea how good I was." },
      ],
    },
  ],
  favours: [
    {
      id: "chiyue_vf_road",
      title: "Nine miles, on foot",
      glyph: "笠",
      ask: "Why have you got a bolster on your back?",
      asked: "She’s doing laps of the table. The bolster’s tied on with a curtain cord, and she’s leaning into it, and this is the fortieth time round. “I’ve never GONE anywhere,” says Chi Yue, somewhat out of breath. “I step off the edge, and I’m there. I’ve never been late in my life, boy. I’ve never come over a hill in the wet and seen a light.”\n\nShe goes by. You wait for her to come round again. “There’s an inn on the salt road. I’d like to WALK to it. I’d like to bang on the door, all over mud, and have a man put out his head and tell me that they’re full.” Off she goes. “You can’t do it in silks,” she calls back. “They kneel. You never saw anyone turned away by a man who was kneeling.”",
      answers: [
        { label: "“Go as a pedlar. What do you sell?”", tone: "neutral", reply: "“Needles,” she says instantly. “And thread. And a thing for getting stones out of hooves. I’d have a PATTER.” She tries it on the nearest exile, out of the side of her mouth, and he buys three needles that she hasn’t got, and thanks her. “Did you see that? He’d no idea that it was me!” He has served her for six thousand years. He’s standing there holding nothing at all, very carefully, between his finger and thumb." },
        { label: "“Go as yourself. Only muddier.”", tone: "righteous", reply: "“What, with my own name?” Nobody asks a traveller’s name, you tell her. They ask if you’ve wiped your feet. She does half a lap on that. “I could have a hat,” she says. “Down to HERE. I needn’t say that I wasn’t me. Not if I was asked.” She props herself against the soup tureen and hitches up the bolster. “I’d like to see a door from the front, boy, when I’m nothing to them. I want to see what sort of a face they’ve got on.”" },
        { label: "“A widow. With a sword and a past.”", tone: "demon", reply: "“Whose widow?” Nobody knows, you say. He was found in a well. “OH,” says Chi Yue. She sits down on the bolster. “He’d a brother. With a SCAR. And the family never liked it that I’d kept the sword.” She mustn’t say much, you tell her; she’s to stare out of the window whenever it thunders. She has a try at it. She’s so haunted that two wardens take their helmets off. “I don’t want to go overdoing it,” says the Matriarch." },
      ],
      needs: [
        { kind: "resource", key: "spirit_bamboo", qty: 14, use: "A hat as wide as a cartwheel" },
        { kind: "resource", key: "beast_hide", qty: 8, use: "A pack that creaks properly" },
        { kind: "dish", key: "millet_cakes", qty: 4, use: "You can’t take a banquet on a road" },
      ],
      bring: "Help her on with the pack",
      made: [
        "You’re to meet her at the third milestone, and no looking till you get there. It’s a grey morning, all pines and mist, and the road goes winding down through the middle of it.\n\nThere’s a woman standing at the turn. She’s in plain dark red, with charcoal sleeves bound tight to the wrist. There’s a big tan pack on her back, and a blanket rolled on top of it, and grey gauze hangs all round the brim of her hat like rain round a hill. She hasn’t a ring on. “Needles,” she says. “Thread. Best in the province, sir, my poor mother went blind.” You ask what the sword’s for. “Dogs,” says the pedlar, “and people who ask.” You’re six coppers down, and the owner of a great many needles, before the gauze begins to shake.",
        "You’re to meet her at the third milestone, and no looking till you get there. It’s a grey morning, all pines and mist, and the road goes winding down through the middle of it.\n\nThere’s a woman standing at the turn. She’s in plain dark red, with charcoal sleeves bound tight to the wrist, and one hand on an old sword out of habit. There’s a big tan pack on her back, and grey gauze hangs round the brim of her hat like rain round a hill. She hasn’t a ring on. “It’s HEAVY,” says Chi Yue. She sounds enchanted. “There was a cart, boy! He went straight by me! He never even looked, he got me all down one side!” She holds out her hem, so that you can see. “I thought I’d feel smaller,” she says, and she eases the straps, and has a look down the road.",
        "You’re to meet her at the third milestone, and no looking till you get there. It’s a grey morning, all pines and mist, and the road goes winding down through the middle of it.\n\nThere’s a woman standing at the turn. She’s in dark red and charcoal, with a pack on her back and a blanket roll, and grey gauze hangs round the brim of her hat like rain round a hill. She lets you come right up. She’s looking at the mountains. “It was a wet night,” she says at last, in a voice like a cellar door. “They never found the bucket.” And, by the purest luck, there’s thunder. She turns her head towards it, slowly, and her hand closes on the hilt of the sword. A carter who’s pulled up behind you gets down and gives her his lunch.",
      ],
      thanks: [
        { label: "Walk it with her. All nine miles.", tone: "righteous", reply: "She has a blister by the fourth milestone, and you’re shown it at the fifth, sixth and seventh. You come over the last hill in the dark, in the rain. There’s a light. She stands and looks at it until the water’s running off her hat. Then down she goes, and bangs, and a man in a nightcap puts his head out. “We’re full,” he says. “Are you?” says Chi Yue. “Are you REALLY?” You’re put in the hayloft. It’s pitch black, and you can hear her grinning.", later: "I’ve still got the blister! Look! I’ve told that little healer that she’s not to touch it." },
        { label: "Go on ahead, and be the innkeeper.", tone: "neutral", reply: "You’ve rented the man’s apron. It’s long after dark when somebody thumps on the door. You let her wait. You put your head out. “We’re full,” you say. There’s a silence under the hat. “I’ve walked NINE MILES,” says the traveller, in a voice that shakes with joy. Well, you suppose there’s a corner by the stove, if she’s not particular. “I’m not!” cries Chi Yue. “Boy, I’m not a BIT particular!” She wipes her feet four times before she’ll let herself come in." },
        { label: "Rob her at the first bend.", tone: "demon", reply: "You leap out of a bush with your scarf over your nose. “Your money!” you tell her. The traveller looks you up and down. “You’ve got your feet wrong,” she says, not unkindly, and then you’re in the ditch with your face in a primrose, and she’s going through your pockets. You can hear her from the road when you limp up to the inn that night. “SIX of them!” she’s telling the whole taproom. “With knives! There was one who wasn’t bad looking!” She buys you a bowl of soup. It’s your purse." },
      ],
      look: "travel",
    },
    {
      id: "chiyue_vf_boots",
      title: "The Steward’s boots",
      glyph: "靴",
      ask: "Why are you staring at the Steward’s feet?",
      asked: "“I’m NOT. Keep your voice down.” She pulls you in behind a barrel. Along the passage the Scarlet Vault Steward is going round his jars with a lamp. He taps one. He listens. And then, when he thinks that there’s nobody by, he shifts. Left foot. Right foot. Left.\n\n“He’s done that since the spring,” says Chi Yue. “He won’t sit. We’d a bet on it. And if I were to say, ‘How are your feet?’...” She doesn’t go on. There’s a law about that kind of thing up here, and she’s the one who made it. “Those boots are older than the sea,” she mutters. “You could read a letter through the soles. I was only thinking. If somebody got hold of them, one night. And they came back the same as ever. Only KINDER.”",
      answers: [
        { label: "“The same, down to the last scuff.”", tone: "righteous", reply: "“He’d know his own scuffs,” she agrees. So she draws them for you, on a napkin: the long one on the left heel, from a door; the burn, from the year that the wine caught fire; a small round dent in one toe, where she’d thrown a crown at somebody else. It takes three napkins, both boots, front and back. It’s only when you’re folding them up that you notice. She never once put her head round the barrel to look." },
        { label: "“Say a mouse got at the old ones.”", tone: "neutral", reply: "“There’s one who’d be believed,” says Chi Yue. “He’s got a record.” She lifts her sleeve to her mouth, and there’s a short, hushed conversation. The sleeve seems to be putting its side of things. “He’ll do it for a cheese,” she reports. “He’ll sit there and look ashamed. But he wants it understood that he’s never in his life stooped to footwear, and he’s thinking of his name.”" },
        { label: "“New boots for all. By law.”", tone: "demon", reply: "“ALL of them? To hide one pair?” Then he couldn’t ask why he’d been picked out, you say. Slowly a great light breaks over the Matriarch. “That’s nine hundred pairs,” she says. “There’s some with hooves. There’s one who’s a kind of a snake.” She’s got hold of a bit of chalk and she’s writing on the barrel. *BY ORDER. FEET.* “It’s a shocking waste,” she says, happily underlining it. “I’ve taken cities with less trouble. He’ll never suspect a thing.”" },
      ],
      needs: [
        { kind: "resource", key: "bat_leather", qty: 4, use: "It doesn’t creak. He’d notice a creak" },
        { kind: "resource", key: "fog_hare_fur", qty: 10, use: "Inside, where it won’t show" },
      ],
      bring: "Leave them outside his door",
      made: [
        "You do the soles. She does the scuffs, with a hot spoon, a nail and a crown, sitting on the cellar steps at midnight and breathing hard through her nose. By dawn they’re outside his door with their heels together.\n\nHe comes out. He puts in his left foot. He stops. You and she are in a barrel with the lid on, taking turns at the bung-hole. The Steward stands there for quite some time and looks at the scuffs, one after another, as you’d read a page. Then he picks up his lamp and goes along the whole length of the passage, jar by jar, and his feet don’t make a sound. He gets to the end, where it’s dark and there’s nobody by. He taps the last one. He listens to it. He doesn’t shift.",
        "By dawn they’re outside his door with their heels together. There are some shreds of the old leather scattered about, for show, and in the middle of it all sits a small grey mouse, looking as guilty as he knows how.\n\nThe Steward comes out in his socks. You and she are in a barrel with the lid on, taking turns at the bung-hole. “I see,” he says to the mouse. He puts in his left foot. He stands there. He puts in the right one, and goes up on his toes, very slightly, and comes down. Then he feels in his sleeve, and gets out a bit of cheese, a good bit; he seems to have had it by him. “The household is obliged to you,” says the Steward, and he bows. Chi Yue’s got her whole fist in her mouth.",
        "The law goes up at breakfast. By noon the entire Abyss is walking to and fro, admiring its feet. The one who’s a kind of a snake has been given a muff.\n\nThe Steward’s pair comes last, on a list, between *Stables* and *Sundries*. He signs for it. He puts in his left foot; and you see his face do nothing at all, as hard as it can. “They are the regular issue, Matriarch?” “Same as everybody’s!” says Chi Yue, a great deal too loudly. He looks along the ranks. There are nine hundred pairs of boots there, and they’re lined with sacking. He ought to know. He’s the one who had to order the sacking. “Just so,” says the Steward. He walks off, on fur, without a sound.",
      ],
      thanks: [
        { label: "Remark on the weather.", tone: "righteous", reply: "“It’s been close,” you say. “It has,” says Chi Yue. “For the time of year.” She’s got you by the arm, and you’ll have the marks of it for a week. The Steward goes past with a tray, as upright as a candle, on feet like a cat’s. He doesn’t turn his head. “I understand,” he says, to nobody, to the air in front of him, “that it is to be very mild underfoot.” She holds out until he’s round the corner." },
        { label: "“How long until he works it out?”", tone: "neutral", reply: "“He’d worked it out by the first step. He’s had nine thousand years of me, boy, he knows what I sound like when I’m being quiet.” She isn’t at all put out. That night there’s a jar by her plate that isn’t on the chart, with the wax cut ready. The Steward pours it. He looks straight ahead. “I cannot think how it came there, Matriarch,” he says. She can’t either. She says so. They’re both very firm about it." },
        { label: "“That puts you one up on him.”", tone: "demon", reply: "“It DOES!” She hadn’t seen it in that light. She walks about with her hands behind her back, gloating. “He’ll have to win it back. He won’t sleep.” And he can’t have. Next day she comes to find you, with an old red slipper held up in front of her by the heel. There was a hole in the toe. It’s been darned, in scarlet, so small that you’d want a glass to see it. “He’s been IN,” says Chi Yue. “While I was asleep! Oh, the DEVIL!” You’ve seldom heard such respect." },
      ],
    },
    {
      id: "chiyue_vf_swing",
      title: "A swing off the sky",
      glyph: "索",
      ask: "What are you doing with all that rope?",
      asked: "“Testing it.” One end’s round a crag that hangs out over the rim, and she’s pulling on the other with her heels dug in. It’s a good rope. It’s the crag that comes down. “That’s no use,” says Chi Yue, watching it go.\n\nShe sits on the edge of the sky with the rope in her lap. “There was a swing at home,” she says. “On the big ash tree. You’d all get a go, after work. But I’d the goats to bring down first, and by the time that I’d got there it’d be dark, and they’d all been called in.” She knocks her heels together, over nothing. “I used to have a go anyhow. You can get it moving by yourself. You’ve got to work your legs.” She winds the end of the rope round her thumb, and unwinds it. “It isn’t the same,” she says.",
      answers: [
        { label: "“Make the seat wide enough for two.”", tone: "righteous", reply: "“You’d never get two on. Not with your elbows.” But she’s measuring. She sits up hard against you, on the lip of the sky, and scratches a mark in the stone on either side with her nail. It isn’t very wide, for two people. “That’s a squash,” says Chi Yue. “You’d have to put your arm round.” She studies the marks for a bit longer. Then she rubs one of them out, and puts it a finger’s breadth further in." },
        { label: "“How high do you want to go?”", tone: "neutral", reply: "She points. It isn’t up at the tear; she’s never cared to give that the satisfaction. It’s straight out, where the red gets thin, and there’s a line of ordinary blue. “There’s a bit right at the top,” she says. “I’d hear them from the hill, all yelling their heads off, and then there’d be this bit where they stopped.” She shuts one eye and holds up a thumb to the moon. “I’d like to see over that,” says Chi Yue. “I’ve always wondered if it’s dusty.”" },
        { label: "“I’ll push. You’ll scream.”", tone: "demon", reply: "“I’ve never screamed in my LIFE! I’ve been struck by lightning! I’ve been sat on by a dragon!” Like a kettle, you tell her. She bets you a county that she won’t, and you shake on it, and she keeps hold of the hand. “You’d really shove?” she says. “You’d put your back into it? Only, they’re all so careful of me, boy. If I asked one of them, he’d do it as if I was soup.”" },
      ],
      needs: [
        { kind: "resource", key: "ravine_oak", qty: 3, use: "A seat that won’t give up" },
        { kind: "resource", key: "yak_wool", qty: 14, use: "Plaited, for ropes with some give" },
      ],
      bring: "Hang it from the crag",
      made: [
        "It’s hung from the biggest crag of them all, the one like a thumb, right out past the rim, on ropes as thick as your arm. There’s nothing under it but the world. “After you,” says Chi Yue. You both get on, somehow. It’s a squash. There’s a good deal of hip to it, and your arm has had to go round, for want of anywhere else.\n\nNeither of you can reach the ground to push off. There isn’t any ground. So you sit there, going a little to and fro in the wind, with four feet in a row over the Nine Provinces. “It’ll get going in a minute,” she says. She’s put her head down on your shoulder, to be out of the way of the rope. After a time the warden who was told to stand by asks if he should give you a push. “Don’t you DARE,” says the Matriarch.",
        "It’s hung from the biggest crag of them all, the one like a thumb, right out past the rim. She kicks her shoes off. “Higher,” she says, before you’ve so much as touched her.\n\nYou push until your shoulders burn. Out she goes over the edge of the sky with her silks snapping, and back, and out again, a bit further into the blue each time, and roaring like a bull. And then there’s one where she stops. She’s right at the top. For as long as you could hold your breath, she’s just there, lying back on nothing, against the moon, with her hair standing out all round her head, and not a sound. Then down she comes. She goes past you with her eyes as round as plates. “WELL?” you shout. “IS IT DUSTY?” “FILTHY!” yells Chi Yue. “AGAIN!”",
        "It’s hung from the biggest crag of them all, the one like a thumb, right out past the rim. You take a run at it. You put both hands in the small of her back, and you shove as you’ve never shoved anything, city gates included, and the Matriarch of the Crimson Eclipse goes off the edge of the sky like a cork.\n\nShe screams. It goes up, and up, and it’s got a wobble in it, and it’s EXACTLY like a kettle. Swords come out all over the Abyss. A long way below some monks start ringing a bell. Then it turns round, out there, and comes back at you, and it’s got words in it now: “THAT’S A WAR CRY, BOY, THAT ISN’T, THAT DOESN’T COUNT, DON’T YOU DARE, DON’T YOU...” You step to one side. You wait for her. You shove again.",
      ],
      thanks: [
        { label: "Keep on pushing until it’s dark.", tone: "righteous", reply: "It doesn’t get dark, up here. It only goes a deeper red. Your arms went some time ago. The exiles have crept up in ones and twos, and they’re sitting about on the rocks with their chins on their fists. She doesn’t shout now. She just goes out, and comes back, with her head tipped back and her toes pointed. “They’ll all have been called in, I suppose,” she says once, as she passes. “Hours ago,” you say. “You’ve got it to yourself.” And you give her another." },
        { label: "“Right. My turn.”", tone: "neutral", reply: "“You’ve had ten thousand years to...” But she gets off. She tucks your cloak in at the back, so that it won’t catch. Then she pushes you, with one finger. The whole of the Nine Provinces goes by underneath, quite quickly, twice. When you can see again she’s got hold of both the ropes, and she’s peering anxiously into your face. “Was that too much?” says Chi Yue. “I’ve got a smaller finger.”", later: "Have your eyebrows settled down? I’ve been practising that push, boy, on a sack of flour. It’s only gone missing the once." },
        { label: "“A walnut a go! Form a line!”", tone: "demon", reply: "There’s a queue before you’ve shut your mouth. They’re very dignified about it. Warlords take off their helmets and give them to a friend to hold. Marshal Tu goes out over the void sitting at attention, and comes back sitting at attention, and gets out another walnut. Somebody’s sick, and goes round to the end again. Chi Yue does all the pushing, with her sleeves up, bellowing. “Thousands of years,” she says to you, wiping her face on your shoulder, “they’ve been up here for THOUSANDS of years. Why did nobody SAY?”" },
      ],
    },
  ],
  enough: [
    "I’ve told you everything I know, boy, and a good bit that I don’t. Come on, let’s go and be a nuisance somewhere.",
    "No more questions. My jaw aches. Deal the cards, or feed me, or let’s break something that belongs to somebody else.",
    "I’ve run dry! Me! They’ll want to put up a plaque. Stop here anyhow, I like the noise you make when you’re not talking.",
  ],
  bye: [
    "Go on, then. Mind the edge. It’s further than it looks.",
    "Off you go, before I hide your boots.",
    "Come back hungry. I can’t do anything with a full man.",
    "I shan’t watch you go. I’ll just be stood here, looking that way.",
  ],
};
