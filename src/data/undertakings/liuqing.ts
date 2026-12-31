import type { Undertaking } from "./types";

// Liu Qing's undertaking: a doll’s house. She saw one in a window at nine, for as long as it takes a man to buy tobacco, on
// the way to Madam Rong’s boat, and has kept a family in it ever since. Nobody has ever been told their names.
const WING = { art: "halls/jade_pavilion_3", name: "The Silk-Lantern Wing" };
const LACQUER = { art: "realmplaces/jade_merchant_city_lower_ward", name: "Lacquer Street, the Lower Ward" };

export const UNDERTAKING_LIUQING: Undertaking = {
  id: "liuqing",
  title: "The House in the Window",
  hook: "She knows what they had for supper. She has never met them",
  place: WING,
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "The Pangs",
      open: {
        pages: [
          `“Three things, patron,” says Liu Qing. “I want some red paint. I want a very small saw. And I should like you not to ask what they’re for.”\n\nYou look at the table. She has cleared it of letters, which has never happened before, and in the middle stands a napkin. She knows eleven ways to fold one. This isn’t any of them. It’s got a pointed roof and a row of creases that might be windows.\n\n“Which one of the three did you mean?” you ask.\n\n“Mm,” says Liu Qing. She sits down on the arm of your chair, where you can’t see her face. “I was rather hoping you’d ask.”`,
          `She was nine. It was a wet evening, and she’d been walking for most of the day with a man who held her by the wrist. He was from Madam Rong’s boat. In Lacquer Street he stopped to buy tobacco.\n\n“There was a window across the way, with a house in it. So high. Three floors, and a red front door with a knocker no bigger than a grain of rice. And it was LIT, patron. Somebody had put a lamp inside. Every little window yellow.” She’s smoothing the napkin’s roof. “I had as long as it takes to weigh out four ounces. I looked just as hard as I could. And by the time he’d got his change I’d moved in.”`,
          `She took it on to the boat with her. She’s never told a soul. It’s a silly thing, she says; other girls had a saint, or a button. When it was a bad night she used to go in at the red door, and up.\n\n“They’re called Pang. He’s in rope. He’s deaf in the one ear, but it isn’t always the same one. She loses her scissors. There’s a grandmother on the top floor, and four children, and the smallest won’t eat anything white.” It’s coming faster. “They argue about the bath. I know it’s absurd. I’m thirty-one, I’ve ministers who can’t sleep for wondering what I know. And what I know, my dear, is that last night the Pangs had skewers.”\n\nShe’s holding very still. “I’d like to see it again,” says Liu Qing. “I thought that we could make it.”`,
        ],
        ask: "You’re the first person who’s ever been let in. She waits to hear what you will say on the doorstep.",
        answers: [
          { label: "“What’s the grandmother like?”", tone: "righteous", reply: `“A horror,” says Liu Qing at once, with love. “She’s got a stick, and she bangs on the floor with it for her soup. She had a bad hip the winter I was sixteen. I was up with her every night.”\n\nThen she hears that. She laughs, and puts her hand across her eyes.\n\n“I’d a governor to entertain,” she says from behind it. “He thought that I was sighing over him. I was thinking that they really must bring her bed downstairs.”` },
          { label: "“What did they say about the bath?”", tone: "demon", reply: `“That he takes too long. He sings in there.” She’s sitting bolt upright. “And the second girl says that it’s her turn, and it isn’t, she had Tuesday. And Mrs Pang says that if she hears one more word, NOBODY will be clean...” She does all of the voices. You’ve heard her do a marquis that would make your hair stand up; she’s never had half so much fun with it.\n\nShe breaks off, quite out of breath. “It’s been going on for twenty-two years,” says Liu Qing. “No one has ever let me tell them who’s right.”` },
          { label: "“Are they in, just now?”", tone: "neutral", reply: `She turns round to look at you, to see how you mean it. Then she shuts her eyes.\n\nIt’s dusk outside. You can hear the maids going along the gallery with the tapers. “He’s just home,” she says, after a little. “He’s wiping his boots. He never does the left.” A pause. “She’s found the scissors. They were in the rice.”\n\nYou both sit there and listen to Mr Pang’s boots. When she opens her eyes she seems surprised to find that you’re still holding the red paint.` },
        ],
      },
      needs: [
        { kind: "resource", key: "cinnabar_ore", effort: 2, use: "the front door. It’s that red" },
        { kind: "resource", key: "pearl_mussel", effort: 1, use: "shell, shaved thin, for windows" },
        { kind: "dish", key: "cloudcap_skewers", qty: 3, use: "supper. What the Pangs had" },
      ],
      beside: { skill: "fishing", minutes: 15 },
      asides: [
        {
          id: "liuqing_u1a",
          line: `I’ve told the steward it’s a gift for an ambassador’s niece. He asked how old. I said seven. He asked her name, patron, and I had to sit down and invent her one. I’ve never told such a clumsy lie. I’m quite charmed by it.`,
          replies: [
            { say: "You could have told him the truth.", back: `That I’m furnishing a house for a rope merchant who isn’t there? Mm. He’d have been so kind to me. He would have sent up soup.` },
            { say: "What’s the niece called?", back: `Ting’er. She’s delicate. She’s had a card from the whole kitchen already, get well soon. *She pulls in the line, and lets it out again.* I may have to kill her off in the spring.` },
          ],
        },
        {
          id: "liuqing_u1b",
          line: `The knocker’s what I can’t get right. It was a fish, or it was a hand. I’d have been able to swear to it at ten. One holds on to a thing so tightly, my dear, and there you are at the end of it with a very clear picture of your own thumb.`,
          replies: [
            { say: "Make it a fish. We’ve one here.", back: `*You hold up the catch, about as long as a finger, looking offended.* Oh, that’s him! That’s exactly his face! He’d been let down by somebody. Put him back quickly, I’ve got him now.` },
            { say: "Which would you like it to be?", back: `Would I like... *She hums a bar and loses the tune.* Do you know, it’s never once crossed my mind that I could choose. I’ve been so careful. I’ve only ever described.` },
            { say: "What else have you lost?", back: `What’s to the left of the stairs. I walk in, I hang up my shawl, there are the stairs, and on the left it goes sort of brown. I’ve always hurried past it. One does, in someone else’s house.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Four walls and a red door",
        start: `Sleeves up, patron. I’ll cut and you hold. I’ve been told I’ve clever hands by nine different governors, and I’ve never once had them near a saw.`,
        mid: [`Three windows, then two, then the little round one. That’s Grandmother’s.`, `Gently, my dear, that’s somebody’s bedroom.`, `Is that glue, or have you put your sleeve in the soup?`, `He’ll want to be able to stand up in the doorway. He’s a tall man, for five inches.`],
        splendid: `Not a crack of daylight in it. Mm. If one of them leaned out of there now and complained about the noise, I’d apologise.`,
        fair: `The top floor’s got a small slouch. So has Mr Pang. Shall we say that they’ve grown alike?`,
        poor: `It looks as though it’s had bad news. *Her shoulders are shaking.* Oh, my dear. Turn it a little. Turn it back. We’ll say there was a storm.`,
      },
      close: {
        pages: [
          `It’s stood on her table for two evenings, and she has been walking round it with a taper, sending men away from her door. The front is right. She’s sure about the front, down to a chip in the third step. It’s when she comes round behind that she slows down.\n\n“What’s wrong with it?” you ask her.\n\n“Nothing at all. It’s very pretty.” She has put her finger in at the round window, up at the top. “I can’t see in, that’s all. I can hear them. I could tell you what’s on the stove. But when I try to say what colour the wall is, patron, I’m on the wrong side of the street.”`,
          `She takes something from her sleeve. It’s a report, in cipher, one of her own, folded as small as it’ll go. You’ve seen her read reports in the bath, over breakfast, upside down across a rival’s desk. This one hasn’t had its seal broken.\n\n“I sent someone,” says Liu Qing. “I could have sent someone any morning for four years. It was only ever a street.” She turns it over. “I know what it says, he’s got no poker face. The shop’s there. The man who made it is still alive; he’s eighty, he’s called Bian. It’s still in the window. Nobody ever bought it.” Below you, on the terrace, someone’s laughing over a dropped tray. She waits until it’s over. “It’s an hour by river. I could be home for supper.”`,
        ],
        ask: "She holds the paper out over the taper, not quite near enough for it to catch.",
        answers: [
          { label: "“We’ll go tomorrow, first thing.”", tone: "righteous", reply: `“First thing,” says Liu Qing. “I’m never up first thing. I’m a creature of the evening, patron, I’m famous for it.”\n\nAt five next morning there’s a tap on your door. She is in plain grey cotton, without a scrap of paint, with her hair in a plait. You would pass her in a market. She’s carrying a basket with a cloth over it, and when you ask she says it’s only that one oughtn’t to go visiting with empty hands.\n\n“It’s skewers,” she says. “I know. Don’t say anything.”` },
          { label: "“You don’t have to look, you know.”", tone: "neutral", reply: `“No,” says Liu Qing. “I could keep it. It’s kept very well.”\n\nShe watches the flame a while. When she was nine, she tells it, it was the one thing that nobody had the key to. It would be so easy to leave it at that.\n\n“But then I’m still standing in the road, aren’t I?” she says. “With him counting his change.” She takes her hand away from the taper. There’s a brown mark on one corner of the paper. “Come with me. You needn’t talk. Just be somebody who’s got hold of my arm because I asked him to.”` },
          { label: "“What if the Pangs have moved?”", tone: "demon", reply: `She stares at you.\n\n“They’d never,” says Liu Qing. “He’d have to find somewhere for the rope!” And then she’s away, she’s got her forehead down on the roof of the little house, and she’s laughing in a manner that Madam Rong would have docked her for. “Twenty-two years! They might have let it! It might be LAWYERS!”\n\nIt has done it, though. The paper’s open. She reads it wiping her eyes. “Lacquer Street,” she says. “Number nine. Get your coat, my dear. We’d better go round and see.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "Number Nine",
      open: {
        place: LACQUER,
        pages: [
          { by: "1c", say: [
            `She’s talked the whole way: three rumours, a recipe, and a thing about an abbot’s hat that you’ll have to ask her about later. At the corner of Lacquer Street it stops. She has the basket in both arms. The skewers have gone cold.`,
            `She had hold of your arm when you got off the ferry, and she hasn’t said a word since. At the corner of Lacquer Street her fingers close. You can feel all five of them through your sleeve.`,
            `“If it’s lawyers,” she’s been saying, all the way from the ferry, “I shall sue somebody, on principle.” At the corner of Lacquer Street she stops saying it.`,
          ] },
          `It’s a narrow, sooty sort of street. There’s a tobacconist’s, shut. She goes to a particular place on the cobbles in front of it, looks down to see that she’s got it right, and turns round. Then she frowns, and gathers up her skirt, and crouches, until she’s about as tall as a child of nine.\n\nIt’s there. It’s in the window opposite, up on a box, between a tray of hinges and a dead wasp. It’s smaller than yours. The red has gone to brown. All its windows are dark.\n\n“It was a fish,” says Liu Qing. She is still crouching there, with a cart trying to get by.`,
          `Through the glass you can make out a bench, and an old man bent over it. He’s holding a needle up to the light, and a thread. He misses. He breathes, and tries again, and he misses.\n\nShe’s talked her way into treasuries. You’ve seen her get by four guards and a chamberlain on the strength of a yawn. She’s got to her feet; she’s crossed the road; she has one hand flat on the door of number nine, and she’s looking at it as if somebody had taken all the words out of her head and shaken them.\n\n“I need a reason,” she says. “What do people SAY? When they just go into a shop?”`,
        ],
        ask: "The old man’s seen the two of you through the window. He squints. He puts down the needle.",
        answers: [
          { label: "“Tell him you’ve been here before.”", tone: "righteous", reply: `So she does. “I’ve been here before,” says Liu Qing to the old man, over the noise of the door, in a voice you hardly know, with nothing on it. “A long time ago. I liked your house.”\n\n“Did you?” he says. He’s got sawdust in his eyebrows. He looks at her as he’d look at a joint he’d once cut. “It’s not for sale. It isn’t what you’d think.” But he’s pulled out the other stool, and wiped it with his cuff.` },
          { label: "“Hold up that basket. Ask if he’s eaten.”", tone: "neutral", reply: `He hasn’t. He’s got sixty dolls to finish for the spring market, he says, and they’ve none of them got faces, and his hands have started going off on their own. He eats four skewers standing. He tells her they want salt.\n\n“They do,” says Liu Qing, who’s been told by princes that she’s flawless. “They always do. She never puts enough in.” She’s looking over his shoulder at the back of the window. “I liked your house,” she says.\n\n“It’s not for sale,” says the old man with his mouth full. “It’s not what you’d think, miss.”` },
          { label: "“I’ll go in. You stay there and wave.”", tone: "demon", reply: `You go in, and the bell goes, and you ask him the price of hinges. He tells you. He isn’t listening. He’s looking past you.\n\nOut there on the cobbles, the most expensive woman on the Crimson river has put up her hand, about as high as her shoulder, and is waving it, feeling a perfect fool, at a doll’s house.\n\nHe doesn’t say anything for so long that you wonder if he’s well. “That’s four coppers,” he tells you, in the end. “You’d better fetch your friend in out of the road.” His hands are shaking a good deal worse than they were.` },
        ],
      },
      needs: [
        { kind: "resource", key: "dragon_koi", effort: 2, use: "scales. He does roofs with them" },
        { kind: "resource", key: "qilin_horn", effort: 1, use: "glue, the old slow kind" },
        { kind: "herb", key: "frostplum", qty: 5, use: "Old Bian. He’s got no teeth for apples" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "liuqing_u2a",
          line: `He’s struck a bargain with me, patron. I paint sixty faces for his spring market, and on Friday he’ll take the house down and let me look. He drove it up from forty. I’ve been fleeced by a toothless man in an apron. It was lovely.`,
          replies: [
            { say: "He said it’s not what you’d think.", back: `They all say that. Every man with a locked drawer. *The bow’s across her knees, and she’s forgotten to string it.* I heard him, my dear. I hear everything. I’m simply not going to know it until Friday.` },
            { say: "What are the faces like?", back: `The first dozen came out as people who want something. I couldn’t stop it! He held one up and said, ‘What’s SHE after?’ So now I think about my old dog while I do them. They’re coming out much better.` },
          ],
        },
        {
          id: "liuqing_u2b",
          line: `I sat up last night deciding what I’d say to them. If one could. I’ve only the one chance to be let in, and I found that I wanted to tell them I’d been well brought up. By them, I mean. That I always wiped both my boots.`,
          replies: [
            { say: "They’d be proud of you.", back: `Mrs Pang would say I was too thin. She’d be right. *She walks on a way, and holds aside a branch.* You said that very quickly, my dear. As if you’d met her.` },
            { say: "What would Grandmother say?", back: `‘Who’s that? Is that the girl from the road? Shut the door, she’s letting the warm out.’ *It’s got a crack in it like an old plate. She clears her throat, and is Liu Qing again.* That’s her being nice.` },
            { say: "Whose idea was wiping your boots?", back: `Mine! He never does the left one. I had to do it for him. *She stops, with one foot in the stream.* I seem to have brought them up as well. Isn’t that funny? Nobody told me I was doing it.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "Sixty small faces",
        start: `Two dots and a dash, patron, and there’s somebody looking at you. You do the eyebrows. Mind what you wish for them. It shows.`,
        mid: [`That one’s heard a joke. Put him by the grumpy one.`, `Don’t press. You’re giving her a past.`, `Twenty more. Old Bian’s asleep. Sh. He whistles.`, `Oh, look at him. He’s just seen somebody he knows.`],
        splendid: `Sixty. And not one of them’s after anything. He’s been down the line with his nose on them. He said, ‘You’ve done this before, miss,’ and I said no, never. It’s the truth.`,
        fair: `Two have a squint and one looks extraordinarily like you. I’ve kept that one back. I’ll pay him for it.`,
        poor: `They look as if we’d shouted at them. All sixty! Old Bian says that children like a doll with troubles. He’s a kind old liar. I ought to know.`,
      },
      close: {
        place: LACQUER,
        pages: [
          `On Friday there are sixty faces drying on a string, and he keeps his side of the bargain. He takes the wasp out first, and then the hinges. He lifts the house down off its box, and sets it on the bench in front of her, and keeps his hands on the roof.\n\n“I did say,” says Old Bian. He turns it round.\n\nThere’s no back. There isn’t anything for it to be the back of. It’s a front: one board, an inch thick, sawn to a point. Behind each window somebody’s pasted a square of yellow paper. There’s a tin bracket nailed up in the middle, to hold a lamp, and above that a great flower of soot.\n\n“It’s a sign,” he says. “It’s to show that I do windows.”`,
          `She’s magnificent. She laughs; she tells him that it’s clever; she puts a finger on the soot and says of course, how else would you do it. She asks about the hinges. You’ve watched her get through dinners like that with a knife at the table. She thanks him with a bow to the exact depth, takes up her basket, and goes out. You find her on the cobbles in front of the tobacconist’s. She hasn’t gone any further.\n\n“There’s nobody in,” says Liu Qing.\n\nShe says it lightly. She has her hand round her own wrist. “I had them up all night with that hip,” she says.`,
          `The bell goes. The old man’s come out after you, in his apron, in the road, with no hat.\n\n“You waved,” he says. “It was raining. A little lass, with that fellow off the boats. She waved at it. I was at the bench. I saw how he’d got hold of you. I knew what he was, we all of us did, on this street.” His jaw is working. “I’d a hinge on the go. I thought, I’ll just finish this hinge. And I looked up, and you’d gone.”\n\nHe’d lit the lamp every night after that, at the same time. In case, he says. He’d kept it up until two winters back, when he couldn’t manage the flint.\n\nLiu Qing has turned round. She’s an expert in what men want when they tell you things. She looks, and he only stands there.`,
        ],
        ask: "It’s starting to rain. Neither of them seems to know how to get back across the road.",
        answers: [
          { label: "“Then it was you who kept them warm.”", tone: "righteous", reply: `He shakes his head. He won’t have it. He finished the hinge, he says.\n\n“Yes,” says Liu Qing. “You did.” She doesn’t tell him that it was nothing. You see him nod, as if it was what he’d come out for. Then she takes his arm, to get him out of the wet, with quite an ordinary sort of grip, and walks him back over. “Twenty years of oil,” you hear her say. “You silly man. And I thought it was HER, wasting candles.”\n\nShe has soup sent in to him on Mondays. It’s never got a card. He sends the pot back with a hinge in it.` },
          { label: "“The Pangs want a house by Friday.”", tone: "demon", reply: `“That’s...” says Liu Qing. It’s not clear, for a moment, whether you are going to be hit.\n\n“Four children,” you say. “And the rope.”\n\n“And her hip,” says Liu Qing. The rain’s running down her face, along with whatever else is. “She’ll never manage the stairs. He never MADE any stairs.” She rounds upon the old man. “Do you do stairs?”\n\n“I can do stairs,” says Old Bian. “I can’t do the needle part.” “I’ve somebody for that,” says Liu Qing. “Go in and get your hat.”` },
          { label: "Buy the front. Carry it home for her", tone: "neutral", reply: `“It’s not for sale,” says Old Bian. Then he sees which of you is asking and why, and goes back in for some string.\n\nHe won’t take money. You end up with it under your arm, in sacking, on a wet ferry, with the bracket digging into your ribs. She sits across from you with her basket on her lap. She doesn’t look at it. When you’re nearly home she leans over and pulls the sacking up on one corner, where the rain was getting to the paint.\n\n“He never did wipe the left one,” she says. You’re not sure that it was meant for you.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "Whoever’s In",
      open: {
        pages: [
          `She’s in splendid form. She has had three ministers to dinner and made each of them cry. The maids are going about on their toes. Someone’s put a shawl over the thing on the side table, and nobody has been told to.\n\n“Don’t be nice to me, patron,” says Liu Qing, pouring you exactly the right amount of wine. “I’m perfectly all right. A woman of thirty-one has found out there was no such person as Mr Pang. I’d advise a client to have a good laugh and a hot bath.”`,
          { by: "2c", say: [
            `She sits down. “It’s the quiet,” she says. “I used to be able to hear them. In the worst of it, at the top of my voice being charming, I’d hear her stick going. And I keep listening, my dear, and it’s only paper.” She’s got one of Old Bian’s hinges in her palm. She’s opening and closing it.`,
            `She sits down. “Old Bian’s been at the stairs all week,” she says. “He’s sent them up in a box, two flights, with a banister. They’re perfect. I don’t know who they’re for. I made such a noise about it in the street, and then I got home and I listened, my dear, and it was only paper.”`,
            `She sits down. The old brown front’s propped on the window sill, where you left it, and she has turned it to face out. “I thought I could hear them if it was near,” she says. “I’ve had my ear on it like a safe-breaker. It’s only paper, my dear. It smells of lamps.”`,
          ] },
          `You take the shawl off. It’s your own house that’s under it, the one that you two made: red door, shell windows, a fish for a knocker. You turn it about. It’s got a back that comes off on two pegs, since you’d thought it might be wanted. Inside there’s nothing but the marks of the saw. It smells of glue.\n\n“I don’t know what goes in it,” says Liu Qing. She has come up next to you in spite of herself. She puts her head right in, earrings and all, and her voice comes out of the round window. “Isn’t that shocking? I had only ever looked through the front. I was so busy being let in. I never thought what I’d want to find.”`,
        ],
        ask: "She draws her head out again, with a curl of wood in her hair. “Say something, patron. Anything. What’s on the left of the stairs?”",
        answers: [
          { label: "“A back door. Down to the river.”", tone: "neutral", reply: `“To the river?” She looks at you as though you’d said it in very poor taste. Then she looks at the wall.\n\n“With a step,” says Liu Qing slowly. “For sitting on. So it’s only at the bottom of the garden, and it’s quite shallow, and one goes down there because there’s a nice bit of evening.” She has got the saw. “And one comes back up when one’s cold.” She’s cut it before you’ve found her the pencil. It’s crooked. It’s the first thing in the house that she hasn’t copied from anywhere.` },
          { label: "“A room with a bolt. On the inside.”", tone: "righteous", reply: `You gave her a door like that, when she came. She’s never mentioned it since. She’s never locked it, either; you’d know, for the bolt squeaks.\n\n“Mm,” says Liu Qing. She’s measuring with her finger. “A small room. A chair, and a hook for one’s shawl. And nobody else would know what she did in there.” She thinks about it further. “She’d eat burnt rice,” she decides. “With her feet up. And they’d all have to KNOCK.” She makes the bolt herself, from a hairpin. She makes you try it with your fingernail. Then she makes you ask to come in.` },
          { label: "“A mess. Somebody’s got to live there.”", tone: "demon", reply: `She’s kept beautiful rooms since she was nine. It was part of the rate. She’s got a maid whose whole work is cushions.\n\n“A mess,” says Liu Qing. You might have offered her opium. She drops an odd hinge in through the front door. It lies there on its side. She drops in her other earring; a walnut shell; the end of your bootlace, which she bites off. “That’s the rope,” she tells you. She sits back on her heels. “It wants a stocking on the stairs.” You find out how small a stocking can be made. It takes until ten.` },
        ],
      },
      needs: [
        { kind: "resource", key: "star_ray", effort: 2, use: "rough skin, to smooth the stairs with" },
        { kind: "resource", key: "frost_opal", effort: 1, use: "a bath. They’ve waited long enough" },
        { kind: "resource", key: "wutong_wood", effort: 1, use: "beds, a table, four stools, one rude chair" },
      ],
      beside: { skill: "scribing", minutes: 25 },
      asides: [
        {
          id: "liuqing_u3a",
          line: `Wallpaper, patron. I’ve cut up some letters. That’s the Marquis of Dun, declaring himself. He’s going round the bath. And that’s a very wicked contract from a salt merchant. I thought that it could do the kitchen.`,
          replies: [
            { say: "Is that wise? They’re secrets.", back: `They’re upside down. If somebody wants to break into a doll’s kitchen and stand on his head for it, my dear, he’s earned the salt trade.` },
            { say: "What’s in the hall?", back: `My bill of sale. *She’s trimming it to go round the door frame. She doesn’t slow down.* The first one. ‘Sound teeth.’ It’s good thick paper. I’ve put it where people will wipe their boots.` },
          ],
        },
        {
          id: "liuqing_u3b",
          line: `I still can’t hear anybody in it. We’ve given them a bath! I put my ear to it this morning, and there was nothing at all, and then I had such a turn. Somebody sneezed. It was the maid, behind me, with a duster. We both screamed.`,
          replies: [
            { say: "Give it time.", back: `I gave it twenty-two years. *But there’s no edge on it. She blows the paper scraps off her knee.* It’s an odd thing. I’m sadder than I’ve been in months, and I’ve slept like a top. Whatever do you suppose is the matter with me?` },
            { say: "Does it need somebody in it?", back: `A house does. Or it’s only carpentry. *She holds a very small quilt to the light; she’s sewn it herself, and the stitches go uphill.* Listen to me. I used to be paid to sound like that.` },
            { say: "We could ask the lark.", back: `He’s been in. He walked straight up the stairs, and shouted, and left something in the bath. I’m calling that a house-warming.` },
          ],
        },
      ],
      make: {
        kind: "chop",
        title: "Beds, and a rude chair",
        start: `Little pieces, my dear. Split it along the grain, don’t bully it. Four beds and a table. I want them to look as if someone had bumped into them.`,
        mid: [`That’s the smallest one’s bed. Leave a gap beneath it, for being under.`, `Lovely. Now spoil it a bit.`, `Whose elbow is that? Oh. It’s mine. I’ve sawdust in places, patron.`, `The chair wants arms. She’ll need something to thump.`],
        splendid: `You could lie down in that, if you were the right size. Look at the little drawer! It STICKS! You’re a genius. Nobody ever makes them stick.`,
        fair: `One’s got a short leg. Leave it, my dear. There’s a cartwright who’ll be along for that, one of these days.`,
        poor: `It’s a table, if it’s kept against the wall. And that’s a bed with opinions. Mm. I’ve slept on worse, and it was a great deal better upholstered.`,
      },
      close: {
        pages: [
          `It’s been standing on the low chest by the balcony for a week, with the back off, because she likes to pass it. This morning the grandmother’s chair was in the bath.\n\nYou both thought it was the lark. But the next day all four beds were in one room, pushed together, and there was a pea on the table on a scrap of blue cloth. The day after that the stocking had moved up a stair. Nobody in the Wing would own to it. Liu Qing, who has nineteen agents in three cities, had tied a hair across the back door. So here you are, behind a curtain, the two of you, at the hour when the lamps are lit, trying not to breathe on one another.`,
          `It’s the lamp-woman’s girl. She’s called Wick; she’s six or so; she comes in with her mother at dusk, and she’s supposed to sit on the bench. She gets down on her stomach before the open rooms as if she’d been doing it all her life. “He’s home,” says Wick. She walks something in at the red door, two walnut halves and a bead. “Wipe your feet! BOTH of them!”\n\nBeside you Liu Qing doesn’t make a sound.\n\n“And that’s the baby, he’s bad. And she lives on the top.” There’s a clothes-peg going up the stairs with enormous earrings on. One of them’s a real one; you’d hunted for it everywhere. “She’s got a stick. She’s dreadful,” says Wick with deep respect. “Everybody’s scared of her, and she gives them sweets.”`,
          `“Bedtime, Wick!” calls the mother from the gallery. She isn’t bought, or lost, or anyone’s. She’s just been told to come. She goes off down the passage, complaining that it’s not even dark.\n\nIt is dark. You come out from the curtain. She’s left a stub of taper alight in the kitchen, in a thimble, and all the little shell windows have gone yellow. Liu Qing lowers herself to the floor. She looks in, room by room, with her chin on her arms. Someone’s been given the bed by the window. The rope’s been tidied. And round the back, out on the step, are two pegs that you haven’t seen before, side by side, with a twig between them for a rod.\n\n“I had that wrong, then,” says Liu Qing. “I always thought that I’d got to be the one who was let in.”`,
        ],
        ask: "She touches the two on the step, very lightly, so as not to knock them. “I asked her about those,” she says. “She says that they don’t do anything. They just sit there. Who are they, do you think?”",
        answers: [
          { label: "“The landlady, and her patron.”", tone: "neutral", reply: `“Mm,” says Liu Qing. “He’s a bit wooden.”\n\n“She’s wearing a good deal.”\n\n“That’s a peg, my dear. She’s wearing nothing whatever.” But it’s only from habit. She’s moved over against you, on the bare floor, in a dress that oughtn’t to be sat in. The taper’s burning low in the thimble. She could lean in and put it out, and she doesn’t, and you don’t.\n\n“He’s late with the rent,” she says after a while. “She’ll have to speak to him about it.” Her head comes down on your shoulder. “In the morning, shall we say?”` },
          { label: "“Nobody. They’ve just come out for the air.”", tone: "righteous", reply: `“Nobody,” says Liu Qing. She tries it over. All her life she’s had to be a particular person by the time the door opened.\n\nYou get down flat beside her, so that you can see it from where the two pegs are. There’s the step; there’s the edge of the chest, which would be the bank. Past that is the whole dark room, with the lamps going along the gallery outside, and somewhere a girl being washed against her will.\n\n“Isn’t it quiet?” she says. A door bangs below. The lark swears. Someone drops a tray. “It’s so nice and quiet,” says Liu Qing, and she closes her eyes.` },
          { label: "Knock on the red door, and wait", tone: "demon", reply: `It’s a very small knocker. You have to use your nail.\n\nShe looks at you round the side of the house. She sees what you’re about, and you watch her begin to do one of the eleven smiles, and then not manage it. She reaches in through the back with two fingers. It takes her three tries. The red door comes open about an inch, and there’s the light, and one of her eyes.\n\n“Who is it?” says Liu Qing. It’s a cracked old voice like a plate, and it wobbles. You say that it’s only you.\n\n“Well, don’t stand there in the road,” she says. “You’re letting the warm out.”` },
        ],
      },
    },
  ],
  thing: {
    name: "The House with a Back to It",
    glyph: "屋",
    look: [
      `Three floors, a red front door, shell windows and a fish for a knocker, about as high as a tea-table. The back comes off on two pegs. Every morning the furniture is somewhere else, and nobody puts it right.`,
      { by: "1o", say: [
        `The top floor belongs to an old woman with a stick. She’s a horror. She gives people sweets.`,
        `There’s a bath, of opal, and a list beside it of whose turn it is. It’s disputed.`,
        `At dusk somebody always says who’s in. It changes.`,
      ] },
      { by: "3o", say: [
        `At the back a crooked door goes down to the river. There are generally two people on the step.`,
        `To the left of the stairs is a room with a bolt on the inside, made from a hairpin. You have to ask.`,
        `To the left of the stairs it’s an utter mess. It has taken a good deal of trouble to keep it that way.`,
      ] },
    ],
    lifts: ["fishing"],
    art: "A handmade doll’s house three storeys high on a low lacquered chest beside a balcony at night, red front door with a tiny brass fish knocker, windows of thin mother-of-pearl glowing yellow from a taper stub set in a thimble in the kitchen, the back wall lifted off to show small untidy rooms, stairs with a tiny stocking on them, an opal bath with a chair in it, two clothes-pegs side by side on the back step with a twig for a fishing rod, silk lanterns out of focus behind, painterly xianxia style, 16:9, no people",
  },
  ends: [
    `Liu Qing, who had lived for twenty-two years in a house with no inside, was seen upon the floor of her own Wing with the Sovereign, being late with nobody’s rent. The lamp-woman’s daughter has let the top floor.`,
    `A house was built in the Silk-Lantern Wing after one that had never had any rooms. The Sovereign and Liu Qing went out by its back door to take the air, and it was very quiet, apart from everybody.`,
    `The Sovereign knocked at a door the size of a playing card, and waited, and was told not to stand in the road. The maids of the Silk-Lantern Wing say that Liu Qing left the lamp in the window that night.`,
  ],
  later: [
    {
      who: "liuqing",
      talk: {
        id: "liuqing_ul_wick",
        line: `There’s been a scandal in the house, patron. The baby’s run off with the clothes-peg from the second floor. Wick came to tell me before breakfast. I had a duke waiting. I said that he’d have to be patient, there’d been an elopement.`,
        replies: [
          { say: "How did the duke take it?", back: `He asked who the peg’s people were. He’s got daughters. We all three of us ended up on the floor, my dear, and he told Wick a good deal more about his treaty than he’d meant to.` },
          { say: "And the old lady on the top floor?", back: `Delighted. She’s banging her stick. *She tucks one foot under herself.* Wick lets me do the voice. I’m told it’s “nearly right”. I’ve never worked so hard for a notice in my life.` },
        ],
      },
    },
    {
      who: "liuqing",
      talk: {
        id: "liuqing_ul_lamp",
        line: `I’ve had the old front mended and sent it back to Lacquer Street, my dear. Mr Bian’s got it in his window again. I found him a boy, for the needles. The boy does the lamp as well. At the same time every evening, he’s very strict.`,
        replies: [
          { say: "In case?", back: `In case. *She turns her cup a little way round, and back.* It’s a wet street. I thought that whoever goes by there ought to have something to look at. I’ve also got a man in the tobacconist’s, patron. He’s looking at wrists.` },
          { say: "Has Bian forgiven himself?", back: `No. I don’t think that he will. He comes to supper on Mondays, and he tells me that the soup wants salt. Shall we say it’s a standing arrangement?` },
        ],
      },
    },
    {
      who: "sutang",
      talk: {
        id: "sutang_ul_house",
        line: `Liu Qing came down to the kitchen yesterday, Sect Master, and asked me for a pan of rice, THIS big. *Thumb and finger, a bean apart.* Burnt! I said, who for? She said, “Fourteen people and a peg.” So I did it. You try burning six grains evenly!`,
        replies: [
          { say: "Did they like it?", back: `The smallest one won’t eat anything white! I got sent it BACK! *She’s laughing so hard that she has to hold the table.* So I did it again with a bit of plum. I’ve cooked for the Third Elder, and he’s not as fussy.` },
          { say: "She trusts you, asking that.", back: `Do you think so? She sat on my flour bin for an hour, after. She didn’t get one bit of gossip out of me. I don’t think she was trying. *She picks at her sleeve.* She just told me about somebody called Mrs Pang.` },
        ],
      },
    },
  ],
};
