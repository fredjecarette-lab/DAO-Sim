// Ye Wan'er's undertaking: a villainess on seven strings, to finish the puppet play that her father's men stopped in the
// middle of act two when she was nine. The street that saw it has been at feud ever since over how it ended. Kept from her
// own files: the second troupe that let her work the villainess, the lotus pond, the opera house in the Jade Metropolis.
import type { Undertaking } from "./types";

const PAVILION = { art: "halls/jade_pavilion_3", name: "Her Dressing Room" };
const FERRY = { art: "cities/willow_ferry", name: "Eel Steps, Willow Ferry" };

export const UNDERTAKING_WANER: Undertaking = {
  id: "waner",
  title: "The Rest of Act Two",
  hook: "A lady with a poisoned cup has been kept waiting fifteen years",
  place: FERRY,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Lady with the Cup",
      open: {
        place: PAVILION,
        pages: [
          `“You’re to swear first,” says Ye Wan’er, and she makes you do it with your hand on a wig. She has sent her dresser home. She has checked behind the screen, twice, and inside a trunk. “If this gets about, my saint, I’m finished. I own an opera house. I’ve had a duke weep on my shoes~”\n\nThen she can’t say it. She opens her fan, and shuts it, and goes and moves a jar from one end of the table to the other. “I want a puppet,” she says, to the jar.`,
          `When she was nine she ran off with a puppet troupe. You know that much; it’s in her repertoire. What she leaves out is how it stopped. “We were at Willow Ferry, down on Eel Steps, where they gut the fish. Two hundred people sitting on buckets. And I had the villainess, darling. Lady Comb. I’d got the poisoned cup right up to the prince’s mouth, and you could’ve heard a scale drop. And Father’s men came up through the middle of the audience and lifted me down.”\n\nShe holds up her left hand, and it’s curled round nothing. “I still had her on the strings. They threw her off the bridge on the way home.”`,
          `“It’s a tuppenny melodrama. There’s a talking crab in it. I’ve died on nine great stages since, exquisitely. And some nights I’m taking my bow, with flowers coming at me from all sides, and my arm’s still up.” She looks at the hand, and puts it away in her sleeve as though it had interrupted her. “I’d like to finish the scene. That’s all. One alley, one evening, a dozen drunks and a cat. Nobody will remember. I’ll wear a false nose~”`,
        ],
        ask: "She sits down at the mirror and looks at you in it. It’s easier for both of you. “Well? Say something wounding. I’ve prepared four replies.”",
        answers: [
          { label: "“What did Lady Comb look like?”", tone: "righteous", reply: `None of the four seems to fit. “She’d a chipped ear,” says Wan’er. “She’d been somebody’s chair leg. One eye was bigger than the other, so she always seemed to have just thought of something.” Her hands have come up again, and they’re working, thumb and two fingers, and you can very nearly see what’s hanging from them.\n\n“She was the first person who ever did as I told her,” she says. She notices the hands. “You’ll have to carve. I’ve got a matinee, and nails.”` },
          { label: "“I want to be the crab.”", tone: "neutral", reply: `“You can’t *start* with the crab,” says Wan’er. “Men have trained for years. The crab’s the only one with any sense.” She’s turned right round on the stool. “Do the walk. No. Do it as if you’d been asked to leave.”\n\nYou do the walk. You do it all the way to the window. When you look back she has her fan over her face to the eyes, and the eyes are swimming. “You’ll be the prince,” she says, when she’s able to. “He’s mostly wood. We’ll work up to the crab.”` },
          { label: "“Do your father’s men need visiting?”", tone: "demon", reply: `“Darling.” She’s so pleased that she forgets to purr it. “No. They were carters, on wages. One of them gave me his handkerchief. That’s what was so awful, there was nobody to bite.” She picks a hair from the comb and lets it float down. “I’d have liked somebody in that alley to stand up, that’s all. Just one. I kept looking.”\n\nThen the fan snaps open, and out comes the whole smile with every lamp lit. “So! Wood, my saint. She’ll want a nice light head. She was never one to dwell on things~”` },
        ],
      },
      needs: [
        { kind: "resource", key: "ghost_willow", effort: 2, use: "a head that’s light enough to toss" },
        { kind: "resource", key: "cinnabar_ore", effort: 1, use: "her mouth, and a little for her conscience" },
        { kind: "resource", key: "heron_plume", effort: 1, use: "eyelashes. Don’t laugh" },
      ],
      beside: { skill: "hunting", minutes: 15 },
      asides: [
        {
          id: "waner_u1a",
          line: `A heron, my saint, has exactly the eyelashes I’ve been paying a man in the Jade Metropolis for. Look at it. It’s doing the widow from *The Third Umbrella*. It’s doing her better than I do~`,
          replies: [
            { say: "It’s only fishing.", back: `So was she, darling. *She has crouched down in the reeds in a gown that cost a village, chin on her fists.* Look how it waits. I’ve been told that I rush my entrances. I’ve just been told by a bird.` },
            { say: "Ask for its autograph.", back: `I’d rather ask who does its neck. *A plume comes spinning down, and she has it out of the air before it can touch the water.* One lash. Thank you, madam. You were wonderful tonight.` },
          ],
        },
        {
          id: "waner_u1b",
          line: `Seven strings, one for each knee, two for the hands, two for the head, and one in the small of the back. That last one’s the acting. If you want to know what anybody’s thinking, don’t look at the face. It’s all in the seventh string~`,
          replies: [
            { say: "What’s mine doing?", back: `*She walks round behind you to see.* It wants its dinner. It’s got a pebble in its boot, and it’s too proud to mention it. *She’s quite right about the pebble.* You see? I could’ve been an oracle. The hats are too dull.` },
            { say: "And yours?", back: `Mine’s been cut and knotted so often that I couldn’t tell you which end’s holding it. *It’s said gaily, and she goes on winding twine round her fingers, and round.* Pull it some time, darling. Something’s bound to twitch~` },
            { say: "Who taught you that?", back: `Uncle Tuber. It was his troupe. He’d a head like a yam and he drank like one, if they drink. He told me I’d good wrists. *She’s got the twine in a dreadful tangle.* I expect he’s dead. They broke up his booth, you see, on my account.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Carving her ladyship",
        start: `You take off everything that isn’t wicked, my saint, and then stop. Most sculptors go on much too long. It’s how one gets heroines~`,
        mid: [`More nose. No woman ever poisoned a prince with a small nose.`, `That’s her *good* ear. Chip it. Go on, she’ll thank you.`, `She’s looking at me. Is she looking at you?`, `One eye bigger. Bigger. There, she’s had an idea~`],
        splendid: `Oh, there you are, you dreadful woman. Look at that lip. You’ve been leaning on somebody’s mantelpiece all this time, haven’t you, just waiting to be asked.`,
        fair: `She’s a little cross-eyed. She’s seen fifteen years go by since her last line, darling, she’s entitled to look in two directions.`,
        poor: `My saint, that’s a potato. It’s a potato with a grievance. *She holds it up to the lamp and starts, despite herself, to do the voice.* ...No. Leave it. I’ve worked with worse, and paid them more.`,
      },
      close: {
        place: FERRY,
        pages: [
          `“Nobody will remember,” she tells you again, on the way down to the river, from under a hat with a veil. You’ve only come to look at the place. She has the thing in a flour sack under her arm.\n\nThe Steps are just as she said, steep, silver with scales, stinking to heaven. What she hadn’t mentioned are the doors. All those on the left are painted red, and all of those on the right are blue, right down to the water. A chalk line goes down the middle. There’s a red tea house and a blue one, face to face, and two old women, one at either door, sit gutting eels, back to back.`,
          `A boy of about seven steps out in front of you with a fish head held ready. “Cup or Floor?” he says.\n\n“I beg your pardon?” says Wan’er.\n\n“Did he drink it, or did she pour it on the floor?” He’s waiting. He has very good aim, you feel. “The *prince*. In the play. My gran says he drank it, he was soft on her, anybody could see. And my other gran says that Lady Comb would’ve tipped it out, last thing, because of how her hand went. They used to share a house.” He jerks his chin at the two old women. “They’re sisters. They’ve not spoken since. It’s before I was born.”`,
          `Under the veil Wan’er has stopped breathing. It comes out of the boy in scraps. There was a wedding called off over it. There’s a Cup end of the graveyard. Every year, on the night, they have a fight.\n\n“Fifteen *years*,” she whispers, and grips your arm so hard that it’ll be blue tomorrow. “My saint, I’ve never had a run like it.” She sounds as though she was about to laugh. Then the nearer of the two old women gets up to empty her bucket, and feels her way round the edge of the chalk so as not to step on it, and the laugh doesn’t come.`,
        ],
        ask: "“You, then,” says the boy to you. The fish head hasn’t wavered. Doors have begun to open, red and blue. “Which are you?”",
        answers: [
          { label: "“Cup. He was soft on her.”", tone: "neutral", reply: `A cheer goes up on the left, and there’s hissing from the right. A red ribbon has been tied round your sleeve before you’ve so much as moved. Somebody’s aunt kisses you. The fish head changes hands, thoughtfully, and goes past your ear.\n\n“Soft on her!” says Wan’er, as you run. She has lost the hat. She’s got the flour sack in both arms like a baby, and she’s laughing and out of breath. “He’d known her ten minutes!” A blue door bangs. “...Did you think so? Truly? From the way I told it?”` },
          { label: "“Floor. It’s in her hand.”", tone: "righteous", reply: `A cheer goes up on the right, and there’s hissing from the left. Somebody ties a blue ribbon round your sleeve. An old man grips you by both elbows and says that he’s been telling them, the *wrist*, he’s been telling them for years. The fish head goes past your ear.\n\n“You weren’t even there!” says Wan’er, as you run. She has lost the hat, and she’s got the flour sack in her arms like a baby. At the top she stops, gasping, and stares at her own left hand. “What was it doing?” she says. “My saint? What on earth was I *doing* with it?”` },
          { label: "“Whichever one buys me a drink.”", tone: "demon", reply: `There’s a terrible silence. In fifteen years nobody’s ever thought of that. Then both of the tea houses surge out of their doors with a cup in every hand, and for a moment you’re the most popular man on the river, and the next you’re being pulled in two.\n\nWan’er gets you out of it by fainting. She does it beautifully, across the chalk line, exactly half on each side. “You’re a menace,” she tells you at the top, reeling, with one ribbon of each colour stuck in her hair. “They were *speaking* to each other. Did you hear? They were both shouting at you~”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Uncle Tuber",
      open: {
        place: PAVILION,
        pages: [
          `“I’ve told them they shall have the ending,” says Wan’er. She’s walking up and down in one slipper. “I wrote. Anonymously, on good paper. *On the night of the anniversary the true conclusion will be given.* They’ve both hung out flags. The sisters have ordered in extra eels.”\n\nShe comes to the wall, and turns. “And now I’m going to need it.” You ask her what. “The ending, darling. I was nine! I’d been in the troupe eleven days! I knew as far as the cup, and after that Uncle Tuber was going to whisper it to me.”`,
          {
            by: "1c",
            say: [
              `The red ribbon’s still on your sleeve; she won’t let you take it off. “You’re soft-hearted, it’s a point of view,” she says. “But I can’t go before two hundred people with a point of view.”\n\nAnd she has found him, too. That’s the other thing. He isn’t dead. He’s on an eel barge below the ferry, and has been all along. She has known since yesterday noon, and hasn’t gone.`,
              `The blue ribbon’s still on your sleeve; she won’t let you take it off. She has spent an hour at the mirror with her left hand in the air. “I can’t see it,” she says. “I tip it and it’s spite, and I tip it and it’s mercy. He’d know.”\n\nAnd she has found him, too. That’s the other thing. He isn’t dead. He’s on an eel barge below the ferry, and has been all along. She has known since yesterday noon, and hasn’t gone.`,
              `She has kept both of the ribbons. They’re on the mirror, red and blue, tied together at the ends. “You had them on one side of the street for the space of a drink,” she says. “I’ve filled houses for a month with less.”\n\nAnd she has found him, too. That’s the other thing. He isn’t dead. He’s on an eel barge below the ferry, and has been all along. She has known since yesterday noon, and hasn’t gone.`,
            ],
          },
          `“He’d four children to feed out of that booth. Father’s men put their boots through it.” The purr has gone clean out of her voice. “He called after me. In the alley. I couldn’t make out what it was. I’ve thought of a good many things it might have been.” She stops in front of her own shelves, silk, silver, crystal, everything a grown woman could send a man she’d ruined. “What does one *take*, my saint?”`,
        ],
        ask: "She has picked up a gold incense burner in the shape of a duck. She looks at it with loathing.",
        answers: [
          { label: "“Supper. He lives on an eel barge.”", tone: "righteous", reply: `“Supper,” says Wan’er. She puts down the duck. “He used to do an eel rice. In the thunder tin, on the road, when it wasn’t wanted for thunder.” It’s coming back to her, you can see it come, by way of the nose. “It tasted of tin. I had three bowls. I’d never been asked before whether I wanted more.”\n\nShe’s looking about for her other slipper. “And we’ll take him thunder. He never had enough thunder. He used to do it with his cheeks~”` },
          { label: "“Lady Comb. Let her go first.”", tone: "neutral", reply: `She gives you a long look over the top of the duck. Then she fetches the flour sack, and sets the villainess up on the edge of the table with her knees crossed, and the two of them eye one another.\n\n“She hasn’t got any hair,” says Wan’er. “I can’t send her to him *bald*.” And that has done it; she’s down on the floor at once among the trunks, and bits of her voice come up. Hair. Thunder, he was always short of thunder. An eel rice, in a tin. “He can shout at her,” she says, sitting back on her heels. “She’s used to it.”` },
          { label: "“Nothing. Go now, before you dress.”", tone: "demon", reply: `“In *one slipper*?” But you have the door open, and your eyebrows up. She takes four steps, stops on the sill, and goes grey under the powder.\n\n“Tomorrow,” says Wan’er. “I’ll go tomorrow. I’ll go in anything you like. I’ll go in the sack.” She’s holding on to the doorpost. It’s a minute before she can make it into a joke. “You’ve no idea of staging, darling. One wants an eel rice for it. One wants thunder. And she hasn’t any *hair*~”` },
        ],
      },
      needs: [
        { kind: "dish", key: "mist_eel_rice", qty: 3, use: "three bowls, as before" },
        { kind: "resource", key: "yak_wool", effort: 2, use: "a wicked head of hair" },
        { kind: "resource", key: "cave_sulphur", effort: 1, use: "thunder, by the tin" },
      ],
      beside: { skill: "alchemy", minutes: 20 },
      asides: [
        {
          id: "waner_u2a",
          line: `Stage thunder’s an art, my saint. Too much and you’re picking the front row out of the rafters. I did that once~ They were critics. The notices were superb, what one could read of them.`,
          replies: [
            { say: "How much is too much?", back: `You’ll see my face. I’ll be looking serene. If ever you see me serene, darling, lie down. *She taps in one grain more, listens to it, and beams at you.* That’s the villain’s entrance. Now we’ll do a small one, for regret.` },
            { say: "Did he really do it with his cheeks?", back: `And his boots, and a tray. He’d be under the stage, purple, doing a storm at sea, and I’d hear him wheezing between the claps. *The spoon has slowed.* I thought that he was the greatest man who’d ever lived. I’d met a marquis. I had something to compare.` },
          ],
        },
        {
          id: "waner_u2b",
          line: `I’ve been in the room with poisoners, my saint. I’ve told a warlord that his poetry limped. So would you kindly explain to me why I’ve combed a yak wig nine times this morning sooner than knock on the side of a boat?`,
          replies: [
            { say: "Because he was kind to you.", back: `Yes. Well. *She goes at a knot.* One knows where one is with the others. You can’t do a thing with people who were kind. You can’t even send them a bill.` },
            { say: "I’ll do the knocking.", back: `Would you? And say I’m a cousin. Say I’m the cat. *She combs in silence for a bit, and a good deal of yak comes out.* No. You knock, and then don’t let me run. I’m faster than I look, and I know where all the back stairs are~` },
            { say: "It’s a good wig.", back: `It’s magnificent! She looks like a scandal at sea. *She has set it on her own head, sideways, and sees herself in the bottom of a pan.* Oh, no. No, I look like him. I look exactly like Uncle Tuber.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Thunder by the tin",
        start: `Gently. It’s got a temper, and it doesn’t know its own strength. Rather like my second leading man~ Fold it, don’t stir. Nobody’s to sneeze.`,
        mid: [`If I say “exit”, my saint, I do mean the window.`, `Listen to it muttering. It’s learning its lines.`, `A pinch of cinnabar, for malice.`, `Serene? No, no, I’m not serene. This is just my face.`],
        splendid: `Hear that? It *rolled*. It went right round the room and came back and bowed. I’d have given ten years of my life for that at the Jade Metropolis.`,
        fair: `A little on the dry side. More of a landlord than a storm. But he’ll know it for thunder, and he needn’t hurt his cheeks.`,
        poor: `*She takes the wig off, and puts it out.* We’ve lost one tin, an eyebrow and the sensation in my left ear. There’s one left that works. We’ll walk very smoothly.`,
      },
      close: {
        place: FERRY,
        pages: [
          `You do the knocking. A hatch flies up, and out comes a head just like a yam, with two white tufts on it. He’s eighty if he’s a day. He looks at you, and at the pot of rice. Then he looks beyond you, to where the greatest actress in the Nine Provinces is standing on a mud bank and holding a doll out in front of her, like a child who’s been sent next door with something broken.\n\nWan’er had a speech. You heard her at it all the way down the river. “I’ve brought your tin back,” she says.`,
          `“You’ve got *tall*,” says Uncle Tuber.\n\nHe eats the first bowl without a word. It’s she who talks, too fast, with no fans in it anywhere: the booth, and his four children, and she never knew where to write. He only goes on looking at her wrists. “What booth?” he says at last. “That thing? It’d the worm. I’d been hoping for years that someone’d kick it in.” He holds out the bowl. “Your dad’s steward paid me for it. Double. I bought this.” He pats the barge. “I called out, ‘Ta very much!’ Didn’t you hear?”`,
          `Wan’er sits down on a coil of rope. You can see it going through her, plank by plank, fifteen years’ worth. She opens her mouth. And in the end what comes out is the professional question. “How does it finish?” she says. “After the cup. What was I going to do?”\n\nThe old man’s spoon stops. He looks shifty. He looks at the river, and the hatch, and you.\n\n“Well, there isn’t any,” says Uncle Tuber. “I never could think of one. Six years we did that piece. I’d get as far as the cup, and then I’d have my eldest shout ‘*Fire*!’ and we’d pass round the hat.”`,
        ],
        ask: "In eight days two hundred people will be sitting on their buckets. Wan’er has begun to shake, and you honestly couldn’t say which way it’s going to go. “My saint,” she gets out. “My saint. *Fire*.”",
        answers: [
          { label: "“Then you’ll have to write it.”", tone: "righteous", reply: `“I don’t *write*. I steal. I embroider.” But Uncle Tuber has put down his bowl. “You’d have thought of something,” he tells her. “I had my eye on you, that night. I thought, I won’t have him shout just yet. I’ll see what she does with it.” He sniffs. “Been wondering ever since, tell you the truth.”\n\nShe has nothing to hide behind. She’s left her fan at home. “Eleven days,” she says. “You’d known me eleven *days*.” “Good wrists,” says Uncle Tuber, and holds out the second bowl to be filled.` },
          { label: "Laugh till the barge rocks", tone: "demon", reply: `It’s you who goes first, and it knocks the last prop out from under her. She howls. She slides off the rope and sits on the deck in forty taels of silk, and beats on it with the villainess. “A *graveyard*,” she wails. “They’ve got two ends to the graveyard!” The old man looks on, chewing, delighted, like somebody seeing his own play done well.\n\nWhen it’s over she lies there on her back, wrung out, with her hair in the bilge. “Fifteen years I’ve been sorry,” she tells the sky. “I could have been so *lazy*, darling.”` },
          { label: "“Uncle, would you do the thunder?”", tone: "neutral", reply: `He looks at the tin. He draws in his cheeks, gravely, to see if they still go. “It’s a big part, thunder,” says Uncle Tuber. “I’d want to know what I was thundering *for*.”\n\n“So would I,” says Wan’er. She wipes her eyes on the yak. Then she hitches herself along the rope until her shoulder’s against his, and gets Lady Comb up on her strings there on the wet deck, a little stiffly; and the old man clicks his tongue, reaches across, and moves her thumb. “There,” he says. “Like that. I told you that.” “You did,” she says. “You did tell me.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Lady Comb Decides",
      open: {
        place: PAVILION,
        pages: [
          `She has written nineteen endings. You’re walking on them. In one the crab confesses. In another they’re all of them ghosts, and always were. “That’s the one I’m proudest of, and it’s rubbish,” says Wan’er from under the dressing table, where she’s taken to working. She has ink on her teeth.\n\n“If he drinks it, half the Steps goes home happy and the others burn the tea house. If she pours it out, it’s the same but the other tea house. And if I’m *clever*, darling, they’ll throw the eels. I would.”`,
          {
            by: "2c",
            say: [
              `Tonight she’s got as far as the hand. She has it up in front of her, curled about the cup that isn’t there. “He was going to wait and see what I did,” she says. “Nobody ever has. They’ve waited to see what *she’d* do.” She frowns at her fingers. “I do wish I knew what I’d been going to do, that night. I was quite sure of it. I remember being sure.”`,
              `Now and then a snort comes out from under there. “*Fire*,” she says to herself, and has to put down the brush. But tonight she’s got as far as the hand. She has it up in front of her, curled about the cup that isn’t there. “I do wish I knew what I’d been going to do, that night,” she says. “I was quite sure of it, my saint. I remember being sure.”`,
              `Uncle Tuber sits in her best chair with the thunder in his lap. He’s been to every rehearsal. He’s no help at all, and she won’t have him moved. Tonight she’s got as far as the hand, curled about the cup that isn’t there. “I do wish I knew what I’d been going to do,” she tells the two of you. “I was quite sure of it, that night. I remember being sure.”`,
            ],
          },
        ],
        ask: "It’s tomorrow. She puts her head out, with a page stuck to her cheek. “I’ve got stage fright,” says Ye Wan’er in tones of the purest wonder. “*Me*. What do people do for it?”",
        answers: [
          { label: "“I’ll be in there. I’ve got the prince.”", tone: "righteous", reply: `The two of you will be shut up for an hour in a box the size of a wardrobe, knee to knee, with your arms over your heads. You’d worked this out already. By her face, she hadn’t. “Oh,” says Wan’er. The page comes unstuck from her cheek and floats to the floor.\n\n“He’s got no lines past the cup,” you say. “I’ll do as she does.” She crawls out, and stands up, and her knees crack. “Then I’ll tell you when I know,” she says. “It may be rather sudden~”` },
          { label: "“Burn the lot. Go on without one.”", tone: "demon", reply: `“Go *on*,” says Wan’er. “With no ending. In front of a street that owns knives.” The colour is coming back into her lips. She looks round at the floor, all nineteen of them, the ghosts and the confessing crab. Then she’s sweeping them up into her arms by the heap, and she’s laughing, and the brazier goes up with a roar.\n\n“That’s what he did,” she says. The light’s jumping on her face. “Six years! He went out there every night with nothing up his sleeve but *Fire*. And I thought I was brave.”` },
          { label: "“They hold somebody’s hand.”", tone: "neutral", reply: `She thinks this over, with great suspicion. Then a hand comes out from under the dressing table, inky to the wrist. It’s the left one. It’s been up in the air for some time now, and it’s cold.\n\nYou sit down on the floor on top of a tragic conclusion, and hold it. After a while it stops being curled round anything. “I’ve told a great many people that my hands were cold,” Wan’er remarks, out of the dark. “It’s a line, you know. It’s rather a good one.” She doesn’t say anything more for some time. “They *are*, though, aren’t they?”` },
        ],
      },
      needs: [
        { kind: "resource", key: "vulture_quill", effort: 1, use: "a collar fit for a poisoner" },
        { kind: "resource", key: "frost_opal", effort: 2, use: "footlights that make everyone look guilty" },
        { kind: "herb", key: "ashpepper", qty: 2, use: "real tears for the prince" },
      ],
      beside: { skill: "scribing", minutes: 25 },
      asides: [
        {
          id: "waner_u3a",
          line: `Do the playbills in two sizes, my saint. The sisters have each asked me privately to see that theirs is the larger. I’ve told them both yes~ I’m hanging one lot nearer to the door.`,
          replies: [
            { say: "What are the sisters called?", back: `Big Plum and Little Plum. There’s a year between them. Little Plum still puts out two cups of a morning, the boy says, and then swears and puts one back. *She’s let the brush drip.* Every day, darling. For a play with a *crab* in it.` },
            { say: "Put the crab on it.", back: `*She does. It takes four strokes, and it’s got more expression than most ministers.* There. “Also a crab.” It’s how he always finished them. People came back for that crab who’d never noticed there was a prince~` },
          ],
        },
        {
          id: "waner_u3b",
          line: `Do you know what I can’t work out? They had puppets through there every month, my saint. Better ones than us. Why would two hundred fishwives hold on to half of a bad play for fifteen years? I wasn’t *that* good.`,
          replies: [
            { say: "You were nine. And that good.", back: `Flattery. *But she’s frowning at the page, and doesn’t play with it.* No. I know what a house feels like when it’s loved something. They come and tell you. And nobody on those Steps would look at me when I asked. They looked at the ground.` },
            { say: "People like a fight.", back: `They do. I’ve lived on it for years~ *Her brush goes round and round the same letter.* But they’re not enjoying it, darling. I’ve been watching. It’s like seeing somebody talk very loudly about the weather.` },
            { say: "Ask them after the show.", back: `If there’s an after. I’ve had a look at the exits. There’s the river, and there’s Uncle Tuber’s hatch. *She draws a small neat arrow on the back of a playbill, and puts it in your pocket.* If I look serene.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "A booth for two",
        start: `It wants to be tall enough for your head, my saint, and narrow enough for my nerves. And something at the back that comes away in one kick~`,
        mid: [`That’s my foot. No, that’s *my* foot. Whose is that?`, `Not so tight. They’ve got to believe that we’re not in here.`, `Breathe in. Now, how do you feel about living like this?`, `If it sways, sway with it. Say it’s the sea.`],
        splendid: `Solid as a bank! He had the old one tied up with a bootlace. I could die in this, darling, for whole minutes, and nobody would see it wobble.`,
        fair: `It leans on you a little. I’ve no complaint, I’d do the same. If you should have to scratch, my saint, scratch between the acts.`,
        poor: `Well, it’s got the worm’s own look about it. *She runs a hand down the crooked post, and she’s smiling.* It’s just like his. You couldn’t have done that if you’d tried.`,
      },
      close: {
        place: FERRY,
        pages: [
          `Red on the left, blue on the right, and the chalk between them. Two hundred on their buckets. You can see a slice of it through the gauze from where you’re wedged, with the prince on your fingers, and her hair in your mouth. She’s been magnificent. She did both of the voices and the crab. The thunder rolled, and an old man wheezed happily somewhere below.\n\nAnd now Lady Comb has the cup at the prince’s lips. You could hear a scale drop. The little wooden arm goes up, and stops.\n\nIt stays there. Beside you Wan’er isn’t acting. She has her eyes on the gap in the middle of the crowd, where you’d come through, if you were coming.`,
          `Nobody hisses. The quiet goes on and on. Then a bucket scrapes, and Big Plum gets up. She’s on the red side, with her apron on.\n\n“It’s her,” says Big Plum. “It’s that little girl.” Her voice cracks. “She’d a face like a flower. She looked right at me. Two hundred of us sat here, and we let them carry her off, and not one of us got up.” She’s crying in a furious sort of way. “We’ve talked about the *cup*,” she says. “We’ve talked about that blasted cup for fifteen years.”\n\nAcross the chalk, another bucket scrapes. Little Plum doesn’t say anything. She goes and stands in the gap, in the middle, with her back to the stage and her arms folded, facing up the road.`,
          `Then all of them get up. It makes a noise like the tide going out. They shuffle round, the red ones, the blue ones, the boy with a fish head in either hand, until the whole of Eel Steps is standing shoulder to shoulder with its back to you, across the road, and the way in is shut.\n\n“Go on, love,” says Big Plum over her shoulder. “You finish. We’ll listen.”\n\nIn the dark Wan’er makes a very small sound. You feel her knee stop trembling against yours. Up in the light the arm begins to move. “Sudden,” she breathes. “I did say.” And she lets go of the cup, and leaves it hanging there from your prince’s hand.`,
        ],
        ask: "It’s yours. Nobody has ever got this far. Two hundred backs are listening, and Ye Wan’er is looking at you, quite bare-faced, and you can tell that she has no idea at all.",
        answers: [
          { label: "Drink it. All of it", tone: "neutral", reply: `The prince throws back his wooden head. “That’s vinegar,” he says. A gasp. “Well, *yes*,” says Lady Comb, quite cross. “I’m not a monster. I wanted to see if you would.” And the whole street roars, with its back turned, wiping its eyes.\n\nIt’s long past midnight when they’ve finished with you. Someone’s scrubbing at the chalk. The two of you are still in the booth, since neither has suggested getting out. “I’d put vinegar in it,” says Wan’er. “I’ve remembered. That was what I was so sure about. I thought it was so *funny*.” She lets the villainess down gently across both your knees. “You’d have drunk it, wouldn’t you, {name}? Not knowing.” You did, you point out. She laughs, and doesn’t move her head from your shoulder.` },
          { label: "Pour it on the floor. Offer his hand", tone: "righteous", reply: `The prince tips up the cup. It runs out over the edge of the stage and down the step. Then he holds out the empty hand, palm up, and stays like that. Lady Comb looks at it. She has one eye bigger than the other, and you’d swear that she’s just thought of something.\n\nIt’s long past midnight when they’ve finished with you. The Plums have gone in at one door, still not speaking, to look for the second cup. The two of you are in the booth yet. Neither of you has suggested getting out. “I didn’t have a line for that,” says Wan’er. Her left hand’s lying open in her lap, and she’s studying it by the last of the footlights. “I’ve always got a line, {name}.” She puts it in yours. There’s no purr anywhere. “It’s warm in here,” she says.` },
          { label: "Shout “Fire!”", tone: "demon", reply: `For one breath there’s nothing. Then from under the stage comes a whoop, and a clap of thunder that takes off three hats, and Uncle Tuber shoots up through the trapdoor and passes round the tin. They’re crying with laughter. They’ve waited fifteen years, and it’s the best ending that anybody ever heard; and it takes the Cups and the Floors together to put out the awning.\n\nIt’s long past midnight. The two of you are still in the booth, black as sweeps. “You *wretch*,” Wan’er keeps saying. “My one great reconciliation.” She’s holding the villainess by the scorched wig. By and by she stops laughing, and stays where she is. “They got up,” she says into your collar. “All of them, {name}. Did you see it? They got *up*.”` },
        ],
      },
    },
  ],
  thing: {
    name: "Lady Comb",
    glyph: "偶",
    look: [
      `A villainess on seven strings, with a chipped ear, a wig like a scandal at sea, and one eye bigger than the other. She sits on the mirror with her knees crossed, and doesn’t care for you.`,
      { by: "3c", say: [`Her cup’s glued to her hand. It smells of vinegar.`, `Her hand is empty, and held out. Visitors keep giving it things: a sweet, a ring, a tax demand.`, `Her wig is singed on one side. She thinks it adds something.`] },
      `Two ribbons are tied round her waist, a red and a blue. She’s got a standing engagement at Eel Steps, one night a year. They save her a bucket.`,
    ],
    lifts: ["alchemy"],
    art: "An old-fashioned carved string puppet of a villainess sits on the edge of a dressing table, knees crossed, seven strings gathered over the corner of an oval mirror. She has a pale willow-wood face with one eye larger than the other, a chipped ear, a scarlet mouth, a huge wild black wig, a collar of vulture quills and a crimson gown with one red and one blue ribbon tied at the waist; a tiny cup beside her. Around her: perfume bottles, fans, a dented thunder tin, a playbill with a crab on it. Night window with river lanterns beyond. No people. Warm lamplight, theatrical, sly and tender.",
  },
  ends: [
    "At Willow Ferry the Sovereign and Ye Wan’er finished a puppet play that had been interrupted for fifteen years. The prince drank the cup, which was vinegar. A street that had been divided over it put away its paint.",
    "At Willow Ferry the Sovereign and Ye Wan’er finished a puppet play that had been interrupted for fifteen years. The cup was poured out, and a hand was offered. A street that had been divided over it put away its paint.",
    "At Willow Ferry the Sovereign and Ye Wan’er finished a puppet play that had been interrupted for fifteen years. The Sovereign shouted “Fire!”, and there was one. A street that had been divided over it put it out together.",
  ],
  later: [
    {
      who: "waner",
      talk: {
        id: "waner_ul_puppet",
        line: `I’ve had a letter from Eel Steps, my saint. Both the Plums signed it. They’ve knocked their tea houses into one, straight across the road, and now nobody can get down to the river. The whole of the ferry goes through their kitchen~`,
        replies: [
          { say: "Are they speaking?", back: `They never *stop*, darling. The boy’s written a postscript. It says, “Please make them fight again.” *She folds it up small, and tucks it down her front, where she keeps the good reviews.* I’ve sent him a crab.` },
          { say: "And Uncle Tuber?", back: `He’s got a pension and a hat. I’ve made him my Master of Thunder. He asked me what the wages were, and I told him, and he shouted “Fire.” *For a moment she can’t go on.* He does it every payday.` },
        ],
      },
    },
    {
      who: "waner",
      talk: {
        id: "waner_ul_arm",
        line: `I took my bow last night, my saint, in front of nine hundred people. And I noticed I’d both my arms down. I stood there like a woman waiting for a ferry. The critics are calling it a daring new simplicity~`,
        replies: [
          { say: "How did it feel?", back: `Unemployed! *She inspects her left hand, back and front, and gives it an almond.* It’s been doing up buttons. It’s been turning pages. I never knew that it could be so useful. I shall have to start paying it.` },
          { say: "I’d have stood up, you know.", back: `*The fan doesn’t open.* I know. You’d have been a dreadful nuisance. Two hundred people on buckets, and one boy, blocking the view. *She leans over and does up the top hook of your collar, taking rather too long about it.* I’d have put you in the play.` },
        ],
      },
    },
    {
      who: "qingxue",
      talk: {
        id: "qingxue_ul_puppet",
        line: `One: I attended a puppet play at a place that smells of eels. Two: I was asked at the door whether I was Cup or Floor. Three: I had not intended to have an opinion. *A pause.* I was removed from the red tea house for shouting.`,
        replies: [
          { say: "You’re a Floor?", back: `The wrist is unambiguous. I demonstrated it on the table with a soup spoon. There was some breakage. *She folds her hands.* An elderly person named Plum has invited me to return. I am to bring the spoon.` },
          { say: "What did you make of the crab?", back: `He is the only character with a consistent position. *She considers whether to go on.* She did his voice at the sword hall yesterday, from behind my door. I replied to it for some minutes. I do not wish that repeated.` },
        ],
      },
    },
  ],
};
