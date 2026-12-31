// Xiu Yin's undertaking: the floorboard outside her old room in the Mist Pavilion, which creaks her name. Kept from her own
// files: that she corrects herself and counts to three, that her teacher Song Heng's voice is wearing away “like ink in rain”,
// the three silent years at the Pavilion with her grandmother's soup, the candied lotus root, Old Pei who shelves by colour,
// and the grove where the bamboo knocks in the rhythm of his laugh.
import type { Undertaking } from "./types";

const TOWER = { art: "halls/scripture_tower_3", name: "Her Stair in the Scripture Tower" };
const PAVILION = { art: "realmhall/emerald_bamboo_sanctuary_hall", name: "The Mist Pavilion" };

export const UNDERTAKING_XIUYIN: Undertaking = {
  id: "xiuyin",
  title: "The Seventh Board",
  hook: "She would like your help with a burglary, and has drawn it to scale",
  place: TOWER,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "If Caught",
      open: {
        pages: [
          `Xiu Yin has asked you up to her room. She shuts the door, and opens it again to see that nobody’s behind it. There’s a drawing on the desk. It’s a very fine drawing. It has a scale and a north arrow, and two small figures on a staircase, one marked *X* and the other marked *you*.\n\n“I would like,” she says. Her lips move: one, two, three. “I would like to commit a burglary.” Her ears have turned red. “Not a large one. It’s… mm. It’s four feet long.”`,
          `It’s a floorboard. It’s the seventh one on the upper landing of the Mist Pavilion, outside the room that used to be hers. “It creaks. Everybody else steps over it. But when I was small I used to fall asleep over my work, and Teacher would carry me up to bed, and he always trod on it. It has two notes. A low one, and then a little step up.” She’s looking at the drawing, and not at you. “It said my name. Xiu, Yin. It’s only a nail. I’ve explained it to myself, with diagrams. But nobody has ever got the tune right except that board and him, and I can’t… I don’t hear him so well now.”`,
          `She goes back on feast days. When her grandmother’s asleep she stands out on the landing in her stockings and puts her weight on it. “It only says the second half now. *Yin.* It’s been so for years. At New Year I tried nine times. Boards do wear out. And in autumn they’re relaying that floor, and somebody will hammer it flat and be pleased with himself.”\n\nYou suggest that she could ask her grandmother for it.\n\n“Then I’d have to say why,” says Xiu Yin. “She would be so kind about it.” She squares the drawing against the edge of the desk. “I’d rather steal.”`,
        ],
        ask: "She turns the paper round to face you. “I’ve given you the heavier end. I hope that’s all right.”",
        answers: [
          { label: "“And if we’re caught?”", tone: "neutral", reply: `“I’ve allowed for that.” She turns the sheet over. On the back, under the heading *If Caught*, there is a single line, beautifully lettered. *Say nothing.*\n\n“It’s my best subject,” says Xiu Yin. She waits, to see whether that was funny. When you laugh she looks down and moves the inkstone a very little to the left.` },
          { label: "“I’ll take both ends. You watch.”", tone: "righteous", reply: `“Then who’ll count the stairs?” She has thought about this. There are thirty-one, and four of them talk. She’ll go in front, and hold up fingers. “It isn’t a thing I want to watch,” she says. “I’d like to have done it.”\n\nShe takes a pair of thick grey socks from a drawer and puts them into your hands. They’re your size. They have been darned with an anti-creaking ward.` },
          { label: "“Is a floorboard all we’re taking?”", tone: "demon", reply: `“There’s a jar of candied lotus root in the pantry,” says Xiu Yin. “Top shelf. Third from the…” She hears herself. “No! That would be THEFT.” It’s the nearest to a shout that you’ve ever had from her, and Old Pei drops something on the floor below.\n\nShe sits there with her sleeve against her mouth. After a time she picks up the pen, and adds a very small jar to the drawing.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ghost_willow", effort: 2, use: "a board to leave in its place" },
        { kind: "resource", key: "pine_resin", effort: 1, use: "to make the new one look old" },
        { kind: "dish", key: "still_heart_tea", qty: 3, use: "the night porter sleeps badly" },
      ],
      beside: { skill: "logging", minutes: 20 },
      asides: [
        {
          id: "xiuyin_u1a",
          line: `It has to be the same width, and the same eight hundred years. Mm. The years are harder. I thought we might be unkind to it. Could you walk on it in boots, and think about something annoying?`,
          replies: [
            { say: "I’ll think of council.", back: `*She watches the board, and then your face, with great attention.* That’s a century already. Would you do the part about the drains? You always go a little grey there.` },
            { say: "Won’t your grandmother see?", back: `She sees everything. But she’s very polite about it. I’m relying on her manners. It’s the weakest line in the drawing.` },
          ],
        },
        {
          id: "xiuyin_u1b",
          line: `I’ve never been a criminal. I did break a pantry ward. And I once took a library book back a day late, and put it on the shelf from outside, through the window, with a fishing rod.`,
          replies: [
            { say: "Did anyone notice?", back: `Old Pei was sitting beneath the shelf. He lifted his hat, so that I’d have more room. We have never spoken of it.` },
            { say: "You’re a natural.", back: `*Her axe stops.* Precise term: recidivist. *She takes two more strokes, very neat, and says it again without any sound, trying it on.*` },
            { say: "Which book was it?", back: `“On the Moral Uses of Fear.” I didn’t finish it. It was… mm. It was very overdue by the time I’d stopped being frightened of the librarian.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Cutting a liar",
        start: `It must look very old, and it mustn’t say a word. I’ve done that at parties. Cut along here, please. …Mm. More slowly than that.`,
        mid: [`Follow the grain. It knows where it’s going.`, `That knot’s in the wrong place. I’ll tell it a story.`, `You’re breathing in time. So am I. Never mind. Go on.`, `Stop. Listen. …No. I thought it was going to be interesting.`],
        splendid: `Nobody will ever know. I put it down among nine others and lost it. I had to ask you which one it was. That’s… I’m a little afraid of us.`,
        fair: `It’s good. It’s a shade too tidy along that edge, but so am I, and people walk straight past me.`,
        poor: `If the light’s behind you, and you’ve something in your eye, it is identical. We’ll… mm. We’ll put it down very confidently.`,
      },
      close: {
        place: PAVILION,
        pages: [
          `There isn’t a moon. You go in by the kitchen stair, in your socks, with four feet of ghost willow under one arm. Nobody has said a word since the bamboo gate, and it comes to you around the second turning that this is the happiest you’ve seen her in weeks. She keeps glancing back, to be sure that you’re enjoying it.\n\nAt the top she kneels, and draws the nails with silk wound round her fingers. She puts each one into your palm as it comes, in order, and folds your hand shut over it.`,
          `The board’s up, and you’re on your hands and knees beside the hole, when the door at the end of the landing opens. Matron Xuan Ji comes out in her nightgown, with a candle.\n\nShe looks at the hole. She looks at the plank, and at you, and at your socks. “Mm,” she says. She lifts her hem, steps across, and goes away down the passage. By and by she comes back with a cup of water. She steps across again. The door closes.\n\n“She’s asleep,” breathes Xiu Yin, after a time. “She walks. I’m… mm. I’m nearly sure that she walks.”`,
          `By first light it’s down in the Tower, in front of Xiu Yin’s own door, on two new battens, as level as water. She takes her shoes off. She shuts her eyes, breathes out, and steps on to it.\n\nIt doesn’t say anything.\n\nShe tries the heel, and the toe, and the place next to the knot. She gets off, and asks you to try. There’s not a sound. It is the quietest board in the building. Old Pei comes up with his lamp, stands squarely in the middle of it, and wishes you both a good morning.`,
        ],
        ask: "She’s still in her stockings. “It had half a word left,” says Xiu Yin. “And I’ve…” She counts to three, and it isn’t enough.",
        answers: [
          { label: "Sit down on it with her", tone: "neutral", reply: `You sit on the thing, side by side, with your backs to the door. She doesn’t cry. She looks straight in front of her, very upright, as if somebody were drawing her. After a while Old Pei goes by the other way. He has brought two cushions. He doesn’t explain them.\n\n“It isn’t broken,” says Xiu Yin, a long time later, to the cushion. “It’s sulking. I should know what that looks like.”` },
          { label: "“Then we’ll find out why.”", tone: "righteous", reply: `“There’s no fault in the wood,” she says at once. “I checked. It isn’t the nails, they’re the same nails, they’re in order.” She’s kneeling again. She has an ear to the floor, and one finger up, for you to be quiet, although you haven’t said anything. “So it’s something I’ve left out.”\n\nHer hand goes out behind her for the ink, and you put it there. When you leave for the morning’s audience she has already filled three sheets. The second of them is headed *Apology*, and is addressed to a plank.` },
          { label: "“We’ll go back for the whole landing.”", tone: "demon", reply: `“You can’t steal a LANDING.” But she’s turned to look at you, and there’s a line between her brows. “What it’s nailed to,” she says slowly. “What’s underneath. You don’t take one string off a zither, and…” She has your sleeve. She’s pulling you up. “I need a longer drawing.”\n\n“Shall I bring a cart?” you say. “Mm,” says Xiu Yin. She means it. You can see her working out the cart.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Soup",
      open: {
        pages: [
          `The Sanctuary sends soup every week, in a flask, with a note. This week it has come with Matron Xuan Ji. She has climbed all seven flights, and she’s carrying under one arm four feet of ghost willow.\n\n“You left this on my landing,” she says. “It’s very well made. Mm. It hasn’t a word to say for itself.” She stands it in the corner, sits down, and gets out the bowls. Xiu Yin is in the doorway with her hem spread over the place on the floor, as you’d stand on something that you didn’t want a magistrate to see.`,
          `“I don’t sleep, you know,” Xuan Ji tells her cup. “I take a turn along the landing, about the second bell. I’ve done it for years.”\n\n“I used to hear you,” says Xiu Yin. “In the bad time. You were very quiet. You used to step over it, so as not to wake me.”\n\n“I didn’t step over it, child. I waited until your lamp was out.”\n\nNobody says anything. For three years they lived at the two ends of that landing, and hardly spoke. And every night each of them had crept out in her stockings, and trodden on the same board, and gone back to bed supposing that the other one was asleep.`,
          `“I never knew how he’d done it,” says Xiu Yin at last. “How he taught it my name. I suppose with the nail. He could tune a gutter.”\n\nHer grandmother puts down the ladle. “Oh, my dear,” she says. “No. That floor’s eight hundred years old. You’d been with us for nine days, and you had not stopped screaming, and we couldn’t agree what to call you. I was for Plum. He walked you up and down that landing the whole night long. And in the morning he came in to me with his hair on end, and he said, ‘Ji’er, the house says that she’s called Xiu Yin.’”`,
        ],
        ask: "Xiu Yin has opened her mouth, and shut it again. She looks at the board, and at you. “I’m named after a loose nail,” she says.",
        answers: [
          { label: "“It’s a very good nail.”", tone: "neutral", reply: `She takes it out of her sleeve. She has been carrying it since the burglary, it turns out, wrapped in a corner of silk. It’s copper, green at the head, with a bend in it like a knee.\n\n“How do you do,” says Xiu Yin to the nail. And then her shoulders begin to go, without the least noise, and she has to hand her soup to you before it spills.` },
          { label: "“You’d have made a terrible Plum.”", tone: "demon", reply: `“Plum,” says Xiu Yin, appalled. “Plum of the Formation Pavilion. Elder Plum.” “It was a very pretty name,” says Xuan Ji. “We had it embroidered on a bib.” “You’ve still GOT it?”\n\nIt’s in her other sleeve. She has come prepared. It’s passed round over the soup, and it’s tiny, and it has been chewed. Old Pei puts his head in for a book. He looks at the bib, and at Xiu Yin, and bows, and he calls her Miss Plum until the autumn.` },
          { label: "“He walked all night to hear it.”", tone: "righteous", reply: `“He’d been up for eight already,” says Xuan Ji. “He’d put his boots on the wrong feet. He walked into a screen. I lay there, and I could hear him telling you about load-bearing walls.” She has her soup halfway to her mouth, and she’s forgotten it.\n\nXiu Yin goes round the table. She isn’t a person who touches people. She stands behind her grandmother’s chair, and after a moment she lays one finger on the green silk shoulder, precisely, as though she were holding down a line.` },
        ],
      },
      needs: [
        { kind: "resource", key: "galena", effort: 2, use: "lead, to weigh what a man weighs" },
        { kind: "scroll", key: "meditationScroll", qty: 1, use: "still water, to see a sound in" },
        { kind: "dish", key: "peach_dumplings", qty: 3, use: "Xuan Ji’s price for the joist" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "xiuyin_u2a",
          line: `Grandmother says that I should keep it. I said that she should have it back. She said she wouldn’t hear of it. We’ve been this polite for four days, and nobody has got any sleep.`,
          replies: [
            { say: "Which of you wants it more?", back: `*She taps the rock face, listens, and moves along.* I asked her that. She said, “Mm,” and gave me a second helping. In our family that’s practically a confession.` },
            { say: "Saw it in half.", back: `*Horror. Then, very slowly, interest.* I’d get “Yin”. She would get… No. Please don’t say things like that to me when I’m holding a chisel.` },
          ],
        },
        {
          id: "xiuyin_u2b",
          line: `I always thought he’d made it do that. For me. It was the kindest thing anybody ever made. Now it’s only something that happened to be there, and he… mm. He was listening. I can’t tell if I’ve lost something.`,
          replies: [
            { say: "Which one would you rather have?", back: `A man who can teach a floor to talk. Or a man who’s been awake for nine nights, and hears it, and thinks it’s good news. *She hits the seam, off centre, which she never does.* …The second one. That’s very annoying.` },
            { say: "You lost Plum.", back: `*It catches her with her mouth full of water.* That’s true. That’s one thing I’m glad to be without. *She wipes her chin.* I’d have had to be so cheerful.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Every way to tread on it",
        start: `We’ve got the old joist under it now. I’ve marked forty places for a foot. You carry the lead, and I’ll write. Heel first. …Mm. Not like a soldier.`,
        mid: [`A hundred and ten. Nothing. Put on another bar.`, `Left foot. No, his left. He turned out a little.`, `Do it as if you’d forgotten that there was a floor.`, `There! …No. That was my knee.`],
        splendid: `“Yin.” Did you hear? It’s only the back half, but it’s in tune. All forty places, and one of them answered. Don’t move your foot. Don’t EVER move your foot.`,
        fair: `“…in.” It’s hoarse, and it’s only the tail end of me, but I’d know it anywhere. I’ve put a ring round the place.`,
        poor: `We’ve frightened Old Pei, and there’s lead on my toe. But when you stumbled, just then, it did say “Yin”. I’ve written down “stumbled”.`,
      },
      close: {
        pages: [
          `“Yin,” says the board. It’s the middle of the night. There’s lead on it, in ten-catty bars, for the whole of what Song Heng weighed; Xuan Ji still had his tailor’s bills. Xiu Yin lifts one off, and puts one on. “Yin.” The second half, always. It never says the first.\n\nXuan Ji has stayed. She’s on the top stair with a shawl round her, pretending to do her mending. Every time it speaks, her needle stops.`,
          `“A hundred and twenty catties,” says Xiu Yin. “That’s what he was. I’ve had it here, and here. I’ve let it down slowly. It isn’t the weight, and it isn’t the place, and it’s got its own nail, and I’ve…” She sits back on her heels in the middle of forty chalk footprints. Every one of them is a little turned out.\n\n“I know the length of every line he ever drew,” she says. “I can do his hand so that the Tribunal couldn’t tell. And I don’t know how he walked. I must have heard it a thousand times. I was only ever listening for my own name.”`,
          `Downstairs the lamps are going out, one floor after another. Her grandmother has bitten off the thread, and hasn’t anything left to sew.\n\n“Neither do I, child,” says Xuan Ji. “A hundred and forty years. I’ve been sitting here trying to think how he came up a stair. I can get as far as the boots.”`,
        ],
        ask: "They both look at the board. Then, which is worse, they both look at you.",
        answers: [
          { label: "“Tell me about the boots.”", tone: "righteous", reply: `“They were dreadful boots,” says Xuan Ji. They’d been resoled with a bit of a drum. He’d never lace the left one, because of his toe. “What was wrong with his toe?” says Xiu Yin. She’d never heard about any toe. He’d dropped a formation stone on it, the day that she took her first step, and he hadn’t made a sound, because she’d have sat down again.\n\n“He told me it was GOUT,” says Xiu Yin.\n\nThey’re still at it when the birds start. It takes in a hat, two feuds and a goose. Somewhere in there she stops writing it down.` },
          { label: "Take off your boots, and try again", tone: "neutral", reply: `You try it tired. You try it cross. You try it as a man would who’d left a pot on. Xuan Ji says that he leaned more, and gets up to show you. Xiu Yin says he never leaned, he tilted, and she gets up as well. For some time there are three of you going along that passage in your stockings, in a line, tilting.\n\nOld Pei opens his door. He looks at this. “It’s a blue one you want,” says Old Pei. “Third floor,” and he shuts it again.` },
          { label: "“He’d say to go to bed.”", tone: "demon", reply: `“He’d say nothing of the kind,” says Xuan Ji. “He never went to bed in his life. I used to have to go and fetch him with a lamp.” “He’d say one more,” says Xiu Yin. “He always said, one more. And then it’d be light.”\n\nThey look at each other across the lead, the old one and the young one, with exactly the same expression. “One more,” they say. You go down to find something to eat. When you come back with it they’re both asleep against the wall, and the grandmother’s shawl is over the pair of them, and one end of the board.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Thirty-Four Catties",
      open: {
        pages: [
          { by: "2c", say: [
            `She has put away the drawings. What’s pinned to the wall now is a list, with twenty-six things on it that she hadn’t known about him. It begins with *toe*. At the bottom, though, she’s done a sum, and it’s been gone over so often that the paper has given way.`,
            `The chalk footprints go all along the passage now, and down as far as the fifth floor. Old Pei walks in them. It’s good for his back, he says. But Xiu Yin has stopped looking at the feet. She has a sum in front of her, and it’s been gone over so often that the paper has given way.`,
            `“One more,” says the note on her door. It’s been there for three days. She’s been fed through the gap, like a prisoner. When she lets you in there’s nothing on the desk but a sum, and it’s been gone over so often that the paper has given way.`,
          ] },
          `“I’ve been asking it the wrong question,” says Xiu Yin. “I kept telling it what he weighed. So I asked it what it wanted. It’s a very simple instrument. When you press it, it ought to give the low note, and when you let it up again you get the high one. We’ve only ever had the letting up, because nobody has ever pressed it hard enough.” She draws a line under the sum. “It wants a hundred and fifty-four catties, walking. Not one less. I’ve checked it for three days.”`,
          `“And he was a hundred and twenty, after dinner! Grandmother has the bills!” She’s truly cross. She has ink on her chin. “So there are thirty-four catties missing. I’ve weighed his boots. I’ve weighed his winter coat. I thought, books, perhaps, but he never took books upstairs, he was always…” Her hand goes round in the air. “He’d have had his arms full.”`,
        ],
        ask: "“Thirty-four catties,” says Xiu Yin. “What was he CARRYING?”",
        answers: [
          { label: "“You.”", tone: "righteous", reply: `She has begun to write it down. She gets as far as the first stroke.\n\nThen she puts the pen on its rest, exactly straight. She looks at the door, and the passage, and the place on the floor where it has never once said more than half a word to anybody who was by herself. “I was asleep,” she says. “I told you that I was. I put it in the first… It was on the first PAGE.” Her ears are scarlet. Her eyes have run over, and she doesn’t seem to have noticed.` },
          { label: "“How heavy were you at six?”", tone: "neutral", reply: `“Oh, I was quite small, I was only about…” says Xiu Yin.\n\nYou watch it get there. It’s like watching somebody walk off the end of a jetty while reading. She sits down on the floor where she is. “Thirty-four,” she says. She counts to three, and starts to say something, and counts to three again. In the end she goes and finds the sheet with all the footprints on it. She draws, in the crook of the first one’s arm, a very small person, with its mouth open.` },
          { label: "Hold out your arms, as if for a child", tone: "demon", reply: `She stares at them. “What are you doing? You look like a…” And she stops.\n\nIt’s very quiet. On the floor below, somebody is putting a book back under blue. “Oh,” says Xiu Yin. “Oh, I’m so STUPID.” She has both hands over her face, and she’s laughing or she’s not. “I’ve been standing on it on my own,” she says through them. “All this time. I’ve been standing there on my own, and wondering where the rest of it was.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "wutong_wood", effort: 2, use: "a joist that will sing under it" },
        { kind: "resource", key: "copper_ore", effort: 1, use: "one new nail, to be bent" },
        { kind: "dish", key: "frostplum_stew", qty: 3, use: "for after all those stairs" },
      ],
      beside: { skill: "forging", minutes: 20 },
      asides: [
        {
          id: "xiuyin_u3a",
          line: `It’s a matter of acoustics. I’ll need to be… mm. Lifted. For the test. I’ve considered sacks of rice, in place of me. I’ve considered them very fairly. A sack doesn’t lean.`,
          replies: [
            { say: "I could carry Old Pei.", back: `*She thinks about it for rather too long.* He’s the right weight. No. He’d talk about bindings. *She gives the nail a small tap that it doesn’t need.* I withdraw the sacks.` },
            { say: "I ought to practise.", back: `On what? Oh. *She drops the tongs.* Yes. I expect that it wants practice. One wouldn’t want an uneven… There’s a corridor. It’s quite a long corridor. After supper?` },
          ],
        },
        {
          id: "xiuyin_u3b",
          line: `You have to bend it wrong on purpose. I’ve made six good ones. I can’t seem to spoil them. Would you hit it, please? Somewhere that you wouldn’t normally.`,
          replies: [
            { say: "There. Is that wrong enough?", back: `Oh, that’s horrible. It’s like a dog’s leg. *She turns it this way and that against the old one, and her whole face is lit up from the forge.* It’s perfect. How do you DO it?` },
            { say: "Think of something annoying.", back: `*She frowns. She thinks. The hammer comes down like a door.* …I thought of the man who’s relaying the landing. *She looks at the nail with respect.* I see why people like this.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "One bent nail",
        start: `Joist first, and then the board, and then the nail in the old hole. Don’t drive it home. That’s what’s wrong with most floors. People will finish them.`,
        mid: [`A hair to the left. Half of a hair.`, `Leave it loose. Looser. It has to have room to say it.`, `Your hand’s on mine. No, I’m reporting it, I’m not complaining.`, `Don’t tread on it yet. Please. Not yet.`],
        splendid: `It fits as though it had grown there. I can get one sheet of paper under the edge, and not two. He’d have checked with two.`,
        fair: `It rocks. A very little. I think that it’s supposed to. I’m going to go away now, and not correct it.`,
        poor: `It’s crooked, and there’s a gap, and you’ve bent the wrong nail. …Mm. It looks exactly like the old one. I’ve just compared them.`,
      },
      close: {
        pages: [
          `Evening. Xuan Ji has come up all seven flights for it, with her mending, and has offered to go down them again. “No,” says Xiu Yin. “Stay there.” She takes off her shoes, and puts them side by side. She looks at the ceiling. “This is for acoustics,” she says.\n\nYou pick her up. She’s as stiff as a scroll case. You go off with her to the far end of the passage, and turn round, and come back; and there’s no sound at all. You’ve stepped over it, from habit.`,
          `“He’d have been thinking about something else,” Xuan Ji remarks, to her sock.\n\nSo you go back, and you try to be a man who’s been at a desk since breakfast. He’s got a bad toe. He has a child in his arms who has been asleep for an hour, and there’s ink on her, and he’ll have to go down afterwards and do the last part again. Little by little she stops holding her neck up. Her head goes down on your shoulder. You aren’t thinking about the floor.\n\n*Xiu*, it says, very low; and then, with a small step up, as if it had just thought of it: *Yin.*`,
          `The needle has stopped. “Again,” says Xuan Ji.\n\nYou do it until your arms ache. She’s laughing, you can feel it, quite silently, all the way down. “I thought that his voice was going,” says Xiu Yin into your collar. “But it wasn’t ever his. He only… mm.” She counts to three. “He only heard it first.”\n\n“You’ll have it back on the landing, Grandmother.”\n\n“I shall not,” says Xuan Ji. She’s putting on her shoes. “I’ve got your other one there. It doesn’t say a word, and I’m used to it, it’s very like you.” At the turn of the stair she stops. “And I’ve the grove, you know. You should hear him when the wind’s in the north. I was only being greedy, child.”`,
          `Her steps go down, and down. Somewhere below Old Pei offers her an arm, and a yellow book. You’re still standing at the end of the passage, and Xiu Yin’s still where she was.`,
        ],
        ask: "“You may put me down,” she says. “The experiment’s finished.” She hasn’t let go of your collar.",
        answers: [
          { label: "“I’d like to check the result.”", tone: "neutral", reply: `“Mm,” says Xiu Yin. “It would be more rigorous.” She gets one arm free, reaches over your shoulder, and turns down the lamp. “Four times is usual. For a mean.”\n\nIt’s a good deal more than four. Nobody writes it down. Some time after the second bell it says the whole of it to a passage where there’s only one person left awake, and you go in over the sill with her, sideways, minding her feet.` },
          { label: "Say it to her yourself, in two notes", tone: "righteous", reply: `You’ve had it in your ears all evening. You get the low one, and you nearly get the step up.\n\nShe lifts her head and looks at you from a hand’s breadth away. “A little sharp,” says Xiu Yin. You try once more. She doesn’t correct it. She puts her palm flat on your breastbone, where the sound comes from, and leaves it there, listening with her hand. “One more,” she says. It’s practically light by the time you’ve got it right.` },
          { label: "“I’m a burglar. I’m keeping this.”", tone: "demon", reply: `“That’s…” says Xiu Yin. “You can’t just… There’s a procedure.” You’ve gone past her door by now, and you’re on the stairs. She holds on. “Where are we going?” The pantry. “It’s LOCKED.” She thinks about that for the whole of the sixth floor.\n\n“I’d need some flour,” she says, very low. “And you’d have to keep perfectly quiet.” Her ears are red as lanterns. All the way down she’s counting stairs under her breath, and holding up fingers.` },
        ],
      },
    },
  ],
  thing: {
    name: "The Seventh Board",
    glyph: "響",
    look: [
      `Four feet of old dark pine in front of her door, held down by one copper nail that has been bent wrong on purpose.`,
      `It says nothing to Old Pei. It says “Yin” to most people, politely, as they step off it.`,
      { by: "1o", say: [
        `Under the edge she keeps a slip of paper with one line on it, beautifully lettered: *Say nothing.*`,
        `A pair of grey socks, your size, hangs on the hook beside it.`,
        `Next to it on the boards there’s a sticky ring, about the size of a small jar.`,
      ] },
      `It will say the whole of her name for a hundred and fifty-four catties, walking slowly, and thinking about something else.`,
    ],
    lifts: ["logging"],
    art: "16:9. A narrow lamplit passage high in a wooden scholar’s tower at night: worn dark floorboards seen from low down, and among them one board much older than the rest, held by a single bent green copper nail, faint chalk footprints along the floor, a pair of woman’s shoes set neatly side by side, a half-open door with warm lamplight and scrolls beyond. No people. Quiet, golden brown and jade green, like a held breath.",
  },
  ends: [
    `Xiu Yin and the Sovereign stole a floorboard from the Mist Pavilion, and were seen, and were not mentioned. It is in the Scripture Tower, and the experiment is repeated on most evenings, for a mean.`,
    `A board in the Scripture Tower says Xiu Yin’s name in two notes, if she is carried over it. The Sovereign has learned to say it in the same tune. She reports that he is still a little sharp, and that he need not stop.`,
    `One floorboard and one jar of candied lotus root were taken from the Matron of the Sanctuary, in two burglaries. The board now speaks. As to the lotus root, both suspects said nothing, beautifully.`,
  ],
  later: [
    {
      who: "xiuyin",
      talk: {
        id: "xiuyin_ul_pei",
        line: `Old Pei stood on it this morning and it said “Yin”, and he said “Morning”. He’s done it every day. He thinks that it’s me, behind the door. I haven’t… mm. I haven’t told him. It’s the most I’ve ever talked to him.`,
        replies: [
          { say: "Is it good conversation?", back: `Excellent. He told it about his sister yesterday. I sat inside with my tea and didn’t move. At the end I creaked the chair, so that he’d know somebody had listened.` },
          { say: "You might open the door.", back: `I did. Just now. He looked at me, and he looked at the floor, and he said, “Oh, there’s two of you.” *Her shoulders are shaking.* And then he went straight on about his sister.` },
        ],
      },
    },
    {
      who: "xuanji",
      talk: {
        id: "xuanji_ul_plum",
        line: `I met Xiu Yin’s Old Pei on the stair. He wished me good day, and asked after Miss Plum. I had quite forgotten how much I’d wanted a Plum. Mm. It would have been the wrong child entirely, young man. She’d have liked parties.`,
        replies: [
          { say: "The house chose well.", back: `It’s an old house. It had heard a good many babies. *She smooths her sleeve.* I went out on the landing last night, in my stockings, out of habit. Not a word. I stood there and told it all the news.` },
          { say: "Do you miss the board?", back: `The wind was in the north on Tuesday, young man. I took a cushion down to the grove, and he laughed until four in the morning. I’ve caught a cold, and I regret nothing.` },
        ],
      },
    },
    {
      who: "xiuyin",
      talk: {
        id: "xiuyin_ul_dent",
        line: `The landing was relaid last week. The man did our board first. He said it was a remarkable piece of old work, and he wouldn’t dream of touching it. I wasn’t there. Grandmother wrote it out for me, twice.`,
        replies: [
          { say: "He was admiring a forgery.", back: `He took a drawing of it. For his apprentices. *She has her sleeve up over her mouth, and her eyes are enormous.* We’re going to be in a textbook, {name}. We’re going to be in it wrong.` },
          { say: "Shall we confess?", back: `*One, two, three.* I’ve looked at that from every side. We’d have to say who did the boots. No. I’ve filed it under “If Caught”. I think it can stay there.` },
        ],
      },
    },
  ],
};
