import type { VisitWords } from "./types";

// Su Tang when you go to her: she's got hold of something, she's late with something else, and she's saved you the end bit.
const KITCHEN = { art: "halls/spirit_kitchen_3", name: "The gate kitchen" };
const GATE = { art: "halls/grand_gate_3", name: "The Mountain Gate" };
const VERANDA = { art: "halls/jade_pavilion_3", name: "The pavilion veranda" };
const MARKET = { art: "cities/qingyun_market", name: "Qingyun Border Market" };

export const VISIT_SUTANG: VisitWords = {
  id: "sutang",
  home: KITCHEN,
  hello: {
    morning: [
      "You’re up! Sit down, that’s hot, that’s hotter, and that’s the cat’s. Have the middle one.",
      "Morning, Sect Master! You’ve got your robe on inside out. No, leave it, I’ve told four people you did it on purpose.",
      "Quick, eat this before Cook counts them.",
    ],
    day: [
      "Oh, thank goodness, somebody with sleeves! Hold this. Not like that. Like it’s a baby that bites.",
      "They said you were in a mood, and then they said you weren’t, so I’ve come to a kind of average. You look nice.",
      "I was only just talking about you. I’m not saying what. It was mostly shoulders.",
      "You’ve come to the right place. I don’t know what you’ve come for, but they say it’s the right place.",
    ],
    night: [
      "I’m shut. The fire’s out, the pots are done, and I’m shut. What do you want on it?",
      "Budge up to the stove, it’s still warm on that side. I’ve been saving it.",
      "Shh! I’ve only just got the bread to sleep.",
    ],
  },
  back: ["You’ve only just gone! I hadn’t even started on what you said last time!", "Did you leave your spoon? You left your spoon. You didn’t bring a spoon. Oh, sit down."],
  scenes: [
    {
      id: "sutang_vs_nonews",
      place: KITCHEN,
      hour: "day",
      find: "Thirty women from the laundry are sitting in the gate kitchen with their tea going cold, and Su Tang is standing on a crate, and she’s sweating. “And the... the butcher,” she’s saying, “has got a new... he’s still got the old hat.” Somebody coughs. She sees you in the doorway. You’ve watched people look at a rope like that from the bottom of a well. She’s across the room with your sleeve in both her hands. “Nothing’s HAPPENED!” she hisses. “Since Tuesday! Nobody’s so much as fallen over! They’ve walked up from Lower Bell for this, Sect Master! Do something! Do ANYTHING!”",
      answers: [
        {
          label: "Tell them something good about someone.",
          tone: "righteous",
          reply: "You think. Then you say that you were at the well before dawn, and somebody had put out ash on the icy steps, all the way down, and gone off again without a lamp. There’s a hush. “That’ll be Old Rong,” says a big woman at the back. “He’s never said,” says another. “He’s eighty!” Thirty heads go together over the tables. By noon he’s had six pies and a proposal. Su Tang’s still up on her crate with her mouth open. “I never thought of doing NICE ones,” she says. “It’s better! It’s better than a drowning!”",
          later: "Old Rong’s said yes to the pie lady! And there’s been ash on every step on this mountain ever since. They’re all at it, Sect Master. Everyone wants to get found out.",
        },
        {
          label: "Trip over the bucket.",
          tone: "neutral",
          reply: "It’s a good bucket, it has been standing there all morning, and you give it everything you’ve got. There’s a crash, and a wave, and an onion. You finish up under the dresser with a colander on. Nobody breathes. Then thirty laundresses let out a scream of pure happiness. “He went right UP!” “Did you see his FACE?” They’re out of the door inside a minute; you can hear it going down the mountain. Su Tang gets down on her stomach and looks in at you. “You did that for me,” she says. Her eyes are like lamps. “In your GOOD robe.”",
          later: "You were pushed. That’s how it’s going down in Willow Ferry. By a lady in red. There’s a bucket on show, they’re charging a copper, and it isn’t even our bucket.",
        },
        {
          label: "Kiss her hand, in front of everyone.",
          tone: "demon",
          reply: "It’s got flour on it. You take your time. The only sound is a cup being put down by somebody who’s missed the table. When you look up again she’s gone a slow deep pink, all the way from the collar, and she hasn’t got a word in her head. Su Tang hasn’t. Thirty laundresses see that, too, and it’s far and away the bigger news. “She’s stopped TALKING,” whispers someone, in awe. “Fetch Mother. Fetch everybody.” It’s a good while before she comes to. “That one’s not for sale,” Su Tang tells them all, in a small, cracked voice. “You can put your purses away.”",
        },
      ],
    },
    {
      id: "sutang_vs_basket",
      place: GATE,
      hour: "night",
      find: "The lamps are out at the Mountain Gate. Su Tang’s standing ten paces off from it, in the middle of the road, with a broom. She isn’t sweeping. On the bottom step, just inside the light from her lantern, somebody has left a basket. It has a cloth over it, tucked in all round. “It was there when I came to lock up,” she says. She doesn’t look round. It’s that flat little voice, the one with nothing in it. “I called. Nobody’s there. I can’t go any nearer. I’ve tried.” The cloth’s blue. It’s been ironed. “You look,” says Su Tang. “I can’t look.”",
      answers: [
        {
          label: "Go and look for her.",
          tone: "righteous",
          reply: "You walk up to it, and kneel, and turn back a corner of the cloth. You take care to say it loudly, and at once. “It’s a cheese.” You hear the broom fall. “It’s a WHAT?” “It’s a big one. There’s a note. ‘For the maid at the gate, that gave our dad soup in the snow.’” She’s come up beside you, and she’s staring down at it. She puts out one finger, and pokes it. Then she sits on the step and laughs until it turns into the other thing, and you hold the lantern for her. “It’s got a RIND on,” says Su Tang, into your coat. “Oh, bless it. It’s got a little rind.”",
          later: "I’ve still got a bit of that cheese. I know. I know it’s gone hard. I just like to go in and see that it’s all right.",
        },
        {
          label: "Take her hand. “Both of us.”",
          tone: "neutral",
          reply: "It takes you some time to go ten paces. She stops at six, and at eight. Her hand’s like ice. When you get there you don’t touch the cloth, and she looks at you, and you go on not touching it. So it’s Su Tang who bends down. She does it all in one go, as you’d pull a plaster. “...It’s cheese,” she says. She counts them. “It’s four cheeses, and a *marrow*.” There’s a note, from a farmer whose cart she once got out of a ditch. She tucks the cloth back again, all round, with great care, exactly as it had been. “Somebody ironed that,” she says. “I always wondered if they’d ironed it.”",
        },
        {
          label: "“Whatever it is, it’s ours.”",
          tone: "demon",
          reply: "You stride straight up there and pick the thing up in both arms, cloth and all. “This belongs to Cloudpeak,” you tell the dark road, in a voice that carries. “It’s staying. If anybody ever wants to know where it is, it’s in the warm.” You can feel her looking at you. She comes up the last of the way in a rush, with the lantern swinging, and she reaches up and lifts a corner. There’s a long pause. “Sect Master,” says Su Tang. “You’ve adopted a cheese.” Her face is wet, and she’s starting to shake. “It’s got to have a room. You SAID. It’s got to have a name, and a room.”",
          later: "He’s called Gerong. The cheese! He’s on the shelf over the stove, and he’s got a label. Cook went for him with a knife, and I said, he’s FAMILY.",
        },
      ],
    },
    {
      id: "sutang_vs_bird",
      place: VERANDA,
      find: "There’s a mynah bird on a perch on the veranda. It’s black and glossy, with a yellow eye. It looks you up and down, and it says, in a fast bright voice that you’d know anywhere: “Oh, his SHOULDERS, though.” There’s a crash from indoors. “Between you and me,” says the bird. “When he rolls his sleeves up. I had to go and stand in the LARDER.” Su Tang comes through the door like a cork out of a bottle, with a tablecloth in her arms. “It’s second-hand!” she cries. “It came like that! It’s from a very rough house!”",
      answers: [
        {
          label: "“What bird?”",
          tone: "righteous",
          reply: "She stops with the tablecloth over her head. You admire the view. You remark that it’s a mild day for the time of year. “He didn’t hear,” says the bird, in a confiding sort of way. “He’s so GOOD, he pretends. It makes it worse.” You go on looking at the pine trees. A corner of the cloth comes up, and there’s one dark eye under it, and it’s looking at you with so much gratitude, and mortification, and something else, that you nearly spoil it. “There’s nothing on this veranda at all,” says Su Tang faintly. “I must see about getting it something to sit on.”",
        },
        {
          label: "Offer it a seed. “Go on.”",
          tone: "neutral",
          reply: "“DON’T FEED IT!” It’s much too late. The bird shuffles along to your end of the perch, and takes its seed, and becomes extremely frank. It does the whole of a Thursday. It does you coming in out of the rain. It does somebody else’s voice, a deep one, that says, “Tang, you’ve scrubbed that pot four times,” and then it does her sighing. She has slid all the way down the doorpost by this point, with the cloth over her face. “Is there much more?” says a muffled voice. You ask the bird. The bird thinks that there might be, for a biscuit.",
          later: "It’s learned YOU, that bird. It does your cough. I’ve dropped three trays this week, Sect Master. I’ve started doing my hair before I go out to feed it.",
        },
        {
          label: "Teach it an answer.",
          tone: "demon",
          reply: "You lean in close. It takes you about a quarter of an hour, with your back turned, and you won’t tell her what it’s about. She hops from foot to foot. She offers you money. In the end you stand aside. “His SHOULDERS,” says the bird. It cocks its head. And then it says, low and unhurried, in what’s really a very fair copy of you: “I moved the woodpile to your window on purpose.” Su Tang’s mouth falls open. She looks at the bird, and at the woodpile, and at you. She has to go and stand in the larder.",
          later: "I’ve got it by the bed. The bird! I put the cloth on it at night, and it waits till I’m nearly off, and it says, “On purpose.”",
        },
      ],
    },
    {
      id: "sutang_vs_dowager",
      place: MARKET,
      hour: "day",
      find: "The House of Ninth Dew sells the most expensive tea in Qingyun, and there’s a card in the window. *No servants.* Through the glass you can see a lady being waited upon by three men at once. She’s in enormous gloves, and a hat that you’re fairly sure is a lampshade. “I NEVER drink it younger than I am,” the lady’s saying, very loudly, through her nose. “I had some from you last year. I gave it to the horse.” Then she catches sight of you, and one eyelid goes down, about a hundredweight of it. It’s Su Tang. She’s holding her cup exactly right. There’s a price ticket hanging out of the hat.",
      answers: [
        {
          label: "Bow to her. Low.",
          tone: "righteous",
          reply: "You bow as you’d bow to a queen, and you hold it. The three men look at you. They know who you are, all right; it’s going round them like a dropped tray. They look at her again, and then they bow as well, one after the other, right down, in front of the card in the window. She wasn’t ready for that. The nose goes out of her voice. “That’s... yes. Good,” says Su Tang. She puts down the cup. “I served in a place like this,” she says to the oldest of them, quite kindly. “You’re pouring from too high. It’s only showing off.” And he thanks her. He writes it on his cuff.",
          later: "That tea shop’s taken the card down! I went past specially. There’s a new one. It says ‘Mind the step.’ I went in, in my apron, and I bought the smallest thing they’d got.",
        },
        {
          label: "Follow her in as her footman.",
          tone: "neutral",
          reply: "“You’re LATE,” says the lady. She gives you the gloves, and the parasol, and somebody else’s parcels. You stand behind her with your chin up. “He’s new,” she tells them. “He’s very strong, but he will wander off and conquer things.” She tries eleven teas. She sends back nine. She has you smell one, and asks for your opinion, and then she tells you not to be ridiculous. When you’ve got her as far as the corner she lets go of her stays, and slides down the wall. “I didn’t buy a THING!” she gasps. “Eleven cups! I’m going to POP! Did you see me send back the water?”",
        },
        {
          label: "Buy the shop. Hand her the keys.",
          tone: "demon",
          reply: "It takes about as long as a cup of the second-best. You put the keys down on the saucer in front of her. “What’s this?” says Su Tang, in her own voice. “It’s yours. Take the card down.” She looks at the keys; she looks at three pale men with families. Then she gets up, lampshade and all, and turns the card over, and borrows a pen. She keeps the shop for an hour and a quarter. In that time she serves the street sweeper, two porters and a goose-girl, at the best table. After that she gives it back. “I couldn’t live here,” she tells you in the street. “There’s nobody in it who’d ever tell you anything.”",
          later: "They still do the hour. That shop! Every fourth day, from noon till a quarter past one, it’s servants only. They call it ‘the lady’s hour’. I’ve been telling people that she was a duchess.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "sutang_v_monk",
      ask: "Do you know any good jokes?",
      line: "I know the BEST one. Uncle Fu told it me, and he had it off a bargeman. Right. So there’s this monk, and he’s got a duck under his arm, and he goes up to the abbot’s... *Her mouth’s started to go.* And the abbot says... *It’s no good. She’s got hold of the table.* And the DUCK...!",
      replies: [
        { say: "What does the duck say?", back: "I can’t! I’ve never got past it! I’ve been telling that joke for ten years, Sect Master, and there isn’t a living soul knows how it ends! *She’s crying.* I told it at a wedding. They had to have the speeches without me.", later: "I got as far as the abbot’s door this morning! I was all by myself in the coal shed. Then I thought about the duck’s little FACE." },
        { say: "Breathe. Start again.", back: "Right. Yes. *She shuts her eyes, folds her hands, and breathes in through her nose.* There’s a monk. *A silence. It gets longer. One of her shoulders jumps.* He’s got a... *She holds up a finger, for time, and walks out into the yard. You can hear her out there.*" },
      ],
    },
    {
      id: "sutang_v_duck",
      after: "sutang_v_monk",
      ask: "Have you finished the duck joke yet?",
      line: "I DID it. *She isn’t laughing. She’s sat down.* I got to the end. Last night, all the way through, to the cat. The abbot says, “That’s a fine pig you’ve got there,” and the monk says, “It’s a duck,” and the abbot says, “I was talking to the duck.” And that’s IT, Sect Master.",
      replies: [
        { say: "...That’s quite good.", back: "It’s all RIGHT! *She looks quite bereft.* I’ve been falling off chairs for that since I was twelve! It was never the joke, was it? It was Uncle Fu. He couldn’t get to the end either. We used to hold on to each other. *She wipes her nose, and starts to smile.* He’d go purple.", later: "I told the duck one to the new girl. We got as far as the abbot’s door, and she looked at me, and I looked at her, and that was the whole washing-up gone." },
        { say: "Tell me it properly. From the start.", back: "It’s no use now, I know what’s... *But she’s sat up.* There’s this monk. He’s got a duck. *You keep your face perfectly straight. You ask what sort of a duck. She looks at you, and you watch it come up in her like milk in a pan.* Oh, don’t! Don’t ask me what SORT!" },
      ],
    },
    {
      id: "sutang_v_name",
      ask: "What do the maids call me, when I’m out?",
      line: "Himself. “Is Himself in?” “Mind, Himself’s got a headache.” *She rubs away at a spoon.* It’s a good one, that’s a promotion. You were the Long Drink of Water, all the first winter. And there was a week when you were That Poor Man With The Soup. You don’t want to know about the soup.",
      replies: [
        { say: "I do want to know about the soup.", back: "You drank the finger bowl. In front of the Azure Peak lot. And you KNEW, you’d seen us all standing there gone white, and you put it down and said, “Delicate.” *She’s very pink, and terribly fond of you.* Every girl in that kitchen would’ve walked into a river after that.", later: "They served it again! The finger bowl! There was a lord to dinner, and he’d heard it was a delicacy of the house. He had SECONDS." },
        { say: "And what do you call me?", back: "Sect Master! *It comes out like a cork.* To your face. And to my friends it’s, “Oh, HIM.” You’ve got to hear how it’s said, though. It goes up a bit, and then it sort of comes down and stays. *She has polished the spoon until it’s bent.*" },
      ],
    },
    {
      id: "sutang_v_sight",
      ask: "Do you believe in love at first sight?",
      line: "No! I’ve carried the tray for four hundred of those, and I give them till the soup. *She’s quite severe about it.* Anyone can do FIRST. He’s got his good hat on. It’s about the fifteenth you want to look out for. That’s when she knows how he chews.",
      replies: [
        { say: "How many sights are we up to?", back: "Ooh, I don’t... nine hundred? *She’s counted. You can see that she’s counted.* And you chew on the left. And you hum when it’s noodles. *She’s busy with the cruet.* I’m only saying. Nobody ever wrote a song about the nine hundredth. They want to try it.", later: "A thousand! It was a thousand yesterday, and you never noticed. You came in, you said, “What’s that smell?” It was me. It was a cake. For a thousand." },
        { say: "What did you see at first sight of me?", back: "A tall man with bad boots, who was looking at a burned-down gate as if he’d find it in his pocket if he only kept on. *She’s stopped bustling.* I didn’t think, there’s a handsome one. I thought, has he eaten? It’s not the same. *She thinks.* It’s worse, actually. It doesn’t wear off." },
      ],
    },
    {
      id: "sutang_v_pour",
      ask: "Who taught you to pour?",
      line: "Uncle Fu. He was the cook. He stood me on a chair with a kettle, and he put down a thimble. A year, I did, with cold water! “Any fool can fill a cup, girl. What I want to see is you stopping.” *She pours yours without looking. It stops a hair below the brim.* See? I still can’t do it with talking.",
      replies: [
        { say: "Nobody wants you to stop talking.", back: "*That’s caught her with her mouth open. She shuts it. The kettle’s still tilted, and for once in her life she’s let it run over.* Oh, LOOK what you’ve made me... give me a cloth. ...You can’t just say things like that when I’m holding something.", later: "I’ve told nine people what you said. About me not stopping. I didn’t charge them, Sect Master. I didn’t even let them pay for the tea." },
        { say: "Do the thimble.", back: "From the chair? Now? *She’s up there already, with her skirt in one hand. She lifts the kettle over her head, squints, and lets go a thread of water as long as you are. It rings in the thimble. It stops.* HA! *She sways, with her arms out.* Uncle Fu! You see that? Right to the... catch me, catch me, catch me!" },
      ],
    },
    {
      id: "sutang_v_half",
      ask: "What am I like to look after?",
      line: "Dreadful. You fold your own things. You say “I’m not hungry,” like it’s a rank. And you never finish the cup! You leave half. Every time, any cup, and it’s the same half. *She’s slowed right down.* Like somebody who thinks he’s just about to be called away.",
      replies: [
        { say: "Drink it. All of it.", back: "*She watches you do it. She doesn’t say a word, all the way to the bottom. You put it down, and she tips it, to see, and there’s one leaf.* There. *She’s taken the cup in both hands, as if it were still hot.* Nobody called, did they? They’d have had to come past me.", later: "I haven’t washed that cup. The one that you finished. It’s up on the shelf with a saucer over it, and Cook thinks it’s a spider." },
        { say: "I was, once.", back: "I know. I don’t know what it was. I’m not asking, look, this is me, not asking. *She fills the cup up again, exactly to the line where you always leave it.* I’ll just do you half, then. And then I’ll do you the other half. And you can’t say that you left any." },
      ],
    },
    {
      id: "sutang_v_carry",
      ask: "What’s your finest hour, in the trade?",
      line: "ELEVEN BOWLS. *She doesn’t even wait for you to finish.* No tray! Four up this arm, four up that, two in the hands and one on my head. Full! Up from the cellar, round the bend, through a door that opens the wrong way. And I got to the top. And d’you know who was there? Nobody! The CAT!",
      replies: [
        { say: "Then show me.", back: "What, now? I’m not as young as I... there’s only nine clean. *She’s rolling up her sleeves. She makes seven, and you’re not breathing; and then she looks to see whether you’re watching, and you are.* I shouldn’t have looked! I SHOULDN’T HAVE LOOKED!", later: "Twelve! I did twelve bowls! I went and got a stool, and I sat that cat down, and I MADE her watch. She was sick in one of them. I’m still counting it." },
        { say: "The cat’s an honest witness.", back: "She is! She’s never denied it! *She thinks about it, chewing her thumb.* You know what, I could’ve called somebody. There were forty people through that wall. I stood up there with soup on my head and I thought, no, hang on. This one’s just mine. I’ve never told anybody that part." },
      ],
    },
    {
      id: "sutang_v_fire",
      ask: "If the mountain caught fire, what would you save?",
      line: "The cat, the tin, the good knife. *That’s off the top of her head.* And then the east dormitory, because of the bolt. Then old Rong, he’s deaf on that side. I know where they all sleep. I go round at night, with the lamps, and I count. It’s two hundred and six. *She shrugs, rather red.* Well, you do, don’t you?",
      replies: [
        { say: "Do you count yourself?", back: "No. *It’s quite flat.* I’m the one with the lamp. *She folds a cloth. She folds it again, till it won’t go any smaller.* Two hundred and seven, then. That sounds funny. It’s an odd number. Somebody’d be left over.", later: "Two hundred and seven, all in. I said it out loud, last night, at the end of the passage. And a voice from under a blanket said, “Night, Tang.” I don’t know whose!" },
        { say: "Who counts me?", back: "I do you first! And I do you last. *She’s off again, thank heaven, with her chin in the air.* In case you’ve gone wandering. You were on the roof on Sunday. You were on it for an hour. I’d got my hand on the ladder twice, and I thought, no, leave him, he’s looking at something." },
      ],
    },
    {
      id: "sutang_v_odd",
      after: "sutang_v_fire",
      by: 0,
      ask: "What’s wrong with being left over?",
      line: "Nothing! It’s the best bit of the pie. It’s what I always go for. *She looks at the cloth in her hands.* It’s only, they’d always do it in twos, at the tea house. For the baths, for the beds. “Pair up, girls.” And there were thirteen of us. I got very good at carrying things. If you’re carrying something, you see, you’re not left over, you’re busy.",
      replies: [
        { say: "Put it down. Pair up.", back: "*She looks at what she’s holding. It’s a tray. She doesn’t seem to know how long it’s been there.* I don’t know what I do with my... *You take one hand, and that seems to answer it.* Oh. Well, now nobody’s got the tray. *She laughs, not very steadily.* There’s going to be ever such a mess.", later: "I put the tray down, Thursday, when they were picking for the sack race. I just stood there. And Lin Yue ran at me so hard that we both went in the trough." },
        { say: "Thirteen’s a lucky number.", back: "Who for? *She thinks about it, properly.* D’you know, there was always one bun over, though. With thirteen. Because the baker did them in sevens. And nobody could work out how to share it, so it’d just get... it’d be on my... *She sits down, thunk, on the flour bin.* That was UNCLE FU! There was never one over! He made one OVER!" },
      ],
    },
    {
      id: "sutang_v_wild",
      ask: "What rumour do you wish were true?",
      line: "That there’s a hot spring under the wood store. That Cook was a pirate. *She’s got them all ready.* And there’s one that says I’ve a twin sister who’s a duchess, and that she’s looking everywhere for me. *She leans on the broom.* I started that one. It’s been all the way to the coast and back. It came home with a moustache on it.",
      replies: [
        { say: "Cook WAS a pirate.", back: "She was NOT. *You only look at her. She looks at the hatch, where Cook’s taking off the head of a very large fish.* ...She does know a lot of knots. And she always sits facing the door. Oh! And she calls the pantry ‘below’! SECT MASTER!", later: "She’s got a tattoo. Cook! I’m not saying where, but I handed her a towel. It’s a mermaid, and it’s holding a LADLE. I can’t eat. I can’t think." },
        { say: "What would you say to the duchess?", back: "I’d say, “What time d’you call this?” *It’s come out pat; she’s had it ready for years.* And then I’d say, sit down, you must be starved. And I’d do her the good dumplings. And she’d say she’d never had anything like it, and what was I doing on Thursday. *She sweeps the same spot.* It’s mostly the Thursday I think about." },
      ],
    },
  ],
  favours: [
    {
      id: "sutang_vf_coat",
      title: "A coat nobody’s had before",
      glyph: "襖",
      ask: "Whose coat is that you’ve got on?",
      asked: "“Mine!” says Su Tang. “It is NOW.” She turns down the collar and shows you. There’s a strip of tape sewn in, and there are names on it. *Hui*, it says, and that’s been crossed out. *Big Nan. Nan’s sister. Property of the Mangle Room.* “They’re all good coats,” she says. “They go round. You get it when somebody gets married, or gets fat. I’ve had five. That’s the tape out of the first one, I kept it. It’s got seven people on it, and one’s a dog.”\n\nShe does it up again. It’s short in the arm. “I did look at a new one, once,” she says. “In a shop, with fur. I put my nose right in the collar. D’you know what it smelled of? Nothing!” She laughs. “Nobody’d ever been in it at all. I didn’t know what you’d *do*.”",
      answers: [
        { label: "“It should have your name in it.”", tone: "righteous", reply: "“In ink?” “In thread. So that it doesn’t cross out.” Her hand’s gone up to the back of her neck. “It’d just be the one,” says Su Tang slowly. “On all that tape. It’d look ever so...” You wait to hear how it’d look. She doesn’t tell you. She says that gold would show up best, and that she isn’t fussy, and that it’s spelled with the water on the left, in case anybody had been wondering." },
        { label: "“And pockets. For news.”", tone: "neutral", reply: "“One for true, and one for not!” She has seized a bit of charcoal and she’s drawing on the table. “And a little one, inside, here, where it’s warm. For the ones I’m not telling.” She looks at how small she’s made it. She licks her thumb, and rubs out the edge, and draws it a bit bigger. Then she gives you a bright sideways glance. “I’ve been getting a few more of those,” she says, “lately.”" },
        { label: "“If found, return to the Sovereign.”", tone: "demon", reply: "“You can’t put THAT!” She’s scandalised, and she’s scarlet. “What if I got lost? They’d have to... somebody’d have to knock on the Great Hall, right, with me under his arm, and they’d say, ‘Is this yours?’ In front of the ELDERS!” She has hidden behind the ladle. You say that you’d sign for it. There’s nothing from behind the ladle for a time. “You’d sign for it,” says Su Tang’s voice, to itself, as if it were trying something on." },
      ],
      needs: [
        { kind: "resource", key: "fog_hare_fur", qty: 16, use: "A collar right up to the ears" },
        { kind: "resource", key: "spirit_peach", qty: 6, use: "You boil the skins. That’s the colour" },
      ],
      bring: "“Nobody’s been in it.”",
      made: [
        "The first snow comes in the night. She’s out in the yard before anybody’s swept, and the only marks on it are hers.\n\nIt’s the colour of a peach on the side that had the sun. It goes right down to the ground, and there’s white fur up to her ears and all the way down the front, and a bow at the neck as big as a cabbage. She’s holding the two edges of it in her fingertips. “I haven’t sat down,” says Su Tang. “I had it on all night, and I haven’t sat down.” You turn the collar back. There’s an inch of clean tape there, and one name, in gold. She can’t see it from where she is. She keeps on putting up her hand and reading it with her thumb.",
        "The first snow comes in the night. She’s out in the yard before anybody’s swept, and the only marks on it are hers.\n\nIt’s the colour of a peach on the side that had the sun, and it goes right to the ground, with white fur all the way down the front, and a bow at the neck as big as a cabbage. “This one’s true,” says Su Tang, patting the left. She has both hands in it, up to the elbows. “This one’s not. The twins at the mill are in there. And this...” She opens it just a little way, to show you. Inside, where it’s warm, there’s a pocket about the size of a letter, and it’s empty. “I’m not worried,” she says, going pink. “I’ve only had it on since six.”",
        "The first snow comes in the night. She’s out in the yard before anybody’s swept, and the only marks on it are hers.\n\nIt’s the colour of a peach on the side that had the sun, and it goes right to the ground, with white fur up to her ears, and a bow at the neck as big as a cabbage. She walks up to you very straight, and turns, and lifts her hair out of the way. *If found*, it says, on an inch of clean tape, in gold, *return to the Sovereign.* “I got lost on the way here,” says Su Tang, over her shoulder. “I did it four times. I went right round the well-house.” There’s snow on her lashes. “Nobody’s picked me up yet. You’d better read it out.”",
      ],
      thanks: [
        { label: "Do up the bow for her.", tone: "righteous", reply: "It’s already done up. You undo it, and do it again, a bit crooked. She holds her chin out of the way, and for the length of a bow she doesn’t say a thing. “It smells of something now,” she says, when you’ve finished. She’s got her nose down in the fur. “I didn’t want it to smell of the kitchen. I’ve been keeping it out of the kitchen.” She sniffs again. “It’s snow,” says Su Tang. “And it’s a bit of you. That’s all right. You can both stop in.”" },
        { label: "“I’ve news. It’s for the small pocket.”", tone: "neutral", reply: "She holds the coat open at once, like a woman who’s expecting change. You lean down to it and tell it something. It’s only four or five words. She doesn’t catch it. “What? What did you say?” “I told the pocket.” “I’m IN the pocket!” She’s hopping. She offers you six cups, and then twelve, and then her half of the goose. You say that it’s in there, it’s hers, and it’ll keep. She shuts the coat over it with both arms, and holds it shut all day." },
        { label: "Put her over your shoulder.", tone: "demon", reply: "“Not through the YARD!” shrieks Su Tang. It’s through the yard. It’s through the gate kitchen, where eleven people stop what they’re doing, and up the front steps, with the white fur trailing and a boot coming off. You stop outside the Great Hall and knock. An Elder opens it. “I found this,” you tell him. He bends down, and puts on his glasses, and reads the collar. “It appears to be in order,” he says. You sign for her. Upside down, with her face in your back, she’s laughing too hard to make any sound." },
      ],
      look: "winter",
    },
    {
      id: "sutang_vf_cup",
      title: "One cup of the good one",
      glyph: "茶",
      ask: "Is that the tea the Elders get?",
      asked: "“Snow Bud. First picking.” Su Tang takes the lid off the caddy and lets you look, as you might let someone look at a baby. “It’s forty taels the ounce. I’ve made it every day for years. You want the water just off, right, when it’s stopped talking, and you count nineteen. I could do it asleep. I *have* done it asleep.”\n\nYou ask her what it tastes like. She opens her mouth. “It’s ever so...” she says; and stops. “They say it’s like rain,” says Su Tang. She puts the lid back on, and wipes it. “I’ve told people that. I’ve told hundreds of people, ‘It’s like rain, sir, on a warm stone.’ I got it off an old man in a green hat.” She gives a sort of laugh. “It’s not that I mind! It’d just be nice to know if I’d been lying.”",
      answers: [
        { label: "“And how does madam take it?”", tone: "neutral", reply: "She looks behind her. There’s nobody there. “Me?” It takes hold by degrees. She gets up on the customers’ side of the counter, and crosses her ankles, and tries an elbow. “I’d have it... I’d have it in a proper cup,” she says. “With a lid. And I’d like it to be brought. I don’t want to see it being made. I’d only help.” She thinks hard. “And I’d leave some! Would I? I’d leave a bit in the bottom, and not even LOOK at it.”" },
        { label: "“Sit down. I’ll learn to make it.”", tone: "righteous", reply: "“You can’t just...” she says; but she’s shown you how to warm the pot before she’s finished saying why not. You burn the first lot, which is only yard-sweepings. You drown the second. She’s sitting on her own hands. “It’s stopped talking,” you say, with your head on one side. “It HAS!” cries Su Tang. “Now count!” You make nineteen cups of hot dust in a row, that evening, one for every number, until she stops saying “ooh” and “no” and just looks at your hands." },
        { label: "“The best table. I’ll clear the room.”", tone: "demon", reply: "“That’s Elder Quan’s table!” “Is it?” “By the window! He’s had it since the ROOF was on!” She’s horrified. She’s thinking about the window. “You’d get the sun,” says Su Tang. “About four. It comes in just there, and it goes through the steam, and he’s always got his back to it.” She bites her lip. “I wouldn’t want him thrown out. Just moved. Just, if he was to be sent for. Somewhere a long way off, with stairs.”" },
      ],
      needs: [
        { kind: "herb", key: "frostplum", qty: 2, use: "One on the saucer. That’s how it’s done" },
        { kind: "resource", key: "jade_shell", qty: 4, use: "For a cup so thin you can see the tea" },
        { kind: "resource", key: "silver_minnow", qty: 5, use: "The cat’s got to be paid to stay out" },
      ],
      bring: "“Madam’s table is ready.”",
      made: [
        "You bring it to her with a cloth over your arm. She’s at the end of the counter in a clean collar, sitting on both her feet, and staring straight in front of her like someone at the barber’s.\n\nThe cup’s so thin that the light comes through your thumb. You put it down with the handle turned to her. You don’t hover. You go off, and polish something. There’s a tiny clink, and after that there’s nothing for so long that you have to look. She has the cup in both hands, right under her chin, and her eyes are shut. “It isn’t like rain,” says Su Tang. “It isn’t a BIT like rain. It’s like when you’ve had a cold for a week, and you wake up.” A tear’s gone in it. “I’ve been telling them all wrong,” she says, blissfully.",
        "You don’t let her help. She has to hold on to the edge of the stool. You warm the pot, and wait, and the kettle rattles, and mutters, and stops talking, and you count.\n\nShe’s counting too. You can see her lips. *Seventeen, eighteen.* You pour it, into a cup so thin that you can see the tea go up inside, and you stop, a hair below the brim. She looks at that for a good while before she looks at anything else. “You stopped,” she whispers. She drinks. She doesn’t speak. It’s all going on in her face, one thing after another, like someone going through a house and opening the shutters. “It’s like rain, on a warm stone,” says Su Tang. “I wasn’t lying. That old man wasn’t lying! It’s just like it! I’ve been telling them the TRUTH!”",
        "At a quarter to four, Elder Quan’s wanted at the bottom of the mountain. It’s urgent. Nobody there will know what it’s about, but they’re to give him a chair.\n\nShe comes in by the big door. She’s never used it before; she goes to push, and it’s pull. You take her right down the middle of the empty room to the table in the window. You’ve hardly put the cup in front of her when the sun gets round. It comes in low, across the cloth, over her hands, and it goes up through the steam. She doesn’t drink it. She sits there, in all that gold, with her chin on her fist. “I used to stand just there,” says Su Tang, pointing to a place by the wall. “I used to think, he’s missing it.” Then she drinks, and she says, “Oh, it’s NICE!”, like someone meeting an old friend’s wife.",
      ],
      thanks: [
        { label: "“Will there be anything else?”", tone: "neutral", reply: "She gives you a look over the rim that you’ve had from her yourself, every night, for as long as you’ve known her. “I’ll have to see the list,” says Su Tang. You tell her there isn’t one. “Then what’s good?” “I’m told that the company’s good.” She puts the cup down, very carefully, because it’s forty taels the ounce, and because her hand isn’t steady. “I’ll have that, then,” she says. “I’ll have that, and leave the pot.”" },
        { label: "Pour one for yourself, and sit.", tone: "righteous", reply: "“Staff aren’t supposed to sit,” she says, and shoves up to make room. You drink it together. It really is only a cup of tea. Neither of you mentions that. She goes slower and slower, and holds the last mouthful for as long as she can with her cheeks out. At the very end there’s a drop left, in the bottom, green as a leaf, with the light in it. “I’m leaving that,” says Su Tang grandly. She gets as far as the door. She comes back." },
        { label: "Leave her an enormous tip.", tone: "demon", reply: "“I’m the CUSTOMER!” says Su Tang. “You don’t tip the customer!” You put down another one. She pushes it back. You put down two. There’s a kind of scuffle, and a coin goes in the sugar. In the end she sweeps the whole lot into her apron, and marches round to the other side of the counter, and drops it with a crash into the girls’ jar. “That’s for them,” she says. She’s out of breath. “They stood there and never said a word, the whole time. D’you know how HARD that is?” From behind the hatch, eleven voices say that it was nothing, Tang." },
      ],
    },
  ],
  enough: [
    "That’s it, I’m out! I’ve told you everything, and some of it twice! Come on, let’s go and make some more happen.",
    "Between you and me, I’ve only got the boring ones left. Can’t we just do something? I’ll bring the bun.",
    "My jaw’s gone. It’s gone, Sect Master, it clicked. You’ll have to take me somewhere where I can point.",
  ],
  bye: ["Off you go! Take a bun! Take two, you’ve got two hands!", "I’ll tell them you were stern. You weren’t. I’ll tell them.", "Come back when you’re hungry. Or when you’re not. I’ll sort it out.", "Mind the cat. ...No, SHE’LL mind YOU."],
};
