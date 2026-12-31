import type { Undertaking } from "./types";

// Zhao Linyu's undertaking: a hat for a donkey. She has haggled for him in her sleep for years; now he turns out to exist, and
// the man who has him won’t sell. He’ll lend. Nobody named Zhao has borrowed so much as a ladle since her father died owing.
const PIT = { art: "zones/coldiron_caverns", name: "The Old Level, Coldiron" };
const HARBOUR = { art: "cities/jade_harbor", name: "The Zhao Counting-House, Jade Harbour" };

export const UNDERTAKING_ZHAOLINYU: Undertaking = {
  id: "zhaolinyu",
  title: "Fifty-Five, and the Hat",
  hook: "She has found the donkey out of her dream. He isn’t for sale",
  place: PIT,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Not for Sale",
      open: {
        pages: [
          `It’s a survey, she told you. Mineral rights, very dull, bring a lamp. She has talked about yields for the whole ride up. Now Zhao Linyu has you by the sleeve behind a spoil heap, in a coat that cost more than the hill, and she’s whispering.\n\n“There. By the trough. Don’t point!”\n\nThere’s an old pit, mostly shut, with one shed and one chimney. In the yard stands a donkey. He’s small, he’s the colour of a doormat, and one ear goes up and the other goes out. He is looking at a wall.\n\n“It’s him,” she says. Her beads have stopped. “Ninety to sixty. ‘And you’ll throw in the donkey.’ Sect Master, I’ve been trying to buy that animal in my sleep since I was twenty.”`,
          `You look at the donkey again. “In the dream he had a hat,” you say.\n\n“I know he had a hat! That’s what’s so upsetting!” She sits down on the slag, coat and all. “Straw. A lamp on the front, and two holes for the ears. He looked... finished. I’ve handled jade that was carved for the gods, and I never saw anything so finished. And I always wake up before we’ve signed.”\n\nShe’s pulling a thread out of a cuff. “It’s ridiculous. He’s no use. I’ve four hundred horses. I don’t even want to ride him, I just want to go into a yard and see that he’s there.” *Click*, very small. “I’ve never wanted a thing I couldn’t put a reason to. It’s like having a stone in my shoe.”`,
          `She has been here before. She’s been six times. The pit belongs to a man named Geng, seventy-odd and thin as a prop, who goes about with one hand on the wall. The first time, she offered him ninety silver. The sixth, she offered him the hill.\n\n“He said he’d like to oblige me, but he only owns half. Of the pit. Of the soup. Of everything. The donkey’s got the rest. They’re partners. That’s his NAME, Sect Master: he’s called Half. ‘You’d have to put it to him,’ he says.” She rubs her nose, and leaves slag on it. “So I did. I read him the contract. He ate the second page.”\n\nBelow, Half has finished with the wall and started on the sky. “Well, if I can’t have him,” says Zhao Linyu, “I can finish him.”`,
        ],
        ask: "She’s got a drawing up her sleeve. It’s of a hat, from four sides, with measurements. There’s a blank space on the brim. “It wants something,” she says. “I can’t remember what. I always wake up.”",
        answers: [
          { label: "“A feather. He’s got the bearing.”", tone: "neutral", reply: `She holds the drawing out at arm’s length, and then holds it up in front of the donkey, one eye shut.\n\n“He has,” she says. “Look at that neck. That’s an ambassador’s neck. He’s been wasted on ore.” She has started drawing before she has finished the sentence, a great swooping affair, and has to be talked down by stages to something that would go under a doorway. “Noted: one feather, tasteful,” she writes. She looks at it. She crosses out ‘tasteful’.` },
          { label: "“Somewhere to keep a carrot.”", tone: "righteous", reply: `“Inside?”\n\n“So he’d always have one.”\n\nShe’s quiet, working out how it would be sewn. It’s odd to watch: she goes at it with all the attention she’d give to a hidden drawer in a dead prince’s desk. A flap; a loop; so that it sits above the ear and doesn’t rub. “He couldn’t reach it himself,” she says. “Someone would have to get it out for him.” Then after a moment, in a different voice: “Well. That’s all right. Someone would.”` },
          { label: "“A price tag. A blank one.”", tone: "demon", reply: `It takes her a full breath. Then the honk goes off, and across the yard both ears go up for the first time in history.\n\n“BLANK!” says Zhao Linyu, when she’s able. “It would drive them mad. Every dealer from here to the sea! They’d go round and round him!” She wipes her eyes. “I’d go round and round him.” She draws it in, very small, on a string, hanging by the bad ear. She has never in her life drawn one of those without a number on it. The pen keeps going back to it by itself.` },
        ],
      },
      needs: [
        { kind: "resource", key: "starsteel", effort: 2, use: "a lamp that won’t smoke in his eyes" },
        { kind: "herb", key: "goldmillet", qty: 8, use: "straw for the hat. He gets the rest" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "zhaolinyu_u1a",
          line: `I told the milliner it was for a client. She said, what size head? I showed her. She said, and is the lady bald? *Swing.* I’m paying her double and she’s never to speak of it.`,
          replies: [
            { say: "How is the lady?", back: `Grey. Good teeth. Private income. *She’s hacking at the seam with great style and no result.* The milliner’s put a ribbon on. I haven’t the courage to tell her.` },
            { say: "You could have told her.", back: `That the house of Zhao wants a hat for a donkey? It’d be round the harbour by noon, and there’d be a run on donkeys. There’s one already! Two men on your own mountain are saving up. I checked.` },
          ],
        },
        {
          id: "zhaolinyu_u1b",
          line: `Everything’s for sale. That isn’t greed, it’s a comfort. It means there’s always something one can DO. I’ve never met a man who’d just stand there and like what he’d got. I tried him with the hill, Sect Master. It’s a nice hill.`,
          replies: [
            { say: "What did he say to the hill?", back: `He said, ‘What’d we do with a hill?’ We! And they both turned and looked at it. *A bead goes over, and she lets it.* They had the same expression.` },
            { say: "What if he’d said yes?", back: `I’d have him! He’d be in my yard, and I’d... *She’s stopped with the pick up.* I’d have had him valued. Oh, that’s awful. Don’t ask me things when I’m holding something heavy.` },
            { say: "You like Geng.", back: `He gave me soup, and counted out the bits of turnip so it was fair. Three each. Me, him, and the donkey. I’ve been to banquets where I got less attention from an emperor.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "A lamp for a hat",
        start: `Small. Round. It mustn’t weigh more than an egg and it mustn’t get hot. If I burn that forehead I’ll never forgive you. Me. Whichever of us it is.`,
        mid: [`Gently! That’s a hat, not a gate.`, `Hold it up. Turn round. No, you be the donkey. Lower.`, `Hinge on the left. He’s left-eared.`, `I’ve sold lamps like this. I never made one bang.`],
        splendid: `Light as a coin. *Click. Click.* I’d put it at two hundred, and I’m not going to put it at anything, I’m going to put it on a donkey!`,
        fair: `It’s got a dent. All right. He’s got a dent. They’ll have something to talk about.`,
        poor: `It’s more of a ladle. If you hold it this way up. ...We’ll hold it this way up. He won’t tell anyone.`,
      },
      close: {
        pages: [
          `It fits. She’s set it on him with both hands, backed off three paces, and walked right round. Half bears it all like a duke at his tailor’s. The bad ear comes out of its hole sideways. She lights the wick, and doesn’t say anything whatever, and you see that her lips are pressed tight together and going up at both ends.\n\n“Is it on?” says Old Geng. He has his hand out to feel. He goes over the brim with his fingers, and the lamp, and the ears. “That’s handsome. That’s a proper bit of work, miss. Now let’s see what he makes of it.” And he gives the donkey a pat, and Half turns, and walks into the mountain.`,
          `You all go after him. He knows the way. The little light goes nodding along in front, over the wet walls and the old prop-marks and the rail with nothing on it, and it’s a moment before you notice that Geng has let go of the wall.\n\n“That’s the Long Seam,” he says. “I can see the... there’s where my brother cut his name. I haven’t seen that since...” He’s got his face close up to it. “I’ve been bringing him down here by the feel. I thought they’d gone. I thought it was all just gone black.”\n\nBehind you there’s no sound of beads at all.`,
          `Outside he blows his nose, and she’s got her breath back, and starts again. A hundred and ten. A hundred and ten and a new roof.\n\n“I can’t sell him, miss,” says Geng. “But if you like him that much, you take him for a bit. I’ll lend him you.”\n\n“At what rate?” says Zhao Linyu.\n\n“No rate. Bring him back when you’ve done.”\n\n“Where’s the paper?” He wants to know what paper. She’s gone white. She draws you off behind the trough. “I can’t,” she says. “Father borrowed. He never could say no and he never could pay, and when I was nineteen there were men in the hall chalking numbers on our chairs. I was sitting on one.” She holds the abacus against her with both arms. “I don’t owe. Not a cup of rice. I haven’t since that day.”`,
        ],
        ask: "In the yard, a small lamp is waiting. “Say something reasonable,” she says.",
        answers: [
          { label: "“I’ll stand surety for you.”", tone: "righteous", reply: `“You?” she says. “For a donkey?”\n\n“If you don’t bring him back, he can have me.”\n\nShe looks at you as if you were a clause that she’d missed. You go and tell Geng. He runs his hand over your shoulder and down your arm, and says that it’s fair, and that you’d do for the trolleys.\n\nSo it’s settled, on a handshake, with no paper. She holds the halter as though it was made of glass. A li down the road she says, not to you particularly, “Nobody stood for Father.” Then she tells Half to mind the puddle.` },
          { label: "“Leave him something of yours to hold.”", tone: "neutral", reply: `She understands a pledge. You can see the colour coming back. She feels for her rings, and thinks, and doesn’t touch them; and then she turns over the abacus, and does something with a hairpin, and slides a bead off the end of the wire.\n\nIt’s the top one, on the left. “Ten thousands,” she says. She puts it in Geng’s palm. He wants to know if it’s valuable.\n\n“I can’t count over nine thousand nine hundred and ninety-nine till I get it back,” says Zhao Linyu.\n\nGeng whistles. He puts it into the tin with the tea.` },
          { label: "“Zhao Linyu. It’s a donkey.”", tone: "demon", reply: `“It’s never a donkey! It’s never just the... That’s what Father said! ‘It’s only a cart, Linyu, it’s only till spring!’”\n\nShe has shouted it. The hill gives a little of it back. Half has walked over with the lamp on, and puts his nose in her stomach, and leans, so that she’s obliged to take hold of his head to stay standing.\n\n“He’s warm,” she says at last, muffled, into the straw. She stands there with her arms round the hat. “Till Thursday week. And I want it written down somewhere that I didn’t like it.” You tell her you’ll remember.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "No Column for It",
      open: {
        place: HARBOUR,
        pages: [
          `There’s a rug. It’s from the far west, and two hundred women went blind over it, and Half is standing in the middle. They’ve put him in the strongroom. There are bars at the window, and a brazier, and a clerk with a fan in case of flies. Outside the door you had to give your name to two guards and sign a book.\n\nZhao Linyu comes across the marble in her stockings. She has got a shoe in each hand. “He jumps at heels,” she whispers. There are ink-smudges right up her wrists and she hasn’t slept, you’d say, since you last saw her.\n\n“He’s eaten nothing,” she says. “Nine days. He looks at it.”`,
          `She has had three physicians, who’ve all told her that it’s a donkey. She tried to insure him, but the underwriter wished to know his value, and she threw a paperweight. She’s sat up every night with the ledger. She shows you. There’s a column for what’s hers and one for what’s owing to her, and at the bottom, crossed out, and written in, and crossed out: ‘1 donkey?’\n\n“There’s no place to PUT him,” says Zhao Linyu. “He’s not stock. He’s not a debt, there’s no figure. He just stands there being somebody else’s. What if he coughs? What if there’s a fire?” The hat’s on a stand, under glass. “I haven’t even touched him. I thought that if I didn’t touch him I couldn’t break him.”\n\nHalf looks at the wall. It’s a better class of wall. He doesn’t seem to think so.`,
        ],
        ask: "“Bai Zhan came by,” she says. “He looked in for as long as it takes to look in. ‘He’s bored,’ he said, and he went away again. What does one DO with a donkey?”",
        answers: [
          { label: "“Take him out along the quay.”", tone: "neutral", reply: `“Among people?”\n\nIt takes the hat, two guards, and four attempts at the front steps. But then you’re out in the noise and the wind, with the gulls going over, and he puts both ears forward. A fishwife tells him that he’s gorgeous. A child asks if he’s magic, and Zhao Linyu says “No,” and then, “I don’t know. Possibly.” By the third bollard she’s let the halter go slack. By the sixth she’s telling him which of the ships are hers, and he is stopping to look at each one. He eats a stranger’s hat. She pays for it, and she’s beaming.` },
          { label: "“Give him half of the work.”", tone: "righteous", reply: `There’s a silence, and then *click*. “Half,” says Zhao Linyu.\n\nYou find him two baskets. She has a hundred porters for it, but that afternoon it’s Half who takes the day’s ledgers from the counting-house to the wharf office and back, with the hat on; he learns the way in one trip and won’t be hurried. On the third he goes by himself. The clerks line up at the windows. He comes in through the great bronze door, stops at her desk, and waits to be unloaded.\n\n“He’s early,” she says. She’s put her shoes on. “Did you see that? He was EARLY.”` },
          { label: "“Sit down on the rug with him.”", tone: "demon", reply: `“That’s a nine-thousand-stone rug.”\n\nYou sit down on it. After a bit she sends out the clerk with the fan, shuts the strongroom door, and sits as well, very upright, with her feet tucked in.\n\nNothing happens. It goes on happening for quite a while. Then Half folds up his front legs, and next his back ones, like someone putting away a trestle, and lies down, and lets out all his breath, and puts his chin on her knee. She doesn’t move for an hour. Two men come about a warehouse, and she tells them through the door that she is in a meeting with a partner.` },
        ],
      },
      needs: [
        { kind: "resource", key: "bat_leather", effort: 2, use: "a halter with no brass on it" },
        { kind: "resource", key: "heaven_jade", effort: 1, use: "to line his stall. I know. I KNOW" },
        { kind: "dish", key: "frostplum_stew", qty: 4, use: "he won’t touch oats. Perhaps this" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "zhaolinyu_u2a",
          line: `My neighbour at the harbour offered me an egg this morning. Over the wall. ‘Let me have one back whenever.’ I said, ‘When, precisely?’ She took the egg away again, Sect Master. I think I frightened her.`,
          replies: [
            { say: "She was being friendly.", back: `I see that now! At the time I was working out what an egg comes to by the spring. *She’s tracking something, badly, in good boots.* It’s nineteen eggs. If she’d let it ride.` },
            { say: "Go back and take the egg.", back: `And be in her power? *Several steps.* It was a brown one. I do like a brown one.` },
          ],
        },
        {
          id: "zhaolinyu_u2b",
          line: `Do you know what it was with Father? They weren’t bad men, who lent to him. They LIKED him. They came round to the hall with their hats off, and they were so sorry about the chairs. I’d have found it easier if one of them had kicked something.`,
          replies: [
            { say: "What did you do?", back: `I made a list. Who, how much, by when. I asked if I could keep the pen. *She pushes on through the scrub.* I’d paid the last of it by the winter. I took it round myself. He wouldn’t count it. I said, ‘COUNT it.’` },
            { say: "They’d have waited.", back: `They’d offered to. That’s what I couldn’t bear. Every one of them being kind, and it all adding up. *Click. Click.* Sect Master, do you think that one can be crushed to death by people being nice?` },
            { say: "What about the chairs?", back: `I bought them back. All but one. It’s in some house, with a chalk number underneath it, and there’s somebody sitting on it, having their tea. I look, whenever I go visiting. I drop a spoon.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Something he’ll eat",
        start: `I don’t cook. I’ve had it costed. But he watched Geng’s pot, up there. He likes to see it being made. So we’ll do it where he can see. Turnips. How do you open one?`,
        mid: [`Three bits each. That’s the rule of the house.`, `He’s looking! Don’t look at him looking!`, `Is it supposed to stick? I’ll buy another pot. No. I’ll scrape.`, `Smaller. He’s got a bad tooth on the near side.`],
        splendid: `He’s eating! He’s eating it! And he’s left me one, look, he’s pushed it over with his nose. That’s mine. That’s my bit of turnip.`,
        fair: `He’s sighed, and he’s eating it. I know that sigh. It’s how I read other people’s contracts.`,
        poor: `He’s eaten the ladle. The handle, anyway. *Click.* It’s nourishment! It’s wood, he likes wood, write it down!`,
      },
      close: {
        pages: [
          `It’s barely light when they fetch you. The strongroom door’s open and nothing’s been forced. There’s the rug, with a dent in the pile. There’s the stand, and the glass has been nosed neatly off and is lying on its side. The hat’s gone. So’s Half.\n\nThe guards saw him go. He’d had a hat on, they say, and he’d gone by at his usual sort of pace, looking as if he had an appointment. One of them had saluted.\n\nShe’s shut the harbour. There’s not a ship moving; you can hear them calling out to one another across the water, wanting to know who’s died.`,
          `Zhao Linyu’s at her desk. She is working the abacus very fast, with no expression, and it doesn’t stop when you come in.\n\n“Purchase of one donkey, forty. Distress to owner. Loss of labour, ten years. The soup.” *Click, click, click.* “Company, evenings. Company at... I had it at six thousand, and then I thought about him walking down that tunnel with his hand off the wall. So I started over. It keeps coming out different. I can’t get it to stop.”\n\nThe beads slow down. She’s looking at them as if they were in another language.\n\n“I can’t pay it,” she says. “There isn’t a number. He lent me something and I’ve lost it, and I’ve got a harbour and four hundred horses, and I can’t pay.” She sounds about nineteen. “I was going to send him the hill. And never look at him again.”`,
        ],
        ask: "She has got as far as ‘Dear Mr Geng’. “What do I put?” she says.",
        answers: [
          { label: "“Nothing. We go and tell him.”", tone: "righteous", reply: `“To his face.”\n\n“Yes.”\n\nIt’s what her father’s creditors never had to do and what her father could never manage; you see her look straight at it. She gets up. She puts on the good coat, and then takes it off again, and goes in the one she does the stocktaking in. At the door she turns back for the abacus, and stands with her hand out over it, and leaves it on the desk.\n\nYou’ve never seen her without it. Down the whole length of the quay her thumb goes on moving against her finger.` },
          { label: "“‘I’ve lost your partner. I’m looking.’”", tone: "neutral", reply: `She writes it down as you say it. She looks for what comes next: the terms, the offer, the regret. There’s a great deal of white paper left over.\n\n“It’s very short,” says Zhao Linyu.\n\n“It’s all there.”\n\nShe signs. Her hand shakes, and she lets the shake stand. Then she doesn’t give it to the rider after all; she puts it into her own glove and calls for a horse, any horse, not one of the good ones. She means to be standing there when he hears it, she says. Someone will have to read it to him.` },
          { label: "“If you were Half, where would you go?”", tone: "demon", reply: `“I’m not a donkey!”\n\n“You’re stubborn, you’re up before dawn, and you can’t abide a rug.”\n\nIt’s touch and go. Then a hand comes up slowly to her mouth. “Work,” says Zhao Linyu from behind it. “I’d go to work. I’d have woken up in a panic, thinking who’s doing the...” She’s got her boots on. She’s got them on the wrong feet. “It’s two days’ walk! He’s got four little legs, and that bad tooth! Open the harbour! No, shut it! Oh, do what you like with it!”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Bring Him Back When You’ve Done",
      open: {
        pages: [
          { by: "2c", say: [
            `She says it standing in the yard, in the rain, before she’s properly off the horse. “I’ve lost him. It was me. I didn’t look after him well enough.” There’s no ‘but’. She hasn’t brought any money. She stands there with her empty hands, waiting for it.`,
            `She takes the note out of her glove, and then she doesn’t need it. “I’ve lost your partner. I’m looking,” she says, in the yard, in the rain. Geng asks if there’s any more. “No,” says Zhao Linyu. “That’s all of it.”`,
            `She’s shouting it before she’s through the gate. “Is he here? Did he come to work? I’ve lost him, I’m so sorry, I had him on a RUG!” The horse has given up. She’s run the last half li, with her boots on the wrong feet.`,
          ] },
          `Old Geng takes his time. “Ah,” he says. “He’ll have gone down the Fourth.”\n\nHe isn’t angry. He’s feeling about for his boots. There’s a gallery that they closed, he tells you, nine years back, when the roof came in. It had come in on him. He’d lain there two days in the pitch dark, with a prop over his legs, and the rest had all been told to come away. “I could hear breathing. I thought, that’s Death. Well, it was him. He’d come and stood. He couldn’t do anything. He just stood.” He’s got one boot on. “If ever he’s bothered he goes back down and has a look if I’m there. I’ve told him. He likes to see for himself.”`,
          `The way into the Fourth is a hole the height of your chest, with a board across that somebody’s nosed aside. There’s cold air coming from it, and the noise of water, which Geng doesn’t care for. It’s been raining for a week. He bends down and puts his ear in.\n\n“He’ll not turn round in there,” he says. “It’s too narrow. He’ll have gone in and he’ll be waiting for me to say.” He’s seventy-odd, and his eyes are gone, and he’s started taking off his coat.\n\nZhao Linyu has got hold of the collar of it. “No,” she says. “I signed for him. I mean I didn’t. That’s the whole point.” Far back in the black, no bigger than a grain of rice, there’s a light.`,
        ],
        ask: "She’s rolling up her sleeves. There is slag on her nose again. “How does one go into a thing like that?” she says.",
        answers: [
          { label: "“On your stomach. I’ll be right behind.”", tone: "neutral", reply: `“How far behind?”\n\n“I’ll have hold of your boot.”\n\nShe thinks about it. “I’ve inspected thirty mines,” says Zhao Linyu. “I’d a cushion.” Then she’s down in the wet, coat and all, working out where the elbows go. Geng’s telling her which props are sound; there’s a notch cut in the good ones, you find it with your thumb. She makes him say it twice. She gives him her earrings to look after, and he asks when she’d like them back. “When I’ve done,” she says, from inside the hole.` },
          { label: "“Slowly. Talk to him all the way.”", tone: "righteous", reply: `“What about?”\n\n“He likes hearing which ships are yours.”\n\nSo that’s how the heiress of the house of Zhao goes into the Fourth Gallery, on her hands and knees, in a voice that hardly wobbles: “The *Patience*. Two masts, silk and lacquer. The *Second Patience*. The *Never Again*, that was a bad year.” Whenever she stops, you can hear water. Then from a long way in there’s a snort. She lets her breath go. “The *Persimmon*,” she calls into the dark, rather louder. “You liked the *Persimmon*.”` },
          { label: "“With a mountain’s Sovereign holding up the roof.”", tone: "demon", reply: `She turns and looks you over, height and shoulders, as you’ve seen her look at warehouses.\n\n“What are you rated for?”\n\n“How big’s the hill?”\n\n*Click* goes her thumb on nothing. “I offered the man this hill,” she says, “as a sweetener. You mean to say I’d have been underneath it!” But she’s stopped shaking. She ducks in under your arm. You set your back against the first bad prop and feel the entire weight of the place settle, thoughtfully, on the pair of you, and she pats your chest in passing. “Don’t fidget,” says Zhao Linyu.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ash_obsidian", effort: 2, use: "wedges, for props nine years old" },
        { kind: "resource", key: "ember_thistle", effort: 1, use: "to keep our lamps lit, down there" },
        { kind: "dish", key: "ashpepper_jerky", qty: 3, use: "one each. He’ll want his share" },
      ],
      beside: { skill: "mining", minutes: 25 },
      asides: [
        {
          id: "zhaolinyu_u3a",
          line: `Pass the wedge. No, the thin one. *Tap, tap.* I sold these, once. Mine props. By the thousand, at six a gross. I never thought who’d be standing under one. I’m going to go home and look up who bought them.`,
          replies: [
            { say: "Were they good props?", back: `They were CHEAP props. *Tap.* I’m going to replace every one. Don’t say it’s generous. I’m lying on my face in a puddle, I’ve never been less generous, I’m just very well informed.` },
            { say: "Keep your head down.", back: `It is down. If I had it any lower I’d be a carpet. *A drip. She waits for the next one, and it comes in the same place.* There. Same as before. I can count something, at least.` },
          ],
        },
        {
          id: "zhaolinyu_u3b",
          line: `Sovereign? If it comes in. I’ve left it all tidy. The harbour goes to the clerks. There’s a letter. Bai Zhan gets the horses. I didn’t know what to put for you. I had it down as ‘see over’, and then on the back there’s nothing.`,
          replies: [
            { say: "It’s not coming in.", back: `You can’t know that. *But she has wriggled back until her shoulder’s against yours.* Say it again. In the voice you do for elders.` },
            { say: "I’d have liked the umbrella.", back: `The one with the HOLE? *It’s much too loud for where you are, and you both freeze, and look at the ceiling. A pebble falls. Then, whispering:* You can have it now. You’ve only got to ask.` },
            { say: "Write it when we’re out.", back: `Noted. *She says it down into the mud.* It’s not that I couldn’t think of anything. I’d like that on the record. There wasn’t room.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "The last forty paces",
        start: `Air’s bad here. Geng said small breaths, and don’t hurry, and if the lamp goes blue come back. It’s a bit blue. It’s nearly yellow. In. Out. I can see his ears.`,
        mid: [`In for four. That’s it. I’m counting. I’m good at this.`, `Don’t cough. Don’t either of us cough.`, `He’s seen us. He’s... yes, hello. Hello, partner.`, `He’s got water up to his knees. He’s STOOD in it.`],
        splendid: `Not one stone. We went by it all like two people leaving a play early. Give me your hand, I’ve got his nose!`,
        fair: `That was a piece of the roof. A small piece! It’s fine. It landed on me, I’ve got it in my collar. I’m keeping it.`,
        poor: `Don’t look up. Don’t speak. Keep crawling. I’ve sneezed twice, and the hill has been extremely decent about it.`,
      },
      close: {
        pages: [
          `He can’t turn round, but it seems he can go backwards. He has done it before. So he comes out of the Fourth Gallery stern first, with the Sovereign of Cloudpeak steering by one hip and Zhao Linyu on her knees in front, holding him by the hat, nose to nose, telling him that he’s doing beautifully. When his tail comes into the daylight Old Geng puts his hand on it.\n\n“There you are,” says Geng. “I was up here.”\n\nHalf backs into him, stops, and lets out a long breath. The lamp’s still burning. In the yard Geng heats the soup, feels about for bowls, and there are three bits of turnip each. There’s a fourth bowl now. He’s had to cut the pieces smaller.`,
          { by: "1c", say: [
            `“So he’s back,” says Geng, “and the gentleman’s let off.” He shakes your hand again to undo it. She sits up very straight. She has mud in her eyelashes. “What do I owe you?” she says. “Nothing, miss.” You watch her go up to that and stop, like a horse at a gate.`,
            `Geng gets the tea tin down, and picks out the bead and wipes it on his shirt. She holds it. She can count over ten thousand again. “And what do I owe you?” she says. “Nothing, miss.” You watch her go up to that and stop, like a horse at a gate.`,
            `“Thursday week,” says Geng. “And here you are on the Wednesday.” She sits up very straight. She has mud in her eyelashes. “What do I owe you?” she says. “Nothing, miss.” You watch her go up to that and stop, like a horse at a gate.`,
          ] },
          `“Thank you,” says Zhao Linyu.\n\nIt comes out much too loud. She’s gone scarlet. She’s said it ten thousand times across a counter, with a receipt. “It’s no trouble,” says Geng. “You could have him Thursdays.”\n\nLater you sit on the spoil heap, the two of you, sharing the coat. Down in the yard Half is wearing the hat and looking at his wall. She’s got in her stockinged toes under your leg for the warmth.\n\n“If you give a person a thing, they go off with it,” she says. “But if it’s lent, they’ve got to come back.” She frowns at her thumb. “Father had half the town in and out of the house. I always thought it was because he was a fool.” Then, looking straight ahead of her: “I’d like to borrow something of yours. An evening. I shan’t say when I’ll return it.”`,
        ],
        ask: "She holds her hand out, palm upwards. There’s no paper in it.",
        answers: [
          { label: "“Bring it back when you’ve done.”", tone: "righteous", reply: `She shuts her hand on it, on nothing, quite carefully, and puts it into her pocket.\n\n“I might be ages,” she says.\n\n“I know.”\n\n“I might lose it, down a mine.” She’s leaning on you with all her weight, as the donkey does. “I’ve never owed anybody before. I thought it’d feel like chalk on a chair.” In the yard Geng has come out to say goodnight to his partner; you hear him get the rest of the carrot from somewhere. “It’s more like having left a light on,” says Zhao Linyu, and then is so embarrassed that she offers you a price for the coat.` },
          { label: "“You’ve owed me one for ages.”", tone: "demon", reply: `“I have NOT! Since when? Show me where it’s...” Then she sees your face.\n\nThe honk goes right across the valley. Half looks up. A light comes on in the shed. She has her forehead against your arm and she’s hitting you in the ribs, not hard, in time. “Which?” she says when she can. “Which one? What was the date?” So you tell her, one after another, all the evenings she’s had off you that you’d never thought to write down, and she doesn’t correct a single figure. By the end she’s stopped laughing. “It’s a very large sum,” she says. “I’ll have to pay in instalments.”` },
          { label: "“Only if I can borrow one back.”", tone: "neutral", reply: `“That cancels out,” says Zhao Linyu at once. “It nets to nothing. We’d each be exactly where we...” Her thumb’s stopped. You can see her going down the sum again, in case. “No,” she says slowly. “We’d have had two evenings.”\n\nIt’s plain that nobody ever told her about this. She lies back on the slag, in the ruins of a very good dress, to look into it. The stars are out. “But then you could lend me another,” she says. “And I’d...” She works it out as far as the spring, aloud, on her fingers, and there’s no end to it. It’s the only time you have seen her pleased with a ledger that wouldn’t close.` },
        ],
      },
    },
  ],
  thing: {
    name: "Half’s Hat",
    glyph: "帽",
    look: [
      `Straw, with a starsteel lamp on the front no heavier than an egg, and two holes, one of them further round than you’d expect. It hangs on a nail at the Old Level, at donkey height. He gets it down himself.`,
      { by: "1o", say: [
        `The feather is not tasteful. He holds his head to show it.`,
        `There’s a pocket inside for a carrot. He can’t reach it. Somebody always comes.`,
        `The price tag by the bad ear was blank for months. Then Geng, who can’t write, drew a small half-circle on it.`,
      ] },
      { by: "3c", say: [
        `On Thursdays it’s borrowed, with the donkey under it, and comes back at no particular time.`,
        `On Thursdays it’s borrowed, with the donkey under it. She’s paying something off, she says, in instalments.`,
        `On Thursdays it’s borrowed, with the donkey under it. The Old Level has a harbour ledger on loan in return, and uses it to stop the door banging.`,
      ] },
    ],
    lifts: ["mining"],
    art: "A straw hat made for a donkey, wide brim with two ear holes set unevenly, a small round starsteel miner’s lamp glowing on the front, hanging at low height on an iron nail beside the timbered mouth of an old mountain mine at dusk, wet slag heaps and a crooked shed with a smoking chimney, a small doormat-grey donkey with one ear out sideways reaching his nose up to it, warm lamplight against blue rain-washed rock, painterly xianxia style, 16:9, no people",
  },
  ends: [
    `Zhao Linyu borrowed a donkey, without a paper, and brought him back. It was the first debt of her house since her father’s day. She then borrowed an evening of the Sovereign, and the harbour books say only that it’s still out.`,
    `The Sovereign and Zhao Linyu brought a donkey backwards out of the Fourth Gallery at Coldiron. She said thank you, and was afterwards shown to owe a very large sum in evenings, which she undertook to pay in instalments.`,
    `A donkey was lent, lost, and returned at Coldiron, with a hat. The Sovereign and Zhao Linyu have lent each other evenings ever since, by an arrangement which, her clerks report with concern, does not balance.`,
  ],
  later: [
    {
      who: "zhaolinyu",
      talk: {
        id: "zhaolinyu_ul_egg",
        line: `I took the egg, Sect Master. From next door. I’ve had it three days and I haven’t given it back. I keep going to the wall to tell her I haven’t forgotten. We’ve talked for hours. I know all about her knees.`,
        replies: [
          { say: "Don’t give it back too soon.", back: `That’s what she said! *Click, and then she puts the abacus in a drawer.* She’s got my ladle. I noticed it hanging up in there. I said nothing. I came home and I sat down, and I felt quite rich.` },
          { say: "Which was it, a brown one?", back: `Brown, with speckles. I can’t eat it. I’ve looked at it so long that we’ve been introduced.` },
        ],
      },
    },
    {
      who: "zhaolinyu",
      talk: {
        id: "zhaolinyu_ul_dream",
        line: `I had the dream again, {name}. The yard, the donkey, the hat. I said, ‘Fifty-five.’ And the man said, ‘He’s not for sale, miss.’ And I said, ‘Oh, I know,’ and I went over and scratched his ears. I didn’t wake up at all.`,
        replies: [
          { say: "What happened next?", back: `Nothing. It went on till morning. *She’s smiling at the table top.* I’ve never had a dream with nothing to close. There was a wall. We looked at it.` },
          { say: "And his Thursdays?", back: `He carries the ledgers. The clerks have started taking off their hats, because he’s got his on. A man from the north offered me nine hundred for him, and I heard myself say, ‘You’d have to put it to Half.’` },
        ],
      },
    },
    {
      who: "baizhan",
      talk: {
        id: "baizhan_ul_hat",
        line: `Donkey on my wagon Wednesday. Wearing a hat. Miss Zhao said, ‘Take care of him, he’s borrowed.’ *He drinks.* Drove slow. Ten years I’ve guarded gold for her. Never saw her wave a wagon off before.`,
        replies: [
          { say: "How was he on the road?", back: `Good. Didn’t talk. Lit the bends for me. *Nod.* Offered him work. He looked at the horse, looked at me. He’s thinking it over.` },
          { say: "Was she waving at you?", back: `At him. *He’s quite certain about it.* Then she saw me looking. So she waved at me too. Like someone paying a bill. It was nice of her.` },
        ],
      },
    },
  ],
};
