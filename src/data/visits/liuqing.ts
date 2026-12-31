import type { VisitWords } from "./types";

// Liu Qing when you go to her: asleep at the back of a lecture on gravel, mothered by accident, and losing at cards to
// three maids. She was taught eleven smiles and forty lessons, and is finding out what nobody put on the list.
const WING = { art: "halls/jade_pavilion_3", name: "The Silk-Lantern Wing" };
const LECTURE = { art: "halls/scripture_tower_3", name: "Back row, the Scripture Tower" };
const HERBS = { art: "halls/herb_terrace_3", name: "The path by the herb beds" };
const IRONING = { art: "halls/jade_pavilion_3", name: "The ironing room, very late" };
const VIALS = { art: "halls/jade_pavilion_3", name: "Her balcony, one lamp" };

export const VISIT_LIUQING: VisitWords = {
  id: "liuqing",
  home: WING,
  hello: {
    morning: [
      "Mm. Is it morning? I’d heard rumours. Come and sit where you keep the light off me.",
      "You’ve caught me before the paint, patron. This is what the tea sees.",
      "Good morning. I’ve had one sip and two scandals. Give me a moment, and I’ll tell you which was hotter.",
    ],
    day: [
      "Patron. Shut the door behind you, slowly, and give them something to talk about.",
      "I was just about to be bored. You’ve ruined it. Sit down.",
      "Shall we say you were passing? You’re always passing. I’ve had the carpet moved to suit.",
      "Come in, my dear. I’m not doing anything. I’ve been getting rather good at it.",
    ],
    night: [
      "I turned one lamp down when I heard you on the stairs. The other I’ve left up to you.",
      "Everyone’s gone home. You may stop being interesting now, if you’d like to. I have.",
      "You walk differently after ten, did you know? There’s less mountain in it.",
    ],
  },
  back: ["Twice, patron? People will think that you like me.", "Mm. I’d only just finished watching you go."],
  scenes: [
    {
      id: "liuqing_vs_gravel",
      place: LECTURE,
      hour: "day",
      find: "Elder Gu is lecturing on gravel. He’s got to the third of nine kinds. There are four people in the great hall of the Scripture Tower, and three have been sent as a punishment. In the back row, behind a pillar, where the sun comes in, is the fourth: she’s in plum silk, she’s got her cheek on her fist, and she’s listening with an expression of the most ravishing attention. You sit down next to her. It’s only then that you hear it. It’s a small sound, and quite regular. The best-informed woman in the Nine Provinces is snoring.",
      answers: [
        {
          label: "Move your shoulder to where she’s heading.",
          tone: "righteous",
          reply: "She arrives during the fourth kind. She’s heavier than she looks, and she’s warm, and she mutters something about herring. You don’t move. Your arm goes numb in the sixth. At the end the old man ties up his notes, and stops at the end of the row, and looks at her for a while over his spectacles. “She comes every week,” he whispers. “I speak low.” When he’s gone, one eye opens. “It’s the only room I’ve ever found, patron,” says Liu Qing, not lifting her head, “where nobody’s got anything to hide.” The eye shuts. “Were there nine?”",
          later: "I stayed awake for the whole of Elder Gu’s talk on sand, patron. By mistake. It’s FASCINATING. I don’t know where I’m to sleep now.",
        },
        {
          label: "Close your own eyes. Just for a moment.",
          tone: "neutral",
          reply: "It’s dark. There’s a blanket over the two of you. Somebody’s put a cushion behind your head, and there’s a note on it, in a beautiful old-fashioned hand: *You missed pebbles. I shall repeat them on Thursday. Gu.* She’s awake; she’s watching you, with her chin on her knees and the print of a button on her cheek. “You talk,” says Liu Qing. “You said, ‘Mind the third step,’ and then you laughed.” She sounds as if she’d been given something. “I could get a thousand taels for that. I’ve been sitting here for an hour, my dear, deciding who I’d never tell.”",
        },
        {
          label: "Put your hand up. Ask about shingle.",
          tone: "demon",
          reply: "Nobody has asked Elder Gu a question for eleven years. You see it hit him. He puts down his pointer. He takes off his spectacles, and he wipes them, and he says in a trembling voice that he’d hoped someone would raise that. He has drawings. A hand has closed upon your knee, under the desk, like a trap. “It’s going to be DARK soon,” says Liu Qing, hardly moving her lips. You ask him what he thinks of silt. “You’re a monster,” she breathes. But she is looking at the old man, who’s up on a chair, showing them a wave with both his arms. And then she puts up her own hand.",
          later: "They’ve had to move Elder Gu to the big hall, my dear. It got about that I go. There were sixty people for silt. He’s bought a hat.",
        },
      ],
    },
    {
      id: "liuqing_vs_gosling",
      place: HERBS,
      hour: "day",
      find: "Liu Qing is standing in the middle of the path with her parasol up, and she isn’t moving. “Patron,” she says, through a smile you could hang in a gallery. “How lovely. Don’t come any closer.” You look down. There’s something yellow on her shoe. It’s about the size of a bun. It’s asleep. “It was an egg,” says Liu Qing. “Somebody sent it as a gift, and I put it in my muff, and I went to the theatre. And in the second act it LOOKED at me.” The bun wakes, sees her, and says ‘peep’ with its entire body. “I’m frightened of geese,” she says faintly. “Did you know that? It doesn’t.”",
      answers: [
        {
          label: "“It isn’t a goose yet.”",
          tone: "righteous",
          reply: "“When does it start?” You tell her, not for months. She considers this. She takes one step, and there’s a scuffle of small wet feet, and it’s fallen over a pebble. It says what it thinks about the pebble. Before she’s had time to be afraid she’s gone down on her heels, in the silk, and set it the right way up. “You pick your feet UP,” she tells it. “One, then the other. Look at me when you do it, not the ground.” You’ve heard her teach a duchess to cross a ballroom in just those words. The two of them go off along the path. It has the shoulders exactly.",
          later: "The gosling’s learned stairs, patron. He comes down them like a countess. He bit the Salt Commissioner at the bottom, and I’ve never felt so understood.",
        },
        {
          label: "“What does it think you do?”",
          tone: "neutral",
          reply: "“Do?” says Liu Qing. “It thinks that I’m the SKY.” She walks on, very carefully, to show you. It comes after her. She stops; it sits. She shuts the parasol, and it’s thunderstruck: the light’s been moved, by her. She opens it again. ‘Peep!’ “I’ve been stared at by experts,” she says, after some time of this, “and they were always thinking about the next thing. You see? There isn’t one. It’s just pleased.” She’s bent down to it without noticing. It has got hold of one long earring. “Well, don’t PULL, darling,” says the sky.",
        },
        {
          label: "Honk. Loudly.",
          tone: "demon",
          reply: "The parasol goes into the rosemary. She’s behind you with both fists in the back of your robe before the echo’s died, and she’s using words that she can only have got from boatmen. Then it’s quiet. You both look round. It’s standing by itself in the middle of the path, all four inches of it, between you and where she used to be. It has got its stumps of wings out. It’s hissing at you. It’s so angry that it topples over, and it gets up, and it hisses again. “Oh,” says Liu Qing, from under your arm. “Oh, patron. Nobody’s ever.” And she goes round you, geese and all, to pick it up.",
          later: "He’s still not forgiven you, my dear, for the honk. He has a drawing of you. That is, he’s got one of your slippers, and he goes and sits on it and hisses.",
        },
      ],
    },
    {
      id: "liuqing_vs_cards",
      place: IRONING,
      hour: "night",
      find: "The noise leads you down the back stairs. In the ironing room there’s a lamp on the mangle and four women round an upturned basket, and three of them are maids and the fourth’s in one shoe. “She’s got the red ten,” says the smallest maid. “I haven’t!” cries Liu Qing. “You have, miss. You’ve gone pink.” They’re playing for clothes-pegs. The maids have forty each. Liu Qing has two, and she’s already lost her earrings, a comb, and next Tuesday. “I once took a province off a duke at this,” she tells you. She looks flushed, and wildly happy. “I can’t DO it, patron! I look at my cards, and my face simply tells them!”",
      answers: [
        {
          label: "Sit behind her. Say nothing at all.",
          tone: "righteous",
          reply: "She leans back on you as one leans on a wall. You can see her hand; it’s dreadful. You can also see what they see: she gets a queen and lights up like a paper lamp, she loses it, and her lip goes out. She groans. She drums her heels. It’s as if there had been eighteen years of faces waiting on the stairs, and somebody’s opened the door. She’s out by midnight. She has to borrow a peg to go home with. “They saw right through me,” Liu Qing says, on the back stairs, hopping, with an arm round your neck. She says it as though they’d thrown her a feast.",
          later: "I won a peg, patron! One! I had the red ten, I went pink, and they thought it was the heat. I’ve hung a single stocking up with it.",
        },
        {
          label: "“Deal me in.”",
          tone: "neutral",
          reply: "You have sat across the table from sect masters and let them see nothing for a week. The smallest maid studies you with her head tilted. “He’s got two threes and he’s sorry for the green one,” she says. She’s right. It’s a massacre. By one o’clock they have your belt, your left boot and a promise about the henhouse. You and Liu Qing sit side by side in what remains, sharing one peg between you, and she’s laughing so much that she’s had to put her head down on the mangle. “We used to be FRIGHTENING, my dear,” she says. “Do you suppose that it’s catching?”",
        },
        {
          label: "Slip her the red ace.",
          tone: "demon",
          reply: "She feels it come into her hand beneath the basket. She doesn’t start. Her face goes as smooth as cream, and for one second there she is, the terror of the Crimson river; and you see all three girls draw back, not knowing why. Then she looks at it. “He’s given me an ACE!” says Liu Qing. “Look! He had it up his sleeve!” There’s uproar. You’re fined twenty pegs you haven’t got. You are made to iron. She sits up on the table, swinging her one shoe, and eats your forfeit, which was going to be a pear. “I’m so sorry, patron,” she says. “It went right across my face.”",
        },
      ],
    },
    {
      id: "liuqing_vs_vials",
      place: VIALS,
      hour: "night",
      find: "She’s on the balcony with a silk scarf tied over her eyes and a tray in front of her: eleven little stoppered bottles, none with a label. “Don’t say who you are,” says Liu Qing. She tilts her head. “Mm. That’s cheating. You’ve been standing near a horse.” Every scent she ever wore, she says, was picked to make somebody else think of something. So she’s been going about with a dropper, collecting what she likes. She holds one out toward where you’d be if you were a foot shorter. “I’ve mixed them all up. Give me one at a time, and I’ll tell you what I’ve got. It’s very silly. You’ll have to come closer.”",
      answers: [
        {
          label: "Start with the plainest bottle.",
          tone: "righteous",
          reply: "You draw the stopper and hold it under her nose. “Bread,” she says instantly. “From the wrong side of the door.” The next: “A wet dog who’s been somewhere nice.” Rain on hot stone. The inside of a new glove. Each time she smiles before she speaks. The last hasn’t any smell at all that you can find, and she’s quiet over it for a long time. “That’s my pillow,” says Liu Qing. “From the first week here. I kept sniffing it. I couldn’t think what was missing.” She feels for your hand, and takes the bottle out of it. “It was only that nobody’d been there,” she says. “Wasn’t that a treat?”",
        },
        {
          label: "Hold up your own wrist instead.",
          tone: "neutral",
          reply: "She breathes in. She stops. “Ink,” she says. “Iron. Pine. That dreadful soap.” Her nose goes a little way up your sleeve; it tickles. “There’s smoke, but it’s old. It’s a very long way down. And you’ve had an orange, and gave most of it to someone.” It’s true; there was a boy at the well. She has gone on holding your wrist. “I made up that one already, my dear,” says Liu Qing, and she reaches with her other hand, without fumbling at all, to the eleventh bottle, and gives it to you. It’s got a label after all, on the bottom. It says *Mine*. “I couldn’t get the orange,” she says.",
          later: "I’ve got the orange, my dear. I spilled some of it on my collar. My maid keeps looking round to see if you’ve come in.",
        },
        {
          label: "Blow out the lamp. “Now guess.”",
          tone: "demon",
          reply: "“I’ve a scarf on, patron. It makes no difference to me.” But her voice has dropped. You don’t pick up a bottle. You go round behind her chair, and you stand there, and wait. Down in the garden there’s a cricket. You can see her listening: it goes all along her shoulders. “You’re by the screen,” she says. “No. You’re...” You’re very near. You say her name, just under her ear. All eleven bottles go over. The whole night’s suddenly bread and rain and wet dog and gloves, and she is laughing, she’s got hold of your collar with the scarf still on. “I’d know that one ANYWHERE,” says Liu Qing.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "liuqing_v_moustache",
      ask: "What’s the worst secret you ever bought?",
      line: "‘The Duke of Qiao’s moustache is false.’ I paid thirty taels. Then I paid forty, to someone else, to be certain. It was the fourth man who told me where he’d had it from, patron, and I traced it all the way back up the river. It was me. I’d said it at breakfast. I was talking about a cat.",
      replies: [
        { say: "How much did it cost you in all?", back: "A hundred and sixty. For my own remark! *Her shoulders have begun to go.* And it had improved so. When it left me it was seven words long. It came home with a mistress and a pot of glue." },
        { say: "Did you ask for your money back?", back: "From whom? They’d all been perfectly honest. *She laces her fingers over her knee.* It’s the only wholly truthful chain of agents I’ve ever had. I gave them a dinner. I sat at the end of the table, and I felt like a well that’s been sold a bucket of water." },
      ],
    },
    {
      id: "liuqing_v_duke",
      after: "liuqing_v_moustache",
      ask: "And the Duke of Qiao? Was it false?",
      line: "Real as a hedge, poor man. But everyone would keep looking at it. So he had it off, on the steps of his own house, in front of them all, to prove a point. And there was a chin, patron. His wife was at the window. She hadn’t seen it since they were both twenty. She dropped a tray.",
      replies: [
        { say: "Don’t tell me she preferred it.", back: "They’ve a daughter. *She says it with modest pride.* She’s named after me, though they don’t know that. They think that it’s after an aunt. I’ve broken up a fair few homes with the truth, my dear. That’s the only one I ever mended, and I did it with a cat.", later: "The Duke’s growing it back, patron. She says he can have it in the winters. I had that for nothing, from the man who does her windows. He was in tears." },
        { say: "You ought to confess.", back: "I nearly did. I met them at the opera. He has a very good chin. He bowed, and said that he’d had a slander to thank for his happiness, and he’d give a great deal to shake the fellow’s hand. *She holds hers out to you, limp, and shuts her eyes.* I shook it. I said I’d pass it on." },
      ],
    },
    {
      id: "liuqing_v_wink",
      ask: "Is there any charm you can’t manage?",
      line: "Swear you’ll never tell. *She looks along the gallery first.* I can’t wink. Both of them go. My teacher wept. Three weeks we were at it, with one eye tied up in a stocking. She wrote it on my papers in the end: ‘Do not let her attempt it.’",
      replies: [
        { say: "Do it now.", back: "Patron. *She lifts her chin. She gathers herself; it’s like watching a swan get ready to go up. Then her whole face shuts, as if somebody had thrown sand at it.* Well? *You can’t speak.* Yes. That’s what the Governor of Yan did, and he went for a doctor." },
        { say: "Blink slowly, and call it that.", back: "That’s what I’ve done for fifteen years! ‘The slow look.’ They’ve written songs about it. *She does it for you now, very long, very dark; it would stop a clock.* There. I’m thinking the entire time, ‘Left one, left one, you stupid woman.’", later: "I winked, my dear! At the fishmonger. One eye, clean as a whistle! I’ve no idea how. He’s sent me a cod and a proposal." },
      ],
    },
    {
      id: "liuqing_v_dull",
      ask: "What sort of man do you like?",
      line: "Dull ones. No, I’m quite serious. Everybody laughs. A man who’s dull isn’t trying to get anything, patron. He’ll tell you all about his guttering. He thinks you might like to know. I’ve had verse, I’ve had emeralds, and there’s nothing on this earth so restful as another person’s guttering.",
      replies: [
        { say: "The gate wants re-hanging.", back: "*Her eyes close.* Oh, go on. *You tell her about the hinge. It’s the top one. You tell her what the carpenter said, and what you said.* And is it going to be oak? *It’s barely a murmur. Her head’s on your arm.* No, don’t hurry, my dear. What about the bolts?" },
        { say: "I’m wounded. I’m fascinating.", back: "You’re dreadful, you’ve a prophecy. *She pats you.* But you spent nine minutes at supper on whether that soup had barley in it, and I looked at you and I thought, there he is. Shall we say there’s hope?", later: "It was barley, patron. In that soup. I didn’t find out by any of my usual ways. I went and asked the cook. She was very surprised." },
      ],
    },
    {
      id: "liuqing_v_bore",
      after: "liuqing_v_dull",
      by: 0,
      ask: "Your turn. Tell me something dull.",
      line: "I? *She’s sitting up. She folds her hands like someone about to be examined.* I have a drawer. It sticks. *A long pause; you can see her fighting off a double meaning.* It’s where I keep the string. I’ve been putting a bit of candle on the runners. It’s... it’s made a difference.",
      replies: [
        { say: "Which side does it stick on?", back: "The left! *She’s delighted. She leans in.* I thought it was the damp. But it’s dry as a bone in there, patron, I’ve had my hand in it. I believe that somebody’s put the bottom in back to front. *She presses a hand to her cheek.* I could do this all NIGHT.", later: "It was back to front, my dear. The drawer. I had it out on the floor. I’ve told eleven people, and not one of them’s offered me money for it." },
        { say: "Is that a code for something?", back: "No! That’s what’s so... *Her mouth has started to tremble at one corner.* A drawer. I’ve got string in it. I said that to an ambassador last night, and he turned quite pale, and signed." },
      ],
    },
    {
      id: "liuqing_v_quarrel",
      ask: "Where do you go when you slip out alone?",
      line: "To a quarrel. Every ninth day, at noon, on Crockery Steps. There’s a man there, he sells turnips. The first time I was only passing. He told me I had a face like a dropped pie. Nobody had ever spoken to me so. I said his turnips looked like his family. It’s been two years.",
      replies: [
        { say: "Does he know who you are?", back: "He thinks I’m in laundry. *She arranges her sleeve like a woman putting away a jewel.* I go in the grey. I practise, patron, all week, in the bath. Last time I called him a boiled uncle. There was a crowd. Some of them bring stools." },
        { say: "Shall I have a word with him?", back: "Don’t you DARE! He’s got a bad heart. We’ve agreed on no mothers and nothing after one o’clock. *She smiles, rather to herself.* He puts a turnip aside for me, a good one. He throws it. It’s how he says goodbye.", later: "He missed yesterday, patron. With the turnip. He’s never missed. We looked at each other, and he said, ‘Wind.’ I said, ‘Eyesight.’ I’ve been worrying about it all night." },
      ],
    },
    {
      id: "liuqing_v_turnip",
      after: "liuqing_v_quarrel",
      ask: "How’s your turnip man?",
      line: "He wasn’t there. There was only his wife at the stall, and forty people with stools. She said, ‘You’re her, aren’t you?’ He’s got to lie flat for a month. And he’s been so low, patron, she said, for there’s no one in the house who’ll be rude to him. So she took me up.",
      replies: [
        { say: "What did you say to him?", back: "I stood at the end of the bed, in my grey, and I said, ‘You look like something they’d leave on the plate.’ And his whole face! *She has to wait a moment.* He got up on one elbow. He said that he’d seen better legs on a table. His wife was crying into the bolster. We did a full hour.", later: "The turnip man’s up, patron. We had two hundred for it. I called him a parsnip, and he had to be given a chair. He says it’s the finest thing I’ve done." },
        { say: "You could go in silk now.", back: "She said that, the wife. ‘He’d be so honoured, miss, if he knew.’ *She shakes her head.* He’d put a cloth on the chair. He’d mind his tongue. I’ve got four hundred men who mind their tongues, my dear, and only the one who throws things." },
      ],
    },
    {
      id: "liuqing_v_list",
      ask: "What’s the best thing you’ve ever written?",
      line: "‘Onions. Soap. A pear.’ *She has it in her fan case; it’s worn through at the folds.* I could do nine sorts of love letter before I was fourteen, Madam Rong saw to that. And I walked off that dock with nobody to write to. I’d a brush. I thought, what do I need? It took me an hour to get to the pear.",
      replies: [
        { say: "Did you buy the pear?", back: "I bought four. I ate them on a wall. *She folds the thing along its old lines.* I’d forgotten the onions. I went back in the rain, and I’d no notion what one did with an onion. I stood it on the window sill. It grew a sort of flag.", later: "I made a list this morning. ‘Oil. Ribbon. Ask him to lunch.’ I’ve lost it, patron, somewhere in this building. If a footman smiles at you, that’s why." },
        { say: "It’s better than the Marquis’s.", back: "It scans, doesn’t it? *She reads it to you again, in the voice, with the pauses: the onions are a tragedy, the soap’s a sigh; and at the pear a passing maid stops dead, and sits down on the stairs.* Mm. You see? There’s no waste in it." },
      ],
    },
    {
      id: "liuqing_v_rice",
      ask: "Is there one you wish you hadn’t sold?",
      line: "*It’s some time before the fan moves.* A purser. I was twenty. He’d hidden two sacks of rice in with the ropes. I got nine taels for it, from his captain. I thought that he was thieving, patron. I didn’t ask who for. I always ask now. It was for us. It was a bad winter, and he’d heard that Madam Rong had put us all on halves.",
      replies: [
        { say: "Do you know where he is?", back: "Upriver. He’s got a ferry. I bought it for him, through a cousin he hasn’t got. He believes in that cousin. He’s named a dog after him. *She closes the fan, one rib at a time.* I’ve got as far as the landing three times. I can see that he limps.", later: "I took the ferry, patron. I paid my copper. Halfway over I told him. He rowed for a bit. ‘Were you warm enough, at least?’ he said. ‘That winter?’" },
        { say: "You were hungry, and twenty.", back: "I was. It’s a very good reason. I’ve tried it on at night, and it fits everywhere but the shoulders. *She doesn’t look away from you, though you can see what it costs.* You didn’t say it was all right. Thank you. Come and sit on this side. It’s draughty being honest." },
      ],
    },
    {
      id: "liuqing_v_tidy",
      ask: "What have you found out about me?",
      line: "Nothing I’ve sold. *Then, more gently:* You tidy after yourself, patron. When you get up from a chair, you square the cushion. You turn your cup over. You leave a room as though no one had been in it. We did that on the boat. It was so that nobody could ever say you’d been there.",
      replies: [
        { say: "It’s an old habit.", back: "I know. I’ve got its sister. *She takes the cushion that you’ve just squared, and she punches it, in the middle, hard, and sets it back all crooked.* There. Somebody sat there. He was rather broad, and he’d had cake.", later: "You left your gloves here, my dear, and a cup with the tea still in it, and crumbs. The maid wanted to clear up. I stood in front of it like a guard dog." },
        { say: "What did you leave behind?", back: "Nothing, for years. Then one night I scratched a very small pear under the lip of the table. *She turns up the edge of the one in front of you. There’s one here, too. Next to it there’s another, not so well done, which you’d thought that nobody knew about.* I wondered when you’d say." },
      ],
    },
    {
      id: "liuqing_v_asleep",
      night: true,
      ask: "What do you say when you think I’m asleep?",
      line: "You weren’t? *She’s gone still, with one foot on yours.* Oh, that’s unprofessional. Which of us is the spy? I say three things, my dear. Two of them are about your feet. *A hum, hardly there, against your collarbone.* You’ll have heard the third one, then.",
      replies: [
        { say: "Say it now I’m awake.", back: "With you LOOKING at me? *But she’s climbed up onto your chest to do it. Her hair’s come down round the two of you like a tent.* I don’t want anything. That’s the third one. I lie there, {name}, and I look for what I want next. And I’m all out. *Her mouth’s an inch off.* No. Wait. I’ve thought of something." },
        { say: "I heard nothing. Only snoring.", back: "I do NOT... *The pillow gets you across the ear.* I was taught to breathe like a sleeping dove! I practised! *You tell her that it’s more like a bear in a barrel.* Come here and be sorry. No, lower. You can be sorry there for quite some time.", later: "I asked my maid if I snore. She said, ‘Like a dove, miss.’ She’s an appalling liar. I’ve given her the afternoon off, and I’m sleeping on your side." },
      ],
    },
  ],
  favours: [
    {
      id: "liuqing_vf_boots",
      title: "Clothes to go somewhere in",
      glyph: "旅",
      ask: "What are you doing with that map?",
      asked: "“Reading it,” says Liu Qing. “It’s the most shocking thing I’ve got.” It’s an ordinary map of the hill road, with inns on it.\n\nShe’s been to nineteen cities. She’s seen the sea, she’s seen the capital. “Somebody always sent me,” she says. “Shall we say I was delivered? There’d be a litter, with the blinds down. I’d get in at one door, my dear, and I’d get out at another one, and they’d tell me where I was.” Her finger has found a village, two days off. It’s called Goosefoot. There’s nothing whatever in it; she’s made enquiries. “I’d like to go there,” says Liu Qing. “On these.” She puts out a foot, and you both look at it. It’s in a satin slipper with a bell on. “I went as far as the gate this morning, and a stone got in.”",
      answers: [
        { label: "“Good boots. The rest can follow.”", tone: "righteous", reply: "“Boots,” says Liu Qing. She says it as other women say ‘diamonds’. You go down on one knee to draw round her foot, on the back of a treaty. There’s a hard place along the side, where it’s been told for years to be smaller. “They’ll have to be a size up,” you tell her. “Your toes want somewhere to go.” “I’ve had that foot in verse,” she says. “It was a lily. Eleven different men. Not one of them ever thought to ask it where it was going.”" },
        { label: "“Trousers. And a great many pockets.”", tone: "neutral", reply: "“TROUSERS?” “Patron. I’d have to stride.” You say that that’s the general idea. She gets up. She hitches a fistful of silk up in each hand, and tries one down the length of the carpet, and the maid at the far end walks into the door. “And what does one keep in a pocket?” says Liu Qing. String, you tell her. A knife. An apple. She’s come back, rather pink. “I’ve only ever kept things where they’d be looked for,” she says." },
        { label: "“And a sword. In case of bandits.”", tone: "demon", reply: "“I can’t use a sword.” “They won’t know that. Have you ever told anybody what you can’t do?” She takes up the poker, and drops one shoulder; and it’s horrible, you’d give her your purse. “‘I’ve had a long day, gentlemen,’” says Liu Qing in a voice like a closing door. The poker’s upside down. “Oh, I LIKE her,” she says. “What’s her name? She’s killed a man. She regrets it on Sundays. She’ll want a hat, my dear, so they can’t see that she’s smiling.”" },
      ],
      needs: [
        { kind: "resource", key: "beast_hide", qty: 8, use: "The boots, a size too big" },
        { kind: "resource", key: "ironback_plate", qty: 2, use: "For the soles. No stone’s getting through" },
        { kind: "resource", key: "cinnabar_ore", qty: 4, use: "Dyed red. She’ll walk, but not in brown" },
      ],
      bring: "Trade her for the slippers",
      made: [
        "You find her at the gate at sunrise, and it takes you a moment.\n\nIt’s dark red, all of it, and it’s made to be worn: a tunic, trousers, a pack as big as a child, a straw hat with a bit of veil to it. She’s got a sword on, because the maids insisted. But it’s the boots she’s looking at. She’s standing on a heap of sharp stones, on purpose. “Nothing,” says Liu Qing. She treads on another. “I can’t feel them at ALL.” She steps down on to the road. It’s two days to Goosefoot, and there’s no litter waiting, and no one has told her when to be there. She looks to the left. She looks to the right. “Mm,” she says. “It’s that way, isn’t it? Don’t tell me.”",
        "You find her at the gate at sunrise with half of the laundry turned out to look.\n\nShe’s in trousers. She’s in dark red from her neck to her boots, with a straw hat on, and a pack, and someone has lent her a sword; and she has both of her hands in her pockets, up to the wrist. “There are nine,” she informs you. “I’ve string in this one. That’s a walnut. I don’t know what that is, but it’s MINE.” She takes a stride. She takes another. There’s a great clatter as she passes the guards, and you see that she’s got a frying pan on the back. “Can’t stop!” says Liu Qing over her shoulder. “I’ve got to see a village about nothing!”",
        "Somebody dangerous is leaning on the gatepost at sunrise.\n\nShe’s in dark red, travel-stained already; you’d swear to it, though you know for a fact that they rubbed it with tea. There’s a straw hat pulled down, with a veil. There’s a pack, and worn boots, and a sword that’s seen things. The carters are going by on the other side of the road. “You’re late,” says a voice like gravel. Then a finger comes up, and moves the veil, and it’s Liu Qing, with her eyes like lamps. “He called me ‘sir’!” she whispers. “The one with the mule! He gave me his PLACE!” She lowers it again. She spits, elegantly. It goes on her boot. “I’m still working on that,” she says.",
      ],
      thanks: [
        { label: "“Go on. I’ll watch you out of sight.”", tone: "righteous", reply: "“By myself?” says Liu Qing. She hadn’t thought of it. You can see it arrive, like a gust. “Yes,” she says. “Yes. I should, shouldn’t I?” So you stand there. She doesn’t look back; you’d wager it was the hardest of the lot, after forty lessons in how. At the bend she stops, though. She takes her hat off, and waves it, without turning round. Four days later there’s a pear on your desk with a bite out of it. *Goosefoot’s dreadful,* says the note. *I’ve told them I’m coming back.*" },
        { label: "“Room for one more?”", tone: "neutral", reply: "“Can you cook?” says Liu Qing. “Can you be quiet? Do you mind a barn, and a person with blisters who’s unbearable about it?” It rains, and there’s a barn. Goosefoot has eleven houses and a goat. She walks in at one end of it and out of the other with her thumbs in her belt, and at the last gate there’s an old man on a stool. “Who sent you?” he says. You see her begin to answer. You see her find that there isn’t one. “Nobody!” she says, and buys his entire basket of plums." },
        { label: "“Your purse or your life.”", tone: "demon", reply: "She lets the hat tip back. She looks you over from the ground up. “I’ve had a long day,” she says in the voice. “I’ve got a frying pan, and I’ve nothing to lose. What’ve you got?” You turn out your pockets: a bun, a bootlace, a pebble. She takes the lot, and your scarf. She backs you up against the gatepost with one finger and she takes a kiss as well, a thorough one, and it knocks her hat off. “Tell them it was the Red Widow,” says Liu Qing, rather breathless, and goes off down the road whistling." },
      ],
      look: "travel",
    },
    {
      id: "liuqing_vf_fan",
      title: "A fan that says no",
      glyph: "扇",
      ask: "Who sent you all those lilies?",
      asked: "“The Marquis of Dun,” says Liu Qing. “Again.” There are so many that she’s sitting under them.\n\nShe’s refused him nineteen times. She’s got it down to an art: the sigh, the lowered eyes, the sleeve. “He goes home happy,” she says. “He tells his friends I’m wavering.” She lifts her fan, and she shows you. Half open, slowly, across the mouth: *alas*. Shut, on the wrist: *not tonight*. Turned over, with a glance: *ask me in the spring*. “There are forty things a fan can say, my dear, and I was taught them all. I went through them last night in front of the glass.” She lays it down among the lilies. “There isn’t a ‘no’. I’d never noticed. I thought it was that I wasn’t holding it right.”",
      answers: [
        { label: "“Then write it on. In your own hand.”", tone: "righteous", reply: "“Just ‘no’?” “Just ‘no’.” You find her a scrap of paper. She has a lovely hand, it’s been compared to swallows. The first comes out with a curl on its tail like an invitation. So does the second. By the ninth she’s pushed her sleeves up and got ink on her chin, and it’s short and square and black. “It’s so RUDE,” breathes Liu Qing. She pins it up over the mirror. All evening you see her steal glances at it, as one might at a new hat." },
        { label: "“Orchids on the front. Then turn it over.”", tone: "neutral", reply: "She sees it at once. It’s a pleasure to watch her see it. “They’d lean in,” says Liu Qing. “They’d be admiring the brushwork.” Her wrist’s already moving. “I’d let them. I’d give them a full breath. And then, oh, patron, quite gently...” She turns over an empty hand. She looks at the place where a marquis would be. “He’d have to say something,” she says, thrilled. “What would he say? They’ve never had to ANSWER it.” She practises until supper with a lily." },
        { label: "“Iron ribs. For the slow learners.”", tone: "demon", reply: "“For the...” She looks at the fan, and at the back of her own neat, white, well-kept hand. You see a number of old gentlemen pass before her eyes. “Across the knuckles?” says Liu Qing. “Or the knee, under the table?” “Whichever’s straying.” There’s a silence. “I should have to be very careful,” she says dreamily, “that I didn’t enjoy it.” She picks up a lily and tries it on the arm of the chair. *Thwack.* All the petals come off. “I’ve enjoyed it,” she reports." },
      ],
      needs: [
        { kind: "resource", key: "purple_bamboo", qty: 5, use: "The ribs. They open with a crack" },
        { kind: "resource", key: "spirit_ink", qty: 3, use: "Blacker than any excuse she’s got" },
        { kind: "resource", key: "cold_iron", qty: 2, use: "The end sticks, so that it means it" },
      ],
      bring: "Clear away the lilies",
      made: [
        "The Marquis comes on the ninth, with four musicians.\n\nHe’s got as far as her eyes. He’s comparing them to something, and she’s listening with her head bent, in the old way; and you see her hand go to her sash. *Crack.* It’s plain white paper, and there’s one word on it. It’s in black. It might have been done with a boot. The flute stops. “Is that,” says the Marquis, “a poem?” “No,” says Liu Qing. She hears herself. She’s only been reading it out; but there it is, in the air, in her own voice, with no sleeve on it at all. She says it again. It gets better every time. He’s lived for fifty years, and he puts his hat on like a man who has seen the sea.",
        "The Marquis comes on the ninth, with four musicians.\n\nShe lets him get all the way through the verse. Then the fan opens, *crack*, and it’s exquisite: white orchids on a mist, every petal alive. He stops. He bends closer; there’s even some writing, very fine, just at the edge. “Exquisite,” he murmurs. “Do I see a message?” “Mm,” says Liu Qing. “It’s on the other side, my lord.” She turns it. It takes up the whole of the back. It’s got an exclamation mark that goes through one of the ribs. The drummer snorts. The Marquis reads it, for it’s a short text, several times. “But that’s perfectly clear,” he says in wonder. “Why did nobody SAY?”",
        "The Marquis comes on the ninth, with four musicians, and a hand.\n\nYou know about the hand; the whole river does. She’s got the new fan shut in her lap. It’s violet bamboo, very slim, with a dark gleam down each side. He’s on his second verse, and he is looking into her eyes, and down there, all by itself, the thing starts out across the cushions like a crab. She doesn’t glance at it. She doesn’t stop smiling. *Thwack.* He goes straight up in the air. The band, which is used to him, comes in on the beat. “I do beg your pardon, my lord,” says Liu Qing. “It’s new. It means ‘no’.” She opens it, to fan him. “Would you care to hear it again?”",
      ],
      thanks: [
        { label: "“How was it?”", tone: "righteous", reply: "“I’m shaking,” says Liu Qing. She holds out a hand, to show you, and laughs at it. They’ve taken the lilies away. There’s a bare table, and the wind’s coming in. “I thought the ceiling would fall. I’ve thought so since I was nine, my dear. I had it all worked out, what would happen.” She looks at the ceiling. It’s got cranes on. “And he said, ‘Oh, right you are,’” she says, “and went home to his DINNER.” She sits down on your knee, rather hard. “Ask me something,” she says. “Anything. I might say yes.”" },
        { label: "“May I kiss you?”", tone: "neutral", reply: "*Crack.* It’s an inch from your nose. You read it. It’s very clear. Above it there’s a pair of dark eyes, and they are wickedly, brimmingly amused; and they stay there, for one breath, and two, while you stand and take it like a man. “You see how well it works,” says the fan. “I had to try it on someone who’d mind.” And it folds itself up, rib by rib, and there’s nothing behind it but Liu Qing. “That’s that settled, then,” she says. “I’ve a free hand now. Ask me again.”" },
        { label: "“Now do the ambassador.”", tone: "demon", reply: "She does the ambassador. She does two poets, and an abbot who’d only come about the roof. It’s all over the province by the full moon. Men come from three cities to be refused; they bring cushions; one had it done twice, and paid. “It’s no good, patron,” she tells you, flat on her back upon the carpet, helpless, with the fan going up and down on her chest. “They LIKE it. I’ve made it the fashion.” She wipes her eyes with it. “Nineteen years too late,” says Liu Qing, “I’m the most honest woman on the river.”" },
      ],
    },
  ],
  enough: [
    "You’ve had it all, my dear. I’m wrung out like a stocking. Shall we go and do something with our hands that nobody could possibly report?",
    "There. That’s the last drop in the pot. I could make something up, patron, but I’ve gone off it. Take me out and beat me at a game.",
    "I’ve nothing new until tomorrow. Isn’t it delicious? Let’s sit here and know nothing whatever, side by side.",
  ],
  bye: ["Leave the cushion as it is, patron. I like the dent.", "Mm. Go slowly past the window. I’ll be pretending to read.", "Shall we say soon? No, let’s not say. Let’s just do it.", "Off you go, my dear, before I think of a reason."],
};
