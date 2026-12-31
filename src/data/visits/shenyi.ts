import type { VisitWords } from "./types";

// Shen Yi when you go to her: she has prepared for your visit, and it is never the part that she prepared.
const ROOM = { art: "halls/jade_pavilion_3", name: "Her room over the cloud-sea" };
const KITCHEN = { art: "halls/spirit_kitchen_3", name: "The back stair, by the kitchen" };

export const VISIT_SHENYI: VisitWords = {
  id: "shenyi",
  home: ROOM,
  hello: {
    morning: [
      "Good morning, Sovereign. This one has made the bed. She’s about to sit on it. That’s allowed here.",
      "You’re in time. There’s tea, and a bun that she has been guarding from herself.",
      "Good morning. *She’s got one boot on.* This one had meant to be found with two.",
    ],
    day: [
      "Come in, please. There’s no occasion. This one has checked.",
      "Sovereign! She was going to rise and bow, but there’s a cat. Would you consider it done?",
      "You knocked with your elbow. Does that mean that you’ve brought something?",
      "This one was just thinking about you. In general terms. Do sit down.",
    ],
    night: [
      "This one heard your step, and put the sword away. And then she put away the other one.",
      "Good evening. It’s past lamps-out. *With deep satisfaction.* It’s well past.",
      "There’s a moon on the cloud-sea. She kept you the side of the window that doesn’t stick.",
    ],
  },
  back: [
    "You’ve come back. Did this one leave something out? She did think of a better goodbye, afterwards.",
    "Twice in a day! This one hasn’t a form for that. She’ll just be glad, if it’s all the same to you.",
  ],
  scenes: [
    {
      id: "shenyi_vs_hiding",
      place: { art: "halls/herb_terrace_3", name: "The big jars, herb terrace" },
      hour: "day",
      find: "The jar speaks to you. It’s a rain jar, as tall as a man, with a wooden lid on it, and it says, very low, “Sovereign. Please don’t look this way.” So you look at the bean-rows. “This one is hiding,” the jar explains. “The juniors asked her to. One counts to a hundred, and then one seeks. It’s a children’s game. She was told that she could go anywhere.” There’s a pause, with a drip in it. “That was at second bell,” says Shen Yi. You can hear the juniors from here. They’re having their supper. “She believes that she’s winning,” she says.",
      answers: [
        {
          label: "Go and fetch the seekers.",
          tone: "righteous",
          reply: "They come in a body, with rice on their chins, and they’re thunderstruck. They’d looked for two hours. They’d had out the whole of the west store. They’d decided in the end that she must have ascended. You point at nothing in particular. The smallest goes up to the jar, stands on a bucket, and lifts the lid. Two eyes look up at him. “FOUND YOU!” he screams, and there’s a cheer that sends the crows up. Shen Yi climbs out, with a snail on her. She’s radiant. “It’s the best part,” she says to you. “This one hadn’t known there WAS that part.”",
          later: "The juniors have changed the rules. This one may hide only within the courtyard, and must sneeze once in every hour.",
        },
        {
          label: "Get in with her.",
          tone: "demon",
          reply: "“It’s a one-person...” says the jar; and then it’s a two-person jar, and the lid’s back on. It’s dark. There’s an inch of water. Her knees are somewhere about your ears. “This isn’t strictly hiding,” whispers Shen Yi. You tell her that they’ll never think of looking for two. She thinks it through. “That’s true,” she says; “it’s cunning.” It isn’t very comfortable. Her hair smells of rain. After some time she says, in a different kind of whisper, that perhaps they needn’t be told straight away that they’ve lost.",
        },
        {
          label: "Tap on the lid. “It’s supper-time.”",
          tone: "neutral",
          reply: "Silence. “They have stopped looking,” says the jar. You say that they’re on the second helping. The lid goes up by the breadth of a hand, and two fingers come out and hold on to the rim. “This one wasn’t sad,” says Shen Yi. “She would like that to be clear. There was a frog in here for a time. She only thought it was a rather long game.” You give her your arm. In the hall they make room for her on the bench, nine of them, all talking. And no one has ever, ever, she’s told, hidden so well in the history of the world.",
        },
      ],
    },
    {
      id: "shenyi_vs_melons",
      place: { art: "cities/qingyun_market", name: "Old Hu’s melon stall" },
      hour: "day",
      find: "There’s a ring of empty cobbles in the middle of the market, and in the middle of the ring there’s a melon stall. Shen Yi’s in front of it, with her sword drawn. “Do not come closer, please,” she says. Then she sees that it’s you, and goes pink, and doesn’t lower it. “The lady had to step away, Sovereign. She said, ‘Mind my melons, dear.’ It was an hour ago. Since then eleven persons have attempted to remove one.” She lowers her voice. “They were quite open about it. They were holding out MONEY. This one wasn’t told anything about money.”",
      answers: [
        {
          label: "Take a melon. Hold out two coppers.",
          tone: "neutral",
          reply: "The point of the sword follows you to the pile. She’s in torment. “The Sovereign will appreciate that she can’t make exceptions,” says Shen Yi. You put the coppers in the old dish by the scales. *Clink.* You take the melon. You wait. She looks into the dish. She looks at the gap. “It’s an exchange,” she says slowly. “They were EXCHANGING them.” The sword goes up over her shoulder and home. “Next, please!” she cries, in a voice that has turned cavalry. When Old Hu comes back she has sold the lot, and the scales, and is taking orders.",
          later: "Old Hu has asked this one to mind the melons again, on market days. She says that nobody has haggled since. This one gets a melon for it. It’s her WAGES.",
        },
        {
          label: "Stand guard on the other side.",
          tone: "righteous",
          reply: "She doesn’t ask why. She only shifts by a pace, to give you the sun at your back. So there you both stand, with your swords out, on either side of forty melons. It’s very peaceful. People have brought stools. When Old Hu comes round the corner, wiping her mouth, she stops dead. “I only meant shout if it rained,” says Old Hu. “It didn’t rain, madam,” says Shen Yi, and she salutes. The old woman looks at that long straight back. Then she picks out the biggest one, and thumps it, and splits it for the pair of you on her knee.",
        },
        {
          label: "“I want them all. Name your price.”",
          tone: "demon",
          reply: "“They are not this one’s to sell,” she says, white to the lips. You unhook your purse, and let it drop on to the cobbles, and it takes a while to stop sounding. You offer a mill. You offer her a small island. There’s sweat on her forehead. “No,” says Shen Yi. “Sovereign. PLEASE.” She’s never been tempted before by anybody who could do it properly. When Old Hu gets back the whole market’s cheering for the melons. “He went as high as the island,” Shen Yi reports to her, hoarsely. “I’d have took the purse, love,” says Old Hu.",
        },
      ],
    },
    {
      id: "shenyi_vs_cake",
      place: KITCHEN,
      find: "Shen Yi comes backwards out of the kitchen with flour in her eyebrows. She turns round, and there you are. She puts whatever it is behind her. “It isn’t a cake,” she says at once. You hadn’t asked. “It’s for nobody. It’s nobody’s day. The pupils aren’t making a banner.” She shuts her eyes, as if that might help. “This one was told that she must on no account say anything to him. And he isn’t you.” She’s backing up the stairs a step at a time. On the third there’s a crash of tin behind her. A cherry rolls out past her foot, and down, and stops at yours.",
      answers: [
        {
          label: "“I haven’t seen you. Good day.”",
          tone: "righteous",
          reply: "You look over the top of her head, at the wall. You remark to it that there’s nobody on these stairs, and it’s odd, you could have sworn that you’d heard someone. “There’s no one here,” Shen Yi agrees, faint with relief. You go off, whistling. On the twelfth the whole of her class jumps out at you from behind a curtain, under a banner that says WELCOME TO THE DAY YOU LET US IN. You’re astonished. You’re so good at it that she comes up to you, worried, and says, “But you DID see. On the stairs.” She’s kept you the piece with the thumbprint.",
        },
        {
          label: "Eat the cherry. “When’s nobody’s day?”",
          tone: "neutral",
          reply: "“On the twelfth,” says Shen Yi. Her hand flies to her mouth, and it’s got icing on it. “That is, there’s no twelfth.” You think about this. You say that you’d been going to be away on the twelfth. “You CAN’T!” she cries. “They have all learned the song!” It rings right up the stair. There’s an awful silence. Down in the kitchen, nine voices say “Oh, MISS,” all together. She sits down on the step with the tin in her lap. “This one was trained to say nothing for six days, under questioning,” she tells it. “They never thought of a cherry.”",
          later: "It’s all over, so this one may speak freely. The song had a fourth verse. She stopped them in time. It rhymed your name with something, and she had to be told what it meant.",
        },
        {
          label: "Advance on her, one step at a time.",
          tone: "demon",
          reply: "You go up. She goes up. “This one can be silent under questioning,” she says. You say you’d expect nothing less. Her back meets the door at the top. You’ve a hand on the wall, on each side of her, and you ask, very gently, what kind it is. “Plum,” whispers Shen Yi. You ask how many candles. “It isn’t...” You take the flour off one eyebrow with your thumb. “ELEVEN,” she says, “and there’s to be a trumpet, oh, this is TORTURE,” and she ducks under your arm and goes down the banister, cake first. It’s the best time she’s made yet.",
        },
      ],
    },
    {
      id: "shenyi_vs_ghost",
      place: { art: "halls/jade_pavilion_3", name: "The passage outside your door" },
      hour: "night",
      find: "You open your door, at some time past the third bell, because there’s somebody breathing behind it. It’s Shen Yi, in a white bed-gown, with her sword, and her hair in a plait. She comes to attention. “All’s well, Sovereign,” she says. “This one is inspecting the passage.” She has inspected it for about an hour, by the state of the candle. You wait. “Qin Shuang told a story after supper,” says Shen Yi. “It was very foolish. There’s a woman, and she’s combing her hair in bed. And a HAND comes out from underneath, and it’s holding a comb. And it says, ‘Shall I do the back?’” She swallows. “This one has been considering her own bed,” she says. “It’s rather a high one.”",
      answers: [
        {
          label: "Go and look underneath it for her.",
          tone: "righteous",
          reply: "You take a lamp, and get down flat. She stands on the mat behind you, on guard. You report. There’s a slipper. There’s some dust, though not much. “And at the back?” You go right in, up to the boots. “Nothing,” you say. “A hairpin.” “What sort of a hairpin?” says Shen Yi, rather high. So you bring it out. It’s her own. She sits up on the bed, with her feet well tucked under her, and thanks you formally. You’re at the door when she says, “Would you say it? To it? In case it’s only shy?” So you bend down, and tell the dark that it may do the back tomorrow.",
          later: "This one slept very well, thank you. She has left a comb under there. It seemed only civil.",
        },
        {
          label: "Get under it. Wait for her foot.",
          tone: "demon",
          reply: "She’s to count to twenty and come in, you tell her, and she’ll see that it’s perfectly safe. She trusts you. You’re not proud of it. A white foot comes down beside your nose. “Shall I do the back?” you ask it. You’d expected a scream. What you get is the ninth form of the Nine Heavens, straight down through the mattress, a finger from your ear. There’s a long silence. Feathers fall. A plait hangs over the edge, and then a face, upside down. “This one is extremely sorry,” says Shen Yi. “You are DREADFUL,” she adds; and she begins to laugh, and that’s the end of anyone’s sleep.",
        },
        {
          label: "“Did Qin Shuang tell you the ending?”",
          tone: "neutral",
          reply: "She hadn’t. She’d been laughing too much. So you tell her that the woman says, “Thank you, there’s a knot on the left.” It turns out that the hand was a lady’s maid for forty years, and it hasn’t had anybody to do since. “Oh,” says Shen Yi. The sword’s point has come to rest on the floor. “Then it was only waiting to be asked.” She thinks about that all the way back to her own door. In the morning, Qin Shuang stops you by the well. She has bags under her eyes. “What did you TELL her?” she says. “She’s been telling it to everyone. It’s so SAD.”",
        },
      ],
    },
  ],
  topics: [
    {
      id: "shenyi_v_sulk",
      ask: "How’s the list of forbidden things coming on?",
      line: "This one did thirty on Tuesday. It was sulking. *She says it like someone who has climbed a mountain.* She did it in the window-seat, for the whole of an afternoon, with her back to the room. It’s so RESTFUL. Lin Yue came in with some cake at four, and spoiled it.",
      replies: [
        { say: "What were you sulking about?", back: "That was the difficulty. One’s supposed to begin with a grievance, and this one hadn’t any. She had to borrow. *She straightens a cushion.* You’d gone out riding that morning, and hadn’t said. It wasn’t a real one. By three o’clock it was." },
        { say: "Show me how you do it.", back: "Now? It wants a window. *She turns away on her stool, and folds her arms. She puts out her lower lip by a very small amount.* You’re to ask what the matter is. And this one says, “Nothing.” It’s the first lie she’s ever enjoyed.", later: "Nothing’s the matter, Sovereign. *Her arms are folded. She’s delighted with herself.* You’re supposed to ask twice." },
      ],
    },
    {
      id: "shenyi_v_horse",
      after: "shenyi_v_sulk",
      by: 0,
      ask: "You could come riding with me, you know.",
      line: "This one can’t ride. *It’s scarcely audible.* She has flown since she was nine. Nobody ever thought to ask. She did go to the stables, afterwards. There was a brown one called Biscuit, and this one bowed, and told him her name. And he looked at her, Sovereign, and he took hold of her sleeve, and ate it.",
      replies: [
        { say: "He liked you. That’s a compliment.", back: "Is it? He went on as far as the elbow. *She looks at the arm in question with a new respect.* She was brought up to believe that affection would be more like a certificate. She’ll wear the other sleeve on Thursday.", later: "This one has sat on Biscuit. He was asleep, so it doesn’t count as riding. But she was up there for quite some time, and could see over the wall." },
        { say: "We’ll go at a walk. I’ll hold him.", back: "You would lead him? With this one on the top? *She pictures it, and it’s plain that the picture is agreeable, and equally plain that she’s about to raise something.* People do that with sacks of flour. ...She’d like to be a sack of flour, she thinks. For about an hour." },
      ],
    },
    {
      id: "shenyi_v_novel",
      ask: "What’s that book inside your book of statutes?",
      line: "It’s a commentary. *You wait.* It is called “The Bandit King’s Captive”. It’s volume eleven. This one is reading it critically. He carried her off in volume one without any kind of a warrant, Sovereign, and nobody has mentioned it SINCE. She had a perfectly good knife in chapter three. Where’s the knife?",
      replies: [
        { say: "Read me a piece of it.", back: "“‘Unhand me!’ she breathed. His eyes were like the eyes of an eagle, that had also suffered.” *She lowers the book. She’s very red.* It’s badly drafted. “She felt her resolve slip from her shoulder like a silken shawl.” This one looked. There had been no shawl.", later: "She’s found the knife. It’s in volume twelve. He has been wearing it next to his heart. This one had to go and stand on the balcony." },
        { say: "And how does it end?", back: "There are thirty volumes. This one asked Su Tang not to tell her. *She smooths down the cover, which has a torn shirt on it.* She did look at the last page. She isn’t proud of it. They’re having their breakfast. He’s passing her the salt. This one read it four times." },
      ],
    },
    {
      id: "shenyi_v_salt",
      after: "shenyi_v_novel",
      ask: "Would you like to be carried off by a bandit?",
      line: "Certainly not. *It’s immediate.* There would be no written notice. One wouldn’t know what to pack. He’d just come in at the window, by night, with his shirt in that condition, and say... *She’s been looking at the window. She stops.* Which day would it be? This one is only asking for the sake of argument.",
      replies: [
        { say: "Any day. That’s the point of it.", back: "ANY day. *She has got up, and is testing the catch on the window. It’s stiff. She sees to it, with a little of the lamp oil.* It’s a precaution. If somebody were to come in, he might hurt himself on it. This one should have dealt with that months ago.", later: "This one has a bag packed. It’s nothing to do with anything. It’s merely under the bed, and it has got a clean shirt in it. She guessed at the size." },
        { say: "What would you bring?", back: "Her sword. Her good stockings. Soap. *She counts them off, more and more slowly.* She thinks that she would tell him to sit down, and mend that shirt. And there’d be a silence, with a needle in it. ...That’s not in the book. Nobody ever writes that part." },
      ],
    },
    {
      id: "shenyi_v_hatstand",
      ask: "What happened with Han Feng’s wine?",
      line: "This one had one cup. He called it a thimble. *She fixes her eyes on the far wall, like a prisoner of war.* She’s informed that she then arrested a hatstand. She doesn’t remember it. She remembers being very pleased with how the interview was going.",
      replies: [
        { say: "On what charge?", back: "Loitering. And a refusal to give its name. *She shuts her eyes.* Han Feng stood bail for it. There’s a document. This one has signed it in a hand which she wouldn’t have recognised, and there’s a seal, and the seal is a biscuit.", later: "This one passed the hatstand this morning. She nodded. She thought it behaved with great dignity." },
        { say: "You could try a second cup.", back: "Han Feng says that at two people sing, and at three they tell the truth. *There’s a short silence.* This one always tells the truth. So she can’t think what would come out at three. She’s rather afraid that it would be a list, and that you’d be all of it." },
      ],
    },
    {
      id: "shenyi_v_bell",
      ask: "What did you want to be, when you were small?",
      line: "This one was to be a sword. But she’d have liked to be Brother Tan. *A little smile, quite unguarded.* He was very fat, and he rang the bell for supper. That was the whole of his work. Everybody else at the Pavilion was admired, Sovereign. He was the only one that anybody was ever pleased to hear.",
      replies: [
        { say: "Did he ever let you ring it?", back: "Once, without knowing. This one was six. She pulled it at nine in the morning. Four hundred swordswomen came down to an empty hall, and formed up, and waited. *She’s whispering.* There was an inquiry. It’s still open. She’s been wanted for it for nineteen years.", later: "The cook here has let this one ring for supper. ONCE, he said. People ran, Sovereign. They were smiling. She’s had to go and sit down." },
        { say: "It isn’t too late for that.", back: "*She’s about to say that it is. You can see the sentence form up, and salute, and find that there’s nobody there to give it to.* No. It isn’t, is it? One needn’t be only one thing. Does the cook take applications? This one has very strong arms." },
      ],
    },
    {
      id: "shenyi_v_poem",
      ask: "What’s the rudest thing you’ve ever said?",
      line: "This one didn’t mean it to be. The Saint-Son had written her a poem, in forty couplets. He read it to her on the terrace, before the court. And then he asked if she’d been moved. *She shuts her eyes for a moment.* She said, “A little to the left, my lord. There was a draught.”",
      replies: [
        { say: "Was it a good poem?", back: "This one was a lily in it, and also a sword, and a lake. In the thirty-first she was a gate. *She considers.* He never looked up from the page. She had a wasp on her sleeve for eleven couplets, and she thought, if he looks up, then I shall marry him. The wasp got bored, too." },
        { say: "I’ll have to write you one.", back: "Please don’t trouble. *It’s much too quick, and her ears have given her away.* That is, if there should happen to be one. This one would prefer not to be a gate. And it needn’t be forty. It needn’t rhyme. She’d just like there to be a bit where he looks up." },
      ],
    },
    {
      id: "shenyi_v_oneline",
      after: "shenyi_v_poem",
      by: 1,
      ask: "Here’s your poem. It’s one line long.",
      line: "*She wipes her hands, and takes it, and turns to the light.* “‘Come and sit down. Your soup’s getting cold.’” *She reads it again. She looks up at you, and down at it.* This isn’t a poem, Sovereign. It’s what you SAY. You said it on Monday. You said it when this one had been at the ledgers all night, and she... *She’s stopped.*",
      replies: [
        { say: "Were you moved?", back: "To the table. *Her voice has gone.* You put out your foot and pushed the chair back with it, and went on reading your letters. She had been a lily for years, and nobody had ever once kept her any soup. I’m going to have this framed. *She’s forgotten to say “this one”, and doesn’t notice.*", later: "It’s up on the wall, between the statutes. The pupils have asked what school it belongs to. This one told them, the kitchen school. They’re writing essays." },
        { say: "I can make it rhyme.", back: "Don’t you DARE. *She’s holding it flat against her chest with both hands, as if there were a wind.* It scans. This one has counted it. It’s got eight beats, and two of them are “sit down”. She doesn’t want a single thing done to it. You may do one about the bread, if you must." },
      ],
    },
    {
      id: "shenyi_v_report",
      ask: "What did you write about me, that first month?",
      line: "To the Tribunal? They wished for a weekly report. *She takes a copy from the desk. She’s kept them in order.* “Week one. No horns. The accused takes his tea without sugar.” “Week two. The accused was seen to move a snail.” “Week three. He knows that this one is watching, and has moved his chair, so that she’ll have the sun.”",
      replies: [
        { say: "And the fourth week?", back: "It’s blank. *She shows you. It isn’t quite: “the accused” has been written there, and crossed out, and written in again, and crossed out.* This one couldn’t find another word. She was up until dawn. There’s nothing in the forms between “the accused” and... there’s nothing in the forms.", later: "This one has found her word for that fourth report. She thought of it while she was brushing her teeth. No. She’s not going to tell you. She has written it in, though." },
        { say: "What did they write back?", back: "“Kindly be more specific as to the snail.” *She’s quite straight-faced, and then she isn’t.* They had a committee. They thought that it might be a code. This one wrote four pages about that snail, Sovereign. It was the first time she ever enjoyed a report. He’d put it on a leaf." },
      ],
    },
    {
      id: "shenyi_v_miss",
      ask: "Do you ever miss it? The Pavilion?",
      line: "*She doesn’t answer by the rites. She takes a good while over it.* Yes. This one hasn’t said that to anyone. They all did so much to get her out. But she used to lie down at night and KNOW that she’d been good. Someone who was never wrong had told her so. She slept like a stone. She hadn’t done right, Sovereign. She only misses being sure.",
      replies: [
        { say: "I’m wrong about twice a week.", back: "Three times. This one keeps a... it’s not important. *She has laughed, and it’s come out rather wet.* You said, “I was wrong about the bridge.” At dinner, with your mouth full. She put down her spoon. She’d never heard a person in authority do it, and the ceiling was still there.", later: "This one was wrong at breakfast, on purpose, for practice. It was about jam. Four people corrected her, and somebody passed the butter." },
        { say: "You did well today. I might be mistaken.", back: "*She thinks that over from one end to the other, like a person trying a bench before sitting down on it.* “I might be mistaken.” It’s smaller than the other kind. But it’s been said by somebody who was looking. This one will see how she sleeps on that." },
      ],
    },
  ],
  favours: [
    {
      id: "shenyi_vf_road",
      title: "A bag for no journey",
      glyph: "笠",
      ask: "Are you being sent somewhere?",
      asked: "There’s a list on the bed, and nothing next to it. “This one isn’t being sent,” says Shen Yi. “That’s the trouble.” She takes up the list, and puts it down. “She’s been to every province of the Nine, Sovereign. She has been to all of them on orders. She arrived, and was correct, and was fetched away again. She couldn’t tell you if any of them were nice.”\n\nShe’s gone to the window. The road’s down there, a white thread, going round the side of the hill. “She wondered if a person could go down that, and only look at things. For three days. She tried to pack for it.” She turns round, in some distress. “But she doesn’t know what one TAKES, when one isn’t going to do anything to anybody when one gets there.”",
      answers: [
        { label: "“Lunch. You take lunch.”", tone: "righteous", reply: "“Lunch,” says Shen Yi, and writes it down. She waits for the rest. There isn’t any. “And if this one should be needed?” You’ll need her on the fourth day, you say. “If there’s trouble?” There’s a whole mountain here to be troubled. She stands there with her brush in the air. All her life there’s been a bag by the door with somebody else’s seal on it. “What sort of lunch?” she asks, in a small, greedy voice that you’ve not heard before." },
        { label: "“A coin. Toss it at every fork.”", tone: "neutral", reply: "She’s horrified. “But then nobody would know where this one was GOING.” Just so, you say. “Not even this one!” You give her the coin. She turns it over, to see if there’s a catch on the other side. “Heads is left,” says Shen Yi, after a struggle. “She would have to lay down some rules.” She drafts them there and then. There are two. The second one says, *If it lands on its edge, sit down and eat something.*" },
        { label: "“Get lost. That’s an order.”", tone: "demon", reply: "Her heels come together before she can stop them. “Yes, Sovereign,” says Shen Yi. Then it reaches her. “LOST?” Thoroughly, you say, and by nightfall. You’ll expect her to have no idea where she is. She’s to talk to strangers. She’s to eat something on a stick. “This one has never failed to carry out an instruction,” she says, slowly, with the light coming up in her face, “and she has got no idea at all how to do that one.” She salutes you. She’s holding the list upside down." },
      ],
      needs: [
        { kind: "resource", key: "dew_grass", qty: 20, use: "Plaited, for a hat with a silly brim" },
        { kind: "resource", key: "beast_hide", qty: 6, use: "A pack that’s never been to a war" },
        { kind: "dish", key: "herb_wrapped_game", qty: 3, use: "Lunch. She’s written it down" },
      ],
      bring: "Put the bag on her back",
      made: [
        "You walk with her as far as the first pine. It’s early, and the hills are standing up to their knees in mist. She has on a cream and brown travelling tunic and a hat as wide as a table, with a veil hung round it, and her bedroll’s strapped on as square as a brick.\n\nShe’s gone twenty paces when she stops. She comes back. “This one hasn’t any orders,” she says. No. “She keeps feeling in her sleeve for them.” She feels in it again, and her face changes. She draws out a slip of paper. You’d put it there last night. It says, *Lunch is in the left side. The one with the string is the good one.* She reads it with her hand on the strap. “That’s the best set of orders she’s ever had,” says Shen Yi.",
        "You walk with her as far as the first fork. It’s early, and the hills are standing up to their knees in mist. She has on a cream and brown travelling tunic and a hat as wide as a table, with a veil hung round it, and her bedroll’s strapped on as square as a brick.\n\nShe tosses the coin. It comes down heads. She looks up the left-hand road. It’s steep, and there’s a goat on it. You see her look along the right-hand one, where there’s a stream, and somebody’s orchard. “Heads is left,” she says. The goat looks at her. A long moment goes by at that fork, in which the purest blade of the Nine Heavens struggles with herself. “Best of three?” says Shen Yi.",
        "You walk with her as far as the first pine. It’s early, and the hills are standing up to their knees in mist. She has on a cream and brown travelling tunic and a hat as wide as a table, with a veil hung round it, and her bedroll’s strapped on as square as a brick.\n\n“This one has made a study of it,” she says. “She’s to turn round three times, with her eyes shut, and then go.” She does it on the spot. The veil winds itself about her neck. She sets off at a good firm marching pace, straight back up the hill to the gate, and walks into you. You turn her round by the shoulders. “Was that lost?” asks Shen Yi, from inside the hat, full of hope. Not yet, you tell her. But it’s promising.",
      ],
      thanks: [
        { label: "Watch her until she’s out of sight.", tone: "righteous", reply: "She doesn’t look back. She was trained not to. Then at the bend she does; she gets up on the wall to do it, and waves with her whole arm, like somebody drying a floor in the air. You wave until yours aches. She’s home on the evening of the fourth day with burned nose, a limp and a bag of apricots. She was in a village called Upper Something. There’d been a wedding. She was asked if she was the bride’s friend. “And I said YES,” says Shen Yi." },
        { label: "“Bring me back something useless.”", tone: "neutral", reply: "“Useless,” she repeats; she makes a note of it. For three days it’s surprisingly quiet. On the fourth she stands in front of you, brown as a nut, with her hat on her back, and lays it in your hands. It’s a stone. It’s grey. It isn’t any shape. “This one looked at a great many,” she says. “They were all good for something. One could have kept a door open with them. And then she saw this.” She’s watching you, with her breath held. “It rolls off everything,” says Shen Yi. “She’s tried it.”" },
        { label: "Get your hat. “Left, you said?”", tone: "demon", reply: "“You’ve a council at ten,” says Shen Yi. You’ve sent them the goat. She looks up at you, under all that brim. “This one was looking forward to going by herself,” she says honestly. “She thinks that she was looking forward to telling you about it.” So you give her a hundred paces’ start. All that day there’s a big hat bobbing along ahead of you, and every so often it stops, and an arm shoots out, and points at something. It’s a heron. It’s a mill. It’s a cow with a face like the Abbess." },
      ],
      look: "travel",
    },
    {
      id: "shenyi_vf_mug",
      title: "A mug on a hook",
      glyph: "杯",
      ask: "Why do you always drink from the guest cup?",
      asked: "“It’s an excellent cup,” says Shen Yi. It is: white, thin, with a gold line. The cook gets it down for her off the top shelf. She turns it round on its saucer. You’re the last two in the kitchen, and along the beam over the stove hang all of the others, by their handles, on nails. There’s a blue one as big as a bucket, that’s Tie Shan’s. Lin Yue’s is mended.\n\n“This one asked about the hooks,” she says. “It seems that nobody gives them out. One just puts up one’s mug, one day, and there it is.” She takes a sip. “She has been looking, to see how it’s done. She wouldn’t like to take anyone’s place.” There’s a gap on the beam, between the blue one and the mended one. She’s been sitting opposite it, you realise, ever since she came.",
      answers: [
        { label: "“Make it yourself. Let it wobble.”", tone: "righteous", reply: "“This one could do it properly,” she says; “she would only need to study for a year or so.” You tell her that she’s got until Thursday. At the potter’s wheel the first one goes up the wall. The second goes up the potter. She has clay to the elbows, and the look that she wears for duels. “It keeps wanting to be a plate,” says Shen Yi through her teeth. “This one has explained to it that it’s a MUG.”" },
        { label: "“Fat, with a crane on it.”", tone: "neutral", reply: "She draws you the crane. It’s flawless; it could hang in a palace. You take the brush and draw it again, as if it had just been told a joke. “Its neck isn’t...” says Shen Yi. She looks more closely. “It’s laughing at somebody,” she says. “It’s laughing at THIS one.” She puts them side by side. She puts away the good one, face down, in the drawer. “How fat?” she asks. You show her with your hands. She moves them out by another inch." },
        { label: "“Write HANDS OFF round it.”", tone: "demon", reply: "“One can’t write that! It’s uncharitable.” She’s silent for a bit. “Would people obey it?” Nobody ever has, you say. Su Tang’s says POISON. “Then what is it for?” It’s for having something that someone might want to pinch, you tell her. She turns that over. You can see it go in, right down to wherever she keeps her porridge bowl with the number on the bottom. “In capitals?” says Shen Yi. She practises the letters on the table in spilt tea, and they’re very black, and large, and cross." },
      ],
      needs: [
        { kind: "resource", key: "runic_sand", qty: 8, use: "In the clay, so it holds its heat" },
        { kind: "resource", key: "copper_ore", qty: 6, use: "For the green. It’s never the same twice" },
        { kind: "resource", key: "ironwood", qty: 1, use: "One peg. It isn’t meant to come out" },
      ],
      bring: "Knock in the peg",
      made: [
        "It’s green, more or less. It leans, and one side of it has a dent, exactly the size of a thumb. She carries it into the kitchen in both hands at breakfast, with everyone there, and you knock in the peg.\n\nShe hangs it up. She steps back. Nobody says anything about it. The cook reaches over her, unhooks it, fills it, and bangs it down in front of her, and goes on telling Tie Shan about his feet. Shen Yi looks at it. The tea has slid up to one side. You see her put her thumb into the dent, and it goes in as though it had never lived anywhere else. “It drips,” she tells Lin Yue. “They all do,” says Lin Yue. “That one’s bitten.” She drinks it to the bottom. She’s dripped on her uniform, and she’s let it stay there.",
        "It’s green, and as fat as a pumpkin, and round the side of it there’s a crane, laughing so hard that it’s had to sit down. She carries it into the kitchen in both hands at breakfast, with everyone there, and you knock in the peg.\n\nShe hangs it up. She steps back. Nobody says anything about it. She’s in the middle of being brave about that when the kitchen boy comes in late, yawning, puts up his hand without looking, and unhooks the nearest. “That’s Miss Shen’s,” say four people, not turning round. “Sorry, miss,” says the boy, and gives it to her. Shen Yi holds it. “It’s this one’s,” she says to you, in a whisper. “They KNEW. It’s only been up there for a minute.”",
        "It’s green, and it says HANDS OFF, right round, in letters that you could read across a valley. She carries it into the kitchen in both hands at breakfast, with everyone there, and you knock in the peg.\n\nShe hangs it up. She steps back. She goes to see about an egg, and when she turns round it’s gone. Mei Ying’s in the window-seat, with her feet up, drinking out of it. “Mm?” says Mei Ying. The whole kitchen has stopped to listen. Shen Yi has gone white, and then red. She marches across the flags. “That,” she says, and her voice cracks like ice on a pond, “is MINE.” It’s never been said in that voice before. “So it is, dear,” says Mei Ying, turning it to read. “It’s even written on it.” And she gives it back, washed.",
      ],
      thanks: [
        { label: "Put the guest cup back on its shelf.", tone: "neutral", reply: "It goes up there behind the good plates, at the very top. She watches it go. “It was a kind cup,” she says. “It always had a saucer.” Then the bell rings, and there’s a girl in the doorway, with one bag, looking at the floor. The cook starts to reach up for the shelf. “I’ll do it,” says Shen Yi. She gets it down, and she fills it. “It’s only for the first week or so,” she tells the girl, sitting down across from her. “It’s all right. I’ll show you about the hooks.”" },
        { label: "Clink yours against it.", tone: "righteous", reply: "There’s a chip off yours already; now it has another, and so has hers. She examines it. It’s the first damage that it’s taken. By every rule that she was ever taught it ought to go back to Stores. She runs her thumb over the place. “That’s from today,” she says. You agree that it is. For the rest of the winter you’ll see her show it to people. “That one was the Sovereign,” she says, turning it round. “That’s Lu Chen, and the door. This one did that one herself. She was laughing.”" },
        { label: "Steal it, when she isn’t looking.", tone: "demon", reply: "You’ve got it as far as the passage. “HALT,” says a voice, and you run. You go across the yard with a mug under your coat, and behind you comes the sword fairy of the Nine Heavens with her skirts in her fists. She brings you down in the cabbages. She’s sitting on your chest. “Read it,” she says. You read it to her. “And what does it mean?” She’s got leaves in her hair, and she’s out of breath. She takes hold of both your wrists, to be sure. Neither of you is much interested in the mug." },
      ],
    },
  ],
  enough: [
    "This one has nothing further to report. *She looks round for something.* We might do a thing. Any thing. You choose, and she’ll be surprised.",
    "She has told you everything, Sovereign, and some of it was in confidence from herself. Shall we play a game?",
    "That was the last of it. This one feels quite light. She’d like to go outside and be no use to anybody.",
  ],
  bye: [
    "This one had a farewell ready. It’s gone. ...Goodbye!",
    "Go carefully. The third step is polished. That was her.",
    "Come again when there’s no reason. She likes those best.",
    "She’ll watch you as far as the turn. It’s not a duty.",
  ],
};
