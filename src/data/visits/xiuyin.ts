import type { VisitWords } from "./types";

// Xiu Yin when you go to her: at a ruled line, usually; and behind the ruled line, somebody extremely funny who hopes nobody will notice.
const DESK = { art: "halls/scripture_tower_3", name: "Her corner of the Tower" };

export const VISIT_XIUYIN: VisitWords = {
  id: "xiuyin",
  home: DESK,
  hello: {
    morning: [
      "Good morning. I heard you on the second landing. I’ve been arranging my face.",
      "You’re early. I’m earlier. It’s… mm. It’s nice when that happens.",
      "There’s tea. I made it for one, and then I made it again, for one.",
    ],
    day: [
      "Come in. Mind the thread, it’s a coastline.",
      "Mm. I was just thinking a thing. It’s gone now. This is better.",
      "Please sit. Not there, that’s the river. There.",
      "You’ve got chalk on you. No, that’s mine. I’ve got it on you from here.",
    ],
    night: [
      "I thought that everybody had gone. I’m glad that it wasn’t a complete everybody.",
      "Oh. I’d just put the lamp out. I’ll light it again. Or I needn’t.",
      "It’s late. I’ve observed that. I’m observing it with a biscuit. Would you like half?",
    ],
  },
  back: ["Did you leave something? I’ve looked. I’d hoped that you had.", "Twice in a day. I’ll have to rule another column."],
  scenes: [
    {
      id: "xiuyin_vs_no",
      place: DESK,
      find: "Your winter cloak’s standing in the middle of the room. It’s on a coat stand, with a hat on top, and Xiu Yin’s facing it, very upright, with her hands clasped. “No,” she tells it. She thinks about that. “No, thank you. …I regret that it’s not possible.” She clears her throat. “It’s a three-week drawing. You’ve asked for it by Tuesday. I’ve never in my life said no to anyone, and I’m going to be sick, but.” Then a stair creaks, and that’s you. She turns round. Her ears go red from the top down, like something being filled. “I was only practising,” says Xiu Yin.",
      answers: [
        {
          label: "Stand by the cloak. Ask her again.",
          tone: "righteous",
          reply: "“Would you do me that drawing by Tuesday?” you say. She looks at you, and at the cloak, for support. One, two, three. “No,” says Xiu Yin. It’s about as loud as a moth. “All right,” you say. “When would suit you?” Nothing falls down. She waits a little longer, to see if it’s going to. “Is that all that happens?” she says. “People go about DOING this?” She has to sit down. And then, with her chin up, to see how it feels, “And I’d like the window open.”",
          later: "I’ve said no four times since you were here. One of them was to a biscuit. I regretted that one.",
        },
        {
          label: "Answer for the cloak, in a gruff voice.",
          tone: "neutral",
          reply: "“But I’m the Sovereign,” growls the cloak. “I’m extremely tall.” Xiu Yin’s mouth goes in at the corners. “You are a coat,” she says. “I’m a coat with an EMPIRE.” “Then you’ll have others who can draw,” says Xiu Yin, straight back, quick as anything. “And you’ll have it when it’s right, and not before, and you’ve a moth in your lining.” There’s a silence. She puts both hands over her mouth. “I won,” she says through them. You take the hat off to her, on its behalf. She puts it back on, a hair straighter.",
          later: "I had a disagreement with the steward. I pictured him as a coat. It went very well, until I looked for his moth.",
        },
        {
          label: "“Tuesday. I insist.” Loom a little.",
          tone: "demon",
          reply: "You come right up to the desk and lean on it. You’ve broken generals like this. She looks up, and up. “I… it isn’t…” “TUESDAY,” you say. “NO!” says Xiu Yin. It goes off like a slate coming down. Two floors below, somebody drops a ladder. The pigeons leave. She stands there, breathing, with her eyes enormous, and listens to it going away across the valley. “Good,” you say, and you take your hands off her desk. She holds on to your sleeve. “Would you do that again?” says Xiu Yin. “I wasn’t ready. I think it’s got a lower one underneath.”",
        },
      ],
    },
    {
      id: "xiuyin_vs_screen",
      place: { art: "halls/jade_pavilion_3", name: "Behind the painted screen" },
      hour: "night",
      find: "There are two hundred guests in the pavilion tonight, and all of them have to do with salt. After an hour you step behind the big painted screen, only to breathe, and somebody’s there. She has a cushion, a book, and a plate of dumplings in two rows. “It’s occupied,” whispers Xiu Yin, and then she sees who it is. She’s in her good robe. “I said that I’d attend,” she says with dignity. “I’m in the room. I checked it on the plan.” On the other side somebody laughs like a dropped tray. She closes her eyes until it’s over. Then she looks at you, and at the cushion, and moves up by exactly half.",
      answers: [
        {
          label: "Sit down. Have a dumpling.",
          tone: "righteous",
          reply: "They’re in pairs, you find: the one that you’d like, and the one that she would. She turns a page. You lean your head against the back of a painted crane. The salt goes on, and on. By and by you notice that you’re both breathing at the same rate, and that she’s noticed too, and is trying not to let it make her go faster. You’re missed after most of an hour. “He was HERE,” says a voice. “He’s in the room,” murmurs Xiu Yin, not lifting her eyes from the book. She pushes over the last dumpling. It’s one of hers.",
        },
        {
          label: "“What’s going on out there?”",
          tone: "neutral",
          reply: "She doesn’t need to look. She tips her head. “The one by the door has new shoes, and he’s sorry he bought them. Those two are in love, and only one of them’s been told.” She takes a small bite. “The fat bass is about to say something about his mine. …There. And nobody’s answered him. That’s the third time.” She puts down the dumpling. You see her suffer. Then she gets up, and straightens her sash, and goes out round the end of the screen, into all of it. “Was it a deep one?” you hear her say. “Your mine?”",
          later: "The gentleman with the mine has sent me a piece of it. It’s salt. It’s in the shape of a bear, more or less. I’ve… mm. I’ve put it by the window.",
        },
        {
          label: "Pick up the screen. Walk out.",
          tone: "demon",
          reply: "It’s eight feet long, with forty cranes on it. You take the middle, and you begin to go sideways. She understands at once. She gathers up the cushion and the plate, and comes with you, taking tiny steps. It takes some time to get across a pavilion like that. The talk dies away as you go by, and starts up behind you. “Is that screen…” says somebody. “It’s artistic,” says somebody else. You stop once, near the fish, and an arm comes out and takes one. When you’ve got as far as the garden Xiu Yin sets down the plate on the grass, very carefully, and laughs until she hiccups.",
          later: "They’ve asked whether the walking screen could come to the autumn reception as well. I’ve said that I’d have to consult the cranes.",
        },
      ],
    },
    {
      id: "xiuyin_vs_ants",
      place: DESK,
      hour: "day",
      find: "The master mason’s in the doorway with his hat in his hands. He’s been there since the last bell, by the look of the hat. “Shh,” Xiu Yin tells you both, without looking round. She’s built a bridge. It goes from the edge of the window to the leg of the desk by way of two rulers, a flute case and eleven pencils, and it’s in use. “They come across at this hour,” she whispers. “They always have. And I’d put the new aqueduct right on top of their road.” There’s an ant at the crown of the arch, carrying a crumb three times the size of himself. He stops. The three of you lean in.",
      answers: [
        {
          label: "Wait till they’re all across.",
          tone: "righteous",
          reply: "He puts down the crumb, and walks round it, and picks up the other end. “That’s how I’d do it,” says the mason, in spite of himself. There are four hundred and six of them. By the second hundred the mason has a pencil out and is propping up the south side, where it dips. When the last one’s down, a small one, late, with nothing, Xiu Yin lets her breath go. She slides out the aqueduct from underneath, and hands it over. “I’ve moved it a yard to the left,” she says. The mason looks at it for some while. “I’ll tell the lads that it’s on account of the traffic,” he says.",
          later: "The mason came back in his dinner hour. He didn’t want anything. He stood by the desk until ten past, and said, “They’re late today,” and went away.",
        },
        {
          label: "“It wants a second lane.”",
          tone: "neutral",
          reply: "She turns round. She’s looking at you as she does when somebody plays the right note by accident. “For the ones going HOME,” says Xiu Yin. “I’d wondered why they were bumping their heads.” You hold the flute case. The mason’s made to hold a ruler. She sets down the last pencil with her eyes half shut, and there’s a muddle on the arch, and a sort of consultation; and then they part, one line up and one line down, touching feelers as they go by. “They’re saying good afternoon,” breathes Xiu Yin. The mason’s got a tear in his eye. He says it’s the chalk.",
        },
        {
          label: "Put a crumb on the mason’s boot.",
          tone: "demon",
          reply: "The leader stops on the arch. He waves his feelers about. Then he comes down off the bridge, and turns left, and after him comes the entire army of the south window, in single file, across the floor. “Here,” says the mason. “HERE.” He’s a man who’s hung off the Pagoda by one arm. He doesn’t dare move. “Thank you, Master Ge,” says Xiu Yin, lifting the aqueduct out from under the rulers, and blowing on it. “Please could you stay just as you are until they’ve finished?” She reads him the measurements while he waits. He agrees to all of them.",
        },
      ],
    },
    {
      id: "xiuyin_vs_pans",
      place: { art: "halls/spirit_kitchen_3", name: "The kitchens, after lunch" },
      hour: "day",
      find: "Something’s going ‘tonk’ in the kitchens. It goes ‘tonk’, and there’s a pause, and it goes ‘tink’. You find Xiu Yin on a stool in front of the great rack where they hang the pans. There are forty of them. She has a ladle, and a piece of chalk behind each ear, and she’s taken every last one down and hung it up in another place. “The boy runs a stick along them,” she says. “Every day, when he’s let out. It’s been… mm. It’s been a very ugly chord. For a year.” She gives a frying pan a tap, and winces, and looks at you over her shoulder. “I’ve got one left over,” she says.",
      answers: [
        {
          label: "Take the spoon. Hit what she points at.",
          tone: "righteous",
          reply: "She points. You hit. She points again, quicker. It’s the milk pan, and the thing for poaching fish, and that dented one that nobody owns up to; and it’s rather stately, and then it isn’t. Somewhere along the bottom row you hear that it’s a tune, and she’s smiling, pointing with both hands, up on her toes on the stool. When you stop, the whole kitchen’s in the doorway with its sleeves rolled up. “That’s the soup song,” says the cook. “My mother sang that.” “I know,” says Xiu Yin. “You hum it on Wednesdays. You leave out the end.”",
        },
        {
          label: "“What’s wrong with that last one?”",
          tone: "neutral",
          reply: "She brings it to you. It’s a little black pot with a crack in its lip. “It’s flat,” says Xiu Yin. “It’s flat wherever I put it.” She taps it, and you both listen. It’s a small, sad, obstinate sort of note. The cook comes past with a tray. “That’s the first one I ever bought,” she says. “I burnt everything in it.” Xiu Yin stands there. She counts to three. Then she takes down all forty, and she begins again, with the black pot in the middle, and tunes the rest of them to that.",
          later: "The boy ran his stick along the pans today. He got to the little black one, and he stopped, and went back, and hit it again. I was under the table. I can explain that.",
        },
        {
          label: "Run the ladle along the whole lot.",
          tone: "demon",
          reply: "You do it as a boy would, at a run, from the big copper to the egg pan. It goes up like a flock of something. It’s glorious. It rings round the tiles, and gets into the cups, and the cat goes straight up a curtain. Xiu Yin’s standing on the stool with both of her hands spread, as though it were coming down on her like rain. “Again,” she says. You go back the other way. “AGAIN!” She’s got a ladle too. The cook finds the pair of you there when she comes to start the supper, and she leans on the door, and beats time on it with her clog.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "xiuyin_v_misprint",
      ask: "What are you smiling at?",
      line: "A misprint. *She turns the book round for you, with her finger under it.* “The General embraced his weeping mother, and ate her.” It ought to be “and left”. It’s been in the library for two hundred years, and nobody’s said a word. I… mm. I collect them. I’ve got forty-one.",
      replies: [
        { say: "What’s the best one?", back: "“He was a man of few worms.” *Her voice is quite steady. Her shoulders aren’t.* It’s on a tomb, at Willow Ferry. They offered to recut it. His widow said, no, leave it, he’d have been so pleased. I go and pay my respects.", later: "I’ve found you another. It’s on the board by the fishpond. “Kindly do not feed the elders after dusk.” I believe it’s meant to say eels." },
        { say: "Shouldn’t you be correcting it?", back: "I went down with the knife and the good ink, the first time. I’d got the page open. And then I thought of somebody coming upon it, at the end of a long day. *She closes the book, the way one closes a door on a sleeping cat.* Precise term: a public good." },
      ],
    },
    {
      id: "xiuyin_v_box",
      after: "xiuyin_v_misprint",
      ask: "May I see the box you keep them in?",
      line: "It’s this one. They’re in order. That end’s for cruelty, and this end’s for kindness. *There’s a gap, and then one, all by itself, at the kind end. It’s in your handwriting.* You wrote to me in the spring. “I’ll see you at noon.” Only you’d put… mm. You’d put “moon”.",
      replies: [
        { say: "Perhaps I meant it.", back: "*One. Two. Three.* I went. I knew that it was a slip of the brush. But I went and sat on the roof that night, in case, with two cushions. *She puts the lid on the box.* It was a very good one. I described it to the other cushion.", later: "There’s a moon on Thursday. I’m not proposing a time. I only mention that the cushions are in the cupboard by the stairs." },
        { say: "I’ll take more care in future.", back: "Please don’t! *It’s much too quick. She lines the box up with the edge of the desk.* I mean that one can overdo it. Accuracy. I’ve got a great deal of my own, and it’s never once made me run up a flight of stairs." },
      ],
    },
    {
      id: "xiuyin_v_ferry",
      ask: "What’s the best thing you ever built?",
      line: "It’s very small. There’s a ferryman below the Sanctuary who’s deaf. People would ring the bell on the far bank, and he’d never know, he’d just sit there. So I drew him one line. When anybody rings, now, the tea shivers in his cup. *She holds up a finger and thumb, a crumb apart.* That’s the whole ward.",
      replies: [
        { say: "However did you think of it?", back: "I was on the far bank. It had been… mm. Since morning. I’d rung the bell, and he hadn’t come, and one’s supposed to shout. *She looks at her hands.* So there was he, who couldn’t hear, and there was I. It was a very wide river. I’d time to think." },
        { say: "What did he say to you?", back: "Nothing. He rowed over, and he looked at the cup, and at me. I’d got a sentence ready, and it wasn’t any use to him. So neither of us had anything to say, and we were so relieved about it. He took me across twice.", later: "I went down by the ferry, to see if the ward was holding. He’d put out a second cup. It wasn’t for the ward." },
      ],
    },
    {
      id: "xiuyin_v_scale",
      ask: "Is there anything that you can’t draw?",
      line: "People. *She turns the great plan to the light, and there’s one on it, by the bridge, standing up very straight.* One has to put somebody in, for the scale. The bridge took me an hour. He took me the whole of Monday. Han Feng asked why there was a spoon in the road.",
      replies: [
        { say: "He’s got my shoulders.", back: "*It goes extremely quiet.* He has to be some height. I’d measured yours. By eye! From here. It saved time. *She’s trying to cover him with the ink bottle.* You’re on all of them. You’re on the drains.", later: "The masons have started to wish your little man good morning. They’d like to know if he’s getting enough to eat." },
        { say: "Draw me one now.", back: "*It takes some while. She has the tip of her tongue between her teeth.* There. That’s you. That’s… I think it’s an arm. *She looks at the paper. She looks at you, all the way up and all the way down.* I’m so very sorry." },
      ],
    },
    {
      id: "xiuyin_v_interrupted",
      ask: "What did you miss, those years in the Pavilion?",
      line: "Being interrupted. *She doesn’t stop to count, for once.* One would think that it’d be heaven. You can finish every thought that you begin! I finished all of them, for three years. It’s horrible. You get to the end, and there’s only you there.",
      replies: [
        { say: "Then I’ll interrupt you more.", back: "You’re very good at it already. You come in just when I’ve got to the… *You put your hand over hers.* To the… Mm. *It’s gone, whatever it was. She has the look of somebody who’s been let out early.*", later: "I had a truly important thought on Tuesday. I left the door open for you the whole of the afternoon. I’ve still got it, if you’d like to ruin it." },
        { say: "Who was the first to do it?", back: "A pigeon. It came down the chimney, into my soup, in a temper. I’d said four words to it, out loud, before I’d noticed that I was talking. *Her ears are getting warm.* One of the four I’d only ever seen in a book." },
      ],
    },
    {
      id: "xiuyin_v_word",
      after: "xiuyin_v_interrupted",
      by: 1,
      ask: "What was the word that you said to the pigeon?",
      line: "I can’t tell you that. *She looks at the door, all the same.* It was in a footnote to the Siege of Nine Gates. The soldiers kept shouting it from the wall. There was no explanation. I’d always supposed that it was a kind of… mm. A kind of catapult.",
      replies: [
        { say: "And is it a kind of catapult?", back: "It isn’t, no. I found out at dinner. I said, “Grandmother, is it true that they brought up forty of them?” *She presses her palms to her cheeks.* She put down her spoon. She thought about it. She said, “Not all at once, child.”" },
        { say: "Say it to me. Quietly.", back: "*She leans over. Her breath’s against your ear, and then there’s one syllable, beautifully produced.* …Oh. I’ve been wanting to do that for years. There’s never been anybody whom it fitted. It doesn’t fit you, either. I feel so much TALLER.", later: "I said it again. The word. It was to the Minister of Canals. He’d his back to me, at the other end of the corridor, and I didn’t give it any sound. But I was facing him." },
      ],
    },
    {
      id: "xiuyin_v_ruin",
      ask: "Which is better, the plan or the building?",
      line: "The building, when they’ve spoilt it. *She’s aware of how that sounds.* Fifty years on. When somebody’s cut a door in the wrong place, and there’s washing out, and a goat. A plan only knows what I know. A house knows about the goat.",
      replies: [
        { say: "What have they done to yours?", back: "I drew a well-house, once, below the Sanctuary. It was perfect. They’ve put a cat hole through the south face. It’s round! I went the whole way there to complain. *She folds her hands in her lap.* I’d brought notes. And he came out through it at four o’clock, and yawned, and it was suddenly in exactly the right place.", later: "There’s a second hole in my well-house. It’s low down, and very small. I infer kittens." },
        { say: "Is it the same with people?", back: "Mm. *Your sleeve’s been lying across her ruled page this whole time, and it’s smudged the entire north side. She considers the damage.* I was very well drawn. I don’t think that anybody had ever lived in it." },
      ],
    },
    {
      id: "xiuyin_v_nod",
      ask: "Is there anyone here you’d like to know better?",
      line: "Bai Zhan. We’re both on the north wall at dusk. We have been since the thaw. He nods, and I nod. I thought, it’s time that one of us spoke. So I made a list of subjects. *She shows you. It’s a long, handsome sheet of paper, and it says “1. Nodding.”*",
      replies: [
        { say: "Take him a cup of tea.", back: "And then we’d both be… holding something. Oh, that’s clever. That’s half of it done. *She’s writing it down.* I needn’t say anything about it, need I? It’s tea. It’s its own remark.", later: "I took Bai Zhan his tea. He said, “Hot.” I said, “Yes.” We were both rather shaken. And then he said, “Seventeen crows,” and {name}, I’d got seventeen as well." },
        { say: "Perhaps he likes it as it is.", back: "I’d thought of that. That he might be standing there with a list of his own. *She thinks, and her face clears, line by line.* Then we needn’t! We’ve both got one, and we both know. It’s practically a conversation. I’ll nod a little lower tonight, so that he’ll see I’ve understood." },
      ],
    },
    {
      id: "xiuyin_v_boot",
      ask: "What would you change about me?",
      line: "Your left boot. *It’s out before she can catch it.* It’s a finger looser than the other. You’ve been walking round it for so long that the whole of you has gone very slightly… mm. It’s charming. It’s ruining your hip.",
      replies: [
        { say: "And apart from the boot?", back: "*She wants to be fair to the question. She takes a clean sheet, and writes “2.”, and looks at you. She looks for so long that the ink dries on the brush.* I’d need more time. Could I… would it be all right if I kept you until Friday?", later: "I’ve finished. It’s everything that I’d change. *She gives you the sheet, folded in three. It says “1. Boot.”*" },
        { say: "Fix it, then.", back: "*She’s down on the floor with an awl and a scrap of felt, and has the heel in her lap, before it comes to her that there’s a leg in it.* Oh. I’m… I’m in the middle now. I’d better just… Please don’t look down. I can hear you looking down." },
      ],
    },
    {
      id: "xiuyin_v_stuck",
      ask: "What’s it like, when the words won’t come?",
      line: "They’re all there. That’s what nobody… mm. It’s a narrow door, and they’ve all got to it at the same time. And I can see somebody being patient. *She draws one line down the margin.* That’s the worst of it. Being patient has a face.",
      replies: [
        { say: "Which face should I do?", back: "The one that you’ve got. You look at something else. You pour the tea. You did it on the very first day, and I thought, he isn’t waiting for me, he’s only here. *It’s a long pause, and nothing’s stuck in it.* That was the end of the sentence. I just liked it." },
        { say: "Does anything help?", back: "Somebody else having it. There was an ambassador at the spring audience who couldn’t get over “propitious”. Four times. I was behind a pillar, and I did it with him, under my breath, till he’d got across. He looked all round the hall. I’ve never been so fond of a stranger.", later: "The ambassador’s found out who was behind the pillar. He’s sent me a list of the words that he can’t do. We’ve got three the same! He suggests that we take turns." },
      ],
    },
    {
      id: "xiuyin_v_light",
      ask: "What did you think, when you first saw me?",
      when: { chapter: 3 },
      line: "That you were in the light. *She listens to that, and is horrified.* I mean that you were standing in it. In the court, under my window. I was reading, and I’d got to a very good part.",
      replies: [
        { say: "And then what?", back: "You moved out of the way. And I’d got the light back, and I… mm. I read the same line eleven times. It was about drainage. *She’s folding the corner of her sleeve into smaller and smaller squares.* I’d thought until then that I was very interested in drainage.", later: "I came across that book again. I’ve read the line about the drains. All the way to the end, this time. It isn’t nearly as good as I remembered." },
        { say: "What was I doing down there?", back: "Eating a pear. *She can see it; it’s quite plain that she’s been able to see it ever since.* Very badly. You hadn’t got a cloth. You looked about to see if anybody was watching, and then you wiped your hand on a statue. I thought, oh, good. He’s one of us." },
      ],
    },
    {
      id: "xiuyin_v_dark",
      night: true,
      ask: "Why do you talk so much more in the dark?",
      line: "You can’t see my ears. *One finger’s drawing something down the length of your back, slowly, with great exactness.* And there’s no face to look out for. I’ve said more to this pillow since the spring than I’ve said in council in my life. It’s a very good listener. It’s… mm. It’s mostly you.",
      replies: [
        { say: "What’s that you’re drawing?", back: "A bridge. Hold still, you’re the paper. *The finger stops halfway, goes back, and makes one small upright mark.* That’s you, for the scale. And that’s… *Another, close beside it. It takes her longer.* I’ve never had to put in two before. It changes the whole load.", later: "I’ve been doing a real one. A bridge. And I’d put two people on it before I’d thought. The masons asked who the other spoon was." },
        { say: "Your ears are hot. I can feel them.", back: "That’s not fair. That’s a different instrument. *But she hasn’t moved. If anything she’s turned her head, so that it’s easier for you.* Say something into that one, {name}. It needn’t be clever. I’d like to find out how far down it goes." },
      ],
    },
  ],
  favours: [
    {
      id: "xiuyin_vf_cloak",
      title: "A cloak that doesn’t rustle",
      glyph: "靜",
      ask: "Why are you holding your sleeve to your ear?",
      asked: "“I’m listening to it,” says Xiu Yin. She rubs the hem between two fingers, and frowns. “Cotton goes ‘shh’. That’s silk. It’s like somebody folding up a letter.” There’s a heap of cloth beside her, sorted from loud to less loud.\n\n“There’s a little court above the tree line, with a plum in it. It snows there most of the year. It’s so quiet, {name}. I’ve got the idea that if one stood perfectly still one might hear it land.” She puts down the sleeve. “I’ve been up there four times. I kept still. I held my breath until I saw spots. And all that I’ve ever heard is my own coat.” She counts to three. “My collar CREAKED,” says Xiu Yin, with real bitterness.",
      answers: [
        { label: "“I’ll come too. I’ll hold my breath.”", tone: "righteous", reply: "She looks pleased, and then a little anxious. “You whistle,” she says. “At the end of the out-breath. On the left side.” You weren’t aware of it. “It’s only very soft. I’m… mm. I’m fond of it.” She has written *mint, for his nose* on her list, and gone back, and crossed it out again. “I’d sooner hear both,” says Xiu Yin." },
        { label: "“What do you suppose it sounds like?”", tone: "neutral", reply: "She has a page of guesses. Of course she has. *A cat, changing its mind. Somebody deciding not to say it. Flour, to a mouse.* Old Pei’s down as having said that it would be blue. She turns it round, and gives you the brush, and doesn’t look while you’re writing yours. Then she does look. She reads it twice. “Oh, I hope so,” says Xiu Yin." },
        { label: "“I’ll have the mountain silenced.”", tone: "demon", reply: "“You can’t. There’s the bell.” The bell, you say. “And the kennels? And the forge? And Lu Chen?” All of it, by decree, until the thing’s landed. She has both her hands over her mouth. “There’s the RIVER,” she says between her fingers. You tell her that you’ll have a word with it. She doesn’t make a sound, laughing; but the pencils are rattling in the jar." },
      ],
      needs: [
        { kind: "resource", key: "fog_hare_fur", qty: 8, use: "The collar. Hares are quiet for a living" },
        { kind: "resource", key: "yak_wool", qty: 6, use: "Woven slack, it’s got nothing to say" },
        { kind: "resource", key: "dew_grass", qty: 12, use: "The green. It won’t stiffen the cloth" },
      ],
      bring: "Give her the quiet things",
      made: [
        "It’s dark green, right down to the snow, with a deep white collar, and she tests it by walking up behind Old Pei. He doesn’t turn round. She does it four times.\n\nThen you go up. There’s the court, with its wall and its tiles all rounded off in white, and the old plum in red flower as if nobody had told it. She stands under it with her hands folded in front of her. She’s as still as a post. The flakes come down, big, and slow, and in no hurry, and settle in her hair. You see her eyes go wide.\n\nYou can’t hear a thing. But she’s got hold of your hand, and every time she hears one she presses it. *There. There. There, and there.* And in between, on the left side, very softly, you whistle.",
        "It’s dark green, right down to the snow, with a deep white collar, and she tests it by walking up behind Old Pei. He doesn’t turn round. She does it four times.\n\nThen you go up. There’s the court, all rounded off in white, and the old plum in red flower as if nobody had told it. She stands under it with her hands folded and her head a little on one side, and the flakes come down, big and slow, and settle in her hair. Nothing moves. The breath smokes at her lips, and stops.\n\n“Oh,” says Xiu Yin.\n\nShe doesn’t say anything more until you’re nearly home. “It wasn’t the cat,” she tells you then. “It’s like when you’ve got a baby off to sleep, and you’re going down the stairs. And you’re still listening.” She walks on a little way. “I put a tick by yours,” she says. “It was the nearest.”",
        "It’s dark green, right down to the snow, with a deep white collar, and she tests it by walking up behind Old Pei. He doesn’t turn round. She does it four times.\n\nThe edict goes out at noon. By dusk there isn’t a bell, or a dog, or a hammer. The cook’s standing in the kitchen with a lid in each hand. Lu Chen’s sitting on his. All over the mountain they’ve come to the windows, four thousand people with their mouths shut, watching it fall. She stands in the little white court under the red plum, with her hands folded, and snow in her hair.\n\nAnd you hear it. Everybody does. It’s the smallest thing in the world. There’s a sort of sigh from the whole valley, and somebody down by the gate says, quite distinctly, “Well, I never.” “That’s what it was for me, too,” whispers Xiu Yin.",
      ],
      thanks: [
        { label: "Say nothing. Stay as long as she does.", tone: "righteous", reply: "It’s a good hour. You lose your feet first. There’s a white line along your shoulders, and another along hers, and by and by there’s only the one line, going across both. When she does move it’s to turn her head and look at you, as though you were something that she’d heard. “People always say, ‘Shall we go in?’” says Xiu Yin. “You didn’t.” You can’t; your boots have frozen down. She has to fetch the kettle." },
        { label: "Drop a handful down her collar.", tone: "neutral", reply: "There’s a silence then, of a very high quality. She doesn’t shriek. Her eyes get rounder, and rounder, and you see it arrive in the small of her back. “I see,” says Xiu Yin. She stoops, and picks up some snow. She takes some time over it. It’s a perfect sphere. She steps back four paces, wets her finger to find the wind, corrects for it, and gets you exactly in the ear. “That,” she says, glowing, “is what THAT sounds like.”" },
        { label: "Open your cloak. “You’ve gone blue.”", tone: "demon", reply: "“It’s within the normal…” says Xiu Yin, and her teeth click. She looks at the space in there. She comes and stands in it, with her back against you, extremely straight, and you shut it round the two of you, green and all. It’s some time before she says anything. “I can hear your heart,” she tells the plum tree. “It’s a great deal louder than the snow.” A flake lands on her nose. “I’d meant to concentrate,” says Xiu Yin, and shuts her eyes." },
      ],
      look: "winter",
    },
    {
      id: "xiuyin_vf_desk",
      title: "A desk for the stairs",
      glyph: "案",
      ask: "Who do you keep looking at, on the stairs?",
      asked: "“Don’t turn round,” says Xiu Yin. You’ve been sitting in at the back while she takes six apprentices through the Third Lattice. There’s nobody on the stairs that you can see. “They come on Tuesdays, when I begin. They take their shoes off. And they go when I say, ‘Are there any questions?’”\n\nShe squares up the six brushes. “I told the class that a line’s only a dot that went for a walk. Nobody in here laughed. Somebody did out there.” One, two, three. “They stand for two hours. I’ve thought of saying, ‘Do come in.’ But I know what I’d have done if anyone had said that to me. I’d have gone home until I was thirty.” She looks at the bare boards of the landing. “If there happened to be a desk, though,” says Xiu Yin. “A small one. If somebody had only… mm. Left it there.”",
      answers: [
        { label: "“Face it towards the way out.”", tone: "righteous", reply: "She looks at you for longer than she usually allows herself. “So that they could always go,” she says. “So they’d know it.” She pulls the paper over. “I sat like that at Grandmother’s dinners. Nobody ever asked me why. They only said, what a funny place to put her chair.” She draws the landing, and the desk, and an arrow going down the stair. She letters it, very small: *exit, not watched.*" },
        { label: "“Leave a question in it.”", tone: "neutral", reply: "“An easy one,” says Xiu Yin at once. She cuts a slip. She writes, and crosses it out, and writes. It’s the best part of an hour before she shows you. *What is your favourite shape?* “It’s a serious question,” she says, seeing your face. “I’ve always wanted to know, and people never tell me.” You ask what hers is. “Seven sides,” says Xiu Yin. “It doesn’t fit with anything. It does its very best.”" },
        { label: "“I’ll put my seal on it. ‘Reserved.’”", tone: "demon", reply: "“They’d be terrified.” Everybody else will be, you point out. Nobody will dare to move it. She thinks about the monitor on the fourth floor, who tidies. She thinks about him for some time, and then she’s lit the wax before you’ve got your ring off. “Not too frightening, please,” says Xiu Yin, holding the desk lid steady for you. “Could you put it on a little crooked? As though you’d been… mm. As though you’d been thinking of something nice?”" },
      ],
      needs: [
        { kind: "resource", key: "camphor_wood", qty: 8, use: "It smells of school, but of a kind one" },
        { kind: "resource", key: "lodestone", qty: 2, use: "Set in the lid, so that it won’t bang" },
        { kind: "resource", key: "spirit_ink", qty: 3, use: "A full pot. One’s braver with a full pot" },
      ],
      bring: "Build it with her",
      made: [
        "It’s a pretty little desk. She’s made it the right height for a child of nine. You carry it out on the Monday night, and set it down facing the stairs.\n\nOn Tuesday the lesson goes on, and nobody comes in. Xiu Yin draws, with her back very straight. Towards the end there’s a creak out there, a long one, as though something large were being let down on to something small. “Are there any questions?” she asks the wall. She waits. No feet go.\n\nSo you lean out and look. It’s Sergeant Bo, from the gate. He’s forty-six. He’s got a nose like a ploughshare, and his knees are up beside his ears, and his boots are side by side on the step below. He looks at the way out, right in front of him, and then at you. “I was only passing,” says Sergeant Bo. He clears his throat. “She goes a bit quick in the middle.”",
        "It’s a pretty little desk. She’s made it the right height for a child of nine. You carry it out on the Monday night, and she puts in the question, and shuts the lid, and opens it to see if the question’s still there.\n\nOn Tuesday she teaches with her back to the door. There’s one long creak from the landing. That’s all. When the class has gone she goes out in her stockings. There’s nobody there, and the lid’s down. It opens without a sound.\n\nUnder her neat line there’s another, in letters as big as walnuts, that have been gone over and over. *CARTWEEL. BO. GATE.* “That’s Sergeant Bo,” you say. He’s forty-six, and he once stopped a bull with his head. She’s holding it by the edges. “He’s right,” says Xiu Yin. “It is. It’s the only shape that… oh, he’s so RIGHT.” She’s already cutting another slip.",
        "It’s a pretty little desk. She’s made it the right height for a child of nine. You carry it out on the Monday night. *RESERVED*, says the lid, in red, a little crooked.\n\nOn Tuesday, a quarter of the way into the Third Lattice, she stops. Somebody’s breathing out there, but he’s standing to attention. You look. It’s Sergeant Bo, from the gate, forty-six, with a nose like a ploughshare. He’s got his boots in one hand and his halberd in the other. “Saw the seal, sir,” he says, staring straight ahead. “Thought somebody ought to guard it.”\n\nXiu Yin has come up behind you. You feel her count to three. “Sergeant,” she says, “would you mind… mm. Would you mind guarding it from the inside?” He thinks about that. He gives you the halberd. He lets himself down behind that desk by inches, until his knees are up beside his ears, and he folds his great hands on the lid. “Carry on, miss,” whispers Sergeant Bo.",
      ],
      thanks: [
        { label: "“That’s your school, you know.”", tone: "righteous", reply: "“It’s a desk,” says Xiu Yin. “It’s one man.” But she’s stopped with the chalk in her hand. She’s wanted a room, with a window, and one rule; you’ve heard her say so. She looks through the door at the back of a large red neck, bent over. He’s breathing through his mouth. He’s doing a B. “I’d pictured them smaller,” she says faintly. Then she goes and shuts the window on the landing, so that he won’t be in a draught." },
        { label: "“He’ll need a bigger desk.”", tone: "neutral", reply: "She makes one. She makes it out of a door. And when she’s got it as far as the landing he goes pink, and turns his cap round, and says that if it’s all the same to her, miss, he’s got used to the other. She takes the door away again. She puts it on trestles, along the wall. The next Tuesday there’s Sergeant Bo in his little desk; and at the long one, not looking at anybody, with their clogs in their hands, are two laundresses and the man who does the lamps." },
        { label: "Take the step below him on Tuesday.", tone: "demon", reply: "Sergeant Bo looks down, and sees who’s sitting at his feet with a slate, and he tries to get up. The desk comes with him. “Sit,” you say. “I never understood the Third Lattice either.” There’s a rumble. It’s the Sergeant, thinking. “It’s only the Second one, sir,” he whispers, after a time, “with its coat on.” He draws it for you, with his tongue out. Inside the room Xiu Yin’s stopped talking. She’s holding on to the edge of the table, and she’s let them have it all to themselves." },
      ],
    },
  ],
  enough: [
    "I’ve run out of sentences. I had thirty, and I liked all of them. Shall we do something with our hands instead?",
    "Mm. That’s all of my news, back to the spring. Would you stay, and not talk? I’d like to do that with you for a bit.",
    "I need to go somewhere and have something happen to me. I’m told that you know of places.",
  ],
  bye: [
    "Good night. Or good… whichever it is. I meant the rest of it.",
    "I’ll listen till the fourth landing. After that it’s only stairs.",
    "I’m not going to say anything clever. I’ll think of it in an hour.",
    "Leave the door as it is. An inch. That’s yours.",
  ],
};
