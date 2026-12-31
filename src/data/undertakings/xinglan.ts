// Saintess Xing Lan's undertaking: a great glass that looks down. Kept from her own files: the glass room she broke pane by
// pane (domains/oath/oath5.ts), that she has never once looked down (walkTidbits), the grey people of the old charts, the
// Thursdays she reads Heng the weather (domains/courtsB.ts), the fox read under a blanket, Rou's betting book, Archivist
// Lian's “lost to breakage”, Elder Gan's “as I was saying”. The village is a new one: not hers.
import type { Undertaking } from "./types";

const CHAMBER = { art: "realmplaces/starfall_celestial_court_tower", name: "The Lamp Tower" };
const TERRACES = { art: "realmplaces/starfall_celestial_court_terraces", name: "The Western Terrace" };
const GALLERY = { art: "realmplaces/starfall_celestial_court_gallery", name: "The North Gallery" };
const HALL = { art: "realmhall/starfall_celestial_court_hall", name: "The Hall of the Open Dome" };
const ELBOW = { art: "realmplaces/azure_mist_valley_terraces", name: "Elbow, in the River’s Bend" };

export const UNDERTAKING_XINGLAN: Undertaking = {
  id: "xinglan",
  title: "The Downward Telescope",
  hook: "She has eleven excellent scientific reasons, and nobody believes a single one",
  place: TERRACES,
  nick: { by: "2c", say: ["Busybody", "Neighbour", "Long Nose"] },
  chapters: [
    /* ------------------------------------------------------------------------------------------------ I */
    {
      title: "Eleven Excellent Reasons",
      open: {
        place: CHAMBER,
        pages: [
          `“Read it out,” says Xing Lan. “In a normal voice. I want to hear whether it sounds mad.”\n\nIt’s a sheet of the Court’s good paper, ruled in silver, and headed *Concerning the Making of a Great Glass, to Be Pointed Downwards: Eleven Reasons.* You read them out. One is the bending of light in damp air. Two is river levels. Three is geese. Somewhere about six (*Chimneys, general behaviour of*) she begins to walk up and down. By nine she has stopped looking at you. Eleven is only two words long, and the ink’s been gone over twice. *General interest*, it says.\n\n“It’s extremely scientific,” she tells the lamp. “Rou laughed. Mo Qing asked me if I was eating properly.”`,
          `“There’s a pin in them, you see.” She takes hold of the brass telescope at the window and swings it down, and it stops dead with a click, level with the horizon. She does it again. Click. “They’ve all got one. I’d supposed that it was something to do with the bearings. So I asked the instrument-maker, and he went red, and he said, ‘It’s so nobody points it AT anything, Saintess.’”\n\nShe’s got it by the nose, like a horse. “There’s a hole in the clouds, off the western terrace. It’s about as big as a tablecloth. If you get in the right place you can see a bend in a river, and some smoke. I looked it up. It’s called Elbow. There’s a village down there called ELBOW, Sect Master, it’s got forty-one chimneys, and in this entire Court nobody can tell me one single thing about it.”`,
          `Then she opens the linen cupboard. Behind the spare quilts there’s a hip bath, full to the brim with broken glass, and it lights her face from underneath, very slightly blue.\n\nYou know it. You held a corridor while she broke it, six tall panes with a narrow bed behind them. “I didn’t know what one does with it,” she says. “It’s the clearest glass that was ever poured. It had to be. They wanted to see in.” She picks out a piece and looks at you through it with one enormous eye. “I thought that it might like to go the other way round.”\n\nShe puts it back among the rest. “There’s a difficulty. I’ve lived up here for five hundred years, and I’ve never looked down. I get as far as the rail, and my knees go. So I’ll need somebody to hold on to my sash.”`,
        ],
        ask: "She gives you the eleven reasons and a brush. “Which of them do you believe? Honestly. Put a tick.”",
        answers: [
          { label: "Tick number eleven", tone: "neutral", reply: `She looks at the tick for some time. “That one isn’t really a reason,” she says. “It’s only what was left when I’d run out of them.”\n\n“It’s the only one that you went over twice.”\n\nShe takes the paper back and blows on the ink until long after it must be dry. “Rou’s opened a book on it,” she says. “On what the real one is. I’ve told her that there isn’t a real one, and she’s giving nine to one against that.”` },
          { label: "“None of them. When do we start?”", tone: "demon", reply: `“None?” She’s stung. “I was up half the night with the geese!” Then the rest of it arrives, and she looks at you, and at the hip bath, and at you. “You think that I’m making it up, and you’re going to do it anyway.”\n\n“I think that you’ll tell me when you know.”\n\nShe folds the eleven reasons into a small hard square and pokes it up your sleeve. “If anybody asks, it’s refraction,” she says. “We’re starting now. I’ve got my boots on. I’ve had them on since Tuesday.”` },
          { label: "“I’ll hold your sash.”", tone: "righteous", reply: `“That isn’t one of the reasons.”\n\n“It’s the one that I can answer for.”\n\nShe opens her mouth and finds nothing in it, and has to go and look out of the window. “It’s a good sash,” she tells the glass. “It’s double-stitched. I had it tested. I tied it to the door and asked Archivist Lian to lean.” It’s a good deal later, when you’ve each got one end of the hip bath and are halfway down the stairs, that she adds, “She went right down to the next landing. But the sash held.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "saltpetre", effort: 2, use: "to take the green out" },
        { kind: "resource", key: "flame_lily", effort: 2, use: "a fire that’s hot enough" },
      ],
      beside: { skill: "mining", minutes: 15 },
      asides: [
        {
          id: "xinglan_u1a",
          line: `Saltpetre clears glass. I’ve known that since I was eight. I’d no idea that it grows on walls, like a beard, or that it gets up your nose. Nobody put that in the book, Sect Master.`,
          replies: [
            { say: "Sneeze away from the lamp.", back: `Why, does it... Oh. OH. It’s THAT saltpetre. *She takes hold of her own nose with both hands, and for quite some time she talks to you in eyebrows.*` },
            { say: "What else do books leave out?", back: `Smells! All of them! I read a siege once in eleven volumes, and it never mentioned the smell. I’m keeping a list. There’s saltpetre, there’s goats, and there’s you, when you’ve been working. That last one isn’t a complaint.` },
          ],
        },
        {
          id: "xinglan_u1b",
          line: `I’ve been practising looking down. I stood on a chair and looked at the floor. That was all right. Then I put the chair on the table. Rou had to come in and talk to me about something else.`,
          replies: [
            { say: "What did you see from up there?", back: `A hairpin. It was right over by the skirting, and it looked so small, and so far off. And I thought, somebody ought to go down and get that. *She taps her pick against the wall.* I suppose that comes under eleven.` },
            { say: "You watch me walk down.", back: `That’s completely different! I’m not looking down, I’m looking at you. You just happen to be at the bottom of it. I pick out the top of your head, and I hold on to that very hard.` },
            { say: "I’d have caught you.", back: `Off a table? *She considers the angle, the height, and you.* You would, wouldn’t you? You’d have been in the doorway with your arms out, looking as if you’d dropped something. ...I might put the chair back up.` },
          ],
        },
      ],
      make: {
        kind: "forge",
        title: "Melting the glass room",
        start: `In it goes. All of it, tip it up! Stand back, it’s going to hiss. No, don’t stand back. I’ve changed my mind. Come here and hold my hand.`,
        mid: [
          `That was the pane by the bed. I know the scratch.`,
          `Blow! It wants to be white. That’s only yellow!`,
          `It’s gone soft. I never thought that it could do that.`,
          `My eyebrows! Have I still got both of them?`,
        ],
        splendid: `Look at it. It’s like a bowlful of morning. *She’s whispering, as if it might wake.* There’s not a bubble in it. I’ve counted, and I’ve counted again, and there’s nothing in there to count!`,
        fair: `There’s a bubble, near the edge. It’s only one. Let’s leave it. I’d like it to have something of its own to look at.`,
        poor: `It’s a little bit lumpy. It’s a little bit like custard. But you can see light through a custard, if you’re patient! It’ll want more grinding, that’s all. It’ll want a LOT more grinding.`,
      },
      close: {
        place: TERRACES,
        pages: [
          `It has to cool for nine nights, buried in ash in the meteor-cutters’ kiln, because glass that’s been hurried remembers it, and goes off like a firework a month later. Xing Lan sits up beside it for seven of them. On the tenth morning the whole of the lower terrace turns out to see it lifted, the foreman and his crew, two of the cooks, and Archivist Lian, who has entered six window panes as “lost to breakage” and feels that they’re partly hers.\n\nIt’s as wide as a cartwheel and as thick as your hand. When the ash is wiped away they all lean over, and there’s the stone underneath, as plain as if nothing were in between. Only, close to the rim, there’s a speck of blue no bigger than a grain of rice, and it won’t rub out.`,
          `“Now it only wants grinding,” says Xing Lan. “That’s nothing. It’s just rubbing.” She has sent down to the Citadel for the lens-makers’ best man, and he’s climbed all nine hundred and ninety-nine steps in his good hat. He bends over it. He doesn’t look through the glass, he looks at the edge, and he licks his thumb and runs it along the rim. Then he puts his hat back on.\n\n“I can’t touch that, Saintess,” he says. “That’s Heng’s.”\n\nThe crew have all found something to look at. “I was a boy in the shop,” the old man says. “He poured those panes himself. It’s got his hand in it. You put that to another man’s wheel, and it’ll fly to bits.” He nods unhappily at the speck of blue. “He put his mark in, look. I don’t suppose you’d have noticed. From the inside.”`,
          `She’s very polite to him, and sees that he gets his tea. When he’s gone she stands with her hands up her sleeves, looking at the big clear disc.\n\n“I go on Thursdays,” she says. Grand Astrologer Heng keeps to his own observatory these days, at the north end, with the blinds down. Once a week the woman he shut in a tower goes along there and reads him tomorrow’s weather. You’ve never asked what else they say to each other. “We don’t,” says Xing Lan. “I read it out, and he says ‘Thank you, Saintess’, and once he said ‘What, wind AGAIN?’ We’ve never mentioned the window. I always sit with my back to his.”`,
        ],
        ask: "She nudges the glass with her toe. “How does one ask a man for that? ‘Good morning, cloudy later, would you mind very much helping me to turn your window round?’”",
        answers: [
          { label: "“Just like that. I’ll stand next to you.”", tone: "righteous", reply: `“Just like that,” she says. She tries it under her breath the whole length of the north gallery. She changes “very much” to “awfully”, and changes it back. At the door she stops with her knuckles up. “If he cries, I shan’t know what to do. He cries at the sunny ones.”\n\nThen she knocks. And what she says when it opens, all in one breath and far too loudly, is, “Good morning! Cloudy later! I want to look at a village!”` },
          { label: "“Don’t. Grind it badly, outside his door.”", tone: "neutral", reply: `She’s shocked, for about as long as it takes to say so. “You can’t do that to a craftsman,” she says. And then, slowly, “It’d be like someone singing flat.”\n\nSo the disc goes along to the north gallery on a handcart. You set it on a barrel directly under his blinds, and the two of you have at it with a lump of sandstone and a great deal of spirit. It makes a noise like a pig in a gate. On the second afternoon, one slat of the blind goes up.` },
          { label: "“Send for him. Tell him to bring his hands.”", tone: "demon", reply: `“Send for him,” she says. “He used to send for me.” She sits down and does it herself. The first try is two pages long and has the word *nevertheless* in it. The fourth says: *Grand Astrologer. Your glass is on the terrace. Bring your hands.*\n\nShe reads that through, goes rather white, and seals it up before she can be fair to him. “I didn’t put ‘please’,” she says, when the boy has gone. She lasts nearly a minute. “I could run after him and put ‘please’,” says Xing Lan, and holds on to the table, and doesn’t.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ II */
    {
      title: "The Man Who Made the Window",
      open: {
        place: GALLERY,
        pages: [
          {
            by: "1c",
            say: [
              `He’d opened the door himself, with his napkin still tucked in his collar: a long, grey, careful man, with a stoop that he got from eyepieces. He looked at her for such a time that you thought he hadn’t understood. “A village,” said Grand Astrologer Heng. “Which?”\n\n“Elbow.”\n\n“I don’t know it.”\n\n“No!” said Xing Lan. “Nobody does! That’s the whole point of it!” And he went back in, and you heard him moving things about, and he came out again with an apron on.`,
              `On the third morning he came out, with his napkin still tucked in his collar: a long, grey, careful man, with a stoop that he got from eyepieces. He walked all the way round the barrel. “That,” said Grand Astrologer Heng, “is a crime.” It was the first thing he had said to her in a year that wasn’t thank you.\n\n“It’s for looking at a village,” said Xing Lan, with her chin up and grit to the elbows.\n\nHe held out his hand for the sandstone, and looked at it, and threw it over the rail. Then he went in to get his apron.`,
              `He came within the hour, with his napkin still tucked in his collar: a long, grey, careful man, with a stoop that he got from eyepieces. He was holding his hands a little way in front of him, as if he’d been asked to deliver them. “It’s for looking at a village,” said Xing Lan. “Downwards.”\n\nGrand Astrologer Heng looked at the disc, and at her, and at the speck of blue beside the rim. “I see,” he said. He seemed to be having some trouble with his collar. “I shall want an apron.”`,
            ],
          },
          `You lay the disc on a barrel, sprinkle it with jade dust and water, put a second one on top of it, and push. Away, and back. Away, and back. Then you go one step round the barrel, so that it wears evenly, and do it again. It takes about forty thousand strokes, and when you’ve done those you wash off the dust and start again with a finer one.\n\n“No,” says Heng from his stool every so often. He’s got his eyes shut. He can hear when it’s wrong. “No. You’re pressing, Saintess.”\n\n“I’m being thorough!”\n\n“You’re being cross. It will come out in the shape.” Rou brings the tea, and stays to watch, crunching, until he turns his head a little in her direction. “And no carrots,” he says.`,
          `You notice it on the fourth evening. The lamp’s lit, and Xing Lan has begun to hum, and she’s stopped thinking about her feet. Push, pull, step. Push, pull, step. And at the eleventh step, every time, she turns about and goes back the other way.\n\nYou look up. Heng’s eyes are open. He’s been watching it, too, and from the look of him he’s been watching it since the first night.\n\n“You may go round, Saintess,” he says. She looks at him blankly. “There’s nothing there. It’s only the gallery.” He has to stop and swallow. “It was eleven paces, corner to corner. I measured it myself. For the carpet.”`,
        ],
        ask: "The stone has stopped. She’s got both hands flat on the wet glass, and she’s looking at a perfectly empty piece of floor. “Have I been doing that the whole time?” she asks you.",
        answers: [
          { label: "“Take my arm. We’ll go round.”", tone: "righteous", reply: `She takes it. She counts out loud, because she can’t do it otherwise, and at eleven she sticks, like a horse at a bridge. You feel it go all the way up her arm. “It’s so STUPID,” she says. “I know that it isn’t there.” You don’t pull.\n\nShe shuts her eyes and puts out a foot, the way you would for a stair in the dark, and it comes down on the gallery floor. “Twelve,” says Xing Lan.\n\nBehind you, Heng’s blowing his nose. You go round that barrel arm in arm until the lamp’s burnt out, and no glass gets ground whatever.` },
          { label: "“Kick it.”", tone: "demon", reply: `“Kick WHAT?”\n\n“The wall.”\n\nShe looks at you, and at the air. Then she hitches up her skirts, takes a run at it, and gives five hundred years a kick that would have stove in a door. There’s nothing there, of course. She goes sailing through and fetches up in an astrolabe, and you hear her laughing before she’s even sat up. “It went!” she’s saying. “Did you see that? It went straight off!”\n\nAfter that she does it every time she passes. Push, pull, eleven, KICK. Heng says that it’s very bad for the figure of a lens. He doesn’t say no.` },
          { label: "“I thought it was a dance.”", tone: "neutral", reply: `“A dance!” She looks down at her feet as if they’d been keeping things from her. “Eleven and turn. Well, it might be,” she says after a bit. “If there was somebody coming the other way.”\n\nSo you come the other way. Push, pull, step, and when she turns, there you are in the place where the wall was, and there’s nothing for it but to go round you. She treads on your foot. She’s thrilled. On his stool, Heng is beating time with a polishing rag, and doesn’t seem to know that he’s doing it.` },
        ],
      },
      needs: [
        { kind: "resource", key: "heaven_jade", effort: 2, use: "jade dust, for grit" },
        { kind: "resource", key: "bat_leather", effort: 1, use: "a leather to polish with" },
        { kind: "dish", key: "millet_congee", qty: 3, use: "for Heng, who forgets to eat" },
      ],
      beside: { skill: "hunting", minutes: 20 },
      asides: [
        {
          id: "xinglan_u2a",
          line: `Frost-bats. They hang there all day long, looking at everything the wrong way up, and they’re perfectly happy. I said good afternoon to one. It opened an eye at me exactly like Archivist Lian.`,
          replies: [
            { say: "What do you suppose it sees?", back: `The floor. Only he’ll think that it’s the ceiling. He’ll be lying up there, thinking, look at all those people, hanging by their boots, why ever don’t they fall off? *She has stopped walking.* I’m going to be thinking about that all day.` },
            { say: "Did it answer?", back: `It yawned. It has about nine hundred teeth, and a tongue like a tiny pink sock. I’ve read four descriptions of the frost-bat, and they were all about the WINGS.` },
          ],
        },
        {
          id: "xinglan_u2b",
          line: `Heng ate the congee. I put it down and didn’t say who’d sent it, and he said, “This wants salt,” and I said, “It does NOT,” and then we both looked at the wall. I think that may have been a conversation.`,
          replies: [
            { say: "It was an argument.", back: `It was, wasn’t it? I’ve never argued with him. I’ve disobeyed him any number of times, but you can do that by yourself. *She’s pleased, and trying not to be.* It did want salt. I’ll take some along. I shan’t mention it.` },
            { say: "Are you still angry with him?", back: `Mondays, mostly. Then on a Thursday he looks round for his spectacles, and they’re on his head. *She scrapes at some grit under her thumbnail.* I had such a good, tidy hatred, Sect Master. He keeps getting crumbs in it.` },
          ],
        },
      ],
      make: {
        kind: "breath",
        title: "Forty thousand strokes",
        start: `Out when you push, in when you pull. And don’t press! He can hear pressing. He can hear me thinking about pressing.`,
        mid: [
          `Away. And back. And step.`,
          `His eyes are shut. That’s good. That’s approval.`,
          `I’ve lost count! It’s either nine thousand or ninety.`,
          `It’s going like silk. Feel. No, with your wrist.`,
          `Don’t make me laugh, it’ll show in the lens.`,
        ],
        splendid: `He hasn’t said no since supper! *She’s got hold of your sleeve with a hand like a flour-dredger.* He got up, and he looked along it, and he said, “Hm.” Did you hear? HM!`,
        fair: `Three noes and a sigh. He says that he’s never seen a better lens made by anyone who was talking. I’ve decided that that’s praise.`,
        poor: `He says it’s got a hip. He says there’s a whole side that’s thinking about something else. That’ll be mine. He’s going to put it right while we’re asleep, and then deny it.`,
      },
      close: {
        place: TERRACES,
        pages: [
          `There’s no tube for it yet. There’s twelve feet of drainpipe, off the laundry roof, with the great lens tied on at one end in oilcloth, and a reading-glass at the other in a nest of string. You carry it out to the western terrace at first light, you and Heng and Rou and the foreman, and lay it over the rail on a folded quilt. It hasn’t got a pin. It tips down past the horizon without a click, and goes on tipping, until it’s pointing straight at the hole in the clouds.\n\nXing Lan is a good ten yards back, holding on to a wall. “I can see beautifully from here,” she says.`,
          `She comes on her hands and knees in the end. She does the last yard flat on her stomach, with her eyes screwed up and your fist in the back of her sash, saying the names of the autumn stars. She gets one eye to the string. You feel her stop breathing.\n\n“Oh,” she says. And then, in quite another voice, “Oh, how AWFUL. They’re upside down!”\n\n“That’s the glass, Saintess,” says Heng. “It turns things over. With a star, nobody can tell.” But she isn’t listening. “There’s a woman hanging up trousers. She’s pegging them on to the ground, and they’re all falling up. There’s a dog walking on the ceiling! There’s smoke coming down out of a chimney, it’s pouring down, and nobody MINDS!”`,
          `Nobody else gets a turn for an hour. She tells it to you over her shoulder, in bits. There’s a red blanket. There are four pairs of drawers, extremely large, and one of them has a yellow patch on the seat. The woman’s mouth is full of pegs, and she’s having words with someone through a window all the same. She’s dropped one. She’s picked it up and wiped it on her front.\n\n“She doesn’t know,” Xing Lan whispers. “It isn’t anything. It’s not going to turn out to be anything, it’s only the washing.” It comes to you that she let go of the rail some time ago. She’s leaning out on her elbows over nine thousand feet of empty air, and she’s forgotten all about it.`,
        ],
        ask: "Rou has the register of instruments open on her knee. “It’s got to have a name, Saintess. For the brass plate.” Xing Lan doesn’t take her eye from the string. “You do it,” she says to you. “I’m busy.”",
        answers: [
          { label: "“The Busybody.”", tone: "demon", reply: `“I am NOT,” says Xing Lan into the eyepiece. “I’m taking observations. She’s put the yellow patch next to the red blanket, and it’s clashing horribly, and if she’d only move the...” She hears it. There’s a silence. “Put it down, Rou,” she says.\n\nHeng says that in ten thousand years no instrument of the Court has ever had a rude name. Then he goes and gets the brass plate, and cuts the letters himself. He does it very beautifully, and he puts a small flourish on the B.` },
          { label: "“The Neighbour.”", tone: "righteous", reply: `She does look round at that, with a ring of soot about one eye. “Is it one? It hasn’t asked them. I shouldn’t think that you can be a neighbour all by yourself. It’d be like being engaged and not telling anyone.” But you see her lips move, trying it. “I’ve never had one,” she says. “There was only the sky.”\n\nHeng cuts the plate. When he asks her how she’d like it spelled there’s no answer; she’s back at the string, saying good morning to a pair of drawers.` },
          { label: "“The Long Nose.”", tone: "neutral", reply: `The foreman has to go and stand behind a crane. “It DOES look like one,” says Rou, sizing up the drainpipe. “It looks like Elder Gan.” She writes it in the register in her best hand, and it’s cut in brass by noon, and from that day on nobody in the Court can wish Elder Gan a good morning without an effort.\n\nXing Lan hasn’t heard a word of it. “She’s got another basket!” she reports, with her own nose squashed flat against the string. “There’s MORE!”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ III */
    {
      title: "What One May Look At",
      open: {
        place: CHAMBER,
        pages: [
          `She keeps a log. It has marbled covers and an index, and she reads you nine days of it at a sitting, with her cold feet tucked under your knee.\n\n“Day one, rain, no trousers. Day two, trousers! I call her the Admiral, because of the way she puts out a line. Day three, the couple by the well had a fight. There were arms in it. He went off down the road for ever, with a bundle, and then he came back for his hat. And then he STAYED, Sect Master! I was on my feet! I was shouting! Day four, the pig got out.” She turns over with a wet thumb. “I seem to have missed supper on day four.”`,
          `She knows forty-one chimneys by their smoke. She knows the tall man who rings the schoolhouse bell, and looks at the sun first as if one of them was late. There are twins, who wave at things: boats, geese, the pig. And then there’s the fourth house from the bridge.\n\n“That’s Two Bowls,” she says. She has stopped bouncing. “He’s old, and there’s only him. When it gets dark he puts the lamp in the window and he lays the table, and he puts out two bowls, and fills them both up. Every night. And then he just sits there.” She shuts the log on her finger. “I’ve been reading about dead wives for five hundred years. There’s one in every other chapter, so that you’ll know the hero’s deep. I never cried at any of them. I had to go and stand on the stair.”`,
          `“So I’ve drawn up some rules,” she says, and naturally they’re ruled in silver. “*What One May and May Not Look At.* Washing, yes, because it’s out of doors. Pigs, yes. Rows, if they come out into the road to have them. No beds, no baths, no babies being fed.”\n\nShe rubs her nose with the end of the brush. “It’s windows that I can’t do. He’s got the lamp right behind him, he might as well be on a stage. But he isn’t, is he? He only thinks that it’s getting dark.”`,
        ],
        ask: "She pushes the paper on to your knees. She’s crossed the windows out and put them back so many times that there’s a hole. “What would you put?”",
        answers: [
          { label: "“‘Not unless they know you’re there.’”", tone: "righteous", reply: `She doesn’t like it. You can see her looking for the way round it, very quickly, like someone patting her pockets. “But then I can’t look at ANYONE,” she says. “None of them know.”\n\n“No.”\n\nShe writes it down. It takes a while, and there’s rather a lot of pen in it. “I’d only like it noted,” says Xing Lan, “that he had fish.” She’s good about it for two whole days. On the third she asks you whether a window with the shutter half closed might not be, strictly, a sort of door.` },
          { label: "“‘Look. But don’t write it down.’”", tone: "neutral", reply: `You might as well have asked her not to breathe in. She looks at the log, with its index. “But then it’d just GO,” she says. “I’d have seen it, and it would be gone, like... like it is for everybody.”\n\nShe thinks that over. Then she fetches her scissors, cuts out one small piece of a page, and drops it down the lamp. She won’t tell you which it was. “Something that he did with his sleeve,” she says. She keeps the rest. “I’ll do one a night,” says Xing Lan. “I’m weaning myself.”` },
          { label: "“‘Anything, so long as you blush.’”", tone: "demon", reply: `“That isn’t a rule, that’s a symptom.” She writes it in, all the same, and that evening out on the terrace you keep the score. The Admiral’s drawers, no blush. The couple by the well, making it up: pink, and she takes her eye away of her own accord and stares very hard at a cloud.\n\nThen it’s dusk. The lamp goes into the fourth window. You see it come up her neck like a tide, right to the ears, and she doesn’t look away. “It works,” she says wretchedly. “I’d no idea that it was going to WORK.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "wutong_wood", effort: 1, use: "a tube that doesn’t hum" },
        { kind: "resource", key: "snow_leopard_pelt", effort: 2, use: "something warm to lie on" },
        { kind: "dish", key: "peach_dumplings", qty: 6, use: "for the night watch" },
      ],
      beside: { skill: "logging", minutes: 20 },
      asides: [
        {
          id: "xinglan_u3a",
          line: `It’s got to be wutong. Heng says that any other wood hums when it cools at night, and then the stars wobble. I said, “I’m not looking at stars.” He said, “Then the PIG will wobble, Saintess.”`,
          replies: [
            { say: "Heng said “pig”?", back: `With a completely straight face! I’ve known that man all my life, and he’s had a joke in him the entire time. *She heaves at her end of the log.* I wonder how long it’s been stuck there. It must have hurt.` },
            { say: "Does he take a turn at it?", back: `He won’t. He does up the screws, and then he steps back and looks at his shoes. I told him that there’s a cockerel with one leg. He said, “Is there,” and polished something that was already clean.` },
          ],
        },
        {
          id: "xinglan_u3b",
          line: `Do you know what’s so lovely about Elbow? I don’t know what’s going to happen. And I’m not even having to shut my eyes! It isn’t written anywhere. Nobody ever bothered. They were all in the grey.`,
          replies: [
            { say: "The grey?", back: `On the old charts. Heroes went in gold, and everybody else was grey, so as not to confuse people. The Admiral’s been grey all her life! I never saw anyone less grey. She’s got a YELLOW PATCH.` },
            { say: "What do you hope will happen?", back: `That he comes back for his hat again. I’ve read a great many famous partings, Sect Master, there’s generally a cliff. And not one of those men ever got as far as the gate and thought, my head’s cold.` },
          ],
        },
      ],
      make: {
        kind: "build",
        title: "Hanging the long tube",
        start: `It’s as long as a boat, and it’s got to swing like a feather. Mind your end! If we drop it, we’ll have killed the pig.`,
        mid: [
          `Up on your side. No, that’s my side. Which is my side?`,
          `Don’t look down! I’ll look down. Goodness. Listen to me.`,
          `Heng says a hair to the left. Whose hair?`,
          `It’s swinging! It’s swinging like a gate!`,
        ],
        splendid: `One finger! Look, I can move it with one finger, and it stops when I stop. *She lays her cheek against the wood.* And it doesn’t hum. I do. It doesn’t.`,
        fair: `It goes round with a bit of a grunt, like Archivist Lian getting up from a chair. But it goes where it’s asked to, and that’s more than she does.`,
        poor: `It droops. If I let go of it, it slides down and looks at its own feet. We’ll have to tie something heavy on the other end. Has anybody got a brick? Has anybody seen Elder Gan?`,
      },
      close: {
        place: TERRACES,
        pages: [
          `The {nick} hangs from a gantry at the end of the western terrace, with a leopard skin underneath to lie on, and there’s a queue. Everybody has a favourite. The cooks follow the pig. The foreman’s whole crew is devoted to the one-legged cockerel. Little Shu from the lower archive brings the lamp-boy to have a look, and they’re so long about it, with their heads together, that Rou has to tap them with a spoon.\n\n“Three to one on geese,” says Rou, licking her pencil. She’s still taking money on the real reason. “It was tens, but Elder Gan’s backed it. He says that it’s the only one with any dignity.”`,
          `Then comes a bright, blowing morning, the sort that the Admiral likes, and Xing Lan is down on her stomach before breakfast. “Sheets!” she calls out. “She’s doing sheets! Four of them, big ones, they’ll be from the inn. She’s putting them up right across the road. Now why would she do that? And there’s something on them. Somebody’s spilled a...” She stops. “It’s writing,” she says.\n\nIt’s upside down, of course. Everybody has a try, and nobody can make it out. In the end Rou gives you her carrot to hold, tucks her skirts into her belt, and stands on her head against the gantry with one eye to the glass, turning slowly purple.`,
          `“WHAT,” Rou reads. Nine thousand feet below, the sheets fill and flap. “ARE YOU.” She stops for breath. “LOOKING.”\n\nNobody on the terrace makes a sound.\n\n“AT,” says Rou, and falls over.\n\n“It will have flashed, Saintess,” says Heng after a while. He’s gone a bad colour. “A lens that size, when the sun gets round to it. It must have been flashing at them every morning for weeks.” The foreman has put his eye to it. “She’s standing out in the road,” he says. “She’s got her fists on her hips. She’s looking right AT me.” And he takes off his cap.`,
        ],
        ask: "Xing Lan’s sitting back on the leopard skin with both hands over her mouth. You’d have expected horror. It’s partly horror. “I was looking,” she says through her fingers, “and she looked BACK. Nobody ever has. What does one say?”",
        answers: [
          { label: "“The truth. ‘You. Sorry.’”", tone: "righteous", reply: `The Court owns exactly one cloth that’s big enough: the white silk that they used to spread under the mandate, sixty feet by two hundred. She cuts it up. Archivist Lian holds the other end and says “breakage” at every snip, with the tears running down her face.\n\nBy noon it’s hanging down the outside of the Lamp Tower, in letters as tall as houses, for the entire sky to read. *YOU. SORRY.* Xing Lan is at the glass, not breathing, for so long that you have to thump her on the back. “She’s fetched the schoolmaster,” she says. “She’s having it read to her twice.” It’s evening before there’s a fresh sheet on the line. *THAT’S ALL RIGHT*, it says.` },
          { label: "“Say something nice about the washing.”", tone: "neutral", reply: `“But it IS nice,” says Xing Lan. “I’ve been wanting to tell someone.” So the mandate silk comes out of its chest, sixty feet by two hundred, and Archivist Lian cuts it in strips, and enters every strip as breakage, and has to be given a biscuit. By noon the outside of the Lamp Tower is telling four provinces, in letters as tall as houses: *YOUR WASHING. IT IS VERY GOOD.*\n\nShe’s at the glass until dark with her fist in her mouth. “She’s read it. She’s gone in. She’s come out again and she’s looking at the washing.” The answer’s on the line by nightfall. It’s only the two words. *I KNOW*, it says.` },
          { label: "“‘Nothing.’ See if she believes it.”", tone: "demon", reply: `“I can’t tell her that! It’s a fib! It’s a fib sixty feet high!” But she has already sent for the mandate silk, and the largest scissors, and Archivist Lian, who cuts it up with her eyes shut, murmuring “breakage, breakage”. By noon it’s hanging down the Lamp Tower, where four provinces can read it. *NOTHING*, it says.\n\nElbow considers this. You can see them doing it; there’s a crowd. Then three of the sheets come in, and one goes out again, with a single word on it. Xing Lan reads it, and rolls over on to her back on the leopard skin, and beats her heels on the terrace. *LIAR*, it says. “She KNOWS me!” howls Xing Lan.` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ IV */
    {
      title: "More Starch",
      open: {
        place: HALL,
        pages: [
          {
            by: "3c",
            say: [
              `*THAT’S ALL RIGHT* was three weeks ago, and she’s hardly been to bed since. It turns out that if you say sorry to somebody, they ask how you are, and then you’ve got to tell them, and there goes another forty feet of silk.`,
              `*I KNOW* was three weeks ago, and she’s hardly been to bed since. Nobody had ever told that woman that her washing was very good, not in thirty years of doing it, and it’s led to a long discussion about soap. There’s hardly any mandate silk left.`,
              `*LIAR* was three weeks ago, and she’s hardly been to bed since. She’s had it copied out and hung up over her desk. She says it’s the first thing that anyone has ever found out about her without looking it up. There’s hardly any mandate silk left.`,
            ],
          },
          `The Admiral’s real name is Auntie Pei. The tall man, who does her spelling, is Schoolmaster Ou. *HOW IS IT UP THERE. CLEAR. YOUR PIG IS OUT. THANKS.* She was told that her sheets sagged, and asked what one did about it, and was told that too, and hung it on the tower to show that she’d understood: *MORE STARCH.*\n\nOnce she asked the thing she’d been longing to. *IS THE OLD MAN SAD. FOURTH HOUSE.* The answer took up most of the road. *OLD BO? NO. GREEDY. EATS TWO DINNERS.* She laughed till she got hiccups. She’d cried over that man for a month! He was having SECONDS! Only one question has ever gone unanswered. There’s a roof down past the willows, with a path to it. *WHO LIVES THERE*, she put. *NOBODY*, said the sheet, and for two days afterwards there was no washing at all.`,
          `And then it turned out that the rest of the world could read. This morning there are thirty-one envoys on the floor of the Open Dome, and they’ve come about the sheets. Two sects have gone to war over *YOUR PIG IS OUT*. There’s not a pound of starch to be had between the mountains and the sea. Then on Tuesday it rained, and the ink ran, and *NO CAUSE FOR ALARM* lost its first word, and the whole of Little Harbour put to sea in its nightshirts.\n\n“As I was saying,” says Elder Gan, who hasn’t been, “it is undignified, it is a danger to shipping, and the elders move that the pin be put back.”`,
          `Xing Lan has got out her eleven reasons. She’s reached chimneys when somebody stands up at the back: a thin brown woman in a straw cape, who’s been waiting since dawn with her hat in her hands. “Headwoman Qiu, from Nettle Bank,” she says. “I don’t know about omens. I only want to ask. Is it us?”\n\n“Is it...”\n\n“That you look at. I’ve a daughter who washes her hair in the yard.”\n\n“No!” says Xing Lan. “It’s only Elbow! I’ve never once, I promise you, I’ve never even...”\n\n“I dare say,” says the woman, not unkindly. “But how’d we KNOW?” And the hall goes quiet, and Xing Lan stands there with her list.`,
        ],
        ask: "“How would they know?” she says to you under her breath. The paper’s shaking slightly. “I can’t think how they’d ever know.”",
        answers: [
          { label: "“Leave the door open. Let anybody check.”", tone: "righteous", reply: `“Anybody?” says Elder Gan faintly.\n\n“Any day,” you say. “Come up, see which way it’s pointing, and read what she’s put in the book.”\n\nHeadwoman Qiu turns her hat round. “It’s a thousand steps,” she says. Nine hundred and ninety-nine, says Xing Lan, and there’d be soup. So that’s how it’s settled. By the end of the month there’s a bench beside the glass that’s never empty, and people who’ve walked for six days to make sure that nobody’s looking at them are taking turns to look at Elbow, and asking after the pig.` },
          { label: "“Fly a flag when it’s open. A red one.”", tone: "neutral", reply: `Headwoman Qiu thinks about that. “And if there’s no flag, and I see a flash?”\n\n“Then you may come up here and break it,” says Xing Lan. “I’ll hold your hat.” That seems reasonable to Nettle Bank. It’s the first treaty the Starfall Court has signed in four hundred years, and one party does it with a thumb.\n\nThere’s some trouble about finding the right red. In the end Auntie Pei sends one up by carrier. It snaps out over the terrace every morning, as big as a mainsail, and you can see it for thirty li. If you’re close to, you can also see that it was once a pair of drawers.` },
          { label: "“If it looks your way, be rude to it.”", tone: "demon", reply: `“How rude?” says Headwoman Qiu.\n\n“As rude as you know how.”\n\nShe puts her hat down on the floor. She gives Elder Gan a small nod, by way of apology, and then, gravely, with both hands and one knee, she shows the Starfall Court a thing that they do in Nettle Bank. Thirty-one envoys stop breathing. “I’d see THAT,” says Xing Lan, round-eyed. “I’d see that and go straight to bed.”\n\n“Well, then,” says Headwoman Qiu, and picks up her hat. You hear that it’s caught on. There are places three provinces off where the entire family does it every morning, facing the Court, just in case, and goes in to breakfast feeling better.` },
        ],
      },
      needs: [
        { kind: "resource", key: "bloodvine", effort: 2, use: "a black that won’t run" },
        { kind: "resource", key: "vulture_quill", effort: 1, use: "pens for very tall letters" },
        { kind: "dish", key: "sturgeon_hotpot", qty: 4, use: "for thirty-one cross envoys" },
      ],
      beside: { skill: "scribing", minutes: 25 },
      asides: [
        {
          id: "xinglan_u4a",
          line: `Schoolmaster Ou has corrected my comma. By LAUNDRY. He hung out a pillowcase with one enormous comma on it, and an arrow. I’ve never been so happy, Sect Master. I’ve never had a colleague.`,
          replies: [
            { say: "Was he right?", back: `He was not! I’ve sent him two pages on it. I mean two bolts. *She blots something the size of a door.* He was right about the other one. I’m not going to tell him. He’ll want a flag.` },
            { say: "What does Auntie Pei say?", back: `“GET ON WITH IT.” In charcoal, on one of the good sheets. And then he’s written underneath, very small, “Quite so.” I think that he’s a little bit in love with her. He’s started using semicolons.` },
          ],
        },
        {
          id: "xinglan_u4b",
          line: `No washing again today. All I asked was who lives past the willows. “Nobody,” they said. *She’s drawn the same letter four times.* You don’t take in your washing because of nobody.`,
          replies: [
            { say: "Let it be.", back: `I AM letting it be. I’m letting it be as hard as I can. I could just know, you see. The old way. It’d take one breath, and they’d never find out that I had. *She pushes her sleeves up.* I’m not going to. Pass me the black.` },
            { say: "Have you turned the glass on it?", back: `There’s only the roof. The trees are in the way. There’s a path, though, and that’s what bothers me. I’ve never once seen anybody on it, and it isn’t overgrown.` },
          ],
        },
      ],
      make: {
        kind: "brew",
        title: "A black that won’t run",
        start: `It has to be as black as the inside of a hat, and it mustn’t mind the rain. Auntie Pei says vinegar. Schoolmaster Ou says NEVER vinegar. You’d better stir.`,
        mid: [
          `Is that black? That’s only very, very purple.`,
          `Smell it! No, don’t. I did.`,
          `It’s on my nose, isn’t it? I can tell from your mouth.`,
          `Drip some on your cuff, and we’ll stand you in the rain.`,
        ],
        splendid: `I’ve had it under the pump for an hour, and it hasn’t budged! It won’t come off silk, or stone, or Archivist Lian. I’m so sorry about Archivist Lian.`,
        fair: `It goes a bit soft at the edges when it’s really pouring. All the words look as if they’ve been crying. I can live with that, if Elder Gan can.`,
        poor: `It’s brown. It’s precisely the brown of gravy, and Rou says the gulls are taking an interest. But it’s waterproof! Nobody can say that it isn’t waterproof.`,
      },
      close: {
        place: TERRACES,
        pages: [
          `It’s a mild, wet dusk, with swifts. *GOOD EVENING ELBOW*, says the Lamp Tower, and the rain runs down it, and it goes on saying so. Xing Lan’s on the leopard skin with the log open beside her, to see them light the lamps.\n\nShe doesn’t need the log for that. “Pei,” she says, and far down in the blue there’s a spark. “She’s got mending. Now it’s the schoolhouse. Now the inn, both windows. They do them off the one taper, so as not to waste it.” Your chin’s on her shoulder. She smells of vinegar. “And Old Bo,” says Xing Lan. “It’ll be fish, that’s fish smoke.” You wait. “He’s late,” she says.`,
          `The last of the light is going. She moves the {nick} by a hair, and screws her eye into it, and you feel her back go stiff.\n\n“There’s a board on it,” she says. “On his window. He’s put up a board.” She doesn’t move. “It’s two planks. There’s a nail in every corner, and one of them’s gone in crooked. He’s done that himself. He got up on something, at his age, with a hammer.” When she takes her eye away it’s got a round red mark about it. “Somebody told him. They’ll have thought it was funny. ‘She wants to know if you’re sad, Bo.’ Somebody told that man that I was watching him have his dinner.”`,
          `She turns up his page. There are nineteen entries in that small, starry hand. *Fish. Fish. Something green. Wiped his eyes (onions?). Laughed, nobody there. Fish.* And at the top, because it saved ink, she has put: *No. 4.*\n\n“I gave him a number,” she says. “I gave him a NUMBER, {name}.” It’s a perfectly steady voice, and it’s horrible to listen to. “They kept a lamp in my window, so that they could see me from across the court. Somebody wrote it in a book. I used to lie there and hate whoever it was that had the book.”\n\nShe gets the big leather cap, and fits it over the end of the glass, and does up all of the buckles, and then she can’t seem to take her hands off the last one.`,
        ],
        ask: "“Don’t tell me what happens,” she says. “I know that you can’t. Tell me what I DO.”",
        answers: [
          { label: "“Go down there and knock.”", tone: "righteous", reply: `“Down,” she says. “Down THERE.” It’s nine hundred and ninety-nine steps, and then it’s the cloud road, which hasn’t got a rail. “I could write to him. I could write it very big.”\n\n“You could knock.”\n\nShe wipes her nose on the back of her wrist. She puts up her fist, as if there were a door in front of her, and gives the air three small taps, and listens to how they sounded. “What if he ANSWERS?” says Xing Lan.` },
          { label: "“Nothing, tonight. Come in, you’re soaked.”", tone: "neutral", reply: `She lets herself be brought in. She lets you take her wet shoes off. “I don’t deserve soup,” she says, and eats it, and holds the bowl afterwards, and looks at it as if it had said something.\n\nYou sit with your backs against the bed, and neither of you talks. At about the third bell you’re nearly asleep. “I’m going down there,” says Xing Lan, loudly and distinctly, to the ceiling. “I’m going to need my boots.” And then she’s asleep before you can answer, with her mouth open, holding on to your thumb.` },
          { label: "“Burn his page. Then tell him that you did.”", tone: "demon", reply: `She tears it out by the roots. It’s gone in a moment or two, fish and all, and she stands there with her fingers in the smoke until you move them. She wants him to have the ash. It won’t go into the envelope, and she has to do it with a teaspoon.\n\n*Fourth house from the bridge*, she writes on the front, and then she’s stuck. “I don’t know what goes before ‘Bo’,” she says. “I don’t know if he’s a Master, or an Uncle, or what he is.” She looks at the pen. “Nineteen times I wrote that man down. I never thought to ask.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ V */
    {
      title: "Fair’s Fair",
      open: {
        place: ELBOW,
        pages: [
          {
            by: "4c",
            say: [
              `It takes a day and a half to go down, and she does the whole of it looking at the back of your neck. She’s got a plain grey hood on, and both hands in your belt. She practises her knock on banisters, on gateposts and on a mule. But at the fourth house from the bridge, where there are two planks across the window, she stands with her knuckles up and can’t do it. Then the door opens by itself.`,
              `She was sitting on the top step in her boots when you woke up, with her eyes shut and a plain grey hood on. It takes a day and a half to go down. She keeps both hands in your belt and looks at the back of your neck, and talks about soup. At the fourth house from the bridge there are two planks across the window. “He’s probably out,” she’s saying, “he’s very likely out,” and the door opens.`,
              `It takes a day and a half to go down. She does it in a plain grey hood, looking at the back of your neck, with one hand in your belt and the envelope held out in front of her in the other, like a candle. At the fourth house from the bridge there are two planks across the window. She’s still holding it out, at arm’s length, to nobody, when the door opens.`,
            ],
          },
          `“You’ll be Upstairs,” says Old Bo.\n\nHe’s enormous. He fills the door like a wardrobe. He’s got an apron on, and a ladle, and Heaven’s Daughter tells him, without a single stop, that she’s sorry, that she looked in at his window, that she wrote it down, that she never will again, and that she’d like to pay for the planks.\n\nHe thinks it over. “It gets me in the eye,” he says.\n\n“What does?”\n\n“That contraption. Flash! In at the window, off the pot, and into my eye. Every morning, just when I’m doing the egg.” He scratches his back with the ladle. “So I put a board up.”\n\nIt’s some time before she can speak. “You don’t mind being LOOKED at?”\n\n“What, me?” says Old Bo. “Nobody’s looked at me since Ping died. You carry on.”`,
          `He gives you soup. Xing Lan goes round the room with her hands behind her, seeing all the things that were on the other side of the lamp: the stool he’d stood on, a brown pickle jar, a pair of boy’s boots on a shelf, very clean.\n\n“Ping did the cooking,” he says. “When she went I’d to learn it. I learned it off how she did it, and she did it for two. I never got the hang of one.”\n\n“So you eat them both,” says Xing Lan.\n\n“That’s what Pei says.” He’s looking out at the back, where a path goes down to the river. He takes the second bowl off the table and puts a plate on top of it. “Well,” says Old Bo. “It’s got to go somewhere.”`,
          `You’d meant to slip off after that. But Elbow has found out, and it’s standing in the road, all forty-one houses of it, and in front, with her sleeves rolled up over arms like a ferryman’s, is the Admiral.\n\n“So that’s you,” says Auntie Pei. She looks Xing Lan over from the hood to the boots. “You’re smaller than your writing.” Somebody laughs, and stops. “You’ve seen my drawers. You’ve seen every pair I’ve got, and you’ve passed remarks, and I’ve nothing against it. But where I come from, fair’s fair.” She folds the arms. “We’d like a look at YOU.”`,
        ],
        ask: "Xing Lan has turned to you, and inside the hood she’s as white as paper. “At me?” she says. “But there’s nothing to see. They’d be so disappointed.”",
        answers: [
          { label: "“There’s glass left over. Let’s make them one.”", tone: "righteous", reply: `You can see her work it out. Six panes, one hip bath, and it’s still half full. “Heng would have to do the figuring,” she says slowly. “And it ought to be on a post, a low one, so that the children can reach.” The twins have waved at everything that ever went over Elbow. They’ve begun to wave at her.\n\n“You’d see right in,” she tells Auntie Pei. “It’s very good glass. I ought to know.”\n\n“That’s the idea,” says Pei. She spits in her palm and holds it out. Xing Lan looks at it with shining eyes, and spits in her own with such a will that she gets her sleeve.` },
          { label: "“What do you think that they’d see?”", tone: "neutral", reply: `“A woman reading,” she says. “And then a woman going to bed. And then it’s the same again, only it’s Thursday.”\n\n“I’d watch that,” says someone in the crowd.\n\n“What’s she reading?” says Schoolmaster Ou.\n\nXing Lan looks round at them: forty-one households, the right way up. It’s a good while before she says anything. “We’ve some glass left,” she tells Auntie Pei. “It’d take about a month.”\n\n“I’m not going anywhere,” says Pei. And that’s how it’s left, except that Old Bo, from his step, says they’d better mind where they put it, or it’ll get somebody in the eye.` },
          { label: "“A copper a look.”", tone: "demon", reply: `“A COPPER?” says Auntie Pei, and she’s off. She has you down to three looks for a copper, with children free, before Xing Lan’s even shut her mouth, and it’s settled there in the road with spit.\n\n“You sold me,” says Xing Lan, all the way back up the cloud road, hanging on to your belt. “Three for a copper! Emperors used to pay eleven carts of silk!” She’s quiet for half a li. “She did beat you down very hard, though,” she says to the back of your neck. “Did you think so? I thought that she must quite want to.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "fire_agate", effort: 2, use: "a polish for the second glass" },
        { kind: "resource", key: "salamander_skin", effort: 1, use: "a coat for it, outdoors" },
        { kind: "herb", key: "wyrmfruit", qty: 4, use: "for a supper with people watching" },
      ],
      beside: { skill: "cooking", minutes: 25 },
      asides: [
        {
          id: "xinglan_u5a",
          line: `I’m practising. They’ll all be looking, so I’ve got to be DOING something. What does one do with a carrot? I mean, I know what one does with a carrot. What does one’s face do?`,
          replies: [
            { say: "Stick your tongue out a bit.", back: `*She tries it, over the chopping board, in deadly earnest.* Like that? Oh! It goes better! It really does go better! Why has nobody ever written that down?` },
            { say: "Nothing. It just sits there.", back: `Mine’s never just sat there. It’s always been FOR something. *She chops for a while, frowning at the end of her own nose.* It’s sitting now. Is it? No, I’m holding it. Don’t look at me. Look at the carrot.` },
          ],
        },
        {
          id: "xinglan_u5b",
          line: `I asked Pei about those little boots, by sheet, and she’s sent a letter. On paper. Folded. There used to be a ferry at Elbow. It went down, one market day, thirty years ago, with nine people. Old Bo’s boy was one. A man called Jiu had the tiller. “We don’t talk about Jiu,” she’s put.`,
          replies: [
            { say: "She folded it. We should, too.", back: `Yes. I haven’t logged it. *The knife starts again, and stops.* I looked up the day, though. We’d a chart for it. There were two battles and a prince. Over Elbow it says, “Fair. Light airs.” Nobody thought to put any more than that.` },
            { say: "He must have been so small.", back: `Seven. She doesn’t say so. But I had boots that size, when the Court came. *She’s cutting everything into exactly equal pieces.* There was new polish on them, {name}. You could smell it from the stool.` },
          ],
        },
      ],
      make: {
        kind: "cook",
        title: "Supper, observed",
        start: `Don’t look at the window! They’re all there, there’s a light on the green, oh, they’ve brought CHAIRS. Be natural. Pass me the natural. I mean the ladle.`,
        mid: [
          `Smile! No, not at them. At the onion.`,
          `I’ve dropped it. Did they see? Use your foot!`,
          `Is this how you’d stir, if you’d done it for years?`,
          `Somebody down there’s eating an apple. AT us.`,
        ],
        splendid: `It’s GOOD! I don’t mean that it looks good, it is good! *She’s waving the spoon at the window with all her manners gone.* Look! We made that! I did the sauce!`,
        fair: `It’s a bit brown on the one side. I’ve turned the dish round so that they get the good half. That isn’t lying, is it? That’s only hospitality.`,
        poor: `There was a flame. It went quite high. Heng says that they clapped. *She has a singed sleeve, and her chin’s up.* Well, I expect they’d been hoping for something of the kind.`,
      },
      close: {
        place: CHAMBER,
        pages: [
          `The second glass stands on Auntie Pei’s drying green, in its salamander coat, pointing up. There’s a rota. Schoolmaster Ou sits by it with an egg-timer to see that nobody hogs, and every evening Elbow takes turns at the top window of the Lamp Tower.\n\nAnd every evening, when the plates are dry and there’s nothing left to do with her hands, Xing Lan goes and stands in it. She stands as she used to at the head of the stair, with her chin up and her sleeves just so, and she doesn’t move for three hours.\n\n“Come and sit down,” you say on the first night. “I can’t,” she says out of the corner of a small, fixed smile. “They’re LOOKING.” On the second night you bring her a chair. She rests one hand on the back of it, as if for a portrait.`,
          `On the third morning there’s one long sheet, right across the road. She can do it upside down by now. “DON’T YOU,” she reads out. “EVER.” And then she doesn’t read any more. You put your eye to the {nick} yourself. *SIT DOWN*, it says.\n\nSomebody coughs. It’s Heng, in the doorway, with a grey book under his arm. There’s a wheelbarrow of them on the landing behind him, every one the same. He has got them up all those stairs by himself.\n\n“I had the window across the court,” he says. “I kept the lamp book, Saintess. I thought that you ought to have it.”`,
          `She opens it in the middle. *Lamp lit. No change.* He writes a beautiful hand. She goes out to the barrow and tries another century, and it’s the same. “That isn’t TRUE,” she says. “I had the hiccups for a week. I learned the flute! I was under that blanket every night with a candle, reading about a fox!”\n\n“Yes,” says Heng. “One could see the light through the wool.” He’s addressing his shoes. “I never entered it. I’d been told to watch that you were there. Nobody ever said to watch if you were all right.” His long hands have got hold of each other. “I used to think, if she’d only break something. Then I’d have to write it down, and somebody would have to go and see.” He bows, and forgets the barrow, and you hear him go down, one stair at a time.`,
          `She sits down then. She does it on the floor, all at once, with the book in her lap. “There’s a twelfth,” she says. “Rou was right, there’s been one all along.” She wipes her nose on a court sleeve. “I know how wars end, {name}. But there’s a bit that none of the books put in. They all do it! They get up from the table, and then it says *And in the morning*. And I could see their lamps. They’ve had supper, and it’s dark, and nobody’s coming, and they’re all in there for HOURS. What do they do?”`,
        ],
        ask: "“I thought that if I only had a good enough glass,” says Xing Lan, “I could look it up.” And then, as if it had just struck her that you might know: “What do YOU do?”",
        answers: [
          { label: "“Not much. Come and do it with me.”", tone: "neutral", reply: `“Not much,” she repeats, with her eyes on your face, like an apprentice. “How do you start?”\n\nYou move over. That’s how. She gets in beside you against the wall, and waits to be told the next part, and there isn’t one. The lamp wants trimming. You’ve got a thread loose, and she winds it round her finger. After a time she says, “Is this it?”\n\n“This is it.”\n\n“It’s very good,” says Xing Lan. It’s long past midnight when either of you remembers the window. Down on the green, somebody put the cover on hours ago and went home to bed.` },
          { label: "“I work. Nobody taught me either.”", tone: "demon", reply: `“Not YOU,” she says. “You must do! You’ve got...” She waves at all of it, the sect, the mountain. So you tell her what your desk looks like at the third bell. She listens with her mouth a little open.\n\n“We’re as bad as each other,” says Xing Lan. She sounds enormously cheered. She gets up, tears a clean page out of the back of the log and rules it down the middle. “*Things That People Do After Supper.* Put down whatever you’ve heard of. Don’t be proud.” By midnight you’ve thought of seven between you, and two of those are whittling.` },
          { label: "“I look up. There’s a lamp in your window.”", tone: "righteous", reply: `You can see it from Cloudpeak, on a clear night. You tell her so. You’ve got papers to read, and you put them down, and go out on the step, and there it is, about as big as a grain of rice.\n\nShe doesn’t say a word.\n\n“I never wrote it in a book,” you say.\n\n“What did you do with it, then?”\n\n“I said goodnight to it.”\n\n“Out LOUD?” You admit that it was out loud. She puts down the lamp book. She gets hold of the front of your robe in both hands, and puts her face in it. “All that time,” she says, muffled, “and I was up here correcting comets.”` },
        ],
      },
    },
    /* ------------------------------------------------------------------------------------------------ VI */
    {
      title: "Please Look",
      open: {
        place: CHAMBER,
        pages: [
          {
            by: "5c",
            say: [
              `She’s been practising not much, and she has a gift for it. She can do an hour now without once asking whether she’s doing it right. Elbow approves. *THAT’S BETTER*, said the sheet, the first time she fell asleep in the window with her feet up. That was before the rain.`,
              `*Things That People Do After Supper* has reached thirty-four. She sends down for new ones. *MENDING*, says Elbow. *CARDS. FEET IN A BUCKET. TELLING THE SAME ONE ABOUT THE GOAT.* She’s tried nearly all of them. She fell asleep in the bucket. That was before the rain.`,
              `She says goodnight to things now. She does it out loud, with the window open: the well, the inn, the pig. She says that there’s nothing to it once you’ve begun, and that she’s five hundred years behind. When you’re at Cloudpeak you get yours last of all, and she waits, she says, in case you’re on the step. That was before the rain.`,
            ],
          },
          `It’s been raining for nine days. The hole in the clouds has shrunk to a saucer, and what you can see through it is brown. The river goes round Elbow on three sides, which is how it came by its name, and it’s always been quiet about it. It’s over the landing now. They’ve carried the pig upstairs at the inn.\n\nThis morning there was one sheet out, soaked through, with stones along the bottom to hold it. She ran to fetch you without her shoes. *RIVER UP*, it says. And underneath, in charcoal, in Auntie Pei’s own hand and nobody’s spelling but hers: *PLESE LOOK.*`,
          `“They ASKED me,” says Xing Lan. She keeps coming back to it. She’s got maps all over the floor, and her hair skewered up with a brush. In the dark they can only hear the river. But from up here you can see every bend for thirty li, and high water comes down it like a cart down a street. “It’s half an hour from the gorge to the bridge. They could all be up the schoolhouse hill in half an hour, if somebody told them when!”\n\nSo she wants a lamp, one that can be read through rain by people who are running. And she wants somebody to sit up every night and watch a river do nothing. Heng has asked if he might. “He says,” she tells you, “that he’s had the practice.”`,
        ],
        ask: "She stops in the middle of the maps. “I could just know,” she says. “The old way. It’d take me one breath, and I’d have the night, and the hour, and who...” She doesn’t say who. “Wouldn’t it be safer?”",
        answers: [
          { label: "“They didn’t ask you to know. They asked you to look.”", tone: "righteous", reply: `She thinks about it, with her thumbnail between her teeth. “*Plese look*,” she says. She goes over to the window and does, for some time, though there’s nothing out there but rain.\n\n“I’ll have to be good at it, then,” says Xing Lan. “That’s all. I’ll have to stay awake.” And presently, in a smaller voice, “I’ve never had to stay awake. It always just came.” You tell her that you’ll see to the tea. She nods. She takes the brush out of her hair and starts drawing the lamp.` },
          { label: "“I’d think no less of you if you did.”", tone: "neutral", reply: `“You wouldn’t, would you?” She has a good look at you, to be sure. It seems to help.\n\n“I’ve known about four hundred floods,” she says. “I had them to the hour. I’d tell the Court, and they’d say ‘How very sad’, and it would be entered. I never got one single person up a hill.” She gets down on her knees again, and finds the schoolhouse, and puts a hazelnut on it. “I don’t want to be right about this one,” says Xing Lan. “I want them all up THERE.”` },
          { label: "“Cheat if you have to. I would.”", tone: "demon", reply: `“So would I!” It bursts out of her. “I’d cheat like Chi Yue! If it comes to it, and I can’t see, then I’ll do it, and I’ll be sorry afterwards, on the stairs.”\n\nShe’s bitten the end off the brush. She takes out a hair. “The trouble is that it makes me stop looking,” she says. “I’d have the hour, so I’d go to bed. And then Old Bo would go back for the boots, and I’d never have thought of it, because that isn’t the kind of thing they put in.” She holds out her hand for a fresh brush. “So we’ll have both,” says Xing Lan. “But we’ll have the lamp FIRST.”` },
        ],
      },
      needs: [
        { kind: "resource", key: "storm_iron", effort: 2, use: "a frame for the great lamp" },
        { kind: "resource", key: "ghost_lantern", effort: 2, use: "a flame that rain won’t put out" },
        { kind: "dish", key: "lantern_congee", qty: 4, use: "for Heng, on nights" },
      ],
      beside: { skill: "foraging", minutes: 35 },
      asides: [
        {
          id: "xinglan_u6a",
          line: `I’m frightened. I thought that I’d just say so. I used to know about a flood for years beforehand, and by the time it came I’d finished minding. *She shakes rain off a lantern flower.* This is much worse. Is it like this for everybody?`,
          replies: [
            { say: "Every time it rains.", back: `And they get up in the morning! They do the EGGS! *She stares at the flower in her hand.* I’d no idea that everyone was so brave. Nobody ever mentions it. Pass me the basket.` },
            { say: "I’m frightened, too.", back: `Are you? *She comes round to your side of the path and walks there, bumping you with her wet basket.* That oughtn’t to help. It’s only two frightened people instead of one. I don’t understand the arithmetic at all.` },
          ],
        },
        {
          id: "xinglan_u6b",
          line: `Old Bo’s taken his board down. He says that I may, if I’ll mind the egg. So I see him have his dinner, and then he goes out at the back to wash the second bowl, and he’s gone for twenty-six minutes. Every night. How dirty can a bowl BE?`,
          replies: [
            { say: "Perhaps he likes the river.", back: `In this? Without a hat? *She sucks a wet finger, frowning.* It’s clean when he comes back, I’ll say that. He dries it on his apron. But it’s got a plate on it when it goes out. Why would you put a plate on it, to wash it?` },
            { say: "Ask him.", back: `I did, on a pillowcase. “MIND YOUR OWN SOUP,” he said. *She’s delighted.* I had it framed. I’ve been told to mind Heaven’s will, and my dignity, and the step. Nobody ever trusted me with soup.` },
          ],
        },
        {
          id: "xinglan_u6c",
          line: `I read Heng’s book this morning, for the river. He’d put, “River brown. No change.” Then he’d crossed out “No change”. He’d crossed it out quite hard. And he’d put, “A heron.”`,
          replies: [
            { say: "That’s a good entry.", back: `It’s the best thing that he ever wrote. I told him so. I said, “I like your heron.” And he said, “It stayed for an hour, Saintess,” and he went pink. HENG did.` },
            { say: "Did you say anything to him?", back: `I took him some salt. *She ties up a bunch of flowers, and does the knot again, and then again.* And I moved my chair. On Thursdays. It was only so that I could see the river. But it does face him a bit.` },
          ],
        },
      ],
      make: {
        kind: "study",
        title: "The lamps, in order",
        start: `If it comes in the dark, their lamps are all we’ll have. So we’ll learn them, like a constellation. It’s the same order every evening. I’ll say who, and you point.`,
        mid: [
          `Pei. Then the school. Then both of the inn’s.`,
          `Fourth is Old Bo. He’s always fourth.`,
          `Those are the twins! They light it twice, for fun.`,
          `No, left of that. That’s only a wet roof.`,
        ],
        splendid: `All forty-one, and you never looked at the list! I’m going to publish it. It’s called the Elbow. It’s the only constellation I know of where somebody’s burning the onions.`,
        fair: `We lost the well cottages, and we got them back again. And you’ve put the pigsty in. Let’s leave it in. He’ll be so pleased.`,
        poor: `That was the inn, twice, and a puddle, and a firefly. We’ll do it again. We’ll do it every night until we could do it asleep. *She yawns until her ears move.* I believe I was.`,
      },
      close: {
        place: TERRACES,
        pages: [
          `It comes on the twelfth night, at the third bell, and it’s Heng who sees it. He doesn’t shout. He walks very fast along the terrace with his book held against his chest, and he says, “The gorge, Saintess. There’s a change.”\n\nShe’s got the shutter off the great lamp before you’ve found your boots. It goes out through the rain like a second moon, long and short, saying the one word that they’ve all agreed on: *UP. UP. UP.* You’re at the {nick}. There’s nothing there but black. Then there’s a spark, and it’s moving, and she shrieks in your ear, “That’s PEI!”`,
          `They go up the schoolhouse hill like beads on a string. She’s got the log on her knee, and she can’t hold the brush, so she says them. The school. The inn. Somebody’s got the pig. That’s the twins, that’s the couple by the well, with one lantern between them. The river comes round the first bend, and you can’t hear it at all, from here. “Thirty-eight,” says Xing Lan. “Thirty-nine. Forty. Where’s four?”\n\nNobody down there has missed him; it’s dark, and they’re all shouting. She swings the glass. And there’s one light, a long way off by itself, going the wrong way. It’s on the path to the willows. There’s silver starting at the edges of Xing Lan’s eyes. She jams the heels of both hands into them. “I don’t NEED it! I’ve been watching that man since spring!”`,
          `“It isn’t to wash,” she says. “It’s got a plate on. It’s to keep it HOT.” She’s got you by the wrist. “He takes somebody their dinner. They said ‘Nobody’. There’s a path, and nobody’s ever on it, and it’s never grown over. It’s Jiu, {name}. It’s the man who had the tiller. He’s been down there in the ferry house for thirty years, and not one of them will say his name. And it was Bo’s BOY. And he’s been feeding him. He’s let them call him greedy all this time, sooner than say.”\n\nThe one small light goes in under the willows, and doesn’t come out. The river has got to the second bend.`,
        ],
        ask: "“That’s Bo’s secret,” she says. “It isn’t mine. And there are forty houses up on that hill who wouldn’t cross the road for him. And there’s about six minutes.” She isn’t looking at the sky. She’s looking at you.",
        answers: [
          { label: "“Tell them. They’ll come down or they won’t.”", tone: "righteous", reply: `*FERRY HOUSE. BO. JIU.* Her hands are quite steady until the last letter. Then there’s nothing left to do but look. The lanterns on the hill don’t move. You count for her: ten breaths; twenty. There are nine families up there who lost someone. “I shouldn’t have,” she whispers. “I shouldn’t have told...”\n\nAnd one lantern comes out of the string, and starts down. It’s low, and it’s fast. “PEI!” screams Xing Lan. Then it’s the school. Then it’s the inn. Then the whole hill comes pouring down to the willows like sparks out of a grate, and they carry two old men away on a door, up to their necks, with the river taking the roof off behind them.\n\nPei’s sister was on that ferry. You don’t hear that until afterwards.` },
          { label: "“I’ll go. You be my eyes.”", tone: "neutral", reply: `You go off the terrace into the cloud. It’s black, and it’s all noise. But on the rain in front of you there’s a patch of light the size of a door, and when it goes left, you go left, and when it shakes, you stop, and there’s a chimney. It sets you down on the ferry-house roof as neatly as a cup on a saucer. They’re sitting astride the ridge, side by side, with the water at their knees and a bowl between them. They aren’t talking. “There was a spoon,” says Old Bo.\n\nYou take one under each arm. It’s Heng who tells you, later, how she kept the beam on you. She’d had to climb out over the rail to do it. She was hanging by the knees, over nine thousand feet, shouting “LEFT!”, and he was holding on to her sash.` },
          { label: "“Hold on to me, and look down.”", tone: "demon", reply: `“Look DOWN?”\n\n“You know where everything is.”\n\nShe puts both arms round your neck, and you step off the terrace, and the cloud comes up like a floor. You feel her open her eyes. “LEFT!” she’s bawling in your ear. “That’s the inn! Left of the inn! Mind the well!” She looks the whole way. You go in through the ferry-house thatch, into water to your waists, and there are two old men up on a table with a bowl between them, and nobody but the one has laid eyes on the other for thirty years.\n\n“Good evening,” says Xing Lan, with her teeth chattering, and holds out her hand to him. “I’m Lan. From Upstairs. I saw your path.”` },
        ],
      },
    },
  ],
  evening: {
    title: "After Supper",
    place: CHAMBER,
    pages: [
      `“I’d got it all planned,” she says. “No, I hadn’t. I was going to, and then I didn’t.”\n\nIt’s the first dry week. There’s been supper, and it was soup. You washed and she dried, and there’s one plate fewer than there was. And now it’s dark, and nobody’s coming, and there are hours of it, with the lamp on.\n\nShe sits down. She does it without looking at the window. She has a stocking to darn, and she’s never darned one before, and it’s turning into a sort of purse. You’ve got an orange. Two floors below, Rou is paying out on number twelve. It was Mo Qing who had it, at forty to one. He’d put his money down the same day she wrote the list.`,
      {
        by: "6c",
        say: [
          `“They’ve got Jiu at the inn,” she says presently. “Over the pig. He didn’t want to come, and Pei told him that nobody had asked him. She does his shirts. She hasn’t spoken to him yet, but Schoolmaster Ou says that she’s IRONED them.” She bites through the wool. “Yesterday somebody said good morning to him in the road. It was only the one person. He had to go and sit on the horse trough.” She pulls a stitch tight. “I told a secret, {name}. I lay awake over it. So I sent Old Bo a sheet to say that I was sorry. He put, ‘ABOUT TIME SOMEONE DID’, and then he put, ‘FISH TONIGHT’.”`,
          `“Jiu’s stopping at Old Bo’s,” she says presently. “In the boy’s bed. Do you know that they’d never once spoken? Bo used to put the bowl on the step, and knock, and go away. That was the twenty-six minutes, it was thirteen there and thirteen back. And now there’s only the one table, and Bo says that he slurps.” She bites through the wool. “I went and stood at the rail this morning. I thought, well, I’ve hung off it. And my knees went! They went straight off, just like before.” She sounds quite proud of them. “So I held on to the sash myself, and looked for a bit. I think that may be all there is to it.”`,
          `“Jiu waves to me,” she says presently. “He sits out on Old Bo’s step, and he looks up, and he does this.” It’s one finger, lifted about an inch. “He’s not very good at it. He’d had no one to practise on. Pei says that he came to the green on Tuesday, for his turn at the glass, and nobody said anything, and nobody went home.” She bites through the wool. “He’s the only person down there who knows what I look like wet. I keep thinking of how it was, {name}. The way down, I mean. I had my eyes open, and it was all just THERE. I could see the wells. It was like falling into someone’s kitchen.”`,
        ],
      },
      {
        by: "5c",
        say: [
          `You do not much. It goes on for some time. She puts out a hand, not looking, and you put a piece of orange in it. Neither of you says anything clever. Once she lifts her head, and you know that she’s listening for something, a step on the stair, and then she isn’t. “I kept a place for it,” she says. “In the log. ‘After supper.’ I left two pages. I sat down last night to fill it in, and do you know, I couldn’t think of a single thing that happened.” She’s very pleased. She holds up the stocking to see how it’s getting on, and it’s dreadful.`,
          `The list’s on the wall, over the lamp. There are sixty-one things on it now, and you’ve got a tick against most of them. “We haven’t done forty,” says Xing Lan, with her head on one side. Number forty is *Telling each other something you’ve told each other before*. So you tell her the one about the melon seller. She’s heard it. She tells you about the burned soup, and you’ve heard that. You both do the voices. At the end she puts down the stocking, and gets up, and ticks it, and stands there with the brush. “I should think you could do that one twice,” she says.`,
          `“I dip the lamp,” she says after a while. She’s gone pink, and she’s speaking to the stocking. “When you’re at home, I mean. At the third bell. I dip it twice, and I say goodnight. Out loud. I thought that you ought to know, in case you’d seen it, and thought it was the oil.” You had seen it. You’d gone back in the first time and trodden on the cat, you were so pleased. You tell her that. She doesn’t look up, but she’s sewn the toe to the heel, and she goes on sewing it.`,
        ],
      },
      `Then she fetches out a parcel. “It’s from Pei. It’s for the window.” It’s four sheets from the inn, sewn edge to edge, and they must have been boiled nine times, but when you hold them against the lamp you can still make it out. *WHAT ARE YOU LOOKING AT.* There’s a note. *Everybody else has got one. You choose when.*\n\nShe gets up on the chair, and you hand her the thing to hang it from. It’s an iron pin, about as long as a finger. Heng went round last week and drew them out of every glass in the Court. Down through the hole in the clouds they’re lighting up: Pei. The school. The inn, both windows, off the one taper. And then the fourth, with no board on it, and two bowls on the table, and somebody sitting behind each.`,
    ],
    ask: "Far away on the green, someone’s taking the cover off the other glass. She hasn’t put her chin up. She’s got a darning needle in her mouth. “It’s getting late,” says Xing Lan. “What do people do now?”",
    answers: [
      { label: "“They draw the curtain.”", tone: "demon", reply: `She takes the needle out of her mouth. She looks at you, and goes a slow and lovely pink. And then Heaven’s Daughter, who for five hundred years hadn’t so much as a blind, takes hold of four old sheets and draws them right across.\n\nThe lamp’s behind it. So the last thing that Elbow sees that night, over the edge of the clouds, in letters as high as a window, is *WHAT ARE YOU LOOKING AT.* You can hear them laughing. It has nine thousand feet to come, and it gets there late, and rather faint.\n\n“Good,” says Xing Lan. She climbs down and comes to sit by you, a good deal closer than she was before. The rest of it isn’t in the log.` },
      { label: "“They wave goodnight.”", tone: "righteous", reply: `She thinks about that. Then she goes right up to the glass and puts her hand up, and she doesn’t do it as a Saintess would, from the wrist. She does it like a child on the back of a cart.\n\nNothing happens. Then the twins’ candle goes out, and comes on again. Out, and on. Then it’s the school. Then it’s all of them, the inn, the couple by the well, forty-one lamps winking like mad things, and in the fourth window somebody very large is holding up a bowl.\n\n“They’re doing it BACK,” she says. She waves until her arm gives out, and then she uses the other. And when the last of them has gone dark she pulls the curtain to, quietly, the way you’d shut the door on someone asleep.` },
      { label: "“They say ‘It’s late’, and don’t get up.”", tone: "neutral", reply: `“It’s late,” says Xing Lan, trying it. She climbs down, and picks up the stocking. “It is,” you say. The lamps go out down there, one after another, and she doesn’t count them. At some point her feet get into your lap. At some point she says, “We ought to go to bed,” and you say that you ought, and she tells you what Rou’s face did when she had to pay.\n\nThe curtain’s only half across. Anyone could look in. Heng can; he has the river tonight, and he’s got the window across the court. He sees a woman darning, very badly, and somebody eating an orange. He takes up his pen. *River low*, he writes. *One heron. Lamp lit.* He looks at that for a time. *All well*, he puts.` },
    ],
  },
  thing: {
    name: "The Downward Telescope",
    glyph: "鏡",
    look: [
      "A great glass in a long tube of wutong wood, hung over the edge of the sky with a leopard skin under it to lie on. The lens was once three panes of a window, and it was ground by the man who had made the window.",
      { by: "2c", say: ["The brass plate says THE BUSYBODY, with a flourish on the B.", "The brass plate says THE NEIGHBOUR.", "The brass plate says THE LONG NOSE, and Elder Gan has asked that it be moved."] },
      { by: "3c", say: ["Tied round the gantry is a strip of white silk with the end of a word on it: ORRY.", "Tied round the gantry is a strip of white silk with the end of a word on it: OOD.", "Tied round the gantry is a strip of an inn’s bed sheet, framed. It says LIAR."] },
      { by: "6c", say: ["There’s an old door leaning on the wall behind it, with a river’s mark along the wood.", "The rail in front of it is worn bright in one place, just the width of the backs of two knees.", "There’s a wisp of old thatch stuck in the gantry, and nobody is allowed to sweep it up."] },
      "It has no pin. Down in Elbow, on a post, there’s another like it, pointing the other way.",
    ],
    lifts: ["foraging", "hunting"],
    art: "A very long telescope of pale wutong wood with a great clear lens and a brass plate, hung from a silver gantry at the edge of a crystal terrace in a violet dusk and tipped steeply DOWNWARDS over the rail, through a round hole in the clouds, towards a tiny village in the bend of a river far below, its forty-one windows lit, washing on a line. A snow-leopard skin beneath it, a marbled log book, a plate of dumplings, a half-darned stocking. Saintess Xing Lan lies on her stomach on the leopard skin in a violet robe and big brown boots, one eye to the eyepiece, her feet in the air, laughing.",
  },
  ends: [
    "In that year the iron pins were drawn from all the glasses of the Starfall Court, and the Saintess and the Sovereign hung a great one that looks down. The village of Elbow was given one that looks up. By agreement of both parties there is a curtain.",
    "In that year the iron pins were drawn from all the glasses of the Starfall Court, and the Saintess and the Sovereign hung a great one that looks down. The village of Elbow was given one that looks up. Neither party goes to bed without waving.",
    "In that year the iron pins were drawn from all the glasses of the Starfall Court, and the Saintess and the Sovereign hung a great one that looks down. The river watch was kept by Grand Astrologer Heng, whose entry for one night of it reads: all well.",
  ],
  later: [
    {
      who: "xinglan",
      talk: {
        id: "xinglan_ul_jar",
        line: `Old Bo’s sent up a jar of pickles. It’s a fat brown one. I turned it over. I always turn them over, my mother used to let me push my thumb in while they were wet. And there was a thumb! *She holds up her own.* It isn’t mine. It’s much too big.`,
        replies: [
          { say: "Whose is it, then?", back: `Somebody’s! I put mine in it to see, and it went round and round. *She’s smiling at the thumb.* I sat there with the pickles, thinking, there was another one. Some other person, on some other day, thought, I’ll just do that. I didn’t mind at all.` },
          { say: "Were the pickles any good?", back: `They made my eyes water for an hour. I wrote and told him. He put, “GREEDY”, on a tablecloth. I’m having it hung in the dining hall.` },
        ],
      },
    },
    {
      who: "xinglan",
      talk: {
        id: "xinglan_ul_visit",
        line: `Auntie Pei’s coming to stay. She’s walking up. She’s brought her own soap, because she’s seen our sheets. Archivist Lian has hidden the ceremonial linen, and Schoolmaster Ou has asked if he could come as well, to carry the soap.`,
        replies: [
          { say: "Are you nervous?", back: `I’ve moved the bed four times. I’ve met three emperors in my petticoat and never turned a hair. *She gives you a haunted look.* She’s going to run her finger along things.` },
          { say: "Put her in with the Elders.", back: `I’m going to seat her next to Elder Gan. I haven’t looked ahead. I haven’t needed to. *Dreamily.* He’ll say, “As I was saying,” and she’ll say, “Were you?”` },
        ],
      },
    },
    {
      who: "xinglan",
      talk: {
        id: "xinglan_ul_heron",
        line: `Heng’s up to two herons. He’s put in a pencil sketch of the second one, and he’s given it a hat. In an official record! I read them all on Thursdays now, out loud, and he tells me where I’ve got the voice wrong.`,
        replies: [
          { say: "The heron has a voice?", back: `He says it’s rather disapproving. It’s Archivist Lian. We both know that it’s Archivist Lian, and neither of us will say it first.` },
          { say: "So you’ve forgiven him.", back: `I don’t know. I looked, and I couldn’t find where I’d put it. *She turns a hazelnut round and round.* I asked him about the books, once. The ones with a page folded. No, I didn’t. I nearly did. We talked about the hat.` },
        ],
      },
    },
    {
      who: "moqing",
      talk: {
        id: "moqing_ul_glass",
        line: `I have come into some money, young master. Forty to one. That girl of mine drew up eleven reasons for a telescope, and I said to little Rou, “Put me down for a twelfth.” I did not know what it was. I only knew that there would be one more.`,
        replies: [
          { say: "How did you know?", back: `When she was six she asked me what the stars did in the daytime. I gave her a very fine answer. She waited until I had quite finished, and she said, “But do they mind?” There is always one more. One learns to leave a gap.` },
          { say: "What will you spend it on?", back: `Slippers, for walking down to that inn. I am told there is a pig with a view. *He taps the table, a slow and cheerful tap.* I lived across from that window as well, young master, for a long time. I should have bet sooner.` },
        ],
      },
    },
    {
      who: "chilian",
      talk: {
        id: "chilian_ul_glass",
        line: `She’s got a glass that looks DOWN, boy, and nobody told me! I’ve been bathing in that spring for three hundred years under the open sky! I wrote to ask her how much she could see. She’s sent me back one word. “Elbow.” What does she MEAN, elbow?`,
        replies: [
          { say: "It’s a village.", back: `...It’s a village. *Something goes out of her.* She’s looking at a VILLAGE? I’m lying there in rubies, with my good side up, and she’s looking at somebody’s pig? I’ve never been so insulted in my life. Pass me the wine.` },
          { say: "What did you do?", back: `Waved, obviously. With everything. For about a week. *She drums her nails, and she’s trying not to grin.* Now I hear it doesn’t even point this way. There’s an old hermit on the west rim who’s thanked me very kindly.` },
        ],
      },
    },
    {
      who: "chiyue",
      talk: {
        id: "chiyue_ul_glass",
        line: `I lit my lamp last night, boy, and a minute later something winked at me, down past the clouds. Forty-odd little lights. Well, nobody winks at me. I went and stood in the window to see what they wanted.`,
        replies: [
          { say: "They were saying goodnight.", back: `To ME? *She snorts, and moves the cups about.* I’m the thing that they frighten their children with. ...Did it look rude, me just standing there? I didn’t know what it was. I’d better do something back. What does one do, is it twice?` },
          { say: "That’ll be Xing Lan’s village.", back: `It would be. She collects them. She sent me a sheet once, sixty foot of silk, right across the sky. “ARE YOU EATING.” The exiles all saluted it. *She looks into her cup.* I was, as it happens. I’d gone and got myself a bowl.` },
        ],
      },
    },
  ],
};
