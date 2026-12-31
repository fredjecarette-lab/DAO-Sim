// Marshal Yan Feiyan's undertaking: a wooden marshal to stand one watch for him. Kept from his own files: the counting, the ruined
// voice, the elbow hinge, the buns in his pockets, Fatty Gou, Sergeant Qiao's spoon. The night of the names is another night; this one is the road's.
import type { Undertaking } from "./types";

const GATE = { art: "halls/grand_gate_3", name: "The Wall by the Mountain Gate" };
const YARD = { art: "halls/martial_arena_3", name: "The Barracks Yard" };
const KITCHEN = { art: "halls/spirit_kitchen_3", name: "The Back Step of the Kitchen" };
const FROST = { art: "seasons/winter", name: "The Wall, before Dawn" };

export const UNDERTAKING_YANFEIYAN: Undertaking = {
  id: "yanfeiyan",
  title: "The Marshal Lies In",
  hook: "Yan Feiyan would like to stay in bed till noon, once",
  place: GATE,
  nick: { by: "1c", say: ["the Deputy", "Private Plank", "Handsome"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "A Request for Leave",
      open: {
        pages: [
          `He has put it in writing. It’s a proper form, with a line for the officer’s name and a line for the officer’s reason, and he stands at parade rest in front of you while you read it. *Yan F., Marshal. One morning’s leave.* Under Reason he has written something and scratched it out so hard that the pen has gone through.\n\n“You don’t need a form,” you tell him. “You could have gone back to bed.”\n\n“No, My Lord,” says Yan Feiyan. “That’s the trouble. I couldn’t.”`,
          `It takes him the length of the wall to get it out. He’s forty. He has been up before the bugle since he was seventeen, and he has nothing against it, most days. But there’s one morning. First frost. That was the morning they came up the road at the Iron Gate, thirty thousand of them, breath going up like a town on fire, and he’d been looking the other way, at a boot that wanted mending.\n\n“So I watch the road, first frost. Midnight till noon. I’ve done it ten years. I did it from a ditch once. I did it with a fever and gave orders to a milestone.” He clears what’s left of his throat. “Nothing’s ever come. A pedlar. A goose, one year. She’d business in town.”`,
          `“And there’s Gou,” he says, “who sleeps till noon on a rest day. Till noon, My Lord! He says there’s a warm bit that comes about nine. He says you turn over and it’s waiting for you.” The Marshal of the Northern Legion looks out across the clouds with real hunger. “I’d like to see that. The once.”\n\nHe can’t send another man up. It’s no one’s fault but his, and he’ll not have a lad lose his sleep to it. And the road can’t be left. So he’s been thinking. He takes a second paper out from under the first. It’s a drawing. It has his cloak, his plume and his bad elbow, and it’s made out of planks.`,
        ],
        ask: "“It ought to look like me,” he says, to a point above your head. “The road should have somebody it knows.”",
        answers: [
          { label: "Sign the form. Then study the drawing", tone: "righteous", reply: `You sign it. You write *Granted* and the date, and he takes it back and blows on the ink and folds it into his coat as if it might be needed at a checkpoint.\n\nThen the two of you spread the drawing on the parapet. He has given himself a good many more teeth than he’s got. “It’s to scare crows as well,” he says. “I thought, while we’re at it.”` },
          { label: "“You drew yourself fatter.”", tone: "demon", reply: `“That’s padding. Against the wind.” He looks at it again. “That’s a bit of padding. I got carried away round the middle. You can do as you like with charcoal, My Lord, it’s not like a ration.”\n\nHe takes a stub from behind his ear and, after a struggle, gives the wooden man a second belly on top of the first. “Officers’ mess,” he explains.` },
          { label: "“I’d have stood it for you.”", tone: "neutral", reply: `“I know you would. That’s why it’s wood.” He says it at once, so he’s had it ready since before he knocked. “You’d stand up there and be cold, and I’d lie there knowing it. I’d have my boots on by one o’clock.”\n\nHe pushes a bun across the parapet at you, flat from his pocket. It’s for the offer. He doesn’t say so, but he watches till you’ve eaten it.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ravine_oak", effort: 2, use: "a body that won’t warp" },
        { kind: "resource", key: "boar_tusk", effort: 1, use: "a pin for the bad elbow" },
        { kind: "resource", key: "cinnabar_ore", effort: 1, use: "red for the plume" },
      ],
      beside: { skill: "logging", minutes: 15 },
      asides: [
        {
          id: "yanfeiyan_u1a",
          line: `This one’s near enough my height. *He stands against the oak with his heels in and his chin up.* Mark me off, My Lord. And don’t cheat me. I’ve been five foot ten on paper since I was twenty, and I’d like to know.`,
          replies: [
            { say: "Five foot nine.", back: `...Hm. Is that with the boots? *He considers the tree for some time.* We’ll cut him at ten. He’ll be on parade. A man’s allowed his paper height on parade.` },
            { say: "Five foot ten exactly.", back: `You looked at my face before you said that. *He’s pleased anyhow, he’s got a hand flat on his own head.* Noted. Entered. Nobody’s to measure me again.` },
            { say: "Did the milestone obey you?", back: `It stood its ground. I’m told I was very pleased with it, and I gave it two days’ leave. *He spits on his hands and takes up the axe.* It never took them. That’s dedication.` },
          ],
        },
        {
          id: "yanfeiyan_u1b",
          line: `I tried it at home first. Lying in. Shut my eyes, and there’s the gutter, and there’s a cart, and there’s somebody dropping a pan. By a quarter past five I’d reorganised the pan store. In my head. It’s much better now.`,
          replies: [
            { say: "What does Gou say?", back: `Says I’m doing it too hard. “You’re not to lie there at attention, sir.” How’s he know? He looked through the window. Everybody looks through my window. I must get a curtain.` },
            { say: "Did you use the new plan?", back: `Of course. It’s saved us eleven paces a pan. *He swings, and the chips fly.* That’s what frightens me about noon, My Lord. I might come out of it with a whole new army.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Raising the marshal",
        start: `Feet first. I want him square on his feet before anybody gives him a face. I’ve known it done the other way round. They make them ministers.`,
        mid: [`Left arm goes on stiff. Like mine. Fair’s fair.`, `Is that my nose? Is that honestly my nose?`, `Steady, he’s leaning. I lean. How long have I leaned?`, `Give him a pocket. A deep one.`],
        splendid: `Well. *He walks round it. He walks round the other way.* I’d follow him. I don’t say it lightly. I’d want to see his kitchens.`,
        fair: `He’ll pass, at night, from the road. That’s all I ever asked of most officers. Good work, My Lord.`,
        poor: `He looks as if he’s heard something about you. *A long look.* No, leave it. I’ve a cousin with that face. Nobody ever robbed her.`,
      },
      close: {
        pages: [
          `They hoist it at dusk, four pikemen and a rope, and set it at the corner of the wall where the north road comes out of the trees. It has his second-best cloak and his old plume. The four pikemen step back and look at it, and look at him, and one after another they find something to do with their chinstraps.\n\nHe’s to give it a trial tonight. He’s to go to bed at nine. You walk him to his door yourself and hear the bolt go.`,
          `You find him at a quarter to eleven, on the wall, in the shadow behind the tar barrels, in his socks. “I’m not here,” he says. “I’m checking his arc.” He’s been watching the wooden man watch the road. “He’s a bit fixed on the left, My Lord. I’d want him to have a think about that bridge.”\n\nBelow you there are boots on the stair. He pulls you down behind the barrels by the sleeve. It’s the relief: a big fair recruit off a barge, sixteen weeks in the army, with his pike the wrong way up.`,
          `The lad sees the cloak against the stars, and he goes stiff as a post and salutes. He gets no answer. He holds it. He holds it so long that Yan Feiyan’s own hand has started to come up in the dark, by itself, to let the poor boy off.\n\nThen the recruit leans in and squints. You wait for the laugh. He looks behind him. He reaches inside his tunic and brings out half a bun, wrapped in a bit of rag, and he puts it in the wooden man’s pocket, and pats the pocket flat, and goes off along the wall quite quickly.`,
        ],
        ask: "For a while there’s only the wind. “He’ll need a name,” the Marshal says, rather thickly. “For the roll. I can’t feed a man who’s not on the roll.”",
        answers: [
          { label: "“Your deputy. Give him the rank.”", tone: "righteous", reply: `“The Deputy,” he says, trying it. It goes into the book there and then, by the light of the brazier: *one, wood, reliable.*\n\nHe’s got one leg over the ladder when he stops. “It’s ten years since I had a deputy. I’d one at the Gate. Good man.” He climbs down two rungs. “He leaned as well,” says the top of his head, and goes.` },
          { label: "“Private Plank. Let him earn it.”", tone: "neutral", reply: `“Quite right. Bottom of the ladder, same as I was.” Private Plank goes in at the foot of the last page, with no previous trade. Under Remarks the Marshal thinks, and puts, *Quiet. Clean. Does not grumble.*\n\n“That’s a better report than I ever got,” he says. “Mine said *Eats.*”` },
          { label: "“Handsome. Since he’s got your nose.”", tone: "demon", reply: `He makes a noise like a gate, which is what laughing sounds like now that he’s got no throat to do it with. It carries. Down the wall the barge lad stops dead and stares back at the wooden man, who seems to have found something funny.\n\nIt’s all over the barracks by breakfast. Handsome’s on the roll. Handsome laughed. By noon there are nine men who heard it.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Pockets",
      open: {
        place: KITCHEN,
        pages: [
          { by: "1c", say: [
            `“I’ve a disciplinary matter,” says Yan Feiyan, “and it’s the Deputy.” He has sent the pot-boys out. On the back step, on a clean cloth, he’s laid out what he took from the wooden man’s pocket this morning: four buns, a plum, a tin button, a radish carved like a duck, and a folded paper that says only *Thank you for last night.*`,
            `“I’ve a disciplinary matter,” says Yan Feiyan, “and it’s Private Plank.” He has sent the pot-boys out. On the back step, on a clean cloth, he’s laid out what he took from the wooden man’s pocket this morning: four buns, a plum, a tin button, a radish carved like a duck, and a folded paper that says only *Thank you for last night.*`,
            `“I’ve a disciplinary matter,” says Yan Feiyan, “and it’s Handsome.” He has sent the pot-boys out. On the back step, on a clean cloth, he’s laid out what he took from the wooden man’s pocket this morning: four buns, a plum, a tin button, a radish carved like a duck, and a folded paper that says only *Thank you for last night.*`,
          ] },
          `“They’re talking to it,” he says. “The night watches. I thought it was one lad. There’s a queue, My Lord. There’s a fellow comes off the dog watch and tells it about his feet.” He turns the radish so that the duck faces you. “I’ve an open door. I’ve had it in standing orders for years. *Any man may speak to the Marshal at any hour.* D’you know how many have?”\n\nYou ask how many.\n\n“Three. And one was lost.”`,
          `He isn’t angry. He’s got the look he has when a column of figures comes out one short. What does it do that he doesn’t? He’s made a list. It’s taller. It doesn’t write things down. It never says “Noted.”\n\nAnd it’s in a bad way, he adds, with relief, getting back to something he can mend. The wind had it off its feet on Tuesday and there were men on their knees. It wants lead in its boots. It wants a proper winter cloak, not that rag. “And tea on that stair, a pot of it. If they’re going to stand about in the cold telling their troubles to a plank, they’ll do it with something hot in their hands.”`,
        ],
        ask: "“I ought to put a stop to it,” he says. “Oughtn’t I?”",
        answers: [
          { label: "“Leave them the plank. They need it.”", tone: "righteous", reply: `“They do. That’s what sticks in me.” He picks up the tin button and rubs it on his cuff. It’s off a Northern Legion tunic, the old pattern. There are only so many of those.\n\n“That’s not a recruit’s,” he says slowly. “That’s one of mine.” And he puts the button back on the cloth, a little way apart from the buns, and goes on looking at it while he tells you about the lead.` },
          { label: "“Ask it what they say.”", tone: "demon", reply: `He actually opens his mouth. Then he shuts it. “It’d not tell me. That’s why he’s good at it.” It seems to cheer him up. He eats one of the wooden man’s buns, and then looks appalled, and writes on the cloth in flour, *Owed: 1.*\n\n“That’s theft from a subordinate,” he says. “I’ve flogged men for... no, I’ve not. I’ve given them latrines. I’ll do the latrines on Thursday.”` },
          { label: "“What would you have told it?”", tone: "neutral", reply: `“Me? Nothing. I’d have asked for its return of stores.” But he’s thinking, with his thumb on the old burn at his wrist. In the kitchen behind you somebody’s singing, badly, and somebody else is telling them so.\n\n“I’d have told it about the boot,” he says. “The one I was looking at.” He starts to fold the cloth up over the buns, corner to corner. “So there you are. It’s working on me now.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "yak_wool", effort: 2, use: "a winter cloak for him" },
        { kind: "resource", key: "galena", effort: 1, use: "lead in his boots" },
        { kind: "dish", key: "still_heart_tea", qty: 4, use: "a hot pot on the stair" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "yanfeiyan_u2a",
          line: `I followed one down the stair last night. Quiet as I could. He turns round, and he goes, “Evening, sir, didn’t see you,” and he tells me his bunk’s very comfortable. He’d just had twenty minutes with a plank about how he can’t sleep in it.`,
          replies: [
            { say: "What did you say to him?", back: `I said “Good.” *He drags a hand down his face.* A man lies to me on a stair, in the dark, so as not to be a bother. And I said “Good,” and wished him goodnight.` },
            { say: "They don’t want to worry you.", back: `Worry’s what I’m for! I’ve nothing else to do with my evenings. *He sits back on his heels in the snow.* Eight hundred of them, being considerate. I trained them too well. I’ll have to train them down.` },
            { say: "Take your plume off.", back: `*He does, and holds it, and rubs the flat place on his hair.* Do I look like somebody you’d tell about your feet? Be honest. ...No, not that honest, My Lord, look away a bit.` },
          ],
        },
        {
          id: "yanfeiyan_u2b",
          line: `There’s a ram there I’d trust with a battalion. Look at him. He’s put the old ones in the middle, out of the wind, and he’s stood himself where it’s worst, and he’s chewing as if he’d just happened to stop there.`,
          replies: [
            { say: "He reminds me of someone.", back: `Sergeant Qiao. Yes. *A pause.* Oh, you meant... no. No, My Lord, I’ve never chewed on duty. I’ve buns, but I take them standing.` },
            { say: "And who keeps the wind off him?", back: `Off him? *He’s stopped with the comb full of wool in his hand.* Well, look. There’s a couple of the big cows have shuffled round behind. He’s not noticed. He thinks the wind’s dropped.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Lead for his boots",
        start: `Two boots, eleven pounds a boot. We pour it slow, and nobody sneezes. I want him so he’d stand up in a flood.`,
        mid: [`Mind your sleeve. Lead’s got no manners.`, `Left boot wants more. I’m heavier on the left. It’s the buns.`, `There’s Deng on the stair, pretending to have lost something.`, `Keep it moving. It skins over, like soup.`],
        splendid: `*He puts his shoulder to it and shoves. It doesn’t stir.* There. That’s the only officer in the army who’ll never retreat. Let’s get his cloak on.`,
        fair: `Heavy enough. A bull might shift him, and I’d want to hear the bull’s side of it. Come on, cloak.`,
        poor: `He’s got one foot longer than the other. Well, so did half the levy of the Year of the Ox. We’ll put a brick under him and never mention it.`,
      },
      close: {
        place: FROST,
        pages: [
          `It is his own fault, the way it happens. The new cloak hangs badly at the back, and he’s crouched down inside it with a needle, right under the wool, when the stair creaks. You’ve only time to step behind the tar barrels. He has no time at all.\n\nIt’s old Deng, who has cooked for the legion for twenty years and was one of the men who walked out of the Gate. He pours himself a cup from the pot on the stair. He leans on the wall next to the wooden man, companionably, as if they’d done this before.`,
          `“It’ll be next week,” says Deng to it. “I can smell it.” He blows on his tea. “I go on the cookhouse roof, me. First frost. The wife thinks I’m seeing to the chimney. There’s a good view of the road.” He drinks. “Ten years I’ve done that. I thought it was only me that was cracked, and then I’m up there last winter, and I look down, and there’s Little Ma at the wash-house window. In his blanket. Watching the road. And there’s the Hou brothers behind the hayrick. And I look along the barracks, and, my life! There wasn’t a shutter in it that hadn’t got a nose in the gap.”`,
          `The cloak is absolutely still.\n\n“Every one of us,” Deng says. “Ten years. And him out on the wall, with his poor back to us, thinking he’d let us sleep. Nobody’s liked to say. It’d break his heart.” He tops the cup up and stands it on the parapet by the wooden glove, for manners. “So I’m glad you’ve come, and that’s the truth. If you’ll have the road this year, he might stop in bed. And if he stopped in bed, I believe I could.” He pats it on the arm and goes away down the stair, humming.\n\nIt’s some time before anything comes out from under the wool.`,
        ],
        ask: "He’s still got the needle. “Eight hundred men,” he says. “I counted them in every night. I never once thought to look if their eyes were shut.”",
        answers: [
          { label: "“Tell them you know.”", tone: "righteous", reply: `“In front of everybody? They’d die of it. I’d die of it.” He sits down against the wooden shins with his knees up and picks the cup off the parapet. It’s still warm. He looks into it.\n\n“I could write it as an order,” he says at last. “I can say nearly anything, if it’s got a number at the top.” And then, much later, handing you the last of the tea: “Did you hear him? ‘His poor back.’ What’s the matter with my back?”` },
          { label: "“Say nothing. Make sure they sleep.”", tone: "neutral", reply: `“Yes. Yes, that’s how they did it for me.” He knocks the tea back like medicine. He’s got that look, the one that has moved four hundred wagons over a mountain. “Curtains. I’d want eight hundred curtains. No. Blankets, and something heavy in the stomach the night before. Dumplings. You can’t stand a watch on nine dumplings. I’ve tried.”\n\nHe’s got the back of the leave form out and is writing on it, on the wooden man’s boot.` },
          { label: "Sit down by him and drink Deng’s tea", tone: "demon", reply: `There’s one cup, and you pass it. It’s gone a bit cold and Deng has put salt in it, as they do in the north. Out past the bridge the road lies there with nothing on it.\n\n“I sang to them that morning,” he says. “I mean, I called the roll. It was still a voice, then.” He gives you the cup back. “I thought it was the road I was watching.” He doesn’t say what he thinks it was, and you don’t ask. You drink the salt tea. He goes on sewing, and the hem comes out dead straight.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "First Frost",
      open: {
        place: YARD,
        pages: [
          { by: "2c", say: [
            `It is posted on the mess-hall door with a number at the top. *Order 412. At first frost all ranks will remain in bed until noon. Those who have been in the habit of watching the road from a window, a roof or a hayrick are thanked for it. They are relieved. The road has been seen to. Yan F.* It’s been up for an hour. Nobody has said a word, but the whole legion has been to read it, in ones and twos, and the Hou brothers have been twice.`,
            `Nobody’s been told anything. All they know is that the Marshal has gone mad over curtains. He’s had blankets up at every window of the barracks since Monday, for the draught, he says, there’s a draught; and he’s taken the ladder off the cookhouse roof and had the hayrick moved, and he looks each man in the eye as he goes by and asks if he’s been getting enough dumplings.`,
            `Nobody’s been told anything. But on Monday, at supper, he put his spoon down in the middle of a sentence about turnips and said to the whole long room, “It’s a good solid road, that. It’ll keep. We might all of us have a lie-in.” Then he went scarlet and asked who’d left a ladle in the salt. You could have heard a crumb drop. Old Deng took his apron off, and folded it, and put it on again.`,
          ] },
          `He’s waiting for you behind the pump, with the almanac and a wet finger held up to the wind. “Tonight,” he says. “Clear sky. My knee’s sure of it.”\n\nHe has everything in hand. There’s eight hundred and seven to put to bed and get up at noon to a hot meal, and that’s only logistics; he could do that asleep. That is rather the difficulty. “I’ve all of it settled but the one item.” He shows you the list. The one item is at the bottom, on a line of its own, and it says *Me.*`,
          `“I tried again last night,” he says. “Ten o’clock. I’d a hot brick. I lay there, and I thought about that warm bit Gou goes on about. And do you know, My Lord, I don’t believe I’ve got one? I think they give you it when you’re small and you’ve to keep it up.” He folds the list very small. “They’ll sleep. I’ve seen to that. If I’m standing on the wall when they wake, though, they’ll know it for a kindness. And they’ll be back at those windows next year, out of manners.”`,
        ],
        ask: "He squares his shoulders, as he does for bad news. “How’s it done?” says the Marshal. “You’ve slept. What do you do?”",
        answers: [
          { label: "“You stop when somebody else has the watch.”", tone: "righteous", reply: `“Somebody has. He’s got lead boots.” But he’s listening. You tell him you’ll be up there too: you’ve a report to read, and it’s a good wall for reading, and a wooden man can’t shout.\n\n“That’s two on the road,” he says, working it out. “That’s a relief, that is. It’s a proper relief with a countersign.” His shoulders drop by about an inch, and he looks down at them in surprise.` },
          { label: "“Badly. Then you turn over.”", tone: "neutral", reply: `“Over,” he says. “Which way?” You see that he means it. You tell him left, or whichever side the wall’s on, and he asks if there’s an interval. Then he hears himself, and there’s that noise like a gate.\n\n“Forty years old,” says Yan Feiyan, wiping his eyes, “behind a pump, being taught to go to bed.” He looks round to see that no one’s heard. “Left,” he says. “Noted.”` },
          { label: "“I’ll have Tie Shan sit on you.”", tone: "demon", reply: `“He’d do it, too.” He thinks it over far more seriously than you’d intended. “No. He’d break the bed. I’ve only the one.” He puts the list away in the pocket with the buns.\n\n“He came past this morning,” he adds. “Tie Shan. He’d a sheepskin over his arm. He said, ‘Cold floor,’ and he gave it me, and he went. How do they all *know*, My Lord? I’ve been the picture of discretion.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "snow_leopard_pelt", effort: 2, use: "the one good blanket" },
        { kind: "resource", key: "ember_thistle", effort: 1, use: "a stove that lasts till noon" },
        { kind: "dish", key: "ashpepper_jerky", qty: 3, use: "something for the man on watch" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "yanfeiyan_u3a",
          line: `One head of this in a stove, and it’ll burn from midnight to dinner. I’ve wanted that all my life. *He holds the thistle well away from his beard.* It would have been worth four cartloads of timber to me, once. I’m not going to think about that. I’m picking a flower, My Lord.`,
          replies: [
            { say: "It suits you.", back: `*He looks at it. It’s smoking slightly.* It’s got a hard head, and it burns if you handle it. Hm. I’ll thank you to keep that away from the poets.` },
            { say: "Think about it, if you like.", back: `*He goes on cutting for a bit.* We burned the doors. Then the beds. Lads were laughing about it, “Marshal’s burned my bed, I’ll have to stay up.” That’ll be where it comes from, I dare say. *He ties the bundle.* Eleven. That’s enough.` },
          ],
        },
        {
          id: "yanfeiyan_u3b",
          line: `Gou wants to come and watch me do it. Sleep, I mean. He’s offered to bring a chair. He says he’s waited eighteen years for this and he’ll bring his own nuts. I’ve said no. I’ve said it three times, and he’s asked what sort of nuts I like.`,
          replies: [
            { say: "What sort do you like?", back: `Walnuts. *A pause.* I see. Yes. That’s how it’s done, is it? He’ll be sat there at six in the morning, cracking walnuts. I’ll never drop off. ...I might. It’s a homely sort of noise.` },
            { say: "He’s fond of you.", back: `He’s fond of an audience. *He straightens up, one hand at the small of his back.* He used to bang that pipe next to my ear, every dawn, and then say, “Sorry, sir, did I wake you?” Eighteen years. I never told him I’d been awake since three.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Dinner for eight hundred, lying down",
        start: `It’s got to sit on the thistles all night and be right at noon with nobody by it. Millet, bones, ginger. Stir from the bottom and tell it nothing.`,
        mid: [`More ginger. They’ll have cold noses.`, `Don’t taste it with that. That’s Qiao’s. Oh, go on. He’d let you.`, `Lid on. Brick on the lid. Deng’s hat on the brick.`, `What do people talk about, who aren’t up yet?`],
        splendid: `*He puts his ear to the pot.* Hear it? It’s ticking over like a cat. That’ll be there when they wake. I could nearly get in with it.`,
        fair: `That’ll do. It’s thick, it’s hot, and there’s a lot of it. I’ve built my whole life on those three.`,
        poor: `It’s caught at the bottom. Good. There’s men in that barracks who’ll fight for the burnt bit. I’m one. Put me some by.`,
      },
      close: {
        place: FROST,
        pages: [
          `The frost comes down at about two, without a sound, and whitens the rail and the bridge and the long north road. You’re on the wall with a brazier and a report you aren’t reading. The wooden man stands next to you in his yak cloak with rime on his nose. You’ve given him some of the jerky.\n\nAt a quarter to four a door opens below. You’d rather hoped it wouldn’t. The Marshal comes up the stair in his nightshirt and his boots, with a snow leopard round his shoulders and a hot brick in his arms like a baby. “I did the left,” he says. “I did the right. I’m only looking.”`,
          `He looks at the road. Nothing is on it. Then he turns round, which he has never done on this wall on this morning in ten years, and he looks at the barracks.\n\nThere are no lights. There’s a blanket or a shutter across every window and not a nose at any of them. And there’s a sound. It takes you a moment, because it’s so large; you’d taken it for the river. It’s coming out through the roof tiles, slow and enormous, in and out: eight hundred men snoring.\n\n“Listen to that,” whispers Yan Feiyan. He’s got his hand flat on the wooden man’s chest, to keep himself up. “Listen to them. That’s Ma on the top line. That’s Deng. Oh, that’s horrible. That’s the best...”`,
          `He sits down to hear it better, against the lead boots, out of the wind. “I’ll give it five minutes,” he says. “You’ve got the bridge?” You’ve got the bridge. “There’s a dip past the second tree,” he says. “He can’t see into it. It wants somebody to...” The brick rolls off his lap. You catch it before it reaches the edge.\n\nThe sun gets up. A pedlar goes by, and you put your finger to your lips, and he takes off his bells. At about nine o’clock the Marshal of the Northern Legion frowns, mutters a number, turns over to the left, and finds something there. You watch him find it.`,
          { by: "1c", say: [
            `It’s ten minutes past noon when he opens his eyes. There’s bean soup going by on the stairs and somebody laughing. A great many men are standing about in the yard below, taking care not to look up. He lies and gazes at the sky. Then he gets to his feet, pelt and all, with the print of a wooden boot down one cheek, turns to the Deputy, and salutes him. He holds it a good while. “You’re relieved,” he says.`,
            `It’s ten minutes past noon when he opens his eyes. There’s bean soup going by on the stairs and somebody laughing. A great many men are standing about in the yard below, taking care not to look up. He lies and gazes at the sky. Then he gets to his feet, pelt and all, with the print of a wooden boot down one cheek, and takes a corporal’s stripe out of his nightshirt pocket. He’d had it by him. He pins it on Private Plank, and steps back. “Stand easy,” he says.`,
            `It’s ten minutes past noon when he opens his eyes. There’s bean soup going by on the stairs and somebody laughing. A great many men are standing about in the yard below, taking care not to look up. He lies and gazes at the sky. Then he gets to his feet, pelt and all, with the print of a wooden boot down one cheek, looks Handsome in his painted eye, and straightens the plume for him. “You never told me I dribble,” he says.`,
          ] },
        ],
        ask: "Then he comes to stand in front of you. His hair’s straight up. “Report,” says Yan Feiyan.",
        answers: [
          { label: "“One pedlar. One hare. Let through.”", tone: "righteous", reply: `“Anything in the dip?”\n\n“The hare.”\n\n“Hm.” He looks north along the road, bare and wet now, with the frost gone off it. He’s waiting for his stomach to turn over, you think, and it doesn’t. “So that’s what it looks like at dinner time,” he says. “It’s only a road.”\n\nHe takes your cold hands and shoves them into his own pockets, one each side, where there are two buns, still warm. He must have had them under the pelt. “You’ve been up all night, brother,” he says. “Bed. That’s an order. I’ve got it till supper.”` },
          { label: "“You snore, Marshal. Top line.”", tone: "demon", reply: `“I never do.” He’s horrified, and then he isn’t. “Was I in time with the rest?”\n\nYou tell him he came in late and finished strong. He makes his laugh, and it goes out over the yard like a rusty gate, and eight hundred men stop pretending. The cheer lifts the crows off the bridge. Down among them Fatty Gou is standing on a chair with a bag of walnuts, holding up nine fingers, and then pointing, frantically, to his left.\n\n“He’s right,” the Marshal says to you, under the noise. “It’s about nine. It’s just as he said. It was there.”` },
          { label: "Say nothing. Hand him his soup", tone: "neutral", reply: `You’ve kept it by the brazier with a plate on it. He takes the spoon out of his boot and eats standing up, looking at the road; and when he gets to the bottom he scrapes out the burnt bit, cuts it dead in half, and gives you yours on the plate.\n\nYou both chew. It takes a while. “There was a boot,” he says presently. “I dreamt it. It wanted mending. And I sat there and I mended it.” He wipes the spoon on his nightshirt. “It took all morning,” says Yan Feiyan, “and nobody came.”` },
        ],
      },
    },
  ],
  thing: {
    name: "The Wooden Marshal",
    glyph: "哨",
    look: [
      `An oak officer of five foot ten, with a red plume, a stiff left elbow, and eleven pounds of lead in either boot. He looks north.`,
      { by: "1c", say: [`On the roll he’s the Deputy: one, wood, reliable. The recruits still salute him.`, `On the roll he’s Plank. He made corporal at noon on the first frost, and there’s talk of sergeant.`, `On the roll he’s Handsome. Nine men will swear to you that he laughed.`] },
      { by: "2c", say: [`Order 412 hangs from his glove in an oiled case, and nobody has ever repealed it.`, `Every autumn, about a week before the frost, eight hundred curtains go up for the draught.`, `There’s always a cup of salt tea on the parapet by his hand, and it’s always been drunk by the morning.`] },
      `His pockets are emptied on Fridays. Lately there have been a few things in there that only the Marshal could have put in.`,
    ],
    lifts: ["logging"],
    art: "A life-size oak figure of a marshal in a red plume, a thick shaggy yak-wool cloak and heavy lead-weighted boots, standing on a mountain fortress wall at frosty dawn, rime on his carved nose, a bun sticking out of his pocket and a steaming cup on the parapet beside his wooden glove; a white empty road winding away north below; at his feet a grizzled veteran asleep, wrapped in a snow-leopard pelt.",
  },
  ends: [
    `At first frost Yan Feiyan slept until ten past noon against the boots of a wooden man, while the Sovereign watched the north road for him and let one pedlar and one hare go by.`,
    `At first frost the whole Northern Legion slept in, and so did its marshal. The Sovereign, who had the watch, reported that Yan Feiyan snored on the top line and finished strong.`,
    `At first frost the Sovereign and a wooden man kept the north road for Yan Feiyan. He dreamt all morning that he was mending a boot, and nobody came.`,
  ],
  later: [
    { who: "yanfeiyan", talk: { id: "yanfeiyan_ul_noon", line: `I did it again. Tuesday, no frost, no reason. I lay there till twenty past seven, My Lord, and nothing whatever was the matter. I’ve told nobody but you and the plank.`, replies: [{ say: "Did you find the warm bit?", back: `It’d moved. It was down by my feet. Gou never said it moved. *He sets his spoon straight.* I’m making a map.` }, { say: "Discipline’s gone to ruin.", back: `Shocking, isn’t it? I put myself on a charge. Then I heard my case, and I let me off with a bun.` }] } },
    { who: "yanfeiyan", talk: { id: "yanfeiyan_ul_door", line: `I had a lad come up the stair last night to talk to the wooden fellow, and I was stood next to him. I kept dead still. I thought, he’ll take me for the spare. And he looks from one to the other of us, and he picks me.`, replies: [{ say: "What did he want?", back: `He’s homesick. For a barge. He told me all the names of the locks. *He’s got them on his cuff, the whole list, in small letters.* I didn’t say “Noted.” I bit my tongue. I said, “Which was the best one?”` }, { say: "How did he know?", back: `He says I was the one who was shivering. *He pushes the dish of nuts over to you.* That’s four, My Lord, with the one who was lost.` }] } },
    { who: "tieshan", talk: { id: "tieshan_ul_deputy", line: `Wooden Feiyan. On the wall. *Knock, knock, on the table.* I knock on him. Going by. Real one was behind him, last time. He said, “Come in.”`, replies: [{ say: "Did you?", back: `Stood there. The three of us. Good talk. *He thinks.* Wood one did most of it.` }, { say: "Which do you like better?", back: `Wood one doesn’t count my dumplings. *A slow, enormous grin.* Real one puts two extra on. Then counts. Real one.` }] } },
  ],
};
