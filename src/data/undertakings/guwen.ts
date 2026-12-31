// Gu Wen's undertaking: a set of false teeth, for the worst tenor on the river. Kept from his own files: the one thing he
// dares not treat (his father pulled teeth with a cord and a door, and he was the boy who shut the door), bad opera and
// weeping by the oranges, humming while he works, the skull on the desk, and Little Deng, his apprentice, who is fourteen.
import type { Undertaking } from "./types";

const CLINIC = { art: "halls/alchemy_hall_3", name: "The Alchemy Hall, after Hours" };
const FERRY = { art: "cities/willow_ferry", name: "Willow Ferry" };

export const UNDERTAKING_GUWEN: Undertaking = {
  id: "guwen",
  title: "The Tenor’s Teeth",
  hook: "There’s one thing he won’t treat, and he’s got it under a cloth",
  place: CLINIC,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "By the Oranges",
      open: {
        pages: [
          `Gu Wen has bolted the door. He’s sent Little Deng to a village which, as far as you know, he has made up. On the bench between you is something the size of a bun, with a cloth over it.\n\n“Hm. I want a second opinion, Brother,” he says, “and I want it not to leave this room.” He takes the cloth by one corner. He puts it back. “In a moment,” says Gu Wen, who once sewed up a soldier while the tent was on fire.\n\nYou lift it for him. It’s a lump of wax. Somebody has bitten it.`,
          `“There’s a company on the river called the Golden Perch,” he says, to the furnace. “I’ve followed it for nineteen years. In a hat.” The tenor, Luo Jinsheng, is sixty-three, and plays young lovers. He’s flat until supper and sharp afterwards. In the last act, when he finds the princess drowned, he goes up for a note that isn’t in the scale. It isn’t in nature.\n\n“And I weep like a gutter,” says Gu Wen. “I’ve stood beside four hundred beds as dry as a biscuit. It’s no use to anybody, a wet physician. Once a year I go and sit at the back, by the oranges, and I get it all done in one evening.”`,
          `There’s a letter. In the spring somebody left a real sword among the wooden ones, and Luo, who seizes it in his teeth in the second act, seized it. All four at the front. He can’t say an F. By the autumn moon the company will have a younger man. So he’s written to every doctor on the river to ask if teeth can be MADE.\n\n“It came to me,” says Gu Wen. “He doesn’t know that I’m the hat.” He’s looking at the wax out of the side of one eye, as you might at a dog. The whole mountain knows about him and teeth. His father used to pull them, with a cord and a door. Gu Wen was seven. He was the one who shut the door.`,
        ],
        ask: "“I can do the carving, if I don’t think what it is,” he says. “I need someone to hold the lamp. And, hm. Me.”",
        answers: [
          { label: "“You do the teeth. I’ll do the mouth.”", tone: "righteous", reply: `“The mouth,” says Gu Wen, and shuts his eyes. You describe it to him from the wax, one side to the other. You tell him that they weren’t good ones. There was a gap in the middle that you could have posted a letter through, and the rest leaned on one another like drunks.\n\n“That’ll be the whistle,” he says faintly, and writes it down. Nineteen years he’d wondered about the whistle. By the end of it he’s opened one eye.` },
          { label: "“Which do I drop, if I can’t hold both?”", tone: "demon", reply: `“The lamp. Lamps are cheap.” He thinks. “No. Me. I’ve had practice, and there’s a rug.” He has actually put a rug down. It has a cushion on it, at the end where his head would be. He’s always been thorough.\n\nHe picks up the knife, and hums a bar of something frightful, and looks at the wax. You catch the lamp in one hand and the back of his collar in the other. “Hm,” says Gu Wen, from the end of your arm. “Good reflexes.”` },
          { label: "“You weep? You?”", tone: "neutral", reply: `“Copiously. I bring three handkerchiefs. A lady gave me an orange once, and told me that he’d be better off without her.” He says it in just the voice in which he reads out a dose. “I’d take it as a kindness if you didn’t tell Shen Lian. She thinks that I’ve got something wrong with my ducts.”\n\nYou ask what the opera’s called. He tells you. It’s called *The Toad’s Wedding*. Neither of you says a word for some time.` },
        ],
      },
      needs: [
        { kind: "resource", key: "boar_tusk", effort: 2, use: "ivory, of a manly yellow" },
        { kind: "resource", key: "blood_lotus_heart", effort: 1, use: "pink for gums, and not poisonous" },
        { kind: "pill", key: "clarityPill", qty: 2, use: "for the physician’s knees" },
      ],
      beside: { skill: "hunting", minutes: 15 },
      asides: [
        {
          id: "guwen_u1a",
          line: `That’s a tusk, Brother. Hm. A tusk is merely a tooth with ambitions. I’ve been telling myself that it’s a horn, and has lost its way. Don’t point it at me.`,
          replies: [
            { say: "You’re doing very well.", back: `I’m doing abominably. My pulse is a hundred and ten, and I’m hiding behind a man to look at a pig. *He straightens his collar.* I mean that as a clinical observation. It’s a good broad back.` },
            { say: "What if the boar yawns?", back: `*He goes the colour of candle-fat, and sits down on a log.* That was uncalled for. That was a very well-aimed remark. I’d like that taken out of the notes.` },
          ],
        },
        {
          id: "guwen_u1b",
          line: `The plot? It’s simple enough. He loves her. She’s a princess. Her uncle’s a toad. No, he’s actually a toad. There’s a letter, and it goes to the wrong pond. I can’t discuss the rest of it out of doors.`,
          replies: [
            { say: "Is it any good?", back: `It’s dreadful. The toad has the best song. The princess is sixty, and she’s had the same cold since I was a student. *A pause.* I’ve seen the good companies, Brother. I’ve sat there and admired them, and gone home exactly as I came.` },
            { say: "And she drowns?", back: `Every time. *He sounds quite cross about it.* You’d think that somebody would have put up a rail. Every year I think, he’ll be quicker, he’ll read the letter. Hm. There’s some pollen about today.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Four on a plate",
        start: `Four teeth, one plate, two hooks. I’ll carve, and you tell me what I’m carving, and you’ll kindly call them buttons.`,
        mid: [`How’s the second button? Don’t show me.`, `I’m humming. It’s medicinal. Hold the lamp.`, `File. Finer file. Brandy. No, for me.`, `Hm. It’s smiling at me, Brother. Turn it round.`],
        splendid: `As even as roof tiles. Hm. They’re better than mine. He could bite through a verdict. Cover them up, please.`,
        fair: `One’s a little proud of the rest. It gives him character. He’ll look like a man with an opinion about soup.`,
        poor: `Those are teeth. I’d swear to it in court, if nobody asked me whose. We’ll file the worst of it when he’s looking the other way.`,
      },
      close: {
        pages: [
          `Luo Jinsheng comes up the mountain in a purple cloak, with rouge on, and bows to the porter, the furnace, a jar of leeches and you. He’s as wide as a door. “Phyfifian!” he cries, and stops. A wet whistle hangs in the air. You’ve never seen so large a man look at his own feet.\n\nGu Wen’s lips have disappeared. He washes his hands. He washes them again. “Sit,” he says. “Open.” And you move in close behind him, where nobody can see that you’ve got hold of his belt.`,
          `He does it with his eyes shut. To keep himself upright, he hums. It’s his usual thing, the one he does over stitches, wrong in the same bar every time; and you feel him sway, and go in up to the second knuckle.\n\nAnd the tenor, with his mouth wide open and a stranger’s fingers in it, cocks an eye. *Ah*, goes Luo, in his throat. *Ah, aaah.* He’s come in underneath. It’s the last act. They do sixteen bars of it together, one with no words and one with no teeth. Then something goes *click*, like a small gate.`,
          `Luo feels it with his tongue. He looks in the lid of a pan. “Fair phoenix,” he says carefully. “Fly. Fly from this foul frog.” Every F’s as clean as a plate, and there’s no whistle. Two tears run down through the rouge. “They’re all in LINE,” he says. “I never had them in line! Not when I was twenty!”\n\nThen he takes hold of the hand that did it, and holds on. “But you know the piece, Doctor! You had my wrong bar in the drowning! Where did you ever hear it?”`,
        ],
        ask: "“Through a wall,” says Gu Wen. Behind his back his other hand has got hold of your sleeve. “You must come!” cries the tenor. “Willow Ferry! At the full moon!”",
        answers: [
          { label: "“He’d be honoured. In the front row.”", tone: "demon", reply: `Gu Wen turns his head, and looks at you as he’d look at a rash. “The FRONT!” says Luo, enraptured. “I’ll have cushions put!”\n\nHe goes off down the mountain, trying his Fs on the birds. You can hear him as far as the bridge. Gu Wen waits until it’s perfectly quiet, and then lies down on the rug. He’s forgotten to be frightened of the wax, you notice. It’s on the bench beside his head. “No hat,” he says to the ceiling. “In the FRONT. I trusted you, Brother.”` },
          { label: "“He can’t abide opera.”", tone: "neutral", reply: `“Cannot stand it,” says Gu Wen gratefully. Luo’s face falls about a foot. You’d think he had been told of a death. “Not even a small one?” he says. “We’ve got a toad.”\n\nHe won’t hear of going unpaid for, though. He leaves two seats on the bench, and presses the doctor’s hand again, and calls him a man of iron. When he’s gone Gu Wen picks up the tickets and looks at where they are. They’re at the back. “By the oranges,” he says, in quite another voice.` },
          { label: "“We’ll come. I’ll see that he does.”", tone: "righteous", reply: `“Then I’ll sing it to the pair of you!” says Luo. He kisses you on both cheeks, and leaves some of his own on them. He tries for Gu Wen, and gets an ear.\n\nWhen the door has shut, Gu Wen goes on standing in the middle of the floor. He turns over his right hand and looks at the two fingers, as if they’d been somewhere without him. “I had my hand in there,” he says. “And I thought, he comes in late on the fourth bar. Hm. That’s ALL I thought.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "In Tune",
      open: {
        place: FERRY,
        pages: [
          { by: "1c", say: [
            `There are cushions. They’re in the very middle of the front row, and there’s a card on them that says THE DOCTOR, with a drawing of a hand. Gu Wen has shaved. Without the hat he looks like something that’s been taken out of its shell. He has got three handkerchiefs laid out on his knee, in order of size.`,
            `You sit at the back, by the oranges. He’s wearing the hat. It’s a frightful hat; it has seen nineteen autumns and at least one goose. An old woman selling fruit nods to him, and moves her basket so as to give his feet some room. He’s got three handkerchiefs laid out on his knee, in order of size.`,
            `He tried a cough, and then he tried a patient, and you took him by the elbow. Now you’re both at the back, by the oranges. He’s in the hat. It has seen nineteen autumns, and possibly a goose. He’s got three handkerchiefs laid out on his knee, in order of size.`,
          ] },
          `Then Luo Jinsheng comes on, in pink, and sings.\n\nHe’s in tune. He’s in tune before supper, and he’s in tune after it. People leave off eating to listen. In the second act the toad has to be prompted, because he’s staring. And in the last, Luo finds the princess in the lily pond, and puts back his head, and goes up for the note.\n\nHe gets it. It’s the right one. It’s nice and clear, and he holds it for as long as it’s written, and he puts it down again.`,
          `They clap. They clap well, for quite some time. Nobody throws anything, and somebody’s aunt says that it was very pleasant. Up on the stage Luo has a hand pressed to his heart, and his mouth is a little open with surprise, and all four of them are shining like the moon.\n\nGu Wen hasn’t moved. All three of his handkerchiefs are exactly where he laid them. He touches his cheek, with two fingers, as he’d touch yours.\n\n“There’s nothing wrong with it,” he says. “Brother. There’s nothing wrong with it at ALL. I’ve cured him.”`,
        ],
        ask: "“Say something,” says Gu Wen. “Nothing medical.”",
        answers: [
          { label: "“He looks very happy.”", tone: "righteous", reply: `“He does,” says Gu Wen. “I’ve been watching him. He keeps on touching them with his tongue.” He folds up the smallest handkerchief, and then the middle one. “That’s a well man. Nineteen years I sat here and wept over that voice, and it never came into my head that it might be a complaint.”\n\nHe can’t manage the third. He hands it to you. On the ferry he’s so civil to the boatman that you begin to be really alarmed.` },
          { label: "“It was horrible. It was so nice.”", tone: "demon", reply: `“NICE,” says Gu Wen. He says it as other men say *gangrene*. An old gentleman in the row ahead turns to agree with him that it was very nice indeed, and he bows, with his jaw set.\n\nHe holds out until you’re round the corner. Then he puts his forehead against somebody’s wall. “A child could have sung that. A GIFTED child. Brother, I’ve taken the only man on this river who could do it that badly, and I’ve made him adequate.”` },
          { label: "Buy him an orange", tone: "neutral", reply: `He peels it on the ferry, all in one piece, as he does everything. He gives you half. “Good orange,” he says. “They were always sour. I’d thought it was the oranges.”\n\nThe lights of the town get small. He’s got the peel in his hand, still, in the shape of an orange with nothing in it. “I had a rather long list this year,” says Gu Wen. “I’d been keeping it for tonight.” You wait, but he only drops the peel over the side, and watches it go.` },
        ],
      },
      needs: [
        { kind: "resource", key: "qilin_horn", effort: 1, use: "the crooked kind of ivory" },
        { kind: "resource", key: "glowcap", effort: 2, use: "a light to see into a mouth by" },
        { kind: "dish", key: "mist_eel_rice", qty: 3, use: "you can’t visit actors empty-handed" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "guwen_u2a",
          line: `“A physician does not wish his patient ill.” I’ve that on the wall over my desk. In my own hand. I’ve noticed that since Willow Ferry somebody has been standing the skull in front of it.`,
          replies: [
            { say: "You don’t wish him ill.", back: `I wish him one gap, Brother. Two barleycorns wide. I lie in bed and I think about it, in the dark, like a man with a mistress. *He picks something, looks at it, and puts it in the wrong basket.* And of a TOOTH.` },
            { say: "Was it Little Deng?", back: `It was not. She put it back. She said, “You’ve got something on your mind, Master,” and I told her that it was wind. She’s written it in the day-book. “Wind.” With a question mark.` },
          ],
        },
        {
          id: "guwen_u2b",
          line: `He’s written to me again. They’ve put his name up in letters a foot high, and a merchant has sent him a ham. “I am now widely regarded as competent.” He’s underlined it. Twice. He’s so proud, Brother.`,
          replies: [
            { say: "What did you write back?", back: `That he’s to rinse after meals. *He walks for a while.* I had something else down. I had two pages. It’s no good, you can’t post a thing like that to a man who’s just been given a ham.` },
            { say: "Then it was well done.", back: `It was the best piece of work I’ve ever turned out. I’d show it to my father. Hm. There ought to be some sort of rule about how you’re meant to feel afterwards.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "A worse set",
        start: `I’m only making a spare. One always makes a spare. It happens to be from the wax, exactly as they were. Don’t look at me like that, Brother.`,
        mid: [`Wider. He could get a finger through it.`, `That one leans. More. As if it owed the next one money.`, `Blow across it. Hm! No. Lower. It was a wetter sort of whistle.`, `I’ve had it in my hand for ten minutes. I’ve only just noticed.`],
        splendid: `They’re appalling. There isn’t a straight line in them. Oh, that’s HIM, Brother. That’s him to the life. Give me that cloth. No, for my eyes.`,
        fair: `It’s near enough. That left one’s a shade too respectable. I’ll wrap it up, and I shan’t think about it again. As I said. A spare.`,
        poor: `Those would frighten a horse. Hm. So did his. We may have overdone the third. I’ll keep it in my pocket until I’ve decided what I’m ashamed of.`,
      },
      close: {
        place: FERRY,
        pages: [
          `The Golden Perch lives on a barge. Luo Jinsheng receives you in his dressing-gown, among the wigs. There’s the ham, hanging where he can see it, and he cuts you both some. The princess is asleep in a corner, breathing like a saw. The toad gets up and gives Gu Wen his chair.\n\nGu Wen’s got one hand in his coat pocket. He’s had it there since the ferry. You know what it’s holding.`,
          `“I’ll tell you something, Doctor, as you’re a man of science,” says Luo. “I’m not deaf. I’ve got ears like a bat. Forty years I’ve been going up for that note, and every night I’ve heard what came out.” He turns his slice of ham about. “And I’d hear them laugh. You’d see them bite their sleeves. I used to think, well, Jinsheng, it’s that or not go up there at all.”\n\nHe smiles, very white. “A lady stopped me on the bridge last week. She said it was a pleasure to listen to. A PLEASURE. I went round the corner and I sat down on a bollard.”`,
          `You look at the pocket. It doesn’t move.\n\n“But you’ve got taste,” says Luo. “I saw it at once, you’ve such a mournful face. I’ve been on fire to know. You heard me at the full moon.” He leans across the ham, and for a moment there’s nobody in that chair but a fat old man of sixty-three, holding his breath. “Was it any good?”`,
        ],
        ask: "Gu Wen’s a truthful man. It has cost him friends. He looks at the tenor. Then he looks at you, quite desperately.",
        answers: [
          { label: "“You never missed a note.”", tone: "righteous", reply: `“Not one,” says Gu Wen. It comes out rather hoarse. “I listened for it. I’ve never heard you... I never heard a part sung more correctly in my life.” All of it’s true. You can see him check.\n\nLuo Jinsheng gets up, and takes that long mournful face between his palms, and kisses it on the brow. Gu Wen’s hand comes out of his pocket at last, with nothing in it, to pat him on the back. It does it three times, evenly, like somebody burping a child.` },
          { label: "Tread on Gu Wen’s foot", tone: "demon", reply: `“Adequate!” says Gu Wen, in agony. “ENTIRELY adequate!”\n\nThere can’t be another man alive who’d take it so. Luo shuts his eyes. He says it over to himself. He asks if the doctor would mind writing it down, and signing it, and Gu Wen writes it, on the back of a bill for eels. It’s been pinned up over the glass before you’ve got your coats on. He limps to the ferry, and all the way across he doesn’t say one word to you, medical or not.` },
          { label: "“He talked about it all the way home.”", tone: "neutral", reply: `“I could speak of nothing else,” says Gu Wen, with his eyes on the ham.\n\n“You see?” says Luo, to the wigs, the toad, and the sleeping princess. “You see? They took it HOME with them!” He has to blow his nose. He insists on you having the knuckle end. You go back over the river with it on your knees, in a cloth. After some time Gu Wen takes the other parcel out of his pocket, and looks at it, and puts it in with the ham.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "The Last Act",
      open: {
        pages: [
          `“The patient’s well,” says Gu Wen. “The patient’s happy. There’s just one person suffering, and it’s the doctor. We’ve a name for that. We call it success.” He says it to a shelf. It’s past midnight, and he’s writing out new labels for all of the jars. Little Deng opened the door to you. She has a blanket round her, and she’s been crying, and she said, “Please will you make him stop?”\n\nThe spare set’s in a glass on the desk, by the skull. They grin at each other.`,
          `She tells you on the stairs. There was a carter’s daughter down at the lower village, with a fever. Nine years old. He was with her for six days. He did everything, says Deng, she’s written it all out, and there’s nothing else that he could have done; she’s looked. It was on Tuesday. He came home, and washed his hands, and asked her if she had fed the leeches.\n\n“He always comes back like that,” says Deng. “And then it’s the autumn, and he goes off somewhere for a night, and he’s all right. But he’s BEEN.”`,
          `When you go in again he’s holding a label up to the light. There’s nothing at all the matter with it. He tears it across.\n\n“The Golden Perch is at the ferry,” he tells you. “It’s the last night of the season, tomorrow. They’ve sent two seats. Hm. The fellow’s got a cold, he wants something for his throat. I’ll send the girl across with it.” He starts a fresh one. His writing, which nobody has ever been able to read, is as clear as print.`,
        ],
        ask: "“I’ve work to do,” says Gu Wen. “You go, Brother. Tell me if he was in tune.”",
        answers: [
          { label: "Take down the hat", tone: "neutral", reply: `It’s on the nail behind the door, under his good coat. You don’t say anything. You put it on the desk, on top of the labels.\n\nHe looks at it. “There’s no medical reason,” says Gu Wen. “None,” you agree. He turns it about by the brim. There’s a bit of orange peel in the band, as hard as wood. “It’s simply a bad habit,” he says; but he’s stopped writing. Behind the door somebody small lets go a breath.` },
          { label: "“Physician’s orders. I’m the physician.”", tone: "demon", reply: `“You’ve no qualifications.” “No.” “You’ve a shocking manner.” You take hold of his wrist, two fingers, the way he does, and you count, looking at the ceiling. He lets you. It goes on for some time.\n\n“Well?” says Gu Wen. You tell him that it’s the worst you have ever come across. You’d prescribe a toad. “Hm,” he says, and he clears his throat. “I’d have said the same.” He doesn’t take the hand away at once.` },
          { label: "“What was her name?”", tone: "righteous", reply: `The pen stops. “It’s in the folio,” says Gu Wen. You say that you know it is.\n\nHe moves the inkwell. He moves it back. “Hm,” he says. And again, “Hm.” And you see that there’s nothing behind it, that he’s gone to the place where he keeps it, and it’s shut; he truly can’t. He looks at you with a sort of polite astonishment. “I believe that you’d better take me to the opera, Brother,” he says.` },
        ],
      },
      needs: [
        { kind: "pill", key: "flameCorePill", qty: 1, use: "for a chest that sings over water" },
        { kind: "resource", key: "ember_thistle", effort: 1, use: "it burns a throat clean" },
        { kind: "dish", key: "ashpepper_jerky", qty: 3, use: "Deng hasn’t eaten either" },
      ],
      beside: { skill: "alchemy", minutes: 20 },
      asides: [
        {
          id: "guwen_u3a",
          line: `She’d asked me for a story. The one with a horse in it. I was tired, and I said, tomorrow. *He measures out the thistle, to the grain.* Thirty years at this, and I’ve never learned not to say tomorrow.`,
          replies: [
            { say: "You thought there’d be one.", back: `Hm. So did she. She told me to be sure and remember which horse. *He goes on looking at the scales, although they’ve stopped.* Pass me the small spoon, Brother.` },
            { say: "Say nothing. Stir.", back: `*He stirs too. The two spoons go round. After about a quarter of an hour he remarks that you’ve got a very steady hand, and it’s wasted on government.*` },
          ],
        },
        {
          id: "guwen_u3b",
          line: `Little Deng put the spare set in, yesterday, over her own. She came round the door and wished me a good morning. I hit my head on the furnace. I’d like you to know that I didn’t faint. I sat.`,
          replies: [
            { say: "You’re cured.", back: `Of teeth? Certainly not. *He considers.* Of those four, possibly. I found that I’d said good morning to them. One can get used to anybody.` },
            { say: "Is she eating?", back: `She had half a bun, for me to see. She put the other half away in a drawer. I know that drawer. It used to be mine. *He holds out his hand for the jerky.* Give me that. I’ll eat some in front of her.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Something for a throat",
        start: `Honey, thistle, a pinch of the red. He’ll want it hot, in the wings, just before he drowns her. Keep it moving, and don’t let it smell like medicine.`,
        mid: [`Taste it. No? Coward.`, `More honey. He’s a tenor. They’re only large children.`, `There’s the drum. They’ll have started without us.`, `My father would have used brandy. And a door.`],
        splendid: `That’d make a gatepost sing. Hm. I’ve put in rather more honey than I’d have given an emperor. Quick, before it cools.`,
        fair: `It’ll hold him up as far as the lily pond. After that he’s in the hands of the composer, poor devil. Bring the flask.`,
        poor: `It’s burnt at the bottom, and it’s fighting back. That’s all right. It’ll give him something to act about. Bring the flask.`,
      },
      close: {
        place: FERRY,
        pages: [
          `By the oranges. He has the hat on. He’s laid out no handkerchiefs.\n\nIt’s all very pleasant. The toad’s in voice. In the last act Luo Jinsheng finds her among the lilies, and he puts back his head for the note, and he doesn’t sing it. The flute goes round again. He’s looking out over the front rows, who are smiling at him; he’s looking right to the back. The flute goes round once more, rather wildly. And he comes down off the stage, in pink, in the middle of the drowning, and walks up through the benches until he’s standing in front of Gu Wen.`,
          `“There was a hat,” says Luo Jinsheng. “Nineteen years. By the oranges. I could never see who it was, but Heaven, sir, you could HEAR him. I’d have them laughing from here to the river, and I’d think, there’s one who isn’t. I sang it to that hat.” He’s talking quite quietly. There isn’t another sound in the place. “And this year I sing like an angel, and it sits there, as dry as a board. I thought you must have died.”\n\nHe puts up his hand to his mouth. *Click.* He takes the hand that has held every wrist in the province, and turns it over, and lays the teeth in it.`,
          `Then he goes back, and he sings it.\n\nIt isn’t in the scale. It whistles. It goes up after that drowned girl like a man on a ladder that isn’t leaning on anything, and it wobbles, and it goes up another rung. Somebody titters, and stops. The princess, who’s dead, has opened her eyes to look at him.\n\nBeside you Gu Wen has folded in the middle. The noise that he’s making is like a pump. He has four teeth and a strip of pink gum pressed to his waistcoat in both hands, and he’s holding on to them as you’d hold on to a rail.`,
          `Afterwards you sit on the quay. Luo has had his teeth back, for supper. The good ones will do for merchants, he says; in the last act he’ll leave them with the hat. On the stones between you is the spare set, which Gu Wen took out of his pocket, and said, “I had been going to offer him these.” They grin at the river. He’s used up all three of his handkerchiefs and one of yours.\n\n“Xiaoman,” he says. “That was her name. She’d have been ten at New Year.” The water goes by. “It was to be the one about a horse.”`,
        ],
        ask: "His nose is scarlet. “I don’t suppose you know one,” says Gu Wen.",
        answers: [
          { label: "Tell him one about a horse", tone: "righteous", reply: `You don’t know one either. You make it up. It’s a small brown horse, and it’s got to get to the sea by morning, and there are a good many gates. He keeps you to the point. “What did it eat?” says Gu Wen. “It would have wanted to stop for water.”\n\nIt gets there. It stands in the sea up to its knees. The lamps are going out along the quay by then. “Hm,” he says, after a time. “She’d have asked what it was called.” So you both think about that, all the way home.` },
          { label: "“You tell it. I’ll be nine.”", tone: "neutral", reply: `“You make a very poor nine,” says Gu Wen. But he clears his throat. “Once there was a horse,” he says; and he has to stop, and he begins again. “There was a horse who’d been told that he was no good for anything.”\n\nHe’s terrible at it. He goes back to put in things that he’d forgotten. He gives the horse a complaint of the hoof, and treats it. You ask what happened next, and what happened next; and he tells you, to the very end, with his hand going up and down on your sleeve, as you’d quiet somebody small.` },
          { label: "“Only about the back half of one.”", tone: "demon", reply: `It’s a bark, and it’s got water in it, and it sends up all the ducks. “She’d have LIKED that,” says Gu Wen. “She’d have wanted to know if they took turns.”\n\nSo that’s how you tell it, between you: he’s the front, and you’re the back, and neither of you can agree on where the horse is going. It ends up in a pond. There’s a toad. An old woman with a basket stops to listen on her way home, and gives you each an orange, and won’t be paid. They’re as sour as anything. “Ah,” says Gu Wen.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Spare Set",
    glyph: "齒",
    look: [
      `Four front teeth in a glass of water, with a strip of pink gum: a faithful copy of the worst mouth on the river, whistle and all.`,
      `They stand on Gu Wen’s desk, by the skull, and every morning he says good morning to the pair of them.`,
      { by: "1o", say: [
        `He carved them with his eyes shut, from your description. He has since opened both, and says that you’ve an eye for a molar.`,
        `There’s still a rug in front of the desk, with a cushion on it, but nobody has needed it since the spring.`,
        `Folded under the glass is a playbill for *The Toad’s Wedding*, and three clean handkerchiefs, in order of size.`,
      ] },
      `Patients who won’t take their medicine are asked, very pleasantly, if they’d like to hear them sing.`,
    ],
    lifts: ["alchemy"],
    art: "16:9, no people. A physician’s desk by night in warm lamplight: a clear glass of water holding a comically crooked set of four carved ivory front teeth on a pink plate with a gap in the middle, beside a polished old skull, so that the two seem to be smiling at each other. Neat jars with paper labels, a battered broad-brimmed hat, a bright orange with its peel coming off in one spiral, a creased opera playbill with a painted toad. Deep greens and amber, tender and funny.",
  },
  ends: [
    `Gu Wen made a set of teeth for the worst tenor on the river, and then sat through the last act holding them. The Sovereign told him a story about a small brown horse, and it reached the sea.`,
    `Every autumn, in the last act of The Toad’s Wedding, a tenor walks up through the benches and gives his teeth to a man in a hat. The man has begun to tell stories to children. They’re dreadful, and he always tells them today.`,
    `The physician Gu Wen, who dares not treat teeth, has a set of them on his desk. He and the Sovereign were heard on the quay at Willow Ferry, very late, being two halves of one horse, and disagreeing about the way.`,
  ],
  later: [
    {
      who: "guwen",
      talk: {
        id: "guwen_ul_horse",
        line: `I’ve started a new column in the folio, Brother. “Asked for.” There’s a boy at the lower village with a broken arm, and he asked for one about a duck. I did it then and there. I was late for an elder.`,
        replies: [
          { say: "Was it a good duck?", back: `It was a medically implausible duck. He laughed at all the sad parts. *He straightens his cuff, not displeased.* I’m told that I do the voices. I hadn’t known there were voices.` },
          { say: "What did the elder say?", back: `He complained. So I told him the duck. Hm. He’s two hundred and six. He wants to know what happened to its brother.` },
        ],
      },
    },
    {
      who: "guwen",
      talk: {
        id: "guwen_ul_tenor",
        line: `Luo Jinsheng writes that he’s had an offer from a very good company. For the good teeth. He’s told them he’ll do them the first two acts, and that in the third he’s got a previous engagement with a hat.`,
        replies: [
          { say: "Did they laugh?", back: `They took him. Hm. They’ve put in a row of oranges. I’m not sure that I care for it, Brother. It’ll be full of people with handkerchiefs.` },
          { say: "Will you go?", back: `In the front, this time. I’ve been told to bring a dish to put them in. *He looks at his palm.* It’s a curious thing to be trusted with. They’re warm, you know.` },
        ],
      },
    },
    {
      who: "shenlian",
      talk: {
        id: "shenlian_ul_ducts",
        line: `I went into Gu Wen’s clinic for a spoon, and there were TEETH on his desk. In a glass. I looked at him, and he looked at me, and he said, “They’re singing at Willow Ferry on Thursday, madam. You’d hate it.”`,
        replies: [
          { say: "Go with him.", back: `I’ve been. *She sorts her jars, very fast.* I thought that he had something wrong with his ducts. All these years a healer, and I had it down as ducts. I gave him my shawl. He’s made a disgusting mess of it.` },
          { say: "And would you hate it?", back: `It was the most dreadful noise I’ve ever heard in my life. There was a TOAD. I want it understood that I had a cold. *She blows her nose.* I’ve got it still.` },
        ],
      },
    },
  ],
};
