// Matron Xuan Ji's undertaking: an umbrella for a hundred people. Kept from her own files: tea before judgement, the wall of
// cups, Song Heng's paths that went in circles and the bamboo that knocks in the rhythm of his laugh, the fear of ladders and
// the jar that is bowed to, the soup, the burnt rice, the humming when she wins, and that she gives and does not ask.
import type { Undertaking } from "./types";

const ROOM = { art: "realmhall/emerald_bamboo_sanctuary_hall", name: "Her Room Behind the Pavilion" };
const GROVES = { art: "realmplaces/emerald_bamboo_sanctuary_groves", name: "The Back of the Third Village" };
const SHOP = { art: "realmhall/emerald_bamboo_sanctuary_market", name: "Qu’s Umbrella Shop" };
const GATE = { art: "realmplaces/emerald_bamboo_sanctuary_spring_gate", name: "The Spring Gate" };
const TERRACES = { art: "realmplaces/emerald_bamboo_sanctuary_terraces", name: "The Orchid Terraces" };
const PAVILION = { art: "realmhall/emerald_bamboo_sanctuary_hall", name: "The Pavilion of the First Cup" };

export const UNDERTAKING_XUANJI: Undertaking = {
  id: "xuanji",
  title: "An Umbrella for a Hundred People",
  hook: "She has done the sums. It only needs a hundred people",
  place: GATE,
  nick: { by: "2c", say: ["Mushroom", "Hat", "Lid"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Drawer",
      open: {
        place: ROOM,
        pages: [
          `Elder Lu has posted it on the pavilion door, with a small drawing of a cloud: twelve days. After that it will rain in the Emerald Bamboo Sanctuary for forty days, as it does every year, and nobody will say a word to anybody until it stops.\n\n“They’re very proud of it,” says Xuan Ji. She’s on her knees in front of a chest, with her sleeves tied back. “Forty days, everyone under his own umbrella, alone, being improved. We get pilgrims. They stand at the gate and admire us not speaking to one another.” A drawer sticks. She gives it a thump. “I’ve always said that it was very restful. I’ve said it for years, in quite a warm voice.”`,
          `“You’ll remember Washerwoman Meng,” she says. You don’t. Hardly anybody did; that was the trouble. “She’s eighty-seven. Last year, on the sixteenth day of the rains, she slipped on her back step and broke her hip. She lay on her kitchen floor for nine days, young man. There was a jar of pickled plums that she could reach with a broom.”\n\nShe says it into the chest. “Forty people went by that shutter every morning. They saw that it was closed, and they thought, ah, Meng’s being wise. They lowered their voices. One of them bowed. One of them left soup on the step, and went away on tiptoe.” The drawer comes out all at once, into her lap.`,
          `Under a treatise on drainage there’s a sheet of paper, brown along the folds. She smooths it out on the floor. You take it for a wheel, and then you see that it’s an umbrella. It has thirty-six ribs. It’s eleven paces from edge to edge, and down the margin, in a neat kitchen hand, somebody has worked out how many people could stand underneath if none of them minded being touched. A hundred. It has been underlined.\n\nOutside the rim, by itself, there’s a small square with a curl of steam coming off it.\n\n“I drew it a little while ago,” says Xuan Ji. The paper’s so old that the middle fold has worn right through. “It’s perfectly sound. It’s only that it needs a hundred people. So I put it in the drawer.”`,
        ],
        ask: "She has already poured your tea, and hers, and has nothing left to do with her hands. “Well,” she says. “You may tell me that it’s foolish. I’d got rather a good speech ready.”",
        answers: [
          { label: "“What’s the little square?”", tone: "neutral", reply: `“That? That’s the kettle.” She’s surprised that you should ask. “That’s me. Somebody has to pour, with a hundred people standing about in the wet.” She puts her finger on it, the way you’d show someone your house on a map, and the finger covers it entirely.\n\n“I shall want an awning,” she adds, considering. “A small one.” Then she rolls up the paper, rather briskly, and asks whether you’ve ever split bamboo.` },
          { label: "“A hundred? I’ll have them here by noon.”", tone: "demon", reply: `“You would, too,” she says. “In rows. They’d stand under it and be grateful, and go home and tell one another what an honour it was.” She shakes her head. “No. They’ll have to be asked, one at a time, and they’ll have to be able to say no. And that’s where I always shut the drawer. I’m a very good pourer, young man. I’ve never been any use at asking.”\n\nShe looks at the cup in your hand, and a thought seems to strike her. “I didn’t ask if you wanted that,” she says.` },
          { label: "“Thirty-six ribs. Where do we start?”", tone: "righteous", reply: `She’d had the speech all ready, and now there’s nowhere to put it. “Mm,” she says. She folds the drawing up, unfolds it to make sure, and folds it up again. “Elder Lu isn’t to know. Not until there’s something to know. He’d make a chart.”\n\nBehind the screen somebody who has been standing there for a while with the evening’s water readings gives a small cough, and goes away on tiptoe. “There,” says Xuan Ji, pink to the ears. “You see what they’re like?”` },
        ],
      },
      needs: [
        { kind: "resource", key: "bamboo_core", effort: 2, use: "thirty-six ribs, and a pole" },
        { kind: "resource", key: "ghost_willow", effort: 2, use: "withies, to bind them" },
        { kind: "dish", key: "millet_congee", qty: 3, use: "for Meng, who’ll complain of it" },
      ],
      beside: { skill: "logging", minutes: 15 },
      asides: [
        {
          id: "xuanji_u1a",
          line: `Eleven springs running, Song Heng planted me a new path, and every one of them went round in a circle. I’m cutting the ribs from the bends, young man. They’ve grown up leaning. They’ll want to go over our heads instead of up.`,
          replies: [
            { say: "Do you mind cutting them?", back: `I thought I should. I came out last night with a lamp, to apologise. I’d got as far as “My dear, it’s in a good cause,” when I walked into one and bit my tongue. He always did have the last word.` },
            { say: "Which path is this?", back: `The fourth spring. He had a cold. You can tell, look, the whole thing sneezes to the left just here. *She pats the stalk.* I said that it went in a circle, and he said, “Does it? Let’s go round again and see.”` },
            { say: "He’d have liked the umbrella.", back: `He never saw it. *The saw stops, and goes on.* I told him once that I’d some sums in a drawer. “Good ones?” he said. I said, “Fairly.” And he waited, and I talked about the lettuces. Mind that end, it’s springy.` },
          ],
        },
        {
          id: "xuanji_u1b",
          line: `There’s a man called Qu in the third village who’s made every umbrella in this valley for fifty-two years. One each. He measures you for it. He’s never been wet in his life. If you meet him on the road, we’re building a henhouse.`,
          replies: [
            { say: "With thirty-six ribs?", back: `They’re very particular hens. *She saws on for a bit.* I’m a dreadful liar, young man. Two centuries of people have lied to me across a tea tray, and you’d think I’d have picked something up.` },
            { say: "He might be glad to help.", back: `Would you be? If somebody came and said, that thing you’ve made all your life, so beautifully, so that people could be by themselves... No. I’ll tell him when it’s built. That’s cowardice. I’m too old to call it tact.` },
            { say: "Did he measure you?", back: `Twice round the shoulders and once, I’ve never known why, from the elbow to the ear. I’ve had the same one ever since. It fits like a good excuse. There isn’t room under it for a cat.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Splitting the ribs",
        start: `One tap to wake it, and then straight down the middle, all the way. Don’t stop to think. Bamboo can tell, and it goes off to one side.`,
        mid: [`Mm. That one sang. Did you hear?`, `Not there, young man. That’s a knuckle.`, `Eleven. Twelve. I counted that one twice, it was so pretty.`, `If Elder Lu comes by, we’re admiring them.`],
        splendid: `Thirty-six, and you could rule a line with any of them. I’ve laid them out by length on the kitchen floor. I keep going in to look. I’ve told the cook that they’re noodles.`,
        fair: `Thirty-six. One or two have ideas of their own. So have most of the people who’ll be standing under them, so that’s only fair.`,
        poor: `Well. We’ve thirty-six ribs and a great deal of kindling. Never mind. I’ve had dinner parties that came out worse.`,
      },
      close: {
        place: GROVES,
        pages: [
          `The ribs go home in bundles, on a donkey, under a sheet. That leaves the pole. It’s a single stalk, as thick as your leg and as long as a barn. You have the front of it, and Xuan Ji has the back.\n\nWhat neither of you has considered is that every path in these groves is curved. You go round the first bend, and the pole doesn’t. You back out. The bamboo rustles helpfully and opens you another path, and that one’s curved too. After an hour you’ve threaded the thing between the same two stalks four times. “He’s enjoying this,” says a voice a long way behind you. “Left a little. No. The other left. Oh dear.” There’s a crunch.`,
          `You’ve come out at the back of the third village, and the front of the pole has gone through somebody’s kitchen shutter.\n\n“That’s my shutter,” says the kitchen.\n\nShe’s in a chair by the stove with a rug over her knees: a tiny old woman, with forearms like a docker’s. The end of the pole is resting in her pickled plums. “So there IS a way in,” says Washerwoman Meng. “I did wonder.” She looks along the pole until she gets to you, and then past you, to where the Matron of the Sanctuary is standing in the cabbages with a leaf in her hair. “Oh,” she says. “It’s you.”`,
          `Xuan Ji has a way of coming into a room, and she doesn’t use it. She stays in the cabbages. “How’s the hip?” “It’s there,” says Meng.\n\n“I could hear you all, you know. Splish, splish, going by. There’s a lad who whistles. There’s Sui from next door. She tiptoes, the great lump, it’s like a cow in slippers. And on the sixth day somebody stopped.” She moves her plums out from under the pole. “I heard her put it down. I’d no voice by then. But I had the smell of it for two days, the other side of that door. It was good soup. I knew whose it was.”\n\nNobody says anything. You look at Xuan Ji, and see that she has known this for a year.`,
        ],
        ask: "“Well, that’s my shutter gone,” says Meng. “What’s the pole for?” And Xuan Ji, who has had an answer for everybody for two hundred years, opens her mouth and shuts it again.",
        answers: [
          { label: "Say nothing. Let her get there", tone: "neutral", reply: `It takes a while. A hen walks through. “It’s for an umbrella,” says Xuan Ji to the cabbages. “A large one. I wondered whether you’d care to... I’d like it very much if you’d stand under it.” She’s never sounded less like a matron. “You can say no.”\n\n“Who with?” “Everybody.” The old woman eats a plum. She takes her time over it; she’s waited longer. “I’ll have the middle,” she says. “Where it’s dry.”\n\nXuan Ji makes a mark on the pole with a bit of charcoal. “That’s one,” she tells you on the way home. A good deal later she says, “Young man? That’s one.”` },
          { label: "“A clothes-prop. We brought it specially.”", tone: "demon", reply: `Meng looks at forty feet of bamboo. “I did the abbot’s sheets for thirty years,” she says, “and I’ve never been told anything as stupid as that.” There’s a noise from the cabbages. Xuan Ji has her sleeve over her mouth, and it has gone on too long to be a cough.\n\n“It’s an umbrella,” she says, when she can. “It’s for a hundred people. I’d like you to come, Meng. I ought to have knocked.” It’s out before she has had a look at it. The stove ticks.\n\n“You ought,” says Meng. “I’ll have the middle, then. Where it’s dry.” Xuan Ji marks it on the pole, in charcoal: one.` },
          { label: "“The Matron has something to ask you.”", tone: "righteous", reply: `You get a look for that which you’ll remember. But Meng has folded her arms. “Has she? That’ll be a change.”\n\n“I’m building an umbrella,” says Xuan Ji, as you’d own up to a broken plate. “For a hundred people to stand under. I haven’t got any of them yet. I thought I’d begin with the one who had most right to tell me where to put it.” You can see Meng thinking about where to put it, and enjoying herself.\n\n“The middle,” she says at last. “I want the middle, where it’s dry. And you can mend that shutter.” Xuan Ji mends it with her own hands. It’s crooked. Then she makes a mark on the pole, in charcoal: one.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "One Each",
      open: {
        place: SHOP,
        pages: [
          `“It was to be a secret,” says Xuan Ji. “I’d forgotten that I’d told a washerwoman.” By Tuesday the whole valley knew. There are thirty-one marks on the pole. There are also forty-four petitions, in the one season of the year when nobody petitions, and they’re all about the umbrella: who’s to stand next to whom, and whether goats count.\n\nSo it’s no use talking about henhouses any more. She has put on her good shawl and taken you down to the third village, to a narrow shop with a sign over the door. The sign says ONE EACH.`,
          `Old Qu is as dry as a biscuit. He sits very upright among his umbrellas, hundreds of them, furled, hanging from the beams like bats. He knows every back in the valley. “You’ve dropped your left shoulder, Matron,” he says. “I’ll have to take in the rim.”\n\nShe asks him for oiled paper, enough for thirty-six panels. He goes on stitching.\n\n“There’s a man up the hill with seven children,” says Qu. “I made him one in brown. The first day of the rains he puts it up, and he walks down to the bridge and stands there. That’s all he does. He’s got forty days of it. When it stops, he cries.” He bites through the thread. “A thing for a hundred isn’t an umbrella. It’s a roof with a draught. No.”`,
          `“He’s right about the man with the children,” says Xuan Ji outside. She’s so unsettled that she has stepped in a puddle. “I gave that poor soul a talk once on the company of one’s own thoughts. I believed that he was crying because I’d put it so well.”\n\nYou’ll have to make the paper yourselves, then. It wants mulberry bark, beaten thin, and an oil that water can’t get a grip on; and the lotus has known how to do that for longer than there have been umbrellas. The aunties want the outside red, for weddings. The coffin-maker wants it white. “I’ve told them that it’s going to be the colour of weak tea,” she says, “and they can both be cross.” She stops on the path. “But there’s the inside.”`,
        ],
        ask: "“Nobody would ever see it but the people underneath. They’d have to look up.” She does it now, as if it were there. “What would you put?”",
        answers: [
          { label: "“A fine day.”", tone: "neutral", reply: `“Blue,” says Xuan Ji. “With one cloud, so that it doesn’t look smug.” She’s quiet as far as the next bend, painting it. “Do you know, I’ve kept springs for two hundred years, and I’ve never made anything for the pleasure of looking up at it? One’s always got one’s nose in a drain.”\n\nShe wants a bird. By the top of the hill she wants two. The spring orphans are to do them, because they’ll put in the legs.` },
          { label: "“Every quarrel you ever settled.”", tone: "demon", reply: `She stops dead. “The goat,” she says. “The wok. Oh, the WALL.” She has to hold on to your arm. “They’ll all stand there with their chins up, looking for themselves. And they won’t be able to say a word, because there they’ll be, shouting, with their hats off.”\n\nShe hums the whole way up the hill. It’s a wicked, comfortable little tune. She has no idea that she’s doing it, and anyone who has ever played her at tiles could tell her what it means.` },
          { label: "“Leave it to them. A panel each house.”", tone: "righteous", reply: `“Thirty-six households,” says Xuan Ji, “with paint.” She’s thinking of the petitions. “There’ll be a dragon. There’s always somebody who can’t do dragons, and does one. There’ll be somebody’s dead mother-in-law, very severe.” A smile has begun at one corner.\n\n“It’ll be the ugliest thing in the south,” she says. “It’ll look exactly like them. Yes. Let’s do that, young man, quickly, before I have a sensible idea.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "immortal_wood", effort: 2, use: "mulberry bark, for the paper" },
        { kind: "resource", key: "lotus_seedpod", effort: 2, use: "oil that water slides off" },
        { kind: "resource", key: "glowcap", effort: 1, use: "light, to paint by at night" },
      ],
      beside: { skill: "foraging", minutes: 20 },
      asides: [
        {
          id: "xuanji_u2a",
          line: `I’ve been going round asking people. I do it badly. I went to the Taos’ last night, to say would they come, and I’d had two cups and admired the pig, and I said good night, and I was at the gate before I noticed that I hadn’t asked.`,
          replies: [
            { say: "Go back and ask.", back: `I did. In the dark. I said it through the door, very fast. “Would you like to stand under an umbrella with some other people?” There was a silence, and then old Tao said, “Is this about the wok?”` },
            { say: "What are you afraid they’ll say?", back: `Yes. *She shakes a seedpod by her ear.* They’d say yes to me if I asked for a kidney. I’ve no way of telling a yes that’s pleased from one that’s being polite. I’ve never needed to find out.` },
            { say: "I’ll do the asking for you.", back: `No. Thank you. That’s how I’ve always done it, through somebody else, with a tray. *She straightens her back.* But you might stand behind me. Not near enough to help. Near enough to see if I bolt.` },
          ],
        },
        {
          id: "xuanji_u2b",
          line: `Apothecary Pupil Tang’s been selling places. A copper for the rim, two for the next ring in, and five to stand beside Meng. I went to put a stop to it, and he’d already sold one to Elder Lu, who’d asked for a receipt.`,
          replies: [
            { say: "Where does Lu want to stand?", back: `On the north side, “for the measurements”. *She cracks a pod with her thumb.* Every morning of his life he’s told me the level of every spring, and I’ve never once asked him what he does with his evenings. I wrote it on my hand, to ask him. Then I washed up.` },
            { say: "What’s Tang done with the money?", back: `Buns for the spring orphans. So I can’t be cross, and he knows it. That boy will be running this valley in thirty years. I’ve started being nice to him.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "Boiling the oil",
        start: `It wants to be hot enough to frighten a drop of water, and not so hot that it frightens me. I’ll read it out, and you stir.`,
        mid: [`Mm. It smells like a wet dog in a temple.`, `Drip some on your sleeve. There! It ran away!`, `Round, young man, not across. You aren’t rowing.`, `The cook’s at the door. Look as if it’s soup.`],
        splendid: `Look at that. I poured my tea on it, and it stood up in little balls and rolled off looking offended. Thirty-six sheets, and there isn’t one thin place.`,
        fair: `It’s a bit streaky, and it sticks if you lean on it. I’ve had to peel an auntie off the third sheet already. It’ll keep the rain out. It may keep the aunties in.`,
        poor: `We seem to have made a very good varnish. The ladle’s never coming out of that pot. We’ll give it all a second coat, and hang the pot on the wall as a warning.`,
      },
      close: {
        pages: [
          `On the first day of the rains they put it up. It’s only tied together, with string where the crown should be and eight men to hold the pole. But the thirty-six ribs go out, and the paper comes up behind them with a noise like a flock of something settling, and by the Spring Gate there’s a great round patch of dry flagstones, where there has never been one before. Xuan Ji stands well back with her kettle, so as to be able to see.\n\nForty of them have come. They come down the path one at a time, not speaking, each under his own umbrella. They step in beneath the big one, and bow to one another, and stay exactly as they are.`,
          `It takes you a moment to see what’s wrong. They’ve kept them up. Forty people are standing in the dry, an arm’s length apart, under forty open umbrellas. “In case it leaks, Matron,” says somebody, muffled. The little ribs keep catching in the big ones. Nobody can see anyone else’s face.\n\n“You might shut them,” says Xuan Ji, very lightly, from outside in the wet.\n\nNobody moves. You’d think that she’d asked them to take off their trousers. Your own umbrella, that Qu measured you for, in front of the neighbours! An auntie laughs, too high. Somewhere in there the man with seven children has gone quite white.`,
          `“What’s the matter with them?” says a voice from the middle.\n\nThey’ve carried Washerwoman Meng down in her chair. She hasn’t got an umbrella. “I broke it,” she tells anyone who wants to know, “with my hip.” She’s sitting at the foot of the pole, turning her head from one to the next, and there isn’t a face for her to look at anywhere; it’s all ribs.\n\nYou’ve got one yourself. Qu sent it up to you this morning, without a word or a bill. It’s black, and it fits you alarmingly well.`,
        ],
        ask: "Xuan Ji has hers up too, the old green one with no room for a cat. She catches your eye across the rain and lifts one shoulder. *I did say*, says the shoulder.",
        answers: [
          { label: "Shut yours, and walk in", tone: "righteous", reply: `It goes down with a snap like a dropped tray, and everybody looks round. You go and stand next to Meng and say good morning. Water’s running down your neck; there’s a hole where the string is.\n\n“Morning,” says Meng. A pause. Then there’s another snap, and it’s the man with seven children. He’s got a nice face. Nobody here has seen it in the rains before. Snap. Snap. A small girl tips back her head, and goes on tipping it until she sits down. “It’s a MUSHROOM,” she says. “We’re under a mushroom!” By supper the whole valley’s calling it that.` },
          { label: "Go over and shut Xuan Ji’s for her", tone: "demon", reply: `You do it from behind her, with one hand. She stands there with her eyes shut and the rain coming straight down on her good hair, and the entire Sanctuary stops breathing. “Young man,” she says. “I’ve had that up since before you were...” And there she sticks, because she’s begun to laugh.\n\n“Well, don’t gawp,” she tells them, streaming. “I’m wetter than any of you. What have you got to be shy about?” And they go down, snap, snap, all round the ring. “It’s like being inside the Matron’s hat,” says Meng, looking up. It has been the Hat ever since.` },
          { label: "“Last one shut washes the cups.”", tone: "neutral", reply: `There’s the shortest of silences. There are three hundred and six cups in that pavilion, and they all know it.\n\nThirty-nine umbrellas come down in one volley. The fortieth is Elder Lu’s; he’d been taking a reading. He looks about him, slowly, at all the faces. Then he shuts it, and says with great dignity that he’ll wash and Pupil Tang may dry. “Look at us,” says Meng, squinting up at the big round paper sky. “Dumplings. And somebody’s put the lid on.” So that’s its name now. Lu has it in the official weather: *The Lid, 40 persons, dry.*` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "After You",
      open: {
        place: TERRACES,
        pages: [
          `The trouble with the {nick}, says Xuan Ji, is that everyone in this valley has been beautifully brought up.\n\nIt’s the sixth day. They’ve had it up twice more. Sixty people came, with their own umbrellas shut, and bowed, and begged one another to take the better place. “After you.” “No, no, I’m quite dry.” “I like the edge.” They all liked the edge. In no time there were sixty people standing in a ring right under the drip, soaked to the skin and insisting that they were comfortable, and nobody in the middle at all but Washerwoman Meng, by herself in her chair like an idol in a bad year.`,
          `Then there was the pole. It takes eight to lift, and eight had hold of it, and every one of them was afraid that he was taking more than his share and depriving the others. So they each eased off a little, out of consideration. “I saw it go,” says Xuan Ji. “It went so politely.” It went into Widow Fu’s lotus channel, with eight elders.\n\nShe’s telling you this on the terrace wall, beside the wreck, wringing out her hem. Elder Lu is walking round it with a measuring cord. “In my opinion, Matron,” he says at last, as though it hurt him, “it doesn’t want lifting. It wants pulling. From every side at once.”`,
          `“Nobody pulls,” says somebody quietly. It’s Xiu Yin. She’s come down from her tower in the rain, and she’s standing by a bent rib with her head on one side, listening to it. “They let go. So as not to trouble the one opposite.” It’s already more words than she had planned on, and she looks at her feet. “An array stands up because the lines disagree, Grandmother.”\n\nXuan Ji has stopped wringing. Very softly, she starts to hum.\n\n“Lu,” she says. “That book your clerks keep. Everything that was ever brought to me. Who isn’t speaking to whom.” “Two hundred and four volumes, Matron.” “Bring me the recent ones,” says Xuan Ji. “I’ve spent two centuries getting these people to let go of each other’s throats. I want to know who’d still like to pull.”`,
        ],
        ask: "By the second pot she has it half drawn: forty ropes, in pairs, each of them face to face across the ring with the person they can least abide. She puts down the brush. “There’s Sui,” she says. “From next door to Meng. She hasn’t been out since we broke that shutter. Whom do I put across from Sui?”",
        answers: [
          { label: "“Meng. Tie it to her chair.”", tone: "righteous", reply: `“Meng’s eighty-seven, with one good leg.” “She’s the heaviest thing in the valley,” you say, and Xuan Ji looks at you over her cup. The pole has got to be pegged down to something. And there are two women with nothing but a wall between them who’ve each been listening, for a year, to the other one not knocking.\n\n“Sui will say that she couldn’t possibly,” she says, and writes it in. “I’ll go round and ask her. I’m getting better at it. Last time I only talked about the weather for an hour.”` },
          { label: "“You. You left the soup.”", tone: "demon", reply: `The brush makes a small blot. You listen to the rain. “Yes,” says Xuan Ji. “That’d be fair. She tiptoed, and I tiptoed. We’d hold each other up beautifully.” She dips the brush, and she has actually begun on the first stroke of her own name when she clicks her tongue.\n\n“But I’ll be at the kettle,” she says. She’s quite easy about it. She writes in Elder Lu instead, and blows on the ink. “He’s about my weight. Don’t tell him I said so.”` },
          { label: "“Let her choose for herself.”", tone: "neutral", reply: `“She’ll say wherever’s convenient.” “Tell her it isn’t.” Xuan Ji thinks about that. Then she cuts a length of rope and puts it in your hands.\n\nYou find a large, soft, unhappy woman in a kitchen as neat as a pin. She looks at the rope as though it might be for hanging her. “Anywhere,” she says. “I don’t want to be in the way.” You tell her that it has to be somewhere. It takes her the whole of a cup of tea. “Where I can see her,” says Auntie Sui in the end. “If she doesn’t mind. Where I can see if she’s all right.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "bloodvine", effort: 2, use: "forty ropes that pull back" },
        { kind: "resource", key: "bat_leather", effort: 1, use: "grips, for wet hands" },
        { kind: "dish", key: "peach_dumplings", qty: 5, use: "one can’t quarrel on an empty stomach" },
      ],
      beside: { skill: "hunting", minutes: 25 },
      asides: [
        {
          id: "xuanji_u3a",
          line: `The Tao brothers have shared one wok since their mother died. That’s twenty-two years, and they’ve never agreed whose turn it is. I’ve heard that case fourteen times. This morning I drew a line from the one to the other and thought, oh, you BEAUTIES.`,
          replies: [
            { say: "Why not buy them a second wok?", back: `I did, in the third year. They thanked me, and then they’d two woks to quarrel over. *She ties a knot and tugs at it.* I’ve come to think it isn’t about the wok. They eat together every night, you know, to keep an eye on it.` },
            { say: "Won’t they just let go?", back: `Of that rope? With the other one watching? Young man, they’d sooner be carried out to sea.` },
            { say: "You’re enjoying this.", back: `Terribly. I’ve been a good influence for two hundred years, and it’s so WEARING. I said to Goodwife Luan yesterday, “Do you still hate your sister-in-law?” and her whole face lit up.` },
          ],
        },
        {
          id: "xuanji_u3b",
          line: `Xiu Yin’s taken a rope. Number nineteen. I didn’t ask, I only left the list where she’d see it. She’s put me down for the one next to it. I told her that I’d be pouring. She looked at me for some time. With the eyebrow.`,
          replies: [
            { say: "What did the eyebrow say?", back: `I’ve known that eyebrow since it was two months old. It said, “Grandmother, you’re being an idiot.” I can’t think what about. *She tests a grip, frowning.* Somebody has to see to the tea.` },
            { say: "Let someone else pour.", back: `Who? Lu pours as if he’s putting out a fire. No, I’m quite happy where I am, young man, I can see everybody from there. It’s a very good place. One can tell at once who’s run out.` },
            { say: "Who’s opposite her?", back: `Elder Lu’s second clerk. He rolls his sleeves up unevenly. She’s never said a word to him about it. But I’ve seen her look at the left one.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Rigging forty ropes",
        start: `Don’t introduce them, they’ve met. You make fast at the rim, young man, and I’ll go round and remind people what they’re cross about.`,
        mid: [`Tighter. He had your mother’s good ladle, Luan. I’m only mentioning it.`, `That knot’s a granny. So am I. Do it again.`, `Don’t apologise to him! PULL!`, `Mm. Look how straight her back’s gone.`],
        splendid: `There isn’t an inch of slack in the whole ring. I could play a tune on it. Two hundred years of bad blood, young man, and I’ve finally found out what it’s for.`,
        fair: `It’s a little fiercer on the east side. That’s the fence people. I’ve moved one goatherd to the west and asked him to think about ‘the incident’.`,
        poor: `Three of them made it up halfway through. With tears. I could have shaken them. I’ve found two cousins and a disputed pig, and now we’re nearly straight.`,
      },
      close: {
        place: TERRACES,
        pages: [
          `“Now, then,” says Xuan Ji to forty wet people on the ends of forty ropes. “I’d like you each to look at the person across from you. Take your time. And when you’ve thought of it, lean back.”\n\nIt goes up like a breath. Nobody’s lifting. The pole simply finds that it’s standing; the paper booms once, and fills, and it’s as tight as a drum from rim to rim. All round the edge, forty of the best-mannered people in the Nine Provinces are hauling on their ropes with their teeth bared. The Taos are purple. Goodwife Luan has got her foot against a stone. They’re holding each other up, and you’ve never seen them so happy.`,
          `And it’s quiet. You hadn’t expected that. All the rain in the south is coming down on that paper, and it’s turned into a sort of hush, a long way up; and underneath, for the first time that anyone can remember in the Forty Days, you could hear somebody put down a cup.\n\nNobody knows what to say. Then there’s a sniff.\n\n“I thought you were being wise,” says Auntie Sui.\n\nShe’s got her rope wound twice round her fists, and her big face is running. She isn’t looking at the person across from her. She’s looking at the chair by the pole. “Wise!” says Washerwoman Meng. “I was on the FLOOR.”`,
          `“I know that NOW.” “I heard you go by. On your toes.” “I didn’t like to disturb you,” says Sui, and it comes out as a wail. The rope’s shaking, but it doesn’t slacken. Thirty-nine people are looking hard at the sky.\n\nMeng thinks about it. She has a whole year of it to think about. “I’m eighty-seven,” she says. “I’ve one hip and no teeth. Disturb me.” “What, now?” “Any time you like. Bang on the wall. I’ll bang back.” She settles the rug over her knees. “And don’t let go of that string, you great pudding, you’ve got us all up.”`,
          `Outside in the rain Xuan Ji has filled the same cup three times. So she’s the first to see him: Old Qu, twenty paces off among the orchids, bone dry, under the neatest black umbrella ever made. He looks the great thing over from the rim to the top. “It’ll leak at the crown,” he says. “They always leak at the crown.”\n\nThen he goes down the hill and nails a petition to the Spring Gate. It’s very short, and it has sixty-three names on it. *We ask*, it says, *to be let alone.*`,
        ],
        ask: "She has taken it down to read, and the ink’s beginning to run. She isn’t angry. “I know all of these,” she says. “They’re nice people. What does one say, young man, to sixty-three people who’d like to be let alone?”",
        answers: [
          { label: "“That they may be.”", tone: "righteous", reply: `“Yes,” says Xuan Ji. “One does have to begin there, doesn’t one?” She writes it across the bottom, and signs it, and nails it up again herself with the heel of her shoe. *Granted.*\n\nYou’ve gone a little way up the path when she says, “I’d have sworn that I was being kind, last year. All those shutters. I thought, how nice, they’d like to be let alone.” The rain comes down. “How’s one supposed to know, from outside, which sort it is?”` },
          { label: "“Ask them in for tea, and listen.”", tone: "neutral", reply: `“All sixty-three?” But she’s counting cups already. “That’d be a hearing. A proper one. And Qu would have to say it out loud, instead of with a hammer.” She folds the thing up and puts it in her sleeve.\n\nHer step slows. “There’s one difficulty,” says Xuan Ji. “It’d be his side against mine. I can’t very well sit on the cushion and judge that.” She doesn’t seem to see what follows. You do. You decide to let her find out on the day.` },
          { label: "“Ask how many signed to be polite.”", tone: "demon", reply: `She looks at you. She looks at the list. Her finger goes down the names, and stops, and goes on, and stops again. “He went round with it himself,” she says. “In the wet. Of course they signed, poor lambs, he’d come all that way. Twelve of them have got ROPES.” She sits down on the step of the Spring Gate and laughs until she has to wipe her eyes on the petition.\n\n“I’ve gone round to people, too,” she says, when she’s finished. “They all said yes. How many of mine do you suppose are only being nice?” She isn’t laughing now.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ IV */
    {
      title: "The Matron Petitions",
      open: {
        place: PAVILION,
        pages: [
          `By the custom of the Sunken Spring Pavilion, whoever hears the case pours the tea. And by a custom older than that, so old that Elder Lu has had to look it up, nobody may hear her own.\n\nSo on the fifteenth day of the rains there are two hundred people sitting on the floor in the steam, and nobody on the cushion. The kettle’s starting to tick. Old Qu has come, with his umbrella across his knees like a sword. The Matron of the Sanctuary is standing beside her own dais with her hands in her sleeves, and for once she doesn’t know where to go.\n\nElder Lu coughs. He’s holding out the pot to you.`,
          `She sits down on the floor with the rest of them, next to Qu. You see her look up. She’s had that wall of cups at her back for two hundred years, three hundred and six of them, each with the name of a house that has been heard here, and you don’t think she has ever seen it from below.`,
          {
            by: "3c",
            say: [
              `Qu speaks first. “She’s written ‘Granted’ on it,” he says. “So I’ve nothing to ask for. I’d like to say it all the same, now I’ve got my boots off.” He looks at his umbrella. “What I sell is forty days of not being asked how you are. You’d be surprised who needs it. You think it’s a hard thing to be left alone, Matron, because nobody’s ever left you alone in your life. But that’s because they want things. They don’t ask how YOU are. I never noticed until I’d measured you a dozen times. You always say, ‘Never mind me.’ I’ve got it written on the pattern.”`,
              `Qu speaks first. He’d been asked to say it out loud, and he has got it by heart. “What I sell,” he says, “is forty days of not being asked how you are. You’d be surprised who needs it. You think it’s a hard thing to be left alone, Matron, because nobody’s ever left you alone in your life. But that’s because they want things.” He seems to have got off his speech and on to something else. “They don’t ask how YOU are. I never noticed until I’d measured you a dozen times. You always say, ‘Never mind me.’ I’ve got it written on the pattern.”`,
              `Qu speaks first. “Twelve of mine have taken their names off,” he says bitterly. “‘Sorry, Qu. We were being nice.’ That leaves fifty-one who weren’t. What I sell is forty days of not being asked how you are, and there’s people who need it. You think it’s a hard thing to be left alone, Matron, because nobody’s ever left you alone in your life. But that’s because they want things. They don’t ask how YOU are. I never noticed until I’d measured you a dozen times. You always say, ‘Never mind me.’ I’ve got it written on the pattern.”`,
            ],
          },
          `“And the petitioner?” you say. It takes her a moment to see that you mean her. “It’s for Meng,” she says. “It’s for whoever’s on his kitchen floor this minute, and we haven’t heard. It’s so that the washing can go on, and the children be got out of the house. It’ll last for thirty years, if it’s oiled.” They’re excellent reasons.\n\n“That’s what it’s FOR,” says Qu. “What do you want it for? You?”\n\nBy custom, a petitioner has to say what she wants. She’s explained that to thousands, very gently. “I’d like...” says Xuan Ji. The kettle has come to the boil. “I just think that it’d be nice,” she says, “for people.” Two hundred of them look at the floor. They’ve all told that lie in this room.`,
        ],
        ask: "So they know what comes next, and so does she. She’s looking up at you from among the petitioners, with her cup held in both hands, waiting for it.",
        answers: [
          { label: "“Mm. We’ll see.”", tone: "demon", reply: `There’s a gasp. Then somebody at the back lets out a whoop, and it goes round the whole pavilion, two hundred people rocking on the floorboards. Every one of them has had that said to him from that cushion, and gone home and lain awake. Xuan Ji has turned scarlet. “Is THAT what it’s like?” she says.\n\n“It’s dreadful,” says Qu, with feeling. He holds out his hand. “I’ll see the drawing, then. If there’s going to be one, I’ll not have it said that I let it leak.” He looks at it for some time. “You’ve drawn that crown like a cook,” he says, and gets out a pencil.` },
          { label: "Fill her cup again, and wait", tone: "neutral", reply: `It’s what she would do. You pour, and sit back, and let the steam go up. Nobody coughs.\n\n“I don’t know,” says Xuan Ji finally. It’s hardly a voice at all. “I’ve had it in a drawer. I don’t know why I want it. I only know that I kept on checking the sums.”\n\nQu looks at her sideways. He’s got a drawer himself; you can tell. “Let me see it,” he says gruffly. He holds the drawing off at arm’s length. “Well, that’s no good. You’ve drawn the crown like a cook.” And out of his sleeve, as if it pained him, comes a pencil.` },
          { label: "“Build it properly. Then ask me again.”", tone: "righteous", reply: `“Nobody’s to be got under it who doesn’t want to be,” you say, “and nobody’s to be told that he’s wise for staying out. When it’s up, properly up, you may both come back and ask me again.” Elder Lu writes that down, moving his lips.\n\n“Properly up,” says Qu. “With THAT crown?” He has the drawing out of her sleeve before she can stop him. “String! She’s had it up with STRING! You’ve drawn this like a cook, Matron.” “I am a cook,” says Xuan Ji faintly. “No, you’re not,” says a spring orphan. The whole pavilion creaks with laughing. Qu hasn’t heard. He’s got out his pencil.` },
        ],
      },
      needs: [
        { kind: "resource", key: "dragon_bone", effort: 1, use: "the crown, where all the ribs meet" },
        { kind: "resource", key: "heaven_jade", effort: 2, use: "sockets that never stick" },
        { kind: "scroll", key: "fiveThunderSeal", qty: 2, use: "it’s a tall pole in a storm" },
      ],
      beside: { skill: "mining", minutes: 25 },
      asides: [
        {
          id: "xuanji_u4a",
          line: `Qu’s moved into my pantry. He says that the light’s good. He’s had the crown apart four times, and he talks to it. This morning I heard him say, “You’ll carry thirty-six and like it,” quite tenderly. I went out again and shut the door.`,
          replies: [
            { say: "He’s come round, then.", back: `Not at all. He still thinks it’s an abomination. He simply can’t bear it to be a BAD one. *She chips round a seam of jade.* I’ve known marriages founded on less, and they were very happy.` },
            { say: "Does he live alone?", back: `Since his brother left. There were two of them in that shop. They fell out over who had which bench, and that’s when the sign went up. *She blows off the dust.* It took me fifty-two years and a fortnight to find that out. The fortnight was when I asked.` },
          ],
        },
        {
          id: "xuanji_u4b",
          line: `The floor of my pavilion’s very hard, young man. And there’s a draught up through the boards that goes straight to the hip. Two hundred years they’ve been sitting on that, and when I ask if they’re comfortable they say, “Oh, yes, Matron.”`,
          replies: [
            { say: "Get them some cushions.", back: `Three hundred and six. Widow Fu’s stuffing them. *A blow of the pick.* I lay awake last night. I kept on thinking, what else do they say “Oh, yes, Matron” to?` },
            { say: "What did you want to say?", back: `When? *She knows quite well when.* It was in my mouth. It was like somebody’s name, when you can see the face and the hat, and you can’t get hold of it. Don’t look at me so kindly. I’m holding a pick.` },
            { say: "You looked small down there.", back: `Did I? *She’s more pleased than otherwise.* The woman on my left gave me half a bun, and old Tao moved his feet. He didn’t bow, young man. He just moved his feet over, as if I were anyone.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "The crown",
        start: `Qu’s going to stand behind us and breathe through his nose. Pay no attention. Thirty-six sockets, young man, and they’ve all got to turn.`,
        mid: [`He breathed. Was that a good breath?`, `Softly! It’s a hinge, it isn’t an enemy.`, `Seventeen. Eighteen. That one squeaked. He’s gone pale.`, `I’m told that I hold a hammer like a ladle. Thank you, Qu.`],
        splendid: `He turned it with one finger. All thirty-six went round together, and they didn’t make a sound. And he took off his hat, young man! I’d always thought that it was his hair!`,
        fair: `It turns. It grumbles a little in the damp. “So do I,” says Qu. He’s signed it on the inside, where nobody’s going to see.`,
        poor: `He took it away from us. He wasn’t rude. He just put his hand over it, the way one does with a child and the scissors. It’s on. We’ll say that we assisted.`,
      },
      close: {
        pages: [
          `Twenty-second day. It’s standing at the Spring Gate on its own pole, roped and furled like a great brown bud, with the crown on top of it under a cloth. The whole valley’s here. So, at a little distance, under their own umbrellas, are the fifty or so who’ve only come to look, and nobody has told them that they’re wise.\n\n“It’s the custom of the trade,” says Qu. He’s wearing a ribbon. “Whoever ordered it gives it the first turn. You put in the key, up there, and let it out.” He means at the top. There’s a ladder.\n\nXuan Ji looks at the ladder.`,
          `Very few people know about Xuan Ji and ladders. Four rungs is the most that she’s ever managed, and she did it with her eyes shut. There’s a jar on the top shelf of her pantry that the whole kitchen bows to, because she would sooner found a religion than explain why nobody’s fetched it down. This ladder has nineteen.\n\n“How nice,” she says. “How thoughtful.” Somebody has tied flowers to the bottom rung. You’re near enough to hear that she has begun to hum under her breath, and it isn’t the winning tune. It’s just one note.`,
          `“How many is that, Lu?” she asks, not moving. She’s playing for time. But he can’t be asked for a number without giving it, so he counts. He counts the ropes, and the eight on the pole, and the ones who’ll stand in the middle with Meng. He puts down Qu, who supposes that somebody had better be there to see it done right. He does it twice.\n\n“Ninety-nine, Matron.” “It’s drawn for a hundred.” “Ninety-nine,” says Elder Lu, distressed. “I’ve asked everyone.” From the chair in the middle Washerwoman Meng gives a sort of snort. She doesn’t explain it.`,
        ],
        ask: "The rain’s running off the end of her nose. “Well,” says Xuan Ji to the ladder. Nobody but you can hear the wobble in it. “Well, young man.”",
        answers: [
          { label: "“Eyes shut. I’m one rung behind you.”", tone: "righteous", reply: `So that’s how the valley sees it: the Matron of the Springs going up like a queen, very slowly, with her chin raised and her eyes closed as if in prayer, and the Sovereign of Cloudpeak directly underneath with his face in her skirts. Several people kneel.\n\n“Is that the top?” “That’s the sixth.” “Don’t TELL me.” At the nineteenth you put the key in her hand, and your hand round hers, and it turns. The great bud opens underneath you with a long sigh. She opens her eyes to look at it, and finds herself in the sky. She doesn’t scream. She says a word that you’d no idea she knew.` },
          { label: "“She’s afraid of ladders. Bring it down here.”", tone: "demon", reply: `You say it out loud. For one frightful moment two hundred years of dignity hang there in the rain. Then an old lady at the back says, “Is she? So am I!” and somebody else says, “I can’t do cellars,” and Elder Lu, in a strangled voice, “But, Matron, the JAR...” “The jar’s different,” says Xuan Ji at once. “The jar’s sacred.”\n\nForty people pay out forty ropes, hand over hand, until the top of the thing comes bowing down out of the wet and stops in front of her. She turns the key with both feet on the ground. It opens sideways, all over everybody. “You’ll pay for that,” she tells you, beaming, from somewhere inside.` },
          { label: "Go up yourself, with a ball of string", tone: "neutral", reply: `It’s a long way up, and it sways. You put in the key, tie the string to it, and drop the other end; and she catches it, as though the two of you had had it planned for weeks.\n\n“An opening by cord,” says Elder Lu, writing. “In the old style.” She gives it one pull, like ringing for supper. From the top you see it all go out beneath you, thirty-six ribs, a brown flower as big as a house, and then her face, looking up past the edge of it. She puts her fingers to her mouth and sends you something that the valley takes, on the whole, for a blessing.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ V */
    {
      title: "Ninety-Nine",
      open: {
        place: ROOM,
        pages: [
          `It’s the twenty-sixth day, and Elder Lu can’t find the hundredth.\n\nHe’s been to every house. Everyone who’d like to be under the {nick} is under it, and everyone who wouldn’t has been thanked, and left in peace. He has put forward Magistrate, who’s a goose. And it matters now, because the goatherd’s daughter, Ping, is marrying a carter on the thirtieth. He takes the road the day after, so it can’t be put off, and no bride in the Sanctuary has ever yet got to the pavilion in the rains with dry shoes. They’ve asked for the {nick}. They came and asked, all by themselves. Xuan Ji has told you so three times.`,
          {
            by: "1o",
            say: [
              `You’ve got the drawing spread out on her floor, to see where a bride would go. And there outside the rim is the little square with its curl of steam. You asked her about that once. *That’s me*, she’d said, as anybody might say it.\n\nYou put your finger on it. “There’s your hundredth,” you say.\n\n“No, no,” says Xuan Ji. “That’s only the kettle.” She reaches for the pot, as she does when she has been asked something serious; and then you see her hear it. Her hand stays where it is, on the handle.`,
              `You’ve got the drawing spread out on her floor, to see where a bride would go. And there outside the rim is a little square with a curl of steam coming off it. You were so taken up with the hundred, that first night, that you never asked. You ask now.\n\n“That’s the kettle,” says Xuan Ji. “And who’s with the kettle?” “Well, I am,” she says. “Somebody has to...” She has reached for the pot, as she does when she’s been asked something serious. Her hand stays where it is, on the handle. You can see her counting.`,
              `You’ve got the drawing spread out on her floor, to see where a bride would go. And there outside the rim is a little square with a curl of steam coming off it. You’d gone straight to the ribs, that first night, and never asked. You ask now.\n\n“That’s the kettle,” says Xuan Ji. “And who’s with the kettle?” “Well, I am,” she says. “Somebody has to...” She has reached for the pot, as she does when she’s been asked something serious. Her hand stays where it is, on the handle. You can see her counting.`,
            ],
          },
          `“It rained for Song Heng’s,” she says.\n\n“They all came. The Alliance had called him a demon, and they stood on that hill, in front of the Alliance’s own clerks, and took off their hats. Every one of them under his own umbrella. And they were so kind, young man. Xiu Yin couldn’t come down from her tower, and nobody liked to crowd me. They gave me room. I looked round, and there was this great empty place, with me in the middle of it, and the rain coming down.” She’s still holding the pot. “I’d got the kettle with me. Can you credit that? I’d carried it up the hill. So I went along the line, and poured.”`,
          `She smooths a corner of the drawing. “It used to be nine paces. I’d drawn it long before, when I was hardly anybody’s matron. I just liked the thought of it. But I went up there again, the morning after, before it was light, and I measured. From where I’d stood to where the nearest of them had stood. Both ways.” Her finger goes across the wheel from rim to rim, along the figure in the neat kitchen hand. “And then I came home and altered the sum.”\n\nEleven paces.`,
        ],
        ask: "“So I did the arithmetic for everybody,” says Xuan Ji, “and put myself down for the tea.” She tries to laugh. “You’d better say something. I’ve quite forgotten how one does it.”",
        answers: [
          { label: "Take the brush, and write her in", tone: "righteous", reply: `You rub out the little square with your thumb, steam and all. It leaves a grey smear that’ll be there for good. Then you write, inside the rim, small, because there isn’t a great deal of room: *Xuan Ji.*\n\nShe watches the strokes go down as though you might get one of them wrong. “That’s not very straight,” she says. Her nose has gone red. “Could you... would you put yourself in next to it? Then I’d know where I was.” You do. The two names touch. She blows on the ink for a good deal longer than it needs.` },
          { label: "Take the kettle off the fire", tone: "demon", reply: `That kettle has never been allowed to go cold. You lift it off and put it outside the door, in the rain, and come back. She’s half out of her seat. “Young man, you can’t. There might be somebody...” “There might,” you say. “They can come in and sit down.”\n\nYou both listen to it. It ticks, and ticks slower. When it has stopped she lets out her breath. “Oh, dear,” says Xuan Ji. “What does one do with one’s hands?” You show her. They’re perfectly good hands. Nobody in the valley gets a drop of tea until morning, and no harm comes to any of them.` },
          { label: "“Where would you like to stand?”", tone: "neutral", reply: `“Oh, wherever’s...” says Xuan Ji, and stops, because that’s what they all say. She starts again. It’s hard work; it’s like watching somebody turn out a cupboard.\n\n“Not the middle,” she says slowly. “That’s Meng’s. Not by the pole, I’d only give orders. I should like somebody on each side.” It’s coming faster. “I’d like it to be a bit too close. I’d like somebody’s elbow. I’d like to have to say ‘I beg your pardon’, and nobody take any notice.” She claps a hand over her mouth. “Goodness,” she says through it. “There’s a whole list.” You get the charcoal. There is.` },
        ],
      },
      needs: [
        { kind: "resource", key: "vulture_quill", effort: 2, use: "to write a hundred names" },
        { kind: "resource", key: "dao_fruit", effort: 1, use: "the only thing that Meng will eat" },
        { kind: "pill", key: "foundationPill", qty: 2, use: "for Meng’s chest. She’ll spit it out" },
      ],
      beside: { skill: "scribing", minutes: 30 },
      asides: [
        {
          id: "xuanji_u5a",
          line: `Meng’s taken to her bed. It’s her chest. I brought her the pills, and she put one in her cheek, and gave it to the cat when she thought I’d gone. The cat’s never looked better. She says that eighty-seven isn’t an illness, it’s a number.`,
          replies: [
            { say: "Is she alone?", back: `Alone! Sui bangs on the wall at every bell, and if Meng’s slow to bang back she’s through that door like a landslide. The Taos are cooking in there. There’s a queue. She told me that she hasn’t had a minute’s peace since Thursday, and she looked so SMUG.` },
            { say: "Can nothing more be done?", back: `Gu Wen’s been. He held her wrist for a good while, and then he asked if he might stay to supper. That’s how he tells people. *She rules a line, and it’s quite straight.* So we’ll do this well. Hand me another strip.` },
          ],
        },
        {
          id: "xuanji_u5b",
          line: `Everyone’s to have a strip of bamboo on the end of the rope, with a name on it. I thought that I’d know them all. I’ve poured for these people since they were born. And I’ve had to go round asking, because I’d got a good dozen of them down as “the one with the knee”.`,
          replies: [
            { say: "What’s on mine?", back: `You’ll see it on the day. *She turns it over quickly.* I’ve put what I call you when you aren’t there. You may be a Sovereign on your own mountain. On the end of my rope you’re what I say.` },
            { say: "Have you written your own?", back: `Four times. It looks so odd. I’ve only ever put it at the bottom of things, to show that they were settled. I’ve never seen it in a list. It’s between Widow Fu and a man who keeps eels. *She tilts her head at it.* It looks quite comfortable there.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "A hundred names",
        start: `I’ll call and you write, your eyes are younger. So you say. Nobody’s to be left out, and nobody’s to be “the one with the knee”.`,
        mid: [`No, that’s Old Luan. Young Luan’s the one with the beard.`, `Ninety-six. Blot it. Ninety-seven.`, `Who’s this? “Owner of goat.” That won’t do.`, `Read that one out again. I like the sound of it.`],
        splendid: `There’s not a blot, and not a soul missing. I read them straight through, out loud, to see. It takes about as long as a cup of tea. You’d think a whole valley would be longer.`,
        fair: `Two of them are smudged, and Elder Lu has come out as “Elderly”. He’s asked whether he may keep it.`,
        poor: `We’ve got the eel man down twice, and I’ve written “soup” on one. It doesn’t matter. They’ll know their own rope. I’ll do that one again, and this time I’ll look at it.`,
      },
      close: {
        place: { art: "realmplaces/emerald_bamboo_sanctuary_groves", name: "Washerwoman Meng’s Kitchen" },
        pages: [
          `On the twenty-eighth night there are fourteen people in Washerwoman Meng’s kitchen, and she’s only got five cups. They’ve moved her bed in by the stove. The Tao brothers are frying something and can’t agree about the salt. Pupil Tang’s on the floor with three orphans, playing for coppers. Auntie Sui is sitting on the bed itself, all of her, with Meng’s feet in her lap.\n\n“I can’t hear myself think,” says Meng. Her voice has gone to a thread. “Shall I send them out?” says Xuan Ji. “You dare,” says Meng.`,
          `She crooks a finger. The Matron has to bend right down. “I’m having the middle,” says Meng. “Going up that hill.” “You are.” “And them in close. I don’t want them strung out under their own. Like at your husband’s.”\n\nXuan Ji doesn’t move. “I was there,” the old woman says. “I’d sheets on the line, and I left them. I was at the back, by the wall. And I looked at you with that kettle, and I thought, somebody ought to go and stand by that woman.” She gets her breath. “I thought it’d be a liberty. I’d my apron on. I thought about that a good deal, on the floor. Nine days. I thought, well, there you are, Meng. You didn’t like to, either.”`,
          `Xuan Ji takes off her shoes. She gets up on the bed, on the other side, in front of everyone, and puts her arm round her. Nobody looks. The salt’s being discussed. Somebody wins four coppers.\n\nIt’s some time after the third bell that Auntie Sui says, “She’s left off telling me I’m heavy,” and they all stop, and the pan goes on hissing by itself.\n\nShe’s smiling a bit. She looks like someone who has dozed off at a party. “Well, nobody tiptoed,” says old Tao presently, wiping his face on the cloth. His brother hands him the good spoon.`,
          `In the Sanctuary you’re buried on the third day. Elder Lu works it out on his fingers, at the door, and stops, and does it again. It’s the thirtieth.\n\nThere’s somebody behind him in the dark, wet through, in an old goat-coat, with a pair of red shoes held inside it. It’s Ping. She’s run all the way. “We’ll put it off,” she says. She’s twenty, and her chin’s shaking. “We will. It doesn’t matter. He can go, and I’ll wait. It’s only till the autumn.”`,
        ],
        ask: "There’s one hill, one umbrella and one morning. Xuan Ji hasn’t let go of the old woman’s hand. She looks at you across the bed.",
        answers: [
          { label: "“Up with the one, down with the other.”", tone: "neutral", reply: `It’s so quiet that you can hear the wick. An aunt says, shocked, that you can’t have red and white on the same day, and another says you can, if the one in white was over eighty; that’s a happy burying, her gran always said so. They’re off. They’ve all got hold of an end of it.\n\nUnder the noise Xuan Ji says to the old face on her arm, as one might to somebody in the next chair, “You’ll have to share the middle, Meng.” She waits politely for the answer. “She says that the girl can have it when she’s finished.”` },
          { label: "“What would Meng say?”", tone: "demon", reply: `They think about it. “‘What are you all standing there for?’” says Sui, and it’s so like that the orphans jump. “‘You’ve got the thing up, haven’t you?’” says a Tao. “‘It isn’t going to rain any LESS.’” “‘Who’s paying for that lamp?’” They’re laughing, and crying, and each of them does her better than the last.\n\n“‘It’s the same hill,’” says Xuan Ji, in a voice like a peg going into a line. “‘Up for me and down for the girl. And mind my plums.’” She holds out her free hand to Ping. “Come in, child. Come right in. You’re letting in the wet, and she can’t abide it.”` },
          { label: "“Ask Ping what she’d like.”", tone: "righteous", reply: `So Xuan Ji does. She doesn’t say what would be wise. “What would you like?” she says, and it comes out as if she’d been saying it all her life. The girl looks at the bed. Meng used to do her father’s shirts. She’d once got a whole summer’s grass out of somebody’s best skirt, and never told.\n\n“I’d like to walk up behind her,” says Ping. “If she won’t mind me in red. And then come down after. Then I’d have had her at it, sort of.” Nobody can find anything wrong with that, though one of the aunts tries. Sui has taken the wet shoes and is stuffing them with paper.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ VI */
    {
      title: "The Same Hill",
      open: {
        place: { art: "realmhall/emerald_bamboo_sanctuary_hall", name: "The Pavilion Kitchens, the Night Before" },
        pages: [
          `A hundred people have to be fed tomorrow, twice: white buns going up, for Meng, and red eggs coming down. Every cook in the Sanctuary has a rope, and has been sent to bed.\n\n“So it’s us,” says Xuan Ji. She’s in an apron in front of the big stove, and it’s the first time that anyone has let her near it since Xiu Yin was small. “You’ll have heard that I burn rice. That’s kindly meant. I burn water.” There’s a heap of flour on the table as high as her chin. She’s looking at it as she looked at the ladder.`,
          `The door opens, and it’s Elder Lu with a wet chart. There’ll be wind tomorrow, he says, out of the north, and a good deal of it, from about noon. Her knee said so on Monday, and the instruments have come round to it. “It’s a hundred, by the way,” he adds from the step. “I’ve counted Meng. I hope that’s in order.” Behind him is Qu. He’s been over every seam with a lamp.\n\n“It was built for rain,” says Qu. “I never said wind. I’d like that understood.” He’s taken rope forty, it turns out, on the north side; nobody asked him to. When they’ve gone he puts his head back round the door. “It’s a good crown,” he says to the flour, and shuts it again.`,
          `You’ve made some forty buns between you before she says it. They’re a funny shape. She’s lining them up on the board, with her back to you.\n\n“I keep thinking about when I step in,” says Xuan Ji. “Tomorrow. They’ll all be there already, you see, holding it up. And I’ll come along the path, and they’ve such lovely manners. I know exactly what they’ll do. They’ll see me, and they’ll bow, and they’ll all move back.” She presses her thumb into a bun, quite gently. “I don’t think that I could walk into it twice, young man.”`,
        ],
        ask: "There’s flour on her eyelashes. She picks up the next lump of dough and waits to hear what you’ll say, as though it didn’t much matter.",
        answers: [
          { label: "“Then I’ll be standing in it.”", tone: "righteous", reply: `She goes on rolling. The bun gets smaller and rounder, until you could play marbles with it. “You take up a good deal of room,” she says at last. “I’ve noticed it on benches.” “I’ll put my elbows out.” “Would you?” says Xuan Ji.\n\nShe sets the marble down at the end of the row, very exactly, next to one of yours, which is enormous. She doesn’t say anything else about it. But she starts to hum, and it’s quite some time before either of you smells the first tray burning.` },
          { label: "“Tread on somebody’s foot.”", tone: "demon", reply: `“On purpose?” “Hard.” She turns round. You’ve seen that look across a game of tiles, just before you lost. “One can’t bow with one’s foot trodden on,” she says slowly. “One says ‘Ow.’” “One says ‘Mind out.’”\n\n“Nobody’s told me to mind out since I was forty,” says Xuan Ji. She practises there and then, on you. She isn’t heavy, but she has a heel. By the time the first batch comes out, black as boots, you’re limping, and she has done the whole length of the kitchen without once begging anybody’s pardon.` },
          { label: "“Go in first. Let them come to you.”", tone: "neutral", reply: `Her hands stop. “First,” says Xuan Ji. “And just stand there. And let them come in round me.” You can see her trying it for size. She’s been the last through every door for two hundred years; somebody has to hold it.\n\n“With nothing in my hands,” she says. “In an empty umbrella. And trust them to turn up.” It seems to frighten her a good deal more than the other thing. She thinks about it for another three buns. Then she squares her shoulders. “What time’s first?” she says. Behind her, softly, the oven has begun to smoke.` },
        ],
      },
      needs: [
        { kind: "resource", key: "ghost_lantern", effort: 2, use: "white lanterns, going up" },
        { kind: "herb", key: "flameberry", qty: 10, use: "red for the eggs, coming down" },
        { kind: "dish", key: "abyss_hotpot", qty: 3, use: "a hot supper for the bearers" },
      ],
      beside: { skill: "cooking", minutes: 35 },
      asides: [
        {
          id: "xuanji_u6a",
          line: `Who’s going to taste these? I can’t tell. I’ve no idea if that’s bread. Xiu Yin took one up to her tower this morning, and sent back the plate with a note on it. It says, “Structurally sound.”`,
          replies: [
            { say: "Let me try one.", back: `*She watches you chew. She watches you go on chewing.* You needn’t swallow, young man. Song Heng used to say that my cooking gave him time to think. He proved two theorems on one dumpling.` },
            { say: "Meng would have eaten it.", back: `She’d have put it in her cheek and given it to the cat. *She smiles down at the dough, and then her mouth goes.* Oh, bother. No, stay there. I can do that and roll at the same time. There. It wanted salt.` },
          ],
        },
        {
          id: "xuanji_u6b",
          line: `I’ve let the kettle go out twice this week. The first time was to see. The second time I forgot it, young man. I was listening to Sui tell me about her feet, and it went clean out of my head that there was such a thing as a kettle.`,
          replies: [
            { say: "How were her feet?", back: `Appalling. She went on for an hour, and I know all about them. And at the end of it she said, “And how are yours?” *She looks down.* So I told her. I’d no idea that I had so much to say.` },
            { say: "And nobody died of thirst?", back: `Elder Lu made some himself. He put the leaves in before the water. The whole court drank it with perfectly straight faces, and I was so proud of them. It tasted of rope.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "White buns, red eggs",
        start: `White ones first. When I put out my hand, you give me something, and if there’s smoke, you tell me. Don’t be tactful about it.`,
        mid: [`Is that smoke? That’s smoke.`, `Red! The EGGS, young man, not your cuffs!`, `This one looks like Elder Lu. Put it by for him.`, `Sit on that lid.`],
        splendid: `I MADE that. It’s white, and it’s round, and it comes up again when you press it. I’m two hundred and thirty years old, and I’ve made a bun. Nobody’s to eat that one.`,
        fair: `Most of them are bread. We’ll give those to the front. The back won’t find out until they’re halfway up the hill, and by then they’ll be committed.`,
        poor: `They’ll do to hold the paper down. No, leave them, I’m serious, there’s to be a wind. And I’m going to go and wake the baker, and ask him. I can do that now.`,
      },
      close: {
        place: { art: "realmplaces/emerald_bamboo_sanctuary_groves", name: "The Hill Above the Groves" },
        pages: [
          `They go up at first light, in rain like a wall. There are forty on the ropes and eight on the pole; and in the middle of the {nick}, where it’s dry, there’s Washerwoman Meng, in a plain box on six shoulders, with her jar of plums on the lid.\n\nNobody’s strung out. You couldn’t get a hand between them. Under the paper there’s only that hush, and all those feet, and a carter blowing his nose, and old Tao telling his brother to pick up his end. Behind the box comes a girl in red, with a look of terrible care, walking in the driest place that there has ever been on that hill.`,
          {
            by: "6o",
            say: [
              `And Xuan Ji? She’d stopped at the edge. You saw it begin: the first heads going down, the shuffle, that kind, dreadful half-step back. You got there before it had anywhere to go. You took up a good deal of room. You put out your elbow, and she came in under the drip with her head lowered, as one goes through a low door, and took it. Then the ones behind closed up, because the pair of you were blocking the path, and somebody said, “Is she in? Then MOVE.” And she was in the thick of it, with the eel man’s basket in her ribs. She hasn’t let go of your elbow since. “I beg your pardon,” she keeps on saying, blissfully, to nobody.`,
              `And Xuan Ji? She’d stopped at the edge. The first heads were going down. You saw her pick one out; you saw her take aim. She stepped in under the drip, and she brought her heel down with her whole weight on the foot of Old Qu. “OW!” said Qu. “MIND OUT!” Then he saw who it was, and opened his mouth, and it was too late, because somebody behind had said, “Is she in? Then MOVE,” and they’d all closed up. She’s in the thick of it now, with the eel man’s basket in her ribs. “He told me to mind out,” she whispers to you. “Did you hear?”`,
              `And Xuan Ji? She was first. When they came down the path in the dark with the ropes she was there already, by herself in the wet, with her hands hanging at her sides and nothing in them. She looked about nine years old. It was Auntie Sui who got to her. She didn’t bow; she hadn’t a hand free. She just backed into the Matron of the Springs like a cow into a stall, and stayed there. Then the Taos came, and Qu, and the rest, and they put up the {nick} round her as you’d put up a house. She’s in the thick of it now, with the eel man’s basket in her ribs. “They came,” she says to you.`,
            ],
          },
          `They put Meng in the ground at the back, by the wall, because that’s where she’d stood. Auntie Sui’s supposed to say something, and can’t. In the end she gets down on her knees in the mud, and bangs on the lid with her fist, twice. “I’m only next door,” says Sui.\n\nThey eat the white buns. Then Ping takes off her father’s goat-coat, and steps in her red shoes into the place by the pole where the box was, and somebody lights the red lanterns from the white ones. They’ve started down. The carter’s grinning like an idiot. That’s when the wind comes.`,
          `It’s from the north. You hear it before you feel it. The ribs over your heads begin to knock together: tok. Tok, tok-tok, tok.\n\nUp and down the ropes people turn to look at each other. They know that. There’s a ring of bamboo in the groves that does it, on a north wind; and she’d cut the ribs from the bends of his paths. And here it is, high up over the lot of them, daft and delighted: Song Heng, laughing like a man who has just fallen off a jetty. Xuan Ji’s standing perfectly still, with her face turned up. Then the wind gets its shoulder under the rim, and forty people’s feet leave the ground.`,
        ],
        ask: "They’re all shouting. You’ve never heard such a noise in the Sanctuary. The ropes are screaming, the Taos are being towed, and Xuan Ji has one hand on a rope and the other in your belt. Her hair’s come down. “WELL?” she bellows at you, like a fishwife. “YOUNG MAN! WHAT DO WE DO?”",
        answers: [
          { label: "“HOLD ON!”", tone: "righteous", reply: `“HOLD ON!” she yells, and it goes round the ring. “Think of the WOK!” And they hold. The fence people hold, and the sisters-in-law. Sui has sat down in the mud and dug in her heels, and there’s blood on her rope, and she’s roaring. The fifty who’d only come along behind to watch look at one another, under their own umbrellas; and then there are fifty umbrellas bowling away down the hill like black dandelions, and twice as many hands.\n\nThey walk it down. It takes an hour, and it laughs the whole way. On the last step of the pavilion Ping lifts up her hem and sticks out one foot, and then the other. “DRY,” says Elder Lu hoarsely. He has to borrow a pencil to write it down. He’s eaten his.` },
          { label: "“LET GO!”", tone: "demon", reply: `She looks at you as if you’d slapped her, and then she looks up. “LET GO!” shouts Xuan Ji, at the top of her voice. “All of you! Let it GO!”\n\nForty ropes fly up. It rises off the hill like a great brown owl, laughing fit to burst, and goes away over the groves with its strings trailing. And there they are, a hundred people on a hillside in the pouring rain without an umbrella among them. The bride’s shoes are running red. Nobody steps back. “Well, I’M wet,” says Ping, and starts to giggle, and kisses her carter. “Come along, then,” says Xuan Ji. She’s got your arm, and Qu’s. They all go down in a bunch. The {nick} turns up next morning, not a rib broken, hung over that stone in the groves where there’s just room for two.` },
          { label: "“TURN IT! On its side!”", tone: "neutral", reply: `“ROUND!” screams Xuan Ji, and forty ropes go round like the spokes of a wheel, and the whole thing heels over, booming, and comes down on its rim with its back to the wind. It makes a wall as high as a house, and it’s laughing. Behind it, in the only still place on the mountain, lie a hundred people in one heap.\n\nThere’s a goat in it. Nobody’s sure whose legs are whose. “Is he there?” says Ping’s voice from underneath. “Here!” “That’s MY hand,” says Elder Lu. So they’re married like that, lying down, since nobody can get up. The Matron of the Springs hears the vows with her chin on Old Qu’s back and somebody’s baby on her head. “Do you?” she says. “Good. Don’t move, anyone. I’m very comfortable.”` },
        ],
      },
    },
  ],
  evening: {
    title: "The Fortieth Night",
    place: GATE,
    pages: [
      `It’ll stop tomorrow. The knee says so, and Elder Lu’s instruments have concurred. They’ve stood the {nick} by the Spring Gate, roped to eight good posts, for whoever’s passing. There’s a bench. Somebody has left a pot of beans under it, with a note, *help yourself*. By the pole there’s an old chair with a rug over the back. Nobody sits in it, though the goose has been seen to think about it.\n\nIt’s late, and there’s one lamp. Two people don’t take up much of an umbrella for a hundred. You’ve sat down close together in the middle of all that dry, on the flagstones, with your backs against the pole.`,
      {
        by: "6c",
        say: [
          `“Sui’s hands are healing,” she says. “She shows them to people. And the fifty have all been to see Qu about new umbrellas, and he told them that there’s a list, and he’s gone fishing. Qu!” She leans back her head. High up, one rib’s darker than the others, with a splint on it. “He mended that himself. I said that nobody would ever notice. He said, ‘I would.’ And then he said, ‘So would you.’” She’s quiet for a bit. “I do, too. I come down and look at it most mornings.”`,
          `“I didn’t tell them what that stone was,” she says. “They all stood about with their hats off. And there it was, hung up on the stalks as neat as a lampshade, over the one seat in the groves that I’ve never shown to anybody but you. ‘However did it find that?’ says Elder Lu.” She shakes her head. “He never could bear to be left out of a party. He’d fall over something, so that you’d look round.” She’s smiling, and it’s running down her face, and she doesn’t do anything about it. “I’ve told him that he can’t keep it.”`,
          `“They can’t get over the heap,” she says. “It’s all they talk about. ‘I had your knee in my back,’ they tell one another, as if it was a medal. Old Tao found his brother’s shoe in his shirt.” She leans back her head. “I was at the bottom of that for an hour, young man, with my face in somebody’s waistcoat. I couldn’t have poured for anyone if I’d tried. I kept on thinking that I ought to mind.” You wait. “I’d like to do it again,” says Xuan Ji.`,
        ],
      },
      {
        by: "2o",
        say: [
          `She holds up the lamp, and the inside of it comes out of the dark: blue, any amount of it, with a cloud. There are two birds. They’ve got a good many legs. “It’s the only place in the valley where it’s been nice out,” she says. “I came down in the second week, and there was the man with seven children, lying here flat on his back. He’d brought all seven. They were every one of them looking up, and nobody was saying a word.” She lowers the lamp. “‘Shh,’ he said to me. ‘We’re at the seaside.’”`,
          `She holds up the lamp, and the inside of it comes out of the dark: the goat, the wall, the dowry, and the Taos, twelve feet long, pulling a wok in half. “They bring their children to see,” she says. “‘That’s your grandad. That’s him, with the spade.’” The light goes along the rim, and stops. There’s a small woman in green there, with her mouth wide open and her hair coming down, shouting at a great wind. “I didn’t put that in,” says Xuan Ji. “It wasn’t there last week. I haven’t the faintest idea who did it.” She looks for a long while. “It’s very like,” she says.`,
          `She holds up the lamp, and the inside of it comes out of the dark, a panel for every house. There’s a dragon with the face of a duck. There’s a mother-in-law. The Taos wouldn’t share, and there’s a line down the middle of theirs. “And that’s Meng’s,” says Xuan Ji. You’d taken it for one that nobody had got round to. It’s a white sheet on a line. It’s very plain, and the wind’s just got into it. “She did that the day before she went to bed. She told me, ‘That’s a good drying day, that is.’” The lamp isn’t quite steady. “I think it’s the best thing here.”`,
        ],
      },
      `She hasn’t brought the kettle. You’d noticed that. What she takes out of her sleeve is a cup, a new one, with a name on it in Elder Lu’s best hand. There are three hundred and seven now, on that wall. *Xuan Ji*, it says. *Heard.*\n\n“I’ve been going over it,” she says. “That other time, on the hill. I always thought that they’d left me by myself. But I had the kettle in my arms, you know. It was boiling. You can’t very well take hold of a woman who’s carrying a boiling kettle.” She turns the cup round. There’s nothing in it, and neither of you gets up to see to that. “I’d never thought of it from their side. I expect they all went home and didn’t know what to do with their hands.”`,
    ],
    ask: "The rain’s getting thin; you can hear the gaps in it. “There’s one thing,” says Xuan Ji. “I went to put the drawing away, and it seemed silly. It’s up there, isn’t it? So I’ve given it to Qu. And now I’ve got an empty drawer. At my age! What does one put in it?”",
    answers: [
      { label: "“Your old umbrella.”", tone: "righteous", reply: `It’s been leaning against the bench all this time, the old green one. She looks at it quite kindly. “I did ask him, in the end,” she says. “About the elbow and the ear. He said, ‘That’s so your hat won’t touch.’ I haven’t worn a hat for years.” She furls it, and does up the little button.\n\nShe stays there with it in her lap, leaning on you, until it comes to you both that there isn’t any noise. It has stopped. Down in the third village somebody opens a shutter, to see; and then somebody else does. You can hear them going all down the valley in the dark, one after another, banging back against the walls.` },
      { label: "“The next thing you want.”", tone: "neutral", reply: `“I haven’t...” says Xuan Ji. You wait, and she begins to go pink. “I have, though,” she says. “I’ve one already. How very quick.” She hunts out a stub of charcoal, and writes it on the back of her hand with her shoulder turned, so that you can’t see. It’s quite short.\n\n“Is it for a hundred people?” you ask. “It’s for two,” she says. “It’s perfectly sound. I’ve checked the sums.” She won’t tell you, however you ask, and you ask in several ways. The rain has stopped by the time you’ve finished. “It’ll be in the drawer,” says Xuan Ji. “You’ll have to knock.”` },
      { label: "“Me. I fold up small.”", tone: "demon", reply: `“You don’t,” says Xuan Ji. “I’ve seen you try to sit in the orphans’ boat.” But she looks you over, with her head on one side, as Qu might. Then she turns back your cuff, and measures you, quite solemnly, from the elbow to the ear. It tickles.\n\n“Mm. No,” she says. “You’d stick out. I’d never get it shut. I shall have to leave it open.” She hasn’t given you the arm back. It isn’t raining; you couldn’t say how long it’s been not doing it. A goose walks in out of the dark, shakes itself all over the pair of you, and sits down on your foot, and the Matron of the Springs laughs so loudly that a window opens in the third village, and somebody laughs back.` },
    ],
  },
  thing: {
    name: "The Umbrella for a Hundred",
    glyph: "傘",
    look: [
      "Thirty-six ribs of bamboo that grew up leaning, under oiled mulberry paper the colour of weak tea. It’s eleven paces across. The crown is signed on the inside, by a man who disapproved of it.",
      { by: "2o", say: ["The inside is painted as a fine day, with one cloud and two birds that have too many legs.", "The inside is painted with every quarrel the Matron ever settled, life-size, with their hats off.", "The inside is thirty-six panels by thirty-six houses. One of them is a white sheet on a good drying day."] },
      { by: "6c", say: ["One rib wears a splint, from the day a hundred people would not let go.", "There’s a scuff on the crown, from the day it was let go and came down where there is just room for two.", "The rim is muddy on one side, where it stood on edge and a wedding was held behind it. Nobody will have it washed."] },
      "Nobody can lift it alone. Pupil Tang has tried, for a bet. On a north wind it laughs.",
    ],
    lifts: ["logging", "foraging"],
    art: "An enormous round umbrella of tea-coloured oiled paper on thirty-six bamboo ribs, wide as a house, standing open in soft rain beside an arch of black bamboo and a bronze bell; forty ropes tied from its rim to posts, small bamboo name tags hanging from each. Beneath it a ring of dry flagstones, a bench, an old wooden chair with a folded rug, one lamp, white and red paper lanterns; a goose. Xuan Ji in emerald, hair down, sitting on the dry stones against the pole and looking up at the painted inside.",
  },
  ends: [
    "In that year, in the Forty Days of rain, a hundred people of the Emerald Bamboo Sanctuary went up one hill for a burying and came down it for a wedding, under one umbrella. The Matron walked among them, beside the Sovereign. Her own umbrella has been put away in a drawer.",
    "In that year, in the Forty Days of rain, a hundred people of the Emerald Bamboo Sanctuary went up one hill for a burying and came down it for a wedding, under one umbrella. The Matron walked among them, beside the Sovereign. She is understood to have begun another drawing.",
    "In that year, in the Forty Days of rain, a hundred people of the Emerald Bamboo Sanctuary went up one hill for a burying and came down it for a wedding, under one umbrella. The Matron walked among them, beside the Sovereign. A drawer in her room will not shut, on his account.",
  ],
  later: [
    {
      who: "xuanji",
      talk: {
        id: "xuanji_ul_sui",
        line: `Auntie Sui has taken up disturbing people. She goes round the whole third village in the wet, banging on shutters. “Are you wise or are you on the floor?” she shouts. Elder Lu’s made it official. She has a hat.`,
        replies: [
          { say: "Does she find anyone?", back: `Two, so far. One had a fever, and one had got his head stuck in a jar. *She pours.* And seven who said that they were being wise, thank you, and then asked if she’d like to come in.` },
          { say: "Has she disturbed you?", back: `Every evening. I’ve told her that I’m perfectly well, and she puts her foot in the door and says, “That’s what Meng’s shutter said.” Mm. It’s the best thing that’s been said to me in years, and by a woman with a fish under her arm.` },
        ],
      },
    },
    {
      who: "xuanji",
      talk: {
        id: "xuanji_ul_qu",
        line: `Qu’s making umbrellas for two. He’s got one in the window. I bought it, naturally, and it’s too small, young man. You’d both get a wet shoulder unless you stood very close indeed. I told him that he’d made a mistake in the rim.`,
        replies: [
          { say: "What did he say?", back: `“No,” said Qu. And he went on stitching. *She turns her cup a quarter round.* He’s had a letter from his brother. He’s asked me what one writes back. I said, “What do you want?” and he told me to go away.` },
          { say: "Did you take it back?", back: `I did not. It’s behind the door. It looks like rain on Thursday, young man, about four o’clock. I happen to know. I’ve asked my knee.` },
        ],
      },
    },
    {
      who: "xuanji",
      talk: {
        id: "xuanji_ul_cup",
        line: `There’s a cup with my name on it, up on that wall, and I can’t get used to it. I was hearing a very sad case about a duck this morning, and I caught sight of it over the man’s head, and I lost my place altogether.`,
        replies: [
          { say: "Do you ever use it?", back: `On Sundays. I sit on the floor, and Elder Lu asks me how I am, and he writes it down. He gives it a number. Last week I was a seven. *She looks rather pleased.* He underlined it.` },
          { say: "What happened to the duck?", back: `It’s living with both of them. It walks between the two houses, and they’ve had to mend the gate, for its sake. Mm. I’ve given up settling things, you know. I just find something for them to hold the ends of.` },
        ],
      },
    },
    {
      who: "xiuyin",
      talk: {
        id: "xiuyin_ul_umbrella",
        line: `I had rope nineteen. I’d calculated the tension beforehand. Then Grandmother came in under the paper and somebody stood on her sleeve, and she laughed, and I got the calculation wrong. I’ve kept the sheet. It’s the only one that I haven’t corrected.`,
        replies: [
          { say: "You came down from the tower.", back: `Last time I couldn’t. I could hear it all from the window. The rain, and everybody standing so far apart, and one kettle. *Her fingers find a hole in the flute and rest on it.* This time I was near enough to be stood on, as well.` },
          { say: "Does it stay in tune?", back: `The ribs are his. They knock a little late on every fourth beat. He always came in late. I could mend it with one wedge. I went up there with the wedge in my pocket, and I came down again.` },
        ],
      },
    },
    {
      who: "shenlian",
      talk: {
        id: "shenlian_ul_umbrella",
        line: `I had a letter from Xuan Ji. “Would you come and hold a rope? I should like it.” She ASKED me for something. A hundred years I’ve known that woman. I thought she’d been taken hostage. I packed three antidotes.`,
        replies: [
          { say: "And you went?", back: `Naturally I went. I stood in a field in the good shoes, across from a man who once sold me a dead leech. I pulled like a mule. *She looks at her nails, one of which is broken.* If you mention the crying, I’ll say it was onions.` },
          { say: "Did she tread on your foot?", back: `She trod on everybody’s. And she said, “Budge up, Lian.” Budge UP. At the last one I stood a good way off from her, being respectful, in black. It suited me. I’ve gone off that dress.` },
        ],
      },
    },
    {
      who: "yaoling",
      talk: {
        id: "yaoling_ul_umbrella",
        line: `They asked me if I’d like to come in under it, out of the rain. OUT of the rain! I thought about it, Sunlight, and I stood right on the edge, with my front in and my roots in a puddle. I had the best of anyone.`,
        replies: [
          { say: "What was it like, inside?", back: `Warm! It’s like in the middle of a hedge. They were all breathing each other’s breath, and nobody was holding theirs. The bamboo was so pleased with itself. It told me that it’s been leaning over people since it was a shoot, and nobody ever noticed before.` },
          { say: "Did you help pull?", back: `I had the end of Auntie Sui. She was on the rope, and I was on her. She’s lovely to hold on to, she goes all the way down. *She holds out her arms in a hoop, to show you.* There’s wild garlic come up where she sat.` },
        ],
      },
    },
  ],
};
