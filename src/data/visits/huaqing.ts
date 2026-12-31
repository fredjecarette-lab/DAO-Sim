import type { VisitWords } from "./types";

// Empress Hua Qing when you go to her: three thousand years of being arranged for, and lately a great curiosity about
// what it is like from the other side. She never shortens a word, and never says outright that she was hoping you would come.
const GALLERY = { art: "realmplaces/immortal_citadel_long_gallery", name: "The Long Gallery" };
const GARDEN = { art: "realmplaces/immortal_citadel_cloud_garden", name: "The cloud-garden" };
const STAIR = { art: "realmplaces/immortal_citadel_verdict_stair", name: "The Verdict Stair" };

export const VISIT_HUAQING: VisitWords = {
  id: "huaqing",
  home: GALLERY,
  hello: {
    morning: [
      "You have come before the ministers. That is the correct side of them to come on.",
      "Good morning, villain. I have signed a great many things already, and I could not tell you what one of them was.",
      "Sit by the window. It is the only chair here that nobody has ever proposed to me from.",
    ],
    day: [
      "Ah. I had that chair moved a little nearer. It was in the way where it was.",
      "You were announced four times between the gate and here. I counted. I have been sitting up straight since the second.",
      "Do come in. I was about to be reasonable about something, and it can wait.",
      "If anyone asks, villain, you are a delegation.",
    ],
    night: [
      "They think that I have retired. I have. I have retired to here.",
      "Mind the third board. It is the only one in the palace that complains, and I have forbidden them to mend it.",
      "I heard you on the stair. No one else takes the last six at a run.",
    ],
  },
  back: ["You have left something behind. No? Then I shall not ask, and you need not think of anything.", "Again! The herald has only just got his breath back. He did not know that there would be an encore."],
  scenes: [
    {
      id: "huaqing_vs_coin",
      place: GALLERY,
      hour: "day",
      find: "The Empress of the Upper Heavens is sitting on a kitchen stool, in profile, in front of a sheet. Four paces off there’s a boy from the Mint with a disc of wax and a very small knife, and he isn’t looking at her at all. He is looking at an old copper coin. “The dies have worn out,” she tells you, without moving her lips. “They did three thousand years. He is to make a new one, and he has been told to copy the girl on that.” The knife trembles. “I have also had an itch on the end of my nose, villain, since the second bell.”",
      answers: [
        {
          label: "Scratch her nose for her.",
          tone: "neutral",
          reply: "“Left,” says Hua Qing. “Higher. Ah.” The boy has shut both his eyes, so as to have seen nothing. “It is treason to touch the Empress’s face,” she observes, when you’ve finished. “I mention it because you missed a place.” You see to the place. When the boy looks again he makes a small sound, and starts to cut, quickly, with his tongue out. By noon he has her in the wax. She holds it off to look. It’s a woman who has just had her nose scratched. “But she looks quite approachable,” says the Empress, with some alarm.",
        },
        {
          label: "“Look up, lad. She’s over there.”",
          tone: "righteous",
          reply: "“I’m not to, sir,” he whispers. “It’s in the order. ‘The eyes to be averted.’” She holds out her hand for the order. It’s her own signature, at twenty-one, with a flourish on it. She borrows his knife and cuts the line out. So the boy looks up. It takes him some time. “There are lines,” he says. “By the eyes, Majesty. Shall I leave them off?” “There are nine,” says Hua Qing, “and I was present for all of them.” She begins with the third, which has a mule in it. He puts in every one.",
          later: "The boy from the Mint has sent me the old copper, with a hole bored through it. He says that she ought to be let off now. I have hung her in the window.",
        },
        {
          label: "Stand behind the boy and pull faces.",
          tone: "demon",
          reply: "You do the Minister of Rites. You do Emperor Rui, straight off the wall. She gazes past you like a cliff; she’s been trained for this, and all you get is one nostril. So you do Lü, being handed a baby. There’s a silence, and then a noise like a cork that’s been a long time in the bottle. “Got it!” shouts the boy, and claps his hand over his mouth. It’s only the corner of hers. It’s hardly a scratch in the wax. “They will want that corrected,” says the Empress, wiping her eyes. “Tell them that it is a likeness.”",
          later: "The new coppers are out, villain. Two counties have returned them. They say that I look as though I know something.",
        },
      ],
    },
    {
      id: "huaqing_vs_cloud",
      place: GARDEN,
      find: "She comes down between the mulberries with her hands in her sleeves, looking straight ahead, like a person who’s being followed by a strange dog. It’s a cloud. It is about the size of a sheep, rather grey underneath, and it’s keeping three paces behind her. She stops. It stops. “It has been there since breakfast,” says the Empress. “I have lifted the finger to it, twice. The large ones have manners. This one came closer.” A single drop falls down the back of her collar. She doesn’t so much as blink. “Do not look at it,” she says. “You will only encourage it.”",
      answers: [
        {
          label: "“What are we going to call it?”",
          tone: "neutral",
          reply: "“One cannot simply call it something. It would have to go before the registry.” “And until then?” “Until then,” says Hua Qing, “it is pending.” The cloud gives a sort of bounce. The two of you look at each other. “Pending,” she says again, cautiously, over her shoulder, and it comes hurrying up between the trees with its edges flying. She walks to the end of the row; and there she sits down on the wall, for no reason that she’ll admit to, until it has got its breath.",
          later: "Pending has rained on the Minister of Rites. He bowed to it. I do not think that he could see what else to do.",
        },
        {
          label: "“Stand still. See what it wants.”",
          tone: "righteous",
          reply: "She stands still, on principle, with her eyes shut. It drifts round to the front of her. It has a good look. Then it lets itself down with a long damp sigh, and settles on her feet. “It is cold,” reports the Empress. “It is extremely wet. I believe that it has gone to sleep.” She stays there for the best part of an hour. When Chancellor Lü comes along the path with the salt returns he looks for Her Majesty’s feet, and there aren’t any; and for the first time in six hundred years he goes away again without a word.",
        },
        {
          label: "“Pick up your skirts. Run.”",
          tone: "demon",
          reply: "“I have not run since the...” It thunders, in a small way. You run. She’s fast, you find, with twelve feet of train bundled up in her arms, and she corners like a hare. It has you both at the pavilion steps. It isn’t much of a cloud, but it gives you everything it’s got. Afterwards she stands there with her hair in her mouth and water running out of her sleeves. “It won,” says Hua Qing, astonished. What’s left of it is hanging over the balustrade, no bigger than a bun, looking as if it had never been so happy.",
        },
      ],
    },
    {
      id: "huaqing_vs_writ",
      place: STAIR,
      hour: "day",
      find: "“I have been served,” says the Empress. She’s on the first landing with a paper in her hand, trying not to wave it. In front of her, planted there like a gatepost, is a broad old man with a basket. “‘Gou Shan, of Persimmon Bank, against the Cloud Throne,’” she reads out. “‘That one of the said Throne’s stags did eat fourteen persimmons.’” “Fifteen,” says Gou Shan. There are two spots of colour in her cheeks. “I have never been taken to law, villain. In three thousand years! And there is nobody to hear it. I appoint all of the judges.” They turn round, both of them, and look at you.",
      answers: [
        {
          label: "“I’ll hear it. Sit down, both of you.”",
          tone: "righteous",
          reply: "You take the step above them for a bench. Nobody disputes the stag. Gou Shan whips the napkin off his basket, and there’s the evidence, one persimmon, with a bite out of it. The Empress asks if she may approach. She turns it round. “That is a remarkably narrow bite,” she says, “for a stag.” Nobody speaks. Gou Shan goes slowly the same colour as the fruit. “That one might’ve been me,” he says. You find for the plaintiff, in the sum of fourteen. She has to borrow the coppers from a sweeper, and she insists on a receipt.",
          later: "Lü came upon me admiring my receipt. ‘Paid in full, H. Qing.’ I told him that it was a matter of law, and he asked whether he might hold it.",
        },
        {
          label: "“I’ll speak for Gou Shan.”",
          tone: "neutral",
          reply: "You speak of ladders, and frost, and getting up at four. “I never knew it was as bad as that,” says Gou Shan, moved. The Empress says that she’ll need to examine the evidence, and she eats it. She eats all of it, leaning well forward, with a sleeve held back. “He has asked for two coppers apiece,” she says. “It is robbery. They are worth five.” “They’re two,” says Gou Shan, bristling. “They’ve always been two.” It goes on for half an hour, with each of them shouting for the other side. You leave them on three and a half.",
        },
        {
          label: "“I’ll speak for the stag.”",
          tone: "demon",
          reply: "“My client can’t read,” you begin. “Was there a notice?” “There’s a wall,” says Gou Shan. “He flies.” “He looked at me while he was doing it!” “That,” says the Empress, “is malice.” “You’re the defendant,” you tell her. “I am changing sides,” says Hua Qing. So the stag’s sentenced to work it off, and for a fortnight a beast that’s drawn the imperial car goes up and down to market with baskets slung on its antlers. It has grown quite stout. They can’t get it to come home.",
          later: "I went down to Persimmon Bank to fetch my stag. He looked at me, villain. He looked at Gou Shan’s ladder. I came away with a basket and no stag.",
        },
      ],
    },
    {
      id: "huaqing_vs_lost",
      place: { art: "realmplaces/immortal_citadel_oath_vault", name: "Somewhere below stairs" },
      find: "There’s a light moving about at the bottom of the palace. It’s the Empress. She has a candle-end stuck to a saucer, and her shoes in her other hand, and she comes out of one dark archway, looks round her with perfect composure, and goes in at the next. After a time she comes out of a third. “Good evening,” she says to you. “I am inspecting.” You wait. She looks at the archways. “I came down for a biscuit,” says Hua Qing. “I have lived in this house for three thousand years, and I have always been walked through it by somebody. I have now passed that mop four times.”",
      answers: [
        {
          label: "Give her your arm. Try a door.",
          tone: "righteous",
          reply: "You don’t know the way either, and you say so. “Then we shall be lost with some method,” says the Empress, and takes the arm. You go by the warm handles. The fourth lets you into the back of the bakehouse, where six men are up to their elbows in dough, singing. It’s about a lady upstairs on forty feather mattresses, and the baker who had to be up. It’s got fourteen verses. She stands in the dark with her shoes in her hand, and hears them all. “It is horsehair,” she whispers. “Otherwise I can find no fault with it.” There are biscuits. She hums it the whole way up.",
          later: "I was humming in council, and Lü asked me what it was. I said that it was sacred. It has to be, by now, villain. Half of the choir has learned it.",
        },
        {
          label: "“Have you tried behind the mop?”",
          tone: "neutral",
          reply: "Behind the mop there’s a door. Behind the door there are three ministers of state, round a lantern. “...and she must not suspect,” one of them’s saying. Her fingers close on your wrist. “It’ll have to be the ewer,” says the second. “She had a ewer last year,” says the third. “She was so *pleased* with it.” You feel the grip go slack. The Empress blows out the candle. You get lost again, a good deal faster than before, and at the third corner she puts her back against the wall and slides down it. “I have two thousand,” she gets out, “nine hundred and eighty of them.”",
          later: "I was given a ewer, villain, for my accession day. I was astounded. I had been practising it all week in the glass.",
        },
        {
          label: "“I know the way. What’s it worth?”",
          tone: "demon",
          reply: "“You do not know the way.” “I know where the biscuits are.” She thinks it over. She’s offered you a truth for every turning before you’ve gone ten yards. At the first corner she tells you that she can’t bear the anthem. At the second, that she’s never understood the calendar; she waits until people start putting on coats. At the third she stops, with the candle in front of her face. “I saw your lamp go by from the gallery,” says Hua Qing. “I do not much care for biscuits.” There’s a tin on the shelf right next to you. She has four.",
        },
      ],
    },
    {
      id: "huaqing_vs_lamps",
      place: { art: "realmplaces/immortal_citadel_verdict_stair", name: "The topmost step, after dark" },
      hour: "night",
      find: "The clouds have worn thin, and the whole of the lower city’s shining up through them. She’s on the top step with a rug over her knees, and she makes room for you without looking round. “That is the dyer. He reads in bed. Those two quarrel, and then, there, you see? One lamp.” It isn’t in any of the reports, what she knows. She points out a gap in the row. “He lights his at the hour of the dog. He has done it for nine years.” It’s long past. “I should only have to say so,” says Hua Qing. “And then there would be forty men with halberds on his stair, asking whether he was quite all right.”",
      answers: [
        {
          label: "“I’ll go. I look like nobody.”",
          tone: "righteous",
          reply: "It’s four flights up, over a cooper’s. “It’s the wick,” says the old man who opens the door. “Are you from the landlord?” You see to the wick. You hold the lamp up in the window for rather longer than you need to. When you’ve climbed all the way back, she’s sitting just where you left her. “He’s called Pang,” you tell her. “He’s well. He builds ships in bottles.” She looks at the little light for some time. “What sort of ships?” says the Empress; and you sit down, and tell her about the ships till the dyer has put out his lamp.",
          later: "I had a bottle brought up to me. A plain one, from the kitchens. I have been looking into it. I cannot see how he does the masts.",
        },
        {
          label: "“What d’you suppose he does up there?”",
          tone: "neutral",
          reply: "She has theories. For three years she’d had him down as a forger. Then one winter she saw his shadow on the blind, and he was dancing, very badly, with a chair. “He does it every night,” she says. “He is not getting any better.” So you wait, the two of you, with the rug across both your knees. It’s almost midnight when the window lights up. Hua Qing takes hold of your arm. There are two shadows on the blind. They’re going round very slowly, and one is treading on the other. “Villain,” she breathes. “He has asked somebody.”",
        },
        {
          label: "“Light yours, and see if he answers.”",
          tone: "demon",
          reply: "“He could not possibly see mine. There is always cloud.” Then she looks at her own finger. She lifts it, and the clouds draw off to either side like people on a stair, and she holds up the lantern, once, twice, three times, over all those roofs. Nothing happens. She’s begun to lower it. Far down, in the gap in the row, a very small light goes up, and down, and up, and down, and up. “He was there,” she says. “He was sitting in the dark.” “What for?” “I suppose,” says Hua Qing, slowly, “that one sees out better.”",
          later: "He says good night to me now. Three times, at the hour of the dog. I have had to move a council.",
        },
      ],
    },
  ],
  topics: [
    {
      id: "huaqing_v_second",
      ask: "What did they call you, before “Majesty”?",
      line: "‘Second Helping’. *She says it with great dignity.* We were not rich, villain, and I was quick. My grandmother used to count the buns aloud as she set them down, purely on my account. I have been announced since then by forty titles, and I do not think that I earned a single one of them so honestly.",
      replies: [
        { say: "Who gave you the name?", back: "My brother. He was the slow one. He would look up, and there was the dish with nothing in it, and I with my hands in my lap. He never told. He kept a tally. On the day that I was crowned he sent it up to me, for payment." },
        { say: "Are you still quick?", back: "*She looks at you steadily.* Where is the biscuit that was on your saucer? Just so. You were looking at my face. They do all look at the face. I had the whole of the Reed Courts’ dessert, once, on that principle.", later: "I advise you to keep a hand over your saucer today. I say so out of a sense of fairness." },
      ],
    },
    {
      id: "huaqing_v_bill",
      after: "huaqing_v_second",
      by: 0,
      ask: "Did you ever pay your brother’s bill?",
      line: "Two hundred and eleven buns, with interest. I sent them down by cloud-stag. He sent them back. He said that they looked like palace buns, and that he wanted ones that had been stolen. So he came up. He sat at my table, and I took them out of the kitchen for him, one at a time, in my sleeve. It lasted four days.",
      replies: [
        { say: "What became of him?", back: "He kept the worms. I offered him a dukedom, and he asked whether there were any leaves on it. He had no gift for living long. He was ninety, and he had his boots on, because of the draught. *She turns the plate a very little.* There is always one left when you dine with me. I dare say that you took it for manners.", later: "You ate the last one. You did not ask, you simply put out your hand. I was so pleased that I had to look at the ceiling." },
        { say: "Nobody caught you?", back: "The head cook did, on the second day. I had nine down my left arm. He looked at me. He said, ‘Will Your Majesty require a larger sleeve?’ *There’s a small, happy, disreputable pause.* I still have it cut to that measure. The Mistress of the Wardrobe believes that it is tradition." },
      ],
    },
    {
      id: "huaqing_v_ninth",
      ask: "Which of the eleven did you nearly accept?",
      line: "The ninth. *There’s no hesitation at all.* That one, in the hat that is too large for him. He had been told that our food arrived cold, and so he had brought his own luncheon, in a cloth, and he offered me the half of it. I had my mouth open to say yes, villain. And then he remarked that I must be tired.",
      replies: [
        { say: "What was in the cloth?", back: "A boiled egg, and pickled mustard. I ate it first, and refused him afterwards. *She’s regarding the hat with real remorse.* I have never been easy about the order in which I did that. I had them paint the hat a little smaller. It was the least that I could do for him.", later: "I have brought you half of an egg. Do not make a speech. And you are not to say one word about my health." },
        { say: "I’d like it noted I’ve never said that.", back: "It has been noted. It is noted at the head of the page. You said once that I looked cross. I went back to my desk, and thought, ‘So I am,’ and I had the best afternoon’s work out of it in a hundred years." },
      ],
    },
    {
      id: "huaqing_v_windows",
      ask: "What’s the worst law you ever made?",
      line: "A tax on windows. I was so pleased with it! The rich have a great many, and the poor have one. It very nearly collected itself. And in the spring I rode down through Reedcutters’ Row, and all along it the houses had their eyes shut. They had bricked them up, villain. They could not afford the light.",
      replies: [
        { say: "What did you do?", back: "I repealed it from the saddle, on the back of a glove. The archive still has the glove. And then I learned that it takes one afternoon to brick up a window, and that nobody takes the bricks out again. They were all most grateful. They said that they would wait and see." },
        { say: "You couldn’t have known.", back: "I could have asked anybody with one window. *She taps her foot against something under the table.* That is one of the bricks. It has been beneath the short leg for nineteen hundred years. When a person brings me something clever, I put my toe on it.", later: "The Minister of Revenue had a clever idea this morning. I got my shoe off, villain. I put my whole foot on the brick." },
      ],
    },
    {
      id: "huaqing_v_bricks",
      after: "huaqing_v_windows",
      by: 0,
      ask: "So who took the bricks out?",
      line: "I began it. I got down, and I borrowed a hammer from a cooper. It is not in the least like a sceptre, they have put the weight at the wrong end. I struck the wall, and then my thumb, and then the wall. And a brick fell in. There was a pot on the sill behind it, with a bean growing. It was quite white. It had gone the whole way round the frame, feeling for the crack.",
      replies: [
        { say: "Did the bean live?", back: "It was green within the week. They have sent me one from it every autumn since. I have them all. They are in a jar, in the strong-room, behind three... *She stops.* In the dark. I have been keeping them in the dark. How very like me.", later: "I have put in the beans, in the council chamber, on the sunny side. One of them has got hold of the Minister of Works. He has not noticed yet." },
        { say: "How was the thumb?", back: "Black. I received nine ambassadors that week with it held out, so. By the Friday all nine of them were doing it. They supposed that it was the fashion. *She looks at the thumb, rather fondly.* I was sorry when it healed. It was the only thing that I had ever done to myself." },
      ],
    },
    {
      id: "huaqing_v_rising",
      ask: "What do you do about a rebellion?",
      line: "I read whatever they have nailed to the gate. The salt-boilers rose, in my ninth century, with a list of forty demands, and it was a disgrace. The ninth contradicted the fourth. There was not one verb after thirty. I corrected it in red, and I sent it back to them to be done again.",
      replies: [
        { say: "What did they say to that?", back: "They did it again. It was so much improved that I had no choice, I granted thirty-one. The clerk was a boiler’s daughter of nineteen, called Ruo. She was my Minister of Justice for two hundred years, villain, and in all that time she never bowed to me below the chin." },
        { say: "And if they’d marched on you?", back: "They had marched. They were on the stair. But it is a very long stair, and by the fourth landing they had all been obliged to sit down. I sent out soup, with the corrections. *A judicious pause.* I have thought since that whoever designed it was no fool.", later: "There is a rising in the Reed Courts. I have had their demands. There are three, and not a verb among them. I have sent off a grammar, and soup." },
      ],
    },
    {
      id: "huaqing_v_file",
      ask: "How thick is your file on me?",
      line: "It has its own shelf. *She doesn’t trouble to deny it.* I ought to have closed it long ago. One does not set an agent on a man to whom one gives tea. But it is so well written. ‘Subject bought two buns. Subject gave one to a dog. Subject then stood looking at the dog, as if he had expected change.’",
      replies: [
        { say: "Who’s writing it?", back: "I shall not say. She has a pitch near your lower gate, and you are one of her regulars. You talk to her about your knees. *Her mouth is under very strict control.* She considers that you ought to wear a vest. It is in the appendix.", later: "The latest volume has come. ‘Subject left the Cloud Palace smiling, and walked into a post.’ Is it true about the post?" },
        { say: "Can I read it?", back: "You may have the first volume. You are being rained on, chiefly. You may not have the fourth. *She’s said it a shade too fast, and she hears that she has.* It is the month that we met. I had it by the bed. I wrote in the margins." },
      ],
    },
    {
      id: "huaqing_v_fourth",
      after: "huaqing_v_file",
      by: 1,
      ask: "What did you write in volume four?",
      line: "I had hoped that you would have forgotten that. *She squares some papers that were square.* It is beside the passage where you sat up for two nights with somebody else’s mule. I have written, ‘Check this.’ And beneath it, on the next day, ‘Check it again.’ They went back three times, villain. It was always the same mule.",
      replies: [
        { say: "What were you hoping to find?", back: "What you got by it. There is always something. A man will be very good to a mule, if he is seen by the right person. But you had shut the stable door. My agent was in the hayloft. She had a cold, and it took her the two nights not to sneeze.", later: "I have closed your file. I shelved it myself. And then I sat there with nothing to read. I have opened it again. Do something interesting on your way home." },
        { say: "He was a very good mule.", back: "‘Subject addressed him as Sir.’ Yes. *She has it by heart; she goes on without looking at anything.* ‘Subject told him that he would be all right. Subject then said it a second time, in a different voice, and I do not think it was to the mule.’ I give that woman a rise every year." },
      ],
    },
    {
      id: "huaqing_v_throw",
      ask: "Have you ever thrown anything?",
      line: "In a temper? Never. Ye Mo throws things. I have seen her get through a dinner service, one plate after another, with a remark for each of them. I came home, and I stood holding a cup for an hour. *She looks at her hand.* Then I put it back on its saucer. It was somebody’s work.",
      replies: [
        { say: "This one’s cracked already. Go on.", back: "At what? *You suggest the wall. She takes aim as she’d pass a sentence, and lets go; and it flies straight up, turns over, and comes down into your lap.* Oh! *The Empress of the Upper Heavens has both hands over her mouth.* Oh, that is so much better than being gracious. Give it back.", later: "I have broken nine of them. The potters have been informed that it is a rite. They would like to know whether I shall want it in blue." },
        { say: "What had made you angry?", back: "A clerk had described a flood as ‘regrettable’. There were six villages in it. I thanked him. I thanked him so nicely that he went away and told his mother. *She lays two fingers just below her collar.* It is still in there. I should like to have heard it break." },
      ],
    },
    {
      id: "huaqing_v_steps",
      ask: "What did you do well that nobody’s noticed?",
      line: "*She takes a sip of tea first, to have somewhere to look.* Every ninth step of the Verdict Stair is deeper than the others by one hand. It was put into the accounts as ‘ornamental rhythm’. There are books about it. It is so that people can sit down, villain. They had been climbing for two days, with nowhere to do it but on a verdict.",
      replies: [
        { say: "Why not put in benches?", back: "There would have been a rope round them by the evening, and a man to say who was allowed. Nobody has to be permitted to use a step. They only find that they have done it. I have watched them. They look so guilty, and then they take out the bread.", later: "There was a woman on the ninth step this morning with her shoes off, asleep. I went round by the kitchens, so as not to be an Empress at her." },
        { say: "I’ve sat on one. I did wonder.", back: "The four hundred and fifth. It was the first time that you came. You had a stone in your boot. *She has gone very slightly pink.* I happened to be at the glass. I had enemies in the gallery behind me, and I remember that I thought, ‘There! It works.’" },
      ],
    },
    {
      id: "huaqing_v_yuan",
      ask: "What was Yuan really like?",
      line: "Kind. You will think that is faint praise. *She moves the ink-stone, half an inch.* In winter he used to carry this about in his own sleeve, before I came to my desk, so that it should not be cold to the hand. He did it for four hundred winters. I never remarked on it. I believed that it was something that ink-stones did.",
      replies: [
        { say: "When did you find out?", back: "The winter after we buried him. I put my hand on it, and I sent for a man to see what was wrong with it. *She leaves her palm there, flat, on the stone.* I chose him in cold blood, villain. He knew it. I do not say that I loved him. I say that it was warm, and that I did not look up." },
        { say: "And he never told you?", back: "He would have thought it a reproach. So I have a rule now. If anything in this house is pleasant, I ask who did it. It takes up half the morning. There is a boy named Shi who trims the lamp at my door so that it should not flicker. When I sent for him, he thought that it was a complaint.", later: "Who put the cushion in the window? I have asked everyone, and they all looked at the floor. I begin to think that it was you." },
      ],
    },
    {
      id: "huaqing_v_sleeve",
      ask: "What’s in your right sleeve?",
      line: "The right? *She turns it out on the table.* The lesser seal. The half of a biscuit. Two petitions, and one of them is in verse. Somebody’s button. A snail. *You both look at it. After a moment it looks at you.* I had forgotten about the snail.",
      replies: [
        { say: "How did you come by a snail?", back: "He was crossing the stair, and there was an embassy coming. He had done four steps. He must have been at it since the spring. So I picked him up. And I had got as far as the anthem, villain, before it struck me that I had not noticed which way he was going.", later: "He was going down. We put him in the middle, and waited. Three ministers saw me waiting. He did not look back once." },
        { say: "What’s the verse about?", back: "Drains. ‘O Drain’, it begins. He has rhymed it with ‘rain’, and with ‘again’, and with ‘Her Glorious Reign’, and there is a second canto promised. I have granted it. One must know when one is beaten." },
      ],
    },
    {
      id: "huaqing_v_finger",
      ask: "Teach me how you do the finger.",
      line: "There is nothing in it. One lifts it. *She lifts it. Behind you a page stops with one foot in the air, and so does a curtain, and so, you’d swear, does the clock.* It is done with the face. You must not mind whether it works. They can smell it on you. Now you.",
      replies: [
        { say: "Lift a finger. Look bored.", back: "*Nothing stops. The page gives you a look of sympathy.* You are hailing a ferry. Drop the wrist. And you have an eyebrow in it, take out the eyebrow. Again. *Somewhere over by the window a fly sits down.* There! I began with a fly.", later: "You scratched your ear on the way out last time, and they closed the east gate. I had asked them to be encouraging." },
        { say: "Lift it at her.", back: "*She stops. The cup stops at her lip, the lashes stop, the breath stops. It goes on for so long that you start to be frightened. Then, with nothing else moving at all, she winks.* I have always wondered what that was like. It is delightful, there is nothing whatever to do. Villain, put it down now. My arm aches." },
      ],
    },
    {
      id: "huaqing_v_back",
      ask: "Why d’you always watch me to the door?",
      line: "Because you turn round to go through it. *She seems surprised to be asked.* Everyone else leaves me backwards. There are men whom I have known for two hundred years, and I could not tell you what their hair does behind. I have only been shown the fronts. Yours is the one back that I know. It has a darn in it, high up, on the left.",
      replies: [
        { say: "I’ll go out slowly, then.", back: "You will go out exactly as you always do. First there is the shoulder. Then you duck. That door is nine feet high, villain. *She’s taken off a ring and is putting it on again.* I have often meant to mention it. I found that I should miss it.", later: "You ducked again. I was watching for it. It is still nine feet high." },
        { say: "And who’s seen yours?", back: "Nobody. They are all looking at the floor. I do not know what it is like. There may be something pinned to it. *She stands up, and turns herself about, and waits there with her face to the wall and her hands folded.* Well, villain? Report.", later: "I had them bring me two looking-glasses, after what you told me about my back. You are quite right about the neck. I had no idea." },
      ],
    },
    {
      id: "huaqing_v_morning",
      night: true,
      ask: "What did you think, that first morning?",
      line: "That somebody had changed the ceiling. *She goes on pouring, quite steadily.* I have woken up beneath it for three thousand years, at the fourth hour, with a list in my head. And there it was, with the sun on it. I had a great deal of your arm across me. I looked for the list, and I could not find it anywhere.",
      replies: [
        { say: "I’d have moved, if you’d said.", back: "I know. That is why I lay so still. I counted the gold phoenixes. I had always been told that there were forty. There are forty-one. The last is behind the lamp, and she is scratching her ear. Some painter put her there to please himself, and thought that nobody would ever lie late enough to see.", later: "I looked in on the forty-first phoenix this morning. One has to be lying a good deal over on your side." },
        { say: "What had been on the list?", back: "Salt, an ambassador, and my hair. The first two went forward without me, and were none the worse for it. *She hands you the cup, and it’s perfectly full, and she has not spilled one drop.* The hair was past praying for. You did not apologise. I noticed that, and I was glad." },
      ],
    },
  ],
  favours: [
    {
      id: "huaqing_vf_ribbon",
      title: "A robe with one ribbon",
      glyph: "衫",
      ask: "Has somebody buttoned you up crooked?",
      asked: "“Certainly not,” says Hua Qing. She reaches behind her, and feels about, and you see her find out.\n\n“There are always four women,” she says. “It takes them an hour. I stand with my arms out, like washing. This morning I told them that I should see to it myself.” She turns round. The Empress of the Upper Heavens is fastened one clasp wrong the whole way down her spine, and there’s a comb in it. “I got as far as the ninth. One would need to have been born with one’s elbows the other way about. My mother had a green gown for the hot weather that went on over the head, and did up with a ribbon. She was dressed before the kettle boiled.” She is looking out of the window. “It is hardly a matter of state.”",
      answers: [
        {
          label: "“The ribbon goes in front, then.”",
          tone: "righteous",
          reply: "“In front,” says the Empress, struck. She brings both hands round, and they meet, quite easily, under her breastbone, and she looks down at them. “I had not thought of it as being anywhere that I could reach.” She practises on the cord of the curtain. The gardener’s wife will sew it, she decides. Mistress Ai has dressed nine children and a donkey, and she doesn’t talk.",
        },
        {
          label: "“Make it weigh less than your crown.”",
          tone: "neutral",
          reply: "“Everything I own weighs more than my crown. It was the only one that I had leave to lighten.” She holds her arms out from her sides, a little way, and lets them drop. You can hear the brocade follow them down. “Less than a cup of tea,” says Hua Qing. “With the tea in it. I shall have it put on the kitchen scales, and if it cheats I shall send it back.”",
        },
        {
          label: "“One ribbon. I’ll learn the knot.”",
          tone: "demon",
          reply: "“The purpose, villain, is that I should be able to do it alone.” “And undo it.” “That, too.” She takes the comb out of the clasps with great deliberation, and she lays it on the desk. “There is something to be said,” she remarks to the comb, “for a second person’s knowing the procedure. In case of fire.”",
        },
      ],
      needs: [
        { kind: "resource", key: "dew_grass", qty: 15, use: "The green, if it’s picked before sunrise" },
        { kind: "resource", key: "lotus_seedpod", qty: 4, use: "Seeds in the hem, so that it falls" },
        { kind: "resource", key: "spirit_bamboo", qty: 3, use: "Ribs for a fan. One must hold something" },
      ],
      bring: "Leave it outside her door",
      made: [
        "She has told you to wait in the water pavilion, and to bring a kettle. You’re to put it on when you hear the door.\n\nYou hear the door. The kettle’s only starting to think about it when there are quick bare steps along the boards, and she comes round the screen. She’s in green, the palest, like looking up through a leaf. It goes to the floor in one breath. There’s a ribbon under her heart, and the bow’s lopsided, and one end is a good deal longer than the other. “I did that,” says Hua Qing. She’s holding a painted fan against it with both hands, so as not to seem to be pointing. Behind her, on the lotuses, the sun’s come up. “It has not boiled,” she says. “Villain. It has not boiled!”",
        "They’ve sent down for the kitchen scales. The robe’s in one pan, folded, so pale a green that it might be only the shadow of something. In the other is a cup of tea.\n\nThe tea goes down. It goes down with a clunk. “I see,” says the Empress. She takes the robe, and goes behind the screen with it, by herself, and there are no voices, and nobody calls out numbers. When she comes along the boards of the water pavilion she’s barefoot, with the lotuses standing up on either side of her and a fan in her hand, and all those yards of nothing come along after her like the end of a thought. She stops. It goes on a little. “I keep turning round,” she says, “to see who has let go of me.”",
        "“You may come in,” she says from behind the screen, in a voice of state. “It has reached the final stage.”\n\nShe’s standing in the water pavilion with the lotuses behind her and the light coming through her sleeves. She’s in green, very pale, and it falls straight from the shoulder to the boards. She has done it all herself. She has a painted fan in one hand; and in the other, held out a little way in front of her, are the two loose ends of the ribbon. “I can tie it,” says Hua Qing. “I tied it four times. I should like that to be entered.” She looks at the lake. “And then it occurred to me that you had gone to the trouble of learning.”",
      ],
      thanks: [
        {
          label: "“What’ll you do with the hour?”",
          tone: "righteous",
          reply: "She hasn’t thought of that. You watch it arrive. An hour, every morning; she works it out on the sticks of the fan, and by the time she’s got to the end of the year she has had to sit down on the step with her feet in the water. “It is a fortnight,” says the Empress. “I have been given a fortnight, by a ribbon.” A carp comes to look at her toes. “I believe that I shall simply have it,” she says. “I do not think that I shall tell anyone it is there.”",
          later: "I spent my hour looking at a carp. It was not a remarkable carp. I should like to put it on record, villain, that I would do it again.",
        },
        {
          label: "“You’ve got it on back to front.”",
          tone: "neutral",
          reply: "“I have not.” She looks down. She looks over one shoulder, and then the other. “How would one know?” says Hua Qing, in the tone of somebody opening an inquiry. You aren’t altogether sure yourself. You go round her twice. There’s a leaf worked on one side of the neck, and none on the other, and in the end you send for Mistress Ai, who takes the pins out of her mouth. “It goes any way,” says Mistress Ai. “I did it so there’s no wrong.” The Empress asks her if she’s ever thought of the law.",
        },
        {
          label: "Take one end of the ribbon. Pull.",
          tone: "demon",
          reply: "It’s a well-made bow. It lets go by degrees. She doesn’t step back; she only watches your hand, with her eyebrows raised, as she might read a clause that she’d been told to look out for. When there’s one loop left she shuts the fan, and brings it down across your knuckles, quite gently. “That is as far as the public works extend,” says the Empress. Her voice isn’t altogether level. “You will now show me that you can put it back.” It takes you a very long time. She has all of the hour.",
        },
      ],
      look: "summer",
    },
    {
      id: "huaqing_vf_glasses",
      title: "Something to read with",
      glyph: "鏡",
      ask: "Why d’you hold everything so far off?",
      asked: "“I do nothing of the kind,” says the Empress. She has the salt returns at the full length of her arm, and her chin drawn back. She notices the arm. She puts it in her lap.\n\n“My ministers’ writing has been getting larger,” she says presently. “I took it for a reform. And last week I had a report from a man who is new, and it was blank. It was a pale grey.” She holds up her own hand in front of her, and moves it off, little by little, until she’s satisfied with it. “Nobody had told him, you see. All the others knew. They have been shouting at me on paper for forty years, villain, and none of them has liked to *mention* it. If I send for a glass-grinder, it will be in the Annals by noon.”",
      answers: [
        {
          label: "“Tiny ones. They’ll fold up your sleeve.”",
          tone: "neutral",
          reply: "“So that I could turn aside, and then...” She does it: a half-turn, a cough, one hand to the brow, like a woman overcome by the cares of state. It’s extremely good. She does it again, for the pleasure of it. “They will think that I am hearing voices,” says Hua Qing. “It would do no harm at all. No one has been properly worried about me for a century.”",
        },
        {
          label: "“Plain ones. Wear them to council.”",
          tone: "righteous",
          reply: "She doesn’t answer you for some time. “In front of them,” she says. “On my face.” “It’s only two bits of glass.” “It is a public admission, villain, that something in this house has worn out.” She draws a slow line down the grey report with one finger. “This poor young man wrote it out four times,” she says. “He believed it was his ink. Yes. Very well. Plain ones.”",
        },
        {
          label: "“Enormous ones. Make Lü jump.”",
          tone: "demon",
          reply: "“How enormous?” You show her, with your two hands. “That is an owl,” says the Empress. She looks at the door by which the Council generally comes in; and you see an idea walk slowly across her, from one side to the other. “I have been told that I have a penetrating gaze,” she says. “There was an ode. I should like to find out what becomes of them if I *add* to it.”",
        },
      ],
      needs: [
        { kind: "resource", key: "spirit_quartz", qty: 6, use: "Two will be lenses. Four will be sand" },
        { kind: "resource", key: "boar_tusk", qty: 2, use: "For frames. It bends when it’s warm" },
        { kind: "resource", key: "bat_leather", qty: 1, use: "To polish them. Nothing else is soft enough" },
      ],
      bring: "Set them on her nose",
      made: [
        "They’re no bigger than two coppers, and they shut like a moth. She goes behind a pillar with the grey report, and there’s a rustle.\n\n“It has *words* on it,” says the pillar.\n\nThen, after a while, “It is a very good report. He has found out where the missing barrels went. He explains it all, and then he begs my pardon for his handwriting.” When she comes out she’s perfectly composed, and there’s a small red mark on either side of her nose. By the end of the week it’s all over the Citadel that the Empress takes counsel of the ninth pillar. She goes to it in every difficulty. She always comes back knowing the figures. On the rest day you see the Minister of Works standing there by himself, with his hat off, waiting to see if it’ll say something to him.",
        "She puts them on in the middle of the grain debate. She hooks them over one ear and then the other, and she looks up.\n\nNobody breathes. Behind the glass her eyes go along the row from face to face, and you can see that she hadn’t known. “You have grown old,” she says to the Minister of Revenue. She says it quite softly. “When was that? I have been addressing a much younger man.” He’s been her minister for ninety years. His chin wobbles. He puts a hand into his robe, and he takes out a pair of his own. Then the Minister of War does. Then there’s a perfect clatter of little boxes the whole way down the hall. There are nineteen pairs. Lü, after a struggle, has two.",
        "They’re as big as saucers. When she lifts her head there’s nothing to be seen in the chair but a crown and a pair of immense dark eyes.\n\nLü comes in with the grain. “I object to...” he says, and looks up, and goes on standing there. “Yes?” says the Empress. She blinks. It takes some time, like curtains. “To nothing, Majesty,” says Lü. The Minister of Rites confesses to a matter of some candles. The Minister of War confesses to a matter that nobody had known about, and goes away looking years younger. By noon she’s got through a month’s business, and hasn’t said one word that she can remember. “I only wished to see whether he had cut himself shaving,” she tells you. She turns them on you. “And now, villain,” says Hua Qing.",
      ],
      thanks: [
        {
          label: "“What’s the smallest thing you can read?”",
          tone: "righteous",
          reply: "She looks for it. It’s down the edge of the old accounts, in letters like the tracks of an ant. For forty years clerks who were quite sure that it couldn’t be seen have been writing in the margins of the Empress’s reports. *Cold again. My wife says it’s a girl. Nobody ever reads this far.* She goes on until the lamp needs filling, and doesn’t speak. Then she asks you for the very finest brush. She breathes on the tip of it. Beside the last one, as small as she possibly can, she writes, *I do.*",
          later: "I have had answers from the margins. It was a girl. She is thirty-four, and she keeps a boat.",
        },
        {
          label: "“And what do I look like?”",
          tone: "neutral",
          reply: "She takes hold of your chin, and turns you to the light. She goes over you slowly, as she’d go over a new survey. “I had you a good deal smoother,” says the Empress. “You have three grey hairs. What is this? It is not in your file.” It’s only where a door hit you. She has to hear all about it. She’s so near by the end of it that you can see yourself in both lenses, twice, very small. “I shall want to go over this again,” she says, and doesn’t let go of the chin.",
        },
        {
          label: "“Take them off. I look better blurred.”",
          tone: "demon",
          reply: "“You flatter yourself. You were never blurred.” She has folded them up, though, and put them away. “I ought to explain it to you,” says Hua Qing. “It is only what is close to that I lose. You were quite sharp at the door. You were sharp as far as the edge of the desk.” She has come round the desk while she was talking. “Here,” she says, “you have begun to run a little.” Another step. “And at this distance I have not the faintest idea who you are. You might be anybody.” She stays there.",
        },
      ],
    },
    {
      id: "huaqing_vf_moustache",
      title: "A clerk’s moustache",
      glyph: "鬚",
      ask: "What do they say once you’ve left the room?",
      asked: "“That,” says the Empress, “is what Fan Er is for.”\n\nShe looks at the door. Then she slides a sheet from under the blotter. *Fan Er, assistant copyist, third class. Weak chest. Reliable.* It’s in her own hand. “I have only ever seen my Council from the one end, villain. It is the end with the chair. But I am told that at the back there is a stove, and a bench, and that things are *said*. So I had a man put on the books, a year ago. He has had two rises. He has never been in to work.” She smooths the paper. “I have his robe. I have the cough. I can sit as if I were nobody, I have been studying it.” One finger goes up to her top lip, and rests there. “It is only that he would have to have a moustache.”",
      answers: [
        {
          label: "“I’ll sit by him. He’ll be nervous.”",
          tone: "righteous",
          reply: "“Fan Er is not nervous. He is reserved.” But she has already taken out another sheet, and wet the brush. *Assistant copyist, fourth class*, she writes. She looks you up and down. *Large. Willing.* “You will be from the country,” says Hua Qing. “You got the place through an uncle. If anybody speaks to you, you are to say that you could not say.” She seems a great deal happier.",
        },
        {
          label: "“A long droopy one. He’s had troubles.”",
          tone: "neutral",
          reply: "“He has,” says the Empress. She hadn’t known it till you spoke. She takes up the brush again. “There was a young woman, in the Ministry of Works. He never declared himself. She married a man in gravel.” She writes it in, and she’s so sorry for him that she gives him a third rise. “It should come down to here,” she says, and shows you, with a fingertip on each side of her chin.",
        },
        {
          label: "“And I’ll keep your chair warm.”",
          tone: "demon",
          reply: "“You could not possibly.” “There’s a curtain. You’ve had it down for the flies. All anyone ever sees is a finger.” She opens her mouth to tell you why not. You sit up very straight, look at nothing, and lift one. There’s a long silence. “Thinner,” says the Empress of the Upper Heavens. “You would have to be thinner. And you are never, whatever they may say to you, to nod.”",
        },
      ],
      needs: [
        { kind: "resource", key: "fog_hare_fur", qty: 2, use: "The thing itself. Fox is too handsome" },
        { kind: "resource", key: "pine_resin", qty: 3, use: "To hold it on through a budget" },
        { kind: "resource", key: "spirit_ink", qty: 5, use: "For his cuffs. Copyists are never clean" },
      ],
      bring: "Glue it on straight",
      made: [
        "The curtain’s down before the Cloud Throne, on account of the flies. Behind it there’s a mop in a crown. It gets through the whole of the salt returns, and nobody notices.\n\nIt’s warm on the back bench. A jar of plums goes along it from hand to hand. “New?” says the old copyist on Fan Er’s other side. “Keep your boots off the pipe.” There’s a wager on how long the Minister of Rites will speak. Fan Er stakes a copper, and coughs, and wins. “What d’you make of Her, then?” says the old man, with a nod at the curtain. Fan Er thinks for some time. “I believe that she means well,” he says. “Oh, she’s all right,” says the old man. “She looked at me once. It was a Wednesday.”",
        "The curtain’s down before the Cloud Throne, on account of the flies. Behind it there’s a mop in a crown. It gets through the whole of the salt returns, and nobody notices.\n\nIt’s warm on the back bench. It’s too warm. By the grain, one side of Fan Er’s sorrows has begun to slip. By the drains it’s hanging from the corner of his mouth. The stout old copyist next to him looks round, and looks again, and then she leans across. “What’ve you used, love, resin?” she says in his ear. “It’ll have your lip off. You want fish glue.” She lifts one corner of her own, to show how it’s done. “Forty years,” she whispers. “They don’t take women on the third grade. *She* can’t know, or She’d have stopped it.”",
        "You’ve been sitting behind the gauze for an hour, in her crown, not nodding. It’s far worse than a war. There’s a draught, and your knee itches, and thirty-one men are telling you about salt.\n\nThen somebody asks the Throne to decide. It’s about a bridge. They wait. You haven’t been listening. You raise one finger, because it’s all that you can think of; and the entire hall stops, with its mouth open. In the quiet somebody coughs, twice, at the very back, by the stove. “If it please the Throne,” says a hoarse little voice, “Fan Er, third class. It is the same bridge as last year’s.” There’s a rustle. The Minister of Works sits down. “Who IS that fellow?” says somebody. “He’s good.”",
      ],
      thanks: [
        {
          label: "“What did you find out?”",
          tone: "righteous",
          reply: "“That I say ‘Quite so’,” says the Empress. She’s unhooking the collar of Fan Er’s robe. “I say it when I have not been attending. They keep count. That there is a crack in the ninth pillar shaped like a duck, and everyone back there is fond of it. That the plums are extremely good.” She lays the moustache in a saucer, and looks at it. “They are not talking about me at all, villain. I had braced myself for all kinds of things. They talk about their *feet*.” She sounds as if she’d put down a trunk.",
          later: "I said ‘Quite so’ this morning, and I heard a copper change hands at the back. I said it again, for whoever had lost.",
        },
        {
          label: "“You’d better give Fan Er a holiday.”",
          tone: "neutral",
          reply: "“He cannot be spared. He is halfway through a filing system.” She has the staff-roll open, and she’s mending something in it with a penknife, very neatly. It’s the line that says who may sit on which bench, and it’s one word shorter when she’s done. “No announcement,” says Hua Qing. “Someone will notice it in a year or so, and think that it was always like that.” She blows off the dust. “I had always supposed that my best clerks had weak chests,” she says. “I count nine of them.”",
        },
        {
          label: "“Leave it on.”",
          tone: "demon",
          reply: "She turns round, slowly, with her hair down her back, and the crown under her arm, and Fan Er’s moustache quite straight above a very imperial mouth. “I beg your pardon?” “It suits you.” “It tickles,” says the Empress. She crosses the room. She gives this her full attention, with her nose about an inch from yours, and you can both feel it, like a small third person who has come to see what’s going on. It’s she who starts to laugh. “I cannot, villain,” she says into your collar. “He has had so much sorrow.”",
        },
      ],
    },
  ],
  enough: [
    "I find that I have told you everything, and I had meant to make it last until the spring. Give me something to do, villain, and I may let fall another.",
    "I have been talked to since the fourth hour, and I have now been talked out. Let us go somewhere, and be silent at something together.",
    "No more questions. I should have to begin inventing, and I am far too good at it. What do your people do, when they have run out of conversation?",
  ],
  bye: [
    "Go, then. Forwards, if you please. Mind your head.",
    "You have my leave. You do not have my encouragement.",
    "I shall be here. I am generally the easiest person in the world to find.",
    "Take the biscuit. I have counted them, and I shall know.",
  ],
};
