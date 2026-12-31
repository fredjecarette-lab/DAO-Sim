// Fairy Yun Xi's undertaking: a goat-hut on the ridge above her valley, built by hand. Kept from her own files: the goats she
// and Chi Lian have each disowned for forty years, the sixty-first terrace, Qiao's blue jacket, the goose, Granny Wen's rice
// jar and the 10,800 days in it, the three days on Azure Peak's stair, and the dreadful soup.
import type { Undertaking } from "./types";

const RIDGE = { art: "zones/misty_thickets", name: "The Ridge Above the Mist" };
const STORM = { art: "zones/roc_peaks", name: "The Ridge, in Snow" };
const TERRACE = { art: "realmplaces/azure_mist_valley_terraces", name: "The Sixty-First Terrace" };
const PAVILION = { art: "realmhall/azure_mist_valley_hall", name: "The Lotus Pavilion" };

export const UNDERTAKING_YUNXI: Undertaking = {
  id: "yunxi",
  title: "The House with One Door",
  hook: "After forty years, the holy guardian admits to owning fourteen goats",
  place: RIDGE,
  nick: { by: "1c", say: ["Saintess", "Magistrate", "Petition"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Owner of the Goats",
      open: {
        pages: [
          `The note says to wear old boots, and nothing else. When you reach the hundred and eighth terrace, an hour before the sun does, Yun Xi is waiting behind her own kitchen in a man’s padded jacket, blue, patched at both elbows and a good deal too wide for her.\n\n“We are going up,” she says.\n\nThere is no up. The hundred and eighth terrace is the last one; everybody knows that. “Everybody does,” she agrees. “It has been extremely convenient.” Behind the water butts there’s a path about as wide as a goat. It climbs through wet bracken for half an hour and comes out on the bare top of the ridge, with her valley’s mist on one side, the steam of the Crimson Gorge on the other, and fourteen goats in between, staring at you.`,
          `You’ve heard about the goats. In forty years they have eaten a shrine roof, a wedding hat and most of a border treaty, and whoever owns them has to pay for it. The Fairy of Azure Mist has therefore always been certain that they belong to the Gorge. The Demoness of the Gorge has always been certain that they belong to the Fairy. There are three chests of letters.\n\nBehind the goats is a hut, or there was one once. It has three walls and a thorn tree. “By the old herding law, the hut goes with the herd,” says Yun Xi. She’s looking at it and not at you. “So I wrote to her last night. I have told her that they are mine.” You’ve seen this woman face down the envoys of four sects. You’ve never seen her so pale. “She will have it framed.”`,
          `“In the pavilion, if I put out a hand to a door, somebody has opened it. If I set down a cup, it is washed and put away. I once moved a stool nearer to the window. In the morning it was back again, with a flower on it.” She tugs the blue sleeves down over her wrists. “I should like one room, and a stool that stays where I left it. And only one door, so that nobody can run round by the back and have it open before I get there.”\n\nThe mist has followed you up, and is hanging about at the edge of the grass, hoping. “No,” she tells it. “If you do it, it will be a miracle, and they will put a railing round it. It is to be built. With hands.” She considers. “The goats live in it at present.”`,
        ],
        ask: "One of the goats has come over to look at you, as if you were late. “You may say what you think,” says Yun Xi. “The letter has already gone.”",
        answers: [
          { label: "“What does a house want first?”", tone: "righteous", reply: `“I have a list,” she says at once, and produces it from her sleeve. It’s in her very best hand, on petition paper, and it reads: *One. Goats (out). Two. Wall. Three.* There isn’t anything after three.\n\n“I had not realised that I didn’t know,” she says, reading it over your arm. She sounds delighted. You can’t think when she last didn’t know something.` },
          { label: "“And how much is the bill?”", tone: "demon", reply: `“One shrine roof. One hat, with cherries. Eleven petitions, two flags, a bell-rope, a treaty.” She has it by heart; she would. “With interest. She has been keeping it up to date in case I ever weakened. She will want to gloat in person, and she will wear the red one with no back.”\n\nThen her mouth goes. She has to turn and look at the view. “Oh, {name}. I have been so *dignified* about those goats.”` },
          { label: "Take your coat off and pick up a stone", tone: "neutral", reply: `You’ve moved four before she’s found where to put her sleeves. She picks up one of her own, about the size of a cabbage, and holds it against the blue jacket, and doesn’t seem to want to put it down.\n\n“It is quite heavy,” she says after a time, with satisfaction. Nobody has let her carry anything since she was twenty.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ravine_lichen", effort: 2, use: "a bribe for fourteen goats" },
        { kind: "resource", key: "ghost_willow", effort: 1, use: "a hurdle that moans at goats" },
      ],
      beside: { skill: "foraging", minutes: 15 },
      asides: [
        {
          id: "yunxi_u1a",
          line: `Goat’s-beard, they call this. A goat will walk over a mountain for it and leave her own kid behind. *She has twisted a tuft sideways, against the grain, so that it comes away whole. She didn’t look.*`,
          replies: [
            { say: "Where did you learn that twist?", back: `What twist? *She looks at the tuft, and puts it in the basket rather fast.* One reads things. There is a very full literature on lichen.` },
            { say: "And when they’ve eaten it?", back: `Then they will want more, and we shall have moved the basket twenty paces. It is how one empties a hut. It is also how my old mistress got me to learn the sutras, with boiled sweets.` },
            { say: "You’re enjoying yourself.", back: `I have lichen down my neck, my knees are wet through, and I was called something by a crow. *A small sigh.* Yes. Very much. Please do not mention it to Qing, she will send up a cushion.` },
          ],
        },
        {
          id: "yunxi_u1b",
          line: `She has replied. It took her an hour, and the Gorge is two hours away; I believe she had it ready. It says “I KNEW IT,” in letters as high as my hand. The bill begins on the back. It is continued on a second mule.`,
          replies: [
            { say: "Is it a fair bill?", back: `It is scrupulous. “Item, one good mood, spring of the year of the plum frost.” I remember that spring. I had written to ask whether her goats were quite well.` },
            { say: "What did you put in yours?", back: `“Madam, on reflection.” I thought that if I began at the front I should never reach the goats. *She pulls a burr from her sleeve.* She will have read it aloud to her swans.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "The first wall",
        start: `Large ones at the bottom, I believe. I have admired walls all my life, Sect Master. I do not see why it should not count for something.`,
        mid: [`That one looks willing. Try it on that one.`, `Is it meant to sway?`, `Do not breathe on that end. I am quite serious.`, `The mist wishes to say that it could have done this in a minute. Ignore it.`],
        splendid: `It stands! All the way along! I should like everybody to stop where they are and look at it, including the goats.`,
        fair: `There is a bulge about the middle. I have the same difficulty after New Year. I think it is a wall.`,
        poor: `If you half close your eyes, it is a wall. *She half closes hers.* I am so very pleased with it.`,
      },
      close: {
        pages: [
          `By evening it comes up to your waist. Yun Xi walks round it twice. She has brought a milking stool up from somewhere, and she sets it down in the grass exactly where she wants it and sits, and looks at her wall as other people look at the sea.\n\nThirteen of the goats are busy with their lichen. The fourteenth has finished. She’s the smallest, and she has a white mark on her brow like a kitchen ladle, as they all do. She also has an expression. You’ve seen it over a teacup, turned on petitioners who haven’t quite got to the point. The resemblance has been denied, at length, in writing.`,
          `The goat strolls up to the wall and looks along it from end to end. Then she leans on it, as you’d lean on a gate to pass the time of day. The wall lies down. It goes one course after another, all along, with a noise like a cart being unloaded by somebody who hates the job, and the goat steps over what’s left, goes into the hut, turns round twice and settles.\n\nAnd Fairy Yun Xi opens her mouth, and a voice comes out that you’ve never met. It’s broad and flat, and it could be heard three hills off. It deals with the goat. It deals with the goat’s mother, and with what her mother did behind the tithe barn, and who saw. It goes on for some time. A bird leaves the thorn tree. “AND YOUR BREATH!” it finishes.`,
          `The ridge is very quiet. Slowly she puts her fingers to her lips, as if the voice might have left something on them.\n\n“You did not hear that,” says the Saintess.\n\nIt was the old speech of the terraces. You’ve heard grandmothers put it on for a joke. Nobody has talked like that in earnest for a hundred years. Behind her the mist has crept up over the edge of the grass, and it’s shaking. “The valley is under the impression that I came with the spring,” she says. Her ears are scarlet. “I have never quite corrected it.” In the hut, the goat chews and regards her.`,
        ],
        ask: "“She will have to have a name. One cannot speak to anybody in those terms and not have been introduced. Whom does she remind you of?” Her eyes narrow. “Do think before you answer.”",
        answers: [
          { label: "“Saintess.”", tone: "demon", reply: `She draws herself up. She draws breath as well, and holds it, and you can see it all going by behind her eyes: the dignity of the office, the hundred years, the goat.\n\n“*Saintess*,” she tries, coldly, in the direction of the hut. The goat looks round. So does Yun Xi, a moment later than she’d have liked, because from now on she’ll never be sure which of them is meant. “I shall have you drowned,” she tells you. She’s laughing so hard she has to sit down on the ruins of the wall.` },
          { label: "“Magistrate. She’s given her ruling.”", tone: "righteous", reply: `“She has,” says Yun Xi. “And without hearing the other side.” She goes to the gap and bows to the goat, with every proper observance, one official to another. The goat accepts it.\n\n“My old mistress bit a magistrate once,” she tells you, coming back. “On the calf. She always said it was the only appeal he left open to her.” She looks round at the stones, scattered down thirty paces of hill. “Well, Magistrate. We shall be lodging another.”` },
          { label: "“Petition. She won’t go away.”", tone: "neutral", reply: `“Petition.” She thinks about it, and gets a dreadful gleam. “I have eighteen in the pavilion at this moment. I shall be able to tell Qing, with perfect truth, that I was up until midnight with a Petition, and it leaned on me, and I shouted.”\n\nShe holds out a wisp of lichen. Petition takes it, and the end of her sleeve as well. “And that nothing whatever was resolved,” says Yun Xi, pulling.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "One on Two",
      open: {
        pages: [
          `You’ve built it four more times, and it has come down four more times. {nick} did two of them. The wind did one. The last was Yun Xi, who only put her hand on it, she says, to see how it was feeling.\n\nOn the fifth morning there’s an old woman sitting on the heap, eating a raw onion like an apple. She’s about as broad as she’s high. “I could hear it,” she says, not getting up. “From the fortieth terrace. Nights. It clicks. It’s like sleeping next to a man with a loose tooth.”`,
          `This is Kang, who mends the valley’s walls. She’s sixty-eight. Twenty years ago her back set, the way mortar does, and it won’t bend; so at every festival, when the whole valley goes down on its face, there’s Kang, left standing in the middle, nodding. “She is my favourite person in Azure Mist,” Yun Xi told you once. “I have never dared to tell her why.”\n\nNow the Fairy has been caught with straw in her hair, hugging a rock. She pulls herself up. The mist comes tearing over the edge to arrange itself about her ankles, late and out of breath. “Waller Kang,” she says graciously. “We are making a small study of...”\n\n“Put that down,” says Kang. “It’s a through-stone. What’s it doing up the top?”`,
          `She takes the whole wall apart, down to the grass, sitting on her bucket and pointing with the onion. You do the carrying. One stone on two, she says, and two on one, so there’s never a joint over a joint. Pick it up once. Don’t put it back on the heap, it’ll only sulk. Long ones go right through from face to face to tie the two sides together. And in between goes the hearting, all the little broken stuff, and you pack it as if somebody was going to look.\n\n“Nobody’ll look,” says Kang. “Do it lazy and it’ll stand up lovely till the first frost.” She turns her eye on you. “She paying you?” You say no. “Me neither, then. I’ll have stew.” And she goes on chewing, and looks from one of you to the other. “So who knows about this?”`,
        ],
        ask: "She hasn’t asked what it’s *for*. Yun Xi turns to you. She’s a shocking liar and she knows it, and Kang’s eyes are very small and very clear.",
        answers: [
          { label: "“Nobody. We’d like to keep it that way.”", tone: "righteous", reply: `“Who’d I tell?” says Kang. “I talk to walls.” She finishes the onion, skin and all, and holds out a hand for you to haul on. It takes both of yours.\n\nWhen she’s stumped off to look at the corner, Yun Xi lets out a breath. “She did not call me anything,” she whispers. “Did you notice? Not *Fairy*, not *Your Grace*. She said ‘Put that down.’” She looks at the place where she put it down, as if it ought to be marked.` },
          { label: "“It’s my hut. She’s helping me.”", tone: "demon", reply: `“Is it,” says Kang. She takes in your boots, and your sleeves, and the way you’re holding a stone that weighs more than her dinner table. She takes in the Guardian of the Azure Mist, who has nodded a good deal too hard. “Goats yours as well, are they?”\n\n“Fourteen,” you say. “Mm,” says Kang. She calls you Landlord after that. She says it every time she wants something fetched, and she never once smiles, and she wants a great deal fetched.` },
          { label: "“The goats know.”", tone: "neutral", reply: `There’s a noise like a drain. It’s Kang laughing; it seems to be some while since she last had it out. “Then it’s all over the hill,” she says. “They can’t keep anything down.”\n\nShe wipes her eyes with the onion hand, which is a mistake, and has to be led to the water butt by the Saintess of the Azure Mist, one arm round her, saying “Mind the step.” There’s no step yet. Kang minds it anyway.` },
        ],
      },
      needs: [
        { kind: "resource", key: "bat_leather", effort: 2, use: "pads for three pairs of knees" },
        { kind: "resource", key: "starsteel", effort: 1, use: "a hammer Kang won’t insult" },
        { kind: "dish", key: "frostplum_stew", qty: 3, use: "Kang’s wages" },
      ],
      beside: { skill: "mining", minutes: 20 },
      asides: [
        {
          id: "yunxi_u2a",
          line: `People kneel to me forty times in a morning, Sect Master. I have done it for three days now, on stones, and I had no idea. *She sits back on her heels, appalled.* It *hurts*. Why did nobody say?`,
          replies: [
            { say: "They thought you knew.", back: `I was told that it was a form of rest. By Elder Sister Qing, who has a cushion sewn into her skirts. I have found her out. I am going to have a word with her, and then I am going to ask who made it.` },
            { say: "Put mats down in the pavilion.", back: `I ordered them this morning. A hundred and eight, stuffed with reed. I said that they were to protect the floor. *Pause.* The floor has been there four hundred years. I saw three elders think of saying so.` },
            { say: "Kang has never had to.", back: `No. I have watched her for twenty years, standing up there like the last tooth in a jaw. I used to look at her and think, that one, I could ask to supper. And then I would think how her face would change if I did.` },
          ],
        },
        {
          id: "yunxi_u2b",
          line: `Kang says that every stone has a face, and one only has to find which side it wants to look out of. I asked if it was the same with people. She said, “I wouldn’t know, I do walls.”`,
          replies: [
            { say: "Which way does this one look?", back: `That way. Towards the kitchen. *She turns it, and it sits.* Oh, well done. I have met so many who would rather be any other shape. Little princes, for the most part.` },
            { say: "She likes you.", back: `She told me that I hold a hammer like a flute. I have been thinking about it with pleasure ever since. *She strikes; a neat flake flies off and hits a goat.* I beg your pardon, {nick}. In fact, no. I do not.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "The walling hammer",
        start: `One end square and the other like a wedge, she says, and the weight behind it. I shall pull the bellows. I have been told that I am good at blowing cold; let us see.`,
        mid: [`Is it angry enough? It ought to be the colour of Chi Lian.`, `Again. That side is sulking.`, `You have a smut on your nose. No, leave it, I am looking at it.`, `She will say that it is too light. She says so of everybody.`],
        splendid: `Listen to that. It rings as if it knew somebody. Kang will turn it over four times, trying to find something the matter with it.`,
        fair: `A sound, honest hammer. A little sour about the neck. So is Kang; I expect they will settle down together.`,
        poor: `It is hammer-shaped. It will hit things. I have known officials appointed upon less.`,
      },
      close: {
        pages: [
          `This time it’s a wall. It’s as high as your shoulder and as thick as a bed, and it leans in on itself a little, both sides, as Kang says a wall should, like two people at the end of a long day. {nick} comes and puts her shoulder to it. Nothing happens. She tries the other shoulder. She backs off, sits down on her haunches like a dog, and thinks.\n\nKang spits, which you’ve learned to take as praise. She’s eating her stew on the bucket, with her new hammer across her knees. She said it was too light.`,
          `There’s only the top course left, and Yun Xi has asked to do that by herself. You sit in the grass and watch her. She has stopped thinking about it. She picks up a stone, turns it half over against her hip, sets it down without looking, and seats it: one quick rock with the heel of her hand.\n\nThe spoon has stopped halfway to Kang’s mouth. “That’s a sixty-first trick,” she says. “Heel of the hand. Nobody does that now. My gran did, and she had it off a man up on the sixty-first, before the dry year.”\n\nYun Xi’s hand stays where it is.`,
          `“I read about it,” she says, much too lightly. “In a book.”\n\nIt’s the worst lie you’ve ever heard her tell. There are no books about walls in Azure Mist. You know it, and Kang knows it, and so does the mist, which has slid down off the coping and is taking an interest in the view.\n\nKang scrapes her bowl. She goes round it twice. “Must be a good book,” she says. “What was he called? The feller that wrote it?”`,
        ],
        ask: "The goats go on chewing. Yun Xi’s ears are pink right to the tips. She has her back to both of you, and she’s holding on to the wall.",
        answers: [
          { label: "Say nothing. It’s hers to answer", tone: "righteous", reply: `It’s a long wait. Down in the valley somebody is calling somebody in to supper.\n\n“Yun,” says Yun Xi to the wall. It hardly comes out. “I believe that the name was Yun.”\n\n“Ah,” says Kang. She stands up, in stages, and puts the hammer through her belt. “He was good,” she says, and nods, once, and goes off down the goat path with the bucket on her arm. You go and stand by the wall as well. Yun Xi doesn’t say anything else, but she moves her hand along it until it’s against yours.` },
          { label: "“It’s out of print.”", tone: "demon", reply: `Kang’s spoon stops. Then the drain noise starts up, very far down. “Aye,” she says. “It would be.” She has to put the bowl on the grass. “Out of print. Aye.” She’s still at it when her head goes below the edge of the hill.\n\nYun Xi hasn’t turned round. “Thank you,” she says. And then, when you’re halfway home and it’s nearly dark, and you’d thought it was finished with: “He would have liked you. The author. He would have made you carry things.”` },
          { label: "Ask Kang to pass you that flat one", tone: "neutral", reply: `Kang looks at you for as long as it takes to swallow. Then she passes you the flat one. “That’ll do for the corner,” is all she says, and she goes home before the light does.\n\nYun Xi takes the stone out of your hands. Hers aren’t steady. “I had a speech,” she says. “For if anybody ever asked. I have been working on it for eighty years; there is a passage about humility. And she said it with her mouth full, and it went clean out of my head.” She sets the stone and rocks it home with the heel of her hand.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "What Goats Won’t Eat",
      open: {
        place: PAVILION,
        pages: [
          `“They ate the roof on Tuesday,” says Yun Xi. She’s receiving you in state, in white, with the pins in, because there are elders just outside; her eyebrows are entirely proper, and there’s a burn from the thatching twine across her palm. “I had thatched it. I had that moment tied the last knot. They had been standing in a row all afternoon, waiting, like people at a wedding, and then they simply began at one end.”\n\nShe pours your tea and lowers her voice. “That is not the trouble.”`,
          `“Things have been arriving. At the foot of our path, behind the water butts. On the first day it was a cushion. Silk, with storks. I thought nothing of it. Then there was a wind bell. Then a rack for hanging one’s robes on. This morning, Sect Master, it was two vases and a gong.”\n\nShe glances at the door. Elder Sister Qing goes by with her tea towel, extremely slowly, gazing at the ceiling.\n\n“Nobody has said one word to me. They are all being so *careful*. Yesterday Qing asked if I was finding the air good.”`,
          { by: "2o", say: [
            `“I asked Kang. She was hurt. She says that she has not told a soul, only the wall on the thirtieth, where she was working, and that somebody may have been sitting on the other side of it eating his lunch. She has offered to take the wall down.” She presses the burnt palm to her cool cup. “So they know that there is *something*. They do not know what. They are leaving it presents, as one does for a large animal.”`,
            `“Kang tells everyone that it is yours. She does not add anything. She says ‘It’s the Landlord’s,’ and winks, she is quite incapable of winking, it involves her entire head. So the valley has concluded that you are building something for *me*, and that I am not to be told.” She presses the burnt palm to her cool cup. “They are helping you to surprise me. The storks are for you to give me. I am to be astonished.”`,
            `“Kang said to somebody that you would have to ask the goats. It was a joke. She is not used to being quoted. Half the lower terraces have been up the hill with turnips, asking them.” She presses the burnt palm to her cool cup. “{nick} has put on weight. And the goats have told them, I suppose, as much as goats do; that there is something up there, that it has a wall, and that it is good to eat.”`,
          ] },
        ],
        ask: "She leans in. There’s hay in her diadem. “What does one do in a hut, {name}, with a gong?”",
        answers: [
          { label: "“Beat it when dinner’s ready.”", tone: "neutral", reply: `She sits back. It has never struck her that the gong might be for anything. “One would stand in the door,” she says slowly, “and hit it, and shout.” Her hand has moved a little on the table, trying the swing. “My mother used a pan.”\n\nShe hears what she has said, and so do you. Outside, Qing’s footsteps have stopped altogether. “It may stay,” says Yun Xi, rather quickly. “The gong. On trial.”` },
          { label: "“Give the cushion to {nick}.”", tone: "demon", reply: `“It is *silk*. It took somebody all winter.” But she’s seeing it: {nick}, among the storks, with one hoof tucked under. She puts her sleeve in front of her face.\n\nYou hear later what she did. She carried it up herself, and sat on it for an hour first, with her eyes shut, so that she could tell whoever it was that it had been a comfort. Then she let the goat have it.` },
          { label: "“Keep them safe. Somebody meant them.”", tone: "righteous", reply: `“Yes. That is what makes it so dreadful.” She turns her cup a quarter round. “If I say that I do not want a gong, some person who has been thinking about that gong for a week will go home and be quiet at supper.”\n\nSo there’s a tarpaulin now, behind the hut, with stones on the corners, and everything goes under it. She’s written down who she thinks each one is from. She has got nearly all of them right.` },
        ],
      },
      needs: [
        { kind: "resource", key: "wutong_wood", effort: 2, use: "a ridge beam two can lift" },
        { kind: "herb", key: "goldmillet", qty: 12, use: "straw for the second thatch" },
        { kind: "resource", key: "snow_leopard_pelt", effort: 1, use: "to give the goats second thoughts" },
      ],
      beside: { skill: "logging", minutes: 20 },
      asides: [
        {
          id: "yunxi_u3a",
          line: `I own eleven pairs of shoes. I have just remembered them. They are all white, and they were all presents, and I have been up this hill for a month without a thought of them. *She looks down at her toes, which are green.*`,
          replies: [
            { say: "Shall I fetch you some?", back: `If you do, I shall throw them to the goats, one by one, and watch you mind. *She curls her toes in the leaf-mould.* I had a pair of straw ones once. I went through them in a month. My mother said it was like shoeing a storm.` },
            { say: "Your feet are blue.", back: `They are always blue. It is the one thing that the poets leave out. Hand me the saw, and then put your boot next to them. No. Nearer. You give off quite a useful amount of heat.` },
          ],
        },
        {
          id: "yunxi_u3b",
          line: `The second mule came today. Chi Lian has itemised the treaty by clause. It appears that they ate the clause about goats first. She calls it “a legal mind at work” and wants to know if the small one is for hire.`,
          replies: [
            { say: "She misses the argument.", back: `Of course she does. So do I. Forty years, and I have gone and *agreed* with her. *She stops sawing.* I wrote back that the hat had never had cherries. It is quite untrue. She will be up all night with the milliner’s receipts.` },
            { say: "Hire her out. Pay the bill.", back: `{nick}? As counsel? *She considers it with real attention.* She is patient, she cannot be flattered, and she eats the evidence. Half the magistrates on this river would be out of a place.` },
            { say: "Show her the hut some day.", back: `She would say that she had seen bigger hats. She would sit down in it all the same, and be very rude about the draught, and I should not be able to get rid of her until morning. *Presently.* It wants a second stool.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Shaping the ridge beam",
        start: `It wants to be flat beneath and round on top, and as long as you lying down with your arms up. I did measure. You were asleep.`,
        mid: [`With the grain! It will tell you where it wants to open.`, `Look at the size of that chip. I am keeping that chip.`, `Shout if you see her near the food. All of this is food.`, `I have splinters in places that the sutras do not name.`],
        splendid: `As straight as Elder Sister Qing. Put your end up on your shoulder; no, the left; now walk. We are carrying a *house*, {name}.`,
        fair: `One end is a little plumper than the other. That end can go over the stove, where it will be appreciated.`,
        poor: `It has a wander in it. So has the path, so have I, and we shall say that it was grown for the place.`,
      },
      close: {
        place: RIDGE,
        pages: [
          `The new roof is on. The snow leopard’s skin hangs over the ridge pole, all teeth, to put the fear of death into goats. {nick} looked at it for a good minute, walked up the drystone corner as if it were a stair, and went to sleep on it.\n\nSo Yun Xi is up there too, astride the beam, with her skirts round her knees and a mouthful of twine. “GET DOWN OFF THAT!” she’s bellowing round the twine. “I’ll have your ears for a PURSE, you wall-eyed, thieving, POT-BELLIED...”\n\n“Is that a swear?” says somebody.`,
          `It’s a very small girl with no front teeth. You know her: she’s the last of nine from the lowest terrace, and she waves so hard at processions that she falls over. She’s called Luo. She has climbed a hundred and eight terraces and then the goat path, and she hasn’t bowed, because she’s carrying a little bowl of sand in both hands with three lit sticks of incense in it, and she’s concentrating.\n\n“It’s my turn,” she explains. “We take turns.” And she trots straight past you, round behind the thorn tree, where neither of you has had any reason to go.`,
          `There’s a flat stone there, swept clean. There are forty or fifty bowls on it. There are oranges, and rice, and paper lotuses with pebbles on them, and it all smells of sandalwood, and somebody has lettered a sign: *The New Shrine*.\n\nYun Xi has come down off the roof. She stands with the straw in her hair and looks at it. She came up here to have one place where she wasn’t holy, and they’d been burning incense to it since the first wall.\n\n“You’re not supposed to know,” Luo says kindly. “Is {nick} holy as well? She ate my orange.”`,
        ],
        ask: "Yun Xi gets down on her bare heels among the bowls, so that her face is level with the child’s. “It is not a shrine,” she manages. “What is it, then?” says Luo, and turns to you for a sensible answer.",
        answers: [
          { label: "“It’s a house. She’s going to live in it.”", tone: "righteous", reply: `Luo looks at the hut. She looks at the Saintess. “But she’s got one,” she says. “With pillars.”\n\n“That one belongs to everybody,” says Yun Xi.\n\nLuo thinks hard. She’s the ninth of nine; there’s not a spoon at home that’s hers. “Oh,” she says, in quite another voice. She picks up her incense and blows it out, and wipes the bowl with her sleeve, and holds it up. “It’s a soup bowl really,” she says. “You’ll want one.”` },
          { label: "“It’s a secret. Can you keep one?”", tone: "neutral", reply: `Luo can. She crosses her heart and spits through the gap, and the spit goes an impressive way. Yun Xi asks, with real respect, how it’s done, and is shown.\n\nIt turns out that Luo keeps a secret beautifully all the way down to the thirtieth terrace, and then until supper. After supper she tells her grandmother, because her grandmother is deaf. She has to tell her quite loudly.` },
          { label: "“It’s where she comes to swear at goats.”", tone: "demon", reply: `Joy spreads over Luo’s face like jam. “Teach me one,” she breathes.\n\nThe Saintess of the Azure Mist looks to left and right. Then she leans in and whispers a word: a very little one, she’ll assure you afterwards, hardly a word at all, the sort you’d use on a hen. Luo says it over. She goes home saying it to every step, a hundred and eight of them, and by lamp-lighting there isn’t a child on the terraces who doesn’t know it, or where it came from.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ IV */
    {
      title: "Ten Thousand Days Owing",
      open: {
        pages: [
          { by: "3c", say: [
            `Luo told nobody. She only went home and said that she needed a bowl, one bowl, that was hers; and when her mother asked why, she said, “The Fairy’s got a house and she hasn’t anything to put in it.” Her mother sat down on the step with her apron over her head. That was in the morning. By dark it was all the way up to the hundred and seventh terrace, and people were standing about in the lanes with lamps, talking quietly, as they do when there’s been a birth.`,
            `So now the deaf grandmother knows, and therefore everybody does. “A HOUSE?” they’d heard her shouting, from three terraces off. “WHO’S GOT A HOUSE? THE FAIRY? WHAT DOES SHE WANT WITH A HOUSE, HASN’T SHE GOT... OH.” And then for a long time nothing at all, which the neighbours say was the worst part. By dark people were standing about in the lanes with their lamps, talking quietly, as they do when there’s been a birth.`,
            `The schoolmaster asked Luo where she’d learned that word, and Luo said, “Off the Fairy, at her house,” and the schoolmaster, who’d had the cane in his hand, put it down. “She’s got a house?” he said. “What’s wrong with the...” And he’s not a stupid man; you could see it reach him, they say. By dark people were standing about in the lanes with their lamps, talking quietly, as they do when there’s been a birth.`,
          ] },
          `Now Elder Sister Qing has come up the goat path in person, breathing through her nose. She steps round {nick}, who’s finishing the second roof. She has a scroll under her arm.\n\n“Every family owes the guardian one day’s labour in the year,” she says. “A hundred and eight families. A hundred years. You’ve never called it in. That’s ten thousand eight hundred days, and it’s been weighing on people. Well, now they know how they’re going to pay it.” She unrolls the scroll on top of the wall. “They’re coming on the ninth. All of them. The carpenter’s drawn it up.”\n\nIt has three storeys. It has blue tiles, a hall for receiving in, and eleven doors. Down in one corner, very small, is a square, with a note beside it: *old goat-hut (to be cleared)*.`,
          `Yun Xi looks at the little square for some time.\n\n“I cannot send them home,” she says. “I ruled on it myself, in the matter of the two buckets. To refuse a debt is to say that the other man’s days are worth nothing.” She has both hands in the sleeves of the blue jacket. “And if I let them do it, I shall have a hall for receiving in.”\n\n“House-raising,” says a voice. It’s Kang, behind the wall, on her bucket. “When we was poor. You’d got your walls up, and no roof on, everybody come. One day. They shout at you, and you feed ’em, and there’s no thank-yous, on account of it’s their turn next.” She bites her onion. “You *feed* ’em, though,” she says, and looks at Yun Xi’s hands. “Can you cook?”\n\nEveryone there who has ever tasted Yun Xi’s soup looks at something else.`,
        ],
        ask: "Qing turns to you, with the last of her patience. “Sect Master. Talk some sense into her.” “About what?” you ask. “I’m not particular,” says Qing.",
        answers: [
          { label: "“One day, one house. This one.”", tone: "righteous", reply: `“This?” says Qing. She walks round it, once. She puts her hand on the wall, and you see her feel the lean of it, and look for the joint that isn’t covered, and not find one. She’s terrace-born herself.\n\n“Who built this?” she says.\n\n“I did,” says Yun Xi. Qing takes the tea towel off her shoulder and folds it, and unfolds it. “It’s got no shingles on,” she says at last, very gruffly, and rolls the palace up again. “They can do shingles.”` },
          { label: "Show the scroll to {nick}", tone: "demon", reply: `She starts with the hall for receiving in. She goes through the second storey with every sign of appreciation, and Qing says “Shoo!” once, but only once, and not loudly, and without moving her arm.\n\nWhen there’s nothing left but the bottom corner, {nick} sniffs at it and lets it fall. Yun Xi picks it up. It’s about as big as a playing card. *Old goat-hut*, it says. She puts it in her sleeve. “I have the plans,” she tells Qing. “They may come on the ninth.”` },
          { label: "“How much salt goes in for three hundred?”", tone: "neutral", reply: `“None,” say Qing and Kang together.\n\n“I have been told that I am heavy-handed,” says Yun Xi, with dignity.\n\n“I had a bowl of yours at the spring rites,” says Kang. “I was up all night. I drank the horse trough.” There’s an appalled hush. Nobody has ever told her. For a hundred years they’ve been finishing their bowls and thanking her with tears in their eyes. Yun Xi looks from one to the other. “*All* of you?” she says. Her eyes have begun to shine. “It is really as bad as *that*?”` },
        ],
      },
      needs: [
        { kind: "resource", key: "world_tree_bark", effort: 2, use: "shingles; they’d break a goat’s teeth" },
        { kind: "dish", key: "sturgeon_hotpot", qty: 8, use: "in case of the soup" },
        { kind: "resource", key: "vulture_quill", effort: 1, use: "to write 108 plain invitations" },
      ],
      beside: { skill: "cooking", minutes: 25 },
      asides: [
        {
          id: "yunxi_u4a",
          line: `I have written a hundred and eight invitations. They say, “Come on the ninth. Bring a hammer. There will be soup.” Qing says it is the most frightening thing that I have ever put my seal to.`,
          replies: [
            { say: "On account of the soup?", back: `She had wondered if one could *hint*. I said that they were welcome to bring their own spoons, and she said, “It isn’t the spoons.” I am very fond of her. I do not think I had noticed, before this month, how funny she is.` },
            { say: "Leave the seal off.", back: `*She stops stirring.* Then who would it be from? ...“Yun Xi, up the hill.” Would they know who that was? *Her brush is already out.* I shall have to do them all again. Oh dear. Hold this spoon.` },
          ],
        },
        {
          id: "yunxi_u4b",
          line: `What does one wear? I have eleven robes for being looked at in. I put on the plainest, and Kang said, “Whose funeral?” But the jacket is... People may ask me whose it was, you see.`,
          replies: [
            { say: "And what would you say?", back: `That it was my brother’s. *She stirs.* It is four words. I practised them on the kettle. The kettle was very good about it. I expect that I could do it, if somebody asked me while I was busy.` },
            { say: "Wear it. Roll the sleeves up.", back: `He did. To here. *She pushes one up past the elbow and regards her own forearm: flour, a burn, a scratch from the thorn tree.* That is not a saint’s arm. You may kiss it, if you are quick, before Qing gets back with the pepper.` },
            { say: "They’ll all be looking at the soup.", back: `*She laughs so suddenly that a good deal of it goes on the floor.* Then I shall put in another handful, and be perfectly invisible.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Soup for three hundred",
        start: `I shall chop. You will stand between me and the salt. If I say that I am only going to *look* at it, you are to be firm.`,
        mid: [`It tastes of hot water and good intentions. A pinch? One?`, `Stir from the bottom! There is a turnip down there on its own.`, `That was not my hand. That was the mist. I shall speak to it.`, `Qing has tasted it. She is still upright. Go on.`],
        splendid: `*She tastes, and frowns, and tastes again.* It is... Sect Master, it is *nice*. I hardly like to serve it. They will think that I am ill.`,
        fair: `It is a little fierce at the end. That is as it should be. They would only worry if it wasn’t.`,
        poor: `I turned my back upon it for one moment. *She looks into the pot.* Well. They are a brave people. They have come through worse.`,
      },
      close: {
        pages: [
          `They come over the brow on the morning of the ninth, all of them, three hundred and more, in their festival clothes, with their hammers in embroidered bags. There’s an ox with rosettes on. They’ve practised a hymn.\n\nThey see a hut with no roof to speak of. They see a woman in front of it in a patched blue jacket, with her sleeves shoved up and a ladle in her fist, and she’s got no shoes on. In a hundred years nobody has seen her feet. And because they can’t think what else to do, three hundred people go down on their knees, together, in what fourteen goats have been leaving there since the spring.`,
          `The Fairy opens her mouth. You see her reach for the right words, the ones with the pins in. And you see her look at the carpenter, in his good silk, up to the wrists in it, holding his face very still.\n\n“GET UP!” roars Yun Xi. It comes off the hill on the other side and back again. “What d’you want to go and kneel in THAT for? Look at the state of you! There’s a roof wants doing, and the soup’s going cold, and WHO’S PUT RIBBONS ON THAT OX?”\n\nNobody breathes. Then right at the back, carried over the brow in a chair by two grandsons, Granny Wen begins to laugh. She laughs until she has to be thumped. “There she is,” she says, wiping her eyes. “Oh, there she *is*. Well? You heard her! Get up!”`,
          `By noon they’ve forgotten to be afraid of her. By two the carpenter has told her that she holds a ladder like a dead woman, gone white, thought it over, and told her again. They put the shingles on. They argue about them. The soup is what it is, and nobody thanks her for it, and a man from the ninetieth asks if there’s any water.\n\nAt sunset Granny Wen has a rice jar carried up. She digs in it to the elbow and brings out a ledger wrapped in oilcloth. A hundred years of days are written in there, terrace by terrace. She strikes a line under them. Then she turns back to the very first page and holds it to the light.\n\nAbove the first debt is another one, on the other side, in ink gone brown. *Yun family, sixty-first terrace. One goose. Owing.*`,
          `“You were eight,” says Granny Wen. “It was my grandmother’s goose. She never would let it go.”\n\nYun Xi has stopped moving. “You knew,” she says.\n\nThey all did. They always have. Who she was, and which door she ran out of, and why there’s never a weed on the sixty-first. For a hundred years they’ve looked the other way whenever they passed it, so as not to shame her, and told the children not to ask. “We thought you’d sooner we didn’t say,” says the carpenter to his boots.`,
        ],
        ask: "She’s got her hand spread over the page, over the goose. Three hundred people are studying the insides of their bowls. She looks round for you.",
        answers: [
          { label: "“You’d better pay for that goose.”", tone: "demon", reply: `A sort of gasp goes round. And Yun Xi laughs, and then it isn’t altogether laughing, and she wipes her nose on her brother’s sleeve in front of everybody.\n\nShe goes down to the market herself, the next week, and queues, and comes back up the valley with a live goose under her arm that bites her all the way to Granny Wen’s gate. Granny Wen feels its breast. “Thin,” she says. Then she gets out the brush and crosses off the last debt on the terraces, and neither of them can see very well to do it.` },
          { label: "“Tell them about Qiao.”", tone: "righteous", reply: `For a moment you think you’ve got it wrong. Then she sits down on the milking stool, with the ladle across her knees.\n\n“My brother Qiao,” says Yun Xi, in the voice she was born with, “was the second-fastest on these walls, and the worst liar in the valley.” She talks till the stars are out. And when she stops, Granny Wen says, “My great-aunt was sweet on him. She kept a button.” Yun Xi turns to her. “He *lost* that button,” she says. “He got such a *hiding* for that button.” And she’s off again.` },
          { label: "Put the ladle back in her hand", tone: "neutral", reply: `Her fingers close on it. She looks at it, and at the pot, and at three hundred faces, any one of which would do anything in the world for her, if they could only think what.\n\n“Who’s empty?” she says. It’s the terrace voice, but rough, and not loud.\n\nThere’s nobody on that hill who wants any more of that soup. Every single bowl goes up. She goes round to them all, one after another, and it takes her till the moon’s over the ridge, and she says every name as she fills it. She gives the carpenter extra.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ V */
    {
      title: "The Step",
      open: {
        place: TERRACE,
        pages: [
          `The house has four walls, a stove, a window as big as a tray, and a roof that has beaten two goats and broken a third’s tooth. What it hasn’t got is a door. She sent everybody home before they got to that. “That part I shall do,” she’d said, and they’d gone off quite happily, calling her things.\n\nIt’s been eleven days. There’s a blanket nailed across the hole. She’s waiting for the right wood, she says; then that the wood wants to settle; then that it’s an unlucky week for hinges. This evening there was nobody on the ridge at all but {nick}, who’d eaten the blanket.`,
          `You find her on the sixty-first terrace at midnight, on her knees, weeding by the light of the moon. She’s been doing it for a hundred years, so that nobody should see. They’ve left her a lantern now. They’ve left her a second trowel as well.\n\n“I need to ask you for something,” she says, “and it belongs to you, so I must do it properly.” It’s true: this ground is Cloudpeak’s, she signed it over herself. She pulls back the moss with both hands, like turning down a bed, and there’s a long grey stone, worn in the middle like a spoon.\n\n“That is my mother, mostly,” says Yun Xi. “In and out. That is my father’s heel, he came down hard. I am not on it. I used to jump.”`,
          `She sits back. In the lantern light she looks tired, and about twenty.\n\n“It is not the wood,” she says. “It is a good door. It has been leaning behind the thorn tree since the tenth. It is something about doors, and I would like to tell you, and I find that I cannot do it sitting still.” She works her fingers under one end of the stone and tests it, and it doesn’t so much as shiver. “I thought perhaps when we have got it up the hill. It must weigh as much as an ox. I should think that one could say almost anything, carrying that.”`,
        ],
        ask: "She wipes her hands down the jacket and makes you a formal bow, one landholder to another, from the knees. “It is your ground, Sect Master. May I have my own doorstep?”",
        answers: [
          { label: "“It was only ever in my keeping.”", tone: "righteous", reply: `She nods two or three times. She seems to be having trouble with the next bit of the ceremony.\n\n“I gave it to you because I thought, he will put something sensible on it,” she says. “Beans. And then it would be over. And you never did. You walked round it. I have seen you do it.” She puts the second trowel in your hand and shuts your fingers on it, dirt and all.` },
          { label: "“It’ll cost you a goose.”", tone: "demon", reply: `She gives a great unladylike snort, and has to look over her shoulder in case the lanes heard it.\n\n“I am going to be in debt for geese,” she says, “until I am *three hundred*.” But she spits in her palm, and holds it out, and shakes on it hard, like a farmer at a fair. She keeps hold of your hand rather longer than a farmer would. “Done. Now get round the other end, landlord, and mind your back.”` },
          { label: "Pick up the second trowel", tone: "neutral", reply: `You start at the far end. It’s in deep. You work along towards each other, not talking, while the lantern burns down and the frogs begin again; and somewhere near the middle your trowel knocks against hers.\n\n“Somebody else ought to have had that one,” she says. She means the trowel. “I used to think so every time. I had it all worked out, who would be on that side, and what he would be complaining of.” She goes on digging. “You do not complain nearly enough.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "salamander_skin", effort: 2, use: "hinges that won’t freeze" },
        { kind: "resource", key: "nether_silver", effort: 1, use: "a latch that clicks" },
        { kind: "resource", key: "immortal_wood", effort: 1, use: "a bar for the inside" },
      ],
      beside: { skill: "forging", minutes: 25 },
      asides: [
        {
          id: "yunxi_u5a",
          line: `It has to *click*. That is the whole purpose of a latch. Nothing in the pavilion clicks, it all just parts, like curtains, like courtiers. I want to hear it and know that I did that. *She tries it by her ear.* No. That was a cough.`,
          replies: [
            { say: "What did yours sound like?", back: `*She doesn’t ask which.* Tock. And then a rattle, because the pin was loose, and then Mother saying that somebody ought to see to that pin. Nobody ever saw to it. ...Make it a very little loose, {name}. If you can.` },
            { say: "Lock or latch?", back: `Oh, a latch. A lock is a question of who has the key. *Click.* There! Do it again. *Click.* I shall be up half the night. I shall wear it out before there is a door on it.` },
            { say: "Try it a hundred times more.", back: `I am at sixty. *Click.* The mist has gone to wait outside. It says that it has always been able to get in anywhere, and that it does not care for my tone.` },
          ],
        },
        {
          id: "yunxi_u5b",
          line: `A parcel from the Gorge. No bill. It is a door-knocker, brass, a goat’s head with the ring through its mouth. It has my face, {name}. She has had somebody *model* it. It is looking down its nose at me.`,
          replies: [
            { say: "Will you put it up?", back: `It is an outrage, and it is very good casting. *She turns it to the light.* She has remembered the ladle on the brow. I never wrote to her about that. She must have come up and looked at them herself. All that way, in those shoes.` },
            { say: "Was there a note?", back: `“So one can tell whose house it is.” I read it several times, looking for the insult. *She polishes the nose with her cuff.* I do not believe there is one. It is most unlike her. I hope that she is well.` },
          ],
        },
      ],
      make: {
        kind: "garden",
        title: "Lifting the step",
        start: `Gently. There is a hundred years of root under there, and I put in most of it. The clover first. Tell it that it can come back.`,
        mid: [`Wait. There is a toad. Good evening. We are only borrowing the roof.`, `That is not a weed, that is Mother’s chives. Look! It is still *going*!`, `A little water, there. It will let go if it is asked.`, `I can feel the corner. I know that corner. I have had that corner in my shin.`],
        splendid: `Up it comes, and not one stem broken. I have the chives safe in my sleeve. Take the other end, and do not look at me just yet.`,
        fair: `We have made rather a mess of the clover. It will forgive us. It is much the most forgiving thing on this terrace.`,
        poor: `Well, it is up, and so is everything else. *She stands in the ruins with a clump of chives in each hand.* I shall say that it was badgers.`,
      },
      close: {
        place: RIDGE,
        pages: [
          `It takes till dawn to carry it up. She talks the whole way, about anything at all: Kang, the ox, how to get salt out of a soup. It isn’t until the step is down, and bedded, and she’s rocked it home with the heel of her hand; until the door’s on its hinges, with the latch and the bar and the terrible brass goat, and there’s nothing left to do, that she runs out.\n\nShe stands on the step with her back to you.\n\n“When I was twenty I went up to Azure Peak, to beg for grain,” she says. “They kept me on the stair three days, and gave me a bowl of rice. One. I carried it home in both hands.”`,
          `“It was the middle of the day. Our door was shut. We never shut it, nobody did, there were five of us and a stove.” Her voice is quite ordinary. “I could not open it. I had my hands full. So I stood here, and I knocked. I knocked at my own house, with my foot, and I said, it is me, let me in, I have got some rice.”\n\nBelow you the valley’s chimneys are just starting to smoke.\n\n“Qiao was up on the bank with the spade. He had gone to begin. It was he who had shut it.” She stops, and goes on. “To keep the goats off her.”`,
          `You don’t say anything. She puts out a bare foot and moves a crumb of earth off the step.\n\n“It is a perfectly sensible thing to have done,” says Yun Xi. “And after that there was nobody to mind the goats, so they went up the hill.”\n\nThey’re behind you in the wet grass, fourteen of them, pulling at the thyme. Every one has the white ladle on her brow. You think of the three chests of letters; of forty years, and two realms, and a treaty.\n\n“Mother called it the ladle,” she says. “I knew them the first time I ever came up here. They came over to see if I had anything. And I wrote to Chi Lian that I had never set eyes on them in my life.”`,
        ],
        ask: "She lifts her hand to the brass ring, and it stops there, a finger’s width away. “How very silly,” she says. “I *built* it. I find that I do not think I can knock.”",
        answers: [
          { label: "“Then don’t. Not today.”", tone: "neutral", reply: `“No,” she agrees, after a little. “It will still be a door tomorrow. That is what I like about it.”\n\nShe sits down on the step instead, in the spoon-shaped place, and tucks her feet up. There’s room for one more, just. So that’s how the house gets its first use: two people outside it, with their backs against the wood, not going in. The sun comes over the ridge. {nick} comes over too, and lies down across both your feet as if she’d been told to.` },
          { label: "Lift the latch, and let the goats in", tone: "demon", reply: `It clicks. The door swings, and {nick} goes by you with her chin up, straight over the step, and then the old one with the broken tooth, and then all of them, shoving, in the order goats have, fourteen of them into one clean new room.\n\nYun Xi has both hands over her mouth. You’re afraid of what you’ve done. Then somebody in there knocks over the stool, and she makes a noise you’ve never heard, half a shout. “Not on the BED!” she cries, and she’s over the step herself and in among them, up to the waist in goats, hitting out with a blanket, crying and swearing and calling them by names that no goat has answered to for a hundred years.` },
          { label: "“You go in. I’ll knock, you shout.”", tone: "righteous", reply: `She has to climb in by the window, because she won’t touch the ring. You hear her land. You wait a bit, and take hold of the brass goat, and knock.\n\nThere’s nothing at all for so long that you nearly speak.\n\n“It’s OPEN!” yells a voice from inside. It’s cross, and it’s broad, and it’s older than hers. “What’re you knocking for? Were you brought up in a FIELD?”\n\nThen silence. When the latch does click she’s standing there with her fingers on her lips, staring at you. “That was her,” she whispers. “{name}, that was *exactly* her. Go out and do it again.” You do it eleven times.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ VI */
    {
      title: "Room for One",
      open: {
        pages: [
          `“I have a favour to ask,” says Yun Xi, “and I am afraid that it is a rude one.” It’s the last day of autumn, still and yellow. She has a bundle under her arm, and she’s gone rather pink.\n\n“I should like to sleep in it. Tonight. By myself.” It all comes out in a rush. “Not Qing outside the screen, or the mist. Not even you, {name}, and I like you there extremely. I have never spent a night in a house with nobody else in it. Not once, in a hundred and twenty years. I want to put my cup down, and go to sleep, and find it where I left it. And in the morning you are to come up to breakfast, and I shall be quite insufferable. Do you mind?”`,
          { by: "4c", say: [
            `You carry her blankets up. Somebody’s been busy: there’s a crock of eggs on the sill and an armful of split pine. The goose has come up, too, by itself. Granny Wen gave it a week and said that it wasn’t worth its corn, and it walked straight back out of her yard and up a hundred and eight terraces, and bit a man on the way. It’s sitting in the porch. {nick} has already lost a tuft.`,
            `You carry her blankets up. Somebody’s been busy: there’s a crock of eggs on the sill and an armful of split pine. And beside the eggs, in a twist of paper, there’s a button. It’s horn, with a chip out of it. Granny Wen has been through her great-aunt’s workbox. Yun Xi looks at it on her palm. Then she sits down on the stool, there and then, and finds a needle in her cuff, and the blue jacket shuts at the neck for the first time in a century.`,
            `You carry her blankets up. Somebody’s been busy: there’s a crock of eggs on the sill, an armful of split pine, and a row of bowls. There must be thirty, none of them matching. People have been leaving them since the ninth; they say they’ve brought them back, and she can’t make them see that she never lent any. She’s given up. She’s put up a shelf for them. It isn’t level.`,
          ] },
          `It’s when you go for water that you notice the goats. All fourteen are standing against the south wall with their heads down, in a row, pressed up to the stones. Nobody has called them. {nick} doesn’t even look round.\n\nKang has come up to see about the shelf. She sniffs, facing north, where the sky’s the colour of a slate. “Shutter that side,” she says.\n\n“The mist stops at the edge of the grass,” says Yun Xi. She’s looking north as well. “I have no say in the weather up here. If it comes, I cannot ask it to go round.” She seems, if anything, rather pleased. “It will just have to be a house.”`,
        ],
        ask: "She stands in the middle of the floor, and turns right round, counting on her fingers. “One room, one stool, one bed, one door, one woman. What have I forgotten?”",
        answers: [
          { label: "“A light outside. Just in case.”", tone: "righteous", reply: `“In case of what? There is nobody up here. That is the beauty of it.” But she’s taken the lantern down off its peg already, and she’s looking at the wall by the door, and there’s a nail there, just at the right height, where neither of you remembers putting one.\n\n“Kang,” says Yun Xi. Kang’s examining the ceiling. “You’ll want it,” says Kang. “Not for you. It’s so’s the house knows where it is.”` },
          { label: "“A second bowl.”", tone: "neutral", reply: `“I shall be *alone*,” she says. “That is what the word means.” But she goes and gets one, and sets it upside down next to hers. She stands looking at the two of them.\n\n“It is odd,” she says. “One bowl looks like a person who has been left. Two looks like a person who is out.” She moves hers a little to the left. “There. You are out.”` },
          { label: "“Nothing. Go in, and shut it on us.”", tone: "demon", reply: `Her whole face lights up. She takes you by the shoulders, turns you about, and marches you over the step, and Kang after you, bucket and all. She stands in the doorway with her chin raised.\n\n“Good *night*,” says Yun Xi, with enormous relish, and closes the door in your faces. *Click.* There’s a pause. *Click*, and she’s looking out. “I only wished to see if you were still there,” she says. “Go away.” *Click.*` },
        ],
      },
      needs: [
        { kind: "resource", key: "storm_pine", effort: 1, use: "a shutter for the north side" },
        { kind: "resource", key: "ghost_lantern", effort: 2, use: "a light that snow can’t put out" },
        { kind: "dish", key: "lantern_congee", qty: 6, use: "supper for one, she says" },
      ],
      beside: { skill: "hunting", minutes: 25 },
      asides: [
        {
          id: "yunxi_u6a",
          line: `The tracks are all going down. Look. Hare, fox, hare, something large that I do not know; and nobody is chasing anybody. *She stands up and brushes off her knees.* I have never seen a fox mind his own business before.`,
          replies: [
            { say: "It’ll be bad, then.", back: `I believe so. My father would have counted the wood. *She’s silent for a few steps, moving her lips.* Two hundred and six. I seem to have done it on the way out, without telling myself.` },
            { say: "Sleep there another night.", back: `And have it say “fair-weather” over the door? No. If it is going to fall down, I would like to be inside, to hear what Kang’s wall says to it. I expect that it will be rude.` },
          ],
        },
        {
          id: "yunxi_u6b",
          line: `I keep thinking of what I shall do with a whole evening. I shall sit on the left. Then, if I like, I shall sit on the right. I may talk aloud to myself. I may find out what I sound like when nobody is being soothed by it.`,
          replies: [
            { say: "Tell me what you find out.", back: `At breakfast. There may be some things that I leave out. *She walks on.* I am a little afraid that it will be very dull in there, {name}. That I shall shut the door, and it will turn out there was only ever the Guardian.` },
            { say: "You’ll talk to the kettle.", back: `Naturally I shall talk to the kettle. One is alone, not *uncivil*.` },
            { say: "You’ll read that novel again.", back: `I have packed all six volumes. In a sutra cover. *Pause.* There will be nobody there to see it. I could take the cover *off*. *She has stopped dead in the snow-light, a hand on your arm.* I could read it on my *back*, with my feet up the *wall*.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Reading the sky",
        start: `My father could tell you tomorrow from the way that the stars were sitting. I have only ever had to ask the mist. Lie down here and help me look.`,
        mid: [`That one is shivering. That is wind, high up.`, `There is a ring about the moon. Count the stars inside it. That is how many hours.`, `Closer, please. I am using you for warmth and for astronomy.`, `He always said the Goose was up when it was nowhere near. I think he only liked the word.`],
        splendid: `From the north, at midnight, and it will lie for three days. I would put my seal to it. Oh, he would be so *pleased* with us.`,
        fair: `Something is coming, some time tonight, from over there. I grant you that the goats had got as far as that.`,
        poor: `I make it a mild evening with a chance of figs. *She sits up, with frost in her hair.* We shall ask the goats.`,
      },
      close: {
        place: STORM,
        pages: [
          { by: "6o", say: [
            `You meant to leave her to it. But at midnight the snow is going past sideways, and you’re on the goat path with a rope round your waist, telling yourself that you’ll only look to see if the chimney’s drawing. You’d have gone straight over the edge of the Gorge if it weren’t for the light. It hangs there in all that howling white, small and green and perfectly steady, on Kang’s nail. And there’s a noise with it, clang, clang, clang. Someone’s beating a gong.`,
            `You meant to leave her to it. But at midnight the snow is going past sideways, and you’re on the goat path with a rope round your waist, telling yourself that you’ll only look to see if the chimney’s drawing. You can’t see your own hands. You find the house by the noise, clang, clang, clang, somebody beating a gong as if she meant to break it. You’re out, you remember; there’s a bowl. You put your head down and walk towards it.`,
            `She told you to go away. You’ve gone as far as the hundred and eighth terrace. At midnight the snow is going past sideways, and you’re back on the goat path with a rope round your waist, working out what to say when she’s furious. You can’t see your own hands. You find the house by the noise, clang, clang, clang, somebody beating a gong as if she meant to break it; and when you fall against that door, it isn’t even shut.`,
          ] },
          `“IN!” An arm comes out and gets you by the collar. “In, in, in, mind the hens!” The door bangs to behind you, and there’s no wind.\n\nThere are nineteen people in there. There’s a string of salt-carriers and a hen-seller with his crates. There’s a very wet courier from the Crimson Gorge, clutching an oilskin packet. They’re on the bed and under it. The walls don’t so much as hum. And next to the stove there’s a girl in the white of Azure Peak, sixteen at most, with her boots off and her bare feet in Yun Xi’s lap, being rubbed with goose fat by a woman in a patched blue jacket with her hair coming down.`,
          `“I’d been out there three hours,” the girl’s telling everyone. Her teeth are knocking together. “I couldn’t feel my hands. I didn’t think that anyone would *come*. And I only knocked once, and she’d got it open.” She has never seen the goat woman before. She’s heard about these parts, though. “Aren’t you scared, living right on top of the Guardian? They say that she’s ever so grand. They say she’s got ice for blood, and she makes our envoys walk up a hundred and eight steps.”\n\n“Does she,” says the goat woman. She pulls a dry sock on to the girl’s foot, and then the other one. She ladles something into a bowl and holds it out. It’s rice. “Two hands,” she says. “I heard that she’s got cold feet.”`,
          `There’s another knock. Everybody looks at the floor. There isn’t any left. “There’s always knees,” says Yun Xi, and she climbs over eleven people and lifts the latch.\n\nIt’s a good while before she gets back to you. You’re wedged in by the wall with a hen-seller on your one side and {nick} on the other, and she lets herself down into what’s left. She smells of goose fat and wet wool. Her head goes back against the stones.\n\n“That was my whole evening,” she says in your ear. “I sat on the left. I had just decided to go and sit on the right.” Someone’s started snoring. Somebody has got her cup. “Eleven times I have had that door open, {name}. I’ve been counting.”`,
        ],
        ask: "She looks around at them all, the hens, the steam, the socks on the beam. “Do you know,” she whispers, “not one of them has bowed? There is not the *room*.”",
        answers: [
          { label: "“Shift up, goat woman.”", tone: "demon", reply: `She shakes, silently, all down your side. She does shift up, about an inch, on to a salt-carrier. “Budge over,” she mutters to him, in the terrace voice, and he grunts and budges.\n\nThen her cold feet arrive against your shin like two fish. She’s asleep before you’ve got your arm round her, with her mouth open. She snores; not loudly. It’s the sort of snore you could find somebody by, in a fog. The girl from Azure Peak leans over, very carefully, so as not to wake her, and tucks the blanket in.` },
          { label: "“Shall I tell them who you are?”", tone: "righteous", reply: `She thinks about it. She takes a proper look at them: the girl’s got rice on her chin.\n\n“Who am I?” says Yun Xi. It isn’t a riddle; she’s so tired that she really seems to want to be told. So you say it, in her ear. You say she’s the woman with the goats. She has the house at the top of the hill, with one door.\n\nShe goes over it, and she can’t find anything the matter with it. “Tell them that, then,” she says, and puts her head down on your shoulder. “If anybody asks.”` },
          { label: "Take the gong, and go out in her place", tone: "neutral", reply: `“You will freeze,” she says. “I’ll knock,” you say.\n\nSo you stand out there under the green light with your sleeve over your face, and hit that gong till your arm’s dead. Just before dawn two more come in to it, a pedlar and his boy, holding on to one another. You bring them to the step. You haven’t even got your hand to the ring when it clicks, and there she is, with the light behind her and the whole warm reek of the place coming out round her; and for a second, before she sees that it’s you, you find out what it’s like to be let in by her when you could be anybody at all.` },
        ],
      },
    },
  ],
  evening: {
    title: "Nobody at Home",
    pages: [
      `It snowed for three days. On the fourth they dug themselves out and went off, up and down, each by his own road. The girl from Azure Peak swept the floor first. At the turn of the path she looked back and bowed, not low, only as you’d bow to somebody’s aunt; and Yun Xi went inside quickly and moved things about on the shelf.\n\nThe courier had got his packet delivered, in the end. *Received, one roof in a snowstorm, one soup (SALT). Paid in full*, says the Demoness’s bill. She’s signed it. Underneath is written: *I still say that hat had cherries.*\n\nSo now it’s evening, and the ridge is blue, and there’s nobody in the house except the two of you.`,
      { by: "5c", say: [
        `You have the stool, and she has the floor. The stove ticks. The blue jacket is hanging by the door on a peg of its own; she’s told you twice that it isn’t a shrine, it’s a peg. Outside, on the step, the snow has been worn away in the shape of two people. She sits there most mornings. She hasn’t ever used the knocker. When she’s been out for wood she kicks the door, or calls, or waits for the goats to come and shove it for her, and she knows that you’ve noticed.`,
        `You have the stool, and she has the floor. The stove ticks. The blue jacket is hanging by the door on a peg of its own; she’s told you twice that it isn’t a shrine, it’s a peg. {nick} is under the bed. That’s her place now, it’s been given up as lost. The door gets propped open all day to let them in and out, and Yun Xi shouts at them for it. She hasn’t ever used the knocker. She goes in and out with the goats, sideways, in a crowd, and she knows that you’ve noticed.`,
        `You have the stool, and she has the floor. The stove ticks. The blue jacket is hanging by the door on a peg of its own; she’s told you twice that it isn’t a shrine, it’s a peg. You’ve got to be good at knocking. You’ve been the bailiff, and a lost duke, and once a goat, and every time that voice comes roaring out at you, *were you brought up in a field*, and every time it leaves her a little out of breath. She hasn’t ever done the knocking. She knows that you’ve noticed.`,
      ] },
      `She’s been quiet. Now she gets up, and puts some rice in a bowl from the pot, and stands there with it.\n\n“I am just going out,” she says.\n\nShe goes. The latch clicks. You hear her feet cross the step, and after that nothing. The rice pot ticks as it cools. You think of getting up, and stay where you are. It’s a long time. You can hear a goat scratching itself on the corner of the wall.\n\nThen there’s a knock. It isn’t the brass ring. It’s low down on the door, and dull, and there are three of them: it’s a foot.`,
      `You go and lift the latch.\n\nShe’s standing on the stone with snow in her hair, in the last of the light, holding the bowl out in front of her in both hands. She’s got something ready to say, and you can see that it has gone.\n\n“It is me,” says Yun Xi. “I’ve got some rice.”\n\nYou take one side of the bowl. She comes in over the step; she doesn’t jump it, she puts her foot down in the middle, in the worn place. The door shuts. You sit on the floor by the stove, with your shoulders together, and eat it with your fingers out of the one bowl, every grain, and it’s cold, and there’s too much salt in it.`,
    ],
    ask: "Much later, with her feet in your lap, she says to the ceiling: “A house always says the same thing when the door opens. Ours said, ‘Shut it, you’re letting the goats in.’ What does this one say?”",
    answers: [
      { label: "“‘Shut it, you’re letting the goats in.’”", tone: "righteous", reply: `“That’s used,” she says. “That was theirs.”\n\n“It’s good, though.”\n\nShe lies there with it. You can feel her trying it in her mouth. Then the latch rattles, and the door comes open a hand’s breadth, with a white ladle in the gap and one yellow eye; and Yun Xi heaves herself up on her elbow and *bawls* it. It must carry to the sixty-first terrace. It must carry down through the moss.\n\nThe door shuts. She lies back. She’s got hold of your hand very hard. “It does still work,” she says to the ceiling, when she can.` },
      { label: "“‘You’re late. There’s soup.’”", tone: "neutral", reply: `“Late for what? There is no hour. I have not got a clock. I made quite sure that I hadn’t.” She’s frowning up at the beam. “How can a person be late, if nobody had...” And then she sees, and stops.\n\n“Oh,” says Yun Xi. “If somebody was expecting them.”\n\nShe says it over, to the rafters, in the terrace voice, gruffly, with her chin tucked in. She says that the *late* must be rather cross. You think so too. In the morning she’s chalked it up inside the door, at the height of her own eyes, where nobody coming in would ever see it. “It is not for them,” she says. “It is so that I get it right.”` },
      { label: "“‘Who is it?’ As if it could be anybody.”", tone: "demon", reply: `“That is only a question.”\n\n“You never get to ask it.” In the pavilion they’re announced: name, rank, terrace, reason.\n\nShe turns her head on the blanket and looks at you, and goes on looking. “Who is it,” says Yun Xi, trying it. Then with a sort of greed in it: “Who *is* it?” It might be a hen-seller. It might be a girl with frozen feet. It might be a duke, or a goat.\n\nShe gets up in her shift and goes over to the door and puts her cheek against the wood. “Who is it?” she calls out softly, to the whole dark snowy hill, and she waits there on one foot, smiling, to hear.` },
    ],
  },
  thing: {
    name: "The House with One Door",
    glyph: "戶",
    look: [
      "One room of dry stone on the ridge above the mist, one on two and two on one, with a stove, a stool that stays where it’s put, and nobody coming round by the back.",
      { by: "3o", say: ["The gong hangs by the door. It means soup, and strong men have been seen to turn back.", "There’s a silk cushion with storks on it. It belongs to {nick}, and so, it seems, does the corner it’s in.", "Under a tarpaulin at the back are two vases, a robe-stand and a list of whom to thank for them."] },
      { by: "4c", say: ["A goose lives in the porch, paid for in full.", "The blue jacket on the peg shuts at the neck now, with a chipped horn button.", "There are thirty-one bowls on the shelf. No two match, and the shelf isn’t level."] },
      "The step is older than the rest. A brass goat looks down its nose at whoever’s standing on it.",
      { by: "6c", say: ["Most nights the light’s lit, and somebody’s snoring.", "Travellers call it the goat woman’s. They tell each other where to find it.", "If it snows, go towards the noise."] },
    ],
    lifts: ["foraging", "cooking"],
    art: "A tiny squat dry-stone hut with a bark-shingle roof on a bare grassy ridge at blue dusk in snow, a sea of pale mist on one side and red steam rising from a gorge on the other; one small lit window, one plain wooden door with a brass goat’s-head knocker and a worn grey doorstep, a green lantern on a nail, a gong; fourteen white and brown goats each with a white ladle-shaped mark on the brow, the smallest asleep on the roof. Yun Xi small on the step, barefoot, in a patched blue padded jacket too wide for her, black hair loose, holding a bowl in both hands.",
  },
  ends: [
    "In that year a house was raised on the ridge above Azure Mist by the Sovereign, a waller and a woman with fourteen goats, and ten thousand eight hundred days were paid in one. It has one door. Whoever opens it is told to shut it, as they’re letting the goats in.",
    "In that year a house was raised on the ridge above Azure Mist by the Sovereign, a waller and a woman with fourteen goats, and ten thousand eight hundred days were paid in one. It has one door. Whoever comes through it is told that he’s late, and that there’s soup.",
    "In that year a house was raised on the ridge above Azure Mist by the Sovereign, a waller and a woman with fourteen goats, and ten thousand eight hundred days were paid in one. It has one door. Whoever knocks at it is asked who he is, with every appearance of interest.",
  ],
  later: [
    {
      who: "yunxi",
      talk: {
        id: "yunxi_ul_cup",
        line: `I did it on Thursday. One whole night, with nobody. I put my cup on the floor by the bed, and in the morning it was still there. It had a beetle in it. I do not know when I have been so happy to see a beetle.`,
        replies: [
          { say: "And what do you sound like?", back: `I sing, it turns out. All the way through, both parts. And I say “right, then” whenever I stand up. *She looks a little shy about it.* It was not dull. I had been quite worried. I should have liked to know her sooner.` },
          { say: "Weren’t you lonely?", back: `For an hour, at about ten. I had it with a biscuit. *She refills your cup.* It is a different thing when one has shut the door oneself. It is more like being hungry just before supper.` },
        ],
      },
    },
    {
      who: "yunxi",
      talk: {
        id: "yunxi_ul_kang",
        line: `Kang came to supper. I had been working up to it for twenty years. I asked her while I was holding a bucket, and she said, “What is it?” and I said, “Soup,” and she said, “I’ll bring my own.”`,
        replies: [
          { say: "How was it?", back: `She stayed until two in the morning. She talked about *lime*. Then she stood up, and said, “Your dad’d be suited with that corner,” and walked home in the dark. I have been looking at that corner ever since. You might come up and look at it with me.` },
          { say: "Did she tell you off?", back: `Four times! My shelf, my stove, my posture, and my opinion of moss. *She folds her hands in her lap, glowing.* Nobody has told me to sit up straight since I was nineteen.` },
        ],
      },
    },
    {
      who: "yunxi",
      talk: {
        id: "yunxi_ul_festival",
        line: `At the lantern festival they all went down on their faces, as usual, and there was Kang, standing up. So I got down off the dais, Sect Master, and went and stood next to her. We had a very good view.`,
        replies: [
          { say: "What did the elders say?", back: `Nothing, for some time. Then one of the grandmothers got up as well, because of her knees, she said. And then the bad backs. *She sips.* It is extraordinary how many bad backs there are in this valley. We had about two hundred by the end.` },
          { say: "What did Kang say?", back: `“Budge up, you’re on my foot.” *She sets down her cup, very gently, as one does with something full.* I have had forty odes written to me, {name}. I could not tell you a line of them.` },
        ],
      },
    },
    {
      who: "chilian",
      talk: {
        id: "chilian_ul_goathouse",
        line: `I went up there. To inspect the property. You’ve got to go in through the door, there’s no other way, and she makes you KNOCK. Me! On that goat! And then she shouts, “Who is it?” She KNEW who it was. I was in red.`,
        replies: [
          { say: "How long did you stay?", back: `...Four days. There was weather! There was very NEARLY weather. *She inspects a nail.* I’ve got a hook. For my cloak. It’s next to the blue one. She said not to read anything into it, so I’ve read it about a hundred times.` },
          { say: "And the soup?", back: `Oh, boy. I’ve been poisoned by professionals, and they had more restraint. I ate three bowls. She sat there across from me with her elbows on the table and her feet on a goat, and I thought, there you are, you horrible girl. Forty years I’ve been writing to you.` },
        ],
      },
    },
    {
      who: "qingxue",
      talk: {
        id: "qingxue_ul_ridge",
        line: `One of our juniors was lost in the great snow, on the ridge. She came home in someone else’s socks. She has told the whole dormitory about a goat woman who rubbed her feet, and shouted at her to finish her rice.`,
        replies: [
          { say: "Did she learn who it was?", back: `No. She told me the woman had terrible manners and the kindest hands in the world, and might the sect send her a hen? *A pause; something is being held very straight.* I have countersigned the hen. I said that I believed that I knew the address.` },
          { say: "One bowl of rice, was it?", back: `One bowl. *She is silent, and looks at the backs of her own hands.* I have read our steward’s book for the dry year, {name}. It is a short entry. I have asked for lamps to be hung on our stair, all the way down, and for somebody to sit there at night.` },
        ],
      },
    },
    {
      who: "linyue",
      talk: {
        id: "linyue_ul_nail",
        line: `Yun Xi’s written to say that there’s a nail behind the door for me. That’s all it says! “There is a nail. It is the low one.” I’ve read it out to three people, and I cried every time, and they were all very nice about it.`,
        replies: [
          { say: "Go and hang something on it.", back: `I’ve got my old travelling cloak out, the one from when we first came up her stairs. It doesn’t fit... I thought I’d just leave it there. So that there’s one of mine that’s waiting for me, for a change.` },
          { say: "Is there a nail for your brother?", back: `There’s two low ones. She didn’t say who the other one’s for. *She smooths the letter out on her knee.* She wouldn’t say, would she? She’d just put it in, and then wait and see.` },
        ],
      },
    },
  ],
};
