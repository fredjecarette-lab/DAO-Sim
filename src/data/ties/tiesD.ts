// Between them, part D: a match worth losing, a stair with nobody on it, a date that was never there, a kettle cracked on
// purpose, four inches of unopened letter, a paper face, and a name on the bath list that nobody will own to.
import type { Tie } from "./types";

const ARENA = { art: "halls/martial_arena_3", name: "The yard behind the Arena" };
const RING = { art: "halls/martial_arena_4", name: "The big ring, with everybody there" };
const GATE = { art: "halls/grand_gate_3", name: "The top of the Mountain Gate" };
const FORGE = { art: "halls/artifact_forge_3", name: "The Artifact Forge" };
const FORGE_LATE = { art: "halls/artifact_forge_4", name: "The Forge, after last bell" };

const EVEN_MATCH: Tie = {
  id: "tie_even_match",
  title: "The Best Bit",
  hook: "Dugu Xue has won two hundred times running, and she’s sick of it",
  cast: ["duguxue", "tieshan", "fengling"],
  steps: [
    {
      who: "duguxue",
      place: ARENA,
      wait: "Nobody will beat her, and she’s asked",
      pages: [
        `“Watch this,” says Dugu Xue. She points at a recruit, a big lad with a mace. “BOO,” she says, and he lies down. He does it with some care, and puts one arm behind his head.\n\n“SEE?” A bucket goes across the yard. “That’s two hundred and eleven! I SNEEZED on Tuesday, and three of them went over! They think it’s manners!” The lad asks, from the ground, if he may get up now. “You weren’t even DOWN!” roars Dugu Xue. “You were having a REST!”`,
        `She fetches the bucket back, and sits on it. Old Gong used to beat her every day, she says, when she was small. “He’d put me on my back. And then he’d sit down next to me, and get his pipe out, and tell me how he’d done it. With a stick, in the dirt. ‘You were looking at my hands, you daft child.’” Her toe has drawn a line in the dust, and an arrow. “That was the best bit. It’s the only bit I ever liked. You don’t get it if you win, Sovereign. You win, and everybody just goes HOME.”`,
      ],
      ask: `“I want flattening,” says Dugu Xue. “Fair and square. Not by you, you’d be nice about it. What about that great big one on the gate?”`,
      answers: [
        { label: "“Have you tried asking him?”", tone: "neutral", reply: `“I HIT him. That’s asking! I went at him for a whole morning, and he said, ‘Mind your wrists.’ He held my COAT.” She gets the lad with the mace up on his feet, and dusts him down, rather hard. “You do it. Tie Shan listens to you. Tell him that I’ll stand still for the first one. Tell him I’ll say please.” She turns away and has a go at it, under her breath, to the bucket. It takes her three tries.` },
        { label: "“What if he hurts you?”", tone: "righteous", reply: `“It’s SUPPOSED to hurt! It’s how you know where to look.” She hauls her collar to one side. There’s an old white mark over the bone. “That’s Gong. That’s ‘Don’t drop your shoulder.’ I’ve never dropped it since. It’s like having it written down.” She lets the collar go, and tucks it in, quite tidily. “They’re all so careful of me,” says Dugu Xue. “You go up and see Tie Shan. If HE hit me I’d stay hit.”` },
        { label: "“I’ll order him to.”", tone: "demon", reply: `“WOULD you? In writing? Put ‘hard’.” You put ‘hard’. She reads it over your arm, with her lips moving, and has you underline it. Then she folds it up very small, and pushes it down inside your belt herself, and pats the place. “That’s the nicest thing anybody’s ever signed for me,” says Dugu Xue. “Get it up to Tie Shan while his soup’s hot. He’ll do it if there’s a stamp on. He’s like that about paper.”` },
      ],
    },
    {
      who: "tieshan",
      place: GATE,
      wait: "He won’t hit her, stamp or no stamp",
      pages: [
        { by: 0, say: [
          `“She said please?” says Tie Shan. You tell him that she’s been practising. He stops with the ladle over the pot, and lets it drip. You can see that he’s moved. “That’s good manners, that,” he says. “That’ll have cost her.” He fills a bowl for you to the very brim, and hands it over without losing any, and then he shakes his head. “No, Sect Master,” says Tie Shan.`,
          `“It’s how she knows where to look,” you tell him. Tie Shan nods for some time. He’s got marks of his own, all down the front, and he appears to be going over them. “I’d not like to be what’s written on her,” he says. He fills a bowl for you to the very brim, and hands it over without losing any. “No, Sect Master,” says Tie Shan.`,
          `He reads the order. He reads it again, with a finger under ‘hard’. “That’s your stamp,” says Tie Shan. He folds it along the same creases, and gives it back, in both hands, as you’d pass somebody a hot dish. “No, Sect Master,” he says. You’ve never had that word off him before. It seems to have surprised him, too. He looks over the wall, to see whether anything’s fallen off.`,
        ] },
        `“I hit a man once,” he says. “Barge hand. He’d been rude about my mother’s soup. I only meant to make the point. He went through a door, and they’d to go round by the road to fetch him. He was very nice about it.” The ladle goes round the pot. “I stand in front of things. I’m all right at that. Nobody’s ever shifted me, mind. Not a foot.” He looks behind him, as you might feel for a missing tooth. There are two hollows in the stone where he keeps his boots. “I’ve wondered about it,” says Tie Shan. “You’d get a different bit of floor.”`,
      ],
      ask: `“So it wants somebody who doesn’t mind hitting,” he says. “And then it wants somebody to say when.” He has cut the loaf in two, and is holding out the big half.`,
      answers: [
        { label: "“You’ll never have to hit anyone.”", tone: "righteous", reply: `His shoulders come down by about a brick. “That’s good of you,” says Tie Shan. You eat. An owl goes over. “Feng Ling’d do it,” he says. “She’d knock her flat, and pick her up, and mean both. Only she can’t leave off. She had a go at our gate in the spring, for fun, and we’d gone in to supper, and you could still hear her.” He frowns down at the ash road. “You go and see Feng Ling. Ask her who stops her. I’d want to know that first.”` },
        { label: "“You’d like to be shifted.”", tone: "demon", reply: `It takes him the rest of the bowl. “Hm,” says Tie Shan. “Just the once. To see.” He has gone red, from the neck upward, like a wall with the sun coming round on to it. “Don’t put that in anything.” You ask him who could do it. He doesn’t need to think. “Feng Ling. She had a go at the gate, in the spring, for a bet, and it’s still an inch over. But she doesn’t hear when you tell her that’ll do. Go and see Feng Ling. Take a pie, she’s easier with a pie.”` },
        { label: "“Who’s big enough, and wouldn’t mind?”", tone: "neutral", reply: `“Feng Ling,” says Tie Shan at once. “Nine bouts, she had, at the harvest supper. The ninth was with a tent.” He thinks back over it. There’s some admiration in it, and he has moved the soup in from the edge. “It’s not the starting, with her. She’ll start. Somebody’d have to do the other end.” He wraps up what’s left of the loaf in a cloth, and puts it in your hands. “That’s for Feng Ling. Sit her down with it before you tell her.”` },
      ],
    },
    {
      who: "fengling",
      place: { art: "realmplaces/ashen_blade_wastes_long_kitchens", name: "The Long Kitchens, just after dinner" },
      wait: "She’d love to. She can’t stop, that’s all",
      pages: [
        `“A fight?” says Feng Ling. “With somebody who WANTS to lose?” She’s got her sleeves up before you’ve reached the end of the sentence, and a boot on the bench. All down the long tables people pick up their bowls and move along. They do it without any fuss, like passengers when the wind changes. She sees them at it. The boot comes down again.\n\n“Ah,” says the War-Queen. She starts to collect up crumbs. “No. You’d better tell her that I’m washing my hair.”`,
        `You wait. “Nobody’s sparred with me since the thaw,” she says at last. It’s low, for her; they can only hear it at four of the tables. “It was Captain Shao. It was only for a laugh! And I’d WON. They’d rung the bell. They’d thrown a bucket over me. I can’t hear it, villain, I get the blood in my ears, and I’m having such a lovely time.” The crumbs have been made into a small neat heap. “She’s ever so good about the arm. It goes round further than it did. She’s taken up the flute.”`,
      ],
      ask: `“I’d flatten your Dugu Xue with pleasure,” says Feng Ling. She flicks the heap, and it goes all over the table. “I’d LOVE to. But who’s going to flatten ME?”`,
      answers: [
        { label: "“What’s ever stopped you before?”", tone: "righteous", reply: `She counts on her fingers. It wasn’t bells. It wasn’t the river. “Tie Shan,” says Feng Ling, and stares at the finger. “In the spring! I’d finished with the gate, I was going like a cart, and I went smack into his front. And he said, ‘Evening.’ And I STOPPED! It was like running into BED!” She’s got you by the collar. “He needn’t lift a hand! He’s only got to stand there! Whoever hits Tie Shan has lost! Run and tell Dugu Xue! Tell her to eat something!”` },
        { label: "“I’ll stand in the middle.”", tone: "demon", reply: `“You? I’d go through you like a DOOR.” It’s said with real affection, and she feels your shoulder, to make sure. “It’d have to be somebody like a barn. Somebody you could hit at a gallop, and all he’d say was...” Her mouth stays open. “‘Evening,’” says Feng Ling. “Tie Shan! In the spring! I went into him head down, and I STOPPED! He’s only got to stand there! If you hit Tie Shan you’ve lost!” She shoves you at the door. “Go and tell Dugu Xue! Tell her tomorrow! Tell her I’m SORRY about her ribs!”` },
        { label: "“A wall with a beard. He does soup.”", tone: "neutral", reply: `You can see her put it together, wall, and beard, and soup; and then she’s up on the bench. “I’ve HIT that! In the spring! I was going flat out, I’d a gatepost under one arm, and I ran into Tie Shan, and he said, ‘Evening’, and that was that! I had a bowl of something! I went HOME!” All the way down the tables people have started to laugh. “He’s only to stand at the edge! And whoever gets to him has lost! Go on, get back to Dugu Xue, tell her I’m coming, tell her I’ve washed it!”` },
      ],
    },
    {
      who: "duguxue",
      place: RING,
      wait: "She’s been up since three, being hit by nobody",
      rest: 8,
      pages: [
        { by: 1, say: [
          `Tie Shan’s at the edge of the ring in his old brown cloak. He has got his hands behind him, and one of them is holding on to the other, to be on the safe side. “You touch him and you’ve lost,” Feng Ling tells the crowd. “That’s the rules. That’s all of them.” Then nobody says anything, for as long as it takes to boil an egg hard. The recruits have forgotten to lie down.`,
          `Tie Shan’s at the edge of the ring in his old brown cloak. He has chalked round his boots. He hopes that nobody’s seen. “You touch him and you’ve lost,” Feng Ling tells the crowd. “That’s the rules. That’s all of them.” Then nobody says anything, for as long as it takes to boil an egg hard. The recruits have forgotten to lie down.`,
          `Tie Shan’s at the edge of the ring in his old brown cloak. He’s brought the small pot, in case they go on over dinner. “You touch him and you’ve lost,” Feng Ling tells the crowd. “That’s the rules. That’s all of them.” Then nobody says anything, for as long as it takes to boil an egg hard. The recruits have forgotten to lie down.`,
        ] },
        `And Dugu Xue goes backwards, thirty feet, with her heels ploughing up the sand. *Whump.* The War-Queen’s right behind her, head down, and deaf as a post. *Whump.* “Evening,” says Tie Shan. It’s ten in the morning. He’s looking at his feet. He has gone back four inches, and he’s got a new bit of floor.\n\nDugu Xue slides down him, and sits. “I LOST!” she says. “HA! How’d you DO that?” And the terror of twelve banners gets down in the sand beside her, blowing, and finds a stick. “You were looking at my hands,” she says, “you daft cow.” Dugu Xue doesn’t shout anything. She moves up, to see better.`,
      ],
      ask: `The gate can’t spare him every day. By noon there’s a post where he stood, as wide as he is, packed with straw, and wearing the cloak. “It wants a NAME,” says Dugu Xue.`,
      answers: [
        { label: "“Call it Enough.”", tone: "righteous", reply: `She paints it up herself. There’s sand in the paint, and the last two letters go round the corner. Tie Shan reads it, with the cold getting in at his neck. “That’s about what I’d say,” he says. Then Dugu Xue has to try it. She goes back to the far rope, and puts down her head, and runs at it with a yell that lifts the pigeons, and there’s a *whump*, and quiet. “It’s GOOD,” comes her voice, out of the cloak. “It’s even got soup down it.” She’s holding on to it with both arms.` },
        { label: "“It’s called Evening. That’s what he says.”", tone: "neutral", reply: `“But it’s MORNING,” says Dugu Xue; and then she gets there. She laughs so hard that she has to be leaned on the thing. Feng Ling takes it up, and the recruits do, and by dinner there are forty people walking into a post, one after another, and wishing it a good evening. Tie Shan has watched them all go by. “It’s only polite,” he says, puzzled. Under the board, in chalk, somebody’s already keeping the score. *D.X. 0. F.L. 1.* “It’s not EVEN yet,” says Dugu Xue blissfully. “That’ll take me YEARS.”` },
        { label: "“Soup. Everyone stops for soup.”", tone: "demon", reply: `“That’s not a name,” says Tie Shan. But he goes and gets a hook, and screws it into the side, and hangs up the small pot. It’s barley. So that’s the arrangement: you’re flattened, you slide down, and there’s a ladle by your ear. Feng Ling loses the next one on purpose, and is found out. Dugu Xue’s sitting in the sand with a bowl on her knee and an egg over one eye, drawing arrows for the lad with the mace. “Now you,” she tells him. “Hit me. PROPERLY. I’ve only had the one helping.”` },
      ],
    },
  ],
  mark: {
    at: "martial_arena",
    name: "The Post at the Edge",
    glyph: "止",
    look: [
      `A post as broad as a door, packed with straw and sand, at the edge of the big ring. It’s wearing Tie Shan’s old brown cloak. If you touch it you’ve lost, and you may sit down.`,
      { by: 3, say: [`ENOUGH, says the board, going round the corner.`, `EVENING, says the board. People say it back.`, `SOUP, says the board, and there is, on a hook, from noon.`] },
      { by: 1, say: [`There are two loops at the back, put on by somebody large, for anyone who’d sooner hold on than hit.`, `Four inches in front of it there’s the chalk outline of a pair of boots. It has been varnished.`, `There’s generally half a loaf in the pocket.`] },
      `The sand beside it is all arrows, where somebody’s been having it explained.`,
    ],
    seen: [
      { who: ["qingmo"], line: `Qing Mo comes down the library stairs with a letter from the Academy in her fist, crosses the yard, and walks into it, face first. She stays there for some time. Then she straightens the cloak, and goes back up.` },
      { who: ["lingxiao"], line: `Ling Xiao has just lost to a recruit of nineteen. He’s sitting in the sand with his legs out, being told how it was done, and he has asked to have the part about the foot again.` },
      { who: ["duguxue", "fengling"], line: `The chalk on the back says that it’s nineteen to Feng Ling and eighteen to Dugu Xue. They’re both lying at the bottom of it, arguing about a knee, and neither has got the breath for it.` },
      { who: ["yanming"], by: [3, 1], line: `“Evening!” says Yan Ming to it, going by at noon with an anvil. Half the outer court says it now, to one another, on the stairs. It’s come to mean sorry.` },
      { who: ["sutang", "tieshan"], by: [3, 2], line: `Su Tang’s had enough of the big ladle going missing. She has it on a chain now, on the post. She looks round for witnesses, takes three steps back, and gives the thing a good shove herself.` },
      { who: ["shenyi"], line: `Shen Yi asks the post if it’s ready, and bows, and hits it. She bows again. She has read that one should sit down now, so she does, and waits with interest for somebody to come and explain.` },
    ],
    art: `A single stout post as broad as a barn door at the edge of a raked sand sparring ring, thickly padded with straw and sacking bound in rope, wearing a huge patched old brown travelling cloak with a hood. A small iron pot of soup hangs from a hook at its side, chalk tally marks and a chalk outline of two enormous boots at its foot, and all round it the sand is covered with drawn arrows and foot patterns, a stick lying across them. Low warm morning light. No people.`,
  },
  ends: [
    `Dugu Xue, unbeaten in two hundred and eleven bouts, was flattened at her own request by the War-Queen Feng Ling. The Sovereign named the post that ended it Enough, and it has been leaned on by most of the sect.`,
    `Dugu Xue, unbeaten in two hundred and eleven bouts, was flattened at her own request by the War-Queen Feng Ling. Tie Shan said “Evening” to them both. The Sovereign had it painted on a board, and it was ten in the morning.`,
    `Dugu Xue, unbeaten in two hundred and eleven bouts, was flattened at her own request by the War-Queen Feng Ling, and stopped by Tie Shan, who was moved four inches. By the Sovereign’s ruling there’s soup for whoever has lost.`,
  ],
  later: [
    { who: "duguxue", talk: { id: "duguxue_ti_flat", line: `I lost AGAIN! That’s four! She got me with the elbow! *She’s drawing it on the table, with her finger, in your tea.* There, and there, and then I’m on my BACK! Isn’t it lovely?`, replies: [{ say: "You’re the happiest loser I know.", back: `I’m the ONLY one! They’re catching on, though. The lad with the mace knocked me sideways on Tuesday, and he sat straight down and told me how. He’s got a gift for it. The telling, I mean. His mace is awful.` }, { say: "What would Gong say?", back: `“You were looking at her hands.” *She rubs the old mark on her shoulder.* That’s what SHE said! The same words, Sovereign, and she’s never even met him! I nearly asked her where her pipe was.` }] } },
    { who: "tieshan", talk: { id: "tieshan_ti_floor", line: `I went and had a look at that floor again. The new bit. *He turns his bowl round.* There’s a crack like a duck in it. I’d never have known.`, replies: [{ say: "Would you go further, another time?", back: `Hm. *It takes him two spoonfuls.* Six inches, maybe. There’s a drain after that. I’ve told her she’s welcome Thursdays, and I’ve moved the pot.` }, { say: "You must be cold without that cloak.", back: `They’ve knitted me one. The recruits. It’s got three sleeves. *He is plainly not going to hear a word against it.* The old one’s better where it is. I looked in on it. There was somebody asleep down there.` }] } },
    { who: "fengling", talk: { id: "fengling_ti_when", line: `I had Shao back in the ring last week, villain! Captain Shao! With the arm! I put a sack of oats in a coat at the edge, and I ran at it, and I STOPPED, and she’d only got a nosebleed!`, replies: [{ say: "She trusted you with the other arm?", back: `She brought the flute along, in case. *She’s hot about the eyes, and glares at the board until it passes.* She played us something after. It was HORRIBLE. I’ve never been so happy in my life.` }, { say: "What do you hear, when you stop?", back: `Everybody. It all comes back in, like when you get water out of your ear. They’d been shouting, “That’ll do, love.” *She shoves a piece at random.* All those years I thought they were cheering.` }] } },
  ],
};

const POLITE_HAUNTING: Tie = {
  id: "tie_polite_haunting",
  title: "Nobody on the Stairs",
  hook: "A stair is haunted, and not one ghost will own to it",
  cast: ["shuyao", "meiying", "yanluo"],
  steps: [
    {
      who: "shuyao",
      place: { art: "halls/shadow_hall_3", name: "The foot of the back stair" },
      wait: "Somebody up there has been saying boo",
      pages: [
        `Shu Yao’s at the bottom of the back stair, looking up it, with her sleeves folded tight. It’s an ordinary stair. It goes past the clerks’ room, and up to where they keep the old records. On the third step there’s a bowl of rice, with a stick of incense in it, and a card that says *Please don’t.*\n\n“It began at the new moon,” she tells you. “There’s a groan. There is a slow step. On Monday there was a cold hand. And last night, Sovereign, it said *BOO*.” She shuts her eyes. “In that word.”`,
        `She has asked all of them. She went up and down the rows with a lamp, and there are six hundred and twelve, and nobody was out of his bed. “A haunting is a *position*,” says Shu Yao. “One waits for it. There’s a gentleman in the second row who has been hoping for a landing since the Salt War. And here’s some living person who has simply gone up there and helped himself.” Behind her the lamps have sunk to a hurt sort of blue. “They keep asking this one whether it was something that they did,” she says.`,
      ],
      ask: `“It’s somebody with a pulse,” says Shu Yao. “This one doesn’t mean to do anything to him. She would only like him to know that she’s disappointed.”`,
      answers: [
        { label: "“We’ll haunt him back. You do the hands.”", tone: "demon", reply: `“And who would do the breathing?” You do some breathing. She listens to it with her head on one side, and the corner of her mouth has started to go. “It’s a little eager,” says Shu Yao. She has got as far as which of you would be behind the curtain when she remembers herself. “One would need to know whom one was haunting. It must be somebody who goes about at night being other people. This one doesn’t like to say a name.” You say it for her. “Do give Mei Ying her regards,” says Shu Yao, “and look at her shoes.”` },
        { label: "Tell the lamps that they did nothing wrong.", tone: "righteous", reply: `You say it to all six hundred. You say that it’s none of their doing, and that nobody haunts better. For a moment nothing happens. Then, a long way up, one of them comes back to gold, and it goes along the rows like a rumour. “They would like that in writing,” says Shu Yao, blowing her nose on something that you can see through. “For the gentleman in the second row.” She folds up the handkerchief. “If anyone knows who’s about on the landings at night it’s Mei Ying. She thinks that she isn’t seen. Would you ask her?”` },
        { label: "“Who’s been eating the rice?”", tone: "neutral", reply: `She looks at the bowl. She hadn’t thought of that. “It’s always finished,” she says slowly. “And in the morning the bowl’s been washed. The chopsticks are put back, side by side, and they’re *straight*.” You both consider the chopsticks. “General Pang has been dead for ninety years,” says Shu Yao, “and he has never once put anything back.” She picks the bowl up, and gives it to you, as evidence. “Mei Ying comes in by that landing, most nights. She’ll have met him. Do ask her, and don’t let her eat the incense.”` },
      ],
    },
    {
      who: "meiying",
      place: { art: "halls/jade_pavilion_3", name: "Her rooms, window open" },
      wait: "She knows bad work when she hears it",
      pages: [
        `“*Boo?*” says Mei Ying. She puts down her comb. “Oh, the poor lamb. Sit there, darling. I’ll do you a proper one.” She draws the curtain. She does you the Weeping Bride, and she does the Thing That Counts. She does somebody very small who has lost a shoe, and you find that you’ve got both your feet up on the couch. Then back goes the curtain, and she’s sitting in the sun, pink with triumph. “I’ve cleared whole *wings* with that,” says Mei Ying. “I’ve been left the silver. I’d be ashamed to take rice for ‘boo’.”`,
        { by: 0, say: [
          `You mention the plan with the hands. “I’d want to be *paid* for hands,” she says; but she’s already flexing them. “It isn’t me, sweet one. I do go in by that landing. It’s the only latch on the mountain with any conversation. And I’ve heard him. He waits for the lamps to be lit. He goes up nine steps, very heavy, all the same length, and then he clears his *throat*.” She leans in. “He smells of peach. And he squares up the chopsticks.”`,
          `You tell her that there are six hundred ghosts who think it’s their fault. She stops, with a pin halfway to her hair. “That’s *horrid*,” says Mei Ying, in quite another voice. “I didn’t know that they minded. Well, it isn’t me. I do go in by that landing, and I’ve heard him. He waits for the lamps to be lit. He goes up nine steps, very heavy, all the same length, and then he clears his *throat*.” She leans in. “He smells of peach. And he squares up the chopsticks.”`,
          `You show her the bowl. She turns it over, and runs a finger round the inside, and it squeaks. “Oh, I *knew* it,” breathes Mei Ying. “It isn’t me, darling, I’ve never washed a bowl in my life. I do go in by that landing. And I’ve heard him. He waits for the lamps to be lit. He goes up nine steps, very heavy, all the same length, and then he clears his *throat*.” She leans in. “He smells of peach. And he’s wiped the *bottom*.”`,
        ] },
      ],
      ask: `She lies back, and looks at you with the most enormous innocence. “I know who it is,” says Mei Ying. “It’s much too sweet to tell. What’s it worth?”`,
      answers: [
        { label: "“That window will never be mended.”", tone: "neutral", reply: `“Never? In *writing*?” She’s sat up. “It’s the only way in where nobody asks me if I’ve eaten,” says Mei Ying. She seems to hear that, after she’s said it, and goes on rather fast. “Well! Go and look at Yan Luo’s clerks. Twelve of them, sweet one, and they were all the colour of candles, and since the new moon they’ve got *cheeks*. Then go in and see Yan Luo.” She pokes you beneath the ribs. “And tell him that it comes from *here*. Not the throat. He’ll do himself a mischief.”` },
        { label: "“Nothing. You’re dying to tell me.”", tone: "righteous", reply: `“I’m *not*. I’m a sealed tomb. I’m...” She lasts while you count to four. “It’s Yan Luo!” wails Mei Ying. “It’s that great solemn darling with the axe! I sat on the sill, and I watched him do it, and he’d *written it down*! He looked at the paper, and then he said it!” She has got both hands over her mouth. “Go and ask Yan Luo what he’s about. And don’t laugh. And if you do laugh, tell me where you were standing.”` },
        { label: "Take the comb hostage.", tone: "demon", reply: `“You wouldn’t.” You hold it out of the window. “It’s *tortoise*!” There’s a short, undignified struggle. You find at the end of it that you’ve no comb, nor any belt. “All right, you brute,” says Mei Ying, out of breath and delighted. “Yan Luo. Go and see Yan Luo, and ask him why he wants an empty building.” She drops your belt down after you. “I leave him a bun, on the ninth step,” she calls. “Tell him it’s not from the clerks. Tell him it’s from a colleague.”` },
      ],
    },
    {
      who: "yanluo",
      place: { art: "halls/shadow_hall_4", name: "His room, by the back stair" },
      wait: "He has squared the chopsticks",
      pages: [
        `“Come in, brother. Nobody is in trouble,” says Yan Luo. Then he sees the way you’re looking at him, and lays down his pen. “Ah,” he says. “I am.”\n\nHe gets up, and shuts the door, and stands in front of it with his hands clasped. The headsman of the Velvet Abyss has turned red as far down as the collar. There’s a slip of paper on the blotter. It says *Boo*, in his very fine hand, and it has been initialled. “I understood that to be the customary form,” says Yan Luo. “I looked it up.”`,
        `He’s got twelve clerks. They admire him, and that’s the difficulty. If he sits until midnight, they sit until midnight. If he tells them to go home they say yes, sir, and go round the corner with a candle. “Clerk Lan’s daughter has cut a tooth. Her mother was told of it by the milk.” So at the new moon he had gone up after a ledger, and his knee caught him on the ninth step, and he groaned. “They were out of the building by dusk, brother. All twelve, in a body. They had *supper*.” He moves the slip of paper until it’s straight. “I have groaned every evening since,” says Yan Luo. “I eat the rice so that they shan’t be hurt.”`,
      ],
      ask: `You tell him about the lamps, and the gentleman in the second row. He sits down. “I’ve been occupying a dead man’s post,” says Yan Luo. “I have hanged people for less. What does one do?”`,
      answers: [
        { label: "“You come and tell her why. That’s all.”", tone: "righteous", reply: `“In person,” says Yan Luo. He looks at the door as they must have looked at his. Then he puts on his hat, takes it off again, and brushes it. “She has always been so civil,” he says. “She comes through that wall on Thursdays, with paste on her sleeves, and she asks after my knee.” He wants ten minutes, to prepare no remarks. “Go ahead of me, brother, if you would, and tell Shu Yao that there’s someone to see her. Don’t say that he’s sorry. I should like to do that part myself.”` },
        { label: "“Let’s hear it first. From here.”", tone: "demon", reply: `You put your fist under his ribs, as instructed. He takes it seriously. He breathes in, and he groans, and it isn’t the knee this time. It comes up through the floor. A drawer slides out by itself. Out in the clerks’ room there’s the sound of twelve stools going back, and feet, and a door, and then a very deep peace. “Good heavens,” says Yan Luo. He looks quite young. He gets out a clean sheet. “I’ll resign it, naturally,” he says. “In proper form. You might take it in to Shu Yao. And ask her,” he adds, “if she happened to hear that.”` },
        { label: "“Resign. In triplicate.”", tone: "neutral", reply: `It does him good to have a form to fill in. He writes it out thrice, without a blot. *I, the undersigned, being alive.* There’s a space for reasons, and he hangs over that, and in the end he puts, *Supper.* “I don’t ask her to excuse it,” says Yan Luo, blowing on the ink. “But I should be glad if she’d think of something, brother. If I stop they will all be back at their desks by Friday.” He seals it, and gives it you with both hands. “To Shu Yao,” he says. “I’ll follow you in. I have to wash up a bowl.”` },
      ],
    },
    {
      who: "shuyao",
      place: { art: "halls/shadow_hall_3", name: "The back stair, at dusk" },
      wait: "She has six hundred lamps to answer to",
      pages: [
        { by: 2, say: [
          `He takes his hat off to all six hundred. He says that he took a place that wasn’t his, and he says what for, and he doesn’t say that he meant well. Shu Yao has been holding herself like a poker. “For their *supper?*” she says. You can hear a wick tick. “This one’s father was a clerk. She used to be put to bed, and be told that he’d be in directly.” She looks at the floor. “Your ‘boo’ was a disgrace,” says Shu Yao. “This one will never mention it again.”`,
          `She did hear it. She has the resignation in her hand, and there’s dust in her hair, from the ceiling. “From *here?*” she says to Yan Luo, touching her sash. “It was really very good.” He has brought his hat, to hold. Then she gets to the bottom of the page, where he’s put the reason, and she reads that twice. “For their supper,” says Shu Yao. “This one’s father was a clerk. She used to be put to bed, and be told that he’d be in directly.” She folds the sheet away in her sleeve.`,
          `She reads all three copies. She does it with her back very straight, and you see it reach the third one, and bend. “‘Reason,’” says Shu Yao. “‘Supper.’” Yan Luo’s behind you, with a clean bowl, looking at the wall. “This one’s father was a clerk,” she tells him. “She used to be put to bed, and be told that he’d be in directly.” She puts one copy in her sleeve, and gives him one, and the third she holds to a lamp, and it goes up in a small gold puff. “That’s the file closed,” she says.`,
        ] },
        `“There’s somebody who would like it,” says Shu Yao. “She’s never asked. She doesn’t *ask*, that is how one knows.” It’s a plain little light, from the end of a row, and it has got behind her sleeve. Mrs Tao had nine sons and a ferry, and she stood at her back door every night for thirty years to call them in. She doesn’t care to frighten anybody. She would just like to know that they’ve gone home.\n\n“From *here*, Mrs Tao, darling,” says a voice. Mei Ying’s head has come in at the landing window, upside down, and she’s patting her stomach. The small light goes up nine steps, and stops, and shakes.`,
      ],
      ask: `Through the door you can hear twelve pens. “She asks what one *says*,” Shu Yao tells you. “She doesn’t much like ‘boo’.”`,
      answers: [
        { label: "“What she always said to them.”", tone: "righteous", reply: `It isn’t loud. “In,” says the stair. “*In*, the lot of you. It’s getting dark.” The pens stop. Behind the door there’s the noise of a stool, and somebody of fifty calls out “Coming, Mum!” before he can help it, and then a pause that you could spread on bread. They come out in ones and twos, with their coats on. Clerk Lan’s running. When they’ve all gone by you find that Yan Luo has got his hat on as well. “It’s only that it was very clearly put,” he says. The lamp’s as gold as an egg. Shu Yao writes a card for it. *This position is filled.*` },
        { label: "“‘Haven’t you got homes to go to?’”", tone: "neutral", reply: `She likes that. She tries it over, up there, and it comes down the stair with thirty years of ferry in it. “HAVEN’T YOU GOT *HOMES* TO GO TO?” There’s a crash of stools. They all come out at once and stick in the door. Clerk Fu’s apologising to the banister. “We were just finishing, ma’am!” Mei Ying falls off the window; one hears her go, and one hears her laughing in the flower bed. “It’s the *tone*,” says Shu Yao, with her hand at her heart. “Oh, one can’t teach that.” She has gone to write a card. *This position is filled.*` },
        { label: "“Their names. In full. Like a mother.”", tone: "demon", reply: `“LAN SU WEN,” says the stair. There’s an awful silence. “FU DA. Your *dinner’s* on the *table*.” They come out of that door like peas. She has all of the names; Shu Yao’s been whispering them up to her. That’s twelve, and the hall’s empty, and nobody moves, for the lamp has turned itself a very little toward the headsman. “YAN LUO,” it says. He’s been called by emperors. He looks at you, and at his pen; and then he picks up his hat. “Yes, ma’am,” says Yan Luo, and he goes. Shu Yao hangs a card under it. *This position is filled.*` },
      ],
    },
  ],
  mark: {
    at: "shadow_hall",
    name: "Mrs Tao’s Lantern",
    glyph: "歸",
    look: [
      `A small patched paper lantern at the turn of the back stair, on a nail of its own. It’s dark all day, and lights itself at dusk. The card beneath it says that the position is filled.`,
      { by: 3, say: [`*In*, it says. *In, the lot of you.* Nobody has ever yet answered it back.`, `*Haven’t you got homes to go to?* You can hear it as far as the pump, and people at the pump go home.`, `It does names. It does them in full. It knows yours.`] },
      { by: 1, say: [`The landing window has a splendid new latch, that doesn’t do anything.`, `There’s a cushion on the sill of the landing window. Nobody knows whose, she’d like it known.`, `On the ninth step there’s generally a bun, from a colleague.`] },
    ],
    seen: [
      { who: ["yanluo"], line: `Yan Luo’s at the bottom of the stair with his hat on, five minutes early, looking at nothing. He goes home every night now at the first call. He’s taken up supper, and is thorough about it.` },
      { who: ["hanfeng"], line: `Han Feng only came up to borrow some lamp oil. It told him to go home. “I have,” he said, looking about him, “this is it,” and then he’d to stand there for a bit and blow on his tea.` },
      { who: ["huaqian"], line: `Hua Qian’s on the beam over the landing. She’s been there since noon. When the light comes on it says something, quite low, and she drops down without a sound, and goes in to supper, and doesn’t discuss it.` },
      { who: ["meiying"], line: `A window goes up, very quietly. “And where have you *been?*” says the stair. “Out,” says Mei Ying, in a small voice, with one leg over the sill and somebody’s candlesticks in her arms.` },
      { who: ["qingcheng"], by: [3, 2], line: `It has got hold of Gu Qingcheng’s full name, with the clan, and the style, and what her grandmother called her. She came down that stair in her stockings. She’s sent it a new nail, in silver.` },
      { who: ["shuyao", "xiewuyou"], line: `Xie Wuyou has offered Shu Yao forty taels a month for the lamp. It empties a building, he says, in eleven breaths, and he’s known armies that couldn’t. She has told him that Mrs Tao isn’t looking.` },
    ],
    art: `The turn of a narrow old stone stair at dusk, worn steps, a small mended round paper lantern glowing warm gold on its own nail, a little handwritten card hanging beneath it. On the third step a washed rice bowl with two chopsticks laid perfectly parallel, and on a higher step a single steamed bun on a clean cloth. A landing window stands ajar on a violet evening sky, a cushion on its sill. Quiet, tender, faintly comic mood. No people, no readable text.`,
  },
  ends: [
    `The back stair of the Shadow Hall was found to be haunted by Yan Luo, who is alive. He stood down. The post went to a Mrs Tao, and the Sovereign advised her to say what she had always said. Everyone goes home at dusk.`,
    `The back stair of the Shadow Hall was found to be haunted by Yan Luo, who is alive. He stood down. The Sovereign gave his successor, a Mrs Tao, her line, and it cleared the building, the yard and the pump.`,
    `The back stair of the Shadow Hall was found to be haunted by Yan Luo, who is alive. He stood down. On the Sovereign’s advice the late Mrs Tao calls the clerks home by name, and on the first night she called him too.`,
  ],
  later: [
    { who: "shuyao", talk: { id: "shuyao_ti_stair", line: `Mrs Tao has asked for a second lamp, Sovereign. It isn’t for herself. The gentleman from the second row has been coming up in the evenings, to hold her oil. *She lowers her voice.* He says that it’s for the experience.`, replies: [{ say: "And what does Mrs Tao say?", back: `She has told him that he may call the cat. *A lamp somewhere turns a deep rose.* He was a colonel. This one heard him practising. “Puss,” he was saying. “Puss.” It was the gentlest thing.` }, { say: "You’ve forgiven Yan Luo, then.", back: `He comes on Thursdays, and holds the paste. He’s excellent at edges. *Quite solemnly.* This one said “boo” to him last week, through the wall, to see. He dropped the pot. They have both agreed that it was worth it.` }] } },
    { who: "meiying", talk: { id: "meiying_ti_late", line: `I’ve been *told off*, darling. By a lamp! It was barely two. I’d only got a very small candelabra. And it said, “I was worried,” and I came straight in, and I wiped my feet.`, replies: [{ say: "You could use another window.", back: `I could. *She studies her nails.* I did try the one by the kitchens. Nobody said anything at all. I stood there with my boots in my hand, feeling such a fool, and then I went round.` }, { say: "What did you do with the candelabra?", back: `She made me take it back! She waited *up!* I got in the second time at half past four, and she said, “There, now,” and went out. I’ve never been so well behaved in my life. It’s *revolting*.` }] } },
    { who: "yanluo", talk: { id: "yanluo_ti_boo", line: `Clerk Lan’s cheeks are pink. I mentioned it to her, and she wept, and I have had to look up why. *He turns his cup by the handle.* I miss the stair a little, brother. I’d begun to get the feel of it.`, replies: [{ say: "Your groan was the finest I’ve heard.", back: `You’re very good. *He’s extremely pleased.* I have been asked to do it for the players, at the harvest. Offstage. I am the Wind. Mei Ying’s been taking me through it. She says that I’m not to think about drains.` }, { say: "Do you go home when you’re called?", back: `At once. It would be discourteous. I went home so early on Tuesday that it was light, and I didn’t know what to do, so I sat on the step. *A pause.* A neighbour spoke to me. We talked about gutters.` }] } },
  ],
};

const WRONG_DATE: Tie = {
  id: "tie_wrong_date",
  title: "The Thirty-First",
  hook: "There’s a date in the workshop, in brass, that can’t have happened",
  cast: ["qingmo", "shenyi", "moqing"],
  steps: [
    {
      who: "qingmo",
      place: { art: "halls/talisman_pavilion_3", name: "The old back wall" },
      wait: "A brass plate is keeping her awake",
      pages: [
        `Qing Mo’s up on a stool, with her nose an inch from a brass plate. It’s on the old back wall of the Talisman Pavilion, the one bit of the first workshop that was still standing when they built the rest round it. It has been polished for so long that the letters have gone soft, like butter. *This Workshop Was Opened*, it says, *on the Thirty-First Day of the Second Month.*\n\n“Go on,” says Qing Mo. “Count.” You count. You use your knuckles. “Quite,” she says. “There’s never been one.”`,
        `It was the ninth of the third month. She has the deed, with the seal on it, and she has the bill for the varnish. She’s written a short history of the hall, in forty pages, and it goes to the binder on Friday; and then there’s this. “I’ve met wrong dates before. One pats them on the head. But somebody has been wrong here on *purpose*, Sect Master, in capitals, and for a hundred and forty years people have gone over it with a duster.” There’s a chisel on the stool, by her foot. She has brought it down here three nights running. “I only want a second source,” she says.`,
      ],
      ask: `“Then I’ll have it filled and cut again,” says Qing Mo. She hasn’t picked up the chisel. She’s got ink under both eyes. “Unless you’ve something to say for it?”`,
      answers: [
        { label: "“When did you last take a day off?”", tone: "righteous", reply: `“Which day?” she asks, quite seriously, and gets out her little book. It’s ruled in squares. They’re all full, right up to the first frost, in a hand that gets smaller as it goes. She turns the page for you. “There isn’t one,” says Qing Mo. “I’ve looked.” She puts it away again. “Shen Yi has a class in here at first bell, and she keeps a roll. I never knew that woman to write down a thing she hadn’t seen. Do go and ask Shen Yi. I’d go, but I’m due to be asleep.”` },
        { label: "“Perhaps it’s a joke.”", tone: "neutral", reply: `“In *brass?*” She turns round on the stool. You can see her look at the notion from below, and then from the side. “If it is,” says Qing Mo slowly, “then it’s one that nobody has got for a hundred and forty years, and I’m standing in front of it with a chisel.” She gets down. “I should want to know who told it. Shen Yi teaches in this room. She’s never made a joke in her life, so she’ll be quite impartial. Go and ask Shen Yi what she’s got for the date.”` },
        { label: "Pick up the chisel. “Shall I?”", tone: "demon", reply: `“You’ll do nothing of the kind!” She’s got it away from you, and is holding it behind her. “It’s been wrong for a hundred and forty years. That’s not a mistake any longer, it’s a *document*.” She listens to that. It appears to have been a surprise to her. “One can’t put a man right,” says Qing Mo, “until one knows whom he was being wrong for.” She gives you her shawl, for no reason, and takes it back. “Ask Shen Yi. She has her class in here, and she keeps a roll. Two sources, and then I’ll hit it.”` },
      ],
    },
    {
      who: "shenyi",
      place: { art: "halls/talisman_pavilion_4", name: "The front benches, after class" },
      wait: "She has a date too, and nine pupils",
      pages: [
        `“The twelfth of the third month,” says Shen Yi at once. She’s cleaning the slates. “When a hall is opened under Heaven, the Sword Pavilion sends a small sword, to hang over the door. It’s entered on the day that it goes up. This one had to learn the list. There are four thousand of them.” She shuts her eyes. “‘Cloudpeak, talismans. One sword, plain. The twelfth. Damp.’”\n\nYou tell her about the deed, and the ninth. “That’s true as well,” says Shen Yi, after a time. She looks at the slate as if it had bitten her.`,
        `“It’s rather serious, Sovereign. This one has given her word.” Her nine asked for a holiday. She looked it up, and there’s one permitted on the anniversary of the hall; and so she said yes, and they went running to look at the plate, to see how long they’d got to wait. “They worked it out on their fingers,” she says. “They’re quite good now at sums. It never comes.” In the front row somebody has left a very small, wet handkerchief. “The littlest one took it bravely. He told this one not to mind. He said that the blind gentleman laughs at that plate every time he goes by it, so it must be nice, anyway.”`,
      ],
      ask: `“This one couldn’t ask a plate to say what isn’t so,” says Shen Yi. She folds the handkerchief in four. “But she did promise. Would the Sovereign know what to do?”`,
      answers: [
        { label: "“Class! Which day do you want?”", tone: "demon", reply: `They’re under the windowsill. They’ve been there all the time. Nine heads come up, and you get nine days, all at once, and the smallest shouts “TODAY!” so hard that he goes down again. “It can’t be *today*,” says Shen Yi, wrung. “It isn’t any of them.” She counts them back out through the door. Then she stops, with her hand on the last one’s collar. “How would a person laugh at a plate that he can’t see?” she says. You look at each other. “He’ll be up on his ridge,” says Shen Yi. “Mo Qing. Sovereign, would you *ask* him?”` },
        { label: "“You’ll keep your word. I’ll see to it.”", tone: "righteous", reply: `She bows to you, over the slates, rather lower than there’s room for. She’s got chalk on her forehead when she comes up. “Then it’s only a question of how,” says Shen Yi, and you can see that a weight has been taken off, and set down on you. “If it was opened on the ninth, and on the twelfth, somebody must have been there to see it done twice. It would have to be a person of great age. He’d have to be a person who laughs.” She considers the plate. “Would you try Mo Qing? This one will tell them that the matter’s been sent up.”` },
        { label: "“How do you open a door twice?”", tone: "neutral", reply: `She goes and tries it. She opens the workshop door, and shuts it, and opens it, and stands there in the draught with her hand on the latch. “It’s perfectly possible,” says Shen Yi. “It depends what one thinks it’s for.” She’s taken with that. She does it once more. “One would like to know if there was a third,” she says. “And who’d *mind*. Mo Qing was about in those days. He was about in all of them. If he laughs at it then he knows something, Sovereign. Do go up and ask Mo Qing. He never tells this one anything, he only asks her how the cake was.”` },
      ],
    },
    {
      who: "moqing",
      place: { art: "halls/spirit_vein_3", name: "The star-platform, on the ridge" },
      wait: "He laughs whenever he goes past it",
      pages: [
        { by: 1, say: [
          `“You’ve been at the brass plate,” says Mo Qing, before you’re off the last step. “I could hear nine children shouting nine different days of the week. Oh, do sit down. Is it out?” He’s rubbing his hands together. He has got up the good cups, and he has put them down again in the wrong places. Seven hundred years old, and he looks like somebody who’s heard a window break, and knows whose ball it was.`,
          `“You’ve given somebody your word,” says Mo Qing, before you’re off the last step. “It makes a man walk on his heels. Whom to? Nine of them! And it’s about the plate?” He’s got both hands over his mouth. He takes them away. “Sit down, brother. Is it out?” Seven hundred years old, and he looks like somebody who’s heard a window break, and knows whose ball it was.`,
          `“Ah,” says Mo Qing, before you’re off the last step. “Somebody’s been opening and shutting the workshop door. Five times. I did wonder.” He has got up the good cups, and he puts them down again in the wrong places. “It’s the plate, isn’t it? Is it out?” Seven hundred years old, and he looks like somebody who’s heard a window break, and knows whose ball it was.`,
        ] },
        `There were three founders. Old Sun had signed for the money, on the ninth. Mistress Bai hung the sword, on the twelfth. And Fat Liu said that the place had been open since he’d drawn a charm in it, on the wet plaster, with the roof still off, on the twenty-eighth. “They were all of them right, brother. It’s fatal.” By midsummer they’d stopped eating together. They sent for an oracle. He said so, and they put him out in the rain. “So I went in the woodshed. And there was the engraver’s boy, crying on to his brass. It had to be up by morning. ‘Isn’t there a day,’ he said, ‘that wouldn’t hurt anybody?’ And I was wet, and extremely cross. I said, ‘Try one that isn’t there.’”`,
      ],
      ask: `“Some morning in every year,” says Mo Qing, “one of the three would sniff, and say, ‘I believe it’s the thirty-first.’ And they’d shut up shop, and go fishing.” He turns his face to you. “Is she very angry?”`,
      answers: [
        { label: "“She’s got a chisel.”", tone: "demon", reply: `“Has she?” He’s enchanted. “A big one?” He feels about in his sleeve, past a biscuit and a fir cone, and comes out with a scrap of brass on a loop of string, no longer than your thumb. There’s a hole in it, and two figures. *31*, it says. “He cut it to get his hand in,” says Mo Qing. “He gave it to me for my trouble. I’ve been picking my teeth with it since the last dynasty.” He puts it in your palm. “Give Qing Mo that. And stand between her and the plate, there’s a good fellow, till she’s had time to laugh.”` },
        { label: "“She’s tired. I think that she needs one.”", tone: "neutral", reply: `“One what?” says Mo Qing; and then, “Oh.” He sits quite still. He feels about in his sleeve, past a biscuit and a fir cone, and comes out with a scrap of brass on a loop of string, no longer than your thumb. *31*, it says. “That was the boy’s. He cut it to get his hand in. I’ve had it by me all this time, and I thought I was keeping a joke.” He weighs it on his palm, and tips it into yours. “It’ll have been a spare day, all along,” he says. “Take it down to Qing Mo, brother. Don’t explain it. She’ll hate that.”` },
        { label: "“Not when she’s heard who was crying.”", tone: "righteous", reply: `“You’ll tell her about the boy? People always leave him out.” He feels about in his sleeve, past a biscuit and a fir cone, and comes out with a scrap of brass on a loop of string, no longer than your thumb. *31*, it says. “He cut it to get his hand in. Tan, he was called. Little Tan. He grew up, and did all the bells for Willow Ferry, and he never put a date on one of them.” He folds your fingers over it. “There. That’s a source. She’ll like a source. Take it to Qing Mo, and tell her that I’ve been dying to be caught.”` },
      ],
    },
    {
      who: "qingmo",
      place: { art: "halls/talisman_pavilion_3", name: "The old back wall, late" },
      wait: "She’s got one source, a stool and a chisel",
      pages: [
        { by: 2, say: [
          `You stand between her and the plate, as you were told to, and you put the scrap of brass into her hand. She reads the front of it. She turns it over and reads the back, where there isn’t anything. Then you tell her the rest. By the time that you’re in the woodshed she’s sat down on the stool, and by the end of it she has her sleeve against her eyes, and her shoulders are going. “A hundred and forty years,” says Qing Mo. “With a *duster*.”`,
          `You don’t explain it. You put the scrap of brass into her hand, and she looks at it, and up at the plate. You say that you had it off Mo Qing, and that they used to go fishing. That’s all you do say. She’s a very good historian. You can watch her go down through it, a layer at a time, to the bottom; and there she stops, and gives a sort of hiccup, and has to put her sleeve against her eyes. “They all three knew,” says Qing Mo. “It was never *wrong*.”`,
          `You begin with the boy. She’d reached for her pen, out of habit, and it goes down again. “He was crying on to it?” says Qing Mo. “On the brass?” She gets back up on the stool, and puts her nose to the plate, down in the left-hand corner, where it’s always been a bit dull, and she stays there. “It says here that he was called Little Tan,” she remarks, muffled. It doesn’t. “It will by Friday,” she says. You give her the scrap of brass then, and tell her about the fishing.`,
        ] },
        `She’ll leave the plate alone. She has thrown away page thirty-nine, and written on the new one, *The date is correct.* There’s a nail in the wall underneath, where some duster used to hang. She slips the loop over it. *31.* It turns a little, and stops, in the lamplight.\n\n“It isn’t in any calendar,” says Qing Mo. “So it can’t be asked for, or booked. Nobody could say afterwards where one was.” There’s a rustle by the door. It’s Shen Yi, and behind her, on the stair, down as far as one can see, there’s a child to every step. “This one was passing,” says Shen Yi. “There would have to be a *rule*.”`,
      ],
      ask: `“Whoever has that,” says Qing Mo, “has the day.” She has linked her hands behind her, as people do near cakes. They’re all of them looking at you. “What’s the rule, Sect Master?”`,
      answers: [
        { label: "“You can’t take it. It must be given you.”", tone: "righteous", reply: `Nobody moves. Then the smallest goes across the floor, and gets up on the stool, and takes it off its nail. He looks along the row of his friends. He looks for some time. And he gets down again, and hangs it on Qing Mo. “But I’ve the binder,” she says, “on Fri...” “It’s the thirty-first, madam,” says Shen Yi. You don’t know where any of them learned to fish. They’ve got one net between eleven, and it’s a hairnet. The book’s going to be late. “What shall I tell the binder?” says Qing Mo, wet to the knees; and it sets her off all over again.` },
        { label: "“If you need it, take it. Nobody asks.”", tone: "neutral", reply: `“Nobody at all?” says Qing Mo. She’ll just see how it feels, she says. She puts the loop over her wrist. She stands there, in the middle of the floor, with nothing to do till midnight, and an expression of increasing alarm. Then she goes to the window seat, and lies down on it, in her shoes, and is asleep before Shen Yi’s got the shutter closed. The nine go out on tiptoe, holding on to one another’s belts. In the morning it’s back on its nail. By noon it’s gone again. Shen Yi’s class is empty, and there’s shouting from the river.` },
        { label: "“Fine. But you bring something back.”", tone: "demon", reply: `“Such as?” says Shen Yi, who’s got out a slate. A stone, you say. A story. A fish. Qing Mo has already found a blank book, and ruled a line in it, and she is looking at the line in a hungry sort of way. She takes the brass down. The next day the binder calls, and is told that it isn’t any day in particular. She comes in after dark, with grass on her back, and writes, and blots it. *Lay in a field. Was looked at by a cow. Resolved to do it again.* It’s much the best thing she’s written all year.` },
      ],
    },
  ],
  mark: {
    at: "talisman_pavilion",
    name: "The Thirty-First",
    glyph: "閒",
    look: [
      `A brass plate on an old wall, worn soft with dusting, with a date on it that never comes round. On a nail beneath hangs a scrap of brass on a loop of string. It says *31.* Whoever has it has the day.`,
      { by: 3, say: [`You can’t take it down for yourself. People have been seen standing near it, sighing.`, `When the nail’s empty nobody remarks on it.`, `There’s a book beside it, on a string. The entries run to a line or two, and there’s a feather in it, and a pressed fish.`] },
      { by: 2, say: [`Somebody’s scratched two small teeth on the back.`, `It’s warm, usually, from somebody’s pocket.`, `In the corner of the plate, newly cut, it says *Tan did this.*`] },
    ],
    seen: [
      { who: ["linyue", "guwen"], by: [3, 0], line: `Gu Wen comes in, looks round for witnesses, and takes the brass off its nail. He’s going to have to hang it on Lin Yue while she’s asleep. He has brought a pin, in case she tries to give it back.` },
      { who: ["qingxue"], line: `Su Qingxue has had the thirty-first. One: she sat under a tree. She’s come in to report it, and has been standing in front of the plate for some time now, looking for two.` },
      { who: ["yanfeiyan"], line: `The nail’s empty. Out on the warm bit of the wall sits Marshal Yan Feiyan, in the sun, with his boots off, and a scrap of brass round his neck, holding a turnip. He nods to you like a man abroad.` },
      { who: ["moqing"], line: `Mo Qing has come in to rub up the plate with his sleeve. He gets most of it on the wall. He listens, to see if there’s anyone about, and then he laughs, all by himself, until he has to hold on to the stool.` },
      { who: ["zhaolinyu"], line: `Zhao Linyu has turned the thing over in her white gloves, and held it to the light, and hung it up again. It’s the only object on the mountain that she can’t put a price on. She’s back for the third time today.` },
      { who: ["qingmo"], by: [3, 2], line: `Qing Mo’s reading the book on the string, with her hand over her mouth. *Slept*, says the last entry. *Woke up. Couldn’t think who I was cross with.* It isn’t signed. She’s fairly sure that it’s an Elder.` },
    ],
    art: `A small old brass plaque screwed to a weathered patch of ancient plaster wall inside a newer timber workshop, its engraved letters worn soft and almost unreadable by polishing. Beneath it on a bent nail hangs a thumb-sized scrap of brass on a loop of string, catching the lamplight. A wooden stool below with a duster and an unused chisel on it, a faint old charm drawn in the plaster, a fishing net and a wet child’s sandal by the skirting. Warm evening light. No people.`,
  },
  ends: [
    `The chronicler Qing Mo set out to correct the plate in the talisman workshop, and has let it stand. The Sovereign ruled that the thirty-first of the second month may be given, but not taken. Her history was nine days late.`,
    `The chronicler Qing Mo set out to correct the plate in the talisman workshop, and has let it stand. By the Sovereign’s ruling the thirty-first of the second month is there for whoever needs it, and nobody is asked.`,
    `The chronicler Qing Mo set out to correct the plate in the talisman workshop, and has let it stand. Whoever takes the thirty-first of the second month must bring something back. The Sovereign has been brought a fish.`,
  ],
  later: [
    { who: "qingmo", talk: { id: "qingmo_ti_date", line: `I’ve had a reader’s letter about page thirty-nine. He says that there is no thirty-first of the second month. I’ve written back to ask him how he’s been sleeping.`, replies: [{ say: "You used to be that reader.", back: `I was that reader three weeks ago. *She squares up a page that’s square already.* I enclosed a drawing of the cow. I hadn’t meant to. It got in with the footnotes, and I found that I’d no wish to take it out.` }, { say: "When’s your next one?", back: `One can’t know. That’s the horror of it. *It doesn’t look much like horror.* I woke on Tuesday, and I smelt grass, and I thought, it might very well be today. It wasn’t. But it might have been.` }] } },
    { who: "shenyi", talk: { id: "shenyi_ti_date", line: `The class has asked if there are any others, Sovereign. Days that aren’t there. This one said certainly not. *She leans across to you.* They have found six. One’s called Smonday.`, replies: [{ say: "What happens on Smonday?", back: `One has supper first, and works up to breakfast. This one has marked it as wrong. *She’s having some trouble with her mouth.* She did try it. The soup was very steadying, at that hour.` }, { say: "You kept your word to them.", back: `The littlest one told his mother so. He said, “Miss promised, and it wasn’t even possible.” *She sits very straight.* This one has had the sword-oath read over her by nine elders. She didn’t feel nearly so much taller.` }] } },
    { who: "moqing", talk: { id: "moqing_ti_date", line: `Do you know, I went by that plate this morning, and somebody else was laughing at it. I’d no idea who. I stood and laughed as well. We didn’t introduce ourselves, brother. It would’ve spoiled it.`, replies: [{ say: "You waited a long time for that.", back: `I nearly told the Fourth Emperor. I’d my mouth open. But he would have had it *corrected*. *He pats about for his cup.* One can’t tell a joke like that. One has got to leave it where they’ll trip on it.` }, { say: "Would you like the thirty-first?", back: `Me? I’m retired. It’s always the thirty-first up here. *He thinks about that for some time, with his face up.* I’d take the day after, though, if there’s one going. I’ve always wondered how they managed the washing-up.` }] } },
  ],
};

const CRACKED_KETTLE: Tie = {
  id: "tie_cracked_kettle",
  title: "Put the Kettle On",
  hook: "Yan Ming’s been sent a kettle that somebody cracked on purpose",
  cast: ["yanming", "chiyue", "guwen"],
  steps: [
    {
      who: "yanming",
      place: FORGE,
      wait: "Somebody broke it, and she wants to know why",
      pages: [
        `There’s a kettle on the big anvil, on a cushion. It’s black, and squat, and about the size of your head, and it’s got three stubby legs. It came down this morning from the end of the sky. It had a mule to itself, and nine exiles in full armour, and there’s a label. *MEND IT*, says the label. *DON’T ASK. C.Y.*\n\n“It’s thirty thousand years old!” says Yan Ming. For her it’s a whisper. The tongs are ringing on the wall. “I’ve had to put the lads up in the loft! They were BREATHING on it!”`,
        `She turns it to the light for you, with one finger. There’s a slit in the side, up near the lid, as long as your thumb. “That’s not frost, love. That’s not a drop, either. Look how STRAIGHT it is! That’s somebody with a nail, and a stone, going tap, tap, tap, till it went.” She’s got the solder ready, and the rag. She hasn’t touched it. “I could shut that in half an hour. Only somebody MEANT it. It’d be like rubbing out a name.” Overhead one of the lads coughs, and then they all do, one after another, like a gate banging. “It’s just the coal,” says Yan Ming. “They get it every winter. Gu Wen’s always on at me.”`,
      ],
      ask: `“I don’t shut a thing till I know who opened it,” she says. “And it says not to ask.” She looks at you sidelong. “It doesn’t say YOU’RE not to.”`,
      answers: [
        { label: "“Shut it. I’ll say the mule sat on it.”", tone: "demon", reply: `“On a KETTLE?” She’s off. She has to hold on to the bellows. “What, and got UP again?” But when she’s mopped her eyes she’s still got the solder in her hand, and she puts it back on the shelf. “I couldn’t, love. I’d know. I’d lie there.” She packs the thing up herself, cushion and all, in a crate of straw, and puts it in your arms as if it had been fed and might be sick. “You take it back up to Chi Yue, and you sit her down in front of it,” says Yan Ming. “And if she shouts, let her. It’s good for the chest.”` },
        { label: "“I’ll ask her. I’ll go carefully.”", tone: "righteous", reply: `“Will you? She’s ever so big.” She wipes the kettle all over with a clean bit of flannel, legs and all, though it wasn’t dirty. “It’s been kept nice, you know,” says Yan Ming. “It’s been oiled. Every year, I should think, by somebody who can’t stand the sight of it.” She packs it into a crate with a whole armful of straw. “You take it up to Chi Yue. Put it down where she can reach it. That’s what I do, with the ones who bring a thing in and won’t look at you. I go and see to the fire.”` },
        { label: "“She may have sat on it herself.”", tone: "neutral", reply: `“It’d be FLAT!” says Yan Ming; and then she looks at it, and goes quiet, for her. “It’s a little tap, though. D’you see? It’s not a big person’s. It has gone all round the houses before it got in.” She holds her great thumb beside the marks. They’re tiny. “That’s never a warlord,” she says. She packs the thing up in a crate with the cushion on top, and ties the string in a bow. “You go up and see Chi Yue. Ask her who it was that was that small.”` },
      ],
    },
    {
      who: "chiyue",
      place: { art: "realmplaces/crimson_eclipse_abyss_table", name: "The far end of the long table" },
      wait: "It says not to ask. It’s her writing",
      pages: [
        { by: 0, say: [
          `“I hear a mule sat on it,” says Chi Yue. You’d barely thought that; you certainly hadn’t said it. “That’s good. I’ll have that.” She’s looking everywhere but at the crate. You put it down on the table, and take out the straw. She sends the exiles off to count the ladders. There are four hundred, and she counts them every week, and they go. “I said DON’T ASK, boy,” says the Matriarch. You point out that you haven’t.`,
          `You put the crate down where she can reach it. Then you go and take an interest in the pie. She doesn’t say a word for so long that you’ve finished the pie. When you turn round she has got the straw out, and her chin on her fists, and she’s eye to eye with the thing. She’s sent the exiles off to count the ladders. “I said DON’T ASK, boy,” says the Matriarch. You point out that you haven’t.`,
          `You ask her who it was that was that small. It’s not a question anybody’s ever put to the terror of three heavens. She opens her mouth to roar at you, and looks at her own thumb, and closes it. “Go and count the ladders,” she tells the exiles. There are four hundred. They go. “I said DON’T ASK,” says the Matriarch, when the last of them’s out of hearing. She moves up on the bench.`,
        ] },
        `“It was my aunt’s,” says Chi Yue. “She’d a chest. All winter, every night, cough, cough, and then, ‘Yue, put the kettle on.’ And I’d to get out of the warm, boy, and go and break the ice on the butt. I was ten. So one night I thought, well. If there wasn’t a kettle.” She makes a small tapping, with one finger, on the wood. “She picked it up in the morning, and she looked at it. She never said a WORD. And that night it was, ‘Yue, put the kettle on.’ And it hissed out of the side; and she’d pull up her stool, right up against the split, with her shawl over her head, and sit there with it going in her FACE. So that I’d see.”`,
      ],
      ask: `“Two more winters I got up to that thing,” she says. “And then I needn’t.” She pushes it at you across the table. “I want it SHUT. How it was before I got at it. That’s not much to ask, is it?”`,
      answers: [
        { label: "“What did the cough sound like?”", tone: "neutral", reply: `She does it for you. She hasn’t had to think. It’s dry and high, with a catch at the top like a latch that won’t drop, and it’s so exactly somebody else’s that you look behind her. It goes on after she’d meant it to stop. “That’s it,” says Chi Yue, and drinks off what’s in your cup. “What do you want that for? You’ve a doctor, haven’t you? The gloomy one. Gu Wen.” She turns the goblet round. “Ask him, if you like. Ask him how much harm it’d have done her. A thing like that, letting all the hot out.”` },
        { label: "“You were ten. You wanted your bed.”", tone: "demon", reply: `“HA!” It’s a bark. A dog wakes up under the table. “Yes. I did. I’ve torn a hole in the sky since then, and been sorry for less of it.” She picks a straw off the lid. “I’ve told that story, you know. I tell it with a goat. The goat does it, and everybody laughs.” You wait. “You ask that long-faced doctor of yours,” says Chi Yue. “Gu Wen. Take it to him. You ask him what it does to a chest like that, when some brat’s been and let the steam out. I’d sooner know, boy. I’ve only been guessing.”` },
        { label: "“Did she ever say that she minded?”", tone: "righteous", reply: `“That’s what I’m TELLING you. She never said. She only looked, and then she’d a sort of a...” She tries to do it, whatever it was, with her mouth. It won’t come. “And next night she was at it again. ‘Yue, put the kettle on.’ In just the same voice.” She shoves the crate along to you with her elbow. “Don’t you take it to the smith. Take it to your Gu Wen, first, he knows chests. Ask him how much worse I made it. And don’t come back up here being KIND, boy. I’ll throw you off the edge.”` },
      ],
    },
    {
      who: "guwen",
      place: { art: "halls/alchemy_hall_3", name: "His consulting room" },
      wait: "He knows a chest when he hears one",
      pages: [
        { by: 1, say: [
          `You do the cough for him, as well as you can. He has stopped writing. “Again,” says Gu Wen. “With the latch.” You do it again. “Hm. Damp walls, and smoke, and goats, I shouldn’t wonder. I’ve got six of those over at the forge this minute, and nobody will let me near them.” Then he sees what’s in the crate, and he clears his whole desk with one arm to make room.`,
          `“She tells it with a goat?” says Gu Wen. He lets a while go by. “I’ve one with a ladder. We’ve all got one, Brother.” He looks into the crate; and then he clears his whole desk with one arm to make room. “Coughing,” he says. “I’ve six at the forge this minute, barking like seals, and nobody will let me near them. Hold the lamp.”`,
          `“How much worse she made it,” says Gu Wen. “She was ten, and she’s been carrying that about for thirty thousand years. And people come in here and tell me about their *knees*.” He looks into the crate; and then he clears his whole desk with one arm to make room. “I’ve six chests like it at the forge this minute, and nobody will let me near them. Hold the lamp.”`,
        ] },
        `He puts his little finger in the slit, and takes it out, and puts it in from the other side. “There are two people in this,” says Gu Wen. “There’s the outside. That’s a nail, and a temper. And then there’s this. Feel.” You reach in through the lid. On the inside there isn’t any edge. It has been filed till it’s as smooth as a lip; and it’s cut on the slant, so as to throw the steam low, and to one side. He gets up on a chair, and brings down a tin thing with a long nose. “That’s for lungs,” he says. “You sit up close, with a shawl over your head. My old master swore by it. He said that it was a new idea.”`,
      ],
      ask: `“That’d have taken her a week of nights,” says Gu Wen. “With a file. She’d have had to wait until the child was asleep.” He sets the tin one down by the black one. “I’d say that it got her two winters.”`,
      answers: [
        { label: "“You ought to tell her yourself.”", tone: "neutral", reply: `“At the end of the *sky?* I’ve got a clinic.” He walks round the desk. “I’d only say it badly. I’d say ‘bronchial’.” In the end he writes it down, on one of his labels, with a small neat drawing, and an arrow. *Broken by C.Y. Finished by her aunt. It’s the best I ever saw.* He gums it on the lid. “Take that up to Chi Yue. And you might mention, when she’s thrown whatever it is she throws, that I’ve six lads who’d give their eyes for a thing like that. The tin ones rust.”` },
        { label: "“Two winters. I’ll tell her that.”", tone: "righteous", reply: `“Tell her to put her hand in,” says Gu Wen. “Don’t say anything first. People will argue with a doctor, but I never knew anybody argue with their own finger.” He’s wrapping it in a towel off the rail. He makes a good job of it, and then he undoes it, and has one more look. “She never *told* the child,” he says. “Hm. I dare say she thought there’d be time.” He puts it in your arms. “Up to Chi Yue with it. And if she’s got no use for it after that, Brother, I’ve got six lads at the forge who have.”` },
        { label: "“She’ll break your desk.”", tone: "demon", reply: `“She’s welcome to it. The drawer sticks.” He’s bent down again with his nose in the lid, happier than you’ve seen him in a month. “Look at that angle. She’d no light, and no tools, and half a lung, and there’s not a burr on it.” He straightens up, and it takes him two goes. “You had better do it out of doors,” Gu Wen says. “Stand her somewhere with nothing behind her. And come away with the kettle, if you can. There’s six at the forge with no more breath than kittens. Now get along up to Chi Yue. Hm. Brother? Stand a bit behind her yourself.”` },
      ],
    },
    {
      who: "chiyue",
      place: { art: "realmplaces/crimson_eclipse_abyss_rim", name: "The rim, out of the wind" },
      wait: "She’s only been guessing, all this time",
      pages: [
        { by: 2, say: [
          `She reads the label. She reads it with her lips moving. Then she looks at you, and in under the lid goes that big brown square hand. You see it get there. She goes along the slit with one finger, from the bottom to the top, and she goes back, and along it again. Nothing breaks. The washing cracks on its line. “She’d have had to wait till I was asleep,” says Chi Yue.`,
          `You don’t say anything first. You tell her to put her hand in. “What for? Is it a newt?” says Chi Yue, and in under the lid goes that big brown square hand; and you see it get there. She goes along the slit with one finger, from the bottom to the top, and she goes back, and along it again. The washing cracks on its line. “She’d have had to wait till I was asleep,” she says.`,
          `There’s nothing behind her but nine thousand li of dark. You tell her to put her hand in, and in under the lid it goes, big and brown and square; and you see it get there. She goes along the slit with one finger, from the bottom to the top, and she goes back, and along it again. You’ve got your feet apart, ready. It isn’t wanted. “She’d have had to wait till I was asleep,” says Chi Yue.`,
        ] },
        `“With a FILE,” she says. “She’d have had to cough in a pillow.” She sits down on the edge of the world with the thing in her lap. “All that time! With her shawl on! I thought that she was doing it AT me, boy! And she was just... It was *nice*. She was having a nice sit.” There’s a noise coming, and you can’t tell yet which kind it’s going to be, and nor can she. “She might have SAID! ‘Yue, that’s a good hole.’ She’d only to say! The old COW!” It’s laughing, mostly. It goes out over the rim, and it’s some time before you hear the end of it. Then she wipes her nose on her wrist, and she fills the kettle, and puts it on.`,
      ],
      ask: `It hisses. The steam comes out low, on the slant, right where a face would be. “Well, it’s no use to ME,” says Chi Yue, thickly, from inside it. “I’ve a chest like a barn. Who’s got a cough?”`,
      answers: [
        { label: "“Six lads, in a loft, over a forge.”", tone: "righteous", reply: `“SIX?” She has the lid off, and the water out over the edge, before you’ve told her where. “And that great soft girl’s got them up there breathing coal, and she’s sent my kettle BACK?” She ties it up in her own shawl, the red one, with a knot like a fist. “You run down with that to Yan Ming. You tell her, she’s not to mend it. If anybody mends it I’ll have their ears. The stool goes on the split side. And somebody’s got to get up and see to it, in the night, boy. It doesn’t do it by itself.”` },
        { label: "“Stay there. Put your shawl over.”", tone: "demon", reply: `She looks at you through the steam. You think that you’re going off the edge. Then the shawl comes up, and there’s only a red heap, breathing. You sit down by it. “It IS nice,” says the heap, at last. When she’s put her hair back she empties the thing, and does it up in the shawl for you. “Yan Ming’s got lads,” she says. “I heard them down the chimney when I was past there. Barking. You give Yan Ming that, and tell her that if she mends it I’ll come and break it again. I know where the nail goes.”` },
        { label: "“Gu Wen wants it. He’s being shy.”", tone: "neutral", reply: `“That doctor?” She considers him. “He’s got a kind sort of nose. Who for?” You tell her, the forge, and six of them; and she’s tipped the water out over the edge before you get to the coal. “It’s to stop at the FORGE, then. Not on some shelf, with a ticket on.” She does it up for you in her own shawl, the red one. “You take it straight to Yan Ming. The stool goes on the split side. And she’s to leave it alone. Tell her it’s been mended.”` },
      ],
    },
    {
      who: "yanming",
      place: FORGE_LATE,
      wait: "There’s coughing in the loft again",
      pages: [
        `It’s past last bell, and there’s snow against the doors. Yan Ming has made a hook for it, by the hearth. It hisses out of its side like a goose. Round the split side there’s a horse blanket with twelve boots sticking out from under it, and Gu Wen’s going along on his knees, with his ear to the blanket, saying “Hm.” Nobody has asked him to leave. “In,” he says. “And out. Fan, that’s not breathing, that’s giggling.”\n\nBy the coal hole, on an upturned bucket, sits a very large woman in a hat. She was only passing, she says. She’s come to see that it’s hung straight.`,
        `It goes on a good while. The barking gets further apart. One pair of boots has gone slack, and then another. Yan Ming’s back at the small anvil, on tiptoe, doing something with a rivet, and the hissing drops, and spits. She doesn’t turn round. She isn’t thinking about it at all. “Put the kettle on again, someone,” says Yan Ming.\n\nAnd Chi Yue’s up. She’s got it off its hook, and she’s halfway across the yard to the pump with it, in the snow, before anyone else has moved a foot. You hear the ice go. You see Gu Wen look at the empty bucket, and then very carefully look at his notes.`,
      ],
      ask: `“I always put a bit of writing on what goes out of here,” Yan Ming says in your ear. She has the punch in her hand, and a plate for the hook. “Only I’ve not DONE anything. What do I put?”`,
      answers: [
        { label: "“‘Yue, put the kettle on.’”", tone: "demon", reply: `She cuts it nice and deep. She’s just blowing off the filings when the door bangs, and in comes Chi Yue with snow all over the hat, and hangs the kettle up, and sees the plate. You feel Yan Ming take hold of your sleeve. The Matriarch reads it. She puts one thumb on her own name. “That’s not how you spell it,” she says, very gruff. It is. She gets down on the floor with her back to the hearth, by the twelve boots, on the split side. “Well, budge UP,” says Chi Yue to the blanket. “Who’s got the pie?”` },
        { label: "“Two marks. A nail and a file.”", tone: "righteous", reply: `Yan Ming looks at you. Then she sniffs, enormously, and bends down to it. They’re very small. One’s got a head and a point, and the other’s got a grain on it, that you can feel with your nail. When Chi Yue comes stamping back in with the snow on her hat, she hangs the kettle up, and she sees them, and nobody breathes. “That’s me,” she says to Gu Wen, pointing. “And that’s her.” “So I’d gathered,” says Gu Wen. He moves his notes off the end of the bench. She sits there until it’s light. She’s up to the pump four times.` },
        { label: "“‘Not mended. By request.’”", tone: "neutral", reply: `“HA!” It wakes all six. “Oh, I LIKE that! I’ll have that over the DOOR!” She does it in her best lettering, with a line round it, and the lads crawl out from under their blanket to hold the lamp. Chi Yue comes in out of the snow with the kettle, and hangs it up, and reads it through. “Quite right,” she says. She takes the horse blanket off the floor, and gives it a shake, and holds it open. “Back under, you horrible babies,” says the terror of three heavens. “Nobody said that you could stop. In. And OUT.”` },
      ],
    },
  ],
  mark: {
    at: "artifact_forge",
    name: "The Kettle That Leaks",
    glyph: "壺",
    look: [
      `A squat black iron kettle on a hook by the forge hearth, older than any house in the province. There’s a slit in its side. The steam comes out of that, low and on the slant, just where your face would be if you’d a stool.`,
      { by: 4, say: [`*Yue, put the kettle on*, says the plate on the hook. Everyone who reads it does.`, `On the hook there are two small marks, a nail and a file.`, `*Not mended*, says the plate on the hook. *By request.*`] },
      { by: 3, say: [`It came down in a red shawl, and the shawl’s still there, on a peg, for whoever has the cough.`, `The red shawl goes with it. If there’s a heap under there, you leave it alone.`, `There’s a red shawl, on a peg, for whoever has the cough. It isn’t on a shelf, and there’s no ticket on it.`] },
    ],
    seen: [
      { who: ["mingyue"], line: `There’s a red heap on the stool. It’s Ming Yue, who sings tonight, and has lost the top half of her voice. “In,” says a small smith sternly, with a pair of tongs, “and out.” She’s doing it in thirds.` },
      { who: ["chiyue"], line: `It’s the coldest night of the month. Somebody’s been in, very late, through the coal hole, and filled the kettle, and banked up the fire. There’s a walnut on each of the lads’ pillows, and one enormous wet footprint.` },
      { who: ["sutang"], line: `Su Tang has come over from the kitchen to have a proper look. She says that a kettle with a hole in it’s no more use than a hen with a hat. She’s had her face in the steam for a quarter of an hour.` },
      { who: ["guwen"], line: `Gu Wen has come about the lads’ chests. He looks at six tongues. Then he looks round, and draws up the stool, and there’s a long grey sigh from under the shawl. He’s been told off by Little Deng for not doing it sooner.` },
      { who: ["yanfeiyan"], by: [4, 0], line: `Marshal Yan Feiyan reads the plate, and looks over his shoulder to see who’s being spoken to. Then he takes off his gloves, and carries the kettle out to the pump. He supposes that it’s a standing order.` },
    ],
    art: `A very ancient squat black iron kettle with three stubby legs hanging from a forged hook beside a glowing blacksmith’s hearth at night, a thin straight slit in its side near the lid from which a soft plume of white steam pours out low and sideways, lit orange by the coals. In front of the steam stands a low empty three-legged stool with a big red wool shawl thrown over it; a small brass plate on the hook, tongs on the wall, snow at the bottom of the door. No people.`,
  },
  ends: [
    `Matriarch Chi Yue sent down a kettle to be mended, that she had cracked with a nail when she was ten. Gu Wen found that her aunt had finished the job with a file. The Sovereign gave Yan Ming the words for its hook.`,
    `Matriarch Chi Yue sent down a kettle to be mended, that she had cracked with a nail when she was ten. Gu Wen found that her aunt had finished the job with a file. It bears both their marks, as the Sovereign advised.`,
    `Matriarch Chi Yue sent down a kettle to be mended, that she had cracked with a nail when she was ten. It hangs in the forge as it was, for whoever has a cough. The Sovereign’s ruling reads, “Not mended. By request.”`,
  ],
  later: [
    { who: "yanming", talk: { id: "yanming_ti_kettle", line: `They’ve stopped coughing, love! All six! I couldn’t sleep, it was that quiet! I went up the ladder three times to see if they were BREATHING! *She has gone pink.* Gu Wen’s being unbearable about it.`, replies: [{ say: "You’ll let him near them now?", back: `He comes Tuesdays! He’s got them in a row, going “Ahh”. He told me that I wanted looking at as well, and I said, “I’m strong as an OX,” and he said, “I’ve treated oxen.” I’m under that shawl at nine o’clock!` }, { say: "Is it hard, not mending it?", back: `It’s KILLING me! I sit there, and it hisses at me! *She’s got a hand on her solder tin, through her apron.* And then I put my finger in, and I feel that bit of filing. Well. She’d have got a job here, would that aunt.` }] } },
    { who: "chiyue", talk: { id: "chiyue_ti_kettle", line: `I’ve remembered what she did, boy. With her mouth. When she looked at that kettle. *She does it for you. The corner goes in, and it stays in, like somebody holding a pin.* She was trying not to LAUGH.`, replies: [{ say: "She knew it was you.", back: `There were two of us in the house, and a goat! *She pours, and most of it’s in the cup.* I expect that she thought, well, she’s got a good straight eye. I’ve been scowling at that old woman since before there were SPOONS.` }, { say: "Do you still tell it with a goat?", back: `I told it straight, on Thursday. The whole table. And do you know, they’ve all of them got a kettle? Marshal Tu’s was a ladder. We were up till four. *She glares at you.* I was NOT crying. It was the soup.` }] } },
    { who: "guwen", talk: { id: "guwen_ti_kettle", line: `I’ve written it up. A page and a half. ‘On the Side-Vented Kettle, and Its True Inventor.’ I’d no name for her, so I sent up to ask. *He’s looking at a very dirty scrap of paper.* She was called Plum.`, replies: [{ say: "That’ll please Chi Yue.", back: `She’s written back to say that I’ve spelled ‘aunt’ wrong. I haven’t. *He puts the scrap into his breast pocket, quite carefully.* There’s a ring on it, from a wine cup. And something else has dripped on it. I didn’t analyse that.` }, { say: "You were kind to her, Brother.", back: `I was accurate. It comes out looking the same, now and then. *He is busy with the lid of the pot.* I had a look down six throats this morning, clean as whistles. I’d a good mind to go and lie down.` }] } },
  ],
};

const LONG_LETTER: Tie = {
  id: "tie_long_letter",
  title: "Four Inches of Letter",
  hook: "Ling Xiao has been not opening a letter for nearly ten years",
  cast: ["lingxiao", "huaqing", "linyue"],
  steps: [
    {
      who: "lingxiao",
      place: { art: "halls/martial_arena_3", name: "His quarters, by the Arena" },
      wait: "He would like to apply for an extension",
      pages: [
        `“I’d value your view on a regulation,” says Ling Xiao. It’s a printed form, with a cloud on it in silver, and he’s holding it by the edges. *It has come to the notice of the Office of Posts*, it says, *that an item addressed to Ling Xiao, Marshal (ret.), remains unopened after nine years and eleven months.* You read on. At ten years a letter that nobody’s read goes up to the Cloud Throne, and it’s burnt there, with regrets. “They’re very civil about it,” says Ling Xiao. “It’s the end of this month.”`,
        `It’s got the seal of the Ninth Legion on it. It’s four inches thick. It came in the week after he’d handed back his baton, and the Ninth were the ones who had been with him on the last day. “They’d have had something to say, brother. There were four thousand of them. They’d every right.” Forty-one of his old men write to him now. They send him marrows. There’s not one that has ever mentioned it. “They wouldn’t. They’re waiting to see if I do.” He has had it under a bed leg. He’s pressed a fern in it. Last spring he gave it to Lin Yue, to keep somewhere dry, and he’d slept better with it out of the building.`,
      ],
      ask: `“I don’t say that I’ll read it,” says Ling Xiao. “I know what’s in it. I only shouldn’t care to have it burnt.” He gives you the form. “Would you put it to Her Majesty?”`,
      answers: [
        { label: "“What do you think it says?”", tone: "righteous", reply: `He tells you. He does it with his eyes on the wall, in numbered paragraphs, and he doesn’t once look for a word. There are eleven paragraphs. You see that he’s read that letter every night for ten years, and there’s never been anything in his hand. “That’s the gist,” says Ling Xiao. He pours you some tea. It’s the colour of a saddle. “I may have the order wrong. Hua Qing wrote the act herself, they say, when she’d been a year on the throne. She’ll know if there’s a way round it. I never have found one.”` },
        { label: "“Four inches? That’s not cross. That’s thorough.”", tone: "neutral", reply: `“They were a thorough legion,” he says. He seems to be weighing it in the air, with one palm. “I did think that, once. I’ve seen a good many complaints, brother. One page is anger. Two’s a lawyer.” He gets up, and straightens a picture. “I don’t know what four inches is.” There’s a silence, with some recruits in it, a long way off, running. “You had better see Hua Qing,” says Ling Xiao, “before I begin to wonder. I’ve been quite steady up to now.”` },
        { label: "“She can’t have it. I’ll tell her so.”", tone: "demon", reply: `“To her *face?*” says Ling Xiao. “She stopped the wind once, to hear a page cough.” But he’s looking a good deal better. He walks with you as far as the end of the yard, with his hands behind him. “I faced her across a river, when I was a young man,” he says. “We’d nine legions, and a hill. She sent over to ask whether we had enough soup.” He clears his throat. “We hadn’t. I’ve never known what to make of it. Be polite to Hua Qing, brother. And if she offers you a bun, keep your hand on it.”` },
      ],
    },
    {
      who: "huaqing",
      place: { art: "realmplaces/immortal_citadel_oath_vault", name: "The Room of Dead Letters" },
      wait: "It is her law, and she was very young",
      pages: [
        `“The law is quite clear,” says Hua Qing. “I was twenty-two.” She’s sitting on a library ladder among the shelves, with a smear of ash on her sleeve and a stamp in her hand that says REGRETS. In her first year on the throne she had found that when a minister did not care for a petition he simply did not open it. So she gave them ten years, and then she would come and ask. “I meant to frighten them, villain, and I did. They have burnt everything at nine years ever since.” She looks at the stamp. “I have often thought that I should have asked somebody older.”`,
        `There’s one letter on the end of the lowest shelf, by itself, where the light comes. It’s thin. It is addressed in a large, slow hand to *Second Helping*. She’s taking such care not to look at it that you do. “That is my brother’s,” says the Empress. “It was his last. It came up to me with his boots. I have signed the extension for it two hundred and ninety-three times.” She moves it a quarter of an inch, out of the sun. “I know perfectly well what is in it. He will say that the buns were stale. But there is always one left, you see, for as long as I do not.”`,
      ],
      ask: `“So I cannot very well be severe with a Marshal,” says Hua Qing. She turns up the act. “There is a second clause. *Another may open it for him, and shall then tell him whether to sit down.* No one has ever used it.”`,
      answers: [
        { label: "“Lin Yue has it. She’d be right.”", tone: "righteous", reply: `“The healer? With the hands?” She writes it on the form, and you see her go back and make the letters rounder. “Does she do it well? Telling people?” She says her name first, you say, and asks for theirs. The pen stops. “That is not in the clause,” says Hua Qing. “It should be.” She puts it in. It is now the law of the Upper Heavens. “Take this to Lin Yue. And, villain. If it should go well.” She has her back to you, and she’s straightening a shelf that’s straight. “I should be interested to hear how it was done.”` },
        { label: "“Anyone with a knife. It’s wax.”", tone: "demon", reply: `“Is it?” says Hua Qing. She’s so struck that she comes down two rungs. “I have been thinking of it as a wall.” She regards you for some time, as one might a man who has walked in through a painted door. Then she fills up the form. *By any person, with a knife.* She signs it, and there’s a flourish on it that you’d swear she hasn’t used since she was a girl. “You said that a healer has the thing? Then go to Lin Yue. They have small knives.” As you’re leaving you look back. She’s got one finger on the thin letter, just where the wax is.` },
        { label: "“I’ll open it. Lin Yue’s got it.”", tone: "neutral", reply: `“You?” She considers it. “You would tell him to sit down whatever it said. You have a cushion sort of face.” But she fills in your name, and hers, and after some thought she adds Lin Yue’s. “There should be two. One to read, and one to look at the ceiling.” She sands the ink, and blows on it. “I had that clause ready for him,” says the Empress. “For my brother. I had thought that some day I might be busy, and that he would need someone to read mine.” She gives you the form. “Go along to Lin Yue, villain. Do not run on my stairs.”` },
      ],
    },
    {
      who: "linyue",
      place: { art: "halls/herb_terrace_3", name: "The drying shed, herb terrace" },
      wait: "She’s got it. She’s been meaning to say",
      pages: [
        `“I haven’t READ it!” says Lin Yue. You haven’t said good morning. She’s in front of the big warm cupboard, with both her arms spread out across the doors. “It was an ACCIDENT!” She’d put it on the top shelf, where it’s dry. And on Tuesday she’d boiled forty yards of bandage underneath, with the lid off, and gone to see about somebody’s toe. “And when I came back it was like SOUP in there, Senior Brother, and it had come undone! All by itself! It sort of SIGHED!” She stands aside. There it is, on a clean towel. It’s four inches thick, and a bit wavy, and the seal of the Ninth is sitting up on the flap by one edge like a lily pad.`,
        { by: 1, say: [
          `You show her the form. She finds her own name on it, and an Empress’s, and sits down on the bandages. “She’s asked for ME?” says Lin Yue. “But I’ve already... Does she know about the soup?” She reads the clause, with her finger under it, twice. “Whether to sit down,” she says. “Oh, that’s good. That’s just what you want to know.” She’s stopped wringing her apron. Then she looks round, and comes up close. “I did see one word,” she whispers. “When I picked it up. I’d my eyes shut, but not very. It said ‘blankets’.”`,
          `You show her the form. *By any person, with a knife.* “With a KNIFE?” She’s terribly shocked. “I’d never have! I wouldn’t use a knife on a letter, it might have somebody in it!” And then you see it dawn. “So it’s all right that it’s open? It’s allowed? I’ve been going round the long way so as not to meet him! I hid in a WELL, Senior Brother!” She lets go of her apron. Then she looks round, and comes up close. “I did see one word,” she whispers. “When I picked it up. I’d my eyes shut, but not very. It said ‘blankets’.”`,
          `You show her the form. She finds your name, and an Empress’s, and then right at the bottom, *Lin Yue (ceiling)*. “I can do that!” she says. “I’m good at ceilings! I do them for the boils!” It has so plainly taken a stone off her that she kisses the Office of Posts, on its cloud. “I’ve not slept since Tuesday. I kept on thinking that he’d come in and ask for it.” Then she looks round, and comes up close. “I did see one word,” she whispers. “When I picked it up. I’d my eyes shut, but not very. It said ‘blankets’.”`,
        ] },
      ],
      ask: `She has put it into your lap, and taken a good hold of your sleeve. “Well, somebody’s got to know whether he’s to sit down,” says Lin Yue. “How do we do it?”`,
      answers: [
        { label: "“You read. I’ll sit by you.”", tone: "righteous", reply: `She tells it her name first. Then she turns back the flap. You watch her instead. She gets to the foot of the first page, and her hand goes up over her mouth, and stays there. She turns over. She makes a small noise. She goes on turning over, faster, and there’s a tear going down beside her nose, and she’s smiling so hard that it has to go round. “Oh, Senior Brother,” says Lin Yue. “Oh, the poor LAMBS.” She squares the pages up on her knee. “You go to Ling Xiao. You tell him to sit down. Say that it’s all right, but he’s to sit DOWN.”` },
        { label: "“Only the end. Who signed it?”", tone: "neutral", reply: `You turn up the last sheet. It’s all names, in every sort of hand, and where there wasn’t a hand there’s a thumb. The sheet in front is names too, and so’s the next. “That’s nearly the whole FOUR INCHES,” breathes Lin Yue. Beside each name there’s something, a word, or a line. She has begun to read the words. She stops, and shuts it up, and puts both hands flat on the top. “No,” she says. “That’s his. He’s got to have that first.” Her eyes are swimming. “Go to Ling Xiao. Tell him to sit down, and take his boots off, and have you got a handkerchief?”` },
        { label: "“Read it out. Every word.”", tone: "demon", reply: `“I will NOT!” says Lin Yue. “It’s HIS!” But she’ll look, she says, just to see where it hurts. She holds up the first page between the two of you, and reads a line, and then she reads another, and what comes out of her is a sort of shriek. She has sat on it. She’s sitting on the letter. “You’re not to see!” she cries. “He must have it fresh!” She’s laughing, and she’s got no handkerchief, and she’s using the bandages. “You go and tell Ling Xiao he’s to sit down. In something with ARMS. And tell him I’m bringing it myself, and there’ll be cake.”` },
      ],
    },
    {
      who: "lingxiao",
      place: { art: "halls/martial_arena_3", name: "His quarters, the chair by the stove" },
      wait: "He’s to sit down, and he won’t",
      pages: [
        { by: 2, say: [
          `“Sit down,” you tell him. He doesn’t go white. He only does up his top button. Then he goes to the chair by the stove, and sits, with his back quite straight and his hands on his knees, as he must have sat for a good many things. “She says that it’s all right,” you say. “They always say that,” says Ling Xiao gently. Lin Yue has come in behind you, with the thing in both her arms. She tells him her name. He knows it, but he tells her his.`,
          `You tell him about the boots. He looks at you. Nobody’s ever had to take his boots off for a court martial, and you can see that it has thrown him out. He puts them side by side on the hearth. He sits down, with his back quite straight, in his socks, and one of them has got a toe through. Lin Yue has come in behind you, with the thing in both her arms. She tells him her name. He knows it, but he tells her his.`,
          `“With arms,” you tell him. He looks round his quarters, and there’s the one chair that has them, and he goes to it like a man who’s been asked to mount a scaffold and finds that it’s been upholstered. Lin Yue has come in behind you. There’s the letter, and on top of the letter there’s a cake. “Is it a *kind* of a cake?” says Ling Xiao, low, to you. “Or is it the other kind?” It’s plum. She tells him her name. He knows it, but he tells her his.`,
        ] },
        `*Sir*, it says. *We have to report that on disbanding the Ninth did not return its blankets.* It’s all four thousand and eleven of them. They’d each of them kept his. They hadn’t liked to say so, as he’d seemed to have a good deal on his mind. *Would you kindly let us know if you want them back.* Then come the names, and by each one, what it’s doing now. *On the baby. On the mare, she feels the cold. Cut down for a coat. Round my mother.* He turns over. *Still warm, sir. Still warm.*\n\nIt gets dark. You light the lamp. He’s been on the same page for some time. “They’ve been waiting,” says Ling Xiao. “All these years. Brother, they’ve been waiting to hear.”`,
      ],
      ask: `He’s got the pen in his hand. Then he looks at the form, and the second clause. “There’ll be others,” he says. “With something in a drawer. There ought to be a box for it. Where would one put that?”`,
      answers: [
        { label: "“In the shed. Lin Yue’s got the steam.”", tone: "righteous", reply: `“I’d do them on a WEDNESDAY,” says Lin Yue at once. “With the lid off.” He builds it that night, since he won’t sleep, and lines it with the bit of grey wool that he has had on his own bed for a hundred and fifty years. It turns out that he’d never given his back either. Then he writes to the Ninth. *Keep them. L.X.* He looks at that. It’s a line and a half, with the date. He dips the pen again. *Is everybody warm enough?* he puts. He’s still writing when it’s light. It’s gone to three inches.` },
        { label: "“At the gate, where the post comes in.”", tone: "neutral", reply: `“Before they’ve had time to put it in the drawer,” says Ling Xiao. “Yes. That’s sound.” He goes down there himself in the dark, in his socks, with a hammer. It’s a plain box with a slot, and it’s lined with grey wool. “I seem to have kept mine as well,” he says. Then he writes to the Ninth. *Keep them. L.X.* He looks at that. Lin Yue looks at it, over his shoulder, and coughs. *Is everybody warm enough?* he adds. He’d thought of leaving it there. By the morning he’s on the ninth page, and he’s asking after a mare.` },
        { label: "“By my own door. They can wake me.”", tone: "demon", reply: `“You’d read them?” says Ling Xiao. “At any hour?” You say that you’ve been told you have the face for it. He looks into it, and doesn’t seem to disagree. So it goes by the door of the Abode, with a slot, and a lining; and the lining’s grey, with a number on it. So he’d kept his, too. Then he writes to the Ninth. *Keep them. L.X.* He puts the pen down. He picks it up. *I have mine*, writes Ling Xiao. *It is on the box. Is everybody warm enough?* Lin Yue has gone to stand in the passage. You can hear her, all the same.` },
      ],
    },
  ],
  mark: {
    at: ["herb_terrace", "grand_gate", "abode"],
    name: "The Second Clause",
    glyph: "函",
    look: [
      `A plain wooden box with a slot, lined with grey army blanket. You put in the letter that you can’t open. Somebody else reads it first, and comes and tells you whether to sit down.`,
      { by: 3, say: [`It lives over the bandage copper. Things come out a little wavy.`, `It’s nailed up beside the post bag, at the height of a person who’d been going to walk past.`, `It’s by your own door. There’s a lamp over it, and a stool, for whoever’s made up their mind.`] },
      { by: 1, say: [`The act’s pasted inside the lid. *One shall first say one’s name*, it says, in rather rounder letters.`, `The act’s pasted inside the lid, and a small knife hangs beside it, for show. It’s only wax.`, `The act’s pasted inside the lid. There must be two, it says: *one to read, and one to look at the ceiling.*`] },
    ],
    seen: [
      { who: ["huaqing"], line: `There’s a thin one in the box tonight, for *Second Helping*. It has been put in, and taken out, and put in again, by a lady in a plain grey cloak. She’s sitting on the wall now, with her hands in her sleeves, and she isn’t looking.` },
      { who: ["xiewuyou"], line: `Xie Wuyou does Tuesdays. He has read other people’s letters for thirty years, and nobody’s ever thanked him for it before. “It’s only from the tailor,” he’s telling a grey-faced steward. “You may stand, or sit, or dance.”` },
      { who: ["baizhan", "zhaolinyu"], line: `Bai Zhan has brought one, unopened, with a bit of green ribbon round it. He knows who it’s from. He can read it, he’d just like to be told first if it’s got a joke in. Zhao Linyu has gone and hidden behind the wall.` },
      { who: ["linyue"], by: [3, 0], line: `“Sit down,” says Lin Yue, in the doorway of the drying shed, to a very large porter. “It’s a GIRL! It’s eight pounds! It was three weeks ago!” He sits. There isn’t anything under him, but he doesn’t seem to notice.` },
      { who: ["yanfeiyan"], line: `Marshal Yan Feiyan looks at the ceiling for people, by appointment. He’s very good at it. He looks at it now while a young sentry blows his nose, and remarks that there’s a crack up there the shape of a goose.` },
    ],
    art: `A plain sturdy wooden letter box with a wide slot and its lid propped open, lined with worn grey army blanket stitched with a faded number. Inside, a thick bundle of wavy, steam-crinkled pages tied with tape, a round seal of red wax standing loose on its flap, and one thin old letter beside it on its own. On the ledge next to it a lit lamp, a folded clean handkerchief and a slice of plum cake on a saucer; a low stool in front. Soft evening light. No people, no readable text.`,
  },
  ends: [
    `Ling Xiao was brought to open the letter of the Ninth Legion, after nearly ten years. It concerned blankets. He has let them keep them. A box for such letters stands in the drying shed, by the Sovereign’s wish and the Empress’s second clause.`,
    `Ling Xiao was brought to open the letter of the Ninth Legion, after nearly ten years. It concerned blankets. He has let them keep them. The Sovereign had a box put up at the gate, for anything that one would rather somebody else read first.`,
    `Ling Xiao was brought to open the letter of the Ninth Legion, after nearly ten years. It concerned blankets. He has let them keep them. There’s a box by the Sovereign’s own door now, and the Sovereign has been woken for a tailor’s bill.`,
  ],
  later: [
    { who: "lingxiao", talk: { id: "lingxiao_ti_letter", line: `I’ve had replies, brother. Eleven sacks. One of them only says, ‘Thank you, sir, I have been hiding it from my wife.’ *He gets the first page straight on the table, and it won’t lie flat.* I’m on the letter D.`, replies: [{ say: "What about the eleven paragraphs?", back: `I’d still stand by nine of them. I looked for them, you know. All the way through. *He puts a counter down, and moves it.* What there was in the place where I’d expected paragraph four was a recipe for liniment.` }, { say: "Is everybody warm enough?", back: `All but two. I’ve sent mine to the one. It was a wrench. *He clears his throat.* The other’s a man called Gao. He’s ninety, and he says that he’s always been cold, it’s nobody’s fault, and would I like a marrow.` }] } },
    { who: "huaqing", talk: { id: "huaqing_ti_letter", line: `I was told to sit down, villain. By a girl with bandages on her arm. She told me her name first. *She regards the board without seeing it.* He did say that the buns were stale. It was on the first page.`, replies: [{ say: "There was a second page?", back: `There was a bun. He had drawn round one, and cut it out. ‘So that there is always one left.’ *Her voice is perfectly even, and she has hold of your sleeve.* He had known that I would wait. He was never the slow one at all.` }, { say: "Do you wish that you’d waited?", back: `I thought that I should. I had meant to have it for ever. *She sets one biscuit, with great care, in the middle of the plate.* But he had asked me a question in it. It is about a mulberry tree. I am going to go and see.` }] } },
    { who: "linyue", talk: { id: "linyue_ti_letter", line: `I had nine on Wednesday! Two of them were bills, and one was a proposal, and I had to tell him to sit down, and then I’d to tell him to stand UP again. *She fans herself with a tile.* I cried at the bills as well.`, replies: [{ say: "Do you ever tell them wrong?", back: `I told a man to have his supper first, and it was only his sister’s address. But he said it was the nicest supper he’d had in months. *She thinks.* I think that I may say that to everyone.` }, { say: "Did you ever get out of that well?", back: `I’d forgotten the well! I was down there for an hour, Senior Brother! And Ling Xiao looked over the edge, and I said, “I’m doing the moss,” and he said, “Very good, carry on,” and he sent me down a LAMP.` }] } },
  ],
};

const TRUE_MASK: Tie = {
  id: "tie_true_mask",
  title: "Second Prize",
  hook: "Ye Mo went as herself, and she came second",
  cast: ["yemo", "xiuyin", "meiying"],
  steps: [
    {
      who: "yemo",
      place: { art: "realmplaces/velvet_abyss_citadel_lanterns", name: "The Street of Lanterns, shutters down" },
      wait: "She wants a thing that’s just what it looks like",
      pages: [
        `The Empress of the Velvet Abyss is lying on a heap of masks at the back of a shut stall, with a small silver cup standing on her front. “Read it,” says Ye Mo. *Masked Night*, it says. *Second Prize. A Likeness of the Empress. Good effort.* She waits until you’ve got to the end.\n\n“I went as MYSELF, villain. There wasn’t a hair of glamour on me. I’d washed my FACE. It’s the first time in eight hundred years.” You ask who came first. “A pork butcher,” says Ye Mo. “In a wig. They told me that he’d caught the eyes.”`,
        `“It isn’t the cup. I’ve sent the judges a ham. It’s that I was standing there in my own face, and they all clapped, and came up to have a look, and said, how is it done? And I couldn’t take it OFF.” There’s the last night of it still to come, at the full moon. She wants a mask that’s exactly what it looks like. It’s to have no trick in it. She can’t make one, since anything she looks at for long turns into something better. But there are two people whom she’d trust to judge it. “One draws doors where there aren’t any,” says Ye Mo, “and the other one’s a fox. It’s no good asking the honest, darling. You want a *liar*. They know where the join goes.”`,
      ],
      ask: `“Xiu Yin’s to do me first. I’m sitting for her this afternoon,” says the Empress. She has put the cup on her head, to see if it’s any better there. “What shall I tell her that I want?”`,
      answers: [
        { label: "“Your face, when you’re not using it.”", tone: "righteous", reply: `The cup slides off. “Have I got one?” says Ye Mo. She feels about for it, along the jaw, with a gilded nail, as you’d feel for a light in somebody else’s house. “It’d be in there, I suppose. It must go somewhere, when I’m asleep.” She’s rather quiet, getting up. There’s a paper nose stuck to her elbow. “I’ll sit perfectly still for her,” she says. “I’ll think about drains. You go along to the Tower this evening, villain, and see what Xiu Yin’s got. If it’s awful, tell me it was the light.”` },
        { label: "“Something that’d come in third.”", tone: "neutral", reply: `“THIRD,” says Ye Mo, with longing. She sits up. “Do you know, I’ve never been third at anything? There’s generally a massacre.” She’s started picking masks up off the heap, and trying them, and throwing them over her shoulder: a bride, a tax farmer, somebody’s aunt. All of them look marvellous on her. She glares at the last one. “You see? I can’t even be a TURNIP.” She holds out a hand to be pulled up. “Go to Xiu Yin when I’ve done sitting. She draws what’s there, if she isn’t being paid not to. Ask her what she got.”` },
        { label: "“Nothing. Sit there, and don’t help.”", tone: "demon", reply: `“I always help,” says Ye Mo. “It’s my best quality.” But she shuts her mouth, and folds her hands, and has a try at it there and then, on the heap. She does nothing at all while you could count to nine. In that time she’s been bored, and cruel, and rather touching, and has given you a profile. “That was me not helping!” she says. “Wasn’t it? What did I do?” You tell her. She’s appalled. “Go round to Xiu Yin when she’s had me for the afternoon,” says the Empress. “Take her something to eat. She’ll be a rag.”` },
      ],
    },
    {
      who: "xiuyin",
      place: { art: "halls/scripture_tower_3", name: "Her corner of the Tower" },
      wait: "She has drawn that face eleven times",
      pages: [
        `There are eleven of them, pinned along the shelf in a row. They’re very good. There’s an Empress who’s bored, and one who’d have you beheaded, and one being extremely gracious about a cushion. “They’re all accurate,” says Xiu Yin. She has chalk in her hair, and she looks as though somebody had been playing the trumpet at her. “That’s what’s… mm. I’d see one coming, and I’d put the pencil down on the paper, and by then it was *ready*.” She counts, under her breath, to three. “It’s a very well-mannered face. It never once left me alone with her.”`,
        `She gives you half of a biscuit. She squares the other half up with the edge of the desk. “I do it, too,” she says to the biscuit. “I heard you, on the second landing. I’ve got one for when it’s you. There’s one that I wear to meetings, and one’s for shops.” Her ears have gone red, from the top down. “I’m quite good at it. I’ve hung a door on a cliff, and had forty bandits queue for it. Nobody’s ever walked through one of mine and said, that’s only chalk.” She thinks. “I’d have liked it if they had. I’d have said, yes. Mm. It’s chalk. Come in.”`,
      ],
      ask: `“I can’t draw what it does when nobody’s there,” says Xiu Yin. “I’m there. I’m the trouble.” She’s rolling up the eleven, and with them a twelfth, that has got nothing on it but the outline. “It’d want somebody who’s been on the inside of it.”`,
      answers: [
        { label: "“I know a fox who’s worn it.”", tone: "neutral", reply: `“Worn it?” says Xiu Yin. “*Out?*” She sits there and lets it unfold. You can see that she’s got a great many questions, and that they’re mostly technical. “What does one do about the ears?” she says; and then, “No. Don’t ask her that. Do, though.” She ties up the roll with a bit of blue thread, and puts it across your two hands, dead level. “Would you go and see Mei Ying? I’d come with you. Only I’d have to choose which one to wear, and I’m… mm. I’m rather down to the last.”` },
        { label: "“What does yours do, when nobody’s there?”", tone: "righteous", reply: `*One. Two. Three.* “I don’t know,” says Xiu Yin. “I’ve only ever got its word for it.” She looks at the window, where it’s dark enough now to see oneself, and away again rather quickly. “I think that it hangs down a bit, on the left. It’s nice of you to ask. It would be nicer if you hadn’t been here when you did.” That was a joke, and it’s a moment before you both see it. She ties up the roll with blue thread. “Take them to Mei Ying. She’s been other people. She must know where they go when they’ve gone home.”` },
        { label: "“I’ll distract her. You draw.”", tone: "demon", reply: `“You’d be the worst of all,” says Xiu Yin. “She’d have it ready for you on the *stairs*.” Then she hears what she’s said, and about whom, and drops the biscuit. The two of you look for it for some time. It’s a small room, and you’re both under the desk. “I didn’t mean that I would,” says her voice. “I mean that I do.” She comes out on the other side with dust on her nose, holding the roll of drawings in front of her like a gate. “Mei Ying,” she says. “Take them to Mei Ying. She’s a professional.”` },
      ],
    },
    {
      who: "meiying",
      place: { art: "halls/jade_pavilion_3", name: "Her rooms, window open" },
      wait: "She’s been Ye Mo four times, for money",
      pages: [
        { by: 1, say: [
          `“Four times,” says Mei Ying. “Twice for money, once for a bet, and once I was only *hungry*. You get a very good table.” You ask her about the ears. “Under the crown, darling. It’s agony.” She has the eleven spread out all over the quilt, and she’s cooing over them. “Oh, that’s good, that’s the one for ambassadors. *That’s* the one for soup.” She does them for you, one after another, on the couch; and it’s Ye Mo to the life, eleven of her, and there’s nothing in it you could put a pin through.`,
          `“Where do they *go?*” says Mei Ying. She’s got the eleven spread out all over the quilt, but she’s stopped cooing at them. “What a thing to ask a person before dinner. Who said that? Not little Xiu Yin?” She’s been Ye Mo four times, she tells you, twice for money, and once for a bet, and once she was only hungry. She does them for you, one after another, on the couch; and it’s Ye Mo to the life, eleven of her, and there’s nothing in it you could put a pin through.`,
          `“She said *that?* Little Xiu Yin? Under a *desk?*” Mei Ying’s enraptured. It takes some time to get her on to the drawings. She spreads them out all over the quilt. She has been Ye Mo four times, she tells you, twice for money, and once for a bet, and once she was only hungry. She does them for you, one after another, on the couch; and it’s Ye Mo to the life, eleven of her, and there’s nothing in it you could put a pin through.`,
        ] },
        `“But it’s *heavy*, sweet one,” says the Empress on the couch, in Mei Ying’s voice. “Nobody tells you. It’s the left eyebrow. You’ve got to hold it up all day, and by the time they brought in the fish I’d such a head. I used to go in the linen cupboard and let it down.” And she does. It’s only for a breath. It’s nothing very much, just a tired woman with her mouth a little open, who’s wondering if there’s any toast. Then there’s a cushion in front of it, and Mei Ying’s looking at you over the top, with both her ears flat. “No,” she says. “We’d better not. I steal things, darling. But I should have to give that *back*.”`,
      ],
      ask: `She’s picked up the twelfth sheet, the one that’s got nothing on it, so as to have something to do. She holds it up in front of her face. “Do you know,” says her voice, behind the paper, after a time, “I’m not doing *anything* back here?”`,
      answers: [
        { label: "Cut two holes in it for her.", tone: "righteous", reply: `You use her nail scissors. Two eyes look out at you, green, and very much surprised. She doesn’t put her head on one side. She doesn’t do anything with her voice at all. “It’s so *quiet*,” says Mei Ying. She stays there until the tea’s cold. Then she comes out, blinking, and sees to the string herself, with a proper knot, and pastes it on a bit of card so that it’ll last. “It’s dreadful. You could tell that it was paper from across the street,” she says, with awe. “Take it to Ye Mo. Quick, darling. Before I keep it.”` },
        { label: "“That’s only a piece of paper.”", tone: "neutral", reply: `“It *is* only a piece of paper!” The sheet comes down. You stare at one another across it. “It’s exactly what it looks like!” says Mei Ying. She’s off the couch, she’s got the paste, and she’s got the string from somebody’s parcel, and you’re made to hold the scissors. There are two holes in it. One’s bigger. “Leave it! It’s *perfect!* There’s no join! There’s nothing to *join!*” She’s got it done in about the time that it takes to steal a watch. “Go on, run! Take it to Ye Mo! Tell her that it’s the worst I’ve ever made, and I’m *so* proud!”` },
        { label: "“Stay there. Tell me something true.”", tone: "demon", reply: `There’s quite a pause. “I’ve got your paperweight,” says the sheet of paper. “I’ve had it since the spring. I haven’t sold it. It’s in with my stockings.” You say that you know. “You *know?*” The paper shakes a bit. “I’d been going to be so clever about it,” it says; and after that, in a very ordinary little voice, “This is lovely. I needn’t look as if I’m not sorry.” She puts in the holes and the string for you, when she’s come out. “Get it down to Ye Mo,” says Mei Ying, “before I tell you where I got the *lamp*.”` },
      ],
    },
    {
      who: "yemo",
      place: { art: "realmplaces/velvet_abyss_citadel_lanterns", name: "The Street of Lanterns, full moon" },
      wait: "It’s got string on it. She’s never owned string",
      rest: 8,
      pages: [
        { by: 2, say: [
          `The holes are where your scissors slipped. She’d had it on when the judges came round. *Entrant 41*, they’ve put on the ticket. *Paper. Has not tried.* First prize has gone to a wonderful likeness of the Empress, who took her bow, and winked at you, and was seen to have a tail. And there behind the fish stall, sitting on a crate, with a bit of white card on a string pulled down to her chin, is somebody eating toffee from underneath. Her shoes are off. “I came LAST, villain,” says the card.`,
          `One of the holes is bigger than the other. She’d had it on when the judges came round. *Entrant 41*, they’ve put on the ticket. *Paper. Has not tried.* First prize has gone to a wonderful likeness of the Empress, who took her bow, and winked at you, and was seen to have a tail. And there behind the fish stall, sitting on a crate, with a bit of white card on a string pulled down to her chin, is somebody eating toffee from underneath. Her shoes are off. “I came LAST, villain,” says the card.`,
          `“She told you the truth in this,” said Ye Mo, when you gave it to her, and smelt it; and she put it on without a word. *Entrant 41*, the judges have written on the ticket. *Paper. Has not tried.* First prize has gone to a wonderful likeness of the Empress, who was seen to have a tail. And there behind the fish stall, sitting on a crate, with a bit of white card on a string pulled down to her chin, is somebody eating toffee from underneath. “I came LAST, villain,” says the card.`,
        ] },
        `“Nobody LOOKED at me,” says Ye Mo. “They said, ‘Mind out, love.’ Somebody gave me a tray! I took round dumplings for an hour. There was a man who told me what he thinks of the Empress, and I said, I know, isn’t she? And the pork butcher asked me to dance.” She’s got her feet on another crate. There’s someone in the shadows behind her with a pencil and half a biscuit, and it’s Xiu Yin, who isn’t drawing. “I let down the eyebrow, darling. At about nine o’clock. I thought that the roof would come in.” The toffee goes in under the edge of the card. “And I’ve been sitting here doing nothing with it ever since,” says the Empress. “It’s like taking off a HORSE.”`,
      ],
      ask: `She unhooks the string, when the lamps go out, and holds the thing in her lap. “It’s wicked to keep it down here,” says Ye Mo. “It ought to be *lent*. Take it up to your Jade Pavilion, where they’ve all got faces. What’s the rule, when it’s on?”`,
      answers: [
        { label: "“Nobody has to do anything.”", tone: "neutral", reply: `“You couldn’t MAKE a rule like that,” says Ye Mo. “They’d ask what it was for.” But she’s written it down, on the back of her ticket. *Nothing need be done.* She looks at that as other women look at diamonds. Xiu Yin has moved up on to the end of the crate. Nobody has asked her a question for an hour, and she’s humming. “I’ll want to borrow it,” says the Empress. “On council days. You’ll have to pretend that you don’t know who it is, villain.” You tell her that there’d be a crown on top. “Oh, *damn*,” says Ye Mo.` },
        { label: "“What’s said behind it stays there.”", tone: "righteous", reply: `“Like a well,” says Ye Mo. She thinks. She puts it up again, only for a moment, and what she says from behind it is about nine words long, and she says it to you, and you’ll never tell anyone. Then it comes down. Her face is there, and it hasn’t quite had time to get dressed. “There,” says the Empress. “Did you hear anything?” Not a thing, you say. “No. Nor did I.” She has hung it round your neck, by the string. Behind you Xiu Yin’s putting the pencil away. “I didn’t draw it,” she says. “I only… mm. I only saw.”` },
        { label: "“If you’ve got it on, no lies.”", tone: "demon", reply: `“You’d ruin ME,” says Ye Mo, delighted. She gives it straight to the fox, who’s come round the fish stall with her silver cup. “I cheated,” says the bit of card promptly, in Mei Ying’s voice. “I’d a cushion up my front.” It’s passed to Xiu Yin. She holds it on with both hands. *One, two, three.* “I’m having a very nice time,” says the card. “I’d thought that I’d leave at eight.” It goes round and round. By the end of it they’re all three on the one crate, with their feet up, and nobody’s said a single clever thing for a quarter of an hour.` },
      ],
    },
  ],
  mark: {
    at: "jade_pavilion",
    name: "The Paper Face",
    glyph: "面",
    look: [
      `A white bit of card with two holes in it, and a string that came off a parcel. It hangs by the door of the Jade Pavilion, next to the good mirror. It’s exactly what it looks like.`,
      { by: 3, say: [`*Nothing need be done*, says the ticket.`, `*What is said behind this stays there*, says the ticket. Nobody has ever asked who had it last.`, `*No lies*, says the ticket. People put it on to say one thing, as a rule, and take it off, and run.`] },
      { by: 2, say: [`The holes are a little ragged, where somebody’s scissors slipped.`, `One of the holes is a good deal bigger. It gives you the look of a person who’s just been told something.`, `On the inside, very small, in lip paint, it says *sorry about the paperweight.*`] },
    ],
    seen: [
      { who: ["shenyi"], line: `Shen Yi has come in full armour, and put it on, and faced the wall. “This one does not care for turnip,” says the card. She takes it off. She’s trembling all over. She goes down to dinner like somebody who has slain a dragon.` },
      { who: ["qingcheng"], line: `Gu Qingcheng received nine envoys this morning. There’s someone on the window seat with her shoes off, and a bit of white card where her face would be. It’s snoring slightly. You move the lamp for her.` },
      { who: ["xiuyin", "meiying"], line: `Xiu Yin’s on the couch, with it on, and Mei Ying’s doing her hair. Neither of them has spoken for an hour. “Mm,” says the card, by and by. “I *know*,” says Mei Ying, with her mouth full of pins.` },
      { who: ["yemo"], by: [3, 0], line: `It’s council day in the Abyss. In the corner by the stove there’s a plain grey cloak, and a paper face, and a plate of toast. It hasn’t moved since noon. There’s a crown under the chair.` },
      { who: ["luchen"], line: `Lu Chen tried it, and shouted out exactly what he always shouts, only louder. He can’t think what it’s for. He has polished the nail that it hangs on, though, and drawn it a small smile on a separate bit of paper.` },
    ],
    art: `A simple mask cut out of plain white card, completely blank, with two slightly uneven eye holes and a loop of rough brown parcel string, hanging on a nail beside an ornate gilded mirror on a painted wall. Below it on a small lacquered table a tarnished little silver prize cup, a half-eaten stick of toffee in its paper, a pair of nail scissors and a pot of paste. Warm evening lamplight, the contrast of humble paper against rich silk and gold. No people, no readable text.`,
  },
  ends: [
    `Empress Ye Mo went masked as herself, and was placed second. She went again in a piece of card with two holes in it, and was placed last, and enjoyed it. The Sovereign ruled that behind that card nothing need be done.`,
    `Empress Ye Mo went masked as herself, and was placed second. She went again in a piece of card with two holes in it, and was placed last, and enjoyed it. What is said behind it is not recorded, by order of the Sovereign.`,
    `Empress Ye Mo went masked as herself, and was placed second. She went again in a piece of card with two holes in it, and was placed last, and enjoyed it. The Sovereign forbade lies behind it, and three liars sat up till dawn.`,
  ],
  later: [
    { who: "yemo", talk: { id: "yemo_ti_paper", line: `The pork butcher’s written, villain. “To the lady in the paper.” He says that I dance like a wardrobe, and am I free on the ninth? *She’s fanning herself with it.* I’ve been called a great many things. I’ve had that one framed.`, replies: [{ say: "And are you free on the ninth?", back: `I’ve told him that I’m washing my hair. I’ve sent him the ham. *A wicked, sidelong look.* I dance beautifully, you know. I was simply so busy not doing anything with my face that I forgot about my feet.` }, { say: "How’s the eyebrow?", back: `I let it down in council. For a count of three! And Minister Gao leaned over, and he said, “Is there anything that I can do, Majesty?” *It has shaken her.* I’d always thought it was all that kept them awake.` }] } },
    { who: "xiuyin", talk: { id: "xiuyin_ti_paper", line: `I hung a door yesterday. On a cliff. And I wrote on it, very small, in the corner, *This is only chalk.* Mm. A goat herd stopped, and read it. He knocked anyway.`, replies: [{ say: "And did you open it?", back: `One can’t. It’s chalk. *Her mouth has gone in at the corners.* But I was sitting behind the rock, so I said, “Come in.” And he came round the rock. He’d some cheese. We didn’t either of us arrange anything.` }, { say: "Which face is this one?", back: `*She touches it, on the left side, to see.* It’s… mm. I heard you on the landing, and I’d got one ready, and then there was a biscuit. I think that you’ve come in on me without. Is it all right?` }] } },
    { who: "meiying", talk: { id: "meiying_ti_paper", line: `You can’t *steal* it! I’ve tried twice, darling. I get it as far as the stairs, and I think, what for? It’s a bit of card! It’s not worth a *bean*! And then I’ve got to go all the way back and hang it up.`, replies: [{ say: "You could make yourself another.", back: `I did. I made nine. And I’d given them all cheekbones. *She puts her chin in her hands.* I can’t leave a face alone. It wants somebody who can’t draw. You do me one, little villain. You’d be *hopeless*.` }, { say: "Do I get my paperweight back?", back: `What paperweight? *She’s all eyelashes.* ...I’d have to put the card on, to answer that. It’s upstairs. *She looks at the ceiling.* It’s in with my stockings. It keeps them down when I’ve got the window open. You can’t have it, sweet one, I’ve grown *attached*.` }] } },
  ],
};

const THURSDAY_BATH: Tie = {
  id: "tie_thursday_bath",
  title: "Mistress Anchor",
  hook: "Somebody’s down for the Copper Bath, and nobody will say who",
  cast: ["yanming", "ruoxi", "chiyue"],
  from: { made: "yanming" },
  steps: [
    {
      who: "yanming",
      place: FORGE,
      wait: "There’s a name on her list, and no such person",
      pages: [
        `There’s a list nailed up on the forge door, since everybody wants a go in the Copper Bath. Thursday’s the fullest. It has Peony first, by right, and then the lads in order of size, and the cook’s boy, and a visiting abbot. And at the very bottom, after last bell, in square black letters that have gone right through the paper, it says MISTRESS ANCHOR.\n\n“That’s five weeks RUNNING!” says Yan Ming. “I asked in the kitchens, I asked all down the laundry! There isn’t one, love! I made the anchors UP!”`,
        `She’s heated it all the same. She heats it for every name on the list. She puts out a towel, and a slice of something, and goes up to the loft with the lads, and pulls the ladder up after her, so as nobody should feel looked at. In the morning the water’s been used, and the cake has gone, and there’s a pearl in the soap dish. She shows you. It’s as big as a pigeon’s egg. “And there’s THIS,” says Yan Ming. Outside the small door the snow has been trodden hard, in one place, by one pair of boots. “She stands there. Look how deep! That’s an hour, is that! That’s somebody who can’t bring herself to come in. And I KNOW, love. I washed at a pump for twenty years.”`,
      ],
      ask: `“I don’t want to CATCH her,” says Yan Ming. “I want her to know that she can come in the daylight, with the rest of us.” Then she bends down, with her hands on her knees. “They’re facing the wrong WAY,” she says. “Those boots.”`,
      answers: [
        { label: "“Who stands guard on a bath?”", tone: "neutral", reply: `You look at them together. The heels are touching. The toes are out, at an angle that you could check with a square. There’s a small round hole beside the right one, where somebody’s been resting the butt of something. “Oh,” says Yan Ming. “That’s never a bather. That’s a SENTRY. That’s...” She claps a hand over her mouth, and gets soot on it. “It’s Bai Ruoxi! You go and ask Ruoxi who it is that she’s guarding! Only don’t say that I said! She’d stand somewhere ELSE, love, and it’s sheltered there!”` },
        { label: "“I’ll go gently. Nobody will be shamed.”", tone: "righteous", reply: `“You’re a good soul,” says Yan Ming. She’s got you by the shoulder, and is looking hard at the snow. The heels are touching. There’s a round hole by the right one, where the butt of a glaive’s been resting. “Only there’s one person on this mountain who stands like THAT,” she says slowly. “I’d know those boots. I did the nails. It’s Bai Ruoxi, is that.” She thinks. “She’s never signed up for a bath in her life. I did ask her. She said, ‘I am clean.’ You go to Ruoxi, love. You take her this,” and it’s the cake.` },
        { label: "“Drain it. See who shouts.”", tone: "demon", reply: `“You WICKED thing!” She’s laughing so much that the lads look out of the loft. “And what if it was some poor soul with a rash?” But she’s taken another look at the boots, and stopped. The heels are touching. There’s a round hole by the right one, where the butt of something’s been resting. “She’d shout, all right,” says Yan Ming. “You’d hear her in the next province. That’s Bai Ruoxi, that is, I did those nails MYSELF!” She gives you a push. “You go and ask Ruoxi what she’s doing outside my door in the snow. And you leave my plug alone!”` },
      ],
    },
    {
      who: "ruoxi",
      place: { art: "halls/martial_arena_4", name: "Her ring, the Martial Arena" },
      wait: "Those are her boots. She has not said a word",
      pages: [
        { by: 0, say: [
          `“No,” says Bai Ruoxi. You haven’t asked her anything. You say that you’d only been admiring a pair of footprints. “There are many boots,” she says. You say that these had been standing at ease on a Thursday. She looks straight in front of her. It starts at the collar, and it goes up, until you could have warmed your hands at her. “It was an exercise,” says Ruoxi. “In snow.”`,
          `You give her the cake. She holds it as if it might be a trap. “What is it for?” says Bai Ruoxi. You say that it’s from Yan Ming, with her love, and that it’s about a pair of boots. She looks straight in front of her. It starts at the collar, and it goes up, until you could have warmed your hands at her. “It was an exercise,” says Ruoxi. “In snow.” She has got icing on her thumb.`,
          `You tell her that Yan Ming’s thinking of draining it. “She must *not!*” says Bai Ruoxi. It rings all round the seats. Then she hears it come back. She looks straight in front of her. It starts at the collar, and it goes up, until you could have warmed your hands at her. “I have no opinion,” she says. “I was passing. In snow. For an hour.”`,
        ] },
        `You wait, and it comes out of her like a cork. “I wrote it. It is not my name. I put a name so that nobody would *look*.” Everybody had told her about it: you go right under, it is warm, you just lie there. “I have washed. You wash because there is blood. It is cold, it is quick. I never went in one for no *reason*.” So on the first Thursday she took her towel, and got as far as the door. “I was nearly in. Then there was a splash. There was somebody *there!* So I stood guard. Nobody should be walked in on.” That was five weeks ago. “She sings. There is a goat in it. And when she is finished she does not use the door. She goes *up*.”`,
      ],
      ask: `“It is hers now. She was first,” says Ruoxi. “I am the door.” She rubs at a mark on the rail that isn’t there. “I ask her through it, after. I say, ‘Was it warm?’ She always says yes.”`,
      answers: [
        { label: "“Up? And it’s a song about a goat?”", tone: "neutral", reply: `“And an abbot. The abbot loses.” She sees your face. “What? You know her. Who?” You say that it’ll be wearing a hat. She holds up a hand. “Do not tell me.” But she walks beside you as far as the rope, and there she stops. “It is probably Chi Yue,” says Ruoxi, to the rope. “She cracks her knuckles. I know those knuckles, I have fought them. Go and see her. Do not say I minded. I did *not* mind. It was a good post. There was steam under the door, and it came out on my feet.”` },
        { label: "“Who’s guarding you, then?”", tone: "righteous", reply: `“Nobody. I do not need...” says Ruoxi. She stops there. She seems to have come to the end of it sooner than she’d thought. You ask whether the singer left anything behind her. “A pearl. On the step, once. I put it in the soap.” She describes the pearl. She describes a laugh, and the size of the splash. There’s only the one person it could be, and you’ve seen the necklace. “Then you should go to Chi Yue,” she says stiffly. “Tell her that the hinge squeaks. She should have oil for it. I would not like her to be cold.”` },
        { label: "“That was your bath. Go and get it.”", tone: "demon", reply: `“From *her?*” You see that she’s known for weeks who it is; one couldn’t fight those knuckles, and not know them again. “It is Chi Yue. She tore the *sky*. She sits down in that water and she says, ‘Ahh.’ Like that. I heard it. I am to go in there and say, get out?” She’s quite pale at the thought. “I would sooner fight her. I have. She broke my nose.” She turns you round to face the gate. “You go up to Chi Yue, if you want to. *Ask* her. Do not say get out. Say that somebody was wondering.”` },
      ],
    },
    {
      who: "chiyue",
      place: { art: "realmplaces/crimson_eclipse_abyss_tombs", name: "Among the tombs, out of the wind" },
      wait: "She’s very clean, for a terror",
      pages: [
        { by: 1, say: [
          `“What goat?” says Chi Yue. She’s on the plain tomb, with a pie. Her hair’s been washed. It’s standing out all round her like a thundercloud on a feast day, and she smells of Peony’s good fennel soap. “I don’t know any goats. I’ve never been near your forge. It’s a lovely forge.” She takes a bite, and chews, and looks at you out of the end of her eye. “Who told you?” says the Matriarch. “Was it the abbot?”`,
          `“Oil?” says Chi Yue. “What does she want to send me oil for?” It’s for the hinge, you tell her. She doesn’t say anything. She’s on the plain tomb, with a pie. Her hair’s been washed. It’s standing out all round her like a thundercloud on a feast day, and she smells of Peony’s good fennel soap. “There’s a draught comes in at that door,” she admits, at last, in a small way, for her. “How’d SHE know?”`,
          `“Who was wondering?” says Chi Yue. She’s on the plain tomb, with a pie. Her hair’s been washed. It’s standing out all round her like a thundercloud on a feast day, and she smells of Peony’s good fennel soap. “I’ve never had a bath in my life. I tore the sky, I’ve no time for baths.” You say nothing. You sniff. “It’s the PIE,” says the Matriarch.`,
        ] },
        `“Well, what was I to DO?” she says. On Thursdays she does her snorers, down on the salt road. She was coming home over your mountain, frozen to the bone, and there was a light on. “And there’s a great hot bath, boy, and a towel, and CAKE. And nobody in it! I couldn’t leave it to suffer!” If she wanted one at home there’d be nine hundred exiles and a trumpet. “I get my knee up on the end, and nobody wants anything. And there’s that big girl with the jaw, on the door. I thought that she came WITH it. I give her a shout, when I’m done, and she always says, ‘Was it warm?’ She says it like a child at a cake-shop...” Chi Yue has put down the pie.`,
      ],
      ask: `“That was HERS,” says the Matriarch. “She wrote it down. Five weeks she’s stood out there in the snow, and ASKED me!” She’s got hold of your arm. It’s going numb. “And I left her a PEARL! What do I do, boy?”`,
      answers: [
        { label: "“You take the door. She goes in.”", tone: "demon", reply: `“ME?” Nobody’s given her a post in thirty thousand years. She’s up off the tomb, with crumbs going everywhere. She wants to know what one holds. She wants to know if there’s a hat, and whether she’s allowed to challenge people. “I’ll have them all,” says the terror of three heavens. “I’ll have the ABBOT.” She has got as far as the rim when she turns round. “You’ll have to fetch her, though. She won’t come for me. You go down to Ruoxi, on Thursday, and get hold of her by the ear, and tell her that the door’s been SEEN to.”` },
        { label: "“She won’t, if you ask her nicely.”", tone: "neutral", reply: `“No,” says Chi Yue. “I shouldn’t, either.” She thinks, with her tongue in her cheek. It comes up over her face like something rather wicked over a hill. “It’d have to be her DUTY,” she says. “That bath’s never been inspected. There might be anything in it. Somebody’s got to go down and see if it’s fit for people.” She’s so pleased with this that she gives you the rest of the pie. “You’re to go to Ruoxi, boy, Thursday, last bell. Tell her that it’s an order. I’ll mind the door. She can report to me, through the hole.”` },
        { label: "“Tell her what it’s like. She’s never asked that.”", tone: "righteous", reply: `“I’ve told her it’s warm.” That isn’t the same, you say. She tries it on you. She opens her mouth, and shuts it, and her big hands go out in front of her, and lie down on nothing. “It’s like being let off,” says Chi Yue. “You think that you’re holding yourself up, and it turns out you needn’t.” She scowls at the tomb. “I can’t say that through a DOOR! She’d think I was ill!” She gets her hat. “She’ll have to go and see for herself. You bring Ruoxi down there, Thursday, last bell. And I’ll do the standing. It’s about time somebody told ME if it’s warm.”` },
      ],
    },
    {
      who: "ruoxi",
      place: FORGE_LATE,
      wait: "It’s Thursday, and she has her towel",
      rest: 8,
      pages: [
        { by: 2, say: [
          `“HALT!” says Chi Yue. She’s at the small door, in the snow, in her hat, with the forge poker at the slope. She’s been there since dusk. She’s turned back the lads, a cat, and an abbot. “Who goes there?” Bai Ruoxi has come across the yard with you, in step, with her towel rolled under one arm like a flag. “Ruoxi,” says Ruoxi. “I am on the list.” The Matriarch runs a finger down it. “It says ANCHOR,” she says. There’s a silence. “Yes,” says Ruoxi. “That is me.”`,
          `“It is an inspection,” says Bai Ruoxi. She’s said it three times on the way across the yard. She has a towel rolled under one arm like a flag, and a slate, with headings. At the small door, in the snow, in her hat, Chi Yue’s standing to attention with the forge poker. She has been there since dusk, and has turned back a cat and an abbot. “Name?” says the Matriarch. “It’s got ANCHOR down here.” There’s a silence. “Yes,” says Ruoxi. She puts down the slate. “That is me.”`,
          `Nobody says much, going across the yard. Bai Ruoxi has a towel rolled under one arm like a flag. At the small door, in the snow, in her hat, Chi Yue’s standing with the forge poker, like something carved on a mountain. She doesn’t salute. She looks down at the hands that are strangling the towel. “It’s like being let off,” she says, gruffly, all in a rush. “You’ll see. Now what’s the name? I’ve got ANCHOR here.” There’s a silence. “Yes,” says Ruoxi. “That is me.”`,
        ] },
        `Yan Ming’s screen is across, and you’re on this side of it, with your back turned, and the towels. You hear two boots being set down, heels together. You hear a toe. Then nothing happens for so long that Yan Ming’s face appears, upside down, at the loft hatch, and is waved away. There’s a slow, enormous slosh. “It is *warm*,” says Bai Ruoxi. She says it as she might say that it was alive. “What do I do now?” “NOTHING!” bawls Chi Yue, through the keyhole. “For how *long?*” “Till your fingers go funny!” That’s the loft. The water settles. You can hear the coals. “I have let go of the sides,” says the voice behind the screen, very quietly, in case it should be a mistake.`,
      ],
      ask: `She comes out at last in your cloak, bright pink, with her fingers held up in front of her to be looked at. On the way by she stops at the list. “It is a good name,” says Ruoxi. “Do I cross her out?”`,
      answers: [
        { label: "“Leave her. Somebody else will need her.”", tone: "righteous", reply: `She reads down the whole of the page, all those names, with their Mondays and their Tuesdays. “Yes,” she says. “There will be a person who cannot write it.” She goes over the letters once more, with Yan Ming’s big pencil, good and black. Then the door opens, and there’s snow, and a hat with an inch on it. “Well?” says Chi Yue. “Was it WARM?” Ruoxi looks at her. She takes three steps, and gives the Matriarch of the Crimson Eclipse the driest of the towels. “Your knee,” says Bai Ruoxi. “Get in. It is still hot. I will take the door.”` },
        { label: "“Whoever’s had it guards the next one.”", tone: "demon", reply: `“That is an *order?*” It’s an order. She writes it up, underneath, in capitals, and stands back to see if it’s level. You can see that she’s much easier now that there’s something to pay. Then the door opens, and there’s snow, and a hat with an inch on it. “I’m next,” says Chi Yue, with her teeth going like dice. “I’ve been QUEUEING. Was it warm?” Bai Ruoxi puts on her boots over her bare pink feet. She takes the poker. “It is like the inside of a coat,” she says. She goes out, and shuts the door behind her, and you hear her heels come together.` },
        { label: "“Write ‘and cake’ after it.”", tone: "neutral", reply: `“‘*And cake*,’” says Ruoxi, writing. There’s a cheer from the loft. Down comes the ladder, and down comes Yan Ming with a tin; and the door opens, and there’s snow, and a hat with an inch on it. “If there’s cake I’m off duty,” says Chi Yue. They have it on the rim of the bath, the three of them, with their feet in, and their skirts and trousers hauled up to the knee, comparing knees. Yan Ming’s got the scars. Chi Yue has the noise. “Was it warm?” she says, with her mouth full. Bai Ruoxi thinks it through. “I would do it again,” she says, “for *no reason*.”` },
      ],
    },
  ],
  mark: {
    at: "artifact_forge",
    name: "Mistress Anchor’s Thursday",
    glyph: "錨",
    look: [
      `The last line on the bath list, Thursdays, after last bell. It’s always taken, and always by the same person, and there isn’t any such person. The water’s hot. Nobody asks.`,
      { by: 3, say: [`The letters have been gone over so often that they stand up off the paper.`, `*Whoever has had it guards the next one*, it says below, in capitals. The poker’s by the door.`, `*And cake*, it says after the name. It’s been seed, up to now, and twice it was plum.`] },
      { by: 2, say: [`There’s a hat, too, on a nail, for whoever has the door. It’s not a hat to argue with.`, `A slate hangs beside it, with headings. *Inspected*, they all say. *Fit.*`, `Somebody has oiled the hinge, and left the can.`] },
      `Outside the small door, sunk in the step, there’s a pair of boots, in iron, facing out. Yan Ming cast them from the snow.`,
    ],
    seen: [
      { who: ["qingcheng"], line: `It’s Thursday, and past last bell. Somebody goes in at the small door with a shawl over her head and the walk of a countess. Half an hour later, from inside, very softly, you hear Gu Qingcheng humming something about an abbot.` },
      { who: ["yanluo"], line: `Tonight Mistress Anchor’s six feet four, and squares her boots up on the step before she goes in. Yan Luo’s black coat is hung on the peg by its loop. “Oh,” says a deep voice presently. “I see.”` },
      { who: ["hanfeng"], by: [3, 1], line: `Han Feng’s on the door. He’s damp round the ears, he’s got the poker, and there’s a tin cup of something at his feet. He couldn’t tell you who’s in there. “Mistress Anchor,” he says. “Lovely woman. Terrible singer.”` },
      { who: ["yanming"], line: `Yan Ming has pulled up the ladder, and she’s lying on the loft floor with her fingers in both her ears, so as not to know who it is. The lads are all round her with theirs in. Somebody’s got the giggles.` },
      { who: ["sutang", "ruoxi"], line: `Su Tang would have you know that she only came about the cake tin. She’s got a towel. Bai Ruoxi, at the door, looks over the top of her head at the snow. “You are on the list,” says Ruoxi. “Go in, Mistress Anchor.”` },
    ],
    art: `The side door of a blacksmith’s forge on a snowy night, standing a hand’s breadth open, golden light and thick steam curling out over the step. Sunk into the stone step are two large boot prints cast in iron, heels together, toes pointing outward into the snow. A long iron poker leans by the door, an extravagant old wide-brimmed hat hangs on a nail, a rolled white towel and a slice of cake on a plate wait on an upturned bucket, and a paper list is nailed to the wood. No people, no readable text.`,
  },
  ends: [
    `One Mistress Anchor was found to have booked the Copper Bath for five Thursdays. She was Bai Ruoxi, who guarded it, and Chi Yue, who was in it. The Sovereign has left the name on the list, and it is seldom the same person twice.`,
    `One Mistress Anchor was found to have booked the Copper Bath for five Thursdays. She was Bai Ruoxi, who guarded it, and Chi Yue, who was in it. By the Sovereign’s order whoever has had the bath keeps the door for the next.`,
    `One Mistress Anchor was found to have booked the Copper Bath for five Thursdays. She was Bai Ruoxi, who guarded it, and Chi Yue, who was in it. The Sovereign added cake, and there were three pairs of feet in it by midnight.`,
  ],
  later: [
    { who: "yanming", talk: { id: "yanming_ti_bath", line: `I’ve got nine pearls in the soap dish, love! She will NOT stop! I’ve told her, it’s a bath, it’s not a KINGDOM! I’ve had one set in Peony’s scrubbing brush. She says that it gets in the corners lovely.`, replies: [{ say: "Do you know who it was last week?", back: `I do NOT! I’d both my fingers in! *She leans over the board. It’s a whisper that’ll have carried to the gate.* Only whoever it was has folded my towel in the shape of a CRANE. I’ve been looking at people’s hands all week!` }, { say: "You were right about the boots.", back: `I washed at that pump for twenty years, and never once did anyone say, “Here, I’ll keep the door.” I’d have gone in like a SHOT! *She rubs her nose with her wrist.* So I cast them in iron. So there’s always somebody.` }] } },
    { who: "ruoxi", talk: { id: "ruoxi_ti_bath", line: `I have had three baths. One was for mud. That does not count. *She holds two fingers up, and inspects the ends of them.* They go like plums. Then they go back. Nobody ever told me.`, replies: [{ say: "And what do you think about, in there?", back: `Nothing. I had to learn it. The first time I thought about the door. Now there is somebody on the door. *A long, slow breath, through the nose.* Last week I thought about soup. That was all. There was only the soup.` }, { say: "Is Chi Yue a good sentry?", back: `She is the *worst!* She talks! She tells you a story through the keyhole, and she laughs before the end, and you have to get out to hear it! *She’s gone rather pink.* I am in there until it is cold. I do not mind.` }] } },
    { who: "chiyue", talk: { id: "chiyue_ti_bath", line: `I’m on guard on Thursday, boy, so you’ll have to do my snorers. There’s a list. The one with the red door goes like a saw. *She’s perfectly serious.* You hold their noses till they turn over. Wear the hat.`, replies: [{ say: "You’re giving up your own Thursday?", back: `I’m in at midnight. She has the first hot, and I have the second. *She puts her knee up on the other chair, and it cracks.* And she tells me if it’s warm. She goes into it! She did ten minutes on the STEAM.` }, { say: "Nine hundred exiles, and nobody knows?", back: `They’ve noticed that I’m clean. There’s been a meeting about it. They think there’s a man! *She laughs until the dice jump.* Marshal Tu came to me, and he said, “We only hope that he’s kind.” I told him that he’d got ever such a nice jaw.` }] } },
  ],
};

export const TIES_D: Tie[] = [EVEN_MATCH, POLITE_HAUNTING, WRONG_DATE, CRACKED_KETTLE, LONG_LETTER, TRUE_MASK, THURSDAY_BATH];
