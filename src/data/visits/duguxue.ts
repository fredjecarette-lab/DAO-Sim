import type { VisitWords } from "./types";

// Dugu Xue when you go to her: she has never got used to somebody turning up who doesn’t want a fight, and she likes it far too much.
const YARD = { art: "halls/martial_arena_3", name: "The yard behind the Arena" };
const TOWER = { art: "halls/scripture_tower_3", name: "The back of the library" };

export const VISIT_DUGUXUE: VisitWords = {
  id: "duguxue",
  home: YARD,
  hello: {
    morning: [
      "You’re late! It’s been light for AGES. I’ve had two breakfasts. One was yours.",
      "Stand there. Don’t move. *She walks all round you.* Good. Nobody’s hit you yet. I’m first.",
      "You’ve got soap in your ear. I like it. It’s like you’ve been in a very small battle.",
    ],
    day: [
      "I heard your boots. I know your boots. I’ve told them they’re allowed.",
      "HA! Is it a fight? No? Is it LUNCH?",
      "Oh, it’s you. *She puts the axe down.* It’s YOU. Sit on that. It’s mostly a chair.",
      "Good. I was bored. I’d started being polite to people.",
    ],
    night: [
      "Shh. *It can be heard in the next yard.* They’re asleep. I’m being quiet. This is me being quiet.",
      "I knew you’d come. I didn’t. I left the gate open in case. Shut it behind you.",
      "Can’t sleep? Me neither. HA! That’s two of us. That’s nearly a party.",
    ],
  },
  back: ["You came BACK? What did I do? Do I do it again?", "That was quick. Did somebody die? No? You just WANTED to? ...Huh."],
  scenes: [
    {
      id: "duguxue_vs_railing",
      place: YARD,
      hour: "day",
      find: "You see the boots first. They’re planted at the top of the Arena steps, wide apart, in a very good stance. The rest of her is bent over in front of them, and her head has gone through the stone railing. It’s on the other side, looking out over the yard. “Morning,” says Dugu Xue’s voice, with great coolness. “I’m keeping watch.” You remark that it’s a low sort of place to do it from. “You can see more.” There’s a pause. A pigeon walks up to her, has a look, and goes away again. “It went IN all right,” says Dugu Xue.",
      answers: [
        {
          label: "Send for butter. Keep her company.",
          tone: "righteous",
          reply: "It’s for a bet, it comes out. Nobody had actually bet her. She’d just been going past, and it had LOOKED at her. You sit down with your back against the next post, so that you’re both facing the same way, and you tell her what’s going on in the yard behind her, as she can only see the half. She wants all of it. By the time the butter comes she has forgotten to be stuck. “Don’t STOP,” she says, with a pound of it behind her ears. “Who’s the cook’s boy looking at? Is it the tall one?”",
          later: "There’s a sign on that railing now. ‘Too small for heads.’ Somebody has written underneath, ‘Says who?’ That wasn’t me. I’ve got a DIFFERENT pen.",
        },
        {
          label: "Put your own head through beside hers.",
          tone: "neutral",
          reply: "She turns as far as she can, which is about an inch, and there you are. “What did you do THAT for?” “You said you can see more.” You can, too. You both look at it. “That’s the pigeon,” says Dugu Xue. Then she begins to laugh, and she’s got nowhere to put it. The whole railing hums. It’s Tie Shan who finds you, somewhere about noon. He considers it from the front. He considers it from the back. “Both?” he says, and he goes off to look for a chisel, and he isn’t in any hurry.",
          later: "Tie Shan wants to know if we’re doing the well next. I said, I’d have to ask you.",
        },
        {
          label: "Call the whole Arena out to salute.",
          tone: "demon",
          reply: "“You WOULDN’T,” says Dugu Xue. A hundred and forty disciples fall in below her, eyes front. She can’t go anywhere. So she inspects them. She does it from there, upside down, through a railing, in a voice to strip paint. “You, belt! You, chin UP! No, higher, I can see it from underneath!” There’s never been such an inspection. Nobody dares to smile until the last rank has marched off. Then there’s one crack, one flying lump of stone, and she’s standing beside you with a piece of the balustrade round her neck like a ruff. “Run,” she says.",
          later: "I kept the ruff. The stone one. I wear it when I’m marking their footwork. They’ve never been so good.",
        },
      ],
    },
    {
      id: "duguxue_vs_baby",
      place: YARD,
      find: "Dugu Xue is standing in the exact middle of the yard. She isn’t moving, and that alone would have brought you over. She’s got both her arms out stiffly before her, and across them, in a yellow blanket, there’s a baby. “Take it,” she says, with only the corner of her mouth. You step forward. “No! DON’T. It’s asleep. You’ll set it off.” There’s sweat on her upper lip. “A woman gave me it. She said, ‘Hold this a minute, dear.’ I’ve been here since the gong.” Her eyes slide down to it, and up to you. “It’s got hold of my THUMB, Sovereign.”",
      answers: [
        {
          label: "Bend her elbows. Show her the head goes here.",
          tone: "righteous",
          reply: "She lets you move her about as if she were made of wet clay. An elbow goes in, a shoulder comes down. The baby sighs, and slides the last inch, and fits. “Oh,” says Dugu Xue. She stands looking at the top of its head. “It’s HOT,” she whispers. It’s a real whisper, the first you’ve ever known her manage; you can hardly hear it. “It’s like a loaf.” When the mother comes flying round the corner with her shopping and a hundred apologies, she’s told to go and have a sit-down. She’s told it as an order.",
          later: "I went to see the loaf. It’s got a TOOTH. One, at the front. It bit me with it. I’m so proud that I had to go and tell a wall.",
        },
        {
          label: "“What’s your plan, Captain?”",
          tone: "neutral",
          reply: "“Don’t drop it. That’s the plan. I haven’t got a second one.” You ask if it has made any demands. “It dribbled.” And has she tried talking to it? She looks at you in alarm, and then down. “I’m Dugu Xue,” she tells it. “I’m the last one of my, I’ve got a, I’m very good at...” She stops. It’s dawning on her that it doesn’t mind. The thumb’s being gripped by the whole of a very small fist. “It’s got a good hold,” she says, hoarsely. “See that? That’s not a beginner’s hold.”",
        },
        {
          label: "“Carry on.” Walk away.",
          tone: "demon",
          reply: "“Sovereign,” she says. You keep going. “SOVEREIGN!” It’s the loudest thing you have ever heard done under somebody’s breath. You go as far as the corner, and look round it. For a while there’s nobody in that yard but her and it. She takes one step. It doesn’t explode. She takes another; and then, very slowly, with her knees bent, as if she were crossing a river on ice, the terror of the Ashen Wastes starts walking a baby up and down. She’s humming something. She sees you. “I’ll KILL you,” says Dugu Xue, to the same tune.",
          later: "I haven’t forgotten about the baby. I’m going to get you back. I don’t know how yet. It’ll be SMALL, and somebody’ll put it in your arms, and you won’t know what to do.",
        },
      ],
    },
    {
      id: "duguxue_vs_novel",
      place: TOWER,
      hour: "night",
      find: "There’s a candle burning at the back of the Scripture Tower, where the librarians keep the things that they don’t approve of. “TELL him!” somebody is shouting. “He’s right THERE, you stupid woman!” You go round the last shelf with some caution. Dugu Xue’s sitting on the floor with her boots up the wall. She has a small fat book open in front of her, at sword’s length, and three more stuck in her belt. The spine says *The Jade Hairpin, Volume Nine.* She sees you. She tries to put it under her cloak, and it won’t go. “It’s about TACTICS,” says Dugu Xue.",
      answers: [
        {
          label: "Sit down. Offer to read it out.",
          tone: "righteous",
          reply: "“You’d do the voices?” she says at once. You do the voices. You do Miss Plum Shadow, who’s an idiot, and Captain Lu, who’s another, and there’s a wicked aunt. She has her elbow on your knee, to see the pictures. She won’t have you stop at the ends of chapters. Along about three he picks up the hairpin in the snow; and he knows, and he puts it in his sleeve, and he doesn’t SAY; and there’s no sound from beside you at all. You look down. She has got your sleeve in her fist. “Read slower,” says Dugu Xue. “There’s only eleven pages.”",
          later: "I started volume ten without you. I had to stop! It’s all just words when I do it. Nobody’s got a voice.",
        },
        {
          label: "“What’s she done now?”",
          tone: "neutral",
          reply: "It all comes out. He’d thought that she’d thought that he was going to marry the cousin. “And she HEARD him say he wasn’t. She was behind the screen! And then she goes home, and she WASHES HER HAIR.” She’s up, she’s acting it, she’s being the screen. “In nine books, Sovereign, nobody’s said one thing straight out! I’d have had it done by page four. I’d go in and I’d say, ‘You. I like you. Eat this.’” Then she stops where she is, with one arm still up, being a door. She looks as if she had trodden on something. “Do people know,” she asks, “when I do that?”",
          later: "I brought you a pie. *She puts it down in front of you, hard, and she looks at you, and she waits.* ...Volume nine, Sovereign. Page four. THINK.",
        },
        {
          label: "Turn to the end of the last volume.",
          tone: "demon",
          reply: "You’ve only got the cover open when she hits you. You go over backwards into Comparative Statutes. She’s kneeling on your chest with one hand flat over your mouth and the other over the book. “You’d LOOK?” says Dugu Xue. She’s truly shocked. “You’d just LOOK at the end? While they’re still standing there in the snow?” There’s dust coming down on the pair of you like flour. Slowly she takes her hand off. “All right,” she says, very low. “Is it good? No! Don’t. Is it, though? Don’t tell me. Blink once.”",
        },
      ],
    },
    {
      id: "duguxue_vs_granny",
      place: YARD,
      hour: "day",
      find: "“I’m not here,” says the roof beam. You look up. Dugu Xue is lying along it on her stomach, with her sword in her teeth. She takes that out. “There’s an old woman,” she hisses, “with a CHEESE. She’s been here three days running. I got her goats out of a gully, that’s all I did, and she wants to say thank you. I said, ‘It’s nothing.’ And her chin went.” She demonstrates it, horribly. “She’s going to CRY at me, Sovereign. What do you do? Where do you LOOK?” There’s a slow little tapping coming along the passage. It’s a stick. She puts the sword back in her teeth.",
      answers: [
        {
          label: "Hold up your hand. “We’ll go together.”",
          tone: "righteous",
          reply: "She comes down as if into cold water. She has your hand behind her back, where it can’t be seen, and she’s breaking it. The old woman’s about as high as her belt. She doesn’t say a single thing. She only reaches up, and pats Dugu Xue’s cheek, on the side with the scar, as you’d pat a goat that has come home. Then she gives her the cheese. She’s gone before anyone has thought of a word. “Was that IT?” says Dugu Xue, after some time. “That was easy. I could do that.” She hasn’t let go of you, and she’s dripping steadily on to the cheese.",
          later: "We’ve finished her cheese. I took the cloth back, I washed it and everything. She’s called Auntie Fan. She made me sit down, Sovereign. I had to have a CUSHION.",
        },
        {
          label: "“What do the goats say about it?”",
          tone: "neutral",
          reply: "“Nothing! They’re good about it. They just walked off.” She puts her chin on the beam, brooding. “I like goats.” The tapping has stopped. An old voice says, mildly, from the doorway, that Snowball had kids on Tuesday, two of them, and she’d never have had them in that gully. There’s a silence overhead. “Two?” says the beam. “What are they like?” It seems that there’s one with a black sock. Before you’ve heard all about the sock she’s hanging down by her knees to listen, and the old woman’s feeding her cheese, off a knife, the right way up.",
        },
        {
          label: "“That’s an order. Stand there and be thanked.”",
          tone: "demon",
          reply: "She lands like a dropped anvil. “ORDER,” she repeats, breathing through her nose. She stands to attention, eyes front. The old woman tells her about the goats, by name. She tells her about her husband, who’d raised them. It goes on for a quarter of an hour, and there are tears, and not a muscle moves in that whole tall black figure but the ears, which are scarlet. “You’re welcome,” says Dugu Xue to the opposite wall, at the end, in a dreadful croak. Then the door shuts. “That was WORSE THAN THE MARSH,” she tells you. She thinks. “Has she got any more goats?”",
          later: "I’ve been thanked again! By a carter! I looked right at him. I only held on to the wall a BIT.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "duguxue_v_turtle",
      ask: "Did you ever run away from anything?",
      line: "A spelling lesson. *No shame at all.* I was fourteen. Somebody thought I’d better go to school, so I went, for a morning. You know how you write “turtle”? Eighteen strokes! EIGHTEEN! It’s got legs, it’s got a sort of a window. I went out through theirs.",
      replies: [
        { say: "Nobody ever needs to write “turtle”.", back: "THANK you! That’s what I said! How much trouble would you have to be in, with a turtle, to write to somebody about it? “Help. Turtle.” They’d be here by the time you’d done the legs.", later: "I saw a turtle on the road, Sovereign. A real one. He’d about nine strokes in him, at the most. Somebody’s been showing off." },
        { say: "Write it for me now.", back: "Now? Here? *She breaks the stick she’s holding, by accident, and picks up a longer one.* Don’t watch. No, watch. Watch from over there. I’ve not looked it in the face for sixteen years." },
      ],
    },
    {
      id: "duguxue_v_turtle2",
      after: "duguxue_v_turtle",
      by: 1,
      ask: "How’s the turtle coming along?",
      line: "Come and see. *It’s scratched in the dirt, and it’s as long as a horse.* That’s him. I did it at dawn, so there’d be nobody. I got to eleven, and I didn’t know what came next. So I did him a hat. And then I REMEMBERED, and there’s the seven more, all up the side. He’s twenty-one strokes now. He’s magnificent.",
      replies: [
        { say: "He’s better than the real one.", back: "He’s got a HAT. *She squats and blows the dust off his window, very delicately, for her.* It wasn’t so bad. You just go at it from the other end. I should’ve looked at his feet. It’s always feet.", later: "It rained on my turtle. So I did him again. I didn’t even have to think. By the Tomb, I can SPELL." },
        { say: "Now write your own name.", back: "That’s only... *She stops. She puts the stick down, and picks it up.* I always do that fast. I never look. *She does it small, next to the turtle, slowly, as if it belonged to somebody she might like.* There’s snow in it. Did you know that? That bit, on the top. That’s snow." },
      ],
    },
    {
      id: "duguxue_v_joke",
      ask: "Go on. Tell me a joke.",
      line: "Right. RIGHT. There’s a monk. And there’s a tiger, and he’s got a pie. The monk’s got it. No. It’s the tiger’s pie. And the tiger says... wait. There was a bridge. *She’s already laughing so much that she’s got to lean on something.* It’s so good at the END, Sovereign!",
      replies: [
        { say: "What does the tiger say?", back: "I can’t REMEMBER! *She slides down the wall.* It’s only one word! Gong told me it when I was twelve, and I fell off a roof! I’ve had half of it in my head for eighteen years, and it’s still the funniest thing I know.", later: "“Pickles”! No. That’s not it. I woke up, and I was sure that it was “pickles”." },
        { say: "Start again, with the pie.", back: "The PIE. Yes. All right. It’s a very hot pie. *She holds it. You can see the steam.* And he’s got to get it over the bridge, and he hasn’t got any... No, it’s gone. But you were just standing there with your face all ready! I’d tell you a hundred, for that face. I don’t know a hundred. I know half." },
      ],
    },
    {
      id: "duguxue_v_joke2",
      after: "duguxue_v_joke",
      ask: "Did you ever find the end of that joke?",
      line: "I wrote to Gong. He’s seventy, he’s got a pickle stall. I said, “What did the tiger say?” It’s come. *She has it in her glove. It’s been unfolded a great many times.* He says that there wasn’t an end. I’d stopped laughing that winter, and he’d just gone on putting things in till I did. A monk, a tiger, a pie.",
      replies: [
        { say: "And you fell off the roof.", back: "I fell off the ROOF. *She’s grinning, and she’s got her wrist jammed hard under her nose.* He made it UP. That horrible old man. One eye, no teeth, and he sat there and he went, “And there’s, er. A bridge.” I’m going to buy ALL his pickles.", later: "There’s forty jars of pickles under my bed. Take one. Take SIX. They’re awful." },
        { say: "Then we can finish it.", back: "We can... *That has never crossed her mind.* What’d YOU have him say? The tiger. No, wait! Don’t. Let’s not. *She folds it up and shoves it back in her glove.* It’s been going for eighteen years. Let’s just put something in. There’s a monk, and a tiger, and a pie, and there’s a man on the bridge with soap in his ear." },
      ],
    },
    {
      id: "duguxue_v_beautiful",
      ask: "What do you think is beautiful?",
      line: "Old men getting out of chairs. *No hesitation.* Have you ever WATCHED? It’s four moves. Hand, hand, rock, up. He’s cut out everything he doesn’t need. There’s one down at the ferry, I could look at him all day. There’s not a swordsman alive that’s as good as that.",
      replies: [
        { say: "Does he know you’re watching?", back: "He does it slower now. He puts a bit of WRIST in. *She shows you. It’s an old man to the life, vain as a cat.* His wife came out and told me to stop, he’d been up and down eleven times, and he’d not had his dinner.", later: "I watched you get up from that table yesterday. Hand, then you forgot, then you rocked, then you’d left your cup. It was AWFUL. I nearly cheered." },
        { say: "Anything a bit younger?", back: "You. Reading. *She says it as if you’d asked her the time.* Your mouth goes, and you don’t know, and then you get to a bit you like, and you stop, and you put your thumb on it. So it won’t get away. ...What? You ASKED!", later: "You did the thumb! Just now! With that letter! I’ve been waiting since the new moon to see the thumb." },
      ],
    },
    {
      id: "duguxue_v_stance",
      ask: "What’s wrong with my stance? Truthfully.",
      line: "Nothing in front. *She goes round behind you.* It’s here. You leave room. You stand like you’ve got people at your back, a lot of them, close. And you’re listening for them. You’d never notice. I only noticed because there’s nobody there.",
      replies: [
        { say: "There used to be.", back: "*She doesn’t say anything. She’s good at that, it turns out. You feel her back come up against yours, hard, from the shoulders to the heels.* There. It’s full. Now stand. *You do, and it’s quite different.* HA. Told you. It wasn’t your feet at all.", later: "You left room again, coming through that gate. I saw. So I came and stood in it. That’s all. I’m not doing anything." },
        { say: "Can it be mended?", back: "Why? It’s not broken. It’s just got a hole in it the shape of something. I’ve got one. You don’t FILL them. *She raps you between the shoulders with her knuckles, twice, like a door.* You put somebody mean in there with a sword. I’m free on Tuesdays. I’m free." },
      ],
    },
    {
      id: "duguxue_v_beatme",
      ask: "What’ll you do when you finally beat me?",
      line: "SHOUT. They’ll hear it in the sea. And I’ll get my foot on your chest, and I’ll have one of those paintings done. *She’s got as far as the pose. Then the foot comes down off the bench.* And then I’d get up next morning. And I’d... huh. What would I do next morning?",
      replies: [
        { say: "I’d want a rematch.", back: "You’d WANT... of course you would! You’d be furious! You’d be up at dawn, with your hair on end! *The relief’s so enormous that she’s hit you, quite hard, on the arm.* And I’d let you win. No! I wouldn’t! HA! It just goes on, doesn’t it? It’s round! Nobody told me it was round!", later: "I beat you last night. In a dream. I put my foot on you and everything. And you said, “Again?” It was the best bit." },
        { say: "You’d be unbearable.", back: "I’d be DISGUSTING. I’d wear a sash. I’d come into rooms and just stand there. *She tries it: she comes into the yard again, by the gate, and stands there.* You’d have to say, “Good morning, Champion.” Say it. Go on, say it now, and I’ll see if it’s worth the bother." },
      ],
    },
    {
      id: "duguxue_v_sash",
      after: "duguxue_v_beatme",
      by: 1,
      ask: "Good morning, Champion.",
      line: "*She was carrying two buckets. She isn’t now.* You can’t just SAY it! I’d got a whole... I was going to be leaning on something! *There’s water going everywhere, and she’s crimson to the collarbones.* Say it again. No. It’s horrible. It goes right down my back. Is that what it’s like? Do people LIKE that?",
      replies: [
        { say: "Good morning, Champion.", back: "STOP it. *She has backed into the wash-house. The door’s shut. After a bit it opens by an inch.* ...Were there going to be any more of those? Only I’m in here now. I’m not busy.", later: "Morning. *She’s leaning on something. She has plainly been leaning on it for some time.* ...Well? I’ve got the DOOR all ready." },
        { say: "Shall I keep it till you’ve earned it?", back: "Yes! YES. Keep it. Put it in a box. *She’s wringing out her sleeves, she can’t stop grinning.* Don’t you go giving that to anybody. I know where it is now. I’ve SEEN it. By the Tomb, I’m going to train so hard." },
      ],
    },
    {
      id: "duguxue_v_oyster",
      ask: "Does your smith ever really shout at you?",
      line: "Once. I’d opened an oyster with it. *She lowers her voice, which brings it to a bellow.* She’d folded that sword for nine weeks. And she came round the corner, and I’d got the point in a shell, and I said, “It’s ever so good at this.” She didn’t say a word. She went out to the yard and kicked a cart.",
      replies: [
        { say: "How did you make it up to her?", back: "I ate the oyster. Well, it was OPEN. Then I went back in, and I held the sword out flat, and I said sorry to IT. In front of her. I meant it, too, it’d gone all sulky. She said, “Bless you, it’s laughing, you fool.” I didn’t know they could.", later: "I made toast. On the end of... never mind what on the end of. You never saw me. You can’t smell anything." },
        { say: "Was it a good oyster?", back: "It was the best I ever had in my LIFE. *Wistfully.* It had been up a mountain on a donkey for six days. I was ill as a dog. She sat up with me, and she kept on saying, “Serves you right.” She held my hair. She kept saying it all night." },
      ],
    },
    {
      id: "duguxue_v_tooth",
      ask: "What’s that you’ve got in your fist?",
      line: "It’s a tooth. *She opens her hand very carefully. It’s tiny.* One of my lot. It came out in her apple, and she walked straight across the yard and gave me it. Said, would I look after it. I’ve had teeth before, Sovereign. I’ve got them on my BOOTS. Nobody ever GAVE me one.",
      replies: [
        { say: "Where will you keep it?", back: "I tried the sword-hilt, but it rattles. I tried a box. It looked lonely. *She’s closed up her fist again.* So I’m just holding it. I did the whole of second drill left-handed. They all thought it was a new form. They’re out there practising it.", later: "It’s in with Yan Ming’s good rivets. In the velvet. She made room and never asked. I go and look at it." },
        { say: "You’re meant to give her something for it.", back: "Am I? What? Nobody SAID! *She pats herself all over, in rising horror: knife, whetstone, string, knife.* What’s a tooth WORTH? I can’t give her a knife for it, can I? Can I? A small one?", later: "I gave her a plum. For the tooth. She thought about it, and she said it was fair. She drives a hard bargain. She’s going to be terrifying." },
      ],
    },
    {
      id: "duguxue_v_word",
      ask: "Is there a word you can’t stand?",
      line: "“Careful.” *She says it as if she had bitten a pip.* People see me coming with a tray. “Careful, Dugu Xue!” I once caught a falling man in one hand and his soup in the other. And I go to pick up a cup, and there’s nine people breathing in.",
      replies: [
        { say: "Here. Hold my best cup.", back: "That’s thin. That’s that Jade Capital one, you can see the LIGHT in it. *She has it in the flat of her palm like a bird.* You’re not breathing in. *She checks. She leans right over to look at your chest.* You’re just... You’ve gone back to your letter! *She stands there holding it till the tea’s stone cold.*", later: "Give me something thin to hold. Go on. I’ve been good all week. I’ve only broken things that were asking for it." },
        { say: "What would you like instead?", back: "“Mind out, everybody ELSE.” *She’s thought about it before, you can tell.* Or just nothing. Yan Ming does nothing. She chucks it to me. A lamp, once. It was LIT. That’s how you know somebody likes you." },
      ],
    },
  ],
  favours: [
    {
      id: "duguxue_vf_lotus",
      title: "The duel at the pond",
      glyph: "扇",
      ask: "Who’s been writing to you on scented paper?",
      asked: "“It’s a CHALLENGE,” says Dugu Xue. She has it pinned to the post with a dagger. You read round the blade. *Lady Cen requests the pleasure of Miss Dugu’s company at the Willow Water, at noon, to view the lotus. Kindly bring a fan.*\n\n“Kindly bring a FAN,” says Dugu Xue. “That’s cold. That’s really cold. What’s it got in it? Needles?” She has drawn out the ground in the dust: a pond, a sort of wooden walk with no wall, nine ladies marked with crosses. “It’s all over WATER. She’s picked it on purpose, she knows I can’t swim. And look at this.” Her thumb’s on the last line. *Light dress.* “No armour! She wants me in a frock.” She breathes hard. “I’ve got to go, Sovereign. I’ve been called out. I haven’t got a frock.”",
      answers: [
        { label: "“Xue. I think she just likes you.”", tone: "righteous", reply: "“Likes me,” says Dugu Xue, blankly. She goes back to the paper, and reads it, following with the tip of a throwing knife. She comes to *pleasure*, and stops. “I shouted at her carriage,” she says. “It was going to go over a toad. She put her head out, and she LAUGHED.” She’s quiet. “What do you do, then? At one of those? If nobody’s going to die?” You look at lotuses, you tell her. “And then what?” says Dugu Xue; and she’s much more frightened than she was before." },
        { label: "“I’ll teach you to use a fan.”", tone: "neutral", reply: "You pick up the lid of a rice pot. Low, for *good day.* Over the mouth, for *I’m laughing at you.* Shut, on the wrist: *no.* She has it in a moment, she has them all, and she starts putting them together. “Low, wrist, turn, SNAP,” mutters Dugu Xue, sweeping down the yard behind a pot lid. She’s gone very light on her feet. “It’s a language! They’ve been standing about at parties SHOUTING at each other! And I just thought they were hot!”" },
        { label: "“Then win it. Be the best-dressed there.”", tone: "demon", reply: "“You can WIN?” The whole thing’s turned over in front of her eyes, and there’s a fight on the other side of it. She starts to pace. “What are they in? Pale stuff. Pink. They’ll all be in PINK.” She smacks her fist into her hand. “I’ll have red. I’ll have black under it. I’ll have it so when the wind gets up it all goes...” She does it with both arms, and takes a lamp off its hook. “They’ll fall in the POND,” breathes Dugu Xue." },
      ],
      needs: [
        { kind: "resource", key: "flame_lily", qty: 14, use: "Red. It mustn’t run if she falls in" },
        { kind: "resource", key: "spirit_bamboo", qty: 6, use: "A fan’s ribs. She’s snapped four" },
        { kind: "resource", key: "lotus_seedpod", qty: 5, use: "For the hostess, so nobody has to lean out" },
      ],
      bring: "Walk her to the water",
      made: [
        "You wait where the wooden walk begins. It’s a red silk, thin as breath, black at the bosom and the hem, with big sleeves slipping off her elbows; her hair’s all down. She’s holding a round white fan with pink blossoms on it, by the wrong end. She looks at the pond. The pond’s got lilies on it, and it goes a long way down.\n\n“It’s full of WATER,” says Dugu Xue, out of the side of her mouth. But a little round woman in green has seen her, and is hurrying along the boards with both of her hands out. “You came!” cries Lady Cen. “Oh, I AM glad. I don’t know a soul here, they’re all so dreadfully polite. Is that the voice? Do say something!” Dugu Xue looks back at you. Her mouth’s open. The wind’s got into all that red. “HELLO,” she says; and half a dozen herons get up.",
        "You wait where the wooden walk begins. It’s a red silk, thin as breath, black at the bosom and the hem, with big sleeves slipping off her elbows; her hair’s all down. She has a round white fan with pink blossoms on it, and she’s got it as you’d hold a thing you had practised with until your fingers bled.\n\nNine ladies turn round. Somebody’s fan goes up to somebody’s mouth. Dugu Xue’s comes across, low, unhurried, turns over on the wrist, and shuts. There’s a gasp. A very old lady at the back starts to laugh. “My dears,” she says, “do you know what she’s just CALLED us?” And then she’s made room on the bench. When you leave they’re all in a ring, and Dugu Xue’s in the middle, showing them one that you never taught her. It seems to have an elbow in it.",
        "You wait where the wooden walk begins. It’s a red silk, thin as breath, black at the bosom and the hem, with big sleeves slipping off her elbows; her hair’s all down. She has a round white fan with pink blossoms on it. She stands there at the end of the boards, over the water, among the lotuses, with her chin down. She’s waiting for the wind.\n\nIt comes. It takes the whole of that skirt and lays it out sideways like a flag. Along the rail nine ladies in pale pink stop talking. One of them does actually drop her cake in the pond. “HA!” says Dugu Xue. She’s been told not to. She comes stalking down the boards, blazing like a kitchen fire, straight past the lot of them, up to a little round woman in green, and sticks out a fistful of seed-pods. “I WON,” she tells her. “Didn’t I? Is there tea?”",
      ],
      thanks: [
        { label: "“How was it? All of it.”", tone: "righteous", reply: "“We looked at lotuses,” says Dugu Xue. She’s sitting on your steps, in all that silk, with her knees apart and her shoes in her hand. “They don’t DO anything. You just look. And somebody pours. And she says, ‘You’ll come on the ninth?’ As if I’d, as if it was just...” She’s got the fan across her lap, and she’s running one finger round and round the edge. “I didn’t fall in,” she says. “I forgot about it, Sovereign. The water. I forgot it was THERE.”" },
        { label: "Fan open, low. Then up. Then hold.", tone: "neutral", reply: "She goes perfectly still. You did teach her that one, but as a warning. *There’s somebody here I’d like to see alone.* “You’ve got that wrong,” says Dugu Xue. “That’s a RUDE one.” You do it again. The colour goes up from the black silk to the roots of her hair, and she grabs for her own fan and gets it upside down, and gives you back one short, snapped, furious word in it. You’ll have to look that up. She’s taken hold of your belt, so perhaps you needn’t." },
        { label: "“You never wear that to fight me.”", tone: "demon", reply: "She looks down at herself. She looks at you, and where you’re looking. You can see it arriving, slow and huge, like sunrise on the wrong side of a hill. “You’d drop your guard,” she says. “You’re dropping it NOW.” She comes one step nearer, and the skirt gets there first. “All this time! I’ve been getting up at DAWN! I’ve been lifting ROCKS!” Then the flat of the fan is under your chin, cool as a blade, and tilting. “Sloppy, Sovereign,” says Dugu Xue. She’s got it in one." },
      ],
      look: "summer",
    },
    {
      id: "duguxue_vf_pillow",
      title: "A pillow that fights back",
      glyph: "枕",
      ask: "Why are there feathers in your hair?",
      asked: "“There aren’t,” says Dugu Xue. One floats down. She watches it land.\n\n“All RIGHT. It’s the pillow. I bought one. Everybody’s got them, they go on about them.” She hauls something out from behind the water butt. It’s a sack, and it’s full of dead ones: you count seven, gutted, some of them more than once. “It’s when I’m asleep! I wake up and there’s a thing. By my HEAD. It’s soft, it’s breathing, it’s right up against my...” She makes a short, professional movement with her elbow. “I got the good silk one on Monday. It never stood a chance.” She prods it with her toe, and you can see that she had liked it. “So I sleep on a brick. It’s fine! I like a brick. You know where you are.” She has a crease all down one side of her face.",
      answers: [
        { label: "“Give it a name. Tell it goodnight.”", tone: "righteous", reply: "“A PILLOW?” But she’s stopped prodding. “You don’t go for people if you know their name,” says Dugu Xue, working it out. “Not in your sleep, even. I never went for Yan Ming, and she SNORES.” She squats there with her chin on her fists. She thinks hard. She rejects, aloud, Gong, and Biter, and Lady Cloud. “It’d have to be somebody slow,” she says. “Somebody who’d just lie there and be nice about it.”" },
        { label: "“Stuff it with something that smells.”", tone: "neutral", reply: "“Of WHAT?” Something, you say, that could only be a pillow; that never once came up behind anybody in the dark. She gives it her whole mind. Not leather. Not pine, there was pine in the torches. She gets a long way off. “There’s a sort of mint,” says Dugu Xue. “By the stream, at the inn. I’d go out to empty the slops, and tread in it. Nothing ever happened to me there. Nothing at all! I was so BORED.” She’s smiling at the brick." },
        { label: "“Line it with hide. Let it win.”", tone: "demon", reply: "There’s a silence; and then one side of her mouth goes. “Armour,” says Dugu Xue. “For the PILLOW.” You say that it isn’t right for her to be always picking on something half her size. “It could have corners,” she says. “It could have LEAD in the corners.” She’s up on her feet and circling the brick. “I’d go for it, and it’d go for ME! I’d wake up in the morning with a black eye! HA! Oh, I’d SLEEP, Sovereign. I’d sleep like a ROCK.”" },
      ],
      needs: [
        { kind: "resource", key: "pheasant_plume", qty: 16, use: "Its insides. There’ve been a lot of insides" },
        { kind: "resource", key: "mist_mint", qty: 6, use: "Nothing in the Tomb smelled of mint" },
        { kind: "resource", key: "beast_hide", qty: 3, use: "A cover that can take an elbow" },
      ],
      bring: "Put it where the brick was",
      made: [
        "It’s rather plump. It has a brown hide cover, soft as an ear, and somebody has done two eyes on it in black thread, both of them shut. “That’s Uncle,” says Dugu Xue. “He’s retired.”\n\nShe has a cot in the bare room by the Arena. She lies down on it like a plank. “Goodnight, Uncle,” she says, glaring at the ceiling. You sit against the wall with the lamp turned low. Around the second bell her arm comes up; the elbow goes back, all of that dreadful speed; and then you hear her say, thick with sleep, quite politely, “Oh. Sorry, Uncle.” And she has turned over, and shoved her whole face into his stomach. In the morning she’s got two small stitched eyes printed on her cheek.",
        "It’s rather plump. It has a hide cover, soft as an ear, and when you put your hand on it the whole room smells of stream.\n\nShe has a cot in the bare room by the Arena. She lies down on it like a plank. “It won’t WORK,” says Dugu Xue. You sit against the wall with the lamp turned low. She sniffs. She does it again. Her toes, sticking out at the bottom, uncurl one by one. Around the second bell her arm comes up; the elbow goes back; and it stops there in the air, and it wavers, and comes down again quite gently. “M’just doing the slops,” she explains. She doesn’t stir until the breakfast gong. When she sits up at last her hair’s flat on one side, and she’s cross. “Nothing HAPPENED,” she says, in wonder.",
        "It’s got corners. It has a hide cover, double-stitched, and you’ve had a word with the armourer. She lifts it in both hands, and her eyes shine. “Hello, you brute,” says Dugu Xue.\n\nShe has a cot in the bare room by the Arena. She squares up to the thing before she’ll lie down on it. You sit against the wall with the lamp turned low. Around the second bell there’s a grunt, a thud, a really ugly scuffle, and somebody falls out of bed. You turn up the lamp. It’s on top. She’s flat on the floor under it, with her arms flung out, fast asleep, smiling like somebody who has come second and doesn’t mind. You put a blanket over them both. She’s got a bruise like a plum the next day, and she shows it to everybody.",
      ],
      thanks: [
        { label: "“I’ll take the brick away.”", tone: "righteous", reply: "“Leave it,” she says; and then she looks at it. It’s a plain grey brick. It’s got a dip worn in it, on one side, just the size of a head. She picks it up. You’d expected her to throw it. But she goes out, and she’s gone for some time, and when you walk by the school wall that evening it’s there in the top course, neatly pointed, with the dip upward. It’s rained. There’s a sparrow having a bath in it." },
        { label: "“Seven dead. Shall we bury them?”", tone: "neutral", reply: "She salutes them. She’s got her chin up and her heels together, behind the water butt, in the drizzle. “They were good pillows,” says Dugu Xue. “They didn’t do anything wrong. They were soft, and they were in the wrong place.” Then she hears what she’s just said. The rain comes down. After a bit she gets hold of the sack and empties the lot of it over the wall, and the wind takes them, right up over the Arena, hundreds and hundreds, going round. “Go ON, then!” she shouts after them. “GO!”" },
        { label: "“You could always try sleeping on me.”", tone: "demon", reply: "“On YOU?” says Dugu Xue. “I’d kill you.” You say that a great many people have said so. She studies you, up and down, collarbone and shoulder, as she’d weigh up a wall that she might have to spend the night behind. “You’re all bone,” she says. “You’d want stuffing.” She hits you in the chest, not very hard, to see; and she leaves her hand there. It’s a good while before she remarks, in a gruff sort of way, that you don’t smell of anything bad either." },
      ],
    },
  ],
  enough: [
    "You’ve had ALL of it! There’s no more in there. I looked. Come and hit something with me.",
    "I’ve never said this much in my life. My jaw hurts. It’s GOOD. Can we go somewhere now?",
    "Nothing’s happened to me since you were last here. That’s your fault. Let’s go and make something happen.",
  ],
  bye: ["Go on, then. I’m not watching you go. I’m looking at that WALL.", "Come back! Not now. You’ve got to go first. THEN come back.", "Duck when you go under that arch. HA! Made you look.", "Bye. That’s all. I’m practising saying it like it’s nothing."],
};
