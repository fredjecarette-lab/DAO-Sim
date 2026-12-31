import type { Undertaking } from "./types";

// Xie Wuyou's undertaking: one gourd, for a village show, grown without a single intrigue. He placed first in the Empire, and
// has never in his life been third. Kept from his own files: Lan and her beans, the boy who reads beneath the long table, the
// sixty-one hands, the peony who is the Minister of Rites, the cricket.
const PLOT = { art: "halls/herb_terrace_3", name: "The Low End of the Herb Terrace" };
const ARCHIVE = { art: "halls/scripture_tower_3", name: "The Archive, by Night" };
const GREEN = { art: "cities/qingyun_market", name: "The Green at Lower Qingyun" };

export const UNDERTAKING_XIEWUYOU: Undertaking = {
  id: "xiewuyou",
  title: "The Unbribed Gourd",
  hook: "He has burned seven files, and asks to be watched",
  place: PLOT,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Class Four",
      open: {
        place: ARCHIVE,
        pages: [
          `The summons came in cipher. You’ve been brought by the back stair, past three locked doors, and Xie Wuyou has locked each of them again behind you. He has put a cloth over the cricket. On the long table a sheet of paper lies face down, with a candle at each corner.\n\n“What I am about to show you, my lord,” he says, “has been seen by no other living person.”\n\nHe turns it over. You were expecting a frontier. It’s a drawing of a gourd: the bottle kind, with a waist, very finely done, with measurements.\n\n“There is a show,” says the most feared mind the old capital ever turned out. “In the Lower Village. Every autumn. I should like to go in for it.”`,
          `Class Four: bottle gourds, raised from seed by the exhibitor’s own hand. An old man named Nie judges them with a knotted string, and has done for forty years. There are seven other growers. The one to fear is Widow Shan, who has won it nine times running, and who calls hers the Duke.\n\nHe knows a good deal more than that. He’s got a file on each of them, tied with ribbon: debts, sweethearts, soil. You watch him carry all seven to the brazier and lay them on the coals, and stand over them with his hands behind his back until the ribbons have gone.\n\n“No intrigue,” says Xie Wuyou. “None. I wish to see what happens.” He looks a little ill.`,
          `“My wife went in for it once. In the capital; not gourds. Beans. I could not attend. There was a succession to arrange.” He’s straightening the candles. “She was placed third. She was beaten by a cooper, and by a man who had died that week. She had a card for it, about so big. She came into my study and she pinned it on the wall, my lord, directly over my certificate. First in the Empire. One could see just the edges.”\n\nHe’d supposed for years that it was a joke against him. It has come to him lately, he says, that she was only pleased.\n\n“I have never been third at anything. I’ve never been put anywhere by a man who hadn’t read my file.” He closes his fan. “I want to be looked at by an old person with a piece of string.”`,
        ],
        ask: "He’s waiting. “I ought to be supervised, my lord,” he says. “I am not safe near a competition.”",
        answers: [
          { label: "“Give me the Ledger until the show.”", tone: "righteous", reply: `He takes it as you’d take a sentence. The Ledger comes out of his sleeve and he sets it in your hands, and you’re surprised, as always, by the weight.\n\n“Thank you, my lord. I feel quite naked.” He bows. He gets as far as the door. He comes back, and with great reluctance draws a second, slimmer volume out of his boot. Then he lifts his hat.\n\n“That one,” he says, “is mostly recipes.”` },
          { label: "“I’ll allow you one lie. Save it.”", tone: "demon", reply: `“One,” says Xie Wuyou.\n\nYou might have handed a drunkard a thimble. He holds it up to the light. He turns it round. A single lie, for an entire summer; he’s told more than that ordering lunch. You can see him already thinking of places to spend it, and thinking better of them.\n\n“I shall keep it for something beautiful,” he says. He writes it in his pocketbook, under Assets, with the date.` },
          { label: "“Tell me each night what you didn’t do.”", tone: "neutral", reply: `“Didn’t,” he says. He savours it. “A report of omissions.”\n\nThe first comes the same evening, by the front door, on one sheet. ‘Today I did not write to Widow Shan’s brother-in-law. I did not learn when she waters. At four o’clock a man offered me the price of Potter Lu’s manure, unprompted, and I left the room.’\n\nUnderneath, smaller: ‘I had to take hold of the door.’` },
        ],
      },
      needs: [
        { kind: "resource", key: "cave_sulphur", effort: 2, use: "against mildew" },
        { kind: "scroll", key: "gatherWard", qty: 2, use: "slugs, who won’t negotiate" },
        { kind: "dish", key: "still_heart_tea", qty: 4, use: "the grower, who isn’t sleeping" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "xiewuyou_u1a",
          line: `I met Widow Shan at the pump, my lord. She asked how mine was coming on. I heard myself say, ‘Slowly.’ It was true! I had no purpose in saying it! She told me to try fish heads.`,
          replies: [
            { say: "And will you?", back: `I lay awake over it. Is it sound advice? Is it a feint? Does she want me to be seen buying fish heads? *He lowers the pick.* At dawn I concluded that she had simply told me about fish heads. I was exhausted.` },
            { say: "What’s she like?", back: `Seventy. Arms like a bargeman. She addressed me as ‘duck’. I have been called a viper by two emperors, and I never blushed for either of them.` },
          ],
        },
        {
          id: "xiewuyou_u1b",
          line: `One is told to pinch out all the fruits but one, so that the one may be large. I had the scissors in my hand on Monday, my lord. There are eight. I’ve put the scissors away again. I shall think of a reason presently.`,
          replies: [
            { say: "They’ll all be small, then.", back: `Eight small, undistinguished gourds. Yes. *He chips at the same place for some time.* I used to be so very good at that, you know. The scissors.` },
            { say: "Leave them. I like eight.", back: `Then it is policy. I am so relieved. I had named two of them.` },
            { say: "Is that why you’re not sleeping?", back: `That, and a sound I took for the slugs. It was the cricket, walking about. He’s worried as well.` },
          ],
        },
      ],
      make: {
        kind: "garden",
        title: "Putting in one seed",
        start: `The hole should be as deep as the first joint of the finger. Whose finger, my lord? The authorities are silent. I have used yours. Pray stand still.`,
        mid: [`In my day one had people for soil.`, `It has gone in pointed end down. Is that an omen, or a gardener’s error?`, `The Minister of Rites is watching us from the peonies. Ignore him.`, `Should one say anything? Lan used to say something. I believe it was ‘Up.’`],
        splendid: `A straight stake, a level bed, and not a slug who has not been served with notice. I find I have mud on my knees, my lord. I should like it left there.`,
        fair: `It leans. I’ve leaned all my life and been thought elegant. We’ll tie it to a stick and call it posture.`,
        poor: `I appear to have watered my own shoes, and planted the label. The seed is here, in my cuff. Shall we begin again? I find that I don’t mind in the least.`,
      },
      close: {
        pages: [
          `It comes up. He sends you a note about it: one word, ‘Up’, in his own slanting hand.\n\nBy the end of the month it’s climbed out of its bed and has started along the wall, and most mornings, if you walk by the low end of the terrace early enough, there’s a pair of black silk shoes set side by side on the path and beyond them the disgraced Minister Xie on an upturned bucket. He wears his spectacles there. He doesn’t appear to be doing anything. Once you hear him reading aloud to it, from the grain regulations, and stopping to ask what it thinks.`,
          `On the day for entries you go down to the village with him. There’s a trestle, a pot of paste, and Grandfather Nie, who’s eighty and has the string round his neck. He asks the name. “Xie.” He asks what Xie does.\n\nYou can hear a long procession of titles go by behind the fan. “I was a clerk,” says Xie Wuyou. “I am retired.”\n\n“Very nice,” says Grandfather Nie, writing. “It gets you out in the air.”\n\nXie walks beside you up the hill afterwards with his number pinned to his chest. It’s eight. He’s touched it twice to see if it is straight. You have seen him wear the seal of the realm with less attention.`,
          `At the turn of the road he stops.\n\n“My lord, I have done something dreadful.” He’s gone a bad colour. “I was doing the accounts just now, in my head, to calm myself. There’s a ham in them. The third of last month: one ham, large, to a Miss Nie, at the dye-works. I’ve no recollection of it.” He turns his right hand over and looks at the palm, then at the back. “She is his niece. She has the ear of the old man. I must have been thinking of something else. I was bribing the judge, my lord, in the way that another man hums.”`,
        ],
        ask: "The number eight is flapping in the wind. “What does one do?” says Xie Wuyou. “About a ham?”",
        answers: [
          { label: "“You go back and ask for it.”", tone: "neutral", reply: `It takes him an hour. You wait on the wall. When he comes up the road again he’s carrying two thirds of a ham in his arms like an infant.\n\n“She said, ‘Was it not a present?’ I said that I feared it was a bribe. She said, ‘What for?’ I said, for a gourd.” He sits down by you. “She laughed until she had to hold on to the vat. Then she cut a slice for herself, and one for me, and we ate them standing up. And she gave me the bone for soup. I’m not sure that I have ever been so humiliated. Would you care for some?”` },
          { label: "“Tell Nie. Let him mark you down.”", tone: "righteous", reply: `He goes straight back, then and there, before he can be clever about it. You see it from the road, small and clear: the black robe, bowing; the old man putting a hand behind his ear; the robe bowing lower, and saying it again louder. The whole queue turns round.\n\nHe returns with his hat not quite straight. “Two points,” he says. “He wrote it on the form. ‘Less two, ham.’ I asked if there was an appeal, and he said no.” He walks on several paces. “My lord, there was no appeal!” You haven’t seen him so happy since the spring.` },
          { label: "“Send a ham to every grower.”", tone: "demon", reply: `He thinks about it from all sides, and there isn’t a wrong one. “Then it’s no longer an advantage,” he says slowly. “It is merely lunch.”\n\nThey go out on Thursday, seven hams, with no note, since he can’t think what a note would say. By the weekend he’s had a jar of pickles, a dozen eggs, a pair of knitted mittens, and a visit from Constable Hu, who stayed two hours and told him all about his feet.\n\n“They think I am friendly,” says Xie Wuyou to you, aghast. “It’s gone all through the village.” He has got the mittens on.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "The Usual Suspect",
      open: {
        place: GREEN,
        pages: [
          `There’s a deputation. It’s come as far as the bottom of your road and stopped there, not liking the stairs, so you go down to it. In front is Widow Shan with a wheelbarrow. In the barrow, on a cushion, is the Duke. He’s as long as a man’s leg and as handsome as a vase, and he is in two halves.\n\n“That was Tuesday,” says Widow Shan. “I heard my own name called out in the lane, very urgent. I ran. There was nobody. When I came back the prop was gone.”\n\nBehind her they all start at once.`,
          `Constable Hu’s was eaten, stalk and all, by a goat that somebody had borrowed that morning, with a polite note. Potter Lu has had a letter from a Society, pointing out under which by-law his gourd is a marrow. The Meng twins, who’ve grown theirs together for twenty years, each got word of what the other had been saying, and have sawn the trellis down the middle. All in one week. No door’s been forced; no one has been so much as jostled.\n\nIt has been done, you can’t help seeing, extremely well. Every eye in the crowd has gone past your shoulder. Xie Wuyou has come down the road behind you with a watering can.`,
          `He reads the letters. He’s offered the goat’s note, and he reads that. You see him start to nod, as one craftsman at another’s joint, and stop himself.\n\n“My lord,” he says, very low, “I didn’t do it.”\n\nNobody has said that he did. Nobody’s said anything. Widow Shan is looking at his hands.\n\n“I have been accused of a great deal in my life, and I was always guilty, or I had something worse in hand that week. I know how that’s done. One bows, and changes the subject.” The can is dripping on his shoe. “I’ve never been innocent before. How does one go about it? It feels exactly the same, and nobody can tell.”`,
        ],
        ask: "He isn’t play-acting. His hand’s not steady. “Do you believe me?” says Xie Wuyou.",
        answers: [
          { label: "“Yes.”", tone: "righteous", reply: `He waits for the rest of it. There isn’t any.\n\n“Just that,” he says. “With no evidence.” He sets the can down on the road, and squares the handle. “I had prepared fourteen proofs, my lord. There’s one with a diagram.” Then for a moment he can’t go on. It’s Widow Shan, of all people, who blows her nose. She says well, if he says so, and it’s true she’d have thought a man like that would do it from further away.` },
          { label: "“You’d never have used a goat.”", tone: "demon", reply: `“I should think not!” It bursts out of him. “A goat! It leaves hoofprints, it can be traced to an owner, and it can’t be relied on to finish! I’d have had the constable transferred!”\n\nThere is an awful hush upon the road. He hears what he’s said. But Constable Hu is nodding. “He would, you know,” says Constable Hu to the rest. “That’s got the ring of it.” And you see the whole crowd reluctantly begin to consider that this might be somebody else.` },
          { label: "“Where were you on Tuesday?”", tone: "neutral", reply: `“On a bucket,” says Xie Wuyou. “From dawn. Reading it the grain regulations.”\n\n“Did anybody see you?”\n\n“A slug.” He shuts his eyes. “My lord, I’ve built alibis for assassins that would stand up in heaven. I had three men once who’d swear I was at the opera. And the one time I’m in need of it...”\n\n“I saw him,” says a little girl at the back, with a finger in her nose. “He does voices.” So that’s in the record now, for good. You watch him weigh it, and decide that hanging would have been worse, but not by much.` },
        ],
      },
      needs: [
        { kind: "resource", key: "galena", effort: 2, use: "to match the grey in that ink" },
        { kind: "resource", key: "glowcap", effort: 1, use: "light that shows rubbings-out" },
        { kind: "dish", key: "millet_cakes", qty: 6, use: "for the deputation, who’ve walked" },
      ],
      beside: { skill: "scribing", minutes: 20 },
      asides: [
        {
          id: "xiewuyou_u2a",
          line: `Observe the Society’s letter, my lord. The loops. That is General Peng’s hand, out of my own Ledger: number forty of the sixty-one. A most distinguished forgery. He’s spelled ‘marrow’ with a horse in it.`,
          replies: [
            { say: "Someone’s been in your papers.", back: `Someone has been in them with a crumb. *He tilts the sheet to the light; there’s a small round spot of grease.* I know every spy on this mountain. Not one of them eats while he’s working.` },
            { say: "You sound almost proud.", back: `I’m appalled. *He goes back to the loops.* He has got the hook on the seventh stroke. It took me a fortnight, that hook.` },
          ],
        },
        {
          id: "xiewuyou_u2b",
          line: `The clerks have been so kind. They’ve each come by my desk, separately, to say that they quite understand, and that it was masterly. I said that it wasn’t me. They winked, my lord. All eleven.`,
          replies: [
            { say: "It’s your own reputation.", back: `I gave it the best years of my life. Every whisper hand-finished. It turns out to be very like a dog that one’s trained to bite. It’s sitting on my foot now, delighted with itself.` },
            { say: "I could issue a decree.", back: `‘The Sovereign declares that his spymaster is harmless.’ I’d be ruined by sundown. *A small dry cough.* You might put it in a drawer, though. I should like to know that it was there.` },
            { say: "What would Lan have said?", back: `‘Well, Wuyou, whose fault is that?’ *It’s so prompt that it must have been said often.* And then she’d have gone and sat with Widow Shan. I hadn’t thought of that. I’ll take the cakes down myself.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Reading the letters",
        start: `Four letters, one goat’s note. We compare each stroke with the Ledger. Take the lamp, my lord. Somewhere in here he will have forgotten to be somebody else.`,
        mid: [`This is Peng. This is the abbot. This... is the abbot with a cold.`, `He has ruled lines first, and rubbed them out. How careful.`, `Page nineteen has been folded at the corner. Who folds a page of the Ledger?`, `A second crumb. Dumpling. Pork, I think, and chive.`],
        splendid: `There: every hand accounted for, and beneath them all the same round, patient, awful spelling. I know that crumb, my lord. I’ve seen it before.`,
        fair: `Enough to be going on with. We have mistaken an ink-blot for a county, but the crumb is conclusive. I had rather it weren’t.`,
        poor: `I’ve accused the abbot, two dead poets and myself. It doesn’t signify. *He is looking at the floor.* My lord, there’s chalk down here.`,
      },
      close: {
        place: ARCHIVE,
        pages: [
          `The long table in the archive has been two inches higher than it was since the winter, by his order, and he’s never told anyone why. He takes the lamp off the hook now, and hitches up his robe, and gets down on his hands and knees. You get down next to him.\n\nIt’s snug under there. There’s a blanket, and a plate. On the flagstones somebody has drawn the whole of the Lower Village in chalk, lane by lane, with the slopes hatched in, and on it stand seven acorns. Six have been knocked over. By every one there’s a flag made of a pin and a scrap of blotting paper, and on the flags it says things like DIVIDE THE ALLYS.`,
          `The boy is nine or so. He’s got a finger keeping his place in a book of maps. He looks round at the two faces under the table edge, and he isn’t frightened; he shuffles over to make room.\n\n“There’s only Widow Shan left,” he tells Xie Wuyou. “But hers is busted, so that’s all of them. You’re going to be first.” He waits. “I did it all out of your book. I did chapter four twice. Are you pleased?”`,
          `You’ve known him laugh at a gallows. He’s kneeling on cold stone with his hat knocked crooked by the table, looking at a goat drawn in chalk, with an arrow to show which way it had gone. The goat has a small general’s plume.\n\n“It is quite brilliant,” Xie Wuyou says. His voice has hardly any breath in it. “I couldn’t have... At your age I certainly couldn’t have. The twins, now. How did you know what each of them would believe?”\n\n“You just think what they’re scared of,” says the boy. “It’s on page nine.” The lamp’s shaking. The boy looks at it, then at him, and some of the light goes out of his face. “Did I do it wrong?”`,
        ],
        ask: "Xie Wuyou turns to you. For once in his life there’s nothing behind it. He doesn’t know what to say.",
        answers: [
          { label: "“Have you two eaten?”", tone: "neutral", reply: `They haven’t. You send up for dumplings, and the three of you have them there, under the table, with your knees up.\n\nIt’s round the second plate that Xie begins to tell him about Widow Shan’s arms. How she’d called him duck. He tells him about the twins’ mother, who’d planted that trellis; and how Constable Hu, when he found the bare stalk, had taken off his hat to it. The boy eats slower, and then stops. “That’s not in the book,” he says.\n\n“No,” says Xie Wuyou. “I left it out. I had it all in my notes, and I left it out.” He passes him the vinegar.` },
          { label: "“It’s perfect. Now, can you undo it?”", tone: "demon", reply: `The boy frowns. He looks along the lanes, the acorns, the flags. “It doesn’t say how,” he tells you. He turns to the end of the book to make certain. “There isn’t a chapter.”\n\n“No,” says Xie Wuyou. “I never wrote one.”\n\nIt’s quiet but for the cricket. Then he pulls his spectacles out of his sleeve, in front of a witness, and puts them on. He licks his thumb and rubs out one of the arrows, and holds out his hand for the chalk. “I suppose,” he says, “it would begin with the goat.”` },
          { label: "“You’d better ask Widow Shan.”", tone: "righteous", reply: `“She’ll shout,” says the boy.\n\n“I should think so,” says Xie Wuyou.\n\n“Do I have to go on my own?”\n\nYou’d been going to answer. But Xie’s already backing out, robe first, and getting up by stages with a hand on the table, and brushing the chalk off. He holds the hand out, down there in the lamplight. There’s chalk on that too. “I have never done it either,” he says. “I’ve signed one or two. I believe that one knocks, and then takes one’s hat off, and after that I’m as much in the dark as you.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Less Two, Ham",
      open: {
        place: GREEN,
        pages: [
          `He calls the growers together on the green, in the rain, three days before the show. He has a speech. You know he has, because you met him at five this morning walking up and down with it. He takes off his hat. The water runs down his neck. All seven of them look at him with their arms folded, and the boy looks out from behind the barrow.\n\n“I have come,” says Xie Wuyou, “about Tuesday.”`,
          { by: "1o", say: [
            `Then he asks you for the Ledger. He opens it on the tail of Widow Shan’s barrow, holding his hat over the page, and writes, and reads it out as he goes. “‘In the matter of seven gourds. One goat, four letters, one voice in a lane. The offender: Xie Wuyou.’” He blots it on his sleeve. It’s the first false entry that he’s ever made in that book. There’s a sort of sigh. They’d known it all along.`,
            `“It was I,” he says. “The goat. The Society. All of it, and I would do it again.” He does the smile, too, the thin one. It’s flawless. It ought to be; he’s been saving it since spring. You see him strike it off in his head, one lie, spent, under Assets, and there’s a sort of sigh from the growers. They’d known it all along.`,
            `“Every evening,” he says, “I am obliged to tell my lord what I have not done. I haven’t anything for tonight. I did it. All of it. The goat as well.” It’s so simply said that for a moment even you are looking for the goat on him. There’s a sort of sigh. They’d known it all along.`,
          ] },
          `“He never!”\n\nThe boy’s come out in front of everyone. He is scarlet to the hair. “He never did, it was me, and he’s a liar! He wouldn’t even use a goat! He said it was unreliable!” He’s kicked the barrow in his fury, and the front half of the Duke rolls out on the grass. “I wanted him to win. He reads to it,” says the boy, and bursts into tears.\n\nNobody knows where to look. Xie Wuyou has framed ministers. It’s plain that he’s never had anybody burst in and refuse to let him be hanged. He puts his hat on the boy’s head, where it comes down to the chin, and leaves his hand on top of it.`,
        ],
        ask: "Widow Shan picks up her half of the Duke and wipes the mud off. “Well,” she says. “Three days. Who’s got an idea?”",
        answers: [
          { label: "“He could be sewn.”", tone: "neutral", reply: `“Sewn,” says Widow Shan. She puts one half to the other and squints along the join. “My gran sewed a bucket.”\n\nXie has already got the by-laws open under his sleeve. “An exhibit may be shown in any number of pieces,” he reads, “provided that they are all there.” He looks up with the rain on his spectacles. He’s quite pink. “My lord, it says so. It really does say so! I haven’t touched it!” He passes it round, so that everyone can see there’s been no rubbing-out.` },
          { label: "“Let the boy think. It’s his campaign.”", tone: "demon", reply: `The hat tips back. There’s a nose under it, running. He looks for a while at the two halves, and he looks at the goat, which has come along with the constable.\n\n“If you sewed him,” says the boy, thickly. “And the constable’s is inside the goat. So couldn’t you put the goat in?”\n\nYou hear Xie Wuyou draw a breath. Seven growers think about it. “It’s been raised from seed,” says Potter Lu at last. “In a manner of speaking.” And Constable Hu, very slowly, begins to brush his goat.` },
          { label: "“I’ll hold the pieces. You all sew.”", tone: "righteous", reply: `So you find yourself on Widow Shan’s kitchen floor with the front end of a Duke between your knees and a widow on either side threading needles. Nobody bows. Somebody’s told you twice to keep your elbow in. The Meng twins have come, separately, and sat down at opposite ends of the room, and now one’s asking the other to pass the wax. “Pass it yourself,” says the other, and does.\n\nXie is threading for the whole table. He’s the only one who has brought spectacles. He passes them round.` },
        ],
      },
      needs: [
        { kind: "resource", key: "bloodvine", effort: 2, use: "thread that tightens as it dries" },
        { kind: "resource", key: "vulture_quill", effort: 1, use: "needles, fit for a Duke" },
        { kind: "dish", key: "sturgeon_hotpot", qty: 4, use: "seven growers, one boy, no hard feelings" },
      ],
      beside: { skill: "foraging", minutes: 25 },
      asides: [
        {
          id: "xiewuyou_u3a",
          line: `I have been apologising since Tuesday, my lord, house by house. It’s remarkable. One goes in with nothing in one’s hand. They shout. One agrees with them. And then they put the kettle on. I had no idea it was so CHEAP.`,
          replies: [
            { say: "Who shouted loudest?", back: `The twins. In harmony. They were halfway down my character before they noticed they were speaking to each other. I crept out. I didn’t even take the credit.` },
            { say: "And the boy?", back: `He stands next to me with his hat off. My hat. At the third house he said, ‘I’ll do this one.’ I waited by the gate. I’ve waited outside treaty tents with a quieter stomach.` },
          ],
        },
        {
          id: "xiewuyou_u3b",
          line: `He won’t tell me his name. The boy. I have been careful not to find it out. It would go in a file, you see, my lord. Everything I know goes in a file, sooner or later. I should like there to be one thing that he can hand me himself.`,
          replies: [
            { say: "He will, when he’s ready.", back: `Just so. In the meantime I say ‘you, sir’. He says ‘you, sir’ back. We’re like two ambassadors with one language between us and it isn’t either of ours.` },
            { say: "You know it already.", back: `I know that it has two characters, and that his mother does laundry on Fridays. I shut my own mouth at that point, my lord, by hand. *He shows you: finger and thumb.*` },
            { say: "He’s fond of you.", back: `*He’s cut the wrong vine and doesn’t notice.* My son would have wanted that goat to have a rank. I’ve been thinking so all week. Lieutenant, at the least. It is odd. I thought it, and it was only funny.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Sewing up the Duke",
        start: `You hold His Grace together, my lord. I’ll pierce, the boy will thread. Widow Shan has promised to say nothing. She is saying it very loudly.`,
        mid: [`Small stitches. He’ll be measured with a string, not a cannon.`, `I have mended two alliances that were in better condition than this.`, `Out of the light, lieutenant. The goat is not to eat the thread.`, `Pull. Gently. There, he’s closing. Look at that. He’s closing!`],
        splendid: `Ninety stitches, my lord, and he doesn’t leak. He looks like an old soldier. Widow Shan says that he’s better-looking than he was. She said it to the boy.`,
        fair: `He has a slight squint about the waist. So had the last Duke I knew, and he was considered a great beauty. He’ll stand.`,
        poor: `He’s in one piece, in the sense that nothing has fallen off yet. We will ask people to admire him from the left, and not to cough.`,
      },
      close: {
        pages: [
          `The green’s full of trestles and bunting and wasps. Grandfather Nie goes down the line with his string, saying nothing, writing on cards. He measures the Duke, seam and all, twice. He looks into the goat’s mouth.\n\nXie Wuyou stands behind number eight with his hands folded. Eight small gourds from one vine: he was allowed to show only the one, and it took him all night to choose. It’s got a crook in the neck. He’s in his plainest grey, and he has wiped his palms down it twice. The old man bends down. The string goes round. He hears Nie sniff. You’d swear that he has stopped breathing altogether.`,
          { by: "1c", say: [
            `FIRST, the Duke. SECOND, the goat, which is asleep. And by the crooked gourd a card about so big, in an old man’s capitals: THIRD. X. WUYOU, CLERK. A FAIR GOURD. NECK WANDERS. Miss Nie from the dye-works calls out across the green to know if there’s any more of that ham.`,
            `FIRST, the Duke. SECOND, the goat, which is asleep. And by the crooked gourd a card about so big, in an old man’s capitals: THIRD. X. WUYOU, CLERK. A FAIR GOURD. NECK WANDERS. LESS TWO, HAM. He’d have been second without it. He reads that line again and again, as though somebody had written him a poem.`,
            `FIRST, the Duke. SECOND, the goat, which is asleep. And by the crooked gourd a card about so big, in an old man’s capitals: THIRD. X. WUYOU, CLERK. A FAIR GOURD. NECK WANDERS. Seven growers, full of ham, come and thump him on the back in turn. By the fourth he’s stopped flinching.`,
          ] },
          `That was weeks ago. It’s dried, since then, on the archive windowsill, and gone the colour of tea. Tonight he’s cut the top off with a small knife, and filled it, and is trying how it pours: one drop at a time out of that crooked neck on to the inkstone, better than the jade one he had from an emperor. The boy’s asleep under the table with the cricket. He went in for the under-tens, with a radish. He’d had to fill out a form for it. He had brought the form to Xie, and stood there, and let him read the top line.\n\n“I’m not going to tell you what it said, my lord,” says Xie Wuyou. “He hasn’t told you.” It’s in his breast pocket. He’s got the card in his other hand, and a pin.`,
        ],
        ask: "He looks round the walls: maps, warrants, a great many seals. “My certificate burned with the house,” he says. “I’ve nothing to hang it over. Where does one put a third?”",
        answers: [
          { label: "“By the window. Where she’d see.”", tone: "righteous", reply: `He goes over and holds it there, at the height of someone rather shorter than himself. It takes him some time to get it straight. When he has, he tips it with one finger until it isn’t.\n\n“She never could,” he says.\n\nHe pushes in the pin. There’s a vine out there, brown now, with seven little gourds still hanging on it that he hasn’t had the heart to pick. He pours for you both, the bitter one, and then sits down in the near chair, the one that’s got its back to the door. You don’t think he’s noticed. You say nothing about it, and he tells you about the cooper.` },
          { label: "“Pin it on me. I grew it too.”", tone: "demon", reply: `“You held the stake, my lord.”\n\n“I was the finger.”\n\nHe can’t dispute the finger. He does it with immense ceremony, breathing through his nose, as he must once have pinned stars on generals, and stands back. The Sovereign of Cloudpeak, third in gourds.\n\nThen his mouth goes. It starts as the thin smile, and gets away from him. He has to take hold of the table, and he shushes himself, and points at the floor, where the boy’s asleep, and it’s no use at all. You’d heard him be amused before. You hadn’t known that he had a laugh like that. It’s dreadful. It sounds like a goat.` },
          { label: "“Under the table. He won it for you.”", tone: "neutral", reply: `You go down after him with the lamp. The chalk village is still there. Somebody has stood all the acorns up again, and there’s an eighth, a bit to one side, on the hill.\n\nHe pins it to the underside of the planks, where you’d see it if you were lying on your back with a book. He lies down to make sure. So you do too, since there’s room, with the boy’s feet against your ribs. THIRD, it says, above your heads.\n\n“One can see just the edges,” says Xie Wuyou. He means of the table. The lamp burns down a good way before either of you thinks of getting up.` },
        ],
      },
    },
  ],
  thing: {
    name: "Number Eight",
    glyph: "瓠",
    look: [
      `A small bottle gourd, dried to the colour of tea, with a crook in its neck. It stands by the archive inkstone and lets the water down a single drop at a time. It was raised from seed by the exhibitor’s own hand, and nobody was paid.`,
      { by: "1c", say: [
        `There’s a faint smell of ham about its history.`,
        `The marking on the card is final. There was no appeal.`,
        `It’s generally to be found with a pair of village mittens beside it.`,
      ] },
      { by: "3c", say: [
        `The card hangs in the window, not quite straight, where one would see it coming up the garden.`,
        `The card is sometimes on the wall and sometimes on the Sovereign, according to who has annoyed whom.`,
        `The card is under the long table, for the benefit of readers lying on their backs.`,
      ] },
    ],
    lifts: ["scribing"],
    art: "A small dried bottle gourd with a crooked neck, tea-coloured and polished, tipped on a carved wooden stand and letting a single drop of water fall on a black inkstone, on a scholar’s desk in a tall archive at night, one lamp, a small handwritten show card pinned a little crooked by the window, brown autumn vine with tiny gourds outside, under the long table a child’s chalk map of a village with acorns standing on it, painterly xianxia style, 16:9, no people",
  },
  ends: [
    `Xie Wuyou, first in the Empire, was placed third for a gourd at the Lower Village show, behind a widow and a goat. The Sovereign saw him hang the card by the window, and tip it with one finger until it was crooked.`,
    `In the autumn the Shadow Advisor came third with a gourd that nobody had bribed anyone about, in the end. The Sovereign wore the card. A laugh was heard from the archive that several clerks reported as livestock.`,
    `A gourd was raised at Cloudpeak without a single intrigue, though not for want of help. The card, which says THIRD, was pinned beneath the long table, and the Sovereign lay on the floor there for some time to look at it.`,
  ],
  later: [
    {
      who: "xiewuyou",
      talk: {
        id: "xiewuyou_ul_chapter",
        line: `We’re writing a last chapter to the Ledger, my lord, the lieutenant and I. ‘On Putting Things Back.’ He dictates. We have got as far as the goat. He says that I use too many clauses.`,
        replies: [
          { say: "He’s right about the clauses.", back: `I know it. He read me one aloud, and ran out of breath, and lay down on the floor to make his point. Lan used to do it with a cushion over her face.` },
          { say: "What does it advise?", back: `‘Go to there house. Take your hat off.’ I’ve let the spelling stand. I tried to improve on it for an entire evening, and I merely made it longer.` },
        ],
      },
    },
    {
      who: "xiewuyou",
      talk: {
        id: "xiewuyou_ul_shan",
        line: `Widow Shan has offered me a cutting of the Duke, my lord, for next year. To my face, at the pump. I asked what she wanted for it. She said, ‘Nothing, duck.’ I have been turning that over since Monday.`,
        replies: [
          { say: "She means nothing.", back: `So I have come to believe. I’ve had it looked at from every side. *He sips.* I told the clerks that I was hopeful of second. They have opened a book on it. I’ve asked not to be told the odds.` },
          { say: "Take her some ham.", back: `As a gift? With no motive? It must be very clearly labelled. *He is feeling for a brush.* ‘Not a bribe.’ No. That’s precisely what one would write. My lord, how do ordinary people send a ham?` },
        ],
      },
    },
    {
      who: "waner",
      talk: {
        id: "waner_ul_gourd",
        line: `Third, my saint! He has told EVERYONE. He came backstage to tell me. He stood about for ten minutes, sighing at the scenery, until I asked him what was new. I have died on stage with less build-up~`,
        replies: [
          { say: "What did you say to him?", back: `That I was wild with envy. He bowed so low that his hat came off. Then a small boy ran out from behind my curtain, put it on his own head, and marched off with it. They’d REHEARSED it. I’m sure they had.` },
          { say: "He’s earned it.", back: `Of course he has. That’s what makes it unbearable. A villain of his standing, going about with an honest thumb! *She fans herself.* I’ve asked him to put me down for a radish~` },
        ],
      },
    },
  ],
};
