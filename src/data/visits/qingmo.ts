import type { VisitWords } from "./types";

// Qing Mo when you go to her: six hundred years of knowing about things, and quite new to having them happen to her.
const ROOM = { art: "halls/scripture_tower_3", name: "The east wing, Scripture Tower" };

export const VISIT_QINGMO: VisitWords = {
  id: "qingmo",
  home: ROOM,
  hello: {
    morning: [
      "Good morning, Sect Master. I’ve been up since yesterday. Kindly don’t ask which one.",
      "Mind the third pile. It’s alphabetical, and it’s very easily offended.",
      "You’re early. Or I’m late. I have two almanacs here, and they aren’t on speaking terms.",
    ],
    day: [
      "Come in. Sit on Volume Six. It’s the only one that can bear the weight, or deserves it.",
      "Ah. I was about to look you up, and here you are, unabridged.",
      "One moment. *She finishes her sentence, and blots it, and smiles at it rather than at you.* There. Now I’m entirely yours.",
      "I’m not busy. I should like that witnessed. I’ve never said it before.",
    ],
    night: [
      "I thought that I knew the step. You miss out the fourth stair. Everyone else complains about it.",
      "It’s very late, and there’s one chair. I leave you to draw your own conclusions.",
      "Come round to this side of the lamp. You’re all outline over there.",
    ],
  },
  back: [
    "A second appearance on the same day. I shall have to go back and put ‘the first’ in front of the other one.",
    "Did you forget something? I do hope so. I’ve been looking for it, in case.",
  ],
  scenes: [
    {
      id: "qingmo_vs_sausage",
      place: { art: "cities/qingyun_market", name: "Butchers’ Row, Qingyun" },
      hour: "day",
      find: "There’s a queue all down Butchers’ Row, and at the head of it, on an upturned tub, sits the Chronicler of the Upper Court with a pot of paint. She had corrected one sign. It said FRESH TRIPE’S. The tripe-man had said, if she was that clever, she could do the lot. That was on Monday. “I have done forty-one,” says Qing Mo. Her eyes are glassy. “I’m held up. This gentleman wants ‘The Best Sausage in the World’. I don’t put my brush to a superlative without evidence.” There’s a plate beside her, with sticks on it. You count nine. The butcher is bringing out a tenth. “Sect Master,” she says faintly. “Would you care to testify?”",
      answers: [
        {
          label: "Eat it, and give evidence.",
          tone: "neutral",
          reply: "You chew. The row holds its breath. You’ve had a better one, you say at last, at a ford in the western hills, off a fire, in the rain. The butcher’s lip trembles. “Was it raining HARD?” says Qing Mo sharply. It was, you admit; and you hadn’t eaten for two days. “Then the witness was compromised.” She dips the brush. It goes up over the door in letters a foot high: THE BEST SAUSAGE IN THE WORLD, and beneath it, very small, *when dry.* The butcher weeps. She takes your arm all the way home, leaning on it a good deal. “Don’t walk so briskly,” she says. “I’m a primary source.”",
          later: "The butcher’s rival has written to me. He claims to be the best in the wet. I shall need you on Thursday, and some rain.",
        },
        {
          label: "“Put ‘Nobody has complained yet.’”",
          tone: "righteous",
          reply: "She repeats it under her breath. It’s accurate. She looks to the butcher, and he scratches his neck; he’d wanted something grander, he says. But he turns it over. His dad had the shop for forty years, he says, and his granddad before that, and it’s a fact, nobody ever did. By the time that she’s painted the last stroke there’s a crowd, and they’re reading it out to each other. The baker wants one now. So does the midwife. Qing Mo gets down stiffly off her tub. “I’ve composed epitaphs for nine emperors,” she says, “and I’d have been ashamed to put that on a single one of them.”",
        },
        {
          label: "“Out of my way. She’s with me.”",
          tone: "demon",
          reply: "You pick her up off the tub. There’s an outcry: the cooper has been there since dawn. You tell the cooper that he may take it up with the mountain. “This is an abduction,” remarks Qing Mo, over your shoulder, to the queue in general; “somebody ought to write it down.” She’s still got the brush in her hand, and as you go by she leans out and puts right the fishmonger, the inn and a wedding notice. At the bridge you set her on her feet. “That was high-handed, illegal, and four sausages too late,” says Qing Mo. She doesn’t let go of your collar.",
        },
      ],
    },
    {
      id: "qingmo_vs_hiccup",
      place: ROOM,
      find: "“Do come in,” says Qing Mo, with perfect dignity, and then she squeaks. You look about for a mouse. “I was,” she says. “*Hic.* It’s nothing. I was drinking tea and reading the minutes of the Board of Drains, and there was a pun.” She lays her fingertips together. “I’m to address the Guild of Notaries at four, on the solemnity of the written word. I have consulted the authorities. One of them recommends vinegar. One recommends standing on one’s *hic*. The third says to think about death.” She has been doing that since luncheon. “It isn’t *hic*,” says the Chronicler of the Upper Court. “It isn’t having the least effect.”",
      answers: [
        {
          label: "Frighten her.",
          tone: "demon",
          reply: "You pick up the Annals of the Western Marches, first edition, the only copy, and hold them out of the window. All the blood leaves her face. She doesn’t breathe. On that side it’s sixty feet, with a goat at the bottom. You count aloud to ten. You bring them in, and square them up on her desk. Silence. It goes on. She puts two fingers to her throat. “It’s stopped,” says Qing Mo, wondering. She comes round the desk, straightens your collar, and speaks into your ear, so low that it lifts the hair on your neck. “If you ever do that again I’ll put you down as SHORT.”",
          later: "The notaries were delighted. They said that I’d spoken of the written word like a woman who had just seen it dangled from a window.",
        },
        {
          label: "Hold the cup. She drinks upside down.",
          tone: "righteous",
          reply: "It’s what your cook used to do, you say, and you don’t remember who the cook was; only that it worked. So she takes out four hairpins, bends at the waist, and drinks from the far side of the cup, with your hand under her forehead and her hair all over the floor. It goes up her nose. She comes upright, scarlet, streaming, with a tea-leaf on one eyelid. You wait together. The lamp ticks. “It’s gone,” she says. Then she laughs, and she can’t leave off, and there it is again, *hic*, bright as a cricket. She goes to the notaries as she is. She’s told that the pauses were very moving.",
        },
        {
          label: "“What was the pun?”",
          tone: "neutral",
          reply: "She closes her eyes. “I had rather not. It’s about drains.” You wait. “The clerk was called to account for the overflow,” says Qing Mo, “and he said that it had been *hic*, he said that it was over his head.” You look at her. She looks at you. It isn’t good. It isn’t even nearly good. “It was a hundred and twenty years ago,” she says unsteadily. “It’s in the MINUTES. Somebody took it down. And then underneath, in another hand, it says, ‘Clerk fined.’” And you’re both gone. You have to hold on to a shelf. When the bell goes for four the hiccups have passed from her to you.",
        },
      ],
    },
    {
      id: "qingmo_vs_boat",
      place: { art: "spots/azure_spring", name: "The middle of the lake" },
      hour: "day",
      find: "There’s a small boat, out in the exact middle, going slowly round. There’s a parasol in it, and a pair of crossed ankles, and a book. You call. The book is lowered by an inch. “Good afternoon,” says Qing Mo. Her voice carries nicely over the water. “I’m quite all right. I put down the oars, in order to turn over.” She turns over another. “They’re by those reeds, I think. I saw them go. I was at rather a good part.” How long has she been there? She consults the sun. “Since chapter two,” she says. It’s a thick book. There’s a duck on the stern, asleep. “I ought to tell you,” says Qing Mo, “that I can’t swim. I’ve only read about it.”",
      answers: [
        {
          label: "Swim out to her.",
          tone: "demon",
          reply: "You go in as you are. It’s colder than it looks. When you come up under the bow and get your elbows over it, she puts a ribbon in her place, and moves the parasol so as to shade you. “You’re dripping on the Fourth Dynasty,” she says. Will she have a tow? She has six chapters left. In the end you hang there by one arm, with a lily on your head, while she reads you the siege of Tall Willow in her very best voice, doing the elephants. It’s sunset when you push her in to shore. “I’d like it noted,” says Qing Mo, “that I never once called for help.”",
        },
        {
          label: "Fish the oars out. Row to her.",
          tone: "righteous",
          reply: "You find them in the reeds, and a skiff, and pull out to her. She thanks you. She holds one of them by the wrong end. You wait. “I came out here on a wind,” she says, “if you want the whole truth.” So you change boats, and sit behind her, and put your hands over hers. In; back; out. It goes sideways. The duck gets off. “It’s perfectly clear on paper,” she says between her teeth. But there’s a pull, about the tenth, where the whole boat lifts and runs, and she cries out like a girl of eight. She does it all the way in. She’s left her book on the seat, face down, in the wet.",
          later: "I have blisters, Sect Master. I’ve shown them to four people. I went round the island and back, and I only hit it once.",
        },
        {
          label: "“How does it end?”",
          tone: "neutral",
          reply: "“I don’t know yet!” she calls. You sit down on the bank. You could go for a rope, you say, or she could read you the rest. There’s a pause, out on the water. “It’s about a tax,” she warns you. You take off your boots. It’s about a tax on windows; and there’s a widow with nineteen of them, and an inspector who can’t count past ten without looking at her. You’ve never been so gripped. By chapter eight there are four fishermen beside you, and a boy up a tree. The wind gets up toward evening, and brings her in quite gently, right to your feet, at the word *nineteen.*",
        },
      ],
    },
    {
      id: "qingmo_vs_locked",
      place: { art: "halls/scripture_tower_3", name: "Under her window, in the rain" },
      hour: "night",
      find: "You nearly walk into her. She’s standing beneath the east wing, in the rain, in her stockings, with a shawl over her head. “I came out to see if it was raining,” says Qing Mo. “It is.” Behind her there’s an oak door four inches thick. You had it made for her yourself, with a lock to which there is a single key. “I was most insistent about that,” she says. “I remember being insistent.” You both look up. There’s a lit window, over the door, and on its sill, winking at you, there’s a small brass key. A drop runs down her nose, and hangs there, and falls. “There’s no need to say anything at all,” she says.",
      answers: [
        {
          label: "Carry her to your fire instead.",
          tone: "righteous",
          reply: "“I’m capable of walking,” says Qing Mo; and then she looks at the gravel, and at her stockings, and puts up her arms. She weighs about as much as a good dictionary. You put her in the chair by your stove, with her feet on the fender, steaming. She looks round at your shelf. There are four books on it. One’s upside down. She doesn’t say a word, and it plainly costs her a great deal. After an hour the rain’s stopped, and you offer to go up the wall for the key. “There’s no hurry,” says Qing Mo. She has got down the upside-down one, and she’s reading it that way.",
          later: "I’ve had a second key made. I haven’t decided where it ought to be kept. *She lays it down on the desk, on your side, and goes on writing.*",
        },
        {
          label: "Make a back. Up she goes.",
          tone: "neutral",
          reply: "She gets one wet foot on your knee, and one on your shoulder, and then, after an apology, one on your head. “I have described eleven sieges,” she says from above, “and it’s all ladders. Nobody ever mentions the drainpipe.” You hear her get a hand to the sill. You hear a *ting.* The key goes past your ear, and into the water-butt. There’s silence up there, while the rain falls. “Strictly speaking,” says Qing Mo’s voice, “I am now locked IN.” You roll up your sleeve. It’s a deep butt. She sits in the window with the lamp, to light you, and drops you down a biscuit now and then.",
        },
        {
          label: "Kick the door down.",
          tone: "demon",
          reply: "It takes you three. It’s an excellent door. At the third it goes over flat, like a drawbridge, with a boom that puts on lights as far as the kitchens, and all the dust of the east wing comes out to see. Qing Mo walks in over it in her stockings. She picks up a hinge, and looks at it. “I had only wanted someone to stand there and be wet with me,” she says; “a locksmith would have come at seven.” She sets the hinge on her desk, on top of a treaty. It’s there still. She uses it to keep her place; and when visitors ask, she tells them that it’s architectural.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "qingmo_v_index",
      ask: "Am I in the index?",
      line: "Naturally you are. An index is the only honest part of a book. The author may say what he likes in front; the index tells you what he kept coming back to. *She turns to the end, and runs down it with a silver nail.* ‘Sovereign, the. Breakfast, late for, 12, 40, 41, 43. Doors, does not knock at, passim. Hands: see Hands.’",
      replies: [
        { say: "Look up “Hands”, then.", back: "I don’t think that we need... *You’ve got there first. She regards the ceiling.* ‘Hands: see Sovereign, the.’ Yes. It goes round. It’s known as a circular reference, and it’s considered a grave fault. I had meant to break it before we went to press.", later: "A reader has complained that he followed ‘Hands’ for an entire afternoon, and never got out. I wrote back that I sympathised." },
        { say: "What do you come back to most?", back: "Strictly by the count? *She does it, moving her lips.* Rain. Then bread. And then there’s you; you’ve overtaken the Second Dynasty, and they were at it for three hundred years. I’ll have to put you in smaller type, or people will begin to talk." },
      ],
    },
    {
      id: "qingmo_v_hands",
      after: "qingmo_v_index",
      by: 0,
      ask: "Have you broken that circular reference?",
      line: "I tried. An entry has got to lead somewhere. So I sat down, and wrote ‘Hands’, and thought what it was that I had actually meant. *She has begun to put away pens that were put away already.* It came to a page and a half. There’s the time that you turned my lamp down, because you thought that I’d fallen asleep. I hadn’t. I was being a scholar about it.",
      replies: [
        { say: "Read me the page and a half.", back: "I could. Or I could give you the evidence, and you might write your own. *She holds out one hand across the desk, palm up, inky, and not altogether steady.* It’s poor practice to work from another man’s notes.", later: "‘Hands’ is now an appendix. It’s fourteen pages. I’ve marked it ‘In progress’, and I would thank you not to look so pleased." },
        { say: "You were awake?", back: "I’d been awake for an hour. You said ‘Good night, Qing Mo,’ very quietly, to a person who you believed couldn’t hear it. *She looks up.* I’ve handled a great many private papers. One hardly ever gets what somebody said when he thought that there’d be no record." },
      ],
    },
    {
      id: "qingmo_v_unread",
      ask: "Which book have you never finished?",
      line: "Shut the door. *You shut it.* ‘The Nine Rivers of Virtue.’ It’s the foundation of all our learning. I’ve written the standard introduction to it, and I have quoted from it before three emperors. I got to the second river when I was eleven. There was a wasp, or something. And after that it was simply too late to say so.",
      replies: [
        { say: "What do you say about it?", back: "‘One returns to it with fresh eyes.’ *She’s quite without shame.* I’ve said that for four hundred years, and learned men have nodded. It has lately struck me that none of THEM ever says what is in the third river. I’m beginning to suspect the whole profession.", later: "I asked old Dean Su, straight out, what happens in the fifth river. He turned grey. He said, ‘One returns to it with fresh eyes.’" },
        { say: "I’ll read it to you.", back: "Aloud? You’d hear the pages being cut, Sect Master. It’s my own copy. I had it bound in calf. *She takes down a large and beautiful volume, blows on it, and gives it to you with her eyes averted, like somebody handing over a body.*" },
      ],
    },
    {
      id: "qingmo_v_rivers",
      after: "qingmo_v_unread",
      ask: "Shall we try the third river?",
      line: "We might as well be hanged for it. *She has made tea, locked the door, and got her feet up.* I’ve cut the pages as far as the fourth. I haven’t looked. I did just happen to notice a picture. It’s a foundation of all our learning, Sect Master, and unless I’m mistaken there’s a man in it with his trousers on fire.",
      replies: [
        { say: "“‘Help!’ cried the sage.”", back: "It’s a COMEDY. *She’s got you by the sleeve, and is reading over your arm.* He falls in ALL of them. There are nine rivers, and he falls in every one. Four thousand commentaries! There’s a school of monks who fast at the third river! ...Go on. Go on, turn over, does he get his hat back?", later: "He gets his hat back. It’s in the ninth river, on a carp. I had to lie down on the floor, among the commentaries." },
        { say: "Somebody must have known.", back: "Everyone who ever finished it, I imagine. And each of them shut the book, looked round at all those grave faces, and thought, ‘Let them find it for themselves.’ *She turns to the flyleaf. There’s a row of tiny initials, in old ink.* Oh, look. They’ve signed. Give me that pen." },
      ],
    },
    {
      id: "qingmo_v_joke",
      ask: "Tell me a joke.",
      line: "I know nine hundred, with variants. Very well. A monk walks into an inn. It’d be the Two Carp, at Lower Ford; the story’s first recorded there. He has a goose beneath his arm. In the southern version it’s a duck, but that’s a copyist. The innkeeper says... *She stops.* You’re wearing the expression that people wear.",
      replies: [
        { say: "What does the innkeeper say?", back: "He says, ‘You can’t bring that pig in here.’ And the monk replies that it’s a goose. And the innkeeper says... I ought first to explain that the two words were at that period pronounced alike. *A silence.* It’s generally held to have been funnier before the vowel shift.", later: "I told the goose one to Tie Shan, without the vowel shift. He laughed so hard that he had to be let out. I’ve been thinking about it since. I believe that I was SKIPPING it." },
        { say: "Leave out the footnotes.", back: "All of them? *She considers it as one might consider going out without a skirt.* ‘A monk walked into an inn with a goose.’ It’s so bare. Anyone could dispute it. ...You’re leaning forward, though. Nobody has ever leaned forward at the Two Carp." },
      ],
    },
    {
      id: "qingmo_v_engaged",
      ask: "Were you ever going to be married?",
      line: "For ninety years. It’s quite true. I was engaged to Lord Bai Ju, who kept the Rainfall. It was thought suitable. We dined on the first of the month, and I believe that each of us was waiting for the other one to bring it up. One doesn’t like to press. Then there was a drought, and he lost interest in everything.",
      replies: [
        { say: "How did it end?", back: "By memorandum. ‘It has come to my notice that we are still engaged. Kindly advise.’ I advised. He sent back my umbrella. *There’s real affection in it.* He was a dear man. He knew the date of every shower for a thousand years, and I never saw him get wet in one.", later: "Lord Bai Ju has written, after two centuries. He wishes me joy, if applicable, and says that it’ll rain on Tuesday. He has never been wrong." },
        { say: "Did you love him?", back: "I liked to hear him say ‘drizzle’. *She gives it honest thought.* No. I had read about love, and I took it for one of those things that occur in the provinces. I was five hundred and some before anybody ever interrupted me. I remember that I put down my pen. I was simply furious. I’ve been furious ever since you came." },
      ],
    },
    {
      id: "qingmo_v_spoiler",
      ask: "Who’s the worst person to lend a book to?",
      line: "Xing Lan. I send her a murder every month, to rest her mind from the stars. She sends it back in a week. And on the title-page, in that dreadful hand, in case I should be anxious, she writes who did it. ‘It was the uncle, dear. I saw it as soon as I touched the parcel.’ She thinks it’s a KINDNESS.",
      replies: [
        { say: "Send her one with no ending.", back: "I did. I cut out the last chapter. It came back with the last chapter written in. *She breathes in through her nose.* It was better than the original. I’ve had to have it printed. The author has written to say that he doesn’t remember being so good, and is thinking of giving up drink.", later: "Xing Lan has returned another. All that she’s put is ‘Oh, POOR man.’ It’s been three days. I don’t dare to open it." },
        { say: "Have you told her that you mind?", back: "She would have foreseen it, and she hasn’t said. So she knows, and she knows I know, and she’s being tactful. We have been tactful about it since the reign of Jing. *A small, dry sigh.* I read them back to front now. One gets the hanging over, and then everybody slowly cheers up." },
      ],
    },
    {
      id: "qingmo_v_trumpets",
      ask: "What do you like that would surprise people?",
      line: "Noise. *She has looked behind her first.* I’ve lived for six hundred years in rooms where one takes one’s shoes off to turn a page. I like a village trumpet band. I like the sort with cymbals, Sect Master, and a fat man who has been at the wine. I’ve gone to the funerals of people I’d never met. I stood at the back, and I had to hold on to a wall for joy.",
      replies: [
        { say: "Which instrument would you play?", back: "The big gong. There’s no question. *Her hand has already closed on something that isn’t there.* The man at Lower Ford let me carry his. I didn’t strike it. I was asked if I would like to, and I said, ‘No, thank you.’ I have regretted eleven things in my life that weren’t crimes, and that’s the first of them." },
        { say: "I’ll have one sent for.", back: "Here? Under the tower? They’d wake the First Dynasty. *You see it dawn on her, slowly, like a lamp being carried up a stair.* There are nine floors. It would go straight up through all of them. The dust would come DOWN. No. No, it’s out of the question. Is Thursday any good?", later: "I’ve been asked who authorised eleven trumpeters in the reading room. I said that I couldn’t hear the question. *She’s radiant.* I still can’t, on the left." },
      ],
    },
    {
      id: "qingmo_v_hm",
      ask: "You’re making a list. Is it about me?",
      line: "It’s a glossary. You say ‘hm’. I had supposed that it was one word; there are at least six. This one’s ‘I have not been listening.’ This is ‘I’ve been listening, and he’s lying.’ The fourth is for soup. I’m doing it for the convenience of ambassadors. They come out of your study quite haggard.",
      replies: [
        { say: "Hm.", back: "That’s the second. No. Say it again. *She’s leaning over the desk, with her brush up and her head on one side.* It’s got a little rise at the end. That isn’t in here at all. When did you start doing THAT one? ...Has anybody else had it?", later: "I have traced the seventh ‘hm’. You only do it in this room. I’ve entered it under ‘rare, and possibly local’." },
        { say: "What’s the sixth?", back: "I haven’t got a gloss for it. *She turns the sheet about, so that you can’t read it, a little too late.* You did it on the stairs, on Friday, when I’d changed my hair, and you didn’t know that you had done it. I’ve put down the date, and ‘meaning uncertain’. I’m in no hurry to have it settled." },
      ],
    },
    {
      id: "qingmo_v_blank",
      ask: "Is there anything that you don’t remember?",
      line: "One afternoon. *She takes some time to go on.* I came on it when I was putting my own diaries in order. ‘Ninth of the sixth month. Nothing of importance took place. Kindly do not look.’ It’s in the binding ink, in my own hand, my left. I’ve taken an afternoon out of my own head, Sect Master. I haven’t the least idea what was in it. I only know that I asked politely.",
      replies: [
        { say: "Do you want to look?", back: "I could, in a week, with the right solvent. I’m a historian, I’d open anyone else’s like a shot. *She has her palm flat on the diary.* But some woman sat here once with something that she couldn’t carry, and she trusted the next person to come along. I’m the next person. It’s rather an honour. I’ll go on not looking.", later: "I’ve added a line to that page of mine, underneath. ‘Understood. All well here.’ I don’t know who I supposed would read it. I felt that she’d like to know." },
        { say: "Perhaps it was only a haircut.", back: "*It’s been so quiet that the laugh comes out as a bark.* It might have been! I had a fringe, in the third century. There are no portraits. I’ve always thought that odd. *She wipes beneath one eye with a knuckle, and leaves it black.* Three years I’ve been frightened of that page. I never thought of a fringe." },
      ],
    },
    {
      id: "qingmo_v_dance",
      ask: "Do you dance, Qing Mo?",
      line: "I know eleven dances. I learned them from the notation. The last person who could do ‘The Heron Reconsiders’ died in the reign of Wen, so I’m the greatest living exponent of it, and also the worst. *She smooths down a page of tiny footprints.* It’s for forty couples. I do it up here on a Sunday, with the chairs.",
      replies: [
        { say: "Put me in for one of the chairs.", back: "You’d have to be Second Gentleman. He’s generally that stool. *She’s on her feet, though, and holding her skirt out of the way.* On the third beat you see me, and think better of it. On the fifth you think better of THAT. ...Not so soon. There are two whole beats in which you’re supposed to regret it.", later: "You have ruined me for the stool, Sect Master. I went through the whole of the Heron on Sunday, and it never once reconsidered." },
        { say: "What’s it like, for forty?", back: "I can’t tell you. It’s written that ‘the floor was heard to breathe’. I’ve wondered about that for longer than there have been trousers. One can get all the steps from a book. *She looks at the chairs, in their two rows.* One can’t get thirty-nine other people laughing because the Duke has gone the wrong way." },
      ],
    },
  ],
  favours: [
    {
      id: "qingmo_vf_disguise",
      title: "An ordinary woman",
      glyph: "隐",
      ask: "Why are you studying washerwomen?",
      asked: "She’s got a dozen old scrolls open, all of them of people carrying baskets. “I want to go down to the night market,” says Qing Mo, “as nobody.” Whenever she sits down in a teahouse, everyone within ten feet begins to speak in complete sentences. They take their hats off. An old man once stopped in the middle of a really filthy story, and turned it into a proverb.\n\n“I’ve written what people said for six hundred years, Sect Master, and I’ve never once heard what they SAY.” So she’ll go in disguise, as an ordinary woman of the town. She has done the research. She shows you the sketch. There’s a gold dragon on the bosom, and two gold birds for the hair. “It’s from an unimpeachable source,” says Qing Mo. You look at the source’s date. It’s four hundred years old.",
      answers: [
        { label: "“You’ll be magnificent.”", tone: "righteous", reply: "“I’m not meant to be magnificent. I’m meant to be a Mrs Wang.” You say that Mrs Wang will be magnificent, then. She looks at you closely; and for once she can’t find the footnote. “You would tell me if there was anything amiss?” There’s one thing, you say. Mrs Wang would stoop a little. She tries it. It’s like seeing a heron try to be a hen. “It’s coming,” says Qing Mo, going up and down between the shelves. “I can feel her in the knees.”" },
        { label: "“Wouldn’t three birds be safer?”", tone: "neutral", reply: "She weighs it up. “Three might look like showing off.” You nod gravely. You ask her about the dragon. Ought it not to be, well, a bit larger? So that people could see at a glance how ordinary she was? “You’re laughing at me,” says Qing Mo. You’re not. You’d never. “There’s a muscle in your cheek that’s laughing at me. I shall enter it.” But she’s dipped her brush, and you see her make the dragon just very slightly larger, to be on the safe side." },
        { label: "“I’m coming. I’ll be your ruffian.”", tone: "demon", reply: "“Would Mrs Wang have a ruffian?” She turns up a scroll and runs a finger down it. It seems that one in nine did. She takes you by the chin, and turns your face to the lamp. “The jaw will pass,” says Qing Mo. “Could you look as if you’d been in some sort of a fight about me?” You look. She’s silent for rather a long time, for research. “You had better walk half a pace behind,” she says. “No. Beside. I would like to hear what they say about THAT.”" },
      ],
      needs: [
        { kind: "resource", key: "spirit_ink", qty: 6, use: "To dye it black. No one looks at black" },
        { kind: "resource", key: "copper_ore", qty: 10, use: "Drawn to thread, for a modest little dragon" },
        { kind: "resource", key: "pine_resin", qty: 5, use: "For the lantern. A street smells of it" },
      ],
      bring: "Tie Mrs Wang’s sash",
      made: [
        "The market stops. It really does: a man lets go of a rope, and something heavy comes down in an alley. She’s all in black, with a gold dragon asleep across her heart and a gold crane on either side of her hair, and she’s carrying a big orange lantern on a stick. She comes along beneath the lights with a slight stoop. “Good evening,” says Mrs Wang. “Aren’t cabbages dear?”\n\nThey make way for her. Somebody’s child kneels. But she sits down at the noodle-stall, on the bench, with her knees together, and she looks so hopeful. The noodle-woman wipes her hands. She glances at you, and you do nothing whatever. “They’re shocking, love,” the noodle-woman says. “Budge up, Fen. Let the lady in.” And Fen budges up; and she goes on with what she’d been telling them, about her husband’s feet.",
        "The market stops. It really does: a man lets go of a rope, and something heavy comes down in an alley. She’s all in black, with a very large gold dragon across her bosom and a gold crane on either side of her hair, and she’s carrying a big orange lantern on a stick. “I’m Mrs Wang,” she tells the turnip-man. “I’m from round here.”\n\nHe can’t speak. But a boy pushes to the front with his mouth full. “Are you out of the play?” he says. You see her begin to deny it. You see her look round, at all of those faces, open as doors. “Yes,” says Qing Mo. “I’m the aunt.” And that settles it. Everybody has known somebody on the stage. They bring her a stool and a pie, and they tell her things, all night, that they’d never tell a scholar. Four of them are about pigs.",
        "The market stops. It really does: a man lets go of a rope, and something heavy comes down in an alley. She’s all in black, with a gold dragon asleep across her heart and a gold crane on either side of her hair, and she has a big orange lantern on a stick, and a ruffian. You’ve put a patch over one eye. It’s on the wrong one for the scar.\n\nShe walks straight by the first four stalls, pretending to look at spoons. “They’re whispering,” she says from the corner of her mouth. She’s alight with it. You’ve better ears than she has. “What? What do they say?” That she could have done better, you report; it’s the fishwife. The baker says no, look at how he’s holding her basket. The Chronicler of the Upper Court gives a snort like a pony. “Get the fishwife’s name,” says Mrs Wang.",
      ],
      thanks: [
        { label: "“And what do people say?”", tone: "righteous", reply: "She’s got her shoes off, on the bridge, and the lantern’s burning low between you. She had meant to write it all down. She takes out the notebook. There’s a noodle in it. “‘Budge up,’” she says. “They said, ‘Budge up.’ I’ve never been told to before. I didn’t know what it meant, and then I found out that I had done it.” She leans on you, and it’s all along one side, the way people do on a bench. “Six hundred years,” says Qing Mo; “and I’d put, ‘The populace expressed its views.’”" },
        { label: "“They knew you all along.”", tone: "neutral", reply: "“They didn’t. I was Mrs Wang from start to finish.” You draw her attention to the bag that the noodle-woman pressed on her at leaving. She looks. There’s a bun in it, and a slip of paper, in a hand that’s more used to prices. *For the book lady,* it says. *You come as you like. Fen says sorry about the feet.* She reads that under the lantern. She folds it so small that it’ll go into a ring. “It’s most unprofessional of them,” says Qing Mo, and has to walk on ahead of you for a bit." },
        { label: "Walk Mrs Wang home the long way.", tone: "demon", reply: "“Mr Wang wouldn’t like it,” she remarks. Is there a Mr Wang? “I made him up by the spoons. He’s in turnips.” You say that you’ve never cared for the man. You go home by the canal, a good mile further, with that lantern bobbing on the water, and at every bridge Mrs Wang tells you some new thing against him. He’s mean about candles. He never asks what she’s reading. At the last one she blows out the light. “I’m thinking of leaving him,” says Qing Mo, in the dark. “Tonight, if it could be managed.”" },
      ],
      look: "festival",
    },
    {
      id: "qingmo_vf_hinge",
      title: "The door that spoke",
      glyph: "吱",
      ask: "You look cross. What has happened?",
      asked: "“Somebody has oiled my door,” says Qing Mo. She says it as other people say that they’ve been robbed. You swing it. It moves like a thought. It was one of the juniors, being kind, and she thanked him, and she hasn’t done any work since Tuesday. It used to squeak. It made a noise like a small pig being asked a question. “Every door in the Upper Court was silent,” she says. “One looked up, and there was somebody in the room, and they’d been there for some time.”\n\nShe squares her papers. “That isn’t the whole of it. I’d better be accurate.” There’s a little colour in her face. “It gave me about as long as it takes to breathe in. I used to hear it, and know that it was you, and I had just time to be found looking at something else.”",
      answers: [
        { label: "“I’ll get your squeak back.”", tone: "righteous", reply: "“It can’t be got back. He used goose-fat.” You’re already on your knees, with your ear to the hinge. There’s something down in there, you say; it’s faint, but it’s breathing. She gets down beside you, in the good robe, and puts her ear next to yours. “It was more of an E,” whispers Qing Mo. You try an E. “Flatter. And as if it had just remembered something.” You’re squeaking at each other, nose to nose, when the junior comes in with the post." },
        { label: "“I could squeak as I come in.”", tone: "neutral", reply: "“You’d forget.” You go outside, to show her. You open the door, and you do the pig. The Chronicler of the Upper Court is gazing out of the window, chin on hand, with an air of deep and beautiful abstraction. “Oh,” she says; “is it you?” It’s a marvellous piece of work. “Have you always done that?” you ask her. “Since the first week,” says Qing Mo. “I’ve another one with a flower. You never came on a day when I’d got the flower.”" },
        { label: "“Look at me instead.”", tone: "demon", reply: "She does look, and then she can’t think how to stop. Do it now, you tell her: whatever it is that her face does before she’s had time to arrange it. “I couldn’t tell you what it does,” says Qing Mo. “I’ve never been there.” You could. It’s doing it. She puts up a hand to feel, and leaves a smear of ink from cheek to chin. “I want the squeak back,” she says, rather breathless. “I want it at once, Sect Master, and a LONGER one.”" },
      ],
      needs: [
        { kind: "resource", key: "cold_iron", qty: 4, use: "New hinges. Badly fitted, please" },
        { kind: "resource", key: "saltpetre", qty: 6, use: "In water, for a week. It brings on rust" },
        { kind: "resource", key: "ironwood", qty: 1, use: "A pin, one hair too thick" },
      ],
      bring: "Hang the door",
      made: [
        "You’ve been at it since breakfast, with a file and a bowl of rust. The smith came by, and saw what you were doing, and went away again with his hand over his eyes.\n\nSo you hang it. You step out on to the stair, and wait for a little, so that it’ll be fair; and you push. *Eeeh?* says the door. It’s an E. It’s flat. It goes up at the end, exactly as if it had remembered that it left something on the stove. When you put your head round she’s reading, very intently. She turns a page. She looks up, cool as a lily, with one eyebrow. “Oh,” says Qing Mo. “Sect Master. I didn’t hear you.” The book’s upside down. There’s a tear on the end of her nose, and she’s pretending that it isn’t hers.",
        "You’ve been at it since breakfast, with a file and a bowl of rust. The smith came by, and saw what you were doing, and went away again with his hand over his eyes.\n\nSo you hang it. You step out on to the stair, and wait for a little, so that it’ll be fair; and you push. *Eeeh?* says the door, like a small pig that’s been asked for its opinion of the Third Dynasty. It’s perfect. She’s at the window, turned a quarter away, with the light coming along her cheek; and in her fingers, held just so, as if she had forgotten it was there, is a white peony the size of a cabbage. “Oh,” says Qing Mo. “Is it you?” She’s got a bee on it. She keeps the pose for as long as she possibly can.",
        "You’ve been at it since breakfast, with a file and a bowl of rust. The smith came by, and saw what you were doing, and went away again with his hand over his eyes.\n\nSo you hang it. You step out on to the stair, and wait for a little, so that it’ll be fair; and you push. *Eeeeeeeeeeh?* says the door. It goes on and on. A dog replies to it. There’s been time to arrange an entire court for a portrait; and when at last it’s finished you look round the edge, and she’s sitting there with her hands in her lap, and she hasn’t arranged anything. She’s simply looking at the door. It’s all there. “I had ages,” says Qing Mo, a bit helplessly. “I thought of nine things to be doing. And then I thought that you’d been to all this trouble.”",
      ],
      thanks: [
        { label: "Go out, and come in again.", tone: "neutral", reply: "*Eeeh?* “Oh, it’s you,” she says. You go out. *Eeeh?* “Sect Master! What a surprise.” By the fifth she’s got her feet on the desk, and is being discovered with a fan. By the ninth you’re being discovered yourself; she has pushed you into the chair and gone out on to the stair to see how it feels from there. The door gives its opinion. She looks round it. You’re gazing out of the window, deep in thought. “Good heavens,” says Qing Mo. “It really works. I very nearly fell over.”" },
        { label: "Put up a sign: NOT TO BE OILED.", tone: "righteous", reply: "She’ll see to the wording. It takes her two drafts. By evening it’s up, in a hand that has signed the peace of nations: *This door is in perfect order. It is telling me something.* The junior reads it, with his can behind his back, and he looks so stricken that she takes him in and gives him a seed-cake, and has him work it for himself. *Eeeh?* A slow grin spreads over his face. “It sounds like my nan’s,” he says. He’s been back twice since. She’s begun looking up for him, too." },
        { label: "“Next time I’ll use the window.”", tone: "demon", reply: "“You’re not to. It’s sixty feet.” But you can see her look at it, and measure. That night there’s a tap upon the glass. You’re hanging on to the ivy, with a peony between your teeth, and not a hinge has said a word. Qing Mo sits there in her spectacles, with her hair in a plait and jam on her cuff. She’s got nothing ready. “This is precisely what I meant,” she says. She gets up and unfastens the catch; and as it swings open, very sweetly, from lack of use, the window squeaks." },
      ],
    },
  ],
  enough: [
    "You’ve reached the end of the published material. The rest is in manuscript. Shall we do something, and give me more to go on?",
    "I find that I’ve told you everything I know today. It’s an extraordinary sensation. Let’s go out and look at something undocumented.",
    "No more, or I’ll begin to repeat myself, and there’s a fine for it. Choose a game. I’ll look up the rules, and lose.",
  ],
  bye: [
    "Good night, Sect Master, or good morning. I’ve lost my place.",
    "Go, then. I’ll put ‘to be continued’.",
    "Mind the fourth stair. No, you always do.",
    "Leave the door. I like to hear which way you turn.",
  ],
};
